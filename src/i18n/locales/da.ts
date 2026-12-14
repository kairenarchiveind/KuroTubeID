import type { en } from './en';

export const da: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Moderne platform til videostreaming',
    searchPlaceholder: 'Søg på KuroTube',
    upload: 'Upload',
    notifications: 'Notifikationer',
    profile: 'Profil',
    login: 'Log ind',
    logout: 'Log ud',
    guest: 'Gæst',
    settings: 'Indstillinger',
    language: 'Sprog',
    theme: 'Tema',
    dark: 'Mørk',
    light: 'Lys',
    close: 'Luk',
    cancel: 'Annuller',
    confirm: 'Bekræft',
    retry: 'Prøv igen',
    loading: 'Indlæser...',
    empty: 'Intet indhold endnu',
    errorTitle: 'Noget gik galt',
    errorDesc: 'Beklager, der opstod en systemfejl. Prøv igen senere.',
    backToHome: 'Tilbage til forsiden',
    pageNotFound: 'Siden blev ikke fundet',
    pageNotFoundDesc: 'Kuro har gennemsøgt hele havets dyb, men kunne ikke finde denne side :(',
    viewAll: 'Se alle',
  },
  nav: {
    home: 'Forside',
    shorts: 'Shorts',
    subscriptions: 'Følg',
    profile: 'Dig',
    history: 'Historik',
    playlists: 'Playlister',
    watchLater: 'Se senere',
    likedVideos: 'Synes godt om-videoer',
    wallet: 'Virtuel møntpung',
    rewards: 'Kuro-belønning',
    shop: 'Kuro Shop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Hjælpecenter',
    styleGuide: 'Stilguide (udvikler)',
  },
  kuroCoin: {
    title: 'Virtuelle KuroTube-mønter',
    totalCoins: 'Saldo for virtuelle mønter',
    coinRate: 'Kun virtuelt • Ingen værdi i rigtige penge',
    withdrawal: 'Kuro Shop',
    withdrawableBalance: 'Tjent i alt',
    balanceUnderReview: 'Brugt i alt',
    monthlyDetails: 'Månedlig oversigt over mønter og EXP',
    income: 'Tjent',
    expenditure: 'Brugt',
    viewAllMonths: 'Se alle måneder',
    noRecords: 'Der er endnu ikke registreret mønt- eller EXP-aktivitet for denne periode.',
    buyCoins: 'Daglig tjek-i og missioner',
    topUp: 'Tjen mønter',
    exchangeRateNote: 'KuroCoins er 100 % virtuelle. Tjen dem via seetid, kommentarer, daglig tjek-i, missioner og interaktion med skabere — ingen betalinger med rigtige penge eller udbetaling.',
    withdrawalNotice: 'Brug virtuelle mønter i Kuro Shop på avatarrammer, danmaku-stile, klistermærkepakker og Kuro-maskotoutfits.',
  },
  header: {
    searchAria: 'Søgefelt',
    uploadTooltip: 'Upload ny video',
    notificationsTooltip: 'Aktivitetsnotifikationer',
    mascotTooltip: 'Hej! Jeg er Kuro, KuroTubes officielle maskot!',
    mascotAnimationToggle: 'Maskotanimation',
    voiceListening: 'Lytter...',
    voiceListeningPlaceholder: 'Lytter... tal nu',
    voiceSearchStart: 'Start stemmesøgning',
    voiceSearchStop: 'Stop stemmesøgning',
    voiceSearchNoMatch: 'Kunne ikke genkende tale. Prøv igen.',
    voiceSearchPermissionDenied: 'Mikrofontilladelse er nødvendig for stemmesøgning.',
    voiceSearchUnavailable: 'Stemmesøgning er ikke tilgængelig på denne enhed.',
  },
  home: {
    heroTitle: 'Velkommen til KuroTube!',
    heroSubtitle: 'En gratis platform til upload af videoer. Se originale videoer i fantastisk kvalitet op til 240 FPS med et moderne visuelt tema.',
    exploreBtn: 'Udforsk indhold',
    featuredTitle: 'Udvalgte videoer',
    latestUploads: 'Seneste uploader',
    categoryAll: 'Alle',
    categoryAnime: 'Anime-MV',
    categoryGaming: 'Gaming og walkthrough',
    categoryMusic: 'Dække og remix',
    categoryTutorial: 'Animationstutorial',
    categoryVlog: 'Otaku-vlog',
  },
  stages: {
    stage1: 'Trin 1: Fundament og designsystem (aktiv)',
    stage2: 'Trin 2: Videoafspiller og visningsside',
    stage3: 'Trin 3: Avanceret søgning og filtrering',
    stage4: 'Trin 4: Lodrette 60FPS KuroShorts',
    stage5: 'Trin 5: Historik, playlister og samlinger',
    stage6: 'Trin 6: Følg og kanaler',
    stage7: 'Trin 7: Godkendelse og brugerkonti',
    stage8: 'Trin 8: Skaber Studio og videostyring',
    stage9: 'Trin 9: Upload og behandling af videoer',
    stage10: 'Trin 10: Kommentarer, danmaku og interaktioner',
    stage11: 'Trin 11: Automatiske AI-smarte undertekster',
    stage12: 'Trin 12: Skabermønter og drikkepenge',
    stage13: 'Trin 13: Offline-cache og synkroniseringstilstand',
  },
  styleguide: {
    title: 'KuroTube-designsystem og token-oversigt',
    subtitle: 'Omfattende oversigt over designtokens, typografi, brugerdefineret SVG-ikonsæt og grundlæggende UI-komponenter.',
    colorsSection: '1. Farvepalet og tematokens',
    typographySection: '2. Typografi og KuroFont',
    mascotSection: '3. Kuro-maskot (chibi-blå blæksprutte) 6 udtryk',
    iconsSection: '4. Brugerdefineret SVG-ikonsæt (26 ikoner med mikroanimationer)',
    componentsSection: '5. Genanvendelige grundlæggende UI-komponenter',
  },
};

export const daNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube-logo",
  errorLoadTitle: "Kunne ikke indlæse siden",
  errorLoadFallback: "KuroTube stødte på en fejl under indlæsning af grænsefladen. Tryk på knappen nedenfor for ved prøve igen.",
  actionRetry: "Genindlæs",
  bootFailedTitle: "Kunne ikke starte KuroTube",
  bootReload: "Genindlæs",
  shareTitle: "Del",
  voicePermissionDenied: "Mikrofontilladelse afvist",
  voiceNoMatch: "Ingen talegenkendelse",
  voiceTimeout: "Tale-timeout",
  voiceAudioError: "Fejl ved lydoptagelse",
  voiceNetworkError: "Netværksfejl",
  voiceUnknownError: "Talefejl {error}",
  voiceRecognizerUnavailable: "Talegenkendelse er ikke tilgængelig",
  voiceStartFailed: "Kunne ikke starte talegenkendelse",
  chooserAll: "Vælg fil (video, foto, lyd, dokument)",
  chooserVideoOrImage: "Vælg video eller billede",
  chooserVideo: "Vælg video",
  chooserAudio: "Vælg lydfil",
  chooserSubtitle: "Vælg undertekstfil",
  chooserImage: "Vælg billede / GIF",
  chooserFile: "Vælg fil",
  assetMissingError: "Medfølgende index.html blev ikke fundet i assets.",
  appLoadErrorPrefix: "Kunne ikke indlæse programmet: {detail}",
  appUnresponsiveError: "Programmets indhold svarer ikke.",
  rendererStoppedError: "WebView-renderingen stoppede uventet.",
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

export const daVideos = {
  "items": {
    "v1": {
      "title": "Big Buck Bunny 4K 60FPS — Blender Åbn Movie Showcase [Ultra HD]",
      "timestamp": "for 2 timer siden"
    },
    "v2": {
      "title": "Hurtig bevægelsestest 240 FPS Native — Klarhedstest med høj billedhastighed",
      "timestamp": "for 5 timer siden"
    },
    "v3": {
      "title": "Sintel 4K Master — Åben fantasy-kortfilm [60FPS]",
      "timestamp": "for 1 dag siden"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animation [1080p]",
      "timestamp": "for 2 dage siden"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Studio Symphonic Concert",
      "timestamp": "for 3 dage siden"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Sea Marine Life Exploration HD",
      "timestamp": "for 4 dage siden"
    },
    "v7": {
      "title": "Spring — Bjerg-fantasy-animeret kortfilm [4K]",
      "timestamp": "for 5 dage siden"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "for 1 uge siden"
    },
    "v9": {
      "title": "Tears af Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "for 1 uge siden"
    },
    "h1": {
      "title": "Sintel 4K Master — Åbn Animation Feature & Key Scenes",
      "timestamp": "for 2 dage siden",
      "description": "Officiel open source fantasy-animeret film præsenteret i 4K med flersprogede undertekster.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition",
      "timestamp": "I går",
      "description": "Open source-animeret kortfilm i 4K 60FPS til benchmark af afspilning på KuroTube.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "for 4 dage siden",
      "description": "Poetisk animeret kortfilm, der foregår i tågede bjerge med cinematisk volumetrisk belysning.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Hurtig bevægelsestest 240 FPS Native — Ud Showcase med høj billedhastighed",
      "timestamp": "for 2 timer siden",
      "description": "Native 240 FPS teknisk bevægelsestest til kontrol af billedets glathed og afspillerens respons.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Studio Original — Big Buck Bunny 4K 60FPS",
      "timestamp": "for 22 timer siden",
      "description": "Open source 4K 60FPS animeret showcase.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Master Symphony Concert HD",
      "timestamp": "for 7 dage siden",
      "description": "Orkestral musikopførelse med krystalklar studiolyd.",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Behind Den Scenes: Caminandes Rigging & Animation Workflow",
      "timestamp": "10-28",
      "description": "Åbn 3D character rigging, lighting, og compositing breakdown.",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Studio Chill Session",
      "timestamp": "10-20",
      "description": "Afslappende akustisk musik til at studere og arbejde med skarp lyd.",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears af Steel 4K — Sci-Fi & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "Åben sci-fi VFX-filmproduktions-showcase i 4K-opløsning.",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Åbn Film Arkiver: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Klassisk Blender Foundation open source-filmprojekt i HD-opløsning.",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Officielle NASA 4K 50FPS documentary footage fra Earth orbit.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Documentary",
      "timestamp": "I går",
      "description": "Marine wildlife footage i skarpe HD kvalitet.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Documentary af glacial landscapes og polar climate dynamics.",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Ocean waves og serene coastal scenery i HD resolution.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Åbn Animation Collection #1 — Big Buck Bunny 4K",
      "timestamp": "1 yr ago",
      "description": "Arkiver af åbn-licensed 4K 60FPS animation.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Åbn Animation Collection #2 — Sintel 4K Fantasy",
      "timestamp": "1 yr ago",
      "description": "Indonesian og Japanese subtitled edition for Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Åbn Animation Collection #3 — Caminandes Llamigos",
      "timestamp": "11 mos ago",
      "description": "Let komedie-animation, der passer til alle aldre.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Åbn Animation Collection #4 — Spring Mountain Prelude",
      "timestamp": "9 mos ago",
      "description": "Story af en shepherd og forest spirits i misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Lodret hurtig bevægelsestest 240 FPS — Høj billedpræcision",
      "timestamp": "for 1 dag siden",
      "description": "Test af høj billedhastighed med 240 FPS i lodret Shorts-format.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Bevægelse Clarity",
      "timestamp": "for 3 dage siden",
      "description": "Native 120 FPS hurtig-action-klip til test af lodret klarhed.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "for 6 dage siden",
      "description": "Åbn-licensed høj-resolution vertical coastal footage.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Præsenteret i høj kvalitet på KuroTube. Din seneste afspilningsposition gemmes automatisk, så du kan genoptage når som helst.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Seneste KuroTube-videoudgivelse [Studio-udstillingsvindue]",
    "streamTitle": "KuroTube Stream — Video #{id}",
    "justNowTimestamp": "Lige nu",
    "defaultDescription": "Officiel KuroTube-udsendelse med automatisk sporing af afspilningsposition i lokal lagring.",
    "defaultLikesFormatted": "12.4K"
  }
};

export const daLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTube Vilkår af Tjeneste",
    "subtitle": "Styrende regler for at bruge KuroTube-streamingplatformen, virtuelle belønninger og skaberværktøjer.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "Ved ved tilgå eller bruge KuroTube accepterer du ved overholde disse servicevilkår og alle gældende lokale love.",
          "Du skal være mindst 13 år gammel (eller den minimale digitale samtykkealder i din jurisdiktion) eller bruge en overvåget Kids-profil, der administreres af en forælder eller værge."
        ]
      },
      "user-content": {
        "heading": "2. Skaber Indhold & Intellectual Property",
        "paragraphs": [
          "Skabere beholder ejerskabet af originale anime-animationer, covers, vlogs, undertekster og kommentarer, som de uploader til KuroTube.",
          "Du giver KuroTube en ikke-eksklusiv licens til ved hoste, transkode, undertekste, vandmærke (når det er aktiveret af dig) og distribuere dine offentliggjorte videoer på tværs af feeds og indlejringer.",
          "Upload ikke uautoriserede ophavsretligt beskyttede episoder, malware eller vildledende metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtuelle KuroCoins og belønninger",
        "paragraphs": [
          "KuroCoins og Se-Tidspunkt EXP er 100% virtuelle point optjent gennem fællesskab deltagelse og se aktivitet. De bærer nul real-money penge- værdi og kan ikke vær købt, solgt, overført eksternt, eller indløst for kontanter."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderering",
        "paragraphs": [
          "Konti overtræder our Fællesskab Guidelines eller omgåelse modtager Anti-Chikane indstillinger kan stå over for indhold fjernelse, kommenter begrænsning, midlertidig suspension, eller permanent udelukkelse, underlagt our i-app Anker proces."
        ]
      },
      "contact": {
        "heading": "5. Legal & Understøtter Kontakt",
        "paragraphs": [
          "For henvendelser om vilkår eller meddelelser, kontakt support@kurotube.app eller send en rapport i appen via Indstillinger -> Hjælp og politik -> Send feedback."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Privatlivspolitik",
    "subtitle": "Gennemsigtig oplysning om, hvordan KuroTube håndterer kontoprofiler, indstillinger, lokal lagring og sikkerhedsdata.",
    "sections": {
      "data-collected": {
        "heading": "1. Information Du Giver & Local-Første Storage",
        "paragraphs": [
          "KuroTube gemmer din kontoprofil (kaldenavn, avatar, køn, fødselsdato, bio, UID), indstillinger på tværs af alle 12 kernekategorier og Avancerede faner, sehistorik, playlister og offline-downloads lokalt på din enhed ved ved bruge IndexedDB og localStorage.",
          "Enhed-bundet indstillinger (SD kort valg og local cache oprydning tidsstempler) forbliver udelukkende på denne enhed og overskriver aldrig andre enheder."
        ]
      },
      "privacy-controls": {
        "heading": "2. Dine privatlivs- og sikkerhedskontroller",
        "paragraphs": [
          "Du styrer synligheden af abonnementer, likede videoer, og playlister, Inkognito-browsingtilstand, Historik-auto-slet-vinduer (7/30/90 dage), Private Vault PIN-låsning, DM-smartfiltre, nøgleords-blokeringslister, og Anti-Harassment restrictions.",
          "Konto-sikkerhedsnotifikationer forbliver aktiveret som standard og kan stadig advare dig under Forstyr ikke, så uautoriseret aktivitet aldrig skjules."
        ]
      },
      "export-deletion": {
        "heading": "3. Dataeksport, opbevaring og sletning",
        "paragraphs": [
          "Du kan eksportere en komplet JSON-backup eller OPML-abonnementsfil når som helst i Indstillinger -> Avanceret -> Data og lagring, eller rydde app-cache-plads uden ved påvirke offline-videoer.",
          "Privacy og Data Protection spørgsmål kan vær sent til privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube-fællesskabsretningslinjer",
    "subtitle": "At holde KuroTube imødekommende, spoiler-safe, og respektfuld for anime fans og skabere.",
    "sections": {
      "respect": {
        "heading": "1. Vær respektfuld og nul chikane",
        "paragraphs": [
          "Ingen hadefuld tale, doxxing, målrettet chikane eller uønskede eksplicitte DM'er. Skabere kan begrænse kommentarer, meninger og privat beskeder til fulgte konti eller blokere krænkende brugere."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "Skift altid spoiler-tagget på kommentarer, danmaku eller fællesskabsopslag, der indeholder nylige plot-twists fra episoder, så Spoiler-beskyttelse kan beskytte andre fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Anker",
        "paragraphs": [
          "Rapportér overtrædelser direkte fra enhver video, kommentar eller chat, eller kontakt safety@kurotube.app. Håndhævelsesadvarsler og fjernelser kan appelleres nemt inde i Skaber Studio."
        ]
      }
    }
  }
};

export const daZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime series, AMV'er, sakuga breakdowns, og latest episode anmeldelser.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Series",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Anbefalinger"
      }
    },
    "animation": {
      "name": "Animation",
      "description": "Original 2D/3D animation, CGI, character rigging, og independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animation",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Bevægelse Graphics",
        "indie-short": "Indie Shorts"
      }
    },
    "music": {
      "name": "Music",
      "description": "J-Pop-covers, orkestrale soundtracks, chill lo-fi, akustisk guitar og originale arrangementer.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Dække & Akustisk",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Dance",
      "description": "Idol dance covers, traditional Nusantara dances, og moderne street freestyle.",
      "tagline": "Choreography & Stage",
      "subCategories": {
        "dance-cover": "Dance Dække",
        "traditional-dance": "Traditional Dance",
        "freestyle": "Freestyle & Street"
      }
    },
    "games": {
      "name": "Games",
      "description": "Exciting gameplay, boss kamp guides, lore deep-dives, og esports højdepunkter.",
      "tagline": "Esports, Lore & Afspil",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "game-reviews": "Reviews",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Popular science, astronomy, cultural historik, Japanese sprog, og logic.",
      "tagline": "Videnskab, historie & sprog",
      "subCategories": {
        "science-space": "Science & Space",
        "history-culture": "Historik & Culture",
        "language": "Sprog Learning"
      }
    },
    "technology": {
      "name": "Tech",
      "description": "Web & Android coding, creative tutorials, gadget anmeldelser, og practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Reviews",
        "uiux-creative": "Design & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Daily vlogs, aesthetic desk opsætter, productivity routines, og travel.",
      "tagline": "Vlog, Opsæt & Travel",
      "subCategories": {
        "daily-vlog": "Daily Vlog",
        "productivity": "Productivity",
        "travel": "Travel"
      }
    },
    "food": {
      "name": "Food",
      "description": "Homemade ramen recipes, street food, Japanese desserts, og matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Home Recipes",
        "japanese-asian-food": "Japanese & Asian Food",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Animals",
      "description": "Cute cat øjeblikke, ocean & octopus aquariums, og wildlife education.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Life",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Sports",
      "description": "Fitness workouts, badminton, morning kører, og match analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Film",
      "description": "Indie-kortfilm, cinematografi-gennemgange og biograf-farvegradering.",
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
    "new_creators": "Nye Skabere"
  }
};

export const daSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Konto Profil",
    "time-management": "Tidspunkt Management",
    "notification": "Notifikation",
    "message-settings": "Besked Indstillinger",
    "other-settings": "Other Indstillinger",
    "quality": "Kvalitet",
    "playback": "Afspilning",
    "data-saving": "Data Saving",
    "downloads": "Downloader",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Help og Policy"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Upload, square-crop, eller fjern profil billede (maks. 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Kaldenavn",
      "description": "2–24 tegn, profanity-filtered, 7-day cooldown mellem skifter."
    },
    "S01-03": {
      "label": "Køn",
      "description": "Vælg Male, Female, Non-binary, eller Prefer ikke til say."
    },
    "S01-04": {
      "label": "Date af Fødsel",
      "description": "Tilgængelig datovælger; ingen fremtidige datoer; beder om bekræftelse ved ændring."
    },
    "S01-05": {
      "label": "Personlig Signatur",
      "description": "Multiline bio up til 120 tegn med live counter."
    },
    "S01-06": {
      "label": "UID (Unik Identification)",
      "description": "Læst-kun konto identifier med one-tryk kopier knap."
    },
    "S01-07": {
      "label": "QR Code Profil",
      "description": "Offline-capable profil QR code med gem, del, og kopier link."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Daily, weekly, og monthly se-tidspunkt chart med per-kategori split og accessible data table."
    },
    "S02-02": {
      "label": "Remind me når it's bedtime",
      "description": "Blød nedtrapningsprompt under dit søvnvindue med 10 min snooze og afvis."
    },
    "S02-03": {
      "label": "Remind me til tag en pause",
      "description": "Pauser aktiv afspilning ved valgt interval (15–90 min) med Genoptag eller Afvis."
    },
    "S02-04": {
      "label": "Shorts Feed Grænse",
      "description": "Viser Tako stop kort når daily Shorts se tidspunkt reaches grænse."
    },
    "S03-01": {
      "label": "Master Skift",
      "description": "Åbner enhed OS eller browser notifikation tilladelse indstillinger."
    },
    "S03-02": {
      "label": "Forstyr ikke",
      "description": "Silences non-critical notifikationer mens at holde Konto Sikkerhed advarsler aktiv."
    },
    "S03-03": {
      "label": "Interaction Notifikation [synes godt om, kommentar, @]",
      "description": "Modtag notifikationer, når brugere synes godt om, kommenterer eller @nævner dit indhold."
    },
    "S03-04": {
      "label": "Scheduled Digest",
      "description": "Saml opdaterer i en planlagt notifikation oversigt."
    },
    "S03-05": {
      "label": "Abonnementer",
      "description": "Giv besked, når abonnerede skabere uploader nye videoer eller premierer."
    },
    "S03-06": {
      "label": "Anime/Drama Opdater Reminders",
      "description": "Giv besked når tracked anime eller drama releases drop."
    },
    "S03-07": {
      "label": "Series Opdater Reminders",
      "description": "Giv besked på nye episoder eller seasons for efterfulgt series."
    },
    "S03-08": {
      "label": "Søg Indhold Opdater Reminders",
      "description": "Advarsler for gemt søg topics og nye der matcher uploader."
    },
    "S03-09": {
      "label": "Andre abonnements-/planlagte påmindelser",
      "description": "Additional reminders fra efterfulgt channels og premierer."
    },
    "S03-10": {
      "label": "Recommended Videos",
      "description": "Kuraterede videoanbefalinger, der matcher dine interesser."
    },
    "S03-11": {
      "label": "Recommended Ways til Opret",
      "description": "Skaber inspiration, trending-skabeloner, og remix-udfordringer."
    },
    "S03-12": {
      "label": "Aktivitet på My Kanal",
      "description": "Abonnent-milepæle, fællesskab engagement, og kanal omtaler."
    },
    "S03-13": {
      "label": "Aktivitet på My Kommenterer",
      "description": "Svarer, skaber hearts, og synes godt om på kommenterer du posted."
    },
    "S03-14": {
      "label": "Promotional Indhold og Offers",
      "description": "Opt-i kun meddelelser for seasonal events og featured campaigns."
    },
    "S03-15": {
      "label": "Omtaler",
      "description": "Giv besked, når en anden skaber eller bruger @nævner dit håndtag."
    },
    "S03-16": {
      "label": "Product Opdaterer",
      "description": "Funktionsudgivelser, forbedringer og platformmeddelelser."
    },
    "S03-17": {
      "label": "Se på TV",
      "description": "Notifikationer når casting eller pairing med Smart TV devices."
    },
    "S03-18": {
      "label": "Deaktiver Sounds & Vibrations",
      "description": "Vis lydløse notifikationer uden notifikationsklokker eller haptisk vibration."
    },
    "S03-19": {
      "label": "Now Playing",
      "description": "Vis vedvarende mediekontrol notifikation under baggrundsafspilning."
    },
    "S03-20": {
      "label": "Others Reusing My Indhold",
      "description": "Giv besked, når seere opretter klip, reaktioner eller duetter fra dine videoer."
    },
    "S03-21": {
      "label": "Upload Tjeneste Notifikationer",
      "description": "Advarsler for upload-færdiggørelse, kodningsparathed og preflight QA-resultater."
    },
    "S03-22": {
      "label": "Værdi-Added Tjeneste Notifikationer",
      "description": "Skaber badges, seasonal mission belønninger, og virtuelle coin opdaterer."
    },
    "S03-23": {
      "label": "Konto Sikkerhed Notifikation",
      "description": "Critical advarsler for nye enhed logins, adgangskode/FASTGØR skifter, og MFA."
    },
    "S03-24": {
      "label": "Påmindelse om topbanner i appen",
      "description": "Vis ikke-blokerende top-notifikationsbannere, mens du browser inde i KuroTube."
    },
    "S04-01": {
      "label": "Notifikation",
      "description": "Aktiver eller slå lyd fra incoming direkte besked og chat rum notifikationer."
    },
    "S04-02": {
      "label": "Direkte Messages Smart Filtrer",
      "description": "Filtrér automatisk spam, mistænkelige links og ukendte afsenderudbrud."
    },
    "S04-03": {
      "label": "Administrer standard-besked-blokeringsliste-nøgleord",
      "description": "Tilføj, skift, fjern, eller nulstil nøgleord den automatisk skjul der matcher messages."
    },
    "S04-04": {
      "label": "Replies & @",
      "description": "Vælg, hvem der kan give dig besked eller kontakte dig via svar og @nævnelser."
    },
    "S04-05": {
      "label": "Synes godt om",
      "description": "Vælg whose synes godt om trigger notifikationer på din videoer og kommenterer."
    },
    "S04-06": {
      "label": "Nye Følgere",
      "description": "Recent Notifikation, Never, eller Remind Me summary for nye følgere."
    },
    "S04-07": {
      "label": "Collapse Mentioned Bruger Messages",
      "description": "Collapse multi-omtale tråd messages i compact expandable previews."
    },
    "S04-08": {
      "label": "Blokliste Management",
      "description": "View og fjern blokering blocked brugere; synced direkte med Privacy blocked brugere."
    },
    "S04-09": {
      "label": "Anti-Harassment Notifikation",
      "description": "Begræns separat, hvem der kan slå kommentarer, meninger op eller sende privat beskeder."
    },
    "S05-01": {
      "label": "Ryd Storage Space",
      "description": "Frigør cachelagrede miniaturebilleder og midlertidige data uden ved slette downloaderen eller kontoen."
    },
    "S05-02": {
      "label": "Billede Vandmærke Indstillinger",
      "description": "Vælg Deaktiveret, Center af Billede, eller Lige Bottom for exported/shared images."
    },
    "S05-03": {
      "label": "Auto-Prepare Installation Packages på Wi-Fi",
      "description": "Pre-stage app shell opdaterer kun når connected til unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Auto-Jump",
      "description": "Tilbyde en eksplicitte banner prompt når du indsæt/fokus med en KuroTube link."
    },
    "S05-05": {
      "label": "Screenshot Quick Sharing",
      "description": "Quick del knap efter afspiller frame capture (respects Vault/Inkognito regler)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Auto-pause afspilning efter Deaktiveret, 15, 30, 60, 120 min eller Brugerdefineret varighed."
    },
    "S06-01": {
      "label": "Video Kvalitet på Mobil Networks",
      "description": "Auto (Recommended), Higher Billede Kvalitet, eller Data Saver på mobildata."
    },
    "S06-02": {
      "label": "Video Kvalitet på Wi-Fi",
      "description": "Submenu radio: Auto (Recommended), Higher Billede Kvalitet, eller Data Saver."
    },
    "S06-03": {
      "label": "Lyd Kvalitet",
      "description": "Vælg Higher Lyd Kvalitet eller Normal lyd stream preference."
    },
    "S07-01": {
      "label": "Autoplay Næste Video",
      "description": "Gå automatisk videre til den næste video eller episode, når afspilningen slutter."
    },
    "S07-02": {
      "label": "Dobbelt-Tryk til Søg",
      "description": "Søgeinterval fra 5 til 60 sekunder (trin 5s), brugt til dobbelttryk og piletaster."
    },
    "S07-03": {
      "label": "Zoom til Fit Screen",
      "description": "Standardvideoformat fylder visningsområdet uden sorte letterbox-bjælker."
    },
    "S07-04": {
      "label": "Billede-i-Billede",
      "description": "Tillad floating Billede-i-Billede playback hvor supported af din browser/enhed."
    },
    "S08-01": {
      "label": "Data Saving Tilstand",
      "description": "Master skift applying data-conscious caps på tværs af streaming og downloader."
    },
    "S08-02": {
      "label": "Reducér Smart Download Kvalitet",
      "description": "Cap anbefalede baggrund smart downloader til 360p."
    },
    "S08-03": {
      "label": "Reducér Download Kvalitet",
      "description": "Automatisk begræns offline downloader til 480p eller lower."
    },
    "S08-04": {
      "label": "Kun Download over Wi-Fi eller Ubegrænset data",
      "description": "Pause downloader på metered mobilnetværk unless explicitly overridden."
    },
    "S08-05": {
      "label": "Upload over Wi-Fi Kun",
      "description": "Sæt i kø skaber video uploader på mobilnetværk indtil Wi-Fi er tilgængelig."
    },
    "S08-06": {
      "label": "Muted Afspilning hvis Feeds over Wi-Fi Kun",
      "description": "Deaktiver mobil-data animeret hover/inline previews; indlæs på Wi-Fi kun."
    },
    "S08-07": {
      "label": "Vælg Kvalitet for Every Video",
      "description": "Spørg kvalitet valg på cellular playback instead af ved ved bruge standard auto."
    },
    "S08-08": {
      "label": "Mobil Data Usage Påmindelse",
      "description": "Giv besked når høj-bitrate streaming uses significant mobildata."
    },
    "S08-09": {
      "label": "Reducér Video Kvalitet",
      "description": "Begræns afspilningsbitrate/opløsning dynamisk for at spare båndbredde."
    },
    "S09-01": {
      "label": "Download Kvalitet",
      "description": "Standard offline-opløsning: 144p, 240p, 360p, 480p, 720p, 1080p, eller 1440p."
    },
    "S09-02": {
      "label": "Download over Wi-Fi Kun",
      "description": "Kræve Wi-Fi connection før starting nye video downloader."
    },
    "S09-03": {
      "label": "Recommended Downloader",
      "description": "Tillad KuroTube til foreslå eller sætte i kø smart offline vælger på Wi-Fi."
    },
    "S09-04": {
      "label": "Brug SD Kort",
      "description": "Gem offline videoer til removable SD storage når tilgængelig på Android."
    },
    "S09-05": {
      "label": "Slet All Downloader",
      "description": "Fjern alle offline videoer med confirmation prompt showing count og freed størrelse."
    },
    "S09-06": {
      "label": "Available Storage",
      "description": "Visual linje af Internal Storage (og SD Kort hvis present) ved ved bruge real storage quota."
    },
    "S10-01": {
      "label": "Hold for Review",
      "description": "Automatisk hold flagged eller potentially inappropriate live chat messages."
    },
    "S10-02": {
      "label": "Topfans (rangliste)",
      "description": "Vis rangliste for topfans under livestreams og kanalpremierer."
    },
    "S10-03": {
      "label": "Se Tidspunkt XP",
      "description": "Earn og award live se-tidspunkt EXP toward seasonal badges."
    },
    "S10-04": {
      "label": "Superchat & Sticker Celebrations",
      "description": "Vis festlige animationer for virtuelle superchat-klistermærker i livechat."
    },
    "S11-01": {
      "label": "Accessibility Afspiller",
      "description": "Beholde afspiller kontroller visible longer med ryd focusable spring over/caption kontroller."
    },
    "S12-01": {
      "label": "Help",
      "description": "Åbn Help Center FAQ med instant søg og topic guides."
    },
    "S12-02": {
      "label": "KuroTube Privatlivspolitik",
      "description": "Læst how KuroTube protects din konto, local data, og privacy kontroller.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-03": {
      "label": "KuroTube Vilkår af Tjeneste",
      "description": "Review usage regler, skaber ejerskab, og virtuelle coin guidelines.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-04": {
      "label": "Send Feedback",
      "description": "Send bug rapporterer eller suggestions direkte til den database for Admin review.",
      "submenuGroupLabel": "Information Center"
    },
    "S12-05": {
      "label": "About KuroTube",
      "description": "App-version, build-hash, åbn-source licenses, PWA-installationsprogram, og Fællesskab Guidelines.",
      "submenuGroupLabel": "Information Center"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Konto",
      "description": "Sub-profiles, connected identity, og deletion status"
    },
    "adv-appearance": {
      "title": "Appearance",
      "description": "Mørk, Lys, AMOLED, Høj kontrast, Tema Studio & bevægelse"
    },
    "adv-language-region": {
      "title": "Sprog",
      "description": "App sprog og AI slå op oversættelse"
    },
    "adv-player": {
      "title": "Afspiller",
      "description": "Speed, gentag, remappable keyboard shortcuts, og gestures"
    },
    "adv-audio": {
      "title": "Lyd",
      "description": "SFX, equalizer presets, volume normalization, og lyd sporer"
    },
    "adv-subtitles": {
      "title": "Subtitles",
      "description": "Caption sizing, baggrund opacity, bilingual, SDH, AD & Log Sprog"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacity, speed, og Spoiler Beskyttelse link"
    },
    "adv-background-playback": {
      "title": "Background playback",
      "description": "Lyd-kun tilstand og baggrund afspil kontroller"
    },
    "adv-data-storage": {
      "title": "Data og storage",
      "description": "Historik auto-slet, cache clearing, performance tier, eksporter/importer"
    },
    "adv-notifications": {
      "title": "Notifikationer",
      "description": "Quiet timer, timezone, frequency caps, og Smart Digest"
    },
    "adv-privacy": {
      "title": "Privacy",
      "description": "Inkognito, Private Vault, abonnementer, synes godt om, og blokliste"
    },
    "adv-security": {
      "title": "Sikkerhed",
      "description": "Adgangskode, 2FA/TOTP, Passkeys, App Lock FASTGØR, aktive sessioner & revisionslog"
    },
    "adv-parental-controls": {
      "title": "Parental kontroller",
      "description": "Kids Tilstand, weekly kids rapporter, og Shorts/tidspunkt FASTGØR lock"
    },
    "adv-about": {
      "title": "About",
      "description": "Vilkår, Privatlivspolitik, Fællesskab Guidelines, Feedback, Licenser"
    }
  },
  "validation": {
    "nicknameLength": "Kaldenavn skal vær 2 til 24 tegn",
    "nicknameProhibited": "Kaldenavn indeholder en reserveret eller forbudt ord",
    "payloadObject": "Indstillinger payload skal vær en objekt",
    "invalidGender": "Ugyldig køn valg",
    "futureDob": "Date af fødsel kan ikke vær i den fremtiden",
    "signatureMax": "Personlig signatur maks. længde er 120 tegn",
    "invalidCertification": "Ugyldig certificering status",
    "breakIntervalRange": "Pause interval skal vær mellem 5 og 240 minutter",
    "shortsLimitRange": "Shorts grænse skal vær mellem 5 og 360 minutter",
    "invalidRepliesAudience": "Ugyldig valgmulighed for svar- & @-publikum",
    "invalidLikesAudience": "Ugyldig Synes godt om målgruppe mulighed",
    "invalidFollowersOption": "Ugyldig Nye Følgere mulighed",
    "invalidFieldAudience": "Ugyldig {field} målgruppe værdi",
    "invalidBlocklistArray": "Ugyldig blokliste nøgleord liste",
    "invalidWatermark": "Ugyldig vandmærke placering",
    "invalidDefaultImageQuality": "Ugyldig standard billedkvalitet",
    "invalidTimerOption": "Ugyldig timer mulighed",
    "customTimerRange": "Brugerdefineret timer minutter skal være mellem 1 og 600",
    "invalidSleepReminder": "Ugyldig søvn påmindelse mulighed",
    "invalidMobileQuality": "Ugyldig mobil netværk kvalitet",
    "invalidWifiQuality": "Ugyldig Wi-Fi kvalitet",
    "invalidAudioQuality": "Ugyldig lyd kvalitet",
    "doubleTapRange": "Dobbelt-tryk søg skal være 5 til 60 sekunder (trin 5)",
    "invalidSingleColAutoplay": "Ugyldig enkelt-kolonne autoplay mulighed",
    "invalidHomepageAutoplay": "Ugyldig forside autoplay mulighed",
    "invalidPipSize": "Ugyldig PiP størrelse mulighed",
    "invalidAudioDynamic": "Ugyldig lyd dynamisk tilstand",
    "invalidColorFilter": "Ugyldig farve filtrer tilstand",
    "invalidDownloadRes": "Ugyldig download opløsning",
    "invalidHideControlsDelay": "Ugyldig skjul afspiller kontroller forsinkelse",
    "invalidThemeMode": "Ugyldig tema tilstand",
    "invalidMotionMode": "Ugyldig bevægelse tilstand",
    "invalidLanguage": "Ugyldig sprog valg",
    "invalidAiTranslation": "Ugyldig AI oversættelse indstilling",
    "fontScaleRange": "Font scale skal være mellem 85% og 200%",
    "unknownGroup": "Ukendt indstillinger grupper: KuroTube"
  }
};

export const daHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-account-1": {
    "title": "Sådan Registrer en Ny Konto og Godkende på KuroTube",
    "summary": "KuroTube tilbyder fleksibel opstart for nye seere. Du kan oprette en officiel konto ved hjælp af bekræftet Google-login eller gennemse indhold straks via Gæstetilstand uden ved registrere dig på forhånd.",
    "prerequisites": "En aktiv internet forbindelse og en aktiv Google konto hvis du ønsker til synkroniser data på tværs af enheder.",
    "notes": "For brugere i Gæstetilstand gemmes alle data lokalt på din enhed. Du kan tilknytte en officiel Google-konto når som helst i Kontoindstillinger uden ved miste lokal sehistorik.",
    "steps": [
      {
        "title": "Åbn den Bruger Navigation Menu",
        "description": "På den KuroTube forside page, tryk den Bruger Profil ikon i den top-lige hjørne eller swipe fra den left edge til åbn den navigation skuffe.",
        "keywords": [
          "Bruger Profil",
          "Drawer Menu",
          "KuroTube"
        ]
      },
      {
        "title": "Vælg Din Authentication Method",
        "description": "Tryk Log ind med Google for automatisk synkronisering via Google Credential Manager, eller tryk Gennemse som Gæst, hvis du ønsker ved begynde ved se videoer straks uden legitimationsoplysninger.",
        "keywords": [
          "Log ind med Google",
          "Credential Manager",
          "Gæst Tilstand"
        ]
      },
      {
        "title": "Bekræft Consent og Konto Authorization",
        "description": "Følg den One-Tryk Log ind authorization prompt. Når først bekræftelse fuldfører, Din profil becomes aktiv med adgang til historik og playlister.",
        "keywords": [
          "One-Tryk Log ind",
          "Konto Authorization",
          "Bruger Profil"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Guide til Updating Visning Navn, Bruger Håndtag, og Kanal Avatar Foto",
    "summary": "Hver skaber og anime fan på KuroTube kan tilpas deres kanal identity til bygge en distinct og recognizable presence i den fællesskab.",
    "prerequisites": "Signed-i bruger konto med en 1:1 JPG, PNG, eller WebP billede for den avatar.",
    "notes": "Kanal håndtag skifter er begrænset til til gange hver 14 dage til beholde Din kanal links konsistent.",
    "steps": [
      {
        "title": "Åbn Din kanal Page",
        "description": "Tryk den Profil fane i den bund navigation linje, derefter vælg Din kanal.",
        "keywords": [
          "Profil",
          "Din kanal",
          "Identity"
        ]
      },
      {
        "title": "Åbn den Identity Editing Form",
        "description": "Tryk Rediger Profil under Din kanal navn kort til åbn den profil editor.",
        "keywords": [
          "Rediger Profil",
          "Form"
        ]
      },
      {
        "title": "Opdater Details og Upload en Ny Avatar",
        "description": "Indtast et nyt visningsnavn og et unikt kanalhandle (@brugernavn-format). Tryk på kameraikonet på dit profilbillede for ved vælge en ny avatar fra din enhed.",
        "keywords": [
          "Visning Navn",
          "Kanal Håndtag",
          "Avatar"
        ]
      },
      {
        "title": "Gem Din Skifter",
        "description": "Gennemgå din biotekst og det valgte foto, og tryk derefter på Gem ændringer. Opdateringer gælder straks på hele KuroTube.",
        "keywords": [
          "Gem Skifter",
          "KuroTube Netværk"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Adgangskode Gendannelse Procedure og Håndtering Låst Konti",
    "summary": "Hvis du glemmer din adgangskode eller Din konto er midlertidigt låst for sikkerhed, KuroTube tilbyder krypteret e-mail-baseret selv-tjeneste gendannelse.",
    "prerequisites": "Adgang til den indbakke af den e-mail adresse registreret på din KuroTube konto.",
    "notes": "Hvis den gendannelse e-mail er ikke i din primære indbakke, tjek din Spam eller Kampagner mappe.",
    "steps": [
      {
        "title": "Åbn Konto Gendannelse",
        "description": "På den log-i dialog, tryk den Glemte Adgangskode? link under den input felt.",
        "keywords": [
          "Glemte Adgangskode?",
          "Konto Gendannelse"
        ]
      },
      {
        "title": "Send en Nulstil Link Anmodning",
        "description": "Indtast din registreret e-mail adresse og tryk Send Gendannelse Link.",
        "keywords": [
          "Registreret E-mail",
          "Send Gendannelse Link"
        ]
      },
      {
        "title": "Bekræft Ved hjælp af den Sikkerhed Link",
        "description": "Åbn din e-mail app, finde den officielle besked fra KuroTeam Sikkerhed, og klik den bekræftelse link inden for dets 15-minut gyldighed vindue.",
        "keywords": [
          "KuroTeam Sikkerhed",
          "Bekræftelse Link",
          "15-Minut Expiry"
        ]
      },
      {
        "title": "Opret en Strong Ny Adgangskode",
        "description": "Vælg en ny adgangskode med ved least 8 tegn combining uppercase bogstaver, numbers, og special symbols.",
        "keywords": [
          "Strong Adgangskode",
          "8 Tegn",
          "Special Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Multiple Konti og Switching Skaber Kanal Profiler",
    "summary": "Brugere managing multiple anime kanaler (such som musik curation og gaming kanaler) kan skift profiler seamlessly uden gentagne gange logge ind out og tilbage i.",
    "notes": "Notifikation indstillinger er managed independently for hver kanal profil.",
    "steps": [
      {
        "title": "Åbn den Konto Switcher",
        "description": "Åbn den navigation skuffe, derefter tryk den lille pil næste til din primære profil navn.",
        "keywords": [
          "Drawer",
          "Konto Switcher",
          "Primære Profil"
        ]
      },
      {
        "title": "Vælg en Konto eller Tilføj en Ny One",
        "description": "Tryk en anden gemt kanal profil fra den liste, eller tryk Tilføj Konto til link en additional konto.",
        "keywords": [
          "Tilføj Konto",
          "Kanal Liste"
        ]
      },
      {
        "title": "Bekræft Session Skift",
        "description": "KuroTube indlæser straks konfigurationen, historikken og tilladelserne for den valgte kanal.",
        "keywords": [
          "Session Skift",
          "Tilladelser"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "Sådan Bekræft en Ny E-mail Adresse Efter Registration",
    "summary": "Verifying din e-mail lets du recover Din konto, modtag sikkerhed advarsler, og låse op fuld upload og kommentar funktioner på KuroTube.",
    "notes": "Bekræftelse links forbliver gyldig for 24 timer og kan vær resent fra Konto Indstillinger.",
    "steps": [
      {
        "title": "Tjek Din Registreret E-mail Indbakke",
        "description": "Åbn den indbakke af din registreret e-mail og look for den officielle KuroTube E-mail Confirmation besked.",
        "keywords": [
          "E-mail Bekræftelse",
          "Indbakke"
        ]
      },
      {
        "title": "Klik Bekræft eller Indtast den Kode",
        "description": "Tryk Bekræft Nu inde i den e-mail eller indtast den 6-digit confirmation kode i den app bekræftelse dialog.",
        "keywords": [
          "Confirmation Kode",
          "Bekræft Nu"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Regler for Vælge en Unique @brugernavn Håndtag og Custom Kanal Link",
    "summary": "Kanalhandles lader seere finde din kanal direkte med et @-præfiks og giver dig en ren, brugerdefineret kort URL.",
    "notes": "Previously brugt håndterer er released efter en 14-dag cooldown period.",
    "steps": [
      {
        "title": "Åbn Håndtag Indstillinger i Rediger Profil",
        "description": "Gå til Profil > Rediger Profil og finde den Kanal Håndtag felt.",
        "keywords": [
          "Kanal Håndtag",
          "Short URL"
        ]
      },
      {
        "title": "Brug System-Tilladt Tegn",
        "description": "Brug 3 til 30 tegn med lowercase bogstaver, numbers, dots, underscores, eller hyphens uden spaces.",
        "keywords": [
          "Tilladt Tegn",
          "Unik Brugernavn"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Uploader og Customizing Din Skaber Kanal Header Banner",
    "summary": "EN kanal banner tilbyder wide visual branding ved den top af Din kanal page på tværs af phones og tablets.",
    "prerequisites": "Prepare en billede ved least 2048x1152 pixels med vigtig tekst centered i den safe area.",
    "steps": [
      {
        "title": "Åbn Administrer Kanal",
        "description": "Gå til Din kanal og tryk Rediger Profil eller den pencil ikon på den banner area.",
        "keywords": [
          "Kanal Banner",
          "Rediger Profil"
        ]
      },
      {
        "title": "Vælg og Crop den Banner Billede",
        "description": "Vælg en billede fra din gallery, juster den crop so den core artwork fits mobil viewports, og tryk Gem.",
        "keywords": [
          "Crop Banner",
          "Safe Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Adding Bio Descriptions, Release Tidsplaner, og Social Media Links",
    "summary": "At udfylde Om-afsnittet hjælper nye seere med ved forstå dit animeindholdsfokus og finde dine officielle fællesskabslinks.",
    "steps": [
      {
        "title": "Åbn den Om Felt i Rediger Profil",
        "description": "Gå til Profil > Rediger Profil og rul til Kanal Beskrivelse.",
        "keywords": [
          "Kanal Bio",
          "Om Kanal"
        ]
      },
      {
        "title": "Tilføj Officielle Links og Gem",
        "description": "Skriv Din kanal summary og tilføj up til 5 bekræftet eksterne links such som X, Discord, eller din skaber site.",
        "keywords": [
          "Social Links",
          "Release Tidsplan"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility og Applying for den Kanal Bekræftet Badge",
    "summary": "Den bekræftet checkmark bekræfter den authenticity af officielle studios, VTubers, anisong musicians, eller populære skabere på KuroTube.",
    "prerequisites": "Ved least 10,000 aktiv abonnenter, en fuldført profil, og konsistent originale uploader.",
    "steps": [
      {
        "title": "Tjek Eligibility i Skaber Studio",
        "description": "Åbn Profil > Skaber Studio > Bekræftelse Status til tjek automatisk eligibility criteria.",
        "keywords": [
          "Bekræftet Badge",
          "Bekræftelse Status"
        ]
      },
      {
        "title": "Send den Authenticity Gennemgå Form",
        "description": "Attach brand identity proof eller officielle portfolio links, og vent 5–7 business dage for KuroTeam gennemgå.",
        "keywords": [
          "Authenticity Gennemgå",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Funktionsforskelle mellem Gæstetilstand og registrerede konti",
    "summary": "Forstå forskellene mellem ved gennemse som Gæst og ved logge ind med en officiel konto, så du kan vælge det, der passer til dine behov.",
    "steps": [
      {
        "title": "Tjek Gæstetilstandens muligheder",
        "description": "I Gæstetilstand kan du frit se 60FPS-videoer, søge indhold og beholde lokal historik på én enhed.",
        "keywords": [
          "Gæst Tilstand",
          "Local Historik"
        ]
      },
      {
        "title": "Låse op Full Funktioner af Signing I",
        "description": "Log ind til abonner til kanaler, opslag Danmaku, brug KuroTube, og synkroniser playlister til den cloud.",
        "keywords": [
          "Officielle Konto",
          "Cloud Synkroniser"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Overførsel af Gæstetilstand-historik og gemte lister til en ny konto",
    "summary": "Når du opgraderer fra Gæstetilstand til en officiel konto, flettes din seneste lokale sehistorik og dine gemte lister problemfrit.",
    "steps": [
      {
        "title": "Log ind fra en Aktiv Gæst Session",
        "description": "Åbn skuffen eller profilen under en gæstesession, og tryk derefter på Log ind eller Registrer.",
        "keywords": [
          "Data Migration",
          "Gæst Session"
        ]
      },
      {
        "title": "Godkend Merging Local Data",
        "description": "Når prompted, vælg Merge Local Historik til transfer Se Senere og enhed historik til Din konto.",
        "keywords": [
          "Merge Historik",
          "Se Senere"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Switching App Interface Sprog Mellem Indonesian og English",
    "summary": "KuroTube understøtter instant live sprog switching på tværs af den interface uden restarting den app.",
    "steps": [
      {
        "title": "Åbn Visning Indstillinger",
        "description": "Åbn Indstillinger fra den sidebar eller profil menu, derefter vælg Visning & App.",
        "keywords": [
          "Sprog Indstillinger",
          "Visning & App"
        ]
      },
      {
        "title": "Vælg Din Preferred Sprog",
        "description": "Vælg English eller Bahasa Indonesia i den sprog selector. Alle navigation labels og menus opdater straks.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "Sådan Anmodning Permanent Konto Deletion og den 14-Dag Grace Period",
    "summary": "Brugere kan permanently slet deres konto og personlig data med en 14-dag grace period protecting against accidental deletion.",
    "notes": "Under den 14-dag grace period, du kan annuller deletion når som helst af logge ind tilbage i.",
    "steps": [
      {
        "title": "Adgang Deletion Muligheder i Indstillinger",
        "description": "Gå til Indstillinger > Konto & Sikkerhed og rul til den Danger Zone ved den bund.",
        "keywords": [
          "Slet Konto",
          "Danger Zone"
        ]
      },
      {
        "title": "Bekræft Deletion Tidsplan",
        "description": "Tryk Anmodning Konto Deletion og fuldført bekræftelse. Den konto enters en 14-dag hold før permanent fjernelse.",
        "keywords": [
          "14-Dag Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling en Konto Deletion Anmodning Før den Deadline",
    "summary": "Hvis du skift din mind efter scheduling konto closure, du kan gendan Din konto i one tryk.",
    "steps": [
      {
        "title": "Log Tilbage I den Scheduled Konto",
        "description": "Log ind ved hjælp af din e-mail og adgangskode før den planlagt deletion dato.",
        "keywords": [
          "Annuller Konto Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tryk Annuller Deletion",
        "description": "Åbn Indstillinger > Konto & Sikkerhed og tryk Annuller Konto Deletion til gendan fuld services.",
        "keywords": [
          "Konto Gendannelse",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Downloader en Kopier af Din Personlig Data og Aktivitet Arkiver",
    "summary": "Data eksporter lets du tilbage up se historik, kommentarer, og video metadata i JSON eller CSV format.",
    "steps": [
      {
        "title": "Åbn Privatliv & Data Indstillinger",
        "description": "Navigate til Indstillinger > Privatliv & Data og vælg Eksporter My Data.",
        "keywords": [
          "Eksporter Data",
          "Personlig Arkiver"
        ]
      },
      {
        "title": "Vælg Kategorier og Download Fil",
        "description": "Tjek den data kategorier til inkluder og tryk Opret Arkiver. EN download link er sendt til din bekræftet e-mail.",
        "keywords": [
          "JSON",
          "CSV",
          "Download Arkiver"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linkning og Changing den Primære E-mail Adresse på KuroTube",
    "summary": "Updating din primære e-mail ensures sikkerhed advarsler og notifikationer beholde arriving hvis din gammel indbakke er retired.",
    "steps": [
      {
        "title": "Gå til Konto & Sikkerhed Indstillinger",
        "description": "Åbn Indstillinger og vælg Registreret E-mail ved den top af den Konto & Sikkerhed fane.",
        "keywords": [
          "Skift E-mail",
          "Primære E-mail"
        ]
      },
      {
        "title": "Bekræft Ownership af Gammel og Ny Emails",
        "description": "Bekræft via den OTP sendt til din gammel e-mail, derefter klik den activation link i din ny indbakke.",
        "keywords": [
          "Bekræft Ny E-mail",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Profil Online Status og Fællesskab Availability",
    "summary": "Du kan kontrol whether den green online indicator dot på din avatar er synlig til skabere og friends.",
    "steps": [
      {
        "title": "Åbn Profil Privatliv Indstillinger",
        "description": "Gå til Profil > Indstillinger > Privatliv & Data.",
        "keywords": [
          "Online Status",
          "Profil Privatliv"
        ]
      },
      {
        "title": "Skift Presence Indicator På eller Off",
        "description": "Skift Vis Online Status på eller off baseret på din privatliv preference.",
        "keywords": [
          "Green Dot",
          "Privatliv"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Syncing Profil og Indstillinger Across Telefon og Tablet",
    "summary": "Playlists, afspilning progress, og visning indstillinger automatisk synkroniser når du Log ind på en anden enhed.",
    "steps": [
      {
        "title": "Brug den Samme Google eller E-mail Konto",
        "description": "Bekræft both enheder er signed i den identical KuroTube konto ID.",
        "keywords": [
          "Synkroniser",
          "Multi-Enhed"
        ]
      },
      {
        "title": "Trække Down til Opdater Data",
        "description": "Træk ned for ved opdatere på Profil eller Forside for straks ved indlæse din seneste sefremgang.",
        "keywords": [
          "Trække til Opdater",
          "Se Progress"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Din konto Adgangskode Periodically i Sikkerhed Indstillinger",
    "summary": "Updating din adgangskode regularly hjælper protect skaber konti against credential leaks på third-fest services.",
    "steps": [
      {
        "title": "Åbn den Skift Adgangskode Form",
        "description": "Gå til Indstillinger > Konto & Sikkerhed og finde den Skift Adgangskode panel.",
        "keywords": [
          "Skift Adgangskode",
          "Konto Sikkerhed"
        ]
      },
      {
        "title": "Indtast Current og Ny Passwords",
        "description": "Indtast din current adgangskode, skriv en ny adgangskode af ved least 8 tegn og bekræft det, derefter tryk Gem.",
        "keywords": [
          "Current Adgangskode",
          "Ny Adgangskode"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Offentlig Profil Cards på Din kanal Page",
    "summary": "Din offentlig profil kort displays abonnent count, total videoer, og en kort summary synlig til visitors.",
    "steps": [
      {
        "title": "Preview Din Offentlig Kanal",
        "description": "Åbn Profil og tryk Vis Kanal til inspect how visitors se Din kanal.",
        "keywords": [
          "Vis Kanal",
          "Profil Kort"
        ]
      },
      {
        "title": "Juster Layout og Synlighed",
        "description": "Brug privatliv skifter til beslutte whether din abonnementer liste og likede videoer vises på offentlig faner.",
        "keywords": [
          "Offentlig Faner",
          "Synlighed"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Adding en Backup Telefon Number for Emergency Gendannelse",
    "summary": "En aktiv mobil telefon number serves som en fast fallback hvis du miste adgang til din primære e-mail indbakke.",
    "steps": [
      {
        "title": "Åbn Konto Sikkerhed Indstillinger",
        "description": "Navigate til Indstillinger > Konto & Sikkerhed og vælg Gendannelse Telefon.",
        "keywords": [
          "Telefon Number",
          "Emergency Gendannelse"
        ]
      },
      {
        "title": "Bekræft den 6-Digit SMS Kode",
        "description": "Indtast din telefon number med land kode (e.g. +62) og send den 6-digit SMS kode.",
        "keywords": [
          "SMS Kode",
          "Land Kode"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Håndtering Midlertidig Konto Suspension Notices",
    "summary": "Forstå midlertidig suspension reasons og how til send en officielle anke hvis en begrænsning var triggered mistakenly.",
    "steps": [
      {
        "title": "Læst den Notice Reason",
        "description": "Gennemgå den begrænsning details sendt til din registreret e-mail eller displayed i den log-i banner.",
        "keywords": [
          "Konto Suspenderet",
          "Politik Overtrædelse"
        ]
      },
      {
        "title": "Send en Anke via Understøtter Form",
        "description": "Tryk Send Anke og clearly forklare den context so moderators kan gennemgå Din konto status.",
        "keywords": [
          "Send Anke",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Indstilling Tidspunkt Zone Indstillinger og Premiere Dato Formats",
    "summary": "Tidspunkt zone indstillinger sørg for anime Premiere countdowns og ny episode release tidsplaner afspejle din local tidspunkt nøjagtigt.",
    "steps": [
      {
        "title": "Åbn Visning & App Indstillinger",
        "description": "Gå til Indstillinger > Visning & App og finde Tidspunkt Zone.",
        "keywords": [
          "Tidspunkt Zone",
          "Local Tidspunkt"
        ]
      },
      {
        "title": "Aktiver Automatic Enhed Detection",
        "description": "Vælg Følg System Tidspunkt Zone eller manually vælg en zone such som Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Tidsplan"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Business, VTuber Agency, og Musik Label Brand Konti",
    "summary": "Brand konti tillad multiple managers til operate en officielle kanal uden sharing den primære ejer adgangskode.",
    "steps": [
      {
        "title": "Convert til en Brand Kanal i Studio",
        "description": "Åbn Skaber Studio > Kanal Indstillinger > Team Tilladelser.",
        "keywords": [
          "Brand Konto",
          "VTuber Agency"
        ]
      },
      {
        "title": "Inviter Trusted Managers eller Editors",
        "description": "Indtast team medlem emails og assign dem roles som Manager, Editor, eller Analytics Viewer.",
        "keywords": [
          "Team Roles",
          "Kanal Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Google One-Tryk Log-I Failures på Android",
    "summary": "Hvis den Google log-i prompt mislykkes til vises eller indlæs Din konto, følg disse Credential Manager troubleshooting steps.",
    "steps": [
      {
        "title": "Sørg for Google Afspil Services Er Installed og Aktiv",
        "description": "Tjek for Google Afspil Services opdaterer på din Android enhed og bekræft ved least one Google konto er signed i.",
        "keywords": [
          "Google Afspil Services",
          "One-Tryk"
        ]
      },
      {
        "title": "Brug Alternative E-mail Log-I",
        "description": "Hvis issues persist på non-GMS enheder, brug Log ind med E-mail & Adgangskode på den log ind skærm.",
        "keywords": [
          "Alternative Log ind",
          "E-mail Adgangskode"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Out Safely på Delt Enheder",
    "summary": "Always Log ud efter ved hjælp af en borrowed telefon eller tablet so din se historik og KuroTube balance forbliver protected.",
    "steps": [
      {
        "title": "Åbn den Konto Menu i den Top-Lige Corner",
        "description": "Tryk Din profil avatar i den header eller åbn den Profil fane i den bund navigation linje.",
        "keywords": [
          "Log ud",
          "Delt Enhed"
        ]
      },
      {
        "title": "Vælg Log ud og Ryd Session Cache",
        "description": "Tryk på Log ud. Appen rydder dit aktive sessionstoken og vender sikkert tilbage til Gæstetilstand.",
        "keywords": [
          "Log ud",
          "Session Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Guide til Watching 60FPS Ultra HD Anime og Opløsning Indstillinger",
    "summary": "KuroTube er bygget til afspil anime og action animation ved native 60FPS høj frame rates, leverer mærkbart glattere kamp koreografi og visuelle effekter end standard afspillere.",
    "prerequisites": "Minimal internet forbindelse hastighed af 10 Mbps for 1080p 60FPS og 25 Mbps for 4K UHD.",
    "notes": "Hvis din internet hastighed fluctuates, KuroTube intelligently aktiverer adaptive bitrate streaming til beholde afspilning smooth.",
    "steps": [
      {
        "title": "Åbn Video Afspiller Indstillinger",
        "description": "Mens en video er afspiller, tryk den skærm til afslør den afspiller kontroller, derefter tryk den Tandhjul (Indstillinger) ikon i den top-lige hjørne.",
        "keywords": [
          "Afspiller Kontroller",
          "Tandhjul Ikon",
          "Indstillinger"
        ]
      },
      {
        "title": "Vælg Video Kvalitet Menu",
        "description": "I den pop-up menu, vælg Video Kvalitet. Du vil se en liste af tilgængelig resolutions labeled med 60FPS.",
        "keywords": [
          "Video Kvalitet",
          "60FPS Opløsning",
          "1080p60"
        ]
      },
      {
        "title": "Anvend Preferred Opløsning",
        "description": "Vælg 1080p 60FPS eller 4K 60FPS. Den afspiller transitions seamlessly uden interrupting lyd afspilning.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "Sådan Brug Billede-i-Billede (PiP) og Mini Afspiller",
    "summary": "Billede-i-Billede (PiP) lets du se anime episoder i en floating mini vindue mens ved hjælp af anden apps eller gennemsyn KuroTube.",
    "prerequisites": "Billede-i-Billede (PiP) tilladelse er aktiveret i din Android enhed system indstillinger.",
    "notes": "Til luk den PiP vindue, simply træk det onto den dismiss X ved den bund af din skærm.",
    "steps": [
      {
        "title": "Afspil Video i Standard eller Fullscreen Vis",
        "description": "Start afspiller din chosen anime video, derefter tryk den skærm til visning den afspiller kontrol linje.",
        "keywords": [
          "Kontrol Linje",
          "Anime Video"
        ]
      },
      {
        "title": "Tryk den Billede-i-Billede Ikon",
        "description": "Tryk den PiP (dual-skærm) knap i den bund afspiller kontroller, eller tryk din Android Forside knap/gesture mens afspilning er aktiv.",
        "keywords": [
          "PiP Ikon",
          "Dual Screen",
          "Forside Knap"
        ]
      },
      {
        "title": "Flyt og Resize den Mini Vindue",
        "description": "Drag den floating vindue til nogen hjørne af din skærm eller ændre størrelse det ved hjælp af en two-finger knib-til-zoom gesture.",
        "keywords": [
          "Floating Vindue",
          "Pinch-til-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Theater Tilstand og Screen Auto-Rotation Indstillinger",
    "summary": "Theater Tilstand tilbyder en cinematic visnings frame af widening den afspiller på tværs af den viewport uden hiding kommentarer eller descriptions.",
    "notes": "Du kan lock skærm orientation til prevent accidental rotation ved hjælp af den Rotation Lock skift i den quick afspiller menu.",
    "steps": [
      {
        "title": "Åbn Video Visning Kontroller",
        "description": "Tryk den afspiller video skærm og finde den Theater Tilstand ikon på den lige side af den kontrol linje.",
        "keywords": [
          "Theater Tilstand",
          "Video Kontroller"
        ]
      },
      {
        "title": "Skift til Cinematic Fullscreen Orientation",
        "description": "Tryk den Fullscreen knap eller rotate din telefon i landscape orientation hvis system Auto-Rotate er aktiveret.",
        "keywords": [
          "Fullscreen",
          "Auto-Rotate",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Undertekster, Timing Synkroniser, og Tekst Styling",
    "summary": "KuroTube understøtter officielle og fællesskab multi-sprog undertekster med skarpe, customizable typography tailored for smartphone-skærme.",
    "notes": "Hvis undertekster lag behind tegn dialogue af en few milliseconds, brug den Undertekst Synkroniser slider i den avanceret menu.",
    "steps": [
      {
        "title": "Slå På Lukket Tekstning",
        "description": "Tryk den CC ikon på den afspiller linje til aktiver undertekster straks.",
        "keywords": [
          "CC Ikon",
          "Lukket Tekstning",
          "Undertekster"
        ]
      },
      {
        "title": "Vælg Tilgængelig Sprog",
        "description": "Vælg din foretrukne sprog, such som Bahasa Indonesia eller English, fra den undertekst sprog liste.",
        "keywords": [
          "Indonesian",
          "English",
          "Officielle Undertekster"
        ]
      },
      {
        "title": "Juster Tekst Størrelse og Background Contrast",
        "description": "Gå til Afspiller Indstillinger > Undertekst Style til juster font størrelse (Small, Medium, Large) og drop-shadow contrast.",
        "keywords": [
          "Undertekst Style",
          "Font Størrelse",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Lyd Sporer (Original Seiyuu vs. Indonesian Dub)",
    "summary": "Valgt anime titles på KuroTube inkluder multi-spor lyd, allowing du til skift mellem originale Japanese stemme acting og officielle Indonesian dubbing.",
    "notes": "Dual lyd availability depends på den licensing vilkår af hver anime distributor på den platform.",
    "steps": [
      {
        "title": "Åbn Lyd Spor Menu",
        "description": "Tryk den Tandhjul ikon på den afspiller kontroller og vælg Lyd Spor.",
        "keywords": [
          "Tandhjul Ikon",
          "Lyd Spor"
        ]
      },
      {
        "title": "Vælg Tegn Stemme Sprog",
        "description": "Vælg Japanese (Original) eller Indonesian (Dub). Lyd skifter instantly uden restarting afspilning fra den beginning.",
        "keywords": [
          "Japanese Lyd",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Saving Mobil Data og Optimizing Netværk Usage",
    "summary": "Til reduce mobil data usage mens traveling eller på metered networks, KuroTube tilbyder en smart Data Saver tilstand.",
    "notes": "Når først din enhed reconnects til Wi-Fi, video kvalitet automatisk vender tilbage til din highest preference.",
    "steps": [
      {
        "title": "Åbn App Indstillinger",
        "description": "Åbn Indstillinger fra den navigation sidebar eller Din profil ikon.",
        "keywords": [
          "Indstillinger",
          "Data Saver"
        ]
      },
      {
        "title": "Aktiver Data Saver Tilstand",
        "description": "Slå på den Data Saver skift. Denne automatisk caps streaming opløsning ved 480p når som helst en cellular netværk er detected.",
        "keywords": [
          "Data Saver",
          "480p Cap",
          "Cellular Netværk"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "Sådan Download Videoer og Se Offline",
    "summary": "Du kan gem anime videoer i local app storage til se når som helst på flights eller i areas uden mobil reception.",
    "prerequisites": "Ved least 500 MB af gratis internal storage space på din enhed.",
    "notes": "Downloaded videoer er system-krypteret og gemt securely inde i KuroTube's internal app directory.",
    "steps": [
      {
        "title": "Vælg en Video til Download",
        "description": "Åbn den se page af den anime video du ønsker til gem lokalt.",
        "keywords": [
          "Local Storage",
          "Download Video"
        ]
      },
      {
        "title": "Tryk den Download Knap",
        "description": "I den action linje under den video titel, tryk Download (Offline). Vælg din foretrukne download kvalitet (Standard 480p eller HD 720p).",
        "keywords": [
          "Download",
          "Offline Gem",
          "Download Kvalitet"
        ]
      },
      {
        "title": "Adgang Gemt Videoer i Offline Bibliotek",
        "description": "Når først gemt, videoer kan vær afspillet når som helst fra Offline Downloader i den Profil fane med nul mobil data påkrævet.",
        "keywords": [
          "Offline Downloader",
          "Zero Data"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Video Afspilning Hastighed fra 0.25x til 2.0x",
    "summary": "Juster afspilning hastighed til pause down sakuga animation frames i slow bevægelse eller hastighed gennem episode recaps.",
    "steps": [
      {
        "title": "Åbn Afspilning Hastighed Menu",
        "description": "Tryk den Tandhjul ikon i den afspiller og vælg Afspilning Hastighed.",
        "keywords": [
          "Afspilning Hastighed",
          "Slow Bevægelse"
        ]
      },
      {
        "title": "Vælg Desired Hastighed Multiplier",
        "description": "Vælg 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, eller 2.0x. Lyd pitch er automatisk preserved so voices bliv natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Ved hjælp af Dobbelt-Tryk Gestures til Fast-Spol frem og Spol tilbage",
    "summary": "Spring over scenes eller afspil igen key dialogue lines instantly uden manually dragging den progress linje.",
    "steps": [
      {
        "title": "Dobbelt-Tryk den Lige eller Left Side",
        "description": "Dobbelt-tryk den lige side af den afspiller til spring over spol frem 10 sekunder, eller den left side til spol tilbage 10 sekunder.",
        "keywords": [
          "Dobbelt Tryk",
          "Søg 10s"
        ]
      },
      {
        "title": "Tilpas Søg Trin Duration",
        "description": "Du kan tilpas den jump interval (5, 10, 15, eller 30 sekunder) inde i Afspiller Indstillinger.",
        "keywords": [
          "Søg Interval",
          "Afspiller Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Screen Brightness og Lydstyrke med Swipe Gestures",
    "summary": "I fullscreen tilstand, vertical swipes på either side juster brightness og lyd lydstyrke uden opening system panels.",
    "steps": [
      {
        "title": "Swipe Left Side for Brightness",
        "description": "I fullscreen tilstand, swipe up eller down på den left half af den skærm til juster visning brightness.",
        "keywords": [
          "Screen Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Lige Side for Media Lydstyrke",
        "description": "Swipe up eller down på den lige half af den skærm til hæve eller lower Android media lydstyrke smoothly.",
        "keywords": [
          "Media Lydstyrke",
          "Lyd Synkroniser"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Aktivering Spring intro over og Spring outro over Knapper",
    "summary": "Under multi-episode-marathons, den automatisk Spring intro over knap springer du direkte i den main historie.",
    "steps": [
      {
        "title": "Aktiver Intro Markers i Afspiller Indstillinger",
        "description": "Gå til Indstillinger > Afspilning og aktiver Vis Spring intro over & Outro Knapper.",
        "keywords": [
          "Spring intro over",
          "Outro",
          "Binge Se"
        ]
      },
      {
        "title": "Tryk Spring over Når den Opening Tema Starter",
        "description": "EN floating Spring intro over knap vises for 8 sekunder ved den beginning af den opening sequence.",
        "keywords": [
          "Spring over Knap",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Video Kapitler og Segment Timestamps",
    "summary": "Long-form videoer such som anime anmeldelser eller OST compilations funktion chapter markers so du kan jump direkte til specific segments.",
    "steps": [
      {
        "title": "Vis Segments på den Progress Linje",
        "description": "Notice den divider ticks along den progress linje under den afspiller marking boundaries mellem kapitler.",
        "keywords": [
          "Video Kapitler",
          "Progress Segments"
        ]
      },
      {
        "title": "Åbn Full Chapter Liste",
        "description": "Tryk den chapter label næste til den timer til vis den fuldført chapter liste med preview thumbnails.",
        "keywords": [
          "Chapter Liste",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Aktivering Auto Gentag Tilstand for Musik Videoer",
    "summary": "Lyt til din favorit anime opening, OST, eller remix på continuous gentag af enabling Gentag tilstand.",
    "steps": [
      {
        "title": "Åbn Afspiller Additional Muligheder",
        "description": "Tryk den Tandhjul ikon mens afspiller en musik video eller nogen clip.",
        "keywords": [
          "Gentag Video",
          "Gentag Afspilning"
        ]
      },
      {
        "title": "Slå På den Gentag Skift",
        "description": "Slå på Gentag. Den video vil seamlessly restart fra 0:00 som soon som det afslutter.",
        "keywords": [
          "Anime Musik",
          "Gentag"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Næste-Episode Autoplay",
    "summary": "Autoplay automatisk køer og afspiller den næste episode eller relateret video efter en 5-sekund countdown ved den slut.",
    "steps": [
      {
        "title": "Finde den Autoplay Skift Over den Afspiller",
        "description": "I den top afspiller overlay eller over den Up Næste liste, finde den Autoplay skift skift.",
        "keywords": [
          "Autoplay",
          "Næste Episode"
        ]
      },
      {
        "title": "Skift På eller Off som Desired",
        "description": "Skift det på for continuous afspilning, eller slå det off hvis du ønsker afspilning til stop efter en enkelt video.",
        "keywords": [
          "Autoplay Skift",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Ved hjælp af Screen Lock til Prevent Accidental Touches",
    "summary": "Touch lock deaktiverer alle afspiller knapper og gestures mens du hold din telefon comfortably.",
    "steps": [
      {
        "title": "Tryk den Lock Ikon i Fullscreen",
        "description": "Indtast fullscreen tilstand og tryk den Padlock (Screen Lock) ikon på den bund kontrol linje.",
        "keywords": [
          "Screen Lock",
          "Touch Lock"
        ]
      },
      {
        "title": "Låse op med Tryk og Hold",
        "description": "Til gendan afspiller kontroller, tryk den skærm once og tryk og hold den Låse op knap for 1 sekund.",
        "keywords": [
          "Låse op",
          "Accidental Touch Beskyttelse"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Afspiller Video Lyd i den Background med Screen Off",
    "summary": "Beholde listening til otaku podcasts, anisong sporer, og anime diskussioner i den baggrund even når switching apps eller locking din skærm.",
    "steps": [
      {
        "title": "Aktiver Background Afspil",
        "description": "Gå til Indstillinger > Afspilning og aktiver Afspil Lyd i Background.",
        "keywords": [
          "Background Afspil",
          "Screen Off"
        ]
      },
      {
        "title": "Kontrol via Android Media Notifikation",
        "description": "Når den app er minimeret, pause eller spring over sporer direkte fra den Android media notifikation shade.",
        "keywords": [
          "Media Notifikation",
          "Anisong Lyd"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing den Up Næste Sæt i kø Uden Interrupting Afspilning",
    "summary": "Bygge en sequential sætte i kø af videoer for din visnings session mens den current video beholder afspiller smoothly.",
    "steps": [
      {
        "title": "Tryk den Three-Dot Menu på en Anbefalede Video",
        "description": "Mens gennemsyn suggested videoer under den afspiller, tryk den tre-prikkers-menu på nogen video kort.",
        "keywords": [
          "Afspil Sæt i kø",
          "Up Næste"
        ]
      },
      {
        "title": "Vælg Tilføj til Sæt i kø",
        "description": "Vælg Føj til kø for ved tilføje til sidst, eller Afspil næste for ved placere den straks som næste i køen.",
        "keywords": [
          "Afspil Næste",
          "Administrer Sæt i kø"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Video til Fill den Entire Telefon Screen (Zoom-til-Fill)",
    "summary": "Eliminate black pillarbox bars på tall smartphone displays (20:9 eller 21:9) med en outward knib gesture.",
    "steps": [
      {
        "title": "Indtast Full Landscape Tilstand",
        "description": "Indtast fullscreen tilstand første so den fuld visning canvas er aktiv.",
        "keywords": [
          "Zoom til Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform en Two-Finger Pinch Out",
        "description": "Spread two fingers på tværs af den video til expand til den bezel edges, og knib inward til revert til native 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Original Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Watching HDR Videoer og Høj Dynamisk Range Indstillinger",
    "summary": "På moderne OLED screens, HDR-tagged videoer levere richer colors og luminous contrast under anime battle effects.",
    "prerequisites": "Enhed funktioner en HDR10-capable eller OLED visning panel.",
    "steps": [
      {
        "title": "Tjek den HDR Badge i Kvalitet Menu",
        "description": "Tryk Tandhjul Ikon > Video Kvalitet og vælg en opløsning displaying den HDR badge (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Visning"
        ]
      },
      {
        "title": "Tillad Automatic Peak Brightness",
        "description": "Den afspiller automatisk boosts midlertidig peak brightness so mørk-scene details forbliver ryd.",
        "keywords": [
          "Peak Brightness",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Videoer til TV via Chromecast & Cast",
    "summary": "Enjoy anime på din Smart TV med family ved hjælp af wireless casting over den samme Wi-Fi netværk.",
    "prerequisites": "Both din telefon og Smart TV er forbundet til den samme Wi-Fi netværk.",
    "steps": [
      {
        "title": "Tryk den Cast Ikon i den Afspiller Corner",
        "description": "Tryk den video afspiller og tryk den skærm-med-Wi-Fi (Cast) ikon ved den top.",
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": "Vælg Target Enhed",
        "description": "Vælg din Smart TV eller Chromecast fra den liste. Din telefon derefter acts som en afspilning remote.",
        "keywords": [
          "Remote Kontrol",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Technical Afspiller Diagnostics (Stats for Nerds)",
    "summary": "Overvåg real-tidspunkt telemetry such som aktiv opløsning, dropped frames, video codec, og netværk buffer health.",
    "steps": [
      {
        "title": "Aktiver Diagnostics i Indstillinger",
        "description": "Gå til Indstillinger > Afspilning > Stats for Nerds og slå den skift på.",
        "keywords": [
          "Stats for Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Åbn Stats Overlay Under Afspilning",
        "description": "Tryk den tre-prikkers-menu på den afspiller og vælg Vis Stats for Nerds til overvåg bitrate og netværk health.",
        "keywords": [
          "AV1 Codec",
          "Netværk Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Aktivering Cinematic Ambient Tilstand Omkring den Afspiller",
    "summary": "Ambient Tilstand casts en diskret glow under den video frame den dynamically matches den anime scene's farve palette.",
    "steps": [
      {
        "title": "Åbn Afspiller Visning Indstillinger",
        "description": "Mens ser i standard portrait vis, tryk den Tandhjul ikon på den afspiller kontroller.",
        "keywords": [
          "Ambient Tilstand",
          "Farve Palette"
        ]
      },
      {
        "title": "Slå På Ambient Tilstand",
        "description": "Aktiver Ambient Tilstand til soften den transition mellem den video frame og den mørk OLED baggrund.",
        "keywords": [
          "Mørk Background",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Ved hjælp af Thumbnail Previews Når Scrubbing den Tidslinje",
    "summary": "Se live frame thumbnails lige over din finger mens dragging den tidslinje til finde den exact scene du ønsker.",
    "steps": [
      {
        "title": "Touch og Hold den Scrubber Thumb",
        "description": "Placer din finger på den afspilning scrubber dot og slide gently left eller lige.",
        "keywords": [
          "Tidslinje Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": "Slide Upward for Fine Precision Seeking",
        "description": "Drag din finger slightly upward mens scrubbing til zoom i enkelt-sekund seeking precision.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Afspiller High-Opløsning Lyd for Concerts & Musik Videoer",
    "summary": "Videoer tagged Musik / MV levere høj-bitrate lyd streams til preserve instrument clarity og vocal nuance.",
    "steps": [
      {
        "title": "Vælg HD Video Kvalitet eller Higher",
        "description": "Lav sure Data Saver tilstand eller lav 240p opløsning er ikke aktiv.",
        "keywords": [
          "Hi-Res Lyd",
          "Anime MV"
        ]
      },
      {
        "title": "Aktiver High-Kvalitet Lyd Priority i Indstillinger",
        "description": "Under Indstillinger > Afspilning, aktiver High-Kvalitet Lyd Priority for fuld-bitrate Opus/AAC streaming.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Aktivering Stable Lydstyrke til Prevent Sudden Loudness Jumps",
    "summary": "Balances lydstyrke levels mellem quiet dialogue scenes og explosive action sequences for comfortable earphone listening.",
    "steps": [
      {
        "title": "Åbn Video Afspiller Indstillinger",
        "description": "Tryk den Tandhjul ikon på den afspiller video og finde Additional Indstillinger.",
        "keywords": [
          "Stable Lydstyrke",
          "Lyd Normalization"
        ]
      },
      {
        "title": "Slå På Stable Lydstyrke",
        "description": "Slå på Stable Lydstyrke so dynamisk range differences er leveled automatisk i real tidspunkt.",
        "keywords": [
          "Dynamisk Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Indstilling en Søvn Timer for Late-Night Visnings",
    "summary": "Tidsplan automatisk afspilning pause so videoer gør ikke bliver ved med ved køre natten over hvis du falde asleep.",
    "steps": [
      {
        "title": "Åbn Søvn Timer Menu",
        "description": "Tryk den Tandhjul ikon i den afspiller og vælg Søvn Timer.",
        "keywords": [
          "Søvn Timer",
          "Auto Pause"
        ]
      },
      {
        "title": "Vælg Countdown Duration",
        "description": "Vælg 15 minutter, 30 minutter, 60 minutter, eller Slut af Video. Afspilning pauser automatisk når den timer expires.",
        "keywords": [
          "Countdown",
          "Slut af Video"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automatic Forside Feed Video Previews (Inline Preview)",
    "summary": "Som du rul gennem den Forside feed, cards kan silently afspil en moving preview med tekstning so du kan sample indhold før opening.",
    "steps": [
      {
        "title": "Åbn Forside Feed Afspilning Indstillinger",
        "description": "Gå til Indstillinger > Udseende & App > Afspilning i Feeds.",
        "keywords": [
          "Inline Preview",
          "Forside Feed"
        ]
      },
      {
        "title": "Vælg Preview Activation Tilstand",
        "description": "Vælg Always På, Wi-Fi Kun til gem mobil data, eller Off.",
        "keywords": [
          "Wi-Fi Kun",
          "Gem Data"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Joining Scheduled Premieres i Real Tidspunkt",
    "summary": "Premieres lade fans se en brand-ny episode eller musik video together ved den exact samme sekund alongside den skaber.",
    "steps": [
      {
        "title": "Tryk Giv besked Me på den Premiere Kort",
        "description": "På en countdown Premiere kort, tryk Giv besked Me til modtag en advare 5 minutter før broadcast begynder.",
        "keywords": [
          "Premiere",
          "Giv besked Me"
        ]
      },
      {
        "title": "Deltag den Venter Rum og Live Chat",
        "description": "Åbn den se page før den countdown slutter til chat live med anden fans og den skaber.",
        "keywords": [
          "Venter Rum",
          "Live Chat"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Aktivering AI Auto-Translated Undertekster Når Din Sprog Er Missing",
    "summary": "Brug smart AI undertekst oversættelse til convert Japanese eller English tekstning i din foretrukne sprog på den fly.",
    "steps": [
      {
        "title": "Slå På Undertekster Første",
        "description": "Tryk den CC ikon og åbn Afspiller Indstillinger > Undertekster.",
        "keywords": [
          "Auto-Translate",
          "AI Tekstning"
        ]
      },
      {
        "title": "Vælg Auto-Translate til Din Sprog",
        "description": "Tryk Auto-Translate og vælg din desired target sprog fra den liste.",
        "keywords": [
          "Target Sprog",
          "AI Oversættelse"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Indstilling Separate Standard Video Kvalitet for Wi-Fi og Mobil Data",
    "summary": "Konfigurer automatisk kvalitet profiler so den afspiller defaults til 1080p60 på Wi-Fi og data-saving opløsning på mobilnetværk.",
    "steps": [
      {
        "title": "Åbn Video Kvalitet Indstillinger",
        "description": "Navigate til Indstillinger > Afspilning > Kvalitet Indstillinger.",
        "keywords": [
          "Kvalitet Indstillinger",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiler for Hver Netværk Skriv",
        "description": "Vælg Higher Billede Kvalitet for Wi-Fi og Data Saver for Mobil Networks.",
        "keywords": [
          "Netværk Profil",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Sådan Gennemse den 60FPS Vertical Feed i KuroTubeShorts",
    "summary": "KuroTubeShorts delivers snappy 60FPS vertical klip du kan swipe gennem smoothly up eller down.",
    "steps": [
      {
        "title": "Åbn den Shorts Fane i Navigation",
        "description": "Tryk den KuroTubeShorts ikon på den bund navigation linje på phones eller den left sidebar på tablets.",
        "keywords": [
          "Shorts Fane",
          "Vertical Navigation"
        ]
      },
      {
        "title": "Swipe Vertically Mellem Clips",
        "description": "Swipe up til advance til den næste clip eller swipe down til vend tilbage til den forrige one.",
        "keywords": [
          "Vertical Swipe",
          "60FPS Clips"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Trending Lyd og Musik Fra En anden KuroTubeShort",
    "summary": "Sample viral anisong sporer eller sound klip fra existing Shorts direkte i din own vertical creation.",
    "steps": [
      {
        "title": "Tryk den Spinning Lyd Disc ved Bottom Lige",
        "description": "Mens ser en Short, tryk den rotating musik disc ikon i den bund-lige hjørne.",
        "keywords": [
          "Lyd Disc",
          "Trending Sound"
        ]
      },
      {
        "title": "Vælg Brug Denne Sound",
        "description": "På den sound details page, tryk Brug Denne Sound til åbn den Shorts kamera preloaded med den spor.",
        "keywords": [
          "Brug Denne Sound",
          "Shorts Kamera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Tekst Overlays i den KuroTubeShorts Editor",
    "summary": "Tilføj dialogue tekstning eller punchline overlays den vises og disappear ved exact øjeblikke i din Short.",
    "steps": [
      {
        "title": "Åbn den Shorts Editing Screen",
        "description": "Efter selecting eller optagelse din vertical clip, tryk den Tekst (Aa) værktøj.",
        "keywords": [
          "Timed Tekst",
          "Shorts Editor"
        ]
      },
      {
        "title": "Juster Tekst Visning Duration",
        "description": "Skriv din tekst, tryk den tekst bubble, og vælg Timing til træk start og slut point along den tidslinje.",
        "keywords": [
          "Tidslinje",
          "Tekst Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linkning en Langform Relateret video Inde i en KuroTubeShort",
    "summary": "Send Shorts-seere direkte til din fulde episode eller lange Anime-MV ved hjælp af et klikbart link til relateret video.",
    "steps": [
      {
        "title": "Åbn Shorts Upload Details",
        "description": "På den upload-detaljeskærm før offentliggørelse din Short, tryk Relateret video.",
        "keywords": [
          "Relateret video",
          "Shorts Link"
        ]
      },
      {
        "title": "Vælg en Full Video Fra Din kanal",
        "description": "Vælg en relevant fuld-længde video. EN klikbar link-chip vises lige over den Short titel.",
        "keywords": [
          "Shorts Link",
          "Video Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Farve Filtre og Anime Effects i den Shorts Recorder",
    "summary": "Enhance din footage med farve grading presets synes godt om cyberpunk neon, sakura pastel, eller cinematic anime contrast.",
    "steps": [
      {
        "title": "Åbn den Filtrer Panel i Shorts Kamera",
        "description": "Tryk den Filtre ikon på den lige toolbar af den Shorts kamera interface.",
        "keywords": [
          "Anime Filtre",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview og Vælg Din Preset",
        "description": "Swipe gennem presets live og tryk din favorit look før optagelse.",
        "keywords": [
          "Sakura Pastel",
          "Farve Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Ved hjælp af Green Screen Med Brugerdefineret Anime Backgrounds",
    "summary": "Replace din physical baggrund med fotos eller klip fra din gallery mens filming anime reaktioner.",
    "steps": [
      {
        "title": "Vælg Green Screen i den Shorts Kamera",
        "description": "Tryk den Green Screen ikon på den side toolbar af den Shorts kamera.",
        "keywords": [
          "Green Screen",
          "Background"
        ]
      },
      {
        "title": "Vælg Background Media og Juster Position",
        "description": "Vælg en baggrund fra din enhed, derefter knib og træk til ændre størrelse eller omplacér dig selv.",
        "keywords": [
          "Anime Reaktion",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Original Lyd og Background Musik Lydstyrke i Shorts",
    "summary": "Sørg for din commentary stemme bliver skarpe og intelligible over energetic anisong baggrund sporer.",
    "steps": [
      {
        "title": "Åbn Lydstyrke Mixer i den Shorts Editor",
        "description": "Mens editing din clip, tryk den Lyd Mixer slider ikon.",
        "keywords": [
          "Lyd Mixer",
          "Narration Lydstyrke"
        ]
      },
      {
        "title": "Balance Original Sound og Musik Spor Sliders",
        "description": "Indstil Original Sound til 85–100% og lower Musik Spor Lydstyrke til omkring 20–35%.",
        "keywords": [
          "Musik Spor",
          "Original Sound"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Long KuroTube Videoer I Shorts Clips",
    "summary": "Slå ikoniske lang-form øjeblikke i KuroTubeShorts klip med automatisk attribuering tilbage til den originale skaber.",
    "steps": [
      {
        "title": "Tryk Remix Under den Source Video",
        "description": "Når ser en remix-aktiveret video, tryk Remix og vælg Klip i en Short.",
        "keywords": [
          "Remix Shorts",
          "Auto Attribution"
        ]
      },
      {
        "title": "Vælg Up til en 60-Sekund Segment",
        "description": "Drag den selector box til capture up til 60 sekunder, derefter proceed til den editor.",
        "keywords": [
          "Trim Clip",
          "60 Sekunder"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting en Brugerdefineret Dække Frame for Din KuroTubeShort",
    "summary": "Vælg den sharpest frame fra din vertical video til represent det på Din kanal gitter og søg.",
    "steps": [
      {
        "title": "Tryk den Pencil Ikon på Dække Preview",
        "description": "På den Shorts upload-detaljeskærm, tryk den pencil ikon over den dække thumbnail preview.",
        "keywords": [
          "Dække Frame",
          "Shorts Thumbnail"
        ]
      },
      {
        "title": "Scrub til Din Ideal Frame og Bekræft",
        "description": "Slide den scrubber til den clearest frame og tryk Færdig.",
        "keywords": [
          "Frame Picker",
          "Kanal Profil"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, og Visnings Kommentarer i den Shorts Afspiller",
    "summary": "Learn quick kontroller i den vertical Shorts afspiller, including reading svar og scrubbing til øjeblikke.",
    "steps": [
      {
        "title": "Tryk Når først til Pause og Genoptag",
        "description": "Tryk den center af den skærm til pause afspilning og afslør den bund tidslinje scrubber.",
        "keywords": [
          "Pause Shorts",
          "Søg Linje"
        ]
      },
      {
        "title": "Tryk Kommentarer på den Lige Action Kolonne",
        "description": "Tryk den kommentar bubble på den lige side til åbn den kommentar sheet mens afspilning fortsætter.",
        "keywords": [
          "Shorts Kommentarer",
          "Kommentar Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Saving Favorit Sounds for Upcoming Shorts Projects",
    "summary": "Bogmærke populære musik eller dialogue klip til din personlig collection so de er ready når som helst du film.",
    "steps": [
      {
        "title": "Åbn den Shorts Lyd Detail Page",
        "description": "Tryk den song titel eller sound navn ved den bund af den Shorts afspiller.",
        "keywords": [
          "Gem Sound",
          "Musik Collection"
        ]
      },
      {
        "title": "Tryk Tilføj til Favoritter",
        "description": "Tryk den Bogmærke ikon til store den spor under den Gemt fane i din sound picker.",
        "keywords": [
          "Bogmærke Lyd",
          "Gemt Fane"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Ved hjælp af Hands-Gratis Countdown Recording Timers",
    "summary": "Den 3s eller 10s countdown timer lets cosplayers og dance dække skabere få i position hands-gratis.",
    "steps": [
      {
        "title": "Tryk den Stopwatch Ikon i den Shorts Kamera",
        "description": "På den lige kamera toolbar, tryk Timer før starting din tag.",
        "keywords": [
          "Kamera Timer",
          "Cosplay Dække"
        ]
      },
      {
        "title": "Vælg Countdown Forsinkelse og Stop Point",
        "description": "Vælg en 3s eller 10s forsinkelse og træk den marker til indstil hvor optagelse automatisk stopper.",
        "keywords": [
          "Countdown",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Recording Multi-Segment Shorts og Undoing den Sidste Clip",
    "summary": "Film multiple tager i one Short og fortryd din sidste tag uden losing earlier klip.",
    "steps": [
      {
        "title": "Tryk eller Hold Record for Hver Segment",
        "description": "Record den første segment, pause, skift kamera angle, og record din næste segment.",
        "keywords": [
          "Multi-Segment",
          "Clip Transition"
        ]
      },
      {
        "title": "Brug Fortryd Hvis en Tag Går Wrong",
        "description": "Tryk den curved Fortryd pil næste til den record knap til discard kun den mest seneste segment.",
        "keywords": [
          "Fortryd Clip",
          "Forrige Clip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Ved hjælp af den Align Værktøj for Seamless Cosplay Transitions",
    "summary": "Den Align overlay displays en faint ghost af din forrige clip’s sidste frame so outfit swaps line up seamlessly.",
    "steps": [
      {
        "title": "Record Din Opening Tag Første",
        "description": "Film din initial tag i position, derefter pause optagelse.",
        "keywords": [
          "Align Værktøj",
          "Cosplay Transition"
        ]
      },
      {
        "title": "Skift På den Align Ghost Overlay",
        "description": "Tryk den Align ikon på den kamera toolbar til match din pose til den forrige frame.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding en Voiceover Efter Editing Din Shorts Clips",
    "summary": "Record commentary eller narration over sakuga klipper once din visual tidslinje er assembled.",
    "steps": [
      {
        "title": "Åbn den Opslag-Capture Rediger Screen",
        "description": "Bekræft capture på den kamera skærm og tryk den Microphone (Voiceover) ikon ved den bund.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Record Voiceover Along den Tidslinje",
        "description": "Flyt den playhead hvor du ønsker til tal og hold den microphone knap til record.",
        "keywords": [
          "Tidslinje",
          "Stemme Recording"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Læsning af præstations- & fastholdelsesanalyser for KuroTubeShorts",
    "summary": "Spor Viewed vs. Swiped Away metrics i Studio til measure how effectively din første 3 sekunder hook seere.",
    "steps": [
      {
        "title": "Åbn den Shorts Indhold Fane i Skaber Studio",
        "description": "Gå til Skaber Studio > Indhold > Shorts og vælg en clip.",
        "keywords": [
          "Shorts Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention og Gentag Rate",
        "description": "Tjek procentdelen af seere, der færdiggør Shorten, og det gennemsnitlige antal gentagne afspilninger.",
        "keywords": [
          "Målgruppe Retention",
          "Gentag Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Giving Feedback Når Shorts Anbefalinger Gøre Ikke Fit Din Interests",
    "summary": "Hjælp den KuroTubeShorts feed filtrer out off-topic klip so anbefalinger fokus på din favorit anime genres.",
    "steps": [
      {
        "title": "Åbn Three Dots på den Short",
        "description": "Tryk den tre-prikkers-menu ikon mens visnings den Short.",
        "keywords": [
          "Ikke Interested",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Vælg Ikke Interested eller Gøre Ikke Recommend Kanal",
        "description": "Afspilleren springer klippet over og finjusterer straks din Shorts-smagsprofil.",
        "keywords": [
          "Gøre Ikke Recommend",
          "Feed Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning På Auto Tekstning for KuroTubeShorts Afspilning",
    "summary": "Følg spoken Shorts med automatisk tekstning even mens ser lydløs i offentlig.",
    "steps": [
      {
        "title": "Tryk Three Dots på den Shorts Screen",
        "description": "Inde i den Shorts afspiller, tryk three dots og vælg Tekstning.",
        "keywords": [
          "Shorts Tekstning",
          "Muted Tilstand"
        ]
      },
      {
        "title": "Vælg en Tilgængelig Tekstning Sprog",
        "description": "Vælg English eller Bahasa Indonesia til vis synchronized tekstning over den titel area.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Poll Stickers Inde i KuroTubeShorts",
    "summary": "Spørg seere om ved stemme på yndlingsfigurer eller næste episodeidéer direkte via interaktive Shorts-afstemningsklistermærker.",
    "steps": [
      {
        "title": "Vælg Poll eller Q&EN Sticker i Editor",
        "description": "Tryk den Stickers ikon på den Shorts rediger skærm efter optagelse.",
        "keywords": [
          "Poll Sticker",
          "Viewer Interaction"
        ]
      },
      {
        "title": "Fill i Din Question og Svar Choices",
        "description": "Indtast en kort prompt med 2 til 4 choices og position det inde i den safe skærm area.",
        "keywords": [
          "Quick Poll",
          "Safe Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Sharing KuroTubeShorts Clips til Messaging Apps eller Social Media",
    "summary": "Del direkte links eller eksporter vertical klip med Din kanal vandmærke for cross-platform promotion.",
    "steps": [
      {
        "title": "Tryk den Del Arrow på den Shorts Screen",
        "description": "Tryk den Del pil på den lige-hand action kolonne.",
        "keywords": [
          "Del Shorts",
          "Kopier Link"
        ]
      },
      {
        "title": "Vælg en Target App eller Kopier den Short Link",
        "description": "Vælg nogen installed social app eller tryk Kopier Link.",
        "keywords": [
          "Short URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Syncing Clip Klipper Automatisk til Musik Beats",
    "summary": "Auto-Beat Synkroniser trims en sequence af fotos eller anime klipper automatisk til match den tempo af din chosen spor.",
    "steps": [
      {
        "title": "Vælg Multiple Gallery Clips for Shorts",
        "description": "Tryk Gallery i den Shorts kamera og vælg 3 til 10 klip eller fotos.",
        "keywords": [
          "Auto-Beat Synkroniser",
          "AMV Shorts"
        ]
      },
      {
        "title": "Aktiver Auto Beat Synkroniser",
        "description": "Vælg din musik spor første, derefter skift Synkroniser til Beat so klipper snap nemt til den rhythm.",
        "keywords": [
          "Song Beat",
          "Auto Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Retter Blurry KuroTubeShorts Kvalitet Efter Upload",
    "summary": "Undgå excessive recompression og vent for server-side HD/60FPS kodning til afslut nemt.",
    "steps": [
      {
        "title": "Eksporter ved 1080x1920 Med Sufficient Bitrate",
        "description": "Eksporter ved 12–18 Mbps ved 60FPS ved hjælp af MP4 H.264 før uploader til Shorts.",
        "keywords": [
          "Blurry Video",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Vent for HD Behandler Før Publishing",
        "description": "Beholde din upload Ikke-listet for 5–10 minutter indtil HD 60FPS transcoding afslutter før switching til Offentlig.",
        "keywords": [
          "HD Behandler",
          "Offentlig Synlighed"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Supported Video Fil Formats og Specification Standards i KuroTube Studio",
    "summary": "KuroTube Studio understøtter en udvalg af moderne video fil formats med høj kompressionseffektivitet til levere den bedste visual kvalitet for den fællesskab.",
    "notes": "Den maksimal fil størrelse per video uploaded via KuroTubeSkaber Studio er 10 GB per video.",
    "steps": [
      {
        "title": "Sørg for Compatible Container Format",
        "description": "Den system understøtter MP4, WebM, og MKV fil containers. Vi strongly recommend ved hjælp af H.264, H.265 (HEVC), eller AV1 video codecs for maksimal streaming efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Tjek Aspect Ratio og Opløsning",
        "description": "Brug en 16:9 (horizontal) aspect ratio for standard videoer med en minimal opløsning af 1280x720 (720p) up til 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Opløsning",
          "4K Opløsning"
        ]
      },
      {
        "title": "Juster Frame Rate og Lyd Indstillinger",
        "description": "KuroTube understøtter constant frame rates up til 60 FPS. For lyd sporer, brug AAC Stereo eller Opus codecs med en minimal bitrate af 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Guide til Producing og Uploader Vertical KuroTubeShorts Videoer",
    "summary": "KuroTubeShorts er en powerful way for skabere til del anime sakuga klip, meme compilations, eller musik snippets up til 60 sekunder lang i vertical format.",
    "notes": "KuroTubeShorts automatisk understøtter seamless looping afspilning med gapless musik synchronization.",
    "steps": [
      {
        "title": "Prepare en Vertical Video",
        "description": "Lav sure Din video har en 9:16 vertical aspect ratio (1080x1920 opløsning) og en duration ikke exceeding 60 sekunder.",
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Sekund Grænse"
        ]
      },
      {
        "title": "Upload via Opret Shorts Menu",
        "description": "Tryk den Tilføj (+) knap på den main navigation linje, derefter vælg Opret KuroTubeShorts.",
        "keywords": [
          "Tilføj (+) Knap",
          "KuroTubeShorts"
        ]
      },
      {
        "title": "Inkluder Relevant Hashtags",
        "description": "Inkluder den #KuroTubeShorts hashtag og anime kategori i den beskrivelse so Din video er anbefalede på seere' Shorts feeds.",
        "keywords": [
          "#KuroTubeShorts",
          "Shorts Feed",
          "Anime Kategori"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Guide til Creating og Indstilling Eye-Catching Anime Thumbnails",
    "summary": "Miniaturebilledet er det første element, potentielle seere ser på forsiden. Miniaturebilleder af høj kvalitet er dokumenteret til ved øge din videoer klikrate (CTR).",
    "notes": "Undgå lav-opløsning billeder eller overdrevent lille tekst so thumbnails forbliver skarpe og læselige på smartphone-skærme.",
    "steps": [
      {
        "title": "Prepare en High-Kvalitet Billede Fil",
        "description": "Opret en 1280x720 pixel billede (16:9 aspect ratio) under 5 MB i PNG eller WebP format.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": "Upload den Billede i den Studio Form",
        "description": "I den video upload details trin, tryk den Upload Brugerdefineret Thumbnail area og vælg den billede fra din enhed storage.",
        "keywords": [
          "Brugerdefineret Thumbnail",
          "Studio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimeringsstrategi for anime-videotitler, kategoritags og beskrivelser",
    "summary": "Ved hjælp af accurate anime nøgleord i titles og tags hjælper den KuroTube algorithm recommend din fungerer til den lige målgruppe.",
    "notes": "Brug den beskrivelse til liste skaber social links, baggrund musik credits, og chapter tidsstempler.",
    "steps": [
      {
        "title": "Skriv en Informative Titel",
        "description": "Inkluder den anime titel, episode number eller video tema, og visual kvalitet tags such som [60FPS] eller [Anime MV].",
        "keywords": [
          "Informative Titel",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Vælg en Relevant Kategori",
        "description": "Vælg den appropriate primære kategori (Musik, Anime MV, Gaming, Tutorial, eller Exploration) fra den kategori dropdown menu.",
        "keywords": [
          "Primære Kategori",
          "Anime MV",
          "Musik"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Copyright Regler, Background Musik Licensing, og den ContentID System",
    "summary": "KuroTube upholds intellectual property protection for anime studio licensors og musik composers worldwide.",
    "notes": "EN ContentID copyright claim vil ikke begrænse afspilning af Din video unless den rights holder sender en specific takedown anmodning.",
    "steps": [
      {
        "title": "Forstå Fair Brug Politik",
        "description": "AMV'er (Anime Musik Videoer), anmeldelser, og visuelle analyser er tilladt som lang som de indehold kreativ transformation og gør ikke gen-upload fuld anime episoder uden tilladelse.",
        "keywords": [
          "Fair Brug",
          "Creative Transformation",
          "Copyright"
        ]
      },
      {
        "title": "Automated ContentID Scan",
        "description": "Når en video er uploaded, KuroTube's ContentID scanner matches lyd against vores licensing database. Hvis officially licensed musik er detected, en automatisk copyright claim er delt med den rights holder.",
        "keywords": [
          "ContentID",
          "Copyright Claim",
          "Musik License"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Automatisk Scheduling Video Udgiv Dates og Times",
    "summary": "Upload multiple videoer over den weekend og indstil automated release tidsplaner so Din kanal bliver konsistent hver dag.",
    "steps": [
      {
        "title": "Åbn den Synlighed Trin Mens Uploader",
        "description": "I den Studio Upload Video form, proceed til den final Synlighed stage.",
        "keywords": [
          "Udgiv Tidsplan",
          "Synlighed"
        ]
      },
      {
        "title": "Indstil Dato, Tidspunkt, og Tidspunkt Zone",
        "description": "Vælg den Tidsplan mulighed, indstil den dato og optimal release tidspunkt for din målgruppe, derefter tryk Gem Tidsplan.",
        "keywords": [
          "Auto Udgiv",
          "Studio Kalender"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Indstilling Up en Premiere for Musik Video Releases eller Special Episodes",
    "summary": "Premiere pairs en ny video launch med live chat og en cinematic countdown, turning den release i en delt theater begivenhed med din fællesskab.",
    "steps": [
      {
        "title": "Tidsplan den Video og Tjek Indstil som Premiere",
        "description": "I den upload Synlighed menu, vælg Tidsplan og tjek den Indstil som Premiere box.",
        "keywords": [
          "Indstil Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Vælg en Countdown Tema og Del den Link",
        "description": "Vælg en 2-minut visual countdown tema og del den se page link før den begivenhed begynder.",
        "keywords": [
          "Countdown Tema",
          "Se Page"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Uploader Multi-Sprog Undertekst Filer i SRT, VTT, eller ASS Format",
    "summary": "Understøtter international audiences af attaching multiple undertekst filer translated i forskellig languages.",
    "steps": [
      {
        "title": "Åbn den Undertekster Menu i Studio Video Details",
        "description": "Gå til Skaber Studio > Indhold, vælg den desired video, og tryk den Undertekster fane.",
        "keywords": [
          "Upload SRT",
          "ASS Undertekst",
          "VTT"
        ]
      },
      {
        "title": "Tilføj Sprog og Upload Tekst Fil",
        "description": "Tryk Tilføj Sprog, vælg den target sprog, og upload den tidspunkt-synced .srt eller .vtt fil.",
        "keywords": [
          "Multi-Sprog",
          "Tidspunkt Synkroniser"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Video Kapitler (Timestamps) i Descriptions for Easy Navigation",
    "summary": "Adding sequential tidsstempler i den video beskrivelse automatisk splits den afspiller scrubber i clean chapter segments.",
    "steps": [
      {
        "title": "Start den Timestamp Liste ved 00:00",
        "description": "I den Studio video beskrivelse box, start den første liste line med 00:00 efterfulgt af den opening chapter titel.",
        "keywords": [
          "00:00",
          "Video Kapitler"
        ]
      },
      {
        "title": "Inkluder ved Least Three Sequential Timestamps",
        "description": "Sørg for hver chapter er ved least 10 sekunder lang og listed i ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Order",
          "Video Beskrivelse"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring Slut Screens til Recommend Næste Videoer",
    "summary": "Brug den final 5 til 20 sekunder af en video til visning en Abonner knap along med links til din anden playlister eller videoer.",
    "steps": [
      {
        "title": "Åbn den Slut Screen Editor i Studio",
        "description": "Vælg en video ved least 25 sekunder lang i Skaber Studio, derefter åbn Editor > Slut Screen.",
        "keywords": [
          "Slut Screen",
          "Outro Cards"
        ]
      },
      {
        "title": "Tilføj Video, Playliste, eller Abonner Elements",
        "description": "Vælg en tilgængelig template layout, juster den kort positions, og tryk Gem.",
        "keywords": [
          "Abonner Element",
          "Kort Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Indstilling en Kanal Trailer for Ny Visitors",
    "summary": "Automatisk showcase en introduktionsvideo eller din bedste fungerer ved den allerøverste af Din kanal page.",
    "steps": [
      {
        "title": "Åbn Kanal Customization i Studio",
        "description": "Gå til Skaber Studio > Customization > Layout.",
        "keywords": [
          "Kanal Trailer",
          "Kanal Layout"
        ]
      },
      {
        "title": "Vælg Trailer og Fremhævede Video for Abonnenter",
        "description": "Assign one video for non-abonneret visitors og one seneste højdepunkt video for returning abonnenter.",
        "keywords": [
          "Ny Visitors",
          "Returning Abonnenter"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Afventer eller Incomplete Video Upload Drafts",
    "summary": "Videoer stadig uploader eller missing påkrævet metadata er automatisk gemt som Drafts indtil du er ready til udgiv dem.",
    "steps": [
      {
        "title": "Adgang den Drafts Filtrer i Indhold",
        "description": "Åbn Skaber Studio > Indhold og filtrer den synlighed status til Drafts.",
        "keywords": [
          "Upload Drafts",
          "Indhold Status"
        ]
      },
      {
        "title": "Genoptag Editing eller Slet Drafts",
        "description": "Tryk den kladde titel til afslut filling i den beskrivelse, thumbnail, og publication tidsplan.",
        "keywords": [
          "Fuldført Metadata",
          "Slet Kladde"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Updating Titles, Descriptions, og Thumbnails Efter Publishing",
    "summary": "Optimize metadata eller test opdateret thumbnails når som helst en published video's klik-gennem rate har rum til vokse.",
    "steps": [
      {
        "title": "Vælg den Video fra Studio Indhold Liste",
        "description": "Åbn Skaber Studio > Indhold og tryk den Rediger (pencil) ikon på den target video.",
        "keywords": [
          "Rediger Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Opdater Metadata og Tryk Gem",
        "description": "Byt den thumbnail billede eller forfin den titel, derefter tryk Gem i den top-lige hjørne. Skifter anvend uden resetting vis counts.",
        "keywords": [
          "Skift Thumbnail",
          "Gem Skifter"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Start, Middle, eller Slut Video Segments via Studio Editor",
    "summary": "Fjern overdrevent lang venter screens eller opslag-livestream mistakes uden having til slet og gen-upload Din video.",
    "steps": [
      {
        "title": "Åbn Trim & Klip Værktøj i Studio",
        "description": "Gå til video details i Skaber Studio og vælg Editor > Trim & Klip.",
        "keywords": [
          "Trim & Klip",
          "Video Editor"
        ]
      },
      {
        "title": "Marker Ranges til Fjern og Proces",
        "description": "Drag den blue trim håndterer eller opret middle splits, preview den resultat, og klik Gem til reprocess på den server.",
        "keywords": [
          "Middle Klip",
          "Server Behandler"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Alder Restrictions (18+) og Målgruppe Labeling",
    "summary": "Sørg for mature-themed anime, intense horror, eller graphic action scenes er labeled nøjagtigt for fællesskab compliance.",
    "steps": [
      {
        "title": "Åbn den Målgruppe Afsnit i Upload Details",
        "description": "I den Studio upload/rediger form, rul down til den Målgruppe & Alder Restriction afsnit.",
        "keywords": [
          "Alder Restriction",
          "18+ Indhold"
        ]
      },
      {
        "title": "Vælg Mature Målgruppe Kun",
        "description": "Aktivér muligheden for ved begrænse din video til seere på 18 år og derover, når det er relevant.",
        "keywords": [
          "Fællesskab Compliance",
          "Alder Filtrer"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Betalte Promotion og Sponsorship Oplysning Labels",
    "summary": "Viewer transparency er påkrævet når som helst Din video inkluderer betalte product anmeldelser, game sponsorships, eller endorsements.",
    "steps": [
      {
        "title": "Åbn Avanceret Muligheder i Video Details",
        "description": "Åbn den Rediger Video page i Studio og tryk Vis mere.",
        "keywords": [
          "Betalte Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Tjek My Video Indeholder Betalte Promotion",
        "description": "Aktiver den oplysning checkbox so en brief notice banner vises ved den start af afspilning.",
        "keywords": [
          "Sponsor Oplysning",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding den Visninger, Se Tidspunkt, og Abonnent Growth Analytics Dashboard",
    "summary": "Spor Din kanal growth i real tidspunkt gennem key metric charts i den Skaber Studio dashboard.",
    "steps": [
      {
        "title": "Åbn den Analytics Fane i Skaber Studio",
        "description": "Tryk den Analytics menu på Din kanal til vis en 28-dag performance overview.",
        "keywords": [
          "Kanal Analytics",
          "Se Timer"
        ]
      },
      {
        "title": "Compare 7, 28, eller 90-Dag Ranges",
        "description": "Brug den dato-range picker i den top-lige hjørne til evaluate how hver upload drives abonnent spikes.",
        "keywords": [
          "Key Metrics",
          "Abonnent Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Reading Målgruppe Retention Graphs og Drop-off Point",
    "summary": "Fastholdelseskurven fremhæver de nøjagtige sekunder, hvor seere springer frem, afspiller igen eller forlader din video.",
    "steps": [
      {
        "title": "Vælg en Specific Video i Analytics",
        "description": "Åbn Analytics > Indhold og vælg en fuld-længde video til inspect retention details.",
        "keywords": [
          "Retention Graph",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks og Valleys på den Chart",
        "description": "Tryk på et toppunkt for ved finde de mest genspillede scener og forbedre afsnit, hvor seere ofte falder fra.",
        "keywords": [
          "Peak Moments",
          "Indhold Gennemgå"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Målgruppe Demographics og Aktiv Viewer Timer",
    "summary": "Learn alder brackets, geographic regions, og den peak timer når din abonnenter er mest aktiv på KuroTube.",
    "steps": [
      {
        "title": "Åbn den Målgruppe Sub-fane i Analytics",
        "description": "På den Skaber Studio Analytics page, skift den top fane til Målgruppe.",
        "keywords": [
          "Målgruppe Demographics",
          "Aktiv Timer"
        ]
      },
      {
        "title": "Gennemgå den Viewer Aktiv Times Heatmap",
        "description": "Se på de mørkeste lilla søjler i diagrammet \"Når dine seere er på KuroTube\" for ved vælge optimale uploadtidspunkter.",
        "keywords": [
          "Heatmap",
          "Optimal Upload Tidsplan"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Kanal Analytics Rapporterer som CSV og Spreadsheets",
    "summary": "Download fuldført video performance tables for sponsor decks eller production team archives.",
    "steps": [
      {
        "title": "Indtast Studio Analytics Avanceret Tilstand",
        "description": "Åbn Analytics i Skaber Studio og vælg Vis Mere / Avanceret Tilstand.",
        "keywords": [
          "CSV Eksporter",
          "Sponsor Rapporter"
        ]
      },
      {
        "title": "Tryk den Eksporter Ikon i den Top Lige",
        "description": "Vælg CSV (.csv) format til download per-video metric breakdowns for din valgt dato range.",
        "keywords": [
          "Video Metrics",
          "Download Rapporter"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Starting en Live Stream for Gameplay eller Drawing Sessions",
    "summary": "Interact live med den anime fan fællesskab gennem live streams up til 1080p 60FPS.",
    "prerequisites": "Bekræftet konto med nej aktiv guideline strikes i den past 90 dage.",
    "steps": [
      {
        "title": "Åbn Gå Live fra den Opret (+) Knap",
        "description": "Tryk den Tilføj (+) knap og vælg Gå Live, eller konfigurer din Stream Key fra den Studio dashboard.",
        "keywords": [
          "Live Streaming",
          "Stream Key"
        ]
      },
      {
        "title": "Konfigurer Titel, Kategori, og RTMP Software",
        "description": "Kopier den Server URL og Stream Key i OBS Studio eller vælg din mobil kamera til gå live straks.",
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
    "summary": "Minimize den forsinkelse mellem din mic lyd og seer responses i Live Chat til under 2 sekunder.",
    "steps": [
      {
        "title": "Åbn den Live Kontrol Rum i Studio",
        "description": "Før pressing Gå Live, rul til Stream Indstillinger i den Live Kontrol Rum.",
        "keywords": [
          "Ultra-Low Latency",
          "Live Kontrol Rum"
        ]
      },
      {
        "title": "Vælg den Ultra-Low Latency Mulighed",
        "description": "Vælg Ultra-Low Latency for snappy real-tidspunkt chat interaction, eller Normal Latency hvis prioritizing 4K visual sharpness.",
        "keywords": [
          "Fast Response",
          "Live Chat"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Automatic VOD Archives Efter en Live Stream Slutter",
    "summary": "Gem livestreamoptagelser som VOD-videoer, så seere, der missede udsendelsen, kan se den efter behov.",
    "steps": [
      {
        "title": "Indstil Opslag-Stream Arkiver til Offentlig eller Ikke-listet",
        "description": "I den Live Kontrol Rum, indstil opslag-stream synlighed til Ikke-listet hvis du plan til trim den intro før making det offentlig.",
        "keywords": [
          "VOD Arkiver",
          "Opslag-Live"
        ]
      },
      {
        "title": "Vent for Chat Afspil igen Behandler",
        "description": "Live chat logs automatisk synkroniser med den VOD afspil igen inden for en few minutter efter den broadcast slutter.",
        "keywords": [
          "Chat Afspil igen",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing en Erroneous ContentID Copyright Claim",
    "summary": "Hvis Din video uses royalty-gratis eller properly licensed lyd yet modtager en inaccurate claim, send en dispute direkte i Studio.",
    "steps": [
      {
        "title": "Åbn Claim Details på den Affected Video",
        "description": "I Skaber Studio > Indhold, tryk den Copyright Claim badge i den Restrictions kolonne og vælg Vis Details.",
        "keywords": [
          "ContentID Dispute",
          "Claim Anke"
        ]
      },
      {
        "title": "Vælg Dispute Reason og Attach License",
        "description": "Vælg \"I hold en officielle license\" eller \"Original fungerer\", attach din license proof kode, og send.",
        "keywords": [
          "License Proof",
          "Royalty-Gratis"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Copyright Strikes vs. Standard Claims",
    "summary": "Forstå den legal implications og gendannelse steps hvis Din kanal modtager en formal copyright takedown strike.",
    "steps": [
      {
        "title": "Tjek den Strikes Panel i Studio Dashboard",
        "description": "Åbn den Skaber Studio Dashboard til tjek for nogen aktiv strikes og deres expiration dates.",
        "keywords": [
          "Copyright Strike",
          "Aktiv Strike"
        ]
      },
      {
        "title": "Fuldført Copyright School eller Anmodning Retraction",
        "description": "Strikes sidste 90 dage eller kan vær cleared sooner hvis den claimant retracts den notice eller en anke er upheld.",
        "keywords": [
          "90 Dage",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Ved hjælp af den KuroTube Royalty-Gratis Lyd Bibliotek (KuroTubeLyd Bibliotek)",
    "summary": "Download hundreds af gratis lo-fi instrumentals, anime orchestral sporer, og sound effects med nul copyright claim worries.",
    "steps": [
      {
        "title": "Åbn Lyd Bibliotek i Skaber Studio",
        "description": "Åbn Skaber Studio og vælg den musik note ikon (Lyd Bibliotek) fra den navigation menu.",
        "keywords": [
          "KuroTubeLyd Bibliotek",
          "Royalty-Gratis"
        ]
      },
      {
        "title": "Filtrer af Mood og Download Sporer",
        "description": "Filtrer af genre, tempo, eller mood, preview den spor, og download høj-kvalitet WAV eller MP3 lyd filer.",
        "keywords": [
          "Anime Lo-fi",
          "Sound Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Ved hjælp af Standard Beskrivelse Templates til Hastighed Up Uploader",
    "summary": "Indstil standard tekst such som donationslinks, udstyrskreditter, og standard hashtags til forudfyld på hver ny video upload.",
    "steps": [
      {
        "title": "Gå til Studio Indstillinger > Upload Defaults",
        "description": "Åbn Skaber Studio > Indstillinger (gear ikon) og vælg den Upload Defaults fane.",
        "keywords": [
          "Upload Defaults",
          "Beskrivelse Template"
        ]
      },
      {
        "title": "Gem Standard Beskrivelse og Synlighed",
        "description": "Fill i din beskrivelse boilerplate, vælg din standard kategori og sprog, derefter tryk Gem.",
        "keywords": [
          "Standard Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Info Cards Under Video Afspilning",
    "summary": "Vis en diskret svævende link i den top-lige hjørne af den video når som helst du refererer til en forrige episode eller relateret playliste.",
    "steps": [
      {
        "title": "Vælg Cards i den Studio Video Editor",
        "description": "Åbn video details > Editor > Info Cards.",
        "keywords": [
          "Info Cards",
          "Floating Links"
        ]
      },
      {
        "title": "Indstil Udseende Timestamp og Linked Indhold",
        "description": "Flyt den playhead til den exact moment du omtale den refererer til, vælg en Video eller Playliste, og gem.",
        "keywords": [
          "Trigger Timestamp",
          "Video Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Creating Kanal Afsnit til Organize Din kanal Forside",
    "summary": "Beholde Din kanal forside neatly organized med dedicated shelves for Anime MVs, KuroTubeShorts, Populære Series, og Seneste Uploader.",
    "steps": [
      {
        "title": "Åbn Layout Customization i Studio",
        "description": "Navigate til Skaber Studio > Customization > Layout > Fremhævede Afsnit.",
        "keywords": [
          "Afsnit",
          "Kanal Forside"
        ]
      },
      {
        "title": "Tilføj og Reorder Indhold Shelves",
        "description": "Tryk Tilføj Afsnit, vælg en kategori eller playliste, derefter træk den håndtag til rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "Fremhævede Playlists"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Video Synlighed: Offentlig, Ikke-listet, og Privat",
    "summary": "Know når til brug Ikke-listet for link-kun previews versus Privat for internal kanal archives.",
    "steps": [
      {
        "title": "Vælg Synlighed Status Når Uploader eller Editing",
        "description": "Åbn den Synlighed dropdown på den video details page inde i Skaber Studio.",
        "keywords": [
          "Offentlig",
          "Ikke-listet",
          "Privat"
        ]
      },
      {
        "title": "Anvend den Synlighed Den Fits Din Har brug for",
        "description": "Vælg Offentlig for søg discovery, Ikke-listet for link-delt client previews, eller Privat so kun Din konto kan vis det.",
        "keywords": [
          "Ikke-listet",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Guide til Ved hjælp af Danmaku (Real-Tidspunkt Floating Screen Kommentarer)",
    "summary": "Danmaku lets seer kommentarer glide direkte på tværs af den video frame ved exact tidsstempler, creating en exciting delt se-fest atmosphere.",
    "notes": "Danmaku kommentarer er moderated automatisk til prevent profanity eller spam fra obstructing den video.",
    "steps": [
      {
        "title": "Slå På Danmaku Screen Overlay",
        "description": "Tryk den Danmaku speech-bubble ikon på den bund afspiller linje til vis eller skjul floating kommentarer.",
        "keywords": [
          "Danmaku Skift",
          "Floating Kommentarer",
          "Afspiller Linje"
        ]
      },
      {
        "title": "Send Din Danmaku Kommentar",
        "description": "Skriv din besked eller reaktion i den Danmaku input felt under den video og tryk Send. Din kommentar scrolls på tværs af ved den exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Tidspunkt Reaktion",
          "Video Timestamp"
        ]
      },
      {
        "title": "Tilpas Danmaku Density og Hastighed",
        "description": "Gå til Indstillinger > Danmaku Indstillinger til konfigurer tekst opacity, rul hastighed, og maksimal synlig rows.",
        "keywords": [
          "Tekst Opacity",
          "Scroll Hastighed",
          "Maks. Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Kommentar Moderering, Spoiler Tags, og Profanity Filtering",
    "summary": "Skabere har fuld kontrol til beholde kommentar afsnit clean, imødekommende, og gratis fra uønskede anime spoilers.",
    "notes": "Viewers kan also skjul [SPOILER]-tagged kommentarer af enabling anti-spoiler protection i deres profil indstillinger.",
    "steps": [
      {
        "title": "Åbn Skaber Fællesskab Indstillinger",
        "description": "Gå til KuroTubeSkaber Studio > Indstillinger > Fællesskab Filtre.",
        "keywords": [
          "KuroTubeSkaber Studio",
          "Fællesskab Filtre"
        ]
      },
      {
        "title": "Tilføj Blokeret Ord",
        "description": "Tilføj tegn spoiler nøgleord eller inappropriate vilkår til den automatisk blokliste.",
        "keywords": [
          "Blokeret Ord",
          "Spoiler Filtrer",
          "Blokliste"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Kommentarer, Hadefuld Tale, og Spam",
    "summary": "KuroTube er bygget på mutual respect. Brugere kan rapporter chikane, scams, eller hadefuld tale for prompt moderering.",
    "notes": "Reporter identities forbliver udelukkende confidential og er never disclosed til den rapporteret konto.",
    "steps": [
      {
        "title": "Åbn den Menu på den Target Kommentar",
        "description": "Tryk den vertical three-dot ikon beside den kommentar du ønsker til rapporter.",
        "keywords": [
          "Three Dots",
          "Kommentar Menu"
        ]
      },
      {
        "title": "Vælg en Rapporter Reason",
        "description": "Vælg en infringement kategori: Spam eller Scam, Hadefuld Tale, Unmarked Spoiler, eller Chikane.",
        "keywords": [
          "Rapporter Reason",
          "Spam",
          "Hadefuld Tale"
        ]
      },
      {
        "title": "Send Rapporter til Moderators",
        "description": "Tryk Send Rapporter. KuroTube moderators gennemgå og tag action inden for 24 timer.",
        "keywords": [
          "Send Rapporter",
          "KuroTeam Moderering"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning en Top Kommentar på Din kanal Video",
    "summary": "Skabere kan fastgør en vigtig kommentar ved den top af den tråd for rettelser, kreditlinks, eller meddelelser.",
    "steps": [
      {
        "title": "Finde den Kommentar til Fastgør",
        "description": "Åbn den kommentar tråd på Din kanal video og tryk den three-dot ikon beside den kommentar.",
        "keywords": [
          "Fastgør Kommentar",
          "Top Kommentar"
        ]
      },
      {
        "title": "Vælg Fastgør",
        "description": "Bekræft pinning. Kun one kommentar kan vær pinned per video ved en tidspunkt.",
        "keywords": [
          "Top Kommentar",
          "Bekræft"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Giving en Skaber Heart og Replying til Viewers",
    "summary": "Højdepunkt fantastisk seer kommentarer ved hjælp af den Skaber Heart badge featuring Din kanal avatar.",
    "steps": [
      {
        "title": "Tryk den Heart Ikon Under en Viewer Kommentar",
        "description": "Mens signed i som den kanal ejer, tryk den heart ikon næste til den thumbs-up knap.",
        "keywords": [
          "Skaber Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Notifikation til den Viewer",
        "description": "Den commenter modtager en notifikation showing deres kommentar var hearted af den skaber.",
        "keywords": [
          "Heart Notifikation",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Creating Tekst, Billede, og GIF Opslag i Din kanal Fællesskab Fane",
    "summary": "Del behind-den-scenes opdaterer, artwork sketches, eller memes med abonnenter uden uploader en fuld video.",
    "steps": [
      {
        "title": "Åbn den Fællesskab Fane på Din kanal",
        "description": "Åbn Din kanal, skift til den Fællesskab fane, og tryk Opret Opslag.",
        "keywords": [
          "Fællesskab Fane",
          "GIF Opslag"
        ]
      },
      {
        "title": "Attach Billeder eller GIFs og Udgiv",
        "description": "Skriv din opdater, attach up til 5 billeder eller animeret GIFs, og tryk Opslag.",
        "keywords": [
          "Fællesskab Billeder",
          "Kanal Opdaterer"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Running Tekst og Billede Polls i den Fællesskab Fane",
    "summary": "Lade din målgruppe vote på hvilken anime titel du bør gennemgå næste med instant polls.",
    "steps": [
      {
        "title": "Vælg Poll Tilstand i Fællesskab Composer",
        "description": "På Din kanal Fællesskab fane, tryk den Poll ikon i den bund toolbar.",
        "keywords": [
          "Fællesskab Poll",
          "Voting"
        ]
      },
      {
        "title": "Tilføj 2 til 5 Muligheder og Udgiv",
        "description": "Indtast din question og up til 5 choices (med valgfri billeder), derefter tryk Opslag.",
        "keywords": [
          "Billede Poll",
          "Svar Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Aktivering Slow Tilstand i Live Chat",
    "summary": "Undgå chatoversvømmelse, når tusindvis af seere taler samtidig, ved ved tilføje en nedkøling mellem beskeder.",
    "steps": [
      {
        "title": "Åbn Chat Indstillinger i Live Kontrol Rum",
        "description": "I Live Streaming eller Premiere kontroller, tryk den gear ikon inde i den Live Chat panel.",
        "keywords": [
          "Slow Tilstand",
          "Live Chat"
        ]
      },
      {
        "title": "Vælg den Cooldown Interval i Sekunder",
        "description": "Slå på Slow Tilstand og vælg 5s, 15s, 30s, eller 60s mellem beskeder.",
        "keywords": [
          "Besked Interval",
          "Live Moderering"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Aktivering Abonnenter-Kun Live Chat",
    "summary": "Beholde live conversations focused og protected fra spam bots af restricting chat til kanal abonnenter.",
    "steps": [
      {
        "title": "Åbn Live Chat Participant Indstillinger",
        "description": "Tryk den tre-prikkers-menu ved den top af den live chat-boks under en stream.",
        "keywords": [
          "Abonnenter Kun",
          "Anti-Bot"
        ]
      },
      {
        "title": "Slå På Abonnenter-Kun Tilstand & Minimal Duration",
        "description": "Vælg Abonnenter Kun og indstil den minimal abonnement alder (such som 10 minutter eller 1 dag).",
        "keywords": [
          "Abonnement Requirement",
          "Managed Chat"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Fællesskab Moderators til Supervise Live Chat",
    "summary": "Giv trusted fællesskab medlemmer tilladelse til fjern regel-breaking beskeder eller timeout spammers.",
    "steps": [
      {
        "title": "Tilføj en Bruger Håndtag til den Moderator Liste",
        "description": "Gå til Skaber Studio > Indstillinger > Fællesskab > Moderators.",
        "keywords": [
          "Chat Moderator",
          "Wrench Ikon"
        ]
      },
      {
        "title": "Vælg Standard eller Managing Moderator",
        "description": "Paste deres kanal URL eller @håndtag. Moderators visning en special blue badge beside deres navn i live chat.",
        "keywords": [
          "Moderator Badge",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Ved hjælp af [SPOILER] Tags og Episode Discussion Etiquette",
    "summary": "Beskyt seere, der endnu ikke har indstille det seneste afsnit, ved ved markere plotdetaljer med spoilertags.",
    "steps": [
      {
        "title": "Start Kommentarer med den [SPOILER] Tag",
        "description": "Skriv [SPOILER] ved den beginning af din kommentar før writing seneste anime eller manga plot details.",
        "keywords": [
          "Spoiler Tag",
          "Fællesskab Etiquette"
        ]
      },
      {
        "title": "Tekst Automatisk Blurs Until Tapped",
        "description": "Din kommentar vises bag et tryk-for-ved-afsløre-overlay, så seere ikke får afsløret noget ved et uheld.",
        "keywords": [
          "Blur Overlay",
          "Tryk til Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Aktivering Personlig Anti-Spoiler Protection i Kommentarer & Danmaku",
    "summary": "Automatisk skjul spoiler-tagged kommentarer og blokeret nøgleord mens catching up på ongoing anime series.",
    "steps": [
      {
        "title": "Åbn Privatliv & Fællesskab Indstillinger",
        "description": "Gå til Indstillinger > Privatliv & Data > Anti-Spoiler Filtrer.",
        "keywords": [
          "Anti-Spoiler",
          "Viewer Protection"
        ]
      },
      {
        "title": "Slå På Spoiler-Gratis Tilstand",
        "description": "Skift på Skjul Spoiler Kommentarer so risky remarks bliv collapsed unless du vælg til afslør dem.",
        "keywords": [
          "Skjul Spoilers",
          "Collapsed Kommentarer"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Adding Interactive Timestamps Inde i Kommentarer",
    "summary": "Link exact scene times i din kommentarer so readers kan jump direkte til den moment i one tryk.",
    "steps": [
      {
        "title": "Skriv MM:SS Tidspunkt Format i Din Kommentar",
        "description": "Skriv tidsstempler synes godt om 03:45 eller 12:08 inde i din kommentar tekst.",
        "keywords": [
          "Kommentar Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Opslag til Convert i Clickable Blue Links",
        "description": "KuroTube slår tidsstempler i klikbar blue søg links for den video afspiller.",
        "keywords": [
          "Blue Link",
          "Jump Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, og Strikethrough Tekst i Kommentarer",
    "summary": "Højdepunkt key point i anime anmeldelser eller dialogue quotes ved hjælp af simpel tekst formatting syntax.",
    "steps": [
      {
        "title": "Wrap Ord med Formatting Symbols",
        "description": "Wrap tekst med asterisks (*bold*), underscores (_italic_), eller hyphens (-strikethrough-).",
        "keywords": [
          "Tekst Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Opslag og Bekræft Rendered Style",
        "description": "Når først posted, din kommentar displays med den applied formatting.",
        "keywords": [
          "Kommentar Style",
          "Gennemgå"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Out og Hiding Brugere Fra Din kanal",
    "summary": "Beholde diskussioner peaceful af hiding disruptive brugere so deres kommentarer nej longer vises på Dine videoer.",
    "steps": [
      {
        "title": "Tryk Three Dots på den Disruptive Kommentar",
        "description": "Åbn den muligheder næste til den bruger sender spam eller insults.",
        "keywords": [
          "Bloker Bruger",
          "Skjul Bruger"
        ]
      },
      {
        "title": "Vælg Skjul Bruger fra Kanal",
        "description": "Vælg Skjul bruger fra kanal. Deres fremtidige kommentarer bliver usynlige for andre seere på dine videoer.",
        "keywords": [
          "Kanal Skjul",
          "Fællesskab Sikkerhed"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Sender KuroTube Mascot Expression Stickers i Live Chat & Kommentarer",
    "summary": "Vis din enthusiasm ved hjælp af officielle animeret stickers af KuroTube, den cute blue mascot, med 12 expressions.",
    "steps": [
      {
        "title": "Tryk den Sticker Ikon i den Besked Input Box",
        "description": "Inde i den kommentar eller Live Chat linje, tryk den sticker ikon på den lige side.",
        "keywords": [
          "KuroTube Stickers",
          "Mascot Expressions"
        ]
      },
      {
        "title": "Vælg en KuroTube Sticker og Send",
        "description": "Vælg expressions such som Love, Excited, Thumbs-Up, eller Surprised til drop dem i chat.",
        "keywords": [
          "KuroTube Chibi",
          "Live Chat"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Skabere eller Brugere med @håndtag Tags",
    "summary": "Tag friends eller skabere i diskussioner so de modtag direkte svar notifikationer.",
    "steps": [
      {
        "title": "Skriv @ efterfulgt af handlenavnet",
        "description": "Mens du skriver en kommentar eller et svar, skal du skrive @ efterfulgt af de første bogstaver i brugernavnet.",
        "keywords": [
          "Omtale",
          "@håndtag"
        ]
      },
      {
        "title": "Vælg den Konto fra Autocomplete",
        "description": "Tryk den der matcher konto i den popup liste til link den omtale notifikation properly.",
        "keywords": [
          "Autocomplete",
          "Tag Notifikation"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Colors og Screen Position (Top/Bottom)",
    "summary": "Style din Danmaku besked som pinned top/bund tekstning for oversættelse notes eller special reaktioner.",
    "steps": [
      {
        "title": "Tryk den Palette Ikon Beside Danmaku Input",
        "description": "Når indtastning en Danmaku kommentar under den afspiller, tryk den farve palette ikon.",
        "keywords": [
          "Danmaku Colors",
          "Tekst Position"
        ]
      },
      {
        "title": "Vælg Farve og Visning Tilstand",
        "description": "Vælg en tekst farve (hvid, cyan, sakura, guld) og vælg Scroll, Fast top, eller Fast bund tilstand.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Visning Tilstand"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Kommentarer Held for Gennemgå i Skaber Studio",
    "summary": "Kommentarer containing mistænksom links eller sensitive vilkår er held indtil du godkend eller fjern dem.",
    "steps": [
      {
        "title": "Åbn Kommentarer i Skaber Studio",
        "description": "Gå til Skaber Studio > Fællesskab > Held for Gennemgå fane.",
        "keywords": [
          "Held for Gennemgå",
          "Moderering Sæt i kø"
        ]
      },
      {
        "title": "Godkend, Slet, eller Marker som Spam",
        "description": "Tryk den checkmark til udgiv den kommentar eller den trash ikon til fjern det permanently.",
        "keywords": [
          "Godkend Kommentar",
          "Slet Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Aktivering eller Disabling Kommentarer på Specific Videoer",
    "summary": "Skabere kan pause kommentarer på en individual video eller kræve approval før offentliggørelse.",
    "steps": [
      {
        "title": "Åbn Video Details i Studio",
        "description": "Vælg den target video i Skaber Studio > Indhold og åbn Kommentarer & Ratings.",
        "keywords": [
          "Deaktiver Kommentarer",
          "Strict Moderering"
        ]
      },
      {
        "title": "Vælg Kommentar Synlighed Politik",
        "description": "Vælg Tillad Alle, Hold Potentially Inappropriate Kommentarer, Hold Alle, eller Deaktiver Kommentarer.",
        "keywords": [
          "Hold Alle",
          "Video Indstillinger"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sorting Kommentarer af Top eller Newest Første",
    "summary": "Skift kommentar sorting til læst top-voted diskussioner eller overvåg den freshest live reaktioner chronologically.",
    "steps": [
      {
        "title": "Tryk Sorter Af i den Kommentar Header",
        "description": "Under den video afspiller, tryk den Sorter ikon beside den Kommentarer heading.",
        "keywords": [
          "Sorter Kommentarer",
          "Top vs Newest"
        ]
      },
      {
        "title": "Vælg Top Kommentarer eller Newest Første",
        "description": "Vælg Newest Første til vis incoming kommentarer i reverse chronological order.",
        "keywords": [
          "Chronological",
          "Top Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Creating og Sharing 5–60 Sekund Video Clips",
    "summary": "Slå funny øjeblikke eller epic anime scenes i loopable 5–60 sekund shareable klip.",
    "steps": [
      {
        "title": "Tryk den Scissors (Clip) Knap Under den Afspiller",
        "description": "Mens ser en video, rul den handlingsrække under den titel og tryk Opret Clip.",
        "keywords": [
          "Opret Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Vælg Tidspunkt Range, Tilføj Titel, og Del",
        "description": "Indstil en duration mellem 5 og 60 sekunder, titel din clip, og tryk Del Clip.",
        "keywords": [
          "Clip Link",
          "60-Sekund Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "How Synes godt om og Dislike Affect Anbefalinger",
    "summary": "Synes godt om og Dislike signals tune din Forside anbefalinger mens providing privat skaber feedback.",
    "steps": [
      {
        "title": "Tryk Thumbs Up til Gem til Liked Videoer",
        "description": "Videoer du synes godt om er automatisk gemt til din Liked Videoer playliste i Bibliotek.",
        "keywords": [
          "Liked Videoer",
          "Synes godt om Knap"
        ]
      },
      {
        "title": "Dislike Counts Forbliver Privat",
        "description": "Dislike counts forbliver privat for skaber evaluation i Studio og er skjult publicly.",
        "keywords": [
          "Privat Feedback",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Kommentar Svar og Fællesskab Aktivitet Notifikationer",
    "summary": "Vælg whether til modtag advarsler for svar, omtaler, eller fællesskab polls fra abonneret kanaler.",
    "steps": [
      {
        "title": "Åbn App Notifikation Indstillinger",
        "description": "Tryk den bell ikon, derefter tryk den gear ikon på den Notifikationer page.",
        "keywords": [
          "Svar Advarsler",
          "Notifikation Bell"
        ]
      },
      {
        "title": "Skift Notifikation Kategorier",
        "description": "Skift Svar til my kommentarer, Omtaler, og Fællesskab Opslag som desired.",
        "keywords": [
          "Omtaler",
          "Fællesskab Opslag"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Adding Brugerdefineret Blokeret Ord for Live Chat Moderering",
    "summary": "Automatisk filtrer eksterne links, gambling spam, og profanity ved hjælp af kanal-wide blocklists.",
    "steps": [
      {
        "title": "Åbn Blokeret Ord i Fællesskab Indstillinger",
        "description": "Gå til Skaber Studio > Indstillinger > Fællesskab > Automated Filtre.",
        "keywords": [
          "Blokeret Ord",
          "Automated Filtre"
        ]
      },
      {
        "title": "Separate Nøgleord af Commas og Aktiver Bloker Links",
        "description": "Indtast comma-separated blokeret vilkår og aktiver Bloker URLs i ny kommentarer.",
        "keywords": [
          "Bloker URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting en Gennemgå Hvis Din Kommentar Var Mistakenly Fjernet",
    "summary": "Hvis en respektfuld anime kommentar var held due til false-positive keyword der matcher, du kan send det for gennemgå.",
    "steps": [
      {
        "title": "Tjek den Kommentar Removal Notice",
        "description": "Åbn den system notice regarding den held eller fjernet kommentar og gennemgå den flagged part.",
        "keywords": [
          "Kommentar Gennemgå",
          "AI Filtrer"
        ]
      },
      {
        "title": "Send en Tekst Anke til Fællesskab Understøtter",
        "description": "Brug den Hjælp Center kontakt form under Kommentarer & Danmaku med en snippet af din besked.",
        "keywords": [
          "Kommentar Anke",
          "Hjælp Center"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding My KuroTube Digital Currency og Exchange Rate",
    "summary": "KuroTube er KuroTube's officielle digital currency, fixed ved 1 KuroTube = Rp 1,000 (eller $0.10) for skaber understøtter transactions.",
    "steps": [
      {
        "title": "Åbn My KuroTube Wallet",
        "description": "Åbn den navigation Drawer eller Sidebar og vælg My KuroTube.",
        "keywords": [
          "My KuroTube",
          "Exchange Rate"
        ]
      },
      {
        "title": "Overvåg Aktiv Balance og Monthly Historik",
        "description": "På den wallet dashboard, vis Total KuroTube, Withdrawable Balance, og Balance Under Gennemgå.",
        "keywords": [
          "Total KuroTube",
          "Withdrawable Balance"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Sådan Top Up KuroTube Bundles fra den Wallet Page",
    "summary": "Top up din KuroTube balance med tiered bundles den inkluder bonus mønter for sender gifts og subscribing til VIP kanaler.",
    "steps": [
      {
        "title": "Tryk Købe Mønter i den Wallet",
        "description": "Åbn den My KuroTube page og tryk den Købe Mønter knap.",
        "keywords": [
          "Top Up",
          "Købe Mønter"
        ]
      },
      {
        "title": "Vælg Mønt Saml og Betaling Method",
        "description": "Vælg din desired bundle, vælg QREr eller en E-Wallet betaling method, og bekræft.",
        "keywords": [
          "Mønt Saml",
          "Bonus KuroTube"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Guide til Top-Up Payments Ved hjælp af Dynamisk QREr Codes",
    "summary": "KuroTube's Dynamisk QREr system generates en unik QR kode per transaction compatible med Indonesian banking apps og e-wallets.",
    "steps": [
      {
        "title": "Vælg QREr ved Checkout",
        "description": "I den Top Up betaling modal, vælg QREr til generate en dynamisk QR kode med den exact payable amount.",
        "keywords": [
          "Dynamisk QREr",
          "Scan QR"
        ]
      },
      {
        "title": "Scan eller Gem den QR Billede Før Expiration",
        "description": "Scan den QR kode ved hjælp af din mobil banking eller e-wallet app inden for den displayed betaling countdown.",
        "keywords": [
          "Mobil Banking",
          "Betaling Vindue"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Sådan Top Up Ved hjælp af GoPay Digital Wallet",
    "summary": "Fuldført KuroTube top-ups quickly ved hjælp af den GoPay konto linked på din Android telefon.",
    "steps": [
      {
        "title": "Vælg GoPay fra Betaling Methods",
        "description": "På den KuroTube checkout skærm, vælg GoPay og tryk Fortsæt til Betaling.",
        "keywords": [
          "GoPay",
          "Instant Betaling"
        ]
      },
      {
        "title": "Authorize med Din Gojek FASTGØR",
        "description": "Bekræft den invoice breakdown og indtast din GoPay FASTGØR indtil den transaction status opdaterer til Fuldført.",
        "keywords": [
          "GoPay FASTGØR",
          "Bekræft Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Sådan Top Up Ved hjælp af DANA Digital Wallet",
    "summary": "Brug din DANA balance eller linked bank kort inde i DANA til købe KuroTube bundles med nul skjult fees.",
    "steps": [
      {
        "title": "Vælg DANA Betaling Method",
        "description": "Tryk DANA i den My KuroTube betaling selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Bekræft Telefon Number og DANA FASTGØR",
        "description": "Følg den secure redirect til DANA checkout og bekræft din FASTGØR til modtag mønter instantly.",
        "keywords": [
          "DANA FASTGØR",
          "Instant Mønter"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Sådan Top Up Ved hjælp af OVO Digital Wallet",
    "summary": "Betale for KuroTube bundles ved hjælp af din OVO-registreret telefon number via OVO push notifikation approval.",
    "steps": [
      {
        "title": "Vælg OVO og Indtast Registreret Telefon Number",
        "description": "Vælg OVO på den betaling skærm og indtast den mobil number linked til din OVO konto.",
        "keywords": [
          "OVO",
          "Push Notifikation"
        ]
      },
      {
        "title": "Godkend Betaling i den OVO App Inden for 60 Sekunder",
        "description": "Åbn den incoming OVO push advare på din telefon og tryk Betale før den 60-sekund timer expires.",
        "keywords": [
          "Bekræft OVO",
          "60 Sekunder"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Sådan Top Up Ved hjælp af ShopeePay og LinkAja",
    "summary": "Understøtter din favorit anime skabere seamlessly ved hjælp af din ShopeePay eller LinkAja balance direkte fra den wallet.",
    "steps": [
      {
        "title": "Vælg ShopeePay eller LinkAja Logo",
        "description": "I den KuroTube Top Up form, tryk ShopeePay eller LinkAja og tryk Betale Nu.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Fuldført Betaling i den Linked Wallet App",
        "description": "Indtast din e-wallet sikkerhed FASTGØR og vend tilbage til KuroTube til se din opdateret balance.",
        "keywords": [
          "Sikkerhed FASTGØR",
          "Balance Opdater"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Send animerede gaver og understøt klistermærker under livestreams",
    "summary": "Vis direkte appreciation til streamers og anime skabere under live broadcasts med animeret KuroTube gifts.",
    "steps": [
      {
        "title": "Tryk den Gift Box Ikon i Live Chat",
        "description": "Mens ser en Live Stream eller Premiere, tryk den gift ikon beside den live chat input.",
        "keywords": [
          "Animeret Gift",
          "Live Chat"
        ]
      },
      {
        "title": "Vælg en Gift og Bekræft Send",
        "description": "Vælg en gift tier i KuroTube og tryk Send. EN special animation afspiller på skærm for everyone ser.",
        "keywords": [
          "Send Gift",
          "Skaber Understøtter"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Sender Highlighted Super Danmaku Beskeder i Videoer & Live",
    "summary": "Super Danmaku pins din question eller shout-out til den top af chat med en vibrant highlighted baggrund.",
    "steps": [
      {
        "title": "Vælg Højdepunkt Besked i Understøtter Menu",
        "description": "Tryk den KuroTube ikon i den Live Chat linje og vælg Super Danmaku / Højdepunkt Besked.",
        "keywords": [
          "Super Danmaku",
          "Højdepunkt Besked"
        ]
      },
      {
        "title": "Skriv Besked, Vælg Farve Tier, og Send",
        "description": "Higher KuroTube tiers beholde din highlighted besked pinned ved den top af chat for longer.",
        "keywords": [
          "Farve Tier",
          "Fastgør Besked"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing til VIP Kanal Memberships",
    "summary": "Låse op medlemmer-kun videoer, loyalty badges beside din navn, og exclusive skaber sticker packs gennem monthly memberships.",
    "steps": [
      {
        "title": "Tryk den Deltag Knap på en Kanal Page",
        "description": "Visit din favorit skaber's kanal og tryk Deltag næste til den Abonner knap.",
        "keywords": [
          "VIP Medlemskab",
          "Deltag Knap"
        ]
      },
      {
        "title": "Vælg VIP Tier og Bekræft med KuroTube",
        "description": "Gennemgå hver Tier's perks og bekræft monthly billing ved hjælp af din KuroTube balance.",
        "keywords": [
          "VIP Tier",
          "Medlemmer-Kun Videoer"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements for KuroTube Skabere",
    "summary": "Learn den abonnent thresholds, se-tidspunkt targets, og politik requirements needed til aktiver KuroTube monetization.",
    "steps": [
      {
        "title": "Møde den 1,000 Abonnent og Se-Tidspunkt Threshold",
        "description": "Nå ved least 1,000 abonnenter along med 4,000 regular se timer eller 3 million KuroTubeShorts visninger i 90 dage.",
        "keywords": [
          "Monetization Requirements",
          "4,000 Se Timer"
        ]
      },
      {
        "title": "Anvend for Gennemgå i Studio Earn Fane",
        "description": "Aktiver 2FA, maintain nul aktiv politik strikes, og tryk Anvend Nu i den Studio Monetization fane.",
        "keywords": [
          "Monetization Gennemgå",
          "Skaber Studio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Balance vs. Balance Under Gennemgå Explained",
    "summary": "Forstå why newly modtaget gifts eller royalties midlertidigt vis som Under Gennemgå før moving til Withdrawable Balance.",
    "steps": [
      {
        "title": "Tjek Balance Breakdown i My KuroTube",
        "description": "Tjek den two main balance cards: Withdrawable KuroTube og KuroTube Under Gennemgå.",
        "keywords": [
          "Under Gennemgå",
          "Sikkerhed Clearing"
        ]
      },
      {
        "title": "Vent for den 72-Tidspunkt Sikkerhed Clearing Vindue",
        "description": "Ny skaber earnings undergo anti-fraud bekræftelse for 1–3 business dage før clearing i Withdrawable Balance.",
        "keywords": [
          "Royalty Bekræftelse",
          "Ready til Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroTube Balance til en Local Bank Konto",
    "summary": "Kontanter out din KuroTube skaber earnings direkte i din bank konto inden for 1 business dag.",
    "prerequisites": "Withdrawable Balance meets den minimal payout threshold og KYC identity bekræftelse er fuldført.",
    "steps": [
      {
        "title": "Tryk Withdraw i My KuroTube",
        "description": "Åbn My KuroTube og tryk den Withdraw knap.",
        "keywords": [
          "Withdrawal",
          "Kontanter Out"
        ]
      },
      {
        "title": "Indtast Mønt Amount og Destination Bank Konto",
        "description": "Vælg din bank (BCA, Mandiri, BRI, BNI, etc.), indtast en konto registreret under din own navn, og bekræft.",
        "keywords": [
          "Bank Konto",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroTube Balance til en Bekræftet E-Wallet",
    "summary": "I addition til bank transfers, skabere kan kontanter out earnings direkte til GoPay, DANA, eller OVO.",
    "steps": [
      {
        "title": "Vælg E-Wallet i den Withdrawal Form",
        "description": "På den My KuroTube withdrawal skærm, skift den payout method til E-Wallet.",
        "keywords": [
          "E-Wallet Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Bekræft Konto Holder Telefon Number",
        "description": "Sørg for din e-wallet konto er fully bekræftet/upgraded so payout limits er ikke afvist.",
        "keywords": [
          "Bekræftet Wallet",
          "Telefon Number"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Skaber Identity Bekræftelse (KYC) Før Første Payout",
    "summary": "Identity bekræftelse protects skaber earnings against uautoriseret withdrawals og complies med financial regulations.",
    "steps": [
      {
        "title": "Åbn den KYC Form i Wallet Indstillinger",
        "description": "Gå til My KuroTube > Skaber Identity Bekræftelse.",
        "keywords": [
          "Skaber KYC",
          "Funds Sikkerhed"
        ]
      },
      {
        "title": "Upload en Ryd Government-Issued ID",
        "description": "Capture din ID kort eller passport i bright lighting along med en quick selfie tjek. Anmeldelser fuldført inden for 24 timer.",
        "keywords": [
          "ID Bekræftelse",
          "Selfie Tjek"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Visnings Monthly Transaction Historik og Officielle Invoices",
    "summary": "Spor alle incoming og outgoing KuroTube aktivitet af måned og åbn digital invoices fuldført med order numbers.",
    "steps": [
      {
        "title": "Vælg en Måned Under Monthly KuroTube Summary",
        "description": "På den My KuroTube page, tryk den måned selector eller Se alle Months til inspect din fuldført ledger.",
        "keywords": [
          "Monthly Historik",
          "Income Filtrer"
        ]
      },
      {
        "title": "Tryk Nogen Transaction Row til Vis Invoice",
        "description": "Tryk nogen transaction row til åbn den Officielle Transaction Invoice modal med fuld order ID og status.",
        "keywords": [
          "Officielle Invoice",
          "Order Number"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Afventer KuroTube Purchases eller Missing Balance",
    "summary": "Hvis din bank eller e-wallet var debited but din KuroTube balance hasn't opdateret yet, følg disse synkroniser tjekker.",
    "steps": [
      {
        "title": "Vent 5 Minutter og Opdater den Wallet Page",
        "description": "Reopen My KuroTube og tjek whether den order number vises i din transaction historik.",
        "keywords": [
          "Missing Balance",
          "Afventer Order"
        ]
      },
      {
        "title": "Kontakt Understøtter med Din Betaling Receipt",
        "description": "Hvis mønter haven't ankom efter 15 minutter, send den order number og betaling screenshot via Hjælp Center.",
        "keywords": [
          "Betaling Receipt",
          "Billing Understøtter"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Refund Politik og Uautoriseret Transaction Disputes",
    "summary": "Learn hvilken mønt purchases qualify for refunds og how til rapporter uautoriseret konto charges.",
    "steps": [
      {
        "title": "Bekræft Mønter Forbliver Unused",
        "description": "Refund requests kan vær filed inden for 48 timer af køb provided den mønt balance forbliver untouched.",
        "keywords": [
          "KuroTube Refund",
          "48 Timer"
        ]
      },
      {
        "title": "Send en Refund Ticket i Hjælp Center",
        "description": "Inkluder den Transaction ID og reason so vores billing team kan gennemgå refund eligibility.",
        "keywords": [
          "Transaction ID",
          "Billing Team"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Minimal Payouts, Clearing Fees, og Withdrawal Taxes",
    "summary": "Gennemgå minimal withdrawal amounts og gennemsigtig clearing eller bank fee breakdowns før initiating en payout.",
    "steps": [
      {
        "title": "Inspect den Summary Før Confirming Withdrawal",
        "description": "Den Withdraw form clearly breaks down gross amount, clearing fee, og net payout før confirmation.",
        "keywords": [
          "Minimal Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": "Møde den 50 KuroTube Minimal Threshold",
        "description": "Sørg for din Withdrawable Balance er ved least 50 KuroTube (Rp 50,000 / $5.00) til aktiver payout confirmation.",
        "keywords": [
          "50 KuroTube",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Aktivering en Dedicated Transaction Sikkerhed FASTGØR for My KuroTube",
    "summary": "Tilføj en 6-digit FASTGØR requirement før sender høj-værdi gifts, buying mønter, eller withdrawing skaber payouts.",
    "steps": [
      {
        "title": "Åbn Wallet Sikkerhed Indstillinger",
        "description": "Tryk den gear ikon i My KuroTube og vælg Indstil Wallet FASTGØR.",
        "keywords": [
          "Wallet FASTGØR",
          "Transaction Sikkerhed"
        ]
      },
      {
        "title": "Indstil en Unik 6-Digit FASTGØR",
        "description": "Vælg en non-obvious 6-digit combination og avoid birthdates til beholde din balance protected.",
        "keywords": [
          "6-Digit FASTGØR",
          "Balance Protection"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Del og Fan Understøtter Splits",
    "summary": "KuroTube tilbyder skabere en competitive revenue del på tværs af video ads, VIP memberships, og KuroTube gifts.",
    "steps": [
      {
        "title": "Gennemgå Revenue Split Percentages i Studio",
        "description": "Åbn Skaber Studio > Earn til inspect exact net revenue split ratios for hver monetization stream.",
        "keywords": [
          "Revenue Del",
          "Ad Royalties"
        ]
      },
      {
        "title": "Overvåg Daily Revenue Estimates",
        "description": "Estimated royalties opdater hver 24 timer og finalize nemt ved den slut af hver kalender måned.",
        "keywords": [
          "Monthly Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying og Sender Exclusive Anime Sticker Packs fra den Fællesskab Store",
    "summary": "Bruge KuroTube til låse op begrænset-edition anime sticker bundles usable på tværs af kommentar threads og live chats på KuroTube.",
    "steps": [
      {
        "title": "Åbn Sticker Catalog fra den Sticker Picker",
        "description": "Tryk på klistermærkeikonet i kommentarer og på kurvknappen (+) for ved gennemse premiumpakker.",
        "keywords": [
          "Exclusive Stickers",
          "Fællesskab Store"
        ]
      },
      {
        "title": "Redeem med KuroTube og Download Pack",
        "description": "Vælg din favorit sticker pack, bekræft den KuroTube køb, og start ved hjælp af dem permanently.",
        "keywords": [
          "Sticker Saml",
          "Redeem Mønter"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Aktiv VIP Memberships og Canceling Auto-Renewal",
    "summary": "Gennemgå alle aktiv kanal memberships og slå off næste-måned auto-renewal når som helst uden penalty.",
    "steps": [
      {
        "title": "Åbn VIP Memberships i Din Wallet",
        "description": "Gå til My KuroTube > Aktiv Memberships eller åbn den Memberships fane på Din profil.",
        "keywords": [
          "Administrer Memberships",
          "Auto-Renewal"
        ]
      },
      {
        "title": "Vælg Annuller Renewal",
        "description": "Tryk den kanal og vælg Deaktiver Auto-Renewal. Din VIP perks forbliver aktiv gennem den slut af den current billing cycle.",
        "keywords": [
          "Annuller VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Switching Wallet Visning Currency Mellem IDR og USD",
    "summary": "Estimated KuroTube fiat equivalents automatisk adapt til din app sprog og currency preference.",
    "steps": [
      {
        "title": "Tjek Rate Info i My KuroTube",
        "description": "Tryk den info (i) ikon i den My KuroTube header til vis fixed equivalents af Rp 1,000 og $0.10 per mønt.",
        "keywords": [
          "IDR USD Conversion",
          "Fixed Rate"
        ]
      },
      {
        "title": "Skift Sprog eller Currency Preference i Indstillinger",
        "description": "Skift mellem English og Indonesian i Indstillinger > Visning & Sprog til opdater den primære visning currency.",
        "keywords": [
          "Currency Format",
          "Region Indstillinger"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Begivenhed Belønninger og KuroTube Bonus Vouchers",
    "summary": "Redeem officielle promo codes fra KuroTubeCon fællesskab begivenheder eller skaber giveaways til claim bonus KuroTube.",
    "steps": [
      {
        "title": "Åbn Redeem Kode i My KuroTube",
        "description": "Scroll down My KuroTube og tryk Redeem Voucher Kode.",
        "keywords": [
          "Voucher Kode",
          "Begivenhed Bonus"
        ]
      },
      {
        "title": "Indtast Officielle Promo Kode og Claim",
        "description": "Indtast den uppercase promo kode nøjagtigt før den seasonal begivenhed vindue lukker.",
        "keywords": [
          "KuroTubeCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Gratis KuroTube Generator Scams og Phishing Links",
    "summary": "Protect Din konto af never entering passwords eller OTP codes på third-fest sites promising gratis KuroTube.",
    "steps": [
      {
        "title": "Beware af Generator Sites og Mistænksom DMs",
        "description": "KuroTubeTeam never distributes KuroTube gennem eksterne websites asking for din log ind credentials eller bekræftelse deposits.",
        "keywords": [
          "Anti-Phishing",
          "Mønt Scam"
        ]
      },
      {
        "title": "Rapporter Scam Konti til Sikkerhed",
        "description": "Straks rapporter spam kommentarer promoting mønt generators og skift din adgangskode hvis du åbnet nogen mistænksom link.",
        "keywords": [
          "Phishing Rapporter",
          "Wallet Sikkerhed"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "Sådan Opret en Ny Anime Playliste og Tilføj Videoer",
    "summary": "Organize opening themes, favorit episoder, eller animation tutorials i neat themed playlister.",
    "steps": [
      {
        "title": "Tryk Gem på den Afspiller eller Video Kort",
        "description": "Vælg den Gem / Tilføj til Playliste ikon under den afspiller eller inde i en video kort tre-prikkers-menu.",
        "keywords": [
          "Opret Playliste",
          "Gem Video"
        ]
      },
      {
        "title": "Tryk + Ny Playliste og Indtast en Titel",
        "description": "Indtast en playliste navn, vælg en privatliv niveau (Offentlig, Ikke-listet, eller Privat), og tryk Opret.",
        "keywords": [
          "Ny Playliste",
          "Playliste Privatliv"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Playliste Videoer og Indstilling en Brugerdefineret Dække Thumbnail",
    "summary": "Order episoder sequentially eller indstil din bedste video frame som den playliste dække thumbnail.",
    "steps": [
      {
        "title": "Åbn Playliste Details i Bibliotek",
        "description": "Gå til Playlists fra den sidebar og åbn den playliste du wish til rediger.",
        "keywords": [
          "Video Order",
          "Playliste Details"
        ]
      },
      {
        "title": "Drag Håndterer Beside Videoer til Reorder",
        "description": "Tryk og træk den two-line håndtag beside nogen item til reorder, eller vælg Indstil som Playliste Thumbnail fra den tre-prikkers-menu.",
        "keywords": [
          "Drag og Drop",
          "Playliste Thumbnail"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Friends til Co-Administrer en Collaborative Playliste",
    "summary": "Collaborative playlister tillad multiple brugere til tilføj musik videoer eller anime anbefalinger til den samme delt liste.",
    "steps": [
      {
        "title": "Åbn Rediger Playliste Indstillinger og Aktiver Collaboration",
        "description": "Tryk den pencil ikon på din playliste og åbn Collaborators.",
        "keywords": [
          "Collaborative Playliste",
          "Inviter Friends"
        ]
      },
      {
        "title": "Del den Collaborator Inviter Link",
        "description": "Skift Collaborators Kan Tilføj Videoer på og kopier den inviter link til send til friends.",
        "keywords": [
          "Inviter Link",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Ved hjælp af Se Senere til Gem Videoer for Din Sæt i kø",
    "summary": "Quickly bogmærke interesting videoer på Forside til Se Senere so du gør ikke miste spor af dem når busy.",
    "steps": [
      {
        "title": "Tryk den Clock Ikon eller Three-Dot Menu",
        "description": "Åbn den tre-prikkers-menu på nogen video kort og vælg Gem til Se Senere.",
        "keywords": [
          "Se Senere",
          "Gem Sæt i kø"
        ]
      },
      {
        "title": "Ryd Indstil Videoer",
        "description": "Åbn Se Senere og vælg Fjern Indstil Videoer til beholde din sætte i kø tidy.",
        "keywords": [
          "Fjern Indstil",
          "Se Sæt i kø"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Afspilning Automatisk Fra Where Du Left Off",
    "summary": "KuroTube remembers din sidste afspilning timestamp so videoer genoptag lige hvor du left off når reopened.",
    "steps": [
      {
        "title": "Tjek den Progress Linje på Video Thumbnails",
        "description": "Partially indstil videoer visning en cyan progress linje along den bund edge af den thumbnail.",
        "keywords": [
          "Genoptag Afspilning",
          "Sidste Position"
        ]
      },
      {
        "title": "Tryk den Video til Genoptag Automatisk",
        "description": "Genåbn videoen fra Forside eller Historik for straks ved fortsætte fra det gemte tidsstempel.",
        "keywords": [
          "Progress Linje",
          "Genoptag"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Din Liked Videoer Liste og Filtering af Kategori",
    "summary": "Revisit hver anime MV, OST, eller gennemgå du likede i one organized bibliotek page.",
    "steps": [
      {
        "title": "Åbn Liked Videoer i Bibliotek",
        "description": "Tryk Liked Videoer i den Sidebar eller Navigation Drawer.",
        "keywords": [
          "Liked Videoer",
          "Bibliotek"
        ]
      },
      {
        "title": "Afspil Alle Sequentially eller Bland",
        "description": "Tryk Afspil Alle eller Bland til afspil gennem din favoritter continuously.",
        "keywords": [
          "Afspil Alle",
          "Bland"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Downloader en Entire Playliste Offline for Lange ture",
    "summary": "Gem tidspunkt før flights eller train rides af downloading en entire playliste af episoder i en enkelt tryk.",
    "steps": [
      {
        "title": "Åbn den Playliste til Download",
        "description": "Åbn nogen playliste detail page containing offline-eligible videoer.",
        "keywords": [
          "Download Playliste",
          "Travel"
        ]
      },
      {
        "title": "Tryk Download i den Playliste Header",
        "description": "Tryk den downward pil ikon ved den top af den playliste og vælg din foretrukne opløsning.",
        "keywords": [
          "Offline Opløsning",
          "Batch Download"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Offline Downloader til Wi-Fi Kun",
    "summary": "Prevent large episode downloader fra draining mobildata af limiting downloader til Wi-Fi networks.",
    "steps": [
      {
        "title": "Åbn App Download Indstillinger",
        "description": "Gå til Profil > Downloader og tryk den Tandhjul ikon i den top lige.",
        "keywords": [
          "Wi-Fi Kun",
          "Download Indstillinger"
        ]
      },
      {
        "title": "Aktiver Download over Wi-Fi Kun",
        "description": "Skift på Download over Wi-Fi Kun so køer pause automatisk på mobildata.",
        "keywords": [
          "Auto Pause",
          "Gem Data"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Ved hjælp af Smart Downloader Tailored til Din Interests",
    "summary": "Smart Downloader automatisk gemmer upcoming episoder eller curated vælger mens charging på Wi-Fi.",
    "steps": [
      {
        "title": "Aktiver Smart Downloader i Downloader",
        "description": "Åbn Downloader > Indstillinger og slå på Smart Downloader.",
        "keywords": [
          "Smart Downloader",
          "Automatic"
        ]
      },
      {
        "title": "Indstil en Maksimal Storage Cap",
        "description": "Indstil en storage begræns (such som 2 GB eller 5 GB) so din enhed storage never fills up unexpectedly.",
        "keywords": [
          "Storage Cap",
          "Enhed Storage"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Offline Video Licenser Efter 30 Dage",
    "summary": "Offline gemt videoer kræve en brief internet tjek hver 30 dage til bekræft license gyldighed.",
    "steps": [
      {
        "title": "Forbind til en Aktiv Internet Forbindelse",
        "description": "Forbind din telefon til Wi-Fi eller mobil data for en few sekunder og launch KuroTube.",
        "keywords": [
          "Offline License",
          "30 Dage"
        ]
      },
      {
        "title": "Åbn Downloader for Automatic Renewal",
        "description": "Din downloader liste automatisk opdaterer offline afspilning certificates for en anden 30 dage.",
        "keywords": [
          "Renew Certificate",
          "Downloader"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Deleting Specific Downloaded Videoer eller Freeing Offline Storage",
    "summary": "Gratis up Android storage space af removing downloaded videoer du har already finished ser.",
    "steps": [
      {
        "title": "Åbn den Downloader Page",
        "description": "Gå til Profil > Downloader til vis den fil størrelse af hver gemt video.",
        "keywords": [
          "Slet Download",
          "Gratis Storage"
        ]
      },
      {
        "title": "Tryk Three Dots og Vælg Fjern fra Downloader",
        "description": "Du kan also tryk Slet Alle Downloader i Download Indstillinger til ryd alle gemt filer ved once.",
        "keywords": [
          "Fil Størrelse",
          "Slet Alle"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Vælge Standard vs. HD Kvalitet for Offline Downloader",
    "summary": "Balance download fil størrelse against tilgængelig enhed storage før saving videoer offline.",
    "steps": [
      {
        "title": "Åbn Download Kvalitet Indstillinger",
        "description": "Gå til Downloader > Indstillinger > Download Kvalitet.",
        "keywords": [
          "Download Kvalitet",
          "480p vs 720p"
        ]
      },
      {
        "title": "Vælg Spørg Hver Tidspunkt eller Indstil en Standard Kvalitet",
        "description": "Vælg 480p for compact filer (~120 MB per episode) eller 720p/1080p for skarpe HD afspilning.",
        "keywords": [
          "Compact Størrelse",
          "Spørg Hver Tidspunkt"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Abonneret Kanaler og Release Bell Notifikationer",
    "summary": "Administrer den anime kanaler du følg og vælg hvilken ones send instant bell advarsler på ny uploader.",
    "steps": [
      {
        "title": "Åbn Abonnementer og Tryk Alle",
        "description": "Åbn Abonnementer og tryk Alle eller Administrer ved den top lige af Din kanal row.",
        "keywords": [
          "Abonnementer",
          "Bell Notifikation"
        ]
      },
      {
        "title": "Vælg Alle, Personalized, eller None på den Bell Ikon",
        "description": "Tryk den bell ikon beside hver kanal til tilpas instant upload notifikationer.",
        "keywords": [
          "Alle Notifikationer",
          "Administrer Kanaler"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering den Abonnementer Feed af Long Videoer, Shorts, eller Live",
    "summary": "Brug filtrer chips på Abonnementer til fokus på fuld episoder uden mixing i korte klip.",
    "steps": [
      {
        "title": "Åbn den Abonnementer Page",
        "description": "Tryk Abonnementer i main navigation.",
        "keywords": [
          "Abonnementer Filtrer",
          "Long Videoer"
        ]
      },
      {
        "title": "Tryk en Filtrer Chip Over den Video Feed",
        "description": "Vælg I dag, Fortsæt Watching, Unwatched, Live, eller Opslag.",
        "keywords": [
          "Unwatched",
          "Filtrer Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing en Enkelt Video fra Se Historik Uden Clearing Everything",
    "summary": "Fjern accidentally clicked videoer so de gør ikke influence din Forside anime anbefalinger.",
    "steps": [
      {
        "title": "Åbn Se Historik",
        "description": "Åbn Profil eller den sidebar og vælg Historik.",
        "keywords": [
          "Fjern Historik",
          "Enkelt Item"
        ]
      },
      {
        "title": "Tryk Three Dots og Vælg Fjern fra Se Historik",
        "description": "Videoen fjernes straks fra din historik og udelukkes fra fremtidige anbefalinger.",
        "keywords": [
          "Clean Anbefalinger",
          "Three-Dot Menu"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Aktivering Se Pause Påmindelser",
    "summary": "Protect din eyes under sen aften anime marathons med automatisk pause-prompter ved valgte intervaller.",
    "steps": [
      {
        "title": "Åbn Tidspunkt Indstil Indstillinger i Profil",
        "description": "Gå til Indstillinger > Visning & App > Remind Me til Tag en Pause.",
        "keywords": [
          "Se Pause",
          "Eye Health"
        ]
      },
      {
        "title": "Indstil den Pause Påmindelse Frequency",
        "description": "Vælg hver 30, 60, eller 90 minutter. Afspilning gently pauser til vis en pause påmindelse.",
        "keywords": [
          "Pause Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling en Bedtime Påmindelse",
    "summary": "Indstil bedtime start og slut times so KuroTube reminds du til wrap up sen aften visnings.",
    "steps": [
      {
        "title": "Åbn Bedtime Påmindelse Indstillinger",
        "description": "Gå til Indstillinger > Visning & App > Remind Me Når Det Er Bedtime.",
        "keywords": [
          "Bedtime Påmindelse",
          "Søvn Tidsplan"
        ]
      },
      {
        "title": "Indstil Start Tidspunkt og Vent Until Video Afslutter",
        "description": "Indtast din søvn timer og aktiver Vent indtil video afslutter før displaying den påmindelse.",
        "keywords": [
          "Vent Until Afslut",
          "Bedtime Timer"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Adding en Enkelt Video til Multiple Playlists ved Når først",
    "summary": "Assign one video til Favorit Musik og Animation References simultaneously fra en enkelt dialog.",
    "steps": [
      {
        "title": "Åbn Gem til Playliste Dialog",
        "description": "Tryk Gem under den afspiller eller i en video kort menu.",
        "keywords": [
          "Multi-Playliste",
          "Checkboxes"
        ]
      },
      {
        "title": "Tjek Alle Target Playlists",
        "description": "Vælg den checkboxes beside hver playliste du ønsker, derefter luk den modal.",
        "keywords": [
          "Vælg Playlists",
          "Quick Gem"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Searching for en Specific Video Inde i en Long Se Historik",
    "summary": "Finde videoer du indstil weeks ago uden manually scrolling gennem hundreds af entries.",
    "steps": [
      {
        "title": "Åbn Historik og Tryk den Søg Historik Linje",
        "description": "Gå til Historik og tryk Søg se historik ved den top.",
        "keywords": [
          "Søg Historik",
          "Dato Filtrer"
        ]
      },
      {
        "title": "Skriv Anime Titel eller Skaber Nøgleord",
        "description": "Den liste filtre dynamically til vis der matcher past videoer.",
        "keywords": [
          "Historik Nøgleord",
          "Finde Video"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Sharing Offentlig Playlists til Communities og Social Media",
    "summary": "Del din curated liste af bedste anime opening themes med friends via en enkelt clean playliste link.",
    "steps": [
      {
        "title": "Indstil Playliste Privatliv til Offentlig eller Ikke-listet",
        "description": "Åbn din playliste og bekræft det er ikke indstil til Privat so andre kan vis det.",
        "keywords": [
          "Del Playliste",
          "Offentlig"
        ]
      },
      {
        "title": "Tryk Del i den Playliste Header",
        "description": "Tryk den Del ikon og kopier den link eller send direkte til messaging apps.",
        "keywords": [
          "Kopier Link",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Saving En anden Skaber’s Playliste til Din Bibliotek",
    "summary": "Følg curated playlister fra anden kanaler so ny episoder vises automatisk i din Bibliotek.",
    "steps": [
      {
        "title": "Åbn den Playliste på den Skaber’s Kanal",
        "description": "Vælg den Playlists fane på nogen kanal page og åbn den playliste du ønsker.",
        "keywords": [
          "Gem Eksterne Playliste",
          "Bibliotek"
        ]
      },
      {
        "title": "Tryk Tilføj (+) Gem til Bibliotek",
        "description": "Tryk Gem Playliste so det forbliver accessible i din Bibliotek menu.",
        "keywords": [
          "Bibliotek",
          "Auto Opdater"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Retter Offline Downloader Stuck ved 0% eller Sat på pause",
    "summary": "Hvis download køer stall despite en aktiv forbindelse, opdater den sætte i kø og tjek enhed storage og Wi-Fi indstillinger.",
    "steps": [
      {
        "title": "Tjek Wi-Fi Kun Indstillinger og Gratis Storage",
        "description": "Lav sure Wi-Fi Kun er ikke blocking cellular downloader og bekræft ved least 500 MB gratis space.",
        "keywords": [
          "Stalled Sæt i kø",
          "Download 0%"
        ]
      },
      {
        "title": "Pause og Genoptag den Download Sæt i kø",
        "description": "Tryk den fastlåst emne i Downloader, vælg Pause derefter Genoptag, eller fjern og gen-download.",
        "keywords": [
          "Pause og Genoptag",
          "Re-download"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Ved hjælp af den Tidspunkt Indstil Kort til Spor Visnings Aktivitet",
    "summary": "Vis daily og weekly total se duration metrics direkte fra Din profil menu.",
    "steps": [
      {
        "title": "Åbn Tidspunkt Indstil i den Profil Fane",
        "description": "Åbn den Profil fane og vælg Tidspunkt Indstil.",
        "keywords": [
          "Tidspunkt Indstil",
          "Daily Stats"
        ]
      },
      {
        "title": "Gennemgå den Sidste 7 Dage Chart",
        "description": "Tjek din daily average se minutter og juster pause påmindelser fra den samme skærm.",
        "keywords": [
          "Weekly Chart",
          "Tidspunkt Kontrol"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Tilgå Local Downloader Quickly Mens Completely Offline",
    "summary": "Brug quick shortcuts til nå din Downloader page even når din enhed har nul netværk connectivity.",
    "steps": [
      {
        "title": "Åbn KuroTube Mens Offline",
        "description": "Når disconnected, den app viser en Offline banner med en direkte shortcut knap til Downloader.",
        "keywords": [
          "Airplane Tilstand",
          "Offline Shortcut"
        ]
      },
      {
        "title": "Tryk Åbn Downloader",
        "description": "Vælg en gemt video for ved afspille den straks i HD-kvalitet og med lokale undertekster.",
        "keywords": [
          "Afspil Offline",
          "Local Undertekster"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "Sådan Aktiver Two-Trin Bekræftelse (2FA) med OTP",
    "summary": "Two-trin bekræftelse protects din KuroTube konto fra uautoriseret adgang af requiring en OTP kode når som helst logge ind i fra en ny enhed.",
    "prerequisites": "En authenticator app (Google Authenticator / Microsoft Authenticator) eller en aktiv mobil telefon number.",
    "notes": "Store din emergency Backup Codes i en safe placer i case du ever miste adgang til din enhed.",
    "steps": [
      {
        "title": "Åbn Privatliv & Sikkerhed Menu",
        "description": "Gå til Indstillinger > Konto Sikkerhed > Two-Trin Bekræftelse.",
        "keywords": [
          "Indstillinger",
          "Konto Sikkerhed",
          "2-Trin Bekræftelse"
        ]
      },
      {
        "title": "Link Din Authenticator App",
        "description": "Scan den secret QR kode eller indtast den opsæt key i din authenticator app.",
        "keywords": [
          "Secret QR Kode",
          "Google Authenticator"
        ]
      },
      {
        "title": "Bekræft Din Første 6-Digit Kode",
        "description": "Indtast den 6-digit kode displayed i din authenticator app til bekræft konto protection activation.",
        "keywords": [
          "6-Digit OTP",
          "Bekræft Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Se Historik, Søg Historik, og Playliste Privatliv",
    "summary": "KuroTube giver du fuldført kontrol over din gennemsyn historik data til beholde din personlig anime se aktivitet privat.",
    "notes": "Clearing din se historik nulstiller personalized video anbefalinger på din Forside feed.",
    "steps": [
      {
        "title": "Åbn Historik Indstillinger",
        "description": "Åbn Se Historik fra Din profil, derefter tryk den Muligheder knap i den top-lige hjørne.",
        "keywords": [
          "Se Historik",
          "Muligheder"
        ]
      },
      {
        "title": "Pause eller Ryd Historik",
        "description": "Vælg Pause Se Historik til se uden optagelse entries, eller Ryd Alle Historik til wipe din visnings log.",
        "keywords": [
          "Pause Historik",
          "Ryd Alle Historik"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Android Enhed Tilladelser (Kamera, Microphone, og Storage)",
    "summary": "KuroTube adheres til den Least Privilege principle, requesting kun tilladelser udelukkende påkrævet for specific bruger funktioner.",
    "notes": "Du kan tilbagekald valgfri tilladelser når som helst uden påvirker core anime video afspilning i KuroTube.",
    "steps": [
      {
        "title": "Åbn App Tilladelser Indstillinger",
        "description": "Gå til Indstillinger > App Tilladelser inde i KuroTube, eller åbn Android System Indstillinger > Apps > KuroTube > Tilladelser.",
        "keywords": [
          "App Tilladelser",
          "System Indstillinger"
        ]
      },
      {
        "title": "Administrer Kamera og Microphone Adgang",
        "description": "Kamera og Microphone tilladelser er kun needed når optagelse uploader i Skaber Studio, taking en profil foto, eller ved hjælp af Stemme Søg.",
        "keywords": [
          "Kamera Tilladelse",
          "Microphone Tilladelse",
          "Skaber Studio"
        ]
      },
      {
        "title": "Administrer Media og Storage Adgang",
        "description": "Storage adgang er brugt solely for saving offline downloader og exporting bruger-requested captures.",
        "keywords": [
          "Storage Tilladelse",
          "Offline Downloader"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring og Ending Aktiv Log ind Sessions på Anden Enheder",
    "summary": "Inspect hver telefon, tablet, eller browser currently signed i til Din konto og tilbagekald unfamiliar enheder straks.",
    "steps": [
      {
        "title": "Åbn Aktiv Sessions Liste i Indstillinger",
        "description": "Gå til Indstillinger > Konto & Sikkerhed og rul til den Enheder & Aktiv Sessions panel.",
        "keywords": [
          "Aktiv Sessions",
          "Unfamiliar Enhed"
        ]
      },
      {
        "title": "Tryk Log ud på Nogen Ukendt Enhed",
        "description": "Tryk den Log ud/Fjern ikon næste til nogen mistænksom enhed, derefter opdater Din konto adgangskode lige away.",
        "keywords": [
          "Slut Session",
          "Skift Adgangskode"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Ved hjælp af 2FA Backup Codes Hvis Du Miste Din Telefon",
    "summary": "Log ind til Din konto even hvis din authenticator enhed er lost eller broken af entering en enkelt-brug 8-digit backup gendannelse kode.",
    "steps": [
      {
        "title": "Vælg Prøv En anden Way på den OTP Screen",
        "description": "Når prompted for en 6-digit 2FA kode, tryk den Brug Emergency Backup Kode link.",
        "keywords": [
          "Backup Codes",
          "Lost OTP"
        ]
      },
      {
        "title": "Indtast One af Din Gemt Backup Codes",
        "description": "Indtast en unused backup kode, derefter generate en fresh indstil inde i Sikkerhed Indstillinger straks.",
        "keywords": [
          "Emergency Kode",
          "Generate Ny Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning På Inkognito Tilstand Mens Watching",
    "summary": "Gennemse og se videoer uden leaving traces i din se historik, søg historik, eller recommendation profil.",
    "steps": [
      {
        "title": "Åbn Konto Menu eller Profil Fane",
        "description": "Tryk Din profil avatar og vælg Slå På Inkognito Tilstand.",
        "keywords": [
          "Inkognito Tilstand",
          "Privat Browsing"
        ]
      },
      {
        "title": "Slå Off Inkognito Tilstand Når Færdig",
        "description": "Den incognito hat ikon bliver synlig i den top linje mens aktiv. Tryk det når som helst til slut den privat session.",
        "keywords": [
          "Nej Historik Trace",
          "Privat Session"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Indstilling Privatliv for Abonnementer, Liked Videoer, og Gemt Playlists",
    "summary": "Skjul din abonneret kanaler og favorit playlister so kun du kan vis dem.",
    "steps": [
      {
        "title": "Åbn Privatliv & Data i Indstillinger",
        "description": "Gå til Indstillinger > Privatliv & Data og finde den Offentlig Synlighed skifter.",
        "keywords": [
          "Abonnement Privatliv",
          "Privat Playlists"
        ]
      },
      {
        "title": "Aktiver Beholde My Lists Privat Skifter",
        "description": "Skift på Beholde alle my abonnementer privat, Beholde likede videoer privat, og Beholde gemt playlister privat.",
        "keywords": [
          "Privatliv Skifter",
          "Skjul Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Aktivering Begrænset Tilstand for Family Visnings",
    "summary": "Filtrer out mature themes, intense vold, og sensitive kommentarer når sharing din enhed med børn eller family.",
    "steps": [
      {
        "title": "Gå til Indstillinger > Privatliv & Data",
        "description": "Åbn Indstillinger og look for den Begrænset Tilstand mulighed.",
        "keywords": [
          "Begrænset Tilstand",
          "Family Safe"
        ]
      },
      {
        "title": "Slå På Begrænset Tilstand og Lock med FASTGØR",
        "description": "Slå på den Begrænset Tilstand skift. Du kan also lock denne indstilling på den enhed so det kan ikke være casually deaktiveret.",
        "keywords": [
          "Indhold Filtrer",
          "FASTGØR Lock"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Microphone Tilladelse Exclusively for Stemme Søg",
    "summary": "KuroTube aktiverer den microphone kun når du tryk den Stemme Søg mic knap og never records lyd i den baggrund.",
    "steps": [
      {
        "title": "Giv Microphone Tilladelse Når Prompted",
        "description": "Den første tidspunkt du tryk den mic ikon i den søg linje, vælg \"Mens ved hjælp af den app\" på den Android tilladelse prompt.",
        "keywords": [
          "Microphone Tilladelse",
          "Stemme Søg"
        ]
      },
      {
        "title": "Gennemgå eller Tilbagekald Tilladelse Når som helst",
        "description": "Hvis previously afvist, tryk Åbn App Indstillinger i den prompt eller gå gennem Indstillinger > Privatliv.",
        "keywords": [
          "Tilbagekald Tilladelse",
          "Android Tilladelse"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Ved hjælp af Android Foto Picker Uden Broad Storage Tilladelser",
    "summary": "Når picking profil avatars eller screenshot attachments, KuroTube uses Android's bygget-i Foto Picker so den app kun accesses den billede du vælg.",
    "steps": [
      {
        "title": "Tryk Billede Upload i Profil eller Hjælp Center",
        "description": "Tryk Din profil avatar mens editing eller den screenshot upload box i en understøtter ticket.",
        "keywords": [
          "Foto Picker",
          "Media Privatliv"
        ]
      },
      {
        "title": "Vælg en Billede fra Android System Picker",
        "description": "Kun den chosen foto er delt med den app uden granting adgang til din entire gallery.",
        "keywords": [
          "Least Privilege",
          "Gallery Sikkerhed"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Håndtering Log-I Advarsler fra Ukendt Locations eller Enheder",
    "summary": "Emergency steps til tag lige away hvis du modtag en sikkerhed advare om en log-i fra en enhed du gør ikke recognize.",
    "steps": [
      {
        "title": "Klik Ikke Me i den Sikkerhed Advare E-mail",
        "description": "Åbn den KuroTeam Sikkerhed advare e-mail og tryk Secure My Konto.",
        "keywords": [
          "Mistænksom Log ind",
          "Secure Konto"
        ]
      },
      {
        "title": "Tilbagekald Alle Sessions, Skift Adgangskode, og Bekræft 2FA",
        "description": "Indstil en ny adgangskode, slut alle aktiv enhed sessions i Indstillinger, og gennemgå din authenticator opsæt.",
        "keywords": [
          "Tilbagekald Sessions",
          "Bekræft 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Kanal Impersonation eller Skaber Identity Theft",
    "summary": "Rapporter fake konti pretending til brug Din kanal navn, avatar, og uploader til mislead seere.",
    "steps": [
      {
        "title": "Åbn den Impersonator Kanal og Tryk Three Dots",
        "description": "Navigate til den impersonator's kanal profil og vælg Rapporter Bruger.",
        "keywords": [
          "Impersonation",
          "Fake Konto"
        ]
      },
      {
        "title": "Vælg Impersonation og Inkluder Original Kanal URL",
        "description": "Inkluder din officielle kanal URL so moderators kan bekræft ejerskab og act against den fake konto.",
        "keywords": [
          "Bekræft Ownership",
          "Impersonation Rapporter"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Video Removal for Privatliv Overtrædelser eller Doxxing",
    "summary": "Hvis someone's video exposes din sensitive personlig details uden consent (forside adresse, telefon number, eller stå over for), fil en privatliv fjernelse anmodning.",
    "steps": [
      {
        "title": "Note Video URL og Overtrædelse Timestamps",
        "description": "Kopier den video link og den exact timestamp range hvor din privat information vises.",
        "keywords": [
          "Anti-Doxxing",
          "Privatliv Overtrædelse"
        ]
      },
      {
        "title": "Send Privatliv Complaint via Hjælp Center",
        "description": "Vælg Sikkerhed & Privatliv i den Kontakt Us form og specify hvilken segments skal være blurred eller fjernet.",
        "keywords": [
          "Fjern Personlig Info",
          "Privatliv Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Officielle Emails fra KuroTeam Sikkerhed",
    "summary": "Bekræft den adgangskode nulstil beskeder eller konto notices truly originate fra KuroTube's officielle domain før clicking nogen link.",
    "steps": [
      {
        "title": "Tjek Full Sender Adresse og SPF/DKIM Bekræftelse",
        "description": "Officielle KuroTube emails er always sendt fra bekræftet domains og vil never spørg for din adgangskode.",
        "keywords": [
          "E-mail Authenticity",
          "Officielle Domain"
        ]
      },
      {
        "title": "Tjek I-App Sikkerhed Center Når Unsure",
        "description": "Undgå clicking mistænksom links; åbn Indstillinger direkte inde i den app til bekræft konto status.",
        "keywords": [
          "Anti-Phishing",
          "Konto Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Valgfri Regional Placering Indstillinger",
    "summary": "Placering tilladelse er udelukkende valgfri og kun brugt hvis du aktiver regional trend discovery og localized betaling methods.",
    "steps": [
      {
        "title": "Gennemgå Placering Anmodning i Tilladelse Indstillinger",
        "description": "Gå til Indstillinger > Privatliv & Data > App Tilladelser og inspect Placering status.",
        "keywords": [
          "Placering Tilladelse",
          "Regional Trends"
        ]
      },
      {
        "title": "Vælg Indhold Region Manually Uden GPS",
        "description": "Du kan always vælg din indhold region manually i Indstillinger uden granting enhed GPS adgang.",
        "keywords": [
          "Manual Region",
          "Nej GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": 'Administration af lokal enhedslager (LocalStorage & IndexedDB)',
    "summary": "Learn what data er gemt lokalt på din enhed og how til ryd det når som helst for fuldført privatliv.",
    "steps": [
      {
        "title": "Forstå What Data Er Gemt Locally",
        "description": "Local storage holds tema indstillinger, afspilning genoptag tidsstempler, og profil caches so den app åbner fast offline.",
        "keywords": [
          "IndexedDB",
          "Local Data"
        ]
      },
      {
        "title": "Ryd Local Browsing Data i Indstillinger",
        "description": "Åbn Indstillinger > Storage & Data og vælg Ryd Local Data til nulstil WebView/browser session storage.",
        "keywords": [
          "Ryd Data",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Børn med Forældre Kontroller",
    "summary": "Combine Begrænset Tilstand, historik pause, og FASTGØR locks til beholde barn-friendly anime visnings safe.",
    "steps": [
      {
        "title": "Aktiver Begrænset Tilstand og Enhed Lock",
        "description": "Gå til Indstillinger > Privatliv & Data, aktiver Begrænset Tilstand, og lock det med enhed bekræftelse.",
        "keywords": [
          "Forældre Kontrol",
          "Barn Friendly"
        ]
      },
      {
        "title": "Deaktiver Autoplay og Indstil Daily Screen Limits",
        "description": "Slå off Autoplay og indstil en Pause Påmindelse hver 30 minutter til administrer daily skærm tidspunkt.",
        "keywords": [
          "Screen Tidspunkt",
          "Daily Grænse"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Baseret på Se Historik",
    "summary": "Konfigurer din privatliv indstillinger so promotional anbefalinger never rely på din personlig søg eller se historik.",
    "steps": [
      {
        "title": "Åbn Indstillinger > Privatliv & Data",
        "description": "Scroll til den Personalization & Analytics afsnit på den Privatliv & Data page.",
        "keywords": [
          "Ad Personalization",
          "Data Privatliv"
        ]
      },
      {
        "title": "Slå Off Promotional Personalization",
        "description": "Skift den skift Off til modtag kun generic kampagner med nul interest tracking.",
        "keywords": [
          "Deaktiver Tracking",
          "Privatliv"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Sikkerhed af Eksterne Links i Skaber Video Descriptions",
    "summary": "KuroTube viser en interstitial advarsel skærm når som helst du tryk potentially risky eksterne links i descriptions eller kommentarer.",
    "steps": [
      {
        "title": "Inspect Target Domain på den Link Confirmation Screen",
        "description": "Når tapping en eksterne URL, tjek den fuld destination domain shown i KuroTube's redirect prompt.",
        "keywords": [
          "Eksterne Link",
          "Advarsel Dialog"
        ]
      },
      {
        "title": "Annuller Hvis den Domain Looks Unfamiliar eller Mimics Officielle Sites",
        "description": "Tryk Vend tilbage til KuroTube hvis den destination uses lookalike spelling eller en mistænksom domain extension.",
        "keywords": [
          "Prevent Malware",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Konto Sikkerhed Aktivitet Logs for den Sidste 30 Dage",
    "summary": "Audit adgangskode skifter, e-mail link opdaterer, og sensitive log-i begivenheder over den past måned.",
    "steps": [
      {
        "title": "Gå til Indstillinger > Konto & Sikkerhed",
        "description": "Åbn Seneste Sikkerhed Aktivitet under den Konto & Sikkerhed fane.",
        "keywords": [
          "Sikkerhed Log",
          "Konto Audit"
        ]
      },
      {
        "title": "Tjek Timestamp, Enhed Skriv, og Action",
        "description": "Bekræft den hver logged sikkerhed begivenhed matches din own actions.",
        "keywords": [
          "Sikkerhed Begivenheder",
          "Log ind Historik"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting en Officielle Copyright Removal Notice (DMCA Takedown)",
    "summary": "Rights holders kan send en formal takedown notice hvis deres originale video fungerer var re-uploaded i fuld uden authorization.",
    "steps": [
      {
        "title": "Prepare Proof af Original Ownership",
        "description": "Record din originale video URL, den infringing gen-upload URL, og supporting copyright documentation.",
        "keywords": [
          "DMCA Takedown",
          "Copyright"
        ]
      },
      {
        "title": "Send den Copyright Infringement Form",
        "description": "Brug Rapporter på den video > Infringes My Rights > Copyright Issue so vores legal team kan gennemgå det.",
        "keywords": [
          "Legal Team",
          "Re-upload"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Skaber Konti Against Hijacking",
    "summary": "Følg denne avanceret sikkerhed checklist for kanaler med large abonnent bases og aktiv KuroTube balances.",
    "steps": [
      {
        "title": "Kræve App-Baseret 2FA Instead af SMS",
        "description": "Authenticator apps er far mere resilient against SIM-swapping attacks end SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator App"
        ]
      },
      {
        "title": "Brug en Separate Dedicated E-mail for Studio Management",
        "description": "Never liste din primære log-i e-mail som din offentlig business inquiry e-mail på Din kanal page.",
        "keywords": [
          "Business E-mail",
          "Skaber Sikkerhed"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Søg Historik Automatisk og Manually",
    "summary": "Fjern past keyword suggestions du typed i den KuroTube søg linje.",
    "steps": [
      {
        "title": "Tryk den Søg Linje til Vis Seneste Queries",
        "description": "Tryk den Søg box ved den top af den skærm og lang-tryk nogen seneste keyword til fjern det individually.",
        "keywords": [
          "Søg Historik",
          "Fjern Keyword"
        ]
      },
      {
        "title": "Ryd Alle Søg Historik i Indstillinger",
        "description": "Gå til Indstillinger > Privatliv & Data og tryk Ryd Søg Historik til wipe den entire log instantly.",
        "keywords": [
          "Ryd Søg",
          "Søg Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Data Encryption og Forbindelse Sikkerhed i KuroTube",
    "summary": "Alle authentication traffic, KuroTube transactions, og understøtter beskeder er krypteret ved hjælp af moderne TLS protocols.",
    "steps": [
      {
        "title": "Krypteret Log ind & Betaling Sessions",
        "description": "Adgangskode credentials er never gemt i plain tekst og alle token exchanges occur over krypteret kanaler.",
        "keywords": [
          "TLS Encryption",
          "Adgangskode Hashing"
        ]
      },
      {
        "title": "Beholde Din App Version Up til Dato",
        "description": "Beholde KuroTube opdateret til modtag den seneste sikkerhed certificate renewals og system patches.",
        "keywords": [
          "Sikkerhed Patch",
          "Seneste Version"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Android App Notifikationer og System Advare Kanaler",
    "summary": "Konfigurer OPSLAG_NOTIFIKATIONER på Android 13+ so du kun modtag den notifikation kanaler den matter til du.",
    "steps": [
      {
        "title": "Åbn Android Notifikation Indstillinger for KuroTube",
        "description": "Åbn Enhed Indstillinger > Apps > KuroTube > Notifikationer.",
        "keywords": [
          "Android Notifikationer",
          "Notifikation Kanaler"
        ]
      },
      {
        "title": "Slå Off Unneeded Kanaler",
        "description": "Skift kanaler such som Abonnement Uploader, Kommentar Svar, eller Sikkerhed Advarsler independently.",
        "keywords": [
          "Notifikation Kategorier",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Technical Sikkerhed Vulnerabilities (Responsible Oplysning)",
    "summary": "Sikkerhed researchers eller brugere who discover en privatliv gap eller sikkerhed bug kan rapporter det responsibly til KuroTeam.",
    "steps": [
      {
        "title": "Document Reproduction Steps Safely",
        "description": "Record technical findings uden tilgå eller altering anden brugere' data eller running aggressive indlæs tester.",
        "keywords": [
          "Bug Bounty",
          "Sikkerhed Vulnerability"
        ]
      },
      {
        "title": "Send Rapporter Under Sikkerhed & Privatliv",
        "description": "Send fuld details via Hjælp Center > Kontakt Us so vores sikkerhed team kan investigate promptly.",
        "keywords": [
          "Sikkerhed Team",
          "Responsible Oplysning"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips for Finding Anime Titles, OSTs, og Skabere Med Specific Nøgleord",
    "summary": "Brug KuroTube’s smart søg linje til finde videoer af song titel, tegn navn, stemme actor, eller skaber kanal.",
    "steps": [
      {
        "title": "Tryk den Magnifying Glass i den Top Header",
        "description": "Indtast en anime titel eller skaber navn i den KuroTube Søg linje og vælg fra instant suggestions.",
        "keywords": [
          "Søg KuroTube",
          "Nøgleord"
        ]
      },
      {
        "title": "Brug Quotes for Exact Phrase Matching",
        "description": "Wrap phrases i dobbelt quotes (e.g., \"Opening 60FPS\") til finde exact ord sequences.",
        "keywords": [
          "Exact Phrase",
          "Søg Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Ved hjælp af Stemme Søg i English og Indonesian",
    "summary": "Finde favorit anime videoer hands-gratis af speaking titles gennem bygget-i Android tale recognition.",
    "prerequisites": "Microphone tilladelse granted og Google tale recognition aktiveret.",
    "steps": [
      {
        "title": "Tryk den Microphone Ikon Beside den Søg Linje",
        "description": "Tryk den microphone ikon til launch KuroTube’s listening indicator.",
        "keywords": [
          "Stemme Søg",
          "Microphone Ikon"
        ]
      },
      {
        "title": "Tal Din Nøgleord Clearly",
        "description": "Say den anime titel eller skaber navn aloud. Live transcription populates søg resultater automatisk.",
        "keywords": [
          "Stemme Transcription",
          "Real-Tidspunkt"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Søg Resultater af Kategori, Duration, og 60FPS Kvalitet",
    "summary": "Narrow søg resultater til fuld-længde videoer, Shorts klip, eller bekræftet 60FPS og 4K uploader.",
    "steps": [
      {
        "title": "Åbn den Filtrer Panel på Søg Resultater",
        "description": "Efter running en søg, tryk Filtrer under den søg linje.",
        "keywords": [
          "Søg Filtre",
          "60FPS"
        ]
      },
      {
        "title": "Anvend Combined Criteria",
        "description": "Vælg upload dato (Denne Uge/Denne Måned), skriv (Video/Kanal/Playliste), og HD/60FPS badges.",
        "keywords": [
          "Upload Dato",
          "Filtrer Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Kanaler Direkte Med @håndtag Søg",
    "summary": "Når du skriver @ efterfulgt af en skabers håndtag, vises deres officielle kanalkort øverst.",
    "steps": [
      {
        "title": "Start Din Søg Med @",
        "description": "Skriv f.eks. @kuroteam eller @skaber_navn i søgefeltet.",
        "keywords": [
          "@håndtag Søg",
          "Officielle Kanal"
        ]
      },
      {
        "title": "Tryk den Kanal Kort ved den Top",
        "description": "Den der matcher kanal kort med abonnent count og Abonner knap vises første.",
        "keywords": [
          "Kanal Kort",
          "Top Resultat"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Indhold af Fællesskab Trending #Hashtags",
    "summary": "Tryk på blå hashtags over titler eller i beskrivelser for ved gennemse kuraterede feeds med matchende animeemner.",
    "steps": [
      {
        "title": "Tryk en Hashtag på Se eller Søg Pages",
        "description": "Tryk tags synes godt om #AnimeMV, #Sakuga, eller #KuroTubeShorts under den video afspiller.",
        "keywords": [
          "#Tag",
          "Hashtag"
        ]
      },
      {
        "title": "Udforsk den Kuraterede Hashtag Page",
        "description": "Den hashtag page showcases den mest populære og newest uploader ved hjælp af den tag.",
        "keywords": [
          "Tag Curation",
          "Trending"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Meeting KuroTube den Interactive Mascot i App Menus",
    "summary": "KuroTube den cute chibi blue octopus er KuroTube’s officielle mascot featuring 12 animeret expressions og sound effects.",
    "steps": [
      {
        "title": "Tryk KuroTube i den Header eller Navigation Drawer",
        "description": "Tryk KuroTube ved den top linje eller inde i den mascot stage i den Navigation Drawer.",
        "keywords": [
          "KuroTube Mascot",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Expressions og Playful Sound Effects",
        "description": "Hver tryk cycles gennem animeret reaktioner synes godt om Happy, Winking, Love, og Excited.",
        "keywords": [
          "KuroTube Animation",
          "Mascot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling KuroTube Mascot Animationer til Gem Battery",
    "summary": "Hvis du prefer en static interface uden mascot bevægelse i menus, slå KuroTube animationer off i one tryk.",
    "steps": [
      {
        "title": "Åbn Indstillinger > Visning & App",
        "description": "Åbn Indstillinger og gå til Visning & App.",
        "keywords": [
          "Mascot Animation",
          "Gem Battery"
        ]
      },
      {
        "title": "Skift Mascot Animationer",
        "description": "Skift Mascot Animationer på eller off når som helst according til din visual preference.",
        "keywords": [
          "Animation Skift",
          "Visning Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Ved hjælp af Forside Kategori Chips til Skift Topics Quickly",
    "summary": "Den kategori linje ved den top af Forside lets du filtrer din feed i Anime MV, Gaming, Musik Covers, eller Vlogs instantly.",
    "steps": [
      {
        "title": "Scroll den Kategori Linje ved den Top af Forside",
        "description": "På Forside, swipe horizontally på tværs af chips synes godt om Alle, Anime MV, Gaming, Musik Covers, og Tutorials.",
        "keywords": [
          "Kategori Chips",
          "Forside Feed"
        ]
      },
      {
        "title": "Tryk Din Desired Kategori",
        "description": "Den video feed opdaterer lige away; tryk Alle til vend tilbage til din blended Forside feed.",
        "keywords": [
          "Forside Filtrer",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Uønskede Videoer Med Ikke Interested",
    "summary": "Fortæl Forside anbefalinger når du dislike en suggested topic so fremtiden suggestions blive sharper.",
    "steps": [
      {
        "title": "Tryk Three Dots på en Forside Video Kort",
        "description": "Åbn den tre-prikkers-menu på nogen video kort du ønsker til fjern fra Forside.",
        "keywords": [
          "Ikke Interested",
          "Forside Feed"
        ]
      },
      {
        "title": "Vælg Ikke Interested og Valgfri Reason",
        "description": "Videoen forsvinder straks, og du kan give feedback som Allerede indstillet eller Ikke min interesse.",
        "keywords": [
          "Recommendation Reason",
          "Tune Feed"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Anbefalinger Fra en Specific Kanal",
    "summary": "Hvis en unfollowed kanal beholder appearing i din suggestions, slå lyd fra dets anbefalinger easily.",
    "steps": [
      {
        "title": "Åbn Three Dots på Nogen Video Fra Den Kanal",
        "description": "Tryk den three-dot ikon på den kort i Forside eller Up Næste.",
        "keywords": [
          "Gøre Ikke Recommend",
          "Slå lyd fra Kanal"
        ]
      },
      {
        "title": "Vælg Don’t Recommend Kanal",
        "description": "Videoer fra den kanal stop appearing i Forside suggestions unless du søg for dem.",
        "keywords": [
          "Clean Feed",
          "Indstillinger"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "How KuroTube Forside Anbefalinger Fungerer og Sådan Nulstil Dem",
    "summary": "Learn what signals shape din Forside feed og how til nulstil din recommendation profil fra scratch.",
    "steps": [
      {
        "title": "Forstå Key Recommendation Signals",
        "description": "Suggestions afspejle se historik, abonneret kanaler, se færdiggørelse rate, og likede videoer.",
        "keywords": [
          "Forside Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Nulstil Anbefalinger af Clearing Historik",
        "description": "Åbn Indstillinger > Privatliv & Data og ryd Se & Søg Historik til start fresh.",
        "keywords": [
          "Nulstil Algorithm",
          "Opdater Feed"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Aktivering og Customizing den OLED Mørk Tema (#00040C)",
    "summary": "KuroTube funktioner en deep OLED mørk tema med cyan accents (#2596be) for comfortable night visnings og AMOLED power savings.",
    "steps": [
      {
        "title": "Åbn Tema i Visning Indstillinger",
        "description": "Gå til Indstillinger > Visning & App > App Tema.",
        "keywords": [
          "OLED Mørk Tema",
          "AMOLED"
        ]
      },
      {
        "title": "Vælg Mørk, Lys, eller Følg System",
        "description": "Vælg Mørk Tilstand for ultra-deep #00040C OLED contrast på compatible screens.",
        "keywords": [
          "Mørk Tilstand",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Ved hjælp af KuroTube Med Android TalkBack Screen Reader",
    "summary": "Alle navigation elementer, action icons, og video cards inkluder descriptive labels for Android skærm-reader brugere.",
    "steps": [
      {
        "title": "Aktiver TalkBack i Android Accessibility Indstillinger",
        "description": "Slå på Android’s skærm reader i din enhed system accessibility indstillinger.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Swipe Left eller Lige til Navigate Interactive Kontroller",
        "description": "TalkBack announces video titles, durations, kanal names, og afspiller kontrol functions.",
        "keywords": [
          "Screen Reader",
          "Spoken Navigation"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting System & I-App Font Scale for Easier Reading",
    "summary": "KuroTube respects system font scaling og tilbyder dedicated tekstning sizing for effortless readability.",
    "steps": [
      {
        "title": "Juster Font Størrelse i Enhed Visning Indstillinger",
        "description": "Åbn Android Indstillinger > Visning > Font Størrelse & Style til scale UI tekst.",
        "keywords": [
          "Font Scale",
          "Readability"
        ]
      },
      {
        "title": "Scale Afspiller Tekstning Independently",
        "description": "Inde i den afspiller, tryk Tandhjul > Undertekster > Font Størrelse til ændre størrelse tekstning separately.",
        "keywords": [
          "Undertekst Størrelse",
          "Large Tekst"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Afspiller Dække Songs & Anime OSTs Med Musik Tilstand",
    "summary": "Musik & Dække videoer bærer en note badge og understøtter continuous playliste og baggrund listening.",
    "steps": [
      {
        "title": "Vælg Musik / Dække & Remix på Forside",
        "description": "Tryk den Dække & Remix chip ved den top af Forside eller søg for din favorit anisong.",
        "keywords": [
          "Musik Tilstand",
          "Dække & Remix"
        ]
      },
      {
        "title": "Aktiver Background Afspil eller Gentag",
        "description": "Sæt i kø musik videoer sequentially eller slå på baggrund lyd til lyt mens ved hjælp af anden apps.",
        "keywords": [
          "Anisong",
          "Musik Playliste"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Ny Anime Releases via Fremhævede & Trending",
    "summary": "Beholde up med fresh sakuga klipper, ugentlige top-AMV'er, og trending diskussioner på tværs af den fællesskab.",
    "steps": [
      {
        "title": "Tjek Fremhævede Videoer ved den Top af Forside",
        "description": "Åbn Forside for ved gennemse fremhævede videoer, der er kurateret efter visuel kvalitet og stigende engagement.",
        "keywords": [
          "Fremhævede Videoer",
          "Trending Anime"
        ]
      },
      {
        "title": "Udforsk Kategori Trends",
        "description": "Brug kategori chips til tjek trending vælger på tværs af Musik, Gaming, og Anime MV.",
        "keywords": [
          "Trending Charts",
          "Udforsk"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Ved hjælp af Adaptive Navigation Layouts på Tablets og Foldables",
    "summary": "På wide screens, tablets, og foldables, KuroTube automatisk adapts bund navigation i en side Navigation Rail.",
    "steps": [
      {
        "title": "Rotate Tablet eller Unfold Din Foldable Enhed",
        "description": "Når først skærm width crosses den tablet breakpoint, primære navigation flytter nemt til den left edge.",
        "keywords": [
          "Tablet Layout",
          "Foldable"
        ]
      },
      {
        "title": "Collapse eller Expand den Sidebar til Fit",
        "description": "Tryk den øverst til venstre menu ikon til expand sidebar labels eller compact dem til icons.",
        "keywords": [
          "Compact Sidebar",
          "Large Screen"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Indhold Sprog og Regional Recommendation Indstillinger",
    "summary": "Juster din indhold region når du ønsker trending feeds tailored til Indonesia, Japan, eller Global skabere.",
    "steps": [
      {
        "title": "Åbn Indstillinger > Visning & App",
        "description": "Scroll til Placering & Indhold Sprog inde i Visning & App indstillinger.",
        "keywords": [
          "Indhold Region",
          "Japanese Skabere"
        ]
      },
      {
        "title": "Vælg Din Preferred Trending Region",
        "description": "Vælg Indonesia, Japan, eller Global so din Forside feed reflects din chosen region.",
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Ved hjælp af Fast Søg Suggestions og Populære Nøgleord",
    "summary": "Som du skriv just en ord eller two, autocomplete suggests der matcher anime series og trending topics.",
    "steps": [
      {
        "title": "Start Indtastning i den KuroTube Søg Linje",
        "description": "Skriv den første few bogstaver af en anime titel før hitting Søg.",
        "keywords": [
          "Søg Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": "Tryk en Suggestion eller Brug den Refine Arrow",
        "description": "Tryk nogen suggestion til søg lige away, eller tryk den pil ikon til forfin det further.",
        "keywords": [
          "Refine Query",
          "Fast Søg"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Søg Suggestions Baseret på Past Historik",
    "summary": "Beholde din søg linje clean på delt screens af pausing past keyword historik storage.",
    "steps": [
      {
        "title": "Gå til Indstillinger > Privatliv & Data",
        "description": "Åbn Privatliv & Data og rul til Søg Historik indstillinger.",
        "keywords": [
          "Pause Søg Historik",
          "Clean Søg Linje"
        ]
      },
      {
        "title": "Aktiver Pause Søg Historik",
        "description": "Slå på Pause Søg Historik so fremtiden queries er ikke gemt som suggestions.",
        "keywords": [
          "Søg Privatliv",
          "Pause"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Aktivering Distraction-Gratis Focus Tilstand på den Se Page",
    "summary": "Skjul side anbefalinger og kommentarer midlertidigt mens immersing dig selv i dramatic episoder.",
    "steps": [
      {
        "title": "Vælg Theater Tilstand eller Fullscreen i den Afspiller",
        "description": "Tryk Theater Tilstand til spotlight den wide video viewport.",
        "keywords": [
          "Focus Tilstand",
          "Distraction-Gratis"
        ]
      },
      {
        "title": "Skift Off Danmaku Midlertidigt Hvis Needed",
        "description": "Tryk den Danmaku skift til ryd floating tekst under key emotional scenes.",
        "keywords": [
          "Skjul Danmaku",
          "Cinematic Tilstand"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Bekræftet Badges og Musik Labels på Video Cards",
    "summary": "Learn what bekræftet checkmarks, musik-note badges, og 60FPS/Live tags mean på tværs af video cards.",
    "steps": [
      {
        "title": "Identify Blue Checkmarks og Musik Note Badges",
        "description": "EN blue checkmark marks en officielle bekræftet kanal, mens en musik note marks officielle artist releases.",
        "keywords": [
          "Bekræftet Badge",
          "Musik Label"
        ]
      },
      {
        "title": "Tjek Opløsning og Duration Badges på Thumbnails",
        "description": "Den bund-lige thumbnail hjørne viser total duration, eller red Live når streaming live.",
        "keywords": [
          "Live Badge",
          "Video Duration"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Ved hjælp af Long-Tryk Quick Actions på Video Cards",
    "summary": "Gem til Se Senere eller kopier links faster af pressing og holding nogen video kort på Forside.",
    "steps": [
      {
        "title": "Tryk og Hold Nogen Video Kort for 1 Sekund",
        "description": "På Forside eller søg feeds, tryk og hold den titel eller thumbnail.",
        "keywords": [
          "Long Tryk",
          "Context Menu"
        ]
      },
      {
        "title": "Vælg en Quick Action Fra den Menu",
        "description": "Vælg Gem til Se Senere, Tilføj til Sæt i kø, Gem til Playliste, eller Del.",
        "keywords": [
          "Quick Actions",
          "Sæt i kø"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Inappropriate Søg Resultater eller Autocomplete Predictions",
    "summary": "Hjælp beholde søg clean af reporting misleading eller politik-overtræder autocomplete predictions.",
    "steps": [
      {
        "title": "Long-Tryk den Problematic Søg Suggestion",
        "description": "Inde i autocomplete suggestions, tryk og hold den inappropriate prediction row.",
        "keywords": [
          "Rapporter Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Vælg Rapporter Søg Prediction",
        "description": "Vælg en rapporter reason og send so vores søg kvalitet team kan gennemgå og filtrer det.",
        "keywords": [
          "Søg Kvalitet",
          "Filtrer Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Video Buffering, Stuttering, eller Slow Afspilning",
    "summary": "Stuttering eller buffering er usually caused af fluctuating netværk bandwidth, accumulated app cache, eller en video opløsning den exceeds din forbindelse hastighed.",
    "notes": "Hvis buffering persists på tværs af alle videoer, tjek whether din enhed Battery Saver tilstand er throttling GPU performance.",
    "steps": [
      {
        "title": "Tjek Netværk Signal Stability",
        "description": "Sørg for din Wi-Fi eller 4G/5G signal er steady. Du kan test af opening en anden page til bekræft aktiv data availability.",
        "keywords": [
          "Netværk Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Midlertidigt Lower Video Opløsning",
        "description": "Tryk den Tandhjul ikon på den afspiller og trin down opløsning fra 1080p 60FPS til 720p eller 480p til lighten data indlæser.",
        "keywords": [
          "Tandhjul Ikon",
          "720p Opløsning",
          "480p Opløsning"
        ]
      },
      {
        "title": "Genindlæs Afspiller Session",
        "description": "Trække down på den skærm til opdater den page, eller luk den afspiller og reopen den video.",
        "keywords": [
          "Opdater Page",
          "Genindlæs"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Retter Missing Sound eller Out-af-Synkroniser Lyd og Video",
    "summary": "Silent afspilning eller lyd lagging en few sekunder behind tegn lip-synkroniser kan vær resolved med en few quick lyd calibration steps.",
    "notes": "KuroTube's opening sequence uses høj-definition stereo lyd direkte integrated med din enhed lyd hardware.",
    "steps": [
      {
        "title": "Tjek Physical Media Lydstyrke Niveau",
        "description": "Tryk din phone's physical Lydstyrke Up knap. Sørg for den medieskyder er over 50% og ikke lydløs eller dæmpet af Gøre Ikke Disturb.",
        "keywords": [
          "Lydstyrke Up",
          "Media Slider",
          "Silent Tilstand"
        ]
      },
      {
        "title": "Tjek Bluetooth Lyd Enhed Forbindelse",
        "description": "Hvis ved hjælp af wireless earbuds eller speakers, lav sure en lav-latency codec (AAC/aptX) er aktiveret til minimize Bluetooth lyd lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Low Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync den Video Afspiller",
        "description": "Spol tilbage 5 sekunder af dobbelt-tapping den left side af den skærm til re-align den lyd og video decoders.",
        "keywords": [
          "Spol tilbage 5 Sekunder",
          "Lyd Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "Sådan Ryd App Cache og Opdater Din KuroTube Version",
    "summary": "Periodically clearing midlertidig cache filer beholder KuroTube lightweight, snappy, og gratis af interface glitches.",
    "notes": "Clearing cache never sletter Din konto eller Se Senere sætte i kø.",
    "steps": [
      {
        "title": "Åbn KuroTube Indstillinger",
        "description": "Åbn Indstillinger fra den application navigation sidebar.",
        "keywords": [
          "Indstillinger",
          "App Cache"
        ]
      },
      {
        "title": "Vælg Ryd Cache Mulighed",
        "description": "Scroll til Storage & Data og tryk Ryd App Cache. Midlertidig filer og thumbnails er fjernet uden deleting din offline downloader.",
        "keywords": [
          "Ryd Cache",
          "Storage & Data",
          "Midlertidig Filer"
        ]
      },
      {
        "title": "Tjek for Seneste Version Opdaterer",
        "description": "Under Om KuroTube, tryk Tjek for Opdaterer til bekræft du er running den seneste bug fixes og 60FPS stability improvements.",
        "keywords": [
          "Om KuroTube",
          "Tjek Opdaterer",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Retter Black Video Screen Mens Lyd Beholder Afspiller",
    "summary": "EN black billede med arbejde lyd er typically caused af en hardware video decoder initialization hiccup eller en PiP vindue transition.",
    "steps": [
      {
        "title": "Skift Opløsning One Trin til Nulstil Decoder",
        "description": "Tryk Tandhjul Ikon > Video Kvalitet, vælg en forskellig opløsning (e.g., 1080p til 720p), derefter skift tilbage.",
        "keywords": [
          "Black Screen",
          "Decoder Nulstil"
        ]
      },
      {
        "title": "Opdater Android System WebView og Restart App",
        "description": "Sørg for Android System WebView er up til dato, derefter swipe KuroTube lukket fra Seneste Apps og relaunch.",
        "keywords": [
          "System WebView",
          "Restart App"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Håndtering Unexpected App Crashes (Force Luk)",
    "summary": "Prevent sudden crashes af freeing up baggrund RAM og clearing corrupted WebView cache filer.",
    "steps": [
      {
        "title": "Luk Heavy Background Apps",
        "description": "Forlad adequate gratis RAM og ved least 1 GB af gratis internal storage før afspiller 4K 60FPS streams.",
        "keywords": [
          "Force Luk",
          "Enhed RAM"
        ]
      },
      {
        "title": "Ryd App Cache i Android Indstillinger",
        "description": "Gå til Enhed Indstillinger > Apps > KuroTube > Storage > Ryd Cache (avoid Ryd Data hvis du har offline downloader).",
        "keywords": [
          "Android Ryd Cache",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Retter Fullscreen Ikke Rotating Automatisk til Landscape",
    "summary": "Hvis pressing fullscreen eller tilting din telefon mislykkes til skift orientation, tjek din Android system rotation lock.",
    "steps": [
      {
        "title": "Tjek Auto-Rotate Skift i Android Quick Indstillinger",
        "description": "Swipe down din status linje og bekræft den Auto-Rotate er turned på.",
        "keywords": [
          "Auto-Rotate",
          "Fullscreen"
        ]
      },
      {
        "title": "Tryk den Fullscreen Frame Ikon Manually",
        "description": "Tryk den hjørne-brackets fullscreen ikon i den bund-lige afspiller hjørne til force landscape uden relying på den gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Syncing Physical Telefon Lydstyrke Knapper med KuroTube Afspiller Slider",
    "summary": "KuroTube integrates hardware AudioManager begivenheder so pressing din phone's side lydstyrke keys bliver i synkroniser med den i-afspiller lydstyrke linje.",
    "steps": [
      {
        "title": "Sørg for Lydstyrke Keys Kontrol Media Stream",
        "description": "Inde i den KuroTube afspiller, Lydstyrke Up/Down keys automatisk kontrol den Android media lyd stream.",
        "keywords": [
          "Physical Lydstyrke",
          "Media Stream"
        ]
      },
      {
        "title": "Tjek Gøre Ikke Disturb eller Safe Lydstyrke Limits",
        "description": "Hvis lydstyrke stopper increasing past 70%, tjek for Android's Safe Headphone Lydstyrke Grænse advarsel prompt.",
        "keywords": [
          "Lydstyrke Grænse",
          "Synkroniser"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Håndtering Stalled eller Slow App Opening Intro Animation",
    "summary": "Den KuroTubepeningH/KuroTubepeningV launch intro adapts automatisk til skærm orientation med en 7.5-sekund sikkerhed timeout.",
    "steps": [
      {
        "title": "Vent for Automatic Transition til Forside",
        "description": "Hvis CPU indlæs er høj ved startup, den app automatisk springer over past den intro efter en few sekunder i Forside.",
        "keywords": [
          "App Intro",
          "Forside Transition"
        ]
      },
      {
        "title": "Beholde Enhed Orientation Steady for den Første 3 Sekunder",
        "description": "Undgå ved rotere din enhed gentagne gange under den åbningsanimation so den native afspiller gør ikke genindlæs den aktiv.",
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Video Uploader Stuck ved en Certain Percentage",
    "summary": "Genoptag large video uploader interrupted af netværk skifter eller enhed søvn tilstand.",
    "steps": [
      {
        "title": "Midlertidigt Beholde Screen På / Unrestrict Battery Mens Uploader",
        "description": "Beholde den skærm aktiv eller exempt KuroTube fra baggrund battery throttling når uploader filer over 1 GB.",
        "keywords": [
          "Upload Stuck",
          "Battery"
        ]
      },
      {
        "title": "Genoptag fra Skaber Studio Drafts",
        "description": "Re-vælg den samme video fil i Studio; uploader automatisk genoptag fra den sidste fuldført chunk når supported.",
        "keywords": [
          "Genoptag Upload",
          "Studio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Retter Thumbnails og Kanal Avatars Failing til Indlæs på Forside",
    "summary": "Fix gray placeholder boxes eller broken billede icons af checking DNS filtre og refreshing den billede cache.",
    "steps": [
      {
        "title": "Tjek Whether Privat DNS eller Ad-Blockers Bloker Assets",
        "description": "Aggressive DNS regler kan bloker eksterne billede CDNs. Prøv midlertidigt switching off brugerdefineret Privat DNS.",
        "keywords": [
          "Missing Thumbnails",
          "Privat DNS"
        ]
      },
      {
        "title": "Trække Down Forside Screen til Genindlæs",
        "description": "Trække til opdater eller ryd billede cache under Indstillinger > Storage & Data.",
        "keywords": [
          "Trække til Opdater",
          "Billede Cache"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Battery Drain Mens Watching 60FPS Anime",
    "summary": "60FPS og 4K decoding demand higher GPU throughput; følg disse tips til bevare batteri under lang visnings sessions.",
    "steps": [
      {
        "title": "Brug 720p eller Standard 1080p Under 25% Battery",
        "description": "Stepping down fra 4K til 1080p eller 720p klipper hardware video decoding power usage substantially.",
        "keywords": [
          "Gem Battery",
          "60FPS"
        ]
      },
      {
        "title": "Brug OLED Mørk Tema og Moderate Brightness",
        "description": "Den #00040C mørk tema slår off black OLED pixels og beholder din telefon running cooler.",
        "keywords": [
          "OLED Visning",
          "Enhed Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Telefon Overheating Under Live Streams eller 4K Afspilning",
    "summary": "Prevent thermal throttling og frame drops caused af enhed heat buildup under extended visnings sessions.",
    "steps": [
      {
        "title": "Fjern Thick Cases og Undgå Fast Charging Mens Watching",
        "description": "Fast charging simultaneously med 60FPS streaming dramatically increases battery heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Slå Off Ambient Tilstand og Trin Down til 720p60",
        "description": "Giv din telefon en 5-minut cooldown eller reduce GPU workload af disabling extra visual shaders.",
        "keywords": [
          "Reducér GPU Indlæs",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Retter Bluetooth Lyd Forsinkelse på TWS Earbuds og Headphones",
    "summary": "Hvis lyd lags en fraction af en sekund behind video på wireless headphones, aktiver lav-latency tilstand på din lyd gear.",
    "steps": [
      {
        "title": "Slå På Game / Low Latency Tilstand i Din Earbuds App",
        "description": "Mest moderne TWS earbuds inkluder en Game Tilstand den drops Bluetooth latency fra ~250ms til under 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Game Tilstand"
        ]
      },
      {
        "title": "Skift Lyd Codec i Android Indstillinger Hvis Needed",
        "description": "Brug AAC eller aptX Adaptive codecs hvor supported og reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Visning Fit for Notches, Punch-Holes & Edge-til-Edge Screens",
    "summary": "KuroTube fully understøtter Android Edge-til-Edge insets so status bars og navigation gestures never obscure interactive kontroller.",
    "steps": [
      {
        "title": "Brug Native 16:9 Fit Hvis en Kamera Cutout Covers Undertekster",
        "description": "Pinch inward under fullscreen afspilning til vend tilbage den video inde i safe margins away fra den front kamera cutout.",
        "keywords": [
          "Kamera Cutout",
          "Edge-til-Edge"
        ]
      },
      {
        "title": "Tjek Android Fullscreen App Cutout Indstilling",
        "description": "Under Android Indstillinger > Visning > Kamera Cutout / Fullscreen Apps, sørg for KuroTube er indstil til Auto.",
        "keywords": [
          "Punch-Hole",
          "Status Linje"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Ved hjælp af KuroTube i Split-Screen og Multi-Vindue Tilstand",
    "summary": "Se anime i den top half af din skærm mens taking notes eller replying til beskeder i den bund half på Android.",
    "steps": [
      {
        "title": "Åbn Seneste Apps og Tryk den KuroTube App Ikon",
        "description": "Tryk den KuroTube ikon over dets preview kort i den Android Seneste Apps switcher.",
        "keywords": [
          "Split Screen",
          "Multi-Vindue"
        ]
      },
      {
        "title": "Vælg Split Screen og Vælg en Sekund App",
        "description": "KuroTube's responsive UI automatisk adapts til narrow container dimensions.",
        "keywords": [
          "Responsive Layout",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Retter Virtuelle Keyboard Covering Kommentar eller Danmaku Input Fields",
    "summary": "Hvis den på-skærm keyboard obscures den kommentar input box mens indtastning, juster rul fokus eller skift orientation midlertidigt.",
    "steps": [
      {
        "title": "Scroll den Kommentar Drawer Up Slightly Før Indtastning",
        "description": "Tryk den kommentar box so den viewport scrolls den input nemt over den soft keyboard.",
        "keywords": [
          "Soft Keyboard",
          "Kommentar Box"
        ]
      },
      {
        "title": "Brug Portrait Tilstand for Long Kommentarer",
        "description": "Hold den telefon vertically når skriver longer svar for maksimal reading space over den keyboard.",
        "keywords": [
          "Portrait Tilstand",
          "Indtastning"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Afspiller Fejl Beskeder eller Unsupported Format Advarsler",
    "summary": "Resolve afspilning errors caused af expired media stream tokens eller sudden forbindelse drops.",
    "steps": [
      {
        "title": "Tryk Prøv igen på den Afspiller Fejl Overlay",
        "description": "Tryk Genindlæs i den center af den afspiller til anmodning en fresh, gyldig stream URL.",
        "keywords": [
          "Afspiller Fejl",
          "Genindlæs"
        ]
      },
      {
        "title": "Tjek Din Android System Dato & Tidspunkt",
        "description": "En out-af-synkroniser enhed clock kan forårsage HTTPS streaming certificate tjekker til mislykkes.",
        "keywords": [
          "Automatic Tidspunkt",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Retter Delayed Push Notifikationer for Ny Uploader",
    "summary": "Sørg for Android battery optimization er ikke putting KuroTube's baggrund notifikation listener til søvn.",
    "steps": [
      {
        "title": "Indstil KuroTube Battery Usage til Unrestricted",
        "description": "Åbn Enhed Indstillinger > Apps > KuroTube > Battery og vælg Unrestricted.",
        "keywords": [
          "Delayed Notifikationer",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Tillad Background Data Usage",
        "description": "Bekræft system Data Saver er ikke blocking baggrund netværk data for KuroTube.",
        "keywords": [
          "Background Data",
          "Push Notifikation"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, og Privat DNS Compatibility Mens Streaming",
    "summary": "Distant VPN tunnels kan bottleneck 60FPS streaming throughput eller trigger extra sikkerhed challenges.",
    "steps": [
      {
        "title": "Pause VPN Midlertidigt Under Heavy Buffering",
        "description": "Forbind direkte gennem din local ISP til nå den nearest lav-latency CDN edge server.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Brug Split Tunneling Hvis VPN Er påkrævet",
        "description": "Bypass KuroTube i din VPN app's Split Tunneling liste so video streams køre ved fuld hastighed.",
        "keywords": [
          "Split Tunneling",
          "Full Hastighed"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Retter Visual Glitches eller UI Stutter på Older GPUs",
    "summary": "Optimize scrolling og animation smoothness på budget eller older Android hardware.",
    "steps": [
      {
        "title": "Slå Off Mascot Animationer og Reducér Bevægelse",
        "description": "Åbn Indstillinger > Udseende & App og deaktiver KuroTube Mascot Animationer / Reducér Bevægelse til ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Opdater Android System WebView fra Afspil Store",
        "description": "Updating WebView installerer den seneste Chromium hardware acceleration fixes.",
        "keywords": [
          "Opdater WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering den App Hvis en Blank Screen Vises på Navigation",
    "summary": "Brug den bygget-i Genindlæs knap eller Fejl Boundary gendannelse når som helst en page module mislykkes til indlæs.",
    "steps": [
      {
        "title": "Tryk Genindlæs på den Gendannelse Overlay",
        "description": "Hver vis er protected af en ErrorBoundary offering Prøv igen og Tilbage til Forside gendannelse actions.",
        "keywords": [
          "Blank Screen",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Luk App fra Seneste Apps og Relaunch",
        "description": "Closing og reopening spawns en fresh WebView renderer proces.",
        "keywords": [
          "Fresh Renderer",
          "Seneste Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Minimal Android OS Requirements og Enhed Specifications",
    "summary": "Tjek den din telefon eller tablet meets baseline requirements for smooth 60FPS afspilning, Stemme Søg, og KuroTubeShorts.",
    "steps": [
      {
        "title": "Bekræft Minimal Android Version (Android 7.0 / API 24)",
        "description": "KuroTube understøtter Android 7.0 Nougat og newer, med peak performance på Android 10 gennem Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Sørg for Adequate RAM og Gratis Storage",
        "description": "Ved least 3 GB af RAM og 500 MB af gratis storage er anbefalede for caching og offline downloader.",
        "keywords": [
          "3 GB RAM",
          "Minimal Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Screenshot Attachment Uploader i Hjælp Center",
    "summary": "Hvis en screenshot mislykkes til attach på den Kontakt Us form, bekræft den billede format og den 5 MB fil størrelse grænse.",
    "steps": [
      {
        "title": "Brug PNG, JPG, eller WebP Billede Formats",
        "description": "Undgå selecting RAW kamera filer eller PDFs i den Hjælp Center screenshot picker.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Grænse"
        ]
      },
      {
        "title": "Resize eller Crop Billeder Larger Than 5 MB",
        "description": "Standard telefon screenshots er typically 300 KB–2 MB; crop til den relevant area hvis oversized.",
        "keywords": [
          "Compress Billede",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Ved hjælp af den Android Tilbage Knap til Dismiss Modals og Drawers",
    "summary": "Pressing den Android Tilbage knap eller edge gesture nemt exits fullscreen tilstand, lukker åbn drawers, eller navigates tilbage til Forside.",
    "steps": [
      {
        "title": "Tryk Tilbage Når først til Exit Fullscreen Video",
        "description": "Mens ser i landscape fullscreen, en tilbage gesture exits smoothly tilbage til den standard se page.",
        "keywords": [
          "Tilbage Knap",
          "Gesture Navigation"
        ]
      },
      {
        "title": "Tryk Tilbage til Vend tilbage til den Forrige Page",
        "description": "I-app HashRouter navigation historik integrates seamlessly med Android's system Tilbage håndtering.",
        "keywords": [
          "HashRouter",
          "Tilbage Navigation"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Fuldført Diagnostic Info Når Contacting Understøtter",
    "summary": "Hjælp KuroTeam engineers resolve bugs faster af including din app version, enhed model, og reproduction steps.",
    "steps": [
      {
        "title": "Tjek App Version i Indstillinger > Om",
        "description": "Note den KuroTube bygge number (e.g., v1.1.8+Stable.202611292200) og din Android telefon model.",
        "keywords": [
          "Diagnostic Info",
          "App Version"
        ]
      },
      {
        "title": "Send Details i den Kontakt Us Form",
        "description": "Describe den steps leading up til den fejl, den exact fejl tekst shown, og attach en screenshot hvis tilgængelig.",
        "keywords": [
          "Kontakt Us",
          "Bug Rapporter"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": 'Gendannelse af beskadiget lokal lagringsdatabase (IndexedDB)',
    "summary": "Hvis lokal sehistorik eller gæstesessionsdata ikke kan gemmes på grund af lagringskorruption, skal du sikkert geninitialisere den lokale database.",
    "steps": [
      {
        "title": "Synkroniser eller Note Important Elementer Første",
        "description": "Hvis signed i til en konto, din synced data forbliver preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Local Nulstil"
        ]
      },
      {
        "title": "Køre Cache & Local Session Cleanup i Indstillinger",
        "description": "Gå til Indstillinger > Storage & Data, vælg Nulstil Local Cache, og relaunch den app.",
        "keywords": [
          "Nulstil Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Sådan Kom i gang og Navigate den KuroTube Forside Page",
    "summary": "EN quick guide til ved hjælp af den navigation linje, instant søg, og den Shorts, Abonnementer, og Bibliotek faner.",
    "steps": [
      {
        "title": "Vælg en Indhold Zone på Forside",
        "description": "Brug kategori faner such som Anime, Donghua, Musik, eller Gaming ved den top af Forside til filtrer den feed i real tidspunkt.",
        "keywords": [
          "forside",
          "navigation",
          "getting startet",
          "zones"
        ]
      },
      {
        "title": "Brug den \"?\" Keyboard Shortcut",
        "description": "Tryk den question marker (?) key ved nogen tidspunkt til Se alle afspiller og navigation shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTube som en Forside Screen App (PWA)",
    "summary": "Installer KuroTube til din Android eller computer forside skærm for en fullscreen experience og offline downloader adgang.",
    "steps": [
      {
        "title": "Gå til Indstillinger -> Hjælp & Politik -> Om KuroTube",
        "description": "Tryk den Installer KuroTube App knap eller brug den Installer ikon i din browser adresse linje.",
        "keywords": [
          "pwa",
          "installer",
          "app",
          "offline"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Kanal Abonnementer og Seneste Feed Filtre",
    "summary": "Organize din favorit kanaler, sorter den seneste uploader, og importer/eksporter OPML abonnement lists.",
    "steps": [
      {
        "title": "Åbn den Abonnementer Menu",
        "description": "Tryk den Abonnementer ikon i navigation til vis den newest releases exclusively fra kanaler du følg.",
        "keywords": [
          "abonnementer",
          "abonner",
          "feed"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Gå til Indstillinger -> Avanceret -> Storage & Data til eksporter eller importer OPML abonnement lists.",
        "keywords": [
          "opml",
          "eksporter",
          "importer",
          "rss"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "Subscribing til Offentlig Kanal RSS 2.0 og Atom 1.0 Feeds",
    "summary": "Hver skaber kanal tilbyder en officielle RSS/Atom feed link den automatisk excludes privat og Vault videoer.",
    "steps": [
      {
        "title": "Kopier den RSS Link fra den Kanal Profil",
        "description": "Åbn en skaber kanal page og vælg den RSS / Atom Feed mulighed til kopier det i en eksterne feed reader.",
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Reading Se Tidspunkt Statistics Charts (Daily, Weekly, Monthly)",
    "summary": "Spor total minutter indstil, daily averages, og kategori breakdowns via Indstillinger -> Tidspunkt Management.",
    "steps": [
      {
        "title": "Vælg Dag, Uge, eller Måned Range",
        "description": "Gå til Indstillinger -> 2) Tidspunkt Management og tryk Dag, Uge, eller Måned på den Statistics Chart kort.",
        "keywords": [
          "se tidspunkt",
          "statistics",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Aktivering Bedtime Påmindelser, Pause Advarsler, og Daily Shorts Limits",
    "summary": "Indstil en bedtime påmindelse tidsplan (HH:MM), periodic pause påmindelser, og en daily Shorts feed grænse med låse op FASTGØR.",
    "steps": [
      {
        "title": "Konfigurer Bedtime Timer og Pause Interval",
        "description": "Skift på Bedtime Påmindelse og vælg start/slut times. Hvis den Shorts grænse er reached, låse op det med din Forældre Kontrol FASTGØR når aktiveret.",
        "keywords": [
          "bedtime",
          "pause",
          "shorts grænse",
          "fastgør"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Differences Mellem Enhed Master Skift, Gøre Ikke Disturb (DND), og Konto Sikkerhed",
    "summary": "Den Master Skift manages enhed OS notifikation tilladelse, mens Konto Sikkerhed Advarsler forbliver aktiv even når DND er på.",
    "steps": [
      {
        "title": "Åbn Indstillinger -> 3) Notifikationer",
        "description": "Tryk den top row til administrer OS tilladelser. Brug DND til silence regular notifikationer uden blocking critical konto sikkerhed advarsler.",
        "keywords": [
          "notifikationer",
          "dnd",
          "sikkerhed",
          "tilladelser"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configuring Scheduled Digests og Quiet Timer",
    "summary": "Saml daily eller weekly kanal advarsler i one smart oversigt og aktiver automatisk Quiet Timer.",
    "steps": [
      {
        "title": "Aktiver Scheduled Digest & Kanal Regler",
        "description": "Gå til Indstillinger -> Notifikationer -> Scheduled Digest eller konfigurer Quiet Timer i Avanceret Indstillinger -> Notifikationer.",
        "keywords": [
          "oversigt",
          "summary",
          "quiet timer"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Who Kan Kommentar, Svar, og Send Direkte Beskeder",
    "summary": "Begrænse interactions til Everyone eller Efterfulgt Brugere Kun independently gennem Besked Indstillinger.",
    "steps": [
      {
        "title": "Åbn den Anti-Chikane Kontroller Submenu",
        "description": "Gå til Indstillinger -> 4) Besked Indstillinger -> Anti-Chikane Advarsler og konfigurer hver interaction grupper independently.",
        "keywords": [
          "anti-chikane",
          "kommentarer",
          "dm",
          "bloker"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Managing Blokeret Nøgleord og Konto Blocklists",
    "summary": "Filtrer spam phrases automatisk, tilføj brugerdefineret blokeret ord, eller søg og fjern blokering konti fra din blokliste.",
    "steps": [
      {
        "title": "Administrer Nøgleord & Blokliste",
        "description": "I Besked Indstillinger, åbn Administrer Standard Blokliste Nøgleord til rediger filtre eller Blokliste Management til fjern blokering konti.",
        "keywords": [
          "nøgleord",
          "spam",
          "blokliste"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Aktivering Accessibility Afspiller, AAA Høj kontrast, og AMOLED Tilstand",
    "summary": "Tilpas Høj kontrast themes, font scaling up til 150%, 56px touch targets, og reduced bevægelse.",
    "steps": [
      {
        "title": "Aktiver Accessibility Afspiller & Tema Studio",
        "description": "Gå til Indstillinger -> 11) Accessibility eller Avanceret Indstillinger -> Visning & Tema til tilpas contrast, font scale, og bevægelse tilstand.",
        "keywords": [
          "accessibility",
          "høj contrast",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Ved hjælp af Lyd Beskrivelse (AD), SDH Tekstning, og Log Sprog Overlays",
    "summary": "Den afspiller understøtter baggrund lyd ducking når AD er aktiv, tekstning scaling, og en log sprog overlay vindue.",
    "steps": [
      {
        "title": "Konfigurer Accessibility Spor Indstillinger",
        "description": "Gå til Indstillinger -> Avanceret -> Undertekster & Accessibility Sporer til prioritize SDH, Lyd Beskrivelse, og tekstning font størrelse.",
        "keywords": [
          "lyd beskrivelse",
          "sdh",
          "log sprog",
          "undertekster"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Video Frames, Video Gentager, og Billede Watermarks",
    "summary": "Capture PNG/WebP frames eller up til 5-sekund video gentager med valgfri watermarks og quick del understøtter.",
    "steps": [
      {
        "title": "Konfigurer Watermarks & Quick Del",
        "description": "I Indstillinger -> 5) Anden Indstillinger, vælg din Billede Vandmærke position (Off, Center, Bottom Lige) før capturing frames i den afspiller.",
        "keywords": [
          "vandmærke",
          "capture",
          "screenshot",
          "clip"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Adding Timestamp Notes, X-Ray Cards, og Tidspunkt Capsules",
    "summary": "Bogmærk vigtige videomomenter med personlige noter, gennemse figurtrivia via X-Ray, eller planlæg en tidskapsel.",
    "steps": [
      {
        "title": "Åbn den Notes eller X-Ray Fane på den Se Page",
        "description": "Mens ser en video, brug den X-Ray & Notes panel til gem tidsstempler eller inspect episode trivia.",
        "keywords": [
          "xray",
          "notes",
          "timestamp",
          "kapsel"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Learning Japanese & Anime Vilkår med Study Tilstand",
    "summary": "Visning dual bilingual undertekster, gentag segments med EN-B looping, og gem ny vocabulary til din study deck.",
    "steps": [
      {
        "title": "Åbn den Study Tilstand Page (/study)",
        "description": "Vælg en subtitled video og aktiver dual undertekst visning og sentence looping.",
        "keywords": [
          "study",
          "learning",
          "dual undertekster",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Tracking Series Release Tidsplaner og Joining Cirkel Communities",
    "summary": "Vis den weekly episode release kalender og discuss den seneste episode teorier med fan Circles.",
    "steps": [
      {
        "title": "Åbn Release Kalender & Circles Pages",
        "description": "Brug den Release Kalender menu til aktiver anime/series opdater påmindelser og den Circles page for discussion rooms.",
        "keywords": [
          "kalender",
          "series",
          "cirkel",
          "fællesskab"
        ]
      }
    ]
  }
};

export const daCatalogs = {
  "costumeThemeLabels": {
    "all": "Alle Themes",
    "classic": "Classic & Iconic",
    "sports": "Sport Arena",
    "professions": "Professions",
    "fantasy": "Fantasy & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Musik & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Animal",
    "adventure": "Adventure & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Klar navy-hvid sailor begræns med joyful sea-breeze expression og kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pink ribbon med blushing idol gaze og blossom smile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor med pixel-optic stare og cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Begrænset seasonal festival mask med mischievous grin og lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted for Ocean Sovereigns med regal serene eyes."
    },
    "kuro_director": {
      "name": "KuroTube Studio Director",
      "description": "Studio beret, clapperboard prop, og sharp creative director fokus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman KuroTube",
      "description": "Shiny golden monocle, dapper mustache grin, og bow tie."
    },
    "star_guardian": {
      "name": "Starlight Guardian KuroTube",
      "description": "Celestial beret med glowing marker som favorit glasses og magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing med fiery justice eyes."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, og soccer ball ready for kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper begræns, og outstretched ball gem."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee eyes med whistle blown og yellow/red kort ready."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin med court headband og spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Cool wink under en skarpe sun visor mens swinging en tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-fast badminton fokus med sweatdrop og feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Forside Køre Slugger",
      "description": "Cheeky slugger wink med batting begræns og wooden forside-run bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts fokus, hvid-red hachimaki, og championship guld medal."
    },
    "swimmer_splash": {
      "name": "Ocean Butterfly Swimmer",
      "description": "Cheerful splash eyes behind tinted swim goggles og swim begræns."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek sport visor, og energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet med tinted visor og checkered victory flag!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-tilbage shades, tropical lei collar, og bright surfboard."
    },
    "skater_street": {
      "name": "Street Kickflip Skater",
      "description": "Backwards skate begræns, toothy grin, hoodie, og street skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp enkelt-eye aim med quiver collar og wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Svedende, beslutsomt ansigt, der løfter en tung stålhåndvægt!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze med skarpe fencing foil og victory stance."
    },
    "master_chef": {
      "name": "Five-Marker som favorit Master Chef",
      "description": "Happy rosy smile under en tall hvid chef toque mens whisking up soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, og magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "KuroTube",
      "description": "Wide starry eyes inde i en gleaming space helmet holding en laser beacon."
    },
    "doctor_care": {
      "name": "KuroTube",
      "description": "Kind reassuring smile med head-mirror reflector, stethoscope, og care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare under yellow rescue helmet med water hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol eyes behind cool aviators, peaked begræns, og whistle."
    },
    "pilot_sky": {
      "name": "Sky Captain Aviator",
      "description": "Dashing aviator goggles på flight begræns med golden wing badge og compass."
    },
    "scholar_grad": {
      "name": "Top Honor Graduate",
      "description": "Studious round glasses, mortarboard begræns, crimson tie, og stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic eyes, velvet beret, og colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin med welding goggles, sikkerhed helmet, og wrench."
    },
    "photo_journalist": {
      "name": "Scoop Kamera Reporter",
      "description": "Advare kamera-flash smile med tryk begræns og DSLR kamera ready."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin med thick mustache og trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Marker som favorit Wizard",
      "description": "Glowing mystical eyes under en starry pointed hat holding en arcane wand."
    },
    "paladin_knight": {
      "name": "Silver Crest Paladin",
      "description": "Noble determined eyes behind steel helm crest med sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin under curved horned helmet og wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful eyes under en floating golden halo med healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin med cute crimson horns og glowing potion flask."
    },
    "potion_witch": {
      "name": "KuroTube",
      "description": "Sly cat-synes godt om wink under wide witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning en åbn ancient spellbook af glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic eyes framed af en golden circlet og floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy eyes, playful tongue blep, og twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit eyes med fiery scarf og crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Heart-sparkling eyes under en pearlescent unicorn horn og flower scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate grin med tricorne hat, guld trim, og shiny treasure mønt!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused gamer eyes med RGB neon headset og wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Frame Mecha Pilot",
      "description": "Zero-G combat gaze wearing en V-fin mecha crest og tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon pink med amazed åbn mouth."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digital pixel optics, twin cyber antennae, og floating holo tablet."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Barn",
      "description": "Cheeky pixel shades, begræns, og retro console controller ready for høj score."
    },
    "cyber_hacker": {
      "name": "Neon Gitter Netrunner",
      "description": "Mysterious night-vision optics cracking firewalls på holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, og plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity eyes, glowing antennae, og space orb."
    },
    "steampunk_inventor": {
      "name": "Brass Tandhjul Inventor",
      "description": "Eccentric monocle-goggle inventor clutching en gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Marker som favorit",
      "description": "Twin glowing neon cyber headphones med sparkling marker som favorit idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze ser tidspunkt bend gennem en golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze under golden crescent kabuto og katana."
    },
    "shinobi_shadow": {
      "name": "Midnight Shadow Ninja",
      "description": "Sharp shinobi eyes under metal headband protector og spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit eyes med hvid-red fox ears og lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Cool half-lidded stoic stare shaded af en wide bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype med twisted matsuri headband og twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, og painted folding fan."
    },
    "onsen_relax": {
      "name": "Hot Spring Onsen Towel",
      "description": "Blissful steamed-out sleepy smile med folded hvid towel på head og matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing en adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing god fortune med festival lantern."
    },
    "tengu_wind": {
      "name": "Mountain Tengu Spirit",
      "description": "Mischievous mountain spirit med red oni mask charm og sacred wind fan."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Klar twisted headband, kimono collar, og fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Stage Center Marker som favorit Idol",
      "description": "Dazzling starlight eyes, sparkling tiara, ribbon, og glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink med marker som favorit shades og blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping smile wearing studio DJ cans og holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise med conductor hat, bow tie, og baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful lukket-eye expression afspiller en polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Midnight Jazz Brass",
      "description": "Smooth soulful groove med mørk shades, beret, og golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fan Lightstick",
      "description": "Heart-eyes idol supporter cheering loudly med glowing dual-farve lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing heart out med heart-shaped glasses og wireless microphone!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe under cozy headphones med steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked clip, og drumsticks."
    },
    "boba_lover": {
      "name": "Brown Sugar Boba Fan",
      "description": "Cheeks puffed sipping pearl boba tea under en adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Warm delighted smile, berry beret, apron, og crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Art Barista",
      "description": "Charming café wink med green barista visor, apron, og latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Heart-filled eyes decorating sweet pastries med cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Refreshed happy blep licking en towering dobbelt-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Night",
      "description": "Excited cheesy grin holding en hot melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Calm traditional hospitality serving frothy Uji matcha tea."
    },
    "onigiri_picnic": {
      "name": "Morning Picnic Onigiri",
      "description": "Rushing morning toast-style cute mouth chomping en seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Treat",
      "description": "Drooling happy sparkle eyes holding en warm golden fish-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka KuroTubeyaki Flipper",
      "description": "Proud sizzling chef squint med frying pan flipping hot octopus balls!"
    },
    "neko_black_cat": {
      "name": "Midnight Neko Ears",
      "description": "Mischievous cat-slit eyes, whiskers, bell collar, og yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, og strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable eyes inde i en round panda hoodie hugging en cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Dag Froggy",
      "description": "Cheerful round frog hoodie at holde dry med en giant green leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy eyes inde i en fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Warm Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, og en dripping jar af honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round cute penguin hood med winter scarf og squeaky yellow rubber duck!"
    },
    "dino_chomp": {
      "name": "Little Chomp Dino",
      "description": "Fierce yet cute toothy dino rawr inde i en spiked green dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity eyes, twin bobble antennae, og sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Midnight Marker som favorit Pajamas",
      "description": "Cozy half-asleep smile med cloud søvn mask pushed up & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene lukket smile med en fresh lidt green leaf sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles på en fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting eyes under pith helmet peeking gennem binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild West Sheriff KuroTube",
      "description": "Sly squinting standoff stare med wide cowboy hat og golden marker som favorit badge!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly wide-eyed underwater wonder med scuba mask og treasure mønt!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin med straw sun hat og fishing rod cast til sea!"
    },
    "santa_holiday": {
      "name": "Winter Santa KuroTube",
      "description": "Jolly rosy-cheeked Santa smile med fluffy beard-mustache & gift box!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying en trick-eller-treat bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming smile under braided flower crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Warm snuggly wink i en knitted beanie clutching en steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Wind-kissed victory grin på høj mountain summit med expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Night Camper",
      "description": "Awestruck eyes ser fireflies med warm beanie og glowing lantern."
    },
    "aurora_voyager": {
      "name": "Aurora Ice Voyager",
      "description": "Dazzling prism crown-hood explorer holding en radiant northern crystal orb!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Up til 30 Virtuelle Mønter/dag earn begræns",
        "2 Danmaku colors (White, Sky Blue)",
        "150-char kommentar grænse"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtuelle Mønter/dag earn begræns",
        "3 Danmaku colors + 300-char kommentarer",
        "Unlocks Avatar Frames i KuroTube Shop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtuelle Mønter/dag earn begræns",
        "4 Danmaku colors + Neon Glow style",
        "500-char kommentar grænse"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtuelle Mønter/dag earn begræns",
        "5 Danmaku colors + Pixel Retro style",
        "800-char kommentarer & extra Mascot outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtuelle Mønter/dag earn begræns",
        "6 Danmaku colors + Sakura Gradient style",
        "1,200-char kommentarer + Prestige badge aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtuelle Mønter/dag earn begræns",
        "Alle 7 Danmaku colors + Gold Aurora style",
        "1,600-char kommentarer + Alle KuroTube Shop tiers låst op"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Maksimal 400 Virtuelle Mønter/dag earn begræns",
        "Sovereign Lv6 Crown Badge & 2,000-char kommentarer",
        "Exclusive Crown Aurora mascot outfit eligibility"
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
      "title": "KuroTube Matsuri: Sakura Wave",
      "description": "Celebrate den autumn anime premiere festival med seasonal missions og en begrænset Sakura Wave badge!",
      "badgeText": "BEGRÆNSET BEGIVENHED"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Daily Harbor Tjek-I",
      "description": "Fuldført din daily tjek-i streak once i dag."
    },
    "mis_daily_watch3": {
      "title": "Se 3 Videoer",
      "description": "Se 3 unik videoer eller Shorts i dag."
    },
    "mis_daily_comment1": {
      "title": "Forlad en Thoughtful Kommentar",
      "description": "Opslag ved least 1 kommentar på nogen video i dag."
    },
    "mis_daily_share1": {
      "title": "Del en Video",
      "description": "Del 1 video via chat eller link i dag."
    },
    "mis_weekly_watch10": {
      "title": "Weekly Binge Explorer",
      "description": "Se 10 videoer under den current uge."
    },
    "mis_weekly_comments5": {
      "title": "Weekly Fællesskab Stemme",
      "description": "Forlad 5 kommentarer på tværs af KuroTube denne uge."
    },
    "mis_weekly_follow2": {
      "title": "Discover Ny Skabere",
      "description": "Følg 2 kanaler denne uge."
    },
    "mis_once_first_follow": {
      "title": "Første Crew Ally",
      "description": "Følg din første KuroTube skaber kanal."
    },
    "mis_once_first_upload": {
      "title": "Skaber Debut",
      "description": "Upload din første video eller Short i Studio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Visnings Marathon",
      "description": "Se 5 videoer under den KuroTube Matsuri seasonal festival."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Første Splash",
      "description": "Se din første video."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Se 10 videoer total."
    },
    "ach_watch_25": {
      "title": "Series Marathoner",
      "description": "Se 25 videoer total."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Se 50 videoer total."
    },
    "ach_min_30": {
      "title": "Half-Tidspunkt Diver",
      "description": "Accumulate 30 minutter indstil."
    },
    "ach_min_120": {
      "title": "Deep Stream Voyager",
      "description": "Accumulate 120 minutter indstil."
    },
    "ach_cmt_1": {
      "title": "Første Ripple",
      "description": "Opslag din første kommentar."
    },
    "ach_cmt_10": {
      "title": "Aktiv Commentator",
      "description": "Opslag 10 kommentarer."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Opslag 30 kommentarer."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Følg 1 kanal."
    },
    "ach_follow_5": {
      "title": "Cirkel Supporter",
      "description": "Følg 5 kanaler."
    },
    "ach_follow_12": {
      "title": "Patron af Skabere",
      "description": "Følg 12 kanaler."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Del 1 video."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Del 10 videoer."
    },
    "ach_contrib_1": {
      "title": "Stemme & Verse Ally",
      "description": "Har 1 fællesskab undertekst eller dub godkendt."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "Har 5 fællesskab undertekster eller dubs godkendt."
    },
    "ach_up_1": {
      "title": "Første Premiere",
      "description": "Upload 1 video til Studio."
    },
    "ach_up_5": {
      "title": "Rising Director",
      "description": "Upload 5 videoer."
    },
    "ach_up_15": {
      "title": "Studio Legend",
      "description": "Upload 15 videoer."
    },
    "ach_like_5": {
      "title": "Spark af Applause",
      "description": "Modtag 5 synes godt om på Dine videoer."
    },
    "ach_like_25": {
      "title": "Crowd Favorit",
      "description": "Modtag 25 synes godt om på Dine videoer."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Modtag 100 synes godt om på Dine videoer."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Nå en 3-dag tjek-i streak."
    },
    "ach_str_7": {
      "title": "Weekly Anchor",
      "description": "Nå en 7-dag tjek-i streak."
    },
    "ach_str_14": {
      "title": "Unbroken Current",
      "description": "Nå en 14-dag tjek-i streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Nå en 30-dag tjek-i streak."
    },
    "ach_lvl_2": {
      "title": "Reef Promotion",
      "description": "Nå Niveau 2 (Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Abyssal Ascension",
      "description": "Nå Niveau 4 (Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Ocean Sovereign",
      "description": "Nå Maksimal Niveau 6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Claim 1 mission belønning."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Claim 10 mission belønninger."
    },
    "ach_coins_200": {
      "title": "Pearl Gatherer",
      "description": "Earn 200 lifetime Virtuelle Mønter."
    },
    "ach_coins_1000": {
      "title": "Sunken Vault",
      "description": "Earn 1,000 lifetime Virtuelle Mønter."
    },
    "ach_cos_1": {
      "title": "Første Cosmetic",
      "description": "Own 1 cosmetic item fra KuroTube Shop."
    },
    "ach_cos_5": {
      "title": "KuroTube Fashionista",
      "description": "Own 5 cosmetic elementer."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Begrænset badge optjent under KuroTube Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Frame",
      "description": "Glowing deep-sea cyan border for din avatar."
    },
    "frame_sakura": {
      "name": "KuroTube",
      "description": "Soft sakura pink-indigo gradient avatar ring."
    },
    "frame_cyber_gold": {
      "name": "Solar Sovereign Frame",
      "description": "Prestige golden cyber halo frame."
    },
    "frame_aurora": {
      "name": "Aurora Matrix Frame",
      "description": "Emerald og electric cyan aurora shimmer."
    },
    "theme_obsidian": {
      "name": "Obsidian Wave Tema",
      "description": "Klar deep-blue accent baggrund på Din profil."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Tema",
      "description": "Cherry-blossom twilight kort accent."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Gitter",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Tilføjer skarpe cyber glow omkring din flying danmaku."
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
      "description": "Prestigious radiant guld danmaku style."
    },
    "pack_kuro_party": {
      "name": "KuroTube Fest Sticker Pack",
      "description": "Unlocks Fest & Starlight kommentar stickers."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Chibi Stickers",
      "description": "Unlocks Blossom & Encore kommentar stickers."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects din daily tjek-i streak hvis du miss 1 dag."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Brugerdefineret Mascots",
      "subtitle": "Dress KuroTube i 115 unik themed outfits & expressions.",
      "badge": "MASCOT"
    },
    "sticker_pack": {
      "title": "Sticker Packs",
      "subtitle": "110 expressive sticker packs for video kommentar threads.",
      "badge": "Stickers"
    },
    "consumable": {
      "title": "Utility Elementer",
      "subtitle": "125 streak shields, EXP elixirs & daily utility elementer.",
      "badge": "ELEMENTER"
    },
    "danmaku_style": {
      "title": "Danmaku Styles",
      "subtitle": "105 floating neon, retro & aurora danmaku styles.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Profil Themes",
      "subtitle": "120 atmospheric profil kort backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Avatar Frames",
      "subtitle": "105 radiant ring borders for Din profil & leaderboard.",
      "badge": "FRAMES"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates se og mission EXP gain"
    },
    "coin_magnet": {
      "name": "Mønt Magnet",
      "effect": "Draws bonus Virtuelle Mønter fra daily activities"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces tjek-i momentum med Ember heat"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes live kommentar synlighed along video streams"
    },
    "upload_turbo": {
      "name": "Skaber Turbo",
      "effect": "Supercharges Studio release belønninger på premierer"
    },
    "premiere_pass": {
      "name": "Premiere Ticket",
      "effect": "Grants front-row premiere excitement i live rooms"
    },
    "live_beacon": {
      "name": "Stage Beacon",
      "effect": "Broadcasts energetic live understøtter ripples til hosts"
    },
    "quest_scroll": {
      "name": "Quest Scroll",
      "effect": "Unlocks skarpe guidance notes for daily tasks"
    },
    "badge_polish": {
      "name": "Crest Polish",
      "effect": "Tilføjer ceremonial luster til showcased profil badges"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor tjek-ins against delays"
    },
    "echo_amp": {
      "name": "Akustisk Amp",
      "effect": "Tunes soundtrack clarity vibes inde i listening rooms"
    },
    "archive_key": {
      "name": "Vault Key",
      "effect": "Åbner curated collector vaults for seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates rare oceanic fortune på tværs af belønning chests"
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
      "duration": "2h køre"
    },
    "pulse": {
      "name": "Pulse",
      "duration": "4h bloker"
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
      "duration": "1 fuld dag"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 dage"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 dage"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 dage"
    }
  },
  "consumableNameTemplate": "KuroTube KuroTube (KuroTube)",
  "consumableDescriptionTemplate": "KuroTube af +KuroTube% på tværs af en KuroTube.",
  "danmuFamilies": {
    "laser": {
      "name": "Laser Cyan",
      "phrase": "HYPER SYNKRONISER"
    },
    "hologram": {
      "name": "Holo Violet",
      "phrase": "HOLO STAGE"
    },
    "koi": {
      "name": "Crimson Koi",
      "phrase": "FESTIVAL Ramme"
    },
    "starburst": {
      "name": "Starburst Gold",
      "phrase": "ENCORE MAKS."
    },
    "mech": {
      "name": "Mecha HUD",
      "phrase": "UNIT-01 READY"
    },
    "frost": {
      "name": "Glacier Mint",
      "phrase": "CRYSTAL RYD"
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
      "phrase": "PERFECT GENTAG"
    },
    "celestial": {
      "name": "Celestial Rose",
      "phrase": "STARLIGHT Chat"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Stream",
      "desc": "Clean høj-contrast pill glide for"
    },
    "surge": {
      "name": "Surge",
      "desc": "Klar energized border streak tuned for"
    },
    "wave": {
      "name": "Wave",
      "desc": "Silky dual-tone ocean sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic hastighed-line trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant center-bloom badge amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged live commentary banner i"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Luminous festival ribbon calligraphy i"
    },
    "flash": {
      "name": "Flash",
      "desc": "Strobe-sharp premiere højdepunkt kapsel i"
    },
    "drift": {
      "name": "Drift",
      "desc": "Atmospheric cinema marquee frame crafted i"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura broadcast nameplate i"
    }
  },
  "danmuItemNameTemplate": "KuroTube KuroTube Danmaku",
  "danmuItemDescTemplate": "KuroTube KuroTube aura typography.",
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
        "1Up!",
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
        "Synkroniser!",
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
      "name": "Astro KuroTube",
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
        "Tegne!"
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
      "name": "Expressive Indstil",
      "editionWords": [
        "Joy",
        "Wink",
        "Hi!"
      ],
      "desc": "Unlocks animeret kommentar chips for den"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": "Everyday seer reaktioner inspired af"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Cute three-badge collector sticker sheet i"
    },
    "party": {
      "name": "Se Fest",
      "editionWords": [
        "Popcorn",
        "Se",
        "Deltag!"
      ],
      "desc": "Premiere & se-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "Live!",
        "Chat",
        "Echo"
      ],
      "desc": "Klar live-chat style reaktion stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized skaber approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Hæve"
      ],
      "desc": "High-energy fandom understøtter stickers fra"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "Collector encore edition kommentar stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signatur foil-trimmed deluxe sticker kit af"
    }
  },
  "stickerItemNameTemplate": "KuroTube KuroTube",
  "stickerItemDescTemplate": "KuroTube KuroTube collection.",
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
      "hue": "ruby & lacquer guld"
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
      "desc": "Sculpted emblem ring crafted med"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-spor orbital bezel layered i"
    },
    "prism": {
      "name": "Prism",
      "desc": "Refractive crystal-klip border radiating"
    },
    "halo": {
      "name": "Halo",
      "desc": "Soft-diffused luminous halo glazed i"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Swirling deep-current rim spinning med"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Fine artisan filigree trim inlaid med"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice band woven fra"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil ring sealed i"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem frame forged med"
    }
  },
  "frameItemNameTemplate": "KuroTube KuroTube Frame",
  "frameItemDescTemplate": "KuroTube KuroTube.",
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
      "region": "faceted mørk basalt chambers"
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
      "mood": "skarpe wide-skærm dawn gradient"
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
      "mood": "spectrum-split lys refraction"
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
  "themeItemNameTemplate": "KuroTube KuroTube Tema",
  "themeItemDescTemplate": "Profil baggrund blending KuroTube med KuroTube.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • Første trin af din weekly streak",
    "2": "Åbn Sky Meadow • Daily mønt & EXP boost",
    "3": "Arctic Glacier • Dag 3 mønt & EXP belønning",
    "4": "Prism Lens Lab • Escalating Virtuelle Mønt belønning",
    "5": "Holo Symphony Stage • Skaber & seer EXP boost",
    "6": "Aurora Night Horizon • One trin fra Grand Dag",
    "7": "Ocean Aurora • Grand Belønning +90 Mønter & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Åbn surf waters af den starting horizon",
    "1": "Exploring bright skies med din crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving deep i crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical marker som favorit chamber",
    "6": "Ocean Sovereign under den Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Klar deep-sea cyan crest glow",
    "frame_sakura": "Soft twilight blossom ring",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Deep obsidian glacial blue kort",
    "theme_sakura_night": "Violet nightfall horizon tema",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku style",
    "danmu_sakura_gradient": "Smooth blossom-til-sky danmaku calligraphy",
    "danmu_gold_aurora": "Radiant guld aura over polar skies",
    "pack_kuro_party": "Cheerful fest stickers for kommentarer",
    "pack_sakura_chibi": "Festival chibi stickers for kommentarer",
    "outfit_sailor_cap": "Ready til sail på tværs af åbn waters",
    "outfit_sakura_bow": "Autumn blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics fra Vektor Lab",
    "outfit_oni_mask": "Begrænset KuroTube Matsuri stage mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial shield protecting din daily streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing avatar border",
    "profile_theme": "Profil kort scene tema",
    "danmaku_style": "Live Danmaku tekst effect",
    "sticker_pack": "Fællesskab kommentar sticker pack",
    "mascot_outfit": "Exclusive KuroTube mascot accessory",
    "default": "Daily progression utility item"
  }
};

export const daServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace til unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "High-energy action og momentum"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Deep fungerer og steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Warm, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt stories og moving arcs"
    },
    "funny": {
      "label": "Funny",
      "tagline": "Lighthearted comedy og laughs"
    },
    "dark": {
      "label": "Mørk",
      "tagline": "Mystery, thriller, og sen aften intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, science, og deep dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Morning",
    "midday": "Midday Discovery",
    "evening": "Evening Unwind",
    "night": "Late Night"
  },
  "xrayCategories": {
    "character": "Tegn",
    "voice_actor": "Stemme Actor",
    "music_track": "Musik Spor",
    "location": "Placering",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "Høj kontrast Mørk",
    "high_contrast_yellow": "Høj kontrast Yellow",
    "light_box": "Lys Box",
    "default": "Standard"
  },
  "duetSupport": {
    "noMediaDevices": "Denne browser gør ikke expose kamera/microphone capture (getUserMedia).",
    "noMediaRecorder": "Denne browser gør ikke understøtter MediaRecorder for duet optagelse.",
    "noCaptureStream": "Denne browser gør ikke understøtter canvas.captureStream for duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "Du kan ikke interact med denne skaber fordi Din konto er på deres blokliste.",
    "mentionDisabled": "Denne bruger har aktiveret One-klik Anti-Chikane og er ikke receiving @ mentions.",
    "oneClickFollowedOnly": "Protected af One-klik Anti-Chikane (efterfulgt konti kun).",
    "disabledAll": "Denne bruger har deaktiveret denne interaction i deres Besked Indstillinger.",
    "followedOnly": "Begrænset til konti efterfulgt af denne bruger (Anti-Chikane indstilling)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys kræve en secure HTTPS eller localhost origin.",
      "unsupported": "WebAuthn er ikke tilgængelig i denne WebView eller browser.",
      "supported": "WebAuthn Passkeys er supported på denne enhed."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Key Present (Local Client Runtime)",
      "localLabel": "Local-Kun IndexedDB Tilstand; Nej Server App Tjek Håndhævelse",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY er configured, mens aktiv persistence kører i local IndexedDB uden en remote Firebase server håndhævelse endpoint.",
      "localDetail": "KuroTube kører i local IndexedDB / WebView tilstand; Firebase App Tjek tokens er ikke server-enforced here."
    },
    "checkup": {
      "passwordTitle": "Adgangskode Credential",
      "passwordDescHasPwd": "Konto adgangskode er protected med PBKDF2 SHA-256.",
      "passwordDescGoogle": "Konto logger i via Google uden en local adgangskode.",
      "passwordVerified": "Bekræftet",
      "passwordReview": "Gennemgå",
      "mfaTitle": "Two-Trin Bekræftelse (TOTP / Passkey)",
      "mfaDesc": "Protects log-i og sensitive actions med 6-digit codes eller en enhed Passkey.",
      "statusEnabled": "Aktiveret",
      "statusDisabled": "Deaktiveret",
      "recoveryTitle": "Backup Gendannelse Codes",
      "recoveryDesc": "Beholde enkelt-brug backup codes i case din authenticator er lost.",
      "recoveryRemaining": "KuroTube Remaining",
      "sessionsTitle": "Aktiv Session Hygiene",
      "sessionsDesc": "Tilbagekald stale eller unfamiliar enheder ikke brugt i over 30 dage.",
      "sessionsClean": "Clean",
      "sessionsStale": "KuroTube Stale",
      "appLockTitle": "Local App Lock (FASTGØR)",
      "appLockDesc": "Locks den app skærm når backgrounded eller efter inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Åbn 3D Cinema, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Sessions, OST & Akustisk Performances",
    "demo_ch_3": "4K Wildlife, Aurora Borealis & Space Docs",
    "demo_ch_4": "4K UHD, 240 FPS Slow-Mo & Precision Bevægelse Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Journeys & World Docs"
  }
};

export const daAnalytics = {
  "cards": {
    "geography": {
      "title": "Geography",
      "subtitle": "Del af seere af region",
      "expandLabel": "Se alle countries",
      "collapseLabel": "Vis fewer countries",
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
      "label": "Antigua og Barbuda"
   },
   "ar": {
      "label": "Argentina"
   },
   "am": {
      "label": "Armenia"
   },
   "au": {
      "label": "Australia"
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
      "label": "Bosnia og Herzegovina"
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
      "label": "Democratic Republic af den Congo"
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
      "label": "Federated States af Micronesia"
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
      "label": "Holy Se"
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
      "label": "Ny Zealand"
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
      "label": "Papua Ny Guinea"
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
      "label": "Republic af den Congo"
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
      "label": "Saint Kitts og Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent og den Grenadines"
   },
   "ws": {
      "label": "Samoa"
   },
   "sm": {
      "label": "San Marino"
   },
   "st": {
      "label": "Sao Tome og Principe"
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
      "label": "South Africa"
   },
   "kr": {
      "label": "South Korea"
   },
   "ss": {
      "label": "South Sudan"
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
      "label": "Trinidad og Tobago"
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
          "label": "Anden countries"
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
      "title": "Køn",
      "subtitle": "Viewer køn distribution",
      "rows": {
        "male": {
          "label": "Mand"
        },
        "female": {
          "label": "Kvinde"
        },
        "user_specified": {
          "label": "Bruger-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "Sådan finder seere Finde Denne kanal",
      "subtitle": "Primære traffic acquisition sources",
      "rows": {
        "yt_search": {
          "label": "YouTube Søg"
        },
        "suggested": {
          "label": "Suggested Videoer"
        },
        "browse": {
          "label": "Gennemse Funktioner"
        },
        "external": {
          "label": "Eksterne Sources"
        },
        "channel_pages": {
          "label": "Kanal Pages"
        },
        "playlists": {
          "label": "Playlists"
        },
        "notifications": {
          "label": "Notifikationer"
        },
        "other_sources": {
          "label": "Anden Sources"
        }
      }
    },
    "device_type": {
      "title": "Enhed Skriv",
      "subtitle": "Enheder brugt til se Din kanal",
      "rows": {
        "phone": {
          "label": "Telefon"
        },
        "laptop": {
          "label": "Laptop"
        },
        "desktop": {
          "label": "Computer"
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
      "title": "Alder",
      "subtitle": "Målgruppe alder grupper breakdown",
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
      "title": "Top Undertekst/CC Languages",
      "subtitle": "Mest frequently aktiveret tekstning sporer",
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
          "label": "Ny Zealand Log Sprog"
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
          "label": "Zimbabwean Log Sprog"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Anden Languages"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Følger Se Tidspunkt",
      "subtitle": "Se tidspunkt split af følg status",
      "rows": {
        "subscribed": {
          "label": "Følger"
        },
        "not_subscribed": {
          "label": "Ikke følger"
        }
      }
    },
    "returning_vs_new": {
      "title": "Returning vs. Ny Viewers",
      "subtitle": "Loyal målgruppe retention vs. ny nå",
      "rows": {
        "returning": {
          "label": "Returning Viewers"
        },
        "new": {
          "label": "Ny Viewers"
        }
      }
    },
    "viewer_activity": {
      "title": "Viewer Aktivitet",
      "subtitle": "Relative daily aktivitet index (0–100 scale)",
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
      "title": "Mest Aktiv Visnings Timer",
      "subtitle": "Relative visnings density index per 4-tidspunkt bloker",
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
      "subtitle": "Mest populære indhold kategorier among seere",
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
          "label": "Musik"
        },
        "education": {
          "label": "Education"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Systems",
      "subtitle": "Platforms brugt på tværs af seer sessions",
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
          "label": "Anden"
        }
      }
    },
    "average_duration": {
      "title": "Average Visnings Duration",
      "subtitle": "Distribution af målgruppe session lengths",
      "peakBadge": "Sweet spot: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Under 1 minut",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 minutter",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 minutter",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 minutter",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 minutter",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Over 20 minutter",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Visnings Frequency",
      "subtitle": "Hvor ofte seere vend tilbage til se",
      "rows": {
        "daily": {
          "label": "Daily"
        },
        "several_week": {
          "label": "Several times en uge"
        },
        "weekly": {
          "label": "Weekly"
        },
        "several_month": {
          "label": "Several times en måned"
        },
        "rarely": {
          "label": "Rarely"
        }
      }
    },
    "content_discovery": {
      "title": "Indhold Discovery",
      "subtitle": "How seere discover individual videoer",
      "rows": {
        "search_results": {
          "label": "Søg Resultater"
        },
        "recommendations": {
          "label": "Anbefalinger"
        },
        "home_feed": {
          "label": "Forside Feed"
        },
        "shared_links": {
          "label": "Delt Links"
        },
        "disc_playlists": {
          "label": "Playlists"
        },
        "channel_profile": {
          "label": "Kanal Profil"
        }
      }
    },
    "audience_engagement": {
      "title": "Målgruppe Engagement",
      "subtitle": "Breakdown af seer interaction actions",
      "rows": {
        "likes": {
          "label": "Synes godt om"
        },
        "comments": {
          "label": "Kommentarer"
        },
        "shares": {
          "label": "Deler"
        },
        "playlist_saves": {
          "label": "Playliste Gemmer"
        },
        "other_interactions": {
          "label": "Anden Interactions"
        }
      }
    },
    "location_type": {
      "title": "Viewer Placering Skriv",
      "subtitle": "Geographical environment af seere",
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
      "title": "Målgruppe Sprog",
      "subtitle": "Primære spoken/valgt sprog (independent af tekstning)",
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
          "label": "Ny Zealand Log Sprog"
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
          "label": "Zimbabwean Log Sprog"
     },
     "lang_zu": {
          "label": "Zulu"
     },
        "lang_other": {
          "label": "Anden"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Peak: KuroTube (KuroTube)",
  "peakHourBadgeTemplate": "Peak: KuroTube"
};

export const daUi = {
  onboardingInterests: {
    Anime: "Seasonal Anime",
    Gaming: "Gaming & Esports",
    Music: "Musik & J-Pop",
    VTuber: "Virtuelle YouTuber",
    Tech: "Tech & Coding",
    Art: "Illustration & Design",
    Cosplay: "Cosplay & Begivenheder",
    Tutorial: "Tips & Tutorials",
  },
  channelVideoFilters: {
    latest: "Seneste",
    popular: "Populære",
    oldest: "Ældste",
    public: "Offentlig",
    private: "Privat",
  },
  badgeRarityLabels: {
    common: "Common",
    rare: "Rare",
    epic: "Epic",
    legendary: "Legendary",
    limited: "Begrænset",
  },
  profileMascotAvatars: {
    cheerful: "Cheerful KuroTube",
    gamer: "Gamer KuroTube",
    music: "Musik KuroTube",
    artist: "Artist KuroTube",
    idol: "Idol KuroTube",
    mecha: "Mecha KuroTube",
  },
  settingsFeedbackCategories: {
    other: "Generelt",
    playback: "Afspiller & Danmaku",
    accessibility: "Undertekster & UI",
    bug: "Bug & Crash",
    feature: "Funktion Suggestion",
    safety: "Sikkerhed & Privatliv",
  },
  postComposer: {
    vibes: {
      update: "Opdater",
      sakuga: "Sakuga",
      music: "Musik",
      discussion: "Discussion",
      bts: "Behind den Scenes",
    },
    templates: {
      release: {
        label: "Release Meddelelse",
        text: "Den seneste episode er out nu! Which scene gave du chills den mest? #newrelease #anime",
      },
      tanya: {
        label: "Spørg Fans",
        text: "Who får din vote for bedste moment eller tegn denne uge? Del din thoughts i den kommentarer! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Frame-af-frame animation breakdown af vores favorit climax scene. Den bevægelse detail er unreal! #sakuga",
      },
      bts: {
        label: "Behind den Scenes",
        text: "EN sneak peek af denne uge’s production proces før heading i final render! #behindthescenes",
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
      critical: "Critical (Blokerer Udgiv)",
      warning: "Advarsel (Dismissible)",
      informational: "Informational",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Horizontal Cinematic Opener",
    clip_synth_session: "Synth & Live Studio Lyd Session",
    clip_elephants_reel: "Mecha Animation & 3D Render Reel",
    clip_sakura_concert: "KuroTube Matsuri Night Festival Højdepunkt",
    clip_glacier_expedition: "Ocean & Arctic Pole Documentary",
    clip_vertical_short: "KuroTube Vertical Shorts Clip",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60FPS Fractal Cube Shader Simulation",
    clip_ocean_splash: "120FPS Ocean Waves Slow Bevægelse",
    clip_short_cosplay: "KuroTube Tegn Costume Teaser",
    clip_bbb_nest: "Classic Morning Animation Cutscene",
    clip_kangaroo_wild: "Australian Wildlife & Nature Clip",
  },
  studioPostingPicks: {
    pick_1: "KuroTube Matsuri Festival",
    pick_2: "Studio Animation Clip",
    pick_3: "Sakura Short Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "Nej Backdrop",
      stage_sakura: "Festival Stage",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Endless buffering",
    playback_stuttering: "Afspilning stuttering",
    page_hijacking: "Page hijacking",
    progress_not_working: "Progress linje ikke arbejde",
    black_screen: "Black skærm",
    av_out_of_sync: "Lyd/video out af synkroniser",
    danmu_not_displayed: "Danmu ikke displayed",
    poor_quality: "Poor video kvalitet",
  },
  reportReasons: {
    spam: "Spam eller misleading indhold",
    copyright: "Ophavsretskrænkelse / gen-upload",
    harassment: "Hadefuld tale eller chikane",
    inappropriate: "Voksen indhold / eksplicitte vold",
    other: "Anden",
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
    home: "Forside",
    video: "Videoer",
    short: "Shorts",
    live: "Live",
    playlist: "Playlists",
    posts: "Opslag",
  },
  downloadFilterTabs: {
    all: "Alle",
    anime: "Anime",
    original: "Originals",
    mv: "MV & Musik",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Undertekst",
      "60FPS": "60FPS",
      Download: "Download",
      PiP: "PiP",
      Account: "Konto",
    },
    categories: {
      "Account" : "Konto & Profil",
      "Watching videos": "Afspilning & 60FPS",
      "Uploading videos": "Skaber Studio",
      "Comments" : "Kommentarer & Danmaku",
      "Security & privacy": "Sikkerhed & Privatliv",
      "Technical issues": "Bugs & Technical",
      " Other" : "Anden",
    },
    topicSettingsMap: {
      "Video Playback": "Afspilning Indstillinger",
      "Accessibility & Display": "Accessibility Indstillinger",
      "Library & Offline": "Download Indstillinger",
      "Notifications & Digest": "Notifikation Indstillinger",
      "Security & Privacy": "Sikkerhed & Privatliv",
      "Anti-Harassment & Safety": "Kommentar Sikkerhed",
      "Time Management & Wellbeing": "Digital Wellbeing",
      "Interaction & Community": "Interaction Indstillinger",
      "Account & Profile": "Konto Indstillinger",
      "Subscriptions & Feed": "Feed Indstillinger",
      "Creator Studio": "Åbn Skaber Studio",
      "KuroShorts" : "Åbn KuroTubeShorts",
      "Technical Support": "Hjælp & Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Anbefalede",
    popular: "Populære",
    latest: "Seneste",
    following: "Følger",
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
     "America/Indiana/Tell_City": "Fortæl By (GMT: -6)",
     "America/Managua": "Managua (GMT: -6)",
     "America/Matamoros": "Matamoros (GMT: -6)",
     "America/Menominee": "Menominee (GMT: -6)",
     "America/Merida": "Merida (GMT: -6)",
     "America/Mexico_City": "Mexico By (GMT: -6)",
     "America/Monterrey": "Monterrey (GMT: -6)",
     "America/North_Dakota/Beulah": "Beulah (GMT: -6)",
     "America/North_Dakota/Center": "Center (GMT: -6)",
     "America/North_Dakota/New_Salem": "Ny Salem (GMT: -6)",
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
     "America/New_York": "Ny York (GMT: -5)",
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
    comments: "Kommentarer",
    mentions: "Omtaler",
    subscriptions: "Følger",
  },
  rewardsTabs: {
    overview: "Tjek-I",
    missions: "Missions",
    badges: "Badges",
  },
  seriesWatchlistLabels: {
    watching: "Watching",
    plan_to_watch: "Plan til Se",
    completed: "Fuldført",
    dropped: "Dropped",
  },
  settingsRootSections: {
    account: "Konto & Wellbeing",
    alerts: "Notifikationer & Messaging",
    preferences: "Indstillinger & Afspilning",
    support: "Understøtter & Policies",
  },
  shopPage: {
    categories: {
      all: "Alle",
      mascot_outfit: "Outfits",
      avatar_frame: "Frames",
      profile_theme: "Themes",
      danmaku_style: "Danmaku",
      sticker_pack: "Stickers",
      consumable: "Utility Elementer",
    },
    sortOptions: {
      featured: "Fremhævede",
      price_asc: "Low Pris",
      price_desc: "Høj Pris",
      rarity: "Top Rarity",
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
      costume: "Standard",
    },
    frameBackdrops: {
      void: "Mørk",
      ocean: "Ocean",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video stuttering / buffering",
    audioSync: "Lyd out af synkroniser",
    blurry: "Blurry video kvalitet",
    subtitles: "Mismatched undertekster",
    buttons: "Knapper ikke responding",
    layout: "Screen layout issue",
  },
} as const;

export const daSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Uploaded: KuroTube 4K 60fps — KuroTube Åbn-Source Animeret Film.",
      timeAgo: "16 timer ago",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Uploaded: Fast Bevægelse Test 240 FPS & Native 120 FPS Benchmark.",
      timeAgo: "5 timer ago",
    },
    n3: {
      author: "For Du",
      title: "For Du",
      message: "Aurora Borealis Tidspunkt-Lapse — Northern Lights Green Sky 1080p",
      timeAgo: "35 mins ago",
    },
    n4: {
      author: "For Du",
      title: "For Du",
      message: "Hyperbubble — EN Synthesizer for Christmas [Officielle MV HD]",
      timeAgo: "7 timer ago",
    },
    n5: {
      author: "Du modtaget 6 synes godt om",
      title: "Du modtaget 6 synes godt om",
      message: "\"Den 60 FPS animation detail er super skarpe!\" på KuroTube 4K",
      timeAgo: "2 timer ago",
    },
    n6: {
      author: "KuroTube System",
      title: "KuroTube Opdater v1.1.7",
      message: "4K & 240 FPS video catalog og multi-vindue understøtter er nu aktiv!",
      timeAgo: "4 timer ago",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Replied til din kommentar: \"Totally accepterer, den Spring forest scene er stunning!\"",
      timeAgo: "1 dag ago",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned du i en kommentar: \"@takokuro tjek out denne 240 FPS demo\"",
      timeAgo: "2 dage ago",
    },
    welcome: {
      senderName: "KuroTube System",
      title: "Velkommen til KuroTube!",
      message: "Din skaber konto er ready. Udforsk profil funktioner, analytics, og upload din bedste fungerer.",
    },
  },
  simulatedNotifications: {
    justNow: "Just nu",
    uploadSintel: "Uploaded: KuroTube 1080p KuroTube Åbn Movie Gennemgå!",
    mentionFractal: "Mentioned du i en kommentar: \"@takokuro tjek out denne ny 4K 50fps fractal!\"",
    premiereWildlife: "Startet 4K 60FPS Premiere: World Wildlife Documentary",
    likedSynth: "Liked din kommentar: \"Hyperbubble analog synth sounds amazing\"",
  },
  relativeTime: {
    justNow: "Just nu",
    yesterday: "I går",
    lastWeek: "Sidste uge",
    lastMonth: "Sidste måned",
    today: "I dag",
    secondsAgo: "KuroTubes ago",
    minutesAgo: "KuroTube mins ago",
    hoursAgo: "KuroTube timer ago",
    daysAgo: "KuroTube dage ago",
    weeksAgo: "KuroTube weeks ago",
    monthsAgo: "KuroTube months ago",
    yearsAgo: "KuroTube years ago",
  },
  notificationDigest: {
    forYou: "For Du",
    receivedLikes: "Du modtaget KuroTube synes godt om",
    dailyDigest: "Daily Digest",
    weeklyDigest: "Weekly Digest",
    digestSummary: "Digest Summary",
    digestSuffix: "Digest",
    digestCount: "KuroTube Digest: KuroTube opdaterer",
    updatesFromChannels: "KuroTube opdaterer fra KuroTube kanaler (KuroTube).",
    noNewUpdates: "Nej ny opdaterer for KuroTube oversigt (KuroTube).",
    uploadedPrefix: "Uploaded: ",
    mentionedPrefix: "Mentioned du i en kommentar: ",
    repliedPrefix: "Replied til din kommentar: ",
    likedPrefix: "Liked din kommentar: ",
    premierePrefix: "Startet 4K 60FPS Premiere: ",
    summaryUpdates: "Du har KuroTube opdaterer i denne summary.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vocals",
    voice: "Stemme Boost",
    bass_boost: "Bass Boost",
    concert: "Concert",
    night: "Night Tilstand",
  },
  shortcutActions: {
    play_pause: "Afspil / Pause",
    seek_back: "Søg Backward",
    seek_forward: "Søg Spol frem",
    mute: "Slå lyd fra Lyd",
    fullscreen: "Fullscreen",
    theater: "Theater Tilstand",
    captions: "Tekstning / Undertekster",
    danmaku: "Skift Danmaku",
    pip: "Billede-i-Billede",
    volume_up: "Lydstyrke Up",
    volume_down: "Lydstyrke Down",
    help: "Keyboard Shortcuts",
  },
  helpCategories: {
    All: "Alle",
    "Accessibility & Display": "Accessibility & Visning",
    "Account & Profile": "Konto & Profil",
    "Anti-Harassment & Safety": "Anti-Chikane & Sikkerhed",
    "Technical Support": "Technical Understøtter",
    "Interaction & Community": "Interaction & Fællesskab",
    "Security & Privacy": "Sikkerhed & Privatliv",
    "Clips" : "Clips",
    "Clips, Notes & X-Ray": "Klips, noter & X-Ray",
    "Library & Offline": "Bibliotek & Offline",
    "KuroShorts" : "KuroTubeShorts",
    "Subscriptions & Feed": "Abonnementer & Feed",
    "Time Management & Wellbeing": "Tidspunkt Management & Wellbeing",
    "Getting Started & Navigation": "Getting Startet & Navigation",
    "Study Mode": "Study Tilstand",
    "Study Mode, Series & Circles": "Study Tilstand, Series & Circles",
    "My KuroCoin & Monetization": "My KuroTube & Monetization",
    "Notifications & Digest": "Notifikationer & Digest",
    "Video Playback": "Video Afspilning",
    "Search & Personalization": "Søg & Personalization",
    "Creator Studio": "Skaber Studio",
  },
  seedUsers: {
    adminBio: "Officielle KuroTube Platform administrator. Overseeing fællesskab sikkerhed og stability.",
    creatorBio: "Officielle KuroTube Skaber kanal. Releasing kvalitet indhold hver Saturday!",
    modBio: "KuroTube fællesskab moderator.",
    viewerBio: "Hardcore anime fan & loyal KuroTube seer.",
  },
  demoSeed: {
    deletingProgress: "Removing demo dokumenter i KuroTube...",
    deletingMediaProgress: 'Rydder op i mediefiler i Storage /demo/...',
    deletingDone: "Færdig! Fjernet KuroTube dokumenter og KuroTube /demo/ filer.",
    chapterIntro: "Opening & Intro",
    chapterMain: "Main Scene",
    chapterOutro: "Summary & Outro",
    danmakuSmooth: "Native KuroTube • KuroTube FPS stream er silky smooth!",
    danmakuSync: "Lyd og visuals er perfectly synced!",
    pinnedComment: "Officielle åbn-licensed KuroTube (KuroTube FPS) stream — afspiller smoothly lige away!",
    demoGenerationAborted: "Demo data generation var canceled.",
    preparingUsers: "Forbereder demo seer konto KuroTube/KuroTube: KuroTube",
    preparingChannels: "Forbereder demo kanal KuroTube/KuroTube: KuroTube",
    preparingVideos: "Forbereder video KuroTube/KuroTube: KuroTube...",
    preparingShorts: "Forbereder Short KuroTube/KuroTube: KuroTube...",
    preparingBanners: "Forbereder fremhævede bannere & demo playliste...",
    fillDone: "Færdig! KuroTube 16:9 åbn-source videoer & KuroTube Shorts er ready til se.",
    playlistTitle: "Copyright-Gratis Video Collection: 4K 60fps, 240fps & Animation",
    playlistDesc: "Kuraterede playliste af åbn-source KuroTube 4K films, 240 FPS bevægelse benchmarks, CC-AF MVs, og nature explorations.",
    banners: {
      b1Title: "KuroTube 4K 60fps — CC-AF Åbn Movie",
      b1Subtitle: "Se KuroTube Foundation 3D animation i Ultra HD 4K 60 FPS eller data-saving 360p.",
      b2Title: "Musik Zone: Hyperbubble Synth MV & CC-AF Performances",
      b2Subtitle: "Enjoy officielle Creative Commons analog synthesizer musik videoer med skarpe lyd.",
      b3Title: "240 FPS Bevægelse Lab & 4K World Scenery",
      b3Subtitle: "Benchmark den afspiller med native 240 FPS streams, 4K 50 FPS fractals, og Full HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Velkommen til KuroTube: KuroTube",
    opening: "Opening sequence featuring skarpe visual framing og balanced lyd.",
    mainScene: "Presenting den main scene synchronized nøjagtigt med afspilning.",
    motionClarity: "Notice den bevægelse clarity, farve grading, og smooth scene transitions.",
    adaptivePlayback: "Adaptive afspilning beholder undertekster tightly aligned med hver timestamp.",
    switchTracks: "Skift mellem Demo sporer eller AI translations når som helst fra den undertekst menu.",
    closing: "Approaching den closing segment og summary højdepunkter.",
    thanks: "Tak du for ser KuroTube på KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "EN cyberpunk ocean explorer's expedition gennem sunken tower ruins til recover lost fragments af world memory.",
    serSakuraSynopsis: "EN musical anime series om en electronic synth producer duo blending traditional melodies med moderne beats.",
    ssnAzure1Synopsis: "Den beginning af den descent i den første abyssal zone.",
    ssnAzure2Synopsis: "Confrontation ved den tower core ved 8,000 meters depth.",
    epAz101Title: "Gate af den Blue Ocean",
    epAz101Synopsis: "KuroTube unseals den første ocean tower og discovers en mysterious vocal signal.",
    epAz102Title: "Echoes i den Glass Corridor",
    epAz102Synopsis: "Første encounter med den guardian af den underwater corridor.",
    epAz201Title: "Awakening af den Neon Reactor",
    epAz201Synopsis: "Entering den sekund season med en ny navigation system og twin challenges.",
    epSk101Title: "Første Note i Shibuya",
    epSk101Synopsis: "Debut rooftop stage performance ved dusk.",
    relAzEp3Title: "Symphony af den Deep Current",
    relSkEp2Title: "Spring Night Resonance",
    relAzEp4Title: "Lys ved den Trench's Slut",
    reqJaNote: "Full Japanese undertekster needed med opening dialogue timing.",
    reqIdNote: "Indonesian voiceover dubbing for episode 2 lore narration.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Vælg den dive route for den næste scene:",
    ievChoiceCorridor: "Indtast Glass Corridor (0:14)",
    ievChoiceReactor: "Dive i Neon Reactor (0:02)",
    ievQuizTitle: "Ocean Lore Quiz",
    ievQuizPrompt: "What er den main energy source inde i Deep Azure Tower?",
    ievQuizExplanation: "Den Blue Resonance Core maintains deep-sea pressure stability.",
    ievQuizChoiceA: "Blue Resonance Core",
    ievQuizChoiceB: "Red Volcanic Crystal",
    ievQuizChoiceC: "South Cloud Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Behind den scenes af Episode 02 \"Starlight Journey\": sunset sky coloring og neon glow lighting har nu entered final compositing. Tak du alle for din patience!",
      createdAt: "2h ago",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Den lighting gradients look so alive! Kan ikke vent for den release.",
          time: "1h ago",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Vil there vær en behind-den-scenes breakdown fra den compositing team too?",
          time: "42m ago",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Hjælp us vælg den slut-af-måned special på KuroTube! Den winning mulighed vil gå direkte i production med den studio team næste uge.",
      createdAt: "1d ago",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Live-spørgsmål og svar med animationsteamet", votes: 315 },
        { id: "opt3", label: "3D Character Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "Voted for Akustisk Remix MV! Har havde den originale på gentag.",
          time: "18h ago",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Den baggrund score og opening tema arkiver for \"Neo Tokyo Dream\" er nu tilgængelig i master lyd kvalitet direkte inde i den kanal playlister.",
      createdAt: "4d ago",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Den bass mastering og ambient pads sound crystal ryd på headphones.",
          time: "3d ago",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Passed 1,000 følgere together med den fællesskab! Hver kommentar, piece af feedback, og vis af understøtter fuels vores commitment til independent animation kvalitet.",
      createdAt: "1w ago",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Congrats på den milestone! Beholde creating for den animation fællesskab.",
          time: "5d ago",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Vi er forbereder ny multi-sprog undertekst understøtter for vores classic episode arkiver. Drop nogen sprog requests eller glossary fixes du ønsker tilføjet under.",
      createdAt: "2w ago",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dual-line Indonesian og Japanese undertekster ville vær super helpful for studere!",
          time: "1w ago",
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
      "Kan",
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
      "Ehehehe~ den tickles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "KuroTube loves du! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Tak du for petting me! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Happy! (≧▽≦)♡",
      sad: "Sad... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Full af love! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: daVideos,
  legal: daLegal,
  zones: daZones,
  settingsSchema: daSettingsSchema,
  helpTopics: daHelpTopics,
  catalogs: daCatalogs,
  services: daServices,
  analytics: daAnalytics,
  ui: daUi,
} as const;

export const daDynamic: Record<string, string> = {
  welcomeUser: "Velkommen, KuroTube",
  videosAvailable: "KuroTube videoer tilgængelig",
  downloadedFile: "Downloaded KuroTube",
  externalLinkWarning: "Du er leaving KuroTube for en third-fest site. Lav sure du trust denne domain før entering personlig information eller passwords.",
  channelNoVideosInCategory: "Nej videoer fundet i \"KuroTube\".",
  memoriesWatchedYearsAgoOne: "KuroTube • Indstil KuroTube år ago",
  memoriesWatchedYearsAgoOther: "KuroTube • Indstil KuroTube years ago",
  memoriesYearsAgoGroupOne: "KuroTube År Ago (KuroTube)",
  memoriesYearsAgoGroupOther: "KuroTube Years Ago (KuroTube)",
  memoriesYearsAgoHeaderOne: "KuroTube År Ago • KuroTube",
  memoriesYearsAgoHeaderOther: "KuroTube Years Ago • KuroTube",
  memoriesItemCountOne: "KuroTube memory",
  memoriesItemCountOther: "KuroTube memories",
  wantTo: "Ønsker til KuroTube?",
  stepOf3AccountPersonalization: "Trin KuroTube af 3: Konto Personalization",
  copiedToClipboard: "KuroTube copied til clipboard",
  views: "KuroTube visninger",
  followers: "KuroTube følgere",
  posts: "KuroTube Opslag",
  postsBy: "Opslag af KuroTube",
  voted: "Voted: KuroTube",
  inviteCodeCopied: "Inviter kode KuroTube copied!",
  approved: "KuroTube godkendt.",
  roleChangedTo: "Role ændret til KuroTube.",
  feedUrlCopied: "KuroTube feed URL copied",
  xmlFileDownloaded: "KuroTube XML fil downloaded",
  subscribeRssOrAtomFor: "Abonner RSS eller Atom for KuroTube",
  rssAtomFeed: "RSS & Atom Feed KuroTube",
  totalPublicItems: "Total offentlig elementer: KuroTube",
  xmlPreview: "XML Preview (KuroTube)",
  downloadXml: "Download .KuroTube.xml",
  opmlImportFollowedDuplicateFailed: "OPML Importer: +KuroTube efterfulgt, KuroTube duplicate, KuroTube mislykkedes",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF validation aktiv • Maks. KuroTube outlines per importer",
  extraOutlinesExceededTheLimitAnd: "KuroTube extra outlines exceeded den KuroTube grænse og var skipped.",
  confirmImportChannels: "Bekræft Importer (KuroTube Kanaler)",
  importResultSucceededDuplicateFailed: "Importer Resultat: KuroTube succeeded • KuroTube duplicate • KuroTube mislykkedes",
  retryFailedItems: "Prøv igen KuroTube Mislykkedes Elementer",
  guides: "KuroTube Guides",
  searchFromHelpGuidesEG: "Søg fra KuroTube hjælp guides (e.g. 4K, undertekst, konto, download)...",
  tryChangingYourSearchKeywordOr: "Prøv changing din søg keyword eller vælg en anden kategori fra den KuroTube tilgængelig topics.",
  showAll: "Vis Alle (KuroTube)",
  steps: "KuroTube steps",
  loadMoreRemaining: "Indlæs Mere (KuroTube remaining)",
  kidsProfileCreated: "Børn profil \"KuroTube\" oprettet!",
  uploading: "Uploader KuroTube%",
  links: "KuroTube links",
  swappedWith: "Swapped \"KuroTube\" med \"KuroTube\".",
  shortcutUpdatedTo: "Shortcut opdateret til \"KuroTube\"",
  lowContrast1451: "Low contrast (KuroTube:1 < 4.5:1 WCAG AA).",
  securityScore100: "Sikkerhed Score: KuroTube/100",
  activeSessions: "Aktiv Sessions (KuroTube)",
  youCanChangeYourNicknameAgain: "Du kan skift din kaldenavn igen i KuroTube dag(s).",
  cooldownNoteD: "Cooldown note: KuroTubed",
  saveDateOfBirthAs: "Gem dato af fødsel som \"KuroTube\"?",
  avgMinDaily: "Avg KuroTube min daily",
  everyMin: "Hver KuroTube min",
  getAllYourNotificationsAsA: "Få alle din notifikationer som en daily oversigt ved KuroTube. Tryk til tilpas delivery tidspunkt.",
  silenceNotificationsDuringTapToCustomize: "Silence notifikationer under KuroTube – KuroTube. Tryk til tilpas tidspunkt.",
  currentBrowserPermission: "Current Browser Tilladelse: KuroTube",
  browserNotificationPermission: "Browser notifikation tilladelse: KuroTube",
  cleared: "Cleared KuroTube",
  thisClearsTemporaryThumbnailsSearchCache: "Denne rydder midlertidig thumbnails, søg cache, og runtime caches (~KuroTube). Din gemt offline downloader og konto log ind bliv intact.",
  effectiveCapP: "Effective begræns: KuroTubep",
  removeDownloadedVideoSFromThis: "Fjern KuroTube downloaded video(s) (KuroTube) fra denne enhed? Online bogmærker og playlister bliv intact.",
  feedbackReceivedRefThankYouFor: "Feedback modtaget (Ref: KuroTube). Tak du for helping improve KuroTube!",
  updated: "Opdateret KuroTube",
  muted: "KuroTube lydløs.",
  blocked: "KuroTube blokeret.",
  postIn: "Opslag i KuroTube",
  imageAttachments9: "Billede Attachments (KuroTube/9)",
  pollOptions5: "Poll Muligheder (KuroTube/5)",
  option: "Mulighed KuroTube",
  attachScene: "Attach scene KuroTube",
  scene: "Scene KuroTube",
  startAt: "Start ved KuroTube",
  experimentStatusUpdated: "Experiment status opdateret (KuroTube).",
  passedWithNoCriticalIssuesWarning: "Passed med nej critical issues (KuroTube advarsel(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Aspect/opløsning/contrast heuristics + overlap & KuroTube CPS grænse",
  contributionApprovedAddedAsAnOfficial: "Contribution \"KuroTube\" godkendt & tilføjet som en officielle spor! (+50 EXP for KuroTube)",
  xRayCardApprovedPublished: "X-Ray Kort \"KuroTube\" godkendt & published.",
  editDetails: "Rediger details KuroTube",
  play: "Afspil KuroTube",
  searchLanguagesEnglishIndonesian: "Søg KuroTube+ languages (English, Indonesian, 日本語, العربية...)",
  close: "Luk KuroTube",
  videos: "KuroTube videoer",
  originalVideoLanguageLanguages: "Original Video Sprog (KuroTube+ Languages)",
  lyrics: "Lyrics (KuroTube)",
  dubbing: "KuroTube Dubbing",
  version: "KuroTube Version",
  supports1UpToGlobalLanguages: "Understøtter >1 up til KuroTube+ global languages",
  lyrics_2: "Lyrics (KuroTube)",
  languages: "KuroTube+ languages",
  captionValidationCuesMaxChSec: "Tekstning Validation: KuroTube cues • Maks. KuroTube ch/sec",
  orAutoGenerateAiSubtitlesIn: "Eller auto-generate AI Undertekster i nogen af KuroTube+ languages:",
  generateAiSubtitles: "Generate AI Undertekster (KuroTube)",
  lines: "KuroTube lines",
  previewS: "Preview @ KuroTubes",
  tipUploadRepeatedlyToAddUp: "Tip: Upload gentagne gange til tilføj up til KuroTube+ languages, eller vælg multiple filer ved once (suffixes synes godt om ",
  tipAddVideoVersionsInUp: "Tip: Tilføj video versions i up til KuroTube+ languages eller upload multiple filer ved once.",
  attachedTracks: "Attached Sporer (KuroTube)",
  deleteTrack: "Slet spor KuroTube",
  uploadThumbnailsForUpToViewer: 'Upload miniaturer til op til {WORLD_LANGUAGESCount}+ seersprog (Valgfri)',
  uploadYourOwnCustomThumbnailImages: "Upload din own brugerdefineret thumbnail billeder per sprog (up til KuroTube+ global languages). Thumbnails i den feed & afspiller automatisk match den seer's app eller enhed sprog.",
  addLanguageThumbnailAttached: "Tilføj Sprog Thumbnail (KuroTube attached)",
  replaceThumbnailImage: "Replace Thumbnail Billede (KuroTube)",
  thumbnailTranslations: "Thumbnail Translations (KuroTube)",
  replaceImage: "Replace KuroTube billede",
  deleteThumbnailTranslation: "Slet thumbnail oversættelse KuroTube",
  noActiveWebhookIsSubscribedTo: "Nej aktiv webhook er abonneret til KuroTube.",
  webhookSDelivered: "KuroTube webhook(s) delivered.",
  uploading_2: "Uploader KuroTube%...",
  isLiveNow: "KuroTube er live nu!",
  visibilityUpdatedForVideos: "Synlighed opdateret for KuroTube videoer",
  zoneUpdatedForVideos: "Zone opdateret for KuroTube videoer",
  videosDeleted: "KuroTube videoer slettet",
  select: "Vælg KuroTube",
  deleteText: "Slet KuroTube",
  commentsOnYourVideos: "Kommentarer på Dine videoer (KuroTube)",
  danmakuOnYourVideos: "Danmaku på Dine videoer (KuroTube)",
  yourPlaylists: "Din Playlists (KuroTube)",
  deletePlaylist: "Slet playliste KuroTube",
  communityPosts: "Fællesskab Opslag (KuroTube)",
  seriesCreated: "Series \"KuroTube\" oprettet!",
  seasonAdded: "Season KuroTube tilføjet!",
  seasonTitle: "Season KuroTube titel",
  remixFrom: "Remix fra KuroTubeKuroTubeKuroTube",
  audioSpeedX: "Lyd: KuroTube (KuroTube) • Hastighed KuroTubex",
  remixOf: "Remix af KuroTube",
  shortsDurationSeconds15To180: "Shorts duration KuroTube sekunder (15 til 180 sekunder)",
  uploadIsReadyToEditDetails: "Upload \"KuroTube\" er ready til rediger details",
  uploadSPausedTapResumeTo: "KuroTube upload(s) sat på pause. Tryk Genoptag til fortsæt gemt chunks.",
  languageThumbnailReadyToSave: "Sprog thumbnail (KuroTube) ready til gem",
  languageThumbnailsReadyToSave: "KuroTube sprog thumbnails ready til gem",
  thumbnailTranslationRemoved: "Thumbnail oversættelse (KuroTube) fjernet",
  playlistCreated: "Playliste \"KuroTube\" oprettet",
  trackAdded: "KuroTube spor \"KuroTube\" tilføjet",
  lyricsTrackSaved: "Lyrics spor \"KuroTube\" gemt!",
  audioDescription: "Lyd Beskrivelse KuroTube",
  signLanguage: "Log Sprog KuroTube",
  multiLanguageTracksAdded: "KuroTube multi-sprog KuroTube sporer tilføjet",
  aiSubtitlesGenerated: "AI undertekster (KuroTube) generated",
  more: "KuroTube (+KuroTube mere)",
  tags: "Tags (KuroTube)",
  mentioning: "Mentioning KuroTube",
  sponsoredBy: "Sponsored af KuroTube",
  multiLanguage: "Multi-sprog (KuroTube+)",
  subtitles: "KuroTube undertekster (KuroTube)",
  tracks: "KuroTube sporer (KuroTube)",
  videos_2: "KuroTube videoer (KuroTube)",
  languages_2: "KuroTube languages (KuroTube)",
  chapters: "KuroTube kapitler • KuroTube",
  cardsEndScreens: "KuroTube cards • KuroTube slut screens",
  criticalIssuesBlockingPublish: "KuroTube critical issues blocking udgiv",
  warnings: "KuroTube advarsler KuroTube",
  cardPublishedToXRay: "Kort \"KuroTube\" published til X-Ray!",
  endSecondsMaxS: "Slut (sekunder, maks. KuroTubes)",
  activeChapters: "Aktiv Kapitler (KuroTube)",
  communitySuggestions: "Fællesskab Suggestions (KuroTube)",
  playlistCreatedVideoSaved: "Playliste \"KuroTube\" oprettet & video gemt!",
  scanWithAPhoneCameraTo: "Scan med en telefon kamera til åbn den video direkteKuroTube.",
  sendReaction: "Send KuroTube reaktion",
  capacityParticipantsMinToTalk: "Capacity KuroTube/KuroTube participants (min KuroTube til tal)",
  microphone: "Microphone KuroTube",
  waitingForOtherParticipantsToJoin: "Venter for anden participants til deltag (min KuroTube participants for aktiv kalde).",
  doneDemoVideosShortsCreated: "Færdig! KuroTube demo videoer & KuroTube Shorts oprettet.",
  demoDocsFilesDeleted: "KuroTube demo docs & KuroTube filer slettet.",
  feedbackStatusUpdatedTo: "Feedback status opdateret til \"KuroTube\".",
  videoPublished: "Video \"KuroTube\" published!",
  olderDemoVideosDetectedPress: "KuroTube older demo videoer detected. Tryk ",
  filterShopItems: "Filtrer KuroTube shop elementer...",
  unfollowed: "Unfollowed KuroTube",
  following: "Følger KuroTube",
  playing: "Afspiller: KuroTube",
  playingShort: "Afspiller Short: KuroTube",
  videoDownloadedPToOfflineLibrary: 'Video downloadet ({effectivePx}p) til offline-bibliotek!',
  membersOwner: "KuroTube medlemmer • #KuroTube • Ejer: KuroTube",
  shareAPostIn: "Del en opslag i KuroTube...",
  writeAMessageSlowModeS: "Skriv en besked (slow tilstand KuroTubes)...",
  roomCreated: "Rum #KuroTube oprettet!",
  circleCreated: "Cirkel \"KuroTube\" oprettet!",
  membersPosts: "KuroTube medlemmer • KuroTube opslag • #KuroTube",
  likeClip: "Synes godt om clip KuroTube",
  shareClip: "Del clip KuroTube",
  deleteClip: "Slet clip KuroTube",
  removedFromOfflineStorage: "\"KuroTube\" fjernet fra offline storage",
  playingAllOfflineVideosVideos: "Afspiller alle offline videoer (KuroTube videoer)",
  offlineSuggestionsMatchingYourQualityPreference: "Offline suggestions der matcher din kvalitet preference (KuroTubep)",
  allOfflineVideosWillBeRemoved: "Alle KuroTube offline videoer (KuroTube) vil vær fjernet fra local storage på denne enhed.",
  noTopicsMatchedTryAnotherKeyword: "Nej topics matched \"KuroTube\". Prøv en anden keyword, gennemse alle guides, eller brug den kontakt form under.",
  browseAllTopics: "Gennemse Alle Topics (KuroTube)",
  browseAllKurotubeHelpGuides: "Gennemse Alle KuroTube KuroTube Hjælp Guides",
  exploreFullscreenDirectoryWithCategoryFilters: "Udforsk fullscreen directory med KuroTube kategori filtre og instant søg",
  reportSavedRefThankYou: "Rapporter gemt (Ref: KuroTube). Tak du!",
  guideSteps: "KuroTube guide steps",
  step: "Trin KuroTube: KuroTube",
  relatedTopicsIn: "Related Topics i KuroTube",
  noNonDemoActivityHistoryYet: "Nej non-demo aktivitet historik yet i KuroTube. Se originale uploaded videoer, opret klip, eller gem notes til automatisk fill din KuroTubeWrapped.",
  versionUpdated: "Version KuroTube · Opdateret KuroTube",
  memoriesFromPastYearS: "KuroTube memories fra KuroTube past år(s)",
  noMemoriesForYet: "Nej memories for KuroTube yet",
  noMemoriesInThisCategoryFor: "Nej memories i denne kategori for KuroTube.",
  memoryCardPreview: "Memory Kort Preview KuroTube",
  blocked_2: "KuroTube blokeret.",
  notificationsFromMuted: "Notifikationer fra \"KuroTube\" lydløs",
  channelRuleForUpdated: "Kanal regel for KuroTube opdateret.",
  noNotificationsFoundFor: "Nej notifikationer fundet for \"KuroTube\".",
  muteNotifications: "Slå lyd fra KuroTube notifikationer",
  hiddenVideos: "Skjult Videoer (KuroTube)",
  hiddenPlaylists: "Skjult Playlists (KuroTube)",
  backTo: "Tilbage til KuroTube",
  duetFrom: "Duet fra KuroTube",
  comments: "Kommentarer (KuroTube)",
  maximumSourceResolution: "Maksimal source opløsning (KuroTube×KuroTube)",
  selectVideoFor: "Vælg video for KuroTube",
  pause: "Pause KuroTube",
  unmute: "Slå lyd til KuroTube",
  speed: "Hastighed KuroTube",
  mascotAnimation: "Mascot Animation KuroTube",
  expressionSelected: "Expression valgt: KuroTube",
  postsDiscussingThisTopic: "KuroTube opslag discussing denne topic",
  noPostsYetFor: "Nej opslag yet for #KuroTube",
  beTheFirstToStartA: "Be den første til start en discussion med #KuroTube.",
  limitM: "Grænse KuroTubem",
  dailyLimitOfMinutesReachedToday: "Daily grænse af KuroTube minutter reached i dag. Overveje taking en kort pause.",
  gentleReminderAfterExceedingDailyDuration: "Gentle påmindelse efter exceeding daily duration (KuroTube min)",
  kuroBreakReminderMin: "KuroTube Pause Påmindelse (KuroTube min)",
  switchedTo: "Switched til @KuroTube (KuroTube)",
  role: "Role @KuroTube -> KuroTube",
  deleteDocument: "Slet document KuroTube?",
  collectionIsEmpty: "Collection \"KuroTube\" er tom.",
  inbox: "Indbakke (KuroTube)",
  invalidTimestampOnLine: "Ugyldig timestamp på line \"KuroTube\".",
  linesExceedTheReadingSpeedThreshold: "KuroTube lines exceed den reading hastighed threshold af KuroTube chars/sec (maks. KuroTube chars/sec).",
  aRequestForThisVideoAlready: "EN KuroTube anmodning (KuroTube) for Denne video already exists på den board.",
  thisRequestIsCurrentlyBeingWorked: "Denne anmodning er currently bliver worked på af KuroTube.",
  requestTimedOutAfterMs: "Anmodning timed out efter KuroTubems",
  attemptLimitReachedDeliveryMovedTo: "Forsøg grænse (KuroTube/KuroTube) reached — delivery moved til Dead Letter status.",
  requiresAtLeastLevelToUnlock: "Kræver ved least Niveau KuroTube til låse op denne item.",
  accountTemporarilyLockedDueToToo: "Konto midlertidigt låst due til too mange mislykkedes forsøg. Venligst prøv igen i KuroTube minutter.",
  tooManyFailedAttemptsAccountLocked: "Too mange mislykkedes forsøg. Konto låst for KuroTube minutter.",
  incorrectPasswordRemainingAttempts: "Incorrect adgangskode. Remaining forsøg: KuroTube",
  usernameIsAlreadyTakenPleaseChoose: "Brugernavn @KuroTube er already taken. Venligst vælg another brugernavn.",
  emailIsAlreadyRegisteredPleaseSign: "E-mail KuroTube er already registreret. Venligst Log ind eller brug en anden e-mail.",
  usernameIsAlreadyTaken: "Brugernavn @KuroTube er already taken.",
  securityPolicyAccessDeniedOn: "[Sikkerhed Politik] Adgang afvist på KuroTube:KuroTube - KuroTube",
  documentSizeKbExceedsTheKb: "Document størrelse (KuroTube KB) exceeds den KuroTube KB grænse",
  roleDoesNotHavePermissionFor: "Role 'KuroTube' gør ikke har tilladelse for action 'KuroTube'",
  totpVerificationTemporarilyLockedMinUse: "TOTP bekræftelse midlertidigt låst (KuroTube min). Brug en Passkey eller Gendannelse Kode.",
  kurotubeReleaseScheduleForEpisode: "KuroTube release tidsplan for KuroTube Episode KuroTube",
  repostedSPost: "Reposted @KuroTube's opslag",
  officialCommunityForFans: "Officielle fællesskab for KuroTube fans.",
  youAreMutedInThisCircle: "Du er lydløs i denne Cirkel (KuroTube min remaining).",
  messageContainsABlockedWordIn: "Besked indeholder en blokeret ord i denne Cirkel (KuroTube).",
  slowModeEnabledSWaitS: "Slow tilstand aktiveret (KuroTubes). Vent KuroTubes mere.",
  yourAppealWasApproved: "Din anke var godkendt (KuroTube).",
  yourAccountIsCurrentlySuspendedSubmit: "Din konto er currently suspenderet (KuroTube). Send en anke i den Anker fane.",
  pleaseSelectAValidFile: "Vælg venligst en gyldig KuroTube fil.",
  invalidTimezone: "Ugyldig timezone: KuroTube",
  uploadedBy: "KuroTube — Uploaded af KuroTube.",
  commentExceedsTheLevelCharacterLimit: "Kommentar exceeds den Niveau KuroTube tegn grænse (KuroTube/KuroTube chars). Increase din EXP Niveau for longer kommentarer.",
  multiPartSeriesParts: "Multi-Part Series (KuroTube Parts)",
  endTimeSExceedsVideoDuration: "Slut tidspunkt (KuroTubes) exceeds video duration (KuroTubes).",
  timeRangeOverlapsWithOtherCard: "Tidspunkt range overlaps med KuroTube anden kort(s) (KuroTube).",
  viewAllDetails: "Se alle KuroTube details",
  playingAllVideos: "Afspiller alle (KuroTube videoer)",
  videoDownloadedPToOfflineCollection: 'Video downloadet ({effectivePx}p) til offline-samling!',
  m: "KuroTubeM",
  k: "KuroTubeK",
  hrs: "KuroTube hrs",
  mAgo: "KuroTubem ago",
  hAgo: "KuroTubeh ago",
  dAgo: "KuroTubed ago",
  wAgo: "KuroTubew ago",
  moAgo: "KuroTubemo ago",
  helloEveryoneWelcomeToTheOfficial: "Hej everyone! Velkommen til den officielle KuroTube fællesskab space. Del din episode ideas eller favorit topics here!",
  seekS: "Søg -/+ KuroTubes",
  unlocked: "KuroTube/KuroTube Låst op",
  all: "Alle (KuroTube)",
  unlocked_2: "Låst op (KuroTube)",
  unlockedOn: "Låst op på KuroTube",
  pinToProfileShowcase3: "Fastgør til Profil Showcase (KuroTube/3)",
  day: "DAG KuroTube",
  d: "DKuroTube",
  claimDayReward: "Claim Dag KuroTube Belønning",
  lvDanmaku: "Lv.KuroTube Danmaku!",
  previewColor: "Preview farve KuroTube",
  missions: "KuroTube Missions",
  switchedTo_2: "Switched til KuroTube!",
  switchedToProfile: "Switched til profil: KuroTube",
  profilesInThisAccount: "Profiler i Denne Konto (KuroTube)",
  kuroRecommends: "KuroTube recommends: \"KuroTube\"!",
  kuroMood: "KuroTube mood: KuroTube",
  activeWatchSessionM: "Aktiv se session: KuroTubem",
  pet: "Pet (KuroTube)",
  levelExp: "Niveau KuroTube EXP",
  enterPinForToUnlock: "Indtast FASTGØR for KuroTube til låse op",
  sLoopReadyToSave: "KuroTubes gentag (KuroTube) ready til gem!",
  sMax5s: "KuroTubes (maks. 5s)",
  recordingLoop: "Recording Gentag... KuroTube%",
  recordSLoop: "Record KuroTubes Gentag",
  save: "Gem KuroTube",
  sClipIsReadyToShare: "KuroTubes clip (KuroTube - KuroTube) er ready til del!",
  imageAttached: "KuroTube Billede Attached",
  revealAll: "Reveal Alle (KuroTube)",
  scheduledTimeCapsules: "Scheduled Tidspunkt Capsules (KuroTube)",
  totalReplies: "Total KuroTube Svar",
  contributionSubmittedForCreatorReview: "KuroTube contribution (KuroTube) submitted for skaber gennemgå!",
  votedFor: "Voted for \"KuroTube\"",
  playReel: "Afspil Reel (KuroTube)",
  clipByLikes: "Clip af KuroTube • KuroTube synes godt om",
  step_2: "Trin KuroTube",
  switchedToInstrumentalTrack: "Switched til instrumental spor: KuroTube",
  totalEpisodes: "Total KuroTube episoder",
  bookmarkLabelAt: "Bogmærke label ved KuroTube",
  selectColor: "Vælg farve KuroTube",
  writeMarkdownNoteAtBoldCode: "Skriv Markdown note ved KuroTube... (**bold**, `kode`, - liste)",
  qrCodeFor: "QR Kode for KuroTube",
  by: "af KuroTube",
  showingInfoAt: "Showing info ved KuroTube",
  infoCardsAcrossThisVideo: "KuroTube info cards på tværs af Denne video",
  all_2: "Alle (KuroTube)",
  kFollowers: "KuroTubeK følgere",
  resume: "Genoptag KuroTube",
  watched: "KuroTube% indstil",
  importCompletePlaylistsChannels: "Importer fuldført: +KuroTube playlister, +KuroTube kanaler",
  playlistCreated_2: "Playliste \"KuroTube\" oprettet!",
  releases: "KuroTube Releases • KuroTube",
  noScheduledEpisodesFor: "Nej planlagt episoder for KuroTube.",
  frameOwnedBonusCoins: " (Frame owned: +KuroTube bonus Mønter)",
  dayCheckInCoinsExp: "Dag KuroTube Tjek-I! +KuroTube Mønter, +KuroTube EXPKuroTubeKuroTube",
  missionClaimedCoinsExp: "Mission claimed! +KuroTube Mønter & +KuroTube EXP",
  showcaseUpdated3: "Showcase opdateret (KuroTube/3)",
  searchResults: "Søg resultater: \"KuroTube\"",
  resultsFoundAcrossTitleDescriptionTags: "KuroTube resultater fundet (på tværs af titel, beskrivelse, tags, og kanal navn)",
  rated10: "Rated KuroTube/10!",
  watchEp: "Se Ep KuroTube",
  yourCurrentRating10: "Din current rating: KuroTube/10",
  purchasedWithVirtualCoins: "Købt \"KuroTube\" med Virtuelle Mønter!",
  activated: "Activated \"KuroTube\"!KuroTube",
  collectionItems: "Collection: KuroTube / KuroTube elementer",
  streakShieldXArmed: "Streak Shield: KuroTubex Armed",
  activeX: "Aktiv xKuroTube",
  armedX: "Armed xKuroTube",
  buyMoreX: "Købe Mere (KuroTubex)",
  loadMoreRemaining_2: "Indlæs Mere (KuroTube remaining)",
  sentStickerX: "Sendt \"KuroTube\" sticker (KuroTubex)",
  ownedX: "Owned: KuroTubex",
  active: "Aktiv (KuroTube)",
  useX: "Brug (KuroTubex)",
  youVeWatchedMinutesOfShorts: "Du've indstil KuroTube minutter af Shorts i dag (grænse: KuroTube min).",
  mobileDataActiveCappedAtP: "Mobil data aktiv · Capped ved KuroTubep",
  intervalDEf: "Interval KuroTubed • EF KuroTube",
  mViews: "KuroTubeM visninger",
  kViews: "KuroTubeK visninger",
  views_2: "KuroTube visninger",
  following_2: "Følger KuroTube!",
  unfollowed_2: "Unfollowed KuroTube",
  manage: "Administrer KuroTube",
  dailyLimitOfMinReachedMin: "Daily grænse af KuroTube min reached (KuroTube min i dag). Overveje taking en kort pause.",
  playbackPreferencesRememberedFor: "Afspilning indstillinger remembered for KuroTube",
  remotePlaybackReadyTapBelowTo: "Remote Afspilning ready (KuroTube). Tryk under til vælg en target skærm.",
  savedOffline: "Gemt offline (KuroTube)",
  spoilerDanmakuHiddenShow: "KuroTube Spoiler Danmaku skjult • Vis",
  fastReadCps: "Fast læst • KuroTube cps",
  skipped: "Skipped KuroTube",
  resumedFrom: "Resumed fra KuroTube",
  sleepTimerSetForMin: "Søvn timer indstil for KuroTube min",
  kuroAudioFxProfileSavedWeb: "KuroTube Lyd FX: KuroTube (profil gemt; Web Lyd EQ aktiv på local streams)",
  kuroAudioFx: "KuroTube Lyd FX: KuroTube",
  subtitles_2: "Undertekster: KuroTube",
  aiSubtitles: "AI Undertekster: KuroTube",
  pathMap: "Path Map (KuroTube)",
  sendDanmuAt: "Send danmu ved KuroTube...",
  blocked_3: "KuroTube blokeret",
  muted_2: "KuroTube lydløs",
  clippedByFromOriginalVideo: "clipped af KuroTube fra originale video",
  following_3: "Følger KuroTube",
  streamingOverCellularPEnableData: "Streaming over cellular (KuroTubep). Aktiver Data Saving i Indstillinger til conserve mobil data.",
  messagesHeldForModeratorReviewS10: "KuroTube beskeder held for moderator gennemgå (S10-01).",
  by_2: "af KuroTube",
  reportTrack: "Rapporter spor KuroTube",
  allZones: "Alle Zones (KuroTube)",
  topZone: "Top KuroTube Zone",
  zone: "KuroTube Zone",
  seriesInZone: "Series i KuroTube Zone",
  circlesInZone: "Circles i KuroTube Zone",
  twoStepVerificationPassedWelcomeBack: "Two-trin bekræftelse passed. Velkommen tilbage, KuroTube!",
  signedInWithGoogleAs: "Signed i med Google som KuroTube!",
  welcomeBackToKurotube: "Velkommen tilbage til KuroTube, KuroTube!",
  clipYouMadeFrom: "Clip du lavet fra KuroTube",
  favoriteClipFrom: "Favorit clip fra KuroTube",
  badgeExp: "Badge +KuroTube EXP",
  totalMemoriesSavedOnKurotube: "Total KuroTube memories gemt på KuroTube",
  invalidIanaTimeZoneValidExample: "Ugyldig IANA tidspunkt zone: \"KuroTube\". Gyldig eksempel: Asia/Jakarta.",
  from: "KuroTube KuroTube fra KuroTube",
  noNewUpdatesForDigest: "Nej ny opdaterer for KuroTube oversigt (KuroTube).",
  updatesFromChannels: "KuroTube opdaterer fra KuroTube kanaler (KuroTube).",
  digestUpdates: "KuroTube Digest: KuroTube opdaterer",
  dHM: "KuroTubed KuroTubeh KuroTubem",
  hMS: "KuroTubeh KuroTubem KuroTubes",
  mS: "KuroTubem KuroTubes",
  mAgo_2: "KuroTubem ago",
  hAgo_2: "KuroTubeh ago",
  dAgo_2: "KuroTubed ago",
  wAgo_2: "KuroTubew ago",
  moAgo_2: "KuroTubemo ago",
  yAgo: "KuroTubey ago",
  minsHrs: "KuroTube mins (KuroTube hrs)",
  daysVideos: "KuroTube dage • KuroTube videoer",
  clipsNotes: "KuroTube klip • KuroTube notes",
  views_3: "KuroTube visninger",
  mSubscribers: "KuroTubeM abonnenter",
  kSubscribers: "KuroTubeK abonnenter",
  subscribers: "KuroTube abonnenter",
  formatNotSupportedMedia: "Format \"KuroTube\" er ikke supported. Brug MP4, WebM, MOV, MKV, eller M4V.",
  fileZeroBytesMedia: "Fil \"KuroTube\" er 0 bytes eller corrupted.",
  fileSizeExceedsLimitMedia: "Størrelse af \"KuroTube\" (KuroTube) exceeds den KuroTube upload grænse.",
  fileAlreadyInQueueMedia: "Fil \"KuroTube\" med den samme størrelse er already i den sætte i kø.",
  etaSecondsLeft: "KuroTubes left",
  etaMinsSecs: "KuroTubem KuroTubes",
  etaHoursMins: "KuroTubeh KuroTubem",
  studyVocabAlreadyExists: "\"KuroTube\" already exists — notes & context opdateret!",
  studyVocabSaved: "\"KuroTube\" gemt til Vocabulary & Flashcards!",
};

export const daPhrases = {
  navigation: {
    msg_1Champion: "#1 Champion",
    msg_12ZoneCategories: "12 Zone Kategorier",
    adminDashboard: "Administrator Dashboard",
    adminPanel: "Administrator Panel",
    adminPanelUpload: "Administrator Panel & Upload",
    allCircles: "Alle Circles →",
    allSeries: "Alle Series →",
    allZones: "Alle Zones",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat bekræftet & respects privatliv opt-out indstillinger.",
    backFromSearch: "Tilbage fra søg",
    bedtimeMode: "Bedtime Tilstand",
    bottomNavigationError: "Bottom Navigation Fejl",
    channelProfile: "Kanal & Profil",
    closeIncognitoInfo: "Luk incognito info",
    creatorStudio: "Skaber Studio",
    creatorsLikes: "Skabere (Synes godt om)",
    creatorsViews: "Skabere (Visninger)",
    demoSeederModerationBanners: "Demo Seeder, Moderering & Banners",
    drawerMenuError: "Drawer Menu Fejl",
    exitIncognitoMode: "Exit Inkognito Tilstand",
    exitedIncognitoMode: "Exited Inkognito Tilstand",
    explore: "Udforsk",
    explore12CuratedContentCategoriesTop: "Udforsk 12 curated indhold kategorier & top leaderboards.",
    failedToLoadPage: "Mislykkedes til Indlæs Page",
    gamificationOverlayError: "Gamification Overlay Fejl",
    guest: "Gæst",
    guestMode: "Gæst Tilstand",
    headerError: "Header Fejl",
    incognito: "Inkognito",
    incognitoModeActive: "Inkognito Tilstand Aktiv",
    incognitoModeStatus: "Inkognito Tilstand Status",
    introSplashError: "Intro Splash Fejl",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Musik & Creative Video",
    kurotubeHome: "KuroTube Forside",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Local data & e-mail inspector",
    mainNavigation: "Main Navigation",
    manageVideosBranding: "Administrer videoer & branding",
    memories: "Memories",
    messages: "Beskeder",
    miniplayerError: "Miniplayer Fejl",
    monthly: "Monthly",
    mostCommented: "Mest Commented",
    multiAccountKidsProfile: "Multi-konto & Børn Profil",
    myNotes: "My Notes",
    navigationDrawer: "Navigation Drawer",
    noVerifiedLeaderboardEntriesForThis: "Nej bekræftet leaderboard entries for denne filtrer yet.",
    noVideosAvailableToRankIn: "Nej videoer tilgængelig til rank i denne kategori yet.",
    noVideosFoundInThisSub: "Nej videoer fundet i denne sub-kategori yet.",
    openMessages: "Åbn Beskeder",
    openNavigationDrawer: "Åbn Navigation Drawer",
    openNotifications: "Åbn Notifikationer",
    openZone: "Åbn Zone",
    privacySettings: "Privatliv Indstillinger",
    profile: "Profil",
    rankings: "Rankings",
    releaseSchedule: "Release Tidsplan",
    removeHistory: "Fjern historik",
    searchHistory: "Søg Historik",
    searchSuggestions: "Søg Suggestions",
    skipToMainContent: "Spring over til main indhold",
    subCategories: "sub-kategorier",
    switchText: "Skift",
    system: "System",
    timeManagement: "Tidspunkt Management",
    topVideos: "Top Videoer",
    topZoneSeries: "Top Zone Series",
    trackContributions: "Spor Contributions",
    trackTopScoringVideosAcrossAll: "Spor top scoring videoer på tværs af alle 12 zones",
    trendingSearches: "Trending Søger",
    uploadAiSubtitlesAnalytics: "Upload, AI-undertekster & analyser",
    userProfileMenu: "Bruger Profil Menu",
    videosFound: "videoer fundet",
    viewHub: "Vis Hub",
    viewWeeklyTopRankings: "Vis Weekly Top Rankings",
    viewersExp: "Viewers (EXP)",
    youHaveSignedOutOfYour: "Du har signed out af Din konto.",
    yourCollection: "Din Collection",
    zonesRankings: "Zones & Rankings",
  },
  settings: {
    current: "(Current)",
    msg_2faSessionsPin: "2FA, sessions, FASTGØR",
    msg_48DigitPin: "4–8 digit FASTGØR",
    msg_5BandCustomEqualizerDb: "5-Band Brugerdefineret Equalizer (dB)",
    msg_6DigitCode: "6-digit kode",
    msg_7Days: "7 Dage",
    msg_7DayWatchActivity: "7-Dag Se Aktivitet",
    aboutAiDubbing: "Om AI Dubbing",
    aboutAiTranslation: "Om AI Oversættelse",
    aboutKurotube: "Om KuroTube",
    accentColor: "Accent Farve",
    accessibility: "Accessibility",
    accessibilityPlayer: "Accessibility afspiller",
    accountSubProfiles: "Konto & Sub-Profiles",
    accountWellbeing: "Konto & Wellbeing",
    accountDataExported: "Konto data exported",
    accountSecurity: "Konto Sikkerhed",
    accountSecurityNotification: "Konto sikkerhed notifikation",
    accountUnblocked: "Konto unblocked",
    activeDaysVideos: "AKTIV DAGE & VIDEOER",
    activeMode: "Aktiv tilstand:",
    activityOnMyChannel: "Aktivitet på my kanal",
    activityOnMyComments: "Aktivitet på my kommentarer",
    add: "Tilføj",
    addAShortBio: "Tilføj en kort bio...",
    addBlockedKeyword: "Tilføj blokeret keyword...",
    addPasskey: "Tilføj Passkey",
    addToVault: "Tilføj til Vault",
    admin: "Administrator",
    advancedSettings: "Avanceret Indstillinger",
    advancedSettingsHdrFps: "Avanceret Indstillinger (HDR & FPS)",
    after10Seconds: "Efter 10 sekunder",
    after30Seconds: "Efter 30 sekunder",
    after5Seconds: "Efter 5 sekunder",
    afterAddingMessagesContainingBlockedWords: "Efter adding, beskeder containing blokeret ord vil nej longer vær accepteret",
    afterEnablingMessagesFromNonFollowers: "Efter enabling, beskeder fra non-følgere vil vær folded i den non-følger beskeder mappe",
    afterEnablingOnlyReceivePrivateMessages: "Efter enabling, only modtag privat beskeder, danmu, og kommentarer fra fulgte brugere, og nej longer modtag @ mentions.",
    afterTurningOffTheAppHomepage: "Efter turning off, den App forside vil nej longer visning numeric påmindelser.",
    aiTranslation: "AI Oversættelse",
    all: "Alle",
    allBlockedAccountsUnblocked: "Alle blokeret konti unblocked",
    allNotes: "Alle Notes",
    allOfflineDownloadsDeleted: "Alle offline downloader slettet.",
    allResolutions: "Alle Resolutions",
    allVideosAreAlreadyInThe: "Alle videoer er already i den Vault.",
    allowTimelineReactionsAndStickerResponses: "Tillad tidslinje reaktioner og sticker responses på din kommentarer",
    alwaysAutoPlay: "Always Auto-Afspil",
    alwaysShowCaptionsWhenAvailable: "Always vis tekstning når tilgængelig",
    alwaysTranslatePosts: "Always translate opslag",
    alwaysZoomSoThatVideosFill: "Always zoom so den videoer fill den skærm i fuld skærm",
    animeDramaUpdateReminders: "Anime/drama opdater påmindelser",
    antiHarassmentInteraction: "Anti-Chikane & Interaction",
    appSharingPreferences: "App & Sharing Indstillinger",
    appLanguage: "App Sprog",
    appLockPin: "App Lock FASTGØR",
    appLockPinSaved: "App Lock FASTGØR gemt",
    appearanceThemeStudio: "Udseende & Tema Studio",
    appliesToDoubleTapLeftRight: "Anvender til dobbelt-tryk left/lige gestures og keyboard søg arrows (5–60 sekunder).",
    applyForCertification: "Anvend for Certificering",
    asc: "Asc",
    aspectRatio: "Aspect Ratio",
    attachDiagnosticLogSummary: "Attach diagnostic log summary",
    attachScreenshot: "Attach Screenshot",
    attachedScreenshotPreview: "Attached screenshot preview",
    audioSoundEffects: "Lyd & Sound Effects",
    audioDescription: "Lyd Beskrivelse",
    audioMode: "Lyd Tilstand",
    audioQuality: "Lyd kvalitet",
    audioOnlyBandwidthMode: "Lyd-Kun Bandwidth Tilstand",
    auditEntries: "Audit entries",
    autoHighQualityOnWiFi: "Auto (Høj kvalitet på Wi-Fi, normal på mobil data)",
    autoFpsWatchdogGuard: "Auto FPS Watchdog Beskyttelse",
    autoFixContrast: "Auto-fix Contrast",
    autoFullscreenOnVideoPage: "Auto-fullscreen på video page",
    autoFullscreenPlaybackOnVideoPage: "Auto-fullscreen afspilning på video page",
    autoPlayNext: "Auto-afspil Næste",
    autoPlayOnVideoPage: "Auto-afspil på video page",
    autoPlaySingleColumnVideosIn: "Auto-afspil enkelt-kolonne videoer i dynamisk/aktivitet pages",
    autoPlayUnderMobileData: "Auto-Afspil under mobil data",
    autoPrepareInstallationPackagesOnWi: "Auto-Prepare Installation Packages på Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Automatisk justerer indstillinger til gem mobil data",
    automaticallyOpensAMiniWindowWhen: "Automatisk åbner en mini vindue når switching out af den app til fortsæt afspiller videoer/live streams",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Automatisk translates video titles, descriptions, og opslag i din chosen App Sprog når supported.",
    autoplayNextVideo: "Autoplay næste video",
    autoplaySettings: "Autoplay Indstillinger",
    availableStorage: "Tilgængelig storage",
    availableStorageUsed: "Tilgængelig storage brugt",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar cropped og opdateret",
    avatarRemoved: "Avatar fjernet",
    back: "Tilbage",
    backToHelpPolicy: "Tilbage til Hjælp & Politik",
    backToResolution: "Tilbage til opløsning",
    backToSettings: "Tilbage til indstillinger",
    backToSettings_2: "Tilbage til Indstillinger",
    backgroundPlay: "Background Afspil",
    backgroundPlayback: "Background Afspilning",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Bedtime Tilstand (Dim UI & Pause Autoplay)",
    bedtimeScheduleSaved: "Bedtime tidsplan gemt",
    bedtimeSnoozedFor10Minutes: "Bedtime snoozed for 10 minutter",
    bilingualSubtitles: "Bilingual Undertekster",
    bio: "Bio",
    bioSaved: "Bio gemt",
    blocked: "Blokeret",
    blocklist: "Blokliste",
    blueYellowFilter: "Blue/Yellow filtrer",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Blur episode spoilers & danmaku plot leaks automatisk.",
    breakTimeLimits: "Pause & tidspunkt limits",
    breakReminderInterval: "Pause påmindelse interval",
    breakReminderUpdated: "Pause påmindelse opdateret",
    buildLoyaltyPointsDuringBroadcastsTo: "Bygge loyalty point under broadcasts til climb den kanal supporter board og vis tier badges. Disabling denne skjuler din rank og låst op badges.",
    bypassesDnd: "Bypasses DND",
    cacheDownloads: "Cache & downloader",
    cancel: "Annuller",
    canvasIsUnavailable: "Canvas er utilgængelig.",
    captionFileContentIsEmpty: "Tekstning fil indhold er tom.",
    captionFontSize: "Tekstning Font Størrelse",
    capture: "Capture",
    castExternalPlayback: "Cast & Eksterne Afspilning",
    castToTvExternalDisplay: "Cast til TV / Eksterne Visning",
    category: "Kategori",
    centerOfImage: "Center af billede",
    certificationRequestSubmittedForReview: "Certificering anmodning submitted for gennemgå.",
    changePassword: "Skift Adgangskode",
    channel: "Kanal",
    channelSettings: "Kanal indstillinger",
    charging: "Charging",
    chartRange: "Chart range",
    chatMessages: "Chat beskeder",
    checkForUpdates: "Tjek for Opdaterer",
    checkingAppLockStatus: "Checking App Lock status...",
    chooseDemoDubbingEmbeddedAudioTrack: "Vælg Demo dubbing (embedded lyd spor) eller AI Dubbing (live translated voiceover). Dubbing selections never alter undertekst indstillinger.",
    choosePhoto: "Vælg Foto",
    clearCache: "Ryd Cache",
    clearStorageSpace: "Ryd Storage Space",
    clip: "Clip",
    clipboardAutoJump: "Clipboard Auto-Jump",
    clipsNotes: "CLIPS & NOTES",
    close: "Luk",
    closeOpenModalOrMenu: "Luk åbn modal eller menu",
    collapseUnfollowedUserMessages: "Collapse unfollowed bruger beskeder",
    collectSteadyAccountExpBonusesWhile: "Collect steady konto EXP bonuses mens tuned i til aktiv KuroTube streams.",
    colorBookmarks: "Farve Bogmærker",
    colorFilters: "Farve Filtre",
    colorTheme: "Farve Tema",
    comment: "Kommentar",
    communityChaptersSkip: "Fællesskab Kapitler & Spring over",
    communityGuidelines: "Fællesskab Retningslinjer",
    compact: "Compact",
    completedKurotubeProfileNickname: "Fuldført KuroTube profil & kaldenavn",
    confirm: "Bekræft",
    confirmDateOfBirth: "Bekræft Dato af Fødsel",
    contactEmailOptional: "Kontakt E-mail (valgfri)",
    contacts: "Contacts",
    contentRecommendation: "Indhold Recommendation",
    continueAudioWhenSwitchingTabsMinimizing: "Fortsæt lyd når switching faner/minimizing",
    continuePlayingVideoAudioWhenThe: "Fortsæt afspiller video lyd når den skærm er låst eller den app er i den baggrund",
    continuousCare: "Continuous Care",
    copied: "Copied",
    copyLink: "Kopier Link",
    copyLinkForExternalPlayer: "Kopier Link for Eksterne Afspiller",
    copyVideoLink: "Kopier Video Link",
    cornerCompanionBuddy: "Corner Companion Buddy",
    couldNotAccessClipboard: "Kunne ikke adgang clipboard.",
    couldNotCheckUpdatesRightNow: "Kunne ikke tjek opdaterer lige nu.",
    creator: "Skaber",
    creatorAssistant: "Skaber Assistant",
    cropProfileAvatar: "Crop Profil Avatar",
    currentPassword: "Current adgangskode",
    currentlyActive: "Currently Aktiv",
    custom: "Brugerdefineret",
    customMinutes: "brugerdefineret minutter",
    customMinutes1600: "Brugerdefineret minutter (1–600):",
    customSpeed: "Brugerdefineret Hastighed",
    custom_2: "Brugerdefineret:",
    customizePlaybackKeysAnytimeUnderSettings: "Tilpas afspilning keys når som helst under Indstillinger → Afspilning → Afspiller.",
    customizeQuietSoundsWindow: "Tilpas Quiet Sounds Vindue",
    customizeScheduledDigestTime: "Tilpas Scheduled Digest Tidspunkt",
    dailyDeliveryTime: "Daily Delivery Tidspunkt",
    dailyLimit: "Daily grænse",
    dailyLimitDuration: "Daily grænse duration",
    dailyLimitSettingsSaved: "Daily grænse indstillinger gemt",
    dailyWatchLimit: "Daily Se Grænse",
    danmakuOpacity: "Danmaku Opacity",
    danmuQuickSelectFeature: "Danmu Quick Vælg Funktion",
    danmuSettings: "Danmu Indstillinger",
    danmuToggleStatusChangesWillSync: "Danmu skift status skifter vil synkroniser til alle videoer på denne enhed",
    dataMonitoringControl: "Data monitoring & kontrol",
    dataSavingMode: "Data saving tilstand",
    dateOfBirth: "Dato af Fødsel",
    dateOfBirthUpdated: "Dato af fødsel opdateret",
    day: "Dag",
    defaultImageQuality: "Standard Billede Kvalitet",
    defaultKidsProfileRatingLimit: "Standard Børn Profil Rating Grænse",
    defaultPipSize: "Standard PiP størrelse",
    defaultPlaybackSpeed: "Standard Afspilning Hastighed",
    defaultSettings: "Standard indstillinger",
    deleteAllDownloads: "Slet alle downloader",
    deleteAllDownloads_2: "Slet Alle Downloader?",
    deleteNote: "Slet note",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Describe what happened eller what du foreslå...",
    details: "Details",
    deuteranopiaGreenWeak: "Deuteranopia (Green-Weak)",
    deviceLabel: "Enhed label",
    deviceNotificationSettings: "Enhed Notifikation Indstillinger",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot copied til clipboard.",
    digest: "Digest",
    digestGenerated: "Digest generated",
    digitalWellbeing: "Digital Wellbeing",
    directMessageReadReceipts: "Direkte Besked Læst Receipts",
    directMessageSmartFilter: "Direkte Besked Smart Filtrer",
    disable: "Deaktiver",
    disableSoundsVibrations: "Deaktiver sounds & vibrations",
    disableTotp: "Deaktiver TOTP",
    disabled: "Deaktiveret",
    dismiss: "Dismiss",
    dismissNotification: "Dismiss notifikation",
    display: "Visning",
    displayAccessibilityControlsInThePlayer: "Visning accessibility kontroller i den afspiller",
    displayArea: "Visning Area",
    displayQuickMediaPlaybackStatusIn: "Visning quick media afspilning status i den notifikation linje.",
    doNotDisturb: "Gøre Ikke Disturb",
    doNotRemind: "Gøre Ikke Remind",
    done: "Færdig",
    doubleClickThePipToAdjust: "Dobbelt-klik den PiP til juster dets størrelse",
    doubleTapToSeek: "Dobbelt-tryk til søg",
    download: "Download",
    downloadHelp: "Download hjælp",
    downloadOverWiFiOnly: "Download over Wi-Fi kun",
    downloadQuality: "Download kvalitet",
    downloadVideosToSdCard: "Download videoer til SD kort",
    dynamicRangeSdrHdr: "Dynamisk Range (SDR / HDR)",
    editPlayer: "Rediger Afspiller",
    editShortcuts: "Rediger shortcuts",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Aktiver App Lock FASTGØR Første",
    enableBedtimeSchedule: "Aktiver bedtime tidsplan",
    enableBreakReminder: "Aktiver pause påmindelse",
    enableClickableSubtitlesForFeedback: "Aktiver klikbar undertekster for feedback",
    enableDailyLimit: "Aktiver daily grænse",
    enableDanmu: "Aktiver Danmu",
    enableEnhancedSecurity: "Aktiver Enhanced Sikkerhed",
    enableGyroscopeRotation: "Aktiver gyroscope rotation",
    enableHttpsPlayback: "Aktiver HTTPS Afspilning",
    enableKeywordFilter: "Aktiver keyword filtrer",
    enableLiveDanmakuByDefault: "Aktiver live Danmaku af standard",
    enableToMoveSubtitles: "Aktiver til flyt undertekster",
    enableWebPush: "Aktiver Web Push",
    enabled: "Aktiveret",
    endOfEpisode: "Slut af episode",
    endOfEps: "Slut af Eps",
    endTime: "Slut Tidspunkt",
    endTimeHhMm: "Slut Tidspunkt (HH:MM)",
    enhancedStageWidthClarity: "Enhanced stage width & clarity",
    enterAppLockPin: "Indtast App Lock FASTGØR",
    enterParentalAppLockPin: "Indtast Forældre / App Lock FASTGØR",
    enterYourAppLockPin: "Indtast din App Lock FASTGØR...",
    episodes: "Episodes",
    equalizerPreset: "Equalizer Preset",
    error: "Fejl",
    everyone: "Everyone",
    exportJson: "Eksporter JSON",
    exportOpml: "Eksporter OPML",
    externalAutoPip: "Eksterne Auto PiP",
    eyeProtectionMode: "Eye Protection Tilstand",
    failedProcessingAvatarImage: "Mislykkedes behandler avatar billede.",
    failedSubmittingFeedback: "Mislykkedes submitting feedback.",
    failedToGenerateKurowrappedCard: "Mislykkedes til generate KuroTubeWrapped kort.",
    failedToVerifyPin: "Mislykkedes til bekræft FASTGØR.",
    fast: "Fast",
    favoriteCreators: "FAVORIT SKABERE",
    feedbackCategory: "Feedback kategori",
    feedbackSavedAdminsCanReviewIt: "Feedback gemt! Admins kan gennemgå det i Administrator Panel.",
    female: "Kvinde",
    fill: "Fill",
    filterHoldSuspiciousMessages: "Filtrer & hold mistænksom beskeder",
    filterBlockedUsers: "Filtrer blokeret brugere",
    filterBlockedUsers_2: "Filtrer blokeret brugere...",
    filterOpenSourceLicenses: "Filtrer åbn-source licenses",
    filterPackages: "Filtrer packages...",
    findAnswersToYourQuestionsAbout: "Finde svarer til din spørgsmål om downloading videoer",
    fineTuneSpeed01x80x: "Fine-tune Hastighed (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Focused mid-range dialogue clarity",
    followed: "Efterfulgt",
    followedUsers: "Efterfulgt Brugere",
    followingNotifications: "Følger notifikationer",
    fontSize: "Font Størrelse",
    forColorBlindness: "For farve-blindness",
    forConsistentSecurityPrivateVaultShares: "For konsistent sikkerhed, Privat Vault deler din App Lock FASTGØR — there er nej separate FASTGØR. Aktiver App Lock FASTGØR i Konto & Sikkerhed Indstillinger før opening den Vault.",
    frameRateFps: "Frame Rate (FPS)",
    free: "gratis",
    full: "Full",
    fullShareTimestampQrEmbed: "Full Del, Timestamp QR & Embed",
    gender: "Køn",
    generateDigestNow: "Generate Digest Nu",
    gotIt: "Fik det",
    grayscale: "Grayscale",
    greenRedFilter: "Green/Red filtrer",
    half: "Half",
    helpCenterFaq: "Hjælp Center (FAQ)",
    hideGuide: "Skjul \"?\" Guide",
    hideFineTune01x80x: "Skjul Fine-tune (0.1x–8.0x)",
    hidePlayerControls: "Skjul afspiller kontroller",
    high: "Høj",
    historyAutoDelete: "Historik Auto-Slet",
    homepageAutoPlay: "Forside Auto-afspil",
    horizontal: "Horizontal",
    ignore: "Ignore",
    imageWatermarkSettings: "Billede vandmærke indstillinger",
    importOpml: "Importer OPML",
    inReview: "I Gennemgå",
    inAppMini: "I-App Mini",
    inAppNotificationBanner: "I-app notifikation banner",
    inAppTopBannerReminders: "I-app top banner påmindelser",
    inPlayerShortcutCheatSheet: "I-Afspiller Shortcut Cheat Sheet",
    incognitoActive: "Inkognito aktiv",
    incognitoBrowsingMode: "Inkognito Browsing Tilstand",
    incorrectAppLockPin: "Incorrect App Lock FASTGØR.",
    incorrectPinOrDoesNotMatch: "Incorrect FASTGØR eller gør ikke match App Lock.",
    incorrectPin: "Incorrect FASTGØR.",
    informationCenter: "Information Center",
    installKurotubeApp: "Installer KuroTube App",
    interactionNotification: "Interaction Notifikation",
    interactionNotifications: "Interaction Notifikationer",
    internalAutoPip: "Internal Auto PiP",
    invalidCode: "Ugyldig kode",
    invalidDate: "Ugyldig dato",
    ipLocationDisplay: "IP Placering Visning",
    issueDescription: "Issue Beskrivelse",
    keepEnabled: "Beholde Aktiveret",
    keepLikedVideosPrivate: "Beholde likede videoer privat",
    keepSavedPlaylistsPrivate: "Beholde gemt playlister privat",
    keepSubscriptionsPrivate: "Beholde abonnementer privat",
    keyboardShortcuts: "Keyboard Shortcuts",
    kidsProfileWeeklyReport: "Børn Profil Weekly Rapporter",
    kurotubeRealStatsNoDemoData: "KuroTube • Real Stats (Nej Demo Data)",
    kurotubeCertification: "KuroTube Certificering",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube Certificering bekræfter authentic skabere, originale kanaler, og trusted partners.",
    kurotubeLinkDetected: "KuroTube link detected",
    kurotubeLocked: "KuroTube Låst",
    kurotubeViewer: "KuroTube Viewer",
    language: "Sprog",
    large: "Large",
    largeSubtitles: "Large Undertekster",
    last7Days: "Sidste 7 dage",
    layoutDensity: "Layout Density",
    legalHelpAppInfo: "Legal, Hjælp & App Info",
    like: "Synes godt om",
    likes: "Synes godt om",
    listLoop: "Liste gentag",
    liveChat: "Live chat",
    liveGiftStickerHighlights: "Live gave- og klistermærkehøjdepunkter",
    liveSensorActive: "Live Sensor Aktiv",
    liveWatchExpBonus: "Live se EXP bonus",
    loadingYourSavedPreferences: "Indlæser din gemt indstillinger...",
    lock: "Lock",
    lockNow: "Lock Nu",
    longPressToSpeedUp: "Long tryk til hastighed up",
    loopPlayback: "Gentag afspilning",
    low: "Low",
    male: "Mand",
    manageNotificationDeliveryForEachSubscribed: "Administrer notifikation delivery for hver abonneret kanal.",
    manageSubProfilesAccount: "Administrer Sub-Profiles & Konto",
    manualBedtimeModeTurnedOff: "Manual Bedtime Tilstand turned off",
    markerColor: "Marker farve:",
    masterSwitchForReceivingNotifications: "Master skift for receiving notifikationer",
    maxAvatarSizeIs5Mb: "Maks. avatar størrelse er 5 MB.",
    medium: "Medium",
    mentions: "Omtaler",
    messageBlocklistKeywords: "Besked Blokliste Nøgleord",
    messageReceptionSettings: "Besked Reception Indstillinger",
    min: "min",
    minDay: "min/dag",
    minutes: "minutter",
    minutes_2: "Minutter",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Mobil data usage påmindelse",
    morePlaybackSettings: "Mere afspilning indstillinger",
    motionAnimations: "Bevægelse & Animationer",
    motionActive: "Bevægelse Aktiv",
    mutedPlaybackInFeedsOverWi: "Muted afspilning i feeds over Wi-Fi kun",
    never: "Never",
    neverMind: "Never Mind",
    newBadges: "Ny badges",
    newFollowers: "Ny Følgere",
    newPasswordMin8Chars: "Ny adgangskode (min 8 chars)",
    newVersionAvailable: "Ny version tilgængelig",
    nickname: "Kaldenavn",
    nicknameMustBe224Characters: "Kaldenavn skal være 2–24 tegn.",
    nicknameSaved: "Kaldenavn gemt",
    no: "Nej",
    noAdditionalPlaylistsAvailable: "Nej additional playlister tilgængelig.",
    noBlockedAccountsYet: "Nej blokeret konti yet.",
    noKidsProfileConfiguredYetCreate: "Nej Børn profil configured yet. Opret en Børn sub-profil i den Profil page til overvåg child-specific weekly rapporterer.",
    noLoop: "Nej gentag",
    noMatchingSettingsFound: "Nej der matcher indstillinger fundet.",
    noNotesOrBookmarksSavedYet: "Nej notes eller bogmærker gemt yet.",
    noPlaylistsInsidePrivateVaultYet: "Nej playlister inde i Privat Vault yet.",
    noRealActivityYet: "Nej real aktivitet yet",
    noValidWebvttSrtTimestampCues: "Nej gyldig WebVTT/SRT timestamp cues fundet (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Nej videoer inde i Privat Vault yet.",
    nonBinary: "Non-binary",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Mindre data, faster indlæser)",
    notInterested: "Ikke Interested",
    notesMarkdown: "Notes (Markdown)",
    notesBookmarks: "Notes & Bogmærker",
    notifications: "Notifikationer",
    notifyMeAboutActivityFromThe: "Giv besked me om aktivitet fra den kanaler I'm abonneret til",
    notifyMeAboutCommentsAndOther: "Giv besked me om kommentarer og anden aktivitet på my kanal eller videoer",
    notifyMeAboutRepliesLikesAnd: "Giv besked me om svar, synes godt om, og anden aktivitet på my kommentarer, og aktivitet på my opslag på anden kanaler",
    notifyMeOfNewProductUpdates: "Giv besked me af ny product opdaterer og meddelelser",
    notifyMeOfPromotionalContentAnd: "Giv besked me af promotional indhold og offerings, synes godt om medlemmer-kun perks",
    notifyMeOfSuggestedPostsFor: "Giv besked me af suggested opslag for my kanal",
    notifyMeOfVideosIMight: "Giv besked me af videoer I kan synes godt om baseret på what I se",
    notifyMeWhenIReceiveA: "Giv besked me når I modtag en ny badge",
    notifyMeWhenOthersMentionMy: "Giv besked me når andre omtale my kanal",
    notifyMeWhenOthersShareRemix: "Giv besked me når andre del, remix, eller respond til my indhold på deres kanaler",
    notifyMeWithRecommendedTrendsAnd: "Giv besked me med anbefalede trends og ways til opret",
    nowPlaying: "Nu afspiller",
    off: "Off",
    offerAQuickPromptToOpen: "Tilbyde en quick prompt til åbn KuroTube video links detected i din clipboard.",
    offlineStorage: "Offline Storage",
    onAndroidThisActionLaunchesOs: "På Android, denne action launches OS App Notifikation Indstillinger direkte. I en web browser, anmodning tilladelse under eller brug site indstillinger.",
    onVaultItemsAreHiddenFrom: "På: Vault elementer er skjult fra Forside, Søg, Historik, Playlists, Undertekst Index & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Når først aktiveret, din kommentarer og svar i den kommentar afsnit vil visning din IP placering",
    oneClickAntiHarassment: "One-klik Anti-Chikane",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Kun download over Wi-Fi og unrestricted mobil data",
    opacity: "Opacity",
    open: "Åbn",
    openCreatorStudio: "Åbn Skaber Studio",
    openKeyboardShortcuts: "Åbn Keyboard Shortcuts",
    openKidsWeeklyReportWellbeing: "Åbn Børn Weekly Rapporter & Wellbeing",
    openPrivateVault: "Åbn Privat Vault",
    openStudyModeBilingualAudioSubs: "Åbn Study Tilstand (Bilingual Lyd/Subs)",
    openSourceLicenses: "Åbn-Source Licenser",
    opensAMiniWindowWhenNavigating: "Åbner en mini vindue når navigating til anden i-app pages til fortsæt video afspilning",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt out af offentlig leaderboards",
    originalBalancedAudioOutput: "Original balanced lyd output",
    other: "Anden",
    otherNotifications: "Anden Notifikationer",
    otherSettings: "Anden Indstillinger",
    otherSubscriptionScheduledReminders: "Anden abonnement/planlagt påmindelser",
    othersReusingMyContent: "Andre reusing my indhold",
    parentalControlsKidsMode: "Forældre Kontroller & Børn Tilstand",
    parentalPinProtectionIsEnabledEnter: "Forældre FASTGØR protection er aktiveret. Indtast din FASTGØR til reduce eller deaktiver tidspunkt limits.",
    parentalPinRequirementDisabled: "Forældre FASTGØR requirement deaktiveret.",
    passkeyAdded: "Passkey tilføjet",
    passkeyUnavailable: "Passkey utilgængelig.",
    passkeyVerificationCancelled: "Passkey bekræftelse annulleret.",
    passkeys: "Passkeys",
    passwordChanged: "Adgangskode ændret",
    pauseLocalWatchSearchHistoryWhile: "Pause local se & søg historik mens gennemsyn",
    performanceEngineDataExportImport: "Performance Engine & Data Eksporter/Importer",
    pictureInPicture: "Billede-i-billede",
    pictureInPicture_2: "Billede-i-Billede",
    pinProtectionKidsWeeklySummaryAnd: "FASTGØR protection, Børn weekly summary, og bedtime håndhævelse",
    pinToDisable: "FASTGØR til deaktiver",
    pinchToRotateOrZoom: "Pinch til rotate eller zoom",
    pipPlayback: "PiP Afspilning",
    pipSubtitlesAudio: "PiP, undertekster, lyd",
    playPauseVideo: "Afspil / Pause video",
    playbackFeedback: "Afspilning Feedback",
    playbackSettings: "Afspilning Indstillinger",
    playbackSpeed: "Afspilning Hastighed",
    playerDanmaku: "Afspiller & Danmaku",
    playerRemappableKeyboardShortcuts: "Afspiller & Remappable Keyboard Shortcuts",
    playlistAddedToPrivateVault: "Playliste tilføjet til Privat Vault.",
    playlistRemovedFromVault: "Playliste fjernet fra Vault.",
    playlists: "Playlists",
    pleaseEnterADetailedMessageMin: "Indtast venligst en detailed besked (min 8 tegn).",
    pleaseEnterASubjectMin3: "Indtast venligst en underlagt (min 3 tegn).",
    pleaseModifyNotificationSettingsForKurotube: "Venligst ret notifikation indstillinger for KuroTube i din enhed's Indstillinger - Notifikationer",
    pleaseSelectAJpegPngOr: "Vælg venligst en JPEG, PNG, eller WebP billede.",
    postSuggestions: "Opslag suggestions",
    postsWillBeTranslatedIntoYour: "Opslag vil vær translated i din valgt sprog når mulig.",
    preCacheAppUpdatesAndOffline: "Pre-cache app opdaterer og offline worker bundles kun på unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Predictive Feed Prefetch",
    preferAudioDescriptionTrack: "Prefer Lyd Beskrivelse Spor",
    preferSdhCaptionsDeafHardOf: "Prefer SDH Tekstning (Deaf/Hard-af-Hearing)",
    pressAnytimeInTheVideoPlayer: "Tryk \"?\" når som helst i den video afspiller til åbn alle shortcuts. Klik nogen row under og tryk en ny key til remap (conflicts automatisk swap).",
    pressKey: "Tryk key...",
    privacyVault: "Privatliv & Vault",
    privacyPolicy: "Privatliv Politik",
    privateMessageNotifications: "Privat besked notifikationer",
    privateVault: "Privat Vault",
    privateVaultIsTiedToYour: "Privat Vault er tied til Din konto og protected af din App Lock FASTGØR.",
    privateVaultLocked: "Privat Vault låst.",
    productUpdates: "Product opdaterer",
    profileAvatar: "Profil avatar",
    profileLinkCopied: "Profil link copied",
    profilePhoto: "Profil Foto",
    profileQrCode: "Profil QR Kode",
    promotionalContentAndOfferings: "Promotional indhold og offerings",
    promotions: "Kampagner",
    promptRemotePlaybackDevice: "Spørg Remote Afspilning Enhed",
    protanopiaRedWeak: "Protanopia (Red-Weak)",
    protectAndHideYourSelectedVideos: "Protect og skjul din valgt videoer og playlister",
    qrCodeProfile: "QR Kode Profil",
    queueFlaggedOrSpammyLiveChat: "Sæt i kø flagged eller spammy live chat beskeder for host approval før de vises på stream",
    quickHideFromAllFeeds: "Quick-Skjul fra Alle Feeds",
    quietHoursOn: "Quiet Timer: PÅ",
    reactionManagement: "Reaktion Management",
    ready: "Ready",
    realTimeActivityPulse1sInterval: "Real-Tidspunkt Aktivitet Pulse (1s Interval)",
    realTimeDeviceScreenSensors: "Real-Tidspunkt Enhed & Screen Sensors",
    receiveNotifications: "Modtag Notifikationer",
    receiveNotificationsForNewFollowers: "Modtag notifikationer for ny følgere?",
    recommendPotentiallyInterestingContent: "Recommend potentially interesting indhold",
    recommendationsForYou: "Anbefalinger for du",
    recommendedDownloads: "Anbefalede downloader",
    recommendedVideos: "Anbefalede videoer",
    recommendedWaysToCreate: "Anbefalede ways til opret",
    redGreenFilter: "Red/Green filtrer",
    reduceDownloadQuality: "Reducér download kvalitet",
    reduceSmartDownloadsQuality: "Reducér Smart downloader kvalitet",
    reduceVideoQuality: "Reducér video kvalitet",
    refresh: "Opdater",
    regenerateRecoveryCodes: "Regenerate Gendannelse Codes",
    remappablePlayerShortcuts: "Remappable Afspiller Shortcuts",
    rememberDanmuToggleStatus: "Huske danmu skift status",
    rememberPrefsForChannel: "Huske Prefs for Kanal",
    remindMeToTakeABreak: "Remind me til tag en pause",
    remindMeWhenItSTime: "Remind me når it's tidspunkt til søvn",
    reminders: "Påmindelser",
    remindersBedtimeMode: "Påmindelser & Bedtime Tilstand",
    remove: "Fjern",
    replies: "Svar & @",
    report: "Rapporter",
    reportCommunityAudioTrack: "Rapporter fællesskab lyd spor",
    reportCommunitySubtitleTrack: "Rapporter fællesskab undertekst spor",
    reportThisCommunitySubtitle: "Rapporter denne fællesskab undertekst",
    reportThisCommunityTrack: "Rapporter denne fællesskab spor",
    requestBrowserNotificationPermission: "Anmodning Browser Notifikation Tilladelse",
    requireAppPinForTimeContent: "Kræve App FASTGØR for tidspunkt/indhold overrides",
    reset: "Nulstil",
    resolution: "Opløsning",
    restoreDefaultKeywords: "Gendan Standard Nøgleord",
    revoke: "Tilbagekald",
    revokeOthers: "Tilbagekald Andre",
    rightBottomOfImage: "Lige bund af billede",
    role: "Role",
    sample: "Sample",
    save: "Gem",
    saveQr: "Gem QR",
    saved: "Gemt",
    saving: "Saving...",
    schedule: "Tidsplan",
    scheduledDigest: "Scheduled oversigt",
    screen: "Screen",
    screenshotAttached: "Screenshot attached",
    screenshotMustBe5MbOr: "Screenshot skal være 5 MB eller smaller.",
    screenshotQuickSharing: "Screenshot Quick Sharing",
    scrollSpeed: "Scroll Hastighed",
    sdCard: "SD Kort",
    sdCardStorageUsed: "SD kort storage brugt",
    sdhTracksShouldIncludeSoundEffect: "SDH sporer bør inkluder sound effect tags [synes godt om denne] eller speaker names (NAVN:).",
    searchContentUpdateReminder: "Søg indhold opdater påmindelse",
    searchSettings: "Søg indstillinger",
    searchSettings_2: "Søg indstillinger...",
    seconds: "sekunder",
    secret: "Secret",
    securityAlertsWarnYouAboutUnrecognized: "Sikkerhed advarsler warn du om ukendt logins, adgangskode skifter, og 2FA skifter even når Gøre Ikke Disturb er aktiv. Er du sure?",
    securityCenter: "Sikkerhed Center",
    seeOriginal: "Se Original",
    seekDuration: "Søg duration",
    selectFilter: "Vælg filtrer",
    selectQualityForEveryVideo: "Vælg kvalitet for hver video",
    selfServiceTools: "Selv-Tjeneste Værktøjer",
    sendDanmu: "Send danmu",
    sending: "Sender...",
    sensorsWatch: "Sensors & Se",
    sent: "Sendt",
    series: "Series",
    seriesUpdateReminders: "Series opdater påmindelser",
    serviceNotifications: "Tjeneste notifikationer",
    session: "Session",
    set: "Indstil",
    setAppLockPinInSettings: "Indstil App Lock FASTGØR i Indstillinger",
    setHowLongYouCanScroll: "Indstil how lang du kan rul den Shorts video feed hver dag",
    setPin: "Indstil FASTGØR",
    setUpTotp2fa: "Indstil Up TOTP 2FA",
    settings: "Indstillinger",
    settingsCategories: "Indstillinger kategorier",
    settingsCategoryNotFound: "Indstillinger Kategori Ikke Fundet",
    sfxMasterVolume: "SFX Master Lydstyrke",
    share: "Del",
    shortBookmarkDescriptionOptional: "Short bogmærke beskrivelse (valgfri)...",
    shortSummaryOfYourFeedback: "Short summary af din feedback",
    shortTermProtection: "Short-term Protection",
    shortsFeedLimit: "Shorts feed grænse",
    showAQuickShareBarAfter: "Vis en quick del linje efter capturing en i-afspiller video frame.",
    showHighlightedChatNoticesWhenViewers: "Vis highlighted chat notices når seere nå KuroTube gift eller animeret sticker milestones.",
    showSignLanguagePipOverlayWhen: "Vis Log Sprog PIP Overlay når tilgængelig",
    signIn: "Log ind",
    signInRequired: "Log ind Påkrævet",
    signInToAccount: "Log ind til Konto",
    signInToCustomizePerChannel: "Log ind til tilpas per-kanal notifikation advarsler.",
    signInToImportSubscriptionsOr: "Log ind til importer abonnementer eller playlister.",
    signInToManage2faPasskeys: "Log ind til administrer 2FA, passkeys, og aktiv enhed sessions.",
    signInToManageLinkedIdentities: "Log ind til administrer linked identities og sub-profiles.",
    signInToOpenPrivateVault: "Log ind til åbn Privat Vault.",
    signLanguage: "Log Sprog",
    signOut: "Log ud",
    signOutAccount: "Log ud konto",
    signedInKurotubeAccountInGood: "Signed-i KuroTube konto i god standing",
    singleEpisode: "Enkelt Episode",
    singleColumnVideoAutoplay: "Enkelt-kolonne Video Autoplay",
    singleTapDanmuToLikeOr: "Enkelt-tryk danmu til synes godt om eller rapporter",
    sleepReminder: "Søvn Påmindelse",
    sleepTimer: "Søvn Timer",
    sleepTimerEndedPlaybackPaused: "Søvn timer afsluttet — afspilning sat på pause.",
    slow: "Slow",
    small: "Small",
    smartDigestQuietHoursWebPush: "Smart Digest, Quiet Timer & Web Push",
    snooze10m: "Snooze 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Nogle funktioner kan ikke visning på skærm due til forskellig video properties",
    source: "Source",
    speed: "Hastighed",
    spoilerGuard: "Spoiler Beskyttelse",
    startPlaybackWhenEnteringVideoDetails: "Start afspilning når entering video details",
    startTime: "Start Tidspunkt",
    startTimeHhMm: "Start Tidspunkt (HH:MM)",
    stretch: "Stretch",
    subject: "Underlagt",
    submit: "Send",
    submitEncounteredPlaybackIssuesWeLl: "Send encountered afspilning issues, we'll fix dem ASAP meow~",
    subscriptionReservationNotifications: "Abonnement/reservation notifikationer",
    subscriptions: "Abonnementer",
    subscriptionsExportedAsOpml: "Abonnementer exported som OPML",
    subtitleAiDubbing: "Undertekst & AI Dubbing",
    subtitleFeedbackMode: "Undertekst Feedback Tilstand",
    subtitleRepositioning: "Undertekst repositioning",
    subtitleSettings: "Undertekst Indstillinger",
    subtitles: "Undertekster",
    subtitlesSdhAccessibilityTracks: "Undertekster, SDH & Accessibility Sporer",
    suggestVideosIMightLikeTo: "Foreslå videoer I kan synes godt om til se på TV.",
    supporterRanksLevelBadges: "Supporter ranks & niveau badges",
    surfaceColor: "Surface Farve",
    switchBetweenHalfFullScreenPlayer: "Skift mellem half/fuld skærm afspiller via gyroscope",
    switchProfileVerifyIdentityOrManage: "Skift profil, bekræft identity, eller administrer konto status",
    takoMascotAnimations: "KuroTube Mascot Animationer",
    tapDanmuToLikeCopyEtc: "Tryk danmu til synes godt om, kopier, etc.",
    tapHereToManageNotificationSettings: "Tryk here til administrer notifikation indstillinger for hver abonneret kanal",
    tappingHomeButtonWhileWatchingContinues: "Tapping Forside knap mens ser fortsætter afspilning i en miniature afspiller på top af anden apps",
    termsOfService: "Vilkår af Tjeneste",
    textSizeScaling: "Tekst Størrelse Scaling",
    thatNicknameIsAlreadyTaken: "Den kaldenavn er already taken.",
    themeStudioAa451: "Tema Studio (AA 4.5:1 Contrast Beskyttelse)",
    timer: "Timer",
    today: "I dag",
    todaySScreenWatchTime24: "Today's Screen & Se Tidspunkt (24 Timer)",
    toggleCaptions: "Skift Tekstning",
    toggleDanmaku: "Skift Danmaku",
    toggleDanmu: "Skift Danmu",
    toggleFullscreen: "Skift Fullscreen",
    toggleMute: "Skift Slå lyd fra",
    toggleTheaterMode: "Skift Theater Tilstand",
    top: "Top",
    topSafeZones: "Top safe zones",
    topZones: "Top ZONES",
    totalWatchTimeReal: "TOTAL SE TIDSPUNKT (REAL)",
    totpCodeToDisable: "TOTP kode til deaktiver",
    totpDisabled: "TOTP deaktiveret.",
    totpEnabled: "TOTP aktiveret!",
    touchTargetSize: "Touch Target Størrelse",
    translationSubtitles: "Oversættelse & Undertekster",
    triggersKuroMascotBreakSuggestionsDuring: "Udløser KuroTube-maskot-pauseforslag under kontinuerlig visning",
    tritanopiaBlueWeak: "Tritanopia (Blue-Weak)",
    turnOff: "Slå Off",
    turnOffAccountSecurityNotification: "Slå off Konto Sikkerhed Notifikation?",
    turnOffBedtimeModeNow: "Slå Off Bedtime Tilstand Nu",
    twoFingerDoubleTapToToggle: "Two-finger dobbelt-tryk til skift danmu",
    uiSoundEffectsKawaiiSfx: "UI Sound Effects (Kawaii SFX)",
    uidCopied: "UID copied",
    ultraHd: "Ultra HD",
    unblock: "Fjern blokering",
    unblockAll: "Fjern blokering Alle",
    unfollowedUserMessageAlerts: "Unfollowed Bruger Besked Advarsler",
    unlockWithPasskey: "Låse op med Passkey",
    unset: "Unset",
    untitledPlaylist: "Untitled Playliste",
    updatePassword: "Opdater Adgangskode",
    updateReadyReloadToApply: "Opdater ready — genindlæs til anvend!",
    updateRemindersForFollowedCreators: "Opdater påmindelser for efterfulgt skabere",
    updates: "Opdaterer",
    uploadAJpegPngOrWebp: "Upload en JPEG, PNG, eller WebP foto (maks. 5 MB). Du kan crop det før saving.",
    uploadOverWiFiOnly: "Upload over Wi-Fi kun",
    uploadServiceNotification: "Upload Tjeneste Notifikation",
    useJpegPngOrWebpScreenshot: "Brug JPEG, PNG, eller WebP screenshot.",
    useSdCard: "Brug SD kort",
    used: "brugt",
    usedForAgeRestrictedContentVerification: "Brugt for alder-begrænset indhold bekræftelse.",
    valueAddedServiceNotifications: "Værdi-tilføjet tjeneste notifikationer",
    vaultQuickHideEnabled: "Vault Quick-Skjul aktiveret",
    vaultWillAutomaticallyRelockWhenYou: "Vault vil automatisk relock når du forlad denne page eller skift apps.",
    verificationUnderReview: "Bekræftelse Under Gennemgå",
    verified: "Bekræftet",
    verifiedCreatorAccount: "Bekræftet Skaber Konto",
    verify: "Bekræft",
    verifyParentalAppLockPin: "Bekræft Forældre / App Lock FASTGØR",
    verifying: "Verifying...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "Video tilføjet til Privat Vault.",
    videoNotes: "Video Notes",
    videoQualityOnMobileNetworks: "Video kvalitet på mobil networks",
    videoQualityOnWiFi: "Video kvalitet på Wi-Fi",
    videoRemovedFromVault: "Video fjernet fra Vault.",
    videoShareCode: "Video Del Kode",
    videoSourceDisplaySupportCheck: "Video Source & Visning Understøtter Tjek",
    videos: "videoer",
    videos_2: "Videoer",
    volumeNormalization: "Lydstyrke Normalization",
    warmLowFrequencyPunch: "Warm lav-frequency punch",
    watch: "Se",
    watchLater: "Se Senere",
    watchOnTv: "Se på TV",
    watchOnTvAlerts: "Se på TV Advarsler",
    watchTimeStatistics: "Se tidspunkt statistics",
    watched: "Indstil",
    watchedThisWeek: "Indstil denne uge",
    watchedToday: "Indstil i dag",
    watermarkLivePreview: "Vandmærke Live Preview",
    week: "Uge",
    weeklyTotal: "Weekly total",
    whenAutoplayIsEnabledASuggested: "Når autoplay er aktiveret, en suggested video vil automatisk afspil næste.",
    whenEnabledNoPushNotificationsWill: "Når aktiveret, nej push notifikationer vil vær modtaget under Gøre Ikke Disturb timer",
    whenEnabledSuspectedHarassmentAndInappropriate: "Når aktiveret, suspected chikane og inappropriate conversations vil vær automatisk blokeret",
    whenEnabledWatermarksWillBeAdded: "Når aktiveret, watermarks vil vær tilføjet til billeder posted i dynamics og kommentarer",
    whenEnabledYouWillReceivePush: "Når aktiveret, du vil modtag push notifikationer mens ved hjælp af den app",
    whetherToReceiveNotificationsForLikes: "Whether til modtag notifikationer for synes godt om og lignende actions",
    whoCanPostComments: "Who kan opslag kommentarer",
    whoCanPostDanmu: "Who kan opslag danmu",
    whoCanSendPrivateMessages: "Who kan send privat beskeder",
    wiFiOnly: "Wi-Fi Kun",
    writeAShortBioOrAnime: "Skriv en kort bio eller anime quote...",
    yes: "Ja",
    youAppearOfflineChangesAreSaved: "Du vises offline. Skifter er gemt lokalt og queued for synkroniser når du reconnect.",
    youAreOnTheLatestVersion: "Du er på den seneste version (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Du har ikke abonneret til nogen kanaler yet.",
    youWillReceiveNotificationsForComments: "Du vil modtag notifikationer for kommentarer, danmu (bullet kommentar), etc. fra disse personer",
    yourChannel: "Din kanal",
    yourScheduledDailyDigestIsReady: "Din planlagt daily oversigt er ready i Notifikationer.",
    zoom: "Zoom",
    zoomToFillScreen: "Zoom til fill skærm",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Action confirmed!",
    audioEchoWarning: "Lyd Echo Advarsel",
    closeContributionModal: "Luk contribution modal",
    closeFeedDialog: "Luk feed dialog",
    closeModal: "Luk modal",
    closeOpmlImportModal: "Luk OPML importer modal",
    closeShareDialog: "Luk del dialog",
    confirmKurotubeAction: "Bekræft KuroTube Action",
    deleteDocument: "Slet document",
    deleteEmail: "Slet e-mail",
    deleteVocabulary: "Slet vocabulary",
    deviceStorageQuotaIsFullDelete: "Enhed storage quota er fuld. Slet local videoer eller gammel downloader og prøv igen.",
    dialog: "Dialog",
    documentDeleted: "Document slettet",
    emailDeleted: "E-mail slettet",
    externalLinkWarning: "Eksterne Link Advarsel",
    failedToRemoveVideo: "Mislykkedes til fjern video.",
    highlightVoteRemoved: "Højdepunkt vote fjernet.",
    noteDeleted: "Note slettet",
    openDemoModal: "Åbn Demo Modal",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Drawer & Toast System:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey registration var annulleret eller mislykkedes.",
    removeFromPlaylist: "Fjern fra playliste",
    removedFromSaved: "Fjernet fra gemt",
    signInToCancelATime: "Log ind til annuller en tidspunkt kapsel.",
    signInToDeleteClips: "Log ind til slet klip.",
    signInToDeleteComments: "Log ind til slet kommentarer.",
    signInToRemoveYourVote: "Log ind til fjern din vote.",
    takoAlwaysMakesSureDialogsLook: "KuroTube always laver sure dialogs look clean på mobil og tablet enheder!",
    takoNoticedAnUnexpectedIssueLoading: "KuroTube noticed en unexpected issue indlæser denne vis. Brug den actions under til recover.",
    thisIsAKurotubeModalDialog: "Denne er en KuroTube modal dialog med smooth 60FPS spring animation, rul locking, og konsistent knap layout.",
    videoRemovedFromPlaylist: "Video fjernet fra playliste.",
    vocabularyDeleted: "Vocabulary slettet.",
    warningQualityLoweredDueToNetwork: "Advarsel: Kvalitet lowered due til netværk!",
    youDoNotHavePermissionTo: "Du gør ikke har tilladelse til annuller denne tidspunkt kapsel.",
    youDoNotHavePermissionTo_2: "Du gør ikke har tilladelse til slet denne kommentar.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "Alle notifikationer cleared",
    allNotificationsMarkedAsRead: "Alle notifikationer markeret som læst",
    allWatchActivityAndCreatorUpdates: "Alle se aktivitet og skaber opdaterer vil vises here.",
    browserNotificationPermissionIsDeniedEnable: "Browser notifikation tilladelse er afvist. Aktiver det i din browser site indstillinger.",
    building: "Building...",
    bundleIntoDigest: "Saml i Digest",
    clearAll: "Ryd Alle",
    clearNotifications: "Ryd notifikationer",
    clearSearch: "Ryd Søg",
    digestIsCurrentlyPausedOrSnoozed: "Digest er currently sat på pause eller snoozed.",
    digestSnoozedFor2Hours: "Digest snoozed for 2 timer.",
    hideThisNotification: "Skjul denne notifikation",
    items: "elementer",
    justNow: "Just nu",
    loadingMoreNotifications: "Indlæser mere notifikationer...",
    localNotificationPermissionIsAvailableBut: "Local notifikation tilladelse er tilgængelig, but VAPID / FCM baggrund push er ikke configured i denne local runtime — remote baggrund push når lukket kræver server deployment.",
    markAllAsRead: "Marker alle som læst",
    markAsUnread: "Marker som ulæst",
    moveToDigest: "Flyt til Digest",
    muteChannel: "Slå lyd fra Kanal",
    newText: "ny",
    newEpisodes: "ny episoder",
    newNotificationReceived: "Ny notifikation modtaget!",
    newVideos: "ny videoer",
    noMatchingResults: "Nej der matcher resultater",
    noUnreadNotifications: "Nej ulæst notifikationer",
    notificationHidden: "Notifikation skjult",
    notificationOptions: "Notifikation Muligheder",
    notificationRemoved: "Notifikation fjernet",
    notificationSettings: "Notifikation indstillinger",
    notificationsCleared: "Notifikationer cleared",
    openFull: "Åbn Full →",
    optionsMenu: "Muligheder Menu",
    priority: "Priority",
    priority_2: "Priority: ",
    quietHoursActive: "Quiet Timer Aktiv",
    quietHoursFormatMustBeHh: "Quiet timer format skal være HH:mm (00:00 - 23:59).",
    readAll: "Læst Alle",
    removeChannelPriority: "Fjern Kanal Priority",
    removePriority: "Fjern Priority",
    searchNotifications: "Søg Notifikationer",
    searchNotifications_2: "Søg notifikationer...",
    signInToSaveChannelRules: "Log ind til gem kanal regler.",
    signInToYourAccountTo: "Log ind til Din konto til gem notifikation indstillinger.",
    simulateIncomingNotification: "Simulate incoming notifikation",
    smartDigest: "Smart Digest",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Tryk til collapse",
    thisBrowserAndroidWebviewDoesNot: "Denne browser / Android WebView gør ikke understøtter den Web Notifikation API. Advarsler vil stadig vær delivered til din i-app notifikationer.",
    unread: "Ulæst",
    viewAllNotifications: "Se alle Notifikationer",
    watchNow: "Se Nu",
    webPushIsReadyToReceive: "Web Push er ready til modtag notifikationer når permitted.",
  },
  states: {
    aBExperimentNotFound: "EN/B experiment ikke fundet.",
    aBVariantNotFound: "EN/B variant ikke fundet.",
    clipNotFoundOrHiddenBy: "Clip ikke fundet eller skjult af moderering.",
    commentOrPhotoCannotBeEmpty: "Kommentar eller foto kan ikke være tom.",
    componentFailedToLoad: "Component mislykkedes til indlæs",
    danmakuTextCannotBeEmpty: "Danmaku tekst kan ikke være tom.",
    deviceIsStillOfflineCheckWi: "Enhed er stadig offline. Tjek Wi-Fi eller airplane tilstand.",
    duetRecordingFileIsEmptyOr: "Duet optagelse fil er tom eller har ikke været recorded yet.",
    emptyFile0BytesPleaseChoose: "Empty fil (0 bytes). Venligst vælg en gyldig video fil.",
    failedToChangeRole: "Mislykkedes til skift role",
    failedToCopyJson: "Mislykkedes til kopier JSON",
    failedToDownloadFeed: "Mislykkedes til download feed.",
    failedToExportData: "Mislykkedes til eksporter data: ",
    failedToJoinVoiceChat: "Mislykkedes til deltag stemme chat.",
    failedToLoadBundledDemoVideo: "Mislykkedes til indlæs bundled demo video aktiv",
    failedToLoadImageForCompression: "Mislykkedes til indlæs billede for compression",
    failedToLoadVideoSegment: "Mislykkedes til indlæs video segment!",
    failedToLoadXmlFeed: "Mislykkedes til indlæs XML feed.",
    failedToOpenMicrophone: "Mislykkedes til åbn microphone.",
    failedToPublishReactionDuet: "Mislykkedes til udgiv Reaktion Duet.",
    failedToReadOpmlFile: "Mislykkedes til læst OPML fil.",
    failedToRecordCardReview: "Mislykkedes til record kort gennemgå.",
    failedToRunOpmlImport: "Mislykkedes til køre OPML importer.",
    failedToSubmitContribution: "Mislykkedes til send contribution.",
    failedToSubmitHighlightVote: "Mislykkedes til send højdepunkt vote.",
    failedToSubmitReportPleaseSign: "Mislykkedes til send rapporter. Venligst Log ind første.",
    failedToSubmitSuggestion: "Mislykkedes til send suggestion.",
    failedToUpdatePlaylist: "Mislykkedes til opdater playliste",
    failedToVote: "Mislykkedes til vote.",
    inboxEmpty: "Indbakke Empty",
    inputWithError: "Input med Fejl",
    interactiveEventNotFoundForThis: "Interactive begivenhed ikke fundet for Denne video.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube er engineered med 60FPS performance, Fejl Boundary isolation, multi-sprog understøtter, og responsive layouts på tværs af phones, tablets, desktops, og ultrawide screens.",
    loadingOembed: "Indlæser oEmbed...",
    loadingPlaylists: "Indlæser playlister...",
    loadingTopicPosts: "Indlæser topic opslag...",
    loadingXmlFeed: "Indlæser XML feed...",
    loadingYourStudyDeck: "Indlæser din study deck...",
    loading: "Indlæser...",
    noCommunityMarkerSuggestionsForThis: "Nej fællesskab marker suggestions for Denne video yet.",
    noMomentClipsForThisEpisode: "Nej moment klip for denne episode yet",
    noNotesOrBookmarksYet: "Nej notes eller bogmærker yet",
    noPasskeysRegisteredOnThisAccount: "Nej Passkeys registreret på denne konto yet.",
    noPublicItemsAvailableForThis: "Nej offentlig elementer tilgængelig for denne feed yet.",
    noSavedPlaylistsYetCreateYour: "Nej gemt playlister yet. Opret din første playliste under.",
    noSavedVocabularyYet: "Nej Gemt Vocabulary Yet",
    noVideosFromFollowedChannelsYet: "Nej Videoer fra Efterfulgt Kanaler Yet",
    noVideosInDatabaseYet: "Nej Videoer i Database Yet",
    noteContentOrBookmarkLabelCannot: "Note indhold eller bogmærke label kan ikke være tom.",
    offlineModeNoInternetConnectionShowing: "Offline Tilstand — Nej internet forbindelse. Showing gemt local data.",
    originalSourceVideoNotFound: "Original source video ikke fundet.",
    playlistNameCannotBeEmpty: "Playliste navn kan ikke være tom.",
    playlistNotFound: "Playliste ikke fundet.",
    schemaValidationFailed: "Schema validation mislykkedes",
    sourceVideoNotFound: "Source video ikke fundet.",
    studyCardNotFound: "Study kort ikke fundet.",
    suggestionNotFound: "Suggestion ikke fundet.",
    thisPlaylistHasNoVideosYet: "Denne playliste har nej videoer yet.",
    timeCapsuleCommentCannotBeEmpty: "Tidspunkt kapsel kommentar kan ikke være tom.",
    timeCapsuleNotFound: "Tidspunkt kapsel ikke fundet.",
    uploadingContribution: "Uploader contribution...",
    useVideoOptionsToDownloadOffline: 'Brug videomuligheder til download offline.',
    userSessionNotFound: "Bruger session ikke fundet.",
    vocabularyEntryNotFound: "Vocabulary entry ikke fundet.",
    wordOrPhraseCannotBeEmpty: "Ord eller phrase kan ikke være tom.",
  },
  player: {
    follow: "+ Følg",
    msg_1DayAgo: "1 dag ago",
    about: "Om",
    active: "aktiv",
    adaptsToVideoSourceResolutionScreen: "Adapts til video source opløsning & skærm",
    advanceLyrics025Seconds: "Advance lyrics 0.25 sekunder",
    audioDubbingTrack: "Lyd Dubbing Spor",
    audioModeActive: "Lyd Tilstand Aktiv",
    audioTrackChanged: "Lyd spor ændret.",
    authenticationRequired: "Authentication påkrævet.",
    backToHome: "Tilbage til Forside",
    backToMenu: "Tilbage til menu",
    backgroundPlay: "Background afspil",
    backgroundPlayDisabled: "Background afspil deaktiveret",
    backgroundPlayEnabled: "Background afspil aktiveret",
    beTheFirstToComment: "Be den første til kommentar!",
    beTheFirstToSuggest: "Be den første til foreslå",
    bedtimeModeActiveAutoplayPaused: "Bedtime tilstand aktiv — autoplay sat på pause.",
    best560SecondHighlightMomentsStraight: "Best 5–60 sekund højdepunkt øjeblikke direkte fra den native afspiller",
    bookmarkSaved: "Bogmærke gemt!",
    brightness: "Brightness",
    browserWirelessDisplayPickerAvailable: "Browser wireless visning picker tilgængelig.",
    bufferingVideo: "Buffering video",
    by: "af",
    canvasStreamIsNotSupportedOn: "Canvas stream er ikke supported på denne enhed.",
    captionFileIsInvalidAndCould: "Tekstning fil er ugyldig og kunne ikke vær fully parsed.",
    cardTitleEGCharacterName: "Kort titel (e.g. Tegn navn, OST titel...)",
    castTargetPromptCompleted: "Cast target prompt fuldført.",
    cellularNetworkDetectedChoosePlaybackQuality: "Cellular netværk detected — vælg afspilning kvalitet.",
    character: "Tegn",
    checkingAudioDubbingTracks: "Checking lyd dubbing sporer...",
    clearScreen: "Ryd Screen",
    clearSearch: "Ryd søg",
    clearXRaySearch: "Ryd X-Ray søg",
    clipContainsSpoilers: "Clip Indeholder Spoilers",
    clipDeleted: "Clip slettet.",
    clipLinkCopiedToClipboard: "Clip link copied til clipboard!",
    clip: "Clip:",
    clippedBy: "Clipped af",
    closeCard: "Luk kort",
    closeComments: "Luk kommentarer",
    closeDescription: "Luk beskrivelse",
    closeDetails: "Luk details",
    closeEndScreen: "Luk Slut Screen",
    closeFeedback: "Luk feedback",
    closeLyricsPanel: "Luk lyrics panel",
    closeMenu: "Luk menu",
    closeMiniplayer: "Luk miniplayer",
    closeSignLanguageWindow: "Luk log sprog vindue",
    closeXRay: "Luk X-Ray",
    commentDeleted: "Kommentar slettet",
    commentPosted: "Kommentar posted!",
    commentReported: "Kommentar rapporteret",
    communityClips: "Fællesskab Clips",
    communityTrackContributors: "Fællesskab Spor Contributors",
    containsSpoiler: "Indeholder Spoiler",
    containsSpoilers: "Indeholder Spoilers",
    contributionsHub: "Contributions Hub →",
    copyFailed: "Kopier mislykkedes",
    createShortNow: "Opret Short Nu",
    creatorAuthenticationRequired: "Skaber authentication påkrævet.",
    creatorsCanUploadLrcEnhancedLrc: "Skabere kan upload .LRC, Enhanced LRC (<mm:ss.xx>), eller .VTT filer via Studio Spor Manager.",
    dailyShortsLimitReached: "Daily Shorts Grænse Reached",
    danmakuIsDisabledByTheCreator: "Danmaku er deaktiveret af den skaber.",
    danmuColor: "Danmu Farve:",
    danmuCopied: "Danmu copied",
    danmuDisabled: "Danmu Deaktiveret",
    danmuLiked: "Danmu likede",
    danmuPosted: "Danmu posted!",
    danmuReported: "Danmu rapporteret",
    danmuSent: "Danmu sendt!",
    danmuUnliked: "Danmu unliked",
    defaultView: "Standard Vis",
    delayLyrics025Seconds: "Forsinkelse lyrics 0.25 sekunder",
    describeTypoTranslationFixOrTiming: "Describe typo, oversættelse fix, eller timing offset...",
    describeYourFeedbackOrIssue: "Describe din feedback eller issue...",
    dislike: "Dislike",
    dismissReminder: "Dismiss påmindelse",
    donTRecommendThisChannel: "Don't recommend Denne kanal",
    downloadBlockedWiFiOnlyDownload: "Download blokeret: Wi-Fi-kun download politik er aktiv på cellular.",
    editedApprovedByOwner: "Edited & godkendt af ejer.",
    embedUnavailable: "Embed Utilgængelig",
    embeddingIsNotAllowedForThis: "Embedding er ikke tilladt for Denne video.",
    endS: "Slut (s)",
    endSeconds: "Slut (sekunder)",
    endScreenRecommendations: "Slut Screen Anbefalinger",
    endTimeMustBeGreaterThan: "Slut tidspunkt skal være greater end start tidspunkt.",
    enterParentalPin: "Indtast Forældre FASTGØR",
    errorLoadingMedia: "Fejl indlæser media.",
    exitFullscreen: "Exit fullscreen",
    exitFullscreenKaraokeView: "Exit fullscreen karaoke vis",
    expandPlayer: "Expand afspiller",
    factDescriptionOrContextForThis: "Fact beskrivelse eller context for denne timestamp...",
    failedSendingFeedback: "Mislykkedes sender feedback",
    failedToCancelTimeCapsule: "Mislykkedes til annuller tidspunkt kapsel.",
    failedToCaptureVideoFrame: "Mislykkedes til capture video frame.",
    failedToCreateScreenshotImageFile: "Mislykkedes til opret screenshot billede fil.",
    failedToDeleteClip: "Mislykkedes til slet clip.",
    failedToLoadEmbedPlayer: "Mislykkedes til indlæs embed afspiller.",
    failedToLoadLyricsFile: "Mislykkedes til indlæs lyrics fil.",
    failedToLoadLyricsTrack: "Mislykkedes til indlæs lyrics spor.",
    failedToLoadShortVideo: "Mislykkedes til indlæs Short video",
    failedToPostComment: "Mislykkedes til opslag kommentar",
    failedToRecordVideoLoop: "Mislykkedes til record video gentag.",
    failedToRestartInteractiveStoryPath: "Mislykkedes til restart interactive historie path.",
    failedToSaveNote: "Mislykkedes til gem note.",
    failedToSaveOffline: "Mislykkedes til gem offline",
    failedToScheduleTimeCapsule: "Mislykkedes til tidsplan tidspunkt kapsel.",
    failedToSendXRaySuggestion: "Mislykkedes til send X-Ray suggestion.",
    failedToUpdateTimeCapsule: "Mislykkedes til opdater tidspunkt kapsel.",
    featuredClip: "Fremhævede Clip",
    follow_2: "Følg",
    followYourFavoriteCreatorsSoTheir: "Følg din favorit skabere so deres kort videoer vises i denne fane.",
    followers: "Følgere",
    following: "Følger",
    frameSavedToDevice: "Frame gemt til enhed.",
    fullscreen: "Fullscreen",
    fullscreenKaraokeMode: "Fullscreen karaoke tilstand",
    fullscreenKaraokeMode_2: "Fullscreen Karaoke Tilstand",
    hiddenFromRecommendations: "Skjult fra anbefalinger",
    highlights: "Højdepunkter",
    highlightsReelFinishedPlaying: "Højdepunkter Reel finished afspiller.",
    includeActiveSubtitleOverlay: "Inkluder aktiv undertekst overlay",
    instrumentalMode: "Instrumental Tilstand",
    instrumentalUnavailable: "Instrumental Utilgængelig",
    invalidCaptionFile: "Ugyldig tekstning fil:",
    invalidVideoId: "Ugyldig video ID.",
    invalidXRayCardCategory: "Ugyldig X-Ray kort kategori.",
    invalidXRayCardImageUrl: "Ugyldig X-Ray kort billede URL.",
    jumpTo: "Jump til",
    kurotubeClip: "KuroTube Clip",
    likeClip: "Synes godt om clip",
    likeShort: "Synes godt om Short",
    linkCopiedToClipboard: "Link copied til clipboard",
    linkMustBeAValidHttp: "Link skal være en gyldig http(s) URL eller internal route (/se/...).",
    loadingAndParsingLyrics: "Indlæser og parsing lyrics...",
    loadingKurotubeEmbedPlayer: "Indlæser KuroTube embed afspiller...",
    loadingKurotubeShorts916: "Indlæser KuroTube Shorts 9:16...",
    loadingSubtitleLanguages: "Indlæser undertekst languages...",
    loadingVideo: "Indlæser video...",
    locationSetting: "Placering / Indstilling",
    lockScreen: "Lock skærm",
    lockedTapLock: "Låst • Tryk lock",
    loopMax5s: "Gentag (Maks. 5s)",
    loopDuration: "Gentag Duration",
    loopThisLine: "Gentag Denne Line:",
    lyrics: "Lyrics",
    lyricsFileContentIsEmptyOr: "Lyrics fil indhold er tom eller unreadable.",
    lyricsFormatWarnings: "Lyrics Format Advarsler",
    manageTimeSettings: "Administrer Tidspunkt Indstillinger",
    markDanmuAsSpoiler: "Marker Danmu som Spoiler",
    markdownNoteSaved: "Markdown note gemt!",
    markedAsNotInterested: "Markeret som Ikke Interested",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder optagelse er ikke supported på denne browser.",
    minimizeToMiniplayer: "Minimize til Miniplayer",
    musicOst: "Musik / OST",
    newText: "Ny",
    nextEpisode: "Næste episode",
    noCastDevicesFoundOnCurrent: "Nej Cast enheder fundet på current netværk.",
    noClipsPublishedYet: "Nej klip published yet",
    noInstrumentalAudioTrackProvidedBy: "Nej instrumental lyd spor provided af den skaber.",
    noLiveShortsRightNow: "Nej Live Shorts Lige Nu",
    noLyricsTrackYet: "Nej lyrics spor yet",
    noMessagesInTheWaitingRoom: "Nej beskeder i den venter rum yet. Say hej til den skaber og anden seere!",
    noNativeCastReceiverAvailableIn: "Nej native Cast receiver tilgængelig i denne WebView.",
    noShortsFromFollowedChannelsYet: "Nej Shorts fra Efterfulgt Kanaler Yet",
    noSyncedLyricsHaveBeenAdded: "Nej synced lyrics har været tilføjet til Denne video yet.",
    noValidTimestampedLyricLinesFound: "Nej gyldig timestamped lyric lines fundet i denne spor.",
    noXRayCardsMatchYour: "Nej X-Ray cards match din filtrer.",
    notInterested: "Ikke interested",
    noteTheCreatorHasNotUploaded: "Note: Den skaber har ikke uploaded en dedicated instrumental lyd spor for Denne video yet.",
    nowShowing: "NU SHOWING",
    onlyTheVideoOwnerCanEdit: "Kun den video ejer kan rediger officielle X-Ray cards.",
    onlyTheVideoOwnerCanModerate: "Kun den video ejer kan moderate X-Ray kort suggestions.",
    openAnyVideoAndPressThe: "Åbn nogen video og tryk den Clip knap i den afspiller til trim en 5–60 sekund segment.",
    openSourceVideo: "Åbn Source Video",
    original: "Original",
    originalAudio: "Original lyd",
    originalAudio_2: "Original Lyd",
    originalBy: "Original af ",
    originalVideo: "Original Video",
    originalVideoResolutionStream: "Original video opløsning stream",
    ownerDisabledCapturesForThisVideo: "Ejer deaktiveret captures for Denne video.",
    pauseVideo: "Pause video",
    pictureInPictureIsDisabledIn: "Billede-i-Billede er deaktiveret i Afspilning Indstillinger.",
    pictureInPictureUnavailable: "Billede-i-Billede utilgængelig",
    playClipSegment: "Afspil Clip Segment",
    playShort: "Afspil Short",
    playVideo: "Afspil video",
    playbackEnded: "Afspilning afsluttet.",
    playbackFeedbackSubmitted: "Afspilning feedback submitted!",
    playbackPosition: "Afspilning position",
    playerSettings: "Afspiller indstillinger",
    playingVideo: "Afspiller video.",
    position: "Position",
    premiereLive: "Premiere Live",
    premiereWaitingRoom: "PREMIERE VENTER RUM",
    preparingMedia: "Forbereder media...",
    quickShare: "Quick Del",
    readyToScanForRemotePlayback: "Ready til scan for Remote Afspilning / eksterne visning.",
    recordedLoopOutputIsEmptyEnsure: "Recorded gentag output er tom. Sørg for den video er afspiller og understøtter CORS.",
    reference: "Reference",
    rejectedByVideoOwner: "Afvist af video ejer.",
    releaseToMinimize: "Release til Minimize",
    resetLyricsOffset: "Nulstil lyrics offset",
    resizeSignLanguageWindow: "Resize log sprog vindue",
    restart: "Restart",
    retakeFrame: "Retake Frame",
    revealClip: "Reveal Clip",
    revealVideo: "Reveal Video",
    sceneXRay: "Scene X-Ray",
    scheduledPremiere: "Scheduled premiere:",
    screenLockedTapLockToUnlock: "Screen låst. Tryk lock til låse op.",
    screenshotFrame: "Screenshot frame",
    screenshotQuickSharingIsActive: "Screenshot Quick Sharing er aktiv",
    searchCharactersVoiceActorsMusicOr: "Søg tegn, stemme actors, musik, eller trivia...",
    searchClipTitleSourceVideoOr: "Søg clip titel, source video, eller skaber...",
    searchClips: "Søg klip",
    searchShorts: "Søg Shorts",
    searchTitleCreatorOrTag: "Søg titel, skaber, eller #tag...",
    segments: "Segments",
    selectAudioTrack: "Vælg Lyd Spor",
    selectLyricsTrack: "Vælg lyrics spor",
    selectSubtitles: "Vælg Undertekster",
    send: "Send",
    sendComment: "Send kommentar",
    sendFeedback: "Send feedback",
    sendShortsFeedback: "Send Shorts Feedback",
    sent: "Sendt!",
    settingsMenu: "Indstillinger menu",
    shareClip: "Del clip",
    shortDescription: "Short Beskrivelse",
    shortNotFound: "Short Ikke Fundet",
    shortSubtitleOptionalEGCv: "Short undertekst (valgfri, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Short X-Ray kort beskrivelse er påkrævet.",
    shortsOptions: "Shorts muligheder",
    shortsVideoOptions: "Shorts Video Muligheder",
    showAllShorts: "Vis Alle Shorts",
    showScreenUi: "Vis Screen UI",
    showShort: "Vis Short",
    showUi: "Vis UI",
    sign: "Log",
    signInToBlock: "Log ind til bloker",
    signInToFollow: "Log ind til følg",
    signInToLikeClips: "Log ind til synes godt om klip.",
    signInToReact: "Log ind til react",
    signInToReport: "Log ind til rapporter",
    signInToSaveStoryChoices: "Log ind til gem historie choices.",
    signInToSendPremiereChat: "Log ind til send Premiere chat.",
    signInWithAnActiveAccount: "Log ind med en aktiv konto til administrer X-Ray cards.",
    signInWithAnActiveAccount_2: "Log ind med en aktiv konto til send en X-Ray kort suggestion.",
    signLanguageInterpreter: "Log Sprog Interpreter",
    signLanguageWindowUseArrowKeys: "Log Sprog vindue (brug pil keys til flyt)",
    skip: "Spring over",
    sleepModeActiveAutoPlayPaused: "Søvn Tilstand aktiv — auto-afspil sat på pause.",
    sleepTimerFinishedPlaybackPaused: "Søvn timer finished, afspilning sat på pause.",
    spoilerGuardActiveTapToReveal: "Spoiler Beskyttelse aktiv — tryk video til afslør",
    spoilerGuardIsHidingThisShort: "Spoiler Beskyttelse er hiding denne Short til protect din visnings experience.",
    spoilerHeavyVideo: "Spoiler-Heavy Video",
    startS: "Start (s)",
    startAndEndTimesMustBe: "Start og slut times skal være non-negative numbers.",
    stopLoop: "Stop Gentag",
    style: "Style:",
    subOff: "Sub Off",
    submitToModerationQueue: "Send til Moderering Sæt i kø",
    submittingSuggestion: "Submitting Suggestion...",
    subtitleFeedback: "Undertekst Feedback",
    subtitleFeedbackSent: "Undertekst feedback sendt!",
    subtitlesChanged: "Undertekster ændret.",
    subtitlesOff: "Undertekster off",
    suggestCard: "Foreslå Kort",
    suggestXRayCardToCreator: "Foreslå X-Ray Kort til Skaber",
    switchToVideo: "Skift til Video",
    switchedBackToOriginalVocals: "Switched tilbage til originale vocals",
    switchedToOriginalAudioText: "Switched til originale lyd & tekst",
    syncAdjustment: "Synkroniser Adjustment",
    syncedLyricsKaraoke: "Synced Lyrics & Karaoke",
    syncedLyricsKaraokeMode: "Synced Lyrics & Karaoke Tilstand",
    tapPlayToStartPlayback: "Tryk Afspil til start afspilning",
    tapToReveal: "Tryk til afslør",
    tapToRevealClip: "Tryk til Reveal Clip",
    tapToRevealThisXRay: "Tryk til afslør denne X-Ray info",
    theVideoOwnerDisabledFrameLoop: "Den video ejer deaktiveret frame & gentag capture for Denne video.",
    theaterMode: "Theater Tilstand",
    thisSdhSubtitleTrackHasA: "Denne SDH undertekst spor har en corrupted eller Ugyldig timestamp format.",
    thisVideoDoesNotHaveAny: "Denne video gør ikke har nogen undertekst sprog sporer yet.",
    thisVideoIsMarkedAsSpoiler: "Denne video er markeret som spoiler-heavy af dets skaber.",
    thisVideoOnlyProvidesOriginalAudio: "Denne video kun tilbyder originale lyd med nej extra dubbing lyd sporer.",
    thisWebviewDoesNotExposeNative: "Denne WebView gør ikke expose native Remote Afspilning API. Kopier den link under til åbn på en TV eller eksterne afspiller.",
    timeCapsuleCancelled: "Tidspunkt kapsel annulleret.",
    timeCapsuleScheduled: "Tidspunkt kapsel planlagt!",
    timeCapsuleUpdated: "Tidspunkt kapsel opdateret.",
    toChat: "Til Chat",
    toggleSignLanguagePip: "Skift Log Sprog PiP",
    toggleSubtitles: "Skift undertekster",
    translation: "Oversættelse",
    trending: "Trending",
    tryAgain: "Prøv Igen",
    unavailable: "Utilgængelig",
    unlockScreen: "Låse op skærm",
    unlockViaLevelOrCoinShop: "Låse op via Niveau eller Mønt Shop",
    unlockWithPin: "Låse op med FASTGØR",
    unmute: "Slå lyd til",
    upNext: "Up Næste",
    uploaded: "Uploaded",
    verifiedCreator: "Bekræftet Skaber",
    verifyPinExtend: "Bekræft FASTGØR & Extend",
    videoEnded: "Video afsluttet",
    videoFailedToLoadCheckConnection: "Video mislykkedes til indlæs. Tjek forbindelse eller genindlæs.",
    videoFramePreview: "Video frame preview",
    videoIsNotReadyToCapture: "Video er ikke ready til capture.",
    videoLoopSaved: "Video gentag gemt.",
    videoMiniplayer: "Video miniplayer",
    videoPaused: "Video sat på pause",
    videoPaused_2: "Video sat på pause.",
    videoPlaying: "Video afspiller",
    videoQuality: "Video kvalitet",
    videoSceneXRay: "Video Scene X-Ray",
    videoSourceDoesNotAllowCanvas: "Video source gør ikke tillad canvas optagelse (CORS).",
    videoSourceIsRestrictedByCors: "Video source er begrænset af CORS so den frame kan ikke være exported.",
    viewOriginal: "Vis Original",
    viewReset: "Vis Nulstil",
    vocalsOffInstrumental: "Vocals: Off (Instrumental)",
    voiceActor: "Stemme Actor",
    volume: "Lydstyrke",
    waitingRoomActive: "Venter Rum Aktiv",
    watchFull: "Se Full",
    watchLater: "Se senere",
    watchOnKurotube: "Se på KuroTube",
    watchPartyRoom: "Se Fest Rum",
    watching: "ser",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "Vil pause ved slut af episode",
    writeAComment: "Skriv en kommentar...",
    writeALiveChatMessage: "Skriv en live chat besked...",
    xRayCardSuggestionNotFound: "X-Ray kort suggestion ikke fundet.",
    xRayCardSuggestionSentTo: "X-Ray kort suggestion sendt til skaber gennemgå sætte i kø.",
    xRayCardTitleIsRequired: "X-Ray kort titel er påkrævet.",
    xRayCardTitleMustBe: "X-Ray kort titel skal være 80 tegn eller fewer.",
    xRayVideoInfo: "X-Ray Video Info",
  },
  downloads: {
    allOfflineVideosRemoved: "Alle offline videoer fjernet",
    allOfflineVideosWereRemovedDownload: "Alle offline videoer var fjernet. Download din favorit videoer til se uden mobil data.",
    deleteAllDownloadedVideos: "Slet alle downloaded videoer?",
    downloadPausedBecauseDownloadOverWi: "Download sat på pause fordi \"Download over Wi-Fi kun\" er aktiveret på en cellular forbindelse.",
    downloaded: "Downloaded",
    downloads: "Downloader",
    fileSize: "Fil Størrelse",
    formatCodec: "Format & Codec",
    free: "Gratis",
    internalAppStorage: "Internal App Storage",
    loadingMoreDownloadedVideos: "Indlæser mere downloaded videoer...",
    manage: "Administrer",
    noDownloadedVideosYet: "Nej Downloaded Videoer Yet",
    noOfflineVideosToPlay: "Nej offline videoer til afspil",
    offlineDemoDownloadsRestored: "Offline demo downloader restored",
    offlineFileDetails: "Offline Fil Details",
    offlineVideoOptions: "Offline video muligheder",
    playAll: "Afspil Alle",
    playOfflineVideo: "Afspil Offline Video",
    playingOffline: "Afspiller offline",
    removeFromOfflineStorage: "Fjern fra Offline Storage",
    restoreOfflineDemoCollection: "Gendan Offline Demo Collection",
    smartRecommendedDownloads: "Smart Anbefalede Downloader",
    storage: "Storage",
    targetQuality: "Target Kvalitet",
    title: "Titel",
    videosBelowCanBePlayedAnytime: "Videoer under kan vær afspillet når som helst uden internet forbindelse eller mobil data.",
    wiFiOnlyOn: "Wi-Fi Kun På",
    yesDeleteAll: "Ja, Slet Alle",
  },
  community: {
    attachment: "[Attachment]",
    add: "+ Tilføj",
    addWatchlist: "+ Tilføj Watchlist",
    msg_1Hour: "+1 Tidspunkt",
    msg_30Coins: "+30 Mønter",
    msg_1TapFill: "1-Tryk Fill",
    msg_100Completed: "100% fuldført",
    msg_15Seconds: "15 sekunder",
    msg_2DaysAgo: "2 dage ago",
    msg_25VotingOptions: "2–5 voting muligheder",
    msg_30Seconds: "30 sekunder",
    msg_5DaysAgo: "5 dage ago",
    msg_5Seconds: "5 sekunder",
    msg_60Seconds: "60 sekunder",
    accept: "Accepter",
    acceptRequest: "Accepter anmodning",
    accountIsRestricted: "Konto er begrænset.",
    activeTitles: "Aktiv Titles",
    addAShortNoteOptional: "Tilføj en kort note (valgfri)...",
    addChannels: "Tilføj Kanaler",
    addPoll: "Tilføj poll",
    addToCategory: "Tilføj til kategori",
    addToPlaylist: "Tilføj til Playliste",
    addYourQuoteComment: "Tilføj din quote kommentar...",
    addedToWatchLater: "Tilføjet til Se Senere",
    airing: "AIRING",
    airingNow: "Airing Nu",
    allHours: "Alle Timer",
    allSubscriptions: "Alle abonnementer",
    allowFollowersToParticipateBySending: "Tillad følgere til participate af sender opslag og svar",
    allowFollowersToSubmitPostsIn: "Tillad følgere til send opslag i din Opslag fane",
    analytics: "Analytics",
    animatedGifBannerUploaded: "Animeret GIF banner uploaded!",
    animationAndSeriesCollectionsCuratedBy: "Animation og series collections curated af den skaber.",
    animeSeries: "Anime / Series",
    animeFanClubsCuratedTopicsChat: "Anime fan clubs, curated topics, chat rooms & se fest begivenheder.",
    appearanceIdentityStudioLinks: "Udseende, identity & studio links",
    approved50Exp: "Godkendt (+50 EXP)",
    archiveChat: "Arkiver chat",
    attachImage: "Attach billede",
    attachKurotubeVideo: "Attach KuroTube video",
    attachPhoto: "Attach foto",
    attachVideo: "Attach video",
    attachedVideo: "Attached video",
    attachment_2: "Attachment",
    audioDubbing: "Lyd Dubbing",
    autoPublish: "Auto-udgiv",
    autoPublishSchedule: "Auto-Udgiv Tidsplan",
    automaticallySyncedForEveryVideoAnd: "Automatisk synced for hver video og Short du se.",
    avatarUpdated: "Avatar opdateret!",
    backToCircleDirectory: "Tilbage til Cirkel Directory",
    backToMessagesList: "Tilbage til beskeder liste",
    backToProfileMenu: "Tilbage til Profil Menu",
    backToSeriesHub: "Tilbage til Series Hub",
    backToToday: "Tilbage til I dag",
    banFromCircle: "Ban fra Cirkel",
    bannedMembers: "Banned Medlemmer",
    bannerSafeArea: "Banner Safe Area",
    beFriendlyRespectFellowMembersNo: "Be friendly & respect fellow medlemmer\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Be friendly og respect fellow medlemmer.",
    blockUser: "Bloker bruger",
    bookmarkFavoriteTimestamp: "Bogmærke favorit timestamp",
    bookmarkMomentStartSec: "Bogmærke Moment Start (sec)",
    braveSoulGoForgeThoseTrending: "Brave soul! Gå forge dem trending kommentarer!",
    broadcasts: "broadcasts",
    byPopularity: "Af popularity",
    calendar: "Kalender",
    cannotSanctionTheCircleOwner: "Kan ikke sanction den Cirkel ejer.",
    cannotSendMessageDueToAn: "Kan ikke send besked due til en aktiv bloker.",
    cannotStartAConversationBecauseOne: "Kan ikke start en conversation fordi one fest blokeret den anden.",
    canvasIsUnavailableInNonBrowser: "Canvas er utilgængelig i non-browser environment.",
    capsuleTimezone: "Kapsel timezone",
    categories: "Kategorier",
    categoriesMenu: "Kategorier menu",
    categoriesOfChannels: "Kategorier af kanaler",
    categorizeThisChannelForEasierAccess: "Categorize Denne kanal for easier adgang",
    categoryDeleted: "Kategori slettet.",
    categoryFilter: "Kategori filtrer:",
    categoryNameCannotBeEmpty: "Kategori navn kan ikke være tom.",
    categoryOptions: "Kategori muligheder",
    categoryTitle: "Kategori titel...",
    categoryUpdated: "Kategori opdateret!",
    ch: "ch",
    changeBanner: "Skift Banner",
    changeWatchlistStatus: "Skift watchlist status",
    channelBannerUpdated: "Kanal banner opdateret!",
    channelBio: "Kanal Bio",
    channelBioMax3000Words: "Kanal bio maks. 3000 ord",
    channelCategoriesUpdated: "Kanal kategorier opdateret!",
    channelClub: "Kanal Club",
    channelCommunityLinkCopiedToClipboard: "Kanal fællesskab link copied til clipboard!",
    channelDisplayName: "Kanal visning navn",
    channelIdentity: "Kanal Identity",
    channelLinkCopiedToClipboard: "Kanal link copied til clipboard!",
    channelName: "Kanal Navn",
    channelNameCannotBeEmpty: "Kanal navn kan ikke være tom",
    channelNotFound: "Kanal Ikke Fundet",
    channelSavedToCategory: "Kanal gemt til kategori!",
    channelUrl: "Kanal URL",
    channels: "kanaler",
    channelsSelected: "kanaler valgt",
    channelsYouFollowAreHiddenFrom: "Kanaler du følg er skjult fra visitors",
    chatAttachment: "Chat attachment",
    chatRoomIsQuietSayHello: "Chat rum er quiet. Say hej til medlemmer!",
    chatRoomModerationRules: "Chat Rum Moderering & Regler",
    chatRooms: "Chat Rooms",
    choosePhotoFromDevice: "Vælg foto fra enhed",
    chooseVideoToSend: "Vælg Video til Send",
    circleBanRemoved: "Cirkel ban fjernet.",
    circleCategory: "Cirkel Kategori",
    circleInviteCode: "Cirkel Inviter Kode",
    circleModerationSettingsSaved: "Cirkel moderering indstillinger gemt!",
    circleName: "Cirkel Navn",
    circleNameIsRequired: "Cirkel navn er påkrævet.",
    circleNotFound: "Cirkel ikke fundet.",
    circleOwnerCannotLeaveBeforeDeleting: "Cirkel ejer kan ikke forlad før deleting eller transferring ejerskab.",
    circleRules: "Cirkel Regler",
    circleRules1PerLine: "Cirkel Regler (1 per line)",
    circlesCommunities: "Circles & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Claim episode oversættelse eller stemme-dubbing quests, upload din spor, og earn guild bounties upon skaber approval.",
    claimedBy: "Claimed af",
    classicBroadcastAlmanac: "Classic Broadcast Almanac",
    clipsMoments: "Clips & Moments",
    closeComposer: "Luk composer",
    closeForm: "Luk form",
    closeImage: "Luk billede",
    closeOptions: "Luk muligheder",
    closePreview: "Luk Preview",
    collapseReplies: "Collapse svar",
    collectionOfVideosYouHaveLiked: "Collection af videoer du har likede.",
    commentCannotBeEmpty: "Kommentar kan ikke være tom.",
    commentOptions: "Kommentar muligheder",
    commentsDanmaku: "Kommentarer / Danmaku",
    commentsAreTurnedOffByThe: "Kommentarer er turned off af den skaber for Denne video.",
    communityRequested: "Fællesskab requested",
    communityScoreDistribution: "Fællesskab Score Distribution",
    communitySettings: "Fællesskab indstillinger",
    completed: "Fuldført",
    connectedLinks: "Forbundet Links",
    contextNoteOrTranslationStyle: "Context note eller oversættelse style...",
    contributionNotFound: "Contribution ikke fundet.",
    contributionsAreDisabledByTheVideo: "Contributions er deaktiveret af den video ejer.",
    conversationArchived: "Conversation archived.",
    conversationNotFound: "Conversation ikke fundet.",
    conversations: "Conversations",
    copyInviteCode: "Kopier inviter kode",
    create: "Opret",
    createCategory: "Opret kategori",
    createCircle: "Opret Cirkel",
    createGroup: "Opret Grupper",
    createGroupChat: "Opret grupper chat",
    createGroupChatMax50: "Opret Grupper Chat (Maks. 50)",
    createNewChatRoom: "Opret Ny Chat Rum",
    createNewCommunityCircle: "Opret Ny Fællesskab Cirkel",
    createNewPlaylist: "Opret ny playliste",
    createPoll: "Opret poll",
    createPoll_2: "Opret Poll",
    createPost: "Opret opslag",
    createTrackQuest: "Opret Spor Quest",
    createYourFirstCircleForAnime: "Opret din første Cirkel for anime, discussion topics, eller kanal fan clubs!",
    creatorViewerOnKurotube: "Skaber & seer på KuroTube.",
    creatorLiveStreamsWillAppearHere: "Skaber live streams vil vises here automatisk.",
    creatorQuickTemplates: "Skaber Quick Templates",
    curatedMultiSeasonEpisodesAutoTracked: "Kuraterede multi-season episoder, auto-tracked progress, og watchlist management.",
    curatedVideoAndAnimationCreatorOn: "Kuraterede video og animation skaber på KuroTube.",
    daytime: "Daytime",
    decline: "Afvis",
    declineRequest: "Afvis anmodning",
    deleteCategory: "Slet kategori",
    deleteComment: "Slet kommentar",
    deleteMessage: "Slet besked",
    deletePost: "Slet Opslag",
    demoteToMember: "Demote til medlem",
    describeTheFocusOfThisCircle: "Describe den fokus af denne cirkel...",
    directMessages: "Direkte Beskeder",
    discoverSeries: "Discover Series",
    discussion: "Discussion",
    discussionPosted: "Discussion posted!",
    dislikeComment: "Dislike kommentar",
    dismissCard: "Dismiss kort",
    doesNotMeetSyncOrAudio: "Gør ikke møde synkroniser eller lyd kvalitet standards yet.",
    downloadPausedBecauseDownloadOverWi: "Download sat på pause fordi \"Download over Wi-Fi kun\" er aktiveret på cellular netværk.",
    downloadPausedBecauseDownloadOverWi_2: "Download sat på pause fordi \"Download over Wi-Fi kun\" tilstand er aktiv på cellular netværk.",
    downloadPngMemoryCard: "Download PNG memory kort",
    downloadVideoSaveOffline: 'Hent video (Gem offline)',
    dropped: "Dropped",
    dubbingAudioFormatMustBeMp3: "Dubbing lyd format skal være .mp3, .wav, .ogg, .webm, .m4a, eller .mp4.",
    dynamicPost: "Dynamisk Opslag",
    earlier: "Earlier",
    editCategory: "Rediger kategori",
    editCategory_2: "Rediger Kategori",
    editChannel: "Rediger Kanal",
    editMessage: "Rediger besked",
    editPost: "Rediger opslag",
    editPost_2: "Rediger Opslag",
    editTimeCapsule: "Rediger Tidspunkt Kapsel",
    edited: "edited",
    editingMessage: "Editing besked...",
    emojiReaction: "Emoji reaktion",
    enterACircleInviteCode: "Indtast en Cirkel inviter kode.",
    episodeTitleAndReferenceVideoAre: "Episode titel og refererer til video er påkrævet.",
    episodes: "episoder",
    episodesWatched: "episoder indstil",
    eventNotFound: "Begivenhed ikke fundet.",
    eventTitle: "Begivenhed Titel",
    exampleMangaSpoilers: "eksempel: manga-spoilers",
    exampleMechaAnimeFanClub: "Eksempel: Mecha Anime Fan Club",
    exampleSpecialEpisodeWatchParty: "Eksempel: Special Episode Se Fest",
    exploreCircles: "Udforsk Circles",
    exploreVideos: "Udforsk Videoer",
    failedToCreateCircle: "Mislykkedes til opret Cirkel.",
    failedToCreateEvent: "Mislykkedes til opret begivenhed.",
    failedToCreateGroup: "Mislykkedes til opret grupper.",
    failedToCreateQuestRequest: "Mislykkedes til opret quest anmodning.",
    failedToCreateRoom: "Mislykkedes til opret rum.",
    failedToExportMemoryCard: "Mislykkedes til eksporter memory kort.",
    failedToGenerateMemoryPng: "Mislykkedes til generate memory PNG.",
    failedToImportPlaylistsJson: "Mislykkedes til importer playlister JSON.",
    failedToInitialize2dCanvasContext: "Mislykkedes til initialize 2D Canvas context.",
    failedToPostSeriesDiscussion: "Mislykkedes til opslag series discussion.",
    failedToProcessAvatar: "Mislykkedes til proces avatar: ",
    failedToProcessBanner: "Mislykkedes til proces banner: ",
    failedToProcessQuestClaim: "Mislykkedes til proces quest claim.",
    failedToQuoteRepost: "Mislykkedes til quote repost.",
    failedToRenderMemoryCardPreview: "Mislykkedes til render memory kort preview.",
    failedToRepost: "Mislykkedes til repost.",
    failedToSavePost: "Mislykkedes til gem opslag.",
    failedToSaveProfile: "Mislykkedes til gem profil",
    failedToSaveSettings: "Mislykkedes til gem indstillinger.",
    failedToSendChatRoomMessage: "Mislykkedes til send chat rum besked.",
    failedToSendComment: "Mislykkedes til send kommentar.",
    failedToSendMessage: "Mislykkedes til send besked.",
    failedToSendToThisUser: "Mislykkedes til send til denne bruger.",
    failedToShareVideoToChat: "Mislykkedes til del video til chat.",
    failedToUnfollow: "Mislykkedes til unfollow",
    failedToUpdateFollowStatus: "Mislykkedes til opdater følg status",
    failedToUpdateMembership: "Mislykkedes til opdater medlemskab.",
    failedToUpdateWatchlist: "Mislykkedes til opdater watchlist.",
    fanForum: "Fan Forum",
    fanForumOpenFollowersCanAlso: "Fan Forum Åbn — følgere kan also opret opslag.",
    featuredAnimatedSeriesOnKurotube: "Fremhævede animeret series på KuroTube.",
    featuredPostPinnedToTop: "Fremhævede opslag pinned til top",
    flashbackOfWatchedVideosMomentClips: "Flashback af indstil videoer, moment klip & badges fra forrige years",
    followAtLeast1SeriesFirst: "Følg ved least 1 series første til eksporter tidsplaner til din kalender (.ics).",
    followCreatorsFirstToAddThem: "Følg skabere første til tilføj dem til en kategori.",
    followThisChannel: "følg Denne kanal",
    followYourFavoriteCreatorsBelowSo: "Følg din favorit skabere under so de vises lige i din abonnementer liste og kategorier.",
    followedChannelsHaveNoVideoUploads: "Efterfulgt kanaler har nej video uploader yet.",
    followerDiscussionForum: "Følger Discussion Forum",
    followerPostsEnabled: "Følger opslag aktiveret",
    followersFollowingListIsPrivatePer: "Følgere & følger liste er privat per privatliv indstillinger.",
    followingSeries: "Følger series!",
    fullSchedule: "Full Tidsplan",
    gallery: "Gallery",
    generalTopic: "Generelt Topic",
    generateNewCode: "Generate ny kode",
    group: "Grupper",
    groupChat: "Grupper Chat",
    groupChatNameIsRequired: "Grupper chat navn er påkrævet.",
    groupChatName: "Grupper chat navn...",
    groupChatsSupportUpTo50: "Grupper chats understøtter up til 50 medlemmer.",
    haveAnInviteCodeEnterCode: "Har en inviter kode? Indtast kode...",
    hideFollowingList: "Skjul Følger Liste",
    hideSceneStrip: "Skjul Scene Strip",
    hideSpoilers: "Skjul Spoilers",
    highQualityAnimationMusicVideoAnd: "High-kvalitet animation, musik video, og independent documentary kanal.",
    history: "Historik",
    historyOptions: "Historik muligheder",
    image: "Billede",
    imagePreview: "Billede preview",
    importJson: "Importer JSON",
    inProgress: "I Progress",
    incognitoModeIsActiveCurrentWatches: "Inkognito Tilstand er aktiv: current ser og Privat Vault elementer er never tilføjet til Memories.",
    incomingMessageRequests: "Incoming Besked Requests",
    independentCreativeChannelOnKurotubeShowcasing: "Independent creative kanal på KuroTube showcasing originale animation, J-pop musik videoer, behind-den-scenes documentaries, og exclusive visual fungerer.",
    interactionVisibility: "Interaction & Synlighed",
    invalidChatRoomName: "Ugyldig chat rum navn.",
    invalidReleaseTime: "Ugyldig release tidspunkt.",
    invalidSeasonForThisSeries: "Ugyldig season for denne series.",
    inviteCodeIsInvalidOrExpired: "Inviter kode er ugyldig eller expired.",
    inviteCodeUpdated: "Inviter kode opdateret.",
    isNotSomeoneYouFollowAccept: "er ikke someone du følg. Accepter besked anmodning?",
    isTyping: "er indtastning...",
    join: "Deltag",
    joinRequestSentToModerators: "Deltag anmodning sendt til moderators!",
    joinRequests: "Deltag Requests",
    joinRoom: "Deltag Rum",
    joinThisCircleFirstToSend: "Deltag denne Cirkel første til send beskeder.",
    joinedOnOct142025: "Joined på Oct 14, 2025",
    k: "K",
    kickMember: "Kick medlem",
    kidsProfileName: "Børn profil navn...",
    kurotubeStickers: "KuroTube Stickers",
    kurotubeUser: "KuroTube Bruger",
    languageAndSubtitleSupportIsAvailable: "Sprog og undertekst understøtter er tilgængelig i Indonesian, English (US), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, og Russian.",
    languageAndTrackLabelAreRequired: "Sprog og spor label er påkrævet.",
    languageCodeIsRequired: "Sprog kode er påkrævet.",
    latest: "Seneste",
    latestAnimation: "Seneste Animation",
    levelTier: "Niveau Tier",
    library: "Bibliotek",
    liked: "Liked",
    likedClip: "Liked Clip",
    likedVideos: "Liked videoer",
    likedVideos_2: "Liked Videoer",
    linkCopied: "Link copied!",
    linkVideo: "Link video",
    links: "Links",
    loadingChannel: "Indlæser Kanal...",
    loadingCircle: "Indlæser Cirkel...",
    loadingCircles: "Indlæser Circles...",
    loadingComments: "Indlæser kommentarer...",
    loadingMemoriesArchive: "Indlæser memories arkiver...",
    loadingQuestBoard: "Indlæser quest board...",
    loadingSchedule: "Indlæser tidsplan...",
    loadingSeries: "Indlæser series...",
    m: "M",
    managePlaylistsInStudio: "Administrer Playlists i Studio",
    markAsSpoiler: "Marker som Spoiler",
    markCommentAsSpoiler: "Marker kommentar som spoiler",
    markWatched: "Marker Indstil",
    maximum9ImagesPerPost: "Maksimal 9 billeder per opslag.",
    maximumGifFileSizeIs15: "Maksimal GIF fil størrelse er 15 MB",
    member: "Medlem",
    memberBannedFromCircle: "Medlem banned fra Cirkel.",
    memberKicked: "Medlem kicked.",
    members: "Medlemmer",
    membersList: "Medlemmer Liste",
    memoriesCategoryFilter: "Memories kategori filtrer",
    memoriesTimezone: "Memories timezone",
    memoryCardIsReadyToShare: "Memory kort er ready til del!",
    memoryCardSharingCancelled: "Memory kort sharing annulleret.",
    message: "Besked",
    messageFilteredSmartFilterBlockedWords: "Besked filtered (Smart Filtrer / Blokeret Ord) — Tryk til vis",
    messageRequestAccepted: "Besked anmodning accepteret!",
    messageRequestDeclined: "Besked anmodning declined.",
    messageUpdated: "Besked opdateret.",
    more: "mere",
    moreInfo: "Mere Info",
    moreOptions: "Mere muligheder",
    mostRelevant: "Mest relevant",
    mostVideos: "Mest videoer",
    mostViewed: "Mest viewed",
    music: "Musik",
    muteChatNotifications: "Slå lyd fra chat notifikationer",
    muteRemoved: "Slå lyd fra fjernet.",
    muteUser: "Slå lyd fra Bruger",
    myCircles: "My Circles",
    myClip: "My Clip",
    mySubmissions: "My Submissions",
    new1On1Chat: "Ny 1-på-1 chat",
    newCategory: "Ny kategori",
    newCategory_2: "Ny Kategori",
    newCategoryCreated: "Ny kategori oprettet!",
    newPlaylist: "Ny Playliste",
    newPost: "Ny Opslag",
    newRoom: "Ny Rum",
    newestReleases: "Newest releases",
    next: "Næste",
    nextDate: "Næste dato",
    nextDay: "Næste dag",
    nextMonth: "Næste måned",
    next_2: "Næste:",
    night: "Night",
    noCategoriesYetTapNewCategory: "Nej kategorier yet. Tryk \"+ Ny kategori\" til opret one.",
    noChannelCategoriesYet: "Nej kanal kategorier yet.",
    noChannelsInThisCategoryYet: "Nej kanaler i denne kategori yet.",
    noCirclesFoundYet: "Nej Circles fundet yet",
    noCommentsYetBeTheFirst: "Nej kommentarer yet. Be den første til kommentar!",
    noCommentsYetBeTheFirst_2: "Nej kommentarer yet. Be den første!",
    noConversationsInThisTabYet: "Nej conversations i denne fane yet.",
    noDiscussionsYet: "Nej diskussioner yet.",
    noEpisodesAddedToThisSeason: "Nej episoder tilføjet til denne season yet.",
    noFollowedChannelsYet: "Nej Efterfulgt Kanaler Yet",
    noHistoryMatchesYourFilters: "Nej historik matches din filtre.",
    noLiveStreamsRightNow: "Nej Live Streams Lige Nu",
    noMatchingCategories: "Nej der matcher kategorier.",
    noMatchingSeriesFound: "Nej der matcher series fundet.",
    noMessagesYet: "Nej beskeder yet",
    noMessagesYetStartAConversation: "Nej beskeder yet. Start en conversation eller del din favorit video!",
    noPostsInThisCategoryYet: "Nej opslag i denne kategori yet.",
    noPostsInThisCircleYet: "Nej opslag i denne Cirkel yet.",
    noRequestsMatchingThisFilter: "Nej requests der matcher denne filtrer.",
    noScheduledEpisodesMatchThisFilter: "Nej planlagt episoder match denne filtrer.",
    noSpamHarmfulLinksOrUnmarked: "Nej spam, harmful links, eller unmarked spoilers.",
    noVideos: "Nej Videoer",
    noVideosInThisCollectionYet: "Nej videoer i denne collection yet.",
    noVideosToPlay: "Nej videoer til afspil",
    noWatchActivityYet: "Nej se aktivitet yet.",
    noWatchPartyEventsScheduledYet: "Nej Se Fest begivenheder planlagt yet.",
    noWatchlistItemsInThisStatus: "Nej watchlist elementer i denne status.",
    none: "None",
    notAuthorizedToDeleteThisMessage: "Ikke authorized til slet denne besked.",
    notAuthorizedToEditThisPost: "Ikke authorized til rediger denne opslag.",
    notificationPreferenceUpdated: "Notifikation preference opdateret.",
    off0s: "Off (0s)",
    offAir: "Off-Air",
    oldestReleases: "Ældste releases",
    onKurotube: "på KuroTube",
    onAir: "PÅ-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Kun skabere eller admins kan administrer series.",
    onlyTheCircleOwnerCanChange: "Kun den Cirkel ejer kan skift moderator roles.",
    onlyTheCircleOwnerOrModerators: "Kun den Cirkel ejer eller moderators kan perform denne action.",
    onlyTheClaimerOrAnAdmin: "Kun den claimer eller en administrator kan release denne claim.",
    onlyTheVideoOwnerCanChange: "Kun den video ejer kan skift contribution tilladelser.",
    onlyTheVideoOwnerOrAn: "Kun den video ejer eller en administrator kan godkend/afvis denne contribution.",
    openHistory: "Åbn Historik",
    openVideoDetails: "Åbn Video Details",
    originalPostNotFound: "Original opslag ikke fundet.",
    pauseHistory: "Pause Historik",
    pendingApproval: "Afventer Approval",
    personalized: "Personalized",
    photo: "Foto",
    photoGallery: "Foto Gallery",
    pin: "Fastgør",
    pinChat: "Fastgør chat",
    pinPost: "Fastgør opslag",
    planToWatch: "Plan til Se",
    playAll: "Afspil alle",
    playInShorts: "Afspil i Shorts",
    playNow: "Afspil nu",
    playlistMenu: "Playliste menu",
    playlistName: "Playliste navn...",
    playlistOptions: "Playliste muligheder",
    playlistTitle: "Playliste Titel",
    playlistsExportedToJson: "Playlists exported til JSON!",
    pleaseSignInFirstToSave: "Venligst Log ind første til gem til watchlist.",
    pleaseSignInFirstToSubmit: "Venligst Log ind første til send en contribution.",
    pleaseSignInFirst: "Venligst Log ind første.",
    pleaseSignInToFollowThis: "Venligst Log ind til følg denne series.",
    pleaseSignInToMarkEpisodes: "Venligst Log ind til marker episoder.",
    pleaseSignInToSubmitA: "Venligst Log ind til send en rating.",
    pollNotFound: "Poll ikke fundet.",
    postContainsSpoilers: "Opslag Indeholder Spoilers",
    postContentCannotBeEmpty: "Opslag indhold kan ikke være tom.",
    postDeleted: "Opslag slettet.",
    postLinkCopiedToClipboard: "Opslag link copied til clipboard",
    postLinkCopied: "Opslag link copied!",
    postNewQuest: "Opslag Ny Quest",
    postNotFound: "Opslag ikke fundet.",
    postOptions: "Opslag muligheder",
    postPinnedToTopOfFeed: "Opslag pinned til top af feed",
    postPinned: "Opslag pinned.",
    postScheduledForAutomaticPublishing: "Opslag planlagt for automatisk offentliggørelse.",
    postUpdated: "Opslag opdateret.",
    posting: "Posting...",
    posts: "Opslag",
    prev: "Prev",
    previousDate: "Forrige dato",
    previousDay: "Forrige dag",
    previousMonth: "Forrige måned",
    privateApprovalCode: "Privat (Approval / Kode)",
    privateFollowingList: "Privat Følger Liste",
    privateVideos: "Privat videoer",
    profileAndChannelUpdated: "Profil og kanal opdateret!",
    publicInstantJoin: "Offentlig (Instant Deltag)",
    publicOpenForum: "Offentlig • Åbn Forum",
    publicVideos: "Offentlig videoer",
    publish: "Udgiv",
    publishEvent: "Udgiv Begivenhed",
    publishFailed: "Udgiv Mislykkedes",
    publishRequest: "Udgiv Anmodning",
    questBoard: "Quest Board",
    questClaimReleased: "Quest claim released.",
    questClaimedSubmitYourTrack: "Quest claimed! Send din spor.",
    questRequestPublished: "Quest anmodning published!",
    quoteRepostPublished: "Quote repost published!",
    ratingScoreMustBeBetween1: "Rating score skal være mellem 1 og 10.",
    ratings: "ratings",
    recentConversations: "Seneste Conversations",
    recentlyAdded: "Recently tilføjet",
    recentlyFollowed: "Recently efterfulgt",
    recentlySubscribed: "Recently abonneret",
    referenceVideoNotFoundInDatabase: "Reference video ikke fundet i database.",
    refreshMemories: "Opdater memories",
    rejectionNote: "Rejection note:",
    relatedZone: "Related Zone",
    releaseCalendar: "Release Kalender",
    releaseScheduleNotFound: "Release tidsplan ikke fundet.",
    release: "Release:",
    released: "Released",
    remind: "Remind",
    remindMe: "Remind Me",
    reminded: "Reminded",
    reminderEnabledYouWillBeNotified: "Påmindelse aktiveret! Du vil vær notified når det releases.",
    reminderRemoved: "Påmindelse fjernet.",
    reminderTurnedOff: "Påmindelse turned off.",
    removeAttachedVideo: "Fjern attached video",
    removeFromHistory: "Fjern fra historik",
    removeFromHistory_2: "Fjern fra Historik",
    removeLink: "Fjern link",
    removeNewImage: "Fjern ny billede",
    removeOption: "Fjern mulighed",
    removedFromWatchHistory: "Fjernet fra se historik",
    removedFromWatchLater: "Fjernet fra Se Senere",
    reply: "Svar",
    replyAdded: "Svar tilføjet",
    replyToMessage: "Svar til besked",
    replyingTo: "Replying til",
    reportCircle: "Rapporter Cirkel",
    reportMessage: "Rapporter besked",
    reportPost: "Rapporter Opslag",
    repost: "Repost",
    repostPreview: "Repost preview",
    repostedToFeed: "Reposted til feed!",
    requestDeclined: "Anmodning declined.",
    requestNotFound: "Anmodning ikke fundet.",
    requestToJoin: "Anmodning til Deltag",
    resetDraft: "Nulstil kladde",
    resetDraft_2: "Nulstil Kladde",
    resumeHistory: "Genoptag Historik",
    rsvpCancelled: "RSVP annulleret.",
    rules1PerLine: "Regler (1 per line)",
    saveChanges: "Gem Skifter",
    saveChannelToCategory: "Gem kanal til kategori",
    saveChannelTo: "Gem kanal til...",
    saveToWatchLater: "Gem til Se Senere",
    savedOffline: "Gemt offline",
    savedPlaylistsArePrivate: "Gemt Playlists Er Privat",
    savedTitles: "Gemt Titles",
    savedToWatchLater: "Gemt til Se Senere",
    scheduleAsTimeCapsuleConfidentialUntil: "Tidsplan som Tidspunkt Kapsel (Confidential indtil låse op)",
    schedulePost: "Tidsplan opslag",
    scheduleRelease: "Tidsplan Release",
    scheduleWatchParty: "Tidsplan Se Fest",
    searchCategories: "Søg kategorier",
    searchCategories_2: "Søg kategorier...",
    searchCategory: "Søg kategori",
    searchCircleNameOrTopic: "Søg cirkel navn eller #topic...",
    searchConversations: "Søg conversations",
    searchConversations_2: "Søg conversations...",
    searchInChat: "Søg i chat",
    searchKurotubeVideosToAttach: "Søg KuroTube videoer til attach...",
    searchMessagesOrVideoTitles: "Søg beskeder eller video titles...",
    searchNameOrUsername: "Søg navn eller @brugernavn...",
    searchPosts: "Søg opslag",
    searchPostsOrTopics: "Søg opslag eller topics...",
    searchSeriesOrTag: "Søg series eller #tag...",
    searchUsersToDm: "Søg brugere til DM...",
    searchVideoOrLanguage: "Søg video eller sprog...",
    searchVideoTitle: "Søg video titel...",
    searchVideoTitlesOrCreatorsIn: "Søg video titles eller skabere i historik...",
    seasonNotFound: "Season ikke fundet.",
    seasonTitleIsRequired: "Season titel er påkrævet.",
    seasonsArchiveWatchlist: "Seasons Arkiver & Watchlist",
    selectAVideoForWatchParty: "Vælg en video for Se Fest.",
    selectAtLeast1OtherMember: "Vælg ved least 1 anden medlem til opret en grupper chat.",
    selectOrStartAChat: "Vælg eller Start en Chat",
    selectVideo: "Vælg Video",
    sendMessage: "Send besked",
    sendRealTime1On1: "Send real-tidspunkt 1-på-1 beskeder eller opret grupperer af up til 50 medlemmer med KuroTube video sharing.",
    sendRoomMessage: "Send rum besked",
    seriesCatalog: "Series Catalog",
    seriesNotFound: "Series ikke fundet.",
    seriesSpotlight: "SERIES SPOTLIGHT",
    seriesTitleIsRequired: "Series titel er påkrævet.",
    seriesLevelDiscussionIsSeparateFrom: "Series-niveau discussion er separate fra individual episode kommentarer og danmaku.",
    shareAClipAnimeTheoryOr: "Del en clip, anime theory, eller din næste opdater...",
    shareAPreviewTheoryOrNext: "Del en preview, theory, eller næste opdater...",
    shareAnnouncementsProductionClipsOrQuestions: "Del meddelelser, production klip, eller spørgsmål...",
    shareLink: "Del Link",
    shareMemoryCard: "Del memory kort",
    sharePost: "Del opslag",
    shareTheoriesOrSeriesLevelReview: "Del teorier eller series-niveau gennemgå...",
    shareToDynamicPostsFeed: "Del til Dynamisk Opslag Feed",
    shareVideoLink: "Del Video Link",
    shareVideoToChatPost: "Del Video til Chat / Opslag",
    showAllCategories: "Vis Alle Kategorier",
    showOrHideSceneStrip: "Vis eller skjul scene strip",
    shows: "Viser",
    signInToClaimRequests: "Log ind til claim requests.",
    signInToCreateAPlaylist: "Log ind til opret en playliste.",
    signInToCreateASubtitle: "Log ind til opret en undertekst/dubbing anmodning.",
    signInToDiscussThisSeries: "Log ind til discuss denne series.",
    signInToEnableReleaseReminders: "Log ind til aktiver release påmindelser.",
    signInToExportFollowedSeries: "Log ind til eksporter efterfulgt series kalender.",
    signInToFollowThisSeries: "Log ind til følg denne series.",
    signInToLikePosts: "Log ind til synes godt om opslag.",
    signInToManageYourWatchlist: "Log ind til administrer din Watchlist",
    signInToMarkEpisodeProgress: "Log ind til marker episode progress.",
    signInToRateThisSeries: "Log ind til rate denne series.",
    signInToReviewContributions: "Log ind til gennemgå contributions.",
    signInToSave: "Log ind til gem",
    signInToSaveToWatch: "Log ind til gem til Se Senere",
    signInToSaveToYour: "Log ind til gem til din watchlist.",
    signInToSendVideosTo: "Log ind til send videoer til direkte eller grupper chats.",
    signInToSharePosts: "Log ind til del opslag.",
    signInToUpvoteRequests: "Log ind til upvote requests.",
    signInToUpvote: "Log ind til upvote.",
    signInToViewFollowedChannels: "Log ind til Vis Efterfulgt Kanaler",
    signInToVoteInPolls: "Log ind til vote i polls.",
    signInToYourKurotubeAccount: "Log ind til din KuroTube konto til send direkte beskeder og deltag real-tidspunkt grupper chats.",
    simulcastReleaseCalendar: "Simulcast Release Kalender",
    slowModeSeconds: "Slow Tilstand (sekunder)",
    sortBy: "Sorter af",
    start1On1Chat: "Start 1-på-1 Chat",
    startWatchingAnyVideoOrShort: "Start ser nogen video eller Short — din aktivitet vil vises lige here.",
    startsAt: "Starter ved",
    subProfileWithKidFriendlyContent: "Sub-profil med barn-friendly indhold filtrer",
    submitTrack: "Send Spor",
    subscriptionOptions: "Abonnement muligheder",
    subscriptionsExportedToOpml: "Abonnementer exported til OPML",
    subscriptionsFeed: "Abonnementer Feed",
    subtitleDubbingQuestBoard: "Undertekst & Dubbing Quest Board",
    subtitleFileHasNoValidDialogue: "Undertekst fil har nej gyldig dialogue cues.",
    subtitleFormatMustBeVttSrt: "Undertekst format skal være .vtt, .srt, eller .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Tryk nogen highlighted dato til inspect releases",
    tapCardForProfileFullCatalog: "Tryk kort for profil & fuld catalog",
    targetEpisode: "Target Episode",
    targetUserNotFound: "Target bruger ikke fundet.",
    targetVideo: "Target Video",
    targetVideoNotFound: "Target video ikke fundet.",
    tellViewersAboutYourChannelAnd: "Fortæl seere om Din kanal og upload tidsplan...",
    the15MinutePostEditWindow: "Den 15-minut opslag rediger vindue har expired.",
    theAccountOwnerHasHiddenSaved: "Den konto ejer har skjult gemt playlister per deres privatliv indstillinger.",
    theChannelOwnerHasTemporarilyDisabled: "Den kanal ejer har midlertidigt deaktiveret opslag fra følgere.",
    theCreatorDisabledCommunityContributionsFor: "Den skaber deaktiveret fællesskab contributions for Denne video.",
    thisRequestHasAlreadyBeenFulfilled: "Denne anmodning har already været fulfilled.",
    thisUserDoesNotAcceptIncoming: "Denne bruger gør ikke accepter incoming beskeder.",
    timeCapsule: "Tidspunkt Kapsel",
    timeCapsuleMode: "Tidspunkt Kapsel Tilstand",
    timeCapsuleUnlockTime: "Tidspunkt kapsel låse op tidspunkt",
    timeCapsuleCommentContentIsLocked: "Tidspunkt-kapsel kommentar indhold er låst indtil låse op tidspunkt.",
    today: "I DAG",
    toggleWatchlist: "Skift Watchlist",
    tomorrow1200: "I morgen 12:00",
    tonight1900: "Tonight 19:00",
    topComments: "Top Kommentarer",
    topRated: "Top Rated",
    topic: "Topic",
    topicTag: "Topic Tag",
    totalEpisodes: "Total Episodes",
    trackType: "Spor Skriv",
    translateComment: "Translate kommentar",
    tryChangingYourSearchKeywordsOr: "Prøv changing din søg nøgleord eller selecting den \"Alle\" filtrer.",
    unableToOpenConversation: "Unable til åbn conversation.",
    unableToOpenDmConversation: "Unable til åbn DM conversation.",
    unclaim: "Unclaim",
    unfollow: "Unfollow",
    unfollowedSeries: "Unfollowed series.",
    unsupportedFormatChoosePngJpgJpeg: "Unsupported format. Vælg .png, .jpg, .jpeg, .heic, eller .gif",
    upTo9Images: "Up til 9 billeder",
    uploadImage: "Upload billede",
    user: "Bruger",
    videoFeed: "Video Feed",
    videoLinkCopied: "Video link copied!",
    videoOptions: "Video muligheder",
    videoRemovedFromWatchHistory: "Video fjernet fra se historik.",
    videoSentToNewChat: "Video sendt til ny chat!",
    videoSharedToConversation: "Video delt til conversation!",
    videoSharedToDynamicPostsFeed: "Video delt til Dynamisk Opslag feed!",
    videosYouSavedToWatchLater: "Videoer du gemt til se senere.",
    videosYouWatchWillAutomaticallyAppear: "Videoer du se vil automatisk vises here.",
    viewChannel: "Vis Kanal →",
    viewFullWeeklySchedule: "Vis Full Weekly Tidsplan",
    viewKurowrapped: "Vis KuroTubeWrapped",
    viewPlaylist: "Vis playliste",
    viewPlaylistDetails: "Vis playliste details",
    viewSeries: "Vis Series",
    viewVideo: "Vis Video",
    viewVideoFeed: "Vis Video Feed",
    viewer: "seer",
    viewingFollowersList: "Visnings følgere liste",
    visual: "Visual:",
    vote: "Vote",
    votes: "stemmer",
    votes_2: "Stemmer",
    watchHistory: "Se Historik",
    watchHistoryIsEmpty: "Se historik er tom",
    watchHistoryRecordingPaused: "Se historik optagelse sat på pause.",
    watchHistoryRecordingResumed: "Se historik optagelse resumed.",
    watchParty: "Se Fest",
    watchPartyEventTitleIsRequired: "Se Fest begivenhed titel er påkrævet.",
    watchPartyScheduleCreated: "Se Fest tidsplan oprettet!",
    watchSeries: "Se Series",
    watching: "Watching",
    watchlist: "Watchlist",
    watchlistCompletion: "Watchlist Completion",
    watchlistStatus: "Watchlist status",
    watchlistStatus_2: "Watchlist Status",
    watchlistUpdated: "Watchlist opdateret",
    whenYouWatchAnimeCreateHighlight: "Når du se anime, opret højdepunkt klip, eller låse op badges i dag, dem øjeblikke vil reappear på denne dato næste år.",
    wordFilterCommaSeparated: "Ord Filtrer (comma-separated)",
    words: "ord",
    writeAConfidentialMessageForThe: "Skriv en confidential besked for den fremtiden...",
    writeAMessageOrAttachMedia: "Skriv en besked eller attach media første.",
    writeAMessageAttachAnImage: "Skriv en besked, attach en billede, eller vælg en video til send.",
    writeAMessage: "Skriv en besked...",
    writeAReply: "Skriv en svar...",
    writeYourPostContentFirst: "Skriv din opslag indhold første",
    yesterday: "I går",
    you: "Du",
    youAreBannedFromThisCircle: "Du er banned fra denne Cirkel.",
    youAreNotAMemberOf: "Du er ikke en medlem af denne conversation.",
    youCannotBlockOrMuteYour: "Du kan ikke bloker eller slå lyd fra din own konto.",
    youCannotEditThisMessage: "Du kan ikke rediger denne besked.",
    youCannotMessageYourOwnAccount: "Du kan ikke besked din own konto.",
    youDoNotHavePermissionTo: "Du gør ikke har tilladelse til rediger series owned af en anden skaber.",
    youHaveNotSubmittedAnyContributions: "Du har ikke submitted nogen contributions yet.",
    youLeftTheCircle: "Du left den Cirkel.",
    yourAccountIsCurrentlyRestricted: "Din konto er currently begrænset.",
    yourAccountIsSuspendedAndCannot: "Din konto er suspenderet og kan ikke perform social interactions.",
    yourCategory: "Din kategori",
    yourCustomPlaylistsAndWatchLater: "Din brugerdefineret playlister og Se Senere collection.",
    yourRating110: "Din Rating (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] detected",
    speakerLabelsDetected: " • Speaker labels detected",
    areAutoDetected: " er auto-detected).",
    atOnce: " ved once.",
    selectChannelVideo: "-- Vælg Kanal Video --",
    optional: "(Valgfri)",
    addEpisodeToSeason: "+ Tilføj Episode til Season",
    addOption: "+ Tilføj Mulighed",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Køre WebRTC SFU: lav-latency live broadcasting direkte fra kamera med per-skaber rum tokens.",
    msg_100Standard: "100 (Standard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live eller Livepeer Studio: ingests RTMP streams fra OBS/mobil apps og distributes HLS (.m3u8) URLs til den KuroTube afspiller.",
    msg_250Strict: "250 (Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Meanwhile, brug den Premiere funktion over for synchronized se parties med en venter rum og real live chat.",
    msg_30QuickTest: "30 (Quick Test)",
    aRevokedApiKeyCannotBe: "EN revoked API key kan ikke være rotated. Opret en ny key.",
    aRevokedWebhookCannotBeRe: "EN revoked webhook kan ikke være re-aktiveret.",
    aBExperimentStarted: "EN/B experiment startet!",
    aBExperiments: "EN/B Experiments",
    aBExperimentsTitleThumbnail: "EN/B Experiments (Titel & Thumbnail)",
    aVDurationDelta: "EN/V Duration Delta",
    accountSuspensionBan: "Konto Suspension (Ban)",
    activeEventsOnVideo: "Aktiv Begivenheder på Video",
    activeThumbnailPreview: "Aktiv thumbnail preview",
    addCard: "Tilføj Kort",
    addChapter: "Tilføj Chapter",
    addCharacterVoiceActorMusicLocation: "Tilføj tegn, stemme actor, musik, placering & trivia details på den tidslinje",
    addDescription: "Tilføj beskrivelse",
    addDetails: "Tilføj details",
    addEndScreen: "Tilføj Slut Screen",
    addEventToTimeline: "Tilføj Begivenhed til Tidslinje",
    addFromGallery: "Tilføj fra gallery",
    addOption_2: "Tilføj Mulighed",
    addRecordingLocationAndChooseA: "Tilføj optagelse placering og vælg en KuroTube kategori zone",
    addShortsAudio: "Tilføj Shorts Lyd",
    addToPlaylist: "Tilføj til playliste",
    addVideoInfoTrivia: "Tilføj video info & trivia",
    addVideoInteractions: "Tilføj video interactions",
    addWebhookSubscription: "Tilføj Webhook Abonnement",
    additionalEvidenceNoteOptional: "Additional Evidence Note (Valgfri)",
    adminOnly: "Administrator kun.",
    ageRestriction18Only: "Alder begrænsning (18+ kun)",
    aiContentDisclosed: "AI indhold disclosed",
    allAlbums: "Alle albums",
    allChannelVideos: "Alle Kanal Videoer",
    allInteractionsDisabled: "Alle interactions deaktiveret",
    allTime: "Alle Tidspunkt",
    allVisibility: "Alle Synlighed",
    allowCamera: "Tillad Kamera",
    allowCameraAndMicrophoneAccessTo: "Tillad kamera og microphone adgang til start optagelse Shorts.",
    allowCameraAndMicrophoneSoLive: "Tillad kamera og microphone so Live preview bliver aktiv.",
    allowEmbeddingEmbedOembed: "Tillad Embedding (Embed & oEmbed)",
    allowOtherCreatorsToUseAudio: "Tillad anden skabere til brug lyd eller klip for Shorts remixes.",
    allowPartnerCreatorsToCollaborateAnd: "Tillad partner skabere til collaborate og link Denne video.",
    allowReactionBarAndFloatingReactions: "Tillad reaktion linje og floating reaktioner along den video tidslinje.",
    allowReactionDuets: "Tillad Reaktion Duets",
    allowTheDislikeFeedbackButtonTo: "Tillad den dislike feedback knap til vises under den afspiller.",
    allowThisVideoToBeEmbedded: "Tillad Denne video til vær embedded på eksterne sites via chromeless embed, oEmbed, og RSS.",
    allowViewersToCapturePngWebp: "Tillad seere til capture PNG/WebP frames eller record kort gentager fra Denne video.",
    allowViewersToClip560s: "Tillad seere til clip 5-60s segments til del på en Clip page.",
    allowViewersToRecordSideBy: "Tillad seere til record side-af-side eller Billede-i-Billede reaktion videoer med originale source credit.",
    allowViewersToSubmitCommunitySubtitles: "Tillad seere til send fællesskab undertekster eller dubbing sporer for Denne video.",
    allowViewersToWriteAndDiscuss: "Tillad seere til skriv og discuss i den kommentarer afsnit.",
    alreadyLiveAiredNow: "Already Live / Aired Nu",
    alteredOrSyntheticAiContent: "Altered eller synthetic AI indhold",
    alternativeVideoResolution: "Alternative video opløsning",
    alternativeVideoTrackLabel: "Alternative video spor label",
    anAiUsageDisclosureLabelWill: "En AI Usage oplysning label vil vær attached til video details.",
    anIssueOccurredWhileLoadingThe: "En issue occurred mens indlæser den KuroTube Studio panel.",
    analyticsTimeRange: "Analytics tidspunkt range",
    analyzingVideo: "Analyzing video...",
    anyoneCanDiscover: "Anyone kan discover",
    apiWebhookUsageMetricsLiveData: 'API & Webhook-brugsmetrics (Live-data)',
    apiKeyCreatedSaveItNow: "API key oprettet. Gem det nu fordi det er kun shown once.",
    apiKeyName: "API Key Navn",
    apiKeyNameCannotBeEmpty: "API key navn kan ikke være tom.",
    apiKeyNotFoundOrDoes: "API key ikke fundet eller gør ikke belong til du.",
    apiKeyPermanentlyRevoked: "API key permanently revoked.",
    apiKeyRotatedThePreviousKey: "API key rotated. Den forrige key var deactivated straks.",
    appealApproved: "Anke Godkendt",
    appealReason: "Anke Reason",
    appealReasonIsRequired: "Anke reason er påkrævet.",
    appealRecordNotFound: "Anke record ikke fundet.",
    appealSentToAdminModerationTeam: "Anke sendt til Administrator moderering team",
    appears: "Vises",
    applyVisibility: "Anvend Synlighed",
    applyWinner: "Anvend Winner",
    approvePublishCard: "Godkend & Udgiv Kort",
    approveShow: "Godkend & vis",
    asset: "Asset:",
    attachYourChannelVideoOptional: "Attach Din kanal Video (valgfri)",
    attributes: "Attributes",
    audience: "Målgruppe",
    audienceRetentionCurvePerSecond: "Målgruppe Retention Curve (Per Sekund)",
    audioDescriptionAd: "Lyd Beskrivelse (AD)",
    audioDescriptionAdTracksMustBe: "Lyd Beskrivelse (AD) sporer skal være af skriv lyd.",
    audioDubbingInstrumentalTrack: "Lyd Dubbing / Instrumental Spor",
    audioDubbingLanguage: "Lyd dubbing sprog",
    audioDubbingTracks: "Lyd Dubbing Sporer",
    audioSyncOffsetMilliseconds: "Lyd synkroniser offset milliseconds",
    audioTrackLabel: "Lyd spor label",
    audioTrackLabelEGEnglish: "Lyd spor label (e.g., English Dub / Lyd Beskrivelse)",
    audio: "Lyd:",
    auditHistory: "Audit Historik",
    authenticationScopes: "Authentication & Scopes",
    authenticationIsRequiredToManageThe: "Authentication er påkrævet til administrer den Skaber API.",
    autoSelectTimerSeconds: "Auto-Vælg Timer (Sekunder)",
    avgLatency: "Avg Latency",
    avgViews: "avg visninger",
    avgWatch: "Avg Se:",
    back1Second: "Tilbage 1 sekund",
    backFromDescription: "Tilbage fra beskrivelse",
    backToStudioCameraGallery: "Tilbage til Studio Kamera & Gallery",
    backdrop: "Backdrop",
    bearerApiKeyForEndpointTest: "Bearer API Key for endpoint test",
    bestPublishingHours: "Best Publishing Timer",
    blockDanmakuSender: "Bloker danmaku sender",
    blockUser: "Bloker Bruger",
    brandSponsorPartnerNameOptional: "Brand / Sponsor Partner Navn (Valgfri)",
    broadcastPremiereDetails: "Broadcast & Premiere Details",
    broadcastTitle: "Broadcast Titel",
    broadcastTitleCannotBeEmpty: "Broadcast titel kan ikke være tom.",
    broadcastVisibility: "Broadcast Synlighed",
    browserWebviewWebrtcSupport: "Browser/WebView WebRTC Understøtter:",
    bulkChangeVisibility: "Bulk skift synlighed",
    bulkChangeZone: "Bulk skift zone",
    by: "Af",
    calloutText: "Callout tekst",
    calls: "calls",
    cameraHidden: "Kamera skjult",
    cameraIsNotReadyEnableCamera: "Kamera er ikke ready. Aktiver kamera tilladelse til record.",
    camera: "Kamera:",
    cancelCheck: "Annuller Tjek",
    cancelEdit: "Annuller Rediger",
    cancelTimer: "Annuller Timer",
    cannotRotateTheSecretOnA: "Kan ikke rotate den secret på en revoked webhook.",
    cardTargetVideo: "Kort target video",
    cardsEndScreens: "Cards & Slut Screens",
    changeSchedule: "Skift Tidsplan",
    channelAnalytics: "Kanal Analytics",
    chapter: "Chapter",
    chapterEditorTimeline: "Chapter Editor (Tidslinje)",
    chapterMarker: "Chapter marker",
    chapterName: "Chapter navn",
    chapterTitle: "Chapter titel",
    checkCancelledYouCanRetryAnytime: "Tjek annulleret. Du kan prøv igen når som helst uden losing kladde skifter.",
    checkVideoQualityBeforePublishing: "Tjek video kvalitet før offentliggørelse",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Tjekker metadata, thumbnail, undertekst overlap/hastighed, mørk video frames, og lyd levels på-enhed før offentliggørelse. Kun critical issues bloker offentliggørelse; privat drafts kan always vær gemt.",
    choiceOptions24Options: "Choice Muligheder (2–4 muligheder)",
    chooseARecordingLimitFrom15: "Vælg en optagelse grænse fra 15 til 180 sekunder",
    chooseAVideoFrameOrUpload: "Vælg en video frame eller upload en brugerdefineret billede",
    chooseFileFromDevice: "Vælg fil fra enhed...",
    chooseMp3AudioFromDevice: "Vælg MP3 / Lyd fra Enhed",
    chunkedUploadQueue: "Chunked Upload Sæt i kø",
    cleanChannelStatus: "Clean Kanal Status",
    clearLanguageSearch: "Ryd sprog søg",
    clearLocation: "Ryd Placering",
    clicks: "Clicks:",
    clipLinkCopied: "Clip link copied!",
    clipPublished: "Clip published!",
    clipTitle: "Clip Titel",
    closeAudioPicker: "Luk lyd picker",
    closeBroadcastDetails: "Luk Broadcast Details",
    closeDurationModal: "Luk duration modal",
    closeKurotubeStudio: "Luk KuroTube Studio",
    closeLiveBroadcast: "Luk Live Broadcast",
    closeLiveModal: "Luk live modal",
    closePost: "Luk Opslag",
    closeShortsCamera: "Luk Shorts Kamera",
    collaboration: "Collaboration",
    collaborationCommentsClipsReactionDuetRemix: "Collaboration, Kommentarer, Clips, Reaktion Duet, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated tags (Anime, Action...)",
    commentModerationUpdated: "Kommentar moderering opdateret",
    comments: "kommentarer",
    comments_2: "Kommentarer",
    community: "Fællesskab",
    communityViewerPermissions: "Fællesskab & Viewer Tilladelser",
    communityContributionReviewQueue: "Fællesskab Contribution Gennemgå Sæt i kø",
    communityContributionsSubDub: "Fællesskab Contributions (Sub & Dub)",
    communityGuidelinesViolation: "Fællesskab retningslinjer overtrædelse",
    communityPostPublished: "Fællesskab opslag published",
    communityPostPublished_2: "Fællesskab opslag published!",
    confirmReject: "Bekræft Afvis",
    connectingDeviceCamera: "Connecting enhed kamera...",
    connectingLiveCamera: "Connecting Live kamera...",
    contentIsIntendedForGeneralAudiences: "Indhold er intended for generelt audiences, teens, eller adults.",
    contributionRejectedWithReasonSentTo: "Contribution afvist med reason sendt til submitter.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Kontrol who kan se Denne video",
    copiedToClipboard: "Copied til clipboard",
    copy: "Kopier",
    copyClipLink: "Kopier Clip Link",
    copyCurl: "Kopier cURL",
    copyTheLinkAboveManually: "Kopier den link over manually.",
    correct: "Correct",
    couldNotDecodeInThisBrowser: "Kunne ikke decode i denne browser",
    coverImageUrl: "Dække billede URL",
    createATitleTypeToMention: "Opret en titel (type @ til nævn en kanal)",
    createAVertical916Upload: "Opret en vertical 9:16 upload",
    createClip: "Opret Clip",
    createClip560s: "Opret Clip (5–60s)",
    createCommunityPost: "Opret Fællesskab Opslag",
    createNewApiKey: "Opret Ny API Key",
    createNewPlaylist: "Opret Ny Playliste",
    createNewSeries: "Opret Ny Series",
    createPost: "Opret Opslag",
    creating: "Creating...",
    creatorApiRestEndpointTester: "Skaber API REST Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Skaber API, Webhooks & Integration Analytics",
    creatorChannelNotFoundForThis: "Skaber kanal ikke fundet for denne konto.",
    creatorOriginalWork: "Skaber Original Fungerer",
    creatorStudioMenu: "Skaber Studio Menu",
    critical: "Critical",
    criticalIssuesFoundDuringPreFlight: "Critical issues fundet under Pre-Flight QA tjek.",
    customThumbnailPngJpgWebp: "Brugerdefineret thumbnail (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku moderering opdateret",
    decisionPointBranch: "Decision Point (Branch)",
    decisionTypeToAppeal: "Decision Skriv til Anke",
    declarePaidSponsorshipsOrBrandPartnerships: "Declare betalte sponsorships eller brand partnerships",
    defaultPublicationZone: "Standard Publication Zone",
    deleteCard: "Slet kort",
    deleteChapter: "Slet chapter",
    deleteCommunityPost: "Slet fællesskab opslag",
    deleteEndScreen: "Slet slut skærm",
    deletePlaylist: "Slet playliste",
    deletePost: "Slet opslag",
    deleteSelected: "Slet Valgt",
    deleteSeries: "Slet Series",
    deleteVideo: "Slet video",
    delta: "Delta",
    devicePhoto: "Enhed Foto",
    directViewersToOtherEpisodesOr: "Direkte seere til anden episoder eller videoer på Din kanal",
    disableC: "Deaktiver C",
    displayFloatingLiveCommentsDirectlyOver: "Visning floating live kommentarer direkte over den video afspiller.",
    doNotAttachAVideo: "Gøre ikke attach en video",
    doesNotMeetTrackQualityStandards: "Gør ikke møde spor kvalitet standards.",
    donTShowThisVideoTo: "Don't vis Denne video til seere under 18.",
    draft: "KLADDE",
    draftHidden: "Kladde (Skjult)",
    draftSaved: "Kladde gemt",
    dragClipEnd: "Drag clip slut",
    dragClipStart: "Drag clip start",
    dragTheScrubberToPreviewLyrics: "Drag den scrubber til preview lyrics timing...",
    dubbedAlternativeVersion: "Dubbed / Alternative Version",
    eGOriginalWorkLicensePermission: "e.g. originale fungerer license tilladelse eller clip context",
    edit: "Rediger",
    editApprove: "Rediger & Godkend",
    editApproveXRaySuggestion: "Rediger & Godkend X-Ray Suggestion",
    editTracks: "Rediger & Sporer",
    editStreamDetails: "Rediger stream details",
    editThumbnail: "Rediger thumbnail",
    editVideoThumbnail: "Rediger video thumbnail",
    editXRayCard: "Rediger X-Ray Kort",
    effects: "Effects",
    enableADisclosureLabelIfVisuals: "Aktiver en oplysning label hvis visuals, voices, eller realistic scenes var generated ved hjælp af AI.",
    enableCameraMicrophone: "Aktiver Kamera & Microphone",
    enableIfTheVideoCoversPlot: "Aktiver hvis den video covers plot endings; seere med Spoiler Beskyttelse aktiveret vil få en advarsel før seeing previews/kommentarer.",
    end: "Slut",
    endScreenTargetVideo: "Slut skærm target video",
    endScreens: "Slut Screens",
    endpointsCopyExamples: "Endpoints & Kopier Examples",
    enterAtLeast2PollOptions: "Indtast ved least 2 poll muligheder.",
    enterBroadcastOrPremiereTitle: "Indtast broadcast eller Premiere titel...",
    episodeAddedToSeason: "Episode tilføjet til season!",
    episodeTitle: "Episode Titel",
    errorsRateLimit: "Errors / Rate Grænse",
    eventType: "Begivenhed Skriv",
    events: "Begivenheder:",
    exampleEpicClimaxBattleMoment: "Eksempel: Epic climax battle moment!",
    exampleNewEpisodeQACasual: "Eksempel: Ny Episode Q&EN, Casual Chat...",
    exampleStudioAnimediaId: "Eksempel: Studio Animedia ID",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Forklare why denne moderering decision bør vær reconsidered...",
    failedToAddEpisode: "Mislykkedes til tilføj episode.",
    failedToAddSeason: "Mislykkedes til tilføj season.",
    failedToApplyBulkAction: "Mislykkedes til anvend bulk action.",
    failedToApplyWinner: "Mislykkedes til anvend winner.",
    failedToApproveContribution: "Mislykkedes til godkend contribution.",
    failedToCopyText: "Mislykkedes til kopier tekst.",
    failedToCreateApiKey: "Mislykkedes til opret API key.",
    failedToCreateClip: "Mislykkedes til opret clip.",
    failedToCreatePlaylist: "Mislykkedes til opret playliste.",
    failedToCreateSeries: "Mislykkedes til opret series.",
    failedToCreateWebhook: "Mislykkedes til opret webhook.",
    failedToDeletePlaylist: "Mislykkedes til slet playliste.",
    failedToDeletePost: "Mislykkedes til slet opslag.",
    failedToDeleteSeries: "Mislykkedes til slet series.",
    failedToDeleteTrack: "Mislykkedes til slet spor.",
    failedToDeleteXRayCard: "Mislykkedes til slet X-Ray kort.",
    failedToGenerateAiSubtitles: "Mislykkedes til generate AI undertekster.",
    failedToImportShortVideo: "Mislykkedes til importer Short video.",
    failedToLoadStudioApiData: "Mislykkedes til indlæs Studio API data.",
    failedToLoadStudioManagementData: "Mislykkedes til indlæs studio management data.",
    failedToModerateComment: "Mislykkedes til moderate kommentar.",
    failedToModerateDanmaku: "Mislykkedes til moderate danmaku.",
    failedToPrepareVideoDraft: "Mislykkedes til prepare video kladde.",
    failedToProcessGalleryVideo: "Mislykkedes til proces gallery video.",
    failedToProcessSuggestion: "Mislykkedes til proces suggestion.",
    failedToProcessXRaySuggestion: "Mislykkedes til proces X-Ray suggestion.",
    failedToPublishPost: "Mislykkedes til udgiv opslag.",
    failedToReachWebhookEndpointCheck: "Mislykkedes til nå webhook endpoint (tjek CORS / server connectivity).",
    failedToReadVideoFileMetadata: "Mislykkedes til læst video fil metadata.",
    failedToRejectContribution: "Mislykkedes til afvis contribution.",
    failedToReorderCards: "Mislykkedes til reorder cards.",
    failedToRevokeApiKey: "Mislykkedes til tilbagekald API key.",
    failedToRevokeWebhook: "Mislykkedes til tilbagekald webhook.",
    failedToRollbackToBaseline: "Mislykkedes til rollback til baseline.",
    failedToRotateApiKey: "Mislykkedes til rotate API key.",
    failedToRotateWebhookSecret: "Mislykkedes til rotate webhook secret.",
    failedToRunPreFlightQa: "Mislykkedes til køre Pre-Flight QA media analysis.",
    failedToSaveABExperiment: "Mislykkedes til gem EN/B experiment.",
    failedToSaveInteractiveEvent: "Mislykkedes til gem interactive begivenhed.",
    failedToSaveLyrics: "Mislykkedes til gem lyrics.",
    failedToSaveReleaseSchedule: "Mislykkedes til gem release tidsplan.",
    failedToSaveShortRecording: "Mislykkedes til gem Short optagelse.",
    failedToSaveVideoChanges: "Mislykkedes til gem video skifter.",
    failedToSaveXRayCard: "Mislykkedes til gem X-Ray kort.",
    failedToSaveXRayEdit: "Mislykkedes til gem X-Ray rediger.",
    failedToSubmitAppeal: "Mislykkedes til send anke.",
    failedToTriggerWebhookEvent: "Mislykkedes til trigger webhook begivenhed.",
    failedToUpdateExperimentStatus: "Mislykkedes til opdater experiment status.",
    failedToUpdateStatus: "Mislykkedes til opdater status.",
    failedToUpdateWebhookStatus: "Mislykkedes til opdater webhook status.",
    failedToUploadTrack: "Mislykkedes til upload spor.",
    failedToUploadVideoFile: "Mislykkedes til upload video fil.",
    filterAnalyticsVideo: "Filtrer analytics video",
    filterAttachedTracksList: "Filtrer attached sporer liste",
    filterLanguages: "Filtrer languages...",
    filterThumbnailTranslationsList: "Filtrer thumbnail translations liste",
    filterTracks: "Filtrer sporer...",
    filterVideoType: "Filtrer video skriv",
    filterVisibility: "Filtrer synlighed",
    filters: "Filtre",
    fixSuggestion: "Fix suggestion:",
    flip: "Flip",
    forward1Second: "Spol frem 1 sekund",
    frameLoopCapture: "Frame & Gentag Capture",
    frameSamplingUnsupportedCorsBlocked: "Frame sampling unsupported / CORS blokeret",
    generatingThumbnailSprite: "Generating thumbnail & sprite...",
    goLive: "Gå Live",
    h: "h",
    heart: "Heart",
    hidden: "Skjult",
    hideDraft: "Skjul kladde",
    homeCardPreview: "Forside Kort Preview",
    httpsYourDomainComWebhook: "KuroTube",
    iHaveReviewedTheNonCritical: "I har reviewed den non-critical advarsler under og stadig ønsker til tillad offentliggørelse Denne video.",
    importLrcVttFileToPreview: "Importer .LRC / .VTT Fil til Preview",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "I client WebView/SPA tilstand, HTTP OPSLAG deliveries til eksterne endpoints brug direkte fetch og er underlagt til den destination endpoint CORS politik. I Cloud Functions deployments, deliveries køre server-til-server uden CORS limits.",
    inVideoCards: "I-Video Cards",
    indonesianDubbing: "Indonesian Dubbing",
    integrationNameEGObsAutomation: "Integration navn (e.g. OBS Automation)",
    interactiveEventSaved: "Interactive begivenhed gemt!",
    interactiveTimelineEditor: "Interactive Tidslinje Editor",
    interactiveVideoBranchingQuizPoll: "Interactive Video (Branching, Quiz, Poll)",
    interactiveVideoAnalytics: "Interactive Video Analytics",
    intro: "Intro",
    invalidFile: "Ugyldig fil.",
    invalidShortVideoFormat: 'Ugyldigt Short-videoformat.',
    isThisVideoMadeForKids: "Er Denne video lavet for børn? (Påkrævet)",
    issueApiKey: "Issue API Key",
    jumpSec: "Jump (sec)",
    kuroAnalytics: "KuroTube Analytics",
    kurotubeCreator: "KuroTube Skaber",
    kurotubeCreatorChannel: "KuroTube skaber kanal.",
    kurotubeGuest: "KuroTube Gæst",
    kurotubeStudioEncounteredAnError: "KuroTube Studio Encountered en Fejl",
    kurotubeStudioManagementTools: "KuroTube Studio Management Værktøjer",
    kurotubeStudioModes: "KuroTube Studio Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio kun displays real metrics fra din visninger, se tidspunkt, kommentarer, og abonnementer. Upload og se Dine videoer til start optagelse telemetry.",
    kurotubeZoneCategory: "KuroTube Zone / Kategori",
    last30Days: "Sidste 30 Dage",
    last7Days: "Sidste 7 Dage",
    last90Days: "Sidste 90 Dage",
    lastUsed: "Sidste brugt:",
    licenseDistributionRights: "License & Distribution Rights",
    lighting: "Lighting",
    likes: "synes godt om",
    limit: "Grænse",
    liveAudio: "Live Lyd",
    liveInteractionModerationSyncedSettings: "Live Interaction & Moderering (Synced Indstillinger)",
    liveReadinessPremiereSchedule: "Liveberedskab & premiere-tidsplan",
    liveStreamingStatus: "Live Streaming Status",
    liveTelemetryStatisticalVerdict: "Live Telemetry & Statistical Verdict",
    location: "Placering",
    locationContentZone: "Placering & Indhold Zone",
    locationZone: "Placering • Zone",
    lyricsJapanese: "Lyrics (Japanese)",
    lyricsContentOrFileIsEmpty: "Lyrics indhold eller fil er tom.",
    lyricsLabelEGRomajiEnglish: "Lyrics label (e.g., Romaji + English Oversættelse)",
    lyricsLanguage: "Lyrics sprog",
    lyricsTrackLabel: "Lyrics spor label",
    madeForKids: "Lavet for Børn",
    madeSpecificallyForKids: "Lavet specifically for Børn",
    mainThumbnail: "Main Thumbnail",
    manageContentPlaylists: "Administrer Indhold & Playlists",
    manageInteractionsCollaboration: "Administrer Interactions & Collaboration",
    manageSha256HashedApiKeys: "Administrer SHA-256 hashed API keys, rate-begrænset REST endpoints, og HMAC-SHA256 signed webhooks.",
    manageStudio: "Administrer Studio",
    markAsInstrumentalTrackFor1: "Marker som Instrumental Spor (for 1-tryk Karaoke tilstand)",
    markAsSpoilerFollowsSpoilerGuard: "Marker som Spoiler (følger Spoiler Beskyttelse regler)",
    markClipAsSpoiler: "Marker Clip som Spoiler",
    markThisVideoAsGreatFor: "Marker Denne video som fantastisk for sprog practice med Study Tilstand, undertekst vocab capture & line looping.",
    markVideoAsSpoilerHeavy: "Marker Video som Spoiler Heavy",
    max3ThumbnailVariants2Title: "Maks. 3 thumbnail variants & 2 titel variants • 95% Z-test significance + retention guardrail",
    maxRetries: "Maks. prøver igen:",
    mediaMetadataCheckBeforePublishing: "Media & metadata tjek før offentliggørelse",
    mentionChannel: "Omtale kanal",
    messageCannotBeEmpty: "Besked kan ikke være tom.",
    mic: "Mic",
    microphoneMuted: "Microphone lydløs",
    minSamplesVariant: "Min Samples/Variant:",
    moderationWarning: "Moderering Advarsel",
    more: "Mere",
    moveDown: "Flyt down",
    moveUp: "Flyt up",
    moveZone: "Flyt Zone",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, eller MKV • Automatisk åbner Tilføj details skærm",
    multiPartSeries: "Multi-Part Series",
    mute: "Slå lyd fra",
    muted: "Muted",
    myVideoContainsPaidPromotion: "My video indeholder betalte promotion",
    newApiKeyShownOnceOnly: "Ny API Key (Shown Når først Kun)",
    newEpisodeDraftViaApi: "Ny Episode Kladde via API",
    newPlaylistName: "Ny playliste navn",
    newPlaylistVisibility: "Ny playliste synlighed",
    newSeries: "Ny Series",
    newShort: "Ny Short",
    newUpdateFromKurotubeStudio: "Ny opdater fra KuroTube Studio!",
    newUpload: "Ny Upload",
    newUploadsAndInteractionsAreDisabled: "Ny uploader og interactions er deaktiveret indtil en Administrator godkender din anke.",
    newVideo: "Ny Video",
    noActiveABExperimentsYet: "Nej aktiv EN/B experiments yet. Åbn den video editor i My Videoer til start variant testing.",
    noApiKeysYetCreateYour: "Nej API keys yet. Opret din første key over til adgang Skaber REST endpoints.",
    noChaptersYetClickAddChapter: "Nej kapitler yet. Klik Tilføj Chapter til split video segments.",
    noCommentsOnYourVideosYet: "Nej kommentarer på Dine videoer yet.",
    noCommunityPostsForYourChannel: "Nej fællesskab opslag for Din kanal yet.",
    noCommunityXRaySuggestionsAwaiting: "Nej fællesskab X-Ray suggestions awaiting gennemgå.",
    noCompletePlaybackSessionsYetTo: "Nej fuldført afspilning sessions yet til bygge en retention curve. Se one af Dine videoer på den Se page for en few sekunder til record real samples.",
    noDanmakuOnYourVideosYet: "Nej danmaku på Dine videoer yet.",
    noEndScreenVideoRecommendationsYet: "Nej slut skærm video anbefalinger yet.",
    noIncomingContributionsForYourVideos: "Nej incoming contributions for Dine videoer yet.",
    noInteractiveCardsScheduledAtAny: "Nej interactive cards planlagt ved nogen timestamp yet.",
    noInteractiveEventsDecisionQuizPoll: "Nej interactive begivenheder (Decision/Quiz/Poll) eller seer responses recorded yet.",
    noInteractiveEventsYet: "Nej interactive begivenheder yet.",
    noMatchingChannelsFound: "Nej der matcher kanaler fundet.",
    noPlaylistsYetCreateYourFirst: "Nej playlister yet. Opret din første playliste under.",
    noPremiereSchedulesYet: "Nej Premiere Tidsplaner Yet",
    noRealAnalyticsDataYet: "Nej Real Analytics Data Yet",
    noSavedPlaylistsYet: "Nej gemt playlister yet.",
    noSessionRecordsInThisCategory: "Nej session records i denne kategori yet.",
    noValidLyricsTimestampsFoundUse: "Nej gyldig lyrics tidsstempler fundet (brug LRC [mm:ss.xx] eller VTT format).",
    noValidSubtitleTimeCuesFound: "Nej gyldig undertekst tidspunkt cues fundet (understøtter VTT, SRT, ASS).",
    noVideosInThisFilter: "Nej Videoer i Denne Filtrer",
    noVideosOnThisChannelYet: "Nej videoer på Denne kanal yet",
    noWebhookEventDeliveriesYet: "Nej webhook begivenhed deliveries yet.",
    noXRayCardSuggestionsSubmitted: "Nej X-Ray Kort suggestions submitted for Dine videoer yet.",
    noXRayCardsForThis: "Nej X-Ray cards for Denne video yet.",
    noItIsNotMadeFor: "Nej, det er ikke lavet for børn",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 bekræftelse",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-critical advarsler acknowledged. Video er ready til udgiv.",
    officialAnimatedSeries: "Officielle animeret series.",
    on: "PÅ",
    onlyAdminsOrModeratorsCanExecute: "Kun Admins eller Moderators kan execute moderering actions.",
    onlyAdminsOrModeratorsCanProcess: "Kun Admins eller Moderators kan proces anker.",
    onlyTheSha256HashIs: "Kun den SHA-256 hash er gemt i den database. Rotate den key hvis lost.",
    openAnyVideoInTheContent: "Åbn nogen video i den Indhold eller Rediger & Sporer fane, derefter indstil Synlighed til Scheduled / Premiere.",
    openQa: "Åbn QA",
    openWaitingRoom: "Åbn Venter Rum",
    option: "Mulighed",
    optionalImageUrlHttpsOr: "Valgfri billede URL (KuroTube eller ./...)",
    optionalLinkHttpsOrWatch: "Valgfri link (KuroTube eller /se/...)",
    orient: "Orient",
    originalVideoLanguage: "Original Video Sprog",
    paidPromotionBrand: "Betalte promotion & brand",
    pasteYourBearerApiKeyKrt: "Indsæt din Bearer API key (krt_live_...)",
    pathsCompleted: "paths fuldført",
    pause: "Pause",
    paused: "Sat på pause",
    percentageOfViewersRetainedUpTo: "Percentage af seere retained up til hver timestamp baseret på real afspilning samples.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & certain funktioner vil vær begrænset for child sikkerhed.",
    pick: "Vælg",
    pickAQuickPhotoOrUpload: "Vælg en quick foto eller upload fra gallery:",
    pickDeviceVideo: "Vælg Enhed Video",
    pickVideoFromGalleryDeviceStorage: "Vælg video fra gallery / enhed storage",
    playlistCreated: "Playliste oprettet",
    playlistDeleted: "Playliste slettet",
    playlistNameEGEpisodes1: "Playliste navn (e.g. Episodes 1-12 Collection)",
    playlistNameEGFavoriteAnime: "Playliste navn (e.g., Favorit Anime 2026)",
    playlistTitleCannotBeEmpty: "Playliste titel kan ikke være tom.",
    playlistVisibility: "Playliste synlighed",
    pleaseSignInFirstToAccess: "Venligst Log ind første til adgang KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Venligst skriv din anke reason første.",
    poll: "Poll",
    pollOptions: "Poll Muligheder",
    popularChoicePaths: "Populære Choice Paths:",
    post: "Opslag",
    postAttachment: "Opslag attachment",
    postDeleted: "Opslag slettet",
    practice: "Practice",
    practiceMode: "PRACTICE TILSTAND",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analysis annulleret. Video kladde bliver safe.",
    preFlightQaCompletedWithSome: "Pre-Flight QA fuldført med nogle non-critical advarsler.",
    preFlightQaReady: "Pre-Flight QA Ready",
    prePublishPreFlightQa: "Pre-Udgiv Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Premiere videoer funktion en countdown venter rum og real-tidspunkt live chat før afspilning begynder.",
    premieresScheduledReleases: "Premieres & Scheduled Releases",
    preparingAddDetailsScreen: "Forbereder Tilføj details skærm...",
    preparingThumbnails: "Forbereder thumbnails...",
    preview: "Preview",
    previewFrom: "Preview fra",
    primaryThumbnailDefault: "Primære Thumbnail (Standard)",
    private: "Privat",
    privateVideoDraftTitle: "Privat video kladde titel",
    privateDraft: "privat/kladde",
    proposer: "Proposer:",
    public: "offentlig",
    public_2: "Offentlig",
    publicCommunityCircleFeed: "Offentlig • Fællesskab & Cirkel Feed",
    publishClip: "Udgiv Clip",
    publishPost: "Udgiv Opslag",
    publishVideosToCompareReleaseHour: "Udgiv videoer til compare release tidspunkt performance.",
    published: "Published",
    publishing: "Publishing...",
    qaReportIsStaleReRun: "QA rapporter er stale • Re-run før offentliggørelse",
    questionOrInteractiveChoicePrompt: "Question eller interactive valg prompt...",
    queueHistory: "Sæt i kø & Historik",
    quizAccuracy: "Quiz Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Quiz svar explanation shown efter seer svarer...",
    quotaOnDeviceProcessing: "Quota & På-Enhed Behandler",
    range: "range",
    range15180Seconds: "range 15–180 sekunder",
    rateLimitErrorSchemaWebhookHmac: "Rate Grænse, Fejl Schema & Webhook HMAC Bekræftelse",
    reRunQa: "Re-run QA",
    readyToEditDetails: "Ready til rediger details",
    readyToSaveOnUploadSave: "Ready til gem på Upload/Gem",
    realMultiViewerLiveStreamingIs: "Real multi-seer live streaming er ikke simulated eller faked i denne local WebView environment fordi RTMP/HLS eller WebRTC broadcasting kræver en eksterne ingest server og SFU/CDN.",
    realTimeAnalytics: "Real-Tidspunkt Analytics",
    realTimeDanmaku: "Real-Tidspunkt Danmaku",
    realTimeTimelineReactions: "Real-Tidspunkt Tidslinje Reaktioner",
    reason: "Reason:",
    recentContent: "Seneste Indhold",
    recommendedProductionIntegrationOptions: "Anbefalede Production Integration Muligheder:",
    recordingOutputIsEmptyMakeSure: "Recording output er tom. Lav sure den kamera er aktiv eller importer en video fra gallery.",
    redeliverySucceeded: "Redelivery succeeded!",
    refreshAnalytics: "Opdater analytics",
    regardlessOfYourLocationYouAre: "Regardless af din placering, du er legally påkrævet til overholde med den Children's Online Privatliv Protection Act (COPPA) & KuroTube Fællesskab Retningslinjer.",
    regardlessOfYourLocationYouRe: "Regardless af din placering, du're legally påkrævet til overholde med den Children's Online Privatliv Protection Act (COPPA). Fortæl us whether din indhold er lavet for børn.",
    regularVideo: "Regular Video",
    releaseScheduleAddedToCalendar: "Release tidsplan tilføjet til Kalender!",
    reload: "Genindlæs",
    reloadStudio: "Genindlæs Studio",
    remixCreation: "Remix creation",
    removeAudio: "Fjern Lyd",
    removeFromQueue: "Fjern fra sætte i kø",
    removeImage: "Fjern billede",
    removePoll: "Fjern Poll",
    replace: "Replace",
    reportNotFound: "Rapporter ikke fundet.",
    reselectFile: "Reselect fil",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Begrænse certain chat funktioner per COPPA politik",
    resume: "Genoptag",
    retouch: "Retouch",
    retry: "Prøv igen",
    retryFailed: "Prøv igen mislykkedes.",
    retryAfterWaitSecondsWhenHttp: "Prøv igen-Efter: Vent sekunder når HTTP 429 RATE_BEGRÆNSET er returned",
    reviewCommunitySubtitlesDubbingAndX: "Gennemgå fællesskab undertekster, dubbing, og X-Ray Info Kort suggestions før offentliggørelse til den se page.",
    reviewerNote: "Reviewer Note:",
    revoked: "Revoked",
    rollbackBaseline: "Rollback Baseline",
    rotate: "Rotate",
    rotateSecret: "Rotate Secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection Tilgængelig",
    runABTest: "Køre EN/B Test",
    running: "Running...",
    s: "s",
    savePublishCard: "Gem & Udgiv Kort",
    savePublishLyricsTrack: "Gem & Udgiv Lyrics Spor",
    saveCardChanges: "Gem Kort Skifter",
    saveDraft: "Gem Kladde",
    saveNewSeries: "Gem Ny Series",
    savePlaylist: "Gem Playliste",
    savePrivateDraft: "Gem Privat Kladde",
    saveSchedule: "Gem Tidsplan",
    saveSettings: "Gem Indstillinger",
    saveThisVideoToYourChannel: "Gem Denne video til Din kanal playliste collection eller series",
    saveWebhook: "Gem Webhook",
    sceneContextDescription: "Scene context beskrivelse...",
    schedulePremiere: "Tidsplan & Premiere",
    scheduleEpisodeRelease: "Tidsplan Episode Release",
    scheduleLatestVideoAsPremiere: "Tidsplan Seneste Video som Premiere",
    scheduleNotSet: "Tidsplan ikke indstil",
    scheduled: "Scheduled",
    scheduledReleaseTime: "Scheduled release tidspunkt",
    scheduledReleaseTime_2: "Scheduled Release Tidspunkt",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH sporer skal være af skriv undertekst.",
    searchAiCaptionTargetLanguage: "Søg AI tekstning target sprog...",
    searchOrTypeCityCountryE: "Søg eller skriv af / land (e.g. Tokyo, Japan)",
    searchVideoTitleOrZone: "Søg video titel eller zone...",
    searchingChannels: "Searching kanaler...",
    seasonsFor: "Seasons for",
    sec: "sec",
    second: "Sekund",
    secondsBeforeEnd: "Sekunder før slut",
    select916ShortsVideo: "Vælg 9:16 Shorts Video",
    selectASeasonAndVideoFirst: "Vælg en season og video første.",
    selectAValidScheduledBroadcastTime: "Vælg en gyldig planlagt broadcast tidspunkt.",
    selectAnImageFilePngJpg: "Vælg en billede fil (PNG/JPG/WebP) for den thumbnail.",
    selectAnImageFilePngJpg_2: "Vælg en billede fil (PNG/JPG/WebP) for thumbnail oversættelse.",
    selectAtLeastOneValidApi: "Vælg ved least one gyldig API tilladelse scope.",
    selectAtLeastOneWebhookEvent: "Vælg ved least one webhook begivenhed skriv.",
    selectAudience: "Vælg målgruppe",
    selectFiles: "Vælg Filer",
    selectHd169VideoFile: "Vælg HD / 16:9 video fil fra enhed",
    selectLanguageForThumbnailTranslation: "Vælg sprog for thumbnail oversættelse",
    selectManually: "Vælg Manually",
    selectMultiPartEpisodes: "Vælg Multi-Part Episodes",
    selectRemovedVideo: "Vælg Fjernet Video",
    selectRestEndpoint: "Vælg REST Endpoint",
    selectVideoFile: "Vælg video fil",
    selectVideoFilesToUpload: "Vælg video filer til upload",
    selected: "valgt",
    seriesDeleted: "Series slettet.",
    seriesId: "Series ID",
    seriesTitleEGAzureHorizon: "Series titel (e.g. Azure Horizon)",
    sessions: "sessions",
    setAsPremiere: "Indstil som Premiere",
    setTitleVisibilityAndAudienceCompliance: "Indstil titel, synlighed, og målgruppe compliance",
    setUpPremiereCountdown: "Indstil up premiere countdown",
    shareLatestEpisodeAnnouncementsOrGreet: "Del seneste episode meddelelser eller greet din fans...",
    shareStreamLink: "Del Stream Link",
    shortSeriesSynopsis: "Short series synopsis...",
    shortsVertical916: "Shorts (Vertical 9:16)",
    shortsVideoDuration: "Shorts Video Duration",
    shortsVideoDurationSlider15To: "Shorts video duration slider 15 til 180 sekunder",
    show: "Vis",
    showComment: "Vis kommentar",
    showCountdownLiveChatRoomBefore: "Vis countdown & live chat rum før den video afspiller.",
    showDanmaku: "Vis danmaku",
    showDislikeCount: "Vis dislike count",
    showLess: "Vis mindre",
    shownWhenAViewerSLanguage: "Shown når en seer's sprog gør ikke har en localized thumbnail.",
    sign: "LOG",
    signInNow: "Log ind Nu",
    signInToDeleteVideos: "Log ind til slet videoer.",
    signInToKurotubeStudio: "Log ind til KuroTube Studio",
    signInToManageUploadQueues: "Log ind til administrer upload køer, video indhold, retention analytics, og kanal Premieres.",
    signInToSubmitAnAppeal: "Log ind til send en anke.",
    signLanguageInterpreterPip: "Log Sprog Interpreter (PiP)",
    signLanguageTracksMustBeOf: "Log Sprog sporer skal være af skriv video.",
    someTracksFailedToUpload: "Nogle sporer mislykkedes til upload.",
    splitEpisodeSegmentsSoViewersCan: "Split episode segments so seere kan jump til key øjeblikke",
    standardDubbingAudio: "Standard Dubbing / Lyd",
    standardKurotubeLicense: "Standard KuroTube License",
    standardSubtitles: "Standard Undertekster",
    standardVideoVersion: "Standard Video Version",
    start: "Start",
    startSeconds: "Start (sekunder)",
    startPart: "Start Part",
    startTimeForChapter: "Start tidspunkt for chapter",
    stop: "Stop",
    stopPracticeMode: "Stop practice tilstand",
    stopShortsRecording: "Stop Shorts optagelse",
    storageUsed: "Storage brugt:",
    studioComplianceQuality: "Studio Compliance & Kvalitet",
    studyFriendly: "Study Friendly",
    studyFriendly_2: "Study-Friendly",
    submitModerationAppeal: "Send Moderering Anke",
    subtitleFileIsEmpty: "Undertekst fil er tom.",
    subtitleLabel: "Undertekst label",
    subtitleLabelAutoFilledByLanguage: "Undertekst label (auto-filled af sprog)",
    subtitleLanguage: "Undertekst sprog",
    subtitlesVttSrtAssAiCaptions: "Undertekster (VTT / SRT / ASS) & AI Tekstning",
    subtitlesAudio: "Undertekster & Lyd",
    subtitlesLyricsAudioVideo: "Undertekster, Lyrics, Lyd & Video",
    suchAsPaidProductPlacementSponsorships: "Such som betalte product placering, sponsorships, eller endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Synced Lyrics & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Tryk Upload over til vælg en video og fuldført dets offentliggørelse details.",
    targetAiSubtitleLanguage: "Target AI undertekst sprog",
    tellViewersAboutYourVideoTimestamps: "Fortæl seere om Din video, tidsstempler, credits, eller #tags",
    testNewUploadEvent: "Test ny_upload Begivenhed",
    testThumbnailsTitlesWithStatisticalSignificance: "Test thumbnails & titles med statistical significance",
    testTitlesAndThumbnails: "Test titles og thumbnails",
    theVideoOwnerDisabledClipCreation: "Den video ejer deaktiveret clip creation for Denne video.",
    thereAreNoActiveWarningsOr: "There er nej aktiv advarsler eller moderering sanctions på Din konto.",
    thumbnailSubtitles: "Thumbnail & Undertekster",
    thumbnailBUrlData: "Thumbnail B URL / data",
    thumbnailCUrlData: "Thumbnail C URL / data",
    thumbnailTranslations: "Thumbnail Translations",
    thumbnailVariantC: "Thumbnail Variant C",
    time: "Tidspunkt:",
    timestampSeconds: "Timestamp (Sekunder)",
    titleEGFrierenSawanoHiroyuki: "Titel (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Titel & Thumbnail EN/B Experiment",
    titleThumbnailABExperiments: "Titel & Thumbnail EN/B Experiments",
    titleThumbnailRolledBackToBaseline: "Titel & thumbnail rolled tilbage til baseline.",
    titleThumbnailOrTrackListChanged: "Titel, thumbnail, eller spor liste ændret since den sidste QA rapporter. Re-køre QA før offentliggørelse til beholde resultater accurate.",
    to: "til",
    toHelpViewersDiscoverYourVideo: "til hjælp seere discover Din video.",
    topicBroadcastNote: "Topic / Broadcast Note",
    totalCalls: "Total Calls",
    totalDuration: "Total Duration:",
    totalViews: "total visninger",
    trackRemoved: "Spor fjernet",
    trackVersionHistory: "Spor Version Historik",
    unlisted: "ikke-listet",
    unlisted_2: "Ikke-listet",
    unpin: "Fjern fastgørelse",
    unsupportedVideoFormat: "Unsupported video format.",
    upcomingEpisodeTitle: "Upcoming Episode Titel",
    upload: "Upload",
    upload1OrMultipleAudioDubs: "Upload 1 eller Multiple Lyd Dubs",
    upload1OrMultipleVideoDub: "Upload 1 eller Multiple Video Dub Sporer",
    upload1OrMultipleVttSrt: "Upload 1 eller Multiple VTT / SRT / ASS Filer",
    uploadFailed: "Upload mislykkedes",
    uploadFormat: "Upload Format",
    uploadFromGallery: "Upload fra gallery",
    uploadNow: "Upload Nu",
    uploadSequentialAnimeTutorialEpisodes: "Upload sequential anime / tutorial episoder",
    uploadVideosViaTheUploadTab: "Upload videoer via den Upload fane til administrer details, undertekster, og release tidsplaner here.",
    uploadingDetails: "Uploader details...",
    uploadingVideo: "Uploader video...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Uploader er automatisk sat på pause fordi \"Upload over Wi-Fi kun\" tilstand er aktiv.",
    uploadsAreSplitInto256Kb: "Uploader er split i 256 KB chunks so de kan safely genoptag hvis disconnected. Thumbnail candidates og søg sprites er extracted direkte på-enhed før opening den Tilføj details skærm.",
    usage: "Usage:",
    useTheEditButtonOnEach: "Brug rediger-knappen på hver video til ved administrere synlighed, målgruppe COPPA, titel-@kanal-nævnelser, betalte promoveringer, tidslinjekapitler, AI-undertekster og slutskærme.",
    useTheSliderOrLeftRight: "Brug den slider eller left/lige pil keys på en marker til shift sekunder.",
    userIsNotAuthenticated: "Bruger er ikke authenticated.",
    userNotFound: "Bruger ikke fundet.",
    variantBThumbnail: "Variant B Thumbnail",
    variantBTitleMax2Title: "Variant B Titel (Maks. 2 titel variants total)",
    versionHistory: "Version Historik",
    viaInviteLinkOnly: "Via inviter link kun",
    videoCards: "Video Cards",
    videoChapters: "Video Kapitler",
    videoDeleted: "Video slettet",
    videoDescriptionUpTo10000Characters: "Video beskrivelse up til 10000 tegn",
    videoDetailsUploadedSaved: "Video details uploaded & gemt",
    videoDubbingTrackLanguageVersion: "Video Dubbing Spor / Sprog Version",
    videoDubbingTrackLanguage: "Video dubbing spor sprog",
    videoDubbingTracks: "Video Dubbing Sporer",
    videoFrameOptions: "Video Frame Muligheder",
    videoFrameSampling: "Video Frame Sampling",
    videoLocation: "Video Placering",
    videoMoodVibeMoodDiscovery: "Video Mood / Vibe (Mood Discovery)",
    videoMoodSpoilerProtectionAiLanguage: "Video Mood, Spoiler Protection, AI, Sprog & Tags",
    videoNotFound: "Video ikke fundet.",
    videoPassedAllPreFlightQa: "Video passed alle Pre-Flight QA tjekker!",
    videoPreview: "Video Preview",
    videoReadyCompleteDetailsBeforePublishing: "Video ready! Fuldført details før offentliggørelse.",
    videoRemoval: "Video Removal",
    videoSyncOffsetMilliseconds: "Video synkroniser offset milliseconds",
    videoTagsCommaSeparatedMax20: "Video Tags (Comma-separated, maks. 20)",
    videoTitleIsRequired: "Video titel er påkrævet.",
    videoTitleMustBe100Characters: "Video titel skal være 100 tegn eller fewer.",
    videoTrackLabel: "Video spor label",
    videosCommentsCommunityPosts: "videoer, kommentarer & fællesskab opslag",
    viewAll: "Se alle",
    viewerClipping: "Viewer Clipping",
    viewerSuggestions: "Viewer Suggestions",
    viewers: "seere",
    views: "visninger",
    visibility: "Synlighed",
    warningHistoryAppealStatus: "Advarsel Historik & Anke Status",
    warnings: "Advarsler",
    webhookCreatedCopyYourHmacSigning: "Webhook oprettet. Kopier din HMAC logge ind secret nu.",
    webhookDeliveryLogNotFound: "Webhook delivery log ikke fundet.",
    webhookDeliveryLogsMax5Retries: "Webhook Delivery Logs (Maks. 5 Prøver igen + Dead Letter)",
    webhookEnabled: "Webhook aktiveret.",
    webhookEndpointUrl: "Webhook Endpoint URL",
    webhookEndpointUrlIsInvalidOr: "Webhook endpoint URL er ugyldig eller blokeret.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC Signing Secret (Shown Når først Kun)",
    webhookName: "Webhook Navn",
    webhookNameEGDiscordRelay: "Webhook navn (e.g. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook navn kan ikke være tom.",
    webhookNotFound: "Webhook ikke fundet.",
    webhookRevoked: "Webhook revoked.",
    webhookSigningSecretRotated: "Webhook logge ind secret rotated.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT gemt i blob.",
    whatAreYouWorkingOnShare: "What er du arbejde på? Del klip, polls, eller din seneste release...",
    winningVariantAppliedToVideo: "Winning variant applied til video!",
    writeAClearRejectionReasonFor: "Skriv en ryd rejection reason for den contributor...",
    writeAMessageOrAttachA: "Skriv en besked eller attach en foto/video første.",
    writeFullEpisodeSynopsisKeyChapter: "Skrive fuld episode synopsis, key chapter tidsstempler, musik credits, refererer til links, eller @nævn collaborator kanaler...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <begivenhed_id> (brug som idempotency key)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Grænse: Maksimal requests per minut for den API key",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Remaining quota i den aktiv vindue",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Nulstil: Epoch sekunder når den quota nulstiller",
    xRayCardCategory: "X-Ray kort kategori",
    xRayCardEditedPublished: "X-Ray Kort edited & published.",
    xRayCardUpdated: "X-Ray kort opdateret.",
    xRayInfoCards: "X-Ray Info Cards",
    xRayInfoCardsCommunitySuggestions: "X-Ray Info Cards & Fællesskab Suggestions",
    xRayPublishStatus: "X-Ray udgiv status",
    xRaySuggestionEditedPublished: "X-Ray suggestion edited & published.",
    xRaySuggestions: "X-Ray Suggestions",
    yesItIsMadeForKids: "Ja, det er lavet for børn",
    youCanChoose1ImageFor: "Du kan vælg 1 billede for den valgt sprog, eller vælg multiple filer named ",
    youDoNotHaveAnySeries: "Du gør ikke har nogen series yet. Opret din første series over!",
    youDoNotHavePermissionTo: "Du gør ikke har tilladelse til slet Denne video.",
    youDoNotHavePermissionTo_2: "Du gør ikke har tilladelse til rediger Denne video.",
    yourAccountIsSuspendedBanned: "Din konto er Suspenderet (Banned)",
    zone: "Zone:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " konti til administrer demo seeder, moderering, bruger feedback, og sikkerhed.",
    demoBadgeOnCards: "\"DEMO\" Badge på Cards",
    demoBadgeShown: "\"DEMO\" badge shown.",
    demoFiles: "/demo/ Filer",
    accessDeniedAdminOnly: "Adgang Afvist • Administrator Kun",
    accountAppeal: "Konto Anke",
    accountBanLifted: "Konto ban lifted.",
    actionReasonNoteForWarningBan: "Action reason note (for advarsel / ban)...",
    active: "Aktiv",
    actor: "Actor:",
    addHomeBanner: "Tilføj Forside Banner",
    addShopItemVirtualCoins: "Tilføj Shop Item (Virtuelle Mønter)",
    adminConsole: "Administrator Console",
    adminPermissionRequired: "Administrator Tilladelse Påkrævet",
    allDemoDocuments: "Alle demo dokumenter",
    andThe: "og den",
    appealApprovedAccountContentRestored: "Anke godkendt & konto/indhold restored.",
    appealRejected: "Anke afvist.",
    approve: "Godkend",
    approvedByAdmin: "Godkendt af administrator",
    auto: "Auto",
    avatarFrame: "Avatar Frame",
    badgeEGNew: "Badge (e.g. NY)",
    badgeLabel: "Badge Label",
    banAccount: "Ban Konto",
    banned: "BANNED",
    bannerDeleted: "Banner slettet.",
    banners: "Banners",
    bannersList: "Banners Liste",
    browser: "Browser:",
    coinPrice: "Mønt Pris",
    coinReward: "Mønt Belønning",
    coinShopItemAdded: "Mønt Shop item tilføjet!",
    coins: "Mønter",
    consumableItem: "Consumable Item",
    cosmeticItemName: "Cosmetic item navn...",
    create5FeaturedCreatorChannelsKagero: "Opret 5 fremhævede skaber kanaler (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Arkiver), 14 originale videoer (360p–4K, 24–240 FPS), 12 Shorts, valgfri dubbing, VTT undertekster, kapitler & danmaku.",
    createSeasonalEvent: "Opret Seasonal Begivenhed",
    daily: "Daily",
    dailyCheckIn: "Daily Tjek-i",
    danmakuStyle: "Danmaku Style",
    deleteText: "Slet",
    deleteAll: "Slet Alle",
    deleteAllDemo: "Slet alle demo",
    deleteAllDemoData: "Slet Alle Demo Data?",
    deleteDemo: "SLET DEMO",
    demoChannels: "Demo Kanaler",
    demoDataGenerationCancelled: "Demo data generation annulleret.",
    demoDataStatus: "Demo Data Status",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, quick upload, moderering, feedback & sikkerhed.",
    demoVideos: "demo videoer",
    description: "Beskrivelse",
    device: "Enhed:",
    durationDays: "Duration (dage)",
    eventAccentColor: "Begivenhed accent farve",
    eventDeleted: "Begivenhed slettet.",
    event: "Begivenhed:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Eksempel: KuroTube Episode 1 Teaser",
    excluded: "excluded.",
    expReward: "EXP Belønning",
    failedToAddShopItem: "Mislykkedes til tilføj shop item.",
    failedToApproveAppeal: "Mislykkedes til godkend anke.",
    failedToApproveVideo: "Mislykkedes til godkend video.",
    failedToBanTargetAccount: "Mislykkedes til ban target konto.",
    failedToDeleteBanner: "Mislykkedes til slet banner.",
    failedToDeleteDemoData: "Mislykkedes til slet demo data.",
    failedToDeleteEvent: "Mislykkedes til slet begivenhed.",
    failedToDeleteMission: "Mislykkedes til slet mission.",
    failedToDeleteReportTarget: "Mislykkedes til slet rapporter target.",
    failedToDeleteShopItem: "Mislykkedes til slet shop item.",
    failedToDeleteVideo: "Mislykkedes til slet video.",
    failedToDismissReport: "Mislykkedes til dismiss rapporter.",
    failedToHideVideo: "Mislykkedes til skjul video.",
    failedToPopulateDemoData: "Mislykkedes til populate demo data.",
    failedToRejectAppeal: "Mislykkedes til afvis anke.",
    failedToSaveBanner: "Mislykkedes til gem banner.",
    failedToSaveEvent: "Mislykkedes til gem begivenhed.",
    failedToSaveMission: "Mislykkedes til gem mission.",
    failedToSendWarning: "Mislykkedes til send advarsel.",
    failedToUpdateBadgeSetting: "Mislykkedes til opdater badge indstilling.",
    failedToUpdateBannerStatus: "Mislykkedes til opdater banner status.",
    failedToUpdateEventStatus: "Mislykkedes til opdater begivenhed status.",
    failedToUpdateFeedbackStatus: "Mislykkedes til opdater feedback status.",
    failedToUpdateItemStatus: "Mislykkedes til opdater item status.",
    failedToUpdateMissionStatus: "Mislykkedes til opdater mission status.",
    failedToUpdateUserBanStatus: "Mislykkedes til opdater bruger ban status.",
    failedToUploadVideo: "Mislykkedes til upload video.",
    featured: "FREMHÆVEDE",
    featuredContentCuratedByKurotubeAdmins: "Fremhævede indhold curated af KuroTube admins.",
    feedback: "Feedback",
    feedbackBugReportsInbox: "Feedback & Bug Rapporterer Indbakke",
    feedbackScreenshotAttachment: "Feedback screenshot attachment",
    fillDemoData: "Fill demo data",
    folderWillBeDeletedYourReal: "mappe vil vær slettet. Din real videoer forbliver safe.",
    followChannel: "Følg Kanal",
    hide: "Skjul",
    highlightTitle: "Højdepunkt titel...",
    home: "Forside",
    homeBannerAdded: "Forside banner tilføjet.",
    ifEmptyAFrameIsAutomatically: "Hvis tom, en frame er automatisk captured fra den video.",
    imageUrlOptional: "Billede URL (valgfri)",
    items: "Elementer",
    kuroOutfit: "KuroTube Outfit",
    kurotubeAdminPanel: "KuroTube Administrator Panel",
    limitedSeasonalEvents: "Begrænset Seasonal Begivenheder",
    loadingAnalyticsSummary: "Indlæser analytics summary...",
    manageMissions: "Administrer Missions",
    markAsShort916: "Marker som Short (9:16)",
    markAsSpoilerHeavy: "Marker som Spoiler-Heavy",
    markDemoVideosOnTheFeed: "Marker demo videoer på den feed.",
    markResolved: "Marker Resolved",
    markReviewed: "Marker Reviewed",
    mediaSize: "Media Størrelse",
    minLevel: "Min Niveau",
    missionDeleted: "Mission slettet.",
    missionTitleEGWatch5: "Mission titel (e.g. Se 5 Anime Videoer)...",
    moderation: "Moderering",
    newMissionAdded: "Ny mission tilføjet!",
    noAppealsSubmittedYet: "Nej anker submitted yet.",
    noBannersSavedYet: "Nej bannere gemt yet.",
    noMatchingAuditLogEntriesYet: "Nej der matcher audit log entries yet.",
    noNonDemoAccountsRegisteredYet: "Nej non-demo konti registreret yet.",
    noReportsMatchThisFilter: "Nej rapporterer match denne filtrer.",
    noSeasonalEventLinkGeneral: "Nej seasonal begivenhed link (Generelt)",
    noUserFeedbackMatchesTheFilter: "Nej bruger feedback matches den filtrer.",
    noVideosInDatabaseYet: "Nej videoer i database yet.",
    oneTime: "One-Tidspunkt",
    openOnly: "Åbn Kun",
    openReports: "Åbn Rapporterer",
    or: "eller",
    originalVideoSourcesOfflineFallback: "Originale videokilder & offline-fallback",
    password: "Adgangskode:",
    pending: "afventer",
    phase: "Phase:",
    play: "Afspil",
    postComment: "Opslag Kommentar",
    previewToken: "Preview Token",
    profileTheme: "Profil Tema",
    publishVideo: "Udgiv Video",
    quickInitial1VideoTitleUpload: "Quick initial 1 video + titel upload før Studio Stage 7.",
    quickUploadAdmin: "Quick Upload (Administrator)",
    readOnlyChronologicalTrailForSign: "Læst-kun chronological trail for log-ins, 2FA, session revocations, og rate limits.",
    realAnalyticsNonDemo: "Ægte analyser (ikke-demo)",
    realChannels: "Real Kanaler",
    realVideos: "Real Videoer",
    reject: "Afvis",
    rejectedByAdmin: "Afvist af administrator",
    reloadAnalytics: "Genindlæs Analytics",
    reportDismissed: "Rapporter dismissed.",
    reportsQueue: "Rapporterer Sæt i kø",
    reviewAppeals: "Gennemgå Anker",
    reviewerNote: "Reviewer note...",
    role: "Role:",
    routeZonesAnime: "Route (/zones/anime)",
    route: "Route:",
    royaltyFreeVideoCatalog: "Royalty-Gratis Video Catalog",
    safeToReRunWithoutDuplicates: "Safe til re-run uden duplicates. Slet demo data efter real videoer er uploaded i Studio (Stage 7).",
    saveBanner: "Gem Banner",
    saveMission: "Gem Mission",
    searchActionUidUsernameOrSummary: "Søg action, UID, brugernavn, eller summary...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Begivenhed Navn (e.g. Winter Reef Gala)...",
    seasonalEventSaved: "Seasonal begivenhed gemt!",
    security: "Sikkerhed",
    securityAuditLogImmutable: "Sikkerhed Audit Log (Immutable)",
    selectAVideoAndEnterA: "Vælg en video og indtast en titel første.",
    sender: "Sender:",
    shareVideo: "Del Video",
    shopItemDeleted: "Shop item slettet.",
    shortEventDescription: "Short begivenhed beskrivelse...",
    shortSubtitle: "Short undertekst...",
    shortVideoSummary: 'Kort video-resumé...',
    showingUserFeedbackSubmittedFromSettings: "Showing bruger feedback submitted fra Indstillinger (S12-04) og Hjælp Center.",
    stickerPack: "Sticker Pack",
    subCategory: "Sub-Kategori",
    switchAccount: "Skift Konto",
    tagsCommaSeparated: "Tags (comma separated)",
    target: "Target",
    targetAccountBanned: "Target konto banned.",
    targetDeletedTakenDown: "Target slettet/taken down.",
    testAccount: "Test konto:",
    thisPageIsOnlyAvailableFor: "Denne page er kun tilgængelig for ",
    thumbnailOptional: "Thumbnail (Valgfri)",
    toContinue: "til fortsæt:",
    toUpdateToTheLatestSeekable: "til opdater til den seneste seekable format.",
    total: "total",
    type: "Skriv",
    typeDeleteDemoToConfirm: "Skriv SLET DEMO til bekræft.",
    unban: "Unban",
    until: "indtil",
    uploadVideo: "Upload Video",
    userModeration: "Bruger Moderering",
    usesOfficialRoyaltyFreeHttpsStreaming: "Uses officielle royalty-gratis HTTPS streaming sources (Wikimedia Commons, Internet Arkiver, KuroTube Foundation, Video.js) med automatisk fallback til local klip når offline.",
    videoApproved: "Video godkendt.",
    videoDeleted: "Video slettet.",
    videoFileMp4Webm: "Video Fil (MP4/WebM) *",
    videoHidden: "Video skjult.",
    videoMoodOptional: "Video Mood (Valgfri)",
    videoTitle: "Video Titel *",
    videosShorts: "Videoer & Shorts",
    videosList: "Videoer Liste",
    views: "Visninger",
    virtualCoinShop: "Virtuelle Mønt Shop",
    warn: "Warn",
    warningSentToUser: "Advarsel sendt til bruger.",
    warnings: "Advarsler:",
    watchMinutes: "Se Minutter",
    watchVideos: "Se Videoer",
    weekly: "Weekly",
    zone: "Zone",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Expression Variants)",
    aBExperimentsRequire2To: "EN/B experiments kræve 2 til 3 variants.",
    buttonsButtonRippleEffect: "Knapper (Knap & Ripple Effect):",
    closeDrawer: "Luk skuffe",
    closeDrawer_2: "Luk Drawer",
    closeReactionDuet: "Luk Reaktion Duet",
    closeVoting: "Luk Voting",
    dangerButtonClicked: "Danger knap clicked!",
    ghostButtonClicked: "Ghost knap clicked!",
    iconbuttonClicked: "IconButton clicked",
    localAccountVerificationEmailUseThe: "Local konto bekræftelse e-mail. Brug den token eller knap under til fortsæt.",
    maximum2TitleVariants: "Maksimal 2 titel variants.",
    maximum3ThumbnailVariants: "Maksimal 3 thumbnail variants.",
    openAdminPanel: "Åbn Administrator Panel",
    openAnyVideoAndTapThe: "Åbn nogen video og tryk den Study knap under den afspiller til capture ord fra undertekster.",
    openAnyVideoPlayerToCreate: "Åbn nogen video afspiller til opret Markdown timestamp notes eller farve bogmærker på den søg linje.",
    openSlideDrawerDemo: "Åbn Slide Drawer Demo",
    openVoting: "Åbn Voting",
    outlineButtonClicked: "Outline knap clicked!",
    primaryButtonClicked: "Primære knap clicked!",
    secondaryButtonClicked: "Secondary knap clicked!",
    toggle: "Skift",
    toggleAllIcons: "Skift Alle Icons",
    uploadedSintel1080pBlenderOpenMovie: "Uploaded: KuroTube 1080p KuroTube Åbn Movie Gennemgå!",
  },
  routes: {
    applicationError: "Application Fejl",
    failedToLoadAdminPanel: "Mislykkedes til Indlæs Administrator Panel",
    failedToLoadChannel: "Mislykkedes til Indlæs Kanal",
    failedToLoadCircleDetails: "Mislykkedes til Indlæs Cirkel Details",
    failedToLoadClipDetails: "Mislykkedes til Indlæs Clip Details",
    failedToLoadClips: "Mislykkedes til Indlæs Clips",
    failedToLoadCommunityCircles: "Mislykkedes til Indlæs Fællesskab Circles",
    failedToLoadCommunityGuidelines: "Mislykkedes til Indlæs Fællesskab Retningslinjer",
    failedToLoadContributionsHub: "Mislykkedes til Indlæs Contributions Hub",
    failedToLoadConversation: "Mislykkedes til Indlæs Conversation",
    failedToLoadDataInspector: "Mislykkedes til Indlæs Data Inspector",
    failedToLoadDevMailbox: "Mislykkedes til Indlæs Dev Mailbox",
    failedToLoadDigitalWellbeing: "Mislykkedes til Indlæs Digital Wellbeing",
    failedToLoadDownloads: "Mislykkedes til Indlæs Downloader",
    failedToLoadEmbedPlayer: "Mislykkedes til Indlæs Embed Afspiller",
    failedToLoadFollowing: "Mislykkedes til Indlæs Følger",
    failedToLoadHelpCenter: "Mislykkedes til Indlæs Hjælp Center",
    failedToLoadHelpTopic: "Mislykkedes til Indlæs Hjælp Topic",
    failedToLoadHistory: "Mislykkedes til Indlæs Historik",
    failedToLoadHome: "Mislykkedes til Indlæs Forside",
    failedToLoadKuroReward: "Mislykkedes til Indlæs KuroTube Belønning",
    failedToLoadKuroShop: "Mislykkedes til Indlæs KuroTube Shop",
    failedToLoadKurotubeStudio: "Mislykkedes til Indlæs KuroTube Studio",
    failedToLoadKurowrapped: "Mislykkedes til Indlæs KuroTubeWrapped",
    failedToLoadLikedVideos: "Mislykkedes til Indlæs Liked Videoer",
    failedToLoadMessages: "Mislykkedes til Indlæs Beskeder",
    failedToLoadMyNotes: "Mislykkedes til Indlæs My Notes",
    failedToLoadNotifications: "Mislykkedes til Indlæs Notifikationer",
    failedToLoadOnThisDay: "Mislykkedes til Indlæs På Denne Dag Memories",
    failedToLoadPasswordRecovery: "Mislykkedes til Indlæs Adgangskode Gendannelse",
    failedToLoadPasswordReset: "Mislykkedes til Indlæs Adgangskode Nulstil",
    failedToLoadPlaylists: "Mislykkedes til Indlæs Playlists",
    failedToLoadPrivacyPolicy: "Mislykkedes til Indlæs Privatliv Politik",
    failedToLoadPrivateVault: "Mislykkedes til Indlæs Privat Vault",
    failedToLoadProfile: "Mislykkedes til Indlæs Profil",
    failedToLoadRegistrationPage: "Mislykkedes til Indlæs Registration Page",
    failedToLoadReleaseSchedule: "Mislykkedes til Indlæs Release Tidsplan",
    failedToLoadSearchResults: "Mislykkedes til Indlæs Søg Resultater",
    failedToLoadSeriesDetails: "Mislykkedes til Indlæs Series Details",
    failedToLoadSeriesHub: "Mislykkedes til Indlæs Series Hub",
    failedToLoadSettings: "Mislykkedes til Indlæs Indstillinger",
    failedToLoadShorts: "Mislykkedes til Indlæs Shorts",
    failedToLoadSignInPage: "Mislykkedes til Indlæs Log ind Page",
    failedToLoadSplitView: "Mislykkedes til Indlæs Split Vis",
    failedToLoadStudyMode: "Mislykkedes til Indlæs Study Tilstand",
    failedToLoadStyleGuide: "Mislykkedes til Indlæs Style Guide",
    failedToLoadTermsOfService: "Mislykkedes til Indlæs Vilkår af Tjeneste",
    failedToLoadTopic: "Mislykkedes til Indlæs Topic",
    failedToLoadVideoPlayer: "Mislykkedes til Indlæs Video Afspiller",
    failedToLoadVirtualCoinAccount: "Mislykkedes til Indlæs Virtuelle Mønt Konto",
    failedToLoadWatchLater: "Mislykkedes til Indlæs Se Senere",
    failedToLoadZones: "Mislykkedes til Indlæs Zones",
    pageNotFound: "Page Ikke Fundet",
  },
  gamification: {
    msg_1StreakShield: " (+1 Streak Shield)",
    streakFreezeActive: " (Streak Freeze aktiv!)",
    buy: "+ Købe",
    buyMore: "+ Købe Mere",
    msg_1StreakFreezeCrystal: "+1 Streak Freeze Crystal",
    avatarFrame: "+Avatar Frame",
    msg_1DayMissed1StreakFreeze: "1 dag missed — 1 Streak Freeze vil auto-protect din streak i dag.",
    accountIsInactiveOrRestricted: "Konto er inaktiv eller begrænset.",
    activeBoostsNone: "Aktiv boosts: None",
    activity: "Aktivitet",
    allLevels: "Alle Levels",
    alreadyCheckedInToday: "Already checked i i dag.",
    angry: "Angry",
    autoArmed: "Auto-Armed",
    avatarPreview: "Avatar Preview",
    awesome: "Awesome!",
    badgeUnlocked: "BADGE LÅST OP!",
    best: "Best",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan Frame",
    buy_2: "Købe",
    buyNow: "Købe Nu",
    cancelChangeMethod: "Annuller & Skift Method",
    categorySpotlight: "Kategori Spotlight",
    checkStatusSimulatePaymentSuccess: "Tjek Status / Simulate Betaling Succes",
    checkInFailed: "Tjek-i mislykkedes",
    checkedInToday: "Checked I I dag",
    claim: "Claim",
    claimed: "Claimed",
    claiming: "Claiming...",
    closeBadgeDetails: "Luk badge details",
    closeCelebration: "Luk celebration",
    closeDialog: "Luk dialog",
    closePreview: "Luk preview",
    coinsDayCap: "Mønter/Dag Cap",
    common: "Common",
    completeTargetToUnlock: "Fuldført Target til Låse op",
    copied: "Copied!",
    current: "Current",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Daily Tjek-I",
    dailyCoinCap: "Daily Mønt Cap",
    date: "Dato",
    detail: "Detail",
    downloadQr: "Download QR",
    epic: "Epic",
    equip: "Equip",
    equipNow: "Equip Nu",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic opdateret!",
    excited: "Excited",
    failedToClaimMission: "Mislykkedes til claim mission",
    failedToEquipItem: "Mislykkedes til equip item",
    failedToUpdateProfileShowcase: "Mislykkedes til opdater profil showcase",
    failedToUseItem: "Mislykkedes til brug item",
    filterMonth: "Filtrer måned",
    fireShot: "Fire Shot",
    frame: "Frame",
    framePreview: "Frame Preview",
    happy: "Happy",
    instantQrisAllEWallets: "Instant QREr (Alle E-Wallets)",
    insufficientVirtualCoinsBalance: "Insufficient Virtuelle Mønter balance.",
    itemIsNotAvailableInThe: "Item er ikke tilgængelig i den shop.",
    itemNotOwnedInInventory: "Item ikke owned i inventory.",
    jealous: "Jealous",
    kuroInteractive: "KuroTube (Interactive)",
    kuroCostume: "KuroTube Costume",
    kuroMascot: "KuroTube Mascot",
    kuroRewardNavigation: "KuroTube Belønning Navigation",
    kuroShop: "KuroTube Shop",
    kuroShopCategories: "KuroTube Shop Kategorier",
    kuroShopCategoryCarousel: "KuroTube Shop Kategori Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Tryk KuroTube til chat!",
    ledger: "Ledger",
    ledgerEntryDetails: "Ledger Entry Details",
    legendary: "Legendary",
    levelUp: "NIVEAU Up!",
    levels06Roadmap: "Levels 0–6 Roadmap",
    limited: "Begrænset",
    limitedEvent: "BEGRÆNSET BEGIVENHED",
    list: "Liste",
    locked: "Låst",
    love: "Love",
    maxLevel: "Maks. Niveau",
    minimize: "Minimize",
    missed2DaysCheckInRestarts: "Missed 2+ dage — tjek-i restarts fra Dag 1.",
    missionNotFound: "Mission ikke fundet.",
    missionProgressHasNotReachedThe: "Mission progress har ikke reached den target yet.",
    missionRewardHasAlreadyBeenClaimed: "Mission belønning har already været claimed for denne period.",
    mood: "Mood",
    needCoins: "Har brug for Mønter",
    newPerksUnlocked: "Ny Perks Låst op:",
    nextItem: "Næste item",
    noActiveMissions: "Nej Aktiv Missions",
    noBadgesInThisCategory: "Nej Badges i Denne Kategori",
    noMatchingOutfitsOrItemsFound: "Nej der matcher outfits eller elementer fundet.",
    noPublicCatalogVideosFoundYet: "Nej offentlig catalog videoer fundet yet.",
    noUnlockedBadgesYet: "Nej Låst op Badges Yet",
    notOwned0x: "Ikke owned (0x)",
    on: "På",
    onlyAdminsCanDeleteCatalogItems: "Kun Admins kan slet catalog elementer.",
    onlyAdminsCanManageSeasonalEvents: "Kun Admins kan administrer seasonal begivenheder.",
    onlyAdminsCanModifyMissions: "Kun Admins kan ret missions.",
    onlyAdminsCanModifyShopItems: "Kun Admins kan ret shop elementer.",
    openKuroBuddy: "Åbn KuroTube Buddy",
    outOfStockPurchaseOneFirst: "Out af stock. Køb one første i den KuroTube Shop.",
    owned: "Owned",
    pet: "Pet",
    pinned: "Pinned",
    pressFireShotToPreviewLive: "Tryk \"Fire Shot\" til preview live flying danmaku",
    previewOnProfileCardBackdrop: "Preview på profil kort baggrund",
    previousItem: "Forrige item",
    progress: "Progress",
    purchaseFailed: "Køb mislykkedes",
    rare: "Rare",
    readyToday: "Ready I dag",
    recommend: "Recommend",
    removeFromShowcase: "Fjern fra Showcase",
    rest: "Rest",
    rewardsOutfits: "Belønninger & Outfits",
    sad: "Sad",
    scared: "Scared",
    searchLedger: "Søg ledger...",
    searchOutfitsFramesDanmakuStickers: "Søg outfits, frames, danmaku, stickers...",
    selectKuroMood: "Vælg KuroTube Mood:",
    serverVerified: "Server Bekræftet",
    shopItemNotFound: "Shop item ikke fundet.",
    showAll: "Vis Alle",
    showAllBadges: "Vis Alle Badges",
    signInIsRequired: "Log ind er påkrævet.",
    signInToEarnLevel06: "Log ind til earn Niveau 0–6 EXP, Daily Tjek-I streaks, missions, og 34 illustrated badges.",
    signInToEquipItems: "Log ind til equip elementer.",
    signInToPreviewAndUnlock: "Log ind til preview og låse op KuroTube outfits, avatar frames, profil themes, og utility elementer med Virtuelle Mønter.",
    signInToTrackYourVirtual: "Log ind til spor din Virtuelle Mønt & EXP balance.",
    signInWithAnActiveAccount: "Log ind med en aktiv konto til claim missions.",
    signInWithAnActiveAccount_2: "Log ind med en aktiv konto til perform daily tjek-i.",
    signInWithAnActiveAccount_3: "Log ind med en aktiv konto til shop.",
    signInWithAnActiveAccount_4: "Log ind med en aktiv konto til brug utility elementer.",
    sort: "Sorter:",
    statusUnlocked: "Status: Låst op!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak Freeze Crystal fungerer automatisk til protect din streak hvis du miss 1 dag.",
    streakFreezeCrystals: "Streak Freeze Crystals",
    supportedByAllEWalletsMobile: "Supported af Alle E-Wallets & Mobil Banking",
    table: "Table",
    tapKuroToSeeReactions: "Tryk KuroTube til se reaktioner!",
    tapKuro: "Tryk KuroTube!",
    tapLevel: "Tryk niveau",
    tapTakoOrPickAnExpression: "Tryk KuroTube eller vælg en expression under!",
    theme: "TEMA",
    thisSeasonalEditionItemIsNo: "Denne seasonal edition item er nej longer aktiv.",
    tickle: "Tickle",
    timestamp: "Timestamp",
    toggleKuroBuddyPanel: "Skift KuroTube Buddy panel",
    totalPayment: "Total Betaling",
    tryText: "Prøv",
    trySelectingAnotherMissionFilter: "Prøv selecting en anden mission filtrer.",
    unlockThisBadgeFirstToShowcase: "Låse op denne badge første til showcase det.",
    unlocked: "Låst op",
    upcoming: "Upcoming",
    use: "Brug",
    utilityItemNotFound: "Utility item ikke fundet.",
    validFor: "Gyldig for:",
    verifiedLedgerEntries: "bekræftet ledger entries",
    verifyingBankIndonesiaQris: "Verifying Bank Indonesia QREr...",
    viewEventMissions: "Vis Begivenhed Missions",
    virtualCoins: "Virtuelle Mønter",
    watchVideosPostCommentsOrCheck: "Se videoer, opslag kommentarer, eller tjek i daily til låse op din første badges.",
    yaaawnKuroIsTakingA5: "Yaaawn... KuroTube er taking en 5-minut nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "Du already own denne cosmetic item.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Local)",
    accountCreatedPleasePersonalizeYourProfile: "Konto oprettet! Venligst personalize Din profil.",
    accountEmailAddress: "Konto E-mail Adresse",
    accountNotFoundToComplete2fa: "Konto ikke fundet til fuldført 2FA bekræftelse.",
    addAnotherAccount: "Tilføj En anden Konto",
    alreadyHaveAnAccount: "Already har en konto?",
    anErrorOccurredWhileProcessingThe: "En fejl occurred mens behandler den anmodning.",
    and: "og",
    animeFanContentCreatorOnKurotube: "Anime fan & indhold skaber på KuroTube!",
    appTheme: "App Tema",
    appearanceLanguage: "Udseende & Sprog",
    available: "Tilgængelig",
    backToSignIn: "Tilbage til Log ind",
    becauseKurotubeRunsOnALocal: "Because KuroTube kører på en local Stage 2 backend, en simulated e-mail er blevet sendt til ",
    checkingAvailability: "Checking availability...",
    chooseAGoogleAccount: "Vælg en Google konto",
    chooseAnActiveKurotubeAccount: "Vælg en aktiv KuroTube konto",
    chooseYourProfileAvatar: "Vælg Din profil Avatar",
    chooseYourVisualThemeAndApp: "Vælg din visual tema og app sprog",
    closeAccountSwitcher: "Luk konto switcher",
    closeSignIn: "Luk Log ind",
    confirmNewPassword: "Bekræft Ny Adgangskode",
    connecting: "Connecting...",
    continue: "Fortsæt",
    continueThisAction: "fortsæt denne action",
    continueToKurotubeWithOneTap: "Fortsæt til KuroTube med one tryk:",
    continueWatchingAsGuest: "Fortsæt Watching som Gæst",
    continueWithThisEmail: "Fortsæt med denne e-mail",
    createAStrongNewPasswordFor: "Opret en strong ny adgangskode for din KuroTube konto",
    createKurotubeAccount: "Opret KuroTube Konto",
    createNewAccount: "Opret Ny Konto",
    creatingAccount: "Creating konto...",
    currentPasswordIsIncorrect: "Current adgangskode er incorrect",
    darkTheme: "Mørk Tema",
    dateOfBirthMin13Years: "Dato af Fødsel (Min. 13 years gammel)",
    demoAccountsAreForInteractionSimulation: "Demo konti er for interaction simulation kun og kan ikke være brugt til Log ind.",
    demoAccountsCannotBeUsedTo: "Demo konti kan ikke være brugt til Log ind.",
    devMailboxDevMailbox: "Dev Mailbox (/dev/mailbox)",
    displayName: "Visning Navn",
    emailAddress: "E-mail Adresse",
    emailOrUsername: "E-mail eller brugernavn",
    emailOrUsernameNotFound: "E-mail eller brugernavn ikke fundet",
    enterOneOfYourUnusedSingle: "Indtast one af din unused enkelt-brug gendannelse codes (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Indtast den 6-digit kode fra din authenticator app.",
    enterYourEmailOrUsername: "Indtast din e-mail eller brugernavn...",
    enterYourPassword: "Indtast din adgangskode...",
    enterYourRegisteredEmailToReceive: "Indtast din registreret e-mail til modtag en gendannelse link",
    exampleSakuraHaruka: "Eksempel: Sakura Haruka",
    failedToResetPassword: "Mislykkedes til nulstil adgangskode",
    failedToSwitchAccount: "Mislykkedes til skift konto",
    failedToSwitchProfile: "Mislykkedes til skift profil",
    fair: "Fair",
    finishEnterHome: "Afslut & Indtast Forside",
    forgotPassword: "Glemte adgangskode?",
    forgotPassword_2: "Glemte Adgangskode?",
    googleSignInFailedPleaseTry: "Google log-i mislykkedes. Venligst prøv igen.",
    hidePassword: "Skjul adgangskode",
    iAgreeToKurotube: "I accepterer til KuroTube",
    invalidAuthenticatorCode: "Ugyldig authenticator kode.",
    invalidEmailAddressFormat: "Ugyldig e-mail adresse format",
    invalidOrAlreadyUsedRecoveryCode: "Ugyldig eller already brugt gendannelse kode.",
    joinTheLargestCommunityOfAnime: "Deltag den largest fællesskab af anime skabere og seere",
    kidsProfile: "Børn Profil",
    kurotubeUsersMustBeAtLeast: "KuroTube brugere skal være ved least 13 years gammel.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube vil tailor video anbefalinger på din forside feed",
    lightTheme: "Lys Tema",
    minimum8Characters: "Minimal 8 tegn...",
    mustBeSignedIn: "Skal være signed i",
    mustBeSignedInToChange: "Skal være signed i til skift adgangskode",
    mustBeSignedInToUpdate: "Skal være signed i til opdater profil",
    nameEmailCom: "KuroTube",
    nameGmailCom: "KuroTube",
    newPassword: "Ny Adgangskode",
    newPasswordMustBeAtLeast: "Ny adgangskode skal være ved least 8 tegn",
    newToKurotubeCommunity: "Ny til KuroTube Fællesskab?",
    noSavedAccountsYetSignIn: "Nej gemt konti yet. Log ind til tilføj en konto.",
    openDevMailbox: "Åbn Dev Mailbox",
    or: "ELLER",
    password: "Adgangskode",
    passwordConfirmationDoesNotMatch: "Adgangskode confirmation gør ikke match",
    passwordMustBeAtLeast8: "Adgangskode skal være ved least 8 tegn",
    passwordResetLinkSentToDev: "Adgangskode nulstil link sendt til /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Adgangskode nulstil token er ugyldig eller expired.",
    passwordStrength: "Adgangskode strength:",
    passwordUpdatedPleaseSignIn: "Adgangskode opdateret! Venligst Log ind.",
    pickAFavoritePresetCharacterOr: "Vælg en favorit preset tegn eller upload din own foto",
    pleaseEnterAValidEmailAddress: "Indtast venligst en gyldig e-mail adresse",
    pleaseEnterYourDateOfBirth: "Indtast venligst din dato af fødsel (Alder Politik)",
    pleaseEnterYourDisplayName: "Indtast venligst din visning navn",
    pleaseEnterYourKurotubeAccountDetails: "Indtast venligst din KuroTube konto details.",
    pleaseEnterYourKurotubeEmailOr: "Indtast venligst din KuroTube e-mail eller brugernavn",
    pleaseEnterYourPassword: "Indtast venligst din adgangskode",
    primaryLanguage: "Primære Sprog",
    profileNotFound: "Profil ikke fundet",
    quickSignInAsNakamaGoogle: "Quick Log ind som Nakama Google",
    recovery: "Gendannelse",
    recoveryLinkSent: "Gendannelse Link Sendt!",
    registrationFailedPleaseTryAgain: "Registration mislykkedes. Venligst prøv igen.",
    rememberMe: "Huske me",
    repeatNewPassword: "Gentag ny adgangskode...",
    resetPassword: "Nulstil Adgangskode",
    resetTokenNotFoundPleaseCheck: "Nulstil token ikke fundet. Venligst tjek din link igen.",
    savedAccounts: "Gemt Konti",
    selectedAccountWasNotFound: "Valgt konto var ikke fundet",
    showPassword: "Vis adgangskode",
    signIn: "Log ind",
    signInFailedPleaseVerifyYour: "Log ind mislykkedes. Venligst bekræft din credentials.",
    signInHere: "Log ind here",
    signInToKurotube: "Log ind til KuroTube",
    signInWithGoogle: "Log ind med Google",
    signInWithYourKurotubeAccount: "Log ind med din KuroTube konto til interact, gem se historik, og understøtter din favorit skabere!",
    signOutOfAllAccounts: "Log ud af Alle Konti",
    signUp: "Opret konto",
    signUpNow: "Opret konto Nu",
    signedOutOfAllAccounts: "Signed out af alle konti",
    signingIn: "Signing i...",
    strong: "Strong",
    switchAccountProfile: "Skift Konto & Profil",
    termsOfServiceV10: "Vilkår af Tjeneste v1.0",
    twoStepVerification: "Two-Trin Bekræftelse",
    twoStepVerification2faIsRequired: "Two-trin bekræftelse (2FA) er påkrævet for denne konto.",
    uniqueUsername: "Unik Brugernavn",
    updating: "Updating...",
    uploadCustomPhoto: "Upload Brugerdefineret Foto",
    userNotFound: "Bruger ikke fundet",
    usernameIsInvalidOrAlreadyTaken: "Brugernavn er ugyldig eller already taken",
    verificationFailedPleaseCheckYourCode: "Bekræftelse mislykkedes. Venligst tjek din kode.",
    verificationToken: "Bekræftelse Token",
    verificationTokenIsInvalidOrExpired: "Bekræftelse token er ugyldig eller expired.",
    verifySignIn: "Bekræft & Log ind",
    verifyUsingYourRegisteredWebauthnPasskey: "Bekræft ved hjælp af din registreret WebAuthn passkey eller enhed biometrics.",
    verifyWithPasskey: "Bekræft med Passkey",
    verifyingPasskey: "Verifying Passkey...",
    veryStrongSecure: "Very Strong (Secure)",
    veryWeak: "Very Weak",
    welcomeToKurotube: "Velkommen til KuroTube!",
    whatAreYourInterests: "What Er Din Interests?",
    youMustAgreeToTheKurotube: "Du skal accepterer til den KuroTube Vilkår af Tjeneste.",
    yourEmailHasBeenVerifiedPlease: "Din e-mail er blevet bekræftet! Venligst Log ind.",
  },
  analytics: {
    activeDays: "aktiv dage",
    activityIndex0100: "Aktivitet Index (0–100)",
    additionalCountriesBreakdown: "Additional Countries Breakdown",
    audienceAnalyticsCards: "Målgruppe analytics cards",
    backToYourAudience: "Tilbage til Din Målgruppe",
    clipsCreated: "Clips oprettet",
    completeBreakdown: "Fuldført Breakdown",
    downloadPngCard: "Download PNG Kort",
    failedToRenderKurowrappedCard: "Mislykkedes til render KuroTubeWrapped kort.",
    favoriteChannels: "Favorit Kanaler",
    hourlyViewingDensity: "Hourly Visnings Density",
    hrs: "hrs",
    index0100: "Index 0–100",
    kurowrappedCardIsReadyToShare: "KuroTubeWrapped kort er ready til del!",
    latestCreation: "Seneste Creation",
    latestRelease: "Seneste Release",
    nextAudienceCard: "Næste målgruppe kort",
    notesSaved: "Notes gemt",
    onThisDayMemories: "På Denne Dag Memories",
    openFullBreakdown: "Åbn fuld breakdown",
    peak: "Peak",
    previousAudienceCard: "Forrige målgruppe kort",
    recentActivity: "Seneste Aktivitet",
    selectKurowrappedYear: "Vælg KuroTubeWrapped år",
    selected: "Valgt",
    sessionDurationDistribution: "Session Duration Distribution",
    shareCard: "Del Kort",
    shares: "Deler",
    swipeTapAnyCardForFull: "Swipe & tryk nogen kort for fuld details",
    topVideosLiveStreams: "Topvideoer & livestreams",
    topZones: "Top Zones",
    totalFollowers: "Total Følgere",
    videosDays: "Videoer & Dage",
    viewCategoryDetails: "Vis kategori details",
    viewWatchesClipsAchievementsFromThis: "Vis ser, klip & achievements fra denne dag i past years",
    watchTime: "Se tidspunkt",
    watchTime_2: "Se Tidspunkt",
    weeklyActivityDistribution: "Weekly Aktivitet Distribution",
    window: "Vindue",
    yourAudience: "Din Målgruppe",
  },
  search: {
    allDurations: "Alle Durations",
    allQualities: "Alle Qualities",
    allTypes: "Alle Types",
    anytime: "Når som helst",
    channels: "Kanaler",
    communityCircles: "Fællesskab Circles",
    contentChannels: "Indhold & Kanaler",
    duration: "Duration",
    episode: "Episode",
    exploreSearchContent: "Udforsk & Søg Indhold",
    followers: "følgere",
    hasSubtitlesVtt: "Har Undertekster (VTT)",
    highestRated: "Highest Rated",
    insideVideoSubtitles: "Inde i Video (Undertekster)",
    long10Min: "Long (> 10 min)",
    medium110Min: "Medium (1 - 10 min)",
    members: "medlemmer",
    mostPopular: "Mest Populære",
    mostRelevant: "Mest Relevant",
    multiAudioDubbed: "Multi-Lyd / Dubbed",
    newest: "Newest",
    noMatchingResults: "Nej Matching Resultater",
    quality: "Kvalitet",
    resetFilters: "Nulstil Filtre",
    season: "Season",
    seasons: "Seasons",
    seriesSeasons: "Series & Seasons",
    short1Min: "Short (< 1 min)",
    showAllContent: "Vis Alle Indhold",
    sortResults: "Sorter resultater",
    thisMonth: "Denne Måned",
    thisWeek: "Denne Uge",
    thisYear: "Denne År",
    tryDifferentKeywordsOrAdjustDuration: "Prøv forskellig nøgleord eller juster duration, kvalitet, og upload dato filtre.",
    typeWordsOrDialogueSpokenInside: "Skriv ord eller dialogue spoken inde i videoer i den søg linje over til jump direkte til den moment.",
    uploadDate: "Upload Dato",
    videoMood: "Video Mood",
    videos: "VIDEOER",
    visitChannel: "Visit Kanal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktiv sessions, 2FA & privatliv",
    allTopics: "Alle Topics",
    backToHelpCenter: "Tilbage til Hjælp Center",
    clickToUploadScreenshot: "Klik til upload screenshot",
    closeTopicExplorer: "Luk Topic Explorer",
    configurePipCaptionsDanmaku: "Konfigurer PiP, tekstning & danmaku",
    contactUs: "Kontakt Us",
    describeYourIssueInDetailIncluding: "Describe din issue i detail, including når det occurred eller nogen fejl beskeder...",
    didThisOfficialGuideHelpResolve: "Gjorde denne officielle guide hjælp resolve din issue?",
    documentTableOfContents: "Document table af contents",
    expandAllSteps: "Expand Alle Steps",
    failedToSendSupportMessage: "Mislykkedes til send understøtter besked.",
    findGuidesFor60fpsPlaybackDanmaku: "Finde guides for 60FPS afspilning, danmaku, tekstning, konto indstillinger, og offline storage.",
    guideCategories: "Guide Kategorier",
    guideStepsCopiedToClipboard: "Guide steps copied til clipboard.",
    guideSummary: "Guide Summary",
    guidelines: "Retningslinjer",
    help: "Hjælp",
    helpPolicySettings: "Hjælp & Politik Indstillinger",
    helpCategories: "Hjælp Kategorier",
    helpCenter: "Hjælp Center",
    helpSettings: "Hjælp Indstillinger",
    helpTopicExplorer: "Hjælp Topic Explorer",
    helpTopicSearchResults: "Hjælp Topic Søg Resultater",
    howCanWeHelp: "How kan vi hjælp?",
    issueCategory: "Issue Kategori:",
    issueDescription: "Issue Beskrivelse:",
    kurotubeHelpCenter: "KuroTube Hjælp Center",
    kurotubeHelpTopicExplorer: "KuroTube Hjælp Topic Explorer",
    loadingMoreTopics: "Indlæser mere topics...",
    manageCacheResolution: "Administrer cache & opløsning",
    maximumScreenshotSizeIs5mb: "Maksimal screenshot størrelse er 5MB",
    noMatchingTopicsFound: "Nej Matching Topics Fundet",
    notHelpful: "Ikke Helpful",
    of: "af",
    officialGuide: "Officielle Guide",
    officialNotesKuroteamTips: "Officielle Notes & KuroTeam Tips",
    officialPolicyLegalDocuments: "Officielle Politik & Legal Dokumenter",
    offlineDownloads: "Offline Downloader",
    openHelpTopicExplorer: "Åbn Hjælp Topic Explorer",
    openTopicExplorer: "Åbn Topic Explorer",
    playerAudio: "Afspiller & Lyd",
    pleaseDescribeYourIssueMin8: "Venligst describe din issue (min 8 tegn)",
    pngJpgUpTo5mb: "PNG, JPG up til 5MB",
    popular: "Populære",
    popularSearches: "Populære søger:",
    prerequisitesRequirements: "Prerequisites & Requirements",
    print: "Print",
    privacy: "Privatliv",
    questionsAboutThisPolicyContactKurotube: "Spørgsmål om denne politik? Kontakt KuroTube Understøtter.",
    quickJump: "Quick Jump",
    quickSelfService: "Quick Selv-Tjeneste",
    readGuide: "Læst Guide",
    removeScreenshot: "Fjern screenshot",
    reportAnIssue: "Rapporter en Issue",
    screenshotAttachmentOptional: "Screenshot Attachment (Valgfri):",
    screenshotPreview: "Screenshot Preview",
    searchHelpTopics: "Søg hjælp topics",
    searchTopicsDanmakuSubtitlesPip: "Søg topics (danmaku, undertekster, PiP)...",
    selectACategoryOrSearchStep: "Vælg en kategori eller søg trin-af-trin guides",
    sendHelpMessage: "Send Hjælp Besked",
    sendTicketScreenshots: "Send ticket & screenshots",
    sendingReport: "Sender Rapporter...",
    show8PopularTopics: "Vis 8 Populære Topics",
    showing: "Showing",
    stepByStepProcedure: "Trin-af-Trin Procedure",
    stillNeedHelpSendAnIssue: "Still har brug for hjælp? Send en issue rapporter til den officielle KuroTube understøtter team.",
    supportMessageSavedTheKurotubeSupport: "Understøtter besked gemt! Den KuroTube understøtter & Administrator team kan gennemgå det.",
    terms: "Vilkår",
    thankYouForYourFeedback: "Tak du for din feedback!",
    thankYouForYourFeedbackOur: "Tak du for din feedback! Vores team fortsætter improving vores guides.",
    theHelpTopicYouAreLooking: "Den hjælp topic du er looking for kan har været opdateret eller moved.",
    topicNotFound: "Topic Ikke Fundet",
    topics: "topics",
    topics_2: "Topics",
    unableToCopyGuideRightNow: "Unable til kopier guide lige nu.",
    viewGuide: "Vis Guide",
    yesHelpful: "Ja, Helpful",
  },
  misc: {
    more: "...mere",
    clickToTestActiveStateMicro: "(Klik til test aktiv state & micro-animation)",
    noManualMeaningAdded: "(Nej manuel meaning tilføjet)",
    you: "(Du)",
    importFontsCssActive: "@import fonts.css aktiv",
    msg_1ColorPaletteDesignTokens: "1. Farve Palette & Design Tokens",
    msg_2TypographyKurofontShowcase: "2. Typography & KuroTubeFont Showcase",
    msg_3TakoMascotChibiBlueOctopus: "3. KuroTube Mascot (Chibi Blue Octopus)",
    msg_4CustomSvgIconSet26: "4. Brugerdefineret SVG Ikon Indstil (26 Uniform Icons)",
    msg_5ReusableBaseUiComponents: "5. Reusable Base UI Components",
    msg_6DigitCodeDoesNotMatch: "6-digit kode gør ikke match. Sørg for enhed clock er accurate og prøv igen.",
    accountIsRestrictedFromCreatingTime: "Konto er begrænset fra creating tidspunkt capsules.",
    addedToPlaylist: "Tilføjet til playliste!",
    additionalDetailsOptional: "Additional Details (Valgfri)",
    allAnimeModernColorTokensKurofont: "Alle anime-moderne farve tokens, KuroTubeFont typography, KuroTube mascot (6 poses), 26 uniform SVG icons med micro-animations, og reusable base components for upcoming stages.",
    animation: "Animation",
    animeVideoTitle: "Anime Video Titel",
    appLockPinMustBe4: "App Lock FASTGØR skal være 4 til 8 digits.",
    approveSuggestion: "Godkend suggestion",
    approved: "Godkendt",
    approvedSkipSegments: "Godkendt Spring over Segments",
    audioSyncCalibration: "Lyd Synkroniser Calibration",
    audioVolumeLevel: "Lyd Lydstyrke Niveau",
    authenticationIsRequiredForThisAction: "Authentication er påkrævet for denne action.",
    autoCommunity: "Auto Fællesskab",
    autoSync: "Auto-synkroniser",
    autoplayMustBeMutedMuted1: "Autoplay (skal være lydløs / lydløs=1)",
    autoplayNextVideo: "Autoplay Næste Video",
    avatarsBadgesChipsVideoCard: "Avatars, Badges, Chips & Video Kort:",
    backToFullEpisode: "Tilbage til Full Episode",
    blockedUrl: "Blokeret URL",
    browserDoesNotSupportDuetRecording: "Browser Gør Ikke Understøtter Duet Recording",
    canvas2dContextIsUnavailable: "Canvas 2D context er utilgængelig",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream er ikke supported i denne WebView",
    cardRescheduledForTomorrow1Day: "Kort rescheduled for i morgen (1-dag interval).",
    changesSavedSuccessfully: "Skifter gemt successfully!",
    chapterOrSkipMarkerLabelIs: "Chapter eller spring over marker label er påkrævet.",
    chapterTitleEGMainDiscussion: "Chapter titel (e.g., Main Discussion)",
    checkbox: "Checkbox",
    chooseOpmlXmlFile: "Vælg .opml / .xml Fil",
    clear: "Ryd",
    clearMailbox: "Ryd mailbox",
    clipTitleIsRequired: "Clip titel er påkrævet.",
    clipsHighlightsAreDisabledByThe: "Clips & Højdepunkter er deaktiveret af den skaber på Denne video.",
    commentsAreDisabledOnThisVideo: "Kommentarer er deaktiveret på Denne video.",
    communityChaptersSkipMarkers: "Fællesskab Kapitler & Spring over Markers",
    communityCircle: "Fællesskab Cirkel",
    communityContribution: "Fællesskab Contribution",
    communityHighlights: "Fællesskab Højdepunkter",
    communityHighlightsAreTurnedOffBy: "Fællesskab Højdepunkter er turned off af den skaber for Denne video.",
    communityTrack: "Fællesskab Spor",
    compareTwoVideosSideBySide: "Compare two videoer side af side med valgfri Master Clock synchronization",
    configureIceStunTurn: "Konfigurer ICE STUN SLÅ",
    contentCategory: "Indhold Kategori",
    contentIsLoadedDirectlyFromThe: "Indhold er loaded direkte fra den local database. Log ind som Administrator til upload videoer eller seed demo data.",
    continueOpening: "Fortsæt Opening",
    continuePlayback: "Fortsæt Afspilning",
    continueWatchingSeries: "Fortsæt Watching Series",
    contribute: "Contribute",
    contributeSubtitleAudioDub: "Contribute Undertekst / Lyd Dub",
    contributionsAreDisabledForThisVideo: "Contributions er deaktiveret for Denne video.",
    controlOriginal: "Kontrol (Original)",
    copyHtmlTags: "Kopier HTML Tags",
    copyIframe: "Kopier Iframe",
    copyJson: "Kopier JSON",
    copyUrlManuallyFromTheField: "Kopier URL manually fra den felt.",
    createFirstClip: "Opret Første Clip",
    createYourFavoriteMomentClipFirst: "Opret din favorit moment clip første so den fællesskab kan vote og bygge en Højdepunkter Reel.",
    creatorCurated: "Skaber Kuraterede",
    dataExportedToJson: "Data exported til JSON",
    databaseResetToDemoData: "Database nulstil til demo data",
    decisionPoint: "Decision Point",
    defaultAudio: "Standard Lyd",
    defaultEmbedAudioTrack: "Standard embed lyd spor",
    defaultEmbedSubtitle: "Standard embed undertekst",
    defaultMicrophone: "Standard Microphone",
    describeTheContextOrTimestampOf: "Describe den context eller timestamp af den issue...",
    describeThisEpisodeOrSongLyrics: "Describe denne episode eller song lyrics...",
    destinationDomain: "Destination Domain",
    devMailbox: "Dev Mailbox",
    disableHighlightsTab: "Deaktiver Højdepunkter Fane",
    documentId: "Document ID",
    documents: "Dokumenter",
    downloadQrSvg: "Download QR SVG",
    dueDate: "Due Dato",
    dueNow: "Due Nu",
    duplicate: "Duplicate",
    editPlaylist: "Rediger playliste",
    editVocabulary: "Rediger vocabulary",
    embedDisabledRestricted: "Embed Deaktiveret / Begrænset",
    embedUrl: "Embed URL",
    enableDefaultSubtitles: "Aktiver Standard Undertekster",
    endSec: "Slut (sec)",
    enterAValidPinToDisable: "Indtast en gyldig FASTGØR til deaktiver App Lock.",
    exampleCyberSakuraEpisode01: "Eksempel: Cyber Sakura Episode 01...",
    exampleEnglishFansub: "Eksempel: English (Fansub)",
    experimentConfigurationSavedAndStarted: "Experiment configuration gemt og startet.",
    exploreRecommended: "Udforsk Anbefalede",
    exported: "Exported:",
    feedIsUnavailable: "Feed er utilgængelig.",
    feedUrl: "Feed URL",
    followYourFavoriteCreatorsSoTheir: "Følg din favorit skabere so deres seneste uploader vises i den Følger fane.",
    formInputsTextControls: "Form Inputs & Tekst Kontroller:",
    from: "Fra:",
    gearClicked: "Tandhjul clicked",
    goHome: "Gå Forside",
    heightPx: "Height (px)",
    hoverForTooltip: "Hover for Tooltip",
    iceServerConfigurationPublicStunOptional: "ICE Server Configuration (Offentlig STUN & Valgfri SLÅ)",
    iframeHtmlCode: "Iframe HTML Kode",
    importOpml20SubscriptionsWith: "Importer OPML 2.0 Abonnementer (Med Preview)",
    indexeddbIsNotSupportedInThis: "IndexedDB er ikke supported i denne environment",
    infoNotificationDisplayed: "Info notifikation displayed!",
    interactiveDrawer: "Interactive Drawer",
    interactiveEventsMustHaveBetween2: "Interactive begivenheder skal har mellem 2 og 4 choices.",
    internetConnectionRestored: "Internet forbindelse restored!",
    invalidChoice: "Ugyldig valg.",
    invalidClipTimeRange: "Ugyldig clip tidspunkt range.",
    invalidDateTimeFormatUseYyyy: "Ugyldig dato/tidspunkt format. Brug YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Ugyldig begivenhed timestamp.",
    invalidIanaTimezone: "Ugyldig IANA timezone.",
    invalidMoodSelection: "Ugyldig mood valg.",
    invalidOpmlFileOrBlockedBy: "Ugyldig OPML fil eller blokeret af sikkerhed tjek.",
    invalidSettingsValue: "Ugyldig indstillinger værdi.",
    invalidUrlFormat: "Ugyldig URL format",
    jsonCopied: "JSON copied",
    kurotubeFeaturedHighlights: "KuroTube Fremhævede Højdepunkter",
    kurotubeFeedRefreshed: "KuroTube feed refreshed!",
    kurotubeMyNotesBookmarks: "KuroTube My Notes & Bogmærker",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube har brug for kamera og microphone tilladelse til record din reaktion alongside den originale video. Den kamera vil ikke record automatisk indtil du tryk Record.",
    kurotubeShareLink: "KuroTube del link",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Original 60FPS Anime Video Streaming",
    learning: "Learning",
    leave: "Forlad",
    leftPanel: "Left Panel",
    less: "mindre",
    lightMode: "Lys Tilstand",
    likedYourCommentHyperbubbleAnalogSynth: "Liked din kommentar: \"Hyperbubble analog synth sounds amazing\"",
    link: "Link:",
    localDbRoleSimulationJsonExport: "Local DB, role simulation & JSON eksporter",
    localVerificationOrPasswordResetEmails: "Local bekræftelse eller adgangskode nulstil emails vil vises here.",
    m: "m",
    mailboxCleared: "Mailbox cleared",
    markerAppliedDirectlyToVideo: "Marker applied direkte til video!",
    markerApprovedMergedIntoVideo: "Marker godkendt & merged i video!",
    masterClockSynced: "Master Clock: Synced",
    mastered: "Mastered",
    meaning: "Meaning",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder er utilgængelig i denne browser",
    mentionedYouInACommentTakokuro: "Mentioned du i en kommentar: \"@takokuro tjek out denne ny 4K 50fps fractal!\"",
    micMuted: "Mic Muted",
    microphonePermissionDeniedEnableRecordAudio: "Microphone tilladelse afvist. Aktiver RECORD_LYD i Android/browser indstillinger.",
    millisecondSyncCalibration: "Millisecond synkroniser calibration",
    moveHighlightDown: "Flyt højdepunkt down",
    moveHighlightUp: "Flyt højdepunkt up",
    myNotesBookmarks: "My Notes & Bogmærker",
    newPlaylistName: "Ny playliste navn...",
    nextEp: "Næste Ep",
    nextSlide: "Næste slide",
    noDefaultSubtitle: "Nej Standard Undertekst",
    noMatchingVocabularyFound: "Nej der matcher vocabulary fundet.",
    noVideoSegmentsToStitch: "Nej video segments til stitch",
    noVideosInThisCategory: "Nej Videoer i Denne Kategori",
    notAuthorizedToApplyWinner: "Ikke authorized til anvend winner.",
    notAuthorizedToModifyThisExperiment: "Ikke authorized til ret denne experiment.",
    notAuthorizedToRollBackExperiment: "Ikke authorized til roll tilbage experiment.",
    notesExportedToJsonJson: "Notes exported til JSON (.json)",
    notesExportedToMarkdownMd: "Notes exported til Markdown (.md)",
    notesForCreatorOptional: "Notes for Skaber (Valgfri)",
    notification: "Notifikation",
    now: "Nu",
    oembed10EndpointResponse: "oEmbed 1.0 Endpoint Response",
    officialKurotubeChannel: "Officielle KuroTube kanal.",
    onlyAdminAccountsAreAllowedTo: "Kun Administrator konti er tilladt til brug denne quick upload funktion.",
    onlyScheduledTimeCapsulesCanBe: "Kun planlagt tidspunkt capsules kan vær edited.",
    onlyTheVideoCreatorCanManage: "Kun den video skaber kan administrer Højdepunkter.",
    onlyTheVideoOwnerCanCreate: "Kun den video ejer kan opret EN/B experiments.",
    onlyTheVideoOwnerCanManage: "Kun den video ejer kan administrer tidslinje reaktioner.",
    onlyTheVideoOwnerOrAdmin: "Kun den video ejer eller administrator kan godkend suggestions.",
    onlyTheVideoOwnerOrAdmin_2: "Kun den video ejer eller administrator kan administrer interactive begivenheder.",
    oopsSomethingWentWrong: "Oops! Noget gik galt",
    opml20SubscriptionImport: "OPML 2.0 Abonnement Importer",
    opmlXmlContents: "OPML XML Contents",
    options: "Muligheder",
    originalVideo: "Original video",
    pasteOpml20FileContents: "Indsæt OPML 2.0 fil contents here (e.g. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Personlig Markdown notes & timestamp markers gemt lokalt og søg-indexed",
    playAt: "Afspil ved",
    playBoth: "Afspil Both",
    playlistLinkCopied: "Playliste link copied!",
    playlistSavedToYourLibrary: "Playliste gemt til din bibliotek",
    pleaseSelectATrackFileFirst: "Vælg venligst en spor fil første.",
    pleaseSignInFirstToReport: "Venligst Log ind første til rapporter indhold.",
    previewXml: "Preview XML",
    previousSlide: "Forrige slide",
    privateFeed: "Privat Feed",
    privateOrScheduledVideosCannotBe: "Privat eller planlagt videoer kan ikke være embedded eller delt via embed.",
    proposeNewMarker: "Propose Ny Marker",
    publicFeedUrl: "Offentlig Feed URL",
    publicModerationApprovedContentOnly: "Offentlig moderering-godkendt indhold kun",
    publishReactionDuet: "Udgiv Reaktion Duet",
    pullDownToRefreshFeed: "Trække down til opdater feed",
    questionOrPromptTextIsRequired: "Question eller prompt tekst er påkrævet.",
    reEnableHighlights: "Re-aktiver Højdepunkter",
    reaction: "Reaktion",
    reactionDuetNotAllowed: "Reaktion Duet Ikke Tilladt",
    reactionDuetPublishedWithOriginalVideo: "Reaktion Duet published med originale video attribuering!",
    reactionDuetStudio: "Reaktion Duet Studio",
    reactionDuetTitle: "Reaktion Duet Titel",
    reactions: "reaktioner",
    readingRomaji: "Reading / Romaji",
    readyToAdd: "Ready til tilføj",
    readyToTalk: "Ready til tal",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Solomon QR Kode",
    refreshingVideosFromDatabase: "Refreshing videoer fra database...",
    rejectSuggestion: "Afvis suggestion",
    releaseToRefreshFeed: "Release til opdater feed",
    reportContent: "Rapporter Indhold",
    requestingCameraPermission: "Requesting Kamera Tilladelse...",
    resetTheEntireLocalDatabaseAnd: "Nulstil den entire local database og genindlæs demo data?",
    restartHere: "Restart here",
    restoreAutomaticSelection: "Gendan Automatic Valg",
    retake: "Retake",
    rightPanel: "Lige Panel",
    rss20Atom10: "RSS 2.0 & Atom 1.0 Feed",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom feeds er kun tilgængelig for offentlig collections",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection er utilgængelig i denne WebView environment.",
    saveConfiguration: "Gem Configuration",
    savePlaylist: "Gem playliste",
    saveToPlaylist: "Gem til Playliste",
    saveVocabularyFromTheVideoPlayer: "Gem vocabulary fra den video afspiller, practice med SM-2 Flashcards, og eksporter din Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Søg sprog (English, Indonesia, 日本語...)",
    searchMyNotes: "Søg my notes",
    searchNoteTextBookmarkLabelsOr: "Søg note tekst, bogmærke labels, eller video titles...",
    searchWordReadingMeaning: "Søg ord, reading, meaning...",
    selectADocumentToViewJson: "Vælg en document til vis JSON details.",
    selectAVideoToPlay: "Vælg en video til afspil",
    selectAnEmailToRead: "Vælg en e-mail til læst",
    selectAnOpmlFileOrPaste: "Vælg en OPML fil eller indsæt OPML XML contents første.",
    selectMicrophone: "Vælg microphone",
    selectReportReason: "Vælg Rapporter Reason",
    selectRole: "Vælg role",
    shareEmbedVideo: "Del & Embed Video",
    shareLink: "Del link",
    sharePlaylist: "Del playliste",
    shareQrEmbed: "Del, QR & Embed",
    showAnswer: "Vis Svar",
    showPlayerControls: "Vis afspiller kontroller",
    sideBySide: "Side-af-Side",
    signInAsOwnerOrAdmin: "Log ind som ejer eller administrator til gennemgå suggestions.",
    signInFirst: "Log ind første.",
    signInForStudyMode: "Log ind for Study Tilstand",
    signInToApplyTheExperiment: "Log ind til anvend den experiment winner.",
    signInToChooseABranch: "Log ind til vælg en branch eller interactive quiz.",
    signInToConfigure2faAuthenticator: "Log ind til konfigurer 2FA authenticator.",
    signInToConfigureVideoHighlights: "Log ind til konfigurer Video Højdepunkter.",
    signInToCreateAPlaylist: "Log ind til opret en playliste",
    signInToCreateAndPublish: "Log ind til opret og udgiv klip.",
    signInToEditATime: "Log ind til rediger en tidspunkt kapsel.",
    signInToEnableAppLock: "Log ind til aktiver App Lock.",
    signInToFollowChannels: "Log ind til følg kanaler.",
    signInToLikeThisVideo: "Log ind til synes godt om Denne video.",
    signInToManageAB: "Log ind til administrer EN/B Experiments.",
    signInToPostAComment: "Log ind til opslag en kommentar.",
    signInToReactToComments: "Log ind til react til kommentarer.",
    signInToRegisterAPasskey: "Log ind til registrer en Passkey.",
    signInToRollBack: "Log ind til roll tilbage.",
    signInToSaveToWatch: "Log ind til gem til Se Senere.",
    signInToScheduleATime: "Log ind til tidsplan en tidspunkt kapsel.",
    signInToSendDanmaku: "Log ind til send danmaku.",
    signInToSendTimelineReactions: "Log ind til send tidslinje reaktioner.",
    signInToSuggestChaptersOr: "Log ind til foreslå kapitler eller spring over markers.",
    signInToUpdateExperimentStatus: "Log ind til opdater experiment status.",
    signInToVoteForThe: "Log ind til vote for den bedste moment.",
    signInToVoteOnThis: "Log ind til vote på Denne video mood.",
    signInWithAnActiveAccount: "Log ind med en aktiv konto til udgiv en Reaktion Duet.",
    signInWithAnActiveAccount_2: "Log ind med en aktiv konto til gem Study Tilstand vocabulary.",
    simulatedVerificationPasswordResetEmails: "Simulated bekræftelse & adgangskode nulstil emails",
    slider: "Slider",
    sm2Flashcards: "SM-2 Flashcards",
    sortVocabulary: "Sorter vocabulary",
    speaking: "Speaking",
    speakingReleaseToMute: "Speaking (Release til slå lyd fra)",
    splitComparisonView: "Split Comparison Vis",
    spoilerGuardAheadOfYourWatch: "Spoiler Beskyttelse: ahead af din se progress (Tryk til afslør)",
    startSec: "Start (sec)",
    startAtSpecificTimeT: "Start ved specific tidspunkt (?t=)",
    startDuetRecording: "Start Duet Recording",
    startRecommendedVideosAutomatically: "Start anbefalede videoer automatisk",
    startSeconds: "Start sekunder",
    started4k60fpsPremiereWorldWildlife: "Startet 4K 60FPS Premiere: World Wildlife Documentary",
    stopReviewDuet: "Stop & Gennemgå Duet",
    storageFullWhileAssemblingVideoFree: "Storage fuld mens assembling video. Gratis up local space og prøv igen.",
    studyModeStudySm2: "Study Tilstand (Study & SM-2)",
    submitContribution: "Send Contribution",
    submitReport: "Send Rapporter",
    submitTrackContribution: "Send Spor Contribution",
    subscribeChannel: "ABONNER KANAL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Undertekst-captured vocabulary & spaced repetition flashcards",
    successToast: "Succes Toast",
    suggestChaptersSkipIntroOutroVote: "Foreslå kapitler, spring over intro/outro, vote, eller godkend som ejer",
    suggestionRejected: "Suggestion afvist.",
    switchTestAccount: "Skift Test Konto",
    switchToAdminDemoAccount: "Skift til Administrator / Demo Konto",
    tabs: "Faner",
    takoMascotKawaiiModernComponents: "KuroTube Mascot & Kawaii-Modern Components",
    tapCardToRevealMeaningReading: "Tryk kort til afslør meaning, reading & context sentence",
    targetLanguage: "Target Sprog",
    technicalDetails: "Technical details",
    theCreatorHasDisabledCommunityContributions: "Den skaber har deaktiveret fællesskab contributions for Denne video.",
    theHighlightsTabIsDisabledFor: "Den Højdepunkter fane er deaktiveret for Denne video.",
    theOriginalCreatorDisabledReactionDuet: "Den originale skaber deaktiveret Reaktion Duet tilladelser for Denne video.",
    theOriginalVideoCreatorDisabledReaction: "Den originale video skaber deaktiveret Reaktion Duet tilladelser for Denne video.",
    theVideoOwnerHasDisabledEmbedding: "Den video ejer har deaktiveret embedding for denne indhold.",
    theVotingPeriodForBestMoments: "Den voting period for bedste øjeblikke på Denne video er lukket.",
    thisDeviceBrowserDoesNotSupport: "Denne enhed/browser gør ikke understøtter WebRTC microphone input.",
    thisIsAFriendlyAnimeTooltip: "Denne er en friendly anime tooltip!",
    thisSideDrawerCanBeUsed: "Denne side skuffe kan vær brugt for playlister, se-senere køer, eller quick indstillinger.",
    thisTotpCodeHasAlreadyBeen: "Denne TOTP kode har already været brugt. Vent for den næste 30-sekund kode.",
    thisVideoIsUnavailableForEmbedding: "Denne video er utilgængelig for embedding due til moderering status.",
    tied: "Tied",
    timeCapsuleIsNoLongerIn: "Tidspunkt kapsel er nej longer i planlagt status.",
    timeCapsuleLengthMustBe1500: "Tidspunkt kapsel længde skal være 1500 tegn eller mindre.",
    timeCapsuleTextMustBe1: "Tidspunkt kapsel tekst skal være 1 til 1500 tegn.",
    timeCapsuleUnlockTimeMustBe: "Tidspunkt kapsel låse op tidspunkt skal være i den fremtiden.",
    timedOutReadingVideoMetadataOr: "Timed out reading video metadata eller fil er corrupted.",
    timelineReactionsAreDisabledByThe: "Tidslinje reaktioner er deaktiveret af den video ejer.",
    timingSyncNotesTranslationGlossaryOr: "Timing synkroniser notes, oversættelse glossary, eller credits...",
    to: "Til:",
    tokenCode: "Token Kode",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator er ikke aktiv på denne konto.",
    totpCodeOrPasswordVerificationIs: "TOTP kode eller adgangskode bekræftelse er påkrævet til deaktiver 2FA.",
    trackLabel: "Spor Label",
    trendingTopics: "Trending Topics",
    trimClipBeforePublishing: "Trim Clip Før Publishing",
    tryPickingAnotherCategoryOrReset: "Prøv picking en anden kategori eller nulstil den filtrer til Alle.",
    turnTurnYourdomainCom3478Optional: "slå:slå.yourdomain.com:3478 (valgfri)",
    unknownLimitedContainerMetadataInBrowser: "Ukendt (begrænset container metadata i browser)",
    unlockTimeMustBeInThe: "Låse op tidspunkt skal være i den fremtiden.",
    unlockingNow: "Unlocking nu",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Ukendt krypteret TOTP key format.",
    unsupportedPhotoFormatUsePngJpg: "Unsupported foto format. Brug .png, .jpg, .jpeg, .heic, eller .gif.",
    unsupportedReactionEmoji: "Unsupported reaktion emoji.",
    uploadAudioDubFileMp3Wav: "Upload Lyd Dub Fil (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Upload Undertekst Fil (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Brug headphones/earphones mens optagelse so den originale video sound gør ikke feed tilbage i din microphone.",
    userAvatar: "Bruger Avatar",
    usesPublicStunByDefaultFor: "Uses offentlig STUN af standard for P2P. For strict NAT på tværs af networks, indtast din own SLÅ credentials (never hardcoded i den app).",
    validationGoesHere: "Validation går here...",
    verification: "Bekræftelse",
    verifyAccount: "Bekræft Konto",
    video: "video",
    videoCardClicked: "Video Kort clicked!",
    videoDescriptionSynopsis: "Video Beskrivelse & Synopsis",
    videoFileCouldNotBeDecoded: "Video fil kunne ikke vær decoded af den browser afspiller.",
    videoIsUnavailableForHighlightVoting: "Video er utilgængelig for højdepunkt voting.",
    videoIsUnavailableForTimeCapsules: "Video er utilgængelig for tidspunkt capsules.",
    videoLinkQrCode: "Video link QR kode",
    viewAllCategories: "Se alle Kategorier",
    viewerReactionDensityMapOnTimeline: "Viewer reaktion density map på tidslinje",
    vocabulary: "Vocabulary",
    vocabularyUpdated: "Vocabulary opdateret.",
    voiceRoomAccessDenied: "Stemme rum adgang afvist.",
    voteForTopMomentClipsFrom: "Vote for top moment klip fra denne episode til funktion i den Højdepunkter Reel.",
    votingClosed: "Voting Lukket",
    votingOpen: "Voting Åbn",
    watchNow: "SE NU",
    watchRoomVoiceChat: "Se Rum Stemme Chat",
    widthPx: "Width (px)",
    word: "Ord",
    youDoNotHavePermissionTo: "Du gør ikke har tilladelse til rediger denne tidspunkt kapsel.",
    yourAccountIsRestrictedFromVoting: "Din konto er begrænset fra voting.",
    yourReportHasBeenSentTo: "Din rapporter er blevet sendt til den KuroTube moderering team.",
    yourStoryPathMap: "Din Historie Path Map",
    daySun: "Sun",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    sleepModeActiveAutoplayPaused: "Søvn tilstand aktiv — autoplay sat på pause.",
    loopRecordingEmptyCors: "Gentag optagelse er tom. Lav sure den video er afspiller og understøtter CORS.",
    noEffect: "Nej Effect",
    kuroHud: "KuroTube HUD",
    sakuraFrame: "Sakura Frame",
    studioVignette: "Studio Vignette",
    calculating: "Calculating...",
    fileWord: "fil",
    msg_28Days: "28 Dage",
    welcomeYourCommunity: "Velkommen Din Fællesskab",
    inviteFollowersToStartADiscussion: "Inviter følgere til start en discussion af posting en ready-til-brug studio velkommen besked.",
    useTemplate: "Brug Template",
    pinFeaturedPost: "Fastgør Fremhævede Opslag",
    highlightReleaseSchedulesOrYourLatest: "Højdepunkt release tidsplaner eller din seneste poll ved den allerøverste af den fællesskab feed.",
    managePin: "Administrer Fastgør",
    growYourCommunity: "Vokse Din Fællesskab",
    inviteMoreFansToJoinBy: "Inviter mere fans til deltag af sharing Din kanal fællesskab hub link.",
    publicCreatorOnly: "Offentlig • Skaber Kun",
    creatorOnlyPostsModeActive: "Skaber-kun opslag tilstand aktiv",
    creatorOnly: "Skaber Kun",
    myPosts: "My opslag",
    saveModerationSettings: "Gem Moderering Indstillinger",
    promoteToModerator: "Promote til Moderator",
    memberMutedFor15Minutes: "Medlem lydløs for 15 minutter.",
    mute15Minutes: "Slå lyd fra 15 minutter",
    notFound: "Ikke Fundet",
    noNotifications: "Nej notifikationer",
    tapToExpand: "Tryk til expand",
    mentionMessageCollapsedTapToShow: "Nævn (@) besked collapsed — Tryk til vis",
    kidsProfile: "+ Børn Profil",
    darkDefault: "Mørk (Standard)",
    light: "Lys",
    amoledPureBlack: "AMOLED Pure Black",
    highContrastWcagAaa: "Høj kontrast (WCAG AAA)",
    fullAnimations: "Full Animationer",
    reducedMotion: "Reduced Bevægelse",
    offNoTransitions: "Off (Nej Transitions)",
    msg_56pxLarge: "56px (Large)",
    comfortableDefault: "Comfortable (Standard)",
    shortcutGuide: "Shortcut \"?\" Guide",
    smooth60fps: "Smooth 60fps",
    batterySaver: "Battery Saver",
    maxQuality: "Maks. Kvalitet",
    quietHoursOff: "Quiet Timer: Off",
    viewer: "Viewer",
    incognitoOff: "Inkognito off",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, App Lock FASTGØR & Sessions",
    preferNotToSay: "Prefer ikke til say",
    apply: "Anvend",
    thatNicknameIsReservedOrDisallowed: "Den kaldenavn er reserveret eller disallowed.",
    saveAvatar: "Gem Avatar",
    month: "Måned",
    standby: "Standby",
    deviceSettings: "Enhed Indstillinger",
    disabledAll: "Deaktiveret Alle",
    highBetterQualityClearerImages: "Høj (Better kvalitet, clearer billeder)",
    autoRecommended: "Auto (anbefalede)",
    adjustsToGiveYouTheBest: "Justerer til giv du den bedste experience for din conditions",
    higherPictureQuality: "Higher billede kvalitet",
    usesMoreData: "Uses mere data",
    dataSaver: "Data saver",
    lowerPictureQuality: "Lower billede kvalitet",
    higherAudioQuality: "Higher lyd kvalitet",
    availableForSomeVideosWithKurotube: "Tilgængelig for nogle videoer med KuroTube Premium. Uses mere data.",
    usesLessData: "Uses mindre data",
    enableAutoPlay: "Aktiver Auto-Afspil",
    autoPlayOnWiFiData: "Auto-Afspil på Wi-Fi/Data-Gratis/Mobil",
    default: "Standard",
    browserPictureInPictureApiIs: "Browser Billede-i-Billede API er utilgængelig på denne browser; fallback mini-afspiller bliver aktiv.",
    standardMode: "Standard Tilstand",
    autoBalanceVolumeBetweenDifferentVideos: "Auto-balance lydstyrke mellem forskellig videoer",
    highDynamicMode: "Høj Dynamisk Tilstand",
    retainMoreSoundDetailsButVolume: "Retain mere sound details, but lydstyrke er smaller",
    downloadVideosToSdCardNo: "Download videoer til SD kort (nej removable SD kort detected på denne enhed)",
    supporterRanksTierBadges: "Supporter Ranks & Tier Badges",
    activeViewersBuildChannelLoyaltyPoints: "Aktiv seere bygge kanal loyalty point under KuroTube live broadcasts til vises på den top supporter board og visning kanal tier badges. Turning denne off skjuler din rank på den board og deaktiverer tier badges.",
    liveWatchExpBonus: "Live Se EXP Bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Din KuroTube konto steadily earns bonus EXP mens actively ser ongoing live streams.",
    liveGiftStickerHighlights: "Live gave- og klistermærkehøjdepunkter",
    animatedStickerMilestonesAndKurocoinSupport: "Animeret sticker milestones og KuroTube understøtter gifts sendt under en broadcast vises som highlighted notices i den stream chat feed.",
    copyDiagnosticInfo: "Kopier Diagnostic Info",
    submitFeedback: "Send Feedback",
    notYetCertified: "Ikke Yet Certified",
    msg_15Minutes: "15 minutter",
    msg_30Minutes: "30 minutter",
    msg_60Minutes: "60 minutter",
    msg_120Minutes: "120 minutter",
    postUnpinned: "Opslag unpinned.",
    readMore: "...Læst mere",
    postPublishedSuccessfully: "Opslag published successfully!",
    showSceneStrip: "Vis Scene Strip",
    controlA: "Kontrol (EN)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "EN/B experiment kladde gemt.",
    addVariantC: "+ Tilføj Variant C",
    optionAExploreNorthCorridor: "Mulighed EN — Udforsk North Corridor",
    optionBReturnToMainDeck: "Mulighed B — Vend tilbage til Main Deck",
    startingPreFlightQa: "Starting Pre-Flight QA...",
    startPreFlightQa: "Start Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Alle tjekker passed med nej advarsler",
    requiresAudioDecodeVideoMetadata: "Kræver lyd decode + video metadata",
    totalViews: "Total Visninger",
    avgWatchTime: "Avg Se Tidspunkt",
    interactionsReactions: "Interactions & Reaktioner",
    channelFollowers: "Kanal Følgere",
    trafficSources: "Traffic Sources",
    viewerDevices: "Viewer Enheder",
    estimatedRegionCountryLocale: "Estimated Region / Land (Locale)",
    submitAppealRequest: "Send Anke Anmodning",
    showMore: "Vis mere",
    anyoneCanSearchForAndView: "Anyone kan søg for og vis",
    anyoneWithTheLinkCanView: "Anyone med den link kan vis",
    onlyYouAndPeopleYouChoose: "Kun du og personer du vælg kan vis",
    pickADateAndTimeTo: "Vælg en dato og tidspunkt til lav Din video offentlig eller Premiere",
    private: "privat",
    createAdd: "Opret & Tilføj",
    webhookPaused: "Webhook sat på pause.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Delivery attempted og logged (tjek endpoint CORS/server hvis status er retrying).",
    usageTester: "Usage & Tester",
    documentation: "Documentation",
    neverUsed: "Never brugt",
    enable: "Aktiver",
    sendRequest: "Send Anmodning",
    localAudioReady: "Local lyd ready",
    cameraUnavailable: "Kamera Utilgængelig",
    less_2: "Mindre",
    notMadeForKids: "Ikke Lavet for Børn",
    practiceMode: "Practice tilstand",
    holdRiskyChatMessagesForReview: "Hold risky chat beskeder for gennemgå",
    showTopFansLeaderboardDuringLive: 'Vis rangliste for topfans under live',
    grantWatchTimeExpToViewers: "Giv se-tidspunkt EXP til seere",
    showLiveMilestoneCelebrations: "Vis live milestone celebrations",
    permissionRequired: "Tilladelse påkrævet",
    reviewContributions: "Gennemgå Contributions",
    commentsDanmaku: "Kommentarer & Danmaku",
    communityPosts: "Fællesskab Opslag",
    hideComment: "Skjul kommentar",
    hideDanmaku: "Skjul danmaku",
    attachImageOptional: "Attach Billede (Valgfri)",
    shortsVideo: "Shorts Video",
    manageContent: "Administrer Indhold",
    retentionViewsPerformance: "Retention, visninger & performance",
    uploadQueue: "Upload Sæt i kø",
    chunkedMultiPartUploads: "Chunked & multi-part uploader",
    premiereSchedule: "Premiere Tidsplan",
    configureCountdownWaitingRoom: "Konfigurer countdown & venter rum",
    statusAppeals: "Status & Anker",
    policyAccountReviews: "Politik & konto anmeldelser",
    deviceAudio: "Enhed Lyd",
    addSound: "Tilføj sound",
    startShortsRecording: "Start Shorts optagelse",
    heldWiFiOnlyUploadIs: "Held (Wi-Fi-kun upload er aktiveret i Data Saving Indstillinger)",
    auto169HdRatioDetection: "Auto (16:9 HD / Ratio Detection)",
    selectVideosToUpload: "Vælg videoer til upload",
    recommendedForRegularVideosAutoShorts: "Anbefalede for regular videoer & auto-Shorts",
    publishedDirectlyToTheKurotubeShorts: "Published direkte til den KuroTube Shorts feed",
    groupSequentialEpisodesP1P2Etc: "Grupper sequential episoder (P1, P2, etc.)",
    watchRelatedEpisode: "Se relateret episode",
    aiDisclosure: "AI oplysning",
    tags: "Tags",
    includesPaidPromotion: "Inkluderer betalte promotion",
    uploadSubtitlesOrAutoGenerate: "Upload Undertekster eller Auto-generate",
    manageMultiLanguageDubbing: "Administrer multi-sprog dubbing",
    manageVideoVersions: "Administrer video versions",
    thumbnailsPerLanguage: "Thumbnails per sprog",
    manageVideoChapters: "Administrer video kapitler",
    passedAllPreFlightQaChecks: "Passed alle Pre-Flight QA tjekker",
    xRayCardAdded: "X-Ray kort tilføjet.",
    addNewXRayCard: "Tilføj Ny X-Ray Kort",
    addXRayCard: "Tilføj X-Ray Kort",
    suggestionSubmittedForCommunityVotingOwner: "Suggestion submitted for fællesskab voting & ejer approval.",
    labelEGAnimeIntroEnd: "Label (e.g., Anime Intro / Slut Credits)",
    pending: "Afventer",
    removedFromPlaylist: "Fjernet fra playliste",
    linkQr: "Link & QR",
    embed: "Embed",
    signInToSaveStudyVocabulary: "Log ind til gem study vocabulary.",
    captureVocabularyLoopLine: "Capture Vocabulary & Gentag Line",
    saveVocabularyStudyMode: "Gem Vocabulary (Study Tilstand)",
    moment: "Moment",
    closeVocabularyForm: "Luk vocabulary form",
    loopThisLine: "Gentag Denne Line",
    repeatSegment: "Gentag segment",
    loopActive: "Gentag Aktiv",
    loopLine: "Gentag Line",
    tapAWordFromTheActive: "Tryk en ord fra den aktiv undertekst eller rediger direkte:",
    wordPhrase: "Ord / Phrase",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "Reading (Valgfri)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Meaning / Oversættelse",
    eGThankYou: "e.g. Tak du",
    additionalNotesOptional: "Additional Notes (Valgfri)",
    usageContextOrGrammarNotes: "Usage context eller grammar notes...",
    openStudy: "Åbn /study",
    saveToFlashcards: "Gem til Flashcards",
    signInToUseWatchLater: "Log ind til brug Se Senere",
    videoLinkCopiedToClipboard: "Video link copied til clipboard!",
    unableToCopyLink: "Unable til kopier link",
    videoHiddenFromYourRecommendations: "Video skjult fra din anbefalinger",
    reportVideo: "Rapporter Video",
    study: "Study",
    joinVoice: "Deltag Stemme",
    holdPttOrVKey: "Hold PTT (eller V key)",
    micActive: "Mic Aktiv",
    listen: "Lyt",
    copyOrderNo: "Kopier Order Nej.",
    demoBadgeHidden: "\"DEMO\" badge skjult.",
    startingDemoDataGeneration: "Starting demo data generation...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "Alle Statuses",
    video_2: "Video",
    removedVideo: "Fjernet Video",
    accountBanned: "Konto banned.",
    info: "Info",
    warning: "Advarsel",
    thankYouForSupportingThisWeek: "Tak du for supporting denne uge's special episode release! Bliv tuned for behind-den-scenes klip i den Videoer & Shorts fane.",
    msg_2HoursAgo: "2 timer ago",
    openAnimationCollection1BigBuck: "Åbn Animation Collection #1 — KuroTube 4K",
    openAnimationCollection2Sintel4k: "Åbn Animation Collection #2 — KuroTube 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Åbn Animation Collection #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Åbn Animation Collection #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Fast Bevægelse Vertical Test — Høj Frame Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Extreme Action — Slow Bevægelse Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 dage ago",
    verticalOceanWavesHdTropicalScenery: "Vertical Ocean Waves — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 dage ago",
    polls: "Polls",
    writeAPostOrDiscussionFor: "Skriv en opslag eller discussion for Denne kanal...",
    joinCircle: "Deltag Cirkel",
    sendAMessageToTheChat: "Send en besked til den chat rum...",
    joinCircleToSendMessages: "Deltag Cirkel til send beskeder",
    rsvpConfirmed: "RSVP confirmed!",
    watchPartyReminderEnabled: "Se Fest påmindelse aktiveret!",
    wiFiCellular: "Wi-Fi & Cellular",
    popularTopics: "Populære Topics",
    yourFeedbackHasBeenNotedTo: "Din feedback er blevet noted til improve denne guide.",
    copySteps: "Kopier Steps",
    collapseAllSteps: "Collapse Alle Steps",
    kurowrappedCardDownloaded: "KuroTubeWrapped kort downloaded!",
    memoryCardDownloaded: "Memory kort downloaded.",
    clips: "Clips",
    badges: "Badges",
    tapArrowsToBrowseOtherDates: "Tryk arrows til gennemse anden dates",
    allActive: "Alle Aktiv",
    archive: "Arkiver",
    personal: "Personlig",
    directChat: "Direkte Chat",
    unarchived: "Unarchived.",
    notes: "Notes",
    note: "Note",
    importantPriority: "Important & Priority",
    readyToPreview: "Ready til Preview",
    buildDigest: "Bygge Digest",
    newVideoAlertsFromChannelsYou: "Ny video advarsler fra kanaler du følg, kommentar svar, og interactions vil vises here i real tidspunkt.",
    setPriority: "Indstil Priority",
    markAsRead: "Marker som læst",
    markChannelPriority: "Marker Kanal Priority",
    unlockPrivateVault: "Låse op Privat Vault",
    offItemsRemainInThisVault: "Off: Elementer forbliver i denne vault liste but bliv synlig i main feeds.",
    vaultQuickHideDisabled: "Vault Quick-Skjul deaktiveret",
    wellbeing: "Wellbeing",
    lockedByAppLockPin: "Låst af App Lock FASTGØR",
    playVideo: "Afspil Video",
    pauseShort: "Pause Short",
    youGuest: "Du (Gæst)",
    noShortsVideos916Yet: "Nej Shorts Videoer (9:16) Yet",
    resetFiltersToGetBackTo: "Nulstil filtre til få tilbage til enjoying alle KuroTube Shorts.",
    sendFeedback: "Send Feedback",
    masterClockFree: "Master Clock: Gratis",
    content: "Indhold",
    premiere: "Premiere",
    appeals: "Anker",
    allDueCardsCompleted: "Alle Due Cards Fuldført!",
    theSm2AlgorithmHasScheduled: "Den SM-2 algorithm har planlagt din næste gennemgå session baseret på din mastery.",
    again: "Igen",
    msg_1Day: "1 dag",
    hard: "Hard",
    good: "Good",
    easy: "Easy",
    msg_1TokensColors: "1. Tokens & Colors",
    msg_2TypographyKurofont: "2. Typography (KuroTubeFont)",
    msg_3TakoMascot6Poses: "3. KuroTube Mascot (6 Poses)",
    msg_426SvgIconSet: "4. 26 SVG Ikon Indstil",
    msg_5BaseUiComponents: "5. Base UI Components",
    darkMode: "Mørk Tilstand",
    sensorReady: "Sensor Ready",
    network: "Netværk",
    power: "Power",
    bedtimeModeActiveNow: "Bedtime Tilstand aktiv nu",
    enableBedtimeModeNowTestUi: "Aktiver Bedtime Tilstand Nu (Test UI Dim)",
    kidsProfileAvailable: "Børn Profil Tilgængelig",
    sendRecoveryLink: "Send Gendannelse Link",
    saveNewPassword: "Gem Ny Adgangskode",
    passwordReset: "Adgangskode Nulstil",
    localAccountPasswordResetRequestClick: "Local konto adgangskode nulstil anmodning. Klik den knap under til nulstil din adgangskode.",
    experimentConfigurationSaved: "Experiment configuration gemt.",
    videoTitleAndThumbnailRestoredTo: "Video titel og thumbnail restored til pre-experiment baseline.",
    newTrackContributionPendingReview: "Ny Spor Contribution Afventer Gennemgå",
    trackContributionRejected: "Spor Contribution Afvist",
    trackContributionApproved50Exp: "Spor Contribution Godkendt! (+50 EXP)",
    channelNotFound: "Kanal ikke fundet.",
    privateOrUnlistedPlaylistsAreNot: "Privat eller ikke-listet playlister er ikke exposed via offentlig feeds.",
    kurotubePlaylist: "KuroTube Playliste",
    channelNotFoundInLocalKurotube: "Kanal ikke fundet i local KuroTube directory.",
    alreadySubscribed: "Already abonneret.",
    signInToImportOpmlSubscriptions: "Log ind til importer OPML abonnementer.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulated midlertidig failure mens writing abonnement.",
    channelIsNoLongerAvailable: "Kanal er nej longer tilgængelig.",
    failedToSubscribeToThisChannel: "Mislykkedes til abonner til Denne kanal.",
    dailyCheckIn: "daily tjek-i",
    missionRewardClaim: "mission belønning claim",
    highlightVote: "højdepunkt vote",
    msg_127001Local2fa: "127.0.0.1 (Local + 2FA)",
    verifyYourKurotubeAccount: "Bekræft Din KuroTube Konto",
    ifTheEmailIsRegisteredA: "Hvis den e-mail er registreret, en nulstil link er blevet sendt til din indbakke (tjek /dev/mailbox).",
    resetYourKurotubePassword: "Nulstil Din KuroTube Adgangskode",
    passwordResetLinkHasBeenSent: "Adgangskode nulstil link er blevet sendt til /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Auto-summary: Høj-kvalitet anime og gaming indhold præsenteret af KuroTube.",
    usernameMustBe330Characters: "Brugernavn skal være 3-30 tegn (lowercase bogstaver, numbers, _, ., -)",
    invalidEmailFormat: "Ugyldig e-mail format",
    videoTitleCannotBeEmpty: "Video titel kan ikke være tom",
    videoTitleMax100Characters: "Video titel maks. 100 tegn",
    commentCannotBeEmpty: "Kommentar kan ikke være tom",
    commentMax2000Characters: "Kommentar maks. 2,000 tegn",
    clipTitleIsRequired_2: "Clip titel er påkrævet",
    clipDurationMustBeBetween5: "Clip duration skal være mellem 5 og 60 sekunder",
    seriesTitleIsRequired: "Series titel er påkrævet",
    seasonTitleIsRequired: "Season titel er påkrævet",
    episodeTitleAndVideoReferenceAre: "Episode titel og video refererer til er påkrævet",
    invalidWatchlistStatus: "Ugyldig watchlist status",
    seriesRatingMustBeBetween1: "Series rating skal være mellem 1 og 10",
    releaseScheduleMustHaveATitle: "Release tidsplan skal har en titel og gyldig UTC ISO tidspunkt",
    subtitleAudioContributionDataIsIncomplete: "Undertekst/lyd contribution data er incomplete",
    contributionRequestMustIncludeVideoType: "Contribution anmodning skal inkluder video, skriv, og sprog",
    interactiveEventMustHaveAPrompt: "Interactive begivenhed skal har en prompt og 2-4 choices",
    invalidTimelineReactionEmojiOrTimestamp: "Ugyldig tidslinje reaktion emoji eller timestamp",
    securityAuditLogRequiresUidAction: "Sikkerhed audit log kræver uid, action, og summary.",
    sensitiveDataCannotBeStoredIn: "Sensitive data kan ikke være gemt i audit logs.",
    mfaCredentialsRequireOwnerUid: "MFA credentials kræve ejer uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, eller gendannelse codes skal ikke vær gemt i plaintext.",
    invalidSpoilerProgress: "Ugyldig spoiler progress.",
    xRayCardRequiresVideoidAnd: "X-Ray kort kræver videoId og titel.",
    xRayCardTimeRangeMust: "X-Ray kort tidspunkt range skal satisfy 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray suggestion kræver en titel.",
    invalidXRaySuggestionCategory: "Ugyldig X-Ray suggestion kategori.",
    invalidXRaySuggestionTimeRange: "Ugyldig X-Ray suggestion tidspunkt range.",
    vocabularyEntryRequiresAWordAnd: "Vocabulary entry kræver en ord og video refererer til.",
    invalidVocabularyTimestamp: "Ugyldig vocabulary timestamp.",
    sm2StudyCardMustLink: "SM-2 study kort skal link til en vocabulary entry.",
    sm2EaseFactorMinimumIs: "SM-2 ease factor minimal er 1.3.",
    invalidSm2Interval: "Ugyldig SM-2 interval.",
    invalidPrivateVaultStructure: "Ugyldig Privat Vault structure.",
    timeCapsuleRequiresVideoAuthorUnlock: "Tidspunkt kapsel kræver video, forfatter, låse op tidspunkt, og timezone.",
    timeCapsuleContentMustBe1: "Tidspunkt kapsel indhold skal være 1 til 1500 tegn.",
    invalidTimeCapsuleUnlockTimeFormat: "Ugyldig tidspunkt kapsel låse op tidspunkt format.",
    invalidWatchRoomVoiceParticipantData: "Ugyldig Se Rum stemme participant data.",
    incompleteWebrtcSignal: "Incomplete WebRTC signal.",
    aBExperimentRequiresAtLeast: "EN/B experiment kræver ved least 2 variants og en video refererer til.",
    maximum3ThumbnailVariantsAnd2: "Maksimal 3 thumbnail variants og 2 titel variants per EN/B experiment.",
    invalidABExperimentTelemetry: "Ugyldig EN/B experiment telemetry.",
    invalidABEventType: "Ugyldig EN/B begivenhed skriv.",
    invalidCommunityHighlightVote: "Ugyldig fællesskab højdepunkt vote.",
    invalidVideoHighlightConfiguration: "Ugyldig video højdepunkt configuration.",
    invalidHighlightMode: "Ugyldig højdepunkt tilstand.",
    invalidPreFlightQaReport: "Ugyldig Pre-Flight QA rapporter.",
    settingsDocumentRequiresUidAndGroupid: "Indstillinger document kræver uid og groupId.",
    unsupportedSettingsSchemaVersion: "Unsupported indstillinger schema version.",
    feedbackCategoryIsRequired: "Feedback kategori er påkrævet.",
    feedbackMessageMustBeBetween5: "Feedback besked skal være mellem 5 og 4000 tegn.",
    kurotubeSecurity: "KuroTube Sikkerhed",
    newDeviceLoginDetected: "Ny Enhed Log ind Detected",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator aktiveret på konto.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator deaktiveret.",
    totpChallengeVerifiedSuccessfully: "TOTP challenge bekræftet successfully.",
    msg_10NewSingleUseRecoveryCodes: "10 ny enkelt-brug gendannelse codes var generated.",
    invalidOrAlreadyUsedRecoveryCode: "Ugyldig eller already-brugt gendannelse kode.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Passkey bekræftelse succeeded.",
    passkeyRemovedFromAccount: "Passkey fjernet fra konto.",
    appLockDisabled: "App Lock deaktiveret.",
    appLockUnlockedWithPin: "App Lock låst op med FASTGØR.",
    appLockPinAttemptFailed: "App Lock FASTGØR forsøg mislykkedes.",
    directMessage: "direkte besked",
    image: "[Billede]",
    messageDeleted: "Besked slettet",
    dynamicsPost: "dynamics opslag",
    postComment: "opslag kommentar",
    casualHangoutForCircleMembers: "Casual hangout for cirkel medlemmer",
    episodeTheoriesLoreRecommendations: "Episode teorier, lore & anbefalinger",
    yourCircleMembershipRequestHasBeen: "Din Cirkel medlemskab anmodning er blevet accepteret.",
    circleRoomMessage: "cirkel rum besked",
    messageDeletedByModerator: "Besked slettet af moderator",
    messageRemovedByModerator: "Besked fjernet af moderator",
    kurotubeModeration: "KuroTube Moderering",
    accountWarning: "Konto Advarsel",
    accountSuspended: "Konto Suspenderet",
    kurotubeAppealsTeam: "KuroTube Anker Team",
    appealRejected: "Anke Afvist",
    timeCapsule: "tidspunkt kapsel",
    timeCapsuleUnlocked: "Tidspunkt Kapsel Låst op",
    videoWasRemovedOrHiddenBy: "Video var fjernet eller skjult af moderering før kapsel låst op.",
    videoCommentsWereDisabledByThe: "Video kommentarer var deaktiveret af den skaber når den låse op tidspunkt ankom.",
    timelineReactions: "tidslinje reaktioner",
    directMessage_2: "Direkte Besked",
    videoReaction: "video reaktion",
    videoComment: "video kommentar",
    commentReaction: "kommentar reaktion",
    videosSavedToWatchLater: "Videoer gemt til se senere.",
    signInToJoinWatchRoom: "Log ind til deltag Se Rum Stemme Chat.",
    yourAccountIsRestrictedFromAccessing: "Din konto er begrænset fra tilgå stemme chat.",
    thisPrivateCircleWatchPartyRoom: "Denne privat Cirkel Se Fest rum kan kun vær tilgået af Cirkel medlemmer.",
    approvedByOwner: "Godkendt af ejer.",
    xmlDocumentsWithExternalDoctypeEntity: "XML dokumenter med eksterne DOCTYPE/ENTITY er afvist for sikkerhed (XXE beskyttelse).",
    unsafeXmlurl: "Usikker xmlUrl.",
    unsafeHtmlurl: "Usikker htmlUrl.",
    unrecognizedFileFormatUseAValid: "Ukendt fil format. Brug en gyldig JSON eller OPML fil.",
  },
};
