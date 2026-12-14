import type { en } from './en';

export const fil: typeof en = {
  common: {
    appName: "KuroTube",
    tagline: "Makabagong Plataporma ng Pag-stream ng Bidyo",
    searchPlaceholder: "Maghanap sa KuroTube",
    upload: "Mag-upload",
    notifications: "Mga Abiso",
    profile: "Propayl",
    login: "Mag-sign sa",
    logout: "Mag-sign out",
    guest: "Bisita",
    settings: "Mga Setting",
    language: "Wika",
    theme: "Tema",
    dark: "Madilim",
    light: "Maliwanag",
    close: "Isara",
    cancel: "Kanselahin",
    confirm: "Kumpirmahin",
    retry: "Subukan Muli",
    loading: "Nagkarga...",
    empty: "Wala pang nilalaman",
    errorTitle: "May Nangyaring Mali",
    errorDesc: "Paumanhin, nagkaroon ng kamalian sa sistema. Pakisubukan muli mamaya.",
    backToHome: "Bumalik sa Tahanan",
    pageNotFound: "Hindi Nahanap ang Pahina",
    pageNotFoundDesc: "Hinalungkat ni Kuro ang buong kailaliman ng dagat pero hindi nahanap ang pahinang ito :(",
    viewAll: "Tingnan Lahat",
  },
  nav: {
    home: "Tahanan",
    shorts: "Maiikling Bidyo",
    subscriptions: "Sundan",
    profile: "Ikaw",
    history: "Kasaysayan",
    playlists: "Mga Listahan ng Pagtugtog",
    watchLater: "Panoorin Mamaya",
    likedVideos: "Mga Nagustuhang Bidyo",
    wallet: "Wallet ng Virtual Coin",
    rewards: "Gantimpala ni Kuro",
    shop: "Tindahan ni Kuro",
    kurotubestudio: "Istudio ng KuroTube",
    helpCenter: "Sentro ng Tulong",
    styleGuide: "Gabay sa Estilo (Dev)",
  },
  kuroCoin: {
    title: "Mga Virtual Coin ng KuroTube",
    totalCoins: "Balanse ng Virtual Coin",
    coinRate: "Virtual Lamang • Walang Halaga sa Tunay na Pera",
    withdrawal: "Tindahan ni Kuro",
    withdrawableBalance: "Kabuuang Kinita",
    balanceUnderReview: "Kabuuang Ginastos",
    monthlyDetails: "Buwanang Talaan ng Coin at EXP",
    income: "Kinita",
    expenditure: "Ginastos",
    viewAllMonths: "Tingnan ang Lahat ng Buwan",
    noRecords: "Wala pang naitalang aktibidad ng coin o EXP para sa panahong ito.",
    buyCoins: "Pang-araw na Pag-check-in at mga Misyon",
    topUp: "Kumita ng Mga Coins",
    exchangeRateNote: "Ang KuroCoins ay 100% virtual. Kitain ang mga ito sa pamamagitan ng oras ng panonood, mga komento, pang-araw na pag-suriin-sa, mga misyon, at pakikipag-ugnayan sa tagalikha — walang bayad na totoong pera o cashout.",
    withdrawalNotice: "Gastusin ang Virtual Mga Coins sa Tindahan ni Kuro para sa mga frame ng avatar, istilo ng danmaku, pakete ng sticker, at damit ng maskot na si Kuro.",
  },
  header: {
    searchAria: "Bar ng paghahanap",
    uploadTooltip: "Mag-upload ng bagong bidyo",
    notificationsTooltip: "Mga abiso ng aktibidad",
    mascotTooltip: "Kumusta! Ako si Kuro, ang opisyal na maskot ng KuroTube!",
    mascotAnimationToggle: "Animasyon ng Maskot",
    voiceListening: "Nakikinig...",
    voiceListeningPlaceholder: "Nakikinig... magsalita ka na ngayon",
    voiceSearchStart: "Simulan ang paghahanap gamit ang boses",
    voiceSearchStop: "Ihinto ang paghahanap gamit ang boses",
    voiceSearchNoMatch: "Hindi makilala ang sinabi mo. Pakisubukang muli.",
    voiceSearchPermissionDenied: "Kailangan ang pahintulot sa mikropono para sa paghahanap gamit ang boses.",
    voiceSearchUnavailable: "Hindi available ang paghahanap gamit ang boses sa aparato na ito.",
  },
  home: {
    heroTitle: "Maligayang Pagdating sa KuroTube!",
    heroSubtitle: "Isang Libre Bidyo Mag-upload Platform, Panoorin original mga bidyo sa stunning kalidad hanggang sa 240 FPS kasama ang isang modern visual tema.",
    exploreBtn: "Tuklasin Nilalaman",
    featuredTitle: "Itinampok Mga Bidyo",
    latestUploads: "Pinakabago Mga Mag-upload",
    categoryAll: "Lahat",
    categoryAnime: "Anime MV",
    categoryGaming: "Paglalaro & Walkthrough",
    categoryMusic: "Cover & Remix",
    categoryTutorial: "Animasyon Tutorial",
    categoryVlog: "Otaku Vlog",
  },
  stages: {
    stage1: "Yugto 1: Pundasyon & Disenyo Sistema (Aktibo)",
    stage2: "Yugto 2: Manlalaro ng Bidyo & Panoorin Pahina",
    stage3: "Yugto 3: Advanced Maghanap & Pag-salain",
    stage4: "Yugto 4: Patayo 60FPS KuroMaiikling Bidyo",
    stage5: "Yugto 5: Kasaysayan, Mga Listahan ng Pagtugtog & Mga Koleksiyon",
    stage6: "Yugto 6: Sundan & Mga kanal",
    stage7: "Yugto 7: Pagpapatunay & Tagagamit Mga akawnt",
    stage8: "Yugto 8: Istudio ng Tagalikha & Pamamahala ng Bidyo",
    stage9: "Yugto 9: Bidyo Mag-upload & Pipeline ng Pagproseso",
    stage10: "Yugto 10: Mga Komento, Danmaku & Mga Interaksiyon",
    stage11: "Yugto 11: Automated AI Mga Matalinong Caption",
    stage12: "Yugto 12: Coins ng Tagalikha & Pagbibigay ng Tip",
    stage13: "Yugto 13: Offline Cache & Modalidad ng Pag-i-sync",
  },
  styleguide: {
    title: "KuroTube Disenyo Sistema & Token Showcase",
    subtitle: "Komprehensibong pagpapakita ng mga design token, tipograpiya, pasadyang set ng aykon na SVG, at mga batayang bahagi ng UI.",
    colorsSection: "1. Paleta ng Kulay & Tema Tokens",
    typographySection: "2. Typography & KuroFont",
    mascotSection: "3. Kuro Mascot (Chibi na Asul na Pugita) 6 Mga Ekspresyon",
    iconsSection: "4. Pasadyang Set ng Aykon na SVG (26 Mga Aykon kasama ang Mga Micro-animasyon)",
    componentsSection: "5. Mga Magagamit Ulit na Batayang Bahagi ng UI",
  },
};

export const filNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube Logo",
  errorLoadTitle: "Nabigo sa I-load Pahina",
  errorLoadFallback: "KuroTube nakaranas ng isang kamalian naglo-i-load ang interface. Pindutin ang pindutan sa ibaba sa subukan muli.",
  actionRetry: "Reload",
  bootFailedTitle: "Nabigo sa Simulan KuroTube",
  bootReload: "Reload",
  shareTitle: "Ibahagi",
  voicePermissionDenied: "Mikropono pahintulot tinanggihan",
  voiceNoMatch: "Hindi speech match",
  voiceTimeout: "Speech timeout",
  voiceAudioError: "Tunog recording kamalian",
  voiceNetworkError: "Network kamalian",
  voiceUnknownError: "Speech kamalian {error}",
  voiceRecognizerUnavailable: "Speech recognition hindi available",
  voiceStartFailed: "Nabigo sa simulan speech recognizer",
  chooserAll: "Piliin Payl (Bidyo, Larawan, Tunog, Dokumento)",
  chooserVideoOrImage: "Piliin Bidyo o Larawan",
  chooserVideo: "Piliin Bidyo",
  chooserAudio: "Piliin Tunog Payl",
  chooserSubtitle: "Piliin Subtitle Payl",
  chooserImage: "Piliin Larawan / GIF",
  chooserFile: "Piliin Payl",
  assetMissingError: "Bundled index.html hindi natagpuan sa assets.",
  appLoadErrorPrefix: "Nabigo sa i-load aplikasyon: {detail}",
  appUnresponsiveError: "Aplikasyon nilalaman ay hindi responding.",
  rendererStoppedError: "WebView renderer stopped unexpectedly.",
} as const;


export interface FilHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface FilHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: FilHelpStepSeed[];
}

export const filVideos = {
  "items": {
    "v1": {
      "title": "Malaki Buck Bunny 4K 60FPS — Blender Buksan Pelikula Showcase [Ultra HD]",
      "timestamp": "2 mga oras nakalipas"
    },
    "v2": {
      "title": "Mabilis Motion Pagsubok 240 FPS Native — Mataas Frame Rate Clarity Pagsubok",
      "timestamp": "5 mga oras nakalipas"
    },
    "v3": {
      "title": "Sintel 4K Master — Buksan Pantasiya Maikli Pelikula [60FPS]",
      "timestamp": "1 araw nakalipas"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animasyon [1080p]",
      "timestamp": "2 mga araw nakalipas"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Istudio Symphonic Konsiyerto",
      "timestamp": "3 mga araw nakalipas"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Dagat Marine Life Exploration HD",
      "timestamp": "4 mga araw nakalipas"
    },
    "v7": {
      "title": "Spring — Bundok Pantasiya Animated Maikli Pelikula [4K]",
      "timestamp": "5 mga araw nakalipas"
    },
    "v8": {
      "title": "ISS Kalawakan Istasyon Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "1 linggo nakalipas"
    },
    "v9": {
      "title": "Tears ng Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "1 linggo nakalipas"
    },
    "h1": {
      "title": "Sintel 4K Master — Buksan Animasyon Feature & Key Scenes",
      "timestamp": "2 mga araw nakalipas",
      "description": "Opisyal bukas-source pantasiya animated pelikula inipresenta sa 4K kasama ang multilingual subtitle suporta.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Malaki Buck Bunny 4K 60FPS — Renderworks Istudio Espesyal Edition",
      "timestamp": "Kahapon",
      "description": "Bukas-source animated maikli pelikula sa 4K 60FPS para sa KuroTube pagpapatugtog benchmarking.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Bundok Prologue & Volumetric Lighting",
      "timestamp": "4 mga araw nakalipas",
      "description": "Poetic animated maikli set sa misty mga bundok kasama ang cinematic volumetric lighting.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Mabilis Motion Pagsubok 240 FPS Native — Mataas Frame Rate Showcase",
      "timestamp": "2 mga oras nakalipas",
      "description": "Native 240 FPS technical motion pagsubok para sa checking frame smoothness at manlalaro responsiveness.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "Istudio ng KuroTube Original — Malaki Buck Bunny 4K 60FPS",
      "timestamp": "22 mga oras nakalipas",
      "description": "Bukas-source 4K 60FPS animated showcase.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Istudio Master Symphony Konsiyerto HD",
      "timestamp": "7 mga araw nakalipas",
      "description": "Orchestral musika pagganap kasama ang crystal-i-clear istudio tunog.",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Behind Ang Scenes: Caminandes Rigging & Animasyon Workflow",
      "timestamp": "10-28",
      "description": "Buksan 3D character rigging, lighting, at compositing breakdown.",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Istudio Chill Session",
      "timestamp": "10-20",
      "description": "Relaxing acoustic musika para sa studying at gumagana kasama ang crisp tunog.",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears ng Steel 4K — Sci-Fi & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "Buksan sci-fi VFX pelikula production showcase sa 4K resolution.",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Buksan Pelikula Archive: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Classic Blender Pundasyon bukas-source pelikula proyekto sa HD resolution.",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Kalawakan Istasyon Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Opisyal NASA 4K 50FPS dokumentaryo footage mula sa Mundo orbit.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Dokumentaryo",
      "timestamp": "Kahapon",
      "description": "Marine wildlife footage sa crisp HD kalidad.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Dokumentaryo ng glacial landscapes at polar klima dynamics.",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Karagatan alon at serene coastal scenery sa HD resolution.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Buksan Animasyon Collection #1 — Malaki Buck Bunny 4K",
      "timestamp": "1 yr nakalipas",
      "description": "Archive ng bukas-licensed 4K 60FPS animasyon.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Buksan Animasyon Collection #2 — Sintel 4K Pantasiya",
      "timestamp": "1 yr nakalipas",
      "description": "Indonesian at Japanese subtitled edition para sa Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Buksan Animasyon Collection #3 — Caminandes Llamigos",
      "timestamp": "11 mos nakalipas",
      "description": "Lighthearted comedy animasyon suitable para sa lahat mga panahon.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Buksan Animasyon Collection #4 — Spring Bundok Prelude",
      "timestamp": "9 mos nakalipas",
      "description": "Kuwento ng isang shepherd at gubat spirits sa misty mga bundok.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Patayo Mabilis Motion 240 FPS Pagsubok — Mataas Frame Precision",
      "timestamp": "1 araw nakalipas",
      "description": "Mataas frame rate 240 FPS pagsubok sa patayo Maiikling Bidyo format.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Aksyon 120 FPS — Mabagal-Motion Clarity",
      "timestamp": "3 mga araw nakalipas",
      "description": "Native 120 FPS mabilis-aksyon clip para sa patayo clarity testing.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Patayo Karagatan Alon — Tropical Dalampasigan Scenery HD",
      "timestamp": "6 mga araw nakalipas",
      "description": "Bukas-licensed mataas-resolution patayo coastal footage.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Inipresenta sa mataas kalidad naka-sa KuroTube. Iyong huli pagpapatugtog position ay nai-i-save awtomatikong so ikaw maaari ipagpatuloy anytime.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Pinakabago KuroTube Bidyo Paglabas [Istudio Showcase]",
    "streamTitle": "KuroTube Stream — Bidyo #{id}",
    "justNowTimestamp": "Lang ngayon",
    "defaultDescription": "Opisyal KuroTube broadcast kasama ang awtomatiko lokal-imbakan pagpapatugtog position tracking.",
    "defaultLikesFormatted": "12.4K"
  }
};

export const filLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTube Mga Tuntunin ng Service",
    "subtitle": "Governing mga panuntunan para sa gamit ang ang KuroTube pag-stream platform, virtual mga gantimpala, at tagalikha mga tool.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "Ng accessing o gamit ang KuroTube, ikaw agree sa comply kasama ang mga ito Mga Tuntunin ng Service at lahat applicable lokal laws.",
          "Ikaw dapat maging at least 13 mga taon luma (o ang pinakamababa digital consent age sa iyong jurisdiction) o gamitin isang supervised Mga bata Profile managed ng isang magulang o guardian."
        ]
      },
      "user-content": {
        "heading": "2. Tagalikha Nilalaman & Intellectual Property",
        "paragraphs": [
          "Mga Creator retain pagmamay-ari ng original anime animations, covers, vlogs, mga subtitle, at mga komento they mag-upload sa KuroTube.",
          "Ikaw ibigay KuroTube isang non-exclusive lisensya sa host, transcode, caption, watermark (kapag pinagana ng ikaw), at distribute iyong nai-publish mga bidyo sa buong feeds at embeds.",
          "Do hindi mag-upload unauthorized copyrighted mga kabanata, malware, o misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtual KuroCoins & Mga Gantimpala",
        "paragraphs": [
          "KuroCoins at Watch-Time EXP ay 100% virtual mga punto earned sa pamamagitan ng komunidad participation at panoorin activity. They carry zero real-money monetary value at hindi maaari maging bought, sold, transferred externally, o redeemed para sa cash."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Panliligalig & Moderation",
        "paragraphs": [
          "Mga account violating aming Komunidad Mga Alituntunin o bypassing recipient Anti-Panliligalig preferences mayo mukha nilalaman removal, komento restriction, temporary suspension, o permanent ban, subject sa aming in-app Appeals process."
        ]
      },
      "contact": {
        "heading": "5. Legal & Suporta Makipag-ugnayan",
        "paragraphs": [
          "Para sa mga tuntunin inquiries o notices, makipag-ugnayan support@kurotube.app o submit isang in-app i-report via Mga Setting -> Tulong at Patakaran -> Send Feedback."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Privacy Policy",
    "subtitle": "Transparent disclosure ng paano KuroTube handles akawnt profiles, mga kagustuhan, lokal imbakan, at seguridad datos.",
    "sections": {
      "data-collected": {
        "heading": "1. Impormasyon Ikaw Provide & Lokal-Una Imbakan",
        "paragraphs": [
          "KuroTube stores iyong account profile (nickname, avatar, kasarian, petsa ng birth, bio, UID), mga setting sa buong lahat 12 core mga kategorya at Advanced tabs, panoorin kasaysayan, mga listahan ng pagtugtog, at offline mga download locally naka-on iyong aparato gamit ang IndexedDB at localStorage.",
          "Aparato-bound mga setting (SD card selection at lokal cache cleanup timestamps) remain strictly naka-on ito aparato at hindi kailanman overwrite iba mga aparato."
        ]
      },
      "privacy-controls": {
        "heading": "2. Iyong Privacy & Safety Controls",
        "paragraphs": [
          "Ikaw kontrol visibility ng mga subscription, nagustuhan mga bidyo, at mga listahan ng pagtugtog, Incognito pagba-browse mode, Kasaysayan Auto-Tanggalin windows (7/30/90 mga araw), Pribado Vault PIN locking, DM smart filters, keyword blocklists, at Anti-Panliligalig restrictions.",
          "Account Seguridad Mga Abiso remain pinagana ng default at maaari pa rin alerto ikaw habang Do Hindi Disturb so unauthorized activity ay hindi kailanman nakatago."
        ]
      },
      "export-deletion": {
        "heading": "3. Datos Export, Retention & Deletion",
        "paragraphs": [
          "Ikaw mayo export isang kumpleto JSON backup o OPML mga subscription payl anytime sa Mga Setting -> Advanced -> Datos at imbakan, o clear app cache space nang wala ang affecting offline mga bidyo.",
          "Privacy at Data Protection mga tanong mayo maging naipadala sa privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube Komunidad Mga Alituntunin",
    "subtitle": "Keeping KuroTube welcoming, spoiler-ligtas, at respectful para sa anime mga tagahanga at mga tagalikha.",
    "sections": {
      "respect": {
        "heading": "1. Maging Respectful & Zero Panliligalig",
        "paragraphs": [
          "Hindi hate speech, doxxing, targeted panliligalig, o unwanted explicit DMs. Mga Creator maaari restrict mga komento, opinions, at pribado mga mensahe sa Sinundan mga account o i-block abusive mga user."
        ]
      },
      "spoilers": {
        "heading": "2. I-tag Anime & Manga Spoilers",
        "paragraphs": [
          "Palagi i-toggle ang Spoiler tag naka-on mga komento, danmaku, o komunidad mga paskil containing kamakailan kabanata plot twists so Spoiler Guard maaari protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Appeals",
        "paragraphs": [
          "I-report mga paglabag direkta mula sa anumang bidyo, komento, o chat, o makipag-ugnayan safety@kurotube.app. Enforcement warnings at removals maaari maging appealed cleanly sa loob Creator Studio."
        ]
      }
    }
  }
};

export const filZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime serye, AMVs, sakuga breakdowns, at pinakabago kabanata mga review.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Serye",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Mga Rekomendasyon"
      }
    },
    "animation": {
      "name": "Animasyon",
      "description": "Original 2D/3D animasyon, CGI, character rigging, at independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animasyon",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Motion Graphics",
        "indie-short": "Indie Maiikling Bidyo"
      }
    },
    "music": {
      "name": "Musika",
      "description": "J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, at original arrangements.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Cover & Acoustic",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Sayaw",
      "description": "Idol sayaw covers, tradisyonal na Nusantara dances, at modern kalye freestyle.",
      "tagline": "Choreography & Yugto",
      "subCategories": {
        "dance-cover": "Sayaw Cover",
        "traditional-dance": "Tradisyonal Sayaw",
        "freestyle": "Freestyle & Kalye"
      }
    },
    "games": {
      "name": "Mga Laro",
      "description": "Exciting gameplay, boss fight mga gabay, lore deep-dives, at esports highlights.",
      "tagline": "Esports, Lore & I-maglaro",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "game-reviews": "Reviews",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Sikat agham, astronomy, cultural kasaysayan, Japanese wika, at logic.",
      "tagline": "Agham, Kasaysayan & Lang",
      "subCategories": {
        "science-space": "Agham & Kalawakan",
        "history-culture": "Kasaysayan & Culture",
        "language": "Wika Natututo"
      }
    },
    "technology": {
      "name": "Tech",
      "description": "Web & Android coding, creative tutorials, gadget mga review, at practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Reviews",
        "uiux-creative": "Disenyo & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Araw vlogs, aesthetic desk setups, productivity routines, at paglalakbay.",
      "tagline": "Vlog, Pag-setup & Paglalakbay",
      "subCategories": {
        "daily-vlog": "Araw Vlog",
        "productivity": "Productivity",
        "travel": "Travel"
      }
    },
    "food": {
      "name": "Food",
      "description": "Homemade ramen mga resipe, kalye pagkain, Japanese desserts, at matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Tahanan Mga resipe",
        "japanese-asian-food": "Japanese & Asian Food",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Mga hayop",
      "description": "Cute pusa moments, karagatan & octopus aquariums, at wildlife education.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Life",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Sports",
      "description": "Fitness workouts, badminton, umaga runs, at tugma analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Pelikula",
      "description": "Indie maikli mga pelikula, cinematography breakdowns, at sinehan kulay grading.",
      "tagline": "Sinehan, Istudio & Indie",
      "subCategories": {
        "short-film": "Maikli Pelikula",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Lahat",
    "anime": "Anime",
    "animation": "Animasyon",
    "music": "Musika",
    "games": "Mga Laro",
    "knowledge": "Agham",
    "technology": "Tech",
    "food": "Food",
    "film": "Pelikula",
    "new_creators": "Bago Mga Tagalikha"
  }
};

export const filSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Akawnt Propayl",
    "time-management": "Oras Management",
    "notification": "Abiso",
    "message-settings": "Mensahe Mga Setting",
    "other-settings": "Iba Mga Setting",
    "quality": "Kalidad",
    "playback": "Pagpapatugtog",
    "data-saving": "Datos Nagse-i-save",
    "downloads": "Mga i-download",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Tulong at Patakaran"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Mag-upload, parisukat-crop, o alisin propayl larawan (max 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Nickname",
      "description": "2–24 characters, profanity-filtered, 7-araw cooldown sa pagitan ng mga pagbabago."
    },
    "S01-03": {
      "label": "Kasarian",
      "description": "Piliin Male, Female, Non-binary, o Prefer hindi sa sabihin."
    },
    "S01-04": {
      "label": "Petsa ng Birth",
      "description": "Accessible petsa picker; hindi hinaharap mga petsa; asks confirmation naka-sa baguhin."
    },
    "S01-05": {
      "label": "Personal Signature",
      "description": "Multiline bio hanggang sa 120 characters kasama ang mabuhay counter."
    },
    "S01-06": {
      "label": "UID (Natatangi Identification)",
      "description": "Nabasa-lamang akawnt identifier kasama ang one-pindutin kopyahin pindutan."
    },
    "S01-07": {
      "label": "QR Code Propayl",
      "description": "Offline-capable propayl QR code kasama ang i-save, ibahagi, at kopyahin kawing."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Araw, lingguhan, at buwanan panoorin-oras tsart kasama ang per-kategorya split at accessible datos talahanayan."
    },
    "S02-02": {
      "label": "Remind me kapag it's bedtime",
      "description": "Malambot hangin-ibaba prompt habang iyong sleep bintana kasama ang 10-min snooze at dismiss."
    },
    "S02-03": {
      "label": "Remind me sa kumuha isang break",
      "description": "Pauses aktibo pagpapatugtog at napili interval (15–90 min) kasama ang Ipagpatuloy o Dismiss."
    },
    "S02-04": {
      "label": "Maiikling Bidyo Feed Limit",
      "description": "Mga palabas Tako ihinto kard kapag araw Maiikling Bidyo panoorin oras reaches limit."
    },
    "S03-01": {
      "label": "Master Lumipat",
      "description": "Nagbubukas aparato OS o browser abiso pahintulot mga setting."
    },
    "S03-02": {
      "label": "Gawin Hindi Disturb",
      "description": "Mga katahimikan non-critical mga abiso habang keeping Akawnt Seguridad alerts aktibo."
    },
    "S03-03": {
      "label": "Interaction Abiso [i-gusto, komento, @]",
      "description": "Tanggapin mga abiso kapag mga tagagamit i-gusto, komento, o @banggitin iyong nilalaman."
    },
    "S03-04": {
      "label": "Naka-iskedyul Digest",
      "description": "Bundle mga i-update sa isang naka-iskedyul abiso digest."
    },
    "S03-05": {
      "label": "Mga Subscription",
      "description": "Notify kapag naka-mag-subscribe mga tagalikha mag-upload bago mga bidyo o premieres."
    },
    "S03-06": {
      "label": "Anime/Drama I-update Mga paalala",
      "description": "Notify kapag tracked anime o drama releases i-drop."
    },
    "S03-07": {
      "label": "Serye I-update Mga paalala",
      "description": "Notify naka-sa bago mga kabanata o mga panahon para sa sinundan serye."
    },
    "S03-08": {
      "label": "Maghanap Nilalaman I-update Mga paalala",
      "description": "Alerts para sa nai-i-save maghanap mga paksa at bago tumutugma mga mag-upload."
    },
    "S03-09": {
      "label": "Iba Subscription/Naka-iskedyul Mga paalala",
      "description": "Additional mga paalala mula sa sinundan mga kanal at premieres."
    },
    "S03-10": {
      "label": "Inirerekomenda Mga Bidyo",
      "description": "Curated bidyo mga rekomendasyon tumutugma iyong interests."
    },
    "S03-11": {
      "label": "Inirerekomenda Ways sa Gumawa",
      "description": "Tagalikha inspiration, uso templates, at remix mga hamon."
    },
    "S03-12": {
      "label": "Aktibidad naka-sa Aking Kanal",
      "description": "Subscriber milestones, komunidad engagement, at kanal mentions."
    },
    "S03-13": {
      "label": "Aktibidad naka-sa Aking Mga Komento",
      "description": "Mga Tugon, tagalikha hearts, at mga i-gusto naka-sa mga komento ikaw ipinaskil."
    },
    "S03-14": {
      "label": "Promotional Nilalaman at Offers",
      "description": "Opt-sa lang announcements para sa seasonal mga kaganapan at itinampok campaigns."
    },
    "S03-15": {
      "label": "Mentions",
      "description": "Notify kapag isa pa tagalikha o tagagamit @mentions iyong handle."
    },
    "S03-16": {
      "label": "Product Mga I-update",
      "description": "Mga paglalabas ng feature, pagpapabuti, at mga anunsyo ng platform."
    },
    "S03-17": {
      "label": "Panoorin naka-sa TV",
      "description": "Mga Abiso kapag casting o pairing kasama ang Smart TV mga aparato."
    },
    "S03-18": {
      "label": "Huwag Paganahin Mga tunog & Vibrations",
      "description": "Ipakita silent mga abiso nang wala ang abiso chimes o haptic vibration."
    },
    "S03-19": {
      "label": "Ngayon Nagpe-maglaro",
      "description": "Ipakita persistent media kontrol abiso habang background pagpapatugtog."
    },
    "S03-20": {
      "label": "Mga iba Reusing Aking Nilalaman",
      "description": "Notify kapag mga manonood gumawa mga clip, mga reaksyon, o duets mula sa iyong mga bidyo."
    },
    "S03-21": {
      "label": "Mag-upload Service Mga Abiso",
      "description": "Alerts para sa mag-upload completion, encoding readiness, at preflight QA mga resulta."
    },
    "S03-22": {
      "label": "Halaga-Nadagdag Service Mga Abiso",
      "description": "Tagalikha mga badge, seasonal misyon mga gantimpala, at virtual coin mga i-update."
    },
    "S03-23": {
      "label": "Akawnt Seguridad Abiso",
      "description": "Critical alerts para sa bago aparato logins, password/PIN mga pagbabago, at MFA."
    },
    "S03-24": {
      "label": "Sa-Aplikasyon Nangunguna Banner Paalala",
      "description": "Ipakita non-nagba-block nangunguna abiso banners habang pagba-mag-browse sa loob KuroTube."
    },
    "S04-01": {
      "label": "Abiso",
      "description": "Paganahin o i-mute incoming direktang mensahe at chat silid mga abiso."
    },
    "S04-02": {
      "label": "Direktang Mensahes Smart Salain",
      "description": "Awtomatikong salain spam, suspicious mga kawing, at unknown sender bursts."
    },
    "S04-03": {
      "label": "Pamahalaan Default Mensahe Listahan ng naka-i-block Mga keyword",
      "description": "Magdagdag, i-toggle, alisin, o i-reset mga keyword iyan awtomatikong itago tumutugma mga mensahe."
    },
    "S04-04": {
      "label": "Mga Tugon & @",
      "description": "Piliin sino maaari notify o reach ikaw sa pamamagitan ng mga tugon at @mentions."
    },
    "S04-05": {
      "label": "Mga I-gusto",
      "description": "Piliin whose mga i-gusto trigger mga abiso naka-sa iyong mga bidyo at mga komento."
    },
    "S04-06": {
      "label": "Bago Mga Tagasunod",
      "description": "Kamakailan Abiso, Hindi Kailanman, o Remind Me buod para sa bago mga tagasunod."
    },
    "S04-07": {
      "label": "Collapse Mentioned Tagagamit Mga Mensahe",
      "description": "Collapse multi-banggitin thread mga mensahe sa compact expandable previews."
    },
    "S04-08": {
      "label": "Listahan ng naka-i-block Management",
      "description": "Tingnan at i-unblock naka-i-block mga tagagamit; nai-sync direkta kasama ang Privacy naka-i-block mga tagagamit."
    },
    "S04-09": {
      "label": "Anti-Panliligalig Abiso",
      "description": "Separately restrict sino maaari paskil mga komento, mga opinyon, o ipadala pribado mga mensahe."
    },
    "S05-01": {
      "label": "I-malinaw Imbakan Kalawakan",
      "description": "Reclaim cached thumbnails at temp datos nang wala ang nagbubura mga i-download o akawnt."
    },
    "S05-02": {
      "label": "Larawan Watermark Mga Setting",
      "description": "Piliin Hindi Pinagana, Gitna ng Larawan, o Tama Ibaba para sa exported/ibinahagi mga larawan."
    },
    "S05-03": {
      "label": "Awtomatiko-Prepare Installation Mga pakete naka-sa Wi-Fi",
      "description": "Pre-stage aplikasyon shell mga i-update lang kapag connected sa unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Awtomatiko-Jump",
      "description": "Offer isang explicit banner prompt kapag ikaw paste/focus kasama ang isang KuroTube kawing."
    },
    "S05-05": {
      "label": "Screenshot Mabilis Pagbabahagi",
      "description": "Mabilis ibahagi pindutan pagkatapos manlalaro frame capture (respects Vault/Incognito mga panuntunan)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Awtomatiko-i-pause pagpapatugtog pagkatapos Hindi Pinagana, 15, 30, 60, 120 min, o Pasadya tagal."
    },
    "S06-01": {
      "label": "Bidyo Kalidad naka-sa Mobile Networks",
      "description": "Awtomatiko (Inirerekomenda), Higher Larawan Kalidad, o Datos Saver naka-sa cellular datos."
    },
    "S06-02": {
      "label": "Bidyo Kalidad naka-sa Wi-Fi",
      "description": "Submenu radyo: Awtomatiko (Inirerekomenda), Higher Larawan Kalidad, o Datos Saver."
    },
    "S06-03": {
      "label": "Tunog Kalidad",
      "description": "Piliin Higher Tunog Kalidad o Normal tunog stream preference."
    },
    "S07-01": {
      "label": "Autoplay Susunod Bidyo",
      "description": "Awtomatikong advance sa ang susunod bidyo o kabanata kapag pagpapatugtog finishes."
    },
    "S07-02": {
      "label": "Double-Pindutin sa Seek",
      "description": "Seek interval mula sa 5 sa 60 mga segundo (hakbang 5s), ginamit para sa double-pindutin at arrow mga susi."
    },
    "S07-03": {
      "label": "Zoom sa Fit Screen",
      "description": "Default bidyo aspect modalidad fills ang viewport nang wala ang itim letterbox mga bar."
    },
    "S07-04": {
      "label": "Larawan-sa-Larawan",
      "description": "Payagan floating Larawan-sa-Larawan pagpapatugtog kung saan supported ng iyong browser/aparato."
    },
    "S08-01": {
      "label": "Datos Nagse-i-save Modalidad",
      "description": "Master lumipat applying datos-conscious mga cap sa buong pag-stream at mga i-download."
    },
    "S08-02": {
      "label": "Reduce Smart I-pag-i-download Kalidad",
      "description": "Cap inirerekomenda background smart mga i-download sa 360p."
    },
    "S08-03": {
      "label": "Reduce I-pag-i-download Kalidad",
      "description": "Awtomatikong cap offline mga i-download sa 480p o lower."
    },
    "S08-04": {
      "label": "Lang I-pag-i-download sa ibabaw Wi-Fi o Unrestricted Datos",
      "description": "I-pause ang mga i-download sa metered cellular network maliban kung tahasang binago."
    },
    "S08-05": {
      "label": "Mag-upload sa ibabaw Wi-Fi Lang",
      "description": "Queue tagalikha bidyo mga mag-upload naka-sa cellular networks hanggang Wi-Fi ay available."
    },
    "S08-06": {
      "label": "Naka-i-mute Pagpapatugtog if Mga feed sa ibabaw Wi-Fi Lang",
      "description": "Huwag Paganahin mobile-datos animated hover/inline previews; i-load naka-sa Wi-Fi lang."
    },
    "S08-07": {
      "label": "Piliin Kalidad para sa Bawat Bidyo",
      "description": "Prompt kalidad choice naka-sa cellular pagpapatugtog instead ng gamit ang default awtomatiko."
    },
    "S08-08": {
      "label": "Mobile Datos Usage Paalala",
      "description": "Notify kapag mataas-bitrate pag-stream uses significant cellular datos."
    },
    "S08-09": {
      "label": "Reduce Bidyo Kalidad",
      "description": "Cap pagpapatugtog bitrate/resolution dynamically sa conserve bandwidth."
    },
    "S09-01": {
      "label": "I-pag-i-download Kalidad",
      "description": "Default offline resolution: 144p, 240p, 360p, 480p, 720p, 1080p, o 1440p."
    },
    "S09-02": {
      "label": "I-pag-i-download sa ibabaw Wi-Fi Lang",
      "description": "Require Wi-Fi koneksyon bago nagsisimula bago bidyo mga i-download."
    },
    "S09-03": {
      "label": "Inirerekomenda Mga i-download",
      "description": "Payagan KuroTube sa suggest o queue smart offline picks naka-sa Wi-Fi."
    },
    "S09-04": {
      "label": "Gamitin SD Kard",
      "description": "I-save offline mga bidyo sa removable SD imbakan kapag available naka-sa Android."
    },
    "S09-05": {
      "label": "Tanggalin Lahat Mga i-download",
      "description": "Alisin lahat offline mga bidyo kasama ang confirmation prompt nagpapakita bilang at freed laki."
    },
    "S09-06": {
      "label": "Available Imbakan",
      "description": "Visual bar ng Internal Imbakan (at SD Kard if kasalukuyan) gamit ang tunay imbakan quota."
    },
    "S10-01": {
      "label": "Hawakan para sa Review",
      "description": "Awtomatikong hawakan flagged o potentially inappropriate mabuhay chat mga mensahe."
    },
    "S10-02": {
      "label": "Nangunguna Mga tagahanga (Leaderboard)",
      "description": "Ipakita ang Nangunguna Mga tagahanga leaderboard habang mabuhay mga stream at mga premiere ng kanal."
    },
    "S10-03": {
      "label": "Panoorin Oras XP",
      "description": "Earn at award mabuhay panoorin-oras EXP patungo sa seasonal mga badge."
    },
    "S10-04": {
      "label": "Superchat & Sticker Celebrations",
      "description": "Ipakita celebratory mga animasyon para sa virtual superchat mga sticker sa mabuhay chat."
    },
    "S11-01": {
      "label": "Accessibility Manlalaro",
      "description": "Panatilihin manlalaro mga kontrol nakikita longer kasama ang i-malinaw focusable skip/caption mga kontrol."
    },
    "S12-01": {
      "label": "Tulong",
      "description": "Buksan Sentro ng Tulong FAQ kasama ang instant maghanap at paksa mga gabay."
    },
    "S12-02": {
      "label": "KuroTube Privacy Policy",
      "description": "Nabasa paano KuroTube protects iyong akawnt, lokal datos, at privacy mga kontrol.",
      "submenuGroupLabel": "Impormasyon Gitna"
    },
    "S12-03": {
      "label": "KuroTube Mga Tuntunin ng Service",
      "description": "Review usage mga panuntunan, tagalikha pagmamay-ari, at virtual coin mga alituntunin.",
      "submenuGroupLabel": "Impormasyon Gitna"
    },
    "S12-04": {
      "label": "Send Feedback",
      "description": "Ipadala bug mga ulat o mga mungkahi direkta sa ang database para sa Admin review.",
      "submenuGroupLabel": "Impormasyon Gitna"
    },
    "S12-05": {
      "label": "Tungkol KuroTube",
      "description": "Aplikasyon bersyon, build hash, bukas-source mga lisensya, PWA i-install, at Komunidad Mga Alituntunin.",
      "submenuGroupLabel": "Impormasyon Gitna"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Akawnt",
      "description": "Sub-profiles, connected identity, at deletion katayuan"
    },
    "adv-appearance": {
      "title": "Appearance",
      "description": "Madilim, Maliwanag, AMOLED, Mataas Contrast, Tema Istudio & motion"
    },
    "adv-language-region": {
      "title": "Wika",
      "description": "Aplikasyon wika at AI paskil translation"
    },
    "adv-player": {
      "title": "Manlalaro",
      "description": "Bilis, loop, remappable keyboard shortcuts, at gestures"
    },
    "adv-audio": {
      "title": "Tunog",
      "description": "SFX, equalizer presets, volume normalization, at tunog tracks"
    },
    "adv-subtitles": {
      "title": "Mga subtitle",
      "description": "Caption sizing, background opacity, bilingual, SDH, AD & Mag-sign Wika"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacity, bilis, at Spoiler Guard kawing"
    },
    "adv-background-playback": {
      "title": "Background pagpapatugtog",
      "description": "Tunog-lamang modalidad at background i-maglaro mga kontrol"
    },
    "adv-data-storage": {
      "title": "Datos at imbakan",
      "description": "Kasaysayan awtomatiko-burahin, cache clearing, pagganap tier, export/import"
    },
    "adv-notifications": {
      "title": "Mga Abiso",
      "description": "Tahimik mga oras, timezone, dalas mga cap, at Smart Digest"
    },
    "adv-privacy": {
      "title": "Privacy",
      "description": "Incognito, Pribado Vault, mga subscription, mga i-gusto, at listahan ng naka-i-block"
    },
    "adv-security": {
      "title": "Seguridad",
      "description": "Password, 2FA/TOTP, Passkeys, Aplikasyon Kandado PIN, aktibo sessions & audit log"
    },
    "adv-parental-controls": {
      "title": "Parental mga kontrol",
      "description": "Mga bata Modalidad, lingguhan mga bata i-iulat, at Maiikling Bidyo/oras PIN kandado"
    },
    "adv-about": {
      "title": "Tungkol",
      "description": "Mga Tuntunin, Privacy Patakaran, Komunidad Mga Alituntunin, Feedback, Mga lisensya"
    }
  },
  "validation": {
    "nicknameLength": "Nickname dapat maging 2 sa 24 characters",
    "nicknameProhibited": "Nickname contains isang reserved o prohibited salita",
    "payloadObject": "Mga Setting payload dapat maging isang object",
    "invalidGender": "Hindi Balido kasarian pagpili",
    "futureDob": "Petsa ng birth hindi maaari maging sa ang hinaharap",
    "signatureMax": "Personal signature max haba ay 120 characters",
    "invalidCertification": "Hindi Balido certification katayuan",
    "breakIntervalRange": "Break interval dapat maging sa pagitan ng 5 at 240 mga minuto",
    "shortsLimitRange": "Maiikling Bidyo limit dapat maging sa pagitan ng 5 at 360 mga minuto",
    "invalidRepliesAudience": "Hindi Balido Mga Tugon & @ manonood opsyon",
    "invalidLikesAudience": "Hindi Balido Mga I-gusto manonood opsyon",
    "invalidFollowersOption": "Hindi Balido Bago Mga Tagasunod opsyon",
    "invalidFieldAudience": "Hindi Balido {field} manonood halaga",
    "invalidBlocklistArray": "Hindi Balido listahan ng naka-i-block mga keyword array",
    "invalidWatermark": "Hindi Balido watermark placement",
    "invalidDefaultImageQuality": "Hindi Balido default larawan kalidad",
    "invalidTimerOption": "Hindi Balido timer opsyon",
    "customTimerRange": "Pasadya timer mga minuto dapat maging sa pagitan ng 1 at 600",
    "invalidSleepReminder": "Hindi Balido sleep paalala opsyon",
    "invalidMobileQuality": "Hindi Balido mobile network kalidad",
    "invalidWifiQuality": "Hindi Balido Wi-Fi kalidad",
    "invalidAudioQuality": "Hindi Balido tunog kalidad",
    "doubleTapRange": "Double-pindutin seek dapat maging 5 sa 60 mga segundo (hakbang 5)",
    "invalidSingleColAutoplay": "Hindi Balido single-column autoplay opsyon",
    "invalidHomepageAutoplay": "Hindi Balido homepage autoplay opsyon",
    "invalidPipSize": "Hindi Balido PiP laki opsyon",
    "invalidAudioDynamic": "Hindi Balido tunog dynamic modalidad",
    "invalidColorFilter": "Hindi Balido kulay salain modalidad",
    "invalidDownloadRes": "Hindi Balido i-pag-i-download resolution",
    "invalidHideControlsDelay": "Hindi Balido itago manlalaro mga kontrol delay",
    "invalidThemeMode": "Hindi Balido tema modalidad",
    "invalidMotionMode": "Hindi Balido motion modalidad",
    "invalidLanguage": "Hindi Balido wika pagpili",
    "invalidAiTranslation": "Hindi Balido AI translation setting",
    "fontScaleRange": "Font scale dapat maging sa pagitan ng 85% at 200%",
    "unknownGroup": "Unknown mga setting grupo: {groupId}"
  }
};

export const filHelpTopics: Record<string, FilHelpTopicSeed> = {
  "art-account-1": {
    "title": "Paano sa Magrehistro isang Bago Akawnt at Authenticate naka-sa KuroTube",
    "summary": "KuroTube offers flexible onboarding para sa bago mga manonood. Ikaw maaari magrehistro isang opisyal akawnt gamit ang na-i-verify Google mag-sign-sa integration o mag-browse nilalaman agad sa pamamagitan ng Bisita Modalidad nang wala ang registering itaas harap.",
    "prerequisites": "Isang aktibo internet koneksyon at isang aktibo Google akawnt if ikaw gusto sa i-sync datos sa buong mga aparato.",
    "notes": "Para sa Bisita Modalidad mga tagagamit, lahat datos ay stored locally naka-sa iyong aparato. Ikaw maaari kawing isang opisyal Google akawnt anytime sa Akawnt Mga Setting nang wala ang losing lokal panoorin kasaysayan.",
    "steps": [
      {
        "title": "Buksan ang Tagagamit Navigation Menu",
        "description": "Naka-sa ang KuroTube tahanan pahina, pindutin ang Tagagamit Propayl aykon sa ang nangunguna-tama sulok o mag-swipe mula sa ang kaliwa gilid sa buksan ang navigation drawer.",
        "keywords": [
          "User Profile",
          "Drawer Menu",
          "KuroTube"
        ]
      },
      {
        "title": "Piliin Iyong Pagpapatunay Method",
        "description": "Pindutin Mag-sign sa kasama ang Google para sa awtomatiko i-sync sa pamamagitan ng Google Credential Manager, o pindutin Mag-browse bilang Bisita if ikaw gusto sa simulan panonood mga bidyo agad nang wala ang credentials.",
        "keywords": [
          "Sign sa kasama ang Google",
          "Credential Manager",
          "Bisita Mode"
        ]
      },
      {
        "title": "Kumpirmahin Consent at Akawnt Pahintulot",
        "description": "Sundan ang One-Pindutin Mag-sign sa prompt ng pahintulot. Kapag beripikasyon nakumpleto, iyong propayl nagiging aktibo kasama ang pag-access sa kasaysayan at mga listahan ng pagtugtog.",
        "keywords": [
          "Isang-Pindot na Pag-sign In",
          "Account Authorization",
          "User Profile"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Gabay sa Nag-a-i-update Ipakita Pangalan, Tagagamit Handle, at Kanal Avatar Larawan",
    "summary": "Bawat tagalikha at anime tagahanga naka-sa KuroTube maaari customize kanilang kanal identity sa build isang distinct at recognizable presence sa ang komunidad.",
    "prerequisites": "Signed-sa tagagamit akawnt kasama ang isang 1:1 JPG, PNG, o WebP larawan para sa ang avatar.",
    "notes": "Kanal handle mga pagbabago ay limited sa dalawang beses bawat 14 mga araw sa panatilihin iyong kanal mga kawing consistent.",
    "steps": [
      {
        "title": "Buksan Iyong Kanal Pahina",
        "description": "Pindutin ang Propayl tab sa ang ibaba navigation bar, pagkatapos piliin Iyong Kanal.",
        "keywords": [
          "Profile",
          "Iyong Channel",
          "Identity"
        ]
      },
      {
        "title": "Buksan ang Identity Nag-e-i-edit Form",
        "description": "Pindutin I-edit Propayl sa ibaba iyong kanal pangalan kard sa buksan ang propayl editor.",
        "keywords": [
          "I-edit Profile",
          "Form"
        ]
      },
      {
        "title": "I-update Mga Detalye at Mag-upload isang Bago Avatar",
        "description": "Ilagay isang bago Ipakita Pangalan at natatangi Kanal Handle (@username format). Pindutin ang kamera aykon naka-sa iyong propayl larawan sa piliin isang bago avatar mula sa iyong aparato.",
        "keywords": [
          "Ipakita Pangalan",
          "Channel Handle",
          "Avatar"
        ]
      },
      {
        "title": "I-save Iyong Mga pagbabago",
        "description": "Review iyong bio text at pinili larawan, pagkatapos pindutin I-save Mga pagbabago. Mga I-update ilapat agad sa buong KuroTube.",
        "keywords": [
          "I-save Changes",
          "KuroTube Network"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Password Recovery Pamamaraan at Handling Locked Mga akawnt",
    "summary": "If ikaw forget iyong password o iyong akawnt ay temporarily locked para sa safety, KuroTube provides encrypted email-batay self-service recovery.",
    "prerequisites": "Pag-access sa ang inbox ng ang email tirahan nakarehistro naka-sa iyong KuroTube akawnt.",
    "notes": "If ang recovery email ay hindi sa iyong primary inbox, suriin iyong Spam o Promotions folder.",
    "steps": [
      {
        "title": "Buksan Akawnt Recovery",
        "description": "Naka-sa ang mag-sign-sa dialog, pindutin ang Forgot Password? kawing beneath ang input bukid.",
        "keywords": [
          "Forgot Password?",
          "Account Recovery"
        ]
      },
      {
        "title": "Ipadala isang I-reset Kawing Request",
        "description": "Ilagay iyong nakarehistro email tirahan at pindutin Ipadala Recovery Kawing.",
        "keywords": [
          "Registered Email",
          "Send Recovery Link"
        ]
      },
      {
        "title": "I-verify Gamit ang ang Seguridad Kawing",
        "description": "Buksan iyong email aplikasyon, locate ang opisyal mensahe mula sa KuroKoponan Seguridad, at pindutin ang beripikasyon kawing sa loob ng nito 15-minuto validity bintana.",
        "keywords": [
          "KuroTeam Seguridad",
          "Beripikasyon Link",
          "15-Minuto Expiry"
        ]
      },
      {
        "title": "Gumawa isang Malakas Bago Password",
        "description": "Piliin isang bago password kasama ang hindi bababa sa 8 characters combining uppercase mga liham, mga numero, at espesyal symbols.",
        "keywords": [
          "Malakas Password",
          "8 Characters",
          "Espesyal Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Multiple Mga akawnt at Lumilipat Tagalikha Kanal Propayls",
    "summary": "Mga tagagamit managing multiple anime mga kanal (tulad ng musika curation at paglalaro mga kanal) maaari lumipat profiles seamlessly nang wala ang repeatedly signing out at bumalik sa.",
    "notes": "Abiso mga kagustuhan ay managed independently para sa bawat kanal propayl.",
    "steps": [
      {
        "title": "Buksan ang Akawnt Switcher",
        "description": "Buksan ang navigation drawer, pagkatapos pindutin ang maliit arrow susunod sa iyong primary propayl pangalan.",
        "keywords": [
          "Drawer",
          "Account Switcher",
          "Primary Profile"
        ]
      },
      {
        "title": "Piliin isang Akawnt o Magdagdag isang Bago One",
        "description": "Pindutin isa pa nai-i-save kanal propayl mula sa ang listahan, o pindutin Magdagdag Akawnt sa kawing isang additional akawnt.",
        "keywords": [
          "Magdagdag Account",
          "Channel Listahan"
        ]
      },
      {
        "title": "Kumpirmahin Session Lumipat",
        "description": "KuroTube agad loads ang pagsasaayos, kasaysayan, at mga pahintulot ng ang napili kanal.",
        "keywords": [
          "Session Lumipat",
          "Permissions"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "Paano sa I-verify isang Bago Email Tirahan Pagkatapos Registration",
    "summary": "Verifying iyong email lets ikaw recover iyong akawnt, tanggapin seguridad alerts, at unlock puno mag-upload at komento mga feature naka-sa KuroTube.",
    "notes": "Beripikasyon mga kawing manatili balido para sa 24 mga oras at maaari maging resent mula sa Akawnt Mga Setting.",
    "steps": [
      {
        "title": "Tingnan ang Iyong Nakarehistro Email Inbox",
        "description": "Buksan ang inbox ng iyong nakarehistro email at tingnan para sa ang opisyal KuroTube Email Confirmation mensahe.",
        "keywords": [
          "Email Beripikasyon",
          "Inbox"
        ]
      },
      {
        "title": "Pindutin Kumpirmahin o Ilagay ang Code",
        "description": "Pindutin I-verify Ngayon sa loob ang email o ilagay ang 6-digit confirmation code sa ang aplikasyon beripikasyon dialog.",
        "keywords": [
          "Confirmation Code",
          "I-verify Ngayon"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Mga panuntunan para sa Choosing isang Natatangi @username Handle at Pasadya Kanal Kawing",
    "summary": "Kanal handles let mga manonood hanapin iyong kanal direkta kasama ang isang @ prefix at ibigay ikaw isang malinis pasadya maikli URL.",
    "notes": "Previously ginamit handles ay released pagkatapos isang 14-araw cooldown period.",
    "steps": [
      {
        "title": "Buksan Handle Mga Setting sa I-edit Propayl",
        "description": "Pumunta sa Propayl > I-edit Propayl at locate ang Kanal Handle bukid.",
        "keywords": [
          "Channel Handle",
          "Maikli URL"
        ]
      },
      {
        "title": "Gamitin Sistema-Pinapayagan Characters",
        "description": "Gamitin 3 sa 30 characters kasama ang lowercase mga liham, mga numero, dots, underscores, o hyphens nang wala ang spaces.",
        "keywords": [
          "Pinapayagan Characters",
          "Natatangi Username"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Nag-mag-upload at Customizing Iyong Tagalikha Kanal Header Banner",
    "summary": "Isang kanal banner provides malapad visual branding at ang nangunguna ng iyong kanal pahina sa buong mga telepono at tablets.",
    "prerequisites": "Prepare isang larawan hindi bababa sa 2048x1152 pixels kasama ang mahalaga text centered sa ang ligtas lugar.",
    "steps": [
      {
        "title": "Buksan Pamahalaan Kanal",
        "description": "Pumunta sa Iyong Kanal at pindutin I-edit Propayl o ang pencil aykon naka-sa ang banner lugar.",
        "keywords": [
          "Channel Banner",
          "I-edit Profile"
        ]
      },
      {
        "title": "Piliin at Crop ang Banner Larawan",
        "description": "Piliin isang larawan mula sa iyong gallery, adjust ang crop so ang core artwork fits mobile viewports, at pindutin I-save.",
        "keywords": [
          "Crop Banner",
          "Ligtas Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Adding Bio Mga paglalarawan, Paglabas Mga iskedyul, at Social Media Mga kawing",
    "summary": "Filling out ang Tungkol seksyon helps bago mga manonood understand iyong anime nilalaman focus at hanapin iyong opisyal komunidad mga kawing.",
    "steps": [
      {
        "title": "Buksan ang Tungkol Bukid sa I-edit Propayl",
        "description": "Pumunta sa Propayl > I-edit Propayl at mag-scroll sa Kanal Paglalarawan.",
        "keywords": [
          "Channel Bio",
          "Tungkol Channel"
        ]
      },
      {
        "title": "Magdagdag ng Opisyal Mga kawing at I-save",
        "description": "Isulat iyong kanal buod at magdagdag hanggang sa 5 na-i-verify panlabas mga kawing tulad ng X, Discord, o iyong tagalikha site.",
        "keywords": [
          "Social Mga link",
          "Release Schedule"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility at Applying para sa ang Kanal Na-i-verify Badge",
    "summary": "Ang na-i-verify checkmark confirms ang authenticity ng opisyal studios, VTubers, anisong musicians, o sikat mga tagalikha naka-sa KuroTube.",
    "prerequisites": "hindi bababa sa 10,000 aktibo mga subscriber, isang kumpleto propayl, at consistent original mga mag-upload.",
    "steps": [
      {
        "title": "Pag-check-in Eligibility sa Istudio ng Tagalikha",
        "description": "Buksan Propayl > Istudio ng Tagalikha > Beripikasyon Katayuan sa suriin awtomatiko eligibility criteria.",
        "keywords": [
          "Na-i-verify Badge",
          "Beripikasyon Status"
        ]
      },
      {
        "title": "Submit ang Authenticity Review Form",
        "description": "Attach brand identity proof o opisyal portfolio mga kawing, at wait 5–7 negosyo mga araw para sa KuroKoponan review.",
        "keywords": [
          "Authenticity Review",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Feature Differences Sa pagitan ng Bisita Modalidad at Nakarehistro Mga akawnt",
    "summary": "Understand ang differences sa pagitan ng pagba-mag-browse bilang isang Bisita at signing sa kasama ang isang opisyal akawnt so ikaw maaari piliin ano suits iyong kailangan.",
    "steps": [
      {
        "title": "Pag-check-in Bisita Modalidad Capabilities",
        "description": "Sa Bisita Modalidad, ikaw maaari freely panoorin 60FPS mga bidyo, maghanap nilalaman, at panatilihin lokal kasaysayan naka-sa one aparato.",
        "keywords": [
          "Bisita Mode",
          "Lokal Kasaysayan"
        ]
      },
      {
        "title": "Unlock Puno Mga feature ng Signing Sa",
        "description": "Mag-sign sa sa mag-subscribe sa mga kanal, paskil Danmaku, gamitin KuroCoin, at i-sync mga listahan ng pagtugtog sa ang ulap.",
        "keywords": [
          "Opisyal Account",
          "Cloud Sync"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Bisita Modalidad Kasaysayan at Nai-i-save Mga listahan sa isang Bago Akawnt",
    "summary": "Kapag ikaw i-upgrade mula sa Bisita Modalidad sa isang opisyal akawnt, iyong kamakailan lokal panoorin kasaysayan at nai-i-save mga listahan merge cleanly.",
    "steps": [
      {
        "title": "Mag-sign sa mula sa isang Aktibo Bisita Session",
        "description": "Buksan ang Drawer o Propayl habang sa isang Bisita session, pagkatapos pindutin Mag-sign sa o Magrehistro.",
        "keywords": [
          "Datos Migration",
          "Bisita Session"
        ]
      },
      {
        "title": "Approve Merging Lokal Datos",
        "description": "Kapag prompted, piliin Merge Lokal Kasaysayan sa transfer Panoorin Mamaya at aparato kasaysayan sa iyong akawnt.",
        "keywords": [
          "Merge Kasaysayan",
          "Panoorin Mamaya"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Lumilipat Aplikasyon Interface Wika Sa pagitan ng Indonesian at English",
    "summary": "KuroTube supports instant mabuhay wika lumilipat sa buong ang interface nang wala ang restarting ang aplikasyon.",
    "steps": [
      {
        "title": "Buksan Ipakita Mga Setting",
        "description": "Buksan Mga Setting mula sa ang sidebar o propayl menu, pagkatapos piliin Ipakita & Aplikasyon.",
        "keywords": [
          "Wika Mga Setting",
          "Ipakita & App"
        ]
      },
      {
        "title": "Piliin Iyong Nais Wika",
        "description": "Piliin English o Bahasa Indonesia sa ang wika selector. Lahat navigation mga label at mga menu i-update agad.",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "Paano sa Request Permanent Akawnt Deletion at ang 14-Araw Grace Period",
    "summary": "Mga tagagamit maaari permanently tanggalin kanilang akawnt at personal datos kasama ang isang 14-araw grace panahon nagpoprotekta laban sa accidental deletion.",
    "notes": "Habang ang 14-araw grace period, ikaw maaari kanselahin deletion anytime ng signing bumalik sa.",
    "steps": [
      {
        "title": "Pag-access Deletion Mga opsyon sa Mga Setting",
        "description": "Pumunta sa Mga Setting > Akawnt & Seguridad at mag-scroll sa ang Danger Zone at ang ibaba.",
        "keywords": [
          "Tanggalin Account",
          "Danger Zone"
        ]
      },
      {
        "title": "Kumpirmahin Deletion Iskedyul",
        "description": "Pindutin Request Akawnt Deletion at kumpleto beripikasyon. Ang akawnt enters isang 14-araw hawakan bago permanent removal.",
        "keywords": [
          "14-Araw Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling isang Akawnt Deletion Request Bago ang Deadline",
    "summary": "If ikaw baguhin iyong mind pagkatapos nag-i-iskedyul akawnt closure, ikaw maaari restore iyong akawnt sa one pindutin.",
    "steps": [
      {
        "title": "Mag-sign Bumalik Sa ang Naka-iskedyul Akawnt",
        "description": "Mag-sign sa gamit ang iyong email at password bago ang naka-iskedyul deletion petsa.",
        "keywords": [
          "Kanselahin Account Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Pindutin Kanselahin Deletion",
        "description": "Buksan Mga Setting > Akawnt & Seguridad at pindutin Kanselahin Akawnt Deletion sa restore puno services.",
        "keywords": [
          "Account Recovery",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Nag-i-download isang Kopyahin ng Iyong Personal Datos at Aktibidad Archive",
    "summary": "Datos export lets ikaw bumalik itaas panoorin kasaysayan, mga komento, at bidyo metadata sa JSON o CSV format.",
    "steps": [
      {
        "title": "Buksan Privacy & Datos Mga Setting",
        "description": "Navigate sa Mga Setting > Privacy & Datos at piliin Export Aking Datos.",
        "keywords": [
          "Export Datos",
          "Personal Archive"
        ]
      },
      {
        "title": "Piliin Mga Kategorya at I-pag-i-download Payl",
        "description": "Pag-check-in ang datos mga kategorya sa include at pindutin Gumawa Archive. Isang i-pag-i-download kawing ay naipadala sa iyong na-i-verify email.",
        "keywords": [
          "JSON",
          "CSV",
          "I-download Archive"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking at Nagbabago ang Primary Email Tirahan naka-sa KuroTube",
    "summary": "Nag-a-i-update iyong primary email ensures seguridad alerts at mga abiso panatilihin arriving if iyong luma inbox ay retired.",
    "steps": [
      {
        "title": "Pumunta sa Akawnt & Seguridad Mga Setting",
        "description": "Buksan Mga Setting at piliin Nakarehistro Email at ang nangunguna ng ang Akawnt & Seguridad tab.",
        "keywords": [
          "Change Email",
          "Primary Email"
        ]
      },
      {
        "title": "I-verify Pagmamay-ari ng Luma at Bago Mga email",
        "description": "Kumpirmahin sa pamamagitan ng ang OTP naipadala sa iyong luma email, pagkatapos pindutin ang activation kawing sa iyong bago inbox.",
        "keywords": [
          "I-verify Bago Email",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Propayl Online Katayuan at Komunidad Availability",
    "summary": "Ikaw maaari kontrol whether ang berde online indicator dot naka-sa iyong avatar ay nakikita sa mga tagalikha at mga kaibigan.",
    "steps": [
      {
        "title": "Buksan Propayl Privacy Mga Setting",
        "description": "Pumunta sa Propayl > Mga Setting > Privacy & Datos.",
        "keywords": [
          "Online Status",
          "Profile Privacy"
        ]
      },
      {
        "title": "toggle Presence Indicator Naka-sa o Naka-off",
        "description": "I-lumipat ang Ipakita ang Online Katayuan naka-sa o naka-off batay sa iyong privacy preference.",
        "keywords": [
          "Berde Dot",
          "Privacy"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Nagsi-sync Propayl at Mga Kagustuhan Sa buong Telepono at Tablet",
    "summary": "Mga Listahan ng Pagtugtog, pagpapatugtog pag-unlad, at ipakita mga kagustuhan awtomatikong i-sync kapag ikaw mag-sign sa naka-sa isa pa aparato.",
    "steps": [
      {
        "title": "Gamitin ang Pareho Google o Email Akawnt",
        "description": "I-verify both mga aparato ay signed sa ang identical KuroTube akawnt ID.",
        "keywords": [
          "Sync",
          "Multi-Aparato"
        ]
      },
      {
        "title": "Pull Ibaba sa Refresh Datos",
        "description": "Pull ibaba sa refresh naka-sa Propayl o Tahanan sa agad i-load iyong pinakabago panoorin pag-unlad.",
        "keywords": [
          "Pull sa Refresh",
          "Panoorin Pag-unlad"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Nagbabago Iyong Akawnt Password Periodically sa Seguridad Mga Setting",
    "summary": "Nag-a-i-update iyong password regularly helps protektahan tagalikha mga akawnt laban sa credential leaks naka-sa third-salu-salo services.",
    "steps": [
      {
        "title": "Buksan ang Baguhin Password Form",
        "description": "Pumunta sa Mga Setting > Akawnt & Seguridad at hanapin ang Baguhin Password panel.",
        "keywords": [
          "Change Password",
          "Account Seguridad"
        ]
      },
      {
        "title": "Ilagay Kasalukuyan at Bago Passwords",
        "description": "Ilagay iyong kasalukuyan password, i-type isang bago password ng hindi bababa sa 8 characters at kumpirmahin ito, pagkatapos pindutin I-save.",
        "keywords": [
          "Kasalukuyan Password",
          "Bago Password"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Pampubliko Propayl Mga kard naka-sa Iyong Kanal Pahina",
    "summary": "Iyong pampubliko propayl kard displays subscriber bilang, kabuuang mga bidyo, at isang maikli buod nakikita sa mga bisita.",
    "steps": [
      {
        "title": "Preview Iyong Pampubliko Kanal",
        "description": "Buksan Propayl at pindutin Tingnan Kanal sa inspect paano mga bisita makita iyong kanal.",
        "keywords": [
          "View Channel",
          "Profile Card"
        ]
      },
      {
        "title": "Adjust Layout at Visibility",
        "description": "Gamitin privacy toggles sa decide whether iyong mga subscription listahan at nagustuhan mga bidyo lumitaw naka-sa pampubliko mga tab.",
        "keywords": [
          "Pampubliko Tabs",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Adding isang Backup Telepono Numero para sa Emergency Recovery",
    "summary": "Isang aktibo mobile telepono numero serves bilang isang mabilis fallback if ikaw lose pag-access sa iyong primary email inbox.",
    "steps": [
      {
        "title": "Buksan Akawnt Seguridad Mga Setting",
        "description": "Navigate sa Mga Setting > Akawnt & Seguridad at piliin Recovery Telepono.",
        "keywords": [
          "Telepono Numero",
          "Emergency Recovery"
        ]
      },
      {
        "title": "I-verify ang 6-Digit SMS Code",
        "description": "Ilagay iyong telepono numero kasama ang bansa code (e.g. +62) at submit ang 6-digit SMS code.",
        "keywords": [
          "SMS Code",
          "Bansa Code"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Temporary Akawnt Suspension Notices",
    "summary": "Understand temporary suspension reasons at paano sa submit isang opisyal apela if isang restriction ay triggered mistakenly.",
    "steps": [
      {
        "title": "Nabasa ang Notice Reason",
        "description": "Review ang restriction mga detalye naipadala sa iyong nakarehistro email o ipinapakita sa ang mag-sign-sa banner.",
        "keywords": [
          "Sinuspinde ang Account",
          "Patakaran Paglabag"
        ]
      },
      {
        "title": "Submit isang Apela sa pamamagitan ng Suporta Form",
        "description": "Pindutin Submit Apela at clearly explain ang context so mga moderator maaari review iyong akawnt katayuan.",
        "keywords": [
          "Submit Apela",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Setting Oras Zone Mga Kagustuhan at Premiere Petsa Formats",
    "summary": "Oras zone mga setting ensure anime Premiere countdowns at bago kabanata paglabas mga iskedyul reflect iyong lokal oras accurately.",
    "steps": [
      {
        "title": "Buksan Ipakita & Aplikasyon Mga Setting",
        "description": "Pumunta sa Mga Setting > Ipakita & Aplikasyon at locate Oras Zone.",
        "keywords": [
          "Oras Zone",
          "Lokal Oras"
        ]
      },
      {
        "title": "Paganahin Awtomatiko Aparato Detection",
        "description": "Piliin Sundan Sistema Oras Zone o manwal piliin isang zone tulad ng Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Premiere Schedule"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Negosyo, VTuber Agency, at Musika Label Brand Mga akawnt",
    "summary": "Brand mga akawnt payagan multiple mga manager sa operate isang opisyal kanal nang wala ang pagbabahagi ang primary maaari-ari password.",
    "steps": [
      {
        "title": "Convert sa isang Brand Kanal sa Istudio",
        "description": "Buksan Istudio ng Tagalikha > Kanal Mga Setting > Koponan Mga pahintulot.",
        "keywords": [
          "Brand Account",
          "VTuber Agency"
        ]
      },
      {
        "title": "Anyayahan Trusted Mga manager o Editors",
        "description": "Ilagay koponan miyembro mga email at assign sila roles bilang Manager, Editor, o Analytics Manonood.",
        "keywords": [
          "Koponan Roles",
          "Channel Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Google One-Pindutin Mag-sign-Sa Failures naka-sa Android",
    "summary": "If ang Google mag-sign-sa prompt fails sa lumitaw o i-load iyong akawnt, sundan mga ito Credential Manager troubleshooting mga hakbang.",
    "steps": [
      {
        "title": "Ensure Google I-maglaro Services Ay Installed at Aktibo",
        "description": "Pag-check-in para sa Google I-maglaro Services mga i-update naka-sa iyong Android aparato at i-verify hindi bababa sa one Google akawnt ay signed sa.",
        "keywords": [
          "Google Maglaro Services",
          "One-Pindutin"
        ]
      },
      {
        "title": "Gamitin ang Alternative Email sa Pag-mag-sign-Sa",
        "description": "If mga isyu persist naka-sa non-GMS mga aparato, gamitin Mag-sign sa kasama ang Email & Password naka-sa ang mag-sign sa screen.",
        "keywords": [
          "Alternative Login",
          "Email Password"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Out Safely naka-sa Ibinahagi Mga Aparato",
    "summary": "Palagi mag-sign out pagkatapos gamit ang isang borrowed telepono o tablet so iyong panoorin kasaysayan at KuroCoin balanse manatili pinoprotektahan.",
    "steps": [
      {
        "title": "Buksan ang Akawnt Menu sa ang Nangunguna-Tama Sulok",
        "description": "Pindutin iyong propayl avatar sa ang header o buksan ang Propayl tab sa ang ibaba navigation bar.",
        "keywords": [
          "Mag-sign Out",
          "Ibinahagi Aparato"
        ]
      },
      {
        "title": "Piliin ang Mag-sign out at I-malinaw ang Session Cache",
        "description": "Pindutin Mag-sign out. Ang aplikasyon clears iyong aktibo session token at safely returns sa Bisita Modalidad.",
        "keywords": [
          "Mag-sign Out",
          "Session Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Gabay sa Panonood 60FPS Ultra HD Anime at Resolution Mga Setting",
    "summary": "KuroTube ay built sa i-maglaro anime at aksyon animasyon at native 60FPS mataas frame mga rate, delivering noticeably smoother fight choreography at visual effects kaysa pamantayan mga manlalaro.",
    "prerequisites": "Pinakamababa internet koneksyon bilis ng 10 Mbps para sa 1080p 60FPS at 25 Mbps para sa 4K UHD.",
    "notes": "If iyong internet bilis fluctuates, KuroTube intelligently enables adaptive bitrate pag-stream sa panatilihin pagpapatugtog makinis.",
    "steps": [
      {
        "title": "Buksan Manlalaro ng Bidyo Mga Setting",
        "description": "Habang isang bidyo ay nagpe-maglaro, pindutin ang screen sa reveal ang manlalaro mga kontrol, pagkatapos pindutin ang Gear (Mga Setting) aykon sa ang nangunguna-tama sulok.",
        "keywords": [
          "Manlalaro Mga kontrol",
          "Gear Icon",
          "Mga Setting"
        ]
      },
      {
        "title": "Piliin Bidyo Kalidad Menu",
        "description": "Sa ang pop-itaas menu, piliin Bidyo Kalidad. Ikaw ay makita isang listahan ng available resolutions labeled kasama ang 60FPS.",
        "keywords": [
          "Bidyo Kalidad",
          "60FPS Resolution",
          "1080p60"
        ]
      },
      {
        "title": "Ilapat Nais Resolution",
        "description": "Piliin 1080p 60FPS o 4K 60FPS. Ang manlalaro transitions seamlessly nang wala ang interrupting tunog pagpapatugtog.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "Paano sa Gamitin Larawan-sa-Larawan (PiP) at Mini Manlalaro",
    "summary": "Larawan-sa-Larawan (PiP) lets ikaw panoorin anime mga kabanata sa isang floating mini bintana habang gamit ang iba apps o pagba-mag-browse KuroTube.",
    "prerequisites": "Larawan-sa-Larawan (PiP) pahintulot ay pinagana sa iyong Android aparato sistema mga setting.",
    "notes": "Sa isara ang PiP bintana, simply i-drag ito sa ang dismiss X at ang ibaba ng iyong screen.",
    "steps": [
      {
        "title": "I-maglaro Bidyo sa Pamantayan o Fullscreen Tingnan",
        "description": "Simulan nagpe-maglaro iyong napili anime bidyo, pagkatapos pindutin ang screen sa ipakita ang manlalaro kontrol bar.",
        "keywords": [
          "Kontrol Bar",
          "Anime Bidyo"
        ]
      },
      {
        "title": "Pindutin ang Aykon ng Larawan-sa-Larawan",
        "description": "Pindutin ang PiP (dual-screen) pindutan sa ang ibaba manlalaro mga kontrol, o pindutin iyong Android Tahanan pindutan/gesture habang pagpapatugtog ay aktibo.",
        "keywords": [
          "PiP Icon",
          "Dual Screen",
          "Tahanan Pindutan"
        ]
      },
      {
        "title": "Ilipat at Resize ang Mini Bintana",
        "description": "I-drag ang floating bintana sa anumang sulok ng iyong screen o resize ito gamit ang isang two-finger pinch-sa-zoom gesture.",
        "keywords": [
          "Floating Bintana",
          "Pinch-to-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Teatro Modalidad at Screen Awtomatiko-Rotation Mga Setting",
    "summary": "Teatro Modalidad provides isang cinematic viewing frame ng widening ang manlalaro sa buong ang viewport nang wala ang hiding mga komento o mga paglalarawan.",
    "notes": "Ikaw maaari kandado screen orientation sa pigilan accidental rotation gamit ang ang Rotation Kandado i-toggle sa ang mabilis manlalaro menu.",
    "steps": [
      {
        "title": "Buksan Bidyo Ipakita Mga kontrol",
        "description": "Pindutin ang nagpe-maglaro bidyo screen at locate ang Teatro Modalidad aykon naka-sa ang tama gilid ng ang kontrol bar.",
        "keywords": [
          "Theater Mode",
          "Bidyo Mga kontrol"
        ]
      },
      {
        "title": "Lumipat sa Cinematic Fullscreen Orientation",
        "description": "Pindutin ang Fullscreen pindutan o rotate iyong telepono sa landscape orientation if sistema Awtomatiko-Rotate ay pinagana.",
        "keywords": [
          "Fullscreen",
          "Auto-Rotate",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Pag-configure ng Mga subtitle, Timing I-sync, at Text Styling",
    "summary": "KuroTube supports opisyal at komunidad multi-wika mga subtitle kasama ang crisp, customizable tipograpiya tailored para sa smartphone screens.",
    "notes": "If mga subtitle lag sa likod character dialogue ng isang kaunting milliseconds, gamitin ang Subtitle I-sync slider sa ang advanced menu.",
    "steps": [
      {
        "title": "I-sa ang Sarado Mga caption",
        "description": "Pindutin ang CC aykon naka-sa ang manlalaro bar sa paganahin mga subtitle agad.",
        "keywords": [
          "CC Icon",
          "Sarado Mga caption",
          "Mga subtitle"
        ]
      },
      {
        "title": "Piliin Available Wika",
        "description": "Piliin iyong nais wika, tulad ng Bahasa Indonesia o English, mula sa ang subtitle wika listahan.",
        "keywords": [
          "Indonesian",
          "English",
          "Opisyal Mga subtitle"
        ]
      },
      {
        "title": "Adjust Text Laki at Background Contrast",
        "description": "Pumunta sa Manlalaro Mga Setting > Subtitle Istilo sa adjust font laki (Maliit, Medium, Malaki) at i-drop-anino contrast.",
        "keywords": [
          "Subtitle Style",
          "Font Size",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Tunog Tracks (Original Seiyuu vs. Indonesian Dub)",
    "summary": "Pinili anime mga pamagat naka-sa KuroTube include multi-track tunog, nagpapahintulot ikaw sa lumipat sa pagitan ng original Japanese boses acting at opisyal Indonesian dubbing.",
    "notes": "Dual tunog availability depends naka-sa ang licensing mga tuntunin ng bawat anime distributor naka-sa ang platform.",
    "steps": [
      {
        "title": "Buksan Tunog Track Menu",
        "description": "Pindutin ang Gear aykon naka-sa ang manlalaro mga kontrol at piliin Tunog Track.",
        "keywords": [
          "Gear Icon",
          "Tunog Track"
        ]
      },
      {
        "title": "Piliin Character Boses Wika",
        "description": "Piliin Japanese (Original) o Indonesian (Dub). Tunog mga switch instantly nang wala ang restarting pagpapatugtog mula sa ang simula.",
        "keywords": [
          "Japanese Tunog",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Nagsi-i-save ng Mobile Datos at Nag-o-optimize ng Network Usage",
    "summary": "Sa reduce mobile datos usage habang traveling o naka-sa metered networks, KuroTube offers isang smart Datos Saver modalidad.",
    "notes": "Kapag iyong aparato reconnects sa Wi-Fi, bidyo kalidad awtomatikong returns sa iyong highest preference.",
    "steps": [
      {
        "title": "Buksan Aplikasyon Mga Setting",
        "description": "Buksan Mga Setting mula sa ang navigation sidebar o iyong propayl aykon.",
        "keywords": [
          "Mga Setting",
          "Datos Saver"
        ]
      },
      {
        "title": "Paganahin Datos Saver Modalidad",
        "description": "I-on naka-sa ang Datos Saver i-toggle. Ito awtomatikong mga cap pag-stream resolution at 480p whenever isang cellular network ay detected.",
        "keywords": [
          "Datos Saver",
          "480p Cap",
          "Cellular Network"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "Paano sa I-pag-i-download Mga Bidyo at Panoorin Offline",
    "summary": "Ikaw maaari i-save anime mga bidyo sa lokal aplikasyon imbakan sa panoorin anytime naka-sa flights o sa mga lugar nang wala ang mobile reception.",
    "prerequisites": "hindi bababa sa 500 MB ng libre internal imbakan kalawakan naka-sa iyong aparato.",
    "notes": "Na-pag-i-download mga bidyo ay sistema-encrypted at stored securely sa loob KuroTube's internal aplikasyon directory.",
    "steps": [
      {
        "title": "Piliin isang Bidyo sa I-pag-i-download",
        "description": "Buksan ang panoorin pahina ng ang anime bidyo ikaw gusto sa i-save locally.",
        "keywords": [
          "Lokal Imbakan",
          "I-download Bidyo"
        ]
      },
      {
        "title": "Pindutin ang I-pag-i-download Pindutan",
        "description": "Sa ang aksyon bar beneath ang bidyo pamagat, pindutin I-pag-i-download (Offline). Piliin iyong nais i-pag-i-download kalidad (Pamantayan 480p o HD 720p).",
        "keywords": [
          "I-download",
          "Offline I-save",
          "I-download Kalidad"
        ]
      },
      {
        "title": "I-pag-access ang Nai-i-save na Mga Bidyo sa Offline Aklatan",
        "description": "Kapag nai-i-save, mga bidyo maaari maging naglaro anytime mula sa Offline Mga i-download sa ang Propayl tab kasama ang zero mobile datos kinakailangan.",
        "keywords": [
          "Offline Mga download",
          "Zero Datos"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Nagbabago Bidyo Pagpapatugtog Bilis mula sa 0.25x sa 2.0x",
    "summary": "Adjust pagpapatugtog bilis sa break ibaba sakuga animasyon frames sa mabagal motion o bilis sa pamamagitan ng kabanata recaps.",
    "steps": [
      {
        "title": "Buksan Pagpapatugtog Bilis Menu",
        "description": "Pindutin ang Gear aykon sa ang manlalaro at piliin Pagpapatugtog Bilis.",
        "keywords": [
          "Pagpapatugtog Speed",
          "Mabagal Motion"
        ]
      },
      {
        "title": "Piliin Desired Bilis Multiplier",
        "description": "Piliin 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, o 2.0x. Tunog tono ay awtomatikong preserved so mga tinig manatili natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Gamit ang Double-Pindutin Gestures sa Mabilis-Pasulong at Rewind",
    "summary": "Skip scenes o replay susi dialogue mga linya instantly nang wala ang manu-mano dragging ang pag-unlad bar.",
    "steps": [
      {
        "title": "Double-Pindutin ang Tama o Kaliwa Gilid",
        "description": "Double-pindutin ang tama gilid ng ang manlalaro sa skip pasulong 10 mga segundo, o ang kaliwa gilid sa rewind 10 mga segundo.",
        "keywords": [
          "Double Pindutin",
          "Seek 10s"
        ]
      },
      {
        "title": "Customize Seek Hakbang Tagal",
        "description": "Ikaw maaari customize ang jump interval (5, 10, 15, o 30 mga segundo) sa loob Manlalaro Mga Setting.",
        "keywords": [
          "Seek Interval",
          "Manlalaro Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Screen Brightness at Volume kasama ang Mag-swipe Gestures",
    "summary": "Sa fullscreen modalidad, patayo swipes naka-sa either gilid adjust brightness at tunog volume nang wala ang pagbubukas sistema panels.",
    "steps": [
      {
        "title": "Mag-swipe Kaliwa Gilid para sa Brightness",
        "description": "Sa fullscreen modalidad, mag-swipe itaas o ibaba naka-sa ang kaliwa half ng ang screen sa adjust ipakita brightness.",
        "keywords": [
          "Screen Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Mag-swipe Tama Gilid para sa Media Volume",
        "description": "Mag-swipe itaas o ibaba naka-sa ang tama half ng ang screen sa raise o lower Android media volume smoothly.",
        "keywords": [
          "Media Volume",
          "Tunog Sync"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Skip Intro at Skip Outro Mga pindutan",
    "summary": "Habang multi-kabanata marathons, ang awtomatiko Skip Intro pindutan jumps ikaw tuwid sa ang main kuwento.",
    "steps": [
      {
        "title": "Paganahin Intro Markers sa Manlalaro Mga Setting",
        "description": "Pumunta sa Mga Setting > Pagpapatugtog at paganahin Ipakita Skip Intro & Outro Mga pindutan.",
        "keywords": [
          "Skip Intro",
          "Outro",
          "Binge Panoorin"
        ]
      },
      {
        "title": "Pindutin Skip Kapag ang Pagbubukas Tema Mga simula",
        "description": "Isang floating Skip Intro pindutan appears para sa 8 mga segundo at ang simula ng ang pagbubukas sequence.",
        "keywords": [
          "Skip Pindutan",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Bidyo Chapters at Segment Timestamps",
    "summary": "Mahaba-form mga bidyo tulad ng anime mga review o OST compilations feature kabanata markers so ikaw maaari jump tuwid sa tiyak segments.",
    "steps": [
      {
        "title": "Tingnan Segments naka-sa ang Pag-unlad Bar",
        "description": "Notice ang divider ticks sa kahabaan ng ang pag-unlad bar beneath ang manlalaro marking boundaries sa pagitan ng chapters.",
        "keywords": [
          "Bidyo Chapters",
          "Pag-unlad Segments"
        ]
      },
      {
        "title": "Buksan Puno Kabanata Listahan",
        "description": "Pindutin ang kabanata label susunod sa ang timer sa tingnan ang kumpleto kabanata listahan kasama ang preview thumbnails.",
        "keywords": [
          "Kabanata Listahan",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Enabling Awtomatiko Loop Modalidad para sa Musika Mga Bidyo",
    "summary": "Pakinggan sa iyong paborito anime pagbubukas, OST, o remix naka-sa continuous repeat ng enabling Loop modalidad.",
    "steps": [
      {
        "title": "Buksan Manlalaro Additional Mga opsyon",
        "description": "Pindutin ang Gear aykon habang nagpe-maglaro isang musika bidyo o anumang clip.",
        "keywords": [
          "Loop Bidyo",
          "Repeat Pagpapatugtog"
        ]
      },
      {
        "title": "I-on Naka-sa ang Loop toggle",
        "description": "I-on naka-sa Loop. Ang bidyo ay seamlessly restart mula sa 0:00 bilang malapit na bilang ito finishes.",
        "keywords": [
          "Anime Musika",
          "Repeat"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Susunod-Kabanata Autoplay",
    "summary": "Autoplay awtomatikong queues at plays ang susunod kabanata o kaugnay bidyo pagkatapos isang 5-segundo countdown at ang tapusin.",
    "steps": [
      {
        "title": "Locate ang Autoplay toggle Sa itaas ang Manlalaro",
        "description": "Sa ang nangunguna manlalaro overlay o sa itaas ang Itaas Susunod listahan, locate ang Autoplay i-toggle lumipat.",
        "keywords": [
          "Autoplay",
          "Susunod Kabanata"
        ]
      },
      {
        "title": "toggle Naka-sa o Naka-off bilang Desired",
        "description": "toggle ito naka-sa para sa continuous pagpapatugtog, o i-on ito naka-off if ikaw gusto pagpapatugtog sa ihinto pagkatapos isang single bidyo.",
        "keywords": [
          "Autoplay Lumipat",
          "Auto Ihinto"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Gamit ang Screen Kandado sa Pigilan Accidental Touches",
    "summary": "Touch kandado disables lahat manlalaro mga pindutan at gestures habang ikaw hawakan iyong telepono comfortably.",
    "steps": [
      {
        "title": "Pindutin ang Kandado Aykon sa Fullscreen",
        "description": "Ilagay fullscreen modalidad at pindutin ang Padlock (Screen Kandado) aykon naka-sa ang ibaba kontrol bar.",
        "keywords": [
          "Screen Lock",
          "Touch Lock"
        ]
      },
      {
        "title": "Unlock kasama ang Pindutin at Hawakan",
        "description": "Sa restore manlalaro mga kontrol, pindutin ang screen kapag at pindutin at hawakan ang Unlock pindutan para sa 1 segundo.",
        "keywords": [
          "Unlock",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Nagpe-maglaro Bidyo Tunog sa ang Background kasama ang Screen Naka-off",
    "summary": "Panatilihin nakikinig sa otaku podcasts, anisong tracks, at anime discussions sa ang background kahit kapag lumilipat apps o locking iyong screen.",
    "steps": [
      {
        "title": "Paganahin Background I-maglaro",
        "description": "Pumunta sa Mga Setting > Pagpapatugtog at paganahin I-maglaro Tunog sa Background.",
        "keywords": [
          "Background Maglaro",
          "Screen Naka-off"
        ]
      },
      {
        "title": "Kontrol sa pamamagitan ng Android Media Abiso",
        "description": "Kapag ang aplikasyon ay minimized, i-pause o skip tracks direkta mula sa ang Android media abiso shade.",
        "keywords": [
          "Media Abiso",
          "Anisong Tunog"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing ang Itaas Susunod Queue Nang wala ang Interrupting Pagpapatugtog",
    "summary": "Build isang sequential queue ng mga bidyo para sa iyong viewing session habang ang kasalukuyan bidyo keeps nagpe-maglaro smoothly.",
    "steps": [
      {
        "title": "Pindutin ang Three-Dot Menu naka-sa isang Inirerekomenda Bidyo",
        "description": "Habang pagba-mag-browse suggested mga bidyo sa ibaba ang manlalaro, pindutin ang three-dot menu naka-sa anumang bidyo kard.",
        "keywords": [
          "Maglaro Queue",
          "Up Susunod"
        ]
      },
      {
        "title": "Piliin Magdagdag sa Queue",
        "description": "Piliin Magdagdag sa Queue sa append sa ang tapusin, o I-maglaro Susunod sa lugar ito agad susunod sa linya.",
        "keywords": [
          "Maglaro Susunod",
          "Pamahalaan Queue"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Bidyo sa Fill ang Entire Telepono Screen (Zoom-sa-Fill)",
    "summary": "Eliminate itim pillarbox mga bar naka-sa matangkad smartphone displays (20:9 o 21:9) kasama ang isang palabas pinch gesture.",
    "steps": [
      {
        "title": "Ilagay Puno Landscape Modalidad",
        "description": "Ilagay fullscreen modalidad una so ang puno ipakita canvas ay aktibo.",
        "keywords": [
          "Zoom sa Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform isang Two-Finger Pinch Out",
        "description": "Spread two fingers sa buong ang bidyo sa expand sa ang bezel mga gilid, at pinch papaloob sa revert sa native 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Original Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Panonood HDR Mga Bidyo at Mataas Dynamic Saklaw Mga Setting",
    "summary": "Naka-sa modern OLED screens, HDR-tagged mga bidyo deliver richer mga kulay at luminous contrast habang anime battle effects.",
    "prerequisites": "Aparato mga feature isang HDR10-capable o OLED ipakita panel.",
    "steps": [
      {
        "title": "Pag-check-in ang HDR Badge sa Kalidad Menu",
        "description": "Pindutin Gear Aykon > Bidyo Kalidad at piliin isang resolution displaying ang HDR badge (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Ipakita"
        ]
      },
      {
        "title": "Payagan Awtomatiko Peak Brightness",
        "description": "Ang manlalaro awtomatikong boosts temporary peak brightness so madilim-scene mga detalye manatili i-malinaw.",
        "keywords": [
          "Peak Brightness",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Mga Bidyo sa TV sa pamamagitan ng Chromecast & Cast",
    "summary": "Mag-enjoy anime naka-sa iyong Smart TV kasama ang pamilya gamit ang wireless casting sa ibabaw ang pareho Wi-Fi network.",
    "prerequisites": "Both iyong telepono at Smart TV ay connected sa ang pareho Wi-Fi network.",
    "steps": [
      {
        "title": "Pindutin ang Cast Aykon sa ang Manlalaro Sulok",
        "description": "Pindutin ang pantugtog ng bidyo at pindutin ang aykon ng screen-kasama ang-Wi-Fi (Cast) at ang nangunguna.",
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": "Piliin Target Aparato",
        "description": "Piliin iyong Smart TV o Chromecast mula sa ang listahan. Iyong telepono pagkatapos acts bilang isang pagpapatugtog remote.",
        "keywords": [
          "Remote Kontrol",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Technical Manlalaro Diagnostics (Stats para sa Nerds)",
    "summary": "Monitor tunay-oras telemetry tulad ng aktibo resolution, dropped frames, bidyo codec, at network buffer kalusugan.",
    "steps": [
      {
        "title": "Paganahin Diagnostics sa Mga Setting",
        "description": "Pumunta sa Mga Setting > Pagpapatugtog > Stats para sa Nerds at i-on ang i-toggle naka-sa.",
        "keywords": [
          "Stats para sa Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Buksan Stats Overlay Habang Pagpapatugtog",
        "description": "Pindutin ang three-dot menu naka-sa ang manlalaro at piliin Ipakita Stats para sa Nerds sa monitor bitrate at network kalusugan.",
        "keywords": [
          "AV1 Codec",
          "Network Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Enabling Cinematic Ambient Modalidad Sa paligid ang Manlalaro",
    "summary": "Ambient Modalidad casts isang subtle glow beneath ang bidyo frame iyan dynamically mga tugma ang anime scene's kulay palette.",
    "steps": [
      {
        "title": "Buksan Manlalaro Ipakita Mga Setting",
        "description": "Habang panonood sa pamantayan portrait tingnan, pindutin ang Gear aykon naka-sa ang manlalaro mga kontrol.",
        "keywords": [
          "Ambient Mode",
          "Kulay Palette"
        ]
      },
      {
        "title": "I-on Naka-sa Ambient Modalidad",
        "description": "Paganahin Ambient Modalidad sa soften ang transition sa pagitan ng ang bidyo frame at ang madilim OLED background.",
        "keywords": [
          "Madilim Background",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Gamit ang Thumbnail Previews Kapag Scrubbing ang Timeline",
    "summary": "Makita mabuhay frame thumbnails tama sa itaas iyong finger habang dragging ang timeline sa locate ang eksakto scene ikaw gusto.",
    "steps": [
      {
        "title": "Touch at Hawakan ang Scrubber Thumb",
        "description": "Lugar iyong finger naka-sa ang pagpapatugtog scrubber dot at slide gently kaliwa o tama.",
        "keywords": [
          "Timeline Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": "Slide Pataas para sa Fine Precision Seeking",
        "description": "I-drag iyong finger slightly pataas habang scrubbing sa zoom sa single-segundo seeking precision.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Nagpe-maglaro Mataas-Resolution Tunog para sa Mga konsiyerto & Musika Mga Bidyo",
    "summary": "Mga Bidyo tagged Musika / MV deliver mataas-bitrate tunog mga stream sa preserve instrument clarity at vocal nuance.",
    "steps": [
      {
        "title": "Piliin HD Bidyo Kalidad o Higher",
        "description": "Gumawa sigurado Datos Saver modalidad o mababa 240p resolution ay hindi aktibo.",
        "keywords": [
          "Hi-Res Tunog",
          "Anime MV"
        ]
      },
      {
        "title": "Paganahin Mataas-Kalidad Tunog Priority sa Mga Setting",
        "description": "Sa ilalim Mga Setting > Pagpapatugtog, paganahin Mataas-Kalidad Tunog Priority para sa puno-bitrate Opus/AAC pag-stream.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Enabling Matatag Volume sa Pigilan Sudden Loudness Jumps",
    "summary": "Mga balanse volume mga antas sa pagitan ng tahimik dialogue scenes at explosive aksyon sequences para sa comfortable earphone nakikinig.",
    "steps": [
      {
        "title": "Buksan Manlalaro ng Bidyo Mga Setting",
        "description": "Pindutin ang Gear aykon naka-sa ang nagpe-maglaro bidyo at locate Additional Mga Setting.",
        "keywords": [
          "Stable Volume",
          "Tunog Normalization"
        ]
      },
      {
        "title": "I-sa ang Matatag na Volume",
        "description": "I-on naka-sa Matatag Volume so dynamic saklaw differences ay leveled awtomatikong sa tunay oras.",
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Setting isang Sleep Timer para sa Huli-Gabi Viewing",
    "summary": "Iskedyul awtomatiko pagpapatugtog i-pause so mga bidyo don't panatilihin tumatakbo overnight if ikaw taglagas asleep.",
    "steps": [
      {
        "title": "Buksan Sleep Timer Menu",
        "description": "Pindutin ang Gear aykon sa ang manlalaro at piliin Sleep Timer.",
        "keywords": [
          "Sleep Timer",
          "Auto I-pause"
        ]
      },
      {
        "title": "Piliin Countdown Tagal",
        "description": "Piliin 15 mga minuto, 30 mga minuto, 60 mga minuto, o Tapusin ng Bidyo. Pagpapatugtog pauses awtomatikong kapag ang timer expires.",
        "keywords": [
          "Countdown",
          "End ng Bidyo"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Awtomatiko Tahanan Feed Bidyo Previews (Inline Preview)",
    "summary": "Bilang ikaw mag-scroll sa pamamagitan ng ang Tahanan feed, mga kard maaari silently i-maglaro isang gumalaw preview kasama ang mga caption so ikaw maaari sample nilalaman bago pagbubukas.",
    "steps": [
      {
        "title": "Buksan Tahanan Feed Pagpapatugtog Mga Setting",
        "description": "Pumunta sa Mga Setting > Appearance & Aplikasyon > Pagpapatugtog sa Mga feed.",
        "keywords": [
          "Inline Preview",
          "Tahanan Feed"
        ]
      },
      {
        "title": "Piliin Preview Activation Modalidad",
        "description": "Piliin Palagi Naka-sa, Wi-Fi Lang sa i-save mobile datos, o Naka-off.",
        "keywords": [
          "Wi-Fi Lang",
          "I-save Datos"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Sumasali Naka-iskedyul Premieres sa Tunay Oras",
    "summary": "Premieres let mga tagahanga panoorin isang brand-bago kabanata o musika bidyo magkasama at ang eksakto pareho segundo alongside ang tagalikha.",
    "steps": [
      {
        "title": "Pindutin Notify Me naka-sa ang Premiere Kard",
        "description": "Naka-sa isang countdown Premiere kard, pindutin Notify Me sa tanggapin isang alerto 5 mga minuto bago broadcast begins.",
        "keywords": [
          "Premiere",
          "Notify Me"
        ]
      },
      {
        "title": "Sumali sa Naghihintay na Silid at Mabuhay Chat",
        "description": "Buksan ang panoorin pahina bago ang countdown mga wakas sa chat mabuhay kasama ang iba mga tagahanga at ang tagalikha.",
        "keywords": [
          "Naghihintay Silid",
          "Live Chat"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Enabling AI Awtomatiko-Translated Mga subtitle Kapag Iyong Wika Ay Missing",
    "summary": "Gamitin smart AI subtitle translation sa convert Japanese o English mga caption sa iyong nais wika naka-sa ang fly.",
    "steps": [
      {
        "title": "I-sa Muna ang Mga subtitle",
        "description": "Pindutin ang CC aykon at buksan Manlalaro Mga Setting > Mga subtitle.",
        "keywords": [
          "Auto-Translate",
          "AI Mga caption"
        ]
      },
      {
        "title": "Piliin Awtomatiko-Translate sa Iyong Wika",
        "description": "Pindutin Awtomatiko-Translate at piliin iyong desired target wika mula sa ang listahan.",
        "keywords": [
          "Target Wika",
          "AI Translation"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Setting Separate Default Bidyo Kalidad para sa Wi-Fi at Mobile Datos",
    "summary": "Configure awtomatiko kalidad profiles so ang manlalaro defaults sa 1080p60 naka-sa Wi-Fi at datos-nagse-i-save resolution naka-sa cellular networks.",
    "steps": [
      {
        "title": "Buksan Bidyo Kalidad Mga Kagustuhan",
        "description": "Navigate sa Mga Setting > Pagpapatugtog > Kalidad Mga Kagustuhan.",
        "keywords": [
          "Kalidad Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Assign Propayls para sa Bawat Network I-type",
        "description": "Piliin Higher Larawan Kalidad para sa Wi-Fi at Datos Saver para sa Mobile Networks.",
        "keywords": [
          "Network Profile",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Paano sa Mag-browse ang 60FPS Patayo Feed sa KuroMaiikling Bidyo",
    "summary": "KuroMaiikling Bidyo delivers snappy 60FPS patayo mga clip ikaw maaari mag-swipe sa pamamagitan ng smoothly itaas o ibaba.",
    "steps": [
      {
        "title": "Buksan ang Maiikling Bidyo Tab sa Navigation",
        "description": "Pindutin ang KuroMaiikling Bidyo aykon naka-sa ang ibaba navigation bar naka-sa mga telepono o ang kaliwa sidebar naka-sa tablets.",
        "keywords": [
          "Shorts Tab",
          "Vertical Navigation"
        ]
      },
      {
        "title": "Mag-swipe Vertically Sa pagitan ng Mga clip",
        "description": "Mag-swipe itaas sa advance sa ang susunod clip o mag-swipe ibaba sa bumalik sa ang nakaraan one.",
        "keywords": [
          "Vertical Swipe",
          "60FPS Mga clip"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Uso Tunog at Musika Mula sa Isa pa KuroMaikli",
    "summary": "Sample viral anisong tracks o tunog mga clip mula sa existing Maiikling Bidyo direkta sa iyong sarili patayo creation.",
    "steps": [
      {
        "title": "Pindutin ang Spinning Tunog Disc at Ibaba Tama",
        "description": "Habang panonood isang Maikli, pindutin ang rotating musika disc aykon sa ang ibaba-tama sulok.",
        "keywords": [
          "Tunog Disc",
          "Nangunguna Tunog"
        ]
      },
      {
        "title": "Piliin Gamitin Ito Tunog",
        "description": "Naka-sa ang tunog mga detalye pahina, pindutin Gamitin Ito Tunog sa buksan ang Maiikling Bidyo kamera preloaded kasama ang ang track.",
        "keywords": [
          "Gamitin Ito Tunog",
          "Shorts Camera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Adding Timed Text Overlays sa ang KuroMaiikling Bidyo Editor",
    "summary": "Magdagdag dialogue mga caption o punchline overlays iyan lumitaw at mawala at eksakto moments sa iyong Maikli.",
    "steps": [
      {
        "title": "Buksan ang Maiikling Bidyo Nag-e-i-edit Screen",
        "description": "Pagkatapos selecting o nag-record iyong patayo clip, pindutin ang Text (Aa) tool.",
        "keywords": [
          "Timed Text",
          "Shorts Editor"
        ]
      },
      {
        "title": "Adjust Text Ipakita Tagal",
        "description": "I-type iyong text, pindutin ang text bubble, at piliin Timing sa i-drag simulan at tapusin mga punto sa kahabaan ng ang timeline.",
        "keywords": [
          "Timeline",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking isang Mahaba-Form Kaugnay Bidyo Sa loob isang KuroMaikli",
    "summary": "Ipadala Maiikling Bidyo mga manonood tuwid sa iyong puno kabanata o mahaba-form Anime MV gamit ang isang clickable Kaugnay Bidyo kawing.",
    "steps": [
      {
        "title": "Buksan Maiikling Bidyo Mag-upload Mga Detalye",
        "description": "Naka-sa ang mag-upload mga detalye screen bago nag-publish iyong Maikli, pindutin Kaugnay Bidyo.",
        "keywords": [
          "Related Bidyo",
          "Shorts Link"
        ]
      },
      {
        "title": "Piliin isang Puno Bidyo Mula sa Iyong Kanal",
        "description": "Piliin isang kaugnay puno-haba bidyo. Isang clickable kawing chip appears tama sa itaas ang Maikli pamagat.",
        "keywords": [
          "Shorts Link",
          "Bidyo Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Kulay Mga filter at Anime Effects sa ang Maiikling Bidyo Recorder",
    "summary": "Enhance iyong footage kasama ang kulay grading presets i-gusto cyberpunk neon, sakura pastel, o cinematic anime contrast.",
    "steps": [
      {
        "title": "Buksan ang Salain Panel sa Maiikling Bidyo Kamera",
        "description": "Pindutin ang Mga filter aykon naka-sa ang tama toolbar ng ang Maiikling Bidyo kamera interface.",
        "keywords": [
          "Anime Filters",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview at Piliin Iyong Preset",
        "description": "Mag-swipe sa pamamagitan ng presets mabuhay at pindutin iyong paborito tingnan bago nag-record.",
        "keywords": [
          "Sakura Pastel",
          "Kulay Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Gamit ang Berde Screen Kasama ang Pasadya Anime Backgrounds",
    "summary": "Replace iyong physical background kasama ang mga larawan o mga clip mula sa iyong gallery habang filming anime mga reaksyon.",
    "steps": [
      {
        "title": "Piliin Berde Screen sa ang Maiikling Bidyo Kamera",
        "description": "Pindutin ang Berde Screen aykon naka-sa ang gilid toolbar ng ang Maiikling Bidyo kamera.",
        "keywords": [
          "Berde Screen",
          "Background"
        ]
      },
      {
        "title": "Piliin Background Media at Adjust Position",
        "description": "Piliin isang backdrop mula sa iyong aparato, pagkatapos pinch at i-drag sa resize o reposition yourself.",
        "keywords": [
          "Anime Reaksyon",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Original Tunog at Background Musika Volume sa Maiikling Bidyo",
    "summary": "Ensure iyong commentary boses stays crisp at intelligible sa ibabaw energetic anisong background tracks.",
    "steps": [
      {
        "title": "Buksan Volume Mixer sa ang Maiikling Bidyo Editor",
        "description": "Habang nag-e-i-edit iyong clip, pindutin ang Tunog Mixer slider aykon.",
        "keywords": [
          "Tunog Mixer",
          "Narration Volume"
        ]
      },
      {
        "title": "Balanse Original Tunog at Musika Track Sliders",
        "description": "Itakda Original Tunog sa 85–100% at lower Musika Track Volume sa sa paligid 20–35%.",
        "keywords": [
          "Musika Track",
          "Original Tunog"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Mahaba KuroTube Mga Bidyo Sa Maiikling Bidyo Mga clip",
    "summary": "I-on iconic mahaba-form moments sa KuroMaiikling Bidyo mga clip kasama ang awtomatiko attribution bumalik sa ang original tagalikha.",
    "steps": [
      {
        "title": "Pindutin Remix Sa ibaba ang Source Bidyo",
        "description": "Kapag panonood isang remix-pinagana bidyo, pindutin Remix at piliin Cut sa isang Maikli.",
        "keywords": [
          "Remix Shorts",
          "Auto Attribution"
        ]
      },
      {
        "title": "Piliin Itaas sa isang 60-Segundo Segment",
        "description": "I-drag ang selector kahon sa capture hanggang sa 60 mga segundo, pagkatapos proceed sa ang editor.",
        "keywords": [
          "Trim Clip",
          "60 Mga segundo"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting isang Pasadya Cover Frame para sa Iyong KuroMaikli",
    "summary": "Piliin ang sharpest frame mula sa iyong patayo bidyo sa represent ito naka-sa iyong kanal grid at maghanap.",
    "steps": [
      {
        "title": "Pindutin ang Pencil Aykon naka-sa Cover Preview",
        "description": "Naka-sa ang Maiikling Bidyo mag-upload mga detalye screen, pindutin ang pencil aykon sa ibabaw ang cover thumbnail preview.",
        "keywords": [
          "Cover Frame",
          "Shorts Thumbnail"
        ]
      },
      {
        "title": "Scrub sa Iyong Ideal Frame at Kumpirmahin",
        "description": "Slide ang scrubber sa ang clearest frame at pindutin Tapos na.",
        "keywords": [
          "Frame Picker",
          "Channel Profile"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, at Viewing Mga Komento sa ang Maiikling Bidyo Manlalaro",
    "summary": "Matuto mabilis mga kontrol sa ang patayo Maiikling Bidyo manlalaro, kabilang ang nagbabasa mga tugon at scrubbing sa moments.",
    "steps": [
      {
        "title": "Pindutin Kapag sa I-pause at Ipagpatuloy",
        "description": "Pindutin ang gitna ng ang screen sa i-pause pagpapatugtog at reveal ang ibaba timeline scrubber.",
        "keywords": [
          "I-pause Shorts",
          "Seek Bar"
        ]
      },
      {
        "title": "Pindutin Mga Komento naka-sa ang Tama Aksyon Column",
        "description": "Pindutin ang komento bubble naka-sa ang tama gilid sa buksan ang komento sheet habang pagpapatugtog continues.",
        "keywords": [
          "Shorts Mga Komento",
          "Komento Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Nagse-i-save Paborito Mga tunog para sa Papalapit Maiikling Bidyo Mga proyekto",
    "summary": "I-bookmark sikat musika o dialogue mga clip sa iyong personal collection so sila ay handa whenever ikaw pelikula.",
    "steps": [
      {
        "title": "Buksan ang Maiikling Bidyo Tunog Detalye Pahina",
        "description": "Pindutin ang kanta pamagat o tunog pangalan at ang ibaba ng ang Maiikling Bidyo manlalaro.",
        "keywords": [
          "I-save Tunog",
          "Musika Collection"
        ]
      },
      {
        "title": "Pindutin Magdagdag sa Mga Paborito",
        "description": "Pindutin ang I-bookmark aykon sa tindahan ang track sa ilalim ang Nai-i-save tab sa iyong tunog picker.",
        "keywords": [
          "Bookmark Tunog",
          "Nai-i-save Tab"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Gamit ang Mga kamay-Libre Countdown Nag-record Timers",
    "summary": "Ang 3s o 10s countdown timer lets cosplayers at sayaw cover mga tagalikha kumuha sa position mga kamay-libre.",
    "steps": [
      {
        "title": "Pindutin ang Stopwatch Aykon sa ang Maiikling Bidyo Kamera",
        "description": "Naka-sa ang tama kamera toolbar, pindutin Timer bago nagsisimula iyong kumuha.",
        "keywords": [
          "Camera Timer",
          "Cosplay Cover"
        ]
      },
      {
        "title": "Piliin Countdown Delay at Ihinto Punto",
        "description": "Piliin isang 3s o 10s delay at i-drag ang marker sa itakda kung saan nag-record awtomatikong stops.",
        "keywords": [
          "Countdown",
          "Auto Ihinto"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Nag-record Multi-Segment Maiikling Bidyo at Undoing ang Huli Clip",
    "summary": "Pelikula multiple takes sa one Maikli at undo iyong huli kumuha nang wala ang losing earlier mga clip.",
    "steps": [
      {
        "title": "Pindutin o Hawakan I-record para sa Bawat Segment",
        "description": "I-record ang una segment, i-pause, baguhin kamera anggulo, at i-record iyong susunod segment.",
        "keywords": [
          "Multi-Segment",
          "Clip Transition"
        ]
      },
      {
        "title": "Gamitin Undo If isang Kumuha Goes Mali",
        "description": "Pindutin ang kurba Undo arrow susunod sa ang i-record pindutan sa discard lang ang pinaka kamakailan segment.",
        "keywords": [
          "Undo Clip",
          "Nakaraan Clip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Gamit ang ang Align Tool para sa Seamless Cosplay Transitions",
    "summary": "Ang Align overlay displays isang faint ghost ng iyong nakaraan clip’s huli frame so outfit swaps linya itaas seamlessly.",
    "steps": [
      {
        "title": "I-record Iyong Pagbubukas Kumuha Una",
        "description": "Pelikula iyong initial kumuha sa position, pagkatapos i-pause nag-record.",
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": "toggle Naka-sa ang Align Ghost Overlay",
        "description": "Pindutin ang Align aykon naka-sa ang kamera toolbar sa tugma iyong pose sa ang nakaraan frame.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Adding isang Voiceover Pagkatapos Nag-e-i-edit Iyong Maiikling Bidyo Mga clip",
    "summary": "I-record commentary o narration sa ibabaw sakuga cuts kapag iyong visual timeline ay assembled.",
    "steps": [
      {
        "title": "Buksan ang Paskil-Capture I-edit Screen",
        "description": "Kumpirmahin capture naka-sa ang kamera screen at pindutin ang Mikropono (Voiceover) aykon at ang ibaba.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "I-record Voiceover Sa kahabaan ng ang Timeline",
        "description": "Ilipat ang playhead kung saan ikaw gusto sa magsalita at hawakan ang mikropono pindutan sa i-record.",
        "keywords": [
          "Timeline",
          "Boses Recording"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Nagbabasa Pagganap & Retention Analytics para sa KuroMaiikling Bidyo",
    "summary": "Track Viewed vs. Swiped Malayo metrics sa Istudio sa measure paano effectively iyong una 3 mga segundo hook mga manonood.",
    "steps": [
      {
        "title": "Buksan ang Maiikling Bidyo Nilalaman Tab sa Istudio ng Tagalikha",
        "description": "Pumunta sa Istudio ng Tagalikha > Nilalaman > Maiikling Bidyo at piliin isang clip.",
        "keywords": [
          "Shorts Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retention at Loop Rate",
        "description": "Pag-check-in ang percentage ng mga manonood finishing ang Maikli at average loop replays.",
        "keywords": [
          "Audience Retention",
          "Loop Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Nagbibigay Feedback Kapag Maiikling Bidyo Mga Rekomendasyon Gawin Hindi Fit Iyong Interests",
    "summary": "Tulong ang KuroMaiikling Bidyo feed salain out off-paksa mga clip so mga rekomendasyon focus naka-sa iyong paborito anime genres.",
    "steps": [
      {
        "title": "Buksan Three Dots naka-sa ang Maikli",
        "description": "Pindutin ang three-dot menu aykon habang viewing ang Maikli.",
        "keywords": [
          "Hindi Interested",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Piliin Hindi Interested o Gawin Hindi Recommend Kanal",
        "description": "Ang manlalaro skips ang clip at agad mga tono iyong Maiikling Bidyo taste propayl.",
        "keywords": [
          "Do Hindi Recommend",
          "Feed Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning Naka-sa Awtomatiko Mga caption para sa KuroMaiikling Bidyo Pagpapatugtog",
    "summary": "Sundan spoken Maiikling Bidyo kasama ang awtomatiko mga caption kahit habang panonood naka-i-mute sa pampubliko.",
    "steps": [
      {
        "title": "Pindutin Three Dots naka-sa ang Maiikling Bidyo Screen",
        "description": "Sa loob ang Maiikling Bidyo manlalaro, pindutin three dots at piliin Mga caption.",
        "keywords": [
          "Shorts Mga caption",
          "Naka-mute Mode"
        ]
      },
      {
        "title": "Piliin isang Available Caption Wika",
        "description": "Piliin English o Bahasa Indonesia sa ipakita synchronized mga caption sa itaas ang pamagat lugar.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Adding Interactive Poll Mga sticker Sa loob KuroMaiikling Bidyo",
    "summary": "Magtanong mga manonood sa boto naka-sa paborito characters o susunod kabanata mga ideya direkta sa pamamagitan ng interactive Maiikling Bidyo poll mga sticker.",
    "steps": [
      {
        "title": "Piliin Poll o Q&Isang Sticker sa Editor",
        "description": "Pindutin ang Mga sticker aykon naka-sa ang Maiikling Bidyo i-edit screen pagkatapos nag-record.",
        "keywords": [
          "Poll Sticker",
          "Manonood Interaction"
        ]
      },
      {
        "title": "Fill sa Iyong Tanong at Sagot Choices",
        "description": "Ilagay isang maikli prompt kasama ang 2 sa 4 choices at position ito sa loob ang ligtas screen lugar.",
        "keywords": [
          "Mabilis Poll",
          "Ligtas Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Pagbabahagi KuroMaiikling Bidyo Mga clip sa Messaging Apps o Social Media",
    "summary": "Ibahagi direct mga kawing o export patayo mga clip kasama ang iyong kanal watermark para sa cross-platform promotion.",
    "steps": [
      {
        "title": "Pindutin ang Ibahagi Arrow naka-sa ang Maiikling Bidyo Screen",
        "description": "Pindutin ang Ibahagi arrow naka-sa ang tama-kamay aksyon column.",
        "keywords": [
          "Ibahagi Shorts",
          "Kopyahin Link"
        ]
      },
      {
        "title": "Piliin isang Target Aplikasyon o Kopyahin ang Maikli Kawing",
        "description": "Piliin anumang installed social aplikasyon o pindutin Kopyahin Kawing.",
        "keywords": [
          "Maikli URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Nagsi-sync Clip Cuts Awtomatikong sa Musika Mga tibok",
    "summary": "Awtomatiko-Tibok I-sync trims isang sequence ng mga larawan o anime cuts awtomatikong sa tugma ang tempo ng iyong napili track.",
    "steps": [
      {
        "title": "Piliin Multiple Gallery Mga clip para sa Maiikling Bidyo",
        "description": "Pindutin Gallery sa ang Maiikling Bidyo kamera at piliin 3 sa 10 mga clip o mga larawan.",
        "keywords": [
          "Auto-Beat Sync",
          "AMV Shorts"
        ]
      },
      {
        "title": "Paganahin Awtomatiko Tibok I-sync",
        "description": "Piliin iyong musika track una, pagkatapos i-toggle I-sync sa Tibok so cuts snap cleanly sa ang ritmo.",
        "keywords": [
          "Kanta Beat",
          "Auto Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Malabo KuroMaiikling Bidyo Kalidad Pagkatapos Mag-upload",
    "summary": "Avoid excessive recompression at wait para sa server-gilid HD/60FPS encoding sa tapusin cleanly.",
    "steps": [
      {
        "title": "Mag-export sa 1080x1920 Kasama ang Sapat na Bitrate",
        "description": "Export at 12–18 Mbps at 60FPS gamit ang MP4 H.264 bago nag-mag-upload sa Maiikling Bidyo.",
        "keywords": [
          "Blurry Bidyo",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Wait para sa HD Pinoproseso Bago Nag-publish",
        "description": "Panatilihin iyong mag-upload Hindi Nakalista para sa 5–10 mga minuto hanggang HD 60FPS transcoding finishes bago lumilipat sa Pampubliko.",
        "keywords": [
          "HD Processing",
          "Pampubliko Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Supported Bidyo Payl Formats at Specification Standards sa Istudio ng KuroTube",
    "summary": "Istudio ng KuroTube supports isang variety ng modern bidyo payl formats kasama ang mataas compression efficiency sa deliver ang pinakamahusay visual kalidad para sa ang komunidad.",
    "notes": "Ang pinakamataas payl laki per bidyo na-pag-mag-upload sa pamamagitan ng KuroIstudio ng Tagalikha ay 10 GB per bidyo.",
    "steps": [
      {
        "title": "Ensure Compatible Container Format",
        "description": "Ang sistema supports MP4, WebM, at MKV payl containers. Kami strongly recommend gamit ang H.264, H.265 (HEVC), o AV1 bidyo codecs para sa pinakamataas pag-stream efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Tingnan ang Aspect Ratio at Resolution",
        "description": "Gamitin isang 16:9 (pahalang) aspect ratio para sa pamantayan mga bidyo kasama ang isang pinakamababa resolution ng 1280x720 (720p) hanggang sa 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Resolution",
          "4K Resolution"
        ]
      },
      {
        "title": "Adjust Frame Rate at Tunog Mga Setting",
        "description": "KuroTube supports constant frame mga rate hanggang sa 60 FPS. Para sa tunog tracks, gamitin AAC Stereo o Opus codecs kasama ang isang pinakamababa bitrate ng 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Gabay sa Producing at Nag-mag-upload Patayo KuroMaiikling Bidyo Mga Bidyo",
    "summary": "KuroMaiikling Bidyo ay isang powerful way para sa mga tagalikha sa ibahagi anime sakuga mga clip, meme compilations, o musika snippets hanggang sa 60 mga segundo mahaba sa patayo format.",
    "notes": "KuroMaiikling Bidyo awtomatikong supports seamless looping pagpapatugtog kasama ang gapless musika synchronization.",
    "steps": [
      {
        "title": "Prepare isang Patayo Bidyo",
        "description": "Gumawa sigurado iyong bidyo ay maaaring isang 9:16 patayo aspect ratio (1080x1920 resolution) at isang tagal hindi exceeding 60 mga segundo.",
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Segundo Limit"
        ]
      },
      {
        "title": "Mag-upload sa pamamagitan ng Gumawa Maiikling Bidyo Menu",
        "description": "Pindutin ang Magdagdag (+) pindutan naka-sa ang main navigation bar, pagkatapos piliin Gumawa KuroMaiikling Bidyo.",
        "keywords": [
          "Magdagdag (+) Pindutan",
          "KuroShorts"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Include ang #KuroMaiikling Bidyo hashtag at anime kategorya sa ang paglalarawan so iyong bidyo ay inirerekomenda naka-sa mga manonood' Maiikling Bidyo mga feed.",
        "keywords": [
          "#KuroShorts",
          "Shorts Feed",
          "Anime Kategorya"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Gabay sa Lumilikha at Setting Mata-Catching Anime Thumbnails",
    "summary": "Ang thumbnail ay ang una element prospective mga manonood makita naka-sa ang tahanan feed. Mataas-kalidad thumbnails ay proven sa boost iyong bidyo's pindutin-sa pamamagitan ng rate (CTR).",
    "notes": "Avoid mababa-resolution mga larawan o overly maliit text so thumbnails manatili crisp at legible naka-sa smartphone screens.",
    "steps": [
      {
        "title": "Prepare isang Mataas-Kalidad Larawan Payl",
        "description": "Gumawa isang 1280x720 pixel larawan (16:9 aspect ratio) sa ilalim 5 MB sa PNG o WebP format.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": "Mag-upload ang Larawan sa ang Istudio Form",
        "description": "Sa ang bidyo mag-upload mga detalye hakbang, pindutin ang Mag-upload Pasadya Thumbnail lugar at piliin ang larawan mula sa iyong aparato imbakan.",
        "keywords": [
          "Pasadya Thumbnail",
          "Studio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy para sa Anime Bidyo Mga pamagat, Kategorya Mga i-tag, at Mga paglalarawan",
    "summary": "Gamit ang accurate anime mga keyword sa mga pamagat at mga i-tag helps ang KuroTube algorithm recommend iyong trabaho sa ang tama manonood.",
    "notes": "Gamitin ang paglalarawan sa listahan tagalikha social mga kawing, background musika credits, at kabanata timestamps.",
    "steps": [
      {
        "title": "Isulat isang Informative Pamagat",
        "description": "Include ang anime pamagat, kabanata numero o bidyo tema, at visual kalidad mga i-tag tulad ng [60FPS] o [Anime MV].",
        "keywords": [
          "Informative Pamagat",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Piliin isang Kaugnay Kategorya",
        "description": "Piliin ang appropriate primary kategorya (Musika, Anime MV, Paglalaro, Tutorial, o Exploration) mula sa ang kategorya dropdown menu.",
        "keywords": [
          "Primary Kategorya",
          "Anime MV",
          "Musika"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Karapatang-ari Mga panuntunan, Background Musika Licensing, at ang NilalamanID Sistema",
    "summary": "KuroTube upholds intellectual property protection para sa anime istudio licensors at musika composers worldwide.",
    "notes": "Isang NilalamanID karapatang-ari claim ay hindi restrict pagpapatugtog ng iyong bidyo unless ang mga karapatan holder submits isang tiyak takedown request.",
    "steps": [
      {
        "title": "Understand Fair Gamitin Patakaran",
        "description": "AMVs (Anime Musika Mga Bidyo), mga review, at visual analyses ay pinapayagan bilang mahaba bilang sila contain creative transformation at gawin hindi re-pag-mag-upload puno anime mga kabanata nang wala ang pahintulot.",
        "keywords": [
          "Fair Gamitin",
          "Creative Transformation",
          "Karapatang-ari"
        ]
      },
      {
        "title": "Automated NilalamanID Scan",
        "description": "Kapag isang bidyo ay na-pag-mag-upload, KuroTube's NilalamanID scanner mga tugma tunog laban sa aming licensing database. If officially licensed musika ay detected, isang awtomatiko karapatang-ari claim ay ibinahagi kasama ang ang mga karapatan holder.",
        "keywords": [
          "ContentID",
          "Karapatang-ari Claim",
          "Musika Lisensya"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Awtomatikong Nag-i-iskedyul Bidyo I-publish Mga petsa at Mga oras",
    "summary": "Mag-upload multiple mga bidyo sa ibabaw ang weekend at itakda automated paglabas mga iskedyul so iyong kanal stays consistent bawat araw.",
    "steps": [
      {
        "title": "Buksan ang Visibility Hakbang Habang Nag-mag-upload",
        "description": "Sa ang Istudio Mag-upload Bidyo form, proceed sa ang final Visibility stage.",
        "keywords": [
          "Publish Schedule",
          "Visibility"
        ]
      },
      {
        "title": "Itakda Petsa, Oras, at Oras Zone",
        "description": "Piliin ang Iskedyul opsyon, itakda ang petsa at pinakamainam paglabas oras para sa iyong manonood, pagkatapos pindutin I-save Iskedyul.",
        "keywords": [
          "Auto Publish",
          "Studio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Setting Itaas isang Premiere para sa Musika Bidyo Releases o Espesyal Mga kabanata",
    "summary": "Premiere pairs isang bago bidyo launch kasama ang mabuhay chat at isang cinematic countdown, turning ang paglabas sa isang ibinahagi teatro kaganapan kasama ang iyong komunidad.",
    "steps": [
      {
        "title": "Iskedyul ang Bidyo at Pag-check-in Itakda bilang Premiere",
        "description": "Sa ang mag-upload Visibility menu, piliin Iskedyul at suriin ang Itakda bilang Premiere kahon.",
        "keywords": [
          "Set Premiere",
          "Countdown"
        ]
      },
      {
        "title": "Piliin isang Countdown Tema at Ibahagi ang Kawing",
        "description": "Piliin isang 2-minuto visual countdown tema at ibahagi ang panoorin pahina kawing bago ang kaganapan begins.",
        "keywords": [
          "Countdown Tema",
          "Panoorin Pahina"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Nag-mag-upload Multi-Wika Subtitle Mga Payl sa SRT, VTT, o ASS Format",
    "summary": "Suporta internasyonal mga manonood ng attaching multiple subtitle mga payl translated sa iba languages.",
    "steps": [
      {
        "title": "Buksan ang Mga subtitle Menu sa Istudio Bidyo Mga Detalye",
        "description": "Pumunta sa Istudio ng Tagalikha > Nilalaman, piliin ang desired bidyo, at pindutin ang Mga subtitle tab.",
        "keywords": [
          "Mag-upload SRT",
          "ASS Subtitle",
          "VTT"
        ]
      },
      {
        "title": "Magdagdag Wika at Mag-upload Text Payl",
        "description": "Pindutin Magdagdag Wika, piliin ang target wika, at mag-upload ang oras-nai-sync .srt o .vtt payl.",
        "keywords": [
          "Multi-Wika",
          "Oras Sync"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Adding Bidyo Chapters (Timestamps) sa Mga paglalarawan para sa Madali Navigation",
    "summary": "Adding sequential timestamps sa ang bidyo paglalarawan awtomatikong splits ang manlalaro scrubber sa malinis kabanata segments.",
    "steps": [
      {
        "title": "Simulan ang Timestamp Listahan at 00:00",
        "description": "Sa ang Istudio bidyo paglalarawan kahon, simulan ang una listahan linya kasama ang 00:00 sinundan ng ang pagbubukas kabanata pamagat.",
        "keywords": [
          "00:00",
          "Bidyo Chapters"
        ]
      },
      {
        "title": "Include at Least Three Sequential Timestamps",
        "description": "Ensure bawat kabanata ay hindi bababa sa 10 mga segundo mahaba at listed sa ascending chronological order (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Kabanata Order",
          "Bidyo Paglalarawan"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring Tapusin Screens sa Recommend Susunod Mga Bidyo",
    "summary": "Gamitin ang final 5 sa 20 mga segundo ng isang bidyo sa ipakita isang Mag-subscribe pindutan sa kahabaan ng kasama ang mga kawing sa iyong iba mga listahan ng pagtugtog o mga bidyo.",
    "steps": [
      {
        "title": "Buksan ang Tapusin Screen Editor sa Istudio",
        "description": "Piliin isang bidyo hindi bababa sa 25 mga segundo mahaba sa Istudio ng Tagalikha, pagkatapos buksan Editor > Tapusin Screen.",
        "keywords": [
          "End Screen",
          "Outro Cards"
        ]
      },
      {
        "title": "Magdagdag Bidyo, Listahan ng Pagtugtog, o Mag-subscribe Elements",
        "description": "Piliin isang available template layout, adjust ang kard positions, at pindutin I-save.",
        "keywords": [
          "Mag-subscribe Element",
          "Card Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Setting isang Kanal Trailer para sa Bago Mga bisita",
    "summary": "Awtomatikong showcase isang introduction bidyo o iyong pinakamahusay trabaho at ang napaka nangunguna ng iyong kanal pahina.",
    "steps": [
      {
        "title": "Buksan Kanal Customization sa Istudio",
        "description": "Pumunta sa Istudio ng Tagalikha > Customization > Layout.",
        "keywords": [
          "Channel Trailer",
          "Channel Layout"
        ]
      },
      {
        "title": "Piliin Trailer at Itinampok Bidyo para sa Mga Subscriber",
        "description": "Assign one bidyo para sa non-naka-mag-subscribe mga bisita at one kamakailan highlight bidyo para sa bumabalik mga subscriber.",
        "keywords": [
          "Bago Visitors",
          "Returning Mga Subscriber"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Nakabinbin o Incomplete Bidyo Mag-upload Mga draft",
    "summary": "Mga Bidyo pa rin nag-mag-upload o missing kinakailangan metadata ay awtomatikong nai-i-save bilang Mga draft hanggang ikaw ay handa sa i-publish sila.",
    "steps": [
      {
        "title": "Pag-access ang Mga draft Salain sa Nilalaman",
        "description": "Buksan Istudio ng Tagalikha > Nilalaman at salain ang visibility katayuan sa Mga draft.",
        "keywords": [
          "Mag-upload Drafts",
          "Nilalaman Status"
        ]
      },
      {
        "title": "Ipagpatuloy Nag-e-i-edit o Tanggalin Mga draft",
        "description": "Pindutin ang draft pamagat sa tapusin filling sa ang paglalarawan, thumbnail, at publication iskedyul.",
        "keywords": [
          "Kumpleto Metadata",
          "Tanggalin Draft"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Nag-a-i-update ng Mga pamagat, Mga paglalarawan, at Thumbnails Pagkatapos ng Nag-publish",
    "summary": "Optimize metadata o pagsubok na-i-update thumbnails whenever isang nai-i-publish bidyo's pindutin-sa pamamagitan ng rate ay maaaring silid sa lumaki.",
    "steps": [
      {
        "title": "Piliin ang Bidyo mula sa Istudio Nilalaman Listahan",
        "description": "Buksan Istudio ng Tagalikha > Nilalaman at pindutin ang I-edit (pencil) aykon naka-sa ang target bidyo.",
        "keywords": [
          "I-edit Bidyo",
          "CTR Optimization"
        ]
      },
      {
        "title": "I-update ang Metadata at Pindutin ang I-save",
        "description": "Swap ang thumbnail larawan o refine ang pamagat, pagkatapos pindutin I-save sa ang nangunguna-tama sulok. Mga pagbabago ilapat nang wala ang resetting tingnan mga bilang.",
        "keywords": [
          "Change Thumbnail",
          "I-save Changes"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Simulan, Gitna, o Tapusin Bidyo Segments sa pamamagitan ng Istudio Editor",
    "summary": "Alisin overly mahaba naghihintay screens o paskil-livestream mistakes nang wala ang having sa tanggalin at re-pag-mag-upload iyong bidyo.",
    "steps": [
      {
        "title": "Buksan Trim & Cut Tool sa Istudio",
        "description": "Pumunta sa bidyo mga detalye sa Istudio ng Tagalikha at piliin Editor > Trim & Cut.",
        "keywords": [
          "Trim & Cut",
          "Bidyo Editor"
        ]
      },
      {
        "title": "Mark Mga saklaw sa Alisin at Proseso",
        "description": "I-drag ang asul trim handles o gumawa gitna splits, preview ang resulta, at pindutin I-save sa reprocess naka-sa ang server.",
        "keywords": [
          "Gitna Cut",
          "Server Processing"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Panahon Restrictions (18+) at Manonood Labeling",
    "summary": "Ensure mature-themed anime, intense horror, o graphic aksyon scenes ay labeled accurately para sa komunidad compliance.",
    "steps": [
      {
        "title": "Buksan ang Manonood Seksyon sa Mag-upload Mga Detalye",
        "description": "Sa ang Istudio mag-upload/i-edit form, mag-scroll ibaba sa ang Manonood & Panahon Restriction seksyon.",
        "keywords": [
          "Age Restriction",
          "18+ Nilalaman"
        ]
      },
      {
        "title": "Piliin Mature Manonood Lang",
        "description": "Paganahin ang opsyon sa restrict iyong bidyo sa mga manonood aged 18 at sa ibabaw kapag appropriate.",
        "keywords": [
          "Komunidad Compliance",
          "Age Filter"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Adding Maaari bayad Promotion at Sponsorship Disclosure Mga label",
    "summary": "Manonood transparency ay kinakailangan whenever iyong bidyo includes maaari bayad product mga review, laro sponsorships, o endorsements.",
    "steps": [
      {
        "title": "Buksan Advanced Mga opsyon sa Bidyo Mga Detalye",
        "description": "Buksan ang I-edit Bidyo pahina sa Istudio at pindutin Ipakita Higit Pa.",
        "keywords": [
          "May bayad Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Pag-check-in Aking Bidyo Contains Maaari bayad Promotion",
        "description": "Paganahin ang disclosure checkbox so isang brief notice banner appears at ang simulan ng pagpapatugtog.",
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding ang Mga Tingnan, Panoorin Oras, at Subscriber Growth Analytics Dashboard",
    "summary": "Track iyong kanal growth sa tunay oras sa pamamagitan ng susi metric charts sa ang Istudio ng Tagalikha dashboard.",
    "steps": [
      {
        "title": "Buksan ang Analytics Tab sa Istudio ng Tagalikha",
        "description": "Pindutin ang Analytics menu naka-sa iyong kanal sa tingnan isang 28-araw pagganap overview.",
        "keywords": [
          "Channel Analytics",
          "Panoorin Mga oras"
        ]
      },
      {
        "title": "Compare 7, 28, o 90-Araw Mga saklaw",
        "description": "Gamitin ang petsa-saklaw picker sa ang nangunguna-tama sulok sa evaluate paano bawat mag-upload drives subscriber spikes.",
        "keywords": [
          "Key Metrics",
          "Subscriber Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Pagbabasa ng Manonood Retention Graphs at I-drop-off Mga punto",
    "summary": "Ang retention curve highlights ang eksakto mga segundo kung saan mga manonood skip ahead, replay, o umalis iyong bidyo.",
    "steps": [
      {
        "title": "Piliin isang Tiyak Bidyo sa Analytics",
        "description": "Buksan Analytics > Nilalaman at piliin isang puno-haba bidyo sa inspect retention mga detalye.",
        "keywords": [
          "Retention Graph",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks at Valleys naka-sa ang Tsart",
        "description": "Pindutin spike mga punto sa spot ang pinaka replayed scenes at improve mga seksyon kung saan mga manonood commonly i-drop naka-off.",
        "keywords": [
          "Peak Moments",
          "Nilalaman Review"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Manonood Demographics at Aktibo Manonood Mga oras",
    "summary": "Matuto panahon brackets, geographic regions, at ang peak mga oras kapag iyong mga subscriber ay pinaka aktibo naka-sa KuroTube.",
    "steps": [
      {
        "title": "Buksan ang Manonood Sub-tab sa Analytics",
        "description": "Naka-sa ang Istudio ng Tagalikha Analytics pahina, lumipat ang nangunguna tab sa Manonood.",
        "keywords": [
          "Audience Demographics",
          "Aktibo Mga oras"
        ]
      },
      {
        "title": "Review ang Manonood Aktibo Mga oras Heatmap",
        "description": "Tingnan ang ang pinakamadilim lila mga bar naka-sa ang \"Kapag Iyong Mga manonood Ay naka-sa KuroTube\" tsart sa piliin ang pinakamainam na mag-upload mga oras.",
        "keywords": [
          "Heatmap",
          "Pinakamainam Mag-iskedyul ng pag-upload"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Pag-e-export ng Kanal Analytics Mga ulat bilang CSV at Spreadsheets",
    "summary": "I-pag-i-download kumpleto bidyo pagganap mga lamesa para sa sponsor decks o production koponan archives.",
    "steps": [
      {
        "title": "Ilagay Istudio Analytics Advanced Modalidad",
        "description": "Buksan Analytics sa Istudio ng Tagalikha at piliin Tingnan Higit Pa / Advanced Modalidad.",
        "keywords": [
          "CSV Export",
          "Sponsor I-report"
        ]
      },
      {
        "title": "Pindutin ang Export Aykon sa ang Nangunguna Tama",
        "description": "Piliin CSV (.csv) format sa i-pag-i-download per-bidyo metric breakdowns para sa iyong pinili petsa saklaw.",
        "keywords": [
          "Bidyo Metrics",
          "I-download I-report"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Nagsisimula isang Mabuhay Stream para sa Gameplay o Pagguhit Sessions",
    "summary": "Interact mabuhay kasama ang ang anime tagahanga komunidad sa pamamagitan ng mabuhay mga stream hanggang sa 1080p 60FPS.",
    "prerequisites": "Na-i-verify akawnt kasama ang hindi aktibo guideline strikes sa ang nakaraan 90 mga araw.",
    "steps": [
      {
        "title": "Buksan Pumunta Mabuhay mula sa ang Gumawa (+) Pindutan",
        "description": "Pindutin ang Magdagdag (+) pindutan at piliin Pumunta Mabuhay, o configure iyong Stream Susi mula sa ang Istudio dashboard.",
        "keywords": [
          "Live Streaming",
          "Stream Key"
        ]
      },
      {
        "title": "Configure Pamagat, Kategorya, at RTMP Software",
        "description": "Kopyahin ang Server URL at Stream Susi sa OBS Istudio o piliin iyong mobile kamera sa pumunta mabuhay agad.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS Live"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Mababa Latency para sa Mabuhay Pag-stream",
    "summary": "Minimize ang delay sa pagitan ng iyong mic tunog at manonood mga tugon sa Mabuhay Chat sa sa ilalim 2 mga segundo.",
    "steps": [
      {
        "title": "Buksan ang Mabuhay Kontrol Silid sa Istudio",
        "description": "Bago pagpindot Pumunta Mabuhay, mag-scroll sa Stream Mga Setting sa ang Mabuhay Kontrol Silid.",
        "keywords": [
          "Ultra-Mababa Latency",
          "Live Kontrol Silid"
        ]
      },
      {
        "title": "Piliin ang Ultra-Mababa Latency Opsyon",
        "description": "Piliin Ultra-Mababa Latency para sa snappy tunay-oras chat interaction, o Normal Latency if prioritizing 4K visual sharpness.",
        "keywords": [
          "Mabilis Response",
          "Live Chat"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Awtomatiko VOD Archives Pagkatapos isang Mabuhay Stream Mga wakas",
    "summary": "I-save mabuhay stream recordings bilang VOD mga bidyo so mga manonood sino missed ang broadcast maaari panoorin naka-sa demand.",
    "steps": [
      {
        "title": "Itakda Paskil-Stream Archive sa Pampubliko o Hindi Nakalista",
        "description": "Sa ang Mabuhay Kontrol Silid, itakda paskil-stream visibility sa Hindi Nakalista if ikaw plano sa trim ang intro bago making ito pampubliko.",
        "keywords": [
          "VOD Archive",
          "Paskil-Live"
        ]
      },
      {
        "title": "Wait para sa Chat Replay Pinoproseso",
        "description": "Mabuhay chat logs awtomatikong i-sync kasama ang ang VOD replay sa loob ng isang kaunting mga minuto pagkatapos ang broadcast mga wakas.",
        "keywords": [
          "Chat Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing isang Erroneous NilalamanID Karapatang-ari Claim",
    "summary": "If iyong bidyo uses royalty-libre o properly licensed tunog pa receives isang inaccurate claim, submit isang dispute direkta sa Istudio.",
    "steps": [
      {
        "title": "Buksan Claim Mga Detalye naka-sa ang Affected Bidyo",
        "description": "Sa Istudio ng Tagalikha > Nilalaman, pindutin ang Karapatang-ari Claim badge sa ang Restrictions column at piliin Tingnan Mga Detalye.",
        "keywords": [
          "ContentID Dispute",
          "Claim Apela"
        ]
      },
      {
        "title": "Piliin Dispute Reason at Attach Lisensya",
        "description": "Piliin \"I hawakan isang opisyal lisensya\" o \"Original trabaho\", attach iyong lisensya proof code, at submit.",
        "keywords": [
          "Lisensya Proof",
          "Royalty-Libre"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Karapatang-ari Strikes vs. Pamantayan Claims",
    "summary": "Understand ang legal implications at recovery mga hakbang if iyong kanal receives isang formal karapatang-ari takedown strike.",
    "steps": [
      {
        "title": "Pag-check-in ang Strikes Panel sa Istudio Dashboard",
        "description": "Buksan ang Istudio ng Tagalikha Dashboard sa suriin para sa anumang aktibo strikes at kanilang expiration mga petsa.",
        "keywords": [
          "Karapatang-ari Strike",
          "Aktibo Strike"
        ]
      },
      {
        "title": "Kumpleto Karapatang-ari Paaralan o Request Retraction",
        "description": "Strikes huli 90 mga araw o maaari maging cleared sooner if ang claimant retracts ang notice o isang apela ay upheld.",
        "keywords": [
          "90 Mga araw",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Gamit ang ang KuroTube Royalty-Libre Tunog Aklatan (KuroTunog Aklatan)",
    "summary": "I-pag-i-download hundreds ng libre lo-fi instrumentals, anime orchestral tracks, at tunog effects kasama ang zero karapatang-ari claim worries.",
    "steps": [
      {
        "title": "Buksan Tunog Aklatan sa Istudio ng Tagalikha",
        "description": "Buksan Istudio ng Tagalikha at piliin ang musika tala aykon (Tunog Aklatan) mula sa ang navigation menu.",
        "keywords": [
          "KuroAudio Library",
          "Royalty-Libre"
        ]
      },
      {
        "title": "Salain ng Mood at I-pag-i-download Tracks",
        "description": "Salain ng genre, tempo, o mood, preview ang track, at i-pag-i-download mataas-kalidad WAV o MP3 tunog mga payl.",
        "keywords": [
          "Anime Lo-fi",
          "Tunog Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Gamit ang Default Paglalarawan Templates sa Bilis Itaas Mga Mag-upload",
    "summary": "Itakda default text tulad ng donation mga kawing, gear credits, at pamantayan hashtags sa pre-fill naka-sa bawat bago bidyo mag-upload.",
    "steps": [
      {
        "title": "Pumunta sa Istudio Mga Setting > Mag-upload Defaults",
        "description": "Buksan Istudio ng Tagalikha > Mga Setting (gear aykon) at piliin ang Mag-upload Defaults tab.",
        "keywords": [
          "Mag-upload Defaults",
          "Paglalarawan Template"
        ]
      },
      {
        "title": "I-save Default Paglalarawan at Visibility",
        "description": "Fill sa iyong paglalarawan boilerplate, piliin iyong default kategorya at wika, pagkatapos pindutin I-save.",
        "keywords": [
          "Default Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Adding Impormasyon Mga kard Habang Bidyo Pagpapatugtog",
    "summary": "Ipakita isang subtle floating kawing sa ang nangunguna-tama sulok ng ang bidyo whenever ikaw reference isang nakaraan kabanata o kaugnay listahan ng pagtugtog.",
    "steps": [
      {
        "title": "Piliin Mga kard sa ang Istudio Bidyo Editor",
        "description": "Buksan bidyo mga detalye > Editor > Impormasyon Mga kard.",
        "keywords": [
          "Impormasyon Cards",
          "Floating Mga link"
        ]
      },
      {
        "title": "Itakda Appearance Timestamp at Linked Nilalaman",
        "description": "Ilipat ang playhead sa ang eksakto moment ikaw banggitin ang reference, piliin isang Bidyo o Listahan ng Pagtugtog, at i-save.",
        "keywords": [
          "Trigger Timestamp",
          "Bidyo Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Lumilikha Kanal Mga seksyon sa Organize Iyong Kanal Tahanan",
    "summary": "Panatilihin iyong kanal homepage neatly organized kasama ang dedicated shelves para sa Anime MVs, KuroMaiikling Bidyo, Sikat Serye, at Pinakabago Mga Mag-upload.",
    "steps": [
      {
        "title": "Buksan Layout Customization sa Istudio",
        "description": "Navigate sa Istudio ng Tagalikha > Customization > Layout > Itinampok Mga seksyon.",
        "keywords": [
          "Sections",
          "Channel Tahanan"
        ]
      },
      {
        "title": "Magdagdag at Reorder Nilalaman Shelves",
        "description": "Pindutin Magdagdag Seksyon, piliin isang kategorya o listahan ng pagtugtog, pagkatapos i-drag ang handle sa rearrange row order.",
        "keywords": [
          "Reorder Rows",
          "Itinampok Mga Listahan ng pagtugtog"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Bidyo Visibility: Pampubliko, Hindi Nakalista, at Pribado",
    "summary": "Alam kapag sa gamitin Hindi Nakalista para sa kawing-lamang previews versus Pribado para sa internal kanal archives.",
    "steps": [
      {
        "title": "Piliin Visibility Katayuan Kapag Nag-mag-upload o Nag-e-i-edit",
        "description": "Buksan ang Visibility dropdown naka-sa ang bidyo mga detalye pahina sa loob Istudio ng Tagalikha.",
        "keywords": [
          "Pampubliko",
          "Hindi Nakalista",
          "Pribado"
        ]
      },
      {
        "title": "Ilapat ang Visibility Iyan Fits Iyong Kailangan",
        "description": "Piliin Pampubliko para sa maghanap discovery, Hindi Nakalista para sa kawing-ibinahagi kliyente previews, o Pribado so lang iyong akawnt maaari tingnan ito.",
        "keywords": [
          "Hindi Nakalista",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Gabay sa Gamit ang Danmaku (Tunay-Oras Floating Screen Mga Komento)",
    "summary": "Danmaku lets manonood mga komento glide direkta sa buong ang bidyo frame at eksakto timestamps, lumilikha isang exciting ibinahagi panoorin-salu-salo atmosphere.",
    "notes": "Danmaku mga komento ay moderated awtomatikong sa pigilan profanity o spam mula sa obstructing ang bidyo.",
    "steps": [
      {
        "title": "I-on Naka-sa Danmaku Screen Overlay",
        "description": "Pindutin ang Danmaku speech-bubble aykon naka-sa ang ibaba manlalaro bar sa ipakita o itago floating mga komento.",
        "keywords": [
          "Danmaku toggle",
          "Floating Mga Komento",
          "Manlalaro Bar"
        ]
      },
      {
        "title": "Ipadala Iyong Danmaku Komento",
        "description": "I-type iyong mensahe o reaksyon sa ang Danmaku input bukid sa ibaba ang bidyo at pindutin Ipadala. Iyong komento scrolls sa buong at iyan eksakto timestamp.",
        "keywords": [
          "Danmaku Input",
          "Real-Oras Reaksyon",
          "Bidyo Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density at Bilis",
        "description": "Pumunta sa Mga Setting > Danmaku Mga Setting sa configure text opacity, mag-scroll bilis, at pinakamataas nakikita rows.",
        "keywords": [
          "Text Opacity",
          "Scroll Speed",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Komento Moderation, Spoiler Mga i-tag, at Profanity Pag-salain",
    "summary": "Mga Tagalikha ay maaaring puno kontrol sa panatilihin komento mga seksyon malinis, welcoming, at libre mula sa unwanted anime spoilers.",
    "notes": "Mga manonood maaari din itago [SPOILER]-tagged mga komento ng enabling anti-spoiler protection sa kanilang propayl mga setting.",
    "steps": [
      {
        "title": "Buksan Tagalikha Komunidad Mga Setting",
        "description": "Pumunta sa KuroIstudio ng Tagalikha > Mga Setting > Komunidad Mga filter.",
        "keywords": [
          "KuroCreator Studio",
          "Komunidad Filters"
        ]
      },
      {
        "title": "Magdagdag Naka-i-block Mga salita",
        "description": "Magdagdag character spoiler mga keyword o inappropriate mga tuntunin sa ang awtomatiko listahan ng naka-i-block.",
        "keywords": [
          "Naka-i-block Mga salita",
          "Spoiler Filter",
          "Listahan ng naka-block"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Mga Komento, Ayaw Speech, at Spam",
    "summary": "KuroTube ay built naka-sa mutual respect. Mga tagagamit maaari i-iulat panliligalig, scams, o ayaw speech para sa prompt moderation.",
    "notes": "Reporter identities manatili strictly confidential at ay hindi kailanman disclosed sa ang nai-iulat akawnt.",
    "steps": [
      {
        "title": "Buksan ang Menu naka-sa ang Target Komento",
        "description": "Pindutin ang patayo three-dot aykon sa tabi ang komento ikaw gusto sa i-iulat.",
        "keywords": [
          "Three Dots",
          "Komento Menu"
        ]
      },
      {
        "title": "Piliin isang I-iulat Reason",
        "description": "Piliin isang infringement kategorya: Spam o Scam, Ayaw Speech, Unmarked Spoiler, o Panliligalig.",
        "keywords": [
          "I-report Reason",
          "Spam",
          "Hate Speech"
        ]
      },
      {
        "title": "Submit I-iulat sa Mga moderator",
        "description": "Pindutin Submit I-iulat. KuroTube mga moderator review at kumuha aksyon sa loob ng 24 mga oras.",
        "keywords": [
          "Submit I-report",
          "KuroTeam Moderation"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning isang Nangunguna Komento naka-sa Iyong Kanal Bidyo",
    "summary": "Mga Tagalikha maaari pin isang mahalaga komento at ang nangunguna ng ang thread para sa corrections, credit mga kawing, o announcements.",
    "steps": [
      {
        "title": "Locate ang Komento sa Pin",
        "description": "Buksan ang komento thread naka-sa iyong kanal bidyo at pindutin ang three-dot aykon sa tabi ang komento.",
        "keywords": [
          "Pin Komento",
          "Nangunguna Komento"
        ]
      },
      {
        "title": "Piliin Pin",
        "description": "Kumpirmahin pinning. Lang one komento maaari maging pinned per bidyo at isang oras.",
        "keywords": [
          "Nangunguna Komento",
          "Kumpirmahin"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Nagbibigay isang Tagalikha Puso at Tumutugon sa Mga manonood",
    "summary": "Highlight mahusay manonood mga komento gamit ang ang Tagalikha Puso badge featuring iyong kanal avatar.",
    "steps": [
      {
        "title": "Pindutin ang Puso Aykon Sa ilalim isang Manonood Komento",
        "description": "Habang signed sa bilang ang kanal maaari-ari, pindutin ang puso aykon susunod sa ang thumbs-itaas pindutan.",
        "keywords": [
          "Creator Puso",
          "Appreciation"
        ]
      },
      {
        "title": "Awtomatiko Abiso sa ang Manonood",
        "description": "Ang commenter receives isang abiso nagpapakita kanilang komento ay hearted ng ang tagalikha.",
        "keywords": [
          "Puso Abiso",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Lumilikha Text, Larawan, at GIF Mga paskil sa Iyong Kanal Komunidad Tab",
    "summary": "Ibahagi ang mga nasa likod ng eksena na i-update, sketch ng artwork, o meme kasama ang mga subscriber nang hindi nag-mag-upload ng buong bidyo.",
    "steps": [
      {
        "title": "Buksan ang Komunidad Tab naka-sa Iyong Kanal",
        "description": "Buksan Iyong Kanal, lumipat sa ang Komunidad tab, at pindutin Gumawa Paskil.",
        "keywords": [
          "Komunidad Tab",
          "GIF Mga paskil"
        ]
      },
      {
        "title": "Attach Mga Larawan o Mga gif at I-publish",
        "description": "Isulat iyong i-update, attach hanggang sa 5 mga larawan o animated Mga gif, at pindutin Paskil.",
        "keywords": [
          "Komunidad Mga Larawan",
          "Channel Updates"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Tumatakbo Text at Larawan Mga poll sa ang Komunidad Tab",
    "summary": "Let iyong manonood boto naka-sa alin anime pamagat ikaw dapat review susunod kasama ang instant mga poll.",
    "steps": [
      {
        "title": "Piliin Poll Modalidad sa Komunidad Composer",
        "description": "Naka-sa iyong kanal Komunidad tab, pindutin ang Poll aykon sa ang ibaba toolbar.",
        "keywords": [
          "Komunidad Poll",
          "Voting"
        ]
      },
      {
        "title": "Magdagdag 2 sa 5 Mga opsyon at I-publish",
        "description": "Ilagay iyong tanong at hanggang sa 5 choices (kasama ang opsyonal mga larawan), pagkatapos pindutin Paskil.",
        "keywords": [
          "Larawan Poll",
          "Sagot Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Enabling Mabagal Modalidad sa Mabuhay Chat",
    "summary": "Pigilan chat flooding kapag thousands ng mga manonood makipag-usap simultaneously ng adding isang cooldown sa pagitan ng mga mensahe.",
    "steps": [
      {
        "title": "Buksan Chat Mga Setting sa Mabuhay Kontrol Silid",
        "description": "Sa Mabuhay Pag-stream o Premiere mga kontrol, pindutin ang gear aykon sa loob ang Mabuhay Chat panel.",
        "keywords": [
          "Mabagal Mode",
          "Live Chat"
        ]
      },
      {
        "title": "Piliin ang Cooldown Interval sa Mga segundo",
        "description": "I-on naka-sa Mabagal Modalidad at piliin 5s, 15s, 30s, o 60s sa pagitan ng mga mensahe.",
        "keywords": [
          "Mensahe Interval",
          "Live Moderation"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Pag-e-paganahin ng Mga Subscriber-Lamang Mabuhay Chat",
    "summary": "Panatilihin mabuhay conversations focused at pinoprotektahan mula sa spam bots ng restricting chat sa kanal mga subscriber.",
    "steps": [
      {
        "title": "Buksan Mabuhay Chat Participant Mga Setting",
        "description": "Pindutin ang three-dot menu at ang nangunguna ng ang mabuhay chat kahon habang isang stream.",
        "keywords": [
          "Mga Subscriber Lang",
          "Anti-Bot"
        ]
      },
      {
        "title": "I-on Naka-sa Mga Subscriber-Lamang Modalidad & Pinakamababa Tagal",
        "description": "Piliin Mga Subscriber Lang at itakda ang pinakamababa subscription panahon (tulad ng 10 mga minuto o 1 araw).",
        "keywords": [
          "Subscription Requirement",
          "Managed Chat"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Komunidad Mga moderator sa Supervise Mabuhay Chat",
    "summary": "Ibigay trusted komunidad mga miyembro pahintulot sa alisin tuntunin-breaking mga mensahe o timeout spammers.",
    "steps": [
      {
        "title": "Magdagdag isang Tagagamit Handle sa ang Moderator Listahan",
        "description": "Pumunta sa Istudio ng Tagalikha > Mga Setting > Komunidad > Mga moderator.",
        "keywords": [
          "Chat Moderator",
          "Wrench Icon"
        ]
      },
      {
        "title": "Piliin Pamantayan o Managing Moderator",
        "description": "Paste kanilang kanal URL o @handle. Mga moderator ipakita isang espesyal asul badge sa tabi kanilang pangalan sa mabuhay chat.",
        "keywords": [
          "Moderator Badge",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Gamit ang [SPOILER] Mga i-tag at Kabanata Discussion Etiquette",
    "summary": "Protektahan mga manonood sino ay maaaring hindi pinanood ang pinakabago kabanata pa ng marking plot mga detalye kasama ang spoiler mga i-tag.",
    "steps": [
      {
        "title": "Simulan Mga Komento kasama ang ang [SPOILER] I-tag",
        "description": "I-type [SPOILER] at ang simula ng iyong komento bago nagsusulat kamakailan anime o manga plot mga detalye.",
        "keywords": [
          "Spoiler Tag",
          "Komunidad Etiquette"
        ]
      },
      {
        "title": "Text Awtomatikong Blurs Hanggang Tapped",
        "description": "Iyong komento renders sa likod isang pindutin-sa-reveal overlay so mga manonood ay hindi spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Pindutin sa Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Enabling Personal Anti-Spoiler Protection sa Mga Komento & Danmaku",
    "summary": "Awtomatikong itago spoiler-tagged mga komento at naka-i-block mga keyword habang catching itaas naka-sa ongoing anime serye.",
    "steps": [
      {
        "title": "Buksan Privacy & Komunidad Mga Setting",
        "description": "Pumunta sa Mga Setting > Privacy & Datos > Anti-Spoiler Salain.",
        "keywords": [
          "Anti-Spoiler",
          "Manonood Protection"
        ]
      },
      {
        "title": "I-on Naka-sa Spoiler-Libre Modalidad",
        "description": "Lumipat naka-sa Itago Spoiler Mga Komento so risky remarks manatili collapsed unless ikaw piliin sa reveal sila.",
        "keywords": [
          "Itago Spoilers",
          "Collapsed Mga Komento"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Adding Interactive Timestamps Sa loob Mga Komento",
    "summary": "Kawing eksakto scene mga oras sa iyong mga komento so readers maaari jump tuwid sa iyan moment sa one pindutin.",
    "steps": [
      {
        "title": "I-type MM:SS Oras Format sa Iyong Komento",
        "description": "Isulat timestamps i-gusto 03:45 o 12:08 sa loob iyong komento text.",
        "keywords": [
          "Komento Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": "Paskil sa Convert sa Clickable Asul Mga kawing",
        "description": "KuroTube turns timestamps sa clickable asul seek mga kawing para sa ang bidyo manlalaro.",
        "keywords": [
          "Asul Link",
          "Jump Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, at Strikethrough Text sa Mga Komento",
    "summary": "Highlight susi mga punto sa anime mga review o dialogue quotes gamit ang simple text formatting syntax.",
    "steps": [
      {
        "title": "Wrap Mga salita kasama ang Formatting Symbols",
        "description": "Wrap text kasama ang asterisks (*bold*), underscores (_italic_), o hyphens (-strikethrough-).",
        "keywords": [
          "Text Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Paskil at I-verify Rendered Istilo",
        "description": "Kapag ipinaskil, iyong komento displays kasama ang ang applied formatting.",
        "keywords": [
          "Komento Style",
          "Review"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Out at Hiding Mga tagagamit Mula sa Iyong Kanal",
    "summary": "Panatilihin discussions peaceful ng hiding disruptive mga tagagamit so kanilang mga komento hindi longer lumitaw naka-sa iyong mga bidyo.",
    "steps": [
      {
        "title": "Pindutin Three Dots naka-sa ang Disruptive Komento",
        "description": "Buksan ang mga opsyon susunod sa ang tagagamit nagpapadala spam o insults.",
        "keywords": [
          "I-block User",
          "Itago User"
        ]
      },
      {
        "title": "Piliin Itago Tagagamit mula sa Kanal",
        "description": "Piliin Itago Tagagamit mula sa Kanal. Kanilang hinaharap mga komento manatili invisible sa iba mga manonood naka-sa iyong mga bidyo.",
        "keywords": [
          "Channel Itago",
          "Komunidad Safety"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Nagpapadala Tako Mascot Expression Mga sticker sa Mabuhay Chat & Mga Komento",
    "summary": "Ipakita iyong enthusiasm gamit ang opisyal animated mga sticker ng Tako, ang cute asul mascot, kasama ang 12 expressions.",
    "steps": [
      {
        "title": "Pindutin ang Sticker Aykon sa ang Mensahe Input Kahon",
        "description": "Sa loob ang komento o Mabuhay Chat bar, pindutin ang sticker aykon naka-sa ang tama gilid.",
        "keywords": [
          "Tako Stickers",
          "Mascot Expressions"
        ]
      },
      {
        "title": "Pumili ng isang Tako Sticker at I-ipadala",
        "description": "Piliin expressions tulad ng Pagmamahal, Nasasabik, Thumbs-Itaas, o Nagulat sa i-drop sila sa chat.",
        "keywords": [
          "Tako Chibi",
          "Live Chat"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Mga Tagalikha o Mga tagagamit kasama ang @handle Mga i-tag",
    "summary": "I-tag mga kaibigan o mga tagalikha sa discussions so sila tanggapin direct tugon mga abiso.",
    "steps": [
      {
        "title": "I-type @ Sinundan ng ang Handle Pangalan",
        "description": "Habang composing isang komento o tugon, i-type @ sinundan ng ang una mga liham ng ang username.",
        "keywords": [
          "Mention",
          "@handle"
        ]
      },
      {
        "title": "Piliin ang Akawnt mula sa Autocomplete",
        "description": "Pindutin ang tumutugma akawnt sa ang popup listahan sa kawing ang banggitin abiso properly.",
        "keywords": [
          "Autocomplete",
          "Tag Abiso"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Mga kulay at Screen Position (Nangunguna/Ibaba)",
    "summary": "Istilo iyong Danmaku mensahe bilang pinned nangunguna/ibaba mga caption para sa translation mga tala o espesyal mga reaksyon.",
    "steps": [
      {
        "title": "Pindutin ang Palette Aykon Sa tabi Danmaku Input",
        "description": "Kapag typing isang Danmaku komento sa ibaba ang manlalaro, pindutin ang kulay palette aykon.",
        "keywords": [
          "Danmaku Mga kulay",
          "Text Position"
        ]
      },
      {
        "title": "Piliin Kulay at Ipakita Modalidad",
        "description": "Piliin isang text kulay (puti, cyan, sakura, ginto) at piliin Mag-scroll, Fixed Nangunguna, o Fixed Ibaba modalidad.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Ipakita Mode"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Mga Komento Held para sa Review sa Istudio ng Tagalikha",
    "summary": "Mga Komento containing suspicious mga kawing o sensitive mga tuntunin ay held hanggang ikaw approve o alisin sila.",
    "steps": [
      {
        "title": "Buksan Mga Komento sa Istudio ng Tagalikha",
        "description": "Pumunta sa Istudio ng Tagalikha > Komunidad > Held para sa Review tab.",
        "keywords": [
          "Held para sa Review",
          "Moderation Queue"
        ]
      },
      {
        "title": "Approve, Tanggalin, o Mark bilang Spam",
        "description": "Pindutin ang checkmark sa i-publish ang komento o ang trash aykon sa alisin ito permanently.",
        "keywords": [
          "Approve Komento",
          "Tanggalin Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Enabling o Disabling Mga Komento naka-sa Tiyak Mga Bidyo",
    "summary": "Mga Tagalikha maaari i-pause mga komento naka-sa isang individual bidyo o require approval bago nag-publish.",
    "steps": [
      {
        "title": "Buksan Bidyo Mga Detalye sa Istudio",
        "description": "Piliin ang target bidyo sa Istudio ng Tagalikha > Nilalaman at buksan Mga Komento & Mga rating.",
        "keywords": [
          "Huwag Paganahin Mga Komento",
          "Strict Moderation"
        ]
      },
      {
        "title": "Piliin Komento Visibility Patakaran",
        "description": "Piliin Payagan Lahat, Hawakan Potentially Inappropriate Mga Komento, Hawakan Lahat, o Huwag Paganahin Mga Komento.",
        "keywords": [
          "Hold Lahat",
          "Bidyo Mga Setting"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Nag-aayos Mga Komento ng Nangunguna o Pinakabago Una",
    "summary": "Lumipat komento nag-aayos sa nabasa nangunguna-bumoto discussions o monitor ang freshest mabuhay mga reaksyon chronologically.",
    "steps": [
      {
        "title": "Pindutin Ayusin Ng sa ang Komento Header",
        "description": "Sa ibaba ang bidyo manlalaro, pindutin ang Ayusin aykon sa tabi ang Mga Komento heading.",
        "keywords": [
          "Sort Mga Komento",
          "Nangunguna vs Pinakabago"
        ]
      },
      {
        "title": "Piliin Nangunguna Mga Komento o Pinakabago Una",
        "description": "Piliin Pinakabago Una sa tingnan incoming mga komento sa reverse chronological order.",
        "keywords": [
          "Chronological",
          "Nangunguna Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Lumilikha at Pagbabahagi 5–60 Segundo Bidyo Mga clip",
    "summary": "I-on nakakatawa moments o epic anime scenes sa loopable 5–60 segundo shareable mga clip.",
    "steps": [
      {
        "title": "Pindutin ang Scissors (Clip) Pindutan Sa ibaba ang Manlalaro",
        "description": "Habang panonood isang bidyo, mag-scroll ang aksyon row beneath ang pamagat at pindutin Gumawa Clip.",
        "keywords": [
          "Gumawa Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Piliin Oras Saklaw, Magdagdag Pamagat, at Ibahagi",
        "description": "Itakda isang tagal sa pagitan ng 5 at 60 mga segundo, pamagat iyong clip, at pindutin Ibahagi Clip.",
        "keywords": [
          "Clip Link",
          "60-Segundo Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "Paano I-gusto at Dislike Affect Mga Rekomendasyon",
    "summary": "I-gusto at Dislike signals tono iyong Tahanan mga rekomendasyon habang providing pribado tagalikha feedback.",
    "steps": [
      {
        "title": "Pindutin Thumbs Itaas sa I-save sa Mga Nagustuhang Bidyo",
        "description": "Mga Bidyo ikaw i-gusto ay awtomatikong nai-i-save sa iyong Mga Nagustuhang Bidyo listahan ng pagtugtog sa Aklatan.",
        "keywords": [
          "Nagustuhan Mga Bidyo",
          "I-like Pindutan"
        ]
      },
      {
        "title": "Dislike Mga bilang Manatili Pribado",
        "description": "Dislike mga bilang manatili pribado para sa tagalikha evaluation sa Istudio at ay nakatago publicly.",
        "keywords": [
          "Pribado Feedback",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Komento Tugon at Komunidad Aktibidad Mga Abiso",
    "summary": "Piliin whether sa tanggapin alerts para sa mga tugon, mentions, o komunidad mga poll mula sa naka-mag-subscribe mga kanal.",
    "steps": [
      {
        "title": "Buksan Aplikasyon Abiso Mga Setting",
        "description": "Pindutin ang bell aykon, pagkatapos pindutin ang gear aykon naka-sa ang Mga Abiso pahina.",
        "keywords": [
          "Tugon Alerts",
          "Abiso Bell"
        ]
      },
      {
        "title": "toggle Abiso Mga Kategorya",
        "description": "toggle Mga Tugon sa aking mga komento, Mentions, at Komunidad Mga paskil bilang desired.",
        "keywords": [
          "Mentions",
          "Komunidad Mga paskil"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Adding Pasadya Naka-i-block Mga salita para sa Mabuhay Chat Moderation",
    "summary": "Awtomatikong salain panlabas mga kawing, gambling spam, at profanity gamit ang kanal-malapad blocklists.",
    "steps": [
      {
        "title": "Buksan Naka-i-block Mga salita sa Komunidad Mga Setting",
        "description": "Pumunta sa Istudio ng Tagalikha > Mga Setting > Komunidad > Automated Mga filter.",
        "keywords": [
          "Naka-i-block Mga salita",
          "Automated Filters"
        ]
      },
      {
        "title": "Paghiwalayin ang Mga keyword gamit ang Commas at Paganahin ang I-block ang Mga kawing",
        "description": "Ilagay comma-separated naka-i-block mga tuntunin at paganahin I-block URLs sa bago mga komento.",
        "keywords": [
          "I-block URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting isang Review If Iyong Komento Ay Mistakenly Inalis",
    "summary": "If isang respectful anime komento ay held due sa hindi totoo-positive keyword tumutugma, ikaw maaari submit ito para sa review.",
    "steps": [
      {
        "title": "Pag-check-in ang Komento Removal Notice",
        "description": "Buksan ang sistema notice tungkol sa ang held o inalis komento at review ang flagged part.",
        "keywords": [
          "Komento Review",
          "AI Filter"
        ]
      },
      {
        "title": "Submit isang Text Apela sa Komunidad Suporta",
        "description": "Gamitin ang Sentro ng Tulong makipag-ugnayan form sa ilalim Mga Komento & Danmaku kasama ang isang snippet ng iyong mensahe.",
        "keywords": [
          "Komento Apela",
          "Tulong Gitna"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding Aking KuroCoin Digital Currency at Exchange Rate",
    "summary": "KuroCoin ay KuroTube's opisyal digital currency, fixed at 1 KuroCoin = Rp 1,000 (o $0.10) para sa tagalikha suporta transactions.",
    "steps": [
      {
        "title": "Buksan Aking KuroCoin Wallet",
        "description": "Buksan ang navigation Drawer o Sidebar at piliin Aking KuroCoin.",
        "keywords": [
          "Aking KuroCoin",
          "Exchange Rate"
        ]
      },
      {
        "title": "Monitor Aktibo Balanse at Buwanan Kasaysayan",
        "description": "Naka-sa ang wallet dashboard, tingnan Kabuuan KuroCoin, Withdrawable Balanse, at Balanse Sa ilalim Review.",
        "keywords": [
          "Total KuroCoin",
          "Withdrawable Balance"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Paano sa Nangunguna Itaas KuroCoin Bundles mula sa ang Wallet Pahina",
    "summary": "Nangunguna itaas iyong KuroCoin balanse kasama ang tiered bundles iyan include bonus mga coin para sa nagpapadala mga regalo at nag-subscribe sa VIP mga kanal.",
    "steps": [
      {
        "title": "Pindutin Buy Mga Coins sa ang Wallet",
        "description": "Buksan ang Aking KuroCoin pahina at pindutin ang Buy Mga Coins pindutan.",
        "keywords": [
          "Nangunguna Up",
          "Buy Coins"
        ]
      },
      {
        "title": "Piliin Coin Bundle at Pagbabayad Method",
        "description": "Piliin iyong desired bundle, piliin QRIS o isang E-Wallet pagbabayad method, at kumpirmahin.",
        "keywords": [
          "Coin Bundle",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Gabay sa Nangunguna-Itaas Mga pagbabayad Gamit ang Dynamic QRIS Codes",
    "summary": "KuroTube's Dynamic QRIS sistema generates isang natatangi QR code per transaction compatible kasama ang Indonesian banking apps at e-mga wallet.",
    "steps": [
      {
        "title": "Piliin QRIS at Checkout",
        "description": "Sa ang Nangunguna Itaas pagbabayad modal, piliin QRIS sa generate isang dynamic QR code kasama ang ang eksakto payable halaga.",
        "keywords": [
          "Dynamic QRIS",
          "Scan QR"
        ]
      },
      {
        "title": "Scan o I-save ang QR Larawan Bago Expiration",
        "description": "Scan ang QR code gamit ang iyong mobile banking o e-wallet aplikasyon sa loob ng ang ipinapakita pagbabayad countdown.",
        "keywords": [
          "Mobile Banking",
          "Payment Bintana"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Paano sa Nangunguna Itaas Gamit ang GoPay Digital Wallet",
    "summary": "Kumpleto KuroCoin nangunguna-ups mabilis gamit ang ang GoPay akawnt linked naka-sa iyong Android telepono.",
    "steps": [
      {
        "title": "Piliin GoPay mula sa Pagbabayad Methods",
        "description": "Naka-sa ang KuroCoin checkout screen, piliin GoPay at pindutin Magpatuloy sa Pagbabayad.",
        "keywords": [
          "GoPay",
          "Instant Payment"
        ]
      },
      {
        "title": "Authorize kasama ang Iyong Gojek PIN",
        "description": "Kumpirmahin ang invoice breakdown at ilagay iyong GoPay PIN hanggang ang transaction katayuan mga i-update sa Nakumpleto.",
        "keywords": [
          "GoPay PIN",
          "Kumpirmahin Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Paano sa Nangunguna Itaas Gamit ang DANA Digital Wallet",
    "summary": "Gamitin iyong DANA balanse o linked bangko kard sa loob DANA sa buy KuroCoin bundles kasama ang zero nakatago fees.",
    "steps": [
      {
        "title": "Piliin DANA Pagbabayad Method",
        "description": "Pindutin DANA sa ang Aking KuroCoin pagbabayad selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "I-verify Telepono Numero at DANA PIN",
        "description": "Sundan ang secure redirect sa DANA checkout at kumpirmahin iyong PIN sa tanggapin mga coin instantly.",
        "keywords": [
          "DANA PIN",
          "Instant Coins"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Paano sa Nangunguna Itaas Gamit ang OVO Digital Wallet",
    "summary": "Pay para sa KuroCoin bundles gamit ang iyong OVO-nakarehistro telepono numero sa pamamagitan ng OVO push abiso approval.",
    "steps": [
      {
        "title": "Piliin OVO at Ilagay Nakarehistro Telepono Numero",
        "description": "Piliin OVO naka-sa ang pagbabayad screen at ilagay ang mobile numero linked sa iyong OVO akawnt.",
        "keywords": [
          "OVO",
          "Push Abiso"
        ]
      },
      {
        "title": "Approve Pagbabayad sa ang OVO Aplikasyon Sa loob ng 60 Mga segundo",
        "description": "Buksan ang incoming OVO push alerto naka-sa iyong telepono at pindutin Pay bago ang 60-segundo timer expires.",
        "keywords": [
          "Kumpirmahin OVO",
          "60 Mga segundo"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Paano Mag-Nangunguna Itaas Gamit ang ShopeePay at LinkAja",
    "summary": "Suporta iyong paborito anime mga tagalikha seamlessly gamit ang iyong ShopeePay o LinkAja balanse direkta mula sa ang wallet.",
    "steps": [
      {
        "title": "Piliin ShopeePay o LinkAja Logo",
        "description": "Sa ang KuroCoin Nangunguna Itaas form, pindutin ShopeePay o LinkAja at pindutin Pay Ngayon.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Kumpleto Pagbabayad sa ang Linked Wallet Aplikasyon",
        "description": "Ilagay iyong e-wallet seguridad PIN at bumalik sa KuroTube sa makita iyong na-i-update balanse.",
        "keywords": [
          "Seguridad PIN",
          "Balance I-update"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Nagpapadala ng Animated Mga regalo at Suporta Mga sticker Habang Mabuhay Mga stream",
    "summary": "Ipakita direct appreciation sa streamers at anime mga tagalikha habang mabuhay broadcasts kasama ang animated KuroCoin mga regalo.",
    "steps": [
      {
        "title": "Pindutin ang Regalo Kahon Aykon sa Mabuhay Chat",
        "description": "Habang panonood isang Mabuhay Stream o Premiere, pindutin ang regalo aykon sa tabi ang mabuhay chat input.",
        "keywords": [
          "Animated Regalo",
          "Live Chat"
        ]
      },
      {
        "title": "Piliin isang Regalo at Kumpirmahin Ipadala",
        "description": "Piliin isang regalo tier sa KuroCoin at pindutin Ipadala. Isang espesyal animasyon plays naka-sa screen para sa lahat panonood.",
        "keywords": [
          "Send Regalo",
          "Creator Suporta"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Nagpapadala Highlighted Super Danmaku Mga Mensahe sa Mga Bidyo & Mabuhay",
    "summary": "Super Danmaku pins iyong tanong o shout-out sa ang nangunguna ng chat kasama ang isang vibrant highlighted background.",
    "steps": [
      {
        "title": "Piliin Highlight Mensahe sa Suporta Menu",
        "description": "Pindutin ang KuroCoin aykon sa ang Mabuhay Chat bar at piliin Super Danmaku / Highlight Mensahe.",
        "keywords": [
          "Super Danmaku",
          "Highlight Mensahe"
        ]
      },
      {
        "title": "Isulat Mensahe, Piliin Kulay Tier, at Ipadala",
        "description": "Higher KuroCoin tiers panatilihin iyong highlighted mensahe pinned at ang nangunguna ng chat para sa longer.",
        "keywords": [
          "Kulay Tier",
          "Pin Mensahe"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Nag-subscribe sa VIP Kanal Memberships",
    "summary": "Unlock mga miyembro-lamang mga bidyo, loyalty mga badge sa tabi iyong pangalan, at exclusive tagalikha sticker packs sa pamamagitan ng buwanan memberships.",
    "steps": [
      {
        "title": "Pindutin ang Sumali Pindutan naka-sa isang Kanal Pahina",
        "description": "Visit iyong paborito tagalikha's kanal at pindutin Sumali susunod sa ang Mag-subscribe pindutan.",
        "keywords": [
          "VIP Membership",
          "Join Pindutan"
        ]
      },
      {
        "title": "Piliin VIP Tier at Kumpirmahin kasama ang KuroCoin",
        "description": "Review bawat Tier's perks at kumpirmahin buwanan billing gamit ang iyong KuroCoin balanse.",
        "keywords": [
          "VIP Tier",
          "Mga miyembro-Lamang Mga Bidyo"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements para sa KuroTube Mga Tagalikha",
    "summary": "Matuto ang subscriber thresholds, panoorin-oras targets, at patakaran requirements kailangan sa paganahin KuroCoin monetization.",
    "steps": [
      {
        "title": "Meet ang 1,000 Subscriber at Relo-Oras Threshold",
        "description": "Reach hindi bababa sa 1,000 mga subscriber sa kahabaan ng kasama ang 4,000 regular panoorin mga oras o 3 million KuroMaiikling Bidyo mga tingnan sa 90 mga araw.",
        "keywords": [
          "Monetization Requirements",
          "4,000 Panoorin Mga oras"
        ]
      },
      {
        "title": "Ilapat para sa Review sa Istudio Earn Tab",
        "description": "Paganahin 2FA, maintain zero aktibo patakaran strikes, at pindutin Ilapat Ngayon sa ang Istudio Monetization tab.",
        "keywords": [
          "Monetization Review",
          "Creator Studio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Balanse vs. Balanse Sa ilalim Review Explained",
    "summary": "Understand bakit newly natanggap mga regalo o royalties temporarily ipakita bilang Sa ilalim Review bago gumalaw sa Withdrawable Balanse.",
    "steps": [
      {
        "title": "Pag-check-in Balanse Breakdown sa Aking KuroCoin",
        "description": "Pag-check-in ang two main balanse mga kard: Withdrawable KuroCoin at KuroCoin Sa ilalim Review.",
        "keywords": [
          "Sa ilalim Review",
          "Seguridad Clearing"
        ]
      },
      {
        "title": "Wait para sa ang 72-Oras Seguridad Clearing Bintana",
        "description": "Bago tagalikha earnings undergo anti-fraud beripikasyon para sa 1–3 negosyo mga araw bago clearing sa Withdrawable Balanse.",
        "keywords": [
          "Royalty Beripikasyon",
          "Handa sa Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Balanse sa isang Lokal Bangko Akawnt",
    "summary": "Pera out iyong KuroCoin tagalikha earnings direkta sa iyong bangko akawnt sa loob ng 1 negosyo araw.",
    "prerequisites": "Withdrawable Balanse meets ang pinakamababa payout threshold at KYC identity beripikasyon ay kumpleto.",
    "steps": [
      {
        "title": "Pindutin Withdraw sa Aking KuroCoin",
        "description": "Buksan Aking KuroCoin at pindutin ang Withdraw pindutan.",
        "keywords": [
          "Withdrawal",
          "Cash Out"
        ]
      },
      {
        "title": "Ilagay Coin Halaga at Destination Bangko Akawnt",
        "description": "Piliin iyong bangko (BCA, Mandiri, BRI, BNI, etc.), ilagay isang akawnt nakarehistro sa ilalim iyong sarili pangalan, at kumpirmahin.",
        "keywords": [
          "Bank Account",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Balanse sa isang Na-i-verify E-Wallet",
    "summary": "Sa addition sa bangko transfers, mga tagalikha maaari pera out earnings direkta sa GoPay, DANA, o OVO.",
    "steps": [
      {
        "title": "Piliin E-Wallet sa ang Withdrawal Form",
        "description": "Naka-sa ang Aking KuroCoin withdrawal screen, lumipat ang payout method sa E-Wallet.",
        "keywords": [
          "E-Wallet Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "I-verify Akawnt Holder Telepono Numero",
        "description": "Ensure iyong e-wallet akawnt ay fully na-i-verify/upgraded so payout mga limit ay hindi tinanggihan.",
        "keywords": [
          "Na-i-verify Wallet",
          "Telepono Numero"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Tagalikha Identity Beripikasyon (KYC) Bago Una Payout",
    "summary": "Identity beripikasyon protects tagalikha earnings laban sa unauthorized withdrawals at complies kasama ang financial regulations.",
    "steps": [
      {
        "title": "Buksan ang KYC Form sa Wallet Mga Setting",
        "description": "Pumunta sa Aking KuroCoin > Tagalikha Identity Beripikasyon.",
        "keywords": [
          "Creator KYC",
          "Funds Seguridad"
        ]
      },
      {
        "title": "Mag-upload isang I-malinaw Government-Issued ID",
        "description": "Capture iyong ID kard o pasaporte sa maliwanag lighting sa kahabaan ng kasama ang isang mabilis selfie suriin. Mga review kumpleto sa loob ng 24 mga oras.",
        "keywords": [
          "ID Beripikasyon",
          "Selfie Check"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Viewing Buwanan Transaction Kasaysayan at Opisyal Invoices",
    "summary": "Track lahat incoming at outgoing KuroCoin aktibidad ng buwan at buksan digital invoices kumpleto kasama ang order mga numero.",
    "steps": [
      {
        "title": "Piliin isang Buwan Sa ilalim Buwanan KuroCoin Buod",
        "description": "Naka-sa ang Aking KuroCoin pahina, pindutin ang buwan selector o Tingnan ang Lahat ng Buwan sa inspect iyong kumpleto ledger.",
        "keywords": [
          "Buwanan Kasaysayan",
          "Income Filter"
        ]
      },
      {
        "title": "Pindutin Anumang Transaction Row sa Tingnan Invoice",
        "description": "Pindutin anumang transaction row sa buksan ang Opisyal Transaction Invoice modal kasama ang puno order ID at katayuan.",
        "keywords": [
          "Opisyal Invoice",
          "Order Numero"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Nakabinbin KuroCoin Mga pagbili o Missing Balanse",
    "summary": "If iyong bangko o e-wallet ay debited ngunit iyong KuroCoin balanse hasn't na-i-update pa, sundan mga ito i-sync checks.",
    "steps": [
      {
        "title": "Wait 5 Mga minuto at Refresh ang Wallet Pahina",
        "description": "Reopen Aking KuroCoin at suriin whether ang order numero appears sa iyong transaction kasaysayan.",
        "keywords": [
          "Missing Balance",
          "Nakabinbin Order"
        ]
      },
      {
        "title": "Makipag-ugnayan Suporta kasama ang Iyong Pagbabayad Receipt",
        "description": "If mga coin haven't arrived pagkatapos 15 mga minuto, submit ang order numero at pagbabayad screenshot sa pamamagitan ng Sentro ng Tulong.",
        "keywords": [
          "Payment Receipt",
          "Billing Suporta"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Refund Patakaran at Unauthorized Transaction Disputes",
    "summary": "Matuto alin coin mga pagbili qualify para sa refunds at paano sa i-iulat unauthorized akawnt charges.",
    "steps": [
      {
        "title": "Kumpirmahin Mga Coins Manatili Unused",
        "description": "Refund requests mayo maging filed sa loob ng 48 mga oras ng pagbili provided ang coin balanse nananatili untouched.",
        "keywords": [
          "KuroCoin Refund",
          "48 Mga oras"
        ]
      },
      {
        "title": "Submit isang Refund Tiket sa Sentro ng Tulong",
        "description": "Include ang Transaction ID at reason so aming billing koponan maaari review refund eligibility.",
        "keywords": [
          "Transaction ID",
          "Billing Koponan"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Pinakamababa Payouts, Clearing Fees, at Withdrawal Taxes",
    "summary": "Review pinakamababa withdrawal amounts at transparent clearing o bangko fee breakdowns bago initiating isang payout.",
    "steps": [
      {
        "title": "Inspect ang Buod Bago Confirming Withdrawal",
        "description": "Ang Withdraw form clearly breaks ibaba gross halaga, clearing fee, at net payout bago confirmation.",
        "keywords": [
          "Pinakamababa Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": "Meet ang 50 KuroCoin Pinakamababa Threshold",
        "description": "Ensure iyong Withdrawable Balanse ay hindi bababa sa 50 KuroCoin (Rp 50,000 / $5.00) sa paganahin payout confirmation.",
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Enabling isang Dedicated Transaction Seguridad PIN para sa Aking KuroCoin",
    "summary": "Magdagdag isang 6-digit PIN requirement bago nagpapadala mataas-halaga mga regalo, buying mga coin, o withdrawing tagalikha payouts.",
    "steps": [
      {
        "title": "Buksan Wallet Seguridad Mga Setting",
        "description": "Pindutin ang gear aykon sa Aking KuroCoin at piliin Itakda Wallet PIN.",
        "keywords": [
          "Wallet PIN",
          "Transaction Seguridad"
        ]
      },
      {
        "title": "Itakda isang Natatangi 6-Digit PIN",
        "description": "Piliin isang non-obvious 6-digit combination at avoid birthdates sa panatilihin iyong balanse pinoprotektahan.",
        "keywords": [
          "6-Digit PIN",
          "Balance Protection"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Ibahagi at Tagahanga Suporta Splits",
    "summary": "KuroTube offers mga tagalikha isang competitive revenue ibahagi sa buong bidyo ads, VIP memberships, at KuroCoin mga regalo.",
    "steps": [
      {
        "title": "Review Revenue Split Percentages sa Istudio",
        "description": "Buksan Istudio ng Tagalikha > Earn sa inspect eksakto net revenue split ratios para sa bawat monetization stream.",
        "keywords": [
          "Revenue Ibahagi",
          "Ad Royalties"
        ]
      },
      {
        "title": "Monitor Araw Revenue Estimates",
        "description": "Estimated royalties i-update bawat 24 mga oras at finalize cleanly at ang tapusin ng bawat kalendaryo buwan.",
        "keywords": [
          "Buwanan Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying at Nagpapadala Exclusive Anime Sticker Packs mula sa ang Komunidad Tindahan",
    "summary": "Spend KuroCoin sa unlock limited-edition anime sticker bundles usable sa buong komento threads at mabuhay chats naka-sa KuroTube.",
    "steps": [
      {
        "title": "Buksan Sticker Catalog mula sa ang Sticker Picker",
        "description": "Pindutin ang sticker aykon sa mga komento at pindutin ang cart (+) pindutan sa mag-browse premium packs.",
        "keywords": [
          "Exclusive Stickers",
          "Komunidad Tindahan"
        ]
      },
      {
        "title": "Redeem kasama ang KuroCoin at I-pag-i-download Pack",
        "description": "Piliin iyong paborito sticker pack, kumpirmahin ang KuroCoin pagbili, at simulan gamit ang sila permanently.",
        "keywords": [
          "Sticker Bundle",
          "Redeem Coins"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Aktibo VIP Memberships at Canceling Awtomatiko-Renewal",
    "summary": "Review lahat aktibo kanal memberships at i-on naka-off susunod-buwan awtomatiko-renewal anytime nang wala ang penalty.",
    "steps": [
      {
        "title": "Buksan VIP Memberships sa Iyong Wallet",
        "description": "Pumunta sa Aking KuroCoin > Aktibo Memberships o buksan ang Memberships tab naka-sa iyong Propayl.",
        "keywords": [
          "Pamahalaan Memberships",
          "Auto-Renewal"
        ]
      },
      {
        "title": "Piliin Kanselahin Renewal",
        "description": "Pindutin ang kanal at piliin Huwag Paganahin Awtomatiko-Renewal. Iyong VIP perks manatili aktibo sa pamamagitan ng ang tapusin ng ang kasalukuyan billing cycle.",
        "keywords": [
          "Kanselahin VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Lumilipat Wallet Ipakita Currency Sa pagitan ng IDR at USD",
    "summary": "Estimated KuroCoin fiat equivalents awtomatikong adapt sa iyong aplikasyon wika at currency preference.",
    "steps": [
      {
        "title": "Pag-check-in Rate Impormasyon sa Aking KuroCoin",
        "description": "Pindutin ang impormasyon (i) aykon sa ang Aking KuroCoin header sa tingnan fixed equivalents ng Rp 1,000 at $0.10 per coin.",
        "keywords": [
          "IDR USD Conversion",
          "Fixed Rate"
        ]
      },
      {
        "title": "Baguhin Wika o Currency Preference sa Mga Setting",
        "description": "Lumipat sa pagitan ng English at Indonesian sa Mga Setting > Ipakita & Wika sa i-update ang primary ipakita currency.",
        "keywords": [
          "Currency Format",
          "Region Mga Setting"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Kaganapan Mga Gantimpala at KuroCoin Bonus Vouchers",
    "summary": "Redeem opisyal promo codes mula sa KuroCon komunidad mga kaganapan o tagalikha giveaways sa claim bonus KuroCoin.",
    "steps": [
      {
        "title": "Buksan Redeem Code sa Aking KuroCoin",
        "description": "Mag-scroll ibaba Aking KuroCoin at pindutin Redeem Voucher Code.",
        "keywords": [
          "Voucher Code",
          "Kaganapan Bonus"
        ]
      },
      {
        "title": "Ilagay Opisyal Promo Code at Claim",
        "description": "Ilagay ang uppercase promo code accurately bago ang seasonal kaganapan bintana closes.",
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Libre KuroCoin Generator Scams at Phishing Mga kawing",
    "summary": "Protektahan iyong akawnt ng hindi kailanman entering passwords o OTP codes naka-sa third-salu-salo mga site promising libre KuroCoin.",
    "steps": [
      {
        "title": "Beware ng Generator Mga site at Suspicious DMs",
        "description": "KuroKoponan hindi kailanman distributes KuroCoin sa pamamagitan ng panlabas websites nagtatanong para sa iyong mag-sign sa credentials o beripikasyon deposits.",
        "keywords": [
          "Anti-Phishing",
          "Coin Scam"
        ]
      },
      {
        "title": "I-iulat Scam Mga akawnt sa Seguridad",
        "description": "Agad i-iulat spam mga komento promoting coin generators at baguhin iyong password if ikaw binuksan anumang suspicious kawing.",
        "keywords": [
          "Phishing I-report",
          "Wallet Seguridad"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "Paano sa Gumawa isang Bago Anime Listahan ng Pagtugtog at Magdagdag Mga Bidyo",
    "summary": "Organize pagbubukas mga tema, paborito mga kabanata, o animasyon tutorials sa neat themed mga listahan ng pagtugtog.",
    "steps": [
      {
        "title": "Pindutin I-save naka-sa ang Manlalaro o Bidyo Kard",
        "description": "Piliin ang I-save / Magdagdag sa Listahan ng Pagtugtog aykon sa ibaba ang manlalaro o sa loob isang bidyo kard three-dot menu.",
        "keywords": [
          "Gumawa Listahan ng pagtugtog",
          "I-save Bidyo"
        ]
      },
      {
        "title": "Pindutin + Bago Listahan ng Pagtugtog at Ilagay isang Pamagat",
        "description": "Ilagay isang listahan ng pagtugtog pangalan, piliin isang privacy antas (Pampubliko, Hindi Nakalista, o Pribado), at pindutin Gumawa.",
        "keywords": [
          "Bago Listahan ng pagtugtog",
          "Listahan ng pagtugtog Privacy"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Listahan ng Pagtugtog Mga Bidyo at Setting isang Pasadya Cover Thumbnail",
    "summary": "Order mga kabanata sequentially o itakda iyong pinakamahusay bidyo frame bilang ang listahan ng pagtugtog cover thumbnail.",
    "steps": [
      {
        "title": "Buksan Listahan ng Pagtugtog Mga Detalye sa Aklatan",
        "description": "Pumunta sa Mga Listahan ng Pagtugtog mula sa ang sidebar at buksan ang listahan ng pagtugtog ikaw wish sa i-edit.",
        "keywords": [
          "Bidyo Order",
          "Listahan ng pagtugtog Mga Detalye"
        ]
      },
      {
        "title": "I-drag Handles Sa tabi Mga Bidyo sa Reorder",
        "description": "Pindutin at i-drag ang two-linya handle sa tabi anumang item sa reorder, o piliin Itakda bilang Listahan ng Pagtugtog Thumbnail mula sa ang three-dot menu.",
        "keywords": [
          "Drag at Drop",
          "Listahan ng pagtugtog Thumbnail"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Nag-aanyaya Mga Kaibigan sa Co-Pamahalaan isang Collaborative Listahan ng Pagtugtog",
    "summary": "Collaborative mga listahan ng pagtugtog payagan multiple mga tagagamit sa magdagdag musika mga bidyo o anime mga rekomendasyon sa ang pareho ibinahagi listahan.",
    "steps": [
      {
        "title": "Buksan I-edit Listahan ng Pagtugtog Mga Setting at Paganahin Collaboration",
        "description": "Pindutin ang pencil aykon naka-sa iyong listahan ng pagtugtog at buksan Collaborators.",
        "keywords": [
          "Collaborative Listahan ng pagtugtog",
          "Invite Friends"
        ]
      },
      {
        "title": "Ibahagi ang Collaborator Anyayahan Kawing",
        "description": "toggle Collaborators Maaari Magdagdag Mga Bidyo naka-sa at kopyahin ang anyayahan kawing sa ipadala sa mga kaibigan.",
        "keywords": [
          "Invite Link",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Gamit ang Panoorin Mamaya sa I-save Mga Bidyo para sa Iyong Queue",
    "summary": "Mabilis i-bookmark kawili-wili mga bidyo naka-sa Tahanan sa Panoorin Mamaya so ikaw gawin hindi lose track ng sila kapag abala.",
    "steps": [
      {
        "title": "Pindutin ang Orasan Aykon o Three-Dot Menu",
        "description": "Buksan ang three-dot menu naka-sa anumang bidyo kard at piliin I-save sa Panoorin Mamaya.",
        "keywords": [
          "Panoorin Mamaya",
          "I-save Queue"
        ]
      },
      {
        "title": "I-malinaw Pinanood Mga Bidyo",
        "description": "Buksan Panoorin Mamaya at piliin Alisin Pinanood Mga Bidyo sa panatilihin iyong queue tidy.",
        "keywords": [
          "Alisin Watched",
          "Panoorin Queue"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Pagpapatugtog Awtomatikong Mula sa Kung saan Ikaw Kaliwa Naka-off",
    "summary": "KuroTube remembers iyong huli pagpapatugtog timestamp so mga bidyo ipagpatuloy tama kung saan ikaw kaliwa naka-off kapag reopened.",
    "steps": [
      {
        "title": "Pag-check-in ang Pag-unlad Bar naka-sa Bidyo Thumbnails",
        "description": "Partially pinanood mga bidyo ipakita isang cyan pag-unlad bar sa kahabaan ng ang ibaba gilid ng ang thumbnail.",
        "keywords": [
          "Ipagpatuloy Pagpapatugtog",
          "Huli Position"
        ]
      },
      {
        "title": "Pindutin ang Bidyo sa Ipagpatuloy Awtomatikong",
        "description": "Reopen ang bidyo mula sa Tahanan o Kasaysayan sa piliin itaas agad mula sa ang nai-i-save timestamp.",
        "keywords": [
          "Pag-unlad Bar",
          "Ipagpatuloy"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Iyong Mga Nagustuhang Bidyo Listahan at Pag-salain ng Kategorya",
    "summary": "Revisit bawat anime MV, OST, o review ikaw nagustuhan sa one organized aklatan pahina.",
    "steps": [
      {
        "title": "Buksan Mga Nagustuhang Bidyo sa Aklatan",
        "description": "Pindutin Mga Nagustuhang Bidyo sa ang Sidebar o Navigation Drawer.",
        "keywords": [
          "Nagustuhan Mga Bidyo",
          "Library"
        ]
      },
      {
        "title": "I-maglaro Lahat Sequentially o Shuffle",
        "description": "Pindutin I-maglaro Lahat o Shuffle sa i-maglaro sa pamamagitan ng iyong mga paborito continuously.",
        "keywords": [
          "Maglaro Lahat",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Nag-i-download isang Entire Listahan ng Pagtugtog Offline para sa Mahaba Mga biyahe",
    "summary": "I-save oras bago flights o tren rides ng nag-i-download isang entire listahan ng pagtugtog ng mga kabanata sa isang single pindutin.",
    "steps": [
      {
        "title": "Buksan ang Listahan ng Pagtugtog sa I-pag-i-download",
        "description": "Buksan anumang listahan ng pagtugtog detalye pahina containing offline-eligible mga bidyo.",
        "keywords": [
          "I-download Listahan ng pagtugtog",
          "Travel"
        ]
      },
      {
        "title": "Pindutin I-pag-i-download sa ang Listahan ng Pagtugtog Header",
        "description": "Pindutin ang pababa arrow aykon at ang nangunguna ng ang listahan ng pagtugtog at piliin iyong nais resolution.",
        "keywords": [
          "Offline Resolution",
          "Batch I-download"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Offline Mga i-download sa Wi-Fi Lang",
    "summary": "Pigilan malaki kabanata mga i-download mula sa draining cellular datos ng limiting mga i-download sa Wi-Fi networks.",
    "steps": [
      {
        "title": "Buksan Aplikasyon I-pag-i-download Mga Setting",
        "description": "Pumunta sa Propayl > Mga i-download at pindutin ang Gear aykon sa ang nangunguna tama.",
        "keywords": [
          "Wi-Fi Lang",
          "I-download Mga Setting"
        ]
      },
      {
        "title": "Paganahin I-pag-i-download sa ibabaw Wi-Fi Lang",
        "description": "Lumipat naka-sa I-pag-i-download sa ibabaw Wi-Fi Lang so queues i-pause awtomatikong naka-sa cellular datos.",
        "keywords": [
          "Auto I-pause",
          "I-save Datos"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Gamit ang Smart Mga i-download Tailored sa Iyong Interests",
    "summary": "Smart Mga i-download awtomatikong saves papalapit mga kabanata o curated picks habang charging naka-sa Wi-Fi.",
    "steps": [
      {
        "title": "Paganahin Smart Mga i-download sa Mga i-download",
        "description": "Buksan ang Mga i-download > Mga Setting at i-sa ang Smart Mga i-download.",
        "keywords": [
          "Smart Mga download",
          "Automatic"
        ]
      },
      {
        "title": "Itakda isang Pinakamataas Imbakan Cap",
        "description": "Itakda isang imbakan cap (tulad ng 2 GB o 5 GB) so iyong aparato imbakan hindi kailanman fills itaas unexpectedly.",
        "keywords": [
          "Imbakan Cap",
          "Aparato Imbakan"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Offline Bidyo Mga lisensya Pagkatapos 30 Mga araw",
    "summary": "Offline nai-i-save mga bidyo require isang brief internet suriin bawat 30 mga araw sa i-verify lisensya validity.",
    "steps": [
      {
        "title": "Connect sa isang Aktibo Internet Koneksyon",
        "description": "Connect iyong telepono sa Wi-Fi o mobile datos para sa isang kaunting mga segundo at launch KuroTube.",
        "keywords": [
          "Offline Lisensya",
          "30 Mga araw"
        ]
      },
      {
        "title": "Buksan Mga i-download para sa Awtomatiko Renewal",
        "description": "Iyong mga i-download listahan awtomatikong refreshes offline pagpapatugtog mga sertipiko para sa isa pa 30 mga araw.",
        "keywords": [
          "Renew Certificate",
          "Mga download"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Nagbubura Tiyak Na-pag-i-download Mga Bidyo o Freeing Offline Imbakan",
    "summary": "Libre itaas Android imbakan kalawakan ng removing na-pag-i-download mga bidyo ikaw ay maaaring na natapos panonood.",
    "steps": [
      {
        "title": "Buksan ang Mga i-download Pahina",
        "description": "Pumunta sa Propayl > Mga i-download sa tingnan ang payl laki ng bawat nai-i-save bidyo.",
        "keywords": [
          "Tanggalin I-download",
          "Libre Imbakan"
        ]
      },
      {
        "title": "Pindutin Three Dots at Piliin Alisin mula sa Mga i-download",
        "description": "Ikaw maaari din pindutin Tanggalin Lahat Mga i-download sa I-pag-i-download Mga Setting sa i-malinaw lahat nai-i-save mga payl nang sabay.",
        "keywords": [
          "Payl Size",
          "Tanggalin Lahat"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Pamantayan vs. HD Kalidad para sa Offline Mga i-download",
    "summary": "Balanse i-pag-i-download payl laki laban sa available aparato imbakan bago nagse-i-save mga bidyo offline.",
    "steps": [
      {
        "title": "Buksan I-pag-i-download Kalidad Mga Setting",
        "description": "Pumunta sa Mga i-download > Mga Setting > I-pag-i-download Kalidad.",
        "keywords": [
          "I-download Kalidad",
          "480p vs 720p"
        ]
      },
      {
        "title": "Piliin Magtanong Bawat Oras o Itakda isang Default Kalidad",
        "description": "Piliin 480p para sa compact mga payl (~120 MB per kabanata) o 720p/1080p para sa crisp HD pagpapatugtog.",
        "keywords": [
          "Compact Size",
          "Magtanong Bawat Oras"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Naka-mag-subscribe Mga kanal at Paglabas Bell Mga Abiso",
    "summary": "Pamahalaan ang anime mga kanal ikaw sundan at piliin alin ones ipadala instant bell alerts naka-sa bago mga mag-upload.",
    "steps": [
      {
        "title": "Buksan Mga Subscription at Pindutin Lahat",
        "description": "Buksan Mga Subscription at pindutin Lahat o Pamahalaan at ang nangunguna tama ng iyong kanal row.",
        "keywords": [
          "Mga Subscription",
          "Bell Abiso"
        ]
      },
      {
        "title": "Piliin Lahat, Personalized, o Wala naka-sa ang Bell Aykon",
        "description": "Pindutin ang bell aykon sa tabi bawat kanal sa customize instant mag-upload mga abiso.",
        "keywords": [
          "Lahat Mga Abiso",
          "Pamahalaan Mga channel"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Pag-salain ang Mga Subscription Feed ng Mahaba Mga Bidyo, Maiikling Bidyo, o Mabuhay",
    "summary": "Gamitin salain chips naka-sa Mga Subscription sa focus naka-sa puno mga kabanata nang wala ang mixing sa maikli mga clip.",
    "steps": [
      {
        "title": "Buksan ang Mga Subscription Pahina",
        "description": "Pindutin Mga Subscription sa main navigation.",
        "keywords": [
          "Mga Subscription Filter",
          "Mahaba Mga Bidyo"
        ]
      },
      {
        "title": "Pindutin isang Salain Chip Sa itaas ang Bidyo Feed",
        "description": "Piliin Ngayon, Magpatuloy Panonood, Unwatched, Mabuhay, o Mga paskil.",
        "keywords": [
          "Unwatched",
          "Filter Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing isang Single Bidyo mula sa Panoorin Kasaysayan Nang wala ang Clearing Lahat",
    "summary": "Alisin accidentally pinindot mga bidyo so sila gawin hindi influence iyong Tahanan anime mga rekomendasyon.",
    "steps": [
      {
        "title": "Buksan Panoorin Kasaysayan",
        "description": "Buksan Propayl o ang sidebar at piliin Kasaysayan.",
        "keywords": [
          "Alisin Kasaysayan",
          "Single Item"
        ]
      },
      {
        "title": "Pindutin Three Dots at Piliin Alisin mula sa Panoorin Kasaysayan",
        "description": "Ang bidyo ay agad inalis mula sa iyong kasaysayan at excluded mula sa hinaharap mga rekomendasyon.",
        "keywords": [
          "Malinis Mga Rekomendasyon",
          "Three-Dot Menu"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Panoorin Break Mga paalala",
    "summary": "Protektahan iyong mga mata habang huli-gabi anime marathons kasama ang awtomatiko break prompts at napili intervals.",
    "steps": [
      {
        "title": "Buksan Oras Pinanood Mga Setting sa Propayl",
        "description": "Pumunta sa Mga Setting > Ipakita & Aplikasyon > Remind Me sa Kumuha isang Break.",
        "keywords": [
          "Panoorin Break",
          "Mata Kalusugan"
        ]
      },
      {
        "title": "Itakda ang Break Paalala Dalas",
        "description": "Piliin bawat 30, 60, o 90 mga minuto. Pagpapatugtog gently pauses sa ipakita isang break paalala.",
        "keywords": [
          "Break Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Nag-i-iskedyul isang Bedtime Paalala",
    "summary": "Itakda bedtime simulan at tapusin mga oras so KuroTube reminds ikaw sa wrap itaas huli-gabi viewing.",
    "steps": [
      {
        "title": "Buksan Bedtime Paalala Mga Setting",
        "description": "Pumunta sa Mga Setting > Ipakita & Aplikasyon > Remind Me Kapag Ito Ay Bedtime.",
        "keywords": [
          "Bedtime Paalala",
          "Sleep Schedule"
        ]
      },
      {
        "title": "Itakda Simulan Oras at Wait Hanggang Bidyo Finishes",
        "description": "Ilagay iyong sleep mga oras at paganahin Wait hanggang bidyo finishes bago displaying ang paalala.",
        "keywords": [
          "Wait Hanggang Tapusin",
          "Bedtime Mga oras"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Adding isang Single Bidyo sa Multiple Mga Listahan ng Pagtugtog nang sabay",
    "summary": "Assign one bidyo sa Paborito Musika at Animasyon References simultaneously mula sa isang single dialog.",
    "steps": [
      {
        "title": "Buksan I-save sa Listahan ng Pagtugtog Dialog",
        "description": "Pindutin I-save sa ibaba ang manlalaro o sa isang bidyo kard menu.",
        "keywords": [
          "Multi-Listahan ng pagtugtog",
          "Checkboxes"
        ]
      },
      {
        "title": "Pag-check-in Lahat Target Mga Listahan ng Pagtugtog",
        "description": "Piliin ang checkboxes sa tabi bawat listahan ng pagtugtog ikaw gusto, pagkatapos isara ang modal.",
        "keywords": [
          "Piliin Mga Listahan ng pagtugtog",
          "Mabilis I-save"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Naghahanap para sa isang Tiyak Bidyo Sa loob isang Mahaba Panoorin Kasaysayan",
    "summary": "Hanapin mga bidyo ikaw pinanood mga linggo nakalipas nang wala ang manu-mano scrolling sa pamamagitan ng hundreds ng entries.",
    "steps": [
      {
        "title": "Buksan Kasaysayan at Pindutin ang Maghanap Kasaysayan Bar",
        "description": "Pumunta sa Kasaysayan at pindutin Maghanap panoorin kasaysayan at ang nangunguna.",
        "keywords": [
          "Maghanap Kasaysayan",
          "Petsa Filter"
        ]
      },
      {
        "title": "I-type Anime Pamagat o Tagalikha Mga keyword",
        "description": "Ang listahan mga filter dynamically sa ipakita tumutugma nakaraan mga bidyo.",
        "keywords": [
          "Kasaysayan Mga keyword",
          "Hanapin Bidyo"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Pagbabahagi Pampubliko Mga Listahan ng Pagtugtog sa Mga komunidad at Social Media",
    "summary": "Ibahagi iyong curated listahan ng pinakamahusay anime pagbubukas mga tema kasama ang mga kaibigan sa pamamagitan ng isang single malinis listahan ng pagtugtog kawing.",
    "steps": [
      {
        "title": "Itakda Listahan ng Pagtugtog Privacy sa Pampubliko o Hindi Nakalista",
        "description": "Buksan iyong listahan ng pagtugtog at i-verify ito ay hindi itakda sa Pribado so mga iba maaari tingnan ito.",
        "keywords": [
          "Ibahagi Listahan ng pagtugtog",
          "Pampubliko"
        ]
      },
      {
        "title": "Pindutin Ibahagi sa ang Listahan ng Pagtugtog Header",
        "description": "Pindutin ang Ibahagi aykon at kopyahin ang kawing o ipadala direkta sa messaging apps.",
        "keywords": [
          "Kopyahin Link",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Nagse-i-save Isa pa Tagalikha’s Listahan ng Pagtugtog sa Iyong Aklatan",
    "summary": "Sundan curated mga listahan ng pagtugtog mula sa iba mga kanal so bago mga kabanata lumitaw awtomatikong sa iyong Aklatan.",
    "steps": [
      {
        "title": "Buksan ang Listahan ng Pagtugtog naka-sa ang Tagalikha’s Kanal",
        "description": "Piliin ang Mga Listahan ng Pagtugtog tab naka-sa anumang kanal pahina at buksan ang listahan ng pagtugtog ikaw gusto.",
        "keywords": [
          "I-save External Listahan ng pagtugtog",
          "Library"
        ]
      },
      {
        "title": "Pindutin Magdagdag (+) I-save sa Aklatan",
        "description": "Pindutin I-save Listahan ng Pagtugtog so ito nananatili accessible sa iyong Aklatan menu.",
        "keywords": [
          "Library",
          "Auto I-update"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Pag-aayos ng Offline Mga i-download na Naka-stuck sa 0% o Naka-i-pause",
    "summary": "If i-pag-i-download queues stall sa kabila ng isang aktibo koneksyon, refresh ang queue at suriin aparato imbakan at Wi-Fi mga setting.",
    "steps": [
      {
        "title": "Pag-check-in Wi-Fi Lang Mga Setting at Libre Imbakan",
        "description": "Gumawa sigurado Wi-Fi Lang ay hindi nagba-block cellular mga i-download at i-verify hindi bababa sa 500 MB libre kalawakan.",
        "keywords": [
          "Stalled Queue",
          "I-download 0%"
        ]
      },
      {
        "title": "I-pause at Ipagpatuloy ang I-pag-i-download Queue",
        "description": "Pindutin ang stalled item sa Mga i-download, piliin I-pause pagkatapos Ipagpatuloy, o alisin at re-pag-i-download.",
        "keywords": [
          "I-pause at I-ipagpatuloy",
          "Re-i-download"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Gamit ang ang Oras Pinanood Kard sa Track Viewing Aktibidad",
    "summary": "Tingnan araw at lingguhan kabuuang panoorin tagal metrics direkta mula sa iyong Propayl menu.",
    "steps": [
      {
        "title": "Buksan Oras Pinanood sa ang Propayl Tab",
        "description": "Buksan ang Propayl tab at piliin Oras Pinanood.",
        "keywords": [
          "Oras Watched",
          "Araw Stats"
        ]
      },
      {
        "title": "Review ang Huli 7 Mga araw Tsart",
        "description": "Pag-check-in iyong araw average panoorin mga minuto at adjust break mga paalala mula sa ang pareho screen.",
        "keywords": [
          "Lingguhan Tsart",
          "Oras Kontrol"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Accessing Lokal Mga i-download Mabilis Habang Completely Offline",
    "summary": "Gamitin mabilis shortcuts sa reach iyong Mga i-download pahina kahit kapag iyong aparato ay maaaring zero network connectivity.",
    "steps": [
      {
        "title": "Buksan KuroTube Habang Offline",
        "description": "Kapag disconnected, ang aplikasyon mga palabas isang Offline banner kasama ang isang direct shortcut pindutan sa Mga i-download.",
        "keywords": [
          "Airplane Mode",
          "Offline Shortcut"
        ]
      },
      {
        "title": "Pindutin Buksan Mga i-download",
        "description": "Piliin anumang nai-i-save bidyo sa i-maglaro agad kasama ang HD kalidad at lokal mga subtitle.",
        "keywords": [
          "Maglaro Offline",
          "Lokal Mga subtitle"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "Paano sa Paganahin Two-Hakbang Beripikasyon (2FA) kasama ang OTP",
    "summary": "Two-hakbang beripikasyon protects iyong KuroTube akawnt mula sa unauthorized pag-access ng requiring isang OTP code whenever signing sa mula sa isang bago aparato.",
    "prerequisites": "Isang authenticator aplikasyon (Google Authenticator / Microsoft Authenticator) o isang aktibo mobile telepono numero.",
    "notes": "Tindahan iyong emergency Backup Codes sa isang ligtas lugar sa case ikaw ever lose pag-access sa iyong aparato.",
    "steps": [
      {
        "title": "Buksan Privacy & Seguridad Menu",
        "description": "Pumunta sa Mga Setting > Akawnt Seguridad > Two-Hakbang Beripikasyon.",
        "keywords": [
          "Mga Setting",
          "Account Seguridad",
          "2-Step Beripikasyon"
        ]
      },
      {
        "title": "Kawing Iyong Authenticator Aplikasyon",
        "description": "Scan ang secret QR code o ilagay ang pag-setup susi sa iyong authenticator aplikasyon.",
        "keywords": [
          "Secret QR Code",
          "Google Authenticator"
        ]
      },
      {
        "title": "I-verify Iyong Una 6-Digit Code",
        "description": "Ilagay ang 6-digit code ipinapakita sa iyong authenticator aplikasyon sa kumpirmahin akawnt protection activation.",
        "keywords": [
          "6-Digit OTP",
          "Kumpirmahin Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Panoorin Kasaysayan, Maghanap Kasaysayan, at Listahan ng Pagtugtog Privacy",
    "summary": "KuroTube gives ikaw kumpleto kontrol sa ibabaw iyong pagba-mag-browse kasaysayan datos sa panatilihin iyong personal anime panoorin aktibidad pribado.",
    "notes": "Clearing iyong panoorin kasaysayan resets personalized bidyo mga rekomendasyon naka-sa iyong Tahanan feed.",
    "steps": [
      {
        "title": "Buksan Kasaysayan Mga Setting",
        "description": "Buksan Panoorin Kasaysayan mula sa iyong propayl, pagkatapos pindutin ang Mga opsyon pindutan sa ang nangunguna-tama sulok.",
        "keywords": [
          "Panoorin Kasaysayan",
          "Mga opsyon"
        ]
      },
      {
        "title": "I-pause o I-malinaw Kasaysayan",
        "description": "Piliin I-pause Panoorin Kasaysayan sa panoorin nang wala ang nag-record entries, o I-malinaw Lahat Kasaysayan sa wipe iyong viewing log.",
        "keywords": [
          "I-pause Kasaysayan",
          "Clear Lahat Kasaysayan"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Android Aparato Mga pahintulot (Kamera, Mikropono, at Imbakan)",
    "summary": "KuroTube adheres sa ang Least Privilege principle, requesting lang mga pahintulot strictly kinakailangan para sa tiyak tagagamit mga feature.",
    "notes": "Ikaw maaari revoke opsyonal mga pahintulot anytime nang wala ang affecting core anime bidyo pagpapatugtog sa KuroTube.",
    "steps": [
      {
        "title": "Buksan Aplikasyon Mga pahintulot Mga Setting",
        "description": "Pumunta sa Mga Setting > Aplikasyon Mga pahintulot sa loob KuroTube, o buksan Android Sistema Mga Setting > Apps > KuroTube > Mga pahintulot.",
        "keywords": [
          "App Permissions",
          "Sistema Mga Setting"
        ]
      },
      {
        "title": "Pamahalaan ang Kamera at Mikropono Pag-access",
        "description": "Kamera at Mikropono mga pahintulot ay lang kailangan kapag nag-record mga mag-upload sa Istudio ng Tagalikha, kumukuha isang propayl larawan, o gamit ang Boses Maghanap.",
        "keywords": [
          "Camera Pahintulot",
          "Microphone Pahintulot",
          "Creator Studio"
        ]
      },
      {
        "title": "Pamahalaan ang Media at Imbakan Pag-access",
        "description": "Imbakan pag-access ay ginamit solely para sa nagse-i-save offline mga i-download at exporting tagagamit-requested captures.",
        "keywords": [
          "Imbakan Pahintulot",
          "Offline Mga download"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring at Ending Aktibo Mag-sign sa Sessions naka-sa Iba Mga Aparato",
    "summary": "Inspect bawat telepono, tablet, o browser kasalukuyan signed sa sa iyong akawnt at revoke unfamiliar mga aparato agad.",
    "steps": [
      {
        "title": "Buksan Aktibo Sessions Listahan sa Mga Setting",
        "description": "Pumunta sa Mga Setting > Akawnt & Seguridad at mag-scroll sa ang Mga Aparato & Aktibo Sessions panel.",
        "keywords": [
          "Aktibo Sessions",
          "Unfamiliar Aparato"
        ]
      },
      {
        "title": "Pindutin Mag-sign out naka-sa Anumang Unrecognized Aparato",
        "description": "Pindutin ang Mag-sign out/Alisin aykon susunod sa anumang suspicious aparato, pagkatapos i-update iyong akawnt password tama malayo.",
        "keywords": [
          "End Session",
          "Change Password"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Paggamit ng 2FA Backup Codes Kung Nawala ang Iyong Telepono",
    "summary": "Mag-sign sa sa iyong akawnt kahit if iyong authenticator aparato ay lost o broken ng entering isang single-gamitin 8-digit backup recovery code.",
    "steps": [
      {
        "title": "Piliin Subukan Isa pa Way naka-sa ang OTP Screen",
        "description": "Kapag prompted para sa isang 6-digit 2FA code, pindutin ang Gamitin Emergency Backup Code kawing.",
        "keywords": [
          "Backup Codes",
          "Lost OTP"
        ]
      },
      {
        "title": "Ilagay One ng Iyong Nai-i-save Backup Codes",
        "description": "Ilagay isang unused backup code, pagkatapos generate isang fresh itakda sa loob Seguridad Mga Setting agad.",
        "keywords": [
          "Emergency Code",
          "Generate Bago Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning Naka-sa Incognito Modalidad Habang Panonood",
    "summary": "Mag-browse at panoorin mga bidyo nang wala ang umaalis traces sa iyong panoorin kasaysayan, maghanap kasaysayan, o rekomendasyon propayl.",
    "steps": [
      {
        "title": "Buksan Akawnt Menu o Propayl Tab",
        "description": "Pindutin iyong propayl avatar at piliin I-on Naka-sa Incognito Modalidad.",
        "keywords": [
          "Incognito Mode",
          "Pribado Pagba-browse"
        ]
      },
      {
        "title": "I-on Naka-off Incognito Modalidad Kapag Tapos na",
        "description": "Ang incognito sumbrero aykon stays nakikita sa ang nangunguna bar habang aktibo. Pindutin ito anytime sa tapusin ang pribado session.",
        "keywords": [
          "Hindi Kasaysayan Trace",
          "Pribado Session"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Setting Privacy para sa Mga Subscription, Mga Nagustuhang Bidyo, at Nai-i-save Mga Listahan ng Pagtugtog",
    "summary": "Itago iyong naka-mag-subscribe mga kanal at paborito mga listahan ng pagtugtog so lang ikaw maaari tingnan sila.",
    "steps": [
      {
        "title": "Buksan Privacy & Datos sa Mga Setting",
        "description": "Pumunta sa Mga Setting > Privacy & Datos at hanapin ang Pampubliko Visibility toggles.",
        "keywords": [
          "Subscription Privacy",
          "Pribado Mga Listahan ng pagtugtog"
        ]
      },
      {
        "title": "Paganahin Panatilihin Aking Mga listahan Pribado Toggles",
        "description": "toggle naka-sa Panatilihin lahat aking mga subscription pribado, Panatilihin nagustuhan mga bidyo pribado, at Panatilihin nai-i-save mga listahan ng pagtugtog pribado.",
        "keywords": [
          "Privacy Toggles",
          "Itago Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Enabling Pinaghigpitan Modalidad para sa Pamilya Viewing",
    "summary": "Salain out mature mga tema, intense violence, at sensitive mga komento kapag pagbabahagi iyong aparato kasama ang mga bata o pamilya.",
    "steps": [
      {
        "title": "Pumunta sa Mga Setting > Privacy & Datos",
        "description": "Buksan Mga Setting at tingnan para sa ang Pinaghigpitan Modalidad opsyon.",
        "keywords": [
          "Pinaghigpitan Mode",
          "Pamilya Ligtas"
        ]
      },
      {
        "title": "I-on Naka-sa Pinaghigpitan Modalidad at Kandado kasama ang PIN",
        "description": "I-on naka-sa ang Pinaghigpitan Modalidad lumipat. Ikaw maaari din kandado ito setting naka-sa ang aparato so ito hindi maaari maging casually hindi pinagana.",
        "keywords": [
          "Nilalaman Filter",
          "PIN Lock"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Mikropono Pahintulot Exclusively para sa Boses Maghanap",
    "summary": "KuroTube activates ang mikropono lang kapag ikaw pindutin ang Boses Maghanap mic pindutan at hindi kailanman records tunog sa ang background.",
    "steps": [
      {
        "title": "Ibigay Mikropono Pahintulot Kapag Prompted",
        "description": "Ang una oras ikaw pindutin ang mic aykon sa ang maghanap bar, piliin \"Habang gamit ang ang aplikasyon\" naka-sa ang Android pahintulot prompt.",
        "keywords": [
          "Microphone Pahintulot",
          "Boses Maghanap"
        ]
      },
      {
        "title": "Review o Revoke Pahintulot Anytime",
        "description": "If previously tinanggihan, pindutin Buksan Aplikasyon Mga Setting sa ang prompt o pumunta sa pamamagitan ng Mga Setting > Privacy.",
        "keywords": [
          "Revoke Pahintulot",
          "Android Pahintulot"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Gamit ang Android Larawan Picker Nang wala ang Broad Imbakan Mga pahintulot",
    "summary": "Kapag picking propayl avatars o screenshot attachments, KuroTube uses Android's built-sa Larawan Picker so ang aplikasyon lang accesses ang larawan ikaw piliin.",
    "steps": [
      {
        "title": "Pindutin Larawan Mag-upload sa Propayl o Sentro ng Tulong",
        "description": "Pindutin iyong propayl avatar habang nag-e-i-edit o ang screenshot mag-upload kahon sa isang suporta tiket.",
        "keywords": [
          "Larawan Picker",
          "Media Privacy"
        ]
      },
      {
        "title": "Piliin isang Larawan mula sa Android Sistema Picker",
        "description": "Lang ang napili larawan ay ibinahagi kasama ang ang aplikasyon nang wala ang granting pag-access sa iyong entire gallery.",
        "keywords": [
          "Least Privilege",
          "Gallery Seguridad"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Mag-sign-Sa Alerts mula sa Unknown Mga lokasyon o Mga Aparato",
    "summary": "Emergency mga hakbang sa kumuha tama malayo if ikaw tanggapin isang seguridad alerto tungkol isang mag-sign-sa mula sa isang aparato ikaw don't recognize.",
    "steps": [
      {
        "title": "Pindutin Hindi Me sa ang Seguridad Alerto Email",
        "description": "Buksan ang KuroKoponan Seguridad alerto email at pindutin Secure Aking Akawnt.",
        "keywords": [
          "Suspicious Login",
          "Secure Account"
        ]
      },
      {
        "title": "I-revoke ang Lahat ng Sessions, Palitan ang Password, at I-verify ang 2FA",
        "description": "Itakda isang bago password, tapusin lahat aktibo aparato sessions sa Mga Setting, at review iyong authenticator pag-setup.",
        "keywords": [
          "Revoke Sessions",
          "I-verify 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Kanal Impersonation o Tagalikha Identity Theft",
    "summary": "I-iulat peke mga akawnt pretending sa gamitin iyong kanal pangalan, avatar, at mga mag-upload sa mislead mga manonood.",
    "steps": [
      {
        "title": "Buksan ang Impersonator Kanal at Pindutin Three Dots",
        "description": "Navigate sa ang impersonator's kanal propayl at piliin I-iulat Tagagamit.",
        "keywords": [
          "Impersonation",
          "Fake Account"
        ]
      },
      {
        "title": "Piliin Impersonation at Include Original Kanal URL",
        "description": "Include iyong opisyal kanal URL so mga moderator maaari i-verify pagmamay-ari at act laban sa ang peke akawnt.",
        "keywords": [
          "I-verify Pagmamay-ari",
          "Impersonation I-report"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Bidyo Removal para sa Privacy Mga paglabag o Doxxing",
    "summary": "If isang tao's bidyo exposes iyong sensitive personal mga detalye nang wala ang consent (tahanan tirahan, telepono numero, o mukha), payl isang privacy removal request.",
    "steps": [
      {
        "title": "Tala Bidyo URL at Paglabag Timestamps",
        "description": "Kopyahin ang bidyo kawing at ang eksakto timestamp saklaw kung saan iyong pribado impormasyon appears.",
        "keywords": [
          "Anti-Doxxing",
          "Privacy Paglabag"
        ]
      },
      {
        "title": "Submit Privacy Complaint sa pamamagitan ng Sentro ng Tulong",
        "description": "Piliin Seguridad & Privacy sa ang Makipag-ugnayan Kami form at specify alin segments dapat maging blurred o inalis.",
        "keywords": [
          "Alisin Personal Impormasyon",
          "Privacy Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Opisyal Mga email mula sa KuroKoponan Seguridad",
    "summary": "Kumpirmahin iyan password i-reset mga mensahe o akawnt notices truly originate mula sa KuroTube's opisyal domain bago clicking anumang kawing.",
    "steps": [
      {
        "title": "Pag-check-in Puno Sender Tirahan at SPF/DKIM Beripikasyon",
        "description": "Opisyal KuroTube mga email ay palagi naipadala mula sa na-i-verify domains at ay hindi kailanman magtanong para sa iyong password.",
        "keywords": [
          "Email Authenticity",
          "Opisyal Domain"
        ]
      },
      {
        "title": "Pag-check-in Sa-Aplikasyon Seguridad Gitna Kapag Unsure",
        "description": "Avoid clicking suspicious mga kawing; buksan Mga Setting direkta sa loob ang aplikasyon sa i-verify akawnt katayuan.",
        "keywords": [
          "Anti-Phishing",
          "Account Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Opsyonal Regional Lokasyon Mga Kagustuhan",
    "summary": "Lokasyon pahintulot ay strictly opsyonal at lang ginamit if ikaw paganahin regional trend discovery at localized pagbabayad methods.",
    "steps": [
      {
        "title": "Review Lokasyon Request sa Pahintulot Mga Setting",
        "description": "Pumunta sa Mga Setting > Privacy & Datos > Aplikasyon Mga pahintulot at inspect Lokasyon katayuan.",
        "keywords": [
          "Location Pahintulot",
          "Regional Trends"
        ]
      },
      {
        "title": "Piliin Nilalaman Region Manu-mano Nang wala ang GPS",
        "description": "Ikaw maaari palagi piliin iyong nilalaman region manu-mano sa Mga Setting nang wala ang granting aparato GPS pag-access.",
        "keywords": [
          "Manual Region",
          "Hindi GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Managing Lokal Aparato Imbakan (LocalStorage & IndexedDB)",
    "summary": "Matuto ano datos ay stored locally naka-sa iyong aparato at paano sa i-malinaw ito anytime para sa kumpleto privacy.",
    "steps": [
      {
        "title": "Understand Ano Datos Ay Stored Locally",
        "description": "Lokal imbakan holds tema mga kagustuhan, pagpapatugtog ipagpatuloy timestamps, at propayl caches so ang aplikasyon nagbubukas mabilis offline.",
        "keywords": [
          "IndexedDB",
          "Lokal Datos"
        ]
      },
      {
        "title": "I-malinaw Lokal Pagba-mag-browse Datos sa Mga Setting",
        "description": "Buksan Mga Setting > Imbakan & Datos at piliin I-malinaw Lokal Datos sa i-reset WebView/browser session imbakan.",
        "keywords": [
          "Clear Datos",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Nagpoprotekta Mga bata kasama ang Parental Mga kontrol",
    "summary": "Combine Pinaghigpitan Modalidad, kasaysayan i-pause, at PIN mga kandado sa panatilihin kid-friendly anime viewing ligtas.",
    "steps": [
      {
        "title": "Paganahin Pinaghigpitan Modalidad at Aparato Kandado",
        "description": "Pumunta sa Mga Setting > Privacy & Datos, paganahin Pinaghigpitan Modalidad, at kandado ito kasama ang aparato beripikasyon.",
        "keywords": [
          "Parental Kontrol",
          "Kid Friendly"
        ]
      },
      {
        "title": "Huwag Paganahin Autoplay at Itakda Araw Screen Mga limit",
        "description": "I-on naka-off Autoplay at itakda isang Break Paalala bawat 30 mga minuto sa pamahalaan araw screen oras.",
        "keywords": [
          "Screen Oras",
          "Araw Limit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Batay naka-sa Panoorin Kasaysayan",
    "summary": "Configure iyong privacy mga setting so promotional mga rekomendasyon hindi kailanman rely naka-sa iyong personal maghanap o panoorin kasaysayan.",
    "steps": [
      {
        "title": "Buksan Mga Setting > Privacy & Datos",
        "description": "Mag-scroll sa ang Personalization & Analytics seksyon naka-sa ang Privacy & Datos pahina.",
        "keywords": [
          "Ad Personalization",
          "Datos Privacy"
        ]
      },
      {
        "title": "I-on Naka-off Promotional Personalization",
        "description": "toggle ang lumipat Naka-off sa tanggapin lang generic promotions kasama ang zero interest tracking.",
        "keywords": [
          "Huwag Paganahin Tracking",
          "Privacy"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Safety ng Panlabas Mga kawing sa Tagalikha Bidyo Mga paglalarawan",
    "summary": "KuroTube mga palabas isang interstitial babala screen whenever ikaw pindutin potentially risky panlabas mga kawing sa mga paglalarawan o mga komento.",
    "steps": [
      {
        "title": "Inspect Target Domain naka-sa ang Kawing Confirmation Screen",
        "description": "Kapag tapping isang panlabas URL, suriin ang puno destination domain ipinapakita sa KuroTube's redirect prompt.",
        "keywords": [
          "External Link",
          "Babala Dialog"
        ]
      },
      {
        "title": "Kanselahin If ang Domain Looks Unfamiliar o Mimics Opisyal Mga site",
        "description": "Pindutin Bumalik sa KuroTube if ang destination uses lookalike spelling o isang suspicious domain extension.",
        "keywords": [
          "Prevent Malware",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Akawnt Seguridad Aktibidad Logs para sa ang Huli 30 Mga araw",
    "summary": "Audit password mga pagbabago, email kawing mga i-update, at sensitive mag-sign-sa mga kaganapan sa ibabaw ang nakaraan buwan.",
    "steps": [
      {
        "title": "Pumunta sa Mga Setting > Akawnt & Seguridad",
        "description": "Buksan Kamakailan Seguridad Aktibidad sa ilalim ang Akawnt & Seguridad tab.",
        "keywords": [
          "Seguridad Log",
          "Account Audit"
        ]
      },
      {
        "title": "Tingnan ang Timestamp, Aparato I-type, at Aksyon",
        "description": "I-verify iyan bawat logged seguridad kaganapan mga tugma iyong sarili mga aksyon.",
        "keywords": [
          "Seguridad Mga kaganapan",
          "Login Kasaysayan"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting isang Opisyal Karapatang-ari Removal Notice (DMCA Takedown)",
    "summary": "Mga karapatan holders maaari submit isang formal takedown notice if kanilang original bidyo trabaho ay re-nai-upload sa puno nang wala ang pahintulot.",
    "steps": [
      {
        "title": "Prepare Proof ng Original Pagmamay-ari",
        "description": "I-record iyong original bidyo URL, ang infringing re-pag-mag-upload URL, at supporting karapatang-ari documentation.",
        "keywords": [
          "DMCA Takedown",
          "Karapatang-ari"
        ]
      },
      {
        "title": "Submit ang Karapatang-ari Infringement Form",
        "description": "Gamitin I-iulat naka-sa ang bidyo > Infringes Aking Mga karapatan > Karapatang-ari Isyu so aming legal koponan maaari review ito.",
        "keywords": [
          "Legal Koponan",
          "Re-mag-upload"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Nagpoprotekta Tagalikha Mga akawnt Laban sa Hijacking",
    "summary": "Sundan ito advanced seguridad checklist para sa mga kanal kasama ang malaki subscriber bases at aktibo KuroCoin mga balanse.",
    "steps": [
      {
        "title": "Require Aplikasyon-Batay 2FA Instead ng SMS",
        "description": "Authenticator apps ay malayo higit pa resilient laban sa SIM-swapping attacks kaysa SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator App"
        ]
      },
      {
        "title": "Gamitin isang Separate Dedicated Email para sa Istudio Management",
        "description": "Hindi Kailanman listahan iyong primary mag-sign-sa email bilang iyong pampubliko negosyo inquiry email naka-sa iyong kanal pahina.",
        "keywords": [
          "Business Email",
          "Creator Seguridad"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Maghanap Kasaysayan Awtomatikong at Manu-mano",
    "summary": "Alisin nakaraan keyword mga mungkahi ikaw typed sa ang KuroTube maghanap bar.",
    "steps": [
      {
        "title": "Pindutin ang Maghanap Bar sa Tingnan Kamakailan Mga query",
        "description": "Pindutin ang Maghanap kahon at ang nangunguna ng ang screen at mahaba-pindutin anumang kamakailan keyword sa alisin ito individually.",
        "keywords": [
          "Maghanap Kasaysayan",
          "Alisin Keyword"
        ]
      },
      {
        "title": "I-malinaw Lahat Maghanap Kasaysayan sa Mga Setting",
        "description": "Pumunta sa Mga Setting > Privacy & Datos at pindutin I-malinaw Maghanap Kasaysayan sa wipe ang entire log instantly.",
        "keywords": [
          "Clear Maghanap",
          "Maghanap Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Datos Encryption at Koneksyon Seguridad sa KuroTube",
    "summary": "Lahat authentication traffic, KuroCoin transactions, at suporta mga mensahe ay encrypted gamit ang modern TLS protocols.",
    "steps": [
      {
        "title": "Naka-encrypt na Pag-mag-sign sa at Pagbabayad Sessions",
        "description": "Password credentials ay hindi kailanman stored sa plain text at lahat token exchanges mangyari sa ibabaw encrypted mga kanal.",
        "keywords": [
          "TLS Encryption",
          "Password Hashing"
        ]
      },
      {
        "title": "Panatilihin Iyong Aplikasyon Bersyon Itaas sa Petsa",
        "description": "Panatilihin KuroTube na-i-update sa tanggapin ang pinakabago seguridad sertipiko renewals at sistema patches.",
        "keywords": [
          "Seguridad Patch",
          "Pinakabago Version"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Android Aplikasyon Mga Abiso at Sistema Alerto Mga kanal",
    "summary": "Configure Ipaskil_Mga Abiso naka-sa Android 13+ so ikaw lang tanggapin ang abiso mga kanal iyan matter sa ikaw.",
    "steps": [
      {
        "title": "Buksan Android Abiso Mga Setting para sa KuroTube",
        "description": "Buksan Aparato Mga Setting > Apps > KuroTube > Mga Abiso.",
        "keywords": [
          "Android Mga Abiso",
          "Abiso Mga channel"
        ]
      },
      {
        "title": "I-on Naka-off Unneeded Mga kanal",
        "description": "toggle mga kanal tulad ng Subscription Mga Mag-upload, Komento Mga Tugon, o Seguridad Alerts independently.",
        "keywords": [
          "Abiso Mga Kategorya",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Technical Seguridad Vulnerabilities (Responsible Disclosure)",
    "summary": "Seguridad researchers o mga tagagamit sino tuklasin isang privacy gap o seguridad bug maaari i-iulat ito responsibly sa KuroKoponan.",
    "steps": [
      {
        "title": "Dokumento Reproduction Mga hakbang Safely",
        "description": "I-record technical findings nang wala ang accessing o altering iba users' datos o tumatakbo aggressive i-load mga pagsusulit.",
        "keywords": [
          "Bug Bounty",
          "Seguridad Vulnerability"
        ]
      },
      {
        "title": "Submit I-iulat Sa ilalim Seguridad & Privacy",
        "description": "Ipadala puno mga detalye sa pamamagitan ng Sentro ng Tulong > Makipag-ugnayan Kami so aming seguridad koponan maaari investigate promptly.",
        "keywords": [
          "Seguridad Koponan",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips para sa Finding Anime Mga pamagat, OSTs, at Mga Tagalikha Kasama ang Tiyak Mga keyword",
    "summary": "Gamitin KuroTube’s smart maghanap bar sa locate mga bidyo ng kanta pamagat, character pangalan, boses aktor, o tagalikha kanal.",
    "steps": [
      {
        "title": "Pindutin ang Magnifying Glass sa ang Nangunguna Header",
        "description": "Ilagay isang anime pamagat o tagalikha pangalan sa ang KuroTube Bar ng paghahanap at piliin mula sa instant mga mungkahi.",
        "keywords": [
          "Maghanap sa KuroTube",
          "Mga keyword"
        ]
      },
      {
        "title": "Gamitin Quotes para sa Eksakto Phrase Tumutugma",
        "description": "Wrap phrases sa double quotes (e.g., \"Pagbubukas 60FPS\") sa hanapin eksakto salita sequences.",
        "keywords": [
          "Exact Phrase",
          "Maghanap Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Gamit ang Boses Maghanap sa English at Indonesian",
    "summary": "Hanapin paborito anime mga bidyo mga kamay-libre ng nagsasalita mga pamagat sa pamamagitan ng built-sa Android speech recognition.",
    "prerequisites": "Mikropono pahintulot granted at Google speech recognition pinagana.",
    "steps": [
      {
        "title": "Pindutin ang Mikropono Aykon Sa tabi ang Maghanap Bar",
        "description": "Pindutin ang mikropono aykon sa launch Tako’s nakikinig indicator.",
        "keywords": [
          "Boses Maghanap",
          "Microphone Icon"
        ]
      },
      {
        "title": "Magsalita Iyong Mga keyword Clearly",
        "description": "Sabihin ang anime pamagat o tagalikha pangalan aloud. Mabuhay transcription populates maghanap mga resulta awtomatikong.",
        "keywords": [
          "Boses Transcription",
          "Real-Oras"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Pag-salain Maghanap Mga resulta ng Kategorya, Tagal, at 60FPS Kalidad",
    "summary": "Narrow maghanap mga resulta sa puno-haba mga bidyo, Maiikling Bidyo mga clip, o na-i-verify 60FPS at 4K mga mag-upload.",
    "steps": [
      {
        "title": "Buksan ang Salain Panel naka-sa Maghanap Mga resulta",
        "description": "Pagkatapos tumatakbo isang maghanap, pindutin Salain sa ibaba ang maghanap bar.",
        "keywords": [
          "Maghanap Filters",
          "60FPS"
        ]
      },
      {
        "title": "Ilapat Combined Criteria",
        "description": "Piliin mag-upload petsa (Ito Linggo/Ito Buwan), i-type (Bidyo/Kanal/Listahan ng Pagtugtog), at HD/60FPS mga badge.",
        "keywords": [
          "Mag-upload Petsa",
          "Filter Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Mga kanal Direkta Kasama ang @handle Maghanap",
    "summary": "Typing @ sinundan ng isang tagalikha handle mga ibabaw kanilang opisyal kanal kard tama at ang nangunguna.",
    "steps": [
      {
        "title": "Simulan Iyong Maghanap Kasama ang @",
        "description": "I-type para sa halimbawa @kuroteam o @tagalikha_pangalan sa ang maghanap bar.",
        "keywords": [
          "@handle Maghanap",
          "Opisyal Channel"
        ]
      },
      {
        "title": "Pindutin ang Kanal Kard at ang Nangunguna",
        "description": "Ang tumutugma kanal kard kasama ang subscriber bilang at Mag-subscribe pindutan appears una.",
        "keywords": [
          "Channel Card",
          "Nangunguna Resulta"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Nilalaman ng Komunidad Uso #Hashtags",
    "summary": "Pindutin asul hashtags sa itaas mga pamagat o sa loob mga paglalarawan sa mag-browse curated mga feed ng tumutugma anime mga paksa.",
    "steps": [
      {
        "title": "Pindutin isang Hashtag naka-sa Panoorin o Maghanap Mga pahina",
        "description": "Pindutin mga i-tag i-gusto #AnimeMV, #Sakuga, o #KuroMaiikling Bidyo beneath ang bidyo manlalaro.",
        "keywords": [
          "#Tag",
          "Hashtag"
        ]
      },
      {
        "title": "Tuklasin ang Curated Hashtag Pahina",
        "description": "Ang hashtag pahina showcases ang pinaka sikat at pinakabago mga mag-upload gamit ang iyan i-tag.",
        "keywords": [
          "Tag Curation",
          "Nangunguna"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Pulong Tako ang Interactive Mascot sa Aplikasyon Mga menu",
    "summary": "Tako ang cute chibi asul octopus ay KuroTube’s opisyal mascot featuring 12 animated expressions at tunog effects.",
    "steps": [
      {
        "title": "Pindutin Tako sa ang Header o Navigation Drawer",
        "description": "Pindutin Tako at ang nangunguna bar o sa loob ang mascot stage sa ang Navigation Drawer.",
        "keywords": [
          "Tako Mascot",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Mga Ekspresyon at Playful Tunog Effects",
        "description": "Bawat pindutin cycles sa pamamagitan ng animated mga reaksyon i-gusto Masaya, Winking, Pagmamahal, at Nasasabik.",
        "keywords": [
          "Tako Animasyon",
          "Mascot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Mascot Mga animasyon sa I-save Baterya",
    "summary": "If ikaw prefer isang static interface nang wala ang mascot motion sa mga menu, i-on Tako mga animasyon naka-off sa one pindutin.",
    "steps": [
      {
        "title": "Buksan Mga Setting > Ipakita & Aplikasyon",
        "description": "Buksan Mga Setting at pumunta sa Ipakita & Aplikasyon.",
        "keywords": [
          "Mascot Animasyon",
          "I-save Battery"
        ]
      },
      {
        "title": "toggle Mascot Mga animasyon",
        "description": "Lumipat Mascot Mga animasyon naka-sa o naka-off anytime ayon sa iyong visual preference.",
        "keywords": [
          "Animasyon toggle",
          "Ipakita Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Gamit ang Tahanan Kategorya Chips sa Lumipat Mga paksa Mabilis",
    "summary": "Ang kategorya bar at ang nangunguna ng Tahanan lets ikaw salain iyong feed sa Anime MV, Paglalaro, Musika Covers, o Vlogs instantly.",
    "steps": [
      {
        "title": "Mag-scroll ang Kategorya Bar at ang Nangunguna ng Tahanan",
        "description": "Naka-sa Tahanan, mag-swipe horizontally sa buong chips i-gusto Lahat, Anime MV, Paglalaro, Musika Covers, at Tutorials.",
        "keywords": [
          "Kategorya Chips",
          "Tahanan Feed"
        ]
      },
      {
        "title": "Pindutin Iyong Desired Kategorya",
        "description": "Ang bidyo feed mga i-update tama malayo; pindutin Lahat sa bumalik sa iyong blended Tahanan feed.",
        "keywords": [
          "Tahanan Filter",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Mga Bidyo Kasama ang Hindi Interested",
    "summary": "Sabihin Tahanan mga rekomendasyon kapag ikaw dislike isang suggested paksa so hinaharap mga mungkahi maging sharper.",
    "steps": [
      {
        "title": "Pindutin Three Dots naka-sa isang Tahanan Bidyo Kard",
        "description": "Buksan ang three-dot menu naka-sa anumang bidyo kard ikaw gusto sa alisin mula sa Tahanan.",
        "keywords": [
          "Hindi Interested",
          "Tahanan Feed"
        ]
      },
      {
        "title": "Piliin Hindi Interested at Opsyonal Reason",
        "description": "Ang bidyo disappears agad at ikaw maaari provide feedback i-gusto Na pinanood o Hindi aking interest.",
        "keywords": [
          "Rekomendasyon Reason",
          "Tune Feed"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Mga Rekomendasyon Mula sa isang Tiyak Kanal",
    "summary": "If isang nai-unfollow kanal keeps lumilitaw sa iyong mga mungkahi, i-mute nito mga rekomendasyon madali.",
    "steps": [
      {
        "title": "Buksan Three Dots naka-sa Anumang Bidyo Mula sa Iyan Kanal",
        "description": "Pindutin ang three-dot aykon naka-sa ang kard sa Tahanan o Itaas Susunod.",
        "keywords": [
          "Do Hindi Recommend",
          "I-mute Channel"
        ]
      },
      {
        "title": "Piliin Don’t Recommend Kanal",
        "description": "Mga Bidyo mula sa iyan kanal ihinto lumilitaw sa Tahanan mga mungkahi unless ikaw maghanap para sa sila.",
        "keywords": [
          "Malinis Feed",
          "Preferences"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "Paano KuroTube Tahanan Mga Rekomendasyon Trabaho at Paano sa I-reset Sila",
    "summary": "Matuto ano signals shape iyong Tahanan feed at paano sa i-reset iyong rekomendasyon propayl mula sa scratch.",
    "steps": [
      {
        "title": "Understand Susi Rekomendasyon Signals",
        "description": "Mga mungkahi reflect panoorin kasaysayan, naka-mag-subscribe mga kanal, panoorin completion rate, at nagustuhan mga bidyo.",
        "keywords": [
          "Tahanan Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "I-reset Mga Rekomendasyon ng Clearing Kasaysayan",
        "description": "Buksan Mga Setting > Privacy & Datos at i-malinaw Panoorin & Maghanap Kasaysayan sa simulan fresh.",
        "keywords": [
          "Reset Algorithm",
          "Refresh Feed"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling at Customizing ang OLED Madilim Tema (#00040C)",
    "summary": "KuroTube mga feature isang deep OLED madilim tema kasama ang cyan accents (#2596maging) para sa comfortable gabi viewing at AMOLED kapangyarihan savings.",
    "steps": [
      {
        "title": "Buksan Tema sa Ipakita Mga Setting",
        "description": "Pumunta sa Mga Setting > Ipakita & Aplikasyon > Aplikasyon Tema.",
        "keywords": [
          "OLED Madilim Tema",
          "AMOLED"
        ]
      },
      {
        "title": "Piliin Madilim, Maliwanag, o Sundan Sistema",
        "description": "Piliin Madilim Modalidad para sa ultra-deep #00040C OLED contrast naka-sa compatible screens.",
        "keywords": [
          "Madilim Mode",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Gamit ang KuroTube Kasama ang Android TalkBack Screen Reader",
    "summary": "Lahat navigation mga item, aksyon icons, at bidyo mga kard include descriptive mga label para sa Android screen-reader mga tagagamit.",
    "steps": [
      {
        "title": "Paganahin TalkBack sa Android Accessibility Mga Setting",
        "description": "I-on naka-sa Android’s screen reader sa iyong aparato sistema accessibility mga setting.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Mag-swipe Kaliwa o Tama sa Navigate Interactive Mga kontrol",
        "description": "TalkBack announces bidyo mga pamagat, durations, kanal mga pangalan, at manlalaro kontrol functions.",
        "keywords": [
          "Screen Reader",
          "Spoken Navigation"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting Sistema & Sa-Aplikasyon Font Scale para sa Easier Nagbabasa",
    "summary": "KuroTube respects sistema font scaling at provides dedicated caption sizing para sa effortless readability.",
    "steps": [
      {
        "title": "Adjust Font Laki sa Aparato Ipakita Mga Setting",
        "description": "Buksan Android Mga Setting > Ipakita > Font Laki & Istilo sa scale UI text.",
        "keywords": [
          "Font Scale",
          "Readability"
        ]
      },
      {
        "title": "Scale Manlalaro Mga caption Independently",
        "description": "Sa loob ang manlalaro, pindutin Gear > Mga subtitle > Font Laki sa resize mga caption separately.",
        "keywords": [
          "Subtitle Size",
          "Malaki Text"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Nagpe-maglaro Cover Mga kanta & Anime OSTs Kasama ang Musika Modalidad",
    "summary": "Musika & Cover mga bidyo carry isang tala badge at suporta continuous listahan ng pagtugtog at background nakikinig.",
    "steps": [
      {
        "title": "Piliin Musika / Cover & Remix naka-sa Tahanan",
        "description": "Pindutin ang Cover & Remix chip at ang nangunguna ng Tahanan o maghanap para sa iyong paborito anisong.",
        "keywords": [
          "Musika Mode",
          "Cover & Remix"
        ]
      },
      {
        "title": "Paganahin Background I-maglaro o Loop",
        "description": "Queue musika mga bidyo sequentially o i-on naka-sa background tunog sa pakinggan habang gamit ang iba apps.",
        "keywords": [
          "Anisong",
          "Musika Listahan ng pagtugtog"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Bago Anime Releases sa pamamagitan ng Itinampok & Uso",
    "summary": "Panatilihin itaas kasama ang fresh sakuga cuts, lingguhan nangunguna AMVs, at uso discussions sa buong ang komunidad.",
    "steps": [
      {
        "title": "Pag-check-in Itinampok Mga Bidyo at ang Nangunguna ng Tahanan",
        "description": "Buksan Tahanan sa mag-browse Itinampok Mga Bidyo curated ng visual kalidad at rising engagement.",
        "keywords": [
          "Itinampok Mga Bidyo",
          "Nangunguna Anime"
        ]
      },
      {
        "title": "Tuklasin Kategorya Trends",
        "description": "Gamitin kategorya chips sa suriin uso picks sa buong Musika, Paglalaro, at Anime MV.",
        "keywords": [
          "Nangunguna Charts",
          "Tuklasin"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Gamit ang Adaptive Navigation Layouts naka-sa Tablets at Foldables",
    "summary": "Naka-sa malapad screens, tablets, at foldables, KuroTube awtomatikong adapts ibaba navigation sa isang gilid Navigation Rail.",
    "steps": [
      {
        "title": "Rotate Tablet o Unfold Iyong Foldable Aparato",
        "description": "Kapag screen lapad crosses ang tablet breakpoint, primary navigation moves cleanly sa ang kaliwa gilid.",
        "keywords": [
          "Tablet Layout",
          "Foldable"
        ]
      },
      {
        "title": "Collapse o Expand ang Sidebar sa Fit",
        "description": "Pindutin ang nangunguna-kaliwa menu aykon sa expand sidebar mga label o compact sila sa icons.",
        "keywords": [
          "Compact Sidebar",
          "Malaki Screen"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Nilalaman Wika at Regional Rekomendasyon Mga Kagustuhan",
    "summary": "Adjust iyong nilalaman region kapag ikaw gusto uso mga feed tailored sa Indonesia, Japan, o Pandaigdigan mga tagalikha.",
    "steps": [
      {
        "title": "Buksan Mga Setting > Ipakita & Aplikasyon",
        "description": "Mag-scroll sa Lokasyon & Nilalaman Wika sa loob Ipakita & Aplikasyon mga setting.",
        "keywords": [
          "Nilalaman Region",
          "Japanese Mga Creator"
        ]
      },
      {
        "title": "Piliin Iyong Nais Uso Region",
        "description": "Piliin Indonesia, Japan, o Pandaigdigan so iyong Tahanan feed reflects iyong napili region.",
        "keywords": [
          "Indonesia",
          "Pandaigdigan"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Gamit ang Mabilis Maghanap Mga mungkahi at Sikat Mga keyword",
    "summary": "Bilang ikaw i-type lang isang salita o two, autocomplete suggests tumutugma anime serye at uso mga paksa.",
    "steps": [
      {
        "title": "Simulan Typing sa ang KuroTube Maghanap Bar",
        "description": "I-type ang una kaunting mga liham ng isang anime pamagat bago hitting Maghanap.",
        "keywords": [
          "Maghanap Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": "Pindutin isang Mungkahi o Gamitin ang Refine Arrow",
        "description": "Pindutin anumang mungkahi sa maghanap tama malayo, o pindutin ang arrow aykon sa refine ito further.",
        "keywords": [
          "Refine Query",
          "Mabilis Maghanap"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Maghanap Mga mungkahi Batay naka-sa Nakaraan Kasaysayan",
    "summary": "Panatilihin iyong maghanap bar malinis naka-sa ibinahagi screens ng pausing nakaraan keyword kasaysayan imbakan.",
    "steps": [
      {
        "title": "Pumunta sa Mga Setting > Privacy & Datos",
        "description": "Buksan Privacy & Datos at mag-scroll sa Maghanap Kasaysayan mga setting.",
        "keywords": [
          "I-pause Maghanap Kasaysayan",
          "Malinis Maghanap Bar"
        ]
      },
      {
        "title": "Paganahin I-pause Maghanap Kasaysayan",
        "description": "I-on naka-sa I-pause Maghanap Kasaysayan so hinaharap mga query ay hindi stored bilang mga mungkahi.",
        "keywords": [
          "Maghanap Privacy",
          "I-pause"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Enabling Distraction-Libre Focus Modalidad naka-sa ang Panoorin Pahina",
    "summary": "Itago gilid mga rekomendasyon at mga komento temporarily habang immersing yourself sa dramatic mga kabanata.",
    "steps": [
      {
        "title": "Piliin Teatro Modalidad o Fullscreen sa ang Manlalaro",
        "description": "Pindutin Teatro Modalidad sa spotlight ang malapad bidyo viewport.",
        "keywords": [
          "Focus Mode",
          "Distraction-Libre"
        ]
      },
      {
        "title": "toggle Naka-off Danmaku Temporarily If Kailangan",
        "description": "Pindutin ang Danmaku i-toggle sa i-malinaw floating text habang susi emotional scenes.",
        "keywords": [
          "Itago Danmaku",
          "Cinematic Mode"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Na-i-verify Mga badge at Musika Mga label naka-sa Bidyo Mga kard",
    "summary": "Matuto ano na-i-verify checkmarks, musika-tala mga badge, at 60FPS/Mabuhay mga i-tag mean sa buong bidyo mga kard.",
    "steps": [
      {
        "title": "Identify Asul Checkmarks at Musika Tala Mga badge",
        "description": "Isang asul checkmark marks isang opisyal na-i-verify kanal, habang isang musika tala marks opisyal artista releases.",
        "keywords": [
          "Na-i-verify Badge",
          "Musika Label"
        ]
      },
      {
        "title": "Tingnan ang Resolution at Tagal Mga badge sa Thumbnails",
        "description": "Ang ibaba-tama thumbnail sulok mga palabas kabuuang tagal, o pula Mabuhay kapag pag-stream mabuhay.",
        "keywords": [
          "Live Badge",
          "Bidyo Tagal"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Gamit ang Mahaba-Pindutin Mabilis Mga aksyon naka-sa Bidyo Mga kard",
    "summary": "I-save sa Panoorin Mamaya o kopyahin mga kawing faster ng pagpindot at holding anumang bidyo kard naka-sa Tahanan.",
    "steps": [
      {
        "title": "Pindutin at Hawakan Anumang Bidyo Kard para sa 1 Segundo",
        "description": "Naka-sa Tahanan o maghanap mga feed, pindutin at hawakan ang pamagat o thumbnail.",
        "keywords": [
          "Mahaba Pindutin",
          "Context Menu"
        ]
      },
      {
        "title": "Piliin isang Mabilis Aksyon Mula sa ang Menu",
        "description": "Piliin I-save sa Panoorin Mamaya, Magdagdag sa Queue, I-save sa Listahan ng Pagtugtog, o Ibahagi.",
        "keywords": [
          "Mabilis Actions",
          "Queue"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Inappropriate Maghanap Mga resulta o Autocomplete Predictions",
    "summary": "Tulong panatilihin maghanap malinis ng reporting misleading o patakaran-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Mahaba-Pindutin ang Problematic Maghanap Mungkahi",
        "description": "Sa loob autocomplete mga mungkahi, pindutin at hawakan ang inappropriate prediction row.",
        "keywords": [
          "I-report Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Piliin I-iulat Maghanap Prediction",
        "description": "Piliin isang i-iulat reason at submit so aming maghanap kalidad koponan maaari review at salain ito.",
        "keywords": [
          "Maghanap Kalidad",
          "Filter Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Bidyo Buffering, Stuttering, o Mabagal Pagpapatugtog",
    "summary": "Stuttering o buffering ay karaniwan caused ng fluctuating network bandwidth, accumulated aplikasyon cache, o isang bidyo resolution iyan exceeds iyong koneksyon bilis.",
    "notes": "If buffering persists sa buong lahat mga bidyo, suriin whether iyong aparato Baterya Saver modalidad ay throttling GPU pagganap.",
    "steps": [
      {
        "title": "Tingnan ang Network Signal Stability",
        "description": "Ensure iyong Wi-Fi o 4G/5G signal ay steady. Ikaw maaari pagsubok ng pagbubukas isa pa pahina sa kumpirmahin aktibo datos availability.",
        "keywords": [
          "Network Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Temporarily Lower Bidyo Resolution",
        "description": "Pindutin ang Gear aykon naka-sa ang manlalaro at hakbang ibaba resolution mula sa 1080p 60FPS sa 720p o 480p sa lighten datos naglo-i-load.",
        "keywords": [
          "Gear Icon",
          "720p Resolution",
          "480p Resolution"
        ]
      },
      {
        "title": "I-reload Manlalaro Session",
        "description": "Pull ibaba naka-sa ang screen sa refresh ang pahina, o isara ang manlalaro at reopen ang bidyo.",
        "keywords": [
          "Refresh Pahina",
          "Reload"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Pag-aayos ng Nawawalang Tunog o Out-ng-I-sync na Tunog at Bidyo",
    "summary": "Silent pagpapatugtog o tunog lagging isang kaunting mga segundo sa likod character lip-i-sync maaari maging resolved kasama ang isang kaunting mabilis tunog calibration mga hakbang.",
    "notes": "KuroTube's pagbubukas sequence uses mataas-definition stereo tunog direkta integrated kasama ang iyong aparato tunog hardware.",
    "steps": [
      {
        "title": "Tingnan ang Physical Media Volume Antas",
        "description": "Pindutin iyong telepono's physical Volume Itaas pindutan. Ensure ang media slider ay sa itaas 50% at hindi naka-i-mute o silenced ng Gawin Hindi Disturb.",
        "keywords": [
          "Volume Up",
          "Media Slider",
          "Silent Mode"
        ]
      },
      {
        "title": "Tingnan ang Bluetooth Tunog Aparato Koneksyon",
        "description": "If gamit ang wireless earbuds o mga speaker, gumawa sigurado isang mababa-latency codec (AAC/aptX) ay pinagana sa minimize Bluetooth tunog lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Mababa Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync ang Manlalaro ng Bidyo",
        "description": "Rewind 5 mga segundo ng double-tapping ang kaliwa gilid ng ang screen sa re-align ang tunog at bidyo decoders.",
        "keywords": [
          "Rewind 5 Mga segundo",
          "Tunog Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "Paano sa I-malinaw Aplikasyon Cache at I-update Iyong KuroTube Bersyon",
    "summary": "Periodically clearing temporary cache mga payl keeps KuroTube lightweight, snappy, at libre ng interface glitches.",
    "notes": "Clearing cache hindi kailanman deletes iyong akawnt o Panoorin Mamaya queue.",
    "steps": [
      {
        "title": "Buksan KuroTube Mga Setting",
        "description": "Buksan Mga Setting mula sa ang aplikasyon navigation sidebar.",
        "keywords": [
          "Mga Setting",
          "App Cache"
        ]
      },
      {
        "title": "Piliin I-malinaw Cache Opsyon",
        "description": "Mag-scroll sa Imbakan & Datos at pindutin I-malinaw Aplikasyon Cache. Temporary mga payl at thumbnails ay inalis nang wala ang nagbubura iyong offline mga i-download.",
        "keywords": [
          "Clear Cache",
          "Imbakan & Datos",
          "Temporary Mga Payl"
        ]
      },
      {
        "title": "Pag-check-in para sa Pinakabago Bersyon Mga I-update",
        "description": "Sa ilalim Tungkol KuroTube, pindutin Pag-check-in para sa Mga I-update sa i-verify ikaw ay tumatakbo ang pinakabago bug fixes at 60FPS stability improvements.",
        "keywords": [
          "Tungkol KuroTube",
          "Check Updates",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Fixing Itim Bidyo Screen Habang Tunog Keeps Nagpe-maglaro",
    "summary": "Isang itim larawan kasama ang gumagana tunog ay typically caused ng isang hardware bidyo decoder initialization hiccup o isang PiP bintana transition.",
    "steps": [
      {
        "title": "Lumipat Resolution One Hakbang sa I-reset Decoder",
        "description": "Pindutin Gear Aykon > Bidyo Kalidad, piliin isang iba resolution (e.g., 1080p sa 720p), pagkatapos lumipat bumalik.",
        "keywords": [
          "Itim Screen",
          "Decoder Reset"
        ]
      },
      {
        "title": "I-update Android Sistema WebView at Restart Aplikasyon",
        "description": "Ensure Android Sistema WebView ay itaas sa petsa, pagkatapos mag-swipe KuroTube sarado mula sa Kamakailan Apps at relaunch.",
        "keywords": [
          "Sistema WebView",
          "Restart App"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Unexpected Aplikasyon Crashes (Puwersa Isara)",
    "summary": "Pigilan sudden crashes ng freeing itaas background RAM at clearing corrupted WebView cache mga payl.",
    "steps": [
      {
        "title": "Isara Mabigat Background Apps",
        "description": "Umalis adequate libre RAM at hindi bababa sa 1 GB ng libre internal imbakan bago nagpe-maglaro 4K 60FPS mga stream.",
        "keywords": [
          "Force Isara",
          "Aparato RAM"
        ]
      },
      {
        "title": "I-malinaw Aplikasyon Cache sa Android Mga Setting",
        "description": "Pumunta sa Aparato Mga Setting > Apps > KuroTube > Imbakan > I-malinaw Cache (avoid I-malinaw Datos if ikaw ay maaaring offline mga i-download).",
        "keywords": [
          "Android Clear Cache",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Fixing Fullscreen Hindi Rotating Awtomatikong sa Landscape",
    "summary": "If pagpindot fullscreen o tilting iyong telepono fails sa lumipat orientation, suriin iyong Android sistema rotation kandado.",
    "steps": [
      {
        "title": "Pag-check-in Awtomatiko-Rotate toggle sa Android Mabilis Mga Setting",
        "description": "Mag-swipe ibaba iyong katayuan bar at i-verify iyan Awtomatiko-Rotate ay naka-on naka-sa.",
        "keywords": [
          "Auto-Rotate",
          "Fullscreen"
        ]
      },
      {
        "title": "Pindutin ang Fullscreen Frame Aykon Manu-mano",
        "description": "Pindutin ang sulok-brackets fullscreen aykon sa ang ibaba-tama manlalaro sulok sa puwersa landscape nang wala ang relying naka-sa ang gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Nagsi-sync Physical Telepono Volume Mga pindutan kasama ang KuroTube Manlalaro Slider",
    "summary": "KuroTube integrates hardware AudioManager mga kaganapan so pagpindot iyong telepono's gilid volume mga susi stays sa i-sync kasama ang ang sa-manlalaro volume bar.",
    "steps": [
      {
        "title": "Siguraduhing Kinokontrol ng Volume Mga susi ang Media Stream",
        "description": "Sa loob ang KuroTube manlalaro, Volume Itaas/Ibaba mga susi awtomatikong kontrol ang Android media tunog stream.",
        "keywords": [
          "Physical Volume",
          "Media Stream"
        ]
      },
      {
        "title": "Pag-check-in Gawin Hindi Disturb o Ligtas Volume Mga limit",
        "description": "If volume stops increasing nakaraan 70%, suriin para sa Android's Ligtas Headphone Volume Limit babala prompt.",
        "keywords": [
          "Volume Limit",
          "Sync"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled o Mabagal Aplikasyon Pagbubukas Intro Animasyon",
    "summary": "Ang KuropeningH/KuropeningV launch intro adapts awtomatikong sa screen orientation kasama ang isang 7.5-segundo safety timeout.",
    "steps": [
      {
        "title": "Wait para sa Awtomatiko Transition sa Tahanan",
        "description": "If CPU i-load ay mataas at startup, ang aplikasyon awtomatikong skips nakaraan ang intro pagkatapos isang kaunting mga segundo sa Tahanan.",
        "keywords": [
          "App Intro",
          "Tahanan Transition"
        ]
      },
      {
        "title": "Panatilihin Aparato Orientation Steady para sa ang Una 3 Mga segundo",
        "description": "Avoid rotating iyong aparato repeatedly habang ang pagbubukas animasyon so ang native manlalaro gumagawa hindi i-reload ang asset.",
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Bidyo Mga Mag-upload Stuck at isang Certain Percentage",
    "summary": "Ipagpatuloy malaki bidyo mga mag-upload interrupted ng network mga switch o aparato sleep modalidad.",
    "steps": [
      {
        "title": "Temporarily Panatilihin Screen Naka-sa / Unrestrict Baterya Habang Nag-mag-upload",
        "description": "Panatilihin ang screen aktibo o exempt KuroTube mula sa background baterya throttling kapag nag-mag-upload mga payl sa ibabaw 1 GB.",
        "keywords": [
          "Mag-upload Stuck",
          "Battery"
        ]
      },
      {
        "title": "Ipagpatuloy mula sa Istudio ng Tagalikha Mga draft",
        "description": "Re-piliin ang pareho bidyo payl sa Istudio; mga mag-upload awtomatikong ipagpatuloy mula sa ang huli nakumpleto chunk kapag supported.",
        "keywords": [
          "Ipagpatuloy Mag-upload",
          "Studio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Fixing Thumbnails at Kanal Avatars Failing sa I-load naka-sa Tahanan",
    "summary": "Fix abo placeholder mga kahon o broken larawan icons ng sinusuri DNS mga filter at refreshing ang larawan cache.",
    "steps": [
      {
        "title": "Pag-check-in Whether Pribado DNS o Ad-Blockers I-block Assets",
        "description": "Aggressive DNS mga panuntunan maaari i-block panlabas larawan CDNs. Subukan temporarily lumilipat naka-off pasadya Pribado DNS.",
        "keywords": [
          "Missing Thumbnails",
          "Pribado DNS"
        ]
      },
      {
        "title": "Pull Ibaba Tahanan Screen sa I-reload",
        "description": "Pull sa refresh o i-malinaw larawan cache sa ilalim Mga Setting > Imbakan & Datos.",
        "keywords": [
          "Pull sa Refresh",
          "Larawan Cache"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Baterya Drain Habang Panonood 60FPS Anime",
    "summary": "60FPS at 4K decoding demand higher GPU throughput; sundan mga ito tips sa preserve baterya habang mahaba viewing sessions.",
    "steps": [
      {
        "title": "Gamitin 720p o Pamantayan 1080p Sa ibaba 25% Baterya",
        "description": "Stepping ibaba mula sa 4K sa 1080p o 720p cuts hardware bidyo decoding kapangyarihan usage substantially.",
        "keywords": [
          "I-save Battery",
          "60FPS"
        ]
      },
      {
        "title": "Gamitin OLED Madilim Tema at Moderate Brightness",
        "description": "Ang #00040C madilim tema turns naka-off itim OLED pixels at keeps iyong telepono tumatakbo cooler.",
        "keywords": [
          "OLED Ipakita",
          "Aparato Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Pumipigil Telepono Overheating Habang Mabuhay Mga stream o 4K Pagpapatugtog",
    "summary": "Pigilan thermal throttling at frame drops caused ng aparato init buildup habang extended viewing sessions.",
    "steps": [
      {
        "title": "Alisin Makapal Cases at Avoid Mabilis Charging Habang Panonood",
        "description": "Mabilis charging simultaneously kasama ang 60FPS pag-stream dramatically increases baterya init.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "I-on Naka-off Ambient Modalidad at Hakbang Ibaba sa 720p60",
        "description": "Ibigay iyong telepono isang 5-minuto cooldown o reduce GPU workload ng disabling extra visual shaders.",
        "keywords": [
          "Reduce GPU Load",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Fixing Bluetooth Tunog Delay naka-sa TWS Earbuds at Mga headphone",
    "summary": "If tunog lags isang fraction ng isang segundo sa likod bidyo naka-sa wireless mga headphone, paganahin mababa-latency modalidad naka-sa iyong tunog gear.",
    "steps": [
      {
        "title": "I-on Naka-sa Laro / Mababa Latency Modalidad sa Iyong Earbuds Aplikasyon",
        "description": "Pinaka modern TWS earbuds include isang Laro Modalidad iyan drops Bluetooth latency mula sa ~250ms sa sa ilalim 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Laro Mode"
        ]
      },
      {
        "title": "Lumipat Tunog Codec sa Android Mga Setting If Kailangan",
        "description": "Gamitin AAC o aptX Adaptive codecs kung saan supported at reduce 2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Ipakita Fit para sa Notches, Punch-Holes & Gilid-sa-Gilid Screens",
    "summary": "KuroTube fully supports Android Gilid-sa-Gilid insets so katayuan mga bar at navigation gestures hindi kailanman obscure interactive mga kontrol.",
    "steps": [
      {
        "title": "Gamitin Native 16:9 Fit If isang Kamera Cutout Covers Mga subtitle",
        "description": "Pinch papaloob habang fullscreen pagpapatugtog sa bumalik ang bidyo sa loob ligtas margins malayo mula sa ang harap kamera cutout.",
        "keywords": [
          "Camera Cutout",
          "Edge-to-Edge"
        ]
      },
      {
        "title": "Pag-check-in Android Fullscreen Aplikasyon Cutout Setting",
        "description": "Sa ilalim Android Mga Setting > Ipakita > Kamera Cutout / Fullscreen Apps, ensure KuroTube ay itakda sa Awtomatiko.",
        "keywords": [
          "Punch-Hole",
          "Status Bar"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Gamit ang KuroTube sa Split-Screen at Multi-Bintana Modalidad",
    "summary": "Panoorin anime sa ang nangunguna half ng iyong screen habang kumukuha mga tala o tumutugon sa mga mensahe sa ang ibaba half naka-sa Android.",
    "steps": [
      {
        "title": "Buksan Kamakailan Apps at Pindutin ang KuroTube Aplikasyon Aykon",
        "description": "Pindutin ang KuroTube aykon sa itaas nito preview kard sa ang Android Kamakailan Apps switcher.",
        "keywords": [
          "Split Screen",
          "Multi-Bintana"
        ]
      },
      {
        "title": "Piliin Split Screen at Piliin isang Segundo Aplikasyon",
        "description": "KuroTube's responsive UI awtomatikong adapts sa narrow container dimensions.",
        "keywords": [
          "Responsive Layout",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Fixing Virtual Keyboard Covering Komento o Danmaku Input Mga bukid",
    "summary": "If ang sa-screen keyboard obscures ang komento input kahon habang typing, adjust mag-scroll focus o lumipat orientation temporarily.",
    "steps": [
      {
        "title": "Mag-scroll ang Komento Drawer Itaas Slightly Bago Typing",
        "description": "Pindutin ang komento kahon so ang viewport scrolls ang input cleanly sa itaas ang malambot keyboard.",
        "keywords": [
          "Soft Keyboard",
          "Komento Box"
        ]
      },
      {
        "title": "Gamitin Portrait Modalidad para sa Mahaba Mga Komento",
        "description": "Hawakan ang telepono vertically kapag composing longer mga tugon para sa pinakamataas nagbabasa kalawakan sa itaas ang keyboard.",
        "keywords": [
          "Portrait Mode",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Manlalaro Kamalian Mga Mensahe o Unsupported Format Mga babala",
    "summary": "Resolve pagpapatugtog mga kamalian caused ng expired media stream tokens o sudden koneksyon drops.",
    "steps": [
      {
        "title": "Pindutin Subukan Muli naka-sa ang Manlalaro Kamalian Overlay",
        "description": "Pindutin I-reload sa ang gitna ng ang manlalaro sa request isang fresh, balido stream URL.",
        "keywords": [
          "Manlalaro Kamalian",
          "Reload"
        ]
      },
      {
        "title": "Pag-check-in Iyong Android Sistema Petsa & Oras",
        "description": "Isang out-ng-i-sync aparato orasan maaari cause HTTPS pag-stream sertipiko checks sa fail.",
        "keywords": [
          "Automatic Oras",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Fixing Delayed Push Mga Abiso para sa Bago Mga Mag-upload",
    "summary": "Ensure Android baterya optimization ay hindi putting KuroTube's background abiso listener sa sleep.",
    "steps": [
      {
        "title": "Itakda KuroTube Baterya Usage sa Unrestricted",
        "description": "Buksan Aparato Mga Setting > Apps > KuroTube > Baterya at piliin Unrestricted.",
        "keywords": [
          "Delayed Mga Abiso",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Payagan Background Datos Usage",
        "description": "I-verify sistema Datos Saver ay hindi nagba-block background network datos para sa KuroTube.",
        "keywords": [
          "Background Datos",
          "Push Abiso"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Sinusuri VPN, Proxy, at Pribado DNS Compatibility Habang Pag-stream",
    "summary": "Malayo VPN tunnels maaari bottleneck 60FPS pag-stream throughput o trigger extra seguridad mga hamon.",
    "steps": [
      {
        "title": "I-pause VPN Temporarily Habang Mabigat Buffering",
        "description": "Connect direkta sa pamamagitan ng iyong lokal ISP sa reach ang nearest mababa-latency CDN gilid server.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Gamitin Split Tunneling If VPN Ay Kinakailangan",
        "description": "Bypass KuroTube sa iyong VPN aplikasyon's Split Tunneling listahan so bidyo mga stream run at puno bilis.",
        "keywords": [
          "Split Tunneling",
          "Puno Speed"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Fixing Visual Glitches o UI Stutter naka-sa Older GPUs",
    "summary": "Optimize scrolling at animasyon smoothness naka-sa budget o older Android hardware.",
    "steps": [
      {
        "title": "I-on Naka-off Mascot Mga animasyon at Reduce Motion",
        "description": "Buksan Mga Setting > Appearance & Aplikasyon at huwag paganahin Tako Mascot Mga animasyon / Reduce Motion sa ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "I-update Android Sistema WebView mula sa I-maglaro Tindahan",
        "description": "Nag-a-i-update WebView installs ang pinakabago Chromium hardware pagbilis fixes.",
        "keywords": [
          "I-update WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering ang Aplikasyon If isang Blank Screen Appears naka-sa Navigation",
    "summary": "Gamitin ang built-sa I-reload pindutan o Kamalian Boundary recovery whenever isang pahina module fails sa i-load.",
    "steps": [
      {
        "title": "Pindutin I-reload naka-sa ang Recovery Overlay",
        "description": "Bawat tingnan ay pinoprotektahan ng isang ErrorBoundary offering Subukan Muli at Bumalik sa Tahanan recovery mga aksyon.",
        "keywords": [
          "Blank Screen",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Isara Aplikasyon mula sa Kamakailan Apps at Relaunch",
        "description": "Closing at reopening spawns isang fresh WebView renderer proseso.",
        "keywords": [
          "Fresh Renderer",
          "Kamakailan Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Pinakamababa Android OS Requirements at Aparato Specifications",
    "summary": "Pag-check-in iyan iyong telepono o tablet meets baseline requirements para sa makinis 60FPS pagpapatugtog, Boses Maghanap, at KuroMaiikling Bidyo.",
    "steps": [
      {
        "title": "I-verify Pinakamababa Android Bersyon (Android 7.0 / API 24)",
        "description": "KuroTube supports Android 7.0 Nougat at newer, kasama ang peak pagganap naka-sa Android 10 sa pamamagitan ng Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Ensure Adequate RAM at Libre Imbakan",
        "description": "hindi bababa sa 3 GB ng RAM at 500 MB ng libre imbakan ay inirerekomenda para sa caching at offline mga i-download.",
        "keywords": [
          "3 GB RAM",
          "Pinakamababa Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Screenshot Attachment Mga Mag-upload sa Sentro ng Tulong",
    "summary": "If isang screenshot fails sa attach naka-sa ang Makipag-ugnayan Kami form, i-verify ang larawan format at ang 5 MB payl laki limit.",
    "steps": [
      {
        "title": "Gamitin PNG, JPG, o WebP Larawan Formats",
        "description": "Avoid selecting RAW kamera mga payl o PDFs sa ang Sentro ng Tulong screenshot picker.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Limit"
        ]
      },
      {
        "title": "Resize o Crop Mga Larawan Larger Kaysa 5 MB",
        "description": "Pamantayan telepono screenshots ay typically 300 KB–2 MB; crop sa ang kaugnay lugar if oversized.",
        "keywords": [
          "Compress Larawan",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Gamit ang ang Android Bumalik Pindutan sa Dismiss Modals at Drawers",
    "summary": "Pagpindot ang Android Bumalik pindutan o gilid gesture cleanly exits fullscreen modalidad, closes buksan drawers, o navigates bumalik sa Tahanan.",
    "steps": [
      {
        "title": "Pindutin Bumalik Kapag sa Lumabas Fullscreen Bidyo",
        "description": "Habang panonood sa landscape fullscreen, isang bumalik gesture exits smoothly bumalik sa ang pamantayan panoorin pahina.",
        "keywords": [
          "Bumalik Pindutan",
          "Gesture Navigation"
        ]
      },
      {
        "title": "Pindutin Bumalik sa Bumalik sa ang Nakaraan Pahina",
        "description": "Sa-aplikasyon HashRouter navigation kasaysayan integrates seamlessly kasama ang Android's sistema Bumalik handling.",
        "keywords": [
          "HashRouter",
          "Bumalik Navigation"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Kabilang ang Kumpleto Diagnostic Impormasyon Kapag Contacting Suporta",
    "summary": "Tulong KuroKoponan mga inhinyero resolve bugs faster ng kabilang ang iyong aplikasyon bersyon, aparato model, at reproduction mga hakbang.",
    "steps": [
      {
        "title": "Pag-check-in Aplikasyon Bersyon sa Mga Setting > Tungkol",
        "description": "Tala ang KuroTube build numero (e.g., v1.1.8+Matatag.202611292200) at iyong Android telepono model.",
        "keywords": [
          "Diagnostic Impormasyon",
          "App Version"
        ]
      },
      {
        "title": "Submit Mga Detalye sa ang Makipag-ugnayan Kami Form",
        "description": "Describe ang mga hakbang leading itaas sa ang kamalian, ang eksakto kamalian text ipinapakita, at attach isang screenshot if available.",
        "keywords": [
          "Makipag-ugnayan Us",
          "Bug I-report"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Lokal Imbakan Database (IndexedDB)",
    "summary": "If lokal panoorin kasaysayan o bisita session datos fails sa i-save due sa imbakan corruption, safely re-initialize ang lokal database.",
    "steps": [
      {
        "title": "I-sync o Tala Mahalaga Mga item Una",
        "description": "If signed sa sa isang akawnt, iyong nai-sync datos nananatili preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Lokal Reset"
        ]
      },
      {
        "title": "Run Cache & Lokal Session Cleanup sa Mga Setting",
        "description": "Pumunta sa Mga Setting > Imbakan & Datos, piliin I-reset Lokal Cache, at relaunch ang aplikasyon.",
        "keywords": [
          "Reset Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Paano sa Kumuha Nagsimula at Navigate ang KuroTube Tahanan Pahina",
    "summary": "Isang mabilis gabay sa gamit ang ang navigation bar, instant maghanap, at ang Maiikling Bidyo, Mga Subscription, at Aklatan mga tab.",
    "steps": [
      {
        "title": "Piliin isang Nilalaman Zone naka-sa Tahanan",
        "description": "Gamitin kategorya mga tab tulad ng Anime, Donghua, Musika, o Paglalaro at ang nangunguna ng Tahanan sa salain ang feed sa tunay oras.",
        "keywords": [
          "tahanan",
          "navigation",
          "getting started",
          "zones"
        ]
      },
      {
        "title": "Gamitin ang \"?\" Keyboard Shortcut",
        "description": "Pindutin ang tanong mark (?) susi at anumang oras sa tingnan lahat manlalaro at navigation shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTube bilang isang Tahanan Screen Aplikasyon (PWA)",
    "summary": "I-install KuroTube sa iyong Android o desktop tahanan screen para sa isang fullscreen experience at offline mga i-download pag-access.",
    "steps": [
      {
        "title": "Pumunta sa Mga Setting -> Tulong & Patakaran -> Tungkol KuroTube",
        "description": "Pindutin ang I-install KuroTube Aplikasyon pindutan o gamitin ang I-install aykon sa iyong browser tirahan bar.",
        "keywords": [
          "pwa",
          "install",
          "app",
          "offline"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Kanal Mga Subscription at Pinakabago Feed Mga filter",
    "summary": "Organize iyong paborito mga kanal, ayusin ang pinakabago mga mag-upload, at import/export OPML subscription mga listahan.",
    "steps": [
      {
        "title": "Buksan ang Mga Subscription Menu",
        "description": "Pindutin ang Mga Subscription aykon sa navigation sa tingnan ang pinakabago releases exclusively mula sa mga kanal ikaw sundan.",
        "keywords": [
          "mga subscription",
          "mag-subscribe",
          "feed"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Pumunta sa Mga Setting -> Advanced -> Imbakan & Datos sa export o import OPML subscription mga listahan.",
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
    "title": "Nag-subscribe sa Pampubliko Kanal RSS 2.0 at Atom 1.0 Mga feed",
    "summary": "Bawat tagalikha kanal provides isang opisyal RSS/Atom feed kawing iyan awtomatikong excludes pribado at Vault mga bidyo.",
    "steps": [
      {
        "title": "Kopyahin ang RSS Kawing mula sa ang Kanal Propayl",
        "description": "Buksan isang tagalikha kanal pahina at piliin ang RSS / Atom Feed opsyon sa kopyahin ito sa isang panlabas feed reader.",
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Nagbabasa Panoorin Oras Statistics Charts (Araw, Lingguhan, Buwanan)",
    "summary": "Track kabuuang mga minuto pinanood, araw averages, at kategorya breakdowns sa pamamagitan ng Mga Setting -> Oras Management.",
    "steps": [
      {
        "title": "Piliin Araw, Linggo, o Buwan Saklaw",
        "description": "Pumunta sa Mga Setting -> 2) Oras Management at pindutin Araw, Linggo, o Buwan naka-sa ang Statistics Tsart kard.",
        "keywords": [
          "panoorin oras",
          "statistics",
          "tsart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Enabling Bedtime Mga paalala, Break Alerts, at Araw Maiikling Bidyo Mga limit",
    "summary": "Itakda isang bedtime paalala iskedyul (HH:MM), periodic break mga paalala, at isang araw Maiikling Bidyo feed limit kasama ang unlock PIN.",
    "steps": [
      {
        "title": "Configure Bedtime Mga oras at Break Interval",
        "description": "toggle naka-sa Bedtime Paalala at piliin simulan/tapusin mga oras. If ang Maiikling Bidyo limit ay reached, unlock ito kasama ang iyong Parental Kontrol PIN kapag pinagana.",
        "keywords": [
          "bedtime",
          "break",
          "shorts limit",
          "pin"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Differences Sa pagitan ng Aparato Master toggle, Gawin Hindi Disturb (DND), at Akawnt Seguridad",
    "summary": "Ang Master toggle manages aparato OS abiso pahintulot, habang Akawnt Seguridad Alerts manatili aktibo kahit kapag DND ay naka-sa.",
    "steps": [
      {
        "title": "Buksan Mga Setting -> 3) Mga Abiso",
        "description": "Pindutin ang nangunguna row sa pamahalaan OS mga pahintulot. Gamitin DND sa katahimikan regular mga abiso nang wala ang nagba-block critical akawnt seguridad alerts.",
        "keywords": [
          "mga abiso",
          "dnd",
          "seguridad",
          "permissions"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configuring Naka-iskedyul Digests at Tahimik Mga oras",
    "summary": "Bundle araw o lingguhan kanal alerts sa one smart digest at paganahin awtomatiko Tahimik Mga oras.",
    "steps": [
      {
        "title": "Paganahin Naka-iskedyul Digest & Kanal Mga panuntunan",
        "description": "Pumunta sa Mga Setting -> Mga Abiso -> Naka-iskedyul Digest o configure Tahimik Mga oras sa Advanced Mga Setting -> Mga Abiso.",
        "keywords": [
          "digest",
          "buod",
          "quiet mga oras"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Sino Maaari Komento, Tugon, at Ipadala Direktang Mensahes",
    "summary": "Restrict interactions sa Lahat o Sinundan Mga tagagamit Lang independently sa pamamagitan ng Mensahe Mga Setting.",
    "steps": [
      {
        "title": "Buksan ang Anti-Panliligalig Mga kontrol Submenu",
        "description": "Pumunta sa Mga Setting -> 4) Mensahe Mga Setting -> Anti-Panliligalig Alerts at configure bawat interaction grupo independently.",
        "keywords": [
          "anti-panliligalig",
          "mga komento",
          "dm",
          "i-block"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Managing Naka-i-block Mga keyword at Akawnt Blocklists",
    "summary": "Salain spam phrases awtomatikong, magdagdag pasadya naka-i-block mga salita, o maghanap at i-unblock mga akawnt mula sa iyong listahan ng naka-i-block.",
    "steps": [
      {
        "title": "Pamahalaan Mga keyword & Listahan ng naka-i-block",
        "description": "Sa Mensahe Mga Setting, buksan Pamahalaan Default Listahan ng naka-i-block Mga keyword sa i-edit mga filter o Listahan ng naka-i-block Management sa i-unblock mga akawnt.",
        "keywords": [
          "mga keyword",
          "spam",
          "listahan ng naka-block"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Enabling Accessibility Manlalaro, AAA Mataas Contrast, at AMOLED Modalidad",
    "summary": "Customize Mataas Contrast mga tema, font scaling hanggang sa 150%, 56px touch targets, at reduced motion.",
    "steps": [
      {
        "title": "Paganahin Accessibility Manlalaro & Tema Istudio",
        "description": "Pumunta sa Mga Setting -> 11) Accessibility o Advanced Mga Setting -> Ipakita & Tema sa customize contrast, font scale, at motion modalidad.",
        "keywords": [
          "accessibility",
          "mataas contrast",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Gamit ang Tunog Paglalarawan (AD), SDH Mga caption, at Mag-sign Wika Overlays",
    "summary": "Ang manlalaro supports background tunog ducking kapag AD ay aktibo, caption scaling, at isang mag-sign wika overlay bintana.",
    "steps": [
      {
        "title": "Configure Accessibility Track Mga Kagustuhan",
        "description": "Pumunta sa Mga Setting -> Advanced -> Mga subtitle & Accessibility Tracks sa prioritize SDH, Tunog Paglalarawan, at caption font laki.",
        "keywords": [
          "tunog paglalarawan",
          "sdh",
          "sign wika",
          "mga subtitle"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Bidyo Frames, Bidyo Loops, at Larawan Watermarks",
    "summary": "Capture PNG/WebP frames o hanggang sa 5-segundo bidyo loops kasama ang opsyonal watermarks at mabilis ibahagi suporta.",
    "steps": [
      {
        "title": "Configure Watermarks & Mabilis Ibahagi",
        "description": "Sa Mga Setting -> 5) Iba Mga Setting, piliin iyong Larawan Watermark position (Naka-off, Gitna, Ibaba Tama) bago capturing frames sa ang manlalaro.",
        "keywords": [
          "watermark",
          "capture",
          "screenshot",
          "clip"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Adding Timestamp Mga Tala, X-Ray Mga kard, at Oras Capsules",
    "summary": "I-bookmark susi bidyo moments kasama ang personal mga tala, mag-browse character trivia sa pamamagitan ng X-Ray, o iskedyul isang Oras Capsule.",
    "steps": [
      {
        "title": "Buksan ang Mga Tala o X-Ray Tab naka-sa ang Panoorin Pahina",
        "description": "Habang panonood isang bidyo, gamitin ang X-Ray & Mga Tala panel sa i-save timestamps o inspect kabanata trivia.",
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
    "title": "Natututo Japanese & Anime Mga Tuntunin kasama ang Mag-aral Modalidad",
    "summary": "Ipakita dual bilingual mga subtitle, repeat segments kasama ang A-B looping, at i-save bago vocabulary sa iyong mag-aral deck.",
    "steps": [
      {
        "title": "Buksan ang Mag-aral Modalidad Pahina (/mag-aral)",
        "description": "Piliin isang subtitled bidyo at paganahin dual subtitle ipakita at pangungusap looping.",
        "keywords": [
          "study",
          "natututo",
          "dual mga subtitle",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Tracking Serye Paglabas Mga iskedyul at Sumasali Bilog Mga komunidad",
    "summary": "Tingnan ang lingguhan kabanata paglabas kalendaryo at discuss ang pinakabago kabanata theories kasama ang tagahanga Circles.",
    "steps": [
      {
        "title": "Buksan Paglabas Kalendaryo & Circles Mga pahina",
        "description": "Gamitin ang Paglabas Kalendaryo menu sa paganahin anime/serye i-update mga paalala at ang Circles pahina para sa discussion mga silid.",
        "keywords": [
          "calendar",
          "serye",
          "circle",
          "komunidad"
        ]
      }
    ]
  }
};

export const filCatalogs = {
  "costumeThemeLabels": {
    "all": "Lahat Mga tema",
    "classic": "Classic & Iconic",
    "sports": "Sports Arena",
    "professions": "Professions",
    "fantasy": "Pantasiya & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Musika & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Hayop",
    "adventure": "Adventure & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-puti sailor cap kasama ang joyful dagat-breeze expression at kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive rosas ribbon kasama ang blushing idol gaze at blossom smile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor kasama ang pixel-optic stare at cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Limited seasonal pista mask kasama ang mischievous grin at lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted para sa Karagatan Sovereigns kasama ang regal serene mga mata."
    },
    "kuro_director": {
      "name": "Kuro Istudio Direktor",
      "description": "Istudio beret, clapperboard prop, at sharp creative direktor focus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, at bow tie."
    },
    "star_guardian": {
      "name": "Starlight Guardian Kuro",
      "description": "Celestial beret kasama ang glowing bituin salamin at magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing kasama ang fiery justice mga mata."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, at soccer bola handa para sa kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, at outstretched bola i-save."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee mga mata kasama ang whistle blown at dilaw/pula kard handa."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin kasama ang court headband at spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Astig wink beneath isang crisp araw visor habang swinging isang tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-mabilis badminton focus kasama ang sweatdrop at feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Tahanan Run Slugger",
      "description": "Cheeky slugger wink kasama ang batting cap at wooden tahanan-run bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce singsing warrior mga mata, banda-aid grit, padded headgear & pula boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts focus, puti-pula hachimaki, at championship ginto medal."
    },
    "swimmer_splash": {
      "name": "Karagatan Butterfly Swimmer",
      "description": "Cheerful splash mga mata sa likod tinted swim goggles at swim cap."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek isport visor, at energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet kasama ang tinted visor at checkered victory flag!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-bumalik shades, tropical lei collar, at maliwanag surfboard."
    },
    "skater_street": {
      "name": "Kalye Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, at kalye skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp single-mata aim kasama ang quiver collar at wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined mukha lifting isang mabigat steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze kasama ang crisp fencing foil at victory stance."
    },
    "master_chef": {
      "name": "Five-Star Master Chef",
      "description": "Masaya rosy smile sa ilalim isang matangkad puti chef toque habang whisking itaas soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker sumbrero, at magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Space Astronaut",
      "description": "Malapad starry mga mata sa loob isang gleaming kalawakan helmet holding isang laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Mabait reassuring smile kasama ang ulo-salamin reflector, stethoscope, at care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare sa ilalim dilaw rescue helmet kasama ang tubig hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol mga mata sa likod astig aviators, peaked cap, at whistle."
    },
    "pilot_sky": {
      "name": "Sky Captain Aviator",
      "description": "Dashing aviator goggles naka-sa flight cap kasama ang golden wing badge at compass."
    },
    "scholar_grad": {
      "name": "Nangunguna Honor Graduate",
      "description": "Studious bilog salamin, mortarboard cap, crimson tie, at stacked mga aklat."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic mga mata, velvet beret, at colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin kasama ang welding goggles, safety helmet, at wrench."
    },
    "photo_journalist": {
      "name": "Scoop Kamera Reporter",
      "description": "Alerto kamera-flash smile kasama ang pindutin cap at DSLR kamera handa."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin kasama ang makapal mustache at trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Star Wizard",
      "description": "Glowing mystical mga mata sa ilalim isang starry pointed sumbrero holding isang arcane wand."
    },
    "paladin_knight": {
      "name": "Pilak Crest Paladin",
      "description": "Noble determined mga mata sa likod steel helm crest kasama ang sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath kurba horned helmet at wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful mga mata beneath isang floating golden halo kasama ang healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin kasama ang cute crimson horns at glowing potion flask."
    },
    "potion_witch": {
      "name": "Hatinggabi Brew Witch",
      "description": "Sly pusa-i-gusto wink sa ilalim malapad witch sumbrero brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning isang buksan ancient spellbook ng glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic mga mata framed ng isang golden circlet at floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy mga mata, playful tongue blep, at twin-bell jester sumbrero!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit mga mata kasama ang fiery scarf at crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Puso-sparkling mga mata beneath isang pearlescent unicorn horn at bulaklak scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate grin kasama ang tricorne sumbrero, ginto trim, at shiny treasure coin!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused manlalaro mga mata kasama ang RGB neon headset at wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Frame Mecha Pilot",
      "description": "Zero-G combat gaze wearing isang V-fin mecha crest at tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon rosas kasama ang amazed buksan bibig."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digital pixel optics, twin cyber antennae, at floating holo tablet."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, cap, at retro console controller handa para sa mataas puntos."
    },
    "cyber_hacker": {
      "name": "Neon Grid Netrunner",
      "description": "Mysterious gabi-vision optics cracking firewalls naka-sa holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, at plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity mga mata, glowing antennae, at kalawakan orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching isang gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Star",
      "description": "Twin glowing neon cyber mga headphone kasama ang sparkling bituin idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze panonood oras bend sa pamamagitan ng isang golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze sa ilalim golden crescent kabuto at katana."
    },
    "shinobi_shadow": {
      "name": "Hatinggabi Anino Ninja",
      "description": "Sharp shinobi mga mata beneath metal headband protector at spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit mga mata kasama ang puti-pula fox ears at lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Astig half-lidded stoic stare shaded ng isang malapad bamboo kasa sumbrero."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting pista hype kasama ang twisted matsuri headband at twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, at painted folding tagahanga."
    },
    "onsen_relax": {
      "name": "Mainit Spring Onsen Tuwalya",
      "description": "Blissful steamed-out sleepy smile kasama ang folded puti tuwalya naka-sa ulo at matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing isang adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows nagdadala mabuti fortune kasama ang pista lantern."
    },
    "tengu_wind": {
      "name": "Bundok Tengu Spirit",
      "description": "Mischievous bundok spirit kasama ang pula oni mask charm at sacred hangin tagahanga."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, at fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Yugto Gitna Bituin Idol",
      "description": "Dazzling starlight mga mata, sparkling tiara, ribbon, at glowing konsiyerto mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink kasama ang bituin shades at blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy tibok-dropping smile wearing istudio DJ cans at holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise kasama ang conductor sumbrero, bow tie, at baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful sarado-mata expression nagpe-maglaro isang polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Hatinggabi Jazz Brass",
      "description": "Makinis soulful groove kasama ang madilim shades, beret, at golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fan Lightstick",
      "description": "Puso-mga mata idol supporter cheering loudly kasama ang glowing dual-kulay lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing puso out kasama ang puso-shaped salamin at wireless mikropono!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe sa ilalim cozy mga headphone kasama ang steaming kape mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, banda-aid cheek, spiked clip, at drumsticks."
    },
    "boba_lover": {
      "name": "Kayumanggi Asukal Boba Tagahanga",
      "description": "Cheeks puffed sipping pearl boba tsaa beneath isang adorable boba cup sumbrero!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Maligamgam delighted smile, berry beret, apron, at crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Sining Barista",
      "description": "Charming café wink kasama ang berde barista visor, apron, at latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Puso-filled mga mata decorating sweet pastries kasama ang cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Refreshed masaya blep licking isang towering double-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Gabi",
      "description": "Nasasabik cheesy grin holding isang mainit melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Calm tradisyonal na hospitality serving frothy Uji matcha tea."
    },
    "onigiri_picnic": {
      "name": "Umaga Picnic Onigiri",
      "description": "Rushing umaga toast-istilo cute bibig chomping isang seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Treat",
      "description": "Drooling masaya sparkle mga mata holding isang maligamgam golden isda-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka Takoyaki Flipper",
      "description": "Proud sizzling chef squint kasama ang frying pan flipping mainit octopus mga bola!"
    },
    "neko_black_cat": {
      "name": "Hatinggabi Neko Ears",
      "description": "Mischievous pusa-slit mga mata, whiskers, bell collar, at yarn bola laruan!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, at strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable mga mata sa loob isang bilog panda hoodie hugging isang cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Araw Froggy",
      "description": "Cheerful bilog frog hoodie keeping tuyo kasama ang isang giant berde dahon umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Nasasabik bouncy puppy mga mata sa loob isang fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Maligamgam Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, malambot freckles, at isang dripping jar ng honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Bilog cute penguin hood kasama ang taglamig scarf at squeaky dilaw rubber duck!"
    },
    "dino_chomp": {
      "name": "Little Chomp Dino",
      "description": "Fierce pa cute toothy dino rawr sa loob isang spiked berde dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity mga mata, twin bobble antennae, at sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Hatinggabi Bituin Pajamas",
      "description": "Cozy half-asleep smile kasama ang ulap sleep mask pushed itaas & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene sarado smile kasama ang isang fresh little berde dahon sprout atop ulo."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Niyebe goggles naka-sa isang fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting mga mata sa ilalim pith helmet peeking sa pamamagitan ng binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild Kanluran Sheriff Tako",
      "description": "Sly squinting standoff stare kasama ang malapad cowboy sumbrero at golden bituin badge!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly malapad-eyed underwater wonder kasama ang scuba mask at treasure coin!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin kasama ang straw araw sumbrero at fishing rod cast sa dagat!"
    },
    "santa_holiday": {
      "name": "Winter Santa Kuro",
      "description": "Jolly rosy-cheeked Santa smile kasama ang fluffy beard-mustache & regalo kahon!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying isang trick-o-treat bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming smile sa ilalim braided bulaklak crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Maligamgam snuggly wink sa isang knitted beanie clutching isang steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Hangin-kissed victory grin naka-sa mataas bundok summit kasama ang expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Gabi Camper",
      "description": "Awestruck mga mata panonood fireflies kasama ang maligamgam beanie at glowing lantern."
    },
    "aurora_voyager": {
      "name": "Aurora Ice Voyager",
      "description": "Dazzling prism crown-hood explorer holding isang radiant northern crystal orb!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Up sa 30 Virtual Coins/araw earn cap",
        "2 Danmaku mga kulay (Puti, Sky Asul)",
        "150-char komento limit"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtual Coins/araw earn cap",
        "3 Danmaku mga kulay + 300-char mga komento",
        "Unlocks Avatar Frames sa Kuro Tindahan"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtual Coins/araw earn cap",
        "4 Danmaku mga kulay + Neon Glow style",
        "500-char komento limit"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtual Coins/araw earn cap",
        "5 Danmaku mga kulay + Pixel Retro style",
        "800-char mga komento & extra Mascot outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtual Coins/araw earn cap",
        "6 Danmaku mga kulay + Sakura Gradient style",
        "1,200-char mga komento + Prestige badge aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtual Coins/araw earn cap",
        "Lahat 7 Danmaku mga kulay + Ginto Aurora style",
        "1,600-char mga komento + Lahat Kuro Tindahan tiers unlocked"
      ]
    },
    "6": {
      "name": "Karagatan Sovereign",
      "perks": [
        "Pinakamataas 400 Virtual Coins/araw earn cap",
        "Sovereign Lv6 Crown Badge & 2,000-char mga komento",
        "Exclusive Crown Aurora mascot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Araw 1",
    "2": "Araw 2",
    "3": "Araw 3 + Freeze",
    "4": "Araw 4",
    "5": "Araw 5",
    "6": "Araw 6",
    "7": "Araw 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Wave",
      "description": "Celebrate ang taglagas anime premiere pista kasama ang seasonal mga misyon at isang limited Sakura Wave badge!",
      "badgeText": "LIMITED Kaganapan"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Araw Harbor Pag-check-in",
      "description": "Kumpleto iyong araw pag-suriin-sa streak kapag ngayon."
    },
    "mis_daily_watch3": {
      "title": "Panoorin 3 Mga Bidyo",
      "description": "Panoorin 3 natatangi mga bidyo o Maiikling Bidyo ngayon."
    },
    "mis_daily_comment1": {
      "title": "Umalis isang Thoughtful Komento",
      "description": "Paskil hindi bababa sa 1 komento naka-sa anumang bidyo ngayon."
    },
    "mis_daily_share1": {
      "title": "Ibahagi isang Bidyo",
      "description": "Ibahagi 1 bidyo sa pamamagitan ng chat o kawing ngayon."
    },
    "mis_weekly_watch10": {
      "title": "Lingguhan Binge Explorer",
      "description": "Panoorin 10 mga bidyo habang ang kasalukuyan linggo."
    },
    "mis_weekly_comments5": {
      "title": "Lingguhan Komunidad Boses",
      "description": "Umalis 5 mga komento sa buong KuroTube ito linggo."
    },
    "mis_weekly_follow2": {
      "title": "Tuklasin Bago Mga Tagalikha",
      "description": "Sundan 2 mga kanal ito linggo."
    },
    "mis_once_first_follow": {
      "title": "Una Crew Ally",
      "description": "Sundan iyong una KuroTube tagalikha kanal."
    },
    "mis_once_first_upload": {
      "title": "Tagalikha Debut",
      "description": "Mag-upload iyong una bidyo o Maikli sa Istudio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Panoorin 5 mga bidyo habang ang Kuro Matsuri seasonal pista."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Una Splash",
      "description": "Panoorin iyong una bidyo."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Panoorin 10 mga bidyo kabuuang."
    },
    "ach_watch_25": {
      "title": "Serye Marathoner",
      "description": "Panoorin 25 mga bidyo kabuuang."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Panoorin 50 mga bidyo kabuuang."
    },
    "ach_min_30": {
      "title": "Half-Oras Diver",
      "description": "Accumulate 30 mga minuto pinanood."
    },
    "ach_min_120": {
      "title": "Deep Stream Voyager",
      "description": "Accumulate 120 mga minuto pinanood."
    },
    "ach_cmt_1": {
      "title": "Una Ripple",
      "description": "Paskil iyong una komento."
    },
    "ach_cmt_10": {
      "title": "Aktibo Commentator",
      "description": "Paskil 10 mga komento."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Paskil 30 mga komento."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Sundan 1 kanal."
    },
    "ach_follow_5": {
      "title": "Circle Supporter",
      "description": "Sundan 5 mga kanal."
    },
    "ach_follow_12": {
      "title": "Patron ng Mga Tagalikha",
      "description": "Sundan 12 mga kanal."
    },
    "ach_share_1": {
      "title": "Signal Flare",
      "description": "Ibahagi 1 bidyo."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Ibahagi 10 mga bidyo."
    },
    "ach_contrib_1": {
      "title": "Boses & Verse Ally",
      "description": "Ay maaaring 1 komunidad subtitle o dub inaprubahan."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "Ay maaaring 5 komunidad mga subtitle o dubs inaprubahan."
    },
    "ach_up_1": {
      "title": "Una Premiere",
      "description": "Mag-upload 1 bidyo sa Istudio."
    },
    "ach_up_5": {
      "title": "Rising Direktor",
      "description": "Mag-upload 5 mga bidyo."
    },
    "ach_up_15": {
      "title": "Istudio Legend",
      "description": "Mag-upload 15 mga bidyo."
    },
    "ach_like_5": {
      "title": "Spark ng Applause",
      "description": "Tanggapin 5 mga i-gusto naka-sa iyong mga bidyo."
    },
    "ach_like_25": {
      "title": "Crowd Paborito",
      "description": "Tanggapin 25 mga i-gusto naka-sa iyong mga bidyo."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Tanggapin 100 mga i-gusto naka-sa iyong mga bidyo."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Reach isang 3-araw pag-suriin-sa streak."
    },
    "ach_str_7": {
      "title": "Lingguhan Anchor",
      "description": "Reach isang 7-araw pag-suriin-sa streak."
    },
    "ach_str_14": {
      "title": "Unbroken Kasalukuyan",
      "description": "Reach isang 14-araw pag-suriin-sa streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Reach isang 30-araw pag-suriin-sa streak."
    },
    "ach_lvl_2": {
      "title": "Reef Promotion",
      "description": "Reach Antas 2 (Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Abyssal Ascension",
      "description": "Reach Antas 4 (Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Karagatan Sovereign",
      "description": "Reach Pinakamataas Antas 6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Claim 1 misyon gantimpala."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Claim 10 misyon mga gantimpala."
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
      "title": "Una Cosmetic",
      "description": "Sarili 1 cosmetic item mula sa Tindahan ni Kuro."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Magkaroon ng 5 cosmetic item."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Limited badge earned habang Kuro Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Frame",
      "description": "Glowing deep-dagat cyan border para sa iyong avatar."
    },
    "frame_sakura": {
      "name": "Sakura Blossom Frame",
      "description": "Malambot sakura rosas-indigo gradient avatar singsing."
    },
    "frame_cyber_gold": {
      "name": "Solar Sovereign Frame",
      "description": "Prestige golden cyber halo frame."
    },
    "frame_aurora": {
      "name": "Aurora Matrix Frame",
      "description": "Emerald at electric cyan aurora shimmer."
    },
    "theme_obsidian": {
      "name": "Obsidian Wave Tema",
      "description": "Crisp deep-asul accent backdrop naka-sa iyong propayl."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Tema",
      "description": "Cherry-blossom twilight kard accent."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Grid",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Adds crisp cyber glow sa paligid iyong flying danmaku."
    },
    "danmu_pixel_retro": {
      "name": "Pixel Arcade Danmaku",
      "description": "Sharp retro arcade bordered danmaku style."
    },
    "danmu_sakura_gradient": {
      "name": "Sakura Gradient Danmaku",
      "description": "Two-tono rosas-langit danmaku calligraphy."
    },
    "danmu_gold_aurora": {
      "name": "Ginto Aurora Danmaku",
      "description": "Prestigious radiant ginto danmaku istilo."
    },
    "pack_kuro_party": {
      "name": "Kuro Party Sticker Pack",
      "description": "Unlocks Salu-salo & Starlight komento mga sticker."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Chibi Stickers",
      "description": "Unlocks Blossom & Encore komento mga sticker."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects iyong araw pag-suriin-sa streak if ikaw miss 1 araw."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Pasadya Mascots",
      "subtitle": "Damit Tako sa 115 natatangi themed outfits & expressions.",
      "badge": "MASCOT"
    },
    "sticker_pack": {
      "title": "Sticker Packs",
      "subtitle": "110 expressive sticker packs para sa bidyo komento threads.",
      "badge": "STICKERS"
    },
    "consumable": {
      "title": "Utility Items",
      "subtitle": "125 streak shields, EXP elixirs & araw utility mga item.",
      "badge": "ITEMS"
    },
    "danmaku_style": {
      "title": "Danmaku Styles",
      "subtitle": "105 floating neon, retro & aurora danmaku styles.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Propayl Mga tema",
      "subtitle": "120 atmospheric propayl kard backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Avatar Frames",
      "subtitle": "105 radiant singsing borders para sa iyong propayl & leaderboard.",
      "badge": "FRAMES"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates panoorin at misyon EXP gain"
    },
    "coin_magnet": {
      "name": "Coin Magnet",
      "effect": "Draws bonus Virtual Mga Coins mula sa araw mga aktibidad"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces pag-suriin-sa momentum kasama ang Ember init"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes mabuhay komento visibility sa kahabaan ng bidyo mga stream"
    },
    "upload_turbo": {
      "name": "Tagalikha Turbo",
      "effect": "Supercharges Istudio paglabas mga gantimpala naka-sa premieres"
    },
    "premiere_pass": {
      "name": "Premiere Ticket",
      "effect": "Grants harap-row premiere excitement sa mabuhay mga silid"
    },
    "live_beacon": {
      "name": "Yugto Beacon",
      "effect": "Broadcasts energetic mabuhay suporta ripples sa mga host"
    },
    "quest_scroll": {
      "name": "Quest Scroll",
      "effect": "Unlocks crisp guidance mga tala para sa araw mga gawain"
    },
    "badge_polish": {
      "name": "Crest Polish",
      "effect": "Adds ceremonial luster sa showcased propayl mga badge"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor pag-suriin-ins laban sa delays"
    },
    "echo_amp": {
      "name": "Acoustic Amp",
      "effect": "Mga tono soundtrack clarity vibes sa loob nakikinig mga silid"
    },
    "archive_key": {
      "name": "Vault Key",
      "effect": "Nagbubukas curated collector vaults para sa seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates bihira oceanic fortune sa buong gantimpala chests"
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
      "duration": "4h i-block"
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
      "duration": "1 puno araw"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 mga araw"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 mga araw"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 mga araw"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} ng +{powerPct}% sa buong isang {duration}.",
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
      "name": "Starburst Ginto",
      "phrase": "ENCORE MAX"
    },
    "mech": {
      "name": "Mecha HUD",
      "phrase": "UNIT-01 Handa"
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
      "desc": "Malinis mataas-contrast pill glide para sa"
    },
    "surge": {
      "name": "Surge",
      "desc": "Crisp energized border streak tuned para sa"
    },
    "wave": {
      "name": "Wave",
      "desc": "Silky dual-tono karagatan sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic bilis-linya trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant gitna-bloom badge amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged mabuhay commentary banner sa"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Luminous pista ribbon calligraphy sa"
    },
    "flash": {
      "name": "Flash",
      "desc": "Strobe-sharp premiere highlight capsule sa"
    },
    "drift": {
      "name": "Drift",
      "desc": "Atmospheric sinehan marquee frame crafted sa"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura broadcast nameplate sa"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower} aura tipograpiya.",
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
      "name": "Encore Yugto",
      "chips": [
        "Encore!",
        "Spot!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Sync!",
        "Ping!",
        "Boost!"
      ]
    },
    "kotatsu": {
      "name": "Winter Kotatsu",
      "chips": [
        "Cozy!",
        "Snug!",
        "Maligamgam!"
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
        "Hi!"
      ],
      "desc": "Unlocks animated komento chips para sa ang"
    },
    "moods": {
      "name": "Araw Moods",
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": "Everyday manonood mga reaksyon inspired ng"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Cute three-badge collector sticker sheet sa"
    },
    "party": {
      "name": "Panoorin Salu-salo",
      "editionWords": [
        "Popcorn",
        "Panoorin",
        "Join!"
      ],
      "desc": "Premiere & panoorin-magkasama cheers featuring"
    },
    "emotes": {
      "name": "Live Emotes",
      "editionWords": [
        "Live!",
        "Chat",
        "Echo"
      ],
      "desc": "Crisp mabuhay-chat istilo reaksyon stamps para sa"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized tagalikha approval mga badge crafted para sa"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": "Mataas-enerhiya fandom suporta mga sticker mula sa"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "Collector encore edition komento mga sticker para sa"
    },
    "deluxe": {
      "name": "Deluxe Box",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signature foil-trimmed deluxe sticker kit ng"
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
      "hue": "crystalline ice asul"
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
      "hue": "ruby & lacquer ginto"
    },
    "coral": {
      "name": "Coral Lagoon",
      "hue": "reef peach-teal"
    },
    "prism": {
      "name": "Prism Spectrum",
      "hue": "tri-banda optic rainbow"
    },
    "midnight": {
      "name": "Moonlit Indigo",
      "hue": "hatinggabi sapphire tide"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Crest",
      "desc": "Sculpted emblem singsing crafted kasama ang"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-track orbital bezel layered sa"
    },
    "prism": {
      "name": "Prism",
      "desc": "Refractive crystal-cut border radiating"
    },
    "halo": {
      "name": "Halo",
      "desc": "Malambot-diffused luminous halo glazed sa"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Swirling deep-kasalukuyan rim spinning kasama ang"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Fine artisan filigree trim inlaid kasama ang"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon ring pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice banda woven mula sa"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil singsing sealed sa"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem frame forged kasama ang"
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
      "name": "Kagero Yugto",
      "region": "istudio synth spotlights"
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
      "region": "hatinggabi rooftop constellations"
    },
    "bamboo": {
      "name": "Bamboo Mist",
      "region": "tranquil jade gubat mist"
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
      "region": "faceted madilim basalt chambers"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "maligamgam paglubog ng araw amber glow"
    },
    "midnight": {
      "name": "Hatinggabi",
      "mood": "calm hatinggabi azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald sky ribbons"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "crisp malapad-screen bukang-liwayway gradient"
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
      "mood": "spectrum-split maliwanag refraction"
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
  "themeItemDescTemplate": "Propayl backdrop blending {region} kasama ang {mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Bukang-liwayway • Una hakbang ng iyong lingguhan streak",
    "2": "Buksan Langit Meadow • Araw coin & EXP boost",
    "3": "Arctic Glacier • Araw 3 coin & EXP gantimpala",
    "4": "Prism Lens Lab • Escalating Virtual Coin gantimpala",
    "5": "Holo Symphony Yugto • Tagalikha & manonood EXP boost",
    "6": "Aurora Gabi Horizon • One hakbang mula sa Grand Araw",
    "7": "Karagatan Aurora • Grand Gantimpala +90 Mga Coins & +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Buksan surf mga tubig ng ang nagsisimula horizon",
    "1": "Exploring maliwanag skies kasama ang iyong crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving deep sa crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical star chamber",
    "6": "Karagatan Sovereign beneath ang Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Crisp deep-dagat cyan crest glow",
    "frame_sakura": "Soft twilight blossom ring",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Deep obsidian glacial asul kard",
    "theme_sakura_night": "Violet nightfall horizon tema",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku style",
    "danmu_sakura_gradient": "Smooth blossom-to-sky danmaku calligraphy",
    "danmu_gold_aurora": "Radiant ginto aura sa ibabaw polar skies",
    "pack_kuro_party": "Cheerful salu-salo mga sticker para sa mga komento",
    "pack_sakura_chibi": "Pista chibi mga sticker para sa mga komento",
    "outfit_sailor_cap": "Handa sa sail sa buong buksan mga tubig",
    "outfit_sakura_bow": "Autumn blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics mula sa Vektor Lab",
    "outfit_oni_mask": "Limited Kuro Matsuri stage mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial shield nagpoprotekta iyong araw streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing avatar border",
    "profile_theme": "Propayl kard scene tema",
    "danmaku_style": "Live Danmaku text effect",
    "sticker_pack": "Komunidad komento sticker pack",
    "mascot_outfit": "Exclusive Kuro mascot accessory",
    "default": "Araw progression utility item"
  }
};

export const filServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace sa unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "Mataas-enerhiya aksyon at momentum"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Deep trabaho at steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Maligamgam, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt mga kuwento at gumalaw arcs"
    },
    "funny": {
      "label": "Nakakatawa",
      "tagline": "Lighthearted comedy at laughs"
    },
    "dark": {
      "label": "Madilim",
      "tagline": "Mystery, thriller, at huli-gabi intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, agham, at deep dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Umaga",
    "midday": "Midday Discovery",
    "evening": "Gabi Unwind",
    "night": "Huli Gabi"
  },
  "xrayCategories": {
    "character": "Character",
    "voice_actor": "Boses Aktor",
    "music_track": "Musika Track",
    "location": "Location",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "Mataas Contrast Madilim",
    "high_contrast_yellow": "Mataas Contrast Dilaw",
    "light_box": "Maliwanag Kahon",
    "default": "Default"
  },
  "duetSupport": {
    "noMediaDevices": "Ito browser gumagawa hindi expose kamera/mikropono capture (getUserMedia).",
    "noMediaRecorder": "Ito browser gumagawa hindi suporta MediaRecorder para sa duet nag-record.",
    "noCaptureStream": "Ito browser gumagawa hindi suporta canvas.captureStream para sa duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "Ikaw hindi maaari interact kasama ang ito tagalikha dahil iyong akawnt ay naka-sa kanilang listahan ng naka-i-block.",
    "mentionDisabled": "Ito tagagamit ay maaaring pinagana One-pindutin Anti-Panliligalig at ay hindi tumatanngap @ mentions.",
    "oneClickFollowedOnly": "Pinoprotektahan ng One-pindutin Anti-Panliligalig (sinundan mga akawnt lang).",
    "disabledAll": "Ito tagagamit ay maaaring hindi pinagana ito interaction sa kanilang Mensahe Mga Setting.",
    "followedOnly": "Pinaghigpitan sa mga akawnt sinundan ng ito tagagamit (Anti-Panliligalig setting)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys require isang secure HTTPS o localhost origin.",
      "unsupported": "WebAuthn ay hindi available sa ito WebView o browser.",
      "supported": "WebAuthn Passkeys ay supported naka-sa ito aparato."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Susi Kasalukuyan (Lokal Kliyente Runtime)",
      "localLabel": "Lokal-Lamang IndexedDB Modalidad; Hindi Server Aplikasyon Pag-check-in Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_SITE_SUSI ay configured, habang aktibo persistence runs sa lokal IndexedDB nang wala ang isang remote Firebase server enforcement endpoint.",
      "localDetail": "KuroTube runs sa lokal IndexedDB / WebView modalidad; Firebase Aplikasyon Pag-check-in tokens ay hindi server-enforced dito."
    },
    "checkup": {
      "passwordTitle": "Password Credential",
      "passwordDescHasPwd": "Akawnt password ay pinoprotektahan kasama ang PBKDF2 SHA-256.",
      "passwordDescGoogle": "Akawnt signs sa sa pamamagitan ng Google nang wala ang isang lokal password.",
      "passwordVerified": "Na-i-verify",
      "passwordReview": "Review",
      "mfaTitle": "Two-Hakbang Beripikasyon (TOTP / Passkey)",
      "mfaDesc": "Protects mag-sign-sa at sensitive mga aksyon kasama ang 6-digit codes o isang aparato Passkey.",
      "statusEnabled": "Pinagana",
      "statusDisabled": "Hindi Pinagana",
      "recoveryTitle": "Backup Recovery Codes",
      "recoveryDesc": "Panatilihin single-gamitin backup codes sa case iyong authenticator ay lost.",
      "recoveryRemaining": "{count} Remaining",
      "sessionsTitle": "Aktibo Session Hygiene",
      "sessionsDesc": "Revoke stale o unfamiliar mga aparato hindi ginamit sa sa ibabaw 30 mga araw.",
      "sessionsClean": "Malinis",
      "sessionsStale": "{count} Stale",
      "appLockTitle": "Lokal Aplikasyon Kandado (PIN)",
      "appLockDesc": "Mga kandado ang aplikasyon screen kapag backgrounded o pagkatapos inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Buksan 3D Sinehan, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Sessions, OST & Acoustic Performances",
    "demo_ch_3": "4K Wildlife, Aurora Borealis & Space Docs",
    "demo_ch_4": "4K UHD, 240 FPS Mabagal-Mo & Precision Motion Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Mga paglalakbay & Mundo Docs"
  }
};

export const filAnalytics = {
  "cards": {
    "geography": {
      "title": "Geography",
      "subtitle": "Ibahagi ng mga manonood ng region",
      "expandLabel": "Tingnan lahat mga bansa",
      "collapseLabel": "Ipakita fewer mga bansa",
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
      "label": "Antigua at Barbuda"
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
      "label": "Bosnia at Herzegovina"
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
      "label": "Sentral African Republic"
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
      "label": "Democratic Republic ng ang Congo"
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
      "label": "Federated Mga estado ng Micronesia"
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
      "label": "Holy Makita"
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
      "label": "New Zealand"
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
      "label": "Hilaga Korea"
   },
   "mk": {
      "label": "Hilaga Macedonia"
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
      "label": "Papua New Guinea"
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
      "label": "Republic ng ang Congo"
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
      "label": "Saint Kitts at Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent at ang Grenadines"
   },
   "ws": {
      "label": "Samoa"
   },
   "sm": {
      "label": "San Marino"
   },
   "st": {
      "label": "Sao Tome at Principe"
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
      "label": "Timog Africa"
   },
   "kr": {
      "label": "Timog Korea"
   },
   "ss": {
      "label": "Timog Sudan"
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
      "label": "Trinidad at Tobago"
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
          "label": "Iba mga bansa"
        }
      },
      "expandedRows": {
        "my": "Malaysia",
        "ph": "Philippines",
        "gb": "United Kingdom",
        "kr": "Timog Korea"
      }
    },
    "gender": {
      "title": "Kasarian",
      "subtitle": "Manonood kasarian distribution",
      "rows": {
        "male": {
          "label": "Male"
        },
        "female": {
          "label": "Female"
        },
        "user_specified": {
          "label": "Tagagamit-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "Paano Mga manonood Hanapin Ito Kanal",
      "subtitle": "Primary traffic acquisition sources",
      "rows": {
        "yt_search": {
          "label": "YouTube Maghanap"
        },
        "suggested": {
          "label": "Suggested Mga Bidyo"
        },
        "browse": {
          "label": "Mag-browse Mga feature"
        },
        "external": {
          "label": "External Sources"
        },
        "channel_pages": {
          "label": "Kanal Mga pahina"
        },
        "playlists": {
          "label": "Mga Listahan ng Pagtugtog"
        },
        "notifications": {
          "label": "Mga Abiso"
        },
        "other_sources": {
          "label": "Iba Sources"
        }
      }
    },
    "device_type": {
      "title": "Aparato I-type",
      "subtitle": "Mga Aparato ginamit sa panoorin iyong kanal",
      "rows": {
        "phone": {
          "label": "Telepono"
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
      "subtitle": "Manonood panahon grupo breakdown",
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
      "title": "Nangunguna Subtitle/CC Languages",
      "subtitle": "Pinaka frequently pinagana caption tracks",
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
          "label": "New Zealand Mag-sign Wika"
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
          "label": "Zimbabwean Mag-sign Wika"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Iba Languages"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Tagasunod Panoorin Oras",
      "subtitle": "Panoorin oras split ng sundan katayuan",
      "rows": {
        "subscribed": {
          "label": "Sinusundan"
        },
        "not_subscribed": {
          "label": "Hindi sinusundan"
        }
      }
    },
    "returning_vs_new": {
      "title": "Bumabalik vs. Bago Mga manonood",
      "subtitle": "Loyal manonood retention vs. bago reach",
      "rows": {
        "returning": {
          "label": "Bumabalik Mga manonood"
        },
        "new": {
          "label": "Bago Mga manonood"
        }
      }
    },
    "viewer_activity": {
      "title": "Manonood Aktibidad",
      "subtitle": "Relative araw aktibidad index (0–100 scale)",
      "peakBadge": "Peak: Sabado (96)",
      "rows": {
        "mon": {
          "label": "Lunes",
          "shortLabel": "Mon"
        },
        "tue": {
          "label": "Martes",
          "shortLabel": "Tue"
        },
        "wed": {
          "label": "Miyerkules",
          "shortLabel": "Wed"
        },
        "thu": {
          "label": "Huwebes",
          "shortLabel": "Thu"
        },
        "fri": {
          "label": "Biyernes",
          "shortLabel": "Fri"
        },
        "sat": {
          "label": "Sabado",
          "shortLabel": "Sat"
        },
        "sun": {
          "label": "Linggo",
          "shortLabel": "Sun"
        }
      }
    },
    "active_hours": {
      "title": "Pinaka Aktibo Viewing Mga oras",
      "subtitle": "Relative viewing density index per 4-oras i-block",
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
      "title": "Manonood Interests",
      "subtitle": "Pinaka sikat nilalaman mga kategorya kabilang sa mga manonood",
      "rows": {
        "gaming": {
          "label": "Paglalaro"
        },
        "technology": {
          "label": "Teknolohiya"
        },
        "entertainment": {
          "label": "Entertainment"
        },
        "animation": {
          "label": "Animasyon"
        },
        "music": {
          "label": "Musika"
        },
        "education": {
          "label": "Education"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Systems",
      "subtitle": "Mga Platform na ginamit sa mga manonood session",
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
          "label": "Iba"
        }
      }
    },
    "average_duration": {
      "title": "Average Viewing Tagal",
      "subtitle": "Distribution ng manonood session mga haba",
      "peakBadge": "Sweet spot: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Sa ilalim 1 minuto",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 mga minuto",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 mga minuto",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 mga minuto",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 mga minuto",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Sa ibabaw 20 mga minuto",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Viewing Frequency",
      "subtitle": "Paano madalas mga manonood bumalik sa panoorin",
      "rows": {
        "daily": {
          "label": "Araw"
        },
        "several_week": {
          "label": "Several mga oras isang linggo"
        },
        "weekly": {
          "label": "Lingguhan"
        },
        "several_month": {
          "label": "Several mga oras isang buwan"
        },
        "rarely": {
          "label": "Bihira"
        }
      }
    },
    "content_discovery": {
      "title": "Nilalaman Discovery",
      "subtitle": "Paano mga manonood tuklasin individual mga bidyo",
      "rows": {
        "search_results": {
          "label": "Maghanap Mga resulta"
        },
        "recommendations": {
          "label": "Mga Rekomendasyon"
        },
        "home_feed": {
          "label": "Tahanan Feed"
        },
        "shared_links": {
          "label": "Ibinahagi Mga kawing"
        },
        "disc_playlists": {
          "label": "Mga Listahan ng Pagtugtog"
        },
        "channel_profile": {
          "label": "Kanal Propayl"
        }
      }
    },
    "audience_engagement": {
      "title": "Audience Engagement",
      "subtitle": "Breakdown ng manonood interaction mga aksyon",
      "rows": {
        "likes": {
          "label": "Mga I-gusto"
        },
        "comments": {
          "label": "Mga Komento"
        },
        "shares": {
          "label": "Mga Pagbabahagi"
        },
        "playlist_saves": {
          "label": "Listahan ng Pagtugtog Saves"
        },
        "other_interactions": {
          "label": "Iba Mga Interaksiyon"
        }
      }
    },
    "location_type": {
      "title": "Manonood Lokasyon I-type",
      "subtitle": "Geographical kapaligiran ng mga manonood",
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
      "title": "Manonood Wika",
      "subtitle": "Primary spoken/pinili wika (independent ng mga caption)",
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
          "label": "New Zealand Mag-sign Wika"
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
          "label": "Zimbabwean Mag-sign Wika"
     },
     "lang_zu": {
          "label": "Zulu"
     },
        "lang_other": {
          "label": "Iba"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Peak: {label} ({value})",
  "peakHourBadgeTemplate": "Peak: {range}"
};

export const filUi = {
  onboardingInterests: {
    Anime: "Seasonal Anime",
    Gaming: "Paglalaro & Esports",
    Music: "Musika & J-Pop",
    VTuber: "Virtual YouTuber",
    Tech: "Tech & Coding",
    Art: "Illustration & Disenyo",
    Cosplay: "Cosplay & Mga Kaganapan",
    Tutorial: "Tips & Tutorials",
  },
  channelVideoFilters: {
    latest: "Pinakabago",
    popular: "Sikat",
    oldest: "Pinakaluma",
    public: "Pampubliko",
    private: "Pribado",
  },
  badgeRarityLabels: {
    common: "Karaniwan",
    rare: "Bihira",
    epic: "Epic",
    legendary: "Legendary",
    limited: "Limited",
  },
  profileMascotAvatars: {
    cheerful: "Cheerful Tako",
    gamer: "Gamer Tako",
    music: "Musika Tako",
    artist: "Artista Tako",
    idol: "Idol Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "Pangkalahatan",
    playback: "Manlalaro & Danmaku",
    accessibility: "Mga subtitle & UI",
    bug: "Bug & Crash",
    feature: "Feature Suggestion",
    safety: "Safety & Privacy",
  },
  postComposer: {
    vibes: {
      update: "I-update",
      sakuga: "Sakuga",
      music: "Musika",
      discussion: "Discussion",
      bts: "Sa likod ang Scenes",
    },
    templates: {
      release: {
        label: "Paglabas Announcement",
        text: "Ang pinakabago kabanata ay out ngayon! Alin scene ibinigay ikaw chills ang pinaka? #newrelease #anime",
      },
      tanya: {
        label: "Magtanong Mga tagahanga",
        text: "Sino gets iyong boto para sa pinakamahusay moment o character ito linggo? Ibahagi iyong mga kaisipan sa ang mga komento! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Frame-ng-frame animasyon breakdown ng aming paborito climax scene. Ang motion detalye ay unreal! #sakuga",
      },
      bts: {
        label: "Sa likod ang Scenes",
        text: "Isang sneak peek ng ito linggo’s production proseso bago heading sa final render! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Kinumpirma",
      estimated: "Estimated",
      unsupported: "Unsupported",
    },
    severity: {
      critical: "Critical (Blocks Publish)",
      warning: "Babala (Dismissible)",
      informational: "Informational",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Horizontal Cinematic Opener",
    clip_synth_session: "Synth & Mabuhay Istudio Tunog Session",
    clip_elephants_reel: "Mecha Animasyon & 3D Render Reel",
    clip_sakura_concert: "Kuro Matsuri Gabi Pista Highlight",
    clip_glacier_expedition: "Karagatan & Arctic Pole Dokumentaryo",
    clip_vertical_short: "KuroTube Patayo Maiikling Bidyo Clip",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60FPS Fractal Cube Shader Simulation",
    clip_ocean_splash: "120FPS Karagatan Alon Mabagal Motion",
    clip_short_cosplay: "KuroTube Character Costume Teaser",
    clip_bbb_nest: "Classic Umaga Animasyon Cutscene",
    clip_kangaroo_wild: "Australian Wildlife & Nature Clip",
  },
  studioPostingPicks: {
    pick_1: "Kuro Matsuri Festival",
    pick_2: "Istudio Animasyon Clip",
    pick_3: "Sakura Maikli Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "Hindi Backdrop",
      stage_sakura: "Pista Yugto",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Endless buffering",
    playback_stuttering: "Pagpapatugtog stuttering",
    page_hijacking: "Pahina hijacking",
    progress_not_working: "Pag-unlad bar hindi gumagana",
    black_screen: "Itim screen",
    av_out_of_sync: "Tunog/bidyo out ng i-sync",
    danmu_not_displayed: "Danmu hindi ipinapakita",
    poor_quality: "Mahirap bidyo kalidad",
  },
  reportReasons: {
    spam: "Spam o misleading nilalaman",
    copyright: "Karapatang-ari infringement / re-pag-mag-upload",
    harassment: "Ayaw speech o panliligalig",
    inappropriate: "Matanda nilalaman / explicit violence",
    other: "Iba",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Nakakatawa",
    amazed: "Amazed",
    moved: "Moved",
    love: "Pagmamahal",
    awesome: "Astig",
  },
  channelTabs: {
    home: "Tahanan",
    video: "Mga Bidyo",
    short: "Maiikling Bidyo",
    live: "Live",
    playlist: "Mga Listahan ng Pagtugtog",
    posts: "Mga paskil",
  },
  downloadFilterTabs: {
    all: "Lahat",
    anime: "Anime",
    original: "Originals",
    mv: "MV & Musika",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtitle",
      "60FPS": "60FPS",
      Download: "I-pag-i-download",
      PiP: "PiP",
      Account: "Akawnt",
    },
    categories: {
      "Account" : "Akawnt & Propayl",
      "Watching videos": "Pagpapatugtog & 60FPS",
      "Uploading videos": "Istudio ng Tagalikha",
      "Comments" : "Mga Komento & Danmaku",
      "Security & privacy": "Seguridad & Privacy",
      "Technical issues": "Bugs & Technical",
      " Other" : "Iba",
    },
    topicSettingsMap: {
      "Video Playback": "Pagpapatugtog Mga Setting",
      "Accessibility & Display": "Accessibility Mga Setting",
      "Library & Offline": "I-pag-i-download Mga Setting",
      "Notifications & Digest": "Abiso Mga Setting",
      "Security & Privacy": "Seguridad & Privacy",
      "Anti-Harassment & Safety": "Komento Safety",
      "Time Management & Wellbeing": "Digital Wellbeing",
      "Interaction & Community": "Interaction Mga Setting",
      "Account & Profile": "Akawnt Mga Setting",
      "Subscriptions & Feed": "Feed Mga Setting",
      "Creator Studio": "Buksan Istudio ng Tagalikha",
      "KuroShorts" : "Buksan KuroMaiikling Bidyo",
      "Technical Support": "Tulong & Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Inirerekomenda",
    popular: "Sikat",
    latest: "Pinakabago",
    following: "Sinusundan",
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
    all: "Lahat",
    comments: "Mga Komento",
    mentions: "Mentions",
    subscriptions: "Sinusundan",
  },
  rewardsTabs: {
    overview: "Pag-check-in",
    missions: "Mga misyon",
    badges: "Mga badge",
  },
  seriesWatchlistLabels: {
    watching: "Panonood",
    plan_to_watch: "Plano sa Panoorin",
    completed: "Nakumpleto",
    dropped: "Dropped",
  },
  settingsRootSections: {
    account: "Akawnt & Wellbeing",
    alerts: "Mga Abiso & Messaging",
    preferences: "Mga Kagustuhan & Pagpapatugtog",
    support: "Suporta & Mga patakaran",
  },
  shopPage: {
    categories: {
      all: "Lahat",
      mascot_outfit: "Outfits",
      avatar_frame: "Frames",
      profile_theme: "Themes",
      danmaku_style: "Danmaku",
      sticker_pack: "Stickers",
      consumable: "Utility Items",
    },
    sortOptions: {
      featured: "Itinampok",
      price_asc: "Mababa Presyo",
      price_desc: "Mataas Presyo",
      rarity: "Nangunguna Rarity",
    },
    mascotExpressions: {
      happy: "Masaya",
      excited: "Nasasabik",
      angry: "Galit",
      sad: "Malungkot",
      love: "Pagmamahal",
      winking: "Wink",
      surprised: "Shocked",
      scared: "Scared",
      sleeping: "Sleepy",
      "thumbs-up": "Nice",
      costume: "Default",
    },
    frameBackdrops: {
      void: "Madilim",
      ocean: "Karagatan",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Bidyo stuttering / buffering",
    audioSync: "Tunog out ng i-sync",
    blurry: "Malabo bidyo kalidad",
    subtitles: "Mismatched mga subtitle",
    buttons: "Mga pindutan hindi responding",
    layout: "Screen layout issue",
  },
} as const;

export const filSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Na-pag-mag-upload: Malaki Buck Bunny 4K 60fps — Blender Bukas-Source Animated Pelikula.",
      timeAgo: "16 mga oras nakalipas",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Na-pag-mag-upload: Mabilis Motion Pagsubok 240 FPS & Native 120 FPS Benchmark.",
      timeAgo: "5 mga oras nakalipas",
    },
    n3: {
      author: "Para sa Ikaw",
      title: "Para sa Ikaw",
      message: "Aurora Borealis Oras-Lapse — Northern Mga liwanag Berde Langit 1080p",
      timeAgo: "35 mins nakalipas",
    },
    n4: {
      author: "Para sa Ikaw",
      title: "Para sa Ikaw",
      message: "Hyperbubble — Isang Synthesizer para sa Christmas [Opisyal MV HD]",
      timeAgo: "7 mga oras nakalipas",
    },
    n5: {
      author: "Ikaw natanggap 6 mga i-gusto",
      title: "Ikaw natanggap 6 mga i-gusto",
      message: "\"Ang 60 FPS animasyon detalye ay super crisp!\" naka-sa Malaki Buck Bunny 4K",
      timeAgo: "2 mga oras nakalipas",
    },
    n6: {
      author: "KuroTube Sistema",
      title: "KuroTube I-update v1.1.7",
      message: "4K & 240 FPS bidyo catalog at multi-bintana suporta ay ngayon aktibo!",
      timeAgo: "4 mga oras nakalipas",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Tumugon sa iyong komento: \"Totally agree, ang Spring gubat scene ay stunning!\"",
      timeAgo: "1 araw nakalipas",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned ikaw sa isang komento: \"@takokuro suriin out ito 240 FPS demo\"",
      timeAgo: "2 mga araw nakalipas",
    },
    welcome: {
      senderName: "KuroTube Sistema",
      title: "Maligayang Pagdating sa KuroTube!",
      message: "Iyong tagalikha akawnt ay handa. Tuklasin propayl mga feature, analytics, at mag-upload iyong pinakamahusay trabaho.",
    },
  },
  simulatedNotifications: {
    justNow: "Lang ngayon",
    uploadSintel: "Na-pag-mag-upload: Sintel 1080p Blender Buksan Pelikula Review!",
    mentionFractal: "Mentioned ikaw sa isang komento: \"@takokuro suriin out ito bago 4K 50fps fractal!\"",
    premiereWildlife: "Nagsimula 4K 60FPS Premiere: Mundo Wildlife Dokumentaryo",
    likedSynth: "Nagustuhan iyong komento: \"Hyperbubble analog synth mga tunog kamangha-mangha\"",
  },
  relativeTime: {
    justNow: "Lang ngayon",
    yesterday: "Kahapon",
    lastWeek: "Huli linggo",
    lastMonth: "Huli buwan",
    today: "Ngayon",
    secondsAgo: "{count}s nakalipas",
    minutesAgo: "{count} mins nakalipas",
    hoursAgo: "{count} mga oras nakalipas",
    daysAgo: "{count} mga araw nakalipas",
    weeksAgo: "{count} mga linggo nakalipas",
    monthsAgo: "{count} mga buwan nakalipas",
    yearsAgo: "{count} mga taon nakalipas",
  },
  notificationDigest: {
    forYou: "Para sa Ikaw",
    receivedLikes: "Ikaw natanggap {count} mga i-gusto",
    dailyDigest: "Araw Digest",
    weeklyDigest: "Lingguhan Digest",
    digestSummary: "Digest Buod",
    digestSuffix: "Digest",
    digestCount: "{cadence} Digest: {count} mga i-update",
    updatesFromChannels: "{count} mga i-update mula sa {channels} mga kanal ({cadence}).",
    noNewUpdates: "Hindi bago mga i-update para sa {cadence} digest ({period}).",
    uploadedPrefix: "Na-pag-mag-upload: ",
    mentionedPrefix: "Mentioned ikaw sa isang komento: ",
    repliedPrefix: "Tumugon sa iyong komento: ",
    likedPrefix: "Nagustuhan iyong komento: ",
    premierePrefix: "Started 4K 60FPS Premiere: ",
    summaryUpdates: "Ikaw ay maaaring {count} mga i-update sa ito buod.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vocals",
    voice: "Boses Boost",
    bass_boost: "Bass Boost",
    concert: "Konsiyerto",
    night: "Gabi Modalidad",
  },
  shortcutActions: {
    play_pause: "I-maglaro / I-pause",
    seek_back: "Seek Backward",
    seek_forward: "Seek Forward",
    mute: "I-mute Tunog",
    fullscreen: "Fullscreen",
    theater: "Teatro Modalidad",
    captions: "Mga caption / Mga subtitle",
    danmaku: "toggle Danmaku",
    pip: "Larawan-sa-Larawan",
    volume_up: "Volume Up",
    volume_down: "Volume Down",
    help: "Keyboard Shortcuts",
  },
  helpCategories: {
    All: "Lahat",
    "Accessibility & Display": "Accessibility & Ipakita",
    "Account & Profile": "Akawnt & Propayl",
    "Anti-Harassment & Safety": "Anti-Panliligalig & Safety",
    "Technical Support": "Technical Suporta",
    "Interaction & Community": "Interaction & Komunidad",
    "Security & Privacy": "Seguridad & Privacy",
    "Clips" : "Mga clip",
    "Clips, Notes & X-Ray": "Mga clip, Mga Tala & X-Ray",
    "Library & Offline": "Library & Offline",
    "KuroShorts" : "KuroMaiikling Bidyo",
    "Subscriptions & Feed": "Mga Subscription & Feed",
    "Time Management & Wellbeing": "Oras Management & Wellbeing",
    "Getting Started & Navigation": "Getting Started & Navigation",
    "Study Mode": "Mag-aral Modalidad",
    "Study Mode, Series & Circles": "Mag-aral Modalidad, Serye & Circles",
    "My KuroCoin & Monetization": "Aking KuroCoin & Monetization",
    "Notifications & Digest": "Mga Abiso & Digest",
    "Video Playback": "Bidyo Pagpapatugtog",
    "Search & Personalization": "Maghanap & Personalization",
    "Creator Studio": "Istudio ng Tagalikha",
  },
  seedUsers: {
    adminBio: "Opisyal KuroTube Platform administrator. Overseeing komunidad safety at stability.",
    creatorBio: "Opisyal KuroTube Tagalikha kanal. Releasing kalidad nilalaman bawat Sabado!",
    modBio: "KuroTube komunidad moderator.",
    viewerBio: "Hardcore anime tagahanga & loyal KuroTube manonood.",
  },
  demoSeed: {
    deletingProgress: "Removing demo mga dokumento sa {collection}...",
    deletingMediaProgress: "Cleaning itaas media mga payl sa Imbakan /demo/...",
    deletingDone: "Tapos na! Inalis {deletedDocs} mga dokumento at {deletedFiles} /demo/ mga payl.",
    chapterIntro: "Opening & Intro",
    chapterMain: "Main Scene",
    chapterOutro: "Buod & Outro",
    danmakuSmooth: "Native {quality} • {fps} FPS stream ay silky makinis!",
    danmakuSync: "Tunog at visuals ay perfectly nai-sync!",
    pinnedComment: "Opisyal bukas-licensed {quality} ({fps} FPS) stream — plays smoothly tama malayo!",
    demoGenerationAborted: "Demo datos generation ay canceled.",
    preparingUsers: "Preparing demo manonood akawnt {index}/{total}: {name}",
    preparingChannels: "Preparing demo kanal {index}/{total}: {name}",
    preparingVideos: "Preparing bidyo {index}/{total}: {title}...",
    preparingShorts: "Preparing Maikli {index}/{total}: {title}...",
    preparingBanners: "Preparing itinampok banners & demo listahan ng pagtugtog...",
    fillDone: "Tapos na! {videos} 16:9 bukas-source mga bidyo & {shorts} Maiikling Bidyo ay handa sa panoorin.",
    playlistTitle: "Karapatang-ari-Libre Bidyo Collection: 4K 60fps, 240fps & Animasyon",
    playlistDesc: "Curated listahan ng pagtugtog ng bukas-source Blender 4K mga pelikula, 240 FPS motion benchmarks, CC-NG MVs, at kalikasan explorations.",
    banners: {
      b1Title: "Malaki Buck Bunny 4K 60fps — CC-NG Buksan Pelikula",
      b1Subtitle: "Panoorin Blender Pundasyon 3D animasyon sa Ultra HD 4K 60 FPS o datos-nagse-i-save 360p.",
      b2Title: "Musika Zone: Hyperbubble Synth MV & CC-NG Performances",
      b2Subtitle: "Mag-enjoy opisyal Creative Commons analog synthesizer musika mga bidyo kasama ang crisp tunog.",
      b3Title: "240 FPS Motion Lab & 4K Mundo Scenery",
      b3Subtitle: "Benchmark ang manlalaro kasama ang native 240 FPS mga stream, 4K 50 FPS fractals, at Puno HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Maligayang Pagdating sa KuroTube: {title}",
    opening: "Pagbubukas sequence featuring crisp visual framing at balanced tunog.",
    mainScene: "Presenting ang main scene synchronized accurately kasama ang pagpapatugtog.",
    motionClarity: "Notice ang motion clarity, kulay grading, at makinis scene transitions.",
    adaptivePlayback: "Adaptive pagpapatugtog keeps mga subtitle tightly aligned kasama ang bawat timestamp.",
    switchTracks: "Lumipat sa pagitan ng Demo tracks o AI translations anytime mula sa ang subtitle menu.",
    closing: "Approaching ang closing segment at buod highlights.",
    thanks: "Salamat ikaw para sa panonood {title} naka-sa KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "Isang cyberpunk karagatan explorer's expedition sa pamamagitan ng sunken tower ruins sa recover lost fragments ng mundo memorya.",
    serSakuraSynopsis: "Isang musical anime serye tungkol isang electronic synth producer duo blending tradisyonal na mga melodiya kasama ang modern mga tibok.",
    ssnAzure1Synopsis: "Ang simula ng ang descent sa ang una abyssal zone.",
    ssnAzure2Synopsis: "Confrontation at ang tower core at 8,000 meters lalim.",
    epAz101Title: "Gate ng ang Asul Karagatan",
    epAz101Synopsis: "Kuro unseals ang una karagatan tower at discovers isang mysterious vocal signal.",
    epAz102Title: "Echoes sa ang Glass Corridor",
    epAz102Synopsis: "Una encounter kasama ang ang guardian ng ang underwater corridor.",
    epAz201Title: "Awakening ng ang Neon Reactor",
    epAz201Synopsis: "Entering ang segundo panahon kasama ang isang bago navigation sistema at twin mga hamon.",
    epSk101Title: "Una Tala sa Shibuya",
    epSk101Synopsis: "Debut rooftop stage performance at dusk.",
    relAzEp3Title: "Symphony ng ang Deep Kasalukuyan",
    relSkEp2Title: "Spring Gabi Resonance",
    relAzEp4Title: "Maliwanag at ang Trench's Tapusin",
    reqJaNote: "Puno Japanese mga subtitle kailangan kasama ang pagbubukas dialogue timing.",
    reqIdNote: "Indonesian voiceover dubbing para sa kabanata 2 lore narration.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Piliin ang dive route para sa ang susunod scene:",
    ievChoiceCorridor: "Ilagay Glass Corridor (0:14)",
    ievChoiceReactor: "Dive sa Neon Reactor (0:02)",
    ievQuizTitle: "Karagatan Lore Pagsusulit",
    ievQuizPrompt: "Ano ay ang main enerhiya source sa loob Deep Azure Tower?",
    ievQuizExplanation: "Ang Asul Resonance Core maintains deep-dagat presyon stability.",
    ievQuizChoiceA: "Asul Resonance Core",
    ievQuizChoiceB: "Pula Volcanic Crystal",
    ievQuizChoiceC: "Timog Ulap Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Sa likod ang scenes ng Kabanata 02 \"Starlight Paglalakbay\": paglubog ng araw langit coloring at neon glow lighting ay maaaring ngayon pumasok final compositing. Salamat ikaw lahat para sa iyong patience!",
      createdAt: "2h nakalipas",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animasyon",
          text: "Ang lighting gradients tingnan so alive! Hindi maaari wait para sa ang paglabas.",
          time: "1h nakalipas",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Mayroon bang breakdown mula sa likod ng eksena mula sa koponan ng compositing?",
          time: "42m nakalipas",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Tulong kami piliin ang tapusin-ng-buwan espesyal naka-sa KuroTube! Ang winning opsyon ay pumunta tuwid sa production kasama ang ang istudio koponan susunod linggo.",
      createdAt: "1d nakalipas",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Live na Tanong at Sagot Kasama ang Animation Team", votes: 315 },
        { id: "opt3", label: "3D Character Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "Bumoto para sa Acoustic Remix MV! Ay maaaring ay maaaring ang original naka-sa repeat.",
          time: "18h nakalipas",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Ang background puntos at pagbubukas tema archive para sa \"Neo Tokyo Dream\" ay ngayon available sa master tunog kalidad direkta sa loob ang kanal mga listahan ng pagtugtog.",
      createdAt: "4d nakalipas",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Ang bass mastering at ambient pads tunog crystal i-malinaw naka-sa mga headphone.",
          time: "3d nakalipas",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Passed 1,000 mga tagasunod magkasama kasama ang ang komunidad! Bawat komento, piece ng feedback, at ipakita ng suporta fuels aming commitment sa independent animasyon kalidad.",
      createdAt: "1w nakalipas",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Congrats naka-sa ang milestone! Panatilihin lumilikha para sa ang animasyon komunidad.",
          time: "5d nakalipas",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Kami ay preparing bago multi-wika subtitle suporta para sa aming classic kabanata archive. I-drop anumang wika requests o glossary fixes ikaw gusto nadagdag sa ibaba.",
      createdAt: "2w nakalipas",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dual-linya Indonesian at Japanese mga subtitle ay maging super helpful para sa nag-aaral!",
          time: "1w nakalipas",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Linggo", "Lunes", "Martes", "Miyerkules", "Huwebes", "Biyernes", "Sabado"],
    daysShortEn: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Enero",
      "Pebrero",
      "Marso",
      "Abril",
      "Mayo",
      "Hunyo",
      "Hulyo",
      "Agosto",
      "Setyembre",
      "Oktubre",
      "Nobyembre",
      "Disyembre",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ iyan tickles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro loves ikaw! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Salamat ikaw para sa petting me! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Masaya! (≧▽≦)♡",
      sad: "Malungkot... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Puno ng pagmamahal! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Astig! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Hindi Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: filVideos,
  legal: filLegal,
  zones: filZones,
  settingsSchema: filSettingsSchema,
  helpTopics: filHelpTopics,
  catalogs: filCatalogs,
  services: filServices,
  analytics: filAnalytics,
  ui: filUi,
} as const;

export const filDynamic: Record<string, string> = {
  welcomeUser: "Maligayang Pagdating, {username}",
  videosAvailable: "{count} mga bidyo available",
  downloadedFile: "Na-pag-i-download {fileName}",
  externalLinkWarning: "Ikaw ay umaalis {brand} para sa isang third-salu-salo site. Gumawa sigurado ikaw trust ito domain bago entering personal impormasyon o passwords.",
  channelNoVideosInCategory: "Hindi mga bidyo natagpuan sa \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Pinanood {yearsAgo} taon nakalipas",
  memoriesWatchedYearsAgoOther: "{channelName} • Pinanood {yearsAgo} mga taon nakalipas",
  memoriesYearsAgoGroupOne: "{yearsAgo} Taon Ago ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Mga taon Ago ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Taon Ago • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Mga taon Ago • {year}",
  memoriesItemCountOne: "{count} memorya",
  memoriesItemCountOther: "{count} memories",
  wantTo: "Gusto sa {resolvedAction}?",
  stepOf3AccountPersonalization: "Hakbang {step} ng 3: Akawnt Personalization",
  copiedToClipboard: "{label} copied sa clipboard",
  views: "{formattedViews} mga tingnan",
  followers: "{formattedSubs} mga tagasunod",
  posts: "{channelTitle} Mga paskil",
  postsBy: "Mga paskil ng {channelTitle}",
  voted: "Voted: {label}",
  inviteCodeCopied: "Invite code {inviteCode} copied!",
  approved: "{displayName} inaprubahan.",
  roleChangedTo: "Role binago sa {nextRole}.",
  feedUrlCopied: "{format} feed URL copied",
  xmlFileDownloaded: "{format} XML payl na-pag-i-download",
  subscribeRssOrAtomFor: "Mag-subscribe RSS o Atom para sa {targetTitle}",
  rssAtomFeed: "RSS & Atom Feed {targetTitle}",
  totalPublicItems: "Kabuuan pampubliko mga item: {totalItems}",
  xmlPreview: "XML Preview ({format})",
  downloadXml: "I-pag-i-download .{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML Import: +{subscribedCount} sinundan, {duplicateCount} duplicate, {failedCount} nabigo",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF validation aktibo • Max {value1} outlines per import",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} extra outlines exceeded ang {maxLimit} limit at ay skipped.",
  confirmImportChannels: "Kumpirmahin Import ({readyCount} Mga kanal)",
  importResultSucceededDuplicateFailed: "Import Resulta: {subscribedCount} succeeded • {duplicateCount} duplicate • {failedCount} nabigo",
  retryFailedItems: "Subukan Muli {retryableFailedItemsCount} Nabigo Mga item",
  guides: "{helpTopicsCount} Guides",
  searchFromHelpGuidesEG: "Maghanap mula sa {helpTopicsCount} tulong mga gabay (e.g. 4K, subtitle, akawnt, i-pag-i-download)...",
  tryChangingYourSearchKeywordOr: "Subukan nagbabago iyong maghanap keyword o piliin isa pa kategorya mula sa ang {helpTopicsCount} available mga paksa.",
  showAll: "Ipakita Lahat ({helpTopicsCount})",
  steps: "{stepsCount} steps",
  loadMoreRemaining: "I-load Higit Pa ({visibleCount} remaining)",
  kidsProfileCreated: "Mga bata propayl \"{kidsName}\" nilikha!",
  uploading: "Nag-mag-upload {bannerProgress}%",
  links: "{linksCount} mga kawing",
  swappedWith: "Swapped \"{keyName}\" kasama ang \"{conflictLabel}\".",
  shortcutUpdatedTo: "Shortcut na-i-update sa \"{keyName}\"",
  lowContrast1451: "Mababa contrast ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Seguridad Puntos: {score}/100",
  activeSessions: "Aktibo Sessions ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Ikaw maaari baguhin iyong nickname muli sa {cooldownDaysLeft} araw(s).",
  cooldownNoteD: "Cooldown tala: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "I-save petsa ng birth bilang \"{value1}\"?",
  avgMinDaily: "Avg {avgMinutes} min araw",
  everyMin: "Bawat {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Kumuha lahat iyong mga abiso bilang isang araw digest at {value1}. Pindutin sa customize paghahatid oras.",
  silenceNotificationsDuringTapToCustomize: "Katahimikan mga abiso habang {value1} – {value2}. Pindutin sa customize oras.",
  currentBrowserPermission: "Kasalukuyan Browser Pahintulot: {notifPerm}",
  browserNotificationPermission: "Browser abiso pahintulot: {res}",
  cleared: "Cleared {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Ito clears temporary thumbnails, maghanap cache, at runtime caches (~{value1}). Iyong nai-i-save offline mga i-download at akawnt mag-sign sa manatili intact.",
  effectiveCapP: "Effective cap: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Alisin {count} na-pag-i-download bidyo(s) ({value2}) mula sa ito aparato? Online bookmarks at mga listahan ng pagtugtog manatili intact.",
  feedbackReceivedRefThankYouFor: "Feedback natanggap (Ref: {feedbackSubmittedRef}). Salamat ikaw para sa tumutulong improve KuroTube!",
  updated: "Na-i-update {name}",
  muted: "{authorName} naka-i-mute.",
  blocked: "{authorName} naka-i-block.",
  postIn: "Paskil sa {circleName}",
  imageAttachments9: "Larawan Attachments ({totalImages}/9)",
  pollOptions5: "Poll Mga opsyon ({pollOptionsCount}/5)",
  option: "Opsyon {value1}",
  attachScene: "Attach scene {value1}",
  scene: "Scene {value1}",
  startAt: "Simulan at {formattedTs}",
  experimentStatusUpdated: "Experiment katayuan na-i-update ({action}).",
  passedWithNoCriticalIssuesWarning: "Passed kasama ang hindi critical mga isyu ({warning} babala(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Aspect/resolution/contrast heuristics + overlap & {subtitleMaxCpsWarn} CPS limit",
  contributionApprovedAddedAsAnOfficial: "Contribution \"{label}\" inaprubahan & nadagdag bilang isang opisyal track! (+50 EXP para sa {contributorName})",
  xRayCardApprovedPublished: "X-Ray Kard \"{title}\" inaprubahan & nai-i-publish.",
  editDetails: "I-edit mga detalye {title}",
  play: "I-maglaro {title}",
  searchLanguagesEnglishIndonesian: "Maghanap {WORLD_LANGUAGESCount}+ languages (English, Indonesian, 日本語, العربية...)",
  close: "Isara {title}",
  videos: "{value1} mga bidyo",
  originalVideoLanguageLanguages: "Original Bidyo Wika ({WORLD_LANGUAGESCount}+ Languages)",
  lyrics: "Lyrics ({value1})",
  dubbing: "{value1} Dubbing",
  version: "{value1} Bersyon",
  supports1UpToGlobalLanguages: "Sumusuporta ng higit sa {WORLD_LANGUAGESCount}+ pandaigdigan na wika",
  lyrics_2: "Lyrics ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ languages",
  captionValidationCuesMaxChSec: "Caption Validation: {cuesCount} cues • Max {maxCps} ch/sec",
  orAutoGenerateAiSubtitlesIn: "O awtomatiko-generate AI Mga subtitle sa anumang ng {WORLD_LANGUAGESCount}+ languages:",
  generateAiSubtitles: "Generate AI Mga subtitle ({value1})",
  lines: "{linesCount} lines",
  previewS: "Preview @ {value1}s",
  tipUploadRepeatedlyToAddUp: "Tip: Mag-upload repeatedly sa magdagdag itaas sa {WORLD_LANGUAGESCount}+ languages, o piliin multiple mga payl nang sabay (suffixes i-gusto ",
  tipAddVideoVersionsInUp: "Tip: Magdagdag bidyo versions sa itaas sa {WORLD_LANGUAGESCount}+ languages o mag-upload multiple mga payl nang sabay.",
  attachedTracks: "Attached Tracks ({tracksCount})",
  deleteTrack: "Tanggalin track {label}",
  uploadThumbnailsForUpToViewer: "Mag-upload thumbnails para sa itaas sa {WORLD_LANGUAGESCount}+ manonood languages (Opsyonal)",
  uploadYourOwnCustomThumbnailImages: "Mag-upload iyong sarili pasadya thumbnail mga larawan per wika (itaas sa {WORLD_LANGUAGESCount}+ pandaigdigan languages). Thumbnails sa ang feed & manlalaro awtomatikong tugma ang manonood's aplikasyon o aparato wika.",
  addLanguageThumbnailAttached: "Magdagdag Wika Thumbnail ({entriesCount} attached)",
  replaceThumbnailImage: "Replace Thumbnail Larawan ({selectedLang})",
  thumbnailTranslations: "Thumbnail Translations ({entriesCount})",
  replaceImage: "Replace {langCode} larawan",
  deleteThumbnailTranslation: "Tanggalin thumbnail translation {langCode}",
  noActiveWebhookIsSubscribedTo: "Hindi aktibo webhook ay naka-mag-subscribe sa {eventType}.",
  webhookSDelivered: "{delivered} webhook(s) delivered.",
  uploading_2: "Nag-mag-upload {value1}%...",
  isLiveNow: "{hostName} ay mabuhay ngayon!",
  visibilityUpdatedForVideos: "Visibility na-i-update para sa {selectedIdsCount} mga bidyo",
  zoneUpdatedForVideos: "Zone na-i-update para sa {selectedIdsCount} mga bidyo",
  videosDeleted: "{selectedIdsCount} mga bidyo tinanggal",
  select: "Piliin {title}",
  deleteText: "Tanggalin {title}",
  commentsOnYourVideos: "Mga Komento naka-sa Iyong Mga Bidyo ({commentsCount})",
  danmakuOnYourVideos: "Danmaku naka-sa Iyong Mga Bidyo ({danmakuListCount})",
  yourPlaylists: "Iyong Mga Listahan ng Pagtugtog ({playlistsCount})",
  deletePlaylist: "Tanggalin listahan ng pagtugtog {title}",
  communityPosts: "Komunidad Mga paskil ({postsCount})",
  seriesCreated: "Serye \"{title}\" nilikha!",
  seasonAdded: "Season {nextNum} added!",
  seasonTitle: "Panahon {value1} pamagat",
  remixFrom: "Remix mula sa {value1}{title}{value3}",
  audioSpeedX: "Tunog: {selectedAudioTitle} ({artist}) • Bilis {speedMultiplier}x",
  remixOf: "Remix ng {title}",
  shortsDurationSeconds15To180: "Maiikling Bidyo tagal {durationLimitSec} mga segundo (15 sa 180 mga segundo)",
  uploadIsReadyToEditDetails: "Mag-upload \"{title}\" ay handa sa i-edit mga detalye",
  uploadSPausedTapResumeTo: "{interruptedCount} mag-upload(s) naka-pause. Pindutin Ipagpatuloy sa magpatuloy nai-i-save chunks.",
  languageThumbnailReadyToSave: "Wika thumbnail ({langCode}) handa sa i-save",
  languageThumbnailsReadyToSave: "{addedCount} wika thumbnails handa sa i-save",
  thumbnailTranslationRemoved: "Thumbnail translation ({langCode}) inalis",
  playlistCreated: "Listahan ng Pagtugtog \"{title}\" nilikha",
  trackAdded: "{type} track \"{label}\" added",
  lyricsTrackSaved: "Lyrics track \"{label}\" nai-i-save!",
  audioDescription: "Tunog Paglalarawan {langDisplay}",
  signLanguage: "Mag-sign Wika {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} multi-wika {type} tracks nadagdag",
  aiSubtitlesGenerated: "AI mga subtitle ({label}) generated",
  more: "{value1} (+{value2} higit pa)",
  tags: "Mga i-tag ({parsedTagCount})",
  mentioning: "Mentioning {value1}",
  sponsoredBy: "Sponsored ng {paidPromotionBrand}",
  multiLanguage: "Multi-wika ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} mga subtitle ({value2})",
  tracks: "{audioTracksListCount} tracks ({value2})",
  videos_2: "{videoTracksListCount} mga bidyo ({value2})",
  languages_2: "{localizedLangCodesCount} languages ({value2})",
  chapters: "{chaptersCount} chapters • {title}",
  cardsEndScreens: "{videoCardsCount} mga kard • {endScreensCount} tapusin screens",
  criticalIssuesBlockingPublish: "{criticalCount} critical issues blocking publish",
  warnings: "{warningCount} warnings {value2}",
  cardPublishedToXRay: "Kard \"{title}\" nai-i-publish sa X-Ray!",
  endSecondsMaxS: "Tapusin (mga segundo, max {value1}s)",
  activeChapters: "Aktibo Chapters ({mergedChaptersCount})",
  communitySuggestions: "Komunidad Mga mungkahi ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Listahan ng Pagtugtog \"{title}\" nilikha & bidyo nai-i-save!",
  scanWithAPhoneCameraTo: "Scan kasama ang isang telepono kamera sa buksan ang bidyo direkta{value1}.",
  sendReaction: "Ipadala {label} reaksyon",
  capacityParticipantsMinToTalk: "Kapasidad {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (min {VOICE_ROOM_MIN_PEERS} sa makipag-usap)",
  microphone: "Mikropono {value1}",
  waitingForOtherParticipantsToJoin: "Naghihintay para sa iba participants sa sumali (min {VOICE_ROOM_MIN_PEERS} participants para sa aktibo tawag).",
  doneDemoVideosShortsCreated: "Tapos na! {createdVideos} demo mga bidyo & {createdShorts} Maiikling Bidyo nilikha.",
  demoDocsFilesDeleted: "{deletedDocs} demo docs & {deletedFiles} mga payl tinanggal.",
  feedbackStatusUpdatedTo: "Feedback katayuan na-i-update sa \"{nextStatus}\".",
  videoPublished: "Bidyo \"{title}\" nai-i-publish!",
  olderDemoVideosDetectedPress: "{demoStatus} older demo mga bidyo detected. Pindutin ",
  filterShopItems: "Salain {gShopItemsCount} tindahan mga item...",
  unfollowed: "Unfollowed {channelTitleText}",
  following: "Sinusundan {channelTitleText}",
  playing: "Nagpe-maglaro: {title}",
  playingShort: "Nagpe-maglaro Maikli: {title}",
  videoDownloadedPToOfflineLibrary: "Bidyo na-pag-i-download ({effectivePx}p) sa Offline aklatan!",
  membersOwner: "{membersCount} mga miyembro • #{topicTag} • Maaari-ari: {ownerName}",
  shareAPostIn: "Ibahagi isang paskil sa {name}...",
  writeAMessageSlowModeS: "Isulat isang mensahe (mabagal modalidad {slowModeSec}s)...",
  roomCreated: "Silid #{name} nilikha!",
  circleCreated: "Bilog \"{name}\" nilikha!",
  membersPosts: "{membersCount} mga miyembro • {postsCount} mga paskil • #{topicTag}",
  likeClip: "I-gusto clip {title}",
  shareClip: "Ibahagi clip {title}",
  deleteClip: "Tanggalin clip {title}",
  removedFromOfflineStorage: "\"{title}\" inalis mula sa offline imbakan",
  playingAllOfflineVideosVideos: "Nagpe-maglaro lahat offline mga bidyo ({filteredVideosCount} mga bidyo)",
  offlineSuggestionsMatchingYourQualityPreference: "Offline mga mungkahi tumutugma iyong kalidad preference ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Lahat {videosCount} offline mga bidyo ({totalUsedFormatted}) ay maging inalis mula sa lokal imbakan naka-sa ito aparato.",
  noTopicsMatchedTryAnotherKeyword: "Hindi mga paksa tumugma \"{searchQuery}\". Subukan isa pa keyword, mag-browse lahat mga gabay, o gamitin ang makipag-ugnayan form sa ibaba.",
  browseAllTopics: "Mag-browse Lahat Mga paksa ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Mag-browse Lahat {helpTopicsCount} KuroTube Tulong Mga gabay",
  exploreFullscreenDirectoryWithCategoryFilters: "Tuklasin fullscreen directory kasama ang {helpCategoriesCount} kategorya mga filter at instant maghanap",
  reportSavedRefThankYou: "I-iulat nai-i-save (Ref: {submittedTicketRef}). Salamat ikaw!",
  guideSteps: "{stepsCount} guide steps",
  step: "Step {step}: {title}",
  relatedTopicsIn: "Kaugnay Mga paksa sa {value1}",
  noNonDemoActivityHistoryYet: "Hindi non-demo aktibidad kasaysayan pa sa {year}. Panoorin original na-pag-mag-upload mga bidyo, gumawa mga clip, o i-save mga tala sa awtomatikong fill iyong KuroWrapped.",
  versionUpdated: "Bersyon {value1} · Na-i-update {value2}",
  memoriesFromPastYearS: "{totalItems} memories mula sa {groupsCount} nakaraan taon(s)",
  noMemoriesForYet: "Hindi memories para sa {monthDayLabel} pa",
  noMemoriesInThisCategoryFor: "Hindi memories sa ito kategorya para sa {monthDayLabel}.",
  memoryCardPreview: "Memorya Kard Preview {year}",
  blocked_2: "{name} naka-i-block.",
  notificationsFromMuted: "Mga Abiso mula sa \"{author}\" naka-i-mute",
  channelRuleForUpdated: "Kanal tuntunin para sa {author} na-i-update.",
  noNotificationsFoundFor: "Hindi mga abiso natagpuan para sa \"{searchKeyword}\".",
  muteNotifications: "I-mute {author} mga abiso",
  hiddenVideos: "Nakatago Mga Bidyo ({vaultVideoIdsCount})",
  hiddenPlaylists: "Nakatago Mga Listahan ng Pagtugtog ({vaultPlaylistIdsCount})",
  backTo: "Bumalik sa {backLabel}",
  duetFrom: "Duet mula sa {originalChannelName}",
  comments: "Mga Komento ({commentsCount})",
  maximumSourceResolution: "Pinakamataas source resolution ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Piliin bidyo para sa {label}",
  pause: "I-pause {label}",
  unmute: "Unmute {label}",
  speed: "Bilis {label}",
  mascotAnimation: "Animasyon ng Maskot {value1}",
  expressionSelected: "Expression pinili: {expr}",
  postsDiscussingThisTopic: "{postsCount} mga paskil discussing ito paksa",
  noPostsYetFor: "Hindi mga paskil pa para sa #{cleanTag}",
  beTheFirstToStartA: "Maging ang una sa simulan isang discussion kasama ang #{cleanTag}.",
  limitM: "Limit {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Araw limit ng {dailyLimitMinutes} mga minuto reached ngayon. Consider kumukuha isang maikli break.",
  gentleReminderAfterExceedingDailyDuration: "Gentle paalala pagkatapos exceeding araw tagal ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Kuro Break Paalala ({breakIntervalMinutes} min)",
  switchedTo: "Lumipat sa @{username} ({role})",
  role: "Role @{username} -> {newRole}",
  deleteDocument: "Tanggalin dokumento {path}?",
  collectionIsEmpty: "Collection \"{activeCollection}\" ay walang laman.",
  inbox: "Inbox ({emailsCount})",
  invalidTimestampOnLine: "Hindi Balido timestamp naka-sa linya \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} mga linya exceed ang nagbabasa bilis threshold ng {maxCpsThreshold} chars/sec (max {maxCps} chars/sec).",
  aRequestForThisVideoAlready: "Isang {type} request ({cleanLang}) para sa ito bidyo na umiiral naka-sa ang board.",
  thisRequestIsCurrentlyBeingWorked: "Ito request ay kasalukuyan pagiging gumana naka-sa ng {value1}.",
  requestTimedOutAfterMs: "Request timed out pagkatapos {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Attempt limit ({maxAttempts}/{maxAttempts2}) reached — paghahatid inilipat sa Patay Liham katayuan.",
  requiresAtLeastLevelToUnlock: "Requires hindi bababa sa Antas {minLevel} sa unlock ito item.",
  accountTemporarilyLockedDueToToo: "Akawnt temporarily locked due sa din maraming nabigo attempts. Paki subukan muli sa {remainingMinutes} mga minuto.",
  tooManyFailedAttemptsAccountLocked: "Din maraming nabigo attempts. Akawnt locked para sa {LOCKOUT_MINUTES} mga minuto.",
  incorrectPasswordRemainingAttempts: "Incorrect password. Remaining attempts: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Username @{username} ay na taken. Paki piliin isa pa username.",
  emailIsAlreadyRegisteredPleaseSign: "Email {email} ay na nakarehistro. Paki mag-sign sa o gamitin isa pa email.",
  usernameIsAlreadyTaken: "Username @{cleanUsername} ay na taken.",
  securityPolicyAccessDeniedOn: "[Seguridad Patakaran] Tinanggihan ang Pag-access sa {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Dokumento laki ({value1} KB) exceeds ang {maxDocumentSizeKb} KB limit",
  roleDoesNotHavePermissionFor: "Role '{currentRole}' gumagawa hindi ay maaaring pahintulot para sa aksyon '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP beripikasyon temporarily locked ({mins} min). Gamitin isang Passkey o Recovery Code.",
  kurotubeReleaseScheduleForEpisode: "KuroTube paglabas iskedyul para sa {seriesTitle} Kabanata {episodeNumber}",
  repostedSPost: "Reposted @{authorName}'s paskil",
  officialCommunityForFans: "Opisyal komunidad para sa {cleanName} mga tagahanga.",
  youAreMutedInThisCircle: "Ikaw ay naka-i-mute sa ito Bilog ({mins} min remaining).",
  messageContainsABlockedWordIn: "Mensahe contains isang naka-i-block salita sa ito Bilog ({value1}).",
  slowModeEnabledSWaitS: "Mabagal modalidad pinagana ({slowModeSec}s). Wait {waitSec}s higit pa.",
  yourAppealWasApproved: "Iyong apela ay inaprubahan ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Iyong akawnt ay kasalukuyan suspended ({value1}). Submit isang apela sa ang Appeals tab.",
  pleaseSelectAValidFile: "Paki piliin isang balido {value1} payl.",
  invalidTimezone: "Hindi Balido timezone: {timezone}",
  uploadedBy: "{cleanTitle} — Na-pag-mag-upload ng {title}.",
  commentExceedsTheLevelCharacterLimit: "Komento exceeds ang Antas {realLevel} character limit ({cleanCount}/{maxChars} chars). Increase iyong EXP Antas para sa longer mga komento.",
  multiPartSeriesParts: "Multi-Part Serye ({partDocsCount} Parts)",
  endTimeSExceedsVideoDuration: "Tapusin oras ({value1}s) exceeds bidyo tagal ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Oras saklaw overlaps kasama ang {overlappingCount} iba kard(s) ({value2}).",
  viewAllDetails: "Tingnan lahat {totalCount} mga detalye",
  playingAllVideos: "Nagpe-maglaro lahat ({displayedVideosCount} mga bidyo)",
  videoDownloadedPToOfflineCollection: "Bidyo na-pag-i-download ({effectivePx}p) sa Offline collection!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} hrs",
  mAgo: "{mins}m nakalipas",
  hAgo: "{hrs}h nakalipas",
  dAgo: "{days}d nakalipas",
  wAgo: "{weeks}w nakalipas",
  moAgo: "{months}mo nakalipas",
  helloEveryoneWelcomeToTheOfficial: "Kumusta lahat! Maligayang Pagdating sa ang opisyal {channelTitle} komunidad kalawakan. Ibahagi iyong kabanata mga ideya o paborito mga paksa dito!",
  seekS: "Seek -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Unlocked",
  all: "Lahat ({achievementsCount})",
  unlocked_2: "Unlocked ({unlockedCount})",
  unlockedOn: "Unlocked naka-sa {unlockedDateText}",
  pinToProfileShowcase3: "Pin sa Propayl Showcase ({showcasedIdsCount}/3)",
  day: "Araw {day}",
  d: "D{day}",
  claimDayReward: "Claim Araw {activeDayNumber} Gantimpala",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Preview kulay {hex}",
  missions: "{filteredMissionsCount} Mga misyon",
  switchedTo_2: "Lumipat sa {displayName}!",
  switchedToProfile: "Lumipat sa propayl: {value1}",
  profilesInThisAccount: "Propayls sa Ito Akawnt ({displayName})",
  kuroRecommends: "Kuro recommends: \"{title}\"!",
  kuroMood: "Kuro mood: {next}",
  activeWatchSessionM: "Aktibo panoorin session: {value1}m",
  pet: "Pet ({petCount})",
  levelExp: "Antas {level} EXP",
  enterPinForToUnlock: "Ilagay PIN para sa {displayName} sa unlock",
  sLoopReadyToSave: "{durationSec}s loop ({extension}) handa sa i-save!",
  sMax5s: "{loopDuration}s (max 5s)",
  recordingLoop: "Recording Loop... {value1}%",
  recordSLoop: "Record {loopDuration}s Loop",
  save: "I-save {extension}",
  sClipIsReadyToShare: "{spanSec}s clip ({value2} - {value3}) ay handa sa ibahagi!",
  imageAttached: "{extBadge} Larawan Attached",
  revealAll: "Reveal Lahat ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Naka-iskedyul Oras Capsules ({timeCapsulesCount})",
  totalReplies: "Kabuuan {totalReplyCount} Mga Tugon",
  contributionSubmittedForCreatorReview: "{trackType} contribution ({language}) submitted para sa tagalikha review!",
  votedFor: "Bumoto para sa \"{title}\"",
  playReel: "I-maglaro Reel ({playableClipsCount})",
  clipByLikes: "Clip ng {creatorName} • {value2} mga i-gusto",
  step_2: "Step {value1}",
  switchedToInstrumentalTrack: "Lumipat sa instrumental track: {label}",
  totalEpisodes: "Kabuuan {episodesCount} mga kabanata",
  bookmarkLabelAt: "I-bookmark label at {value1}",
  selectColor: "Piliin kulay {hex}",
  writeMarkdownNoteAtBoldCode: "Isulat Markdown tala at {value1}... (**bold**, `code`, - listahan)",
  qrCodeFor: "QR Code para sa {title}",
  by: "ng {creatorName}",
  showingInfoAt: "Nagpapakita impormasyon at {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} impormasyon mga kard sa buong ito bidyo",
  all_2: "Lahat ({publishedCardsCount})",
  kFollowers: "{value1}K mga tagasunod",
  resume: "Ipagpatuloy {resumeLabel}",
  watched: "{progressPct}% watched",
  importCompletePlaylistsChannels: "Import kumpleto: +{importedPlaylists} mga listahan ng pagtugtog, +{res} mga kanal",
  playlistCreated_2: "Listahan ng Pagtugtog \"{clean}\" nilikha!",
  releases: "{dayItemsCount} Releases • {value2}",
  noScheduledEpisodesFor: "Hindi naka-iskedyul mga kabanata para sa {value1}.",
  frameOwnedBonusCoins: " (Frame owned: +{value1} bonus Coins)",
  dayCheckInCoinsExp: "Araw {streakDays} ng Pag-check-in! +{rewardCoins} Mga Coins, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Misyon claimed! +{rewardCoins} Mga Coins & +{rewardExp} EXP",
  showcaseUpdated3: "Showcase na-i-update ({nextCount}/3)",
  searchResults: "Maghanap mga resulta: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} mga resulta natagpuan (sa buong pamagat, paglalarawan, mga i-tag, at kanal pangalan)",
  rated10: "Rated {score}/10!",
  watchEp: "Panoorin Ep {episodeNumber}",
  yourCurrentRating10: "Iyong kasalukuyan rating: {score}/10",
  purchasedWithVirtualCoins: "Purchased \"{name}\" kasama ang Virtual Mga Coins!",
  activated: "Activated \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Collection: {size} / {all} items",
  streakShieldXArmed: "Streak Shield: {freezeReserveCount}x Armed",
  activeX: "Aktibo x{consumableQty}",
  armedX: "Armed x{consumableQty}",
  buyMoreX: "Buy Higit Pa ({consumableQty}x)",
  loadMoreRemaining_2: "I-load Higit Pa ({displayedItemsCount} remaining)",
  sentStickerX: "Naipadala \"{selectedLabel}\" sticker ({value2}x)",
  ownedX: "Owned: {itemQty}x",
  active: "Aktibo ({badgeTag})",
  useX: "Gamitin ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Nakapanood ka na ng {value1} minuto ng Maiikling Bidyo ngayon (limit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Mobile datos aktibo · Capped at {maxResolutionPx}p",
  intervalDEf: "Interval {value1}d • EF {value2}",
  mViews: "{val}M mga tingnan",
  kViews: "{val}K mga tingnan",
  views_2: "{n} mga tingnan",
  following_2: "Sinusundan {title}!",
  unfollowed_2: "Unfollowed {title}",
  manage: "Pamahalaan {title}",
  dailyLimitOfMinReachedMin: "Araw limit ng {dailyLimitMinutes} min reached ({todayMinutes} min ngayon). Consider kumukuha isang maikli break.",
  playbackPreferencesRememberedFor: "Pagpapatugtog mga kagustuhan remembered para sa {channelName}",
  remotePlaybackReadyTapBelowTo: "Remote Pagpapatugtog handa ({value1}). Pindutin sa ibaba sa piliin isang target screen.",
  savedOffline: "Nai-i-save offline ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoiler Danmaku nakatago • Ipakita",
  fastReadCps: "Mabilis nabasa • {cueCps} cps",
  skipped: "Skipped {label}",
  resumedFrom: "Resumed mula sa {value1}",
  sleepTimerSetForMin: "Sleep timer itakda para sa {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Tunog FX: {preset} (propayl nai-i-save; Web Tunog EQ aktibo naka-sa lokal mga stream)",
  kuroAudioFx: "Kuro Tunog FX: {preset}",
  subtitles_2: "Mga subtitle: {value1}",
  aiSubtitles: "AI Mga subtitle: {code}",
  pathMap: "Path Map ({stepsCount})",
  sendDanmuAt: "Send danmu at {value1}...",
  blocked_3: "{authorName} naka-i-block",
  muted_2: "{authorName} naka-i-mute",
  clippedByFromOriginalVideo: "clipped ng {creatorName} mula sa original bidyo",
  following_3: "Sinusundan {title}",
  streamingOverCellularPEnableData: "Pag-stream sa ibabaw cellular ({maxResolutionPx}p). Paganahin Datos Nagse-i-save sa Mga Setting sa conserve mobile datos.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} mga mensahe held para sa moderator review (S10-01).",
  by_2: "ng {contributorName}",
  reportTrack: "I-iulat track {label}",
  allZones: "Lahat Zones ({ZONESCount})",
  topZone: "Nangunguna {nameEn} Zone",
  zone: "{nameEn} Zone",
  seriesInZone: "Serye sa {nameEn} Zone",
  circlesInZone: "Circles sa {nameEn} Zone",
  twoStepVerificationPassedWelcomeBack: "Two-hakbang beripikasyon passed. Maligayang Pagdating bumalik, {displayName}!",
  signedInWithGoogleAs: "Signed sa kasama ang Google bilang {displayName}!",
  welcomeBackToKurotube: "Maligayang Pagdating bumalik sa KuroTube, {displayName}!",
  clipYouMadeFrom: "Clip ikaw made mula sa {videoTitle}",
  favoriteClipFrom: "Paborito clip mula sa {videoTitle}",
  badgeExp: "Badge +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Kabuuan {itemsCount} memories nai-i-save naka-sa KuroTube",
  invalidIanaTimeZoneValidExample: "Hindi Balido IANA oras zone: \"{nextTz}\". Balido halimbawa: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} mula sa {author}",
  noNewUpdatesForDigest: "Hindi bago mga i-update para sa {value1} digest ({periodKey}).",
  updatesFromChannels: "{entriesCount} mga i-update mula sa {size} mga kanal ({value3}).",
  digestUpdates: "{value1} Digest: {entriesCount} mga i-update",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m nakalipas",
  hAgo_2: "{diffHour}h nakalipas",
  dAgo_2: "{diffDay}d nakalipas",
  wAgo_2: "{diffWeek}w nakalipas",
  moAgo_2: "{diffMonth}mo nakalipas",
  yAgo: "{diffYear}y nakalipas",
  minsHrs: "{totalMinutes} mins ({totalHours} hrs)",
  daysVideos: "{activeDays} mga araw • {videosCount} mga bidyo",
  clipsNotes: "{clipsCreatedCount} mga clip • {notesSavedCount} mga tala",
  views_3: "{views} mga tingnan",
  mSubscribers: "{val}M mga subscriber",
  kSubscribers: "{val}K mga subscriber",
  subscribers: "{count} mga subscriber",
  formatNotSupportedMedia: "Format \"{name}\" ay hindi supported. Gamitin MP4, WebM, MOV, MKV, o M4V.",
  fileZeroBytesMedia: "Payl \"{name}\" ay 0 bytes o corrupted.",
  fileSizeExceedsLimitMedia: "Laki ng \"{name}\" ({size}) exceeds ang {maxSize} mag-upload limit.",
  fileAlreadyInQueueMedia: "Payl \"{name}\" kasama ang ang pareho laki ay na sa ang queue.",
  etaSecondsLeft: "{secs}s kaliwa",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" na umiiral — mga tala & context na-i-update!",
  studyVocabSaved: "\"{word}\" nai-i-save sa Vocabulary & Flashcards!",
};

export const filPhrases = {
  navigation: {
    msg_1Champion: "#1 Champion",
    msg_12ZoneCategories: "12 Zone Mga Kategorya",
    adminDashboard: "Admin Dashboard",
    adminPanel: "Admin Panel",
    adminPanelUpload: "Admin Panel & Mag-upload",
    allCircles: "Lahat Circles →",
    allSeries: "Lahat Serye →",
    allZones: "Lahat Zones",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat na-i-verify & respects privacy opt-out mga setting.",
    backFromSearch: "Bumalik mula sa maghanap",
    bedtimeMode: "Bedtime Modalidad",
    bottomNavigationError: "Ibaba Navigation Kamalian",
    channelProfile: "Kanal & Propayl",
    closeIncognitoInfo: "Isara incognito impormasyon",
    creatorStudio: "Istudio ng Tagalikha",
    creatorsLikes: "Mga Tagalikha (Mga I-gusto)",
    creatorsViews: "Mga Tagalikha (Mga Tingnan)",
    demoSeederModerationBanners: "Demo Seeder, Moderation & Banners",
    drawerMenuError: "Drawer Menu Kamalian",
    exitIncognitoMode: "Lumabas Incognito Modalidad",
    exitedIncognitoMode: "Lumabas Incognito Modalidad",
    explore: "Tuklasin",
    explore12CuratedContentCategoriesTop: "Tuklasin 12 curated nilalaman mga kategorya & nangunguna leaderboards.",
    failedToLoadPage: "Nabigo sa I-load Pahina",
    gamificationOverlayError: "Gamification Overlay Kamalian",
    guest: "Bisita",
    guestMode: "Bisita Modalidad",
    headerError: "Header Kamalian",
    incognito: "Incognito",
    incognitoModeActive: "Incognito Modalidad Aktibo",
    incognitoModeStatus: "Incognito Modalidad Katayuan",
    introSplashError: "Intro Splash Kamalian",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Musika & Creative Bidyo",
    kurotubeHome: "KuroTube Tahanan",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Lokal datos & email inspector",
    mainNavigation: "Main Navigation",
    manageVideosBranding: "Pamahalaan mga bidyo & branding",
    memories: "Memories",
    messages: "Mga Mensahe",
    miniplayerError: "Miniplayer Kamalian",
    monthly: "Buwanan",
    mostCommented: "Pinakamaraming Komento",
    multiAccountKidsProfile: "Multi-akawnt & Mga bata Propayl",
    myNotes: "Aking Mga Tala",
    navigationDrawer: "Navigation Drawer",
    noVerifiedLeaderboardEntriesForThis: "Hindi na-i-verify leaderboard entries para sa ito salain pa.",
    noVideosAvailableToRankIn: "Hindi mga bidyo available sa ranggo sa ito kategorya pa.",
    noVideosFoundInThisSub: "Hindi mga bidyo natagpuan sa ito sub-kategorya pa.",
    openMessages: "Buksan Mga Mensahe",
    openNavigationDrawer: "Buksan Navigation Drawer",
    openNotifications: "Buksan Mga Abiso",
    openZone: "Buksan Zone",
    privacySettings: "Privacy Mga Setting",
    profile: "Propayl",
    rankings: "Rankings",
    releaseSchedule: "Paglabas Iskedyul",
    removeHistory: "Alisin kasaysayan",
    searchHistory: "Maghanap Kasaysayan",
    searchSuggestions: "Maghanap Mga mungkahi",
    skipToMainContent: "Skip sa main nilalaman",
    subCategories: "sub-mga kategorya",
    switchText: "Lumipat",
    system: "Sistema",
    timeManagement: "Oras Management",
    topVideos: "Nangunguna Mga Bidyo",
    topZoneSeries: "Nangunguna Zone Serye",
    trackContributions: "Track Contributions",
    trackTopScoringVideosAcrossAll: "Track nangunguna scoring mga bidyo sa buong lahat 12 zones",
    trendingSearches: "Uso Searches",
    uploadAiSubtitlesAnalytics: "Mag-upload, AI mga subtitle at analytics",
    userProfileMenu: "Tagagamit Propayl Menu",
    videosFound: "mga bidyo natagpuan",
    viewHub: "Tingnan Hub",
    viewWeeklyTopRankings: "Tingnan Lingguhan Nangunguna Rankings",
    viewersExp: "Mga manonood (EXP)",
    youHaveSignedOutOfYour: "Ikaw ay maaaring signed out ng iyong akawnt.",
    yourCollection: "Iyong Collection",
    zonesRankings: "Zones & Rankings",
  },
  settings: {
    current: "(Kasalukuyan)",
    msg_2faSessionsPin: "2FA, sessions, PIN",
    msg_48DigitPin: "4–8 digit PIN",
    msg_5BandCustomEqualizerDb: "5-Banda Pasadya Equalizer (dB)",
    msg_6DigitCode: "6-digit code",
    msg_7Days: "7 Mga araw",
    msg_7DayWatchActivity: "7-Araw Panoorin Aktibidad",
    aboutAiDubbing: "Tungkol AI Dubbing",
    aboutAiTranslation: "Tungkol AI Translation",
    aboutKurotube: "Tungkol KuroTube",
    accentColor: "Accent Kulay",
    accessibility: "Accessibility",
    accessibilityPlayer: "Accessibility manlalaro",
    accountSubProfiles: "Akawnt & Sub-Propayls",
    accountWellbeing: "Akawnt & Wellbeing",
    accountDataExported: "Akawnt datos exported",
    accountSecurity: "Akawnt Seguridad",
    accountSecurityNotification: "Akawnt seguridad abiso",
    accountUnblocked: "Akawnt nai-unblock",
    activeDaysVideos: "Aktibo Mga araw & Mga Bidyo",
    activeMode: "Aktibo modalidad:",
    activityOnMyChannel: "Aktibidad naka-sa aking kanal",
    activityOnMyComments: "Aktibidad naka-sa aking mga komento",
    add: "Magdagdag",
    addAShortBio: "Magdagdag isang maikli bio...",
    addBlockedKeyword: "Magdagdag naka-i-block keyword...",
    addPasskey: "Magdagdag Passkey",
    addToVault: "Magdagdag sa Vault",
    admin: "Admin",
    advancedSettings: "Advanced Mga Setting",
    advancedSettingsHdrFps: "Advanced Mga Setting (HDR & FPS)",
    after10Seconds: "Pagkatapos 10 mga segundo",
    after30Seconds: "Pagkatapos 30 mga segundo",
    after5Seconds: "Pagkatapos 5 mga segundo",
    afterAddingMessagesContainingBlockedWords: "Pagkatapos adding, mga mensahe containing naka-i-block mga salita ay hindi longer maging tinanggap",
    afterEnablingMessagesFromNonFollowers: "Pagkatapos enabling, mga mensahe mula sa non-mga tagasunod ay maging folded sa ang non-tagasunod mga mensahe folder",
    afterEnablingOnlyReceivePrivateMessages: "Pagkatapos enabling, lang tanggapin pribado mga mensahe, danmu, at mga komento mula sa sinundan mga tagagamit, at hindi longer tanggapin @ mentions.",
    afterTurningOffTheAppHomepage: "Pagkatapos turning naka-off, ang Aplikasyon homepage ay hindi longer ipakita numeric mga paalala.",
    aiTranslation: "AI Translation",
    all: "Lahat",
    allBlockedAccountsUnblocked: "Lahat naka-i-block mga akawnt nai-unblock",
    allNotes: "Lahat Mga Tala",
    allOfflineDownloadsDeleted: "Lahat offline mga i-download tinanggal.",
    allResolutions: "Lahat Resolutions",
    allVideosAreAlreadyInThe: "Lahat mga bidyo ay na sa ang Vault.",
    allowTimelineReactionsAndStickerResponses: "Payagan timeline mga reaksyon at sticker mga tugon naka-sa iyong mga komento",
    alwaysAutoPlay: "Palagi Awtomatiko-I-maglaro",
    alwaysShowCaptionsWhenAvailable: "Palagi ipakita mga caption kapag available",
    alwaysTranslatePosts: "Palagi translate mga paskil",
    alwaysZoomSoThatVideosFill: "Palagi zoom so iyan mga bidyo fill ang screen sa puno screen",
    animeDramaUpdateReminders: "Anime/drama i-update mga paalala",
    antiHarassmentInteraction: "Anti-Panliligalig & Interaction",
    appSharingPreferences: "Aplikasyon & Pagbabahagi Mga Kagustuhan",
    appLanguage: "Aplikasyon Wika",
    appLockPin: "Aplikasyon Kandado PIN",
    appLockPinSaved: "Aplikasyon Kandado PIN nai-i-save",
    appearanceThemeStudio: "Appearance & Tema Istudio",
    appliesToDoubleTapLeftRight: "Applies sa double-pindutin kaliwa/tama gestures at keyboard seek arrows (5–60 mga segundo).",
    applyForCertification: "Ilapat para sa Certification",
    asc: "Asc",
    aspectRatio: "Aspect Ratio",
    attachDiagnosticLogSummary: "Attach diagnostic log buod",
    attachScreenshot: "Attach Screenshot",
    attachedScreenshotPreview: "Attached screenshot preview",
    audioSoundEffects: "Tunog & Tunog Effects",
    audioDescription: "Tunog Paglalarawan",
    audioMode: "Tunog Modalidad",
    audioQuality: "Tunog kalidad",
    audioOnlyBandwidthMode: "Tunog-Lamang Bandwidth Modalidad",
    auditEntries: "Audit entries",
    autoHighQualityOnWiFi: "Awtomatiko (Mataas kalidad naka-sa Wi-Fi, normal naka-sa mobile datos)",
    autoFpsWatchdogGuard: "Awtomatiko FPS Watchdog Guard",
    autoFixContrast: "Awtomatiko-fix Contrast",
    autoFullscreenOnVideoPage: "Awtomatiko-fullscreen naka-sa bidyo pahina",
    autoFullscreenPlaybackOnVideoPage: "Awtomatiko-fullscreen pagpapatugtog naka-sa bidyo pahina",
    autoPlayNext: "Awtomatiko-i-maglaro Susunod",
    autoPlayOnVideoPage: "Awtomatiko-i-maglaro naka-sa bidyo pahina",
    autoPlaySingleColumnVideosIn: "Awtomatiko-i-maglaro single-column mga bidyo sa dynamic/aktibidad mga pahina",
    autoPlayUnderMobileData: "Awtomatiko-I-maglaro sa ilalim mobile datos",
    autoPrepareInstallationPackagesOnWi: "Awtomatiko-Prepare Installation Mga pakete naka-sa Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Awtomatikong adjusts mga setting sa i-save mobile datos",
    automaticallyOpensAMiniWindowWhen: "Awtomatikong nagbubukas isang mini bintana kapag lumilipat out ng ang aplikasyon sa magpatuloy nagpe-maglaro mga bidyo/mabuhay mga stream",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Awtomatikong translates bidyo mga pamagat, mga paglalarawan, at mga paskil sa iyong napili Aplikasyon Wika kapag supported.",
    autoplayNextVideo: "Autoplay susunod bidyo",
    autoplaySettings: "Autoplay Mga Setting",
    availableStorage: "Available imbakan",
    availableStorageUsed: "Available imbakan ginamit",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar cropped at na-i-update",
    avatarRemoved: "Avatar inalis",
    back: "Bumalik",
    backToHelpPolicy: "Bumalik sa Tulong & Patakaran",
    backToResolution: "Bumalik sa resolution",
    backToSettings: "Bumalik sa mga setting",
    backToSettings_2: "Bumalik sa Mga Setting",
    backgroundPlay: "Background I-maglaro",
    backgroundPlayback: "Background Pagpapatugtog",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Bedtime Modalidad (Dim UI & I-pause Autoplay)",
    bedtimeScheduleSaved: "Bedtime iskedyul nai-i-save",
    bedtimeSnoozedFor10Minutes: "Bedtime snoozed para sa 10 mga minuto",
    bilingualSubtitles: "Bilingual Mga subtitle",
    bio: "Bio",
    bioSaved: "Bio nai-i-save",
    blocked: "Naka-i-block",
    blocklist: "Listahan ng naka-i-block",
    blueYellowFilter: "Asul/Dilaw salain",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Blur kabanata spoilers & danmaku plot leaks awtomatikong.",
    breakTimeLimits: "Break & oras mga limit",
    breakReminderInterval: "Break paalala interval",
    breakReminderUpdated: "Break paalala na-i-update",
    buildLoyaltyPointsDuringBroadcastsTo: "Build loyalty mga punto habang broadcasts sa climb ang kanal supporter board at ipakita tier mga badge. Disabling ito hides iyong ranggo at unlocked mga badge.",
    bypassesDnd: "Bypasses DND",
    cacheDownloads: "Cache & mga i-download",
    cancel: "Kanselahin",
    canvasIsUnavailable: "Canvas ay hindi available.",
    captionFileContentIsEmpty: "Caption payl nilalaman ay walang laman.",
    captionFontSize: "Caption Font Laki",
    capture: "Capture",
    castExternalPlayback: "Cast & Panlabas Pagpapatugtog",
    castToTvExternalDisplay: "Cast sa TV / Panlabas Ipakita",
    category: "Kategorya",
    centerOfImage: "Gitna ng larawan",
    certificationRequestSubmittedForReview: "Certification request submitted para sa review.",
    changePassword: "Change Password",
    channel: "Kanal",
    channelSettings: "Kanal mga setting",
    charging: "Charging",
    chartRange: "Tsart saklaw",
    chatMessages: "Chat mga mensahe",
    checkForUpdates: "Pag-check-in para sa Mga I-update",
    checkingAppLockStatus: "Sinusuri Aplikasyon Kandado katayuan...",
    chooseDemoDubbingEmbeddedAudioTrack: "Piliin Demo dubbing (embedded tunog track) o AI Dubbing (mabuhay translated voiceover). Dubbing selections hindi kailanman alter subtitle mga setting.",
    choosePhoto: "Piliin Larawan",
    clearCache: "I-malinaw Cache",
    clearStorageSpace: "I-malinaw Imbakan Kalawakan",
    clip: "Clip",
    clipboardAutoJump: "Clipboard Awtomatiko-Jump",
    clipsNotes: "Mga clip & MGA NOTA",
    close: "Isara",
    closeOpenModalOrMenu: "Isara buksan modal o menu",
    collapseUnfollowedUserMessages: "Collapse nai-unfollow tagagamit mga mensahe",
    collectSteadyAccountExpBonusesWhile: "Collect steady akawnt EXP bonuses habang tuned sa sa aktibo KuroTube mga stream.",
    colorBookmarks: "Kulay Bookmarks",
    colorFilters: "Kulay Mga filter",
    colorTheme: "Kulay Tema",
    comment: "Komento",
    communityChaptersSkip: "Komunidad Chapters & Skip",
    communityGuidelines: "Komunidad Mga Alituntunin",
    compact: "Compact",
    completedKurotubeProfileNickname: "Nakumpleto KuroTube propayl & nickname",
    confirm: "Kumpirmahin",
    confirmDateOfBirth: "Kumpirmahin Petsa ng Birth",
    contactEmailOptional: "Makipag-ugnayan Email (opsyonal)",
    contacts: "Contacts",
    contentRecommendation: "Nilalaman Rekomendasyon",
    continueAudioWhenSwitchingTabsMinimizing: "Magpatuloy tunog kapag lumilipat mga tab/minimizing",
    continuePlayingVideoAudioWhenThe: "Magpatuloy nagpe-maglaro bidyo tunog kapag ang screen ay locked o ang aplikasyon ay sa ang background",
    continuousCare: "Continuous Care",
    copied: "Copied",
    copyLink: "Kopyahin Kawing",
    copyLinkForExternalPlayer: "Kopyahin Kawing para sa Panlabas Manlalaro",
    copyVideoLink: "Kopyahin Bidyo Kawing",
    cornerCompanionBuddy: "Sulok Companion Buddy",
    couldNotAccessClipboard: "Maaari hindi pag-access clipboard.",
    couldNotCheckUpdatesRightNow: "Maaari hindi suriin mga i-update tama ngayon.",
    creator: "Tagalikha",
    creatorAssistant: "Tagalikha Assistant",
    cropProfileAvatar: "Crop Propayl Avatar",
    currentPassword: "Kasalukuyan password",
    currentlyActive: "Kasalukuyan Aktibo",
    custom: "Pasadya",
    customMinutes: "pasadya mga minuto",
    customMinutes1600: "Pasadya mga minuto (1–600):",
    customSpeed: "Pasadya Bilis",
    custom_2: "Pasadya:",
    customizePlaybackKeysAnytimeUnderSettings: "Customize pagpapatugtog mga susi anytime sa ilalim Mga Setting → Pagpapatugtog → Manlalaro.",
    customizeQuietSoundsWindow: "Customize Tahimik Mga tunog Bintana",
    customizeScheduledDigestTime: "Customize Naka-iskedyul Digest Oras",
    dailyDeliveryTime: "Araw Paghahatid Oras",
    dailyLimit: "Araw limit",
    dailyLimitDuration: "Araw limit tagal",
    dailyLimitSettingsSaved: "Araw limit mga setting nai-i-save",
    dailyWatchLimit: "Araw Panoorin Limit",
    danmakuOpacity: "Danmaku Opacity",
    danmuQuickSelectFeature: "Danmu Mabilis Piliin Feature",
    danmuSettings: "Danmu Mga Setting",
    danmuToggleStatusChangesWillSync: "Danmu i-toggle katayuan mga pagbabago ay i-sync sa lahat mga bidyo naka-sa ito aparato",
    dataMonitoringControl: "Datos monitoring & kontrol",
    dataSavingMode: "Datos nagse-i-save modalidad",
    dateOfBirth: "Petsa ng Birth",
    dateOfBirthUpdated: "Petsa ng birth na-i-update",
    day: "Araw",
    defaultImageQuality: "Default Larawan Kalidad",
    defaultKidsProfileRatingLimit: "Default Mga bata Propayl Rating Limit",
    defaultPipSize: "Default PiP laki",
    defaultPlaybackSpeed: "Default Pagpapatugtog Bilis",
    defaultSettings: "Default mga setting",
    deleteAllDownloads: "Tanggalin lahat mga i-download",
    deleteAllDownloads_2: "Tanggalin Lahat Mga i-download?",
    deleteNote: "Tanggalin tala",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Describe ano nangyari o ano ikaw suggest...",
    details: "Mga Detalye",
    deuteranopiaGreenWeak: "Deuteranopia (Berde-Mahina)",
    deviceLabel: "Aparato label",
    deviceNotificationSettings: "Aparato Abiso Mga Setting",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot copied sa clipboard.",
    digest: "Digest",
    digestGenerated: "Digest generated",
    digitalWellbeing: "Digital Wellbeing",
    directMessageReadReceipts: "Direktang Mensahe Nabasa Receipts",
    directMessageSmartFilter: "Direktang Mensahe Smart Salain",
    disable: "Huwag Paganahin",
    disableSoundsVibrations: "Huwag Paganahin mga tunog & vibrations",
    disableTotp: "Huwag Paganahin TOTP",
    disabled: "Hindi Pinagana",
    dismiss: "Dismiss",
    dismissNotification: "Dismiss abiso",
    display: "Ipakita",
    displayAccessibilityControlsInThePlayer: "Ipakita accessibility mga kontrol sa ang manlalaro",
    displayArea: "Ipakita Lugar",
    displayQuickMediaPlaybackStatusIn: "Ipakita mabilis media pagpapatugtog katayuan sa ang abiso bar.",
    doNotDisturb: "Gawin Hindi Disturb",
    doNotRemind: "Gawin Hindi Remind",
    done: "Tapos na",
    doubleClickThePipToAdjust: "Double-pindutin ang PiP sa adjust nito laki",
    doubleTapToSeek: "Double-pindutin sa seek",
    download: "I-pag-i-download",
    downloadHelp: "I-pag-i-download tulong",
    downloadOverWiFiOnly: "I-pag-i-download sa ibabaw Wi-Fi lang",
    downloadQuality: "I-pag-i-download kalidad",
    downloadVideosToSdCard: "I-pag-i-download mga bidyo sa SD kard",
    dynamicRangeSdrHdr: "Dynamic Range (SDR / HDR)",
    editPlayer: "I-edit Manlalaro",
    editShortcuts: "I-edit shortcuts",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Paganahin Aplikasyon Kandado PIN Una",
    enableBedtimeSchedule: "Paganahin bedtime iskedyul",
    enableBreakReminder: "Paganahin break paalala",
    enableClickableSubtitlesForFeedback: "Paganahin clickable mga subtitle para sa feedback",
    enableDailyLimit: "Paganahin araw limit",
    enableDanmu: "Paganahin Danmu",
    enableEnhancedSecurity: "Paganahin Enhanced Seguridad",
    enableGyroscopeRotation: "Paganahin gyroscope rotation",
    enableHttpsPlayback: "Paganahin HTTPS Pagpapatugtog",
    enableKeywordFilter: "Paganahin keyword salain",
    enableLiveDanmakuByDefault: "Paganahin mabuhay Danmaku ng default",
    enableToMoveSubtitles: "Paganahin sa ilipat mga subtitle",
    enableWebPush: "Paganahin Web Push",
    enabled: "Pinagana",
    endOfEpisode: "Tapusin ng kabanata",
    endOfEps: "Tapusin ng Eps",
    endTime: "Tapusin Oras",
    endTimeHhMm: "Tapusin Oras (HH:MM)",
    enhancedStageWidthClarity: "Enhanced stage width & clarity",
    enterAppLockPin: "Ilagay Aplikasyon Kandado PIN",
    enterParentalAppLockPin: "Ilagay Parental / Aplikasyon Kandado PIN",
    enterYourAppLockPin: "Ilagay iyong Aplikasyon Kandado PIN...",
    episodes: "Mga kabanata",
    equalizerPreset: "Equalizer Preset",
    error: "Kamalian",
    everyone: "Lahat",
    exportJson: "I-export ang JSON",
    exportOpml: "I-export ang OPML",
    externalAutoPip: "Panlabas Awtomatiko PiP",
    eyeProtectionMode: "Mata Protection Modalidad",
    failedProcessingAvatarImage: "Nabigo pinoproseso avatar larawan.",
    failedSubmittingFeedback: "Nabigo submitting feedback.",
    failedToGenerateKurowrappedCard: "Nabigo sa generate KuroWrapped kard.",
    failedToVerifyPin: "Nabigo sa i-verify PIN.",
    fast: "Mabilis",
    favoriteCreators: "Paborito Mga Tagalikha",
    feedbackCategory: "Feedback kategorya",
    feedbackSavedAdminsCanReviewIt: "Feedback nai-i-save! Mga admin maaari review ito sa Admin Panel.",
    female: "Female",
    fill: "Fill",
    filterHoldSuspiciousMessages: "Salain & hawakan suspicious mga mensahe",
    filterBlockedUsers: "Salain naka-i-block mga tagagamit",
    filterBlockedUsers_2: "Salain naka-i-block mga tagagamit...",
    filterOpenSourceLicenses: "Salain bukas-source mga lisensya",
    filterPackages: "Salain mga pakete...",
    findAnswersToYourQuestionsAbout: "Hanapin mga sagot sa iyong mga tanong tungkol nag-i-download mga bidyo",
    fineTuneSpeed01x80x: "Fine-tono Bilis (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Focused mid-range dialogue clarity",
    followed: "Sinundan",
    followedUsers: "Sinundan Mga tagagamit",
    followingNotifications: "Sinusundan mga abiso",
    fontSize: "Font Laki",
    forColorBlindness: "Para sa kulay-blindness",
    forConsistentSecurityPrivateVaultShares: "Para sa consistent seguridad, Pribado Vault mga pagbabahagi iyong Aplikasyon Kandado PIN — doon ay hindi separate PIN. Paganahin Aplikasyon Kandado PIN sa Akawnt & Seguridad Mga Setting bago pagbubukas ang Vault.",
    frameRateFps: "Frame Rate (FPS)",
    free: "libre",
    full: "Puno",
    fullShareTimestampQrEmbed: "Puno Ibahagi, Timestamp QR & Embed",
    gender: "Kasarian",
    generateDigestNow: "Generate Digest Ngayon",
    gotIt: "Got it",
    grayscale: "Grayscale",
    greenRedFilter: "Berde/Pula salain",
    half: "Half",
    helpCenterFaq: "Sentro ng Tulong (FAQ)",
    hideGuide: "Itago \"?\" Gabay",
    hideFineTune01x80x: "Itago Fine-tono (0.1x–8.0x)",
    hidePlayerControls: "Itago manlalaro mga kontrol",
    high: "Mataas",
    historyAutoDelete: "Kasaysayan Awtomatiko-Burahin",
    homepageAutoPlay: "Homepage Awtomatiko-i-maglaro",
    horizontal: "Horizontal",
    ignore: "Ignore",
    imageWatermarkSettings: "Larawan watermark mga setting",
    importOpml: "Import OPML",
    inReview: "Sa Review",
    inAppMini: "Sa-Aplikasyon Mini",
    inAppNotificationBanner: "Sa-aplikasyon abiso banner",
    inAppTopBannerReminders: "Sa-aplikasyon nangunguna banner mga paalala",
    inPlayerShortcutCheatSheet: "Sa-Manlalaro Shortcut Cheat Sheet",
    incognitoActive: "Incognito aktibo",
    incognitoBrowsingMode: "Incognito Pagba-mag-browse Modalidad",
    incorrectAppLockPin: "Incorrect Aplikasyon Kandado PIN.",
    incorrectPinOrDoesNotMatch: "Incorrect PIN o gumagawa hindi tugma Aplikasyon Kandado.",
    incorrectPin: "Incorrect PIN.",
    informationCenter: "Impormasyon Gitna",
    installKurotubeApp: "I-install KuroTube Aplikasyon",
    interactionNotification: "Interaction Abiso",
    interactionNotifications: "Interaction Mga Abiso",
    internalAutoPip: "Internal Awtomatiko PiP",
    invalidCode: "Hindi Balido code",
    invalidDate: "Hindi Balido petsa",
    ipLocationDisplay: "IP Lokasyon Ipakita",
    issueDescription: "Isyu Paglalarawan",
    keepEnabled: "Panatilihin Pinagana",
    keepLikedVideosPrivate: "Panatilihin nagustuhan mga bidyo pribado",
    keepSavedPlaylistsPrivate: "Panatilihin nai-i-save mga listahan ng pagtugtog pribado",
    keepSubscriptionsPrivate: "Panatilihin mga subscription pribado",
    keyboardShortcuts: "Keyboard Shortcuts",
    kidsProfileWeeklyReport: "Mga bata Propayl Lingguhan I-iulat",
    kurotubeRealStatsNoDemoData: "KuroTube • Tunay Stats (Hindi Demo Datos)",
    kurotubeCertification: "KuroTube Certification",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube Certification confirms authentic mga tagalikha, original mga kanal, at trusted partners.",
    kurotubeLinkDetected: "KuroTube kawing detected",
    kurotubeLocked: "KuroTube Locked",
    kurotubeViewer: "KuroTube Manonood",
    language: "Wika",
    large: "Malaki",
    largeSubtitles: "Malaki Mga subtitle",
    last7Days: "Huli 7 mga araw",
    layoutDensity: "Layout Density",
    legalHelpAppInfo: "Legal, Tulong & Aplikasyon Impormasyon",
    like: "I-gusto",
    likes: "Mga I-gusto",
    listLoop: "Listahan loop",
    liveChat: "Live chat",
    liveGiftStickerHighlights: "Mabuhay regalo & sticker highlights",
    liveSensorActive: "Mabuhay Sensor Aktibo",
    liveWatchExpBonus: "Mabuhay panoorin EXP bonus",
    loadingYourSavedPreferences: "Naglo-load iyong nai-i-save mga kagustuhan...",
    lock: "Lock",
    lockNow: "Kandado Ngayon",
    longPressToSpeedUp: "Mahaba pindutin sa bilis itaas",
    loopPlayback: "Loop pagpapatugtog",
    low: "Mababa",
    male: "Male",
    manageNotificationDeliveryForEachSubscribed: "Pamahalaan abiso paghahatid para sa bawat naka-mag-subscribe kanal.",
    manageSubProfilesAccount: "Pamahalaan Sub-Propayls & Akawnt",
    manualBedtimeModeTurnedOff: "Manwal Bedtime Modalidad naka-on naka-off",
    markerColor: "Marker kulay:",
    masterSwitchForReceivingNotifications: "Master lumipat para sa tumatanngap mga abiso",
    maxAvatarSizeIs5Mb: "Max avatar laki ay 5 MB.",
    medium: "Medium",
    mentions: "Mentions",
    messageBlocklistKeywords: "Mensahe Listahan ng naka-i-block Mga keyword",
    messageReceptionSettings: "Mensahe Reception Mga Setting",
    min: "min",
    minDay: "min/araw",
    minutes: "mga minuto",
    minutes_2: "Mga minuto",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Mobile datos usage paalala",
    morePlaybackSettings: "Higit Pa pagpapatugtog mga setting",
    motionAnimations: "Motion & Animations",
    motionActive: "Motion Aktibo",
    mutedPlaybackInFeedsOverWi: "Naka-i-mute pagpapatugtog sa mga feed sa ibabaw Wi-Fi lang",
    never: "Hindi Kailanman",
    neverMind: "Hindi Kailanman Mind",
    newBadges: "Bago mga badge",
    newFollowers: "Bago Mga Tagasunod",
    newPasswordMin8Chars: "Bago password (min 8 chars)",
    newVersionAvailable: "Bago bersyon available",
    nickname: "Nickname",
    nicknameMustBe224Characters: "Nickname dapat maging 2–24 characters.",
    nicknameSaved: "Nickname nai-i-save",
    no: "Hindi",
    noAdditionalPlaylistsAvailable: "Hindi additional mga listahan ng pagtugtog available.",
    noBlockedAccountsYet: "Hindi naka-i-block mga akawnt pa.",
    noKidsProfileConfiguredYetCreate: "Hindi Mga bata propayl configured pa. Gumawa isang Mga bata sub-propayl sa ang Propayl pahina sa monitor bata-tiyak lingguhan mga ulat.",
    noLoop: "Hindi loop",
    noMatchingSettingsFound: "Hindi tumutugma mga setting natagpuan.",
    noNotesOrBookmarksSavedYet: "Hindi mga tala o bookmarks nai-i-save pa.",
    noPlaylistsInsidePrivateVaultYet: "Hindi mga listahan ng pagtugtog sa loob Pribado Vault pa.",
    noRealActivityYet: "Hindi tunay aktibidad pa",
    noValidWebvttSrtTimestampCues: "Hindi balido WebVTT/SRT timestamp cues natagpuan (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Hindi mga bidyo sa loob Pribado Vault pa.",
    nonBinary: "Non-binary",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (Mas Kaunti datos, faster naglo-i-load)",
    notInterested: "Hindi Interested",
    notesMarkdown: "Mga Tala (Markdown)",
    notesBookmarks: "Mga Tala & Bookmarks",
    notifications: "Mga Abiso",
    notifyMeAboutActivityFromThe: "Notify me tungkol aktibidad mula sa ang mga kanal I'm naka-mag-subscribe sa",
    notifyMeAboutCommentsAndOther: "Notify me tungkol mga komento at iba aktibidad naka-sa aking kanal o mga bidyo",
    notifyMeAboutRepliesLikesAnd: "Notify me tungkol mga tugon, mga i-gusto, at iba aktibidad naka-sa aking mga komento, at aktibidad naka-sa aking mga paskil naka-sa iba mga kanal",
    notifyMeOfNewProductUpdates: "Notify me ng bago product mga i-update at announcements",
    notifyMeOfPromotionalContentAnd: "Notify me ng promotional nilalaman at offerings, i-gusto mga miyembro-lamang perks",
    notifyMeOfSuggestedPostsFor: "Notify me ng suggested mga paskil para sa aking kanal",
    notifyMeOfVideosIMight: "Notify me ng mga bidyo I maaaring i-gusto batay naka-sa ano I panoorin",
    notifyMeWhenIReceiveA: "Notify me kapag I tanggapin isang bago badge",
    notifyMeWhenOthersMentionMy: "Notify me kapag mga iba banggitin aking kanal",
    notifyMeWhenOthersShareRemix: "Notify me kapag mga iba ibahagi, remix, o respond sa aking nilalaman naka-sa kanilang mga kanal",
    notifyMeWithRecommendedTrendsAnd: "Notify me kasama ang inirerekomenda trends at ways sa gumawa",
    nowPlaying: "Ngayon nagpe-maglaro",
    off: "Naka-off",
    offerAQuickPromptToOpen: "Offer isang mabilis prompt sa buksan KuroTube bidyo mga kawing detected sa iyong clipboard.",
    offlineStorage: "Offline Imbakan",
    onAndroidThisActionLaunchesOs: "Naka-sa Android, ito aksyon launches OS Aplikasyon Abiso Mga Setting direkta. Sa isang web browser, request pahintulot sa ibaba o gamitin site mga setting.",
    onVaultItemsAreHiddenFrom: "Naka-sa: Vault mga item ay nakatago mula sa Tahanan, Maghanap, Kasaysayan, Mga Listahan ng Pagtugtog, Subtitle Index & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Kapag pinagana, iyong mga komento at mga tugon sa ang komento seksyon ay ipakita iyong IP lokasyon",
    oneClickAntiHarassment: "One-pindutin Anti-Panliligalig",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Lang i-pag-i-download sa ibabaw Wi-Fi at unrestricted mobile datos",
    opacity: "Opacity",
    open: "Buksan",
    openCreatorStudio: "Buksan Istudio ng Tagalikha",
    openKeyboardShortcuts: "Buksan Keyboard Shortcuts",
    openKidsWeeklyReportWellbeing: "Buksan Mga bata Lingguhan I-iulat & Wellbeing",
    openPrivateVault: "Buksan Pribado Vault",
    openStudyModeBilingualAudioSubs: "Buksan Mag-aral Modalidad (Bilingual Tunog/Subs)",
    openSourceLicenses: "Bukas-Source Mga lisensya",
    opensAMiniWindowWhenNavigating: "Nagbubukas isang mini bintana kapag navigating sa iba sa-aplikasyon mga pahina sa magpatuloy bidyo pagpapatugtog",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt out ng pampubliko leaderboards",
    originalBalancedAudioOutput: "Original balanced tunog output",
    other: "Iba",
    otherNotifications: "Iba Mga Abiso",
    otherSettings: "Iba Mga Setting",
    otherSubscriptionScheduledReminders: "Iba subscription/naka-iskedyul mga paalala",
    othersReusingMyContent: "Mga iba reusing aking nilalaman",
    parentalControlsKidsMode: "Parental Mga kontrol & Mga bata Modalidad",
    parentalPinProtectionIsEnabledEnter: "Parental PIN protection ay pinagana. Ilagay iyong PIN sa reduce o huwag paganahin oras mga limit.",
    parentalPinRequirementDisabled: "Parental PIN requirement hindi pinagana.",
    passkeyAdded: "Passkey added",
    passkeyUnavailable: "Passkey hindi available.",
    passkeyVerificationCancelled: "Passkey beripikasyon cancelled.",
    passkeys: "Passkeys",
    passwordChanged: "Password changed",
    pauseLocalWatchSearchHistoryWhile: "I-pause lokal panoorin & maghanap kasaysayan habang pagba-mag-browse",
    performanceEngineDataExportImport: "Pagganap Engine & Datos Export/Import",
    pictureInPicture: "Larawan-sa-larawan",
    pictureInPicture_2: "Larawan-sa-Larawan",
    pinProtectionKidsWeeklySummaryAnd: "PIN protection, Mga bata lingguhan buod, at bedtime enforcement",
    pinToDisable: "PIN sa huwag paganahin",
    pinchToRotateOrZoom: "Pinch sa rotate o zoom",
    pipPlayback: "PiP Pagpapatugtog",
    pipSubtitlesAudio: "PiP, mga subtitle, tunog",
    playPauseVideo: "I-maglaro / I-pause bidyo",
    playbackFeedback: "Pagpapatugtog Feedback",
    playbackSettings: "Pagpapatugtog Mga Setting",
    playbackSpeed: "Pagpapatugtog Bilis",
    playerDanmaku: "Manlalaro & Danmaku",
    playerRemappableKeyboardShortcuts: "Manlalaro & Remappable Keyboard Shortcuts",
    playlistAddedToPrivateVault: "Listahan ng Pagtugtog nadagdag sa Pribado Vault.",
    playlistRemovedFromVault: "Listahan ng Pagtugtog inalis mula sa Vault.",
    playlists: "Mga Listahan ng Pagtugtog",
    pleaseEnterADetailedMessageMin: "Paki ilagay isang detailed mensahe (min 8 characters).",
    pleaseEnterASubjectMin3: "Paki ilagay isang subject (min 3 characters).",
    pleaseModifyNotificationSettingsForKurotube: "Paki modify abiso mga setting para sa KuroTube sa iyong aparato's Mga Setting - Mga Abiso",
    pleaseSelectAJpegPngOr: "Paki piliin isang JPEG, PNG, o WebP larawan.",
    postSuggestions: "Paskil mga mungkahi",
    postsWillBeTranslatedIntoYour: "Mga paskil ay maging translated sa iyong pinili wika kapag posible.",
    preCacheAppUpdatesAndOffline: "Pre-cache aplikasyon mga i-update at offline worker bundles lang naka-sa unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Predictive Feed Prefetch",
    preferAudioDescriptionTrack: "Prefer Tunog Paglalarawan Track",
    preferSdhCaptionsDeafHardOf: "Prefer SDH Mga caption (Deaf/Mahirap-ng-Hearing)",
    pressAnytimeInTheVideoPlayer: "Pindutin \"?\" anytime sa ang bidyo manlalaro sa buksan lahat shortcuts. Pindutin anumang row sa ibaba at pindutin isang bago susi sa remap (conflicts awtomatikong swap).",
    pressKey: "Pindutin susi...",
    privacyVault: "Privacy & Vault",
    privacyPolicy: "Privacy Policy",
    privateMessageNotifications: "Pribado mensahe mga abiso",
    privateVault: "Pribado Vault",
    privateVaultIsTiedToYour: "Pribado Vault ay tied sa iyong akawnt at pinoprotektahan ng iyong Aplikasyon Kandado PIN.",
    privateVaultLocked: "Pribado Vault locked.",
    productUpdates: "Product mga i-update",
    profileAvatar: "Propayl avatar",
    profileLinkCopied: "Propayl kawing copied",
    profilePhoto: "Propayl Larawan",
    profileQrCode: "Propayl QR Code",
    promotionalContentAndOfferings: "Promotional nilalaman at offerings",
    promotions: "Promotions",
    promptRemotePlaybackDevice: "Prompt Remote Pagpapatugtog Aparato",
    protanopiaRedWeak: "Protanopia (Pula-Mahina)",
    protectAndHideYourSelectedVideos: "Protektahan at itago iyong pinili mga bidyo at mga listahan ng pagtugtog",
    qrCodeProfile: "QR Code Propayl",
    queueFlaggedOrSpammyLiveChat: "Queue flagged o spammy mabuhay chat mga mensahe para sa host approval bago sila lumitaw naka-sa stream",
    quickHideFromAllFeeds: "Mabilis-Itago mula sa Lahat Mga feed",
    quietHoursOn: "Tahimik Mga oras: Naka-sa",
    reactionManagement: "Reaksyon Management",
    ready: "Handa",
    realTimeActivityPulse1sInterval: "Tunay-Oras Aktibidad Pulse (1s Interval)",
    realTimeDeviceScreenSensors: "Tunay-Oras Aparato & Screen Sensors",
    receiveNotifications: "Tanggapin Mga Abiso",
    receiveNotificationsForNewFollowers: "Tanggapin mga abiso para sa bago mga tagasunod?",
    recommendPotentiallyInterestingContent: "Recommend potentially kawili-wili nilalaman",
    recommendationsForYou: "Mga Rekomendasyon para sa ikaw",
    recommendedDownloads: "Inirerekomenda mga i-download",
    recommendedVideos: "Inirerekomenda mga bidyo",
    recommendedWaysToCreate: "Inirerekomenda ways sa gumawa",
    redGreenFilter: "Pula/Berde salain",
    reduceDownloadQuality: "Reduce i-pag-i-download kalidad",
    reduceSmartDownloadsQuality: "Reduce Smart mga i-download kalidad",
    reduceVideoQuality: "Reduce bidyo kalidad",
    refresh: "Refresh",
    regenerateRecoveryCodes: "Regenerate Recovery Codes",
    remappablePlayerShortcuts: "Remappable Manlalaro Shortcuts",
    rememberDanmuToggleStatus: "Remember danmu i-toggle katayuan",
    rememberPrefsForChannel: "Remember Prefs para sa Kanal",
    remindMeToTakeABreak: "Remind me sa kumuha isang break",
    remindMeWhenItSTime: "Remind me kapag it's oras sa sleep",
    reminders: "Mga paalala",
    remindersBedtimeMode: "Mga paalala & Bedtime Modalidad",
    remove: "Alisin",
    replies: "Mga Tugon & @",
    report: "I-iulat",
    reportCommunityAudioTrack: "I-iulat komunidad tunog track",
    reportCommunitySubtitleTrack: "I-iulat komunidad subtitle track",
    reportThisCommunitySubtitle: "I-iulat ito komunidad subtitle",
    reportThisCommunityTrack: "I-iulat ito komunidad track",
    requestBrowserNotificationPermission: "Request Browser Abiso Pahintulot",
    requireAppPinForTimeContent: "Require Aplikasyon PIN para sa oras/nilalaman overrides",
    reset: "I-reset",
    resolution: "Resolution",
    restoreDefaultKeywords: "Restore Default Mga keyword",
    revoke: "Revoke",
    revokeOthers: "Revoke Mga iba",
    rightBottomOfImage: "Tama ibaba ng larawan",
    role: "Role",
    sample: "Sample",
    save: "I-save",
    saveQr: "I-save QR",
    saved: "Nai-i-save",
    saving: "Nagse-i-save...",
    schedule: "Iskedyul",
    scheduledDigest: "Naka-iskedyul digest",
    screen: "Screen",
    screenshotAttached: "Screenshot attached",
    screenshotMustBe5MbOr: "Screenshot dapat maging 5 MB o smaller.",
    screenshotQuickSharing: "Screenshot Mabilis Pagbabahagi",
    scrollSpeed: "Mag-scroll Bilis",
    sdCard: "SD Kard",
    sdCardStorageUsed: "SD kard imbakan ginamit",
    sdhTracksShouldIncludeSoundEffect: "SDH tracks dapat include tunog effect mga i-tag [i-gusto ito] o speaker mga pangalan (Pangalan:).",
    searchContentUpdateReminder: "Maghanap nilalaman i-update paalala",
    searchSettings: "Maghanap mga setting",
    searchSettings_2: "Maghanap mga setting...",
    seconds: "mga segundo",
    secret: "Secret",
    securityAlertsWarnYouAboutUnrecognized: "Seguridad alerts warn ikaw tungkol unrecognized logins, password mga pagbabago, at 2FA mga pagbabago kahit kapag Gawin Hindi Disturb ay aktibo. Ay ikaw sigurado?",
    securityCenter: "Seguridad Gitna",
    seeOriginal: "Makita Original",
    seekDuration: "Seek tagal",
    selectFilter: "Piliin salain",
    selectQualityForEveryVideo: "Piliin kalidad para sa bawat bidyo",
    selfServiceTools: "Self-Service Tools",
    sendDanmu: "Send danmu",
    sending: "Sending...",
    sensorsWatch: "Sensors & Panoorin",
    sent: "Naipadala",
    series: "Serye",
    seriesUpdateReminders: "Serye i-update mga paalala",
    serviceNotifications: "Service mga abiso",
    session: "Session",
    set: "Set",
    setAppLockPinInSettings: "Itakda Aplikasyon Kandado PIN sa Mga Setting",
    setHowLongYouCanScroll: "Itakda paano mahaba ikaw maaari mag-scroll ang Maiikling Bidyo bidyo feed bawat araw",
    setPin: "Set PIN",
    setUpTotp2fa: "Set Up TOTP 2FA",
    settings: "Mga Setting",
    settingsCategories: "Mga Setting mga kategorya",
    settingsCategoryNotFound: "Mga Setting Kategorya Hindi Natagpuan",
    sfxMasterVolume: "SFX Master Volume",
    share: "Ibahagi",
    shortBookmarkDescriptionOptional: "Maikli i-bookmark paglalarawan (opsyonal)...",
    shortSummaryOfYourFeedback: "Maikli buod ng iyong feedback",
    shortTermProtection: "Maikli-tuntunin Protection",
    shortsFeedLimit: "Maiikling Bidyo feed limit",
    showAQuickShareBarAfter: "Ipakita isang mabilis ibahagi bar pagkatapos capturing isang sa-manlalaro bidyo frame.",
    showHighlightedChatNoticesWhenViewers: "Ipakita highlighted chat notices kapag mga manonood reach KuroCoin regalo o animated sticker milestones.",
    showSignLanguagePipOverlayWhen: "Ipakita Mag-sign Wika PIP Overlay kapag available",
    signIn: "Mag-sign sa",
    signInRequired: "Mag-sign sa Kinakailangan",
    signInToAccount: "Mag-sign sa sa Akawnt",
    signInToCustomizePerChannel: "Mag-sign sa sa customize per-kanal abiso alerts.",
    signInToImportSubscriptionsOr: "Mag-sign sa sa import mga subscription o mga listahan ng pagtugtog.",
    signInToManage2faPasskeys: "Mag-sign sa sa pamahalaan 2FA, passkeys, at aktibo aparato sessions.",
    signInToManageLinkedIdentities: "Mag-sign sa sa pamahalaan linked identities at sub-profiles.",
    signInToOpenPrivateVault: "Mag-sign sa sa buksan Pribado Vault.",
    signLanguage: "Mag-sign Wika",
    signOut: "Mag-sign out",
    signOutAccount: "Mag-sign out akawnt",
    signedInKurotubeAccountInGood: "Signed-sa KuroTube akawnt sa mabuti nakatayo",
    singleEpisode: "Single Kabanata",
    singleColumnVideoAutoplay: "Single-column Bidyo Autoplay",
    singleTapDanmuToLikeOr: "Single-pindutin danmu sa i-gusto o i-iulat",
    sleepReminder: "Sleep Paalala",
    sleepTimer: "Sleep Timer",
    sleepTimerEndedPlaybackPaused: "Sleep timer ended — pagpapatugtog naka-pause.",
    slow: "Mabagal",
    small: "Maliit",
    smartDigestQuietHoursWebPush: "Smart Digest, Tahimik Mga oras & Web Push",
    snooze10m: "Snooze 10m",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Ilang mga feature mayo hindi ipakita naka-sa screen due sa iba bidyo properties",
    source: "Source",
    speed: "Bilis",
    spoilerGuard: "Spoiler Guard",
    startPlaybackWhenEnteringVideoDetails: "Simulan pagpapatugtog kapag entering bidyo mga detalye",
    startTime: "Simulan Oras",
    startTimeHhMm: "Simulan Oras (HH:MM)",
    stretch: "Stretch",
    subject: "Subject",
    submit: "Submit",
    submitEncounteredPlaybackIssuesWeLl: "Submit nakaranas ng pagpapatugtog mga isyu, we'll fix sila ASAP meow~",
    subscriptionReservationNotifications: "Subscription/reservation mga abiso",
    subscriptions: "Mga Subscription",
    subscriptionsExportedAsOpml: "Mga Subscription exported bilang OPML",
    subtitleAiDubbing: "Subtitle & AI Dubbing",
    subtitleFeedbackMode: "Subtitle Feedback Modalidad",
    subtitleRepositioning: "Subtitle repositioning",
    subtitleSettings: "Subtitle Mga Setting",
    subtitles: "Mga subtitle",
    subtitlesSdhAccessibilityTracks: "Mga subtitle, SDH & Accessibility Tracks",
    suggestVideosIMightLikeTo: "Suggest mga bidyo I maaaring i-gusto sa panoorin naka-sa TV.",
    supporterRanksLevelBadges: "Supporter mga ranggo & antas mga badge",
    surfaceColor: "Ibabaw Kulay",
    switchBetweenHalfFullScreenPlayer: "Lumipat sa pagitan ng half/puno screen manlalaro sa pamamagitan ng gyroscope",
    switchProfileVerifyIdentityOrManage: "Lumipat propayl, i-verify identity, o pamahalaan akawnt katayuan",
    takoMascotAnimations: "Tako Mascot Animations",
    tapDanmuToLikeCopyEtc: "Pindutin danmu sa i-gusto, kopyahin, etc.",
    tapHereToManageNotificationSettings: "Pindutin dito sa pamahalaan abiso mga setting para sa bawat naka-mag-subscribe kanal",
    tappingHomeButtonWhileWatchingContinues: "Tapping Tahanan pindutan habang panonood continues pagpapatugtog sa isang miniature manlalaro naka-sa nangunguna ng iba apps",
    termsOfService: "Mga Tuntunin ng Service",
    textSizeScaling: "Text Laki Scaling",
    thatNicknameIsAlreadyTaken: "Iyan nickname ay na taken.",
    themeStudioAa451: "Tema Istudio (AA 4.5:1 Contrast Guard)",
    timer: "Timer",
    today: "Ngayon",
    todaySScreenWatchTime24: "Ngayon's Screen & Panoorin Oras (24 Mga oras)",
    toggleCaptions: "toggle Mga caption",
    toggleDanmaku: "toggle Danmaku",
    toggleDanmu: "toggle Danmu",
    toggleFullscreen: "toggle Fullscreen",
    toggleMute: "toggle I-mute",
    toggleTheaterMode: "toggle Teatro Modalidad",
    top: "Nangunguna",
    topSafeZones: "Nangunguna ligtas zones",
    topZones: "Nangunguna ZONES",
    totalWatchTimeReal: "KABUUANG Panoorin Oras (REAL)",
    totpCodeToDisable: "TOTP code sa huwag paganahin",
    totpDisabled: "TOTP hindi pinagana.",
    totpEnabled: "TOTP pinagana!",
    touchTargetSize: "Touch Target Laki",
    translationSubtitles: "Translation & Mga subtitle",
    triggersKuroMascotBreakSuggestionsDuring: "Triggers Kuro mascot break mga mungkahi habang continuous panonood",
    tritanopiaBlueWeak: "Tritanopia (Asul-Mahina)",
    turnOff: "I-on Naka-off",
    turnOffAccountSecurityNotification: "I-on naka-off Akawnt Seguridad Abiso?",
    turnOffBedtimeModeNow: "I-on Naka-off Bedtime Modalidad Ngayon",
    twoFingerDoubleTapToToggle: "Two-finger double-pindutin sa i-toggle danmu",
    uiSoundEffectsKawaiiSfx: "UI Tunog Effects (Kawaii SFX)",
    uidCopied: "UID copied",
    ultraHd: "Ultra HD",
    unblock: "I-unblock",
    unblockAll: "I-unblock Lahat",
    unfollowedUserMessageAlerts: "Nai-unfollow Tagagamit Mensahe Alerts",
    unlockWithPasskey: "Unlock kasama ang Passkey",
    unset: "Unset",
    untitledPlaylist: "Untitled Listahan ng Pagtugtog",
    updatePassword: "I-update Password",
    updateReadyReloadToApply: "I-update handa — i-reload sa ilapat!",
    updateRemindersForFollowedCreators: "I-update mga paalala para sa sinundan mga tagalikha",
    updates: "Mga I-update",
    uploadAJpegPngOrWebp: "Mag-upload isang JPEG, PNG, o WebP larawan (max 5 MB). Ikaw maaari crop ito bago nagse-i-save.",
    uploadOverWiFiOnly: "Mag-upload sa ibabaw Wi-Fi lang",
    uploadServiceNotification: "Mag-upload Service Abiso",
    useJpegPngOrWebpScreenshot: "Gamitin JPEG, PNG, o WebP screenshot.",
    useSdCard: "Gamitin SD kard",
    used: "used",
    usedForAgeRestrictedContentVerification: "Ginamit para sa panahon-pinaghigpitan nilalaman beripikasyon.",
    valueAddedServiceNotifications: "Halaga-nadagdag service mga abiso",
    vaultQuickHideEnabled: "Vault Mabilis-Itago pinagana",
    vaultWillAutomaticallyRelockWhenYou: "Vault ay awtomatikong relock kapag ikaw umalis ito pahina o lumipat apps.",
    verificationUnderReview: "Beripikasyon Sa ilalim Review",
    verified: "Na-i-verify",
    verifiedCreatorAccount: "Na-i-verify Tagalikha Akawnt",
    verify: "I-verify",
    verifyParentalAppLockPin: "I-verify Parental / Aplikasyon Kandado PIN",
    verifying: "Verifying...",
    vertical: "Patayo",
    videoAddedToPrivateVault: "Bidyo nadagdag sa Pribado Vault.",
    videoNotes: "Bidyo Mga Tala",
    videoQualityOnMobileNetworks: "Bidyo kalidad naka-sa mobile networks",
    videoQualityOnWiFi: "Bidyo kalidad naka-sa Wi-Fi",
    videoRemovedFromVault: "Bidyo inalis mula sa Vault.",
    videoShareCode: "Bidyo Ibahagi Code",
    videoSourceDisplaySupportCheck: "Bidyo Source & Ipakita Suporta Pag-check-in",
    videos: "mga bidyo",
    videos_2: "Mga Bidyo",
    volumeNormalization: "Volume Normalization",
    warmLowFrequencyPunch: "Maligamgam mababa-dalas punch",
    watch: "Panoorin",
    watchLater: "Panoorin Mamaya",
    watchOnTv: "Panoorin naka-sa TV",
    watchOnTvAlerts: "Panoorin naka-sa TV Alerts",
    watchTimeStatistics: "Panoorin oras statistics",
    watched: "Watched",
    watchedThisWeek: "Pinanood ito linggo",
    watchedToday: "Pinanood ngayon",
    watermarkLivePreview: "Watermark Live Preview",
    week: "Linggo",
    weeklyTotal: "Lingguhan kabuuang",
    whenAutoplayIsEnabledASuggested: "Kapag autoplay ay pinagana, isang suggested bidyo ay awtomatikong i-maglaro susunod.",
    whenEnabledNoPushNotificationsWill: "Kapag pinagana, hindi push mga abiso ay maging natanggap habang Gawin Hindi Disturb mga oras",
    whenEnabledSuspectedHarassmentAndInappropriate: "Kapag pinagana, suspected panliligalig at inappropriate conversations ay maging awtomatikong naka-i-block",
    whenEnabledWatermarksWillBeAdded: "Kapag pinagana, watermarks ay maging nadagdag sa mga larawan ipinaskil sa dynamics at mga komento",
    whenEnabledYouWillReceivePush: "Kapag pinagana, ikaw ay tanggapin push mga abiso habang gamit ang ang aplikasyon",
    whetherToReceiveNotificationsForLikes: "Whether sa tanggapin mga abiso para sa mga i-gusto at magkatulad mga aksyon",
    whoCanPostComments: "Sino maaari paskil mga komento",
    whoCanPostDanmu: "Sino maaari paskil danmu",
    whoCanSendPrivateMessages: "Sino maaari ipadala pribado mga mensahe",
    wiFiOnly: "Wi-Fi Lang",
    writeAShortBioOrAnime: "Isulat isang maikli bio o anime quote...",
    yes: "Oo",
    youAppearOfflineChangesAreSaved: "Ikaw lumitaw offline. Mga pagbabago ay nai-i-save locally at queued para sa i-sync kapag ikaw reconnect.",
    youAreOnTheLatestVersion: "Ikaw ay naka-sa ang pinakabago bersyon (v1.1.8+Matatag.202611292200).",
    youHaveNotSubscribedToAny: "Ikaw ay maaaring hindi naka-mag-subscribe sa anumang mga kanal pa.",
    youWillReceiveNotificationsForComments: "Ikaw ay tanggapin mga abiso para sa mga komento, danmu (bullet komento), etc. mula sa mga ito people",
    yourChannel: "Iyong kanal",
    yourScheduledDailyDigestIsReady: "Iyong naka-iskedyul araw digest ay handa sa Mga Abiso.",
    zoom: "Zoom",
    zoomToFillScreen: "Zoom sa fill screen",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Aksyon kinumpirma!",
    audioEchoWarning: "Tunog Echo Babala",
    closeContributionModal: "Isara contribution modal",
    closeFeedDialog: "Isara feed dialog",
    closeModal: "Isara modal",
    closeOpmlImportModal: "Isara OPML import modal",
    closeShareDialog: "Isara ibahagi dialog",
    confirmKurotubeAction: "Kumpirmahin KuroTube Aksyon",
    deleteDocument: "Tanggalin dokumento",
    deleteEmail: "Tanggalin email",
    deleteVocabulary: "Tanggalin vocabulary",
    deviceStorageQuotaIsFullDelete: "Aparato imbakan quota ay puno. Tanggalin lokal mga bidyo o luma mga i-download at subukan muli.",
    dialog: "Dialog",
    documentDeleted: "Dokumento tinanggal",
    emailDeleted: "Email tinanggal",
    externalLinkWarning: "Panlabas Kawing Babala",
    failedToRemoveVideo: "Nabigo sa alisin bidyo.",
    highlightVoteRemoved: "Highlight boto inalis.",
    noteDeleted: "Tala tinanggal",
    openDemoModal: "Buksan Demo Modal",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Drawer & Toast Sistema:",
    passkeyRegistrationWasCancelledOrFailed: "Passkey registration ay cancelled o nabigo.",
    removeFromPlaylist: "Alisin mula sa listahan ng pagtugtog",
    removedFromSaved: "Inalis mula sa nai-i-save",
    signInToCancelATime: "Mag-sign sa sa kanselahin isang oras capsule.",
    signInToDeleteClips: "Mag-sign sa sa tanggalin mga clip.",
    signInToDeleteComments: "Mag-sign sa sa tanggalin mga komento.",
    signInToRemoveYourVote: "Mag-sign sa sa alisin iyong boto.",
    takoAlwaysMakesSureDialogsLook: "Tako palagi makes sigurado dialogs tingnan malinis naka-sa mobile at tablet mga aparato!",
    takoNoticedAnUnexpectedIssueLoading: "Tako noticed isang unexpected isyu naglo-i-load ito tingnan. Gamitin ang mga aksyon sa ibaba sa recover.",
    thisIsAKurotubeModalDialog: "Ito ay isang KuroTube modal dialog kasama ang makinis 60FPS tagsibol animasyon, mag-scroll locking, at consistent pindutan layout.",
    videoRemovedFromPlaylist: "Bidyo inalis mula sa listahan ng pagtugtog.",
    vocabularyDeleted: "Vocabulary tinanggal.",
    warningQualityLoweredDueToNetwork: "Babala: Kalidad lowered due sa network!",
    youDoNotHavePermissionTo: "Ikaw gawin hindi ay maaaring pahintulot sa kanselahin ito oras capsule.",
    youDoNotHavePermissionTo_2: "Ikaw gawin hindi ay maaaring pahintulot sa tanggalin ito komento.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "Lahat mga abiso cleared",
    allNotificationsMarkedAsRead: "Lahat mga abiso marked bilang nabasa",
    allWatchActivityAndCreatorUpdates: "Lahat panoorin aktibidad at tagalikha mga i-update ay lumitaw dito.",
    browserNotificationPermissionIsDeniedEnable: "Browser abiso pahintulot ay tinanggihan. Paganahin ito sa iyong browser site mga setting.",
    building: "Building...",
    bundleIntoDigest: "Bundle sa Digest",
    clearAll: "I-malinaw Lahat",
    clearNotifications: "I-malinaw mga abiso",
    clearSearch: "I-malinaw Maghanap",
    digestIsCurrentlyPausedOrSnoozed: "Digest ay kasalukuyan naka-pause o snoozed.",
    digestSnoozedFor2Hours: "Digest snoozed para sa 2 mga oras.",
    hideThisNotification: "Itago ito abiso",
    items: "items",
    justNow: "Lang ngayon",
    loadingMoreNotifications: "Naglo-load higit pa mga abiso...",
    localNotificationPermissionIsAvailableBut: "Lokal abiso pahintulot ay available, ngunit VAPID / FCM background push ay hindi configured sa ito lokal runtime — remote background push kapag sarado requires server deployment.",
    markAllAsRead: "Mark lahat bilang nabasa",
    markAsUnread: "Mark bilang hindi pa nababasa",
    moveToDigest: "Ilipat sa Digest",
    muteChannel: "I-mute Kanal",
    newText: "bago",
    newEpisodes: "bago mga kabanata",
    newNotificationReceived: "Bago abiso natanggap!",
    newVideos: "bago mga bidyo",
    noMatchingResults: "Hindi tumutugma mga resulta",
    noUnreadNotifications: "Hindi hindi pa nababasa mga abiso",
    notificationHidden: "Abiso nakatago",
    notificationOptions: "Abiso Mga opsyon",
    notificationRemoved: "Abiso inalis",
    notificationSettings: "Abiso mga setting",
    notificationsCleared: "Mga Abiso cleared",
    openFull: "Buksan Puno →",
    optionsMenu: "Mga opsyon Menu",
    priority: "Priority",
    priority_2: "Priority: ",
    quietHoursActive: "Tahimik Mga oras Aktibo",
    quietHoursFormatMustBeHh: "Tahimik mga oras format dapat maging HH:mm (00:00 - 23:59).",
    readAll: "Nabasa Lahat",
    removeChannelPriority: "Alisin Kanal Priority",
    removePriority: "Alisin Priority",
    searchNotifications: "Maghanap Mga Abiso",
    searchNotifications_2: "Maghanap mga abiso...",
    signInToSaveChannelRules: "Mag-sign sa sa i-save kanal mga panuntunan.",
    signInToYourAccountTo: "Mag-sign sa sa iyong akawnt sa i-save abiso mga kagustuhan.",
    simulateIncomingNotification: "Simulate incoming abiso",
    smartDigest: "Smart Digest",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Pindutin sa collapse",
    thisBrowserAndroidWebviewDoesNot: "Ito browser / Android WebView gumagawa hindi suporta ang Web Abiso API. Alerts ay pa rin maging delivered sa iyong sa-aplikasyon mga abiso.",
    unread: "Hindi pa nababasa",
    viewAllNotifications: "Tingnan Lahat Mga Abiso",
    watchNow: "Panoorin Ngayon",
    webPushIsReadyToReceive: "Web Push ay handa sa tanggapin mga abiso kapag permitted.",
  },
  states: {
    aBExperimentNotFound: "Isang/B experiment hindi natagpuan.",
    aBVariantNotFound: "Isang/B variant hindi natagpuan.",
    clipNotFoundOrHiddenBy: "Clip hindi natagpuan o nakatago ng moderation.",
    commentOrPhotoCannotBeEmpty: "Komento o larawan hindi maaari maging walang laman.",
    componentFailedToLoad: "Component nabigo sa i-load",
    danmakuTextCannotBeEmpty: "Danmaku text hindi maaari maging walang laman.",
    deviceIsStillOfflineCheckWi: "Aparato ay pa rin offline. Pag-check-in Wi-Fi o airplane modalidad.",
    duetRecordingFileIsEmptyOr: "Duet nag-record payl ay walang laman o ay maaaring hindi naging nai-record pa.",
    emptyFile0BytesPleaseChoose: "Walang laman payl (0 bytes). Paki piliin isang balido bidyo payl.",
    failedToChangeRole: "Nabigo sa baguhin role",
    failedToCopyJson: "Nabigo sa kopyahin JSON",
    failedToDownloadFeed: "Nabigo sa i-pag-i-download feed.",
    failedToExportData: "Nabigo sa export datos: ",
    failedToJoinVoiceChat: "Nabigo sa sumali boses chat.",
    failedToLoadBundledDemoVideo: "Nabigo sa i-load bundled demo bidyo asset",
    failedToLoadImageForCompression: "Nabigo sa i-load larawan para sa compression",
    failedToLoadVideoSegment: "Nabigo sa i-load bidyo segment!",
    failedToLoadXmlFeed: "Nabigo sa i-load XML feed.",
    failedToOpenMicrophone: "Nabigo sa buksan mikropono.",
    failedToPublishReactionDuet: "Nabigo sa i-publish Reaksyon Duet.",
    failedToReadOpmlFile: "Nabigo sa nabasa OPML payl.",
    failedToRecordCardReview: "Nabigo sa i-record kard review.",
    failedToRunOpmlImport: "Nabigo sa run OPML import.",
    failedToSubmitContribution: "Nabigo sa submit contribution.",
    failedToSubmitHighlightVote: "Nabigo sa submit highlight boto.",
    failedToSubmitReportPleaseSign: "Nabigo sa submit i-iulat. Paki mag-sign sa una.",
    failedToSubmitSuggestion: "Nabigo sa submit mungkahi.",
    failedToUpdatePlaylist: "Nabigo sa i-update listahan ng pagtugtog",
    failedToVote: "Nabigo sa boto.",
    inboxEmpty: "Inbox Walang laman",
    inputWithError: "Input kasama ang Kamalian",
    interactiveEventNotFoundForThis: "Interactive kaganapan hindi natagpuan para sa ito bidyo.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube ay engineered kasama ang 60FPS pagganap, Kamalian Boundary isolation, multi-wika suporta, at responsive layouts sa buong mga telepono, tablets, desktops, at ultrawide screens.",
    loadingOembed: "Naglo-load oEmbed...",
    loadingPlaylists: "Naglo-load mga listahan ng pagtugtog...",
    loadingTopicPosts: "Naglo-load paksa mga paskil...",
    loadingXmlFeed: "Naglo-load XML feed...",
    loadingYourStudyDeck: "Naglo-load iyong mag-aral deck...",
    loading: "Nagkarga...",
    noCommunityMarkerSuggestionsForThis: "Hindi komunidad marker mga mungkahi para sa ito bidyo pa.",
    noMomentClipsForThisEpisode: "Hindi moment mga clip para sa ito kabanata pa",
    noNotesOrBookmarksYet: "Hindi mga tala o bookmarks pa",
    noPasskeysRegisteredOnThisAccount: "Hindi Passkeys nakarehistro naka-sa ito akawnt pa.",
    noPublicItemsAvailableForThis: "Hindi pampubliko mga item available para sa ito feed pa.",
    noSavedPlaylistsYetCreateYour: "Hindi nai-i-save mga listahan ng pagtugtog pa. Gumawa iyong una listahan ng pagtugtog sa ibaba.",
    noSavedVocabularyYet: "Hindi Nai-i-save Vocabulary Pa",
    noVideosFromFollowedChannelsYet: "Hindi Mga Bidyo mula sa Sinundan Mga kanal Pa",
    noVideosInDatabaseYet: "Hindi Mga Bidyo sa Database Pa",
    noteContentOrBookmarkLabelCannot: "Tala nilalaman o i-bookmark label hindi maaari maging walang laman.",
    offlineModeNoInternetConnectionShowing: "Offline Modalidad — Hindi internet koneksyon. Nagpapakita nai-i-save lokal datos.",
    originalSourceVideoNotFound: "Original source bidyo hindi natagpuan.",
    playlistNameCannotBeEmpty: "Listahan ng Pagtugtog pangalan hindi maaari maging walang laman.",
    playlistNotFound: "Listahan ng Pagtugtog hindi natagpuan.",
    schemaValidationFailed: "Schema validation nabigo",
    sourceVideoNotFound: "Source bidyo hindi natagpuan.",
    studyCardNotFound: "Mag-aral kard hindi natagpuan.",
    suggestionNotFound: "Mungkahi hindi natagpuan.",
    thisPlaylistHasNoVideosYet: "Ito listahan ng pagtugtog ay maaaring hindi mga bidyo pa.",
    timeCapsuleCommentCannotBeEmpty: "Oras capsule komento hindi maaari maging walang laman.",
    timeCapsuleNotFound: "Oras capsule hindi natagpuan.",
    uploadingContribution: "Nag-mag-upload contribution...",
    useVideoOptionsToDownloadOffline: "Gamitin bidyo mga opsyon sa i-pag-i-download offline.",
    userSessionNotFound: "Tagagamit session hindi natagpuan.",
    vocabularyEntryNotFound: "Vocabulary entry hindi natagpuan.",
    wordOrPhraseCannotBeEmpty: "Salita o phrase hindi maaari maging walang laman.",
  },
  player: {
    follow: "+ Sundan",
    msg_1DayAgo: "1 araw nakalipas",
    about: "Tungkol",
    active: "aktibo",
    adaptsToVideoSourceResolutionScreen: "Adapts sa bidyo source resolution & screen",
    advanceLyrics025Seconds: "Advance lyrics 0.25 mga segundo",
    audioDubbingTrack: "Tunog Dubbing Track",
    audioModeActive: "Tunog Modalidad Aktibo",
    audioTrackChanged: "Tunog track binago.",
    authenticationRequired: "Pagpapatunay kinakailangan.",
    backToHome: "Bumalik sa Tahanan",
    backToMenu: "Bumalik sa menu",
    backgroundPlay: "Background i-maglaro",
    backgroundPlayDisabled: "Background i-maglaro hindi pinagana",
    backgroundPlayEnabled: "Background i-maglaro pinagana",
    beTheFirstToComment: "Maging ang una sa komento!",
    beTheFirstToSuggest: "Maging ang una sa suggest",
    bedtimeModeActiveAutoplayPaused: "Bedtime modalidad aktibo — autoplay naka-pause.",
    best560SecondHighlightMomentsStraight: "Pinakamahusay 5–60 segundo highlight moments tuwid mula sa ang native manlalaro",
    bookmarkSaved: "I-bookmark nai-i-save!",
    brightness: "Brightness",
    browserWirelessDisplayPickerAvailable: "Browser wireless ipakita picker available.",
    bufferingVideo: "Buffering bidyo",
    by: "ng",
    canvasStreamIsNotSupportedOn: "Canvas stream ay hindi supported naka-sa ito aparato.",
    captionFileIsInvalidAndCould: "Caption payl ay hindi balido at maaari hindi maging fully parsed.",
    cardTitleEGCharacterName: "Kard pamagat (e.g. Character pangalan, OST pamagat...)",
    castTargetPromptCompleted: "Cast target prompt nakumpleto.",
    cellularNetworkDetectedChoosePlaybackQuality: "Cellular network detected — piliin pagpapatugtog kalidad.",
    character: "Character",
    checkingAudioDubbingTracks: "Sinusuri tunog dubbing tracks...",
    clearScreen: "I-malinaw Screen",
    clearSearch: "I-malinaw maghanap",
    clearXRaySearch: "I-malinaw X-Ray maghanap",
    clipContainsSpoilers: "Clip Contains Spoilers",
    clipDeleted: "Clip tinanggal.",
    clipLinkCopiedToClipboard: "Clip kawing copied sa clipboard!",
    clip: "Clip:",
    clippedBy: "Clipped ng",
    closeCard: "Isara kard",
    closeComments: "Isara mga komento",
    closeDescription: "Isara paglalarawan",
    closeDetails: "Isara mga detalye",
    closeEndScreen: "Isara Tapusin Screen",
    closeFeedback: "Isara feedback",
    closeLyricsPanel: "Isara lyrics panel",
    closeMenu: "Isara menu",
    closeMiniplayer: "Isara miniplayer",
    closeSignLanguageWindow: "Isara mag-sign wika bintana",
    closeXRay: "Isara X-Ray",
    commentDeleted: "Komento tinanggal",
    commentPosted: "Komento ipinaskil!",
    commentReported: "Komento nai-iulat",
    communityClips: "Komunidad Mga clip",
    communityTrackContributors: "Komunidad Track Contributors",
    containsSpoiler: "Contains Spoiler",
    containsSpoilers: "Contains Spoilers",
    contributionsHub: "Contributions Hub →",
    copyFailed: "Kopyahin nabigo",
    createShortNow: "Gumawa Maikli Ngayon",
    creatorAuthenticationRequired: "Tagalikha authentication kinakailangan.",
    creatorsCanUploadLrcEnhancedLrc: "Mga Tagalikha maaari mag-upload .LRC, Enhanced LRC (<mm:ss.xx>), o .VTT mga payl sa pamamagitan ng Istudio Track Manager.",
    dailyShortsLimitReached: "Araw Maiikling Bidyo Limit Reached",
    danmakuIsDisabledByTheCreator: "Danmaku ay hindi pinagana ng ang tagalikha.",
    danmuColor: "Danmu Kulay:",
    danmuCopied: "Danmu copied",
    danmuDisabled: "Danmu Hindi Pinagana",
    danmuLiked: "Danmu nagustuhan",
    danmuPosted: "Danmu posted!",
    danmuReported: "Danmu nai-iulat",
    danmuSent: "Danmu naipadala!",
    danmuUnliked: "Danmu unliked",
    defaultView: "Default Tingnan",
    delayLyrics025Seconds: "Delay lyrics 0.25 mga segundo",
    describeTypoTranslationFixOrTiming: "Describe typo, translation fix, o timing offset...",
    describeYourFeedbackOrIssue: "Describe iyong feedback o isyu...",
    dislike: "Dislike",
    dismissReminder: "Dismiss paalala",
    donTRecommendThisChannel: "Don't recommend ito kanal",
    downloadBlockedWiFiOnlyDownload: "I-pag-i-download naka-i-block: Wi-Fi-lamang i-pag-i-download patakaran ay aktibo naka-sa cellular.",
    editedApprovedByOwner: "Na-edit & inaprubahan ng maaari-ari.",
    embedUnavailable: "Embed Hindi Available",
    embeddingIsNotAllowedForThis: "Embedding ay hindi pinapayagan para sa ito bidyo.",
    endS: "Tapusin (s)",
    endSeconds: "Tapusin (mga segundo)",
    endScreenRecommendations: "Tapusin Screen Mga Rekomendasyon",
    endTimeMustBeGreaterThan: "Tapusin oras dapat maging greater kaysa simulan oras.",
    enterParentalPin: "Ilagay Parental PIN",
    errorLoadingMedia: "Kamalian naglo-i-load media.",
    exitFullscreen: "Lumabas fullscreen",
    exitFullscreenKaraokeView: "Lumabas fullscreen karaoke tingnan",
    expandPlayer: "Expand manlalaro",
    factDescriptionOrContextForThis: "Fact paglalarawan o context para sa ito timestamp...",
    failedSendingFeedback: "Nabigo nagpapadala feedback",
    failedToCancelTimeCapsule: "Nabigo sa kanselahin oras capsule.",
    failedToCaptureVideoFrame: "Nabigo sa capture bidyo frame.",
    failedToCreateScreenshotImageFile: "Nabigo sa gumawa screenshot larawan payl.",
    failedToDeleteClip: "Nabigo sa tanggalin clip.",
    failedToLoadEmbedPlayer: "Nabigo sa i-load embed manlalaro.",
    failedToLoadLyricsFile: "Nabigo sa i-load lyrics payl.",
    failedToLoadLyricsTrack: "Nabigo sa i-load lyrics track.",
    failedToLoadShortVideo: "Nabigo sa i-load Maikli bidyo",
    failedToPostComment: "Nabigo sa paskil komento",
    failedToRecordVideoLoop: "Nabigo sa i-record bidyo loop.",
    failedToRestartInteractiveStoryPath: "Nabigo sa restart interactive kuwento path.",
    failedToSaveNote: "Nabigo sa i-save tala.",
    failedToSaveOffline: "Nabigo sa i-save offline",
    failedToScheduleTimeCapsule: "Nabigo sa iskedyul oras capsule.",
    failedToSendXRaySuggestion: "Nabigo sa ipadala X-Ray mungkahi.",
    failedToUpdateTimeCapsule: "Nabigo sa i-update oras capsule.",
    featuredClip: "Itinampok Clip",
    follow_2: "Sundan",
    followYourFavoriteCreatorsSoTheir: "Sundan iyong paborito mga tagalikha so kanilang maikli mga bidyo lumitaw sa ito tab.",
    followers: "Mga Tagasunod",
    following: "Sinusundan",
    frameSavedToDevice: "Frame nai-i-save sa aparato.",
    fullscreen: "Fullscreen",
    fullscreenKaraokeMode: "Fullscreen karaoke modalidad",
    fullscreenKaraokeMode_2: "Fullscreen Karaoke Modalidad",
    hiddenFromRecommendations: "Nakatago mula sa mga rekomendasyon",
    highlights: "Highlights",
    highlightsReelFinishedPlaying: "Highlights Reel natapos nagpe-maglaro.",
    includeActiveSubtitleOverlay: "Include aktibo subtitle overlay",
    instrumentalMode: "Instrumental Modalidad",
    instrumentalUnavailable: "Instrumental Hindi Available",
    invalidCaptionFile: "Hindi Balido caption payl:",
    invalidVideoId: "Hindi Balido bidyo ID.",
    invalidXRayCardCategory: "Hindi Balido X-Ray kard kategorya.",
    invalidXRayCardImageUrl: "Hindi Balido X-Ray kard larawan URL.",
    jumpTo: "Jump sa",
    kurotubeClip: "KuroTube Clip",
    likeClip: "I-gusto clip",
    likeShort: "I-gusto Maikli",
    linkCopiedToClipboard: "Kawing copied sa clipboard",
    linkMustBeAValidHttp: "Kawing dapat maging isang balido http(s) URL o internal route (/panoorin/...).",
    loadingAndParsingLyrics: "Naglo-load at parsing lyrics...",
    loadingKurotubeEmbedPlayer: "Naglo-load KuroTube embed manlalaro...",
    loadingKurotubeShorts916: "Naglo-load KuroTube Maiikling Bidyo 9:16...",
    loadingSubtitleLanguages: "Naglo-i-load ng subtitle languages...",
    loadingVideo: "Naglo-load bidyo...",
    locationSetting: "Location / Setting",
    lockScreen: "Lock screen",
    lockedTapLock: "Locked • Pindutin kandado",
    loopMax5s: "Loop (Max 5s)",
    loopDuration: "Loop Tagal",
    loopThisLine: "Loop Ito Linya:",
    lyrics: "Lyrics",
    lyricsFileContentIsEmptyOr: "Lyrics payl nilalaman ay walang laman o unreadable.",
    lyricsFormatWarnings: "Lyrics Format Warnings",
    manageTimeSettings: "Pamahalaan Oras Mga Setting",
    markDanmuAsSpoiler: "Mark Danmu as Spoiler",
    markdownNoteSaved: "Markdown tala nai-i-save!",
    markedAsNotInterested: "Marked bilang Hindi Interested",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder nag-record ay hindi supported naka-sa ito browser.",
    minimizeToMiniplayer: "Minimize sa Miniplayer",
    musicOst: "Musika / OST",
    newText: "Bago",
    nextEpisode: "Susunod kabanata",
    noCastDevicesFoundOnCurrent: "Hindi Cast mga aparato natagpuan naka-sa kasalukuyan network.",
    noClipsPublishedYet: "Hindi mga clip nai-i-publish pa",
    noInstrumentalAudioTrackProvidedBy: "Hindi instrumental tunog track provided ng ang tagalikha.",
    noLiveShortsRightNow: "Hindi Mabuhay Maiikling Bidyo Tama Ngayon",
    noLyricsTrackYet: "Hindi lyrics track pa",
    noMessagesInTheWaitingRoom: "Hindi mga mensahe sa ang naghihintay silid pa. Sabihin kumusta sa ang tagalikha at iba mga manonood!",
    noNativeCastReceiverAvailableIn: "Hindi native Cast receiver available sa ito WebView.",
    noShortsFromFollowedChannelsYet: "Hindi Maiikling Bidyo mula sa Sinundan Mga kanal Pa",
    noSyncedLyricsHaveBeenAdded: "Hindi nai-sync lyrics ay maaaring naging nadagdag sa ito bidyo pa.",
    noValidTimestampedLyricLinesFound: "Hindi balido timestamped lyric mga linya natagpuan sa ito track.",
    noXRayCardsMatchYour: "Hindi X-Ray mga kard tugma iyong salain.",
    notInterested: "Hindi interested",
    noteTheCreatorHasNotUploaded: "Tala: Ang tagalikha ay maaaring hindi na-pag-mag-upload isang dedicated instrumental tunog track para sa ito bidyo pa.",
    nowShowing: "Ngayon NAGPAPAKITA",
    onlyTheVideoOwnerCanEdit: "Lang ang bidyo maaari-ari maaari i-edit opisyal X-Ray mga kard.",
    onlyTheVideoOwnerCanModerate: "Lang ang bidyo maaari-ari maaari moderate X-Ray kard mga mungkahi.",
    openAnyVideoAndPressThe: "Buksan anumang bidyo at pindutin ang Clip pindutan sa ang manlalaro sa trim isang 5–60 segundo segment.",
    openSourceVideo: "Buksan Source Bidyo",
    original: "Original",
    originalAudio: "Original tunog",
    originalAudio_2: "Original Tunog",
    originalBy: "Original ng ",
    originalVideo: "Original Bidyo",
    originalVideoResolutionStream: "Original bidyo resolution stream",
    ownerDisabledCapturesForThisVideo: "Maaari-ari hindi pinagana captures para sa ito bidyo.",
    pauseVideo: "I-pause bidyo",
    pictureInPictureIsDisabledIn: "Larawan-sa-Larawan ay hindi pinagana sa Pagpapatugtog Mga Setting.",
    pictureInPictureUnavailable: "Larawan-sa-Larawan hindi available",
    playClipSegment: "I-maglaro Clip Segment",
    playShort: "I-maglaro Maikli",
    playVideo: "I-maglaro bidyo",
    playbackEnded: "Pagpapatugtog ended.",
    playbackFeedbackSubmitted: "Pagpapatugtog feedback submitted!",
    playbackPosition: "Pagpapatugtog position",
    playerSettings: "Manlalaro mga setting",
    playingVideo: "Nagpe-maglaro bidyo.",
    position: "Position",
    premiereLive: "Premiere Live",
    premiereWaitingRoom: "Premiere Naghihintay Silid",
    preparingMedia: "Preparing media...",
    quickShare: "Mabilis Ibahagi",
    readyToScanForRemotePlayback: "Handa sa scan para sa Remote Pagpapatugtog / panlabas ipakita.",
    recordedLoopOutputIsEmptyEnsure: "Nai-record loop output ay walang laman. Ensure ang bidyo ay nagpe-maglaro at supports CORS.",
    reference: "Reference",
    rejectedByVideoOwner: "Tinanggihan ng bidyo maaari-ari.",
    releaseToMinimize: "Paglabas sa Minimize",
    resetLyricsOffset: "I-reset lyrics offset",
    resizeSignLanguageWindow: "Resize mag-sign wika bintana",
    restart: "Restart",
    retakeFrame: "Retake Frame",
    revealClip: "Reveal Clip",
    revealVideo: "Reveal Bidyo",
    sceneXRay: "Scene X-Ray",
    scheduledPremiere: "Naka-iskedyul premiere:",
    screenLockedTapLockToUnlock: "Screen locked. Pindutin kandado sa unlock.",
    screenshotFrame: "Screenshot frame",
    screenshotQuickSharingIsActive: "Screenshot Mabilis Pagbabahagi ay aktibo",
    searchCharactersVoiceActorsMusicOr: "Maghanap characters, boses actors, musika, o trivia...",
    searchClipTitleSourceVideoOr: "Maghanap clip pamagat, source bidyo, o tagalikha...",
    searchClips: "Maghanap mga clip",
    searchShorts: "Maghanap Maiikling Bidyo",
    searchTitleCreatorOrTag: "Maghanap pamagat, tagalikha, o #i-tag...",
    segments: "Segments",
    selectAudioTrack: "Piliin Tunog Track",
    selectLyricsTrack: "Piliin lyrics track",
    selectSubtitles: "Piliin Mga subtitle",
    send: "Send",
    sendComment: "Ipadala komento",
    sendFeedback: "Send feedback",
    sendShortsFeedback: "Ipadala Maiikling Bidyo Feedback",
    sent: "Naipadala!",
    settingsMenu: "Mga Setting menu",
    shareClip: "Ibahagi clip",
    shortDescription: "Maikli Paglalarawan",
    shortNotFound: "Maikli Hindi Natagpuan",
    shortSubtitleOptionalEGCv: "Maikli subtitle (opsyonal, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Maikli X-Ray kard paglalarawan ay kinakailangan.",
    shortsOptions: "Maiikling Bidyo mga opsyon",
    shortsVideoOptions: "Maiikling Bidyo Bidyo Mga opsyon",
    showAllShorts: "Ipakita Lahat Maiikling Bidyo",
    showScreenUi: "Ipakita Screen UI",
    showShort: "Ipakita Maikli",
    showUi: "Ipakita UI",
    sign: "Mag-sign",
    signInToBlock: "Mag-sign sa sa i-block",
    signInToFollow: "Mag-sign sa sa sundan",
    signInToLikeClips: "Mag-sign sa sa i-gusto mga clip.",
    signInToReact: "Mag-sign sa sa react",
    signInToReport: "Mag-sign sa sa i-iulat",
    signInToSaveStoryChoices: "Mag-sign sa sa i-save kuwento choices.",
    signInToSendPremiereChat: "Mag-sign sa sa ipadala Premiere chat.",
    signInWithAnActiveAccount: "Mag-sign sa kasama ang isang aktibo akawnt sa pamahalaan X-Ray mga kard.",
    signInWithAnActiveAccount_2: "Mag-sign sa kasama ang isang aktibo akawnt sa submit isang X-Ray kard mungkahi.",
    signLanguageInterpreter: "Mag-sign Wika Interpreter",
    signLanguageWindowUseArrowKeys: "Mag-sign Wika bintana (gamitin arrow mga susi sa ilipat)",
    skip: "Skip",
    sleepModeActiveAutoPlayPaused: "Sleep Modalidad aktibo — awtomatiko-i-maglaro naka-pause.",
    sleepTimerFinishedPlaybackPaused: "Sleep timer natapos, pagpapatugtog naka-pause.",
    spoilerGuardActiveTapToReveal: "Spoiler Guard aktibo — pindutin bidyo sa reveal",
    spoilerGuardIsHidingThisShort: "Spoiler Guard ay hiding ito Maikli sa protektahan iyong viewing experience.",
    spoilerHeavyVideo: "Spoiler-Mabigat Bidyo",
    startS: "Simulan (s)",
    startAndEndTimesMustBe: "Simulan at tapusin mga oras dapat maging non-negative mga numero.",
    stopLoop: "Ihinto Loop",
    style: "Style:",
    subOff: "Sub Naka-off",
    submitToModerationQueue: "Submit sa Moderation Queue",
    submittingSuggestion: "Submitting Suggestion...",
    subtitleFeedback: "Subtitle Feedback",
    subtitleFeedbackSent: "Subtitle feedback naipadala!",
    subtitlesChanged: "Mga subtitle binago.",
    subtitlesOff: "Mga subtitle naka-off",
    suggestCard: "Suggest Kard",
    suggestXRayCardToCreator: "Suggest X-Ray Kard sa Tagalikha",
    switchToVideo: "Lumipat sa Bidyo",
    switchedBackToOriginalVocals: "Lumipat bumalik sa original vocals",
    switchedToOriginalAudioText: "Lumipat sa original tunog & text",
    syncAdjustment: "Sync Adjustment",
    syncedLyricsKaraoke: "Synced Lyrics & Karaoke",
    syncedLyricsKaraokeMode: "Nai-sync Lyrics & Karaoke Modalidad",
    tapPlayToStartPlayback: "Pindutin I-maglaro sa simulan pagpapatugtog",
    tapToReveal: "Pindutin sa reveal",
    tapToRevealClip: "Pindutin sa Reveal Clip",
    tapToRevealThisXRay: "Pindutin sa reveal ito X-Ray impormasyon",
    theVideoOwnerDisabledFrameLoop: "Ang bidyo maaari-ari hindi pinagana frame & loop capture para sa ito bidyo.",
    theaterMode: "Teatro Modalidad",
    thisSdhSubtitleTrackHasA: "Ito SDH subtitle track ay maaaring isang corrupted o hindi balido timestamp format.",
    thisVideoDoesNotHaveAny: "Ito bidyo gumagawa hindi ay maaaring anumang subtitle wika tracks pa.",
    thisVideoIsMarkedAsSpoiler: "Ito bidyo ay marked bilang spoiler-mabigat ng nito tagalikha.",
    thisVideoOnlyProvidesOriginalAudio: "Ito bidyo lang provides original tunog kasama ang hindi extra dubbing tunog tracks.",
    thisWebviewDoesNotExposeNative: "Ito WebView gumagawa hindi expose native Remote Pagpapatugtog API. Kopyahin ang kawing sa ibaba sa buksan naka-sa isang TV o panlabas manlalaro.",
    timeCapsuleCancelled: "Oras capsule cancelled.",
    timeCapsuleScheduled: "Oras capsule naka-iskedyul!",
    timeCapsuleUpdated: "Oras capsule na-i-update.",
    toChat: "Sa Chat",
    toggleSignLanguagePip: "toggle Mag-sign Wika PiP",
    toggleSubtitles: "toggle mga subtitle",
    translation: "Translation",
    trending: "Uso",
    tryAgain: "Subukan Muli",
    unavailable: "Hindi Available",
    unlockScreen: "Unlock screen",
    unlockViaLevelOrCoinShop: "Unlock sa pamamagitan ng Antas o Coin Tindahan",
    unlockWithPin: "Unlock kasama ang PIN",
    unmute: "Unmute",
    upNext: "Itaas Susunod",
    uploaded: "Na-pag-mag-upload",
    verifiedCreator: "Na-i-verify Tagalikha",
    verifyPinExtend: "I-verify PIN & Extend",
    videoEnded: "Bidyo ended",
    videoFailedToLoadCheckConnection: "Bidyo nabigo sa i-load. Tingnan ang koneksyon o i-reload.",
    videoFramePreview: "Bidyo frame preview",
    videoIsNotReadyToCapture: "Bidyo ay hindi handa sa capture.",
    videoLoopSaved: "Bidyo loop nai-i-save.",
    videoMiniplayer: "Bidyo miniplayer",
    videoPaused: "Bidyo naka-pause",
    videoPaused_2: "Bidyo naka-pause.",
    videoPlaying: "Bidyo nagpe-maglaro",
    videoQuality: "Bidyo kalidad",
    videoSceneXRay: "Bidyo Scene X-Ray",
    videoSourceDoesNotAllowCanvas: "Bidyo source gumagawa hindi payagan canvas nag-record (CORS).",
    videoSourceIsRestrictedByCors: "Bidyo source ay pinaghigpitan ng CORS so ang frame hindi maaari maging exported.",
    viewOriginal: "Tingnan Original",
    viewReset: "Tingnan I-reset",
    vocalsOffInstrumental: "Vocals: Naka-off (Instrumental)",
    voiceActor: "Boses Aktor",
    volume: "Volume",
    waitingRoomActive: "Naghihintay Silid Aktibo",
    watchFull: "Panoorin Puno",
    watchLater: "Panoorin mamaya",
    watchOnKurotube: "Panoorin naka-sa KuroTube",
    watchPartyRoom: "Panoorin Salu-salo Silid",
    watching: "panonood",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "Ay i-pause at tapusin ng kabanata",
    writeAComment: "Isulat isang komento...",
    writeALiveChatMessage: "Sumulat ng isang mabuhay chat mensahe...",
    xRayCardSuggestionNotFound: "X-Ray kard mungkahi hindi natagpuan.",
    xRayCardSuggestionSentTo: "X-Ray kard mungkahi naipadala sa tagalikha review queue.",
    xRayCardTitleIsRequired: "X-Ray kard pamagat ay kinakailangan.",
    xRayCardTitleMustBe: "X-Ray kard pamagat dapat maging 80 characters o fewer.",
    xRayVideoInfo: "X-Ray Bidyo Impormasyon",
  },
  downloads: {
    allOfflineVideosRemoved: "Lahat offline mga bidyo inalis",
    allOfflineVideosWereRemovedDownload: "Lahat offline mga bidyo ay inalis. I-pag-i-download iyong paborito mga bidyo sa panoorin nang wala ang mobile datos.",
    deleteAllDownloadedVideos: "Tanggalin lahat na-pag-i-download mga bidyo?",
    downloadPausedBecauseDownloadOverWi: "I-pag-i-download naka-pause dahil \"I-pag-i-download sa ibabaw Wi-Fi lang\" ay pinagana naka-sa isang cellular koneksyon.",
    downloaded: "Na-pag-i-download",
    downloads: "Mga i-download",
    fileSize: "Payl Laki",
    formatCodec: "Format & Codec",
    free: "Libre",
    internalAppStorage: "Internal Aplikasyon Imbakan",
    loadingMoreDownloadedVideos: "Naglo-load higit pa na-pag-i-download mga bidyo...",
    manage: "Pamahalaan",
    noDownloadedVideosYet: "Hindi Na-pag-i-download Mga Bidyo Pa",
    noOfflineVideosToPlay: "Hindi offline mga bidyo sa i-maglaro",
    offlineDemoDownloadsRestored: "Offline demo mga i-download restored",
    offlineFileDetails: "Offline Payl Mga Detalye",
    offlineVideoOptions: "Offline bidyo mga opsyon",
    playAll: "I-maglaro Lahat",
    playOfflineVideo: "I-maglaro Offline Bidyo",
    playingOffline: "Nagpe-maglaro offline",
    removeFromOfflineStorage: "Alisin mula sa Offline Imbakan",
    restoreOfflineDemoCollection: "Restore Offline Demo Collection",
    smartRecommendedDownloads: "Smart Inirerekomenda Mga i-download",
    storage: "Imbakan",
    targetQuality: "Target Kalidad",
    title: "Pamagat",
    videosBelowCanBePlayedAnytime: "Mga Bidyo sa ibaba maaari maging naglaro anytime nang wala ang internet koneksyon o mobile datos.",
    wiFiOnlyOn: "Wi-Fi Lang Naka-sa",
    yesDeleteAll: "Oo, Tanggalin Lahat",
  },
  community: {
    attachment: "[Attachment]",
    add: "+ Magdagdag",
    addWatchlist: "+ Magdagdag Watchlist",
    msg_1Hour: "+1 Oras",
    msg_30Coins: "+30 Coins",
    msg_1TapFill: "1-Pindutin Fill",
    msg_100Completed: "100% nakumpleto",
    msg_15Seconds: "15 mga segundo",
    msg_2DaysAgo: "2 mga araw nakalipas",
    msg_25VotingOptions: "2–5 pagboto mga opsyon",
    msg_30Seconds: "30 mga segundo",
    msg_5DaysAgo: "5 mga araw nakalipas",
    msg_5Seconds: "5 mga segundo",
    msg_60Seconds: "60 mga segundo",
    accept: "Accept",
    acceptRequest: "Accept request",
    accountIsRestricted: "Akawnt ay pinaghigpitan.",
    activeTitles: "Aktibo Mga pamagat",
    addAShortNoteOptional: "Magdagdag isang maikli tala (opsyonal)...",
    addChannels: "Magdagdag Mga kanal",
    addPoll: "Magdagdag poll",
    addToCategory: "Magdagdag sa kategorya",
    addToPlaylist: "Magdagdag sa Listahan ng Pagtugtog",
    addYourQuoteComment: "Magdagdag iyong quote komento...",
    addedToWatchLater: "Nadagdag sa Panoorin Mamaya",
    airing: "AIRING",
    airingNow: "Airing Ngayon",
    allHours: "Lahat Mga oras",
    allSubscriptions: "Lahat mga subscription",
    allowFollowersToParticipateBySending: "Payagan mga tagasunod sa participate ng nagpapadala mga paskil at mga tugon",
    allowFollowersToSubmitPostsIn: "Payagan mga tagasunod sa submit mga paskil sa iyong Mga paskil tab",
    analytics: "Analytics",
    animatedGifBannerUploaded: "Animated GIF banner na-pag-mag-upload!",
    animationAndSeriesCollectionsCuratedBy: "Animasyon at serye collections curated ng ang tagalikha.",
    animeSeries: "Anime / Serye",
    animeFanClubsCuratedTopicsChat: "Anime tagahanga clubs, curated mga paksa, chat mga silid & panoorin salu-salo mga kaganapan.",
    appearanceIdentityStudioLinks: "Appearance, identity & istudio mga kawing",
    approved50Exp: "Inaprubahan (+50 EXP)",
    archiveChat: "Archive chat",
    attachImage: "Attach larawan",
    attachKurotubeVideo: "Attach KuroTube bidyo",
    attachPhoto: "Attach larawan",
    attachVideo: "Attach bidyo",
    attachedVideo: "Attached bidyo",
    attachment_2: "Attachment",
    audioDubbing: "Tunog Dubbing",
    autoPublish: "Awtomatiko-i-publish",
    autoPublishSchedule: "Awtomatiko-I-publish Iskedyul",
    automaticallySyncedForEveryVideoAnd: "Awtomatikong nai-sync para sa bawat bidyo at Maikli ikaw panoorin.",
    avatarUpdated: "Avatar na-i-update!",
    backToCircleDirectory: "Bumalik sa Bilog Directory",
    backToMessagesList: "Bumalik sa mga mensahe listahan",
    backToProfileMenu: "Bumalik sa Propayl Menu",
    backToSeriesHub: "Bumalik sa Serye Hub",
    backToToday: "Bumalik sa Ngayon",
    banFromCircle: "Ban mula sa Bilog",
    bannedMembers: "Banned Mga miyembro",
    bannerSafeArea: "Banner Ligtas Lugar",
    beFriendlyRespectFellowMembersNo: "Maging friendly & respect fellow mga miyembro\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Maging friendly at respect fellow mga miyembro.",
    blockUser: "I-block tagagamit",
    bookmarkFavoriteTimestamp: "I-bookmark paborito timestamp",
    bookmarkMomentStartSec: "I-bookmark Moment Simulan (sec)",
    braveSoulGoForgeThoseTrending: "Brave soul! Pumunta forge mga iyan uso mga komento!",
    broadcasts: "broadcasts",
    byPopularity: "Ng popularity",
    calendar: "Kalendaryo",
    cannotSanctionTheCircleOwner: "Hindi maaari sanction ang Bilog maaari-ari.",
    cannotSendMessageDueToAn: "Hindi maaari ipadala mensahe due sa isang aktibo i-block.",
    cannotStartAConversationBecauseOne: "Hindi maaari simulan isang conversation dahil one salu-salo naka-i-block ang iba.",
    canvasIsUnavailableInNonBrowser: "Canvas ay hindi available sa non-browser kapaligiran.",
    capsuleTimezone: "Capsule timezone",
    categories: "Mga Kategorya",
    categoriesMenu: "Mga Kategorya menu",
    categoriesOfChannels: "Mga Kategorya ng mga kanal",
    categorizeThisChannelForEasierAccess: "Categorize ito kanal para sa easier pag-access",
    categoryDeleted: "Kategorya tinanggal.",
    categoryFilter: "Kategorya salain:",
    categoryNameCannotBeEmpty: "Kategorya pangalan hindi maaari maging walang laman.",
    categoryOptions: "Kategorya mga opsyon",
    categoryTitle: "Kategorya pamagat...",
    categoryUpdated: "Kategorya na-i-update!",
    ch: "ch",
    changeBanner: "Change Banner",
    changeWatchlistStatus: "Change watchlist status",
    channelBannerUpdated: "Kanal banner na-i-update!",
    channelBio: "Kanal Bio",
    channelBioMax3000Words: "Kanal bio max 3000 mga salita",
    channelCategoriesUpdated: "Kanal mga kategorya na-i-update!",
    channelClub: "Kanal Club",
    channelCommunityLinkCopiedToClipboard: "Kanal komunidad kawing copied sa clipboard!",
    channelDisplayName: "Kanal ipakita pangalan",
    channelIdentity: "Kanal Identity",
    channelLinkCopiedToClipboard: "Kanal kawing copied sa clipboard!",
    channelName: "Kanal Pangalan",
    channelNameCannotBeEmpty: "Kanal pangalan hindi maaari maging walang laman",
    channelNotFound: "Kanal Hindi Natagpuan",
    channelSavedToCategory: "Kanal nai-i-save sa kategorya!",
    channelUrl: "Kanal URL",
    channels: "mga kanal",
    channelsSelected: "mga kanal pinili",
    channelsYouFollowAreHiddenFrom: "Mga kanal ikaw sundan ay nakatago mula sa mga bisita",
    chatAttachment: "Chat attachment",
    chatRoomIsQuietSayHello: "Chat silid ay tahimik. Sabihin kumusta sa mga miyembro!",
    chatRoomModerationRules: "Chat Silid Moderation & Mga panuntunan",
    chatRooms: "Chat Mga silid",
    choosePhotoFromDevice: "Piliin larawan mula sa aparato",
    chooseVideoToSend: "Piliin Bidyo sa Ipadala",
    circleBanRemoved: "Bilog ban inalis.",
    circleCategory: "Bilog Kategorya",
    circleInviteCode: "Circle Invite Code",
    circleModerationSettingsSaved: "Bilog moderation mga setting nai-i-save!",
    circleName: "Bilog Pangalan",
    circleNameIsRequired: "Bilog pangalan ay kinakailangan.",
    circleNotFound: "Bilog hindi natagpuan.",
    circleOwnerCannotLeaveBeforeDeleting: "Bilog maaari-ari hindi maaari umalis bago nagbubura o transferring pagmamay-ari.",
    circleRules: "Bilog Mga panuntunan",
    circleRules1PerLine: "Bilog Mga panuntunan (1 per linya)",
    circlesCommunities: "Circles & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Claim kabanata translation o boses-dubbing mga quest, mag-upload iyong track, at earn guild bounties sa tagalikha approval.",
    claimedBy: "Claimed ng",
    classicBroadcastAlmanac: "Classic Broadcast Almanac",
    clipsMoments: "Mga clip & Moments",
    closeComposer: "Isara composer",
    closeForm: "Isara form",
    closeImage: "Isara larawan",
    closeOptions: "Isara mga opsyon",
    closePreview: "Isara Preview",
    collapseReplies: "Collapse mga tugon",
    collectionOfVideosYouHaveLiked: "Collection ng mga bidyo ikaw ay maaaring nagustuhan.",
    commentCannotBeEmpty: "Komento hindi maaari maging walang laman.",
    commentOptions: "Komento mga opsyon",
    commentsDanmaku: "Mga Komento / Danmaku",
    commentsAreTurnedOffByThe: "Mga Komento ay naka-on naka-off ng ang tagalikha para sa ito bidyo.",
    communityRequested: "Komunidad requested",
    communityScoreDistribution: "Komunidad Puntos Distribution",
    communitySettings: "Komunidad mga setting",
    completed: "Nakumpleto",
    connectedLinks: "Connected Mga kawing",
    contextNoteOrTranslationStyle: "Context tala o translation istilo...",
    contributionNotFound: "Contribution hindi natagpuan.",
    contributionsAreDisabledByTheVideo: "Contributions ay hindi pinagana ng ang bidyo maaari-ari.",
    conversationArchived: "Conversation naka-archive.",
    conversationNotFound: "Conversation hindi natagpuan.",
    conversations: "Conversations",
    copyInviteCode: "Kopyahin anyayahan code",
    create: "Gumawa",
    createCategory: "Gumawa kategorya",
    createCircle: "Gumawa Bilog",
    createGroup: "Gumawa Grupo",
    createGroupChat: "Gumawa grupo chat",
    createGroupChatMax50: "Gumawa Grupo Chat (Max 50)",
    createNewChatRoom: "Gumawa Bago Chat Silid",
    createNewCommunityCircle: "Gumawa Bago Komunidad Bilog",
    createNewPlaylist: "Gumawa bago listahan ng pagtugtog",
    createPoll: "Gumawa poll",
    createPoll_2: "Gumawa Poll",
    createPost: "Gumawa paskil",
    createTrackQuest: "Gumawa Track Quest",
    createYourFirstCircleForAnime: "Gumawa iyong una Bilog para sa anime, discussion mga paksa, o kanal tagahanga clubs!",
    creatorViewerOnKurotube: "Tagalikha & manonood naka-sa KuroTube.",
    creatorLiveStreamsWillAppearHere: "Tagalikha mabuhay mga stream ay lumitaw dito awtomatikong.",
    creatorQuickTemplates: "Tagalikha Mabilis Templates",
    curatedMultiSeasonEpisodesAutoTracked: "Curated multi-panahon mga kabanata, awtomatiko-tracked pag-unlad, at watchlist management.",
    curatedVideoAndAnimationCreatorOn: "Curated bidyo at animasyon tagalikha naka-sa KuroTube.",
    daytime: "Daytime",
    decline: "Decline",
    declineRequest: "Decline request",
    deleteCategory: "Tanggalin kategorya",
    deleteComment: "Tanggalin komento",
    deleteMessage: "Tanggalin mensahe",
    deletePost: "Tanggalin Paskil",
    demoteToMember: "Demote sa miyembro",
    describeTheFocusOfThisCircle: "Describe ang focus ng ito bilog...",
    directMessages: "Direktang Mensahes",
    discoverSeries: "Tuklasin Serye",
    discussion: "Discussion",
    discussionPosted: "Discussion posted!",
    dislikeComment: "Dislike komento",
    dismissCard: "Dismiss kard",
    doesNotMeetSyncOrAudio: "Gumagawa hindi meet i-sync o tunog kalidad standards pa.",
    downloadPausedBecauseDownloadOverWi: "I-pag-i-download naka-pause dahil \"I-pag-i-download sa ibabaw Wi-Fi lang\" ay pinagana sa cellular network.",
    downloadPausedBecauseDownloadOverWi_2: "I-pag-i-download naka-pause dahil \"I-pag-i-download sa ibabaw Wi-Fi lang\" modalidad ay aktibo naka-sa cellular network.",
    downloadPngMemoryCard: "I-pag-i-download PNG memorya kard",
    downloadVideoSaveOffline: "I-download ang Bidyo (I-save Offline)",
    dropped: "Dropped",
    dubbingAudioFormatMustBeMp3: "Dubbing tunog format dapat maging .mp3, .wav, .ogg, .webm, .m4isang, o .mp4.",
    dynamicPost: "Dynamic Paskil",
    earlier: "Earlier",
    editCategory: "I-edit kategorya",
    editCategory_2: "I-edit Kategorya",
    editChannel: "I-edit Kanal",
    editMessage: "I-edit mensahe",
    editPost: "I-edit paskil",
    editPost_2: "I-edit Paskil",
    editTimeCapsule: "I-edit Oras Capsule",
    edited: "edited",
    editingMessage: "Nag-e-i-edit mensahe...",
    emojiReaction: "Emoji reaksyon",
    enterACircleInviteCode: "Ilagay isang Bilog anyayahan code.",
    episodeTitleAndReferenceVideoAre: "Kabanata pamagat at reference bidyo ay kinakailangan.",
    episodes: "mga kabanata",
    episodesWatched: "mga kabanata pinanood",
    eventNotFound: "Kaganapan hindi natagpuan.",
    eventTitle: "Kaganapan Pamagat",
    exampleMangaSpoilers: "halimbawa: manga-spoilers",
    exampleMechaAnimeFanClub: "Halimbawa: Mecha Anime Tagahanga Club",
    exampleSpecialEpisodeWatchParty: "Halimbawa: Espesyal Kabanata Panoorin Salu-salo",
    exploreCircles: "Tuklasin Circles",
    exploreVideos: "Tuklasin Mga Bidyo",
    failedToCreateCircle: "Nabigo sa gumawa Bilog.",
    failedToCreateEvent: "Nabigo sa gumawa kaganapan.",
    failedToCreateGroup: "Nabigo sa gumawa grupo.",
    failedToCreateQuestRequest: "Nabigo sa gumawa quest request.",
    failedToCreateRoom: "Nabigo sa gumawa silid.",
    failedToExportMemoryCard: "Nabigo sa export memorya kard.",
    failedToGenerateMemoryPng: "Nabigo sa generate memorya PNG.",
    failedToImportPlaylistsJson: "Nabigo sa import mga listahan ng pagtugtog JSON.",
    failedToInitialize2dCanvasContext: "Nabigo sa initialize 2D Canvas context.",
    failedToPostSeriesDiscussion: "Nabigo sa paskil serye discussion.",
    failedToProcessAvatar: "Nabigo sa proseso avatar: ",
    failedToProcessBanner: "Nabigo sa proseso banner: ",
    failedToProcessQuestClaim: "Nabigo sa proseso quest claim.",
    failedToQuoteRepost: "Nabigo sa quote repost.",
    failedToRenderMemoryCardPreview: "Nabigo sa render memorya kard preview.",
    failedToRepost: "Nabigo sa repost.",
    failedToSavePost: "Nabigo sa i-save paskil.",
    failedToSaveProfile: "Nabigo sa i-save propayl",
    failedToSaveSettings: "Nabigo sa i-save mga setting.",
    failedToSendChatRoomMessage: "Nabigo sa ipadala chat silid mensahe.",
    failedToSendComment: "Nabigo sa ipadala komento.",
    failedToSendMessage: "Nabigo sa ipadala mensahe.",
    failedToSendToThisUser: "Nabigo sa ipadala sa ito tagagamit.",
    failedToShareVideoToChat: "Nabigo sa ibahagi bidyo sa chat.",
    failedToUnfollow: "Nabigo sa i-unfollow",
    failedToUpdateFollowStatus: "Nabigo sa i-update sundan katayuan",
    failedToUpdateMembership: "Nabigo sa i-update membership.",
    failedToUpdateWatchlist: "Nabigo sa i-update watchlist.",
    fanForum: "Fan Forum",
    fanForumOpenFollowersCanAlso: "Tagahanga Forum Buksan — mga tagasunod maaari din gumawa mga paskil.",
    featuredAnimatedSeriesOnKurotube: "Itinampok animated serye naka-sa KuroTube.",
    featuredPostPinnedToTop: "Itinampok paskil pinned sa nangunguna",
    flashbackOfWatchedVideosMomentClips: "Flashback ng pinanood mga bidyo, moment mga clip & mga badge mula sa nakaraan mga taon",
    followAtLeast1SeriesFirst: "Sundan hindi bababa sa 1 serye una sa export mga iskedyul sa iyong kalendaryo (.ics).",
    followCreatorsFirstToAddThem: "Sundan mga tagalikha una sa magdagdag sila sa isang kategorya.",
    followThisChannel: "sundan ito kanal",
    followYourFavoriteCreatorsBelowSo: "Sundan iyong paborito mga tagalikha sa ibaba so sila lumitaw tama sa iyong mga subscription listahan at mga kategorya.",
    followedChannelsHaveNoVideoUploads: "Sinundan mga kanal ay maaaring hindi bidyo mga mag-upload pa.",
    followerDiscussionForum: "Tagasunod Discussion Forum",
    followerPostsEnabled: "Tagasunod mga paskil pinagana",
    followersFollowingListIsPrivatePer: "Mga Tagasunod & sinusundan listahan ay pribado per privacy mga setting.",
    followingSeries: "Sinusundan serye!",
    fullSchedule: "Puno Iskedyul",
    gallery: "Gallery",
    generalTopic: "Pangkalahatan Paksa",
    generateNewCode: "Generate bago code",
    group: "Grupo",
    groupChat: "Grupo Chat",
    groupChatNameIsRequired: "Grupo chat pangalan ay kinakailangan.",
    groupChatName: "Grupo chat pangalan...",
    groupChatsSupportUpTo50: "Grupo chats suporta hanggang sa 50 mga miyembro.",
    haveAnInviteCodeEnterCode: "Ay maaaring isang anyayahan code? Ilagay code...",
    hideFollowingList: "Itago Sinusundan Listahan",
    hideSceneStrip: "Itago Scene Strip",
    hideSpoilers: "Itago Spoilers",
    highQualityAnimationMusicVideoAnd: "Mataas-kalidad animasyon, musika bidyo, at independent dokumentaryo kanal.",
    history: "Kasaysayan",
    historyOptions: "Kasaysayan mga opsyon",
    image: "Larawan",
    imagePreview: "Larawan preview",
    importJson: "Import JSON",
    inProgress: "Sa Pag-unlad",
    incognitoModeIsActiveCurrentWatches: "Incognito Modalidad ay aktibo: kasalukuyan mga relo at Pribado Vault mga item ay hindi kailanman nadagdag sa Memories.",
    incomingMessageRequests: "Incoming Mensahe Requests",
    independentCreativeChannelOnKurotubeShowcasing: "Independiyenteng malikhaing kanal sa KuroTube na nagpapakita ng orihinal na animasyon, J-pop na mga bidyo ng musika, mga dokumentaryo mula sa likod ng eksena, at eksklusibong visual na likha.",
    interactionVisibility: "Interaction & Visibility",
    invalidChatRoomName: "Hindi Balido chat silid pangalan.",
    invalidReleaseTime: "Hindi Balido paglabas oras.",
    invalidSeasonForThisSeries: "Hindi Balido panahon para sa ito serye.",
    inviteCodeIsInvalidOrExpired: "Anyayahan code ay hindi balido o expired.",
    inviteCodeUpdated: "Anyayahan code na-i-update.",
    isNotSomeoneYouFollowAccept: "ay hindi isang tao ikaw sundan. Accept mensahe request?",
    isTyping: "ay typing...",
    join: "Join",
    joinRequestSentToModerators: "Sumali request naipadala sa mga moderator!",
    joinRequests: "Join Requests",
    joinRoom: "Sumali Silid",
    joinThisCircleFirstToSend: "Sumali ito Bilog una sa ipadala mga mensahe.",
    joinedOnOct142025: "Sumali naka-sa Oct 14, 2025",
    k: "K",
    kickMember: "Kick miyembro",
    kidsProfileName: "Mga bata propayl pangalan...",
    kurotubeStickers: "KuroTube Stickers",
    kurotubeUser: "KuroTube Tagagamit",
    languageAndSubtitleSupportIsAvailable: "Wika at subtitle suporta ay available sa Indonesian, English (KAMI), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, at Russian.",
    languageAndTrackLabelAreRequired: "Wika at track label ay kinakailangan.",
    languageCodeIsRequired: "Wika code ay kinakailangan.",
    latest: "Pinakabago",
    latestAnimation: "Pinakabago Animasyon",
    levelTier: "Antas Tier",
    library: "Library",
    liked: "Nagustuhan",
    likedClip: "Nagustuhan Clip",
    likedVideos: "Nagustuhan mga bidyo",
    likedVideos_2: "Mga Nagustuhang Bidyo",
    linkCopied: "Kawing copied!",
    linkVideo: "Kawing bidyo",
    links: "Mga kawing",
    loadingChannel: "Naglo-load Kanal...",
    loadingCircle: "Naglo-load Bilog...",
    loadingCircles: "Naglo-load Circles...",
    loadingComments: "Naglo-load mga komento...",
    loadingMemoriesArchive: "Naglo-load memories archive...",
    loadingQuestBoard: "Naglo-load quest board...",
    loadingSchedule: "Naglo-load iskedyul...",
    loadingSeries: "Naglo-load serye...",
    m: "M",
    managePlaylistsInStudio: "Pamahalaan Mga Listahan ng Pagtugtog sa Istudio",
    markAsSpoiler: "Mark as Spoiler",
    markCommentAsSpoiler: "Mark komento bilang spoiler",
    markWatched: "Mark Watched",
    maximum9ImagesPerPost: "Pinakamataas 9 mga larawan per paskil.",
    maximumGifFileSizeIs15: "Pinakamataas GIF payl laki ay 15 MB",
    member: "Miyembro",
    memberBannedFromCircle: "Miyembro banned mula sa Bilog.",
    memberKicked: "Miyembro kicked.",
    members: "Mga miyembro",
    membersList: "Mga miyembro Listahan",
    memoriesCategoryFilter: "Memories kategorya salain",
    memoriesTimezone: "Memories timezone",
    memoryCardIsReadyToShare: "Memorya kard ay handa sa ibahagi!",
    memoryCardSharingCancelled: "Memorya kard pagbabahagi cancelled.",
    message: "Mensahe",
    messageFilteredSmartFilterBlockedWords: "Mensahe filtered (Smart Salain / Naka-i-block Mga salita) — Pindutin sa ipakita",
    messageRequestAccepted: "Mensahe request tinanggap!",
    messageRequestDeclined: "Mensahe request declined.",
    messageUpdated: "Mensahe na-i-update.",
    more: "higit pa",
    moreInfo: "Higit Pa Impormasyon",
    moreOptions: "Higit Pa mga opsyon",
    mostRelevant: "Pinaka-nauugnay",
    mostVideos: "Pinaka mga bidyo",
    mostViewed: "Pinakamaraming Nanood",
    music: "Musika",
    muteChatNotifications: "I-mute chat mga abiso",
    muteRemoved: "I-mute inalis.",
    muteUser: "I-mute Tagagamit",
    myCircles: "Aking Circles",
    myClip: "Aking Clip",
    mySubmissions: "Aking Submissions",
    new1On1Chat: "Bago 1-sa-1 chat",
    newCategory: "Bago kategorya",
    newCategory_2: "Bago Kategorya",
    newCategoryCreated: "Bago kategorya nilikha!",
    newPlaylist: "Bago Listahan ng Pagtugtog",
    newPost: "Bago Paskil",
    newRoom: "Bago Silid",
    newestReleases: "Pinakabago releases",
    next: "Susunod",
    nextDate: "Susunod petsa",
    nextDay: "Susunod araw",
    nextMonth: "Susunod buwan",
    next_2: "Susunod:",
    night: "Gabi",
    noCategoriesYetTapNewCategory: "Hindi mga kategorya pa. Pindutin \"+ Bago kategorya\" sa gumawa one.",
    noChannelCategoriesYet: "Hindi kanal mga kategorya pa.",
    noChannelsInThisCategoryYet: "Hindi mga kanal sa ito kategorya pa.",
    noCirclesFoundYet: "Hindi Circles natagpuan pa",
    noCommentsYetBeTheFirst: "Hindi mga komento pa. Maging ang una sa komento!",
    noCommentsYetBeTheFirst_2: "Hindi mga komento pa. Maging ang una!",
    noConversationsInThisTabYet: "Hindi conversations sa ito tab pa.",
    noDiscussionsYet: "Hindi discussions pa.",
    noEpisodesAddedToThisSeason: "Hindi mga kabanata nadagdag sa ito panahon pa.",
    noFollowedChannelsYet: "Hindi Sinundan Mga kanal Pa",
    noHistoryMatchesYourFilters: "Hindi kasaysayan mga tugma iyong mga filter.",
    noLiveStreamsRightNow: "Hindi Mabuhay Mga stream Tama Ngayon",
    noMatchingCategories: "Hindi tumutugma mga kategorya.",
    noMatchingSeriesFound: "Hindi tumutugma serye natagpuan.",
    noMessagesYet: "Hindi mga mensahe pa",
    noMessagesYetStartAConversation: "Hindi mga mensahe pa. Simulan isang conversation o ibahagi iyong paborito bidyo!",
    noPostsInThisCategoryYet: "Hindi mga paskil sa ito kategorya pa.",
    noPostsInThisCircleYet: "Hindi mga paskil sa ito Bilog pa.",
    noRequestsMatchingThisFilter: "Hindi requests tumutugma ito salain.",
    noScheduledEpisodesMatchThisFilter: "Hindi naka-iskedyul mga kabanata tugma ito salain.",
    noSpamHarmfulLinksOrUnmarked: "Hindi spam, harmful mga kawing, o unmarked spoilers.",
    noVideos: "Hindi Mga Bidyo",
    noVideosInThisCollectionYet: "Hindi mga bidyo sa ito collection pa.",
    noVideosToPlay: "Hindi mga bidyo sa i-maglaro",
    noWatchActivityYet: "Hindi panoorin aktibidad pa.",
    noWatchPartyEventsScheduledYet: "Hindi Panoorin Salu-salo mga kaganapan naka-iskedyul pa.",
    noWatchlistItemsInThisStatus: "Hindi watchlist mga item sa ito katayuan.",
    none: "Wala",
    notAuthorizedToDeleteThisMessage: "Hindi authorized sa tanggalin ito mensahe.",
    notAuthorizedToEditThisPost: "Hindi authorized sa i-edit ito paskil.",
    notificationPreferenceUpdated: "Abiso preference na-i-update.",
    off0s: "Naka-off (0s)",
    offAir: "Off-Air",
    oldestReleases: "Pinakaluma releases",
    onKurotube: "naka-sa KuroTube",
    onAir: "ON-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Lang mga tagalikha o mga admin maaari pamahalaan serye.",
    onlyTheCircleOwnerCanChange: "Lang ang Bilog maaari-ari maaari baguhin moderator roles.",
    onlyTheCircleOwnerOrModerators: "Lang ang Bilog maaari-ari o mga moderator maaari perform ito aksyon.",
    onlyTheClaimerOrAnAdmin: "Lang ang claimer o isang admin maaari paglabas ito claim.",
    onlyTheVideoOwnerCanChange: "Lang ang bidyo maaari-ari maaari baguhin contribution mga pahintulot.",
    onlyTheVideoOwnerOrAn: "Lang ang bidyo maaari-ari o isang admin maaari approve/reject ito contribution.",
    openHistory: "Buksan Kasaysayan",
    openVideoDetails: "Buksan Bidyo Mga Detalye",
    originalPostNotFound: "Original paskil hindi natagpuan.",
    pauseHistory: "I-pause Kasaysayan",
    pendingApproval: "Nakabinbin Approval",
    personalized: "Personalized",
    photo: "Larawan",
    photoGallery: "Larawan Gallery",
    pin: "Pin",
    pinChat: "Pin chat",
    pinPost: "Pin paskil",
    planToWatch: "Plano sa Panoorin",
    playAll: "I-maglaro lahat",
    playInShorts: "I-maglaro sa Maiikling Bidyo",
    playNow: "I-maglaro ngayon",
    playlistMenu: "Listahan ng Pagtugtog menu",
    playlistName: "Listahan ng Pagtugtog pangalan...",
    playlistOptions: "Listahan ng Pagtugtog mga opsyon",
    playlistTitle: "Listahan ng Pagtugtog Pamagat",
    playlistsExportedToJson: "Mga Listahan ng Pagtugtog exported sa JSON!",
    pleaseSignInFirstToSave: "Paki mag-sign sa una sa i-save sa watchlist.",
    pleaseSignInFirstToSubmit: "Paki mag-sign sa una sa submit isang contribution.",
    pleaseSignInFirst: "Paki mag-sign sa una.",
    pleaseSignInToFollowThis: "Paki mag-sign sa sa sundan ito serye.",
    pleaseSignInToMarkEpisodes: "Paki mag-sign sa sa mark mga kabanata.",
    pleaseSignInToSubmitA: "Paki mag-sign sa sa submit isang rating.",
    pollNotFound: "Poll hindi natagpuan.",
    postContainsSpoilers: "Paskil Contains Spoilers",
    postContentCannotBeEmpty: "Paskil nilalaman hindi maaari maging walang laman.",
    postDeleted: "Paskil tinanggal.",
    postLinkCopiedToClipboard: "Paskil kawing copied sa clipboard",
    postLinkCopied: "Paskil kawing copied!",
    postNewQuest: "Paskil Bago Quest",
    postNotFound: "Paskil hindi natagpuan.",
    postOptions: "Paskil mga opsyon",
    postPinnedToTopOfFeed: "Paskil pinned sa nangunguna ng feed",
    postPinned: "Paskil pinned.",
    postScheduledForAutomaticPublishing: "Paskil naka-iskedyul para sa awtomatiko nag-publish.",
    postUpdated: "Paskil na-i-update.",
    posting: "Posting...",
    posts: "Mga paskil",
    prev: "Prev",
    previousDate: "Nakaraan petsa",
    previousDay: "Nakaraan araw",
    previousMonth: "Nakaraan buwan",
    privateApprovalCode: "Pribado (Approval / Code)",
    privateFollowingList: "Pribado Sinusundan Listahan",
    privateVideos: "Pribado mga bidyo",
    profileAndChannelUpdated: "Propayl at kanal na-i-update!",
    publicInstantJoin: "Pampubliko (Instant Sumali)",
    publicOpenForum: "Pampubliko • Buksan Forum",
    publicVideos: "Pampubliko mga bidyo",
    publish: "Publish",
    publishEvent: "I-publish Kaganapan",
    publishFailed: "I-publish Nabigo",
    publishRequest: "Publish Request",
    questBoard: "Quest Board",
    questClaimReleased: "Quest claim released.",
    questClaimedSubmitYourTrack: "Quest claimed! Submit iyong track.",
    questRequestPublished: "Quest request nai-i-publish!",
    quoteRepostPublished: "Quote repost nai-i-publish!",
    ratingScoreMustBeBetween1: "Rating puntos dapat maging sa pagitan ng 1 at 10.",
    ratings: "ratings",
    recentConversations: "Kamakailan Conversations",
    recentlyAdded: "Kamakailan nadagdag",
    recentlyFollowed: "Kamakailan sinundan",
    recentlySubscribed: "Kamakailan naka-mag-subscribe",
    referenceVideoNotFoundInDatabase: "Reference bidyo hindi natagpuan sa database.",
    refreshMemories: "Refresh memories",
    rejectionNote: "Rejection tala:",
    relatedZone: "Related Zone",
    releaseCalendar: "Paglabas Kalendaryo",
    releaseScheduleNotFound: "Paglabas iskedyul hindi natagpuan.",
    release: "Paglabas:",
    released: "Released",
    remind: "Remind",
    remindMe: "Remind Me",
    reminded: "Reminded",
    reminderEnabledYouWillBeNotified: "Paalala pinagana! Ikaw ay maging notified kapag ito releases.",
    reminderRemoved: "Paalala inalis.",
    reminderTurnedOff: "Paalala naka-on naka-off.",
    removeAttachedVideo: "Alisin attached bidyo",
    removeFromHistory: "Alisin mula sa kasaysayan",
    removeFromHistory_2: "Alisin mula sa Kasaysayan",
    removeLink: "Alisin kawing",
    removeNewImage: "Alisin bago larawan",
    removeOption: "Alisin opsyon",
    removedFromWatchHistory: "Inalis mula sa panoorin kasaysayan",
    removedFromWatchLater: "Inalis mula sa Panoorin Mamaya",
    reply: "Tugon",
    replyAdded: "Tugon nadagdag",
    replyToMessage: "Tugon sa mensahe",
    replyingTo: "Tumutugon sa",
    reportCircle: "I-iulat Bilog",
    reportMessage: "I-iulat mensahe",
    reportPost: "I-iulat Paskil",
    repost: "Repost",
    repostPreview: "Repost preview",
    repostedToFeed: "Reposted sa feed!",
    requestDeclined: "Request declined.",
    requestNotFound: "Request hindi natagpuan.",
    requestToJoin: "Request sa Sumali",
    resetDraft: "I-reset draft",
    resetDraft_2: "I-reset Draft",
    resumeHistory: "Ipagpatuloy Kasaysayan",
    rsvpCancelled: "RSVP cancelled.",
    rules1PerLine: "Mga panuntunan (1 per linya)",
    saveChanges: "I-save Mga pagbabago",
    saveChannelToCategory: "I-save kanal sa kategorya",
    saveChannelTo: "I-save kanal sa...",
    saveToWatchLater: "I-save sa Panoorin Mamaya",
    savedOffline: "Nai-i-save offline",
    savedPlaylistsArePrivate: "Nai-i-save Mga Listahan ng Pagtugtog Ay Pribado",
    savedTitles: "Nai-i-save Mga pamagat",
    savedToWatchLater: "Nai-i-save sa Panoorin Mamaya",
    scheduleAsTimeCapsuleConfidentialUntil: "Iskedyul bilang Oras Capsule (Confidential hanggang unlock)",
    schedulePost: "Iskedyul paskil",
    scheduleRelease: "Iskedyul Paglabas",
    scheduleWatchParty: "Iskedyul Panoorin Salu-salo",
    searchCategories: "Maghanap mga kategorya",
    searchCategories_2: "Maghanap mga kategorya...",
    searchCategory: "Maghanap kategorya",
    searchCircleNameOrTopic: "Maghanap bilog pangalan o #paksa...",
    searchConversations: "Maghanap conversations",
    searchConversations_2: "Maghanap conversations...",
    searchInChat: "Maghanap sa chat",
    searchKurotubeVideosToAttach: "Maghanap sa KuroTube mga bidyo sa attach...",
    searchMessagesOrVideoTitles: "Maghanap mga mensahe o bidyo mga pamagat...",
    searchNameOrUsername: "Maghanap pangalan o @username...",
    searchPosts: "Maghanap mga paskil",
    searchPostsOrTopics: "Maghanap mga paskil o mga paksa...",
    searchSeriesOrTag: "Maghanap serye o #i-tag...",
    searchUsersToDm: "Maghanap mga tagagamit sa DM...",
    searchVideoOrLanguage: "Maghanap bidyo o wika...",
    searchVideoTitle: "Maghanap bidyo pamagat...",
    searchVideoTitlesOrCreatorsIn: "Maghanap bidyo mga pamagat o mga tagalikha sa kasaysayan...",
    seasonNotFound: "Panahon hindi natagpuan.",
    seasonTitleIsRequired: "Panahon pamagat ay kinakailangan.",
    seasonsArchiveWatchlist: "Mga panahon Archive & Watchlist",
    selectAVideoForWatchParty: "Piliin isang bidyo para sa Panoorin Salu-salo.",
    selectAtLeast1OtherMember: "Piliin hindi bababa sa 1 iba miyembro sa gumawa isang grupo chat.",
    selectOrStartAChat: "Piliin o Simulan isang Chat",
    selectVideo: "Piliin Bidyo",
    sendMessage: "Ipadala mensahe",
    sendRealTime1On1: "Ipadala tunay-oras 1-sa-1 mga mensahe o gumawa mga grupo ng hanggang sa 50 mga miyembro kasama ang KuroTube bidyo pagbabahagi.",
    sendRoomMessage: "Ipadala silid mensahe",
    seriesCatalog: "Serye Catalog",
    seriesNotFound: "Serye hindi natagpuan.",
    seriesSpotlight: "Serye SPOTLIGHT",
    seriesTitleIsRequired: "Serye pamagat ay kinakailangan.",
    seriesLevelDiscussionIsSeparateFrom: "Serye-antas discussion ay separate mula sa individual kabanata mga komento at danmaku.",
    shareAClipAnimeTheoryOr: "Ibahagi isang clip, anime theory, o iyong susunod i-update...",
    shareAPreviewTheoryOrNext: "Ibahagi isang preview, theory, o susunod i-update...",
    shareAnnouncementsProductionClipsOrQuestions: "Ibahagi announcements, production mga clip, o mga tanong...",
    shareLink: "Ibahagi Kawing",
    shareMemoryCard: "Ibahagi memorya kard",
    sharePost: "Ibahagi paskil",
    shareTheoriesOrSeriesLevelReview: "Ibahagi theories o serye-antas review...",
    shareToDynamicPostsFeed: "Ibahagi sa Dynamic Mga paskil Feed",
    shareVideoLink: "Ibahagi Bidyo Kawing",
    shareVideoToChatPost: "Ibahagi Bidyo sa Chat / Paskil",
    showAllCategories: "Ipakita Lahat Mga Kategorya",
    showOrHideSceneStrip: "Ipakita o itago scene strip",
    shows: "Shows",
    signInToClaimRequests: "Mag-sign sa sa claim requests.",
    signInToCreateAPlaylist: "Mag-sign sa sa gumawa isang listahan ng pagtugtog.",
    signInToCreateASubtitle: "Mag-sign sa sa gumawa isang subtitle/dubbing request.",
    signInToDiscussThisSeries: "Mag-sign sa sa discuss ito serye.",
    signInToEnableReleaseReminders: "Mag-sign sa sa paganahin paglabas mga paalala.",
    signInToExportFollowedSeries: "Mag-sign sa sa export sinundan serye kalendaryo.",
    signInToFollowThisSeries: "Mag-sign sa sa sundan ito serye.",
    signInToLikePosts: "Mag-sign sa sa i-gusto mga paskil.",
    signInToManageYourWatchlist: "Mag-sign sa sa pamahalaan iyong Watchlist",
    signInToMarkEpisodeProgress: "Mag-sign sa sa mark kabanata pag-unlad.",
    signInToRateThisSeries: "Mag-sign sa sa rate ito serye.",
    signInToReviewContributions: "Mag-sign sa sa review contributions.",
    signInToSave: "Mag-sign sa sa i-save",
    signInToSaveToWatch: "Mag-sign sa sa i-save sa Panoorin Mamaya",
    signInToSaveToYour: "Mag-sign sa sa i-save sa iyong watchlist.",
    signInToSendVideosTo: "Mag-sign sa sa ipadala mga bidyo sa direct o grupo chats.",
    signInToSharePosts: "Mag-sign sa sa ibahagi mga paskil.",
    signInToUpvoteRequests: "Mag-sign sa sa upvote requests.",
    signInToUpvote: "Mag-sign sa sa upvote.",
    signInToViewFollowedChannels: "Mag-sign sa sa Tingnan Sinundan Mga kanal",
    signInToVoteInPolls: "Mag-sign sa sa boto sa mga poll.",
    signInToYourKurotubeAccount: "Mag-sign sa sa iyong KuroTube akawnt sa ipadala direktang mensahes at sumali tunay-oras grupo chats.",
    simulcastReleaseCalendar: "Simulcast Paglabas Kalendaryo",
    slowModeSeconds: "Mabagal Modalidad (mga segundo)",
    sortBy: "Ayusin ng",
    start1On1Chat: "Simulan 1-sa-1 Chat",
    startWatchingAnyVideoOrShort: "Simulan panonood anumang bidyo o Maikli — iyong aktibidad ay lumitaw tama dito.",
    startsAt: "Starts at",
    subProfileWithKidFriendlyContent: "Sub-propayl kasama ang kid-friendly nilalaman salain",
    submitTrack: "Submit Track",
    subscriptionOptions: "Subscription mga opsyon",
    subscriptionsExportedToOpml: "Mga Subscription exported sa OPML",
    subscriptionsFeed: "Mga Subscription Feed",
    subtitleDubbingQuestBoard: "Subtitle & Dubbing Quest Board",
    subtitleFileHasNoValidDialogue: "Subtitle payl ay maaaring hindi balido dialogue cues.",
    subtitleFormatMustBeVttSrt: "Subtitle format dapat maging .vtt, .srt, o .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Pindutin anumang highlighted petsa sa inspect releases",
    tapCardForProfileFullCatalog: "Pindutin kard para sa propayl & puno catalog",
    targetEpisode: "Target Kabanata",
    targetUserNotFound: "Target tagagamit hindi natagpuan.",
    targetVideo: "Target Bidyo",
    targetVideoNotFound: "Target bidyo hindi natagpuan.",
    tellViewersAboutYourChannelAnd: "Sabihin mga manonood tungkol iyong kanal at mag-upload iskedyul...",
    the15MinutePostEditWindow: "Ang 15-minuto paskil i-edit bintana ay maaaring expired.",
    theAccountOwnerHasHiddenSaved: "Ang akawnt maaari-ari ay maaaring nakatago nai-i-save mga listahan ng pagtugtog per kanilang privacy mga kagustuhan.",
    theChannelOwnerHasTemporarilyDisabled: "Ang kanal maaari-ari ay maaaring temporarily hindi pinagana mga paskil mula sa mga tagasunod.",
    theCreatorDisabledCommunityContributionsFor: "Ang tagalikha hindi pinagana komunidad contributions para sa ito bidyo.",
    thisRequestHasAlreadyBeenFulfilled: "Ito request ay maaaring na naging fulfilled.",
    thisUserDoesNotAcceptIncoming: "Ito tagagamit gumagawa hindi accept incoming mga mensahe.",
    timeCapsule: "Oras Capsule",
    timeCapsuleMode: "Oras Capsule Modalidad",
    timeCapsuleUnlockTime: "Oras capsule unlock oras",
    timeCapsuleCommentContentIsLocked: "Oras-capsule komento nilalaman ay locked hanggang unlock oras.",
    today: "Ngayon",
    toggleWatchlist: "toggle Watchlist",
    tomorrow1200: "Bukas 12:00",
    tonight1900: "Tonight 19:00",
    topComments: "Nangunguna Mga Komento",
    topRated: "Nangunguna Rated",
    topic: "Paksa",
    topicTag: "Paksa I-tag",
    totalEpisodes: "Kabuuan Mga kabanata",
    trackType: "Track I-type",
    translateComment: "Translate komento",
    tryChangingYourSearchKeywordsOr: "Subukan nagbabago iyong maghanap mga keyword o selecting ang \"Lahat\" salain.",
    unableToOpenConversation: "Unable sa buksan conversation.",
    unableToOpenDmConversation: "Unable sa buksan DM conversation.",
    unclaim: "Unclaim",
    unfollow: "Unfollow",
    unfollowedSeries: "Nai-unfollow serye.",
    unsupportedFormatChoosePngJpgJpeg: "Unsupported format. Piliin .png, .jpg, .jpeg, .heic, o .gif",
    upTo9Images: "Itaas sa 9 mga larawan",
    uploadImage: "Mag-upload larawan",
    user: "Tagagamit",
    videoFeed: "Bidyo Feed",
    videoLinkCopied: "Bidyo kawing copied!",
    videoOptions: "Bidyo mga opsyon",
    videoRemovedFromWatchHistory: "Bidyo inalis mula sa panoorin kasaysayan.",
    videoSentToNewChat: "Bidyo naipadala sa bago chat!",
    videoSharedToConversation: "Bidyo ibinahagi sa conversation!",
    videoSharedToDynamicPostsFeed: "Bidyo ibinahagi sa Dynamic Mga paskil feed!",
    videosYouSavedToWatchLater: "Mga Bidyo ikaw nai-i-save sa panoorin mamaya.",
    videosYouWatchWillAutomaticallyAppear: "Mga Bidyo ikaw panoorin ay awtomatikong lumitaw dito.",
    viewChannel: "Tingnan Kanal →",
    viewFullWeeklySchedule: "Tingnan Puno Lingguhan Iskedyul",
    viewKurowrapped: "Tingnan KuroWrapped",
    viewPlaylist: "Tingnan listahan ng pagtugtog",
    viewPlaylistDetails: "Tingnan listahan ng pagtugtog mga detalye",
    viewSeries: "Tingnan Serye",
    viewVideo: "Tingnan Bidyo",
    viewVideoFeed: "Tingnan Bidyo Feed",
    viewer: "manonood",
    viewingFollowersList: "Viewing mga tagasunod listahan",
    visual: "Visual:",
    vote: "Vote",
    votes: "votes",
    votes_2: "Votes",
    watchHistory: "Panoorin Kasaysayan",
    watchHistoryIsEmpty: "Panoorin kasaysayan ay walang laman",
    watchHistoryRecordingPaused: "Panoorin kasaysayan nag-record naka-pause.",
    watchHistoryRecordingResumed: "Panoorin kasaysayan nag-record resumed.",
    watchParty: "Panoorin Salu-salo",
    watchPartyEventTitleIsRequired: "Panoorin Salu-salo kaganapan pamagat ay kinakailangan.",
    watchPartyScheduleCreated: "Panoorin Salu-salo iskedyul nilikha!",
    watchSeries: "Panoorin Serye",
    watching: "Panonood",
    watchlist: "Watchlist",
    watchlistCompletion: "Watchlist Completion",
    watchlistStatus: "Watchlist status",
    watchlistStatus_2: "Watchlist Status",
    watchlistUpdated: "Watchlist na-i-update",
    whenYouWatchAnimeCreateHighlight: "Kapag ikaw panoorin anime, gumawa highlight mga clip, o unlock mga badge ngayon, mga iyan moments ay reappear naka-sa ito petsa susunod taon.",
    wordFilterCommaSeparated: "Salita Salain (comma-separated)",
    words: "mga salita",
    writeAConfidentialMessageForThe: "Isulat isang confidential mensahe para sa ang hinaharap...",
    writeAMessageOrAttachMedia: "Isulat isang mensahe o attach media una.",
    writeAMessageAttachAnImage: "Isulat isang mensahe, attach isang larawan, o piliin isang bidyo sa ipadala.",
    writeAMessage: "Isulat isang mensahe...",
    writeAReply: "Isulat isang tugon...",
    writeYourPostContentFirst: "Isulat iyong paskil nilalaman una",
    yesterday: "Kahapon",
    you: "Ikaw",
    youAreBannedFromThisCircle: "Ikaw ay banned mula sa ito Bilog.",
    youAreNotAMemberOf: "Ikaw ay hindi isang miyembro ng ito conversation.",
    youCannotBlockOrMuteYour: "Ikaw hindi maaari i-block o i-mute iyong sarili akawnt.",
    youCannotEditThisMessage: "Ikaw hindi maaari i-edit ito mensahe.",
    youCannotMessageYourOwnAccount: "Ikaw hindi maaari mensahe iyong sarili akawnt.",
    youDoNotHavePermissionTo: "Ikaw gawin hindi ay maaaring pahintulot sa i-edit serye owned ng isa pa tagalikha.",
    youHaveNotSubmittedAnyContributions: "Ikaw ay maaaring hindi submitted anumang contributions pa.",
    youLeftTheCircle: "Ikaw kaliwa ang Bilog.",
    yourAccountIsCurrentlyRestricted: "Iyong akawnt ay kasalukuyan pinaghigpitan.",
    yourAccountIsSuspendedAndCannot: "Iyong akawnt ay suspended at hindi maaari perform social interactions.",
    yourCategory: "Iyong kategorya",
    yourCustomPlaylistsAndWatchLater: "Iyong pasadya mga listahan ng pagtugtog at Panoorin Mamaya collection.",
    yourRating110: "Iyong Rating (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] detected",
    speakerLabelsDetected: " • Speaker labels detected",
    areAutoDetected: " ay awtomatiko-detected).",
    atOnce: " nang sabay.",
    selectChannelVideo: "-- Piliin Kanal Bidyo --",
    optional: "(Opsyonal)",
    addEpisodeToSeason: "+ Magdagdag Kabanata sa Panahon",
    addOption: "+ Magdagdag Opsyon",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Ulap Run WebRTC SFU: mababa-latency mabuhay broadcasting tuwid mula sa kamera kasama ang per-tagalikha silid tokens.",
    msg_100Standard: "100 (Pamantayan)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Mabuhay o Livepeer Istudio: ingests RTMP mga stream mula sa OBS/mobile apps at distributes HLS (.m3u8) URLs sa ang KuroTube manlalaro.",
    msg_250Strict: "250 (Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Meanwhile, gamitin ang Premiere feature sa itaas para sa synchronized panoorin mga salu-salo kasama ang isang naghihintay silid at tunay mabuhay chat.",
    msg_30QuickTest: "30 (Mabilis Pagsubok)",
    aRevokedApiKeyCannotBe: "Isang revoked API susi hindi maaari maging rotated. Gumawa isang bago susi.",
    aRevokedWebhookCannotBeRe: "Isang revoked webhook hindi maaari maging re-pinagana.",
    aBExperimentStarted: "Isang/B experiment nagsimula!",
    aBExperiments: "Isang/B Experiments",
    aBExperimentsTitleThumbnail: "Isang/B Experiments (Pamagat & Thumbnail)",
    aVDurationDelta: "Isang/V Tagal Delta",
    accountSuspensionBan: "Akawnt Suspension (Ban)",
    activeEventsOnVideo: "Aktibo Mga Kaganapan naka-sa Bidyo",
    activeThumbnailPreview: "Aktibo thumbnail preview",
    addCard: "Magdagdag Kard",
    addChapter: "Magdagdag Kabanata",
    addCharacterVoiceActorMusicLocation: "Magdagdag character, boses aktor, musika, lokasyon & trivia mga detalye naka-sa ang timeline",
    addDescription: "Magdagdag paglalarawan",
    addDetails: "Magdagdag mga detalye",
    addEndScreen: "Magdagdag Tapusin Screen",
    addEventToTimeline: "Magdagdag Kaganapan sa Timeline",
    addFromGallery: "Magdagdag mula sa gallery",
    addOption_2: "Magdagdag Opsyon",
    addRecordingLocationAndChooseA: "Magdagdag nag-record lokasyon at piliin isang KuroTube kategorya zone",
    addShortsAudio: "Magdagdag Maiikling Bidyo Tunog",
    addToPlaylist: "Magdagdag sa listahan ng pagtugtog",
    addVideoInfoTrivia: "Magdagdag bidyo impormasyon & trivia",
    addVideoInteractions: "Magdagdag bidyo interactions",
    addWebhookSubscription: "Magdagdag Webhook Subscription",
    additionalEvidenceNoteOptional: "Additional Evidence Tala (Opsyonal)",
    adminOnly: "Admin lang.",
    ageRestriction18Only: "Panahon restriction (18+ lang)",
    aiContentDisclosed: "AI nilalaman disclosed",
    allAlbums: "Lahat mga album",
    allChannelVideos: "Lahat Kanal Mga Bidyo",
    allInteractionsDisabled: "Lahat interactions hindi pinagana",
    allTime: "Lahat Oras",
    allVisibility: "Lahat Visibility",
    allowCamera: "Payagan Kamera",
    allowCameraAndMicrophoneAccessTo: "Payagan kamera at mikropono pag-access sa simulan nag-record Maiikling Bidyo.",
    allowCameraAndMicrophoneSoLive: "Payagan kamera at mikropono so Mabuhay preview stays aktibo.",
    allowEmbeddingEmbedOembed: "Payagan Embedding (Embed & oEmbed)",
    allowOtherCreatorsToUseAudio: "Payagan iba mga tagalikha sa gamitin tunog o mga clip para sa Maiikling Bidyo remixes.",
    allowPartnerCreatorsToCollaborateAnd: "Payagan kasama mga tagalikha sa collaborate at kawing ito bidyo.",
    allowReactionBarAndFloatingReactions: "Payagan reaksyon bar at floating mga reaksyon sa kahabaan ng ang bidyo timeline.",
    allowReactionDuets: "Payagan Reaksyon Duets",
    allowTheDislikeFeedbackButtonTo: "Payagan ang dislike feedback pindutan sa lumitaw sa ibaba ang manlalaro.",
    allowThisVideoToBeEmbedded: "Payagan ito bidyo sa maging embedded naka-sa panlabas mga site sa pamamagitan ng chromeless embed, oEmbed, at RSS.",
    allowViewersToCapturePngWebp: "Payagan mga manonood sa capture PNG/WebP frames o i-record maikli loops mula sa ito bidyo.",
    allowViewersToClip560s: "Payagan mga manonood sa clip 5-60s segments sa ibahagi naka-sa isang Clip pahina.",
    allowViewersToRecordSideBy: "Payagan mga manonood sa i-record gilid-ng-gilid o Larawan-sa-Larawan reaksyon mga bidyo kasama ang original source credit.",
    allowViewersToSubmitCommunitySubtitles: "Payagan mga manonood sa submit komunidad mga subtitle o dubbing tracks para sa ito bidyo.",
    allowViewersToWriteAndDiscuss: "Payagan mga manonood sa isulat at discuss sa ang mga komento seksyon.",
    alreadyLiveAiredNow: "Na Mabuhay / Aired Ngayon",
    alteredOrSyntheticAiContent: "Altered o synthetic AI nilalaman",
    alternativeVideoResolution: "Alternative bidyo resolution",
    alternativeVideoTrackLabel: "Alternative bidyo track label",
    anAiUsageDisclosureLabelWill: "Isang AI Usage disclosure label ay maging attached sa bidyo mga detalye.",
    anIssueOccurredWhileLoadingThe: "Isang isyu nangyari habang naglo-i-load ang Istudio ng KuroTube panel.",
    analyticsTimeRange: "Analytics oras saklaw",
    analyzingVideo: "Analyzing bidyo...",
    anyoneCanDiscover: "Sinuman maaari tuklasin",
    apiWebhookUsageMetricsLiveData: "API & Webhook Usage Metrics (Mabuhay Datos)",
    apiKeyCreatedSaveItNow: "API susi nilikha. I-save ito ngayon dahil ito ay lang ipinapakita kapag.",
    apiKeyName: "API Susi Pangalan",
    apiKeyNameCannotBeEmpty: "API susi pangalan hindi maaari maging walang laman.",
    apiKeyNotFoundOrDoes: "API susi hindi natagpuan o gumagawa hindi belong sa ikaw.",
    apiKeyPermanentlyRevoked: "API key permanently revoked.",
    apiKeyRotatedThePreviousKey: "API susi rotated. Ang nakaraan susi ay deactivated agad.",
    appealApproved: "Apela Inaprubahan",
    appealReason: "Apela Reason",
    appealReasonIsRequired: "Apela reason ay kinakailangan.",
    appealRecordNotFound: "Apela i-record hindi natagpuan.",
    appealSentToAdminModerationTeam: "Apela naipadala sa Admin moderation koponan",
    appears: "Appears",
    applyVisibility: "Ilapat Visibility",
    applyWinner: "Ilapat Nanalo",
    approvePublishCard: "Approve & I-publish Kard",
    approveShow: "Approve & ipakita",
    asset: "Asset:",
    attachYourChannelVideoOptional: "Attach Iyong Kanal Bidyo (opsyonal)",
    attributes: "Attributes",
    audience: "Audience",
    audienceRetentionCurvePerSecond: "Manonood Retention Curve (Per Segundo)",
    audioDescriptionAd: "Tunog Paglalarawan (AD)",
    audioDescriptionAdTracksMustBe: "Tunog Paglalarawan (AD) tracks dapat maging ng i-type tunog.",
    audioDubbingInstrumentalTrack: "Tunog Dubbing / Instrumental Track",
    audioDubbingLanguage: "Tunog dubbing wika",
    audioDubbingTracks: "Tunog Dubbing Tracks",
    audioSyncOffsetMilliseconds: "Tunog i-sync offset milliseconds",
    audioTrackLabel: "Tunog track label",
    audioTrackLabelEGEnglish: "Tunog track label (e.g., English Dub / Tunog Paglalarawan)",
    audio: "Tunog:",
    auditHistory: "Audit Kasaysayan",
    authenticationScopes: "Pagpapatunay & Scopes",
    authenticationIsRequiredToManageThe: "Pagpapatunay ay kinakailangan sa pamahalaan ang Tagalikha API.",
    autoSelectTimerSeconds: "Awtomatiko-Piliin Timer (Mga segundo)",
    avgLatency: "Avg Latency",
    avgViews: "avg mga tingnan",
    avgWatch: "Avg Panoorin:",
    back1Second: "Bumalik 1 segundo",
    backFromDescription: "Bumalik mula sa paglalarawan",
    backToStudioCameraGallery: "Bumalik sa Istudio Kamera & Gallery",
    backdrop: "Backdrop",
    bearerApiKeyForEndpointTest: "Bearer API Susi para sa endpoint pagsubok",
    bestPublishingHours: "Pinakamahusay Nag-publish Mga oras",
    blockDanmakuSender: "I-block danmaku sender",
    blockUser: "I-block Tagagamit",
    brandSponsorPartnerNameOptional: "Brand / Sponsor Kasama Pangalan (Opsyonal)",
    broadcastPremiereDetails: "Broadcast & Premiere Mga Detalye",
    broadcastTitle: "Broadcast Pamagat",
    broadcastTitleCannotBeEmpty: "Broadcast pamagat hindi maaari maging walang laman.",
    broadcastVisibility: "Broadcast Visibility",
    browserWebviewWebrtcSupport: "Browser/WebView WebRTC Suporta:",
    bulkChangeVisibility: "Bulk change visibility",
    bulkChangeZone: "Bulk change zone",
    by: "Ng",
    calloutText: "Callout text",
    calls: "calls",
    cameraHidden: "Kamera nakatago",
    cameraIsNotReadyEnableCamera: "Kamera ay hindi handa. Paganahin kamera pahintulot sa i-record.",
    camera: "Kamera:",
    cancelCheck: "Kanselahin Pag-check-in",
    cancelEdit: "Kanselahin I-edit",
    cancelTimer: "Kanselahin Timer",
    cannotRotateTheSecretOnA: "Hindi maaari rotate ang secret naka-sa isang revoked webhook.",
    cardTargetVideo: "Kard target bidyo",
    cardsEndScreens: "Mga kard & Tapusin Screens",
    changeSchedule: "Baguhin Iskedyul",
    channelAnalytics: "Kanal Analytics",
    chapter: "Kabanata",
    chapterEditorTimeline: "Kabanata Editor (Timeline)",
    chapterMarker: "Kabanata marker",
    chapterName: "Kabanata pangalan",
    chapterTitle: "Kabanata pamagat",
    checkCancelledYouCanRetryAnytime: "Pag-check-in cancelled. Ikaw maaari subukan muli anytime nang wala ang losing draft mga pagbabago.",
    checkVideoQualityBeforePublishing: "Pag-check-in bidyo kalidad bago nag-publish",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Checks metadata, thumbnail, subtitle overlap/bilis, madilim bidyo frames, at tunog mga antas sa-aparato bago nag-publish. Lang critical mga isyu i-block nag-publish; pribado mga draft maaari palagi maging nai-i-save.",
    choiceOptions24Options: "Choice Mga opsyon (2–4 mga opsyon)",
    chooseARecordingLimitFrom15: "Piliin isang nag-record limit mula sa 15 sa 180 mga segundo",
    chooseAVideoFrameOrUpload: "Piliin isang bidyo frame o mag-upload isang pasadya larawan",
    chooseFileFromDevice: "Piliin payl mula sa aparato...",
    chooseMp3AudioFromDevice: "Piliin MP3 / Tunog mula sa Aparato",
    chunkedUploadQueue: "Chunked Mag-upload Queue",
    cleanChannelStatus: "Malinis Kanal Katayuan",
    clearLanguageSearch: "I-malinaw wika maghanap",
    clearLocation: "I-malinaw Lokasyon",
    clicks: "Clicks:",
    clipLinkCopied: "Clip kawing copied!",
    clipPublished: "Clip nai-i-publish!",
    clipTitle: "Clip Pamagat",
    closeAudioPicker: "Isara tunog picker",
    closeBroadcastDetails: "Isara Broadcast Mga Detalye",
    closeDurationModal: "Isara tagal modal",
    closeKurotubeStudio: "Isara Istudio ng KuroTube",
    closeLiveBroadcast: "Isara Mabuhay Broadcast",
    closeLiveModal: "Isara mabuhay modal",
    closePost: "Isara Paskil",
    closeShortsCamera: "Isara Maiikling Bidyo Kamera",
    collaboration: "Collaboration",
    collaborationCommentsClipsReactionDuetRemix: "Collaboration, Mga Komento, Mga clip, Reaksyon Duet, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated mga i-tag (Anime, Aksyon...)",
    commentModerationUpdated: "Komento moderation na-i-update",
    comments: "mga komento",
    comments_2: "Mga Komento",
    community: "Komunidad",
    communityViewerPermissions: "Komunidad & Manonood Mga pahintulot",
    communityContributionReviewQueue: "Komunidad Contribution Review Queue",
    communityContributionsSubDub: "Komunidad Contributions (Sub & Dub)",
    communityGuidelinesViolation: "Komunidad mga alituntunin paglabag",
    communityPostPublished: "Komunidad paskil nai-i-publish",
    communityPostPublished_2: "Komunidad paskil nai-i-publish!",
    confirmReject: "Kumpirmahin Reject",
    connectingDeviceCamera: "Connecting aparato kamera...",
    connectingLiveCamera: "Connecting Mabuhay kamera...",
    contentIsIntendedForGeneralAudiences: "Nilalaman ay intended para sa pangkalahatan mga manonood, teens, o mga matanda.",
    contributionRejectedWithReasonSentTo: "Contribution tinanggihan kasama ang reason naipadala sa submitter.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Kontrol sino maaari makita ito bidyo",
    copiedToClipboard: "Copied sa clipboard",
    copy: "Kopyahin",
    copyClipLink: "Kopyahin Clip Kawing",
    copyCurl: "Kopyahin cURL",
    copyTheLinkAboveManually: "Kopyahin ang kawing sa itaas manu-mano.",
    correct: "Tama",
    couldNotDecodeInThisBrowser: "Maaari hindi decode sa ito browser",
    coverImageUrl: "Cover larawan URL",
    createATitleTypeToMention: "Gumawa isang pamagat (i-type @ sa banggitin isang kanal)",
    createAVertical916Upload: "Gumawa isang patayo 9:16 mag-upload",
    createClip: "Gumawa Clip",
    createClip560s: "Gumawa Clip (5–60s)",
    createCommunityPost: "Gumawa Komunidad Paskil",
    createNewApiKey: "Gumawa Bago API Susi",
    createNewPlaylist: "Gumawa Bago Listahan ng Pagtugtog",
    createNewSeries: "Gumawa Bago Serye",
    createPost: "Gumawa Paskil",
    creating: "Lumilikha...",
    creatorApiRestEndpointTester: "Tagalikha API REST Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Tagalikha API, Webhooks & Integration Analytics",
    creatorChannelNotFoundForThis: "Tagalikha kanal hindi natagpuan para sa ito akawnt.",
    creatorOriginalWork: "Tagalikha Original Trabaho",
    creatorStudioMenu: "Istudio ng Tagalikha Menu",
    critical: "Critical",
    criticalIssuesFoundDuringPreFlight: "Critical mga isyu natagpuan habang Pre-Flight QA suriin.",
    customThumbnailPngJpgWebp: "Pasadya thumbnail (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku moderation na-i-update",
    decisionPointBranch: "Decision Point (Branch)",
    decisionTypeToAppeal: "Decision I-type sa Apela",
    declarePaidSponsorshipsOrBrandPartnerships: "Declare maaari bayad sponsorships o brand partnerships",
    defaultPublicationZone: "Default Publication Zone",
    deleteCard: "Tanggalin kard",
    deleteChapter: "Tanggalin kabanata",
    deleteCommunityPost: "Tanggalin komunidad paskil",
    deleteEndScreen: "Tanggalin tapusin screen",
    deletePlaylist: "Tanggalin listahan ng pagtugtog",
    deletePost: "Tanggalin paskil",
    deleteSelected: "Tanggalin Pinili",
    deleteSeries: "Tanggalin Serye",
    deleteVideo: "Tanggalin bidyo",
    delta: "Delta",
    devicePhoto: "Aparato Larawan",
    directViewersToOtherEpisodesOr: "Direct mga manonood sa iba mga kabanata o mga bidyo naka-sa iyong kanal",
    disableC: "Huwag Paganahin C",
    displayFloatingLiveCommentsDirectlyOver: "Ipakita floating mabuhay mga komento direkta sa ibabaw ang bidyo manlalaro.",
    doNotAttachAVideo: "Gawin hindi attach isang bidyo",
    doesNotMeetTrackQualityStandards: "Gumagawa hindi meet track kalidad standards.",
    donTShowThisVideoTo: "Don't ipakita ito bidyo sa mga manonood sa ilalim 18.",
    draft: "Draft",
    draftHidden: "Draft (Nakatago)",
    draftSaved: "Draft nai-i-save",
    dragClipEnd: "I-drag clip tapusin",
    dragClipStart: "I-drag clip simulan",
    dragTheScrubberToPreviewLyrics: "I-drag ang scrubber sa preview lyrics timing...",
    dubbedAlternativeVersion: "Dubbed / Alternative Bersyon",
    eGOriginalWorkLicensePermission: "e.g. original trabaho lisensya pahintulot o clip context",
    edit: "I-edit",
    editApprove: "I-edit & Approve",
    editApproveXRaySuggestion: "I-edit & Approve X-Ray Mungkahi",
    editTracks: "I-edit & Tracks",
    editStreamDetails: "I-edit stream mga detalye",
    editThumbnail: "I-edit thumbnail",
    editVideoThumbnail: "I-edit bidyo thumbnail",
    editXRayCard: "I-edit X-Ray Kard",
    effects: "Effects",
    enableADisclosureLabelIfVisuals: "Paganahin isang disclosure label if visuals, mga tinig, o realistic scenes ay generated gamit ang AI.",
    enableCameraMicrophone: "Paganahin Kamera & Mikropono",
    enableIfTheVideoCoversPlot: "Paganahin if ang bidyo covers plot endings; mga manonood kasama ang Spoiler Guard pinagana ay kumuha isang babala bago seeing previews/mga komento.",
    end: "Tapusin",
    endScreenTargetVideo: "Tapusin screen target bidyo",
    endScreens: "Tapusin Screens",
    endpointsCopyExamples: "Endpoints & Kopyahin Mga halimbawa",
    enterAtLeast2PollOptions: "Ilagay hindi bababa sa 2 poll mga opsyon.",
    enterBroadcastOrPremiereTitle: "Ilagay broadcast o Premiere pamagat...",
    episodeAddedToSeason: "Kabanata nadagdag sa panahon!",
    episodeTitle: "Kabanata Pamagat",
    errorsRateLimit: "Mga kamalian / Rate Limit",
    eventType: "Kaganapan I-type",
    events: "Mga Kaganapan:",
    exampleEpicClimaxBattleMoment: "Halimbawa: Epic climax battle moment!",
    exampleNewEpisodeQACasual: "Halimbawa: Bago Kabanata Q&Isang, Casual Chat...",
    exampleStudioAnimediaId: "Halimbawa: Istudio Animedia ID",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Explain bakit ito moderation decision dapat maging reconsidered...",
    failedToAddEpisode: "Nabigo sa magdagdag kabanata.",
    failedToAddSeason: "Nabigo sa magdagdag panahon.",
    failedToApplyBulkAction: "Nabigo sa ilapat bulk aksyon.",
    failedToApplyWinner: "Nabigo sa ilapat nanalo.",
    failedToApproveContribution: "Nabigo sa approve contribution.",
    failedToCopyText: "Nabigo sa kopyahin text.",
    failedToCreateApiKey: "Nabigo sa gumawa API susi.",
    failedToCreateClip: "Nabigo sa gumawa clip.",
    failedToCreatePlaylist: "Nabigo sa gumawa listahan ng pagtugtog.",
    failedToCreateSeries: "Nabigo sa gumawa serye.",
    failedToCreateWebhook: "Nabigo sa gumawa webhook.",
    failedToDeletePlaylist: "Nabigo sa tanggalin listahan ng pagtugtog.",
    failedToDeletePost: "Nabigo sa tanggalin paskil.",
    failedToDeleteSeries: "Nabigo sa tanggalin serye.",
    failedToDeleteTrack: "Nabigo sa tanggalin track.",
    failedToDeleteXRayCard: "Nabigo sa tanggalin X-Ray kard.",
    failedToGenerateAiSubtitles: "Nabigo sa generate AI mga subtitle.",
    failedToImportShortVideo: "Nabigo sa import Maikli bidyo.",
    failedToLoadStudioApiData: "Nabigo sa i-load Istudio API datos.",
    failedToLoadStudioManagementData: "Nabigo sa i-load istudio management datos.",
    failedToModerateComment: "Nabigo sa moderate komento.",
    failedToModerateDanmaku: "Nabigo sa moderate danmaku.",
    failedToPrepareVideoDraft: "Nabigo sa prepare bidyo draft.",
    failedToProcessGalleryVideo: "Nabigo sa proseso gallery bidyo.",
    failedToProcessSuggestion: "Nabigo sa proseso mungkahi.",
    failedToProcessXRaySuggestion: "Nabigo sa proseso X-Ray mungkahi.",
    failedToPublishPost: "Nabigo sa i-publish paskil.",
    failedToReachWebhookEndpointCheck: "Nabigo sa reach webhook endpoint (suriin CORS / server connectivity).",
    failedToReadVideoFileMetadata: "Nabigo sa nabasa bidyo payl metadata.",
    failedToRejectContribution: "Nabigo sa reject contribution.",
    failedToReorderCards: "Nabigo sa reorder mga kard.",
    failedToRevokeApiKey: "Nabigo sa revoke API susi.",
    failedToRevokeWebhook: "Nabigo sa revoke webhook.",
    failedToRollbackToBaseline: "Nabigo sa rollback sa baseline.",
    failedToRotateApiKey: "Nabigo sa rotate API susi.",
    failedToRotateWebhookSecret: "Nabigo sa rotate webhook secret.",
    failedToRunPreFlightQa: "Nabigo sa run Pre-Flight QA media analysis.",
    failedToSaveABExperiment: "Nabigo sa i-save Isang/B experiment.",
    failedToSaveInteractiveEvent: "Nabigo sa i-save interactive kaganapan.",
    failedToSaveLyrics: "Nabigo sa i-save lyrics.",
    failedToSaveReleaseSchedule: "Nabigo sa i-save paglabas iskedyul.",
    failedToSaveShortRecording: "Nabigo sa i-save Maikli nag-record.",
    failedToSaveVideoChanges: "Nabigo sa i-save bidyo mga pagbabago.",
    failedToSaveXRayCard: "Nabigo sa i-save X-Ray kard.",
    failedToSaveXRayEdit: "Nabigo sa i-save X-Ray i-edit.",
    failedToSubmitAppeal: "Nabigo sa submit apela.",
    failedToTriggerWebhookEvent: "Nabigo sa trigger webhook kaganapan.",
    failedToUpdateExperimentStatus: "Nabigo sa i-update experiment katayuan.",
    failedToUpdateStatus: "Nabigo sa i-update katayuan.",
    failedToUpdateWebhookStatus: "Nabigo sa i-update webhook katayuan.",
    failedToUploadTrack: "Nabigo sa mag-upload track.",
    failedToUploadVideoFile: "Nabigo sa mag-upload bidyo payl.",
    filterAnalyticsVideo: "Salain analytics bidyo",
    filterAttachedTracksList: "Salain attached tracks listahan",
    filterLanguages: "Salain languages...",
    filterThumbnailTranslationsList: "Salain thumbnail translations listahan",
    filterTracks: "Salain tracks...",
    filterVideoType: "Salain bidyo i-type",
    filterVisibility: "Salain visibility",
    filters: "Filters",
    fixSuggestion: "Fix suggestion:",
    flip: "Flip",
    forward1Second: "Pasulong 1 segundo",
    frameLoopCapture: "Frame & Loop Capture",
    frameSamplingUnsupportedCorsBlocked: "Frame sampling unsupported / CORS naka-i-block",
    generatingThumbnailSprite: "Generating thumbnail & sprite...",
    goLive: "Pumunta Mabuhay",
    h: "h",
    heart: "Puso",
    hidden: "Nakatago",
    hideDraft: "Itago draft",
    homeCardPreview: "Tahanan Kard Preview",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "I ay maaaring reviewed ang non-critical mga babala sa ibaba at pa rin gusto sa payagan nag-publish ito bidyo.",
    importLrcVttFileToPreview: "Import .LRC / .VTT Payl sa Preview",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "Sa kliyente WebView/SPA modalidad, HTTP Paskil mga paghahatid sa panlabas endpoints gamitin direct fetch at ay subject sa ang destination endpoint CORS patakaran. Sa Ulap Functions deployments, mga paghahatid run server-sa-server nang wala ang CORS mga limit.",
    inVideoCards: "Sa-Bidyo Mga kard",
    indonesianDubbing: "Indonesian Dubbing",
    integrationNameEGObsAutomation: "Integration pangalan (e.g. OBS Automation)",
    interactiveEventSaved: "Interactive kaganapan nai-i-save!",
    interactiveTimelineEditor: "Interactive Timeline Editor",
    interactiveVideoBranchingQuizPoll: "Interactive Bidyo (Branching, Pagsusulit, Poll)",
    interactiveVideoAnalytics: "Interactive Bidyo Analytics",
    intro: "Intro",
    invalidFile: "Hindi Balido payl.",
    invalidShortVideoFormat: "Hindi Balido Maikli bidyo format.",
    isThisVideoMadeForKids: "Ay ito bidyo made para sa mga bata? (Kinakailangan)",
    issueApiKey: "Issue API Key",
    jumpSec: "Jump (sec)",
    kuroAnalytics: "Kuro Analytics",
    kurotubeCreator: "KuroTube Tagalikha",
    kurotubeCreatorChannel: "KuroTube tagalikha kanal.",
    kurotubeGuest: "KuroTube Bisita",
    kurotubeStudioEncounteredAnError: "Istudio ng KuroTube Nakaranas ng isang Kamalian",
    kurotubeStudioManagementTools: "Istudio ng KuroTube Management Mga tool",
    kurotubeStudioModes: "Istudio ng KuroTube Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "Istudio ng KuroTube lang displays tunay metrics mula sa iyong mga tingnan, panoorin oras, mga komento, at mga subscription. Mag-upload at panoorin iyong mga bidyo sa simulan nag-record telemetry.",
    kurotubeZoneCategory: "KuroTube Zone / Kategorya",
    last30Days: "Huli 30 Mga araw",
    last7Days: "Huli 7 Mga araw",
    last90Days: "Huli 90 Mga araw",
    lastUsed: "Huli ginamit:",
    licenseDistributionRights: "Lisensya & Distribution Mga karapatan",
    lighting: "Lighting",
    likes: "mga i-gusto",
    limit: "Limit",
    liveAudio: "Mabuhay Tunog",
    liveInteractionModerationSyncedSettings: "Mabuhay Interaction & Moderation (Nai-sync Mga Setting)",
    liveReadinessPremiereSchedule: "Mabuhay Readiness & Premiere Iskedyul",
    liveStreamingStatus: "Live Streaming Status",
    liveTelemetryStatisticalVerdict: "Live Telemetry & Statistical Verdict",
    location: "Location",
    locationContentZone: "Lokasyon & Nilalaman Zone",
    locationZone: "Location • Zone",
    lyricsJapanese: "Lyrics (Japanese)",
    lyricsContentOrFileIsEmpty: "Lyrics nilalaman o payl ay walang laman.",
    lyricsLabelEGRomajiEnglish: "Lyrics label (e.g., Romaji + English Translation)",
    lyricsLanguage: "Lyrics wika",
    lyricsTrackLabel: "Lyrics track label",
    madeForKids: "Made para sa Mga bata",
    madeSpecificallyForKids: "Made specifically para sa Mga bata",
    mainThumbnail: "Main Thumbnail",
    manageContentPlaylists: "Pamahalaan Nilalaman & Mga Listahan ng Pagtugtog",
    manageInteractionsCollaboration: "Pamahalaan Mga Interaksiyon & Collaboration",
    manageSha256HashedApiKeys: "Pamahalaan SHA-256 hashed API mga susi, rate-limited REST endpoints, at HMAC-SHA256 signed webhooks.",
    manageStudio: "Pamahalaan Istudio",
    markAsInstrumentalTrackFor1: "Mark bilang Instrumental Track (para sa 1-pindutin Karaoke modalidad)",
    markAsSpoilerFollowsSpoilerGuard: "Mark bilang Spoiler (follows Spoiler Guard mga panuntunan)",
    markClipAsSpoiler: "Mark Clip as Spoiler",
    markThisVideoAsGreatFor: "Mark ito bidyo bilang mahusay para sa wika practice kasama ang Mag-aral Modalidad, subtitle vocab capture & linya looping.",
    markVideoAsSpoilerHeavy: "Mark Bidyo bilang Spoiler Mabigat",
    max3ThumbnailVariants2Title: "Max 3 thumbnail variants & 2 pamagat variants • 95% Z-pagsubok significance + retention guardrail",
    maxRetries: "Max retries:",
    mediaMetadataCheckBeforePublishing: "Media & metadata suriin bago nag-publish",
    mentionChannel: "Banggitin kanal",
    messageCannotBeEmpty: "Mensahe hindi maaari maging walang laman.",
    mic: "Mic",
    microphoneMuted: "Mikropono naka-i-mute",
    minSamplesVariant: "Min Samples/Variant:",
    moderationWarning: "Moderation Babala",
    more: "Higit Pa",
    moveDown: "Move down",
    moveUp: "Move up",
    moveZone: "Move Zone",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, o MKV • Awtomatikong nagbubukas Magdagdag mga detalye screen",
    multiPartSeries: "Multi-Part Serye",
    mute: "I-mute",
    muted: "Naka-i-mute",
    myVideoContainsPaidPromotion: "Aking bidyo contains maaari bayad promotion",
    newApiKeyShownOnceOnly: "Bago API Susi (Ipinapakita Kapag Lang)",
    newEpisodeDraftViaApi: "Bago Kabanata Draft sa pamamagitan ng API",
    newPlaylistName: "Bago listahan ng pagtugtog pangalan",
    newPlaylistVisibility: "Bago listahan ng pagtugtog visibility",
    newSeries: "Bago Serye",
    newShort: "Bago Maikli",
    newUpdateFromKurotubeStudio: "Bago i-update mula sa Istudio ng KuroTube!",
    newUpload: "Bago Mag-upload",
    newUploadsAndInteractionsAreDisabled: "Bago mga mag-upload at interactions ay hindi pinagana hanggang isang Admin approves iyong apela.",
    newVideo: "Bago Bidyo",
    noActiveABExperimentsYet: "Hindi aktibo Isang/B experiments pa. Buksan ang bidyo editor sa Aking Mga Bidyo sa simulan variant testing.",
    noApiKeysYetCreateYour: "Hindi API mga susi pa. Gumawa iyong una susi sa itaas sa pag-access Tagalikha REST endpoints.",
    noChaptersYetClickAddChapter: "Hindi chapters pa. Pindutin Magdagdag Kabanata sa split bidyo segments.",
    noCommentsOnYourVideosYet: "Hindi mga komento naka-sa iyong mga bidyo pa.",
    noCommunityPostsForYourChannel: "Hindi komunidad mga paskil para sa iyong kanal pa.",
    noCommunityXRaySuggestionsAwaiting: "Hindi komunidad X-Ray mga mungkahi awaiting review.",
    noCompletePlaybackSessionsYetTo: "Hindi kumpleto pagpapatugtog sessions pa sa build isang retention curve. Panoorin one ng iyong mga bidyo naka-sa ang Panoorin pahina para sa isang kaunting mga segundo sa i-record tunay samples.",
    noDanmakuOnYourVideosYet: "Hindi danmaku naka-sa iyong mga bidyo pa.",
    noEndScreenVideoRecommendationsYet: "Hindi tapusin screen bidyo mga rekomendasyon pa.",
    noIncomingContributionsForYourVideos: "Hindi incoming contributions para sa iyong mga bidyo pa.",
    noInteractiveCardsScheduledAtAny: "Hindi interactive mga kard naka-iskedyul at anumang timestamp pa.",
    noInteractiveEventsDecisionQuizPoll: "Hindi interactive mga kaganapan (Decision/Pagsusulit/Poll) o manonood mga tugon nai-record pa.",
    noInteractiveEventsYet: "Hindi interactive mga kaganapan pa.",
    noMatchingChannelsFound: "Hindi tumutugma mga kanal natagpuan.",
    noPlaylistsYetCreateYourFirst: "Hindi mga listahan ng pagtugtog pa. Gumawa iyong una listahan ng pagtugtog sa ibaba.",
    noPremiereSchedulesYet: "Hindi Premiere Mga iskedyul Pa",
    noRealAnalyticsDataYet: "Hindi Tunay Analytics Datos Pa",
    noSavedPlaylistsYet: "Hindi nai-i-save mga listahan ng pagtugtog pa.",
    noSessionRecordsInThisCategory: "Hindi session records sa ito kategorya pa.",
    noValidLyricsTimestampsFoundUse: "Hindi balido lyrics timestamps natagpuan (gamitin LRC [mm:ss.xx] o VTT format).",
    noValidSubtitleTimeCuesFound: "Hindi balido subtitle oras cues natagpuan (supports VTT, SRT, ASS).",
    noVideosInThisFilter: "Hindi Mga Bidyo sa Ito Salain",
    noVideosOnThisChannelYet: "Hindi mga bidyo naka-sa ito kanal pa",
    noWebhookEventDeliveriesYet: "Hindi webhook kaganapan mga paghahatid pa.",
    noXRayCardSuggestionsSubmitted: "Hindi X-Ray Kard mga mungkahi submitted para sa iyong mga bidyo pa.",
    noXRayCardsForThis: "Hindi X-Ray mga kard para sa ito bidyo pa.",
    noItIsNotMadeFor: "Hindi, ito ay hindi made para sa mga bata",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express webhook HMAC-SHA256 beripikasyon",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-critical mga babala acknowledged. Bidyo ay handa sa i-publish.",
    officialAnimatedSeries: "Opisyal animated serye.",
    on: "Naka-sa",
    onlyAdminsOrModeratorsCanExecute: "Lang Mga admin o Mga moderator maaari execute moderation mga aksyon.",
    onlyAdminsOrModeratorsCanProcess: "Lang Mga admin o Mga moderator maaari proseso appeals.",
    onlyTheSha256HashIs: "Lang ang SHA-256 hash ay stored sa ang database. Rotate ang susi if lost.",
    openAnyVideoInTheContent: "Buksan anumang bidyo sa ang Nilalaman o I-edit & Tracks tab, pagkatapos itakda Visibility sa Naka-iskedyul / Premiere.",
    openQa: "Buksan QA",
    openWaitingRoom: "Buksan Naghihintay Silid",
    option: "Opsyon",
    optionalImageUrlHttpsOr: "Opsyonal larawan URL (https://... o ./...)",
    optionalLinkHttpsOrWatch: "Opsyonal kawing (https://... o /panoorin/...)",
    orient: "Orient",
    originalVideoLanguage: "Original Bidyo Wika",
    paidPromotionBrand: "Maaari bayad promotion & brand",
    pasteYourBearerApiKeyKrt: "Paste iyong Bearer API susi (krt_mabuhay_...)",
    pathsCompleted: "paths nakumpleto",
    pause: "I-pause",
    paused: "Paused",
    percentageOfViewersRetainedUpTo: "Percentage ng mga manonood retained itaas sa bawat timestamp batay naka-sa tunay pagpapatugtog samples.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & certain mga feature ay maging pinaghigpitan para sa bata safety.",
    pick: "Piliin",
    pickAQuickPhotoOrUpload: "Piliin isang mabilis larawan o mag-upload mula sa gallery:",
    pickDeviceVideo: "Piliin Aparato Bidyo",
    pickVideoFromGalleryDeviceStorage: "Piliin bidyo mula sa gallery / aparato imbakan",
    playlistCreated: "Listahan ng Pagtugtog nilikha",
    playlistDeleted: "Listahan ng Pagtugtog tinanggal",
    playlistNameEGEpisodes1: "Listahan ng Pagtugtog pangalan (e.g. Mga kabanata 1-12 Collection)",
    playlistNameEGFavoriteAnime: "Listahan ng Pagtugtog pangalan (e.g., Paborito Anime 2026)",
    playlistTitleCannotBeEmpty: "Listahan ng Pagtugtog pamagat hindi maaari maging walang laman.",
    playlistVisibility: "Listahan ng Pagtugtog visibility",
    pleaseSignInFirstToAccess: "Paki mag-sign sa una sa pag-access Istudio ng KuroTube.",
    pleaseWriteYourAppealReasonFirst: "Paki isulat iyong apela reason una.",
    poll: "Poll",
    pollOptions: "Poll Mga opsyon",
    popularChoicePaths: "Sikat Choice Paths:",
    post: "Paskil",
    postAttachment: "Paskil attachment",
    postDeleted: "Paskil tinanggal",
    practice: "Practice",
    practiceMode: "PRACTICE MODE",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analysis cancelled. Bidyo draft stays ligtas.",
    preFlightQaCompletedWithSome: "Pre-Flight QA nakumpleto kasama ang ilang non-critical mga babala.",
    preFlightQaReady: "Pre-Flight QA Handa",
    prePublishPreFlightQa: "Pre-Publish Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Premiere mga bidyo feature isang countdown naghihintay silid at tunay-oras mabuhay chat bago pagpapatugtog begins.",
    premieresScheduledReleases: "Premieres & Naka-iskedyul Releases",
    preparingAddDetailsScreen: "Preparing Magdagdag mga detalye screen...",
    preparingThumbnails: "Preparing thumbnails...",
    preview: "Preview",
    previewFrom: "Preview mula sa",
    primaryThumbnailDefault: "Primary Thumbnail (Default)",
    private: "Pribado",
    privateVideoDraftTitle: "Pribado bidyo draft pamagat",
    privateDraft: "pribado/draft",
    proposer: "Proposer:",
    public: "pampubliko",
    public_2: "Pampubliko",
    publicCommunityCircleFeed: "Pampubliko • Komunidad & Bilog Feed",
    publishClip: "Publish Clip",
    publishPost: "I-publish Paskil",
    publishVideosToCompareReleaseHour: "I-publish mga bidyo sa compare paglabas oras pagganap.",
    published: "Nai-i-publish",
    publishing: "Publishing...",
    qaReportIsStaleReRun: "QA i-iulat ay stale • Re-run bago nag-publish",
    questionOrInteractiveChoicePrompt: "Tanong o interactive choice prompt...",
    queueHistory: "Queue & Kasaysayan",
    quizAccuracy: "Quiz Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Pagsusulit sagot explanation ipinapakita pagkatapos manonood mga sagot...",
    quotaOnDeviceProcessing: "Quota & Sa-Aparato Pinoproseso",
    range: "range",
    range15180Seconds: "saklaw 15–180 mga segundo",
    rateLimitErrorSchemaWebhookHmac: "Rate Limit, Kamalian Schema & Webhook HMAC Beripikasyon",
    reRunQa: "Re-run QA",
    readyToEditDetails: "Handa sa i-edit mga detalye",
    readyToSaveOnUploadSave: "Handa nang i-save sa Mag-upload/I-save",
    realMultiViewerLiveStreamingIs: "Tunay multi-manonood mabuhay pag-stream ay hindi simulated o faked sa ito lokal WebView kapaligiran dahil RTMP/HLS o WebRTC broadcasting requires isang panlabas ingest server at SFU/CDN.",
    realTimeAnalytics: "Tunay-Oras Analytics",
    realTimeDanmaku: "Tunay-Oras Danmaku",
    realTimeTimelineReactions: "Tunay-Oras Timeline Mga reaksyon",
    reason: "Reason:",
    recentContent: "Kamakailan Nilalaman",
    recommendedProductionIntegrationOptions: "Inirerekomenda Production Integration Mga opsyon:",
    recordingOutputIsEmptyMakeSure: "Nag-record output ay walang laman. Gumawa sigurado ang kamera ay aktibo o import isang bidyo mula sa gallery.",
    redeliverySucceeded: "Redelivery succeeded!",
    refreshAnalytics: "Refresh analytics",
    regardlessOfYourLocationYouAre: "Regardless ng iyong lokasyon, ikaw ay legally kinakailangan sa comply kasama ang ang Mga bata's Online Privacy Protection Act (COPPA) & KuroTube Komunidad Mga Alituntunin.",
    regardlessOfYourLocationYouRe: "Anuman ang iyong lokasyon, legal kang kinakailangang sumunod sa Mga bata's Online Privacy Protection Act (COPPA). Sabihin mo sa amin kung ang iyong nilalaman ay ginawa para sa mga bata.",
    regularVideo: "Regular Bidyo",
    releaseScheduleAddedToCalendar: "Paglabas iskedyul nadagdag sa Kalendaryo!",
    reload: "Reload",
    reloadStudio: "I-reload Istudio",
    remixCreation: "Remix creation",
    removeAudio: "Alisin Tunog",
    removeFromQueue: "Alisin mula sa queue",
    removeImage: "Alisin larawan",
    removePoll: "Alisin Poll",
    replace: "Replace",
    reportNotFound: "I-iulat hindi natagpuan.",
    reselectFile: "Reselect payl",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Restrict certain chat mga feature per COPPA patakaran",
    resume: "Ipagpatuloy",
    retouch: "Retouch",
    retry: "Subukan Muli",
    retryFailed: "Subukan Muli nabigo.",
    retryAfterWaitSecondsWhenHttp: "Subukang Muli-Pagkatapos: Wait mga segundo kapag HTTP 429 RATE_LIMITED ay bumalik",
    reviewCommunitySubtitlesDubbingAndX: "Review komunidad mga subtitle, dubbing, at X-Ray Impormasyon Kard mga mungkahi bago nag-publish sa ang panoorin pahina.",
    reviewerNote: "Reviewer Tala:",
    revoked: "Revoked",
    rollbackBaseline: "Rollback Baseline",
    rotate: "Rotate",
    rotateSecret: "Rotate Secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection Available",
    runABTest: "Run Isang/B Pagsubok",
    running: "Tumatakbo...",
    s: "s",
    savePublishCard: "I-save & I-publish Kard",
    savePublishLyricsTrack: "I-save & I-publish Lyrics Track",
    saveCardChanges: "I-save Kard Mga pagbabago",
    saveDraft: "I-save Draft",
    saveNewSeries: "I-save Bago Serye",
    savePlaylist: "I-save Listahan ng Pagtugtog",
    savePrivateDraft: "I-save Pribado Draft",
    saveSchedule: "I-save Iskedyul",
    saveSettings: "I-save Mga Setting",
    saveThisVideoToYourChannel: "I-save ito bidyo sa iyong kanal listahan ng pagtugtog collection o serye",
    saveWebhook: "I-save Webhook",
    sceneContextDescription: "Scene context paglalarawan...",
    schedulePremiere: "Iskedyul & Premiere",
    scheduleEpisodeRelease: "Iskedyul Kabanata Paglabas",
    scheduleLatestVideoAsPremiere: "Iskedyul Pinakabago Bidyo bilang Premiere",
    scheduleNotSet: "Iskedyul hindi itakda",
    scheduled: "Naka-iskedyul",
    scheduledReleaseTime: "Naka-iskedyul paglabas oras",
    scheduledReleaseTime_2: "Naka-iskedyul Paglabas Oras",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH tracks dapat maging ng i-type subtitle.",
    searchAiCaptionTargetLanguage: "Maghanap AI caption target wika...",
    searchOrTypeCityCountryE: "Maghanap o i-type lungsod / bansa (e.g. Tokyo, Japan)",
    searchVideoTitleOrZone: "Maghanap bidyo pamagat o zone...",
    searchingChannels: "Naghahanap mga kanal...",
    seasonsFor: "Mga panahon para sa",
    sec: "sec",
    second: "Segundo",
    secondsBeforeEnd: "Mga segundo bago tapusin",
    select916ShortsVideo: "Piliin 9:16 Maiikling Bidyo Bidyo",
    selectASeasonAndVideoFirst: "Piliin isang panahon at bidyo una.",
    selectAValidScheduledBroadcastTime: "Piliin isang balido naka-iskedyul broadcast oras.",
    selectAnImageFilePngJpg: "Piliin isang larawan payl (PNG/JPG/WebP) para sa ang thumbnail.",
    selectAnImageFilePngJpg_2: "Piliin isang larawan payl (PNG/JPG/WebP) para sa thumbnail translation.",
    selectAtLeastOneValidApi: "Piliin hindi bababa sa one balido API pahintulot scope.",
    selectAtLeastOneWebhookEvent: "Piliin hindi bababa sa one webhook kaganapan i-type.",
    selectAudience: "Piliin manonood",
    selectFiles: "Piliin Mga Payl",
    selectHd169VideoFile: "Piliin HD / 16:9 bidyo payl mula sa aparato",
    selectLanguageForThumbnailTranslation: "Piliin wika para sa thumbnail translation",
    selectManually: "Piliin Manu-mano",
    selectMultiPartEpisodes: "Piliin Multi-Part Mga kabanata",
    selectRemovedVideo: "Piliin Inalis Bidyo",
    selectRestEndpoint: "Piliin REST Endpoint",
    selectVideoFile: "Piliin bidyo payl",
    selectVideoFilesToUpload: "Piliin bidyo mga payl sa mag-upload",
    selected: "pinili",
    seriesDeleted: "Serye tinanggal.",
    seriesId: "Serye ID",
    seriesTitleEGAzureHorizon: "Serye pamagat (e.g. Azure Horizon)",
    sessions: "sessions",
    setAsPremiere: "Set as Premiere",
    setTitleVisibilityAndAudienceCompliance: "Itakda pamagat, visibility, at manonood compliance",
    setUpPremiereCountdown: "Set up premiere countdown",
    shareLatestEpisodeAnnouncementsOrGreet: "Ibahagi pinakabago kabanata announcements o greet iyong mga tagahanga...",
    shareStreamLink: "Ibahagi Stream Kawing",
    shortSeriesSynopsis: "Maikli serye synopsis...",
    shortsVertical916: "Maiikling Bidyo (Patayo 9:16)",
    shortsVideoDuration: "Maiikling Bidyo Bidyo Tagal",
    shortsVideoDurationSlider15To: "Maiikling Bidyo bidyo tagal slider 15 sa 180 mga segundo",
    show: "Ipakita",
    showComment: "Ipakita komento",
    showCountdownLiveChatRoomBefore: "Ipakita countdown & mabuhay chat silid bago ang bidyo plays.",
    showDanmaku: "Ipakita danmaku",
    showDislikeCount: "Ipakita dislike bilang",
    showLess: "Ipakita mas kaunti",
    shownWhenAViewerSLanguage: "Ipinapakita kapag isang manonood's wika doesn't ay maaaring isang localized thumbnail.",
    sign: "SIGN",
    signInNow: "Mag-sign sa Ngayon",
    signInToDeleteVideos: "Mag-sign sa sa tanggalin mga bidyo.",
    signInToKurotubeStudio: "Mag-sign sa sa Istudio ng KuroTube",
    signInToManageUploadQueues: "Mag-sign sa sa pamahalaan mag-upload queues, bidyo nilalaman, retention analytics, at kanal Premieres.",
    signInToSubmitAnAppeal: "Mag-sign sa sa submit isang apela.",
    signLanguageInterpreterPip: "Mag-sign Wika Interpreter (PiP)",
    signLanguageTracksMustBeOf: "Mag-sign Wika tracks dapat maging ng i-type bidyo.",
    someTracksFailedToUpload: "Ilang tracks nabigo sa mag-upload.",
    splitEpisodeSegmentsSoViewersCan: "Split kabanata segments so mga manonood maaari jump sa susi moments",
    standardDubbingAudio: "Pamantayan Dubbing / Tunog",
    standardKurotubeLicense: "Pamantayan KuroTube Lisensya",
    standardSubtitles: "Pamantayan Mga subtitle",
    standardVideoVersion: "Pamantayan Bidyo Bersyon",
    start: "Simulan",
    startSeconds: "Simulan (mga segundo)",
    startPart: "Simulan Part",
    startTimeForChapter: "Simulan oras para sa kabanata",
    stop: "Ihinto",
    stopPracticeMode: "Ihinto practice modalidad",
    stopShortsRecording: "Ihinto Maiikling Bidyo nag-record",
    storageUsed: "Imbakan ginamit:",
    studioComplianceQuality: "Istudio Compliance & Kalidad",
    studyFriendly: "Study Friendly",
    studyFriendly_2: "Study-Friendly",
    submitModerationAppeal: "Submit Moderation Apela",
    subtitleFileIsEmpty: "Subtitle payl ay walang laman.",
    subtitleLabel: "Subtitle label",
    subtitleLabelAutoFilledByLanguage: "Subtitle label (awtomatiko-filled ng wika)",
    subtitleLanguage: "Subtitle wika",
    subtitlesVttSrtAssAiCaptions: "Mga subtitle (VTT / SRT / ASS) & AI Mga caption",
    subtitlesAudio: "Mga subtitle & Tunog",
    subtitlesLyricsAudioVideo: "Mga subtitle, Lyrics, Tunog & Bidyo",
    suchAsPaidProductPlacementSponsorships: "tulad ng maaari bayad product placement, sponsorships, o endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Synced Lyrics & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Pindutin Mag-upload sa itaas sa piliin isang bidyo at kumpleto nito nag-publish mga detalye.",
    targetAiSubtitleLanguage: "Target AI subtitle wika",
    tellViewersAboutYourVideoTimestamps: "Sabihin mga manonood tungkol iyong bidyo, timestamps, credits, o #mga i-tag",
    testNewUploadEvent: "Pagsubok bago_mag-upload Kaganapan",
    testThumbnailsTitlesWithStatisticalSignificance: "Pagsubok thumbnails & mga pamagat kasama ang statistical significance",
    testTitlesAndThumbnails: "Pagsubok mga pamagat at thumbnails",
    theVideoOwnerDisabledClipCreation: "Ang bidyo maaari-ari hindi pinagana clip creation para sa ito bidyo.",
    thereAreNoActiveWarningsOr: "Doon ay hindi aktibo mga babala o moderation sanctions naka-sa iyong akawnt.",
    thumbnailSubtitles: "Thumbnail & Mga subtitle",
    thumbnailBUrlData: "Thumbnail B URL / datos",
    thumbnailCUrlData: "Thumbnail C URL / datos",
    thumbnailTranslations: "Thumbnail Translations",
    thumbnailVariantC: "Thumbnail Variant C",
    time: "Oras:",
    timestampSeconds: "Timestamp (Mga segundo)",
    titleEGFrierenSawanoHiroyuki: "Pamagat (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Pamagat & Thumbnail Isang/B Experiment",
    titleThumbnailABExperiments: "Pamagat & Thumbnail Isang/B Experiments",
    titleThumbnailRolledBackToBaseline: "Pamagat & thumbnail rolled bumalik sa baseline.",
    titleThumbnailOrTrackListChanged: "Pamagat, thumbnail, o track listahan binago mula noong ang huli QA i-iulat. Re-run QA bago nag-publish sa panatilihin mga resulta accurate.",
    to: "sa",
    toHelpViewersDiscoverYourVideo: "sa tulong mga manonood tuklasin iyong bidyo.",
    topicBroadcastNote: "Paksa / Broadcast Tala",
    totalCalls: "Kabuuan Calls",
    totalDuration: "Kabuuan Tagal:",
    totalViews: "kabuuang mga tingnan",
    trackRemoved: "Track inalis",
    trackVersionHistory: "Track Bersyon Kasaysayan",
    unlisted: "hindi nakalista",
    unlisted_2: "Hindi Nakalista",
    unpin: "Unpin",
    unsupportedVideoFormat: "Unsupported bidyo format.",
    upcomingEpisodeTitle: "Papalapit Kabanata Pamagat",
    upload: "Mag-upload",
    upload1OrMultipleAudioDubs: "Mag-upload 1 o Multiple Tunog Dubs",
    upload1OrMultipleVideoDub: "Mag-upload 1 o Multiple Bidyo Dub Tracks",
    upload1OrMultipleVttSrt: "Mag-upload 1 o Multiple VTT / SRT / ASS Mga Payl",
    uploadFailed: "Mag-upload nabigo",
    uploadFormat: "Mag-upload Format",
    uploadFromGallery: "Mag-upload mula sa gallery",
    uploadNow: "Mag-upload Ngayon",
    uploadSequentialAnimeTutorialEpisodes: "Mag-upload sequential anime / tutorial mga kabanata",
    uploadVideosViaTheUploadTab: "Mag-upload mga bidyo sa pamamagitan ng ang Mag-upload tab sa pamahalaan mga detalye, mga subtitle, at paglabas mga iskedyul dito.",
    uploadingDetails: "Nag-mag-upload mga detalye...",
    uploadingVideo: "Nag-mag-upload bidyo...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Mga Mag-upload ay awtomatikong naka-pause dahil \"Mag-upload sa ibabaw Wi-Fi lang\" modalidad ay aktibo.",
    uploadsAreSplitInto256Kb: "Mga Mag-upload ay split sa 256 KB chunks so sila maaari safely ipagpatuloy if disconnected. Thumbnail candidates at seek sprites ay extracted direkta sa-aparato bago pagbubukas ang Magdagdag mga detalye screen.",
    usage: "Usage:",
    useTheEditButtonOnEach: "Gamitin ang i-edit pindutan naka-sa bawat bidyo sa pamahalaan Visibility, Manonood COPPA, pamagat @kanal mentions, Maaari bayad Promotions, Timeline Chapters, AI Mga subtitle, at Tapusin Screens.",
    useTheSliderOrLeftRight: "Gamitin ang slider o kaliwa/tama arrow mga susi naka-sa isang marker sa shift mga segundo.",
    userIsNotAuthenticated: "Tagagamit ay hindi authenticated.",
    userNotFound: "Tagagamit hindi natagpuan.",
    variantBThumbnail: "Variant B Thumbnail",
    variantBTitleMax2Title: "Variant B Pamagat (Max 2 pamagat variants kabuuang)",
    versionHistory: "Bersyon Kasaysayan",
    viaInviteLinkOnly: "Via anyayahan kawing lang",
    videoCards: "Bidyo Mga kard",
    videoChapters: "Bidyo Chapters",
    videoDeleted: "Bidyo tinanggal",
    videoDescriptionUpTo10000Characters: "Bidyo paglalarawan hanggang sa 10000 characters",
    videoDetailsUploadedSaved: "Bidyo mga detalye na-pag-mag-upload & nai-i-save",
    videoDubbingTrackLanguageVersion: "Bidyo Dubbing Track / Wika Bersyon",
    videoDubbingTrackLanguage: "Bidyo dubbing track wika",
    videoDubbingTracks: "Bidyo Dubbing Tracks",
    videoFrameOptions: "Bidyo Frame Mga opsyon",
    videoFrameSampling: "Bidyo Frame Sampling",
    videoLocation: "Bidyo Lokasyon",
    videoMoodVibeMoodDiscovery: "Bidyo Mood / Vibe (Mood Discovery)",
    videoMoodSpoilerProtectionAiLanguage: "Bidyo Mood, Spoiler Protection, AI, Wika & Mga i-tag",
    videoNotFound: "Bidyo hindi natagpuan.",
    videoPassedAllPreFlightQa: "Bidyo passed lahat Pre-Flight QA checks!",
    videoPreview: "Bidyo Preview",
    videoReadyCompleteDetailsBeforePublishing: "Bidyo handa! Kumpleto mga detalye bago nag-publish.",
    videoRemoval: "Bidyo Removal",
    videoSyncOffsetMilliseconds: "Bidyo i-sync offset milliseconds",
    videoTagsCommaSeparatedMax20: "Bidyo Mga i-tag (Comma-separated, max 20)",
    videoTitleIsRequired: "Bidyo pamagat ay kinakailangan.",
    videoTitleMustBe100Characters: "Bidyo pamagat dapat maging 100 characters o fewer.",
    videoTrackLabel: "Bidyo track label",
    videosCommentsCommunityPosts: "mga bidyo, mga komento & komunidad mga paskil",
    viewAll: "Tingnan lahat",
    viewerClipping: "Manonood Clipping",
    viewerSuggestions: "Manonood Mga mungkahi",
    viewers: "mga manonood",
    views: "mga tingnan",
    visibility: "Visibility",
    warningHistoryAppealStatus: "Babala Kasaysayan & Apela Katayuan",
    warnings: "Warnings",
    webhookCreatedCopyYourHmacSigning: "Webhook nilikha. Kopyahin iyong HMAC signing secret ngayon.",
    webhookDeliveryLogNotFound: "Webhook paghahatid log hindi natagpuan.",
    webhookDeliveryLogsMax5Retries: "Webhook Paghahatid Logs (Max 5 Retries + Patay Liham)",
    webhookEnabled: "Webhook pinagana.",
    webhookEndpointUrl: "Webhook Endpoint URL",
    webhookEndpointUrlIsInvalidOr: "Webhook endpoint URL ay hindi balido o naka-i-block.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC Signing Secret (Ipinapakita Kapag Lang)",
    webhookName: "Webhook Pangalan",
    webhookNameEGDiscordRelay: "Webhook pangalan (e.g. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook pangalan hindi maaari maging walang laman.",
    webhookNotFound: "Webhook hindi natagpuan.",
    webhookRevoked: "Webhook revoked.",
    webhookSigningSecretRotated: "Webhook signing secret rotated.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT stored sa blob.",
    whatAreYouWorkingOnShare: "Ano ay ikaw gumagana naka-sa? Ibahagi mga clip, mga poll, o iyong pinakabago paglabas...",
    winningVariantAppliedToVideo: "Winning variant applied sa bidyo!",
    writeAClearRejectionReasonFor: "Isulat isang i-malinaw rejection reason para sa ang contributor...",
    writeAMessageOrAttachA: "Isulat isang mensahe o attach isang larawan/bidyo una.",
    writeFullEpisodeSynopsisKeyChapter: "Isulat puno kabanata synopsis, susi kabanata timestamps, musika credits, reference mga kawing, o @banggitin collaborator mga kanal...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Paghahatid: <kaganapan_id> (gamitin bilang idempotency susi)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Pinakamataas requests per minuto para sa ang API susi",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Remaining quota sa ang aktibo bintana",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-I-reset: Epoch mga segundo kapag ang quota resets",
    xRayCardCategory: "X-Ray kard kategorya",
    xRayCardEditedPublished: "X-Ray Kard na-edit & nai-i-publish.",
    xRayCardUpdated: "X-Ray kard na-i-update.",
    xRayInfoCards: "X-Ray Impormasyon Mga kard",
    xRayInfoCardsCommunitySuggestions: "X-Ray Impormasyon Mga kard & Komunidad Mga mungkahi",
    xRayPublishStatus: "X-Ray publish status",
    xRaySuggestionEditedPublished: "X-Ray mungkahi na-edit & nai-i-publish.",
    xRaySuggestions: "X-Ray Suggestions",
    yesItIsMadeForKids: "Oo, ito ay made para sa mga bata",
    youCanChoose1ImageFor: "Ikaw maaari piliin 1 larawan para sa ang pinili wika, o piliin multiple mga payl named ",
    youDoNotHaveAnySeries: "Ikaw gawin hindi ay maaaring anumang serye pa. Gumawa iyong una serye sa itaas!",
    youDoNotHavePermissionTo: "Ikaw gawin hindi ay maaaring pahintulot sa tanggalin ito bidyo.",
    youDoNotHavePermissionTo_2: "Ikaw gawin hindi ay maaaring pahintulot sa i-edit ito bidyo.",
    yourAccountIsSuspendedBanned: "Iyong Akawnt ay Suspended (Banned)",
    zone: "Zone:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " mga akawnt sa pamahalaan demo seeder, moderation, tagagamit feedback, at seguridad.",
    demoBadgeOnCards: "\"DEMO\" Badge naka-sa Mga kard",
    demoBadgeShown: "\"DEMO\" badge shown.",
    demoFiles: "/demo/ Mga Payl",
    accessDeniedAdminOnly: "Pag-access Tinanggihan • Admin Lang",
    accountAppeal: "Akawnt Apela",
    accountBanLifted: "Akawnt ban lifted.",
    actionReasonNoteForWarningBan: "Aksyon reason tala (para sa babala / ban)...",
    active: "Aktibo",
    actor: "Aktor:",
    addHomeBanner: "Magdagdag Tahanan Banner",
    addShopItemVirtualCoins: "Magdagdag Tindahan Item (Virtual Mga Coins)",
    adminConsole: "Admin Console",
    adminPermissionRequired: "Admin Pahintulot Kinakailangan",
    allDemoDocuments: "Lahat demo mga dokumento",
    andThe: "at ang",
    appealApprovedAccountContentRestored: "Apela inaprubahan & akawnt/nilalaman restored.",
    appealRejected: "Apela tinanggihan.",
    approve: "Approve",
    approvedByAdmin: "Inaprubahan ng admin",
    auto: "Awtomatiko",
    avatarFrame: "Avatar Frame",
    badgeEGNew: "Badge (e.g. Bago)",
    badgeLabel: "Badge Label",
    banAccount: "Ban Akawnt",
    banned: "BANNED",
    bannerDeleted: "Banner tinanggal.",
    banners: "Banners",
    bannersList: "Banners Listahan",
    browser: "Browser:",
    coinPrice: "Coin Presyo",
    coinReward: "Coin Gantimpala",
    coinShopItemAdded: "Coin Tindahan item nadagdag!",
    coins: "Coins",
    consumableItem: "Consumable Item",
    cosmeticItemName: "Cosmetic item pangalan...",
    create5FeaturedCreatorChannelsKagero: "Gumawa 5 itinampok tagalikha mga kanal (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 original mga bidyo (360p–4K, 24–240 FPS), 12 Maiikling Bidyo, opsyonal dubbing, VTT mga subtitle, chapters & danmaku.",
    createSeasonalEvent: "Gumawa Seasonal Kaganapan",
    daily: "Araw",
    dailyCheckIn: "Araw pag-suriin-sa",
    danmakuStyle: "Danmaku Style",
    deleteText: "Tanggalin",
    deleteAll: "Tanggalin Lahat",
    deleteAllDemo: "Tanggalin lahat demo",
    deleteAllDemoData: "Tanggalin Lahat Demo Datos?",
    deleteDemo: "Tanggalin DEMO",
    demoChannels: "Demo Mga kanal",
    demoDataGenerationCancelled: "Demo datos generation cancelled.",
    demoDataStatus: "Demo Datos Katayuan",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, mabilis mag-upload, moderation, feedback & seguridad.",
    demoVideos: "demo mga bidyo",
    description: "Paglalarawan",
    device: "Aparato:",
    durationDays: "Tagal (mga araw)",
    eventAccentColor: "Kaganapan accent kulay",
    eventDeleted: "Kaganapan tinanggal.",
    event: "Kaganapan:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Halimbawa: KuroTube Kabanata 1 Teaser",
    excluded: "excluded.",
    expReward: "EXP Gantimpala",
    failedToAddShopItem: "Nabigo sa magdagdag tindahan item.",
    failedToApproveAppeal: "Nabigo sa approve apela.",
    failedToApproveVideo: "Nabigo sa approve bidyo.",
    failedToBanTargetAccount: "Nabigo sa ban target akawnt.",
    failedToDeleteBanner: "Nabigo sa tanggalin banner.",
    failedToDeleteDemoData: "Nabigo sa tanggalin demo datos.",
    failedToDeleteEvent: "Nabigo sa tanggalin kaganapan.",
    failedToDeleteMission: "Nabigo sa tanggalin misyon.",
    failedToDeleteReportTarget: "Nabigo sa tanggalin i-iulat target.",
    failedToDeleteShopItem: "Nabigo sa tanggalin tindahan item.",
    failedToDeleteVideo: "Nabigo sa tanggalin bidyo.",
    failedToDismissReport: "Nabigo sa dismiss i-iulat.",
    failedToHideVideo: "Nabigo sa itago bidyo.",
    failedToPopulateDemoData: "Nabigo sa populate demo datos.",
    failedToRejectAppeal: "Nabigo sa reject apela.",
    failedToSaveBanner: "Nabigo sa i-save banner.",
    failedToSaveEvent: "Nabigo sa i-save kaganapan.",
    failedToSaveMission: "Nabigo sa i-save misyon.",
    failedToSendWarning: "Nabigo sa ipadala babala.",
    failedToUpdateBadgeSetting: "Nabigo sa i-update badge setting.",
    failedToUpdateBannerStatus: "Nabigo sa i-update banner katayuan.",
    failedToUpdateEventStatus: "Nabigo sa i-update kaganapan katayuan.",
    failedToUpdateFeedbackStatus: "Nabigo sa i-update feedback katayuan.",
    failedToUpdateItemStatus: "Nabigo sa i-update item katayuan.",
    failedToUpdateMissionStatus: "Nabigo sa i-update misyon katayuan.",
    failedToUpdateUserBanStatus: "Nabigo sa i-update tagagamit ban katayuan.",
    failedToUploadVideo: "Nabigo sa mag-upload bidyo.",
    featured: "Itinampok",
    featuredContentCuratedByKurotubeAdmins: "Itinampok nilalaman curated ng KuroTube mga admin.",
    feedback: "Feedback",
    feedbackBugReportsInbox: "Feedback & Bug Reports Inbox",
    feedbackScreenshotAttachment: "Feedback screenshot attachment",
    fillDemoData: "Fill demo datos",
    folderWillBeDeletedYourReal: "folder ay maging tinanggal. Iyong tunay mga bidyo manatili ligtas.",
    followChannel: "Sundan Kanal",
    hide: "Itago",
    highlightTitle: "Highlight pamagat...",
    home: "Tahanan",
    homeBannerAdded: "Tahanan banner nadagdag.",
    ifEmptyAFrameIsAutomatically: "If walang laman, isang frame ay awtomatikong captured mula sa ang bidyo.",
    imageUrlOptional: "Larawan URL (opsyonal)",
    items: "Items",
    kuroOutfit: "Kuro Outfit",
    kurotubeAdminPanel: "KuroTube Admin Panel",
    limitedSeasonalEvents: "Limited Seasonal Mga Kaganapan",
    loadingAnalyticsSummary: "Naglo-load analytics buod...",
    manageMissions: "Pamahalaan Mga misyon",
    markAsShort916: "Mark bilang Maikli (9:16)",
    markAsSpoilerHeavy: "Mark bilang Spoiler-Mabigat",
    markDemoVideosOnTheFeed: "Mark demo mga bidyo naka-sa ang feed.",
    markResolved: "Mark Resolved",
    markReviewed: "Mark Reviewed",
    mediaSize: "Media Laki",
    minLevel: "Min Antas",
    missionDeleted: "Misyon tinanggal.",
    missionTitleEGWatch5: "Misyon pamagat (e.g. Panoorin 5 Anime Mga Bidyo)...",
    moderation: "Moderation",
    newMissionAdded: "Bago misyon nadagdag!",
    noAppealsSubmittedYet: "Hindi appeals submitted pa.",
    noBannersSavedYet: "Hindi banners nai-i-save pa.",
    noMatchingAuditLogEntriesYet: "Hindi tumutugma audit log entries pa.",
    noNonDemoAccountsRegisteredYet: "Hindi non-demo mga akawnt nakarehistro pa.",
    noReportsMatchThisFilter: "Hindi mga ulat tugma ito salain.",
    noSeasonalEventLinkGeneral: "Hindi seasonal kaganapan kawing (Pangkalahatan)",
    noUserFeedbackMatchesTheFilter: "Hindi tagagamit feedback mga tugma ang salain.",
    noVideosInDatabaseYet: "Hindi mga bidyo sa database pa.",
    oneTime: "One-Oras",
    openOnly: "Buksan Lang",
    openReports: "Buksan Mga ulat",
    or: "o",
    originalVideoSourcesOfflineFallback: "Original Bidyo Sources & Offline Fallback",
    password: "Password:",
    pending: "nakabinbin",
    phase: "Phase:",
    play: "I-maglaro",
    postComment: "Paskil Komento",
    previewToken: "Preview Token",
    profileTheme: "Propayl Tema",
    publishVideo: "I-publish Bidyo",
    quickInitial1VideoTitleUpload: "Mabilis initial 1 bidyo + pamagat mag-upload bago Istudio Yugto 7.",
    quickUploadAdmin: "Mabilis Mag-upload (Admin)",
    readOnlyChronologicalTrailForSign: "Nabasa-lamang chronological trail para sa mag-sign-ins, 2FA, session revocations, at rate mga limit.",
    realAnalyticsNonDemo: "Tunay Analytics (Non-Demo)",
    realChannels: "Tunay Mga kanal",
    realVideos: "Tunay Mga Bidyo",
    reject: "Reject",
    rejectedByAdmin: "Tinanggihan ng admin",
    reloadAnalytics: "Reload Analytics",
    reportDismissed: "I-iulat dismissed.",
    reportsQueue: "Reports Queue",
    reviewAppeals: "Review Appeals",
    reviewerNote: "Reviewer tala...",
    role: "Role:",
    routeZonesAnime: "Route (/zones/anime)",
    route: "Route:",
    royaltyFreeVideoCatalog: "Royalty-Libre Bidyo Catalog",
    safeToReRunWithoutDuplicates: "Ligtas sa re-run nang wala ang duplicates. Tanggalin demo datos pagkatapos tunay mga bidyo ay na-pag-mag-upload sa Istudio (Yugto 7).",
    saveBanner: "I-save Banner",
    saveMission: "I-save Misyon",
    searchActionUidUsernameOrSummary: "Maghanap aksyon, UID, username, o buod...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Kaganapan Pangalan (e.g. Taglamig Reef Gala)...",
    seasonalEventSaved: "Seasonal kaganapan nai-i-save!",
    security: "Seguridad",
    securityAuditLogImmutable: "Seguridad Audit Log (Immutable)",
    selectAVideoAndEnterA: "Piliin isang bidyo at ilagay isang pamagat una.",
    sender: "Sender:",
    shareVideo: "Ibahagi Bidyo",
    shopItemDeleted: "Tindahan item tinanggal.",
    shortEventDescription: "Maikli kaganapan paglalarawan...",
    shortSubtitle: "Maikli subtitle...",
    shortVideoSummary: "Maikli bidyo buod...",
    showingUserFeedbackSubmittedFromSettings: "Nagpapakita tagagamit feedback submitted mula sa Mga Setting (S12-04) at Sentro ng Tulong.",
    stickerPack: "Sticker Pack",
    subCategory: "Sub-Kategorya",
    switchAccount: "Lumipat Akawnt",
    tagsCommaSeparated: "Mga i-tag (comma separated)",
    target: "Target",
    targetAccountBanned: "Target akawnt banned.",
    targetDeletedTakenDown: "Target tinanggal/taken ibaba.",
    testAccount: "Pagsubok akawnt:",
    thisPageIsOnlyAvailableFor: "Ito pahina ay lang available para sa ",
    thumbnailOptional: "Thumbnail (Opsyonal)",
    toContinue: "sa magpatuloy:",
    toUpdateToTheLatestSeekable: "sa i-update sa ang pinakabago seekable format.",
    total: "kabuuang",
    type: "I-type",
    typeDeleteDemoToConfirm: "I-type Tanggalin DEMO sa kumpirmahin.",
    unban: "Unban",
    until: "hanggang",
    uploadVideo: "Mag-upload Bidyo",
    userModeration: "Tagagamit Moderation",
    usesOfficialRoyaltyFreeHttpsStreaming: "Uses opisyal royalty-libre HTTPS pag-stream sources (Wikimedia Commons, Internet Archive, Blender Pundasyon, Video.js) kasama ang awtomatiko fallback sa lokal mga clip kapag offline.",
    videoApproved: "Bidyo inaprubahan.",
    videoDeleted: "Bidyo tinanggal.",
    videoFileMp4Webm: "Bidyo Payl (MP4/WebM) *",
    videoHidden: "Bidyo nakatago.",
    videoMoodOptional: "Bidyo Mood (Opsyonal)",
    videoTitle: "Bidyo Pamagat *",
    videosShorts: "Mga Bidyo & Maiikling Bidyo",
    videosList: "Mga Bidyo Listahan",
    views: "Mga Tingnan",
    virtualCoinShop: "Virtual Coin Tindahan",
    warn: "Warn",
    warningSentToUser: "Babala naipadala sa tagagamit.",
    warnings: "Warnings:",
    watchMinutes: "Panoorin Mga minuto",
    watchVideos: "Panoorin Mga Bidyo",
    weekly: "Lingguhan",
    zone: "Zone",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Expression Variants)",
    aBExperimentsRequire2To: "Isang/B experiments require 2 sa 3 variants.",
    buttonsButtonRippleEffect: "Mga pindutan (Pindutan & Ripple Effect):",
    closeDrawer: "Isara drawer",
    closeDrawer_2: "Isara Drawer",
    closeReactionDuet: "Isara Reaksyon Duet",
    closeVoting: "Isara Pagboto",
    dangerButtonClicked: "Danger pindutan pinindot!",
    ghostButtonClicked: "Ghost pindutan pinindot!",
    iconbuttonClicked: "IconButton clicked",
    localAccountVerificationEmailUseThe: "Lokal akawnt beripikasyon email. Gamitin ang token o pindutan sa ibaba sa magpatuloy.",
    maximum2TitleVariants: "Pinakamataas 2 pamagat variants.",
    maximum3ThumbnailVariants: "Pinakamataas 3 thumbnail variants.",
    openAdminPanel: "Buksan Admin Panel",
    openAnyVideoAndTapThe: "Buksan anumang bidyo at pindutin ang Mag-aral pindutan sa ibaba ang manlalaro sa capture mga salita mula sa mga subtitle.",
    openAnyVideoPlayerToCreate: "Buksan anumang bidyo manlalaro sa gumawa Markdown timestamp mga tala o kulay bookmarks naka-sa ang seek bar.",
    openSlideDrawerDemo: "Buksan Slide Drawer Demo",
    openVoting: "Buksan Pagboto",
    outlineButtonClicked: "Outline pindutan pinindot!",
    primaryButtonClicked: "Primary pindutan pinindot!",
    secondaryButtonClicked: "Secondary pindutan pinindot!",
    toggle: "toggle",
    toggleAllIcons: "toggle Lahat Mga Aykon",
    uploadedSintel1080pBlenderOpenMovie: "Na-pag-mag-upload: Sintel 1080p Blender Buksan Pelikula Review!",
  },
  routes: {
    applicationError: "Aplikasyon Kamalian",
    failedToLoadAdminPanel: "Nabigo sa I-load Admin Panel",
    failedToLoadChannel: "Nabigo sa I-load Kanal",
    failedToLoadCircleDetails: "Nabigo sa I-load Bilog Mga Detalye",
    failedToLoadClipDetails: "Nabigo sa I-load Clip Mga Detalye",
    failedToLoadClips: "Nabigo sa I-load Mga clip",
    failedToLoadCommunityCircles: "Nabigo sa I-load Komunidad Circles",
    failedToLoadCommunityGuidelines: "Nabigo sa I-load Komunidad Mga Alituntunin",
    failedToLoadContributionsHub: "Nabigo sa I-load Contributions Hub",
    failedToLoadConversation: "Nabigo sa I-load Conversation",
    failedToLoadDataInspector: "Nabigo sa I-load Datos Inspector",
    failedToLoadDevMailbox: "Nabigo sa I-load Dev Mailbox",
    failedToLoadDigitalWellbeing: "Nabigo sa I-load Digital Wellbeing",
    failedToLoadDownloads: "Nabigo sa I-load Mga i-download",
    failedToLoadEmbedPlayer: "Nabigo sa I-load Embed Manlalaro",
    failedToLoadFollowing: "Nabigo sa I-load Sinusundan",
    failedToLoadHelpCenter: "Nabigo sa I-load Sentro ng Tulong",
    failedToLoadHelpTopic: "Nabigo sa I-load Tulong Paksa",
    failedToLoadHistory: "Nabigo sa I-load Kasaysayan",
    failedToLoadHome: "Nabigo sa I-load Tahanan",
    failedToLoadKuroReward: "Nabigo sa I-load Gantimpala ni Kuro",
    failedToLoadKuroShop: "Nabigo sa I-load Tindahan ni Kuro",
    failedToLoadKurotubeStudio: "Nabigo sa I-load Istudio ng KuroTube",
    failedToLoadKurowrapped: "Nabigo sa I-load KuroWrapped",
    failedToLoadLikedVideos: "Nabigo sa I-load Mga Nagustuhang Bidyo",
    failedToLoadMessages: "Nabigo sa I-load Mga Mensahe",
    failedToLoadMyNotes: "Nabigo sa I-load Aking Mga Tala",
    failedToLoadNotifications: "Nabigo sa I-load Mga Abiso",
    failedToLoadOnThisDay: "Nabigo sa I-load Naka-sa Ito Araw Memories",
    failedToLoadPasswordRecovery: "Nabigo sa I-load Password Recovery",
    failedToLoadPasswordReset: "Nabigo sa I-load Password I-reset",
    failedToLoadPlaylists: "Nabigo sa I-load Mga Listahan ng Pagtugtog",
    failedToLoadPrivacyPolicy: "Nabigo sa I-load ang Privacy Patakaran",
    failedToLoadPrivateVault: "Nabigo sa I-load Pribado Vault",
    failedToLoadProfile: "Nabigo sa I-load Propayl",
    failedToLoadRegistrationPage: "Nabigo sa I-load Registration Pahina",
    failedToLoadReleaseSchedule: "Nabigo sa I-load Paglabas Iskedyul",
    failedToLoadSearchResults: "Nabigo sa I-load Maghanap Mga resulta",
    failedToLoadSeriesDetails: "Nabigo sa I-load Serye Mga Detalye",
    failedToLoadSeriesHub: "Nabigo sa I-load Serye Hub",
    failedToLoadSettings: "Nabigo sa I-load Mga Setting",
    failedToLoadShorts: "Nabigo sa I-load Maiikling Bidyo",
    failedToLoadSignInPage: "Nabigo sa I-load Mag-sign sa Pahina",
    failedToLoadSplitView: "Nabigo sa I-load Split Tingnan",
    failedToLoadStudyMode: "Nabigo sa I-load Mag-aral Modalidad",
    failedToLoadStyleGuide: "Nabigo sa I-load Gabay sa Estilo",
    failedToLoadTermsOfService: "Nabigo sa I-load Mga Tuntunin ng Service",
    failedToLoadTopic: "Nabigo sa I-load Paksa",
    failedToLoadVideoPlayer: "Nabigo sa I-load Manlalaro ng Bidyo",
    failedToLoadVirtualCoinAccount: "Nabigo sa I-load Virtual Coin Akawnt",
    failedToLoadWatchLater: "Nabigo sa I-load Panoorin Mamaya",
    failedToLoadZones: "Nabigo sa I-load Zones",
    pageNotFound: "Hindi Nahanap ang Pahina",
  },
  gamification: {
    msg_1StreakShield: " (+1 Streak Shield)",
    streakFreezeActive: " (Streak Freeze aktibo!)",
    buy: "+ Buy",
    buyMore: "+ Buy Higit Pa",
    msg_1StreakFreezeCrystal: "+1 Streak Freeze Crystal",
    avatarFrame: "+Avatar Frame",
    msg_1DayMissed1StreakFreeze: "1 araw missed — 1 Streak Freeze ay awtomatiko-protektahan iyong streak ngayon.",
    accountIsInactiveOrRestricted: "Akawnt ay hindi aktibo o pinaghigpitan.",
    activeBoostsNone: "Aktibo boosts: Wala",
    activity: "Aktibidad",
    allLevels: "Lahat Mga antas",
    alreadyCheckedInToday: "Na nasuri sa ngayon.",
    angry: "Galit",
    autoArmed: "Awtomatiko-Armed",
    avatarPreview: "Avatar Preview",
    awesome: "Astig!",
    badgeUnlocked: "Badge UNLOCKED!",
    best: "Pinakamahusay",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan Frame",
    buy_2: "Buy",
    buyNow: "Buy Ngayon",
    cancelChangeMethod: "Kanselahin & Baguhin Method",
    categorySpotlight: "Kategorya Spotlight",
    checkStatusSimulatePaymentSuccess: "Pag-check-in Katayuan / Simulate Pagbabayad Tagumpay",
    checkInFailed: "pag-suriin-sa nabigo",
    checkedInToday: "Nasuri Sa Ngayon",
    claim: "Claim",
    claimed: "Claimed",
    claiming: "Claiming...",
    closeBadgeDetails: "Isara badge mga detalye",
    closeCelebration: "Isara pagdiriwang",
    closeDialog: "Isara dialog",
    closePreview: "Isara preview",
    coinsDayCap: "Mga Coins/Araw Cap",
    common: "Karaniwan",
    completeTargetToUnlock: "Kumpleto Target sa Unlock",
    copied: "Copied!",
    current: "Kasalukuyan",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Araw Pag-check-in",
    dailyCoinCap: "Araw Coin Cap",
    date: "Petsa",
    detail: "Detalye",
    downloadQr: "I-pag-i-download QR",
    epic: "Epic",
    equip: "Equip",
    equipNow: "Equip Ngayon",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic na-i-update!",
    excited: "Nasasabik",
    failedToClaimMission: "Nabigo sa claim misyon",
    failedToEquipItem: "Nabigo sa equip item",
    failedToUpdateProfileShowcase: "Nabigo sa i-update propayl showcase",
    failedToUseItem: "Nabigo sa gamitin item",
    filterMonth: "Salain buwan",
    fireShot: "Fire Shot",
    frame: "Frame",
    framePreview: "Frame Preview",
    happy: "Masaya",
    instantQrisAllEWallets: "Instant QRIS (Lahat E-Mga wallet)",
    insufficientVirtualCoinsBalance: "Insufficient Virtual Mga Coins balanse.",
    itemIsNotAvailableInThe: "Item ay hindi available sa ang tindahan.",
    itemNotOwnedInInventory: "Item hindi owned sa inventory.",
    jealous: "Jealous",
    kuroInteractive: "Kuro (Interactive)",
    kuroCostume: "Kuro Costume",
    kuroMascot: "Kuro Mascot",
    kuroRewardNavigation: "Gantimpala ni Kuro Navigation",
    kuroShop: "Tindahan ni Kuro",
    kuroShopCategories: "Tindahan ni Kuro Mga Kategorya",
    kuroShopCategoryCarousel: "Tindahan ni Kuro Kategorya Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Pindutin Kuro sa chat!",
    ledger: "Ledger",
    ledgerEntryDetails: "Ledger Entry Mga Detalye",
    legendary: "Legendary",
    levelUp: "Antas ITAAS!",
    levels06Roadmap: "Levels 0–6 Roadmap",
    limited: "Limited",
    limitedEvent: "LIMITED Kaganapan",
    list: "Listahan",
    locked: "Locked",
    love: "Pagmamahal",
    maxLevel: "Max Antas",
    minimize: "Minimize",
    missed2DaysCheckInRestarts: "Missed 2+ mga araw — pag-suriin-sa restarts mula sa Araw 1.",
    missionNotFound: "Misyon hindi natagpuan.",
    missionProgressHasNotReachedThe: "Misyon pag-unlad ay maaaring hindi reached ang target pa.",
    missionRewardHasAlreadyBeenClaimed: "Misyon gantimpala ay maaaring na naging claimed para sa ito period.",
    mood: "Mood",
    needCoins: "Kailangan Mga Coins",
    newPerksUnlocked: "Bago Perks Unlocked:",
    nextItem: "Susunod item",
    noActiveMissions: "Hindi Aktibo Mga misyon",
    noBadgesInThisCategory: "Hindi Mga badge sa Ito Kategorya",
    noMatchingOutfitsOrItemsFound: "Hindi tumutugma outfits o mga item natagpuan.",
    noPublicCatalogVideosFoundYet: "Hindi pampubliko catalog mga bidyo natagpuan pa.",
    noUnlockedBadgesYet: "Hindi Unlocked Mga badge Pa",
    notOwned0x: "Hindi owned (0x)",
    on: "Naka-sa",
    onlyAdminsCanDeleteCatalogItems: "Lang Mga admin maaari tanggalin catalog mga item.",
    onlyAdminsCanManageSeasonalEvents: "Lang Mga admin maaari pamahalaan seasonal mga kaganapan.",
    onlyAdminsCanModifyMissions: "Lang Mga admin maaari modify mga misyon.",
    onlyAdminsCanModifyShopItems: "Lang Mga admin maaari modify tindahan mga item.",
    openKuroBuddy: "Buksan Kuro Buddy",
    outOfStockPurchaseOneFirst: "Out ng stock. Pagbili one una sa ang Tindahan ni Kuro.",
    owned: "Owned",
    pet: "Pet",
    pinned: "Pinned",
    pressFireShotToPreviewLive: "Pindutin \"Apoy Shot\" sa preview mabuhay flying danmaku",
    previewOnProfileCardBackdrop: "Preview naka-sa propayl kard backdrop",
    previousItem: "Nakaraan item",
    progress: "Pag-unlad",
    purchaseFailed: "Pagbili nabigo",
    rare: "Bihira",
    readyToday: "Handa Ngayon",
    recommend: "Recommend",
    removeFromShowcase: "Alisin mula sa Showcase",
    rest: "Rest",
    rewardsOutfits: "Mga Gantimpala & Outfits",
    sad: "Malungkot",
    scared: "Scared",
    searchLedger: "Maghanap ledger...",
    searchOutfitsFramesDanmakuStickers: "Maghanap outfits, frames, danmaku, mga sticker...",
    selectKuroMood: "Piliin Kuro Mood:",
    serverVerified: "Server Na-i-verify",
    shopItemNotFound: "Tindahan item hindi natagpuan.",
    showAll: "Ipakita Lahat",
    showAllBadges: "Ipakita Lahat Mga badge",
    signInIsRequired: "Mag-sign sa ay kinakailangan.",
    signInToEarnLevel06: "Mag-sign sa sa earn Antas 0–6 EXP, Araw Pag-check-in mga streak, mga misyon, at 34 illustrated mga badge.",
    signInToEquipItems: "Mag-sign sa sa equip mga item.",
    signInToPreviewAndUnlock: "Mag-sign sa sa preview at unlock Kuro outfits, avatar frames, propayl mga tema, at utility mga item kasama ang Virtual Mga Coins.",
    signInToTrackYourVirtual: "Mag-sign sa sa track iyong Virtual Coin & EXP balanse.",
    signInWithAnActiveAccount: "Mag-sign sa kasama ang isang aktibo akawnt sa claim mga misyon.",
    signInWithAnActiveAccount_2: "Mag-sign sa kasama ang isang aktibo akawnt sa perform araw pag-suriin-sa.",
    signInWithAnActiveAccount_3: "Mag-sign sa kasama ang isang aktibo akawnt sa tindahan.",
    signInWithAnActiveAccount_4: "Mag-sign sa kasama ang isang aktibo akawnt sa gamitin utility mga item.",
    sort: "Ayusin:",
    statusUnlocked: "Status: Unlocked!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak Freeze Crystal works awtomatikong sa protektahan iyong streak if ikaw miss 1 araw.",
    streakFreezeCrystals: "Streak Freeze Crystals",
    supportedByAllEWalletsMobile: "Supported ng Lahat E-Mga wallet & Mobile Banking",
    table: "Talahanayan",
    tapKuroToSeeReactions: "Pindutin Kuro sa makita mga reaksyon!",
    tapKuro: "Pindutin Kuro!",
    tapLevel: "Pindutin antas",
    tapTakoOrPickAnExpression: "Pindutin Tako o piliin isang expression sa ibaba!",
    theme: "Tema",
    thisSeasonalEditionItemIsNo: "Ito seasonal edition item ay hindi longer aktibo.",
    tickle: "Tickle",
    timestamp: "Timestamp",
    toggleKuroBuddyPanel: "toggle Kuro Buddy panel",
    totalPayment: "Kabuuan Pagbabayad",
    tryText: "Try",
    trySelectingAnotherMissionFilter: "Subukan selecting isa pa misyon salain.",
    unlockThisBadgeFirstToShowcase: "Unlock ito badge una sa showcase ito.",
    unlocked: "Unlocked",
    upcoming: "Papalapit",
    use: "Gamitin",
    utilityItemNotFound: "Utility item hindi natagpuan.",
    validFor: "Balido para sa:",
    verifiedLedgerEntries: "na-i-verify ledger entries",
    verifyingBankIndonesiaQris: "Verifying Bank Indonesia QRIS...",
    viewEventMissions: "Tingnan Kaganapan Mga misyon",
    virtualCoins: "Virtual Coins",
    watchVideosPostCommentsOrCheck: "Panoorin mga bidyo, paskil mga komento, o suriin sa araw sa unlock iyong una mga badge.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro ay kumukuha isang 5-minuto nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "Ikaw na sarili ito cosmetic item.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Lokal)",
    accountCreatedPleasePersonalizeYourProfile: "Akawnt nilikha! Paki personalize iyong propayl.",
    accountEmailAddress: "Akawnt Email Tirahan",
    accountNotFoundToComplete2fa: "Akawnt hindi natagpuan sa kumpleto 2FA beripikasyon.",
    addAnotherAccount: "Magdagdag Isa pa Akawnt",
    alreadyHaveAnAccount: "Na ay maaaring isang akawnt?",
    anErrorOccurredWhileProcessingThe: "Isang kamalian nangyari habang pinoproseso ang request.",
    and: "at",
    animeFanContentCreatorOnKurotube: "Anime tagahanga & nilalaman tagalikha naka-sa KuroTube!",
    appTheme: "Aplikasyon Tema",
    appearanceLanguage: "Appearance & Wika",
    available: "Available",
    backToSignIn: "Bumalik sa Mag-sign sa",
    becauseKurotubeRunsOnALocal: "Dahil KuroTube runs naka-sa isang lokal Yugto 2 backend, isang simulated email ay maaaring naging naipadala sa ",
    checkingAvailability: "Checking availability...",
    chooseAGoogleAccount: "Piliin isang Google akawnt",
    chooseAnActiveKurotubeAccount: "Piliin isang aktibo KuroTube akawnt",
    chooseYourProfileAvatar: "Piliin Iyong Propayl Avatar",
    chooseYourVisualThemeAndApp: "Piliin iyong visual tema at aplikasyon wika",
    closeAccountSwitcher: "Isara akawnt switcher",
    closeSignIn: "Isara mag-sign sa",
    confirmNewPassword: "Kumpirmahin Bago Password",
    connecting: "Connecting...",
    continue: "Magpatuloy",
    continueThisAction: "magpatuloy ito aksyon",
    continueToKurotubeWithOneTap: "Magpatuloy sa KuroTube kasama ang one pindutin:",
    continueWatchingAsGuest: "Magpatuloy Panonood bilang Bisita",
    continueWithThisEmail: "Magpatuloy kasama ang ito email",
    createAStrongNewPasswordFor: "Gumawa isang malakas bago password para sa iyong KuroTube akawnt",
    createKurotubeAccount: "Gumawa KuroTube Akawnt",
    createNewAccount: "Gumawa Bago Akawnt",
    creatingAccount: "Lumilikha akawnt...",
    currentPasswordIsIncorrect: "Kasalukuyan password ay incorrect",
    darkTheme: "Madilim Tema",
    dateOfBirthMin13Years: "Petsa ng Birth (Min. 13 mga taon luma)",
    demoAccountsAreForInteractionSimulation: "Demo mga akawnt ay para sa interaction simulation lang at hindi maaari maging ginamit sa mag-sign sa.",
    demoAccountsCannotBeUsedTo: "Demo mga akawnt hindi maaari maging ginamit sa mag-sign sa.",
    devMailboxDevMailbox: "Dev Mailbox (/dev/mailbox)",
    displayName: "Ipakita Pangalan",
    emailAddress: "Email Tirahan",
    emailOrUsername: "Email o username",
    emailOrUsernameNotFound: "Email o username hindi natagpuan",
    enterOneOfYourUnusedSingle: "Ilagay one ng iyong unused single-gamitin recovery codes (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Ilagay ang 6-digit code mula sa iyong authenticator aplikasyon.",
    enterYourEmailOrUsername: "Ilagay iyong email o username...",
    enterYourPassword: "Ilagay iyong password...",
    enterYourRegisteredEmailToReceive: "Ilagay iyong nakarehistro email sa tanggapin isang recovery kawing",
    exampleSakuraHaruka: "Halimbawa: Sakura Haruka",
    failedToResetPassword: "Nabigo sa i-reset password",
    failedToSwitchAccount: "Nabigo sa lumipat akawnt",
    failedToSwitchProfile: "Nabigo sa lumipat propayl",
    fair: "Fair",
    finishEnterHome: "Tapusin & Ilagay Tahanan",
    forgotPassword: "Forgot password?",
    forgotPassword_2: "Forgot Password?",
    googleSignInFailedPleaseTry: "Google mag-sign-sa nabigo. Paki subukan muli.",
    hidePassword: "Itago password",
    iAgreeToKurotube: "I agree sa KuroTube",
    invalidAuthenticatorCode: "Hindi Balido authenticator code.",
    invalidEmailAddressFormat: "Hindi Balido email tirahan format",
    invalidOrAlreadyUsedRecoveryCode: "Hindi Balido o na ginamit recovery code.",
    joinTheLargestCommunityOfAnime: "Sumali ang largest komunidad ng anime mga tagalikha at mga manonood",
    kidsProfile: "Mga bata Propayl",
    kurotubeUsersMustBeAtLeast: "KuroTube mga tagagamit dapat maging hindi bababa sa 13 mga taon luma.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube ay tailor bidyo mga rekomendasyon naka-sa iyong tahanan feed",
    lightTheme: "Maliwanag Tema",
    minimum8Characters: "Pinakamababa 8 characters...",
    mustBeSignedIn: "Dapat maging signed sa",
    mustBeSignedInToChange: "Dapat maging signed sa sa baguhin password",
    mustBeSignedInToUpdate: "Dapat maging signed sa sa i-update propayl",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Bago Password",
    newPasswordMustBeAtLeast: "Bago password dapat maging hindi bababa sa 8 characters",
    newToKurotubeCommunity: "Bago sa KuroTube Komunidad?",
    noSavedAccountsYetSignIn: "Hindi nai-i-save mga akawnt pa. Mag-sign sa sa magdagdag isang akawnt.",
    openDevMailbox: "Buksan Dev Mailbox",
    or: "O",
    password: "Password",
    passwordConfirmationDoesNotMatch: "Password confirmation gumagawa hindi tugma",
    passwordMustBeAtLeast8: "Password dapat maging hindi bababa sa 8 characters",
    passwordResetLinkSentToDev: "Password i-reset kawing naipadala sa /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Password i-reset token ay hindi balido o expired.",
    passwordStrength: "Password strength:",
    passwordUpdatedPleaseSignIn: "Password na-i-update! Paki mag-sign sa.",
    pickAFavoritePresetCharacterOr: "Piliin isang paborito preset character o mag-upload iyong sarili larawan",
    pleaseEnterAValidEmailAddress: "Paki ilagay isang balido email tirahan",
    pleaseEnterYourDateOfBirth: "Paki ilagay iyong petsa ng birth (Panahon Patakaran)",
    pleaseEnterYourDisplayName: "Paki ilagay iyong ipakita pangalan",
    pleaseEnterYourKurotubeAccountDetails: "Paki ilagay iyong KuroTube akawnt mga detalye.",
    pleaseEnterYourKurotubeEmailOr: "Paki ilagay iyong KuroTube email o username",
    pleaseEnterYourPassword: "Paki ilagay iyong password",
    primaryLanguage: "Primary Wika",
    profileNotFound: "Propayl hindi natagpuan",
    quickSignInAsNakamaGoogle: "Mabilis Mag-sign sa bilang Nakama Google",
    recovery: "Recovery",
    recoveryLinkSent: "Recovery Kawing Naipadala!",
    registrationFailedPleaseTryAgain: "Registration nabigo. Paki subukan muli.",
    rememberMe: "Remember me",
    repeatNewPassword: "Repeat bago password...",
    resetPassword: "I-reset Password",
    resetTokenNotFoundPleaseCheck: "I-reset token hindi natagpuan. Paki suriin iyong kawing muli.",
    savedAccounts: "Nai-i-save Mga akawnt",
    selectedAccountWasNotFound: "Pinili akawnt ay hindi natagpuan",
    showPassword: "Ipakita password",
    signIn: "Mag-sign sa",
    signInFailedPleaseVerifyYour: "Mag-sign sa nabigo. Paki i-verify iyong credentials.",
    signInHere: "Mag-sign sa dito",
    signInToKurotube: "Mag-sign sa sa KuroTube",
    signInWithGoogle: "Mag-sign sa kasama ang Google",
    signInWithYourKurotubeAccount: "Mag-sign sa kasama ang iyong KuroTube akawnt sa interact, i-save panoorin kasaysayan, at suporta iyong paborito mga tagalikha!",
    signOutOfAllAccounts: "Mag-sign out ng Lahat Mga akawnt",
    signUp: "Mag-sign Itaas",
    signUpNow: "Mag-sign Itaas Ngayon",
    signedOutOfAllAccounts: "Signed out ng lahat mga akawnt",
    signingIn: "Signing sa...",
    strong: "Malakas",
    switchAccountProfile: "Lumipat Akawnt & Propayl",
    termsOfServiceV10: "Mga Tuntunin ng Service v1.0",
    twoStepVerification: "Two-Hakbang Beripikasyon",
    twoStepVerification2faIsRequired: "Two-hakbang beripikasyon (2FA) ay kinakailangan para sa ito akawnt.",
    uniqueUsername: "Natatangi Username",
    updating: "Nag-a-i-update...",
    uploadCustomPhoto: "Mag-upload Pasadya Larawan",
    userNotFound: "Tagagamit hindi natagpuan",
    usernameIsInvalidOrAlreadyTaken: "Username ay hindi balido o na taken",
    verificationFailedPleaseCheckYourCode: "Beripikasyon nabigo. Paki suriin iyong code.",
    verificationToken: "Beripikasyon Token",
    verificationTokenIsInvalidOrExpired: "Ang beripikasyon token ay hindi balido o expired.",
    verifySignIn: "I-verify at Mag-sign sa",
    verifyUsingYourRegisteredWebauthnPasskey: "I-verify gamit ang iyong nakarehistro WebAuthn passkey o aparato biometrics.",
    verifyWithPasskey: "I-verify kasama ang Passkey",
    verifyingPasskey: "Verifying Passkey...",
    veryStrongSecure: "Napaka Malakas (Secure)",
    veryWeak: "Napaka Mahina",
    welcomeToKurotube: "Maligayang Pagdating sa KuroTube!",
    whatAreYourInterests: "Ano Ay Iyong Interests?",
    youMustAgreeToTheKurotube: "Ikaw dapat agree sa ang KuroTube Mga Tuntunin ng Service.",
    yourEmailHasBeenVerifiedPlease: "Iyong email ay maaaring naging na-i-verify! Paki mag-sign sa.",
  },
  analytics: {
    activeDays: "aktibo mga araw",
    activityIndex0100: "Aktibidad Index (0–100)",
    additionalCountriesBreakdown: "Additional Countries Breakdown",
    audienceAnalyticsCards: "Audience analytics cards",
    backToYourAudience: "Bumalik sa Iyong Manonood",
    clipsCreated: "Mga clip nilikha",
    completeBreakdown: "Kumpleto Breakdown",
    downloadPngCard: "I-pag-i-download PNG Kard",
    failedToRenderKurowrappedCard: "Nabigo sa render KuroWrapped kard.",
    favoriteChannels: "Paborito Mga kanal",
    hourlyViewingDensity: "Hourly Viewing Density",
    hrs: "hrs",
    index0100: "Index 0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped kard ay handa sa ibahagi!",
    latestCreation: "Pinakabago Creation",
    latestRelease: "Pinakabago Paglabas",
    nextAudienceCard: "Susunod manonood kard",
    notesSaved: "Mga Tala nai-i-save",
    onThisDayMemories: "Naka-sa Ito Araw Memories",
    openFullBreakdown: "Buksan puno breakdown",
    peak: "Peak",
    previousAudienceCard: "Nakaraan manonood kard",
    recentActivity: "Kamakailan Aktibidad",
    selectKurowrappedYear: "Piliin KuroWrapped taon",
    selected: "Pinili",
    sessionDurationDistribution: "Session Tagal Distribution",
    shareCard: "Ibahagi Kard",
    shares: "Mga Pagbabahagi",
    swipeTapAnyCardForFull: "Mag-swipe & pindutin anumang kard para sa puno mga detalye",
    topVideosLiveStreams: "Nangunguna Mga Bidyo & Mabuhay Mga stream",
    topZones: "Nangunguna Zones",
    totalFollowers: "Kabuuan Mga Tagasunod",
    videosDays: "Mga Bidyo & Mga araw",
    viewCategoryDetails: "Tingnan kategorya mga detalye",
    viewWatchesClipsAchievementsFromThis: "Tingnan mga relo, mga clip & achievements mula sa ito araw sa nakaraan mga taon",
    watchTime: "Panoorin oras",
    watchTime_2: "Panoorin Oras",
    weeklyActivityDistribution: "Lingguhan Aktibidad Distribution",
    window: "Bintana",
    yourAudience: "Iyong Manonood",
  },
  search: {
    allDurations: "Lahat Durations",
    allQualities: "Lahat Qualities",
    allTypes: "Lahat Types",
    anytime: "Anytime",
    channels: "Mga kanal",
    communityCircles: "Komunidad Circles",
    contentChannels: "Nilalaman & Mga kanal",
    duration: "Tagal",
    episode: "Kabanata",
    exploreSearchContent: "Tuklasin & Maghanap Nilalaman",
    followers: "mga tagasunod",
    hasSubtitlesVtt: "Ay maaaring Mga subtitle (VTT)",
    highestRated: "Highest Rated",
    insideVideoSubtitles: "Sa loob Bidyo (Mga subtitle)",
    long10Min: "Mahaba (> 10 min)",
    medium110Min: "Medium (1 - 10 min)",
    members: "mga miyembro",
    mostPopular: "Pinaka Sikat",
    mostRelevant: "Pinaka-nauugnay",
    multiAudioDubbed: "Multi-Tunog / Dubbed",
    newest: "Pinakabago",
    noMatchingResults: "Hindi Tumutugma Mga resulta",
    quality: "Kalidad",
    resetFilters: "I-reset Mga filter",
    season: "Season",
    seasons: "Mga panahon",
    seriesSeasons: "Serye & Mga panahon",
    short1Min: "Maikli (< 1 min)",
    showAllContent: "Ipakita Lahat Nilalaman",
    sortResults: "Ayusin mga resulta",
    thisMonth: "Ito Buwan",
    thisWeek: "Ito Linggo",
    thisYear: "Ito Taon",
    tryDifferentKeywordsOrAdjustDuration: "Subukan iba mga keyword o adjust tagal, kalidad, at mag-upload petsa mga filter.",
    typeWordsOrDialogueSpokenInside: "I-type mga salita o dialogue spoken sa loob mga bidyo sa ang maghanap bar sa itaas sa jump tuwid sa iyan moment.",
    uploadDate: "Mag-upload Petsa",
    videoMood: "Bidyo Mood",
    videos: "Mga Bidyo",
    visitChannel: "Visit Kanal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktibo sessions, 2FA & privacy",
    allTopics: "Lahat Mga paksa",
    backToHelpCenter: "Bumalik sa Sentro ng Tulong",
    clickToUploadScreenshot: "Pindutin sa mag-upload screenshot",
    closeTopicExplorer: "Isara Paksa Explorer",
    configurePipCaptionsDanmaku: "Configure PiP, mga caption & danmaku",
    contactUs: "Makipag-ugnayan Kami",
    describeYourIssueInDetailIncluding: "Describe iyong isyu sa detalye, kabilang ang kapag ito nangyari o anumang kamalian mga mensahe...",
    didThisOfficialGuideHelpResolve: "Ginawa ito opisyal gabay tulong resolve iyong isyu?",
    documentTableOfContents: "Dokumento talahanayan ng contents",
    expandAllSteps: "Expand Lahat Mga hakbang",
    failedToSendSupportMessage: "Nabigo sa ipadala suporta mensahe.",
    findGuidesFor60fpsPlaybackDanmaku: "Hanapin mga gabay para sa 60FPS pagpapatugtog, danmaku, mga caption, akawnt mga setting, at offline imbakan.",
    guideCategories: "Gabay Mga Kategorya",
    guideStepsCopiedToClipboard: "Gabay mga hakbang copied sa clipboard.",
    guideSummary: "Gabay Buod",
    guidelines: "Mga Alituntunin",
    help: "Tulong",
    helpPolicySettings: "Tulong & Patakaran Mga Setting",
    helpCategories: "Tulong Mga Kategorya",
    helpCenter: "Sentro ng Tulong",
    helpSettings: "Tulong Mga Setting",
    helpTopicExplorer: "Tulong Paksa Explorer",
    helpTopicSearchResults: "Tulong Paksa Maghanap Mga resulta",
    howCanWeHelp: "Paano maaari kami tulong?",
    issueCategory: "Isyu Kategorya:",
    issueDescription: "Isyu Paglalarawan:",
    kurotubeHelpCenter: "KuroTube Sentro ng Tulong",
    kurotubeHelpTopicExplorer: "KuroTube Tulong Paksa Explorer",
    loadingMoreTopics: "Naglo-load higit pa mga paksa...",
    manageCacheResolution: "Pamahalaan ang cache at resolution",
    maximumScreenshotSizeIs5mb: "Pinakamataas screenshot laki ay 5MB",
    noMatchingTopicsFound: "Hindi Tumutugma Mga paksa Natagpuan",
    notHelpful: "Hindi Helpful",
    of: "ng",
    officialGuide: "Opisyal Gabay",
    officialNotesKuroteamTips: "Opisyal Mga Tala & KuroKoponan Tips",
    officialPolicyLegalDocuments: "Opisyal Patakaran & Legal Mga Dokumento",
    offlineDownloads: "Offline Mga i-download",
    openHelpTopicExplorer: "Buksan Tulong Paksa Explorer",
    openTopicExplorer: "Buksan Paksa Explorer",
    playerAudio: "Manlalaro & Tunog",
    pleaseDescribeYourIssueMin8: "Paki describe iyong isyu (min 8 characters)",
    pngJpgUpTo5mb: "PNG, JPG hanggang sa 5MB",
    popular: "Sikat",
    popularSearches: "Sikat searches:",
    prerequisitesRequirements: "Prerequisites & Requirements",
    print: "Print",
    privacy: "Privacy",
    questionsAboutThisPolicyContactKurotube: "Mga tanong tungkol ito patakaran? Makipag-ugnayan KuroTube Suporta.",
    quickJump: "Mabilis Jump",
    quickSelfService: "Mabilis Self-Service",
    readGuide: "Nabasa Gabay",
    removeScreenshot: "Alisin screenshot",
    reportAnIssue: "I-iulat isang Isyu",
    screenshotAttachmentOptional: "Screenshot Attachment (Opsyonal):",
    screenshotPreview: "Screenshot Preview",
    searchHelpTopics: "Maghanap tulong mga paksa",
    searchTopicsDanmakuSubtitlesPip: "Maghanap mga paksa (danmaku, mga subtitle, PiP)...",
    selectACategoryOrSearchStep: "Piliin isang kategorya o maghanap hakbang-ng-hakbang mga gabay",
    sendHelpMessage: "Ipadala Tulong Mensahe",
    sendTicketScreenshots: "Send ticket & screenshots",
    sendingReport: "Nagpapadala I-iulat...",
    show8PopularTopics: "Ipakita 8 Sikat Mga paksa",
    showing: "Showing",
    stepByStepProcedure: "Step-by-Step Procedure",
    stillNeedHelpSendAnIssue: "Pa rin kailangan tulong? Ipadala isang isyu i-iulat sa ang opisyal KuroTube suporta koponan.",
    supportMessageSavedTheKurotubeSupport: "Suporta mensahe nai-i-save! Ang KuroTube suporta & Admin koponan maaari review ito.",
    terms: "Mga Tuntunin",
    thankYouForYourFeedback: "Salamat ikaw para sa iyong feedback!",
    thankYouForYourFeedbackOur: "Salamat ikaw para sa iyong feedback! Aming koponan continues improving aming mga gabay.",
    theHelpTopicYouAreLooking: "Ang tulong paksa ikaw ay tumingin para sa mayo ay maaaring naging na-i-update o inilipat.",
    topicNotFound: "Paksa Hindi Natagpuan",
    topics: "mga paksa",
    topics_2: "Mga paksa",
    unableToCopyGuideRightNow: "Unable sa kopyahin gabay tama ngayon.",
    viewGuide: "Tingnan Gabay",
    yesHelpful: "Oo, Helpful",
  },
  misc: {
    more: "...higit pa",
    clickToTestActiveStateMicro: "(Pindutin sa pagsubok aktibo estado & micro-animasyon)",
    noManualMeaningAdded: "(Hindi manwal meaning nadagdag)",
    you: "(Ikaw)",
    importFontsCssActive: "@import fonts.css aktibo",
    msg_1ColorPaletteDesignTokens: "1. Paleta ng Kulay & Disenyo Tokens",
    msg_2TypographyKurofontShowcase: "2. Typography & KuroFont Showcase",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako Mascot (Chibi na Asul na Pugita)",
    msg_4CustomSvgIconSet26: "4. Pasadyang Set ng Aykon na SVG (26 Uniform Mga Aykon)",
    msg_5ReusableBaseUiComponents: "5. Mga Magagamit Ulit na Batayang Bahagi ng UI",
    msg_6DigitCodeDoesNotMatch: "6-digit code gumagawa hindi tugma. Ensure aparato orasan ay accurate at subukan muli.",
    accountIsRestrictedFromCreatingTime: "Akawnt ay pinaghigpitan mula sa lumilikha oras capsules.",
    addedToPlaylist: "Nadagdag sa listahan ng pagtugtog!",
    additionalDetailsOptional: "Additional Mga Detalye (Opsyonal)",
    allAnimeModernColorTokensKurofont: "Lahat anime-modern kulay tokens, KuroFont tipograpiya, Tako mascot (6 poses), 26 uniform SVG icons kasama ang micro-mga animasyon, at reusable base components para sa papalapit stages.",
    animation: "Animasyon",
    animeVideoTitle: "Anime Bidyo Pamagat",
    appLockPinMustBe4: "Aplikasyon Kandado PIN dapat maging 4 sa 8 digits.",
    approveSuggestion: "Approve suggestion",
    approved: "Inaprubahan",
    approvedSkipSegments: "Inaprubahan Skip Segments",
    audioSyncCalibration: "Tunog I-sync Calibration",
    audioVolumeLevel: "Tunog Volume Antas",
    authenticationIsRequiredForThisAction: "Pagpapatunay ay kinakailangan para sa ito aksyon.",
    autoCommunity: "Awtomatiko Komunidad",
    autoSync: "Awtomatiko-i-sync",
    autoplayMustBeMutedMuted1: "Autoplay (dapat maging naka-i-mute / naka-i-mute=1)",
    autoplayNextVideo: "Autoplay Susunod Bidyo",
    avatarsBadgesChipsVideoCard: "Avatars, Mga badge, Chips & Bidyo Kard:",
    backToFullEpisode: "Bumalik sa Puno Kabanata",
    blockedUrl: "Naka-i-block URL",
    browserDoesNotSupportDuetRecording: "Browser Gumagawa Hindi Suporta Duet Nag-record",
    canvas2dContextIsUnavailable: "Canvas 2D context ay hindi available",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream ay hindi supported sa ito WebView",
    cardRescheduledForTomorrow1Day: "Kard rescheduled para sa bukas (1-araw interval).",
    changesSavedSuccessfully: "Mga pagbabago nai-i-save successfully!",
    chapterOrSkipMarkerLabelIs: "Kabanata o skip marker label ay kinakailangan.",
    chapterTitleEGMainDiscussion: "Kabanata pamagat (e.g., Main Discussion)",
    checkbox: "Checkbox",
    chooseOpmlXmlFile: "Piliin .opml / .xml Payl",
    clear: "I-malinaw",
    clearMailbox: "I-malinaw mailbox",
    clipTitleIsRequired: "Clip pamagat ay kinakailangan.",
    clipsHighlightsAreDisabledByThe: "Mga clip & Highlights ay hindi pinagana ng ang tagalikha naka-sa ito bidyo.",
    commentsAreDisabledOnThisVideo: "Mga Komento ay hindi pinagana naka-sa ito bidyo.",
    communityChaptersSkipMarkers: "Komunidad Chapters & Skip Markers",
    communityCircle: "Komunidad Bilog",
    communityContribution: "Komunidad Contribution",
    communityHighlights: "Komunidad Highlights",
    communityHighlightsAreTurnedOffBy: "Komunidad Highlights ay naka-on naka-off ng ang tagalikha para sa ito bidyo.",
    communityTrack: "Komunidad Track",
    compareTwoVideosSideBySide: "Compare two mga bidyo gilid ng gilid kasama ang opsyonal Master Orasan synchronization",
    configureIceStunTurn: "Configure ICE STUN TURN",
    contentCategory: "Nilalaman Kategorya",
    contentIsLoadedDirectlyFromThe: "Nilalaman ay nai-load direkta mula sa ang lokal database. Mag-sign sa bilang Admin sa mag-upload mga bidyo o seed demo datos.",
    continueOpening: "Magpatuloy Pagbubukas",
    continuePlayback: "Magpatuloy Pagpapatugtog",
    continueWatchingSeries: "Magpatuloy Panonood Serye",
    contribute: "Contribute",
    contributeSubtitleAudioDub: "Contribute Subtitle / Tunog Dub",
    contributionsAreDisabledForThisVideo: "Contributions ay hindi pinagana para sa ito bidyo.",
    controlOriginal: "Kontrol (Original)",
    copyHtmlTags: "Kopyahin HTML Mga i-tag",
    copyIframe: "Kopyahin Iframe",
    copyJson: "Kopyahin JSON",
    copyUrlManuallyFromTheField: "Kopyahin URL manu-mano mula sa ang bukid.",
    createFirstClip: "Gumawa Una Clip",
    createYourFavoriteMomentClipFirst: "Gumawa iyong paborito moment clip una so ang komunidad maaari boto at build isang Highlights Reel.",
    creatorCurated: "Tagalikha Curated",
    dataExportedToJson: "Na-export ang datos sa JSON",
    databaseResetToDemoData: "Database i-reset sa demo datos",
    decisionPoint: "Decision Point",
    defaultAudio: "Default Tunog",
    defaultEmbedAudioTrack: "Default embed tunog track",
    defaultEmbedSubtitle: "Default embed subtitle",
    defaultMicrophone: "Default Mikropono",
    describeTheContextOrTimestampOf: "Describe ang context o timestamp ng ang isyu...",
    describeThisEpisodeOrSongLyrics: "Describe ito kabanata o kanta lyrics...",
    destinationDomain: "Destination Domain",
    devMailbox: "Dev Mailbox",
    disableHighlightsTab: "Huwag Paganahin Highlights Tab",
    documentId: "Dokumento ID",
    documents: "Mga Dokumento",
    downloadQrSvg: "I-pag-i-download QR SVG",
    dueDate: "Due Petsa",
    dueNow: "Due Ngayon",
    duplicate: "Duplicate",
    editPlaylist: "I-edit listahan ng pagtugtog",
    editVocabulary: "I-edit vocabulary",
    embedDisabledRestricted: "Embed Hindi Pinagana / Pinaghigpitan",
    embedUrl: "Embed URL",
    enableDefaultSubtitles: "Paganahin Default Mga subtitle",
    endSec: "Tapusin (sec)",
    enterAValidPinToDisable: "Ilagay isang balido PIN sa huwag paganahin Aplikasyon Kandado.",
    exampleCyberSakuraEpisode01: "Halimbawa: Cyber Sakura Kabanata 01...",
    exampleEnglishFansub: "Halimbawa: English (Fansub)",
    experimentConfigurationSavedAndStarted: "Experiment pagsasaayos nai-i-save at nagsimula.",
    exploreRecommended: "Tuklasin Inirerekomenda",
    exported: "Na-export:",
    feedIsUnavailable: "Feed ay hindi available.",
    feedUrl: "Feed URL",
    followYourFavoriteCreatorsSoTheir: "Sundan iyong paborito mga tagalikha so kanilang pinakabago mga mag-upload lumitaw sa ang Sinusundan tab.",
    formInputsTextControls: "Form Inputs & Text Mga kontrol:",
    from: "Mula sa:",
    gearClicked: "Gear clicked",
    goHome: "Pumunta Tahanan",
    heightPx: "Height (px)",
    hoverForTooltip: "Hover para sa Tooltip",
    iceServerConfigurationPublicStunOptional: "ICE Server Pagsasaayos (Pampubliko STUN & Opsyonal I-ON)",
    iframeHtmlCode: "Iframe HTML Code",
    importOpml20SubscriptionsWith: "Import OPML 2.0 Mga Subscription (Kasama ang Preview)",
    indexeddbIsNotSupportedInThis: "IndexedDB ay hindi supported sa ito kapaligiran",
    infoNotificationDisplayed: "Impormasyon abiso ipinapakita!",
    interactiveDrawer: "Interactive Drawer",
    interactiveEventsMustHaveBetween2: "Interactive mga kaganapan dapat ay maaaring sa pagitan ng 2 at 4 choices.",
    internetConnectionRestored: "Internet koneksyon restored!",
    invalidChoice: "Hindi Balido choice.",
    invalidClipTimeRange: "Hindi Balido clip oras saklaw.",
    invalidDateTimeFormatUseYyyy: "Hindi Balido petsa/oras format. Gamitin YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Hindi Balido kaganapan timestamp.",
    invalidIanaTimezone: "Hindi Balido IANA timezone.",
    invalidMoodSelection: "Hindi Balido mood pagpili.",
    invalidOpmlFileOrBlockedBy: "Hindi Balido OPML payl o naka-i-block ng seguridad suriin.",
    invalidSettingsValue: "Hindi Balido mga setting halaga.",
    invalidUrlFormat: "Hindi Balido URL format",
    jsonCopied: "JSON copied",
    kurotubeFeaturedHighlights: "KuroTube Itinampok Highlights",
    kurotubeFeedRefreshed: "KuroTube feed refreshed!",
    kurotubeMyNotesBookmarks: "KuroTube Aking Mga Tala & Bookmarks",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube kailangan kamera at mikropono pahintulot sa i-record iyong reaksyon alongside ang original bidyo. Ang kamera ay hindi i-record awtomatikong hanggang ikaw pindutin I-record.",
    kurotubeShareLink: "KuroTube ibahagi kawing",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Original 60FPS Anime Bidyo Pag-stream",
    learning: "Natututo",
    leave: "Umalis",
    leftPanel: "Kaliwa Panel",
    less: "mas kaunti",
    lightMode: "Maliwanag Modalidad",
    likedYourCommentHyperbubbleAnalogSynth: "Nagustuhan iyong komento: \"Hyperbubble analog synth mga tunog kamangha-mangha\"",
    link: "Kawing:",
    localDbRoleSimulationJsonExport: "Lokal DB, role simulation & JSON export",
    localVerificationOrPasswordResetEmails: "Lokal beripikasyon o password i-reset mga email ay lumitaw dito.",
    m: "m",
    mailboxCleared: "Mailbox cleared",
    markerAppliedDirectlyToVideo: "Marker applied direkta sa bidyo!",
    markerApprovedMergedIntoVideo: "Marker inaprubahan & merged sa bidyo!",
    masterClockSynced: "Master Clock: Synced",
    mastered: "Mastered",
    meaning: "Meaning",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder ay hindi available sa ito browser",
    mentionedYouInACommentTakokuro: "Mentioned ikaw sa isang komento: \"@takokuro suriin out ito bago 4K 50fps fractal!\"",
    micMuted: "Mic Naka-i-mute",
    microphonePermissionDeniedEnableRecordAudio: "Mikropono pahintulot tinanggihan. Paganahin I-RECORD_Tunog sa Android/browser mga setting.",
    millisecondSyncCalibration: "Millisecond sync calibration",
    moveHighlightDown: "Move highlight down",
    moveHighlightUp: "Move highlight up",
    myNotesBookmarks: "Aking Mga Tala & Bookmarks",
    newPlaylistName: "Bago listahan ng pagtugtog pangalan...",
    nextEp: "Susunod Ep",
    nextSlide: "Susunod slide",
    noDefaultSubtitle: "Hindi Default Subtitle",
    noMatchingVocabularyFound: "Hindi tumutugma vocabulary natagpuan.",
    noVideoSegmentsToStitch: "Hindi bidyo segments sa stitch",
    noVideosInThisCategory: "Hindi Mga Bidyo sa Ito Kategorya",
    notAuthorizedToApplyWinner: "Hindi authorized sa ilapat nanalo.",
    notAuthorizedToModifyThisExperiment: "Hindi authorized sa modify ito experiment.",
    notAuthorizedToRollBackExperiment: "Hindi authorized sa roll bumalik experiment.",
    notesExportedToJsonJson: "Mga Tala exported sa JSON (.json)",
    notesExportedToMarkdownMd: "Mga Tala exported sa Markdown (.md)",
    notesForCreatorOptional: "Mga Tala para sa Tagalikha (Opsyonal)",
    notification: "Abiso",
    now: "Ngayon",
    oembed10EndpointResponse: "oEmbed 1.0 Endpoint Response",
    officialKurotubeChannel: "Opisyal KuroTube kanal.",
    onlyAdminAccountsAreAllowedTo: "Lang Admin mga akawnt ay pinapayagan sa gamitin ito mabilis mag-upload feature.",
    onlyScheduledTimeCapsulesCanBe: "Lang naka-iskedyul oras capsules maaari maging na-edit.",
    onlyTheVideoCreatorCanManage: "Lang ang bidyo tagalikha maaari pamahalaan Highlights.",
    onlyTheVideoOwnerCanCreate: "Lang ang bidyo maaari-ari maaari gumawa Isang/B experiments.",
    onlyTheVideoOwnerCanManage: "Lang ang bidyo maaari-ari maaari pamahalaan timeline mga reaksyon.",
    onlyTheVideoOwnerOrAdmin: "Lang ang bidyo maaari-ari o admin maaari approve mga mungkahi.",
    onlyTheVideoOwnerOrAdmin_2: "Lang ang bidyo maaari-ari o admin maaari pamahalaan interactive mga kaganapan.",
    oopsSomethingWentWrong: "Oops! Isang bagay pumunta mali",
    opml20SubscriptionImport: "OPML 2.0 Subscription Import",
    opmlXmlContents: "OPML XML Contents",
    options: "Mga opsyon",
    originalVideo: "Original bidyo",
    pasteOpml20FileContents: "Paste OPML 2.0 payl contents dito (e.g. <opml bersyon=\"2.0\"><katawan><outline ... /></katawan></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Personal Markdown mga tala & timestamp markers nai-i-save locally at paghahanap-indexed",
    playAt: "I-maglaro at",
    playBoth: "I-maglaro Both",
    playlistLinkCopied: "Listahan ng Pagtugtog kawing copied!",
    playlistSavedToYourLibrary: "Listahan ng Pagtugtog nai-i-save sa iyong aklatan",
    pleaseSelectATrackFileFirst: "Paki piliin isang track payl una.",
    pleaseSignInFirstToReport: "Paki mag-sign sa una sa i-iulat nilalaman.",
    previewXml: "Preview XML",
    previousSlide: "Nakaraan slide",
    privateFeed: "Pribado Feed",
    privateOrScheduledVideosCannotBe: "Pribado o naka-iskedyul mga bidyo hindi maaari maging embedded o ibinahagi sa pamamagitan ng embed.",
    proposeNewMarker: "Propose Bago Marker",
    publicFeedUrl: "Pampubliko Feed URL",
    publicModerationApprovedContentOnly: "Pampubliko moderation-inaprubahan nilalaman lang",
    publishReactionDuet: "I-publish Reaksyon Duet",
    pullDownToRefreshFeed: "Hilahin pababa para i-refresh ang feed",
    questionOrPromptTextIsRequired: "Tanong o prompt text ay kinakailangan.",
    reEnableHighlights: "Re-paganahin Highlights",
    reaction: "Reaksyon",
    reactionDuetNotAllowed: "Reaksyon Duet Hindi Pinapayagan",
    reactionDuetPublishedWithOriginalVideo: "Reaksyon Duet nai-i-publish kasama ang original bidyo attribution!",
    reactionDuetStudio: "Reaksyon Duet Istudio",
    reactionDuetTitle: "Reaksyon Duet Pamagat",
    reactions: "mga reaksyon",
    readingRomaji: "Nagbabasa / Romaji",
    readyToAdd: "Handa sa magdagdag",
    readyToTalk: "Handa sa makipag-usap",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Solomon QR Code",
    refreshingVideosFromDatabase: "Refreshing mga bidyo mula sa database...",
    rejectSuggestion: "Reject suggestion",
    releaseToRefreshFeed: "Paglabas sa refresh feed",
    reportContent: "I-iulat Nilalaman",
    requestingCameraPermission: "Requesting Kamera Pahintulot...",
    resetTheEntireLocalDatabaseAnd: "I-reset ang entire lokal database at i-reload demo datos?",
    restartHere: "Restart dito",
    restoreAutomaticSelection: "Restore Awtomatiko Pagpili",
    retake: "Retake",
    rightPanel: "Tama Panel",
    rss20Atom10: "RSS 2.0 & Atom 1.0 Feed",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom mga feed ay lang available para sa pampubliko collections",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection ay hindi available sa ito WebView kapaligiran.",
    saveConfiguration: "I-save Pagsasaayos",
    savePlaylist: "I-save listahan ng pagtugtog",
    saveToPlaylist: "I-save sa Listahan ng Pagtugtog",
    saveVocabularyFromTheVideoPlayer: "I-save vocabulary mula sa ang bidyo manlalaro, practice kasama ang SM-2 Flashcards, at export iyong Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Maghanap wika (English, Indonesia, 日本語...)",
    searchMyNotes: "Maghanap aking mga tala",
    searchNoteTextBookmarkLabelsOr: "Maghanap tala text, i-bookmark mga label, o bidyo mga pamagat...",
    searchWordReadingMeaning: "Maghanap salita, nagbabasa, meaning...",
    selectADocumentToViewJson: "Piliin isang dokumento sa tingnan JSON mga detalye.",
    selectAVideoToPlay: "Piliin isang bidyo sa i-maglaro",
    selectAnEmailToRead: "Piliin isang email sa nabasa",
    selectAnOpmlFileOrPaste: "Piliin isang OPML payl o paste OPML XML contents una.",
    selectMicrophone: "Piliin mikropono",
    selectReportReason: "Piliin I-iulat Reason",
    selectRole: "Piliin role",
    shareEmbedVideo: "Ibahagi & Embed Bidyo",
    shareLink: "Ibahagi kawing",
    sharePlaylist: "Ibahagi listahan ng pagtugtog",
    shareQrEmbed: "Ibahagi, QR & Embed",
    showAnswer: "Ipakita Sagot",
    showPlayerControls: "Ipakita manlalaro mga kontrol",
    sideBySide: "Side-by-Side",
    signInAsOwnerOrAdmin: "Mag-sign sa bilang maaari-ari o admin sa review mga mungkahi.",
    signInFirst: "Mag-sign sa una.",
    signInForStudyMode: "Mag-sign sa para sa Mag-aral Modalidad",
    signInToApplyTheExperiment: "Mag-sign sa sa ilapat ang experiment nanalo.",
    signInToChooseABranch: "Mag-sign sa sa piliin isang sangay o interactive pagsusulit.",
    signInToConfigure2faAuthenticator: "Mag-sign sa sa configure 2FA authenticator.",
    signInToConfigureVideoHighlights: "Mag-sign sa sa configure Bidyo Highlights.",
    signInToCreateAPlaylist: "Mag-sign sa sa gumawa isang listahan ng pagtugtog",
    signInToCreateAndPublish: "Mag-sign sa sa gumawa at i-publish mga clip.",
    signInToEditATime: "Mag-sign sa sa i-edit isang oras capsule.",
    signInToEnableAppLock: "Mag-sign sa sa paganahin Aplikasyon Kandado.",
    signInToFollowChannels: "Mag-sign sa sa sundan mga kanal.",
    signInToLikeThisVideo: "Mag-sign sa sa i-gusto ito bidyo.",
    signInToManageAB: "Mag-sign sa sa pamahalaan Isang/B Experiments.",
    signInToPostAComment: "Mag-sign sa sa paskil isang komento.",
    signInToReactToComments: "Mag-sign sa sa react sa mga komento.",
    signInToRegisterAPasskey: "Mag-sign sa sa magrehistro isang Passkey.",
    signInToRollBack: "Mag-sign sa sa roll bumalik.",
    signInToSaveToWatch: "Mag-sign sa sa i-save sa Panoorin Mamaya.",
    signInToScheduleATime: "Mag-sign sa sa iskedyul isang oras capsule.",
    signInToSendDanmaku: "Mag-sign sa sa ipadala danmaku.",
    signInToSendTimelineReactions: "Mag-sign sa sa ipadala timeline mga reaksyon.",
    signInToSuggestChaptersOr: "Mag-sign sa sa suggest chapters o skip markers.",
    signInToUpdateExperimentStatus: "Mag-sign sa sa i-update experiment katayuan.",
    signInToVoteForThe: "Mag-sign sa sa boto para sa ang pinakamahusay moment.",
    signInToVoteOnThis: "Mag-sign sa sa boto naka-sa ito bidyo mood.",
    signInWithAnActiveAccount: "Mag-sign sa kasama ang isang aktibo akawnt sa i-publish isang Reaksyon Duet.",
    signInWithAnActiveAccount_2: "Mag-sign sa kasama ang isang aktibo akawnt sa i-save Mag-aral Modalidad vocabulary.",
    simulatedVerificationPasswordResetEmails: "Simulated beripikasyon at password reset mga email",
    slider: "Slider",
    sm2Flashcards: "SM-2 Flashcards",
    sortVocabulary: "Ayusin vocabulary",
    speaking: "Nagsasalita",
    speakingReleaseToMute: "Nagsasalita (Paglabas sa i-mute)",
    splitComparisonView: "Split Comparison Tingnan",
    spoilerGuardAheadOfYourWatch: "Spoiler Guard: ahead ng iyong panoorin pag-unlad (Pindutin sa reveal)",
    startSec: "Simulan (sec)",
    startAtSpecificTimeT: "Simulan at tiyak oras (?t=)",
    startDuetRecording: "Simulan Duet Nag-record",
    startRecommendedVideosAutomatically: "Simulan inirerekomenda mga bidyo awtomatikong",
    startSeconds: "Simulan mga segundo",
    started4k60fpsPremiereWorldWildlife: "Nagsimula 4K 60FPS Premiere: Mundo Wildlife Dokumentaryo",
    stopReviewDuet: "Ihinto & Review Duet",
    storageFullWhileAssemblingVideoFree: "Imbakan puno habang assembling bidyo. Libre itaas lokal kalawakan at subukan muli.",
    studyModeStudySm2: "Mag-aral Modalidad (Mag-aral & SM-2)",
    submitContribution: "Submit Contribution",
    submitReport: "Submit I-iulat",
    submitTrackContribution: "Submit Track Contribution",
    subscribeChannel: "Mag-subscribe Kanal",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Subtitle-captured vocabulary & spaced repetition flashcards",
    successToast: "Tagumpay Toast",
    suggestChaptersSkipIntroOutroVote: "Suggest chapters, skip intro/outro, boto, o approve bilang maaari-ari",
    suggestionRejected: "Mungkahi tinanggihan.",
    switchTestAccount: "Lumipat Pagsubok Akawnt",
    switchToAdminDemoAccount: "Lumipat sa Admin / Demo Akawnt",
    tabs: "Tabs",
    takoMascotKawaiiModernComponents: "Tako Mascot & Kawaii-Modern Components",
    tapCardToRevealMeaningReading: "Pindutin kard sa reveal meaning, nagbabasa & context pangungusap",
    targetLanguage: "Target Wika",
    technicalDetails: "Technical mga detalye",
    theCreatorHasDisabledCommunityContributions: "Ang tagalikha ay maaaring hindi pinagana komunidad contributions para sa ito bidyo.",
    theHighlightsTabIsDisabledFor: "Ang Highlights tab ay hindi pinagana para sa ito bidyo.",
    theOriginalCreatorDisabledReactionDuet: "Ang original tagalikha hindi pinagana Reaksyon Duet mga pahintulot para sa ito bidyo.",
    theOriginalVideoCreatorDisabledReaction: "Ang original bidyo tagalikha hindi pinagana Reaksyon Duet mga pahintulot para sa ito bidyo.",
    theVideoOwnerHasDisabledEmbedding: "Ang bidyo maaari-ari ay maaaring hindi pinagana embedding para sa ito nilalaman.",
    theVotingPeriodForBestMoments: "Ang pagboto panahon para sa pinakamahusay moments naka-sa ito bidyo ay sarado.",
    thisDeviceBrowserDoesNotSupport: "Ito aparato/browser gumagawa hindi suporta WebRTC mikropono input.",
    thisIsAFriendlyAnimeTooltip: "Ito ay isang friendly anime tooltip!",
    thisSideDrawerCanBeUsed: "Ito gilid drawer maaari maging ginamit para sa mga listahan ng pagtugtog, panoorin-mamaya queues, o mabilis mga setting.",
    thisTotpCodeHasAlreadyBeen: "Ito TOTP code ay maaaring na naging ginamit. Wait para sa ang susunod 30-segundo code.",
    thisVideoIsUnavailableForEmbedding: "Ito bidyo ay hindi available para sa embedding due sa moderation katayuan.",
    tied: "Tied",
    timeCapsuleIsNoLongerIn: "Oras capsule ay hindi longer sa naka-iskedyul katayuan.",
    timeCapsuleLengthMustBe1500: "Oras capsule haba dapat maging 1500 characters o mas kaunti.",
    timeCapsuleTextMustBe1: "Oras capsule text dapat maging 1 sa 1500 characters.",
    timeCapsuleUnlockTimeMustBe: "Oras capsule unlock oras dapat maging sa ang hinaharap.",
    timedOutReadingVideoMetadataOr: "Timed out nagbabasa bidyo metadata o payl ay corrupted.",
    timelineReactionsAreDisabledByThe: "Timeline mga reaksyon ay hindi pinagana ng ang bidyo maaari-ari.",
    timingSyncNotesTranslationGlossaryOr: "Timing i-sync mga tala, translation glossary, o credits...",
    to: "Sa:",
    tokenCode: "Token Code",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator ay hindi aktibo naka-sa ito akawnt.",
    totpCodeOrPasswordVerificationIs: "TOTP code o password beripikasyon ay kinakailangan sa huwag paganahin 2FA.",
    trackLabel: "Track Label",
    trendingTopics: "Uso Mga paksa",
    trimClipBeforePublishing: "Trim Clip Bago Nag-publish",
    tryPickingAnotherCategoryOrReset: "Subukan picking isa pa kategorya o i-reset ang salain sa Lahat.",
    turnTurnYourdomainCom3478Optional: "i-on:i-on.yourdomain.com:3478 (opsyonal)",
    unknownLimitedContainerMetadataInBrowser: "Unknown (limited container metadata sa browser)",
    unlockTimeMustBeInThe: "Unlock oras dapat maging sa ang hinaharap.",
    unlockingNow: "Unlocking ngayon",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Unrecognized encrypted TOTP key format.",
    unsupportedPhotoFormatUsePngJpg: "Unsupported larawan format. Gamitin .png, .jpg, .jpeg, .heic, o .gif.",
    unsupportedReactionEmoji: "Unsupported reaksyon emoji.",
    uploadAudioDubFileMp3Wav: "Mag-upload Tunog Dub Payl (.mp3, .wav, .ogg, .m4isang, .webm)",
    uploadSubtitleFileVttSrtAss: "Mag-upload Subtitle Payl (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Gamitin mga headphone/mga earphone habang nag-record so ang original bidyo tunog gumagawa hindi feed bumalik sa iyong mikropono.",
    userAvatar: "Tagagamit Avatar",
    usesPublicStunByDefaultFor: "Uses pampubliko STUN ng default para sa P2P. Para sa strict NAT sa buong networks, ilagay iyong sarili I-ON credentials (hindi kailanman hardcoded sa ang aplikasyon).",
    validationGoesHere: "Validation goes dito...",
    verification: "Beripikasyon",
    verifyAccount: "I-verify Akawnt",
    video: "bidyo",
    videoCardClicked: "Bidyo Kard pinindot!",
    videoDescriptionSynopsis: "Bidyo Paglalarawan & Synopsis",
    videoFileCouldNotBeDecoded: "Bidyo payl maaari hindi maging decoded ng ang browser manlalaro.",
    videoIsUnavailableForHighlightVoting: "Bidyo ay hindi available para sa highlight pagboto.",
    videoIsUnavailableForTimeCapsules: "Bidyo ay hindi available para sa oras capsules.",
    videoLinkQrCode: "Bidyo kawing QR code",
    viewAllCategories: "Tingnan Lahat Mga Kategorya",
    viewerReactionDensityMapOnTimeline: "Manonood reaksyon density mapa naka-sa timeline",
    vocabulary: "Vocabulary",
    vocabularyUpdated: "Vocabulary na-i-update.",
    voiceRoomAccessDenied: "Boses silid pag-access tinanggihan.",
    voteForTopMomentClipsFrom: "Boto para sa nangunguna moment mga clip mula sa ito kabanata sa feature sa ang Highlights Reel.",
    votingClosed: "Pagboto Sarado",
    votingOpen: "Pagboto Buksan",
    watchNow: "Panoorin Ngayon",
    watchRoomVoiceChat: "Panoorin Silid Boses Chat",
    widthPx: "Width (px)",
    word: "Salita",
    youDoNotHavePermissionTo: "Ikaw gawin hindi ay maaaring pahintulot sa i-edit ito oras capsule.",
    yourAccountIsRestrictedFromVoting: "Iyong akawnt ay pinaghigpitan mula sa pagboto.",
    yourReportHasBeenSentTo: "Iyong i-iulat ay maaaring naging naipadala sa ang KuroTube moderation koponan.",
    yourStoryPathMap: "Iyong Kuwento Path Mapa",
    daySun: "Sun",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    sleepModeActiveAutoplayPaused: "Sleep modalidad aktibo — autoplay naka-pause.",
    loopRecordingEmptyCors: "Loop nag-record ay walang laman. Gumawa sigurado ang bidyo ay nagpe-maglaro at supports CORS.",
    noEffect: "Hindi Effect",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura Frame",
    studioVignette: "Istudio Vignette",
    calculating: "Calculating...",
    fileWord: "payl",
    msg_28Days: "28 Mga araw",
    welcomeYourCommunity: "Maligayang Pagdating Iyong Komunidad",
    inviteFollowersToStartADiscussion: "Anyayahan mga tagasunod sa simulan isang discussion ng nagpapaskil isang handa-sa-gamitin istudio maligayang pagdating mensahe.",
    useTemplate: "Gamitin Template",
    pinFeaturedPost: "Pin Itinampok Paskil",
    highlightReleaseSchedulesOrYourLatest: "Highlight paglabas mga iskedyul o iyong pinakabago poll at ang napaka nangunguna ng ang komunidad feed.",
    managePin: "Pamahalaan Pin",
    growYourCommunity: "Lumaki Iyong Komunidad",
    inviteMoreFansToJoinBy: "Anyayahan higit pa mga tagahanga sa sumali ng pagbabahagi iyong kanal komunidad hub kawing.",
    publicCreatorOnly: "Pampubliko • Tagalikha Lang",
    creatorOnlyPostsModeActive: "Tagalikha-lamang mga paskil modalidad aktibo",
    creatorOnly: "Tagalikha Lang",
    myPosts: "Aking mga paskil",
    saveModerationSettings: "I-save Moderation Mga Setting",
    promoteToModerator: "Promote sa Moderator",
    memberMutedFor15Minutes: "Miyembro naka-i-mute para sa 15 mga minuto.",
    mute15Minutes: "I-mute 15 mga minuto",
    notFound: "Hindi Natagpuan",
    noNotifications: "Hindi mga abiso",
    tapToExpand: "Pindutin sa expand",
    mentionMessageCollapsedTapToShow: "Banggitin (@) mensahe collapsed — Pindutin sa ipakita",
    kidsProfile: "+ Mga bata Propayl",
    darkDefault: "Madilim (Default)",
    light: "Maliwanag",
    amoledPureBlack: "AMOLED Pure Itim",
    highContrastWcagAaa: "Mataas Contrast (WCAG AAA)",
    fullAnimations: "Puno Mga animasyon",
    reducedMotion: "Reduced Motion",
    offNoTransitions: "Naka-off (Hindi Transitions)",
    msg_56pxLarge: "56px (Malaki)",
    comfortableDefault: "Comfortable (Default)",
    shortcutGuide: "Shortcut \"?\" Guide",
    smooth60fps: "Smooth 60fps",
    batterySaver: "Battery Saver",
    maxQuality: "Max Kalidad",
    quietHoursOff: "Tahimik Mga oras: Naka-off",
    viewer: "Manonood",
    incognitoOff: "Incognito naka-off",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, Aplikasyon Kandado PIN & Sessions",
    preferNotToSay: "Prefer hindi sa sabihin",
    apply: "Ilapat",
    thatNicknameIsReservedOrDisallowed: "Iyan nickname ay reserved o disallowed.",
    saveAvatar: "I-save Avatar",
    month: "Buwan",
    standby: "Standby",
    deviceSettings: "Aparato Mga Setting",
    disabledAll: "Hindi Pinagana Lahat",
    highBetterQualityClearerImages: "Mataas (Mas mabuti kalidad, clearer mga larawan)",
    autoRecommended: "Awtomatiko (inirerekomenda)",
    adjustsToGiveYouTheBest: "Adjusts sa ibigay ikaw ang pinakamahusay experience para sa iyong mga kondisyon",
    higherPictureQuality: "Higher larawan kalidad",
    usesMoreData: "Uses higit pa datos",
    dataSaver: "Datos saver",
    lowerPictureQuality: "Lower larawan kalidad",
    higherAudioQuality: "Higher tunog kalidad",
    availableForSomeVideosWithKurotube: "Available para sa ilang mga bidyo kasama ang KuroTube Premium. Uses higit pa datos.",
    usesLessData: "Uses mas kaunti datos",
    enableAutoPlay: "Paganahin Awtomatiko-I-maglaro",
    autoPlayOnWiFiData: "Awtomatiko-I-maglaro naka-sa Wi-Fi/Datos-Libre/Mobile",
    default: "Default",
    browserPictureInPictureApiIs: "Browser Larawan-sa-Larawan API ay hindi available naka-sa ito browser; fallback mini-manlalaro stays aktibo.",
    standardMode: "Pamantayan Modalidad",
    autoBalanceVolumeBetweenDifferentVideos: "Awtomatiko-balanse volume sa pagitan ng iba mga bidyo",
    highDynamicMode: "Mataas Dynamic Modalidad",
    retainMoreSoundDetailsButVolume: "Retain higit pa tunog mga detalye, ngunit volume ay smaller",
    downloadVideosToSdCardNo: "I-pag-i-download mga bidyo sa SD kard (hindi removable SD kard detected naka-sa ito aparato)",
    supporterRanksTierBadges: "Supporter Mga ranggo & Tier Mga badge",
    activeViewersBuildChannelLoyaltyPoints: "Aktibo mga manonood build kanal loyalty mga punto habang KuroTube mabuhay broadcasts sa lumitaw naka-sa ang nangunguna supporter board at ipakita kanal tier mga badge. Turning ito naka-off hides iyong ranggo naka-sa ang board at disables tier mga badge.",
    liveWatchExpBonus: "Mabuhay Panoorin EXP Bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Iyong KuroTube akawnt steadily earns bonus EXP habang actively panonood ongoing mabuhay mga stream.",
    liveGiftStickerHighlights: "Mabuhay Regalo & Sticker Highlights",
    animatedStickerMilestonesAndKurocoinSupport: "Animated sticker milestones at KuroCoin suporta mga regalo naipadala habang isang broadcast lumitaw bilang highlighted notices sa ang stream chat feed.",
    copyDiagnosticInfo: "Kopyahin Diagnostic Impormasyon",
    submitFeedback: "Submit Feedback",
    notYetCertified: "Hindi Pa Certified",
    msg_15Minutes: "15 mga minuto",
    msg_30Minutes: "30 mga minuto",
    msg_60Minutes: "60 mga minuto",
    msg_120Minutes: "120 mga minuto",
    postUnpinned: "Paskil unpinned.",
    readMore: "...Nabasa higit pa",
    postPublishedSuccessfully: "Paskil nai-i-publish successfully!",
    showSceneStrip: "Ipakita Scene Strip",
    controlA: "Kontrol (Isang)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "Isang/B experiment draft nai-i-save.",
    addVariantC: "+ Magdagdag Variant C",
    optionAExploreNorthCorridor: "Opsyon Isang — Tuklasin Hilaga Corridor",
    optionBReturnToMainDeck: "Opsyon B — Bumalik sa Main Deck",
    startingPreFlightQa: "Starting Pre-Flight QA...",
    startPreFlightQa: "Simulan Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Lahat checks passed kasama ang hindi mga babala",
    requiresAudioDecodeVideoMetadata: "Requires tunog decode + bidyo metadata",
    totalViews: "Kabuuan Mga Tingnan",
    avgWatchTime: "Avg Panoorin Oras",
    interactionsReactions: "Mga Interaksiyon & Mga reaksyon",
    channelFollowers: "Kanal Mga Tagasunod",
    trafficSources: "Traffic Sources",
    viewerDevices: "Manonood Mga Aparato",
    estimatedRegionCountryLocale: "Estimated Region / Bansa (Locale)",
    submitAppealRequest: "Submit Apela Request",
    showMore: "Ipakita higit pa",
    anyoneCanSearchForAndView: "Sinuman maaari maghanap para sa at tingnan",
    anyoneWithTheLinkCanView: "Sinuman kasama ang ang kawing maaari tingnan",
    onlyYouAndPeopleYouChoose: "Lang ikaw at people ikaw piliin maaari tingnan",
    pickADateAndTimeTo: "Piliin isang petsa at oras sa gumawa iyong bidyo pampubliko o Premiere",
    private: "pribado",
    createAdd: "Gumawa & Magdagdag",
    webhookPaused: "Webhook paused.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Paghahatid attempted at logged (suriin endpoint CORS/server if katayuan ay retrying).",
    usageTester: "Usage & Tester",
    documentation: "Documentation",
    neverUsed: "Hindi Kailanman ginamit",
    enable: "Paganahin",
    sendRequest: "Send Request",
    localAudioReady: "Lokal tunog handa",
    cameraUnavailable: "Kamera Hindi Available",
    less_2: "Mas Kaunti",
    notMadeForKids: "Hindi Made para sa Mga bata",
    practiceMode: "Practice modalidad",
    holdRiskyChatMessagesForReview: "Hawakan risky chat mga mensahe para sa review",
    showTopFansLeaderboardDuringLive: "Ipakita ang Nangunguna Mga tagahanga leaderboard habang mabuhay",
    grantWatchTimeExpToViewers: "Ibigay panoorin-oras EXP sa mga manonood",
    showLiveMilestoneCelebrations: "Ipakita mabuhay milestone mga pagdiriwang",
    permissionRequired: "Pahintulot kinakailangan",
    reviewContributions: "Review Contributions",
    commentsDanmaku: "Mga Komento & Danmaku",
    communityPosts: "Komunidad Mga paskil",
    hideComment: "Itago komento",
    hideDanmaku: "Itago danmaku",
    attachImageOptional: "Attach Larawan (Opsyonal)",
    shortsVideo: "Maiikling Bidyo Bidyo",
    manageContent: "Pamahalaan Nilalaman",
    retentionViewsPerformance: "Retention, mga tingnan & pagganap",
    uploadQueue: "Mag-upload Queue",
    chunkedMultiPartUploads: "Chunked & multi-part mga mag-upload",
    premiereSchedule: "Premiere Iskedyul",
    configureCountdownWaitingRoom: "Configure countdown & naghihintay silid",
    statusAppeals: "Status & Appeals",
    policyAccountReviews: "Patakaran & akawnt mga review",
    deviceAudio: "Aparato Tunog",
    addSound: "Magdagdag tunog",
    startShortsRecording: "Simulan Maiikling Bidyo nag-record",
    heldWiFiOnlyUploadIs: "Held (Wi-Fi-lamang mag-upload ay pinagana sa Datos Nagse-i-save Mga Setting)",
    auto169HdRatioDetection: "Awtomatiko (16:9 HD / Ratio Detection)",
    selectVideosToUpload: "Piliin mga bidyo sa mag-upload",
    recommendedForRegularVideosAutoShorts: "Inirerekomenda para sa regular mga bidyo & awtomatiko-Maiikling Bidyo",
    publishedDirectlyToTheKurotubeShorts: "Nai-i-publish direkta sa ang KuroTube Maiikling Bidyo feed",
    groupSequentialEpisodesP1P2Etc: "Grupo sequential mga kabanata (P1, P2, etc.)",
    watchRelatedEpisode: "Panoorin kaugnay kabanata",
    aiDisclosure: "AI disclosure",
    tags: "Mga i-tag",
    includesPaidPromotion: "Includes maaari bayad promotion",
    uploadSubtitlesOrAutoGenerate: "Mag-upload Mga subtitle o Awtomatiko-generate",
    manageMultiLanguageDubbing: "Pamahalaan multi-wika dubbing",
    manageVideoVersions: "Pamahalaan bidyo versions",
    thumbnailsPerLanguage: "Thumbnails per wika",
    manageVideoChapters: "Pamahalaan bidyo chapters",
    passedAllPreFlightQaChecks: "Passed lahat Pre-Flight QA checks",
    xRayCardAdded: "X-Ray kard nadagdag.",
    addNewXRayCard: "Magdagdag Bago X-Ray Kard",
    addXRayCard: "Magdagdag X-Ray Kard",
    suggestionSubmittedForCommunityVotingOwner: "Mungkahi submitted para sa komunidad pagboto & maaari-ari approval.",
    labelEGAnimeIntroEnd: "Label (e.g., Anime Intro / Tapusin Credits)",
    pending: "Nakabinbin",
    removedFromPlaylist: "Inalis mula sa listahan ng pagtugtog",
    linkQr: "Kawing & QR",
    embed: "Embed",
    signInToSaveStudyVocabulary: "Mag-sign sa sa i-save mag-aral vocabulary.",
    captureVocabularyLoopLine: "Capture Vocabulary & Loop Line",
    saveVocabularyStudyMode: "I-save Vocabulary (Mag-aral Modalidad)",
    moment: "Moment",
    closeVocabularyForm: "Isara vocabulary form",
    loopThisLine: "Loop Ito Linya",
    repeatSegment: "Repeat segment",
    loopActive: "Loop Aktibo",
    loopLine: "Loop Line",
    tapAWordFromTheActive: "Pindutin isang salita mula sa ang aktibo subtitle o i-edit direkta:",
    wordPhrase: "Salita / Phrase",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "Nagbabasa (Opsyonal)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Meaning / Translation",
    eGThankYou: "e.g. Salamat ikaw",
    additionalNotesOptional: "Additional Mga Tala (Opsyonal)",
    usageContextOrGrammarNotes: "Usage context o grammar mga tala...",
    openStudy: "Buksan /mag-aral",
    saveToFlashcards: "I-save sa Flashcards",
    signInToUseWatchLater: "Mag-sign sa sa gamitin Panoorin Mamaya",
    videoLinkCopiedToClipboard: "Bidyo kawing copied sa clipboard!",
    unableToCopyLink: "Unable sa kopyahin kawing",
    videoHiddenFromYourRecommendations: "Bidyo nakatago mula sa iyong mga rekomendasyon",
    reportVideo: "I-iulat Bidyo",
    study: "Study",
    joinVoice: "Sumali Boses",
    holdPttOrVKey: "Hawakan PTT (o V susi)",
    micActive: "Mic Aktibo",
    listen: "Listen",
    copyOrderNo: "Kopyahin Order Hindi.",
    demoBadgeHidden: "\"DEMO\" badge nakatago.",
    startingDemoDataGeneration: "Nagsisimula demo datos generation...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "Lahat Statuses",
    video_2: "Bidyo",
    removedVideo: "Inalis Bidyo",
    accountBanned: "Akawnt banned.",
    info: "Impormasyon",
    warning: "Babala",
    thankYouForSupportingThisWeek: "Salamat ikaw para sa supporting ito linggo's espesyal kabanata paglabas! Manatili tuned para sa sa likod-ang-scenes mga clip sa ang Mga Bidyo & Maiikling Bidyo tab.",
    msg_2HoursAgo: "2 mga oras nakalipas",
    openAnimationCollection1BigBuck: "Buksan Animasyon Collection #1 — Malaki Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Buksan Animasyon Collection #2 — Sintel 4K Pantasiya",
    openAnimationCollection3CaminandesLlamigos: "Buksan Animasyon Collection #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Buksan Animasyon Collection #4 — Spring Bundok Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS Mabilis Motion Patayo Pagsubok — Mataas Frame Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPS Extreme Aksyon — Mabagal Motion Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 mga araw nakalipas",
    verticalOceanWavesHdTropicalScenery: "Patayo Karagatan Alon — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 mga araw nakalipas",
    polls: "Polls",
    writeAPostOrDiscussionFor: "Isulat isang paskil o discussion para sa ito kanal...",
    joinCircle: "Join Circle",
    sendAMessageToTheChat: "Ipadala isang mensahe sa ang chat silid...",
    joinCircleToSendMessages: "Sumali Bilog sa ipadala mga mensahe",
    rsvpConfirmed: "RSVP kinumpirma!",
    watchPartyReminderEnabled: "Panoorin Salu-salo paalala pinagana!",
    wiFiCellular: "Wi-Fi & Cellular",
    popularTopics: "Sikat Mga paksa",
    yourFeedbackHasBeenNotedTo: "Iyong feedback ay maaaring naging noted sa improve ito gabay.",
    copySteps: "Kopyahin Mga hakbang",
    collapseAllSteps: "Collapse Lahat Mga hakbang",
    kurowrappedCardDownloaded: "KuroWrapped kard na-pag-i-download!",
    memoryCardDownloaded: "Memorya kard na-pag-i-download.",
    clips: "Mga clip",
    badges: "Mga badge",
    tapArrowsToBrowseOtherDates: "Pindutin arrows sa mag-browse iba mga petsa",
    allActive: "Lahat Aktibo",
    archive: "Archive",
    personal: "Personal",
    directChat: "Direct Chat",
    unarchived: "Unarchived.",
    notes: "Mga Tala",
    note: "Tala",
    importantPriority: "Mahalaga & Priority",
    readyToPreview: "Handa sa Preview",
    buildDigest: "Build Digest",
    newVideoAlertsFromChannelsYou: "Bago bidyo alerts mula sa mga kanal ikaw sundan, komento mga tugon, at interactions ay lumitaw dito sa tunay oras.",
    setPriority: "Set Priority",
    markAsRead: "Mark bilang nabasa",
    markChannelPriority: "Mark Kanal Priority",
    unlockPrivateVault: "Unlock Pribado Vault",
    offItemsRemainInThisVault: "Naka-off: Mga item manatili sa ito vault listahan ngunit manatili nakikita sa main mga feed.",
    vaultQuickHideDisabled: "Vault Mabilis-Itago hindi pinagana",
    wellbeing: "Wellbeing",
    lockedByAppLockPin: "Locked ng Aplikasyon Kandado PIN",
    playVideo: "I-maglaro Bidyo",
    pauseShort: "I-pause Maikli",
    youGuest: "Ikaw (Bisita)",
    noShortsVideos916Yet: "Hindi Maiikling Bidyo Mga Bidyo (9:16) Pa",
    resetFiltersToGetBackTo: "I-reset mga filter sa kumuha bumalik sa enjoying lahat KuroTube Maiikling Bidyo.",
    sendFeedback: "Send Feedback",
    masterClockFree: "Master Orasan: Libre",
    content: "Nilalaman",
    premiere: "Premiere",
    appeals: "Appeals",
    allDueCardsCompleted: "Lahat Due Mga kard Nakumpleto!",
    theSm2AlgorithmHasScheduled: "Ang SM-2 algorithm ay maaaring naka-iskedyul iyong susunod review session batay naka-sa iyong mastery.",
    again: "Muli",
    msg_1Day: "1 araw",
    hard: "Mahirap",
    good: "Mabuti",
    easy: "Madali",
    msg_1TokensColors: "1. Tokens & Mga kulay",
    msg_2TypographyKurofont: "2. Typography (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako Mascot (6 Poses)",
    msg_426SvgIconSet: "4. 26 SVG Aykon Itakda",
    msg_5BaseUiComponents: "5. Base UI Components",
    darkMode: "Madilim Modalidad",
    sensorReady: "Sensor Handa",
    network: "Network",
    power: "Power",
    bedtimeModeActiveNow: "Bedtime Modalidad aktibo ngayon",
    enableBedtimeModeNowTestUi: "Paganahin Bedtime Modalidad Ngayon (Pagsubok UI Dim)",
    kidsProfileAvailable: "Mga bata Propayl Available",
    sendRecoveryLink: "Ipadala Recovery Kawing",
    saveNewPassword: "I-save Bago Password",
    passwordReset: "Password I-reset",
    localAccountPasswordResetRequestClick: "Lokal akawnt password i-reset request. Pindutin ang pindutan sa ibaba sa i-reset iyong password.",
    experimentConfigurationSaved: "Experiment pagsasaayos nai-i-save.",
    videoTitleAndThumbnailRestoredTo: "Bidyo pamagat at thumbnail restored sa pre-experiment baseline.",
    newTrackContributionPendingReview: "Bago Track Contribution Nakabinbin Review",
    trackContributionRejected: "Track Contribution Tinanggihan",
    trackContributionApproved50Exp: "Track Contribution Inaprubahan! (+50 EXP)",
    channelNotFound: "Kanal hindi natagpuan.",
    privateOrUnlistedPlaylistsAreNot: "Pribado o hindi nakalista mga listahan ng pagtugtog ay hindi exposed sa pamamagitan ng pampubliko mga feed.",
    kurotubePlaylist: "KuroTube Listahan ng Pagtugtog",
    channelNotFoundInLocalKurotube: "Kanal hindi natagpuan sa lokal KuroTube directory.",
    alreadySubscribed: "Na naka-mag-subscribe.",
    signInToImportOpmlSubscriptions: "Mag-sign sa sa import OPML mga subscription.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulated temporary pagkabigo habang nagsusulat subscription.",
    channelIsNoLongerAvailable: "Kanal ay hindi longer available.",
    failedToSubscribeToThisChannel: "Nabigo sa mag-subscribe sa ito kanal.",
    dailyCheckIn: "araw pag-suriin-sa",
    missionRewardClaim: "misyon gantimpala claim",
    highlightVote: "highlight vote",
    msg_127001Local2fa: "127.0.0.1 (Lokal + 2FA)",
    verifyYourKurotubeAccount: "I-verify Iyong KuroTube Akawnt",
    ifTheEmailIsRegisteredA: "If ang email ay nakarehistro, isang i-reset kawing ay maaaring naging naipadala sa iyong inbox (suriin /dev/mailbox).",
    resetYourKurotubePassword: "I-reset Iyong KuroTube Password",
    passwordResetLinkHasBeenSent: "Password i-reset kawing ay maaaring naging naipadala sa /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Awtomatiko-buod: Mataas-kalidad anime at paglalaro nilalaman inipresenta ng KuroTube.",
    usernameMustBe330Characters: "Username dapat maging 3-30 characters (lowercase mga liham, mga numero, _, ., -)",
    invalidEmailFormat: "Hindi Balido email format",
    videoTitleCannotBeEmpty: "Bidyo pamagat hindi maaari maging walang laman",
    videoTitleMax100Characters: "Bidyo pamagat max 100 characters",
    commentCannotBeEmpty: "Komento hindi maaari maging walang laman",
    commentMax2000Characters: "Komento max 2,000 characters",
    clipTitleIsRequired_2: "Clip pamagat ay kinakailangan",
    clipDurationMustBeBetween5: "Clip tagal dapat maging sa pagitan ng 5 at 60 mga segundo",
    seriesTitleIsRequired: "Serye pamagat ay kinakailangan",
    seasonTitleIsRequired: "Panahon pamagat ay kinakailangan",
    episodeTitleAndVideoReferenceAre: "Kabanata pamagat at bidyo reference ay kinakailangan",
    invalidWatchlistStatus: "Hindi Balido watchlist katayuan",
    seriesRatingMustBeBetween1: "Serye rating dapat maging sa pagitan ng 1 at 10",
    releaseScheduleMustHaveATitle: "Paglabas iskedyul dapat ay maaaring isang pamagat at balido UTC ISO oras",
    subtitleAudioContributionDataIsIncomplete: "Subtitle/tunog contribution datos ay incomplete",
    contributionRequestMustIncludeVideoType: "Contribution request dapat include bidyo, i-type, at wika",
    interactiveEventMustHaveAPrompt: "Interactive kaganapan dapat ay maaaring isang prompt at 2-4 choices",
    invalidTimelineReactionEmojiOrTimestamp: "Hindi Balido timeline reaksyon emoji o timestamp",
    securityAuditLogRequiresUidAction: "Seguridad audit log requires uid, aksyon, at buod.",
    sensitiveDataCannotBeStoredIn: "Sensitive datos hindi maaari maging stored sa audit logs.",
    mfaCredentialsRequireOwnerUid: "MFA credentials require maaari-ari uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, o recovery codes dapat hindi maging stored sa plaintext.",
    invalidSpoilerProgress: "Hindi Balido spoiler pag-unlad.",
    xRayCardRequiresVideoidAnd: "X-Ray kard requires videoId at pamagat.",
    xRayCardTimeRangeMust: "X-Ray kard oras saklaw dapat satisfy 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Ray mungkahi requires isang pamagat.",
    invalidXRaySuggestionCategory: "Hindi Balido X-Ray mungkahi kategorya.",
    invalidXRaySuggestionTimeRange: "Hindi Balido X-Ray mungkahi oras saklaw.",
    vocabularyEntryRequiresAWordAnd: "Vocabulary entry requires isang salita at bidyo reference.",
    invalidVocabularyTimestamp: "Hindi Balido vocabulary timestamp.",
    sm2StudyCardMustLink: "SM-2 mag-aral kard dapat kawing sa isang vocabulary entry.",
    sm2EaseFactorMinimumIs: "SM-2 ease factor pinakamababa ay 1.3.",
    invalidSm2Interval: "Hindi Balido SM-2 interval.",
    invalidPrivateVaultStructure: "Hindi Balido Pribado Vault structure.",
    timeCapsuleRequiresVideoAuthorUnlock: "Oras capsule requires bidyo, maaari-akda, unlock oras, at timezone.",
    timeCapsuleContentMustBe1: "Oras capsule nilalaman dapat maging 1 sa 1500 characters.",
    invalidTimeCapsuleUnlockTimeFormat: "Hindi Balido oras capsule unlock oras format.",
    invalidWatchRoomVoiceParticipantData: "Hindi Balido Panoorin Silid boses participant datos.",
    incompleteWebrtcSignal: "Incomplete WebRTC signal.",
    aBExperimentRequiresAtLeast: "Ang Isang/B experiment ay nangangailangan ng hindi bababa sa 2 variant at isang bidyo reference.",
    maximum3ThumbnailVariantsAnd2: "Pinakamataas na 3 thumbnail variant at 2 pamagat variant bawat Isang/B experiment.",
    invalidABExperimentTelemetry: "Hindi balidong Isang/B experiment telemetry.",
    invalidABEventType: "Hindi balidong uri ng Isang/B kaganapan.",
    invalidCommunityHighlightVote: "Hindi balidong boto sa komunidad highlight.",
    invalidVideoHighlightConfiguration: "Hindi balidong pagsasaayos ng highlight ng bidyo.",
    invalidHighlightMode: "Hindi balidong highlight modalidad.",
    invalidPreFlightQaReport: "Hindi balidong Pre-Flight QA i-iulat.",
    settingsDocumentRequiresUidAndGroupid: "Ang dokumento ng mga setting ay nangangailangan ng uid at groupId.",
    unsupportedSettingsSchemaVersion: "Hindi suportadong bersyon ng mga setting schema.",
    feedbackCategoryIsRequired: "Kinakailangan ang kategorya ng feedback.",
    feedbackMessageMustBeBetween5: "Ang mensahe ng feedback ay dapat nasa pagitan ng 5 at 4000 character.",
    kurotubeSecurity: "Seguridad ng KuroTube",
    newDeviceLoginDetected: "Natukoy ang Pag-mag-sign sa mula sa Bagong Aparato",
    totp2faAuthenticatorEnabledOnAccount: "Pinagana ang TOTP 2FA authenticator sa akawnt.",
    totp2faAuthenticatorDisabled: "Hindi pinagana ang TOTP 2FA authenticator.",
    totpChallengeVerifiedSuccessfully: "Matagumpay na na-i-verify ang TOTP hamon.",
    msg_10NewSingleUseRecoveryCodes: "Nakabuo ng 10 bagong single-gamitin recovery code.",
    invalidOrAlreadyUsedRecoveryCode: "Hindi balido o nagamit nang recovery code.",
    webauthnPasskeyVerificationSucceeded: "Nagtagumpay ang beripikasyon ng WebAuthn Passkey.",
    passkeyRemovedFromAccount: "Inalis ang passkey mula sa akawnt.",
    appLockDisabled: "Hindi pinagana ang Aplikasyon Kandado.",
    appLockUnlockedWithPin: "Na-unlock ang Aplikasyon Kandado gamit ang PIN.",
    appLockPinAttemptFailed: "Nabigo ang pagtatangka ng PIN sa Aplikasyon Kandado.",
    directMessage: "direktang mensahe",
    image: "[Larawan]",
    messageDeleted: "Tinanggal ang mensahe",
    dynamicsPost: "dynamics paskil",
    postComment: "paskil komento",
    casualHangoutForCircleMembers: "Kasuotang tambayan para sa mga miyembro ng Bilog",
    episodeTheoriesLoreRecommendations: "Mga teorya sa kabanata, lore at mga rekomendasyon",
    yourCircleMembershipRequestHasBeen: "Tinanggap ang iyong kahilingan sa pagsali sa Bilog.",
    circleRoomMessage: "bilog silid mensahe",
    messageDeletedByModerator: "Tinanggal ang mensahe ng moderator",
    messageRemovedByModerator: "Inalis ng moderator ang mensahe",
    kurotubeModeration: "Moderation ng KuroTube",
    accountWarning: "Babala sa Akawnt",
    accountSuspended: "Sinuspinde ang Akawnt",
    kurotubeAppealsTeam: "KuroTube Appeals Koponan",
    appealRejected: "Tinanggihan ang Apela",
    timeCapsule: "oras capsule",
    timeCapsuleUnlocked: "Na-unlock ang Oras Capsule",
    videoWasRemovedOrHiddenBy: "Inalis o itinago ng moderation ang bidyo bago ma-unlock ang capsule.",
    videoCommentsWereDisabledByThe: "Hindi pinagana ng tagalikha ang mga komento sa bidyo nang dumating ang oras ng pag-unlock.",
    timelineReactions: "timeline mga reaksyon",
    directMessage_2: "Direktang Mensahe",
    videoReaction: "bidyo reaksyon",
    videoComment: "bidyo komento",
    commentReaction: "komento reaksyon",
    videosSavedToWatchLater: "Nai-i-save ang mga bidyo para panoorin mamaya.",
    signInToJoinWatchRoom: "Mag-sign sa para sumali sa Panoorin Silid Boses Chat.",
    yourAccountIsRestrictedFromAccessing: "Pinaghihigpitan ang iyong akawnt sa pag-access sa boses chat.",
    thisPrivateCircleWatchPartyRoom: "Mga miyembro lang ng Bilog ang makaka-pag-access sa pribadong Bilog Panoorin Salu-salo silid na ito.",
    approvedByOwner: "Inaprubahan ng maaaring-ari.",
    xmlDocumentsWithExternalDoctypeEntity: "Tinanggihan para sa seguridad ang mga XML dokumento na mayo panlabas na DOCTYPE/ENTITY (XXE guard).",
    unsafeXmlurl: "Hindi ligtas na xmlUrl.",
    unsafeHtmlurl: "Hindi ligtas na htmlUrl.",
    unrecognizedFileFormatUseAValid: "Hindi nakikilalang format ng payl. Gumamit ng balidong JSON o OPML payl.",
  },
};
