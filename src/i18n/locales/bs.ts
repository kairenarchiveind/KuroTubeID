import type { en } from './en';

export const bs: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Moderna platforma za strimovanje videa',
    searchPlaceholder: 'Pretraži KuroTube',
    upload: 'Otpremi',
    notifications: 'Obavještenja',
    profile: 'Profil',
    login: 'Prijavi se',
    logout: 'Odjavi se',
    guest: 'Gost',
    settings: 'Postavke',
    language: 'Jezik',
    theme: 'Tema',
    dark: 'Tamna',
    light: 'Svijetla',
    close: 'Zatvori',
    cancel: 'Otkaži',
    confirm: 'Potvrdi',
    retry: 'Pokušaj ponovo',
    loading: 'Učitavanje...',
    empty: 'Još nema sadržaja',
    errorTitle: 'Nešto je pošlo po zlu',
    errorDesc: 'Žao nam je, došlo je do sistemske greške. Pokušajte ponovo kasnije.',
    backToHome: 'Nazad na početnu',
    pageNotFound: 'Stranica nije pronađena',
    pageNotFoundDesc: 'Kuro je pretražio čitave dubine okeana, ali nije mogao pronaći ovu stranicu :(',
    viewAll: 'Pogledaj sve',
  },
  nav: {
    home: 'Početna',
    shorts: 'Kratki videozapisi',
    subscriptions: 'Prati',
    profile: 'Ti',
    history: 'Historija',
    playlists: 'Plejliste',
    watchLater: 'Gledaj kasnije',
    likedVideos: 'Videozapisi koji mi se sviđaju',
    wallet: 'Novčanik za virtualne novčiće',
    rewards: 'Nagrada Kuro',
    shop: 'KuroShop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Centar za pomoć',
    styleGuide: 'Vodič za stil (Dev)',
  },
  kuroCoin: {
    title: 'Virtualni novčići KuroTube',
    totalCoins: 'Stanje virtualnih novčića',
    coinRate: 'Samo virtualno • Bez stvarne novčane vrijednosti',
    withdrawal: 'KuroShop',
    withdrawableBalance: 'Zarađeno ukupno',
    balanceUnderReview: 'Potrošeno ukupno',
    monthlyDetails: 'Mjesečna evidencija novčića i EXP-a',
    income: 'Zarađeno',
    expenditure: 'Potrošeno',
    viewAllMonths: 'Pogledaj sve mjesece',
    noRecords: 'Još nema zabilježene aktivnosti novčića ili EXP-a za ovaj period.',
    buyCoins: 'Dnevna prijava i misije',
    topUp: 'Zaradi novčiće',
    exchangeRateNote: 'KuroCoins su 100% virtualni. Zaradite ih gledanjem, komentarima, dnevnim prijavama, misijama i interakcijom s kreatorima — bez plaćanja stvarnim novcem ili isplate.',
    withdrawalNotice: 'Potrošite virtualne novčiće u KuroShop na okvire za avatar, stilove danmakua, pakete naljepnica i odjeću za maskotu Kuro.',
  },
  header: {
    searchAria: 'Traka za pretragu',
    uploadTooltip: 'Otpremi novi videozapis',
    notificationsTooltip: 'Obavještenja o aktivnostima',
    mascotTooltip: 'Zdravo! Ja sam Kuro, službena maskota KuroTube!',
    mascotAnimationToggle: 'Animacija maskote',
    voiceListening: 'Slušam...',
    voiceListeningPlaceholder: 'Slušam... govorite sada',
    voiceSearchStart: 'Pokreni glasovnu pretragu',
    voiceSearchStop: 'Zaustavi glasovnu pretragu',
    voiceSearchNoMatch: 'Nisam mogao prepoznati govor. Pokušajte ponovo.',
    voiceSearchPermissionDenied: 'Za glasovnu pretragu potrebna je dozvola za mikrofon.',
    voiceSearchUnavailable: 'Glasovna pretraga nije dostupna na ovom uređaju.',
  },
  home: {
    heroTitle: 'Dobrodošli na KuroTube!',
    heroSubtitle: 'Besplatna platforma za otpremanje videa, gledajte originalne videozapise u zadivljujućem kvalitetu do 240 FPS-a s modernom vizualnom temom.',
    exploreBtn: 'Istraži sadržaj',
    featuredTitle: 'Istaknuti videozapisi',
    latestUploads: 'Najnovija otpremanja',
    categoryAll: 'Sve',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Igranje i vodiči',
    categoryMusic: 'Obrade i remiksi',
    categoryTutorial: 'Tutorijal za animaciju',
    categoryVlog: 'Otaku vlog',
  },
  stages: {
    stage1: 'Faza 1: Temelj i sistem dizajna (aktivno)',
    stage2: 'Faza 2: Video plejer i stranica za gledanje',
    stage3: 'Faza 3: Napredna pretraga i filtriranje',
    stage4: 'Faza 4: Vertikalni 60FPS KuroShorts videozapisi',
    stage5: 'Faza 5: Historija, plejliste i kolekcije',
    stage6: 'Faza 6: Praćenje i kanali',
    stage7: 'Faza 7: Autentifikacija i korisnički računi',
    stage8: 'Faza 8: Studio za kreatore i upravljanje videozapisima',
    stage9: 'Faza 9: Otpremanje videa i obrada',
    stage10: 'Faza 10: Komentari, danmaku i interakcije',
    stage11: 'Faza 11: Automatski AI pametni titlovi',
    stage12: 'Faza 12: KuroCoins kreatora i napojnice',
    stage13: 'Faza 13: Offline keš i režim sinhronizacije',
  },
  styleguide: {
    title: 'Sistem dizajna KuroTube i prikaz tokena',
    subtitle: 'Sveobuhvatan prikaz tokena dizajna, tipografije, prilagođenog seta SVG ikona i osnovnih UI komponenti.',
    colorsSection: '1. Paleta boja i tokeni teme',
    typographySection: '2. Tipografija i Kuro font',
    mascotSection: '3. Maskota Kuro (čibi plava hobotnica) 6 izraza',
    iconsSection: '4. Prilagođeni set SVG ikona (26 ikona s mikroanimacijama)',
    componentsSection: '5. Ponovno upotrebljive osnovne UI komponente',
  },
};

export const enNative = {
  appName: "KuroTube",
  mascotLogoDesc: "Logo KuroTube",
  errorLoadTitle: "Učitavanje stranice nije uspjelo",
  errorLoadFallback: "KuroTube je naišla na grešku pri učitavanju interfejsa. Dodirnite dugme ispod da pokušate ponovo.",
  actionRetry: "Ponovo učitaj",
  bootFailedTitle: "Pokretanje KuroTube nije uspjelo",
  bootReload: "Ponovo učitaj",
  shareTitle: "Podijeli",
  voicePermissionDenied: "Dozvola za mikrofon odbijena",
  voiceNoMatch: "Nema podudaranja govora",
  voiceTimeout: "Isteklo vrijeme govora",
  voiceAudioError: "Greška pri snimanju zvuka",
  voiceNetworkError: "Mrežna greška",
  voiceUnknownError: "Greška u govoru {error}",
  voiceRecognizerUnavailable: "Prepoznavanje govora nije dostupno",
  voiceStartFailed: "Pokretanje prepoznavanja govora nije uspjelo",
  chooserAll: "Odaberi datoteku (video, fotografija, audio, dokument)",
  chooserVideoOrImage: "Odaberi video ili sliku",
  chooserVideo: "Odaberi video",
  chooserAudio: "Odaberi audio datoteku",
  chooserSubtitle: "Odaberi datoteku s titlovima",
  chooserImage: "Odaberi sliku / GIF",
  chooserFile: "Odaberi datoteku",
  assetMissingError: "Ugrađeni index.html nije pronađen u resursima.",
  appLoadErrorPrefix: "Učitavanje aplikacije nije uspjelo: {detail}",
  appUnresponsiveError: "Sadržaj aplikacije ne odgovara.",
  rendererStoppedError: "WebView renderer se neočekivano zaustavio.",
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
          "Pristupanjem ili korištenjem KuroTube slažete se da ćete poštovati ove Uslove korištenja i sve primjenjive lokalne zakone.",
          "Morate imati najmanje 13 godina (ili minimalnu dob za digitalnu saglasnost u vašoj jurisdikciji) ili koristiti nadzirani dječji profil kojim upravlja roditelj ili staratelj."
        ]
      },
      "user-content": {
        "heading": "2. Creator Content & Intellectual Property",
        "paragraphs": [
          "Kreatori zadržavaju vlasništvo nad originalnim anime animacijama, obradama, vlogovima, titlovima i komentarima koje otpremaju na KuroTube.",
          "KuroTube dajete neekskluzivnu licencu za hosting, transkodiranje, titlovanje, vodeni žig (kada ga vi omogućite) i distribuciju vaših objavljenih videozapisa kroz feedove i ugradnje.",
          "Ne otpremajte neovlaštene epizode zaštićene autorskim pravima, zlonamjerni softver ili obmanjujuće metapodatke."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Rewards",
        "paragraphs": [
          "KuroCoins i EXP za vrijeme gledanja su 100% virtualni bodovi zarađeni učešćem u zajednici i aktivnostima gledanja. Nemaju nikakvu stvarnu novčanu vrijednost i ne mogu se kupiti, prodati, prenijeti izvan platforme niti unovčiti."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Moderation",
        "paragraphs": [
          "Računi koji krše naše Smjernice zajednice ili zaobilaze postavke protiv uznemiravanja primaoca mogu se suočiti s uklanjanjem sadržaja, ograničenjem komentara, privremenom suspenzijom ili trajnim banom, u skladu s našim procesom žalbi u aplikaciji."
        ]
      },
      "contact": {
        "heading": "5. Legal & Support Contact",
        "paragraphs": [
          "Za upite o uslovima ili obavještenja, kontaktirajte support@kurotube.app ili pošaljite prijavu u aplikaciji putem Postavke -> Pomoć i pravila -> Pošalji povratne informacije."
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
          "KuroTube pohranjuje vaš profil računa (nadimak, avatar, spol, datum rođenja, biografiju, UID), postavke u svih 12 osnovnih kategorija i naprednih kartica, historiju gledanja, plejliste i offline preuzimanja lokalno na vašem uređaju koristeći IndexedDB i localStorage.",
          "Postavke vezane za uređaj (odabir SD kartice i vremenske oznake čišćenja lokalnog keša) ostaju strogo na ovom uređaju i nikada ne prepisuju druge uređaje."
        ]
      },
      "privacy-controls": {
        "heading": "2. Your Privacy & Safety Controls",
        "paragraphs": [
          "Vi kontrolišete vidljivost pretplata, videozapisa koji vam se sviđaju i plejlisti, anonimni režim pretraživanja, prozore za automatsko brisanje historije (7/30/90 dana), zaključavanje privatnog sefa PIN-om, pametne filtere za DM, liste blokiranih ključnih riječi i ograničenja protiv uznemiravanja.",
          "Obavještenja o sigurnosti računa ostaju omogućena po zadanim postavkama i mogu vas i dalje upozoriti tokom Ne uznemiravaj režima, tako da neovlaštene aktivnosti nikada nisu skrivene."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "Kompletnu JSON sigurnosnu kopiju ili OPML datoteku pretplata možete izvesti bilo kada u Postavke -> Napredno -> Podaci i pohrana, ili očistiti prostor keša aplikacije bez uticaja na offline videozapise.",
          "Pitanja o privatnosti i zaštiti podataka možete poslati na privacy@kurotube.app."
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
          "Bez govora mržnje, doxxinga, ciljanog uznemiravanja ili neželjenih eksplicitnih DM-ova. Kreatori mogu ograničiti komentare, mišljenja i privatne poruke na praćene račune ili blokirati nasilne korisnike."
        ]
      },
      "spoilers": {
        "heading": "2. Tag Anime & Manga Spoilers",
        "paragraphs": [
          "Uvijek uključite oznaku Spojler na komentarima, danmaku ili objavama zajednice koje sadrže nedavne preokrete u radnji epizoda, kako bi Spoiler Guard mogao zaštititi ostale fanove."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Prijavite kršenja direktno s bilo kojeg videozapisa, komentara ili chata, ili kontaktirajte safety@kurotube.app. Upozorenja o provođenju pravila i uklanjanja mogu se osporiti uredno unutar Studija za kreatore."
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
          "Korisnički profil",
          "Drawer Meni",
          "KuroTube"
        ]
      },
      {
        "title": "Choose Your Authentication Method",
        "description": "Tap Sign in with Google for automatic sync via Google Credential Manager, or tap Browse as Guest if you want to start watching videos immediately without credentials.",
        "keywords": [
          "Prijavi se s Googleom",
          "Menadžer akreditiva",
          "Režim gosta"
        ]
      },
      {
        "title": "Confirm Consent and Account Authorization",
        "description": "Follow the One-Tap Sign In authorization prompt. Once verification completes, your profile becomes active with access to history and playlists.",
        "keywords": [
          "Prijava jednim dodirom",
          "Račun Authorization",
          "Korisnički profil"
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
          "Tvoj kanal",
          "Identitet"
        ]
      },
      {
        "title": "Open the Identity Editing Form",
        "description": "Tap Edit Profile below your channel name card to open the profile editor.",
        "keywords": [
          "Uredi profil",
          "Form"
        ]
      },
      {
        "title": "Update Details and Upload a New Avatar",
        "description": "Enter a new Display Name and unique Channel Handle (@username format). Tap the camera icon on your profile picture to choose a new avatar from your device.",
        "keywords": [
          "Ime za prikaz",
          "Oznaka kanala",
          "Avatar"
        ]
      },
      {
        "title": "Save Your Changes",
        "description": "Review your bio text and selected photo, then tap Save Changes. Updates apply immediately across KuroTube.",
        "keywords": [
          "Sačuvaj promjene",
          "KuroTube Mreža"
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
          "Forgot Lozinka?",
          "Račun Recovery"
        ]
      },
      {
        "title": "Send a Reset Link Request",
        "description": "Enter your registered email address and tap Send Recovery Link.",
        "keywords": [
          "Registered Email",
          "Pošaljite Recovery Link"
        ]
      },
      {
        "title": "Verify Using the Security Link",
        "description": "Open your email app, locate the official message from KuroTeam Security, and click the verification link within its 15-minute validity window.",
        "keywords": [
          "KuroTeam Sigurnost",
          "Verifikacija Link",
          "15-Minuta Expiry"
        ]
      },
      {
        "title": "Create a Strong New Password",
        "description": "Choose a new password with at least 8 characters combining uppercase letters, numbers, and special symbols.",
        "keywords": [
          "Jako Lozinka",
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
          "Račun Switcher",
          "Primary Profile"
        ]
      },
      {
        "title": "Select an Account or Add a New One",
        "description": "Tap another saved channel profile from the list, or tap Add Account to link an additional account.",
        "keywords": [
          "Dodajte Račun",
          "Kanal List"
        ]
      },
      {
        "title": "Confirm Session Switch",
        "description": "KuroTube immediately loads the configuration, history, and permissions of the chosen channel.",
        "keywords": [
          "Session Switch",
          "Dozvole"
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
          "Email Verifikacija",
          "Inbox"
        ]
      },
      {
        "title": "Click Confirm or Enter the Code",
        "description": "Tap Verify Now inside the email or enter the 6-digit confirmation code in the app verification dialog.",
        "keywords": [
          "Confirmation Kod",
          "Verify Sada"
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
          "Oznaka kanala",
          "Kratko URL"
        ]
      },
      {
        "title": "Use System-Allowed Characters",
        "description": "Use 3 to 30 characters with lowercase letters, numbers, dots, underscores, or hyphens without spaces.",
        "keywords": [
          "Allowed Characters",
          "Unique Korisničko ime"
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
          "Kanal Banner",
          "Uredi profil"
        ]
      },
      {
        "title": "Select and Crop the Banner Image",
        "description": "Pick an image from your gallery, adjust the crop so the core artwork fits mobile viewports, and tap Save.",
        "keywords": [
          "Crop Banner",
          "Sigurno Area"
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
          "Kanal Biografija",
          "O Kanal"
        ]
      },
      {
        "title": "Add Official Links and Save",
        "description": "Write your channel summary and add up to 5 verified external links such as X, Discord, or your creator site.",
        "keywords": [
          "Social Links",
          "Release Raspored"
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
          "Verifikovano Bedž",
          "Verifikacija Status"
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
          "Režim gosta",
          "Local Historija"
        ]
      },
      {
        "title": "Unlock Full Features by Signing In",
        "description": "Sign in to subscribe to channels, post Danmaku, use KuroCoin, and sync playlists to the cloud.",
        "keywords": [
          "Službeni Račun",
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
          "Podaci Migration",
          "Guest Session"
        ]
      },
      {
        "title": "Approve Merging Local Data",
        "description": "When prompted, select Merge Local History to transfer Watch Later and device history to your account.",
        "keywords": [
          "Merge Historija",
          "Gledaj kasnije"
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
          "Jezik Postavke",
          "Display & Aplikacija"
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
          "Izbrišite Račun",
          "Danger Zone"
        ]
      },
      {
        "title": "Confirm Deletion Schedule",
        "description": "Tap Request Account Deletion and complete verification. The account enters a 14-day hold before permanent removal.",
        "keywords": [
          "14-Dan Grace Period",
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
          "Otkažite Račun Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tap Cancel Deletion",
        "description": "Open Settings > Account & Security and tap Cancel Account Deletion to restore full services.",
        "keywords": [
          "Račun Recovery",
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
          "Export Podaci",
          "Personal Archive"
        ]
      },
      {
        "title": "Choose Categories and Download File",
        "description": "Check the data categories to include and tap Create Archive. A download link is sent to your verified email.",
        "keywords": [
          "JSON",
          "CSV",
          "Preuzmi Archive"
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
          "Promijenite Email",
          "Primary Email"
        ]
      },
      {
        "title": "Verify Ownership of Old and New Emails",
        "description": "Confirm via the OTP sent to your old email, then click the activation link in your new inbox.",
        "keywords": [
          "Verify Novi Email",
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
          "Profile Privatnost"
        ]
      },
      {
        "title": "Toggle Presence Indicator On or Off",
        "description": "Switch Show Online Status on or off based on your privacy preference.",
        "keywords": [
          "Green Dot",
          "Privatnost"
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
          "Multi-Uređaj"
        ]
      },
      {
        "title": "Pull Down to Refresh Data",
        "description": "Pull down to refresh on Profile or Home to immediately load your latest watch progress.",
        "keywords": [
          "Pull na Refresh",
          "Gledajte Progress"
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
          "Promijenite Lozinka",
          "Račun Sigurnost"
        ]
      },
      {
        "title": "Enter Current and New Passwords",
        "description": "Enter your current password, type a new password of at least 8 characters and confirm it, then tap Save.",
        "keywords": [
          "Current Lozinka",
          "Novi Lozinka"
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
          "Pogled Kanal",
          "Profile Card"
        ]
      },
      {
        "title": "Adjust Layout and Visibility",
        "description": "Use privacy toggles to decide whether your subscriptions list and liked videos appear on public tabs.",
        "keywords": [
          "Javno Tabs",
          "Vidljivost"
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
          "SMS Kod",
          "Country Kod"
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
          "Račun Suspended",
          "Policy Violation"
        ]
      },
      {
        "title": "Submit an Appeal via Support Form",
        "description": "Tap Submit Appeal and clearly explain the context so moderators can review your account status.",
        "keywords": [
          "Submit Žalba",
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
          "Vrijeme Zone",
          "Local Vrijeme"
        ]
      },
      {
        "title": "Enable Automatic Device Detection",
        "description": "Choose Follow System Time Zone or manually select a zone such as Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Raspored"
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
          "Brand Račun",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers or Editors",
        "description": "Enter team member emails and assign them roles as Manager, Editor, or Analytics Viewer.",
        "keywords": [
          "Team Roles",
          "Kanal Editor"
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
          "Google Reprodukuj Services",
          "One-Tap"
        ]
      },
      {
        "title": "Use Alternative Email Sign-In",
        "description": "If issues persist on non-GMS devices, use Sign in with Email & Password on the login screen.",
        "keywords": [
          "Alternative Prijava",
          "Email Lozinka"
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
          "Podijeljeno Uređaj"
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
          "Player Kontrole",
          "Gear Icon",
          "Postavke"
        ]
      },
      {
        "title": "Select Video Quality Menu",
        "description": "In the pop-up menu, select Video Quality. You will see a list of available resolutions labeled with 60FPS.",
        "keywords": [
          "Kvalitet videa",
          "60FPS Rezolucija",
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
          "Kontrola Bar",
          "Anime Video"
        ]
      },
      {
        "title": "Tap the Picture-in-Picture Icon",
        "description": "Tap the PiP (dual-screen) button in the bottom player controls, or press your Android Home button/gesture while playback is active.",
        "keywords": [
          "PiP Icon",
          "Dual Ekran",
          "Početna Dugme"
        ]
      },
      {
        "title": "Move and Resize the Mini Window",
        "description": "Drag the floating window to any corner of your screen or resize it using a two-finger pinch-to-zoom gesture.",
        "keywords": [
          "Floating Window",
          "Pinch-na-zoom"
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
          "Theater Režim",
          "Video Kontrole"
        ]
      },
      {
        "title": "Switch to Cinematic Fullscreen Orientation",
        "description": "Tap the Fullscreen button or rotate your phone into landscape orientation if system Auto-Rotate is enabled.",
        "keywords": [
          "Cijeli ekran",
          "Automatski-Rotate",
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
          "Zatvoreno Captions",
          "Subtitles"
        ]
      },
      {
        "title": "Choose Available Language",
        "description": "Select your preferred language, such as Bahasa Indonesia or English, from the subtitle language list.",
        "keywords": [
          "Indonesian",
          "English",
          "Službeni Subtitles"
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
          "Originalno Seiyuu"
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
          "Postavke",
          "Podaci Saver"
        ]
      },
      {
        "title": "Enable Data Saver Mode",
        "description": "Turn on the Data Saver toggle. This automatically caps streaming resolution at 480p whenever a cellular network is detected.",
        "keywords": [
          "Podaci Saver",
          "480p Cap",
          "Cellular Mreža"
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
          "Local Pohrana",
          "Preuzmi Video"
        ]
      },
      {
        "title": "Tap the Download Button",
        "description": "In the action bar beneath the video title, tap Download (Offline). Choose your preferred download quality (Standard 480p or HD 720p).",
        "keywords": [
          "Preuzmi",
          "Offline Sačuvajte",
          "Kvalitet preuzimanja"
        ]
      },
      {
        "title": "Access Saved Videos in Offline Library",
        "description": "Once saved, videos can be played anytime from Offline Downloads in the Profile tab with zero mobile data required.",
        "keywords": [
          "Offline Preuzimanja",
          "Zero Podaci"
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
          "Reprodukcija Brzina",
          "Sporo Motion"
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
          "Ekran Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Right Side for Media Volume",
        "description": "Swipe up or down on the right half of the screen to raise or lower Android media volume smoothly.",
        "keywords": [
          "Media Jačina",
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
          "Binge Gledajte"
        ]
      },
      {
        "title": "Tap Skip When the Opening Theme Starts",
        "description": "A floating Skip Intro button appears for 8 seconds at the beginning of the opening sequence.",
        "keywords": [
          "Skip Dugme",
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
          "Repeat Reprodukcija"
        ]
      },
      {
        "title": "Turn On the Loop Toggle",
        "description": "Turn on Loop. The video will seamlessly restart from 0:00 as soon as it finishes.",
        "keywords": [
          "Anime Muzika",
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
          "Automatska reprodukcija",
          "Sljedeća epizoda"
        ]
      },
      {
        "title": "Toggle On or Off as Desired",
        "description": "Toggle it on for continuous playback, or turn it off if you want playback to stop after a single video.",
        "keywords": [
          "Automatska reprodukcija Switch",
          "Automatski Zaustavite"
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
          "Ekran Lock",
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
          "Background Reprodukuj",
          "Ekran Off"
        ]
      },
      {
        "title": "Control via Android Media Notification",
        "description": "When the app is minimized, pause or skip tracks directly from the Android media notification shade.",
        "keywords": [
          "Media Obavještenje",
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
          "Reprodukuj Queue",
          "Gore Sljedeći"
        ]
      },
      {
        "title": "Select Add to Queue",
        "description": "Pick Add to Queue to append to the end, or Play Next to place it immediately next in line.",
        "keywords": [
          "Reprodukuj Sljedeći",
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
          "Zoom na Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform a Two-Finger Pinch Out",
        "description": "Spread two fingers across the video to expand to the bezel edges, and pinch inward to revert to native 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Originalno Ratio"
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
          "Remote Kontrola",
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
          "Stats za Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Open Stats Overlay During Playback",
        "description": "Tap the three-dot menu on the player and select Show Stats for Nerds to monitor bitrate and network health.",
        "keywords": [
          "AV1 Codec",
          "Mreža Bitrate"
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
          "Ambient Režim",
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
          "Stable Jačina",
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
          "Automatski Pauzirajte"
        ]
      },
      {
        "title": "Choose Countdown Duration",
        "description": "Select 15 minutes, 30 minutes, 60 minutes, or End of Video. Playback pauses automatically when the timer expires.",
        "keywords": [
          "Countdown",
          "End od Video"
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
          "Početna Feed"
        ]
      },
      {
        "title": "Select Preview Activation Mode",
        "description": "Choose Always On, Wi-Fi Only to save mobile data, or Off.",
        "keywords": [
          "Wi-Fi Samo",
          "Sačuvajte Podaci"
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
          "Waiting Soba",
          "Uživo Chat"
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
          "Automatski-Translate",
          "AI Captions"
        ]
      },
      {
        "title": "Select Auto-Translate to Your Language",
        "description": "Tap Auto-Translate and choose your desired target language from the list.",
        "keywords": [
          "Target Jezik",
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
          "Kvalitet Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles for Each Network Type",
        "description": "Pick Higher Picture Quality for Wi-Fi and Data Saver for Mobile Networks.",
        "keywords": [
          "Mreža Profile",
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
          "Shorts Kartica",
          "Vertikalno Navigation"
        ]
      },
      {
        "title": "Swipe Vertically Between Clips",
        "description": "Swipe up to advance to the next clip or swipe down to return to the previous one.",
        "keywords": [
          "Vertikalno Swipe",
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
          "U trendu Sound"
        ]
      },
      {
        "title": "Select Use This Sound",
        "description": "On the sound details page, tap Use This Sound to open the Shorts camera preloaded with the track.",
        "keywords": [
          "Use Ovo Sound",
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
          "Green Ekran",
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
          "Narration Jačina"
        ]
      },
      {
        "title": "Balance Original Sound and Music Track Sliders",
        "description": "Set Original Sound to 85–100% and lower Music Track Volume to around 20–35%.",
        "keywords": [
          "Muzika Track",
          "Originalno Sound"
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
          "Automatski Attribution"
        ]
      },
      {
        "title": "Select Up to a 60-Second Segment",
        "description": "Drag the selector box to capture up to 60 seconds, then proceed to the editor.",
        "keywords": [
          "Trim Clip",
          "60 Sekunde"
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
          "Cover Kadar",
          "Shorts Thumbnail"
        ]
      },
      {
        "title": "Scrub to Your Ideal Frame and Confirm",
        "description": "Slide the scrubber to the clearest frame and tap Done.",
        "keywords": [
          "Kadar Picker",
          "Kanal Profile"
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
          "Pauzirajte Shorts",
          "Seek Bar"
        ]
      },
      {
        "title": "Tap Comments on the Right Action Column",
        "description": "Tap the comment bubble on the right side to open the comment sheet while playback continues.",
        "keywords": [
          "Shorts Komentari",
          "Komentar Sheet"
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
          "Sačuvajte Sound",
          "Muzika Collection"
        ]
      },
      {
        "title": "Tap Add to Favorites",
        "description": "Tap the Bookmark icon to store the track under the Saved tab in your sound picker.",
        "keywords": [
          "Bookmark Audio",
          "Sačuvano Kartica"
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
          "Automatski Zaustavite"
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
          "Shorts Analitika",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention and Loop Rate",
        "description": "Check the percentage of viewers finishing the Short and average loop replays.",
        "keywords": [
          "Publika Zadržavanje",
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
          "Ne Interested",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Select Not Interested or Do Not Recommend Channel",
        "description": "The player skips the clip and immediately tunes your Shorts taste profile.",
        "keywords": [
          "Do Ne Recommend",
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
          "Muted Režim"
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
          "Poll Naljepnica",
          "Gledalac Interaction"
        ]
      },
      {
        "title": "Fill in Your Question and Answer Choices",
        "description": "Enter a short prompt with 2 to 4 choices and position it inside the safe screen area.",
        "keywords": [
          "Brzo Poll",
          "Sigurno Area"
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
          "Podijelite Shorts",
          "Kopirajte Link"
        ]
      },
      {
        "title": "Pick a Target App or Copy the Short Link",
        "description": "Choose any installed social app or tap Copy Link.",
        "keywords": [
          "Kratko URL",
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
          "Automatski-Beat Sync",
          "AMV Shorts"
        ]
      },
      {
        "title": "Enable Auto Beat Sync",
        "description": "Pick your music track first, then toggle Sync to Beat so cuts snap cleanly to the rhythm.",
        "keywords": [
          "Pjesma Beat",
          "Automatski Transitions"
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
          "Javno Vidljivost"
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
          "1080p Rezolucija",
          "4K Rezolucija"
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
          "9:16 Vertikalno Format",
          "1080x1920",
          "60 Drugo Limit"
        ]
      },
      {
        "title": "Upload via Create Shorts Menu",
        "description": "Tap the Add (+) button on the main navigation bar, then select Create KuroShorts.",
        "keywords": [
          "Dodajte (+) Dugme",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include the #KuroShorts hashtag and anime category in the description so your video is recommended on viewers' Shorts feeds.",
        "keywords": [
          "#KuroShorts",
          "Feed kratkih videozapisa",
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
          "Prilagođeno Thumbnail",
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
          "Informative Naslov",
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
          "Muzika"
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
          "Autorska prava"
        ]
      },
      {
        "title": "Automated ContentID Scan",
        "description": "When a video is uploaded, KuroTube's ContentID scanner matches audio against our licensing database. If officially licensed music is detected, an automatic copyright claim is shared with the rights holder.",
        "keywords": [
          "ContentID",
          "Zahtjev za autorska prava",
          "Muzika License"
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
          "Objavite Raspored",
          "Vidljivost"
        ]
      },
      {
        "title": "Set Date, Time, and Time Zone",
        "description": "Choose the Schedule option, set the date and optimal release hour for your audience, then tap Save Schedule.",
        "keywords": [
          "Automatski Objavite",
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
          "Countdown Tema",
          "Gledajte Stranica"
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
          "Otpremi SRT",
          "ASS Subtitle",
          "VTT"
        ]
      },
      {
        "title": "Add Language and Upload Text File",
        "description": "Tap Add Language, select the target language, and upload the time-synced .srt or .vtt file.",
        "keywords": [
          "Multi-Jezik",
          "Vrijeme Sync"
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
          "Video Opis"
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
          "End Ekran",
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
          "Kanal Trailer",
          "Kanal Layout"
        ]
      },
      {
        "title": "Choose Trailer and Featured Video for Subscribers",
        "description": "Assign one video for non-subscribed visitors and one recent highlight video for returning subscribers.",
        "keywords": [
          "Novi Visitors",
          "Returning Pretplatnici"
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
          "Otpremi Drafts",
          "Sadržaj Status"
        ]
      },
      {
        "title": "Resume Editing or Delete Drafts",
        "description": "Tap the draft title to finish filling in the description, thumbnail, and publication schedule.",
        "keywords": [
          "Završeno Metadata",
          "Izbrišite Nacrt"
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
          "Uredite Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Update Metadata and Tap Save",
        "description": "Swap the thumbnail image or refine the title, then tap Save in the top-right corner. Changes apply without resetting view counts.",
        "keywords": [
          "Promijenite Thumbnail",
          "Sačuvaj promjene"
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
          "18+ Sadržaj"
        ]
      },
      {
        "title": "Select Mature Audience Only",
        "description": "Enable the option to restrict your video to viewers aged 18 and over when appropriate.",
        "keywords": [
          "Zajednica Compliance",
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
          "Kanal Analitika",
          "Gledajte Sati"
        ]
      },
      {
        "title": "Compare 7, 28, or 90-Day Ranges",
        "description": "Use the date-range picker in the top-right corner to evaluate how each upload drives subscriber spikes.",
        "keywords": [
          "Key Metrike",
          "Pretplatnik Rast"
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
          "Zadržavanje Graph",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks and Valleys on the Chart",
        "description": "Tap spike points to spot the most replayed scenes and improve sections where viewers commonly drop off.",
        "keywords": [
          "Peak Moments",
          "Sadržaj Review"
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
          "Publika Demographics",
          "Active Sati"
        ]
      },
      {
        "title": "Review the Viewer Active Times Heatmap",
        "description": "Look at the darkest purple bars on the \"When Your Viewers Are on KuroTube\" chart to pick optimal upload times.",
        "keywords": [
          "Heatmap",
          "Optimal Otpremi Raspored"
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
          "Sponsor Prijavi"
        ]
      },
      {
        "title": "Tap the Export Icon in the Top Right",
        "description": "Select CSV (.csv) format to download per-video metric breakdowns for your selected date range.",
        "keywords": [
          "Video Metrike",
          "Preuzmi Prijavi"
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
          "Prijenos uživoing",
          "Strim Key"
        ]
      },
      {
        "title": "Configure Title, Category, and RTMP Software",
        "description": "Copy the Server URL and Stream Key into OBS Studio or select your mobile camera to go live immediately.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS Uživo"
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
          "Ultra-Nizak Latency",
          "Uživo Kontrola Soba"
        ]
      },
      {
        "title": "Select the Ultra-Low Latency Option",
        "description": "Choose Ultra-Low Latency for snappy real-time chat interaction, or Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "Brzo Response",
          "Uživo Chat"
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
          "Post-Uživo"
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
          "ContentID Spor",
          "Zahtjev Žalba"
        ]
      },
      {
        "title": "Choose Dispute Reason and Attach License",
        "description": "Select \"I hold an official license\" or \"Original work\", attach your license proof code, and submit.",
        "keywords": [
          "License Proof",
          "Royalty-Besplatno"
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
          "Autorska prava Strike",
          "Active Strike"
        ]
      },
      {
        "title": "Complete Copyright School or Request Retraction",
        "description": "Strikes last 90 days or can be cleared sooner if the claimant retracts the notice or an appeal is upheld.",
        "keywords": [
          "90 Days",
          "Zahtjev Retraction"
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
          "Royalty-Besplatno"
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
          "Otpremi Defaults",
          "Opis Template"
        ]
      },
      {
        "title": "Save Default Description and Visibility",
        "description": "Fill in your description boilerplate, select your default category and language, then tap Save.",
        "keywords": [
          "Zadano Hashtags",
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
          "Kanal Početna"
        ]
      },
      {
        "title": "Add and Reorder Content Shelves",
        "description": "Tap Add Section, pick a category or playlist, then drag the handle to rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "Istaknuto Plejliste"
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
          "Javno",
          "Unlisted",
          "Privatno"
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
          "Floating Komentari",
          "Player Bar"
        ]
      },
      {
        "title": "Send Your Danmaku Comment",
        "description": "Type your message or reaction in the Danmaku input field below the video and tap Send. Your comment scrolls across at that exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Vrijeme Reaction",
          "Video Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density and Speed",
        "description": "Go to Settings > Danmaku Settings to configure text opacity, scroll speed, and maximum visible rows.",
        "keywords": [
          "Text Opacity",
          "Scroll Brzina",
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
          "KuroStudio za kreatore",
          "Zajednica Filters"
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
          "Komentar Meni"
        ]
      },
      {
        "title": "Select a Report Reason",
        "description": "Pick an infringement category: Spam or Scam, Hate Speech, Unmarked Spoiler, or Harassment.",
        "keywords": [
          "Prijavi Reason",
          "Spam",
          "Hate Speech"
        ]
      },
      {
        "title": "Submit Report to Moderators",
        "description": "Tap Submit Report. KuroTube moderators review and take action within 24 hours.",
        "keywords": [
          "Submit Prijavi",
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
          "Pin Komentar",
          "Top Komentar"
        ]
      },
      {
        "title": "Select Pin",
        "description": "Confirm pinning. Only one comment can be pinned per video at a time.",
        "keywords": [
          "Top Komentar",
          "Potvrdite"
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
          "Kreator Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Notification to the Viewer",
        "description": "The commenter receives a notification showing their comment was hearted by the creator.",
        "keywords": [
          "Heart Obavještenje",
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
          "Zajednica Kartica",
          "GIF Posts"
        ]
      },
      {
        "title": "Attach Images or GIFs and Publish",
        "description": "Write your update, attach up to 5 images or animated GIFs, and tap Post.",
        "keywords": [
          "Zajednica Images",
          "Kanal Updates"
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
          "Zajednica Poll",
          "Voting"
        ]
      },
      {
        "title": "Add 2 to 5 Options and Publish",
        "description": "Enter your question and up to 5 choices (with optional images), then tap Post.",
        "keywords": [
          "Image Poll",
          "Odgovor Choices"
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
          "Sporo Režim",
          "Uživo Chat"
        ]
      },
      {
        "title": "Select the Cooldown Interval in Seconds",
        "description": "Turn on Slow Mode and choose 5s, 15s, 30s, or 60s between messages.",
        "keywords": [
          "Poruka Interval",
          "Uživo Moderation"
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
          "Pretplatnici Samo",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn On Subscribers-Only Mode & Minimum Duration",
        "description": "Select Subscribers Only and set the minimum subscription age (such as 10 minutes or 1 day).",
        "keywords": [
          "Pretplata Requirement",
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
          "Moderator Bedž",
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
          "Zajednica Etiquette"
        ]
      },
      {
        "title": "Text Automatically Blurs Until Tapped",
        "description": "Your comment renders behind a tap-to-reveal overlay so viewers are not spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Tap na Reveal"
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
          "Gledalac Protection"
        ]
      },
      {
        "title": "Turn On Spoiler-Free Mode",
        "description": "Switch on Hide Spoiler Comments so risky remarks stay collapsed unless you choose to reveal them.",
        "keywords": [
          "Hide Spoilers",
          "Collapsed Komentari"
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
          "Komentar Timestamp",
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
          "Komentar Style",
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
          "Blokiraj User",
          "Hide User"
        ]
      },
      {
        "title": "Choose Hide User from Channel",
        "description": "Select Hide User from Channel. Their future comments stay invisible to other viewers on your videos.",
        "keywords": [
          "Kanal Hide",
          "Zajednica Sigurnost"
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
          "Tako Naljepnice",
          "Mascot Expressions"
        ]
      },
      {
        "title": "Pick a Tako Sticker and Send",
        "description": "Choose expressions such as Love, Excited, Thumbs-Up, or Surprised to drop them into chat.",
        "keywords": [
          "Tako Chibi",
          "Uživo Chat"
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
          "@oznaka"
        ]
      },
      {
        "title": "Select the Account from Autocomplete",
        "description": "Tap the matching account in the popup list to link the mention notification properly.",
        "keywords": [
          "Autocomplete",
          "Tag Obavještenje"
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
          "Display Režim"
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
          "Held za Review",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Delete, or Mark as Spam",
        "description": "Tap the checkmark to publish the comment or the trash icon to remove it permanently.",
        "keywords": [
          "Approve Komentar",
          "Izbrišite Spam"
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
          "Onemogućite Komentari",
          "Strict Moderation"
        ]
      },
      {
        "title": "Select Comment Visibility Policy",
        "description": "Choose Allow All, Hold Potentially Inappropriate Comments, Hold All, or Disable Comments.",
        "keywords": [
          "Hold Svi",
          "Video Postavke"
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
          "Sort Komentari",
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
          "Kreirajte Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Select Time Range, Add Title, and Share",
        "description": "Set a duration between 5 and 60 seconds, title your clip, and tap Share Clip.",
        "keywords": [
          "Clip Link",
          "60-Drugo Range"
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
          "Liked Videozapisi",
          "Sviđa mi se Dugme"
        ]
      },
      {
        "title": "Dislike Counts Remain Private",
        "description": "Dislike counts remain private for creator evaluation in Studio and are hidden publicly.",
        "keywords": [
          "Privatno Povratne informacije",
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
          "Odgovor Alerts",
          "Obavještenje Bell"
        ]
      },
      {
        "title": "Toggle Notification Categories",
        "description": "Toggle Replies to my comments, Mentions, and Community Posts as desired.",
        "keywords": [
          "Mentions",
          "Zajednica Posts"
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
          "Blokiraj URLs",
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
          "Komentar Review",
          "AI Filter"
        ]
      },
      {
        "title": "Submit a Text Appeal to Community Support",
        "description": "Use the Help Center contact form under Comments & Danmaku with a snippet of your message.",
        "keywords": [
          "Komentar Žalba",
          "Centar za pomoć"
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
          "Withdrawable Stanje"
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
          "Top Gore",
          "Buy Novčići"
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
          "Mobilni Banking",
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
          "Potvrdite Charge"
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
          "Instant Novčići"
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
          "Push Obavještenje"
        ]
      },
      {
        "title": "Approve Payment in the OVO App Within 60 Seconds",
        "description": "Open the incoming OVO push alert on your phone and tap Pay before the 60-second timer expires.",
        "keywords": [
          "Potvrdite OVO",
          "60 Sekunde"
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
          "Sigurnost PIN",
          "Stanje Update"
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
          "Animated Poklon",
          "Uživo Chat"
        ]
      },
      {
        "title": "Pick a Gift and Confirm Send",
        "description": "Select a gift tier in KuroCoin and tap Send. A special animation plays on screen for everyone watching.",
        "keywords": [
          "Pošaljite Poklon",
          "Kreator Podrška"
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
          "Highlight Poruka"
        ]
      },
      {
        "title": "Write Message, Choose Color Tier, and Send",
        "description": "Higher KuroCoin tiers keep your highlighted message pinned at the top of chat for longer.",
        "keywords": [
          "Color Tier",
          "Pin Poruka"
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
          "Join Dugme"
        ]
      },
      {
        "title": "Select VIP Tier and Confirm with KuroCoin",
        "description": "Review each Tier's perks and confirm monthly billing using your KuroCoin balance.",
        "keywords": [
          "VIP Tier",
          "Members-Samo Videozapisi"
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
          "4,000 Gledajte Sati"
        ]
      },
      {
        "title": "Apply for Review in Studio Earn Tab",
        "description": "Enable 2FA, maintain zero active policy strikes, and tap Apply Now in the Studio Monetization tab.",
        "keywords": [
          "Monetization Review",
          "Studio za kreatore"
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
          "Sigurnost Clearing"
        ]
      },
      {
        "title": "Wait for the 72-Hour Security Clearing Window",
        "description": "New creator earnings undergo anti-fraud verification for 1–3 business days before clearing into Withdrawable Balance.",
        "keywords": [
          "Royalty Verifikacija",
          "Spremno na Withdraw"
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
          "Bank Račun",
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
          "E-Novčanik Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verify Account Holder Phone Number",
        "description": "Ensure your e-wallet account is fully verified/upgraded so payout limits are not rejected.",
        "keywords": [
          "Verifikovano Novčanik",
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
          "Kreator KYC",
          "Funds Sigurnost"
        ]
      },
      {
        "title": "Upload a Clear Government-Issued ID",
        "description": "Capture your ID card or passport in bright lighting along with a quick selfie check. Reviews complete within 24 hours.",
        "keywords": [
          "ID Verifikacija",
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
          "Mjesečno Historija",
          "Income Filter"
        ]
      },
      {
        "title": "Tap Any Transaction Row to View Invoice",
        "description": "Tap any transaction row to open the Official Transaction Invoice modal with full order ID and status.",
        "keywords": [
          "Službeni Invoice",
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
          "Missing Stanje",
          "Na čekanju Order"
        ]
      },
      {
        "title": "Contact Support with Your Payment Receipt",
        "description": "If coins haven't arrived after 15 minutes, submit the order number and payment screenshot via Help Center.",
        "keywords": [
          "Payment Receipt",
          "Billing Podrška"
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
          "48 Sati"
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
          "Novčanik PIN",
          "Transaction Sigurnost"
        ]
      },
      {
        "title": "Set a Unique 6-Digit PIN",
        "description": "Choose a non-obvious 6-digit combination and avoid birthdates to keep your balance protected.",
        "keywords": [
          "6-Digit PIN",
          "Stanje Protection"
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
          "Revenue Podijelite",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Daily Revenue Estimates",
        "description": "Estimated royalties update every 24 hours and finalize cleanly at the end of each calendar month.",
        "keywords": [
          "Mjesečno Reconciliation",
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
          "Exclusive Naljepnice",
          "KuroShop"
        ]
      },
      {
        "title": "Redeem with KuroCoin and Download Pack",
        "description": "Choose your favorite sticker pack, confirm the KuroCoin purchase, and start using them permanently.",
        "keywords": [
          "Naljepnica Bundle",
          "Redeem Novčići"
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
          "Automatski-Renewal"
        ]
      },
      {
        "title": "Select Cancel Renewal",
        "description": "Tap the channel and choose Disable Auto-Renewal. Your VIP perks remain active through the end of the current billing cycle.",
        "keywords": [
          "Otkažite VIP",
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
          "Region Postavke"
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
          "Voucher Kod",
          "Događaj Bonus"
        ]
      },
      {
        "title": "Enter Official Promo Code and Claim",
        "description": "Enter the uppercase promo code accurately before the seasonal event window closes.",
        "keywords": [
          "KuroCon",
          "Zahtjev Bonus"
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
          "Novčić Scam"
        ]
      },
      {
        "title": "Report Scam Accounts to Security",
        "description": "Immediately report spam comments promoting coin generators and change your password if you opened any suspicious link.",
        "keywords": [
          "Phishing Prijavi",
          "Novčanik Sigurnost"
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
          "Kreirajte Plejlista",
          "Sačuvajte Video"
        ]
      },
      {
        "title": "Tap + New Playlist and Enter a Title",
        "description": "Enter a playlist name, pick a privacy level (Public, Unlisted, or Private), and tap Create.",
        "keywords": [
          "Novi Plejlista",
          "Plejlista Privatnost"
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
          "Plejlista Details"
        ]
      },
      {
        "title": "Drag Handles Beside Videos to Reorder",
        "description": "Press and drag the two-line handle beside any item to reorder, or select Set as Playlist Thumbnail from the three-dot menu.",
        "keywords": [
          "Drag i Drop",
          "Plejlista Thumbnail"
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
          "Collaborative Plejlista",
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
          "Gledaj kasnije",
          "Sačuvajte Queue"
        ]
      },
      {
        "title": "Clear Watched Videos",
        "description": "Open Watch Later and select Remove Watched Videos to keep your queue tidy.",
        "keywords": [
          "Uklonite Watched",
          "Gledajte Queue"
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
          "Nastavite Reprodukcija",
          "Posljednje Position"
        ]
      },
      {
        "title": "Tap the Video to Resume Automatically",
        "description": "Reopen the video from Home or History to pick up immediately from the saved timestamp.",
        "keywords": [
          "Progress Bar",
          "Nastavite"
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
          "Liked Videozapisi",
          "Library"
        ]
      },
      {
        "title": "Play All Sequentially or Shuffle",
        "description": "Tap Play All or Shuffle to play through your favorites continuously.",
        "keywords": [
          "Reprodukuj Svi",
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
          "Preuzmi Plejlista",
          "Putovanja"
        ]
      },
      {
        "title": "Tap Download in the Playlist Header",
        "description": "Tap the downward arrow icon at the top of the playlist and pick your preferred resolution.",
        "keywords": [
          "Offline Rezolucija",
          "Batch Preuzmi"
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
          "Wi-Fi Samo",
          "Preuzmi Postavke"
        ]
      },
      {
        "title": "Enable Download over Wi-Fi Only",
        "description": "Switch on Download over Wi-Fi Only so queues pause automatically on cellular data.",
        "keywords": [
          "Automatski Pauzirajte",
          "Sačuvajte Podaci"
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
          "Smart Preuzimanja",
          "Automatic"
        ]
      },
      {
        "title": "Set a Maximum Storage Cap",
        "description": "Set a storage cap (such as 2 GB or 5 GB) so your device storage never fills up unexpectedly.",
        "keywords": [
          "Pohrana Cap",
          "Uređaj Pohrana"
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
          "Preuzimanja"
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
          "Izbrišite Preuzmi",
          "Besplatno Pohrana"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Downloads",
        "description": "You can also tap Delete All Downloads in Download Settings to clear all saved files at once.",
        "keywords": [
          "Datoteka Size",
          "Izbrišite Svi"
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
          "Kvalitet preuzimanja",
          "480p vs 720p"
        ]
      },
      {
        "title": "Select Ask Each Time or Set a Default Quality",
        "description": "Choose 480p for compact files (~120 MB per episode) or 720p/1080p for crisp HD playback.",
        "keywords": [
          "Compact Size",
          "Ask Svaki Vrijeme"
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
          "Pretplate",
          "Obavještenje zvona"
        ]
      },
      {
        "title": "Pick All, Personalized, or None on the Bell Icon",
        "description": "Tap the bell icon beside each channel to customize instant upload notifications.",
        "keywords": [
          "Sva obavještenja",
          "Upravljaj kanalima"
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
          "Filter pretplata",
          "Dugi videozapisi"
        ]
      },
      {
        "title": "Tap a Filter Chip Above the Video Feed",
        "description": "Pick Today, Continue Watching, Unwatched, Live, or Posts.",
        "keywords": [
          "Nepogledano",
          "Čipovi filtera"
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
          "Ukloni historiju",
          "Jedna stavka"
        ]
      },
      {
        "title": "Tap Three Dots and Choose Remove from Watch History",
        "description": "The video is immediately removed from your history and excluded from future recommendations.",
        "keywords": [
          "Čiste preporuke",
          "Meni s tri tačke"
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
          "Pauza od gledanja",
          "Zdravlje očiju"
        ]
      },
      {
        "title": "Set the Break Reminder Frequency",
        "description": "Choose every 30, 60, or 90 minutes. Playback gently pauses to show a break reminder.",
        "keywords": [
          "Interval pauze",
          "Zdrav maraton"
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
          "Podsjetnik za spavanje",
          "Raspored spavanja"
        ]
      },
      {
        "title": "Set Start Time and Wait Until Video Finishes",
        "description": "Enter your sleep hours and enable Wait until video finishes before displaying the reminder.",
        "keywords": [
          "Sačekaj do kraja",
          "Sati spavanja"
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
          "Više plejlista",
          "Polja za potvrdu"
        ]
      },
      {
        "title": "Check All Target Playlists",
        "description": "Select the checkboxes beside every playlist you want, then close the modal.",
        "keywords": [
          "Odaberi plejliste",
          "Brzo čuvanje"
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
          "Pretraži historiju",
          "Filter datuma"
        ]
      },
      {
        "title": "Type Anime Title or Creator Keywords",
        "description": "The list filters dynamically to show matching past videos.",
        "keywords": [
          "Ključne riječi historije",
          "Pronađi video"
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
          "Podijeli plejlistu",
          "Javna"
        ]
      },
      {
        "title": "Tap Share in the Playlist Header",
        "description": "Tap the Share icon and copy the link or send directly to messaging apps.",
        "keywords": [
          "Kopiraj link",
          "Anime kustos"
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
          "Sačuvaj tuđu plejlistu",
          "Biblioteka"
        ]
      },
      {
        "title": "Tap Add (+) Save to Library",
        "description": "Tap Save Playlist so it remains accessible in your Library menu.",
        "keywords": [
          "Biblioteka",
          "Automatsko ažuriranje"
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
          "Zaglavljen red",
          "Preuzimanje 0%"
        ]
      },
      {
        "title": "Pause and Resume the Download Queue",
        "description": "Tap the stalled item in Downloads, select Pause then Resume, or remove and re-download.",
        "keywords": [
          "Pauziraj i nastavi",
          "Ponovo preuzmi"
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
          "Vrijeme gledanja",
          "Dnevna statistika"
        ]
      },
      {
        "title": "Review the Last 7 Days Chart",
        "description": "Check your daily average watch minutes and adjust break reminders from the same screen.",
        "keywords": [
          "Sedmični grafikon",
          "Kontrola vremena"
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
          "Režim rada u avionu",
          "Offline prečica"
        ]
      },
      {
        "title": "Tap Open Downloads",
        "description": "Pick any saved video to play immediately with HD quality and local subtitles.",
        "keywords": [
          "Reprodukuj offline",
          "Lokalni titlovi"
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
          "Postavke",
          "Sigurnost računa",
          "Verifikacija u 2 koraka"
        ]
      },
      {
        "title": "Link Your Authenticator App",
        "description": "Scan the secret QR code or enter the setup key into your authenticator app.",
        "keywords": [
          "Tajni QR kod",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verify Your First 6-Digit Code",
        "description": "Enter the 6-digit code displayed in your authenticator app to confirm account protection activation.",
        "keywords": [
          "6-cifreni OTP",
          "Potvrdi aktivaciju"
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
          "Historija gledanja",
          "Opcije"
        ]
      },
      {
        "title": "Pause or Clear History",
        "description": "Select Pause Watch History to watch without recording entries, or Clear All History to wipe your viewing log.",
        "keywords": [
          "Pauziraj historiju",
          "Obriši svu historiju"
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
          "Dozvole aplikacije",
          "Sistemske postavke"
        ]
      },
      {
        "title": "Manage Camera and Microphone Access",
        "description": "Camera and Microphone permissions are only needed when recording uploads in Creator Studio, taking a profile photo, or using Voice Search.",
        "keywords": [
          "Dozvola za kameru",
          "Dozvola za mikrofon",
          "Creator Studio"
        ]
      },
      {
        "title": "Manage Media and Storage Access",
        "description": "Storage access is used solely for saving offline downloads and exporting user-requested captures.",
        "keywords": [
          "Dozvola za pohranu",
          "Offline preuzimanja"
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
          "Aktivne sesije",
          "Nepoznat uređaj"
        ]
      },
      {
        "title": "Tap Sign Out on Any Unrecognized Device",
        "description": "Tap the Logout/Remove icon next to any suspicious device, then update your account password right away.",
        "keywords": [
          "Završi sesiju",
          "Promijeni lozinku"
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
          "Rezervni kodovi",
          "Izgubljen OTP"
        ]
      },
      {
        "title": "Enter One of Your Saved Backup Codes",
        "description": "Enter an unused backup code, then generate a fresh set inside Security Settings immediately.",
        "keywords": [
          "Kod za hitne slučajeve",
          "Generiši nove kodove"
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
          "Anonimni režim",
          "Privatno pregledavanje"
        ]
      },
      {
        "title": "Turn Off Incognito Mode When Done",
        "description": "The incognito hat icon stays visible in the top bar while active. Tap it anytime to end the private session.",
        "keywords": [
          "Bez traga u historiji",
          "Privatna sesija"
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
          "Privatnost pretplata",
          "Privatne plejliste"
        ]
      },
      {
        "title": "Enable Keep My Lists Private Toggles",
        "description": "Toggle on Keep all my subscriptions private, Keep liked videos private, and Keep saved playlists private.",
        "keywords": [
          "Prekidači privatnosti",
          "Sakrij liste"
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
          "Ograničeni režim",
          "Sigurno za porodicu"
        ]
      },
      {
        "title": "Turn On Restricted Mode and Lock with PIN",
        "description": "Turn on the Restricted Mode switch. You can also lock this setting on the device so it cannot be casually disabled.",
        "keywords": [
          "Filter sadržaja",
          "PIN zaključavanje"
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
          "Dozvola za mikrofon",
          "Glasovna pretraga"
        ]
      },
      {
        "title": "Review or Revoke Permission Anytime",
        "description": "If previously denied, tap Open App Settings in the prompt or go through Settings > Privacy.",
        "keywords": [
          "Opozovi dozvolu",
          "Android dozvola"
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
          "Birač fotografija",
          "Privatnost medija"
        ]
      },
      {
        "title": "Select an Image from Android System Picker",
        "description": "Only the chosen photo is shared with the app without granting access to your entire gallery.",
        "keywords": [
          "Najmanja privilegija",
          "Sigurnost galerije"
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
          "Sumnjiva prijava",
          "Osiguraj račun"
        ]
      },
      {
        "title": "Revoke All Sessions, Change Password, and Verify 2FA",
        "description": "Set a new password, end all active device sessions in Settings, and review your authenticator setup.",
        "keywords": [
          "Opozovi sesije",
          "Provjeri 2FA"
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
          "Lažno predstavljanje",
          "Lažni račun"
        ]
      },
      {
        "title": "Choose Impersonation and Include Original Channel URL",
        "description": "Include your official channel URL so moderators can verify ownership and act against the fake account.",
        "keywords": [
          "Provjeri vlasništvo",
          "Prijava lažnog predstavljanja"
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
          "Kršenje privatnosti"
        ]
      },
      {
        "title": "Submit Privacy Complaint via Help Center",
        "description": "Select Security & Privacy in the Contact Us form and specify which segments must be blurred or removed.",
        "keywords": [
          "Ukloni lične podatke",
          "Pritužba o privatnosti"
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
          "Autentičnost e-pošte",
          "Zvanična domena"
        ]
      },
      {
        "title": "Check In-App Security Center When Unsure",
        "description": "Avoid clicking suspicious links; open Settings directly inside the app to verify account status.",
        "keywords": [
          "Anti-phishing",
          "Status računa"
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
          "Dozvola za lokaciju",
          "Regionalni trendovi"
        ]
      },
      {
        "title": "Select Content Region Manually Without GPS",
        "description": "You can always select your content region manually in Settings without granting device GPS access.",
        "keywords": [
          "Ručna regija",
          "GPS nije potreban"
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
          "Lokalni podaci"
        ]
      },
      {
        "title": "Clear Local Browsing Data in Settings",
        "description": "Open Settings > Storage & Data and choose Clear Local Data to reset WebView/browser session storage.",
        "keywords": [
          "Obriši podatke",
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
          "Roditeljska kontrola",
          "Prilagođeno djeci"
        ]
      },
      {
        "title": "Disable Autoplay and Set Daily Screen Limits",
        "description": "Turn off Autoplay and set a Break Reminder every 30 minutes to manage daily screen time.",
        "keywords": [
          "Vrijeme pred ekranom",
          "Dnevno ograničenje"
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
          "Personalizacija oglasa",
          "Privatnost podataka"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Toggle the switch Off to receive only generic promotions with zero interest tracking.",
        "keywords": [
          "Onemogući praćenje",
          "Privatnost"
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
          "Vanjski link",
          "Dijalog upozorenja"
        ]
      },
      {
        "title": "Cancel If the Domain Looks Unfamiliar or Mimics Official Sites",
        "description": "Tap Return to KuroTube if the destination uses lookalike spelling or a suspicious domain extension.",
        "keywords": [
          "Spriječi zlonamjerni softver",
          "Lažni URL"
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
          "Sigurnosni dnevnik",
          "Revizija računa"
        ]
      },
      {
        "title": "Check Timestamp, Device Type, and Action",
        "description": "Verify that every logged security event matches your own actions.",
        "keywords": [
          "Sigurnosni događaji",
          "Historija prijava"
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
          "DMCA uklanjanje",
          "Autorska prava"
        ]
      },
      {
        "title": "Submit the Copyright Infringement Form",
        "description": "Use Report on the video > Infringes My Rights > Copyright Issue so our legal team can review it.",
        "keywords": [
          "Pravni tim",
          "Ponovno otpremanje"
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
          "Protiv otmice",
          "Aplikacija za autentifikaciju"
        ]
      },
      {
        "title": "Use a Separate Dedicated Email for Studio Management",
        "description": "Never list your primary sign-in email as your public business inquiry email on your channel page.",
        "keywords": [
          "Poslovna e-pošta",
          "Sigurnost kreatora"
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
          "Historija pretrage",
          "Ukloni ključnu riječ"
        ]
      },
      {
        "title": "Clear All Search History in Settings",
        "description": "Go to Settings > Privacy & Data and tap Clear Search History to wipe the entire log instantly.",
        "keywords": [
          "Obriši pretragu",
          "Zapis pretrage"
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
          "TLS enkripcija",
          "Heširanje lozinke"
        ]
      },
      {
        "title": "Keep Your App Version Up to Date",
        "description": "Keep KuroTube updated to receive the latest security certificate renewals and system patches.",
        "keywords": [
          "Sigurnosna zakrpa",
          "Najnovija verzija"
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
          "Android obavještenja",
          "Kanali obavještenja"
        ]
      },
      {
        "title": "Turn Off Unneeded Channels",
        "description": "Toggle channels such as Subscription Uploads, Comment Replies, or Security Alerts independently.",
        "keywords": [
          "Kategorije obavještenja",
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
          "Sigurnosna ranjivost"
        ]
      },
      {
        "title": "Submit Report Under Security & Privacy",
        "description": "Send full details via Help Center > Contact Us so our security team can investigate promptly.",
        "keywords": [
          "Sigurnosni tim",
          "Odgovorno otkrivanje"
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
          "Pretraži KuroTube",
          "Ključne riječi"
        ]
      },
      {
        "title": "Use Quotes for Exact Phrase Matching",
        "description": "Wrap phrases in double quotes (e.g., \"Opening 60FPS\") to find exact word sequences.",
        "keywords": [
          "Tačna fraza",
          "Operatori pretrage"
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
          "Glasovna pretraga",
          "Ikona mikrofona"
        ]
      },
      {
        "title": "Speak Your Keywords Clearly",
        "description": "Say the anime title or creator name aloud. Live transcription populates search results automatically.",
        "keywords": [
          "Glasovna transkripcija",
          "U realnom vremenu"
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
          "Filteri pretrage",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Choose upload date (This Week/This Month), type (Video/Channel/Playlist), and HD/60FPS badges.",
        "keywords": [
          "Datum otpremanja",
          "Kriteriji filtera"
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
          "Pretraga @handle-a",
          "Službeni kanal"
        ]
      },
      {
        "title": "Tap the Channel Card at the Top",
        "description": "The matching channel card with subscriber count and Subscribe button appears first.",
        "keywords": [
          "Kartica kanala",
          "Najbolji rezultat"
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
          "Kuriranje oznaka",
          "U trendu"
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
          "Tako maskota",
          "12 izraza"
        ]
      },
      {
        "title": "Cycle Expressions and Playful Sound Effects",
        "description": "Each tap cycles through animated reactions like Happy, Winking, Love, and Excited.",
        "keywords": [
          "Tako animacija",
          "Zvučni efekti maskote"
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
          "Animacija maskote",
          "Štedi bateriju"
        ]
      },
      {
        "title": "Toggle Mascot Animations",
        "description": "Switch Mascot Animations on or off anytime according to your visual preference.",
        "keywords": [
          "Prekidač animacije",
          "Preferencija prikaza"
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
          "Čipovi kategorija",
          "Početni feed"
        ]
      },
      {
        "title": "Tap Your Desired Category",
        "description": "The video feed updates right away; tap All to return to your blended Home feed.",
        "keywords": [
          "Filter početne",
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
          "Ne zanima me",
          "Početni feed"
        ]
      },
      {
        "title": "Choose Not Interested and Optional Reason",
        "description": "The video disappears immediately and you can provide feedback like Already watched or Not my interest.",
        "keywords": [
          "Razlog preporuke",
          "Prilagodi feed"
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
          "Ne preporučuj",
          "Utišaj kanal"
        ]
      },
      {
        "title": "Select Don’t Recommend Channel",
        "description": "Videos from that channel stop appearing in Home suggestions unless you search for them.",
        "keywords": [
          "Čist feed",
          "Preferencije"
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
          "Algoritam početne",
          "Signali interesa"
        ]
      },
      {
        "title": "Reset Recommendations by Clearing History",
        "description": "Open Settings > Privacy & Data and clear Watch & Search History to start fresh.",
        "keywords": [
          "Resetuj algoritam",
          "Osvježi feed"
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
          "OLED tamna tema",
          "AMOLED"
        ]
      },
      {
        "title": "Choose Dark, Light, or Follow System",
        "description": "Select Dark Mode for ultra-deep #00040C OLED contrast on compatible screens.",
        "keywords": [
          "Tamni režim",
          "Ugodan kontrast"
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
          "Pristupačnost"
        ]
      },
      {
        "title": "Swipe Left or Right to Navigate Interactive Controls",
        "description": "TalkBack announces video titles, durations, channel names, and player control functions.",
        "keywords": [
          "Čitač ekrana",
          "Glasovna navigacija"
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
          "Skala fonta",
          "Čitljivost"
        ]
      },
      {
        "title": "Scale Player Captions Independently",
        "description": "Inside the player, tap Gear > Subtitles > Font Size to resize captions separately.",
        "keywords": [
          "Veličina titlova",
          "Veliki tekst"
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
          "Muzički režim",
          "Obrade i remiksi"
        ]
      },
      {
        "title": "Enable Background Play or Loop",
        "description": "Queue music videos sequentially or turn on background audio to listen while using other apps.",
        "keywords": [
          "Anisong",
          "Muzička playlista"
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
          "Istaknuti videozapisi",
          "Anime u trendu"
        ]
      },
      {
        "title": "Explore Category Trends",
        "description": "Use category chips to check trending picks across Music, Gaming, and Anime MV.",
        "keywords": [
          "Ljestvice trendova",
          "Istraži"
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
          "Izgled za tablet",
          "Preklopni"
        ]
      },
      {
        "title": "Collapse or Expand the Sidebar to Fit",
        "description": "Tap the top-left menu icon to expand sidebar labels or compact them to icons.",
        "keywords": [
          "Kompaktna bočna traka",
          "Veliki ekran"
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
          "Regija sadržaja",
          "Japanski kreatori"
        ]
      },
      {
        "title": "Select Your Preferred Trending Region",
        "description": "Pick Indonesia, Japan, or Global so your Home feed reflects your chosen region.",
        "keywords": [
          "Indonezija",
          "Globalno"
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
          "Prijedlozi pretrage",
          "Automatsko dovršavanje"
        ]
      },
      {
        "title": "Tap a Suggestion or Use the Refine Arrow",
        "description": "Tap any suggestion to search right away, or tap the arrow icon to refine it further.",
        "keywords": [
          "Preciziraj upit",
          "Brza pretraga"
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
          "Pauziraj historiju pretrage",
          "Čista traka za pretragu"
        ]
      },
      {
        "title": "Enable Pause Search History",
        "description": "Turn on Pause Search History so future queries are not stored as suggestions.",
        "keywords": [
          "Privatnost pretrage",
          "Pauza"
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
          "Režim fokusa",
          "Bez ometanja"
        ]
      },
      {
        "title": "Toggle Off Danmaku Temporarily If Needed",
        "description": "Tap the Danmaku toggle to clear floating text during key emotional scenes.",
        "keywords": [
          "Sakrij Danmaku",
          "Filmski režim"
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
          "Verificirana oznaka",
          "Muzička oznaka"
        ]
      },
      {
        "title": "Check Resolution and Duration Badges on Thumbnails",
        "description": "The bottom-right thumbnail corner shows total duration, or red LIVE when streaming live.",
        "keywords": [
          "Oznaka UŽIVO",
          "Trajanje videa"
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
          "Dugi pritisak",
          "Kontekstni meni"
        ]
      },
      {
        "title": "Choose a Quick Action From the Menu",
        "description": "Pick Save to Watch Later, Add to Queue, Save to Playlist, or Share.",
        "keywords": [
          "Brze radnje",
          "Red"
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
          "Prijavi predviđanje",
          "Automatsko dovršavanje"
        ]
      },
      {
        "title": "Select Report Search Prediction",
        "description": "Pick a report reason and submit so our search quality team can review and filter it.",
        "keywords": [
          "Kvalitet pretrage",
          "Filtriraj prijedloge"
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
          "Stabilnost mreže",
          "Wi-Fi",
          "4G/5G signal"
        ]
      },
      {
        "title": "Temporarily Lower Video Resolution",
        "description": "Tap the Gear icon on the player and step down resolution from 1080p 60FPS to 720p or 480p to lighten data loading.",
        "keywords": [
          "Ikona zupčanika",
          "720p rezolucija",
          "480p rezolucija"
        ]
      },
      {
        "title": "Reload Player Session",
        "description": "Pull down on the screen to refresh the page, or close the player and reopen the video.",
        "keywords": [
          "Osvježi stranicu",
          "Ponovo učitaj"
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
          "Pojačaj",
          "Klizač medija",
          "Tihi režim"
        ]
      },
      {
        "title": "Check Bluetooth Audio Device Connection",
        "description": "If using wireless earbuds or speakers, make sure a low-latency codec (AAC/aptX) is enabled to minimize Bluetooth audio lag.",
        "keywords": [
          "Bluetooth slušalice",
          "Niska latencija",
          "AAC kodek"
        ]
      },
      {
        "title": "Resync the Video Player",
        "description": "Rewind 5 seconds by double-tapping the left side of the screen to re-align the audio and video decoders.",
        "keywords": [
          "Premotaj 5 sekundi",
          "Audio dekoder"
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
          "Postavke",
          "Keš aplikacije"
        ]
      },
      {
        "title": "Select Clear Cache Option",
        "description": "Scroll to Storage & Data and tap Clear App Cache. Temporary files and thumbnails are removed without deleting your offline downloads.",
        "keywords": [
          "Obriši keš",
          "Pohrana i podaci",
          "Privremene datoteke"
        ]
      },
      {
        "title": "Check for Latest Version Updates",
        "description": "Under About KuroTube, tap Check for Updates to verify you are running the latest bug fixes and 60FPS stability improvements.",
        "keywords": [
          "O KuroTubeu",
          "Provjeri ažuriranja",
          "Stabilnost 60FPS"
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
          "Crni ekran",
          "Resetovanje dekodera"
        ]
      },
      {
        "title": "Update Android System WebView and Restart App",
        "description": "Ensure Android System WebView is up to date, then swipe KuroTube closed from Recent Apps and relaunch.",
        "keywords": [
          "System WebView",
          "Ponovo pokreni aplikaciju"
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
          "Prisilno zatvaranje",
          "RAM uređaja"
        ]
      },
      {
        "title": "Clear App Cache in Android Settings",
        "description": "Go to Device Settings > Apps > KuroTube > Storage > Clear Cache (avoid Clear Data if you have offline downloads).",
        "keywords": [
          "Android brisanje keša",
          "Stabilnost"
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
          "Automatska rotacija",
          "Cijeli ekran"
        ]
      },
      {
        "title": "Tap the Fullscreen Frame Icon Manually",
        "description": "Tap the corner-brackets fullscreen icon in the bottom-right player corner to force landscape without relying on the gyroscope.",
        "keywords": [
          "Pejzažna orijentacija",
          "Senzor žiroskopa"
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
          "Fizička jačina",
          "Medijski strim"
        ]
      },
      {
        "title": "Check Do Not Disturb or Safe Volume Limits",
        "description": "If volume stops increasing past 70%, check for Android's Safe Headphone Volume Limit warning prompt.",
        "keywords": [
          "Ograničenje jačine",
          "Sinhronizacija"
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
          "Uvod aplikacije",
          "Prelazak na početnu"
        ]
      },
      {
        "title": "Keep Device Orientation Steady for the First 3 Seconds",
        "description": "Avoid rotating your device repeatedly during the opening animation so the native player does not reload the asset.",
        "keywords": [
          "Početna orijentacija",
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
          "Otpremanje zaglavljeno",
          "Baterija"
        ]
      },
      {
        "title": "Resume from Creator Studio Drafts",
        "description": "Re-select the same video file in Studio; uploads automatically resume from the last completed chunk when supported.",
        "keywords": [
          "Nastavi otpremanje",
          "Nacrti Studija"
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
          "Nedostajuće sličice",
          "Privatni DNS"
        ]
      },
      {
        "title": "Pull Down Home Screen to Reload",
        "description": "Pull to refresh or clear image cache under Settings > Storage & Data.",
        "keywords": [
          "Povuci da osvježiš",
          "Keš slika"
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
          "Štedi bateriju",
          "60FPS"
        ]
      },
      {
        "title": "Use OLED Dark Theme and Moderate Brightness",
        "description": "The #00040C dark theme turns off black OLED pixels and keeps your phone running cooler.",
        "keywords": [
          "OLED ekran",
          "Temperatura uređaja"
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
          "Pregrijavanje",
          "Termalno ograničavanje"
        ]
      },
      {
        "title": "Turn Off Ambient Mode and Step Down to 720p60",
        "description": "Give your phone a 5-minute cooldown or reduce GPU workload by disabling extra visual shaders.",
        "keywords": [
          "Smanji opterećenje GPU-a",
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
          "Režim igre"
        ]
      },
      {
        "title": "Switch Audio Codec in Android Settings If Needed",
        "description": "Use AAC or aptX Adaptive codecs where supported and reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC kodek",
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
          "Izrez kamere",
          "Od ivice do ivice"
        ]
      },
      {
        "title": "Check Android Fullscreen App Cutout Setting",
        "description": "Under Android Settings > Display > Camera Cutout / Fullscreen Apps, ensure KuroTube is set to Auto.",
        "keywords": [
          "Rupica",
          "Statusna traka"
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
          "Podijeljeni ekran",
          "Više prozora"
        ]
      },
      {
        "title": "Choose Split Screen and Pick a Second App",
        "description": "KuroTube's responsive UI automatically adapts to narrow container dimensions.",
        "keywords": [
          "Responzivni izgled",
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
          "Softverska tastatura",
          "Polje za komentar"
        ]
      },
      {
        "title": "Use Portrait Mode for Long Comments",
        "description": "Hold the phone vertically when composing longer replies for maximum reading space above the keyboard.",
        "keywords": [
          "Portretni režim",
          "Kucanje"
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
          "Greška plejera",
          "Ponovo učitaj"
        ]
      },
      {
        "title": "Check Your Android System Date & Time",
        "description": "An out-of-sync device clock can cause HTTPS streaming certificate checks to fail.",
        "keywords": [
          "Automatsko vrijeme",
          "HTTPS certifikat"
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
          "Odgođena obavještenja",
          "Neograničena baterija"
        ]
      },
      {
        "title": "Allow Background Data Usage",
        "description": "Verify system Data Saver is not blocking background network data for KuroTube.",
        "keywords": [
          "Podaci u pozadini",
          "Push obavještenje"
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
          "Najbliži CDN"
        ]
      },
      {
        "title": "Use Split Tunneling If VPN Is Required",
        "description": "Bypass KuroTube in your VPN app's Split Tunneling list so video streams run at full speed.",
        "keywords": [
          "Podijeljeno tuneliranje",
          "Puna brzina"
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
          "Vizuelna greška",
          "Stari GPU"
        ]
      },
      {
        "title": "Update Android System WebView from Play Store",
        "description": "Updating WebView installs the latest Chromium hardware acceleration fixes.",
        "keywords": [
          "Ažuriraj WebView",
          "Hardversko ubrzanje"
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
          "Prazan ekran",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Close App from Recent Apps and Relaunch",
        "description": "Closing and reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Novi renderer",
          "Nedavne aplikacije"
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
          "Minimalne specifikacije"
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
          "Prilog snimka ekrana",
          "Ograničenje od 5MB"
        ]
      },
      {
        "title": "Resize or Crop Images Larger Than 5 MB",
        "description": "Standard phone screenshots are typically 300 KB–2 MB; crop to the relevant area if oversized.",
        "keywords": [
          "Komprimuj sliku",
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
          "Dugme Nazad",
          "Navigacija gestama"
        ]
      },
      {
        "title": "Press Back to Return to the Previous Page",
        "description": "In-app HashRouter navigation history integrates seamlessly with Android's system Back handling.",
        "keywords": [
          "HashRouter",
          "Navigacija nazad"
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
          "Dijagnostičke informacije",
          "Verzija aplikacije"
        ]
      },
      {
        "title": "Submit Details in the Contact Us Form",
        "description": "Describe the steps leading up to the error, the exact error text shown, and attach a screenshot if available.",
        "keywords": [
          "Kontaktirajte nas",
          "Prijava buga"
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
          "Oštećeni IndexedDB",
          "Lokalno resetovanje"
        ]
      },
      {
        "title": "Run Cache & Local Session Cleanup in Settings",
        "description": "Go to Settings > Storage & Data, choose Reset Local Cache, and relaunch the app.",
        "keywords": [
          "Resetuj bazu podataka",
          "Ponovo pokreni"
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
          "početna",
          "navigacija",
          "početak",
          "zone"
        ]
      },
      {
        "title": "Use the \"?\" Keyboard Shortcut",
        "description": "Press the question mark (?) key at any time to view all player and navigation shortcuts.",
        "keywords": [
          "prečica",
          "tastatura",
          "prečice"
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
          "instaliraj",
          "aplikacija",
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
          "pretplate",
          "pretplati se",
          "feed"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Go to Settings -> Advanced -> Storage & Data to export or import OPML subscription lists.",
        "keywords": [
          "opml",
          "izvezi",
          "uvezi",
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
          "vrijeme gledanja",
          "statistika",
          "grafikon",
          "dobrobit"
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
          "spavanje",
          "pauza",
          "ograničenje za shorts",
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
          "obavještenja",
          "dnd",
          "sigurnost",
          "dozvole"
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
          "sažetak",
          "sažetak",
          "tihi sati"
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
          "protiv uznemiravanja",
          "komentari",
          "dm",
          "blokiraj"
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
          "ključne riječi",
          "spam",
          "lista blokiranih"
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
          "pristupačnost",
          "visok kontrast",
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
          "audio opis",
          "sdh",
          "znakovni jezik",
          "titlovi"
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
          "vodeni žig",
          "snimanje",
          "snimak ekrana",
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
          "bilješke",
          "vremenska oznaka",
          "kapsula"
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
          "učenje",
          "učenje",
          "dvostruki titlovi",
          "vokabular"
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
          "serije",
          "krug",
          "zajednica"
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
        "Do 30 virtualnih novčića/dan limita zarade",
        "2 Danmaku boje (bijela, nebesko plava)",
        "Ograničenje komentara od 150 znakova"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "Limit od 50 virtualnih novčića/dan zarade",
        "3 Danmaku boje + komentari od 300 znakova",
        "Otključava okvire avatara u KuroShopu"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "Limit od 80 virtualnih novčića/dan zarade",
        "4 Danmaku boje + Neon Glow stil",
        "Ograničenje komentara od 500 znakova"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "Limit od 120 virtualnih novčića/dan zarade",
        "5 Danmaku boja + Pixel Retro stil",
        "Komentari od 800 znakova i dodatna odjeća za maskotu"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "Limit od 175 virtualnih novčića/dan zarade",
        "6 Danmaku boja + Sakura Gradient stil",
        "Komentari od 1.200 znakova + aura prestižne značke"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "Limit od 250 virtualnih novčića/dan zarade",
        "Svih 7 Danmaku boja + Gold Aurora stil",
        "Komentari od 1.600 znakova + otključani svi nivoi KuroShopa"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Maksimalni limit od 400 virtualnih novčića/dan zarade",
        "Značka krune vladara nivoa 6 i komentari od 2.000 znakova",
        "Pravo na ekskluzivnu odjeću maskote Crown Aurora"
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
        "Ahoj!",
        "Jedri!",
        "Da!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Guc!",
        "Matcha!",
        "Mljac!"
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
        "Sinhronizacija!",
        "Ping!",
        "Pojačaj!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Udobno!",
        "Ušuškano!",
        "Toplo!"
      ]
    },
    "taiko": {
      "name": "Matsuri Taiko",
      "chips": [
        "Don!",
        "Matsuri!",
        "Hajp!"
      ]
    },
    "cosmos": {
      "name": "Astro Tako",
      "chips": [
        "Orbita!",
        "Nova!",
        "Warp!"
      ]
    },
    "atelier": {
      "name": "Pixel Atelier",
      "chips": [
        "Skica!",
        "Muza!",
        "Crtaj!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Brzo!",
        "Jurnjava!",
        "Fokus!"
      ]
    },
    "lofi": {
      "name": "Rainy Lo-Fi",
      "chips": [
        "Chill!",
        "Raspoloženje!",
        "Bit!"
      ]
    },
    "reef": {
      "name": "Abyssal Reef",
      "chips": [
        "Prskanje!",
        "Zaroni!",
        "Biser!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Expressive Set",
      "editionWords": [
        "Radost",
        "Namig",
        "Ćao!"
      ],
      "desc": "Unlocks animated comment chips for the"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Guc",
        "Opusti se",
        "Bilješka"
      ],
      "desc": "Everyday viewer reactions inspired by"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Talas",
        "Slatkica"
      ],
      "desc": "Cute three-badge collector sticker sheet in"
    },
    "party": {
      "name": "Watch Party",
      "editionWords": [
        "Kokice",
        "Gledaj",
        "Pridruži se!"
      ],
      "desc": "Premiere & watch-together cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "Uživo!",
        "Chat",
        "Eho"
      ],
      "desc": "Crisp live-chat style reaction stamps for"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Pečat",
        "Žig",
        "Tinta"
      ],
      "desc": "Stylized creator approval badges crafted for"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Navijaj!",
        "Talas",
        "Podigni"
      ],
      "desc": "High-energy fandom support stickers from"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Ispusti!",
        "Bljesak",
        "Bis"
      ],
      "desc": "Collector encore edition comment stickers for"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Kruna",
        "Folija",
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
    Anime: "Sezonski anime",
    Gaming: "Gaming i esport",
    Music: "Muzika i J-Pop",
    VTuber: "Virtuelni YouTuber",
    Tech: "Tehnologija i programiranje",
    Art: "Ilustracija i dizajn",
    Cosplay: "Cosplay i događaji",
    Tutorial: "Savjeti i tutorijali",
  },
  channelVideoFilters: {
    latest: "Najnovije",
    popular: "Popularno",
    oldest: "Najstarije",
    public: "Javno",
    private: "Privatno",
  },
  badgeRarityLabels: {
    common: "Uobičajeno",
    rare: "Rijetko",
    epic: "Epsko",
    legendary: "Legendarno",
    limited: "Ograničeno",
  },
  profileMascotAvatars: {
    cheerful: "Veseli Tako",
    gamer: "Gamer Tako",
    music: "Muzički Tako",
    artist: "Umjetnički Tako",
    idol: "Idol Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "Općenito",
    playback: "Plejer i Danmaku",
    accessibility: "Titlovi i interfejs",
    bug: "Greška i pad aplikacije",
    feature: "Prijedlog funkcije",
    safety: "Sigurnost i privatnost",
  },
  postComposer: {
    vibes: {
      update: "Novost",
      sakuga: "Sakuga",
      music: "Muzika",
      discussion: "Diskusija",
      bts: "Iza kulisa",
    },
    templates: {
      release: {
        label: "Najava izlaska",
        text: "Najnovija epizoda je upravo izašla! Koja scena vas je najviše oduševila? #newrelease #anime",
      },
      tanya: {
        label: "Pitajte fanove",
        text: "Za koga glasate za najbolji trenutak ili lik ove sedmice? Podijelite mišljenje u komentarima! #anime",
      },
      sakuga: {
        label: "Sakuga u fokusu",
        text: "Animacija kadar po kadar naše omiljene vrhunske scene. Detalji pokreta su nevjerovatni! #sakuga",
      },
      bts: {
        label: "Iza kulisa",
        text: "Kratak pogled na produkcijski proces ove sedmice prije završnog rendera! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Potvrđeno",
      estimated: "Procijenjeno",
      unsupported: "Nije podržano",
    },
    severity: {
      critical: "Kritično (blokira objavu)",
      warning: "Upozorenje (može se odbaciti)",
      informational: "Informativno",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube horizontalni filmski uvod",
    clip_synth_session: "Sesija sintisajzera i studijskog zvuka uživo",
    clip_elephants_reel: "Mecha animacija i 3D render",
    clip_sakura_concert: "Istaknuti trenutak noćnog festivala Kuro Matsuri",
    clip_glacier_expedition: "Dokumentarac o okeanu i arktičkom polu",
    clip_vertical_short: "KuroTube vertikalni Shorts isječak",
    clip_moon_tycho: "HD timelapse lunarnog kratera Tycho",
    clip_fractal_cube: "Simulacija fraktalne kocke od 60FPS",
    clip_ocean_splash: "Usporeni snimak okeanskih talasa od 120FPS",
    clip_short_cosplay: "KuroTube najava kostima lika",
    clip_bbb_nest: "Klasična jutarnja animirana scena",
    clip_kangaroo_wild: "Isječak o australijskoj divljini i prirodi",
  },
  studioPostingPicks: {
    pick_1: "Festival Kuro Matsuri",
    pick_2: "Studijski animirani isječak",
    pick_3: "Sakura Shorts u fokusu",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "Bez pozadine",
      stage_sakura: "Festivalska pozornica",
      stage_glacier: "Nordijski glečer",
      stage_aurora: "Polarna svjetlost",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Beskonačno učitavanje",
    playback_stuttering: "Zastajkivanje reprodukcije",
    page_hijacking: "Preuzimanje stranice",
    progress_not_working: "Traka napretka ne radi",
    black_screen: "Crni ekran",
    av_out_of_sync: "Zvuk i video nisu sinhronizovani",
    danmu_not_displayed: "Danmu se ne prikazuje",
    poor_quality: "Loš kvalitet videa",
  },
  reportReasons: {
    spam: "Spam ili obmanjujući sadržaj",
    copyright: "Kršenje autorskih prava / ponovno otpremanje",
    harassment: "Govor mržnje ili uznemiravanje",
    inappropriate: "Sadržaj za odrasle / eksplicitno nasilje",
    other: "Ostalo",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Smiješno",
    amazed: "Zadivljeno",
    moved: "Dirnuto",
    love: "Ljubav",
    awesome: "Odlično",
  },
  channelTabs: {
    home: "Početna",
    video: "Videozapisi",
    short: "Shorts",
    live: "Uživo",
    playlist: "Plejliste",
    posts: "Objave",
  },
  downloadFilterTabs: {
    all: "Sve",
    anime: "Anime",
    original: "Originali",
    mv: "MV i muzika",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Titl",
      "60FPS": "60FPS",
      Download: "Preuzimanje",
      PiP: "PiP",
      Account: "Nalog",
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
    recommended: "Preporučeno",
    popular: "Popularno",
    latest: "Najnovije",
    following: "Prati",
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
    all: "Sve",
    comments: "Komentari",
    mentions: "Spominjanja",
    subscriptions: "Prati",
  },
  rewardsTabs: {
    overview: "Prijava",
    missions: "Misije",
    badges: "Bedževi",
  },
  seriesWatchlistLabels: {
    watching: "Gledam",
    plan_to_watch: "Planiram gledati",
    completed: "Završeno",
    dropped: "Odustao/la",
  },
  settingsRootSections: {
    account: "Nalog i blagostanje",
    alerts: "Obavještenja i poruke",
    preferences: "Postavke i reprodukcija",
    support: "Podrška i pravila",
  },
  shopPage: {
    categories: {
      all: "Sve",
      mascot_outfit: "Odjeća",
      avatar_frame: "Okviri",
      profile_theme: "Teme",
      danmaku_style: "Danmaku",
      sticker_pack: "Naljepnice",
      consumable: "Pomoćni artikli",
    },
    sortOptions: {
      featured: "Istaknuto",
      price_asc: "Niža cijena",
      price_desc: "Viša cijena",
      rarity: "Najveća rijetkost",
    },
    mascotExpressions: {
      happy: "Sretan",
      excited: "Uzbuđen",
      angry: "Ljut",
      sad: "Tužan",
      love: "Ljubav",
      winking: "Namig",
      surprised: "Šokiran",
      scared: "Uplašen",
      sleeping: "Pospan",
      "thumbs-up": "Nice",
      costume: "Zadano",
    },
    frameBackdrops: {
      void: "Tamna",
      ocean: "Okean",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Zastajkivanje / učitavanje videa",
    audioSync: "Zvuk nije sinhronizovan",
    blurry: "Zamućen kvalitet videa",
    subtitles: "Neusklađeni titlovi",
    buttons: "Dugmad ne reaguju",
    layout: "Problem s rasporedom ekrana",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Otpremljeno: Big Buck Bunny 4K 60fps — Blender animirani film otvorenog koda.",
      timeAgo: "Prije 16 sati",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Otpremljeno: Test brzog pokreta 240 FPS i izvorni 120 FPS benchmark.",
      timeAgo: "Prije 5 sati",
    },
    n3: {
      author: "For You",
      title: "Za tebe",
      message: "Timelapse polarne svjetlosti — zeleno nebo sjevernog svjetla 1080p",
      timeAgo: "Prije 35 min",
    },
    n4: {
      author: "For You",
      title: "Za tebe",
      message: "Hyperbubble — Sintisajzer za Božić [Službeni MV HD]",
      timeAgo: "Prije 7 sati",
    },
    n5: {
      author: "Dobili ste 6 lajkova",
      title: "Dobili ste 6 lajkova",
      message: "\"Detalji animacije od 60 FPS su super oštri!\" na Big Buck Bunny 4K",
      timeAgo: "Prije 2 sata",
    },
    n6: {
      author: "KuroTube sistem",
      title: "Ažuriranje KuroTube v1.1.7",
      message: "Katalog videa 4K i 240 FPS te podrška za više prozora su sada aktivni!",
      timeAgo: "Prije 4 sata",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Odgovorila na vaš komentar: \"Potpuno se slažem, proljetna šumska scena je zadivljujuća!\"",
      timeAgo: "Prije 1 dan",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Spomenuo vas je u komentaru: \"@takokuro pogledaj ovaj 240 FPS demo\"",
      timeAgo: "Prije 2 dana",
    },
    welcome: {
      senderName: "KuroTube sistem",
      title: "Dobrodošli na KuroTube!",
      message: "Vaš kreator nalog je spreman. Istražite funkcije profila, analitiku i otpremite svoje najbolje radove.",
    },
  },
  simulatedNotifications: {
    justNow: "Upravo sada",
    uploadSintel: "Otpremljeno: Sintel 1080p recenzija otvorenog Blender filma!",
    mentionFractal: "Spomenuo vas je u komentaru: \"@takokuro pogledaj ovaj novi 4K 50fps fraktal!\"",
    premiereWildlife: "Počela premijera 4K 60FPS: Dokumentarac o divljini svijeta",
    likedSynth: "Svidio mu se vaš komentar: \"Hyperbubble analogni sintisajzer zvuči nevjerovatno\"",
  },
  relativeTime: {
    justNow: "Upravo sada",
    yesterday: "Jučer",
    lastWeek: "Prošle sedmice",
    lastMonth: "Prošlog mjeseca",
    today: "Danas",
    secondsAgo: "Prije {count}s",
    minutesAgo: "Prije {count} min",
    hoursAgo: "Prije {count} sati",
    daysAgo: "Prije {count} dana",
    weeksAgo: "Prije {count} sedmica",
    monthsAgo: "Prije {count} mjeseci",
    yearsAgo: "Prije {count} godina",
  },
  notificationDigest: {
    forYou: "Za tebe",
    receivedLikes: "Dobili ste {count} lajkova",
    dailyDigest: "Dnevni sažetak",
    weeklyDigest: "Sedmični sažetak",
    digestSummary: "Sažetak obavještenja",
    digestSuffix: "Sažetak",
    digestCount: "{cadence} sažetak: {count} novosti",
    updatesFromChannels: "{count} novosti iz {channels} kanala ({cadence}).",
    noNewUpdates: "Nema novih obavještenja za {cadence} sažetak ({period}).",
    uploadedPrefix: "Otpremljeno: ",
    mentionedPrefix: "Spomenuo vas je u komentaru: ",
    repliedPrefix: "Odgovorio na vaš komentar: ",
    likedPrefix: "Svidio mu se vaš komentar: ",
    premierePrefix: "Počela premijera 4K 60FPS: ",
    summaryUpdates: "Imate {count} novosti u ovom sažetku.",
  },
  eqPresets: {
    flat: "Ravno",
    anime_ost: "Anime OST",
    anime_vocals: "Anime vokali",
    voice: "Pojačanje glasa",
    bass_boost: "Pojačanje basa",
    concert: "Koncert",
    night: "Noćni režim",
  },
  shortcutActions: {
    play_pause: "Reprodukcija / Pauza",
    seek_back: "Premotaj unazad",
    seek_forward: "Premotaj unaprijed",
    mute: "Isključi zvuk",
    fullscreen: "Cijeli ekran",
    theater: "Režim kina",
    captions: "Titlovi",
    danmaku: "Uključi/isključi Danmaku",
    pip: "Slika u slici",
    volume_up: "Pojačaj zvuk",
    volume_down: "Smanji zvuk",
    help: "Prečice na tastaturi",
  },
  helpCategories: {
    All: "Sve",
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
    adminBio: "Zvanični administrator platforme KuroTube. Nadzire sigurnost i stabilnost zajednice.",
    creatorBio: "Zvanični Kreator kanal KuroTube. Objavljujemo kvalitetan sadržaj svake subote!",
    modBio: "Moderator zajednice KuroTube.",
    viewerBio: "Strastveni anime fan i vjerni gledalac KuroTube-a.",
  },
  demoSeed: {
    deletingProgress: "Uklanjanje demo dokumenata u {collection}...",
    deletingMediaProgress: "Čišćenje medijskih datoteka u Storage /demo/...",
    deletingDone: "Gotovo! Uklonjeno je {deletedDocs} dokumenata i {deletedFiles} /demo/ datoteka.",
    chapterIntro: "Otvaranje i uvod",
    chapterMain: "Glavna scena",
    chapterOutro: "Sažetak i završetak",
    danmakuSmooth: "Izvorni {quality} • {fps} FPS stream je izuzetno glatak!",
    danmakuSync: "Zvuk i slika su savršeno sinhronizovani!",
    pinnedComment: "Zvanični otvoreno licencirani {quality} ({fps} FPS) stream — odmah se glatko reprodukuje!",
    demoGenerationAborted: "Generisanje demo podataka je otkazano.",
    preparingUsers: "Pripremanje demo gledaoca {index}/{total}: {name}",
    preparingChannels: "Pripremanje demo kanala {index}/{total}: {name}",
    preparingVideos: "Pripremanje videa {index}/{total}: {title}...",
    preparingShorts: "Pripremanje Shortsa {index}/{total}: {title}...",
    preparingBanners: "Pripremanje istaknutih banera i demo plejliste...",
    fillDone: "Gotovo! {videos} 16:9 videozapisa otvorenog koda i {shorts} Shortsa je spremno za gledanje.",
    playlistTitle: "Kolekcija videozapisa bez autorskih prava: 4K 60fps, 240fps i animacija",
    playlistDesc: "Odabrana plejlista Blender 4K filmova otvorenog koda, 240 FPS benchmarka pokreta, CC-BY MV-a i istraživanja prirode.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — CC-BY otvoreni film",
      b1Subtitle: "Gledajte 3D animaciju Blender Foundation u Ultra HD 4K 60 FPS ili štedljivom 360p.",
      b2Title: "Muzička zona: Hyperbubble sintisajzer MV i CC-BY izvedbe",
      b2Subtitle: "Uživajte u zvaničnim Creative Commons videozapisima analognih sintisajzera s kristalno čistim zvukom.",
      b3Title: "Laboratorija pokreta 240 FPS i 4K svjetski pejzaži",
      b3Subtitle: "Testirajte plejer izvornim 240 FPS streamovima, 4K 50 FPS fraktalima i Full HD polarnom svjetlošću.",
    },
  },
  demoVtt: {
    welcome: "Dobrodošli na KuroTube: {title}",
    opening: "Uvodna sekvenca s oštrim vizuelnim kadriranjem i uravnoteženim zvukom.",
    mainScene: "Predstavljanje glavne scene tačno sinhronizovane s reprodukcijom.",
    motionClarity: "Primijetite jasnoću pokreta, gradaciju boja i glatke prelaze scena.",
    adaptivePlayback: "Prilagodljiva reprodukcija drži titlove tačno poravnate sa svakim vremenskim oznakama.",
    switchTracks: "Prebacujte se između demo traka ili AI prijevoda bilo kada iz menija titlova.",
    closing: "Približavamo se završnom segmentu i istaknutim trenucima.",
    thanks: "Hvala što ste gledali {title} na KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "Ekspedicija cyberpunk istraživača okeana kroz potopljene ruševine tornjeva kako bi povratio izgubljene fragmente svjetskog sjećanja.",
    serSakuraSynopsis: "Muzička anime serija o producentskom duu elektronskih sintisajzera koji spajaju tradicionalne melodije s modernim ritmovima.",
    ssnAzure1Synopsis: "Početak spuštanja u prvu bezdanu zonu.",
    ssnAzure2Synopsis: "Sukob u jezgru tornja na dubini od 8.000 metara.",
    epAz101Title: "Kapija plavog okeana",
    epAz101Synopsis: "Kuro otpečaćuje prvi okeanski toranj i otkriva tajanstveni vokalni signal.",
    epAz102Title: "Odjeci u staklenom hodniku",
    epAz102Synopsis: "Prvi susret sa čuvarom podvodnog hodnika.",
    epAz201Title: "Buđenje neonskog reaktora",
    epAz201Synopsis: "Ulazak u drugu sezonu s novim navigacijskim sistemom i dvostrukim izazovima.",
    epSk101Title: "Prva nota u Shibuyi",
    epSk101Synopsis: "Debitantski nastup na krovu u sumrak.",
    relAzEp3Title: "Simfonija duboke struje",
    relSkEp2Title: "Proljetna noćna rezonanca",
    relAzEp4Title: "Svjetlost na kraju rova",
    reqJaNote: "Potrebni su potpuni japanski titlovi s tajmingom uvodnog dijaloga.",
    reqIdNote: "Sinhronizacija na indonežanski za naraciju o historiji epizode 2.",
    ievDecisionTitle: "Raskršće Azure tornja",
    ievDecisionPrompt: "Odaberite rutu ronjenja za sljedeću scenu:",
    ievChoiceCorridor: "Uđi u stakleni hodnik (0:14)",
    ievChoiceReactor: "Zaroni u neonski reaktor (0:02)",
    ievQuizTitle: "Kviz o okeanskoj historiji",
    ievQuizPrompt: "Koji je glavni izvor energije unutar Deep Azure tornja?",
    ievQuizExplanation: "Plavo rezonantno jezgro održava stabilnost pritiska u dubokom moru.",
    ievQuizChoiceA: "Plavo rezonantno jezgro",
    ievQuizChoiceB: "Crveni vulkanski kristal",
    ievQuizChoiceC: "Južna turbina na oblak",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Iza kulisa epizode 02 \"Starlight Journey\": bojenje neba u zalasku i neonsko osvjetljenje sada su ušli u završno komponovanje. Hvala vam svima na strpljenju!",
      createdAt: "2h ago",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Gradijenti osvjetljenja izgledaju tako živo! Jedva čekam izlazak.",
          time: "1h ago",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Hoće li biti i analiza iza kulisa od tima za komponovanje?",
          time: "42m ago",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Pomozite nam da odaberemo specijal na kraju mjeseca na KuroTube! Pobjednička opcija će odmah ući u produkciju sa studijskim timom sljedeće sedmice.",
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
          text: "Glasao sam za akustični Remix MV! Original mi je stalno na repeat-u.",
          time: "18h ago",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Arhiva pozadinske muzike i uvodne teme za \"Neo Tokyo Dream\" sada je dostupna u master kvalitetu zvuka direktno unutar plejlisti kanala.",
      createdAt: "4d ago",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Mastering basa i ambijentalni padovi zvuče kristalno čisto na slušalicama.",
          time: "3d ago",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Zajedno smo prešli 1.000 pratilaca! Svaki komentar, povratna informacija i podrška jačaju našu posvećenost kvalitetu nezavisne animacije.",
      createdAt: "1w ago",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Čestitke na prekretnici! Nastavite stvarati za animacijsku zajednicu.",
          time: "5d ago",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Pripremamo novu podršku za titlove na više jezika za arhivu naših klasičnih epizoda. Napišite ispod sve zahtjeve za jezike ili ispravke rječnika koje želite da dodamo.",
      createdAt: "2w ago",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dvoredni indonežanski i japanski titlovi bi bili super korisni za učenje!",
          time: "1w ago",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Nedjelja", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Ned", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Januar",
      "Februar",
      "Mart",
      "April",
      "Maj",
      "Juni",
      "Juli",
      "Avgust",
      "Septembar",
      "Oktobar",
      "Novembar",
      "Decembar",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ to golica! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro te voli! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Hvala što si me pomazio/la! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Sretan! (≧▽≦)♡",
      sad: "Tužan... (╥﹏╥)",
      scared: "Uplašen! (⊙д⊙)",
      angry: "Ljut! (ง •̀_•́)ง",
      jealous: "Ljubomoran! (¬_¬')",
      love: "Pun ljubavi! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super uzbuđen! ヽ(>∀<☆)ノ",
      winking: "Namiguje! (｡•̀ᴗ-)✧",
      thinking: "Razmišlja o animeu... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Bez efekta", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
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
  welcomeUser: "Dobrodošli, {username}",
  videosAvailable: "{count} videozapisa dostupno",
  downloadedFile: "Preuzeto {fileName}",
  externalLinkWarning: "Napuštaš {brand} radi sajta treće strane. Uvjerite se da vjerujete ovoj domeni prije unosa ličnih podataka ili lozinki.",
  channelNoVideosInCategory: "Nema videozapisa pronađenih u \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Gledano prije {yearsAgo} godinu",
  memoriesWatchedYearsAgoOther: "{channelName} • Gledano prije {yearsAgo} godina",
  memoriesYearsAgoGroupOne: "Prije {yearsAgo} godinu ({year})",
  memoriesYearsAgoGroupOther: "Prije {yearsAgo} godina ({year})",
  memoriesYearsAgoHeaderOne: "Prije {yearsAgo} godinu • {year}",
  memoriesYearsAgoHeaderOther: "Prije {yearsAgo} godina • {year}",
  memoriesItemCountOne: "{count} uspomena",
  memoriesItemCountOther: "{count} uspomena",
  wantTo: "Želite li {resolvedAction}?",
  stepOf3AccountPersonalization: "Korak {step} od 3: Personalizacija naloga",
  copiedToClipboard: "{label} kopirano u međuspremnik",
  views: "{formattedViews} pregleda",
  followers: "{formattedSubs} pratilaca",
  posts: "Objave {channelTitle}",
  postsBy: "Objave od {channelTitle}",
  voted: "Glasano: {label}",
  inviteCodeCopied: "Pozivni kod {inviteCode} je kopiran!",
  approved: "{displayName} odobren/a.",
  roleChangedTo: "Uloga promijenjena u {nextRole}.",
  feedUrlCopied: "{format} feed URL kopiran",
  xmlFileDownloaded: "{format} XML datoteka preuzeta",
  subscribeRssOrAtomFor: "Pretplati se na RSS ili Atom za {targetTitle}",
  rssAtomFeed: "RSS i Atom feed {targetTitle}",
  totalPublicItems: "Ukupno javnih stavki: {totalItems}",
  xmlPreview: "XML pregled ({format})",
  downloadXml: "Preuzmi .{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML uvoz: +{subscribedCount} praćeno, {duplicateCount} duplikat, {failedCount} neuspjelo",
  xxeAntiSsrfValidationActiveMax: "XXE i anti-SSRF validacija aktivna • Max {value1} obrisa po uvozu",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} dodatnih obrisa premašilo je limit od {maxLimit} i preskočeno je.",
  confirmImportChannels: "Potvrdi uvoz ({readyCount} kanala)",
  importResultSucceededDuplicateFailed: "Rezultat uvoza: {subscribedCount} uspjelo • {duplicateCount} duplikat • {failedCount} neuspjelo",
  retryFailedItems: "Pokušaj ponovo {retryableFailedItemsCount} neuspjelih stavki",
  guides: "{helpTopicsCount} vodiča",
  searchFromHelpGuidesEG: "Pretražite {helpTopicsCount} vodiča za pomoć (npr. 4K, titl, nalog, preuzimanje)...",
  tryChangingYourSearchKeywordOr: "Pokušajte promijeniti ključnu riječ pretrage ili odaberite drugu kategoriju od {helpTopicsCount} dostupnih tema.",
  showAll: "Prikaži sve ({helpTopicsCount})",
  steps: "{stepsCount} koraka",
  loadMoreRemaining: "Učitaj više ({visibleCount} preostalo)",
  kidsProfileCreated: "Dječiji profil \"{kidsName}\" je kreiran!",
  uploading: "Otpremanje {bannerProgress}%",
  links: "{linksCount} linkova",
  swappedWith: "Zamijenjeno \"{keyName}\" sa \"{conflictLabel}\".",
  shortcutUpdatedTo: "Prečica ažurirana na \"{keyName}\" ",
  lowContrast1451: "Nizak kontrast ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Sigurnosni rezultat: {score}/100",
  activeSessions: "Aktivne sesije ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Nadimak možete ponovo promijeniti za {cooldownDaysLeft} dan(a).",
  cooldownNoteD: "Napomena o hlađenju: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Sačuvati datum rođenja kao \"{value1}\"?",
  avgMinDaily: "Prosj. {avgMinutes} min dnevno",
  everyMin: "Svakih {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Primajte sva obavještenja kao dnevni sažetak u {value1}. Dodirnite da prilagodite vrijeme isporuke.",
  silenceNotificationsDuringTapToCustomize: "Utišajte obavještenja tokom {value1} – {value2}. Dodirnite da prilagodite vrijeme.",
  currentBrowserPermission: "Trenutna dozvola preglednika: {notifPerm}",
  browserNotificationPermission: "Dozvola preglednika za obavještenja: {res}",
  cleared: "Očišćeno {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Ovo briše privremene sličice, keš pretrage i keš izvršavanja (~{value1}). Vaša sačuvana offline preuzimanja i prijava na nalog ostaju netaknuti.",
  effectiveCapP: "Efektivno ograničenje: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Ukloniti {count} preuzetih videozapisa ({value2}) s ovog uređaja? Online oznake i plejliste ostaju netaknute.",
  feedbackReceivedRefThankYouFor: "Povratna informacija primljena (Ref: {feedbackSubmittedRef}). Hvala što pomažete poboljšati KuroTube!",
  updated: "Ažurirano {name}",
  muted: "{authorName} je utišan/a.",
  blocked: "{authorName} je blokiran/a.",
  postIn: "Objava u {circleName}",
  imageAttachments9: "Prilozi slika ({totalImages}/9)",
  pollOptions5: "Opcije ankete ({pollOptionsCount}/5)",
  option: "Opcija {value1}",
  attachScene: "Priloži scenu {value1}",
  scene: "Scena {value1}",
  startAt: "Počni od {formattedTs}",
  experimentStatusUpdated: "Status eksperimenta ažuriran ({action}).",
  passedWithNoCriticalIssuesWarning: "Prošlo bez kritičnih problema ({warning} upozorenje/a)",
  aspectResolutionContrastHeuristicsOverlapCps: "Heuristika aspekta/rezolucije/kontrasta + preklapanje i limit od {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Doprinos \"{label}\" odobren i dodan kao zvanična traka! (+50 EXP za {contributorName})",
  xRayCardApprovedPublished: "X-Ray kartica \"{title}\" odobrena i objavljena.",
  editDetails: "Uredi detalje {title}",
  play: "Reprodukuj {title}",
  searchLanguagesEnglishIndonesian: "Pretražite {WORLD_LANGUAGESCount}+ jezika (engleski, indonežanski, 日本語, العربية...)",
  close: "Zatvori {title}",
  videos: "{value1} videozapisa",
  originalVideoLanguageLanguages: "Izvorni jezik videa ({WORLD_LANGUAGESCount}+ jezika)",
  lyrics: "Tekst pjesme ({value1})",
  dubbing: "{value1} sinhronizacija",
  version: "{value1} verzija",
  supports1UpToGlobalLanguages: "Podržava >1 do {WORLD_LANGUAGESCount}+ globalnih jezika",
  lyrics_2: "Tekst pjesme ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ jezika",
  captionValidationCuesMaxChSec: "Validacija titlova: {cuesCount} znakova • Max {maxCps} zn/s",
  orAutoGenerateAiSubtitlesIn: "Ili automatski generišite AI titlove na bilo kojem od {WORLD_LANGUAGESCount}+ jezika:",
  generateAiSubtitles: "Generiši AI titlove ({value1})",
  lines: "{linesCount} redova",
  previewS: "Pregled @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Savjet: Otpremajte više puta da dodate do {WORLD_LANGUAGESCount}+ jezika, ili odaberite više datoteka odjednom (sufiksi poput ",
  tipAddVideoVersionsInUp: "Savjet: Dodajte video verzije na do {WORLD_LANGUAGESCount}+ jezika ili otpremite više datoteka odjednom.",
  attachedTracks: "Priložene trake ({tracksCount})",
  deleteTrack: "Izbriši traku {label}",
  uploadThumbnailsForUpToViewer: "Otpremite sličice za do {WORLD_LANGUAGESCount}+ jezika gledalaca (opcionalno)",
  uploadYourOwnCustomThumbnailImages: "Otpremite vlastite prilagođene sličice po jeziku (do {WORLD_LANGUAGESCount}+ globalnih jezika). Sličice u feedu i plejeru automatski se podudaraju s jezikom aplikacije ili uređaja gledaoca.",
  addLanguageThumbnailAttached: "Dodaj jezičnu sličicu ({entriesCount} priloženo)",
  replaceThumbnailImage: "Zamijeni sliku sličice ({selectedLang})",
  thumbnailTranslations: "Prijevodi sličica ({entriesCount})",
  replaceImage: "Zamijeni sliku za {langCode}",
  deleteThumbnailTranslation: "Izbriši prijevod sličice {langCode}",
  noActiveWebhookIsSubscribedTo: "Nijedan aktivni webhook nije pretplaćen na {eventType}.",
  webhookSDelivered: "{delivered} webhook(a) isporučeno.",
  uploading_2: "Otpremanje {value1}%...",
  isLiveNow: "{hostName} je sada uživo!",
  visibilityUpdatedForVideos: "Vidljivost ažurirana za {selectedIdsCount} videozapisa",
  zoneUpdatedForVideos: "Zona ažurirana za {selectedIdsCount} videozapisa",
  videosDeleted: "{selectedIdsCount} videozapisa izbrisano",
  select: "Odaberi {title}",
  deleteText: "Izbriši {title}",
  commentsOnYourVideos: "Komentari na tvoje videozapise ({commentsCount})",
  danmakuOnYourVideos: "Danmaku na tvoje videozapise ({danmakuListCount})",
  yourPlaylists: "Vaše plejliste ({playlistsCount})",
  deletePlaylist: "Obriši plejlistu {title}",
  communityPosts: "Objave zajednice ({postsCount})",
  seriesCreated: "Serija \"{title}\" je kreirana!",
  seasonAdded: "Sezona {nextNum} je dodana!",
  seasonTitle: "Naslov sezone {value1}",
  remixFrom: "Remiks od {value1}{title}{value3}",
  audioSpeedX: "Audio: {selectedAudioTitle} ({artist}) • Brzina {speedMultiplier}x",
  remixOf: "Remiks od {title}",
  shortsDurationSeconds15To180: "Trajanje Shortsa {durationLimitSec} sekundi (15 do 180 sekundi)",
  uploadIsReadyToEditDetails: "Otpremanje \"{title}\" je spremno za uređivanje detalja",
  uploadSPausedTapResumeTo: "{interruptedCount} otpremanje(a) je pauzirano. Dodirnite Nastavi da nastavite sačuvane dijelove.",
  languageThumbnailReadyToSave: "Jezička sličica ({langCode}) spremna za čuvanje",
  languageThumbnailsReadyToSave: "{addedCount} jezičkih sličica spremno za čuvanje",
  thumbnailTranslationRemoved: "Prijevod sličice ({langCode}) uklonjen",
  playlistCreated: "Plejlista \"{title}\" je kreirana",
  trackAdded: "{type} zapis \"{label}\" je dodan",
  lyricsTrackSaved: "Zapis teksta pjesme \"{label}\" je sačuvan!",
  audioDescription: "Audio opis {langDisplay}",
  signLanguage: "Znakovni jezik {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} višejezičkih {type} zapisa je dodano",
  aiSubtitlesGenerated: "AI titlovi ({label}) generisani",
  more: "{value1} (+{value2} više)",
  tags: "Oznake ({parsedTagCount})",
  mentioning: "Spominjanje {value1}",
  sponsoredBy: "Sponzor: {paidPromotionBrand}",
  multiLanguage: "Višejezično ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} titlova ({value2})",
  tracks: "{audioTracksListCount} zapisa ({value2})",
  videos_2: "{videoTracksListCount} videa ({value2})",
  languages_2: "{localizedLangCodesCount} jezika ({value2})",
  chapters: "{chaptersCount} poglavlja • {title}",
  cardsEndScreens: "{videoCardsCount} kartica • {endScreensCount} završnih ekrana",
  criticalIssuesBlockingPublish: "{criticalCount} kritičnih problema blokira objavljivanje",
  warnings: "{warningCount} upozorenja {value2}",
  cardPublishedToXRay: "Kartica \"{title}\" je objavljena na X-Ray!",
  endSecondsMaxS: "Kraj (sekunde, maks. {value1}s)",
  activeChapters: "Aktivna poglavlja ({mergedChaptersCount})",
  communitySuggestions: "Prijedlozi zajednice ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Plejlista \"{title}\" je kreirana i video je sačuvan!",
  scanWithAPhoneCameraTo: "Skenirajte kamerom telefona da direktno otvorite video{value1}.",
  sendReaction: "Pošalji reakciju {label}",
  capacityParticipantsMinToTalk: "Kapacitet {previewCount}/{VOICE_ROOM_MAX_PEERS} učesnika (min. {VOICE_ROOM_MIN_PEERS} za razgovor)",
  microphone: "Mikrofon {value1}",
  waitingForOtherParticipantsToJoin: "Čeka se da se pridruže ostali učesnici (min. {VOICE_ROOM_MIN_PEERS} učesnika za aktivan poziv).",
  doneDemoVideosShortsCreated: "Gotovo! Kreirano je {createdVideos} demo videa i {createdShorts} Shortsa.",
  demoDocsFilesDeleted: "{deletedDocs} demo dokumenata i {deletedFiles} datoteka je obrisano.",
  feedbackStatusUpdatedTo: "Status povratnih informacija je ažuriran na \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" je objavljen!",
  olderDemoVideosDetectedPress: "{demoStatus} starijih demo videa je otkriveno. Pritisnite ",
  filterShopItems: "Filtriraj {gShopItemsCount} artikala iz prodavnice...",
  unfollowed: "Prestali ste pratiti {channelTitleText}",
  following: "Pratite {channelTitleText}",
  playing: "Reprodukuje se: {title}",
  playingShort: "Reprodukuje se Short: {title}",
  videoDownloadedPToOfflineLibrary: "Video je preuzet ({effectivePx}p) u offline biblioteku!",
  membersOwner: "{membersCount} članova • #{topicTag} • Vlasnik: {ownerName}",
  shareAPostIn: "Podijelite objavu u {name}...",
  writeAMessageSlowModeS: "Napišite poruku (spori režim {slowModeSec}s)...",
  roomCreated: "Soba #{name} je kreirana!",
  circleCreated: "Krug \"{name}\" je kreiran!",
  membersPosts: "{membersCount} članova • {postsCount} objava • #{topicTag}",
  likeClip: "Sviđa mi se isječak {title}",
  shareClip: "Podijeli isječak {title}",
  deleteClip: "Obriši isječak {title}",
  removedFromOfflineStorage: "\"{title}\" je uklonjen iz offline pohrane",
  playingAllOfflineVideosVideos: "Reprodukuju se svi offline videi ({filteredVideosCount} videa)",
  offlineSuggestionsMatchingYourQualityPreference: "Offline prijedlozi koji odgovaraju vašoj postavci kvaliteta ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Svih {videosCount} offline videa ({totalUsedFormatted}) bit će uklonjeno iz lokalne pohrane na ovom uređaju.",
  noTopicsMatchedTryAnotherKeyword: "Nijedna tema se ne podudara s \"{searchQuery}\". Pokušajte drugu ključnu riječ, pregledajte sve vodiče ili koristite kontakt formu ispod.",
  browseAllTopics: "Pregledaj sve teme ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Pregledaj sve {helpTopicsCount} KuroTube vodiče za pomoć",
  exploreFullscreenDirectoryWithCategoryFilters: "Istražite direktorij preko cijelog ekrana s {helpCategoriesCount} filtera kategorija i trenutnom pretragom",
  reportSavedRefThankYou: "Prijava je sačuvana (Ref: {submittedTicketRef}). Hvala vam!",
  guideSteps: "{stepsCount} koraka vodiča",
  step: "Korak {step}: {title}",
  relatedTopicsIn: "Srodne teme u {value1}",
  noNonDemoActivityHistoryYet: "Još nema historije nedemo aktivnosti u {year}. Gledajte originalne otpremljene videe, kreirajte isječke ili sačuvajte bilješke da automatski popunite svoj KuroWrapped.",
  versionUpdated: "Verzija {value1} · Ažurirano {value2}",
  memoriesFromPastYearS: "{totalItems} uspomena iz {groupsCount} protekle godine(a)",
  noMemoriesForYet: "Još nema uspomena za {monthDayLabel}",
  noMemoriesInThisCategoryFor: "Nema uspomena u ovoj kategoriji za {monthDayLabel}.",
  memoryCardPreview: "Pregled kartice uspomena {year}",
  blocked_2: "{name} je blokiran.",
  notificationsFromMuted: "Obavještenja od \"{author}\" su utišana",
  channelRuleForUpdated: "Pravilo kanala za {author} je ažurirano.",
  noNotificationsFoundFor: "Nema obavještenja pronađenih za \"{searchKeyword}\".",
  muteNotifications: "Utišaj obavještenja od {author}",
  hiddenVideos: "Skriveni videi ({vaultVideoIdsCount})",
  hiddenPlaylists: "Skrivene plejliste ({vaultPlaylistIdsCount})",
  backTo: "Nazad na {backLabel}",
  duetFrom: "Duet od {originalChannelName}",
  comments: "Komentari ({commentsCount})",
  maximumSourceResolution: "Maksimalna izvorna rezolucija ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Odaberite video za {label}",
  pause: "Pauziraj {label}",
  unmute: "Uključi zvuk {label}",
  speed: "Brzina {label}",
  mascotAnimation: "Animacija maskote {value1}",
  expressionSelected: "Izraz odabran: {expr}",
  postsDiscussingThisTopic: "{postsCount} objava raspravlja o ovoj temi",
  noPostsYetFor: "Još nema objava za #{cleanTag}",
  beTheFirstToStartA: "Budite prvi koji će započeti raspravu s #{cleanTag}.",
  limitM: "Limit {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Dnevni limit od {dailyLimitMinutes} minuta je danas dostignut. Razmislite o kratkoj pauzi.",
  gentleReminderAfterExceedingDailyDuration: "Nježni podsjetnik nakon prekoračenja dnevnog trajanja ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kuro podsjetnik za pauzu ({breakIntervalMinutes} min)",
  switchedTo: "Prebačeno na @{username} ({role})",
  role: "Uloga @{username} -> {newRole}",
  deleteDocument: "Obrišete li dokument {path}?",
  collectionIsEmpty: "Kolekcija \"{activeCollection}\" je prazna.",
  inbox: "Inbox ({emailsCount})",
  invalidTimestampOnLine: "Nevažeća vremenska oznaka u redu \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} redova premašuje prag brzine čitanja od {maxCpsThreshold} znakova/sek (maks. {maxCps} znakova/sek).",
  aRequestForThisVideoAlready: "{type} zahtjev ({cleanLang}) za ovaj video već postoji na tabli.",
  thisRequestIsCurrentlyBeingWorked: "Na ovom zahtjevu trenutno radi {value1}.",
  requestTimedOutAfterMs: "Zahtjev je istekao nakon {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Limit pokušaja ({maxAttempts}/{maxAttempts2}) je dostignut — isporuka je prebačena u status Dead Letter.",
  requiresAtLeastLevelToUnlock: "Potreban je najmanje nivo {minLevel} da otključate ovaj artikal.",
  accountTemporarilyLockedDueToToo: "Račun je privremeno zaključan zbog previše neuspjelih pokušaja. Pokušajte ponovo za {remainingMinutes} minuta.",
  tooManyFailedAttemptsAccountLocked: "Previše neuspjelih pokušaja. Račun je zaključan na {LOCKOUT_MINUTES} minuta.",
  incorrectPasswordRemainingAttempts: "Pogrešna lozinka. Preostali pokušaji: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Korisničko ime @{username} je već zauzeto. Odaberite drugo korisničko ime.",
  emailIsAlreadyRegisteredPleaseSign: "E-pošta {email} je već registrirana. Prijavite se ili koristite drugu e-poštu.",
  usernameIsAlreadyTaken: "Korisničko ime @{cleanUsername} je već zauzeto.",
  securityPolicyAccessDeniedOn: "[Sigurnosna politika] Pristup odbijen na {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Veličina dokumenta ({value1} KB) premašuje limit od {maxDocumentSizeKb} KB",
  roleDoesNotHavePermissionFor: "Uloga '{currentRole}' nema dozvolu za akciju '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP verifikacija je privremeno zaključana ({mins} min). Koristite Passkey ili kod za oporavak.",
  kurotubeReleaseScheduleForEpisode: "KuroTube raspored objavljivanja za {seriesTitle}, epizoda {episodeNumber}",
  repostedSPost: "Ponovo objavio/la objavu od @{authorName}",
  officialCommunityForFans: "Zvanična zajednica za fanove {cleanName}.",
  youAreMutedInThisCircle: "Utišani ste u ovom krugu ({mins} min preostalo).",
  messageContainsABlockedWordIn: "Poruka sadrži blokiranu riječ u ovom krugu ({value1}).",
  slowModeEnabledSWaitS: "Spori režim je uključen ({slowModeSec}s). Sačekajte još {waitSec}s.",
  yourAppealWasApproved: "Vaša žalba je odobrena ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Vaš račun je trenutno suspendovan ({value1}). Podnesite žalbu na kartici Žalbe.",
  pleaseSelectAValidFile: "Odaberite važeću {value1} datoteku.",
  invalidTimezone: "Nevažeća vremenska zona: {timezone}",
  uploadedBy: "{cleanTitle} — Otpremio/la {title}.",
  commentExceedsTheLevelCharacterLimit: "Komentar premašuje limit znakova za nivo {realLevel} ({cleanCount}/{maxChars} znakova). Povećajte svoj EXP nivo za duže komentare.",
  multiPartSeriesParts: "Višedijelna serija ({partDocsCount} dijela)",
  endTimeSExceedsVideoDuration: "Vrijeme završetka ({value1}s) premašuje trajanje videa ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Vremenski raspon se preklapa s {overlappingCount} drugom karticom/kartica ({value2}).",
  viewAllDetails: "Pogledajte svih {totalCount} detalja",
  playingAllVideos: "Reprodukuju se svi ({displayedVideosCount} videa)",
  videoDownloadedPToOfflineCollection: "Video je preuzet ({effectivePx}p) u offline kolekciju!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} sati",
  mAgo: "prije {mins}m",
  hAgo: "prije {hrs}h",
  dAgo: "prije {days}d",
  wAgo: "prije {weeks}sed",
  moAgo: "prije {months}mj",
  helloEveryoneWelcomeToTheOfficial: "Zdravo svima! Dobrodošli u zvanični prostor zajednice {channelTitle}. Podijelite svoje ideje za epizode ili omiljene teme ovdje!",
  seekS: "Premotaj -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} otključano",
  all: "Sve ({achievementsCount})",
  unlocked_2: "Otključano ({unlockedCount})",
  unlockedOn: "Otključano {unlockedDateText}",
  pinToProfileShowcase3: "Prikači na izlog profila ({showcasedIdsCount}/3)",
  day: "DAN {day}",
  d: "D{day}",
  claimDayReward: "Preuzmi nagradu za dan {activeDayNumber}",
  lvDanmaku: "Nv.{level} Danmaku!",
  previewColor: "Pregled boje {hex}",
  missions: "{filteredMissionsCount} misija",
  switchedTo_2: "Prebačeno na {displayName}!",
  switchedToProfile: "Prebačeno na profil: {value1}",
  profilesInThisAccount: "Profili na ovom računu ({displayName})",
  kuroRecommends: "Kuro preporučuje: \"{title}\"!",
  kuroMood: "Kuro raspoloženje: {next}",
  activeWatchSessionM: "Aktivna sesija gledanja: {value1}m",
  pet: "Ljubimac ({petCount})",
  levelExp: "Nivo {level} EXP",
  enterPinForToUnlock: "Unesite PIN za {displayName} da otključate",
  sLoopReadyToSave: "{durationSec}s petlja ({extension}) spremna za čuvanje!",
  sMax5s: "{loopDuration}s (maks. 5s)",
  recordingLoop: "Snimanje petlje... {value1}%",
  recordSLoop: "Snimi petlju od {loopDuration}s",
  save: "Sačuvaj {extension}",
  sClipIsReadyToShare: "Isječak od {spanSec}s ({value2} - {value3}) je spreman za dijeljenje!",
  imageAttached: "{extBadge} slika priložena",
  revealAll: "Otkrij sve ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Zakazane vremenske kapsule ({timeCapsulesCount})",
  totalReplies: "Ukupno {totalReplyCount} odgovora",
  contributionSubmittedForCreatorReview: "{trackType} doprinos ({language}) je poslat na pregled kreatoru!",
  votedFor: "Glasali ste za \"{title}\"",
  playReel: "Reprodukuj Reel ({playableClipsCount})",
  clipByLikes: "Isječak od {creatorName} • {value2} sviđanja",
  step_2: "Korak {value1}",
  switchedToInstrumentalTrack: "Prebačeno na instrumentalni zapis: {label}",
  totalEpisodes: "Ukupno {episodesCount} epizoda",
  bookmarkLabelAt: "Oznaka markera na {value1}",
  selectColor: "Odaberite boju {hex}",
  writeMarkdownNoteAtBoldCode: "Napišite Markdown bilješku na {value1}... (**podebljano**, `kod`, - lista)",
  qrCodeFor: "QR kod za {title}",
  by: "od {creatorName}",
  showingInfoAt: "Prikaz informacija na {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} info kartica u ovom videu",
  all_2: "Sve ({publishedCardsCount})",
  kFollowers: "{value1}K pratilaca",
  resume: "Nastavi {resumeLabel}",
  watched: "{progressPct}% odgledano",
  importCompletePlaylistsChannels: "Uvoz završen: +{importedPlaylists} plejlista, +{res} kanala",
  playlistCreated_2: "Plejlista \"{clean}\" je kreirana!",
  releases: "{dayItemsCount} izdanja • {value2}",
  noScheduledEpisodesFor: "Nema zakazanih epizoda za {value1}.",
  frameOwnedBonusCoins: " (Okvir u vlasništvu: +{value1} bonus novčića)",
  dayCheckInCoinsExp: "Prijava za dan {streakDays}! +{rewardCoins} novčića, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Misija preuzeta! +{rewardCoins} novčića i +{rewardExp} EXP",
  showcaseUpdated3: "Izlog ažuriran ({nextCount}/3)",
  searchResults: "Rezultati pretrage: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} rezultata pronađeno (u naslovu, opisu, oznakama i imenu kanala)",
  rated10: "Ocjena {score}/10!",
  watchEp: "Gledaj ep. {episodeNumber}",
  yourCurrentRating10: "Vaša trenutna ocjena: {score}/10",
  purchasedWithVirtualCoins: "Kupljeno \"{name}\" virtualnim novčićima!",
  activated: "Aktivirano \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Kolekcija: {size} / {all} artikala",
  streakShieldXArmed: "Štit niza: {freezeReserveCount}x aktiviran",
  activeX: "Aktivno x{consumableQty}",
  armedX: "Aktivirano x{consumableQty}",
  buyMoreX: "Kupi više ({consumableQty}x)",
  loadMoreRemaining_2: "Učitaj više ({displayedItemsCount} preostalo)",
  sentStickerX: "Poslata naljepnica \"{selectedLabel}\" ({value2}x)",
  ownedX: "U vlasništvu: {itemQty}x",
  active: "Aktivno ({badgeTag})",
  useX: "Koristi ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Danas ste gledali {value1} minuta Shortsa (limit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Mobilni podaci aktivni · Ograničeno na {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M pregleda",
  kViews: "{val}K pregleda",
  views_2: "{n} pregleda",
  following_2: "Pratite {title}!",
  unfollowed_2: "Prestali ste pratiti {title}",
  manage: "Upravljaj {title}",
  dailyLimitOfMinReachedMin: "Dnevni limit od {dailyLimitMinutes} min je dostignut ({todayMinutes} min danas). Razmislite o kratkoj pauzi.",
  playbackPreferencesRememberedFor: "Postavke reprodukcije su zapamćene za {channelName}",
  remotePlaybackReadyTapBelowTo: "Daljinska reprodukcija je spremna ({value1}). Dodirnite ispod da odaberete ciljni ekran.",
  savedOffline: "Sačuvano offline ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} spoiler Danmaku skriveno • Prikaži",
  fastReadCps: "Brzo čitanje • {cueCps} zns/sek",
  skipped: "Preskočeno {label}",
  resumedFrom: "Nastavljeno od {value1}",
  sleepTimerSetForMin: "Tajmer za spavanje postavljen na {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (profil sačuvan; Web Audio EQ aktivan na lokalnim strimovima)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Titlovi: {value1}",
  aiSubtitles: "AI titlovi: {code}",
  pathMap: "Mapa puta ({stepsCount})",
  sendDanmuAt: "Pošalji danmu na {value1}...",
  blocked_3: "{authorName} je blokiran",
  muted_2: "{authorName} je utišan",
  clippedByFromOriginalVideo: "isjekao/la {creatorName} iz originalnog videa",
  following_3: "Pratite {title}",
  streamingOverCellularPEnableData: "Strimovanje preko mobilne mreže ({maxResolutionPx}p). Uključite uštedu podataka u Postavkama da sačuvate mobilne podatke.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} poruka zadržano na pregled moderatora (S10-01).",
  by_2: "od {contributorName}",
  reportTrack: "Prijavi zapis {label}",
  allZones: "Sve zone ({ZONESCount})",
  topZone: "Najbolja {nameEn} zona",
  zone: "{nameEn} zona",
  seriesInZone: "Serije u {nameEn} zoni",
  circlesInZone: "Krugovi u {nameEn} zoni",
  twoStepVerificationPassedWelcomeBack: "Verifikacija u dva koraka je uspjela. Dobrodošli nazad, {displayName}!",
  signedInWithGoogleAs: "Prijavljeni ste s Google računom kao {displayName}!",
  welcomeBackToKurotube: "Dobrodošli nazad na KuroTube, {displayName}!",
  clipYouMadeFrom: "Isječak koji ste napravili od {videoTitle}",
  favoriteClipFrom: "Omiljeni isječak od {videoTitle}",
  badgeExp: "Značka +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Ukupno {itemsCount} uspomena sačuvano na KuroTube",
  invalidIanaTimeZoneValidExample: "Nevažeća IANA vremenska zona: \"{nextTz}\". Važeći primjer: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} od {author}",
  noNewUpdatesForDigest: "Nema novih ažuriranja za {value1} sažetak ({periodKey}).",
  updatesFromChannels: "{entriesCount} ažuriranja od {size} kanala ({value3}).",
  digestUpdates: "{value1} sažetak: {entriesCount} ažuriranja",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "prije {diffMin}m",
  hAgo_2: "prije {diffHour}h",
  dAgo_2: "prije {diffDay}d",
  wAgo_2: "prije {diffWeek}sed",
  moAgo_2: "prije {diffMonth}mj",
  yAgo: "prije {diffYear}g",
  minsHrs: "{totalMinutes} min ({totalHours} sati)",
  daysVideos: "{activeDays} dana • {videosCount} videa",
  clipsNotes: "{clipsCreatedCount} isječaka • {notesSavedCount} bilješki",
  views_3: "{views} pregleda",
  mSubscribers: "{val}M pratilaca",
  kSubscribers: "{val}K pratilaca",
  subscribers: "{count} pratilaca",
  formatNotSupportedMedia: "Format \"{name}\" nije podržan. Koristite MP4, WebM, MOV, MKV ili M4V.",
  fileZeroBytesMedia: "Datoteka \"{name}\" ima 0 bajtova ili je oštećena.",
  fileSizeExceedsLimitMedia: "Veličina datoteke \"{name}\" ({size}) premašuje limit otpremanja od {maxSize}.",
  fileAlreadyInQueueMedia: "Datoteka \"{name}\" iste veličine je već u redu čekanja.",
  etaSecondsLeft: "preostalo {secs}s",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" već postoji — bilješke i kontekst su ažurirani!",
  studyVocabSaved: "\"{word}\" je sačuvano u Rječnik i kartice!",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "Šampion br. 1",
    msg_12ZoneCategories: "12 kategorija zona",
    adminDashboard: "Admin kontrolna tabla",
    adminPanel: "Admin panel",
    adminPanelUpload: "Admin panel i otpremanje",
    allCircles: "Svi krugovi →",
    allSeries: "Sve serije →",
    allZones: "Sve zone",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat verifikovano i poštuje postavke odjave privatnosti.",
    backFromSearch: "Nazad iz pretrage",
    bedtimeMode: "Režim spavanja",
    bottomNavigationError: "Greška donje navigacije",
    channelProfile: "Kanal i profil",
    closeIncognitoInfo: "Zatvori informacije o anonimnom režimu",
    creatorStudio: "Kreator Studio",
    creatorsLikes: "Kreatori (Sviđanja)",
    creatorsViews: "Kreatori (Pregledi)",
    demoSeederModerationBanners: "Demo seeder, moderacija i baneri",
    drawerMenuError: "Greška menija ladice",
    exitIncognitoMode: "Izađi iz anonimnog režima",
    exitedIncognitoMode: "Izašli ste iz anonimnog režima",
    explore: "Istraži",
    explore12CuratedContentCategoriesTop: "Istražite 12 odabranih kategorija sadržaja i najbolje rang liste.",
    failedToLoadPage: "Učitavanje stranice nije uspjelo",
    gamificationOverlayError: "Greška gamifikacijskog sloja",
    guest: "Gost",
    guestMode: "Režim gosta",
    headerError: "Greška zaglavlja",
    incognito: "Anonimno",
    incognitoModeActive: "Anonimni režim je aktivan",
    incognitoModeStatus: "Status anonimnog režima",
    introSplashError: "Greška uvodnog ekrana",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, muzika i kreativni video",
    kurotubeHome: "KuroTube Početna",
    leaderboard: "Rang lista",
    localDataEmailInspector: "Inspektor lokalnih podataka i e-pošte",
    mainNavigation: "Glavna navigacija",
    manageVideosBranding: "Upravljajte videima i brendiranjem",
    memories: "Uspomene",
    messages: "Poruke",
    miniplayerError: "Greška mini plejera",
    monthly: "Mjesečno",
    mostCommented: "Najviše komentarisano",
    multiAccountKidsProfile: "Više računa i dječiji profil",
    myNotes: "Moje bilješke",
    navigationDrawer: "Navigacijska ladica",
    noVerifiedLeaderboardEntriesForThis: "Još nema verifikovanih unosa na rang listi za ovaj filter.",
    noVideosAvailableToRankIn: "Još nema videa za rangiranje u ovoj kategoriji.",
    noVideosFoundInThisSub: "Još nema videa u ovoj podkategoriji.",
    openMessages: "Otvorite Poruke",
    openNavigationDrawer: "Otvorite navigacijsku ladicu",
    openNotifications: "Otvorite obavještenja",
    openZone: "Otvorite zonu",
    privacySettings: "Postavke privatnosti",
    profile: "Profil",
    rankings: "Rangiranje",
    releaseSchedule: "Raspored izdanja",
    removeHistory: "Ukloni historiju",
    searchHistory: "Historija pretrage",
    searchSuggestions: "Prijedlozi pretrage",
    skipToMainContent: "Preskoči na glavni sadržaj",
    subCategories: "podkategorije",
    switchText: "Prebaci",
    system: "Sistem",
    timeManagement: "Upravljanje vremenom",
    topVideos: "Najbolji videi",
    topZoneSeries: "Najbolje serije zone",
    trackContributions: "Prati doprinose",
    trackTopScoringVideosAcrossAll: "Pratite najbolje ocijenjene videe u svih 12 zona",
    trendingSearches: "Trend pretrage",
    uploadAiSubtitlesAnalytics: "Otpremanje, AI titlovi i analitika",
    userProfileMenu: "Meni korisničkog profila",
    videosFound: "pronađenih videa",
    viewHub: "Pregledaj centar",
    viewWeeklyTopRankings: "Pogledajte sedmična najbolja rangiranja",
    viewersExp: "Gledaoci (EXP)",
    youHaveSignedOutOfYour: "Odjavili ste se sa svog računa.",
    yourCollection: "Vaša kolekcija",
    zonesRankings: "Zone i rangiranje",
  },
  settings: {
    current: "(Trenutno)",
    msg_2faSessionsPin: "2FA, sesije, PIN",
    msg_48DigitPin: "PIN od 4–8 cifara",
    msg_5BandCustomEqualizerDb: "Prilagođeni ekvilajzer s 5 opsega (dB)",
    msg_6DigitCode: "6-cifreni kod",
    msg_7Days: "7 dana",
    msg_7DayWatchActivity: "7-dnevna aktivnost gledanja",
    aboutAiDubbing: "O AI sinhronizaciji",
    aboutAiTranslation: "O AI prijevodu",
    aboutKurotube: "O KuroTube",
    accentColor: "Naglašena boja",
    accessibility: "Pristupačnost",
    accessibilityPlayer: "Pristupačni plejer",
    accountSubProfiles: "Račun i podprofili",
    accountWellbeing: "Račun i dobrobit",
    accountDataExported: "Podaci računa su izvezeni",
    accountSecurity: "Sigurnost računa",
    accountSecurityNotification: "Obavještenje o sigurnosti računa",
    accountUnblocked: "Račun je odblokiran",
    activeDaysVideos: "AKTIVNI DANI I VIDEI",
    activeMode: "Aktivni režim:",
    activityOnMyChannel: "Aktivnost na mom kanalu",
    activityOnMyComments: "Aktivnost na mojim komentarima",
    add: "Dodaj",
    addAShortBio: "Dodajte kratku biografiju...",
    addBlockedKeyword: "Dodajte blokiranu ključnu riječ...",
    addPasskey: "Dodaj Passkey",
    addToVault: "Dodaj u sef",
    admin: "Admin",
    advancedSettings: "Napredne postavke",
    advancedSettingsHdrFps: "Napredne postavke (HDR i FPS)",
    after10Seconds: "Nakon 10 sekundi",
    after30Seconds: "Nakon 30 sekundi",
    after5Seconds: "Nakon 5 sekundi",
    afterAddingMessagesContainingBlockedWords: "Nakon dodavanja, poruke koje sadrže blokirane riječi više neće biti prihvaćene",
    afterEnablingMessagesFromNonFollowers: "Nakon uključivanja, poruke od osoba koje vas ne prate bit će premještene u mapu poruka od ne-pratilaca",
    afterEnablingOnlyReceivePrivateMessages: "Nakon uključivanja, primajte samo privatne poruke, danmu i komentare od praćenih korisnika i više ne primajte @ spominjanja.",
    afterTurningOffTheAppHomepage: "Nakon isključivanja, početna stranica aplikacije više neće prikazivati numeričke podsjetnike.",
    aiTranslation: "AI prijevod",
    all: "Sve",
    allBlockedAccountsUnblocked: "Svi blokirani računi su odblokirani",
    allNotes: "Sve bilješke",
    allOfflineDownloadsDeleted: "Sva offline preuzimanja su obrisana.",
    allResolutions: "Sve rezolucije",
    allVideosAreAlreadyInThe: "Svi videi su već u sefu.",
    allowTimelineReactionsAndStickerResponses: "Dozvolite reakcije na vremenskoj liniji i odgovore naljepnicama na vaše komentare",
    alwaysAutoPlay: "Uvijek automatska reprodukcija",
    alwaysShowCaptionsWhenAvailable: "Uvijek prikaži titlove kada su dostupni",
    alwaysTranslatePosts: "Uvijek prevodi objave",
    alwaysZoomSoThatVideosFill: "Uvijek zumiraj tako da videi ispune ekran u punom ekranu",
    animeDramaUpdateReminders: "Podsjetnici za ažuriranja animea/drama",
    antiHarassmentInteraction: "Protiv uznemiravanja i interakcija",
    appSharingPreferences: "Postavke aplikacije i dijeljenja",
    appLanguage: "Jezik aplikacije",
    appLockPin: "PIN za zaključavanje aplikacije",
    appLockPinSaved: "PIN za zaključavanje aplikacije je sačuvan",
    appearanceThemeStudio: "Izgled i Studio tema",
    appliesToDoubleTapLeftRight: "Odnosi se na geste dvostrukog dodira lijevo/desno i strelice tastature za premotavanje (5–60 sekundi).",
    applyForCertification: "Prijavite se za certifikaciju",
    asc: "Rastuće",
    aspectRatio: "Odnos stranica",
    attachDiagnosticLogSummary: "Priložite sažetak dijagnostičkog dnevnika",
    attachScreenshot: "Priloži snimak ekrana",
    attachedScreenshotPreview: "Pregled priloženog snimka ekrana",
    audioSoundEffects: "Audio i zvučni efekti",
    audioDescription: "Audio opis",
    audioMode: "Audio režim",
    audioQuality: "Kvalitet zvuka",
    audioOnlyBandwidthMode: "Režim propusnosti samo za audio",
    auditEntries: "Unosi revizije",
    autoHighQualityOnWiFi: "Automatski (visok kvalitet na Wi-Fi, normalan na mobilnim podacima)",
    autoFpsWatchdogGuard: "Automatska FPS zaštita",
    autoFixContrast: "Automatski popravi kontrast",
    autoFullscreenOnVideoPage: "Automatski puni ekran na stranici videa",
    autoFullscreenPlaybackOnVideoPage: "Automatska reprodukcija preko cijelog ekrana na stranici videa",
    autoPlayNext: "Automatski reprodukuj sljedeće",
    autoPlayOnVideoPage: "Automatska reprodukcija na stranici videa",
    autoPlaySingleColumnVideosIn: "Automatski reprodukuj videe u jednoj koloni na dinamičkim/stranicama aktivnosti",
    autoPlayUnderMobileData: "Automatska reprodukcija na mobilnim podacima",
    autoPrepareInstallationPackagesOnWi: "Automatski pripremi instalacijske pakete na Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Automatski prilagođava postavke da uštedi mobilne podatke",
    automaticallyOpensAMiniWindowWhen: "Automatski otvara mini prozor pri prelasku iz aplikacije da nastavite gledati videe/uživo strimove",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Automatski prevodi naslove videa, opise i objave na odabrani jezik aplikacije kada je podržano.",
    autoplayNextVideo: "Automatski reprodukuj sljedeći video",
    autoplaySettings: "Postavke automatske reprodukcije",
    availableStorage: "Dostupna pohrana",
    availableStorageUsed: "Iskorištena dostupna pohrana",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar je izrezan i ažuriran",
    avatarRemoved: "Avatar je uklonjen",
    back: "Nazad",
    backToHelpPolicy: "Nazad na Pomoć i politiku",
    backToResolution: "Nazad na rezoluciju",
    backToSettings: "Nazad na postavke",
    backToSettings_2: "Nazad na Postavke",
    backgroundPlay: "Reprodukcija u pozadini",
    backgroundPlayback: "Reprodukcija u pozadini",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Režim spavanja (prigušeni UI i pauza automatske reprodukcije)",
    bedtimeScheduleSaved: "Raspored spavanja je sačuvan",
    bedtimeSnoozedFor10Minutes: "Spavanje je odgođeno za 10 minuta",
    bilingualSubtitles: "Dvojezični titlovi",
    bio: "Biografija",
    bioSaved: "Biografija je sačuvana",
    blocked: "Blokirano",
    blocklist: "Lista blokiranih",
    blueYellowFilter: "Plavo/žuti filter",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Automatski zamuti spojlere epizoda i curenja radnje u danmaku.",
    breakTimeLimits: "Pauze i vremenski limiti",
    breakReminderInterval: "Interval podsjetnika za pauzu",
    breakReminderUpdated: "Podsjetnik za pauzu je ažuriran",
    buildLoyaltyPointsDuringBroadcastsTo: "Skupljajte bodove lojalnosti tokom prenosa da se popnete na tablu podržavalaca kanala i prikažete značke nivoa. Isključivanjem se skriva vaš rang i otključane značke.",
    bypassesDnd: "Zaobilazi Ne uznemiravaj",
    cacheDownloads: "Keš i preuzimanja",
    cancel: "Otkaži",
    canvasIsUnavailable: "Platno nije dostupno.",
    captionFileContentIsEmpty: "Sadržaj datoteke titlova je prazan.",
    captionFontSize: "Veličina fonta titlova",
    capture: "Snimi",
    castExternalPlayback: "Cast i vanjska reprodukcija",
    castToTvExternalDisplay: "Cast na TV / vanjski ekran",
    category: "Kategorija",
    centerOfImage: "Centar slike",
    certificationRequestSubmittedForReview: "Zahtjev za certifikaciju je poslat na pregled.",
    changePassword: "Promijeni lozinku",
    channel: "Kanal",
    channelSettings: "Postavke kanala",
    charging: "Punjenje",
    chartRange: "Raspon grafikona",
    chatMessages: "Poruke chata",
    checkForUpdates: "Provjeri ažuriranja",
    checkingAppLockStatus: "Provjera statusa zaključavanja aplikacije...",
    chooseDemoDubbingEmbeddedAudioTrack: "Odaberite Demo sinhronizaciju (ugrađeni audio zapis) ili AI sinhronizaciju (uživo prevedeni glas). Odabir sinhronizacije nikada ne mijenja postavke titlova.",
    choosePhoto: "Odaberite fotografiju",
    clearCache: "Očisti keš",
    clearStorageSpace: "Očisti prostor za pohranu",
    clip: "Isječak",
    clipboardAutoJump: "Automatski skok iz međuspremnika",
    clipsNotes: "ISJEČCI I BILJEŠKE",
    close: "Zatvori",
    closeOpenModalOrMenu: "Zatvori otvoreni modal ili meni",
    collapseUnfollowedUserMessages: "Sažmi poruke korisnika koje ne pratite",
    collectSteadyAccountExpBonusesWhile: "Skupljajte stalne EXP bonuse računa dok pratite aktivne KuroTube strimove.",
    colorBookmarks: "Oznake u boji",
    colorFilters: "Filteri boja",
    colorTheme: "Tema boja",
    comment: "Komentar",
    communityChaptersSkip: "Zajednica poglavlja i preskakanje",
    communityGuidelines: "Smjernice zajednice",
    compact: "Kompaktno",
    completedKurotubeProfileNickname: "Popunjen KuroTube profil i nadimak",
    confirm: "Potvrdi",
    confirmDateOfBirth: "Potvrdite datum rođenja",
    contactEmailOptional: "Kontakt e-pošta (opcionalno)",
    contacts: "Kontakti",
    contentRecommendation: "Preporuka sadržaja",
    continueAudioWhenSwitchingTabsMinimizing: "Nastavi audio pri prebacivanju kartica/minimiziranju",
    continuePlayingVideoAudioWhenThe: "Nastavi reprodukciju audio zapisa videa kada je ekran zaključan ili je aplikacija u pozadini",
    continuousCare: "Kontinuirana briga",
    copied: "Kopirano",
    copyLink: "Kopiraj link",
    copyLinkForExternalPlayer: "Kopiraj link za vanjski plejer",
    copyVideoLink: "Kopiraj link videa",
    cornerCompanionBuddy: "Pratilac u uglu",
    couldNotAccessClipboard: "Nije bilo moguće pristupiti međuspremniku.",
    couldNotCheckUpdatesRightNow: "Trenutno nije bilo moguće provjeriti ažuriranja.",
    creator: "Kreator",
    creatorAssistant: "Asistent kreatora",
    cropProfileAvatar: "Izreži avatar profila",
    currentPassword: "Trenutna lozinka",
    currentlyActive: "Trenutno aktivno",
    custom: "Prilagođeno",
    customMinutes: "prilagođenih minuta",
    customMinutes1600: "Prilagođene minute (1–600):",
    customSpeed: "Prilagođena brzina",
    custom_2: "Prilagođeno:",
    customizePlaybackKeysAnytimeUnderSettings: "Prilagodite tastere za reprodukciju bilo kada u Postavke → Reprodukcija → Plejer.",
    customizeQuietSoundsWindow: "Prilagodite prozor tihih zvukova",
    customizeScheduledDigestTime: "Prilagodite vrijeme zakazanog sažetka",
    dailyDeliveryTime: "Dnevno vrijeme isporuke",
    dailyLimit: "Dnevni limit",
    dailyLimitDuration: "Trajanje dnevnog limita",
    dailyLimitSettingsSaved: "Postavke dnevnog limita su sačuvane",
    dailyWatchLimit: "Dnevni limit gledanja",
    danmakuOpacity: "Neprozirnost danmaku",
    danmuQuickSelectFeature: "Funkcija brzog odabira danmu",
    danmuSettings: "Postavke danmu",
    danmuToggleStatusChangesWillSync: "Promjene statusa preklopnika danmu će se sinhronizovati na sve videe na ovom uređaju",
    dataMonitoringControl: "Praćenje i kontrola podataka",
    dataSavingMode: "Režim uštede podataka",
    dateOfBirth: "Datum rođenja",
    dateOfBirthUpdated: "Datum rođenja je ažuriran",
    day: "Dan",
    defaultImageQuality: "Zadani kvalitet slike",
    defaultKidsProfileRatingLimit: "Zadani limit ocjene dječijeg profila",
    defaultPipSize: "Zadana veličina PiP",
    defaultPlaybackSpeed: "Zadana brzina reprodukcije",
    defaultSettings: "Zadane postavke",
    deleteAllDownloads: "Obriši sva preuzimanja",
    deleteAllDownloads_2: "Obrišete li sva preuzimanja?",
    deleteNote: "Obriši bilješku",
    desc: "Opadajuće",
    describeWhatHappenedOrWhatYou: "Opišite šta se dogodilo ili šta predlažete...",
    details: "Detalji",
    deuteranopiaGreenWeak: "Deuteranopija (slabost na zeleno)",
    deviceLabel: "Oznaka uređaja",
    deviceNotificationSettings: "Postavke obavještenja uređaja",
    diagnosticSnapshotCopiedToClipboard: "Dijagnostički snimak je kopiran u međuspremnik.",
    digest: "Sažetak",
    digestGenerated: "Sažetak je generisan",
    digitalWellbeing: "Digitalno blagostanje",
    directMessageReadReceipts: "Potvrde o čitanju direktnih poruka",
    directMessageSmartFilter: "Pametni filter direktnih poruka",
    disable: "Onemogući",
    disableSoundsVibrations: "Onemogući zvukove i vibracije",
    disableTotp: "Onemogući TOTP",
    disabled: "Onemogućeno",
    dismiss: "Odbaci",
    dismissNotification: "Odbaci obavještenje",
    display: "Prikaz",
    displayAccessibilityControlsInThePlayer: "Prikaži kontrole pristupačnosti u plejeru",
    displayArea: "Područje prikaza",
    displayQuickMediaPlaybackStatusIn: "Prikaži brzi status reprodukcije medija u traci obavještenja.",
    doNotDisturb: "Ne uznemiravaj",
    doNotRemind: "Ne podsjećaj",
    done: "Gotovo",
    doubleClickThePipToAdjust: "Dvaput kliknite PiP da prilagodite njegovu veličinu",
    doubleTapToSeek: "Dvaput dodirnite za premotavanje",
    download: "Preuzmi",
    downloadHelp: "Pomoć za preuzimanje",
    downloadOverWiFiOnly: "Preuzimaj samo preko Wi-Fi",
    downloadQuality: "Kvalitet preuzimanja",
    downloadVideosToSdCard: "Preuzmi videe na SD karticu",
    dynamicRangeSdrHdr: "Dinamički raspon (SDR / HDR)",
    editPlayer: "Uredi plejer",
    editShortcuts: "Uredi prečice",
    eligibilityChecklist: "Lista uslova",
    enableAppLockPinFirst: "Prvo omogućite PIN za zaključavanje aplikacije",
    enableBedtimeSchedule: "Omogući raspored spavanja",
    enableBreakReminder: "Omogući podsjetnik za pauzu",
    enableClickableSubtitlesForFeedback: "Omogući klikabilne titlove za povratne informacije",
    enableDailyLimit: "Omogući dnevni limit",
    enableDanmu: "Omogući danmu",
    enableEnhancedSecurity: "Omogući poboljšanu sigurnost",
    enableGyroscopeRotation: "Omogući rotaciju žiroskopa",
    enableHttpsPlayback: "Omogući HTTPS reprodukciju",
    enableKeywordFilter: "Omogući filter ključnih riječi",
    enableLiveDanmakuByDefault: "Omogući uživo danmaku po zadanom",
    enableToMoveSubtitles: "Omogući pomicanje titlova",
    enableWebPush: "Omogući Web Push",
    enabled: "Omogućeno",
    endOfEpisode: "Kraj epizode",
    endOfEps: "Kraj ep.",
    endTime: "Vrijeme završetka",
    endTimeHhMm: "Vrijeme završetka (SS:MM)",
    enhancedStageWidthClarity: "Poboljšana širina scene i jasnoća",
    enterAppLockPin: "Unesite PIN za zaključavanje aplikacije",
    enterParentalAppLockPin: "Unesite roditeljski / PIN za zaključavanje aplikacije",
    enterYourAppLockPin: "Unesite svoj PIN za zaključavanje aplikacije...",
    episodes: "Epizode",
    equalizerPreset: "Preset ekvilajzera",
    error: "Greška",
    everyone: "Svi",
    exportJson: "Izvezi JSON",
    exportOpml: "Izvezi OPML",
    externalAutoPip: "Vanjski automatski PiP",
    eyeProtectionMode: "Režim zaštite očiju",
    failedProcessingAvatarImage: "Obrada slike avatara nije uspjela.",
    failedSubmittingFeedback: "Slanje povratnih informacija nije uspjelo.",
    failedToGenerateKurowrappedCard: "Generisanje KuroWrapped kartice nije uspjelo.",
    failedToVerifyPin: "Verifikacija PIN-a nije uspjela.",
    fast: "Brzo",
    favoriteCreators: "OMILJENI KREATORI",
    feedbackCategory: "Kategorija povratnih informacija",
    feedbackSavedAdminsCanReviewIt: "Povratne informacije su sačuvane! Admini ih mogu pregledati u Admin panelu.",
    female: "Žensko",
    fill: "Ispuni",
    filterHoldSuspiciousMessages: "Filtriraj i zadrži sumnjive poruke",
    filterBlockedUsers: "Filtriraj blokirane korisnike",
    filterBlockedUsers_2: "Filtriraj blokirane korisnike...",
    filterOpenSourceLicenses: "Filtriraj licence otvorenog koda",
    filterPackages: "Filtriraj pakete...",
    findAnswersToYourQuestionsAbout: "Pronađite odgovore na pitanja o preuzimanju videa",
    fineTuneSpeed01x80x: "Fino podešavanje brzine (0,1x–8,0x)",
    fit: "Prilagodi",
    focusedMidRangeDialogueClarity: "Fokusirana jasnoća dijaloga srednjeg raspona",
    followed: "Praćeno",
    followedUsers: "Praćeni korisnici",
    followingNotifications: "Obavještenja o praćenju",
    fontSize: "Veličina fonta",
    forColorBlindness: "Za daltonizam",
    forConsistentSecurityPrivateVaultShares: "Radi dosljedne sigurnosti, privatni sef dijeli vaš PIN za zaključavanje aplikacije — ne postoji poseban PIN. Omogućite PIN za zaključavanje aplikacije u postavkama računa i sigurnosti prije otvaranja sefa.",
    frameRateFps: "Brzina kadrova (FPS)",
    free: "besplatno",
    full: "Puno",
    fullShareTimestampQrEmbed: "Potpuno dijeljenje, QR vremenske oznake i ugradnja",
    gender: "Spol",
    generateDigestNow: "Generiši sažetak sada",
    gotIt: "Razumijem",
    grayscale: "Sive nijanse",
    greenRedFilter: "Zeleno/crveni filter",
    half: "Pola",
    helpCenterFaq: "Centar za pomoć (FAQ)",
    hideGuide: "Sakrij \"?\" vodič",
    hideFineTune01x80x: "Sakrij fino podešavanje (0,1x–8,0x)",
    hidePlayerControls: "Sakrij kontrole plejera",
    high: "Visoko",
    historyAutoDelete: "Automatsko brisanje historije",
    homepageAutoPlay: "Automatska reprodukcija na početnoj",
    horizontal: "Vodoravno",
    ignore: "Ignoriši",
    imageWatermarkSettings: "Postavke vodenog žiga slike",
    importOpml: "Uvezi OPML",
    inReview: "Na pregledu",
    inAppMini: "Mini unutar aplikacije",
    inAppNotificationBanner: "Baner obavještenja u aplikaciji",
    inAppTopBannerReminders: "Podsjetnici na gornjem baneru u aplikaciji",
    inPlayerShortcutCheatSheet: "Vodič za prečice u plejeru",
    incognitoActive: "Anonimni režim je aktivan",
    incognitoBrowsingMode: "Anonimni režim pregledavanja",
    incorrectAppLockPin: "Pogrešan PIN za zaključavanje aplikacije.",
    incorrectPinOrDoesNotMatch: "Pogrešan PIN ili se ne podudara sa zaključavanjem aplikacije.",
    incorrectPin: "Pogrešan PIN.",
    informationCenter: "Informativni centar",
    installKurotubeApp: "Instalirajte KuroTube aplikaciju",
    interactionNotification: "Obavještenje o interakciji",
    interactionNotifications: "Obavještenja o interakcijama",
    internalAutoPip: "Interni automatski PiP",
    invalidCode: "Nevažeći kod",
    invalidDate: "Nevažeći datum",
    ipLocationDisplay: "Prikaz IP lokacije",
    issueDescription: "Opis problema",
    keepEnabled: "Ostavi omogućeno",
    keepLikedVideosPrivate: "Zadrži lajkovane videe privatnim",
    keepSavedPlaylistsPrivate: "Zadrži sačuvane plejliste privatnim",
    keepSubscriptionsPrivate: "Zadrži pretplate privatnim",
    keyboardShortcuts: "Prečice na tastaturi",
    kidsProfileWeeklyReport: "Sedmični izvještaj dječijeg profila",
    kurotubeRealStatsNoDemoData: "KuroTube • Stvarna statistika (bez demo podataka)",
    kurotubeCertification: "KuroTube certifikacija",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube certifikacija potvrđuje autentične kreatore, originalne kanale i pouzdane partnere.",
    kurotubeLinkDetected: "KuroTube link je otkriven",
    kurotubeLocked: "KuroTube je zaključan",
    kurotubeViewer: "KuroTube preglednik",
    language: "Jezik",
    large: "Veliko",
    largeSubtitles: "Veliki titlovi",
    last7Days: "Posljednjih 7 dana",
    layoutDensity: "Gustoća rasporeda",
    legalHelpAppInfo: "Pravno, pomoć i informacije o aplikaciji",
    like: "Sviđa mi se",
    likes: "Sviđanja",
    listLoop: "Petlja liste",
    liveChat: "Uživo chat",
    liveGiftStickerHighlights: "Istaknuti uživo pokloni i naljepnice",
    liveSensorActive: "Uživo senzor je aktivan",
    liveWatchExpBonus: "EXP bonus za uživo gledanje",
    loadingYourSavedPreferences: "Učitavanje vaših sačuvanih postavki...",
    lock: "Zaključaj",
    lockNow: "Zaključaj sada",
    longPressToSpeedUp: "Dugo pritisnite za ubrzanje",
    loopPlayback: "Ponavljanje reprodukcije",
    low: "Nisko",
    male: "Muško",
    manageNotificationDeliveryForEachSubscribed: "Upravljajte isporukom obavještenja za svaki pretplaćeni kanal.",
    manageSubProfilesAccount: "Upravljajte podprofilima i računom",
    manualBedtimeModeTurnedOff: "Ručni režim spavanja je isključen",
    markerColor: "Boja markera:",
    masterSwitchForReceivingNotifications: "Glavni prekidač za primanje obavještenja",
    maxAvatarSizeIs5Mb: "Maksimalna veličina avatara je 5 MB.",
    medium: "Srednje",
    mentions: "Spominjanja",
    messageBlocklistKeywords: "Ključne riječi blokliste poruka",
    messageReceptionSettings: "Postavke primanja poruka",
    min: "min",
    minDay: "min/dan",
    minutes: "minuta",
    minutes_2: "Minute",
    mirrorFlip: "Zrcalno okretanje",
    mobileDataUsageReminder: "Podsjetnik za korištenje mobilnih podataka",
    morePlaybackSettings: "Više postavki reprodukcije",
    motionAnimations: "Kretanje i animacije",
    motionActive: "Kretanje aktivno",
    mutedPlaybackInFeedsOverWi: "Utišana reprodukcija u feedovima samo preko Wi-Fi",
    never: "Nikad",
    neverMind: "Nema veze",
    newBadges: "Nove značke",
    newFollowers: "Novi pratioci",
    newPasswordMin8Chars: "Nova lozinka (min. 8 znakova)",
    newVersionAvailable: "Dostupna je nova verzija",
    nickname: "Nadimak",
    nicknameMustBe224Characters: "Nadimak mora imati 2–24 znaka.",
    nicknameSaved: "Nadimak je sačuvan",
    no: "Ne",
    noAdditionalPlaylistsAvailable: "Nema dodatnih dostupnih plejlisti.",
    noBlockedAccountsYet: "Još nema blokiranih računa.",
    noKidsProfileConfiguredYetCreate: "Još nije konfigurisan dječiji profil. Kreirajte dječiji podprofil na stranici Profil da pratite sedmične izvještaje za djecu.",
    noLoop: "Bez ponavljanja",
    noMatchingSettingsFound: "Nema pronađenih odgovarajućih postavki.",
    noNotesOrBookmarksSavedYet: "Još nema sačuvanih bilješki ili markera.",
    noPlaylistsInsidePrivateVaultYet: "Još nema plejlisti u privatnom sefu.",
    noRealActivityYet: "Još nema stvarne aktivnosti",
    noValidWebvttSrtTimestampCues: "Nema važećih WebVTT/SRT vremenskih oznaka (format: SS:MM:SS.mmm --> SS:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Još nema videa u privatnom sefu.",
    nonBinary: "Nebinarno",
    normal: "Normalno",
    normalLessDataFasterLoading: "Normalno (manje podataka, brže učitavanje)",
    notInterested: "Ne zanima me",
    notesMarkdown: "Bilješke (Markdown)",
    notesBookmarks: "Bilješke i markeri",
    notifications: "Obavještenja",
    notifyMeAboutActivityFromThe: "Obavijesti me o aktivnosti kanala na koje sam pretplaćen/a",
    notifyMeAboutCommentsAndOther: "Obavijesti me o komentarima i drugim aktivnostima na mom kanalu ili videima",
    notifyMeAboutRepliesLikesAnd: "Obavijesti me o odgovorima, sviđanjima i drugim aktivnostima na moje komentare, te aktivnostima na mojim objavama na drugim kanalima",
    notifyMeOfNewProductUpdates: "Obavijesti me o novim ažuriranjima proizvoda i najavama",
    notifyMeOfPromotionalContentAnd: "Obavijesti me o promotivnom sadržaju i ponudama, poput pogodnosti samo za članove",
    notifyMeOfSuggestedPostsFor: "Obavijesti me o predloženim objavama za moj kanal",
    notifyMeOfVideosIMight: "Obavijesti me o videima koji bi mi se mogli svidjeti na osnovu onoga što gledam",
    notifyMeWhenIReceiveA: "Obavijesti me kada dobijem novu značku",
    notifyMeWhenOthersMentionMy: "Obavijesti me kada drugi spomenu moj kanal",
    notifyMeWhenOthersShareRemix: "Obavijesti me kada drugi dijele, remiksuju ili odgovaraju na moj sadržaj na svojim kanalima",
    notifyMeWithRecommendedTrendsAnd: "Obavijesti me o preporučenim trendovima i načinima kreiranja",
    nowPlaying: "Sada se reprodukuje",
    off: "Isključeno",
    offerAQuickPromptToOpen: "Ponudi brzi upit za otvaranje KuroTube video linkova otkrivenih u vašem međuspremniku.",
    offlineStorage: "Offline pohrana",
    onAndroidThisActionLaunchesOs: "Na Androidu ova radnja direktno otvara postavke obavještenja aplikacije u OS-u. U web pregledniku zatražite dozvolu ispod ili koristite postavke sajta.",
    onVaultItemsAreHiddenFrom: "Uključeno: Stavke sefa su skrivene s Početne, Pretrage, Historije, Plejlisti, Indeksa titlova i Mini plejera.",
    onceEnabledYourCommentsAndReplies: "Nakon uključivanja, vaši komentari i odgovori u sekciji komentara će prikazivati vašu IP lokaciju",
    oneClickAntiHarassment: "Zaštita od uznemiravanja jednim klikom",
    ongoingSafeguarding: "Kontinuirana zaštita",
    onlyDownloadOverWiFiAnd: "Preuzimaj samo preko Wi-Fi i neograničenih mobilnih podataka",
    opacity: "Neprozirnost",
    open: "Otvorite",
    openCreatorStudio: "Otvorite Kreator Studio",
    openKeyboardShortcuts: "Otvorite prečice na tastaturi",
    openKidsWeeklyReportWellbeing: "Otvorite dječiji sedmični izvještaj i dobrobit",
    openPrivateVault: "Otvorite privatni sef",
    openStudyModeBilingualAudioSubs: "Otvorite režim učenja (dvojezični audio/titlovi)",
    openSourceLicenses: "Licence otvorenog koda",
    opensAMiniWindowWhenNavigating: "Otvara mini prozor pri navigaciji na druge stranice u aplikaciji da nastavite reprodukciju videa",
    opmlImported: "OPML je uvezen",
    optOutOfPublicLeaderboards: "Odjavite se s javnih rang listi",
    originalBalancedAudioOutput: "Originalni uravnoteženi audio izlaz",
    other: "Ostalo",
    otherNotifications: "Ostala obavještenja",
    otherSettings: "Ostale postavke",
    otherSubscriptionScheduledReminders: "Ostali podsjetnici za pretplatu/zakazano",
    othersReusingMyContent: "Drugi koji ponovo koriste moj sadržaj",
    parentalControlsKidsMode: "Roditeljska kontrola i dječiji režim",
    parentalPinProtectionIsEnabledEnter: "Roditeljska PIN zaštita je omogućena. Unesite svoj PIN da smanjite ili onemogućite vremenske limite.",
    parentalPinRequirementDisabled: "Zahtjev za roditeljski PIN je onemogućen.",
    passkeyAdded: "Passkey je dodan",
    passkeyUnavailable: "Passkey nije dostupan.",
    passkeyVerificationCancelled: "Verifikacija Passkey-a je otkazana.",
    passkeys: "Passkey-evi",
    passwordChanged: "Lozinka je promijenjena",
    pauseLocalWatchSearchHistoryWhile: "Pauzirajte lokalnu historiju gledanja i pretrage dok pregledavate",
    performanceEngineDataExportImport: "Motor performansi i izvoz/uvoz podataka",
    pictureInPicture: "Slika u slici",
    pictureInPicture_2: "Slika u slici",
    pinProtectionKidsWeeklySummaryAnd: "PIN zaštita, dječiji sedmični sažetak i provođenje vremena za spavanje",
    pinToDisable: "PIN za onemogućavanje",
    pinchToRotateOrZoom: "Stisnite za rotaciju ili zumiranje",
    pipPlayback: "PiP reprodukcija",
    pipSubtitlesAudio: "PiP, titlovi, audio",
    playPauseVideo: "Reprodukuj / pauziraj video",
    playbackFeedback: "Povratne informacije o reprodukciji",
    playbackSettings: "Postavke reprodukcije",
    playbackSpeed: "Brzina reprodukcije",
    playerDanmaku: "Plejer i danmaku",
    playerRemappableKeyboardShortcuts: "Plejer i prečice na tastaturi koje se mogu premapirati",
    playlistAddedToPrivateVault: "Plejlista je dodana u privatni sef.",
    playlistRemovedFromVault: "Plejlista je uklonjena iz sefa.",
    playlists: "Plejliste",
    pleaseEnterADetailedMessageMin: "Unesite detaljnu poruku (min. 8 znakova).",
    pleaseEnterASubjectMin3: "Unesite naslov (min. 3 znaka).",
    pleaseModifyNotificationSettingsForKurotube: "Molimo promijenite postavke obavještenja za KuroTube u Postavkama vašeg uređaja - Obavještenja",
    pleaseSelectAJpegPngOr: "Odaberite JPEG, PNG ili WebP sliku.",
    postSuggestions: "Prijedlozi objava",
    postsWillBeTranslatedIntoYour: "Objave će biti prevedene na vaš odabrani jezik kada je to moguće.",
    preCacheAppUpdatesAndOffline: "Unaprijed keširajte ažuriranja aplikacije i offline pakete radnika samo na nemjerenom Wi-Fi.",
    predictiveFeedPrefetch: "Prediktivno predučitavanje feeda",
    preferAudioDescriptionTrack: "Preferiraj audio opis",
    preferSdhCaptionsDeafHardOf: "Preferiraj SDH titlove (za gluhe/nagluhe)",
    pressAnytimeInTheVideoPlayer: "Pritisnite \"?\" bilo kada u video plejeru da otvorite sve prečice. Kliknite bilo koji red ispod i pritisnite novi taster da premapirate (konflikti se automatski zamjenjuju).",
    pressKey: "Pritisnite taster...",
    privacyVault: "Privatnost i sef",
    privacyPolicy: "Politika privatnosti",
    privateMessageNotifications: "Obavještenja o privatnim porukama",
    privateVault: "Privatni sef",
    privateVaultIsTiedToYour: "Privatni sef je vezan za vaš račun i zaštićen vašim PIN-om za zaključavanje aplikacije.",
    privateVaultLocked: "Privatni sef je zaključan.",
    productUpdates: "Ažuriranja proizvoda",
    profileAvatar: "Avatar profila",
    profileLinkCopied: "Link profila je kopiran",
    profilePhoto: "Fotografija profila",
    profileQrCode: "QR kod profila",
    promotionalContentAndOfferings: "Promotivni sadržaj i ponude",
    promotions: "Promocije",
    promptRemotePlaybackDevice: "Upit za uređaj za daljinsku reprodukciju",
    protanopiaRedWeak: "Protanopija (slabost na crveno)",
    protectAndHideYourSelectedVideos: "Zaštitite i sakrijte svoje odabrane videe i plejliste",
    qrCodeProfile: "QR kod profila",
    queueFlaggedOrSpammyLiveChat: "Stavite označene ili spam uživo poruke chata u red za odobrenje domaćina prije nego se pojave na strimu",
    quickHideFromAllFeeds: "Brzo sakrivanje iz svih feedova",
    quietHoursOn: "Tihi sati: UKLJUČENO",
    reactionManagement: "Upravljanje reakcijama",
    ready: "Spremno",
    realTimeActivityPulse1sInterval: "Uživo puls aktivnosti (interval 1s)",
    realTimeDeviceScreenSensors: "Uživo senzori uređaja i ekrana",
    receiveNotifications: "Primajte obavještenja",
    receiveNotificationsForNewFollowers: "Primate li obavještenja za nove pratioce?",
    recommendPotentiallyInterestingContent: "Preporučite potencijalno zanimljiv sadržaj",
    recommendationsForYou: "Preporuke za vas",
    recommendedDownloads: "Preporučena preuzimanja",
    recommendedVideos: "Preporučeni videi",
    recommendedWaysToCreate: "Preporučeni načini kreiranja",
    redGreenFilter: "Crveno/zeleni filter",
    reduceDownloadQuality: "Smanjite kvalitet preuzimanja",
    reduceSmartDownloadsQuality: "Smanjite kvalitet pametnih preuzimanja",
    reduceVideoQuality: "Smanjite kvalitet videa",
    refresh: "Osvježi",
    regenerateRecoveryCodes: "Regenerišite kodove za oporavak",
    remappablePlayerShortcuts: "Prečice plejera koje se mogu premapirati",
    rememberDanmuToggleStatus: "Zapamti status preklopnika danmu",
    rememberPrefsForChannel: "Zapamti postavke za kanal",
    remindMeToTakeABreak: "Podsjeti me da napravim pauzu",
    remindMeWhenItSTime: "Podsjeti me kada je vrijeme za spavanje",
    reminders: "Podsjetnici",
    remindersBedtimeMode: "Podsjetnici i režim spavanja",
    remove: "Uklonite",
    replies: "Odgovori i @",
    report: "Prijavi",
    reportCommunityAudioTrack: "Prijavi audio zapis zajednice",
    reportCommunitySubtitleTrack: "Prijavi titl zajednice",
    reportThisCommunitySubtitle: "Prijavi ovaj titl zajednice",
    reportThisCommunityTrack: "Prijavi ovaj zapis zajednice",
    requestBrowserNotificationPermission: "Zatražite dozvolu za obavještenja preglednika",
    requireAppPinForTimeContent: "Zahtijevajte PIN aplikacije za premošćivanje vremena/sadržaja",
    reset: "Resetuj",
    resolution: "Rezolucija",
    restoreDefaultKeywords: "Vrati zadane ključne riječi",
    revoke: "Opovrgnite",
    revokeOthers: "Opovrgnite ostale",
    rightBottomOfImage: "Desni donji dio slike",
    role: "Uloga",
    sample: "Uzorak",
    save: "Sačuvaj",
    saveQr: "Sačuvaj QR",
    saved: "Sačuvano",
    saving: "Čuvanje...",
    schedule: "Raspored",
    scheduledDigest: "Zakazani sažetak",
    screen: "Ekran",
    screenshotAttached: "Snimak ekrana je priložen",
    screenshotMustBe5MbOr: "Snimak ekrana mora biti 5 MB ili manji.",
    screenshotQuickSharing: "Brzo dijeljenje snimaka ekrana",
    scrollSpeed: "Brzina skrolanja",
    sdCard: "SD kartica",
    sdCardStorageUsed: "Iskorištena pohrana SD kartice",
    sdhTracksShouldIncludeSoundEffect: "SDH zapisi trebaju uključivati oznake zvučnih efekata [poput ove] ili imena govornika (IME:).",
    searchContentUpdateReminder: "Podsjetnik za ažuriranje sadržaja pretrage",
    searchSettings: "Postavke pretrage",
    searchSettings_2: "Pretražite postavke...",
    seconds: "sekundi",
    secret: "Tajna",
    securityAlertsWarnYouAboutUnrecognized: "Sigurnosna upozorenja vas upozoravaju na neprepoznate prijave, promjene lozinke i promjene 2FA čak i kada je Ne uznemiravaj aktivno. Jeste li sigurni?",
    securityCenter: "Sigurnosni centar",
    seeOriginal: "Pogledajte original",
    seekDuration: "Trajanje premotavanja",
    selectFilter: "Odaberite filter",
    selectQualityForEveryVideo: "Odaberite kvalitet za svaki video",
    selfServiceTools: "Alati za samousluživanje",
    sendDanmu: "Pošalji danmu",
    sending: "Slanje...",
    sensorsWatch: "Senzori i sat",
    sent: "Poslato",
    series: "Serije",
    seriesUpdateReminders: "Podsjetnici za ažuriranja serija",
    serviceNotifications: "Servisna obavještenja",
    session: "Sesija",
    set: "Postavi",
    setAppLockPinInSettings: "Postavite PIN za zaključavanje aplikacije u Postavkama",
    setHowLongYouCanScroll: "Postavite koliko dugo možete skrolati Shorts feed svaki dan",
    setPin: "Postavi PIN",
    setUpTotp2fa: "Postavite TOTP 2FA",
    settings: "Postavke",
    settingsCategories: "Kategorije postavki",
    settingsCategoryNotFound: "Kategorija postavki nije pronađena",
    sfxMasterVolume: "Glavna jačina SFX",
    share: "Podijeli",
    shortBookmarkDescriptionOptional: "Kratak opis markera (opcionalno)...",
    shortSummaryOfYourFeedback: "Kratak sažetak vaših povratnih informacija",
    shortTermProtection: "Kratkoročna zaštita",
    shortsFeedLimit: "Limit Shorts feeda",
    showAQuickShareBarAfter: "Prikaži brzu traku za dijeljenje nakon snimanja kadra videa u plejeru.",
    showHighlightedChatNoticesWhenViewers: "Prikažite istaknuta obavještenja u chatu kada gledaoci dostignu prekretnice KuroCoin poklona ili animiranih naljepnica.",
    showSignLanguagePipOverlayWhen: "Prikaži PiP sloj znakovnog jezika kada je dostupan",
    signIn: "Prijavi se",
    signInRequired: "Potrebna je prijava",
    signInToAccount: "Prijavite se na račun",
    signInToCustomizePerChannel: "Prijavite se da prilagodite upozorenja obavještenja po kanalu.",
    signInToImportSubscriptionsOr: "Prijavite se da uvezete pretplate ili plejliste.",
    signInToManage2faPasskeys: "Prijavite se da upravljate 2FA, passkey-evima i aktivnim sesijama uređaja.",
    signInToManageLinkedIdentities: "Prijavite se da upravljate povezanim identitetima i podprofilima.",
    signInToOpenPrivateVault: "Prijavite se da otvorite privatni sef.",
    signLanguage: "Znakovni jezik",
    signOut: "Odjavi se",
    signOutAccount: "Odjavite račun",
    signedInKurotubeAccountInGood: "Prijavljeni KuroTube račun je u dobrom stanju",
    singleEpisode: "Jedna epizoda",
    singleColumnVideoAutoplay: "Automatska reprodukcija videa u jednoj koloni",
    singleTapDanmuToLikeOr: "Jednim dodirnom danmu da lajkujete ili prijavite",
    sleepReminder: "Podsjetnik za spavanje",
    sleepTimer: "Tajmer za spavanje",
    sleepTimerEndedPlaybackPaused: "Tajmer za spavanje je istekao — reprodukcija je pauzirana.",
    slow: "Sporo",
    small: "Malo",
    smartDigestQuietHoursWebPush: "Pametni sažetak, tihi sati i Web Push",
    snooze10m: "Odgodi 10m",
    social: "Društveno",
    someFeaturesMayNotDisplayOn: "Neke funkcije se možda neće prikazati na ekranu zbog različitih svojstava videa",
    source: "Izvor",
    speed: "Brzina",
    spoilerGuard: "Zaštita od spojlera",
    startPlaybackWhenEnteringVideoDetails: "Započni reprodukciju pri ulazu u detalje videa",
    startTime: "Vrijeme početka",
    startTimeHhMm: "Vrijeme početka (SS:MM)",
    stretch: "Rastegni",
    subject: "Naslov",
    submit: "Pošalji",
    submitEncounteredPlaybackIssuesWeLl: "Prijavite naiđene probleme s reprodukcijom, popravit ćemo ih što prije, mjau~",
    subscriptionReservationNotifications: "Obavještenja o pretplati/rezervaciji",
    subscriptions: "Pretplate",
    subscriptionsExportedAsOpml: "Pretplate su izvezene kao OPML",
    subtitleAiDubbing: "Titlovi i AI sinhronizacija",
    subtitleFeedbackMode: "Režim povratnih informacija o titlovima",
    subtitleRepositioning: "Repozicioniranje titlova",
    subtitleSettings: "Postavke titlova",
    subtitles: "Titlovi",
    subtitlesSdhAccessibilityTracks: "Titlovi, SDH i zapisi pristupačnosti",
    suggestVideosIMightLikeTo: "Predložite videe koji bi mi se mogli svidjeti na TV-u.",
    supporterRanksLevelBadges: "Rangovi podržavalaca i značke nivoa",
    surfaceColor: "Boja površine",
    switchBetweenHalfFullScreenPlayer: "Prebacujte između pola / punog ekrana plejera putem žiroskopa",
    switchProfileVerifyIdentityOrManage: "Promijenite profil, verifikujte identitet ili upravljajte statusom računa",
    takoMascotAnimations: "Tako animacije maskote",
    tapDanmuToLikeCopyEtc: "Dodirnite danmu da lajkujete, kopirate, itd.",
    tapHereToManageNotificationSettings: "Dodirnite ovdje da upravljate postavkama obavještenja za svaki pretplaćeni kanal",
    tappingHomeButtonWhileWatchingContinues: "Dodirivanje dugmeta Početna tokom gledanja nastavlja reprodukciju u minijaturnom plejeru iznad drugih aplikacija",
    termsOfService: "Uslovi korištenja",
    textSizeScaling: "Skaliranje veličine teksta",
    thatNicknameIsAlreadyTaken: "Taj nadimak je već zauzet.",
    themeStudioAa451: "Studio tema (AA 4,5:1 zaštita kontrasta)",
    timer: "Tajmer",
    today: "Danas",
    todaySScreenWatchTime24: "Današnje vrijeme ekrana i gledanja (24 sata)",
    toggleCaptions: "Uključi/isključi titlove",
    toggleDanmaku: "Uključi/isključi danmaku",
    toggleDanmu: "Uključi/isključi danmu",
    toggleFullscreen: "Uključi/isključi puni ekran",
    toggleMute: "Uključi/isključi zvuk",
    toggleTheaterMode: "Uključi/isključi pozorišni režim",
    top: "Vrh",
    topSafeZones: "Najbolje sigurne zone",
    topZones: "NAJBOLJE ZONE",
    totalWatchTimeReal: "UKUPNO VRIJEME GLEDANJA (STVARNO)",
    totpCodeToDisable: "TOTP kod za onemogućavanje",
    totpDisabled: "TOTP je onemogućen.",
    totpEnabled: "TOTP je omogućen!",
    touchTargetSize: "Veličina dodirne mete",
    translationSubtitles: "Prijevod i titlovi",
    triggersKuroMascotBreakSuggestionsDuring: "Pokreće Kuro prijedloge za pauzu maskote tokom kontinuiranog gledanja",
    tritanopiaBlueWeak: "Tritanopija (slabost na plavo)",
    turnOff: "Isključi",
    turnOffAccountSecurityNotification: "Isključiti obavještenje o sigurnosti računa?",
    turnOffBedtimeModeNow: "Isključi režim spavanja sada",
    twoFingerDoubleTapToToggle: "Dvaput dodirnite s dva prsta da uključite/isključite danmu",
    uiSoundEffectsKawaiiSfx: "Zvučni efekti UI (Kawaii SFX)",
    uidCopied: "UID je kopiran",
    ultraHd: "Ultra HD",
    unblock: "Odblokiraj",
    unblockAll: "Odblokiraj sve",
    unfollowedUserMessageAlerts: "Upozorenja za poruke korisnika koje ne pratite",
    unlockWithPasskey: "Otključaj s Passkey-em",
    unset: "Nije postavljeno",
    untitledPlaylist: "Plejlista bez naslova",
    updatePassword: "Ažuriraj lozinku",
    updateReadyReloadToApply: "Ažuriranje je spremno — ponovo učitajte da primijenite!",
    updateRemindersForFollowedCreators: "Podsjetnici za ažuriranja praćenih kreatora",
    updates: "Ažuriranja",
    uploadAJpegPngOrWebp: "Otpremite JPEG, PNG ili WebP fotografiju (maks. 5 MB). Možete je izrezati prije čuvanja.",
    uploadOverWiFiOnly: "Otpremaj samo preko Wi-Fi",
    uploadServiceNotification: "Obavještenje o servisu otpremanja",
    useJpegPngOrWebpScreenshot: "Koristite JPEG, PNG ili WebP snimak ekrana.",
    useSdCard: "Koristi SD karticu",
    used: "iskorišteno",
    usedForAgeRestrictedContentVerification: "Koristi se za verifikaciju sadržaja s dobnim ograničenjem.",
    valueAddedServiceNotifications: "Obavještenja o uslugama s dodanom vrijednošću",
    vaultQuickHideEnabled: "Brzo sakrivanje sefa je omogućeno",
    vaultWillAutomaticallyRelockWhenYou: "Sef će se automatski ponovo zaključati kada napustite ovu stranicu ili promijenite aplikaciju.",
    verificationUnderReview: "Verifikacija na pregledu",
    verified: "Verifikovano",
    verifiedCreatorAccount: "Verifikovani račun kreatora",
    verify: "Verifikuj",
    verifyParentalAppLockPin: "Verifikujte roditeljski / PIN za zaključavanje aplikacije",
    verifying: "Verifikacija...",
    vertical: "Vertikalno",
    videoAddedToPrivateVault: "Video je dodan u privatni sef.",
    videoNotes: "Bilješke o videu",
    videoQualityOnMobileNetworks: "Kvalitet videa na mobilnim mrežama",
    videoQualityOnWiFi: "Kvalitet videa na Wi-Fi",
    videoRemovedFromVault: "Video je uklonjen iz sefa.",
    videoShareCode: "Kod za dijeljenje videa",
    videoSourceDisplaySupportCheck: "Provjera podrške za izvor videa i prikaz",
    videos: "videa",
    videos_2: "Videa",
    volumeNormalization: "Normalizacija jačine",
    warmLowFrequencyPunch: "Topli udar niskih frekvencija",
    watch: "Gledaj",
    watchLater: "Gledaj kasnije",
    watchOnTv: "Gledaj na TV-u",
    watchOnTvAlerts: "Upozorenja za gledanje na TV-u",
    watchTimeStatistics: "Statistika vremena gledanja",
    watched: "Odgledano",
    watchedThisWeek: "Odgledano ove sedmice",
    watchedToday: "Odgledano danas",
    watermarkLivePreview: "Uživo pregled vodenog žiga",
    week: "Sedmica",
    weeklyTotal: "Sedmični ukupno",
    whenAutoplayIsEnabledASuggested: "Kada je automatska reprodukcija omogućena, predloženi video će se automatski reproducirati sljedeći.",
    whenEnabledNoPushNotificationsWill: "Kada je omogućeno, neće se primati push obavještenja tokom sati Ne uznemiravaj",
    whenEnabledSuspectedHarassmentAndInappropriate: "Kada je omogućeno, sumnjivo uznemiravanje i neprimjereni razgovori će se automatski blokirati",
    whenEnabledWatermarksWillBeAdded: "Kada je omogućeno, vodeni žigovi će se dodavati slikama objavljenim u dinamici i komentarima",
    whenEnabledYouWillReceivePush: "Kada je omogućeno, primat ćete push obavještenja dok koristite aplikaciju",
    whetherToReceiveNotificationsForLikes: "Da li primati obavještenja za sviđanja i slične radnje",
    whoCanPostComments: "Ko može objavljivati komentare",
    whoCanPostDanmu: "Ko može objavljivati danmu",
    whoCanSendPrivateMessages: "Ko može slati privatne poruke",
    wiFiOnly: "Samo Wi-Fi",
    writeAShortBioOrAnime: "Napišite kratku biografiju ili anime citat...",
    yes: "Da",
    youAppearOfflineChangesAreSaved: "Izgleda da ste offline. Promjene se čuvaju lokalno i čekaju sinhronizaciju kada se ponovo povežete.",
    youAreOnTheLatestVersion: "Na najnovijoj ste verziji (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Još se niste pretplatili ni na jedan kanal.",
    youWillReceiveNotificationsForComments: "Primat ćete obavještenja za komentare, danmu (bullet komentar), itd. od ovih ljudi",
    yourChannel: "Vaš kanal",
    yourScheduledDailyDigestIsReady: "Vaš zakazani dnevni sažetak je spreman u Obavještenjima.",
    zoom: "Zumiranje",
    zoomToFillScreen: "Zumiraj da ispuniš ekran",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Radnja potvrđena!",
    audioEchoWarning: "Upozorenje na audio eho",
    closeContributionModal: "Zatvori modal doprinosa",
    closeFeedDialog: "Zatvori dijalog feeda",
    closeModal: "Zatvori modal",
    closeOpmlImportModal: "Zatvori modal za uvoz OPML",
    closeShareDialog: "Zatvori dijalog dijeljenja",
    confirmKurotubeAction: "Potvrdite KuroTube radnju",
    deleteDocument: "Obriši dokument",
    deleteEmail: "Obriši e-poštu",
    deleteVocabulary: "Obriši rječnik",
    deviceStorageQuotaIsFullDelete: "Kvota pohrane uređaja je puna. Obrišite lokalne videe ili stara preuzimanja i pokušajte ponovo.",
    dialog: "Dijalog",
    documentDeleted: "Dokument je obrisan",
    emailDeleted: "E-pošta je obrisana",
    externalLinkWarning: "Upozorenje o vanjskom linku",
    failedToRemoveVideo: "Uklanjanje videa nije uspjelo.",
    highlightVoteRemoved: "Glas za istaknuto je uklonjen.",
    noteDeleted: "Bilješka je obrisana",
    openDemoModal: "Otvorite demo modal",
    overlaysModalDrawerToastSystem: "Sistem slojeva, modala, ladice i tosta:",
    passkeyRegistrationWasCancelledOrFailed: "Registracija Passkey-a je otkazana ili nije uspjela.",
    removeFromPlaylist: "Ukloni iz plejliste",
    removedFromSaved: "Uklonjeno iz sačuvanih",
    signInToCancelATime: "Prijavite se da otkažete vremensku kapsulu.",
    signInToDeleteClips: "Prijavite se da obrišete isječke.",
    signInToDeleteComments: "Prijavite se da obrišete komentare.",
    signInToRemoveYourVote: "Prijavite se da uklonite svoj glas.",
    takoAlwaysMakesSureDialogsLook: "Tako se uvijek pobrine da dijalozi izgledaju uredno na mobilnim i tablet uređajima!",
    takoNoticedAnUnexpectedIssueLoading: "Tako je primijetio neočekivani problem pri učitavanju ovog prikaza. Koristite radnje ispod za oporavak.",
    thisIsAKurotubeModalDialog: "Ovo je KuroTube modal dijalog s glatkom 60FPS spring animacijom, zaključavanjem skrolanja i dosljednim rasporedom dugmadi.",
    videoRemovedFromPlaylist: "Video je uklonjen iz plejliste.",
    vocabularyDeleted: "Rječnik je obrisan.",
    warningQualityLoweredDueToNetwork: "Upozorenje: Kvalitet je snižen zbog mreže!",
    youDoNotHavePermissionTo: "Nemate dozvolu da otkažete ovu vremensku kapsulu.",
    youDoNotHavePermissionTo_2: "Nemate dozvolu da obrišete ovaj komentar.",
  },
  notifications: {
    simulate: "+ Simuliraj",
    allNotificationsCleared: "Sva obavještenja su očišćena",
    allNotificationsMarkedAsRead: "Sva obavještenja su označena kao pročitana",
    allWatchActivityAndCreatorUpdates: "Sva aktivnost gledanja i ažuriranja kreatora će se pojaviti ovdje.",
    browserNotificationPermissionIsDeniedEnable: "Dozvola za obavještenja preglednika je odbijena. Omogućite je u postavkama sajta preglednika.",
    building: "Izgradnja...",
    bundleIntoDigest: "Spoji u sažetak",
    clearAll: "Očisti sve",
    clearNotifications: "Očisti obavještenja",
    clearSearch: "Očisti pretragu",
    digestIsCurrentlyPausedOrSnoozed: "Sažetak je trenutno pauziran ili odgođen.",
    digestSnoozedFor2Hours: "Sažetak je odgođen na 2 sata.",
    hideThisNotification: "Sakrij ovo obavještenje",
    items: "stavki",
    justNow: "Upravo sada",
    loadingMoreNotifications: "Učitavanje više obavještenja...",
    localNotificationPermissionIsAvailableBut: "Dozvola za lokalna obavještenja je dostupna, ali VAPID / FCM pozadinski push nije konfigurisan u ovom lokalnom runtime-u — udaljeni pozadinski push kada je zatvoreno zahtijeva serversko postavljanje.",
    markAllAsRead: "Označi sve kao pročitano",
    markAsUnread: "Označi kao nepročitano",
    moveToDigest: "Premjesti u sažetak",
    muteChannel: "Utišaj kanal",
    newText: "novo",
    newEpisodes: "novih epizoda",
    newNotificationReceived: "Primljeno je novo obavještenje!",
    newVideos: "novih videa",
    noMatchingResults: "Nema odgovarajućih rezultata",
    noUnreadNotifications: "Nema nepročitanih obavještenja",
    notificationHidden: "Obavještenje je skriveno",
    notificationOptions: "Opcije obavještenja",
    notificationRemoved: "Obavještenje je uklonjeno",
    notificationSettings: "Postavke obavještenja",
    notificationsCleared: "Obavještenja su očišćena",
    openFull: "Otvorite puno →",
    optionsMenu: "Meni opcija",
    priority: "Prioritet",
    priority_2: "Prioritet: ",
    quietHoursActive: "Tihi sati su aktivni",
    quietHoursFormatMustBeHh: "Format tihih sati mora biti SS:mm (00:00 - 23:59).",
    readAll: "Pročitaj sve",
    removeChannelPriority: "Ukloni prioritet kanala",
    removePriority: "Ukloni prioritet",
    searchNotifications: "Pretraži obavještenja",
    searchNotifications_2: "Pretražite obavještenja...",
    signInToSaveChannelRules: "Prijavite se da sačuvate pravila kanala.",
    signInToYourAccountTo: "Prijavite se na svoj račun da sačuvate postavke obavještenja.",
    simulateIncomingNotification: "Simulirajte dolazno obavještenje",
    smartDigest: "Pametni sažetak",
    snooze2h: "Odgodi 2h",
    tapToCollapse: "Dodirnite da sažmete",
    thisBrowserAndroidWebviewDoesNot: "Ovaj preglednik / Android WebView ne podržava Web Notification API. Upozorenja će i dalje biti isporučena u vaša obavještenja u aplikaciji.",
    unread: "Nepročitano",
    viewAllNotifications: "Pogledajte sva obavještenja",
    watchNow: "Gledajte sada",
    webPushIsReadyToReceive: "Web Push je spreman za primanje obavještenja kada je dozvoljen.",
  },
  states: {
    aBExperimentNotFound: "A/B eksperiment nije pronađen.",
    aBVariantNotFound: "A/B varijanta nije pronađena.",
    clipNotFoundOrHiddenBy: "Isječak nije pronađen ili ga je skrila moderacija.",
    commentOrPhotoCannotBeEmpty: "Komentar ili fotografija ne mogu biti prazni.",
    componentFailedToLoad: "Učitavanje komponente nije uspjelo",
    danmakuTextCannotBeEmpty: "Tekst danmakua ne može biti prazan.",
    deviceIsStillOfflineCheckWi: "Uređaj je i dalje offline. Provjerite Wi-Fi ili avionski režim.",
    duetRecordingFileIsEmptyOr: "Datoteka snimka dueta je prazna ili još nije snimljena.",
    emptyFile0BytesPleaseChoose: "Prazna datoteka (0 bajtova). Odaberite važeću video datoteku.",
    failedToChangeRole: "Promjena uloge nije uspjela",
    failedToCopyJson: "Kopiranje JSON-a nije uspjelo",
    failedToDownloadFeed: "Preuzimanje feeda nije uspjelo.",
    failedToExportData: "Izvoz podataka nije uspio: ",
    failedToJoinVoiceChat: "Pridruživanje glasovnom chatu nije uspjelo.",
    failedToLoadBundledDemoVideo: "Učitavanje priloženog demo videa nije uspjelo",
    failedToLoadImageForCompression: "Učitavanje slike za kompresiju nije uspjelo",
    failedToLoadVideoSegment: "Učitavanje segmenta videa nije uspjelo!",
    failedToLoadXmlFeed: "Učitavanje XML feeda nije uspjelo.",
    failedToOpenMicrophone: "Otvaranje mikrofona nije uspjelo.",
    failedToPublishReactionDuet: "Objavljivanje Reaction dueta nije uspjelo.",
    failedToReadOpmlFile: "Čitanje OPML datoteke nije uspjelo.",
    failedToRecordCardReview: "Snimanje pregleda kartice nije uspjelo.",
    failedToRunOpmlImport: "Pokretanje uvoza OPML nije uspjelo.",
    failedToSubmitContribution: "Slanje doprinosa nije uspjelo.",
    failedToSubmitHighlightVote: "Slanje glasa za istaknuto nije uspjelo.",
    failedToSubmitReportPleaseSign: "Slanje prijave nije uspjelo. Prvo se prijavite.",
    failedToSubmitSuggestion: "Slanje prijedloga nije uspjelo.",
    failedToUpdatePlaylist: "Ažuriranje plejliste nije uspjelo",
    failedToVote: "Glasanje nije uspjelo.",
    inboxEmpty: "Inbox je prazan",
    inputWithError: "Unos s greškom",
    interactiveEventNotFoundForThis: "Interaktivni događaj nije pronađen za ovaj video.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube je dizajniran s 60FPS performansama, izolacijom Error Boundary, višejezičnom podrškom i responzivnim rasporedima na telefonima, tabletima, desktopima i ultraširokim ekranima.",
    loadingOembed: "Učitavanje oEmbed...",
    loadingPlaylists: "Učitavanje plejlisti...",
    loadingTopicPosts: "Učitavanje objava o temi...",
    loadingXmlFeed: "Učitavanje XML feeda...",
    loadingYourStudyDeck: "Učitavanje vašeg špila za učenje...",
    loading: "Učitavanje...",
    noCommunityMarkerSuggestionsForThis: "Još nema prijedloga markera zajednice za ovaj video.",
    noMomentClipsForThisEpisode: "Još nema isječaka trenutaka za ovu epizodu",
    noNotesOrBookmarksYet: "Još nema bilješki ili markera",
    noPasskeysRegisteredOnThisAccount: "Još nema registrovanih Passkey-eva na ovom računu.",
    noPublicItemsAvailableForThis: "Još nema javnih stavki dostupnih za ovaj feed.",
    noSavedPlaylistsYetCreateYour: "Još nema sačuvanih plejlisti. Kreirajte svoju prvu plejlistu ispod.",
    noSavedVocabularyYet: "Još nema sačuvanog rječnika",
    noVideosFromFollowedChannelsYet: "Još nema videa s praćenih kanala",
    noVideosInDatabaseYet: "Još nema videa u bazi podataka",
    noteContentOrBookmarkLabelCannot: "Sadržaj bilješke ili oznaka markera ne mogu biti prazni.",
    offlineModeNoInternetConnectionShowing: "Offline režim — nema internet veze. Prikazuju se sačuvani lokalni podaci.",
    originalSourceVideoNotFound: "Originalni izvorni video nije pronađen.",
    playlistNameCannotBeEmpty: "Naziv plejliste ne može biti prazan.",
    playlistNotFound: "Plejlista nije pronađena.",
    schemaValidationFailed: "Validacija šeme nije uspjela",
    sourceVideoNotFound: "Izvorni video nije pronađen.",
    studyCardNotFound: "Kartica za učenje nije pronađena.",
    suggestionNotFound: "Prijedlog nije pronađen.",
    thisPlaylistHasNoVideosYet: "Ova plejlista još nema videa.",
    timeCapsuleCommentCannotBeEmpty: "Komentar vremenske kapsule ne može biti prazan.",
    timeCapsuleNotFound: "Vremenska kapsula nije pronađena.",
    uploadingContribution: "Otpremanje doprinosa...",
    useVideoOptionsToDownloadOffline: "Koristite opcije videa da preuzmete offline.",
    userSessionNotFound: "Korisnička sesija nije pronađena.",
    vocabularyEntryNotFound: "Unos u rječnik nije pronađen.",
    wordOrPhraseCannotBeEmpty: "Riječ ili fraza ne mogu biti prazne.",
  },
  player: {
    follow: "+ Prati",
    msg_1DayAgo: "prije 1 dan",
    about: "O kanalu",
    active: "aktivno",
    adaptsToVideoSourceResolutionScreen: "Prilagođava se rezoluciji izvora videa i ekranu",
    advanceLyrics025Seconds: "Pomakni tekst pjesme 0,25 sekundi unaprijed",
    audioDubbingTrack: "Audio zapis sinhronizacije",
    audioModeActive: "Audio režim je aktivan",
    audioTrackChanged: "Audio zapis je promijenjen.",
    authenticationRequired: "Potrebna je autentifikacija.",
    backToHome: "Nazad na početnu",
    backToMenu: "Nazad na meni",
    backgroundPlay: "Reprodukcija u pozadini",
    backgroundPlayDisabled: "Reprodukcija u pozadini je onemogućena",
    backgroundPlayEnabled: "Reprodukcija u pozadini je omogućena",
    beTheFirstToComment: "Budite prvi koji će komentarisati!",
    beTheFirstToSuggest: "Budite prvi koji će predložiti",
    bedtimeModeActiveAutoplayPaused: "Režim spavanja je aktivan — automatska reprodukcija je pauzirana.",
    best560SecondHighlightMomentsStraight: "Najbolji istaknuti trenuci od 5–60 sekundi direktno iz nativnog plejera",
    bookmarkSaved: "Marker je sačuvan!",
    brightness: "Svjetlina",
    browserWirelessDisplayPickerAvailable: "Birač bežičnog prikaza preglednika je dostupan.",
    bufferingVideo: "Baferovanje videa",
    by: "od",
    canvasStreamIsNotSupportedOn: "Canvas strim nije podržan na ovom uređaju.",
    captionFileIsInvalidAndCould: "Datoteka titlova je nevažeća i nije se mogla u potpunosti parsirati.",
    cardTitleEGCharacterName: "Naslov kartice (npr. ime lika, naslov OST...)",
    castTargetPromptCompleted: "Upit za cilj cast-a je završen.",
    cellularNetworkDetectedChoosePlaybackQuality: "Otkrivena je mobilna mreža — odaberite kvalitet reprodukcije.",
    character: "Lik",
    checkingAudioDubbingTracks: "Provjera audio zapisa sinhronizacije...",
    clearScreen: "Očisti ekran",
    clearSearch: "Očisti pretragu",
    clearXRaySearch: "Očisti X-Ray pretragu",
    clipContainsSpoilers: "Isječak sadrži spojlere",
    clipDeleted: "Isječak je obrisan.",
    clipLinkCopiedToClipboard: "Link isječka je kopiran u međuspremnik!",
    clip: "Isječak:",
    clippedBy: "Isjekao/la",
    closeCard: "Zatvori karticu",
    closeComments: "Zatvori komentare",
    closeDescription: "Zatvori opis",
    closeDetails: "Zatvori detalje",
    closeEndScreen: "Zatvori završni ekran",
    closeFeedback: "Zatvori povratne informacije",
    closeLyricsPanel: "Zatvori panel teksta pjesme",
    closeMenu: "Zatvori meni",
    closeMiniplayer: "Zatvori mini plejer",
    closeSignLanguageWindow: "Zatvori prozor znakovnog jezika",
    closeXRay: "Zatvori X-Ray",
    commentDeleted: "Komentar je obrisan",
    commentPosted: "Komentar je objavljen!",
    commentReported: "Komentar je prijavljen",
    communityClips: "Isječci zajednice",
    communityTrackContributors: "Doprinosioci zapisa zajednice",
    containsSpoiler: "Sadrži spojler",
    containsSpoilers: "Sadrži spojlere",
    contributionsHub: "Centar doprinosa →",
    copyFailed: "Kopiranje nije uspjelo",
    createShortNow: "Kreiraj Short sada",
    creatorAuthenticationRequired: "Potrebna je autentifikacija kreatora.",
    creatorsCanUploadLrcEnhancedLrc: "Kreatori mogu otpremiti .LRC, poboljšani LRC (<mm:ss.xx>) ili .VTT datoteke putem Studio upravitelja zapisa.",
    dailyShortsLimitReached: "Dnevni limit Shortsa je dostignut",
    danmakuIsDisabledByTheCreator: "Danmaku je onemogućio kreator.",
    danmuColor: "Boja danmu:",
    danmuCopied: "Danmu je kopiran",
    danmuDisabled: "Danmu je onemogućen",
    danmuLiked: "Danmu se sviđa",
    danmuPosted: "Danmu je objavljen!",
    danmuReported: "Danmu je prijavljen",
    danmuSent: "Danmu je poslat!",
    danmuUnliked: "Danmu više se ne sviđa",
    defaultView: "Zadani prikaz",
    delayLyrics025Seconds: "Odgodi tekst pjesme 0,25 sekundi",
    describeTypoTranslationFixOrTiming: "Opišite grešku u kucanju, ispravku prijevoda ili pomak vremena...",
    describeYourFeedbackOrIssue: "Opišite svoje povratne informacije ili problem...",
    dislike: "Ne sviđa mi se",
    dismissReminder: "Odbaci podsjetnik",
    donTRecommendThisChannel: "Ne preporučuj ovaj kanal",
    downloadBlockedWiFiOnlyDownload: "Preuzimanje je blokirano: politika preuzimanja samo preko Wi-Fi je aktivna na mobilnoj mreži.",
    editedApprovedByOwner: "Uređeno i odobreno od vlasnika.",
    embedUnavailable: "Ugradnja nije dostupna",
    embeddingIsNotAllowedForThis: "Ugradnja nije dozvoljena za ovaj video.",
    endS: "Kraj (s)",
    endSeconds: "Kraj (sekunde)",
    endScreenRecommendations: "Preporuke završnog ekrana",
    endTimeMustBeGreaterThan: "Vrijeme završetka mora biti veće od vremena početka.",
    enterParentalPin: "Unesite roditeljski PIN",
    errorLoadingMedia: "Greška pri učitavanju medija.",
    exitFullscreen: "Izađi iz punog ekrana",
    exitFullscreenKaraokeView: "Izađi iz karaoke prikaza preko cijelog ekrana",
    expandPlayer: "Proširi plejer",
    factDescriptionOrContextForThis: "Opis činjenice ili kontekst za ovu vremensku oznaku...",
    failedSendingFeedback: "Slanje povratnih informacija nije uspjelo",
    failedToCancelTimeCapsule: "Otkazivanje vremenske kapsule nije uspjelo.",
    failedToCaptureVideoFrame: "Snimanje kadra videa nije uspjelo.",
    failedToCreateScreenshotImageFile: "Kreiranje datoteke slike snimka ekrana nije uspjelo.",
    failedToDeleteClip: "Brisanje isječka nije uspjelo.",
    failedToLoadEmbedPlayer: "Učitavanje ugrađenog plejera nije uspjelo.",
    failedToLoadLyricsFile: "Učitavanje datoteke teksta pjesme nije uspjelo.",
    failedToLoadLyricsTrack: "Učitavanje zapisa teksta pjesme nije uspjelo.",
    failedToLoadShortVideo: "Učitavanje Short videa nije uspjelo",
    failedToPostComment: "Objavljivanje komentara nije uspjelo",
    failedToRecordVideoLoop: "Snimanje video petlje nije uspjelo.",
    failedToRestartInteractiveStoryPath: "Ponovno pokretanje interaktivne putanje priče nije uspjelo.",
    failedToSaveNote: "Čuvanje bilješke nije uspjelo.",
    failedToSaveOffline: "Čuvanje offline nije uspjelo",
    failedToScheduleTimeCapsule: "Zakazivanje vremenske kapsule nije uspjelo.",
    failedToSendXRaySuggestion: "Slanje X-Ray prijedloga nije uspjelo.",
    failedToUpdateTimeCapsule: "Ažuriranje vremenske kapsule nije uspjelo.",
    featuredClip: "Istaknuti isječak",
    follow_2: "Prati",
    followYourFavoriteCreatorsSoTheir: "Pratite svoje omiljene kreatore tako da se njihovi kratki videi pojave na ovoj kartici.",
    followers: "Pratioci",
    following: "Praćenje",
    frameSavedToDevice: "Kadar je sačuvan na uređaj.",
    fullscreen: "Puni ekran",
    fullscreenKaraokeMode: "Karaoke režim preko cijelog ekrana",
    fullscreenKaraokeMode_2: "Karaoke režim preko cijelog ekrana",
    hiddenFromRecommendations: "Skriveno iz preporuka",
    highlights: "Istaknuto",
    highlightsReelFinishedPlaying: "Reprodukcija istaknutih trenutaka je završila.",
    includeActiveSubtitleOverlay: "Uključi aktivni sloj titlova",
    instrumentalMode: "Instrumentalni režim",
    instrumentalUnavailable: "Instrumental nije dostupan",
    invalidCaptionFile: "Nevažeća datoteka titlova:",
    invalidVideoId: "Nevažeći ID videa.",
    invalidXRayCardCategory: "Nevažeća kategorija X-Ray kartice.",
    invalidXRayCardImageUrl: "Nevažeći URL slike X-Ray kartice.",
    jumpTo: "Skoči na",
    kurotubeClip: "KuroTube isječak",
    likeClip: "Sviđa mi se isječak",
    likeShort: "Sviđa mi se Short",
    linkCopiedToClipboard: "Link je kopiran u međuspremnik",
    linkMustBeAValidHttp: "Link mora biti važeći http(s) URL ili interna ruta (/watch/...).",
    loadingAndParsingLyrics: "Učitavanje i parsiranje teksta pjesme...",
    loadingKurotubeEmbedPlayer: "Učitavanje KuroTube ugrađenog plejera...",
    loadingKurotubeShorts916: "Učitavanje KuroTube Shortsa 9:16...",
    loadingSubtitleLanguages: "Učitavanje jezika titlova...",
    loadingVideo: "Učitavanje videa...",
    locationSetting: "Lokacija / postavka",
    lockScreen: "Zaključaj ekran",
    lockedTapLock: "Zaključano • Dodirnite katranac",
    loopMax5s: "Petlja (maks. 5s)",
    loopDuration: "Trajanje petlje",
    loopThisLine: "Ponavljaj ovu liniju:",
    lyrics: "Tekst pjesme",
    lyricsFileContentIsEmptyOr: "Sadržaj datoteke teksta pjesme je prazan ili nečitljiv.",
    lyricsFormatWarnings: "Upozorenja o formatu teksta pjesme",
    manageTimeSettings: "Upravljajte postavkama vremena",
    markDanmuAsSpoiler: "Označi danmu kao spojler",
    markdownNoteSaved: "Markdown bilješka je sačuvana!",
    markedAsNotInterested: "Označeno kao Ne zanima me",
    mediarecorderRecordingIsNotSupportedOn: "Snimanje MediaRecorder-a nije podržano u ovom pregledniku.",
    minimizeToMiniplayer: "Minimiziraj u mini plejer",
    musicOst: "Muzika / OST",
    newText: "Novo",
    nextEpisode: "Sljedeća epizoda",
    noCastDevicesFoundOnCurrent: "Nema pronađenih Cast uređaja na trenutnoj mreži.",
    noClipsPublishedYet: "Još nema objavljenih isječaka",
    noInstrumentalAudioTrackProvidedBy: "Kreator nije dostavio instrumentalni audio zapis.",
    noLiveShortsRightNow: "Trenutno nema uživo Shortsa",
    noLyricsTrackYet: "Još nema zapisa teksta pjesme",
    noMessagesInTheWaitingRoom: "Još nema poruka u čekaonici. Pozdravite kreatora i ostale gledaoce!",
    noNativeCastReceiverAvailableIn: "U ovom WebView-u nema dostupnog nativnog Cast prijemnika.",
    noShortsFromFollowedChannelsYet: "Još nema Shortsa s praćenih kanala",
    noSyncedLyricsHaveBeenAdded: "Još nema dodanih sinhronizovanih tekstova pjesama za ovaj video.",
    noValidTimestampedLyricLinesFound: "Nema pronađenih važećih vremenski označenih linija teksta pjesme u ovom zapisu.",
    noXRayCardsMatchYour: "Nijedna X-Ray kartica se ne podudara s vašim filterom.",
    notInterested: "Ne zanima me",
    noteTheCreatorHasNotUploaded: "Napomena: Kreator još nije otpremio poseban instrumentalni audio zapis za ovaj video.",
    nowShowing: "SADA SE PRIKAZUJE",
    onlyTheVideoOwnerCanEdit: "Samo vlasnik videa može uređivati zvanične X-Ray kartice.",
    onlyTheVideoOwnerCanModerate: "Samo vlasnik videa može moderirati prijedloge X-Ray kartica.",
    openAnyVideoAndPressThe: "Otvorite bilo koji video i pritisnite dugme Isječak u plejeru da izrežete segment od 5–60 sekundi.",
    openSourceVideo: "Otvorite izvorni video",
    original: "Original",
    originalAudio: "Originalni audio",
    originalAudio_2: "Originalni audio",
    originalBy: "Original od ",
    originalVideo: "Originalni video",
    originalVideoResolutionStream: "Strim originalne rezolucije videa",
    ownerDisabledCapturesForThisVideo: "Vlasnik je onemogućio snimanje za ovaj video.",
    pauseVideo: "Pauziraj video",
    pictureInPictureIsDisabledIn: "Slika u slici je onemogućena u postavkama reprodukcije.",
    pictureInPictureUnavailable: "Slika u slici nije dostupna",
    playClipSegment: "Reprodukuj segment isječka",
    playShort: "Reprodukuj Short",
    playVideo: "Reprodukuj video",
    playbackEnded: "Reprodukcija je završila.",
    playbackFeedbackSubmitted: "Povratne informacije o reprodukciji su poslate!",
    playbackPosition: "Pozicija reprodukcije",
    playerSettings: "Postavke plejera",
    playingVideo: "Reprodukcija videa.",
    position: "Pozicija",
    premiereLive: "Premijera uživo",
    premiereWaitingRoom: "ČEKAONICA PREMIJERE",
    preparingMedia: "Priprema medija...",
    quickShare: "Brzo dijeljenje",
    readyToScanForRemotePlayback: "Spremno za skeniranje za daljinsku reprodukciju / vanjski ekran.",
    recordedLoopOutputIsEmptyEnsure: "Izlaz snimljene petlje je prazan. Provjerite da se video reprodukuje i da podržava CORS.",
    reference: "Referenca",
    rejectedByVideoOwner: "Odbijeno od vlasnika videa.",
    releaseToMinimize: "Otpustite da minimizirate",
    resetLyricsOffset: "Resetuj pomak teksta pjesme",
    resizeSignLanguageWindow: "Promijenite veličinu prozora znakovnog jezika",
    restart: "Ponovo pokreni",
    retakeFrame: "Ponovo snimi kadar",
    revealClip: "Otkrij isječak",
    revealVideo: "Otkrij video",
    sceneXRay: "X-Ray scene",
    scheduledPremiere: "Zakazana premijera:",
    screenLockedTapLockToUnlock: "Ekran je zaključan. Dodirnite katranac da otključate.",
    screenshotFrame: "Snimak kadra",
    screenshotQuickSharingIsActive: "Brzo dijeljenje snimaka ekrana je aktivno",
    searchCharactersVoiceActorsMusicOr: "Pretražite likove, glumce, muziku ili zanimljivosti...",
    searchClipTitleSourceVideoOr: "Pretražite naslov isječka, izvorni video ili kreatora...",
    searchClips: "Pretražite isječke",
    searchShorts: "Pretražite Shorts",
    searchTitleCreatorOrTag: "Pretražite naslov, kreatora ili #oznaku...",
    segments: "Segmenti",
    selectAudioTrack: "Odaberite audio zapis",
    selectLyricsTrack: "Odaberite zapis teksta pjesme",
    selectSubtitles: "Odaberite titlove",
    send: "Pošalji",
    sendComment: "Pošalji komentar",
    sendFeedback: "Pošalji povratne informacije",
    sendShortsFeedback: "Pošalji povratne informacije o Shortsima",
    sent: "Poslato!",
    settingsMenu: "Meni postavki",
    shareClip: "Podijeli isječak",
    shortDescription: "Kratak opis",
    shortNotFound: "Short nije pronađen",
    shortSubtitleOptionalEGCv: "Kratak titl (opcionalno, npr. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Potreban je kratak opis X-Ray kartice.",
    shortsOptions: "Opcije Shortsa",
    shortsVideoOptions: "Opcije Shorts videa",
    showAllShorts: "Prikaži sve Shorts",
    showScreenUi: "Prikaži UI ekrana",
    showShort: "Prikaži Short",
    showUi: "Prikaži UI",
    sign: "Znak",
    signInToBlock: "Prijavite se da blokirate",
    signInToFollow: "Prijavite se da pratite",
    signInToLikeClips: "Prijavite se da lajkujete isječke.",
    signInToReact: "Prijavite se da reagujete",
    signInToReport: "Prijavite se da prijavite",
    signInToSaveStoryChoices: "Prijavite se da sačuvate izbore priče.",
    signInToSendPremiereChat: "Prijavite se da pošaljete chat premijere.",
    signInWithAnActiveAccount: "Prijavite se s aktivnim računom da upravljate X-Ray karticama.",
    signInWithAnActiveAccount_2: "Prijavite se s aktivnim računom da pošaljete prijedlog X-Ray kartice.",
    signLanguageInterpreter: "Tumač znakovnog jezika",
    signLanguageWindowUseArrowKeys: "Prozor znakovnog jezika (koristite strelice za pomicanje)",
    skip: "Preskoči",
    sleepModeActiveAutoPlayPaused: "Režim spavanja je aktivan — automatska reprodukcija je pauzirana.",
    sleepTimerFinishedPlaybackPaused: "Tajmer za spavanje je završio, reprodukcija je pauzirana.",
    spoilerGuardActiveTapToReveal: "Zaštita od spojlera je aktivna — dodirnite video da otkrijete",
    spoilerGuardIsHidingThisShort: "Zaštita od spojlera skriva ovaj Short da zaštiti vaše iskustvo gledanja.",
    spoilerHeavyVideo: "Video s puno spojlera",
    startS: "Početak (s)",
    startAndEndTimesMustBe: "Vremena početka i završetka moraju biti nenegativni brojevi.",
    stopLoop: "Zaustavi petlju",
    style: "Stil:",
    subOff: "Titl isključen",
    submitToModerationQueue: "Pošalji u red za moderaciju",
    submittingSuggestion: "Slanje prijedloga...",
    subtitleFeedback: "Povratne informacije o titlovima",
    subtitleFeedbackSent: "Povratne informacije o titlovima su poslate!",
    subtitlesChanged: "Titlovi su promijenjeni.",
    subtitlesOff: "Titlovi isključeni",
    suggestCard: "Predloži karticu",
    suggestXRayCardToCreator: "Predložite X-Ray karticu kreatoru",
    switchToVideo: "Prebaci na video",
    switchedBackToOriginalVocals: "Vraćeno na originalne vokale",
    switchedToOriginalAudioText: "Prebačeno na originalni audio i tekst",
    syncAdjustment: "Podešavanje sinhronizacije",
    syncedLyricsKaraoke: "Sinhronizovani tekst i karaoke",
    syncedLyricsKaraokeMode: "Režim sinhronizovanog teksta i karaoke",
    tapPlayToStartPlayback: "Dodirnite Reprodukuj da započnete reprodukciju",
    tapToReveal: "Dodirnite da otkrijete",
    tapToRevealClip: "Dodirnite da otkrijete isječak",
    tapToRevealThisXRay: "Dodirnite da otkrijete ove X-Ray informacije",
    theVideoOwnerDisabledFrameLoop: "Vlasnik videa je onemogućio snimanje kadrova i petlji za ovaj video.",
    theaterMode: "Pozorišni režim",
    thisSdhSubtitleTrackHasA: "Ovaj SDH zapis titlova ima oštećen ili nevažeći format vremenske oznake.",
    thisVideoDoesNotHaveAny: "Ovaj video još nema nijedan jezički zapis titlova.",
    thisVideoIsMarkedAsSpoiler: "Ovaj video je njegov kreator označio kao video s puno spojlera.",
    thisVideoOnlyProvidesOriginalAudio: "Ovaj video nudi samo originalni audio bez dodatnih zapisa sinhronizacije.",
    thisWebviewDoesNotExposeNative: "Ovaj WebView ne izlaže nativni Remote Playback API. Kopirajte link ispod da otvorite na TV-u ili vanjskom plejeru.",
    timeCapsuleCancelled: "Vremenska kapsula je otkazana.",
    timeCapsuleScheduled: "Vremenska kapsula je zakazana!",
    timeCapsuleUpdated: "Vremenska kapsula je ažurirana.",
    toChat: "Na chat",
    toggleSignLanguagePip: "Uključi/isključi PiP znakovnog jezika",
    toggleSubtitles: "Uključi/isključi titlove",
    translation: "Prijevod",
    trending: "U trendu",
    tryAgain: "Pokušajte ponovo",
    unavailable: "Nedostupno",
    unlockScreen: "Otključaj ekran",
    unlockViaLevelOrCoinShop: "Otključajte putem nivoa ili prodavnice novčića",
    unlockWithPin: "Otključaj s PIN-om",
    unmute: "Uključi zvuk",
    upNext: "Sljedeće",
    uploaded: "Otpremljeno",
    verifiedCreator: "Verifikovani kreator",
    verifyPinExtend: "Verifikujte PIN i produžite",
    videoEnded: "Video je završio",
    videoFailedToLoadCheckConnection: "Učitavanje videa nije uspjelo. Provjerite vezu ili ponovo učitajte.",
    videoFramePreview: "Pregled kadra videa",
    videoIsNotReadyToCapture: "Video nije spreman za snimanje.",
    videoLoopSaved: "Video petlja je sačuvana.",
    videoMiniplayer: "Video mini plejer",
    videoPaused: "Video je pauziran",
    videoPaused_2: "Video je pauziran.",
    videoPlaying: "Video se reprodukuje",
    videoQuality: "Kvalitet videa",
    videoSceneXRay: "X-Ray scene videa",
    videoSourceDoesNotAllowCanvas: "Izvor videa ne dozvoljava snimanje na platnu (CORS).",
    videoSourceIsRestrictedByCors: "Izvor videa je ograničen CORS-om pa se kadar ne može izvesti.",
    viewOriginal: "Pogledajte original",
    viewReset: "Resetuj prikaz",
    vocalsOffInstrumental: "Vokali: Isključeno (instrumental)",
    voiceActor: "Glasovni glumac",
    volume: "Jačina",
    waitingRoomActive: "Čekaonica je aktivna",
    watchFull: "Gledajte u potpunosti",
    watchLater: "Gledaj kasnije",
    watchOnKurotube: "Gledajte na KuroTube",
    watchPartyRoom: "Soba za zajedničko gledanje",
    watching: "gleda",
    webpCompact: "WebP (kompaktno)",
    willPauseAtEndOfEpisode: "Pauzirat će na kraju epizode",
    writeAComment: "Napišite komentar...",
    writeALiveChatMessage: "Napišite poruku uživo chata...",
    xRayCardSuggestionNotFound: "Prijedlog X-Ray kartice nije pronađen.",
    xRayCardSuggestionSentTo: "Prijedlog X-Ray kartice je poslat u red za pregled kreatora.",
    xRayCardTitleIsRequired: "Potreban je naslov X-Ray kartice.",
    xRayCardTitleMustBe: "Naslov X-Ray kartice mora imati 80 znakova ili manje.",
    xRayVideoInfo: "X-Ray informacije o videu",
  },
  downloads: {
    allOfflineVideosRemoved: "Svi offline videi su uklonjeni",
    allOfflineVideosWereRemovedDownload: "Svi offline videi su uklonjeni. Preuzmite svoje omiljene videe da gledate bez mobilnih podataka.",
    deleteAllDownloadedVideos: "Obrišete li sve preuzete videe?",
    downloadPausedBecauseDownloadOverWi: "Preuzimanje je pauzirano jer je \"Preuzimaj samo preko Wi-Fi\" omogućeno na mobilnoj vezi.",
    downloaded: "Preuzeto",
    downloads: "Preuzimanja",
    fileSize: "Veličina datoteke",
    formatCodec: "Format i kodek",
    free: "Besplatno",
    internalAppStorage: "Interna pohrana aplikacije",
    loadingMoreDownloadedVideos: "Učitavanje više preuzetih videa...",
    manage: "Upravljaj",
    noDownloadedVideosYet: "Još nema preuzetih videa",
    noOfflineVideosToPlay: "Nema offline videa za reprodukciju",
    offlineDemoDownloadsRestored: "Offline demo preuzimanja su vraćena",
    offlineFileDetails: "Detalji offline datoteke",
    offlineVideoOptions: "Opcije offline videa",
    playAll: "Reprodukuj sve",
    playOfflineVideo: "Reprodukuj offline video",
    playingOffline: "Reprodukcija offline",
    removeFromOfflineStorage: "Ukloni iz offline pohrane",
    restoreOfflineDemoCollection: "Vrati offline demo kolekciju",
    smartRecommendedDownloads: "Pametna preporučena preuzimanja",
    storage: "Pohrana",
    targetQuality: "Ciljani kvalitet",
    title: "Naslov",
    videosBelowCanBePlayedAnytime: "Videi ispod se mogu reproducirati bilo kada bez internet veze ili mobilnih podataka.",
    wiFiOnlyOn: "Samo Wi-Fi je uključeno",
    yesDeleteAll: "Da, obriši sve",
  },
  community: {
    attachment: "[Prilog]",
    add: "+ Dodaj",
    addWatchlist: "+ Dodaj na listu za gledanje",
    msg_1Hour: "+1 sat",
    msg_30Coins: "+30 novčića",
    msg_1TapFill: "Ispuni jednim dodirom",
    msg_100Completed: "100% završeno",
    msg_15Seconds: "15 sekundi",
    msg_2DaysAgo: "prije 2 dana",
    msg_25VotingOptions: "2–5 opcija za glasanje",
    msg_30Seconds: "30 sekundi",
    msg_5DaysAgo: "prije 5 dana",
    msg_5Seconds: "5 sekundi",
    msg_60Seconds: "60 sekundi",
    accept: "Prihvati",
    acceptRequest: "Prihvati zahtjev",
    accountIsRestricted: "Račun je ograničen.",
    activeTitles: "Aktivni naslovi",
    addAShortNoteOptional: "Dodajte kratku bilješku (opcionalno)...",
    addChannels: "Dodajte kanale",
    addPoll: "Dodaj anketu",
    addToCategory: "Dodaj u kategoriju",
    addToPlaylist: "Dodaj u plejlistu",
    addYourQuoteComment: "Dodajte svoj citatni komentar...",
    addedToWatchLater: "Dodano u Gledaj kasnije",
    airing: "EMITUJE SE",
    airingNow: "Emituje se sada",
    allHours: "Svi sati",
    allSubscriptions: "Sve pretplate",
    allowFollowersToParticipateBySending: "Dozvolite pratiocima da učestvuju slanjem objava i odgovora",
    allowFollowersToSubmitPostsIn: "Dozvolite pratiocima da šalju objave u vašoj kartici Objava",
    analytics: "Analitika",
    animatedGifBannerUploaded: "Animirani GIF baner je otpremljen!",
    animationAndSeriesCollectionsCuratedBy: "Kolekcije animacija i serija koje je odabrao kreator.",
    animeSeries: "Anime / Serije",
    animeFanClubsCuratedTopicsChat: "Anime fan klubovi, odabrane teme, chat sobe i događaji zajedničkog gledanja.",
    appearanceIdentityStudioLinks: "Izgled, identitet i studio linkovi",
    approved50Exp: "Odobreno (+50 EXP)",
    archiveChat: "Arhiviraj chat",
    attachImage: "Priloži sliku",
    attachKurotubeVideo: "Priloži KuroTube video",
    attachPhoto: "Priloži fotografiju",
    attachVideo: "Priloži video",
    attachedVideo: "Priloženi video",
    attachment_2: "Prilog",
    audioDubbing: "Audio sinhronizacija",
    autoPublish: "Automatsko objavljivanje",
    autoPublishSchedule: "Raspored automatskog objavljivanja",
    automaticallySyncedForEveryVideoAnd: "Automatski se sinhronizuje za svaki video i Short koji pogledate.",
    avatarUpdated: "Avatar je ažuriran!",
    backToCircleDirectory: "Nazad na direktorij krugova",
    backToMessagesList: "Nazad na listu poruka",
    backToProfileMenu: "Nazad na meni profila",
    backToSeriesHub: "Nazad na centar serija",
    backToToday: "Nazad na danas",
    banFromCircle: "Zabrani u krugu",
    bannedMembers: "Zabranjeni članovi",
    bannerSafeArea: "Sigurno područje banera",
    beFriendlyRespectFellowMembersNo: "Budite ljubazni i poštujte ostale članove\nBez neoznačenih spojlera",
    beFriendlyAndRespectFellowMembers: "Budite ljubazni i poštujte ostale članove.",
    blockUser: "Blokiraj korisnika",
    bookmarkFavoriteTimestamp: "Označi omiljenu vremensku oznaku",
    bookmarkMomentStartSec: "Početak trenutka markera (sek)",
    braveSoulGoForgeThoseTrending: "Hrabra dušo! Idi i stvori te trend komentare!",
    broadcasts: "prenosi",
    byPopularity: "Po popularnosti",
    calendar: "Kalendar",
    cannotSanctionTheCircleOwner: "Nije moguće sankcionisati vlasnika kruga.",
    cannotSendMessageDueToAn: "Nije moguće poslati poruku zbog aktivne blokade.",
    cannotStartAConversationBecauseOne: "Nije moguće započeti razgovor jer je jedna strana blokirala drugu.",
    canvasIsUnavailableInNonBrowser: "Platno nije dostupno u okruženju izvan preglednika.",
    capsuleTimezone: "Vremenska zona kapsule",
    categories: "Kategorije",
    categoriesMenu: "Meni kategorija",
    categoriesOfChannels: "Kategorije kanala",
    categorizeThisChannelForEasierAccess: "Kategorizujte ovaj kanal radi lakšeg pristupa",
    categoryDeleted: "Kategorija je obrisana.",
    categoryFilter: "Filter kategorije:",
    categoryNameCannotBeEmpty: "Naziv kategorije ne može biti prazan.",
    categoryOptions: "Opcije kategorije",
    categoryTitle: "Naslov kategorije...",
    categoryUpdated: "Kategorija je ažurirana!",
    ch: "kan",
    changeBanner: "Promijeni baner",
    changeWatchlistStatus: "Promijeni status liste za gledanje",
    channelBannerUpdated: "Baner kanala je ažuriran!",
    channelBio: "Biografija kanala",
    channelBioMax3000Words: "Biografija kanala maks. 3000 riječi",
    channelCategoriesUpdated: "Kategorije kanala su ažurirane!",
    channelClub: "Klub kanala",
    channelCommunityLinkCopiedToClipboard: "Link zajednice kanala je kopiran u međuspremnik!",
    channelDisplayName: "Prikazno ime kanala",
    channelIdentity: "Identitet kanala",
    channelLinkCopiedToClipboard: "Link kanala je kopiran u međuspremnik!",
    channelName: "Ime kanala",
    channelNameCannotBeEmpty: "Ime kanala ne može biti prazno",
    channelNotFound: "Kanal nije pronađen",
    channelSavedToCategory: "Kanal je sačuvan u kategoriju!",
    channelUrl: "URL kanala",
    channels: "kanala",
    channelsSelected: "odabranih kanala",
    channelsYouFollowAreHiddenFrom: "Kanali koje pratite su skriveni od posjetilaca",
    chatAttachment: "Prilog chata",
    chatRoomIsQuietSayHello: "Chat soba je tiha. Pozdravite članove!",
    chatRoomModerationRules: "Moderacija i pravila chat sobe",
    chatRooms: "Chat sobe",
    choosePhotoFromDevice: "Odaberite fotografiju s uređaja",
    chooseVideoToSend: "Odaberite video za slanje",
    circleBanRemoved: "Zabrana u krugu je uklonjena.",
    circleCategory: "Kategorija kruga",
    circleInviteCode: "Pozivni kod kruga",
    circleModerationSettingsSaved: "Postavke moderacije kruga su sačuvane!",
    circleName: "Ime kruga",
    circleNameIsRequired: "Potrebno je ime kruga.",
    circleNotFound: "Krug nije pronađen.",
    circleOwnerCannotLeaveBeforeDeleting: "Vlasnik kruga ne može napustiti prije brisanja ili prenosa vlasništva.",
    circleRules: "Pravila kruga",
    circleRules1PerLine: "Pravila kruga (1 po redu)",
    circlesCommunities: "Krugovi i zajednice",
    claimEpisodeTranslationOrVoiceDubbing: "Preuzmite zadatke prevođenja epizoda ili glasovne sinhronizacije, otpremite svoj zapis i zaradite nagrade ceha nakon odobrenja kreatora.",
    claimedBy: "Preuzeo/la",
    classicBroadcastAlmanac: "Klasični almanah emitovanja",
    clipsMoments: "Isječci i trenuci",
    closeComposer: "Zatvori kompozitor",
    closeForm: "Zatvori formu",
    closeImage: "Zatvori sliku",
    closeOptions: "Zatvori opcije",
    closePreview: "Zatvori pregled",
    collapseReplies: "Sažmi odgovore",
    collectionOfVideosYouHaveLiked: "Kolekcija videa koji su vam se svidjeli.",
    commentCannotBeEmpty: "Komentar ne može biti prazan.",
    commentOptions: "Opcije komentara",
    commentsDanmaku: "Komentari / Danmaku",
    commentsAreTurnedOffByThe: "Kreator je isključio komentare za ovaj video.",
    communityRequested: "Zatražila zajednica",
    communityScoreDistribution: "Distribucija ocjena zajednice",
    communitySettings: "Postavke zajednice",
    completed: "Završeno",
    connectedLinks: "Povezani linkovi",
    contextNoteOrTranslationStyle: "Kontekstna bilješka ili stil prijevoda...",
    contributionNotFound: "Doprinos nije pronađen.",
    contributionsAreDisabledByTheVideo: "Doprinosi su onemogućeni od strane vlasnika videa.",
    conversationArchived: "Razgovor je arhiviran.",
    conversationNotFound: "Razgovor nije pronađen.",
    conversations: "Razgovori",
    copyInviteCode: "Kopiraj pozivni kod",
    create: "Kreiraj",
    createCategory: "Kreiraj kategoriju",
    createCircle: "Kreiraj krug",
    createGroup: "Kreiraj grupu",
    createGroupChat: "Kreiraj grupni chat",
    createGroupChatMax50: "Kreiraj grupni chat (maks. 50)",
    createNewChatRoom: "Kreiraj novu chat sobu",
    createNewCommunityCircle: "Kreiraj novi krug zajednice",
    createNewPlaylist: "Kreiraj novu plejlistu",
    createPoll: "Kreiraj anketu",
    createPoll_2: "Kreiraj anketu",
    createPost: "Kreiraj objavu",
    createTrackQuest: "Kreiraj zadatak za zapis",
    createYourFirstCircleForAnime: "Kreirajte svoj prvi krug za anime, teme za raspravu ili fan klubove kanala!",
    creatorViewerOnKurotube: "Kreator i gledalac na KuroTube.",
    creatorLiveStreamsWillAppearHere: "Uživo strimovi kreatora će se ovdje pojaviti automatski.",
    creatorQuickTemplates: "Brzi šabloni kreatora",
    curatedMultiSeasonEpisodesAutoTracked: "Odabrane epizode iz više sezona, automatski praćen napredak i upravljanje listom za gledanje.",
    curatedVideoAndAnimationCreatorOn: "Odabrani kreator videa i animacije na KuroTube.",
    daytime: "Dan",
    decline: "Odbij",
    declineRequest: "Odbij zahtjev",
    deleteCategory: "Obriši kategoriju",
    deleteComment: "Obriši komentar",
    deleteMessage: "Obriši poruku",
    deletePost: "Obriši objavu",
    demoteToMember: "Spusti na člana",
    describeTheFocusOfThisCircle: "Opišite fokus ovog kruga...",
    directMessages: "Direktne poruke",
    discoverSeries: "Otkrij serije",
    discussion: "Rasprava",
    discussionPosted: "Rasprava je objavljena!",
    dislikeComment: "Ne sviđa mi se komentar",
    dismissCard: "Odbaci karticu",
    doesNotMeetSyncOrAudio: "Još ne zadovoljava standarde sinhronizacije ili kvaliteta zvuka.",
    downloadPausedBecauseDownloadOverWi: "Preuzimanje je pauzirano jer je \"Preuzimaj samo preko Wi-Fi\" omogućeno na mobilnoj mreži.",
    downloadPausedBecauseDownloadOverWi_2: "Preuzimanje je pauzirano jer je režim \"Preuzimaj samo preko Wi-Fi\" aktivan na mobilnoj mreži.",
    downloadPngMemoryCard: "Preuzmi PNG karticu uspomena",
    downloadVideoSaveOffline: "Preuzmi video (sačuvaj offline)",
    dropped: "Odustalo",
    dubbingAudioFormatMustBeMp3: "Format audio zapisa sinhronizacije mora biti .mp3, .wav, .ogg, .webm, .m4a ili .mp4.",
    dynamicPost: "Dinamička objava",
    earlier: "Ranije",
    editCategory: "Uredi kategoriju",
    editCategory_2: "Uredi kategoriju",
    editChannel: "Uredi kanal",
    editMessage: "Uredi poruku",
    editPost: "Uredi objavu",
    editPost_2: "Uredi objavu",
    editTimeCapsule: "Uredi vremensku kapsulu",
    edited: "uređeno",
    editingMessage: "Uređivanje poruke...",
    emojiReaction: "Emoji reakcija",
    enterACircleInviteCode: "Unesite pozivni kod kruga.",
    episodeTitleAndReferenceVideoAre: "Potrebni su naslov epizode i referentni video.",
    episodes: "epizoda",
    episodesWatched: "odgledanih epizoda",
    eventNotFound: "Događaj nije pronađen.",
    eventTitle: "Naslov događaja",
    exampleMangaSpoilers: "primjer: manga-spojleri",
    exampleMechaAnimeFanClub: "Primjer: Mecha anime fan klub",
    exampleSpecialEpisodeWatchParty: "Primjer: Zajedničko gledanje posebne epizode",
    exploreCircles: "Istražite krugove",
    exploreVideos: "Istražite videe",
    failedToCreateCircle: "Kreiranje kruga nije uspjelo.",
    failedToCreateEvent: "Kreiranje događaja nije uspjelo.",
    failedToCreateGroup: "Kreiranje grupe nije uspjelo.",
    failedToCreateQuestRequest: "Kreiranje zahtjeva za zadatak nije uspjelo.",
    failedToCreateRoom: "Kreiranje sobe nije uspjelo.",
    failedToExportMemoryCard: "Izvoz kartice uspomena nije uspio.",
    failedToGenerateMemoryPng: "Generisanje PNG uspomene nije uspjelo.",
    failedToImportPlaylistsJson: "Uvoz JSON plejlisti nije uspio.",
    failedToInitialize2dCanvasContext: "Inicijalizacija 2D konteksta platna nije uspjela.",
    failedToPostSeriesDiscussion: "Objavljivanje rasprave o seriji nije uspjelo.",
    failedToProcessAvatar: "Obrada avatara nije uspjela: ",
    failedToProcessBanner: "Obrada banera nije uspjela: ",
    failedToProcessQuestClaim: "Obrada preuzimanja zadatka nije uspjela.",
    failedToQuoteRepost: "Citatno ponovno objavljivanje nije uspjelo.",
    failedToRenderMemoryCardPreview: "Renderovanje pregleda kartice uspomena nije uspjelo.",
    failedToRepost: "Ponovno objavljivanje nije uspjelo.",
    failedToSavePost: "Čuvanje objave nije uspjelo.",
    failedToSaveProfile: "Čuvanje profila nije uspjelo",
    failedToSaveSettings: "Čuvanje postavki nije uspjelo.",
    failedToSendChatRoomMessage: "Slanje poruke u chat sobu nije uspjelo.",
    failedToSendComment: "Slanje komentara nije uspjelo.",
    failedToSendMessage: "Slanje poruke nije uspjelo.",
    failedToSendToThisUser: "Slanje ovom korisniku nije uspjelo.",
    failedToShareVideoToChat: "Dijeljenje videa u chat nije uspjelo.",
    failedToUnfollow: "Prestanak praćenja nije uspio",
    failedToUpdateFollowStatus: "Ažuriranje statusa praćenja nije uspjelo",
    failedToUpdateMembership: "Ažuriranje članstva nije uspjelo.",
    failedToUpdateWatchlist: "Ažuriranje liste za gledanje nije uspjelo.",
    fanForum: "Fan forum",
    fanForumOpenFollowersCanAlso: "Fan forum je otvoren — pratioci također mogu kreirati objave.",
    featuredAnimatedSeriesOnKurotube: "Istaknuta animirana serija na KuroTube.",
    featuredPostPinnedToTop: "Istaknuta objava prikačena na vrh",
    flashbackOfWatchedVideosMomentClips: "Pogled unazad na odgledane videe, isječke trenutaka i značke iz prethodnih godina",
    followAtLeast1SeriesFirst: "Prvo pratite najmanje 1 seriju da izvezete rasporede u svoj kalendar (.ics).",
    followCreatorsFirstToAddThem: "Prvo pratite kreatore da ih dodate u kategoriju.",
    followThisChannel: "pratite ovaj kanal",
    followYourFavoriteCreatorsBelowSo: "Pratite svoje omiljene kreatore ispod tako da se pojave direktno na vašoj listi pretplata i kategorijama.",
    followedChannelsHaveNoVideoUploads: "Praćeni kanali još nemaju otpremljenih videa.",
    followerDiscussionForum: "Forum za raspravu pratilaca",
    followerPostsEnabled: "Objave pratilaca su omogućene",
    followersFollowingListIsPrivatePer: "Lista pratilaca i praćenih je privatna prema postavkama privatnosti.",
    followingSeries: "Pratite seriju!",
    fullSchedule: "Potpuni raspored",
    gallery: "Galerija",
    generalTopic: "Opća tema",
    generateNewCode: "Generiši novi kod",
    group: "Grupa",
    groupChat: "Grupni chat",
    groupChatNameIsRequired: "Potrebno je ime grupnog chata.",
    groupChatName: "Ime grupnog chata...",
    groupChatsSupportUpTo50: "Grupni chatovi podržavaju do 50 članova.",
    haveAnInviteCodeEnterCode: "Imate pozivni kod? Unesite kod...",
    hideFollowingList: "Sakrij listu praćenih",
    hideSceneStrip: "Sakrij traku scena",
    hideSpoilers: "Sakrij spojlere",
    highQualityAnimationMusicVideoAnd: "Visokokvalitetan kanal za animaciju, muzičke videe i nezavisne dokumentarce.",
    history: "Historija",
    historyOptions: "Opcije historije",
    image: "Slika",
    imagePreview: "Pregled slike",
    importJson: "Uvezi JSON",
    inProgress: "U toku",
    incognitoModeIsActiveCurrentWatches: "Anonimni režim je aktivan: trenutna gledanja i stavke privatnog sefa nikada se ne dodaju u Uspomene.",
    incomingMessageRequests: "Dolazni zahtjevi za poruke",
    independentCreativeChannelOnKurotubeShowcasing: "Nezavisni kreativni kanal na KuroTube koji prikazuje originalnu animaciju, J-pop muzičke videe, dokumentarce iza scene i ekskluzivne vizualne radove.",
    interactionVisibility: "Interakcija i vidljivost",
    invalidChatRoomName: "Nevažeće ime chat sobe.",
    invalidReleaseTime: "Nevažeće vrijeme izdanja.",
    invalidSeasonForThisSeries: "Nevažeća sezona za ovu seriju.",
    inviteCodeIsInvalidOrExpired: "Pozivni kod je nevažeći ili je istekao.",
    inviteCodeUpdated: "Pozivni kod je ažuriran.",
    isNotSomeoneYouFollowAccept: "nije neko koga pratite. Prihvatiti zahtjev za poruku?",
    isTyping: "kuca...",
    join: "Pridruži se",
    joinRequestSentToModerators: "Zahtjev za pridruživanje je poslat moderatorima!",
    joinRequests: "Zahtjevi za pridruživanje",
    joinRoom: "Pridruži se sobi",
    joinThisCircleFirstToSend: "Prvo se pridružite ovom krugu da šaljete poruke.",
    joinedOnOct142025: "Pridružio/la se 14. okt 2025.",
    k: "K",
    kickMember: "Izbaci člana",
    kidsProfileName: "Ime dječijeg profila...",
    kurotubeStickers: "KuroTube naljepnice",
    kurotubeUser: "KuroTube korisnik",
    languageAndSubtitleSupportIsAvailable: "Podrška za jezik i titlove dostupna je na indonezijskom, engleskom (US), engleskom (UK), japanskom, korejskom, mandarinskom, španskom, francuskom, njemačkom, portugalskom, arapskom, tajlandskom, vijetnamskom i ruskom.",
    languageAndTrackLabelAreRequired: "Potrebni su jezik i oznaka zapisa.",
    languageCodeIsRequired: "Potreban je kod jezika.",
    latest: "Najnovije",
    latestAnimation: "Najnovija animacija",
    levelTier: "Nivo ranga",
    library: "Biblioteka",
    liked: "Sviđa mi se",
    likedClip: "Isječak koji se sviđa",
    likedVideos: "Videi koji se sviđaju",
    likedVideos_2: "Videi koji se sviđaju",
    linkCopied: "Link je kopiran!",
    linkVideo: "Linkuj video",
    links: "Linkovi",
    loadingChannel: "Učitavanje kanala...",
    loadingCircle: "Učitavanje kruga...",
    loadingCircles: "Učitavanje krugova...",
    loadingComments: "Učitavanje komentara...",
    loadingMemoriesArchive: "Učitavanje arhive uspomena...",
    loadingQuestBoard: "Učitavanje table zadataka...",
    loadingSchedule: "Učitavanje rasporeda...",
    loadingSeries: "Učitavanje serija...",
    m: "M",
    managePlaylistsInStudio: "Upravljajte plejlistama u Studiju",
    markAsSpoiler: "Označi kao spojler",
    markCommentAsSpoiler: "Označi komentar kao spojler",
    markWatched: "Označi kao odgledano",
    maximum9ImagesPerPost: "Maksimalno 9 slika po objavi.",
    maximumGifFileSizeIs15: "Maksimalna veličina GIF datoteke je 15 MB",
    member: "Član",
    memberBannedFromCircle: "Član je zabranjen u krugu.",
    memberKicked: "Član je izbačen.",
    members: "Članovi",
    membersList: "Lista članova",
    memoriesCategoryFilter: "Filter kategorije uspomena",
    memoriesTimezone: "Vremenska zona uspomena",
    memoryCardIsReadyToShare: "Kartica uspomena je spremna za dijeljenje!",
    memoryCardSharingCancelled: "Dijeljenje kartice uspomena je otkazano.",
    message: "Poruka",
    messageFilteredSmartFilterBlockedWords: "Poruka je filtrirana (Pametni filter / blokirane riječi) — Dodirnite da prikažete",
    messageRequestAccepted: "Zahtjev za poruku je prihvaćen!",
    messageRequestDeclined: "Zahtjev za poruku je odbijen.",
    messageUpdated: "Poruka je ažurirana.",
    more: "više",
    moreInfo: "Više informacija",
    moreOptions: "Više opcija",
    mostRelevant: "Najrelevantnije",
    mostVideos: "Najviše videa",
    mostViewed: "Najgledanije",
    music: "Muzika",
    muteChatNotifications: "Utišaj obavještenja chata",
    muteRemoved: "Utišavanje je uklonjeno.",
    muteUser: "Utišaj korisnika",
    myCircles: "Moji krugovi",
    myClip: "Moj isječak",
    mySubmissions: "Moje prijave",
    new1On1Chat: "Novi 1-na-1 chat",
    newCategory: "Nova kategorija",
    newCategory_2: "Nova kategorija",
    newCategoryCreated: "Nova kategorija je kreirana!",
    newPlaylist: "Nova plejlista",
    newPost: "Nova objava",
    newRoom: "Nova soba",
    newestReleases: "Najnovija izdanja",
    next: "Sljedeće",
    nextDate: "Sljedeći datum",
    nextDay: "Sljedeći dan",
    nextMonth: "Sljedeći mjesec",
    next_2: "Sljedeće:",
    night: "Noć",
    noCategoriesYetTapNewCategory: "Još nema kategorija. Dodirnite \"+ Nova kategorija\" da kreirate jednu.",
    noChannelCategoriesYet: "Još nema kategorija kanala.",
    noChannelsInThisCategoryYet: "Još nema kanala u ovoj kategoriji.",
    noCirclesFoundYet: "Još nema pronađenih krugova",
    noCommentsYetBeTheFirst: "Još nema komentara. Budite prvi koji će komentarisati!",
    noCommentsYetBeTheFirst_2: "Još nema komentara. Budite prvi!",
    noConversationsInThisTabYet: "Još nema razgovora na ovoj kartici.",
    noDiscussionsYet: "Još nema rasprava.",
    noEpisodesAddedToThisSeason: "Još nema dodanih epizoda ovoj sezoni.",
    noFollowedChannelsYet: "Još nema praćenih kanala",
    noHistoryMatchesYourFilters: "Nijedna historija se ne podudara s vašim filterima.",
    noLiveStreamsRightNow: "Trenutno nema uživo strimova",
    noMatchingCategories: "Nema odgovarajućih kategorija.",
    noMatchingSeriesFound: "Nema pronađenih odgovarajućih serija.",
    noMessagesYet: "Još nema poruka",
    noMessagesYetStartAConversation: "Još nema poruka. Započnite razgovor ili podijelite svoj omiljeni video!",
    noPostsInThisCategoryYet: "Još nema objava u ovoj kategoriji.",
    noPostsInThisCircleYet: "Još nema objava u ovom krugu.",
    noRequestsMatchingThisFilter: "Nema zahtjeva koji odgovaraju ovom filteru.",
    noScheduledEpisodesMatchThisFilter: "Nijedna zakazana epizoda se ne podudara s ovim filterom.",
    noSpamHarmfulLinksOrUnmarked: "Bez spama, štetnih linkova ili neoznačenih spojlera.",
    noVideos: "Nema videa",
    noVideosInThisCollectionYet: "Još nema videa u ovoj kolekciji.",
    noVideosToPlay: "Nema videa za reprodukciju",
    noWatchActivityYet: "Još nema aktivnosti gledanja.",
    noWatchPartyEventsScheduledYet: "Još nema zakazanih događaja zajedničkog gledanja.",
    noWatchlistItemsInThisStatus: "Nema stavki liste za gledanje u ovom statusu.",
    none: "Nijedno",
    notAuthorizedToDeleteThisMessage: "Niste ovlašteni da obrišete ovu poruku.",
    notAuthorizedToEditThisPost: "Niste ovlašteni da uređujete ovu objavu.",
    notificationPreferenceUpdated: "Postavka obavještenja je ažurirana.",
    off0s: "Isključeno (0s)",
    offAir: "Van emitovanja",
    oldestReleases: "Najstarija izdanja",
    onKurotube: "na KuroTube",
    onAir: "UŽIVO",
    ongoing: "U toku",
    onlyCreatorsOrAdminsCanManage: "Samo kreatori ili admini mogu upravljati serijama.",
    onlyTheCircleOwnerCanChange: "Samo vlasnik kruga može mijenjati uloge moderatora.",
    onlyTheCircleOwnerOrModerators: "Samo vlasnik kruga ili moderatori mogu izvršiti ovu radnju.",
    onlyTheClaimerOrAnAdmin: "Samo preuzimalac ili admin može osloboditi ovu tvrdnju.",
    onlyTheVideoOwnerCanChange: "Samo vlasnik videa može mijenjati dozvole za doprinose.",
    onlyTheVideoOwnerOrAn: "Samo vlasnik videa ili admin može odobriti/odbiti ovaj doprinos.",
    openHistory: "Otvorite historiju",
    openVideoDetails: "Otvorite detalje videa",
    originalPostNotFound: "Originalna objava nije pronađena.",
    pauseHistory: "Pauziraj historiju",
    pendingApproval: "Čeka odobrenje",
    personalized: "Personalizovano",
    photo: "Fotografija",
    photoGallery: "Galerija fotografija",
    pin: "Prikači",
    pinChat: "Prikači chat",
    pinPost: "Prikači objavu",
    planToWatch: "Planiram gledati",
    playAll: "Reprodukuj sve",
    playInShorts: "Reprodukuj u Shortsima",
    playNow: "Reprodukuj sada",
    playlistMenu: "Meni plejliste",
    playlistName: "Ime plejliste...",
    playlistOptions: "Opcije plejliste",
    playlistTitle: "Naslov plejliste",
    playlistsExportedToJson: "Plejliste su izvezene u JSON!",
    pleaseSignInFirstToSave: "Prvo se prijavite da sačuvate na listu za gledanje.",
    pleaseSignInFirstToSubmit: "Prvo se prijavite da pošaljete doprinos.",
    pleaseSignInFirst: "Prvo se prijavite.",
    pleaseSignInToFollowThis: "Prijavite se da pratite ovu seriju.",
    pleaseSignInToMarkEpisodes: "Prijavite se da označite epizode.",
    pleaseSignInToSubmitA: "Prijavite se da pošaljete ocjenu.",
    pollNotFound: "Anketa nije pronađena.",
    postContainsSpoilers: "Objava sadrži spojlere",
    postContentCannotBeEmpty: "Sadržaj objave ne može biti prazan.",
    postDeleted: "Objava je obrisana.",
    postLinkCopiedToClipboard: "Link objave je kopiran u međuspremnik",
    postLinkCopied: "Link objave je kopiran!",
    postNewQuest: "Objavi novi zadatak",
    postNotFound: "Objava nije pronađena.",
    postOptions: "Opcije objave",
    postPinnedToTopOfFeed: "Objava je prikačena na vrh feeda",
    postPinned: "Objava je prikačena.",
    postScheduledForAutomaticPublishing: "Objava je zakazana za automatsko objavljivanje.",
    postUpdated: "Objava je ažurirana.",
    posting: "Objavljivanje...",
    posts: "Objave",
    prev: "Preth.",
    previousDate: "Prethodni datum",
    previousDay: "Prethodni dan",
    previousMonth: "Prethodni mjesec",
    privateApprovalCode: "Privatno (odobrenje / kod)",
    privateFollowingList: "Privatna lista praćenih",
    privateVideos: "Privatni videi",
    profileAndChannelUpdated: "Profil i kanal su ažurirani!",
    publicInstantJoin: "Javno (trenutno pridruživanje)",
    publicOpenForum: "Javno • Otvoreni forum",
    publicVideos: "Javni videi",
    publish: "Objavi",
    publishEvent: "Objavi događaj",
    publishFailed: "Objavljivanje nije uspjelo",
    publishRequest: "Zahtjev za objavljivanje",
    questBoard: "Tabla zadataka",
    questClaimReleased: "Preuzimanje zadatka je oslobođeno.",
    questClaimedSubmitYourTrack: "Zadatak je preuzet! Pošaljite svoj zapis.",
    questRequestPublished: "Zahtjev za zadatak je objavljen!",
    quoteRepostPublished: "Citatno ponovno objavljivanje je objavljeno!",
    ratingScoreMustBeBetween1: "Ocjena mora biti između 1 i 10.",
    ratings: "ocjene",
    recentConversations: "Nedavni razgovori",
    recentlyAdded: "Nedavno dodano",
    recentlyFollowed: "Nedavno praćeno",
    recentlySubscribed: "Nedavno pretplaćeno",
    referenceVideoNotFoundInDatabase: "Referentni video nije pronađen u bazi podataka.",
    refreshMemories: "Osvježi uspomene",
    rejectionNote: "Bilješka o odbijanju:",
    relatedZone: "Srodna zona",
    releaseCalendar: "Kalendar izdanja",
    releaseScheduleNotFound: "Raspored izdanja nije pronađen.",
    release: "Izdanje:",
    released: "Objavljeno",
    remind: "Podsjeti",
    remindMe: "Podsjeti me",
    reminded: "Podsjećeno",
    reminderEnabledYouWillBeNotified: "Podsjetnik je omogućen! Bit ćete obaviješteni kada se objavi.",
    reminderRemoved: "Podsjetnik je uklonjen.",
    reminderTurnedOff: "Podsjetnik je isključen.",
    removeAttachedVideo: "Ukloni priloženi video",
    removeFromHistory: "Ukloni iz historije",
    removeFromHistory_2: "Ukloni iz historije",
    removeLink: "Ukloni link",
    removeNewImage: "Ukloni novu sliku",
    removeOption: "Ukloni opciju",
    removedFromWatchHistory: "Uklonjeno iz historije gledanja",
    removedFromWatchLater: "Uklonjeno iz Gledaj kasnije",
    reply: "Odgovori",
    replyAdded: "Odgovor je dodan",
    replyToMessage: "Odgovorite na poruku",
    replyingTo: "Odgovaranje na",
    reportCircle: "Prijavi krug",
    reportMessage: "Prijavi poruku",
    reportPost: "Prijavi objavu",
    repost: "Ponovo objavi",
    repostPreview: "Pregled ponovnog objavljivanja",
    repostedToFeed: "Ponovo objavljeno na feed!",
    requestDeclined: "Zahtjev je odbijen.",
    requestNotFound: "Zahtjev nije pronađen.",
    requestToJoin: "Zahtjev za pridruživanje",
    resetDraft: "Resetuj nacrt",
    resetDraft_2: "Resetuj nacrt",
    resumeHistory: "Nastavi historiju",
    rsvpCancelled: "RSVP je otkazan.",
    rules1PerLine: "Pravila (1 po redu)",
    saveChanges: "Sačuvaj promjene",
    saveChannelToCategory: "Sačuvaj kanal u kategoriju",
    saveChannelTo: "Sačuvajte kanal u...",
    saveToWatchLater: "Sačuvaj na Gledaj kasnije",
    savedOffline: "Sačuvano offline",
    savedPlaylistsArePrivate: "Sačuvane plejliste su privatne",
    savedTitles: "Sačuvani naslovi",
    savedToWatchLater: "Sačuvano na Gledaj kasnije",
    scheduleAsTimeCapsuleConfidentialUntil: "Zakaži kao vremensku kapsulu (povjerljivo do otključavanja)",
    schedulePost: "Zakaži objavu",
    scheduleRelease: "Zakaži izdanje",
    scheduleWatchParty: "Zakaži zajedničko gledanje",
    searchCategories: "Pretražite kategorije",
    searchCategories_2: "Pretražite kategorije...",
    searchCategory: "Pretražite kategoriju",
    searchCircleNameOrTopic: "Pretražite ime kruga ili #temu...",
    searchConversations: "Pretražite razgovore",
    searchConversations_2: "Pretražite razgovore...",
    searchInChat: "Pretražite u chatu",
    searchKurotubeVideosToAttach: "Pretražite KuroTube videe za prilaganje...",
    searchMessagesOrVideoTitles: "Pretražite poruke ili naslove videa...",
    searchNameOrUsername: "Pretražite ime ili @korisničko_ime...",
    searchPosts: "Pretražite objave",
    searchPostsOrTopics: "Pretražite objave ili teme...",
    searchSeriesOrTag: "Pretražite serije ili #oznaku...",
    searchUsersToDm: "Pretražite korisnike za DM...",
    searchVideoOrLanguage: "Pretražite video ili jezik...",
    searchVideoTitle: "Pretražite naslov videa...",
    searchVideoTitlesOrCreatorsIn: "Pretražite naslove videa ili kreatore u historiji...",
    seasonNotFound: "Sezona nije pronađena.",
    seasonTitleIsRequired: "Potreban je naslov sezone.",
    seasonsArchiveWatchlist: "Arhiva sezona i lista za gledanje",
    selectAVideoForWatchParty: "Odaberite video za zajedničko gledanje.",
    selectAtLeast1OtherMember: "Odaberite najmanje 1 drugog člana da kreirate grupni chat.",
    selectOrStartAChat: "Odaberite ili započnite chat",
    selectVideo: "Odaberite video",
    sendMessage: "Pošalji poruku",
    sendRealTime1On1: "Šaljite poruke 1-na-1 u realnom vremenu ili kreirajte grupe do 50 članova s dijeljenjem KuroTube videa.",
    sendRoomMessage: "Pošalji poruku u sobu",
    seriesCatalog: "Katalog serija",
    seriesNotFound: "Serija nije pronađena.",
    seriesSpotlight: "SERIJAL U CENTRU PAŽNJE",
    seriesTitleIsRequired: "Potreban je naslov serije.",
    seriesLevelDiscussionIsSeparateFrom: "Rasprava na nivou serije je odvojena od komentara na pojedinačne epizode i danmaku.",
    shareAClipAnimeTheoryOr: "Podijelite isječak, anime teoriju ili vaše sljedeće ažuriranje...",
    shareAPreviewTheoryOrNext: "Podijelite pregled, teoriju ili sljedeće ažuriranje...",
    shareAnnouncementsProductionClipsOrQuestions: "Podijelite najave, produkcijske isječke ili pitanja...",
    shareLink: "Podijelite link",
    shareMemoryCard: "Podijelite karticu uspomena",
    sharePost: "Podijelite objavu",
    shareTheoriesOrSeriesLevelReview: "Podijelite teorije ili recenziju na nivou serije...",
    shareToDynamicPostsFeed: "Podijelite na feed dinamičkih objava",
    shareVideoLink: "Podijelite link videa",
    shareVideoToChatPost: "Podijelite video u chat / objavu",
    showAllCategories: "Prikaži sve kategorije",
    showOrHideSceneStrip: "Prikaži ili sakrij traku scena",
    shows: "Emisije",
    signInToClaimRequests: "Prijavite se da preuzmete zahtjeve.",
    signInToCreateAPlaylist: "Prijavite se da kreirate plejlistu.",
    signInToCreateASubtitle: "Prijavite se da kreirate zahtjev za titl/sinhronizaciju.",
    signInToDiscussThisSeries: "Prijavite se da raspravljate o ovoj seriji.",
    signInToEnableReleaseReminders: "Prijavite se da omogućite podsjetnike za izdanja.",
    signInToExportFollowedSeries: "Prijavite se da izvezete kalendar praćenih serija.",
    signInToFollowThisSeries: "Prijavite se da pratite ovu seriju.",
    signInToLikePosts: "Prijavite se da lajkujete objave.",
    signInToManageYourWatchlist: "Prijavite se da upravljate svojom listom za gledanje",
    signInToMarkEpisodeProgress: "Prijavite se da označite napredak epizode.",
    signInToRateThisSeries: "Prijavite se da ocijenite ovu seriju.",
    signInToReviewContributions: "Prijavite se da pregledate doprinose.",
    signInToSave: "Prijavite se da sačuvate",
    signInToSaveToWatch: "Prijavite se da sačuvate na Gledaj kasnije",
    signInToSaveToYour: "Prijavite se da sačuvate na svoju listu za gledanje.",
    signInToSendVideosTo: "Prijavite se da šaljete videe u direktne ili grupne chatove.",
    signInToSharePosts: "Prijavite se da dijelite objave.",
    signInToUpvoteRequests: "Prijavite se da glasate za zahtjeve.",
    signInToUpvote: "Prijavite se da glasate.",
    signInToViewFollowedChannels: "Prijavite se da vidite praćene kanale",
    signInToVoteInPolls: "Prijavite se da glasate u anketama.",
    signInToYourKurotubeAccount: "Prijavite se na svoj KuroTube račun da šaljete direktne poruke i pridružite se grupnim chatovima u realnom vremenu.",
    simulcastReleaseCalendar: "Kalendar istovremenih izdanja",
    slowModeSeconds: "Spori režim (sekunde)",
    sortBy: "Sortiraj po",
    start1On1Chat: "Započni 1-na-1 chat",
    startWatchingAnyVideoOrShort: "Počnite gledati bilo koji video ili Short — vaša aktivnost će se pojaviti baš ovdje.",
    startsAt: "Počinje u",
    subProfileWithKidFriendlyContent: "Podprofil s filterom sadržaja prilagođenog djeci",
    submitTrack: "Pošalji zapis",
    subscriptionOptions: "Opcije pretplate",
    subscriptionsExportedToOpml: "Pretplate su izvezene u OPML",
    subscriptionsFeed: "Feed pretplata",
    subtitleDubbingQuestBoard: "Tabla zadataka za titlove i sinhronizaciju",
    subtitleFileHasNoValidDialogue: "Datoteka titlova nema važećih dijaloga.",
    subtitleFormatMustBeVttSrt: "Format titlova mora biti .vtt, .srt ili .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Dodirnite bilo koji istaknuti datum da pregledate izdanja",
    tapCardForProfileFullCatalog: "Dodirnite karticu za profil i potpuni katalog",
    targetEpisode: "Ciljana epizoda",
    targetUserNotFound: "Ciljani korisnik nije pronađen.",
    targetVideo: "Ciljani video",
    targetVideoNotFound: "Ciljani video nije pronađen.",
    tellViewersAboutYourChannelAnd: "Recite gledaocima o svom kanalu i rasporedu otpremanja...",
    the15MinutePostEditWindow: "15-minutni prozor za uređivanje objave je istekao.",
    theAccountOwnerHasHiddenSaved: "Vlasnik računa je sakrio sačuvane plejliste prema svojim postavkama privatnosti.",
    theChannelOwnerHasTemporarilyDisabled: "Vlasnik kanala je privremeno onemogućio objave od pratilaca.",
    theCreatorDisabledCommunityContributionsFor: "Kreator je onemogućio doprinose zajednice za ovaj video.",
    thisRequestHasAlreadyBeenFulfilled: "Ovaj zahtjev je već ispunjen.",
    thisUserDoesNotAcceptIncoming: "Ovaj korisnik ne prihvata dolazne poruke.",
    timeCapsule: "Vremenska kapsula",
    timeCapsuleMode: "Režim vremenske kapsule",
    timeCapsuleUnlockTime: "Vrijeme otključavanja vremenske kapsule",
    timeCapsuleCommentContentIsLocked: "Sadržaj komentara vremenske kapsule je zaključan do vremena otključavanja.",
    today: "DANAS",
    toggleWatchlist: "Uključi/isključi listu za gledanje",
    tomorrow1200: "Sutra 12:00",
    tonight1900: "Večeras 19:00",
    topComments: "Najbolji komentari",
    topRated: "Najbolje ocijenjeno",
    topic: "Tema",
    topicTag: "Oznaka teme",
    totalEpisodes: "Ukupno epizoda",
    trackType: "Tip zapisa",
    translateComment: "Prevedi komentar",
    tryChangingYourSearchKeywordsOr: "Pokušajte promijeniti ključne riječi pretrage ili odabrati filter \"Sve\".",
    unableToOpenConversation: "Nije moguće otvoriti razgovor.",
    unableToOpenDmConversation: "Nije moguće otvoriti DM razgovor.",
    unclaim: "Odustani od preuzimanja",
    unfollow: "Prestani pratiti",
    unfollowedSeries: "Serija više nije praćena.",
    unsupportedFormatChoosePngJpgJpeg: "Nepodržan format. Odaberite .png, .jpg, .jpeg, .heic ili .gif",
    upTo9Images: "Do 9 slika",
    uploadImage: "Otpremi sliku",
    user: "Korisnik",
    videoFeed: "Video feed",
    videoLinkCopied: "Link videa je kopiran!",
    videoOptions: "Opcije videa",
    videoRemovedFromWatchHistory: "Video je uklonjen iz historije gledanja.",
    videoSentToNewChat: "Video je poslat u novi chat!",
    videoSharedToConversation: "Video je podijeljen u razgovor!",
    videoSharedToDynamicPostsFeed: "Video je podijeljen na feed dinamičkih objava!",
    videosYouSavedToWatchLater: "Videi koje ste sačuvali za Gledaj kasnije.",
    videosYouWatchWillAutomaticallyAppear: "Videi koje gledate će se automatski pojaviti ovdje.",
    viewChannel: "Pogledajte kanal →",
    viewFullWeeklySchedule: "Pogledajte potpuni sedmični raspored",
    viewKurowrapped: "Pogledajte KuroWrapped",
    viewPlaylist: "Pogledajte plejlistu",
    viewPlaylistDetails: "Pogledajte detalje plejliste",
    viewSeries: "Pogledajte seriju",
    viewVideo: "Pogledajte video",
    viewVideoFeed: "Pogledajte video feed",
    viewer: "gledalac",
    viewingFollowersList: "Pregled liste pratilaca",
    visual: "Vizualno:",
    vote: "Glasaj",
    votes: "glasova",
    votes_2: "Glasovi",
    watchHistory: "Historija gledanja",
    watchHistoryIsEmpty: "Historija gledanja je prazna",
    watchHistoryRecordingPaused: "Snimanje historije gledanja je pauzirano.",
    watchHistoryRecordingResumed: "Snimanje historije gledanja je nastavljeno.",
    watchParty: "Zajedničko gledanje",
    watchPartyEventTitleIsRequired: "Potreban je naslov događaja zajedničkog gledanja.",
    watchPartyScheduleCreated: "Raspored zajedničkog gledanja je kreiran!",
    watchSeries: "Gledajte seriju",
    watching: "Gledanje",
    watchlist: "Lista za gledanje",
    watchlistCompletion: "Završetak liste za gledanje",
    watchlistStatus: "Status liste za gledanje",
    watchlistStatus_2: "Status liste za gledanje",
    watchlistUpdated: "Lista za gledanje je ažurirana",
    whenYouWatchAnimeCreateHighlight: "Kada danas gledate anime, kreirate istaknute isječke ili otključavate značke, ti trenuci će se ponovo pojaviti na ovaj datum sljedeće godine.",
    wordFilterCommaSeparated: "Filter riječi (odvojene zarezom)",
    words: "riječi",
    writeAConfidentialMessageForThe: "Napišite povjerljivu poruku za budućnost...",
    writeAMessageOrAttachMedia: "Prvo napišite poruku ili priložite medij.",
    writeAMessageAttachAnImage: "Napišite poruku, priložite sliku ili odaberite video za slanje.",
    writeAMessage: "Napišite poruku...",
    writeAReply: "Napišite odgovor...",
    writeYourPostContentFirst: "Prvo napišite sadržaj svoje objave",
    yesterday: "Jučer",
    you: "Vi",
    youAreBannedFromThisCircle: "Zabranjeni ste u ovom krugu.",
    youAreNotAMemberOf: "Niste član ovog razgovora.",
    youCannotBlockOrMuteYour: "Ne možete blokirati niti utišati svoj račun.",
    youCannotEditThisMessage: "Ne možete uređivati ovu poruku.",
    youCannotMessageYourOwnAccount: "Ne možete slati poruke svom računu.",
    youDoNotHavePermissionTo: "Nemate dozvolu da uređujete serije u vlasništvu drugog kreatora.",
    youHaveNotSubmittedAnyContributions: "Još niste poslali nijedan doprinos.",
    youLeftTheCircle: "Napustili ste krug.",
    yourAccountIsCurrentlyRestricted: "Vaš račun je trenutno ograničen.",
    yourAccountIsSuspendedAndCannot: "Vaš račun je suspendovan i ne može obavljati društvene interakcije.",
    yourCategory: "Vaša kategorija",
    yourCustomPlaylistsAndWatchLater: "Vaše prilagođene plejliste i kolekcija Gledaj kasnije.",
    yourRating110: "Vaša ocjena (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] otkriven",
    speakerLabelsDetected: " • Oznake govornika otkrivene",
    areAutoDetected: " se automatski otkrivaju).",
    atOnce: " odjednom.",
    selectChannelVideo: "-- Odaberite video kanala --",
    optional: "(Opcionalno)",
    addEpisodeToSeason: "+ Dodajte epizodu sezoni",
    addOption: "+ Dodajte opciju",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: uživo emitovanje niske latencije direktno s kamere s tokenima soba po kreatoru.",
    msg_100Standard: "100 (standardno)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live ili Livepeer Studio: prima RTMP strimove iz OBS/mobilnih aplikacija i distribuira HLS (.m3u8) URL-ove KuroTube plejeru.",
    msg_250Strict: "250 (strogo)",
    msg_3MeanwhileUseThePremiereFeature: "3. U međuvremenu, koristite funkciju Premijera iznad za sinhronizovana zajednička gledanja s čekaonicom i pravim uživo chatom.",
    msg_30QuickTest: "30 (brzi test)",
    aRevokedApiKeyCannotBe: "Opozvani API ključ se ne može rotirati. Kreirajte novi ključ.",
    aRevokedWebhookCannotBeRe: "Opozvani webhook se ne može ponovo omogućiti.",
    aBExperimentStarted: "A/B eksperiment je započet!",
    aBExperiments: "A/B eksperimenti",
    aBExperimentsTitleThumbnail: "A/B eksperimenti (naslov i sličica)",
    aVDurationDelta: "A/V delta trajanja",
    accountSuspensionBan: "Suspenzija računa (ban)",
    activeEventsOnVideo: "Aktivni događaji na videu",
    activeThumbnailPreview: "Pregled aktivne sličice",
    addCard: "Dodaj karticu",
    addChapter: "Dodaj poglavlje",
    addCharacterVoiceActorMusicLocation: "Dodajte detalje o liku, glasovnom glumcu, muzici, lokaciji i zanimljivostima na vremenskoj liniji",
    addDescription: "Dodaj opis",
    addDetails: "Dodaj detalje",
    addEndScreen: "Dodaj završni ekran",
    addEventToTimeline: "Dodaj događaj na vremensku liniju",
    addFromGallery: "Dodaj iz galerije",
    addOption_2: "Dodaj opciju",
    addRecordingLocationAndChooseA: "Dodajte lokaciju snimanja i odaberite KuroTube zonu kategorije",
    addShortsAudio: "Dodaj Shorts audio",
    addToPlaylist: "Dodaj u plejlistu",
    addVideoInfoTrivia: "Dodajte informacije o videu i zanimljivosti",
    addVideoInteractions: "Dodajte interakcije videa",
    addWebhookSubscription: "Dodaj Webhook pretplatu",
    additionalEvidenceNoteOptional: "Dodatna bilješka o dokazima (opcionalno)",
    adminOnly: "Samo admin.",
    ageRestriction18Only: "Dobno ograničenje (samo 18+)",
    aiContentDisclosed: "AI sadržaj je otkriven",
    allAlbums: "Svi albumi",
    allChannelVideos: "Svi videi kanala",
    allInteractionsDisabled: "Sve interakcije su onemogućene",
    allTime: "Sve vrijeme",
    allVisibility: "Sva vidljivost",
    allowCamera: "Dozvoli kameru",
    allowCameraAndMicrophoneAccessTo: "Dozvolite pristup kameri i mikrofonu da započnete snimanje Shortsa.",
    allowCameraAndMicrophoneSoLive: "Dozvolite kameru i mikrofon da uživo pregled ostane aktivan.",
    allowEmbeddingEmbedOembed: "Dozvoli ugradnju (Embed i oEmbed)",
    allowOtherCreatorsToUseAudio: "Dozvolite drugim kreatorima da koriste audio ili isječke za Shorts remikse.",
    allowPartnerCreatorsToCollaborateAnd: "Dozvolite partnerskim kreatorima da sarađuju i povežu ovaj video.",
    allowReactionBarAndFloatingReactions: "Dozvolite traku reakcija i plutajuće reakcije duž vremenske linije videa.",
    allowReactionDuets: "Dozvoli Reaction duete",
    allowTheDislikeFeedbackButtonTo: "Dozvolite da se dugme za povratne informacije Ne sviđa mi se pojavi ispod plejera.",
    allowThisVideoToBeEmbedded: "Dozvolite da ovaj video bude ugrađen na vanjske sajtove putem chromeless embed-a, oEmbed-a i RSS-a.",
    allowViewersToCapturePngWebp: "Dozvolite gledaocima da snime PNG/WebP kadrove ili snime kratke petlje iz ovog videa.",
    allowViewersToClip560s: "Dozvolite gledaocima da isjeku segmente od 5-60s za dijeljenje na stranici Isječka.",
    allowViewersToRecordSideBy: "Dozvolite gledaocima da snime reakcijske videe jedan pored drugog ili Slika-u-slici s pripisivanjem originalnog izvora.",
    allowViewersToSubmitCommunitySubtitles: "Dozvolite gledaocima da pošalju titlove zajednice ili zapise sinhronizacije za ovaj video.",
    allowViewersToWriteAndDiscuss: "Dozvolite gledaocima da pišu i raspravljaju u sekciji komentara.",
    alreadyLiveAiredNow: "Već uživo / emitovano sada",
    alteredOrSyntheticAiContent: "Izmijenjeni ili sintetički AI sadržaj",
    alternativeVideoResolution: "Alternativna rezolucija videa",
    alternativeVideoTrackLabel: "Oznaka alternativnog video zapisa",
    anAiUsageDisclosureLabelWill: "Oznaka o otkrivanju upotrebe AI će biti priložena detaljima videa.",
    anIssueOccurredWhileLoadingThe: "Došlo je do problema pri učitavanju panela KuroTube Studio.",
    analyticsTimeRange: "Vremenski raspon analitike",
    analyzingVideo: "Analiziranje videa...",
    anyoneCanDiscover: "Svako može otkriti",
    apiWebhookUsageMetricsLiveData: "Metrike korištenja API i Webhook-a (uživo podaci)",
    apiKeyCreatedSaveItNow: "API ključ je kreiran. Sačuvajte ga sada jer se prikazuje samo jednom.",
    apiKeyName: "Ime API ključa",
    apiKeyNameCannotBeEmpty: "Ime API ključa ne može biti prazno.",
    apiKeyNotFoundOrDoes: "API ključ nije pronađen ili vam ne pripada.",
    apiKeyPermanentlyRevoked: "API ključ je trajno opozvan.",
    apiKeyRotatedThePreviousKey: "API ključ je rotiran. Prethodni ključ je odmah deaktiviran.",
    appealApproved: "Žalba je odobrena",
    appealReason: "Razlog žalbe",
    appealReasonIsRequired: "Potreban je razlog žalbe.",
    appealRecordNotFound: "Zapis žalbe nije pronađen.",
    appealSentToAdminModerationTeam: "Žalba je poslata Admin timu za moderaciju",
    appears: "Pojavljuje se",
    applyVisibility: "Primijeni vidljivost",
    applyWinner: "Primijeni pobjednika",
    approvePublishCard: "Odobri i objavi karticu",
    approveShow: "Odobri i prikaži",
    asset: "Resurs:",
    attachYourChannelVideoOptional: "Priložite video svog kanala (opcionalno)",
    attributes: "Atributi",
    audience: "Publika",
    audienceRetentionCurvePerSecond: "Krivulja zadržavanja publike (po sekundi)",
    audioDescriptionAd: "Audio opis (AD)",
    audioDescriptionAdTracksMustBe: "Zapisi audio opisa (AD) moraju biti tipa audio.",
    audioDubbingInstrumentalTrack: "Zapis audio sinhronizacije / instrumentala",
    audioDubbingLanguage: "Jezik audio sinhronizacije",
    audioDubbingTracks: "Zapisi audio sinhronizacije",
    audioSyncOffsetMilliseconds: "Pomak sinhronizacije zvuka u milisekundama",
    audioTrackLabel: "Oznaka audio zapisa",
    audioTrackLabelEGEnglish: "Oznaka audio zapisa (npr. engleska sinhronizacija / audio opis)",
    audio: "Audio:",
    auditHistory: "Historija revizije",
    authenticationScopes: "Autentifikacija i opsezi",
    authenticationIsRequiredToManageThe: "Autentifikacija je potrebna za upravljanje Creator API-jem.",
    autoSelectTimerSeconds: "Tajmer za automatski odabir (sekunde)",
    avgLatency: "Prosj. latencija",
    avgViews: "prosj. pregleda",
    avgWatch: "Prosj. gledanje:",
    back1Second: "Nazad 1 sekundu",
    backFromDescription: "Nazad iz opisa",
    backToStudioCameraGallery: "Nazad na Studio kameru i galeriju",
    backdrop: "Pozadina",
    bearerApiKeyForEndpointTest: "Bearer API ključ za test endpoint-a",
    bestPublishingHours: "Najbolji sati za objavljivanje",
    blockDanmakuSender: "Blokiraj pošiljaoca danmaku komentara",
    blockUser: "Blokiraj korisnika",
    brandSponsorPartnerNameOptional: "Naziv brenda / sponzorskog partnera (opcionalno)",
    broadcastPremiereDetails: "Detalji emitovanja i premijere",
    broadcastTitle: "Naslov emitovanja",
    broadcastTitleCannotBeEmpty: "Naslov emitovanja ne smije biti prazan.",
    broadcastVisibility: "Vidljivost emitovanja",
    browserWebviewWebrtcSupport: "Podrška za preglednik/WebView WebRTC:",
    bulkChangeVisibility: "Grupna promjena vidljivosti",
    bulkChangeZone: "Grupna promjena zone",
    by: "Autor",
    calloutText: "Tekst napomene",
    calls: "pozivi",
    cameraHidden: "Kamera skrivena",
    cameraIsNotReadyEnableCamera: "Kamera nije spremna. Omogućite dozvolu za kameru da biste snimali.",
    camera: "Kamera:",
    cancelCheck: "Otkaži provjeru",
    cancelEdit: "Otkaži uređivanje",
    cancelTimer: "Otkaži tajmer",
    cannotRotateTheSecretOnA: "Nije moguće rotirati tajnu na opozvanom webhook-u.",
    cardTargetVideo: "Ciljani video kartice",
    cardsEndScreens: "Kartice i završni ekrani",
    changeSchedule: "Promijeni raspored",
    channelAnalytics: "Analitika kanala",
    chapter: "Poglavlje",
    chapterEditorTimeline: "Uređivač poglavlja (vremenska linija)",
    chapterMarker: "Oznaka poglavlja",
    chapterName: "Naziv poglavlja",
    chapterTitle: "Naslov poglavlja",
    checkCancelledYouCanRetryAnytime: "Provjera otkazana. Možete ponovo pokušati bilo kada bez gubitka promjena u nacrtu.",
    checkVideoQualityBeforePublishing: "Provjerite kvalitet videa prije objavljivanja",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Provjerava metapodatke, sličicu, preklapanje/brzinu titlova, tamne kadrove videa i nivoe zvuka na uređaju prije objavljivanja. Samo kritični problemi blokiraju objavljivanje; privatni nacrti se uvijek mogu sačuvati.",
    choiceOptions24Options: "Opcije izbora (2–4 opcije)",
    chooseARecordingLimitFrom15: "Odaberite ograničenje snimanja od 15 do 180 sekundi",
    chooseAVideoFrameOrUpload: "Odaberite kadar iz videa ili otpremite vlastitu sliku",
    chooseFileFromDevice: "Odaberite datoteku sa uređaja...",
    chooseMp3AudioFromDevice: "Odaberite MP3 / audio sa uređaja",
    chunkedUploadQueue: "Red čekanja za otpremanje u dijelovima",
    cleanChannelStatus: "Čist status kanala",
    clearLanguageSearch: "Očisti pretragu jezika",
    clearLocation: "Očisti lokaciju",
    clicks: "Klikovi:",
    clipLinkCopied: "Link klipa kopiran!",
    clipPublished: "Klip objavljen!",
    clipTitle: "Naslov klipa",
    closeAudioPicker: "Zatvori birač zvuka",
    closeBroadcastDetails: "Zatvori detalje emitovanja",
    closeDurationModal: "Zatvori modal trajanja",
    closeKurotubeStudio: "Zatvori KuroTube Studio",
    closeLiveBroadcast: "Zatvori emitovanje uživo",
    closeLiveModal: "Zatvori modal uživo",
    closePost: "Zatvori objavu",
    closeShortsCamera: "Zatvori Shorts kameru",
    collaboration: "Saradnja",
    collaborationCommentsClipsReactionDuetRemix: "Saradnja, komentari, klipovi, reakcija duet, remiks i danmaku",
    commaSeparatedTagsAnimeAction: "Oznake odvojene zarezom (Anime, Akcija...)",
    commentModerationUpdated: "Moderacija komentara ažurirana",
    comments: "komentari",
    comments_2: "Komentari",
    community: "Zajednica",
    communityViewerPermissions: "Dozvole zajednice i gledalaca",
    communityContributionReviewQueue: "Red čekanja za pregled doprinosa zajednice",
    communityContributionsSubDub: "Doprinosi zajednice (titl i sinhronizacija)",
    communityGuidelinesViolation: "Kršenje smjernica zajednice",
    communityPostPublished: "Objava zajednice objavljena",
    communityPostPublished_2: "Objava zajednice objavljena!",
    confirmReject: "Potvrdi odbijanje",
    connectingDeviceCamera: "Povezivanje kamere uređaja...",
    connectingLiveCamera: "Povezivanje kamere uživo...",
    contentIsIntendedForGeneralAudiences: "Sadržaj je namijenjen općoj publici, tinejdžerima ili odraslima.",
    contributionRejectedWithReasonSentTo: "Doprinos odbijen, a razlog je poslan podnosiocu.",
    contributor: "Saradnik:",
    controlWhoCanSeeThisVideo: "Kontrolišite ko može vidjeti ovaj video",
    copiedToClipboard: "Kopirano u međuspremnik",
    copy: "Kopiraj",
    copyClipLink: "Kopiraj link klipa",
    copyCurl: "Kopiraj cURL",
    copyTheLinkAboveManually: "Ručno kopirajte link iznad.",
    correct: "Tačno",
    couldNotDecodeInThisBrowser: "Nije moguće dekodirati u ovom pregledniku",
    coverImageUrl: "URL naslovne slike",
    createATitleTypeToMention: "Napravite naslov (upišite @ da spomenete kanal)",
    createAVertical916Upload: "Napravite vertikalno 9:16 otpremanje",
    createClip: "Napravi klip",
    createClip560s: "Napravi klip (5–60 s)",
    createCommunityPost: "Napravi objavu zajednice",
    createNewApiKey: "Napravi novi API ključ",
    createNewPlaylist: "Napravi novu plejlistu",
    createNewSeries: "Napravi novi serijal",
    createPost: "Napravi objavu",
    creating: "Kreiranje...",
    creatorApiRestEndpointTester: "Tester REST krajnjih tačaka Creator API-ja",
    creatorApiWebhooksIntegrationAnalytics: "Creator API, webhooku i analitika integracije",
    creatorChannelNotFoundForThis: "Kreativni kanal nije pronađen za ovaj nalog.",
    creatorOriginalWork: "Originalno djelo kreatora",
    creatorStudioMenu: "Meni Creator Studija",
    critical: "Kritično",
    criticalIssuesFoundDuringPreFlight: "Kritični problemi pronađeni tokom provjere prije objavljivanja.",
    customThumbnailPngJpgWebp: "Prilagođena sličica (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Moderacija danmaku komentara ažurirana",
    decisionPointBranch: "Tačka odluke (grananje)",
    decisionTypeToAppeal: "Vrsta odluke za žalbu",
    declarePaidSponsorshipsOrBrandPartnerships: "Prijavite plaćena sponzorstva ili partnerstva s brendovima",
    defaultPublicationZone: "Zadana zona objavljivanja",
    deleteCard: "Obriši karticu",
    deleteChapter: "Obriši poglavlje",
    deleteCommunityPost: "Obriši objavu zajednice",
    deleteEndScreen: "Obriši završni ekran",
    deletePlaylist: "Obriši plejlistu",
    deletePost: "Obriši objavu",
    deleteSelected: "Obriši odabrano",
    deleteSeries: "Obriši serijal",
    deleteVideo: "Obriši video",
    delta: "Delta",
    devicePhoto: "Fotografija uređaja",
    directViewersToOtherEpisodesOr: "Usmjerite gledaoce na druge epizode ili videe na vašem kanalu",
    disableC: "Onemogući C",
    displayFloatingLiveCommentsDirectlyOver: "Prikaži plutajuće komentare uživo direktno preko video plejera.",
    doNotAttachAVideo: "Nemojte priložiti video",
    doesNotMeetTrackQualityStandards: "Ne ispunjava standarde kvaliteta numere.",
    donTShowThisVideoTo: "Nemojte prikazivati ovaj video gledaocima mlađim od 18 godina.",
    draft: "NACRT",
    draftHidden: "Nacrt (skriveno)",
    draftSaved: "Nacrt sačuvan",
    dragClipEnd: "Prevucite kraj klipa",
    dragClipStart: "Prevucite početak klipa",
    dragTheScrubberToPreviewLyrics: "Prevucite klizač da pregledate tajming teksta pjesme...",
    dubbedAlternativeVersion: "Sinhronizovana / alternativna verzija",
    eGOriginalWorkLicensePermission: "npr. dozvola licence za originalno djelo ili kontekst klipa",
    edit: "Uredi",
    editApprove: "Uredi i odobri",
    editApproveXRaySuggestion: "Uredi i odobri X-Ray prijedlog",
    editTracks: "Uredi i numere",
    editStreamDetails: "Uredi detalje strima",
    editThumbnail: "Uredi sličicu",
    editVideoThumbnail: "Uredi sličicu videa",
    editXRayCard: "Uredi X-Ray karticu",
    effects: "Efekti",
    enableADisclosureLabelIfVisuals: "Omogućite oznaku otkrivanja ako su vizuali, glasovi ili realistične scene generisani pomoću AI-ja.",
    enableCameraMicrophone: "Omogući kameru i mikrofon",
    enableIfTheVideoCoversPlot: "Omogućite ako video otkriva završetke radnje; gledaoci sa uključenim Spoiler Guard-om dobit će upozorenje prije pregleda/sadržaja komentara.",
    end: "Kraj",
    endScreenTargetVideo: "Ciljani video završnog ekrana",
    endScreens: "Završni ekrani",
    endpointsCopyExamples: "Krajnje tačke i primjeri za kopiranje",
    enterAtLeast2PollOptions: "Unesite najmanje 2 opcije ankete.",
    enterBroadcastOrPremiereTitle: "Unesite naslov emitovanja ili premijere...",
    episodeAddedToSeason: "Epizoda dodana u sezonu!",
    episodeTitle: "Naslov epizode",
    errorsRateLimit: "Greške / ograničenje brzine",
    eventType: "Vrsta događaja",
    events: "Događaji:",
    exampleEpicClimaxBattleMoment: "Primjer: Epski vrhunac bitke!",
    exampleNewEpisodeQACasual: "Primjer: Q&A o novoj epizodi, opušteni razgovor...",
    exampleStudioAnimediaId: "Primjer: ID studija Animedia",
    experiments: "eksperimenti",
    explainWhyThisModerationDecisionShould: "Objasnite zašto bi ovu odluku moderacije trebalo ponovo razmotriti...",
    failedToAddEpisode: "Nije uspjelo dodavanje epizode.",
    failedToAddSeason: "Nije uspjelo dodavanje sezone.",
    failedToApplyBulkAction: "Nije uspjela primjena grupne radnje.",
    failedToApplyWinner: "Nije uspjela primjena pobjednika.",
    failedToApproveContribution: "Nije uspjelo odobravanje doprinosa.",
    failedToCopyText: "Nije uspjelo kopiranje teksta.",
    failedToCreateApiKey: "Nije uspjelo kreiranje API ključa.",
    failedToCreateClip: "Nije uspjelo kreiranje klipa.",
    failedToCreatePlaylist: "Nije uspjelo kreiranje plejliste.",
    failedToCreateSeries: "Nije uspjelo kreiranje serijala.",
    failedToCreateWebhook: "Nije uspjelo kreiranje webhook-a.",
    failedToDeletePlaylist: "Nije uspjelo brisanje plejliste.",
    failedToDeletePost: "Nije uspjelo brisanje objave.",
    failedToDeleteSeries: "Nije uspjelo brisanje serijala.",
    failedToDeleteTrack: "Nije uspjelo brisanje numere.",
    failedToDeleteXRayCard: "Nije uspjelo brisanje X-Ray kartice.",
    failedToGenerateAiSubtitles: "Nije uspjelo generisanje AI titlova.",
    failedToImportShortVideo: "Nije uspio uvoz Short videa.",
    failedToLoadStudioApiData: "Nije uspjelo učitavanje podataka Studio API-ja.",
    failedToLoadStudioManagementData: "Nije uspjelo učitavanje podataka upravljanja studijem.",
    failedToModerateComment: "Nije uspjela moderacija komentara.",
    failedToModerateDanmaku: "Nije uspjela moderacija danmaku komentara.",
    failedToPrepareVideoDraft: "Nije uspjela priprema nacrta videa.",
    failedToProcessGalleryVideo: "Nije uspjela obrada videa iz galerije.",
    failedToProcessSuggestion: "Nije uspjela obrada prijedloga.",
    failedToProcessXRaySuggestion: "Nije uspjela obrada X-Ray prijedloga.",
    failedToPublishPost: "Nije uspjelo objavljivanje objave.",
    failedToReachWebhookEndpointCheck: "Nije uspjelo dostizanje webhook krajnje tačke (provjerite CORS / povezivost servera).",
    failedToReadVideoFileMetadata: "Nije uspjelo čitanje metapodataka video datoteke.",
    failedToRejectContribution: "Nije uspjelo odbijanje doprinosa.",
    failedToReorderCards: "Nije uspjelo preuređivanje kartica.",
    failedToRevokeApiKey: "Nije uspjelo opozivanje API ključa.",
    failedToRevokeWebhook: "Nije uspjelo opozivanje webhook-a.",
    failedToRollbackToBaseline: "Nije uspjelo vraćanje na osnovnu verziju.",
    failedToRotateApiKey: "Nije uspjela rotacija API ključa.",
    failedToRotateWebhookSecret: "Nije uspjela rotacija tajne webhook-a.",
    failedToRunPreFlightQa: "Nije uspjelo pokretanje Pre-Flight QA analize medija.",
    failedToSaveABExperiment: "Nije uspjelo čuvanje A/B eksperimenta.",
    failedToSaveInteractiveEvent: "Nije uspjelo čuvanje interaktivnog događaja.",
    failedToSaveLyrics: "Nije uspjelo čuvanje teksta pjesme.",
    failedToSaveReleaseSchedule: "Nije uspjelo čuvanje rasporeda objavljivanja.",
    failedToSaveShortRecording: "Nije uspjelo čuvanje Short snimka.",
    failedToSaveVideoChanges: "Nije uspjelo čuvanje promjena videa.",
    failedToSaveXRayCard: "Nije uspjelo čuvanje X-Ray kartice.",
    failedToSaveXRayEdit: "Nije uspjelo čuvanje X-Ray uređivanja.",
    failedToSubmitAppeal: "Nije uspjelo slanje žalbe.",
    failedToTriggerWebhookEvent: "Nije uspjelo pokretanje webhook događaja.",
    failedToUpdateExperimentStatus: "Nije uspjelo ažuriranje statusa eksperimenta.",
    failedToUpdateStatus: "Nije uspjelo ažuriranje statusa.",
    failedToUpdateWebhookStatus: "Nije uspjelo ažuriranje statusa webhook-a.",
    failedToUploadTrack: "Nije uspjelo otpremanje numere.",
    failedToUploadVideoFile: "Nije uspjelo otpremanje video datoteke.",
    filterAnalyticsVideo: "Filtriraj analitički video",
    filterAttachedTracksList: "Filtriraj listu priloženih numera",
    filterLanguages: "Filtriraj jezike...",
    filterThumbnailTranslationsList: "Filtriraj listu prijevoda sličica",
    filterTracks: "Filtriraj numere...",
    filterVideoType: "Filtriraj vrstu videa",
    filterVisibility: "Filtriraj vidljivost",
    filters: "Filteri",
    fixSuggestion: "Prijedlog ispravke:",
    flip: "Okreni",
    forward1Second: "Naprijed 1 sekundu",
    frameLoopCapture: "Snimanje kadra i petlje",
    frameSamplingUnsupportedCorsBlocked: "Uzorkovanje kadrova nije podržano / CORS blokiran",
    generatingThumbnailSprite: "Generisanje sličice i sprite-a...",
    goLive: "Idi uživo",
    h: "h",
    heart: "Srce",
    hidden: "Skriveno",
    hideDraft: "Sakrij nacrt",
    homeCardPreview: "Pregled kartice početne stranice",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Pregledao/la sam nekritična upozorenja ispod i i dalje želim dozvoliti objavljivanje ovog videa.",
    importLrcVttFileToPreview: "Uvezi .LRC / .VTT datoteku za pregled",
    impressions: "Prikazi:",
    inClientWebviewSpaModeHttp: "U režimu klijentskog WebView/SPA, HTTP POST isporuke na vanjske krajnje tačke koriste direktni fetch i podliježu CORS politici odredišne krajnje tačke. U Cloud Functions implementacijama, isporuke se izvršavaju server-to-server bez CORS ograničenja.",
    inVideoCards: "Kartice u videu",
    indonesianDubbing: "Indonezijska sinhronizacija",
    integrationNameEGObsAutomation: "Naziv integracije (npr. OBS automatizacija)",
    interactiveEventSaved: "Interaktivni događaj sačuvan!",
    interactiveTimelineEditor: "Interaktivni uređivač vremenske linije",
    interactiveVideoBranchingQuizPoll: "Interaktivni video (grananje, kviz, anketa)",
    interactiveVideoAnalytics: "Analitika interaktivnog videa",
    intro: "Uvod",
    invalidFile: "Nevažeća datoteka.",
    invalidShortVideoFormat: "Nevažeći format Short videa.",
    isThisVideoMadeForKids: "Da li je ovaj video namijenjen djeci? (obavezno)",
    issueApiKey: "Izdaj API ključ",
    jumpSec: "Skok (sek)",
    kuroAnalytics: "Kuro analitika",
    kurotubeCreator: "KuroTube kreator",
    kurotubeCreatorChannel: "KuroTube kanal kreatora.",
    kurotubeGuest: "KuroTube gost",
    kurotubeStudioEncounteredAnError: "KuroTube Studio je naišao na grešku",
    kurotubeStudioManagementTools: "Alati za upravljanje KuroTube Studio-om",
    kurotubeStudioModes: "Režimi KuroTube Studio-a",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio prikazuje samo stvarne metrike iz vaših pregleda, vremena gledanja, komentara i pretplata. Otpremite i gledajte svoje videe da biste počeli bilježiti telemetriju.",
    kurotubeZoneCategory: "KuroTube zona / kategorija",
    last30Days: "Posljednjih 30 dana",
    last7Days: "Posljednjih 7 dana",
    last90Days: "Posljednjih 90 dana",
    lastUsed: "Posljednji put korišteno:",
    licenseDistributionRights: "Prava licence i distribucije",
    lighting: "Osvjetljenje",
    likes: "sviđanja",
    limit: "Ograničenje",
    liveAudio: "Audio uživo",
    liveInteractionModerationSyncedSettings: "Interakcija uživo i moderacija (sinhronizovane postavke)",
    liveReadinessPremiereSchedule: "Spremnost uživo i raspored premijere",
    liveStreamingStatus: "Status strimovanja uživo",
    liveTelemetryStatisticalVerdict: "Telemetrija uživo i statistička presuda",
    location: "Lokacija",
    locationContentZone: "Lokacija i zona sadržaja",
    locationZone: "Lokacija • Zona",
    lyricsJapanese: "Tekst pjesme (japanski)",
    lyricsContentOrFileIsEmpty: "Sadržaj teksta pjesme ili datoteka je prazan.",
    lyricsLabelEGRomajiEnglish: "Oznaka teksta pjesme (npr. Romaji + engleski prijevod)",
    lyricsLanguage: "Jezik teksta pjesme",
    lyricsTrackLabel: "Oznaka numere sa tekstom",
    madeForKids: "Namijenjeno djeci",
    madeSpecificallyForKids: "Napravljeno posebno za djecu",
    mainThumbnail: "Glavna sličica",
    manageContentPlaylists: "Upravljajte sadržajem i plejlistama",
    manageInteractionsCollaboration: "Upravljajte interakcijama i saradnjom",
    manageSha256HashedApiKeys: "Upravljajte SHA-256 heširanim API ključevima, REST krajnjim tačkama s ograničenjem brzine i HMAC-SHA256 potpisanim webhook-ovima.",
    manageStudio: "Upravljaj studijem",
    markAsInstrumentalTrackFor1: "Označi kao instrumentalnu numeru (za karaoke režim jednim dodirom)",
    markAsSpoilerFollowsSpoilerGuard: "Označi kao spojler (prati pravila Spoiler Guard-a)",
    markClipAsSpoiler: "Označi klip kao spojler",
    markThisVideoAsGreatFor: "Označite ovaj video kao odličan za vježbanje jezika uz Study Mode, hvatanje vokabulara iz titlova i ponavljanje redova.",
    markVideoAsSpoilerHeavy: "Označi video kao bogat spojlerima",
    max3ThumbnailVariants2Title: "Maks. 3 varijante sličica i 2 varijante naslova • 95% značajnost Z-testa + zaštita zadržavanja",
    maxRetries: "Maks. ponovnih pokušaja:",
    mediaMetadataCheckBeforePublishing: "Provjera medija i metapodataka prije objavljivanja",
    mentionChannel: "Spomeni kanal",
    messageCannotBeEmpty: "Poruka ne smije biti prazna.",
    mic: "Mikrofon",
    microphoneMuted: "Mikrofon isključen",
    minSamplesVariant: "Min. uzoraka / varijanta:",
    moderationWarning: "Upozorenje moderacije",
    more: "Više",
    moveDown: "Pomjeri dolje",
    moveUp: "Pomjeri gore",
    moveZone: "Pomjeri zonu",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV ili MKV • Automatski otvara ekran Dodaj detalje",
    multiPartSeries: "Višedijelni serijal",
    mute: "Isključi zvuk",
    muted: "Zvuk isključen",
    myVideoContainsPaidPromotion: "Moj video sadrži plaćenu promociju",
    newApiKeyShownOnceOnly: "Novi API ključ (prikazuje se samo jednom)",
    newEpisodeDraftViaApi: "Novi nacrt epizode putem API-ja",
    newPlaylistName: "Naziv nove plejliste",
    newPlaylistVisibility: "Vidljivost nove plejliste",
    newSeries: "Novi serijal",
    newShort: "Novi Short",
    newUpdateFromKurotubeStudio: "Novo ažuriranje iz KuroTube Studio-a!",
    newUpload: "Novo otpremanje",
    newUploadsAndInteractionsAreDisabled: "Nova otpremanja i interakcije su onemogućene dok administrator ne odobri vašu žalbu.",
    newVideo: "Novi video",
    noActiveABExperimentsYet: "Još nema aktivnih A/B eksperimenata. Otvorite uređivač videa u Mojim videima da započnete testiranje varijanti.",
    noApiKeysYetCreateYour: "Još nema API ključeva. Napravite prvi ključ iznad da pristupite Creator REST krajnjim tačkama.",
    noChaptersYetClickAddChapter: "Još nema poglavlja. Kliknite Dodaj poglavlje da podijelite segmente videa.",
    noCommentsOnYourVideosYet: "Još nema komentara na vašim videima.",
    noCommunityPostsForYourChannel: "Još nema objava zajednice za vaš kanal.",
    noCommunityXRaySuggestionsAwaiting: "Nema X-Ray prijedloga zajednice koji čekaju pregled.",
    noCompletePlaybackSessionsYetTo: "Još nema završenih sesija reprodukcije za izradu krive zadržavanja. Gledajte jedan od vaših videa na stranici za gledanje nekoliko sekundi da zabilježite stvarne uzorke.",
    noDanmakuOnYourVideosYet: "Još nema danmaku komentara na vašim videima.",
    noEndScreenVideoRecommendationsYet: "Još nema preporuka videa za završni ekran.",
    noIncomingContributionsForYourVideos: "Još nema dolaznih doprinosa za vaše videe.",
    noInteractiveCardsScheduledAtAny: "Još nema interaktivnih kartica zakazanih ni u jednom trenutku.",
    noInteractiveEventsDecisionQuizPoll: "Još nema zabilježenih interaktivnih događaja (odluka/kviz/anketa) ni odgovora gledalaca.",
    noInteractiveEventsYet: "Još nema interaktivnih događaja.",
    noMatchingChannelsFound: "Nisu pronađeni odgovarajući kanali.",
    noPlaylistsYetCreateYourFirst: "Još nema plejlisti. Napravite prvu plejlistu ispod.",
    noPremiereSchedulesYet: "Još nema zakazanih premijera",
    noRealAnalyticsDataYet: "Još nema stvarnih analitičkih podataka",
    noSavedPlaylistsYet: "Još nema sačuvanih plejlisti.",
    noSessionRecordsInThisCategory: "Još nema zapisa sesija u ovoj kategoriji.",
    noValidLyricsTimestampsFoundUse: "Nisu pronađeni važeći vremenski žigovi teksta pjesme (koristite LRC [mm:ss.xx] ili VTT format).",
    noValidSubtitleTimeCuesFound: "Nisu pronađene važeće vremenske oznake titlova (podržava VTT, SRT, ASS).",
    noVideosInThisFilter: "Nema videa u ovom filteru",
    noVideosOnThisChannelYet: "Još nema videa na ovom kanalu",
    noWebhookEventDeliveriesYet: "Još nema isporuka webhook događaja.",
    noXRayCardSuggestionsSubmitted: "Još nema poslanih prijedloga X-Ray kartica za vaše videe.",
    noXRayCardsForThis: "Još nema X-Ray kartica za ovaj video.",
    noItIsNotMadeFor: "Ne, nije namijenjeno djeci",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 verifikacija",
    nonCriticalWarningsAcknowledgedVideoIs: "Nekritična upozorenja potvrđena. Video je spreman za objavljivanje.",
    officialAnimatedSeries: "Zvanična animirana serija.",
    on: "UKLJUČENO",
    onlyAdminsOrModeratorsCanExecute: "Samo administratori ili moderatori mogu izvršavati radnje moderacije.",
    onlyAdminsOrModeratorsCanProcess: "Samo administratori ili moderatori mogu obrađivati žalbe.",
    onlyTheSha256HashIs: "Samo SHA-256 heš se čuva u bazi podataka. Rotirajte ključ ako ga izgubite.",
    openAnyVideoInTheContent: "Otvorite bilo koji video u kartici Sadržaj ili Uredi i numere, zatim postavite vidljivost na Zakazano / Premijera.",
    openQa: "Otvori QA",
    openWaitingRoom: "Otvori čekaonicu",
    option: "Opcija",
    optionalImageUrlHttpsOr: "Opcionalni URL slike (https://... ili ./...)",
    optionalLinkHttpsOrWatch: "Opcionalni link (https://... ili /watch/...)",
    orient: "Usmjeri",
    originalVideoLanguage: "Originalni jezik videa",
    paidPromotionBrand: "Plaćena promocija i brend",
    pasteYourBearerApiKeyKrt: "Zalijepite svoj Bearer API ključ (krt_live_...)",
    pathsCompleted: "putanje završene",
    pause: "Pauza",
    paused: "Pauzirano",
    percentageOfViewersRetainedUpTo: "Procenat gledalaca zadržanih do svakog vremenskog žiga na osnovu stvarnih uzoraka reprodukcije.",
    personalizedAdsCertainFeaturesWillBe: "Personalizovani oglasi i određene funkcije bit će ograničeni radi sigurnosti djece.",
    pick: "Odaberi",
    pickAQuickPhotoOrUpload: "Odaberite brzu fotografiju ili otpremite iz galerije:",
    pickDeviceVideo: "Odaberi video sa uređaja",
    pickVideoFromGalleryDeviceStorage: "Odaberite video iz galerije / pohrane uređaja",
    playlistCreated: "Plejlista kreirana",
    playlistDeleted: "Plejlista obrisana",
    playlistNameEGEpisodes1: "Naziv plejliste (npr. Zbirka epizoda 1-12)",
    playlistNameEGFavoriteAnime: "Naziv plejliste (npr. Omiljeni anime 2026)",
    playlistTitleCannotBeEmpty: "Naslov plejliste ne smije biti prazan.",
    playlistVisibility: "Vidljivost plejliste",
    pleaseSignInFirstToAccess: "Molimo prvo se prijavite da pristupite KuroTube Studio-u.",
    pleaseWriteYourAppealReasonFirst: "Molimo prvo napišite razlog žalbe.",
    poll: "Anketa",
    pollOptions: "Opcije ankete",
    popularChoicePaths: "Popularne putanje izbora:",
    post: "Objava",
    postAttachment: "Prilog objave",
    postDeleted: "Objava obrisana",
    practice: "Vježba",
    practiceMode: "REŽIM VJEŽBE",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analiza otkazana. Nacrt videa ostaje siguran.",
    preFlightQaCompletedWithSome: "Pre-Flight QA završen s nekim nekritičnim upozorenjima.",
    preFlightQaReady: "Pre-Flight QA spreman",
    prePublishPreFlightQa: "Pre-Flight QA prije objavljivanja",
    premiereVideosFeatureACountdownWaiting: "Premijerni videi imaju čekaonicu s odbrojavanjem i ćaskanje uživo u realnom vremenu prije početka reprodukcije.",
    premieresScheduledReleases: "Premijere i zakazana objavljivanja",
    preparingAddDetailsScreen: "Priprema ekrana Dodaj detalje...",
    preparingThumbnails: "Priprema sličica...",
    preview: "Pregled",
    previewFrom: "Pregled od",
    primaryThumbnailDefault: "Primarna sličica (zadana)",
    private: "Privatno",
    privateVideoDraftTitle: "Naslov privatnog nacrta videa",
    privateDraft: "privatno/nacrt",
    proposer: "Predlagač:",
    public: "javno",
    public_2: "Javno",
    publicCommunityCircleFeed: "Javno • Feed zajednice i kruga",
    publishClip: "Objavi klip",
    publishPost: "Objavi objavu",
    publishVideosToCompareReleaseHour: "Objavite videe da uporedite učinak sata objavljivanja.",
    published: "Objavljeno",
    publishing: "Objavljivanje...",
    qaReportIsStaleReRun: "QA izvještaj je zastario • Ponovo pokrenite prije objavljivanja",
    questionOrInteractiveChoicePrompt: "Pitanje ili upit za interaktivni izbor...",
    queueHistory: "Red čekanja i historija",
    quizAccuracy: "Tačnost kviza:",
    quizAnswerExplanationShownAfterViewer: "Objašnjenje odgovora na kviz prikazano nakon što gledalac odgovori...",
    quotaOnDeviceProcessing: "Kvota i obrada na uređaju",
    range: "raspon",
    range15180Seconds: "raspon 15–180 sekundi",
    rateLimitErrorSchemaWebhookHmac: "Ograničenje brzine, šema grešaka i HMAC verifikacija webhook-a",
    reRunQa: "Ponovo pokreni QA",
    readyToEditDetails: "Spremno za uređivanje detalja",
    readyToSaveOnUploadSave: "Spremno za čuvanje pri otpremanju/čuvanju",
    realMultiViewerLiveStreamingIs: "Pravi striming uživo s više gledalaca nije simuliran niti lažiran u ovom lokalnom WebView okruženju jer RTMP/HLS ili WebRTC emitovanje zahtijeva vanjski ingest server i SFU/CDN.",
    realTimeAnalytics: "Analitika u realnom vremenu",
    realTimeDanmaku: "Danmaku u realnom vremenu",
    realTimeTimelineReactions: "Reakcije na vremenskoj liniji u realnom vremenu",
    reason: "Razlog:",
    recentContent: "Nedavni sadržaj",
    recommendedProductionIntegrationOptions: "Preporučene opcije produkcijske integracije:",
    recordingOutputIsEmptyMakeSure: "Izlaz snimanja je prazan. Provjerite da li je kamera aktivna ili uvezite video iz galerije.",
    redeliverySucceeded: "Ponovna isporuka uspjela!",
    refreshAnalytics: "Osvježi analitiku",
    regardlessOfYourLocationYouAre: "Bez obzira na vašu lokaciju, zakonski ste obavezni pridržavati se Zakona o zaštiti privatnosti djece na internetu (COPPA) i smjernica zajednice KuroTube-a.",
    regardlessOfYourLocationYouRe: "Bez obzira na vašu lokaciju, zakonski ste obavezni pridržavati se Zakona o zaštiti privatnosti djece na internetu (COPPA). Recite nam da li je vaš sadržaj namijenjen djeci.",
    regularVideo: "Običan video",
    releaseScheduleAddedToCalendar: "Raspored objavljivanja dodat u kalendar!",
    reload: "Ponovo učitaj",
    reloadStudio: "Ponovo učitaj Studio",
    remixCreation: "Kreiranje remiksa",
    removeAudio: "Ukloni audio",
    removeFromQueue: "Ukloni iz reda čekanja",
    removeImage: "Ukloni sliku",
    removePoll: "Ukloni anketu",
    replace: "Zamijeni",
    reportNotFound: "Izvještaj nije pronađen.",
    reselectFile: "Ponovo odaberite datoteku",
    responses: "odgovori",
    restrictCertainChatFeaturesPerCoppa: "Ograniči određene funkcije ćaskanja prema COPPA politici",
    resume: "Nastavi",
    retouch: "Retuširaj",
    retry: "Pokušaj ponovo",
    retryFailed: "Ponovni pokušaj nije uspio.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: Sačekajte sekunde kada se vrati HTTP 429 RATE_LIMITED",
    reviewCommunitySubtitlesDubbingAndX: "Pregledajte titlove zajednice, sinhronizaciju i prijedloge X-Ray info kartica prije objavljivanja na stranici za gledanje.",
    reviewerNote: "Napomena recenzenta:",
    revoked: "Opozvano",
    rollbackBaseline: "Vrati osnovnu verziju",
    rotate: "Rotiraj",
    rotateSecret: "Rotiraj tajnu",
    rtcpeerconnectionAvailable: "RTCPeerConnection dostupan",
    runABTest: "Pokreni A/B test",
    running: "Pokretanje...",
    s: "s",
    savePublishCard: "Sačuvaj i objavi karticu",
    savePublishLyricsTrack: "Sačuvaj i objavi numeru s tekstom",
    saveCardChanges: "Sačuvaj promjene kartice",
    saveDraft: "Sačuvaj nacrt",
    saveNewSeries: "Sačuvaj novi serijal",
    savePlaylist: "Sačuvaj plejlistu",
    savePrivateDraft: "Sačuvaj privatni nacrt",
    saveSchedule: "Sačuvaj raspored",
    saveSettings: "Sačuvaj postavke",
    saveThisVideoToYourChannel: "Sačuvajte ovaj video u zbirku plejlisti ili serijal vašeg kanala",
    saveWebhook: "Sačuvaj webhook",
    sceneContextDescription: "Opis konteksta scene...",
    schedulePremiere: "Zakaži i premijera",
    scheduleEpisodeRelease: "Zakaži objavljivanje epizode",
    scheduleLatestVideoAsPremiere: "Zakaži najnoviji video kao premijeru",
    scheduleNotSet: "Raspored nije postavljen",
    scheduled: "Zakazano",
    scheduledReleaseTime: "Zakazano vrijeme objavljivanja",
    scheduledReleaseTime_2: "Zakazano vrijeme objavljivanja",
    sdhDeafHohSfxSpeakers: "SDH (gluhi/nagluvi: [SFX] i govornici)",
    sdhTracksMustBeOfType: "SDH numere moraju biti vrste titl.",
    searchAiCaptionTargetLanguage: "Pretraži ciljni jezik AI titlova...",
    searchOrTypeCityCountryE: "Pretražite ili upišite grad / državu (npr. Tokio, Japan)",
    searchVideoTitleOrZone: "Pretražite naslov videa ili zonu...",
    searchingChannels: "Pretraga kanala...",
    seasonsFor: "Sezone za",
    sec: "sek",
    second: "Sekunda",
    secondsBeforeEnd: "Sekundi prije kraja",
    select916ShortsVideo: "Odaberite 9:16 Shorts video",
    selectASeasonAndVideoFirst: "Prvo odaberite sezonu i video.",
    selectAValidScheduledBroadcastTime: "Odaberite važeće zakazano vrijeme emitovanja.",
    selectAnImageFilePngJpg: "Odaberite slikovnu datoteku (PNG/JPG/WebP) za sličicu.",
    selectAnImageFilePngJpg_2: "Odaberite slikovnu datoteku (PNG/JPG/WebP) za prijevod sličice.",
    selectAtLeastOneValidApi: "Odaberite najmanje jedan važeći opseg dozvola API-ja.",
    selectAtLeastOneWebhookEvent: "Odaberite najmanje jednu vrstu webhook događaja.",
    selectAudience: "Odaberite publiku",
    selectFiles: "Odaberite datoteke",
    selectHd169VideoFile: "Odaberite HD / 16:9 video datoteku sa uređaja",
    selectLanguageForThumbnailTranslation: "Odaberite jezik za prijevod sličice",
    selectManually: "Odaberite ručno",
    selectMultiPartEpisodes: "Odaberite višedijelne epizode",
    selectRemovedVideo: "Odaberite uklonjeni video",
    selectRestEndpoint: "Odaberite REST krajnju tačku",
    selectVideoFile: "Odaberite video datoteku",
    selectVideoFilesToUpload: "Odaberite video datoteke za otpremanje",
    selected: "odabrano",
    seriesDeleted: "Serijal obrisan.",
    seriesId: "ID serijala",
    seriesTitleEGAzureHorizon: "Naslov serijala (npr. Azure Horizon)",
    sessions: "sesije",
    setAsPremiere: "Postavi kao premijeru",
    setTitleVisibilityAndAudienceCompliance: "Postavite naslov, vidljivost i usklađenost s publikom",
    setUpPremiereCountdown: "Postavite odbrojavanje premijere",
    shareLatestEpisodeAnnouncementsOrGreet: "Podijelite najave najnovijih epizoda ili pozdravite svoje fanove...",
    shareStreamLink: "Podijeli link strima",
    shortSeriesSynopsis: "Kratak sinopsis serijala...",
    shortsVertical916: "Shorts (vertikalno 9:16)",
    shortsVideoDuration: "Trajanje Shorts videa",
    shortsVideoDurationSlider15To: "Klizač trajanja Shorts videa od 15 do 180 sekundi",
    show: "Prikaži",
    showComment: "Prikaži komentar",
    showCountdownLiveChatRoomBefore: "Prikaži odbrojavanje i sobu za ćaskanje uživo prije reprodukcije videa.",
    showDanmaku: "Prikaži danmaku",
    showDislikeCount: "Prikaži broj nesviđanja",
    showLess: "Prikaži manje",
    shownWhenAViewerSLanguage: "Prikazuje se kada gledalac nema lokalizovanu sličicu na svom jeziku.",
    sign: "POTPIŠI",
    signInNow: "Prijavite se sada",
    signInToDeleteVideos: "Prijavite se da biste obrisali videe.",
    signInToKurotubeStudio: "Prijavite se u KuroTube Studio",
    signInToManageUploadQueues: "Prijavite se da upravljate redovima otpremanja, video sadržajem, analitikom zadržavanja i premijerama kanala.",
    signInToSubmitAnAppeal: "Prijavite se da pošaljete žalbu.",
    signLanguageInterpreterPip: "Tumač znakovnog jezika (PiP)",
    signLanguageTracksMustBeOf: "Numere znakovnog jezika moraju biti vrste video.",
    someTracksFailedToUpload: "Neke numere nisu uspjele da se otpreme.",
    splitEpisodeSegmentsSoViewersCan: "Podijelite segmente epizode da gledaoci mogu skočiti na ključne trenutke",
    standardDubbingAudio: "Standardna sinhronizacija / audio",
    standardKurotubeLicense: "Standardna KuroTube licenca",
    standardSubtitles: "Standardni titlovi",
    standardVideoVersion: "Standardna verzija videa",
    start: "Početak",
    startSeconds: "Početak (sekunde)",
    startPart: "Početni dio",
    startTimeForChapter: "Vrijeme početka poglavlja",
    stop: "Zaustavi",
    stopPracticeMode: "Zaustavi režim vježbe",
    stopShortsRecording: "Zaustavi Shorts snimanje",
    storageUsed: "Korištena pohrana:",
    studioComplianceQuality: "Usklađenost i kvalitet studija",
    studyFriendly: "Pogodno za učenje",
    studyFriendly_2: "Pogodno za učenje",
    submitModerationAppeal: "Pošalji žalbu na moderaciju",
    subtitleFileIsEmpty: "Datoteka titlova je prazna.",
    subtitleLabel: "Oznaka titla",
    subtitleLabelAutoFilledByLanguage: "Oznaka titla (automatski popunjena jezikom)",
    subtitleLanguage: "Jezik titla",
    subtitlesVttSrtAssAiCaptions: "Titlovi (VTT / SRT / ASS) i AI titlovi",
    subtitlesAudio: "Titlovi i audio",
    subtitlesLyricsAudioVideo: "Titlovi, tekst pjesme, audio i video",
    suchAsPaidProductPlacementSponsorships: "Kao što su plaćeno plasiranje proizvoda, sponzorstva ili preporuke.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Sinhronizovani tekst i karaoke (LRC / prošireni LRC / VTT)",
    tapUploadAboveToSelectA: "Dodirnite Otpremi iznad da odaberete video i dovršite detalje objavljivanja.",
    targetAiSubtitleLanguage: "Ciljni jezik AI titlova",
    tellViewersAboutYourVideoTimestamps: "Recite gledaocima o vašem videu, vremenskim žigovima, zaslugama ili #oznakama",
    testNewUploadEvent: "Testiraj događaj new_upload",
    testThumbnailsTitlesWithStatisticalSignificance: "Testirajte sličice i naslove sa statističkom značajnošću",
    testTitlesAndThumbnails: "Testirajte naslove i sličice",
    theVideoOwnerDisabledClipCreation: "Vlasnik videa je onemogućio kreiranje klipova za ovaj video.",
    thereAreNoActiveWarningsOr: "Nema aktivnih upozorenja ni moderacijskih sankcija na vašem nalogu.",
    thumbnailSubtitles: "Sličica i titlovi",
    thumbnailBUrlData: "URL / podaci sličice B",
    thumbnailCUrlData: "URL / podaci sličice C",
    thumbnailTranslations: "Prijevodi sličica",
    thumbnailVariantC: "Varijanta sličice C",
    time: "Vrijeme:",
    timestampSeconds: "Vremenski žig (sekunde)",
    titleEGFrierenSawanoHiroyuki: "Naslov (npr. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "A/B eksperiment naslova i sličice",
    titleThumbnailABExperiments: "A/B eksperimenti naslova i sličice",
    titleThumbnailRolledBackToBaseline: "Naslov i sličica vraćeni na osnovnu verziju.",
    titleThumbnailOrTrackListChanged: "Naslov, sličica ili lista numera promijenjeni su od posljednjeg QA izvještaja. Ponovo pokrenite QA prije objavljivanja da rezultati ostanu tačni.",
    to: "do",
    toHelpViewersDiscoverYourVideo: "da pomognete gledaocima da otkriju vaš video.",
    topicBroadcastNote: "Tema / napomena emitovanja",
    totalCalls: "Ukupno poziva",
    totalDuration: "Ukupno trajanje:",
    totalViews: "ukupno pregleda",
    trackRemoved: "Numera uklonjena",
    trackVersionHistory: "Historija verzija numere",
    unlisted: "nelistirano",
    unlisted_2: "Nelistirano",
    unpin: "Otkači",
    unsupportedVideoFormat: "Nepodržan format videa.",
    upcomingEpisodeTitle: "Naslov nadolazeće epizode",
    upload: "Otpremi",
    upload1OrMultipleAudioDubs: "Otpremite 1 ili više audio sinhronizacija",
    upload1OrMultipleVideoDub: "Otpremite 1 ili više video sinhronizovanih numera",
    upload1OrMultipleVttSrt: "Otpremite 1 ili više VTT / SRT / ASS datoteka",
    uploadFailed: "Otpremanje nije uspjelo",
    uploadFormat: "Format otpremanja",
    uploadFromGallery: "Otpremi iz galerije",
    uploadNow: "Otpremi sada",
    uploadSequentialAnimeTutorialEpisodes: "Otpremite uzastopne anime / tutorijalne epizode",
    uploadVideosViaTheUploadTab: "Otpremite videe putem kartice Otpremanje da ovdje upravljate detaljima, titlovima i rasporedima objavljivanja.",
    uploadingDetails: "Otpremanje detalja...",
    uploadingVideo: "Otpremanje videa...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Otpremanja se automatski pauziraju jer je aktivan režim \"Samo preko Wi-Fi-ja\".",
    uploadsAreSplitInto256Kb: "Otpremanja se dijele u dijelove od 256 KB pa se mogu sigurno nastaviti ako se veza prekine. Kandidati za sličice i sprite-ovi za pretragu izdvajaju se direktno na uređaju prije otvaranja ekrana Dodaj detalje.",
    usage: "Upotreba:",
    useTheEditButtonOnEach: "Koristite dugme za uređivanje na svakom videu da upravljate vidljivošću, publikom COPPA, naslovom @kanal spominjanjima, plaćenim promocijama, poglavljima vremenske linije, AI titlovima i završnim ekranima.",
    useTheSliderOrLeftRight: "Koristite klizač ili strelice lijevo/desno na oznaci da pomjerite sekunde.",
    userIsNotAuthenticated: "Korisnik nije autentifikovan.",
    userNotFound: "Korisnik nije pronađen.",
    variantBThumbnail: "Sličica varijante B",
    variantBTitleMax2Title: "Naslov varijante B (maks. ukupno 2 varijante naslova)",
    versionHistory: "Historija verzija",
    viaInviteLinkOnly: "Samo putem linka pozivnice",
    videoCards: "Video kartice",
    videoChapters: "Poglavlja videa",
    videoDeleted: "Video obrisan",
    videoDescriptionUpTo10000Characters: "Opis videa do 10000 znakova",
    videoDetailsUploadedSaved: "Detalji videa otpremljeni i sačuvani",
    videoDubbingTrackLanguageVersion: "Numera sinhronizacije videa / jezička verzija",
    videoDubbingTrackLanguage: "Jezik numere sinhronizacije videa",
    videoDubbingTracks: "Numere sinhronizacije videa",
    videoFrameOptions: "Opcije kadra videa",
    videoFrameSampling: "Uzorkovanje kadrova videa",
    videoLocation: "Lokacija videa",
    videoMoodVibeMoodDiscovery: "Raspoloženje / vibra videa (otkrivanje raspoloženja)",
    videoMoodSpoilerProtectionAiLanguage: "Raspoloženje videa, zaštita od spojlera, AI, jezik i oznake",
    videoNotFound: "Video nije pronađen.",
    videoPassedAllPreFlightQa: "Video je prošao sve Pre-Flight QA provjere!",
    videoPreview: "Pregled videa",
    videoReadyCompleteDetailsBeforePublishing: "Video spreman! Dovršite detalje prije objavljivanja.",
    videoRemoval: "Uklanjanje videa",
    videoSyncOffsetMilliseconds: "Pomak sinhronizacije videa u milisekundama",
    videoTagsCommaSeparatedMax20: "Oznake videa (odvojene zarezom, maks. 20)",
    videoTitleIsRequired: "Naslov videa je obavezan.",
    videoTitleMustBe100Characters: "Naslov videa mora imati 100 znakova ili manje.",
    videoTrackLabel: "Oznaka video numere",
    videosCommentsCommunityPosts: "videi, komentari i objave zajednice",
    viewAll: "Prikaži sve",
    viewerClipping: "Isijecanje od strane gledalaca",
    viewerSuggestions: "Prijedlozi gledalaca",
    viewers: "gledaoci",
    views: "pregledi",
    visibility: "Vidljivost",
    warningHistoryAppealStatus: "Historija upozorenja i status žalbe",
    warnings: "Upozorenja",
    webhookCreatedCopyYourHmacSigning: "Webhook kreiran. Sada kopirajte svoju HMAC tajnu za potpisivanje.",
    webhookDeliveryLogNotFound: "Dnevnik isporuke webhook-a nije pronađen.",
    webhookDeliveryLogsMax5Retries: "Dnevnici isporuke webhook-a (maks. 5 ponovnih pokušaja + mrtvo pismo)",
    webhookEnabled: "Webhook omogućen.",
    webhookEndpointUrl: "URL krajnje tačke webhook-a",
    webhookEndpointUrlIsInvalidOr: "URL krajnje tačke webhook-a je nevažeći ili blokiran.",
    webhookHmacSigningSecretShownOnce: "HMAC tajna za potpisivanje webhook-a (prikazuje se samo jednom)",
    webhookName: "Naziv webhook-a",
    webhookNameEGDiscordRelay: "Naziv webhook-a (npr. Discord Relay)",
    webhookNameCannotBeEmpty: "Naziv webhook-a ne smije biti prazan.",
    webhookNotFound: "Webhook nije pronađen.",
    webhookRevoked: "Webhook opozvan.",
    webhookSigningSecretRotated: "Tajna za potpisivanje webhook-a rotirana.",
    webhooksOkDlq: "Webhook-ovi (OK / DLQ)",
    webvttStoredInBlob: "WebVTT pohranjen u blob-u.",
    whatAreYouWorkingOnShare: "Na čemu radite? Podijelite klipove, ankete ili svoje najnovije izdanje...",
    winningVariantAppliedToVideo: "Pobjednička varijanta primijenjena na video!",
    writeAClearRejectionReasonFor: "Napišite jasan razlog odbijanja za saradnika...",
    writeAMessageOrAttachA: "Prvo napišite poruku ili priložite fotografiju/video.",
    writeFullEpisodeSynopsisKeyChapter: "Napišite puni sinopsis epizode, ključne vremenske žigove poglavlja, muzičke zasluge, referentne linkove ili @spomenite kanale saradnika...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (koristite kao ključ idempotentnosti)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Maksimalan broj zahtjeva po minuti za API ključ",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Preostala kvota u aktivnom prozoru",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: Epoch sekunde kada se kvota resetuje",
    xRayCardCategory: "Kategorija X-Ray kartice",
    xRayCardEditedPublished: "X-Ray kartica uređena i objavljena.",
    xRayCardUpdated: "X-Ray kartica ažurirana.",
    xRayInfoCards: "X-Ray info kartice",
    xRayInfoCardsCommunitySuggestions: "X-Ray info kartice i prijedlozi zajednice",
    xRayPublishStatus: "Status objavljivanja X-Ray-a",
    xRaySuggestionEditedPublished: "X-Ray prijedlog uređen i objavljen.",
    xRaySuggestions: "X-Ray prijedlozi",
    yesItIsMadeForKids: "Da, namijenjeno je djeci",
    youCanChoose1ImageFor: "Možete odabrati 1 sliku za odabrani jezik ili odabrati više datoteka nazvanih ",
    youDoNotHaveAnySeries: "Još nemate nijedan serijal. Napravite prvi serijal iznad!",
    youDoNotHavePermissionTo: "Nemate dozvolu da obrišete ovaj video.",
    youDoNotHavePermissionTo_2: "Nemate dozvolu da uređujete ovaj video.",
    yourAccountIsSuspendedBanned: "Vaš nalog je suspendovan (zabranjen)",
    zone: "Zona:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " naloga za upravljanje demo seeder-om, moderacijom, povratnim informacijama korisnika i sigurnošću.",
    demoBadgeOnCards: "\"DEMO\" značka na karticama",
    demoBadgeShown: "\"DEMO\" značka prikazana.",
    demoFiles: "/demo/ datoteke",
    accessDeniedAdminOnly: "Pristup odbijen • Samo za administratore",
    accountAppeal: "Žalba na nalog",
    accountBanLifted: "Zabrana naloga ukinuta.",
    actionReasonNoteForWarningBan: "Napomena o razlogu radnje (za upozorenje / zabranu)...",
    active: "Aktivno",
    actor: "Akter:",
    addHomeBanner: "Dodaj početni baner",
    addShopItemVirtualCoins: "Dodaj stavku u trgovinu (virtualni novčići)",
    adminConsole: "Administratorska konzola",
    adminPermissionRequired: "Potrebna administratorska dozvola",
    allDemoDocuments: "Svi demo dokumenti",
    andThe: "i",
    appealApprovedAccountContentRestored: "Žalba odobrena i nalog/sadržaj vraćen.",
    appealRejected: "Žalba odbijena.",
    approve: "Odobri",
    approvedByAdmin: "Odobrio administrator",
    auto: "Automatski",
    avatarFrame: "Okvir avatara",
    badgeEGNew: "Značka (npr. NEW)",
    badgeLabel: "Oznaka značke",
    banAccount: "Zabrani nalog",
    banned: "ZABRANJEN",
    bannerDeleted: "Baner obrisan.",
    banners: "Baneri",
    bannersList: "Lista banera",
    browser: "Preglednik:",
    coinPrice: "Cijena novčića",
    coinReward: "Nagrada u novčićima",
    coinShopItemAdded: "Stavka novčić trgovine dodana!",
    coins: "Novčići",
    consumableItem: "Potrošna stavka",
    cosmeticItemName: "Naziv kozmetičke stavke...",
    create5FeaturedCreatorChannelsKagero: "Napravite 5 istaknutih kanala kreatora (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 originalnih videa (360p–4K, 24–240 FPS), 12 Shorts-ova, opcioni dubbing, VTT titlovi, poglavlja i danmaku.",
    createSeasonalEvent: "Napravi sezonski događaj",
    daily: "Dnevno",
    dailyCheckIn: "Dnevna prijava",
    danmakuStyle: "Stil danmaku komentara",
    deleteText: "Obriši",
    deleteAll: "Obriši sve",
    deleteAllDemo: "Obriši sav demo",
    deleteAllDemoData: "Obrišite sve demo podatke?",
    deleteDemo: "OBRIŠI DEMO",
    demoChannels: "Demo kanali",
    demoDataGenerationCancelled: "Generisanje demo podataka otkazano.",
    demoDataStatus: "Status demo podataka",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, brzo otpremanje, moderacija, povratne informacije i sigurnost.",
    demoVideos: "demo videi",
    description: "Opis",
    device: "Uređaj:",
    durationDays: "Trajanje (dani)",
    eventAccentColor: "Naglašena boja događaja",
    eventDeleted: "Događaj obrisan.",
    event: "Događaj:",
    evidence: "Dokaz:",
    exampleKurotubeEpisode1Teaser: "Primjer: KuroTube tizer epizode 1",
    excluded: "isključeno.",
    expReward: "EXP nagrada",
    failedToAddShopItem: "Nije uspjelo dodavanje stavke u trgovinu.",
    failedToApproveAppeal: "Nije uspjelo odobravanje žalbe.",
    failedToApproveVideo: "Nije uspjelo odobravanje videa.",
    failedToBanTargetAccount: "Nije uspjelo zabranjivanje ciljanog naloga.",
    failedToDeleteBanner: "Nije uspjelo brisanje banera.",
    failedToDeleteDemoData: "Nije uspjelo brisanje demo podataka.",
    failedToDeleteEvent: "Nije uspjelo brisanje događaja.",
    failedToDeleteMission: "Nije uspjelo brisanje misije.",
    failedToDeleteReportTarget: "Nije uspjelo brisanje cilja prijave.",
    failedToDeleteShopItem: "Nije uspjelo brisanje stavke u trgovini.",
    failedToDeleteVideo: "Nije uspjelo brisanje videa.",
    failedToDismissReport: "Nije uspjelo odbacivanje prijave.",
    failedToHideVideo: "Nije uspjelo skrivanje videa.",
    failedToPopulateDemoData: "Nije uspjelo popunjavanje demo podataka.",
    failedToRejectAppeal: "Nije uspjelo odbijanje žalbe.",
    failedToSaveBanner: "Nije uspjelo čuvanje banera.",
    failedToSaveEvent: "Nije uspjelo čuvanje događaja.",
    failedToSaveMission: "Nije uspjelo čuvanje misije.",
    failedToSendWarning: "Nije uspjelo slanje upozorenja.",
    failedToUpdateBadgeSetting: "Nije uspjelo ažuriranje postavke značke.",
    failedToUpdateBannerStatus: "Nije uspjelo ažuriranje statusa banera.",
    failedToUpdateEventStatus: "Nije uspjelo ažuriranje statusa događaja.",
    failedToUpdateFeedbackStatus: "Nije uspjelo ažuriranje statusa povratnih informacija.",
    failedToUpdateItemStatus: "Nije uspjelo ažuriranje statusa stavke.",
    failedToUpdateMissionStatus: "Nije uspjelo ažuriranje statusa misije.",
    failedToUpdateUserBanStatus: "Nije uspjelo ažuriranje statusa zabrane korisnika.",
    failedToUploadVideo: "Nije uspjelo otpremanje videa.",
    featured: "ISTAKNUTO",
    featuredContentCuratedByKurotubeAdmins: "Istaknuti sadržaj koji su odabrali KuroTube administratori.",
    feedback: "Povratne informacije",
    feedbackBugReportsInbox: "Inbox za povratne informacije i prijave grešaka",
    feedbackScreenshotAttachment: "Prilog snimka ekrana povratnih informacija",
    fillDemoData: "Popuni demo podatke",
    folderWillBeDeletedYourReal: "folder će biti obrisan. Vaši pravi videi ostaju sigurni.",
    followChannel: "Prati kanal",
    hide: "Sakrij",
    highlightTitle: "Naslov isticanja...",
    home: "Početna",
    homeBannerAdded: "Početni baner dodan.",
    ifEmptyAFrameIsAutomatically: "Ako je prazno, kadar se automatski hvata iz videa.",
    imageUrlOptional: "URL slike (opcionalno)",
    items: "Stavke",
    kuroOutfit: "Kuro odjeća",
    kurotubeAdminPanel: "KuroTube administratorski panel",
    limitedSeasonalEvents: "Ograničeni sezonski događaji",
    loadingAnalyticsSummary: "Učitavanje sažetka analitike...",
    manageMissions: "Upravljaj misijama",
    markAsShort916: "Označi kao Short (9:16)",
    markAsSpoilerHeavy: "Označi kao bogato spojlerima",
    markDemoVideosOnTheFeed: "Označi demo videe u feed-u.",
    markResolved: "Označi kao riješeno",
    markReviewed: "Označi kao pregledano",
    mediaSize: "Veličina medija",
    minLevel: "Min. nivo",
    missionDeleted: "Misija obrisana.",
    missionTitleEGWatch5: "Naslov misije (npr. Pogledaj 5 anime videa)...",
    moderation: "Moderacija",
    newMissionAdded: "Nova misija dodana!",
    noAppealsSubmittedYet: "Još nema poslanih žalbi.",
    noBannersSavedYet: "Još nema sačuvanih banera.",
    noMatchingAuditLogEntriesYet: "Još nema odgovarajućih unosa u dnevniku revizije.",
    noNonDemoAccountsRegisteredYet: "Još nema registrovanih ne-demo naloga.",
    noReportsMatchThisFilter: "Nijedna prijava ne odgovara ovom filteru.",
    noSeasonalEventLinkGeneral: "Nema linka sezonskog događaja (općenito)",
    noUserFeedbackMatchesTheFilter: "Nijedne povratne informacije korisnika ne odgovaraju filteru.",
    noVideosInDatabaseYet: "Još nema videa u bazi podataka.",
    oneTime: "Jednokratno",
    openOnly: "Samo otvoreno",
    openReports: "Otvorene prijave",
    or: "ili",
    originalVideoSourcesOfflineFallback: "Originalni izvori videa i rezervna opcija van mreže",
    password: "Lozinka:",
    pending: "na čekanju",
    phase: "Faza:",
    play: "Reprodukuj",
    postComment: "Objavi komentar",
    previewToken: "Token pregleda",
    profileTheme: "Tema profila",
    publishVideo: "Objavi video",
    quickInitial1VideoTitleUpload: "Brzo početno otpremanje 1 videa + naslova prije Studio faze 7.",
    quickUploadAdmin: "Brzo otpremanje (administrator)",
    readOnlyChronologicalTrailForSign: "Hronološki trag samo za čitanje za prijave, 2FA, opozive sesija i ograničenja brzine.",
    realAnalyticsNonDemo: "Stvarna analitika (ne-demo)",
    realChannels: "Pravi kanali",
    realVideos: "Pravi videi",
    reject: "Odbij",
    rejectedByAdmin: "Odbio administrator",
    reloadAnalytics: "Ponovo učitaj analitiku",
    reportDismissed: "Prijava odbačena.",
    reportsQueue: "Red čekanja prijava",
    reviewAppeals: "Pregledaj žalbe",
    reviewerNote: "Napomena recenzenta...",
    role: "Uloga:",
    routeZonesAnime: "Ruta (/zones/anime)",
    route: "Ruta:",
    royaltyFreeVideoCatalog: "Katalog videa bez autorskih naknada",
    safeToReRunWithoutDuplicates: "Sigurno za ponovno pokretanje bez duplikata. Obrišite demo podatke nakon što se pravi videi otpreme u Studio (faza 7).",
    saveBanner: "Sačuvaj baner",
    saveMission: "Sačuvaj misiju",
    searchActionUidUsernameOrSummary: "Pretražite radnju, UID, korisničko ime ili sažetak...",
    seasonal: "Sezonski",
    seasonalEventNameEGWinter: "Naziv sezonskog događaja (npr. Zimska morska gala)...",
    seasonalEventSaved: "Sezonski događaj sačuvan!",
    security: "Sigurnost",
    securityAuditLogImmutable: "Dnevnik revizije sigurnosti (nepromjenjiv)",
    selectAVideoAndEnterA: "Prvo odaberite video i unesite naslov.",
    sender: "Pošiljalac:",
    shareVideo: "Podijeli video",
    shopItemDeleted: "Stavka u trgovini obrisana.",
    shortEventDescription: "Kratak opis događaja...",
    shortSubtitle: "Kratak podnaslov...",
    shortVideoSummary: "Kratak sažetak videa...",
    showingUserFeedbackSubmittedFromSettings: "Prikaz povratnih informacija korisnika poslanih iz postavki (S12-04) i Centra za pomoć.",
    stickerPack: "Paket naljepnica",
    subCategory: "Podkategorija",
    switchAccount: "Promijeni nalog",
    tagsCommaSeparated: "Oznake (odvojene zarezom)",
    target: "Cilj",
    targetAccountBanned: "Ciljani nalog zabranjen.",
    targetDeletedTakenDown: "Cilj obrisan/uklonjen.",
    testAccount: "Testni nalog:",
    thisPageIsOnlyAvailableFor: "Ova stranica je dostupna samo za ",
    thumbnailOptional: "Sličica (opcionalno)",
    toContinue: "za nastavak:",
    toUpdateToTheLatestSeekable: "da ažurirate na najnoviji format koji se može pretraživati.",
    total: "ukupno",
    type: "Vrsta",
    typeDeleteDemoToConfirm: "Upišite DELETE DEMO da potvrdite.",
    unban: "Ukloni zabranu",
    until: "do",
    uploadVideo: "Otpremi video",
    userModeration: "Moderacija korisnika",
    usesOfficialRoyaltyFreeHttpsStreaming: "Koristi zvanične HTTPS streaming izvore bez autorskih naknada (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) s automatskim prelaskom na lokalne klipove kada ste van mreže.",
    videoApproved: "Video odobren.",
    videoDeleted: "Video obrisan.",
    videoFileMp4Webm: "Video datoteka (MP4/WebM) *",
    videoHidden: "Video skriven.",
    videoMoodOptional: "Raspoloženje videa (opcionalno)",
    videoTitle: "Naslov videa *",
    videosShorts: "Videi i Shorts-ovi",
    videosList: "Lista videa",
    views: "Pregledi",
    virtualCoinShop: "Trgovina virtualnim novčićima",
    warn: "Upozori",
    warningSentToUser: "Upozorenje poslano korisniku.",
    warnings: "Upozorenja:",
    watchMinutes: "Minute gledanja",
    watchVideos: "Gledaj videe",
    weekly: "Sedmično",
    zone: "Zona",
  },
  accessibility: {
    poseExpressionVariants: "(Varijante poze/izraza)",
    aBExperimentsRequire2To: "A/B eksperimenti zahtijevaju 2 do 3 varijante.",
    buttonsButtonRippleEffect: "Dugmad (dugme i efekat talasanja):",
    closeDrawer: "Zatvori ladicu",
    closeDrawer_2: "Zatvori ladicu",
    closeReactionDuet: "Zatvori Reaction Duet",
    closeVoting: "Zatvori glasanje",
    dangerButtonClicked: "Kliknuto opasno dugme!",
    ghostButtonClicked: "Kliknuto ghost dugme!",
    iconbuttonClicked: "Kliknuto IconButton dugme",
    localAccountVerificationEmailUseThe: "E-pošta za verifikaciju lokalnog naloga. Koristite token ili dugme ispod da nastavite.",
    maximum2TitleVariants: "Maksimalno 2 varijante naslova.",
    maximum3ThumbnailVariants: "Maksimalno 3 varijante sličica.",
    openAdminPanel: "Otvori administratorski panel",
    openAnyVideoAndTapThe: "Otvorite bilo koji video i dodirnite dugme Study ispod plejera da uhvatite riječi iz titlova.",
    openAnyVideoPlayerToCreate: "Otvorite bilo koji video plejer da napravite Markdown bilješke s vremenskim žigovima ili obojene oznake na traci za pretragu.",
    openSlideDrawerDemo: "Otvori demo klizne ladice",
    openVoting: "Otvori glasanje",
    outlineButtonClicked: "Kliknuto outline dugme!",
    primaryButtonClicked: "Kliknuto primarno dugme!",
    secondaryButtonClicked: "Kliknuto sekundarno dugme!",
    toggle: "Prekidač",
    toggleAllIcons: "Prebaci sve ikone",
    uploadedSintel1080pBlenderOpenMovie: "Otpremljeno: Sintel 1080p Blender Open Movie recenzija!",
  },
  routes: {
    applicationError: "Greška aplikacije",
    failedToLoadAdminPanel: "Nije uspjelo učitavanje administratorskog panela",
    failedToLoadChannel: "Nije uspjelo učitavanje kanala",
    failedToLoadCircleDetails: "Nije uspjelo učitavanje detalja kruga",
    failedToLoadClipDetails: "Nije uspjelo učitavanje detalja klipa",
    failedToLoadClips: "Nije uspjelo učitavanje klipova",
    failedToLoadCommunityCircles: "Nije uspjelo učitavanje krugova zajednice",
    failedToLoadCommunityGuidelines: "Nije uspjelo učitavanje smjernica zajednice",
    failedToLoadContributionsHub: "Nije uspjelo učitavanje centra doprinosa",
    failedToLoadConversation: "Nije uspjelo učitavanje razgovora",
    failedToLoadDataInspector: "Nije uspjelo učitavanje inspektora podataka",
    failedToLoadDevMailbox: "Nije uspjelo učitavanje Dev poštanskog sandučića",
    failedToLoadDigitalWellbeing: "Nije uspjelo učitavanje digitalnog blagostanja",
    failedToLoadDownloads: "Nije uspjelo učitavanje preuzimanja",
    failedToLoadEmbedPlayer: "Nije uspjelo učitavanje ugrađenog plejera",
    failedToLoadFollowing: "Nije uspjelo učitavanje praćenja",
    failedToLoadHelpCenter: "Nije uspjelo učitavanje Centra za pomoć",
    failedToLoadHelpTopic: "Nije uspjelo učitavanje teme pomoći",
    failedToLoadHistory: "Nije uspjelo učitavanje historije",
    failedToLoadHome: "Nije uspjelo učitavanje početne stranice",
    failedToLoadKuroReward: "Nije uspjelo učitavanje Kuro nagrade",
    failedToLoadKuroShop: "Nije uspjelo učitavanje KuroShop-a",
    failedToLoadKurotubeStudio: "Nije uspjelo učitavanje KuroTube Studio-a",
    failedToLoadKurowrapped: "Nije uspjelo učitavanje KuroWrapped-a",
    failedToLoadLikedVideos: "Nije uspjelo učitavanje videa koji su vam se svidjeli",
    failedToLoadMessages: "Nije uspjelo učitavanje poruka",
    failedToLoadMyNotes: "Nije uspjelo učitavanje mojih bilješki",
    failedToLoadNotifications: "Nije uspjelo učitavanje obavještenja",
    failedToLoadOnThisDay: "Nije uspjelo učitavanje uspomena Na današnji dan",
    failedToLoadPasswordRecovery: "Nije uspjelo učitavanje oporavka lozinke",
    failedToLoadPasswordReset: "Nije uspjelo učitavanje resetovanja lozinke",
    failedToLoadPlaylists: "Nije uspjelo učitavanje plejlisti",
    failedToLoadPrivacyPolicy: "Nije uspjelo učitavanje politike privatnosti",
    failedToLoadPrivateVault: "Nije uspjelo učitavanje privatnog sefa",
    failedToLoadProfile: "Nije uspjelo učitavanje profila",
    failedToLoadRegistrationPage: "Nije uspjelo učitavanje stranice za registraciju",
    failedToLoadReleaseSchedule: "Nije uspjelo učitavanje rasporeda objavljivanja",
    failedToLoadSearchResults: "Nije uspjelo učitavanje rezultata pretrage",
    failedToLoadSeriesDetails: "Nije uspjelo učitavanje detalja serijala",
    failedToLoadSeriesHub: "Nije uspjelo učitavanje centra serijala",
    failedToLoadSettings: "Nije uspjelo učitavanje postavki",
    failedToLoadShorts: "Nije uspjelo učitavanje Shorts-ova",
    failedToLoadSignInPage: "Nije uspjelo učitavanje stranice za prijavu",
    failedToLoadSplitView: "Nije uspjelo učitavanje podijeljenog prikaza",
    failedToLoadStudyMode: "Nije uspjelo učitavanje Study Mode-a",
    failedToLoadStyleGuide: "Nije uspjelo učitavanje vodiča za stil",
    failedToLoadTermsOfService: "Nije uspjelo učitavanje uslova korištenja",
    failedToLoadTopic: "Nije uspjelo učitavanje teme",
    failedToLoadVideoPlayer: "Nije uspjelo učitavanje video plejera",
    failedToLoadVirtualCoinAccount: "Nije uspjelo učitavanje naloga virtualnih novčića",
    failedToLoadWatchLater: "Nije uspjelo učitavanje Gledaj kasnije",
    failedToLoadZones: "Nije uspjelo učitavanje zona",
    pageNotFound: "Stranica nije pronađena",
  },
  gamification: {
    msg_1StreakShield: " (+1 štit niza)",
    streakFreezeActive: " (zamrzavanje niza aktivno!)",
    buy: "+ Kupi",
    buyMore: "+ Kupi više",
    msg_1StreakFreezeCrystal: "+1 kristal za zamrzavanje niza",
    avatarFrame: "+Okvir avatara",
    msg_1DayMissed1StreakFreeze: "1 dan propušten — 1 zamrzavanje niza će danas automatski zaštititi vaš niz.",
    accountIsInactiveOrRestricted: "Nalog je neaktivan ili ograničen.",
    activeBoostsNone: "Aktivna pojačanja: nema",
    activity: "Aktivnost",
    allLevels: "Svi nivoi",
    alreadyCheckedInToday: "Već ste se prijavili danas.",
    angry: "Ljut",
    autoArmed: "Automatski naoružano",
    avatarPreview: "Pregled avatara",
    awesome: "Odlično!",
    badgeUnlocked: "ZNAČKA OTKLJUČANA!",
    best: "Najbolje",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan okvir",
    buy_2: "Kupi",
    buyNow: "Kupi sada",
    cancelChangeMethod: "Otkaži i promijeni način",
    categorySpotlight: "Reflektor kategorije",
    checkStatusSimulatePaymentSuccess: "Provjeri status / simuliraj uspješno plaćanje",
    checkInFailed: "Prijava nije uspjela",
    checkedInToday: "Prijavljeni danas",
    claim: "Preuzmi",
    claimed: "Preuzeto",
    claiming: "Preuzimanje...",
    closeBadgeDetails: "Zatvori detalje značke",
    closeCelebration: "Zatvori proslavu",
    closeDialog: "Zatvori dijalog",
    closePreview: "Zatvori pregled",
    coinsDayCap: "Ograničenje novčića/dan",
    common: "Uobičajeno",
    completeTargetToUnlock: "Dovršite cilj da otključate",
    copied: "Kopirano!",
    current: "Trenutno",
    d7Grand: "D7 • Veliko",
    dailyCheckIn: "Dnevna prijava",
    dailyCoinCap: "Dnevno ograničenje novčića",
    date: "Datum",
    detail: "Detalj",
    downloadQr: "Preuzmi QR",
    epic: "Epsko",
    equip: "Opremi",
    equipNow: "Opremi sada",
    equipped: "Opremljeno",
    equippedCosmeticUpdated: "Opremljena kozmetika ažurirana!",
    excited: "Uzbuđen",
    failedToClaimMission: "Nije uspjelo preuzimanje misije",
    failedToEquipItem: "Nije uspjelo opremanje stavke",
    failedToUpdateProfileShowcase: "Nije uspjelo ažuriranje izloga profila",
    failedToUseItem: "Nije uspjela upotreba stavke",
    filterMonth: "Filtriraj mjesec",
    fireShot: "Vatreni hitac",
    frame: "Okvir",
    framePreview: "Pregled okvira",
    happy: "Sretan",
    instantQrisAllEWallets: "Instant QRIS (svi e-novčanici)",
    insufficientVirtualCoinsBalance: "Nedovoljno stanje virtualnih novčića.",
    itemIsNotAvailableInThe: "Stavka nije dostupna u trgovini.",
    itemNotOwnedInInventory: "Stavka nije u vašem inventaru.",
    jealous: "Ljubomoran",
    kuroInteractive: "Kuro (interaktivni)",
    kuroCostume: "Kuro kostim",
    kuroMascot: "Kuro maskota",
    kuroRewardNavigation: "Navigacija Kuro nagrade",
    kuroShop: "KuroShop",
    kuroShopCategories: "Kategorije KuroShop-a",
    kuroShopCategoryCarousel: "Vrtuljak kategorija KuroShop-a",
    kyuuuTapKuroToChat: "Kyuuu~! Dodirnite Kuro da ćaskate!",
    ledger: "Knjiga",
    ledgerEntryDetails: "Detalji unosa u knjigu",
    legendary: "Legendarno",
    levelUp: "NIVO GORE!",
    levels06Roadmap: "Mapa puta nivoa 0–6",
    limited: "Ograničeno",
    limitedEvent: "OGRANIČENI DOGAĐAJ",
    list: "Lista",
    locked: "Zaključano",
    love: "Ljubav",
    maxLevel: "Maks. nivo",
    minimize: "Minimiziraj",
    missed2DaysCheckInRestarts: "Propuštena 2+ dana — prijava se ponovo pokreće od 1. dana.",
    missionNotFound: "Misija nije pronađena.",
    missionProgressHasNotReachedThe: "Napredak misije još nije dostigao cilj.",
    missionRewardHasAlreadyBeenClaimed: "Nagrada za misiju je već preuzeta za ovaj period.",
    mood: "Raspoloženje",
    needCoins: "Potrebni novčići",
    newPerksUnlocked: "Otključane nove pogodnosti:",
    nextItem: "Sljedeća stavka",
    noActiveMissions: "Nema aktivnih misija",
    noBadgesInThisCategory: "Nema znački u ovoj kategoriji",
    noMatchingOutfitsOrItemsFound: "Nisu pronađene odgovarajuće odjeće ili stavke.",
    noPublicCatalogVideosFoundYet: "Još nema pronađenih javnih videa iz kataloga.",
    noUnlockedBadgesYet: "Još nema otključanih znački",
    notOwned0x: "Nije u vlasništvu (0x)",
    on: "Uključeno",
    onlyAdminsCanDeleteCatalogItems: "Samo administratori mogu brisati stavke kataloga.",
    onlyAdminsCanManageSeasonalEvents: "Samo administratori mogu upravljati sezonskim događajima.",
    onlyAdminsCanModifyMissions: "Samo administratori mogu mijenjati misije.",
    onlyAdminsCanModifyShopItems: "Samo administratori mogu mijenjati stavke u trgovini.",
    openKuroBuddy: "Otvori Kuro Buddy-ja",
    outOfStockPurchaseOneFirst: "Nema na zalihi. Prvo kupite jednu u KuroShop-u.",
    owned: "U vlasništvu",
    pet: "Pomazi",
    pinned: "Zakačeno",
    pressFireShotToPreviewLive: "Pritisnite \"Vatreni hitac\" da pregledate leteći danmaku uživo",
    previewOnProfileCardBackdrop: "Pregled na pozadini kartice profila",
    previousItem: "Prethodna stavka",
    progress: "Napredak",
    purchaseFailed: "Kupovina nije uspjela",
    rare: "Rijetko",
    readyToday: "Spremno danas",
    recommend: "Preporuči",
    removeFromShowcase: "Ukloni iz izloga",
    rest: "Odmor",
    rewardsOutfits: "Nagrade i odjeća",
    sad: "Tužan",
    scared: "Uplašen",
    searchLedger: "Pretraži knjigu...",
    searchOutfitsFramesDanmakuStickers: "Pretražite odjeću, okvire, danmaku, naljepnice...",
    selectKuroMood: "Odaberite Kuro raspoloženje:",
    serverVerified: "Server verifikovan",
    shopItemNotFound: "Stavka u trgovini nije pronađena.",
    showAll: "Prikaži sve",
    showAllBadges: "Prikaži sve značke",
    signInIsRequired: "Potrebna je prijava.",
    signInToEarnLevel06: "Prijavite se da zaradite EXP nivoa 0–6, nizove dnevnih prijava, misije i 34 ilustrovane značke.",
    signInToEquipItems: "Prijavite se da opremite stavke.",
    signInToPreviewAndUnlock: "Prijavite se da pregledate i otključate Kuro odjeću, okvire avatara, teme profila i pomoćne stavke pomoću virtualnih novčića.",
    signInToTrackYourVirtual: "Prijavite se da pratite stanje virtualnih novčića i EXP-a.",
    signInWithAnActiveAccount: "Prijavite se s aktivnim nalogom da preuzmete misije.",
    signInWithAnActiveAccount_2: "Prijavite se s aktivnim nalogom da obavite dnevnu prijavu.",
    signInWithAnActiveAccount_3: "Prijavite se s aktivnim nalogom da kupujete.",
    signInWithAnActiveAccount_4: "Prijavite se s aktivnim nalogom da koristite pomoćne stavke.",
    sort: "Sortiraj:",
    statusUnlocked: "Status: Otključano!",
    streakFreezeCrystalWorksAutomaticallyTo: "Kristal za zamrzavanje niza radi automatski da zaštiti vaš niz ako propustite 1 dan.",
    streakFreezeCrystals: "Kristali za zamrzavanje niza",
    supportedByAllEWalletsMobile: "Podržano od svih e-novčanika i mobilnog bankarstva",
    table: "Tabela",
    tapKuroToSeeReactions: "Dodirnite Kuro da vidite reakcije!",
    tapKuro: "Dodirnite Kuro!",
    tapLevel: "Dodirnite nivo",
    tapTakoOrPickAnExpression: "Dodirnite Tako ili odaberite izraz ispod!",
    theme: "TEMA",
    thisSeasonalEditionItemIsNo: "Ova stavka sezonskog izdanja više nije aktivna.",
    tickle: "Golicanje",
    timestamp: "Vremenski žig",
    toggleKuroBuddyPanel: "Prebaci panel Kuro Buddy-ja",
    totalPayment: "Ukupno plaćanje",
    tryText: "Probaj",
    trySelectingAnotherMissionFilter: "Pokušajte odabrati drugi filter misija.",
    unlockThisBadgeFirstToShowcase: "Prvo otključajte ovu značku da je prikažete.",
    unlocked: "Otključano",
    upcoming: "Nadolazeće",
    use: "Koristi",
    utilityItemNotFound: "Pomoćna stavka nije pronađena.",
    validFor: "Važi za:",
    verifiedLedgerEntries: "verifikovani unosi u knjigu",
    verifyingBankIndonesiaQris: "Verifikacija Bank Indonesia QRIS-a...",
    viewEventMissions: "Prikaži misije događaja",
    virtualCoins: "Virtualni novčići",
    watchVideosPostCommentsOrCheck: "Gledajte videe, objavljujte komentare ili se prijavljujte dnevno da otključate svoje prve značke.",
    yaaawnKuroIsTakingA5: "Zijevaaanje... Kuro drijema 5 minuta... Zzz",
    youAlreadyOwnThisCosmeticItem: "Već posjedujete ovu kozmetičku stavku.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (lokalno)",
    accountCreatedPleasePersonalizeYourProfile: "Nalog kreiran! Molimo personalizujte svoj profil.",
    accountEmailAddress: "E-mail adresa naloga",
    accountNotFoundToComplete2fa: "Nalog nije pronađen za dovršetak 2FA verifikacije.",
    addAnotherAccount: "Dodaj drugi nalog",
    alreadyHaveAnAccount: "Već imate nalog?",
    anErrorOccurredWhileProcessingThe: "Došlo je do greške pri obradi zahtjeva.",
    and: "i",
    animeFanContentCreatorOnKurotube: "Anime fan i kreator sadržaja na KuroTube-u!",
    appTheme: "Tema aplikacije",
    appearanceLanguage: "Izgled i jezik",
    available: "Dostupno",
    backToSignIn: "Nazad na prijavu",
    becauseKurotubeRunsOnALocal: "Budući da KuroTube radi na lokalnom backend-u faze 2, simulirana e-pošta je poslana na ",
    checkingAvailability: "Provjera dostupnosti...",
    chooseAGoogleAccount: "Odaberite Google nalog",
    chooseAnActiveKurotubeAccount: "Odaberite aktivni KuroTube nalog",
    chooseYourProfileAvatar: "Odaberite avatar profila",
    chooseYourVisualThemeAndApp: "Odaberite vizuelnu temu i jezik aplikacije",
    closeAccountSwitcher: "Zatvori prebacivač naloga",
    closeSignIn: "Zatvori prijavu",
    confirmNewPassword: "Potvrdite novu lozinku",
    connecting: "Povezivanje...",
    continue: "Nastavi",
    continueThisAction: "nastavite ovu radnju",
    continueToKurotubeWithOneTap: "Nastavite na KuroTube jednim dodirom:",
    continueWatchingAsGuest: "Nastavite gledati kao gost",
    continueWithThisEmail: "Nastavi s ovom e-poštom",
    createAStrongNewPasswordFor: "Napravite snažnu novu lozinku za svoj KuroTube nalog",
    createKurotubeAccount: "Napravi KuroTube nalog",
    createNewAccount: "Napravi novi nalog",
    creatingAccount: "Kreiranje naloga...",
    currentPasswordIsIncorrect: "Trenutna lozinka je netačna",
    darkTheme: "Tamna tema",
    dateOfBirthMin13Years: "Datum rođenja (min. 13 godina)",
    demoAccountsAreForInteractionSimulation: "Demo nalozi su samo za simulaciju interakcije i ne mogu se koristiti za prijavu.",
    demoAccountsCannotBeUsedTo: "Demo nalozi se ne mogu koristiti za prijavu.",
    devMailboxDevMailbox: "Dev poštanski sandučić (/dev/mailbox)",
    displayName: "Ime za prikaz",
    emailAddress: "E-mail adresa",
    emailOrUsername: "E-pošta ili korisničko ime",
    emailOrUsernameNotFound: "E-pošta ili korisničko ime nije pronađeno",
    enterOneOfYourUnusedSingle: "Unesite jedan od vaših neiskorištenih jednokratnih kodova za oporavak (npr. ABCD-1234).",
    enterThe6DigitCodeFrom: "Unesite 6-cifreni kod iz aplikacije za autentifikaciju.",
    enterYourEmailOrUsername: "Unesite svoju e-poštu ili korisničko ime...",
    enterYourPassword: "Unesite svoju lozinku...",
    enterYourRegisteredEmailToReceive: "Unesite svoju registrovanu e-poštu da primite link za oporavak",
    exampleSakuraHaruka: "Primjer: Sakura Haruka",
    failedToResetPassword: "Nije uspjelo resetovanje lozinke",
    failedToSwitchAccount: "Nije uspjela promjena naloga",
    failedToSwitchProfile: "Nije uspjela promjena profila",
    fair: "Zadovoljavajuće",
    finishEnterHome: "Završi i uđi na početnu",
    forgotPassword: "Zaboravili ste lozinku?",
    forgotPassword_2: "Zaboravili ste lozinku?",
    googleSignInFailedPleaseTry: "Prijava putem Google-a nije uspjela. Pokušajte ponovo.",
    hidePassword: "Sakrij lozinku",
    iAgreeToKurotube: "Slažem se s KuroTube",
    invalidAuthenticatorCode: "Nevažeći kod autentifikatora.",
    invalidEmailAddressFormat: "Nevažeći format e-mail adrese",
    invalidOrAlreadyUsedRecoveryCode: "Nevažeći ili već iskorišten kod za oporavak.",
    joinTheLargestCommunityOfAnime: "Pridružite se najvećoj zajednici anime kreatora i gledalaca",
    kidsProfile: "Dječji profil",
    kurotubeUsersMustBeAtLeast: "Korisnici KuroTube-a moraju imati najmanje 13 godina.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube će prilagoditi preporuke videa na vašem početnom feed-u",
    lightTheme: "Svijetla tema",
    minimum8Characters: "Minimum 8 znakova...",
    mustBeSignedIn: "Morate biti prijavljeni",
    mustBeSignedInToChange: "Morate biti prijavljeni da promijenite lozinku",
    mustBeSignedInToUpdate: "Morate biti prijavljeni da ažurirate profil",
    nameEmailCom: "ime@email.com",
    nameGmailCom: "ime@gmail.com",
    newPassword: "Nova lozinka",
    newPasswordMustBeAtLeast: "Nova lozinka mora imati najmanje 8 znakova",
    newToKurotubeCommunity: "Novi ste u KuroTube zajednici?",
    noSavedAccountsYetSignIn: "Još nema sačuvanih naloga. Prijavite se da dodate nalog.",
    openDevMailbox: "Otvori Dev poštanski sandučić",
    or: "ILI",
    password: "Lozinka",
    passwordConfirmationDoesNotMatch: "Potvrda lozinke se ne podudara",
    passwordMustBeAtLeast8: "Lozinka mora imati najmanje 8 znakova",
    passwordResetLinkSentToDev: "Link za resetovanje lozinke poslan u /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Token za resetovanje lozinke je nevažeći ili istekao.",
    passwordStrength: "Jačina lozinke:",
    passwordUpdatedPleaseSignIn: "Lozinka ažurirana! Molimo prijavite se.",
    pickAFavoritePresetCharacterOr: "Odaberite omiljeni unaprijed postavljeni lik ili otpremite vlastitu fotografiju",
    pleaseEnterAValidEmailAddress: "Molimo unesite važeću e-mail adresu",
    pleaseEnterYourDateOfBirth: "Molimo unesite datum rođenja (politika starosti)",
    pleaseEnterYourDisplayName: "Molimo unesite ime za prikaz",
    pleaseEnterYourKurotubeAccountDetails: "Molimo unesite detalje vašeg KuroTube naloga.",
    pleaseEnterYourKurotubeEmailOr: "Molimo unesite svoju KuroTube e-poštu ili korisničko ime",
    pleaseEnterYourPassword: "Molimo unesite svoju lozinku",
    primaryLanguage: "Primarni jezik",
    profileNotFound: "Profil nije pronađen",
    quickSignInAsNakamaGoogle: "Brza prijava kao Nakama Google",
    recovery: "Oporavak",
    recoveryLinkSent: "Link za oporavak poslan!",
    registrationFailedPleaseTryAgain: "Registracija nije uspjela. Pokušajte ponovo.",
    rememberMe: "Zapamti me",
    repeatNewPassword: "Ponovite novu lozinku...",
    resetPassword: "Resetuj lozinku",
    resetTokenNotFoundPleaseCheck: "Token za resetovanje nije pronađen. Molimo ponovo provjerite svoj link.",
    savedAccounts: "Sačuvani nalozi",
    selectedAccountWasNotFound: "Odabrani nalog nije pronađen",
    showPassword: "Prikaži lozinku",
    signIn: "Prijavi se",
    signInFailedPleaseVerifyYour: "Prijava nije uspjela. Molimo provjerite svoje podatke.",
    signInHere: "Prijavite se ovdje",
    signInToKurotube: "Prijavite se na KuroTube",
    signInWithGoogle: "Prijavite se s Google-om",
    signInWithYourKurotubeAccount: "Prijavite se svojim KuroTube nalogom da komunicirate, čuvate historiju gledanja i podržite svoje omiljene kreatore!",
    signOutOfAllAccounts: "Odjavi se sa svih naloga",
    signUp: "Registruj se",
    signUpNow: "Registrujte se sada",
    signedOutOfAllAccounts: "Odjavljeni sa svih naloga",
    signingIn: "Prijavljivanje...",
    strong: "Jaka",
    switchAccountProfile: "Promijeni nalog i profil",
    termsOfServiceV10: "Uslovi korištenja v1.0",
    twoStepVerification: "Verifikacija u dva koraka",
    twoStepVerification2faIsRequired: "Verifikacija u dva koraka (2FA) je obavezna za ovaj nalog.",
    uniqueUsername: "Jedinstveno korisničko ime",
    updating: "Ažuriranje...",
    uploadCustomPhoto: "Otpremi vlastitu fotografiju",
    userNotFound: "Korisnik nije pronađen",
    usernameIsInvalidOrAlreadyTaken: "Korisničko ime je nevažeće ili već zauzeto",
    verificationFailedPleaseCheckYourCode: "Verifikacija nije uspjela. Molimo provjerite svoj kod.",
    verificationToken: "Token za verifikaciju",
    verificationTokenIsInvalidOrExpired: "Token za verifikaciju je nevažeći ili istekao.",
    verifySignIn: "Verifikuj i prijavi se",
    verifyUsingYourRegisteredWebauthnPasskey: "Verifikujte pomoću registrovanog WebAuthn passkey-a ili biometrije uređaja.",
    verifyWithPasskey: "Verifikuj s passkey-em",
    verifyingPasskey: "Verifikacija passkey-a...",
    veryStrongSecure: "Vrlo jaka (sigurna)",
    veryWeak: "Vrlo slaba",
    welcomeToKurotube: "Dobrodošli na KuroTube!",
    whatAreYourInterests: "Koji su vaši interesi?",
    youMustAgreeToTheKurotube: "Morate prihvatiti KuroTube uslove korištenja.",
    yourEmailHasBeenVerifiedPlease: "Vaša e-pošta je verifikovana! Molimo prijavite se.",
  },
  analytics: {
    activeDays: "aktivni dani",
    activityIndex0100: "Indeks aktivnosti (0–100)",
    additionalCountriesBreakdown: "Raščlamba dodatnih država",
    audienceAnalyticsCards: "Kartice analitike publike",
    backToYourAudience: "Nazad na vašu publiku",
    clipsCreated: "Klipovi kreirani",
    completeBreakdown: "Potpuna raščlamba",
    downloadPngCard: "Preuzmi PNG karticu",
    failedToRenderKurowrappedCard: "Nije uspjelo renderovanje KuroWrapped kartice.",
    favoriteChannels: "Omiljeni kanali",
    hourlyViewingDensity: "Gustina gledanja po satu",
    hrs: "sati",
    index0100: "Indeks 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped kartica je spremna za dijeljenje!",
    latestCreation: "Najnovija kreacija",
    latestRelease: "Najnovije izdanje",
    nextAudienceCard: "Sljedeća kartica publike",
    notesSaved: "Bilješke sačuvane",
    onThisDayMemories: "Uspomene na današnji dan",
    openFullBreakdown: "Otvori punu raščlambu",
    peak: "Vrhunac",
    previousAudienceCard: "Prethodna kartica publike",
    recentActivity: "Nedavna aktivnost",
    selectKurowrappedYear: "Odaberite godinu KuroWrapped-a",
    selected: "Odabrano",
    sessionDurationDistribution: "Distribucija trajanja sesija",
    shareCard: "Podijeli karticu",
    shares: "Dijeljenja",
    swipeTapAnyCardForFull: "Prevucite i dodirnite bilo koju karticu za pune detalje",
    topVideosLiveStreams: "Top videi i strimovi uživo",
    topZones: "Top zone",
    totalFollowers: "Ukupno pratilaca",
    videosDays: "Videi i dani",
    viewCategoryDetails: "Prikaži detalje kategorije",
    viewWatchesClipsAchievementsFromThis: "Pogledajte gledanja, klipove i dostignuća iz ovog dana u prošlim godinama",
    watchTime: "Vrijeme gledanja",
    watchTime_2: "Vrijeme gledanja",
    weeklyActivityDistribution: "Distribucija sedmične aktivnosti",
    window: "Prozor",
    yourAudience: "Vaša publika",
  },
  search: {
    allDurations: "Sva trajanja",
    allQualities: "Svi kvaliteti",
    allTypes: "Sve vrste",
    anytime: "Bilo kada",
    channels: "Kanali",
    communityCircles: "Krugovi zajednice",
    contentChannels: "Sadržaj i kanali",
    duration: "Trajanje",
    episode: "Epizoda",
    exploreSearchContent: "Istražite i pretražite sadržaj",
    followers: "pratioci",
    hasSubtitlesVtt: "Ima titlove (VTT)",
    highestRated: "Najbolje ocijenjeno",
    insideVideoSubtitles: "Unutar videa (titlovi)",
    long10Min: "Dugo (> 10 min)",
    medium110Min: "Srednje (1 - 10 min)",
    members: "članovi",
    mostPopular: "Najpopularnije",
    mostRelevant: "Najrelevantnije",
    multiAudioDubbed: "Više audio / sinhronizovano",
    newest: "Najnovije",
    noMatchingResults: "Nema odgovarajućih rezultata",
    quality: "Kvalitet",
    resetFilters: "Resetuj filtere",
    season: "Sezona",
    seasons: "Sezone",
    seriesSeasons: "Serijali i sezone",
    short1Min: "Kratko (< 1 min)",
    showAllContent: "Prikaži sav sadržaj",
    sortResults: "Sortiraj rezultate",
    thisMonth: "Ovog mjeseca",
    thisWeek: "Ove sedmice",
    thisYear: "Ove godine",
    tryDifferentKeywordsOrAdjustDuration: "Pokušajte druge ključne riječi ili prilagodite filtere trajanja, kvaliteta i datuma otpremanja.",
    typeWordsOrDialogueSpokenInside: "Upišite riječi ili dijalog izgovoren unutar videa u traku za pretragu iznad da skočite direktno na taj trenutak.",
    uploadDate: "Datum otpremanja",
    videoMood: "Raspoloženje videa",
    videos: "VIDEI",
    visitChannel: "Posjeti kanal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktivne sesije, 2FA i privatnost",
    allTopics: "Sve teme",
    backToHelpCenter: "Nazad na Centar za pomoć",
    clickToUploadScreenshot: "Kliknite da otpremite snimak ekrana",
    closeTopicExplorer: "Zatvori istraživač tema",
    configurePipCaptionsDanmaku: "Konfigurišite PiP, titlove i danmaku",
    contactUs: "Kontaktirajte nas",
    describeYourIssueInDetailIncluding: "Detaljno opišite svoj problem, uključujući kada se dogodio ili bilo kakve poruke o grešci...",
    didThisOfficialGuideHelpResolve: "Da li vam je ovaj zvanični vodič pomogao da riješite problem?",
    documentTableOfContents: "Sadržaj dokumenta",
    expandAllSteps: "Proširi sve korake",
    failedToSendSupportMessage: "Nije uspjelo slanje poruke podršci.",
    findGuidesFor60fpsPlaybackDanmaku: "Pronađite vodiče za reprodukciju 60FPS, danmaku, titlove, postavke naloga i pohranu van mreže.",
    guideCategories: "Kategorije vodiča",
    guideStepsCopiedToClipboard: "Koraci vodiča kopirani u međuspremnik.",
    guideSummary: "Sažetak vodiča",
    guidelines: "Smjernice",
    help: "Pomoć",
    helpPolicySettings: "Postavke pomoći i politike",
    helpCategories: "Kategorije pomoći",
    helpCenter: "Centar za pomoć",
    helpSettings: "Postavke pomoći",
    helpTopicExplorer: "Istraživač tema pomoći",
    helpTopicSearchResults: "Rezultati pretrage tema pomoći",
    howCanWeHelp: "Kako vam možemo pomoći?",
    issueCategory: "Kategorija problema:",
    issueDescription: "Opis problema:",
    kurotubeHelpCenter: "KuroTube centar za pomoć",
    kurotubeHelpTopicExplorer: "KuroTube istraživač tema pomoći",
    loadingMoreTopics: "Učitavanje više tema...",
    manageCacheResolution: "Upravljajte kešom i rezolucijom",
    maximumScreenshotSizeIs5mb: "Maksimalna veličina snimka ekrana je 5MB",
    noMatchingTopicsFound: "Nisu pronađene odgovarajuće teme",
    notHelpful: "Nije korisno",
    of: "od",
    officialGuide: "Zvanični vodič",
    officialNotesKuroteamTips: "Zvanične bilješke i savjeti KuroTeam-a",
    officialPolicyLegalDocuments: "Zvanična politika i pravni dokumenti",
    offlineDownloads: "Preuzimanja van mreže",
    openHelpTopicExplorer: "Otvori istraživač tema pomoći",
    openTopicExplorer: "Otvori istraživač tema",
    playerAudio: "Plejer i audio",
    pleaseDescribeYourIssueMin8: "Molimo opišite svoj problem (min. 8 znakova)",
    pngJpgUpTo5mb: "PNG, JPG do 5MB",
    popular: "Popularno",
    popularSearches: "Popularne pretrage:",
    prerequisitesRequirements: "Preduslovi i zahtjevi",
    print: "Štampaj",
    privacy: "Privatnost",
    questionsAboutThisPolicyContactKurotube: "Pitanja o ovoj politici? Kontaktirajte KuroTube podršku.",
    quickJump: "Brzi skok",
    quickSelfService: "Brza samousluga",
    readGuide: "Pročitaj vodič",
    removeScreenshot: "Ukloni snimak ekrana",
    reportAnIssue: "Prijavi problem",
    screenshotAttachmentOptional: "Prilog snimka ekrana (opcionalno):",
    screenshotPreview: "Pregled snimka ekrana",
    searchHelpTopics: "Pretražite teme pomoći",
    searchTopicsDanmakuSubtitlesPip: "Pretražite teme (danmaku, titlovi, PiP)...",
    selectACategoryOrSearchStep: "Odaberite kategoriju ili pretražite vodiče korak po korak",
    sendHelpMessage: "Pošalji poruku pomoći",
    sendTicketScreenshots: "Pošalji tiket i snimke ekrana",
    sendingReport: "Slanje izvještaja...",
    show8PopularTopics: "Prikaži 8 popularnih tema",
    showing: "Prikaz",
    stepByStepProcedure: "Procedura korak po korak",
    stillNeedHelpSendAnIssue: "Još vam treba pomoć? Pošaljite prijavu problema zvaničnom KuroTube timu za podršku.",
    supportMessageSavedTheKurotubeSupport: "Poruka podršci sačuvana! KuroTube tim za podršku i administratori je mogu pregledati.",
    terms: "Uslovi",
    thankYouForYourFeedback: "Hvala na povratnim informacijama!",
    thankYouForYourFeedbackOur: "Hvala na povratnim informacijama! Naš tim nastavlja poboljšavati naše vodiče.",
    theHelpTopicYouAreLooking: "Tema pomoći koju tražite možda je ažurirana ili premještena.",
    topicNotFound: "Tema nije pronađena",
    topics: "teme",
    topics_2: "Teme",
    unableToCopyGuideRightNow: "Trenutno nije moguće kopirati vodič.",
    viewGuide: "Prikaži vodič",
    yesHelpful: "Da, korisno",
  },
  misc: {
    more: "...više",
    clickToTestActiveStateMicro: "(Kliknite da testirate aktivno stanje i mikro-animaciju)",
    noManualMeaningAdded: "(Nije dodano ručno značenje)",
    you: "(Vi)",
    importFontsCssActive: "@import fonts.css aktivan",
    msg_1ColorPaletteDesignTokens: "1. Paleta boja i dizajn tokeni",
    msg_2TypographyKurofontShowcase: "2. Tipografija i prikaz KuroFont-a",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako maskota (chibi plava hobotnica)",
    msg_4CustomSvgIconSet26: "4. Prilagođeni SVG skup ikona (26 uniformnih ikona)",
    msg_5ReusableBaseUiComponents: "5. Ponovo upotrebljive bazne UI komponente",
    msg_6DigitCodeDoesNotMatch: "6-cifreni kod se ne podudara. Provjerite da li je sat uređaja tačan i pokušajte ponovo.",
    accountIsRestrictedFromCreatingTime: "Nalogu je ograničeno kreiranje vremenskih kapsula.",
    addedToPlaylist: "Dodano u plejlistu!",
    additionalDetailsOptional: "Dodatni detalji (opcionalno)",
    allAnimeModernColorTokensKurofont: "Svi anime-moderni tokeni boja, KuroFont tipografija, Tako maskota (6 poza), 26 uniformnih SVG ikona s mikro-animacijama i ponovo upotrebljive bazne komponente za nadolazeće faze.",
    animation: "Animacija",
    animeVideoTitle: "Naslov anime videa",
    appLockPinMustBe4: "PIN zaključavanja aplikacije mora imati 4 do 8 cifara.",
    approveSuggestion: "Odobri prijedlog",
    approved: "Odobreno",
    approvedSkipSegments: "Odobreni segmenti za preskakanje",
    audioSyncCalibration: "Kalibracija sinhronizacije zvuka",
    audioVolumeLevel: "Nivo jačine zvuka",
    authenticationIsRequiredForThisAction: "Za ovu radnju je potrebna autentifikacija.",
    autoCommunity: "Automatska zajednica",
    autoSync: "Automatska sinhronizacija",
    autoplayMustBeMutedMuted1: "Automatska reprodukcija (mora biti isključen zvuk / muted=1)",
    autoplayNextVideo: "Automatska reprodukcija sljedećeg videa",
    avatarsBadgesChipsVideoCard: "Avatari, značke, čipovi i video kartica:",
    backToFullEpisode: "Nazad na punu epizodu",
    blockedUrl: "Blokiran URL",
    browserDoesNotSupportDuetRecording: "Preglednik ne podržava snimanje dueta",
    canvas2dContextIsUnavailable: "Canvas 2D kontekst nije dostupan",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream nije podržan u ovom WebView-u",
    cardRescheduledForTomorrow1Day: "Kartica ponovo zakazana za sutra (interval 1 dan).",
    changesSavedSuccessfully: "Promjene uspješno sačuvane!",
    chapterOrSkipMarkerLabelIs: "Oznaka poglavlja ili oznake za preskakanje je obavezna.",
    chapterTitleEGMainDiscussion: "Naslov poglavlja (npr. Glavna rasprava)",
    checkbox: "Polje za potvrdu",
    chooseOpmlXmlFile: "Odaberite .opml / .xml datoteku",
    clear: "Očisti",
    clearMailbox: "Očisti poštanski sandučić",
    clipTitleIsRequired: "Naslov klipa je obavezan.",
    clipsHighlightsAreDisabledByThe: "Klipovi i istaknuti trenuci su onemogućeni od strane kreatora na ovom videu.",
    commentsAreDisabledOnThisVideo: "Komentari su onemogućeni na ovom videu.",
    communityChaptersSkipMarkers: "Poglavlja zajednice i oznake za preskakanje",
    communityCircle: "Krug zajednice",
    communityContribution: "Doprinos zajednice",
    communityHighlights: "Istaknuti trenuci zajednice",
    communityHighlightsAreTurnedOffBy: "Istaknuti trenuci zajednice su isključeni od strane kreatora za ovaj video.",
    communityTrack: "Numera zajednice",
    compareTwoVideosSideBySide: "Uporedite dva videa jedan pored drugog s opcionalnom sinhronizacijom glavnog sata",
    configureIceStunTurn: "Konfigurišite ICE STUN TURN",
    contentCategory: "Kategorija sadržaja",
    contentIsLoadedDirectlyFromThe: "Sadržaj se učitava direktno iz lokalne baze podataka. Prijavite se kao administrator da otpremite videe ili popunite demo podatke.",
    continueOpening: "Nastavi otvaranje",
    continuePlayback: "Nastavi reprodukciju",
    continueWatchingSeries: "Nastavi gledati serijal",
    contribute: "Doprinesi",
    contributeSubtitleAudioDub: "Doprinesi titl / audio sinhronizaciju",
    contributionsAreDisabledForThisVideo: "Doprinosi su onemogućeni za ovaj video.",
    controlOriginal: "Kontrola (original)",
    copyHtmlTags: "Kopiraj HTML oznake",
    copyIframe: "Kopiraj Iframe",
    copyJson: "Kopiraj JSON",
    copyUrlManuallyFromTheField: "Ručno kopirajte URL iz polja.",
    createFirstClip: "Napravi prvi klip",
    createYourFavoriteMomentClipFirst: "Prvo napravite klip svog omiljenog trenutka da zajednica može glasati i napraviti Highlights Reel.",
    creatorCurated: "Odabrao kreator",
    dataExportedToJson: "Podaci izvezeni u JSON",
    databaseResetToDemoData: "Baza podataka resetovana na demo podatke",
    decisionPoint: "Tačka odluke",
    defaultAudio: "Zadani audio",
    defaultEmbedAudioTrack: "Zadana ugrađena audio numera",
    defaultEmbedSubtitle: "Zadani ugrađeni titl",
    defaultMicrophone: "Zadani mikrofon",
    describeTheContextOrTimestampOf: "Opišite kontekst ili vremenski žig problema...",
    describeThisEpisodeOrSongLyrics: "Opišite ovu epizodu ili tekst pjesme...",
    destinationDomain: "Odredišna domena",
    devMailbox: "Dev poštanski sandučić",
    disableHighlightsTab: "Onemogući karticu Istaknuti trenuci",
    documentId: "ID dokumenta",
    documents: "Dokumenti",
    downloadQrSvg: "Preuzmi QR SVG",
    dueDate: "Rok",
    dueNow: "Dospijeva sada",
    duplicate: "Duplikat",
    editPlaylist: "Uredi plejlistu",
    editVocabulary: "Uredi vokabular",
    embedDisabledRestricted: "Ugrađivanje onemogućeno / ograničeno",
    embedUrl: "URL za ugrađivanje",
    enableDefaultSubtitles: "Omogući zadane titlove",
    endSec: "Kraj (sek)",
    enterAValidPinToDisable: "Unesite važeći PIN da onemogućite zaključavanje aplikacije.",
    exampleCyberSakuraEpisode01: "Primjer: Cyber Sakura epizoda 01...",
    exampleEnglishFansub: "Primjer: Engleski (Fansub)",
    experimentConfigurationSavedAndStarted: "Konfiguracija eksperimenta sačuvana i pokrenuta.",
    exploreRecommended: "Istražite preporučeno",
    exported: "Izvezeno:",
    feedIsUnavailable: "Feed nije dostupan.",
    feedUrl: "URL feed-a",
    followYourFavoriteCreatorsSoTheir: "Pratite svoje omiljene kreatore da se njihova najnovija otpremanja pojave u kartici Praćenje.",
    formInputsTextControls: "Unosi u obrasce i tekstualne kontrole:",
    from: "Od:",
    gearClicked: "Kliknut zupčanik",
    goHome: "Idi na početnu",
    heightPx: "Visina (px)",
    hoverForTooltip: "Zadržite za opis",
    iceServerConfigurationPublicStunOptional: "Konfiguracija ICE servera (javni STUN i opcionalni TURN)",
    iframeHtmlCode: "Iframe HTML kod",
    importOpml20SubscriptionsWith: "Uvoz OPML 2.0 pretplata (s pregledom)",
    indexeddbIsNotSupportedInThis: "IndexedDB nije podržan u ovom okruženju",
    infoNotificationDisplayed: "Info obavještenje prikazano!",
    interactiveDrawer: "Interaktivna ladica",
    interactiveEventsMustHaveBetween2: "Interaktivni događaji moraju imati između 2 i 4 izbora.",
    internetConnectionRestored: "Internet veza obnovljena!",
    invalidChoice: "Nevažeći izbor.",
    invalidClipTimeRange: "Nevažeći vremenski raspon klipa.",
    invalidDateTimeFormatUseYyyy: "Nevažeći format datuma/vremena. Koristite YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Nevažeći vremenski žig događaja.",
    invalidIanaTimezone: "Nevažeća IANA vremenska zona.",
    invalidMoodSelection: "Nevažeći izbor raspoloženja.",
    invalidOpmlFileOrBlockedBy: "Nevažeća OPML datoteka ili blokirana sigurnosnom provjerom.",
    invalidSettingsValue: "Nevažeća vrijednost postavke.",
    invalidUrlFormat: "Nevažeći format URL-a",
    jsonCopied: "JSON kopiran",
    kurotubeFeaturedHighlights: "Istaknuti trenuci KuroTube-a",
    kurotubeFeedRefreshed: "KuroTube feed osvježen!",
    kurotubeMyNotesBookmarks: "KuroTube Moje bilješke i oznake",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube-u je potrebna dozvola za kameru i mikrofon da snimi vašu reakciju uz originalni video. Kamera neće snimati automatski dok ne pritisnete Snimi.",
    kurotubeShareLink: "KuroTube link za dijeljenje",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Originalno 60FPS anime video strimovanje",
    learning: "Učenje",
    leave: "Napusti",
    leftPanel: "Lijevi panel",
    less: "manje",
    lightMode: "Svijetli režim",
    likedYourCommentHyperbubbleAnalogSynth: "Svidio mu se vaš komentar: \"Hyperbubble analog synth zvuči nevjerovatno\"",
    link: "Link:",
    localDbRoleSimulationJsonExport: "Lokalna baza, simulacija uloga i JSON izvoz",
    localVerificationOrPasswordResetEmails: "Lokalne verifikacijske ili e-pošte za resetovanje lozinke će se pojaviti ovdje.",
    m: "m",
    mailboxCleared: "Poštanski sandučić očišćen",
    markerAppliedDirectlyToVideo: "Oznaka direktno primijenjena na video!",
    markerApprovedMergedIntoVideo: "Oznaka odobrena i spojena u video!",
    masterClockSynced: "Glavni sat: sinhronizovan",
    mastered: "Savladano",
    meaning: "Značenje",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder nije dostupan u ovom pregledniku",
    mentionedYouInACommentTakokuro: "Spomenuo vas je u komentaru: \"@takokuro pogledaj ovaj novi 4K 50fps fraktal!\"",
    micMuted: "Mikrofon isključen",
    microphonePermissionDeniedEnableRecordAudio: "Dozvola za mikrofon odbijena. Omogućite RECORD_AUDIO u postavkama Androida/preglednika.",
    millisecondSyncCalibration: "Kalibracija sinhronizacije na milisekunde",
    moveHighlightDown: "Pomjeri isticanje dolje",
    moveHighlightUp: "Pomjeri isticanje gore",
    myNotesBookmarks: "Moje bilješke i oznake",
    newPlaylistName: "Naziv nove plejliste...",
    nextEp: "Sljedeća ep.",
    nextSlide: "Sljedeći slajd",
    noDefaultSubtitle: "Nema zadanog titla",
    noMatchingVocabularyFound: "Nije pronađen odgovarajući vokabular.",
    noVideoSegmentsToStitch: "Nema video segmenata za spajanje",
    noVideosInThisCategory: "Nema videa u ovoj kategoriji",
    notAuthorizedToApplyWinner: "Niste ovlašteni da primijenite pobjednika.",
    notAuthorizedToModifyThisExperiment: "Niste ovlašteni da mijenjate ovaj eksperiment.",
    notAuthorizedToRollBackExperiment: "Niste ovlašteni da vratite eksperiment.",
    notesExportedToJsonJson: "Bilješke izvezene u JSON (.json)",
    notesExportedToMarkdownMd: "Bilješke izvezene u Markdown (.md)",
    notesForCreatorOptional: "Bilješke za kreatora (opcionalno)",
    notification: "Obavještenje",
    now: "Sada",
    oembed10EndpointResponse: "Odgovor oEmbed 1.0 krajnje tačke",
    officialKurotubeChannel: "Zvanični KuroTube kanal.",
    onlyAdminAccountsAreAllowedTo: "Samo administratorski nalozi mogu koristiti ovu funkciju brzog otpremanja.",
    onlyScheduledTimeCapsulesCanBe: "Samo zakazane vremenske kapsule mogu se uređivati.",
    onlyTheVideoCreatorCanManage: "Samo kreator videa može upravljati istaknutim trenucima.",
    onlyTheVideoOwnerCanCreate: "Samo vlasnik videa može kreirati A/B eksperimente.",
    onlyTheVideoOwnerCanManage: "Samo vlasnik videa može upravljati reakcijama na vremenskoj liniji.",
    onlyTheVideoOwnerOrAdmin: "Samo vlasnik videa ili administrator može odobriti prijedloge.",
    onlyTheVideoOwnerOrAdmin_2: "Samo vlasnik videa ili administrator može upravljati interaktivnim događajima.",
    oopsSomethingWentWrong: "Ups! Nešto je pošlo po zlu",
    opml20SubscriptionImport: "Uvoz OPML 2.0 pretplata",
    opmlXmlContents: "OPML XML sadržaj",
    options: "Opcije",
    originalVideo: "Originalni video",
    pasteOpml20FileContents: "Zalijepite sadržaj OPML 2.0 datoteke ovdje (npr. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Lične Markdown bilješke i oznake vremenskih žigova sačuvane lokalno i indeksirane za pretragu",
    playAt: "Reprodukuj na",
    playBoth: "Reprodukuj oba",
    playlistLinkCopied: "Link plejliste kopiran!",
    playlistSavedToYourLibrary: "Plejlista sačuvana u vašu biblioteku",
    pleaseSelectATrackFileFirst: "Molimo prvo odaberite datoteku numere.",
    pleaseSignInFirstToReport: "Molimo prvo se prijavite da prijavite sadržaj.",
    previewXml: "Pregledaj XML",
    previousSlide: "Prethodni slajd",
    privateFeed: "Privatni feed",
    privateOrScheduledVideosCannotBe: "Privatni ili zakazani videi ne mogu se ugraditi ili dijeliti putem ugrađivanja.",
    proposeNewMarker: "Predloži novu oznaku",
    publicFeedUrl: "URL javnog feed-a",
    publicModerationApprovedContentOnly: "Samo javni sadržaj odobren moderacijom",
    publishReactionDuet: "Objavi Reaction Duet",
    pullDownToRefreshFeed: "Povucite dolje da osvježite feed",
    questionOrPromptTextIsRequired: "Tekst pitanja ili upita je obavezan.",
    reEnableHighlights: "Ponovo omogući istaknute trenutke",
    reaction: "Reakcija",
    reactionDuetNotAllowed: "Reaction Duet nije dozvoljen",
    reactionDuetPublishedWithOriginalVideo: "Reaction Duet objavljen s pripisivanjem originalnom videu!",
    reactionDuetStudio: "Reaction Duet Studio",
    reactionDuetTitle: "Naslov Reaction Dueta",
    reactions: "reakcije",
    readingRomaji: "Čitanje / Romaji",
    readyToAdd: "Spremno za dodavanje",
    readyToTalk: "Spreman za razgovor",
    reconnect: "Ponovo poveži",
    reedSolomonQrCode: "Reed-Solomon QR kod",
    refreshingVideosFromDatabase: "Osvježavanje videa iz baze podataka...",
    rejectSuggestion: "Odbij prijedlog",
    releaseToRefreshFeed: "Otpustite da osvježite feed",
    reportContent: "Prijavi sadržaj",
    requestingCameraPermission: "Traženje dozvole za kameru...",
    resetTheEntireLocalDatabaseAnd: "Resetovati cijelu lokalnu bazu podataka i ponovo učitati demo podatke?",
    restartHere: "Ponovo pokreni ovdje",
    restoreAutomaticSelection: "Vrati automatski odabir",
    retake: "Ponovi snimanje",
    rightPanel: "Desni panel",
    rss20Atom10: "RSS 2.0 i Atom 1.0 feed",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom feed-ovi su dostupni samo za javne kolekcije",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection nije dostupan u ovom WebView okruženju.",
    saveConfiguration: "Sačuvaj konfiguraciju",
    savePlaylist: "Sačuvaj plejlistu",
    saveToPlaylist: "Sačuvaj u plejlistu",
    saveVocabularyFromTheVideoPlayer: "Sačuvajte vokabular iz video plejera, vježbajte s SM-2 karticama i izvezite svoj Anki CSV špil.",
    searchLanguageEnglishIndonesia: "Pretražite jezik (engleski, indonezijski, 日本語...)",
    searchMyNotes: "Pretražite moje bilješke",
    searchNoteTextBookmarkLabelsOr: "Pretražite tekst bilješki, oznake bookmark-a ili naslove videa...",
    searchWordReadingMeaning: "Pretražite riječ, čitanje, značenje...",
    selectADocumentToViewJson: "Odaberite dokument da vidite JSON detalje.",
    selectAVideoToPlay: "Odaberite video za reprodukciju",
    selectAnEmailToRead: "Odaberite e-poštu za čitanje",
    selectAnOpmlFileOrPaste: "Prvo odaberite OPML datoteku ili zalijepite OPML XML sadržaj.",
    selectMicrophone: "Odaberite mikrofon",
    selectReportReason: "Odaberite razlog prijave",
    selectRole: "Odaberite ulogu",
    shareEmbedVideo: "Podijeli i ugradi video",
    shareLink: "Podijeli link",
    sharePlaylist: "Podijeli plejlistu",
    shareQrEmbed: "Podijeli, QR i ugradi",
    showAnswer: "Prikaži odgovor",
    showPlayerControls: "Prikaži kontrole plejera",
    sideBySide: "Jedan pored drugog",
    signInAsOwnerOrAdmin: "Prijavite se kao vlasnik ili administrator da pregledate prijedloge.",
    signInFirst: "Prvo se prijavite.",
    signInForStudyMode: "Prijavite se za Study Mode",
    signInToApplyTheExperiment: "Prijavite se da primijenite pobjednika eksperimenta.",
    signInToChooseABranch: "Prijavite se da odaberete granu ili interaktivni kviz.",
    signInToConfigure2faAuthenticator: "Prijavite se da konfigurišete 2FA autentifikator.",
    signInToConfigureVideoHighlights: "Prijavite se da konfigurišete istaknute trenutke videa.",
    signInToCreateAPlaylist: "Prijavite se da napravite plejlistu",
    signInToCreateAndPublish: "Prijavite se da kreirate i objavite klipove.",
    signInToEditATime: "Prijavite se da uređujete vremensku kapsulu.",
    signInToEnableAppLock: "Prijavite se da omogućite zaključavanje aplikacije.",
    signInToFollowChannels: "Prijavite se da pratite kanale.",
    signInToLikeThisVideo: "Prijavite se da lajkujete ovaj video.",
    signInToManageAB: "Prijavite se da upravljate A/B eksperimentima.",
    signInToPostAComment: "Prijavite se da objavite komentar.",
    signInToReactToComments: "Prijavite se da reagujete na komentare.",
    signInToRegisterAPasskey: "Prijavite se da registrujete Passkey.",
    signInToRollBack: "Prijavite se da vratite.",
    signInToSaveToWatch: "Prijavite se da sačuvate u Gledaj kasnije.",
    signInToScheduleATime: "Prijavite se da zakažete vremensku kapsulu.",
    signInToSendDanmaku: "Prijavite se da pošaljete danmaku.",
    signInToSendTimelineReactions: "Prijavite se da pošaljete reakcije na vremenskoj liniji.",
    signInToSuggestChaptersOr: "Prijavite se da predložite poglavlja ili oznake za preskakanje.",
    signInToUpdateExperimentStatus: "Prijavite se da ažurirate status eksperimenta.",
    signInToVoteForThe: "Prijavite se da glasate za najbolji trenutak.",
    signInToVoteOnThis: "Prijavite se da glasate o raspoloženju ovog videa.",
    signInWithAnActiveAccount: "Prijavite se s aktivnim nalogom da objavite Reaction Duet.",
    signInWithAnActiveAccount_2: "Prijavite se s aktivnim nalogom da sačuvate vokabular Study Mode-a.",
    simulatedVerificationPasswordResetEmails: "Simulirane verifikacijske i e-pošte za resetovanje lozinke",
    slider: "Klizač",
    sm2Flashcards: "SM-2 kartice",
    sortVocabulary: "Sortiraj vokabular",
    speaking: "Govori",
    speakingReleaseToMute: "Govori (otpustite da utišate)",
    splitComparisonView: "Podijeljeni prikaz poređenja",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: ispred vašeg napretka gledanja (dodirnite da otkrijete)",
    startSec: "Početak (sek)",
    startAtSpecificTimeT: "Počni u određeno vrijeme (?t=)",
    startDuetRecording: "Započni snimanje dueta",
    startRecommendedVideosAutomatically: "Automatski pokreni preporučene videe",
    startSeconds: "Početne sekunde",
    started4k60fpsPremiereWorldWildlife: "Započeta 4K 60FPS premijera: Dokumentarac o divljim životinjama svijeta",
    stopReviewDuet: "Zaustavi i pregledaj duet",
    storageFullWhileAssemblingVideoFree: "Pohrana je puna tokom sastavljanja videa. Oslobodite lokalni prostor i pokušajte ponovo.",
    studyModeStudySm2: "Study Mode (Study i SM-2)",
    submitContribution: "Pošalji doprinos",
    submitReport: "Pošalji prijavu",
    submitTrackContribution: "Pošalji doprinos numere",
    subscribeChannel: "PRETPLATI SE NA KANAL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Vokabular uhvaćen iz titlova i kartice s razmaknutim ponavljanjem",
    successToast: "Toast o uspjehu",
    suggestChaptersSkipIntroOutroVote: "Predložite poglavlja, preskočite uvod/odjavnu špicu, glasajte ili odobrite kao vlasnik",
    suggestionRejected: "Prijedlog odbijen.",
    switchTestAccount: "Promijeni testni nalog",
    switchToAdminDemoAccount: "Prebaci na administratorski / demo nalog",
    tabs: "Kartice",
    takoMascotKawaiiModernComponents: "Tako maskota i kawaii-moderne komponente",
    tapCardToRevealMeaningReading: "Dodirnite karticu da otkrijete značenje, čitanje i kontekstualnu rečenicu",
    targetLanguage: "Ciljni jezik",
    technicalDetails: "Tehnički detalji",
    theCreatorHasDisabledCommunityContributions: "Kreator je onemogućio doprinose zajednice za ovaj video.",
    theHighlightsTabIsDisabledFor: "Kartica Istaknuti trenuci je onemogućena za ovaj video.",
    theOriginalCreatorDisabledReactionDuet: "Originalni kreator je onemogućio Reaction Duet dozvole za ovaj video.",
    theOriginalVideoCreatorDisabledReaction: "Kreator originalnog videa je onemogućio Reaction Duet dozvole za ovaj video.",
    theVideoOwnerHasDisabledEmbedding: "Vlasnik videa je onemogućio ugrađivanje za ovaj sadržaj.",
    theVotingPeriodForBestMoments: "Period glasanja za najbolje trenutke na ovom videu je završen.",
    thisDeviceBrowserDoesNotSupport: "Ovaj uređaj/preglednik ne podržava WebRTC ulaz mikrofona.",
    thisIsAFriendlyAnimeTooltip: "Ovo je prijateljski anime tooltip!",
    thisSideDrawerCanBeUsed: "Ova bočna ladica se može koristiti za plejliste, redove Gledaj kasnije ili brze postavke.",
    thisTotpCodeHasAlreadyBeen: "Ovaj TOTP kod je već iskorišten. Sačekajte sljedeći 30-sekundni kod.",
    thisVideoIsUnavailableForEmbedding: "Ovaj video nije dostupan za ugrađivanje zbog statusa moderacije.",
    tied: "Neriješeno",
    timeCapsuleIsNoLongerIn: "Vremenska kapsula više nije u zakazanom statusu.",
    timeCapsuleLengthMustBe1500: "Dužina vremenske kapsule mora biti 1500 znakova ili manje.",
    timeCapsuleTextMustBe1: "Tekst vremenske kapsule mora imati 1 do 1500 znakova.",
    timeCapsuleUnlockTimeMustBe: "Vrijeme otključavanja vremenske kapsule mora biti u budućnosti.",
    timedOutReadingVideoMetadataOr: "Isteklo vrijeme čitanja metapodataka videa ili je datoteka oštećena.",
    timelineReactionsAreDisabledByThe: "Reakcije na vremenskoj liniji su onemogućene od strane vlasnika videa.",
    timingSyncNotesTranslationGlossaryOr: "Bilješke o sinhronizaciji tajminga, glosar prijevoda ili zasluge...",
    to: "Za:",
    tokenCode: "Token kod",
    totpAuthenticatorIsNotActiveOn: "TOTP autentifikator nije aktivan na ovom nalogu.",
    totpCodeOrPasswordVerificationIs: "TOTP kod ili verifikacija lozinkom je potrebna da onemogućite 2FA.",
    trackLabel: "Oznaka numere",
    trendingTopics: "Trending teme",
    trimClipBeforePublishing: "Skratite klip prije objavljivanja",
    tryPickingAnotherCategoryOrReset: "Pokušajte odabrati drugu kategoriju ili resetujte filter na Sve.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (opcionalno)",
    unknownLimitedContainerMetadataInBrowser: "Nepoznato (ograničeni metapodaci kontejnera u pregledniku)",
    unlockTimeMustBeInThe: "Vrijeme otključavanja mora biti u budućnosti.",
    unlockingNow: "Otključavanje sada",
    unmatched: "Bez podudaranja",
    unrecognizedEncryptedTotpKeyFormat: "Neprepoznat format šifrovanog TOTP ključa.",
    unsupportedPhotoFormatUsePngJpg: "Nepodržan format fotografije. Koristite .png, .jpg, .jpeg, .heic ili .gif.",
    unsupportedReactionEmoji: "Nepodržani emoji reakcije.",
    uploadAudioDubFileMp3Wav: "Otpremite datoteku audio sinhronizacije (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Otpremite datoteku titlova (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Koristite slušalice/bubice tokom snimanja da zvuk originalnog videa ne bi ušao u vaš mikrofon.",
    userAvatar: "Avatar korisnika",
    usesPublicStunByDefaultFor: "Zadano koristi javni STUN za P2P. Za strogi NAT kroz mreže, unesite vlastite TURN podatke (nikada hardkodirane u aplikaciji).",
    validationGoesHere: "Validacija ide ovdje...",
    verification: "Verifikacija",
    verifyAccount: "Verifikuj nalog",
    video: "video",
    videoCardClicked: "Kliknuta video kartica!",
    videoDescriptionSynopsis: "Opis videa i sinopsis",
    videoFileCouldNotBeDecoded: "Video datoteku nije mogao dekodirati plejer preglednika.",
    videoIsUnavailableForHighlightVoting: "Video nije dostupan za glasanje za istaknute trenutke.",
    videoIsUnavailableForTimeCapsules: "Video nije dostupan za vremenske kapsule.",
    videoLinkQrCode: "QR kod video linka",
    viewAllCategories: "Prikaži sve kategorije",
    viewerReactionDensityMapOnTimeline: "Mapa gustine reakcija gledalaca na vremenskoj liniji",
    vocabulary: "Vokabular",
    vocabularyUpdated: "Vokabular ažuriran.",
    voiceRoomAccessDenied: "Pristup glasovnoj sobi odbijen.",
    voteForTopMomentClipsFrom: "Glasajte za klipove najboljih trenutaka iz ove epizode da se istaknu u Highlights Reel-u.",
    votingClosed: "Glasanje zatvoreno",
    votingOpen: "Glasanje otvoreno",
    watchNow: "GLEDAJ SADA",
    watchRoomVoiceChat: "Glasovno ćaskanje Watch Room-a",
    widthPx: "Širina (px)",
    word: "Riječ",
    youDoNotHavePermissionTo: "Nemate dozvolu da uređujete ovu vremensku kapsulu.",
    yourAccountIsRestrictedFromVoting: "Vašem nalogu je ograničeno glasanje.",
    yourReportHasBeenSentTo: "Vaša prijava je poslana KuroTube timu za moderaciju.",
    yourStoryPathMap: "Mapa vaše putanje priče",
    daySun: "Ned",
    dayMon: "Pon",
    dayTue: "Uto",
    dayWed: "Sri",
    dayThu: "Čet",
    dayFri: "Pet",
    daySat: "Sub",
    sleepModeActiveAutoplayPaused: "Režim spavanja aktivan — automatska reprodukcija pauzirana.",
    loopRecordingEmptyCors: "Snimanje petlje je prazno. Provjerite da li se video reprodukuje i podržava CORS.",
    noEffect: "Bez efekta",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura okvir",
    studioVignette: "Studio vinjeta",
    calculating: "Izračunavanje...",
    fileWord: "datoteka",
    msg_28Days: "28 dana",
    welcomeYourCommunity: "Poželite dobrodošlicu svojoj zajednici",
    inviteFollowersToStartADiscussion: "Pozovite pratioce da započnu raspravu objavljivanjem spremne poruke dobrodošlice iz studija.",
    useTemplate: "Koristi šablon",
    pinFeaturedPost: "Zakači istaknutu objavu",
    highlightReleaseSchedulesOrYourLatest: "Istaknite rasporede objavljivanja ili svoju najnoviju anketu na samom vrhu feed-a zajednice.",
    managePin: "Upravljaj zakačenim",
    growYourCommunity: "Razvijajte svoju zajednicu",
    inviteMoreFansToJoinBy: "Pozovite više fanova da se pridruže dijeljenjem linka čvora zajednice vašeg kanala.",
    publicCreatorOnly: "Javno • Samo kreator",
    creatorOnlyPostsModeActive: "Režim objava samo za kreatore aktivan",
    creatorOnly: "Samo kreator",
    myPosts: "Moje objave",
    saveModerationSettings: "Sačuvaj postavke moderacije",
    promoteToModerator: "Unaprijedi u moderatora",
    memberMutedFor15Minutes: "Član utišan na 15 minuta.",
    mute15Minutes: "Utišaj 15 minuta",
    notFound: "Nije pronađeno",
    noNotifications: "Nema obavještenja",
    tapToExpand: "Dodirnite da proširite",
    mentionMessageCollapsedTapToShow: "Poruka sa spominjanjem (@) je sažeta — dodirnite da prikažete",
    kidsProfile: "+ Dječji profil",
    darkDefault: "Tamna (zadana)",
    light: "Svijetla",
    amoledPureBlack: "AMOLED čisto crna",
    highContrastWcagAaa: "Visoki kontrast (WCAG AAA)",
    fullAnimations: "Pune animacije",
    reducedMotion: "Smanjeno kretanje",
    offNoTransitions: "Isključeno (bez tranzicija)",
    msg_56pxLarge: "56px (veliko)",
    comfortableDefault: "Udobno (zadano)",
    shortcutGuide: "Vodič za prečice \"?\"",
    smooth60fps: "Glatko 60fps",
    batterySaver: "Štednja baterije",
    maxQuality: "Maks. kvalitet",
    quietHoursOff: "Tihi sati: ISKLJUČENO",
    viewer: "Gledalac",
    incognitoOff: "Inkognito isključen",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, passkey-i, PIN zaključavanja aplikacije i sesije",
    preferNotToSay: "Ne želim reći",
    apply: "Primijeni",
    thatNicknameIsReservedOrDisallowed: "Taj nadimak je rezervisan ili nedozvoljen.",
    saveAvatar: "Sačuvaj avatar",
    month: "Mjesec",
    standby: "Pripravnost",
    deviceSettings: "Postavke uređaja",
    disabledAll: "Sve onemogućeno",
    highBetterQualityClearerImages: "Visok (bolji kvalitet, jasnije slike)",
    autoRecommended: "Automatski (preporučeno)",
    adjustsToGiveYouTheBest: "Prilagođava se da vam pruži najbolje iskustvo za vaše uslove",
    higherPictureQuality: "Viši kvalitet slike",
    usesMoreData: "Koristi više podataka",
    dataSaver: "Ušteda podataka",
    lowerPictureQuality: "Niži kvalitet slike",
    higherAudioQuality: "Viši kvalitet zvuka",
    availableForSomeVideosWithKurotube: "Dostupno za neke videe s KuroTube Premium-om. Koristi više podataka.",
    usesLessData: "Koristi manje podataka",
    enableAutoPlay: "Omogući automatsku reprodukciju",
    autoPlayOnWiFiData: "Automatska reprodukcija na Wi-Fi/podacima/besplatno/mobilno",
    default: "Zadano",
    browserPictureInPictureApiIs: "Browser Picture-in-Picture API nije dostupan u ovom pregledniku; rezervni mini-plejer ostaje aktivan.",
    standardMode: "Standardni režim",
    autoBalanceVolumeBetweenDifferentVideos: "Automatski balansiraj jačinu zvuka između različitih videa",
    highDynamicMode: "Visoki dinamički režim",
    retainMoreSoundDetailsButVolume: "Zadrži više detalja zvuka, ali je jačina manja",
    downloadVideosToSdCardNo: "Preuzmite videe na SD karticu (na ovom uređaju nije detektovana uklonjiva SD kartica)",
    supporterRanksTierBadges: "Rangovi podržavalaca i značke nivoa",
    activeViewersBuildChannelLoyaltyPoints: "Aktivni gledaoci grade bodove lojalnosti kanala tokom KuroTube prenosa uživo da se pojave na tabli najboljih podržavalaca i prikažu značke nivoa kanala. Isključivanjem ovoga skrivate svoj rang na tabli i onemogućavate značke nivoa.",
    liveWatchExpBonus: "Bonus EXP za gledanje uživo",
    yourKurotubeAccountSteadilyEarnsBonus: "Vaš KuroTube nalog stalno zarađuje bonus EXP dok aktivno gledate prenose uživo u toku.",
    liveGiftStickerHighlights: "Istaknuti trenuci poklona i naljepnica uživo",
    animatedStickerMilestonesAndKurocoinSupport: "Prekretnice animiranih naljepnica i KuroCoin pokloni podrške poslani tokom emitovanja pojavljuju se kao istaknute obavijesti u feed-u ćaskanja strima.",
    copyDiagnosticInfo: "Kopiraj dijagnostičke informacije",
    submitFeedback: "Pošalji povratne informacije",
    notYetCertified: "Još nije certificirano",
    msg_15Minutes: "15 minuta",
    msg_30Minutes: "30 minuta",
    msg_60Minutes: "60 minuta",
    msg_120Minutes: "120 minuta",
    postUnpinned: "Objava otkačena.",
    readMore: "...Pročitaj više",
    postPublishedSuccessfully: "Objava uspješno objavljena!",
    showSceneStrip: "Prikaži traku scena",
    controlA: "Kontrola (A)",
    variantB: "Varijanta B",
    variantC: "Varijanta C",
    aBExperimentDraftSaved: "Nacrt A/B eksperimenta sačuvan.",
    addVariantC: "+ Dodaj varijantu C",
    optionAExploreNorthCorridor: "Opcija A — Istraži sjeverni hodnik",
    optionBReturnToMainDeck: "Opcija B — Vrati se na glavnu palubu",
    startingPreFlightQa: "Pokretanje Pre-Flight QA...",
    startPreFlightQa: "Pokreni Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Sve provjere prošle bez upozorenja",
    requiresAudioDecodeVideoMetadata: "Zahtijeva dekodiranje zvuka + metapodatke videa",
    totalViews: "Ukupno pregleda",
    avgWatchTime: "Pros. vrijeme gledanja",
    interactionsReactions: "Interakcije i reakcije",
    channelFollowers: "Pratioci kanala",
    trafficSources: "Izvori saobraćaja",
    viewerDevices: "Uređaji gledalaca",
    estimatedRegionCountryLocale: "Procijenjeni region / država (lokalitet)",
    submitAppealRequest: "Pošalji zahtjev za žalbu",
    showMore: "Prikaži više",
    anyoneCanSearchForAndView: "Svako može pretraživati i pregledati",
    anyoneWithTheLinkCanView: "Svako s linkom može pregledati",
    onlyYouAndPeopleYouChoose: "Samo vi i ljudi koje odaberete mogu pregledati",
    pickADateAndTimeTo: "Odaberite datum i vrijeme da vaš video postane javan ili premijera",
    private: "privatno",
    createAdd: "Napravi i dodaj",
    webhookPaused: "Webhook pauziran.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Isporuka pokušana i zabilježena (provjerite CORS/server krajnje tačke ako je status ponovni pokušaj).",
    usageTester: "Upotreba i tester",
    documentation: "Dokumentacija",
    neverUsed: "Nikada korišteno",
    enable: "Omogući",
    sendRequest: "Pošalji zahtjev",
    localAudioReady: "Lokalni audio spreman",
    cameraUnavailable: "Kamera nije dostupna",
    less_2: "Manje",
    notMadeForKids: "Nije namijenjeno djeci",
    practiceMode: "Režim vježbe",
    holdRiskyChatMessagesForReview: "Zadrži rizične poruke ćaskanja za pregled",
    showTopFansLeaderboardDuringLive: "Prikaži tablu najboljih fanova tokom uživo",
    grantWatchTimeExpToViewers: "Dodijeli EXP za vrijeme gledanja gledaocima",
    showLiveMilestoneCelebrations: "Prikaži proslave prekretnica uživo",
    permissionRequired: "Potrebna dozvola",
    reviewContributions: "Pregledaj doprinose",
    commentsDanmaku: "Komentari i danmaku",
    communityPosts: "Objave zajednice",
    hideComment: "Sakrij komentar",
    hideDanmaku: "Sakrij danmaku",
    attachImageOptional: "Priloži sliku (opcionalno)",
    shortsVideo: "Shorts video",
    manageContent: "Upravljaj sadržajem",
    retentionViewsPerformance: "Zadržavanje, pregledi i učinak",
    uploadQueue: "Red čekanja za otpremanje",
    chunkedMultiPartUploads: "Otpremanja u dijelovima i višedijelna",
    premiereSchedule: "Raspored premijere",
    configureCountdownWaitingRoom: "Konfigurišite odbrojavanje i čekaonicu",
    statusAppeals: "Status i žalbe",
    policyAccountReviews: "Politika i pregledi naloga",
    deviceAudio: "Audio uređaja",
    addSound: "Dodaj zvuk",
    startShortsRecording: "Započni Shorts snimanje",
    heldWiFiOnlyUploadIs: "Zadržano (otpremanje samo preko Wi-Fi-ja je omogućeno u postavkama uštede podataka)",
    auto169HdRatioDetection: "Automatski (16:9 HD / detekcija omjera)",
    selectVideosToUpload: "Odaberite videe za otpremanje",
    recommendedForRegularVideosAutoShorts: "Preporučeno za obične videe i auto-Shorts-ove",
    publishedDirectlyToTheKurotubeShorts: "Objavljeno direktno u KuroTube Shorts feed",
    groupSequentialEpisodesP1P2Etc: "Grupišite uzastopne epizode (P1, P2, itd.)",
    watchRelatedEpisode: "Gledaj povezanu epizodu",
    aiDisclosure: "AI otkrivanje",
    tags: "Oznake",
    includesPaidPromotion: "Uključuje plaćenu promociju",
    uploadSubtitlesOrAutoGenerate: "Otpremite titlove ili automatski generišite",
    manageMultiLanguageDubbing: "Upravljajte višejezičnom sinhronizacijom",
    manageVideoVersions: "Upravljajte verzijama videa",
    thumbnailsPerLanguage: "Sličice po jeziku",
    manageVideoChapters: "Upravljajte poglavljima videa",
    passedAllPreFlightQaChecks: "Prošao sve Pre-Flight QA provjere",
    xRayCardAdded: "X-Ray kartica dodana.",
    addNewXRayCard: "Dodaj novu X-Ray karticu",
    addXRayCard: "Dodaj X-Ray karticu",
    suggestionSubmittedForCommunityVotingOwner: "Prijedlog poslan na glasanje zajednice i odobrenje vlasnika.",
    labelEGAnimeIntroEnd: "Oznaka (npr. Anime uvod / odjavna špica)",
    pending: "Na čekanju",
    removedFromPlaylist: "Uklonjeno iz plejliste",
    linkQr: "Link i QR",
    embed: "Ugradi",
    signInToSaveStudyVocabulary: "Prijavite se da sačuvate vokabular za učenje.",
    captureVocabularyLoopLine: "Uhvatite vokabular i ponovite red",
    saveVocabularyStudyMode: "Sačuvaj vokabular (Study Mode)",
    moment: "Trenutak",
    closeVocabularyForm: "Zatvori obrazac vokabulara",
    loopThisLine: "Ponovi ovaj red",
    repeatSegment: "Ponovi segment",
    loopActive: "Petlja aktivna",
    loopLine: "Ponovi red",
    tapAWordFromTheActive: "Dodirnite riječ iz aktivnog titla ili uredite direktno:",
    wordPhrase: "Riječ / fraza",
    eGNakama: "npr. ありがとう / nakama...",
    readingOptional: "Čitanje (opcionalno)",
    eGArigatou: "npr. arigatou",
    meaningTranslation: "Značenje / prijevod",
    eGThankYou: "npr. Hvala",
    additionalNotesOptional: "Dodatne bilješke (opcionalno)",
    usageContextOrGrammarNotes: "Kontekst upotrebe ili gramatičke bilješke...",
    openStudy: "Otvori /study",
    saveToFlashcards: "Sačuvaj u kartice",
    signInToUseWatchLater: "Prijavite se da koristite Gledaj kasnije",
    videoLinkCopiedToClipboard: "Video link kopiran u međuspremnik!",
    unableToCopyLink: "Nije moguće kopirati link",
    videoHiddenFromYourRecommendations: "Video skriven iz vaših preporuka",
    reportVideo: "Prijavi video",
    study: "Učenje",
    joinVoice: "Pridruži se glasu",
    holdPttOrVKey: "Držite PTT (ili tipku V)",
    micActive: "Mikrofon aktivan",
    listen: "Slušaj",
    copyOrderNo: "Kopiraj br. narudžbe",
    demoBadgeHidden: "\"DEMO\" značka skrivena.",
    startingDemoDataGeneration: "Pokretanje generisanja demo podataka...",
    seeder: "Seeder",
    gamification: "Gamifikacija",
    allStatuses: "Svi statusi",
    video_2: "Video",
    removedVideo: "Uklonjeni video",
    accountBanned: "Nalog zabranjen.",
    info: "Info",
    warning: "Upozorenje",
    thankYouForSupportingThisWeek: "Hvala što podržavate izdanje specijalne epizode ove sedmice! Pratite snimke iza scene u kartici Videi i Shorts-ovi.",
    msg_2HoursAgo: "prije 2 sata",
    openAnimationCollection1BigBuck: "Otvorite kolekciju animacija #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Otvorite kolekciju animacija #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Otvorite kolekciju animacija #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Otvorite kolekciju animacija #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS test brzog vertikalnog kretanja — visoka preciznost kadrova",
    msg_482k: "48,2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS ekstremna akcija — jasnoća usporenog snimka",
    msg_317k: "31,7K",
    msg_3DaysAgo: "prije 3 dana",
    verticalOceanWavesHdTropicalScenery: "Vertikalni okeanski talasi — HD tropski pejzaž",
    msg_194k: "19,4K",
    msg_6DaysAgo: "prije 6 dana",
    polls: "Ankete",
    writeAPostOrDiscussionFor: "Napišite objavu ili raspravu za ovaj kanal...",
    joinCircle: "Pridruži se krugu",
    sendAMessageToTheChat: "Pošaljite poruku u sobu za ćaskanje...",
    joinCircleToSendMessages: "Pridružite se krugu da šaljete poruke",
    rsvpConfirmed: "RSVP potvrđen!",
    watchPartyReminderEnabled: "Podsjetnik za Watch Party omogućen!",
    wiFiCellular: "Wi-Fi i mobilna mreža",
    popularTopics: "Popularne teme",
    yourFeedbackHasBeenNotedTo: "Vaše povratne informacije su zabilježene da poboljšamo ovaj vodič.",
    copySteps: "Kopiraj korake",
    collapseAllSteps: "Sažmi sve korake",
    kurowrappedCardDownloaded: "KuroWrapped kartica preuzeta!",
    memoryCardDownloaded: "Kartica uspomena preuzeta.",
    clips: "Klipovi",
    badges: "Značke",
    tapArrowsToBrowseOtherDates: "Dodirnite strelice da pregledate druge datume",
    allActive: "Sve aktivno",
    archive: "Arhiva",
    personal: "Lično",
    directChat: "Direktno ćaskanje",
    unarchived: "Dearhivirano.",
    notes: "Bilješke",
    note: "Bilješka",
    importantPriority: "Važno i prioritetno",
    readyToPreview: "Spremno za pregled",
    buildDigest: "Sažetak izrade",
    newVideoAlertsFromChannelsYou: "Obavještenja o novim videozapisima s kanala koje pratiš, odgovori na komentare i interakcije pojavljivat će se ovdje u stvarnom vremenu.",
    setPriority: "Postavi prioritet",
    markAsRead: "Označi kao pročitano",
    markChannelPriority: "Označi kanal kao prioritetan",
    unlockPrivateVault: "Otključaj privatni sef",
    offItemsRemainInThisVault: "Isključeno: Stavke ostaju na ovom popisu sefa, ali ostaju vidljive u glavnim feedovima.",
    vaultQuickHideDisabled: "Brzo skrivanje sefa onemogućeno",
    wellbeing: "Dobrobit",
    lockedByAppLockPin: "Zaključano PIN-om za zaključavanje aplikacije",
    playVideo: "Reproduciraj video",
    pauseShort: "Pauziraj Short",
    youGuest: "Ti (gost)",
    noShortsVideos916Yet: "Još nema Shorts videozapisa (9:16)",
    resetFiltersToGetBackTo: "Poništi filtere da se vratiš uživanju u sve KuroTube Shortse.",
    sendFeedback: "Pošalji povratne informacije",
    masterClockFree: "Glavni sat: besplatno",
    content: "Sadržaj",
    premiere: "Premijera",
    appeals: "Žalbe",
    allDueCardsCompleted: "Sve dospjele kartice završene!",
    theSm2AlgorithmHasScheduled: "SM-2 algoritam zakazao je tvoju sljedeću sesiju ponavljanja na osnovu tvog znanja.",
    again: "Ponovo",
    msg_1Day: "1 dan",
    hard: "Teško",
    good: "Dobro",
    easy: "Lako",
    msg_1TokensColors: "1. Tokeni i boje",
    msg_2TypographyKurofont: "2. Tipografija (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako maskota (6 poza)",
    msg_426SvgIconSet: "4. Set od 26 SVG ikona",
    msg_5BaseUiComponents: "5. Osnovne UI komponente",
    darkMode: "Tamni način",
    sensorReady: "Senzor spreman",
    network: "Mreža",
    power: "Napajanje",
    bedtimeModeActiveNow: "Način spavanja je sada aktivan",
    enableBedtimeModeNowTestUi: "Omogući način spavanja sada (testno zatamnjenje UI-ja)",
    kidsProfileAvailable: "Dječiji profil dostupan",
    sendRecoveryLink: "Pošalji link za oporavak",
    saveNewPassword: "Sačuvaj novu lozinku",
    passwordReset: "Resetovanje lozinke",
    localAccountPasswordResetRequestClick: "Zahtjev za resetovanje lozinke lokalnog naloga. Klikni na dugme ispod da resetuješ lozinku.",
    experimentConfigurationSaved: "Konfiguracija eksperimenta sačuvana.",
    videoTitleAndThumbnailRestoredTo: "Naslov i sličica videozapisa vraćeni su na početnu vrijednost prije eksperimenta.",
    newTrackContributionPendingReview: "Novi doprinos numere čeka pregled",
    trackContributionRejected: "Doprinos numere odbijen",
    trackContributionApproved50Exp: "Doprinos numere odobren! (+50 EXP)",
    channelNotFound: "Kanal nije pronađen.",
    privateOrUnlistedPlaylistsAreNot: "Privatne ili nelistane plejliste nisu izložene putem javnih feedova.",
    kurotubePlaylist: "KuroTube plejlista",
    channelNotFoundInLocalKurotube: "Kanal nije pronađen u lokalnom KuroTube direktoriju.",
    alreadySubscribed: "Već si pretplaćen/a.",
    signInToImportOpmlSubscriptions: "Prijavi se da uvezeš OPML pretplate.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulirani privremeni neuspjeh pri upisivanju pretplate.",
    channelIsNoLongerAvailable: "Kanal više nije dostupan.",
    failedToSubscribeToThisChannel: "Neuspjelo pretplaćivanje na ovaj kanal.",
    dailyCheckIn: "dnevna prijava",
    missionRewardClaim: "preuzimanje nagrade za misiju",
    highlightVote: "glas za istaknuti trenutak",
    msg_127001Local2fa: "127.0.0.1 (lokalno + 2FA)",
    verifyYourKurotubeAccount: "Verifikuj svoj KuroTube nalog",
    ifTheEmailIsRegisteredA: "Ako je e-pošta registrovana, link za resetovanje poslan je u tvoj inbox (provjeri /dev/mailbox).",
    resetYourKurotubePassword: "Resetuj svoju KuroTube lozinku",
    passwordResetLinkHasBeenSent: "Link za resetovanje lozinke poslan je na /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Automatski sažetak: visokokvalitetni anime i gejming sadržaj koji predstavlja KuroTube.",
    usernameMustBe330Characters: "Korisničko ime mora imati 3–30 znakova (mala slova, brojevi, _, ., -)",
    invalidEmailFormat: "Nevažeći format e-pošte",
    videoTitleCannotBeEmpty: "Naslov videozapisa ne smije biti prazan",
    videoTitleMax100Characters: "Naslov videozapisa najviše 100 znakova",
    commentCannotBeEmpty: "Komentar ne smije biti prazan",
    commentMax2000Characters: "Komentar najviše 2.000 znakova",
    clipTitleIsRequired_2: "Naslov klipa je obavezan",
    clipDurationMustBeBetween5: "Trajanje klipa mora biti između 5 i 60 sekundi",
    seriesTitleIsRequired: "Naslov serije je obavezan",
    seasonTitleIsRequired: "Naslov sezone je obavezan",
    episodeTitleAndVideoReferenceAre: "Naslov epizode i referenca na video su obavezni",
    invalidWatchlistStatus: "Nevažeći status liste za gledanje",
    seriesRatingMustBeBetween1: "Ocjena serije mora biti između 1 i 10",
    releaseScheduleMustHaveATitle: "Raspored objavljivanja mora imati naslov i važeće UTC ISO vrijeme",
    subtitleAudioContributionDataIsIncomplete: "Podaci o doprinosu titlova/zvuka su nepotpuni",
    contributionRequestMustIncludeVideoType: "Zahtjev za doprinos mora sadržavati video, tip i jezik",
    interactiveEventMustHaveAPrompt: "Interaktivni događaj mora imati upit i 2–4 izbora",
    invalidTimelineReactionEmojiOrTimestamp: "Nevažeći emoji ili vremenska oznaka reakcije na vremenskoj liniji",
    securityAuditLogRequiresUidAction: "Sigurnosni revizijski zapisnik zahtijeva uid, radnju i sažetak.",
    sensitiveDataCannotBeStoredIn: "Osjetljivi podaci ne smiju se pohranjivati u revizijske zapisnike.",
    mfaCredentialsRequireOwnerUid: "MFA vjerodajnice zahtijevaju uid vlasnika.",
    mfaSecretsPinsOrRecoveryCodes: "MFA tajne, PIN-ovi ili kodovi za oporavak ne smiju se pohranjivati u običnom tekstu.",
    invalidSpoilerProgress: "Nevažeći napredak spojlera.",
    xRayCardRequiresVideoidAnd: "X-Ray kartica zahtijeva videoId i naslov.",
    xRayCardTimeRangeMust: "Vremenski raspon X-Ray kartice mora zadovoljavati 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray prijedlog zahtijeva naslov.",
    invalidXRaySuggestionCategory: "Nevažeća kategorija X-Ray prijedloga.",
    invalidXRaySuggestionTimeRange: "Nevažeći vremenski raspon X-Ray prijedloga.",
    vocabularyEntryRequiresAWordAnd: "Unos u rječnik zahtijeva riječ i referencu na video.",
    invalidVocabularyTimestamp: "Nevažeća vremenska oznaka rječnika.",
    sm2StudyCardMustLink: "SM-2 kartica za učenje mora biti povezana s unosom u rječnik.",
    sm2EaseFactorMinimumIs: "Minimum faktora lakoće SM-2 je 1.3.",
    invalidSm2Interval: "Nevažeći SM-2 interval.",
    invalidPrivateVaultStructure: "Nevažeća struktura privatnog sefa.",
    timeCapsuleRequiresVideoAuthorUnlock: "Vremenska kapsula zahtijeva video, autora, vrijeme otključavanja i vremensku zonu.",
    timeCapsuleContentMustBe1: "Sadržaj vremenske kapsule mora imati od 1 do 1500 znakova.",
    invalidTimeCapsuleUnlockTimeFormat: "Nevažeći format vremena otključavanja vremenske kapsule.",
    invalidWatchRoomVoiceParticipantData: "Nevažeći podaci o učesniku glasovnog chata u Watch Roomu.",
    incompleteWebrtcSignal: "Nepotpuni WebRTC signal.",
    aBExperimentRequiresAtLeast: "A/B eksperiment zahtijeva najmanje 2 varijante i referencu na video.",
    maximum3ThumbnailVariantsAnd2: "Maksimalno 3 varijante sličica i 2 varijante naslova po A/B eksperimentu.",
    invalidABExperimentTelemetry: "Nevažeća A/B telemetrija eksperimenta.",
    invalidABEventType: "Nevažeći tip A/B događaja.",
    invalidCommunityHighlightVote: "Nevažeći glas zajednice za istaknuti trenutak.",
    invalidVideoHighlightConfiguration: "Nevažeća konfiguracija istaknutih trenutaka videozapisa.",
    invalidHighlightMode: "Nevažeći način isticanja.",
    invalidPreFlightQaReport: "Nevažeći Pre-Flight QA izvještaj.",
    settingsDocumentRequiresUidAndGroupid: "Dokument postavki zahtijeva uid i groupId.",
    unsupportedSettingsSchemaVersion: "Nepodržana verzija šeme postavki.",
    feedbackCategoryIsRequired: "Kategorija povratnih informacija je obavezna.",
    feedbackMessageMustBeBetween5: "Poruka povratnih informacija mora imati između 5 i 4000 znakova.",
    kurotubeSecurity: "KuroTube sigurnost",
    newDeviceLoginDetected: "Otkrivena prijava s novog uređaja",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA autentifikator omogućen na nalogu.",
    totp2faAuthenticatorDisabled: "TOTP 2FA autentifikator onemogućen.",
    totpChallengeVerifiedSuccessfully: "TOTP izazov uspješno verifikovan.",
    msg_10NewSingleUseRecoveryCodes: "Generisano je 10 novih jednokratnih kodova za oporavak.",
    invalidOrAlreadyUsedRecoveryCode: "Nevažeći ili već korišteni kod za oporavak.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn verifikacija passkeya uspjela.",
    passkeyRemovedFromAccount: "Passkey uklonjen s naloga.",
    appLockDisabled: "Zaključavanje aplikacije onemogućeno.",
    appLockUnlockedWithPin: "Zaključavanje aplikacije otključano PIN-om.",
    appLockPinAttemptFailed: "Neuspjeli pokušaj PIN-a za zaključavanje aplikacije.",
    directMessage: "direktna poruka",
    image: "[Slika]",
    messageDeleted: "Poruka izbrisana",
    dynamicsPost: "dynamics objava",
    postComment: "komentar na objavu",
    casualHangoutForCircleMembers: "Ležerno druženje za članove kruga",
    episodeTheoriesLoreRecommendations: "Teorije o epizodama, lore i preporuke",
    yourCircleMembershipRequestHasBeen: "Tvoj zahtjev za članstvo u krugu je prihvaćen.",
    circleRoomMessage: "poruka u sobi kruga",
    messageDeletedByModerator: "Poruku izbrisao moderator",
    messageRemovedByModerator: "Poruku uklonio moderator",
    kurotubeModeration: "KuroTube moderacija",
    accountWarning: "Upozorenje naloga",
    accountSuspended: "Nalog suspendovan",
    kurotubeAppealsTeam: "KuroTube tim za žalbe",
    appealRejected: "Žalba odbijena",
    timeCapsule: "vremenska kapsula",
    timeCapsuleUnlocked: "Vremenska kapsula otključana",
    videoWasRemovedOrHiddenBy: "Video je uklonjen ili sakriven moderacijom prije nego što je kapsula otključana.",
    videoCommentsWereDisabledByThe: "Komentari na videozapisu su onemogućeni od strane kreatora kada je stiglo vrijeme otključavanja.",
    timelineReactions: "reakcije na vremenskoj liniji",
    directMessage_2: "Direktna poruka",
    videoReaction: "reakcija na video",
    videoComment: "komentar na video",
    commentReaction: "reakcija na komentar",
    videosSavedToWatchLater: "Videozapisi sačuvani za kasnije gledanje.",
    signInToJoinWatchRoom: "Prijavi se da se pridružiš glasovnom chatu Watch Rooma.",
    yourAccountIsRestrictedFromAccessing: "Tvom nalogu je ograničen pristup glasovnom chatu.",
    thisPrivateCircleWatchPartyRoom: "Ovoj privatnoj sobi za zajedničko gledanje kruga mogu pristupiti samo članovi kruga.",
    approvedByOwner: "Odobrio vlasnik.",
    xmlDocumentsWithExternalDoctypeEntity: "XML dokumenti s vanjskim DOCTYPE/ENTITY odbijaju se iz sigurnosnih razloga (XXE zaštita).",
    unsafeXmlurl: "Nesiguran xmlUrl.",
    unsafeHtmlurl: "Nesiguran htmlUrl.",
    unrecognizedFileFormatUseAValid: "Neprepoznat format datoteke. Koristi važeću JSON ili OPML datoteku.",
  },
};