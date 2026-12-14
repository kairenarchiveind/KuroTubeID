import type { en } from './en';

export const is: typeof en = {
  common: {
    appName: 'KuroTúba',
    tagline: 'Nútímalegur streymisvettvangur fyrir myndbönd',
    searchPlaceholder: 'Leita í KuroTúbu',
    upload: 'Hlaða upp',
    notifications: 'Tilkynningar',
    profile: 'Prófíll',
    login: 'Skrá inn',
    logout: 'Skrá út',
    guest: 'Gestur',
    settings: 'Stillingar',
    language: 'Tungumál',
    theme: 'Þema',
    dark: 'Dökkt',
    light: 'Ljóst',
    close: 'Loka',
    cancel: 'Hætta við',
    confirm: 'Staðfesta',
    retry: 'Reyna aftur',
    loading: 'Hleður...',
    empty: 'Ekkert efni ennþá',
    errorTitle: 'Eitthvað fór úrskeiðis',
    errorDesc: 'Fyrirgefðu, kerfi villa occurred. Vinsamlegast reyna aftur síðar.',
    backToHome: 'Til baka heim',
    pageNotFound: 'Síða fannst ekki',
    pageNotFoundDesc: 'Kuro searched entire haf depths en gæti ekki find þetta síða:(',
    viewAll: 'Skoða allt',
  },
  nav: {
    home: 'Heim',
    shorts: 'Stuttmyndbönd',
    subscriptions: 'Fylgja',
    profile: 'Þú',
    history: 'Ferill',
    playlists: 'Spilunarlistar',
    watchLater: 'Horfa á síðar',
    likedVideos: 'Myndbönd sem þér líkaði við',
    wallet: 'Vasabi fyrir sýndarmynt',
    rewards: 'Kuro-verðlaun',
    shop: 'KuroBúð',
    kurotubestudio: 'KuroTúba Stúdíó',
    helpCenter: 'Hjálparmiðstöð',
    styleGuide: 'Stíll Leiðbeiningar (Dev)',
  },
  kuroCoin: {
    title: 'KuroTúba Virtual Mynt',
    totalCoins: 'Virtual Mynt Staða',
    coinRate: 'Virtual Aðeins • Nei Real-Peningar Value',
    withdrawal: 'KuroBúð',
    withdrawableBalance: 'Lifetime Unnið sér inn',
    balanceUnderReview: 'Lifetime Eytt',
    monthlyDetails: 'Monthly Mynt & EXP Ledger',
    income: 'Unnið sér inn',
    expenditure: 'Eytt',
    viewAllMonths: 'Skoða Allt Mánuðir',
    noRecords: 'Nei mynt eða EXP activity tekið upp fyrir þetta period ennþá.',
    buyCoins: 'Daily Check-Í & Missions',
    topUp: 'Vinna sér inn Mynt',
    exchangeRateNote: 'KuroMynts eru 100% virtual. Vinna sér inn þau via horfa tími, athugasemdir, daily check-ins, missions, og höfundur engagement — nei real-peningar greiðslur eða cashouts.',
    withdrawalNotice: 'Eyða Virtual Mynt í Kuro Búð á forsíðamynd frames, danmaku styles, sticker packs, og Kuro maskot outfits.',
  },
  header: {
    searchAria: 'Leitarstika',
    uploadTooltip: 'Hlaða upp nýju myndbandi',
    notificationsTooltip: 'Activity tilkynningar',
    mascotTooltip: 'Halló! Ég am Kuro, Official KuroTúba maskot!',
    mascotAnimationToggle: 'Maskot Hreyfimynd',
    voiceListening: 'Hlustar...',
    voiceListeningPlaceholder: 'Listening... tala núna',
    voiceSearchStart: 'Hefja raddleit',
    voiceSearchStop: 'Stöðva raddleit',
    voiceSearchNoMatch: 'Gat ekki greint tal. Reyndu aftur.',
    voiceSearchPermissionDenied: 'Örhljóðnemaleyfi þarf fyrir raddleit.',
    voiceSearchUnavailable: 'Raddleit er ekki í boði á þessu tæki.',
  },
  home: {
    heroTitle: 'Velkomin á KuroTúbu!',
    heroSubtitle: 'Ókeypis Myndband Hlaða upp Platform, Horfa original myndbönd í stunning gæði up til 240 FPS með modern visual þema.',
    exploreBtn: 'Kanna efni',
    featuredTitle: 'Featured Myndbönd',
    latestUploads: 'Nýjasta Upphleðslur',
    categoryAll: 'Allt',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Leikir & Walkthrough',
    categoryMusic: 'Forsíða & Remix',
    categoryTutorial: 'Hreyfimynd Kennsluefni',
    categoryVlog: 'Otaku Vlog',
  },
  stages: {
    stage1: 'Stage 1: Foundation & Hönnun Kerfi (Virkt)',
    stage2: 'Stage 2: Myndband Spilari & Horfa Síða',
    stage3: 'Stage 3: Íþróað Leita & Filtering',
    stage4: 'Stage 4: Vertical 60FPS KuroStutt',
    stage5: 'Stage 5: Saga, Spilunarlistar & Collections',
    stage6: 'Stage 6: Fylgja & Rásir',
    stage7: 'Stage 7: Authentication & Notandi Reikningar',
    stage8: 'Stage 8: Höfundur Studio & Myndband Management',
    stage9: 'Stage 9: Myndband Hlaða upp & Processing Pipeline',
    stage10: 'Stage 10: Athugasemdir, Danmaku & Interactions',
    stage11: 'Stage 11: Automated AI Klár Textar',
    stage12: 'Stage 12: Höfundur Mynt & Tipping',
    stage13: 'Stage 13: Án nettengingar Skyndiminni & Samstilla Mode',
  },
  styleguide: {
    title: 'KuroTúba Hönnun Kerfi & Token Showcase',
    subtitle: 'Comprehensive showcase af hönnun tokens, typography, sérsniðið SVG tákn set, og base UI components.',
    colorsSection: '1. Litur Palette & Þema Tokens',
    typographySection: '2. Typography & KuroFont',
    mascotSection: '3. Kuro Maskot (Chibi Blue Octopus) 6 Expressions',
    iconsSection: '4. Sérsniðið SVG Tákn Set (26 Tákn með Micro-animations)',
    componentsSection: '5. Reusable Base UI Components',
  },
};

export const isNative = {
  appName: "KuroTúba",
  mascotLogoDesc: "KuroTúba Merki",
  errorLoadTitle: "Mistókst til Load Síða",
  errorLoadFallback: "KuroTúba encountered villa hleður interface. Smella hnappur below til reyna aftur.",
  actionRetry: "Endurhlaða",
  bootFailedTitle: "Mistókst til Byrja KuroTúba",
  bootReload: "Endurhlaða",
  shareTitle: "Deila",
  voicePermissionDenied: "Örhljóðnemaleyfi hafnað",
  voiceNoMatch: "Engin talsamsvörun",
  voiceTimeout: "Tími rann út fyrir tal",
  voiceAudioError: "Villa við hljóðupptöku",
  voiceNetworkError: "Netvilla",
  voiceUnknownError: "Talvilla {error}",
  voiceRecognizerUnavailable: "Talgreining ekki tiltæk",
  voiceStartFailed: "Mistókst að ræsa talgreini",
  chooserAll: "Velja skrá (myndband, mynd, hljóð, skjal)",
  chooserVideoOrImage: "Velja myndband eða mynd",
  chooserVideo: "Velja myndband",
  chooserAudio: "Velja hljóðskrá",
  chooserSubtitle: "Velja textaskrá",
  chooserImage: "Velja mynd / GIF",
  chooserFile: "Velja skrá",
  assetMissingError: "Bundled index.html ekki fannst í assets.",
  appLoadErrorPrefix: "Mistókst til load forrit: {detail}",
  appUnresponsiveError: "Forrit efni er ekki responding.",
  rendererStoppedError: "WebView renderer stöðvað unexpectedly.",
} as const;


export interface IsHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface IsHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: IsHelpStepSeed[];
}

export const isVideos = {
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

export const isLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTúba Skilmálar af Service",
    "subtitle": "Governing reglur fyrir using KuroTúba streymi platform, virtual verðlaun, og höfundur tools.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "Af accessing eða using KuroTúba, þú agree til comply með þessi Skilmálar af Service og allt applicable heimabyggð lög.",
          "Þú verður vera hjá least 13 ár gamalt (eða minimum digital samþykki age í þinn jurisdiction) eða nota supervised Krakkar Prófíll managed af foreldri eða guardian."
        ]
      },
      "user-content": {
        "heading": "2. Höfundur Efni & Intellectual Property",
        "paragraphs": [
          "Höfundar retain ownership af original anime animations, covers, vlogs, textar, og athugasemdir þeir hlaða upp til KuroTúba.",
          "Þú grant KuroTúba non-exclusive license til host, transcode, texti, watermark (þegar virkt af þú), og distribute þinn published myndbönd across feeds og embeds.",
          "Gera ekki hlaða upp óheimilað copyrighted þættir, spilliforrit, eða misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroMynts & Verðlaun",
        "paragraphs": [
          "KuroMynts og Horfa-Tími EXP eru 100% virtual stig unnið sér inn through samfélag participation og horfa activity. Þeir carry zero real-peningar monetary value og cannot vera keypt, sold, transferred externally, eða redeemed fyrir reiðufé."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Áreitni & Moderation",
        "paragraphs": [
          "Reikningar violating okkar Samfélag Leiðbeiningar eða bypassing recipient Anti-Áreitni preferences maí face efni removal, athugasemd restriction, temporary suspension, eða permanent ban, subject til okkar í-forrit Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Löglegt & Stuðningur Hafa samband",
        "paragraphs": [
          "Fyrir fyrirspurnir um skilmála eða tilkynningar, hafðu samband við support@kurotube.app eða sendu tilkynningu í forritinu í gegnum Stillingar -> Hjálp og stefna -> Senda endurgjöf."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTúba Persónuvernd Stefna",
    "subtitle": "Transparent disclosure af hvernig KuroTúba handles reikningur profiles, preferences, heimabyggð geymsla, og öryggi gögn.",
    "sections": {
      "data-collected": {
        "heading": "1. Information Þú Provide & Heimabyggð-Fyrsta Geymsla",
        "paragraphs": [
          "KuroTúba stores þinn reikningur prófíll (gælunafn, forsíðamynd, kyn, dagsetning af birth, lýsing, UID), stillingar across allt 12 core flokkar og Íþróað flipar, horfa saga, spilunarlistar, og án nettengingar niðurhal locally á þinn tæki using IndexedDB og localStorage.",
          "Tæki-bound stillingar (SD spjald selection og heimabyggð skyndiminni cleanup timestamps) remain strictly á þetta tæki og aldrei overwrite annað tæki."
        ]
      },
      "privacy-controls": {
        "heading": "2. Þinn Persónuvernd & Öryggi Controls",
        "paragraphs": [
          "Þú control visibility af áskriftir, líkaði við myndbönd, og spilunarlistar, Incognito browsing mode, Saga Auto-Eyða windows (7/30/90 dagar), Einka Vault PIN locking, DM klár síur, leitarorð blocklists, og Anti-Áreitni restrictions.",
          "Reikningur Öryggi Tilkynningar remain virkt af sjálfgefið og getur ennþá alert þú meðan á Gera Ekki Disturb því óheimilað activity er aldrei falið."
        ]
      },
      "export-deletion": {
        "heading": "3. Gögn Flytja út, Retention & Deletion",
        "paragraphs": [
          "Þú maí flytja út klára JSON afrit eða OPML áskriftir skrá anytime í Stillingar -> Íþróað -> Gögn og geymsla, eða skýrt forrit skyndiminni space without affecting án nettengingar myndbönd.",
          "Spurningum um persónuvernd og gagnavernd má senda á privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTúba Samfélag Leiðbeiningar",
    "subtitle": "Keeping KuroTúba welcoming, spoiler-öruggt, og respectful fyrir anime aðdáendur og höfundar.",
    "sections": {
      "respect": {
        "heading": "1. Vera Respectful & Zero Áreitni",
        "paragraphs": [
          "Nei hata speech, doxxing, targeted áreitni, eða unwanted opinbert DMs. Höfundar getur restrict athugasemdir, skoðanir, og einka skilaboð til Followed reikningar eða loka á abusive notendur."
        ]
      },
      "spoilers": {
        "heading": "2. Merki Anime & Manga Spoilers",
        "paragraphs": [
          "Alltaf rofi Spoiler merki á athugasemdir, danmaku, eða samfélag færslur containing nýlegur þáttur plot twists því Spoiler Guard getur protect fellow aðdáendur."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "Tilkynntu brot beint úr hvaða myndbandi, athugasemd eða spjalli sem er, eða hafðu samband við safety@kurotube.app. Hægt er að áfrýja viðvörunum vegna framfylgdar og fjarlægingum á einfaldan hátt inni í Creator Studio."
        ]
      }
    }
  }
};

export const isZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime þáttaröð, AMVs, sakuga breakdowns, og nýjasta þáttur umsagnir.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Þáttaröð",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Recommendations"
      }
    },
    "animation": {
      "name": "Hreyfimynd",
      "description": "Original 2D/3D hreyfimynd, CGI, character rigging, og independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Hreyfimynd",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Motion Graphics",
        "indie-short": "Indie Stuttmyndbönd"
      }
    },
    "music": {
      "name": "Tónlist",
      "description": "J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, og original arrangements.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Forsíða & Acoustic",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Dans",
      "description": "Idol dans covers, traditional Nusantara dances, og modern gata freestyle.",
      "tagline": "Choreography & Stage",
      "subCategories": {
        "dance-cover": "Dans Forsíða",
        "traditional-dance": "Traditional Dans",
        "freestyle": "Freestyle & Gata"
      }
    },
    "games": {
      "name": "Leikir",
      "description": "Exciting gameplay, yfirmaður fight leiðbeiningar, lore djúpt-dives, og esports highlights.",
      "tagline": "Esports, Lore & Spila",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "game-reviews": "Umsagnir",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Vinsæll vísindi, astronomy, cultural saga, Japanese tungumál, og logic.",
      "tagline": "Vísindi, Saga & Lang",
      "subCategories": {
        "science-space": "Vísindi & Space",
        "history-culture": "Saga & Culture",
        "language": "Tungumál Learning"
      }
    },
    "technology": {
      "name": "Tækni",
      "description": "Web & Andróið coding, creative tutorials, gadget umsagnir, og practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Umsagnir",
        "uiux-creative": "Hönnun & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Daily vlogs, aesthetic desk setups, productivity routines, og ferðast.",
      "tagline": "Vlog, Setup & Ferðast",
      "subCategories": {
        "daily-vlog": "Daily Vlog",
        "productivity": "Productivity",
        "travel": "Ferðast"
      }
    },
    "food": {
      "name": "Matur",
      "description": "Homemade ramen recipes, gata matur, Japanese desserts, og matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Heim Recipes",
        "japanese-asian-food": "Japanese & Asian Matur",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Dýr",
      "description": "Sætt köttur moments, haf & octopus aquariums, og wildlife menntun.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Life",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Íþróttir",
      "description": "Fitness workouts, badminton, morgunn runs, og match analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Fótbolti"
      }
    },
    "film": {
      "name": "Film",
      "description": "Indie stutt films, cinematography breakdowns, og cinema litur grading.",
      "tagline": "Cinema, Studio & Indie",
      "subCategories": {
        "short-film": "Stutt Film",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Allt",
    "anime": "Anime",
    "animation": "Hreyfimynd",
    "music": "Tónlist",
    "games": "Leikir",
    "knowledge": "Vísindi",
    "technology": "Tækni",
    "food": "Matur",
    "film": "Film",
    "new_creators": "Nýtt Höfundar"
  }
};

export const isSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Reikningur Prófíll",
    "time-management": "Tími Management",
    "notification": "Tilkynning",
    "message-settings": "Skilaboð Stillingar",
    "other-settings": "Annað Stillingar",
    "quality": "Gæði",
    "playback": "Spilun",
    "data-saving": "Gögn Vistar",
    "downloads": "Niðurhal",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Hjálpa og Stefna"
  },
  "checklist": {
    "S01-01": {
      "label": "Forsíðamynd",
      "description": "Hlaða upp, square-crop, eða fjarlægja prófíll mynd (max 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Gælunafn",
      "description": "2–24 characters, profanity-filtered, 7-dagur cooldown between changes."
    },
    "S01-03": {
      "label": "Kyn",
      "description": "Velja Karl, Kona, Non-binary, eða Kýs ekki til segja."
    },
    "S01-04": {
      "label": "Dagsetning af Birth",
      "description": "Accessible dagsetning picker; nei future dates; asks confirmation á breyta."
    },
    "S01-05": {
      "label": "Persónulegt Signature",
      "description": "Multiline lýsing up til 120 characters með búa counter."
    },
    "S01-06": {
      "label": "UID (Unique Identification)",
      "description": "Lesa-aðeins reikningur identifier með einn-smella afrita hnappur."
    },
    "S01-07": {
      "label": "QR Code Prófíll",
      "description": "Án nettengingar-capable prófíll QR code með vista, deila, og afrita tengill."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Daily, weekly, og monthly horfa-tími chart með per-flokkur split og accessible gögn tafla."
    },
    "S02-02": {
      "label": "Remind mig þegar it's bedtime",
      "description": "Mjúkt wind-down prompt meðan á þinn sofa window með 10-min snooze og dismiss."
    },
    "S02-03": {
      "label": "Remind mig til taka break",
      "description": "Pauses virkt spilun hjá valið interval (15–90 min) með Halda áfram eða Dismiss."
    },
    "S02-04": {
      "label": "Stuttmyndbönd Straumur Limit",
      "description": "Shows Tako stöðva spjald þegar daily Stuttmyndbönd horfa tími reaches limit."
    },
    "S03-01": {
      "label": "Master Skipta",
      "description": "Opens tæki OS eða vafri tilkynning leyfi stillingar."
    },
    "S03-02": {
      "label": "Gera Ekki Disturb",
      "description": "Silences non-critical tilkynningar á meðan keeping Reikningur Öryggi alerts virkt."
    },
    "S03-03": {
      "label": "Interaction Tilkynning [líkar við, athugasemd, @]",
      "description": "Móttaka tilkynningar þegar notendur líkar við, athugasemd, eða @mention þinn efni."
    },
    "S03-04": {
      "label": "Scheduled Digest",
      "description": "Bundle uppfærslur into scheduled tilkynning digest."
    },
    "S03-05": {
      "label": "Áskriftir",
      "description": "Notify þegar áskrifandi höfundar hlaða upp nýtt myndbönd eða premieres."
    },
    "S03-06": {
      "label": "Anime/Drama Uppfærsla Reminders",
      "description": "Notify þegar tracked anime eða drama releases drop."
    },
    "S03-07": {
      "label": "Þáttaröð Uppfærsla Reminders",
      "description": "Notify á nýtt þættir eða seasons fyrir followed þáttaröð."
    },
    "S03-08": {
      "label": "Leita Efni Uppfærsla Reminders",
      "description": "Alerts fyrir vistað leita topics og nýtt matching upphleðslur."
    },
    "S03-09": {
      "label": "Annað Áskrift/Scheduled Reminders",
      "description": "Additional reminders frá followed rásir og premieres."
    },
    "S03-10": {
      "label": "Recommended Myndbönd",
      "description": "Curated myndband recommendations matching þinn interests."
    },
    "S03-11": {
      "label": "Recommended Ways til Búa til",
      "description": "Höfundur inspiration, vinsælt templates, og remix challenges."
    },
    "S03-12": {
      "label": "Activity á Minn Rás",
      "description": "Áskrifandi milestones, samfélag engagement, og rás mentions."
    },
    "S03-13": {
      "label": "Activity á Minn Athugasemdir",
      "description": "Svör, höfundur hearts, og líkar við á athugasemdir þú posted."
    },
    "S03-14": {
      "label": "Promotional Efni og Tilboð",
      "description": "Opt-í aðeins tilkynningar fyrir seasonal viðburðir og featured campaigns."
    },
    "S03-15": {
      "label": "Mentions",
      "description": "Notify þegar annar höfundur eða notandi @mentions þinn handle."
    },
    "S03-16": {
      "label": "Product Uppfærslur",
      "description": "Feature releases, improvements, og platform tilkynningar."
    },
    "S03-17": {
      "label": "Horfa á TV",
      "description": "Tilkynningar þegar casting eða pairing með Klár TV tæki."
    },
    "S03-18": {
      "label": "Slökkva Sounds & Vibrations",
      "description": "Sýna silent tilkynningar án tilkynning chimes eða haptic vibration."
    },
    "S03-19": {
      "label": "Núna Spilar",
      "description": "Sýna persistent media control tilkynning meðan á bakgrunnur spilun."
    },
    "S03-20": {
      "label": "Others Reusing Minn Efni",
      "description": "Notify þegar áhorfendur búa til brot, reactions, eða duets frá þinn myndbönd."
    },
    "S03-21": {
      "label": "Hlaða upp Service Tilkynningar",
      "description": "Alerts fyrir hlaða upp completion, encoding readiness, og preflight QA niðurstöður."
    },
    "S03-22": {
      "label": "Value-Bætt við Service Tilkynningar",
      "description": "Höfundur badges, seasonal mission verðlaun, og virtual mynt uppfærslur."
    },
    "S03-23": {
      "label": "Reikningur Öryggi Tilkynning",
      "description": "Critical alerts fyrir nýtt tæki logins, lykilorð/PIN changes, og MFA."
    },
    "S03-24": {
      "label": "Í-Forrit Efst Borði Reminder",
      "description": "Display non-blocking efst tilkynning banners á meðan browsing inside KuroTúba."
    },
    "S04-01": {
      "label": "Tilkynning",
      "description": "Virkja eða þagga incoming direct skilaboð og spjall herbergi tilkynningar."
    },
    "S04-02": {
      "label": "Direct Skilaboð Klár Sía",
      "description": "Automatically sía ruslpóstur, suspicious tenglar, og unknown sender bursts."
    },
    "S04-03": {
      "label": "Manage Sjálfgefið Skilaboð Blocklist Leitarorð",
      "description": "Bæta við, rofi, fjarlægja, eða endurstilla leitarorð það automatically fela matching skilaboð."
    },
    "S04-04": {
      "label": "Svör & @",
      "description": "Velja hver getur notify eða reach þú via svör og @mentions."
    },
    "S04-05": {
      "label": "Líkar við",
      "description": "Velja whose líkar við trigger tilkynningar á þinn myndbönd og athugasemdir."
    },
    "S04-06": {
      "label": "Nýtt Fylgjendur",
      "description": "Nýlegur Tilkynning, Aldrei, eða Remind Mig samantekt fyrir nýtt fylgjendur."
    },
    "S04-07": {
      "label": "Fella saman Mentioned Notandi Skilaboð",
      "description": "Fella saman multi-mention þráður skilaboð into compact expandable previews."
    },
    "S04-08": {
      "label": "Blocklist Management",
      "description": "Skoða og afloka lokað á notendur; samstillt directly með Persónuvernd lokað á notendur."
    },
    "S04-09": {
      "label": "Anti-Áreitni Tilkynning",
      "description": "Separately restrict hver getur færsla athugasemdir, skoðanir, eða senda einka skilaboð."
    },
    "S05-01": {
      "label": "Skýrt Geymsla Space",
      "description": "Reclaim cached thumbnails og temp gögn án deleting niðurhal eða reikningur."
    },
    "S05-02": {
      "label": "Mynd Watermark Stillingar",
      "description": "Velja Óvirkt, Miðja af Mynd, eða Hægri Neðst fyrir exported/deilt myndir."
    },
    "S05-03": {
      "label": "Sjálfvirkt-Prepare Installation Packages á Wi-Fi",
      "description": "Pre-stage forrit shell uppfærslur aðeins þegar tengt til unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Sjálfvirkt-Hoppa",
      "description": "Tilboð opinbert borði prompt þegar þú líma/focus með KuroTúba tengill."
    },
    "S05-05": {
      "label": "Screenshot Fljótt Sharing",
      "description": "Fljótt deila hnappur eftir spilari frame capture (respects Vault/Incognito reglur)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Sjálfvirkt-gera hlé spilun eftir Óvirkt, 15, 30, 60, 120 min, eða Sérsniðið duration."
    },
    "S06-01": {
      "label": "Myndband Gæði á Farsími Networks",
      "description": "Sjálfvirkt (Recommended), Hærra Picture Gæði, eða Gögn Saver á cellular gögn."
    },
    "S06-02": {
      "label": "Myndband Gæði á Wi-Fi",
      "description": "Submenu útvarp: Sjálfvirkt (Recommended), Hærra Picture Gæði, eða Gögn Saver."
    },
    "S06-03": {
      "label": "Hljóð Gæði",
      "description": "Velja Hærra Hljóð Gæði eða Eðlilegt hljóð streymi preference."
    },
    "S07-01": {
      "label": "Sjálfvirk spilun Næsta Myndband",
      "description": "Automatically advance til næsta myndband eða þáttur þegar spilun finishes."
    },
    "S07-02": {
      "label": "Double-Smella til Seek",
      "description": "Seek interval frá 5 til 60 sekúndur (step 5s), used fyrir double-smella og arrow keys."
    },
    "S07-03": {
      "label": "Zoom til Fit Skjár",
      "description": "Sjálfgefið myndband aspect mode fills viewport án black letterbox bars."
    },
    "S07-04": {
      "label": "Picture-í-Picture",
      "description": "Allow floating Picture-í-Picture spilun þar sem supported af þinn vafri/tæki."
    },
    "S08-01": {
      "label": "Gögn Vistar Mode",
      "description": "Master skipta applying gögn-conscious caps across streymi og niðurhal."
    },
    "S08-02": {
      "label": "Reduce Klár Sækja Gæði",
      "description": "Cap recommended bakgrunnur klár niðurhal til 360p."
    },
    "S08-03": {
      "label": "Reduce Sækja Gæði",
      "description": "Automatically cap án nettengingar niðurhal til 480p eða lægri."
    },
    "S08-04": {
      "label": "Aðeins Sækja yfir Wi-Fi eða Unrestricted Gögn",
      "description": "Gera hlé niðurhal á metered cellular networks unless explicitly overridden."
    },
    "S08-05": {
      "label": "Hlaða upp yfir Wi-Fi Aðeins",
      "description": "Queue höfundur myndband upphleðslur á cellular networks þar til Wi-Fi er í boði."
    },
    "S08-06": {
      "label": "Þaggað Spilun ef Feeds yfir Wi-Fi Aðeins",
      "description": "Slökkva farsími-gögn animated hover/inline previews; load á Wi-Fi aðeins."
    },
    "S08-07": {
      "label": "Velja Gæði fyrir Hver Myndband",
      "description": "Prompt gæði choice á cellular spilun instead af using sjálfgefið sjálfvirkt."
    },
    "S08-08": {
      "label": "Farsími Gögn Usage Reminder",
      "description": "Notify þegar hátt-bitrate streymi uses significant cellular gögn."
    },
    "S08-09": {
      "label": "Reduce Myndband Gæði",
      "description": "Cap spilun bitrate/upplausn dynamically til conserve bandwidth."
    },
    "S09-01": {
      "label": "Sækja Gæði",
      "description": "Sjálfgefið án nettengingar upplausn: 144p, 240p, 360p, 480p, 720p, 1080p, eða 1440p."
    },
    "S09-02": {
      "label": "Sækja yfir Wi-Fi Aðeins",
      "description": "Require Wi-Fi tenging áður en starting nýtt myndband niðurhal."
    },
    "S09-03": {
      "label": "Recommended Niðurhal",
      "description": "Allow KuroTúba til suggest eða queue klár án nettengingar picks á Wi-Fi."
    },
    "S09-04": {
      "label": "Nota SD Spjald",
      "description": "Vista án nettengingar myndbönd til removable SD geymsla þegar í boði á Andróið."
    },
    "S09-05": {
      "label": "Eyða Allt Niðurhal",
      "description": "Fjarlægja allt án nettengingar myndbönd með confirmation prompt showing count og freed stærð."
    },
    "S09-06": {
      "label": "Í boði Geymsla",
      "description": "Visual bar af Internal Geymsla (og SD Spjald ef gjöf) using real geymsla quota."
    },
    "S10-01": {
      "label": "Hold fyrir Umsögn",
      "description": "Automatically hold flagged eða potentially óviðeigandi búa spjall skilaboð."
    },
    "S10-02": {
      "label": "Efst Aðdáendur (Leaderboard)",
      "description": "Display Efst Aðdáendur leaderboard meðan á búa streams og rás premieres."
    },
    "S10-03": {
      "label": "Horfa Tími XP",
      "description": "Vinna sér inn og award búa horfa-tími EXP toward seasonal badges."
    },
    "S10-04": {
      "label": "Superchat & Sticker Celebrations",
      "description": "Sýna celebratory animations fyrir virtual superchat stickers í búa spjall."
    },
    "S11-01": {
      "label": "Accessibility Spilari",
      "description": "Keep spilari controls sýnilegt lengri með skýrt focusable sleppa/texti controls."
    },
    "S12-01": {
      "label": "Hjálpa",
      "description": "Opið Hjálpa Miðja FAQ með instant leita og topic leiðbeiningar."
    },
    "S12-02": {
      "label": "KuroTúba Persónuvernd Stefna",
      "description": "Lesa hvernig KuroTúba protects þinn reikningur, heimabyggð gögn, og persónuvernd controls.",
      "submenuGroupLabel": "Information Miðja"
    },
    "S12-03": {
      "label": "KuroTúba Skilmálar af Service",
      "description": "Umsögn usage reglur, höfundur ownership, og virtual mynt leiðbeiningar.",
      "submenuGroupLabel": "Information Miðja"
    },
    "S12-04": {
      "label": "Senda Endurgjöf",
      "description": "Senda bug tilkynningar eða tillögur directly til database fyrir Admin umsögn.",
      "submenuGroupLabel": "Information Miðja"
    },
    "S12-05": {
      "label": "Um KuroTúba",
      "description": "Forrit version, build hash, opið-source licenses, PWA install, og Samfélag Leiðbeiningar.",
      "submenuGroupLabel": "Information Miðja"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Reikningur",
      "description": "Sub-profiles, tengt identity, og deletion staða"
    },
    "adv-appearance": {
      "title": "Appearance",
      "description": "Dökkt, Ljóst, AMOLED, Hátt Contrast, Þema Studio & motion"
    },
    "adv-language-region": {
      "title": "Tungumál",
      "description": "Forrit tungumál og AI færsla þýðing"
    },
    "adv-player": {
      "title": "Spilari",
      "description": "Hraði, lykkja, remappable keyboard shortcuts, og gestures"
    },
    "adv-audio": {
      "title": "Hljóð",
      "description": "SFX, equalizer presets, hljóðstyrkur normalization, og hljóð tracks"
    },
    "adv-subtitles": {
      "title": "Textar",
      "description": "Texti sizing, bakgrunnur opacity, bilingual, SDH, AD & Sign Tungumál"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacity, hraði, og Spoiler Guard tengill"
    },
    "adv-background-playback": {
      "title": "Bakgrunnur spilun",
      "description": "Hljóð-aðeins mode og bakgrunnur spila controls"
    },
    "adv-data-storage": {
      "title": "Gögn og geymsla",
      "description": "Saga sjálfvirkt-eyða, skyndiminni clearing, performance tier, flytja út/flytja inn"
    },
    "adv-notifications": {
      "title": "Tilkynningar",
      "description": "Hljótt klukkustundir, tímabelti, frequency caps, og Klár Digest"
    },
    "adv-privacy": {
      "title": "Persónuvernd",
      "description": "Incognito, Einka Vault, áskriftir, líkar við, og blocklist"
    },
    "adv-security": {
      "title": "Öryggi",
      "description": "Lykilorð, 2FA/TOTP, Passkeys, Forrit Lock PIN, virkt sessions & audit log"
    },
    "adv-parental-controls": {
      "title": "Parental controls",
      "description": "Krakkar Mode, weekly krakkar tilkynna, og Stuttmyndbönd/tími PIN lock"
    },
    "adv-about": {
      "title": "Um",
      "description": "Skilmálar, Persónuvernd Stefna, Samfélag Leiðbeiningar, Endurgjöf, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Gælunafn verður vera 2 til 24 characters",
    "nicknameProhibited": "Gælunafn contains reserved eða prohibited word",
    "payloadObject": "Stillingar payload verður vera object",
    "invalidGender": "Invalid kyn selection",
    "futureDob": "Dagsetning af birth cannot vera í future",
    "signatureMax": "Persónulegt signature max length er 120 characters",
    "invalidCertification": "Invalid certification staða",
    "breakIntervalRange": "Break interval verður vera between 5 og 240 mínútur",
    "shortsLimitRange": "Stuttmyndbönd limit verður vera between 5 og 360 mínútur",
    "invalidRepliesAudience": "Invalid Svör & @ áhorfendur option",
    "invalidLikesAudience": "Invalid Líkar við áhorfendur option",
    "invalidFollowersOption": "Invalid Nýtt Fylgjendur option",
    "invalidFieldAudience": "Invalid {field} áhorfendur value",
    "invalidBlocklistArray": "Invalid blocklist leitarorð array",
    "invalidWatermark": "Invalid watermark placement",
    "invalidDefaultImageQuality": "Invalid sjálfgefið mynd gæði",
    "invalidTimerOption": "Invalid timer option",
    "customTimerRange": "Sérsniðið timer mínútur verður vera between 1 og 600",
    "invalidSleepReminder": "Invalid sofa reminder option",
    "invalidMobileQuality": "Invalid farsími net gæði",
    "invalidWifiQuality": "Invalid Wi-Fi gæði",
    "invalidAudioQuality": "Invalid hljóð gæði",
    "doubleTapRange": "Double-smella seek verður vera 5 til 60 sekúndur (step 5)",
    "invalidSingleColAutoplay": "Invalid single-dálkur sjálfvirk spilun option",
    "invalidHomepageAutoplay": "Invalid homepage sjálfvirk spilun option",
    "invalidPipSize": "Invalid PiP stærð option",
    "invalidAudioDynamic": "Invalid hljóð dynamic mode",
    "invalidColorFilter": "Invalid litur sía mode",
    "invalidDownloadRes": "Invalid sækja upplausn",
    "invalidHideControlsDelay": "Invalid fela spilari controls delay",
    "invalidThemeMode": "Invalid þema mode",
    "invalidMotionMode": "Invalid motion mode",
    "invalidLanguage": "Invalid tungumál selection",
    "invalidAiTranslation": "Invalid AI þýðing stilling",
    "fontScaleRange": "Letur scale verður vera between 85% og 200%",
    "unknownGroup": "Unknown stillingar hópur: {groupId}"
  }
};

export const isHelpTopics: Record<string, IsHelpTopicSeed> = {
  "art-account-1": {
    "title": "Hvernig til Register Nýtt Reikningur og Authenticate á KuroTúba",
    "summary": "KuroTúba tilboð flexible onboarding fyrir nýtt áhorfendur. Þú getur register official reikningur using staðfest Gúggl sign-í integration eða browse efni immediately via Guest Mode án registering up front.",
    "prerequisites": "virkt internet tenging og virkt Gúggl reikningur ef þú vilja til samstilla gögn across tæki.",
    "notes": "Fyrir Guest Mode notendur, allt gögn er stored locally á þinn tæki. Þú getur tengill official Gúggl reikningur anytime í Reikningur Stillingar án losing heimabyggð horfa saga.",
    "steps": [
      {
        "title": "Opið Notandi Navigation Valmynd",
        "description": "Á KuroTúba heim síða, smella Notandi Prófíll tákn í efst-hægri corner eða swipe frá vinstri edge til opið navigation drawer.",
        "keywords": [
          "Notandi Prófíll",
          "Drawer Valmynd",
          "KuroTúba"
        ]
      },
      {
        "title": "Velja Þinn Authentication Method",
        "description": "Smella Sign í með Gúggl fyrir automatic samstilla via Gúggl Credential Stjórnandi, eða smella Browse sem Guest ef þú vilja til byrja watching myndbönd immediately án credentials.",
        "keywords": [
          "Sign í með Gúggl",
          "Credential Stjórnandi",
          "Guest Mode"
        ]
      },
      {
        "title": "Staðfesta Samþykki og Reikningur Authorization",
        "description": "Fylgja Einn-Smella Sign Í authorization prompt. Einu sinni verification completes, þinn prófíll becomes virkt með aðgangur til saga og spilunarlistar.",
        "keywords": [
          "Einn-Smella Sign Í",
          "Reikningur Authorization",
          "Notandi Prófíll"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Leiðbeiningar til Updating Display Nafn, Notandi Handle, og Rás Forsíðamynd Mynd",
    "summary": "Hver höfundur og anime aðdáandi á KuroTúba getur customize þeirra rás identity til build distinct og recognizable presence í samfélag.",
    "prerequisites": "Signed-í notandi reikningur með 1:1 JPG, PNG, eða WebP mynd fyrir forsíðamynd.",
    "notes": "Rás handle changes eru limited til tvisvar hver 14 dagar til keep þinn rás tenglar consistent.",
    "steps": [
      {
        "title": "Opið Þinn Rás Síða",
        "description": "Smella Prófíll flipi í neðst navigation bar, þá velja Þinn Rás.",
        "keywords": [
          "Prófíll",
          "Þinn Rás",
          "Identity"
        ]
      },
      {
        "title": "Opið Identity Editing Form",
        "description": "Smella Breyta Prófíll below þinn rás nafn spjald til opið prófíll editor.",
        "keywords": [
          "Breyta Prófíll",
          "Form"
        ]
      },
      {
        "title": "Uppfærsla Nánar og Hlaða upp Nýtt Forsíðamynd",
        "description": "Slá inn nýtt Display Nafn og unique Rás Handle (@notandanafn format). Smella myndavél tákn á þinn prófíll picture til velja nýtt forsíðamynd frá þinn tæki.",
        "keywords": [
          "Display Nafn",
          "Rás Handle",
          "Forsíðamynd"
        ]
      },
      {
        "title": "Vista Þinn Changes",
        "description": "Umsögn þinn lýsing text og valið mynd, þá smella Vista Changes. Uppfærslur apply immediately across KuroTúba.",
        "keywords": [
          "Vista Changes",
          "KuroTúba Net"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Lykilorð Recovery Procedure og Handling Locked Reikningar",
    "summary": "Ef þú gleyma þinn lykilorð eða þinn reikningur er temporarily locked fyrir öryggi, KuroTúba provides encrypted tölvupóstur-based self-service recovery.",
    "prerequisites": "Aðgangur til innhólf af tölvupóstur heimilisfang registered á þinn KuroTúba reikningur.",
    "notes": "Ef recovery tölvupóstur er ekki í þinn primary innhólf, check þinn Ruslpóstur eða Promotions mappa.",
    "steps": [
      {
        "title": "Opið Reikningur Recovery",
        "description": "Á sign-í dialog, smella Forgot Lykilorð? tengill beneath input field.",
        "keywords": [
          "Forgot Lykilorð?",
          "Reikningur Recovery"
        ]
      },
      {
        "title": "Senda Endurstilla Tengill Request",
        "description": "Slá inn þinn registered tölvupóstur heimilisfang og smella Senda Recovery Tengill.",
        "keywords": [
          "Registered Tölvupóstur",
          "Senda Recovery Tengill"
        ]
      },
      {
        "title": "Verify Using Öryggi Tengill",
        "description": "Opið þinn tölvupóstur forrit, locate official skilaboð frá KuroTeam Öryggi, og smella verification tengill within þess 15-mínúta validity window.",
        "keywords": [
          "KuroTeam Öryggi",
          "Verification Tengill",
          "15-Mínúta Expiry"
        ]
      },
      {
        "title": "Búa til Sterkur Nýtt Lykilorð",
        "description": "Velja nýtt lykilorð með hjá minnst 8 characters combining uppercase letters, numbers, og sérstakt symbols.",
        "keywords": [
          "Sterkur Lykilorð",
          "8 Characters",
          "Sérstakt Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Multiple Reikningar og Switching Höfundur Rás Profiles",
    "summary": "Notendur managing multiple anime rásir (such sem tónlist curation og leikir rásir) getur skipta profiles seamlessly án repeatedly signing út og til baka í.",
    "notes": "Tilkynning preferences eru managed independently fyrir hver rás prófíll.",
    "steps": [
      {
        "title": "Opið Reikningur Switcher",
        "description": "Opið navigation drawer, þá smella lítið arrow næsta til þinn primary prófíll nafn.",
        "keywords": [
          "Drawer",
          "Reikningur Switcher",
          "Primary Prófíll"
        ]
      },
      {
        "title": "Velja Reikningur eða Bæta við Nýtt Einn",
        "description": "Smella annar vistað rás prófíll frá listi, eða smella Bæta við Reikningur til tengill additional reikningur.",
        "keywords": [
          "Bæta við Reikningur",
          "Rás Listi"
        ]
      },
      {
        "title": "Staðfesta Session Skipta",
        "description": "KuroTúba immediately loads configuration, saga, og leyfi af valið rás.",
        "keywords": [
          "Session Skipta",
          "Leyfi"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "Hvernig til Verify Nýtt Tölvupóstur Heimilisfang Eftir Registration",
    "summary": "Verifying þinn tölvupóstur lets þú recover þinn reikningur, móttaka öryggi alerts, og unlock fullt hlaða upp og athugasemd features á KuroTúba.",
    "notes": "Verification tenglar remain valid fyrir 24 klukkustundir og getur vera resent frá Reikningur Stillingar.",
    "steps": [
      {
        "title": "Check Þinn Registered Tölvupóstur Innhólf",
        "description": "Opið innhólf af þinn registered tölvupóstur og líta fyrir official KuroTúba Tölvupóstur Confirmation skilaboð.",
        "keywords": [
          "Tölvupóstur Verification",
          "Inbox"
        ]
      },
      {
        "title": "Smella Staðfesta eða Slá inn Code",
        "description": "Smella Verify Núna inside tölvupóstur eða slá inn 6-digit confirmation code í forrit verification dialog.",
        "keywords": [
          "Confirmation Code",
          "Verify Núna"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Reglur fyrir Choosing Unique @notandanafn Handle og Sérsniðið Rás Tengill",
    "summary": "Rás handles let áhorfendur find þinn rás directly með @ prefix og gefa þú clean sérsniðið stutt URL.",
    "notes": "Previously used handles eru released eftir 14-dagur cooldown period.",
    "steps": [
      {
        "title": "Opið Handle Stillingar í Breyta Prófíll",
        "description": "Fara til Prófíll > Breyta Prófíll og locate Rás Handle field.",
        "keywords": [
          "Rás Handle",
          "Stutt URL"
        ]
      },
      {
        "title": "Nota Kerfi-Leyft Characters",
        "description": "Nota 3 til 30 characters með lowercase letters, numbers, dots, underscores, eða hyphens án spaces.",
        "keywords": [
          "Leyft Characters",
          "Unique Notandanafn"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Hleður upp og Customizing Þinn Höfundur Rás Haus Borði",
    "summary": "rás borði provides breitt visual branding hjá efst af þinn rás síða across phones og tablets.",
    "prerequisites": "Prepare mynd hjá minnst 2048x1152 pixels með mikilvægt text centered í öruggt area.",
    "steps": [
      {
        "title": "Opið Manage Rás",
        "description": "Fara til Þinn Rás og smella Breyta Prófíll eða pencil tákn á borði area.",
        "keywords": [
          "Rás Borði",
          "Breyta Prófíll"
        ]
      },
      {
        "title": "Velja og Crop Borði Mynd",
        "description": "Velja mynd frá þinn gallery, adjust crop því core artwork fits farsími viewports, og smella Vista.",
        "keywords": [
          "Crop Borði",
          "Öruggt Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Adding Lýsing Descriptions, Release Schedules, og Social Media Tenglar",
    "summary": "Filling út Um kafli helps nýtt áhorfendur skil þinn anime efni focus og find þinn official samfélag tenglar.",
    "steps": [
      {
        "title": "Opið Um Field í Breyta Prófíll",
        "description": "Fara til Prófíll > Breyta Prófíll og scroll til Rás Lýsing.",
        "keywords": [
          "Rás Lýsing",
          "Um Rás"
        ]
      },
      {
        "title": "Bæta við Official Tenglar og Vista",
        "description": "Skrifa þinn rás samantekt og bæta við up til 5 staðfest external tenglar such sem X, Discord, eða þinn höfundur site.",
        "keywords": [
          "Social Tenglar",
          "Release Schedule"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility og Applying fyrir Rás Staðfest Badge",
    "summary": "staðfest checkmark confirms authenticity af official studios, VTubers, anisong musicians, eða vinsæll höfundar á KuroTúba.",
    "prerequisites": "Hjá minnst 10,000 virkt áskrifendur, klára prófíll, og consistent original upphleðslur.",
    "steps": [
      {
        "title": "Check Eligibility í Höfundur Studio",
        "description": "Opið Prófíll > Höfundur Studio > Verification Staða til check automatic eligibility criteria.",
        "keywords": [
          "Staðfest Badge",
          "Verification Staða"
        ]
      },
      {
        "title": "Submit Authenticity Umsögn Form",
        "description": "Attach brand identity proof eða official portfolio tenglar, og bíða 5–7 fyrirtæki dagar fyrir KuroTeam umsögn.",
        "keywords": [
          "Authenticity Umsögn",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Feature Differences Between Guest Mode og Registered Reikningar",
    "summary": "Skil differences between browsing sem Guest og signing í með official reikningur því þú getur velja hvað suits þinn needs.",
    "steps": [
      {
        "title": "Check Guest Mode Capabilities",
        "description": "Í Guest Mode, þú getur freely horfa 60FPS myndbönd, leita efni, og keep heimabyggð saga á einn tæki.",
        "keywords": [
          "Guest Mode",
          "Heimabyggð Saga"
        ]
      },
      {
        "title": "Unlock Fullt Features af Signing Í",
        "description": "Sign í til gerast áskrifandi til rásir, færsla Danmaku, nota KuroMynt, og samstilla spilunarlistar til cloud.",
        "keywords": [
          "Official Reikningur",
          "Cloud Samstilla"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Guest Mode Saga og Vistað Lists til Nýtt Reikningur",
    "summary": "Þegar þú uppfæra frá Guest Mode til official reikningur, þinn nýlegur heimabyggð horfa saga og vistað lists merge cleanly.",
    "steps": [
      {
        "title": "Sign Í frá Virkt Guest Session",
        "description": "Opið Drawer eða Prófíll á meðan í Guest session, þá smella Sign Í eða Register.",
        "keywords": [
          "Gögn Migration",
          "Guest Session"
        ]
      },
      {
        "title": "Approve Merging Heimabyggð Gögn",
        "description": "Þegar prompted, velja Merge Heimabyggð Saga til transfer Horfa Síðar og tæki saga til þinn reikningur.",
        "keywords": [
          "Merge Saga",
          "Horfa á síðar"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Switching Forrit Interface Tungumál Between Indonesian og English",
    "summary": "KuroTúba supports instant búa tungumál switching across interface án restarting forrit.",
    "steps": [
      {
        "title": "Opið Display Stillingar",
        "description": "Opið Stillingar frá hliðarstika eða prófíll valmynd, þá velja Display & Forrit.",
        "keywords": [
          "Tungumál Stillingar",
          "Display & Forrit"
        ]
      },
      {
        "title": "Velja Þinn Preferred Tungumál",
        "description": "Velja English eða Bahasa Indonesia í tungumál selector. Allt navigation labels og menus uppfærsla immediately.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "Hvernig til Request Permanent Reikningur Deletion og 14-Dagur Grace Period",
    "summary": "Notendur getur permanently eyða þeirra reikningur og persónulegt gögn með 14-dagur grace period protecting against accidental deletion.",
    "notes": "Meðan á 14-dagur grace period, þú getur hætta við deletion anytime af signing til baka í.",
    "steps": [
      {
        "title": "Aðgangur Deletion Options í Stillingar",
        "description": "Fara til Stillingar > Reikningur & Öryggi og scroll til Hætta Svæði hjá neðst.",
        "keywords": [
          "Eyða Reikningur",
          "Hætta Svæði"
        ]
      },
      {
        "title": "Staðfesta Deletion Schedule",
        "description": "Smella Request Reikningur Deletion og klára verification. reikningur enters 14-dagur hold áður en permanent removal.",
        "keywords": [
          "14-Dagur Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling Reikningur Deletion Request Áður en Deadline",
    "summary": "Ef þú breyta þinn mind eftir scheduling reikningur closure, þú getur endurheimta þinn reikningur í einn smella.",
    "steps": [
      {
        "title": "Sign Til baka Into Scheduled Reikningur",
        "description": "Sign í using þinn tölvupóstur og lykilorð áður en scheduled deletion dagsetning.",
        "keywords": [
          "Hætta við Reikningur Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Smella Hætta við Deletion",
        "description": "Opið Stillingar > Reikningur & Öryggi og smella Hætta við Reikningur Deletion til endurheimta fullt services.",
        "keywords": [
          "Reikningur Recovery",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Sækir Afrita af Þinn Persónulegt Gögn og Activity Geyma",
    "summary": "Gögn flytja út lets þú til baka up horfa saga, athugasemdir, og myndband metadata í JSON eða CSV format.",
    "steps": [
      {
        "title": "Opið Persónuvernd & Gögn Stillingar",
        "description": "Navigate til Stillingar > Persónuvernd & Gögn og velja Flytja út Minn Gögn.",
        "keywords": [
          "Flytja út Gögn",
          "Persónulegt Archive"
        ]
      },
      {
        "title": "Velja Flokkar og Sækja Skrá",
        "description": "Check gögn flokkar til include og smella Búa til Geyma. sækja tengill er sent til þinn staðfest tölvupóstur.",
        "keywords": [
          "JSON",
          "CSV",
          "Sækja Archive"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking og Changing Primary Tölvupóstur Heimilisfang á KuroTúba",
    "summary": "Updating þinn primary tölvupóstur ensures öryggi alerts og tilkynningar keep arriving ef þinn gamalt innhólf er retired.",
    "steps": [
      {
        "title": "Fara til Reikningur & Öryggi Stillingar",
        "description": "Opið Stillingar og velja Registered Tölvupóstur hjá efst af Reikningur & Öryggi flipi.",
        "keywords": [
          "Breyta Tölvupóstur",
          "Primary Tölvupóstur"
        ]
      },
      {
        "title": "Verify Ownership af Gamalt og Nýtt Emails",
        "description": "Staðfesta via OTP sent til þinn gamalt tölvupóstur, þá smella activation tengill í þinn nýtt innhólf.",
        "keywords": [
          "Verify Nýtt Tölvupóstur",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Prófíll Á netinu Staða og Samfélag Availability",
    "summary": "Þú getur control whether green á netinu indicator dot á þinn forsíðamynd er sýnilegt til höfundar og vinir.",
    "steps": [
      {
        "title": "Opið Prófíll Persónuvernd Stillingar",
        "description": "Fara til Prófíll > Stillingar > Persónuvernd & Gögn.",
        "keywords": [
          "Á netinu Staða",
          "Prófíll Persónuvernd"
        ]
      },
      {
        "title": "Rofi Presence Indicator Á eða Off",
        "description": "Skipta Sýna Á netinu Staða á eða off based á þinn persónuvernd preference.",
        "keywords": [
          "Green Dot",
          "Persónuvernd"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Samstillir Prófíll og Preferences Across Sími og Spjaldtölva",
    "summary": "Spilunarlistar, spilun progress, og display preferences automatically samstilla þegar þú sign í á annar tæki.",
    "steps": [
      {
        "title": "Nota Sama Gúggl eða Tölvupóstur Reikningur",
        "description": "Verify báðir tæki eru signed into identical KuroTúba reikningur ID.",
        "keywords": [
          "Samstilla",
          "Multi-Tæki"
        ]
      },
      {
        "title": "Pull Down til Endurhlaða Gögn",
        "description": "Pull down til endurhlaða á Prófíll eða Heim til immediately load þinn nýjasta horfa progress.",
        "keywords": [
          "Pull til Endurhlaða",
          "Horfa Progress"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Þinn Reikningur Lykilorð Periodically í Öryggi Stillingar",
    "summary": "Updating þinn lykilorð regularly helps protect höfundur reikningar against credential leaks á third-partý services.",
    "steps": [
      {
        "title": "Opið Breyta Lykilorð Form",
        "description": "Fara til Stillingar > Reikningur & Öryggi og find Breyta Lykilorð spjald.",
        "keywords": [
          "Breyta Lykilorð",
          "Reikningur Öryggi"
        ]
      },
      {
        "title": "Slá inn Núverandi og Nýtt Passwords",
        "description": "Slá inn þinn núverandi lykilorð, slá inn nýtt lykilorð af hjá minnst 8 characters og staðfesta það, þá smella Vista.",
        "keywords": [
          "Núverandi Lykilorð",
          "Nýtt Lykilorð"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Opinbert Prófíll Cards á Þinn Rás Síða",
    "summary": "Þinn opinbert prófíll spjald displays áskrifandi count, samtals myndbönd, og stutt samantekt sýnilegt til visitors.",
    "steps": [
      {
        "title": "Preview Þinn Opinbert Rás",
        "description": "Opið Prófíll og smella Skoða Rás til inspect hvernig visitors sjá þinn rás.",
        "keywords": [
          "Skoða Rás",
          "Prófíll Spjald"
        ]
      },
      {
        "title": "Adjust Uppsetning og Visibility",
        "description": "Nota persónuvernd toggles til decide whether þinn áskriftir listi og líkaði við myndbönd appear á opinbert flipar.",
        "keywords": [
          "Opinbert Flipar",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Adding Afrit Sími Number fyrir Emergency Recovery",
    "summary": "virkt farsími sími number serves sem hratt fallback ef þú lose aðgangur til þinn primary tölvupóstur innhólf.",
    "steps": [
      {
        "title": "Opið Reikningur Öryggi Stillingar",
        "description": "Navigate til Stillingar > Reikningur & Öryggi og velja Recovery Sími.",
        "keywords": [
          "Sími Number",
          "Emergency Recovery"
        ]
      },
      {
        "title": "Verify 6-Digit SMS Code",
        "description": "Slá inn þinn sími number með land code (e.g. +62) og submit 6-digit SMS code.",
        "keywords": [
          "SMS Code",
          "Land Code"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Temporary Reikningur Suspension Notices",
    "summary": "Skil temporary suspension reasons og hvernig til submit official appeal ef restriction var triggered mistakenly.",
    "steps": [
      {
        "title": "Lesa Notice Reason",
        "description": "Umsögn restriction nánar sent til þinn registered tölvupóstur eða displayed í sign-í borði.",
        "keywords": [
          "Reikningur Í bið",
          "Stefna Violation"
        ]
      },
      {
        "title": "Submit Appeal via Stuðningur Form",
        "description": "Smella Submit Appeal og clearly explain context því moderators getur umsögn þinn reikningur staða.",
        "keywords": [
          "Submit Appeal",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Stilling Tími Svæði Preferences og Frumsýning Dagsetning Formats",
    "summary": "Tími svæði stillingar ensure anime Frumsýning countdowns og nýtt þáttur release schedules reflect þinn heimabyggð tími accurately.",
    "steps": [
      {
        "title": "Opið Display & Forrit Stillingar",
        "description": "Fara til Stillingar > Display & Forrit og locate Tími Svæði.",
        "keywords": [
          "Tími Svæði",
          "Heimabyggð Tími"
        ]
      },
      {
        "title": "Virkja Automatic Tæki Detection",
        "description": "Velja Fylgja Kerfi Tími Svæði eða manually velja svæði such sem Asía/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Frumsýning Schedule"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Fyrirtæki, VTuber Agency, og Tónlist Merki Brand Reikningar",
    "summary": "Brand reikningar allow multiple managers til operate official rás án sharing primary owner lykilorð.",
    "steps": [
      {
        "title": "Convert til Brand Rás í Studio",
        "description": "Opið Höfundur Studio > Rás Stillingar > Lið Leyfi.",
        "keywords": [
          "Brand Reikningur",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Traust Managers eða Editors",
        "description": "Slá inn lið meðlimur emails og assign þau roles sem Stjórnandi, Editor, eða Analytics Áhorfandi.",
        "keywords": [
          "Lið Roles",
          "Rás Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Gúggl Einn-Smella Sign-Í Failures á Andróið",
    "summary": "Ef Gúggl sign-í prompt fails til appear eða load þinn reikningur, fylgja þessi Credential Stjórnandi troubleshooting steps.",
    "steps": [
      {
        "title": "Ensure Gúggl Spila Services Eru Installed og Virkt",
        "description": "Check fyrir Gúggl Spila Services uppfærslur á þinn Andróið tæki og verify hjá minnst einn Gúggl reikningur er signed í.",
        "keywords": [
          "Gúggl Spila Services",
          "Einn-Smella"
        ]
      },
      {
        "title": "Nota Alternative Tölvupóstur Sign-Í",
        "description": "Ef issues persist á non-GMS tæki, nota Sign í með Tölvupóstur & Lykilorð á login skjár.",
        "keywords": [
          "Alternative Login",
          "Tölvupóstur Lykilorð"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Út Safely á Deilt Tæki",
    "summary": "Alltaf sign út eftir using borrowed sími eða spjaldtölva því þinn horfa saga og KuroMynt staða remain varið.",
    "steps": [
      {
        "title": "Opið Reikningur Valmynd í Efst-Hægri Corner",
        "description": "Smella þinn prófíll forsíðamynd í haus eða opið Prófíll flipi í neðst navigation bar.",
        "keywords": [
          "Skrá út",
          "Deilt Tæki"
        ]
      },
      {
        "title": "Velja Sign Út og Skýrt Session Skyndiminni",
        "description": "Smella Sign Út. forrit clears þinn virkt session token og safely returns til Guest Mode.",
        "keywords": [
          "Skrá út",
          "Session Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Leiðbeiningar til Watching 60FPS Ultra HD Anime og Upplausn Stillingar",
    "summary": "KuroTúba er built til spila anime og action hreyfimynd hjá native 60FPS hátt frame rates, delivering noticeably smoother fight choreography og visual effects en standard players.",
    "prerequisites": "Minimum internet tenging hraði af 10 Mbps fyrir 1080p 60FPS og 25 Mbps fyrir 4K UHD.",
    "notes": "Ef þinn internet hraði fluctuates, KuroTúba intelligently enables adaptive bitrate streymi til keep spilun slétt.",
    "steps": [
      {
        "title": "Opið Myndband Spilari Stillingar",
        "description": "Á meðan myndband er spilar, smella skjár til reveal spilari controls, þá smella Gear (Stillingar) tákn í efst-hægri corner.",
        "keywords": [
          "Spilari Controls",
          "Gear Tákn",
          "Stillingar"
        ]
      },
      {
        "title": "Velja Myndband Gæði Valmynd",
        "description": "Í pop-up valmynd, velja Myndband Gæði. Þú mun sjá listi af í boði resolutions labeled með 60FPS.",
        "keywords": [
          "Myndband Gæði",
          "60FPS Upplausn",
          "1080p60"
        ]
      },
      {
        "title": "Apply Preferred Upplausn",
        "description": "Velja 1080p 60FPS eða 4K 60FPS. spilari transitions seamlessly án interrupting hljóð spilun.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "Hvernig til Nota Picture-í-Picture (PiP) og Mini Spilari",
    "summary": "Picture-í-Picture (PiP) lets þú horfa anime þættir í floating mini window á meðan using annað apps eða browsing KuroTúba.",
    "prerequisites": "Picture-í-Picture (PiP) leyfi er virkt í þinn Andróið tæki kerfi stillingar.",
    "notes": "Til loka PiP window, simply drag það onto dismiss X hjá neðst af þinn skjár.",
    "steps": [
      {
        "title": "Spila Myndband í Standard eða Fullur skjár Skoða",
        "description": "Byrja spilar þinn valið anime myndband, þá smella skjár til display spilari control bar.",
        "keywords": [
          "Control Bar",
          "Anime Myndband"
        ]
      },
      {
        "title": "Smella Picture-í-Picture Tákn",
        "description": "Smella PiP (dual-skjár) hnappur í neðst spilari controls, eða ýta þinn Andróið Heim hnappur/gesture á meðan spilun er virkt.",
        "keywords": [
          "PiP Tákn",
          "Dual Skjár",
          "Heim Hnappur"
        ]
      },
      {
        "title": "Hreyfa og Resize Mini Window",
        "description": "Drag floating window til einhver corner af þinn skjár eða resize það using tveir-finger pinch-til-zoom gesture.",
        "keywords": [
          "Floating Window",
          "Pinch-til-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Theater Mode og Skjár Sjálfvirkt-Rotation Stillingar",
    "summary": "Theater Mode provides cinematic viewing frame af widening spilari across viewport án hiding athugasemdir eða descriptions.",
    "notes": "Þú getur lock skjár orientation til prevent accidental rotation using Rotation Lock rofi í fljótt spilari valmynd.",
    "steps": [
      {
        "title": "Opið Myndband Display Controls",
        "description": "Smella spilar myndband skjár og locate Theater Mode tákn á hægri hlið af control bar.",
        "keywords": [
          "Theater Mode",
          "Myndband Controls"
        ]
      },
      {
        "title": "Skipta til Cinematic Fullur skjár Orientation",
        "description": "Smella Fullur skjár hnappur eða rotate þinn sími into landscape orientation ef kerfi Sjálfvirkt-Rotate er virkt.",
        "keywords": [
          "Fullur skjár",
          "Auto-Rotate",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Textar, Timing Samstilla, og Text Styling",
    "summary": "KuroTúba supports official og samfélag multi-tungumál textar með crisp, customizable typography tailored fyrir smartphone screens.",
    "notes": "Ef textar lag behind character dialogue af fáir milliseconds, nota Texti Samstilla slider í íþróað valmynd.",
    "steps": [
      {
        "title": "Turn Á Lokað Textar",
        "description": "Smella CC tákn á spilari bar til virkja textar immediately.",
        "keywords": [
          "CC Tákn",
          "Lokað Textar",
          "Textar"
        ]
      },
      {
        "title": "Velja Í boði Tungumál",
        "description": "Velja þinn preferred tungumál, such sem Bahasa Indonesia eða English, frá texti tungumál listi.",
        "keywords": [
          "Indonesian",
          "English",
          "Official Textar"
        ]
      },
      {
        "title": "Adjust Text Stærð og Bakgrunnur Contrast",
        "description": "Fara til Spilari Stillingar > Texti Stíll til adjust letur stærð (Lítið, Miðlungs, Stórt) og drop-shadow contrast.",
        "keywords": [
          "Texti Stíll",
          "Letur Stærð",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Hljóð Tracks (Original Seiyuu vs. Indonesian Dub)",
    "summary": "Valið anime titles á KuroTúba include multi-track hljóð, allowing þú til skipta between original Japanese rödd acting og official Indonesian dubbing.",
    "notes": "Dual hljóð availability depends á licensing skilmálar af hver anime distributor á platform.",
    "steps": [
      {
        "title": "Opið Hljóð Track Valmynd",
        "description": "Smella Gear tákn á spilari controls og velja Hljóð Track.",
        "keywords": [
          "Gear Tákn",
          "Hljóð Track"
        ]
      },
      {
        "title": "Velja Character Rödd Tungumál",
        "description": "Velja Japanese (Original) eða Indonesian (Dub). Hljóð switches instantly án restarting spilun frá beginning.",
        "keywords": [
          "Japanese Hljóð",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Vistar Farsími Gögn og Optimizing Net Usage",
    "summary": "Til reduce farsími gögn usage á meðan traveling eða á metered networks, KuroTúba tilboð klár Gögn Saver mode.",
    "notes": "Einu sinni þinn tæki reconnects til Wi-Fi, myndband gæði automatically returns til þinn highest preference.",
    "steps": [
      {
        "title": "Opið Forrit Stillingar",
        "description": "Opið Stillingar frá navigation hliðarstika eða þinn prófíll tákn.",
        "keywords": [
          "Stillingar",
          "Gögn Saver"
        ]
      },
      {
        "title": "Virkja Gögn Saver Mode",
        "description": "Turn á Gögn Saver rofi. Þetta automatically caps streymi upplausn hjá 480p whenever cellular net er detected.",
        "keywords": [
          "Gögn Saver",
          "480p Cap",
          "Cellular Net"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "Hvernig til Sækja Myndbönd og Horfa Án nettengingar",
    "summary": "Þú getur vista anime myndbönd into heimabyggð forrit geymsla til horfa anytime á flights eða í areas án farsími reception.",
    "prerequisites": "Hjá minnst 500 MB af ókeypis internal geymsla space á þinn tæki.",
    "notes": "Sótt myndbönd eru kerfi-encrypted og stored securely inside KuroTúba's internal forrit directory.",
    "steps": [
      {
        "title": "Velja Myndband til Sækja",
        "description": "Opið horfa síða af anime myndband þú vilja til vista locally.",
        "keywords": [
          "Heimabyggð Geymsla",
          "Sækja Myndband"
        ]
      },
      {
        "title": "Smella Sækja Hnappur",
        "description": "Í action bar beneath myndband titill, smella Sækja (Án nettengingar). Velja þinn preferred sækja gæði (Standard 480p eða HD 720p).",
        "keywords": [
          "Sækja",
          "Án nettengingar Vista",
          "Sækja Gæði"
        ]
      },
      {
        "title": "Aðgangur Vistað Myndbönd í Án nettengingar Safn",
        "description": "Einu sinni vistað, myndbönd getur vera played anytime frá Án nettengingar Niðurhal í Prófíll flipi með zero farsími gögn nauðsynlegt.",
        "keywords": [
          "Án nettengingar Niðurhal",
          "Zero Gögn"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Myndband Spilun Hraði frá 0.25x til 2.0x",
    "summary": "Adjust spilun hraði til break down sakuga hreyfimynd frames í hægt motion eða hraði through þáttur recaps.",
    "steps": [
      {
        "title": "Opið Spilun Hraði Valmynd",
        "description": "Smella Gear tákn í spilari og velja Spilun Hraði.",
        "keywords": [
          "Spilun Speed",
          "Hægt Motion"
        ]
      },
      {
        "title": "Velja Desired Hraði Multiplier",
        "description": "Velja 0.25x, 0.5x, 1.0x (Eðlilegt), 1.25x, 1.5x, eða 2.0x. Hljóð pitch er automatically preserved því voices vera natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Using Double-Smella Gestures til Hratt-Áframsenda og Rewind",
    "summary": "Sleppa scenes eða replay key dialogue lines instantly án manually dragging progress bar.",
    "steps": [
      {
        "title": "Double-Smella Hægri eða Vinstri Hlið",
        "description": "Double-smella hægri hlið af spilari til sleppa áframsenda 10 sekúndur, eða vinstri hlið til rewind 10 sekúndur.",
        "keywords": [
          "Double Smella",
          "Seek 10s"
        ]
      },
      {
        "title": "Customize Seek Step Duration",
        "description": "Þú getur customize hoppa interval (5, 10, 15, eða 30 sekúndur) inside Spilari Stillingar.",
        "keywords": [
          "Seek Interval",
          "Spilari Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Skjár Brightness og Hljóðstyrkur með Swipe Gestures",
    "summary": "Í fullur skjár mode, vertical swipes á either hlið adjust brightness og hljóð hljóðstyrkur án opening kerfi panels.",
    "steps": [
      {
        "title": "Swipe Vinstri Hlið fyrir Brightness",
        "description": "Í fullur skjár mode, swipe up eða down á vinstri hálft af skjár til adjust display brightness.",
        "keywords": [
          "Skjár Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Hægri Hlið fyrir Media Hljóðstyrkur",
        "description": "Swipe up eða down á hægri hálft af skjár til raise eða lægri Andróið media hljóðstyrkur smoothly.",
        "keywords": [
          "Media Hljóðstyrkur",
          "Hljóð Samstilla"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Sleppa Intro og Sleppa Outro Buttons",
    "summary": "Meðan á multi-þáttur marathons, automatic Sleppa Intro hnappur jumps þú straight into main saga.",
    "steps": [
      {
        "title": "Virkja Intro Markers í Spilari Stillingar",
        "description": "Fara til Stillingar > Spilun og virkja Sýna Sleppa Intro & Outro Buttons.",
        "keywords": [
          "Sleppa Intro",
          "Outro",
          "Binge Horfa"
        ]
      },
      {
        "title": "Smella Sleppa Þegar Opening Þema Starts",
        "description": "floating Sleppa Intro hnappur appears fyrir 8 sekúndur hjá beginning af opening sequence.",
        "keywords": [
          "Sleppa Hnappur",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Myndband Chapters og Segment Timestamps",
    "summary": "Langt-form myndbönd such sem anime umsagnir eða OST compilations feature chapter markers því þú getur hoppa straight til specific segments.",
    "steps": [
      {
        "title": "Skoða Segments á Progress Bar",
        "description": "Notice divider ticks along progress bar beneath spilari marking boundaries between chapters.",
        "keywords": [
          "Myndband Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": "Opið Fullt Chapter Listi",
        "description": "Smella chapter merki næsta til timer til skoða klára chapter listi með preview thumbnails.",
        "keywords": [
          "Chapter Listi",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Enabling Sjálfvirkt Lykkja Mode fyrir Tónlist Myndbönd",
    "summary": "Hlusta til þinn favorite anime opening, OST, eða remix á continuous endurtaka af enabling Lykkja mode.",
    "steps": [
      {
        "title": "Opið Spilari Additional Options",
        "description": "Smella Gear tákn á meðan spilar tónlist myndband eða einhver brot.",
        "keywords": [
          "Loop Myndband",
          "Repeat Spilun"
        ]
      },
      {
        "title": "Turn Á Lykkja Rofi",
        "description": "Turn á Lykkja. myndband mun seamlessly endurræsa frá 0:00 sem bráðum sem það finishes.",
        "keywords": [
          "Anime Tónlist",
          "Repeat"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Næsta-Þáttur Sjálfvirk spilun",
    "summary": "Sjálfvirk spilun automatically queues og plays næsta þáttur eða related myndband eftir 5-sekúnda countdown hjá enda.",
    "steps": [
      {
        "title": "Locate Sjálfvirk spilun Rofi Above Spilari",
        "description": "Í efst spilari overlay eða above Up Næsta listi, locate Sjálfvirk spilun rofi skipta.",
        "keywords": [
          "Autoplay",
          "Næsta Þáttur"
        ]
      },
      {
        "title": "Rofi Á eða Off sem Desired",
        "description": "Rofi það á fyrir continuous spilun, eða turn það off ef þú vilja spilun til stöðva eftir single myndband.",
        "keywords": [
          "Autoplay Skipta",
          "Auto Stöðva"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Using Skjár Lock til Prevent Accidental Touches",
    "summary": "Touch lock disables allt spilari buttons og gestures á meðan þú hold þinn sími comfortably.",
    "steps": [
      {
        "title": "Smella Lock Tákn í Fullur skjár",
        "description": "Slá inn fullur skjár mode og smella Padlock (Skjár Lock) tákn á neðst control bar.",
        "keywords": [
          "Skjár Lock",
          "Touch Lock"
        ]
      },
      {
        "title": "Unlock með Smella og Hold",
        "description": "Til endurheimta spilari controls, smella skjár einu sinni og ýta og hold Unlock hnappur fyrir 1 sekúnda.",
        "keywords": [
          "Unlock",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Spilar Myndband Hljóð í Bakgrunnur með Skjár Off",
    "summary": "Keep listening til otaku hlaðvörp, anisong tracks, og anime umræður í bakgrunnur even þegar switching apps eða locking þinn skjár.",
    "steps": [
      {
        "title": "Virkja Bakgrunnur Spila",
        "description": "Fara til Stillingar > Spilun og virkja Spila Hljóð í Bakgrunnur.",
        "keywords": [
          "Bakgrunnur Spila",
          "Skjár Off"
        ]
      },
      {
        "title": "Control via Andróið Media Tilkynning",
        "description": "Þegar forrit er minimized, gera hlé eða sleppa tracks directly frá Andróið media tilkynning shade.",
        "keywords": [
          "Media Tilkynning",
          "Anisong Hljóð"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing Up Næsta Queue Án Interrupting Spilun",
    "summary": "Build sequential queue af myndbönd fyrir þinn viewing session á meðan núverandi myndband keeps spilar smoothly.",
    "steps": [
      {
        "title": "Smella Þrír-Dot Valmynd á Recommended Myndband",
        "description": "Á meðan browsing suggested myndbönd below spilari, smella þrír-dot valmynd á einhver myndband spjald.",
        "keywords": [
          "Spila Queue",
          "Up Næsta"
        ]
      },
      {
        "title": "Velja Bæta við til Queue",
        "description": "Velja Bæta við til Queue til append til enda, eða Spila Næsta til place það immediately næsta í line.",
        "keywords": [
          "Spila Næsta",
          "Manage Queue"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Myndband til Fill Entire Sími Skjár (Zoom-til-Fill)",
    "summary": "Eliminate black pillarbox bars á hávaxinn smartphone displays (20:9 eða 21:9) með outward pinch gesture.",
    "steps": [
      {
        "title": "Slá inn Fullt Landscape Mode",
        "description": "Slá inn fullur skjár mode fyrsta því fullt display canvas er virkt.",
        "keywords": [
          "Zoom til Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform Tveir-Finger Pinch Út",
        "description": "Spread tveir fingers across myndband til stækka til bezel edges, og pinch inward til revert til native 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Original Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Watching HDR Myndbönd og Hátt Dynamic Range Stillingar",
    "summary": "Á modern OLED screens, HDR-tagged myndbönd deliver richer litir og luminous contrast meðan á anime battle effects.",
    "prerequisites": "Tæki features HDR10-capable eða OLED display spjald.",
    "steps": [
      {
        "title": "Check HDR Badge í Gæði Valmynd",
        "description": "Smella Gear Tákn > Myndband Gæði og velja upplausn displaying HDR badge (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Display"
        ]
      },
      {
        "title": "Allow Automatic Peak Brightness",
        "description": "spilari automatically boosts temporary peak brightness því dökkt-scene nánar remain skýrt.",
        "keywords": [
          "Peak Brightness",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTúba Myndbönd til TV via Krómcast & Cast",
    "summary": "Njóta anime á þinn Klár TV með fjölskylda using wireless casting yfir sama Wi-Fi net.",
    "prerequisites": "Báðir þinn sími og Klár TV eru tengt til sama Wi-Fi net.",
    "steps": [
      {
        "title": "Smella Cast Tákn í Spilari Corner",
        "description": "Smella myndband spilari og ýta skjár-með-Wi-Fi (Cast) tákn hjá efst.",
        "keywords": [
          "Krómcast",
          "Klár TV"
        ]
      },
      {
        "title": "Velja Target Tæki",
        "description": "Velja þinn Klár TV eða Krómcast frá listi. Þinn sími þá acts sem spilun remote.",
        "keywords": [
          "Remote Control",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Technical Spilari Diagnostics (Stats fyrir Nerds)",
    "summary": "Monitor real-tími telemetry such sem virkt upplausn, dropped frames, myndband codec, og net buffer health.",
    "steps": [
      {
        "title": "Virkja Diagnostics í Stillingar",
        "description": "Fara til Stillingar > Spilun > Stats fyrir Nerds og turn rofi á.",
        "keywords": [
          "Stats fyrir Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Opið Stats Overlay Meðan á Spilun",
        "description": "Smella þrír-dot valmynd á spilari og velja Sýna Stats fyrir Nerds til monitor bitrate og net health.",
        "keywords": [
          "AV1 Codec",
          "Net Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Enabling Cinematic Ambient Mode Um Spilari",
    "summary": "Ambient Mode casts subtle glow beneath myndband frame það dynamically matches anime scene's litur palette.",
    "steps": [
      {
        "title": "Opið Spilari Display Stillingar",
        "description": "Á meðan watching í standard portrait skoða, smella Gear tákn á spilari controls.",
        "keywords": [
          "Ambient Mode",
          "Litur Palette"
        ]
      },
      {
        "title": "Turn Á Ambient Mode",
        "description": "Virkja Ambient Mode til soften transition between myndband frame og dökkt OLED bakgrunnur.",
        "keywords": [
          "Dökkt Bakgrunnur",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Using Smámynd Previews Þegar Scrubbing Timeline",
    "summary": "Sjá búa frame thumbnails hægri above þinn finger á meðan dragging timeline til locate exact scene þú vilja.",
    "steps": [
      {
        "title": "Touch og Hold Scrubber Thumb",
        "description": "Place þinn finger á spilun scrubber dot og slide gently vinstri eða hægri.",
        "keywords": [
          "Timeline Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": "Slide Upward fyrir Fine Precision Seeking",
        "description": "Drag þinn finger slightly upward á meðan scrubbing til zoom into single-sekúnda seeking precision.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Spilar Hátt-Upplausn Hljóð fyrir Concerts & Tónlist Myndbönd",
    "summary": "Myndbönd tagged Tónlist / MV deliver hátt-bitrate hljóð streams til preserve instrument clarity og vocal nuance.",
    "steps": [
      {
        "title": "Velja HD Myndband Gæði eða Hærra",
        "description": "Gera auðvitað Gögn Saver mode eða lágt 240p upplausn er ekki virkt.",
        "keywords": [
          "Hæ-Res Hljóð",
          "Anime MV"
        ]
      },
      {
        "title": "Virkja Hátt-Gæði Hljóð Priority í Stillingar",
        "description": "Undir Stillingar > Spilun, virkja Hátt-Gæði Hljóð Priority fyrir fullt-bitrate Opus/AAC streymi.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Enabling Stable Hljóðstyrkur til Prevent Sudden Loudness Jumps",
    "summary": "Balances hljóðstyrkur levels between hljótt dialogue scenes og explosive action sequences fyrir comfortable earphone listening.",
    "steps": [
      {
        "title": "Opið Myndband Spilari Stillingar",
        "description": "Smella Gear tákn á spilar myndband og locate Additional Stillingar.",
        "keywords": [
          "Stable Hljóðstyrkur",
          "Hljóð Normalization"
        ]
      },
      {
        "title": "Turn Á Stable Hljóðstyrkur",
        "description": "Turn á Stable Hljóðstyrkur því dynamic range differences eru leveled automatically í real tími.",
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Stilling Sofa Timer fyrir Seint-Nótt Viewing",
    "summary": "Schedule automatic spilun gera hlé því myndbönd don't keep running overnight ef þú falla asleep.",
    "steps": [
      {
        "title": "Opið Sofa Timer Valmynd",
        "description": "Smella Gear tákn í spilari og velja Sofa Timer.",
        "keywords": [
          "Sofa Timer",
          "Auto Gera hlé"
        ]
      },
      {
        "title": "Velja Countdown Duration",
        "description": "Velja 15 mínútur, 30 mínútur, 60 mínútur, eða Enda af Myndband. Spilun pauses automatically þegar timer expires.",
        "keywords": [
          "Countdown",
          "Enda af Myndband"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automatic Heim Straumur Myndband Previews (Inline Preview)",
    "summary": "Sem þú scroll through Heim straumur, cards getur silently spila moving preview með textar því þú getur sample efni áður en opening.",
    "steps": [
      {
        "title": "Opið Heim Straumur Spilun Stillingar",
        "description": "Fara til Stillingar > Appearance & Forrit > Spilun í Feeds.",
        "keywords": [
          "Inline Preview",
          "Heim Straumur"
        ]
      },
      {
        "title": "Velja Preview Activation Mode",
        "description": "Velja Alltaf Á, Wi-Fi Aðeins til vista farsími gögn, eða Off.",
        "keywords": [
          "Wi-Fi Aðeins",
          "Vista Gögn"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Joining Scheduled Premieres í Real Tími",
    "summary": "Premieres let aðdáendur horfa brand-nýtt þáttur eða tónlist myndband saman hjá exact sama sekúnda alongside höfundur.",
    "steps": [
      {
        "title": "Smella Notify Mig á Frumsýning Spjald",
        "description": "Á countdown Frumsýning spjald, smella Notify Mig til móttaka alert 5 mínútur áður en útsending begins.",
        "keywords": [
          "Frumsýning",
          "Notify Mig"
        ]
      },
      {
        "title": "Ganga í Waiting Herbergi og Búa Spjall",
        "description": "Opið horfa síða áður en countdown ends til spjall búa með annað aðdáendur og höfundur.",
        "keywords": [
          "Waiting Herbergi",
          "Beint spjall"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Enabling AI Sjálfvirkt-Translated Textar Þegar Þinn Tungumál Er Missing",
    "summary": "Nota klár AI texti þýðing til convert Japanese eða English textar into þinn preferred tungumál á fljúga.",
    "steps": [
      {
        "title": "Turn Á Textar Fyrsta",
        "description": "Smella CC tákn og opið Spilari Stillingar > Textar.",
        "keywords": [
          "Auto-Translate",
          "AI Textar"
        ]
      },
      {
        "title": "Velja Sjálfvirkt-Translate til Þinn Tungumál",
        "description": "Smella Sjálfvirkt-Translate og velja þinn desired target tungumál frá listi.",
        "keywords": [
          "Target Tungumál",
          "AI Þýðing"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Stilling Separate Sjálfgefið Myndband Gæði fyrir Wi-Fi og Farsími Gögn",
    "summary": "Configure automatic gæði profiles því spilari defaults til 1080p60 á Wi-Fi og gögn-vistar upplausn á cellular networks.",
    "steps": [
      {
        "title": "Opið Myndband Gæði Preferences",
        "description": "Navigate til Stillingar > Spilun > Gæði Preferences.",
        "keywords": [
          "Gæði Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Profiles fyrir Hver Net Slá inn",
        "description": "Velja Hærra Picture Gæði fyrir Wi-Fi og Gögn Saver fyrir Farsími Networks.",
        "keywords": [
          "Net Prófíll",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Hvernig til Browse 60FPS Vertical Straumur í KuroStutt",
    "summary": "KuroStutt delivers snappy 60FPS vertical brot þú getur swipe through smoothly up eða down.",
    "steps": [
      {
        "title": "Opið Stuttmyndbönd Flipi í Navigation",
        "description": "Smella KuroStutt tákn á neðst navigation bar á phones eða vinstri hliðarstika á tablets.",
        "keywords": [
          "Stuttmyndbönd Flipi",
          "Vertical Navigation"
        ]
      },
      {
        "title": "Swipe Vertically Between Brot",
        "description": "Swipe up til advance til næsta brot eða swipe down til return til fyrri einn.",
        "keywords": [
          "Vertical Swipe",
          "60FPS Brot"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Vinsælt Hljóð og Tónlist Frá Annar KuroShort",
    "summary": "Sample viral anisong tracks eða hljóð brot frá existing Stuttmyndbönd directly into þinn eiginn vertical creation.",
    "steps": [
      {
        "title": "Smella Spinning Hljóð Disc hjá Neðst Hægri",
        "description": "Á meðan watching Stutt, smella rotating tónlist disc tákn í neðst-hægri corner.",
        "keywords": [
          "Hljóð Disc",
          "Trending Hljóð"
        ]
      },
      {
        "title": "Velja Nota Þetta Hljóð",
        "description": "Á hljóð nánar síða, smella Nota Þetta Hljóð til opið Stuttmyndbönd myndavél preloaded með track.",
        "keywords": [
          "Nota Þetta Hljóð",
          "Stuttmyndbönd Myndavél"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Text Overlays í KuroStutt Editor",
    "summary": "Bæta við dialogue textar eða punchline overlays það appear og disappear hjá exact moments í þinn Stutt.",
    "steps": [
      {
        "title": "Opið Stuttmyndbönd Editing Skjár",
        "description": "Eftir selecting eða upptaka þinn vertical brot, smella Text (Aa) tool.",
        "keywords": [
          "Timed Text",
          "Stuttmyndbönd Editor"
        ]
      },
      {
        "title": "Adjust Text Display Duration",
        "description": "Slá inn þinn text, smella text bubble, og velja Timing til drag byrja og enda stig along timeline.",
        "keywords": [
          "Timeline",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking Langt-Form Related Myndband Inside KuroShort",
    "summary": "Senda Stuttmyndbönd áhorfendur straight til þinn fullt þáttur eða langt-form Anime MV using clickable Related Myndband tengill.",
    "steps": [
      {
        "title": "Opið Stuttmyndbönd Hlaða upp Nánar",
        "description": "Á hlaða upp nánar skjár áður en publishing þinn Stutt, smella Related Myndband.",
        "keywords": [
          "Related Myndband",
          "Stuttmyndbönd Tengill"
        ]
      },
      {
        "title": "Velja Fullt Myndband Frá Þinn Rás",
        "description": "Velja relevant fullt-length myndband. clickable tengill chip appears hægri above Stutt titill.",
        "keywords": [
          "Stuttmyndbönd Tengill",
          "Myndband Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Litur Síur og Anime Effects í Stuttmyndbönd Recorder",
    "summary": "Enhance þinn footage með litur grading presets líkar við cyberpunk neon, sakura pastel, eða cinematic anime contrast.",
    "steps": [
      {
        "title": "Opið Sía Spjald í Stuttmyndbönd Myndavél",
        "description": "Smella Síur tákn á hægri verkfærastika af Stuttmyndbönd myndavél interface.",
        "keywords": [
          "Anime Síur",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview og Velja Þinn Preset",
        "description": "Swipe through presets búa og smella þinn favorite líta áður en upptaka.",
        "keywords": [
          "Sakura Pastel",
          "Litur Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Using Green Skjár Með Sérsniðið Anime Backgrounds",
    "summary": "Replace þinn physical bakgrunnur með myndir eða brot frá þinn gallery á meðan filming anime reactions.",
    "steps": [
      {
        "title": "Velja Green Skjár í Stuttmyndbönd Myndavél",
        "description": "Smella Green Skjár tákn á hlið verkfærastika af Stuttmyndbönd myndavél.",
        "keywords": [
          "Green Skjár",
          "Bakgrunnur"
        ]
      },
      {
        "title": "Velja Bakgrunnur Media og Adjust Position",
        "description": "Velja backdrop frá þinn tæki, þá pinch og drag til resize eða reposition yourself.",
        "keywords": [
          "Anime Reaction",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Original Hljóð og Bakgrunnur Tónlist Hljóðstyrkur í Stuttmyndbönd",
    "summary": "Ensure þinn commentary rödd stays crisp og intelligible yfir energetic anisong bakgrunnur tracks.",
    "steps": [
      {
        "title": "Opið Hljóðstyrkur Mixer í Stuttmyndbönd Editor",
        "description": "Á meðan editing þinn brot, smella Hljóð Mixer slider tákn.",
        "keywords": [
          "Hljóð Mixer",
          "Narration Hljóðstyrkur"
        ]
      },
      {
        "title": "Staða Original Hljóð og Tónlist Track Sliders",
        "description": "Set Original Hljóð til 85–100% og lægri Tónlist Track Hljóðstyrkur til um 20–35%.",
        "keywords": [
          "Tónlist Track",
          "Original Hljóð"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Langt KuroTúba Myndbönd Into Stuttmyndbönd Brot",
    "summary": "Turn iconic langt-form moments into KuroStutt brot með automatic attribution til baka til original höfundur.",
    "steps": [
      {
        "title": "Smella Remix Below Source Myndband",
        "description": "Þegar watching remix-virkt myndband, smella Remix og velja Klippa into Stutt.",
        "keywords": [
          "Remix Stuttmyndbönd",
          "Auto Attribution"
        ]
      },
      {
        "title": "Velja Up til 60-Sekúnda Segment",
        "description": "Drag selector box til capture up til 60 sekúndur, þá proceed til editor.",
        "keywords": [
          "Trim Brot",
          "60 Sekúndur"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting Sérsniðið Forsíða Frame fyrir Þinn KuroShort",
    "summary": "Velja sharpest frame frá þinn vertical myndband til represent það á þinn rás net og leita.",
    "steps": [
      {
        "title": "Smella Pencil Tákn á Forsíða Preview",
        "description": "Á Stuttmyndbönd hlaða upp nánar skjár, smella pencil tákn yfir forsíða smámynd preview.",
        "keywords": [
          "Forsíða Frame",
          "Stuttmyndbönd Smámynd"
        ]
      },
      {
        "title": "Scrub til Þinn Ideal Frame og Staðfesta",
        "description": "Slide scrubber til clearest frame og smella Lokið.",
        "keywords": [
          "Frame Picker",
          "Rás Prófíll"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, og Viewing Athugasemdir í Stuttmyndbönd Spilari",
    "summary": "Læra fljótt controls í vertical Stuttmyndbönd spilari, including reading svör og scrubbing til moments.",
    "steps": [
      {
        "title": "Smella Einu sinni til Gera hlé og Halda áfram",
        "description": "Smella miðja af skjár til gera hlé spilun og reveal neðst timeline scrubber.",
        "keywords": [
          "Gera hlé Stuttmyndbönd",
          "Seek Bar"
        ]
      },
      {
        "title": "Smella Athugasemdir á Hægri Action Dálkur",
        "description": "Smella athugasemd bubble á hægri hlið til opið athugasemd sheet á meðan spilun continues.",
        "keywords": [
          "Stuttmyndbönd Athugasemdir",
          "Athugasemd Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Vistar Favorite Sounds fyrir Upcoming Stuttmyndbönd Projects",
    "summary": "Bookmark vinsæll tónlist eða dialogue brot til þinn persónulegt collection því þeir eru tilbúið whenever þú film.",
    "steps": [
      {
        "title": "Opið Stuttmyndbönd Hljóð Detail Síða",
        "description": "Smella lag titill eða hljóð nafn hjá neðst af Stuttmyndbönd spilari.",
        "keywords": [
          "Vista Hljóð",
          "Tónlist Collection"
        ]
      },
      {
        "title": "Smella Bæta við til Favorites",
        "description": "Smella Bookmark tákn til verslun track undir Vistað flipi í þinn hljóð picker.",
        "keywords": [
          "Bookmark Hljóð",
          "Vistað Flipi"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Using Hands-Ókeypis Countdown Upptaka Timers",
    "summary": "3s eða 10s countdown timer lets cosplayers og dans forsíða höfundar fá into position hands-ókeypis.",
    "steps": [
      {
        "title": "Smella Stopwatch Tákn í Stuttmyndbönd Myndavél",
        "description": "Á hægri myndavél verkfærastika, smella Timer áður en starting þinn taka.",
        "keywords": [
          "Myndavél Timer",
          "Cosplay Forsíða"
        ]
      },
      {
        "title": "Velja Countdown Delay og Stöðva Point",
        "description": "Velja 3s eða 10s delay og drag marker til set þar sem upptaka automatically stops.",
        "keywords": [
          "Countdown",
          "Auto Stöðva"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Upptaka Multi-Segment Stuttmyndbönd og Undoing Síðasta Brot",
    "summary": "Film multiple takes into einn Stutt og afturkalla þinn síðasta taka án losing earlier brot.",
    "steps": [
      {
        "title": "Smella eða Hold Taka upp fyrir Hver Segment",
        "description": "Taka upp fyrsta segment, gera hlé, breyta myndavél angle, og taka upp þinn næsta segment.",
        "keywords": [
          "Multi-Segment",
          "Brot Transition"
        ]
      },
      {
        "title": "Nota Afturkalla Ef Taka Goes Wrong",
        "description": "Smella curved Afturkalla arrow næsta til taka upp hnappur til discard aðeins mest nýlegur segment.",
        "keywords": [
          "Afturkalla Brot",
          "Previous Brot"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Using Align Tool fyrir Seamless Cosplay Transitions",
    "summary": "Align overlay displays faint ghost af þinn fyrri brot’s síðasta frame því outfit swaps line up seamlessly.",
    "steps": [
      {
        "title": "Taka upp Þinn Opening Taka Fyrsta",
        "description": "Film þinn initial taka í position, þá gera hlé upptaka.",
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": "Rofi Á Align Ghost Overlay",
        "description": "Smella Align tákn á myndavél verkfærastika til match þinn pose til fyrri frame.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding Voiceover Eftir Editing Þinn Stuttmyndbönd Brot",
    "summary": "Taka upp commentary eða narration yfir sakuga cuts einu sinni þinn visual timeline er assembled.",
    "steps": [
      {
        "title": "Opið Færsla-Capture Breyta Skjár",
        "description": "Staðfesta capture á myndavél skjár og smella Hljóðnemi (Voiceover) tákn hjá neðst.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Taka upp Voiceover Along Timeline",
        "description": "Hreyfa playhead þar sem þú vilja til tala og hold hljóðnemi hnappur til taka upp.",
        "keywords": [
          "Timeline",
          "Rödd Upptaka"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Reading Performance & Retention Analytics fyrir KuroStutt",
    "summary": "Track Viewed vs. Swiped Away metrics í Studio til measure hvernig effectively þinn fyrsta 3 sekúndur hook áhorfendur.",
    "steps": [
      {
        "title": "Opið Stuttmyndbönd Efni Flipi í Höfundur Studio",
        "description": "Fara til Höfundur Studio > Efni > Stuttmyndbönd og velja brot.",
        "keywords": [
          "Stuttmyndbönd Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention og Lykkja Rate",
        "description": "Check percentage af áhorfendur finishing Stutt og average lykkja replays.",
        "keywords": [
          "Áhorfendur Retention",
          "Loop Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Giving Endurgjöf Þegar Stuttmyndbönd Recommendations Gera Ekki Fit Þinn Interests",
    "summary": "Hjálpa KuroStutt straumur sía út off-topic brot því recommendations focus á þinn favorite anime genres.",
    "steps": [
      {
        "title": "Opið Þrír Dots á Stutt",
        "description": "Smella þrír-dot valmynd tákn á meðan viewing Stutt.",
        "keywords": [
          "Ekki Interested",
          "Stuttmyndbönd Personalization"
        ]
      },
      {
        "title": "Velja Ekki Interested eða Gera Ekki Recommend Rás",
        "description": "spilari skips brot og immediately tunes þinn Stuttmyndbönd taste prófíll.",
        "keywords": [
          "Gera Ekki Recommend",
          "Straumur Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning Á Sjálfvirkt Textar fyrir KuroStutt Spilun",
    "summary": "Fylgja spoken Stuttmyndbönd með automatic textar even á meðan watching þaggað í opinbert.",
    "steps": [
      {
        "title": "Smella Þrír Dots á Stuttmyndbönd Skjár",
        "description": "Inside Stuttmyndbönd spilari, smella þrír dots og velja Textar.",
        "keywords": [
          "Stuttmyndbönd Textar",
          "Þaggað Mode"
        ]
      },
      {
        "title": "Velja Í boði Texti Tungumál",
        "description": "Velja English eða Bahasa Indonesia til sýna synchronized textar above titill area.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Könnun Stickers Inside KuroStutt",
    "summary": "Spyrja áhorfendur til atkvæði á favorite characters eða næsta þáttur ideas directly via interactive Stuttmyndbönd könnun stickers.",
    "steps": [
      {
        "title": "Velja Könnun eða Q& Sticker í Editor",
        "description": "Smella Stickers tákn á Stuttmyndbönd breyta skjár eftir upptaka.",
        "keywords": [
          "Könnun Sticker",
          "Áhorfandi Interaction"
        ]
      },
      {
        "title": "Fill í Þinn Spurning og Svara Choices",
        "description": "Slá inn stutt prompt með 2 til 4 choices og position það inside öruggt skjár area.",
        "keywords": [
          "Fljótt Könnun",
          "Öruggt Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Sharing KuroStutt Brot til Messaging Apps eða Social Media",
    "summary": "Deila direct tenglar eða flytja út vertical brot með þinn rás watermark fyrir cross-platform promotion.",
    "steps": [
      {
        "title": "Smella Deila Arrow á Stuttmyndbönd Skjár",
        "description": "Smella Deila arrow á hægri-hand action dálkur.",
        "keywords": [
          "Deila Stuttmyndbönd",
          "Afrita Tengill"
        ]
      },
      {
        "title": "Velja Target Forrit eða Afrita Stutt Tengill",
        "description": "Velja einhver installed social forrit eða smella Afrita Tengill.",
        "keywords": [
          "Stutt URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Samstillir Brot Cuts Automatically til Tónlist Beats",
    "summary": "Sjálfvirkt-Beat Samstilla trims sequence af myndir eða anime cuts automatically til match tempo af þinn valið track.",
    "steps": [
      {
        "title": "Velja Multiple Gallery Brot fyrir Stuttmyndbönd",
        "description": "Smella Gallery í Stuttmyndbönd myndavél og velja 3 til 10 brot eða myndir.",
        "keywords": [
          "Auto-Beat Samstilla",
          "AMV Stuttmyndbönd"
        ]
      },
      {
        "title": "Virkja Sjálfvirkt Beat Samstilla",
        "description": "Velja þinn tónlist track fyrsta, þá rofi Samstilla til Beat því cuts snap cleanly til rhythm.",
        "keywords": [
          "Lag Beat",
          "Auto Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Blurry KuroStutt Gæði Eftir Hlaða upp",
    "summary": "Avoid excessive recompression og bíða fyrir server-hlið HD/60FPS encoding til ljúka cleanly.",
    "steps": [
      {
        "title": "Flytja út hjá 1080x1920 Með Sufficient Bitrate",
        "description": "Flytja út hjá 12–18 Mbps hjá 60FPS using MP4 H.264 áður en hleður upp til Stuttmyndbönd.",
        "keywords": [
          "Blurry Myndband",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Bíða fyrir HD Processing Áður en Publishing",
        "description": "Keep þinn hlaða upp Unlisted fyrir 5–10 mínútur þar til HD 60FPS transcoding finishes áður en switching til Opinbert.",
        "keywords": [
          "HD Processing",
          "Opinbert Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Supported Myndband Skrá Formats og Specification Standards í KuroTúba Studio",
    "summary": "KuroTúba Studio supports variety af modern myndband skrá formats með hátt compression efficiency til deliver best visual gæði fyrir samfélag.",
    "notes": "maximum skrá stærð per myndband uploaded via KuroCreator Studio er 10 GB per myndband.",
    "steps": [
      {
        "title": "Ensure Compatible Container Format",
        "description": "kerfi supports MP4, WebM, og MKV skrá containers. Við strongly recommend using H.264, H.265 (HEVC), eða AV1 myndband codecs fyrir maximum streymi efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Check Aspect Ratio og Upplausn",
        "description": "Nota 16:9 (horizontal) aspect ratio fyrir standard myndbönd með minimum upplausn af 1280x720 (720p) up til 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Upplausn",
          "4K Upplausn"
        ]
      },
      {
        "title": "Adjust Frame Rate og Hljóð Stillingar",
        "description": "KuroTúba supports constant frame rates up til 60 FPS. Fyrir hljóð tracks, nota AAC Stereo eða Opus codecs með minimum bitrate af 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Leiðbeiningar til Producing og Hleður upp Vertical KuroStutt Myndbönd",
    "summary": "KuroStutt er powerful way fyrir höfundar til deila anime sakuga brot, meme compilations, eða tónlist snippets up til 60 sekúndur langt í vertical format.",
    "notes": "KuroStutt automatically supports seamless looping spilun með gapless tónlist synchronization.",
    "steps": [
      {
        "title": "Prepare Vertical Myndband",
        "description": "Gera auðvitað þinn myndband hefur 9:16 vertical aspect ratio (1080x1920 upplausn) og duration ekki exceeding 60 sekúndur.",
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Sekúnda Limit"
        ]
      },
      {
        "title": "Hlaða upp via Búa til Stuttmyndbönd Valmynd",
        "description": "Smella Bæta við (+) hnappur á main navigation bar, þá velja Búa til KuroStutt.",
        "keywords": [
          "Bæta við (+) Hnappur",
          "KuroStutt"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include #KuroStutt hashtag og anime flokkur í lýsing því þinn myndband er recommended á áhorfendur' Stuttmyndbönd feeds.",
        "keywords": [
          "#KuroStutt",
          "Stuttmyndbönd Straumur",
          "Anime Flokkur"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Leiðbeiningar til Creating og Stilling Eye-Catching Anime Thumbnails",
    "summary": "smámynd er fyrsta element prospective áhorfendur sjá á heim straumur. Hátt-gæði thumbnails eru proven til boost þinn video's smella-through rate (CTR).",
    "notes": "Avoid lágt-upplausn myndir eða overly lítið text því thumbnails remain crisp og legible á smartphone screens.",
    "steps": [
      {
        "title": "Prepare Hátt-Gæði Mynd Skrá",
        "description": "Búa til 1280x720 pixel mynd (16:9 aspect ratio) undir 5 MB í PNG eða WebP format.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": "Hlaða upp Mynd í Studio Form",
        "description": "Í myndband hlaða upp nánar step, smella Hlaða upp Sérsniðið Smámynd area og velja mynd frá þinn tæki geymsla.",
        "keywords": [
          "Sérsniðið Smámynd",
          "Studio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy fyrir Anime Myndband Titles, Flokkur Merki, og Descriptions",
    "summary": "Using accurate anime leitarorð í titles og merki helps KuroTúba algorithm recommend þinn vinna til hægri áhorfendur.",
    "notes": "Nota lýsing til listi höfundur social tenglar, bakgrunnur tónlist credits, og chapter timestamps.",
    "steps": [
      {
        "title": "Skrifa Informative Titill",
        "description": "Include anime titill, þáttur number eða myndband þema, og visual gæði merki such sem [60FPS] eða [Anime MV].",
        "keywords": [
          "Informative Titill",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Velja Relevant Flokkur",
        "description": "Velja appropriate primary flokkur (Tónlist, Anime MV, Leikir, Kennsluefni, eða Exploration) frá flokkur dropdown valmynd.",
        "keywords": [
          "Primary Flokkur",
          "Anime MV",
          "Tónlist"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Copyright Reglur, Bakgrunnur Tónlist Licensing, og ContentID Kerfi",
    "summary": "KuroTúba upholds intellectual property vernd fyrir anime studio licensors og tónlist composers worldwide.",
    "notes": "ContentID copyright claim mun ekki restrict spilun af þinn myndband unless rights holder submits specific takedown request.",
    "steps": [
      {
        "title": "Skil Fair Nota Stefna",
        "description": "AMVs (Anime Tónlist Myndbönd), umsagnir, og visual analyses eru leyft sem langt sem þeir contain creative transformation og gera ekki re-hlaða upp fullt anime þættir án leyfi.",
        "keywords": [
          "Fair Nota",
          "Creative Transformation",
          "Copyright"
        ]
      },
      {
        "title": "Automated ContentID Scan",
        "description": "Þegar myndband er uploaded, KuroTúba's ContentID scanner matches hljóð against okkar licensing database. Ef officially licensed tónlist er detected, automatic copyright claim er deilt með rights holder.",
        "keywords": [
          "ContentID",
          "Copyright Claim",
          "Tónlist License"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Automatically Scheduling Myndband Publish Dates og Times",
    "summary": "Hlaða upp multiple myndbönd yfir helgi og set automated release schedules því þinn rás stays consistent hver dagur.",
    "steps": [
      {
        "title": "Opið Visibility Step Á meðan Hleður upp",
        "description": "Í Studio Hlaða upp Myndband form, proceed til final Visibility stage.",
        "keywords": [
          "Publish Schedule",
          "Visibility"
        ]
      },
      {
        "title": "Set Dagsetning, Tími, og Tími Svæði",
        "description": "Velja Schedule option, set dagsetning og optimal release klukkustund fyrir þinn áhorfendur, þá smella Vista Schedule.",
        "keywords": [
          "Auto Publish",
          "Studio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Stilling Up Frumsýning fyrir Tónlist Myndband Releases eða Sérstakt Þættir",
    "summary": "Frumsýning pairs nýtt myndband launch með búa spjall og cinematic countdown, turning release into deilt theater viðburður með þinn samfélag.",
    "steps": [
      {
        "title": "Schedule Myndband og Check Set sem Frumsýning",
        "description": "Í hlaða upp Visibility valmynd, velja Schedule og check Set sem Frumsýning box.",
        "keywords": [
          "Set Frumsýning",
          "Countdown"
        ]
      },
      {
        "title": "Velja Countdown Þema og Deila Tengill",
        "description": "Velja 2-mínúta visual countdown þema og deila horfa síða tengill áður en viðburður begins.",
        "keywords": [
          "Countdown Þema",
          "Horfa Síða"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Hleður upp Multi-Tungumál Texti Skrár í SRT, VTT, eða ASS Format",
    "summary": "Stuðningur alþjóðlegt audiences af attaching multiple texti skrár translated into öðruvísi tungumál.",
    "steps": [
      {
        "title": "Opið Textar Valmynd í Studio Myndband Nánar",
        "description": "Fara til Höfundur Studio > Efni, velja desired myndband, og smella Textar flipi.",
        "keywords": [
          "Hlaða upp SRT",
          "ASS Texti",
          "VTT"
        ]
      },
      {
        "title": "Bæta við Tungumál og Hlaða upp Text Skrá",
        "description": "Smella Bæta við Tungumál, velja target tungumál, og hlaða upp tími-samstillt.srt eða.vtt skrá.",
        "keywords": [
          "Multi-Tungumál",
          "Tími Samstilla"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Myndband Chapters (Timestamps) í Descriptions fyrir Auðvelt Navigation",
    "summary": "Adding sequential timestamps í myndband lýsing automatically splits spilari scrubber into clean chapter segments.",
    "steps": [
      {
        "title": "Byrja Timestamp Listi hjá 00:00",
        "description": "Í Studio myndband lýsing box, byrja fyrsta listi line með 00:00 followed af opening chapter titill.",
        "keywords": [
          "00:00",
          "Myndband Chapters"
        ]
      },
      {
        "title": "Include hjá Minnst Þrír Sequential Timestamps",
        "description": "Ensure hver chapter er hjá minnst 10 sekúndur langt og listed í ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Order",
          "Myndband Lýsing"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring Enda Screens til Recommend Næsta Myndbönd",
    "summary": "Nota final 5 til 20 sekúndur af myndband til display Gerast áskrifandi hnappur along með tenglar til þinn annað spilunarlistar eða myndbönd.",
    "steps": [
      {
        "title": "Opið Enda Skjár Editor í Studio",
        "description": "Velja myndband hjá minnst 25 sekúndur langt í Höfundur Studio, þá opið Editor > Enda Skjár.",
        "keywords": [
          "Enda Skjár",
          "Outro Cards"
        ]
      },
      {
        "title": "Bæta við Myndband, Spilunarlisti, eða Gerast áskrifandi Elements",
        "description": "Velja í boði template uppsetning, adjust spjald positions, og smella Vista.",
        "keywords": [
          "Gerast áskrifandi Element",
          "Spjald Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Stilling Rás Forsýning fyrir Nýtt Visitors",
    "summary": "Automatically showcase introduction myndband eða þinn best vinna hjá mjög efst af þinn rás síða.",
    "steps": [
      {
        "title": "Opið Rás Customization í Studio",
        "description": "Fara til Höfundur Studio > Customization > Uppsetning.",
        "keywords": [
          "Rás Forsýning",
          "Rás Uppsetning"
        ]
      },
      {
        "title": "Velja Forsýning og Featured Myndband fyrir Áskrifendur",
        "description": "Assign einn myndband fyrir non-áskrifandi visitors og einn nýlegur highlight myndband fyrir returning áskrifendur.",
        "keywords": [
          "Nýtt Visitors",
          "Returning Subscribers"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Í bið eða Incomplete Myndband Hlaða upp Drafts",
    "summary": "Myndbönd ennþá hleður upp eða missing nauðsynlegt metadata eru automatically vistað sem Drafts þar til þú eru tilbúið til publish þau.",
    "steps": [
      {
        "title": "Aðgangur Drafts Sía í Efni",
        "description": "Opið Höfundur Studio > Efni og sía visibility staða til Drafts.",
        "keywords": [
          "Hlaða upp Drafts",
          "Efni Staða"
        ]
      },
      {
        "title": "Halda áfram Editing eða Eyða Drafts",
        "description": "Smella drög titill til ljúka filling í lýsing, smámynd, og publication schedule.",
        "keywords": [
          "Klára Metadata",
          "Eyða Draft"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Updating Titles, Descriptions, og Thumbnails Eftir Publishing",
    "summary": "Optimize metadata eða próf uppfært thumbnails whenever published video's smella-through rate hefur herbergi til vaxa.",
    "steps": [
      {
        "title": "Velja Myndband frá Studio Efni Listi",
        "description": "Opið Höfundur Studio > Efni og smella Breyta (pencil) tákn á target myndband.",
        "keywords": [
          "Breyta Myndband",
          "CTR Optimization"
        ]
      },
      {
        "title": "Uppfærsla Metadata og Smella Vista",
        "description": "Swap smámynd mynd eða refine titill, þá smella Vista í efst-hægri corner. Changes apply án resetting skoða counts.",
        "keywords": [
          "Breyta Smámynd",
          "Vista Changes"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Byrja, Miðja, eða Enda Myndband Segments via Studio Editor",
    "summary": "Fjarlægja overly langt waiting screens eða færsla-livestream mistakes án having til eyða og re-hlaða upp þinn myndband.",
    "steps": [
      {
        "title": "Opið Trim & Klippa Tool í Studio",
        "description": "Fara til myndband nánar í Höfundur Studio og velja Editor > Trim & Klippa.",
        "keywords": [
          "Trim & Klippa",
          "Myndband Editor"
        ]
      },
      {
        "title": "Mark Ranges til Fjarlægja og Process",
        "description": "Drag blue trim handles eða búa til miðja splits, preview niðurstaða, og smella Vista til reprocess á server.",
        "keywords": [
          "Miðja Klippa",
          "Server Processing"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Age Restrictions (18+) og Áhorfendur Labeling",
    "summary": "Ensure mature-themed anime, intense horror, eða graphic action scenes eru labeled accurately fyrir samfélag compliance.",
    "steps": [
      {
        "title": "Opið Áhorfendur Kafli í Hlaða upp Nánar",
        "description": "Í Studio hlaða upp/breyta form, scroll down til Áhorfendur & Age Restriction kafli.",
        "keywords": [
          "Age Restriction",
          "18+ Efni"
        ]
      },
      {
        "title": "Velja Mature Áhorfendur Aðeins",
        "description": "Virkja option til restrict þinn myndband til áhorfendur aged 18 og yfir þegar appropriate.",
        "keywords": [
          "Samfélag Compliance",
          "Age Sía"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Greitt Promotion og Sponsorship Disclosure Labels",
    "summary": "Áhorfandi transparency er nauðsynlegt whenever þinn myndband includes greitt product umsagnir, leikur sponsorships, eða endorsements.",
    "steps": [
      {
        "title": "Opið Íþróað Options í Myndband Nánar",
        "description": "Opið Breyta Myndband síða í Studio og smella Sýna Meira.",
        "keywords": [
          "Greitt Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Check Minn Myndband Contains Greitt Promotion",
        "description": "Virkja disclosure checkbox því brief notice borði appears hjá byrja af spilun.",
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding Áhorf, Horfa Tími, og Áskrifandi Growth Analytics Dashboard",
    "summary": "Track þinn rás growth í real tími through key metric charts í Höfundur Studio dashboard.",
    "steps": [
      {
        "title": "Opið Analytics Flipi í Höfundur Studio",
        "description": "Smella Analytics valmynd á þinn rás til skoða 28-dagur performance overview.",
        "keywords": [
          "Rás Analytics",
          "Horfa Klukkustundir"
        ]
      },
      {
        "title": "Compare 7, 28, eða 90-Dagur Ranges",
        "description": "Nota dagsetning-range picker í efst-hægri corner til evaluate hvernig hver hlaða upp drives áskrifandi spikes.",
        "keywords": [
          "Key Metrics",
          "Subscriber Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Reading Áhorfendur Retention Graphs og Drop-off Stig",
    "summary": "retention curve highlights exact sekúndur þar sem áhorfendur sleppa ahead, replay, eða fara þinn myndband.",
    "steps": [
      {
        "title": "Velja Specific Myndband í Analytics",
        "description": "Opið Analytics > Efni og velja fullt-length myndband til inspect retention nánar.",
        "keywords": [
          "Retention Graph",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks og Valleys á Chart",
        "description": "Smella spike stig til spot mest replayed scenes og improve kaflar þar sem áhorfendur commonly drop off.",
        "keywords": [
          "Peak Moments",
          "Efni Umsögn"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Áhorfendur Demographics og Virkt Áhorfandi Klukkustundir",
    "summary": "Læra age brackets, geographic svæði, og peak klukkustundir þegar þinn áskrifendur eru mest virkt á KuroTúba.",
    "steps": [
      {
        "title": "Opið Áhorfendur Sub-flipi í Analytics",
        "description": "Á Höfundur Studio Analytics síða, skipta efst flipi til Áhorfendur.",
        "keywords": [
          "Áhorfendur Demographics",
          "Virkt Klukkustundir"
        ]
      },
      {
        "title": "Umsögn Áhorfandi Virkt Times Heatmap",
        "description": "Líta hjá darkest purple bars á \"Þegar Your Viewers Eru on KuroTube\"chart til velja optimal hlaða upp times.",
        "keywords": [
          "Heatmap",
          "Optimal Hlaða upp Schedule"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Rás Analytics Tilkynningar sem CSV og Spreadsheets",
    "summary": "Sækja klára myndband performance tables fyrir sponsor decks eða production lið archives.",
    "steps": [
      {
        "title": "Slá inn Studio Analytics Íþróað Mode",
        "description": "Opið Analytics í Höfundur Studio og velja Skoða Meira / Íþróað Mode.",
        "keywords": [
          "CSV Flytja út",
          "Sponsor Tilkynna"
        ]
      },
      {
        "title": "Smella Flytja út Tákn í Efst Hægri",
        "description": "Velja CSV (.csv) format til sækja per-myndband metric breakdowns fyrir þinn valið dagsetning range.",
        "keywords": [
          "Myndband Metrics",
          "Sækja Tilkynna"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Starting Búa Streymi fyrir Gameplay eða Drawing Sessions",
    "summary": "Interact búa með anime aðdáandi samfélag through búa streams up til 1080p 60FPS.",
    "prerequisites": "Staðfest reikningur með nei virkt leiðbeining strikes í past 90 dagar.",
    "steps": [
      {
        "title": "Opið Fara Búa frá Búa til (+) Hnappur",
        "description": "Smella Bæta við (+) hnappur og velja Fara Búa, eða configure þinn Streymi Key frá Studio dashboard.",
        "keywords": [
          "Búa Streymi",
          "Streymi Key"
        ]
      },
      {
        "title": "Configure Titill, Flokkur, og RTMP Software",
        "description": "Afrita Server URL og Streymi Key into OBS Studio eða velja þinn farsími myndavél til fara búa immediately.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS Búa"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Lágt Latency fyrir Búa Streymi",
    "summary": "Minimize delay between þinn mic hljóð og áhorfandi responses í Búa Spjall til undir 2 sekúndur.",
    "steps": [
      {
        "title": "Opið Búa Control Herbergi í Studio",
        "description": "Áður en pressing Fara Búa, scroll til Streymi Stillingar í Búa Control Herbergi.",
        "keywords": [
          "Ultra-Lágt Latency",
          "Búa Control Herbergi"
        ]
      },
      {
        "title": "Velja Ultra-Lágt Latency Option",
        "description": "Velja Ultra-Lágt Latency fyrir snappy real-tími spjall interaction, eða Eðlilegt Latency ef prioritizing 4K visual sharpness.",
        "keywords": [
          "Hratt Response",
          "Beint spjall"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Automatic VOD Archives Eftir Búa Streymi Ends",
    "summary": "Vista búa streymi recordings sem VOD myndbönd því áhorfendur hver missed útsending getur horfa á demand.",
    "steps": [
      {
        "title": "Set Færsla-Streymi Geyma til Opinbert eða Unlisted",
        "description": "Í Búa Control Herbergi, set færsla-streymi visibility til Unlisted ef þú plan til trim intro áður en making það opinbert.",
        "keywords": [
          "VOD Archive",
          "Færsla-Búa"
        ]
      },
      {
        "title": "Bíða fyrir Spjall Replay Processing",
        "description": "Búa spjall logs automatically samstilla með VOD replay within fáir mínútur eftir útsending ends.",
        "keywords": [
          "Spjall Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing Erroneous ContentID Copyright Claim",
    "summary": "Ef þinn myndband uses royalty-ókeypis eða properly licensed hljóð ennþá receives inaccurate claim, submit dispute directly í Studio.",
    "steps": [
      {
        "title": "Opið Claim Nánar á Affected Myndband",
        "description": "Í Höfundur Studio > Efni, smella Copyright Claim badge í Restrictions dálkur og velja Skoða Nánar.",
        "keywords": [
          "ContentID Dispute",
          "Claim Appeal"
        ]
      },
      {
        "title": "Velja Dispute Reason og Attach License",
        "description": "Velja \"I hold an official license\"eða \"Original work\", attach þinn license proof code, og submit.",
        "keywords": [
          "License Proof",
          "Royalty-Ókeypis"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Copyright Strikes vs. Standard Claims",
    "summary": "Skil löglegt implications og recovery steps ef þinn rás receives formal copyright takedown strike.",
    "steps": [
      {
        "title": "Check Strikes Spjald í Studio Dashboard",
        "description": "Opið Höfundur Studio Dashboard til check fyrir einhver virkt strikes og þeirra expiration dates.",
        "keywords": [
          "Copyright Strike",
          "Virkt Strike"
        ]
      },
      {
        "title": "Klára Copyright Skóli eða Request Retraction",
        "description": "Strikes síðasta 90 dagar eða getur vera hreinsað sooner ef claimant retracts notice eða appeal er upheld.",
        "keywords": [
          "90 Dagar",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Using KuroTúba Royalty-Ókeypis Hljóð Safn (KuroAudio Safn)",
    "summary": "Sækja hundreds af ókeypis lo-fi instrumentals, anime orchestral tracks, og hljóð effects með zero copyright claim worries.",
    "steps": [
      {
        "title": "Opið Hljóð Safn í Höfundur Studio",
        "description": "Opið Höfundur Studio og velja tónlist athugasemd tákn (Hljóð Safn) frá navigation valmynd.",
        "keywords": [
          "KuroAudio Library",
          "Royalty-Ókeypis"
        ]
      },
      {
        "title": "Sía af Mood og Sækja Tracks",
        "description": "Sía af genre, tempo, eða mood, preview track, og sækja hátt-gæði WAV eða MP3 hljóð skrár.",
        "keywords": [
          "Anime Lo-fi",
          "Hljóð Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Using Sjálfgefið Lýsing Templates til Hraði Up Upphleðslur",
    "summary": "Set sjálfgefið text such sem donation tenglar, gear credits, og standard hashtags til pre-fill á hver nýtt myndband hlaða upp.",
    "steps": [
      {
        "title": "Fara til Studio Stillingar > Hlaða upp Defaults",
        "description": "Opið Höfundur Studio > Stillingar (gear tákn) og velja Hlaða upp Defaults flipi.",
        "keywords": [
          "Hlaða upp Defaults",
          "Lýsing Template"
        ]
      },
      {
        "title": "Vista Sjálfgefið Lýsing og Visibility",
        "description": "Fill í þinn lýsing boilerplate, velja þinn sjálfgefið flokkur og tungumál, þá smella Vista.",
        "keywords": [
          "Sjálfgefið Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Upplýsingar Cards Meðan á Myndband Spilun",
    "summary": "Sýna subtle floating tengill í efst-hægri corner af myndband whenever þú reference fyrri þáttur eða related spilunarlisti.",
    "steps": [
      {
        "title": "Velja Cards í Studio Myndband Editor",
        "description": "Opið myndband nánar > Editor > Upplýsingar Cards.",
        "keywords": [
          "Upplýsingar Cards",
          "Floating Tenglar"
        ]
      },
      {
        "title": "Set Appearance Timestamp og Linked Efni",
        "description": "Hreyfa playhead til exact moment þú mention reference, velja Myndband eða Spilunarlisti, og vista.",
        "keywords": [
          "Trigger Timestamp",
          "Myndband Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Creating Rás Kaflar til Organize Þinn Rás Heim",
    "summary": "Keep þinn rás homepage neatly organized með dedicated shelves fyrir Anime MVs, KuroStutt, Vinsæll Þáttaröð, og Nýjasta Upphleðslur.",
    "steps": [
      {
        "title": "Opið Uppsetning Customization í Studio",
        "description": "Navigate til Höfundur Studio > Customization > Uppsetning > Featured Kaflar.",
        "keywords": [
          "Kaflar",
          "Rás Heim"
        ]
      },
      {
        "title": "Bæta við og Reorder Efni Shelves",
        "description": "Smella Bæta við Kafli, velja flokkur eða spilunarlisti, þá drag handle til rearrange röð order.",
        "keywords": [
          "Reorder Rows",
          "Featured Spilunarlistar"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Myndband Visibility: Opinbert, Unlisted, og Einka",
    "summary": "Veit þegar til nota Unlisted fyrir tengill-aðeins previews versus Einka fyrir internal rás archives.",
    "steps": [
      {
        "title": "Velja Visibility Staða Þegar Hleður upp eða Editing",
        "description": "Opið Visibility dropdown á myndband nánar síða inside Höfundur Studio.",
        "keywords": [
          "Opinbert",
          "Unlisted",
          "Einka"
        ]
      },
      {
        "title": "Apply Visibility Það Fits Þinn Needs",
        "description": "Velja Opinbert fyrir leita discovery, Unlisted fyrir tengill-deilt client previews, eða Einka því aðeins þinn reikningur getur skoða það.",
        "keywords": [
          "Unlisted",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Leiðbeiningar til Using Danmaku (Real-Tími Floating Skjár Athugasemdir)",
    "summary": "Danmaku lets áhorfandi athugasemdir glide directly across myndband frame hjá exact timestamps, creating exciting deilt horfa-partý atmosphere.",
    "notes": "Danmaku athugasemdir eru moderated automatically til prevent profanity eða ruslpóstur frá obstructing myndband.",
    "steps": [
      {
        "title": "Turn Á Danmaku Skjár Overlay",
        "description": "Smella Danmaku speech-bubble tákn á neðst spilari bar til sýna eða fela floating athugasemdir.",
        "keywords": [
          "Danmaku Rofi",
          "Floating Athugasemdir",
          "Spilari Bar"
        ]
      },
      {
        "title": "Senda Þinn Danmaku Athugasemd",
        "description": "Slá inn þinn skilaboð eða reaction í Danmaku input field below myndband og smella Senda. Þinn athugasemd scrolls across hjá það exact timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Tími Reaction",
          "Myndband Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density og Hraði",
        "description": "Fara til Stillingar > Danmaku Stillingar til configure text opacity, scroll hraði, og maximum sýnilegt rows.",
        "keywords": [
          "Text Opacity",
          "Scroll Speed",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Athugasemd Moderation, Spoiler Merki, og Profanity Filtering",
    "summary": "Höfundar hafa fullt control til keep athugasemd kaflar clean, welcoming, og ókeypis frá unwanted anime spoilers.",
    "notes": "Áhorfendur getur líka fela [SPOILER]-tagged athugasemdir af enabling anti-spoiler vernd í þeirra prófíll stillingar.",
    "steps": [
      {
        "title": "Opið Höfundur Samfélag Stillingar",
        "description": "Fara til KuroCreator Studio > Stillingar > Samfélag Síur.",
        "keywords": [
          "KuroCreator Studio",
          "Samfélag Síur"
        ]
      },
      {
        "title": "Bæta við Lokað á Words",
        "description": "Bæta við character spoiler leitarorð eða óviðeigandi skilmálar til automatic blocklist.",
        "keywords": [
          "Lokað á Words",
          "Spoiler Sía",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Athugasemdir, Hata Speech, og Ruslpóstur",
    "summary": "KuroTúba er built á mutual respect. Notendur getur tilkynna áreitni, scams, eða hata speech fyrir prompt moderation.",
    "notes": "Reporter identities remain strictly confidential og eru aldrei disclosed til tilkynnt reikningur.",
    "steps": [
      {
        "title": "Opið Valmynd á Target Athugasemd",
        "description": "Smella vertical þrír-dot tákn beside athugasemd þú vilja til tilkynna.",
        "keywords": [
          "Þrír Dots",
          "Athugasemd Valmynd"
        ]
      },
      {
        "title": "Velja Tilkynna Reason",
        "description": "Velja infringement flokkur: Ruslpóstur eða Svindl, Hata Speech, Unmarked Spoiler, eða Áreitni.",
        "keywords": [
          "Tilkynna Reason",
          "Ruslpóstur",
          "Hata Speech"
        ]
      },
      {
        "title": "Submit Tilkynna til Moderators",
        "description": "Smella Submit Tilkynna. KuroTúba moderators umsögn og taka action within 24 klukkustundir.",
        "keywords": [
          "Submit Tilkynna",
          "KuroTeam Moderation"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning Efst Athugasemd á Þinn Rás Myndband",
    "summary": "Höfundar getur pin mikilvægt athugasemd hjá efst af þráður fyrir corrections, inneign tenglar, eða tilkynningar.",
    "steps": [
      {
        "title": "Locate Athugasemd til Pin",
        "description": "Opið athugasemd þráður á þinn rás myndband og smella þrír-dot tákn beside athugasemd.",
        "keywords": [
          "Pin Athugasemd",
          "Efst Athugasemd"
        ]
      },
      {
        "title": "Velja Pin",
        "description": "Staðfesta pinning. Aðeins einn athugasemd getur vera pinned per myndband hjá tími.",
        "keywords": [
          "Efst Athugasemd",
          "Staðfesta"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Giving Höfundur Heart og Replying til Áhorfendur",
    "summary": "Highlight frábært áhorfandi athugasemdir using Höfundur Heart badge featuring þinn rás forsíðamynd.",
    "steps": [
      {
        "title": "Smella Heart Tákn Undir Áhorfandi Athugasemd",
        "description": "Á meðan signed í sem rás owner, smella heart tákn næsta til thumbs-up hnappur.",
        "keywords": [
          "Höfundur Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Tilkynning til Áhorfandi",
        "description": "commenter receives tilkynning showing þeirra athugasemd var hearted af höfundur.",
        "keywords": [
          "Heart Tilkynning",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Creating Text, Mynd, og GIF Færslur í Þinn Rás Samfélag Flipi",
    "summary": "Deila behind--scenes uppfærslur, artwork sketches, eða memes með áskrifendur án hleður upp fullt myndband.",
    "steps": [
      {
        "title": "Opið Samfélag Flipi á Þinn Rás",
        "description": "Opið Þinn Rás, skipta til Samfélag flipi, og smella Búa til Færsla.",
        "keywords": [
          "Samfélag Flipi",
          "GIF Færslur"
        ]
      },
      {
        "title": "Attach Myndir eða GIFs og Publish",
        "description": "Skrifa þinn uppfærsla, attach up til 5 myndir eða animated GIFs, og smella Færsla.",
        "keywords": [
          "Samfélag Myndir",
          "Rás Uppfærslur"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Running Text og Mynd Kannanir í Samfélag Flipi",
    "summary": "Let þinn áhorfendur atkvæði á hver anime titill þú ætti umsögn næsta með instant kannanir.",
    "steps": [
      {
        "title": "Velja Könnun Mode í Samfélag Composer",
        "description": "Á þinn rás Samfélag flipi, smella Könnun tákn í neðst verkfærastika.",
        "keywords": [
          "Samfélag Könnun",
          "Kosning"
        ]
      },
      {
        "title": "Bæta við 2 til 5 Options og Publish",
        "description": "Slá inn þinn spurning og up til 5 choices (með valfrjálst myndir), þá smella Færsla.",
        "keywords": [
          "Mynd Könnun",
          "Svara Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Enabling Hægt Mode í Búa Spjall",
    "summary": "Prevent spjall flooding þegar thousands af áhorfendur tala simultaneously af adding cooldown between skilaboð.",
    "steps": [
      {
        "title": "Opið Spjall Stillingar í Búa Control Herbergi",
        "description": "Í Búa Streymi eða Frumsýning controls, smella gear tákn inside Búa Spjall spjald.",
        "keywords": [
          "Hægt Mode",
          "Beint spjall"
        ]
      },
      {
        "title": "Velja Cooldown Interval í Sekúndur",
        "description": "Turn á Hægt Mode og velja 5s, 15s, 30s, eða 60s between skilaboð.",
        "keywords": [
          "Skilaboð Interval",
          "Búa Moderation"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Enabling Áskrifendur-Aðeins Búa Spjall",
    "summary": "Keep búa conversations focused og varið frá ruslpóstur bots af restricting spjall til rás áskrifendur.",
    "steps": [
      {
        "title": "Opið Búa Spjall Participant Stillingar",
        "description": "Smella þrír-dot valmynd hjá efst af búa spjall box meðan á streymi.",
        "keywords": [
          "Subscribers Aðeins",
          "Anti-Bot"
        ]
      },
      {
        "title": "Turn Á Áskrifendur-Aðeins Mode & Minimum Duration",
        "description": "Velja Áskrifendur Aðeins og set minimum áskrift age (such sem 10 mínútur eða 1 dagur).",
        "keywords": [
          "Áskrift Requirement",
          "Managed Spjall"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Samfélag Moderators til Supervise Búa Spjall",
    "summary": "Grant traust samfélag meðlimir leyfi til fjarlægja regla-breaking skilaboð eða timeout spammers.",
    "steps": [
      {
        "title": "Bæta við Notandi Handle til Moderator Listi",
        "description": "Fara til Höfundur Studio > Stillingar > Samfélag > Moderators.",
        "keywords": [
          "Spjall Moderator",
          "Wrench Tákn"
        ]
      },
      {
        "title": "Velja Standard eða Managing Moderator",
        "description": "Líma þeirra rás URL eða @handle. Moderators display sérstakt blue badge beside þeirra nafn í búa spjall.",
        "keywords": [
          "Moderator Badge",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Using [SPOILER] Merki og Þáttur Umræða Etiquette",
    "summary": "Protect áhorfendur hver hafa ekki watched nýjasta þáttur ennþá af marking plot nánar með spoiler merki.",
    "steps": [
      {
        "title": "Byrja Athugasemdir með [SPOILER] Merki",
        "description": "Slá inn [SPOILER] hjá beginning af þinn athugasemd áður en writing nýlegur anime eða manga plot nánar.",
        "keywords": [
          "Spoiler Merki",
          "Samfélag Etiquette"
        ]
      },
      {
        "title": "Text Automatically Blurs Þar til Tapped",
        "description": "Þinn athugasemd renders behind smella-til-reveal overlay því áhorfendur eru ekki spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Smella til Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Enabling Persónulegt Anti-Spoiler Vernd í Athugasemdir & Danmaku",
    "summary": "Automatically fela spoiler-tagged athugasemdir og lokað á leitarorð á meðan catching up á ongoing anime þáttaröð.",
    "steps": [
      {
        "title": "Opið Persónuvernd & Samfélag Stillingar",
        "description": "Fara til Stillingar > Persónuvernd & Gögn > Anti-Spoiler Sía.",
        "keywords": [
          "Anti-Spoiler",
          "Áhorfandi Vernd"
        ]
      },
      {
        "title": "Turn Á Spoiler-Ókeypis Mode",
        "description": "Skipta á Fela Spoiler Athugasemdir því risky remarks vera collapsed unless þú velja til reveal þau.",
        "keywords": [
          "Fela Spoilers",
          "Collapsed Athugasemdir"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Adding Interactive Timestamps Inside Athugasemdir",
    "summary": "Tengill exact scene times í þinn athugasemdir því readers getur hoppa straight til það moment í einn smella.",
    "steps": [
      {
        "title": "Slá inn MM:SS Tími Format í Þinn Athugasemd",
        "description": "Skrifa timestamps líkar við 03:45 eða 12:08 inside þinn athugasemd text.",
        "keywords": [
          "Athugasemd Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Færsla til Convert into Clickable Blue Tenglar",
        "description": "KuroTúba turns timestamps into clickable blue seek tenglar fyrir myndband spilari.",
        "keywords": [
          "Blue Tengill",
          "Hoppa Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, og Strikethrough Text í Athugasemdir",
    "summary": "Highlight key stig í anime umsagnir eða dialogue quotes using einfalt text formatting syntax.",
    "steps": [
      {
        "title": "Wrap Words með Formatting Symbols",
        "description": "Wrap text með asterisks (*bold*), underscores (_italic_), eða hyphens (-strikethrough-).",
        "keywords": [
          "Text Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Færsla og Verify Rendered Stíll",
        "description": "Einu sinni posted, þinn athugasemd displays með applied formatting.",
        "keywords": [
          "Athugasemd Stíll",
          "Umsögn"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Út og Hiding Notendur Frá Þinn Rás",
    "summary": "Keep umræður peaceful af hiding disruptive notendur því þeirra athugasemdir nei lengri appear á þinn myndbönd.",
    "steps": [
      {
        "title": "Smella Þrír Dots á Disruptive Athugasemd",
        "description": "Opið options næsta til notandi sending ruslpóstur eða insults.",
        "keywords": [
          "Loka á Notandi",
          "Fela Notandi"
        ]
      },
      {
        "title": "Velja Fela Notandi frá Rás",
        "description": "Velja Fela Notandi frá Rás. Þeirra future athugasemdir vera ósýnilegt til annað áhorfendur á þinn myndbönd.",
        "keywords": [
          "Rás Fela",
          "Samfélag Öryggi"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Sending Tako Maskot Expression Stickers í Búa Spjall & Athugasemdir",
    "summary": "Sýna þinn enthusiasm using official animated stickers af Tako, sætt blue maskot, með 12 expressions.",
    "steps": [
      {
        "title": "Smella Sticker Tákn í Skilaboð Input Box",
        "description": "Inside athugasemd eða Búa Spjall bar, smella sticker tákn á hægri hlið.",
        "keywords": [
          "Tako Stickers",
          "Maskot Expressions"
        ]
      },
      {
        "title": "Velja Tako Sticker og Senda",
        "description": "Velja expressions such sem Ást, Spenntur, Thumbs-Up, eða Hissa til drop þau into spjall.",
        "keywords": [
          "Tako Chibi",
          "Beint spjall"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Höfundar eða Notendur með @handle Merki",
    "summary": "Merki vinir eða höfundar í umræður því þeir móttaka direct svara tilkynningar.",
    "steps": [
      {
        "title": "Slá inn @ Followed af Handle Nafn",
        "description": "Á meðan composing athugasemd eða svara, slá inn @ followed af fyrsta letters af notandanafn.",
        "keywords": [
          "Mention",
          "@handle"
        ]
      },
      {
        "title": "Velja Reikningur frá Autocomplete",
        "description": "Smella matching reikningur í popup listi til tengill mention tilkynning properly.",
        "keywords": [
          "Autocomplete",
          "Merki Tilkynning"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Litir og Skjár Position (Efst/Neðst)",
    "summary": "Stíll þinn Danmaku skilaboð sem pinned efst/neðst textar fyrir þýðing notes eða sérstakt reactions.",
    "steps": [
      {
        "title": "Smella Palette Tákn Beside Danmaku Input",
        "description": "Þegar typing Danmaku athugasemd below spilari, smella litur palette tákn.",
        "keywords": [
          "Danmaku Litir",
          "Text Position"
        ]
      },
      {
        "title": "Velja Litur og Display Mode",
        "description": "Velja text litur (white, cyan, sakura, gold) og velja Scroll, Fixed Efst, eða Fixed Neðst mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Display Mode"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Athugasemdir Held fyrir Umsögn í Höfundur Studio",
    "summary": "Athugasemdir containing suspicious tenglar eða sensitive skilmálar eru held þar til þú approve eða fjarlægja þau.",
    "steps": [
      {
        "title": "Opið Athugasemdir í Höfundur Studio",
        "description": "Fara til Höfundur Studio > Samfélag > Held fyrir Umsögn flipi.",
        "keywords": [
          "Held fyrir Umsögn",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Eyða, eða Mark sem Ruslpóstur",
        "description": "Smella checkmark til publish athugasemd eða rusl tákn til fjarlægja það permanently.",
        "keywords": [
          "Approve Athugasemd",
          "Eyða Ruslpóstur"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Enabling eða Disabling Athugasemdir á Specific Myndbönd",
    "summary": "Höfundar getur gera hlé athugasemdir á individual myndband eða require approval áður en publishing.",
    "steps": [
      {
        "title": "Opið Myndband Nánar í Studio",
        "description": "Velja target myndband í Höfundur Studio > Efni og opið Athugasemdir & Einkunnir.",
        "keywords": [
          "Slökkva Athugasemdir",
          "Strict Moderation"
        ]
      },
      {
        "title": "Velja Athugasemd Visibility Stefna",
        "description": "Velja Allow Allt, Hold Potentially Óviðeigandi Athugasemdir, Hold Allt, eða Slökkva Athugasemdir.",
        "keywords": [
          "Hold Allt",
          "Myndband Stillingar"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sorting Athugasemdir af Efst eða Nýjasta Fyrsta",
    "summary": "Skipta athugasemd sorting til lesa efst-voted umræður eða monitor freshest búa reactions chronologically.",
    "steps": [
      {
        "title": "Smella Raða Af í Athugasemd Haus",
        "description": "Below myndband spilari, smella Raða tákn beside Athugasemdir heading.",
        "keywords": [
          "Raða Athugasemdir",
          "Efst vs Nýjasta"
        ]
      },
      {
        "title": "Velja Efst Athugasemdir eða Nýjasta Fyrsta",
        "description": "Velja Nýjasta Fyrsta til skoða incoming athugasemdir í reverse chronological order.",
        "keywords": [
          "Chronological",
          "Efst Umræður"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Creating og Sharing 5–60 Sekúnda Myndband Brot",
    "summary": "Turn fyndið moments eða epic anime scenes into loopable 5–60 sekúnda shareable brot.",
    "steps": [
      {
        "title": "Smella Scissors (Brot) Hnappur Below Spilari",
        "description": "Á meðan watching myndband, scroll action röð beneath titill og smella Búa til Brot.",
        "keywords": [
          "Búa til Brot",
          "Epic Moment"
        ]
      },
      {
        "title": "Velja Tími Range, Bæta við Titill, og Deila",
        "description": "Set duration between 5 og 60 sekúndur, titill þinn brot, og smella Deila Brot.",
        "keywords": [
          "Brot Tengill",
          "60-Sekúnda Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "Hvernig Líkar við og Líkar ekki við Affect Recommendations",
    "summary": "Líkar við og Líkar ekki við signals tune þinn Heim recommendations á meðan providing einka höfundur endurgjöf.",
    "steps": [
      {
        "title": "Smella Thumbs Up til Vista til Líkaði við Myndbönd",
        "description": "Myndbönd þú líkar við eru automatically vistað til þinn Líkaði við Myndbönd spilunarlisti í Safn.",
        "keywords": [
          "Myndbönd sem þér líkaði við",
          "Líkar við Hnappur"
        ]
      },
      {
        "title": "Líkar ekki við Counts Remain Einka",
        "description": "Líkar ekki við counts remain einka fyrir höfundur evaluation í Studio og eru falið publicly.",
        "keywords": [
          "Einka Endurgjöf",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Athugasemd Svara og Samfélag Activity Tilkynningar",
    "summary": "Velja whether til móttaka alerts fyrir svör, mentions, eða samfélag kannanir frá áskrifandi rásir.",
    "steps": [
      {
        "title": "Opið Forrit Tilkynning Stillingar",
        "description": "Smella bell tákn, þá smella gear tákn á Tilkynningar síða.",
        "keywords": [
          "Svara Alerts",
          "Tilkynning Bell"
        ]
      },
      {
        "title": "Rofi Tilkynning Flokkar",
        "description": "Rofi Svör til minn athugasemdir, Mentions, og Samfélag Færslur sem desired.",
        "keywords": [
          "Mentions",
          "Samfélag Færslur"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Adding Sérsniðið Lokað á Words fyrir Búa Spjall Moderation",
    "summary": "Automatically sía external tenglar, gambling ruslpóstur, og profanity using rás-breitt blocklists.",
    "steps": [
      {
        "title": "Opið Lokað á Words í Samfélag Stillingar",
        "description": "Fara til Höfundur Studio > Stillingar > Samfélag > Automated Síur.",
        "keywords": [
          "Lokað á Words",
          "Automated Síur"
        ]
      },
      {
        "title": "Separate Leitarorð af Commas og Virkja Loka á Tenglar",
        "description": "Slá inn comma-separated lokað á skilmálar og virkja Loka á URLs í nýtt athugasemdir.",
        "keywords": [
          "Loka á URLs",
          "Anti-Ruslpóstur"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting Umsögn Ef Þinn Athugasemd Var Mistakenly Fjarlægt",
    "summary": "Ef respectful anime athugasemd var held due til false-positive leitarorð matching, þú getur submit það fyrir umsögn.",
    "steps": [
      {
        "title": "Check Athugasemd Removal Notice",
        "description": "Opið kerfi notice regarding held eða fjarlægt athugasemd og umsögn flagged part.",
        "keywords": [
          "Athugasemd Umsögn",
          "AI Sía"
        ]
      },
      {
        "title": "Submit Text Appeal til Samfélag Stuðningur",
        "description": "Nota Hjálpa Miðja hafa samband form undir Athugasemdir & Danmaku með snippet af þinn skilaboð.",
        "keywords": [
          "Athugasemd Appeal",
          "Hjálparmiðstöð"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding Minn KuroMynt Digital Gjaldmiðill og Exchange Rate",
    "summary": "KuroMynt er KuroTúba's official digital gjaldmiðill, fixed hjá 1 KuroMynt = Rp 1,000 (eða $0.10) fyrir höfundur stuðningur transactions.",
    "steps": [
      {
        "title": "Opið Minn KuroMynt Vasabi",
        "description": "Opið navigation Drawer eða Hliðarstika og velja Minn KuroMynt.",
        "keywords": [
          "Minn KuroMynt",
          "Exchange Rate"
        ]
      },
      {
        "title": "Monitor Virkt Staða og Monthly Saga",
        "description": "Á vasabi dashboard, skoða Samtals KuroMynt, Withdrawable Staða, og Staða Undir Umsögn.",
        "keywords": [
          "Samtals KuroMynt",
          "Withdrawable Staða"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Hvernig til Efst Up KuroMynt Bundles frá Vasabi Síða",
    "summary": "Efst up þinn KuroMynt staða með tiered bundles það include bonus mynt fyrir sending gjafir og subscribing til VIP rásir.",
    "steps": [
      {
        "title": "Smella Kaupa Mynt í Vasabi",
        "description": "Opið Minn KuroMynt síða og smella Kaupa Mynt hnappur.",
        "keywords": [
          "Efst Up",
          "Kaupa Mynt"
        ]
      },
      {
        "title": "Velja Mynt Bundle og Greiðsla Method",
        "description": "Velja þinn desired bundle, velja QRIS eða E-Vasabi greiðsla method, og staðfesta.",
        "keywords": [
          "Mynt Bundle",
          "Bonus KuroMynt"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Leiðbeiningar til Efst-Up Greiðslur Using Dynamic QRIS Codes",
    "summary": "KuroTúba's Dynamic QRIS kerfi generates unique QR code per transaction compatible með Indonesian banking apps og e-wallets.",
    "steps": [
      {
        "title": "Velja QRIS hjá Greiðsla",
        "description": "Í Efst Up greiðsla modal, velja QRIS til generate dynamic QR code með exact payable upphæð.",
        "keywords": [
          "Dynamic QRIS",
          "Scan QR"
        ]
      },
      {
        "title": "Scan eða Vista QR Mynd Áður en Expiration",
        "description": "Scan QR code using þinn farsími banking eða e-vasabi forrit within displayed greiðsla countdown.",
        "keywords": [
          "Mobile Banking",
          "Greiðsla Window"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Hvernig til Efst Up Using GoPay Digital Vasabi",
    "summary": "Klára KuroMynt efst-ups quickly using GoPay reikningur linked á þinn Andróið sími.",
    "steps": [
      {
        "title": "Velja GoPay frá Greiðsla Methods",
        "description": "Á KuroMynt greiðsla skjár, velja GoPay og smella Halda áfram til Greiðsla.",
        "keywords": [
          "GoPay",
          "Instant Greiðsla"
        ]
      },
      {
        "title": "Authorize með Þinn Gojek PIN",
        "description": "Staðfesta invoice breakdown og slá inn þinn GoPay PIN þar til transaction staða uppfærslur til Klárað.",
        "keywords": [
          "GoPay PIN",
          "Staðfesta Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Hvernig til Efst Up Using DANA Digital Vasabi",
    "summary": "Nota þinn DANA staða eða linked banki spjald inside DANA til kaupa KuroMynt bundles með zero falið gjöld.",
    "steps": [
      {
        "title": "Velja DANA Greiðsla Method",
        "description": "Smella DANA í Minn KuroMynt greiðsla selector.",
        "keywords": [
          "DANA",
          "Greiðsla"
        ]
      },
      {
        "title": "Verify Sími Number og DANA PIN",
        "description": "Fylgja öruggt redirect til DANA greiðsla og staðfesta þinn PIN til móttaka mynt instantly.",
        "keywords": [
          "DANA PIN",
          "Instant Mynt"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Hvernig til Efst Up Using OVO Digital Vasabi",
    "summary": "Pay fyrir KuroMynt bundles using þinn OVO-registered sími number via OVO push tilkynning approval.",
    "steps": [
      {
        "title": "Velja OVO og Slá inn Registered Sími Number",
        "description": "Velja OVO á greiðsla skjár og slá inn farsími number linked til þinn OVO reikningur.",
        "keywords": [
          "OVO",
          "Push Tilkynning"
        ]
      },
      {
        "title": "Approve Greiðsla í OVO Forrit Within 60 Sekúndur",
        "description": "Opið incoming OVO push alert á þinn sími og smella Pay áður en 60-sekúnda timer expires.",
        "keywords": [
          "Staðfesta OVO",
          "60 Sekúndur"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Hvernig til Efst Up Using ShopeePay og LinkAja",
    "summary": "Stuðningur þinn favorite anime höfundar seamlessly using þinn ShopeePay eða LinkAja staða directly frá vasabi.",
    "steps": [
      {
        "title": "Velja ShopeePay eða LinkAja Merki",
        "description": "Í KuroMynt Efst Up form, smella ShopeePay eða LinkAja og ýta Pay Núna.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Klára Greiðsla í Linked Vasabi Forrit",
        "description": "Slá inn þinn e-vasabi öryggi PIN og return til KuroTúba til sjá þinn uppfært staða.",
        "keywords": [
          "Öryggi PIN",
          "Staða Uppfærsla"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Sending Animated Gjafir og Stuðningur Stickers Meðan á Búa Streams",
    "summary": "Sýna direct appreciation til streamers og anime höfundar meðan á búa broadcasts með animated KuroMynt gjafir.",
    "steps": [
      {
        "title": "Smella Gjöf Box Tákn í Búa Spjall",
        "description": "Á meðan watching Búa Streymi eða Frumsýning, smella gjöf tákn beside búa spjall input.",
        "keywords": [
          "Animated Gjöf",
          "Beint spjall"
        ]
      },
      {
        "title": "Velja Gjöf og Staðfesta Senda",
        "description": "Velja gjöf tier í KuroMynt og smella Senda. sérstakt hreyfimynd plays á skjár fyrir everyone watching.",
        "keywords": [
          "Senda Gjöf",
          "Höfundur Stuðningur"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Sending Highlighted Super Danmaku Skilaboð í Myndbönd & Búa",
    "summary": "Super Danmaku pins þinn spurning eða shout-út til efst af spjall með vibrant highlighted bakgrunnur.",
    "steps": [
      {
        "title": "Velja Highlight Skilaboð í Stuðningur Valmynd",
        "description": "Smella KuroMynt tákn í Búa Spjall bar og velja Super Danmaku / Highlight Skilaboð.",
        "keywords": [
          "Super Danmaku",
          "Highlight Skilaboð"
        ]
      },
      {
        "title": "Skrifa Skilaboð, Velja Litur Tier, og Senda",
        "description": "Hærra KuroMynt tiers keep þinn highlighted skilaboð pinned hjá efst af spjall fyrir lengri.",
        "keywords": [
          "Litur Tier",
          "Pin Skilaboð"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing til VIP Rás Memberships",
    "summary": "Unlock meðlimir-aðeins myndbönd, loyalty badges beside þinn nafn, og exclusive höfundur sticker packs through monthly memberships.",
    "steps": [
      {
        "title": "Smella Ganga í Hnappur á Rás Síða",
        "description": "Heimsækja þinn favorite creator's rás og smella Ganga í næsta til Gerast áskrifandi hnappur.",
        "keywords": [
          "VIP Aðild",
          "Ganga í Hnappur"
        ]
      },
      {
        "title": "Velja VIP Tier og Staðfesta með KuroMynt",
        "description": "Umsögn hver Tier's perks og staðfesta monthly innheimta using þinn KuroMynt staða.",
        "keywords": [
          "VIP Tier",
          "Meðlimir-Aðeins Myndbönd"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements fyrir KuroTúba Höfundar",
    "summary": "Læra áskrifandi thresholds, horfa-klukkustund targets, og stefna requirements needed til virkja KuroMynt monetization.",
    "steps": [
      {
        "title": "Hafa 1,000 Áskrifandi og Horfa-Klukkustund Threshold",
        "description": "Reach hjá minnst 1,000 áskrifendur along með 4,000 regular horfa klukkustundir eða 3 million KuroStutt áhorf í 90 dagar.",
        "keywords": [
          "Monetization Requirements",
          "4,000 Horfa Klukkustundir"
        ]
      },
      {
        "title": "Apply fyrir Umsögn í Studio Vinna sér inn Flipi",
        "description": "Virkja 2FA, maintain zero virkt stefna strikes, og smella Apply Núna í Studio Monetization flipi.",
        "keywords": [
          "Monetization Umsögn",
          "Höfundastúdíó"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Staða vs. Staða Undir Umsögn Explained",
    "summary": "Skil af hverju newly móttekið gjafir eða royalties temporarily sýna sem Undir Umsögn áður en moving til Withdrawable Staða.",
    "steps": [
      {
        "title": "Check Staða Breakdown í Minn KuroMynt",
        "description": "Check tveir main staða cards: Withdrawable KuroMynt og KuroMynt Undir Umsögn.",
        "keywords": [
          "Under Umsögn",
          "Öryggi Clearing"
        ]
      },
      {
        "title": "Bíða fyrir 72-Klukkustund Öryggi Clearing Window",
        "description": "Nýtt höfundur earnings undergo anti-svik verification fyrir 1–3 fyrirtæki dagar áður en clearing into Withdrawable Staða.",
        "keywords": [
          "Royalty Verification",
          "Tilbúið til Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroMynt Staða til Heimabyggð Banki Reikningur",
    "summary": "Reiðufé út þinn KuroMynt höfundur earnings directly into þinn banki reikningur within 1 fyrirtæki dagur.",
    "prerequisites": "Withdrawable Staða meets minimum payout threshold og KYC identity verification er klára.",
    "steps": [
      {
        "title": "Smella Withdraw í Minn KuroMynt",
        "description": "Opið Minn KuroMynt og smella Withdraw hnappur.",
        "keywords": [
          "Withdrawal",
          "Reiðufé Out"
        ]
      },
      {
        "title": "Slá inn Mynt Upphæð og Destination Banki Reikningur",
        "description": "Velja þinn banki (BCA, Mandiri, BRI, BNI, etc.), slá inn reikningur registered undir þinn eiginn nafn, og staðfesta.",
        "keywords": [
          "Banki Reikningur",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroMynt Staða til Staðfest E-Vasabi",
    "summary": "Í addition til banki transfers, höfundar getur reiðufé út earnings directly til GoPay, DANA, eða OVO.",
    "steps": [
      {
        "title": "Velja E-Vasabi í Withdrawal Form",
        "description": "Á Minn KuroMynt withdrawal skjár, skipta payout method til E-Vasabi.",
        "keywords": [
          "E-Vasabi Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verify Reikningur Holder Sími Number",
        "description": "Ensure þinn e-vasabi reikningur er fully staðfest/upgraded því payout limits eru ekki hafnað.",
        "keywords": [
          "Staðfest Vasabi",
          "Sími Number"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Höfundur Identity Verification (KYC) Áður en Fyrsta Payout",
    "summary": "Identity verification protects höfundur earnings against óheimilað withdrawals og complies með financial regulations.",
    "steps": [
      {
        "title": "Opið KYC Form í Vasabi Stillingar",
        "description": "Fara til Minn KuroMynt > Höfundur Identity Verification.",
        "keywords": [
          "Höfundur KYC",
          "Funds Öryggi"
        ]
      },
      {
        "title": "Hlaða upp Skýrt Government-Issued ID",
        "description": "Capture þinn ID spjald eða passport í bjart lighting along með fljótt selfie check. Umsagnir klára within 24 klukkustundir.",
        "keywords": [
          "ID Verification",
          "Selfie Check"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Viewing Monthly Transaction Saga og Official Invoices",
    "summary": "Track allt incoming og outgoing KuroMynt activity af mánuður og opið digital invoices klára með order numbers.",
    "steps": [
      {
        "title": "Velja Mánuður Undir Monthly KuroMynt Samantekt",
        "description": "Á Minn KuroMynt síða, smella mánuður selector eða Skoða Allt Mánuðir til inspect þinn klára ledger.",
        "keywords": [
          "Monthly Saga",
          "Income Sía"
        ]
      },
      {
        "title": "Smella Einhver Transaction Röð til Skoða Invoice",
        "description": "Smella einhver transaction röð til opið Official Transaction Invoice modal með fullt order ID og staða.",
        "keywords": [
          "Official Invoice",
          "Order Number"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Í bið KuroMynt Kaup eða Missing Staða",
    "summary": "Ef þinn banki eða e-vasabi var debited en þinn KuroMynt staða hasn't uppfært ennþá, fylgja þessi samstilla checks.",
    "steps": [
      {
        "title": "Bíða 5 Mínútur og Endurhlaða Vasabi Síða",
        "description": "Reopen Minn KuroMynt og check whether order number appears í þinn transaction saga.",
        "keywords": [
          "Missing Staða",
          "Pending Order"
        ]
      },
      {
        "title": "Hafa samband Stuðningur með Þinn Greiðsla Receipt",
        "description": "Ef mynt haven't arrived eftir 15 mínútur, submit order number og greiðsla screenshot via Hjálpa Miðja.",
        "keywords": [
          "Greiðsla Receipt",
          "Billing Stuðningur"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Endurgreiðsla Stefna og Óheimilað Transaction Disputes",
    "summary": "Læra hver mynt kaup qualify fyrir refunds og hvernig til tilkynna óheimilað reikningur charges.",
    "steps": [
      {
        "title": "Staðfesta Mynt Remain Unused",
        "description": "Endurgreiðsla requests maí vera filed within 48 klukkustundir af kaup provided mynt staða remains untouched.",
        "keywords": [
          "KuroMynt Endurgreiðsla",
          "48 Klukkustundir"
        ]
      },
      {
        "title": "Submit Endurgreiðsla Ticket í Hjálpa Miðja",
        "description": "Include Transaction ID og reason því okkar innheimta lið getur umsögn endurgreiðsla eligibility.",
        "keywords": [
          "Transaction ID",
          "Billing Lið"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Minimum Payouts, Clearing Gjöld, og Withdrawal Taxes",
    "summary": "Umsögn minimum withdrawal amounts og transparent clearing eða banki gjald breakdowns áður en initiating payout.",
    "steps": [
      {
        "title": "Inspect Samantekt Áður en Confirming Withdrawal",
        "description": "Withdraw form clearly breaks down gross upphæð, clearing gjald, og net payout áður en confirmation.",
        "keywords": [
          "Minimum Payout",
          "Clearing Gjald"
        ]
      },
      {
        "title": "Hafa 50 KuroMynt Minimum Threshold",
        "description": "Ensure þinn Withdrawable Staða er hjá minnst 50 KuroMynt (Rp 50,000 / $5.00) til virkja payout confirmation.",
        "keywords": [
          "50 KuroMynt",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Enabling Dedicated Transaction Öryggi PIN fyrir Minn KuroMynt",
    "summary": "Bæta við 6-digit PIN requirement áður en sending hátt-value gjafir, buying mynt, eða withdrawing höfundur payouts.",
    "steps": [
      {
        "title": "Opið Vasabi Öryggi Stillingar",
        "description": "Smella gear tákn í Minn KuroMynt og velja Set Vasabi PIN.",
        "keywords": [
          "Vasabi PIN",
          "Transaction Öryggi"
        ]
      },
      {
        "title": "Set Unique 6-Digit PIN",
        "description": "Velja non-obvious 6-digit combination og avoid birthdates til keep þinn staða varið.",
        "keywords": [
          "6-Digit PIN",
          "Staða Vernd"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Deila og Aðdáandi Stuðningur Splits",
    "summary": "KuroTúba tilboð höfundar competitive revenue deila across myndband ads, VIP memberships, og KuroMynt gjafir.",
    "steps": [
      {
        "title": "Umsögn Revenue Split Percentages í Studio",
        "description": "Opið Höfundur Studio > Vinna sér inn til inspect exact net revenue split ratios fyrir hver monetization streymi.",
        "keywords": [
          "Revenue Deila",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Daily Revenue Estimates",
        "description": "Estimated royalties uppfærsla hver 24 klukkustundir og finalize cleanly hjá enda af hver calendar mánuður.",
        "keywords": [
          "Monthly Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying og Sending Exclusive Anime Sticker Packs frá Samfélag Verslun",
    "summary": "Eyða KuroMynt til unlock limited-edition anime sticker bundles usable across athugasemd þræðir og búa chats á KuroTúba.",
    "steps": [
      {
        "title": "Opið Sticker Catalog frá Sticker Picker",
        "description": "Smella sticker tákn í athugasemdir og ýta karfa (+) hnappur til browse úrvals packs.",
        "keywords": [
          "Exclusive Stickers",
          "Samfélag Verslun"
        ]
      },
      {
        "title": "Redeem með KuroMynt og Sækja Pack",
        "description": "Velja þinn favorite sticker pack, staðfesta KuroMynt kaup, og byrja using þau permanently.",
        "keywords": [
          "Sticker Bundle",
          "Redeem Mynt"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Virkt VIP Memberships og Canceling Sjálfvirkt-Renewal",
    "summary": "Umsögn allt virkt rás memberships og turn off næsta-mánuður sjálfvirkt-renewal anytime án penalty.",
    "steps": [
      {
        "title": "Opið VIP Memberships í Þinn Vasabi",
        "description": "Fara til Minn KuroMynt > Virkt Memberships eða opið Memberships flipi á þinn Prófíll.",
        "keywords": [
          "Manage Memberships",
          "Auto-Renewal"
        ]
      },
      {
        "title": "Velja Hætta við Renewal",
        "description": "Smella rás og velja Slökkva Sjálfvirkt-Renewal. Þinn VIP perks remain virkt through enda af núverandi innheimta cycle.",
        "keywords": [
          "Hætta við VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Switching Vasabi Display Gjaldmiðill Between IDR og USD",
    "summary": "Estimated KuroMynt fiat equivalents automatically adapt til þinn forrit tungumál og gjaldmiðill preference.",
    "steps": [
      {
        "title": "Check Rate Upplýsingar í Minn KuroMynt",
        "description": "Smella upplýsingar (ég) tákn í Minn KuroMynt haus til skoða fixed equivalents af Rp 1,000 og $0.10 per mynt.",
        "keywords": [
          "IDR USD Conversion",
          "Fixed Rate"
        ]
      },
      {
        "title": "Breyta Tungumál eða Gjaldmiðill Preference í Stillingar",
        "description": "Skipta between English og Indonesian í Stillingar > Display & Tungumál til uppfærsla primary display gjaldmiðill.",
        "keywords": [
          "Gjaldmiðill Format",
          "Svæði Stillingar"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Viðburður Verðlaun og KuroMynt Bonus Vouchers",
    "summary": "Redeem official promo codes frá KuroCon samfélag viðburðir eða höfundur giveaways til claim bonus KuroMynt.",
    "steps": [
      {
        "title": "Opið Redeem Code í Minn KuroMynt",
        "description": "Scroll down Minn KuroMynt og smella Redeem Gjafabréf Code.",
        "keywords": [
          "Gjafabréf Code",
          "Viðburður Bonus"
        ]
      },
      {
        "title": "Slá inn Official Promo Code og Claim",
        "description": "Slá inn uppercase promo code accurately áður en seasonal viðburður window closes.",
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Ókeypis KuroMynt Generator Scams og Phishing Tenglar",
    "summary": "Protect þinn reikningur af aldrei entering passwords eða OTP codes á third-partý sites promising ókeypis KuroMynt.",
    "steps": [
      {
        "title": "Beware af Generator Sites og Suspicious DMs",
        "description": "KuroTeam aldrei distributes KuroMynt through external websites asking fyrir þinn login credentials eða verification deposits.",
        "keywords": [
          "Anti-Phishing",
          "Mynt Svindl"
        ]
      },
      {
        "title": "Tilkynna Svindl Reikningar til Öryggi",
        "description": "Immediately tilkynna ruslpóstur athugasemdir promoting mynt generators og breyta þinn lykilorð ef þú opened einhver suspicious tengill.",
        "keywords": [
          "Phishing Tilkynna",
          "Vasabi Öryggi"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "Hvernig til Búa til Nýtt Anime Spilunarlisti og Bæta við Myndbönd",
    "summary": "Organize opening themes, favorite þættir, eða hreyfimynd tutorials into neat themed spilunarlistar.",
    "steps": [
      {
        "title": "Smella Vista á Spilari eða Myndband Spjald",
        "description": "Velja Vista / Bæta við til Spilunarlisti tákn below spilari eða inside myndband spjald þrír-dot valmynd.",
        "keywords": [
          "Búa til Spilunarlisti",
          "Vista Myndband"
        ]
      },
      {
        "title": "Smella + Nýtt Spilunarlisti og Slá inn Titill",
        "description": "Slá inn spilunarlisti nafn, velja persónuvernd level (Opinbert, Unlisted, eða Einka), og smella Búa til.",
        "keywords": [
          "Nýtt Spilunarlisti",
          "Spilunarlisti Persónuvernd"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Spilunarlisti Myndbönd og Stilling Sérsniðið Forsíða Smámynd",
    "summary": "Order þættir sequentially eða set þinn best myndband frame sem spilunarlisti forsíða smámynd.",
    "steps": [
      {
        "title": "Opið Spilunarlisti Nánar í Safn",
        "description": "Fara til Spilunarlistar frá hliðarstika og opið spilunarlisti þú óska til breyta.",
        "keywords": [
          "Myndband Order",
          "Spilunarlisti Nánar"
        ]
      },
      {
        "title": "Drag Handles Beside Myndbönd til Reorder",
        "description": "Ýta og drag tveir-line handle beside einhver item til reorder, eða velja Set sem Spilunarlisti Smámynd frá þrír-dot valmynd.",
        "keywords": [
          "Drag og Drop",
          "Spilunarlisti Smámynd"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Vinir til Co-Manage Collaborative Spilunarlisti",
    "summary": "Collaborative spilunarlistar allow multiple notendur til bæta við tónlist myndbönd eða anime recommendations til sama deilt listi.",
    "steps": [
      {
        "title": "Opið Breyta Spilunarlisti Stillingar og Virkja Collaboration",
        "description": "Smella pencil tákn á þinn spilunarlisti og opið Collaborators.",
        "keywords": [
          "Collaborative Spilunarlisti",
          "Invite Vinir"
        ]
      },
      {
        "title": "Deila Collaborator Invite Tengill",
        "description": "Rofi Collaborators Getur Bæta við Myndbönd á og afrita invite tengill til senda til vinir.",
        "keywords": [
          "Invite Tengill",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Using Horfa Síðar til Vista Myndbönd fyrir Þinn Queue",
    "summary": "Quickly bookmark áhugavert myndbönd á Heim til Horfa Síðar því þú gera ekki lose track af þau þegar upptekinn.",
    "steps": [
      {
        "title": "Smella Clock Tákn eða Þrír-Dot Valmynd",
        "description": "Opið þrír-dot valmynd á einhver myndband spjald og velja Vista til Horfa Síðar.",
        "keywords": [
          "Horfa á síðar",
          "Vista Queue"
        ]
      },
      {
        "title": "Skýrt Watched Myndbönd",
        "description": "Opið Horfa Síðar og velja Fjarlægja Watched Myndbönd til keep þinn queue tidy.",
        "keywords": [
          "Fjarlægja Watched",
          "Horfa Queue"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Spilun Automatically Frá Þar sem Þú Vinstri Off",
    "summary": "KuroTúba remembers þinn síðasta spilun timestamp því myndbönd halda áfram hægri þar sem þú vinstri off þegar reopened.",
    "steps": [
      {
        "title": "Check Progress Bar á Myndband Thumbnails",
        "description": "Partially watched myndbönd display cyan progress bar along neðst edge af smámynd.",
        "keywords": [
          "Halda áfram Spilun",
          "Síðasta Position"
        ]
      },
      {
        "title": "Smella Myndband til Halda áfram Automatically",
        "description": "Reopen myndband frá Heim eða Saga til velja up immediately frá vistað timestamp.",
        "keywords": [
          "Progress Bar",
          "Halda áfram"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Þinn Líkaði við Myndbönd Listi og Filtering af Flokkur",
    "summary": "Revisit hver anime MV, OST, eða umsögn þú líkaði við í einn organized safn síða.",
    "steps": [
      {
        "title": "Opið Líkaði við Myndbönd í Safn",
        "description": "Smella Líkaði við Myndbönd í Hliðarstika eða Navigation Drawer.",
        "keywords": [
          "Myndbönd sem þér líkaði við",
          "Library"
        ]
      },
      {
        "title": "Spila Allt Sequentially eða Stokka",
        "description": "Smella Spila Allt eða Stokka til spila through þinn favorites continuously.",
        "keywords": [
          "Spila Allt",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Sækir Entire Spilunarlisti Án nettengingar fyrir Langt Trips",
    "summary": "Vista tími áður en flights eða train rides af sækir entire spilunarlisti af þættir í single smella.",
    "steps": [
      {
        "title": "Opið Spilunarlisti til Sækja",
        "description": "Opið einhver spilunarlisti detail síða containing án nettengingar-eligible myndbönd.",
        "keywords": [
          "Sækja Spilunarlisti",
          "Ferðast"
        ]
      },
      {
        "title": "Smella Sækja í Spilunarlisti Haus",
        "description": "Smella downward arrow tákn hjá efst af spilunarlisti og velja þinn preferred upplausn.",
        "keywords": [
          "Án nettengingar Upplausn",
          "Batch Sækja"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Án nettengingar Niðurhal til Wi-Fi Aðeins",
    "summary": "Prevent stórt þáttur niðurhal frá draining cellular gögn af limiting niðurhal til Wi-Fi networks.",
    "steps": [
      {
        "title": "Opið Forrit Sækja Stillingar",
        "description": "Fara til Prófíll > Niðurhal og smella Gear tákn í efst hægri.",
        "keywords": [
          "Wi-Fi Aðeins",
          "Sækja Stillingar"
        ]
      },
      {
        "title": "Virkja Sækja yfir Wi-Fi Aðeins",
        "description": "Skipta á Sækja yfir Wi-Fi Aðeins því queues gera hlé automatically á cellular gögn.",
        "keywords": [
          "Auto Gera hlé",
          "Vista Gögn"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Using Klár Niðurhal Tailored til Þinn Interests",
    "summary": "Klár Niðurhal automatically saves upcoming þættir eða curated picks á meðan charging á Wi-Fi.",
    "steps": [
      {
        "title": "Virkja Klár Niðurhal í Niðurhal",
        "description": "Opið Niðurhal > Stillingar og turn á Klár Niðurhal.",
        "keywords": [
          "Klár Niðurhal",
          "Automatic"
        ]
      },
      {
        "title": "Set Maximum Geymsla Cap",
        "description": "Set geymsla cap (such sem 2 GB eða 5 GB) því þinn tæki geymsla aldrei fills up unexpectedly.",
        "keywords": [
          "Geymsla Cap",
          "Tæki Geymsla"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Án nettengingar Myndband Licenses Eftir 30 Dagar",
    "summary": "Án nettengingar vistað myndbönd require brief internet check hver 30 dagar til verify license validity.",
    "steps": [
      {
        "title": "Connect til Virkt Internet Tenging",
        "description": "Connect þinn sími til Wi-Fi eða farsími gögn fyrir fáir sekúndur og launch KuroTúba.",
        "keywords": [
          "Án nettengingar License",
          "30 Dagar"
        ]
      },
      {
        "title": "Opið Niðurhal fyrir Automatic Renewal",
        "description": "Þinn niðurhal listi automatically refreshes án nettengingar spilun certificates fyrir annar 30 dagar.",
        "keywords": [
          "Renew Certificate",
          "Niðurhal"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Deleting Specific Sótt Myndbönd eða Freeing Án nettengingar Geymsla",
    "summary": "Ókeypis up Andróið geymsla space af removing sótt myndbönd þú hafa þegar finished watching.",
    "steps": [
      {
        "title": "Opið Niðurhal Síða",
        "description": "Fara til Prófíll > Niðurhal til skoða skrá stærð af hver vistað myndband.",
        "keywords": [
          "Eyða Sækja",
          "Ókeypis Geymsla"
        ]
      },
      {
        "title": "Smella Þrír Dots og Velja Fjarlægja frá Niðurhal",
        "description": "Þú getur líka smella Eyða Allt Niðurhal í Sækja Stillingar til skýrt allt vistað skrár hjá einu sinni.",
        "keywords": [
          "Skrá Stærð",
          "Eyða Allt"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Standard vs. HD Gæði fyrir Án nettengingar Niðurhal",
    "summary": "Staða sækja skrá stærð against í boði tæki geymsla áður en vistar myndbönd án nettengingar.",
    "steps": [
      {
        "title": "Opið Sækja Gæði Stillingar",
        "description": "Fara til Niðurhal > Stillingar > Sækja Gæði.",
        "keywords": [
          "Sækja Gæði",
          "480p vs 720p"
        ]
      },
      {
        "title": "Velja Spyrja Hver Tími eða Set Sjálfgefið Gæði",
        "description": "Velja 480p fyrir compact skrár (~120 MB per þáttur) eða 720p/1080p fyrir crisp HD spilun.",
        "keywords": [
          "Compact Stærð",
          "Spyrja Hver Tími"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Áskrifandi Rásir og Release Bell Tilkynningar",
    "summary": "Manage anime rásir þú fylgja og velja hver ones senda instant bell alerts á nýtt upphleðslur.",
    "steps": [
      {
        "title": "Opið Áskriftir og Smella Allt",
        "description": "Opið Áskriftir og smella Allt eða Manage hjá efst hægri af þinn rás röð.",
        "keywords": [
          "Áskriftir",
          "Bell Tilkynning"
        ]
      },
      {
        "title": "Velja Allt, Personalized, eða None á Bell Tákn",
        "description": "Smella bell tákn beside hver rás til customize instant hlaða upp tilkynningar.",
        "keywords": [
          "Allt Tilkynningar",
          "Manage Rásir"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering Áskriftir Straumur af Langt Myndbönd, Stuttmyndbönd, eða Búa",
    "summary": "Nota sía chips á Áskriftir til focus á fullt þættir án mixing í stutt brot.",
    "steps": [
      {
        "title": "Opið Áskriftir Síða",
        "description": "Smella Áskriftir í main navigation.",
        "keywords": [
          "Áskriftir Sía",
          "Langt Myndbönd"
        ]
      },
      {
        "title": "Smella Sía Chip Above Myndband Straumur",
        "description": "Velja Í dag, Halda áfram Watching, Unwatched, Búa, eða Færslur.",
        "keywords": [
          "Unwatched",
          "Sía Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing Single Myndband frá Horfa Saga Án Clearing Everything",
    "summary": "Fjarlægja accidentally clicked myndbönd því þeir gera ekki influence þinn Heim anime recommendations.",
    "steps": [
      {
        "title": "Opið Horfa Saga",
        "description": "Opið Prófíll eða hliðarstika og velja Saga.",
        "keywords": [
          "Fjarlægja Saga",
          "Single Item"
        ]
      },
      {
        "title": "Smella Þrír Dots og Velja Fjarlægja frá Horfa Saga",
        "description": "myndband er immediately fjarlægt frá þinn saga og excluded frá future recommendations.",
        "keywords": [
          "Clean Recommendations",
          "Þrír-Dot Valmynd"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Horfa Break Reminders",
    "summary": "Protect þinn eyes meðan á seint-nótt anime marathons með automatic break prompts hjá valið intervals.",
    "steps": [
      {
        "title": "Opið Tími Watched Stillingar í Prófíll",
        "description": "Fara til Stillingar > Display & Forrit > Remind Mig til Taka Break.",
        "keywords": [
          "Horfa Break",
          "Eye Health"
        ]
      },
      {
        "title": "Set Break Reminder Frequency",
        "description": "Velja hver 30, 60, eða 90 mínútur. Spilun gently pauses til sýna break reminder.",
        "keywords": [
          "Break Interval",
          "Heilbrigður Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling Bedtime Reminder",
    "summary": "Set bedtime byrja og enda times því KuroTúba reminds þú til wrap up seint-nótt viewing.",
    "steps": [
      {
        "title": "Opið Bedtime Reminder Stillingar",
        "description": "Fara til Stillingar > Display & Forrit > Remind Mig Þegar Það Er Bedtime.",
        "keywords": [
          "Bedtime Reminder",
          "Sofa Schedule"
        ]
      },
      {
        "title": "Set Byrja Tími og Bíða Þar til Myndband Finishes",
        "description": "Slá inn þinn sofa klukkustundir og virkja Bíða þar til myndband finishes áður en displaying reminder.",
        "keywords": [
          "Bíða Þar til Ljúka",
          "Bedtime Klukkustundir"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Adding Single Myndband til Multiple Spilunarlistar hjá Einu sinni",
    "summary": "Assign einn myndband til Favorite Tónlist og Hreyfimynd References simultaneously frá single dialog.",
    "steps": [
      {
        "title": "Opið Vista til Spilunarlisti Dialog",
        "description": "Smella Vista below spilari eða í myndband spjald valmynd.",
        "keywords": [
          "Multi-Spilunarlisti",
          "Checkboxes"
        ]
      },
      {
        "title": "Check Allt Target Spilunarlistar",
        "description": "Velja checkboxes beside hver spilunarlisti þú vilja, þá loka modal.",
        "keywords": [
          "Velja Spilunarlistar",
          "Fljótt Vista"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Searching fyrir Specific Myndband Inside Langt Horfa Saga",
    "summary": "Find myndbönd þú watched vikur síðan án manually scrolling through hundreds af entries.",
    "steps": [
      {
        "title": "Opið Saga og Smella Leita Saga Bar",
        "description": "Fara til Saga og smella Leita horfa saga hjá efst.",
        "keywords": [
          "Leita Saga",
          "Dagsetning Sía"
        ]
      },
      {
        "title": "Slá inn Anime Titill eða Höfundur Leitarorð",
        "description": "listi síur dynamically til sýna matching past myndbönd.",
        "keywords": [
          "Saga Leitarorð",
          "Find Myndband"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Sharing Opinbert Spilunarlistar til Communities og Social Media",
    "summary": "Deila þinn curated listi af best anime opening themes með vinir via single clean spilunarlisti tengill.",
    "steps": [
      {
        "title": "Set Spilunarlisti Persónuvernd til Opinbert eða Unlisted",
        "description": "Opið þinn spilunarlisti og verify það er ekki set til Einka því others getur skoða það.",
        "keywords": [
          "Deila Spilunarlisti",
          "Opinbert"
        ]
      },
      {
        "title": "Smella Deila í Spilunarlisti Haus",
        "description": "Smella Deila tákn og afrita tengill eða senda directly til messaging apps.",
        "keywords": [
          "Afrita Tengill",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Vistar Annar Höfundur’s Spilunarlisti til Þinn Safn",
    "summary": "Fylgja curated spilunarlistar frá annað rásir því nýtt þættir appear automatically í þinn Safn.",
    "steps": [
      {
        "title": "Opið Spilunarlisti á Höfundur’s Rás",
        "description": "Velja Spilunarlistar flipi á einhver rás síða og opið spilunarlisti þú vilja.",
        "keywords": [
          "Vista External Spilunarlisti",
          "Library"
        ]
      },
      {
        "title": "Smella Bæta við (+) Vista til Safn",
        "description": "Smella Vista Spilunarlisti því það remains accessible í þinn Safn valmynd.",
        "keywords": [
          "Library",
          "Auto Uppfærsla"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Fixing Án nettengingar Niðurhal Stuck hjá 0% eða Í hléi",
    "summary": "Ef sækja queues stall despite virkt tenging, endurhlaða queue og check tæki geymsla og Wi-Fi stillingar.",
    "steps": [
      {
        "title": "Check Wi-Fi Aðeins Stillingar og Ókeypis Geymsla",
        "description": "Gera auðvitað Wi-Fi Aðeins er ekki blocking cellular niðurhal og verify hjá minnst 500 MB ókeypis space.",
        "keywords": [
          "Stalled Queue",
          "Sækja 0%"
        ]
      },
      {
        "title": "Gera hlé og Halda áfram Sækja Queue",
        "description": "Smella stalled item í Niðurhal, velja Gera hlé þá Halda áfram, eða fjarlægja og re-sækja.",
        "keywords": [
          "Gera hlé og Halda áfram",
          "Re-sækja"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Using Tími Watched Spjald til Track Viewing Activity",
    "summary": "Skoða daily og weekly samtals horfa duration metrics directly frá þinn Prófíll valmynd.",
    "steps": [
      {
        "title": "Opið Tími Watched í Prófíll Flipi",
        "description": "Opið Prófíll flipi og velja Tími Watched.",
        "keywords": [
          "Tími Watched",
          "Daily Stats"
        ]
      },
      {
        "title": "Umsögn Síðasta 7 Dagar Chart",
        "description": "Check þinn daily average horfa mínútur og adjust break reminders frá sama skjár.",
        "keywords": [
          "Weekly Chart",
          "Tími Control"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Accessing Heimabyggð Niðurhal Quickly Á meðan Completely Án nettengingar",
    "summary": "Nota fljótt shortcuts til reach þinn Niðurhal síða even þegar þinn tæki hefur zero net connectivity.",
    "steps": [
      {
        "title": "Opið KuroTúba Á meðan Án nettengingar",
        "description": "Þegar aftengt, forrit shows Án nettengingar borði með direct shortcut hnappur til Niðurhal.",
        "keywords": [
          "Airplane Mode",
          "Án nettengingar Shortcut"
        ]
      },
      {
        "title": "Smella Opið Niðurhal",
        "description": "Velja einhver vistað myndband til spila immediately með HD gæði og heimabyggð textar.",
        "keywords": [
          "Spila Án nettengingar",
          "Heimabyggð Textar"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "Hvernig til Virkja Tveir-Step Verification (2FA) með OTP",
    "summary": "Tveir-step verification protects þinn KuroTúba reikningur frá óheimilað aðgangur af requiring OTP code whenever signing í frá nýtt tæki.",
    "prerequisites": "authenticator forrit (Gúggl Authenticator / Microsoft Authenticator) eða virkt farsími sími number.",
    "notes": "Verslun þinn emergency Afrit Codes í öruggt place í case þú ever lose aðgangur til þinn tæki.",
    "steps": [
      {
        "title": "Opið Persónuvernd & Öryggi Valmynd",
        "description": "Fara til Stillingar > Reikningur Öryggi > Tveir-Step Verification.",
        "keywords": [
          "Stillingar",
          "Reikningur Öryggi",
          "2-Step Verification"
        ]
      },
      {
        "title": "Tengill Þinn Authenticator Forrit",
        "description": "Scan leynilegt QR code eða slá inn setup key into þinn authenticator forrit.",
        "keywords": [
          "Leynilegt QR Code",
          "Gúggl Authenticator"
        ]
      },
      {
        "title": "Verify Þinn Fyrsta 6-Digit Code",
        "description": "Slá inn 6-digit code displayed í þinn authenticator forrit til staðfesta reikningur vernd activation.",
        "keywords": [
          "6-Digit OTP",
          "Staðfesta Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Horfa Saga, Leita Saga, og Spilunarlisti Persónuvernd",
    "summary": "KuroTúba gives þú klára control yfir þinn browsing saga gögn til keep þinn persónulegt anime horfa activity einka.",
    "notes": "Clearing þinn horfa saga resets personalized myndband recommendations á þinn Heim straumur.",
    "steps": [
      {
        "title": "Opið Saga Stillingar",
        "description": "Opið Horfa Saga frá þinn prófíll, þá smella Options hnappur í efst-hægri corner.",
        "keywords": [
          "Horfa Saga",
          "Options"
        ]
      },
      {
        "title": "Gera hlé eða Skýrt Saga",
        "description": "Velja Gera hlé Horfa Saga til horfa án upptaka entries, eða Skýrt Allt Saga til wipe þinn viewing log.",
        "keywords": [
          "Gera hlé Saga",
          "Skýrt Allt Saga"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Andróið Tæki Leyfi (Myndavél, Hljóðnemi, og Geymsla)",
    "summary": "KuroTúba adheres til Minnst Privilege principle, requesting aðeins leyfi strictly nauðsynlegt fyrir specific notandi features.",
    "notes": "Þú getur revoke valfrjálst leyfi anytime án affecting core anime myndband spilun í KuroTúba.",
    "steps": [
      {
        "title": "Opið Forrit Leyfi Stillingar",
        "description": "Fara til Stillingar > Forrit Leyfi inside KuroTúba, eða opið Andróið Kerfi Stillingar > Apps > KuroTúba > Leyfi.",
        "keywords": [
          "Forrit Leyfi",
          "Kerfi Stillingar"
        ]
      },
      {
        "title": "Manage Myndavél og Hljóðnemi Aðgangur",
        "description": "Myndavél og Hljóðnemi leyfi eru aðeins needed þegar upptaka upphleðslur í Höfundur Studio, taking prófíll mynd, eða using Rödd Leita.",
        "keywords": [
          "Myndavél Leyfi",
          "Hljóðnemi Leyfi",
          "Höfundastúdíó"
        ]
      },
      {
        "title": "Manage Media og Geymsla Aðgangur",
        "description": "Geymsla aðgangur er used solely fyrir vistar án nettengingar niðurhal og exporting notandi-requested captures.",
        "keywords": [
          "Geymsla Leyfi",
          "Án nettengingar Niðurhal"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring og Ending Virkt Login Sessions á Annað Tæki",
    "summary": "Inspect hver sími, spjaldtölva, eða vafri currently signed í til þinn reikningur og revoke unfamiliar tæki immediately.",
    "steps": [
      {
        "title": "Opið Virkt Sessions Listi í Stillingar",
        "description": "Fara til Stillingar > Reikningur & Öryggi og scroll til Tæki & Virkt Sessions spjald.",
        "keywords": [
          "Virkt Sessions",
          "Unfamiliar Tæki"
        ]
      },
      {
        "title": "Smella Sign Út á Einhver Unrecognized Tæki",
        "description": "Smella Logout/Fjarlægja tákn næsta til einhver suspicious tæki, þá uppfærsla þinn reikningur lykilorð hægri away.",
        "keywords": [
          "Enda Session",
          "Breyta Lykilorð"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Using 2FA Afrit Codes Ef Þú Lose Þinn Sími",
    "summary": "Sign í til þinn reikningur even ef þinn authenticator tæki er lost eða broken af entering single-nota 8-digit afrit recovery code.",
    "steps": [
      {
        "title": "Velja Reyna Annar Way á OTP Skjár",
        "description": "Þegar prompted fyrir 6-digit 2FA code, smella Nota Emergency Afrit Code tengill.",
        "keywords": [
          "Afrit Codes",
          "Lost OTP"
        ]
      },
      {
        "title": "Slá inn Einn af Þinn Vistað Afrit Codes",
        "description": "Slá inn unused afrit code, þá generate fresh set inside Öryggi Stillingar immediately.",
        "keywords": [
          "Emergency Code",
          "Generate Nýtt Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning Á Incognito Mode Á meðan Watching",
    "summary": "Browse og horfa myndbönd án leaving traces í þinn horfa saga, leita saga, eða recommendation prófíll.",
    "steps": [
      {
        "title": "Opið Reikningur Valmynd eða Prófíll Flipi",
        "description": "Smella þinn prófíll forsíðamynd og velja Turn Á Incognito Mode.",
        "keywords": [
          "Incognito Mode",
          "Einka Browsing"
        ]
      },
      {
        "title": "Turn Off Incognito Mode Þegar Lokið",
        "description": "incognito hat tákn stays sýnilegt í efst bar á meðan virkt. Smella það anytime til enda einka session.",
        "keywords": [
          "Nei Saga Trace",
          "Einka Session"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Stilling Persónuvernd fyrir Áskriftir, Líkaði við Myndbönd, og Vistað Spilunarlistar",
    "summary": "Fela þinn áskrifandi rásir og favorite spilunarlistar því aðeins þú getur skoða þau.",
    "steps": [
      {
        "title": "Opið Persónuvernd & Gögn í Stillingar",
        "description": "Fara til Stillingar > Persónuvernd & Gögn og find Opinbert Visibility toggles.",
        "keywords": [
          "Áskrift Persónuvernd",
          "Einka Spilunarlistar"
        ]
      },
      {
        "title": "Virkja Keep Minn Lists Einka Toggles",
        "description": "Rofi á Keep allt minn áskriftir einka, Keep líkaði við myndbönd einka, og Keep vistað spilunarlistar einka.",
        "keywords": [
          "Persónuvernd Toggles",
          "Fela Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Enabling Takmarkað Mode fyrir Fjölskylda Viewing",
    "summary": "Sía út mature themes, intense ofbeldi, og sensitive athugasemdir þegar sharing þinn tæki með krakkar eða fjölskylda.",
    "steps": [
      {
        "title": "Fara til Stillingar > Persónuvernd & Gögn",
        "description": "Opið Stillingar og líta fyrir Takmarkað Mode option.",
        "keywords": [
          "Takmarkað Mode",
          "Fjölskylda Öruggt"
        ]
      },
      {
        "title": "Turn Á Takmarkað Mode og Lock með PIN",
        "description": "Turn á Takmarkað Mode skipta. Þú getur líka lock þetta stilling á tæki því það cannot vera casually óvirkt.",
        "keywords": [
          "Efni Sía",
          "PIN Lock"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Hljóðnemi Leyfi Exclusively fyrir Rödd Leita",
    "summary": "KuroTúba activates hljóðnemi aðeins þegar þú ýta Rödd Leita mic hnappur og aldrei records hljóð í bakgrunnur.",
    "steps": [
      {
        "title": "Grant Hljóðnemi Leyfi Þegar Prompted",
        "description": "fyrsta tími þú smella mic tákn í leita bar, velja \"Á meðan using það app\"á Andróið leyfi prompt.",
        "keywords": [
          "Hljóðnemi Leyfi",
          "Rödd Leita"
        ]
      },
      {
        "title": "Umsögn eða Revoke Leyfi Anytime",
        "description": "Ef previously hafnað, smella Opið Forrit Stillingar í prompt eða fara through Stillingar > Persónuvernd.",
        "keywords": [
          "Revoke Leyfi",
          "Andróið Leyfi"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Using Andróið Mynd Picker Án Broad Geymsla Leyfi",
    "summary": "Þegar picking prófíll avatars eða screenshot attachments, KuroTúba uses Andróið's built-í Mynd Picker því forrit aðeins accesses mynd þú velja.",
    "steps": [
      {
        "title": "Smella Mynd Hlaða upp í Prófíll eða Hjálpa Miðja",
        "description": "Smella þinn prófíll forsíðamynd á meðan editing eða screenshot hlaða upp box í stuðningur ticket.",
        "keywords": [
          "Mynd Picker",
          "Media Persónuvernd"
        ]
      },
      {
        "title": "Velja Mynd frá Andróið Kerfi Picker",
        "description": "Aðeins valið mynd er deilt með forrit án granting aðgangur til þinn entire gallery.",
        "keywords": [
          "Least Privilege",
          "Gallery Öryggi"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Sign-Í Alerts frá Unknown Locations eða Tæki",
    "summary": "Emergency steps til taka hægri away ef þú móttaka öryggi alert um sign-í frá tæki þú don't recognize.",
    "steps": [
      {
        "title": "Smella Ekki Mig í Öryggi Alert Tölvupóstur",
        "description": "Opið KuroTeam Öryggi alert tölvupóstur og smella Öruggt Minn Reikningur.",
        "keywords": [
          "Suspicious Login",
          "Öruggt Reikningur"
        ]
      },
      {
        "title": "Revoke Allt Sessions, Breyta Lykilorð, og Verify 2FA",
        "description": "Set nýtt lykilorð, enda allt virkt tæki sessions í Stillingar, og umsögn þinn authenticator setup.",
        "keywords": [
          "Revoke Sessions",
          "Verify 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Rás Impersonation eða Höfundur Identity Theft",
    "summary": "Tilkynna fake reikningar pretending til nota þinn rás nafn, forsíðamynd, og upphleðslur til mislead áhorfendur.",
    "steps": [
      {
        "title": "Opið Impersonator Rás og Smella Þrír Dots",
        "description": "Navigate til impersonator's rás prófíll og velja Tilkynna Notandi.",
        "keywords": [
          "Impersonation",
          "Fake Reikningur"
        ]
      },
      {
        "title": "Velja Impersonation og Include Original Rás URL",
        "description": "Include þinn official rás URL því moderators getur verify ownership og act against fake reikningur.",
        "keywords": [
          "Verify Ownership",
          "Impersonation Tilkynna"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Myndband Removal fyrir Persónuvernd Violations eða Doxxing",
    "summary": "Ef someone's myndband exposes þinn sensitive persónulegt nánar án samþykki (heim heimilisfang, sími number, eða face), skrá persónuvernd removal request.",
    "steps": [
      {
        "title": "Athugasemd Myndband URL og Violation Timestamps",
        "description": "Afrita myndband tengill og exact timestamp range þar sem þinn einka information appears.",
        "keywords": [
          "Anti-Doxxing",
          "Persónuvernd Violation"
        ]
      },
      {
        "title": "Submit Persónuvernd Complaint via Hjálpa Miðja",
        "description": "Velja Öryggi & Persónuvernd í Hafa samband Okkur form og specify hver segments verður vera blurred eða fjarlægt.",
        "keywords": [
          "Fjarlægja Persónulegt Upplýsingar",
          "Persónuvernd Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Official Emails frá KuroTeam Öryggi",
    "summary": "Staðfesta það lykilorð endurstilla skilaboð eða reikningur notices sannarlega originate frá KuroTúba's official domain áður en clicking einhver tengill.",
    "steps": [
      {
        "title": "Check Fullt Sender Heimilisfang og SPF/DKIM Verification",
        "description": "Official KuroTúba emails eru alltaf sent frá staðfest domains og mun aldrei spyrja fyrir þinn lykilorð.",
        "keywords": [
          "Tölvupóstur Authenticity",
          "Official Domain"
        ]
      },
      {
        "title": "Check Í-Forrit Öryggi Miðja Þegar Unsure",
        "description": "Avoid clicking suspicious tenglar; opið Stillingar directly inside forrit til verify reikningur staða.",
        "keywords": [
          "Anti-Phishing",
          "Reikningur Staða"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Valfrjálst Svæðisbundið Location Preferences",
    "summary": "Location leyfi er strictly valfrjálst og aðeins used ef þú virkja svæðisbundið trend discovery og localized greiðsla methods.",
    "steps": [
      {
        "title": "Umsögn Location Request í Leyfi Stillingar",
        "description": "Fara til Stillingar > Persónuvernd & Gögn > Forrit Leyfi og inspect Location staða.",
        "keywords": [
          "Location Leyfi",
          "Svæðisbundið Trends"
        ]
      },
      {
        "title": "Velja Efni Svæði Manually Án GPS",
        "description": "Þú getur alltaf velja þinn efni svæði manually í Stillingar án granting tæki GPS aðgangur.",
        "keywords": [
          "Manual Svæði",
          "Nei GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Managing Heimabyggð Tæki Geymsla (LocalStorage & IndexedDB)",
    "summary": "Læra hvað gögn er stored locally á þinn tæki og hvernig til skýrt það anytime fyrir klára persónuvernd.",
    "steps": [
      {
        "title": "Skil Hvað Gögn Er Stored Locally",
        "description": "Heimabyggð geymsla holds þema preferences, spilun halda áfram timestamps, og prófíll caches því forrit opens hratt án nettengingar.",
        "keywords": [
          "IndexedDB",
          "Heimabyggð Gögn"
        ]
      },
      {
        "title": "Skýrt Heimabyggð Browsing Gögn í Stillingar",
        "description": "Opið Stillingar > Geymsla & Gögn og velja Skýrt Heimabyggð Gögn til endurstilla WebView/vafri session geymsla.",
        "keywords": [
          "Skýrt Gögn",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Krakkar með Parental Controls",
    "summary": "Combine Takmarkað Mode, saga gera hlé, og PIN locks til keep krakki-vingjarnlegur anime viewing öruggt.",
    "steps": [
      {
        "title": "Virkja Takmarkað Mode og Tæki Lock",
        "description": "Fara til Stillingar > Persónuvernd & Gögn, virkja Takmarkað Mode, og lock það með tæki verification.",
        "keywords": [
          "Parental Control",
          "Krakki Vingjarnlegur"
        ]
      },
      {
        "title": "Slökkva Sjálfvirk spilun og Set Daily Skjár Limits",
        "description": "Turn off Sjálfvirk spilun og set Break Reminder hver 30 mínútur til manage daily skjár tími.",
        "keywords": [
          "Skjár Tími",
          "Daily Limit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Based á Horfa Saga",
    "summary": "Configure þinn persónuvernd stillingar því promotional recommendations aldrei rely á þinn persónulegt leita eða horfa saga.",
    "steps": [
      {
        "title": "Opið Stillingar > Persónuvernd & Gögn",
        "description": "Scroll til Personalization & Analytics kafli á Persónuvernd & Gögn síða.",
        "keywords": [
          "Ad Personalization",
          "Gögn Persónuvernd"
        ]
      },
      {
        "title": "Turn Off Promotional Personalization",
        "description": "Rofi skipta Off til móttaka aðeins generic promotions með zero interest tracking.",
        "keywords": [
          "Slökkva Tracking",
          "Persónuvernd"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Öryggi af External Tenglar í Höfundur Myndband Descriptions",
    "summary": "KuroTúba shows interstitial viðvörun skjár whenever þú smella potentially risky external tenglar í descriptions eða athugasemdir.",
    "steps": [
      {
        "title": "Inspect Target Domain á Tengill Confirmation Skjár",
        "description": "Þegar tapping external URL, check fullt destination domain sýnt í KuroTúba's redirect prompt.",
        "keywords": [
          "External Tengill",
          "Viðvörun Dialog"
        ]
      },
      {
        "title": "Hætta við Ef Domain Looks Unfamiliar eða Mimics Official Sites",
        "description": "Smella Return til KuroTúba ef destination uses lookalike spelling eða suspicious domain extension.",
        "keywords": [
          "Prevent Spilliforrit",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Reikningur Öryggi Activity Logs fyrir Síðasta 30 Dagar",
    "summary": "Audit lykilorð changes, tölvupóstur tengill uppfærslur, og sensitive sign-í viðburðir yfir past mánuður.",
    "steps": [
      {
        "title": "Fara til Stillingar > Reikningur & Öryggi",
        "description": "Opið Nýlegur Öryggi Activity undir Reikningur & Öryggi flipi.",
        "keywords": [
          "Öryggi Log",
          "Reikningur Audit"
        ]
      },
      {
        "title": "Check Timestamp, Tæki Slá inn, og Action",
        "description": "Verify það hver logged öryggi viðburður matches þinn eiginn actions.",
        "keywords": [
          "Öryggi Viðburðir",
          "Login Saga"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting Official Copyright Removal Notice (DMCA Takedown)",
    "summary": "Rights holders getur submit formal takedown notice ef þeirra original myndband vinna var re-uploaded í fullt án authorization.",
    "steps": [
      {
        "title": "Prepare Proof af Original Ownership",
        "description": "Taka upp þinn original myndband URL, infringing re-hlaða upp URL, og supporting copyright documentation.",
        "keywords": [
          "DMCA Takedown",
          "Copyright"
        ]
      },
      {
        "title": "Submit Copyright Infringement Form",
        "description": "Nota Tilkynna á myndband > Infringes Minn Rights > Copyright Issue því okkar löglegt lið getur umsögn það.",
        "keywords": [
          "Löglegt Lið",
          "Re-hlaða upp"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Höfundur Reikningar Against Hijacking",
    "summary": "Fylgja þetta íþróað öryggi checklist fyrir rásir með stórt áskrifandi bases og virkt KuroMynt balances.",
    "steps": [
      {
        "title": "Require Forrit-Based 2FA Instead af SMS",
        "description": "Authenticator apps eru far meira resilient against SIM-swapping attacks en SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator Forrit"
        ]
      },
      {
        "title": "Nota Separate Dedicated Tölvupóstur fyrir Studio Management",
        "description": "Aldrei listi þinn primary sign-í tölvupóstur sem þinn opinbert fyrirtæki inquiry tölvupóstur á þinn rás síða.",
        "keywords": [
          "Fyrirtæki Tölvupóstur",
          "Höfundur Öryggi"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Leita Saga Automatically og Manually",
    "summary": "Fjarlægja past leitarorð tillögur þú typed into KuroTúba leita bar.",
    "steps": [
      {
        "title": "Smella Leita Bar til Skoða Nýlegur Queries",
        "description": "Smella Leita box hjá efst af skjár og langt-ýta einhver nýlegur leitarorð til fjarlægja það individually.",
        "keywords": [
          "Leita Saga",
          "Fjarlægja Leitarorð"
        ]
      },
      {
        "title": "Skýrt Allt Leita Saga í Stillingar",
        "description": "Fara til Stillingar > Persónuvernd & Gögn og smella Skýrt Leita Saga til wipe entire log instantly.",
        "keywords": [
          "Skýrt Leita",
          "Leita Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Gögn Encryption og Tenging Öryggi í KuroTúba",
    "summary": "Allt authentication traffic, KuroMynt transactions, og stuðningur skilaboð eru encrypted using modern TLS protocols.",
    "steps": [
      {
        "title": "Encrypted Login & Greiðsla Sessions",
        "description": "Lykilorð credentials eru aldrei stored í plain text og allt token exchanges occur yfir encrypted rásir.",
        "keywords": [
          "TLS Encryption",
          "Lykilorð Hashing"
        ]
      },
      {
        "title": "Keep Þinn Forrit Version Up til Dagsetning",
        "description": "Keep KuroTúba uppfært til móttaka nýjasta öryggi certificate renewals og kerfi patches.",
        "keywords": [
          "Öryggi Patch",
          "Nýjasta Version"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Andróið Forrit Tilkynningar og Kerfi Alert Rásir",
    "summary": "Configure Færsla_Tilkynningar á Andróið 13+ því þú aðeins móttaka tilkynning rásir það matter til þú.",
    "steps": [
      {
        "title": "Opið Andróið Tilkynning Stillingar fyrir KuroTúba",
        "description": "Opið Tæki Stillingar > Apps > KuroTúba > Tilkynningar.",
        "keywords": [
          "Andróið Tilkynningar",
          "Tilkynning Rásir"
        ]
      },
      {
        "title": "Turn Off Unneeded Rásir",
        "description": "Rofi rásir such sem Áskrift Upphleðslur, Athugasemd Svör, eða Öryggi Alerts independently.",
        "keywords": [
          "Tilkynning Flokkar",
          "Andróið 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Technical Öryggi Vulnerabilities (Responsible Disclosure)",
    "summary": "Öryggi researchers eða notendur hver discover persónuvernd gap eða öryggi bug getur tilkynna það responsibly til KuroTeam.",
    "steps": [
      {
        "title": "Skjal Reproduction Steps Safely",
        "description": "Taka upp technical findings án accessing eða altering annað notendur' gögn eða running aggressive load próf.",
        "keywords": [
          "Bug Bounty",
          "Öryggi Vulnerability"
        ]
      },
      {
        "title": "Submit Tilkynna Undir Öryggi & Persónuvernd",
        "description": "Senda fullt nánar via Hjálpa Miðja > Hafa samband Okkur því okkar öryggi lið getur investigate promptly.",
        "keywords": [
          "Öryggi Lið",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips fyrir Finding Anime Titles, OSTs, og Höfundar Með Specific Leitarorð",
    "summary": "Nota KuroTúba’s klár leita bar til locate myndbönd af lag titill, character nafn, rödd leikari, eða höfundur rás.",
    "steps": [
      {
        "title": "Smella Magnifying Glass í Efst Haus",
        "description": "Slá inn anime titill eða höfundur nafn í KuroTúba Leita bar og velja frá instant tillögur.",
        "keywords": [
          "Leita í KuroTúbu",
          "Leitarorð"
        ]
      },
      {
        "title": "Nota Quotes fyrir Exact Phrase Matching",
        "description": "Wrap phrases í double quotes (e.g., \"Opening 60FPS\") til find exact word sequences.",
        "keywords": [
          "Exact Phrase",
          "Leita Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Using Rödd Leita í English og Indonesian",
    "summary": "Find favorite anime myndbönd hands-ókeypis af speaking titles through built-í Andróið speech recognition.",
    "prerequisites": "Hljóðnemi leyfi veitt og Gúggl speech recognition virkt.",
    "steps": [
      {
        "title": "Smella Hljóðnemi Tákn Beside Leita Bar",
        "description": "Smella hljóðnemi tákn til launch Tako’s listening indicator.",
        "keywords": [
          "Rödd Leita",
          "Hljóðnemi Tákn"
        ]
      },
      {
        "title": "Tala Þinn Leitarorð Clearly",
        "description": "Segja anime titill eða höfundur nafn aloud. Búa transcription populates leita niðurstöður automatically.",
        "keywords": [
          "Rödd Transcription",
          "Real-Tími"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Leita Niðurstöður af Flokkur, Duration, og 60FPS Gæði",
    "summary": "Þröngt leita niðurstöður til fullt-length myndbönd, Stuttmyndbönd brot, eða staðfest 60FPS og 4K upphleðslur.",
    "steps": [
      {
        "title": "Opið Sía Spjald á Leita Niðurstöður",
        "description": "Eftir running leita, smella Sía below leita bar.",
        "keywords": [
          "Leita Síur",
          "60FPS"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Velja hlaða upp dagsetning (Þetta Vika/Þetta Mánuður), slá inn (Myndband/Rás/Spilunarlisti), og HD/60FPS badges.",
        "keywords": [
          "Hlaða upp Dagsetning",
          "Sía Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Rásir Directly Með @handle Leita",
    "summary": "Typing @ followed af höfundur handle surfaces þeirra official rás spjald hægri hjá efst.",
    "steps": [
      {
        "title": "Byrja Þinn Leita Með @",
        "description": "Slá inn fyrir example @kuroteam eða @höfundur_nafn into leita bar.",
        "keywords": [
          "@handle Leita",
          "Official Rás"
        ]
      },
      {
        "title": "Smella Rás Spjald hjá Efst",
        "description": "matching rás spjald með áskrifandi count og Gerast áskrifandi hnappur appears fyrsta.",
        "keywords": [
          "Rás Spjald",
          "Efst Niðurstaða"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Efni af Samfélag Vinsælt #Hashtags",
    "summary": "Smella blue hashtags above titles eða inside descriptions til browse curated feeds af matching anime topics.",
    "steps": [
      {
        "title": "Smella Hashtag á Horfa eða Leita Síður",
        "description": "Smella merki líkar við #AnimeMV, #Sakuga, eða #KuroStutt beneath myndband spilari.",
        "keywords": [
          "#Merki",
          "Hashtag"
        ]
      },
      {
        "title": "Explore Curated Hashtag Síða",
        "description": "hashtag síða showcases mest vinsæll og nýjasta upphleðslur using það merki.",
        "keywords": [
          "Merki Curation",
          "Trending"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Meeting Tako Interactive Maskot í Forrit Menus",
    "summary": "Tako sætt chibi blue octopus er KuroTúba’s official maskot featuring 12 animated expressions og hljóð effects.",
    "steps": [
      {
        "title": "Smella Tako í Haus eða Navigation Drawer",
        "description": "Smella Tako hjá efst bar eða inside maskot stage í Navigation Drawer.",
        "keywords": [
          "Tako Maskot",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Expressions og Playful Hljóð Effects",
        "description": "Hver smella cycles through animated reactions líkar við Gladur, Winking, Ást, og Spenntur.",
        "keywords": [
          "Tako Hreyfimynd",
          "Maskot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Maskot Animations til Vista Battery",
    "summary": "Ef þú kýs static interface án maskot motion í menus, turn Tako animations off í einn smella.",
    "steps": [
      {
        "title": "Opið Stillingar > Display & Forrit",
        "description": "Opið Stillingar og fara til Display & Forrit.",
        "keywords": [
          "Maskot Hreyfimynd",
          "Vista Battery"
        ]
      },
      {
        "title": "Rofi Maskot Animations",
        "description": "Skipta Maskot Animations á eða off anytime according til þinn visual preference.",
        "keywords": [
          "Hreyfimynd Rofi",
          "Display Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Using Heim Flokkur Chips til Skipta Topics Quickly",
    "summary": "flokkur bar hjá efst af Heim lets þú sía þinn straumur into Anime MV, Leikir, Tónlist Covers, eða Vlogs instantly.",
    "steps": [
      {
        "title": "Scroll Flokkur Bar hjá Efst af Heim",
        "description": "Á Heim, swipe horizontally across chips líkar við Allt, Anime MV, Leikir, Tónlist Covers, og Tutorials.",
        "keywords": [
          "Flokkur Chips",
          "Heim Straumur"
        ]
      },
      {
        "title": "Smella Þinn Desired Flokkur",
        "description": "myndband straumur uppfærslur hægri away; smella Allt til return til þinn blended Heim straumur.",
        "keywords": [
          "Heim Sía",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Myndbönd Með Ekki Interested",
    "summary": "Segja Heim recommendations þegar þú líkar ekki við suggested topic því future tillögur become sharper.",
    "steps": [
      {
        "title": "Smella Þrír Dots á Heim Myndband Spjald",
        "description": "Opið þrír-dot valmynd á einhver myndband spjald þú vilja til fjarlægja frá Heim.",
        "keywords": [
          "Ekki Interested",
          "Heim Straumur"
        ]
      },
      {
        "title": "Velja Ekki Interested og Valfrjálst Reason",
        "description": "myndband disappears immediately og þú getur provide endurgjöf líkar við Þegar watched eða Ekki minn interest.",
        "keywords": [
          "Recommendation Reason",
          "Tune Straumur"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Recommendations Frá Specific Rás",
    "summary": "Ef unfollowed rás keeps appearing í þinn tillögur, þagga þess recommendations easily.",
    "steps": [
      {
        "title": "Opið Þrír Dots á Einhver Myndband Frá Það Rás",
        "description": "Smella þrír-dot tákn á spjald í Heim eða Up Næsta.",
        "keywords": [
          "Gera Ekki Recommend",
          "Þagga Rás"
        ]
      },
      {
        "title": "Velja Don’t Recommend Rás",
        "description": "Myndbönd frá það rás stöðva appearing í Heim tillögur unless þú leita fyrir þau.",
        "keywords": [
          "Clean Straumur",
          "Preferences"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "Hvernig KuroTúba Heim Recommendations Vinna og Hvernig til Endurstilla Þau",
    "summary": "Læra hvað signals shape þinn Heim straumur og hvernig til endurstilla þinn recommendation prófíll frá scratch.",
    "steps": [
      {
        "title": "Skil Key Recommendation Signals",
        "description": "Tillögur reflect horfa saga, áskrifandi rásir, horfa completion rate, og líkaði við myndbönd.",
        "keywords": [
          "Heim Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Endurstilla Recommendations af Clearing Saga",
        "description": "Opið Stillingar > Persónuvernd & Gögn og skýrt Horfa & Leita Saga til byrja fresh.",
        "keywords": [
          "Endurstilla Algorithm",
          "Endurhlaða Straumur"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling og Customizing OLED Dökkt Þema (#00040C)",
    "summary": "KuroTúba features djúpt OLED dökkt þema með cyan accents (#2596vera) fyrir comfortable nótt viewing og AMOLED power savings.",
    "steps": [
      {
        "title": "Opið Þema í Display Stillingar",
        "description": "Fara til Stillingar > Display & Forrit > Forrit Þema.",
        "keywords": [
          "OLED Dökkt Þema",
          "AMOLED"
        ]
      },
      {
        "title": "Velja Dökkt, Ljóst, eða Fylgja Kerfi",
        "description": "Velja Dökkt Mode fyrir ultra-djúpt #00040C OLED contrast á compatible screens.",
        "keywords": [
          "Dökkt Mode",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Using KuroTúba Með Andróið TalkBack Skjár Reader",
    "summary": "Allt navigation items, action tákn, og myndband cards include descriptive labels fyrir Andróið skjár-reader notendur.",
    "steps": [
      {
        "title": "Virkja TalkBack í Andróið Accessibility Stillingar",
        "description": "Turn á Andróið’s skjár reader í þinn tæki kerfi accessibility stillingar.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Swipe Vinstri eða Hægri til Navigate Interactive Controls",
        "description": "TalkBack announces myndband titles, durations, rás names, og spilari control functions.",
        "keywords": [
          "Skjár Reader",
          "Spoken Navigation"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting Kerfi & Í-Forrit Letur Scale fyrir Auðveldari Reading",
    "summary": "KuroTúba respects kerfi letur scaling og provides dedicated texti sizing fyrir effortless readability.",
    "steps": [
      {
        "title": "Adjust Letur Stærð í Tæki Display Stillingar",
        "description": "Opið Andróið Stillingar > Display > Letur Stærð & Stíll til scale UI text.",
        "keywords": [
          "Letur Scale",
          "Readability"
        ]
      },
      {
        "title": "Scale Spilari Textar Independently",
        "description": "Inside spilari, smella Gear > Textar > Letur Stærð til resize textar separately.",
        "keywords": [
          "Texti Stærð",
          "Stórt Text"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Spilar Forsíða Lög & Anime OSTs Með Tónlist Mode",
    "summary": "Tónlist & Forsíða myndbönd carry athugasemd badge og stuðningur continuous spilunarlisti og bakgrunnur listening.",
    "steps": [
      {
        "title": "Velja Tónlist / Forsíða & Remix á Heim",
        "description": "Smella Forsíða & Remix chip hjá efst af Heim eða leita fyrir þinn favorite anisong.",
        "keywords": [
          "Tónlist Mode",
          "Forsíða & Remix"
        ]
      },
      {
        "title": "Virkja Bakgrunnur Spila eða Lykkja",
        "description": "Queue tónlist myndbönd sequentially eða turn á bakgrunnur hljóð til hlusta á meðan using annað apps.",
        "keywords": [
          "Anisong",
          "Tónlist Spilunarlisti"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Nýtt Anime Releases via Featured & Vinsælt",
    "summary": "Keep up með fresh sakuga cuts, weekly efst AMVs, og vinsælt umræður across samfélag.",
    "steps": [
      {
        "title": "Check Featured Myndbönd hjá Efst af Heim",
        "description": "Opið Heim til browse Featured Myndbönd curated af visual gæði og rising engagement.",
        "keywords": [
          "Featured Myndbönd",
          "Trending Anime"
        ]
      },
      {
        "title": "Explore Flokkur Trends",
        "description": "Nota flokkur chips til check vinsælt picks across Tónlist, Leikir, og Anime MV.",
        "keywords": [
          "Trending Charts",
          "Explore"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Using Adaptive Navigation Layouts á Tablets og Foldables",
    "summary": "Á breitt screens, tablets, og foldables, KuroTúba automatically adapts neðst navigation into hlið Navigation Rail.",
    "steps": [
      {
        "title": "Rotate Spjaldtölva eða Unfold Þinn Foldable Tæki",
        "description": "Einu sinni skjár width crosses spjaldtölva breakpoint, primary navigation moves cleanly til vinstri edge.",
        "keywords": [
          "Tablet Uppsetning",
          "Foldable"
        ]
      },
      {
        "title": "Fella saman eða Stækka Hliðarstika til Fit",
        "description": "Smella efst-vinstri valmynd tákn til stækka hliðarstika labels eða compact þau til tákn.",
        "keywords": [
          "Compact Hliðarstika",
          "Stórt Skjár"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Efni Tungumál og Svæðisbundið Recommendation Preferences",
    "summary": "Adjust þinn efni svæði þegar þú vilja vinsælt feeds tailored til Indonesia, Japan, eða Hnattrænt höfundar.",
    "steps": [
      {
        "title": "Opið Stillingar > Display & Forrit",
        "description": "Scroll til Location & Efni Tungumál inside Display & Forrit stillingar.",
        "keywords": [
          "Efni Svæði",
          "Japanese Höfundar"
        ]
      },
      {
        "title": "Velja Þinn Preferred Vinsælt Svæði",
        "description": "Velja Indonesia, Japan, eða Hnattrænt því þinn Heim straumur reflects þinn valið svæði.",
        "keywords": [
          "Indonesia",
          "Hnattrænt"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Using Hratt Leita Tillögur og Vinsæll Leitarorð",
    "summary": "Sem þú slá inn bara word eða tveir, autocomplete suggests matching anime þáttaröð og vinsælt topics.",
    "steps": [
      {
        "title": "Byrja Typing í KuroTúba Leita Bar",
        "description": "Slá inn fyrsta fáir letters af anime titill áður en hitting Leita.",
        "keywords": [
          "Leita Tillögur",
          "Autocomplete"
        ]
      },
      {
        "title": "Smella Tillaga eða Nota Refine Arrow",
        "description": "Smella einhver tillaga til leita hægri away, eða smella arrow tákn til refine það further.",
        "keywords": [
          "Refine Query",
          "Hratt Leita"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Leita Tillögur Based á Past Saga",
    "summary": "Keep þinn leita bar clean á deilt screens af pausing past leitarorð saga geymsla.",
    "steps": [
      {
        "title": "Fara til Stillingar > Persónuvernd & Gögn",
        "description": "Opið Persónuvernd & Gögn og scroll til Leita Saga stillingar.",
        "keywords": [
          "Gera hlé Leita Saga",
          "Clean Leita Bar"
        ]
      },
      {
        "title": "Virkja Gera hlé Leita Saga",
        "description": "Turn á Gera hlé Leita Saga því future queries eru ekki stored sem tillögur.",
        "keywords": [
          "Leita Persónuvernd",
          "Gera hlé"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Enabling Distraction-Ókeypis Focus Mode á Horfa Síða",
    "summary": "Fela hlið recommendations og athugasemdir temporarily á meðan immersing yourself í dramatic þættir.",
    "steps": [
      {
        "title": "Velja Theater Mode eða Fullur skjár í Spilari",
        "description": "Smella Theater Mode til spotlight breitt myndband viewport.",
        "keywords": [
          "Focus Mode",
          "Distraction-Ókeypis"
        ]
      },
      {
        "title": "Rofi Off Danmaku Temporarily Ef Needed",
        "description": "Smella Danmaku rofi til skýrt floating text meðan á key emotional scenes.",
        "keywords": [
          "Fela Danmaku",
          "Cinematic Mode"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Staðfest Badges og Tónlist Labels á Myndband Cards",
    "summary": "Læra hvað staðfest checkmarks, tónlist-athugasemd badges, og 60FPS/Búa merki mean across myndband cards.",
    "steps": [
      {
        "title": "Identify Blue Checkmarks og Tónlist Athugasemd Badges",
        "description": "blue checkmark marks official staðfest rás, á meðan tónlist athugasemd marks official listamaður releases.",
        "keywords": [
          "Staðfest Badge",
          "Tónlist Merki"
        ]
      },
      {
        "title": "Check Upplausn og Duration Badges á Thumbnails",
        "description": "neðst-hægri smámynd corner shows samtals duration, eða red Búa þegar streymi búa.",
        "keywords": [
          "Búa Badge",
          "Myndband Duration"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Using Langt-Ýta Fljótt Actions á Myndband Cards",
    "summary": "Vista til Horfa Síðar eða afrita tenglar hraðari af pressing og holding einhver myndband spjald á Heim.",
    "steps": [
      {
        "title": "Ýta og Hold Einhver Myndband Spjald fyrir 1 Sekúnda",
        "description": "Á Heim eða leita feeds, ýta og hold titill eða smámynd.",
        "keywords": [
          "Langt Ýta",
          "Context Valmynd"
        ]
      },
      {
        "title": "Velja Fljótt Action Frá Valmynd",
        "description": "Velja Vista til Horfa Síðar, Bæta við til Queue, Vista til Spilunarlisti, eða Deila.",
        "keywords": [
          "Fljótt Actions",
          "Queue"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Óviðeigandi Leita Niðurstöður eða Autocomplete Predictions",
    "summary": "Hjálpa keep leita clean af reporting misleading eða stefna-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Langt-Ýta Problematic Leita Tillaga",
        "description": "Inside autocomplete tillögur, ýta og hold óviðeigandi prediction röð.",
        "keywords": [
          "Tilkynna Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Velja Tilkynna Leita Prediction",
        "description": "Velja tilkynna reason og submit því okkar leita gæði lið getur umsögn og sía það.",
        "keywords": [
          "Leita Gæði",
          "Sía Tillögur"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Myndband Buffering, Stuttering, eða Hægt Spilun",
    "summary": "Stuttering eða buffering er venjulega caused af fluctuating net bandwidth, accumulated forrit skyndiminni, eða myndband upplausn það exceeds þinn tenging hraði.",
    "notes": "Ef buffering persists across allt myndbönd, check whether þinn tæki Battery Saver mode er throttling GPU performance.",
    "steps": [
      {
        "title": "Check Net Signal Stability",
        "description": "Ensure þinn Wi-Fi eða 4G/5G signal er steady. Þú getur próf af opening annar síða til staðfesta virkt gögn availability.",
        "keywords": [
          "Net Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Temporarily Lægri Myndband Upplausn",
        "description": "Smella Gear tákn á spilari og step down upplausn frá 1080p 60FPS til 720p eða 480p til lighten gögn hleður.",
        "keywords": [
          "Gear Tákn",
          "720p Upplausn",
          "480p Upplausn"
        ]
      },
      {
        "title": "Endurhlaða Spilari Session",
        "description": "Pull down á skjár til endurhlaða síða, eða loka spilari og reopen myndband.",
        "keywords": [
          "Endurhlaða Síða",
          "Endurhlaða"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Fixing Missing Hljóð eða Út-af-Samstilla Hljóð og Myndband",
    "summary": "Silent spilun eða hljóð lagging fáir sekúndur behind character lip-samstilla getur vera resolved með fáir fljótt hljóð calibration steps.",
    "notes": "KuroTúba's opening sequence uses hátt-definition stereo hljóð directly integrated með þinn tæki hljóð hardware.",
    "steps": [
      {
        "title": "Check Physical Media Hljóðstyrkur Level",
        "description": "Ýta þinn phone's physical Hljóðstyrkur Up hnappur. Ensure media slider er above 50% og ekki þaggað eða silenced af Gera Ekki Disturb.",
        "keywords": [
          "Hljóðstyrkur Up",
          "Media Slider",
          "Silent Mode"
        ]
      },
      {
        "title": "Check Bluetooth Hljóð Tæki Tenging",
        "description": "Ef using wireless earbuds eða speakers, gera auðvitað lágt-latency codec (AAC/aptX) er virkt til minimize Bluetooth hljóð lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Lágt Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync Myndband Spilari",
        "description": "Rewind 5 sekúndur af double-tapping vinstri hlið af skjár til re-align hljóð og myndband decoders.",
        "keywords": [
          "Rewind 5 Sekúndur",
          "Hljóð Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "Hvernig til Skýrt Forrit Skyndiminni og Uppfærsla Þinn KuroTúba Version",
    "summary": "Periodically clearing temporary skyndiminni skrár keeps KuroTúba lightweight, snappy, og ókeypis af interface glitches.",
    "notes": "Clearing skyndiminni aldrei deletes þinn reikningur eða Horfa Síðar queue.",
    "steps": [
      {
        "title": "Opið KuroTúba Stillingar",
        "description": "Opið Stillingar frá forrit navigation hliðarstika.",
        "keywords": [
          "Stillingar",
          "Forrit Skyndiminni"
        ]
      },
      {
        "title": "Velja Skýrt Skyndiminni Option",
        "description": "Scroll til Geymsla & Gögn og smella Skýrt Forrit Skyndiminni. Temporary skrár og thumbnails eru fjarlægt án deleting þinn án nettengingar niðurhal.",
        "keywords": [
          "Skýrt Skyndiminni",
          "Geymsla & Gögn",
          "Temporary Skrár"
        ]
      },
      {
        "title": "Check fyrir Nýjasta Version Uppfærslur",
        "description": "Undir Um KuroTúba, smella Check fyrir Uppfærslur til verify þú eru running nýjasta bug fixes og 60FPS stability improvements.",
        "keywords": [
          "Um KuroTúba",
          "Check Uppfærslur",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Fixing Black Myndband Skjár Á meðan Hljóð Keeps Spilar",
    "summary": "black picture með working hljóð er typically caused af hardware myndband decoder initialization hiccup eða PiP window transition.",
    "steps": [
      {
        "title": "Skipta Upplausn Einn Step til Endurstilla Decoder",
        "description": "Smella Gear Tákn > Myndband Gæði, velja öðruvísi upplausn (e.g., 1080p til 720p), þá skipta til baka.",
        "keywords": [
          "Black Skjár",
          "Decoder Endurstilla"
        ]
      },
      {
        "title": "Uppfærsla Andróið Kerfi WebView og Endurræsa Forrit",
        "description": "Ensure Andróið Kerfi WebView er up til dagsetning, þá swipe KuroTúba lokað frá Nýlegur Apps og relaunch.",
        "keywords": [
          "Kerfi WebView",
          "Endurræsa Forrit"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Unexpected Forrit Crashes (Force Loka)",
    "summary": "Prevent sudden crashes af freeing up bakgrunnur RAM og clearing corrupted WebView skyndiminni skrár.",
    "steps": [
      {
        "title": "Loka Þungt Bakgrunnur Apps",
        "description": "Fara adequate ókeypis RAM og hjá minnst 1 GB af ókeypis internal geymsla áður en spilar 4K 60FPS streams.",
        "keywords": [
          "Force Loka",
          "Tæki RAM"
        ]
      },
      {
        "title": "Skýrt Forrit Skyndiminni í Andróið Stillingar",
        "description": "Fara til Tæki Stillingar > Apps > KuroTúba > Geymsla > Skýrt Skyndiminni (avoid Skýrt Gögn ef þú hafa án nettengingar niðurhal).",
        "keywords": [
          "Andróið Skýrt Skyndiminni",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Fixing Fullur skjár Ekki Rotating Automatically til Landscape",
    "summary": "Ef pressing fullur skjár eða tilting þinn sími fails til skipta orientation, check þinn Andróið kerfi rotation lock.",
    "steps": [
      {
        "title": "Check Sjálfvirkt-Rotate Rofi í Andróið Fljótt Stillingar",
        "description": "Swipe down þinn staða bar og verify það Sjálfvirkt-Rotate er turned á.",
        "keywords": [
          "Auto-Rotate",
          "Fullur skjár"
        ]
      },
      {
        "title": "Smella Fullur skjár Frame Tákn Manually",
        "description": "Smella corner-brackets fullur skjár tákn í neðst-hægri spilari corner til force landscape án relying á gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Samstillir Physical Sími Hljóðstyrkur Buttons með KuroTúba Spilari Slider",
    "summary": "KuroTúba integrates hardware AudioManager viðburðir því pressing þinn phone's hlið hljóðstyrkur keys stays í samstilla með í-spilari hljóðstyrkur bar.",
    "steps": [
      {
        "title": "Ensure Hljóðstyrkur Keys Control Media Streymi",
        "description": "Inside KuroTúba spilari, Hljóðstyrkur Up/Down keys automatically control Andróið media hljóð streymi.",
        "keywords": [
          "Physical Hljóðstyrkur",
          "Media Streymi"
        ]
      },
      {
        "title": "Check Gera Ekki Disturb eða Öruggt Hljóðstyrkur Limits",
        "description": "Ef hljóðstyrkur stops increasing past 70%, check fyrir Andróið's Öruggt Headphone Hljóðstyrkur Limit viðvörun prompt.",
        "keywords": [
          "Hljóðstyrkur Limit",
          "Samstilla"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled eða Hægt Forrit Opening Intro Hreyfimynd",
    "summary": "KuropeningH/KuropeningV launch intro adapts automatically til skjár orientation með 7.5-sekúnda öryggi timeout.",
    "steps": [
      {
        "title": "Bíða fyrir Automatic Transition til Heim",
        "description": "Ef CPU load er hátt hjá startup, forrit automatically skips past intro eftir fáir sekúndur into Heim.",
        "keywords": [
          "Forrit Intro",
          "Heim Transition"
        ]
      },
      {
        "title": "Keep Tæki Orientation Steady fyrir Fyrsta 3 Sekúndur",
        "description": "Avoid rotating þinn tæki repeatedly meðan á opening hreyfimynd því native spilari gerir ekki endurhlaða asset.",
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Myndband Upphleðslur Stuck hjá Certain Percentage",
    "summary": "Halda áfram stórt myndband upphleðslur interrupted af net switches eða tæki sofa mode.",
    "steps": [
      {
        "title": "Temporarily Keep Skjár Á / Unrestrict Battery Á meðan Hleður upp",
        "description": "Keep skjár virkt eða exempt KuroTúba frá bakgrunnur battery throttling þegar hleður upp skrár yfir 1 GB.",
        "keywords": [
          "Hlaða upp Stuck",
          "Battery"
        ]
      },
      {
        "title": "Halda áfram frá Höfundur Studio Drafts",
        "description": "Re-velja sama myndband skrá í Studio; upphleðslur automatically halda áfram frá síðasta klárað chunk þegar supported.",
        "keywords": [
          "Halda áfram Hlaða upp",
          "Studio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Fixing Thumbnails og Rás Avatars Failing til Load á Heim",
    "summary": "Fix gray placeholder boxes eða broken mynd tákn af checking DNS síur og refreshing mynd skyndiminni.",
    "steps": [
      {
        "title": "Check Whether Einka DNS eða Ad-Blockers Loka á Assets",
        "description": "Aggressive DNS reglur getur loka á external mynd CDNs. Reyna temporarily switching off sérsniðið Einka DNS.",
        "keywords": [
          "Missing Thumbnails",
          "Einka DNS"
        ]
      },
      {
        "title": "Pull Down Heim Skjár til Endurhlaða",
        "description": "Pull til endurhlaða eða skýrt mynd skyndiminni undir Stillingar > Geymsla & Gögn.",
        "keywords": [
          "Pull til Endurhlaða",
          "Mynd Skyndiminni"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Battery Drain Á meðan Watching 60FPS Anime",
    "summary": "60FPS og 4K decoding demand hærra GPU throughput; fylgja þessi tips til preserve battery meðan á langt viewing sessions.",
    "steps": [
      {
        "title": "Nota 720p eða Standard 1080p Below 25% Battery",
        "description": "Stepping down frá 4K til 1080p eða 720p cuts hardware myndband decoding power usage substantially.",
        "keywords": [
          "Vista Battery",
          "60FPS"
        ]
      },
      {
        "title": "Nota OLED Dökkt Þema og Moderate Brightness",
        "description": "#00040C dökkt þema turns off black OLED pixels og keeps þinn sími running cooler.",
        "keywords": [
          "OLED Display",
          "Tæki Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Sími Overheating Meðan á Búa Streams eða 4K Spilun",
    "summary": "Prevent thermal throttling og frame drops caused af tæki heat buildup meðan á extended viewing sessions.",
    "steps": [
      {
        "title": "Fjarlægja Þykkt Cases og Avoid Hratt Charging Á meðan Watching",
        "description": "Hratt charging simultaneously með 60FPS streymi dramatically increases battery heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Turn Off Ambient Mode og Step Down til 720p60",
        "description": "Gefa þinn sími 5-mínúta cooldown eða reduce GPU workload af disabling extra visual shaders.",
        "keywords": [
          "Reduce GPU Load",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Fixing Bluetooth Hljóð Delay á TWS Earbuds og Heyrnartól",
    "summary": "Ef hljóð lags fraction af sekúnda behind myndband á wireless heyrnartól, virkja lágt-latency mode á þinn hljóð gear.",
    "steps": [
      {
        "title": "Turn Á Leikur / Lágt Latency Mode í Þinn Earbuds Forrit",
        "description": "Mest modern TWS earbuds include Leikur Mode það drops Bluetooth latency frá ~250ms til undir 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Leikur Mode"
        ]
      },
      {
        "title": "Skipta Hljóð Codec í Andróið Stillingar Ef Needed",
        "description": "Nota AAC eða aptX Adaptive codecs þar sem supported og reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Display Fit fyrir Notches, Punch-Holes & Edge-til-Edge Screens",
    "summary": "KuroTúba fully supports Andróið Edge-til-Edge insets því staða bars og navigation gestures aldrei obscure interactive controls.",
    "steps": [
      {
        "title": "Nota Native 16:9 Fit Ef Myndavél Cutout Covers Textar",
        "description": "Pinch inward meðan á fullur skjár spilun til return myndband inside öruggt margins away frá front myndavél cutout.",
        "keywords": [
          "Myndavél Cutout",
          "Edge-til-Edge"
        ]
      },
      {
        "title": "Check Andróið Fullur skjár Forrit Cutout Stilling",
        "description": "Undir Andróið Stillingar > Display > Myndavél Cutout / Fullur skjár Apps, ensure KuroTúba er set til Sjálfvirkt.",
        "keywords": [
          "Punch-Hole",
          "Staða Bar"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Using KuroTúba í Split-Skjár og Multi-Window Mode",
    "summary": "Horfa anime í efst hálft af þinn skjár á meðan taking notes eða replying til skilaboð í neðst hálft á Andróið.",
    "steps": [
      {
        "title": "Opið Nýlegur Apps og Smella KuroTúba Forrit Tákn",
        "description": "Smella KuroTúba tákn above þess preview spjald í Andróið Nýlegur Apps switcher.",
        "keywords": [
          "Split Skjár",
          "Multi-Window"
        ]
      },
      {
        "title": "Velja Split Skjár og Velja Sekúnda Forrit",
        "description": "KuroTúba's responsive UI automatically adapts til þröngt container dimensions.",
        "keywords": [
          "Responsive Uppsetning",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Fixing Virtual Keyboard Covering Athugasemd eða Danmaku Input Fields",
    "summary": "Ef á-skjár keyboard obscures athugasemd input box á meðan typing, adjust scroll focus eða skipta orientation temporarily.",
    "steps": [
      {
        "title": "Scroll Athugasemd Drawer Up Slightly Áður en Typing",
        "description": "Smella athugasemd box því viewport scrolls input cleanly above mjúkt keyboard.",
        "keywords": [
          "Mjúkt Keyboard",
          "Athugasemd Box"
        ]
      },
      {
        "title": "Nota Portrait Mode fyrir Langt Athugasemdir",
        "description": "Hold sími vertically þegar composing lengri svör fyrir maximum reading space above keyboard.",
        "keywords": [
          "Portrait Mode",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Spilari Villa Skilaboð eða Unsupported Format Viðvaranir",
    "summary": "Resolve spilun errors caused af útrunnið media streymi tokens eða sudden tenging drops.",
    "steps": [
      {
        "title": "Smella Reyna aftur á Spilari Villa Overlay",
        "description": "Smella Endurhlaða í miðja af spilari til request fresh, valid streymi URL.",
        "keywords": [
          "Spilari Villa",
          "Endurhlaða"
        ]
      },
      {
        "title": "Check Þinn Andróið Kerfi Dagsetning & Tími",
        "description": "út-af-samstilla tæki clock getur cause HTTPS streymi certificate checks til fail.",
        "keywords": [
          "Automatic Tími",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Fixing Delayed Push Tilkynningar fyrir Nýtt Upphleðslur",
    "summary": "Ensure Andróið battery optimization er ekki putting KuroTúba's bakgrunnur tilkynning listener til sofa.",
    "steps": [
      {
        "title": "Set KuroTúba Battery Usage til Unrestricted",
        "description": "Opið Tæki Stillingar > Apps > KuroTúba > Battery og velja Unrestricted.",
        "keywords": [
          "Delayed Tilkynningar",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Allow Bakgrunnur Gögn Usage",
        "description": "Verify kerfi Gögn Saver er ekki blocking bakgrunnur net gögn fyrir KuroTúba.",
        "keywords": [
          "Bakgrunnur Gögn",
          "Push Tilkynning"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, og Einka DNS Compatibility Á meðan Streymi",
    "summary": "Distant VPN tunnels getur bottleneck 60FPS streymi throughput eða trigger extra öryggi challenges.",
    "steps": [
      {
        "title": "Gera hlé VPN Temporarily Meðan á Þungt Buffering",
        "description": "Connect directly through þinn heimabyggð ISP til reach nearest lágt-latency CDN edge server.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Nota Split Tunneling Ef VPN Er Nauðsynlegt",
        "description": "Bypass KuroTúba í þinn VPN app's Split Tunneling listi því myndband streams hlaupa hjá fullt hraði.",
        "keywords": [
          "Split Tunneling",
          "Fullt Speed"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Fixing Visual Glitches eða UI Stutter á Older GPUs",
    "summary": "Optimize scrolling og hreyfimynd smoothness á budget eða older Andróið hardware.",
    "steps": [
      {
        "title": "Turn Off Maskot Animations og Reduce Motion",
        "description": "Opið Stillingar > Appearance & Forrit og slökkva Tako Maskot Animations / Reduce Motion til ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Uppfærsla Andróið Kerfi WebView frá Spila Verslun",
        "description": "Updating WebView installs nýjasta Chromium hardware acceleration fixes.",
        "keywords": [
          "Uppfærsla WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering Forrit Ef Blank Skjár Appears á Navigation",
    "summary": "Nota built-í Endurhlaða hnappur eða Villa Boundary recovery whenever síða module fails til load.",
    "steps": [
      {
        "title": "Smella Endurhlaða á Recovery Overlay",
        "description": "Hver skoða er varið af ErrorBoundary offering Reyna aftur og Til baka til Heim recovery actions.",
        "keywords": [
          "Blank Skjár",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Loka Forrit frá Nýlegur Apps og Relaunch",
        "description": "Closing og reopening spawns fresh WebView renderer process.",
        "keywords": [
          "Fresh Renderer",
          "Nýlegur Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Minimum Andróið OS Requirements og Tæki Specifications",
    "summary": "Check það þinn sími eða spjaldtölva meets baseline requirements fyrir slétt 60FPS spilun, Rödd Leita, og KuroStutt.",
    "steps": [
      {
        "title": "Verify Minimum Andróið Version (Andróið 7.0 / API 24)",
        "description": "KuroTúba supports Andróið 7.0 Nougat og newer, með peak performance á Andróið 10 through Andróið 16.",
        "keywords": [
          "Andróið 7.0",
          "API 24"
        ]
      },
      {
        "title": "Ensure Adequate RAM og Ókeypis Geymsla",
        "description": "Hjá minnst 3 GB af RAM og 500 MB af ókeypis geymsla eru recommended fyrir caching og án nettengingar niðurhal.",
        "keywords": [
          "3 GB RAM",
          "Minimum Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Screenshot Attachment Upphleðslur í Hjálpa Miðja",
    "summary": "Ef screenshot fails til attach á Hafa samband Okkur form, verify mynd format og 5 MB skrá stærð limit.",
    "steps": [
      {
        "title": "Nota PNG, JPG, eða WebP Mynd Formats",
        "description": "Avoid selecting RAW myndavél skrár eða PDFs í Hjálpa Miðja screenshot picker.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Limit"
        ]
      },
      {
        "title": "Resize eða Crop Myndir Stærra En 5 MB",
        "description": "Standard sími screenshots eru typically 300 KB–2 MB; crop til relevant area ef oversized.",
        "keywords": [
          "Compress Mynd",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Using Andróið Til baka Hnappur til Dismiss Modals og Drawers",
    "summary": "Pressing Andróið Til baka hnappur eða edge gesture cleanly exits fullur skjár mode, closes opið drawers, eða navigates til baka til Heim.",
    "steps": [
      {
        "title": "Ýta Til baka Einu sinni til Exit Fullur skjár Myndband",
        "description": "Á meðan watching í landscape fullur skjár, til baka gesture exits smoothly til baka til standard horfa síða.",
        "keywords": [
          "Til baka Hnappur",
          "Gesture Navigation"
        ]
      },
      {
        "title": "Ýta Til baka til Return til Fyrri Síða",
        "description": "Í-forrit HashRouter navigation saga integrates seamlessly með Andróið's kerfi Til baka handling.",
        "keywords": [
          "HashRouter",
          "Til baka Navigation"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Klára Diagnostic Upplýsingar Þegar Contacting Stuðningur",
    "summary": "Hjálpa KuroTeam engineers resolve bugs hraðari af including þinn forrit version, tæki model, og reproduction steps.",
    "steps": [
      {
        "title": "Check Forrit Version í Stillingar > Um",
        "description": "Athugasemd KuroTúba build number (e.g., v1.1.8+Stable.202611292200) og þinn Andróið sími model.",
        "keywords": [
          "Diagnostic Upplýsingar",
          "Forrit Version"
        ]
      },
      {
        "title": "Submit Nánar í Hafa samband Okkur Form",
        "description": "Describe steps leading up til villa, exact villa text sýnt, og attach screenshot ef í boði.",
        "keywords": [
          "Hafa samband Okkur",
          "Bug Tilkynna"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Heimabyggð Geymsla Database (IndexedDB)",
    "summary": "Ef heimabyggð horfa saga eða guest session gögn fails til vista due til geymsla corruption, safely re-initialize heimabyggð database.",
    "steps": [
      {
        "title": "Samstilla eða Athugasemd Mikilvægt Items Fyrsta",
        "description": "Ef signed í til reikningur, þinn samstillt gögn remains preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Heimabyggð Endurstilla"
        ]
      },
      {
        "title": "Hlaupa Skyndiminni & Heimabyggð Session Cleanup í Stillingar",
        "description": "Fara til Stillingar > Geymsla & Gögn, velja Endurstilla Heimabyggð Skyndiminni, og relaunch forrit.",
        "keywords": [
          "Endurstilla Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Hvernig til Fá Byrjað og Navigate KuroTúba Heim Síða",
    "summary": "fljótt leiðbeiningar til using navigation bar, instant leita, og Stuttmyndbönd, Áskriftir, og Safn flipar.",
    "steps": [
      {
        "title": "Velja Efni Svæði á Heim",
        "description": "Nota flokkur flipar such sem Anime, Donghua, Tónlist, eða Leikir hjá efst af Heim til sía straumur í real tími.",
        "keywords": [
          "heim",
          "navigation",
          "getting byrjað",
          "svæði"
        ]
      },
      {
        "title": "Nota \"?\"Keyboard Shortcut",
        "description": "Ýta spurning mark (?) key hjá einhver tími til skoða allt spilari og navigation shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTúba sem Heim Skjár Forrit (PWA)",
    "summary": "Install KuroTúba til þinn Andróið eða borðtölva heim skjár fyrir fullur skjár experience og án nettengingar niðurhal aðgangur.",
    "steps": [
      {
        "title": "Fara til Stillingar -> Hjálpa & Stefna -> Um KuroTúba",
        "description": "Smella Install KuroTúba Forrit hnappur eða nota Install tákn í þinn vafri heimilisfang bar.",
        "keywords": [
          "pwa",
          "install",
          "forrit",
          "án nettengingar"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Rás Áskriftir og Nýjasta Straumur Síur",
    "summary": "Organize þinn favorite rásir, raða nýjasta upphleðslur, og flytja inn/flytja út OPML áskrift lists.",
    "steps": [
      {
        "title": "Opið Áskriftir Valmynd",
        "description": "Smella Áskriftir tákn í navigation til skoða nýjasta releases exclusively frá rásir þú fylgja.",
        "keywords": [
          "áskriftir",
          "gerast áskrifandi",
          "straumur"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Fara til Stillingar -> Íþróað -> Geymsla & Gögn til flytja út eða flytja inn OPML áskrift lists.",
        "keywords": [
          "opml",
          "flytja út",
          "flytja inn",
          "rss"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "Subscribing til Opinbert Rás RSS 2.0 og Atom 1.0 Feeds",
    "summary": "Hver höfundur rás provides official RSS/Atom straumur tengill það automatically excludes einka og Vault myndbönd.",
    "steps": [
      {
        "title": "Afrita RSS Tengill frá Rás Prófíll",
        "description": "Opið höfundur rás síða og velja RSS / Atom Straumur option til afrita það into external straumur reader.",
        "keywords": [
          "rss",
          "atom",
          "straumur"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Reading Horfa Tími Statistics Charts (Daily, Weekly, Monthly)",
    "summary": "Track samtals mínútur watched, daily averages, og flokkur breakdowns via Stillingar -> Tími Management.",
    "steps": [
      {
        "title": "Velja Dagur, Vika, eða Mánuður Range",
        "description": "Fara til Stillingar -> 2) Tími Management og smella Dagur, Vika, eða Mánuður á Statistics Chart spjald.",
        "keywords": [
          "horfa tími",
          "statistics",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Enabling Bedtime Reminders, Break Alerts, og Daily Stuttmyndbönd Limits",
    "summary": "Set bedtime reminder schedule (HH:MM), periodic break reminders, og daily Stuttmyndbönd straumur limit með unlock PIN.",
    "steps": [
      {
        "title": "Configure Bedtime Klukkustundir og Break Interval",
        "description": "Rofi á Bedtime Reminder og velja byrja/enda times. Ef Stuttmyndbönd limit er reached, unlock það með þinn Parental Control PIN þegar virkt.",
        "keywords": [
          "bedtime",
          "break",
          "stuttmyndbönd limit",
          "pin"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Differences Between Tæki Master Rofi, Gera Ekki Disturb (DND), og Reikningur Öryggi",
    "summary": "Master Rofi manages tæki OS tilkynning leyfi, á meðan Reikningur Öryggi Alerts remain virkt even þegar DND er á.",
    "steps": [
      {
        "title": "Opið Stillingar -> 3) Tilkynningar",
        "description": "Smella efst röð til manage OS leyfi. Nota DND til silence regular tilkynningar án blocking critical reikningur öryggi alerts.",
        "keywords": [
          "tilkynningar",
          "dnd",
          "öryggi",
          "leyfi"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configuring Scheduled Digests og Hljótt Klukkustundir",
    "summary": "Bundle daily eða weekly rás alerts into einn klár digest og virkja automatic Hljótt Klukkustundir.",
    "steps": [
      {
        "title": "Virkja Scheduled Digest & Rás Reglur",
        "description": "Fara til Stillingar -> Tilkynningar -> Scheduled Digest eða configure Hljótt Klukkustundir í Íþróað Stillingar -> Tilkynningar.",
        "keywords": [
          "digest",
          "samantekt",
          "hljótt klukkustundir"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Hver Getur Athugasemd, Svara, og Senda Direct Skilaboð",
    "summary": "Restrict interactions til Everyone eða Followed Notendur Aðeins independently through Skilaboð Stillingar.",
    "steps": [
      {
        "title": "Opið Anti-Áreitni Controls Submenu",
        "description": "Fara til Stillingar -> 4) Skilaboð Stillingar -> Anti-Áreitni Alerts og configure hver interaction hópur independently.",
        "keywords": [
          "anti-áreitni",
          "athugasemdir",
          "dm",
          "loka á"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Managing Lokað á Leitarorð og Reikningur Blocklists",
    "summary": "Sía ruslpóstur phrases automatically, bæta við sérsniðið lokað á words, eða leita og afloka reikningar frá þinn blocklist.",
    "steps": [
      {
        "title": "Manage Leitarorð & Blocklist",
        "description": "Í Skilaboð Stillingar, opið Manage Sjálfgefið Blocklist Leitarorð til breyta síur eða Blocklist Management til afloka reikningar.",
        "keywords": [
          "leitarorð",
          "ruslpóstur",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Enabling Accessibility Spilari, AAA Hátt Contrast, og AMOLED Mode",
    "summary": "Customize Hátt Contrast themes, letur scaling up til 150%, 56px touch targets, og reduced motion.",
    "steps": [
      {
        "title": "Virkja Accessibility Spilari & Þema Studio",
        "description": "Fara til Stillingar -> 11) Accessibility eða Íþróað Stillingar -> Display & Þema til customize contrast, letur scale, og motion mode.",
        "keywords": [
          "accessibility",
          "hátt contrast",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Using Hljóð Lýsing (AD), SDH Textar, og Sign Tungumál Overlays",
    "summary": "spilari supports bakgrunnur hljóð ducking þegar AD er virkt, texti scaling, og sign tungumál overlay window.",
    "steps": [
      {
        "title": "Configure Accessibility Track Preferences",
        "description": "Fara til Stillingar -> Íþróað -> Textar & Accessibility Tracks til prioritize SDH, Hljóð Lýsing, og texti letur stærð.",
        "keywords": [
          "hljóð lýsing",
          "sdh",
          "sign tungumál",
          "textar"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Myndband Frames, Myndband Loops, og Mynd Watermarks",
    "summary": "Capture PNG/WebP frames eða up til 5-sekúnda myndband loops með valfrjálst watermarks og fljótt deila stuðningur.",
    "steps": [
      {
        "title": "Configure Watermarks & Fljótt Deila",
        "description": "Í Stillingar -> 5) Annað Stillingar, velja þinn Mynd Watermark position (Off, Miðja, Neðst Hægri) áður en capturing frames í spilari.",
        "keywords": [
          "watermark",
          "capture",
          "screenshot",
          "brot"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Adding Timestamp Notes, X-Ray Cards, og Tími Capsules",
    "summary": "Bookmark key myndband moments með persónulegt notes, browse character trivia via X-Ray, eða schedule Tími Capsule.",
    "steps": [
      {
        "title": "Opið Notes eða X-Ray Flipi á Horfa Síða",
        "description": "Á meðan watching myndband, nota X-Ray & Notes spjald til vista timestamps eða inspect þáttur trivia.",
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
    "title": "Learning Japanese & Anime Skilmálar með Læra Mode",
    "summary": "Display dual bilingual textar, endurtaka segments með -B looping, og vista nýtt vocabulary til þinn læra deck.",
    "steps": [
      {
        "title": "Opið Læra Mode Síða (/læra)",
        "description": "Velja subtitled myndband og virkja dual texti display og sentence looping.",
        "keywords": [
          "læra",
          "learning",
          "dual textar",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Tracking Þáttaröð Release Schedules og Joining Hringur Communities",
    "summary": "Skoða weekly þáttur release calendar og discuss nýjasta þáttur theories með aðdáandi Circles.",
    "steps": [
      {
        "title": "Opið Release Calendar & Circles Síður",
        "description": "Nota Release Calendar valmynd til virkja anime/þáttaröð uppfærsla reminders og Circles síða fyrir umræða herbergi.",
        "keywords": [
          "calendar",
          "þáttaröð",
          "hringur",
          "samfélag"
        ]
      }
    ]
  }
};

export const isCatalogs = {
  "costumeThemeLabels": {
    "all": "Allt Themes",
    "classic": "Classic & Iconic",
    "sports": "Íþróttir Arena",
    "professions": "Professions",
    "fantasy": "Fantasy & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Tónlist & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Dýr",
    "adventure": "Adventure & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-white sailor cap með joyful haf-breeze expression og kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pink ribbon með blushing idol gaze og blossom bros."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor með pixel-optic stare og cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Limited seasonal festival mask með mischievous grin og lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted fyrir Haf Sovereigns með regal serene eyes."
    },
    "kuro_director": {
      "name": "Kuro Studio Leikstjóri",
      "description": "Studio beret, clapperboard prop, og sharp creative leikstjóri focus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, og bow tie."
    },
    "star_guardian": {
      "name": "Starlight Guardian Kuro",
      "description": "Celestial beret með glowing stjarna glasses og magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing með fiery justice eyes."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, og fótbolti ball tilbúið fyrir kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, og outstretched ball vista."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee eyes með whistle blown og yellow/red spjald tilbúið."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin með court headband og spinning körfubolti."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Flott wink beneath crisp sól visor á meðan swinging tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-hratt badminton focus með sweatdrop og feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Heim Hlaupa Slugger",
      "description": "Cheeky slugger wink með batting cap og wooden heim-hlaupa bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Rólegur martial listir focus, white-red hachimaki, og championship gold medal."
    },
    "swimmer_splash": {
      "name": "Haf Butterfly Swimmer",
      "description": "Cheerful splash eyes behind tinted synda goggles og synda cap."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek íþrótt visor, og energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet með tinted visor og checkered victory flag!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-til baka shades, tropical lei collar, og bjart surfboard."
    },
    "skater_street": {
      "name": "Gata Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, og gata skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp single-eye aim með quiver collar og wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined face lifting þungt steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze með crisp fencing foil og victory stance."
    },
    "master_chef": {
      "name": "Fimm-Stjarna Master Chef",
      "description": "Gladur rosy bros undir hávaxinn white chef toque á meðan whisking up soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, og magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Djúpt Space Astronaut",
      "description": "Breitt starry eyes inside gleaming space helmet holding laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Góður reassuring bros með head-mirror reflector, stethoscope, og care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare undir yellow rescue helmet með water hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol eyes behind flott aviators, peaked cap, og whistle."
    },
    "pilot_sky": {
      "name": "Himinn Captain Aviator",
      "description": "Dashing aviator goggles á flight cap með golden wing badge og compass."
    },
    "scholar_grad": {
      "name": "Efst Honor Graduate",
      "description": "Studious round glasses, mortarboard cap, crimson tie, og stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic eyes, velvet beret, og colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin með welding goggles, öryggi helmet, og wrench."
    },
    "photo_journalist": {
      "name": "Scoop Myndavél Reporter",
      "description": "Alert myndavél-flash bros með ýta cap og DSLR myndavél tilbúið."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin með þykkt mustache og trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Stjarna Wizard",
      "description": "Glowing mystical eyes undir starry pointed hat holding arcane wand."
    },
    "paladin_knight": {
      "name": "Silver Crest Paladin",
      "description": "Noble determined eyes behind steel helm crest með sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet og wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful eyes beneath floating golden halo með healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin með sætt crimson horns og glowing potion flask."
    },
    "potion_witch": {
      "name": "Miðnætti Brew Witch",
      "description": "Sly köttur-líkar við wink undir breitt witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning opið ancient spellbook af glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic eyes framed af golden circlet og floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy eyes, playful tongue blep, og twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit eyes með fiery scarf og crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Heart-sparkling eyes beneath pearlescent unicorn horn og blóm scarf."
    },
    "pirate_corsair": {
      "name": "Sjö Seas Captain",
      "description": "Daring pirate grin með tricorne hat, gold trim, og shiny treasure mynt!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused spilari eyes með RGB neon headset og wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Frame Mecha Pilot",
      "description": "Zero-G combat gaze wearing V-fin mecha crest og tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon pink með amazed opið mouth."
    },
    "android_ai": {
      "name": "Holo-Core Andróið Unit",
      "description": "Digital pixel optics, twin cyber antennae, og floating holo spjaldtölva."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Krakki",
      "description": "Cheeky pixel shades, cap, og retro console controller tilbúið fyrir hátt score."
    },
    "cyber_hacker": {
      "name": "Neon Net Netrunner",
      "description": "Mysterious nótt-vision optics cracking firewalls á holographic deck."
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
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Stjarna",
      "description": "Twin glowing neon cyber heyrnartól með sparkling stjarna idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze watching tími bend through golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze undir golden crescent kabuto og katana."
    },
    "shinobi_shadow": {
      "name": "Miðnætti Shadow Ninja",
      "description": "Sharp shinobi eyes beneath metal headband protector og spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit eyes með white-red fox ears og lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Flott hálft-lidded stoic stare shaded af breitt bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype með twisted matsuri headband og twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, og painted folding aðdáandi."
    },
    "onsen_relax": {
      "name": "Heitt Vor Onsen Towel",
      "description": "Blissful steamed-út sleepy bros með folded white towel á head og matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing góður fortune með festival lantern."
    },
    "tengu_wind": {
      "name": "Fjall Tengu Spirit",
      "description": "Mischievous fjall spirit með red oni mask charm og sacred wind aðdáandi."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, og fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Stage Miðja Stjarna Idol",
      "description": "Dazzling starlight eyes, sparkling tiara, ribbon, og glowing tónleikar mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink með stjarna shades og blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping bros wearing studio DJ cans og holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise með conductor hat, bow tie, og baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful lokað-eye expression spilar polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Miðnætti Jazz Brass",
      "description": "Slétt soulful groove með dökkt shades, beret, og golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Aðdáandi Lightstick",
      "description": "Heart-eyes idol supporter cheering loudly með glowing dual-litur lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Söngur heart út með heart-shaped glasses og wireless hljóðnemi!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Læra Beats",
      "description": "Drowsy peaceful vibe undir cozy heyrnartól með steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked brot, og drumsticks."
    },
    "boba_lover": {
      "name": "Brown Sugar Boba Aðdáandi",
      "description": "Cheeks puffed sipping pearl boba tea beneath adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Hlýtt delighted bros, berry beret, apron, og crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte List Barista",
      "description": "Charming café wink með green barista visor, apron, og latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Heart-filled eyes decorating sweet pastries með cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Refreshed gladur blep licking towering double-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Nótt",
      "description": "Spenntur cheesy grin holding heitt melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Rólegur traditional hospitality serving frothy Uji matcha tea."
    },
    "onigiri_picnic": {
      "name": "Morgunn Picnic Onigiri",
      "description": "Rushing morgunn toast-stíll sætt mouth chomping seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Treat",
      "description": "Drooling gladur sparkle eyes holding hlýtt golden fiskur-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka Takoyaki Flipper",
      "description": "Stoltur sizzling chef squint með frying pan flipping heitt octopus balls!"
    },
    "neko_black_cat": {
      "name": "Miðnætti Neko Ears",
      "description": "Mischievous köttur-slit eyes, whiskers, bell collar, og yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, feiminn rosy blush, og strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable eyes inside round panda hoodie hugging cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Dagur Froggy",
      "description": "Cheerful round frog hoodie keeping þurrt með giant green blað umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Spenntur bouncy puppy eyes inside fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Hlýtt Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, mjúkt freckles, og dripping jar af honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round sætt penguin hood með vetur scarf og squeaky yellow rubber duck!"
    },
    "dino_chomp": {
      "name": "Lítið Chomp Dino",
      "description": "Fierce ennþá sætt toothy dino rawr inside spiked green dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity eyes, twin bobble antennae, og sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Miðnætti Stjarna Pajamas",
      "description": "Cozy hálft-asleep bros með cloud sofa mask pushed up & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Blað Sprout",
      "description": "Zen serene lokað bros með fresh lítið green blað sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles á fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting eyes undir pith helmet peeking through binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild Vestur Sheriff Tako",
      "description": "Sly squinting standoff stare með breitt cowboy hat og golden stjarna badge!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly breitt-eyed underwater wonder með scuba mask og treasure mynt!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin með straw sól hat og fishing rod cast til haf!"
    },
    "santa_holiday": {
      "name": "Vetur Santa Kuro",
      "description": "Jolly rosy-cheeked Santa bros með fluffy beard-mustache & gjöf box!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-sætt jack-o-lantern grin carrying trick-eða-treat bucket!"
    },
    "spring_botanist": {
      "name": "Vor Meadow Florist",
      "description": "Gentle beaming bros undir braided blóm crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Haust Maple Knit",
      "description": "Hlýtt snuggly wink í knitted beanie clutching steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Wind-kissed victory grin á hátt fjall summit með expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Nótt Camper",
      "description": "Awestruck eyes watching fireflies með hlýtt beanie og glowing lantern."
    },
    "aurora_voyager": {
      "name": "Aurora Ice Voyager",
      "description": "Dazzling prism crown-hood explorer holding radiant norður crystal orb!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Up til 30 Virtual Mynt/dagur vinna sér inn cap",
        "2 Danmaku litir (White, Himinn Blue)",
        "150-char athugasemd limit"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtual Mynt/dagur vinna sér inn cap",
        "3 Danmaku litir + 300-char athugasemdir",
        "Unlocks Forsíðamynd Frames í Kuro Búð"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtual Mynt/dagur vinna sér inn cap",
        "4 Danmaku litir + Neon Glow stíll",
        "500-char athugasemd limit"
      ]
    },
    "3": {
      "name": "Djúpt Explorer",
      "perks": [
        "120 Virtual Mynt/dagur vinna sér inn cap",
        "5 Danmaku litir + Pixel Retro stíll",
        "800-char athugasemdir & extra Maskot outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtual Mynt/dagur vinna sér inn cap",
        "6 Danmaku litir + Sakura Gradient stíll",
        "1,200-char athugasemdir + Prestige badge aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtual Mynt/dagur vinna sér inn cap",
        "Allt 7 Danmaku litir + Gold Aurora stíll",
        "1,600-char athugasemdir + Allt Kuro Búð tiers unlocked"
      ]
    },
    "6": {
      "name": "Haf Sovereign",
      "perks": [
        "Maximum 400 Virtual Mynt/dagur vinna sér inn cap",
        "Sovereign Lv6 Crown Badge & 2,000-char athugasemdir",
        "Exclusive Crown Aurora maskot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Dagur 1",
    "2": "Dagur 2",
    "3": "Dagur 3 + Freeze",
    "4": "Dagur 4",
    "5": "Dagur 5",
    "6": "Dagur 6",
    "7": "Dagur 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Wave",
      "description": "Fagna haust anime frumsýning festival með seasonal missions og limited Sakura Wave badge!",
      "badgeText": "LIMITED Viðburður"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Daily Harbor Check-Í",
      "description": "Klára þinn daily check-í streak einu sinni í dag."
    },
    "mis_daily_watch3": {
      "title": "Horfa 3 Myndbönd",
      "description": "Horfa 3 unique myndbönd eða Stuttmyndbönd í dag."
    },
    "mis_daily_comment1": {
      "title": "Fara Thoughtful Athugasemd",
      "description": "Færsla hjá minnst 1 athugasemd á einhver myndband í dag."
    },
    "mis_daily_share1": {
      "title": "Deila Myndband",
      "description": "Deila 1 myndband via spjall eða tengill í dag."
    },
    "mis_weekly_watch10": {
      "title": "Weekly Binge Explorer",
      "description": "Horfa 10 myndbönd meðan á núverandi vika."
    },
    "mis_weekly_comments5": {
      "title": "Weekly Samfélag Rödd",
      "description": "Fara 5 athugasemdir across KuroTúba þetta vika."
    },
    "mis_weekly_follow2": {
      "title": "Discover Nýtt Höfundar",
      "description": "Fylgja 2 rásir þetta vika."
    },
    "mis_once_first_follow": {
      "title": "Fyrsta Crew Ally",
      "description": "Fylgja þinn fyrsta KuroTúba höfundur rás."
    },
    "mis_once_first_upload": {
      "title": "Höfundur Debut",
      "description": "Hlaða upp þinn fyrsta myndband eða Stutt í Studio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Horfa 5 myndbönd meðan á Kuro Matsuri seasonal festival."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Fyrsta Splash",
      "description": "Horfa þinn fyrsta myndband."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Horfa 10 myndbönd samtals."
    },
    "ach_watch_25": {
      "title": "Þáttaröð Marathoner",
      "description": "Horfa 25 myndbönd samtals."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Horfa 50 myndbönd samtals."
    },
    "ach_min_30": {
      "title": "Hálft-Klukkustund Diver",
      "description": "Accumulate 30 mínútur watched."
    },
    "ach_min_120": {
      "title": "Djúpt Streymi Voyager",
      "description": "Accumulate 120 mínútur watched."
    },
    "ach_cmt_1": {
      "title": "Fyrsta Ripple",
      "description": "Færsla þinn fyrsta athugasemd."
    },
    "ach_cmt_10": {
      "title": "Virkt Commentator",
      "description": "Færsla 10 athugasemdir."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Færsla 30 athugasemdir."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Fylgja 1 rás."
    },
    "ach_follow_5": {
      "title": "Hringur Supporter",
      "description": "Fylgja 5 rásir."
    },
    "ach_follow_12": {
      "title": "Patron af Höfundar",
      "description": "Fylgja 12 rásir."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Deila 1 myndband."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Deila 10 myndbönd."
    },
    "ach_contrib_1": {
      "title": "Rödd & Verse Ally",
      "description": "Hafa 1 samfélag texti eða dub samþykkt."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "Hafa 5 samfélag textar eða dubs samþykkt."
    },
    "ach_up_1": {
      "title": "Fyrsta Frumsýning",
      "description": "Hlaða upp 1 myndband til Studio."
    },
    "ach_up_5": {
      "title": "Rising Leikstjóri",
      "description": "Hlaða upp 5 myndbönd."
    },
    "ach_up_15": {
      "title": "Studio Legend",
      "description": "Hlaða upp 15 myndbönd."
    },
    "ach_like_5": {
      "title": "Spark af Applause",
      "description": "Móttaka 5 líkar við á þinn myndbönd."
    },
    "ach_like_25": {
      "title": "Crowd Favorite",
      "description": "Móttaka 25 líkar við á þinn myndbönd."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Móttaka 100 líkar við á þinn myndbönd."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Reach 3-dagur check-í streak."
    },
    "ach_str_7": {
      "title": "Weekly Anchor",
      "description": "Reach 7-dagur check-í streak."
    },
    "ach_str_14": {
      "title": "Unbroken Núverandi",
      "description": "Reach 14-dagur check-í streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Reach 30-dagur check-í streak."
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
      "title": "Haf Sovereign",
      "description": "Reach Maximum Level 6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Claim 1 mission verðlaun."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Claim 10 mission verðlaun."
    },
    "ach_coins_200": {
      "title": "Pearl Gatherer",
      "description": "Vinna sér inn 200 lifetime Virtual Mynt."
    },
    "ach_coins_1000": {
      "title": "Sunken Vault",
      "description": "Vinna sér inn 1,000 lifetime Virtual Mynt."
    },
    "ach_cos_1": {
      "title": "Fyrsta Cosmetic",
      "description": "Eiginn 1 cosmetic item frá Kuro Búð."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Eiginn 5 cosmetic items."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Limited badge unnið sér inn meðan á Kuro Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Frame",
      "description": "Glowing djúpt-haf cyan border fyrir þinn forsíðamynd."
    },
    "frame_sakura": {
      "name": "Sakura Blossom Frame",
      "description": "Mjúkt sakura pink-indigo gradient forsíðamynd ring."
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
      "name": "Obsidian Wave Þema",
      "description": "Crisp djúpt-blue áhersla backdrop á þinn prófíll."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Þema",
      "description": "Cherry-blossom twilight spjald áhersla."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Net",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Adds crisp cyber glow um þinn flying danmaku."
    },
    "danmu_pixel_retro": {
      "name": "Pixel Arcade Danmaku",
      "description": "Sharp retro arcade bordered danmaku stíll."
    },
    "danmu_sakura_gradient": {
      "name": "Sakura Gradient Danmaku",
      "description": "Tveir-tone pink-himinn danmaku calligraphy."
    },
    "danmu_gold_aurora": {
      "name": "Gold Aurora Danmaku",
      "description": "Prestigious radiant gold danmaku stíll."
    },
    "pack_kuro_party": {
      "name": "Kuro Partý Sticker Pack",
      "description": "Unlocks Partý & Starlight athugasemd stickers."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Chibi Stickers",
      "description": "Unlocks Blossom & Encore athugasemd stickers."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects þinn daily check-í streak ef þú miss 1 dagur."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Sérsniðið Mascots",
      "subtitle": "Dress Tako í 115 unique themed outfits & expressions.",
      "badge": "Maskot"
    },
    "sticker_pack": {
      "title": "Sticker Packs",
      "subtitle": "110 expressive sticker packs fyrir myndband athugasemd þræðir.",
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
      "title": "Prófíll Themes",
      "subtitle": "120 atmospheric prófíll spjald backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Forsíðamynd Frames",
      "subtitle": "105 radiant ring borders fyrir þinn prófíll & leaderboard.",
      "badge": "FRAMES"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates horfa og mission EXP gain"
    },
    "coin_magnet": {
      "name": "Mynt Magnet",
      "effect": "Draws bonus Virtual Mynt frá daily activities"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces check-í momentum með Ember heat"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes búa athugasemd visibility along myndband streams"
    },
    "upload_turbo": {
      "name": "Höfundur Turbo",
      "effect": "Supercharges Studio release verðlaun á premieres"
    },
    "premiere_pass": {
      "name": "Frumsýning Ticket",
      "effect": "Grants front-röð frumsýning excitement í búa herbergi"
    },
    "live_beacon": {
      "name": "Stage Beacon",
      "effect": "Broadcasts energetic búa stuðningur ripples til hosts"
    },
    "quest_scroll": {
      "name": "Quest Scroll",
      "effect": "Unlocks crisp guidance notes fyrir daily tasks"
    },
    "badge_polish": {
      "name": "Crest Polish",
      "effect": "Adds ceremonial luster til showcased prófíll badges"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor check-ins against delays"
    },
    "echo_amp": {
      "name": "Acoustic Amp",
      "effect": "Tunes soundtrack clarity vibes inside listening herbergi"
    },
    "archive_key": {
      "name": "Vault Key",
      "effect": "Opens curated collector vaults fyrir seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates rare oceanic fortune across verðlaun chests"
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
      "duration": "2h hlaupa"
    },
    "pulse": {
      "name": "Pulse",
      "duration": "4h loka á"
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
      "duration": "1 fullt dagur"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 dagar"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 dagar"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 dagar"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} af +{powerPct}% across {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Laser Cyan",
      "phrase": "HYPER Samstilla"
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
      "phrase": "UNIT-01 Tilbúið"
    },
    "frost": {
      "name": "Glacier Mint",
      "phrase": "CRYSTAL Skýrt"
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
      "phrase": "PERFECT Lykkja"
    },
    "celestial": {
      "name": "Celestial Rose",
      "phrase": "STARLIGHT Spjall"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Streymi",
      "desc": "Clean hátt-contrast pill glide fyrir"
    },
    "surge": {
      "name": "Surge",
      "desc": "Crisp energized border streak tuned fyrir"
    },
    "wave": {
      "name": "Wave",
      "desc": "Silky dual-tone haf sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic hraði-line trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant miðja-bloom badge amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged búa commentary borði í"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Luminous festival ribbon calligraphy í"
    },
    "flash": {
      "name": "Flash",
      "desc": "Strobe-sharp frumsýning highlight capsule í"
    },
    "drift": {
      "name": "Drift",
      "desc": "Atmospheric cinema marquee frame crafted í"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura útsending nameplate í"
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
        "Samstilla!",
        "Ping!",
        "Boost!"
      ]
    },
    "kotatsu": {
      "name": "Vetur Kotatsu",
      "chips": [
        "Cozy!",
        "Snug!",
        "Hlýtt!"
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
        "Hæ!"
      ],
      "desc": "Unlocks animated athugasemd chips fyrir"
    },
    "moods": {
      "name": "Daily Moods",
      "editionWords": [
        "Sip",
        "Slaka á",
        "Note"
      ],
      "desc": "Everyday áhorfandi reactions inspired af"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Sætt þrír-badge collector sticker sheet í"
    },
    "party": {
      "name": "Horfa Partý",
      "editionWords": [
        "Popcorn",
        "Horfa",
        "Ganga í!"
      ],
      "desc": "Frumsýning & horfa-saman cheers featuring"
    },
    "emotes": {
      "name": "Búa Emotes",
      "editionWords": [
        "Búa!",
        "Spjall",
        "Echo"
      ],
      "desc": "Crisp búa-spjall stíll reaction stamps fyrir"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized höfundur approval badges crafted fyrir"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": "Hátt-energy fandom stuðningur stickers frá"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "Collector encore edition athugasemd stickers fyrir"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signature foil-trimmed deluxe sticker kit af"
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
      "hue": "miðnætti sapphire tide"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Crest",
      "desc": "Sculpted emblem ring crafted með"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-track orbital bezel layered í"
    },
    "prism": {
      "name": "Prism",
      "desc": "Refractive crystal-klippa border radiating"
    },
    "halo": {
      "name": "Halo",
      "desc": "Mjúkt-diffused luminous halo glazed í"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Swirling djúpt-núverandi rim spinning með"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Fine artisan filigree trim inlaid með"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice band woven frá"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil ring sealed í"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem frame forged með"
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
      "region": "miðnætti rooftop constellations"
    },
    "bamboo": {
      "name": "Bamboo Mist",
      "region": "tranquil jade skógur mist"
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
      "region": "faceted dökkt basalt chambers"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "hlýtt sunset amber glow"
    },
    "midnight": {
      "name": "Miðnætti",
      "mood": "rólegur miðnætti azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald himinn ribbons"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "crisp breitt-skjár dawn gradient"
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
      "mood": "spectrum-split ljóst refraction"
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
  "themeItemNameTemplate": "{biomeName} {moodName} Þema",
  "themeItemDescTemplate": "Prófíll backdrop blending {region} með {mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • Fyrsta step af þinn weekly streak",
    "2": "Opið Himinn Meadow • Daily mynt & EXP boost",
    "3": "Arctic Glacier • Dagur 3 mynt & EXP verðlaun",
    "4": "Prism Lens Lab • Escalating Virtual Mynt verðlaun",
    "5": "Holo Symphony Stage • Höfundur & áhorfandi EXP boost",
    "6": "Aurora Nótt Horizon • Einn step frá Grand Dagur",
    "7": "Haf Aurora • Grand Verðlaun +90 Mynt & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Opið surf waters af starting horizon",
    "1": "Exploring bjart skies með þinn crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving djúpt into crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical stjarna chamber",
    "6": "Haf Sovereign beneath Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Crisp djúpt-haf cyan crest glow",
    "frame_sakura": "Mjúkt twilight blossom ring",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Djúpt obsidian glacial blue spjald",
    "theme_sakura_night": "Violet nightfall horizon þema",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku stíll",
    "danmu_sakura_gradient": "Slétt blossom-til-himinn danmaku calligraphy",
    "danmu_gold_aurora": "Radiant gold aura yfir polar skies",
    "pack_kuro_party": "Cheerful partý stickers fyrir athugasemdir",
    "pack_sakura_chibi": "Festival chibi stickers fyrir athugasemdir",
    "outfit_sailor_cap": "Tilbúið til sail across opið waters",
    "outfit_sakura_bow": "Haust blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics frá Vektor Lab",
    "outfit_oni_mask": "Limited Kuro Matsuri stage mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial shield protecting þinn daily streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing forsíðamynd border",
    "profile_theme": "Prófíll spjald scene þema",
    "danmaku_style": "Búa Danmaku text effect",
    "sticker_pack": "Samfélag athugasemd sticker pack",
    "mascot_outfit": "Exclusive Kuro maskot accessory",
    "default": "Daily progression utility item"
  }
};

export const isServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace til unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "Hátt-energy action og momentum"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Djúpt vinna og steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Hlýtt, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt sögur og moving arcs"
    },
    "funny": {
      "label": "Fyndið",
      "tagline": "Lighthearted comedy og laughs"
    },
    "dark": {
      "label": "Dökkt",
      "tagline": "Mystery, thriller, og seint-nótt intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, vísindi, og djúpt dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Morgunn",
    "midday": "Midday Discovery",
    "evening": "Kvöld Unwind",
    "night": "Seint Nótt"
  },
  "xrayCategories": {
    "character": "Character",
    "voice_actor": "Rödd Leikari",
    "music_track": "Tónlist Track",
    "location": "Location",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "Hátt Contrast Dökkt",
    "high_contrast_yellow": "Hátt Contrast Yellow",
    "light_box": "Ljóst Box",
    "default": "Sjálfgefið"
  },
  "duetSupport": {
    "noMediaDevices": "Þetta vafri gerir ekki expose myndavél/hljóðnemi capture (getUserMedia).",
    "noMediaRecorder": "Þetta vafri gerir ekki stuðningur MediaRecorder fyrir duet upptaka.",
    "noCaptureStream": "Þetta vafri gerir ekki stuðningur canvas.captureStream fyrir duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "Þú cannot interact með þetta höfundur vegna þess að þinn reikningur er á þeirra blocklist.",
    "mentionDisabled": "Þetta notandi hefur virkt Einn-smella Anti-Áreitni og er ekki receiving @ mentions.",
    "oneClickFollowedOnly": "Varið af Einn-smella Anti-Áreitni (followed reikningar aðeins).",
    "disabledAll": "Þetta notandi hefur óvirkt þetta interaction í þeirra Skilaboð Stillingar.",
    "followedOnly": "Takmarkað til reikningar followed af þetta notandi (Anti-Áreitni stilling)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys require öruggt HTTPS eða localhost origin.",
      "unsupported": "WebAuthn er ekki í boði í þetta WebView eða vafri.",
      "supported": "WebAuthn Passkeys eru supported á þetta tæki."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Key Gjöf (Heimabyggð Client Runtime)",
      "localLabel": "Heimabyggð-Aðeins IndexedDB Mode; Nei Server Forrit Check Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY er configured, á meðan virkt persistence runs í heimabyggð IndexedDB án remote Firebase server enforcement endpoint.",
      "localDetail": "KuroTúba runs í heimabyggð IndexedDB / WebView mode; Firebase Forrit Check tokens eru ekki server-enforced hér."
    },
    "checkup": {
      "passwordTitle": "Lykilorð Credential",
      "passwordDescHasPwd": "Reikningur lykilorð er varið með PBKDF2 SHA-256.",
      "passwordDescGoogle": "Reikningur signs í via Gúggl án heimabyggð lykilorð.",
      "passwordVerified": "Staðfest",
      "passwordReview": "Umsögn",
      "mfaTitle": "Tveir-Step Verification (TOTP / Passkey)",
      "mfaDesc": "Protects sign-í og sensitive actions með 6-digit codes eða tæki Passkey.",
      "statusEnabled": "Virkt",
      "statusDisabled": "Óvirkt",
      "recoveryTitle": "Afrit Recovery Codes",
      "recoveryDesc": "Keep single-nota afrit codes í case þinn authenticator er lost.",
      "recoveryRemaining": "{count} Remaining",
      "sessionsTitle": "Virkt Session Hygiene",
      "sessionsDesc": "Revoke stale eða unfamiliar tæki ekki used í yfir 30 dagar.",
      "sessionsClean": "Clean",
      "sessionsStale": "{count} Stale",
      "appLockTitle": "Heimabyggð Forrit Lock (PIN)",
      "appLockDesc": "Locks forrit skjár þegar backgrounded eða eftir inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Opið 3D Cinema, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Sessions, OST & Acoustic Performances",
    "demo_ch_3": "4K Wildlife, Aurora Borealis & Space Docs",
    "demo_ch_4": "4K UHD, 240 FPS Hægt-Mo & Precision Motion Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Journeys & Heimur Docs"
  }
};

export const isAnalytics = {
  "cards": {
    "geography": {
      "title": "Landafræði",
      "subtitle": "Deila af áhorfendur af svæði",
      "expandLabel": "Skoða allt lönd",
      "collapseLabel": "Sýna fewer lönd",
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
      "label": "Mið African Republic"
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
      "label": "Democratic Republic af Congo"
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
      "label": "Federated Ríki af Micronesia"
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
      "label": "Holy Sjá"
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
      "label": "Marshall Eyjar"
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
      "label": "Nýtt Zealand"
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
      "label": "Norður Korea"
   },
   "mk": {
      "label": "Norður Macedonia"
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
      "label": "Papua Nýtt Guinea"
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
      "label": "Republic af Congo"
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
      "label": "Saint Vincent og Grenadines"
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
      "label": "Solomon Eyjar"
   },
   "so": {
      "label": "Somalia"
   },
   "za": {
      "label": "Suður Afríka"
   },
   "kr": {
      "label": "Suður Korea"
   },
   "ss": {
      "label": "Suður Sudan"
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
      "label": "United Ríki"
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
          "label": "Annað lönd"
        }
      },
      "expandedRows": {
        "my": "Malaysia",
        "ph": "Philippines",
        "gb": "United Kingdom",
        "kr": "Suður Korea"
      }
    },
    "gender": {
      "title": "Kyn",
      "subtitle": "Áhorfandi kyn distribution",
      "rows": {
        "male": {
          "label": "Karl"
        },
        "female": {
          "label": "Kona"
        },
        "user_specified": {
          "label": "Notandi-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "Hvernig Áhorfendur Find Þetta Rás",
      "subtitle": "Primary traffic acquisition sources",
      "rows": {
        "yt_search": {
          "label": "Jútúb Leita"
        },
        "suggested": {
          "label": "Suggested Myndbönd"
        },
        "browse": {
          "label": "Browse Features"
        },
        "external": {
          "label": "External Sources"
        },
        "channel_pages": {
          "label": "Rás Síður"
        },
        "playlists": {
          "label": "Spilunarlistar"
        },
        "notifications": {
          "label": "Tilkynningar"
        },
        "other_sources": {
          "label": "Annað Sources"
        }
      }
    },
    "device_type": {
      "title": "Tæki Slá inn",
      "subtitle": "Tæki used til horfa þinn rás",
      "rows": {
        "phone": {
          "label": "Sími"
        },
        "laptop": {
          "label": "Laptop"
        },
        "desktop": {
          "label": "Borðtölva"
        },
        "television": {
          "label": "Television"
        },
        "tablet": {
          "label": "Spjaldtölva"
        }
      }
    },
    "age": {
      "title": "Age",
      "subtitle": "Áhorfendur age hópur breakdown",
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
      "title": "Efst Texti/CC Tungumál",
      "subtitle": "Mest frequently virkt texti tracks",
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
          "label": "Nýtt Zealand Sign Tungumál"
     },
     "cc_nde": {
          "label": "Norður Ndebele"
     },
     "cc_nso": {
          "label": "Norður Sotho"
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
          "label": "Suður Ndebele"
     },
     "cc_st": {
          "label": "Suður Sotho"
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
          "label": "Zimbabwean Sign Tungumál"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Annað Tungumál"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Fylgjandi Horfa Tími",
      "subtitle": "Horfa tími split af fylgja staða",
      "rows": {
        "subscribed": {
          "label": "Fylgir"
        },
        "not_subscribed": {
          "label": "Ekki fylgir"
        }
      }
    },
    "returning_vs_new": {
      "title": "Returning vs. Nýtt Áhorfendur",
      "subtitle": "Loyal áhorfendur retention vs. nýtt reach",
      "rows": {
        "returning": {
          "label": "Returning Áhorfendur"
        },
        "new": {
          "label": "Nýtt Áhorfendur"
        }
      }
    },
    "viewer_activity": {
      "title": "Áhorfandi Activity",
      "subtitle": "Relative daily activity index (0–100 scale)",
      "peakBadge": "Peak: Laugardagur (96)",
      "rows": {
        "mon": {
          "label": "Mánudagur",
          "shortLabel": "Mon"
        },
        "tue": {
          "label": "Þriðjudagur",
          "shortLabel": "Tue"
        },
        "wed": {
          "label": "Miðvikudagur",
          "shortLabel": "Wed"
        },
        "thu": {
          "label": "Fimmtudagur",
          "shortLabel": "Thu"
        },
        "fri": {
          "label": "Föstudagur",
          "shortLabel": "Fri"
        },
        "sat": {
          "label": "Laugardagur",
          "shortLabel": "Sat"
        },
        "sun": {
          "label": "Sunnudagur",
          "shortLabel": "Sól"
        }
      }
    },
    "active_hours": {
      "title": "Mest Virkt Viewing Klukkustundir",
      "subtitle": "Relative viewing density index per 4-klukkustund loka á",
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
      "title": "Áhorfandi Interests",
      "subtitle": "Mest vinsæll efni flokkar among áhorfendur",
      "rows": {
        "gaming": {
          "label": "Leikir"
        },
        "technology": {
          "label": "Tækni"
        },
        "entertainment": {
          "label": "Entertainment"
        },
        "animation": {
          "label": "Hreyfimynd"
        },
        "music": {
          "label": "Tónlist"
        },
        "education": {
          "label": "Menntun"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Systems",
      "subtitle": "Platforms used across áhorfandi sessions",
      "rows": {
        "android": {
          "label": "Andróið"
        },
        "windows": {
          "label": "Gluggar"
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
          "label": "Annað"
        }
      }
    },
    "average_duration": {
      "title": "Average Viewing Duration",
      "subtitle": "Distribution af áhorfendur session lengths",
      "peakBadge": "Sweet spot: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Undir 1 mínúta",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 mínútur",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 mínútur",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 mínútur",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 mínútur",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Yfir 20 mínútur",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Viewing Frequency",
      "subtitle": "Hvernig oft áhorfendur return til horfa",
      "rows": {
        "daily": {
          "label": "Daily"
        },
        "several_week": {
          "label": "Nokkrir times vika"
        },
        "weekly": {
          "label": "Weekly"
        },
        "several_month": {
          "label": "Nokkrir times mánuður"
        },
        "rarely": {
          "label": "Sjaldan"
        }
      }
    },
    "content_discovery": {
      "title": "Efni Discovery",
      "subtitle": "Hvernig áhorfendur discover individual myndbönd",
      "rows": {
        "search_results": {
          "label": "Leita Niðurstöður"
        },
        "recommendations": {
          "label": "Recommendations"
        },
        "home_feed": {
          "label": "Heim Straumur"
        },
        "shared_links": {
          "label": "Deilt Tenglar"
        },
        "disc_playlists": {
          "label": "Spilunarlistar"
        },
        "channel_profile": {
          "label": "Rás Prófíll"
        }
      }
    },
    "audience_engagement": {
      "title": "Áhorfendur Engagement",
      "subtitle": "Breakdown af áhorfandi interaction actions",
      "rows": {
        "likes": {
          "label": "Líkar við"
        },
        "comments": {
          "label": "Athugasemdir"
        },
        "shares": {
          "label": "Shares"
        },
        "playlist_saves": {
          "label": "Spilunarlisti Saves"
        },
        "other_interactions": {
          "label": "Annað Interactions"
        }
      }
    },
    "location_type": {
      "title": "Áhorfandi Location Slá inn",
      "subtitle": "Geographical environment af áhorfendur",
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
      "title": "Áhorfendur Tungumál",
      "subtitle": "Primary spoken/valið tungumál (independent af textar)",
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
          "label": "Nýtt Zealand Sign Tungumál"
     },
     "lang_nde": {
          "label": "Norður Ndebele"
     },
     "lang_nso": {
          "label": "Norður Sotho"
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
          "label": "Suður Ndebele"
     },
     "lang_st": {
          "label": "Suður Sotho"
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
          "label": "Zimbabwean Sign Tungumál"
     },
     "lang_zu": {
          "label": "Zulu"
     },
        "lang_other": {
          "label": "Annað"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Peak: {label} ({value})",
  "peakHourBadgeTemplate": "Peak: {range}"
};

export const isUi = {
  onboardingInterests: {
    Anime: "Seasonal Anime",
    Gaming: "Leikir & Esports",
    Music: "Tónlist & J-Pop",
    VTuber: "Virtual Jútúbr",
    Tech: "Tækni & Coding",
    Art: "Illustration & Hönnun",
    Cosplay: "Cosplay & Viðburðir",
    Tutorial: "Tips & Tutorials",
  },
  channelVideoFilters: {
    latest: "Nýjasta",
    popular: "Vinsæll",
    oldest: "Elsta",
    public: "Opinbert",
    private: "Einka",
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
    gamer: "Spilari Tako",
    music: "Tónlist Tako",
    artist: "Listamaður Tako",
    idol: "Idol Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "Almennt",
    playback: "Spilari & Danmaku",
    accessibility: "Textar & UI",
    bug: "Bug & Crash",
    feature: "Feature Tillaga",
    safety: "Öryggi & Persónuvernd",
  },
  postComposer: {
    vibes: {
      update: "Uppfærsla",
      sakuga: "Sakuga",
      music: "Tónlist",
      discussion: "Umræða",
      bts: "Behind Scenes",
    },
    templates: {
      release: {
        label: "Release Tilkynning",
        text: "nýjasta þáttur er út núna! Hver scene gave þú chills mest? #newrelease #anime",
      },
      tanya: {
        label: "Spyrja Aðdáendur",
        text: "Hver gets þinn atkvæði fyrir best moment eða character þetta vika? Deila þinn thoughts í athugasemdir! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Frame-af-frame hreyfimynd breakdown af okkar favorite climax scene. motion detail er unreal! #sakuga",
      },
      bts: {
        label: "Behind Scenes",
        text: "sneak peek af þetta vika’s production process áður en heading into final render! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Staðfest",
      estimated: "Estimated",
      unsupported: "Unsupported",
    },
    severity: {
      critical: "Critical (Blocks Publish)",
      warning: "Viðvörun (Dismissible)",
      informational: "Informational",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTúba Horizontal Cinematic Opener",
    clip_synth_session: "Synth & Búa Studio Hljóð Session",
    clip_elephants_reel: "Mecha Hreyfimynd & 3D Render Reel",
    clip_sakura_concert: "Kuro Matsuri Nótt Festival Highlight",
    clip_glacier_expedition: "Haf & Arctic Pole Documentary",
    clip_vertical_short: "KuroTúba Vertical Stuttmyndbönd Brot",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60FPS Fractal Cube Shader Simulation",
    clip_ocean_splash: "120FPS Haf Waves Hægt Motion",
    clip_short_cosplay: "KuroTúba Character Costume Kynning",
    clip_bbb_nest: "Classic Morgunn Hreyfimynd Cutscene",
    clip_kangaroo_wild: "Australian Wildlife & Náttúra Brot",
  },
  studioPostingPicks: {
    pick_1: "Kuro Matsuri Festival",
    pick_2: "Studio Hreyfimynd Brot",
    pick_3: "Sakura Stutt Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "Nei Backdrop",
      stage_sakura: "Festival Stage",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Endless buffering",
    playback_stuttering: "Spilun stuttering",
    page_hijacking: "Síða hijacking",
    progress_not_working: "Progress bar ekki working",
    black_screen: "Black skjár",
    av_out_of_sync: "Hljóð/myndband út af samstilla",
    danmu_not_displayed: "Danmu ekki displayed",
    poor_quality: "Fátækur myndband gæði",
  },
  reportReasons: {
    spam: "Ruslpóstur eða misleading efni",
    copyright: "Copyright infringement / re-hlaða upp",
    harassment: "Hata speech eða áreitni",
    inappropriate: "Fullorðinn efni / opinbert ofbeldi",
    other: "Annað",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Fyndið",
    amazed: "Amazed",
    moved: "Moved",
    love: "Ást",
    awesome: "Geggjað",
  },
  channelTabs: {
    home: "Heim",
    video: "Myndbönd",
    short: "Stuttmyndbönd",
    live: "Búa",
    playlist: "Spilunarlistar",
    posts: "Færslur",
  },
  downloadFilterTabs: {
    all: "Allt",
    anime: "Anime",
    original: "Originals",
    mv: "MV & Tónlist",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Texti",
      "60FPS": "60FPS",
      Download: "Sækja",
      PiP: "PiP",
      Account: "Reikningur",
    },
    categories: {
      "Account" : "Reikningur & Prófíll",
      "Watching videos": "Spilun & 60FPS",
      "Uploading videos": "Höfundastúdíó",
      "Comments" : "Athugasemdir & Danmaku",
      "Security & privacy": "Öryggi & Persónuvernd",
      "Technical issues": "Bugs & Technical",
      " Other" : "Annað",
    },
    topicSettingsMap: {
      "Video Playback": "Spilun Stillingar",
      "Accessibility & Display": "Accessibility Stillingar",
      "Library & Offline": "Sækja Stillingar",
      "Notifications & Digest": "Tilkynning Stillingar",
      "Security & Privacy": "Öryggi & Persónuvernd",
      "Anti-Harassment & Safety": "Athugasemd Öryggi",
      "Time Management & Wellbeing": "Digital Wellbeing",
      "Interaction & Community": "Interaction Stillingar",
      "Account & Profile": "Reikningur Stillingar",
      "Subscriptions & Feed": "Straumur Stillingar",
      "Creator Studio": "Opið Höfundur Studio",
      "KuroShorts" : "Opið KuroStutt",
      "Technical Support": "Hjálpa & Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Recommended",
    popular: "Vinsæll",
    latest: "Nýjasta",
    following: "Fylgir",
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
     "America/Indiana/Tell_City": "Segja City (GMT: -6)",
     "America/Managua": "Managua (GMT: -6)",
     "America/Matamoros": "Matamoros (GMT: -6)",
     "America/Menominee": "Menominee (GMT: -6)",
     "America/Merida": "Merida (GMT: -6)",
     "America/Mexico_City": "Mexico City (GMT: -6)",
     "America/Monterrey": "Monterrey (GMT: -6)",
     "America/North_Dakota/Beulah": "Beulah (GMT: -6)",
     "America/North_Dakota/Center": "Miðja (GMT: -6)",
     "America/North_Dakota/New_Salem": "Nýtt Salem (GMT: -6)",
     "America/Ojinaga": "Ojinaga (GMT: -6)",
     "America/Rankin_Inlet": "Rankin Inlet (GMT: -6)",
     "America/Regina": "Regina (GMT: -6)",
     "America/Resolute": "Resolute (GMT: -6)",
     "America/Swift_Current": "Swift Núverandi (GMT: -6)",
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
     "America/New_York": "Nýtt York (GMT: -5)",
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
     "Atlantic/South_Georgia": "Suður Georgia (GMT: -2)",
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
    all: "Allt",
    comments: "Athugasemdir",
    mentions: "Mentions",
    subscriptions: "Fylgir",
  },
  rewardsTabs: {
    overview: "Check-Í",
    missions: "Missions",
    badges: "Badges",
  },
  seriesWatchlistLabels: {
    watching: "Watching",
    plan_to_watch: "Plan til Horfa",
    completed: "Klárað",
    dropped: "Dropped",
  },
  settingsRootSections: {
    account: "Reikningur & Wellbeing",
    alerts: "Tilkynningar & Messaging",
    preferences: "Preferences & Spilun",
    support: "Stuðningur & Stefnur",
  },
  shopPage: {
    categories: {
      all: "Allt",
      mascot_outfit: "Outfits",
      avatar_frame: "Frames",
      profile_theme: "Themes",
      danmaku_style: "Danmaku",
      sticker_pack: "Stickers",
      consumable: "Utility Items",
    },
    sortOptions: {
      featured: "Featured",
      price_asc: "Lágt Verð",
      price_desc: "Hátt Verð",
      rarity: "Efst Rarity",
    },
    mascotExpressions: {
      happy: "Gladur",
      excited: "Spenntur",
      angry: "Reiður",
      sad: "Dapur",
      love: "Ást",
      winking: "Wink",
      surprised: "Shocked",
      scared: "Hræddur",
      sleeping: "Sleepy",
      "thumbs-up": "Fallegt",
      costume: "Sjálfgefið",
    },
    frameBackdrops: {
      void: "Dökkt",
      ocean: "Haf",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Myndband stuttering / buffering",
    audioSync: "Hljóð út af samstilla",
    blurry: "Blurry myndband gæði",
    subtitles: "Mismatched textar",
    buttons: "Buttons ekki responding",
    layout: "Skjár uppsetning issue",
  },
} as const;

export const isSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Uploaded: Stórt Buck Bunny 4K 60fps — Blender Opið-Source Animated Film.",
      timeAgo: "16 klukkustundir síðan",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Uploaded: Hratt Motion Próf 240 FPS & Native 120 FPS Benchmark.",
      timeAgo: "5 klukkustundir síðan",
    },
    n3: {
      author: "Fyrir þig",
      title: "Fyrir þig",
      message: "Aurora Borealis Tími-Lapse — Norður Lights Green Himinn 1080p",
      timeAgo: "35 mins síðan",
    },
    n4: {
      author: "Fyrir þig",
      title: "Fyrir þig",
      message: "Hyperbubble — Synthesizer fyrir Jól [Official MV HD]",
      timeAgo: "7 klukkustundir síðan",
    },
    n5: {
      author: "Þú móttekið 6 líkar við",
      title: "Þú móttekið 6 líkar við",
      message: "\"Það 60 FPS animation detail is super crisp!\"á Stórt Buck Bunny 4K",
      timeAgo: "2 klukkustundir síðan",
    },
    n6: {
      author: "KuroTúba Kerfi",
      title: "KuroTúba Uppfærsla v1.1.7",
      message: "4K & 240 FPS myndband catalog og multi-window stuðningur eru núna virkt!",
      timeAgo: "4 klukkustundir síðan",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Replied til þinn athugasemd: \"Totally agree, það Spring forest scene is stunning!\"",
      timeAgo: "1 dagur síðan",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned þú í athugasemd: \"@takokuro check út this 240 FPS demo\"",
      timeAgo: "2 dagar síðan",
    },
    welcome: {
      senderName: "KuroTúba Kerfi",
      title: "Velkomin á KuroTúbu!",
      message: "Þinn höfundur reikningur er tilbúið. Explore prófíll features, analytics, og hlaða upp þinn best vinna.",
    },
  },
  simulatedNotifications: {
    justNow: "Rétt í þessu",
    uploadSintel: "Uploaded: Sintel 1080p Blender Opið Kvikmynd Umsögn!",
    mentionFractal: "Mentioned þú í athugasemd: \"@takokuro check út this nýtt 4K 50fps fractal!\"",
    premiereWildlife: "Byrjað 4K 60FPS Frumsýning: Heimur Wildlife Documentary",
    likedSynth: "Líkaði við þinn athugasemd: \"Hyperbubble analog synth sounds amazing\"",
  },
  relativeTime: {
    justNow: "Rétt í þessu",
    yesterday: "Í gær",
    lastWeek: "Síðasta vika",
    lastMonth: "Síðasta mánuður",
    today: "Í dag",
    secondsAgo: "{count}s síðan",
    minutesAgo: "{count} mins síðan",
    hoursAgo: "{count} klukkustundir síðan",
    daysAgo: "{count} dagar síðan",
    weeksAgo: "{count} vikur síðan",
    monthsAgo: "{count} mánuðir síðan",
    yearsAgo: "{count} ár síðan",
  },
  notificationDigest: {
    forYou: "Fyrir þig",
    receivedLikes: "Þú móttekið {count} líkar við",
    dailyDigest: "Daily Digest",
    weeklyDigest: "Weekly Digest",
    digestSummary: "Digest Samantekt",
    digestSuffix: "Digest",
    digestCount: "{cadence} Digest: {count} uppfærslur",
    updatesFromChannels: "{count} uppfærslur frá {channels} rásir ({cadence}).",
    noNewUpdates: "Nei nýtt uppfærslur fyrir {cadence} digest ({period}).",
    uploadedPrefix: "Uploaded:",
    mentionedPrefix: "Mentioned þú í athugasemd:",
    repliedPrefix: "Replied til þinn athugasemd:",
    likedPrefix: "Líkaði við þinn athugasemd:",
    premierePrefix: "Byrjað 4K 60FPS Frumsýning:",
    summaryUpdates: "Þú hafa {count} uppfærslur í þetta samantekt.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vocals",
    voice: "Rödd Boost",
    bass_boost: "Bass Boost",
    concert: "Tónleikar",
    night: "Nótt Mode",
  },
  shortcutActions: {
    play_pause: "Spila / Gera hlé",
    seek_back: "Seek Backward",
    seek_forward: "Seek Áframsenda",
    mute: "Þagga Hljóð",
    fullscreen: "Fullur skjár",
    theater: "Theater Mode",
    captions: "Textar / Textar",
    danmaku: "Rofi Danmaku",
    pip: "Picture-í-Picture",
    volume_up: "Hljóðstyrkur Up",
    volume_down: "Hljóðstyrkur Down",
    help: "Keyboard Shortcuts",
  },
  helpCategories: {
    All: "Allt",
    "Accessibility & Display": "Accessibility & Display",
    "Account & Profile": "Reikningur & Prófíll",
    "Anti-Harassment & Safety": "Anti-Áreitni & Öryggi",
    "Technical Support": "Technical Stuðningur",
    "Interaction & Community": "Interaction & Samfélag",
    "Security & Privacy": "Öryggi & Persónuvernd",
    "Clips" : "Brot",
    "Clips, Notes & X-Ray": "Brot, Notes & X-Ray",
    "Library & Offline": "Safn & Án nettengingar",
    "KuroShorts" : "KuroStutt",
    "Subscriptions & Feed": "Áskriftir & Straumur",
    "Time Management & Wellbeing": "Tími Management & Wellbeing",
    "Getting Started & Navigation": "Getting Byrjað & Navigation",
    "Study Mode": "Læra Mode",
    "Study Mode, Series & Circles": "Læra Mode, Þáttaröð & Circles",
    "My KuroCoin & Monetization": "Minn KuroMynt & Monetization",
    "Notifications & Digest": "Tilkynningar & Digest",
    "Video Playback": "Myndband Spilun",
    "Search & Personalization": "Leita & Personalization",
    "Creator Studio": "Höfundastúdíó",
  },
  seedUsers: {
    adminBio: "Official KuroTúba Platform administrator. Overseeing samfélag öryggi og stability.",
    creatorBio: "Official KuroTúba Höfundur rás. Releasing gæði efni hver Laugardagur!",
    modBio: "KuroTúba samfélag moderator.",
    viewerBio: "Hardcore anime aðdáandi & loyal KuroTúba áhorfandi.",
  },
  demoSeed: {
    deletingProgress: "Removing demo skjöl í {collection}...",
    deletingMediaProgress: "Cleaning up media skrár í Geymsla /demo/...",
    deletingDone: "Lokið! Fjarlægt {deletedDocs} skjöl og {deletedFiles} /demo/ skrár.",
    chapterIntro: "Opening & Intro",
    chapterMain: "Main Scene",
    chapterOutro: "Samantekt & Outro",
    danmakuSmooth: "Native {quality} • {fps} FPS streymi er silky slétt!",
    danmakuSync: "Hljóð og visuals eru perfectly samstillt!",
    pinnedComment: "Official opið-licensed {quality} ({fps} FPS) streymi — plays smoothly hægri away!",
    demoGenerationAborted: "Demo gögn generation var canceled.",
    preparingUsers: "Preparing demo áhorfandi reikningur {index}/{total}: {name}",
    preparingChannels: "Preparing demo rás {index}/{total}: {name}",
    preparingVideos: "Preparing myndband {index}/{total}: {title}...",
    preparingShorts: "Preparing Stutt {index}/{total}: {title}...",
    preparingBanners: "Preparing featured banners & demo spilunarlisti...",
    fillDone: "Lokið! {videos} 16:9 opið-source myndbönd & {shorts} Stuttmyndbönd eru tilbúið til horfa.",
    playlistTitle: "Copyright-Ókeypis Myndband Collection: 4K 60fps, 240fps & Hreyfimynd",
    playlistDesc: "Curated spilunarlisti af opið-source Blender 4K films, 240 FPS motion benchmarks, CC-Af MVs, og náttúra explorations.",
    banners: {
      b1Title: "Stórt Buck Bunny 4K 60fps — CC-Af Opið Kvikmynd",
      b1Subtitle: "Horfa Blender Foundation 3D hreyfimynd í Ultra HD 4K 60 FPS eða gögn-vistar 360p.",
      b2Title: "Tónlist Svæði: Hyperbubble Synth MV & CC-Af Performances",
      b2Subtitle: "Njóta official Creative Commons analog synthesizer tónlist myndbönd með crisp hljóð.",
      b3Title: "240 FPS Motion Lab & 4K Heimur Scenery",
      b3Subtitle: "Benchmark spilari með native 240 FPS streams, 4K 50 FPS fractals, og Fullt HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Velkomin til KuroTúba: {title}",
    opening: "Opening sequence featuring crisp visual framing og balanced hljóð.",
    mainScene: "Presenting main scene synchronized accurately með spilun.",
    motionClarity: "Notice motion clarity, litur grading, og slétt scene transitions.",
    adaptivePlayback: "Adaptive spilun keeps textar tightly aligned með hver timestamp.",
    switchTracks: "Skipta between Demo tracks eða AI translations anytime frá texti valmynd.",
    closing: "Approaching closing segment og samantekt highlights.",
    thanks: "Þakka þú fyrir watching {title} á KuroTúba.",
  },
  stage11Seed: {
    serAzureSynopsis: "cyberpunk haf explorer's expedition through sunken tower ruins til recover lost fragments af heimur minni.",
    serSakuraSynopsis: "musical anime þáttaröð um electronic synth framleiðandi duo blending traditional melodies með modern beats.",
    ssnAzure1Synopsis: "beginning af descent into fyrsta abyssal svæði.",
    ssnAzure2Synopsis: "Confrontation hjá tower core hjá 8,000 meters depth.",
    epAz101Title: "Gate af Blue Haf",
    epAz101Synopsis: "Kuro unseals fyrsta haf tower og discovers mysterious vocal signal.",
    epAz102Title: "Echoes í Glass Corridor",
    epAz102Synopsis: "Fyrsta encounter með guardian af underwater corridor.",
    epAz201Title: "Awakening af Neon Reactor",
    epAz201Synopsis: "Entering sekúnda þáttaröð með nýtt navigation kerfi og twin challenges.",
    epSk101Title: "Fyrsta Athugasemd í Shibuya",
    epSk101Synopsis: "Debut rooftop stage performance hjá dusk.",
    relAzEp3Title: "Symphony af Djúpt Núverandi",
    relSkEp2Title: "Vor Nótt Resonance",
    relAzEp4Title: "Ljóst hjá Trench's Enda",
    reqJaNote: "Fullt Japanese textar needed með opening dialogue timing.",
    reqIdNote: "Indonesian voiceover dubbing fyrir þáttur 2 lore narration.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Velja dive route fyrir næsta scene:",
    ievChoiceCorridor: "Slá inn Glass Corridor (0:14)",
    ievChoiceReactor: "Dive into Neon Reactor (0:02)",
    ievQuizTitle: "Haf Lore Próf",
    ievQuizPrompt: "Hvað er main energy source inside Djúpt Azure Tower?",
    ievQuizExplanation: "Blue Resonance Core maintains djúpt-haf pressure stability.",
    ievQuizChoiceA: "Blue Resonance Core",
    ievQuizChoiceB: "Red Volcanic Crystal",
    ievQuizChoiceC: "Suður Cloud Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Behind scenes af Þáttur 02 \"Starlight Journey\": sunset himinn coloring og neon glow lighting hafa núna entered final compositing. Þakka þú allt fyrir þinn patience!",
      createdAt: "2h síðan",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Hreyfimynd",
          text: "lighting gradients líta því alive! Cannot bíða fyrir release.",
          time: "1h síðan",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Mun þar vera behind--scenes breakdown frá compositing lið líka?",
          time: "42m síðan",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Hjálpa okkur velja enda-af-mánuður sérstakt á KuroTúba! winning option mun fara straight into production með studio lið næsta vika.",
      createdAt: "1d síðan",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Búa Q& Með Hreyfimynd Lið", votes: 315 },
        { id: "opt3", label: "3D Character Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "Voted fyrir Acoustic Remix MV! Hafa hafði original á endurtaka.",
          time: "18h síðan",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "bakgrunnur score og opening þema geyma fyrir \"Neo Tokyo Dream\"er núna í boði í master hljóð gæði directly inside rás spilunarlistar.",
      createdAt: "4d síðan",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "bass mastering og ambient pads hljóð crystal skýrt á heyrnartól.",
          time: "3d síðan",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Passed 1,000 fylgjendur saman með samfélag! Hver athugasemd, piece af endurgjöf, og sýna af stuðningur fuels okkar commitment til independent hreyfimynd gæði.",
      createdAt: "1w síðan",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_List",
          text: "Congrats á milestone! Keep creating fyrir hreyfimynd samfélag.",
          time: "5d síðan",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Við eru preparing nýtt multi-tungumál texti stuðningur fyrir okkar classic þáttur geyma. Drop einhver tungumál requests eða glossary fixes þú vilja bætt við below.",
      createdAt: "2w síðan",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dual-line Indonesian og Japanese textar myndi vera super helpful fyrir studying!",
          time: "1w síðan",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Sunnudagur", "Mánudagur", "Þriðjudagur", "Miðvikudagur", "Fimmtudagur", "Föstudagur", "Laugardagur"],
    daysShortEn: ["Sól", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Janúar",
      "Febrúar",
      "Mars",
      "Apríl",
      "Maí",
      "Júní",
      "Júlí",
      "Ágúst",
      "September",
      "Október",
      "Nóvember",
      "Desember",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ það tickles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro loves þú! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Þakka þú fyrir petting mig! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Gladur! (≧▽≦)♡",
      sad: "Dapur... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Fullt af ást! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Geggjað! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Nei Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: isVideos,
  legal: isLegal,
  zones: isZones,
  settingsSchema: isSettingsSchema,
  helpTopics: isHelpTopics,
  catalogs: isCatalogs,
  services: isServices,
  analytics: isAnalytics,
  ui: isUi,
} as const;

export const isDynamic: Record<string, string> = {
  welcomeUser: "Velkomin, {username}",
  videosAvailable: "{count} myndbönd í boði",
  downloadedFile: "Sótt {fileName}",
  externalLinkWarning: "Þú eru leaving {brand} fyrir third-partý site. Gera auðvitað þú trust þetta domain áður en entering persónulegt information eða passwords.",
  channelNoVideosInCategory: "Nei myndbönd fannst í \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Watched {yearsAgo} year ago",
  memoriesWatchedYearsAgoOther: "{channelName} • Watched {yearsAgo} years ago",
  memoriesYearsAgoGroupOne: "{yearsAgo} Ár Síðan ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Ár Síðan ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Ár Síðan • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Ár Síðan • {year}",
  memoriesItemCountOne: "{count} minni",
  memoriesItemCountOther: "{count} memories",
  wantTo: "Vilja til {resolvedAction}?",
  stepOf3AccountPersonalization: "Step {step} af 3: Reikningur Personalization",
  copiedToClipboard: "{label} afritað til clipboard",
  views: "{formattedViews} áhorf",
  followers: "{formattedSubs} fylgjendur",
  posts: "{channelTitle} Færslur",
  postsBy: "Færslur af {channelTitle}",
  voted: "Voted: {label}",
  inviteCodeCopied: "Invite code {inviteCode} afritað!",
  approved: "{displayName} samþykkt.",
  roleChangedTo: "Role breytt til {nextRole}.",
  feedUrlCopied: "{format} straumur URL afritað",
  xmlFileDownloaded: "{format} XML skrá sótt",
  subscribeRssOrAtomFor: "Gerast áskrifandi RSS eða Atom fyrir {targetTitle}",
  rssAtomFeed: "RSS & Atom Straumur {targetTitle}",
  totalPublicItems: "Samtals opinbert items: {totalItems}",
  xmlPreview: "XML Preview ({format})",
  downloadXml: "Sækja.{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML Flytja inn: +{subscribedCount} followed, {duplicateCount} duplicate, {failedCount} mistókst",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF validation virkt • Max {value1} outlines per flytja inn",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} extra outlines exceeded {maxLimit} limit og voru skipped.",
  confirmImportChannels: "Staðfesta Flytja inn ({readyCount} Rásir)",
  importResultSucceededDuplicateFailed: "Flytja inn Niðurstaða: {subscribedCount} succeeded • {duplicateCount} duplicate • {failedCount} mistókst",
  retryFailedItems: "Reyna aftur {retryableFailedItemsCount} Mistókst Items",
  guides: "{helpTopicsCount} Leiðbeiningar",
  searchFromHelpGuidesEG: "Leita frá {helpTopicsCount} hjálpa leiðbeiningar (e.g. 4K, texti, reikningur, sækja)...",
  tryChangingYourSearchKeywordOr: "Reyna changing þinn leita leitarorð eða velja annar flokkur frá {helpTopicsCount} í boði topics.",
  showAll: "Sýna Allt ({helpTopicsCount})",
  steps: "{stepsCount} steps",
  loadMoreRemaining: "Load Meira ({visibleCount} remaining)",
  kidsProfileCreated: "Krakkar prófíll \"{kidsName}\"búið til!",
  uploading: "Hleður upp {bannerProgress}%",
  links: "{linksCount} tenglar",
  swappedWith: "Swapped \"{keyName}\"með \"{conflictLabel}\".",
  shortcutUpdatedTo: "Shortcut uppfært til \"{keyName}\"",
  lowContrast1451: "Lágt contrast ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Öryggi Score: {score}/100",
  activeSessions: "Virkt Sessions ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Þú getur breyta þinn gælunafn aftur í {cooldownDaysLeft} dagur(s).",
  cooldownNoteD: "Cooldown athugasemd: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Vista dagsetning af birth sem \"{value1}\"?",
  avgMinDaily: "Avg {avgMinutes} min daily",
  everyMin: "Hver {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Fá allt þinn tilkynningar sem daily digest hjá {value1}. Smella til customize delivery tími.",
  silenceNotificationsDuringTapToCustomize: "Silence tilkynningar meðan á {value1} – {value2}. Smella til customize tími.",
  currentBrowserPermission: "Núverandi Vafri Leyfi: {notifPerm}",
  browserNotificationPermission: "Vafri tilkynning leyfi: {res}",
  cleared: "Hreinsað {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Þetta clears temporary thumbnails, leita skyndiminni, og runtime caches (~{value1}). Þinn vistað án nettengingar niðurhal og reikningur login vera intact.",
  effectiveCapP: "Effective cap: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Fjarlægja {count} sótt myndband(s) ({value2}) frá þetta tæki? Á netinu bookmarks og spilunarlistar vera intact.",
  feedbackReceivedRefThankYouFor: "Endurgjöf móttekið (Ref: {feedbackSubmittedRef}). Þakka þú fyrir helping improve KuroTúba!",
  updated: "Uppfært {name}",
  muted: "{authorName} muted.",
  blocked: "{authorName} lokað.",
  postIn: "Færsla í {circleName}",
  imageAttachments9: "Mynd Attachments ({totalImages}/9)",
  pollOptions5: "Könnun Options ({pollOptionsCount}/5)",
  option: "Option {value1}",
  attachScene: "Attach scene {value1}",
  scene: "Scene {value1}",
  startAt: "Byrja hjá {formattedTs}",
  experimentStatusUpdated: "Experiment staða uppfært ({action}).",
  passedWithNoCriticalIssuesWarning: "Passed með nei critical issues ({warning} viðvörun(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Aspect/upplausn/contrast heuristics + overlap & {subtitleMaxCpsWarn} CPS limit",
  contributionApprovedAddedAsAnOfficial: "Contribution \"{label}\" approved & bætt við sem official track! (+50 EXP fyrir {contributorName})",
  xRayCardApprovedPublished: "X-Ray Spjald \"{title}\"samþykkt & published.",
  editDetails: "Breyta nánar {title}",
  play: "Spila {title}",
  searchLanguagesEnglishIndonesian: "Leita {WORLD_LANGUAGESCount}+ tungumál (English, Indonesian, 日本語, العربية...)",
  close: "Loka {title}",
  videos: "{value1} myndbönd",
  originalVideoLanguageLanguages: "Original Myndband Tungumál ({WORLD_LANGUAGESCount}+ Tungumál)",
  lyrics: "Lyrics ({value1})",
  dubbing: "{value1} Dubbing",
  version: "{value1} Version",
  supports1UpToGlobalLanguages: "Supports >1 up til {WORLD_LANGUAGESCount}+ hnattrænt tungumál",
  lyrics_2: "Lyrics ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ tungumál",
  captionValidationCuesMaxChSec: "Texti Validation: {cuesCount} cues • Max {maxCps} ch/sec",
  orAutoGenerateAiSubtitlesIn: "Eða sjálfvirkt-generate AI Textar í einhver af {WORLD_LANGUAGESCount}+ tungumál:",
  generateAiSubtitles: "Generate AI Textar ({value1})",
  lines: "{linesCount} lines",
  previewS: "Preview @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Ábending: Hlaða upp repeatedly til bæta við up til {WORLD_LANGUAGESCount}+ tungumál, eða velja multiple skrár hjá einu sinni (suffixes líkar við",
  tipAddVideoVersionsInUp: "Ábending: Bæta við myndband versions í up til {WORLD_LANGUAGESCount}+ tungumál eða hlaða upp multiple skrár hjá einu sinni.",
  attachedTracks: "Attached Tracks ({tracksCount})",
  deleteTrack: "Eyða track {label}",
  uploadThumbnailsForUpToViewer: "Hlaða upp thumbnails fyrir up til {WORLD_LANGUAGESCount}+ áhorfandi tungumál (Valfrjálst)",
  uploadYourOwnCustomThumbnailImages: "Hlaða upp þinn eiginn sérsniðið smámynd myndir per tungumál (up til {WORLD_LANGUAGESCount}+ hnattrænt tungumál). Thumbnails í straumur & spilari automatically match viewer's forrit eða tæki tungumál.",
  addLanguageThumbnailAttached: "Bæta við Tungumál Smámynd ({entriesCount} attached)",
  replaceThumbnailImage: "Replace Smámynd Mynd ({selectedLang})",
  thumbnailTranslations: "Smámynd Translations ({entriesCount})",
  replaceImage: "Replace {langCode} mynd",
  deleteThumbnailTranslation: "Eyða smámynd þýðing {langCode}",
  noActiveWebhookIsSubscribedTo: "Nei virkt webhook er áskrifandi til {eventType}.",
  webhookSDelivered: "{delivered} webhook(s) delivered.",
  uploading_2: "Hleður upp {value1}%...",
  isLiveNow: "{hostName} er búa núna!",
  visibilityUpdatedForVideos: "Visibility uppfært fyrir {selectedIdsCount} myndbönd",
  zoneUpdatedForVideos: "Svæði uppfært fyrir {selectedIdsCount} myndbönd",
  videosDeleted: "{selectedIdsCount} myndbönd eytt",
  select: "Velja {title}",
  deleteText: "Eyða {title}",
  commentsOnYourVideos: "Athugasemdir á Þinn Myndbönd ({commentsCount})",
  danmakuOnYourVideos: "Danmaku á Þinn Myndbönd ({danmakuListCount})",
  yourPlaylists: "Þinn Spilunarlistar ({playlistsCount})",
  deletePlaylist: "Eyða spilunarlisti {title}",
  communityPosts: "Samfélag Færslur ({postsCount})",
  seriesCreated: "Þáttaröð \"{title}\"búið til!",
  seasonAdded: "Þáttaröð {nextNum} bætt við!",
  seasonTitle: "Þáttaröð {value1} titill",
  remixFrom: "Remix frá {value1}{title}{value3}",
  audioSpeedX: "Hljóð: {selectedAudioTitle} ({artist}) • Hraði {speedMultiplier}x",
  remixOf: "Remix af {title}",
  shortsDurationSeconds15To180: "Stuttmyndbönd duration {durationLimitSec} sekúndur (15 til 180 sekúndur)",
  uploadIsReadyToEditDetails: "Hlaða upp \"{title}\"er tilbúið til breyta nánar",
  uploadSPausedTapResumeTo: "{interruptedCount} hlaða upp(s) í hléi. Smella Halda áfram til halda áfram vistað chunks.",
  languageThumbnailReadyToSave: "Tungumál smámynd ({langCode}) tilbúið til vista",
  languageThumbnailsReadyToSave: "{addedCount} tungumál thumbnails tilbúið til vista",
  thumbnailTranslationRemoved: "Smámynd þýðing ({langCode}) fjarlægt",
  playlistCreated: "Spilunarlisti \"{title}\"búið til",
  trackAdded: "{type} track \"{label}\" bætt við",
  lyricsTrackSaved: "Lyrics track \"{label}\"vistað!",
  audioDescription: "Hljóð Lýsing {langDisplay}",
  signLanguage: "Sign Tungumál {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} multi-tungumál {type} tracks bætt við",
  aiSubtitlesGenerated: "AI textar ({label}) generated",
  more: "{value1} (+{value2} meira)",
  tags: "Merki ({parsedTagCount})",
  mentioning: "Mentioning {value1}",
  sponsoredBy: "Sponsored af {paidPromotionBrand}",
  multiLanguage: "Multi-tungumál ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} textar ({value2})",
  tracks: "{audioTracksListCount} tracks ({value2})",
  videos_2: "{videoTracksListCount} myndbönd ({value2})",
  languages_2: "{localizedLangCodesCount} tungumál ({value2})",
  chapters: "{chaptersCount} chapters • {title}",
  cardsEndScreens: "{videoCardsCount} cards • {endScreensCount} enda screens",
  criticalIssuesBlockingPublish: "{criticalCount} critical issues blocking publish",
  warnings: "{warningCount} viðvaranir {value2}",
  cardPublishedToXRay: "Spjald \"{title}\"published til X-Ray!",
  endSecondsMaxS: "Enda (sekúndur, max {value1}s)",
  activeChapters: "Virkt Chapters ({mergedChaptersCount})",
  communitySuggestions: "Samfélag Tillögur ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Spilunarlisti \"{title}\"búið til & myndband vistað!",
  scanWithAPhoneCameraTo: "Scan með sími myndavél til opið myndband directly{value1}.",
  sendReaction: "Senda {label} reaction",
  capacityParticipantsMinToTalk: "Capacity {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (min {VOICE_ROOM_MIN_PEERS} til tala)",
  microphone: "Hljóðnemi {value1}",
  waitingForOtherParticipantsToJoin: "Waiting fyrir annað participants til ganga í (min {VOICE_ROOM_MIN_PEERS} participants fyrir virkt hringja).",
  doneDemoVideosShortsCreated: "Lokið! {createdVideos} demo myndbönd & {createdShorts} Stuttmyndbönd búið til.",
  demoDocsFilesDeleted: "{deletedDocs} demo docs & {deletedFiles} skrár eytt.",
  feedbackStatusUpdatedTo: "Endurgjöf staða uppfært til \"{nextStatus}\".",
  videoPublished: "Myndband \"{title}\"published!",
  olderDemoVideosDetectedPress: "{demoStatus} older demo myndbönd detected. Ýta",
  filterShopItems: "Sía {gShopItemsCount} búð items...",
  unfollowed: "Unfollowed {channelTitleText}",
  following: "Fylgir {channelTitleText}",
  playing: "Spilar: {title}",
  playingShort: "Spilar Stutt: {title}",
  videoDownloadedPToOfflineLibrary: "Myndband sótt ({effectivePx}p) til Án nettengingar safn!",
  membersOwner: "{membersCount} meðlimir • #{topicTag} • Owner: {ownerName}",
  shareAPostIn: "Deila færsla í {name}...",
  writeAMessageSlowModeS: "Skrifa skilaboð (hægt mode {slowModeSec}s)...",
  roomCreated: "Herbergi #{name} búið til!",
  circleCreated: "Hringur \"{name}\"búið til!",
  membersPosts: "{membersCount} meðlimir • {postsCount} færslur • #{topicTag}",
  likeClip: "Líkar við brot {title}",
  shareClip: "Deila brot {title}",
  deleteClip: "Eyða brot {title}",
  removedFromOfflineStorage: "\"{title}\"fjarlægt frá án nettengingar geymsla",
  playingAllOfflineVideosVideos: "Spilar allt án nettengingar myndbönd ({filteredVideosCount} myndbönd)",
  offlineSuggestionsMatchingYourQualityPreference: "Án nettengingar tillögur matching þinn gæði preference ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Allt {videosCount} án nettengingar myndbönd ({totalUsedFormatted}) mun vera fjarlægt frá heimabyggð geymsla á þetta tæki.",
  noTopicsMatchedTryAnotherKeyword: "Nei topics matched \"{searchQuery}\". Reyna annar leitarorð, browse allt leiðbeiningar, eða nota hafa samband form below.",
  browseAllTopics: "Browse Allt Topics ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Browse Allt {helpTopicsCount} KuroTúba Hjálpa Leiðbeiningar",
  exploreFullscreenDirectoryWithCategoryFilters: "Explore fullur skjár directory með {helpCategoriesCount} flokkur síur og instant leita",
  reportSavedRefThankYou: "Tilkynna vistað (Ref: {submittedTicketRef}). Þakka þú!",
  guideSteps: "{stepsCount} leiðbeiningar steps",
  step: "Step {step}: {title}",
  relatedTopicsIn: "Related Topics í {value1}",
  noNonDemoActivityHistoryYet: "Nei non-demo activity saga ennþá í {year}. Horfa original uploaded myndbönd, búa til brot, eða vista notes til automatically fill þinn KuroWrapped.",
  versionUpdated: "Version {value1} · Uppfært {value2}",
  memoriesFromPastYearS: "{totalItems} memories frá {groupsCount} past ár(s)",
  noMemoriesForYet: "Nei memories fyrir {monthDayLabel} ennþá",
  noMemoriesInThisCategoryFor: "Nei memories í þetta flokkur fyrir {monthDayLabel}.",
  memoryCardPreview: "Minni Spjald Preview {year}",
  blocked_2: "{name} lokað á.",
  notificationsFromMuted: "Tilkynningar frá \"{author}\"þaggað",
  channelRuleForUpdated: "Rás regla fyrir {author} uppfært.",
  noNotificationsFoundFor: "Nei tilkynningar fannst fyrir \"{searchKeyword}\".",
  muteNotifications: "Þagga {author} tilkynningar",
  hiddenVideos: "Falið Myndbönd ({vaultVideoIdsCount})",
  hiddenPlaylists: "Falið Spilunarlistar ({vaultPlaylistIdsCount})",
  backTo: "Til baka til {backLabel}",
  duetFrom: "Duet frá {originalChannelName}",
  comments: "Athugasemdir ({commentsCount})",
  maximumSourceResolution: "Maximum source upplausn ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Velja myndband fyrir {label}",
  pause: "Gera hlé {label}",
  unmute: "Kveikja á hljóði {label}",
  speed: "Hraði {label}",
  mascotAnimation: "Maskot Hreyfimynd {value1}",
  expressionSelected: "Expression valið: {expr}",
  postsDiscussingThisTopic: "{postsCount} færslur discussing þetta topic",
  noPostsYetFor: "Nei færslur ennþá fyrir #{cleanTag}",
  beTheFirstToStartA: "Vera fyrsta til byrja umræða með #{cleanTag}.",
  limitM: "Limit {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Daily limit af {dailyLimitMinutes} mínútur reached í dag. Consider taking stutt break.",
  gentleReminderAfterExceedingDailyDuration: "Gentle reminder eftir exceeding daily duration ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kuro Break Reminder ({breakIntervalMinutes} min)",
  switchedTo: "Switched til @{username} ({role})",
  role: "Role @{username} -> {newRole}",
  deleteDocument: "Eyða skjal {path}?",
  collectionIsEmpty: "Collection \"{activeCollection}\"er tómt.",
  inbox: "Innhólf ({emailsCount})",
  invalidTimestampOnLine: "Invalid timestamp á line \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} lines exceed reading hraði threshold af {maxCpsThreshold} chars/sec (max {maxCps} chars/sec).",
  aRequestForThisVideoAlready: "{type} request ({cleanLang}) fyrir þetta myndband þegar exists á board.",
  thisRequestIsCurrentlyBeingWorked: "Þetta request er currently being worked á af {value1}.",
  requestTimedOutAfterMs: "Request timed út eftir {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Attempt limit ({maxAttempts}/{maxAttempts2}) reached — delivery moved til Dead Letter staða.",
  requiresAtLeastLevelToUnlock: "Requires hjá minnst Level {minLevel} til unlock þetta item.",
  accountTemporarilyLockedDueToToo: "Reikningur temporarily locked due til líka margir mistókst attempts. Vinsamlegast reyna aftur í {remainingMinutes} mínútur.",
  tooManyFailedAttemptsAccountLocked: "Líka margir mistókst attempts. Reikningur locked fyrir {LOCKOUT_MINUTES} mínútur.",
  incorrectPasswordRemainingAttempts: "Incorrect lykilorð. Remaining attempts: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Notandanafn @{username} er þegar taken. Vinsamlegast velja annar notandanafn.",
  emailIsAlreadyRegisteredPleaseSign: "Tölvupóstur {email} er þegar registered. Vinsamlegast sign í eða nota annar tölvupóstur.",
  usernameIsAlreadyTaken: "Notandanafn @{cleanUsername} er þegar taken.",
  securityPolicyAccessDeniedOn: "[Öryggi Stefna] Aðgangur hafnað á {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Skjal stærð ({value1} KB) exceeds {maxDocumentSizeKb} KB limit",
  roleDoesNotHavePermissionFor: "Role '{currentRole}' gerir ekki hafa leyfi fyrir action '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP verification temporarily locked ({mins} min). Nota Passkey eða Recovery Code.",
  kurotubeReleaseScheduleForEpisode: "KuroTúba release schedule fyrir {seriesTitle} Þáttur {episodeNumber}",
  repostedSPost: "Reposted @{authorName}'s post",
  officialCommunityForFans: "Official samfélag fyrir {cleanName} aðdáendur.",
  youAreMutedInThisCircle: "Þú eru þaggað í þetta Hringur ({mins} min remaining).",
  messageContainsABlockedWordIn: "Skilaboð contains lokað á word í þetta Hringur ({value1}).",
  slowModeEnabledSWaitS: "Hægt mode virkt ({slowModeSec}s). Bíða {waitSec}s meira.",
  yourAppealWasApproved: "Þinn appeal var samþykkt ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Þinn reikningur er currently í bið ({value1}). Submit appeal í Appeals flipi.",
  pleaseSelectAValidFile: "Vinsamlegast velja valid {value1} skrá.",
  invalidTimezone: "Invalid tímabelti: {timezone}",
  uploadedBy: "{cleanTitle} — Uploaded af {title}.",
  commentExceedsTheLevelCharacterLimit: "Athugasemd exceeds Level {realLevel} character limit ({cleanCount}/{maxChars} chars). Increase þinn EXP Level fyrir lengri athugasemdir.",
  multiPartSeriesParts: "Multi-Part Þáttaröð ({partDocsCount} Parts)",
  endTimeSExceedsVideoDuration: "Enda tími ({value1}s) exceeds myndband duration ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Tími range overlaps með {overlappingCount} annað spjald(s) ({value2}).",
  viewAllDetails: "Skoða allt {totalCount} nánar",
  playingAllVideos: "Spilar allt ({displayedVideosCount} myndbönd)",
  videoDownloadedPToOfflineCollection: "Myndband sótt ({effectivePx}p) til Án nettengingar collection!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} hrs",
  mAgo: "{mins}m síðan",
  hAgo: "{hrs}h síðan",
  dAgo: "{days}d síðan",
  wAgo: "{weeks}w síðan",
  moAgo: "{months}mo síðan",
  helloEveryoneWelcomeToTheOfficial: "Halló everyone! Velkomin til official {channelTitle} samfélag space. Deila þinn þáttur ideas eða favorite topics hér!",
  seekS: "Seek -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Unlocked",
  all: "Allt ({achievementsCount})",
  unlocked_2: "Unlocked ({unlockedCount})",
  unlockedOn: "Unlocked á {unlockedDateText}",
  pinToProfileShowcase3: "Pin til Prófíll Showcase ({showcasedIdsCount}/3)",
  day: "Dagur {day}",
  d: "D{day}",
  claimDayReward: "Claim Dagur {activeDayNumber} Verðlaun",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Preview litur {hex}",
  missions: "{filteredMissionsCount} Missions",
  switchedTo_2: "Switched til {displayName}!",
  switchedToProfile: "Switched til prófíll: {value1}",
  profilesInThisAccount: "Profiles í Þetta Reikningur ({displayName})",
  kuroRecommends: "Kuro recommends: \"{title}\"!",
  kuroMood: "Kuro mood: {next}",
  activeWatchSessionM: "Virkt horfa session: {value1}m",
  pet: "Pet ({petCount})",
  levelExp: "Level {level} EXP",
  enterPinForToUnlock: "Slá inn PIN fyrir {displayName} til unlock",
  sLoopReadyToSave: "{durationSec}s lykkja ({extension}) tilbúið til vista!",
  sMax5s: "{loopDuration}s (max 5s)",
  recordingLoop: "Upptaka Lykkja... {value1}%",
  recordSLoop: "Taka upp {loopDuration}s Lykkja",
  save: "Vista {extension}",
  sClipIsReadyToShare: "{spanSec}s brot ({value2} - {value3}) er tilbúið til deila!",
  imageAttached: "{extBadge} Mynd Attached",
  revealAll: "Reveal Allt ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Scheduled Tími Capsules ({timeCapsulesCount})",
  totalReplies: "Samtals {totalReplyCount} Svör",
  contributionSubmittedForCreatorReview: "{trackType} contribution ({language}) submitted fyrir höfundur umsögn!",
  votedFor: "Voted fyrir \"{title}\"",
  playReel: "Spila Reel ({playableClipsCount})",
  clipByLikes: "Clip by {creatorName} • {value2} likes",
  step_2: "Step {value1}",
  switchedToInstrumentalTrack: "Switched til instrumental track: {label}",
  totalEpisodes: "Samtals {episodesCount} þættir",
  bookmarkLabelAt: "Bookmark merki hjá {value1}",
  selectColor: "Velja litur {hex}",
  writeMarkdownNoteAtBoldCode: "Skrifa Markdown athugasemd hjá {value1}... (**bold**, `code`, - listi)",
  qrCodeFor: "QR Code fyrir {title}",
  by: "by {creatorName}",
  showingInfoAt: "Showing upplýsingar hjá {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} upplýsingar cards across þetta myndband",
  all_2: "Allt ({publishedCardsCount})",
  kFollowers: "{value1}K fylgjendur",
  resume: "Halda áfram {resumeLabel}",
  watched: "{progressPct}% watched",
  importCompletePlaylistsChannels: "Flytja inn klára: +{importedPlaylists} spilunarlistar, +{res} rásir",
  playlistCreated_2: "Spilunarlisti \"{clean}\"búið til!",
  releases: "{dayItemsCount} Releases • {value2}",
  noScheduledEpisodesFor: "Nei scheduled þættir fyrir {value1}.",
  frameOwnedBonusCoins: "(Frame owned: +{value1} bonus Mynt)",
  dayCheckInCoinsExp: "Dagur {streakDays} Check-Í! +{rewardCoins} Mynt, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Mission claimed! +{rewardCoins} Mynt & +{rewardExp} EXP",
  showcaseUpdated3: "Showcase uppfært ({nextCount}/3)",
  searchResults: "Leita niðurstöður: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} niðurstöður fannst (across titill, lýsing, merki, og rás nafn)",
  rated10: "Rated {score}/10!",
  watchEp: "Horfa Ep {episodeNumber}",
  yourCurrentRating10: "Þinn núverandi einkunn: {score}/10",
  purchasedWithVirtualCoins: "Purchased \"{name}\"með Virtual Mynt!",
  activated: "Virkjað \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Collection: {size} / {all} items",
  streakShieldXArmed: "Streak Shield: {freezeReserveCount}x Armed",
  activeX: "Virkt x{consumableQty}",
  armedX: "Armed x{consumableQty}",
  buyMoreX: "Kaupa Meira ({consumableQty}x)",
  loadMoreRemaining_2: "Load Meira ({displayedItemsCount} remaining)",
  sentStickerX: "Sent \"{selectedLabel}\" sticker ({value2}x)",
  ownedX: "Owned: {itemQty}x",
  active: "Virkt ({badgeTag})",
  useX: "Nota ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "You've watched {value1} mínútur af Stuttmyndbönd í dag (limit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Farsími gögn virkt · Capped hjá {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M áhorf",
  kViews: "{val}K áhorf",
  views_2: "{n} áhorf",
  following_2: "Fylgir {title}!",
  unfollowed_2: "Unfollowed {title}",
  manage: "Manage {title}",
  dailyLimitOfMinReachedMin: "Daily limit af {dailyLimitMinutes} min reached ({todayMinutes} min í dag). Consider taking stutt break.",
  playbackPreferencesRememberedFor: "Playback preferences remembered fyrir {channelName}",
  remotePlaybackReadyTapBelowTo: "Remote Spilun tilbúið ({value1}). Smella below til velja target skjár.",
  savedOffline: "Vistað án nettengingar ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoiler Danmaku falið • Sýna",
  fastReadCps: "Hratt lesa • {cueCps} cps",
  skipped: "Skipped {label}",
  resumedFrom: "Resumed frá {value1}",
  sleepTimerSetForMin: "Sofa timer set fyrir {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Hljóð FX: {preset} (prófíll vistað; Web Hljóð EQ virkt á heimabyggð streams)",
  kuroAudioFx: "Kuro Hljóð FX: {preset}",
  subtitles_2: "Textar: {value1}",
  aiSubtitles: "AI Textar: {code}",
  pathMap: "Path Map ({stepsCount})",
  sendDanmuAt: "Senda danmu hjá {value1}...",
  blocked_3: "{authorName} lokað",
  muted_2: "{authorName} muted",
  clippedByFromOriginalVideo: "clipped by {creatorName} frá original video",
  following_3: "Fylgir {title}",
  streamingOverCellularPEnableData: "Streymi yfir cellular ({maxResolutionPx}p). Virkja Gögn Vistar í Stillingar til conserve farsími gögn.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} skilaboð held fyrir moderator umsögn (S10-01).",
  by_2: "af {contributorName}",
  reportTrack: "Tilkynna track {label}",
  allZones: "Allt Svæði ({ZONESCount})",
  topZone: "Efst {nameEn} Svæði",
  zone: "{nameEn} Svæði",
  seriesInZone: "Þáttaröð í {nameEn} Svæði",
  circlesInZone: "Circles í {nameEn} Svæði",
  twoStepVerificationPassedWelcomeBack: "Tveir-step verification passed. Velkomin til baka, {displayName}!",
  signedInWithGoogleAs: "Signed í með Gúggl sem {displayName}!",
  welcomeBackToKurotube: "Velkomin til baka til KuroTúba, {displayName}!",
  clipYouMadeFrom: "Clip you made frá {videoTitle}",
  favoriteClipFrom: "Favorite clip frá {videoTitle}",
  badgeExp: "Badge +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Samtals {itemsCount} memories vistað á KuroTúba",
  invalidIanaTimeZoneValidExample: "Invalid IANA tími svæði: \"{nextTz}\". Valid example: Asía/Jakarta.",
  from: "{uniqueItemsCount} {noun} frá {author}",
  noNewUpdatesForDigest: "Nei nýtt uppfærslur fyrir {value1} digest ({periodKey}).",
  updatesFromChannels: "{entriesCount} uppfærslur frá {size} rásir ({value3}).",
  digestUpdates: "{value1} Digest: {entriesCount} uppfærslur",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m síðan",
  hAgo_2: "{diffHour}h síðan",
  dAgo_2: "{diffDay}d síðan",
  wAgo_2: "{diffWeek}w síðan",
  moAgo_2: "{diffMonth}mo síðan",
  yAgo: "{diffYear}y síðan",
  minsHrs: "{totalMinutes} mins ({totalHours} hrs)",
  daysVideos: "{activeDays} dagar • {videosCount} myndbönd",
  clipsNotes: "{clipsCreatedCount} brot • {notesSavedCount} notes",
  views_3: "{views} áhorf",
  mSubscribers: "{val}M áskrifendur",
  kSubscribers: "{val}K áskrifendur",
  subscribers: "{count} áskrifendur",
  formatNotSupportedMedia: "Format \"{name}\"er ekki supported. Nota MP4, WebM, MOV, MKV, eða M4V.",
  fileZeroBytesMedia: "Skrá \"{name}\"er 0 bytes eða corrupted.",
  fileSizeExceedsLimitMedia: "Stærð af \"{name}\" ({size}) fer yfir {maxSize} upphleðslumörk.",
  fileAlreadyInQueueMedia: "Skrá \"{name}\"með sama stærð er þegar í queue.",
  etaSecondsLeft: "{secs}s vinstri",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\"þegar exists — notes & context uppfært!",
  studyVocabSaved: "\"{word}\"vistað til Vocabulary & Flashcards!",
};

export const isPhrases = {
  navigation: {
    msg_1Champion: "#1 Champion",
    msg_12ZoneCategories: "12 Svæði Flokkar",
    adminDashboard: "Admin Dashboard",
    adminPanel: "Admin Spjald",
    adminPanelUpload: "Admin Spjald & Hlaða upp",
    allCircles: "Allt Circles →",
    allSeries: "Allt Þáttaröð →",
    allZones: "Allt Svæði",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat staðfest & respects persónuvernd opt-út stillingar.",
    backFromSearch: "Til baka frá leita",
    bedtimeMode: "Bedtime Mode",
    bottomNavigationError: "Neðst Navigation Villa",
    channelProfile: "Rás & Prófíll",
    closeIncognitoInfo: "Loka incognito upplýsingar",
    creatorStudio: "Höfundastúdíó",
    creatorsLikes: "Höfundar (Líkar við)",
    creatorsViews: "Höfundar (Áhorf)",
    demoSeederModerationBanners: "Demo Seeder, Moderation & Banners",
    drawerMenuError: "Drawer Valmynd Villa",
    exitIncognitoMode: "Exit Incognito Mode",
    exitedIncognitoMode: "Exited Incognito Mode",
    explore: "Explore",
    explore12CuratedContentCategoriesTop: "Explore 12 curated efni flokkar & efst leaderboards.",
    failedToLoadPage: "Mistókst til Load Síða",
    gamificationOverlayError: "Gamification Overlay Villa",
    guest: "Gestur",
    guestMode: "Guest Mode",
    headerError: "Haus Villa",
    incognito: "Incognito",
    incognitoModeActive: "Incognito Mode Virkt",
    incognitoModeStatus: "Incognito Mode Staða",
    introSplashError: "Intro Splash Villa",
    kurotubeAnimeMusicCreativeVideo: "KuroTúba — Anime, Tónlist & Creative Myndband",
    kurotubeHome: "KuroTúba Heim",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Heimabyggð gögn & tölvupóstur inspector",
    mainNavigation: "Main Navigation",
    manageVideosBranding: "Manage myndbönd & branding",
    memories: "Memories",
    messages: "Skilaboð",
    miniplayerError: "Miniplayer Villa",
    monthly: "Monthly",
    mostCommented: "Mest Commented",
    multiAccountKidsProfile: "Multi-reikningur & Krakkar Prófíll",
    myNotes: "Minn Notes",
    navigationDrawer: "Navigation Drawer",
    noVerifiedLeaderboardEntriesForThis: "Nei staðfest leaderboard entries fyrir þetta sía ennþá.",
    noVideosAvailableToRankIn: "Nei myndbönd í boði til rank í þetta flokkur ennþá.",
    noVideosFoundInThisSub: "Nei myndbönd fannst í þetta sub-flokkur ennþá.",
    openMessages: "Opið Skilaboð",
    openNavigationDrawer: "Opið Navigation Drawer",
    openNotifications: "Opið Tilkynningar",
    openZone: "Opið Svæði",
    privacySettings: "Persónuvernd Stillingar",
    profile: "Prófíll",
    rankings: "Rankings",
    releaseSchedule: "Release Schedule",
    removeHistory: "Fjarlægja saga",
    searchHistory: "Leita Saga",
    searchSuggestions: "Leita Tillögur",
    skipToMainContent: "Sleppa til main efni",
    subCategories: "sub-flokkar",
    switchText: "Skipta",
    system: "Kerfi",
    timeManagement: "Tími Management",
    topVideos: "Efst Myndbönd",
    topZoneSeries: "Efst Svæði Þáttaröð",
    trackContributions: "Track Contributions",
    trackTopScoringVideosAcrossAll: "Track efst scoring myndbönd across allt 12 svæði",
    trendingSearches: "Vinsælt Searches",
    uploadAiSubtitlesAnalytics: "Hlaða upp, AI textar & analytics",
    userProfileMenu: "Notandi Prófíll Valmynd",
    videosFound: "myndbönd fannst",
    viewHub: "Skoða Hub",
    viewWeeklyTopRankings: "Skoða Weekly Efst Rankings",
    viewersExp: "Áhorfendur (EXP)",
    youHaveSignedOutOfYour: "Þú hafa signed út af þinn reikningur.",
    yourCollection: "Þinn Collection",
    zonesRankings: "Svæði & Rankings",
  },
  settings: {
    current: "(Núverandi)",
    msg_2faSessionsPin: "2FA, sessions, PIN",
    msg_48DigitPin: "4–8 digit PIN",
    msg_5BandCustomEqualizerDb: "5-Band Sérsniðið Equalizer (dB)",
    msg_6DigitCode: "6-digit code",
    msg_7Days: "7 Dagar",
    msg_7DayWatchActivity: "7-Dagur Horfa Activity",
    aboutAiDubbing: "Um AI Dubbing",
    aboutAiTranslation: "Um AI Þýðing",
    aboutKurotube: "Um KuroTúba",
    accentColor: "Áhersla Litur",
    accessibility: "Accessibility",
    accessibilityPlayer: "Accessibility spilari",
    accountSubProfiles: "Reikningur & Sub-Profiles",
    accountWellbeing: "Reikningur & Wellbeing",
    accountDataExported: "Reikningur gögn exported",
    accountSecurity: "Reikningur Öryggi",
    accountSecurityNotification: "Reikningur öryggi tilkynning",
    accountUnblocked: "Reikningur unblocked",
    activeDaysVideos: "Virkt Dagar & Myndbönd",
    activeMode: "Virkt mode:",
    activityOnMyChannel: "Activity á minn rás",
    activityOnMyComments: "Activity á minn athugasemdir",
    add: "Bæta við",
    addAShortBio: "Bæta við stutt lýsing...",
    addBlockedKeyword: "Bæta við lokað á leitarorð...",
    addPasskey: "Bæta við Passkey",
    addToVault: "Bæta við til Vault",
    admin: "Admin",
    advancedSettings: "Íþróað Stillingar",
    advancedSettingsHdrFps: "Íþróað Stillingar (HDR & FPS)",
    after10Seconds: "Eftir 10 sekúndur",
    after30Seconds: "Eftir 30 sekúndur",
    after5Seconds: "Eftir 5 sekúndur",
    afterAddingMessagesContainingBlockedWords: "Eftir adding, skilaboð containing lokað á words mun nei lengri vera accepted",
    afterEnablingMessagesFromNonFollowers: "Eftir enabling, skilaboð frá non-fylgjendur mun vera folded into non-fylgjandi skilaboð mappa",
    afterEnablingOnlyReceivePrivateMessages: "Eftir enabling, aðeins móttaka einka skilaboð, danmu, og athugasemdir frá followed notendur, og nei lengri móttaka @ mentions.",
    afterTurningOffTheAppHomepage: "Eftir turning off, Forrit homepage mun nei lengri display numeric reminders.",
    aiTranslation: "AI Þýðing",
    all: "Allt",
    allBlockedAccountsUnblocked: "Allt lokað á reikningar unblocked",
    allNotes: "Allt Notes",
    allOfflineDownloadsDeleted: "Allt án nettengingar niðurhal eytt.",
    allResolutions: "Allt Resolutions",
    allVideosAreAlreadyInThe: "Allt myndbönd eru þegar í Vault.",
    allowTimelineReactionsAndStickerResponses: "Allow timeline reactions og sticker responses á þinn athugasemdir",
    alwaysAutoPlay: "Alltaf Sjálfvirkt-Spila",
    alwaysShowCaptionsWhenAvailable: "Alltaf sýna textar þegar í boði",
    alwaysTranslatePosts: "Alltaf translate færslur",
    alwaysZoomSoThatVideosFill: "Alltaf zoom því það myndbönd fill skjár í fullt skjár",
    animeDramaUpdateReminders: "Anime/drama uppfærsla reminders",
    antiHarassmentInteraction: "Anti-Áreitni & Interaction",
    appSharingPreferences: "Forrit & Sharing Preferences",
    appLanguage: "Forrit Tungumál",
    appLockPin: "Forrit Lock PIN",
    appLockPinSaved: "Forrit Lock PIN vistað",
    appearanceThemeStudio: "Appearance & Þema Studio",
    appliesToDoubleTapLeftRight: "Applies til double-smella vinstri/hægri gestures og keyboard seek arrows (5–60 sekúndur).",
    applyForCertification: "Apply fyrir Certification",
    asc: "Asc",
    aspectRatio: "Aspect Ratio",
    attachDiagnosticLogSummary: "Attach diagnostic log samantekt",
    attachScreenshot: "Attach Screenshot",
    attachedScreenshotPreview: "Attached screenshot preview",
    audioSoundEffects: "Hljóð & Hljóð Effects",
    audioDescription: "Hljóð Lýsing",
    audioMode: "Hljóð Mode",
    audioQuality: "Hljóð gæði",
    audioOnlyBandwidthMode: "Hljóð-Aðeins Bandwidth Mode",
    auditEntries: "Audit entries",
    autoHighQualityOnWiFi: "Sjálfvirkt (Hátt gæði á Wi-Fi, eðlilegt á farsími gögn)",
    autoFpsWatchdogGuard: "Sjálfvirkt FPS Watchdog Guard",
    autoFixContrast: "Sjálfvirkt-fix Contrast",
    autoFullscreenOnVideoPage: "Sjálfvirkt-fullur skjár á myndband síða",
    autoFullscreenPlaybackOnVideoPage: "Sjálfvirkt-fullur skjár spilun á myndband síða",
    autoPlayNext: "Sjálfvirkt-spila Næsta",
    autoPlayOnVideoPage: "Sjálfvirkt-spila á myndband síða",
    autoPlaySingleColumnVideosIn: "Sjálfvirkt-spila single-dálkur myndbönd í dynamic/activity síður",
    autoPlayUnderMobileData: "Sjálfvirkt-Spila undir farsími gögn",
    autoPrepareInstallationPackagesOnWi: "Sjálfvirkt-Prepare Installation Packages á Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Automatically adjusts stillingar til vista farsími gögn",
    automaticallyOpensAMiniWindowWhen: "Automatically opens mini window þegar switching út af forrit til halda áfram spilar myndbönd/búa streams",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Automatically translates video titles, descriptions, and posts into your chosen App Language when supported.",
    autoplayNextVideo: "Sjálfvirk spilun næsta myndband",
    autoplaySettings: "Sjálfvirk spilun Stillingar",
    availableStorage: "Í boði geymsla",
    availableStorageUsed: "Í boði geymsla used",
    avatar: "Forsíðamynd",
    avatarCroppedAndUpdated: "Forsíðamynd cropped og uppfært",
    avatarRemoved: "Forsíðamynd fjarlægt",
    back: "Til baka",
    backToHelpPolicy: "Til baka til Hjálpa & Stefna",
    backToResolution: "Til baka til upplausn",
    backToSettings: "Til baka til stillingar",
    backToSettings_2: "Til baka til Stillingar",
    backgroundPlay: "Bakgrunnur Spila",
    backgroundPlayback: "Bakgrunnur Spilun",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Bedtime Mode (Dim UI & Gera hlé Sjálfvirk spilun)",
    bedtimeScheduleSaved: "Bedtime schedule vistað",
    bedtimeSnoozedFor10Minutes: "Bedtime snoozed fyrir 10 mínútur",
    bilingualSubtitles: "Bilingual Textar",
    bio: "Lýsing",
    bioSaved: "Lýsing vistað",
    blocked: "Lokað á",
    blocklist: "Blocklist",
    blueYellowFilter: "Blue/Yellow sía",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Blur þáttur spoilers & danmaku plot leaks automatically.",
    breakTimeLimits: "Break & tími limits",
    breakReminderInterval: "Break reminder interval",
    breakReminderUpdated: "Break reminder uppfært",
    buildLoyaltyPointsDuringBroadcastsTo: "Build loyalty stig meðan á broadcasts til climb rás supporter board og sýna tier badges. Disabling þetta hides þinn rank og unlocked badges.",
    bypassesDnd: "Bypasses DND",
    cacheDownloads: "Skyndiminni & niðurhal",
    cancel: "Hætta við",
    canvasIsUnavailable: "Canvas er ekki í boði.",
    captionFileContentIsEmpty: "Texti skrá efni er tómt.",
    captionFontSize: "Texti Letur Stærð",
    capture: "Capture",
    castExternalPlayback: "Cast & External Spilun",
    castToTvExternalDisplay: "Cast til TV / External Display",
    category: "Flokkur",
    centerOfImage: "Miðja af mynd",
    certificationRequestSubmittedForReview: "Certification request submitted fyrir umsögn.",
    changePassword: "Breyta Lykilorð",
    channel: "Rás",
    channelSettings: "Rás stillingar",
    charging: "Charging",
    chartRange: "Chart range",
    chatMessages: "Spjall skilaboð",
    checkForUpdates: "Check fyrir Uppfærslur",
    checkingAppLockStatus: "Checking Forrit Lock staða...",
    chooseDemoDubbingEmbeddedAudioTrack: "Velja Demo dubbing (embedded hljóð track) eða AI Dubbing (búa translated voiceover). Dubbing selections aldrei alter texti stillingar.",
    choosePhoto: "Velja Mynd",
    clearCache: "Skýrt Skyndiminni",
    clearStorageSpace: "Skýrt Geymsla Space",
    clip: "Brot",
    clipboardAutoJump: "Clipboard Sjálfvirkt-Hoppa",
    clipsNotes: "Brot & NOTES",
    close: "Loka",
    closeOpenModalOrMenu: "Loka opið modal eða valmynd",
    collapseUnfollowedUserMessages: "Fella saman unfollowed notandi skilaboð",
    collectSteadyAccountExpBonusesWhile: "Collect steady reikningur EXP bonuses á meðan tuned í til virkt KuroTúba streams.",
    colorBookmarks: "Litur Bookmarks",
    colorFilters: "Litur Síur",
    colorTheme: "Litur Þema",
    comment: "Athugasemd",
    communityChaptersSkip: "Samfélag Chapters & Sleppa",
    communityGuidelines: "Samfélag Leiðbeiningar",
    compact: "Compact",
    completedKurotubeProfileNickname: "Klárað KuroTúba prófíll & gælunafn",
    confirm: "Staðfesta",
    confirmDateOfBirth: "Staðfesta Dagsetning af Birth",
    contactEmailOptional: "Hafa samband Tölvupóstur (valfrjálst)",
    contacts: "Contacts",
    contentRecommendation: "Efni Recommendation",
    continueAudioWhenSwitchingTabsMinimizing: "Halda áfram hljóð þegar switching flipar/minimizing",
    continuePlayingVideoAudioWhenThe: "Halda áfram spilar myndband hljóð þegar skjár er locked eða forrit er í bakgrunnur",
    continuousCare: "Continuous Care",
    copied: "Afritað",
    copyLink: "Afrita Tengill",
    copyLinkForExternalPlayer: "Afrita Tengill fyrir External Spilari",
    copyVideoLink: "Afrita Myndband Tengill",
    cornerCompanionBuddy: "Corner Companion Buddy",
    couldNotAccessClipboard: "Gæti ekki aðgangur clipboard.",
    couldNotCheckUpdatesRightNow: "Gæti ekki check uppfærslur hægri núna.",
    creator: "Höfundur",
    creatorAssistant: "Höfundur Assistant",
    cropProfileAvatar: "Crop Prófíll Forsíðamynd",
    currentPassword: "Núverandi lykilorð",
    currentlyActive: "Currently Virkt",
    custom: "Sérsniðið",
    customMinutes: "sérsniðið mínútur",
    customMinutes1600: "Sérsniðið mínútur (1–600):",
    customSpeed: "Sérsniðið Hraði",
    custom_2: "Sérsniðið:",
    customizePlaybackKeysAnytimeUnderSettings: "Customize spilun keys anytime undir Stillingar → Spilun → Spilari.",
    customizeQuietSoundsWindow: "Customize Hljótt Sounds Window",
    customizeScheduledDigestTime: "Customize Scheduled Digest Tími",
    dailyDeliveryTime: "Daily Delivery Tími",
    dailyLimit: "Daily limit",
    dailyLimitDuration: "Daily limit duration",
    dailyLimitSettingsSaved: "Daily limit stillingar vistað",
    dailyWatchLimit: "Daily Horfa Limit",
    danmakuOpacity: "Danmaku Opacity",
    danmuQuickSelectFeature: "Danmu Fljótt Velja Feature",
    danmuSettings: "Danmu Stillingar",
    danmuToggleStatusChangesWillSync: "Danmu rofi staða changes mun samstilla til allt myndbönd á þetta tæki",
    dataMonitoringControl: "Gögn monitoring & control",
    dataSavingMode: "Gögn vistar mode",
    dateOfBirth: "Dagsetning af Birth",
    dateOfBirthUpdated: "Dagsetning af birth uppfært",
    day: "Dagur",
    defaultImageQuality: "Sjálfgefið Mynd Gæði",
    defaultKidsProfileRatingLimit: "Sjálfgefið Krakkar Prófíll Einkunn Limit",
    defaultPipSize: "Sjálfgefið PiP stærð",
    defaultPlaybackSpeed: "Sjálfgefið Spilun Hraði",
    defaultSettings: "Sjálfgefið stillingar",
    deleteAllDownloads: "Eyða allt niðurhal",
    deleteAllDownloads_2: "Eyða Allt Niðurhal?",
    deleteNote: "Eyða athugasemd",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Describe hvað happened eða hvað þú suggest...",
    details: "Nánar",
    deuteranopiaGreenWeak: "Deuteranopia (Green-Veikur)",
    deviceLabel: "Tæki merki",
    deviceNotificationSettings: "Tæki Tilkynning Stillingar",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot afritað til clipboard.",
    digest: "Digest",
    digestGenerated: "Digest generated",
    digitalWellbeing: "Digital Wellbeing",
    directMessageReadReceipts: "Direct Skilaboð Lesa Receipts",
    directMessageSmartFilter: "Direct Skilaboð Klár Sía",
    disable: "Slökkva",
    disableSoundsVibrations: "Slökkva sounds & vibrations",
    disableTotp: "Slökkva TOTP",
    disabled: "Óvirkt",
    dismiss: "Dismiss",
    dismissNotification: "Dismiss tilkynning",
    display: "Display",
    displayAccessibilityControlsInThePlayer: "Display accessibility controls í spilari",
    displayArea: "Display Area",
    displayQuickMediaPlaybackStatusIn: "Display fljótt media spilun staða í tilkynning bar.",
    doNotDisturb: "Gera Ekki Disturb",
    doNotRemind: "Gera Ekki Remind",
    done: "Lokið",
    doubleClickThePipToAdjust: "Double-smella PiP til adjust þess stærð",
    doubleTapToSeek: "Double-smella til seek",
    download: "Sækja",
    downloadHelp: "Sækja hjálpa",
    downloadOverWiFiOnly: "Sækja yfir Wi-Fi aðeins",
    downloadQuality: "Sækja gæði",
    downloadVideosToSdCard: "Sækja myndbönd til SD spjald",
    dynamicRangeSdrHdr: "Dynamic Range (SDR / HDR)",
    editPlayer: "Breyta Spilari",
    editShortcuts: "Breyta shortcuts",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Virkja Forrit Lock PIN Fyrsta",
    enableBedtimeSchedule: "Virkja bedtime schedule",
    enableBreakReminder: "Virkja break reminder",
    enableClickableSubtitlesForFeedback: "Virkja clickable textar fyrir endurgjöf",
    enableDailyLimit: "Virkja daily limit",
    enableDanmu: "Virkja Danmu",
    enableEnhancedSecurity: "Virkja Enhanced Öryggi",
    enableGyroscopeRotation: "Virkja gyroscope rotation",
    enableHttpsPlayback: "Virkja HTTPS Spilun",
    enableKeywordFilter: "Virkja leitarorð sía",
    enableLiveDanmakuByDefault: "Virkja búa Danmaku af sjálfgefið",
    enableToMoveSubtitles: "Virkja til hreyfa textar",
    enableWebPush: "Virkja Web Push",
    enabled: "Virkt",
    endOfEpisode: "Enda af þáttur",
    endOfEps: "Enda af Eps",
    endTime: "Enda Tími",
    endTimeHhMm: "Enda Tími (HH:MM)",
    enhancedStageWidthClarity: "Enhanced stage width & clarity",
    enterAppLockPin: "Slá inn Forrit Lock PIN",
    enterParentalAppLockPin: "Slá inn Parental / Forrit Lock PIN",
    enterYourAppLockPin: "Slá inn þinn Forrit Lock PIN...",
    episodes: "Þættir",
    equalizerPreset: "Equalizer Preset",
    error: "Villa",
    everyone: "Everyone",
    exportJson: "Flytja út JSON",
    exportOpml: "Flytja út OPML",
    externalAutoPip: "External Sjálfvirkt PiP",
    eyeProtectionMode: "Eye Vernd Mode",
    failedProcessingAvatarImage: "Mistókst processing forsíðamynd mynd.",
    failedSubmittingFeedback: "Mistókst submitting endurgjöf.",
    failedToGenerateKurowrappedCard: "Mistókst til generate KuroWrapped spjald.",
    failedToVerifyPin: "Mistókst til verify PIN.",
    fast: "Hratt",
    favoriteCreators: "FAVORITE Höfundar",
    feedbackCategory: "Endurgjöf flokkur",
    feedbackSavedAdminsCanReviewIt: "Endurgjöf vistað! Admins getur umsögn það í Admin Spjald.",
    female: "Kona",
    fill: "Fill",
    filterHoldSuspiciousMessages: "Sía & hold suspicious skilaboð",
    filterBlockedUsers: "Sía lokað á notendur",
    filterBlockedUsers_2: "Sía lokað á notendur...",
    filterOpenSourceLicenses: "Sía opið-source licenses",
    filterPackages: "Sía packages...",
    findAnswersToYourQuestionsAbout: "Find svör til þinn spurningar um sækir myndbönd",
    fineTuneSpeed01x80x: "Fine-tune Hraði (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Focused mid-range dialogue clarity",
    followed: "Followed",
    followedUsers: "Followed Notendur",
    followingNotifications: "Fylgir tilkynningar",
    fontSize: "Letur Stærð",
    forColorBlindness: "Fyrir litur-blindness",
    forConsistentSecurityPrivateVaultShares: "Fyrir consistent öryggi, Einka Vault shares þinn Forrit Lock PIN — þar er nei separate PIN. Virkja Forrit Lock PIN í Reikningur & Öryggi Stillingar áður en opening Vault.",
    frameRateFps: "Frame Rate (FPS)",
    free: "ókeypis",
    full: "Fullt",
    fullShareTimestampQrEmbed: "Fullt Deila, Timestamp QR & Fella inn",
    gender: "Kyn",
    generateDigestNow: "Generate Digest Núna",
    gotIt: "Got það",
    grayscale: "Grayscale",
    greenRedFilter: "Green/Red sía",
    half: "Hálft",
    helpCenterFaq: "Hjálpa Miðja (FAQ)",
    hideGuide: "Fela \"?\"Leiðbeiningar",
    hideFineTune01x80x: "Fela Fine-tune (0.1x–8.0x)",
    hidePlayerControls: "Fela spilari controls",
    high: "Hátt",
    historyAutoDelete: "Saga Sjálfvirkt-Eyða",
    homepageAutoPlay: "Homepage Sjálfvirkt-spila",
    horizontal: "Horizontal",
    ignore: "Ignore",
    imageWatermarkSettings: "Mynd watermark stillingar",
    importOpml: "Flytja inn OPML",
    inReview: "Í Umsögn",
    inAppMini: "Í-Forrit Mini",
    inAppNotificationBanner: "Í-forrit tilkynning borði",
    inAppTopBannerReminders: "Í-forrit efst borði reminders",
    inPlayerShortcutCheatSheet: "Í-Spilari Shortcut Cheat Sheet",
    incognitoActive: "Incognito virkt",
    incognitoBrowsingMode: "Incognito Browsing Mode",
    incorrectAppLockPin: "Incorrect Forrit Lock PIN.",
    incorrectPinOrDoesNotMatch: "Incorrect PIN eða gerir ekki match Forrit Lock.",
    incorrectPin: "Incorrect PIN.",
    informationCenter: "Information Miðja",
    installKurotubeApp: "Install KuroTúba Forrit",
    interactionNotification: "Interaction Tilkynning",
    interactionNotifications: "Interaction Tilkynningar",
    internalAutoPip: "Internal Sjálfvirkt PiP",
    invalidCode: "Invalid code",
    invalidDate: "Invalid dagsetning",
    ipLocationDisplay: "IP Location Display",
    issueDescription: "Issue Lýsing",
    keepEnabled: "Keep Virkt",
    keepLikedVideosPrivate: "Keep líkaði við myndbönd einka",
    keepSavedPlaylistsPrivate: "Keep vistað spilunarlistar einka",
    keepSubscriptionsPrivate: "Keep áskriftir einka",
    keyboardShortcuts: "Keyboard Shortcuts",
    kidsProfileWeeklyReport: "Krakkar Prófíll Weekly Tilkynna",
    kurotubeRealStatsNoDemoData: "KuroTúba • Real Stats (Nei Demo Gögn)",
    kurotubeCertification: "KuroTúba Certification",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTúba Certification confirms authentic höfundar, original rásir, og traust partners.",
    kurotubeLinkDetected: "KuroTúba tengill detected",
    kurotubeLocked: "KuroTúba Locked",
    kurotubeViewer: "KuroTúba Áhorfandi",
    language: "Tungumál",
    large: "Stórt",
    largeSubtitles: "Stórt Textar",
    last7Days: "Síðasta 7 dagar",
    layoutDensity: "Uppsetning Density",
    legalHelpAppInfo: "Löglegt, Hjálpa & Forrit Upplýsingar",
    like: "Líkar við",
    likes: "Líkar við",
    listLoop: "Listi lykkja",
    liveChat: "Búa spjall",
    liveGiftStickerHighlights: "Búa gjöf & sticker highlights",
    liveSensorActive: "Búa Sensor Virkt",
    liveWatchExpBonus: "Búa horfa EXP bonus",
    loadingYourSavedPreferences: "Hleður þinn vistað preferences...",
    lock: "Lock",
    lockNow: "Lock Núna",
    longPressToSpeedUp: "Langt ýta til hraði up",
    loopPlayback: "Lykkja spilun",
    low: "Lágt",
    male: "Karl",
    manageNotificationDeliveryForEachSubscribed: "Manage tilkynning delivery fyrir hver áskrifandi rás.",
    manageSubProfilesAccount: "Manage Sub-Profiles & Reikningur",
    manualBedtimeModeTurnedOff: "Manual Bedtime Mode turned off",
    markerColor: "Marker litur:",
    masterSwitchForReceivingNotifications: "Master skipta fyrir receiving tilkynningar",
    maxAvatarSizeIs5Mb: "Max forsíðamynd stærð er 5 MB.",
    medium: "Miðlungs",
    mentions: "Mentions",
    messageBlocklistKeywords: "Skilaboð Blocklist Leitarorð",
    messageReceptionSettings: "Skilaboð Reception Stillingar",
    min: "min",
    minDay: "min/dagur",
    minutes: "mínútur",
    minutes_2: "Mínútur",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Farsími gögn usage reminder",
    morePlaybackSettings: "Meira spilun stillingar",
    motionAnimations: "Motion & Animations",
    motionActive: "Motion Virkt",
    mutedPlaybackInFeedsOverWi: "Þaggað spilun í feeds yfir Wi-Fi aðeins",
    never: "Aldrei",
    neverMind: "Aldrei Mind",
    newBadges: "Nýtt badges",
    newFollowers: "Nýtt Fylgjendur",
    newPasswordMin8Chars: "Nýtt lykilorð (min 8 chars)",
    newVersionAvailable: "Nýtt version í boði",
    nickname: "Gælunafn",
    nicknameMustBe224Characters: "Gælunafn verður vera 2–24 characters.",
    nicknameSaved: "Gælunafn vistað",
    no: "Nei",
    noAdditionalPlaylistsAvailable: "Nei additional spilunarlistar í boði.",
    noBlockedAccountsYet: "Nei lokað á reikningar ennþá.",
    noKidsProfileConfiguredYetCreate: "Nei Krakkar prófíll configured ennþá. Búa til Krakkar sub-prófíll í Prófíll síða til monitor barn-specific weekly tilkynningar.",
    noLoop: "Nei lykkja",
    noMatchingSettingsFound: "Nei matching stillingar fannst.",
    noNotesOrBookmarksSavedYet: "Nei notes eða bookmarks vistað ennþá.",
    noPlaylistsInsidePrivateVaultYet: "Nei spilunarlistar inside Einka Vault ennþá.",
    noRealActivityYet: "Nei real activity ennþá",
    noValidWebvttSrtTimestampCues: "Nei valid WebVTT/SRT timestamp cues fannst (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Nei myndbönd inside Einka Vault ennþá.",
    nonBinary: "Non-binary",
    normal: "Eðlilegt",
    normalLessDataFasterLoading: "Eðlilegt (Minna gögn, hraðari hleður)",
    notInterested: "Ekki Interested",
    notesMarkdown: "Notes (Markdown)",
    notesBookmarks: "Notes & Bookmarks",
    notifications: "Tilkynningar",
    notifyMeAboutActivityFromThe: "Notify mig um activity frá rásir I'm áskrifandi til",
    notifyMeAboutCommentsAndOther: "Notify mig um athugasemdir og annað activity á minn rás eða myndbönd",
    notifyMeAboutRepliesLikesAnd: "Notify mig um svör, líkar við, og annað activity á minn athugasemdir, og activity á minn færslur á annað rásir",
    notifyMeOfNewProductUpdates: "Notify mig af nýtt product uppfærslur og tilkynningar",
    notifyMeOfPromotionalContentAnd: "Notify mig af promotional efni og offerings, líkar við meðlimir-aðeins perks",
    notifyMeOfSuggestedPostsFor: "Notify mig af suggested færslur fyrir minn rás",
    notifyMeOfVideosIMight: "Notify mig af myndbönd Ég gæti líkar við based á hvað Ég horfa",
    notifyMeWhenIReceiveA: "Notify mig þegar Ég móttaka nýtt badge",
    notifyMeWhenOthersMentionMy: "Notify mig þegar others mention minn rás",
    notifyMeWhenOthersShareRemix: "Notify mig þegar others deila, remix, eða respond til minn efni á þeirra rásir",
    notifyMeWithRecommendedTrendsAnd: "Notify mig með recommended trends og ways til búa til",
    nowPlaying: "Núna spilar",
    off: "Off",
    offerAQuickPromptToOpen: "Tilboð fljótt prompt til opið KuroTúba myndband tenglar detected í þinn clipboard.",
    offlineStorage: "Án nettengingar Geymsla",
    onAndroidThisActionLaunchesOs: "Á Andróið, þetta action launches OS Forrit Tilkynning Stillingar directly. Í web vafri, request leyfi below eða nota site stillingar.",
    onVaultItemsAreHiddenFrom: "Á: Vault items eru falið frá Heim, Leita, Saga, Spilunarlistar, Texti Index & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Einu sinni virkt, þinn athugasemdir og svör í athugasemd kafli mun display þinn IP location",
    oneClickAntiHarassment: "Einn-smella Anti-Áreitni",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Aðeins sækja yfir Wi-Fi og unrestricted farsími gögn",
    opacity: "Opacity",
    open: "Opna",
    openCreatorStudio: "Opið Höfundur Studio",
    openKeyboardShortcuts: "Opið Keyboard Shortcuts",
    openKidsWeeklyReportWellbeing: "Opið Krakkar Weekly Tilkynna & Wellbeing",
    openPrivateVault: "Opið Einka Vault",
    openStudyModeBilingualAudioSubs: "Opið Læra Mode (Bilingual Hljóð/Subs)",
    openSourceLicenses: "Opið-Source Licenses",
    opensAMiniWindowWhenNavigating: "Opens mini window þegar navigating til annað í-forrit síður til halda áfram myndband spilun",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt út af opinbert leaderboards",
    originalBalancedAudioOutput: "Original balanced hljóð output",
    other: "Annað",
    otherNotifications: "Annað Tilkynningar",
    otherSettings: "Annað Stillingar",
    otherSubscriptionScheduledReminders: "Annað áskrift/scheduled reminders",
    othersReusingMyContent: "Others reusing minn efni",
    parentalControlsKidsMode: "Parental Controls & Krakkar Mode",
    parentalPinProtectionIsEnabledEnter: "Parental PIN vernd er virkt. Slá inn þinn PIN til reduce eða slökkva tími limits.",
    parentalPinRequirementDisabled: "Parental PIN requirement óvirkt.",
    passkeyAdded: "Passkey bætt við",
    passkeyUnavailable: "Passkey ekki í boði.",
    passkeyVerificationCancelled: "Passkey verification cancelled.",
    passkeys: "Passkeys",
    passwordChanged: "Lykilorð breytt",
    pauseLocalWatchSearchHistoryWhile: "Gera hlé heimabyggð horfa & leita saga á meðan browsing",
    performanceEngineDataExportImport: "Performance Engine & Gögn Flytja út/Flytja inn",
    pictureInPicture: "Picture-í-picture",
    pictureInPicture_2: "Picture-í-Picture",
    pinProtectionKidsWeeklySummaryAnd: "PIN vernd, Krakkar weekly samantekt, og bedtime enforcement",
    pinToDisable: "PIN til slökkva",
    pinchToRotateOrZoom: "Pinch til rotate eða zoom",
    pipPlayback: "PiP Spilun",
    pipSubtitlesAudio: "PiP, textar, hljóð",
    playPauseVideo: "Spila / Gera hlé myndband",
    playbackFeedback: "Spilun Endurgjöf",
    playbackSettings: "Spilun Stillingar",
    playbackSpeed: "Spilun Hraði",
    playerDanmaku: "Spilari & Danmaku",
    playerRemappableKeyboardShortcuts: "Spilari & Remappable Keyboard Shortcuts",
    playlistAddedToPrivateVault: "Spilunarlisti bætt við til Einka Vault.",
    playlistRemovedFromVault: "Spilunarlisti fjarlægt frá Vault.",
    playlists: "Spilunarlistar",
    pleaseEnterADetailedMessageMin: "Vinsamlegast slá inn detailed skilaboð (min 8 characters).",
    pleaseEnterASubjectMin3: "Vinsamlegast slá inn subject (min 3 characters).",
    pleaseModifyNotificationSettingsForKurotube: "Vinsamlegast modify tilkynning stillingar fyrir KuroTúba í þinn tæki's Stillingar - Tilkynningar",
    pleaseSelectAJpegPngOr: "Vinsamlegast velja JPEG, PNG, eða WebP mynd.",
    postSuggestions: "Færsla tillögur",
    postsWillBeTranslatedIntoYour: "Færslur mun vera translated into þinn valið tungumál þegar mögulegt.",
    preCacheAppUpdatesAndOffline: "Pre-skyndiminni forrit uppfærslur og án nettengingar starfsmaður bundles aðeins á unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Predictive Straumur Prefetch",
    preferAudioDescriptionTrack: "Kýs Hljóð Lýsing Track",
    preferSdhCaptionsDeafHardOf: "Kýs SDH Textar (Deaf/Erfitt-af-Hearing)",
    pressAnytimeInTheVideoPlayer: "Ýta \"?\"anytime í myndband spilari til opið allt shortcuts. Smella einhver röð below og ýta nýtt key til remap (conflicts automatically swap).",
    pressKey: "Ýta key...",
    privacyVault: "Persónuvernd & Vault",
    privacyPolicy: "Persónuvernd Stefna",
    privateMessageNotifications: "Einka skilaboð tilkynningar",
    privateVault: "Einka Vault",
    privateVaultIsTiedToYour: "Einka Vault er tied til þinn reikningur og varið af þinn Forrit Lock PIN.",
    privateVaultLocked: "Einka Vault locked.",
    productUpdates: "Product uppfærslur",
    profileAvatar: "Prófíll forsíðamynd",
    profileLinkCopied: "Prófíll tengill afritað",
    profilePhoto: "Prófíll Mynd",
    profileQrCode: "Prófíll QR Code",
    promotionalContentAndOfferings: "Promotional efni og offerings",
    promotions: "Promotions",
    promptRemotePlaybackDevice: "Prompt Remote Spilun Tæki",
    protanopiaRedWeak: "Protanopia (Red-Veikur)",
    protectAndHideYourSelectedVideos: "Protect og fela þinn valið myndbönd og spilunarlistar",
    qrCodeProfile: "QR Code Prófíll",
    queueFlaggedOrSpammyLiveChat: "Queue flagged eða spammy búa spjall skilaboð fyrir host approval áður en þeir appear á streymi",
    quickHideFromAllFeeds: "Fljótt-Fela frá Allt Feeds",
    quietHoursOn: "Hljótt Klukkustundir: Á",
    reactionManagement: "Reaction Management",
    ready: "Tilbúið",
    realTimeActivityPulse1sInterval: "Real-Tími Activity Pulse (1s Interval)",
    realTimeDeviceScreenSensors: "Real-Tími Tæki & Skjár Sensors",
    receiveNotifications: "Móttaka Tilkynningar",
    receiveNotificationsForNewFollowers: "Móttaka tilkynningar fyrir nýtt fylgjendur?",
    recommendPotentiallyInterestingContent: "Recommend potentially áhugavert efni",
    recommendationsForYou: "Recommendations fyrir þú",
    recommendedDownloads: "Recommended niðurhal",
    recommendedVideos: "Recommended myndbönd",
    recommendedWaysToCreate: "Recommended ways til búa til",
    redGreenFilter: "Red/Green sía",
    reduceDownloadQuality: "Reduce sækja gæði",
    reduceSmartDownloadsQuality: "Reduce Klár niðurhal gæði",
    reduceVideoQuality: "Reduce myndband gæði",
    refresh: "Endurhlaða",
    regenerateRecoveryCodes: "Regenerate Recovery Codes",
    remappablePlayerShortcuts: "Remappable Spilari Shortcuts",
    rememberDanmuToggleStatus: "Man danmu rofi staða",
    rememberPrefsForChannel: "Man Prefs fyrir Rás",
    remindMeToTakeABreak: "Remind mig til taka break",
    remindMeWhenItSTime: "Remind mig þegar it's tími til sofa",
    reminders: "Reminders",
    remindersBedtimeMode: "Reminders & Bedtime Mode",
    remove: "Fjarlægja",
    replies: "Svör & @",
    report: "Tilkynna",
    reportCommunityAudioTrack: "Tilkynna samfélag hljóð track",
    reportCommunitySubtitleTrack: "Tilkynna samfélag texti track",
    reportThisCommunitySubtitle: "Tilkynna þetta samfélag texti",
    reportThisCommunityTrack: "Tilkynna þetta samfélag track",
    requestBrowserNotificationPermission: "Request Vafri Tilkynning Leyfi",
    requireAppPinForTimeContent: "Require Forrit PIN fyrir tími/efni overrides",
    reset: "Endurstilla",
    resolution: "Upplausn",
    restoreDefaultKeywords: "Endurheimta Sjálfgefið Leitarorð",
    revoke: "Revoke",
    revokeOthers: "Revoke Others",
    rightBottomOfImage: "Hægri neðst af mynd",
    role: "Role",
    sample: "Sample",
    save: "Vista",
    saveQr: "Vista QR",
    saved: "Vistað",
    saving: "Vistar...",
    schedule: "Schedule",
    scheduledDigest: "Scheduled digest",
    screen: "Skjár",
    screenshotAttached: "Screenshot attached",
    screenshotMustBe5MbOr: "Screenshot verður vera 5 MB eða minna.",
    screenshotQuickSharing: "Screenshot Fljótt Sharing",
    scrollSpeed: "Scroll Hraði",
    sdCard: "SD Spjald",
    sdCardStorageUsed: "SD spjald geymsla used",
    sdhTracksShouldIncludeSoundEffect: "SDH tracks ætti include hljóð effect merki [líkar við þetta] eða hátalari names (Nafn:).",
    searchContentUpdateReminder: "Leita efni uppfærsla reminder",
    searchSettings: "Leita stillingar",
    searchSettings_2: "Leita stillingar...",
    seconds: "sekúndur",
    secret: "Leynilegt",
    securityAlertsWarnYouAboutUnrecognized: "Öryggi alerts warn þú um unrecognized logins, lykilorð changes, og 2FA changes even þegar Gera Ekki Disturb er virkt. Eru þú auðvitað?",
    securityCenter: "Öryggi Miðja",
    seeOriginal: "Sjá Original",
    seekDuration: "Seek duration",
    selectFilter: "Velja sía",
    selectQualityForEveryVideo: "Velja gæði fyrir hver myndband",
    selfServiceTools: "Self-Service Tools",
    sendDanmu: "Senda danmu",
    sending: "Sending...",
    sensorsWatch: "Sensors & Horfa",
    sent: "Sent",
    series: "Þáttaröð",
    seriesUpdateReminders: "Þáttaröð uppfærsla reminders",
    serviceNotifications: "Service tilkynningar",
    session: "Session",
    set: "Set",
    setAppLockPinInSettings: "Set Forrit Lock PIN í Stillingar",
    setHowLongYouCanScroll: "Set hvernig langt þú getur scroll Stuttmyndbönd myndband straumur hver dagur",
    setPin: "Set PIN",
    setUpTotp2fa: "Set Up TOTP 2FA",
    settings: "Stillingar",
    settingsCategories: "Stillingar flokkar",
    settingsCategoryNotFound: "Stillingar Flokkur Ekki Fannst",
    sfxMasterVolume: "SFX Master Hljóðstyrkur",
    share: "Deila",
    shortBookmarkDescriptionOptional: "Stutt bookmark lýsing (valfrjálst)...",
    shortSummaryOfYourFeedback: "Stutt samantekt af þinn endurgjöf",
    shortTermProtection: "Stutt-term Vernd",
    shortsFeedLimit: "Stuttmyndbönd straumur limit",
    showAQuickShareBarAfter: "Sýna fljótt deila bar eftir capturing í-spilari myndband frame.",
    showHighlightedChatNoticesWhenViewers: "Sýna highlighted spjall notices þegar áhorfendur reach KuroMynt gjöf eða animated sticker milestones.",
    showSignLanguagePipOverlayWhen: "Sýna Sign Tungumál PIP Overlay þegar í boði",
    signIn: "Skrá inn",
    signInRequired: "Sign Í Nauðsynlegt",
    signInToAccount: "Sign Í til Reikningur",
    signInToCustomizePerChannel: "Sign í til customize per-rás tilkynning alerts.",
    signInToImportSubscriptionsOr: "Sign í til flytja inn áskriftir eða spilunarlistar.",
    signInToManage2faPasskeys: "Sign í til manage 2FA, passkeys, og virkt tæki sessions.",
    signInToManageLinkedIdentities: "Sign í til manage linked identities og sub-profiles.",
    signInToOpenPrivateVault: "Sign í til opið Einka Vault.",
    signLanguage: "Sign Tungumál",
    signOut: "Skrá út",
    signOutAccount: "Sign út reikningur",
    signedInKurotubeAccountInGood: "Signed-í KuroTúba reikningur í góður standing",
    singleEpisode: "Single Þáttur",
    singleColumnVideoAutoplay: "Single-dálkur Myndband Sjálfvirk spilun",
    singleTapDanmuToLikeOr: "Single-smella danmu til líkar við eða tilkynna",
    sleepReminder: "Sofa Reminder",
    sleepTimer: "Sofa Timer",
    sleepTimerEndedPlaybackPaused: "Sofa timer ended — spilun í hléi.",
    slow: "Hægt",
    small: "Lítið",
    smartDigestQuietHoursWebPush: "Klár Digest, Hljótt Klukkustundir & Web Push",
    snooze10m: "Snooze 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Nokkur features maí ekki display á skjár due til öðruvísi myndband properties",
    source: "Source",
    speed: "Hraði",
    spoilerGuard: "Spoiler Guard",
    startPlaybackWhenEnteringVideoDetails: "Byrja spilun þegar entering myndband nánar",
    startTime: "Byrja Tími",
    startTimeHhMm: "Byrja Tími (HH:MM)",
    stretch: "Stretch",
    subject: "Subject",
    submit: "Submit",
    submitEncounteredPlaybackIssuesWeLl: "Submit encountered spilun issues, we'll fix þau ASAP meow~",
    subscriptionReservationNotifications: "Áskrift/reservation tilkynningar",
    subscriptions: "Áskriftir",
    subscriptionsExportedAsOpml: "Áskriftir exported sem OPML",
    subtitleAiDubbing: "Texti & AI Dubbing",
    subtitleFeedbackMode: "Texti Endurgjöf Mode",
    subtitleRepositioning: "Texti repositioning",
    subtitleSettings: "Texti Stillingar",
    subtitles: "Textar",
    subtitlesSdhAccessibilityTracks: "Textar, SDH & Accessibility Tracks",
    suggestVideosIMightLikeTo: "Suggest myndbönd Ég gæti líkar við til horfa á TV.",
    supporterRanksLevelBadges: "Supporter ranks & level badges",
    surfaceColor: "Surface Litur",
    switchBetweenHalfFullScreenPlayer: "Skipta between hálft/fullt skjár spilari via gyroscope",
    switchProfileVerifyIdentityOrManage: "Skipta prófíll, verify identity, eða manage reikningur staða",
    takoMascotAnimations: "Tako Maskot Animations",
    tapDanmuToLikeCopyEtc: "Smella danmu til líkar við, afrita, etc.",
    tapHereToManageNotificationSettings: "Smella hér til manage tilkynning stillingar fyrir hver áskrifandi rás",
    tappingHomeButtonWhileWatchingContinues: "Tapping Heim hnappur á meðan watching continues spilun í miniature spilari á efst af annað apps",
    termsOfService: "Skilmálar af Service",
    textSizeScaling: "Text Stærð Scaling",
    thatNicknameIsAlreadyTaken: "Það gælunafn er þegar taken.",
    themeStudioAa451: "Þema Studio (AA 4.5:1 Contrast Guard)",
    timer: "Timer",
    today: "Í dag",
    todaySScreenWatchTime24: "Today's Skjár & Horfa Tími (24 Klukkustundir)",
    toggleCaptions: "Rofi Textar",
    toggleDanmaku: "Rofi Danmaku",
    toggleDanmu: "Rofi Danmu",
    toggleFullscreen: "Rofi Fullur skjár",
    toggleMute: "Rofi Þagga",
    toggleTheaterMode: "Rofi Theater Mode",
    top: "Efst",
    topSafeZones: "Efst öruggt svæði",
    topZones: "Efst Svæði",
    totalWatchTimeReal: "Samtals Horfa Tími (REAL)",
    totpCodeToDisable: "TOTP code til slökkva",
    totpDisabled: "TOTP óvirkt.",
    totpEnabled: "TOTP virkt!",
    touchTargetSize: "Touch Target Stærð",
    translationSubtitles: "Þýðing & Textar",
    triggersKuroMascotBreakSuggestionsDuring: "Triggers Kuro maskot break tillögur meðan á continuous watching",
    tritanopiaBlueWeak: "Tritanopia (Blue-Veikur)",
    turnOff: "Turn Off",
    turnOffAccountSecurityNotification: "Turn off Reikningur Öryggi Tilkynning?",
    turnOffBedtimeModeNow: "Turn Off Bedtime Mode Núna",
    twoFingerDoubleTapToToggle: "Tveir-finger double-smella til rofi danmu",
    uiSoundEffectsKawaiiSfx: "UI Hljóð Effects (Kawaii SFX)",
    uidCopied: "UID afritað",
    ultraHd: "Ultra HD",
    unblock: "Afloka",
    unblockAll: "Afloka Allt",
    unfollowedUserMessageAlerts: "Unfollowed Notandi Skilaboð Alerts",
    unlockWithPasskey: "Unlock með Passkey",
    unset: "Unset",
    untitledPlaylist: "Untitled Spilunarlisti",
    updatePassword: "Uppfærsla Lykilorð",
    updateReadyReloadToApply: "Uppfærsla tilbúið — endurhlaða til apply!",
    updateRemindersForFollowedCreators: "Uppfærsla reminders fyrir followed höfundar",
    updates: "Uppfærslur",
    uploadAJpegPngOrWebp: "Hlaða upp JPEG, PNG, eða WebP mynd (max 5 MB). Þú getur crop það áður en vistar.",
    uploadOverWiFiOnly: "Hlaða upp yfir Wi-Fi aðeins",
    uploadServiceNotification: "Hlaða upp Service Tilkynning",
    useJpegPngOrWebpScreenshot: "Nota JPEG, PNG, eða WebP screenshot.",
    useSdCard: "Nota SD spjald",
    used: "used",
    usedForAgeRestrictedContentVerification: "Used fyrir age-takmarkað efni verification.",
    valueAddedServiceNotifications: "Value-bætt við service tilkynningar",
    vaultQuickHideEnabled: "Vault Fljótt-Fela virkt",
    vaultWillAutomaticallyRelockWhenYou: "Vault mun automatically relock þegar þú fara þetta síða eða skipta apps.",
    verificationUnderReview: "Verification Undir Umsögn",
    verified: "Staðfest",
    verifiedCreatorAccount: "Staðfest Höfundur Reikningur",
    verify: "Verify",
    verifyParentalAppLockPin: "Verify Parental / Forrit Lock PIN",
    verifying: "Verifying...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "Myndband bætt við til Einka Vault.",
    videoNotes: "Myndband Notes",
    videoQualityOnMobileNetworks: "Myndband gæði á farsími networks",
    videoQualityOnWiFi: "Myndband gæði á Wi-Fi",
    videoRemovedFromVault: "Myndband fjarlægt frá Vault.",
    videoShareCode: "Myndband Deila Code",
    videoSourceDisplaySupportCheck: "Myndband Source & Display Stuðningur Check",
    videos: "myndbönd",
    videos_2: "Myndbönd",
    volumeNormalization: "Hljóðstyrkur Normalization",
    warmLowFrequencyPunch: "Hlýtt lágt-frequency punch",
    watch: "Horfa",
    watchLater: "Horfa á síðar",
    watchOnTv: "Horfa á TV",
    watchOnTvAlerts: "Horfa á TV Alerts",
    watchTimeStatistics: "Horfa tími statistics",
    watched: "Watched",
    watchedThisWeek: "Watched þetta vika",
    watchedToday: "Watched í dag",
    watermarkLivePreview: "Watermark Búa Preview",
    week: "Vika",
    weeklyTotal: "Weekly samtals",
    whenAutoplayIsEnabledASuggested: "Þegar sjálfvirk spilun er virkt, suggested myndband mun automatically spila næsta.",
    whenEnabledNoPushNotificationsWill: "Þegar virkt, nei push tilkynningar mun vera móttekið meðan á Gera Ekki Disturb klukkustundir",
    whenEnabledSuspectedHarassmentAndInappropriate: "Þegar virkt, suspected áreitni og óviðeigandi conversations mun vera automatically lokað á",
    whenEnabledWatermarksWillBeAdded: "Þegar virkt, watermarks mun vera bætt við til myndir posted í dynamics og athugasemdir",
    whenEnabledYouWillReceivePush: "Þegar virkt, þú mun móttaka push tilkynningar á meðan using forrit",
    whetherToReceiveNotificationsForLikes: "Whether til móttaka tilkynningar fyrir líkar við og similar actions",
    whoCanPostComments: "Hver getur færsla athugasemdir",
    whoCanPostDanmu: "Hver getur færsla danmu",
    whoCanSendPrivateMessages: "Hver getur senda einka skilaboð",
    wiFiOnly: "Wi-Fi Aðeins",
    writeAShortBioOrAnime: "Skrifa stutt lýsing eða anime quote...",
    yes: "Já",
    youAppearOfflineChangesAreSaved: "Þú appear án nettengingar. Changes eru vistað locally og queued fyrir samstilla þegar þú reconnect.",
    youAreOnTheLatestVersion: "Þú eru á nýjasta version (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Þú hafa ekki áskrifandi til einhver rásir ennþá.",
    youWillReceiveNotificationsForComments: "Þú mun móttaka tilkynningar fyrir athugasemdir, danmu (bullet athugasemd), etc. frá þessi fólk",
    yourChannel: "Þinn rás",
    yourScheduledDailyDigestIsReady: "Þinn scheduled daily digest er tilbúið í Tilkynningar.",
    zoom: "Zoom",
    zoomToFillScreen: "Zoom til fill skjár",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Action staðfest!",
    audioEchoWarning: "Hljóð Echo Viðvörun",
    closeContributionModal: "Loka contribution modal",
    closeFeedDialog: "Loka straumur dialog",
    closeModal: "Loka modal",
    closeOpmlImportModal: "Loka OPML flytja inn modal",
    closeShareDialog: "Loka deila dialog",
    confirmKurotubeAction: "Staðfesta KuroTúba Action",
    deleteDocument: "Eyða skjal",
    deleteEmail: "Eyða tölvupóstur",
    deleteVocabulary: "Eyða vocabulary",
    deviceStorageQuotaIsFullDelete: "Tæki geymsla quota er fullt. Eyða heimabyggð myndbönd eða gamalt niðurhal og reyna aftur.",
    dialog: "Dialog",
    documentDeleted: "Skjal eytt",
    emailDeleted: "Tölvupóstur eytt",
    externalLinkWarning: "External Tengill Viðvörun",
    failedToRemoveVideo: "Mistókst til fjarlægja myndband.",
    highlightVoteRemoved: "Highlight atkvæði fjarlægt.",
    noteDeleted: "Athugasemd eytt",
    openDemoModal: "Opið Demo Modal",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Drawer & Toast Kerfi:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey registration var cancelled eða mistókst.",
    removeFromPlaylist: "Fjarlægja frá spilunarlisti",
    removedFromSaved: "Fjarlægt frá vistað",
    signInToCancelATime: "Sign í til hætta við tími capsule.",
    signInToDeleteClips: "Sign í til eyða brot.",
    signInToDeleteComments: "Sign í til eyða athugasemdir.",
    signInToRemoveYourVote: "Sign í til fjarlægja þinn atkvæði.",
    takoAlwaysMakesSureDialogsLook: "Tako alltaf makes auðvitað dialogs líta clean á farsími og spjaldtölva tæki!",
    takoNoticedAnUnexpectedIssueLoading: "Tako noticed unexpected issue hleður þetta skoða. Nota actions below til recover.",
    thisIsAKurotubeModalDialog: "Þetta er KuroTúba modal dialog með slétt 60FPS vor hreyfimynd, scroll locking, og consistent hnappur uppsetning.",
    videoRemovedFromPlaylist: "Myndband fjarlægt frá spilunarlisti.",
    vocabularyDeleted: "Vocabulary eytt.",
    warningQualityLoweredDueToNetwork: "Viðvörun: Gæði lowered due til net!",
    youDoNotHavePermissionTo: "Þú gera ekki hafa leyfi til hætta við þetta tími capsule.",
    youDoNotHavePermissionTo_2: "Þú gera ekki hafa leyfi til eyða þetta athugasemd.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "Allt tilkynningar hreinsað",
    allNotificationsMarkedAsRead: "Allt tilkynningar marked sem lesa",
    allWatchActivityAndCreatorUpdates: "Allt horfa activity og höfundur uppfærslur mun appear hér.",
    browserNotificationPermissionIsDeniedEnable: "Vafri tilkynning leyfi er hafnað. Virkja það í þinn vafri site stillingar.",
    building: "Building...",
    bundleIntoDigest: "Bundle into Digest",
    clearAll: "Skýrt Allt",
    clearNotifications: "Skýrt tilkynningar",
    clearSearch: "Skýrt Leita",
    digestIsCurrentlyPausedOrSnoozed: "Digest er currently í hléi eða snoozed.",
    digestSnoozedFor2Hours: "Digest snoozed fyrir 2 klukkustundir.",
    hideThisNotification: "Fela þetta tilkynning",
    items: "items",
    justNow: "Rétt í þessu",
    loadingMoreNotifications: "Hleður meira tilkynningar...",
    localNotificationPermissionIsAvailableBut: "Heimabyggð tilkynning leyfi er í boði, en VAPID / FCM bakgrunnur push er ekki configured í þetta heimabyggð runtime — remote bakgrunnur push þegar lokað requires server deployment.",
    markAllAsRead: "Mark allt sem lesa",
    markAsUnread: "Mark sem unread",
    moveToDigest: "Hreyfa til Digest",
    muteChannel: "Þagga Rás",
    newText: "nýtt",
    newEpisodes: "nýtt þættir",
    newNotificationReceived: "Nýtt tilkynning móttekið!",
    newVideos: "nýtt myndbönd",
    noMatchingResults: "Nei matching niðurstöður",
    noUnreadNotifications: "Nei unread tilkynningar",
    notificationHidden: "Tilkynning falið",
    notificationOptions: "Tilkynning Options",
    notificationRemoved: "Tilkynning fjarlægt",
    notificationSettings: "Tilkynning stillingar",
    notificationsCleared: "Tilkynningar hreinsað",
    openFull: "Opið Fullt →",
    optionsMenu: "Options Valmynd",
    priority: "Priority",
    priority_2: "Priority:",
    quietHoursActive: "Hljótt Klukkustundir Virkt",
    quietHoursFormatMustBeHh: "Hljótt klukkustundir format verður vera HH:mm (00:00 - 23:59).",
    readAll: "Lesa Allt",
    removeChannelPriority: "Fjarlægja Rás Priority",
    removePriority: "Fjarlægja Priority",
    searchNotifications: "Leita Tilkynningar",
    searchNotifications_2: "Leita tilkynningar...",
    signInToSaveChannelRules: "Sign í til vista rás reglur.",
    signInToYourAccountTo: "Sign í til þinn reikningur til vista tilkynning preferences.",
    simulateIncomingNotification: "Simulate incoming tilkynning",
    smartDigest: "Klár Digest",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Smella til fella saman",
    thisBrowserAndroidWebviewDoesNot: "Þetta vafri / Andróið WebView gerir ekki stuðningur Web Tilkynning API. Alerts mun ennþá vera delivered til þinn í-forrit tilkynningar.",
    unread: "Unread",
    viewAllNotifications: "Skoða Allt Tilkynningar",
    watchNow: "Horfa Núna",
    webPushIsReadyToReceive: "Web Push er tilbúið til móttaka tilkynningar þegar permitted.",
  },
  states: {
    aBExperimentNotFound: "/B experiment ekki fannst.",
    aBVariantNotFound: "/B variant ekki fannst.",
    clipNotFoundOrHiddenBy: "Brot ekki fannst eða falið af moderation.",
    commentOrPhotoCannotBeEmpty: "Athugasemd eða mynd cannot vera tómt.",
    componentFailedToLoad: "Component mistókst til load",
    danmakuTextCannotBeEmpty: "Danmaku text cannot vera tómt.",
    deviceIsStillOfflineCheckWi: "Tæki er ennþá án nettengingar. Check Wi-Fi eða airplane mode.",
    duetRecordingFileIsEmptyOr: "Duet upptaka skrá er tómt eða hefur ekki verið tekið upp ennþá.",
    emptyFile0BytesPleaseChoose: "Tómt skrá (0 bytes). Vinsamlegast velja valid myndband skrá.",
    failedToChangeRole: "Mistókst til breyta role",
    failedToCopyJson: "Mistókst til afrita JSON",
    failedToDownloadFeed: "Mistókst til sækja straumur.",
    failedToExportData: "Mistókst til flytja út gögn:",
    failedToJoinVoiceChat: "Mistókst til ganga í rödd spjall.",
    failedToLoadBundledDemoVideo: "Mistókst til load bundled demo myndband asset",
    failedToLoadImageForCompression: "Mistókst til load mynd fyrir compression",
    failedToLoadVideoSegment: "Mistókst til load myndband segment!",
    failedToLoadXmlFeed: "Mistókst til load XML straumur.",
    failedToOpenMicrophone: "Mistókst til opið hljóðnemi.",
    failedToPublishReactionDuet: "Mistókst til publish Reaction Duet.",
    failedToReadOpmlFile: "Mistókst til lesa OPML skrá.",
    failedToRecordCardReview: "Mistókst til taka upp spjald umsögn.",
    failedToRunOpmlImport: "Mistókst til hlaupa OPML flytja inn.",
    failedToSubmitContribution: "Mistókst til submit contribution.",
    failedToSubmitHighlightVote: "Mistókst til submit highlight atkvæði.",
    failedToSubmitReportPleaseSign: "Mistókst til submit tilkynna. Vinsamlegast sign í fyrsta.",
    failedToSubmitSuggestion: "Mistókst til submit tillaga.",
    failedToUpdatePlaylist: "Mistókst til uppfærsla spilunarlisti",
    failedToVote: "Mistókst til atkvæði.",
    inboxEmpty: "Innhólf Tómt",
    inputWithError: "Input með Villa",
    interactiveEventNotFoundForThis: "Interactive viðburður ekki fannst fyrir þetta myndband.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTúba er engineered með 60FPS performance, Villa Boundary isolation, multi-tungumál stuðningur, og responsive layouts across phones, tablets, desktops, og ultrawide screens.",
    loadingOembed: "Hleður oEmbed...",
    loadingPlaylists: "Hleður spilunarlistar...",
    loadingTopicPosts: "Hleður topic færslur...",
    loadingXmlFeed: "Hleður XML straumur...",
    loadingYourStudyDeck: "Hleður þinn læra deck...",
    loading: "Hleður...",
    noCommunityMarkerSuggestionsForThis: "Nei samfélag marker tillögur fyrir þetta myndband ennþá.",
    noMomentClipsForThisEpisode: "Nei moment brot fyrir þetta þáttur ennþá",
    noNotesOrBookmarksYet: "Nei notes eða bookmarks ennþá",
    noPasskeysRegisteredOnThisAccount: "Nei Passkeys registered á þetta reikningur ennþá.",
    noPublicItemsAvailableForThis: "Nei opinbert items í boði fyrir þetta straumur ennþá.",
    noSavedPlaylistsYetCreateYour: "Nei vistað spilunarlistar ennþá. Búa til þinn fyrsta spilunarlisti below.",
    noSavedVocabularyYet: "Nei Vistað Vocabulary Ennþá",
    noVideosFromFollowedChannelsYet: "Nei Myndbönd frá Followed Rásir Ennþá",
    noVideosInDatabaseYet: "Nei Myndbönd í Database Ennþá",
    noteContentOrBookmarkLabelCannot: "Athugasemd efni eða bookmark merki cannot vera tómt.",
    offlineModeNoInternetConnectionShowing: "Án nettengingar Mode — Nei internet tenging. Showing vistað heimabyggð gögn.",
    originalSourceVideoNotFound: "Original source myndband ekki fannst.",
    playlistNameCannotBeEmpty: "Spilunarlisti nafn cannot vera tómt.",
    playlistNotFound: "Spilunarlisti ekki fannst.",
    schemaValidationFailed: "Schema validation mistókst",
    sourceVideoNotFound: "Source myndband ekki fannst.",
    studyCardNotFound: "Læra spjald ekki fannst.",
    suggestionNotFound: "Tillaga ekki fannst.",
    thisPlaylistHasNoVideosYet: "Þetta spilunarlisti hefur nei myndbönd ennþá.",
    timeCapsuleCommentCannotBeEmpty: "Tími capsule athugasemd cannot vera tómt.",
    timeCapsuleNotFound: "Tími capsule ekki fannst.",
    uploadingContribution: "Hleður upp contribution...",
    useVideoOptionsToDownloadOffline: "Nota myndband options til sækja án nettengingar.",
    userSessionNotFound: "Notandi session ekki fannst.",
    vocabularyEntryNotFound: "Vocabulary entry ekki fannst.",
    wordOrPhraseCannotBeEmpty: "Word eða phrase cannot vera tómt.",
  },
  player: {
    follow: "+ Fylgja",
    msg_1DayAgo: "1 dagur síðan",
    about: "Um",
    active: "virkt",
    adaptsToVideoSourceResolutionScreen: "Adapts til myndband source upplausn & skjár",
    advanceLyrics025Seconds: "Advance lyrics 0.25 sekúndur",
    audioDubbingTrack: "Hljóð Dubbing Track",
    audioModeActive: "Hljóð Mode Virkt",
    audioTrackChanged: "Hljóð track breytt.",
    authenticationRequired: "Authentication nauðsynlegt.",
    backToHome: "Til baka heim",
    backToMenu: "Til baka til valmynd",
    backgroundPlay: "Bakgrunnur spila",
    backgroundPlayDisabled: "Bakgrunnur spila óvirkt",
    backgroundPlayEnabled: "Bakgrunnur spila virkt",
    beTheFirstToComment: "Vera fyrsta til athugasemd!",
    beTheFirstToSuggest: "Vera fyrsta til suggest",
    bedtimeModeActiveAutoplayPaused: "Bedtime mode virkt — sjálfvirk spilun í hléi.",
    best560SecondHighlightMomentsStraight: "Best 5–60 sekúnda highlight moments straight frá native spilari",
    bookmarkSaved: "Bookmark vistað!",
    brightness: "Brightness",
    browserWirelessDisplayPickerAvailable: "Vafri wireless display picker í boði.",
    bufferingVideo: "Buffering myndband",
    by: "af",
    canvasStreamIsNotSupportedOn: "Canvas streymi er ekki supported á þetta tæki.",
    captionFileIsInvalidAndCould: "Texti skrá er invalid og gæti ekki vera fully parsed.",
    cardTitleEGCharacterName: "Spjald titill (e.g. Character nafn, OST titill...)",
    castTargetPromptCompleted: "Cast target prompt klárað.",
    cellularNetworkDetectedChoosePlaybackQuality: "Cellular net detected — velja spilun gæði.",
    character: "Character",
    checkingAudioDubbingTracks: "Checking hljóð dubbing tracks...",
    clearScreen: "Skýrt Skjár",
    clearSearch: "Skýrt leita",
    clearXRaySearch: "Skýrt X-Ray leita",
    clipContainsSpoilers: "Brot Contains Spoilers",
    clipDeleted: "Brot eytt.",
    clipLinkCopiedToClipboard: "Brot tengill afritað til clipboard!",
    clip: "Brot:",
    clippedBy: "Clipped af",
    closeCard: "Loka spjald",
    closeComments: "Loka athugasemdir",
    closeDescription: "Loka lýsing",
    closeDetails: "Loka nánar",
    closeEndScreen: "Loka Enda Skjár",
    closeFeedback: "Loka endurgjöf",
    closeLyricsPanel: "Loka lyrics spjald",
    closeMenu: "Loka valmynd",
    closeMiniplayer: "Loka miniplayer",
    closeSignLanguageWindow: "Loka sign tungumál window",
    closeXRay: "Loka X-Ray",
    commentDeleted: "Athugasemd eytt",
    commentPosted: "Athugasemd posted!",
    commentReported: "Athugasemd tilkynnt",
    communityClips: "Samfélag Brot",
    communityTrackContributors: "Samfélag Track Contributors",
    containsSpoiler: "Contains Spoiler",
    containsSpoilers: "Contains Spoilers",
    contributionsHub: "Contributions Hub →",
    copyFailed: "Afrita mistókst",
    createShortNow: "Búa til Stutt Núna",
    creatorAuthenticationRequired: "Höfundur authentication nauðsynlegt.",
    creatorsCanUploadLrcEnhancedLrc: "Höfundar getur hlaða upp.LRC, Enhanced LRC (<mm:ss.xx>), eða.VTT skrár via Studio Track Stjórnandi.",
    dailyShortsLimitReached: "Daily Stuttmyndbönd Limit Reached",
    danmakuIsDisabledByTheCreator: "Danmaku er óvirkt af höfundur.",
    danmuColor: "Danmu Litur:",
    danmuCopied: "Danmu afritað",
    danmuDisabled: "Danmu Óvirkt",
    danmuLiked: "Danmu líkaði við",
    danmuPosted: "Danmu posted!",
    danmuReported: "Danmu tilkynnt",
    danmuSent: "Danmu sent!",
    danmuUnliked: "Danmu unliked",
    defaultView: "Sjálfgefið Skoða",
    delayLyrics025Seconds: "Delay lyrics 0.25 sekúndur",
    describeTypoTranslationFixOrTiming: "Describe typo, þýðing fix, eða timing offset...",
    describeYourFeedbackOrIssue: "Describe þinn endurgjöf eða issue...",
    dislike: "Líkar ekki við",
    dismissReminder: "Dismiss reminder",
    donTRecommendThisChannel: "Don't recommend þetta rás",
    downloadBlockedWiFiOnlyDownload: "Sækja lokað á: Wi-Fi-aðeins sækja stefna er virkt á cellular.",
    editedApprovedByOwner: "Breytt & samþykkt af owner.",
    embedUnavailable: "Fella inn Ekki í boði",
    embeddingIsNotAllowedForThis: "Embedding er ekki leyft fyrir þetta myndband.",
    endS: "Enda (s)",
    endSeconds: "Enda (sekúndur)",
    endScreenRecommendations: "Enda Skjár Recommendations",
    endTimeMustBeGreaterThan: "Enda tími verður vera greater en byrja tími.",
    enterParentalPin: "Slá inn Parental PIN",
    errorLoadingMedia: "Villa hleður media.",
    exitFullscreen: "Exit fullur skjár",
    exitFullscreenKaraokeView: "Exit fullur skjár karaoke skoða",
    expandPlayer: "Stækka spilari",
    factDescriptionOrContextForThis: "Fact lýsing eða context fyrir þetta timestamp...",
    failedSendingFeedback: "Mistókst sending endurgjöf",
    failedToCancelTimeCapsule: "Mistókst til hætta við tími capsule.",
    failedToCaptureVideoFrame: "Mistókst til capture myndband frame.",
    failedToCreateScreenshotImageFile: "Mistókst til búa til screenshot mynd skrá.",
    failedToDeleteClip: "Mistókst til eyða brot.",
    failedToLoadEmbedPlayer: "Mistókst til load fella inn spilari.",
    failedToLoadLyricsFile: "Mistókst til load lyrics skrá.",
    failedToLoadLyricsTrack: "Mistókst til load lyrics track.",
    failedToLoadShortVideo: "Mistókst til load Stutt myndband",
    failedToPostComment: "Mistókst til færsla athugasemd",
    failedToRecordVideoLoop: "Mistókst til taka upp myndband lykkja.",
    failedToRestartInteractiveStoryPath: "Mistókst til endurræsa interactive saga path.",
    failedToSaveNote: "Mistókst til vista athugasemd.",
    failedToSaveOffline: "Mistókst til vista án nettengingar",
    failedToScheduleTimeCapsule: "Mistókst til schedule tími capsule.",
    failedToSendXRaySuggestion: "Mistókst til senda X-Ray tillaga.",
    failedToUpdateTimeCapsule: "Mistókst til uppfærsla tími capsule.",
    featuredClip: "Featured Brot",
    follow_2: "Fylgja",
    followYourFavoriteCreatorsSoTheir: "Fylgja þinn favorite höfundar því þeirra stutt myndbönd appear í þetta flipi.",
    followers: "Fylgjendur",
    following: "Fylgir",
    frameSavedToDevice: "Frame vistað til tæki.",
    fullscreen: "Fullur skjár",
    fullscreenKaraokeMode: "Fullur skjár karaoke mode",
    fullscreenKaraokeMode_2: "Fullur skjár Karaoke Mode",
    hiddenFromRecommendations: "Falið frá recommendations",
    highlights: "Highlights",
    highlightsReelFinishedPlaying: "Highlights Reel finished spilar.",
    includeActiveSubtitleOverlay: "Include virkt texti overlay",
    instrumentalMode: "Instrumental Mode",
    instrumentalUnavailable: "Instrumental Ekki í boði",
    invalidCaptionFile: "Invalid texti skrá:",
    invalidVideoId: "Invalid myndband ID.",
    invalidXRayCardCategory: "Invalid X-Ray spjald flokkur.",
    invalidXRayCardImageUrl: "Invalid X-Ray spjald mynd URL.",
    jumpTo: "Hoppa til",
    kurotubeClip: "KuroTúba Brot",
    likeClip: "Líkar við brot",
    likeShort: "Líkar við Stutt",
    linkCopiedToClipboard: "Tengill afritað til clipboard",
    linkMustBeAValidHttp: "Tengill verður vera valid http(s) URL eða internal route (/horfa/...).",
    loadingAndParsingLyrics: "Hleður og parsing lyrics...",
    loadingKurotubeEmbedPlayer: "Hleður KuroTúba fella inn spilari...",
    loadingKurotubeShorts916: "Hleður KuroTúba Stuttmyndbönd 9:16...",
    loadingSubtitleLanguages: "Hleður texti tungumál...",
    loadingVideo: "Hleður myndband...",
    locationSetting: "Location / Stilling",
    lockScreen: "Lock skjár",
    lockedTapLock: "Locked • Smella lock",
    loopMax5s: "Lykkja (Max 5s)",
    loopDuration: "Lykkja Duration",
    loopThisLine: "Lykkja Þetta Line:",
    lyrics: "Lyrics",
    lyricsFileContentIsEmptyOr: "Lyrics skrá efni er tómt eða unreadable.",
    lyricsFormatWarnings: "Lyrics Format Viðvaranir",
    manageTimeSettings: "Manage Tími Stillingar",
    markDanmuAsSpoiler: "Mark Danmu sem Spoiler",
    markdownNoteSaved: "Markdown athugasemd vistað!",
    markedAsNotInterested: "Marked sem Ekki Interested",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder upptaka er ekki supported á þetta vafri.",
    minimizeToMiniplayer: "Minimize til Miniplayer",
    musicOst: "Tónlist / OST",
    newText: "Nýtt",
    nextEpisode: "Næsta þáttur",
    noCastDevicesFoundOnCurrent: "Nei Cast tæki fannst á núverandi net.",
    noClipsPublishedYet: "Nei brot published ennþá",
    noInstrumentalAudioTrackProvidedBy: "Nei instrumental hljóð track provided af höfundur.",
    noLiveShortsRightNow: "Nei Búa Stuttmyndbönd Hægri Núna",
    noLyricsTrackYet: "Nei lyrics track ennþá",
    noMessagesInTheWaitingRoom: "Nei skilaboð í waiting herbergi ennþá. Segja halló til höfundur og annað áhorfendur!",
    noNativeCastReceiverAvailableIn: "Nei native Cast receiver í boði í þetta WebView.",
    noShortsFromFollowedChannelsYet: "Nei Stuttmyndbönd frá Followed Rásir Ennþá",
    noSyncedLyricsHaveBeenAdded: "Nei samstillt lyrics hafa verið bætt við til þetta myndband ennþá.",
    noValidTimestampedLyricLinesFound: "Nei valid timestamped lyric lines fannst í þetta track.",
    noXRayCardsMatchYour: "Nei X-Ray cards match þinn sía.",
    notInterested: "Ekki interested",
    noteTheCreatorHasNotUploaded: "Athugasemd: höfundur hefur ekki uploaded dedicated instrumental hljóð track fyrir þetta myndband ennþá.",
    nowShowing: "Núna SHOWING",
    onlyTheVideoOwnerCanEdit: "Aðeins myndband owner getur breyta official X-Ray cards.",
    onlyTheVideoOwnerCanModerate: "Aðeins myndband owner getur moderate X-Ray spjald tillögur.",
    openAnyVideoAndPressThe: "Opið einhver myndband og ýta Brot hnappur í spilari til trim 5–60 sekúnda segment.",
    openSourceVideo: "Opið Source Myndband",
    original: "Original",
    originalAudio: "Original hljóð",
    originalAudio_2: "Original Hljóð",
    originalBy: "Original af",
    originalVideo: "Original Myndband",
    originalVideoResolutionStream: "Original myndband upplausn streymi",
    ownerDisabledCapturesForThisVideo: "Owner óvirkt captures fyrir þetta myndband.",
    pauseVideo: "Gera hlé myndband",
    pictureInPictureIsDisabledIn: "Picture-í-Picture er óvirkt í Spilun Stillingar.",
    pictureInPictureUnavailable: "Picture-í-Picture ekki í boði",
    playClipSegment: "Spila Brot Segment",
    playShort: "Spila Stutt",
    playVideo: "Spila myndband",
    playbackEnded: "Spilun ended.",
    playbackFeedbackSubmitted: "Spilun endurgjöf submitted!",
    playbackPosition: "Spilun position",
    playerSettings: "Spilari stillingar",
    playingVideo: "Spilar myndband.",
    position: "Position",
    premiereLive: "Frumsýning Búa",
    premiereWaitingRoom: "Frumsýning WAITING Herbergi",
    preparingMedia: "Preparing media...",
    quickShare: "Fljótt Deila",
    readyToScanForRemotePlayback: "Tilbúið til scan fyrir Remote Spilun / external display.",
    recordedLoopOutputIsEmptyEnsure: "Tekið upp lykkja output er tómt. Ensure myndband er spilar og supports CORS.",
    reference: "Reference",
    rejectedByVideoOwner: "Hafnað af myndband owner.",
    releaseToMinimize: "Release til Minimize",
    resetLyricsOffset: "Endurstilla lyrics offset",
    resizeSignLanguageWindow: "Resize sign tungumál window",
    restart: "Endurræsa",
    retakeFrame: "Retake Frame",
    revealClip: "Reveal Brot",
    revealVideo: "Reveal Myndband",
    sceneXRay: "Scene X-Ray",
    scheduledPremiere: "Scheduled frumsýning:",
    screenLockedTapLockToUnlock: "Skjár locked. Smella lock til unlock.",
    screenshotFrame: "Screenshot frame",
    screenshotQuickSharingIsActive: "Screenshot Fljótt Sharing er virkt",
    searchCharactersVoiceActorsMusicOr: "Leita characters, rödd actors, tónlist, eða trivia...",
    searchClipTitleSourceVideoOr: "Leita brot titill, source myndband, eða höfundur...",
    searchClips: "Leita brot",
    searchShorts: "Leita Stuttmyndbönd",
    searchTitleCreatorOrTag: "Leita titill, höfundur, eða #merki...",
    segments: "Segments",
    selectAudioTrack: "Velja Hljóð Track",
    selectLyricsTrack: "Velja lyrics track",
    selectSubtitles: "Velja Textar",
    send: "Senda",
    sendComment: "Senda athugasemd",
    sendFeedback: "Senda endurgjöf",
    sendShortsFeedback: "Senda Stuttmyndbönd Endurgjöf",
    sent: "Sent!",
    settingsMenu: "Stillingar valmynd",
    shareClip: "Deila brot",
    shortDescription: "Stutt Lýsing",
    shortNotFound: "Stutt Ekki Fannst",
    shortSubtitleOptionalEGCv: "Stutt texti (valfrjálst, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Stutt X-Ray spjald lýsing er nauðsynlegt.",
    shortsOptions: "Stuttmyndbönd options",
    shortsVideoOptions: "Stuttmyndbönd Myndband Options",
    showAllShorts: "Sýna Allt Stuttmyndbönd",
    showScreenUi: "Sýna Skjár UI",
    showShort: "Sýna Stutt",
    showUi: "Sýna UI",
    sign: "Sign",
    signInToBlock: "Sign í til loka á",
    signInToFollow: "Sign í til fylgja",
    signInToLikeClips: "Sign í til líkar við brot.",
    signInToReact: "Sign í til react",
    signInToReport: "Sign í til tilkynna",
    signInToSaveStoryChoices: "Sign í til vista saga choices.",
    signInToSendPremiereChat: "Sign í til senda Frumsýning spjall.",
    signInWithAnActiveAccount: "Sign í með virkt reikningur til manage X-Ray cards.",
    signInWithAnActiveAccount_2: "Sign í með virkt reikningur til submit X-Ray spjald tillaga.",
    signLanguageInterpreter: "Sign Tungumál Interpreter",
    signLanguageWindowUseArrowKeys: "Sign Tungumál window (nota arrow keys til hreyfa)",
    skip: "Sleppa",
    sleepModeActiveAutoPlayPaused: "Sofa Mode virkt — sjálfvirkt-spila í hléi.",
    sleepTimerFinishedPlaybackPaused: "Sofa timer finished, spilun í hléi.",
    spoilerGuardActiveTapToReveal: "Spoiler Guard virkt — smella myndband til reveal",
    spoilerGuardIsHidingThisShort: "Spoiler Guard er hiding þetta Stutt til protect þinn viewing experience.",
    spoilerHeavyVideo: "Spoiler-Þungt Myndband",
    startS: "Byrja (s)",
    startAndEndTimesMustBe: "Byrja og enda times verður vera non-negative numbers.",
    stopLoop: "Stöðva Lykkja",
    style: "Stíll:",
    subOff: "Sub Off",
    submitToModerationQueue: "Submit til Moderation Queue",
    submittingSuggestion: "Submitting Tillaga...",
    subtitleFeedback: "Texti Endurgjöf",
    subtitleFeedbackSent: "Texti endurgjöf sent!",
    subtitlesChanged: "Textar breytt.",
    subtitlesOff: "Textar off",
    suggestCard: "Suggest Spjald",
    suggestXRayCardToCreator: "Suggest X-Ray Spjald til Höfundur",
    switchToVideo: "Skipta til Myndband",
    switchedBackToOriginalVocals: "Switched til baka til original vocals",
    switchedToOriginalAudioText: "Switched til original hljóð & text",
    syncAdjustment: "Samstilla Adjustment",
    syncedLyricsKaraoke: "Samstillt Lyrics & Karaoke",
    syncedLyricsKaraokeMode: "Samstillt Lyrics & Karaoke Mode",
    tapPlayToStartPlayback: "Smella Spila til byrja spilun",
    tapToReveal: "Smella til reveal",
    tapToRevealClip: "Smella til Reveal Brot",
    tapToRevealThisXRay: "Smella til reveal þetta X-Ray upplýsingar",
    theVideoOwnerDisabledFrameLoop: "myndband owner óvirkt frame & lykkja capture fyrir þetta myndband.",
    theaterMode: "Theater Mode",
    thisSdhSubtitleTrackHasA: "Þetta SDH texti track hefur corrupted eða invalid timestamp format.",
    thisVideoDoesNotHaveAny: "Þetta myndband gerir ekki hafa einhver texti tungumál tracks ennþá.",
    thisVideoIsMarkedAsSpoiler: "Þetta myndband er marked sem spoiler-þungt af þess höfundur.",
    thisVideoOnlyProvidesOriginalAudio: "Þetta myndband aðeins provides original hljóð með nei extra dubbing hljóð tracks.",
    thisWebviewDoesNotExposeNative: "Þetta WebView gerir ekki expose native Remote Spilun API. Afrita tengill below til opið á TV eða external spilari.",
    timeCapsuleCancelled: "Tími capsule cancelled.",
    timeCapsuleScheduled: "Tími capsule scheduled!",
    timeCapsuleUpdated: "Tími capsule uppfært.",
    toChat: "Til Spjall",
    toggleSignLanguagePip: "Rofi Sign Tungumál PiP",
    toggleSubtitles: "Rofi textar",
    translation: "Þýðing",
    trending: "Vinsælt",
    tryAgain: "Reyna aftur",
    unavailable: "Ekki í boði",
    unlockScreen: "Unlock skjár",
    unlockViaLevelOrCoinShop: "Unlock via Level eða Mynt Búð",
    unlockWithPin: "Unlock með PIN",
    unmute: "Kveikja á hljóði",
    upNext: "Up Næsta",
    uploaded: "Uploaded",
    verifiedCreator: "Staðfest Höfundur",
    verifyPinExtend: "Verify PIN & Extend",
    videoEnded: "Myndband ended",
    videoFailedToLoadCheckConnection: "Myndband mistókst til load. Check tenging eða endurhlaða.",
    videoFramePreview: "Myndband frame preview",
    videoIsNotReadyToCapture: "Myndband er ekki tilbúið til capture.",
    videoLoopSaved: "Myndband lykkja vistað.",
    videoMiniplayer: "Myndband miniplayer",
    videoPaused: "Myndband í hléi",
    videoPaused_2: "Myndband í hléi.",
    videoPlaying: "Myndband spilar",
    videoQuality: "Myndband gæði",
    videoSceneXRay: "Myndband Scene X-Ray",
    videoSourceDoesNotAllowCanvas: "Myndband source gerir ekki allow canvas upptaka (CORS).",
    videoSourceIsRestrictedByCors: "Myndband source er takmarkað af CORS því frame cannot vera exported.",
    viewOriginal: "Skoða Original",
    viewReset: "Skoða Endurstilla",
    vocalsOffInstrumental: "Vocals: Off (Instrumental)",
    voiceActor: "Rödd Leikari",
    volume: "Hljóðstyrkur",
    waitingRoomActive: "Waiting Herbergi Virkt",
    watchFull: "Horfa Fullt",
    watchLater: "Horfa síðar",
    watchOnKurotube: "Horfa á KuroTúba",
    watchPartyRoom: "Horfa Partý Herbergi",
    watching: "watching",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "Mun gera hlé hjá enda af þáttur",
    writeAComment: "Skrifa athugasemd...",
    writeALiveChatMessage: "Skrifa búa spjall skilaboð...",
    xRayCardSuggestionNotFound: "X-Ray spjald tillaga ekki fannst.",
    xRayCardSuggestionSentTo: "X-Ray spjald tillaga sent til höfundur umsögn queue.",
    xRayCardTitleIsRequired: "X-Ray spjald titill er nauðsynlegt.",
    xRayCardTitleMustBe: "X-Ray spjald titill verður vera 80 characters eða fewer.",
    xRayVideoInfo: "X-Ray Myndband Upplýsingar",
  },
  downloads: {
    allOfflineVideosRemoved: "Allt án nettengingar myndbönd fjarlægt",
    allOfflineVideosWereRemovedDownload: "Allt án nettengingar myndbönd voru fjarlægt. Sækja þinn favorite myndbönd til horfa án farsími gögn.",
    deleteAllDownloadedVideos: "Eyða allt sótt myndbönd?",
    downloadPausedBecauseDownloadOverWi: "Sækja í hléi vegna þess að \"Hala niður yfir Wi-Fi aðeins\"er virkt á cellular tenging.",
    downloaded: "Sótt",
    downloads: "Niðurhal",
    fileSize: "Skrá Stærð",
    formatCodec: "Format & Codec",
    free: "Ókeypis",
    internalAppStorage: "Internal Forrit Geymsla",
    loadingMoreDownloadedVideos: "Hleður meira sótt myndbönd...",
    manage: "Manage",
    noDownloadedVideosYet: "Nei Sótt Myndbönd Ennþá",
    noOfflineVideosToPlay: "Nei án nettengingar myndbönd til spila",
    offlineDemoDownloadsRestored: "Án nettengingar demo niðurhal restored",
    offlineFileDetails: "Án nettengingar Skrá Nánar",
    offlineVideoOptions: "Án nettengingar myndband options",
    playAll: "Spila Allt",
    playOfflineVideo: "Spila Án nettengingar Myndband",
    playingOffline: "Spilar án nettengingar",
    removeFromOfflineStorage: "Fjarlægja frá Án nettengingar Geymsla",
    restoreOfflineDemoCollection: "Endurheimta Án nettengingar Demo Collection",
    smartRecommendedDownloads: "Klár Recommended Niðurhal",
    storage: "Geymsla",
    targetQuality: "Target Gæði",
    title: "Titill",
    videosBelowCanBePlayedAnytime: "Myndbönd below getur vera played anytime án internet tenging eða farsími gögn.",
    wiFiOnlyOn: "Wi-Fi Aðeins Á",
    yesDeleteAll: "Já, Eyða Allt",
  },
  community: {
    attachment: "[Attachment]",
    add: "+ Bæta við",
    addWatchlist: "+ Bæta við Watchlist",
    msg_1Hour: "+1 Klukkustund",
    msg_30Coins: "+30 Mynt",
    msg_1TapFill: "1-Smella Fill",
    msg_100Completed: "100% klárað",
    msg_15Seconds: "15 sekúndur",
    msg_2DaysAgo: "2 dagar síðan",
    msg_25VotingOptions: "2–5 kosning options",
    msg_30Seconds: "30 sekúndur",
    msg_5DaysAgo: "5 dagar síðan",
    msg_5Seconds: "5 sekúndur",
    msg_60Seconds: "60 sekúndur",
    accept: "Accept",
    acceptRequest: "Accept request",
    accountIsRestricted: "Reikningur er takmarkað.",
    activeTitles: "Virkt Titles",
    addAShortNoteOptional: "Bæta við stutt athugasemd (valfrjálst)...",
    addChannels: "Bæta við Rásir",
    addPoll: "Bæta við könnun",
    addToCategory: "Bæta við til flokkur",
    addToPlaylist: "Bæta við til Spilunarlisti",
    addYourQuoteComment: "Bæta við þinn quote athugasemd...",
    addedToWatchLater: "Bætt við til Horfa Síðar",
    airing: "AIRING",
    airingNow: "Airing Núna",
    allHours: "Allt Klukkustundir",
    allSubscriptions: "Allt áskriftir",
    allowFollowersToParticipateBySending: "Allow fylgjendur til participate af sending færslur og svör",
    allowFollowersToSubmitPostsIn: "Allow fylgjendur til submit færslur í þinn Færslur flipi",
    analytics: "Analytics",
    animatedGifBannerUploaded: "Animated GIF borði uploaded!",
    animationAndSeriesCollectionsCuratedBy: "Hreyfimynd og þáttaröð collections curated af höfundur.",
    animeSeries: "Anime / Þáttaröð",
    animeFanClubsCuratedTopicsChat: "Anime aðdáandi clubs, curated topics, spjall herbergi & horfa partý viðburðir.",
    appearanceIdentityStudioLinks: "Appearance, identity & studio tenglar",
    approved50Exp: "Samþykkt (+50 EXP)",
    archiveChat: "Geyma spjall",
    attachImage: "Attach mynd",
    attachKurotubeVideo: "Attach KuroTúba myndband",
    attachPhoto: "Attach mynd",
    attachVideo: "Attach myndband",
    attachedVideo: "Attached myndband",
    attachment_2: "Attachment",
    audioDubbing: "Hljóð Dubbing",
    autoPublish: "Sjálfvirkt-publish",
    autoPublishSchedule: "Sjálfvirkt-Publish Schedule",
    automaticallySyncedForEveryVideoAnd: "Automatically samstillt fyrir hver myndband og Stutt þú horfa.",
    avatarUpdated: "Forsíðamynd uppfært!",
    backToCircleDirectory: "Til baka til Hringur Directory",
    backToMessagesList: "Til baka til skilaboð listi",
    backToProfileMenu: "Til baka til Prófíll Valmynd",
    backToSeriesHub: "Til baka til Þáttaröð Hub",
    backToToday: "Til baka til Í dag",
    banFromCircle: "Ban frá Hringur",
    bannedMembers: "Bannaður Meðlimir",
    bannerSafeArea: "Borði Öruggt Area",
    beFriendlyRespectFellowMembersNo: "Vera vingjarnlegur & respect fellow meðlimir\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Vera vingjarnlegur og respect fellow meðlimir.",
    blockUser: "Loka á notandi",
    bookmarkFavoriteTimestamp: "Bookmark favorite timestamp",
    bookmarkMomentStartSec: "Bookmark Moment Byrja (sec)",
    braveSoulGoForgeThoseTrending: "Hugrakkur soul! Fara forge þau vinsælt athugasemdir!",
    broadcasts: "broadcasts",
    byPopularity: "Af popularity",
    calendar: "Calendar",
    cannotSanctionTheCircleOwner: "Cannot sanction Hringur owner.",
    cannotSendMessageDueToAn: "Cannot senda skilaboð due til virkt loka á.",
    cannotStartAConversationBecauseOne: "Cannot byrja conversation vegna þess að einn partý lokað á annað.",
    canvasIsUnavailableInNonBrowser: "Canvas er ekki í boði í non-vafri environment.",
    capsuleTimezone: "Capsule tímabelti",
    categories: "Flokkar",
    categoriesMenu: "Flokkar valmynd",
    categoriesOfChannels: "Flokkar af rásir",
    categorizeThisChannelForEasierAccess: "Categorize þetta rás fyrir auðveldari aðgangur",
    categoryDeleted: "Flokkur eytt.",
    categoryFilter: "Flokkur sía:",
    categoryNameCannotBeEmpty: "Flokkur nafn cannot vera tómt.",
    categoryOptions: "Flokkur options",
    categoryTitle: "Flokkur titill...",
    categoryUpdated: "Flokkur uppfært!",
    ch: "ch",
    changeBanner: "Breyta Borði",
    changeWatchlistStatus: "Breyta watchlist staða",
    channelBannerUpdated: "Rás borði uppfært!",
    channelBio: "Rás Lýsing",
    channelBioMax3000Words: "Rás lýsing max 3000 words",
    channelCategoriesUpdated: "Rás flokkar uppfært!",
    channelClub: "Rás Club",
    channelCommunityLinkCopiedToClipboard: "Rás samfélag tengill afritað til clipboard!",
    channelDisplayName: "Rás display nafn",
    channelIdentity: "Rás Identity",
    channelLinkCopiedToClipboard: "Rás tengill afritað til clipboard!",
    channelName: "Channel Name",
    channelNameCannotBeEmpty: "Channel name cannot be empty",
    channelNotFound: "Rás Ekki Fannst",
    channelSavedToCategory: "Rás vistað til flokkur!",
    channelUrl: "Rás URL",
    channels: "rásir",
    channelsSelected: "rásir valið",
    channelsYouFollowAreHiddenFrom: "Rásir þú fylgja eru falið frá visitors",
    chatAttachment: "Spjall attachment",
    chatRoomIsQuietSayHello: "Spjall herbergi er hljótt. Segja halló til meðlimir!",
    chatRoomModerationRules: "Spjall Herbergi Moderation & Reglur",
    chatRooms: "Spjall Herbergi",
    choosePhotoFromDevice: "Velja mynd frá tæki",
    chooseVideoToSend: "Velja Myndband til Senda",
    circleBanRemoved: "Hringur ban fjarlægt.",
    circleCategory: "Hringur Flokkur",
    circleInviteCode: "Hringur Invite Code",
    circleModerationSettingsSaved: "Hringur moderation stillingar vistað!",
    circleName: "Hringur Nafn",
    circleNameIsRequired: "Hringur nafn er nauðsynlegt.",
    circleNotFound: "Hringur ekki fannst.",
    circleOwnerCannotLeaveBeforeDeleting: "Hringur owner cannot fara áður en deleting eða transferring ownership.",
    circleRules: "Hringur Reglur",
    circleRules1PerLine: "Hringur Reglur (1 per line)",
    circlesCommunities: "Circles & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Claim þáttur þýðing eða rödd-dubbing quests, hlaða upp þinn track, og vinna sér inn guild bounties upon höfundur approval.",
    claimedBy: "Claimed af",
    classicBroadcastAlmanac: "Classic Útsending Almanac",
    clipsMoments: "Brot & Moments",
    closeComposer: "Loka composer",
    closeForm: "Loka form",
    closeImage: "Loka mynd",
    closeOptions: "Loka options",
    closePreview: "Loka Preview",
    collapseReplies: "Fella saman svör",
    collectionOfVideosYouHaveLiked: "Collection af myndbönd þú hafa líkaði við.",
    commentCannotBeEmpty: "Athugasemd cannot vera tómt.",
    commentOptions: "Athugasemd options",
    commentsDanmaku: "Athugasemdir / Danmaku",
    commentsAreTurnedOffByThe: "Athugasemdir eru turned off af höfundur fyrir þetta myndband.",
    communityRequested: "Samfélag requested",
    communityScoreDistribution: "Samfélag Score Distribution",
    communitySettings: "Samfélag stillingar",
    completed: "Klárað",
    connectedLinks: "Tengt Tenglar",
    contextNoteOrTranslationStyle: "Context athugasemd eða þýðing stíll...",
    contributionNotFound: "Contribution ekki fannst.",
    contributionsAreDisabledByTheVideo: "Contributions eru óvirkt af myndband owner.",
    conversationArchived: "Conversation archived.",
    conversationNotFound: "Conversation ekki fannst.",
    conversations: "Conversations",
    copyInviteCode: "Afrita invite code",
    create: "Búa til",
    createCategory: "Búa til flokkur",
    createCircle: "Búa til Hringur",
    createGroup: "Búa til Hópur",
    createGroupChat: "Búa til hópur spjall",
    createGroupChatMax50: "Búa til Hópur Spjall (Max 50)",
    createNewChatRoom: "Búa til Nýtt Spjall Herbergi",
    createNewCommunityCircle: "Búa til Nýtt Samfélag Hringur",
    createNewPlaylist: "Búa til nýtt spilunarlisti",
    createPoll: "Búa til könnun",
    createPoll_2: "Búa til Könnun",
    createPost: "Búa til færsla",
    createTrackQuest: "Búa til Track Quest",
    createYourFirstCircleForAnime: "Búa til þinn fyrsta Hringur fyrir anime, umræða topics, eða rás aðdáandi clubs!",
    creatorViewerOnKurotube: "Höfundur & áhorfandi á KuroTúba.",
    creatorLiveStreamsWillAppearHere: "Höfundur búa streams mun appear hér automatically.",
    creatorQuickTemplates: "Höfundur Fljótt Templates",
    curatedMultiSeasonEpisodesAutoTracked: "Curated multi-þáttaröð þættir, sjálfvirkt-tracked progress, og watchlist management.",
    curatedVideoAndAnimationCreatorOn: "Curated myndband og hreyfimynd höfundur á KuroTúba.",
    daytime: "Daytime",
    decline: "Decline",
    declineRequest: "Decline request",
    deleteCategory: "Eyða flokkur",
    deleteComment: "Eyða athugasemd",
    deleteMessage: "Eyða skilaboð",
    deletePost: "Eyða Færsla",
    demoteToMember: "Demote til meðlimur",
    describeTheFocusOfThisCircle: "Describe focus af þetta hringur...",
    directMessages: "Direct Skilaboð",
    discoverSeries: "Discover Þáttaröð",
    discussion: "Umræða",
    discussionPosted: "Umræða posted!",
    dislikeComment: "Líkar ekki við athugasemd",
    dismissCard: "Dismiss spjald",
    doesNotMeetSyncOrAudio: "Gerir ekki hafa samstilla eða hljóð gæði standards ennþá.",
    downloadPausedBecauseDownloadOverWi: "Sækja í hléi vegna þess að \"Hala niður yfir Wi-Fi aðeins\"er virkt á cellular net.",
    downloadPausedBecauseDownloadOverWi_2: "Sækja í hléi vegna þess að \"Hala niður yfir Wi-Fi aðeins\"mode er virkt á cellular net.",
    downloadPngMemoryCard: "Sækja PNG minni spjald",
    downloadVideoSaveOffline: "Sækja Myndband (Vista Án nettengingar)",
    dropped: "Dropped",
    dubbingAudioFormatMustBeMp3: "Dubbing hljóð format verður vera.mp3,.wav,.ogg,.webm,.m4, eða.mp4.",
    dynamicPost: "Dynamic Færsla",
    earlier: "Earlier",
    editCategory: "Breyta flokkur",
    editCategory_2: "Breyta Flokkur",
    editChannel: "Breyta Rás",
    editMessage: "Breyta skilaboð",
    editPost: "Breyta færsla",
    editPost_2: "Breyta Færsla",
    editTimeCapsule: "Breyta Tími Capsule",
    edited: "breytt",
    editingMessage: "Editing skilaboð...",
    emojiReaction: "Emoji reaction",
    enterACircleInviteCode: "Slá inn Hringur invite code.",
    episodeTitleAndReferenceVideoAre: "Þáttur titill og reference myndband eru nauðsynlegt.",
    episodes: "þættir",
    episodesWatched: "þættir watched",
    eventNotFound: "Viðburður ekki fannst.",
    eventTitle: "Viðburður Titill",
    exampleMangaSpoilers: "example: manga-spoilers",
    exampleMechaAnimeFanClub: "Example: Mecha Anime Aðdáandi Club",
    exampleSpecialEpisodeWatchParty: "Example: Sérstakt Þáttur Horfa Partý",
    exploreCircles: "Explore Circles",
    exploreVideos: "Explore Myndbönd",
    failedToCreateCircle: "Mistókst til búa til Hringur.",
    failedToCreateEvent: "Mistókst til búa til viðburður.",
    failedToCreateGroup: "Mistókst til búa til hópur.",
    failedToCreateQuestRequest: "Mistókst til búa til quest request.",
    failedToCreateRoom: "Mistókst til búa til herbergi.",
    failedToExportMemoryCard: "Mistókst til flytja út minni spjald.",
    failedToGenerateMemoryPng: "Mistókst til generate minni PNG.",
    failedToImportPlaylistsJson: "Mistókst til flytja inn spilunarlistar JSON.",
    failedToInitialize2dCanvasContext: "Mistókst til initialize 2D Canvas context.",
    failedToPostSeriesDiscussion: "Mistókst til færsla þáttaröð umræða.",
    failedToProcessAvatar: "Mistókst til process forsíðamynd:",
    failedToProcessBanner: "Mistókst til process borði:",
    failedToProcessQuestClaim: "Mistókst til process quest claim.",
    failedToQuoteRepost: "Mistókst til quote repost.",
    failedToRenderMemoryCardPreview: "Mistókst til render minni spjald preview.",
    failedToRepost: "Mistókst til repost.",
    failedToSavePost: "Mistókst til vista færsla.",
    failedToSaveProfile: "Mistókst til vista prófíll",
    failedToSaveSettings: "Mistókst til vista stillingar.",
    failedToSendChatRoomMessage: "Mistókst til senda spjall herbergi skilaboð.",
    failedToSendComment: "Mistókst til senda athugasemd.",
    failedToSendMessage: "Mistókst til senda skilaboð.",
    failedToSendToThisUser: "Mistókst til senda til þetta notandi.",
    failedToShareVideoToChat: "Mistókst til deila myndband til spjall.",
    failedToUnfollow: "Mistókst til hætta að fylgja",
    failedToUpdateFollowStatus: "Mistókst til uppfærsla fylgja staða",
    failedToUpdateMembership: "Mistókst til uppfærsla aðild.",
    failedToUpdateWatchlist: "Mistókst til uppfærsla watchlist.",
    fanForum: "Aðdáandi Forum",
    fanForumOpenFollowersCanAlso: "Aðdáandi Forum Opið — fylgjendur getur líka búa til færslur.",
    featuredAnimatedSeriesOnKurotube: "Featured animated þáttaröð á KuroTúba.",
    featuredPostPinnedToTop: "Featured færsla pinned til efst",
    flashbackOfWatchedVideosMomentClips: "Flashback af watched myndbönd, moment brot & badges frá fyrri ár",
    followAtLeast1SeriesFirst: "Fylgja hjá minnst 1 þáttaröð fyrsta til flytja út schedules til þinn calendar (.ics).",
    followCreatorsFirstToAddThem: "Fylgja höfundar fyrsta til bæta við þau til flokkur.",
    followThisChannel: "fylgja þetta rás",
    followYourFavoriteCreatorsBelowSo: "Fylgja þinn favorite höfundar below því þeir appear hægri í þinn áskriftir listi og flokkar.",
    followedChannelsHaveNoVideoUploads: "Followed rásir hafa nei myndband upphleðslur ennþá.",
    followerDiscussionForum: "Fylgjandi Umræða Forum",
    followerPostsEnabled: "Fylgjandi færslur virkt",
    followersFollowingListIsPrivatePer: "Fylgjendur & fylgir listi er einka per persónuvernd stillingar.",
    followingSeries: "Fylgir þáttaröð!",
    fullSchedule: "Fullt Schedule",
    gallery: "Gallery",
    generalTopic: "Almennt Topic",
    generateNewCode: "Generate nýtt code",
    group: "Hópur",
    groupChat: "Hópur Spjall",
    groupChatNameIsRequired: "Hópur spjall nafn er nauðsynlegt.",
    groupChatName: "Hópur spjall nafn...",
    groupChatsSupportUpTo50: "Hópur chats stuðningur up til 50 meðlimir.",
    haveAnInviteCodeEnterCode: "Hafa invite code? Slá inn code...",
    hideFollowingList: "Fela Fylgir Listi",
    hideSceneStrip: "Fela Scene Strip",
    hideSpoilers: "Fela Spoilers",
    highQualityAnimationMusicVideoAnd: "Hátt-gæði hreyfimynd, tónlist myndband, og independent documentary rás.",
    history: "Ferill",
    historyOptions: "Saga options",
    image: "Mynd",
    imagePreview: "Mynd preview",
    importJson: "Flytja inn JSON",
    inProgress: "Í Progress",
    incognitoModeIsActiveCurrentWatches: "Incognito Mode er virkt: núverandi watches og Einka Vault items eru aldrei bætt við til Memories.",
    incomingMessageRequests: "Incoming Skilaboð Requests",
    independentCreativeChannelOnKurotubeShowcasing: "Independent creative rás á KuroTúba showcasing original hreyfimynd, J-pop tónlist myndbönd, behind--scenes documentaries, og exclusive visual works.",
    interactionVisibility: "Interaction & Visibility",
    invalidChatRoomName: "Invalid spjall herbergi nafn.",
    invalidReleaseTime: "Invalid release tími.",
    invalidSeasonForThisSeries: "Invalid þáttaröð fyrir þetta þáttaröð.",
    inviteCodeIsInvalidOrExpired: "Invite code er invalid eða útrunnið.",
    inviteCodeUpdated: "Invite code uppfært.",
    isNotSomeoneYouFollowAccept: "er ekki someone þú fylgja. Accept skilaboð request?",
    isTyping: "er typing...",
    join: "Ganga í",
    joinRequestSentToModerators: "Ganga í request sent til moderators!",
    joinRequests: "Ganga í Requests",
    joinRoom: "Ganga í Herbergi",
    joinThisCircleFirstToSend: "Ganga í þetta Hringur fyrsta til senda skilaboð.",
    joinedOnOct142025: "Joined á Oct 14, 2025",
    k: "K",
    kickMember: "Kick meðlimur",
    kidsProfileName: "Krakkar prófíll nafn...",
    kurotubeStickers: "KuroTúba Stickers",
    kurotubeUser: "KuroTúba Notandi",
    languageAndSubtitleSupportIsAvailable: "Tungumál og texti stuðningur er í boði í Indonesian, English (Okkur), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, og Russian.",
    languageAndTrackLabelAreRequired: "Tungumál og track merki eru nauðsynlegt.",
    languageCodeIsRequired: "Tungumál code er nauðsynlegt.",
    latest: "Nýjasta",
    latestAnimation: "Nýjasta Hreyfimynd",
    levelTier: "Level Tier",
    library: "Safn",
    liked: "Líkaði við",
    likedClip: "Líkaði við Brot",
    likedVideos: "Líkaði við myndbönd",
    likedVideos_2: "Myndbönd sem þér líkaði við",
    linkCopied: "Tengill afritað!",
    linkVideo: "Tengill myndband",
    links: "Tenglar",
    loadingChannel: "Hleður Rás...",
    loadingCircle: "Hleður Hringur...",
    loadingCircles: "Hleður Circles...",
    loadingComments: "Hleður athugasemdir...",
    loadingMemoriesArchive: "Hleður memories geyma...",
    loadingQuestBoard: "Hleður quest board...",
    loadingSchedule: "Hleður schedule...",
    loadingSeries: "Hleður þáttaröð...",
    m: "M",
    managePlaylistsInStudio: "Manage Spilunarlistar í Studio",
    markAsSpoiler: "Mark sem Spoiler",
    markCommentAsSpoiler: "Mark athugasemd sem spoiler",
    markWatched: "Mark Watched",
    maximum9ImagesPerPost: "Maximum 9 myndir per færsla.",
    maximumGifFileSizeIs15: "Maximum GIF skrá stærð er 15 MB",
    member: "Meðlimur",
    memberBannedFromCircle: "Meðlimur bannaður frá Hringur.",
    memberKicked: "Meðlimur kicked.",
    members: "Meðlimir",
    membersList: "Meðlimir Listi",
    memoriesCategoryFilter: "Memories flokkur sía",
    memoriesTimezone: "Memories tímabelti",
    memoryCardIsReadyToShare: "Minni spjald er tilbúið til deila!",
    memoryCardSharingCancelled: "Minni spjald sharing cancelled.",
    message: "Skilaboð",
    messageFilteredSmartFilterBlockedWords: "Skilaboð filtered (Klár Sía / Lokað á Words) — Smella til sýna",
    messageRequestAccepted: "Skilaboð request accepted!",
    messageRequestDeclined: "Skilaboð request declined.",
    messageUpdated: "Skilaboð uppfært.",
    more: "meira",
    moreInfo: "Meira Upplýsingar",
    moreOptions: "Meira options",
    mostRelevant: "Mest relevant",
    mostVideos: "Mest myndbönd",
    mostViewed: "Mest viewed",
    music: "Tónlist",
    muteChatNotifications: "Þagga spjall tilkynningar",
    muteRemoved: "Þagga fjarlægt.",
    muteUser: "Þagga Notandi",
    myCircles: "Minn Circles",
    myClip: "Minn Brot",
    mySubmissions: "Minn Submissions",
    new1On1Chat: "Nýtt 1-á-1 spjall",
    newCategory: "Nýtt flokkur",
    newCategory_2: "Nýtt Flokkur",
    newCategoryCreated: "Nýtt flokkur búið til!",
    newPlaylist: "Nýtt Spilunarlisti",
    newPost: "Nýtt Færsla",
    newRoom: "Nýtt Herbergi",
    newestReleases: "Nýjasta releases",
    next: "Næsta",
    nextDate: "Næsta dagsetning",
    nextDay: "Næsta dagur",
    nextMonth: "Næsta mánuður",
    next_2: "Næsta:",
    night: "Nótt",
    noCategoriesYetTapNewCategory: "Nei flokkar ennþá. Smella \"+ Nýtt category\"til búa til einn.",
    noChannelCategoriesYet: "Nei rás flokkar ennþá.",
    noChannelsInThisCategoryYet: "Nei rásir í þetta flokkur ennþá.",
    noCirclesFoundYet: "Nei Circles fannst ennþá",
    noCommentsYetBeTheFirst: "Nei athugasemdir ennþá. Vera fyrsta til athugasemd!",
    noCommentsYetBeTheFirst_2: "Nei athugasemdir ennþá. Vera fyrsta!",
    noConversationsInThisTabYet: "Nei conversations í þetta flipi ennþá.",
    noDiscussionsYet: "Nei umræður ennþá.",
    noEpisodesAddedToThisSeason: "Nei þættir bætt við til þetta þáttaröð ennþá.",
    noFollowedChannelsYet: "Nei Followed Rásir Ennþá",
    noHistoryMatchesYourFilters: "Nei saga matches þinn síur.",
    noLiveStreamsRightNow: "Nei Búa Streams Hægri Núna",
    noMatchingCategories: "Nei matching flokkar.",
    noMatchingSeriesFound: "Nei matching þáttaröð fannst.",
    noMessagesYet: "Nei skilaboð ennþá",
    noMessagesYetStartAConversation: "Nei skilaboð ennþá. Byrja conversation eða deila þinn favorite myndband!",
    noPostsInThisCategoryYet: "Nei færslur í þetta flokkur ennþá.",
    noPostsInThisCircleYet: "Nei færslur í þetta Hringur ennþá.",
    noRequestsMatchingThisFilter: "Nei requests matching þetta sía.",
    noScheduledEpisodesMatchThisFilter: "Nei scheduled þættir match þetta sía.",
    noSpamHarmfulLinksOrUnmarked: "Nei ruslpóstur, harmful tenglar, eða unmarked spoilers.",
    noVideos: "Nei Myndbönd",
    noVideosInThisCollectionYet: "Nei myndbönd í þetta collection ennþá.",
    noVideosToPlay: "Nei myndbönd til spila",
    noWatchActivityYet: "Nei horfa activity ennþá.",
    noWatchPartyEventsScheduledYet: "Nei Horfa Partý viðburðir scheduled ennþá.",
    noWatchlistItemsInThisStatus: "Nei watchlist items í þetta staða.",
    none: "None",
    notAuthorizedToDeleteThisMessage: "Ekki heimilað til eyða þetta skilaboð.",
    notAuthorizedToEditThisPost: "Ekki heimilað til breyta þetta færsla.",
    notificationPreferenceUpdated: "Tilkynning preference uppfært.",
    off0s: "Off (0s)",
    offAir: "Off-Air",
    oldestReleases: "Elsta releases",
    onKurotube: "á KuroTúba",
    onAir: "Á-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Aðeins höfundar eða admins getur manage þáttaröð.",
    onlyTheCircleOwnerCanChange: "Aðeins Hringur owner getur breyta moderator roles.",
    onlyTheCircleOwnerOrModerators: "Aðeins Hringur owner eða moderators getur perform þetta action.",
    onlyTheClaimerOrAnAdmin: "Aðeins claimer eða admin getur release þetta claim.",
    onlyTheVideoOwnerCanChange: "Aðeins myndband owner getur breyta contribution leyfi.",
    onlyTheVideoOwnerOrAn: "Aðeins myndband owner eða admin getur approve/reject þetta contribution.",
    openHistory: "Opið Saga",
    openVideoDetails: "Opið Myndband Nánar",
    originalPostNotFound: "Original færsla ekki fannst.",
    pauseHistory: "Gera hlé Saga",
    pendingApproval: "Í bið Approval",
    personalized: "Personalized",
    photo: "Mynd",
    photoGallery: "Mynd Gallery",
    pin: "Pin",
    pinChat: "Pin spjall",
    pinPost: "Pin færsla",
    planToWatch: "Plan til Horfa",
    playAll: "Spila allt",
    playInShorts: "Spila í Stuttmyndbönd",
    playNow: "Spila núna",
    playlistMenu: "Spilunarlisti valmynd",
    playlistName: "Spilunarlisti nafn...",
    playlistOptions: "Spilunarlisti options",
    playlistTitle: "Spilunarlisti Titill",
    playlistsExportedToJson: "Spilunarlistar exported til JSON!",
    pleaseSignInFirstToSave: "Vinsamlegast sign í fyrsta til vista til watchlist.",
    pleaseSignInFirstToSubmit: "Vinsamlegast sign í fyrsta til submit contribution.",
    pleaseSignInFirst: "Vinsamlegast sign í fyrsta.",
    pleaseSignInToFollowThis: "Vinsamlegast sign í til fylgja þetta þáttaröð.",
    pleaseSignInToMarkEpisodes: "Vinsamlegast sign í til mark þættir.",
    pleaseSignInToSubmitA: "Vinsamlegast sign í til submit einkunn.",
    pollNotFound: "Könnun ekki fannst.",
    postContainsSpoilers: "Færsla Contains Spoilers",
    postContentCannotBeEmpty: "Færsla efni cannot vera tómt.",
    postDeleted: "Færsla eytt.",
    postLinkCopiedToClipboard: "Færsla tengill afritað til clipboard",
    postLinkCopied: "Færsla tengill afritað!",
    postNewQuest: "Færsla Nýtt Quest",
    postNotFound: "Færsla ekki fannst.",
    postOptions: "Færsla options",
    postPinnedToTopOfFeed: "Færsla pinned til efst af straumur",
    postPinned: "Færsla pinned.",
    postScheduledForAutomaticPublishing: "Færsla scheduled fyrir automatic publishing.",
    postUpdated: "Færsla uppfært.",
    posting: "Posting...",
    posts: "Færslur",
    prev: "Prev",
    previousDate: "Fyrri dagsetning",
    previousDay: "Fyrri dagur",
    previousMonth: "Fyrri mánuður",
    privateApprovalCode: "Einka (Approval / Code)",
    privateFollowingList: "Einka Fylgir Listi",
    privateVideos: "Einka myndbönd",
    profileAndChannelUpdated: "Prófíll og rás uppfært!",
    publicInstantJoin: "Opinbert (Instant Ganga í)",
    publicOpenForum: "Opinbert • Opið Forum",
    publicVideos: "Opinbert myndbönd",
    publish: "Publish",
    publishEvent: "Publish Viðburður",
    publishFailed: "Publish Mistókst",
    publishRequest: "Publish Request",
    questBoard: "Quest Board",
    questClaimReleased: "Quest claim released.",
    questClaimedSubmitYourTrack: "Quest claimed! Submit þinn track.",
    questRequestPublished: "Quest request published!",
    quoteRepostPublished: "Quote repost published!",
    ratingScoreMustBeBetween1: "Einkunn score verður vera between 1 og 10.",
    ratings: "einkunnir",
    recentConversations: "Nýlegur Conversations",
    recentlyAdded: "Nýlega bætt við",
    recentlyFollowed: "Nýlega followed",
    recentlySubscribed: "Nýlega áskrifandi",
    referenceVideoNotFoundInDatabase: "Reference myndband ekki fannst í database.",
    refreshMemories: "Endurhlaða memories",
    rejectionNote: "Rejection athugasemd:",
    relatedZone: "Related Svæði",
    releaseCalendar: "Release Calendar",
    releaseScheduleNotFound: "Release schedule ekki fannst.",
    release: "Release:",
    released: "Released",
    remind: "Remind",
    remindMe: "Remind Mig",
    reminded: "Reminded",
    reminderEnabledYouWillBeNotified: "Reminder virkt! Þú mun vera notified þegar það releases.",
    reminderRemoved: "Reminder fjarlægt.",
    reminderTurnedOff: "Reminder turned off.",
    removeAttachedVideo: "Fjarlægja attached myndband",
    removeFromHistory: "Fjarlægja frá saga",
    removeFromHistory_2: "Fjarlægja frá Saga",
    removeLink: "Fjarlægja tengill",
    removeNewImage: "Fjarlægja nýtt mynd",
    removeOption: "Fjarlægja option",
    removedFromWatchHistory: "Fjarlægt frá horfa saga",
    removedFromWatchLater: "Fjarlægt frá Horfa Síðar",
    reply: "Svara",
    replyAdded: "Svara bætt við",
    replyToMessage: "Svara til skilaboð",
    replyingTo: "Replying til",
    reportCircle: "Tilkynna Hringur",
    reportMessage: "Tilkynna skilaboð",
    reportPost: "Tilkynna Færsla",
    repost: "Repost",
    repostPreview: "Repost preview",
    repostedToFeed: "Reposted til straumur!",
    requestDeclined: "Request declined.",
    requestNotFound: "Request ekki fannst.",
    requestToJoin: "Request til Ganga í",
    resetDraft: "Endurstilla drög",
    resetDraft_2: "Endurstilla Drög",
    resumeHistory: "Halda áfram Saga",
    rsvpCancelled: "RSVP cancelled.",
    rules1PerLine: "Reglur (1 per line)",
    saveChanges: "Vista Changes",
    saveChannelToCategory: "Vista rás til flokkur",
    saveChannelTo: "Vista rás til...",
    saveToWatchLater: "Vista til Horfa Síðar",
    savedOffline: "Vistað án nettengingar",
    savedPlaylistsArePrivate: "Vistað Spilunarlistar Eru Einka",
    savedTitles: "Vistað Titles",
    savedToWatchLater: "Vistað til Horfa Síðar",
    scheduleAsTimeCapsuleConfidentialUntil: "Schedule sem Tími Capsule (Confidential þar til unlock)",
    schedulePost: "Schedule færsla",
    scheduleRelease: "Schedule Release",
    scheduleWatchParty: "Schedule Horfa Partý",
    searchCategories: "Leita flokkar",
    searchCategories_2: "Leita flokkar...",
    searchCategory: "Leita flokkur",
    searchCircleNameOrTopic: "Leita hringur nafn eða #topic...",
    searchConversations: "Leita conversations",
    searchConversations_2: "Leita conversations...",
    searchInChat: "Leita í spjall",
    searchKurotubeVideosToAttach: "Leita KuroTúba myndbönd til attach...",
    searchMessagesOrVideoTitles: "Search messages or video titles...",
    searchNameOrUsername: "Leita nafn eða @notandanafn...",
    searchPosts: "Leita færslur",
    searchPostsOrTopics: "Leita færslur eða topics...",
    searchSeriesOrTag: "Leita þáttaröð eða #merki...",
    searchUsersToDm: "Leita notendur til DM...",
    searchVideoOrLanguage: "Leita myndband eða tungumál...",
    searchVideoTitle: "Search video title...",
    searchVideoTitlesOrCreatorsIn: "Search video titles or creators in history...",
    seasonNotFound: "Þáttaröð ekki fannst.",
    seasonTitleIsRequired: "Þáttaröð titill er nauðsynlegt.",
    seasonsArchiveWatchlist: "Seasons Geyma & Watchlist",
    selectAVideoForWatchParty: "Velja myndband fyrir Horfa Partý.",
    selectAtLeast1OtherMember: "Velja hjá minnst 1 annað meðlimur til búa til hópur spjall.",
    selectOrStartAChat: "Velja eða Byrja Spjall",
    selectVideo: "Velja myndband",
    sendMessage: "Senda skilaboð",
    sendRealTime1On1: "Senda real-tími 1-á-1 skilaboð eða búa til hópar af up til 50 meðlimir með KuroTúba myndband sharing.",
    sendRoomMessage: "Senda herbergi skilaboð",
    seriesCatalog: "Þáttaröð Catalog",
    seriesNotFound: "Þáttaröð ekki fannst.",
    seriesSpotlight: "Þáttaröð SPOTLIGHT",
    seriesTitleIsRequired: "Þáttaröð titill er nauðsynlegt.",
    seriesLevelDiscussionIsSeparateFrom: "Þáttaröð-level umræða er separate frá individual þáttur athugasemdir og danmaku.",
    shareAClipAnimeTheoryOr: "Deila brot, anime theory, eða þinn næsta uppfærsla...",
    shareAPreviewTheoryOrNext: "Deila preview, theory, eða næsta uppfærsla...",
    shareAnnouncementsProductionClipsOrQuestions: "Deila tilkynningar, production brot, eða spurningar...",
    shareLink: "Deila Tengill",
    shareMemoryCard: "Deila minni spjald",
    sharePost: "Deila færsla",
    shareTheoriesOrSeriesLevelReview: "Deila theories eða þáttaröð-level umsögn...",
    shareToDynamicPostsFeed: "Deila til Dynamic Færslur Straumur",
    shareVideoLink: "Deila Myndband Tengill",
    shareVideoToChatPost: "Deila Myndband til Spjall / Færsla",
    showAllCategories: "Sýna Allt Flokkar",
    showOrHideSceneStrip: "Sýna eða fela scene strip",
    shows: "Shows",
    signInToClaimRequests: "Sign í til claim requests.",
    signInToCreateAPlaylist: "Sign í til búa til spilunarlisti.",
    signInToCreateASubtitle: "Sign í til búa til texti/dubbing request.",
    signInToDiscussThisSeries: "Sign í til discuss þetta þáttaröð.",
    signInToEnableReleaseReminders: "Sign í til virkja release reminders.",
    signInToExportFollowedSeries: "Sign í til flytja út followed þáttaröð calendar.",
    signInToFollowThisSeries: "Sign í til fylgja þetta þáttaröð.",
    signInToLikePosts: "Sign í til líkar við færslur.",
    signInToManageYourWatchlist: "Sign í til manage þinn Watchlist",
    signInToMarkEpisodeProgress: "Sign í til mark þáttur progress.",
    signInToRateThisSeries: "Sign í til rate þetta þáttaröð.",
    signInToReviewContributions: "Sign í til umsögn contributions.",
    signInToSave: "Sign í til vista",
    signInToSaveToWatch: "Sign í til vista til Horfa Síðar",
    signInToSaveToYour: "Sign í til vista til þinn watchlist.",
    signInToSendVideosTo: "Sign í til senda myndbönd til direct eða hópur chats.",
    signInToSharePosts: "Sign í til deila færslur.",
    signInToUpvoteRequests: "Sign í til upvote requests.",
    signInToUpvote: "Sign í til upvote.",
    signInToViewFollowedChannels: "Sign Í til Skoða Followed Rásir",
    signInToVoteInPolls: "Sign í til atkvæði í kannanir.",
    signInToYourKurotubeAccount: "Sign í til þinn KuroTúba reikningur til senda direct skilaboð og ganga í real-tími hópur chats.",
    simulcastReleaseCalendar: "Simulcast Release Calendar",
    slowModeSeconds: "Hægt Mode (sekúndur)",
    sortBy: "Raða af",
    start1On1Chat: "Byrja 1-á-1 Spjall",
    startWatchingAnyVideoOrShort: "Byrja watching einhver myndband eða Stutt — þinn activity mun appear hægri hér.",
    startsAt: "Starts hjá",
    subProfileWithKidFriendlyContent: "Sub-prófíll með krakki-vingjarnlegur efni sía",
    submitTrack: "Submit Track",
    subscriptionOptions: "Áskrift options",
    subscriptionsExportedToOpml: "Áskriftir exported til OPML",
    subscriptionsFeed: "Áskriftir Straumur",
    subtitleDubbingQuestBoard: "Texti & Dubbing Quest Board",
    subtitleFileHasNoValidDialogue: "Texti skrá hefur nei valid dialogue cues.",
    subtitleFormatMustBeVttSrt: "Texti format verður vera.vtt,.srt, eða.ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Smella einhver highlighted dagsetning til inspect releases",
    tapCardForProfileFullCatalog: "Smella spjald fyrir prófíll & fullt catalog",
    targetEpisode: "Target Þáttur",
    targetUserNotFound: "Target notandi ekki fannst.",
    targetVideo: "Target Myndband",
    targetVideoNotFound: "Target myndband ekki fannst.",
    tellViewersAboutYourChannelAnd: "Segja áhorfendur um þinn rás og hlaða upp schedule...",
    the15MinutePostEditWindow: "15-mínúta færsla breyta window hefur útrunnið.",
    theAccountOwnerHasHiddenSaved: "reikningur owner hefur falið vistað spilunarlistar per þeirra persónuvernd preferences.",
    theChannelOwnerHasTemporarilyDisabled: "rás owner hefur temporarily óvirkt færslur frá fylgjendur.",
    theCreatorDisabledCommunityContributionsFor: "höfundur óvirkt samfélag contributions fyrir þetta myndband.",
    thisRequestHasAlreadyBeenFulfilled: "Þetta request hefur þegar verið fulfilled.",
    thisUserDoesNotAcceptIncoming: "Þetta notandi gerir ekki accept incoming skilaboð.",
    timeCapsule: "Tími Capsule",
    timeCapsuleMode: "Tími Capsule Mode",
    timeCapsuleUnlockTime: "Tími capsule unlock tími",
    timeCapsuleCommentContentIsLocked: "Tími-capsule athugasemd efni er locked þar til unlock tími.",
    today: "Í dag",
    toggleWatchlist: "Rofi Watchlist",
    tomorrow1200: "Á morgun 12:00",
    tonight1900: "Tonight 19:00",
    topComments: "Efst Athugasemdir",
    topRated: "Efst Rated",
    topic: "Topic",
    topicTag: "Topic Merki",
    totalEpisodes: "Samtals Þættir",
    trackType: "Track Slá inn",
    translateComment: "Translate athugasemd",
    tryChangingYourSearchKeywordsOr: "Reyna changing þinn leita leitarorð eða selecting \"Allt\"sía.",
    unableToOpenConversation: "Unable til opið conversation.",
    unableToOpenDmConversation: "Unable til opið DM conversation.",
    unclaim: "Unclaim",
    unfollow: "Hætta að fylgja",
    unfollowedSeries: "Unfollowed þáttaröð.",
    unsupportedFormatChoosePngJpgJpeg: "Unsupported format. Velja.png,.jpg,.jpeg,.heic, eða.gif",
    upTo9Images: "Up til 9 myndir",
    uploadImage: "Hlaða upp mynd",
    user: "Notandi",
    videoFeed: "Myndband Straumur",
    videoLinkCopied: "Myndband tengill afritað!",
    videoOptions: "Myndband options",
    videoRemovedFromWatchHistory: "Myndband fjarlægt frá horfa saga.",
    videoSentToNewChat: "Myndband sent til nýtt spjall!",
    videoSharedToConversation: "Myndband deilt til conversation!",
    videoSharedToDynamicPostsFeed: "Myndband deilt til Dynamic Færslur straumur!",
    videosYouSavedToWatchLater: "Myndbönd þú vistað til horfa síðar.",
    videosYouWatchWillAutomaticallyAppear: "Myndbönd þú horfa mun automatically appear hér.",
    viewChannel: "Skoða Rás →",
    viewFullWeeklySchedule: "Skoða Fullt Weekly Schedule",
    viewKurowrapped: "Skoða KuroWrapped",
    viewPlaylist: "Skoða spilunarlisti",
    viewPlaylistDetails: "Skoða spilunarlisti nánar",
    viewSeries: "Skoða Þáttaröð",
    viewVideo: "Skoða Myndband",
    viewVideoFeed: "Skoða Myndband Straumur",
    viewer: "áhorfandi",
    viewingFollowersList: "Viewing fylgjendur listi",
    visual: "Visual:",
    vote: "Atkvæði",
    votes: "atkvæði",
    votes_2: "Atkvæði",
    watchHistory: "Horfa Saga",
    watchHistoryIsEmpty: "Horfa saga er tómt",
    watchHistoryRecordingPaused: "Horfa saga upptaka í hléi.",
    watchHistoryRecordingResumed: "Horfa saga upptaka resumed.",
    watchParty: "Horfa Partý",
    watchPartyEventTitleIsRequired: "Horfa Partý viðburður titill er nauðsynlegt.",
    watchPartyScheduleCreated: "Horfa Partý schedule búið til!",
    watchSeries: "Horfa Þáttaröð",
    watching: "Watching",
    watchlist: "Watchlist",
    watchlistCompletion: "Watchlist Completion",
    watchlistStatus: "Watchlist staða",
    watchlistStatus_2: "Watchlist Staða",
    watchlistUpdated: "Watchlist uppfært",
    whenYouWatchAnimeCreateHighlight: "Þegar þú horfa anime, búa til highlight brot, eða unlock badges í dag, þau moments mun reappear á þetta dagsetning næsta ár.",
    wordFilterCommaSeparated: "Word Sía (comma-separated)",
    words: "words",
    writeAConfidentialMessageForThe: "Skrifa confidential skilaboð fyrir future...",
    writeAMessageOrAttachMedia: "Skrifa skilaboð eða attach media fyrsta.",
    writeAMessageAttachAnImage: "Skrifa skilaboð, attach mynd, eða velja myndband til senda.",
    writeAMessage: "Skrifa skilaboð...",
    writeAReply: "Skrifa svara...",
    writeYourPostContentFirst: "Skrifa þinn færsla efni fyrsta",
    yesterday: "Í gær",
    you: "Þú",
    youAreBannedFromThisCircle: "Þú eru bannaður frá þetta Hringur.",
    youAreNotAMemberOf: "Þú eru ekki meðlimur af þetta conversation.",
    youCannotBlockOrMuteYour: "Þú cannot loka á eða þagga þinn eiginn reikningur.",
    youCannotEditThisMessage: "Þú cannot breyta þetta skilaboð.",
    youCannotMessageYourOwnAccount: "Þú cannot skilaboð þinn eiginn reikningur.",
    youDoNotHavePermissionTo: "Þú gera ekki hafa leyfi til breyta þáttaröð owned af annar höfundur.",
    youHaveNotSubmittedAnyContributions: "Þú hafa ekki submitted einhver contributions ennþá.",
    youLeftTheCircle: "Þú vinstri Hringur.",
    yourAccountIsCurrentlyRestricted: "Þinn reikningur er currently takmarkað.",
    yourAccountIsSuspendedAndCannot: "Þinn reikningur er í bið og cannot perform social interactions.",
    yourCategory: "Þinn flokkur",
    yourCustomPlaylistsAndWatchLater: "Þinn sérsniðið spilunarlistar og Horfa Síðar collection.",
    yourRating110: "Þinn Einkunn (1–10)",
  },
  studio: {
    sfxDetected: "• [SFX] detected",
    speakerLabelsDetected: "• Hátalari labels detected",
    areAutoDetected: "eru sjálfvirkt-detected).",
    atOnce: "hjá einu sinni.",
    selectChannelVideo: "-- Velja Rás Myndband --",
    optional: "(Valfrjálst)",
    addEpisodeToSeason: "+ Bæta við Þáttur til Þáttaröð",
    addOption: "+ Bæta við Option",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Hlaupa WebRTC SFU: lágt-latency búa broadcasting straight frá myndavél með per-höfundur herbergi tokens.",
    msg_100Standard: "100 (Standard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Búa eða Livepeer Studio: ingests RTMP streams frá OBS/farsími apps og distributes HLS (.m3u8) URLs til KuroTúba spilari.",
    msg_250Strict: "250 (Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Meanwhile, nota Frumsýning feature above fyrir synchronized horfa parties með waiting herbergi og real búa spjall.",
    msg_30QuickTest: "30 (Fljótt Próf)",
    aRevokedApiKeyCannotBe: "revoked API key cannot vera rotated. Búa til nýtt key.",
    aRevokedWebhookCannotBeRe: "revoked webhook cannot vera re-virkt.",
    aBExperimentStarted: "/B experiment byrjað!",
    aBExperiments: "/B Experiments",
    aBExperimentsTitleThumbnail: "/B Experiments (Titill & Smámynd)",
    aVDurationDelta: "/V Duration Delta",
    accountSuspensionBan: "Reikningur Suspension (Ban)",
    activeEventsOnVideo: "Virkt Viðburðir á Myndband",
    activeThumbnailPreview: "Virkt smámynd preview",
    addCard: "Bæta við Spjald",
    addChapter: "Bæta við Chapter",
    addCharacterVoiceActorMusicLocation: "Bæta við character, rödd leikari, tónlist, location & trivia nánar á timeline",
    addDescription: "Bæta við lýsing",
    addDetails: "Bæta við nánar",
    addEndScreen: "Bæta við Enda Skjár",
    addEventToTimeline: "Bæta við Viðburður til Timeline",
    addFromGallery: "Bæta við frá gallery",
    addOption_2: "Bæta við Option",
    addRecordingLocationAndChooseA: "Bæta við upptaka location og velja KuroTúba flokkur svæði",
    addShortsAudio: "Bæta við Stuttmyndbönd Hljóð",
    addToPlaylist: "Bæta við til spilunarlisti",
    addVideoInfoTrivia: "Bæta við myndband upplýsingar & trivia",
    addVideoInteractions: "Bæta við myndband interactions",
    addWebhookSubscription: "Bæta við Webhook Áskrift",
    additionalEvidenceNoteOptional: "Additional Evidence Athugasemd (Valfrjálst)",
    adminOnly: "Admin aðeins.",
    ageRestriction18Only: "Age restriction (18+ aðeins)",
    aiContentDisclosed: "AI efni disclosed",
    allAlbums: "Allt plötur",
    allChannelVideos: "Allt Rás Myndbönd",
    allInteractionsDisabled: "Allt interactions óvirkt",
    allTime: "Allt Tími",
    allVisibility: "Allt Visibility",
    allowCamera: "Allow Myndavél",
    allowCameraAndMicrophoneAccessTo: "Allow myndavél og hljóðnemi aðgangur til byrja upptaka Stuttmyndbönd.",
    allowCameraAndMicrophoneSoLive: "Allow myndavél og hljóðnemi því Búa preview stays virkt.",
    allowEmbeddingEmbedOembed: "Allow Embedding (Fella inn & oEmbed)",
    allowOtherCreatorsToUseAudio: "Allow annað höfundar til nota hljóð eða brot fyrir Stuttmyndbönd remixes.",
    allowPartnerCreatorsToCollaborateAnd: "Allow félagi höfundar til collaborate og tengill þetta myndband.",
    allowReactionBarAndFloatingReactions: "Allow reaction bar og floating reactions along myndband timeline.",
    allowReactionDuets: "Allow Reaction Duets",
    allowTheDislikeFeedbackButtonTo: "Allow líkar ekki við endurgjöf hnappur til appear below spilari.",
    allowThisVideoToBeEmbedded: "Allow þetta myndband til vera embedded á external sites via chromeless fella inn, oEmbed, og RSS.",
    allowViewersToCapturePngWebp: "Allow áhorfendur til capture PNG/WebP frames eða taka upp stutt loops frá þetta myndband.",
    allowViewersToClip560s: "Allow áhorfendur til brot 5-60s segments til deila á Brot síða.",
    allowViewersToRecordSideBy: "Allow áhorfendur til taka upp hlið-af-hlið eða Picture-í-Picture reaction myndbönd með original source inneign.",
    allowViewersToSubmitCommunitySubtitles: "Allow áhorfendur til submit samfélag textar eða dubbing tracks fyrir þetta myndband.",
    allowViewersToWriteAndDiscuss: "Allow áhorfendur til skrifa og discuss í athugasemdir kafli.",
    alreadyLiveAiredNow: "Þegar Búa / Aired Núna",
    alteredOrSyntheticAiContent: "Altered eða synthetic AI efni",
    alternativeVideoResolution: "Alternative myndband upplausn",
    alternativeVideoTrackLabel: "Alternative myndband track merki",
    anAiUsageDisclosureLabelWill: "AI Usage disclosure merki mun vera attached til myndband nánar.",
    anIssueOccurredWhileLoadingThe: "issue occurred á meðan hleður KuroTúba Studio spjald.",
    analyticsTimeRange: "Analytics tími range",
    analyzingVideo: "Analyzing myndband...",
    anyoneCanDiscover: "Anyone getur discover",
    apiWebhookUsageMetricsLiveData: "API & Webhook Usage Metrics (Búa Gögn)",
    apiKeyCreatedSaveItNow: "API key búið til. Vista það núna vegna þess að það er aðeins sýnt einu sinni.",
    apiKeyName: "API Key Nafn",
    apiKeyNameCannotBeEmpty: "API key nafn cannot vera tómt.",
    apiKeyNotFoundOrDoes: "API key ekki fannst eða gerir ekki belong til þú.",
    apiKeyPermanentlyRevoked: "API key permanently revoked.",
    apiKeyRotatedThePreviousKey: "API key rotated. fyrri key var deactivated immediately.",
    appealApproved: "Appeal Samþykkt",
    appealReason: "Appeal Reason",
    appealReasonIsRequired: "Appeal reason er nauðsynlegt.",
    appealRecordNotFound: "Appeal taka upp ekki fannst.",
    appealSentToAdminModerationTeam: "Appeal sent til Admin moderation lið",
    appears: "Appears",
    applyVisibility: "Apply Visibility",
    applyWinner: "Apply Winner",
    approvePublishCard: "Approve & Publish Spjald",
    approveShow: "Approve & sýna",
    asset: "Asset:",
    attachYourChannelVideoOptional: "Attach Þinn Rás Myndband (valfrjálst)",
    attributes: "Attributes",
    audience: "Áhorfendur",
    audienceRetentionCurvePerSecond: "Áhorfendur Retention Curve (Per Sekúnda)",
    audioDescriptionAd: "Hljóð Lýsing (AD)",
    audioDescriptionAdTracksMustBe: "Hljóð Lýsing (AD) tracks verður vera af slá inn hljóð.",
    audioDubbingInstrumentalTrack: "Hljóð Dubbing / Instrumental Track",
    audioDubbingLanguage: "Hljóð dubbing tungumál",
    audioDubbingTracks: "Hljóð Dubbing Tracks",
    audioSyncOffsetMilliseconds: "Hljóð samstilla offset milliseconds",
    audioTrackLabel: "Hljóð track merki",
    audioTrackLabelEGEnglish: "Hljóð track merki (e.g., English Dub / Hljóð Lýsing)",
    audio: "Hljóð:",
    auditHistory: "Audit Saga",
    authenticationScopes: "Authentication & Scopes",
    authenticationIsRequiredToManageThe: "Authentication er nauðsynlegt til manage Höfundur API.",
    autoSelectTimerSeconds: "Sjálfvirkt-Velja Timer (Sekúndur)",
    avgLatency: "Avg Latency",
    avgViews: "avg áhorf",
    avgWatch: "Avg Horfa:",
    back1Second: "Til baka 1 sekúnda",
    backFromDescription: "Til baka frá lýsing",
    backToStudioCameraGallery: "Til baka til Studio Myndavél & Gallery",
    backdrop: "Backdrop",
    bearerApiKeyForEndpointTest: "Bearer API Key fyrir endpoint próf",
    bestPublishingHours: "Best Publishing Klukkustundir",
    blockDanmakuSender: "Loka á danmaku sender",
    blockUser: "Loka á Notandi",
    brandSponsorPartnerNameOptional: "Brand / Sponsor Félagi Nafn (Valfrjálst)",
    broadcastPremiereDetails: "Útsending & Frumsýning Nánar",
    broadcastTitle: "Útsending Titill",
    broadcastTitleCannotBeEmpty: "Útsending titill cannot vera tómt.",
    broadcastVisibility: "Útsending Visibility",
    browserWebviewWebrtcSupport: "Vafri/WebView WebRTC Stuðningur:",
    bulkChangeVisibility: "Bulk breyta visibility",
    bulkChangeZone: "Bulk breyta svæði",
    by: "Af",
    calloutText: "Callout text",
    calls: "calls",
    cameraHidden: "Myndavél falið",
    cameraIsNotReadyEnableCamera: "Myndavél er ekki tilbúið. Virkja myndavél leyfi til taka upp.",
    camera: "Myndavél:",
    cancelCheck: "Hætta við Check",
    cancelEdit: "Hætta við Breyta",
    cancelTimer: "Hætta við Timer",
    cannotRotateTheSecretOnA: "Cannot rotate leynilegt á revoked webhook.",
    cardTargetVideo: "Spjald target myndband",
    cardsEndScreens: "Cards & Enda Screens",
    changeSchedule: "Breyta Schedule",
    channelAnalytics: "Rás Analytics",
    chapter: "Chapter",
    chapterEditorTimeline: "Chapter Editor (Timeline)",
    chapterMarker: "Chapter marker",
    chapterName: "Chapter nafn",
    chapterTitle: "Chapter titill",
    checkCancelledYouCanRetryAnytime: "Check cancelled. Þú getur reyna aftur anytime án losing drög changes.",
    checkVideoQualityBeforePublishing: "Check myndband gæði áður en publishing",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Checks metadata, smámynd, texti overlap/hraði, dökkt myndband frames, og hljóð levels á-tæki áður en publishing. Aðeins critical issues loka á publishing; einka drafts getur alltaf vera vistað.",
    choiceOptions24Options: "Choice Options (2–4 options)",
    chooseARecordingLimitFrom15: "Velja upptaka limit frá 15 til 180 sekúndur",
    chooseAVideoFrameOrUpload: "Velja myndband frame eða hlaða upp sérsniðið mynd",
    chooseFileFromDevice: "Velja skrá frá tæki...",
    chooseMp3AudioFromDevice: "Velja MP3 / Hljóð frá Tæki",
    chunkedUploadQueue: "Chunked Hlaða upp Queue",
    cleanChannelStatus: "Clean Rás Staða",
    clearLanguageSearch: "Skýrt tungumál leita",
    clearLocation: "Skýrt Location",
    clicks: "Clicks:",
    clipLinkCopied: "Brot tengill afritað!",
    clipPublished: "Brot published!",
    clipTitle: "Brot Titill",
    closeAudioPicker: "Loka hljóð picker",
    closeBroadcastDetails: "Loka Útsending Nánar",
    closeDurationModal: "Loka duration modal",
    closeKurotubeStudio: "Loka KuroTúba Studio",
    closeLiveBroadcast: "Loka Búa Útsending",
    closeLiveModal: "Loka búa modal",
    closePost: "Loka Færsla",
    closeShortsCamera: "Loka Stuttmyndbönd Myndavél",
    collaboration: "Collaboration",
    collaborationCommentsClipsReactionDuetRemix: "Collaboration, Athugasemdir, Brot, Reaction Duet, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated merki (Anime, Action...)",
    commentModerationUpdated: "Athugasemd moderation uppfært",
    comments: "athugasemdir",
    comments_2: "Athugasemdir",
    community: "Samfélag",
    communityViewerPermissions: "Samfélag & Áhorfandi Leyfi",
    communityContributionReviewQueue: "Samfélag Contribution Umsögn Queue",
    communityContributionsSubDub: "Samfélag Contributions (Sub & Dub)",
    communityGuidelinesViolation: "Samfélag leiðbeiningar violation",
    communityPostPublished: "Samfélag færsla published",
    communityPostPublished_2: "Samfélag færsla published!",
    confirmReject: "Staðfesta Reject",
    connectingDeviceCamera: "Connecting tæki myndavél...",
    connectingLiveCamera: "Connecting Búa myndavél...",
    contentIsIntendedForGeneralAudiences: "Efni er intended fyrir almennt audiences, unglingar, eða fullorðnir.",
    contributionRejectedWithReasonSentTo: "Contribution hafnað með reason sent til submitter.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Control hver getur sjá þetta myndband",
    copiedToClipboard: "Afritað til clipboard",
    copy: "Afrita",
    copyClipLink: "Afrita Brot Tengill",
    copyCurl: "Afrita cURL",
    copyTheLinkAboveManually: "Afrita tengill above manually.",
    correct: "Correct",
    couldNotDecodeInThisBrowser: "Gæti ekki decode í þetta vafri",
    coverImageUrl: "Forsíða mynd URL",
    createATitleTypeToMention: "Búa til titill (slá inn @ til mention rás)",
    createAVertical916Upload: "Búa til vertical 9:16 hlaða upp",
    createClip: "Búa til Brot",
    createClip560s: "Búa til Brot (5–60s)",
    createCommunityPost: "Búa til Samfélag Færsla",
    createNewApiKey: "Búa til Nýtt API Key",
    createNewPlaylist: "Búa til Nýtt Spilunarlisti",
    createNewSeries: "Búa til Nýtt Þáttaröð",
    createPost: "Búa til Færsla",
    creating: "Creating...",
    creatorApiRestEndpointTester: "Höfundur API Hvíla Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Höfundur API, Webhooks & Integration Analytics",
    creatorChannelNotFoundForThis: "Höfundur rás ekki fannst fyrir þetta reikningur.",
    creatorOriginalWork: "Höfundur Original Vinna",
    creatorStudioMenu: "Höfundur Studio Valmynd",
    critical: "Critical",
    criticalIssuesFoundDuringPreFlight: "Critical issues fannst meðan á Pre-Flight QA check.",
    customThumbnailPngJpgWebp: "Sérsniðið smámynd (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku moderation uppfært",
    decisionPointBranch: "Decision Point (Branch)",
    decisionTypeToAppeal: "Decision Slá inn til Appeal",
    declarePaidSponsorshipsOrBrandPartnerships: "Declare greitt sponsorships eða brand partnerships",
    defaultPublicationZone: "Sjálfgefið Publication Svæði",
    deleteCard: "Eyða spjald",
    deleteChapter: "Eyða chapter",
    deleteCommunityPost: "Eyða samfélag færsla",
    deleteEndScreen: "Eyða enda skjár",
    deletePlaylist: "Eyða spilunarlisti",
    deletePost: "Eyða færsla",
    deleteSelected: "Eyða Valið",
    deleteSeries: "Eyða Þáttaröð",
    deleteVideo: "Eyða myndband",
    delta: "Delta",
    devicePhoto: "Tæki Mynd",
    directViewersToOtherEpisodesOr: "Direct áhorfendur til annað þættir eða myndbönd á þinn rás",
    disableC: "Slökkva C",
    displayFloatingLiveCommentsDirectlyOver: "Display floating búa athugasemdir directly yfir myndband spilari.",
    doNotAttachAVideo: "Gera ekki attach myndband",
    doesNotMeetTrackQualityStandards: "Gerir ekki hafa track gæði standards.",
    donTShowThisVideoTo: "Don't sýna þetta myndband til áhorfendur undir 18.",
    draft: "Drög",
    draftHidden: "Drög (Falið)",
    draftSaved: "Drög vistað",
    dragClipEnd: "Drag brot enda",
    dragClipStart: "Drag brot byrja",
    dragTheScrubberToPreviewLyrics: "Drag scrubber til preview lyrics timing...",
    dubbedAlternativeVersion: "Dubbed / Alternative Version",
    eGOriginalWorkLicensePermission: "e.g. original vinna license leyfi eða brot context",
    edit: "Breyta",
    editApprove: "Breyta & Approve",
    editApproveXRaySuggestion: "Breyta & Approve X-Ray Tillaga",
    editTracks: "Breyta & Tracks",
    editStreamDetails: "Breyta streymi nánar",
    editThumbnail: "Breyta smámynd",
    editVideoThumbnail: "Breyta myndband smámynd",
    editXRayCard: "Breyta X-Ray Spjald",
    effects: "Effects",
    enableADisclosureLabelIfVisuals: "Virkja disclosure merki ef visuals, voices, eða realistic scenes voru generated using AI.",
    enableCameraMicrophone: "Virkja Myndavél & Hljóðnemi",
    enableIfTheVideoCoversPlot: "Virkja ef myndband covers plot endings; áhorfendur með Spoiler Guard virkt mun fá viðvörun áður en seeing previews/athugasemdir.",
    end: "Enda",
    endScreenTargetVideo: "Enda skjár target myndband",
    endScreens: "Enda Screens",
    endpointsCopyExamples: "Endpoints & Afrita Examples",
    enterAtLeast2PollOptions: "Slá inn hjá minnst 2 könnun options.",
    enterBroadcastOrPremiereTitle: "Slá inn útsending eða Frumsýning titill...",
    episodeAddedToSeason: "Þáttur bætt við til þáttaröð!",
    episodeTitle: "Þáttur Titill",
    errorsRateLimit: "Errors / Rate Limit",
    eventType: "Viðburður Slá inn",
    events: "Viðburðir:",
    exampleEpicClimaxBattleMoment: "Example: Epic climax battle moment!",
    exampleNewEpisodeQACasual: "Example: Nýtt Þáttur Q&, Casual Spjall...",
    exampleStudioAnimediaId: "Example: Studio Animedia ID",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Explain af hverju þetta moderation decision ætti vera reconsidered...",
    failedToAddEpisode: "Mistókst til bæta við þáttur.",
    failedToAddSeason: "Mistókst til bæta við þáttaröð.",
    failedToApplyBulkAction: "Mistókst til apply bulk action.",
    failedToApplyWinner: "Mistókst til apply winner.",
    failedToApproveContribution: "Mistókst til approve contribution.",
    failedToCopyText: "Mistókst til afrita text.",
    failedToCreateApiKey: "Mistókst til búa til API key.",
    failedToCreateClip: "Mistókst til búa til brot.",
    failedToCreatePlaylist: "Mistókst til búa til spilunarlisti.",
    failedToCreateSeries: "Mistókst til búa til þáttaröð.",
    failedToCreateWebhook: "Mistókst til búa til webhook.",
    failedToDeletePlaylist: "Mistókst til eyða spilunarlisti.",
    failedToDeletePost: "Mistókst til eyða færsla.",
    failedToDeleteSeries: "Mistókst til eyða þáttaröð.",
    failedToDeleteTrack: "Mistókst til eyða track.",
    failedToDeleteXRayCard: "Mistókst til eyða X-Ray spjald.",
    failedToGenerateAiSubtitles: "Mistókst til generate AI textar.",
    failedToImportShortVideo: "Mistókst til flytja inn Stutt myndband.",
    failedToLoadStudioApiData: "Mistókst til load Studio API gögn.",
    failedToLoadStudioManagementData: "Mistókst til load studio management gögn.",
    failedToModerateComment: "Mistókst til moderate athugasemd.",
    failedToModerateDanmaku: "Mistókst til moderate danmaku.",
    failedToPrepareVideoDraft: "Mistókst til prepare myndband drög.",
    failedToProcessGalleryVideo: "Mistókst til process gallery myndband.",
    failedToProcessSuggestion: "Mistókst til process tillaga.",
    failedToProcessXRaySuggestion: "Mistókst til process X-Ray tillaga.",
    failedToPublishPost: "Mistókst til publish færsla.",
    failedToReachWebhookEndpointCheck: "Mistókst til reach webhook endpoint (check CORS / server connectivity).",
    failedToReadVideoFileMetadata: "Mistókst til lesa myndband skrá metadata.",
    failedToRejectContribution: "Mistókst til reject contribution.",
    failedToReorderCards: "Mistókst til reorder cards.",
    failedToRevokeApiKey: "Mistókst til revoke API key.",
    failedToRevokeWebhook: "Mistókst til revoke webhook.",
    failedToRollbackToBaseline: "Mistókst til rollback til baseline.",
    failedToRotateApiKey: "Mistókst til rotate API key.",
    failedToRotateWebhookSecret: "Mistókst til rotate webhook leynilegt.",
    failedToRunPreFlightQa: "Mistókst til hlaupa Pre-Flight QA media analysis.",
    failedToSaveABExperiment: "Mistókst til vista /B experiment.",
    failedToSaveInteractiveEvent: "Mistókst til vista interactive viðburður.",
    failedToSaveLyrics: "Mistókst til vista lyrics.",
    failedToSaveReleaseSchedule: "Mistókst til vista release schedule.",
    failedToSaveShortRecording: "Mistókst til vista Stutt upptaka.",
    failedToSaveVideoChanges: "Mistókst til vista myndband changes.",
    failedToSaveXRayCard: "Mistókst til vista X-Ray spjald.",
    failedToSaveXRayEdit: "Mistókst til vista X-Ray breyta.",
    failedToSubmitAppeal: "Mistókst til submit appeal.",
    failedToTriggerWebhookEvent: "Mistókst til trigger webhook viðburður.",
    failedToUpdateExperimentStatus: "Mistókst til uppfærsla experiment staða.",
    failedToUpdateStatus: "Mistókst til uppfærsla staða.",
    failedToUpdateWebhookStatus: "Mistókst til uppfærsla webhook staða.",
    failedToUploadTrack: "Mistókst til hlaða upp track.",
    failedToUploadVideoFile: "Mistókst til hlaða upp myndband skrá.",
    filterAnalyticsVideo: "Sía analytics myndband",
    filterAttachedTracksList: "Sía attached tracks listi",
    filterLanguages: "Sía tungumál...",
    filterThumbnailTranslationsList: "Sía smámynd translations listi",
    filterTracks: "Sía tracks...",
    filterVideoType: "Sía myndband slá inn",
    filterVisibility: "Sía visibility",
    filters: "Síur",
    fixSuggestion: "Fix tillaga:",
    flip: "Flip",
    forward1Second: "Áframsenda 1 sekúnda",
    frameLoopCapture: "Frame & Lykkja Capture",
    frameSamplingUnsupportedCorsBlocked: "Frame sampling unsupported / CORS lokað á",
    generatingThumbnailSprite: "Generating smámynd & sprite...",
    goLive: "Fara Búa",
    h: "h",
    heart: "Heart",
    hidden: "Falið",
    hideDraft: "Fela drög",
    homeCardPreview: "Heim Spjald Preview",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Ég hafa reviewed non-critical viðvaranir below og ennþá vilja til allow publishing þetta myndband.",
    importLrcVttFileToPreview: "Flytja inn.LRC /.VTT Skrá til Preview",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "Í client WebView/SPA mode, HTTP Færsla deliveries til external endpoints nota direct fetch og eru subject til destination endpoint CORS stefna. Í Cloud Functions deployments, deliveries hlaupa server-til-server án CORS limits.",
    inVideoCards: "Í-Myndband Cards",
    indonesianDubbing: "Indonesian Dubbing",
    integrationNameEGObsAutomation: "Integration nafn (e.g. OBS Automation)",
    interactiveEventSaved: "Interactive viðburður vistað!",
    interactiveTimelineEditor: "Interactive Timeline Editor",
    interactiveVideoBranchingQuizPoll: "Interactive Myndband (Branching, Próf, Könnun)",
    interactiveVideoAnalytics: "Interactive Myndband Analytics",
    intro: "Intro",
    invalidFile: "Invalid skrá.",
    invalidShortVideoFormat: "Invalid Stutt myndband format.",
    isThisVideoMadeForKids: "Er þetta myndband made fyrir krakkar? (Nauðsynlegt)",
    issueApiKey: "Issue API Key",
    jumpSec: "Hoppa (sec)",
    kuroAnalytics: "Kuro Analytics",
    kurotubeCreator: "KuroTúba Höfundur",
    kurotubeCreatorChannel: "KuroTúba höfundur rás.",
    kurotubeGuest: "KuroTúba Guest",
    kurotubeStudioEncounteredAnError: "KuroTúba Studio Encountered Villa",
    kurotubeStudioManagementTools: "KuroTúba Studio Management Tools",
    kurotubeStudioModes: "KuroTúba Studio Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTúba Studio aðeins displays real metrics frá þinn áhorf, horfa tími, athugasemdir, og áskriftir. Hlaða upp og horfa þinn myndbönd til byrja upptaka telemetry.",
    kurotubeZoneCategory: "KuroTúba Svæði / Flokkur",
    last30Days: "Síðasta 30 Dagar",
    last7Days: "Síðasta 7 Dagar",
    last90Days: "Síðasta 90 Dagar",
    lastUsed: "Síðasta used:",
    licenseDistributionRights: "License & Distribution Rights",
    lighting: "Lighting",
    likes: "líkar við",
    limit: "Limit",
    liveAudio: "Búa Hljóð",
    liveInteractionModerationSyncedSettings: "Búa Interaction & Moderation (Samstillt Stillingar)",
    liveReadinessPremiereSchedule: "Búa Readiness & Frumsýning Schedule",
    liveStreamingStatus: "Búa Streymi Staða",
    liveTelemetryStatisticalVerdict: "Búa Telemetry & Statistical Verdict",
    location: "Location",
    locationContentZone: "Location & Efni Svæði",
    locationZone: "Location • Svæði",
    lyricsJapanese: "Lyrics (Japanese)",
    lyricsContentOrFileIsEmpty: "Lyrics efni eða skrá er tómt.",
    lyricsLabelEGRomajiEnglish: "Lyrics merki (e.g., Romaji + English Þýðing)",
    lyricsLanguage: "Lyrics tungumál",
    lyricsTrackLabel: "Lyrics track merki",
    madeForKids: "Made fyrir Krakkar",
    madeSpecificallyForKids: "Made specifically fyrir Krakkar",
    mainThumbnail: "Main Smámynd",
    manageContentPlaylists: "Manage Efni & Spilunarlistar",
    manageInteractionsCollaboration: "Manage Interactions & Collaboration",
    manageSha256HashedApiKeys: "Manage SHA-256 hashed API keys, rate-limited Hvíla endpoints, og HMAC-SHA256 signed webhooks.",
    manageStudio: "Manage Studio",
    markAsInstrumentalTrackFor1: "Mark sem Instrumental Track (fyrir 1-smella Karaoke mode)",
    markAsSpoilerFollowsSpoilerGuard: "Mark sem Spoiler (follows Spoiler Guard reglur)",
    markClipAsSpoiler: "Mark Brot sem Spoiler",
    markThisVideoAsGreatFor: "Mark þetta myndband sem frábært fyrir tungumál practice með Læra Mode, texti vocab capture & line looping.",
    markVideoAsSpoilerHeavy: "Mark Myndband sem Spoiler Þungt",
    max3ThumbnailVariants2Title: "Max 3 smámynd variants & 2 titill variants • 95% Z-próf significance + retention guardrail",
    maxRetries: "Max retries:",
    mediaMetadataCheckBeforePublishing: "Media & metadata check áður en publishing",
    mentionChannel: "Mention rás",
    messageCannotBeEmpty: "Skilaboð cannot vera tómt.",
    mic: "Mic",
    microphoneMuted: "Hljóðnemi þaggað",
    minSamplesVariant: "Min Samples/Variant:",
    moderationWarning: "Moderation Viðvörun",
    more: "Meira",
    moveDown: "Hreyfa down",
    moveUp: "Hreyfa up",
    moveZone: "Hreyfa Svæði",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, eða MKV • Automatically opens Bæta við nánar skjár",
    multiPartSeries: "Multi-Part Þáttaröð",
    mute: "Þagga",
    muted: "Þaggað",
    myVideoContainsPaidPromotion: "Minn myndband contains greitt promotion",
    newApiKeyShownOnceOnly: "Nýtt API Key (Sýnt Einu sinni Aðeins)",
    newEpisodeDraftViaApi: "Nýtt Þáttur Drög via API",
    newPlaylistName: "Nýtt spilunarlisti nafn",
    newPlaylistVisibility: "Nýtt spilunarlisti visibility",
    newSeries: "Nýtt Þáttaröð",
    newShort: "Nýtt Stutt",
    newUpdateFromKurotubeStudio: "Nýtt uppfærsla frá KuroTúba Studio!",
    newUpload: "Nýtt Hlaða upp",
    newUploadsAndInteractionsAreDisabled: "Nýtt upphleðslur og interactions eru óvirkt þar til Admin approves þinn appeal.",
    newVideo: "Nýtt Myndband",
    noActiveABExperimentsYet: "Nei virkt /B experiments ennþá. Opið myndband editor í Minn Myndbönd til byrja variant testing.",
    noApiKeysYetCreateYour: "Nei API keys ennþá. Búa til þinn fyrsta key above til aðgangur Höfundur Hvíla endpoints.",
    noChaptersYetClickAddChapter: "Nei chapters ennþá. Smella Bæta við Chapter til split myndband segments.",
    noCommentsOnYourVideosYet: "Nei athugasemdir á þinn myndbönd ennþá.",
    noCommunityPostsForYourChannel: "Nei samfélag færslur fyrir þinn rás ennþá.",
    noCommunityXRaySuggestionsAwaiting: "Nei samfélag X-Ray tillögur awaiting umsögn.",
    noCompletePlaybackSessionsYetTo: "Nei klára spilun sessions ennþá til build retention curve. Horfa einn af þinn myndbönd á Horfa síða fyrir fáir sekúndur til taka upp real samples.",
    noDanmakuOnYourVideosYet: "Nei danmaku á þinn myndbönd ennþá.",
    noEndScreenVideoRecommendationsYet: "Nei enda skjár myndband recommendations ennþá.",
    noIncomingContributionsForYourVideos: "Nei incoming contributions fyrir þinn myndbönd ennþá.",
    noInteractiveCardsScheduledAtAny: "Nei interactive cards scheduled hjá einhver timestamp ennþá.",
    noInteractiveEventsDecisionQuizPoll: "Nei interactive viðburðir (Decision/Próf/Könnun) eða áhorfandi responses tekið upp ennþá.",
    noInteractiveEventsYet: "Nei interactive viðburðir ennþá.",
    noMatchingChannelsFound: "Nei matching rásir fannst.",
    noPlaylistsYetCreateYourFirst: "Nei spilunarlistar ennþá. Búa til þinn fyrsta spilunarlisti below.",
    noPremiereSchedulesYet: "Nei Frumsýning Schedules Ennþá",
    noRealAnalyticsDataYet: "Nei Real Analytics Gögn Ennþá",
    noSavedPlaylistsYet: "Nei vistað spilunarlistar ennþá.",
    noSessionRecordsInThisCategory: "Nei session records í þetta flokkur ennþá.",
    noValidLyricsTimestampsFoundUse: "Nei valid lyrics timestamps fannst (nota LRC [mm:ss.xx] eða VTT format).",
    noValidSubtitleTimeCuesFound: "Nei valid texti tími cues fannst (supports VTT, SRT, ASS).",
    noVideosInThisFilter: "Nei Myndbönd í Þetta Sía",
    noVideosOnThisChannelYet: "Nei myndbönd á þetta rás ennþá",
    noWebhookEventDeliveriesYet: "Nei webhook viðburður deliveries ennþá.",
    noXRayCardSuggestionsSubmitted: "Nei X-Ray Spjald tillögur submitted fyrir þinn myndbönd ennþá.",
    noXRayCardsForThis: "Nei X-Ray cards fyrir þetta myndband ennþá.",
    noItIsNotMadeFor: "Nei, það er ekki made fyrir krakkar",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 verification",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-critical viðvaranir acknowledged. Myndband er tilbúið til publish.",
    officialAnimatedSeries: "Official animated þáttaröð.",
    on: "Á",
    onlyAdminsOrModeratorsCanExecute: "Aðeins Admins eða Moderators getur execute moderation actions.",
    onlyAdminsOrModeratorsCanProcess: "Aðeins Admins eða Moderators getur process appeals.",
    onlyTheSha256HashIs: "Aðeins SHA-256 hash er stored í database. Rotate key ef lost.",
    openAnyVideoInTheContent: "Opið einhver myndband í Efni eða Breyta & Tracks flipi, þá set Visibility til Scheduled / Frumsýning.",
    openQa: "Opið QA",
    openWaitingRoom: "Opið Waiting Herbergi",
    option: "Option",
    optionalImageUrlHttpsOr: "Valfrjáls myndslóð (https://... eða ./...)",
    optionalLinkHttpsOrWatch: "Valfrjáls tengill (https://... eða /watch/...)",
    orient: "Orient",
    originalVideoLanguage: "Original Myndband Tungumál",
    paidPromotionBrand: "Greitt promotion & brand",
    pasteYourBearerApiKeyKrt: "Líma þinn Bearer API key (krt_búa_...)",
    pathsCompleted: "paths klárað",
    pause: "Gera hlé",
    paused: "Í hléi",
    percentageOfViewersRetainedUpTo: "Percentage af áhorfendur retained up til hver timestamp based á real spilun samples.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & certain features mun vera takmarkað fyrir barn öryggi.",
    pick: "Velja",
    pickAQuickPhotoOrUpload: "Velja fljótt mynd eða hlaða upp frá gallery:",
    pickDeviceVideo: "Velja Tæki Myndband",
    pickVideoFromGalleryDeviceStorage: "Velja myndband frá gallery / tæki geymsla",
    playlistCreated: "Spilunarlisti búið til",
    playlistDeleted: "Spilunarlisti eytt",
    playlistNameEGEpisodes1: "Spilunarlisti nafn (e.g. Þættir 1-12 Collection)",
    playlistNameEGFavoriteAnime: "Spilunarlisti nafn (e.g., Favorite Anime 2026)",
    playlistTitleCannotBeEmpty: "Spilunarlisti titill cannot vera tómt.",
    playlistVisibility: "Spilunarlisti visibility",
    pleaseSignInFirstToAccess: "Vinsamlegast sign í fyrsta til aðgangur KuroTúba Studio.",
    pleaseWriteYourAppealReasonFirst: "Vinsamlegast skrifa þinn appeal reason fyrsta.",
    poll: "Könnun",
    pollOptions: "Könnun Options",
    popularChoicePaths: "Vinsæll Choice Paths:",
    post: "Færsla",
    postAttachment: "Færsla attachment",
    postDeleted: "Færsla eytt",
    practice: "Practice",
    practiceMode: "PRACTICE MODE",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analysis cancelled. Myndband drög stays öruggt.",
    preFlightQaCompletedWithSome: "Pre-Flight QA klárað með nokkur non-critical viðvaranir.",
    preFlightQaReady: "Pre-Flight QA Tilbúið",
    prePublishPreFlightQa: "Pre-Publish Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Frumsýning myndbönd feature countdown waiting herbergi og real-tími búa spjall áður en spilun begins.",
    premieresScheduledReleases: "Premieres & Scheduled Releases",
    preparingAddDetailsScreen: "Preparing Bæta við nánar skjár...",
    preparingThumbnails: "Preparing thumbnails...",
    preview: "Preview",
    previewFrom: "Preview frá",
    primaryThumbnailDefault: "Primary Smámynd (Sjálfgefið)",
    private: "Einka",
    privateVideoDraftTitle: "Einka myndband drög titill",
    privateDraft: "einka/drög",
    proposer: "Proposer:",
    public: "opinbert",
    public_2: "Opinbert",
    publicCommunityCircleFeed: "Opinbert • Samfélag & Hringur Straumur",
    publishClip: "Publish Brot",
    publishPost: "Publish Færsla",
    publishVideosToCompareReleaseHour: "Publish myndbönd til compare release klukkustund performance.",
    published: "Published",
    publishing: "Publishing...",
    qaReportIsStaleReRun: "QA tilkynna er stale • Re-hlaupa áður en publishing",
    questionOrInteractiveChoicePrompt: "Spurning eða interactive choice prompt...",
    queueHistory: "Queue & Saga",
    quizAccuracy: "Próf Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Próf svara explanation sýnt eftir áhorfandi svör...",
    quotaOnDeviceProcessing: "Quota & Á-Tæki Processing",
    range: "range",
    range15180Seconds: "range 15–180 sekúndur",
    rateLimitErrorSchemaWebhookHmac: "Rate Limit, Villa Schema & Webhook HMAC Verification",
    reRunQa: "Re-hlaupa QA",
    readyToEditDetails: "Tilbúið til breyta nánar",
    readyToSaveOnUploadSave: "Tilbúið til vista á Hlaða upp/Vista",
    realMultiViewerLiveStreamingIs: "Real multi-áhorfandi búa streymi er ekki simulated eða faked í þetta heimabyggð WebView environment vegna þess að RTMP/HLS eða WebRTC broadcasting requires external ingest server og SFU/CDN.",
    realTimeAnalytics: "Real-Tími Analytics",
    realTimeDanmaku: "Real-Tími Danmaku",
    realTimeTimelineReactions: "Real-Tími Timeline Reactions",
    reason: "Reason:",
    recentContent: "Nýlegur Efni",
    recommendedProductionIntegrationOptions: "Recommended Production Integration Options:",
    recordingOutputIsEmptyMakeSure: "Upptaka output er tómt. Gera auðvitað myndavél er virkt eða flytja inn myndband frá gallery.",
    redeliverySucceeded: "Redelivery succeeded!",
    refreshAnalytics: "Endurhlaða analytics",
    regardlessOfYourLocationYouAre: "Regardless af þinn location, þú eru legally nauðsynlegt til comply með Children's Á netinu Persónuvernd Vernd Act (COPPA) & KuroTúba Samfélag Leiðbeiningar.",
    regardlessOfYourLocationYouRe: "Regardless af þinn location, you're legally nauðsynlegt til comply með Children's Á netinu Persónuvernd Vernd Act (COPPA). Segja okkur whether þinn efni er made fyrir krakkar.",
    regularVideo: "Regular Myndband",
    releaseScheduleAddedToCalendar: "Release schedule bætt við til Calendar!",
    reload: "Endurhlaða",
    reloadStudio: "Endurhlaða Studio",
    remixCreation: "Remix creation",
    removeAudio: "Fjarlægja Hljóð",
    removeFromQueue: "Fjarlægja frá queue",
    removeImage: "Fjarlægja mynd",
    removePoll: "Fjarlægja Könnun",
    replace: "Replace",
    reportNotFound: "Tilkynna ekki fannst.",
    reselectFile: "Reselect skrá",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Restrict certain spjall features per COPPA stefna",
    resume: "Halda áfram",
    retouch: "Retouch",
    retry: "Reyna aftur",
    retryFailed: "Reyna aftur mistókst.",
    retryAfterWaitSecondsWhenHttp: "Reyna aftur-Eftir: Bíða sekúndur þegar HTTP 429 RATE_LIMITED er returned",
    reviewCommunitySubtitlesDubbingAndX: "Umsögn samfélag textar, dubbing, og X-Ray Upplýsingar Spjald tillögur áður en publishing til horfa síða.",
    reviewerNote: "Reviewer Athugasemd:",
    revoked: "Revoked",
    rollbackBaseline: "Rollback Baseline",
    rotate: "Rotate",
    rotateSecret: "Rotate Leynilegt",
    rtcpeerconnectionAvailable: "RTCPeerConnection Í boði",
    runABTest: "Hlaupa /B Próf",
    running: "Running...",
    s: "s",
    savePublishCard: "Vista & Publish Spjald",
    savePublishLyricsTrack: "Vista & Publish Lyrics Track",
    saveCardChanges: "Vista Spjald Changes",
    saveDraft: "Vista Drög",
    saveNewSeries: "Vista Nýtt Þáttaröð",
    savePlaylist: "Vista Spilunarlisti",
    savePrivateDraft: "Vista Einka Drög",
    saveSchedule: "Vista Schedule",
    saveSettings: "Vista Stillingar",
    saveThisVideoToYourChannel: "Vista þetta myndband til þinn rás spilunarlisti collection eða þáttaröð",
    saveWebhook: "Vista Webhook",
    sceneContextDescription: "Scene context lýsing...",
    schedulePremiere: "Schedule & Frumsýning",
    scheduleEpisodeRelease: "Schedule Þáttur Release",
    scheduleLatestVideoAsPremiere: "Schedule Nýjasta Myndband sem Frumsýning",
    scheduleNotSet: "Schedule ekki set",
    scheduled: "Scheduled",
    scheduledReleaseTime: "Scheduled release tími",
    scheduledReleaseTime_2: "Scheduled Release Tími",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH tracks verður vera af slá inn texti.",
    searchAiCaptionTargetLanguage: "Leita AI texti target tungumál...",
    searchOrTypeCityCountryE: "Leita eða slá inn city / land (e.g. Tokyo, Japan)",
    searchVideoTitleOrZone: "Search video title or zone...",
    searchingChannels: "Searching rásir...",
    seasonsFor: "Seasons fyrir",
    sec: "sec",
    second: "Sekúnda",
    secondsBeforeEnd: "Sekúndur áður en enda",
    select916ShortsVideo: "Velja 9:16 Stuttmyndbönd Myndband",
    selectASeasonAndVideoFirst: "Velja þáttaröð og myndband fyrsta.",
    selectAValidScheduledBroadcastTime: "Velja valid scheduled útsending tími.",
    selectAnImageFilePngJpg: "Velja mynd skrá (PNG/JPG/WebP) fyrir smámynd.",
    selectAnImageFilePngJpg_2: "Velja mynd skrá (PNG/JPG/WebP) fyrir smámynd þýðing.",
    selectAtLeastOneValidApi: "Velja hjá minnst einn valid API leyfi scope.",
    selectAtLeastOneWebhookEvent: "Velja hjá minnst einn webhook viðburður slá inn.",
    selectAudience: "Velja áhorfendur",
    selectFiles: "Velja Skrár",
    selectHd169VideoFile: "Velja HD / 16:9 myndband skrá frá tæki",
    selectLanguageForThumbnailTranslation: "Velja tungumál fyrir smámynd þýðing",
    selectManually: "Velja Manually",
    selectMultiPartEpisodes: "Velja Multi-Part Þættir",
    selectRemovedVideo: "Velja Fjarlægt Myndband",
    selectRestEndpoint: "Velja Hvíla Endpoint",
    selectVideoFile: "Velja myndband skrá",
    selectVideoFilesToUpload: "Velja myndband skrár til hlaða upp",
    selected: "valið",
    seriesDeleted: "Þáttaröð eytt.",
    seriesId: "Þáttaröð ID",
    seriesTitleEGAzureHorizon: "Þáttaröð titill (e.g. Azure Horizon)",
    sessions: "sessions",
    setAsPremiere: "Set sem Frumsýning",
    setTitleVisibilityAndAudienceCompliance: "Set titill, visibility, og áhorfendur compliance",
    setUpPremiereCountdown: "Set up frumsýning countdown",
    shareLatestEpisodeAnnouncementsOrGreet: "Deila nýjasta þáttur tilkynningar eða greet þinn aðdáendur...",
    shareStreamLink: "Deila Streymi Tengill",
    shortSeriesSynopsis: "Stutt þáttaröð synopsis...",
    shortsVertical916: "Stuttmyndbönd (Vertical 9:16)",
    shortsVideoDuration: "Stuttmyndbönd Myndband Duration",
    shortsVideoDurationSlider15To: "Stuttmyndbönd myndband duration slider 15 til 180 sekúndur",
    show: "Sýna",
    showComment: "Sýna athugasemd",
    showCountdownLiveChatRoomBefore: "Sýna countdown & búa spjall herbergi áður en myndband plays.",
    showDanmaku: "Sýna danmaku",
    showDislikeCount: "Sýna líkar ekki við count",
    showLess: "Sýna minna",
    shownWhenAViewerSLanguage: "Sýnt þegar viewer's tungumál doesn't hafa localized smámynd.",
    sign: "SIGN",
    signInNow: "Sign Í Núna",
    signInToDeleteVideos: "Sign í til eyða myndbönd.",
    signInToKurotubeStudio: "Sign í til KuroTúba Studio",
    signInToManageUploadQueues: "Sign í til manage hlaða upp queues, myndband efni, retention analytics, og rás Premieres.",
    signInToSubmitAnAppeal: "Sign í til submit appeal.",
    signLanguageInterpreterPip: "Sign Tungumál Interpreter (PiP)",
    signLanguageTracksMustBeOf: "Sign Tungumál tracks verður vera af slá inn myndband.",
    someTracksFailedToUpload: "Nokkur tracks mistókst til hlaða upp.",
    splitEpisodeSegmentsSoViewersCan: "Split þáttur segments því áhorfendur getur hoppa til key moments",
    standardDubbingAudio: "Standard Dubbing / Hljóð",
    standardKurotubeLicense: "Standard KuroTúba License",
    standardSubtitles: "Standard Textar",
    standardVideoVersion: "Standard Myndband Version",
    start: "Byrja",
    startSeconds: "Byrja (sekúndur)",
    startPart: "Byrja Part",
    startTimeForChapter: "Byrja tími fyrir chapter",
    stop: "Stöðva",
    stopPracticeMode: "Stöðva practice mode",
    stopShortsRecording: "Stöðva Stuttmyndbönd upptaka",
    storageUsed: "Geymsla used:",
    studioComplianceQuality: "Studio Compliance & Gæði",
    studyFriendly: "Læra Vingjarnlegur",
    studyFriendly_2: "Læra-Vingjarnlegur",
    submitModerationAppeal: "Submit Moderation Appeal",
    subtitleFileIsEmpty: "Texti skrá er tómt.",
    subtitleLabel: "Texti merki",
    subtitleLabelAutoFilledByLanguage: "Texti merki (sjálfvirkt-filled af tungumál)",
    subtitleLanguage: "Texti tungumál",
    subtitlesVttSrtAssAiCaptions: "Textar (VTT / SRT / ASS) & AI Textar",
    subtitlesAudio: "Textar & Hljóð",
    subtitlesLyricsAudioVideo: "Textar, Lyrics, Hljóð & Myndband",
    suchAsPaidProductPlacementSponsorships: "Such sem greitt product placement, sponsorships, eða endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Samstillt Lyrics & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Smella Hlaða upp above til velja myndband og klára þess publishing nánar.",
    targetAiSubtitleLanguage: "Target AI texti tungumál",
    tellViewersAboutYourVideoTimestamps: "Segja áhorfendur um þinn myndband, timestamps, credits, eða #merki",
    testNewUploadEvent: "Próf nýtt_hlaða upp Viðburður",
    testThumbnailsTitlesWithStatisticalSignificance: "Próf thumbnails & titles með statistical significance",
    testTitlesAndThumbnails: "Próf titles og thumbnails",
    theVideoOwnerDisabledClipCreation: "myndband owner óvirkt brot creation fyrir þetta myndband.",
    thereAreNoActiveWarningsOr: "Þar eru nei virkt viðvaranir eða moderation sanctions á þinn reikningur.",
    thumbnailSubtitles: "Smámynd & Textar",
    thumbnailBUrlData: "Smámynd B URL / gögn",
    thumbnailCUrlData: "Smámynd C URL / gögn",
    thumbnailTranslations: "Smámynd Translations",
    thumbnailVariantC: "Smámynd Variant C",
    time: "Tími:",
    timestampSeconds: "Timestamp (Sekúndur)",
    titleEGFrierenSawanoHiroyuki: "Titill (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Titill & Smámynd /B Experiment",
    titleThumbnailABExperiments: "Titill & Smámynd /B Experiments",
    titleThumbnailRolledBackToBaseline: "Titill & smámynd rolled til baka til baseline.",
    titleThumbnailOrTrackListChanged: "Titill, smámynd, eða track listi breytt since síðasta QA tilkynna. Re-hlaupa QA áður en publishing til keep niðurstöður accurate.",
    to: "til",
    toHelpViewersDiscoverYourVideo: "til hjálpa áhorfendur discover þinn myndband.",
    topicBroadcastNote: "Topic / Útsending Athugasemd",
    totalCalls: "Samtals Calls",
    totalDuration: "Samtals Duration:",
    totalViews: "samtals áhorf",
    trackRemoved: "Track fjarlægt",
    trackVersionHistory: "Track Version Saga",
    unlisted: "unlisted",
    unlisted_2: "Unlisted",
    unpin: "Unpin",
    unsupportedVideoFormat: "Unsupported myndband format.",
    upcomingEpisodeTitle: "Upcoming Þáttur Titill",
    upload: "Hlaða upp",
    upload1OrMultipleAudioDubs: "Hlaða upp 1 eða Multiple Hljóð Dubs",
    upload1OrMultipleVideoDub: "Hlaða upp 1 eða Multiple Myndband Dub Tracks",
    upload1OrMultipleVttSrt: "Hlaða upp 1 eða Multiple VTT / SRT / ASS Skrár",
    uploadFailed: "Hlaða upp mistókst",
    uploadFormat: "Hlaða upp Format",
    uploadFromGallery: "Hlaða upp frá gallery",
    uploadNow: "Hlaða upp Núna",
    uploadSequentialAnimeTutorialEpisodes: "Hlaða upp sequential anime / kennsluefni þættir",
    uploadVideosViaTheUploadTab: "Hlaða upp myndbönd via Hlaða upp flipi til manage nánar, textar, og release schedules hér.",
    uploadingDetails: "Hleður upp nánar...",
    uploadingVideo: "Hleður upp myndband...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Upphleðslur eru automatically í hléi vegna þess að \"Hlaða upp yfir Wi-Fi aðeins\"mode er virkt.",
    uploadsAreSplitInto256Kb: "Upphleðslur eru split into 256 KB chunks því þeir getur safely halda áfram ef aftengt. Smámynd candidates og seek sprites eru extracted directly á-tæki áður en opening Bæta við nánar skjár.",
    usage: "Usage:",
    useTheEditButtonOnEach: "Nota breyta hnappur á hver myndband til manage Visibility, Áhorfendur COPPA, titill @rás mentions, Greitt Promotions, Timeline Chapters, AI Textar, og Enda Screens.",
    useTheSliderOrLeftRight: "Nota slider eða vinstri/hægri arrow keys á marker til shift sekúndur.",
    userIsNotAuthenticated: "Notandi er ekki authenticated.",
    userNotFound: "Notandi ekki fannst.",
    variantBThumbnail: "Variant B Smámynd",
    variantBTitleMax2Title: "Variant B Titill (Max 2 titill variants samtals)",
    versionHistory: "Version Saga",
    viaInviteLinkOnly: "Via invite tengill aðeins",
    videoCards: "Myndband Cards",
    videoChapters: "Myndband Chapters",
    videoDeleted: "Myndband eytt",
    videoDescriptionUpTo10000Characters: "Video description up to 10000 characters",
    videoDetailsUploadedSaved: "Myndband nánar uploaded & vistað",
    videoDubbingTrackLanguageVersion: "Myndband Dubbing Track / Tungumál Version",
    videoDubbingTrackLanguage: "Myndband dubbing track tungumál",
    videoDubbingTracks: "Myndband Dubbing Tracks",
    videoFrameOptions: "Myndband Frame Options",
    videoFrameSampling: "Myndband Frame Sampling",
    videoLocation: "Myndband Location",
    videoMoodVibeMoodDiscovery: "Myndband Mood / Vibe (Mood Discovery)",
    videoMoodSpoilerProtectionAiLanguage: "Myndband Mood, Spoiler Vernd, AI, Tungumál & Merki",
    videoNotFound: "Myndband ekki fannst.",
    videoPassedAllPreFlightQa: "Myndband passed allt Pre-Flight QA checks!",
    videoPreview: "Myndband Preview",
    videoReadyCompleteDetailsBeforePublishing: "Myndband tilbúið! Klára nánar áður en publishing.",
    videoRemoval: "Myndband Removal",
    videoSyncOffsetMilliseconds: "Myndband samstilla offset milliseconds",
    videoTagsCommaSeparatedMax20: "Myndband Merki (Comma-separated, max 20)",
    videoTitleIsRequired: "Video title is required.",
    videoTitleMustBe100Characters: "Video title must be 100 characters or fewer.",
    videoTrackLabel: "Myndband track merki",
    videosCommentsCommunityPosts: "myndbönd, athugasemdir & samfélag færslur",
    viewAll: "Skoða allt",
    viewerClipping: "Áhorfandi Clipping",
    viewerSuggestions: "Áhorfandi Tillögur",
    viewers: "áhorfendur",
    views: "áhorf",
    visibility: "Visibility",
    warningHistoryAppealStatus: "Viðvörun Saga & Appeal Staða",
    warnings: "Viðvaranir",
    webhookCreatedCopyYourHmacSigning: "Webhook búið til. Afrita þinn HMAC signing leynilegt núna.",
    webhookDeliveryLogNotFound: "Webhook delivery log ekki fannst.",
    webhookDeliveryLogsMax5Retries: "Webhook Delivery Logs (Max 5 Retries + Dead Letter)",
    webhookEnabled: "Webhook virkt.",
    webhookEndpointUrl: "Webhook Endpoint URL",
    webhookEndpointUrlIsInvalidOr: "Webhook endpoint URL er invalid eða lokað á.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC Signing Leynilegt (Sýnt Einu sinni Aðeins)",
    webhookName: "Webhook Nafn",
    webhookNameEGDiscordRelay: "Webhook nafn (e.g. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook nafn cannot vera tómt.",
    webhookNotFound: "Webhook ekki fannst.",
    webhookRevoked: "Webhook revoked.",
    webhookSigningSecretRotated: "Webhook signing leynilegt rotated.",
    webhooksOkDlq: "Webhooks (Í lagi / DLQ)",
    webvttStoredInBlob: "WebVTT stored í blob.",
    whatAreYouWorkingOnShare: "Hvað eru þú working á? Deila brot, kannanir, eða þinn nýjasta release...",
    winningVariantAppliedToVideo: "Winning variant applied til myndband!",
    writeAClearRejectionReasonFor: "Skrifa skýrt rejection reason fyrir contributor...",
    writeAMessageOrAttachA: "Skrifa skilaboð eða attach mynd/myndband fyrsta.",
    writeFullEpisodeSynopsisKeyChapter: "Skrifa fullt þáttur synopsis, key chapter timestamps, tónlist credits, reference tenglar, eða @mention collaborator rásir...",
    xKurotubeDeliveryEventIdUse: "X-KuroTúba-Delivery: <viðburður_id> (nota sem idempotency key)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Maximum requests per mínúta fyrir API key",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Remaining quota í virkt window",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Endurstilla: Epoch sekúndur þegar quota resets",
    xRayCardCategory: "X-Ray spjald flokkur",
    xRayCardEditedPublished: "X-Ray Spjald breytt & published.",
    xRayCardUpdated: "X-Ray spjald uppfært.",
    xRayInfoCards: "X-Ray Upplýsingar Cards",
    xRayInfoCardsCommunitySuggestions: "X-Ray Upplýsingar Cards & Samfélag Tillögur",
    xRayPublishStatus: "X-Ray publish staða",
    xRaySuggestionEditedPublished: "X-Ray tillaga breytt & published.",
    xRaySuggestions: "X-Ray Tillögur",
    yesItIsMadeForKids: "Já, það er made fyrir krakkar",
    youCanChoose1ImageFor: "Þú getur velja 1 mynd fyrir valið tungumál, eða velja multiple skrár named",
    youDoNotHaveAnySeries: "Þú gera ekki hafa einhver þáttaröð ennþá. Búa til þinn fyrsta þáttaröð above!",
    youDoNotHavePermissionTo: "Þú gera ekki hafa leyfi til eyða þetta myndband.",
    youDoNotHavePermissionTo_2: "Þú gera ekki hafa leyfi til breyta þetta myndband.",
    yourAccountIsSuspendedBanned: "Þinn Reikningur er Í bið (Bannaður)",
    zone: "Svæði:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: "reikningar til manage demo seeder, moderation, notandi endurgjöf, og öryggi.",
    demoBadgeOnCards: "\"DEMO\"Badge á Cards",
    demoBadgeShown: "\"DEMO\"badge sýnt.",
    demoFiles: "/demo/ Skrár",
    accessDeniedAdminOnly: "Aðgangur Hafnað • Admin Aðeins",
    accountAppeal: "Reikningur Appeal",
    accountBanLifted: "Reikningur ban lifted.",
    actionReasonNoteForWarningBan: "Action reason athugasemd (fyrir viðvörun / ban)...",
    active: "Virkt",
    actor: "Leikari:",
    addHomeBanner: "Bæta við Heim Borði",
    addShopItemVirtualCoins: "Bæta við Búð Item (Virtual Mynt)",
    adminConsole: "Admin Console",
    adminPermissionRequired: "Admin Leyfi Nauðsynlegt",
    allDemoDocuments: "Allt demo skjöl",
    andThe: "og",
    appealApprovedAccountContentRestored: "Appeal samþykkt & reikningur/efni restored.",
    appealRejected: "Appeal hafnað.",
    approve: "Approve",
    approvedByAdmin: "Samþykkt af admin",
    auto: "Sjálfvirkt",
    avatarFrame: "Forsíðamynd Frame",
    badgeEGNew: "Badge (e.g. Nýtt)",
    badgeLabel: "Badge Merki",
    banAccount: "Ban Reikningur",
    banned: "Bannaður",
    bannerDeleted: "Borði eytt.",
    banners: "Banners",
    bannersList: "Banners Listi",
    browser: "Vafri:",
    coinPrice: "Mynt Verð",
    coinReward: "Mynt Verðlaun",
    coinShopItemAdded: "Mynt Búð item bætt við!",
    coins: "Mynt",
    consumableItem: "Consumable Item",
    cosmeticItemName: "Cosmetic item nafn...",
    create5FeaturedCreatorChannelsKagero: "Búa til 5 featured höfundur rásir (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Geyma), 14 original myndbönd (360p–4K, 24–240 FPS), 12 Stuttmyndbönd, valfrjálst dubbing, VTT textar, chapters & danmaku.",
    createSeasonalEvent: "Búa til Seasonal Viðburður",
    daily: "Daily",
    dailyCheckIn: "Daily Check-í",
    danmakuStyle: "Danmaku Stíll",
    deleteText: "Eyða",
    deleteAll: "Eyða Allt",
    deleteAllDemo: "Eyða allt demo",
    deleteAllDemoData: "Eyða Allt Demo Gögn?",
    deleteDemo: "Eyða DEMO",
    demoChannels: "Demo Rásir",
    demoDataGenerationCancelled: "Demo gögn generation cancelled.",
    demoDataStatus: "Demo Gögn Staða",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, fljótt hlaða upp, moderation, endurgjöf & öryggi.",
    demoVideos: "demo myndbönd",
    description: "Lýsing",
    device: "Tæki:",
    durationDays: "Duration (dagar)",
    eventAccentColor: "Viðburður áhersla litur",
    eventDeleted: "Viðburður eytt.",
    event: "Viðburður:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Example: KuroTúba Þáttur 1 Kynning",
    excluded: "excluded.",
    expReward: "EXP Verðlaun",
    failedToAddShopItem: "Mistókst til bæta við búð item.",
    failedToApproveAppeal: "Mistókst til approve appeal.",
    failedToApproveVideo: "Mistókst til approve myndband.",
    failedToBanTargetAccount: "Mistókst til ban target reikningur.",
    failedToDeleteBanner: "Mistókst til eyða borði.",
    failedToDeleteDemoData: "Mistókst til eyða demo gögn.",
    failedToDeleteEvent: "Mistókst til eyða viðburður.",
    failedToDeleteMission: "Mistókst til eyða mission.",
    failedToDeleteReportTarget: "Mistókst til eyða tilkynna target.",
    failedToDeleteShopItem: "Mistókst til eyða búð item.",
    failedToDeleteVideo: "Mistókst til eyða myndband.",
    failedToDismissReport: "Mistókst til dismiss tilkynna.",
    failedToHideVideo: "Mistókst til fela myndband.",
    failedToPopulateDemoData: "Mistókst til populate demo gögn.",
    failedToRejectAppeal: "Mistókst til reject appeal.",
    failedToSaveBanner: "Mistókst til vista borði.",
    failedToSaveEvent: "Mistókst til vista viðburður.",
    failedToSaveMission: "Mistókst til vista mission.",
    failedToSendWarning: "Mistókst til senda viðvörun.",
    failedToUpdateBadgeSetting: "Mistókst til uppfærsla badge stilling.",
    failedToUpdateBannerStatus: "Mistókst til uppfærsla borði staða.",
    failedToUpdateEventStatus: "Mistókst til uppfærsla viðburður staða.",
    failedToUpdateFeedbackStatus: "Mistókst til uppfærsla endurgjöf staða.",
    failedToUpdateItemStatus: "Mistókst til uppfærsla item staða.",
    failedToUpdateMissionStatus: "Mistókst til uppfærsla mission staða.",
    failedToUpdateUserBanStatus: "Mistókst til uppfærsla notandi ban staða.",
    failedToUploadVideo: "Mistókst til hlaða upp myndband.",
    featured: "FEATURED",
    featuredContentCuratedByKurotubeAdmins: "Featured efni curated af KuroTúba admins.",
    feedback: "Endurgjöf",
    feedbackBugReportsInbox: "Endurgjöf & Bug Tilkynningar Innhólf",
    feedbackScreenshotAttachment: "Endurgjöf screenshot attachment",
    fillDemoData: "Fill demo gögn",
    folderWillBeDeletedYourReal: "mappa mun vera eytt. Þinn real myndbönd remain öruggt.",
    followChannel: "Fylgja Rás",
    hide: "Fela",
    highlightTitle: "Highlight titill...",
    home: "Heim",
    homeBannerAdded: "Heim borði bætt við.",
    ifEmptyAFrameIsAutomatically: "Ef tómt, frame er automatically captured frá myndband.",
    imageUrlOptional: "Mynd URL (valfrjálst)",
    items: "Items",
    kuroOutfit: "Kuro Outfit",
    kurotubeAdminPanel: "KuroTúba Admin Spjald",
    limitedSeasonalEvents: "Limited Seasonal Viðburðir",
    loadingAnalyticsSummary: "Hleður analytics samantekt...",
    manageMissions: "Manage Missions",
    markAsShort916: "Mark sem Stutt (9:16)",
    markAsSpoilerHeavy: "Mark sem Spoiler-Þungt",
    markDemoVideosOnTheFeed: "Mark demo myndbönd á straumur.",
    markResolved: "Mark Resolved",
    markReviewed: "Mark Reviewed",
    mediaSize: "Media Stærð",
    minLevel: "Min Level",
    missionDeleted: "Mission eytt.",
    missionTitleEGWatch5: "Mission titill (e.g. Horfa 5 Anime Myndbönd)...",
    moderation: "Moderation",
    newMissionAdded: "Nýtt mission bætt við!",
    noAppealsSubmittedYet: "Nei appeals submitted ennþá.",
    noBannersSavedYet: "Nei banners vistað ennþá.",
    noMatchingAuditLogEntriesYet: "Nei matching audit log entries ennþá.",
    noNonDemoAccountsRegisteredYet: "Nei non-demo reikningar registered ennþá.",
    noReportsMatchThisFilter: "Nei tilkynningar match þetta sía.",
    noSeasonalEventLinkGeneral: "Nei seasonal viðburður tengill (Almennt)",
    noUserFeedbackMatchesTheFilter: "Nei notandi endurgjöf matches sía.",
    noVideosInDatabaseYet: "Nei myndbönd í database ennþá.",
    oneTime: "Einn-Tími",
    openOnly: "Opið Aðeins",
    openReports: "Opið Tilkynningar",
    or: "eða",
    originalVideoSourcesOfflineFallback: "Original Myndband Sources & Án nettengingar Fallback",
    password: "Lykilorð:",
    pending: "í bið",
    phase: "Phase:",
    play: "Spila",
    postComment: "Færsla Athugasemd",
    previewToken: "Preview Token",
    profileTheme: "Prófíll Þema",
    publishVideo: "Publish Myndband",
    quickInitial1VideoTitleUpload: "Quick initial 1 video + title upload before Studio Stage 7.",
    quickUploadAdmin: "Fljótt Hlaða upp (Admin)",
    readOnlyChronologicalTrailForSign: "Lesa-aðeins chronological trail fyrir sign-ins, 2FA, session revocations, og rate limits.",
    realAnalyticsNonDemo: "Real Analytics (Non-Demo)",
    realChannels: "Real Rásir",
    realVideos: "Real Myndbönd",
    reject: "Reject",
    rejectedByAdmin: "Hafnað af admin",
    reloadAnalytics: "Endurhlaða Analytics",
    reportDismissed: "Tilkynna dismissed.",
    reportsQueue: "Tilkynningar Queue",
    reviewAppeals: "Umsögn Appeals",
    reviewerNote: "Reviewer athugasemd...",
    role: "Role:",
    routeZonesAnime: "Route (/svæði/anime)",
    route: "Route:",
    royaltyFreeVideoCatalog: "Royalty-Ókeypis Myndband Catalog",
    safeToReRunWithoutDuplicates: "Öruggt til re-hlaupa án duplicates. Eyða demo gögn eftir real myndbönd eru uploaded í Studio (Stage 7).",
    saveBanner: "Vista Borði",
    saveMission: "Vista Mission",
    searchActionUidUsernameOrSummary: "Leita action, UID, notandanafn, eða samantekt...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Viðburður Nafn (e.g. Vetur Reef Gala)...",
    seasonalEventSaved: "Seasonal viðburður vistað!",
    security: "Öryggi",
    securityAuditLogImmutable: "Öryggi Audit Log (Immutable)",
    selectAVideoAndEnterA: "Velja myndband og slá inn titill fyrsta.",
    sender: "Sender:",
    shareVideo: "Deila Myndband",
    shopItemDeleted: "Búð item eytt.",
    shortEventDescription: "Stutt viðburður lýsing...",
    shortSubtitle: "Stutt texti...",
    shortVideoSummary: "Stutt myndband samantekt...",
    showingUserFeedbackSubmittedFromSettings: "Showing notandi endurgjöf submitted frá Stillingar (S12-04) og Hjálpa Miðja.",
    stickerPack: "Sticker Pack",
    subCategory: "Sub-Flokkur",
    switchAccount: "Skipta Reikningur",
    tagsCommaSeparated: "Merki (comma separated)",
    target: "Target",
    targetAccountBanned: "Target reikningur bannaður.",
    targetDeletedTakenDown: "Target eytt/taken down.",
    testAccount: "Próf reikningur:",
    thisPageIsOnlyAvailableFor: "Þetta síða er aðeins í boði fyrir",
    thumbnailOptional: "Smámynd (Valfrjálst)",
    toContinue: "til halda áfram:",
    toUpdateToTheLatestSeekable: "til uppfærsla til nýjasta seekable format.",
    total: "samtals",
    type: "Slá inn",
    typeDeleteDemoToConfirm: "Slá inn Eyða DEMO til staðfesta.",
    unban: "Unban",
    until: "þar til",
    uploadVideo: "Hlaða upp Myndband",
    userModeration: "Notandi Moderation",
    usesOfficialRoyaltyFreeHttpsStreaming: "Uses official royalty-ókeypis HTTPS streymi sources (Wikimedia Commons, Internet Geyma, Blender Foundation, Myndband.js) með automatic fallback til heimabyggð brot þegar án nettengingar.",
    videoApproved: "Myndband samþykkt.",
    videoDeleted: "Myndband eytt.",
    videoFileMp4Webm: "Myndband Skrá (MP4/WebM) *",
    videoHidden: "Myndband falið.",
    videoMoodOptional: "Myndband Mood (Valfrjálst)",
    videoTitle: "Video Title *",
    videosShorts: "Myndbönd & Stuttmyndbönd",
    videosList: "Myndbönd Listi",
    views: "Áhorf",
    virtualCoinShop: "Virtual Mynt Búð",
    warn: "Warn",
    warningSentToUser: "Viðvörun sent til notandi.",
    warnings: "Viðvaranir:",
    watchMinutes: "Horfa Mínútur",
    watchVideos: "Horfa Myndbönd",
    weekly: "Weekly",
    zone: "Svæði",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Expression Variants)",
    aBExperimentsRequire2To: "/B experiments require 2 til 3 variants.",
    buttonsButtonRippleEffect: "Buttons (Hnappur & Ripple Effect):",
    closeDrawer: "Loka drawer",
    closeDrawer_2: "Loka Drawer",
    closeReactionDuet: "Loka Reaction Duet",
    closeVoting: "Loka Kosning",
    dangerButtonClicked: "Hætta hnappur clicked!",
    ghostButtonClicked: "Ghost hnappur clicked!",
    iconbuttonClicked: "IconButton clicked",
    localAccountVerificationEmailUseThe: "Heimabyggð reikningur verification tölvupóstur. Nota token eða hnappur below til halda áfram.",
    maximum2TitleVariants: "Maximum 2 titill variants.",
    maximum3ThumbnailVariants: "Maximum 3 smámynd variants.",
    openAdminPanel: "Opið Admin Spjald",
    openAnyVideoAndTapThe: "Opið einhver myndband og smella Læra hnappur below spilari til capture words frá textar.",
    openAnyVideoPlayerToCreate: "Opið einhver myndband spilari til búa til Markdown timestamp notes eða litur bookmarks á seek bar.",
    openSlideDrawerDemo: "Opið Slide Drawer Demo",
    openVoting: "Opið Kosning",
    outlineButtonClicked: "Outline hnappur clicked!",
    primaryButtonClicked: "Primary hnappur clicked!",
    secondaryButtonClicked: "Secondary hnappur clicked!",
    toggle: "Rofi",
    toggleAllIcons: "Rofi Allt Tákn",
    uploadedSintel1080pBlenderOpenMovie: "Uploaded: Sintel 1080p Blender Opið Kvikmynd Umsögn!",
  },
  routes: {
    applicationError: "Forrit Villa",
    failedToLoadAdminPanel: "Mistókst til Load Admin Spjald",
    failedToLoadChannel: "Mistókst til Load Rás",
    failedToLoadCircleDetails: "Mistókst til Load Hringur Nánar",
    failedToLoadClipDetails: "Mistókst til Load Brot Nánar",
    failedToLoadClips: "Mistókst til Load Brot",
    failedToLoadCommunityCircles: "Mistókst til Load Samfélag Circles",
    failedToLoadCommunityGuidelines: "Mistókst til Load Samfélag Leiðbeiningar",
    failedToLoadContributionsHub: "Mistókst til Load Contributions Hub",
    failedToLoadConversation: "Mistókst til Load Conversation",
    failedToLoadDataInspector: "Mistókst til Load Gögn Inspector",
    failedToLoadDevMailbox: "Mistókst til Load Dev Mailbox",
    failedToLoadDigitalWellbeing: "Mistókst til Load Digital Wellbeing",
    failedToLoadDownloads: "Mistókst til Load Niðurhal",
    failedToLoadEmbedPlayer: "Mistókst til Load Fella inn Spilari",
    failedToLoadFollowing: "Mistókst til Load Fylgir",
    failedToLoadHelpCenter: "Mistókst til Load Hjálpa Miðja",
    failedToLoadHelpTopic: "Mistókst til Load Hjálpa Topic",
    failedToLoadHistory: "Mistókst til Load Saga",
    failedToLoadHome: "Mistókst til Load Heim",
    failedToLoadKuroReward: "Mistókst til Load Kuro Verðlaun",
    failedToLoadKuroShop: "Mistókst til Load Kuro Búð",
    failedToLoadKurotubeStudio: "Mistókst til Load KuroTúba Studio",
    failedToLoadKurowrapped: "Mistókst til Load KuroWrapped",
    failedToLoadLikedVideos: "Mistókst til Load Líkaði við Myndbönd",
    failedToLoadMessages: "Mistókst til Load Skilaboð",
    failedToLoadMyNotes: "Mistókst til Load Minn Notes",
    failedToLoadNotifications: "Mistókst til Load Tilkynningar",
    failedToLoadOnThisDay: "Mistókst til Load Á Þetta Dagur Memories",
    failedToLoadPasswordRecovery: "Mistókst til Load Lykilorð Recovery",
    failedToLoadPasswordReset: "Mistókst til Load Lykilorð Endurstilla",
    failedToLoadPlaylists: "Mistókst til Load Spilunarlistar",
    failedToLoadPrivacyPolicy: "Mistókst til Load Persónuvernd Stefna",
    failedToLoadPrivateVault: "Mistókst til Load Einka Vault",
    failedToLoadProfile: "Mistókst til Load Prófíll",
    failedToLoadRegistrationPage: "Mistókst til Load Registration Síða",
    failedToLoadReleaseSchedule: "Mistókst til Load Release Schedule",
    failedToLoadSearchResults: "Mistókst til Load Leita Niðurstöður",
    failedToLoadSeriesDetails: "Mistókst til Load Þáttaröð Nánar",
    failedToLoadSeriesHub: "Mistókst til Load Þáttaröð Hub",
    failedToLoadSettings: "Mistókst til Load Stillingar",
    failedToLoadShorts: "Mistókst til Load Stuttmyndbönd",
    failedToLoadSignInPage: "Mistókst til Load Sign Í Síða",
    failedToLoadSplitView: "Mistókst til Load Split Skoða",
    failedToLoadStudyMode: "Mistókst til Load Læra Mode",
    failedToLoadStyleGuide: "Mistókst til Load Stíll Leiðbeiningar",
    failedToLoadTermsOfService: "Mistókst til Load Skilmálar af Service",
    failedToLoadTopic: "Mistókst til Load Topic",
    failedToLoadVideoPlayer: "Mistókst til Load Myndband Spilari",
    failedToLoadVirtualCoinAccount: "Mistókst til Load Virtual Mynt Reikningur",
    failedToLoadWatchLater: "Mistókst til Load Horfa Síðar",
    failedToLoadZones: "Mistókst til Load Svæði",
    pageNotFound: "Síða fannst ekki",
  },
  gamification: {
    msg_1StreakShield: "(+1 Streak Shield)",
    streakFreezeActive: "(Streak Freeze virkt!)",
    buy: "+ Kaupa",
    buyMore: "+ Kaupa Meira",
    msg_1StreakFreezeCrystal: "+1 Streak Freeze Crystal",
    avatarFrame: "+Forsíðamynd Frame",
    msg_1DayMissed1StreakFreeze: "1 dagur missed — 1 Streak Freeze mun sjálfvirkt-protect þinn streak í dag.",
    accountIsInactiveOrRestricted: "Reikningur er óvirkt eða takmarkað.",
    activeBoostsNone: "Virkt boosts: None",
    activity: "Activity",
    allLevels: "Allt Levels",
    alreadyCheckedInToday: "Þegar checked í í dag.",
    angry: "Reiður",
    autoArmed: "Sjálfvirkt-Armed",
    avatarPreview: "Forsíðamynd Preview",
    awesome: "Geggjað!",
    badgeUnlocked: "BADGE UNLOCKED!",
    best: "Best",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan Frame",
    buy_2: "Kaupa",
    buyNow: "Kaupa Núna",
    cancelChangeMethod: "Hætta við & Breyta Method",
    categorySpotlight: "Flokkur Spotlight",
    checkStatusSimulatePaymentSuccess: "Check Staða / Simulate Greiðsla Tókst",
    checkInFailed: "Check-í mistókst",
    checkedInToday: "Checked Í Í dag",
    claim: "Claim",
    claimed: "Claimed",
    claiming: "Claiming...",
    closeBadgeDetails: "Loka badge nánar",
    closeCelebration: "Loka hátíð",
    closeDialog: "Loka dialog",
    closePreview: "Loka preview",
    coinsDayCap: "Mynt/Dagur Cap",
    common: "Common",
    completeTargetToUnlock: "Klára Target til Unlock",
    copied: "Afritað!",
    current: "Núverandi",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Daily Check-Í",
    dailyCoinCap: "Daily Mynt Cap",
    date: "Dagsetning",
    detail: "Detail",
    downloadQr: "Sækja QR",
    epic: "Epic",
    equip: "Equip",
    equipNow: "Equip Núna",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic uppfært!",
    excited: "Spenntur",
    failedToClaimMission: "Mistókst til claim mission",
    failedToEquipItem: "Mistókst til equip item",
    failedToUpdateProfileShowcase: "Mistókst til uppfærsla prófíll showcase",
    failedToUseItem: "Mistókst til nota item",
    filterMonth: "Sía mánuður",
    fireShot: "Fire Shot",
    frame: "Frame",
    framePreview: "Frame Preview",
    happy: "Gladur",
    instantQrisAllEWallets: "Instant QRIS (Allt E-Wallets)",
    insufficientVirtualCoinsBalance: "Insufficient Virtual Mynt staða.",
    itemIsNotAvailableInThe: "Item er ekki í boði í búð.",
    itemNotOwnedInInventory: "Item ekki owned í inventory.",
    jealous: "Jealous",
    kuroInteractive: "Kuro (Interactive)",
    kuroCostume: "Kuro Costume",
    kuroMascot: "Kuro Maskot",
    kuroRewardNavigation: "Kuro Verðlaun Navigation",
    kuroShop: "KuroBúð",
    kuroShopCategories: "Kuro Búð Flokkar",
    kuroShopCategoryCarousel: "Kuro Búð Flokkur Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Smella Kuro til spjall!",
    ledger: "Ledger",
    ledgerEntryDetails: "Ledger Entry Nánar",
    legendary: "Legendary",
    levelUp: "LEVEL UP!",
    levels06Roadmap: "Levels 0–6 Roadmap",
    limited: "Limited",
    limitedEvent: "LIMITED Viðburður",
    list: "Listi",
    locked: "Locked",
    love: "Ást",
    maxLevel: "Max Level",
    minimize: "Minimize",
    missed2DaysCheckInRestarts: "Missed 2+ dagar — check-í restarts frá Dagur 1.",
    missionNotFound: "Mission ekki fannst.",
    missionProgressHasNotReachedThe: "Mission progress hefur ekki reached target ennþá.",
    missionRewardHasAlreadyBeenClaimed: "Mission verðlaun hefur þegar verið claimed fyrir þetta period.",
    mood: "Mood",
    needCoins: "Þarfnast Mynt",
    newPerksUnlocked: "Nýtt Perks Unlocked:",
    nextItem: "Næsta item",
    noActiveMissions: "Nei Virkt Missions",
    noBadgesInThisCategory: "Nei Badges í Þetta Flokkur",
    noMatchingOutfitsOrItemsFound: "Nei matching outfits eða items fannst.",
    noPublicCatalogVideosFoundYet: "Nei opinbert catalog myndbönd fannst ennþá.",
    noUnlockedBadgesYet: "Nei Unlocked Badges Ennþá",
    notOwned0x: "Ekki owned (0x)",
    on: "Á",
    onlyAdminsCanDeleteCatalogItems: "Aðeins Admins getur eyða catalog items.",
    onlyAdminsCanManageSeasonalEvents: "Aðeins Admins getur manage seasonal viðburðir.",
    onlyAdminsCanModifyMissions: "Aðeins Admins getur modify missions.",
    onlyAdminsCanModifyShopItems: "Aðeins Admins getur modify búð items.",
    openKuroBuddy: "Opið Kuro Buddy",
    outOfStockPurchaseOneFirst: "Út af stock. Kaup einn fyrsta í Kuro Búð.",
    owned: "Owned",
    pet: "Pet",
    pinned: "Pinned",
    pressFireShotToPreviewLive: "Ýta \"Fire Shot\"til preview búa flying danmaku",
    previewOnProfileCardBackdrop: "Preview á prófíll spjald backdrop",
    previousItem: "Fyrri item",
    progress: "Progress",
    purchaseFailed: "Kaup mistókst",
    rare: "Rare",
    readyToday: "Tilbúið Í dag",
    recommend: "Recommend",
    removeFromShowcase: "Fjarlægja frá Showcase",
    rest: "Hvíla",
    rewardsOutfits: "Verðlaun & Outfits",
    sad: "Dapur",
    scared: "Hræddur",
    searchLedger: "Leita ledger...",
    searchOutfitsFramesDanmakuStickers: "Leita outfits, frames, danmaku, stickers...",
    selectKuroMood: "Velja Kuro Mood:",
    serverVerified: "Server Staðfest",
    shopItemNotFound: "Búð item ekki fannst.",
    showAll: "Sýna Allt",
    showAllBadges: "Sýna Allt Badges",
    signInIsRequired: "Sign í er nauðsynlegt.",
    signInToEarnLevel06: "Sign í til vinna sér inn Level 0–6 EXP, Daily Check-Í streaks, missions, og 34 illustrated badges.",
    signInToEquipItems: "Sign í til equip items.",
    signInToPreviewAndUnlock: "Sign í til preview og unlock Kuro outfits, forsíðamynd frames, prófíll themes, og utility items með Virtual Mynt.",
    signInToTrackYourVirtual: "Sign í til track þinn Virtual Mynt & EXP staða.",
    signInWithAnActiveAccount: "Sign í með virkt reikningur til claim missions.",
    signInWithAnActiveAccount_2: "Sign í með virkt reikningur til perform daily check-í.",
    signInWithAnActiveAccount_3: "Sign í með virkt reikningur til búð.",
    signInWithAnActiveAccount_4: "Sign í með virkt reikningur til nota utility items.",
    sort: "Raða:",
    statusUnlocked: "Staða: Unlocked!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak Freeze Crystal works automatically til protect þinn streak ef þú miss 1 dagur.",
    streakFreezeCrystals: "Streak Freeze Crystals",
    supportedByAllEWalletsMobile: "Supported af Allt E-Wallets & Farsími Banking",
    table: "Tafla",
    tapKuroToSeeReactions: "Smella Kuro til sjá reactions!",
    tapKuro: "Smella Kuro!",
    tapLevel: "Smella level",
    tapTakoOrPickAnExpression: "Smella Tako eða velja expression below!",
    theme: "Þema",
    thisSeasonalEditionItemIsNo: "Þetta seasonal edition item er nei lengri virkt.",
    tickle: "Tickle",
    timestamp: "Timestamp",
    toggleKuroBuddyPanel: "Rofi Kuro Buddy spjald",
    totalPayment: "Samtals Greiðsla",
    tryText: "Reyna",
    trySelectingAnotherMissionFilter: "Reyna selecting annar mission sía.",
    unlockThisBadgeFirstToShowcase: "Unlock þetta badge fyrsta til showcase það.",
    unlocked: "Unlocked",
    upcoming: "Upcoming",
    use: "Nota",
    utilityItemNotFound: "Utility item ekki fannst.",
    validFor: "Valid fyrir:",
    verifiedLedgerEntries: "staðfest ledger entries",
    verifyingBankIndonesiaQris: "Verifying Banki Indonesia QRIS...",
    viewEventMissions: "Skoða Viðburður Missions",
    virtualCoins: "Virtual Mynt",
    watchVideosPostCommentsOrCheck: "Horfa myndbönd, færsla athugasemdir, eða check í daily til unlock þinn fyrsta badges.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro er taking 5-mínúta nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "Þú þegar eiginn þetta cosmetic item.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Heimabyggð)",
    accountCreatedPleasePersonalizeYourProfile: "Reikningur búið til! Vinsamlegast personalize þinn prófíll.",
    accountEmailAddress: "Reikningur Tölvupóstur Heimilisfang",
    accountNotFoundToComplete2fa: "Reikningur ekki fannst til klára 2FA verification.",
    addAnotherAccount: "Bæta við Annar Reikningur",
    alreadyHaveAnAccount: "Þegar hafa reikningur?",
    anErrorOccurredWhileProcessingThe: "villa occurred á meðan processing request.",
    and: "og",
    animeFanContentCreatorOnKurotube: "Anime aðdáandi & efni höfundur á KuroTúba!",
    appTheme: "Forrit Þema",
    appearanceLanguage: "Appearance & Tungumál",
    available: "Í boði",
    backToSignIn: "Til baka til Sign Í",
    becauseKurotubeRunsOnALocal: "Vegna þess að KuroTúba runs á heimabyggð Stage 2 backend, simulated tölvupóstur hefur verið sent til",
    checkingAvailability: "Checking availability...",
    chooseAGoogleAccount: "Velja Gúggl reikningur",
    chooseAnActiveKurotubeAccount: "Velja virkt KuroTúba reikningur",
    chooseYourProfileAvatar: "Velja Þinn Prófíll Forsíðamynd",
    chooseYourVisualThemeAndApp: "Velja þinn visual þema og forrit tungumál",
    closeAccountSwitcher: "Loka reikningur switcher",
    closeSignIn: "Loka sign í",
    confirmNewPassword: "Staðfesta Nýtt Lykilorð",
    connecting: "Connecting...",
    continue: "Halda áfram",
    continueThisAction: "halda áfram þetta action",
    continueToKurotubeWithOneTap: "Halda áfram til KuroTúba með einn smella:",
    continueWatchingAsGuest: "Halda áfram Watching sem Guest",
    continueWithThisEmail: "Halda áfram með þetta tölvupóstur",
    createAStrongNewPasswordFor: "Búa til sterkur nýtt lykilorð fyrir þinn KuroTúba reikningur",
    createKurotubeAccount: "Búa til KuroTúba Reikningur",
    createNewAccount: "Búa til Nýtt Reikningur",
    creatingAccount: "Creating reikningur...",
    currentPasswordIsIncorrect: "Núverandi lykilorð er incorrect",
    darkTheme: "Dökkt Þema",
    dateOfBirthMin13Years: "Dagsetning af Birth (Min. 13 ár gamalt)",
    demoAccountsAreForInteractionSimulation: "Demo reikningar eru fyrir interaction simulation aðeins og cannot vera used til sign í.",
    demoAccountsCannotBeUsedTo: "Demo reikningar cannot vera used til sign í.",
    devMailboxDevMailbox: "Dev Mailbox (/dev/mailbox)",
    displayName: "Display Nafn",
    emailAddress: "Tölvupóstur Heimilisfang",
    emailOrUsername: "Tölvupóstur eða notandanafn",
    emailOrUsernameNotFound: "Tölvupóstur eða notandanafn ekki fannst",
    enterOneOfYourUnusedSingle: "Slá inn einn af þinn unused single-nota recovery codes (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Slá inn 6-digit code frá þinn authenticator forrit.",
    enterYourEmailOrUsername: "Slá inn þinn tölvupóstur eða notandanafn...",
    enterYourPassword: "Slá inn þinn lykilorð...",
    enterYourRegisteredEmailToReceive: "Slá inn þinn registered tölvupóstur til móttaka recovery tengill",
    exampleSakuraHaruka: "Example: Sakura Haruka",
    failedToResetPassword: "Mistókst til endurstilla lykilorð",
    failedToSwitchAccount: "Mistókst til skipta reikningur",
    failedToSwitchProfile: "Mistókst til skipta prófíll",
    fair: "Fair",
    finishEnterHome: "Ljúka & Slá inn Heim",
    forgotPassword: "Forgot lykilorð?",
    forgotPassword_2: "Forgot Lykilorð?",
    googleSignInFailedPleaseTry: "Gúggl sign-í mistókst. Vinsamlegast reyna aftur.",
    hidePassword: "Fela lykilorð",
    iAgreeToKurotube: "Ég agree til KuroTúba",
    invalidAuthenticatorCode: "Invalid authenticator code.",
    invalidEmailAddressFormat: "Invalid tölvupóstur heimilisfang format",
    invalidOrAlreadyUsedRecoveryCode: "Invalid eða þegar used recovery code.",
    joinTheLargestCommunityOfAnime: "Ganga í largest samfélag af anime höfundar og áhorfendur",
    kidsProfile: "Krakkar Prófíll",
    kurotubeUsersMustBeAtLeast: "KuroTúba notendur verður vera hjá minnst 13 ár gamalt.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTúba mun tailor myndband recommendations á þinn heim straumur",
    lightTheme: "Ljóst Þema",
    minimum8Characters: "Minimum 8 characters...",
    mustBeSignedIn: "Verður vera signed í",
    mustBeSignedInToChange: "Verður vera signed í til breyta lykilorð",
    mustBeSignedInToUpdate: "Verður vera signed í til uppfærsla prófíll",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Nýtt Lykilorð",
    newPasswordMustBeAtLeast: "Nýtt lykilorð verður vera hjá minnst 8 characters",
    newToKurotubeCommunity: "Nýtt til KuroTúba Samfélag?",
    noSavedAccountsYetSignIn: "Nei vistað reikningar ennþá. Sign í til bæta við reikningur.",
    openDevMailbox: "Opið Dev Mailbox",
    or: "Eða",
    password: "Lykilorð",
    passwordConfirmationDoesNotMatch: "Lykilorð confirmation gerir ekki match",
    passwordMustBeAtLeast8: "Lykilorð verður vera hjá minnst 8 characters",
    passwordResetLinkSentToDev: "Lykilorð endurstilla tengill sent til /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Lykilorð endurstilla token er invalid eða útrunnið.",
    passwordStrength: "Lykilorð strength:",
    passwordUpdatedPleaseSignIn: "Lykilorð uppfært! Vinsamlegast sign í.",
    pickAFavoritePresetCharacterOr: "Velja favorite preset character eða hlaða upp þinn eiginn mynd",
    pleaseEnterAValidEmailAddress: "Vinsamlegast slá inn valid tölvupóstur heimilisfang",
    pleaseEnterYourDateOfBirth: "Vinsamlegast slá inn þinn dagsetning af birth (Age Stefna)",
    pleaseEnterYourDisplayName: "Vinsamlegast slá inn þinn display nafn",
    pleaseEnterYourKurotubeAccountDetails: "Vinsamlegast slá inn þinn KuroTúba reikningur nánar.",
    pleaseEnterYourKurotubeEmailOr: "Vinsamlegast slá inn þinn KuroTúba tölvupóstur eða notandanafn",
    pleaseEnterYourPassword: "Vinsamlegast slá inn þinn lykilorð",
    primaryLanguage: "Primary Tungumál",
    profileNotFound: "Prófíll ekki fannst",
    quickSignInAsNakamaGoogle: "Fljótt Sign í sem Nakama Gúggl",
    recovery: "Recovery",
    recoveryLinkSent: "Recovery Tengill Sent!",
    registrationFailedPleaseTryAgain: "Registration mistókst. Vinsamlegast reyna aftur.",
    rememberMe: "Man mig",
    repeatNewPassword: "Endurtaka nýtt lykilorð...",
    resetPassword: "Endurstilla Lykilorð",
    resetTokenNotFoundPleaseCheck: "Endurstilla token ekki fannst. Vinsamlegast check þinn tengill aftur.",
    savedAccounts: "Vistað Reikningar",
    selectedAccountWasNotFound: "Valið reikningur var ekki fannst",
    showPassword: "Sýna lykilorð",
    signIn: "Sign í",
    signInFailedPleaseVerifyYour: "Sign í mistókst. Vinsamlegast verify þinn credentials.",
    signInHere: "Sign í hér",
    signInToKurotube: "Sign í til KuroTúba",
    signInWithGoogle: "Sign í með Gúggl",
    signInWithYourKurotubeAccount: "Sign í með þinn KuroTúba reikningur til interact, vista horfa saga, og stuðningur þinn favorite höfundar!",
    signOutOfAllAccounts: "Sign Út af Allt Reikningar",
    signUp: "Sign Up",
    signUpNow: "Sign Up Núna",
    signedOutOfAllAccounts: "Signed út af allt reikningar",
    signingIn: "Signing í...",
    strong: "Sterkur",
    switchAccountProfile: "Skipta Reikningur & Prófíll",
    termsOfServiceV10: "Skilmálar af Service v1.0",
    twoStepVerification: "Tveir-Step Verification",
    twoStepVerification2faIsRequired: "Tveir-step verification (2FA) er nauðsynlegt fyrir þetta reikningur.",
    uniqueUsername: "Unique Notandanafn",
    updating: "Updating...",
    uploadCustomPhoto: "Hlaða upp Sérsniðið Mynd",
    userNotFound: "Notandi ekki fannst",
    usernameIsInvalidOrAlreadyTaken: "Notandanafn er invalid eða þegar taken",
    verificationFailedPleaseCheckYourCode: "Verification mistókst. Vinsamlegast check þinn code.",
    verificationToken: "Verification Token",
    verificationTokenIsInvalidOrExpired: "Verification token er invalid eða útrunnið.",
    verifySignIn: "Verify & Sign Í",
    verifyUsingYourRegisteredWebauthnPasskey: "Verify using þinn registered WebAuthn passkey eða tæki biometrics.",
    verifyWithPasskey: "Verify með Passkey",
    verifyingPasskey: "Verifying Passkey...",
    veryStrongSecure: "Mjög Sterkur (Öruggt)",
    veryWeak: "Mjög Veikur",
    welcomeToKurotube: "Velkomin á KuroTúbu!",
    whatAreYourInterests: "Hvað Eru Þinn Interests?",
    youMustAgreeToTheKurotube: "Þú verður agree til KuroTúba Skilmálar af Service.",
    yourEmailHasBeenVerifiedPlease: "Þinn tölvupóstur hefur verið staðfest! Vinsamlegast sign í.",
  },
  analytics: {
    activeDays: "virkt dagar",
    activityIndex0100: "Activity Index (0–100)",
    additionalCountriesBreakdown: "Additional Lönd Breakdown",
    audienceAnalyticsCards: "Áhorfendur analytics cards",
    backToYourAudience: "Til baka til Þinn Áhorfendur",
    clipsCreated: "Brot búið til",
    completeBreakdown: "Klára Breakdown",
    downloadPngCard: "Sækja PNG Spjald",
    failedToRenderKurowrappedCard: "Mistókst til render KuroWrapped spjald.",
    favoriteChannels: "Favorite Rásir",
    hourlyViewingDensity: "Hourly Viewing Density",
    hrs: "hrs",
    index0100: "Index 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped spjald er tilbúið til deila!",
    latestCreation: "Nýjasta Creation",
    latestRelease: "Nýjasta Release",
    nextAudienceCard: "Næsta áhorfendur spjald",
    notesSaved: "Notes vistað",
    onThisDayMemories: "Á Þetta Dagur Memories",
    openFullBreakdown: "Opið fullt breakdown",
    peak: "Peak",
    previousAudienceCard: "Fyrri áhorfendur spjald",
    recentActivity: "Nýlegur Activity",
    selectKurowrappedYear: "Velja KuroWrapped ár",
    selected: "Valið",
    sessionDurationDistribution: "Session Duration Distribution",
    shareCard: "Deila Spjald",
    shares: "Shares",
    swipeTapAnyCardForFull: "Swipe & smella einhver spjald fyrir fullt nánar",
    topVideosLiveStreams: "Efst Myndbönd & Búa Streams",
    topZones: "Efst Svæði",
    totalFollowers: "Samtals Fylgjendur",
    videosDays: "Myndbönd & Dagar",
    viewCategoryDetails: "Skoða flokkur nánar",
    viewWatchesClipsAchievementsFromThis: "Skoða watches, brot & achievements frá þetta dagur í past ár",
    watchTime: "Horfa tími",
    watchTime_2: "Horfa Tími",
    weeklyActivityDistribution: "Weekly Activity Distribution",
    window: "Window",
    yourAudience: "Þinn Áhorfendur",
  },
  search: {
    allDurations: "Allt Durations",
    allQualities: "Allt Qualities",
    allTypes: "Allt Types",
    anytime: "Anytime",
    channels: "Rásir",
    communityCircles: "Samfélag Circles",
    contentChannels: "Efni & Rásir",
    duration: "Duration",
    episode: "Þáttur",
    exploreSearchContent: "Explore & Leita Efni",
    followers: "fylgjendur",
    hasSubtitlesVtt: "Hefur Textar (VTT)",
    highestRated: "Highest Rated",
    insideVideoSubtitles: "Inside Myndband (Textar)",
    long10Min: "Langt (> 10 min)",
    medium110Min: "Miðlungs (1 - 10 min)",
    members: "meðlimir",
    mostPopular: "Mest Vinsæll",
    mostRelevant: "Mest Relevant",
    multiAudioDubbed: "Multi-Hljóð / Dubbed",
    newest: "Nýjasta",
    noMatchingResults: "Nei Matching Niðurstöður",
    quality: "Gæði",
    resetFilters: "Endurstilla Síur",
    season: "Þáttaröð",
    seasons: "Seasons",
    seriesSeasons: "Þáttaröð & Seasons",
    short1Min: "Stutt (< 1 min)",
    showAllContent: "Sýna Allt Efni",
    sortResults: "Raða niðurstöður",
    thisMonth: "Þetta Mánuður",
    thisWeek: "Þetta Vika",
    thisYear: "Þetta Ár",
    tryDifferentKeywordsOrAdjustDuration: "Reyna öðruvísi leitarorð eða adjust duration, gæði, og hlaða upp dagsetning síur.",
    typeWordsOrDialogueSpokenInside: "Slá inn words eða dialogue spoken inside myndbönd í leita bar above til hoppa straight til það moment.",
    uploadDate: "Hlaða upp Dagsetning",
    videoMood: "Myndband Mood",
    videos: "Myndbönd",
    visitChannel: "Heimsækja Rás",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Virkt sessions, 2FA & persónuvernd",
    allTopics: "Allt Topics",
    backToHelpCenter: "Til baka til Hjálpa Miðja",
    clickToUploadScreenshot: "Smella til hlaða upp screenshot",
    closeTopicExplorer: "Loka Topic Explorer",
    configurePipCaptionsDanmaku: "Configure PiP, textar & danmaku",
    contactUs: "Hafa samband Okkur",
    describeYourIssueInDetailIncluding: "Describe þinn issue í detail, including þegar það occurred eða einhver villa skilaboð...",
    didThisOfficialGuideHelpResolve: "Gerði þetta official leiðbeiningar hjálpa resolve þinn issue?",
    documentTableOfContents: "Skjal tafla af contents",
    expandAllSteps: "Stækka Allt Steps",
    failedToSendSupportMessage: "Mistókst til senda stuðningur skilaboð.",
    findGuidesFor60fpsPlaybackDanmaku: "Find leiðbeiningar fyrir 60FPS spilun, danmaku, textar, reikningur stillingar, og án nettengingar geymsla.",
    guideCategories: "Leiðbeiningar Flokkar",
    guideStepsCopiedToClipboard: "Leiðbeiningar steps afritað til clipboard.",
    guideSummary: "Leiðbeiningar Samantekt",
    guidelines: "Leiðbeiningar",
    help: "Hjálpa",
    helpPolicySettings: "Hjálpa & Stefna Stillingar",
    helpCategories: "Hjálpa Flokkar",
    helpCenter: "Hjálparmiðstöð",
    helpSettings: "Hjálpa Stillingar",
    helpTopicExplorer: "Hjálpa Topic Explorer",
    helpTopicSearchResults: "Hjálpa Topic Leita Niðurstöður",
    howCanWeHelp: "Hvernig getur við hjálpa?",
    issueCategory: "Issue Flokkur:",
    issueDescription: "Issue Lýsing:",
    kurotubeHelpCenter: "KuroTúba Hjálpa Miðja",
    kurotubeHelpTopicExplorer: "KuroTúba Hjálpa Topic Explorer",
    loadingMoreTopics: "Hleður meira topics...",
    manageCacheResolution: "Manage skyndiminni & upplausn",
    maximumScreenshotSizeIs5mb: "Maximum screenshot stærð er 5MB",
    noMatchingTopicsFound: "Nei Matching Topics Fannst",
    notHelpful: "Ekki Helpful",
    of: "af",
    officialGuide: "Official Leiðbeiningar",
    officialNotesKuroteamTips: "Official Notes & KuroTeam Tips",
    officialPolicyLegalDocuments: "Official Stefna & Löglegt Skjöl",
    offlineDownloads: "Án nettengingar Niðurhal",
    openHelpTopicExplorer: "Opið Hjálpa Topic Explorer",
    openTopicExplorer: "Opið Topic Explorer",
    playerAudio: "Spilari & Hljóð",
    pleaseDescribeYourIssueMin8: "Vinsamlegast describe þinn issue (min 8 characters)",
    pngJpgUpTo5mb: "PNG, JPG up til 5MB",
    popular: "Vinsæll",
    popularSearches: "Vinsæll searches:",
    prerequisitesRequirements: "Prerequisites & Requirements",
    print: "Print",
    privacy: "Persónuvernd",
    questionsAboutThisPolicyContactKurotube: "Spurningar um þetta stefna? Hafa samband KuroTúba Stuðningur.",
    quickJump: "Fljótt Hoppa",
    quickSelfService: "Fljótt Self-Service",
    readGuide: "Lesa Leiðbeiningar",
    removeScreenshot: "Fjarlægja screenshot",
    reportAnIssue: "Tilkynna Issue",
    screenshotAttachmentOptional: "Screenshot Attachment (Valfrjálst):",
    screenshotPreview: "Screenshot Preview",
    searchHelpTopics: "Leita hjálpa topics",
    searchTopicsDanmakuSubtitlesPip: "Leita topics (danmaku, textar, PiP)...",
    selectACategoryOrSearchStep: "Velja flokkur eða leita step-af-step leiðbeiningar",
    sendHelpMessage: "Senda Hjálpa Skilaboð",
    sendTicketScreenshots: "Senda ticket & screenshots",
    sendingReport: "Sending Tilkynna...",
    show8PopularTopics: "Sýna 8 Vinsæll Topics",
    showing: "Showing",
    stepByStepProcedure: "Step-af-Step Procedure",
    stillNeedHelpSendAnIssue: "Ennþá þarfnast hjálpa? Senda issue tilkynna til official KuroTúba stuðningur lið.",
    supportMessageSavedTheKurotubeSupport: "Stuðningur skilaboð vistað! KuroTúba stuðningur & Admin lið getur umsögn það.",
    terms: "Skilmálar",
    thankYouForYourFeedback: "Þakka þú fyrir þinn endurgjöf!",
    thankYouForYourFeedbackOur: "Þakka þú fyrir þinn endurgjöf! Okkar lið continues improving okkar leiðbeiningar.",
    theHelpTopicYouAreLooking: "hjálpa topic þú eru looking fyrir maí hafa verið uppfært eða moved.",
    topicNotFound: "Topic Ekki Fannst",
    topics: "topics",
    topics_2: "Topics",
    unableToCopyGuideRightNow: "Unable til afrita leiðbeiningar hægri núna.",
    viewGuide: "Skoða Leiðbeiningar",
    yesHelpful: "Já, Helpful",
  },
  misc: {
    more: "...meira",
    clickToTestActiveStateMicro: "(Smella til próf virkt ríki & micro-hreyfimynd)",
    noManualMeaningAdded: "(Nei manual meaning bætt við)",
    you: "(Þú)",
    importFontsCssActive: "@flytja inn fonts.css virkt",
    msg_1ColorPaletteDesignTokens: "1. Litur Palette & Hönnun Tokens",
    msg_2TypographyKurofontShowcase: "2. Typography & KuroFont Showcase",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako Maskot (Chibi Blue Octopus)",
    msg_4CustomSvgIconSet26: "4. Sérsniðið SVG Tákn Set (26 Uniform Tákn)",
    msg_5ReusableBaseUiComponents: "5. Reusable Base UI Components",
    msg_6DigitCodeDoesNotMatch: "6-digit code gerir ekki match. Ensure tæki clock er accurate og reyna aftur.",
    accountIsRestrictedFromCreatingTime: "Reikningur er takmarkað frá creating tími capsules.",
    addedToPlaylist: "Bætt við til spilunarlisti!",
    additionalDetailsOptional: "Additional Nánar (Valfrjálst)",
    allAnimeModernColorTokensKurofont: "Allt anime-modern litur tokens, KuroFont typography, Tako maskot (6 poses), 26 uniform SVG tákn með micro-animations, og reusable base components fyrir upcoming stages.",
    animation: "Hreyfimynd",
    animeVideoTitle: "Anime Video Title",
    appLockPinMustBe4: "Forrit Lock PIN verður vera 4 til 8 digits.",
    approveSuggestion: "Approve tillaga",
    approved: "Samþykkt",
    approvedSkipSegments: "Samþykkt Sleppa Segments",
    audioSyncCalibration: "Hljóð Samstilla Calibration",
    audioVolumeLevel: "Hljóð Hljóðstyrkur Level",
    authenticationIsRequiredForThisAction: "Authentication er nauðsynlegt fyrir þetta action.",
    autoCommunity: "Sjálfvirkt Samfélag",
    autoSync: "Sjálfvirkt-samstilla",
    autoplayMustBeMutedMuted1: "Sjálfvirk spilun (verður vera þaggað / þaggað=1)",
    autoplayNextVideo: "Sjálfvirk spilun Næsta Myndband",
    avatarsBadgesChipsVideoCard: "Avatars, Badges, Chips & Myndband Spjald:",
    backToFullEpisode: "Til baka til Fullt Þáttur",
    blockedUrl: "Lokað á URL",
    browserDoesNotSupportDuetRecording: "Vafri Gerir Ekki Stuðningur Duet Upptaka",
    canvas2dContextIsUnavailable: "Canvas 2D context er ekki í boði",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream er ekki supported í þetta WebView",
    cardRescheduledForTomorrow1Day: "Spjald rescheduled fyrir á morgun (1-dagur interval).",
    changesSavedSuccessfully: "Changes vistað successfully!",
    chapterOrSkipMarkerLabelIs: "Chapter eða sleppa marker merki er nauðsynlegt.",
    chapterTitleEGMainDiscussion: "Chapter titill (e.g., Main Umræða)",
    checkbox: "Checkbox",
    chooseOpmlXmlFile: "Velja.opml /.xml Skrá",
    clear: "Skýrt",
    clearMailbox: "Skýrt mailbox",
    clipTitleIsRequired: "Brot titill er nauðsynlegt.",
    clipsHighlightsAreDisabledByThe: "Brot & Highlights eru óvirkt af höfundur á þetta myndband.",
    commentsAreDisabledOnThisVideo: "Athugasemdir eru óvirkt á þetta myndband.",
    communityChaptersSkipMarkers: "Samfélag Chapters & Sleppa Markers",
    communityCircle: "Samfélag Hringur",
    communityContribution: "Samfélag Contribution",
    communityHighlights: "Samfélag Highlights",
    communityHighlightsAreTurnedOffBy: "Samfélag Highlights eru turned off af höfundur fyrir þetta myndband.",
    communityTrack: "Samfélag Track",
    compareTwoVideosSideBySide: "Compare tveir myndbönd hlið af hlið með valfrjálst Master Clock synchronization",
    configureIceStunTurn: "Configure ICE STUN TURN",
    contentCategory: "Efni Flokkur",
    contentIsLoadedDirectlyFromThe: "Efni er hlaðið directly frá heimabyggð database. Sign í sem Admin til hlaða upp myndbönd eða seed demo gögn.",
    continueOpening: "Halda áfram Opening",
    continuePlayback: "Halda áfram Spilun",
    continueWatchingSeries: "Halda áfram Watching Þáttaröð",
    contribute: "Contribute",
    contributeSubtitleAudioDub: "Contribute Texti / Hljóð Dub",
    contributionsAreDisabledForThisVideo: "Contributions eru óvirkt fyrir þetta myndband.",
    controlOriginal: "Control (Original)",
    copyHtmlTags: "Afrita HTML Merki",
    copyIframe: "Afrita Iframe",
    copyJson: "Afrita JSON",
    copyUrlManuallyFromTheField: "Afrita URL manually frá field.",
    createFirstClip: "Búa til Fyrsta Brot",
    createYourFavoriteMomentClipFirst: "Búa til þinn favorite moment brot fyrsta því samfélag getur atkvæði og build Highlights Reel.",
    creatorCurated: "Höfundur Curated",
    dataExportedToJson: "Gögn exported til JSON",
    databaseResetToDemoData: "Database endurstilla til demo gögn",
    decisionPoint: "Decision Point",
    defaultAudio: "Sjálfgefið Hljóð",
    defaultEmbedAudioTrack: "Sjálfgefið fella inn hljóð track",
    defaultEmbedSubtitle: "Sjálfgefið fella inn texti",
    defaultMicrophone: "Sjálfgefið Hljóðnemi",
    describeTheContextOrTimestampOf: "Describe context eða timestamp af issue...",
    describeThisEpisodeOrSongLyrics: "Describe þetta þáttur eða lag lyrics...",
    destinationDomain: "Destination Domain",
    devMailbox: "Dev Mailbox",
    disableHighlightsTab: "Slökkva Highlights Flipi",
    documentId: "Skjal ID",
    documents: "Skjöl",
    downloadQrSvg: "Sækja QR SVG",
    dueDate: "Due Dagsetning",
    dueNow: "Due Núna",
    duplicate: "Duplicate",
    editPlaylist: "Breyta spilunarlisti",
    editVocabulary: "Breyta vocabulary",
    embedDisabledRestricted: "Fella inn Óvirkt / Takmarkað",
    embedUrl: "Fella inn URL",
    enableDefaultSubtitles: "Virkja Sjálfgefið Textar",
    endSec: "Enda (sec)",
    enterAValidPinToDisable: "Slá inn valid PIN til slökkva Forrit Lock.",
    exampleCyberSakuraEpisode01: "Example: Cyber Sakura Þáttur 01...",
    exampleEnglishFansub: "Example: English (Fansub)",
    experimentConfigurationSavedAndStarted: "Experiment configuration vistað og byrjað.",
    exploreRecommended: "Explore Recommended",
    exported: "Exported:",
    feedIsUnavailable: "Straumur er ekki í boði.",
    feedUrl: "Straumur URL",
    followYourFavoriteCreatorsSoTheir: "Fylgja þinn favorite höfundar því þeirra nýjasta upphleðslur appear í Fylgir flipi.",
    formInputsTextControls: "Form Inputs & Text Controls:",
    from: "Frá:",
    gearClicked: "Gear clicked",
    goHome: "Fara Heim",
    heightPx: "Height (px)",
    hoverForTooltip: "Hover fyrir Tooltip",
    iceServerConfigurationPublicStunOptional: "ICE Server Configuration (Opinbert STUN & Valfrjálst TURN)",
    iframeHtmlCode: "Iframe HTML Code",
    importOpml20SubscriptionsWith: "Flytja inn OPML 2.0 Áskriftir (Með Preview)",
    indexeddbIsNotSupportedInThis: "IndexedDB er ekki supported í þetta environment",
    infoNotificationDisplayed: "Upplýsingar tilkynning displayed!",
    interactiveDrawer: "Interactive Drawer",
    interactiveEventsMustHaveBetween2: "Interactive viðburðir verður hafa between 2 og 4 choices.",
    internetConnectionRestored: "Internet tenging restored!",
    invalidChoice: "Invalid choice.",
    invalidClipTimeRange: "Invalid brot tími range.",
    invalidDateTimeFormatUseYyyy: "Invalid dagsetning/tími format. Nota YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Invalid viðburður timestamp.",
    invalidIanaTimezone: "Invalid IANA tímabelti.",
    invalidMoodSelection: "Invalid mood selection.",
    invalidOpmlFileOrBlockedBy: "Invalid OPML skrá eða lokað á af öryggi check.",
    invalidSettingsValue: "Invalid stillingar value.",
    invalidUrlFormat: "Invalid URL format",
    jsonCopied: "JSON afritað",
    kurotubeFeaturedHighlights: "KuroTúba Featured Highlights",
    kurotubeFeedRefreshed: "KuroTúba straumur refreshed!",
    kurotubeMyNotesBookmarks: "KuroTúba Minn Notes & Bookmarks",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTúba needs myndavél og hljóðnemi leyfi til taka upp þinn reaction alongside original myndband. myndavél mun ekki taka upp automatically þar til þú ýta Taka upp.",
    kurotubeShareLink: "KuroTúba deila tengill",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTúba: Original 60FPS Anime Myndband Streymi",
    learning: "Learning",
    leave: "Fara",
    leftPanel: "Vinstri Spjald",
    less: "minna",
    lightMode: "Ljóst Mode",
    likedYourCommentHyperbubbleAnalogSynth: "Líkaði við þinn athugasemd: \"Hyperbubble analog synth sounds amazing\"",
    link: "Tengill:",
    localDbRoleSimulationJsonExport: "Heimabyggð DB, role simulation & JSON flytja út",
    localVerificationOrPasswordResetEmails: "Heimabyggð verification eða lykilorð endurstilla emails mun appear hér.",
    m: "m",
    mailboxCleared: "Mailbox hreinsað",
    markerAppliedDirectlyToVideo: "Marker applied directly til myndband!",
    markerApprovedMergedIntoVideo: "Marker samþykkt & merged into myndband!",
    masterClockSynced: "Master Clock: Samstillt",
    mastered: "Mastered",
    meaning: "Meaning",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder er ekki í boði í þetta vafri",
    mentionedYouInACommentTakokuro: "Mentioned þú í athugasemd: \"@takokuro check út this nýtt 4K 50fps fractal!\"",
    micMuted: "Mic Þaggað",
    microphonePermissionDeniedEnableRecordAudio: "Hljóðnemi leyfi hafnað. Virkja Taka upp_Hljóð í Andróið/vafri stillingar.",
    millisecondSyncCalibration: "Millisecond samstilla calibration",
    moveHighlightDown: "Hreyfa highlight down",
    moveHighlightUp: "Hreyfa highlight up",
    myNotesBookmarks: "Minn Notes & Bookmarks",
    newPlaylistName: "Nýtt spilunarlisti nafn...",
    nextEp: "Næsta Ep",
    nextSlide: "Næsta slide",
    noDefaultSubtitle: "Nei Sjálfgefið Texti",
    noMatchingVocabularyFound: "Nei matching vocabulary fannst.",
    noVideoSegmentsToStitch: "Nei myndband segments til stitch",
    noVideosInThisCategory: "Nei Myndbönd í Þetta Flokkur",
    notAuthorizedToApplyWinner: "Ekki heimilað til apply winner.",
    notAuthorizedToModifyThisExperiment: "Ekki heimilað til modify þetta experiment.",
    notAuthorizedToRollBackExperiment: "Ekki heimilað til roll til baka experiment.",
    notesExportedToJsonJson: "Notes exported til JSON (.json)",
    notesExportedToMarkdownMd: "Notes exported til Markdown (.md)",
    notesForCreatorOptional: "Notes fyrir Höfundur (Valfrjálst)",
    notification: "Tilkynning",
    now: "Núna",
    oembed10EndpointResponse: "oEmbed 1.0 Endpoint Response",
    officialKurotubeChannel: "Official KuroTúba rás.",
    onlyAdminAccountsAreAllowedTo: "Aðeins Admin reikningar eru leyft til nota þetta fljótt hlaða upp feature.",
    onlyScheduledTimeCapsulesCanBe: "Aðeins scheduled tími capsules getur vera breytt.",
    onlyTheVideoCreatorCanManage: "Aðeins myndband höfundur getur manage Highlights.",
    onlyTheVideoOwnerCanCreate: "Aðeins myndband owner getur búa til /B experiments.",
    onlyTheVideoOwnerCanManage: "Aðeins myndband owner getur manage timeline reactions.",
    onlyTheVideoOwnerOrAdmin: "Aðeins myndband owner eða admin getur approve tillögur.",
    onlyTheVideoOwnerOrAdmin_2: "Aðeins myndband owner eða admin getur manage interactive viðburðir.",
    oopsSomethingWentWrong: "Oops! Something went wrong",
    opml20SubscriptionImport: "OPML 2.0 Áskrift Flytja inn",
    opmlXmlContents: "OPML XML Contents",
    options: "Options",
    originalVideo: "Original myndband",
    pasteOpml20FileContents: "Líma OPML 2.0 skrá contents hér (e.g. <opml version=\"2.0\"><body><outline... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Persónulegt Markdown notes & timestamp markers vistað locally og leita-indexed",
    playAt: "Spila hjá",
    playBoth: "Spila Báðir",
    playlistLinkCopied: "Spilunarlisti tengill afritað!",
    playlistSavedToYourLibrary: "Spilunarlisti vistað til þinn safn",
    pleaseSelectATrackFileFirst: "Vinsamlegast velja track skrá fyrsta.",
    pleaseSignInFirstToReport: "Vinsamlegast sign í fyrsta til tilkynna efni.",
    previewXml: "Preview XML",
    previousSlide: "Fyrri slide",
    privateFeed: "Einka Straumur",
    privateOrScheduledVideosCannotBe: "Einka eða scheduled myndbönd cannot vera embedded eða deilt via fella inn.",
    proposeNewMarker: "Propose Nýtt Marker",
    publicFeedUrl: "Opinbert Straumur URL",
    publicModerationApprovedContentOnly: "Opinbert moderation-samþykkt efni aðeins",
    publishReactionDuet: "Publish Reaction Duet",
    pullDownToRefreshFeed: "Pull down til endurhlaða straumur",
    questionOrPromptTextIsRequired: "Spurning eða prompt text er nauðsynlegt.",
    reEnableHighlights: "Re-virkja Highlights",
    reaction: "Reaction",
    reactionDuetNotAllowed: "Reaction Duet Ekki Leyft",
    reactionDuetPublishedWithOriginalVideo: "Reaction Duet published með original myndband attribution!",
    reactionDuetStudio: "Reaction Duet Studio",
    reactionDuetTitle: "Reaction Duet Titill",
    reactions: "reactions",
    readingRomaji: "Reading / Romaji",
    readyToAdd: "Tilbúið til bæta við",
    readyToTalk: "Tilbúið til tala",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Solomon QR Code",
    refreshingVideosFromDatabase: "Refreshing myndbönd frá database...",
    rejectSuggestion: "Reject tillaga",
    releaseToRefreshFeed: "Release til endurhlaða straumur",
    reportContent: "Tilkynna Efni",
    requestingCameraPermission: "Requesting Myndavél Leyfi...",
    resetTheEntireLocalDatabaseAnd: "Endurstilla entire heimabyggð database og endurhlaða demo gögn?",
    restartHere: "Endurræsa hér",
    restoreAutomaticSelection: "Endurheimta Automatic Selection",
    retake: "Retake",
    rightPanel: "Hægri Spjald",
    rss20Atom10: "RSS 2.0 & Atom 1.0 Straumur",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom feeds eru aðeins í boði fyrir opinbert collections",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection er ekki í boði í þetta WebView environment.",
    saveConfiguration: "Vista Configuration",
    savePlaylist: "Vista spilunarlisti",
    saveToPlaylist: "Vista til Spilunarlisti",
    saveVocabularyFromTheVideoPlayer: "Vista vocabulary frá myndband spilari, practice með SM-2 Flashcards, og flytja út þinn Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Leita tungumál (English, Indonesia, 日本語...)",
    searchMyNotes: "Leita minn notes",
    searchNoteTextBookmarkLabelsOr: "Leita athugasemd text, bookmark labels, eða myndband titles...",
    searchWordReadingMeaning: "Leita word, reading, meaning...",
    selectADocumentToViewJson: "Velja skjal til skoða JSON nánar.",
    selectAVideoToPlay: "Velja myndband til spila",
    selectAnEmailToRead: "Velja tölvupóstur til lesa",
    selectAnOpmlFileOrPaste: "Velja OPML skrá eða líma OPML XML contents fyrsta.",
    selectMicrophone: "Velja hljóðnemi",
    selectReportReason: "Velja Tilkynna Reason",
    selectRole: "Velja role",
    shareEmbedVideo: "Deila & Fella inn Myndband",
    shareLink: "Deila tengill",
    sharePlaylist: "Deila spilunarlisti",
    shareQrEmbed: "Deila, QR & Fella inn",
    showAnswer: "Sýna Svara",
    showPlayerControls: "Sýna spilari controls",
    sideBySide: "Hlið-af-Hlið",
    signInAsOwnerOrAdmin: "Sign í sem owner eða admin til umsögn tillögur.",
    signInFirst: "Sign í fyrsta.",
    signInForStudyMode: "Sign Í fyrir Læra Mode",
    signInToApplyTheExperiment: "Sign í til apply experiment winner.",
    signInToChooseABranch: "Sign í til velja branch eða interactive próf.",
    signInToConfigure2faAuthenticator: "Sign í til configure 2FA authenticator.",
    signInToConfigureVideoHighlights: "Sign í til configure Myndband Highlights.",
    signInToCreateAPlaylist: "Sign í til búa til spilunarlisti",
    signInToCreateAndPublish: "Sign í til búa til og publish brot.",
    signInToEditATime: "Sign í til breyta tími capsule.",
    signInToEnableAppLock: "Sign í til virkja Forrit Lock.",
    signInToFollowChannels: "Sign í til fylgja rásir.",
    signInToLikeThisVideo: "Sign í til líkar við þetta myndband.",
    signInToManageAB: "Sign í til manage /B Experiments.",
    signInToPostAComment: "Sign í til færsla athugasemd.",
    signInToReactToComments: "Sign í til react til athugasemdir.",
    signInToRegisterAPasskey: "Sign í til register Passkey.",
    signInToRollBack: "Sign í til roll til baka.",
    signInToSaveToWatch: "Sign í til vista til Horfa Síðar.",
    signInToScheduleATime: "Sign í til schedule tími capsule.",
    signInToSendDanmaku: "Sign í til senda danmaku.",
    signInToSendTimelineReactions: "Sign í til senda timeline reactions.",
    signInToSuggestChaptersOr: "Sign í til suggest chapters eða sleppa markers.",
    signInToUpdateExperimentStatus: "Sign í til uppfærsla experiment staða.",
    signInToVoteForThe: "Sign í til atkvæði fyrir best moment.",
    signInToVoteOnThis: "Sign í til atkvæði á þetta myndband mood.",
    signInWithAnActiveAccount: "Sign í með virkt reikningur til publish Reaction Duet.",
    signInWithAnActiveAccount_2: "Sign í með virkt reikningur til vista Læra Mode vocabulary.",
    simulatedVerificationPasswordResetEmails: "Simulated verification & lykilorð endurstilla emails",
    slider: "Slider",
    sm2Flashcards: "SM-2 Flashcards",
    sortVocabulary: "Raða vocabulary",
    speaking: "Speaking",
    speakingReleaseToMute: "Speaking (Release til þagga)",
    splitComparisonView: "Split Comparison Skoða",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: ahead af þinn horfa progress (Smella til reveal)",
    startSec: "Byrja (sec)",
    startAtSpecificTimeT: "Byrja hjá specific tími (?t=)",
    startDuetRecording: "Byrja Duet Upptaka",
    startRecommendedVideosAutomatically: "Byrja recommended myndbönd automatically",
    startSeconds: "Byrja sekúndur",
    started4k60fpsPremiereWorldWildlife: "Byrjað 4K 60FPS Frumsýning: Heimur Wildlife Documentary",
    stopReviewDuet: "Stöðva & Umsögn Duet",
    storageFullWhileAssemblingVideoFree: "Geymsla fullt á meðan assembling myndband. Ókeypis up heimabyggð space og reyna aftur.",
    studyModeStudySm2: "Læra Mode (Læra & SM-2)",
    submitContribution: "Submit Contribution",
    submitReport: "Submit Tilkynna",
    submitTrackContribution: "Submit Track Contribution",
    subscribeChannel: "Gerast áskrifandi Rás",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Texti-captured vocabulary & spaced repetition flashcards",
    successToast: "Tókst Toast",
    suggestChaptersSkipIntroOutroVote: "Suggest chapters, sleppa intro/outro, atkvæði, eða approve sem owner",
    suggestionRejected: "Tillaga hafnað.",
    switchTestAccount: "Skipta Próf Reikningur",
    switchToAdminDemoAccount: "Skipta til Admin / Demo Reikningur",
    tabs: "Flipar",
    takoMascotKawaiiModernComponents: "Tako Maskot & Kawaii-Modern Components",
    tapCardToRevealMeaningReading: "Smella spjald til reveal meaning, reading & context sentence",
    targetLanguage: "Target Tungumál",
    technicalDetails: "Technical nánar",
    theCreatorHasDisabledCommunityContributions: "höfundur hefur óvirkt samfélag contributions fyrir þetta myndband.",
    theHighlightsTabIsDisabledFor: "Highlights flipi er óvirkt fyrir þetta myndband.",
    theOriginalCreatorDisabledReactionDuet: "original höfundur óvirkt Reaction Duet leyfi fyrir þetta myndband.",
    theOriginalVideoCreatorDisabledReaction: "original myndband höfundur óvirkt Reaction Duet leyfi fyrir þetta myndband.",
    theVideoOwnerHasDisabledEmbedding: "myndband owner hefur óvirkt embedding fyrir þetta efni.",
    theVotingPeriodForBestMoments: "kosning period fyrir best moments á þetta myndband er lokað.",
    thisDeviceBrowserDoesNotSupport: "Þetta tæki/vafri gerir ekki stuðningur WebRTC hljóðnemi input.",
    thisIsAFriendlyAnimeTooltip: "Þetta er vingjarnlegur anime tooltip!",
    thisSideDrawerCanBeUsed: "Þetta hlið drawer getur vera used fyrir spilunarlistar, horfa-síðar queues, eða fljótt stillingar.",
    thisTotpCodeHasAlreadyBeen: "Þetta TOTP code hefur þegar verið used. Bíða fyrir næsta 30-sekúnda code.",
    thisVideoIsUnavailableForEmbedding: "Þetta myndband er ekki í boði fyrir embedding due til moderation staða.",
    tied: "Tied",
    timeCapsuleIsNoLongerIn: "Tími capsule er nei lengri í scheduled staða.",
    timeCapsuleLengthMustBe1500: "Tími capsule length verður vera 1500 characters eða minna.",
    timeCapsuleTextMustBe1: "Tími capsule text verður vera 1 til 1500 characters.",
    timeCapsuleUnlockTimeMustBe: "Tími capsule unlock tími verður vera í future.",
    timedOutReadingVideoMetadataOr: "Timed út reading myndband metadata eða skrá er corrupted.",
    timelineReactionsAreDisabledByThe: "Timeline reactions eru óvirkt af myndband owner.",
    timingSyncNotesTranslationGlossaryOr: "Timing samstilla notes, þýðing glossary, eða credits...",
    to: "Til:",
    tokenCode: "Token Code",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator er ekki virkt á þetta reikningur.",
    totpCodeOrPasswordVerificationIs: "TOTP code eða lykilorð verification er nauðsynlegt til slökkva 2FA.",
    trackLabel: "Track Merki",
    trendingTopics: "Vinsælt Topics",
    trimClipBeforePublishing: "Trim Brot Áður en Publishing",
    tryPickingAnotherCategoryOrReset: "Reyna picking annar flokkur eða endurstilla sía til Allt.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (valfrjálst)",
    unknownLimitedContainerMetadataInBrowser: "Unknown (limited container metadata í vafri)",
    unlockTimeMustBeInThe: "Unlock tími verður vera í future.",
    unlockingNow: "Unlocking núna",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Unrecognized encrypted TOTP key format.",
    unsupportedPhotoFormatUsePngJpg: "Unsupported mynd format. Nota.png,.jpg,.jpeg,.heic, eða.gif.",
    unsupportedReactionEmoji: "Unsupported reaction emoji.",
    uploadAudioDubFileMp3Wav: "Hlaða upp Hljóð Dub Skrá (.mp3,.wav,.ogg,.m4,.webm)",
    uploadSubtitleFileVttSrtAss: "Hlaða upp Texti Skrá (.vtt,.srt,.ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Nota heyrnartól/earphones á meðan upptaka því original myndband hljóð gerir ekki straumur til baka into þinn hljóðnemi.",
    userAvatar: "Notandi Forsíðamynd",
    usesPublicStunByDefaultFor: "Uses opinbert STUN af sjálfgefið fyrir P2P. Fyrir strict NAT across networks, slá inn þinn eiginn TURN credentials (aldrei hardcoded í forrit).",
    validationGoesHere: "Validation goes hér...",
    verification: "Verification",
    verifyAccount: "Verify Reikningur",
    video: "myndband",
    videoCardClicked: "Myndband Spjald clicked!",
    videoDescriptionSynopsis: "Video Description & Synopsis",
    videoFileCouldNotBeDecoded: "Myndband skrá gæti ekki vera decoded af vafri spilari.",
    videoIsUnavailableForHighlightVoting: "Myndband er ekki í boði fyrir highlight kosning.",
    videoIsUnavailableForTimeCapsules: "Myndband er ekki í boði fyrir tími capsules.",
    videoLinkQrCode: "Myndband tengill QR code",
    viewAllCategories: "Skoða Allt Flokkar",
    viewerReactionDensityMapOnTimeline: "Áhorfandi reaction density map á timeline",
    vocabulary: "Vocabulary",
    vocabularyUpdated: "Vocabulary uppfært.",
    voiceRoomAccessDenied: "Rödd herbergi aðgangur hafnað.",
    voteForTopMomentClipsFrom: "Atkvæði fyrir efst moment brot frá þetta þáttur til feature í Highlights Reel.",
    votingClosed: "Kosning Lokað",
    votingOpen: "Kosning Opið",
    watchNow: "Horfa Núna",
    watchRoomVoiceChat: "Horfa Herbergi Rödd Spjall",
    widthPx: "Width (px)",
    word: "Word",
    youDoNotHavePermissionTo: "Þú gera ekki hafa leyfi til breyta þetta tími capsule.",
    yourAccountIsRestrictedFromVoting: "Þinn reikningur er takmarkað frá kosning.",
    yourReportHasBeenSentTo: "Þinn tilkynna hefur verið sent til KuroTúba moderation lið.",
    yourStoryPathMap: "Þinn Saga Path Map",
    daySun: "Sól",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    sleepModeActiveAutoplayPaused: "Sofa mode virkt — sjálfvirk spilun í hléi.",
    loopRecordingEmptyCors: "Lykkja upptaka er tómt. Gera auðvitað myndband er spilar og supports CORS.",
    noEffect: "Nei Effect",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura Frame",
    studioVignette: "Studio Vignette",
    calculating: "Calculating...",
    fileWord: "skrá",
    msg_28Days: "28 Dagar",
    welcomeYourCommunity: "Velkomin Þinn Samfélag",
    inviteFollowersToStartADiscussion: "Invite fylgjendur til byrja umræða af posting tilbúið-til-nota studio velkomin skilaboð.",
    useTemplate: "Nota Template",
    pinFeaturedPost: "Pin Featured Færsla",
    highlightReleaseSchedulesOrYourLatest: "Highlight release schedules eða þinn nýjasta könnun hjá mjög efst af samfélag straumur.",
    managePin: "Manage Pin",
    growYourCommunity: "Vaxa Þinn Samfélag",
    inviteMoreFansToJoinBy: "Invite meira aðdáendur til ganga í af sharing þinn rás samfélag hub tengill.",
    publicCreatorOnly: "Opinbert • Höfundur Aðeins",
    creatorOnlyPostsModeActive: "Höfundur-aðeins færslur mode virkt",
    creatorOnly: "Höfundur Aðeins",
    myPosts: "Minn færslur",
    saveModerationSettings: "Vista Moderation Stillingar",
    promoteToModerator: "Promote til Moderator",
    memberMutedFor15Minutes: "Meðlimur þaggað fyrir 15 mínútur.",
    mute15Minutes: "Þagga 15 mínútur",
    notFound: "Ekki Fannst",
    noNotifications: "Nei tilkynningar",
    tapToExpand: "Smella til stækka",
    mentionMessageCollapsedTapToShow: "Mention (@) skilaboð collapsed — Smella til sýna",
    kidsProfile: "+ Krakkar Prófíll",
    darkDefault: "Dökkt (Sjálfgefið)",
    light: "Ljóst",
    amoledPureBlack: "AMOLED Pure Black",
    highContrastWcagAaa: "Hátt Contrast (WCAG AAA)",
    fullAnimations: "Fullt Animations",
    reducedMotion: "Reduced Motion",
    offNoTransitions: "Off (Nei Transitions)",
    msg_56pxLarge: "56px (Stórt)",
    comfortableDefault: "Comfortable (Sjálfgefið)",
    shortcutGuide: "Shortcut \"?\"Leiðbeiningar",
    smooth60fps: "Slétt 60fps",
    batterySaver: "Battery Saver",
    maxQuality: "Max Gæði",
    quietHoursOff: "Hljótt Klukkustundir: OFF",
    viewer: "Áhorfandi",
    incognitoOff: "Incognito off",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, Forrit Lock PIN & Sessions",
    preferNotToSay: "Kýs ekki til segja",
    apply: "Apply",
    thatNicknameIsReservedOrDisallowed: "Það gælunafn er reserved eða disallowed.",
    saveAvatar: "Vista Forsíðamynd",
    month: "Mánuður",
    standby: "Standby",
    deviceSettings: "Tæki Stillingar",
    disabledAll: "Óvirkt Allt",
    highBetterQualityClearerImages: "Hátt (Betra gæði, clearer myndir)",
    autoRecommended: "Sjálfvirkt (recommended)",
    adjustsToGiveYouTheBest: "Adjusts til gefa þú best experience fyrir þinn conditions",
    higherPictureQuality: "Hærra picture gæði",
    usesMoreData: "Uses meira gögn",
    dataSaver: "Gögn saver",
    lowerPictureQuality: "Lægri picture gæði",
    higherAudioQuality: "Hærra hljóð gæði",
    availableForSomeVideosWithKurotube: "Í boði fyrir nokkur myndbönd með KuroTúba Úrvals. Uses meira gögn.",
    usesLessData: "Uses minna gögn",
    enableAutoPlay: "Virkja Sjálfvirkt-Spila",
    autoPlayOnWiFiData: "Sjálfvirkt-Spila á Wi-Fi/Gögn-Ókeypis/Farsími",
    default: "Sjálfgefið",
    browserPictureInPictureApiIs: "Vafri Picture-í-Picture API er ekki í boði á þetta vafri; fallback mini-spilari stays virkt.",
    standardMode: "Standard Mode",
    autoBalanceVolumeBetweenDifferentVideos: "Sjálfvirkt-staða hljóðstyrkur between öðruvísi myndbönd",
    highDynamicMode: "Hátt Dynamic Mode",
    retainMoreSoundDetailsButVolume: "Retain meira hljóð nánar, en hljóðstyrkur er minna",
    downloadVideosToSdCardNo: "Sækja myndbönd til SD spjald (nei removable SD spjald detected á þetta tæki)",
    supporterRanksTierBadges: "Supporter Ranks & Tier Badges",
    activeViewersBuildChannelLoyaltyPoints: "Virkt áhorfendur build rás loyalty stig meðan á KuroTúba búa broadcasts til appear á efst supporter board og display rás tier badges. Turning þetta off hides þinn rank á board og disables tier badges.",
    liveWatchExpBonus: "Búa Horfa EXP Bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Þinn KuroTúba reikningur steadily earns bonus EXP á meðan actively watching ongoing búa streams.",
    liveGiftStickerHighlights: "Búa Gjöf & Sticker Highlights",
    animatedStickerMilestonesAndKurocoinSupport: "Animated sticker milestones og KuroMynt stuðningur gjafir sent meðan á útsending appear sem highlighted notices í streymi spjall straumur.",
    copyDiagnosticInfo: "Afrita Diagnostic Upplýsingar",
    submitFeedback: "Submit Endurgjöf",
    notYetCertified: "Ekki Ennþá Certified",
    msg_15Minutes: "15 mínútur",
    msg_30Minutes: "30 mínútur",
    msg_60Minutes: "60 mínútur",
    msg_120Minutes: "120 mínútur",
    postUnpinned: "Færsla unpinned.",
    readMore: "...Lesa meira",
    postPublishedSuccessfully: "Færsla published successfully!",
    showSceneStrip: "Sýna Scene Strip",
    controlA: "Control ()",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "/B experiment drög vistað.",
    addVariantC: "+ Bæta við Variant C",
    optionAExploreNorthCorridor: "Option — Explore Norður Corridor",
    optionBReturnToMainDeck: "Option B — Return til Main Deck",
    startingPreFlightQa: "Starting Pre-Flight QA...",
    startPreFlightQa: "Byrja Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Allt checks passed með nei viðvaranir",
    requiresAudioDecodeVideoMetadata: "Requires hljóð decode + myndband metadata",
    totalViews: "Samtals Áhorf",
    avgWatchTime: "Avg Horfa Tími",
    interactionsReactions: "Interactions & Reactions",
    channelFollowers: "Rás Fylgjendur",
    trafficSources: "Traffic Sources",
    viewerDevices: "Áhorfandi Tæki",
    estimatedRegionCountryLocale: "Estimated Svæði / Land (Locale)",
    submitAppealRequest: "Submit Appeal Request",
    showMore: "Sýna meira",
    anyoneCanSearchForAndView: "Anyone getur leita fyrir og skoða",
    anyoneWithTheLinkCanView: "Anyone með tengill getur skoða",
    onlyYouAndPeopleYouChoose: "Aðeins þú og fólk þú velja getur skoða",
    pickADateAndTimeTo: "Velja dagsetning og tími til gera þinn myndband opinbert eða Frumsýning",
    private: "einka",
    createAdd: "Búa til & Bæta við",
    webhookPaused: "Webhook í hléi.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Delivery attempted og logged (check endpoint CORS/server ef staða er retrying).",
    usageTester: "Usage & Tester",
    documentation: "Documentation",
    neverUsed: "Aldrei used",
    enable: "Virkja",
    sendRequest: "Senda Request",
    localAudioReady: "Heimabyggð hljóð tilbúið",
    cameraUnavailable: "Myndavél Ekki í boði",
    less_2: "Minna",
    notMadeForKids: "Ekki Made fyrir Krakkar",
    practiceMode: "Practice mode",
    holdRiskyChatMessagesForReview: "Hold risky spjall skilaboð fyrir umsögn",
    showTopFansLeaderboardDuringLive: "Sýna Efst Aðdáendur leaderboard meðan á búa",
    grantWatchTimeExpToViewers: "Grant horfa-tími EXP til áhorfendur",
    showLiveMilestoneCelebrations: "Sýna búa milestone celebrations",
    permissionRequired: "Leyfi nauðsynlegt",
    reviewContributions: "Umsögn Contributions",
    commentsDanmaku: "Athugasemdir & Danmaku",
    communityPosts: "Samfélag Færslur",
    hideComment: "Fela athugasemd",
    hideDanmaku: "Fela danmaku",
    attachImageOptional: "Attach Mynd (Valfrjálst)",
    shortsVideo: "Stuttmyndbönd Myndband",
    manageContent: "Manage Efni",
    retentionViewsPerformance: "Retention, áhorf & performance",
    uploadQueue: "Hlaða upp Queue",
    chunkedMultiPartUploads: "Chunked & multi-part upphleðslur",
    premiereSchedule: "Frumsýning Schedule",
    configureCountdownWaitingRoom: "Configure countdown & waiting herbergi",
    statusAppeals: "Staða & Appeals",
    policyAccountReviews: "Stefna & reikningur umsagnir",
    deviceAudio: "Tæki Hljóð",
    addSound: "Bæta við hljóð",
    startShortsRecording: "Byrja Stuttmyndbönd upptaka",
    heldWiFiOnlyUploadIs: "Held (Wi-Fi-aðeins hlaða upp er virkt í Gögn Vistar Stillingar)",
    auto169HdRatioDetection: "Sjálfvirkt (16:9 HD / Ratio Detection)",
    selectVideosToUpload: "Velja myndbönd til hlaða upp",
    recommendedForRegularVideosAutoShorts: "Recommended fyrir regular myndbönd & sjálfvirkt-Stuttmyndbönd",
    publishedDirectlyToTheKurotubeShorts: "Published directly til KuroTúba Stuttmyndbönd straumur",
    groupSequentialEpisodesP1P2Etc: "Hópur sequential þættir (P1, P2, etc.)",
    watchRelatedEpisode: "Horfa related þáttur",
    aiDisclosure: "AI disclosure",
    tags: "Merki",
    includesPaidPromotion: "Includes greitt promotion",
    uploadSubtitlesOrAutoGenerate: "Hlaða upp Textar eða Sjálfvirkt-generate",
    manageMultiLanguageDubbing: "Manage multi-tungumál dubbing",
    manageVideoVersions: "Manage myndband versions",
    thumbnailsPerLanguage: "Thumbnails per tungumál",
    manageVideoChapters: "Manage myndband chapters",
    passedAllPreFlightQaChecks: "Passed allt Pre-Flight QA checks",
    xRayCardAdded: "X-Ray spjald bætt við.",
    addNewXRayCard: "Bæta við Nýtt X-Ray Spjald",
    addXRayCard: "Bæta við X-Ray Spjald",
    suggestionSubmittedForCommunityVotingOwner: "Tillaga submitted fyrir samfélag kosning & owner approval.",
    labelEGAnimeIntroEnd: "Merki (e.g., Anime Intro / Enda Credits)",
    pending: "Í bið",
    removedFromPlaylist: "Fjarlægt frá spilunarlisti",
    linkQr: "Tengill & QR",
    embed: "Fella inn",
    signInToSaveStudyVocabulary: "Sign í til vista læra vocabulary.",
    captureVocabularyLoopLine: "Capture Vocabulary & Lykkja Line",
    saveVocabularyStudyMode: "Vista Vocabulary (Læra Mode)",
    moment: "Moment",
    closeVocabularyForm: "Loka vocabulary form",
    loopThisLine: "Lykkja Þetta Line",
    repeatSegment: "Endurtaka segment",
    loopActive: "Lykkja Virkt",
    loopLine: "Lykkja Line",
    tapAWordFromTheActive: "Smella word frá virkt texti eða breyta directly:",
    wordPhrase: "Word / Phrase",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "Reading (Valfrjálst)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Meaning / Þýðing",
    eGThankYou: "e.g. Þakka þú",
    additionalNotesOptional: "Additional Notes (Valfrjálst)",
    usageContextOrGrammarNotes: "Usage context eða grammar notes...",
    openStudy: "Opið /læra",
    saveToFlashcards: "Vista til Flashcards",
    signInToUseWatchLater: "Sign í til nota Horfa Síðar",
    videoLinkCopiedToClipboard: "Myndband tengill afritað til clipboard!",
    unableToCopyLink: "Unable til afrita tengill",
    videoHiddenFromYourRecommendations: "Myndband falið frá þinn recommendations",
    reportVideo: "Tilkynna Myndband",
    study: "Læra",
    joinVoice: "Ganga í Rödd",
    holdPttOrVKey: "Hold PTT (eða V key)",
    micActive: "Mic Virkt",
    listen: "Hlusta",
    copyOrderNo: "Afrita Order Nei.",
    demoBadgeHidden: "\"DEMO\"badge falið.",
    startingDemoDataGeneration: "Starting demo gögn generation...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "Allt Statuses",
    video_2: "Myndband",
    removedVideo: "Fjarlægt Myndband",
    accountBanned: "Reikningur bannaður.",
    info: "Upplýsingar",
    warning: "Viðvörun",
    thankYouForSupportingThisWeek: "Þakka þú fyrir supporting þetta week's sérstakt þáttur release! Vera tuned fyrir behind--scenes brot í Myndbönd & Stuttmyndbönd flipi.",
    msg_2HoursAgo: "2 klukkustundir síðan",
    openAnimationCollection1BigBuck: "Opið Hreyfimynd Collection #1 — Stórt Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Opið Hreyfimynd Collection #2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Opið Hreyfimynd Collection #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Opið Hreyfimynd Collection #4 — Vor Fjall Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Hratt Motion Vertical Próf — Hátt Frame Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Extreme Action — Hægt Motion Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 dagar síðan",
    verticalOceanWavesHdTropicalScenery: "Vertical Haf Waves — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 dagar síðan",
    polls: "Kannanir",
    writeAPostOrDiscussionFor: "Skrifa færsla eða umræða fyrir þetta rás...",
    joinCircle: "Ganga í Hringur",
    sendAMessageToTheChat: "Senda skilaboð til spjall herbergi...",
    joinCircleToSendMessages: "Ganga í Hringur til senda skilaboð",
    rsvpConfirmed: "RSVP staðfest!",
    watchPartyReminderEnabled: "Horfa Partý reminder virkt!",
    wiFiCellular: "Wi-Fi & Cellular",
    popularTopics: "Vinsæll Topics",
    yourFeedbackHasBeenNotedTo: "Þinn endurgjöf hefur verið noted til improve þetta leiðbeiningar.",
    copySteps: "Afrita Steps",
    collapseAllSteps: "Fella saman Allt Steps",
    kurowrappedCardDownloaded: "KuroWrapped spjald sótt!",
    memoryCardDownloaded: "Minni spjald sótt.",
    clips: "Brot",
    badges: "Badges",
    tapArrowsToBrowseOtherDates: "Smella arrows til browse annað dates",
    allActive: "Allt Virkt",
    archive: "Geyma",
    personal: "Persónulegt",
    directChat: "Direct Spjall",
    unarchived: "Unarchived.",
    notes: "Notes",
    note: "Athugasemd",
    importantPriority: "Mikilvægt & Priority",
    readyToPreview: "Tilbúið til Preview",
    buildDigest: "Build Digest",
    newVideoAlertsFromChannelsYou: "Nýtt myndband alerts frá rásir þú fylgja, athugasemd svör, og interactions mun appear hér í real tími.",
    setPriority: "Set Priority",
    markAsRead: "Mark sem lesa",
    markChannelPriority: "Mark Rás Priority",
    unlockPrivateVault: "Unlock Einka Vault",
    offItemsRemainInThisVault: "Off: Items remain í þetta vault listi en vera sýnilegt í main feeds.",
    vaultQuickHideDisabled: "Vault Fljótt-Fela óvirkt",
    wellbeing: "Wellbeing",
    lockedByAppLockPin: "Locked af Forrit Lock PIN",
    playVideo: "Spila Myndband",
    pauseShort: "Gera hlé Stutt",
    youGuest: "Þú (Guest)",
    noShortsVideos916Yet: "Nei Stuttmyndbönd Myndbönd (9:16) Ennþá",
    resetFiltersToGetBackTo: "Endurstilla síur til fá til baka til enjoying allt KuroTúba Stuttmyndbönd.",
    sendFeedback: "Senda Endurgjöf",
    masterClockFree: "Master Clock: Ókeypis",
    content: "Efni",
    premiere: "Frumsýning",
    appeals: "Appeals",
    allDueCardsCompleted: "Allt Due Cards Klárað!",
    theSm2AlgorithmHasScheduled: "SM-2 algorithm hefur scheduled þinn næsta umsögn session based á þinn mastery.",
    again: "Aftur",
    msg_1Day: "1 dagur",
    hard: "Erfitt",
    good: "Góður",
    easy: "Auðvelt",
    msg_1TokensColors: "1. Tokens & Litir",
    msg_2TypographyKurofont: "2. Typography (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako Maskot (6 Poses)",
    msg_426SvgIconSet: "4. 26 SVG Tákn Set",
    msg_5BaseUiComponents: "5. Base UI Components",
    darkMode: "Dökkt Mode",
    sensorReady: "Sensor Tilbúið",
    network: "Net",
    power: "Power",
    bedtimeModeActiveNow: "Bedtime Mode virkt núna",
    enableBedtimeModeNowTestUi: "Virkja Bedtime Mode Núna (Próf UI Dim)",
    kidsProfileAvailable: "Krakkar Prófíll Í boði",
    sendRecoveryLink: "Senda Recovery Tengill",
    saveNewPassword: "Vista Nýtt Lykilorð",
    passwordReset: "Lykilorð Endurstilla",
    localAccountPasswordResetRequestClick: "Heimabyggð reikningur lykilorð endurstilla request. Smella hnappur below til endurstilla þinn lykilorð.",
    experimentConfigurationSaved: "Experiment configuration vistað.",
    videoTitleAndThumbnailRestoredTo: "Video title and thumbnail restored to pre-experiment baseline.",
    newTrackContributionPendingReview: "Nýtt Track Contribution Í bið Umsögn",
    trackContributionRejected: "Track Contribution Hafnað",
    trackContributionApproved50Exp: "Track Contribution Samþykkt! (+50 EXP)",
    channelNotFound: "Rás ekki fannst.",
    privateOrUnlistedPlaylistsAreNot: "Einka eða unlisted spilunarlistar eru ekki exposed via opinbert feeds.",
    kurotubePlaylist: "KuroTúba Spilunarlisti",
    channelNotFoundInLocalKurotube: "Rás ekki fannst í heimabyggð KuroTúba directory.",
    alreadySubscribed: "Þegar áskrifandi.",
    signInToImportOpmlSubscriptions: "Sign í til flytja inn OPML áskriftir.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulated temporary bilun á meðan writing áskrift.",
    channelIsNoLongerAvailable: "Rás er nei lengri í boði.",
    failedToSubscribeToThisChannel: "Mistókst til gerast áskrifandi til þetta rás.",
    dailyCheckIn: "daily check-í",
    missionRewardClaim: "mission verðlaun claim",
    highlightVote: "highlight atkvæði",
    msg_127001Local2fa: "127.0.0.1 (Heimabyggð + 2FA)",
    verifyYourKurotubeAccount: "Verify Þinn KuroTúba Reikningur",
    ifTheEmailIsRegisteredA: "Ef tölvupóstur er registered, endurstilla tengill hefur verið sent til þinn innhólf (check /dev/mailbox).",
    resetYourKurotubePassword: "Endurstilla Þinn KuroTúba Lykilorð",
    passwordResetLinkHasBeenSent: "Lykilorð endurstilla tengill hefur verið sent til /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Sjálfvirkt-samantekt: Hátt-gæði anime og leikir efni presented af KuroTúba.",
    usernameMustBe330Characters: "Notandanafn verður vera 3-30 characters (lowercase letters, numbers, _,., -)",
    invalidEmailFormat: "Invalid tölvupóstur format",
    videoTitleCannotBeEmpty: "Video title cannot be empty",
    videoTitleMax100Characters: "Video title max 100 characters",
    commentCannotBeEmpty: "Athugasemd cannot vera tómt",
    commentMax2000Characters: "Athugasemd max 2,000 characters",
    clipTitleIsRequired_2: "Brot titill er nauðsynlegt",
    clipDurationMustBeBetween5: "Brot duration verður vera between 5 og 60 sekúndur",
    seriesTitleIsRequired: "Þáttaröð titill er nauðsynlegt",
    seasonTitleIsRequired: "Þáttaröð titill er nauðsynlegt",
    episodeTitleAndVideoReferenceAre: "Þáttur titill og myndband reference eru nauðsynlegt",
    invalidWatchlistStatus: "Invalid watchlist staða",
    seriesRatingMustBeBetween1: "Þáttaröð einkunn verður vera between 1 og 10",
    releaseScheduleMustHaveATitle: "Release schedule verður hafa titill og valid UTC ISO tími",
    subtitleAudioContributionDataIsIncomplete: "Texti/hljóð contribution gögn er incomplete",
    contributionRequestMustIncludeVideoType: "Contribution request verður include myndband, slá inn, og tungumál",
    interactiveEventMustHaveAPrompt: "Interactive viðburður verður hafa prompt og 2-4 choices",
    invalidTimelineReactionEmojiOrTimestamp: "Invalid timeline reaction emoji eða timestamp",
    securityAuditLogRequiresUidAction: "Öryggi audit log requires uid, action, og samantekt.",
    sensitiveDataCannotBeStoredIn: "Sensitive gögn cannot vera stored í audit logs.",
    mfaCredentialsRequireOwnerUid: "MFA credentials require owner uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, eða recovery codes verður ekki vera stored í plaintext.",
    invalidSpoilerProgress: "Invalid spoiler progress.",
    xRayCardRequiresVideoidAnd: "X-Ray spjald requires videoId og titill.",
    xRayCardTimeRangeMust: "X-Ray spjald tími range verður satisfy 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray tillaga requires titill.",
    invalidXRaySuggestionCategory: "Invalid X-Ray tillaga flokkur.",
    invalidXRaySuggestionTimeRange: "Invalid X-Ray tillaga tími range.",
    vocabularyEntryRequiresAWordAnd: "Vocabulary entry requires word og myndband reference.",
    invalidVocabularyTimestamp: "Invalid vocabulary timestamp.",
    sm2StudyCardMustLink: "SM-2 læra spjald verður tengill til vocabulary entry.",
    sm2EaseFactorMinimumIs: "SM-2 ease factor minimum er 1.3.",
    invalidSm2Interval: "Invalid SM-2 interval.",
    invalidPrivateVaultStructure: "Invalid Einka Vault structure.",
    timeCapsuleRequiresVideoAuthorUnlock: "Tími capsule requires myndband, höfundur, unlock tími, og tímabelti.",
    timeCapsuleContentMustBe1: "Tími capsule efni verður vera 1 til 1500 characters.",
    invalidTimeCapsuleUnlockTimeFormat: "Invalid tími capsule unlock tími format.",
    invalidWatchRoomVoiceParticipantData: "Invalid Horfa Herbergi rödd participant gögn.",
    incompleteWebrtcSignal: "Incomplete WebRTC signal.",
    aBExperimentRequiresAtLeast: "/B experiment requires hjá minnst 2 variants og myndband reference.",
    maximum3ThumbnailVariantsAnd2: "Maximum 3 smámynd variants og 2 titill variants per /B experiment.",
    invalidABExperimentTelemetry: "Invalid /B experiment telemetry.",
    invalidABEventType: "Invalid /B viðburður slá inn.",
    invalidCommunityHighlightVote: "Invalid samfélag highlight atkvæði.",
    invalidVideoHighlightConfiguration: "Invalid myndband highlight configuration.",
    invalidHighlightMode: "Invalid highlight mode.",
    invalidPreFlightQaReport: "Invalid Pre-Flight QA tilkynna.",
    settingsDocumentRequiresUidAndGroupid: "Stillingar skjal requires uid og groupId.",
    unsupportedSettingsSchemaVersion: "Unsupported stillingar schema version.",
    feedbackCategoryIsRequired: "Endurgjöf flokkur er nauðsynlegt.",
    feedbackMessageMustBeBetween5: "Endurgjöf skilaboð verður vera between 5 og 4000 characters.",
    kurotubeSecurity: "KuroTúba Öryggi",
    newDeviceLoginDetected: "Nýtt Tæki Login Detected",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator virkt á reikningur.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator óvirkt.",
    totpChallengeVerifiedSuccessfully: "TOTP challenge staðfest successfully.",
    msg_10NewSingleUseRecoveryCodes: "10 nýtt single-nota recovery codes voru generated.",
    invalidOrAlreadyUsedRecoveryCode: "Invalid eða þegar-used recovery code.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Passkey verification succeeded.",
    passkeyRemovedFromAccount: "Passkey fjarlægt frá reikningur.",
    appLockDisabled: "Forrit Lock óvirkt.",
    appLockUnlockedWithPin: "Forrit Lock unlocked með PIN.",
    appLockPinAttemptFailed: "Forrit Lock PIN attempt mistókst.",
    directMessage: "direct skilaboð",
    image: "[Mynd]",
    messageDeleted: "Skilaboð eytt",
    dynamicsPost: "dynamics færsla",
    postComment: "færsla athugasemd",
    casualHangoutForCircleMembers: "Casual hangout fyrir hringur meðlimir",
    episodeTheoriesLoreRecommendations: "Þáttur theories, lore & recommendations",
    yourCircleMembershipRequestHasBeen: "Þinn Hringur aðild request hefur verið accepted.",
    circleRoomMessage: "hringur herbergi skilaboð",
    messageDeletedByModerator: "Skilaboð eytt af moderator",
    messageRemovedByModerator: "Skilaboð fjarlægt af moderator",
    kurotubeModeration: "KuroTúba Moderation",
    accountWarning: "Reikningur Viðvörun",
    accountSuspended: "Reikningur Í bið",
    kurotubeAppealsTeam: "KuroTúba Appeals Lið",
    appealRejected: "Appeal Hafnað",
    timeCapsule: "tími capsule",
    timeCapsuleUnlocked: "Tími Capsule Unlocked",
    videoWasRemovedOrHiddenBy: "Myndband var fjarlægt eða falið af moderation áður en capsule unlocked.",
    videoCommentsWereDisabledByThe: "Myndband athugasemdir voru óvirkt af höfundur þegar unlock tími arrived.",
    timelineReactions: "timeline reactions",
    directMessage_2: "Direct Skilaboð",
    videoReaction: "myndband reaction",
    videoComment: "myndband athugasemd",
    commentReaction: "athugasemd reaction",
    videosSavedToWatchLater: "Myndbönd vistað til horfa síðar.",
    signInToJoinWatchRoom: "Sign í til ganga í Horfa Herbergi Rödd Spjall.",
    yourAccountIsRestrictedFromAccessing: "Þinn reikningur er takmarkað frá accessing rödd spjall.",
    thisPrivateCircleWatchPartyRoom: "Þetta einka Hringur Horfa Partý herbergi getur aðeins vera accessed af Hringur meðlimir.",
    approvedByOwner: "Samþykkt af owner.",
    xmlDocumentsWithExternalDoctypeEntity: "XML skjöl með external DOCTYPE/ENTITY eru hafnað fyrir öryggi (XXE guard).",
    unsafeXmlurl: "Unsafe xmlUrl.",
    unsafeHtmlurl: "Unsafe htmlUrl.",
    unrecognizedFileFormatUseAValid: "Unrecognized skrá format. Nota valid JSON eða OPML skrá.",
  },
};
