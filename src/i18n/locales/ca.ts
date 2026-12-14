import type { en } from './en';

export const ca: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Plataforma moderna de reproducció de vídeos en línia',
    searchPlaceholder: 'Cerqueu a KuroTube',
    upload: 'Pengen',
    notifications: 'Notificacions',
    profile: 'Perfil',
    login: 'Inicieu la sessió',
    logout: 'Tanqueu la sessió',
    guest: 'Convidat',
    settings: 'Paràmetres',
    language: 'Idioma',
    theme: 'Tema',
    dark: 'Fosc',
    light: 'Clar',
    close: 'Tanqueu',
    cancel: 'Cancel·la',
    confirm: 'Confirmeu',
    retry: 'Torneu-ho a provar',
    loading: "S'està carregant...",
    empty: 'Encara no hi ha contingut',
    errorTitle: 'Alguna cosa ha anat malament',
    errorDesc: "Ho sentim, s'ha produït un error del sistema. Torneu-ho a provar més tard.",
    backToHome: "Torneu a l'inici",
    pageNotFound: 'Pàgina no trobada',
    pageNotFoundDesc: "En Kuro ha buscat per totes les profunditats de l'oceà, però no ha pogut trobar aquesta pàgina :(",
    viewAll: 'Vegeu-ho tot',
  },
  nav: {
    home: 'Inici',
    shorts: 'Shorts',
    subscriptions: 'Seguiu',
    profile: 'Vós',
    history: 'Historial',
    playlists: 'Llistes de reproducció',
    watchLater: 'Mireu-ho més tard',
    likedVideos: 'Vídeos que us agraden',
    wallet: 'Cartera de monedes virtuals',
    rewards: 'Recompensa Kuro',
    shop: 'Botiga Kuro',
    kurotubestudio: 'Estudi KuroTube',
    helpCenter: "Centre d'ajuda",
    styleGuide: "Guia d'estil (desenvolupament)",
  },
  kuroCoin: {
    title: 'Monedes virtuals de KuroTube',
    totalCoins: 'Saldo de monedes virtuals',
    coinRate: 'Només virtual • Sense valor en diners reals',
    withdrawal: 'Botiga Kuro',
    withdrawableBalance: 'Guanyat de per vida',
    balanceUnderReview: 'Gastat de per vida',
    monthlyDetails: 'Llibre mensual de monedes i EXP',
    income: 'Guanyat',
    expenditure: 'Gastat',
    viewAllMonths: 'Vegeu tots els mesos',
    noRecords: "Encara no s'ha registrat cap activitat de monedes ni d'EXP en aquest període.",
    buyCoins: 'Registre diari i missions',
    topUp: 'Guanyeu monedes',
    exchangeRateNote: "Les KuroCoins són 100% virtuals. Guanyeu-les amb temps de visualització, comentaris, registres diaris, missions i interacció amb creadors — sense pagaments en diners reals ni retirades d'efectiu.",
    withdrawalNotice: "Gasteu monedes virtuals a la Botiga Kuro en marcs d'avatar, estils de danmaku, paquets d'adhesius i vestits de la mascota Kuro.",
  },
  header: {
    searchAria: 'Barra de cerca',
    uploadTooltip: 'Pengen un vídeo nous',
    notificationsTooltip: "Notificacions d'activitat",
    mascotTooltip: 'Hola! Soc en Kuro, la mascota oficial de KuroTube!',
    mascotAnimationToggle: 'Animació de la mascota',
    voiceListening: 'Escolta...',
    voiceListeningPlaceholder: 'Escolta... parleu ara',
    voiceSearchStart: 'Comenceu la cerca per veu',
    voiceSearchStop: 'Aturada la cerca per veu',
    voiceSearchNoMatch: "No s'ha pogut reconèixer la veu. Torneu-ho a provar.",
    voiceSearchPermissionDenied: 'Cal el permís de micròfon per a la cerca per veu.',
    voiceSearchUnavailable: 'La cerca per veu no està disponible en aquest dispositiu.',
  },
  home: {
    heroTitle: 'Benvinguts a KuroTube!',
    heroSubtitle: 'una plataforma gratuïta per penjar vídeos: visualització vídeos originals amb una qualitat impressionant de fins a 240 FPS i un tema visual modern.',
    exploreBtn: 'Exploreu Contingut',
    featuredTitle: 'Vídeos destacats',
    latestUploads: 'Pujades més recents',
    categoryAll: 'Tot',
    categoryAnime: "Vídeo musical d'anime",
    categoryGaming: 'Jocs i guia pas a pas',
    categoryMusic: 'Versió i remescla',
    categoryTutorial: "Tutorial d'animació",
    categoryVlog: 'Videoblog otaku',
  },
  stages: {
    stage1: 'Fase 1: Fonament & Disseny Sistema (Actiu)',
    stage2: 'Fase 2: Vídeo Reproductor & Visualització Pàgina',
    stage3: 'Fase 3: Avançat Cerca & Filtratge',
    stage4: 'Fase 4: Vertical 60FPS KuroShorts',
    stage5: 'Fase 5: Historial, Llistes de reproducció & Col·leccions',
    stage6: 'Fase 6: Seguiu & Canals',
    stage7: 'Fase 7: Autenticació & Usuari Comptes',
    stage8: 'Fase 8: Creador Estudi & Vídeo Gestió',
    stage9: 'Fase 9: Vídeo Pengen & Processament Canalització',
    stage10: 'Fase 10: Comentaris, danmaku i interaccions',
    stage11: 'Fase 11: Subtítols intel·ligents automàtics amb intel·ligència artificial',
    stage12: 'Fase 12: Monedes de creador i propines',
    stage13: 'Fase 13: Memòria cau sense connexió i mode de sincronització',
  },
  styleguide: {
    title: 'Sistema de disseny i mostra de fitxes de KuroTube',
    subtitle: "Mostra completa de fitxes de disseny, tipografia, conjunt personalitzat d'icones SVG i components bàsics d'interfície.",
    colorsSection: '1. Paleta de colors i fitxes de tema',
    typographySection: '2. Tipografia i KuroFont',
    mascotSection: '3. Mascota Kuro (pop blau chibi) 6 expressions',
    iconsSection: "4. Conjunt personalitzat d'icones SVG (26 icones amb microanimacions)",
    componentsSection: "5. Components bàsics reutilitzables d'interfície",
  },
};

export const caNative = {
  appName: "KuroTube",
  mascotLogoDesc: "Logotip de KuroTube",
  errorLoadTitle: "No s'ha pogut carregar la pàgina",
  errorLoadFallback: "KuroTube ha trobat un error en carregar la interfície. Toqueu el botó següent per tornar-ho a provar.",
  actionRetry: "Torneu a carregar",
  bootFailedTitle: "No s'ha pogut iniciar KuroTube",
  bootReload: "Torneu a carregar",
  shareTitle: "Compartiu",
  voicePermissionDenied: "Permís de micròfon denegat",
  voiceNoMatch: "No s'ha trobat cap coincidència de veu",
  voiceTimeout: "Temps d'espera de la veu esgotat",
  voiceAudioError: "Error de gravació d'àudio",
  voiceNetworkError: "Error de xarxa",
  voiceUnknownError: "Error de veu {error}",
  voiceRecognizerUnavailable: "Reconeixement de veu no disponible",
  voiceStartFailed: "No s'ha pogut iniciar el reconeixedor de veu",
  chooserAll: "Seleccioneu un fitxer (vídeo, foto, àudio, document)",
  chooserVideoOrImage: "Seleccioneu un vídeo o una imatge",
  chooserVideo: "Seleccioneu un vídeo",
  chooserAudio: "Seleccioneu un fitxer d'àudio",
  chooserSubtitle: "Seleccioneu un fitxer de subtítols",
  chooserImage: "Seleccioneu una imatge o un GIF",
  chooserFile: "Seleccioneu un fitxer",
  assetMissingError: "No s'ha trobat l'index.html inclòs als recursos.",
  appLoadErrorPrefix: "No s'ha pogut carregar l'aplicació: {detail}",
  appUnresponsiveError: "El contingut de l'aplicació no respon.",
  rendererStoppedError: "El representador WebView s'ha aturat inesperadament.",
} as const;


export interface CaHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface CaHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: CaHelpStepSeed[];
}

export const caVideos = {
  "items": {
    "v1": {
      "title": "Big Buck Bunny 4K 60FPS — Blender Open Movie Showcase [Ultra HD]",
      "timestamp": "fa 2 hores"
    },
    "v2": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Clarity Test",
      "timestamp": "fa 5 hores"
    },
    "v3": {
      "title": "Sintel 4K Master — Open Fantasy Short Film [60FPS]",
      "timestamp": "fa 1 dia"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animation [1080p]",
      "timestamp": "fa 2 dies"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Studio Symphonic Concert",
      "timestamp": "fa 3 dies"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Sea Marine Life Exploration HD",
      "timestamp": "fa 4 dies"
    },
    "v7": {
      "title": "Spring — Mountain Fantasy Animated Short Film [4K]",
      "timestamp": "fa 5 dies"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "fa 1 setmana"
    },
    "v9": {
      "title": "Tears of Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "fa 1 setmana"
    },
    "h1": {
      "title": "Sintel 4K Master — Open Animation Feature & Key Scenes",
      "timestamp": "fa 2 dies",
      "description": "Official open-source fantasy animated film presented in 4K with multilingual subtitle support.",
      "likesFormatted": "28,4 mil"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition",
      "timestamp": "Ahir",
      "description": "Open-source animated short film in 4K 60FPS for KuroTube playback benchmarking.",
      "likesFormatted": "42,1 mil"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "fa 4 dies",
      "description": "Poetic animated short set in misty mountains with cinematic volumetric lighting.",
      "likesFormatted": "9,8 mil"
    },
    "h4": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Showcase",
      "timestamp": "fa 2 hores",
      "description": "Native 240 FPS technical motion test for checking frame smoothness and player responsiveness.",
      "likesFormatted": "31,2 mil"
    },
    "bv1": {
      "title": "KuroTube Studio Original — Big Buck Bunny 4K 60FPS",
      "timestamp": "fa 22 hores",
      "description": "Open-source 4K 60FPS animated showcase.",
      "likesFormatted": "24,6 mil"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Master Symphony Concert HD",
      "timestamp": "fa 7 dies",
      "description": "Orchestral music performance with crystal-clear studio audio.",
      "likesFormatted": "41,0 mil"
    },
    "bv3": {
      "title": "Behind The Scenes: Caminandes Rigging & Animation Workflow",
      "timestamp": "10-28",
      "description": "Open 3D character rigging, lighting, and compositing breakdown.",
      "likesFormatted": "8,2 mil"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Studio Chill Session",
      "timestamp": "10-20",
      "description": "Relaxing acoustic music for studying and working with crisp audio.",
      "likesFormatted": "53,9 mil"
    },
    "bv5": {
      "title": "Tears of Steel 4K — Sci-Fi & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "Open sci-fi VFX film production showcase in 4K resolution.",
      "likesFormatted": "14,1 mil"
    },
    "bv6": {
      "title": "Open Film Archive: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Classic Blender Foundation open-source film project in HD resolution.",
      "likesFormatted": "4,7 mil"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Official NASA 4K 50FPS documentary footage from Earth orbit.",
      "likesFormatted": "67,3 mil"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Documentary",
      "timestamp": "Ahir",
      "description": "Marine wildlife footage in crisp HD quality.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Documentary of glacial landscapes and polar climate dynamics.",
      "likesFormatted": "1,9 mil"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Ocean waves and serene coastal scenery in HD resolution.",
      "likesFormatted": "38,5 mil"
    },
    "cv1": {
      "title": "Open Animation Collection #1 — Big Buck Bunny 4K",
      "timestamp": "1 yr fa",
      "description": "Archive of open-licensed 4K 60FPS animation.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Open Animation Collection #2 — Sintel 4K Fantasy",
      "timestamp": "1 yr fa",
      "description": "Indonesian and Japanese subtitled edition for Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Open Animation Collection #3 — Caminandes Llamigos",
      "timestamp": "11 mos fa",
      "description": "Lighthearted comedy animation suitable for all ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Open Animation Collection #4 — Spring Mountain Prelude",
      "timestamp": "9 mos fa",
      "description": "Story of a shepherd and forest spirits in misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Fast Motion 240 FPS Test — High Frame Precision",
      "timestamp": "fa 1 dia",
      "description": "High frame rate 240 FPS test in vertical Shorts format.",
      "likesFormatted": "5,4 mil"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Motion Clarity",
      "timestamp": "fa 3 dies",
      "description": "Native 120 FPS fast-action clip for vertical clarity testing.",
      "likesFormatted": "3,9 mil"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "fa 6 dies",
      "description": "Open-licensed high-resolution vertical coastal footage.",
      "likesFormatted": "2,1 mil"
    }
  },
  "fallback": {
    "feedDescription": "{title} — Presentat en alta qualitat a KuroTube. La vostra última posició de reproducció es desa automàticament perquè pugueu reprendre quan vulgueu.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Última estrena de vídeo de KuroTube [mostra d'estudi]",
    "streamTitle": "Retransmissió de KuroTube — Vídeo n.{id}",
    "justNowTimestamp": "Ara mateix",
    "defaultDescription": "Retransmissió oficial de KuroTube amb seguiment automàtic de la posició de reproducció a l'emmagatzematge local.",
    "defaultLikesFormatted": "12,4 mil",
  }
};

export const caLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "Condicions del servei de KuroTube",
    "subtitle": "Normes que regulen l'ús de la plataforma de reproducció en línia KuroTube, les recompenses virtuals i les eines per a creadors.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptació & Admissibilitat",
        "paragraphs": [
          "En accedir a KuroTube o utilitzar-lo, accepteu complir aquestes Condicions del servei i totes les lleis locals aplicables.",
          "Heu de tenir com a mínim 13 anys (o l'edat mínima de consentiment digital de la vostra jurisdicció) o utilitzar un perfil infantil supervisat gestionat per un progenitor o tutor.",
        ]
      },
      "user-content": {
        "heading": "2. Creador Contingut & Intellectual Property",
        "paragraphs": [
          "Creadors retain propietat de original anime animacions, cobreix, videoblogs, subtítols, i comentaris Ells pengen a KuroTube.",
          "Concediu a KuroTube a no exclusiva llicència a allotjar, transcodificar, subtitular, marca d'aigua (quan activat per vós), i distribuir vostres publicat vídeos a fonts i incrustacions.",
          "No pengen no autoritzada amb drets d'autor episodis, programari maliciós, o enganyoses metadades."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtuals KuroCoins & Recompenses",
        "paragraphs": [
          "KuroCoins i Temps de visualització EXP són 100% virtual punts guanyat a través de comunitat participation i visualització activitat. Ells tenen zero real-money monetary value i no poden ser bought, sold, transferit externally, o redeemed per a efectiu."
        ]
      },
      "conduct": {
        "heading": "4. antiassetjament & moderació",
        "paragraphs": [
          "Els comptes que incompleixen les nostres Normes de la comunitat o eludeixen les preferències antiassetjament del destinatari poden patir l'eliminació de contingut, la restricció de comentaris, la suspensió temporal o la prohibició permanent, subjecte al nostre procés d'apel·lacions dins l'aplicació.",
        ]
      },
      "contact": {
"heading": "5. Contacte legal i de suport",
        "paragraphs": [
          "Per a consultes sobre les condicions o avisos, contacteu amb suport@kurotube.app o envieu una denúncia dins l'aplicació mitjançant Paràmetres -> Ajuda i política -> Envieu comentaris.",
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Política de privacitat",
    "subtitle": "Transparent divulgació de com KuroTube identificadors compte perfils, preferències, local emmagatzematge, i seguretat dades.",
    "sections": {
      "data-collected": {
        "heading": "1. Informació Vostè Provide & Local-Primer Emmagatzematge",
        "paragraphs": [
          "KuroTube desa vostres compte perfil (àlies, avatar, gènere, dades de naixement, biografia, UID), paràmetres a tot 12 core categories i Avançat pestanyes, visualització historial, llistes de reproducció, i sense connexió baixades localment activat vostres dispositiu ús de IndexedDB i localStorage.",
          "Device-bound paràmetres (SD targeta selecció i local memòria cau cleanup marques de temps) queden estrictament activat aquest dispositiu i mai overwrite altre dispositius."
        ]
      },
      "privacy-controls": {
"heading": "2. Controls de privacitat i seguretat",
        "paragraphs": [
          "Vós control visibilitat de subscripcions, que us agraden vídeos, i llistes de reproducció, D’incògnit navegació mode, Historial Auto-Delete finestres (7/30/90 dies), Privat Caixa forta Fixeu bloquejant, DM intel·ligent filtres, paraula clau blocklists, i Anti-Harassment restrictions.",
          "Compte Seguretat Notificacions queden activat per per defecte i podeu encara alerten vós durant No Molestieu so no autoritzada activitat és mai amagada."
        ]
      },
      "export-deletion": {
        "heading": "3. Dades Exporta, Retenció & Eliminació",
        "paragraphs": [
          "Vós maig exporta a completeu JSON còpia de seguretat o OPML subscripcions fitxer en qualsevol moment a Paràmetres -> Avançat -> Dades i emmagatzematge, o clar aplicació memòria cau space sense affecting sense connexió vídeos.",
          "Privacitat i Dades Protecció questions maig ser enviat a privacitat@kurotube.aplicació."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube Normes de la comunitat",
    "subtitle": "Mantenint KuroTube welcoming, spoiler-safe, i respectful per a anime aficionats i creadors.",
    "sections": {
      "respect": {
        "heading": "1. ser Respectful & Zero Assetjament",
        "paragraphs": [
          "No odi veu, doxxing, targeted assetjament, o unwanted explícit DMs. Creadors podeu restringiu comentaris, opinions, i privat missatges a Seguit comptes o bloquegeu abusive usuaris."
        ]
      },
      "spoilers": {
        "heading": "2. Etiqueta Anime & Manga Spoilers",
        "paragraphs": [
          "Sempre activeu el Spoiler etiqueta activat comentaris, danmaku, o comunitat publicacions que contenen recents episodi argument girs so Spoiler Vigileu podeu protegeixi altres aficionats."
        ]
      },
      "safety-reporting": {
        "heading": "3. Denúncia & Apel·lacions",
        "paragraphs": [
          "Denuncieu violations directament de qualsevol vídeo, comenta, o xateja, o contacte safety@kurotube.aplicació. Enforcement avisos i removals podeu ser appealed netament dins Creador Estudi."
        ]
      }
    }
  }
};

export const caZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Sèries d'anime de temporada, vídeos musicals d'anime, anàlisis de sakuga i ressenyes dels últims episodis.",
      "tagline": "Sakuga, vídeos musicals d'anime i temporada",
      "subCategories": {
        "seasonal-series": "Sèries de temporada",
        "anime-mv": "Vídeo musical d'anime / vídeo musical d'anime",
        "sakuga": "Sakuga i anàlisi",
        "anime-recommendations": "Recomanacions"
      }
    },
    "animation": {
      "name": "Animació",
      "description": "Animació original 2D/3D, imatges generades per ordinador, rigging de personatges i mostres d'animadors independents.",
      "tagline": "2D, 3D, imatges generades per ordinador i indie",
      "subCategories": {
        "animation-2d": "Animació 2D",
        "animation-3d": "3D i imatges generades per ordinador",
        "motion-graphics": "Grafisme en moviment",
        "indie-short": "Curtmetratges indie"
      }
    },
    "music": {
      "name": "Música",
      "description": "Versions de pop japonès, bandes sonores orquestrals, lo-fi relaxant, guitarra acústica i arranjaments originals.",
      "tagline": "Bandes sonores originals, lo-fi i versions",
      "subCategories": {
        "cover-acoustic": "Versió i acústic",
        "ost-orchestra": "Banda sonora original i orquestra",
        "lofi-chill": "Lo-fi i relax",
        "synth-electronic": "Sintetitzador i electrònica"
      }
    },
    "dance": {
      "name": "Ball",
      "description": "Versions de ball d'ídols, balls tradicionals de l'arxipèlag i freestyle urbà modern.",
      "tagline": "Coreografia i escenari",
      "subCategories": {
        "dance-cover": "Versió de ball",
        "traditional-dance": "Ball tradicional",
        "freestyle": "Freestyle i carrer"
      }
    },
    "games": {
      "name": "Jocs",
      "description": "Partides emocionants, guies de combats contra caps, immersions en la tradició i moments destacats dels esports electrònics.",
      "tagline": "Esports electrònics electrònics, tradició i joc",
      "subCategories": {
        "walkthrough": "Partida i guia pas a pas",
        "esports": "Esports electrònics",
        "game-reviews": "Ressenyes",
        "lore-secrets": "Tradició i secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Divulgació científica, astronomia, història cultural, llengua japonesa i lògica.",
      "tagline": "Ciència, història i llengua",
      "subCategories": {
        "science-space": "Ciència i espai",
        "history-culture": "Història i cultura",
        "language": "Aprenentatge d'idiomes"
      }
    },
    "technology": {
      "name": "Tecnologia",
      "description": "Programació web i Android, tutorials creatius, ressenyes de ginys i intel·ligència artificial pràctica.",
      "tagline": "Programació, ginys i intel·ligència artificial",
      "subCategories": {
        "coding-ai": "Programació i intel·ligència artificial",
        "gadget-reviews": "Gadget Ressenyes",
        "uiux-creative": "Disseny i creativitat"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Videoblogs diaris, escriptoris estètics, rutines de productivitat i viatges.",
      "tagline": "Videoblog, configuració i viatges",
      "subCategories": {
        "daily-vlog": "Videoblog diari",
        "productivity": "Productivitat",
        "travel": "Viatges"
      }
    },
    "food": {
      "name": "Menjar",
      "description": "Receptes casolanes de ramen, menjar de carrer, postres japoneses i art del matxa.",
      "tagline": "Ramen, receptes i cafeteria",
      "subCategories": {
        "home-recipes": "Receptes casolanes",
        "japanese-asian-food": "Menjar japonès i asiàtic",
        "cafe-drinks": "Cafeteria i begudes"
      }
    },
    "animals": {
      "name": "Animals",
      "description": "Moments adorables de gats, aquaris d'oceà i pops, i educació sobre fauna salvatge.",
      "tagline": "Mascotes, marí i fauna salvatge",
      "subCategories": {
        "cats-dogs": "Mascotes",
        "marine-life": "Vida marina",
        "wildlife-education": "Fauna salvatge"
      }
    },
    "sports": {
      "name": "Esports",
      "description": "Entrenaments de fitness, bàdminton, curses matinals i anàlisi de partits.",
      "tagline": "Pavelló, raqueta i forma física",
      "subCategories": {
        "workout": "Entrenament",
        "badminton-football": "Bàdminton i futbol"
      }
    },
    "film": {
      "name": "Cinema",
      "description": "Curtmetratges indie, anàlisis de cinematografia i correcció de color de cinema.",
      "tagline": "Cinema, estudi i indie",
      "subCategories": {
        "short-film": "Curtmetratge",
        "cinematography": "Cinematografia"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Tot",
    "anime": "Anime",
    "animation": "Animació",
    "music": "Música",
    "games": "Jocs",
    "knowledge": "Ciència",
    "technology": "Tecnologia",
    "food": "Menjar",
    "film": "Cinema",
    "new_creators": "Nous creadors"
  }
};

export const caSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Perfil del compte",
    "time-management": "Gestió del temps",
    "notification": "Notificació",
    "message-settings": "Configuració de missatges",
    "other-settings": "Altres paràmetres",
    "quality": "Qualitat",
    "playback": "Reproducció",
    "data-saving": "Estalvi de dades",
    "downloads": "Baixades",
    "livestream": "Retransmissió en directe",
    "accessibility": "Accessibilitat",
    "help-and-policy": "Ajuda i política"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Pengen, retallar en quadrat, o traieu perfil imatge (màx. 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Àlies",
      "description": "2–24 caràcters, amb filtre de llenguatge ofensiu, 7-dia període de refredament entre canvis."
    },
    "S01-03": {
      "label": "Gènere",
      "description": "Trieu Masculí, Femení, No binari, o Preferiu no a dir-ho."
    },
    "S01-04": {
      "label": "Dades de Birth",
      "description": "Accessible dades selector; no futur dates; pregunta confirmació a canvieu."
    },
    "S01-05": {
      "label": "Signatura personal",
      "description": "De diverses línies biografia fins a 120 caràcters amb en directe comptador."
    },
    "S01-06": {
      "label": "UID (Únic Identification)",
      "description": "Només de lectura compte identifier amb d’un toc còpia botó."
    },
    "S01-07": {
      "label": "QR Codi Perfil",
      "description": "Amb capacitat sense connexió perfil QR codi amb deseu, compartiu, i copiar enllaçar."
    },
    "S02-01": {
      "label": "Estadística gràfica",
      "description": "Diari, setmanal, i mensual temps de visualització gràfic amb per-category desglossament i accessible dades taula."
    },
    "S02-02": {
      "label": "Recordeu me quan ho's hora d’anar a dormir",
      "description": "Soft wind-down avís durant vostre sleep finestra amb 10-min snooze i descarta."
    },
    "S02-03": {
      "label": "Recordeu me a agafeu a pausa",
      "description": "Pausa actiu reproducció a triat interval (15–90 min) amb Repreneu o Descarta."
    },
    "S02-04": {
      "label": "Shorts Flux Límit",
      "description": "Mostra Tako aturada targeta quan diari Shorts visualització temps arriba a límit."
    },
    "S03-01": {
      "label": "Master Canvia",
      "description": "Opens dispositiu OS o navegador notificació permís paràmetres."
    },
    "S03-02": {
      "label": "No Molestieu",
      "description": "Silences non-critical notificacions mentre mantenint Compte Seguretat alertes actiu."
    },
    "S03-03": {
      "label": "Interacció Notificació [m'agrada, comentaris, @]",
      "description": "Rebeu Notificacions quan usuaris m'agrada, comentaris, o @menció vostre contingut."
    },
    "S03-04": {
      "label": "Programat Resum",
      "description": "Paquet actualitzacions a a programat notificació resum."
    },
    "S03-05": {
      "label": "Subscripcions",
      "description": "Notifiqueu quan subscrits creadors pengen nous vídeos o estrenes."
    },
    "S03-06": {
      "label": "Anime/Drama Actualització Recordatoris",
      "description": "Notifiqueu quan seguits anime o drama estrenes publiquen."
    },
    "S03-07": {
      "label": "Sèrie Actualització Recordatoris",
      "description": "Notifiqueu a nous episodis o temporades per a seguit sèrie."
    },
    "S03-08": {
      "label": "Cerca Contingut Actualització Recordatoris",
      "description": "Alertes per a desat cerca temes i nous coincident pujades."
    },
    "S03-09": {
      "label": "Altre Subscripció/Programat Recordatoris",
      "description": "Addicional recordatoris de seguit canals i estrenes."
    },
    "S03-10": {
      "label": "Recomanat Vídeos",
      "description": "Seleccionat vídeo recomanacions coincident vostre interests."
    },
    "S03-11": {
      "label": "Recomanat Ways a Creen",
      "description": "Creador inspiration, tendència templates, i remescla challenges."
    },
    "S03-12": {
      "label": "Activitat a Els meus Canal",
      "description": "Subscriptor milestones, comunitat interacció, i canal mencions."
    },
    "S03-13": {
      "label": "Activitat a Els meus Comentaris",
      "description": "Respostes, creador hearts, i m'agrada a comentaris vostè posted."
    },
    "S03-14": {
      "label": "Promotional Contingut i Ofertes",
      "description": "Opt-a només announcements per a estacionals esdeveniments i destacat campaigns."
    },
    "S03-15": {
      "label": "Mencions",
      "description": "Notifiqueu quan un altre creador o usuari @mencions vostre identificador."
    },
    "S03-16": {
      "label": "Product Actualitzacions",
      "description": "Funció estrenes, improvements, i plataforma announcements."
    },
    "S03-17": {
      "label": "Visualització a TV",
      "description": "Notificacions quan emissió o emparellament amb Intel·ligent TV dispositius."
    },
    "S03-18": {
      "label": "Desactiveu Sons & Vibrations",
      "description": "Mostreu silent notificacions sense notificació chimes o haptic vibration."
    },
    "S03-19": {
      "label": "Ara Playing",
      "description": "Mostreu persistent multimèdia control notificació durant fons reproducció."
    },
    "S03-20": {
      "label": "Others Reusing Els meus Contingut",
      "description": "Notifiqueu quan espectadors creen clips, reaccions, o duets de vostre vídeos."
    },
    "S03-21": {
      "label": "Pengen Service Notificacions",
      "description": "Alertes per per penjar completion, encoding readiness, i preflight QA resultats."
    },
    "S03-22": {
      "label": "Valor-Added Service Notificacions",
      "description": "Creador insígnies, estacionals missió recompenses, i virtuals moneda actualitzacions."
    },
    "S03-23": {
      "label": "Compte Seguretat Notificació",
      "description": "Critical alertes per a nous dispositiu logins, contrasenya/Fixeu canvis, i MFA."
    },
    "S03-24": {
      "label": "In-Aplicació Principal Bàner Recordatori",
      "description": "Pantalla non-blocking principal notificació banners mentre navegació dins KuroTube."
    },
    "S04-01": {
      "label": "Notificació",
      "description": "Activeu o silencia entrant directe missatge i xateja sala notificacions."
    },
    "S04-02": {
      "label": "Directe Missatges Intel·ligent Filtra",
      "description": "Automàticament filtra correu brossa, sospitós enllaços, i unknown sender bursts."
    },
    "S04-03": {
      "label": "Gestioneu Per defecte Missatge Llista de bloqueig Keywords",
      "description": "Afegiu, activeu, traieu, o restableix keywords aquest automàticament amagueu coincident missatges."
    },
    "S04-04": {
      "label": "Replies & @",
      "description": "Trieu qui podeu notifiqueu o arribeu vostè mitjançant replies i @mencions."
    },
    "S04-05": {
      "label": "M'agrada",
      "description": "Trieu whose m'agrada trigger notificacions a vostre vídeos i comentaris."
    },
    "S04-06": {
      "label": "Nous Seguidors",
      "description": "Recents Notificació, mai, o Recordeu Me resum per a nous seguidors."
    },
    "S04-07": {
      "label": "Collapse Mentioned Usuari Missatges",
      "description": "Collapse multi-mention thread missatges a compacte expandable previsualitzacions."
    },
    "S04-08": {
      "label": "Llista de bloqueig Gestió",
      "description": "Vegeu i unblock bloquejat usuaris; sincronitzades directament amb Privacitat bloquejat usuaris."
    },
    "S04-09": {
      "label": "antiassetjament Notificació",
      "description": "Separately restringiu qui podeu publicació comentaris, opinions, o envieu privat missatges."
    },
    "S05-01": {
      "label": "Clar Emmagatzematge Space",
      "description": "Reclaim cached miniatures i temp dades sense deleting baixades o compte."
    },
    "S05-02": {
      "label": "Imatge Marca d'aigua Paràmetres",
      "description": "Trieu Desactivat, Centre de Imatge, o Dret Inferior per a exportat/compartit imatges."
    },
    "S05-03": {
      "label": "Auto-Prepare Instal·lació Packages a Wi-Fi",
      "description": "Pre-stage aplicació intèrpret d'ordres actualitzacions només quan connectat a sense mesurament Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Auto-Jump",
      "description": "Oferiu un explícit bàner avís quan vostè enganxat/enfocament amb a KuroTube enllaç."
    },
    "S05-05": {
      "label": "Captura de pantalla Ràpida Compartició",
      "description": "Ràpida compartiu botó després de reproductor fotograma captura (respects Caixa forta/D’incògnit normes)."
    },
    "S05-06": {
      "label": "Temporitzador",
      "description": "Auto-pausa reproducció després de Desactivat, 15, 30, 60, 120 min, o Personalitzat durada."
    },
    "S06-01": {
      "label": "Vídeo Qualitat a Mòbil Xarxes",
      "description": "Automàtic (Recomanat), Superior Imatge Qualitat, o Dades Estalvi a mòbils dades."
    },
    "S06-02": {
      "label": "Vídeo Qualitat a Wi-Fi",
      "description": "Submenu radio: Automàtic (Recomanat), Superior Imatge Qualitat, o Dades Estalvi."
    },
    "S06-03": {
      "label": "Àudio Qualitat",
      "description": "Seleccioneu Superior Àudio Qualitat o Normal àudio retransmissió preferiuència."
    },
    "S07-01": {
      "label": "Reproducció automàtica Següent Vídeo",
      "description": "Automàticament avanceu al següent vídeo o episodi quan reproducció acaba."
    },
    "S07-02": {
      "label": "doble toc a Cerca",
      "description": "Cerca interval de 5 a 60 segons (pas 5s), utilitzat per a doble toc i fletxa tecles."
    },
    "S07-03": {
      "label": "Zoom a Ajust Pantalla",
      "description": "Per defecte vídeo aspecte mode omple el finestra de visualització sense negres barres de bústia barres."
    },
    "S07-04": {
      "label": "imatge dins la imatge",
      "description": "Totow floating imatge dins la imatge reproducció a compatible per vostre navegador/dispositiu."
    },
    "S08-01": {
      "label": "Estalvi de dades mode",
      "description": "Master canvia aplicació dades-conscious caps a retransmissió i baixades."
    },
    "S08-02": {
      "label": "Reduïu Intel·ligent Baixeu Qualitat",
      "description": "Cap recomanat fons intel·ligent baixades a 360p."
    },
    "S08-03": {
      "label": "Reduïu Baixeu Qualitat",
      "description": "Automàticament cap sense connexió baixades a 480p o inferior."
    },
    "S08-04": {
      "label": "Només Baixeu sobre Wi-Fi o Sense restriccions Dades",
      "description": "Pauseu baixades a metered mòbils xarxes llevat que explicitly overridden."
    },
    "S08-05": {
      "label": "Pengen sobre Wi-Fi Només",
      "description": "Cua creador vídeo pujades a mòbils xarxes fins a Wi-Fi és disponible."
    },
    "S08-06": {
      "label": "Silenciat Reproducció si Fonts sobre Wi-Fi Només",
      "description": "Desactiveu mobile-dades animated hover/inline previsualitzacions; carrega a Wi-Fi només."
    },
    "S08-07": {
      "label": "Seleccioneu Qualitat per a Cada Vídeo",
      "description": "Avís qualitat choice a mòbils reproducció en lloc d’això de ús de per defecte automàtic."
    },
    "S08-08": {
      "label": "Mòbil Dades Ús Recordatori",
      "description": "Notifiqueu quan alta velocitat de bits retransmissió utilitza significatives mòbils dades."
    },
    "S08-09": {
      "label": "Reduïu Vídeo Qualitat",
      "description": "Cap reproducció taxa de bits/resolució dynamically a conserve bandwidth."
    },
    "S09-01": {
      "label": "Baixeu Qualitat",
      "description": "Per defecte sense connexió resolució: 144p, 240p, 360p, 480p, 720p, 1080p, o 1440p."
    },
    "S09-02": {
      "label": "Baixeu sobre Wi-Fi Només",
      "description": "Requereix Wi-Fi connexió abans de començant nous vídeo baixades."
    },
    "S09-03": {
      "label": "Recomanat Baixades",
      "description": "Totow KuroTube a suggeriu o cua intel·ligent sense connexió picks a Wi-Fi."
    },
    "S09-04": {
      "label": "Utilitzeu SD Targeta",
      "description": "Deseu sense connexió vídeos a extraïble SD emmagatzematge quan disponible a Android."
    },
    "S09-05": {
      "label": "Suprimiu Tot Baixades",
      "description": "Traieu tot sense connexió vídeos amb confirmació avís showing count i freed mida."
    },
    "S09-06": {
      "label": "Disponible Emmagatzematge",
      "description": "Visual barra de Intern Emmagatzematge (i SD Targeta si present) ús de real emmagatzematge quota."
    },
    "S10-01": {
      "label": "Manteniu per a Revisió",
      "description": "Automàticament manteniu flagged o potentially inadequat en directe xateja missatges."
    },
    "S10-02": {
      "label": "Principal Aficionats (Leaderboard)",
      "description": "Pantalla Principal Aficionats leaderboard durant en directe retransmissions i canal estrenes."
    },
    "S10-03": {
      "label": "Visualització Temps XP",
      "description": "Guanyeu i atorgueu en directe temps de visualització EXP cap a estacionals insígnies."
    },
    "S10-04": {
      "label": "Superchat & Adhesiu Celebrations",
      "description": "Mostreu celebratory animacions per a virtuals superchat adhesius a en directe xateja."
    },
    "S11-01": {
      "label": "Accessibilitat Reproductor",
      "description": "Manteniu reproductor controls visible més temps amb clar focusable ometeu/subtitular controls."
    },
    "S12-01": {
      "label": "Ajuda",
      "description": "Obriu Centre d'ajuda Pmf amb instantani cerca i tema guies."
    },
    "S12-02": {
      "label": "KuroTube Política de privacitat",
      "description": "Llegeix com KuroTube protegeix vostre compte, local dades, i privacitat controls.",
      "submenuGroupLabel": "Informació Centre"
    },
    "S12-03": {
      "label": "Condicions del servei de KuroTube",
      "description": "Revisió ús normes, creador propietat, i virtuals moneda normes.",
      "submenuGroupLabel": "Informació Centre"
    },
    "S12-04": {
      "label": "Envieu Comentaris",
      "description": "Envieu error informes o suggeriments directament al base de dades per a Admin revisió.",
      "submenuGroupLabel": "Informació Centre"
    },
    "S12-05": {
      "label": "Quant a KuroTube",
      "description": "Aplicació versió, construïu hash, obrir-source licenses, PWA instal·la, i Normes de la comunitat.",
      "submenuGroupLabel": "Informació Centre"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Compte",
      "description": "Sub-profiles, connectat identitat, i eliminació estat"
    },
    "adv-appearance": {
      "title": "Aspecte",
      "description": "Fosc, Clar, AMOLED, Alta Contrast, Tema Estudi & moviment"
    },
    "adv-language-region": {
      "title": "Idioma",
      "description": "Aplicació idioma i AI publicació traducció"
    },
    "adv-player": {
      "title": "Reproductor",
      "description": "Velocitat, bucle, remappable teclat shortcuts, i gestos"
    },
    "adv-audio": {
      "title": "Àudio",
      "description": "SFX, equalizer presets, volum normalization, i àudio pistes"
    },
    "adv-subtitles": {
      "title": "Subtítols",
      "description": "Subtitular sizing, fons opacitat, bilingual, SDH, AD & Inici de sessió Idioma"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, opacitat, velocitat, i Spoiler Vigileu enllaç"
    },
    "adv-background-playback": {
      "title": "Fons reproducció",
      "description": "Només àudio mode i fons reproduïu controls"
    },
    "adv-data-storage": {
      "title": "Dades i emmagatzematge",
      "description": "Historial auto-suprimiu, memòria cau esborrat, rendiment nivell, exporta/importa"
    },
    "adv-notifications": {
      "title": "Notificacions",
      "description": "Silenciós hores, timezone, frequency caps, i Intel·ligent Resum"
    },
    "adv-privacy": {
      "title": "Privacitat",
      "description": "D’incògnit, Privat Caixa forta, subscripcions, m'agrada, i llista de bloqueig"
    },
    "adv-security": {
      "title": "Seguretat",
      "description": "Contrasenya, 2FA/TOTP, Passkeys, Aplicació Bloqueig Fixeu, actiu sessions & audit log"
    },
    "adv-parental-controls": {
      "title": "Parental controls",
      "description": "Infants mode, setmanal infants denúncia, i Shorts/temps Fixeu bloqueig"
    },
    "adv-about": {
      "title": "Quant a",
      "description": "Condicions, Política de privacitat, Normes de la comunitat, Comentaris, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Àlies heu de ser 2 a 24 caràcters",
    "nicknameProhibited": "Àlies contains a reserved o prohibit word",
    "payloadObject": "Paràmetres payload heu de ser un object",
    "invalidGender": "Selecció de gènere no vàlida",
    "futureDob": "Estat de certificació no vàlid",
    "signatureMax": "La signatura personal té una longitud màxima de 120 caràcters",
    "invalidCertification": "Estat de certificació no vàlid",
    "breakIntervalRange": "L'interval de pausa ha de ser d'entre 5 i 240 minuts",
    "shortsLimitRange": "El límit de Shorts ha de ser d'entre 5 i 360 minuts",
    "invalidRepliesAudience": "Opció de públic de respostes i @ no vàlida",
    "invalidLikesAudience": "Opció de públic de M'agrada no vàlida",
    "invalidFollowersOption": "Opció de nous seguidors no vàlida",
    "invalidFieldAudience": "Valor de públic de {field} no vàlid",
    "invalidBlocklistArray": "Matriu de paraules clau de la llista de bloqueig no vàlida",
    "invalidWatermark": "Col·locació de la marca d'aigua no vàlida",
    "invalidDefaultImageQuality": "Qualitat d'imatge per defecte no vàlida",
    "invalidTimerOption": "Opció de temporitzador no vàlida",
    "customTimerRange": "Els minuts del temporitzador personalitzat han de ser d'entre 1 i 600",
    "invalidSleepReminder": "Opció de recordatori de son no vàlida",
    "invalidMobileQuality": "Qualitat de la xarxa mòbil no vàlida",
    "invalidWifiQuality": "Qualitat de Wi-Fi no vàlida",
    "invalidAudioQuality": "Qualitat d'àudio no vàlida",
    "doubleTapRange": "La cerca amb doble toc ha de ser de 5 a 60 segons (pas 5)",
    "invalidSingleColAutoplay": "Opció de reproducció automàtica d'una sola columna no vàlida",
    "invalidHomepageAutoplay": "Opció de reproducció automàtica de la pàgina d'inici no vàlida",
    "invalidPipSize": "Opció de mida PiP no vàlida",
    "invalidAudioDynamic": "Mode dinàmic d'àudio no vàlid",
    "invalidColorFilter": "Mode de filtre de color no vàlid",
    "invalidDownloadRes": "Resolució de baixada no vàlida",
    "invalidHideControlsDelay": "Retard d'ocultació dels controls del reproductor no vàlid",
    "invalidThemeMode": "Mode de tema no vàlid",
    "invalidMotionMode": "Mode de moviment no vàlid",
    "invalidLanguage": "Selecció d'idioma no vàlida",
    "invalidAiTranslation": "Configuració de traducció per IA no vàlida",
    "fontScaleRange": "L'escala de la lletra ha de ser d'entre el 85% i el 200%",
    "unknownGroup": "Grup de configuració desconegut: {groupId}"
  }
};

export const caHelpTopics: Record<string, CaHelpTopicSeed> = {
  "art-account-1": {
    "title": "Com registrar un compte nou i autenticar-vos a KuroTube",
    "summary": "KuroTube ofereix una incorporació flexible per a espectadors nous. Podeu registrar un compte oficial amb la integració verificada d'inici de sessió de Google o navegar pel contingut immediatament mitjançant el mode de convidat sense registrar-vos prèviament.",
    "prerequisites": "Una connexió a internet activa i un compte de Google actiu si voleu sincronitzar les dades entre dispositius.",
    "notes": "Per als usuaris del mode de convidat, totes les dades es desen localment al vostre dispositiu. Podeu enllaçar un compte oficial de Google en qualsevol moment als Paràmetres del compte sense perdre l'historial de visualització local.",
    "steps": [
      {
        "title": "Obriu el Menú de navegació d'usuari",
        "description": "al KuroTube inici pàgina, toqueu el Perfil d'usuari icona al superior dret cantonada o llisqueu del vora esquerra per obrir el calaix de navegació.",
        "keywords": [
          "Usuari Perfil",
          "Calaix Menú",
          "KuroTube"
        ]
      },
      {
        "title": "Trieu Vostre Mètode d'autenticació",
        "description": "Toqueu Inicieu la sessió amb Google per a automàtic sincronització mitjançant Google Gestor de credencials, o toqueu Navegueu com a convidat si vostè voleu per començar veure vídeos immediatament sense credencials.",
        "keywords": [
          "Inici de sessió a amb Google",
          "Credencial Gestor",
          "Convidat mode"
        ]
      },
      {
        "title": "Confirmeu Consentiment i Autorització del compte",
        "description": "Seguiu el Inici de sessió amb un toc autorització avís. Un cop completada la verificació, el vostre perfil s'activa amb accés a l'historial i a les llistes de reproducció.",
        "keywords": [
          "One-Tap Inicieu la sessió",
          "Compte Autorització",
          "Usuari Perfil"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Guia per actualitzar el nom visible, l'identificador d'usuari i la foto d'avatar del canal",
    "summary": "Cada creador i anime fan a KuroTube podeu personalitzeu seu canal identitat per construir a distinct i recognizable presence al comunitat.",
    "prerequisites": "Signed-a usuari compte amb a 1:1 JPG, PNG, o WebP imatge per al avatar.",
    "notes": "Canal identificador canvis són limitada a twice cada 14 dies a manteniu vostre canal enllaços consistent.",
    "steps": [
      {
        "title": "Obriu Vostre Canal Pàgina",
        "description": "Toqueu el Perfil pestanya al barra de navegació inferior, després Seleccioneu Vostre Canal.",
        "keywords": [
          "Perfil",
          "Vostres Canal",
          "Identitat"
        ]
      },
      {
        "title": "Obriu el Identitat Edició Formulari",
        "description": "Toqueu Editeu Perfil a sota vostre canal name targeta per obrir el perfil editor.",
        "keywords": [
          "Editeu Perfil",
          "Formulari"
        ]
      },
      {
        "title": "Actualització Detalls i Pengen a Nous Avatar",
        "description": "Entra a nous Pantalla Name i únic Canal Identificador (@nom d'usuari formateu). Toqueu el camera icona a vostre perfil picture a Trieu a nous avatar de vostre dispositiu.",
        "keywords": [
          "Pantalla Name",
          "Canal Identificador",
          "Avatar"
        ]
      },
      {
        "title": "Deseu Vostre Canvis",
        "description": "Revisió vostre biografia text i selected foto, després toqueu Deseu Canvis. Actualitzacions apliqueu immediatament a KuroTube.",
        "keywords": [
          "Deseu Canvis",
          "KuroTube Xarxa"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Contrasenya Recuperació Procedure i Gestió Bloquejat Comptes",
    "summary": "Si vostè oblideu vostre contrasenya o vostre compte és temporalment bloquejat per a seguretat, KuroTube proporciona xifrat correu electrònic-basada autoservei recuperació.",
    "prerequisites": "Accés al bústia d'entrada del correu electrònic adreça registrat a vostre KuroTube compte.",
    "notes": "Si el recuperació correu electrònic és no a vostre principal bústia d'entrada, comproveu vostre Correu brossa o Promotions carpeta.",
    "steps": [
      {
        "title": "Obriu Compte Recuperació",
        "description": "a la pàgina d'inici de sessió quadre de diàleg, toqueu el Forgot Contrasenya? enllaç beneath el entrada field.",
        "keywords": [
          "Forgot Contrasenya?",
          "Compte Recuperació"
        ]
      },
      {
        "title": "Envieu a Restableix Enllaç Sol·licitud",
        "description": "Entra vostre registrat correu electrònic adreça i toqueu Envieu Recuperació Enllaç.",
        "keywords": [
          "Registrat Correu electrònic",
          "Envieu Recuperació Enllaç"
        ]
      },
      {
        "title": "Verifica Ús del Seguretat Enllaç",
        "description": "Obriu vostre correu electrònic aplicació, localitzeu el oficial missatge de KuroTeam Seguretat, i feu clic el verificació enllaç dins de seu 15-minut validity finestra.",
        "keywords": [
          "KuroTeam Seguretat",
          "Verificació Enllaç",
          "15-Minut Expiry"
        ]
      },
      {
        "title": "Creen a Strong Nous Contrasenya",
        "description": "Trieu a nous contrasenya amb a menys 8 caràcters combinant uppercase lletres, numbers, i special symbols.",
        "keywords": [
          "Strong Contrasenya",
          "8 Caràcters",
          "Special Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Gestió Múltiples Comptes i Canvi Creador Canal Perfils",
    "summary": "Usuaris gestió múltiples anime canals (com ara com música curation i jocs canals) podeu canvia perfils sense interrupcions sense repetidament inici de sessió fora i torneu a.",
    "notes": "Notificació preferències són gestionat independentment per a cada canal perfil.",
    "steps": [
      {
        "title": "Obriu el Compte Selector",
        "description": "Obriu el calaix de navegació, després toqueu el petit fletxa següent a vostre principal perfil name.",
        "keywords": [
          "Calaix",
          "Compte Selector",
          "Principal Perfil"
        ]
      },
      {
        "title": "Seleccioneu un Compte o Afegiu a Nous Un",
        "description": "Toqueu un altre desat canal perfil del llista, o toqueu Afegiu Compte per enllaçar un addicional compte.",
        "keywords": [
          "Afegiu Compte",
          "Canal Llista"
        ]
      },
      {
        "title": "Confirmeu Sessió Canvia",
        "description": "KuroTube immediatament loads el configuration, historial, i permisos del triat canal.",
        "keywords": [
          "Sessió Canvia",
          "Permisos"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "Com a Verifica a Nous Correu electrònic Adreça Després de Registre",
    "summary": "Verifying vostre correu electrònic permet vostè recupereu vostre compte, rebeu seguretat alertes, i desbloqueu complet pengen i comentaris funcions a KuroTube.",
    "notes": "Verificació enllaços queden valid per a 24 hores i podeu ser resent de Paràmetres del compte.",
    "steps": [
      {
        "title": "Comproveu Vostre Registrat Correu electrònic Bústia d'entrada",
        "description": "Obriu el bústia d'entrada de vostre registrat correu electrònic i aspecte per al oficial KuroTube Correu electrònic Confirmació missatge.",
        "keywords": [
          "Correu electrònic Verificació",
          "Bústia d'entrada"
        ]
      },
      {
        "title": "Feu clic Confirmeu o Entra el Codi",
        "description": "Toqueu Verifica Ara dins el correu electrònic o entra el 6-dígit confirmació codi al aplicació verificació quadre de diàleg.",
        "keywords": [
          "Confirmació Codi",
          "Verifica Ara"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Normes per a Choosing a Únic @nom d'usuari Identificador i Personalitzat Canal Enllaç",
    "summary": "Canal identificadors deixeu espectadors trobeu vostre canal directament amb un @ prefix i doneu vostè a netegueu personalitzat curt URL.",
    "notes": "Previously utilitzat identificadors són released després de a 14-dia període de refredament període.",
    "steps": [
      {
        "title": "Obriu Identificador Paràmetres a Editeu Perfil",
        "description": "Aneu a Perfil > Editeu Perfil i localitzeu el Canal Identificador field.",
        "keywords": [
          "Canal Identificador",
          "Curt URL"
        ]
      },
      {
        "title": "Utilitzeu System-Totowed Caràcters",
        "description": "Utilitzeu 3 a 30 caràcters amb lowercase lletres, numbers, punts, underscores, o hyphens sense spaces.",
        "keywords": [
          "Totowed Caràcters",
          "Únic Nom d'usuari"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Pujada i Customizing Vostre Creador Canal Header Bàner",
    "summary": "A canal bàner proporciona ampli visual branding al principal de vostre canal pàgina a phones i tauletes.",
    "prerequisites": "Prepareu un imatge a menys 2048x1152 pixels amb important text centered al segur àrea.",
    "steps": [
      {
        "title": "Obriu Gestioneu Canal",
        "description": "Aneu a Vostre Canal i toqueu Editeu Perfil o el llapis icona al bàner àrea.",
        "keywords": [
          "Canal Bàner",
          "Editeu Perfil"
        ]
      },
      {
        "title": "Seleccioneu i Retall el Bàner Imatge",
        "description": "Trieu un imatge de vostre galeria, ajusteu el retall així el core artwork fits mòbil viewports, i toqueu Deseu.",
        "keywords": [
          "Retall Bàner",
          "Segur Àrea"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Addició Biografia Descripcions, Estrena Horaris, i Social Multimèdia Enllaços",
    "summary": "Omplint fora el Quant a secció helps nous espectadors enteneu vostre anime contingut enfocament i trobeu vostre oficial comunitat enllaços.",
    "steps": [
      {
        "title": "Obriu el Quant a Field a Editeu Perfil",
        "description": "Aneu a Perfil > Editeu Perfil i desplaceu-vos a Canal Descripció.",
        "keywords": [
          "Canal Biografia",
          "Quant a Canal"
        ]
      },
      {
        "title": "Afegiu Official Enllaços i Deseu",
        "description": "Escriu vostre canal resum i afegiu fins a 5 verificat extern enllaços com ara com X, Discord, o vostre creador lloc.",
        "keywords": [
          "Social Enllaços",
          "Estrena Programa"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Admissibilitat i Aplicació per al Canal Verificat Insígnia",
    "summary": "el verificat checkmark confirms el autenticitat de oficial studios, VTubers, anisong musicians, o popular creadors a KuroTube.",
    "prerequisites": "A menys 10,000 actiu subscriptors, a completeu perfil, i consistent originals pujades.",
    "steps": [
      {
        "title": "Comproveu Admissibilitat a Creador Estudi",
        "description": "Obriu Perfil > Creador Estudi > Verificació Estat a comproveu automàtic admissibilitat criteria.",
        "keywords": [
          "Verificat Insígnia",
          "Verificació Estat"
        ]
      },
      {
        "title": "Envia el Autenticitat Revisió Formulari",
        "description": "Adjunteu marca identitat prova o oficial portfoli enllaços, i espereu 5–7 negocis dies per a KuroTeam revisió.",
        "keywords": [
          "Autenticitat Revisió",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Funció Diferències Entre mode de convidat i Registrat Comptes",
    "summary": "Enteneu el diferències entre navegació com a Convidat i inici de sessió a amb un compte oficial així podeu Trieu què suits vostre necessita.",
    "steps": [
      {
        "title": "Comproveu mode de convidat Capabilities",
        "description": "A mode de convidat, podeu lliurement visualització 60FPS vídeos, cerca contingut, i manteniu local historial a un dispositiu.",
        "keywords": [
          "Convidat mode",
          "Local Historial"
        ]
      },
      {
        "title": "Desbloqueu Complet Funcions per Inici de sessió A",
        "description": "Inici de sessió a a subscriviu-vos a canals, publicació Danmaku, utilitzeu KuroCoin, i sincronització llistes de reproducció al cloud.",
        "keywords": [
          "Official Compte",
          "Cloud Sincronització"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating mode de convidat Historial i Desat Llistes a a Nous Compte",
    "summary": "quan vostè actualitzeu de mode de convidat a un compte oficial, vostre recents local visualització historial i desat llistes fusioneu netament.",
    "steps": [
      {
        "title": "Inicieu la sessió de un Actiu Convidat Sessió",
        "description": "Obriu el Calaix o Perfil mentre a a Convidat sessió, després toqueu Inicieu la sessió o Registra't.",
        "keywords": [
          "Dades Migració",
          "Convidat Sessió"
        ]
      },
      {
        "title": "Aprova Fusionant Local Dades",
        "description": "quan prompted, Seleccioneu Fusioneu Local Historial a transferiuència Mireu-ho més tard i dispositiu historial a vostre compte.",
        "keywords": [
          "Fusioneu Historial",
          "Mireu-ho més tard"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Canvi Aplicació Interfície Idioma Entre Indonesian i Anglès",
    "summary": "KuroTube admet instantani en directe idioma canvi al interfície sense reiniciant el aplicació.",
    "steps": [
      {
        "title": "Obriu Pantalla Paràmetres",
        "description": "Obriu Paràmetres del barra lateral o perfil menú, després Seleccioneu Pantalla & Aplicació.",
        "keywords": [
          "Idioma Paràmetres",
          "Pantalla & Aplicació"
        ]
      },
      {
        "title": "Seleccioneu Vostre Preferit Idioma",
        "description": "Trieu Anglès o Bahasa Indonesia al idioma selector. Tot navegació etiquetes i menús actualització immediatament.",
        "keywords": [
          "Bahasa Indonesia",
          "Anglès"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "Com a Sol·licitud Permanent Compte Eliminació i el 14-Dia Gràcia Període",
    "summary": "Usuaris podeu permanentment suprimiu seu compte i personal dades amb a 14-dia gràcia període protegint contra accidental eliminació.",
    "notes": "Durant el 14-dia gràcia període, podeu cancel·leu·la eliminació en qualsevol moment per inici de sessió torneu a.",
    "steps": [
      {
        "title": "Accés Eliminació Opcions a Paràmetres",
        "description": "Aneu a Paràmetres > Compte & Seguretat i desplaceu-vos al Danger Zona al inferior.",
        "keywords": [
          "Suprimiu Compte",
          "Danger Zona"
        ]
      },
      {
        "title": "Confirmeu Eliminació Programa",
        "description": "Toqueu Sol·licitud Compte Eliminació i completeu verificació. el compte entra a 14-dia manteniu abans de permanent eliminació.",
        "keywords": [
          "14-Dia Gràcia Període",
          "Permanent Eliminació"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling un Compte Eliminació Sol·licitud Abans del Deadline",
    "summary": "Si vostè canvieu vostre mind després de scheduling compte closure, podeu restauració vostre compte a un toqueu.",
    "steps": [
      {
        "title": "Inici de sessió Torneu al Programat Compte",
        "description": "Inici de sessió a ús de vostre correu electrònic i contrasenya abans del programat eliminació dades.",
        "keywords": [
          "Cancel·leu·la Compte Eliminació",
          "Reactivation"
        ]
      },
      {
        "title": "Toqueu Cancel·leu·la Eliminació",
        "description": "Obriu Paràmetres > Compte & Seguretat i toqueu Cancel·leu·la Compte Eliminació a restauració complet serveis.",
        "keywords": [
          "Compte Recuperació",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Baixant a Còpia de Vostre Personal Dades i Activitat Arxiu",
    "summary": "Dades exporta permet vostè torneu amunt visualització historial, comentaris, i vídeo metadades a JSON o CSV formateu.",
    "steps": [
      {
        "title": "Obriu Privacitat & Dades Paràmetres",
        "description": "Navegueu a Paràmetres > Privacitat & Dades i Trieu Exporta Els meus Dades.",
        "keywords": [
          "Exporta Dades",
          "Personal Arxiu"
        ]
      },
      {
        "title": "Trieu Categories i Baixeu Fitxer",
        "description": "Comproveu el dades categories a inclou i toqueu Creen Arxiu. A baixeu enllaç és enviat a vostre verificat correu electrònic.",
        "keywords": [
          "JSON",
          "CSV",
          "Baixeu Arxiu"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Enllaçant i Changing el Principal Correu electrònic Adreça a KuroTube",
    "summary": "Actualització vostre principal correu electrònic ensures seguretat alertes i notificacions manteniu arribant si vostre anys bústia d'entrada és retired.",
    "steps": [
      {
        "title": "Aneu a Compte & Seguretat Paràmetres",
        "description": "Obriu Paràmetres i Seleccioneu Registrat Correu electrònic al principal del Compte & Seguretat pestanya.",
        "keywords": [
          "Canvieu Correu electrònic",
          "Principal Correu electrònic"
        ]
      },
      {
        "title": "Verifica Propietat de Anys i Nous Correus",
        "description": "Confirmeu mitjançant el OTP enviat a vostre anys correu electrònic, després feu clic el activació enllaç a vostre nous bústia d'entrada.",
        "keywords": [
          "Verifica Nous Correu electrònic",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Gestió Perfil En línia Estat i Comunitat Availability",
    "summary": "Podeu control si el green en línia indicator dot a vostre avatar és visible a creadors i amics.",
    "steps": [
      {
        "title": "Obriu Perfil Privacitat Paràmetres",
        "description": "Aneu a Perfil > Paràmetres > Privacitat & Dades.",
        "keywords": [
          "En línia Estat",
          "Perfil Privacitat"
        ]
      },
      {
        "title": "Activeu Presence Indicator a o Desactivat",
        "description": "Canvia Mostreu En línia Estat a o desactivat basada a vostre privacitat preferiuència.",
        "keywords": [
          "Green Dot",
          "Privacitat"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Sincronització Perfil i Preferiuències A Telèfon i Tauleta",
    "summary": "Llistes de reproducció, reproducció progrés, i pantalla preferències automàticament sincronització quan vostè inici de sessió a a un altre dispositiu.",
    "steps": [
      {
        "title": "Utilitzeu el Mateix Google o Correu electrònic Compte",
        "description": "Verifica tots dos dispositius són iniciat al identical KuroTube compte ID.",
        "keywords": [
          "Sincronització",
          "Multi-Device"
        ]
      },
      {
        "title": "Estireu Avall a Actualitza Dades",
        "description": "Estireu avall a actualitza a Perfil o Inici a immediatament carrega vostre més recents visualització progrés.",
        "keywords": [
          "Estireu a Actualitza",
          "Visualització Progrés"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Vostre Compte Contrasenya Periòdicament a Seguretat Paràmetres",
    "summary": "Actualització vostre contrasenya regularment helps protegeixi creador comptes contra credencial leaks a third-party serveis.",
    "steps": [
      {
        "title": "Obriu el Canvieu Contrasenya Formulari",
        "description": "Aneu a Paràmetres > Compte & Seguretat i trobeu el Canvieu Contrasenya panell.",
        "keywords": [
          "Canvieu Contrasenya",
          "Compte Seguretat"
        ]
      },
      {
        "title": "Entra Actual i Nous Passwords",
        "description": "Entra vostre actual contrasenya, type a nous contrasenya de a menys 8 caràcters i confirmeu ho, després toqueu Deseu.",
        "keywords": [
          "Actual Contrasenya",
          "Nous Contrasenya"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Públic Perfil Targetes a Vostre Canal Pàgina",
    "summary": "Vostre públic perfil targeta mostra subscriptor count, total vídeos, i a curt resum visible a visitants.",
    "steps": [
      {
        "title": "Previsualització Vostre Públic Canal",
        "description": "Obriu Perfil i toqueu Vegeu Canal a inspeccioneu com visitants vegeu vostre canal.",
        "keywords": [
          "Vegeu Canal",
          "Perfil Targeta"
        ]
      },
      {
        "title": "Ajusteu Disposició i Visibilitat",
        "description": "Utilitzeu privacitat interruptors a decidiu si vostre subscripcions llista i que us agraden vídeos apareix a públic pestanyes.",
        "keywords": [
          "Públic Pestanyes",
          "Visibilitat"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Addició a Còpia de seguretat Telèfon Número per a Emergència Recuperació",
    "summary": "Un actiu mòbil telèfon número serves com a ràpid fallback si vostè perdeu accés a vostre principal correu electrònic bústia d'entrada.",
    "steps": [
      {
        "title": "Obriu Compte Seguretat Paràmetres",
        "description": "Navegueu a Paràmetres > Compte & Seguretat i Trieu Recuperació Telèfon.",
        "keywords": [
          "Telèfon Número",
          "Emergència Recuperació"
        ]
      },
      {
        "title": "Verifica el 6-Dígit SMS Codi",
        "description": "Entra vostre telèfon número amb país codi (e.g. +62) i envia el 6-dígit SMS codi.",
        "keywords": [
          "SMS Codi",
          "País Codi"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Gestió Temporal Compte Suspensió Notificacions",
    "summary": "Enteneu temporal suspensió reasons i com a envia un oficial apel·lació si a restricció era triggered mistakenly.",
    "steps": [
      {
        "title": "Llegeix el Avís Motiu",
        "description": "Revisió el restricció detalls enviat a vostre registrat correu electrònic o displayed al inici de sessió bàner.",
        "keywords": [
          "Compte Suspended",
          "Política Violation"
        ]
      },
      {
        "title": "Envia un Apel·lació mitjançant Suport Formulari",
        "description": "Toqueu Envia Apel·lació i clearly explain el context així moderadors podeu revisió vostre compte estat.",
        "keywords": [
          "Envia Apel·lació",
          "moderadors"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Paràmetre Temps Zona Preferiuències i Estrena Dades Formata",
    "summary": "Temps zona paràmetres assegureu-vos anime Estrena countdowns i nous episodi estrena horaris reflect vostre local temps accurately.",
    "steps": [
      {
        "title": "Obriu Pantalla & Aplicació Paràmetres",
        "description": "Aneu a Paràmetres > Pantalla & Aplicació i localitzeu Temps Zona.",
        "keywords": [
          "Temps Zona",
          "Local Temps"
        ]
      },
      {
        "title": "Activeu Automàtic Dispositiu Detection",
        "description": "Trieu Seguiu Sistema Temps Zona o manualment Seleccioneu a zona com ara com Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Estrena Programa"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Gestió Negocis, VTuber Agency, i Música Etiqueta Marca Comptes",
    "summary": "Marca comptes permeteu múltiples managers a opereu un oficial canal sense compartició principal owner contrasenya.",
    "steps": [
      {
        "title": "Convert a a Marca Canal a Estudi",
        "description": "Obriu Creador Estudi > Canal Paràmetres > Equip Permisos.",
        "keywords": [
          "Marca Compte",
          "VTuber Agency"
        ]
      },
      {
        "title": "Convideu Trusted Managers o Editors",
        "description": "Entra equip membre correus i assign els roles com Gestor, Editor, o Analítiques Espectador.",
        "keywords": [
          "Equip Roles",
          "Canal Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Resolució de problemes Google One-Toqueu inici de sessió Failures a Android",
    "summary": "Si el Google inici de sessió avís falla a apareix o carrega vostre compte, seguiu aquests Gestor de credencials resolució de problemes passos.",
    "steps": [
      {
        "title": "Assegureu-vos Google Reproduïu Serveis Són Instal·lat i Actiu",
        "description": "Comproveu per a Google Reproduïu Serveis actualitzacions a vostre Android dispositiu i verifica a menys un Google compte és iniciat a.",
        "keywords": [
          "Google Reproduïu Serveis",
          "One-Tap"
        ]
      },
      {
        "title": "Utilitzeu Alternative Correu electrònic inici de sessió",
        "description": "Si problemes persist a non-GMS dispositius, utilitzeu Inici de sessió a amb Correu electrònic & Contrasenya a la pàgina d'inicia la sessió pantalla.",
        "keywords": [
          "Alternative Inicia la sessió",
          "Correu electrònic Contrasenya"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Inici de sessió Out De manera segura a Compartit Dispositius",
    "summary": "Sempre inici de sessió fora després de ús de a borrowed telèfon o tauleta així vostre visualització historial i KuroCoin saldo queden protegit.",
    "steps": [
      {
        "title": "Obriu el Compte Menú al superior dret Cantonada",
        "description": "Toqueu vostre perfil avatar al header o obriu el Perfil pestanya al barra de navegació inferior.",
        "keywords": [
          "Tanqueu la sessió",
          "Compartit Dispositiu"
        ]
      },
      {
        "title": "Seleccioneu Tanqueu la sessió i Clar Sessió Memòria cau",
        "description": "Toqueu Tanqueu la sessió. el aplicació clears vostre actiu sessió fitxa i de manera segura torna a mode de convidat.",
        "keywords": [
          "Tanqueu la sessió",
          "Sessió Fitxa"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Guia a Veure 60FPS Ultra HD Anime i Resolució Paràmetres",
    "summary": "KuroTube és built a reproduïu anime i acció animació a native 60FPS alta fotograma rates, lliurant noticeably smoother fight choreography i visual efectes que estàndard players.",
    "prerequisites": "Mínim internet connexió velocitat de 10 Mbps per a 1080p 60FPS i 25 Mbps per a 4K UHD.",
    "notes": "Si vostre internet velocitat fluctuates, KuroTube intelligently activa adaptive taxa de bits retransmissió a manteniu reproducció smooth.",
    "steps": [
      {
        "title": "Obriu Vídeo Reproductor Paràmetres",
        "description": "Mentre a vídeo és playing, toqueu el pantalla a reveal el reproductor controls, després toqueu el Gear (Paràmetres) icona al superior dret cantonada.",
        "keywords": [
          "Reproductor Controls",
          "icona d’engranatgea",
          "Paràmetres"
        ]
      },
      {
        "title": "Seleccioneu un vídeo Qualitat Menú",
        "description": "al pop-fins menú, Seleccioneu Vídeo Qualitat. Vostè vol vegeu a llista de disponible resolutions labeled amb 60FPS.",
        "keywords": [
          "Vídeo Qualitat",
          "60FPS Resolució",
          "1080p60"
        ]
      },
      {
        "title": "Apliqueu Preferit Resolució",
        "description": "Seleccioneu 1080p 60FPS o 4K 60FPS. el reproductor transitions sense interrupcions sense interrupting àudio reproducció.",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Emmagatzematge intermedi"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "Com a Utilitzeu imatge dins la imatge (PiP) i Mini Reproductor",
    "summary": "imatge dins la imatge (PiP) permet vostè visualització anime episodis a a floating mini finestra mentre ús de altre aplicacions o navegació KuroTube.",
    "prerequisites": "imatge dins la imatge (PiP) permís és a vostre Android dispositiu sistema paràmetres.",
    "notes": "A tanqueu el PiP finestra, simplement arrossegueu ho onto el descarta X al inferior de vostre pantalla.",
    "steps": [
      {
        "title": "Reproduïu Vídeo a Estàndard o Pantalla completa Vegeu",
        "description": "Comenceu playing vostre triat anime vídeo, després toqueu el pantalla a pantalla el reproductor barra de control.",
        "keywords": [
          "barra de control",
          "Anime Vídeo"
        ]
      },
      {
        "title": "Toqueu el imatge dins la imatge Icona",
        "description": "Toqueu el PiP (dual-pantalla) botó al inferior reproductor controls, o premeu vostre Android Inici botó/gest mentre reproducció és actiu.",
        "keywords": [
          "PiP Icona",
          "Dual Pantalla",
          "Inici Botó"
        ]
      },
      {
        "title": "Moveu i Canvieu la mida el Mini Finestra",
        "description": "Arrossegueu el floating finestra a qualsevol cantonada de vostre pantalla o canvieu la mida ho ús de a two-finger pinch-a-zoom gest.",
        "keywords": [
          "Floating Finestra",
          "Pinch-to-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Teatre mode i Pantalla Auto-Rotation Paràmetres",
    "summary": "Teatre mode proporciona a cinematogràfic visualització fotograma per widening el reproductor al finestra de visualització sense hiding comentaris o descripcions.",
    "notes": "Podeu bloqueig pantalla orientació a eviteu accidental rotation ús del Rotation Bloqueig activeu al ràpida reproductor menú.",
    "steps": [
      {
        "title": "Obriu Vídeo Pantalla Controls",
        "description": "Toqueu el playing vídeo pantalla i localitzeu el Teatre mode icona al costat dret del barra de control.",
        "keywords": [
          "Teatre mode",
          "Vídeo Controls"
        ]
      },
      {
        "title": "Canvia a Cinematogràfic Pantalla completa Orientació",
        "description": "Toqueu el Pantalla completa botó o rotate vostre telèfon a paisatge orientació si sistema Auto-Rotate és a.",
        "keywords": [
          "Pantalla completa",
          "Auto-Rotate",
          "Paisatge"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Subtítols, Timing Sincronització, i Text Donant estil",
    "summary": "KuroTube admet oficial i comunitat multi-idioma subtítols amb nítids, personalitzables tipografia adaptada per a telèfon intel·ligent pantalles.",
    "notes": "Si subtítols lag darrere character diàleg per a pocs milliseconds, utilitzeu el Subtitular Sincronització lliscador al avançat menú.",
    "steps": [
      {
        "title": "Activeu a Closed Subtítols",
        "description": "Toqueu el CC icona al reproductor barra a activeu subtítols immediatament.",
        "keywords": [
          "CC Icona",
          "Closed Subtítols",
          "Subtítols"
        ]
      },
      {
        "title": "Trieu Disponible Idioma",
        "description": "Seleccioneu vostre preferit idioma, com ara com Bahasa Indonesia o Anglès, del subtitular idioma llista.",
        "keywords": [
          "Indonesian",
          "Anglès",
          "Official Subtítols"
        ]
      },
      {
        "title": "Ajusteu Text Mida i Fons Contrast",
        "description": "Aneu a Reproductor Paràmetres > Subtitular Estil a ajusteu tipus de lletra mida (Petit, Mitjana, Gran) i drop-shadow contrast.",
        "keywords": [
          "Subtitular Estil",
          "Tipus de lletra Mida",
          "Publiquen Ombra"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Àudio Pistes (Originals Seiyuu vs. Indonesian Dub)",
    "summary": "Selected anime títols a KuroTube inclou multi-track àudio, permetent vostè a canvia entre originals Japanese veu acting i oficial Indonesian dubbing.",
    "notes": "Dual àudio availability depends al licensing condicions de cada anime distributor al plataforma.",
    "steps": [
      {
        "title": "Obriu Àudio Pista Menú",
        "description": "Toqueu el icona d’engranatgea al reproductor controls i Trieu Àudio Pista.",
        "keywords": [
          "icona d’engranatgea",
          "Àudio Pista"
        ]
      },
      {
        "title": "Seleccioneu Character Veu Idioma",
        "description": "Trieu Japanese (Originals) o Indonesian (Dub). Àudio canvia a l’instantani sense reiniciant reproducció del començant.",
        "keywords": [
          "Japanese Àudio",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Estalvi Mòbil Dades i Optimizing Xarxa Ús",
    "summary": "A reduïu mòbil dades ús mentre traveling o a metered xarxes, KuroTube ofertes a intel·ligent Dades Estalvi mode.",
    "notes": "Un cop vostre dispositiu reconnects a Wi-Fi, vídeo qualitat automàticament torna a vostre més alt preferiuència.",
    "steps": [
      {
        "title": "Obriu Aplicació Paràmetres",
        "description": "Obriu Paràmetres del navegació barra lateral o vostre perfil icona.",
        "keywords": [
          "Paràmetres",
          "Dades Estalvi"
        ]
      },
      {
        "title": "Activeu Dades Estalvi mode",
        "description": "Activeu al Dades Estalvi activeu. Aquest automàticament caps retransmissió resolució a 480p sempre que a mòbils xarxa és detected.",
        "keywords": [
          "Dades Estalvi",
          "480p Cap",
          "Mòbils Xarxa"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "Com a Baixeu Vídeos i Visualització Sense connexió",
    "summary": "Podeu deseu anime vídeos a local aplicació emmagatzematge a visualització en qualsevol moment a flights o a areas sense mòbil reception.",
    "prerequisites": "A menys 500 MB de gratuït intern emmagatzematge space a vostre dispositiu.",
    "notes": "Baixat vídeos són system-xifrat i desat de manera segura dins KuroTube's intern aplicació directory.",
    "steps": [
      {
        "title": "Seleccioneu a Vídeo a Baixeu",
        "description": "Obriu el visualització pàgina del anime vídeo vostè voleu a deseu localment.",
        "keywords": [
          "Local Emmagatzematge",
          "Baixeu Vídeo"
        ]
      },
      {
        "title": "Toqueu el Baixeu Botó",
        "description": "al barra d’accions beneath el vídeo títol, toqueu Baixeu (Sense connexió). Trieu vostre preferit baixeu qualitat (Estàndard 480p o HD 720p).",
        "keywords": [
          "Baixeu",
          "Sense connexió Deseu",
          "Baixeu Qualitat"
        ]
      },
      {
        "title": "Accés Desat Vídeos a Sense connexió Biblioteca",
        "description": "Un cop desat, vídeos podeu ser played en qualsevol moment de Sense connexió Baixades al Perfil pestanya amb zero mòbil dades obligatori.",
        "keywords": [
          "Sense connexió Baixades",
          "Zero Dades"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Vídeo Reproducció Velocitat de 0.25x a 2.0x",
    "summary": "Ajusteu reproducció velocitat a pausa avall sakuga animació marcs a lent moviment o velocitat a través de episodi recaps.",
    "steps": [
      {
        "title": "Obriu Reproducció Velocitat Menú",
        "description": "Toqueu el icona d’engranatgea al reproductor i Seleccioneu Reproducció Velocitat.",
        "keywords": [
          "Reproducció Velocitat",
          "Lent Moviment"
        ]
      },
      {
        "title": "Seleccioneu Desitjat Velocitat Multiplier",
        "description": "Trieu 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, o 2.0x. Àudio pitch és automàticament preservat així voices queden natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Ús de doble toc Gestos a Fast-Forward i Rewind",
    "summary": "Ometeu scenes o torneu a reproduir key diàleg lines a l’instantani sense manualment dragging el progrés barra.",
    "steps": [
      {
        "title": "doble toc el Dret o costat esquerre",
        "description": "doble toc el costat dret del reproductor a ometeu endavant 10 segons, o el costat esquerre a rewind 10 segons.",
        "keywords": [
          "Double Toqueu",
          "Cerca 10s"
        ]
      },
      {
        "title": "Personalitzeu Cerca Pas Durada",
        "description": "Podeu personalitzeu el jump interval (5, 10, 15, o 30 segons) dins Reproductor Paràmetres.",
        "keywords": [
          "Cerca Interval",
          "Reproductor Gestos"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Pantalla Brillantor i Volum amb Llisqueu Gestos",
    "summary": "A pantalla completa mode, vertical swipes a qualsevol dels dos lateral ajusteu brillantor i àudio volum sense obertura sistema panels.",
    "steps": [
      {
        "title": "Llisqueu costat esquerre per a Brillantor",
        "description": "A pantalla completa mode, llisqueu amunt o avall al esquerre half del pantalla a ajusteu pantalla brillantor.",
        "keywords": [
          "Pantalla Brillantor",
          "Llisqueu Gest"
        ]
      },
      {
        "title": "Llisqueu costat dret per a Multimèdia Volum",
        "description": "Llisqueu amunt o avall al dret half del pantalla a aixequen o inferior Android multimèdia volum smoothly.",
        "keywords": [
          "Multimèdia Volum",
          "Àudio Sincronització"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Activació Ometeu Introducció i Ometeu Outro Botons",
    "summary": "Durant multi-episode marathons, el automàtic Ometeu Introducció botó jumps vostè straight al principal història.",
    "steps": [
      {
        "title": "Activeu Introducció Markers a Reproductor Paràmetres",
        "description": "Aneu a Paràmetres > Reproducció i activeu Mostreu Ometeu Introducció & Outro Botons.",
        "keywords": [
          "Ometeu Introducció",
          "Outro",
          "Binge Visualització"
        ]
      },
      {
        "title": "Toqueu Ometeu quan el Obertura Tema Comença",
        "description": "A floating Ometeu Introducció botó apareix per a 8 segons al començant del obertura sequence.",
        "keywords": [
          "Ometeu Botó",
          "Obertura Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Vídeo Capítols i Segment Marques de temps",
    "summary": "Long-form vídeos com ara com anime ressenyes o OST compilations funció capítol markers així podeu jump straight a específic segments.",
    "steps": [
      {
        "title": "Vegeu Segments al Progrés Barra",
        "description": "Avís el divider ticks al llarg del progrés barra beneath el reproductor marcant boundaries entre capítols.",
        "keywords": [
          "Vídeo Capítols",
          "Progrés Segments"
        ]
      },
      {
        "title": "Obriu Complet Capítol Llista",
        "description": "Toqueu el capítol etiqueta següent al temporitzador a vegeu el completeu capítol llista amb previsualització miniatures.",
        "keywords": [
          "Capítol Llista",
          "Marques de temps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Activació Automàtic Bucle mode per a Música Vídeos",
    "summary": "Escolta a vostre preferit anime obertura, OST, o remescla a continuous repetiu per activació Bucle mode.",
    "steps": [
      {
        "title": "Obriu Reproductor Addicional Opcions",
        "description": "Toqueu el icona d’engranatgea mentre playing a música vídeo o qualsevol clip.",
        "keywords": [
          "Bucle Vídeo",
          "Repetiu Reproducció"
        ]
      },
      {
        "title": "Activeu al Bucle Activeu",
        "description": "Activeu a Bucle. el vídeo vol sense interrupcions reinicieu de 0:00 com aviat com ho acaba.",
        "keywords": [
          "Anime Música",
          "Repetiu"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Next-Episode Reproducció automàtica",
    "summary": "Reproducció automàtica automàticament queues i plays el següent episodi o relacionat vídeo després de a 5-segon compte enrere al final.",
    "steps": [
      {
        "title": "Localitzeu el Reproducció automàtica Activeu A sobre el Reproductor",
        "description": "al principal reproductor superposició o a sobre el Amunt Següent llista, localitzeu el Reproducció automàtica activeu canvia.",
        "keywords": [
          "Reproducció automàtica",
          "Següent Episodi"
        ]
      },
      {
        "title": "Activeu a o Desas Desitjat",
        "description": "Activeu ho a per a continuous reproducció, o activeu ho desactivat si vostè voleu reproducció a aturada després de a únic vídeo.",
        "keywords": [
          "Reproducció automàtica Canvia",
          "Automàtic Aturada"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Ús de Pantalla Bloqueig a Eviteu Accidental Touches",
    "summary": "Toqueu bloqueig desactiva tot reproductor botons i gestos mentre vostè manteniu vostre telèfon comfortably.",
    "steps": [
      {
        "title": "Toqueu el Bloqueig Icona a Pantalla completa",
        "description": "Entra pantalla completa mode i toqueu el Padlock (Pantalla Bloqueig) icona al inferior barra de control.",
        "keywords": [
          "Pantalla Bloqueig",
          "Toqueu Bloqueig"
        ]
      },
      {
        "title": "Desbloqueu amb Toqueu i Manteniu",
        "description": "A restauració reproductor controls, toqueu el pantalla un cop i premeu i manteniu el Desbloqueu botó per a 1 segon.",
        "keywords": [
          "Desbloqueu",
          "Accidental Toqueu Vigileu"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Playing Vídeo Àudio al Fons amb Pantalla Desactivat",
    "summary": "Manteniu escolta a otaku podcasts, anisong pistes, i anime debats al fons fins i tot quan canvi aplicacions o bloquejant vostre pantalla.",
    "steps": [
      {
        "title": "Activeu Fons Reproduïu",
        "description": "Aneu a Paràmetres > Reproducció i activeu Reproduïu Àudio a Fons.",
        "keywords": [
          "Fons Reproduïu",
          "Pantalla Desactivat"
        ]
      },
      {
        "title": "Control mitjançant Android Multimèdia Notificació",
        "description": "quan el aplicació és minimized, pauseu o ometeu pistes directament del Android multimèdia notificació shade.",
        "keywords": [
          "Multimèdia Notificació",
          "Anisong Àudio"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Gestió el Amunt Següent Cua Sense Interrupting Reproducció",
    "summary": "Construïu a sequential cua de vídeos per a vostre visualització sessió mentre el actual vídeo manté playing smoothly.",
    "steps": [
      {
        "title": "Toqueu el de tres punts Menú a Recomanat Vídeo",
        "description": "Mentre navegació suggested vídeos a sota el reproductor, toqueu el de tres punts menú a qualsevol vídeo targeta.",
        "keywords": [
          "Reproduïu Cua",
          "Amunt Següent"
        ]
      },
      {
        "title": "Seleccioneu Afegiu a Cua",
        "description": "Trieu Afegiu a Cua a append al final, o Reproduïu Següent a place ho immediatament següent a line.",
        "keywords": [
          "Reproduïu Següent",
          "Gestioneu Cua"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Vídeo a Ompliu el Sencer Telèfon Pantalla (Zoom-a-Fill)",
    "summary": "Eliminate negres pillarbox barres a tall telèfon intel·ligent mostra (20:9 o 21:9) amb un outward pessigueu gest.",
    "steps": [
      {
        "title": "Entra Complet Paisatge mode",
        "description": "Entra pantalla completa mode primer així el complet pantalla canvas és actiu.",
        "keywords": [
          "Zoom a Ompliu",
          "20:9 Aspecte Relació"
        ]
      },
      {
        "title": "Perform a Two-Finger Pessigueu Out",
        "description": "Spread dos fingers al vídeo a expand al bezel edges, i pessigueu inward a revert a native 16:9.",
        "keywords": [
          "Pessigueu Zoom",
          "Original Relació"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Veure HDR Vídeos i Alta Dinàmic Interval Paràmetres",
    "summary": "a modern OLED pantalles, HDR-tagged vídeos lliureu richer colors i luminous contrast durant anime battle efectes.",
    "prerequisites": "Dispositiu funcions un HDR10-capable o OLED pantalla panell.",
    "steps": [
      {
        "title": "Comproveu el HDR Insígnia a Qualitat Menú",
        "description": "Toqueu icona d’engranatgea > Vídeo Qualitat i trieu a resolució displaying el HDR insígnia (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Pantalla"
        ]
      },
      {
        "title": "Totow Automàtic Peak Brillantor",
        "description": "el reproductor automàticament boosts temporal peak brillantor així dark-scene detalls queden clar.",
        "keywords": [
          "Peak Brillantor",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Emissió KuroTube Vídeos a TV mitjançant Chromecast & Cast",
    "summary": "Enjoy anime a vostre Intel·ligent TV amb família ús de sense fil emissió sobre el mateix Wi-Fi xarxa.",
    "prerequisites": "Tots dos vostre telèfon i Intel·ligent TV són connectat al mateix Wi-Fi xarxa.",
    "steps": [
      {
        "title": "Toqueu el Cast Icona al Reproductor Cantonada",
        "description": "Toqueu el reproductor de vídeo i premeu el icona d'emissió (Cast) al principal.",
        "keywords": [
          "Chromecast",
          "Intel·ligent TV"
        ]
      },
      {
        "title": "Trieu Objectiu Dispositiu",
        "description": "Seleccioneu vostre Intel·ligent TV o Chromecast del llista. Vostre telèfon després acts com a reproducció remote.",
        "keywords": [
          "Remote Control",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Tecnologianical Reproductor Diagnostics (Estadístiques per a Nerds)",
    "summary": "Controleu real-time telemetry com ara com actiu resolució, dropped marcs, vídeo còdec, i xarxa buffer salut.",
    "steps": [
      {
        "title": "Activeu Diagnostics a Paràmetres",
        "description": "Aneu a Paràmetres > Reproducció > Estadístiques per a Nerds i activeu el activeu a.",
        "keywords": [
          "Estadístiques per a Nerds",
          "Dropped Marcs"
        ]
      },
      {
        "title": "Obriu Estadístiques Superposició Durant Reproducció",
        "description": "Toqueu el de tres punts menú al reproductor i Seleccioneu Mostreu Estadístiques per a Nerds a controleu taxa de bits i xarxa salut.",
        "keywords": [
          "AV1 Còdec",
          "Xarxa Taxa de bits"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Activació Cinematogràfic Ambient mode Al voltant del Reproductor",
    "summary": "Ambient mode casts a subtle glow beneath el vídeo fotograma aquest dynamically matches el anime scene's color paleta.",
    "steps": [
      {
        "title": "Obriu Reproductor Pantalla Paràmetres",
        "description": "Mentre veure a estàndard portrait vegeu, toqueu el icona d’engranatgea al reproductor controls.",
        "keywords": [
          "Ambient mode",
          "Color Paleta"
        ]
      },
      {
        "title": "Activeu a Ambient mode",
        "description": "Activeu Ambient mode a soften el transició entre el vídeo fotograma i el fosc OLED fons.",
        "keywords": [
          "Fosc Fons",
          "Cinematogràfic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Ús de Miniatura Previsualitzacions quan Desplaçament el Línia de temps",
    "summary": "Vegeu en directe fotograma miniatures dret a sobre vostre finger mentre dragging el línia de temps a localitzeu el exacte scene vostè voleu.",
    "steps": [
      {
        "title": "Toqueu i Manteniu el Scrubber Thumb",
        "description": "Place vostre finger al reproducció scrubber dot i slide gently esquerre o dret.",
        "keywords": [
          "Línia de temps Desplaçament",
          "Scene Previsualització"
        ]
      },
      {
        "title": "Slide Upward per a Fine Precisió Seeking",
        "description": "Arrossegueu vostre finger lleugerament upward mentre desplaçament a zoom a single-second seeking precisió.",
        "keywords": [
          "Fine Precisió",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Playing High-Resolution Àudio per a Concerts & Música Vídeos",
    "summary": "Vídeos tagged Música / MV lliureu alta velocitat de bits àudio retransmissions a preserveu instrument claredat i vocal nuance.",
    "steps": [
      {
        "title": "Seleccioneu HD Vídeo Qualitat o Superior",
        "description": "Feu segur Dades Estalvi mode o baixa 240p resolució és no actiu.",
        "keywords": [
          "Hi-Res Àudio",
          "Vídeo musical d'anime"
        ]
      },
      {
        "title": "Activeu High-Qualitat Àudio Priority a Paràmetres",
        "description": "Sota Paràmetres > Reproducció, activeu High-Qualitat Àudio Priority per a full-bitrate Opus/AAC retransmissió.",
        "keywords": [
          "Opus Còdec",
          "AAC Taxa de bits"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Activació Estable Volum a Eviteu Sudden Loudness Jumps",
    "summary": "Balances volum nivells entre silenciós diàleg scenes i explosive acció sequences per a comfortable earphone escolta.",
    "steps": [
      {
        "title": "Obriu Vídeo Reproductor Paràmetres",
        "description": "Toqueu el icona d’engranatgea al playing vídeo i localitzeu Addicional Paràmetres.",
        "keywords": [
          "Estable Volum",
          "Àudio Normalization"
        ]
      },
      {
        "title": "Activeu a Estable Volum",
        "description": "Activeu a Estable Volum així dinàmic interval diferències són leveled automàticament a real temps.",
        "keywords": [
          "Dinàmic Interval",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Paràmetre a temporitzador de son per a Late-Night Visualització",
    "summary": "Programa automàtic reproducció pauseu així vídeos don't manteniu en execució overnight si vostè caieu asleep.",
    "steps": [
      {
        "title": "Obriu temporitzador de son Menú",
        "description": "Toqueu el icona d’engranatgea al reproductor i Trieu temporitzador de son.",
        "keywords": [
          "temporitzador de son",
          "Automàtic Pauseu"
        ]
      },
      {
        "title": "Trieu Compte enrere Durada",
        "description": "Seleccioneu 15 minuts, 30 minuts, 60 minuts, o Final de Vídeo. Reproducció pausa automàticament quan el temporitzador expires.",
        "keywords": [
          "Compte enrere",
          "Final de Vídeo"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automàtic Inici Flux Vídeo Previsualitzacions (Inline Previsualització)",
    "summary": "As vostè desplaceu-vos a través del Inici flux, targetes podeu silently reproduïu a passar previsualització amb subtítols així podeu mostra contingut abans de obertura.",
    "steps": [
      {
        "title": "Obriu Inici Flux Reproducció Paràmetres",
        "description": "Aneu a Paràmetres > Aspecte & Aplicació > Reproducció a Fonts.",
        "keywords": [
          "Inline Previsualització",
          "Inici Flux"
        ]
      },
      {
        "title": "Seleccioneu Previsualització Activació mode",
        "description": "Trieu Sempre a, Wi-Fi Només a deseu mòbil dades, o Desactivat.",
        "keywords": [
          "Wi-Fi Només",
          "Deseu Dades"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Unint-vos Programat Estrenes a Real Temps",
    "summary": "Estrenes deixeu aficionats visualització a brand-new episodi o música vídeo together al exacte mateix segon alongside el creador.",
    "steps": [
      {
        "title": "Toqueu Notifiqueu Me al Estrena Targeta",
        "description": "a compte enrere Estrena targeta, toqueu Notifiqueu Me a rebeu un alerten 5 minuts abans de retransmissió comença.",
        "keywords": [
          "Estrena",
          "Notifiqueu Me"
        ]
      },
      {
        "title": "Uniu-vos el Esperant Sala i En directe Xateja",
        "description": "Obriu el visualització pàgina abans del compte enrere acaba a xateja en directe amb altre aficionats i el creador.",
        "keywords": [
          "Esperant Sala",
          "En directe Xateja"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Activació AI traducció automàticad Subtítols quan Vostre Idioma És Que falta",
    "summary": "Utilitzeu intel·ligent AI subtitular traducció a convert Japanese o Anglès subtítols a vostre preferit idioma al fly.",
    "steps": [
      {
        "title": "Activeu a Subtítols Primer",
        "description": "Toqueu el CC icona i obriu Reproductor Paràmetres > Subtítols.",
        "keywords": [
          "traducció automàtica",
          "AI Subtítols"
        ]
      },
      {
        "title": "Seleccioneu traducció automàtica a Vostre Idioma",
        "description": "Toqueu traducció automàtica i Trieu vostre desitjat objectiu idioma del llista.",
        "keywords": [
          "Objectiu Idioma",
          "AI Traducció"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Paràmetre Separeu Per defecte Vídeo Qualitat per a Wi-Fi i Mòbil Dades",
    "summary": "Configureu automàtic qualitat perfils així el reproductor defaults a 1080p60 a Wi-Fi i dades-saving resolució a mòbils xarxes.",
    "steps": [
      {
        "title": "Obriu Vídeo Qualitat Preferiuències",
        "description": "Navegueu a Paràmetres > Reproducció > Qualitat Preferiuències.",
        "keywords": [
          "Qualitat Preferiuències",
          "Wi-Fi vs Mòbils"
        ]
      },
      {
        "title": "Assign Perfils per a Cada Xarxa Type",
        "description": "Trieu Superior Imatge Qualitat per a Wi-Fi i Dades Estalvi per a Mòbil Xarxes.",
        "keywords": [
          "Xarxa Perfil",
          "Automàtic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Com a Navegueu el 60FPS Vertical Flux a KuroShorts",
    "summary": "KuroShorts lliura snappy 60FPS vertical clips podeu llisqueu a través de smoothly amunt o avall.",
    "steps": [
      {
        "title": "Obriu el Shorts Pestanya a Navegació",
        "description": "Toqueu el KuroShorts icona al barra de navegació inferior a phones o el costat esquerrebar a tauletes.",
        "keywords": [
          "Shorts Pestanya",
          "Vertical Navegació"
        ]
      },
      {
        "title": "Llisqueu Vertically Entre Clips",
        "description": "Llisqueu fins a avanceu al següent clip o llisqueu avall a torneu al anterior un.",
        "keywords": [
          "Vertical Llisqueu",
          "60FPS Clips"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Tendència Àudio i Música De Un altre KuroShort",
    "summary": "Mostra viral anisong pistes o així clips de existing Shorts directament a vostre teniu vertical creation.",
    "steps": [
      {
        "title": "Toqueu el Spinning Àudio Disc a Inferior Dret",
        "description": "Mentre veure a Curt, toqueu el rotating música disc icona al inferior dret cantonada.",
        "keywords": [
          "Àudio Disc",
          "Tendència So"
        ]
      },
      {
        "title": "Seleccioneu Utilitzeu Aquest So",
        "description": "al així detalls pàgina, toqueu Utilitzeu Aquest So per obrir el Shorts càmera preloaded amb el pista.",
        "keywords": [
          "Utilitzeu Aquest So",
          "Shorts Càmera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Addició Timed Text Overlays al KuroShorts Editor",
    "summary": "Afegiu diàleg subtítols o punchline overlays aquest apareix i disappear a exacte moments a vostre Curt.",
    "steps": [
      {
        "title": "Obriu el Shorts Edició Pantalla",
        "description": "Després de selecting o gravació vostre vertical clip, toqueu el Text (Aa) tool.",
        "keywords": [
          "Timed Text",
          "Shorts Editor"
        ]
      },
      {
        "title": "Ajusteu Text Pantalla Durada",
        "description": "Type vostre text, toqueu el text bubble, i Trieu Timing a arrossegueu comenceu i final punts al llarg del línia de temps.",
        "keywords": [
          "Línia de temps",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Enllaçant a Long-Form Relacionat Vídeo Dins a KuroShort",
    "summary": "Envieu Shorts espectadors straight a vostre complet episodi o long-form Vídeo musical d'anime ús de a clickable Relacionat Vídeo enllaç.",
    "steps": [
      {
        "title": "Obriu Shorts Pengen Detalls",
        "description": "al pengen detalls pantalla abans de publishing vostre Curt, toqueu Relacionat Vídeo.",
        "keywords": [
          "Relacionat Vídeo",
          "Shorts Enllaç"
        ]
      },
      {
        "title": "Seleccioneu a Complet Vídeo De Vostre Canal",
        "description": "Trieu a relevant full-length vídeo. A clickable enllaç chip apareix dret a sobre el Curt títol.",
        "keywords": [
          "Shorts Enllaç",
          "Vídeo Promoció"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Aplicació Color Filtres i Anime Efectes al Shorts Recorder",
    "summary": "Milloreu vostre footage amb color grading presets m'agrada cyberpunk neon, sakura pastel, o cinematogràfic anime contrast.",
    "steps": [
      {
        "title": "Obriu el Filtra Panell a Shorts Càmera",
        "description": "Toqueu el Filtres icona al dret barra d’eines del Shorts càmera interfície.",
        "keywords": [
          "Anime Filtres",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Previsualització i Seleccioneu Vostre Preset",
        "description": "Llisqueu a través de presets en directe i toqueu vostre preferit aspecte abans de gravació.",
        "keywords": [
          "Sakura Pastel",
          "Color Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Ús de Green Pantalla Amb Personalitzat Anime Backgrounds",
    "summary": "Substituïu vostre físic fons amb fotos o clips de vostre galeria mentre filming anime reaccions.",
    "steps": [
      {
        "title": "Trieu Green Pantalla al Shorts Càmera",
        "description": "Toqueu el Green Pantalla icona al lateral barra d’eines del Shorts càmera.",
        "keywords": [
          "Green Pantalla",
          "Fons"
        ]
      },
      {
        "title": "Trieu Fons Multimèdia i Ajusteu Posició",
        "description": "Seleccioneu a backdrop de vostre dispositiu, després pessigueu i arrossegueu en canviar la mida o reposition yourself.",
        "keywords": [
          "Anime Reacció",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Originals Àudio i Fons Música Volum a Shorts",
    "summary": "Assegureu-vos vostre comentari veu queda nítids i intelligible sobre energetic anisong fons pistes.",
    "steps": [
      {
        "title": "Obriu Volum Mixer al Shorts Editor",
        "description": "Mentre edició vostre clip, toqueu el Àudio Mixer lliscador icona.",
        "keywords": [
          "Àudio Mixer",
          "Narration Volum"
        ]
      },
      {
        "title": "Saldo Originals So i Música Pista Sliders",
        "description": "Establiu Originals So a 85–100% i inferior Música Pista Volum a al voltant de 20–35%.",
        "keywords": [
          "Música Pista",
          "Original So"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Llarg KuroTube Vídeos A Shorts Clips",
    "summary": "Activeu iconic long-form moments a KuroShorts clips amb automàtic attribution torneu al originals creador.",
    "steps": [
      {
        "title": "Toqueu Remescla A sota el Source Vídeo",
        "description": "quan veure a remix-activada vídeo, toqueu Remescla i Seleccioneu Talleu a a Curt.",
        "keywords": [
          "Remescla Shorts",
          "Automàtic Attribution"
        ]
      },
      {
        "title": "Seleccioneu Amunt a a 60-Segon Segment",
        "description": "Arrossegueu el selector box a captura fins a 60 segons, després continueu al editor.",
        "keywords": [
          "Retalla Clip",
          "60 Segons"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting a Personalitzat Versió Fotograma per a Vostre KuroShort",
    "summary": "Trieu el sharpest fotograma de vostre vertical vídeo a represent ho a vostre canal graella i cerca.",
    "steps": [
      {
        "title": "Toqueu el Llapis Icona a Versió Previsualització",
        "description": "al Shorts pengen detalls pantalla, toqueu el llapis icona sobre el versió miniatura previsualització.",
        "keywords": [
          "Versió Fotograma",
          "Shorts Miniatura"
        ]
      },
      {
        "title": "Fregueu a Vostre Ideal Fotograma i Confirmeu",
        "description": "Slide el scrubber al clearest fotograma i toqueu Fet.",
        "keywords": [
          "Fotograma Selector",
          "Canal Perfil"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Posant en pausa, Desplaçament, i Visualització Comentaris al Shorts Reproductor",
    "summary": "Apreneu ràpida controls al vertical Shorts reproductor, including lectura respostes i desplaçament a moments.",
    "steps": [
      {
        "title": "Toqueu Un cop a Pauseu i Repreneu",
        "description": "Toqueu el centre del pantalla a pauseu reproducció i reveal el inferior línia de temps scrubber.",
        "keywords": [
          "Pauseu Shorts",
          "Cerca Barra"
        ]
      },
      {
        "title": "Toqueu Comentaris al Dret Action Column",
        "description": "Toqueu el comentaris bubble al costat dret per obrir el comentaris sheet mentre reproducció continua.",
        "keywords": [
          "Shorts Comentaris",
          "Comenta Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Estalvi Preferit Sons per a Upcoming Shorts Projects",
    "summary": "Marcador popular música o diàleg clips a vostre personal collection així Ells són a punt sempre que vostè pel·lícula.",
    "steps": [
      {
        "title": "Obriu el Shorts Àudio Detall Pàgina",
        "description": "Toqueu el podeuçó títol o així name al inferior del Shorts reproductor.",
        "keywords": [
          "Deseu So",
          "Música Collection"
        ]
      },
      {
        "title": "Toqueu Afegiu a Preferits",
        "description": "Toqueu el Marcador icona a botiga el pista sota el Desat pestanya a vostre així selector.",
        "keywords": [
          "Marcador Àudio",
          "Desat Pestanya"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Ús de Mans lliures Compte enrere Gravació Timers",
    "summary": "el 3s o 10s compte enrere temporitzador permet cosplayers i ball versió creadors obteniu a posició hands-gratuït.",
    "steps": [
      {
        "title": "Toqueu el Stopwatch Icona al Shorts Càmera",
        "description": "al dret càmera barra d’eines, toqueu Temporitzador abans de començant vostre agafeu.",
        "keywords": [
          "Càmera Temporitzador",
          "Cosplay Versió"
        ]
      },
      {
        "title": "Trieu Compte enrere Retard i Aturada Punt",
        "description": "Trieu a 3s o 10s retard i arrossegueu el marker a establiu a gravació automàticament atura.",
        "keywords": [
          "Compte enrere",
          "Automàtic Aturada"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Gravació Multi-Segment Shorts i Undoing el Darrer Clip",
    "summary": "Cinema múltiples agafa a un Curt i desfés vostre darrer agafeu sense perdre earlier clips.",
    "steps": [
      {
        "title": "Toqueu o Manteniu Gravació per a Cada Segment",
        "description": "Gravació el primer segment, pauseu, canvieu càmera angle, i gravació vostre següent segment.",
        "keywords": [
          "Multi-Segment",
          "Clip Transició"
        ]
      },
      {
        "title": "Utilitzeu Desfés Si a Agafeu Va Incorrecte",
        "description": "Toqueu el curved Desfés fletxa següent al gravació botó a discard només el més recents segment.",
        "keywords": [
          "Desfés Clip",
          "Anterior Clip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Ús del Alineeu Tool per a Seamless Cosplay Transitions",
    "summary": "el Alineeu superposició mostra a faint ghost de vostre anterior clip’s darrer fotograma així outfit swaps line amunt sense interrupcions.",
    "steps": [
      {
        "title": "Gravació Vostre Obertura Agafeu Primer",
        "description": "Cinema vostre initial agafeu a posició, després pauseu gravació.",
        "keywords": [
          "Alineeu Tool",
          "Cosplay Transició"
        ]
      },
      {
        "title": "Activeu al Alineeu Ghost Superposició",
        "description": "Toqueu el Alineeu icona al càmera barra d’eines a match vostre pose al anterior fotograma.",
        "keywords": [
          "Ghost Superposició",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Addició a Voiceover Després de Edició Vostre Shorts Clips",
    "summary": "Gravació comentari o narration sobre sakuga talls un cop vostre visual línia de temps és assembled.",
    "steps": [
      {
        "title": "Obriu el Post-Capture Editeu Pantalla",
        "description": "Confirmeu captura al càmera pantalla i toqueu el Micròfon (Voiceover) icona al inferior.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Gravació Voiceover Al llarg del Línia de temps",
        "description": "Moveu el playhead a vostè voleu a parla i manteniu el micròfon botó a gravació.",
        "keywords": [
          "Línia de temps",
          "Veu Gravació"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Lectura Rendiment & Retenció Analítiques per a KuroShorts",
    "summary": "Pista Viewed vs. Swiped Fora metrics a Estudi a measure com effectively vostre primer 3 segons hook espectadors.",
    "steps": [
      {
        "title": "Obriu el Shorts Contingut Pestanya a Creador Estudi",
        "description": "Aneu a Creador Estudi > Contingut > Shorts i Seleccioneu a clip.",
        "keywords": [
          "Shorts Analítiques",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Retenció i Bucle Velocitat",
        "description": "Comproveu el percentage de espectadors acabant el Curt i average bucle replays.",
        "keywords": [
          "Públic Retenció",
          "Bucle Velocitat"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Donant Comentaris quan Shorts Recomanacions No Ajust Vostre Interests",
    "summary": "Ajuda el KuroShorts flux filtra fora off-topic clips així recomanacions enfocament a vostre preferit anime genres.",
    "steps": [
      {
        "title": "Obriu Tres Punts al Curt",
        "description": "Toqueu el de tres punts menú icona mentre visualització el Curt.",
        "keywords": [
          "no Interessat",
          "Shorts Personalization"
        ]
      },
      {
        "title": "Seleccioneu no Interessat o No Recomaneu Canal",
        "description": "el reproductor skips el clip i immediatament tunes vostre Shorts taste perfil.",
        "keywords": [
          "No Recomaneu",
          "Flux Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Girant a Automàtic Subtítols per a KuroShorts Reproducció",
    "summary": "Seguiu spoken Shorts amb automàtic subtítols fins i tot mentre veure silenciat a públic.",
    "steps": [
      {
        "title": "Toqueu Tres Punts al Shorts Pantalla",
        "description": "Dins el Shorts reproductor, toqueu tres punts i Seleccioneu Subtítols.",
        "keywords": [
          "Shorts Subtítols",
          "Silenciat mode"
        ]
      },
      {
        "title": "Seleccioneu un Disponible Subtitular Idioma",
        "description": "Seleccioneu Anglès o Bahasa Indonesia a es mostren synchronized subtítols a sobre el títol àrea.",
        "keywords": [
          "Transcription",
          "Accessibilitat"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Addició Interactiu Enquesta Adhesius Dins KuroShorts",
    "summary": "Pregunteu espectadors a vote a preferit caràcters o següent episodi ideas directament mitjançant interactiu Shorts enquesta adhesius.",
    "steps": [
      {
        "title": "Trieu Enquesta o Q&A Adhesiu a Editor",
        "description": "Toqueu el Adhesius icona al Shorts editeu pantalla després de gravació.",
        "keywords": [
          "Enquesta Adhesiu",
          "Espectador Interacció"
        ]
      },
      {
        "title": "Ompliu a Vostre Question i Responeu Choices",
        "description": "Entra a curt avís amb 2 a 4 choices i posició ho dins el segur pantalla àrea.",
        "keywords": [
          "Ràpida Enquesta",
          "Segur Àrea"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Compartició KuroShorts Clips a Messaging Aplicacions o Social Multimèdia",
    "summary": "Compartiu directe enllaços o exporta vertical clips amb vostre canal marca d'aigua per a cross-platform promoció.",
    "steps": [
      {
        "title": "Toqueu el Compartiu Fletxa al Shorts Pantalla",
        "description": "Toqueu el Compartiu fletxa al right-hand acció column.",
        "keywords": [
          "Compartiu Shorts",
          "Còpia Enllaç"
        ]
      },
      {
        "title": "Trieu a Objectiu Aplicació o Còpia el Curt Enllaç",
        "description": "Trieu qualsevol instal·lat social aplicació o toqueu Còpia Enllaç.",
        "keywords": [
          "Curt URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Sincronització Clip Talls Automàticament a Música Beats",
    "summary": "Auto-Beat Sincronització trims a sequence de fotos o anime talls automàticament a match el tempo de vostre triat pista.",
    "steps": [
      {
        "title": "Seleccioneu Múltiples Galeria Clips per a Shorts",
        "description": "Toqueu Galeria al Shorts càmera i trieu 3 a 10 clips o fotos.",
        "keywords": [
          "Auto-Beat Sincronització",
          "AMV Shorts"
        ]
      },
      {
        "title": "Activeu Automàtic Beat Sincronització",
        "description": "Trieu vostre música pista primer, després activeu Sincronització a Beat així talls snap netament al rhythm.",
        "keywords": [
          "Podeuçó Beat",
          "Automàtic Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Correcció Blurry KuroShorts Qualitat Després de Pengen",
    "summary": "Eviteu excessive recompression i espereu per a server-lateral HD/60FPS encoding a acabeu netament.",
    "steps": [
      {
        "title": "Exporta a 1080x1920 Amb Sufficient Taxa de bits",
        "description": "Exporta a 12–18 Mbps a 60FPS ús de MP4 H.264 abans de pujada a Shorts.",
        "keywords": [
          "Blurry Vídeo",
          "18 Mbps Taxa de bits"
        ]
      },
      {
        "title": "Espereu per a HD Processament Abans de Publishing",
        "description": "Manteniu vostre pengen No llistat per a 5–10 minuts fins a HD 60FPS transcoding acaba abans de canvi a Públic.",
        "keywords": [
          "HD Processament",
          "Públic Visibilitat"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Compatible Vídeo Fitxer Formata i Specification Standards a Estudi KuroTube",
    "summary": "Estudi KuroTube admet a variety de modern vídeo fitxer formata amb alta compression efficiency a lliureu el millor visual qualitat per al comunitat.",
    "notes": "el màxim fitxer mida per vídeo uploaded mitjançant KuroCreator Estudi és 10 GB per vídeo.",
    "steps": [
      {
        "title": "Assegureu-vos Compatible Container Formateu",
        "description": "el sistema admet MP4, WebM, i MKV fitxer containers. We fermament recomaneu ús de H.264, H.265 (HEVC), o AV1 vídeo codecs per a màxim retransmissió efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Còdec",
          "H.264"
        ]
      },
      {
        "title": "Comproveu Aspecte Relació i Resolució",
        "description": "Utilitzeu a 16:9 (horizontal) aspecte relació per a estàndard vídeos amb a mínim resolució de 1280x720 (720p) fins a 3840x2160 (4K).",
        "keywords": [
          "16:9 Relació",
          "1080p Resolució",
          "4K Resolució"
        ]
      },
      {
        "title": "Ajusteu Fotograma Velocitat i Àudio Paràmetres",
        "description": "KuroTube admet constant fotograma rates fins a 60 FPS. Per a àudio pistes, utilitzeu AAC Stereo o Opus codecs amb a mínim taxa de bits de 192 kbps.",
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Guia a Producing i Pujada Vertical KuroShorts Vídeos",
    "summary": "KuroShorts és a powerful way per a creadors a compartiu anime sakuga clips, meme compilations, o música snippets fins a 60 segons llarg a vertical formateu.",
    "notes": "KuroShorts automàticament admet seamless looping reproducció amb gapless música synchronization.",
    "steps": [
      {
        "title": "Prepareu a Vertical Vídeo",
        "description": "Feu segur vostre vídeo té a 9:16 vertical aspecte relació (1080x1920 resolució) i a durada no exceeding 60 segons.",
        "keywords": [
          "9:16 Vertical Formateu",
          "1080x1920",
          "60 Segon Límit"
        ]
      },
      {
        "title": "Pengen mitjançant Creen Shorts Menú",
        "description": "Toqueu el Afegiu (+) botó a principal navegació barra, després Seleccioneu Creen KuroShorts.",
        "keywords": [
          "Afegiu (+) Botó",
          "KuroShorts"
        ]
      },
      {
        "title": "Inclou Relevant Etiquetes",
        "description": "Inclou el #KuroShorts etiqueta i anime categoria al descripció així vostre vídeo és recomanat a espectadors' Shorts fonts.",
        "keywords": [
          "#KuroShorts",
          "Shorts Flux",
          "Anime Categoria"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Guia a Creació i Paràmetre Eye-Catching Anime Miniatures",
    "summary": "la miniatura és el primer element potencials espectadors vegeu a la pàgina d'inici flux. D'alta qualitat miniatures estan provades per per impulsar del vostre vídeo clics velocitat (CTR).",
    "notes": "Eviteu low-resolution imatges o overly petit text així miniatures queden nítids i legible a telèfon intel·ligent pantalles.",
    "steps": [
      {
        "title": "Prepareu a High-Qualitat Imatge Fitxer",
        "description": "Creen a 1280x720 pixel imatge (16:9 aspecte relació) sota 5 MB a PNG o WebP formateu.",
        "keywords": [
          "1280x720",
          "16:9 Relació",
          "PNG Formateu"
        ]
      },
      {
        "title": "Pengen el Imatge al Estudi Formulari",
        "description": "al vídeo pengen detalls pas, toqueu el Pengen Personalitzat Miniatura àrea i trieu el imatge de vostre dispositiu emmagatzematge.",
        "keywords": [
          "Personalitzat Miniatura",
          "Estudi Formulari"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy per a Anime Vídeo Títols, Categoria Etiquetes, i Descripcions",
    "summary": "Ús de accurate anime keywords a títols i etiquetes helps el KuroTube algorithm recomaneu vostre treballa al dret públic.",
    "notes": "Utilitzeu el descripció a llista creador social enllaços, fons música credits, i capítol marques de temps.",
    "steps": [
      {
        "title": "Escriu un Informative Títol",
        "description": "Inclou el anime títol, episodi número o vídeo tema, i visual qualitat etiquetes com ara com [60FPS] o [Vídeo musical d'anime].",
        "keywords": [
          "Informative Títol",
          "[60FPS]",
          "[Vídeo musical d'anime]"
        ]
      },
      {
        "title": "Seleccioneu a Relevant Categoria",
        "description": "Seleccioneu el appropriate principal categoria (Música, Vídeo musical d'anime, Jocs, Tutorial, o Exploration) del categoria dropdown menú.",
        "keywords": [
          "Principal Categoria",
          "Vídeo musical d'anime",
          "Música"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Copyright Normes, Fons Música Licensing, i el ContentID Sistema",
    "summary": "KuroTube upholds intellectual property protecció per a anime estudi licensors i música composers worldwide.",
    "notes": "A ContentID drets d’autor reclamació vol no restringiu reproducció de vostre vídeo llevat que el drets holder submits a específic retirada sol·licitud.",
    "steps": [
      {
        "title": "Enteneu Fair Utilitzeu Política",
        "description": "AMVs (Anime Música Vídeos), ressenyes, i visual analyses són permès com llarg com Ells contain creative transformation i No tornada a penjar complet anime episodis sense permís.",
        "keywords": [
          "Fair Utilitzeu",
          "Creative Transformation",
          "Copyright"
        ]
      },
      {
        "title": "Automatitzat ContentID Escanegeu",
        "description": "quan a vídeo és uploaded, KuroTube's ContentID scanner matches àudio contra nostres licensing base de dades. Si oficially amb llicència música és detected, un automàtic drets d’autor reclamació és compartit amb el drets holder.",
        "keywords": [
          "ContentID",
          "Copyright Reclamació",
          "Música Llicència"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Automàticament Scheduling Vídeo Publica Dates i Vegades",
    "summary": "Pengen múltiples vídeos sobre el cap de setmana i establiu automatitzat estrena horaris així vostre canal queda consistent cada dia.",
    "steps": [
      {
        "title": "Obriu el Visibilitat Pas Mentre Pujada",
        "description": "al Estudi Pengen Vídeo formulari, continueu al final Visibilitat fase.",
        "keywords": [
          "Publica Programa",
          "Visibilitat"
        ]
      },
      {
        "title": "Establiu Dades, Temps, i Temps Zona",
        "description": "Trieu el Programa opció, establiu el dades i òptim estrena hora per a vostre públic, després toqueu Deseu Programa.",
        "keywords": [
          "Automàtic Publica",
          "Estudi Calendari"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Paràmetre Amunt a Estrena per a Música Vídeo Estrenes o Special Episodis",
    "summary": "Estrena pairs a nous vídeo inicia amb en directe xateja i a cinematogràfic compte enrere, girant el estrena a a compartit teatre esdeveniment amb vostre comunitat.",
    "steps": [
      {
        "title": "Programa el Vídeo i Comproveu Establiu com Estrena",
        "description": "al pengen Visibilitat menú, Seleccioneu Programa i comproveu el Establiu com Estrena box.",
        "keywords": [
          "Establiu Estrena",
          "Compte enrere"
        ]
      },
      {
        "title": "Trieu a Compte enrere Tema i Compartiu el Enllaç",
        "description": "Trieu a 2-minut visual compte enrere tema i compartiu el visualització pàginper enllaçar abans del esdeveniment comença.",
        "keywords": [
          "Compte enrere Tema",
          "Visualització Pàgina"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Pujada Multilingüe Subtitular Fitxers a SRT, VTT, o ASS Formateu",
    "summary": "Suport international audiences per attaching múltiples subtitular fitxers translated a diferent idiomes.",
    "steps": [
      {
        "title": "Obriu el Subtítols Menú a Estudi Vídeo Detalls",
        "description": "Aneu a Creador Estudi > Contingut, Seleccioneu el desitjat vídeo, i toqueu el Subtítols pestanya.",
        "keywords": [
          "Pengen SRT",
          "ASS Subtitular",
          "VTT"
        ]
      },
      {
        "title": "Afegiu Idioma i Pengen Text Fitxer",
        "description": "Toqueu Afegiu Idioma, Seleccioneu el objectiu idioma, i pengen el time-sincronitzades .srt o .vtt fitxer.",
        "keywords": [
          "Multi-Language",
          "Temps Sincronització"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Addició Vídeo Capítols (Marques de temps) a Descripcions per a Fàcil Navegació",
    "summary": "Addició sequential marques de temps al vídeo descripció automàticament divideix el reproductor scrubber a net capítol segments.",
    "steps": [
      {
        "title": "Comenceu el Marca de temps Llista a 00:00",
        "description": "al Estudi vídeo descripció box, comenceu el primer llista line amb 00:00 seguit per el obertura capítol títol.",
        "keywords": [
          "00:00",
          "Vídeo Capítols"
        ]
      },
      {
        "title": "Inclou a Menys Tres Sequential Marques de temps",
        "description": "Assegureu-vos cada capítol és a menys 10 segons llarg i listed a ascending chronological ordre (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Capítol Ordre",
          "Vídeo Descripció"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring Final Pantalles a Recomaneu Següent Vídeos",
    "summary": "Utilitzeu el final 5 a 20 segons de a vídeo a pantalla a Subscriviu-vos botó al llarg de amb enllaços a vostre altre llistes de reproducció o vídeos.",
    "steps": [
      {
        "title": "Obriu el Final Pantalla Editor a Estudi",
        "description": "Seleccioneu a vídeo a menys 25 segons llarg a Creador Estudi, després obriu Editor > Final Pantalla.",
        "keywords": [
          "Final Pantalla",
          "Outro Targetes"
        ]
      },
      {
        "title": "Afegiu Vídeo, Llista de reproducció, o Subscriviu-vos Elements",
        "description": "Trieu un disponible plantilla disposició, ajusteu el targeta positions, i toqueu Deseu.",
        "keywords": [
          "Subscriviu-vos Element",
          "Targeta Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Paràmetre a Canal Trailer per a Nous Visitants",
    "summary": "Automàticament mostra un introduction vídeo o vostre millor treballa al very principal de vostre canal pàgina.",
    "steps": [
      {
        "title": "Obriu Canal Customization a Estudi",
        "description": "Aneu a Creador Estudi > Customization > Disposició.",
        "keywords": [
          "Canal Trailer",
          "Canal Disposició"
        ]
      },
      {
        "title": "Trieu Trailer i Destacat Vídeo per a Subscriptors",
        "description": "Assign un vídeo per a non-subscribed visitants i un recents ressalteu vídeo per a tornant subscriptors.",
        "keywords": [
          "Nous Visitants",
          "Tornant Subscriptors"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Gestió Pendent o Incomplete Vídeo Pengen Esborranys",
    "summary": "Vídeos encara pujada o que falta obligatori metadades són automàticament desat com Esborranys fins a vostè són a punt a publica els.",
    "steps": [
      {
        "title": "Accés el Esborranys Filtra a Contingut",
        "description": "Obriu Creador Estudi > Contingut i filtra el visibilitat estat a Esborranys.",
        "keywords": [
          "Pengen Esborranys",
          "Contingut Estat"
        ]
      },
      {
        "title": "Repreneu Edició o Suprimiu Esborranys",
        "description": "Toqueu el esborrany títol a acabeu omplint al descripció, miniatura, i publication programa.",
        "keywords": [
          "Completeu Metadades",
          "Suprimiu Esborrany"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Actualització Títols, Descripcions, i Miniatures Després de Publishing",
    "summary": "Optimitzeu metadades o prova actualitzat miniatures sempre que d'un vídeo publicat clics velocitat té sala per créixer.",
    "steps": [
      {
        "title": "Seleccioneu el Vídeo de Estudi Contingut Llista",
        "description": "Obriu Creador Estudi > Contingut i toqueu el Editeu (llapis) icona al objectiu vídeo.",
        "keywords": [
          "Editeu Vídeo",
          "CTR Optimization"
        ]
      },
      {
        "title": "Actualització Metadades i Toqueu Deseu",
        "description": "Swap la miniatura imatge o refine el títol, després toqueu Deseu al superior dret cantonada. Canvis apliqueu sense restablint vegeu counts.",
        "keywords": [
          "Canvieu Miniatura",
          "Deseu Canvis"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Comenceu, Mig, o Final Vídeo Segments mitjançant Estudi Editor",
    "summary": "Traieu overly llarg esperant pantalles o post-livestream mistakes sense having a suprimiu i tornada a penjar vostre vídeo.",
    "steps": [
      {
        "title": "Obriu Retalla & Talleu Tool a Estudi",
        "description": "Aneu a vídeo detalls a Creador Estudi i Trieu Editor > Retalla & Talleu.",
        "keywords": [
          "Retalla & Talleu",
          "Vídeo Editor"
        ]
      },
      {
        "title": "Marca Ranges a Traieu i Processeu",
        "description": "Arrossegueu el blue retalla identificadors o creen mig divideix, previsualització el resultat, i feu clic Deseu a reprocess al servidor.",
        "keywords": [
          "Mig Talleu",
          "Servidor Processament"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Aplicació Edat Restrictions (18+) i Públic Labeling",
    "summary": "Assegureu-vos madurs-themed anime, intensa horror, o graphic acció scenes són labeled accurately per a comunitat compliance.",
    "steps": [
      {
        "title": "Obriu el Públic Secció a Pengen Detalls",
        "description": "al Estudi pengen/editeu formulari, desplaceu-vos avall al Públic & Edat Restricció secció.",
        "keywords": [
          "Edat Restricció",
          "18+ Contingut"
        ]
      },
      {
        "title": "Seleccioneu Mature Públic Només",
        "description": "Activeu el opció a restringiu vostre vídeo a espectadors aged 18 i sobre quan appropriate.",
        "keywords": [
          "Comunitat Compliance",
          "Edat Filtra"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Addició Paid Promoció i Sponsorship Divulgació Etiquetes",
    "summary": "Espectador transparency és obligatori sempre que vostre vídeo includes paid product ressenyes, joc sponsorships, o endorsements.",
    "steps": [
      {
        "title": "Obriu Avançat Opcions a Vídeo Detalls",
        "description": "Obriu el Editeu Vídeo pàgina a Estudi i toqueu Mostreu Més.",
        "keywords": [
          "Paid Promoció",
          "Sponsorship"
        ]
      },
      {
        "title": "Comproveu Els meus Vídeo Contains Paid Promoció",
        "description": "Activeu el divulgació checkbox així a brief avís bàner apareix al comenceu de reproducció.",
        "keywords": [
          "Sponsor Divulgació",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Comprensió el Visualitzacions, Visualització Temps, i Subscriptor Growth Analítiques Tauler",
    "summary": "Pista vostre canal growth a real temps a través de key metric charts al Creador Estudi tauler.",
    "steps": [
      {
        "title": "Obriu el Analítiques Pestanya a Creador Estudi",
        "description": "Toqueu el Analítiques menú a vostre canal a vegeu a 28-dia rendiment overview.",
        "keywords": [
          "Canal Analítiques",
          "Visualització Hores"
        ]
      },
      {
        "title": "Compare 7, 28, o 90-Dia Ranges",
        "description": "Utilitzeu el dades-range selector al superior dret cantonada a evaluate com cadper penjar drives subscriptor spikes.",
        "keywords": [
          "Key Metrics",
          "Subscriptor Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Lectura Públic Gràfic de retenciós i Drop-off Punts",
    "summary": "el retenció curve ressalta el exacte segons a espectadors ometeu ahead, torneu a reproduir, o sortiu vostre vídeo.",
    "steps": [
      {
        "title": "Seleccioneu a Específic Vídeo a Analítiques",
        "description": "Obriu Analítiques > Contingut i Trieu a full-length vídeo a inspeccioneu retenció detalls.",
        "keywords": [
          "Gràfic de retenció",
          "Drop-off"
        ]
      },
      {
        "title": "Identify Peaks i Valleys al Gràfic",
        "description": "Toqueu spike punts a spot el més replayed scenes i milloreu seccions a espectadors commonly publiquen desactivat.",
        "keywords": [
          "Peak Moments",
          "Contingut Revisió"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Públic Demographics i Actiu Espectador Hores",
    "summary": "Apreneu edat brackets, geographic regions, i el peak hores quan vostre subscriptors són més actiu a KuroTube.",
    "steps": [
      {
        "title": "Obriu el Públic Sub-tab a Analítiques",
        "description": "al Creador Estudi Analítiques pàgina, canvia principal pestanya a Públic.",
        "keywords": [
          "Públic Demographics",
          "Actiu Hores"
        ]
      },
      {
        "title": "Revisió el Espectador Actiu Vegades Heatmap",
        "description": "Aspecte al més fosc morat barres al \"Quan Vostre Espectadors Són a KuroTube\" gràfic per triar òptim pengen vegades.",
        "keywords": [
          "Heatmap",
          "Optimal Pengen Programa"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exportant Canal Analítiques Informes com CSV i Spreadsheets",
    "summary": "Baixeu completeu vídeo rendiment tables per a sponsor decks o producció equip archives.",
    "steps": [
      {
        "title": "Entra Estudi Analítiques Avançat mode",
        "description": "Obriu Analítiques a Creador Estudi i Seleccioneu Vegeu Més / Avançat mode.",
        "keywords": [
          "CSV Exporta",
          "Sponsor Denuncieu"
        ]
      },
      {
        "title": "Toqueu el Exporta Icona al Principal Dret",
        "description": "Seleccioneu CSV (.csv) formateu a baixeu per-vídeo metric breakdowns per a vostre selected dades interval.",
        "keywords": [
          "Vídeo Metrics",
          "Baixeu Denuncieu"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Començant a En directe Retransmissió per a Gameplay o Drawing Sessions",
    "summary": "Interact en directe amb el anime fan comunitat a través de en directe retransmissions fins a 1080p 60FPS.",
    "prerequisites": "Verificat compte amb no actiu guideline avisos al després de 90 dies.",
    "steps": [
      {
        "title": "Obriu Aneu En directe del Creen (+) Botó",
        "description": "Toqueu el Afegiu (+) botó i trieu Aneu En directe, o configureu vostre Retransmissió Key del Estudi tauler.",
        "keywords": [
          "En directe Retransmissió",
          "Retransmissió Key"
        ]
      },
      {
        "title": "Configureu Títol, Categoria, i RTMP Programari",
        "description": "Còpia el Servidor URL i Retransmissió Key a OBS Estudi o Seleccioneu vostre mòbil càmera a aneu en directe immediatament.",
        "keywords": [
          "OBS Estudi",
          "RTMP",
          "60FPS En directe"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Low Latència per a En directe Retransmissió",
    "summary": "Minimize el retard entre vostre micròfon àudio i espectador respostes a En directe Xateja a sota 2 segons.",
    "steps": [
      {
        "title": "Obriu el En directe Control Sala a Estudi",
        "description": "Abans de prement Aneu En directe, desplaceu-vos a Retransmissió Paràmetres al En directe Control Sala.",
        "keywords": [
          "Ultra-Low Latència",
          "En directe Control Sala"
        ]
      },
      {
        "title": "Seleccioneu el Ultra-Low Latència Opció",
        "description": "Trieu Ultra-Low Latència per a snappy real-time xateja interacció, o Normal Latència si prioritizing 4K visual sharpness.",
        "keywords": [
          "Ràpid Resposta",
          "En directe Xateja"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Gestió Automàtic VOD Archives Després de a En directe Retransmissió Acaba",
    "summary": "Deseu en directe retransmissió recordings com VOD vídeos així espectadors qui missed el retransmissió podeu visualització a demand.",
    "steps": [
      {
        "title": "Establiu Post-Stream Arxiu a Públic o No llistat",
        "description": "al En directe Control Sala, establiu post-stream visibilitat a No llistat si vostè planegeu a retalla el introducció abans de fent ho públic.",
        "keywords": [
          "VOD Arxiu",
          "Posterior a l'emissió en directe"
        ]
      },
      {
        "title": "Espereu per a Xateja Torneu a reproduir Processament",
        "description": "En directe xateja logs automàticament sincronització amb el VOD torneu a reproduir dins de a pocs minuts després del retransmissió acaba.",
        "keywords": [
          "Xateja Torneu a reproduir",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing un Erroneous ContentID Copyright Reclamació",
    "summary": "Si vostre vídeo utilitza royalty-gratuït o correctament amb llicència àudio i tanmateix rep un inexacta reclamació, envia a disputa directament a Estudi.",
    "steps": [
      {
        "title": "Obriu Reclamació Detalls al Affected Vídeo",
        "description": "A Creador Estudi > Contingut, toqueu el Copyright Reclamació insígnia al Restrictions column i Trieu Vegeu Detalls.",
        "keywords": [
          "ContentID Dispute",
          "Reclamació Apel·lació"
        ]
      },
      {
        "title": "Trieu Dispute Motiu i Adjunteu Llicència",
        "description": "Seleccioneu \"I hold un oficial license\" o \"Originals work\", adjunteu vostre llicència prova codi, i envia.",
        "keywords": [
          "Llicència Prova",
          "Royalty-Free"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Comprensió Copyright Avisos vs. Estàndard Claims",
    "summary": "Enteneu el implicacions legals i recuperació passos si vostre canal rep a formal drets d’autor retirada avís.",
    "steps": [
      {
        "title": "Comproveu el Avisos Panell a Estudi Tauler",
        "description": "Obriu el Creador Estudi Tauler a comproveu per a qualsevol actiu avisos i seu expiration dates.",
        "keywords": [
          "Copyright Strike",
          "Actiu Strike"
        ]
      },
      {
        "title": "Completeu Copyright School o Sol·licitud Retraction",
        "description": "Avisos darrer 90 dies o podeu ser cleared sooner si el claimant retracts el avís o un apel·lació és upheld.",
        "keywords": [
          "90 Dies",
          "Reclamació Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Ús del KuroTube Lliure de drets Àudio Biblioteca (KuroAudio Biblioteca)",
    "summary": "Baixeu hundreds de gratuït lo-fi instrumentals, anime orchestral pistes, i així efectes amb zero drets d’autor reclamació worries.",
    "steps": [
      {
        "title": "Obriu Àudio Biblioteca a Creador Estudi",
        "description": "Obriu Creador Estudi i Seleccioneu el música nota icona (Àudio Biblioteca) del navegació menú.",
        "keywords": [
          "KuroAudio Biblioteca",
          "Royalty-Free"
        ]
      },
      {
        "title": "Filtra per Mood i Baixeu Pistes",
        "description": "Filtra per genre, tempo, o mood, previsualització el pista, i baixeu d'alta qualitat WAV o MP3 àudio fitxers.",
        "keywords": [
          "Anime Lo-fi",
          "So Efectes"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Ús de Per defecte Descripció Templates a Velocitat Amunt Pujades",
    "summary": "Establiu per defecte text com ara com donation enllaços, gear credits, i estàndard etiquetes a pre-fill a cada nous vídeo pengen.",
    "steps": [
      {
        "title": "Aneu a Estudi Paràmetres > Pengen Defaults",
        "description": "Obriu Creador Estudi > Paràmetres (icona d’engranatgea) i Trieu el Pengen Defaults pestanya.",
        "keywords": [
          "Pengen Defaults",
          "Descripció Plantilla"
        ]
      },
      {
        "title": "Deseu Per defecte Descripció i Visibilitat",
        "description": "Ompliu a vostre descripció boilerplate, Seleccioneu vostre per defecte categoria i idioma, després toqueu Deseu.",
        "keywords": [
          "Per defecte Etiquetes",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Addició Informació Targetes Durant Vídeo Reproducció",
    "summary": "Mostreu a subtle floating enllaç al superior dret cantonada del vídeo sempre que vostè reference a anterior episodi o relacionat llista de reproducció.",
    "steps": [
      {
        "title": "Seleccioneu Targetes al Estudi Vídeo Editor",
        "description": "Obriu vídeo detalls > Editor > Informació Targetes.",
        "keywords": [
          "Informació Targetes",
          "Floating Enllaços"
        ]
      },
      {
        "title": "Establiu Aspecte Marca de temps i Enllaçat Contingut",
        "description": "Moveu el playhead al exacte moment vostè menció el reference, trieu a Vídeo o Llista de reproducció, i deseu.",
        "keywords": [
          "Trigger Marca de temps",
          "Vídeo Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Creació Canal Seccions a Organitzeu Vostre Canal Inici",
    "summary": "Manteniu vostre canal pàgina d'inici neatly organitzat amb dedicated shelves per a Vídeo musical d'animes, KuroShorts, Popular Sèrie, i Pujades més recents.",
    "steps": [
      {
        "title": "Obriu Disposició Customization a Estudi",
        "description": "Navegueu a Creador Estudi > Customization > Disposició > Destacat Seccions.",
        "keywords": [
          "Seccions",
          "Canal Inici"
        ]
      },
      {
        "title": "Afegiu i Reorder Contingut Shelves",
        "description": "Toqueu Afegiu Secció, trieu a categoria o llista de reproducció, després arrossegueu el identificador a rearrange fila ordre.",
        "keywords": [
          "Reorder Rows",
          "Destacat Llistes de reproducció"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Gestió Vídeo Visibilitat: Públic, No llistat, i Privat",
    "summary": "Sabeu quan a utilitzeu No llistat per a enllaçar-només previsualitzacions versus Privat per a intern canal archives.",
    "steps": [
      {
        "title": "Trieu Visibilitat Estat quan Pujada o Edició",
        "description": "Obriu el Visibilitat dropdown al vídeo detalls pàgina dins Creador Estudi.",
        "keywords": [
          "Públic",
          "No llistat",
          "Privat"
        ]
      },
      {
        "title": "Apliqueu el Visibilitat Aquest Fits Vostre Necessita",
        "description": "Trieu Públic per a cerca discovery, No llistat per a enllaçar-shared client previsualitzacions, o Privat així només vostre compte podeu vegeu ho.",
        "keywords": [
          "No llistat",
          "Client Previsualització"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Guia a Ús de Danmaku (Real-Time Floating Pantalla Comentaris)",
    "summary": "Danmaku permet espectador comentaris glide directament al vídeo fotograma a exacte marques de temps, creació un exciting compartit visualització-party atmosphere.",
    "notes": "Danmaku comentaris són moderated automàticament a eviteu llenguatge ofensiu o correu brossa de obstructing el vídeo.",
    "steps": [
      {
        "title": "Activeu a Danmaku Pantalla Superposició",
        "description": "Toqueu el Danmaku speech-bubble icona al inferior reproductor barra a es mostren o amagueu floating comentaris.",
        "keywords": [
          "Danmaku Activeu",
          "Floating Comentaris",
          "Reproductor Barra"
        ]
      },
      {
        "title": "Envieu Vostre Danmaku Comenta",
        "description": "Type vostre missatge o reacció al Danmaku entrada field a sota el vídeo i toqueu Envieu. Vostre comentaris scrolls a a aquest exacte marca de temps.",
        "keywords": [
          "Danmaku Entrada",
          "Real-Time Reacció",
          "Vídeo Marca de temps"
        ]
      },
      {
        "title": "Personalitzeu Danmaku Density i Velocitat",
        "description": "Aneu a Paràmetres > Danmaku Paràmetres a configureu text opacitat, desplaceu-vos velocitat, i màxim visible rows.",
        "keywords": [
          "Text Opacitat",
          "Desplaceu-vos Velocitat",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Comenta moderació, Spoiler Etiquetes, i Profanity Filtratge",
    "summary": "Creadors teniu complet control a manteniu comentaris seccions net, welcoming, i gratuït de unwanted anime spoilers.",
    "notes": "Espectadors podeu també amagueu [Spoiler]-tagged comentaris per activació anti-spoiler protecció a seu perfil paràmetres.",
    "steps": [
      {
        "title": "Obriu Creador Comunitat Paràmetres",
        "description": "Aneu a KuroCreator Estudi > Paràmetres > Comunitat Filtres.",
        "keywords": [
          "KuroCreator Estudi",
          "Comunitat Filtres"
        ]
      },
      {
        "title": "Afegiu Bloquejat Paraules",
        "description": "Afegiu character spoiler keywords o inadequat condicions al automàtic llista de bloqueig.",
        "keywords": [
          "Bloquejat Paraules",
          "Spoiler Filtra",
          "Llista de bloqueig"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Denúncia Negative Comentaris, Odi Veu, i Correu brossa",
    "summary": "KuroTube és built a mutual respect. Usuaris podeu denúncia assetjament, scams, o odi veu per a avís moderació.",
    "notes": "Reporter identities queden estrictament confidential i són mai disclosed al reported compte.",
    "steps": [
      {
        "title": "Obriu el Menú al Objectiu Comenta",
        "description": "Toqueu el vertical de tres punts icona al costat del comentaris vostè voleu a denúncia.",
        "keywords": [
          "Tres Punts",
          "Comenta Menú"
        ]
      },
      {
        "title": "Seleccioneu a Denuncieu Motiu",
        "description": "Trieu un infringement categoria: Correu brossa o Scam, Odi Veu, Unmarked Spoiler, o Assetjament.",
        "keywords": [
          "Denuncieu Motiu",
          "Correu brossa",
          "Odi Veu"
        ]
      },
      {
        "title": "Envia Denuncieu a moderadors",
        "description": "Toqueu Envia Denuncieu. KuroTube moderadors revisió i agafeu acció dins de 24 hores.",
        "keywords": [
          "Envia Denuncieu",
          "KuroTeam moderació"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning a Principal Comenta a Vostre Canal Vídeo",
    "summary": "Creadors podeu fixeu un important comentaris al principal del thread per a corrections, credit enllaços, o announcements.",
    "steps": [
      {
        "title": "Localitzeu el Comenta a Fixeu",
        "description": "Obriu el comentaris thread a vostre canal vídeo i toqueu el de tres punts icona al costat del comentaris.",
        "keywords": [
          "Fixeu Comenta",
          "Principal Comenta"
        ]
      },
      {
        "title": "Seleccioneu Fixeu",
        "description": "Confirmeu pinning. Només un comentaris podeu ser pinned per vídeo a a temps.",
        "keywords": [
          "Principal Comenta",
          "Confirmeu"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Donant a Creador Heart i Replying a Espectadors",
    "summary": "Ressalteu great espectador comentaris ús del Creador Heart insígnia featuring vostre canal avatar.",
    "steps": [
      {
        "title": "Toqueu el Heart Icona Sota a Espectador Comenta",
        "description": "Mentre iniciat a com el canal owner, toqueu el heart icona següent al thumbs-fins botó.",
        "keywords": [
          "Creador Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Automàtic Notificació al Espectador",
        "description": "el commenter rep a notificació showing seu comentaris era hearted per el creador.",
        "keywords": [
          "Heart Notificació",
          "Interacció"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Creació Text, Imatge, i GIF Publicacions a Vostre Canal Comunitat Pestanya",
    "summary": "Compartiu behind-el-scenes actualitzacions, artwork sketches, o memes amb subscriptors sense pujada a complet vídeo.",
    "steps": [
      {
        "title": "Obriu el Comunitat Pestanya a Vostre Canal",
        "description": "Obriu Vostre Canal, canvia al Comunitat pestanya, i toqueu Creen Publicació.",
        "keywords": [
          "Comunitat Pestanya",
          "GIF Publicacions"
        ]
      },
      {
        "title": "Adjunteu Imatges o GIFs i Publica",
        "description": "Escriu vostre actualització, adjunteu fins a 5 imatges o animated GIFs, i toqueu Publicació.",
        "keywords": [
          "Comunitat Imatges",
          "Canal Actualitzacions"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "En execució Text i Imatge Enquestes al Comunitat Pestanya",
    "summary": "Deixeu vostre públic vote a que anime títol vostè hauríeu de revisió següent amb instantani enquestes.",
    "steps": [
      {
        "title": "Trieu Enquesta mode a Comunitat Composer",
        "description": "a vostre canal Comunitat pestanya, toqueu el Enquesta icona al inferior barra d’eines.",
        "keywords": [
          "Comunitat Enquesta",
          "Voting"
        ]
      },
      {
        "title": "Afegiu 2 a 5 Opcions i Publica",
        "description": "Entra vostre question i fins a 5 choices (amb opcional imatges), després toqueu Publicació.",
        "keywords": [
          "Imatge Enquesta",
          "Responeu Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Activació Lent mode a En directe Xateja",
    "summary": "Eviteu xateja flooding quan thousands de espectadors parla simultaneously per addició a període de refredament entre missatges.",
    "steps": [
      {
        "title": "Obriu Xateja Paràmetres a En directe Control Sala",
        "description": "A En directe Retransmissió o Estrena controls, toqueu el icona d’engranatgea dins el En directe Xateja panell.",
        "keywords": [
          "Lent mode",
          "En directe Xateja"
        ]
      },
      {
        "title": "Seleccioneu el Període de refredament Interval a Segons",
        "description": "Activeu a Lent mode i Trieu 5s, 15s, 30s, o 60s entre missatges.",
        "keywords": [
          "Missatge Interval",
          "En directe moderació"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Activació Només per a subscriptors En directe Xateja",
    "summary": "Manteniu en directe conversations focused i protegit de correu brossa bots per restricting xateja a canal subscriptors.",
    "steps": [
      {
        "title": "Obriu En directe Xateja Participant Paràmetres",
        "description": "Toqueu el de tres punts menú al principal del en directe xateja box durant a retransmissió.",
        "keywords": [
          "Subscriptors Només",
          "Anti-Bot"
        ]
      },
      {
        "title": "Activeu a Només per a subscriptors mode & Mínim Durada",
        "description": "Seleccioneu Subscriptors Només i establiu el mínim subscripció edat (com ara com 10 minuts o 1 dia).",
        "keywords": [
          "Subscripció Requirement",
          "Gestionat Xateja"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Comunitat moderadors a Supervise En directe Xateja",
    "summary": "concediu trusted comunitat membres permís a traieu rule-breaking missatges o timeout spammers.",
    "steps": [
      {
        "title": "Afegiu a Usuari Identificador al moderator Llista",
        "description": "Aneu a Creador Estudi > Paràmetres > Comunitat > moderadors.",
        "keywords": [
          "Xateja moderator",
          "Wrench Icona"
        ]
      },
      {
        "title": "Trieu Estàndard o Gestió moderator",
        "description": "Enganxat seu canal URL o @identificador. moderadors pantalla a special blue insígnia beside seu name a en directe xateja.",
        "keywords": [
          "moderator Insígnia",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Ús de [Spoiler] Etiquetes i Episodi Discussion Etiquette",
    "summary": "Protegeixi espectadors qui teniu no vist el més recents episodi i tanmateix per marcant argument detalls amb spoiler etiquetes.",
    "steps": [
      {
        "title": "Comenceu Comentaris amb el [Spoiler] Etiqueta",
        "description": "Type [Spoiler] al començant de vostre comentaris abans de writing recents anime o manga argument detalls.",
        "keywords": [
          "Spoiler Etiqueta",
          "Comunitat Etiquette"
        ]
      },
      {
        "title": "Text Automàticament Blurs Fins a Tapped",
        "description": "Vostre comentaris renders darrere a toqueu-a-reveal superposició així espectadors són no spoiled accidentally.",
        "keywords": [
          "Blur Superposició",
          "Toqueu a Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Activació Personal Anti-Spoiler Protecció a Comentaris & Danmaku",
    "summary": "Automàticament amagueu spoiler-tagged comentaris i bloquejat keywords mentre catching fins a ongoing anime sèrie.",
    "steps": [
      {
        "title": "Obriu Privacitat & Comunitat Paràmetres",
        "description": "Aneu a Paràmetres > Privacitat & Dades > Anti-Spoiler Filtra.",
        "keywords": [
          "Anti-Spoiler",
          "Espectador Protecció"
        ]
      },
      {
        "title": "Activeu a Sense espòilers mode",
        "description": "Canvia a Amagueu Spoiler Comentaris així risky remarks queden collapsed llevat que vostè Trieu a reveal els.",
        "keywords": [
          "Amagueu Spoilers",
          "Collapsed Comentaris"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Addició Interactiu Marques de temps Dins Comentaris",
    "summary": "Enllaç exacte scene vegades a vostre comentaris així readers podeu jump straight a aquest moment a un toqueu.",
    "steps": [
      {
        "title": "Type MM:SS Temps Formateu a Vostre Comenta",
        "description": "Escriu marques de temps m'agrada 03:45 o 12:08 dins vostre comentaris text.",
        "keywords": [
          "Comenta Marca de temps",
          "Formateu 03:45"
        ]
      },
      {
        "title": "Publicació a Convert a Clickable Blue Enllaços",
        "description": "KuroTube gira marques de temps a clickable blue cercper enllaçaros per al vídeo reproductor.",
        "keywords": [
          "Blue Enllaç",
          "Jump Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Format Bold, Italic, i Strikethrough Text a Comentaris",
    "summary": "Ressalteu key punts a anime ressenyes o diàleg quotes ús de simple text format syntax.",
    "steps": [
      {
        "title": "Wrap Paraules amb Format Symbols",
        "description": "Wrap text amb asterisks (*bold*), underscores (_italic_), o hyphens (-strikethrough-).",
        "keywords": [
          "Text Format",
          "Bold Italic"
        ]
      },
      {
        "title": "Publicació i Verifica Rendered Estil",
        "description": "Un cop posted, vostre comentaris mostra amb el applied format.",
        "keywords": [
          "Comenta Estil",
          "Revisió"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Timing Out i Hiding Usuaris De Vostre Canal",
    "summary": "Manteniu debats peaceful per hiding disruptive usuaris així seu comentaris no més temps apareix a vostre vídeos.",
    "steps": [
      {
        "title": "Toqueu Tres Punts al Disruptive Comenta",
        "description": "Obriu el opcions següent al usuari enviament correu brossa o insults.",
        "keywords": [
          "Bloquegeu Usuari",
          "Amagueu Usuari"
        ]
      },
      {
        "title": "Trieu Amagueu Usuari de Canal",
        "description": "Seleccioneu Amagueu Usuari de Canal. Seu futur comentaris queden invisible a altre espectadors a vostre vídeos.",
        "keywords": [
          "Canal Amagueu",
          "Comunitat Safety"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Enviament Tako Mascota Expression Adhesius a En directe Xateja & Comentaris",
    "summary": "Mostreu vostre enthusiasm ús de oficial animated adhesius de Tako, el cute blue mascota, amb 12 expressions.",
    "steps": [
      {
        "title": "Toqueu el Adhesiu Icona al Missatge Entrada Box",
        "description": "Dins el comentaris o En directe Xateja barra, toqueu el adhesiu icona al costat dret.",
        "keywords": [
          "Tako Adhesius",
          "Mascota Expressions"
        ]
      },
      {
        "title": "Trieu a Tako Adhesiu i Envieu",
        "description": "Trieu expressions com ara com Estima, Excited, Thumbs-Fins, o Surprised a publiquen els a xateja.",
        "keywords": [
          "Tako Chibi",
          "En directe Xateja"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Creadors o Usuaris amb @identificador Etiquetes",
    "summary": "Etiqueta amics o creadors a debats així Ells rebeu directe respon notificacions.",
    "steps": [
      {
        "title": "Type @ Followed per el Identificador Name",
        "description": "Mentre composing a comentaris o respon, type @ followed per el primer lletres del nom d'usuari.",
        "keywords": [
          "Menció",
          "@identificador"
        ]
      },
      {
        "title": "Seleccioneu el Compte de Autocompletat",
        "description": "Toqueu el coincident compte al finestra emergent llista per enllaçar el menció notificació correctament.",
        "keywords": [
          "Autocompletat",
          "Etiqueta Notificació"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Colors i Pantalla Posició (Principal/Inferior)",
    "summary": "Estil vostre Danmaku missatge com pinned principal/inferior subtítols per a traducció notes o special reaccions.",
    "steps": [
      {
        "title": "Toqueu el Paleta Icona Al costat de Danmaku Entrada",
        "description": "quan escriptura a Danmaku comentaris a sota el reproductor, toqueu el color paleta icona.",
        "keywords": [
          "Danmaku Colors",
          "Text Posició"
        ]
      },
      {
        "title": "Trieu Color i Pantalla mode",
        "description": "Trieu a text color (white, cyan, sakura, gold) i Trieu Desplaceu-vos, Fix Principal, o Fix Inferior mode.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Pantalla mode"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Comentaris Mantingut per a Revisió a Creador Estudi",
    "summary": "Comentaris que contenen sospitós enllaços o sensibles condicions són mantingut fins a vostè aprova o traieu els.",
    "steps": [
      {
        "title": "Obriu Comentaris a Creador Estudi",
        "description": "Aneu a Creador Estudi > Comunitat > Mantingut per a Revisió pestanya.",
        "keywords": [
          "Mantingut per a Revisió",
          "moderació Cua"
        ]
      },
      {
        "title": "Aprova, Suprimiu, o Marca com Correu brossa",
        "description": "Toqueu el checkmark a publica el comentaris o el paperera icona a traieu ho permanentment.",
        "keywords": [
          "Aprova Comenta",
          "Suprimiu Correu brossa"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Activació o Desactivant Comentaris a Específic Vídeos",
    "summary": "Creadors podeu pauseu comentaris un individual vídeo o requereix approval abans de publishing.",
    "steps": [
      {
        "title": "Obriu Vídeo Detalls a Estudi",
        "description": "Seleccioneu el objectiu vídeo a Creador Estudi > Contingut i obriu Comentaris & Ratings.",
        "keywords": [
          "Desactiveu Comentaris",
          "Strict moderació"
        ]
      },
      {
        "title": "Seleccioneu Comenta Visibilitat Política",
        "description": "Trieu Totow Tot, Manteniu Potentially Inadequat Comentaris, Manteniu Tot, o Desactiveu Comentaris.",
        "keywords": [
          "Manteniu Tot",
          "Vídeo Paràmetres"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Ordenació Comentaris per Principal o Més recent Primer",
    "summary": "Canvia comentaris ordenació a llegeix top-voted debats o controleu el freshest en directe reaccions chronologically.",
    "steps": [
      {
        "title": "Toqueu Ordena Per al Comenta Header",
        "description": "A sota el vídeo reproductor, toqueu el Ordena icona al costat del Comentaris encapçalament.",
        "keywords": [
          "Ordena Comentaris",
          "Principal vs Més recent"
        ]
      },
      {
        "title": "Trieu Principal Comentaris o Més recent Primer",
        "description": "Seleccioneu Més recent Primer a vegeu entrant comentaris a reverse chronological ordre.",
        "keywords": [
          "Chronological",
          "Principal Debats"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Creació i Compartició 5–60 Segon Vídeo Clips",
    "summary": "Activeu funny moments o epic anime scenes a loopable 5–60 segon shareable clips.",
    "steps": [
      {
        "title": "Toqueu el Scissors (Clip) Botó A sota el Reproductor",
        "description": "Mentre veure a vídeo, desplaceu-vos el acció fila beneath el títol i toqueu Creen Clip.",
        "keywords": [
          "Creen Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Seleccioneu Temps Interval, Afegiu Títol, i Compartiu",
        "description": "Establiu a durada entre 5 i 60 segons, títol vostre clip, i toqueu Compartiu Clip.",
        "keywords": [
          "Clip Enllaç",
          "60-Segon Interval"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "Com M'agrada i No m’agrada Affect Recomanacions",
    "summary": "M'agrada i No m’agrada signals tune vostre Inici recomanacions mentre providing privat creador comentaris.",
    "steps": [
      {
        "title": "Toqueu Thumbs Amunt a Deseu a Vídeos que us agraden",
        "description": "Vídeos vostè m'agrada són automàticament desat a vostre Vídeos que us agraden llista de reproducció a Biblioteca.",
        "keywords": [
          "Vídeos que us agraden",
          "M'agrada Botó"
        ]
      },
      {
        "title": "No m’agrada Counts Queden Privat",
        "description": "No m’agrada counts queden privat per a creador evaluation a Estudi i són amagada públicament.",
        "keywords": [
          "Privat Comentaris",
          "No m’agrada"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Gestió Comenta Respon i Comunitat Activitat Notificacions",
    "summary": "Trieu si a rebeu alertes per a respostes, mencions, o comunitat enquestes de subscrits canals.",
    "steps": [
      {
        "title": "Obriu Aplicació Notificació Paràmetres",
        "description": "Toqueu el bell icona, després toqueu el icona d’engranatgea al Notificacions pàgina.",
        "keywords": [
          "Respon Alertes",
          "Notificació Bell"
        ]
      },
      {
        "title": "Activeu Notificació Categories",
        "description": "Activeu Respostes a meu comentaris, Mencions, i Comunitat Publicacions com desitjat.",
        "keywords": [
          "Mencions",
          "Comunitat Publicacions"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Addició Personalitzat Bloquejat Paraules per a En directe Xateja moderació",
    "summary": "Automàticament filtra extern enllaços, joc correu brossa, i llenguatge ofensiu ús de canal-ampli llistes de bloqueig.",
    "steps": [
      {
        "title": "Obriu Bloquejat Paraules a Comunitat Paràmetres",
        "description": "Aneu a Creador Estudi > Paràmetres > Comunitat > Automatitzat Filtres.",
        "keywords": [
          "Bloquejat Paraules",
          "Automatitzat Filtres"
        ]
      },
      {
        "title": "Separeu Keywords per Commas i Activeu Bloquegeu Enllaços",
        "description": "Entra comma-separated bloquejat condicions i activeu Bloquegeu URLs a nous comentaris.",
        "keywords": [
          "Bloquegeu URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting a Revisió Si Vostre Comenta Era Mistakenly Suprimit",
    "summary": "Si a respectful anime comentaris era mantingut due a false-positive paraula clau coincident, podeu envia ho per a revisió.",
    "steps": [
      {
        "title": "Comproveu el Comenta Eliminació Avís",
        "description": "Obriu el sistema avís regarding el mantingut o suprimit comentaris i revisió el flagged part.",
        "keywords": [
          "Comenta Revisió",
          "AI Filtra"
        ]
      },
      {
        "title": "Envia a Text Apel·lació a Comunitat Suport",
        "description": "Utilitzeu el Centre d'ajuda contacteu formulari sota Comentaris & Danmaku amb a snippet de vostre missatge.",
        "keywords": [
          "Comenta Apel·lació",
          "Centre d'ajuda"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Comprensió Els meus KuroCoin Digital Moneda i Exchange Velocitat",
    "summary": "KuroCoin és KuroTube's oficial digital moneda, fix a 1 KuroCoin = Rp 1,000 (o $0.10) per a creador suport transactions.",
    "steps": [
      {
        "title": "Obriu Els meus KuroCoin Cartera",
        "description": "Obriu el calaix de navegació o Barra lateral i Seleccioneu Els meus KuroCoin.",
        "keywords": [
          "My KuroCoin",
          "Exchange Velocitat"
        ]
      },
      {
        "title": "Controleu Actiu Saldo i Mensual Historial",
        "description": "al cartera tauler, vegeu Total KuroCoin, Retirable Saldo, i Saldo Sota Revisió.",
        "keywords": [
          "Total KuroCoin",
          "Retirable Saldo"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Com a Principal Amunt KuroCoin Paquets del Cartera Pàgina",
    "summary": "Principal amunt vostre KuroCoin saldo amb tiered paquets aquest inclou bonificació monedes per a enviament regals i subscribing a VIP canals.",
    "steps": [
      {
        "title": "Toqueu Compreu Monedes al Cartera",
        "description": "Obriu el Els meus KuroCoin pàgina i toqueu el Compreu Monedes botó.",
        "keywords": [
          "Principal Amunt",
          "Compreu Monedes"
        ]
      },
      {
        "title": "Trieu Moneda Paquet i Pagament Mètode",
        "description": "Seleccioneu vostre desitjat paquet, Trieu QRIS o un E-Wallet pagament mètode, i confirmeu.",
        "keywords": [
          "Moneda Paquet",
          "Bonificació KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Guia a Top-Fins Pagaments Ús de Dinàmic QRIS Codis",
    "summary": "KuroTube's Dinàmic QRIS sistema generates a únic QR codi per transacció compatible amb Indonesian banking aplicacions i e-wallets.",
    "steps": [
      {
        "title": "Trieu QRIS a Checkout",
        "description": "al Principal Amunt pagament finestra emergent, Seleccioneu QRIS a generate a dinàmic QR codi amb el exacte payable amount.",
        "keywords": [
          "Dinàmic QRIS",
          "Escanegeu QR"
        ]
      },
      {
        "title": "Escanegeu o Deseu el QR Imatge Abans de Expiration",
        "description": "Escanegeu el QR codi ús de vostre mòbil banking o e-wallet aplicació dins del displayed pagament compte enrere.",
        "keywords": [
          "Mòbil Banking",
          "Pagament Finestra"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Com a Principal Amunt Ús de GoPay Digital Cartera",
    "summary": "Completeu KuroCoin top-ups ràpidament ús del GoPay compte enllaçat a vostre Android telèfon.",
    "steps": [
      {
        "title": "Seleccioneu GoPay de Pagament Methods",
        "description": "al KuroCoin checkout pantalla, Trieu GoPay i toqueu Continueu a Pagament.",
        "keywords": [
          "GoPay",
          "Instantani Pagament"
        ]
      },
      {
        "title": "Authorize amb Vostre Gojek Fixeu",
        "description": "Confirmeu el invoice breakdown i entra vostre GoPay Fixeu fins al transacció estat actualitzacions a Completat.",
        "keywords": [
          "GoPay Fixeu",
          "Confirmeu Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Com a Principal Amunt Ús de DANA Digital Cartera",
    "summary": "Utilitzeu vostre DANA saldo o enllaçat banc targeta dins DANA a compreu KuroCoin paquets amb zero amagada fees.",
    "steps": [
      {
        "title": "Trieu DANA Pagament Mètode",
        "description": "Toqueu DANA al Els meus KuroCoin pagament selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Verifica Telèfon Número i DANA Fixeu",
        "description": "Seguiu el protegiu redireccioneu a DANA checkout i confirmeu vostre Fixeu a rebeu monedes a l’instantani.",
        "keywords": [
          "DANA Fixeu",
          "Instantani Monedes"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Com a Principal Amunt Ús de OVO Digital Cartera",
    "summary": "Pagueu per a KuroCoin paquets ús de vostre OVO-registered telèfon número mitjançant OVO d’entrada notificació approval.",
    "steps": [
      {
        "title": "Seleccioneu OVO i Entra Registrat Telèfon Número",
        "description": "Seleccioneu OVO al pagament pantalla i entra el mòbil número enllaçat a vostre OVO compte.",
        "keywords": [
          "OVO",
          "D’entrada Notificació"
        ]
      },
      {
        "title": "Aprova Pagament al OVO Aplicació Dins de 60 Segons",
        "description": "Obriu el entrant OVO d’entrada alerten a vostre telèfon i toqueu Pagueu abans del 60-segon temporitzador expires.",
        "keywords": [
          "Confirmeu OVO",
          "60 Segons"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Com a Principal Amunt Ús de ShopeePay i LinkAja",
    "summary": "Suport vostre preferit anime creadors sense interrupcions ús de vostre ShopeePay o LinkAja saldo directament del cartera.",
    "steps": [
      {
        "title": "Seleccioneu ShopeePay o LinkAja Logotip",
        "description": "al KuroCoin Principal Amunt formulari, toqueu ShopeePay o LinkAja i premeu Pagueu Ara.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Completeu Pagament al Enllaçat Cartera Aplicació",
        "description": "Entra vostre e-wallet seguretat Fixeu i torneu a KuroTube a vegeu vostre actualitzat saldo.",
        "keywords": [
          "Seguretat Fixeu",
          "Saldo Actualització"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Enviament Animated Regals i Suport Adhesius Durant En directe Retransmissions",
    "summary": "Mostreu directe appreciation a streamers i anime creadors durant en directe broadcasts amb animated KuroCoin regals.",
    "steps": [
      {
        "title": "Toqueu el Gift Box Icona a En directe Xateja",
        "description": "Mentre veure a En directe Retransmissió o Estrena, toqueu el gift icona al costat del en directe xateja entrada.",
        "keywords": [
          "Animated Gift",
          "En directe Xateja"
        ]
      },
      {
        "title": "Trieu a Gift i Confirmeu Envieu",
        "description": "Seleccioneu a gift nivell a KuroCoin i toqueu Envieu. A special animació plays a pantalla per a everyone veure.",
        "keywords": [
          "Envieu Gift",
          "Creador Suport"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Enviament Ressaltat Super Danmaku Missatges a Vídeos & En directe",
    "summary": "Super Danmaku pins vostre question o shout-fora al principal de xateja amb a vibrant ressaltat fons.",
    "steps": [
      {
        "title": "Trieu Ressalteu Missatge a Suport Menú",
        "description": "Toqueu el KuroCoin icona al En directe Xateja barra i Seleccioneu Super Danmaku / Ressalteu Missatge.",
        "keywords": [
          "Super Danmaku",
          "Ressalteu Missatge"
        ]
      },
      {
        "title": "Escriu Missatge, Trieu Color Nivell, i Envieu",
        "description": "Superior KuroCoin tiers manteniu vostre ressaltat missatge pinned al principal de xateja per a més temps.",
        "keywords": [
          "Color Nivell",
          "Fixeu Missatge"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing a VIP Canal Membresies",
    "summary": "Desbloqueu members-només vídeos, loyalty insígnies al costat de vostre name, i exclusiva creador adhesiu paquets a través de mensual membresies.",
    "steps": [
      {
        "title": "Toqueu el Uniu-vos Botó a Canal Pàgina",
        "description": "Visit vostre preferit creador's canal i toqueu Uniu-vos següent al Subscriviu-vos botó.",
        "keywords": [
          "VIP Afiliació",
          "Uniu-vos Botó"
        ]
      },
      {
        "title": "Seleccioneu VIP Nivell i Confirmeu amb KuroCoin",
        "description": "Revisió cada Tier's perks i confirmeu mensual facturació ús de vostre KuroCoin saldo.",
        "keywords": [
          "VIP Nivell",
          "Només per a membres Vídeos"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetització Admissibilitat Requisits per a KuroTube Creadors",
    "summary": "Apreneu el subscriptor thresholds, visualització-hour targets, i política requisits necessari a activeu KuroCoin monetització.",
    "steps": [
      {
        "title": "Trobeu el 1,000 Subscriptor i Visualització-Hour Threshold",
        "description": "Arribeu a menys 1,000 subscriptors al llarg de amb 4,000 regular visualització hores o 3 million KuroShorts visualitzacions a 90 dies.",
        "keywords": [
          "Monetització Requisits",
          "4,000 Visualització Hores"
        ]
      },
      {
        "title": "Apliqueu per a Revisió a Estudi Guanyeu Pestanya",
        "description": "Activeu 2FA, maintain zero actiu política avisos, i toqueu Apliqueu Ara al Estudi Monetització pestanya.",
        "keywords": [
          "Monetització Revisió",
          "Creador Estudi"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Retirable Saldo vs. Saldo Sota Revisió Explained",
    "summary": "Enteneu per què recentment rebuts regals o drets temporalment es mostren com Sota Revisió abans de passar a Retirable Saldo.",
    "steps": [
      {
        "title": "Comproveu Saldo Breakdown a Els meus KuroCoin",
        "description": "Comproveu el dos principal saldo targetes: Retirable KuroCoin i KuroCoin Sota Revisió.",
        "keywords": [
          "Sota Revisió",
          "Seguretat Esborrat"
        ]
      },
      {
        "title": "Espereu per al 72-Hora Seguretat Esborrat Finestra",
        "description": "Nous creador guanys undergo anti-fraud verificació per a 1–3 negocis dies abans de esborrat a Retirable Saldo.",
        "keywords": [
          "Royalty Verificació",
          "A punt a Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Saldo a a Local Banc Compte",
    "summary": "Efectiu fora vostre KuroCoin creador guanys directament a vostre banc compte dins de 1 negocis dia.",
    "prerequisites": "Retirable Saldo meets el mínim payout threshold i KYC identitat verificació és completeu.",
    "steps": [
      {
        "title": "Toqueu Withdraw a Els meus KuroCoin",
        "description": "Obriu Els meus KuroCoin i toqueu el Withdraw botó.",
        "keywords": [
          "Withdrawal",
          "Efectiu Out"
        ]
      },
      {
        "title": "Entra Moneda Amount i Destination Banc Compte",
        "description": "Seleccioneu vostre banc (BCA, Mandiri, BRI, BNI, etc.), entra un compte registrat sota vostre teniu name, i confirmeu.",
        "keywords": [
          "Banc Compte",
          "Payout Esborrat"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Saldo a a Verificat E-Wallet",
    "summary": "A addition a banc transfereix, creadors podeu efectiu fora guanys directament a GoPay, DANA, o OVO.",
    "steps": [
      {
        "title": "Trieu E-Wallet al Withdrawal Formulari",
        "description": "al Els meus KuroCoin withdrawal pantalla, canvia el payout mètode a E-Wallet.",
        "keywords": [
          "E-Wallet Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Verifica Compte Holder Telèfon Número",
        "description": "Assegureu-vos vostre e-wallet compte és completament verificat/actualitzat així payout limits són no rebutjat.",
        "keywords": [
          "Verificat Cartera",
          "Telèfon Número"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Creador Identitat Verificació (KYC) Abans de Primer Payout",
    "summary": "Identitat verificació protegeix creador guanys contra no autoritzada withdrawals i complies amb financial regulations.",
    "steps": [
      {
        "title": "Obriu el KYC Formulari a Cartera Paràmetres",
        "description": "Aneu a Els meus KuroCoin > Creador Identitat Verificació.",
        "keywords": [
          "Creador KYC",
          "Funds Seguretat"
        ]
      },
      {
        "title": "Pengen a Clar Government-Issued ID",
        "description": "Captura vostre ID targeta o passport a bright il·luminació al llarg de amb a ràpida selfie comproveu. Ressenyes completeu dins de 24 hores.",
        "keywords": [
          "ID Verificació",
          "Selfie Comproveu"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Visualització Mensual Transacció Historial i Official Invoices",
    "summary": "Pista tot entrant i outgoing KuroCoin activitat per mes i obriu digital invoices completeu amb ordre numbers.",
    "steps": [
      {
        "title": "Seleccioneu a Mes Sota Mensual KuroCoin Resum",
        "description": "al Els meus KuroCoin pàgina, toqueu el mes selector o Vegeu tots els mesos a inspeccioneu vostre completeu llibre.",
        "keywords": [
          "Mensual Historial",
          "Income Filtra"
        ]
      },
      {
        "title": "Toqueu Qualsevol Transacció Fila a Vegeu Invoice",
        "description": "Toqueu qualsevol transacció fila per obrir el Official Transacció Invoice finestra emergent amb complet ordre ID i estat.",
        "keywords": [
          "Official Invoice",
          "Ordre Número"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Pendent KuroCoin Purchases o Que falta Saldo",
    "summary": "Si vostre banc o e-wallet era debited but vostre KuroCoin saldo hasn't actualitzat i tanmateix, seguiu aquests sincronització comprovacions.",
    "steps": [
      {
        "title": "Espereu 5 Minuts i Actualitza el Cartera Pàgina",
        "description": "Reopen Els meus KuroCoin i comproveu si el ordre número apareix a vostre transacció historial.",
        "keywords": [
          "Que falta Saldo",
          "Pendent Ordre"
        ]
      },
      {
        "title": "Contacte Suport amb Vostre Pagament Receipt",
        "description": "Si monedes haven't arribat després de 15 minuts, envia el ordre número i pagament captura de pantalla mitjançant Centre d'ajuda.",
        "keywords": [
          "Pagament Receipt",
          "Facturació Suport"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Reembossament Política i No autoritzada Transacció Disputes",
    "summary": "Apreneu que moneda purchases qualify per a refunds i com a denúncia no autoritzada compte charges.",
    "steps": [
      {
        "title": "Confirmeu Monedes Queden Unused",
        "description": "Reembossament sol·licituds poden ser filed dins de 48 hores de compra provided el moneda saldo queda untouched.",
        "keywords": [
          "KuroCoin Reembossament",
          "48 Hores"
        ]
      },
      {
        "title": "Envia a Reembossament Ticket a Centre d'ajuda",
        "description": "Inclou el Transacció ID i motiu així nostres facturació equip podeu revisió reembossament admissibilitat.",
        "keywords": [
          "Transacció ID",
          "Facturació Equip"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Comprensió Mínim Payouts, Esborrat Fees, i Withdrawal Taxes",
    "summary": "Revisió mínim withdrawal amounts i transparent esborrat o banc fee breakdowns abans de initiating a payout.",
    "steps": [
      {
        "title": "Inspeccioneu el Resum Abans de Confirming Withdrawal",
        "description": "el Withdraw formulari clearly breaks avall gross amount, esborrat fee, i net payout abans de confirmació.",
        "keywords": [
          "Mínim Payout",
          "Esborrat Fee"
        ]
      },
      {
        "title": "Trobeu el 50 KuroCoin Mínim Threshold",
        "description": "Assegureu-vos vostre Retirable Saldo és a menys 50 KuroCoin (Rp 50,000 / $5.00) a activeu payout confirmació.",
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Activació a Dedicated Transacció Seguretat Fixeu per a Els meus KuroCoin",
    "summary": "Afegiu a 6-dígit Fixeu requirement abans de enviament high-valor regals, buying monedes, o withdrawing creador payouts.",
    "steps": [
      {
        "title": "Obriu Cartera Seguretat Paràmetres",
        "description": "Toqueu el icona d’engranatgea a Els meus KuroCoin i Seleccioneu Establiu Cartera Fixeu.",
        "keywords": [
          "Cartera Fixeu",
          "Transacció Seguretat"
        ]
      },
      {
        "title": "Establiu a Únic 6-Dígit Fixeu",
        "description": "Trieu a non-obvious 6-dígit combination i eviteu naixementdates a manteniu vostre saldo protegit.",
        "keywords": [
          "6-Dígit Fixeu",
          "Saldo Protecció"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Comprensió Ad Ingressos Compartiu i Fan Suport Divideix",
    "summary": "KuroTube ofertes creadors a competitive ingressos compartiu a vídeo ads, VIP membresies, i KuroCoin regals.",
    "steps": [
      {
        "title": "Revisió Ingressos Desglossament Percentages a Estudi",
        "description": "Obriu Creador Estudi > Guanyeu a inspeccioneu exacte net ingressos desglossament ratios per a cada monetització retransmissió.",
        "keywords": [
          "Ingressos Compartiu",
          "Ad Royalties"
        ]
      },
      {
        "title": "Controleu Diari Ingressos Estimates",
        "description": "Estimated drets actualització cada 24 hores i finalize netament al final de cada calendari mes.",
        "keywords": [
          "Mensual Reconciliation",
          "Net Guanys"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying i Enviament Exclusiva Anime Adhesiu Paquets del Comunitat Botiga",
    "summary": "Gasteu KuroCoin a desbloqueu limitada-edition anime adhesiu paquets usable a comentaris threads i en directe chats a KuroTube.",
    "steps": [
      {
        "title": "Obriu Adhesiu Catalog del Adhesiu Selector",
        "description": "Toqueu el adhesiu icona a comentaris i premeu el cistella (+) botó per navegar prèmium paquets.",
        "keywords": [
          "Exclusive Adhesius",
          "Comunitat Botiga"
        ]
      },
      {
        "title": "Bescanvieu amb KuroCoin i Baixeu Pack",
        "description": "Trieu vostre preferit adhesiu pack, confirmeu el KuroCoin compra, i comenceu ús de els permanentment.",
        "keywords": [
          "Adhesiu Paquet",
          "Bescanvieu Monedes"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Gestió Actiu VIP Membresies i Canceling Auto-Renewal",
    "summary": "Revisió tot actiu canal membresies i activeu desactivat next-month auto-renewal en qualsevol moment sense penalty.",
    "steps": [
      {
        "title": "Obriu VIP Membresies a Vostre Cartera",
        "description": "Aneu a Els meus KuroCoin > Actiu Membresies o obriu el Membresies pestanya a vostre Perfil.",
        "keywords": [
          "Gestioneu Membresies",
          "Auto-Renewal"
        ]
      },
      {
        "title": "Seleccioneu Cancel·leu·la Renewal",
        "description": "Toqueu el canal i Trieu Desactiveu Auto-Renewal. Vostre VIP perks queden actiu a través del final del actual facturació cycle.",
        "keywords": [
          "Cancel·leu·la VIP",
          "Facturació Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Canvi Cartera Pantalla Moneda Entre IDR i USD",
    "summary": "Estimated KuroCoin fiat equivalents automàticament adapt a vostre aplicació idioma i moneda preferiuència.",
    "steps": [
      {
        "title": "Comproveu Velocitat Informació a Els meus KuroCoin",
        "description": "Toqueu el informació (i) icona al Els meus KuroCoin header a vegeu fix equivalents de Rp 1,000 i $0.10 per moneda.",
        "keywords": [
          "IDR USD Conversion",
          "Fix Velocitat"
        ]
      },
      {
        "title": "Canvieu Idioma o Moneda Preferiuència a Paràmetres",
        "description": "Canvia entre Anglès i Indonesian a Paràmetres > Pantalla & Idioma a actualització principal pantalla moneda.",
        "keywords": [
          "Moneda Formateu",
          "Regió Paràmetres"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Estacionals Esdeveniment Recompenses i KuroCoin Bonificació Vouchers",
    "summary": "Bescanvieu oficial promo codis de KuroCon comunitat esdeveniments o creador giveaways a reclamació bonificació KuroCoin.",
    "steps": [
      {
        "title": "Obriu Bescanvieu Codi a Els meus KuroCoin",
        "description": "Desplaceu-vos avall Els meus KuroCoin i toqueu Bescanvieu Voucher Codi.",
        "keywords": [
          "Voucher Codi",
          "Esdeveniment Bonificació"
        ]
      },
      {
        "title": "Entra Official Promo Codi i Reclamació",
        "description": "Entra el uppercase promo codi accurately abans del estacionals esdeveniment finestra closes.",
        "keywords": [
          "KuroCon",
          "Reclamació Bonificació"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Gratuït KuroCoin Generator Scams i Phishing Enllaços",
    "summary": "Protegeixi vostre compte per mai entrant passwords o OTP codis a third-party sites promising gratuït KuroCoin.",
    "steps": [
      {
        "title": "Beware de Generator Sites i Sospitós DMs",
        "description": "KuroTeam mai distributes KuroCoin a través de extern websites preguntant per a vostre inicia la sessió credencials o verificació deposits.",
        "keywords": [
          "Anti-Phishing",
          "Moneda Scam"
        ]
      },
      {
        "title": "Denuncieu Scam Comptes a Seguretat",
        "description": "Immediatament denúncia correu brossa comentaris promoting moneda generators i canvieu vostre contrasenya si vostè opened qualsevol sospitós enllaç.",
        "keywords": [
          "Phishing Denuncieu",
          "Cartera Seguretat"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "Com a Creen a Nous Anime Llista de reproducció i Afegiu Vídeos",
    "summary": "Organitzeu obertura temes, preferit episodis, o animació tutorials a neat themed llistes de reproducció.",
    "steps": [
      {
        "title": "Toqueu Deseu al Reproductor o Vídeo Targeta",
        "description": "Trieu el Deseu / Afegiu a Llista de reproducció icona a sota el reproductor o dins a vídeo targeta de tres punts menú.",
        "keywords": [
          "Creen Llista de reproducció",
          "Deseu Vídeo"
        ]
      },
      {
        "title": "Toqueu + Nous Llista de reproducció i Entra a Títol",
        "description": "Entra a llista de reproducció name, trieu a privacitat nivell (Públic, No llistat, o Privat), i toqueu Creen.",
        "keywords": [
          "Nous Llista de reproducció",
          "Llista de reproducció Privacitat"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Llista de reproducció Vídeos i Paràmetre a Personalitzat Versió Miniatura",
    "summary": "Ordre episodis sequentially o establiu vostre millor vídeo fotograma com el llista de reproducció versió miniatura.",
    "steps": [
      {
        "title": "Obriu Llista de reproducció Detalls a Biblioteca",
        "description": "Aneu a Llistes de reproducció del barra lateral i obriu el llista de reproducció vostè wish a editeu.",
        "keywords": [
          "Vídeo Ordre",
          "Llista de reproducció Detalls"
        ]
      },
      {
        "title": "Arrossegueu Identificadors Al costat de Vídeos a Reorder",
        "description": "Premeu i arrossegueu el two-line identificador al costat de qualsevol article a reorder, o Seleccioneu Establiu com Llista de reproducció Miniatura del de tres punts menú.",
        "keywords": [
          "Arrossegueu i Publiquen",
          "Llista de reproducció Miniatura"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Amics a Co-Manage a Collaborative Llista de reproducció",
    "summary": "Collaborative llistes de reproducció permeteu múltiples usuaris a afegiu música vídeos o anime recomanacions al mateix compartit llista.",
    "steps": [
      {
        "title": "Obriu Editeu Llista de reproducció Paràmetres i Activeu Collaboration",
        "description": "Toqueu el llapis icona a vostre llista de reproducció i obriu Collaborators.",
        "keywords": [
          "Collaborative Llista de reproducció",
          "Convideu Amics"
        ]
      },
      {
        "title": "Compartiu el Collaborator Convideu Enllaç",
        "description": "Activeu Collaborators Podeu Afegiu Vídeos a i còpia el convideu enllaç a envieu a amics.",
        "keywords": [
          "Convideu Enllaç",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Ús de Mireu-ho més tard a Deseu Vídeos per a Vostre Cua",
    "summary": "Ràpidament marcador interesting vídeos a Inici a Mireu-ho més tard així vostè No perdeu pista de els quan busy.",
    "steps": [
      {
        "title": "Toqueu el Clock Icona o de tres punts Menú",
        "description": "Obriu el de tres punts menú a qualsevol vídeo targeta i Trieu Deseu a Mireu-ho més tard.",
        "keywords": [
          "Mireu-ho més tard",
          "Deseu Cua"
        ]
      },
      {
        "title": "Clar Vist Vídeos",
        "description": "Obriu Mireu-ho més tard i Seleccioneu Traieu Vist Vídeos a manteniu vostre cua tidy.",
        "keywords": [
          "Traieu Vist",
          "Visualització Cua"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Reprenent Reproducció Automàticament De A Vostè Esquerre Desactivat",
    "summary": "KuroTube remembers vostre darrer reproducció marca de temps així vídeos repreneu dret a vostè esquerre desactivat quan reopened.",
    "steps": [
      {
        "title": "Comproveu el Progrés Barra a Vídeo Miniatures",
        "description": "Parcialment vist vídeos pantalla a cyan progrés barra al llarg del inferior vora de la miniatura.",
        "keywords": [
          "Repreneu Reproducció",
          "Darrer Posició"
        ]
      },
      {
        "title": "Toqueu el Vídeo a Repreneu Automàticament",
        "description": "Reopen el vídeo de Inici o Historial per triar amunt immediatament del desat marca de temps.",
        "keywords": [
          "Progrés Barra",
          "Repreneu"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Gestió Vostre Vídeos que us agraden Llista i Filtratge per Categoria",
    "summary": "Revisit cada anime MV, OST, o revisió vostè que us agraden a un organitzat biblioteca pàgina.",
    "steps": [
      {
        "title": "Obriu Vídeos que us agraden a Biblioteca",
        "description": "Toqueu Vídeos que us agraden al Barra lateral o calaix de navegació.",
        "keywords": [
          "Vídeos que us agraden",
          "Biblioteca"
        ]
      },
      {
        "title": "Reproduïu Tot Sequentially o Shuffle",
        "description": "Toqueu Reproduïu Tot o Shuffle a reproduïu a través de vostre preferits contínuament.",
        "keywords": [
          "Reproduïu Tot",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Baixant un Sencer Llista de reproducció Sense connexió per a Llarg Trips",
    "summary": "Deseu temps abans de flights o train rides per baixant un sencer llista de reproducció de episodis a a únic toqueu.",
    "steps": [
      {
        "title": "Obriu el Llista de reproducció a Baixeu",
        "description": "Obriu qualsevol llista de reproducció detall pàgina que contenen sense connexió-admissibles vídeos.",
        "keywords": [
          "Baixeu Llista de reproducció",
          "Viatges"
        ]
      },
      {
        "title": "Toqueu Baixeu al Llista de reproducció Header",
        "description": "Toqueu el downward fletxa icona al principal del llista de reproducció i trieu vostre preferit resolució.",
        "keywords": [
          "Sense connexió Resolució",
          "Batch Baixeu"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Sense connexió Baixades a Wi-Fi Només",
    "summary": "Eviteu gran episodi baixades de draining mòbils dades per limiting baixades a Wi-Fi xarxes.",
    "steps": [
      {
        "title": "Obriu Aplicació Baixeu Paràmetres",
        "description": "Aneu a Perfil > Baixades i toqueu el icona d’engranatgea al principal dret.",
        "keywords": [
          "Wi-Fi Només",
          "Baixeu Paràmetres"
        ]
      },
      {
        "title": "Activeu Baixeu sobre Wi-Fi Només",
        "description": "Canvia a Baixeu sobre Wi-Fi Només així queues pauseu automàticament a mòbils dades.",
        "keywords": [
          "Automàtic Pauseu",
          "Deseu Dades"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Ús de Intel·ligent Baixades Tailored a Vostre Interests",
    "summary": "Intel·ligent Baixades automàticament desa upcoming episodis o seleccionat picks mentre charging a Wi-Fi.",
    "steps": [
      {
        "title": "Activeu Intel·ligent Baixades a Baixades",
        "description": "Obriu Baixades > Paràmetres i activeu a Intel·ligent Baixades.",
        "keywords": [
          "Intel·ligent Baixades",
          "Automàtic"
        ]
      },
      {
        "title": "Establiu a Màxim Emmagatzematge Cap",
        "description": "Establiu a emmagatzematge cap (com ara com 2 GB o 5 GB) així vostre dispositiu emmagatzematge mai omple amunt inesperadament.",
        "keywords": [
          "Emmagatzematge Cap",
          "Dispositiu Emmagatzematge"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Sense connexió Vídeo Licenses Després de 30 Dies",
    "summary": "Sense connexió desat vídeos requereix a brief internet comproveu cada 30 dies a verifica llicència validity.",
    "steps": [
      {
        "title": "Connecteu a un Actiu Internet Connexió",
        "description": "Connecteu vostre telèfon a Wi-Fi o mòbil dades per a a pocs segons i inicia KuroTube.",
        "keywords": [
          "Sense connexió Llicència",
          "30 Dies"
        ]
      },
      {
        "title": "Obriu Baixades per a Automàtic Renewal",
        "description": "Vostre baixades llista automàticament actualitza sense connexió reproducció certificates per a un altre 30 dies.",
        "keywords": [
          "Renew Certificate",
          "Baixades"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Deleting Específic Baixat Vídeos o Freeing Sense connexió Emmagatzematge",
    "summary": "Gratuït amunt Android emmagatzematge space per removing baixat vídeos vostè teniu ja acabat veure.",
    "steps": [
      {
        "title": "Obriu el Baixades Pàgina",
        "description": "Aneu a Perfil > Baixades a vegeu el fitxer mida de cada desat vídeo.",
        "keywords": [
          "Suprimiu Baixeu",
          "Gratuït Emmagatzematge"
        ]
      },
      {
        "title": "Toqueu Tres Punts i Trieu Traieu de Baixades",
        "description": "Podeu també toqueu Suprimiu Tot Baixades a Baixeu Paràmetres a clar tot desat fitxers a un cop.",
        "keywords": [
          "Fitxer Mida",
          "Suprimiu Tot"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Estàndard vs. HD Qualitat per a Sense connexió Baixades",
    "summary": "Saldo baixeu fitxer mida contra disponible dispositiu emmagatzematge abans de estalvi vídeos sense connexió.",
    "steps": [
      {
        "title": "Obriu Baixeu Qualitat Paràmetres",
        "description": "Aneu a Baixades > Paràmetres > Baixeu Qualitat.",
        "keywords": [
          "Baixeu Qualitat",
          "480p vs 720p"
        ]
      },
      {
        "title": "Seleccioneu Pregunteu Cada Temps o Establiu a Per defecte Qualitat",
        "description": "Trieu 480p per a compacte fitxers (~120 MB per episodi) o 720p/1080p per a nítids HD reproducció.",
        "keywords": [
          "Compacte Mida",
          "Pregunteu Cada Temps"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Gestió Subscrits Canals i Estrena Bell Notificacions",
    "summary": "Gestioneu el anime canals vostè seguiu i trieu que ones envieu instantani bell alertes a nous pujades.",
    "steps": [
      {
        "title": "Obriu Subscripcions i Toqueu Tot",
        "description": "Obriu Subscripcions i toqueu Tot o Gestioneu al principal dret de vostre canal fila.",
        "keywords": [
          "Subscripcions",
          "Bell Notificació"
        ]
      },
      {
        "title": "Trieu Tot, Personalized, o Cap al Bell Icona",
        "description": "Toqueu el bell icona al costat de cada canal per personalitzar instantani pengen notificacions.",
        "keywords": [
          "Tot Notificacions",
          "Gestioneu Canals"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtratge el Subscripcions Flux per Llarg Vídeos, Shorts, o En directe",
    "summary": "Utilitzeu filtra pastilles a Subscripcions a enfocament a complet episodis sense barrejant a curt clips.",
    "steps": [
      {
        "title": "Obriu el Subscripcions Pàgina",
        "description": "Toqueu Subscripcions a principal navegació.",
        "keywords": [
          "Subscripcions Filtra",
          "Llarg Vídeos"
        ]
      },
      {
        "title": "Toqueu a Filtra Chip A sobre el Vídeo Flux",
        "description": "Trieu Avui, Continueu Veure, Unwatched, En directe, o Publicacions.",
        "keywords": [
          "Unwatched",
          "Filtra Pastilles"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing a Únic Vídeo de Visualització Historial Sense Esborrat Everything",
    "summary": "Traieu accidentally clicked vídeos així Ells No influence vostre Inici anime recomanacions.",
    "steps": [
      {
        "title": "Obriu Visualització Historial",
        "description": "Obriu Perfil o el barra lateral i Seleccioneu Historial.",
        "keywords": [
          "Traieu Historial",
          "Únic Item"
        ]
      },
      {
        "title": "Toqueu Tres Punts i Trieu Traieu de Visualització Historial",
        "description": "el vídeo és immediatament suprimit de vostre historial i excluded de futur recomanacions.",
        "keywords": [
          "Net Recomanacions",
          "de tres punts Menú"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Activació Visualització Pausa Recordatoris",
    "summary": "Protegeixi vostre eyes durant late-night anime marathons amb automàtic pausa prompts a triat intervals.",
    "steps": [
      {
        "title": "Obriu Temps Vist Paràmetres a Perfil",
        "description": "Aneu a Paràmetres > Pantalla & Aplicació > Recordeu Me a Agafeu a Pausa.",
        "keywords": [
          "Visualització Pausa",
          "Eye Salut"
        ]
      },
      {
        "title": "Establiu el Pausa Recordatori Frequency",
        "description": "Trieu cada 30, 60, o 90 minuts. Reproducció gently pausa a es mostren a pausa recordatori.",
        "keywords": [
          "Pausa Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling a Hora d’anar a dormir Recordatori",
    "summary": "Establiu hora d’anar a dormir comenceu i final vegades així KuroTube reminds vostè a wrap amunt late-night visualització.",
    "steps": [
      {
        "title": "Obriu Hora d’anar a dormir Recordatori Paràmetres",
        "description": "Aneu a Paràmetres > Pantalla & Aplicació > Recordeu Me quan It És Hora d’anar a dormir.",
        "keywords": [
          "Hora d’anar a dormir Recordatori",
          "Sleep Programa"
        ]
      },
      {
        "title": "Establiu Comenceu Temps i Espereu Fins a Vídeo Acaba",
        "description": "Entra vostre sleep hores i activeu Espereu fins a vídeo acaba abans de displaying el recordatori.",
        "keywords": [
          "Espereu Fins a Acabeu",
          "Hora d’anar a dormir Hores"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Addició a Únic Vídeo a Múltiples Llistes de reproducció a Un cop",
    "summary": "Assign un vídeo a Preferit Música i Animació References simultaneously de a únic quadre de diàleg.",
    "steps": [
      {
        "title": "Obriu Deseu a Llista de reproducció Quadre de diàleg",
        "description": "Toqueu Deseu a sota el reproductor o a a vídeo targeta menú.",
        "keywords": [
          "Multi-Playlist",
          "Checkboxes"
        ]
      },
      {
        "title": "Comproveu Tot Objectiu Llistes de reproducció",
        "description": "Seleccioneu el checkboxes al costat de cada llista de reproducció vostè voleu, després tanqueu el finestra emergent.",
        "keywords": [
          "Seleccioneu Llistes de reproducció",
          "Ràpida Deseu"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Cercant per a a Específic Vídeo Dins a Llarg Visualització Historial",
    "summary": "Trobeu vídeos vostè vist setmanes fa sense manualment scrolling a través de hundreds de entries.",
    "steps": [
      {
        "title": "Obriu Historial i Toqueu el Cerca Historial Barra",
        "description": "Aneu a Historial i toqueu Cerca visualització historial al principal.",
        "keywords": [
          "Cerca Historial",
          "Dades Filtra"
        ]
      },
      {
        "title": "Type Anime Títol o Creador Keywords",
        "description": "el llista filtres dynamically a es mostren coincident després de vídeos.",
        "keywords": [
          "Historial Keywords",
          "Trobeu Vídeo"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Compartició Públic Llistes de reproducció a Communities i Social Multimèdia",
    "summary": "Compartiu vostre seleccionat llista de millor anime obertura temes amb amics mitjançant a únic net llista de reproducció enllaç.",
    "steps": [
      {
        "title": "Establiu Llista de reproducció Privacitat a Públic o No llistat",
        "description": "Obriu vostre llista de reproducció i verifica ho és no establiu a Privat així others podeu vegeu ho.",
        "keywords": [
          "Compartiu Llista de reproducció",
          "Públic"
        ]
      },
      {
        "title": "Toqueu Compartiu al Llista de reproducció Header",
        "description": "Toqueu el Compartiu icona i còpia el enllaç o envieu directament a messaging aplicacions.",
        "keywords": [
          "Còpia Enllaç",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Estalvi Un altre Creador’s Llista de reproducció a Vostre Biblioteca",
    "summary": "Seguiu seleccionat llistes de reproducció de altre canals així nous episodis apareix automàticament a vostre Biblioteca.",
    "steps": [
      {
        "title": "Obriu el Llista de reproducció al Creador’s Canal",
        "description": "Seleccioneu el Llistes de reproducció pestanya a qualsevol canal pàgina i obriu el llista de reproducció vostè voleu.",
        "keywords": [
          "Deseu Extern Llista de reproducció",
          "Biblioteca"
        ]
      },
      {
        "title": "Toqueu Afegiu (+) Deseu a Biblioteca",
        "description": "Toqueu Deseu Llista de reproducció així ho queda accessible a vostre Biblioteca menú.",
        "keywords": [
          "Biblioteca",
          "Automàtic Actualització"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Correcció Sense connexió Baixades Stuck a 0% o En pausa",
    "summary": "Si baixeu queues stall despite un actiu connexió, actualitza el cua i comproveu dispositiu emmagatzematge i Wi-Fi paràmetres.",
    "steps": [
      {
        "title": "Comproveu Wi-Fi Només Paràmetres i Gratuït Emmagatzematge",
        "description": "Feu segur Wi-Fi Només és no bloquejant mòbils baixades i verifica a menys 500 MB gratuït space.",
        "keywords": [
          "Stalled Cua",
          "Baixeu 0%"
        ]
      },
      {
        "title": "Pauseu i Repreneu el Baixeu Cua",
        "description": "Toqueu el aturat article a Baixades, Seleccioneu Pauseu després Repreneu, o traieu i re-baixar.",
        "keywords": [
          "Pauseu i Repreneu",
          "Re-download"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Ús del Temps Vist Targeta a Pista Visualització Activitat",
    "summary": "Vegeu diari i setmanal total visualització durada metrics directament de vostre Perfil menú.",
    "steps": [
      {
        "title": "Obriu Temps Vist al Perfil Pestanya",
        "description": "Obriu el Perfil pestanya i Seleccioneu Temps Vist.",
        "keywords": [
          "Temps Vist",
          "Diari Estadístiques"
        ]
      },
      {
        "title": "Revisió el Darrer 7 Dies Gràfic",
        "description": "Comproveu vostre diari average visualització minuts i ajusteu pausa recordatoris del mateix pantalla.",
        "keywords": [
          "Setmanal Gràfic",
          "Temps Control"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Accedir Local Baixades Ràpidament Mentre Completament Sense connexió",
    "summary": "Utilitzeu ràpida shortcuts a arribeu vostre Baixades pàgina fins i tot quan vostre dispositiu té zero xarxa connectivity.",
    "steps": [
      {
        "title": "Obriu KuroTube Mentre Sense connexió",
        "description": "quan desconnectat, el aplicació Mostra un Sense connexió bàner amb a directe shortcut botó a Baixades.",
        "keywords": [
          "mode avió",
          "Sense connexió Shortcut"
        ]
      },
      {
        "title": "Toqueu Obriu Baixades",
        "description": "Trieu qualsevol desat vídeo a reproduïu immediatament amb HD qualitat i local subtítols.",
        "keywords": [
          "Reproduïu Sense connexió",
          "Local Subtítols"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "Com a Activeu Two-Step Verificació (2FA) amb OTP",
    "summary": "Two-step verificació protegeix vostre KuroTube compte de no autoritzada accés per requiring un OTP codi sempre que inici de sessió a de a nous dispositiu.",
    "prerequisites": "Un authenticator aplicació (Google Authenticator / Microsoft Authenticator) o un actiu mòbil telèfon número.",
    "notes": "Botiga vostre emergència Còpia de seguretat Codis a a segur place a case vostè mai perdeu accés a vostre dispositiu.",
    "steps": [
      {
        "title": "Obriu Privacitat & Seguretat Menú",
        "description": "Aneu a Paràmetres > Compte Seguretat > Two-Step Verificació.",
        "keywords": [
          "Paràmetres",
          "Compte Seguretat",
          "2-Pas Verificació"
        ]
      },
      {
        "title": "Enllaç Vostre Authenticator Aplicació",
        "description": "Escanegeu el secret QR codi o entra el setup key a vostre authenticator aplicació.",
        "keywords": [
          "Secret QR Codi",
          "Google Authenticator"
        ]
      },
      {
        "title": "Verifica Vostre Primer 6-Dígit Codi",
        "description": "Entra el 6-dígit codi displayed a vostre authenticator aplicació a confirmeu compte protecció activació.",
        "keywords": [
          "6-Dígit OTP",
          "Confirmeu Activació"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Gestió Visualització Historial, Cerca Historial, i Llista de reproducció Privacitat",
    "summary": "KuroTube dóna vostè completeu control sobre vostre navegació historial dades a manteniu vostre personal anime visualització activitat privat.",
    "notes": "Esborrat vostre visualització historial restableix personalized vídeo recomanacions a vostre Inici flux.",
    "steps": [
      {
        "title": "Obriu Historial Paràmetres",
        "description": "Obriu Visualització Historial de vostre perfil, després toqueu el Opcions botó al superior dret cantonada.",
        "keywords": [
          "Visualització Historial",
          "Opcions"
        ]
      },
      {
        "title": "Pauseu o Clar Historial",
        "description": "Seleccioneu Pauseu Visualització Historial a visualització sense gravació entries, o Clar Tot Historial a eixugueu vostre visualització log.",
        "keywords": [
          "Pauseu Historial",
          "Clar Tot Historial"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Gestió Android Dispositiu Permisos (Càmera, Micròfon, i Emmagatzematge)",
    "summary": "KuroTube adheres al Menys Privilege principle, requesting només permisos estrictament obligatori per a específic usuari funcions.",
    "notes": "Podeu revoqueu opcional permisos en qualsevol moment sense affecting core anime vídeo reproducció a KuroTube.",
    "steps": [
      {
        "title": "Obriu Aplicació Permisos Paràmetres",
        "description": "Aneu a Paràmetres > Aplicació Permisos dins KuroTube, o obriu Android Sistema Paràmetres > Aplicacions > KuroTube > Permisos.",
        "keywords": [
          "Aplicació Permisos",
          "Sistema Paràmetres"
        ]
      },
      {
        "title": "Gestioneu Càmera i Micròfon Accés",
        "description": "Càmera i Micròfon permisos són només necessari quan gravació pujades a Creador Estudi, agafant a perfil foto, o ús de Veu Cerca.",
        "keywords": [
          "Càmera Permís",
          "Micròfon Permís",
          "Creador Estudi"
        ]
      },
      {
        "title": "Gestioneu Multimèdia i Emmagatzematge Accés",
        "description": "Emmagatzematge accés és utilitzat només per a estalvi sense connexió baixades i exportant usuari-requested captures.",
        "keywords": [
          "Emmagatzematge Permís",
          "Sense connexió Baixades"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring i Acabant Actiu Inicia la sessió Sessions a Altre Dispositius",
    "summary": "Inspeccioneu cada telèfon, tauleta, o navegador actualment iniciat a a vostre compte i revoqueu unfamiliar dispositius immediatament.",
    "steps": [
      {
        "title": "Obriu Actiu Sessions Llista a Paràmetres",
        "description": "Aneu a Paràmetres > Compte & Seguretat i desplaceu-vos al Dispositius & Actiu Sessions panell.",
        "keywords": [
          "Actiu Sessions",
          "Unfamiliar Dispositiu"
        ]
      },
      {
        "title": "Toqueu Tanqueu la sessió a Qualsevol Unrecognized Dispositiu",
        "description": "Toqueu el Tanca la sessió/Traieu icona següent a qualsevol sospitós dispositiu, després actualització vostre compte contrasenya dret fora.",
        "keywords": [
          "Final Sessió",
          "Canvieu Contrasenya"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Ús de 2FA Còpia de seguretat Codis Si Vostè Perdeu Vostre Telèfon",
    "summary": "Inici de sessió a a vostre compte fins i tot si vostre authenticator dispositiu és lost o broken per entrant a single-Utilitzeu 8-dígit còpia de seguretat recuperació codi.",
    "steps": [
      {
        "title": "Seleccioneu Proveu Un altre Way al OTP Pantalla",
        "description": "quan prompted per a a 6-dígit 2FA codi, toqueu el Utilitzeu Emergència Còpia de seguretat Codi enllaç.",
        "keywords": [
          "Còpia de seguretat Codis",
          "Lost OTP"
        ]
      },
      {
        "title": "Entra Un de Vostre Desat Còpia de seguretat Codis",
        "description": "Entra un unused còpia de seguretat codi, després generate a fresh establiu dins Seguretat Paràmetres immediatament.",
        "keywords": [
          "Emergència Codi",
          "Generate Nous Codis"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Girant a D’incògnit mode Mentre Veure",
    "summary": "Navegueu i visualització vídeos sense deixant traces a vostre visualització historial, cerca historial, o recomanació perfil.",
    "steps": [
      {
        "title": "Obriu Compte Menú o Perfil Pestanya",
        "description": "Toqueu vostre perfil avatar i Seleccioneu Activeu a D’incògnit mode.",
        "keywords": [
          "D’incògnit mode",
          "Privat Navegació"
        ]
      },
      {
        "title": "Activeu Desactivat D’incògnit mode quan Fet",
        "description": "el d’incògnit hat icona queda visible al principal barra mentre actiu. Toqueu ho en qualsevol moment a final el privat sessió.",
        "keywords": [
          "No Historial Trace",
          "Privat Sessió"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Paràmetre Privacitat per a Subscripcions, Vídeos que us agraden, i Desat Llistes de reproducció",
    "summary": "Amagueu vostre subscrits canals i preferit llistes de reproducció així només podeu vegeu els.",
    "steps": [
      {
        "title": "Obriu Privacitat & Dades a Paràmetres",
        "description": "Aneu a Paràmetres > Privacitat & Dades i trobeu el Públic Visibilitat interruptors.",
        "keywords": [
          "Subscripció Privacitat",
          "Privat Llistes de reproducció"
        ]
      },
      {
        "title": "Activeu Manteniu Els meus Llistes Privat Interruptors",
        "description": "Activeu a Manteniu tot meu subscripcions privat, Manteniu que us agraden vídeos privat, i Manteniu desat llistes de reproducció privat.",
        "keywords": [
          "Privacitat Interruptors",
          "Amagueu Llistes"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Activació Restringit mode per a Family Visualització",
    "summary": "Filtra fora madurs temes, intensa violència, i sensibles comentaris quan compartició vostre dispositiu amb infants o família.",
    "steps": [
      {
        "title": "Aneu a Paràmetres > Privacitat & Dades",
        "description": "Obriu Paràmetres i aspecte per al Restringit mode opció.",
        "keywords": [
          "Restringit mode",
          "Family Segur"
        ]
      },
      {
        "title": "Activeu a Restringit mode i Bloqueig amb Fixeu",
        "description": "Activeu al Restringit mode canvia. Podeu també bloqueig aquest paràmetre al dispositiu així ho no poden ser casually desactivat.",
        "keywords": [
          "Contingut Filtra",
          "Fixeu Bloqueig"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Gestió Micròfon Permís Exclusively per a Veu Cerca",
    "summary": "KuroTube activa el micròfon només quan vostè premeu el Veu Cerca micròfon botó i mai records àudio al fons.",
    "steps": [
      {
        "title": "concediu Micròfon Permís quan Prompted",
        "description": "la primera vegada vostè toqueu el micròfon icona al cerca barra, Trieu \"Mentre utilitzeu l'aplicació\" al Android permís avís.",
        "keywords": [
          "Micròfon Permís",
          "Veu Cerca"
        ]
      },
      {
        "title": "Revisió o Revoqueu Permís En qualsevol moment",
        "description": "Si previously denied, toqueu Obriu Aplicació Paràmetres al avís o aneu a través de Paràmetres > Privacitat.",
        "keywords": [
          "Revoqueu Permís",
          "Android Permís"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Ús de Android Foto Selector Sense Broad Emmagatzematge Permisos",
    "summary": "quan picking perfil avatars o captura de pantalla attachments, KuroTube utilitza Android's built-a Foto Selector així el aplicació només accesses el imatge vostè Seleccioneu.",
    "steps": [
      {
        "title": "Toqueu Imatge Pengen a Perfil o Centre d'ajuda",
        "description": "Toqueu vostre perfil avatar mentre edició o el captura de pantallper penjar box a a suport ticket.",
        "keywords": [
          "Foto Selector",
          "Multimèdia Privacitat"
        ]
      },
      {
        "title": "Seleccioneu un Imatge de Android Sistema Selector",
        "description": "Només el triat foto és compartit amb el aplicació sense granting accés a vostre sencer galeria.",
        "keywords": [
          "Menys Privilege",
          "Galeria Seguretat"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Gestió inici de sessió Alertes de Unknown Locations o Dispositius",
    "summary": "Emergència passos a agafeu dret fora si vostè rebeu a seguretat alerten quant a a inici de sessió de a dispositiu vostè don't recognize.",
    "steps": [
      {
        "title": "Feu clic no Me al Seguretat Alerten Correu electrònic",
        "description": "Obriu el KuroTeam Seguretat alerten correu electrònic i toqueu Protegiu Els meus Compte.",
        "keywords": [
          "Sospitós Inicia la sessió",
          "Protegiu Compte"
        ]
      },
      {
        "title": "Revoqueu Tot Sessions, Canvieu Contrasenya, i Verifica 2FA",
        "description": "Establiu a nous contrasenya, final tot actiu dispositiu sessions a Paràmetres, i revisió vostre authenticator setup.",
        "keywords": [
          "Revoqueu Sessions",
          "Verifica 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Denúncia Canal Impersonation o Creador Identitat Theft",
    "summary": "Denuncieu fake comptes pretending a utilitzeu vostre canal name, avatar, i pujades a mislead espectadors.",
    "steps": [
      {
        "title": "Obriu el Impersonator Canal i Toqueu Tres Punts",
        "description": "Navegueu al impersonator's canal perfil i Trieu Denuncieu Usuari.",
        "keywords": [
          "Impersonation",
          "Fake Compte"
        ]
      },
      {
        "title": "Trieu Impersonation i Inclou Originals Canal URL",
        "description": "Inclou vostre oficial canal URL així moderadors podeu verifica propietat i act contra el fake compte.",
        "keywords": [
          "Verifica Propietat",
          "Impersonation Denuncieu"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Vídeo Eliminació per a Privacitat Violations o Doxxing",
    "summary": "Si someone's vídeo exposes vostre sensibles personal detalls sense consentiment (inici adreça, telèfon número, o afrontar), fitxer a privacitat eliminació sol·licitud.",
    "steps": [
      {
        "title": "Nota Vídeo URL i Violation Marques de temps",
        "description": "Còpia el vídeo enllaç i el exacte marca de temps interval a vostre privat informació apareix.",
        "keywords": [
          "Anti-Doxxing",
          "Privacitat Violation"
        ]
      },
      {
        "title": "Envia Privacitat Complaint mitjançant Centre d'ajuda",
        "description": "Seleccioneu Seguretat & Privacitat al Contacte Us formulari i specify que segments heu de ser blurred o suprimit.",
        "keywords": [
          "Traieu Personal Informació",
          "Privacitat Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Official Correus de KuroTeam Seguretat",
    "summary": "Confirmeu aquest contrasenya restableix missatges o compte notificacions de veritat originate de KuroTube's oficial domini abans de clicking qualsevol enllaç.",
    "steps": [
      {
        "title": "Comproveu Complet Sender Adreça i SPF/DKIM Verificació",
        "description": "Official KuroTube correus són sempre enviat de verificat domains i vol mai pregunteu per a vostre contrasenya.",
        "keywords": [
          "Correu electrònic Autenticitat",
          "Official Domini"
        ]
      },
      {
        "title": "Comproveu In-Aplicació Seguretat Centre quan Unsure",
        "description": "Eviteu clicking sospitós enllaços; obriu Paràmetres directament dins el aplicació a verifica compte estat.",
        "keywords": [
          "Anti-Phishing",
          "Compte Estat"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Gestió Opcional Regional Ubicació Preferiuències",
    "summary": "Ubicació permís és estrictament opcional i només utilitzat si vostè activeu regional trend discovery i localized pagament methods.",
    "steps": [
      {
        "title": "Revisió Ubicació Sol·licitud a Permís Paràmetres",
        "description": "Aneu a Paràmetres > Privacitat & Dades > Aplicació Permisos i inspeccioneu Ubicació estat.",
        "keywords": [
          "Ubicació Permís",
          "Regional Trends"
        ]
      },
      {
        "title": "Seleccioneu Contingut Regió Manualment Sense GPS",
        "description": "Podeu sempre Seleccioneu vostre contingut regió manualment a Paràmetres sense granting dispositiu GPS accés.",
        "keywords": [
          "Manual Regió",
          "No GPS Necessari"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Gestió Local Dispositiu Emmagatzematge (LocalStorage & IndexedDB)",
    "summary": "Apreneu què dades és desat localment a vostre dispositiu i com a clar ho en qualsevol moment per a completeu privacitat.",
    "steps": [
      {
        "title": "Enteneu Què Dades És Desat Localment",
        "description": "Local emmagatzematge holds tema preferències, reproducció repreneu marques de temps, i perfil caches així el aplicació opens ràpid sense connexió.",
        "keywords": [
          "IndexedDB",
          "Local Dades"
        ]
      },
      {
        "title": "Clar Local Navegació Dades a Paràmetres",
        "description": "Obriu Paràmetres > Emmagatzematge & Dades i Trieu Clar Local Dades a restableix WebView/navegador sessió emmagatzematge.",
        "keywords": [
          "Clar Dades",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protegint Infants amb Parental Controls",
    "summary": "Combineu Restringit mode, historial pauseu, i Fixeu bloqueja a manteniu kid-friendly anime visualització segur.",
    "steps": [
      {
        "title": "Activeu Restringit mode i Dispositiu Bloqueig",
        "description": "Aneu a Paràmetres > Privacitat & Dades, activeu Restringit mode, i bloqueig ho amb dispositiu verificació.",
        "keywords": [
          "Parental Control",
          "Kid Friendly"
        ]
      },
      {
        "title": "Desactiveu Reproducció automàtica i Establiu Diari Pantalla Limits",
        "description": "Activeu desactivat Reproducció automàtica i establiu a Pausa Recordatori cada 30 minuts a gestioneu diari pantalla temps.",
        "keywords": [
          "Pantalla Temps",
          "Diari Límit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Desactivant Personalized Ads Based a Visualització Historial",
    "summary": "Configureu vostre privacitat paràmetres així promotional recomanacions mai rely a vostre personal cerca o visualització historial.",
    "steps": [
      {
        "title": "Obriu Paràmetres > Privacitat & Dades",
        "description": "Desplaceu-vos al Personalization & Analítiques secció al Privacitat & Dades pàgina.",
        "keywords": [
          "Ad Personalization",
          "Dades Privacitat"
        ]
      },
      {
        "title": "Activeu Desactivat Promotional Personalization",
        "description": "Activeu el canvia Desa rebeu només generic promotions amb zero interest tracking.",
        "keywords": [
          "Desactiveu Tracking",
          "Privacitat"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Seguretat de Extern Enllaços a Creador Vídeo Descripcions",
    "summary": "KuroTube Mostra un interstitial avís pantalla sempre que vostè toqueu potentially risky extern enllaços a descripcions o comentaris.",
    "steps": [
      {
        "title": "Inspeccioneu Objectiu Domini al Enllaç Confirmació Pantalla",
        "description": "quan tapping un extern URL, comproveu el complet destination domini mostrat a KuroTube's redireccioneu avís.",
        "keywords": [
          "Extern Enllaç",
          "Avís Quadre de diàleg"
        ]
      },
      {
        "title": "Cancel·leu·la Si el Domini Sembla Unfamiliar o Mimics Official Sites",
        "description": "Toqueu Torneu a KuroTube si el destination utilitza lookalike spelling o a sospitós domini extension.",
        "keywords": [
          "Eviteu Programari maliciós",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Compte Seguretat Activitat Logs per al Darrer 30 Dies",
    "summary": "Audit contrasenya canvis, correu electrònic enllaç actualitzacions, i sensibles inici de sessió esdeveniments sobre el després de mes.",
    "steps": [
      {
        "title": "Aneu a Paràmetres > Compte & Seguretat",
        "description": "Obriu Recents Seguretat Activitat sota el Compte & Seguretat pestanya.",
        "keywords": [
          "Seguretat Log",
          "Compte Audit"
        ]
      },
      {
        "title": "Comproveu Marca de temps, Dispositiu Type, i Action",
        "description": "Verifica aquest cada logged seguretat esdeveniment matches vostre teniu actions.",
        "keywords": [
          "Seguretat Esdeveniments",
          "Inicia la sessió Historial"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting un Official Copyright Eliminació Avís (DMCA Retirada)",
    "summary": "Rights holders podeu envia a formal retirada avís si seu originals vídeo treballa era re-uploaded a complet sense autorització.",
    "steps": [
      {
        "title": "Prepareu Prova de Originals Propietat",
        "description": "Gravació vostre originals vídeo URL, el infringing tornada a penjar URL, i documentació de drets d’autor documentation.",
        "keywords": [
          "DMCA Retirada",
          "Copyright"
        ]
      },
      {
        "title": "Envia el Copyright Infringement Formulari",
        "description": "Utilitzeu Denuncieu al vídeo > Infringes Els meus Rights > Copyright Problema així nostres equip legal podeu revisió ho.",
        "keywords": [
          "Legal Equip",
          "Re-upload"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protegint Creador Comptes Contra Hijacking",
    "summary": "Seguiu aquest avançat seguretat checklist per a canals amb gran subscriptor bases i actiu KuroCoin balances.",
    "steps": [
      {
        "title": "Requereix Aplicació-Based 2FA En lloc d’això de SMS",
        "description": "Authenticator aplicacions són lluny més resilient contra SIM-swapping attacks que SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator Aplicació"
        ]
      },
      {
        "title": "Utilitzeu a Separeu Dedicated Correu electrònic per a Estudi Gestió",
        "description": "mai llista vostre principal inici de sessió correu electrònic com vostre públic negocis inquiry correu electrònic a vostre canal pàgina.",
        "keywords": [
          "Negocis Correu electrònic",
          "Creador Seguretat"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Esborrat Cerca Historial Automàticament i Manualment",
    "summary": "Traieu després de paraula clau suggeriments vostè typed al KuroTube cerca barra.",
    "steps": [
      {
        "title": "Toqueu el Cerca Barra a Vegeu Recents Queries",
        "description": "Toqueu el Cerca box al principal del pantalla i long-premeu qualsevol recents paraula clau a traieu ho individually.",
        "keywords": [
          "Cerca Historial",
          "Traieu Paraula clau"
        ]
      },
      {
        "title": "Clar Tot Cerca Historial a Paràmetres",
        "description": "Aneu a Paràmetres > Privacitat & Dades i toqueu Clar Cerca Historial a eixugueu el sencer log a l’instantani.",
        "keywords": [
          "Clar Cerca",
          "Cerca Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Comprensió Dades Encryption i Connexió Seguretat a KuroTube",
    "summary": "Tot autenticació traffic, KuroCoin transactions, i suport missatges són xifrat ús de modern TLS protocols.",
    "steps": [
      {
        "title": "Xifrat Inicia la sessió & Pagament Sessions",
        "description": "Contrasenya credencials són mai desat a plain text i tot fitxa exchanges occur sobre xifrat canals.",
        "keywords": [
          "TLS Encryption",
          "Contrasenya Hashing"
        ]
      },
      {
        "title": "Manteniu Vostre Aplicació Versió Amunt a Dades",
        "description": "Manteniu KuroTube actualitzat a rebeu el més recents seguretat certificat renewals i sistema patches.",
        "keywords": [
          "Seguretat Patch",
          "Més recents Versió"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Gestió Android Aplicació Notificacions i Sistema Alerten Canals",
    "summary": "Configureu Publicació_Notificacions a Android 13+ així vostè només rebeu el notificació canals aquest matter a vostè.",
    "steps": [
      {
        "title": "Obriu Android Notificació Paràmetres per a KuroTube",
        "description": "Obriu Dispositiu Paràmetres > Aplicacions > KuroTube > Notificacions.",
        "keywords": [
          "Android Notificacions",
          "Notificació Canals"
        ]
      },
      {
        "title": "Activeu Desactivat Unneeded Canals",
        "description": "Activeu canals com ara com Subscripció Pujades, Comenta Respostes, o Seguretat Alertes independentment.",
        "keywords": [
          "Notificació Categories",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Denúncia Tecnologianical Seguretat Vulnerabilities (Responsible Divulgació)",
    "summary": "Seguretat researchers o usuaris qui discover a privacitat gap o seguretat error podeu denúncia ho responsibly a KuroTeam.",
    "steps": [
      {
        "title": "Document Reproduction Steps De manera segura",
        "description": "Gravació technical findings sense accedir o altering altre usuaris' dades o en execució aggressive carrega tests.",
        "keywords": [
          "Recompensa per errors",
          "Seguretat Vulnerability"
        ]
      },
      {
        "title": "Envia Denuncieu Sota Seguretat & Privacitat",
        "description": "Envieu complet detalls mitjançant Centre d'ajuda > Contacte Us així nostres seguretat equip podeu investigate ràpidament.",
        "keywords": [
          "Seguretat Equip",
          "Responsible Divulgació"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tips per a Trobant Anime Títols, OSTs, i Creadors Amb Específic Keywords",
    "summary": "Utilitzeu KuroTube’s intel·ligent cerca barra a localitzeu vídeos per podeuçó títol, character name, veu actor, o creador canal.",
    "steps": [
      {
        "title": "Toqueu el Magnifying Glass al Principal Header",
        "description": "Entra un anime títol o creador name al KuroTube Barra de cerca i trieu de instantani suggeriments.",
        "keywords": [
          "Cerqueu a KuroTube",
          "Keywords"
        ]
      },
      {
        "title": "Utilitzeu Quotes per a Exacte Phrase Coincident",
        "description": "Wrap phrases a double quotes (e.g., \"Opening 60FPS\") a trobeu exacte word sequences.",
        "keywords": [
          "Exacte Phrase",
          "Cerca Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Ús de Veu Cerca a Anglès i Indonesian",
    "summary": "Trobeu preferit anime vídeos hands-gratuït per parlant títols a través de built-a Android veu reconeixement.",
    "prerequisites": "Micròfon permís granted i Google veu reconeixement a.",
    "steps": [
      {
        "title": "Toqueu el Micròfon Icona Al costat del Cerca Barra",
        "description": "Toqueu el micròfon icona a inicia Tako’s escolta indicator.",
        "keywords": [
          "Veu Cerca",
          "Micròfon Icona"
        ]
      },
      {
        "title": "Parla Vostre Keywords Clearly",
        "description": "Dir-ho el anime títol o creador name aloud. En directe transcription populates cerca resultats automàticament.",
        "keywords": [
          "Veu Transcription",
          "Real-Time"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtratge Cerca Resultats per Categoria, Durada, i 60FPS Qualitat",
    "summary": "Narrow cerca resultats a full-length vídeos, Shorts clips, o verificat 60FPS i 4K pujades.",
    "steps": [
      {
        "title": "Obriu el Filtra Panell a Cerca Resultats",
        "description": "Després de en execució a cerca, toqueu Filtra a sota el cerca barra.",
        "keywords": [
          "Cerca Filtres",
          "60FPS"
        ]
      },
      {
        "title": "Apliqueu Combinat Criteria",
        "description": "Trieu pengen dades (Aquest Setmana/Aquest Mes), type (Vídeo/Canal/Llista de reproducció), i HD/60FPS insígnies.",
        "keywords": [
          "Pengen Dades",
          "Filtra Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Trobant Canals Directament Amb @identificador Cerca",
    "summary": "Escriptura @ followed per a creador identificador surfaces seu oficial canal targeta right al principal.",
    "steps": [
      {
        "title": "Comenceu Vostre Cerca Amb @",
        "description": "Type per a exemple @kuroteam o @creador_name al cerca barra.",
        "keywords": [
          "@identificador Cerca",
          "Official Canal"
        ]
      },
      {
        "title": "Toqueu el Canal Targeta al Principal",
        "description": "el coincident canal targeta amb subscriptor count i Subscriviu-vos botó apareix primer.",
        "keywords": [
          "Canal Targeta",
          "Principal Resultat"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Contingut per Comunitat Tendència #Etiquetes",
    "summary": "Toqueu blue etiquetes a sobre títols o dins descripcions per navegar seleccionat fonts de coincident anime temes.",
    "steps": [
      {
        "title": "Toqueu a Etiqueta a Visualització o Cerca Pàgines",
        "description": "Toqueu etiquetes m'agrada #AnimeMV, #Sakuga, o #KuroShorts beneath el vídeo reproductor.",
        "keywords": [
          "#Etiqueta",
          "Etiqueta"
        ]
      },
      {
        "title": "Exploreu el Seleccionat Etiqueta Pàgina",
        "description": "el etiqueta pàgina showcases el més popular i més recent pujades ús de aquest etiqueta.",
        "keywords": [
          "Etiqueta Curation",
          "Tendència"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Reunió Tako el Interactiu Mascota a Aplicació Menús",
    "summary": "Tako el cute chibi blue octopus és KuroTube’s oficial mascota featuring 12 animated expressions i així efectes.",
    "steps": [
      {
        "title": "Toqueu Tako al Header o calaix de navegació",
        "description": "Toqueu Tako al principal barra o dins el mascota fase al calaix de navegació.",
        "keywords": [
          "Tako Mascota",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Expressions i Playful So Efectes",
        "description": "Cada toqueu cycles a través de animated reaccions m'agrada Happy, Winking, Estima, i Excited.",
        "keywords": [
          "Tako Animació",
          "Mascota SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Commutant Tako Mascota Animacions a Deseu Bateria",
    "summary": "Si vostè preferiu a static interfície sense mascota moviment a menús, activeu Tako animacions desa un toqueu.",
    "steps": [
      {
        "title": "Obriu Paràmetres > Pantalla & Aplicació",
        "description": "Obriu Paràmetres i aneu a Pantalla & Aplicació.",
        "keywords": [
          "Animació de la mascota",
          "Deseu Bateria"
        ]
      },
      {
        "title": "Activeu Mascota Animacions",
        "description": "Canvia Mascota Animacions a o desactivat en qualsevol moment according a vostre visual preferiuència.",
        "keywords": [
          "Animació Activeu",
          "Pantalla Preferiuència"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Ús de Inici Categoria Pastilles a Canvia Temes Ràpidament",
    "summary": "el categoria barra al principal de Inici permet vostè filtra vostre flux a Vídeo musical d'anime, Jocs, Música Cobreix, o Videoblogs a l’instantani.",
    "steps": [
      {
        "title": "Desplaceu-vos el Categoria Barra al Principal de Inici",
        "description": "a Inici, llisqueu horizontally a pastilles m'agrada Tot, Vídeo musical d'anime, Jocs, Música Cobreix, i Tutorials.",
        "keywords": [
          "Categoria Pastilles",
          "Inici Flux"
        ]
      },
      {
        "title": "Toqueu Vostre Desitjat Categoria",
        "description": "el vídeo flux actualitzacions dret fora; toqueu Tot a torneu a vostre barrejat Inici flux.",
        "keywords": [
          "Inici Filtra",
          "Vídeo musical d'anime"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Vídeos Amb no Interessat",
    "summary": "Digueu Inici recomanacions quan vostè no m’agrada a suggested tema així futur suggeriments convertiu-vos sharper.",
    "steps": [
      {
        "title": "Toqueu Tres Punts a Inici Vídeo Targeta",
        "description": "Obriu el de tres punts menú a qualsevol vídeo targeta vostè voleu a traieu de Inici.",
        "keywords": [
          "no Interessat",
          "Inici Flux"
        ]
      },
      {
        "title": "Trieu no Interessat i Opcional Motiu",
        "description": "el vídeo disappears immediatament i podeu provide comentaris m'agrada Ja vist o no meu interest.",
        "keywords": [
          "Recomanació Motiu",
          "Tune Flux"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Aturant Recomanacions De a Específic Canal",
    "summary": "Si un unfollowed canal manté appearing a vostre suggeriments, silencia seu recomanacions fàcilment.",
    "steps": [
      {
        "title": "Obriu Tres Punts a Qualsevol Vídeo De Aquest Canal",
        "description": "Toqueu el de tres punts icona al targeta a Inici o Amunt Següent.",
        "keywords": [
          "No Recomaneu",
          "Silencia Canal"
        ]
      },
      {
        "title": "Seleccioneu Don’t Recomaneu Canal",
        "description": "Vídeos de aquest canal aturada appearing a Inici suggeriments llevat que vostè cerca per a els.",
        "keywords": [
          "Net Flux",
          "Preferiuències"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "Com KuroTube Inici Recomanacions Treballa i Com a Restableix Els",
    "summary": "Apreneu què signals shape vostre Inici flux i com a restableix vostre recomanació perfil de scratch.",
    "steps": [
      {
        "title": "Enteneu Key Recomanació Signals",
        "description": "Suggeriments reflect visualització historial, subscrits canals, visualització completion velocitat, i que us agraden vídeos.",
        "keywords": [
          "Inici Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Restableix Recomanacions per Esborrat Historial",
        "description": "Obriu Paràmetres > Privacitat & Dades i clar Visualització & Cerca Historial per començar fresh.",
        "keywords": [
          "Restableix Algorithm",
          "Actualitza Flux"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Activació i Customizing el OLED Fosc Tema (#00040C)",
    "summary": "KuroTube funcions a deep OLED fosc tema amb cyan accents (#2596ser) per a comfortable nit visualització i AMOLED power savings.",
    "steps": [
      {
        "title": "Obriu Tema a Pantalla Paràmetres",
        "description": "Aneu a Paràmetres > Pantalla & Aplicació > Aplicació Tema.",
        "keywords": [
          "OLED Fosc Tema",
          "AMOLED"
        ]
      },
      {
        "title": "Trieu Fosc, Clar, o Seguiu Sistema",
        "description": "Seleccioneu Fosc mode per a ultra-deep #00040C OLED contrast a compatible pantalles.",
        "keywords": [
          "Fosc mode",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Ús de KuroTube Amb Android TalkBack Pantalla Reader",
    "summary": "Tot navegació elements, acció icones, i vídeo targetes inclou descriptives etiquetes per a Android pantalla-reader usuaris.",
    "steps": [
      {
        "title": "Activeu TalkBack a Android Accessibilitat Paràmetres",
        "description": "Activeu a Android’s pantalla reader a vostre dispositiu sistema accessibility paràmetres.",
        "keywords": [
          "TalkBack",
          "Accessibilitat"
        ]
      },
      {
        "title": "Llisqueu Esquerre o Dret a Navegueu Interactiu Controls",
        "description": "TalkBack announces vídeo títols, durations, canal names, i reproductor control functions.",
        "keywords": [
          "Pantalla Reader",
          "Spoken Navegació"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting Sistema & In-Aplicació Tipus de lletra Escala per a Easier Lectura",
    "summary": "KuroTube respects sistema tipus de lletra scaling i proporciona dedicated subtitular sizing per a effortless readability.",
    "steps": [
      {
        "title": "Ajusteu Tipus de lletra Mida a Dispositiu Pantalla Paràmetres",
        "description": "Obriu Android Paràmetres > Pantalla > Tipus de lletra Mida & Estil a escala UI text.",
        "keywords": [
          "Tipus de lletra Escala",
          "Readability"
        ]
      },
      {
        "title": "Escala Reproductor Subtítols Independentment",
        "description": "Dins el reproductor, toqueu Gear > Subtítols > Tipus de lletra Mida en canviar la mida subtítols separately.",
        "keywords": [
          "Subtitular Mida",
          "Gran Text"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Playing Versió Podeuçons & Anime OSTs Amb Música mode",
    "summary": "Música & Versió vídeos tenen a nota insígnia i suport continuous llista de reproducció i fons escolta.",
    "steps": [
      {
        "title": "Seleccioneu Música / Versió i remescla a Inici",
        "description": "Toqueu el Versió i remescla chip al principal de Inici o cerca per a vostre preferit anisong.",
        "keywords": [
          "Música mode",
          "Versió i remescla"
        ]
      },
      {
        "title": "Activeu Fons Reproduïu o Bucle",
        "description": "Cua música vídeos sequentially o activeu a fons àudio a escolta mentre ús de altre aplicacions.",
        "keywords": [
          "Anisong",
          "Música Llista de reproducció"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Nous Anime Estrenes mitjançant Destacat & Tendència",
    "summary": "Manteniu fins amb fresh sakuga talls, setmanal principal AMVs, i tendència debats al comunitat.",
    "steps": [
      {
        "title": "Comproveu Vídeos destacats al Principal de Inici",
        "description": "Obriu Inici per navegar Vídeos destacats seleccionat per visual qualitat i rising interacció.",
        "keywords": [
          "Vídeos destacats",
          "Tendència Anime"
        ]
      },
      {
        "title": "Exploreu Categoria Trends",
        "description": "Utilitzeu categoria pastilles a comproveu tendència picks a Música, Jocs, i Vídeo musical d'anime.",
        "keywords": [
          "Tendència Charts",
          "Exploreu"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Ús de Adaptive Navegació Layouts a Tauletes i Foldables",
    "summary": "a ampli pantalles, tauletes, i foldables, KuroTube automàticament adapts inferior navegació a a lateral Navegació Rail.",
    "steps": [
      {
        "title": "Rotate Tauleta o Unfold Vostre Foldable Dispositiu",
        "description": "Un cop pantalla width crosses el tauleta breakpoint, principal navegació mou netament al vora esquerra.",
        "keywords": [
          "Tauleta Disposició",
          "Foldable"
        ]
      },
      {
        "title": "Collapse o Expand el Barra lateral a Ajust",
        "description": "Toqueu el superior esquerre menú icona a expand barra lateral etiquetes o compacte els a icones.",
        "keywords": [
          "Compacte Barra lateral",
          "Gran Pantalla"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Contingut Idioma i Regional Recomanació Preferiuències",
    "summary": "Ajusteu vostre contingut regió quan vostè voleu tendència fonts adaptada a Indonesia, Japan, o Global creadors.",
    "steps": [
      {
        "title": "Obriu Paràmetres > Pantalla & Aplicació",
        "description": "Desplaceu-vos a Ubicació & Contingut Idioma dins Pantalla & Aplicació paràmetres.",
        "keywords": [
          "Contingut Regió",
          "Japanese Creadors"
        ]
      },
      {
        "title": "Seleccioneu Vostre Preferit Tendència Regió",
        "description": "Trieu Indonesia, Japan, o Global així vostre Inici flux reflects vostre triat regió.",
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Ús de Ràpid Cerca Suggeriments i Popular Keywords",
    "summary": "As vostè type només a word o dos, autocompletat suggests coincident anime sèrie i tendència temes.",
    "steps": [
      {
        "title": "Comenceu Escriptura al KuroTube Cerca Barra",
        "description": "Type el primer pocs lletres de un anime títol abans de hitting Cerca.",
        "keywords": [
          "Cerca Suggeriments",
          "Autocompletat"
        ]
      },
      {
        "title": "Toqueu a Suggestion o Utilitzeu el Refine Fletxa",
        "description": "Toqueu qualsevol suggestion a cerca dret fora, o toqueu el fletxa icona a refine ho further.",
        "keywords": [
          "Refine Query",
          "Ràpid Cerca"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Desactivant Cerca Suggeriments Based a Després de Historial",
    "summary": "Manteniu vostre cerca barra net a compartit pantalles per posant en pausa després de paraula clau historial emmagatzematge.",
    "steps": [
      {
        "title": "Aneu a Paràmetres > Privacitat & Dades",
        "description": "Obriu Privacitat & Dades i desplaceu-vos a Cerca Historial paràmetres.",
        "keywords": [
          "Pauseu Cerca Historial",
          "Net Cerca Barra"
        ]
      },
      {
        "title": "Activeu Pauseu Cerca Historial",
        "description": "Activeu a Pauseu Cerca Historial així futur queries són no desat com suggeriments.",
        "keywords": [
          "Cerca Privacitat",
          "Pauseu"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Activació Sense distraccions Enfocament mode al Visualització Pàgina",
    "summary": "Amagueu lateral recomanacions i comentaris temporalment mentre immersing yourself a dramatic episodis.",
    "steps": [
      {
        "title": "Seleccioneu Teatre mode o Pantalla completa al Reproductor",
        "description": "Toqueu Teatre mode a spotlight el ampli vídeo finestra de visualització.",
        "keywords": [
          "Enfocament mode",
          "Distraction-Free"
        ]
      },
      {
        "title": "Activeu Desactivat Danmaku Temporalment Si Necessari",
        "description": "Toqueu el Danmaku activeu a clar floating text durant key emotional scenes.",
        "keywords": [
          "Amagueu Danmaku",
          "Cinematogràfic mode"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Comprensió Verificat Insígnies i Música Etiquetes a Vídeo Targetes",
    "summary": "Apreneu què verificat marques de verificació, música-nota insígnies, i 60FPS/En directe etiquetes significa a vídeo targetes.",
    "steps": [
      {
        "title": "Identify Blue Checkmarks i Música Nota Insígnies",
        "description": "A blue checkmark marca un oficial verificat canal, mentre a música nota marca oficial artista estrenes.",
        "keywords": [
          "Verificat Insígnia",
          "Música Etiqueta"
        ]
      },
      {
        "title": "Comproveu Resolució i Durada Insígnies a Miniatures",
        "description": "el inferior dret miniatura cantonada Mostra total durada, o red En directe quan retransmissió en directe.",
        "keywords": [
          "En directe Insígnia",
          "Vídeo Durada"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Ús de Long-Press Ràpida Actions a Vídeo Targetes",
    "summary": "Deseu a Mireu-ho més tard o copiar enllaçaros faster per prement i holding qualsevol vídeo targeta a Inici.",
    "steps": [
      {
        "title": "Premeu i Manteniu Qualsevol Vídeo Targeta per a 1 Segon",
        "description": "a Inici o cerca fonts, premeu i manteniu el títol o miniatura.",
        "keywords": [
          "Llarg Premeu",
          "Context Menú"
        ]
      },
      {
        "title": "Trieu a Ràpida Action De el Menú",
        "description": "Trieu Deseu a Mireu-ho més tard, Afegiu a Cua, Deseu a Llista de reproducció, o Compartiu.",
        "keywords": [
          "Ràpida Actions",
          "Cua"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Denúncia Inadequat Cerca Resultats o Autocompletat Predictions",
    "summary": "Ajuda manteniu cerca net per denúncia enganyoses o policy-que incompleixen autocompletat predictions.",
    "steps": [
      {
        "title": "Long-Press el Problematic Cerca Suggestion",
        "description": "Dins autocompletat suggeriments, premeu i manteniu el inadequat prediction fila.",
        "keywords": [
          "Denuncieu Prediction",
          "Autocompletat"
        ]
      },
      {
        "title": "Seleccioneu Denuncieu Cerca Prediction",
        "description": "Trieu a denúncia motiu i envia així nostres cerca qualitat equip podeu revisió i filtra ho.",
        "keywords": [
          "Cerca Qualitat",
          "Filtra Suggeriments"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Resolució de problemes Vídeo Emmagatzematge intermedi, Stuttering, o Lent Reproducció",
    "summary": "Stuttering o emmagatzematge intermedi és normalment caused per fluctuating xarxa bandwidth, acumulat aplicació memòria cau, o a vídeo resolució aquest exceeds vostre connexió velocitat.",
    "notes": "Si emmagatzematge intermedi persists a tot vídeos, comproveu si vostre dispositiu estalvi de bateria mode és throttling GPU rendiment.",
    "steps": [
      {
        "title": "Comproveu Xarxa Signal Estabilitat",
        "description": "Assegureu-vos vostre Wi-Fi o 4G/5G signal és steady. Podeu prova per obertura un altre pàgina a confirmeu actiu dades availability.",
        "keywords": [
          "Xarxa Estabilitat",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": "Temporalment Inferior Vídeo Resolució",
        "description": "Toqueu el icona d’engranatgea al reproductor i pas avall resolució de 1080p 60FPS a 720p o 480p a lighten dades loading.",
        "keywords": [
          "icona d’engranatgea",
          "720p Resolució",
          "480p Resolució"
        ]
      },
      {
        "title": "Torneu a carregar Reproductor Sessió",
        "description": "Estireu avall al pantalla a actualitza el pàgina, o tanqueu el reproductor i reopen el vídeo.",
        "keywords": [
          "Actualitza Pàgina",
          "Torneu a carregar"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Correcció Que falta So o Out-de-Sincronització Àudio i Vídeo",
    "summary": "Silent reproducció o àudio lagging a pocs segons darrere character lip-sincronitzar podeu ser resolved amb a pocs ràpida àudio calibration passos.",
    "notes": "KuroTube's obertura sequence utilitza high-definition stereo àudio directament integrated amb vostre dispositiu àudio maquinari.",
    "steps": [
      {
        "title": "Comproveu Físic Multimèdia Volum Nivell",
        "description": "Premeu vostre telèfon's físic Volum Amunt botó. Assegureu-vos el multimèdia lliscador és a sobre 50% i no silenciat o silenced per No Molestieu.",
        "keywords": [
          "Volum Amunt",
          "Multimèdia Lliscador",
          "mode silenciós"
        ]
      },
      {
        "title": "Comproveu Bluetooth Àudio Dispositiu Connexió",
        "description": "Si ús de sense fil earbuds o speakers, feu segur a low-latency còdec (AAC/aptX) és a minimize Bluetooth àudio lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Baixa Latència",
          "AAC Còdec"
        ]
      },
      {
        "title": "Resync el Vídeo Reproductor",
        "description": "Rewind 5 segons per doble tocping el costat esquerre del pantalla a re-align el àudio i vídeo decoders.",
        "keywords": [
          "Rewind 5 Segons",
          "Àudio Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "Com a Clar Aplicació Memòria cau i Actualització Vostre KuroTube Versió",
    "summary": "Periòdicament esborrat temporal memòria cau fitxers manté KuroTube lightweight, snappy, i gratuït de interfície glitches.",
    "notes": "Esborrat memòria cau mai deletes vostre compte o Mireu-ho més tard cua.",
    "steps": [
      {
        "title": "Obriu KuroTube Paràmetres",
        "description": "Obriu Paràmetres del aplicació navegació barra lateral.",
        "keywords": [
          "Paràmetres",
          "Aplicació Memòria cau"
        ]
      },
      {
        "title": "Seleccioneu Clar Memòria cau Opció",
        "description": "Desplaceu-vos a Emmagatzematge & Dades i toqueu Clar Aplicació Memòria cau. Temporal fitxers i miniatures són suprimit sense deleting vostre sense connexió baixades.",
        "keywords": [
          "Clar Memòria cau",
          "Emmagatzematge & Dades",
          "Temporal Fitxers"
        ]
      },
      {
        "title": "Comproveu per a Més recents Versió Actualitzacions",
        "description": "Sota Quant a KuroTube, toqueu Comproveu per a Actualitzacions a verifica vostè són en execució el més recents error fixes i 60FPS estabilitat improvements.",
        "keywords": [
          "Quant a KuroTube",
          "Comproveu Actualitzacions",
          "60FPS Estabilitat"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Correcció Negres Vídeo Pantalla Mentre Àudio Manté Playing",
    "summary": "A negres imatge amb working àudio és typically caused per a maquinari vídeo decoder initialization hiccup o a PiP finestra transició.",
    "steps": [
      {
        "title": "Canvia Resolució Un Pas a Restableix Decoder",
        "description": "Toqueu icona d’engranatgea > Vídeo Qualitat, Seleccioneu a diferent resolució (e.g., 1080p a 720p), després canvia torneu.",
        "keywords": [
          "Negres Pantalla",
          "Decoder Restableix"
        ]
      },
      {
        "title": "Actualització Android Sistema WebView i Reinicieu Aplicació",
        "description": "Assegureu-vos Android Sistema WebView és fins a dades, després llisqueu KuroTube closed de Recents Aplicacions i relaunch.",
        "keywords": [
          "Sistema WebView",
          "Reinicieu Aplicació"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Gestió Unexpected Aplicació Crashes (Force Tanqueu)",
    "summary": "Eviteu sudden crashes per freeing amunt fons RAM i esborrat corrupted WebView memòria cau fitxers.",
    "steps": [
      {
        "title": "Tanqueu Heavy Fons Aplicacions",
        "description": "Sortiu adequate gratuït RAM i a menys 1 GB de gratuït intern emmagatzematge abans de playing 4K 60FPS retransmissions.",
        "keywords": [
          "Force Tanqueu",
          "Dispositiu RAM"
        ]
      },
      {
        "title": "Clar Aplicació Memòria cau a Android Paràmetres",
        "description": "Aneu a Dispositiu Paràmetres > Aplicacions > KuroTube > Emmagatzematge > Clar Memòria cau (eviteu Clar Dades si vostè teniu sense connexió baixades).",
        "keywords": [
          "Android Clar Memòria cau",
          "Estabilitat"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Correcció Pantalla completa no Rotating Automàticament a Paisatge",
    "summary": "Si prement pantalla completa o tilting vostre telèfon falla a canvia orientació, comproveu vostre Android sistema rotation bloqueig.",
    "steps": [
      {
        "title": "Comproveu Auto-Rotate Activeu a Android Ràpida Paràmetres",
        "description": "Llisqueu avall vostre barra d’estat i verifica aquest Auto-Rotate és girat a.",
        "keywords": [
          "Auto-Rotate",
          "Pantalla completa"
        ]
      },
      {
        "title": "Toqueu el Pantalla completa Fotograma Icona Manualment",
        "description": "Toqueu el cantonada-brackets pantalla completa icona al inferior dret reproductor cantonada a force paisatge sense relying al gyroscope.",
        "keywords": [
          "Paisatge Orientació",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Sincronització Físic Telèfon Volum Botons amb KuroTube Reproductor Lliscador",
    "summary": "KuroTube integra maquinari AudioManager esdeveniments així prement vostre telèfon's lateral volum tecles queda per sincronitzar amb el a-reproductor volum barra.",
    "steps": [
      {
        "title": "Assegureu-vos Volum Tecles Control Multimèdia Retransmissió",
        "description": "Dins el KuroTube reproductor, Volum Amunt/Avall tecles automàticament control el Android multimèdia àudio retransmissió.",
        "keywords": [
          "Físic Volum",
          "Multimèdia Retransmissió"
        ]
      },
      {
        "title": "Comproveu No Molestieu o Segur Volum Limits",
        "description": "Si volum atura increasing després de 70%, comproveu per a Android's Segur Headphone Volum Límit avís avís.",
        "keywords": [
          "Volum Límit",
          "Sincronització"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Gestió Stalled o Lent Aplicació Obertura Introducció Animació",
    "summary": "el KuropeningH/KuropeningV inicia introducció adapts automàticament a pantalla orientació amb a 7.5-segon seguretat timeout.",
    "steps": [
      {
        "title": "Espereu per a Automàtic Transició a Inici",
        "description": "Si CPU carrega és alta a startup, el aplicació automàticament skips després del introducció després de a pocs segons a Inici.",
        "keywords": [
          "Aplicació Introducció",
          "Inici Transició"
        ]
      },
      {
        "title": "Manteniu Dispositiu Orientació Steady per al Primer 3 Segons",
        "description": "Eviteu rotating vostre dispositiu repetidament durant el obertura animació així el native reproductor fa no torna a carregar el asset.",
        "keywords": [
          "Initial Orientació",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Vídeo Pujades Stuck a a Certain Percentage",
    "summary": "Repreneu gran vídeo pujades interrupted per xarxa canvia o dispositiu sleep mode.",
    "steps": [
      {
        "title": "Temporalment Manteniu Pantalla a / Unrestrict Bateria Mentre Pujada",
        "description": "Manteniu el pantalla actiu o exempt KuroTube de fons bateria throttling quan pujada fitxers sobre 1 GB.",
        "keywords": [
          "Pengen Stuck",
          "Bateria"
        ]
      },
      {
        "title": "Repreneu de Creador Estudi Esborranys",
        "description": "Re-Seleccioneu el mateix vídeo fitxer a Estudi; pujades automàticament repreneu del darrer completat chunk quan compatible.",
        "keywords": [
          "Repreneu Pengen",
          "Estudi Esborranys"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Correcció Miniatures i Canal Avatars Failing a Carrega a Inici",
    "summary": "Fix gray placeholder boxes o broken imatge icones per checking DNS filtres i actualitzant el imatge memòria cau.",
    "steps": [
      {
        "title": "Comproveu Si Privat DNS o Ad-Blockers Bloquegeu Assets",
        "description": "Aggressive DNS normes podeu bloquegeu extern imatge CDNs. Proveu temporalment canvi desactivat personalitzat Privat DNS.",
        "keywords": [
          "Que falta Miniatures",
          "Privat DNS"
        ]
      },
      {
        "title": "Estireu Avall Inici Pantalla a Torneu a carregar",
        "description": "Estireu a actualitza o clar imatge memòria cau sota Paràmetres > Emmagatzematge & Dades.",
        "keywords": [
          "Estireu a Actualitza",
          "Imatge Memòria cau"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Bateria Drain Mentre Veure 60FPS Anime",
    "summary": "60FPS i 4K decoding demand superior GPU throughput; seguiu aquests tips a preserveu bateria durant llarg visualització sessions.",
    "steps": [
      {
        "title": "Utilitzeu 720p o Estàndard 1080p A sota 25% Bateria",
        "description": "Stepping avall de 4K a 1080p o 720p talls maquinari vídeo decoding power ús substancialment.",
        "keywords": [
          "Deseu Bateria",
          "60FPS"
        ]
      },
      {
        "title": "Utilitzeu OLED Fosc Tema i moderate Brillantor",
        "description": "el #00040C fosc tema gira desactivat negres OLED pixels i manté vostre telèfon en execució cooler.",
        "keywords": [
          "OLED Pantalla",
          "Dispositiu Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Evitant Telèfon Overheating Durant En directe Retransmissions o 4K Reproducció",
    "summary": "Eviteu thermal throttling i fotograma drops caused per dispositiu heat buildup durant extended visualització sessions.",
    "steps": [
      {
        "title": "Traieu Thick Cases i Eviteu Ràpid Charging Mentre Veure",
        "description": "Ràpid charging simultaneously amb 60FPS retransmissió dràsticament increases bateria heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Activeu Desactivat Ambient mode i Pas Avall a 720p60",
        "description": "Doneu vostre telèfon a 5-minut període de refredament o reduïu GPU workload per desactivant extra visual shaders.",
        "keywords": [
          "Reduïu GPU Carrega",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Correcció Bluetooth Àudio Retard a TWS Earbuds i Auriculars",
    "summary": "Si àudio lags a fraction de a segon darrere vídeo a sense fil auriculars, activeu low-latency mode a vostre àudio gear.",
    "steps": [
      {
        "title": "Activeu a Joc / Baixa Latència mode a Vostre Earbuds Aplicació",
        "description": "Més modern TWS earbuds inclou a Joc mode aquest drops Bluetooth latència de ~250ms a sota 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Joc mode"
        ]
      },
      {
        "title": "Canvia Àudio Còdec a Android Paràmetres Si Necessari",
        "description": "Utilitzeu AAC o aptX Adaptive codecs a compatible i reduïu 2.4GHz sense fil interference.",
        "keywords": [
          "AAC Còdec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Pantalla Ajust per a Notches, Punch-Holes & Vora-a-Vora Pantalles",
    "summary": "KuroTube completament admet Android Vora-a-Vora insets així barra d’estatres i navegació gestos mai obscure interactiu controls.",
    "steps": [
      {
        "title": "Utilitzeu Native 16:9 Ajust Si a Càmera Retall Cobreix Subtítols",
        "description": "Pessigueu inward durant pantalla completa reproducció a torneu el vídeo dins segur margins fora del frontal càmera retall.",
        "keywords": [
          "Càmera Retall",
          "Edge-to-Edge"
        ]
      },
      {
        "title": "Comproveu Android Pantalla completa Aplicació Retall Paràmetre",
        "description": "Sota Android Paràmetres > Pantalla > Càmera Retall / Pantalla completa Aplicacions, assegureu-vos KuroTube és establiu a Automàtic.",
        "keywords": [
          "Punch-Hole",
          "barra d’estat"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Ús de KuroTube a Split-Screen i Multi-Window mode",
    "summary": "Visualització anime al principal half de vostre pantalla mentre agafant notes o replying a missatges al inferior half a Android.",
    "steps": [
      {
        "title": "Obriu Recents Aplicacions i Toqueu el KuroTube Aplicació Icona",
        "description": "Toqueu el KuroTube icona a sobre seu previsualització targeta al Android Recents Aplicacions selector.",
        "keywords": [
          "Desglossament Pantalla",
          "Multi-Window"
        ]
      },
      {
        "title": "Trieu Desglossament Pantalla i Trieu a Segon Aplicació",
        "description": "KuroTube's responsive UI automàticament adapts a narrow container dimensions.",
        "keywords": [
          "Responsive Disposició",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Correcció Virtuals Teclat Covering Comenta o Danmaku Entrada Fields",
    "summary": "Si el a-pantalla teclat obscures el comentaris entrada box mentre escriptura, ajusteu desplaceu-vos enfocament o canvia orientació temporalment.",
    "steps": [
      {
        "title": "Desplaceu-vos el Comenta Calaix Amunt Lleugerament Abans de Escriptura",
        "description": "Toqueu el comentaris box així el finestra de visualització scrolls el entrada netament a sobre el soft teclat.",
        "keywords": [
          "Soft Teclat",
          "Comenta Box"
        ]
      },
      {
        "title": "Utilitzeu Portrait mode per a Llarg Comentaris",
        "description": "Manteniu el telèfon vertically quan composing més temps respostes per a màxim lectura space a sobre el teclat.",
        "keywords": [
          "Portrait mode",
          "Escriptura"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Resolució de problemes Reproductor Error Missatges o Format no compatibleeu Avisos",
    "summary": "Resolve reproducció errors caused per expired multimèdia retransmissió tokens o sudden connexió drops.",
    "steps": [
      {
        "title": "Toqueu Torneu-ho a provar al Reproductor Error Superposició",
        "description": "Toqueu Torneu a carregar al centre del reproductor a sol·licitud a nova i vàlida retransmissió URL.",
        "keywords": [
          "Reproductor Error",
          "Torneu a carregar"
        ]
      },
      {
        "title": "Comproveu Vostre Android Sistema Dades & Temps",
        "description": "Un fora-de-sincronització dispositiu rellotge podeu pot fer que HTTPS retransmissió certificat comprovacions a fallin.",
        "keywords": [
          "Automàtic Temps",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Correcció Retardat D’entrada Notificacions per a Nous Pujades",
    "summary": "Assegureu-vos Android bateria optimization és no posant KuroTube's fons notificació listener a sleep.",
    "steps": [
      {
        "title": "Establiu KuroTube Bateria Ús a Sense restriccions",
        "description": "Obriu Dispositiu Paràmetres > Aplicacions > KuroTube > Bateria i Seleccioneu Sense restriccions.",
        "keywords": [
          "Retardat Notificacions",
          "Sense restriccions Bateria"
        ]
      },
      {
        "title": "Totow Fons Dades Ús",
        "description": "Verifica sistema Dades Estalvi és no bloquejant fons xarxa dades per a KuroTube.",
        "keywords": [
          "Fons Dades",
          "D’entrada Notificació"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, i Privat DNS Compatibility Mentre Retransmissió",
    "summary": "Distant VPN tunnels podeu bottleneck 60FPS retransmissió throughput o trigger extra seguretat challenges.",
    "steps": [
      {
        "title": "Pauseu VPN Temporalment Durant Heavy Emmagatzematge intermedi",
        "description": "Connecteu directament a través de vostre local ISP a arribeu el nearest low-latency CDN vora servidor.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Utilitzeu Desglossament Tunneling Si VPN És Obligatori",
        "description": "Bypass KuroTube a vostre VPN aplicació's Desglossament Tunneling llista així vídeo retransmissions executeu a complet velocitat.",
        "keywords": [
          "Desglossament Tunneling",
          "Complet Velocitat"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Correcció Visual Glitches o UI Stutter a Older GPUs",
    "summary": "Optimitzeu scrolling i animació smoothness a budget o older Android maquinari.",
    "steps": [
      {
        "title": "Activeu Desactivat Mascota Animacions i Reduïu Moviment",
        "description": "Obriu Paràmetres > Aspecte & Aplicació i desactiveu Tako Mascota Animacions / Reduïu Moviment a ease UI renderització.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Actualització Android Sistema WebView de Reproduïu Botiga",
        "description": "Actualització WebView instal·la el més recents Chromium maquinari acceleration fixes.",
        "keywords": [
          "Actualització WebView",
          "Maquinari Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recuperant el Aplicació Si a Blank Pantalla Apareix a Navegació",
    "summary": "Utilitzeu el built-a Torneu a carregar botó o Error Boundary recuperació sempre que a pàgina module falla a carrega.",
    "steps": [
      {
        "title": "Toqueu Torneu a carregar al Recuperació Superposició",
        "description": "Cada vegeu és protegit per un ErrorBoundary offering Torneu-ho a provar i Torneu a l'inici recuperació actions.",
        "keywords": [
          "Blank Pantalla",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Tanqueu Aplicació de Recents Aplicacions i Relaunch",
        "description": "Closing i reopening spawns a fresh WebView representador procés.",
        "keywords": [
          "Fresh Representador",
          "Recents Aplicacions"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Mínim Android OS Requisits i Dispositiu Specifications",
    "summary": "Comproveu aquest vostre telèfon o tauleta meets baseline requisits per a smooth 60FPS reproducció, Veu Cerca, i KuroShorts.",
    "steps": [
      {
        "title": "Verifica Mínim Android Versió (Android 7.0 / API 24)",
        "description": "KuroTube admet Android 7.0 Nougat i newer, amb peak rendiment a Android 10 a través de Android 16.",
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": "Assegureu-vos Adequate RAM i Gratuït Emmagatzematge",
        "description": "A menys 3 GB de RAM i 500 MB de gratuït emmagatzematge són recomanat per a caching i sense connexió baixades.",
        "keywords": [
          "3 GB RAM",
          "Mínim Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Resolució de problemes Captura de pantalla Attachment Pujades a Centre d'ajuda",
    "summary": "Si a captura de pantalla falla a adjunteu al Contacte Us formulari, verifica el imatge formateu i el 5 MB fitxer mida límit.",
    "steps": [
      {
        "title": "Utilitzeu PNG, JPG, o WebP Imatge Formata",
        "description": "Eviteu selecting RAW càmera fitxers o PDFs al Centre d'ajuda captura de pantalla selector.",
        "keywords": [
          "Captura de pantalla Attachment",
          "5MB Límit"
        ]
      },
      {
        "title": "Canvieu la mida o Retall Imatges Larger Que 5 MB",
        "description": "Estàndard telèfon screenshots són typically 300 KB–2 MB; retall al relevant àrea si oversized.",
        "keywords": [
          "Compress Imatge",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Ús del Android Torneu Botó a Descarta Modals i Drawers",
    "summary": "Prement el Android Torneu botó o vora gest netament surt pantalla completa mode, closes obriu drawers, o navigates torneu a Inici.",
    "steps": [
      {
        "title": "Premeu Torneu Un cop a Surt Pantalla completa Vídeo",
        "description": "Mentre veure a paisatge pantalla completa, a torneu gest surt smoothly torneu al estàndard visualització pàgina.",
        "keywords": [
          "Torneu Botó",
          "Gest Navegació"
        ]
      },
      {
        "title": "Premeu Torneu a Torneu al Anterior Pàgina",
        "description": "In-aplicació HashRouter navegació historial integra sense interrupcions amb Android's sistema Torneu gestió.",
        "keywords": [
          "HashRouter",
          "Torneu Navegació"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Completeu Diagnostic Informació quan Contacting Suport",
    "summary": "Ajuda KuroTeam engineers resolve bugs faster per including vostre aplicació versió, dispositiu model, i reproduction passos.",
    "steps": [
      {
        "title": "Comproveu Aplicació Versió a Paràmetres > Quant a",
        "description": "Nota el KuroTube construïu número (e.g., v1.1.8+Estable.202611292200) i vostre Android telèfon model.",
        "keywords": [
          "Diagnostic Informació",
          "Aplicació Versió"
        ]
      },
      {
        "title": "Envia Detalls al Contacte Us Formulari",
        "description": "Describe el passos leading fins al error, el exacte error text mostrat, i adjunteu a captura de pantalla si disponible.",
        "keywords": [
          "Contacte Us",
          "Denuncieu un error"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recuperant Corrupted Local Emmagatzematge Base de dades (IndexedDB)",
    "summary": "Si local visualització historial o convidat sessió dades falla a deseu due a emmagatzematge corruption, de manera segura re-initialize el local base de dades.",
    "steps": [
      {
        "title": "Sincronització o Nota Important Items Primer",
        "description": "Si iniciat a a un compte, vostre sincronitzades dades queda preservat de manera segura.",
        "keywords": [
          "Corrupted IndexedDB",
          "Local Restableix"
        ]
      },
      {
        "title": "Executeu Memòria cau & Local Sessió Cleanup a Paràmetres",
        "description": "Aneu a Paràmetres > Emmagatzematge & Dades, Trieu Restableix Local Memòria cau, i relaunch el aplicació.",
        "keywords": [
          "Restableix Base de dades",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Com a Obteniu Començat i Navegueu el KuroTube Inici Pàgina",
    "summary": "A ràpida guia a ús del navegació barra, instantani cerca, i el Shorts, Subscripcions, i Biblioteca pestanyes.",
    "steps": [
      {
        "title": "Seleccioneu a Contingut Zona a Inici",
        "description": "Utilitzeu categoria pestanyes com ara com Anime, Donghua, Música, o Jocs al principal de Inici a filtra el flux a real temps.",
        "keywords": [
          "inici",
          "navegació",
          "obtenint començat",
          "zones"
        ]
      },
      {
        "title": "Utilitzeu el \"?\" Teclat Shortcut",
        "description": "Premeu el question marca (?) key a qualsevol temps a vegeu tot reproductor i navegació shortcuts.",
        "keywords": [
          "shortcut",
          "teclat",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Instal·lant KuroTube com a Inici Pantalla Aplicació (PWA)",
    "summary": "Instal·la KuroTube a vostre Android o escriptori inici pantalla per a a pantalla completa experiència i sense connexió baixades accés.",
    "steps": [
      {
        "title": "Aneu a Paràmetres -> Ajuda & Política -> Quant a KuroTube",
        "description": "Toqueu el Instal·la KuroTube Aplicació botó o utilitzeu el Instal·la icona a vostre navegador adreça barra.",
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
    "title": "Gestió Canal Subscripcions i Més recents Flux Filtres",
    "summary": "Organitzeu vostre preferit canals, ordena el més recents pujades, i importa/exporta OPML subscripció llistes.",
    "steps": [
      {
        "title": "Obriu el Subscripcions Menú",
        "description": "Toqueu el Subscripcions icona a navegació a vegeu el més recent estrenes exclusively de canals vostè seguiu.",
        "keywords": [
          "subscripcions",
          "subscriviu-vos",
          "flux"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Aneu a Paràmetres -> Avançat -> Emmagatzematge & Dades a exporta o importa OPML subscripció llistes.",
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
    "title": "Subscribing a Públic Canal RSS 2.0 i Atom 1.0 Fonts",
    "summary": "Cada creador canal proporciona un oficial RSS/Atom flux enllaç aquest automàticament excludes privat i Caixa forta vídeos.",
    "steps": [
      {
        "title": "Còpia el RSS Enllaç del Canal Perfil",
        "description": "Obriu a creador canal pàgina i Seleccioneu el RSS / Atom Flux opció a còpia ho a un extern flux reader.",
        "keywords": [
          "rss",
          "atom",
          "flux"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Lectura Visualització Temps Statistics Charts (Diari, Setmanal, Mensual)",
    "summary": "Pista total minuts vist, diari averages, i categoria breakdowns mitjançant Paràmetres -> Gestió del temps.",
    "steps": [
      {
        "title": "Trieu Dia, Setmana, o Mes Interval",
        "description": "Aneu a Paràmetres -> 2) Gestió del temps i toqueu Dia, Setmana, o Mes al Statistics Gràfic targeta.",
        "keywords": [
          "visualització temps",
          "statistics",
          "gràfic",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Activació Hora d’anar a dormir Recordatoris, Pausa Alertes, i Diari Shorts Limits",
    "summary": "Establiu a hora d’anar a dormir recordatori programa (HH:MM), periodic pausa recordatoris, i a diari Shorts flux límit amb desbloqueu Fixeu.",
    "steps": [
      {
        "title": "Configureu Hora d’anar a dormir Hores i Pausa Interval",
        "description": "Activeu a Hora d’anar a dormir Recordatori i Trieu comenceu/final vegades. Si el Shorts límit és reached, desbloqueu ho amb vostre Parental Control Fixeu quan a.",
        "keywords": [
          "hora d’anar a dormir",
          "pausa",
          "shorts límit",
          "fixeu"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Diferències Entre Dispositiu Master Activeu, No Molestieu (DND), i Compte Seguretat",
    "summary": "el Master Activeu gestiona dispositiu OS notificació permís, mentre Compte Seguretat Alertes queden actiu fins i tot quan DND és a.",
    "steps": [
      {
        "title": "Obriu Paràmetres -> 3) Notificacions",
        "description": "Toqueu principal fila a gestioneu OS permisos. Utilitzeu DND a silenci regular notificacions sense bloquejant critical compte seguretat alertes.",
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
    "title": "Configuring Programat Digests i Silenciós Hores",
    "summary": "Paquet diari o setmanal canal alertes a un intel·ligent resum i activeu automàtic Silenciós Hores.",
    "steps": [
      {
        "title": "Activeu Programat Resum & Canal Normes",
        "description": "Aneu a Paràmetres -> Notificacions -> Programat Resum o configureu Silenciós Hores a Avançat Paràmetres -> Notificacions.",
        "keywords": [
          "resum",
          "resum",
          "silenciós hores"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Qui Podeu Comenta, Respon, i Envieu Directe Missatges",
    "summary": "Restringiu interaccions a Everyone o Seguit Usuaris Només independentment a través de Configuració de missatges.",
    "steps": [
      {
        "title": "Obriu el antiassetjament Controls Submenu",
        "description": "Aneu a Paràmetres -> 4) Configuració de missatges -> antiassetjament Alertes i configureu cada interacció agrupeu independentment.",
        "keywords": [
          "anti-harassment",
          "comentaris",
          "dm",
          "bloquegeu"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Gestió Bloquejat Keywords i Compte Blocklists",
    "summary": "Filtra correu brossa phrases automàticament, afegiu personalitzat bloquejat paraules, o cerca i unblock comptes de vostre llista de bloqueig.",
    "steps": [
      {
        "title": "Gestioneu Keywords & Llista de bloqueig",
        "description": "A Configuració de missatges, obriu Gestioneu Per defecte Llista de bloqueig Keywords a editeu filtres o Llista de bloqueig Gestió a unblock comptes.",
        "keywords": [
          "keywords",
          "correu brossa",
          "llista de bloqueig"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Activació Accessibilitat Reproductor, AAA Alta Contrast, i AMOLED mode",
    "summary": "Personalitzeu Alta Contrast temes, tipus de lletra scaling fins a 150%, 56px toqueu targets, i reduced moviment.",
    "steps": [
      {
        "title": "Activeu Accessibilitat Reproductor & Tema Estudi",
        "description": "Aneu a Paràmetres -> 11) Accessibilitat o Avançat Paràmetres -> Pantalla & Tema per personalitzar contrast, tipus de lletra escala, i moviment mode.",
        "keywords": [
          "accessibility",
          "alta contrast",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Ús de Àudio Descripció (AD), SDH Subtítols, i Inici de sessió Idioma Overlays",
    "summary": "el reproductor admet fons àudio ducking quan AD és actiu, subtitular scaling, i a inici de sessió idioma superposició finestra.",
    "steps": [
      {
        "title": "Configureu Accessibilitat Pista Preferiuències",
        "description": "Aneu a Paràmetres -> Avançat -> Subtítols & Accessibilitat Pistes a prioritize SDH, Àudio Descripció, i subtitular tipus de lletra mida.",
        "keywords": [
          "àudio descripció",
          "sdh",
          "inici de sessió idioma",
          "subtítols"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Vídeo Marcs, Vídeo Loops, i Imatge Watermarks",
    "summary": "Captura PNG/WebP marcs o fins a 5-segon vídeo loops amb opcional watermarks i ràpida compartiu suport.",
    "steps": [
      {
        "title": "Configureu Watermarks & Ràpida Compartiu",
        "description": "A Paràmetres -> 5) Altres paràmetres, Trieu vostre Imatge Marca d'aigua posició (Desactivat, Centre, Inferior Dret) abans de capturing marcs al reproductor.",
        "keywords": [
          "marca d'aigua",
          "captura",
          "captura de pantalla",
          "clip"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Addició Marca de temps Notes, X-Ray Targetes, i Temps Capsules",
    "summary": "Marcador key vídeo moments amb personal notes, navegueu character trivia mitjançant X-Ray, o programa a Temps Capsule.",
    "steps": [
      {
        "title": "Obriu el Notes o X-Ray Pestanya al Visualització Pàgina",
        "description": "Mentre veure a vídeo, utilitzeu el X-Ray & Notes panell a deseu marques de temps o inspeccioneu episodi trivia.",
        "keywords": [
          "xray",
          "notes",
          "marca de temps",
          "capsule"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Learning Japanese & Anime Condicions amb Study mode",
    "summary": "Pantalla dual bilingual subtítols, repetiu segments amb A-B looping, i deseu nous vocabulary a vostre study deck.",
    "steps": [
      {
        "title": "Obriu el Study mode Pàgina (/study)",
        "description": "Trieu a subtitled vídeo i activeu dual subtitular pantalla i sentence looping.",
        "keywords": [
          "study",
          "learning",
          "dual subtítols",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Tracking Sèrie Estrena Horaris i Unint-vos Circle Communities",
    "summary": "Vegeu el setmanal episodi estrena calendari i discuss el més recents episodi theories amb fan Circles.",
    "steps": [
      {
        "title": "Obriu Estrena Calendari & Circles Pàgines",
        "description": "Utilitzeu el Estrena Calendari menú a activeu anime/sèrie actualització recordatoris i el Circles pàgina per a discussion rooms.",
        "keywords": [
          "calendari",
          "sèrie",
          "circle",
          "comunitat"
        ]
      }
    ]
  }
};

export const caCatalogs = {
  "costumeThemeLabels": {
    "all": "Tots els temes",
    "classic": "Clàssic i icònic",
    "sports": "Pavelló esportiu",
    "professions": "Professions",
    "fantasy": "Fantasia i jocs de rol",
    "scifi": "Ciència-ficció i ciber",
    "matsuri": "Matsuri del Japó",
    "music": "Música i ídols",
    "culinary": "Cuina i cafeteria",
    "cozy": "Acollidor i animals",
    "adventure": "Aventura i estacionals"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-white sailor cap amb joyful sea-breeze expression i kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pink ribbon amb blushing idol gaze i blossom smile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor amb pixel-optic stare i cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Limited estacionals festival mask amb mischievous grin i lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted per a Sobirà de l'oceàs amb regal serene eyes."
    },
    "kuro_director": {
      "name": "Kuro Estudi Director",
      "description": "Estudi beret, clapperboard prop, i sharp creative director enfocament."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, i bow tie."
    },
    "star_guardian": {
      "name": "Starlight Tutor Kuro",
      "description": "Celestial beret amb glowing star glasses i magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing amb fiery justice eyes."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, i soccer ball ready per a kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, i outstretched ball deseu."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Strict referee eyes amb whistle blown i yellow/red targeta ready."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin amb court headband i spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Cool wink beneath a crisp sun visor while swinging a tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-fast badminton enfocament amb sweatdrop i feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Inici Executeu Slugger",
      "description": "Cheeky slugger wink amb batting cap i wooden home-run bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts enfocament, white-red hachimaki, i championship gold medal."
    },
    "swimmer_splash": {
      "name": "Oceà Butterfly Swimmer",
      "description": "Cheerful splash eyes behind tinted swim goggles i swim cap."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek esport visor, i energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet amb tinted visor i checkered victory flag!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-back shades, tropical lei collar, i bright surfboard."
    },
    "skater_street": {
      "name": "Street Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, i street skateboard."
    },
    "archery_ranger": {
      "name": "Precisió Bow Archer",
      "description": "Laser-sharp single-eye aim amb quiver collar i wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined face lifting a heavy steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze amb crisp fencing foil i victory stance."
    },
    "master_chef": {
      "name": "Five-Star Master Chef",
      "description": "Happy rosy smile sota a tall white chef toque while whisking up soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, i magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Space Astronaut",
      "description": "Wide starry eyes inside a gleaming space helmet holding a laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Kind reassuring smile amb head-mirror reflector, stethoscope, i care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare sota yellow rescue helmet amb water hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol eyes behind cool aviators, peaked cap, i whistle."
    },
    "pilot_sky": {
      "name": "Sky Captain Aviator",
      "description": "Dashing aviator goggles activat flight cap amb golden wing insígnia i compass."
    },
    "scholar_grad": {
      "name": "Principal Honor Graduate",
      "description": "Studious round glasses, mortarboard cap, crimson tie, i stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic eyes, velvet beret, i colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin amb welding goggles, safety helmet, i wrench."
    },
    "photo_journalist": {
      "name": "Scoop Camera Reporter",
      "description": "Alerten camera-flash smile amb press cap i DSLR camera ready."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin amb thick mustache i trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Star Wizard",
      "description": "Glowing mystical eyes sota a starry pointed hat holding an arcane wand."
    },
    "paladin_knight": {
      "name": "Silver Crest Paladin",
      "description": "Noble determined eyes behind steel helm crest amb sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet i wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful eyes beneath a floating golden halo amb healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin amb cute crimson horns i glowing potion flask."
    },
    "potion_witch": {
      "name": "Midnight Brew Witch",
      "description": "Sly cat-like wink sota wide witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning an obriu ancient spellbook de glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic eyes framed per a golden circlet i floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy eyes, playful tongue blep, i twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit eyes amb fiery scarf i crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Heart-sparkling eyes beneath a pearlescent unicorn horn i flower scarf."
    },
    "pirate_corsair": {
      "name": "Set Seas Captain",
      "description": "Daring pirate grin amb tricorne hat, gold trim, i shiny treasure moneda!"
    },
    "esports_pro": {
      "name": "Esports electrònics Arena Champion",
      "description": "Hyper-focused gamer eyes amb RGB neon headset i wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Fotograma Mecha Pilot",
      "description": "Zero-G combat gaze wearing a V-fin mecha crest i tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon pink amb amazed obriu mouth."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digital pixel optics, twin cyber antennae, i floating holo tauleta."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, cap, i retro console controller ready per a alta score."
    },
    "cyber_hacker": {
      "name": "Neon Graella Netrunner",
      "description": "Mysterious night-vision optics cracking firewalls activat holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, i plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity eyes, glowing antennae, i space orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching a gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Star",
      "description": "Twin glowing neon cyber auriculars amb sparkling star idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Viatgeser",
      "description": "Shocked spiral gaze watching temps bend a través de a golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze sota golden crescent kabuto i katana."
    },
    "shinobi_shadow": {
      "name": "Midnight Ombra Ninja",
      "description": "Sharp shinobi eyes beneath metal headband protector i spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit eyes amb white-red fox ears i lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Cool half-lidded stoic stare shaded per a wide bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype amb twisted matsuri headband i twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, i painted folding fan."
    },
    "onsen_relax": {
      "name": "Hot Spring Onsen Towel",
      "description": "Blissful steamed-out sleepy smile amb folded white towel activat head i matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing an adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing good fortune amb festival lantern."
    },
    "tengu_wind": {
      "name": "Mountain Tengu Spirit",
      "description": "Mischievous mountain spirit amb red oni mask charm i sacred wind fan."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, i fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Fase Centre Star Idol",
      "description": "Dazzling starlight eyes, sparkling tiara, ribbon, i glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink amb star shades i blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping smile wearing estudi DJ cans i holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orquestra Maestro",
      "description": "Refined musical poise amb conductor hat, bow tie, i baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful closed-eye expression playing a polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Midnight Jazz Brass",
      "description": "Smooth soulful groove amb fosc shades, beret, i golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fan Lightstick",
      "description": "Heart-eyes idol supporter cheering loudly amb glowing dual-color lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing heart out amb heart-shaped glasses i wireless micròfon!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe sota cozy auriculars amb steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked clip, i drumsticks."
    },
    "boba_lover": {
      "name": "Brown Sugar Boba Fan",
      "description": "Cheeks puffed sipping pearl boba tea beneath an adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Warm delighted smile, berry beret, apron, i crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Art Barista",
      "description": "Charming café wink amb green barista visor, apron, i latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Heart-filled eyes decorating sweet pastries amb cream ribbon & whisk."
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
      "name": "Ceremonial Matcha Allotjar",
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
      "description": "Proud sizzling chef squint amb frying pan flipping hot octopus balls!"
    },
    "neko_black_cat": {
      "name": "Midnight Neko Ears",
      "description": "Mischievous cat-slit eyes, whiskers, bell collar, i yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, i strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable eyes inside a round panda hoodie hugging a cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Dia Froggy",
      "description": "Cheerful round frog hoodie keeping dry amb a giant green leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy eyes inside a fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Warm Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, i a dripping jar de honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round cute penguin hood amb winter scarf i squeaky yellow rubber duck!"
    },
    "dino_chomp": {
      "name": "Little Chomp Dino",
      "description": "Fierce yet cute toothy dino rawr inside a spiked green dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity eyes, twin bobble antennae, i sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Midnight Star Pajamas",
      "description": "Cozy half-asleep smile amb cloud sleep mask pushed up & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene closed smile amb a fresh little green leaf sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles activat a fur-trimmed explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting eyes sota pith helmet peeking a través de binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild West Sheriff Tako",
      "description": "Sly squinting standoff stare amb wide cowboy hat i golden star insígnia!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly wide-eyed underwater wonder amb scuba mask i treasure moneda!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin amb straw sun hat i fishing rod cast a sea!"
    },
    "santa_holiday": {
      "name": "Winter Santa Kuro",
      "description": "Jolly rosy-cheeked Santa smile amb fluffy beard-mustache & gift box!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying a trick-or-treat bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming smile sota braided flower crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Warm snuggly wink a a knitted beanie clutching a steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Wind-kissed victory grin activat alta mountain summit amb expedició compass."
    },
    "campfire_camper": {
      "name": "Starry Night Camper",
      "description": "Awestruck eyes watching fireflies amb warm beanie i glowing lantern."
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
        "Up a 30 Virtual Monedes/dia Guanyeu cap",
        "2 Danmaku colors (White, Sky Blue)",
        "150-char comenta límit"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Virtual Monedes/dia Guanyeu cap",
        "3 Danmaku colors + 300-char comentaris",
        "Unlocks Avatar Marcs a Botiga Kuro"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Virtual Monedes/dia Guanyeu cap",
        "4 Danmaku colors + Neon Glow estil",
        "500-char comenta límit"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Virtual Monedes/dia Guanyeu cap",
        "5 Danmaku colors + Pixel Retro estil",
        "800-char comentaris & extra Mascota vestits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Virtual Monedes/dia Guanyeu cap",
        "6 Danmaku colors + Sakura Gradient estil",
        "1,200-char comentaris + Prestige insígnia aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Virtual Monedes/dia Guanyeu cap",
        "Tot 7 Danmaku colors + Gold Aurora estil",
        "1,600-char comentaris + Tot Botiga Kuro tiers desbloquejat"
      ]
    },
    "6": {
      "name": "Sobirà de l'oceà",
      "perks": [
        "Màxim 400 Virtual Monedes/dia Guanyeu cap",
        "Sovereign Lv6 Crown Insígnia & 2,000-char comentaris",
        "Exclusive Crown Aurora mascota outfit admissibilitat"
      ]
    }
  },
  "checkinRewards": {
    "1": "Dia 1",
    "2": "Dia 2",
    "3": "Dia 3 + congelació",
    "4": "Dia 4",
    "5": "Dia 5",
    "6": "Dia 6",
    "7": "Dia 7 gran"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Onada de sakura",
      "description": "Celebreu el festival d'estrenes d'anime de tardor amb missions estacionals i una insígnia limitada de l'onada de sakura!",
      "badgeText": "LIMITED EVENT"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Registre diari al port",
      "description": "Completeu avui el vostres registre diari una vegada."
    },
    "mis_daily_watch3": {
      "title": "Visualització 3 vídeos",
      "description": "Visualització 3 vídeos o kuroShorts diferents avui."
    },
    "mis_daily_comment1": {
      "title": "Deixeu un comentari reflexiu",
      "description": "Publiqueu almenys 1 comentari en qualsevol vídeo avui."
    },
    "mis_daily_share1": {
      "title": "Compartiu un vídeo",
      "description": "Compartiu 1 vídeo per xat o enllaç avui."
    },
    "mis_weekly_watch10": {
      "title": "Explorador de marató setmanal",
      "description": "Visualització 10 vídeos durant la setmana actual."
    },
    "mis_weekly_comments5": {
      "title": "Veu setmanal de la comunitat",
      "description": "Deixeu 5 comentaris a KuroTube aquesta setmana."
    },
    "mis_weekly_follow2": {
      "title": "Descobriu nous creadors",
      "description": "Seguiu 2 canals aquesta setmana."
    },
    "mis_once_first_follow": {
      "title": "Primer aliat de la tripulació",
      "description": "Seguiu el vostres primer canal de creador de KuroTube."
    },
    "mis_once_first_upload": {
      "title": "Debut de creador",
      "description": "Pengen el vostres primer vídeo o kuroShort a l'Estudi."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Marató de visualització del Matsuri",
      "description": "Visualització 5 vídeos durant el festival estacionals Kuro Matsuri."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Primera esquitxada",
      "description": "Visualització el vostres primer vídeo."
    },
    "ach_watch_10": {
      "title": "Entusiasta de l'anime",
      "description": "Visualització 10 vídeos en total."
    },
    "ach_watch_25": {
      "title": "Maratonià de sèries",
      "description": "Visualització 25 vídeos en total."
    },
    "ach_watch_50": {
      "title": "Arxiver otaku",
      "description": "Visualització 50 vídeos en total."
    },
    "ach_min_30": {
      "title": "Bussejador de mitja hora",
      "description": "Acumuleu 30 minuts de visualització."
    },
    "ach_min_120": {
      "title": "Viatger de rierol profund",
      "description": "Acumuleu 120 minuts de visualització."
    },
    "ach_cmt_1": {
      "title": "Primera ondulació",
      "description": "Publiqueu el vostres primer comentari."
    },
    "ach_cmt_10": {
      "title": "Comentarista actiu",
      "description": "Publiqueu 10 comentaris."
    },
    "ach_cmt_30": {
      "title": "Guardià de la tradició",
      "description": "Publiqueu 30 comentaris."
    },
    "ach_follow_1": {
      "title": "Recluta de la tripulació",
      "description": "Seguiu 1 canal."
    },
    "ach_follow_5": {
      "title": "Suport del cercle",
      "description": "Seguiu 5 canals."
    },
    "ach_follow_12": {
      "title": "Mecenes de creadors",
      "description": "Seguiu 12 canals."
    },
    "ach_share_1": {
      "title": "Bengala de senyal",
      "description": "Compartiu 1 vídeo."
    },
    "ach_share_10": {
      "title": "Emissor d'ones",
      "description": "Compartiu 10 vídeos."
    },
    "ach_contrib_1": {
      "title": "Aliat de veu i vers",
      "description": "Aconseguiu que s'aprovi 1 subtitular o doblatge de la comunitat."
    },
    "ach_contrib_5": {
      "title": "Gremi mestre de localització",
      "description": "Aconseguiu que s'aprovin 5 subtítols o doblatges de la comunitat."
    },
    "ach_up_1": {
      "title": "Primera estrena",
      "description": "Pengen 1 vídeo a l'Estudi."
    },
    "ach_up_5": {
      "title": "Director emergent",
      "description": "Pengen 5 vídeos."
    },
    "ach_up_15": {
      "title": "Llegenda de l'estudi",
      "description": "Pengen 15 vídeos."
    },
    "ach_like_5": {
      "title": "Espurna d'aplaudiments",
      "description": "Rebeu 5 m'agrada als vostres vídeos."
    },
    "ach_like_25": {
      "title": "Favorit del públic",
      "description": "Rebeu 25 m'agrada als vostres vídeos."
    },
    "ach_like_100": {
      "title": "Autor aclamat",
      "description": "Rebeu 100 m'agrada als vostres vídeos."
    },
    "ach_str_3": {
      "title": "Marea constant",
      "description": "Aconseguiu una ratxa de registre de 3 dies."
    },
    "ach_str_7": {
      "title": "Àncora setmanal",
      "description": "Aconseguiu una ratxa de registre de 7 dies."
    },
    "ach_str_14": {
      "title": "Corrent ininterromput",
      "description": "Aconseguiu una ratxa de registre de 14 dies."
    },
    "ach_str_30": {
      "title": "Viatger etern",
      "description": "Aconseguiu una ratxa de registre de 30 dies."
    },
    "ach_lvl_2": {
      "title": "Ascens a l'escull",
      "description": "Arribeu al nivell 2 (erudit de l'escull)."
    },
    "ach_lvl_4": {
      "title": "Ascens abissal",
      "description": "Arribeu al nivell 4 (artesà abissal)."
    },
    "ach_lvl_6": {
      "title": "Sobirà de l'oceà",
      "description": "Arribeu al nivell màxim 6."
    },
    "ach_mis_1": {
      "title": "Principiant de recompenses",
      "description": "Reclameu 1 recompensa de missió."
    },
    "ach_mis_10": {
      "title": "Cap de tasques",
      "description": "Reclameu 10 recompenses de missió."
    },
    "ach_coins_200": {
      "title": "Recol·lector de perles",
      "description": "Guanyeu 200 monedes virtuals de per vida."
    },
    "ach_coins_1000": {
      "title": "Cambra enfonsada",
      "description": "Guanyeu 1.000 monedes virtuals de per vida."
    },
    "ach_cos_1": {
      "title": "Primer cosmètic",
      "description": "Own 1 cosmetic item de Botiga Kuro."
    },
    "ach_cos_5": {
      "title": "Fashionista Kuro",
      "description": "Teniu 5 articles cosmètics."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Herald de l'onada de sakura",
      "description": "Limited insígnia guanyat durant Kuro Matsuri: Onada de sakura."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Marc de cian de marea",
      "description": "Vora cian de mar profunda lluminosa per al vostre avatar."
    },
    "frame_sakura": {
      "name": "Marc de flor de sakura",
      "description": "Anell d'avatar amb degradat suau rosa sakura i anyil."
    },
    "frame_cyber_gold": {
      "name": "Marc sobirà solar",
      "description": "Marc d'halo cibernètic daurat de prestigi."
    },
    "frame_aurora": {
      "name": "Marc de matriu d'aurora",
      "description": "Resplendor d'aurora maragda i cian elèctric."
    },
    "theme_obsidian": {
      "name": "Tema d'onada d'obsidiana",
      "description": "Fons nítid amb accent blau profund al vostre perfil."
    },
    "theme_sakura_night": {
      "name": "Tema de capvespre de sakura",
      "description": "Accent de targeta de crepuscle de flor de cirerer."
    },
    "theme_abyss_neon": {
      "name": "Reixa de neó abissal",
      "description": "Resplendor d'horitzó elèctric aigua-violeta."
    },
    "danmu_neon_glow": {
      "name": "Danmaku de resplendor de neó",
      "description": "Afegeix una resplendor cibernètica nítida al voltant del vostre danmaku volador."
    },
    "danmu_pixel_retro": {
      "name": "Danmaku d'arcade de píxels",
      "description": "Estil de danmaku retro d'arcade amb vora nítida."
    },
    "danmu_sakura_gradient": {
      "name": "Danmaku de degradat de sakura",
      "description": "Cal·ligrafia de danmaku de dos tons rosa-cel."
    },
    "danmu_gold_aurora": {
      "name": "Danmaku d'aurora daurada",
      "description": "Estil de danmaku daurat radiant de prestigi."
    },
    "pack_kuro_party": {
      "name": "Paquet d'adhesius de festa Kuro",
      "description": "Desbloqueja adhesius de comentaris de festa i llum d'estels."
    },
    "pack_sakura_chibi": {
      "name": "Adhesius chibi de sakura",
      "description": "Desbloqueja adhesius de comentaris de floració i bis."
    },
    "item_streak_freeze": {
      "name": "Cristall de congelació de ratxa",
      "description": "Protegeix la vostra ratxa d'entrada diària si us perdeu 1 dia."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Mascotes personalitzades",
      "subtitle": "Vestiu Tako amb 115 vestits temàtics i expressions únics.",
      "badge": "MASCOTA"
    },
    "sticker_pack": {
      "title": "Paquets d'adhesius",
      "subtitle": "110 paquets d'adhesius expressius per a fils de comentaris de vídeo.",
      "badge": "ADHESIUS"
    },
    "consumable": {
      "title": "Articles d'utilitat",
      "subtitle": "125 escuts de ratxa, elixirs d'EXP i articles d'utilitat diaris.",
      "badge": "ARTICLES"
    },
    "danmaku_style": {
      "title": "Estils de danmaku",
      "subtitle": "105 estils de danmaku flotants de neó, retro i aurora.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Temes de perfil",
      "subtitle": "120 fons de targeta de perfil atmosfèrics i paletes de resplendor.",
      "badge": "TEMES"
    },
    "avatar_frame": {
      "title": "Marcs d'avatar",
      "subtitle": "105 vores d'anell radiants per al vostre perfil i classificació.",
      "badge": "MARCS"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "Elixir d'EXP",
      "effect": "Accelera l'obtenció d'EXP de visualització i missions"
    },
    "coin_magnet": {
      "name": "Imant de monedes",
      "effect": "Atreu monedes virtuals addicionals de les activitats diàries"
    },
    "streak_charm": {
      "name": "Encant de ratxa",
      "effect": "Reforça l'impuls d'entrada amb calor de brasa"
    },
    "danmu_boost": {
      "name": "Impulsor de danmaku",
      "effect": "Energitza la visibilitat dels comentaris en directe al llarg de les emissions de vídeo"
    },
    "upload_turbo": {
      "name": "Turbo de creador",
      "effect": "Potencia les recompenses d'estrena de l'Estudi a les estrenes"
    },
    "premiere_pass": {
      "name": "Entrada d'estrena",
      "effect": "Us dona emoció de primera fila a les sales en directe"
    },
    "live_beacon": {
      "name": "Far d'escenari",
      "effect": "Emet ones energètiques de suport en directe als amfitrions"
    },
    "quest_scroll": {
      "name": "Rotlle de missió",
      "effect": "Desbloqueja notes d'orientació nítides per a les tasques diàries"
    },
    "badge_polish": {
      "name": "Brillantor d'escut",
      "effect": "Afegeix lluentor cerimonial a les insígnies de perfil destacades"
    },
    "aegis_core": {
      "name": "Nucli d'ègida",
      "effect": "Protegeix les entrades consecutives al port contra retards"
    },
    "echo_amp": {
      "name": "Amplificador acústic",
      "effect": "Ajusta les vibracions de claredat de la banda sonora dins les sales d'escolta"
    },
    "archive_key": {
      "name": "Clau de volta",
      "effect": "Obre voltes de col·leccionista seleccionades per a records de temporada"
    },
    "lucky_pearl": {
      "name": "Perla del port",
      "effect": "Irradia fortuna oceànica rara a través dels cofres de recompenses"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Rosada",
      "duration": "Esprint de 30 min"
    },
    "ripple": {
      "name": "Ondulació",
      "duration": "Sessió d'1 h"
    },
    "tide": {
      "name": "Marea",
      "duration": "Recorregut de 2 h"
    },
    "pulse": {
      "name": "Pols",
      "duration": "Bloc de 4 h"
    },
    "crest": {
      "name": "Cresta",
      "duration": "Torn de 6 h"
    },
    "surge": {
      "name": "Onada",
      "duration": "Tram de 12 h"
    },
    "prism": {
      "name": "Prisma",
      "duration": "1 dia sencer"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 dies"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 dies"
    },
    "sovereign": {
      "name": "Sobirà",
      "duration": "7 dies"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} en un +{powerPct}% durant {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Làser cian",
      "phrase": "SINCRONIA HIPER"
    },
    "hologram": {
      "name": "Violeta hologràfic",
      "phrase": "ESCENARI HOLO"
    },
    "koi": {
      "name": "Carpa carmesina",
      "phrase": "ÈXIT DE FESTIVAL"
    },
    "starburst": {
      "name": "Daurat d'esclat d'estel",
      "phrase": "BIS MÀXIM"
    },
    "mech": {
      "name": "HUD mecànic",
      "phrase": "UNITAT-01 A PUNT"
    },
    "frost": {
      "name": "Menta glacial",
      "phrase": "CRISTAL·LÍ"
    },
    "tempest": {
      "name": "Anyil de tempesta",
      "phrase": "ONADA DE TEMPESTA"
    },
    "ember": {
      "name": "Brasa de capvespre",
      "phrase": "ESCENA ARDENT"
    },
    "lofi": {
      "name": "Casset de lo-fi",
      "phrase": "CALMA A 60 FPS"
    },
    "prism": {
      "name": "Llima de prisma",
      "phrase": "BUCLE PERFECTE"
    },
    "celestial": {
      "name": "Rosa celestial",
      "phrase": "XAT DE LLUM D'ESTELS"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Corrent",
      "desc": "Lliscament net de pastilla d'alt contrast per a"
    },
    "surge": {
      "name": "Onada",
      "desc": "Ratlla de vora nítida i energitzada ajustada per a"
    },
    "wave": {
      "name": "Onada suau",
      "desc": "Escombrada oceànica sedosa de dos tons que porta"
    },
    "dash": {
      "name": "Cursa",
      "desc": "Rastre de línies de velocitat aerodinàmiques que destaca"
    },
    "burst": {
      "name": "Esclat",
      "desc": "Insígnia radiant de floració central que amplifica"
    },
    "spark": {
      "name": "Espurna",
      "desc": "Pancarta de comentaris en directe amb vora d'espurnes en"
    },
    "ribbon": {
      "name": "Cinta",
      "desc": "Cal·ligrafia de cinta de festival lluminosa en"
    },
    "flash": {
      "name": "Fulgor",
      "desc": "Càpsula destacada d'estrena nítida com un flaix en"
    },
    "drift": {
      "name": "Deriva",
      "desc": "Marc de marquesina de cinema atmosfèrica elaborada en"
    },
    "echo": {
      "name": "Eco sobirà",
      "desc": "Placa de nom d'emissió d'aura doble de prestigi en"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc} tipografia d'aura {famNameLower}.",
  "stickerUniverses": {
    "harbor": {
      "name": "Tripulació del port",
      "chips": [
        "Ahoy!",
        "Navegueu!",
        "Sí!"
      ]
    },
    "boba": {
      "name": "Boba de matxa",
      "chips": [
        "Glop!",
        "Matxa!",
        "Mmm!"
      ]
    },
    "console": {
      "name": "Arcade retro",
      "chips": [
        "1UP!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Escenari de bis",
      "chips": [
        "Bis!",
        "Punt!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Ciber Vektor",
      "chips": [
        "Sincronia!",
        "Ping!",
        "Impuls!"
      ]
    },
    "kotatsu": {
      "name": "Kotatsu d'hivern",
      "chips": [
        "Acollidor!",
        "Arraulit!",
        "Càlid!"
      ]
    },
    "taiko": {
      "name": "Taiko de matsuri",
      "chips": [
        "Don!",
        "Matsuri!",
        "Ànims!"
      ]
    },
    "cosmos": {
      "name": "Tako astral",
      "chips": [
        "Òrbita!",
        "Nova!",
        "Deformació!"
      ]
    },
    "atelier": {
      "name": "Atelier de píxels",
      "chips": [
        "Esbós!",
        "Musa!",
        "Dibuixeu!"
      ]
    },
    "dojo": {
      "name": "Dojo shinobi",
      "chips": [
        "Ràpid!",
        "Cursa!",
        "Concentració!"
      ]
    },
    "lofi": {
      "name": "Lo-fi de pluja",
      "chips": [
        "Calma!",
        "Ambient!",
        "Ritme!"
      ]
    },
    "reef": {
      "name": "Escull abissal",
      "chips": [
        "Esquitx!",
        "Capbussada!",
        "Perla!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Conjunt expressiu",
      "editionWords": [
        "Alegria",
        "Ullada",
        "Hola!"
      ],
      "desc": "Desbloqueja xips de comentaris animats per a"
    },
    "moods": {
      "name": "Estats d'ànim diaris",
      "editionWords": [
        "Glop",
        "Relaxeu-vos",
        "Nota"
      ],
      "desc": "Reaccions quotidianes dels espectadors inspirades en"
    },
    "trio": {
      "name": "Trio chibi",
      "editionWords": [
        "Trio",
        "Onada",
        "Encantador"
      ],
      "desc": "Fulla d'adhesius de col·leccionista de tres insígnies bonics en"
    },
    "party": {
      "name": "Festa de visualització",
      "editionWords": [
        "Crispetes",
        "Mireu",
        "Uniu-vos-hi!"
      ],
      "desc": "Celebracions d'estrena i de visualització conjunta amb"
    },
    "emotes": {
      "name": "Emotes en directe",
      "editionWords": [
        "En directe!",
        "Xat",
        "Eco"
      ],
      "desc": "Segells de reacció d'estil de xat en directe nítids per a"
    },
    "stamps": {
      "name": "Segells d'artesà",
      "editionWords": [
        "Segell",
        "Lacre",
        "Tinta"
      ],
      "desc": "Insígnies d'aprovació de creador estilitzades elaborades per a"
    },
    "cheers": {
      "name": "Equip d'ànims",
      "editionWords": [
        "Ànims!",
        "Onada",
        "Aixequeu"
      ],
      "desc": "Adhesius de suport de fandom d'alta energia de"
    },
    "drops": {
      "name": "Llançaments de bis",
      "editionWords": [
        "Llançament!",
        "Fulgor",
        "Bis"
      ],
      "desc": "Adhesius de comentaris d'edició de bis de col·leccionista per a"
    },
    "deluxe": {
      "name": "Caixa de luxe",
      "editionWords": [
        "Corona",
        "Lluent",
        "VIP"
      ],
      "desc": "Kit d'adhesius de luxe amb vora lluent de signatura de"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} col·lecció {univName}.",
  "frameSeries": {
    "arcane": {
      "name": "Iris arcà",
      "hue": "resplendor violeta-cian"
    },
    "solaris": {
      "name": "Flamarada Solaris",
      "hue": "flamarada ambre-escarlata"
    },
    "glacier": {
      "name": "Gebre glacial",
      "hue": "blau gel cristal·lí"
    },
    "blossom": {
      "name": "Flor de préssec",
      "hue": "boira rosa de pètals"
    },
    "jade": {
      "name": "Llanterna de jade",
      "hue": "jade maragda lluminós"
    },
    "nebula": {
      "name": "Deriva de nebulosa",
      "hue": "magenta còsmic anyil"
    },
    "voltage": {
      "name": "Llima de voltatge",
      "hue": "llima-teal elèctric"
    },
    "crimson": {
      "name": "Oni carmesí",
      "hue": "robí i daurat lacat"
    },
    "coral": {
      "name": "Llaca de corall",
      "hue": "préssec-escull teal"
    },
    "prism": {
      "name": "Espectre de prisma",
      "hue": "arc de Sant Martí òptic de tres bandes"
    },
    "midnight": {
      "name": "Anyil de llum de lluna",
      "hue": "marea de safir de mitjanit"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Cresta",
      "desc": "Anell d'emblema esculpit elaborat amb"
    },
    "orbit": {
      "name": "Òrbita",
      "desc": "Bisell orbital de doble pista disposat en"
    },
    "prism": {
      "name": "Prisma",
      "desc": "Vora de tall de cristall refractant que irradia"
    },
    "halo": {
      "name": "Halo",
      "desc": "Halo lluminós difús i suau vidrat en"
    },
    "vortex": {
      "name": "Vòrtex",
      "desc": "Vora de corrent profund arremolinada que gira amb"
    },
    "filigree": {
      "name": "Filigrana",
      "desc": "Vora fina de filigrana d'artesà incrustada amb"
    },
    "beacon": {
      "name": "Far",
      "desc": "Anell de far de port que polsa amb"
    },
    "lattice": {
      "name": "Gelosi",
      "desc": "Banda de gelosia geomètrica de precisió teixida amb"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Anell de sigil arcà d'arxiver segellat en"
    },
    "crown": {
      "name": "Diadema",
      "desc": "Marc de diadema sobirà esglaonat forjat amb"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} Frame",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Port de llum de lluna",
      "region": "molls de llanterna costaners"
    },
    "kagero": {
      "name": "Escenari Kagero",
      "region": "focusos de sintetitzador d'estudi"
    },
    "polar": {
      "name": "Agulla polar",
      "region": "agulles de cristall àrtiques"
    },
    "courtyard": {
      "name": "Pati de floració",
      "region": "pètals de sakura a la deriva"
    },
    "arcade": {
      "name": "Arcade de vellut",
      "region": "línies d'exploració de cabina retro"
    },
    "trench": {
      "name": "Fossa de corall",
      "region": "corrents d'escull bioluminescents"
    },
    "loft": {
      "name": "Àtic de llum d'estels",
      "region": "constel·lacions de terrat de mitjanit"
    },
    "bamboo": {
      "name": "Boira de bambú",
      "region": "boira tranquil·la de bosc de jade"
    },
    "shibuya": {
      "name": "Encreuament de neó",
      "region": "encreuaments cibernètics relliscosos de pluja"
    },
    "observatory": {
      "name": "Cúpula de cometa",
      "region": "horitzó astronòmic de vidre"
    },
    "shrine": {
      "name": "Torii carmesí",
      "region": "esglaons de santuari de festival ambre"
    },
    "vault": {
      "name": "Volta d'obsidiana",
      "region": "cambres de basalt fosc facetades"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Capvespre",
      "mood": "resplendor ambre càlid de posta de sol"
    },
    "midnight": {
      "name": "Mitjanit",
      "mood": "lluïssor atzur tranquil·la de mitjanit"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "cintes de cel maragda canviants"
    },
    "horizon": {
      "name": "Horitzó",
      "mood": "degradat nítid d'alba de pantalla ampla"
    },
    "mirage": {
      "name": "Mirallatge",
      "mood": "boira iridescent de vaporwave"
    },
    "glow": {
      "name": "Pols",
      "mood": "aura rítmica de contorn de neó"
    },
    "frost": {
      "name": "Gebre",
      "mood": "lluïssor de gel de safir gebrat"
    },
    "prism": {
      "name": "Prisma",
      "mood": "refracció de llum dividida en espectre"
    },
    "eclipse": {
      "name": "Eclipsi",
      "mood": "vora dramàtica de corona solar"
    },
    "sovereign": {
      "name": "Celestial",
      "mood": "ambient de llum d'estels daurats regis"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName} Theme",
  "themeItemDescTemplate": "Fons de perfil que combina {region} amb {mood}.",
  "checkinDayVisuals": {
    "1": "Alba del port • Primer pas de la vostra ratxa setmanal",
    "2": "Prat de cel obert • Impuls diari de monedes i EXP",
    "3": "Glacera àrtica • Recompensa de monedes i EXP del dia 3",
    "4": "Laboratori de lents de prisma • Recompensa creixent de monedes virtuals",
    "5": "Escenari de simfonia hologràfica • Impuls d'EXP de creador i espectador",
    "6": "Horitzó nocturn d'aurora • A un pas del gran dia",
    "7": "Aurora oceànica • Gran recompensa +90 monedes i +100 EXP"
  },
  "levelTierVisuals": {
    "0": "Aigües obertes de surf de l'horitzó inicial",
    "1": "Explorant cels brillants amb la vostra tripulació",
    "2": "Arquitectura d'escull geomètrica lluminosa",
    "3": "Capbussant-vos en fosses polars cristal·lines",
    "4": "Cambra de simfonia d'holograma abissal",
    "5": "Cambra d'estels òptica de precisió de conservador",
    "6": "Sobirà oceànic sota l'aurora boreal"
  },
  "shopVisualMap": {
    "frame_ocean": "Resplendor de cresta cian de mar profunda nítida",
    "frame_sakura": "Anell de floració de crepuscle suau",
    "frame_cyber_gold": "Halo òptic daurat de precisió",
    "frame_aurora": "Resplendor d'aurora polar maragda",
    "theme_obsidian": "Targeta blava glacial d'obsidiana profunda",
    "theme_sakura_night": "Tema d'horitzó de nit violeta",
    "theme_abyss_neon": "Matriu geomètrica abissal lluminosa",
    "danmu_neon_glow": "Resplendor de danmaku de neó hologràfic",
    "danmu_pixel_retro": "Estil de danmaku amb vora d'arcade clàssic",
    "danmu_sakura_gradient": "Cal·ligrafia de danmaku suau de floració a cel",
    "danmu_gold_aurora": "Aura daurada radiant sobre cels polars",
    "pack_kuro_party": "Adhesius de festa alegres per a comentaris",
    "pack_sakura_chibi": "Adhesius chibi de festival per a comentaris",
    "outfit_sailor_cap": "A punt per navegar per aigües obertes",
    "outfit_sakura_bow": "Estil de cinta de floració de tardor",
    "outfit_cyber_visor": "Òptica AR futurista del Laboratori Vektor",
    "outfit_oni_mask": "Màscara d'escenari limitada de Kuro Matsuri",
    "outfit_crown_aurora": "Corona sobirana de cristall d'aurora reial",
    "item_streak_freeze": "Escut glacial que protegeix la vostra ratxa diària"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Vora d'avatar lluminosa",
    "profile_theme": "Tema d'escena de targeta de perfil",
    "danmaku_style": "Efecte de text de danmaku en directe",
    "sticker_pack": "Paquet d'adhesius de comentaris de comunitat",
    "mascot_outfit": "Accessoris exclusius de mascota Kuro",
    "default": "Article d'utilitat de progressió diària"
  }
};

export const caServices = {
  "moods": {
    "chill": {
      "label": "Calma",
      "tagline": "Ritme tranquil per relaxar-vos"
    },
    "hype": {
      "label": "Ànims",
      "tagline": "Acció d'alta energia i impuls"
    },
    "focus": {
      "label": "Concentració",
      "tagline": "Treball profund i concentració constant"
    },
    "cozy": {
      "label": "Acollidor",
      "tagline": "Ambient càlid i reconfortant"
    },
    "emotional": {
      "label": "Emotiu",
      "tagline": "Històries sentides i arcs commovedors"
    },
    "funny": {
      "label": "Divertit",
      "tagline": "Comèdia lleugera i rialles"
    },
    "dark": {
      "label": "Fosc",
      "tagline": "Misteri, thriller i intriga nocturna"
    },
    "educational": {
      "label": "Educatiu",
      "tagline": "Idees, ciència i anàlisis a fons"
    }
  },
  "moodPeriods": {
    "morning": "Matí de concentració",
    "midday": "Descoberta de migdia",
    "evening": "Vespre de relax",
    "night": "Nit tardana"
  },
  "xrayCategories": {
    "character": "Personatge",
    "voice_actor": "Actor de doblatge",
    "music_track": "Pista musical",
    "location": "Ubicació",
    "trivia": "Curiositats"
  },
  "contrastPresets": {
    "high_contrast_dark": "Alt contrast fosc",
    "high_contrast_yellow": "Alt contrast groc",
    "light_box": "Caixa clara",
    "default": "Per defecte"
  },
  "duetSupport": {
    "noMediaDevices": "Aquest navegador no exposa la captura de càmera/micròfon (getUserMedia).",
    "noMediaRecorder": "Aquest navegador no admet MediaRecorder per a l'enregistrament de duets.",
    "noCaptureStream": "Aquest navegador no admet canvas.captureStream per a la composició de duets."
  },
  "policyAntiHarassment": {
    "blocked": "No podeu interactuar amb aquest creador perquè el vostre compte és a la seva llista de bloqueig.",
    "mentionDisabled": "Aquest usuari ha activat l'antiassetjament d'un clic i no rep mencions @.",
    "oneClickFollowedOnly": "Protegit per l'antiassetjament d'un clic (només comptes seguits).",
    "disabledAll": "Aquest usuari ha desactivat aquesta interacció a la configuració de missatges.",
    "followedOnly": "Restringit als comptes seguits per aquest usuari (configuració antiassetjament)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "Les claus d'accés WebAuthn requereixen un origen segur HTTPS o localhost.",
      "unsupported": "WebAuthn no està disponible en aquest WebView o navegador.",
      "supported": "Les claus d'accés WebAuthn són compatibles amb aquest dispositiu."
    },
    "appCheck": {
      "configuredLabel": "Clau reCAPTCHA present (execució local de client)",
      "localLabel": "Mode només local IndexedDB; sense aplicació d'App Check de servidor",
      "configuredDetail": "VITE_RECAPTCHA_SITE_KEY està configurada, mentre la persistència activa s'executa en IndexedDB local sense un punt d'aplicació remot de servidor Firebase.",
      "localDetail": "KuroTube s'executa en mode local IndexedDB / WebView; els testimonis d'App Check de Firebase no s'apliquen des del servidor aquí."
    },
    "checkup": {
      "passwordTitle": "Credencial de contrasenya",
      "passwordDescHasPwd": "La contrasenya del compte està protegida amb PBKDF2 SHA-256.",
      "passwordDescGoogle": "El compte inicia sessió mitjançant Google sense contrasenya local.",
      "passwordVerified": "Verificat",
      "passwordReview": "Reviseu",
      "mfaTitle": "Verificació en dos passos (TOTP / clau d'accés)",
      "mfaDesc": "Protegeix l'inici de sessió i les accions sensibles amb codis de 6 dígits o una clau d'accés de dispositiu.",
      "statusEnabled": "Activat",
      "statusDisabled": "Desactivat",
      "recoveryTitle": "Codis de recuperació de seguretat",
      "recoveryDesc": "Conserveu codis de seguretat d'un sol ús per si perdeu l'autenticador.",
      "recoveryRemaining": "{count} restants",
      "sessionsTitle": "Higiene de sessions actives",
      "sessionsDesc": "Revoqueu dispositius obsolets o desconeguts no utilitzats en més de 30 dies.",
      "sessionsClean": "Net",
      "sessionsStale": "{count} obsolets",
      "appLockTitle": "Bloqueig local d'aplicació (PIN)",
      "appLockDesc": "Bloqueja la pantalla de l'aplicació quan passa a segon pla o després d'inactivitat."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Cinema 3D obert, cel-shading i rigging",
    "demo_ch_2": "Sessions de sintetitzador, BSO i actuacions acústiques",
    "demo_ch_3": "Fauna 4K, aurores boreals i documentals espacials",
    "demo_ch_4": "4K UHD, càmera lenta a 240 FPS i laboratori de moviment de precisió",
    "demo_ch_5": "Ciència-ficció 4K, viatges panoràmics i documentals del món"
  }
};

export const caAnalytics = {
  "cards": {
    "geography": {
      "title": "Geografia",
      "subtitle": "Percentatge d'espectadors per regió",
      "expandLabel": "Vegeu tots els països",
      "collapseLabel": "Mostra menys països",
      "rows": {
        "af": {
      "label": "Afganistan"
   },
   "al": {
      "label": "Albània"
   },
   "dz": {
      "label": "Algèria"
   },
   "ad": {
      "label": "Andorra"
   },
   "ao": {
      "label": "Angola"
   },
   "ag": {
      "label": "Antigua i Barbuda"
   },
   "ar": {
      "label": "Argentina"
   },
   "am": {
      "label": "Armènia"
   },
   "au": {
      "label": "Austràlia"
   },
   "at": {
      "label": "Àustria"
   },
   "az": {
      "label": "Azerbaidjan"
   },
   "bs": {
      "label": "Bahames"
   },
   "bh": {
      "label": "Bahrain"
   },
   "bd": {
      "label": "Bangla Desh"
   },
   "bb": {
      "label": "Barbados"
   },
   "by": {
      "label": "Bielorússia"
   },
   "be": {
      "label": "Bèlgica"
   },
   "bz": {
      "label": "Belize"
   },
   "bj": {
      "label": "Benín"
   },
   "bt": {
      "label": "Bhutan"
   },
   "bo": {
      "label": "Bolívia"
   },
   "ba": {
      "label": "Bòsnia i Hercegovina"
   },
   "bw": {
      "label": "Botswana"
   },
   "br": {
      "label": "Brasil"
   },
   "bn": {
      "label": "Brunei"
   },
   "bg": {
      "label": "Bulgària"
   },
   "bf": {
      "label": "Burkina Faso"
   },
   "bi": {
      "label": "Burundi"
   },
   "kh": {
      "label": "Cambodja"
   },
   "cm": {
      "label": "Camerun"
   },
   "ca": {
      "label": "Canadà"
   },
   "cv": {
      "label": "Cap Verd"
   },
   "cf": {
      "label": "República Centreafricana"
   },
   "td": {
      "label": "Txad"
   },
   "cl": {
      "label": "Xile"
   },
   "cn": {
      "label": "Xina"
   },
   "co": {
      "label": "Colòmbia"
   },
   "km": {
      "label": "Comores"
   },
   "cr": {
      "label": "Costa Rica"
   },
   "hr": {
      "label": "Croàcia"
   },
   "cu": {
      "label": "Cuba"
   },
   "cy": {
      "label": "Xipre"
   },
   "cz": {
      "label": "República Txeca"
   },
   "cd": {
      "label": "República Democràtica del Congo"
   },
   "dk": {
      "label": "Dinamarca"
   },
   "dj": {
      "label": "Djibouti"
   },
   "dm": {
      "label": "Dominica"
   },
   "do": {
      "label": "República Dominicana"
   },
   "ec": {
      "label": "Equador"
   },
   "eg": {
      "label": "Egipte"
   },
   "sv": {
      "label": "El Salvador"
   },
   "gq": {
      "label": "Guinea Equatorial"
   },
   "er": {
      "label": "Eritrea"
   },
   "ee": {
      "label": "Estònia"
   },
   "sz": {
      "label": "Eswatini"
   },
   "et": {
      "label": "Etiòpia"
   },
   "fm": {
      "label": "Estats Federats de Micronèsia"
   },
   "fj": {
      "label": "Fiji"
   },
   "fi": {
      "label": "Finlàndia"
   },
   "fr": {
      "label": "França"
   },
   "ga": {
      "label": "Gabon"
   },
   "gm": {
      "label": "Gàmbia"
   },
   "ge": {
      "label": "Geòrgia"
   },
   "de": {
      "label": "Alemanya"
   },
   "gh": {
      "label": "Ghana"
   },
   "gr": {
      "label": "Grècia"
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
      "label": "Haití"
   },
   "va": {
      "label": "Santa Seu"
   },
   "hn": {
      "label": "Hondures"
   },
   "hu": {
      "label": "Hongria"
   },
   "is": {
      "label": "Islàndia"
   },
   "in": {
      "label": "Índia"
   },
   "id": {
      "label": "Indonèsia"
   },
   "ir": {
      "label": "Iran"
   },
   "iq": {
      "label": "Iraq"
   },
   "ie": {
      "label": "Irlanda"
   },
   "il": {
      "label": "Israel"
   },
   "it": {
      "label": "Itàlia"
   },
   "ci": {
      "label": "Costa d'Ivori"
   },
   "jm": {
      "label": "Jamaica"
   },
   "jp": {
      "label": "Japó"
   },
   "jo": {
      "label": "Jordània"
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
      "label": "Kirguizistan"
   },
   "la": {
      "label": "Laos"
   },
   "lv": {
      "label": "Letònia"
   },
   "lb": {
      "label": "Líban"
   },
   "ls": {
      "label": "Lesotho"
   },
   "lr": {
      "label": "Libèria"
   },
   "ly": {
      "label": "Líbia"
   },
   "li": {
      "label": "Liechtenstein"
   },
   "lt": {
      "label": "Lituània"
   },
   "lu": {
      "label": "Luxemburg"
   },
   "mg": {
      "label": "Madagascar"
   },
   "mw": {
      "label": "Malawi"
   },
   "my": {
      "label": "Malàisia"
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
      "label": "Illes Marshall"
   },
   "mr": {
      "label": "Mauritània"
   },
   "mu": {
      "label": "Maurici"
   },
   "mx": {
      "label": "Mèxic"
   },
   "md": {
      "label": "Moldàvia"
   },
   "mc": {
      "label": "Mònaco"
   },
   "mn": {
      "label": "Mongòlia"
   },
   "me": {
      "label": "Montenegro"
   },
   "ma": {
      "label": "Marroc"
   },
   "mz": {
      "label": "Moçambic"
   },
   "mm": {
      "label": "Myanmar"
   },
   "na": {
      "label": "Namíbia"
   },
   "nr": {
      "label": "Nauru"
   },
   "np": {
      "label": "Nepal"
   },
   "nl": {
      "label": "Països Baixos"
   },
   "nz": {
      "label": "Nova Zelanda"
   },
   "ni": {
      "label": "Nicaragua"
   },
   "ne": {
      "label": "Níger"
   },
   "ng": {
      "label": "Nigèria"
   },
   "kp": {
      "label": "Corea del Nord"
   },
   "mk": {
      "label": "Macedònia del Nord"
   },
   "no": {
      "label": "Noruega"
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
      "label": "Palestina"
   },
   "pa": {
      "label": "Panamà"
   },
   "pg": {
      "label": "Papua Nova Guinea"
   },
   "py": {
      "label": "Paraguai"
   },
   "pe": {
      "label": "Perú"
   },
   "ph": {
      "label": "Filipines"
   },
   "pl": {
      "label": "Polònia"
   },
   "pt": {
      "label": "Portugal"
   },
   "qa": {
      "label": "Qatar"
   },
   "cg": {
      "label": "República del Congo"
   },
   "ro": {
      "label": "Romania"
   },
   "ru": {
      "label": "Rússia"
   },
   "rw": {
      "label": "Ruanda"
   },
   "kn": {
      "label": "Saint Kitts i Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent i les Grenadines"
   },
   "ws": {
      "label": "Samoa"
   },
   "sm": {
      "label": "San Marino"
   },
   "st": {
      "label": "São Tomé i Príncipe"
   },
   "sa": {
      "label": "Aràbia Saudita"
   },
   "sn": {
      "label": "Senegal"
   },
   "rs": {
      "label": "Sèrbia"
   },
   "sc": {
      "label": "Seychelles"
   },
   "sl": {
      "label": "Sierra Leone"
   },
   "sg": {
      "label": "Singapur"
   },
   "sk": {
      "label": "Eslovàquia"
   },
   "si": {
      "label": "Eslovènia"
   },
   "sb": {
      "label": "Illes Salomó"
   },
   "so": {
      "label": "Somàlia"
   },
   "za": {
      "label": "Sud-àfrica"
   },
   "kr": {
      "label": "Corea del Sud"
   },
   "ss": {
      "label": "Sudan del Sud"
   },
   "es": {
      "label": "Espanya"
   },
   "lk": {
      "label": "Sri Lanka"
   },
   "sd": {
      "label": "Sudan"
   },
   "sr": {
      "label": "Surinam"
   },
   "se": {
      "label": "Suècia"
   },
   "ch": {
      "label": "Suïssa"
   },
   "sy": {
      "label": "Síria"
   },
   "tj": {
      "label": "Tadjikistan"
   },
   "tz": {
      "label": "Tanzània"
   },
   "th": {
      "label": "Tailàndia"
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
      "label": "Trinitat i Tobago"
   },
   "tn": {
      "label": "Tunísia"
   },
   "tm": {
      "label": "Turkmenistan"
   },
   "tv": {
      "label": "Tuvalu"
   },
   "tr": {
      "label": "Turquia"
   },
   "ug": {
      "label": "Uganda"
   },
   "ua": {
      "label": "Ucraïna"
   },
   "ae": {
      "label": "Emirats Àrabs Units"
   },
   "gb": {
      "label": "Regne Unit"
   },
   "us": {
      "label": "Estats Units"
   },
   "uy": {
      "label": "Uruguai"
   },
   "uz": {
      "label": "Uzbekistan"
   },
   "vu": {
      "label": "Vanuatu"
   },
   "ve": {
      "label": "Veneçuela"
   },
   "vn": {
      "label": "Vietnam"
   },
   "ye": {
      "label": "Iemen"
   },
   "zm": {
      "label": "Zàmbia"
   },
   "zw": {
      "label": "Zimbabwe"
        },
        "other": {
          "label": "Altres països"
        }
      },
      "expandedRows": {
        "my": "Malàisia",
        "ph": "Filipines",
        "gb": "Regne Unit",
        "kr": "Corea del Sud"
      }
    },
    "gender": {
      "title": "Gènere",
      "subtitle": "Distribució de gènere dels espectadors",
      "rows": {
        "male": {
          "label": "Masculí"
        },
        "female": {
          "label": "Femení"
        },
        "user_specified": {
          "label": "Especificat per l'usuari"
        }
      }
    },
    "traffic_sources": {
      "title": "Com els espectadors troben aquest canal",
      "subtitle": "Fonts principals d'adquisició de trànsit",
      "rows": {
        "yt_search": {
          "label": "Cerca de YouTube"
        },
        "suggested": {
          "label": "Vídeos suggerits"
        },
        "browse": {
          "label": "Funcions d'exploració"
        },
        "external": {
          "label": "Fonts externes"
        },
        "channel_pages": {
          "label": "Pàgines de canal"
        },
        "playlists": {
          "label": "Llistes de reproducció"
        },
        "notifications": {
          "label": "Notificacions"
        },
        "other_sources": {
          "label": "Altres fonts"
        }
      }
    },
    "device_type": {
      "title": "Tipus de dispositiu",
      "subtitle": "Dispositius utilitzats per veure el vostre canal",
      "rows": {
        "phone": {
          "label": "Telèfon"
        },
        "laptop": {
          "label": "Portàtil"
        },
        "desktop": {
          "label": "Escriptori"
        },
        "television": {
          "label": "Televisió"
        },
        "tablet": {
          "label": "Tauleta"
        }
      }
    },
    "age": {
      "title": "Edat",
      "subtitle": "Desglossament del públic per grup d'edat",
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
      "title": "Principals idiomes de subtítols/CC",
      "subtitle": "Pistes de subtítols activades amb més freqüència",
      "rows": {
            "cc_af": {
          "label": "Afrikaans"
     },
     "cc_sq": {
          "label": "Albanès"
     },
     "cc_am": {
          "label": "Amhàric"
     },
     "cc_ar": {
          "label": "Àrab"
     },
     "cc_arc": {
          "label": "Arameu"
     },
     "cc_hy": {
          "label": "Armeni"
     },
     "cc_ay": {
          "label": "Aimara"
     },
     "cc_az": {
          "label": "Azerbaidjanès"
     },
     "cc_be": {
          "label": "Bielorús"
     },
     "cc_bzj": {
          "label": "Crioll de Belize"
     },
     "cc_bn": {
          "label": "Bengalí"
     },
     "cc_ber": {
          "label": "Berber"
     },
     "cc_bi": {
          "label": "Bislama"
     },
     "cc_bs": {
          "label": "Bosnià"
     },
     "cc_bg": {
          "label": "Búlgar"
     },
     "cc_my": {
          "label": "Birmà"
     },
     "cc_ca": {
          "label": "Català"
     },
     "cc_ny": {
          "label": "Chewa"
     },
     "cc_chb": {
          "label": "Chibarwe"
     },
     "cc_zh-Hans": {
          "label": "Xinès (simplificat)"
     },
     "cc_zh-TW": {
          "label": "Xinès (Taiwan)"
     },
     "cc_zh-Hant": {
          "label": "Xinès (tradicional)"
     },
     "cc_zdj": {
          "label": "Comorià"
     },
     "cc_hr": {
          "label": "Croat"
     },
     "cc_cs": {
          "label": "Txec"
     },
     "cc_da": {
          "label": "Danès"
     },
     "cc_prs": {
          "label": "Dari"
     },
     "cc_nl": {
          "label": "Neerlandès"
     },
     "cc_dz": {
          "label": "Dzongkha"
     },
     "cc_en": {
          "label": "Anglès"
     },
     "cc_et": {
          "label": "Estonià"
     },
     "cc_hif": {
          "label": "Hindi de Fiji"
     },
     "cc_fj": {
          "label": "Fijià"
     },
     "cc_fil": {
          "label": "Filipí"
     },
     "cc_fi": {
          "label": "Finès"
     },
     "cc_fr": {
          "label": "Francès"
     },
     "cc_ka": {
          "label": "Georgià"
     },
     "cc_de": {
          "label": "Alemany"
     },
     "cc_gil": {
          "label": "Gilbertès"
     },
     "cc_el": {
          "label": "Grec"
     },
     "cc_gn": {
          "label": "Guaraní"
     },
     "cc_ht": {
          "label": "Crioll haitià"
     },
     "cc_he": {
          "label": "Hebreu"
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
          "label": "Hongarès"
     },
     "cc_is": {
          "label": "Islandès"
     },
     "cc_id": {
          "label": "Indonesi"
     },
     "cc_ga": {
          "label": "Irlandès"
     },
     "cc_it": {
          "label": "Italià"
     },
     "cc_jam": {
          "label": "Patois jamaicà"
     },
     "cc_ja": {
          "label": "Japonès"
     },
     "cc_jv": {
          "label": "Javanès"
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
          "label": "Coreà"
     },
     "cc_kwn": {
          "label": "Kwangali"
     },
     "cc_ky": {
          "label": "Kirguís"
     },
     "cc_lo": {
          "label": "Laosià"
     },
     "cc_la": {
          "label": "Llatí"
     },
     "cc_lv": {
          "label": "Letó"
     },
     "cc_ln": {
          "label": "Lingala"
     },
     "cc_lt": {
          "label": "Lituà"
     },
     "cc_loz": {
          "label": "Lozi"
     },
     "cc_lb": {
          "label": "Luxemburguès"
     },
     "cc_mk": {
          "label": "Macedoni"
     },
     "cc_mg": {
          "label": "Malgaix"
     },
     "cc_ms": {
          "label": "Malai"
     },
     "cc_dv": {
          "label": "Maldivià"
     },
     "cc_mt": {
          "label": "Maltès"
     },
     "cc_mh": {
          "label": "Marshallès"
     },
     "cc_mfe": {
          "label": "Crioll mauricià"
     },
     "cc_mn": {
          "label": "Mongol"
     },
     "cc_cnr": {
          "label": "Montenegrí"
     },
     "cc_mi": {
          "label": "Maori"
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
          "label": "Nepalès"
     },
     "cc_nzs": {
          "label": "Llengua de signes de Nova Zelanda"
     },
     "cc_nde": {
          "label": "Ndebele del nord"
     },
     "cc_nso": {
          "label": "Sotho del nord"
     },
     "cc_nb": {
          "label": "Noruec bokmål"
     },
     "cc_nn": {
          "label": "Noruec nynorsk"
     },
     "cc_pau": {
          "label": "Palauà"
     },
     "cc_ps": {
          "label": "Paixtu"
     },
     "cc_fa": {
          "label": "Persa (farsi)"
     },
     "cc_pl": {
          "label": "Polonès"
     },
     "cc_pt": {
          "label": "Portuguès"
     },
     "cc_qu": {
          "label": "Quítxua"
     },
     "cc_ro": {
          "label": "Romanès"
     },
     "cc_rm": {
          "label": "Romanx"
     },
     "cc_ru": {
          "label": "Rus"
     },
     "cc_smi": {
          "label": "Sami"
     },
     "cc_sm": {
          "label": "Samoà"
     },
     "cc_sg": {
          "label": "Sango"
     },
     "cc_sr": {
          "label": "Serbi"
     },
     "cc_crs": {
          "label": "Crioll de Seychelles"
     },
     "cc_sn": {
          "label": "Shona"
     },
     "cc_si": {
          "label": "Singalès"
     },
     "cc_sk": {
          "label": "Eslovac"
     },
     "cc_sl": {
          "label": "Eslovè"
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
          "label": "Ndebele del sud"
     },
     "cc_st": {
          "label": "Sotho del sud"
     },
     "cc_es": {
          "label": "Espanyol"
     },
     "cc_su": {
          "label": "Sundanès"
     },
     "cc_sw": {
          "label": "Suahili"
     },
     "cc_ss": {
          "label": "Swazi"
     },
     "cc_sv": {
          "label": "Suec"
     },
     "cc_tg": {
          "label": "Tadjik"
     },
     "cc_ta": {
          "label": "Tàmil"
     },
     "cc_tet": {
          "label": "Tetum"
     },
     "cc_th": {
          "label": "Tailandès"
     },
     "cc_ti": {
          "label": "Tigrinya"
     },
     "cc_tpi": {
          "label": "Tok pisin"
     },
     "cc_toi": {
          "label": "Tonga"
     },
     "cc_to": {
          "label": "Tongà"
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
          "label": "Turc"
     },
     "cc_tk": {
          "label": "Turkmen"
     },
     "cc_tvl": {
          "label": "Tuvaluà"
     },
     "cc_uk": {
          "label": "Ucraïnès"
     },
     "cc_pov": {
          "label": "Crioll de l'Alta Guinea"
     },
     "cc_ur": {
          "label": "Urdú"
     },
     "cc_uz": {
          "label": "Uzbek"
     },
     "cc_ve": {
          "label": "Venda"
     },
     "cc_vi": {
          "label": "Vietnamita"
     },
     "cc_xh": {
          "label": "Xhosa"
     },
     "cc_zsl": {
          "label": "Llengua de signes de Zimbabwe"
     },
     "cc_zu": {
          "label": "Zulú"
        },
        "cc_other": {
          "label": "Altres llengües"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Temps de visualització de seguidors",
      "subtitle": "Temps de visualització dividit per estat de seguiment",
      "rows": {
        "subscribed": {
          "label": "Seguint"
        },
        "not_subscribed": {
          "label": "No seguit"
        }
      }
    },
    "returning_vs_new": {
      "title": "Espectadors recurrents o nous",
      "subtitle": "Retenció de públic fidel o abast nou",
      "rows": {
        "returning": {
          "label": "Espectadors recurrents"
        },
        "new": {
          "label": "Espectadors nous"
        }
      }
    },
    "viewer_activity": {
      "title": "Activitat dels espectadors",
      "subtitle": "Índex d'activitat diària relativa (escala de 0 a 100)",
      "peakBadge": "Punt màxim: dissabte (96)",
      "rows": {
        "mon": {
          "label": "Dilluns",
          "shortLabel": "Dl"
        },
        "tue": {
          "label": "Dimarts",
          "shortLabel": "Dt"
        },
        "wed": {
          "label": "Dimecres",
          "shortLabel": "Dc"
        },
        "thu": {
          "label": "Dijous",
          "shortLabel": "Dj"
        },
        "fri": {
          "label": "Divendres",
          "shortLabel": "Dv"
        },
        "sat": {
          "label": "Dissabte",
          "shortLabel": "Ds"
        },
        "sun": {
          "label": "Diumenge",
          "shortLabel": "Dg"
        }
      }
    },
    "active_hours": {
      "title": "Hores de visualització més actives",
      "subtitle": "Índex de densitat de visualització relativa per bloc de 4 hores",
      "peakBadge": "Punt màxim: 20:00–24:00",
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
      "title": "Interessos dels espectadors",
      "subtitle": "Categories de contingut més populars entre els espectadors",
      "rows": {
        "gaming": {
          "label": "Jocs"
        },
        "technology": {
          "label": "Tecnologia"
        },
        "entertainment": {
          "label": "Entreteniment"
        },
        "animation": {
          "label": "Animació"
        },
        "music": {
          "label": "Música"
        },
        "education": {
          "label": "Educació"
        }
      }
    },
    "operating_systems": {
      "title": "Sistemes operatius",
      "subtitle": "Plataformes utilitzades a les sessions dels espectadors",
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
          "label": "Altres"
        }
      }
    },
    "average_duration": {
      "title": "Durada mitjana de visualització",
      "subtitle": "Distribució de la durada de les sessions del públic",
      "peakBadge": "Punt ideal: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Menys d'1 minut",
          "shortLabel": "<1 min"
        },
        "1_3": {
          "label": "1–3 minuts",
          "shortLabel": "1-3 min"
        },
        "3_5": {
          "label": "3–5 minuts",
          "shortLabel": "3-5 min"
        },
        "5_10": {
          "label": "5–10 minuts",
          "shortLabel": "5-10 min"
        },
        "10_20": {
          "label": "10–20 minuts",
          "shortLabel": "10-20 min"
        },
        "over_20": {
          "label": "Més de 20 minuts",
          "shortLabel": ">20 min"
        }
      }
    },
    "viewing_frequency": {
      "title": "Freqüència de visualització",
      "subtitle": "Amb quina freqüència tornen els espectadors a veure",
      "rows": {
        "daily": {
          "label": "Diàriament"
        },
        "several_week": {
          "label": "Diverses vegades a la setmana"
        },
        "weekly": {
          "label": "Setmanalment"
        },
        "several_month": {
          "label": "Diverses vegades al mes"
        },
        "rarely": {
          "label": "Rarament"
        }
      }
    },
    "content_discovery": {
      "title": "Descoberta de contingut",
      "subtitle": "Com els espectadors descobreixen vídeos individuals",
      "rows": {
        "search_results": {
          "label": "Resultats de cerca"
        },
        "recommendations": {
          "label": "Recomanacions"
        },
        "home_feed": {
          "label": "Inici"
        },
        "shared_links": {
          "label": "Enllaços compartits"
        },
        "disc_playlists": {
          "label": "Llistes de reproducció"
        },
        "channel_profile": {
          "label": "Perfil de canal"
        }
      }
    },
    "audience_engagement": {
      "title": "Implicació del públic",
      "subtitle": "Desglossament de les accions d'interacció dels espectadors",
      "rows": {
        "likes": {
          "label": "M'agrada"
        },
        "comments": {
          "label": "Comentaris"
        },
        "shares": {
          "label": "Comparticions"
        },
        "playlist_saves": {
          "label": "Desats a llistes de reproducció"
        },
        "other_interactions": {
          "label": "Altres interaccions"
        }
      }
    },
    "location_type": {
      "title": "Tipus d'ubicació dels espectadors",
      "subtitle": "Entorn geogràfic dels espectadors",
      "rows": {
        "urban": {
          "label": "Urbà"
        },
        "suburban": {
          "label": "Suburbà"
        },
        "rural": {
          "label": "Rural"
        }
      }
    },
    "audience_language": {
      "title": "Llengua del públic",
      "subtitle": "Llengua principal parlada/seleccionada (independent dels subtítols)",
      "rows": {
            "lang_af": {
          "label": "Afrikaans"
     },
     "lang_sq": {
          "label": "Albanès"
     },
     "lang_am": {
          "label": "Amhàric"
     },
     "lang_ar": {
          "label": "Àrab"
     },
     "lang_arc": {
          "label": "Arameu"
     },
     "lang_hy": {
          "label": "Armeni"
     },
     "lang_ay": {
          "label": "Aimara"
     },
     "lang_az": {
          "label": "Azerbaidjanès"
     },
     "lang_be": {
          "label": "Bielorús"
     },
     "lang_bzj": {
          "label": "Crioll de Belize"
     },
     "lang_bn": {
          "label": "Bengalí"
     },
     "lang_ber": {
          "label": "Berber"
     },
     "lang_bi": {
          "label": "Bislama"
     },
     "lang_bs": {
          "label": "Bosnià"
     },
     "lang_bg": {
          "label": "Búlgar"
     },
     "lang_my": {
          "label": "Birmà"
     },
     "lang_ca": {
          "label": "Català"
     },
     "lang_ny": {
          "label": "Chewa"
     },
     "lang_chb": {
          "label": "Chibarwe"
     },
     "lang_zh-Hans": {
          "label": "Xinès (simplificat)"
     },
     "lang_zh-TW": {
          "label": "Xinès (Taiwan)"
     },
     "lang_zh-Hant": {
          "label": "Xinès (tradicional)"
     },
     "lang_zdj": {
          "label": "Comorià"
     },
     "lang_hr": {
          "label": "Croat"
     },
     "lang_cs": {
          "label": "Txec"
     },
     "lang_da": {
          "label": "Danès"
     },
     "lang_prs": {
          "label": "Dari"
     },
     "lang_nl": {
          "label": "Neerlandès"
     },
     "lang_dz": {
          "label": "Dzongkha"
     },
     "lang_en": {
          "label": "Anglès"
     },
     "lang_et": {
          "label": "Estonià"
     },
     "lang_hif": {
          "label": "Hindi de Fiji"
     },
     "lang_fj": {
          "label": "Fijià"
     },
     "lang_fil": {
          "label": "Filipí"
     },
     "lang_fi": {
          "label": "Finès"
     },
     "lang_fr": {
          "label": "Francès"
     },
     "lang_ka": {
          "label": "Georgià"
     },
     "lang_de": {
          "label": "Alemany"
     },
     "lang_gil": {
          "label": "Gilbertès"
     },
     "lang_el": {
          "label": "Grec"
     },
     "lang_gn": {
          "label": "Guaraní"
     },
     "lang_ht": {
          "label": "Crioll haitià"
     },
     "lang_he": {
          "label": "Hebreu"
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
          "label": "Hongarès"
     },
     "lang_is": {
          "label": "Islandès"
     },
     "lang_id": {
          "label": "Indonesi"
     },
     "lang_ga": {
          "label": "Irlandès"
     },
     "lang_it": {
          "label": "Italià"
     },
     "lang_jam": {
          "label": "Patois jamaicà"
     },
     "lang_ja": {
          "label": "Japonès"
     },
     "lang_jv": {
          "label": "Javanès"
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
          "label": "Coreà"
     },
     "lang_kwn": {
          "label": "Kwangali"
     },
     "lang_ky": {
          "label": "Kirguís"
     },
     "lang_lo": {
          "label": "Laosià"
     },
     "lang_la": {
          "label": "Llatí"
     },
     "lang_lv": {
          "label": "Letó"
     },
     "lang_ln": {
          "label": "Lingala"
     },
     "lang_lt": {
          "label": "Lituà"
     },
     "lang_loz": {
          "label": "Lozi"
     },
     "lang_lb": {
          "label": "Luxemburguès"
     },
     "lang_mk": {
          "label": "Macedoni"
     },
     "lang_mg": {
          "label": "Malgaix"
     },
     "lang_ms": {
          "label": "Malai"
     },
     "lang_dv": {
          "label": "Maldivià"
     },
     "lang_mt": {
          "label": "Maltès"
     },
     "lang_mh": {
          "label": "Marshallès"
     },
     "lang_mfe": {
          "label": "Crioll mauricià"
     },
     "lang_mn": {
          "label": "Mongol"
     },
     "lang_cnr": {
          "label": "Montenegrí"
     },
     "lang_mi": {
          "label": "Maori"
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
          "label": "Nepalès"
     },
     "lang_nzs": {
          "label": "Llengua de signes de Nova Zelanda"
     },
     "lang_nde": {
          "label": "Ndebele del nord"
     },
     "lang_nso": {
          "label": "Sotho del nord"
     },
     "lang_nb": {
          "label": "Noruec bokmål"
     },
     "lang_nn": {
          "label": "Noruec nynorsk"
     },
     "lang_pau": {
          "label": "Palauà"
     },
     "lang_ps": {
          "label": "Paixtu"
     },
     "lang_fa": {
          "label": "Persa (farsi)"
     },
     "lang_pl": {
          "label": "Polonès"
     },
     "lang_pt": {
          "label": "Portuguès"
     },
     "lang_qu": {
          "label": "Quítxua"
     },
     "lang_ro": {
          "label": "Romanès"
     },
     "lang_rm": {
          "label": "Romanx"
     },
     "lang_ru": {
          "label": "Rus"
     },
     "lang_smi": {
          "label": "Sami"
     },
     "lang_sm": {
          "label": "Samoà"
     },
     "lang_sg": {
          "label": "Sango"
     },
     "lang_sr": {
          "label": "Serbi"
     },
     "lang_crs": {
          "label": "Crioll de Seychelles"
     },
     "lang_sn": {
          "label": "Shona"
     },
     "lang_si": {
          "label": "Singalès"
     },
     "lang_sk": {
          "label": "Eslovac"
     },
     "lang_sl": {
          "label": "Eslovè"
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
          "label": "Ndebele del sud"
     },
     "lang_st": {
          "label": "Sotho del sud"
     },
     "lang_es": {
          "label": "Espanyol"
     },
     "lang_su": {
          "label": "Sundanès"
     },
     "lang_sw": {
          "label": "Suahili"
     },
     "lang_ss": {
          "label": "Swazi"
     },
     "lang_sv": {
          "label": "Suec"
     },
     "lang_tg": {
          "label": "Tadjik"
     },
     "lang_ta": {
          "label": "Tàmil"
     },
     "lang_tet": {
          "label": "Tetum"
     },
     "lang_th": {
          "label": "Tailandès"
     },
     "lang_ti": {
          "label": "Tigrinya"
     },
     "lang_tpi": {
          "label": "Tok pisin"
     },
     "lang_toi": {
          "label": "Tonga"
     },
     "lang_to": {
          "label": "Tongà"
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
          "label": "Turc"
     },
     "lang_tk": {
          "label": "Turkmen"
     },
     "lang_tvl": {
          "label": "Tuvaluà"
     },
     "lang_uk": {
          "label": "Ucraïnès"
     },
     "lang_pov": {
          "label": "Crioll de l'Alta Guinea"
     },
     "lang_ur": {
          "label": "Urdú"
     },
     "lang_uz": {
          "label": "Uzbek"
     },
     "lang_ve": {
          "label": "Venda"
     },
     "lang_vi": {
          "label": "Vietnamita"
     },
     "lang_xh": {
          "label": "Xhosa"
     },
     "lang_zsl": {
          "label": "Llengua de signes de Zimbabwe"
     },
     "lang_zu": {
          "label": "Zulú"
     },
        "lang_other": {
          "label": "Altres"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Punt màxim: {label} ({value})",
  "peakHourBadgeTemplate": "Punt màxim: {range}"
};

export const caUi = {
  onboardingInterests: {
    Anime: "Anime de temporada",
    Gaming: "Jocs i esports electrònics",
    Music: "Música i J-Pop",
    VTuber: "YouTuber virtual",
    Tech: "Tecnologia i programació",
    Art: "Il·lustració i disseny",
    Cosplay: "Cosplay i esdeveniments",
    Tutorial: "Consells i tutorials",
  },
  channelVideoFilters: {
    latest: "Més recents",
    popular: "Populars",
    oldest: "Més antics",
    public: "Públic",
    private: "Privat",
  },
  badgeRarityLabels: {
    common: "Comú",
    rare: "Rar",
    epic: "Èpic",
    legendary: "Llegendari",
    limited: "Limitat",
  },
  profileMascotAvatars: {
    cheerful: "Tako alegre",
    gamer: "Tako jugador",
    music: "Tako musical",
    artist: "Tako artista",
    idol: "Tako ídol",
    mecha: "Tako meca",
  },
  settingsFeedbackCategories: {
    other: "General",
    playback: "Reproductor i danmaku",
    accessibility: "Subtítols i interfície",
    bug: "Error i bloqueig",
    feature: "Suggeriment de funció",
    safety: "Seguretat i privacitat",
  },
  postComposer: {
    vibes: {
      update: "Actualització",
      sakuga: "Sakuga",
      music: "Música",
      discussion: "Debat",
      bts: "Entre bastidors",
    },
    templates: {
      release: {
        label: "Anunci d'estrena",
        text: "Ja ha sortit l'episodi més recent! Quina escena us ha posat més la pell de gallina? #newrelease #anime",
      },
      tanya: {
        label: "Pregunteu als fans",
        text: "Qui es mereix el vostre vot com a millor moment o personatge d'aquesta setmana? Compartiu les vostres opinions als comentaris! #anime",
      },
      sakuga: {
        label: "Sakuga en primer pla",
        text: "Anàlisi fotograma a fotograma de la nostra escena culminant preferida. El detall del moviment és increïble! #sakuga",
      },
      bts: {
        label: "Entre bastidors",
        text: "Un avançament del procés de producció d'aquesta setmana abans del render final! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Confirmat",
      estimated: "Estimat",
      unsupported: "No compatible",
    },
    severity: {
      critical: "Crític (bloqueja la publicació)",
      warning: "Avís (es pot descartar)",
      informational: "Informatiu",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "Obertura cinematogràfica horitzontal de KuroTube",
    clip_synth_session: "Sessió d'àudio de sintetitzador i estudi en directe",
    clip_elephants_reel: "Reel d'animació meca i render 3D",
    clip_sakura_concert: "Moment destacat del festival nocturn de Kuro Matsuri",
    clip_glacier_expedition: "Documental oceànic i del pol àrtic",
    clip_vertical_short: "Clip vertical de Shorts de KuroTube",
    clip_moon_tycho: "Timelapse HD del cràter lunar Tycho",
    clip_fractal_cube: "Simulació de shader de cub fractal a 60 FPS",
    clip_ocean_splash: "Ones oceàniques a càmera lenta a 120 FPS",
    clip_short_cosplay: "Avançament de vestit de personatge de KuroTube",
    clip_bbb_nest: "Escena d'animació clàssica de matí",
    clip_kangaroo_wild: "Clip de fauna i natura australianes",
  },
  studioPostingPicks: {
    pick_1: "Festival de Kuro Matsuri",
    pick_2: "Clip d'animació d'estudi",
    pick_3: "Sakura Short en primer pla",
  },
  studioShortsMode: {
    audioSakuraBeat: "Onada de sakura lo-fi",
    backdrops: {
      none: "Sense fons",
      stage_sakura: "Escenari de festival",
      stage_glacier: "Glacera nòrdica",
      stage_aurora: "Aurora boreal",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Emmagatzematge en memòria intermèdia sense fi",
    playback_stuttering: "Reproducció entrecortada",
    page_hijacking: "Segrest de pàgina",
    progress_not_working: "La barra de progrés no funciona",
    black_screen: "Pantalla negra",
    av_out_of_sync: "Àudio/vídeo desincronitzat",
    danmu_not_displayed: "Danmaku no mostrat",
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
    hype: "Ànims",
    funny: "Divertit",
    amazed: "Sorprès",
    moved: "Commogut",
    love: "Amor",
    awesome: "Impressionant",
  },
  channelTabs: {
    home: "Inici",
    video: "Vídeos",
    short: "Shorts",
    live: "En directe",
    playlist: "Llistes de reproducció",
    posts: "Publicacions",
  },
  downloadFilterTabs: {
    all: "Tots",
    anime: "Anime",
    original: "Originals",
    mv: "MV i música",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtítol",
      "60FPS": "60 FPS",
      Download: "Baixada",
      PiP: "PiP",
      Account: "Compte",
    },
    categories: {
      "Account" : "Compte i perfil",
      "Watching videos": "Reproducció i 60 FPS",
      "Uploading videos": "Estudi de creador",
      "Comments" : "Comentaris i danmaku",
      "Security & privacy": "Seguretat i privacitat",
      "Technical issues": "Errors i tècnic",
      " Other" : "Altres",
    },
    topicSettingsMap: {
      "Video Playback": "Configuració de reproducció",
      "Accessibility & Display": "Configuració d'accessibilitat",
      "Library & Offline": "Configuració de baixades",
      "Notifications & Digest": "Configuració de notificacions",
      "Security & Privacy": "Seguretat i privacitat",
      "Anti-Harassment & Safety": "Seguretat dels comentaris",
      "Time Management & Wellbeing": "Benestar digital",
      "Interaction & Community": "Configuració d'interacció",
      "Account & Profile": "Configuració del compte",
      "Subscriptions & Feed": "Configuració del canal",
      "Creator Studio": "Obre l'Estudi de creador",
      "KuroShorts" : "Obre KuroShorts",
      "Technical Support": "Ajuda i diagnòstic",
    },
  },
  homeFeedTabs: {
    recommended: "Recomanats",
    popular: "Populars",
    latest: "Més recents",
    following: "Seguint",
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
    all: "Tots",
    comments: "Comentaris",
    mentions: "Mencions",
    subscriptions: "Seguint",
  },
  rewardsTabs: {
    overview: "Entrada",
    missions: "Missions",
    badges: "Insígnies",
  },
  seriesWatchlistLabels: {
    watching: "Veient",
    plan_to_watch: "Pendent de veure",
    completed: "Completat",
    dropped: "Abandonat",
  },
  settingsRootSections: {
    account: "Compte i benestar",
    alerts: "Notificacions i missatgeria",
    preferences: "Preferències i reproducció",
    support: "Suport i polítiques",
  },
  shopPage: {
    categories: {
      all: "Tots",
      mascot_outfit: "Vestits",
      avatar_frame: "Marcs",
      profile_theme: "Temes",
      danmaku_style: "Danmaku",
      sticker_pack: "Adhesius",
      consumable: "Articles d'utilitat",
    },
    sortOptions: {
      featured: "Destacats",
      price_asc: "Preu baix",
      price_desc: "Preu alt",
      rarity: "Màxima raresa",
    },
    mascotExpressions: {
      happy: "Content",
      excited: "Entusiasmat",
      angry: "Enfadat",
      sad: "Trist",
      love: "Amor",
      winking: "Ullada",
      surprised: "Sobtat",
      scared: "Espantat",
      sleeping: "Ensonit",
      "thumbs-up": "Bonica",
      costume: "Per defecte",
    },
    frameBackdrops: {
      void: "Fosc",
      ocean: "Oceà",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Vídeo entrecortat / emmagatzematge en memòria intermèdia",
    audioSync: "Àudio desincronitzat",
    blurry: "Qualitat de vídeo borrosa",
    subtitles: "Subtítols desajustats",
    buttons: "Els botons no responen",
    layout: "Problema de disposició de pantalla",
  },
};

export const caSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Uploaded: Big Buck Bunny 4K 60fps — Blender Open-Source Animated Film.",
      timeAgo: "fa 16 hores",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Uploaded: Fast Motion Test 240 FPS & Native 120 FPS Benchmark.",
      timeAgo: "fa 5 hores",
    },
    n3: {
      author: "Per a tu",
      title: "Per a tu",
      message: "Aurora Borealis Time-Lapse — Northern Lights Green Sky 1080p",
      timeAgo: "fa 35 min",
    },
    n4: {
      author: "Per a tu",
      title: "Per a tu",
      message: "Hyperbubble — A Synthesizer for Christmas [Official MV HD]",
      timeAgo: "fa 7 hores",
    },
    n5: {
      author: "Heu rebut 6 m'agrada",
      title: "Heu rebut 6 m'agrada",
      message: "\"The 60 FPS animation detail is super crisp!\" on Big Buck Bunny 4K",
      timeAgo: "fa 2 hores",
    },
    n6: {
      author: "KuroTube System",
      title: "Actualització de KuroTube v1.1.7",
      message: "El catàleg de vídeo 4K i 240 FPS i el suport de finestres múltiples ja són actius!",
      timeAgo: "fa 4 hores",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Replied to your comment: \"Totally agree, the Spring forest scene is stunning!\"",
      timeAgo: "fa 1 dia",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned you in a comment: \"@takokuro check out this 240 FPS demo\"",
      timeAgo: "fa 2 dies",
    },
    welcome: {
      senderName: "KuroTube System",
      title: "Benvinguts a KuroTube!",
      message: "El vostre compte de creador ja és a punt. Exploreu les funcions de perfil, l'analítica i pengeu la vostra millor feina.",
    },
  },
  simulatedNotifications: {
    justNow: "Ara mateix",
    uploadSintel: "Uploaded: Sintel 1080p Blender Open Movie Review!",
    mentionFractal: "Mentioned you in a comment: \"@takokuro check out this new 4K 50fps fractal!\"",
    premiereWildlife: "Started 4K 60FPS Premiere: World Wildlife Documentary",
    likedSynth: "Liked your comment: \"Hyperbubble analog synth sounds amazing\"",
  },
  relativeTime: {
    justNow: "Ara mateix",
    yesterday: "Ahir",
    lastWeek: "La setmana passada",
    lastMonth: "El mes passat",
    today: "Avui",
    secondsAgo: "fa {count} s",
    minutesAgo: "fa {count} min",
    hoursAgo: "fa {count} hores",
    daysAgo: "fa {count} dies",
    weeksAgo: "fa {count} setmanes",
    monthsAgo: "fa {count} mesos",
    yearsAgo: "fa {count} anys",
  },
  notificationDigest: {
    forYou: "Per a tu",
    receivedLikes: "Heu rebut {count} m'agrada",
    dailyDigest: "Resum diari",
    weeklyDigest: "Resum setmanal",
    digestSummary: "Resum del resum",
    digestSuffix: "Resum",
    digestCount: "Resum de {cadence}: {count} actualitzacions",
    updatesFromChannels: "{count} actualitzacions de {channels} canals ({cadence}).",
    noNewUpdates: "Cap actualització nova per al resum de {cadence} ({period}).",
    uploadedPrefix: "Penjat: ",
    mentionedPrefix: "Us han mencionat en un comentari: ",
    repliedPrefix: "Han respost al vostre comentari: ",
    likedPrefix: "Els ha agradat el vostre comentari: ",
    premierePrefix: "Ha començat l'estrena 4K 60 FPS: ",
    summaryUpdates: "Teniu {count} actualitzacions en aquest resum.",
  },
  eqPresets: {
    flat: "Pla",
    anime_ost: "BSO d'anime",
    anime_vocals: "Veus d'anime",
    voice: "Impuls de veu",
    bass_boost: "Impuls de greus",
    concert: "Concert",
    night: "Mode nocturn",
  },
  shortcutActions: {
    play_pause: "Reprodueix / Pausa",
    seek_back: "Retrocedeix",
    seek_forward: "Avança",
    mute: "Silencia l'àudio",
    fullscreen: "Pantalla completa",
    theater: "Mode teatre",
    captions: "Subtítols",
    danmaku: "Activa/desactiva el danmaku",
    pip: "Imatge en imatge",
    volume_up: "Puja el volum",
    volume_down: "Baixa el volum",
    help: "Dreceres de teclat",
  },
  helpCategories: {
    All: "Tots",
    "Accessibility & Display": "Accessibilitat i pantalla",
    "Account & Profile": "Compte i perfil",
    "Anti-Harassment & Safety": "Antiassetjament i seguretat",
    "Technical Support": "Suport tècnic",
    "Interaction & Community": "Interacció i comunitat",
    "Security & Privacy": "Seguretat i privacitat",
    "Clips" : "Clips",
    "Clips, Notes & X-Ray": "Clips, notes i raigs X",
    "Library & Offline": "Biblioteca i fora de línia",
    "KuroShorts" : "KuroShorts",
    "Subscriptions & Feed": "Subscripcions i canal",
    "Time Management & Wellbeing": "Gestió del temps i benestar",
    "Getting Started & Navigation": "Primeres passes i navegació",
    "Study Mode": "Mode d'estudi",
    "Study Mode, Series & Circles": "Mode d'estudi, sèries i cercles",
    "My KuroCoin & Monetization": "La meva KuroCoin i monetització",
    "Notifications & Digest": "Notificacions i resum",
    "Video Playback": "Reproducció de vídeo",
    "Search & Personalization": "Cerca i personalització",
    "Creator Studio": "Estudi de creador",
  },
  seedUsers: {
    adminBio: "Administrador oficial de la plataforma KuroTube. Vetlla per la seguretat i l'estabilitat de la comunitat.",
    creatorBio: "Canal oficial de creador de KuroTube. Publica contingut de qualitat cada dissabte!",
    modBio: "Moderador de la comunitat de KuroTube.",
    viewerBio: "Fan incondicional d'anime i espectador fidel de KuroTube.",
  },
  demoSeed: {
    deletingProgress: "S'estan eliminant documents de demostració a {collection}...",
    deletingMediaProgress: "S'estan netejant els fitxers multimèdia a Storage /demo/...",
    deletingDone: "Fet! S'han eliminat {deletedDocs} documents i {deletedFiles} fitxers /demo/.",
    chapterIntro: "Obertura i introducció",
    chapterMain: "Escena principal",
    chapterOutro: "Resum i tancament",
    danmakuSmooth: "L'emissió nativa {quality} • {fps} FPS és d'una suavitat sedosa!",
    danmakuSync: "L'àudio i les imatges estan perfectament sincronitzats!",
    pinnedComment: "Emissió oficial de llicència oberta {quality} ({fps} FPS): es reprodueix sense problemes de seguida!",
    demoGenerationAborted: "La generació de dades de demostració s'ha cancel·lat.",
    preparingUsers: "S'està preparant el compte d'espectador de demostració {index}/{total}: {name}",
    preparingChannels: "S'està preparant el canal de demostració {index}/{total}: {name}",
    preparingVideos: "S'està preparant el vídeo {index}/{total}: {title}...",
    preparingShorts: "S'està preparant el Short {index}/{total}: {title}...",
    preparingBanners: "S'està preparant la pancarta destacada i la llista de demostració...",
    fillDone: "Fet! {videos} vídeos de codi obert 16:9 i {shorts} Shorts ja són a punt per veure.",
    playlistTitle: "Copyright-Free Video Collection: 4K 60fps, 240fps & Animation",
    playlistDesc: "Curated playlist of open-source Blender 4K films, 240 FPS motion benchmarks, CC-BY MVs, and nature explorations.",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — CC-BY Open Movie",
      b1Subtitle: "Watch Blender Foundation 3D animation in Ultra HD 4K 60 FPS or data-saving 360p.",
      b2Title: "Music Zone: Hyperbubble Synth MV & CC-BY Performances",
      b2Subtitle: "Enjoy official Creative Commons analog synthesizer music videos with crisp audio.",
      b3Title: "240 FPS Motion Lab & 4K World Scenery",
      b3Subtitle: "Benchmark the player with native 240 FPS streams, 4K 50 FPS fractals, and Full HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Benvinguts a KuroTube: {title}",
    opening: "Seqüència d'obertura amb un enquadrament visual nítid i un àudio equilibrat.",
    mainScene: "Presentació de l'escena principal sincronitzada amb precisió amb la reproducció.",
    motionClarity: "Fixeu-vos en la claredat del moviment, la gradació de color i les transicions suaus d'escena.",
    adaptivePlayback: "La reproducció adaptativa manté els subtítols ben alineats amb cada marca de temps.",
    switchTracks: "Canvieu entre pistes de demostració o traduccions d'IA en qualsevol moment des del menú de subtítols.",
    closing: "Us acosteu al segment de tancament i als moments destacats del resum.",
    thanks: "Gràcies per veure {title} a KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "L'expedició d'un explorador oceànic ciberpunk per les ruïnes de torres enfonsades per recuperar fragments perduts de la memòria del món.",
    serSakuraSynopsis: "Una sèrie d'anime musical sobre un duet de productors de sintetitzador electrònic que combina melodies tradicionals amb ritmes moderns.",
    ssnAzure1Synopsis: "L'inici del descens a la primera zona abissal.",
    ssnAzure2Synopsis: "Enfrontament al nucli de la torre a 8.000 metres de profunditat.",
    epAz101Title: "Porta de l'oceà blau",
    epAz101Synopsis: "Kuro desegella la primera torre oceànica i descobreix un senyal vocal misteriós.",
    epAz102Title: "Ressons al passadís de vidre",
    epAz102Synopsis: "Primera trobada amb el guardià del passadís submarí.",
    epAz201Title: "Despertar del reactor de neó",
    epAz201Synopsis: "Entrada a la segona temporada amb un sistema de navegació nou i reptes dobles.",
    epSk101Title: "Primera nota a Shibuya",
    epSk101Synopsis: "Actuació de debut a l'escenari de terrat al crepuscle.",
    relAzEp3Title: "Simfonia del corrent profund",
    relSkEp2Title: "Ressonància de nit de primavera",
    relAzEp4Title: "Llum al final de la fossa",
    reqJaNote: "Calen subtítols complets en japonès amb la temporització del diàleg d'obertura.",
    reqIdNote: "Doblatge de veu en off en indonesi per a la narració de la història de l'episodi 2.",
    ievDecisionTitle: "Cruïlla de la torre atzur",
    ievDecisionPrompt: "Trieu la ruta de capbussada per a la següent escena:",
    ievChoiceCorridor: "Entreu al passadís de vidre (0:14)",
    ievChoiceReactor: "Capbusseu-vos al reactor de neó (0:02)",
    ievQuizTitle: "Qüestionari de la història de l'oceà",
    ievQuizPrompt: "Quina és la font d'energia principal dins la Torre Atzur Profunda?",
    ievQuizExplanation: "El nucli de ressonància blava manté l'estabilitat de la pressió de mar profunda.",
    ievQuizChoiceA: "Nucli de ressonància blava",
    ievQuizChoiceB: "Cristall volcànic vermell",
    ievQuizChoiceC: "Turbina de núvol del sud",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Behind the scenes of Episode 02 \"Starlight Journey\": sunset sky coloring and neon glow lighting have now entered final compositing. Thank you all for your patience!",
      createdAt: "fa 2 h",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "Els degradats d'il·luminació semblen tan vius! No puc esperar l'estrena.",
          time: "fa 1 h",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Hi haurà també una anàlisi entre bastidors de l'equip de composició?",
          time: "fa 42 min",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Ajudeu-nos a triar l'especial de final de mes a KuroTube! L'opció guanyadora passarà directament a producció amb l'equip d'estudi la setmana vinent.",
      createdAt: "fa 1 dia",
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
          text: "He votat per l'Acoustic Remix MV! He tingut l'original en repetició.",
          time: "fa 18 h",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "The background score and opening theme archive for \"Neo Tokyo Dream\" is now available in master audio quality directly inside the channel playlists.",
      createdAt: "fa 4 dies",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "La masterització de greus i els coixins ambientals sonen cristal·lins amb auriculars.",
          time: "fa 3 dies",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Hem superat els 1.000 seguidors juntament amb la comunitat! Cada comentari, opinió i mostra de suport alimenta el nostre compromís amb la qualitat de l'animació independent.",
      createdAt: "fa 1 setmana",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Enhorabona per la fita! Continueu creant per a la comunitat d'animació.",
          time: "fa 5 dies",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Estem preparant un nou suport de subtítols multilingüe per al nostre arxiu d'episodis clàssics. Deixeu a sota qualsevol petició d'idioma o correcció de glossari que vulgueu afegir.",
      createdAt: "fa 2 setmanes",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Els subtítols de doble línia en indonesi i japonès serien molt útils per estudiar!",
          time: "fa 1 setmana",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    daysShortEn: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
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
      "Ehehehe~ això fa pessigolles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro us estima! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Gràcies per acaronar-me! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Content! (≧▽≦)♡",
      sad: "Trist... (╥﹏╥)",
      scared: "Espantat! (⊙д⊙)",
      angry: "Rebel! (ง •̀_•́)ง",
      jealous: "Gelós! (¬_¬')",
      love: "Ple d'amor! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Superemocionat! ヽ(>∀<☆)ノ",
      winking: "Fent l'ullet! (｡•̀ᴗ-)✧",
      thinking: "Pensant en anime... (￣ω￣;)",
      "thumbs-up": "Genial! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: caVideos,
  legal: caLegal,
  zones: caZones,
  settingsSchema: caSettingsSchema,
  helpTopics: caHelpTopics,
  catalogs: caCatalogs,
  services: caServices,
  analytics: caAnalytics,
  ui: caUi,
};

export const caDynamic: Record<string, string> = {
  welcomeUser: "Benvingut/da, {username}",
  videosAvailable: "{count} vídeos disponibles",
  downloadedFile: "S'ha baixat {fileName}",
  externalLinkWarning: "Esteu sortint de {brand} cap a un lloc de tercers. Assegureu-vos que confieu en aquest domini abans d'introduir informació personal o contrasenyes.",
  channelNoVideosInCategory: "No s'ha trobat cap vídeo a «{category}».",
  memoriesWatchedYearsAgoOne: "{channelName} • Vist fa {yearsAgo} any",
  memoriesWatchedYearsAgoOther: "{channelName} • Vist fa {yearsAgo} anys",
  memoriesYearsAgoGroupOne: "Fa {yearsAgo} any ({year})",
  memoriesYearsAgoGroupOther: "Fa {yearsAgo} anys ({year})",
  memoriesYearsAgoHeaderOne: "Fa {yearsAgo} any • {year}",
  memoriesYearsAgoHeaderOther: "Fa {yearsAgo} anys • {year}",
  memoriesItemCountOne: "{count} record",
  memoriesItemCountOther: "{count} records",
  wantTo: "Voleu {resolvedAction}?",
  stepOf3AccountPersonalization: "Pas {step} de 3: personalització del compte",
  copiedToClipboard: "{label} copiat al porta-retalls",
  views: "{formattedViews} visualitzacions",
  followers: "{formattedSubs} seguidors",
  posts: "Publicacions de {channelTitle}",
  postsBy: "Publicacions de {channelTitle}",
  voted: "Votat: {label}",
  inviteCodeCopied: "S'ha copiat el codi d'invitació {inviteCode}!",
  approved: "{displayName} aprovat.",
  roleChangedTo: "S'ha canviat el rol a {nextRole}.",
  feedUrlCopied: "S'ha copiat l'URL del canal {format}",
  xmlFileDownloaded: "S'ha baixat el fitxer XML {format}",
  subscribeRssOrAtomFor: "Subscriviu-vos a RSS o Atom per a {targetTitle}",
  rssAtomFeed: "Canal RSS i Atom {targetTitle}",
  totalPublicItems: "Total d'elements públics: {totalItems}",
  xmlPreview: "Vista prèvia XML ({format})",
  downloadXml: "Baixa .{format}.xml",
  opmlImportFollowedDuplicateFailed: "Importació OPML: +{subscribedCount} seguits, {duplicateCount} duplicats, {failedCount} amb errors",
  xxeAntiSsrfValidationActiveMax: "Validació XXE i anti-SSRF activa • Màxim de {value1} esquemes per importació",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} esquemes addicionals han superat el límit de {maxLimit} i s'han omès.",
  confirmImportChannels: "Confirma la importació ({readyCount} canals)",
  importResultSucceededDuplicateFailed: "Resultat de la importació: {subscribedCount} correctes • {duplicateCount} duplicats • {failedCount} amb errors",
  retryFailedItems: "Torna a intentar {retryableFailedItemsCount} elements amb errors",
  guides: "{helpTopicsCount} guies",
  searchFromHelpGuidesEG: "Cerqueu entre {helpTopicsCount} guies d'ajuda (p. ex. 4K, subtítols, compte, baixada)...",
  tryChangingYourSearchKeywordOr: "Proveu de canviar la paraula clau de cerca o trieu una altra categoria entre els {helpTopicsCount} temes disponibles.",
  showAll: "Mostra-ho tot ({helpTopicsCount})",
  steps: "{stepsCount} passos",
  loadMoreRemaining: "Carrega més ({visibleCount} restants)",
  kidsProfileCreated: "S'ha creat el perfil infantil «{kidsName}»!",
  uploading: "S'està penjant {bannerProgress}%",
  links: "{linksCount} enllaços",
  swappedWith: "S'ha intercanviat «{keyName}» amb «{conflictLabel}».",
  shortcutUpdatedTo: "S'ha actualitzat la drecera a «{keyName}»",
  lowContrast1451: "Contrast baix ({contrast}:1 < 4,5:1 WCAG AA).",
  securityScore100: "Puntuació de seguretat: {score}/100",
  activeSessions: "Sessions actives ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Podreu tornar a canviar el sobrenom d'aquí a {cooldownDaysLeft} dia(s).",
  cooldownNoteD: "Nota de temps d'espera: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Voleu desar la data de naixement com a «{value1}»?",
  avgMinDaily: "Mitjana de {avgMinutes} min diaris",
  everyMin: "Cada {breakIntervalMinutes} min",
  getAllYourNotificationsAsA: "Rebeu totes les notificacions com a resum diari a les {value1}. Toqueu per personalitzar l'hora de lliurament.",
  silenceNotificationsDuringTapToCustomize: "Silencia les notificacions durant {value1} – {value2}. Toqueu per personalitzar l'hora.",
  currentBrowserPermission: "Permís actual del navegador: {notifPerm}",
  browserNotificationPermission: "Permís de notificacions del navegador: {res}",
  cleared: "S'ha esborrat {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Això esborra miniatures temporals, la memòria cau de cerca i les memòries cau d'execució (~{value1}). Les baixades fora de línia desades i la sessió del compte es mantenen intactes.",
  effectiveCapP: "Límit efectiu: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Voleu eliminar {count} vídeo(s) baixat(s) ({value2}) d'aquest dispositiu? Les adreces d'interès en línia i les llistes de reproducció es mantenen intactes.",
  feedbackReceivedRefThankYouFor: "S'han rebut els comentaris (ref.: {feedbackSubmittedRef}). Gràcies per ajudar a millorar KuroTube!",
  updated: "S'ha actualitzat {name}",
  muted: "{authorName} silenciat.",
  blocked: "{authorName} bloquejat.",
  postIn: "Publica a {circleName}",
  imageAttachments9: "Fitxers adjunts d'imatge ({totalImages}/9)",
  pollOptions5: "Opcions d'enquesta ({pollOptionsCount}/5)",
  option: "Opció {value1}",
  attachScene: "Adjunta l'escena {value1}",
  scene: "Escena {value1}",
  startAt: "Comença a {formattedTs}",
  experimentStatusUpdated: "S'ha actualitzat l'estat de l'experiment ({action}).",
  passedWithNoCriticalIssuesWarning: "S'ha superat sense problemes crítics ({warning} avís(os))",
  aspectResolutionContrastHeuristicsOverlapCps: "Heurístiques d'aspecte/resolució/contrast + superposició i límit de {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Contribució «{label}» aprovada i afegida com a pista oficial! (+50 EXP per a {contributorName})",
  xRayCardApprovedPublished: "Targeta de raigs X «{title}» aprovada i publicada.",
  editDetails: "Edita els detalls de {title}",
  play: "Reprodueix {title}",
  searchLanguagesEnglishIndonesian: "Cerqueu {WORLD_LANGUAGESCount}+ idiomes (anglès, indonesi, 日本語, العربية...)",
  close: "Tanca {title}",
  videos: "{value1} vídeos",
  originalVideoLanguageLanguages: "Llengua original del vídeo ({WORLD_LANGUAGESCount}+ idiomes)",
  lyrics: "Lletres ({value1})",
  dubbing: "Doblatge {value1}",
  version: "Versió {value1}",
  supports1UpToGlobalLanguages: "Admet més d'1 fins a {WORLD_LANGUAGESCount}+ idiomes globals",
  lyrics_2: "Lletres ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ idiomes",
  captionValidationCuesMaxChSec: "Validació de subtítols: {cuesCount} pistes • Màxim de {maxCps} car./s",
  orAutoGenerateAiSubtitlesIn: "O genereu automàticament subtítols d'IA en qualsevol dels {WORLD_LANGUAGESCount}+ idiomes:",
  generateAiSubtitles: "Genera subtítols d'IA ({value1})",
  lines: "{linesCount} línies",
  previewS: "Vista prèvia a {value1} s",
  tipUploadRepeatedlyToAddUp: "Consell: pengeu repetidament per afegir fins a {WORLD_LANGUAGESCount}+ idiomes, o seleccioneu diversos fitxers alhora (sufixos com ara ",
  tipAddVideoVersionsInUp: "Consell: afegiu versions de vídeo en fins a {WORLD_LANGUAGESCount}+ idiomes o pengeu diversos fitxers alhora.",
  attachedTracks: "Pistes adjuntes ({tracksCount})",
  deleteTrack: "Suprimeix la pista {label}",
  uploadThumbnailsForUpToViewer: "Pengeu miniatures per a fins a {WORLD_LANGUAGESCount}+ idiomes d'espectadors (opcional)",
  uploadYourOwnCustomThumbnailImages: "Pengeu les vostres pròpies miniatures personalitzades per idioma (fins a {WORLD_LANGUAGESCount}+ idiomes globals). Les miniatures del canal i del reproductor coincideixen automàticament amb l'idioma de l'aplicació o del dispositiu de l'espectador.",
  addLanguageThumbnailAttached: "Afegeix la miniatura d'idioma ({entriesCount} adjuntes)",
  replaceThumbnailImage: "Substitueix la imatge de miniatura ({selectedLang})",
  thumbnailTranslations: "Traduccions de miniatures ({entriesCount})",
  replaceImage: "Substitueix la imatge {langCode}",
  deleteThumbnailTranslation: "Suprimeix la traducció de miniatura {langCode}",
  noActiveWebhookIsSubscribedTo: "Cap webhook actiu està subscrit a {eventType}.",
  webhookSDelivered: "{delivered} webhook(s) lliurats.",
  uploading_2: "S'està penjant {value1}%...",
  isLiveNow: "{hostName} és en directe ara!",
  visibilityUpdatedForVideos: "S'ha actualitzat la visibilitat de {selectedIdsCount} vídeos",
  zoneUpdatedForVideos: "S'ha actualitzat la zona de {selectedIdsCount} vídeos",
  videosDeleted: "S'han suprimit {selectedIdsCount} vídeos",
  select: "Seleccioneu {title}",
  deleteText: "Suprimeix {title}",
  commentsOnYourVideos: "Comentaris als vostres vídeos ({commentsCount})",
  danmakuOnYourVideos: "Danmaku als vostres vídeos ({danmakuListCount})",
  yourPlaylists: "Les vostres llistes de reproducció ({playlistsCount})",
  deletePlaylist: "Suprimeix la llista de reproducció {title}",
  communityPosts: "Publicacions de la comunitat ({postsCount})",
  seriesCreated: "S'ha creat la sèrie «{title}»!",
  seasonAdded: "S'ha afegit la temporada {nextNum}!",
  seasonTitle: "Títol de la temporada {value1}",
  remixFrom: "Remix de {value1}{title}{value3}",
  audioSpeedX: "Àudio: {selectedAudioTitle} ({artist}) • Velocitat {speedMultiplier}x",
  remixOf: "Remix de {title}",
  shortsDurationSeconds15To180: "Durada de Shorts de {durationLimitSec} segons (de 15 a 180 segons)",
  uploadIsReadyToEditDetails: "La pujada «{title}» és a punt per editar-ne els detalls",
  uploadSPausedTapResumeTo: "{interruptedCount} pujada(es) en pausa. Toqueu Reprèn per continuar els fragments desats.",
  languageThumbnailReadyToSave: "La miniatura d'idioma ({langCode}) és a punt per desar-se",
  languageThumbnailsReadyToSave: "{addedCount} miniatures d'idioma a punt per desar-se",
  thumbnailTranslationRemoved: "S'ha eliminat la traducció de miniatura ({langCode})",
  playlistCreated: "S'ha creat la llista de reproducció «{title}»",
  trackAdded: "S'ha afegit la pista {type} «{label}»",
  lyricsTrackSaved: "S'ha desat la pista de lletres «{label}»!",
  audioDescription: "Audiodescripció {langDisplay}",
  signLanguage: "Llengua de signes {langDisplay}",
  multiLanguageTracksAdded: "S'han afegit {createdListCount} pistes {type} multilingües",
  aiSubtitlesGenerated: "S'han generat subtítols d'IA ({label})",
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
  cardPublishedToXRay: "S'ha publicat la targeta «{title}» a raigs X!",
  endSecondsMaxS: "Final (segons, màxim {value1} s)",
  activeChapters: "Capítols actius ({mergedChaptersCount})",
  communitySuggestions: "Suggeriments de la comunitat ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "S'ha creat la llista de reproducció «{title}» i s'ha desat el vídeo!",
  scanWithAPhoneCameraTo: "Escanegeu amb la càmera del telèfon per obrir el vídeo directament{value1}.",
  sendReaction: "Envia la reacció {label}",
  capacityParticipantsMinToTalk: "Capacitat {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (mínim {VOICE_ROOM_MIN_PEERS} per parlar)",
  microphone: "Micròfon {value1}",
  waitingForOtherParticipantsToJoin: "S'està esperant que s'uneixin altres participants (mínim {VOICE_ROOM_MIN_PEERS} participants per a la trucada activa).",
  doneDemoVideosShortsCreated: "Fet! S'han creat {createdVideos} vídeos de demostració i {createdShorts} Shorts.",
  demoDocsFilesDeleted: "S'han suprimit {deletedDocs} documents de demostració i {deletedFiles} fitxers.",
  feedbackStatusUpdatedTo: "S'ha actualitzat l'estat dels comentaris a «{nextStatus}».",
  videoPublished: "S'ha publicat el vídeo «{title}»!",
  olderDemoVideosDetectedPress: "S'han detectat {demoStatus} vídeos de demostració antics. Premeu ",
  filterShopItems: "Filtra {gShopItemsCount} articles de botiga...",
  unfollowed: "S'ha deixat de seguir {channelTitleText}",
  following: "Seguint {channelTitleText}",
  playing: "S'està reproduint: {title}",
  playingShort: "S'està reproduint el Short: {title}",
  videoDownloadedPToOfflineLibrary: "S'ha baixat el vídeo ({effectivePx}p) a la biblioteca fora de línia!",
  membersOwner: "{membersCount} membres • #{topicTag} • Propietari: {ownerName}",
  shareAPostIn: "Comparteix una publicació a {name}...",
  writeAMessageSlowModeS: "Escriviu un missatge (mode lent {slowModeSec} s)...",
  roomCreated: "S'ha creat la sala #{name}!",
  circleCreated: "S'ha creat el cercle «{name}»!",
  membersPosts: "{membersCount} membres • {postsCount} publicacions • #{topicTag}",
  likeClip: "M'agrada el clip {title}",
  shareClip: "Comparteix el clip {title}",
  deleteClip: "Suprimeix el clip {title}",
  removedFromOfflineStorage: "S'ha eliminat «{title}» de l'emmagatzematge fora de línia",
  playingAllOfflineVideosVideos: "S'estan reproduint tots els vídeos fora de línia ({filteredVideosCount} vídeos)",
  offlineSuggestionsMatchingYourQualityPreference: "Suggeriments fora de línia que coincideixen amb la vostra preferència de qualitat ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "S'eliminaran els {videosCount} vídeos fora de línia ({totalUsedFormatted}) de l'emmagatzematge local d'aquest dispositiu.",
  noTopicsMatchedTryAnotherKeyword: "Cap tema no coincideix amb «{searchQuery}». Proveu una altra paraula clau, exploreu totes les guies o utilitzeu el formulari de contacte següent.",
  browseAllTopics: "Explora tots els temes ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Explora totes les {helpTopicsCount} guies d'ajuda de KuroTube",
  exploreFullscreenDirectoryWithCategoryFilters: "Exploreu el directori a pantalla completa amb {helpCategoriesCount} filtres de categoria i cerca instantània",
  reportSavedRefThankYou: "S'ha desat l'informe (ref.: {submittedTicketRef}). Gràcies!",
  guideSteps: "{stepsCount} passos de guia",
  step: "Pas {step}: {title}",
  relatedTopicsIn: "Temes relacionats a {value1}",
  noNonDemoActivityHistoryYet: "Encara no hi ha historial d'activitat que no sigui de demostració a {year}. Mireu vídeos originals penjats, creeu clips o deseu notes per omplir automàticament el vostre KuroWrapped.",
  versionUpdated: "Versió {value1} · Actualitzat {value2}",
  memoriesFromPastYearS: "{totalItems} records de {groupsCount} any(s) passat(s)",
  noMemoriesForYet: "Encara no hi ha records de {monthDayLabel}",
  noMemoriesInThisCategoryFor: "No hi ha records en aquesta categoria per a {monthDayLabel}.",
  memoryCardPreview: "Vista prèvia de la targeta de record {year}",
  blocked_2: "{name} bloquejat.",
  notificationsFromMuted: "Notificacions de \"{author}\" silenciades",
  channelRuleForUpdated: "S'ha actualitzat la norma del canal per a {author}.",
  noNotificationsFoundFor: "No s'han trobat notificacions per a \"{searchKeyword}\".",
  muteNotifications: "Silencia les notificacions de {author}",
  hiddenVideos: "Vídeos ocults ({vaultVideoIdsCount})",
  hiddenPlaylists: "Llistes de reproducció ocultes ({vaultPlaylistIdsCount})",
  backTo: "Torna a {backLabel}",
  duetFrom: "Duet de {originalChannelName}",
  comments: "Comentaris ({commentsCount})",
  maximumSourceResolution: "Resolució màxima d'origen ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Seleccioneu un vídeo per a {label}",
  pause: "Pausa {label}",
  unmute: "Activa el so de {label}",
  speed: "Velocitat {label}",
  mascotAnimation: "Animació de la mascota {value1}",
  expressionSelected: "Expressió seleccionada: {expr}",
  postsDiscussingThisTopic: "{postsCount} publicacions que parlen d'aquest tema",
  noPostsYetFor: "Encara no hi ha publicacions per a #{cleanTag}",
  beTheFirstToStartA: "Sigueu la primera persona a iniciar una conversa amb #{cleanTag}.",
  limitM: "Límit {dailyLimitMinutes} min",
  dailyLimitOfMinutesReachedToday: "Avui heu assolit el límit diari de {dailyLimitMinutes} minuts. Penseu a fer una pausa curta.",
  gentleReminderAfterExceedingDailyDuration: "Recordatori suau després de superar la durada diària ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Recordatori de pausa Kuro ({breakIntervalMinutes} min)",
  switchedTo: "S'ha canviat a @{username} ({role})",
  role: "Rol @{username} -> {newRole}",
  deleteDocument: "Voleu suprimir el document {path}?",
  collectionIsEmpty: "La col·lecció \"{activeCollection}\" és buida.",
  inbox: "Safata d'entrada ({emailsCount})",
  invalidTimestampOnLine: "Marca de temps no vàlida a la línia \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} línies superen el llindar de velocitat de lectura de {maxCpsThreshold} caràcters/s (màx. {maxCps} caràcters/s).",
  aRequestForThisVideoAlready: "Ja existeix una sol·licitud de {type} ({cleanLang}) per a aquest vídeo al tauler.",
  thisRequestIsCurrentlyBeingWorked: "Aquesta sol·licitud l'està tractant {value1}.",
  requestTimedOutAfterMs: "La sol·licitud ha caducat després de {timeoutMs} ms",
  attemptLimitReachedDeliveryMovedTo: "S'ha assolit el límit d'intents ({maxAttempts}/{maxAttempts2}); el lliurament s'ha mogut a l'estat de carta morta.",
  requiresAtLeastLevelToUnlock: "Cal almenys el nivell {minLevel} per desbloquejar aquest element.",
  accountTemporarilyLockedDueToToo: "El compte s'ha bloquejat temporalment per massa intents fallits. Torneu-ho a provar d'aquí a {remainingMinutes} minuts.",
  tooManyFailedAttemptsAccountLocked: "Massa intents fallits. El compte s'ha bloquejat durant {LOCKOUT_MINUTES} minuts.",
  incorrectPasswordRemainingAttempts: "Contrasenya incorrecta. Intents restants: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "El nom d'usuari @{username} ja està en ús. Trieu un altre nom d'usuari.",
  emailIsAlreadyRegisteredPleaseSign: "L'adreça {email} ja està registrada. Inicieu sessió o utilitzeu una altra adreça.",
  usernameIsAlreadyTaken: "El nom d'usuari @{cleanUsername} ja està en ús.",
  securityPolicyAccessDeniedOn: "[Política de seguretat] Accés denegat a {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "La mida del document ({value1} KB) supera el límit de {maxDocumentSizeKb} KB",
  roleDoesNotHavePermissionFor: "El rol '{currentRole}' no té permís per a l'acció '{action}'",
  totpVerificationTemporarilyLockedMinUse: "La verificació TOTP s'ha bloquejat temporalment ({mins} min). Utilitzeu una clau d'accés o un codi de recuperació.",
  kurotubeReleaseScheduleForEpisode: "Calendari de publicació de KuroTube per a {seriesTitle}, episodi {episodeNumber}",
  repostedSPost: "S'ha tornat a publicar la publicació de @{authorName}",
  officialCommunityForFans: "Comunitat oficial per als fans de {cleanName}.",
  youAreMutedInThisCircle: "Esteu silenciat en aquest cercle (queden {mins} min).",
  messageContainsABlockedWordIn: "El missatge conté una paraula bloquejada en aquest cercle ({value1}).",
  slowModeEnabledSWaitS: "Mode lent activat ({slowModeSec} s). Espereu {waitSec} s més.",
  yourAppealWasApproved: "La vostra apel·lació s'ha aprobat ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "El vostre compte està suspès actualment ({value1}). Envieu una apel·lació a la pestanya Apel·lacions.",
  pleaseSelectAValidFile: "Seleccioneu un fitxer {value1} vàlid.",
  invalidTimezone: "Zona horària no vàlida: {timezone}",
  uploadedBy: "{cleanTitle} — Penjat per {title}.",
  commentExceedsTheLevelCharacterLimit: "El comentari supera el límit de caràcters del nivell {realLevel} ({cleanCount}/{maxChars} caràcters). Augmenteu el nivell d'EXP per a comentaris més llargs.",
  multiPartSeriesParts: "Sèrie en diverses parts ({partDocsCount} parts)",
  endTimeSExceedsVideoDuration: "L'hora de finalització ({value1} s) supera la durada del vídeo ({value2} s).",
  timeRangeOverlapsWithOtherCard: "L'interval de temps se solapa amb {overlappingCount} targeta(es) més ({value2}).",
  viewAllDetails: "Mostra tots els {totalCount} detalls",
  playingAllVideos: "S'estan reproduint tots ({displayedVideosCount} vídeos)",
  videoDownloadedPToOfflineCollection: "S'ha baixat el vídeo ({effectivePx}p) a la col·lecció fora de línia!",
  m: "{val} M",
  k: "{val} K",
  hrs: "{formatted} h",
  mAgo: "fa {mins} min",
  hAgo: "fa {hrs} h",
  dAgo: "fa {days} d",
  wAgo: "fa {weeks} setm.",
  moAgo: "fa {months} mesos",
  helloEveryoneWelcomeToTheOfficial: "Hola a tothom! Benvinguts a l'espai comunitari oficial de {channelTitle}. Compartiu les vostres idees d'episodis o els vostres temes preferits aquí!",
  seekS: "Cerca -/+ {doubleTapSeekSeconds} s",
  unlocked: "{unlockedCount}/{achievementsCount} desbloquejats",
  all: "Tots ({achievementsCount})",
  unlocked_2: "Desbloquejats ({unlockedCount})",
  unlockedOn: "Desbloquejat el {unlockedDateText}",
  pinToProfileShowcase3: "Fixa a l'aparador del perfil ({showcasedIdsCount}/3)",
  day: "DIA {day}",
  d: "D{day}",
  claimDayReward: "Reclama la recompensa del dia {activeDayNumber}",
  lvDanmaku: "Danmaku de nivell {level}!",
  previewColor: "Previsualitza el color {hex}",
  missions: "{filteredMissionsCount} missions",
  switchedTo_2: "S'ha canviat a {displayName}!",
  switchedToProfile: "S'ha canviat al perfil: {value1}",
  profilesInThisAccount: "Perfils d'aquest compte ({displayName})",
  kuroRecommends: "Kuro recomana: \"{title}\"!",
  kuroMood: "Estat d'ànim de Kuro: {next}",
  activeWatchSessionM: "Sessió de visualització activa: {value1} min",
  pet: "Mascota ({petCount})",
  levelExp: "Nivell {level} EXP",
  enterPinForToUnlock: "Introduïu el PIN de {displayName} per desbloquejar",
  sLoopReadyToSave: "Bucle de {durationSec} s ({extension}) a punt per desar!",
  sMax5s: "{loopDuration} s (màx. 5 s)",
  recordingLoop: "S'està gravant el bucle... {value1} %",
  recordSLoop: "Grava un bucle de {loopDuration} s",
  save: "Desa {extension}",
  sClipIsReadyToShare: "El clip de {spanSec} s ({value2} - {value3}) està a punt per compartir!",
  imageAttached: "Imatge {extBadge} adjunta",
  revealAll: "Mostra-ho tot ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Càpsules del temps programades ({timeCapsulesCount})",
  totalReplies: "Total de {totalReplyCount} respostes",
  contributionSubmittedForCreatorReview: "Contribució de {trackType} ({language}) enviada per a la revisió del creador!",
  votedFor: "S'ha votat per \"{title}\"",
  playReel: "Reprodueix el Reel ({playableClipsCount})",
  clipByLikes: "Clip de {creatorName} • {value2} m'agrada",
  step_2: "Pas {value1}",
  switchedToInstrumentalTrack: "S'ha canviat a la pista instrumental: {label}",
  totalEpisodes: "Total de {episodesCount} episodis",
  bookmarkLabelAt: "Etiqueta de marcador a {value1}",
  selectColor: "Seleccioneu el color {hex}",
  writeMarkdownNoteAtBoldCode: "Escriviu una nota Markdown a {value1}... (**negreta**, `codi`, - llista)",
  qrCodeFor: "Codi QR per a {title}",
  by: "de {creatorName}",
  showingInfoAt: "S'està mostrant informació a {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} targetes d'informació en aquest vídeo",
  all_2: "Totes ({publishedCardsCount})",
  kFollowers: "{value1} K seguidors",
  resume: "Reprèn {resumeLabel}",
  watched: "{progressPct} % vist",
  importCompletePlaylistsChannels: "Importació completa: +{importedPlaylists} llistes de reproducció, +{res} canals",
  playlistCreated_2: "S'ha creat la llista de reproducció \"{clean}\"!",
  releases: "{dayItemsCount} publicacions • {value2}",
  noScheduledEpisodesFor: "No hi ha episodis programats per a {value1}.",
  frameOwnedBonusCoins: " (Marc propi: +{value1} monedes de bonificació)",
  dayCheckInCoinsExp: "Registre del dia {streakDays}! +{rewardCoins} monedes, +{rewardExp} EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "S'ha reclamat la missió! +{rewardCoins} monedes i +{rewardExp} EXP",
  showcaseUpdated3: "S'ha actualitzat l'aparador ({nextCount}/3)",
  searchResults: "Resultats de cerca: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "S'han trobat {totalCount} resultats (al títol, la descripció, les etiquetes i el nom del canal)",
  rated10: "Valorat amb {score}/10!",
  watchEp: "Mira l'episodi {episodeNumber}",
  yourCurrentRating10: "La vostra valoració actual: {score}/10",
  purchasedWithVirtualCoins: "S'ha comprat \"{name}\" amb monedes virtuals!",
  activated: "S'ha activat \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Col·lecció: {size} / {all} elements",
  streakShieldXArmed: "Escut de ratxa: {freezeReserveCount} x armat",
  activeX: "Actiu x{consumableQty}",
  armedX: "Armat x{consumableQty}",
  buyMoreX: "Compra'n més ({consumableQty} x)",
  loadMoreRemaining_2: "Carrega'n més ({displayedItemsCount} restants)",
  sentStickerX: "S'ha enviat l'adhesiu \"{selectedLabel}\" ({value2} x)",
  ownedX: "En propietat: {itemQty} x",
  active: "Actiu ({badgeTag})",
  useX: "Utilitza ({itemQty} x)",
  youVeWatchedMinutesOfShorts: "Avui heu vist {value1} minuts de Shorts (límit: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Dades mòbils actives · Limitat a {maxResolutionPx} p",
  intervalDEf: "Interval {value1} d • EF {value2}",
  mViews: "{val} M de visualitzacions",
  kViews: "{val} K de visualitzacions",
  views_2: "{n} visualitzacions",
  following_2: "Seguint {title}!",
  unfollowed_2: "S'ha deixat de seguir {title}",
  manage: "Gestiona {title}",
  dailyLimitOfMinReachedMin: "S'ha assolit el límit diari de {dailyLimitMinutes} min ({todayMinutes} min avui). Penseu a fer una pausa curta.",
  playbackPreferencesRememberedFor: "S'han recordat les preferències de reproducció per a {channelName}",
  remotePlaybackReadyTapBelowTo: "Reproducció remota a punt ({value1}). Toqueu a sota per triar una pantalla de destinació.",
  savedOffline: "Desat fora de línia ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} danmaku amb espòiler ocults • Mostra",
  fastReadCps: "Lectura ràpida • {cueCps} c/s",
  skipped: "S'ha omès {label}",
  resumedFrom: "S'ha reprès des de {value1}",
  sleepTimerSetForMin: "Temporitzador de son definit per a {val} min",
  kuroAudioFxProfileSavedWeb: "Kuro Audio FX: {preset} (perfil desat; equalitzador d'àudio web actiu als fluxos locals)",
  kuroAudioFx: "Kuro Audio FX: {preset}",
  subtitles_2: "Subtítols: {value1}",
  aiSubtitles: "Subtítols d'IA: {code}",
  pathMap: "Mapa de ruta ({stepsCount})",
  sendDanmuAt: "Envia un danmu a {value1}...",
  blocked_3: "{authorName} bloquejat",
  muted_2: "{authorName} silenciat",
  clippedByFromOriginalVideo: "retallat per {creatorName} del vídeo original",
  following_3: "Seguint {title}",
  streamingOverCellularPEnableData: "S'està transmetent amb dades mòbils ({maxResolutionPx} p). Activeu l'estalvi de dades a Configuració per estalviar dades mòbils.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} missatges retinguts per a la revisió del moderador (S10-01).",
  by_2: "de {contributorName}",
  reportTrack: "Denuncia la pista {label}",
  allZones: "Totes les zones ({ZONESCount})",
  topZone: "Zona principal de {nameEn}",
  zone: "Zona de {nameEn}",
  seriesInZone: "Sèries a la zona de {nameEn}",
  circlesInZone: "Cercles a la zona de {nameEn}",
  twoStepVerificationPassedWelcomeBack: "S'ha superat la verificació en dos passos. Benvingut de nou, {displayName}!",
  signedInWithGoogleAs: "S'ha iniciat sessió amb Google com a {displayName}!",
  welcomeBackToKurotube: "Benvingut de nou a KuroTube, {displayName}!",
  clipYouMadeFrom: "Clip que heu fet de {videoTitle}",
  favoriteClipFrom: "Clip preferit de {videoTitle}",
  badgeExp: "Insígnia +{rewardExp} EXP",
  totalMemoriesSavedOnKurotube: "Total de {itemsCount} records desats a KuroTube",
  invalidIanaTimeZoneValidExample: "Zona horària IANA no vàlida: \"{nextTz}\". Exemple vàlid: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} de {author}",
  noNewUpdatesForDigest: "No hi ha actualitzacions noves per al resum de {value1} ({periodKey}).",
  updatesFromChannels: "{entriesCount} actualitzacions de {size} canals ({value3}).",
  digestUpdates: "Resum de {value1}: {entriesCount} actualitzacions",
  dHM: "{days} d {hours} h {mins} min",
  hMS: "{hours} h {mins} min {secs} s",
  mS: "{mins} min {secs} s",
  mAgo_2: "fa {diffMin} min",
  hAgo_2: "fa {diffHour} h",
  dAgo_2: "fa {diffDay} d",
  wAgo_2: "fa {diffWeek} setm.",
  moAgo_2: "fa {diffMonth} mesos",
  yAgo: "fa {diffYear} a",
  minsHrs: "{totalMinutes} min ({totalHours} h)",
  daysVideos: "{activeDays} dies • {videosCount} vídeos",
  clipsNotes: "{clipsCreatedCount} clips • {notesSavedCount} notes",
  views_3: "{views} visualitzacions",
  mSubscribers: "{val} M de subscriptors",
  kSubscribers: "{val} K de subscriptors",
  subscribers: "{count} subscriptors",
  formatNotSupportedMedia: "El format \"{name}\" no és compatible. Utilitzeu MP4, WebM, MOV, MKV o M4V.",
  fileZeroBytesMedia: "El fitxer \"{name}\" té 0 bytes o està malmès.",
  fileSizeExceedsLimitMedia: "La mida de \"{name}\" ({size}) supera el límit de pujada de {maxSize}.",
  fileAlreadyInQueueMedia: "El fitxer \"{name}\" amb la mateixa mida ja és a la cua.",
  etaSecondsLeft: "queden {secs} s",
  etaMinsSecs: "{mins} min {secs} s",
  etaHoursMins: "{hours} h {mins} min",
  studyVocabAlreadyExists: "\"{word}\" ja existeix — notes i context actualitzats!",
  studyVocabSaved: "\"{word}\" desat a Vocabulari i targetes!",
};

export const caPhrases = {
  navigation: {
    msg_1Champion: "Campió núm. 1",
    msg_12ZoneCategories: "12 categories de zona",
    adminDashboard: "Tauler d'administració",
    adminPanel: "Tauler d'administració",
    adminPanelUpload: "Tauler d'administració i pujada",
    allCircles: "Tots els cercles →",
    allSeries: "Totes les sèries →",
    allZones: "Totes les zones",
    antiCheatVerifiedRespectsPrivacyOpt: "Verificació anti-trampes i respecte de la configuració de privacitat.",
    backFromSearch: "Torna de la cerca",
    bedtimeMode: "Mode d'hora d'anar a dormir",
    bottomNavigationError: "Error de la navegació inferior",
    channelProfile: "Canal i perfil",
    closeIncognitoInfo: "Tanca la informació d'incògnit",
    creatorStudio: "Estudi del creador",
    creatorsLikes: "Creadors (M'agrada)",
    creatorsViews: "Creadors (Visualitzacions)",
    demoSeederModerationBanners: "Sembra de demostració, moderació i bàners",
    drawerMenuError: "Error del menú lateral",
    exitIncognitoMode: "Surt del mode d'incògnit",
    exitedIncognitoMode: "S'ha sortit del mode d'incògnit",
    explore: "Explora",
    explore12CuratedContentCategoriesTop: "Exploreu 12 categories de contingut seleccionades i les principals classificacions.",
    failedToLoadPage: "No s'ha pogut carregar la pàgina",
    gamificationOverlayError: "Error de la capa de gamificació",
    guest: "Convidat",
    guestMode: "Mode de convidat",
    headerError: "Error de la capçalera",
    incognito: "Incògnit",
    incognitoModeActive: "Mode d'incògnit actiu",
    incognitoModeStatus: "Estat del mode d'incògnit",
    introSplashError: "Error de la pantalla d'inici",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, música i vídeo creatiu",
    kurotubeHome: "Inici de KuroTube",
    leaderboard: "Classificació",
    localDataEmailInspector: "Inspector de dades locals i correu",
    mainNavigation: "Navegació principal",
    manageVideosBranding: "Gestioneu vídeos i imatge de marca",
    memories: "Records",
    messages: "Missatges",
    miniplayerError: "Error del minireproductor",
    monthly: "Mensual",
    mostCommented: "Els més comentats",
    multiAccountKidsProfile: "Diversos comptes i perfil infantil",
    myNotes: "Les meves notes",
    navigationDrawer: "Calidoscopi de navegació",
    noVerifiedLeaderboardEntriesForThis: "Encara no hi ha entrades verificades a la classificació per a aquest filtre.",
    noVideosAvailableToRankIn: "Encara no hi ha vídeos disponibles per classificar en aquesta categoria.",
    noVideosFoundInThisSub: "Encara no s'han trobat vídeos en aquesta subcategoria.",
    openMessages: "Obre els missatges",
    openNavigationDrawer: "Obre el calidoscopi de navegació",
    openNotifications: "Obre les notificacions",
    openZone: "Obre la zona",
    privacySettings: "Configuració de privacitat",
    profile: "Perfil",
    rankings: "Classificacions",
    releaseSchedule: "Calendari de publicació",
    removeHistory: "Suprimeix l'historial",
    searchHistory: "Historial de cerca",
    searchSuggestions: "Suggeriments de cerca",
    skipToMainContent: "Salta al contingut principal",
    subCategories: "subcategories",
    switchText: "Canvia",
    system: "Sistema",
    timeManagement: "Gestió del temps",
    topVideos: "Vídeos principals",
    topZoneSeries: "Sèries de zona principals",
    trackContributions: "Fes el seguiment de les contribucions",
    trackTopScoringVideosAcrossAll: "Fes el seguiment dels vídeos amb més puntuació a les 12 zones",
    trendingSearches: "Cerques en tendència",
    uploadAiSubtitlesAnalytics: "Pujada, subtítols d'IA i analítica",
    userProfileMenu: "Menú del perfil d'usuari",
    videosFound: "vídeos trobats",
    viewHub: "Mostra el centre",
    viewWeeklyTopRankings: "Mostra les classificacions setmanals principals",
    viewersExp: "Espectadors (EXP)",
    youHaveSignedOutOfYour: "Heu tancat la sessió del vostre compte.",
    yourCollection: "La vostra col·lecció",
    zonesRankings: "Zones i classificacions",
  },
  settings: {
    current: "(Actual)",
    msg_2faSessionsPin: "2FA, sessions, PIN",
    msg_48DigitPin: "PIN de 4–8 dígits",
    msg_5BandCustomEqualizerDb: "Equalitzador personalitzat de 5 bandes (dB)",
    msg_6DigitCode: "Codi de 6 dígits",
    msg_7Days: "7 dies",
    msg_7DayWatchActivity: "Activitat de visualització de 7 dies",
    aboutAiDubbing: "Sobre el doblatge d'IA",
    aboutAiTranslation: "Sobre la traducció d'IA",
    aboutKurotube: "Sobre KuroTube",
    accentColor: "Color d'accent",
    accessibility: "Accessibilitat",
    accessibilityPlayer: "Reproductor accessible",
    accountSubProfiles: "Compte i subperfils",
    accountWellbeing: "Compte i benestar",
    accountDataExported: "S'han exportat les dades del compte",
    accountSecurity: "Seguretat del compte",
    accountSecurityNotification: "Notificació de seguretat del compte",
    accountUnblocked: "S'ha desbloquejat el compte",
    activeDaysVideos: "DIES ACTIUS I VÍDEOS",
    activeMode: "Mode actiu:",
    activityOnMyChannel: "Activitat al meu canal",
    activityOnMyComments: "Activitat als meus comentaris",
    add: "Afegeix",
    addAShortBio: "Afegeix una biografia curta...",
    addBlockedKeyword: "Afegeix una paraula clau bloquejada...",
    addPasskey: "Afegeix una clau d'accés",
    addToVault: "Afegeix a la caixa forta",
    admin: "Administració",
    advancedSettings: "Configuració avançada",
    advancedSettingsHdrFps: "Configuració avançada (HDR i FPS)",
    after10Seconds: "Després de 10 segons",
    after30Seconds: "Després de 30 segons",
    after5Seconds: "Després de 5 segons",
    afterAddingMessagesContainingBlockedWords: "Després d'afegir-les, ja no s'acceptaran missatges amb paraules bloquejades",
    afterEnablingMessagesFromNonFollowers: "Després d'activar-ho, els missatges de no seguidors es desaran a la carpeta de missatges de no seguidors",
    afterEnablingOnlyReceivePrivateMessages: "Després d'activar-ho, només rebreu missatges privats, danmu i comentaris d'usuaris seguits, i ja no rebreu mencions @.",
    afterTurningOffTheAppHomepage: "Després de desactivar-ho, la pàgina d'inici de l'aplicació ja no mostrarà recordatoris numèrics.",
    aiTranslation: "Traducció d'IA",
    all: "Tots",
    allBlockedAccountsUnblocked: "S'han desbloquejat tots els comptes bloquejats",
    allNotes: "Totes les notes",
    allOfflineDownloadsDeleted: "S'han suprimit totes les baixades fora de línia.",
    allResolutions: "Totes les resolucions",
    allVideosAreAlreadyInThe: "Tots els vídeos ja són a la caixa forta.",
    allowTimelineReactionsAndStickerResponses: "Permet reaccions a la línia de temps i respostes amb adhesius als vostres comentaris",
    alwaysAutoPlay: "Reprodueix sempre automàticament",
    alwaysShowCaptionsWhenAvailable: "Mostra sempre els subtítols quan estiguin disponibles",
    alwaysTranslatePosts: "Tradueix sempre les publicacions",
    alwaysZoomSoThatVideosFill: "Amplia sempre perquè els vídeos omplin la pantalla en pantalla completa",
    animeDramaUpdateReminders: "Recordatoris d'actualització d'anime/drama",
    antiHarassmentInteraction: "Antiassetjament i interacció",
    appSharingPreferences: "Preferències d'aplicació i compartició",
    appLanguage: "Idioma de l'aplicació",
    appLockPin: "PIN de bloqueig de l'aplicació",
    appLockPinSaved: "S'ha desat el PIN de bloqueig de l'aplicació",
    appearanceThemeStudio: "Aparença i estudi de temes",
    appliesToDoubleTapLeftRight: "S'aplica als gestos de doble toc esquerra/dreta i a les fletxes de cerca del teclat (5–60 segons).",
    applyForCertification: "Sol·licita la certificació",
    asc: "Asc",
    aspectRatio: "Relació d'aspecte",
    attachDiagnosticLogSummary: "Adjunta el resum del registre de diagnòstic",
    attachScreenshot: "Adjunta una captura de pantalla",
    attachedScreenshotPreview: "Vista prèvia de la captura adjunta",
    audioSoundEffects: "Àudio i efectes de so",
    audioDescription: "Audiodescripció",
    audioMode: "Mode d'àudio",
    audioQuality: "Qualitat d'àudio",
    audioOnlyBandwidthMode: "Mode d'amplada de banda només àudio",
    auditEntries: "Entrades d'auditoria",
    autoHighQualityOnWiFi: "Automàtic (alta qualitat amb Wi-Fi, normal amb dades mòbils)",
    autoFpsWatchdogGuard: "Guàrdia automàtica de FPS",
    autoFixContrast: "Correcció automàtica del contrast",
    autoFullscreenOnVideoPage: "Pantalla completa automàtica a la pàgina del vídeo",
    autoFullscreenPlaybackOnVideoPage: "Reproducció automàtica en pantalla completa a la pàgina del vídeo",
    autoPlayNext: "Reprodueix automàticament el següent",
    autoPlayOnVideoPage: "Reproducció automàtica a la pàgina del vídeo",
    autoPlaySingleColumnVideosIn: "Reprodueix automàticament vídeos d'una sola columna a les pàgines dinàmiques/d'activitat",
    autoPlayUnderMobileData: "Reproducció automàtica amb dades mòbils",
    autoPrepareInstallationPackagesOnWi: "Prepara automàticament els paquets d'instal·lació amb Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Ajusta automàticament la configuració per estalviar dades mòbils",
    automaticallyOpensAMiniWindowWhen: "Obre automàticament una minifinestra quan sortiu de l'aplicació per continuar reproduint vídeos/emissions en directe",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Tradueix automàticament els títols, les descripcions i les publicacions dels vídeos a l'idioma de l'aplicació triat, quan sigui compatible.",
    autoplayNextVideo: "Reprodueix automàticament el vídeo següent",
    autoplaySettings: "Configuració de reproducció automàtica",
    availableStorage: "Emmagatzematge disponible",
    availableStorageUsed: "Emmagatzematge disponible utilitzat",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "S'ha retallat i actualitzat l'avatar",
    avatarRemoved: "S'ha suprimit l'avatar",
    back: "Enrere",
    backToHelpPolicy: "Torna a Ajuda i política",
    backToResolution: "Torna a la resolució",
    backToSettings: "Torna a la configuració",
    backToSettings_2: "Torna a Configuració",
    backgroundPlay: "Reproducció en segon pla",
    backgroundPlayback: "Reproducció en segon pla",
    backspace: "Retrocés",
    bedtimeModeDimUiPauseAutoplay: "Mode d'hora d'anar a dormir (interfície atenuada i pausa de la reproducció automàtica)",
    bedtimeScheduleSaved: "S'ha desat l'horari d'anar a dormir",
    bedtimeSnoozedFor10Minutes: "Hora d'anar a dormir posposada 10 minuts",
    bilingualSubtitles: "Subtítols bilingües",
    bio: "Biografia",
    bioSaved: "S'ha desat la biografia",
    blocked: "Bloquejat",
    blocklist: "Llista de bloqueig",
    blueYellowFilter: "Filtre blau/groc",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Difumina automàticament els espòilers d'episodis i les filtracions d'argument als danmaku.",
    breakTimeLimits: "Pauses i límits de temps",
    breakReminderInterval: "Interval del recordatori de pausa",
    breakReminderUpdated: "S'ha actualitzat el recordatori de pausa",
    buildLoyaltyPointsDuringBroadcastsTo: "Acumuleu punts de fidelitat durant les emissions per pujar al tauler de seguidors del canal i mostrar insígnies de nivell. Si ho desactiveu, s'amaguen la vostra posició i les insígnies desbloquejades.",
    bypassesDnd: "Omet el mode No molesteu",
    cacheDownloads: "Memòria cau i baixades",
    cancel: "Cancel·la",
    canvasIsUnavailable: "El llenç no està disponible.",
    captionFileContentIsEmpty: "El contingut del fitxer de subtítols és buit.",
    captionFontSize: "Mida de la lletra dels subtítols",
    capture: "Captura",
    castExternalPlayback: "Emissió i reproducció externa",
    castToTvExternalDisplay: "Ememet a TV / pantalla externa",
    category: "Categoria",
    centerOfImage: "Centre de la imatge",
    certificationRequestSubmittedForReview: "S'ha enviat la sol·licitud de certificació per a revisió.",
    changePassword: "Canvia la contrasenya",
    channel: "Canal",
    channelSettings: "Configuració del canal",
    charging: "Carregant",
    chartRange: "Interval del gràfic",
    chatMessages: "Missatges de xat",
    checkForUpdates: "Cerca actualitzacions",
    checkingAppLockStatus: "S'està comprovant l'estat del bloqueig de l'aplicació...",
    chooseDemoDubbingEmbeddedAudioTrack: "Trieu el doblatge de demostració (pista d'àudio incrustada) o el doblatge d'IA (veu traduïda en directe). Les seleccions de doblatge mai no alteren la configuració de subtítols.",
    choosePhoto: "Trieu una foto",
    clearCache: "Esborra la memòria cau",
    clearStorageSpace: "Allibera espai d'emmagatzematge",
    clip: "Clip",
    clipboardAutoJump: "Salt automàtic del porta-retalls",
    clipsNotes: "CLIPS I NOTES",
    close: "Tanca",
    closeOpenModalOrMenu: "Tanca el modal o el menú obert",
    collapseUnfollowedUserMessages: "Redueix els missatges d'usuaris no seguits",
    collectSteadyAccountExpBonusesWhile: "Recolliu bonificacions constants d'EXP del compte mentre escolteu emissions actives de KuroTube.",
    colorBookmarks: "Marcadors de color",
    colorFilters: "Filtres de color",
    colorTheme: "Tema de color",
    comment: "Comentari",
    communityChaptersSkip: "Capítols comunitaris i omissió",
    communityGuidelines: "Normes de la comunitat",
    compact: "Compacte",
    completedKurotubeProfileNickname: "Perfil i sobrenom de KuroTube completats",
    confirm: "Confirma",
    confirmDateOfBirth: "Confirma la data de naixement",
    contactEmailOptional: "Correu de contacte (opcional)",
    contacts: "Contactes",
    contentRecommendation: "Recomanació de contingut",
    continueAudioWhenSwitchingTabsMinimizing: "Continua l'àudio en canviar de pestanya o minimitzar",
    continuePlayingVideoAudioWhenThe: "Continua reproduint l'àudio del vídeo quan la pantalla està bloquejada o l'aplicació està en segon pla",
    continuousCare: "Atenció contínua",
    copied: "Copiat",
    copyLink: "Copia l'enllaç",
    copyLinkForExternalPlayer: "Copia l'enllaç per a un reproductor extern",
    copyVideoLink: "Copia l'enllaç del vídeo",
    cornerCompanionBuddy: "Company de cantonada",
    couldNotAccessClipboard: "No s'ha pogut accedir al porta-retalls.",
    couldNotCheckUpdatesRightNow: "Ara mateix no s'ha pogut cercar actualitzacions.",
    creator: "Creador",
    creatorAssistant: "Assistent del creador",
    cropProfileAvatar: "Retalla l'avatar del perfil",
    currentPassword: "Contrasenya actual",
    currentlyActive: "Actualment actiu",
    custom: "Personalitzat",
    customMinutes: "minuts personalitzats",
    customMinutes1600: "Minuts personalitzats (1–600):",
    customSpeed: "Velocitat personalitzada",
    custom_2: "Personalitzat:",
    customizePlaybackKeysAnytimeUnderSettings: "Personalitzeu les tecles de reproducció en qualsevol moment a Configuració → Reproducció → Reproductor.",
    customizeQuietSoundsWindow: "Personalitza la finestra de sons tranquils",
    customizeScheduledDigestTime: "Personalitza l'hora del resum programat",
    dailyDeliveryTime: "Hora de lliurament diari",
    dailyLimit: "Límit diari",
    dailyLimitDuration: "Durada del límit diari",
    dailyLimitSettingsSaved: "S'ha desat la configuració del límit diari",
    dailyWatchLimit: "Límit diari de visualització",
    danmakuOpacity: "Opacitat del danmaku",
    danmuQuickSelectFeature: "Funció de selecció ràpida de danmu",
    danmuSettings: "Configuració de danmu",
    danmuToggleStatusChangesWillSync: "Els canvis d'estat del danmu se sincronitzaran a tots els vídeos d'aquest dispositiu",
    dataMonitoringControl: "Supervisió i control de dades",
    dataSavingMode: "Mode d'estalvi de dades",
    dateOfBirth: "Data de naixement",
    dateOfBirthUpdated: "S'ha actualitzat la data de naixement",
    day: "Dia",
    defaultImageQuality: "Qualitat d'imatge per defecte",
    defaultKidsProfileRatingLimit: "Límit de classificació per defecte del perfil infantil",
    defaultPipSize: "Mida per defecte de PiP",
    defaultPlaybackSpeed: "Velocitat de reproducció per defecte",
    defaultSettings: "Configuració per defecte",
    deleteAllDownloads: "Suprimeix totes les baixades",
    deleteAllDownloads_2: "Voleu suprimir totes les baixades?",
    deleteNote: "Suprimeix la nota",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Descriviu què ha passat o què suggeriu...",
    details: "Detalls",
    deuteranopiaGreenWeak: "Deuteranopia (debilitat per al verd)",
    deviceLabel: "Etiqueta del dispositiu",
    deviceNotificationSettings: "Configuració de notificacions del dispositiu",
    diagnosticSnapshotCopiedToClipboard: "S'ha copiat la instantània de diagnòstic al porta-retalls.",
    digest: "Resum",
    digestGenerated: "S'ha generat el resum",
    digitalWellbeing: "Benestar digital",
    directMessageReadReceipts: "Confirmacions de lectura de missatges directes",
    directMessageSmartFilter: "Filtre intel·ligent de missatges directes",
    disable: "Desactiva",
    disableSoundsVibrations: "Desactiva els sons i les vibracions",
    disableTotp: "Desactiva TOTP",
    disabled: "Desactivat",
    dismiss: "Descarta",
    dismissNotification: "Descarta la notificació",
    display: "Pantalla",
    displayAccessibilityControlsInThePlayer: "Mostra els controls d'accessibilitat al reproductor",
    displayArea: "Àrea de visualització",
    displayQuickMediaPlaybackStatusIn: "Mostra l'estat ràpid de reproducció multimèdia a la barra de notificacions.",
    doNotDisturb: "No molesteu",
    doNotRemind: "No ho recordis",
    done: "Fet",
    doubleClickThePipToAdjust: "Feu doble clic al PiP per ajustar-ne la mida",
    doubleTapToSeek: "Doble toc per cercar",
    download: "Baixa",
    downloadHelp: "Ajuda de baixada",
    downloadOverWiFiOnly: "Baixa només amb Wi-Fi",
    downloadQuality: "Qualitat de baixada",
    downloadVideosToSdCard: "Baixa vídeos a la targeta SD",
    dynamicRangeSdrHdr: "Interval dinàmic (SDR / HDR)",
    editPlayer: "Edita el reproductor",
    editShortcuts: "Edita les dreceres",
    eligibilityChecklist: "Llista de comprovació d'elegibilitat",
    enableAppLockPinFirst: "Activeu primer el PIN de bloqueig de l'aplicació",
    enableBedtimeSchedule: "Activa l'horari d'anar a dormir",
    enableBreakReminder: "Activa el recordatori de pausa",
    enableClickableSubtitlesForFeedback: "Activa els subtítols clicables per a comentaris",
    enableDailyLimit: "Activa el límit diari",
    enableDanmu: "Activa el danmu",
    enableEnhancedSecurity: "Activa la seguretat millorada",
    enableGyroscopeRotation: "Activa la rotació amb giroscopi",
    enableHttpsPlayback: "Activa la reproducció HTTPS",
    enableKeywordFilter: "Activa el filtre de paraules clau",
    enableLiveDanmakuByDefault: "Activa el danmaku en directe per defecte",
    enableToMoveSubtitles: "Activa per moure els subtítols",
    enableWebPush: "Activa les notificacions web",
    enabled: "Activat",
    endOfEpisode: "Fi de l'episodi",
    endOfEps: "Fi dels episodis",
    endTime: "Hora de finalització",
    endTimeHhMm: "Hora de finalització (HH:MM)",
    enhancedStageWidthClarity: "Amplada i claredat d'escenari millorades",
    enterAppLockPin: "Introduïu el PIN de bloqueig de l'aplicació",
    enterParentalAppLockPin: "Introduïu el PIN parental / de bloqueig de l'aplicació",
    enterYourAppLockPin: "Introduïu el vostre PIN de bloqueig de l'aplicació...",
    episodes: "Episodis",
    equalizerPreset: "Predefinició d'equalitzador",
    error: "Error",
    everyone: "Tothom",
    exportJson: "Exporta JSON",
    exportOpml: "Exporta OPML",
    externalAutoPip: "PiP automàtic extern",
    eyeProtectionMode: "Mode de protecció ocular",
    failedProcessingAvatarImage: "No s'ha pogut processar la imatge de l'avatar.",
    failedSubmittingFeedback: "No s'ha pogut enviar els comentaris.",
    failedToGenerateKurowrappedCard: "No s'ha pogut generar la targeta KuroWrapped.",
    failedToVerifyPin: "No s'ha pogut verificar el PIN.",
    fast: "Ràpid",
    favoriteCreators: "CREADORS PREFERITS",
    feedbackCategory: "Categoria de comentaris",
    feedbackSavedAdminsCanReviewIt: "S'han desat els comentaris! Els administradors els poden revisar al Tauler d'administració.",
    female: "Dona",
    fill: "Omple",
    filterHoldSuspiciousMessages: "Filtra i retén els missatges sospitosos",
    filterBlockedUsers: "Filtra els usuaris bloquejats",
    filterBlockedUsers_2: "Filtra els usuaris bloquejats...",
    filterOpenSourceLicenses: "Filtra les llicències de codi obert",
    filterPackages: "Filtra els paquets...",
    findAnswersToYourQuestionsAbout: "Trobeu respostes a les vostres preguntes sobre la baixada de vídeos",
    fineTuneSpeed01x80x: "Ajust fi de la velocitat (0,1x–8,0x)",
    fit: "Ajusta",
    focusedMidRangeDialogueClarity: "Claredat de diàleg de gamma mitjana enfocada",
    followed: "Seguit",
    followedUsers: "Usuaris seguits",
    followingNotifications: "Notificacions de seguiment",
    fontSize: "Mida de la lletra",
    forColorBlindness: "Per a daltonisme",
    forConsistentSecurityPrivateVaultShares: "Per a una seguretat coherent, la caixa forta privada comparteix el PIN de bloqueig de l'aplicació; no hi ha cap PIN separat. Activeu el PIN de bloqueig de l'aplicació a Configuració del compte i seguretat abans d'obrir la caixa forta.",
    frameRateFps: "Velocitat de fotogrames (FPS)",
    free: "gratuït",
    full: "Complet",
    fullShareTimestampQrEmbed: "Compartició completa, QR de marca de temps i incrustació",
    gender: "Gènere",
    generateDigestNow: "Genera el resum ara",
    gotIt: "Entesos",
    grayscale: "Escala de grisos",
    greenRedFilter: "Filtre verd/vermell",
    half: "Meitat",
    helpCenterFaq: "Centre d'ajuda (PMF)",
    hideGuide: "Amaga la guia \"?\"",
    hideFineTune01x80x: "Amaga l'ajust fi (0,1x–8,0x)",
    hidePlayerControls: "Amaga els controls del reproductor",
    high: "Alta",
    historyAutoDelete: "Supressió automàtica de l'historial",
    homepageAutoPlay: "Reproducció automàtica a la pàgina d'inici",
    horizontal: "Horitzontal",
    ignore: "Ignora",
    imageWatermarkSettings: "Configuració de marca d'aigua d'imatge",
    importOpml: "Importa OPML",
    inReview: "En revisió",
    inAppMini: "Mini dins l'aplicació",
    inAppNotificationBanner: "Bàner de notificació dins l'aplicació",
    inAppTopBannerReminders: "Recordatoris al bàner superior dins l'aplicació",
    inPlayerShortcutCheatSheet: "Full de trucs de dreceres dins el reproductor",
    incognitoActive: "Incògnit actiu",
    incognitoBrowsingMode: "Mode de navegació d'incògnit",
    incorrectAppLockPin: "PIN de bloqueig de l'aplicació incorrecte.",
    incorrectPinOrDoesNotMatch: "PIN incorrecte o no coincideix amb el bloqueig de l'aplicació.",
    incorrectPin: "PIN incorrecte.",
    informationCenter: "Centre d'informació",
    installKurotubeApp: "Instal·la l'aplicació KuroTube",
    interactionNotification: "Notificació d'interacció",
    interactionNotifications: "Notificacions d'interacció",
    internalAutoPip: "PiP automàtic intern",
    invalidCode: "Codi no vàlid",
    invalidDate: "Data no vàlida",
    ipLocationDisplay: "Visualització de la ubicació IP",
    issueDescription: "Descripció del problema",
    keepEnabled: "Mantenir activat",
    keepLikedVideosPrivate: "Mantingues privats els vídeos que t'agraden",
    keepSavedPlaylistsPrivate: "Mantingues privades les llistes de reproducció desades",
    keepSubscriptionsPrivate: "Mantingues privades les subscripcions",
    keyboardShortcuts: "Dreceres de teclat",
    kidsProfileWeeklyReport: "Informe setmanal del perfil infantil",
    kurotubeRealStatsNoDemoData: "KuroTube • Estadístiques reals (sense dades de demostració)",
    kurotubeCertification: "Certificació KuroTube",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "La certificació KuroTube confirma creadors autèntics, canals originals i socis de confiança.",
    kurotubeLinkDetected: "S'ha detectat un enllaç de KuroTube",
    kurotubeLocked: "KuroTube bloquejat",
    kurotubeViewer: "Visor de KuroTube",
    language: "Idioma",
    large: "Gran",
    largeSubtitles: "Subtítols grans",
    last7Days: "Darrers 7 dies",
    layoutDensity: "Densitat del disseny",
    legalHelpAppInfo: "Informació legal, d'ajuda i de l'aplicació",
    like: "M'agrada",
    likes: "M'agrada",
    listLoop: "Bucle de llista",
    liveChat: "Xat en directe",
    liveGiftStickerHighlights: "Regals en directe i adhesius destacats",
    liveSensorActive: "Sensor en directe actiu",
    liveWatchExpBonus: "Bonificació d'EXP per visualització en directe",
    loadingYourSavedPreferences: "S'estan carregant les vostres preferències desades...",
    lock: "Bloqueja",
    lockNow: "Bloqueja ara",
    longPressToSpeedUp: "Mantén premut per accelerar",
    loopPlayback: "Reproducció en bucle",
    low: "Baixa",
    male: "Home",
    manageNotificationDeliveryForEachSubscribed: "Gestioneu el lliurament de notificacions per a cada canal subscrit.",
    manageSubProfilesAccount: "Gestiona els subperfils i el compte",
    manualBedtimeModeTurnedOff: "S'ha desactivat el mode manual d'hora d'anar a dormir",
    markerColor: "Color del marcador:",
    masterSwitchForReceivingNotifications: "Interruptor principal per rebre notificacions",
    maxAvatarSizeIs5Mb: "La mida màxima de l'avatar és de 5 MB.",
    medium: "Mitjana",
    mentions: "Mencions",
    messageBlocklistKeywords: "Paraules clau de la llista de bloqueig de missatges",
    messageReceptionSettings: "Configuració de recepció de missatges",
    min: "min",
    minDay: "min/dia",
    minutes: "minuts",
    minutes_2: "Minuts",
    mirrorFlip: "Inversió mirall",
    mobileDataUsageReminder: "Recordatori d'ús de dades mòbils",
    morePlaybackSettings: "Més configuració de reproducció",
    motionAnimations: "Moviment i animacions",
    motionActive: "Moviment actiu",
    mutedPlaybackInFeedsOverWi: "Reproducció silenciada als canals només amb Wi-Fi",
    never: "Mai",
    neverMind: "No importa",
    newBadges: "Insígnies noves",
    newFollowers: "Nous seguidors",
    newPasswordMin8Chars: "Contrasenya nova (mín. 8 caràcters)",
    newVersionAvailable: "Hi ha una versió nova disponible",
    nickname: "Sobrenom",
    nicknameMustBe224Characters: "El sobrenom ha de tenir entre 2 i 24 caràcters.",
    nicknameSaved: "S'ha desat el sobrenom",
    no: "No",
    noAdditionalPlaylistsAvailable: "No hi ha llistes de reproducció addicionals disponibles.",
    noBlockedAccountsYet: "Encara no hi ha comptes bloquejats.",
    noKidsProfileConfiguredYetCreate: "Encara no hi ha cap perfil infantil configurat. Creeu un subperfil infantil a la pàgina de perfil per supervisar els informes setmanals específics per a infants.",
    noLoop: "Sense bucle",
    noMatchingSettingsFound: "No s'ha trobat cap configuració coincident.",
    noNotesOrBookmarksSavedYet: "Encara no hi ha notes ni marcadors desats.",
    noPlaylistsInsidePrivateVaultYet: "Encara no hi ha llistes de reproducció dins la caixa forta privada.",
    noRealActivityYet: "Encara no hi ha activitat real",
    noValidWebvttSrtTimestampCues: "No s'han trobat indicacions de marca de temps WebVTT/SRT vàlides (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Encara no hi ha vídeos dins la caixa forta privada.",
    nonBinary: "No binari",
    normal: "Normal",
    normalLessDataFasterLoading: "Normal (menys dades, càrrega més ràpida)",
    notInterested: "No m'interessa",
    notesMarkdown: "Notes (Markdown)",
    notesBookmarks: "Notes i marcadors",
    notifications: "Notificacions",
    notifyMeAboutActivityFromThe: "Avisa'm de l'activitat dels canals als quals estic subscrit",
    notifyMeAboutCommentsAndOther: "Avisa'm dels comentaris i altres activitats al meu canal o vídeos",
    notifyMeAboutRepliesLikesAnd: "Avisa'm de respostes, m'agrada i altres activitats als meus comentaris, i de l'activitat a les meves publicacions en altres canals",
    notifyMeOfNewProductUpdates: "Avisa'm de les actualitzacions i anuncis de productes nous",
    notifyMeOfPromotionalContentAnd: "Avisa'm de contingut promocional i ofertes, com ara avantatges només per a membres",
    notifyMeOfSuggestedPostsFor: "Avisa'm de les publicacions suggerides per al meu canal",
    notifyMeOfVideosIMight: "Avisa'm de vídeos que em puguin agradar segons el que miro",
    notifyMeWhenIReceiveA: "Avisa'm quan rebi una insígnia nova",
    notifyMeWhenOthersMentionMy: "Avisa'm quan altres mencionin el meu canal",
    notifyMeWhenOthersShareRemix: "Avisa'm quan altres comparteixin, remesclin o responguin al meu contingut als seus canals",
    notifyMeWithRecommendedTrendsAnd: "Avisa'm amb tendències recomanades i maneres de crear",
    nowPlaying: "S'està reproduint",
    off: "Desactivat",
    offerAQuickPromptToOpen: "Ofereix un avís ràpid per obrir els enllaços de vídeo de KuroTube detectats al porta-retalls.",
    offlineStorage: "Emmagatzematge fora de línia",
    onAndroidThisActionLaunchesOs: "A Android, aquesta acció obre directament la configuració de notificacions de l'aplicació del sistema operatiu. En un navegador web, sol·liciteu el permís a sota o utilitzeu la configuració del lloc.",
    onVaultItemsAreHiddenFrom: "Activat: els elements de la caixa forta s'amaguen d'Inici, Cerca, Historial, Llistes de reproducció, Índex de subtítols i Minireproductor.",
    onceEnabledYourCommentsAndReplies: "Un cop activat, els vostres comentaris i respostes a la secció de comentaris mostraran la vostra ubicació IP",
    oneClickAntiHarassment: "Antiassetjament d'un sol clic",
    ongoingSafeguarding: "Protecció contínua",
    onlyDownloadOverWiFiAnd: "Baixa només amb Wi-Fi i dades mòbils sense restriccions",
    opacity: "Opacitat",
    open: "Obre",
    openCreatorStudio: "Obre l'Estudi del creador",
    openKeyboardShortcuts: "Obre les dreceres de teclat",
    openKidsWeeklyReportWellbeing: "Obre l'informe setmanal infantil i el benestar",
    openPrivateVault: "Obre la caixa forta privada",
    openStudyModeBilingualAudioSubs: "Obre el mode d'estudi (àudio/subtítols bilingües)",
    openSourceLicenses: "Llicències de codi obert",
    opensAMiniWindowWhenNavigating: "Obre una minifinestra en navegar a altres pàgines dins l'aplicació per continuar la reproducció del vídeo",
    opmlImported: "S'ha importat l'OPML",
    optOutOfPublicLeaderboards: "No participis a les classificacions públiques",
    originalBalancedAudioOutput: "Sortida d'àudio equilibrada original",
    other: "Altres",
    otherNotifications: "Altres notificacions",
    otherSettings: "Altres paràmetres",
    otherSubscriptionScheduledReminders: "Altres recordatoris de subscripció/programats",
    othersReusingMyContent: "Altres reutilitzen el meu contingut",
    parentalControlsKidsMode: "Controls parentals i mode infantil",
    parentalPinProtectionIsEnabledEnter: "La protecció amb PIN parental està activada. Introduïu el vostre PIN per reduir o desactivar els límits de temps.",
    parentalPinRequirementDisabled: "S'ha desactivat el requisit del PIN parental.",
    passkeyAdded: "S'ha afegit la clau d'accés",
    passkeyUnavailable: "La clau d'accés no està disponible.",
    passkeyVerificationCancelled: "S'ha cancel·lat la verificació de la clau d'accés.",
    passkeys: "Claus d'accés",
    passwordChanged: "S'ha canviat la contrasenya",
    pauseLocalWatchSearchHistoryWhile: "Posa en pausa l'historial local de visualització i cerca mentre navegueu",
    performanceEngineDataExportImport: "Motor de rendiment i exportació/importació de dades",
    pictureInPicture: "Imatge dins imatge",
    pictureInPicture_2: "Imatge dins imatge",
    pinProtectionKidsWeeklySummaryAnd: "Protecció amb PIN, resum setmanal infantil i aplicació de l'hora d'anar a dormir",
    pinToDisable: "PIN per desactivar",
    pinchToRotateOrZoom: "Pessiga per girar o ampliar",
    pipPlayback: "Reproducció PiP",
    pipSubtitlesAudio: "PiP, subtítols, àudio",
    playPauseVideo: "Reprodueix / posa en pausa el vídeo",
    playbackFeedback: "Comentaris de reproducció",
    playbackSettings: "Configuració de reproducció",
    playbackSpeed: "Velocitat de reproducció",
    playerDanmaku: "Reproductor i danmaku",
    playerRemappableKeyboardShortcuts: "Dreceres de teclat reassignables del reproductor",
    playlistAddedToPrivateVault: "S'ha afegit la llista de reproducció a la caixa forta privada.",
    playlistRemovedFromVault: "S'ha tret la llista de reproducció de la caixa forta.",
    playlists: "Llistes de reproducció",
    pleaseEnterADetailedMessageMin: "Introduïu un missatge detallat (mín. 8 caràcters).",
    pleaseEnterASubjectMin3: "Introduïu un assumpte (mín. 3 caràcters).",
    pleaseModifyNotificationSettingsForKurotube: "Modifiqueu la configuració de notificacions de KuroTube a Configuració - Notificacions del vostre dispositiu",
    pleaseSelectAJpegPngOr: "Seleccioneu una imatge JPEG, PNG o WebP.",
    postSuggestions: "Suggeriments de publicacions",
    postsWillBeTranslatedIntoYour: "Les publicacions es traduiran a l'idioma seleccionat quan sigui possible.",
    preCacheAppUpdatesAndOffline: "Precarrega les actualitzacions de l'aplicació i els paquets de treball fora de línia només amb Wi-Fi sense mesurament.",
    predictiveFeedPrefetch: "Precàrrega predictiva del canal",
    preferAudioDescriptionTrack: "Prefereix la pista d'audiodescripció",
    preferSdhCaptionsDeafHardOf: "Prefereix subtítols SDH (per a persones sordes o amb dificultats auditives)",
    pressAnytimeInTheVideoPlayer: "Premeu \"?\" en qualsevol moment al reproductor de vídeo per obrir totes les dreceres. Feu clic a qualsevol fila a sota i premeu una tecla nova per reassignar-la (els conflictes s'intercanvien automàticament).",
    pressKey: "Premeu una tecla...",
    privacyVault: "Privacitat i caixa forta",
    privacyPolicy: "Política de privacitat",
    privateMessageNotifications: "Notificacions de missatges privats",
    privateVault: "Caixa forta privada",
    privateVaultIsTiedToYour: "La caixa forta privada està vinculada al vostre compte i protegida pel vostre PIN de bloqueig de l'aplicació.",
    privateVaultLocked: "Caixa forta privada bloquejada.",
    productUpdates: "Actualitzacions de producte",
    profileAvatar: "Avatar del perfil",
    profileLinkCopied: "S'ha copiat l'enllaç del perfil",
    profilePhoto: "Foto de perfil",
    profileQrCode: "Codi QR del perfil",
    promotionalContentAndOfferings: "Contingut promocional i ofertes",
    promotions: "Promocions",
    promptRemotePlaybackDevice: "Demana el dispositiu de reproducció remota",
    protanopiaRedWeak: "Protanopia (debilitat per al vermell)",
    protectAndHideYourSelectedVideos: "Protegiu i amagueu els vídeos i les llistes de reproducció seleccionats",
    qrCodeProfile: "Perfil de codi QR",
    queueFlaggedOrSpammyLiveChat: "Posa en cua els missatges de xat en directe marcats o de correu brossa per a l'aprovació de l'amfitrió abans que apareguin a l'emissió",
    quickHideFromAllFeeds: "Amaga ràpidament de tots els canals",
    quietHoursOn: "Hores tranquil·les: ACTIVADES",
    reactionManagement: "Gestió de reaccions",
    ready: "A punt",
    realTimeActivityPulse1sInterval: "Pols d'activitat en temps real (interval d'1 s)",
    realTimeDeviceScreenSensors: "Sensors de dispositiu i pantalla en temps real",
    receiveNotifications: "Rep notificacions",
    receiveNotificationsForNewFollowers: "Voleu rebre notificacions de nous seguidors?",
    recommendPotentiallyInterestingContent: "Recomana contingut potencialment interessant",
    recommendationsForYou: "Recomanacions per a vós",
    recommendedDownloads: "Baixades recomanades",
    recommendedVideos: "Vídeos recomanats",
    recommendedWaysToCreate: "Maneres recomanades de crear",
    redGreenFilter: "Filtre vermell/verd",
    reduceDownloadQuality: "Redueix la qualitat de baixada",
    reduceSmartDownloadsQuality: "Redueix la qualitat de les baixades intel·ligents",
    reduceVideoQuality: "Redueix la qualitat del vídeo",
    refresh: "Actualitza",
    regenerateRecoveryCodes: "Regenera els codis de recuperació",
    remappablePlayerShortcuts: "Dreceres reassignables del reproductor",
    rememberDanmuToggleStatus: "Recorda l'estat d'activació del danmu",
    rememberPrefsForChannel: "Recorda les preferències del canal",
    remindMeToTakeABreak: "Recorda'm que faci una pausa",
    remindMeWhenItSTime: "Recorda'm quan sigui hora d'anar a dormir",
    reminders: "Recordatoris",
    remindersBedtimeMode: "Recordatoris i mode d'hora d'anar a dormir",
    remove: "Suprimeix",
    replies: "Respostes i @",
    report: "Denuncia",
    reportCommunityAudioTrack: "Denuncia la pista d'àudio comunitària",
    reportCommunitySubtitleTrack: "Denuncia la pista de subtítols comunitària",
    reportThisCommunitySubtitle: "Denuncia aquest subtítol comunitari",
    reportThisCommunityTrack: "Denuncia aquesta pista comunitària",
    requestBrowserNotificationPermission: "Sol·licita el permís de notificacions del navegador",
    requireAppPinForTimeContent: "Requereix el PIN de l'aplicació per a anul·lacions de temps/contingut",
    reset: "Restableix",
    resolution: "Resolució",
    restoreDefaultKeywords: "Restaura les paraules clau per defecte",
    revoke: "Revoca",
    revokeOthers: "Revoca les altres",
    rightBottomOfImage: "Part inferior dreta de la imatge",
    role: "Rol",
    sample: "Mostra",
    save: "Desa",
    saveQr: "Desa el QR",
    saved: "Desat",
    saving: "S'està desant...",
    schedule: "Programa",
    scheduledDigest: "Resum programat",
    screen: "Pantalla",
    screenshotAttached: "S'ha adjuntat la captura de pantalla",
    screenshotMustBe5MbOr: "La captura de pantalla ha de ser de 5 MB o menys.",
    screenshotQuickSharing: "Compartició ràpida de captures",
    scrollSpeed: "Velocitat de desplaçament",
    sdCard: "Targeta SD",
    sdCardStorageUsed: "Emmagatzematge de la targeta SD utilitzat",
    sdhTracksShouldIncludeSoundEffect: "Les pistes SDH han d'incloure etiquetes d'efectes de so [com aquesta] o noms de parlants (NOM:).",
    searchContentUpdateReminder: "Recordatori d'actualització de contingut de cerca",
    searchSettings: "Configuració de cerca",
    searchSettings_2: "Configuració de cerca...",
    seconds: "segons",
    secret: "Secret",
    securityAlertsWarnYouAboutUnrecognized: "Les alertes de seguretat us avisen d'inicis de sessió no reconeguts, canvis de contrasenya i canvis de 2FA fins i tot quan el mode No molesteu està actiu. N'esteu segur?",
    securityCenter: "Centre de seguretat",
    seeOriginal: "Mostra l'original",
    seekDuration: "Durada de la cerca",
    selectFilter: "Seleccioneu un filtre",
    selectQualityForEveryVideo: "Seleccioneu la qualitat per a cada vídeo",
    selfServiceTools: "Eines d'autoservei",
    sendDanmu: "Envia un danmu",
    sending: "S'està enviant...",
    sensorsWatch: "Sensors i rellotge",
    sent: "Enviat",
    series: "Sèries",
    seriesUpdateReminders: "Recordatoris d'actualització de sèries",
    serviceNotifications: "Notificacions de servei",
    session: "Sessió",
    set: "Defineix",
    setAppLockPinInSettings: "Defineix el PIN de bloqueig de l'aplicació a Configuració",
    setHowLongYouCanScroll: "Definiu quant de temps podeu desplaçar-vos pel canal de vídeos Shorts cada dia",
    setPin: "Defineix el PIN",
    setUpTotp2fa: "Configura TOTP 2FA",
    settings: "Configuració",
    settingsCategories: "Categories de configuració",
    settingsCategoryNotFound: "No s'ha trobat la categoria de configuració",
    sfxMasterVolume: "Volum principal d'efectes de so",
    share: "Comparteix",
    shortBookmarkDescriptionOptional: "Descripció curta del marcador (opcional)...",
    shortSummaryOfYourFeedback: "Resum breu dels vostres comentaris",
    shortTermProtection: "Protecció a curt termini",
    shortsFeedLimit: "Límit del canal de Shorts",
    showAQuickShareBarAfter: "Mostra una barra de compartició ràpida després de capturar un fotograma de vídeo dins el reproductor.",
    showHighlightedChatNoticesWhenViewers: "Mostra avisos de xat destacats quan els espectadors assoleixen fites de regals KuroCoin o adhesius animats.",
    showSignLanguagePipOverlayWhen: "Mostra la superposició PiP de llengua de signes quan estigui disponible",
    signIn: "Inicia sessió",
    signInRequired: "Cal iniciar sessió",
    signInToAccount: "Inicia sessió al compte",
    signInToCustomizePerChannel: "Inicieu sessió per personalitzar les alertes de notificació per canal.",
    signInToImportSubscriptionsOr: "Inicieu sessió per importar subscripcions o llistes de reproducció.",
    signInToManage2faPasskeys: "Inicieu sessió per gestionar 2FA, claus d'accés i sessions de dispositiu actives.",
    signInToManageLinkedIdentities: "Inicieu sessió per gestionar identitats vinculades i subperfils.",
    signInToOpenPrivateVault: "Inicieu sessió per obrir la caixa forta privada.",
    signLanguage: "Llengua de signes",
    signOut: "Tanca la sessió",
    signOutAccount: "Tanca la sessió del compte",
    signedInKurotubeAccountInGood: "Compte de KuroTube amb sessió iniciada i en bon estat",
    singleEpisode: "Episodi únic",
    singleColumnVideoAutoplay: "Reproducció automàtica de vídeo d'una sola columna",
    singleTapDanmuToLikeOr: "Un sol toc al danmu per agradar o denunciar",
    sleepReminder: "Recordatori de son",
    sleepTimer: "Temporitzador de son",
    sleepTimerEndedPlaybackPaused: "Ha acabat el temporitzador de son; s'ha posat en pausa la reproducció.",
    slow: "Lent",
    small: "Petit",
    smartDigestQuietHoursWebPush: "Resum intel·ligent, hores tranquil·les i notificacions web",
    snooze10m: "Posposa 10 min",
    social: "Social",
    someFeaturesMayNotDisplayOn: "Algunes funcions poden no mostrar-se a la pantalla a causa de diferents propietats del vídeo",
    source: "Origen",
    speed: "Velocitat",
    spoilerGuard: "Guàrdia d'espòilers",
    startPlaybackWhenEnteringVideoDetails: "Inicia la reproducció en entrar als detalls del vídeo",
    startTime: "Hora d'inici",
    startTimeHhMm: "Hora d'inici (HH:MM)",
    stretch: "Estira",
    subject: "Assumpte",
    submit: "Envia",
    submitEncounteredPlaybackIssuesWeLl: "Envieu els problemes de reproducció trobats; els solucionarem com més aviat millor, miau~",
    subscriptionReservationNotifications: "Notificacions de subscripció/reserva",
    subscriptions: "Subscripcions",
    subscriptionsExportedAsOpml: "S'han exportat les subscripcions com a OPML",
    subtitleAiDubbing: "Subtítols i doblatge d'IA",
    subtitleFeedbackMode: "Mode de comentaris de subtítols",
    subtitleRepositioning: "Reposicionament de subtítols",
    subtitleSettings: "Configuració de subtítols",
    subtitles: "Subtítols",
    subtitlesSdhAccessibilityTracks: "Subtítols, SDH i pistes d'accessibilitat",
    suggestVideosIMightLikeTo: "Suggereix vídeos que em puguin agradar veure a la TV.",
    supporterRanksLevelBadges: "Rangs de seguidors i insígnies de nivell",
    surfaceColor: "Color de superfície",
    switchBetweenHalfFullScreenPlayer: "Canvia entre reproductor de mitja/pantalla completa amb el giroscopi",
    switchProfileVerifyIdentityOrManage: "Canvia de perfil, verifica la identitat o gestiona l'estat del compte",
    takoMascotAnimations: "Animacions de la mascota Tako",
    tapDanmuToLikeCopyEtc: "Toqueu el danmu per agradar, copiar, etc.",
    tapHereToManageNotificationSettings: "Toqueu aquí per gestionar la configuració de notificacions per a cada canal subscrit",
    tappingHomeButtonWhileWatchingContinues: "En prémer el botó Inici mentre mireu, la reproducció continua en un reproductor en miniatura sobre altres aplicacions",
    termsOfService: "Condicions del servei",
    textSizeScaling: "Escala de la mida del text",
    thatNicknameIsAlreadyTaken: "Aquest sobrenom ja està en ús.",
    themeStudioAa451: "Estudi de temes (guàrdia de contrast AA 4,5:1)",
    timer: "Temporitzador",
    today: "Avui",
    todaySScreenWatchTime24: "Temps de pantalla i visualització d'avui (24 hores)",
    toggleCaptions: "Activa/desactiva els subtítols",
    toggleDanmaku: "Activa/desactiva el danmaku",
    toggleDanmu: "Activa/desactiva el danmu",
    toggleFullscreen: "Activa/desactiva la pantalla completa",
    toggleMute: "Activa/desactiva el silenci",
    toggleTheaterMode: "Activa/desactiva el mode teatre",
    top: "Superior",
    topSafeZones: "Zones segures superiors",
    topZones: "ZONES PRINCIPALS",
    totalWatchTimeReal: "TEMPS TOTAL DE VISUALITZACIÓ (REAL)",
    totpCodeToDisable: "Codi TOTP per desactivar",
    totpDisabled: "S'ha desactivat TOTP.",
    totpEnabled: "S'ha activat TOTP!",
    touchTargetSize: "Mida de l'objectiu tàctil",
    translationSubtitles: "Traducció i subtítols",
    triggersKuroMascotBreakSuggestionsDuring: "Activa suggeriments de pausa de la mascota Kuro durant la visualització contínua",
    tritanopiaBlueWeak: "Tritanopia (debilitat per al blau)",
    turnOff: "Desactiva",
    turnOffAccountSecurityNotification: "Voleu desactivar la notificació de seguretat del compte?",
    turnOffBedtimeModeNow: "Desactiva ara el mode d'hora d'anar a dormir",
    twoFingerDoubleTapToToggle: "Doble toc amb dos dits per activar/desactivar el danmu",
    uiSoundEffectsKawaiiSfx: "Efectes de so de la interfície (SFX Kawaii)",
    uidCopied: "S'ha copiat l'UID",
    ultraHd: "Ultra HD",
    unblock: "Desbloqueja",
    unblockAll: "Desbloqueja-ho tot",
    unfollowedUserMessageAlerts: "Alertes de missatges d'usuaris no seguits",
    unlockWithPasskey: "Desbloqueja amb clau d'accés",
    unset: "Sense definir",
    untitledPlaylist: "Llista de reproducció sense títol",
    updatePassword: "Actualitza la contrasenya",
    updateReadyReloadToApply: "Actualització a punt; torneu a carregar per aplicar-la!",
    updateRemindersForFollowedCreators: "Recordatoris d'actualització per a creadors seguits",
    updates: "Actualitzacions",
    uploadAJpegPngOrWebp: "Pugeu una foto JPEG, PNG o WebP (màx. 5 MB). Podeu retallar-la abans de desar-la.",
    uploadOverWiFiOnly: "Puja només amb Wi-Fi",
    uploadServiceNotification: "Notificació del servei de pujada",
    useJpegPngOrWebpScreenshot: "Utilitzeu una captura JPEG, PNG o WebP.",
    useSdCard: "Utilitza la targeta SD",
    used: "utilitzat",
    usedForAgeRestrictedContentVerification: "S'utilitza per a la verificació de contingut amb restricció d'edat.",
    valueAddedServiceNotifications: "Notificacions de serveis de valor afegit",
    vaultQuickHideEnabled: "S'ha activat l'amagat ràpid de la caixa forta",
    vaultWillAutomaticallyRelockWhenYou: "La caixa forta es tornarà a bloquejar automàticament quan sortiu d'aquesta pàgina o canvieu d'aplicació.",
    verificationUnderReview: "Verificació en revisió",
    verified: "Verificat",
    verifiedCreatorAccount: "Compte de creador verificat",
    verify: "Verifica",
    verifyParentalAppLockPin: "Verifica el PIN parental / de bloqueig de l'aplicació",
    verifying: "S'està verificant...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "S'ha afegit el vídeo a la caixa forta privada.",
    videoNotes: "Notes de vídeo",
    videoQualityOnMobileNetworks: "Qualitat de vídeo a xarxes mòbils",
    videoQualityOnWiFi: "Qualitat de vídeo amb Wi-Fi",
    videoRemovedFromVault: "S'ha tret el vídeo de la caixa forta.",
    videoShareCode: "Codi de compartició de vídeo",
    videoSourceDisplaySupportCheck: "Comprovació de compatibilitat de font de vídeo i pantalla",
    videos: "vídeos",
    videos_2: "Vídeos",
    volumeNormalization: "Normalització del volum",
    warmLowFrequencyPunch: "Cop càlid de baixa freqüència",
    watch: "Mira",
    watchLater: "Mira més tard",
    watchOnTv: "Mira a la TV",
    watchOnTvAlerts: "Alertes de Mira a la TV",
    watchTimeStatistics: "Estadístiques de temps de visualització",
    watched: "Vist",
    watchedThisWeek: "Vist aquesta setmana",
    watchedToday: "Vist avui",
    watermarkLivePreview: "Vista prèvia en directe de la marca d'aigua",
    week: "Setmana",
    weeklyTotal: "Total setmanal",
    whenAutoplayIsEnabledASuggested: "Quan la reproducció automàtica està activada, es reproduirà automàticament un vídeo suggerit a continuació.",
    whenEnabledNoPushNotificationsWill: "Quan està activat, no es rebran notificacions push durant les hores de No molesteu",
    whenEnabledSuspectedHarassmentAndInappropriate: "Quan està activat, s'bloquejaran automàticament les converses sospitoses d'assetjament i inadequades",
    whenEnabledWatermarksWillBeAdded: "Quan està activat, s'afegiran marques d'aigua a les imatges publicades a dinàmiques i comentaris",
    whenEnabledYouWillReceivePush: "Quan està activat, rebreu notificacions push mentre utilitzeu l'aplicació",
    whetherToReceiveNotificationsForLikes: "Si voleu rebre notificacions de m'agrada i accions similars",
    whoCanPostComments: "Qui pot publicar comentaris",
    whoCanPostDanmu: "Qui pot publicar danmu",
    whoCanSendPrivateMessages: "Qui pot enviar missatges privats",
    wiFiOnly: "Només Wi-Fi",
    writeAShortBioOrAnime: "Escriviu una biografia curta o una cita d'anime...",
    yes: "Sí",
    youAppearOfflineChangesAreSaved: "Sembla que esteu fora de línia. Els canvis es desen localment i es posen en cua per sincronitzar-se quan us torneu a connectar.",
    youAreOnTheLatestVersion: "Teniu la darrera versió (v1.1.8+Stable.202611292200).",
    youHaveNotSubscribedToAny: "Encara no us heu subscrit a cap canal.",
    youWillReceiveNotificationsForComments: "Rebreu notificacions de comentaris, danmu (comentari emergent), etc. d'aquestes persones",
    yourChannel: "El vostre canal",
    yourScheduledDailyDigestIsReady: "El vostre resum diari programat està a punt a Notificacions.",
    zoom: "Ampliació",
    zoomToFillScreen: "Amplia per omplir la pantalla",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Acció confirmada!",
    audioEchoWarning: "Avís d'eco d'àudio",
    closeContributionModal: "Tanca el modal de contribució",
    closeFeedDialog: "Tanca el diàleg del canal",
    closeModal: "Tanca el modal",
    closeOpmlImportModal: "Tanca el modal d'importació OPML",
    closeShareDialog: "Tanca el diàleg de compartició",
    confirmKurotubeAction: "Confirma l'acció de KuroTube",
    deleteDocument: "Suprimeix el document",
    deleteEmail: "Suprimeix el correu",
    deleteVocabulary: "Suprimeix el vocabulari",
    deviceStorageQuotaIsFullDelete: "La quota d'emmagatzematge del dispositiu és plena. Suprimiu vídeos locals o baixades antigues i torneu-ho a provar.",
    dialog: "Diàleg",
    documentDeleted: "S'ha suprimit el document",
    emailDeleted: "S'ha suprimit el correu",
    externalLinkWarning: "Avís d'enllaç extern",
    failedToRemoveVideo: "No s'ha pogut treure el vídeo.",
    highlightVoteRemoved: "S'ha tret el vot destacat.",
    noteDeleted: "S'ha suprimit la nota",
    openDemoModal: "Obre el modal de demostració",
    overlaysModalDrawerToastSystem: "Sistema de superposicions, modal, calaix i avisos:",
    passkeyRegistrationWasCancelledOrFailed: "S'ha cancel·lat o ha fallat el registre de la clau d'accés.",
    removeFromPlaylist: "Treu de la llista de reproducció",
    removedFromSaved: "S'ha tret dels desats",
    signInToCancelATime: "Inicieu sessió per cancel·lar una càpsula del temps.",
    signInToDeleteClips: "Inicieu sessió per suprimir clips.",
    signInToDeleteComments: "Inicieu sessió per suprimir comentaris.",
    signInToRemoveYourVote: "Inicieu sessió per treure el vostre vot.",
    takoAlwaysMakesSureDialogsLook: "Tako sempre s'assegura que els diàlegs es vegin nets als mòbils i les tauletes!",
    takoNoticedAnUnexpectedIssueLoading: "Tako ha detectat un problema inesperat en carregar aquesta vista. Utilitzeu les accions següents per recuperar-vos.",
    thisIsAKurotubeModalDialog: "Aquest és un diàleg modal de KuroTube amb animació de molla suau a 60 FPS, bloqueig de desplaçament i disposició coherent dels botons.",
    videoRemovedFromPlaylist: "S'ha tret el vídeo de la llista de reproducció.",
    vocabularyDeleted: "S'ha suprimit el vocabulari.",
    warningQualityLoweredDueToNetwork: "Avís: qualitat reduïda a causa de la xarxa!",
    youDoNotHavePermissionTo: "No teniu permís per cancel·lar aquesta càpsula del temps.",
    youDoNotHavePermissionTo_2: "No teniu permís per suprimir aquest comentari.",
  },
  notifications: {
    simulate: "+ Simula",
    allNotificationsCleared: "S'han esborrat totes les notificacions",
    allNotificationsMarkedAsRead: "S'han marcat totes les notificacions com a llegides",
    allWatchActivityAndCreatorUpdates: "Tota l'activitat de visualització i les actualitzacions dels creadors apareixeran aquí.",
    browserNotificationPermissionIsDeniedEnable: "S'ha denegat el permís de notificacions del navegador. Activeu-lo a la configuració del lloc del navegador.",
    building: "S'està construint...",
    bundleIntoDigest: "Agrupa al resum",
    clearAll: "Esborra-ho tot",
    clearNotifications: "Esborra les notificacions",
    clearSearch: "Esborra la cerca",
    digestIsCurrentlyPausedOrSnoozed: "El resum està actualment en pausa o posposat.",
    digestSnoozedFor2Hours: "Resum posposat 2 hores.",
    hideThisNotification: "Amaga aquesta notificació",
    items: "elements",
    justNow: "Ara mateix",
    loadingMoreNotifications: "S'estan carregant més notificacions...",
    localNotificationPermissionIsAvailableBut: "El permís de notificació local està disponible, però l'enviament push en segon pla VAPID / FCM no està configurat en aquest temps d'execució local; l'enviament push remot en segon pla quan està tancat requereix desplegament al servidor.",
    markAllAsRead: "Marca-ho tot com a llegit",
    markAsUnread: "Marca com a no llegit",
    moveToDigest: "Mou al resum",
    muteChannel: "Silencia el canal",
    newText: "nou",
    newEpisodes: "episodis nous",
    newNotificationReceived: "S'ha rebut una notificació nova!",
    newVideos: "vídeos nous",
    noMatchingResults: "Sense resultats coincidents",
    noUnreadNotifications: "Sense notificacions no llegides",
    notificationHidden: "Notificació amagada",
    notificationOptions: "Opcions de notificació",
    notificationRemoved: "Notificació suprimida",
    notificationSettings: "Configuració de notificacions",
    notificationsCleared: "Notificacions esborrades",
    openFull: "Obre-ho tot →",
    optionsMenu: "Menú d'opcions",
    priority: "Prioritat",
    priority_2: "Prioritat: ",
    quietHoursActive: "Hores tranquil·les actives",
    quietHoursFormatMustBeHh: "El format de les hores tranquil·les ha de ser HH:mm (00:00 - 23:59).",
    readAll: "Llegeix-ho tot",
    removeChannelPriority: "Treu la prioritat del canal",
    removePriority: "Treu la prioritat",
    searchNotifications: "Cerca notificacions",
    searchNotifications_2: "Cerca notificacions...",
    signInToSaveChannelRules: "Inicieu sessió per desar les normes del canal.",
    signInToYourAccountTo: "Inicieu sessió al vostre compte per desar les preferències de notificació.",
    simulateIncomingNotification: "Simula una notificació entrant",
    smartDigest: "Resum intel·ligent",
    snooze2h: "Posposa 2 h",
    tapToCollapse: "Toqueu per reduir",
    thisBrowserAndroidWebviewDoesNot: "Aquest navegador / WebView d'Android no admet l'API de notificacions web. Les alertes continuaran arribant a les vostres notificacions dins l'aplicació.",
    unread: "No llegit",
    viewAllNotifications: "Mostra totes les notificacions",
    watchNow: "Mira ara",
    webPushIsReadyToReceive: "Les notificacions web estan a punt per rebre notificacions quan estiguin permeses.",
  },
  states: {
    aBExperimentNotFound: "No s'ha trobat l'experiment A/B.",
    aBVariantNotFound: "No s'ha trobat la variant A/B.",
    clipNotFoundOrHiddenBy: "No s'ha trobat el clip o l'ha amagat la moderació.",
    commentOrPhotoCannotBeEmpty: "El comentari o la foto no poden estar buits.",
    componentFailedToLoad: "No s'ha pogut carregar el component",
    danmakuTextCannotBeEmpty: "El text del danmaku no pot estar buit.",
    deviceIsStillOfflineCheckWi: "El dispositiu continua fora de línia. Comproveu el Wi-Fi o el mode avió.",
    duetRecordingFileIsEmptyOr: "El fitxer de gravació del duet és buit o encara no s'ha gravat.",
    emptyFile0BytesPleaseChoose: "Fitxer buit (0 bytes). Trieu un fitxer de vídeo vàlid.",
    failedToChangeRole: "No s'ha pogut canviar el rol",
    failedToCopyJson: "No s'ha pogut copiar el JSON",
    failedToDownloadFeed: "No s'ha pogut baixar el canal.",
    failedToExportData: "No s'han pogut exportar les dades: ",
    failedToJoinVoiceChat: "No s'ha pogut unir al xat de veu.",
    failedToLoadBundledDemoVideo: "No s'ha pogut carregar el recurs de vídeo de demostració inclòs",
    failedToLoadImageForCompression: "No s'ha pogut carregar la imatge per comprimir-la",
    failedToLoadVideoSegment: "No s'ha pogut carregar el segment de vídeo!",
    failedToLoadXmlFeed: "No s'ha pogut carregar el canal XML.",
    failedToOpenMicrophone: "No s'ha pogut obrir el micròfon.",
    failedToPublishReactionDuet: "No s'ha pogut publicar el duet de reacció.",
    failedToReadOpmlFile: "No s'ha pogut llegir el fitxer OPML.",
    failedToRecordCardReview: "No s'ha pogut registrar la revisió de la targeta.",
    failedToRunOpmlImport: "No s'ha pogut executar la importació OPML.",
    failedToSubmitContribution: "No s'ha pogut enviar la contribució.",
    failedToSubmitHighlightVote: "No s'ha pogut enviar el vot destacat.",
    failedToSubmitReportPleaseSign: "No s'ha pogut enviar la denúncia. Primer inicieu sessió.",
    failedToSubmitSuggestion: "No s'ha pogut enviar el suggeriment.",
    failedToUpdatePlaylist: "No s'ha pogut actualitzar la llista de reproducció",
    failedToVote: "No s'ha pogut votar.",
    inboxEmpty: "Safata d'entrada buida",
    inputWithError: "Entrada amb error",
    interactiveEventNotFoundForThis: "No s'ha trobat cap esdeveniment interactiu per a aquest vídeo.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube està dissenyat amb rendiment a 60 FPS, aïllament de límits d'error, compatibilitat multilingüe i dissenys responsius per a telèfons, tauletes, escriptoris i pantalles ultrapanoràmiques.",
    loadingOembed: "S'està carregant l'oEmbed...",
    loadingPlaylists: "S'estan carregant les llistes de reproducció...",
    loadingTopicPosts: "S'estan carregant les publicacions del tema...",
    loadingXmlFeed: "S'està carregant el canal XML...",
    loadingYourStudyDeck: "S'està carregant la vostra baralla d'estudi...",
    loading: "S'està carregant...",
    noCommunityMarkerSuggestionsForThis: "Encara no hi ha suggeriments de marcadors comunitaris per a aquest vídeo.",
    noMomentClipsForThisEpisode: "Encara no hi ha clips de moments per a aquest episodi",
    noNotesOrBookmarksYet: "Encara no hi ha notes ni marcadors",
    noPasskeysRegisteredOnThisAccount: "Encara no hi ha claus d'accés registrades en aquest compte.",
    noPublicItemsAvailableForThis: "Encara no hi ha elements públics disponibles per a aquest canal.",
    noSavedPlaylistsYetCreateYour: "Encara no hi ha llistes de reproducció desades. Creeu la primera llista de reproducció a sota.",
    noSavedVocabularyYet: "Encara no hi ha vocabulari desat",
    noVideosFromFollowedChannelsYet: "Encara no hi ha vídeos de canals seguits",
    noVideosInDatabaseYet: "Encara no hi ha vídeos a la base de dades",
    noteContentOrBookmarkLabelCannot: "El contingut de la nota o l'etiqueta del marcador no poden estar buits.",
    offlineModeNoInternetConnectionShowing: "Mode fora de línia — sense connexió a Internet. S'estan mostrant les dades locals desades.",
    originalSourceVideoNotFound: "No s'ha trobat el vídeo font original.",
    playlistNameCannotBeEmpty: "El nom de la llista de reproducció no pot estar buit.",
    playlistNotFound: "No s'ha trobat la llista de reproducció.",
    schemaValidationFailed: "Ha fallat la validació de l'esquema",
    sourceVideoNotFound: "No s'ha trobat el vídeo font.",
    studyCardNotFound: "No s'ha trobat la targeta d'estudi.",
    suggestionNotFound: "No s'ha trobat el suggeriment.",
    thisPlaylistHasNoVideosYet: "Aquesta llista de reproducció encara no té vídeos.",
    timeCapsuleCommentCannotBeEmpty: "El comentari de la càpsula del temps no pot estar buit.",
    timeCapsuleNotFound: "No s'ha trobat la càpsula del temps.",
    uploadingContribution: "S'està pujant la contribució...",
    useVideoOptionsToDownloadOffline: "Utilitzeu les opcions de vídeo per baixar fora de línia.",
    userSessionNotFound: "No s'ha trobat la sessió d'usuari.",
    vocabularyEntryNotFound: "No s'ha trobat l'entrada de vocabulari.",
    wordOrPhraseCannotBeEmpty: "La paraula o frase no pot estar buida.",
  },
  player: {
    follow: "+ Segueix",
    msg_1DayAgo: "fa 1 dia",
    about: "Sobre",
    active: "actiu",
    adaptsToVideoSourceResolutionScreen: "S'adapta a la resolució de la font del vídeo i a la pantalla",
    advanceLyrics025Seconds: "Avança la lletra 0,25 segons",
    audioDubbingTrack: "Pista de doblatge d'àudio",
    audioModeActive: "Mode d'àudio actiu",
    audioTrackChanged: "S'ha canviat la pista d'àudio.",
    authenticationRequired: "Cal autenticació.",
    backToHome: "Torna a l'inici",
    backToMenu: "Torna al menú",
    backgroundPlay: "Reproducció en segon pla",
    backgroundPlayDisabled: "Reproducció en segon pla desactivada",
    backgroundPlayEnabled: "Reproducció en segon pla activada",
    beTheFirstToComment: "Sigueu la primera persona a comentar!",
    beTheFirstToSuggest: "Sigueu la primera persona a suggerir",
    bedtimeModeActiveAutoplayPaused: "Mode d'hora d'anar a dormir actiu — reproducció automàtica en pausa.",
    best560SecondHighlightMomentsStraight: "Els millors moments destacats de 5–60 segons directament del reproductor natiu",
    bookmarkSaved: "S'ha desat el marcador!",
    brightness: "Brillantor",
    browserWirelessDisplayPickerAvailable: "El selector de pantalla sense fil del navegador està disponible.",
    bufferingVideo: "S'està carregant el vídeo",
    by: "de",
    canvasStreamIsNotSupportedOn: "El flux de llenç no és compatible amb aquest dispositiu.",
    captionFileIsInvalidAndCould: "El fitxer de subtítols no és vàlid i no s'ha pogut analitzar completament.",
    cardTitleEGCharacterName: "Títol de la targeta (p. ex. nom del personatge, títol de la BSO...)",
    castTargetPromptCompleted: "S'ha completat l'avís de destinació d'emissió.",
    cellularNetworkDetectedChoosePlaybackQuality: "S'ha detectat una xarxa mòbil — trieu la qualitat de reproducció.",
    character: "Personatge",
    checkingAudioDubbingTracks: "S'estan comprovant les pistes de doblatge d'àudio...",
    clearScreen: "Neteja la pantalla",
    clearSearch: "Esborra la cerca",
    clearXRaySearch: "Esborra la cerca X-Ray",
    clipContainsSpoilers: "El clip conté espòilers",
    clipDeleted: "S'ha suprimit el clip.",
    clipLinkCopiedToClipboard: "S'ha copiat l'enllaç del clip al porta-retalls!",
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
    commentDeleted: "S'ha suprimit el comentari",
    commentPosted: "S'ha publicat el comentari!",
    commentReported: "S'ha denunciat el comentari",
    communityClips: "Clips de la comunitat",
    communityTrackContributors: "Col·laboradors de pistes comunitàries",
    containsSpoiler: "Conté espòiler",
    containsSpoilers: "Conté espòilers",
    contributionsHub: "Centre de contribucions →",
    copyFailed: "No s'ha pogut copiar",
    createShortNow: "Crea un Short ara",
    creatorAuthenticationRequired: "Cal l'autenticació del creador.",
    creatorsCanUploadLrcEnhancedLrc: "Els creadors poden pujar fitxers .LRC, LRC millorat (<mm:ss.xx>) o .VTT mitjançant el Gestor de pistes de l'Estudi.",
    dailyShortsLimitReached: "S'ha assolit el límit diari de Shorts",
    danmakuIsDisabledByTheCreator: "El creador ha desactivat el danmaku.",
    danmuColor: "Color del danmu:",
    danmuCopied: "S'ha copiat el danmu",
    danmuDisabled: "Danmu desactivat",
    danmuLiked: "Danmu agradat",
    danmuPosted: "S'ha publicat el danmu!",
    danmuReported: "S'ha denunciat el danmu",
    danmuSent: "S'ha enviat el danmu!",
    danmuUnliked: "S'ha deixat d'agradar el danmu",
    defaultView: "Vista per defecte",
    delayLyrics025Seconds: "Retarda la lletra 0,25 segons",
    describeTypoTranslationFixOrTiming: "Descriviu una errada, una correcció de traducció o un desplaçament de temps...",
    describeYourFeedbackOrIssue: "Descriviu els vostres comentaris o problema...",
    dislike: "No m'agrada",
    dismissReminder: "Descarta el recordatori",
    donTRecommendThisChannel: "No recomanis aquest canal",
    downloadBlockedWiFiOnlyDownload: "Baixada bloquejada: la política de baixada només amb Wi-Fi està activa amb dades mòbils.",
    editedApprovedByOwner: "Editat i aprovat pel propietari.",
    embedUnavailable: "Incrustació no disponible",
    embeddingIsNotAllowedForThis: "La incrustació no està permesa per a aquest vídeo.",
    endS: "Fi (s)",
    endSeconds: "Fi (segons)",
    endScreenRecommendations: "Recomanacions de pantalla final",
    endTimeMustBeGreaterThan: "L'hora de finalització ha de ser posterior a l'hora d'inici.",
    enterParentalPin: "Introduïu el PIN parental",
    errorLoadingMedia: "Error en carregar el contingut.",
    exitFullscreen: "Surt de la pantalla completa",
    exitFullscreenKaraokeView: "Surt de la vista de karaoke en pantalla completa",
    expandPlayer: "Amplia el reproductor",
    factDescriptionOrContextForThis: "Descripció del fet o context per a aquesta marca de temps...",
    failedSendingFeedback: "No s'han pogut enviar els comentaris",
    failedToCancelTimeCapsule: "No s'ha pogut cancel·lar la càpsula del temps.",
    failedToCaptureVideoFrame: "No s'ha pogut capturar el fotograma del vídeo.",
    failedToCreateScreenshotImageFile: "No s'ha pogut crear el fitxer d'imatge de captura.",
    failedToDeleteClip: "No s'ha pogut suprimir el clip.",
    failedToLoadEmbedPlayer: "No s'ha pogut carregar el reproductor incrustat.",
    failedToLoadLyricsFile: "No s'ha pogut carregar el fitxer de lletra.",
    failedToLoadLyricsTrack: "No s'ha pogut carregar la pista de lletra.",
    failedToLoadShortVideo: "No s'ha pogut carregar el vídeo Short",
    failedToPostComment: "No s'ha pogut publicar el comentari",
    failedToRecordVideoLoop: "No s'ha pogut gravar el bucle de vídeo.",
    failedToRestartInteractiveStoryPath: "No s'ha pogut reiniciar el camí d'història interactiva.",
    failedToSaveNote: "No s'ha pogut desar la nota.",
    failedToSaveOffline: "No s'ha pogut desar fora de línia",
    failedToScheduleTimeCapsule: "No s'ha pogut programar la càpsula del temps.",
    failedToSendXRaySuggestion: "No s'ha pogut enviar el suggeriment X-Ray.",
    failedToUpdateTimeCapsule: "No s'ha pogut actualitzar la càpsula del temps.",
    featuredClip: "Clip destacat",
    follow_2: "Segueix",
    followYourFavoriteCreatorsSoTheir: "Seguiu els vostres creadors preferits perquè els seus vídeos curts apareguin en aquesta pestanya.",
    followers: "Seguidors",
    following: "Seguint",
    frameSavedToDevice: "S'ha desat el fotograma al dispositiu.",
    fullscreen: "Pantalla completa",
    fullscreenKaraokeMode: "Mode karaoke en pantalla completa",
    fullscreenKaraokeMode_2: "Mode karaoke en pantalla completa",
    hiddenFromRecommendations: "Amagat de les recomanacions",
    highlights: "Moments destacats",
    highlightsReelFinishedPlaying: "S'ha acabat de reproduir el reel de moments destacats.",
    includeActiveSubtitleOverlay: "Inclou la superposició de subtítols actius",
    instrumentalMode: "Mode instrumental",
    instrumentalUnavailable: "Instrumental no disponible",
    invalidCaptionFile: "Fitxer de subtítols no vàlid:",
    invalidVideoId: "ID de vídeo no vàlid.",
    invalidXRayCardCategory: "Categoria de targeta X-Ray no vàlida.",
    invalidXRayCardImageUrl: "URL d'imatge de targeta X-Ray no vàlida.",
    jumpTo: "Salta a",
    kurotubeClip: "Clip de KuroTube",
    likeClip: "M'agrada el clip",
    likeShort: "M'agrada el Short",
    linkCopiedToClipboard: "S'ha copiat l'enllaç al porta-retalls",
    linkMustBeAValidHttp: "L'enllaç ha de ser un URL http(s) vàlid o una ruta interna (/watch/...).",
    loadingAndParsingLyrics: "S'està carregant i analitzant la lletra...",
    loadingKurotubeEmbedPlayer: "S'està carregant el reproductor incrustat de KuroTube...",
    loadingKurotubeShorts916: "S'estan carregant els Shorts 9:16 de KuroTube...",
    loadingSubtitleLanguages: "S'estan carregant els idiomes de subtítols...",
    loadingVideo: "S'està carregant el vídeo...",
    locationSetting: "Ubicació / Escenari",
    lockScreen: "Bloqueja la pantalla",
    lockedTapLock: "Bloquejat • Toqueu el cadenat",
    loopMax5s: "Bucle (màx. 5 s)",
    loopDuration: "Durada del bucle",
    loopThisLine: "Repeteix aquesta línia:",
    lyrics: "Lletra",
    lyricsFileContentIsEmptyOr: "El contingut del fitxer de lletra és buit o il·legible.",
    lyricsFormatWarnings: "Avísos de format de lletra",
    manageTimeSettings: "Gestiona la configuració de temps",
    markDanmuAsSpoiler: "Marca el danmu com a espòiler",
    markdownNoteSaved: "S'ha desat la nota Markdown!",
    markedAsNotInterested: "S'ha marcat com a No m'interessa",
    mediarecorderRecordingIsNotSupportedOn: "La gravació amb MediaRecorder no és compatible amb aquest navegador.",
    minimizeToMiniplayer: "Minimitza al minireproductor",
    musicOst: "Música / BSO",
    newText: "Nou",
    nextEpisode: "Episodi següent",
    noCastDevicesFoundOnCurrent: "No s'han trobat dispositius d'emissió a la xarxa actual.",
    noClipsPublishedYet: "Encara no s'han publicat clips",
    noInstrumentalAudioTrackProvidedBy: "El creador no ha proporcionat cap pista d'àudio instrumental.",
    noLiveShortsRightNow: "Ara mateix no hi ha Shorts en directe",
    noLyricsTrackYet: "Encara no hi ha pista de lletra",
    noMessagesInTheWaitingRoom: "Encara no hi ha missatges a la sala d'espera. Saludeu el creador i els altres espectadors!",
    noNativeCastReceiverAvailableIn: "No hi ha cap receptor d'emissió natiu disponible en aquest WebView.",
    noShortsFromFollowedChannelsYet: "Encara no hi ha Shorts de canals seguits",
    noSyncedLyricsHaveBeenAdded: "Encara no s'ha afegit cap lletra sincronitzada a aquest vídeo.",
    noValidTimestampedLyricLinesFound: "No s'han trobat línies de lletra amb marca de temps vàlides en aquesta pista.",
    noXRayCardsMatchYour: "Cap targeta X-Ray no coincideix amb el vostre filtre.",
    notInterested: "No m'interessa",
    noteTheCreatorHasNotUploaded: "Nota: el creador encara no ha pujat una pista d'àudio instrumental dedicada per a aquest vídeo.",
    nowShowing: "ARA ES MOSTRA",
    onlyTheVideoOwnerCanEdit: "Només el propietari del vídeo pot editar les targetes X-Ray oficials.",
    onlyTheVideoOwnerCanModerate: "Només el propietari del vídeo pot moderar els suggeriments de targetes X-Ray.",
    openAnyVideoAndPressThe: "Obriu qualsevol vídeo i premeu el botó Clip al reproductor per retallar un segment de 5–60 segons.",
    openSourceVideo: "Obre el vídeo font",
    original: "Original",
    originalAudio: "Àudio original",
    originalAudio_2: "Àudio original",
    originalBy: "Original de ",
    originalVideo: "Vídeo original",
    originalVideoResolutionStream: "Flux de resolució original del vídeo",
    ownerDisabledCapturesForThisVideo: "El propietari ha desactivat les captures per a aquest vídeo.",
    pauseVideo: "Posa en pausa el vídeo",
    pictureInPictureIsDisabledIn: "La imatge dins imatge està desactivada a Configuració de reproducció.",
    pictureInPictureUnavailable: "Imatge dins imatge no disponible",
    playClipSegment: "Reprodueix el segment del clip",
    playShort: "Reprodueix el Short",
    playVideo: "Reprodueix el vídeo",
    playbackEnded: "S'ha acabat la reproducció.",
    playbackFeedbackSubmitted: "S'han enviat els comentaris de reproducció!",
    playbackPosition: "Posició de reproducció",
    playerSettings: "Configuració del reproductor",
    playingVideo: "S'està reproduint el vídeo.",
    position: "Posició",
    premiereLive: "Estrena en directe",
    premiereWaitingRoom: "SALA D'ESPERA DE L'ESTRENA",
    preparingMedia: "S'està preparant el contingut...",
    quickShare: "Compartició ràpida",
    readyToScanForRemotePlayback: "A punt per cercar reproducció remota / pantalla externa.",
    recordedLoopOutputIsEmptyEnsure: "La sortida del bucle gravat és buida. Assegureu-vos que el vídeo s'està reproduint i admet CORS.",
    reference: "Referència",
    rejectedByVideoOwner: "Rebutjat pel propietari del vídeo.",
    releaseToMinimize: "Deixeu anar per minimitzar",
    resetLyricsOffset: "Restableix el desplaçament de la lletra",
    resizeSignLanguageWindow: "Canvia la mida de la finestra de llengua de signes",
    restart: "Reinicia",
    retakeFrame: "Torna a capturar el fotograma",
    revealClip: "Mostra el clip",
    revealVideo: "Mostra el vídeo",
    sceneXRay: "X-Ray de l'escena",
    scheduledPremiere: "Estrena programada:",
    screenLockedTapLockToUnlock: "Pantalla bloquejada. Toqueu el cadenat per desbloquejar.",
    screenshotFrame: "Fotograma de captura",
    screenshotQuickSharingIsActive: "La compartició ràpida de captures està activa",
    searchCharactersVoiceActorsMusicOr: "Cercqueu personatges, actors de veu, música o curiositats...",
    searchClipTitleSourceVideoOr: "Cercqueu el títol del clip, el vídeo font o el creador...",
    searchClips: "Cerca clips",
    searchShorts: "Cerca Shorts",
    searchTitleCreatorOrTag: "Cerca títol, creador o #etiqueta...",
    segments: "Segments",
    selectAudioTrack: "Seleccioneu la pista d'àudio",
    selectLyricsTrack: "Seleccioneu la pista de lletra",
    selectSubtitles: "Seleccioneu els subtítols",
    send: "Envia",
    sendComment: "Envia el comentari",
    sendFeedback: "Envia comentaris",
    sendShortsFeedback: "Envia comentaris de Shorts",
    sent: "Enviat!",
    settingsMenu: "Menú de configuració",
    shareClip: "Comparteix el clip",
    shortDescription: "Descripció curta",
    shortNotFound: "No s'ha trobat el Short",
    shortSubtitleOptionalEGCv: "Subtítol curt (opcional, p. ex. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Cal una descripció curta de la targeta X-Ray.",
    shortsOptions: "Opcions de Shorts",
    shortsVideoOptions: "Opcions de vídeo Shorts",
    showAllShorts: "Mostra tots els Shorts",
    showScreenUi: "Mostra la interfície de pantalla",
    showShort: "Mostra el Short",
    showUi: "Mostra la interfície",
    sign: "Llengua de signes",
    signInToBlock: "Inicieu sessió per bloquejar",
    signInToFollow: "Inicieu sessió per seguir",
    signInToLikeClips: "Inicieu sessió per agradar clips.",
    signInToReact: "Inicieu sessió per reaccionar",
    signInToReport: "Inicieu sessió per denunciar",
    signInToSaveStoryChoices: "Inicieu sessió per desar les decisions de la història.",
    signInToSendPremiereChat: "Inicieu sessió per enviar el xat de l'estrena.",
    signInWithAnActiveAccount: "Inicieu sessió amb un compte actiu per gestionar les targetes X-Ray.",
    signInWithAnActiveAccount_2: "Inicieu sessió amb un compte actiu per enviar un suggeriment de targeta X-Ray.",
    signLanguageInterpreter: "Intèrpret de llengua de signes",
    signLanguageWindowUseArrowKeys: "Finestra de llengua de signes (utilitzeu les fletxes per moure-la)",
    skip: "Omet",
    sleepModeActiveAutoPlayPaused: "Mode de son actiu — reproducció automàtica en pausa.",
    sleepTimerFinishedPlaybackPaused: "Ha acabat el temporitzador de son, s'ha posat en pausa la reproducció.",
    spoilerGuardActiveTapToReveal: "Guàrdia d'espòilers activa — toqueu el vídeo per mostrar-lo",
    spoilerGuardIsHidingThisShort: "La guàrdia d'espòilers amaga aquest Short per protegir la vostra experiència de visualització.",
    spoilerHeavyVideo: "Vídeo amb molts espòilers",
    startS: "Inici (s)",
    startAndEndTimesMustBe: "Les hores d'inici i de finalització han de ser nombres no negatius.",
    stopLoop: "Atura el bucle",
    style: "Estil:",
    subOff: "Subtítols desactivats",
    submitToModerationQueue: "Envia a la cua de moderació",
    submittingSuggestion: "S'està enviant el suggeriment...",
    subtitleFeedback: "Comentaris de subtítols",
    subtitleFeedbackSent: "S'han enviat els comentaris de subtítols!",
    subtitlesChanged: "S'han canviat els subtítols.",
    subtitlesOff: "Subtítols desactivats",
    suggestCard: "Suggereix una targeta",
    suggestXRayCardToCreator: "Suggereix una targeta X-Ray al creador",
    switchToVideo: "Canvia al vídeo",
    switchedBackToOriginalVocals: "S'ha tornat a les veus originals",
    switchedToOriginalAudioText: "S'ha canviat a l'àudio i el text originals",
    syncAdjustment: "Ajust de sincronització",
    syncedLyricsKaraoke: "Lletra sincronitzada i karaoke",
    syncedLyricsKaraokeMode: "Mode de lletra sincronitzada i karaoke",
    tapPlayToStartPlayback: "Toqueu Reprodueix per iniciar la reproducció",
    tapToReveal: "Toqueu per mostrar",
    tapToRevealClip: "Toqueu per mostrar el clip",
    tapToRevealThisXRay: "Toqueu per mostrar aquesta informació X-Ray",
    theVideoOwnerDisabledFrameLoop: "El propietari del vídeo ha desactivat la captura de fotogrames i bucles per a aquest vídeo.",
    theaterMode: "Mode teatre",
    thisSdhSubtitleTrackHasA: "Aquesta pista de subtítols SDH té un format de marca de temps malmès o no vàlid.",
    thisVideoDoesNotHaveAny: "Aquest vídeo encara no té cap pista d'idioma de subtítols.",
    thisVideoIsMarkedAsSpoiler: "El creador ha marcat aquest vídeo com a amb molts espòilers.",
    thisVideoOnlyProvidesOriginalAudio: "Aquest vídeo només proporciona àudio original sense pistes de doblatge addicionals.",
    thisWebviewDoesNotExposeNative: "Aquest WebView no exposa l'API nativa de reproducció remota. Copieu l'enllaç següent per obrir-lo en un TV o un reproductor extern.",
    timeCapsuleCancelled: "S'ha cancel·lat la càpsula del temps.",
    timeCapsuleScheduled: "S'ha programat la càpsula del temps!",
    timeCapsuleUpdated: "S'ha actualitzat la càpsula del temps.",
    toChat: "Al xat",
    toggleSignLanguagePip: "Activa/desactiva el PiP de llengua de signes",
    toggleSubtitles: "Activa/desactiva els subtítols",
    translation: "Traducció",
    trending: "En tendència",
    tryAgain: "Torna-ho a provar",
    unavailable: "No disponible",
    unlockScreen: "Desbloqueja la pantalla",
    unlockViaLevelOrCoinShop: "Desbloqueja mitjançant nivell o botiga de monedes",
    unlockWithPin: "Desbloqueja amb PIN",
    unmute: "Activa el so",
    upNext: "A continuació",
    uploaded: "Penjat",
    verifiedCreator: "Creador verificat",
    verifyPinExtend: "Verifica el PIN i amplia",
    videoEnded: "S'ha acabat el vídeo",
    videoFailedToLoadCheckConnection: "No s'ha pogut carregar el vídeo. Comproveu la connexió o torneu a carregar.",
    videoFramePreview: "Vista prèvia del fotograma del vídeo",
    videoIsNotReadyToCapture: "El vídeo no està a punt per capturar.",
    videoLoopSaved: "S'ha desat el bucle de vídeo.",
    videoMiniplayer: "Minireproductor de vídeo",
    videoPaused: "Vídeo en pausa",
    videoPaused_2: "Vídeo en pausa.",
    videoPlaying: "Vídeo en reproducció",
    videoQuality: "Qualitat de vídeo",
    videoSceneXRay: "X-Ray de l'escena del vídeo",
    videoSourceDoesNotAllowCanvas: "La font del vídeo no permet la gravació de llenç (CORS).",
    videoSourceIsRestrictedByCors: "La font del vídeo està restringida per CORS, de manera que no es pot exportar el fotograma.",
    viewOriginal: "Mostra l'original",
    viewReset: "Restableix la vista",
    vocalsOffInstrumental: "Veus: desactivades (instrumental)",
    voiceActor: "Actor de veu",
    volume: "Volum",
    waitingRoomActive: "Sala d'espera activa",
    watchFull: "Mira'l sencer",
    watchLater: "Mira més tard",
    watchOnKurotube: "Mira a KuroTube",
    watchPartyRoom: "Sala de festa de visualització",
    watching: "mirant",
    webpCompact: "WebP (compacte)",
    willPauseAtEndOfEpisode: "Es posarà en pausa al final de l'episodi",
    writeAComment: "Escriviu un comentari...",
    writeALiveChatMessage: "Escriviu un missatge de xat en directe...",
    xRayCardSuggestionNotFound: "No s'ha trobat el suggeriment de targeta X-Ray.",
    xRayCardSuggestionSentTo: "S'ha enviat el suggeriment de targeta X-Ray a la cua de revisió del creador.",
    xRayCardTitleIsRequired: "Cal el títol de la targeta X-Ray.",
    xRayCardTitleMustBe: "El títol de la targeta X-Ray ha de tenir 80 caràcters o menys.",
    xRayVideoInfo: "Informació X-Ray del vídeo",
  },
  downloads: {
    allOfflineVideosRemoved: "S'han tret tots els vídeos fora de línia",
    allOfflineVideosWereRemovedDownload: "S'han tret tots els vídeos fora de línia. Baixeu els vostres vídeos preferits per mirar-los sense dades mòbils.",
    deleteAllDownloadedVideos: "Voleu suprimir tots els vídeos baixats?",
    downloadPausedBecauseDownloadOverWi: "S'ha posat en pausa la baixada perquè «Baixa només amb Wi-Fi» està activat amb connexió mòbil.",
    downloaded: "Baixat",
    downloads: "Baixades",
    fileSize: "Mida del fitxer",
    formatCodec: "Format i còdec",
    free: "Lliure",
    internalAppStorage: "Emmagatzematge intern de l'aplicació",
    loadingMoreDownloadedVideos: "S'estan carregant més vídeos baixats...",
    manage: "Gestiona",
    noDownloadedVideosYet: "Encara no hi ha vídeos baixats",
    noOfflineVideosToPlay: "No hi ha vídeos fora de línia per reproduir",
    offlineDemoDownloadsRestored: "S'han restaurat les baixades de demostració fora de línia",
    offlineFileDetails: "Detalls del fitxer fora de línia",
    offlineVideoOptions: "Opcions de vídeo fora de línia",
    playAll: "Reprodueix-ho tot",
    playOfflineVideo: "Reprodueix el vídeo fora de línia",
    playingOffline: "S'està reproduint fora de línia",
    removeFromOfflineStorage: "Treu de l'emmagatzematge fora de línia",
    restoreOfflineDemoCollection: "Restaura la col·lecció de demostració fora de línia",
    smartRecommendedDownloads: "Baixades intel·ligents recomanades",
    storage: "Emmagatzematge",
    targetQuality: "Qualitat objectiu",
    title: "Títol",
    videosBelowCanBePlayedAnytime: "Els vídeos següents es poden reproduir en qualsevol moment sense connexió a Internet ni dades mòbils.",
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
    addedToWatchLater: "S'ha afegit a Mira més tard",
    airing: "EN EMISSIÓ",
    airingNow: "En emissió ara",
    allHours: "Totes les hores",
    allSubscriptions: "Totes les subscripcions",
    allowFollowersToParticipateBySending: "Permet que els seguidors participin enviant publicacions i respostes",
    allowFollowersToSubmitPostsIn: "Permet que els seguidors enviïn publicacions a la vostra pestanya Publicacions",
    analytics: "Analítica",
    animatedGifBannerUploaded: "S'ha penjat el bàner GIF animat!",
    animationAndSeriesCollectionsCuratedBy: "Col·leccions d'animació i sèries seleccionades pel creador.",
    animeSeries: "Anime / Sèries",
    animeFanClubsCuratedTopicsChat: "Clubs de fans d'anime, temes seleccionats, sales de xat i esdeveniments de festa de visualització.",
    appearanceIdentityStudioLinks: "Aparença, identitat i enllaços de l'estudi",
    approved50Exp: "Aprovat (+50 EXP)",
    archiveChat: "Arxiva el xat",
    attachImage: "Adjunta una imatge",
    attachKurotubeVideo: "Adjunta un vídeo de KuroTube",
    attachPhoto: "Adjunta una foto",
    attachVideo: "Adjunta un vídeo",
    attachedVideo: "Vídeo adjunt",
    attachment_2: "Adjunt",
    audioDubbing: "Doblatge d'àudio",
    autoPublish: "Publicació automàtica",
    autoPublishSchedule: "Programa de publicació automàtica",
    automaticallySyncedForEveryVideoAnd: "Se sincronitza automàticament per a cada vídeo i Short que mireu.",
    avatarUpdated: "S'ha actualitzat l'avatar!",
    backToCircleDirectory: "Torna al directori de cercles",
    backToMessagesList: "Torna a la llista de missatges",
    backToProfileMenu: "Torna al menú del perfil",
    backToSeriesHub: "Torna al centre de sèries",
    backToToday: "Torna a avui",
    banFromCircle: "Prohibeix l'entrada al cercle",
    bannedMembers: "Membres prohibits",
    bannerSafeArea: "Àrea segura del bàner",
    beFriendlyRespectFellowMembersNo: "Sigueu amables i respecteu els altres membres\nSense espòilers sense etiquetar",
    beFriendlyAndRespectFellowMembers: "Sigueu amables i respecteu els altres membres.",
    blockUser: "Bloqueja l'usuari",
    bookmarkFavoriteTimestamp: "Marca la marca de temps preferida",
    bookmarkMomentStartSec: "Inici del moment marcat (s)",
    braveSoulGoForgeThoseTrending: "Ànima valenta! A forjar aquests comentaris en tendència!",
    broadcasts: "emissions",
    byPopularity: "Per popularitat",
    calendar: "Calendari",
    cannotSanctionTheCircleOwner: "No es pot sancionar el propietari del cercle.",
    cannotSendMessageDueToAn: "No es pot enviar el missatge a causa d'un bloqueig actiu.",
    cannotStartAConversationBecauseOne: "No es pot iniciar una conversa perquè una part ha bloquejat l'altra.",
    canvasIsUnavailableInNonBrowser: "El llenç no està disponible en entorn fora del navegador.",
    capsuleTimezone: "Zona horària de la càpsula",
    categories: "Categories",
    categoriesMenu: "Menú de categories",
    categoriesOfChannels: "Categories de canals",
    categorizeThisChannelForEasierAccess: "Categoritzeu aquest canal per accedir-hi més fàcilment",
    categoryDeleted: "S'ha suprimit la categoria.",
    categoryFilter: "Filtre de categoria:",
    categoryNameCannotBeEmpty: "El nom de la categoria no pot estar buit.",
    categoryOptions: "Opcions de categoria",
    categoryTitle: "Títol de la categoria...",
    categoryUpdated: "S'ha actualitzat la categoria!",
    ch: "can",
    changeBanner: "Canvia el bàner",
    changeWatchlistStatus: "Canvia l'estat de la llista de seguiment",
    channelBannerUpdated: "S'ha actualitzat el bàner del canal!",
    channelBio: "Biografia del canal",
    channelBioMax3000Words: "Biografia del canal màx. 3000 paraules",
    channelCategoriesUpdated: "S'han actualitzat les categories del canal!",
    channelClub: "Club del canal",
    channelCommunityLinkCopiedToClipboard: "S'ha copiat l'enllaç de la comunitat del canal al porta-retalls!",
    channelDisplayName: "Nom visible del canal",
    channelIdentity: "Identitat del canal",
    channelLinkCopiedToClipboard: "S'ha copiat l'enllaç del canal al porta-retalls!",
    channelName: "Nom del canal",
    channelNameCannotBeEmpty: "El nom del canal no pot estar buit",
    channelNotFound: "No s'ha trobat el canal",
    channelSavedToCategory: "S'ha desat el canal a la categoria!",
    channelUrl: "URL del canal",
    channels: "canals",
    channelsSelected: "canals seleccionats",
    channelsYouFollowAreHiddenFrom: "Els canals que seguiu s'amaguen als visitants",
    chatAttachment: "Adjunt de xat",
    chatRoomIsQuietSayHello: "La sala de xat està tranquil·la. Saludeu els membres!",
    chatRoomModerationRules: "Moderació i normes de la sala de xat",
    chatRooms: "Sales de xat",
    choosePhotoFromDevice: "Trieu una foto del dispositiu",
    chooseVideoToSend: "Trieu el vídeo que voleu enviar",
    circleBanRemoved: "S'ha tret la prohibició del cercle.",
    circleCategory: "Categoria del cercle",
    circleInviteCode: "Codi d'invitació del cercle",
    circleModerationSettingsSaved: "S'ha desat la configuració de moderació del cercle!",
    circleName: "Nom del cercle",
    circleNameIsRequired: "Cal el nom del cercle.",
    circleNotFound: "No s'ha trobat el cercle.",
    circleOwnerCannotLeaveBeforeDeleting: "El propietari del cercle no pot marxar abans de suprimir o transferir la propietat.",
    circleRules: "Normes del cercle",
    circleRules1PerLine: "Normes del cercle (1 per línia)",
    circlesCommunities: "Cercles i comunitats",
    claimEpisodeTranslationOrVoiceDubbing: "Reclameu missions de traducció d'episodis o doblatge de veu, pengeu la vostra pista i guanyeu recompenses del gremi amb l'aprovació del creador.",
    claimedBy: "Reclamat per",
    classicBroadcastAlmanac: "Almanac d'emissions clàssiques",
    clipsMoments: "Clips i moments",
    closeComposer: "Tanca el compositor",
    closeForm: "Tanca el formulari",
    closeImage: "Tanca la imatge",
    closeOptions: "Tanca les opcions",
    closePreview: "Tanca la vista prèvia",
    collapseReplies: "Redueix les respostes",
    collectionOfVideosYouHaveLiked: "Col·lecció de vídeos que us han agradat.",
    commentCannotBeEmpty: "El comentari no pot estar buit.",
    commentOptions: "Opcions de comentari",
    commentsDanmaku: "Comentaris / Danmaku",
    commentsAreTurnedOffByThe: "El creador ha desactivat els comentaris per a aquest vídeo.",
    communityRequested: "Sol·licitat per la comunitat",
    communityScoreDistribution: "Distribució de la puntuació comunitària",
    communitySettings: "Configuració de la comunitat",
    completed: "Completat",
    connectedLinks: "Enllaços connectats",
    contextNoteOrTranslationStyle: "Nota de context o estil de traducció...",
    contributionNotFound: "No s'ha trobat la contribució.",
    contributionsAreDisabledByTheVideo: "El propietari del vídeo ha desactivat les contribucions.",
    conversationArchived: "S'ha arxivat la conversa.",
    conversationNotFound: "No s'ha trobat la conversa.",
    conversations: "Converses",
    copyInviteCode: "Copia el codi d'invitació",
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
    createYourFirstCircleForAnime: "Creeu el vostre primer cercle per a anime, temes de discussió o clubs de fans de canals!",
    creatorViewerOnKurotube: "Creador i espectador a KuroTube.",
    creatorLiveStreamsWillAppearHere: "Les emissions en directe del creador apareixeran aquí automàticament.",
    creatorQuickTemplates: "Plantilles ràpides del creador",
    curatedMultiSeasonEpisodesAutoTracked: "Episodis de diverses temporades seleccionats, progrés seguit automàticament i gestió de la llista de seguiment.",
    curatedVideoAndAnimationCreatorOn: "Creador de vídeo i animació seleccionat a KuroTube.",
    daytime: "De dia",
    decline: "Rebutja",
    declineRequest: "Rebutja la sol·licitud",
    deleteCategory: "Suprimeix la categoria",
    deleteComment: "Suprimeix el comentari",
    deleteMessage: "Suprimeix el missatge",
    deletePost: "Suprimeix la publicació",
    demoteToMember: "Baixa a membre",
    describeTheFocusOfThisCircle: "Descriviu l'enfocament d'aquest cercle...",
    directMessages: "Missatges directes",
    discoverSeries: "Descobreix sèries",
    discussion: "Discussió",
    discussionPosted: "S'ha publicat la discussió!",
    dislikeComment: "No m'agrada el comentari",
    dismissCard: "Descarta la targeta",
    doesNotMeetSyncOrAudio: "Encara no compleix els estàndards de sincronització o qualitat d'àudio.",
    downloadPausedBecauseDownloadOverWi: "S'ha posat en pausa la baixada perquè «Baixa només amb Wi-Fi» està activat a la xarxa mòbil.",
    downloadPausedBecauseDownloadOverWi_2: "S'ha posat en pausa la baixada perquè el mode «Baixa només amb Wi-Fi» està actiu a la xarxa mòbil.",
    downloadPngMemoryCard: "Baixa la targeta de record PNG",
    downloadVideoSaveOffline: "Baixa el vídeo (desa fora de línia)",
    dropped: "Abandonat",
    dubbingAudioFormatMustBeMp3: "El format d'àudio de doblatge ha de ser .mp3, .wav, .ogg, .webm, .m4a o .mp4.",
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
    editingMessage: "S'està editant el missatge...",
    emojiReaction: "Reacció amb emoji",
    enterACircleInviteCode: "Introduïu un codi d'invitació de cercle.",
    episodeTitleAndReferenceVideoAre: "Cal el títol de l'episodi i el vídeo de referència.",
    episodes: "episodis",
    episodesWatched: "episodis vistos",
    eventNotFound: "No s'ha trobat l'esdeveniment.",
    eventTitle: "Títol de l'esdeveniment",
    exampleMangaSpoilers: "exemple: manga-spoilers",
    exampleMechaAnimeFanClub: "Exemple: club de fans d'anime mecha",
    exampleSpecialEpisodeWatchParty: "Exemple: festa de visualització d'episodi especial",
    exploreCircles: "Explora els cercles",
    exploreVideos: "Explora els vídeos",
    failedToCreateCircle: "No s'ha pogut crear el cercle.",
    failedToCreateEvent: "No s'ha pogut crear l'esdeveniment.",
    failedToCreateGroup: "No s'ha pogut crear el grup.",
    failedToCreateQuestRequest: "No s'ha pogut crear la sol·licitud de missió.",
    failedToCreateRoom: "No s'ha pogut crear la sala.",
    failedToExportMemoryCard: "No s'ha pogut exportar la targeta de record.",
    failedToGenerateMemoryPng: "No s'ha pogut generar el PNG de record.",
    failedToImportPlaylistsJson: "No s'ha pogut importar el JSON de llistes de reproducció.",
    failedToInitialize2dCanvasContext: "No s'ha pogut inicialitzar el context de llenç 2D.",
    failedToPostSeriesDiscussion: "No s'ha pogut publicar la discussió de la sèrie.",
    failedToProcessAvatar: "No s'ha pogut processar l'avatar: ",
    failedToProcessBanner: "No s'ha pogut processar el bàner: ",
    failedToProcessQuestClaim: "No s'ha pogut processar la reclamació de la missió.",
    failedToQuoteRepost: "No s'ha pogut citar la republicació.",
    failedToRenderMemoryCardPreview: "No s'ha pogut representar la vista prèvia de la targeta de record.",
    failedToRepost: "No s'ha pogut tornar a publicar.",
    failedToSavePost: "No s'ha pogut desar la publicació.",
    failedToSaveProfile: "No s'ha pogut desar el perfil",
    failedToSaveSettings: "No s'ha pogut desar la configuració.",
    failedToSendChatRoomMessage: "No s'ha pogut enviar el missatge de la sala de xat.",
    failedToSendComment: "No s'ha pogut enviar el comentari.",
    failedToSendMessage: "No s'ha pogut enviar el missatge.",
    failedToSendToThisUser: "No s'ha pogut enviar a aquest usuari.",
    failedToShareVideoToChat: "No s'ha pogut compartir el vídeo al xat.",
    failedToUnfollow: "No s'ha pogut deixar de seguir",
    failedToUpdateFollowStatus: "No s'ha pogut actualitzar l'estat de seguiment",
    failedToUpdateMembership: "No s'ha pogut actualitzar la pertinença.",
    failedToUpdateWatchlist: "No s'ha pogut actualitzar la llista de seguiment.",
    fanForum: "Fòrum de fans",
    fanForumOpenFollowersCanAlso: "Fòrum de fans obert — els seguidors també poden crear publicacions.",
    featuredAnimatedSeriesOnKurotube: "Sèries animades destacades a KuroTube.",
    featuredPostPinnedToTop: "Publicació destacada fixada a dalt",
    flashbackOfWatchedVideosMomentClips: "Record de vídeos vistos, clips de moments i insígnies d'anys anteriors",
    followAtLeast1SeriesFirst: "Seguiu almenys 1 sèrie primer per exportar els horaris al vostre calendari (.ics).",
    followCreatorsFirstToAddThem: "Seguiu primer els creadors per afegir-los a una categoria.",
    followThisChannel: "segueix aquest canal",
    followYourFavoriteCreatorsBelowSo: "Seguiu els vostres creadors preferits a sota perquè apareguin directament a la vostra llista de subscripcions i categories.",
    followedChannelsHaveNoVideoUploads: "Els canals seguits encara no tenen vídeos penjats.",
    followerDiscussionForum: "Fòrum de discussió de seguidors",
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
    haveAnInviteCodeEnterCode: "Teniu un codi d'invitació? Introduïu el codi...",
    hideFollowingList: "Amaga la llista de seguits",
    hideSceneStrip: "Amaga la tira d'escenes",
    hideSpoilers: "Amaga els espòilers",
    highQualityAnimationMusicVideoAnd: "Canal d'animació, vídeo musical i documental independent d'alta qualitat.",
    history: "Historial",
    historyOptions: "Opcions de l'historial",
    image: "Imatge",
    imagePreview: "Vista prèvia de la imatge",
    importJson: "Importa JSON",
    inProgress: "En curs",
    incognitoModeIsActiveCurrentWatches: "El mode d'incògnit està actiu: les visualitzacions actuals i els elements de la caixa forta privada mai no s'afegeixen als records.",
    incomingMessageRequests: "Sol·licituds de missatges entrants",
    independentCreativeChannelOnKurotubeShowcasing: "Canal creatiu independent a KuroTube que mostra animació original, vídeos musicals de J-pop, documentals entre bastidors i obres visuals exclusives.",
    interactionVisibility: "Interacció i visibilitat",
    invalidChatRoomName: "Nom de sala de xat no vàlid.",
    invalidReleaseTime: "Hora de publicació no vàlida.",
    invalidSeasonForThisSeries: "Temporada no vàlida per a aquesta sèrie.",
    inviteCodeIsInvalidOrExpired: "El codi d'invitació no és vàlid o ha caducat.",
    inviteCodeUpdated: "S'ha actualitzat el codi d'invitació.",
    isNotSomeoneYouFollowAccept: "no és algú que seguiu. Voleu acceptar la sol·licitud de missatge?",
    isTyping: "està escrivint...",
    join: "Uneix-t'hi",
    joinRequestSentToModerators: "S'ha enviat la sol·licitud d'unió als moderadors!",
    joinRequests: "Sol·licituds d'unió",
    joinRoom: "Uneix-te a la sala",
    joinThisCircleFirstToSend: "Uniu-vos primer a aquest cercle per enviar missatges.",
    joinedOnOct142025: "S'ha unit el 14 d'octubre de 2025",
    k: "K",
    kickMember: "Expulsa el membre",
    kidsProfileName: "Nom del perfil infantil...",
    kurotubeStickers: "Adhesius de KuroTube",
    kurotubeUser: "Usuari de KuroTube",
    languageAndSubtitleSupportIsAvailable: "La compatibilitat d'idioma i subtítols està disponible en indonesi, anglès (EUA), anglès (Regne Unit), japonès, coreà, mandarí, espanyol, francès, alemany, portuguès, àrab, tailandès, vietnamita i rus.",
    languageAndTrackLabelAreRequired: "Cal l'idioma i l'etiqueta de la pista.",
    languageCodeIsRequired: "Cal el codi d'idioma.",
    latest: "Els darrers",
    latestAnimation: "Animació més recent",
    levelTier: "Nivell",
    library: "Biblioteca",
    liked: "Agradat",
    likedClip: "Clip agradat",
    likedVideos: "Vídeos agradats",
    likedVideos_2: "Vídeos agradats",
    linkCopied: "S'ha copiat l'enllaç!",
    linkVideo: "Enllaça el vídeo",
    links: "Enllaços",
    loadingChannel: "S'està carregant el canal...",
    loadingCircle: "S'està carregant el cercle...",
    loadingCircles: "S'estan carregant els cercles...",
    loadingComments: "S'estan carregant els comentaris...",
    loadingMemoriesArchive: "S'està carregant l'arxiu de records...",
    loadingQuestBoard: "S'està carregant el tauler de missions...",
    loadingSchedule: "S'està carregant l'horari...",
    loadingSeries: "S'està carregant la sèrie...",
    m: "M",
    managePlaylistsInStudio: "Gestiona les llistes de reproducció a l'Estudi",
    markAsSpoiler: "Marca com a espòiler",
    markCommentAsSpoiler: "Marca el comentari com a espòiler",
    markWatched: "Marca com a vist",
    maximum9ImagesPerPost: "Màxim 9 imatges per publicació.",
    maximumGifFileSizeIs15: "La mida màxima del fitxer GIF és de 15 MB",
    member: "Membre",
    memberBannedFromCircle: "S'ha prohibit el membre del cercle.",
    memberKicked: "S'ha expulsat el membre.",
    members: "Membres",
    membersList: "Llista de membres",
    memoriesCategoryFilter: "Filtre de categoria de records",
    memoriesTimezone: "Zona horària dels records",
    memoryCardIsReadyToShare: "La targeta de record està a punt per compartir!",
    memoryCardSharingCancelled: "S'ha cancel·lat la compartició de la targeta de record.",
    message: "Missatge",
    messageFilteredSmartFilterBlockedWords: "Missatge filtrat (filtre intel·ligent / paraules bloquejades) — Toqueu per mostrar",
    messageRequestAccepted: "S'ha acceptat la sol·licitud de missatge!",
    messageRequestDeclined: "S'ha rebutjat la sol·licitud de missatge.",
    messageUpdated: "S'ha actualitzat el missatge.",
    more: "més",
    moreInfo: "Més informació",
    moreOptions: "Més opcions",
    mostRelevant: "Els més rellevants",
    mostVideos: "Més vídeos",
    mostViewed: "Els més vistos",
    music: "Música",
    muteChatNotifications: "Silencia les notificacions del xat",
    muteRemoved: "S'ha tret el silenci.",
    muteUser: "Silencia l'usuari",
    myCircles: "Els meus cercles",
    myClip: "El meu clip",
    mySubmissions: "Els meus enviaments",
    new1On1Chat: "Xat nou 1 a 1",
    newCategory: "Categoria nova",
    newCategory_2: "Categoria nova",
    newCategoryCreated: "S'ha creat una categoria nova!",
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
    noCategoriesYetTapNewCategory: "Encara no hi ha categories. Toqueu «+ Categoria nova» per crear-ne una.",
    noChannelCategoriesYet: "Encara no hi ha categories de canal.",
    noChannelsInThisCategoryYet: "Encara no hi ha canals en aquesta categoria.",
    noCirclesFoundYet: "Encara no s'han trobat cercles",
    noCommentsYetBeTheFirst: "Encara no hi ha comentaris. Sigueu la primera persona a comentar!",
    noCommentsYetBeTheFirst_2: "Encara no hi ha comentaris. Sigueu la primera persona!",
    noConversationsInThisTabYet: "Encara no hi ha converses en aquesta pestanya.",
    noDiscussionsYet: "Encara no hi ha discussions.",
    noEpisodesAddedToThisSeason: "Encara no s'han afegit episodis a aquesta temporada.",
    noFollowedChannelsYet: "Encara no hi ha canals seguits",
    noHistoryMatchesYourFilters: "Cap historial no coincideix amb els vostres filtres.",
    noLiveStreamsRightNow: "Ara mateix no hi ha emissions en directe",
    noMatchingCategories: "Sense categories coincidents.",
    noMatchingSeriesFound: "No s'ha trobat cap sèrie coincident.",
    noMessagesYet: "Encara no hi ha missatges",
    noMessagesYetStartAConversation: "Encara no hi ha missatges. Inicieu una conversa o compartiu el vostre vídeo preferit!",
    noPostsInThisCategoryYet: "Encara no hi ha publicacions en aquesta categoria.",
    noPostsInThisCircleYet: "Encara no hi ha publicacions en aquest cercle.",
    noRequestsMatchingThisFilter: "Cap sol·licitud no coincideix amb aquest filtre.",
    noScheduledEpisodesMatchThisFilter: "Cap episodi programat no coincideix amb aquest filtre.",
    noSpamHarmfulLinksOrUnmarked: "Sense correu brossa, enllaços nocius ni espòilers sense marcar.",
    noVideos: "Sense vídeos",
    noVideosInThisCollectionYet: "Encara no hi ha vídeos en aquesta col·lecció.",
    noVideosToPlay: "No hi ha vídeos per reproduir",
    noWatchActivityYet: "Encara no hi ha activitat de visualització.",
    noWatchPartyEventsScheduledYet: "Encara no hi ha esdeveniments de festa de visualització programats.",
    noWatchlistItemsInThisStatus: "Sense elements de la llista de seguiment en aquest estat.",
    none: "Cap",
    notAuthorizedToDeleteThisMessage: "No esteu autoritzat a suprimir aquest missatge.",
    notAuthorizedToEditThisPost: "No esteu autoritzat a editar aquesta publicació.",
    notificationPreferenceUpdated: "S'ha actualitzat la preferència de notificació.",
    off0s: "Desactivat (0 s)",
    offAir: "Fora d'antena",
    oldestReleases: "Publicacions més antigues",
    onKurotube: "a KuroTube",
    onAir: "EN ANTENA",
    ongoing: "En curs",
    onlyCreatorsOrAdminsCanManage: "Només els creadors o administradors poden gestionar sèries.",
    onlyTheCircleOwnerCanChange: "Només el propietari del cercle pot canviar els rols de moderador.",
    onlyTheCircleOwnerOrModerators: "Només el propietari del cercle o els moderadors poden fer aquesta acció.",
    onlyTheClaimerOrAnAdmin: "Només el reclamant o un administrador pot alliberar aquesta reclamació.",
    onlyTheVideoOwnerCanChange: "Només el propietari del vídeo pot canviar els permisos de contribució.",
    onlyTheVideoOwnerOrAn: "Només el propietari del vídeo o un administrador poden aprovar/rebutjar aquesta contribució.",
    openHistory: "Obre l'historial",
    openVideoDetails: "Obre els detalls del vídeo",
    originalPostNotFound: "No s'ha trobat la publicació original.",
    pauseHistory: "Posa en pausa l'historial",
    pendingApproval: "Pendent d'aprovació",
    personalized: "Personalitzat",
    photo: "Foto",
    photoGallery: "Galeria de fotos",
    pin: "Fixa",
    pinChat: "Fixa el xat",
    pinPost: "Fixa la publicació",
    planToWatch: "Pla per mirar",
    playAll: "Reprodueix-ho tot",
    playInShorts: "Reprodueix a Shorts",
    playNow: "Reprodueix ara",
    playlistMenu: "Menú de la llista de reproducció",
    playlistName: "Nom de la llista de reproducció...",
    playlistOptions: "Opcions de la llista de reproducció",
    playlistTitle: "Títol de la llista de reproducció",
    playlistsExportedToJson: "S'han exportat les llistes de reproducció a JSON!",
    pleaseSignInFirstToSave: "Primer inicieu sessió per desar a la llista de seguiment.",
    pleaseSignInFirstToSubmit: "Primer inicieu sessió per enviar una contribució.",
    pleaseSignInFirst: "Primer inicieu sessió.",
    pleaseSignInToFollowThis: "Inicieu sessió per seguir aquesta sèrie.",
    pleaseSignInToMarkEpisodes: "Inicieu sessió per marcar episodis.",
    pleaseSignInToSubmitA: "Inicieu sessió per enviar una valoració.",
    pollNotFound: "No s'ha trobat l'enquesta.",
    postContainsSpoilers: "La publicació conté espòilers",
    postContentCannotBeEmpty: "El contingut de la publicació no pot estar buit.",
    postDeleted: "S'ha suprimit la publicació.",
    postLinkCopiedToClipboard: "S'ha copiat l'enllaç de la publicació al porta-retalls",
    postLinkCopied: "S'ha copiat l'enllaç de la publicació!",
    postNewQuest: "Publica una missió nova",
    postNotFound: "No s'ha trobat la publicació.",
    postOptions: "Opcions de la publicació",
    postPinnedToTopOfFeed: "Publicació fixada a dalt del canal",
    postPinned: "S'ha fixat la publicació.",
    postScheduledForAutomaticPublishing: "Publicació programada per a publicació automàtica.",
    postUpdated: "S'ha actualitzat la publicació.",
    posting: "S'està publicant...",
    posts: "Publicacions",
    prev: "Anterior",
    previousDate: "Data anterior",
    previousDay: "Dia anterior",
    previousMonth: "Mes anterior",
    privateApprovalCode: "Privat (aprovació / codi)",
    privateFollowingList: "Llista privada de seguits",
    privateVideos: "Vídeos privats",
    profileAndChannelUpdated: "S'han actualitzat el perfil i el canal!",
    publicInstantJoin: "Públic (unió instantània)",
    publicOpenForum: "Públic • Fòrum obert",
    publicVideos: "Vídeos públics",
    publish: "Publica",
    publishEvent: "Publica l'esdeveniment",
    publishFailed: "Ha fallat la publicació",
    publishRequest: "Sol·licitud de publicació",
    questBoard: "Tauler de missions",
    questClaimReleased: "S'ha alliberat la reclamació de la missió.",
    questClaimedSubmitYourTrack: "Missió reclamada! Envieu la vostra pista.",
    questRequestPublished: "S'ha publicat la sol·licitud de missió!",
    quoteRepostPublished: "S'ha publicat la republicació amb cita!",
    ratingScoreMustBeBetween1: "La puntuació ha d'estar entre 1 i 10.",
    ratings: "valoracions",
    recentConversations: "Converses recents",
    recentlyAdded: "Afegits recentment",
    recentlyFollowed: "Seguits recentment",
    recentlySubscribed: "Subscrits recentment",
    referenceVideoNotFoundInDatabase: "No s'ha trobat el vídeo de referència a la base de dades.",
    refreshMemories: "Actualitza els records",
    rejectionNote: "Nota de rebuig:",
    relatedZone: "Zona relacionada",
    releaseCalendar: "Calendari de publicació",
    releaseScheduleNotFound: "No s'ha trobat el calendari de publicació.",
    release: "Publicació:",
    released: "Publicat",
    remind: "Recorda",
    remindMe: "Recorda-m'ho",
    reminded: "Recordat",
    reminderEnabledYouWillBeNotified: "Recordatori activat! Us avisarem quan es publiqui.",
    reminderRemoved: "S'ha tret el recordatori.",
    reminderTurnedOff: "S'ha desactivat el recordatori.",
    removeAttachedVideo: "Treu el vídeo adjunt",
    removeFromHistory: "Treu de l'historial",
    removeFromHistory_2: "Treu de l'historial",
    removeLink: "Treu l'enllaç",
    removeNewImage: "Treu la imatge nova",
    removeOption: "Treu l'opció",
    removedFromWatchHistory: "S'ha tret de l'historial de visualització",
    removedFromWatchLater: "S'ha tret de Mira més tard",
    reply: "Respon",
    replyAdded: "S'ha afegit la resposta",
    replyToMessage: "Respon al missatge",
    replyingTo: "Responent a",
    reportCircle: "Denuncia el cercle",
    reportMessage: "Denuncia el missatge",
    reportPost: "Denuncia la publicació",
    repost: "Torna a publicar",
    repostPreview: "Vista prèvia de la republicació",
    repostedToFeed: "S'ha tornat a publicar al canal!",
    requestDeclined: "S'ha rebutjat la sol·licitud.",
    requestNotFound: "No s'ha trobat la sol·licitud.",
    requestToJoin: "Sol·licita unir-t'hi",
    resetDraft: "Restableix l'esborrany",
    resetDraft_2: "Restableix l'esborrany",
    resumeHistory: "Reprèn l'historial",
    rsvpCancelled: "S'ha cancel·lat la confirmació.",
    rules1PerLine: "Normes (1 per línia)",
    saveChanges: "Desa els canvis",
    saveChannelToCategory: "Desa el canal a la categoria",
    saveChannelTo: "Desa el canal a...",
    saveToWatchLater: "Desa a Mira més tard",
    savedOffline: "Desat fora de línia",
    savedPlaylistsArePrivate: "Les llistes de reproducció desades són privades",
    savedTitles: "Títols desats",
    savedToWatchLater: "S'ha desat a Mira més tard",
    scheduleAsTimeCapsuleConfidentialUntil: "Programa com a càpsula del temps (confidencial fins al desbloqueig)",
    schedulePost: "Programa la publicació",
    scheduleRelease: "Programa la publicació",
    scheduleWatchParty: "Programa la festa de visualització",
    searchCategories: "Cerca categories",
    searchCategories_2: "Cerca categories...",
    searchCategory: "Cerca una categoria",
    searchCircleNameOrTopic: "Cerca el nom del cercle o #tema...",
    searchConversations: "Cerca converses",
    searchConversations_2: "Cerca converses...",
    searchInChat: "Cerca al xat",
    searchKurotubeVideosToAttach: "Cerca vídeos de KuroTube per adjuntar...",
    searchMessagesOrVideoTitles: "Cerca missatges o títols de vídeos...",
    searchNameOrUsername: "Cerca nom o @nom d'usuari...",
    searchPosts: "Cerca publicacions",
    searchPostsOrTopics: "Cerca publicacions o temes...",
    searchSeriesOrTag: "Cerca sèries o #etiqueta...",
    searchUsersToDm: "Cerca usuaris per enviar missatge directe...",
    searchVideoOrLanguage: "Cerca vídeo o idioma...",
    searchVideoTitle: "Cerca el títol del vídeo...",
    searchVideoTitlesOrCreatorsIn: "Cerca títols de vídeos o creadors a l'historial...",
    seasonNotFound: "No s'ha trobat la temporada.",
    seasonTitleIsRequired: "Cal el títol de la temporada.",
    seasonsArchiveWatchlist: "Arxiu de temporades i llista de seguiment",
    selectAVideoForWatchParty: "Seleccioneu un vídeo per a la festa de visualització.",
    selectAtLeast1OtherMember: "Seleccioneu almenys 1 altre membre per crear un xat de grup.",
    selectOrStartAChat: "Seleccioneu o inicieu un xat",
    selectVideo: "Seleccioneu un vídeo",
    sendMessage: "Envia un missatge",
    sendRealTime1On1: "Envieu missatges 1 a 1 en temps real o creeu grups de fins a 50 membres amb compartició de vídeos de KuroTube.",
    sendRoomMessage: "Envia un missatge de sala",
    seriesCatalog: "Catàleg de sèries",
    seriesNotFound: "No s'ha trobat la sèrie.",
    seriesSpotlight: "SÈRIES DESTACADES",
    seriesTitleIsRequired: "Cal el títol de la sèrie.",
    seriesLevelDiscussionIsSeparateFrom: "La discussió a nivell de sèrie és independent dels comentaris d'episodis individuals i del danmaku.",
    shareAClipAnimeTheoryOr: "Comparteix un clip, una teoria d'anime o la teva propera actualització...",
    shareAPreviewTheoryOrNext: "Comparteix una vista prèvia, una teoria o la propera actualització...",
    shareAnnouncementsProductionClipsOrQuestions: "Comparteix anuncis, clips de producció o preguntes...",
    shareLink: "Comparteix l'enllaç",
    shareMemoryCard: "Comparteix la targeta de record",
    sharePost: "Comparteix la publicació",
    shareTheoriesOrSeriesLevelReview: "Comparteix teories o ressenya a nivell de sèrie...",
    shareToDynamicPostsFeed: "Comparteix al canal de publicacions dinàmiques",
    shareVideoLink: "Comparteix l'enllaç del vídeo",
    shareVideoToChatPost: "Comparteix el vídeo al xat / publicació",
    showAllCategories: "Mostra totes les categories",
    showOrHideSceneStrip: "Mostra o amaga la tira d'escenes",
    shows: "Programes",
    signInToClaimRequests: "Inicieu sessió per reclamar sol·licituds.",
    signInToCreateAPlaylist: "Inicieu sessió per crear una llista de reproducció.",
    signInToCreateASubtitle: "Inicieu sessió per crear una sol·licitud de subtítols/doblatge.",
    signInToDiscussThisSeries: "Inicieu sessió per parlar d'aquesta sèrie.",
    signInToEnableReleaseReminders: "Inicieu sessió per activar els recordatoris de publicació.",
    signInToExportFollowedSeries: "Inicieu sessió per exportar el calendari de sèries seguides.",
    signInToFollowThisSeries: "Inicieu sessió per seguir aquesta sèrie.",
    signInToLikePosts: "Inicieu sessió per agradar publicacions.",
    signInToManageYourWatchlist: "Inicieu sessió per gestionar la vostra llista de seguiment",
    signInToMarkEpisodeProgress: "Inicieu sessió per marcar el progrés de l'episodi.",
    signInToRateThisSeries: "Inicieu sessió per valorar aquesta sèrie.",
    signInToReviewContributions: "Inicieu sessió per revisar contribucions.",
    signInToSave: "Inicieu sessió per desar",
    signInToSaveToWatch: "Inicieu sessió per desar a Mira més tard",
    signInToSaveToYour: "Inicieu sessió per desar a la vostra llista de seguiment.",
    signInToSendVideosTo: "Inicieu sessió per enviar vídeos a xats directes o de grup.",
    signInToSharePosts: "Inicieu sessió per compartir publicacions.",
    signInToUpvoteRequests: "Inicieu sessió per votar a favor de sol·licituds.",
    signInToUpvote: "Inicieu sessió per votar a favor.",
    signInToViewFollowedChannels: "Inicieu sessió per veure els canals seguits",
    signInToVoteInPolls: "Inicieu sessió per votar a les enquestes.",
    signInToYourKurotubeAccount: "Inicieu sessió al vostre compte de KuroTube per enviar missatges directes i unir-vos a xats de grup en temps real.",
    simulcastReleaseCalendar: "Calendari de publicació simultània",
    slowModeSeconds: "Mode lent (segons)",
    sortBy: "Ordena per",
    start1On1Chat: "Inicia un xat 1 a 1",
    startWatchingAnyVideoOrShort: "Comenceu a mirar qualsevol vídeo o Short — la vostra activitat apareixerà aquí mateix.",
    startsAt: "Comença a",
    subProfileWithKidFriendlyContent: "Subperfil amb filtre de contingut apte per a infants",
    submitTrack: "Envia la pista",
    subscriptionOptions: "Opcions de subscripció",
    subscriptionsExportedToOpml: "S'han exportat les subscripcions a OPML",
    subscriptionsFeed: "Canal de subscripcions",
    subtitleDubbingQuestBoard: "Tauler de missions de subtítols i doblatge",
    subtitleFileHasNoValidDialogue: "El fitxer de subtítols no té diàlegs vàlids.",
    subtitleFormatMustBeVttSrt: "El format de subtítols ha de ser .vtt, .srt o .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Toqueu qualsevol data destacada per inspeccionar les publicacions",
    tapCardForProfileFullCatalog: "Toqueu la targeta per al perfil i el catàleg complet",
    targetEpisode: "Episodi objectiu",
    targetUserNotFound: "No s'ha trobat l'usuari objectiu.",
    targetVideo: "Vídeo objectiu",
    targetVideoNotFound: "No s'ha trobat el vídeo objectiu.",
    tellViewersAboutYourChannelAnd: "Expliqueu als espectadors el vostre canal i el calendari de pujades...",
    the15MinutePostEditWindow: "Ha caducat la finestra d'edició de publicacions de 15 minuts.",
    theAccountOwnerHasHiddenSaved: "El propietari del compte ha amagat les llistes de reproducció desades segons les seves preferències de privacitat.",
    theChannelOwnerHasTemporarilyDisabled: "El propietari del canal ha desactivat temporalment les publicacions dels seguidors.",
    theCreatorDisabledCommunityContributionsFor: "El creador ha desactivat les contribucions de la comunitat per a aquest vídeo.",
    thisRequestHasAlreadyBeenFulfilled: "Aquesta sol·licitud ja s'ha satisfet.",
    thisUserDoesNotAcceptIncoming: "Aquest usuari no accepta missatges entrants.",
    timeCapsule: "Càpsula del temps",
    timeCapsuleMode: "Mode càpsula del temps",
    timeCapsuleUnlockTime: "Hora de desbloqueig de la càpsula del temps",
    timeCapsuleCommentContentIsLocked: "El contingut del comentari de la càpsula del temps està bloquejat fins a l'hora de desbloqueig.",
    today: "AVUI",
    toggleWatchlist: "Activa/desactiva la llista de seguiment",
    tomorrow1200: "Demà 12:00",
    tonight1900: "Avui 19:00",
    topComments: "Comentaris principals",
    topRated: "Els més ben valorats",
    topic: "Tema",
    topicTag: "Etiqueta del tema",
    totalEpisodes: "Total d'episodis",
    trackType: "Tipus de pista",
    translateComment: "Tradueix el comentari",
    tryChangingYourSearchKeywordsOr: "Proveu de canviar les paraules clau de cerca o de seleccionar el filtre «Tots».",
    unableToOpenConversation: "No s'ha pogut obrir la conversa.",
    unableToOpenDmConversation: "No s'ha pogut obrir la conversa de missatge directe.",
    unclaim: "Allibera",
    unfollow: "Deixa de seguir",
    unfollowedSeries: "S'ha deixat de seguir la sèrie.",
    unsupportedFormatChoosePngJpgJpeg: "Format no compatible. Trieu .png, .jpg, .jpeg, .heic o .gif",
    upTo9Images: "Fins a 9 imatges",
    uploadImage: "Penja una imatge",
    user: "Usuari",
    videoFeed: "Canal de vídeos",
    videoLinkCopied: "S'ha copiat l'enllaç del vídeo!",
    videoOptions: "Opcions de vídeo",
    videoRemovedFromWatchHistory: "S'ha tret el vídeo de l'historial de visualització.",
    videoSentToNewChat: "S'ha enviat el vídeo al xat nou!",
    videoSharedToConversation: "S'ha compartit el vídeo a la conversa!",
    videoSharedToDynamicPostsFeed: "S'ha compartit el vídeo al canal de publicacions dinàmiques!",
    videosYouSavedToWatchLater: "Vídeos que heu desat per mirar més tard.",
    videosYouWatchWillAutomaticallyAppear: "Els vídeos que mireu apareixeran automàticament aquí.",
    viewChannel: "Mostra el canal →",
    viewFullWeeklySchedule: "Mostra l'horari setmanal complet",
    viewKurowrapped: "Mostra KuroWrapped",
    viewPlaylist: "Mostra la llista de reproducció",
    viewPlaylistDetails: "Mostra els detalls de la llista de reproducció",
    viewSeries: "Mostra la sèrie",
    viewVideo: "Mostra el vídeo",
    viewVideoFeed: "Mostra el canal de vídeos",
    viewer: "espectador",
    viewingFollowersList: "S'està veient la llista de seguidors",
    visual: "Visual:",
    vote: "Vota",
    votes: "vots",
    votes_2: "Vots",
    watchHistory: "Historial de visualització",
    watchHistoryIsEmpty: "L'historial de visualització és buit",
    watchHistoryRecordingPaused: "S'ha posat en pausa l'enregistrament de l'historial de visualització.",
    watchHistoryRecordingResumed: "S'ha reprès l'enregistrament de l'historial de visualització.",
    watchParty: "Festa de visualització",
    watchPartyEventTitleIsRequired: "Cal el títol de l'esdeveniment de festa de visualització.",
    watchPartyScheduleCreated: "S'ha creat el programa de festa de visualització!",
    watchSeries: "Mira la sèrie",
    watching: "Mirant",
    watchlist: "Llista de seguiment",
    watchlistCompletion: "Finalització de la llista de seguiment",
    watchlistStatus: "Estat de la llista de seguiment",
    watchlistStatus_2: "Estat de la llista de seguiment",
    watchlistUpdated: "S'ha actualitzat la llista de seguiment",
    whenYouWatchAnimeCreateHighlight: "Quan mireu anime, creeu clips destacats o desbloquegeu insígnies avui, aquests moments reapareixeran en aquesta data l'any vinent.",
    wordFilterCommaSeparated: "Filtre de paraules (separades per comes)",
    words: "paraules",
    writeAConfidentialMessageForThe: "Escriviu un missatge confidencial per al futur...",
    writeAMessageOrAttachMedia: "Primer escriviu un missatge o adjunteu contingut.",
    writeAMessageAttachAnImage: "Escriviu un missatge, adjunteu una imatge o trieu un vídeo per enviar.",
    writeAMessage: "Escriviu un missatge...",
    writeAReply: "Escriviu una resposta...",
    writeYourPostContentFirst: "Primer escriviu el contingut de la vostra publicació",
    yesterday: "Ahir",
    you: "Vós",
    youAreBannedFromThisCircle: "Esteu prohibit en aquest cercle.",
    youAreNotAMemberOf: "No sou membre d'aquesta conversa.",
    youCannotBlockOrMuteYour: "No podeu bloquejar ni silenciar el vostre propi compte.",
    youCannotEditThisMessage: "No podeu editar aquest missatge.",
    youCannotMessageYourOwnAccount: "No podeu enviar missatges al vostre propi compte.",
    youDoNotHavePermissionTo: "No teniu permís per editar sèries d'un altre creador.",
    youHaveNotSubmittedAnyContributions: "Encara no heu enviat cap contribució.",
    youLeftTheCircle: "Heu sortit del cercle.",
    yourAccountIsCurrentlyRestricted: "El vostre compte està restringit actualment.",
    yourAccountIsSuspendedAndCannot: "El vostre compte està suspès i no pot fer interaccions socials.",
    yourCategory: "La vostra categoria",
    yourCustomPlaylistsAndWatchLater: "Les vostres llistes de reproducció personalitzades i la col·lecció Mira més tard.",
    yourRating110: "La vostra valoració (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] detectat",
    speakerLabelsDetected: " • Etiquetes de parlant detectades",
    areAutoDetected: " es detecten automàticament).",
    atOnce: " alhora.",
    selectChannelVideo: "-- Seleccioneu un vídeo del canal --",
    optional: "(Opcional)",
    addEpisodeToSeason: "+ Afegeix un episodi a la temporada",
    addOption: "+ Afegeix una opció",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: emissió en directe de baixa latència directament des de la càmera amb testimonis de sala per creador.",
    msg_100Standard: "100 (estàndard)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live o Livepeer Studio: ingereixen fluxos RTMP d'aplicacions OBS/mòbils i distribueixen URL HLS (.m3u8) al reproductor de KuroTube.",
    msg_250Strict: "250 (estricte)",
    msg_3MeanwhileUseThePremiereFeature: "3. Mentrestant, utilitzeu la funció Estrena per a festes de visualització sincronitzades amb sala d'espera i xat en directe real.",
    msg_30QuickTest: "30 (prova ràpida)",
    aRevokedApiKeyCannotBe: "No es pot girar una clau d'API revocada. Creeu una clau nova.",
    aRevokedWebhookCannotBeRe: "No es pot tornar a activar un webhook revocat.",
    aBExperimentStarted: "S'ha iniciat l'experiment A/B!",
    aBExperiments: "Experiments A/B",
    aBExperimentsTitleThumbnail: "Experiments A/B (títol i miniatura)",
    aVDurationDelta: "Diferència de durada A/V",
    accountSuspensionBan: "Suspensió del compte (prohibició)",
    activeEventsOnVideo: "Esdeveniments actius al vídeo",
    activeThumbnailPreview: "Vista prèvia de la miniatura activa",
    addCard: "Afegeix una targeta",
    addChapter: "Afegeix un capítol",
    addCharacterVoiceActorMusicLocation: "Afegeix personatge, actor de veu, música, ubicació i curiositats a la línia de temps",
    addDescription: "Afegeix una descripció",
    addDetails: "Afegeix detalls",
    addEndScreen: "Afegeix una pantalla final",
    addEventToTimeline: "Afegeix un esdeveniment a la línia de temps",
    addFromGallery: "Afegeix des de la galeria",
    addOption_2: "Afegeix una opció",
    addRecordingLocationAndChooseA: "Afegeix la ubicació de gravació i trieu una zona de categoria de KuroTube",
    addShortsAudio: "Afegeix àudio de Shorts",
    addToPlaylist: "Afegeix a la llista de reproducció",
    addVideoInfoTrivia: "Afegeix informació i curiositats del vídeo",
    addVideoInteractions: "Afegeix interaccions del vídeo",
    addWebhookSubscription: "Afegeix una subscripció de webhook",
    additionalEvidenceNoteOptional: "Nota d'evidència addicional (opcional)",
    adminOnly: "Només administradors.",
    ageRestriction18Only: "Restricció d'edat (només +18)",
    aiContentDisclosed: "S'ha revelat contingut d'IA",
    allAlbums: "Tots els àlbums",
    allChannelVideos: "Tots els vídeos del canal",
    allInteractionsDisabled: "Totes les interaccions desactivades",
    allTime: "Tot el temps",
    allVisibility: "Tota la visibilitat",
    allowCamera: "Permet la càmera",
    allowCameraAndMicrophoneAccessTo: "Permeteu l'accés a la càmera i el micròfon per començar a gravar Shorts.",
    allowCameraAndMicrophoneSoLive: "Permeteu la càmera i el micròfon perquè la vista prèvia en directe es mantingui activa.",
    allowEmbeddingEmbedOembed: "Permet la incrustació (incrustació i oEmbed)",
    allowOtherCreatorsToUseAudio: "Permet que altres creadors utilitzin àudio o clips per a remescles de Shorts.",
    allowPartnerCreatorsToCollaborateAnd: "Permet que els creadors associats col·laborin i enllacin aquest vídeo.",
    allowReactionBarAndFloatingReactions: "Permet la barra de reaccions i les reaccions flotants al llarg de la línia de temps del vídeo.",
    allowReactionDuets: "Permet els duets de reacció",
    allowTheDislikeFeedbackButtonTo: "Permet que el botó de comentaris de no m'agrada aparegui sota el reproductor.",
    allowThisVideoToBeEmbedded: "Permet que aquest vídeo s'incrusti en llocs externs mitjançant incrustació sense crom, oEmbed i RSS.",
    allowViewersToCapturePngWebp: "Permet que els espectadors capturin fotogrames PNG/WebP o gravin bucles curts d'aquest vídeo.",
    allowViewersToClip560s: "Permet que els espectadors retallin segments de 5-60 s per compartir-los en una pàgina de clip.",
    allowViewersToRecordSideBy: "Permet que els espectadors gravin vídeos de reacció costat per costat o imatge dins imatge amb crèdit de la font original.",
    allowViewersToSubmitCommunitySubtitles: "Permet que els espectadors enviïn subtítols comunitaris o pistes de doblatge per a aquest vídeo.",
    allowViewersToWriteAndDiscuss: "Permet que els espectadors escriguin i discuteixin a la secció de comentaris.",
    alreadyLiveAiredNow: "Ja en directe / emès ara",
    alteredOrSyntheticAiContent: "Contingut d'IA alterat o sintètic",
    alternativeVideoResolution: "Resolució de vídeo alternativa",
    alternativeVideoTrackLabel: "Etiqueta de pista de vídeo alternativa",
    anAiUsageDisclosureLabelWill: "S'adjuntarà una etiqueta de revelació d'ús d'IA als detalls del vídeo.",
    anIssueOccurredWhileLoadingThe: "S'ha produït un problema en carregar el tauler de KuroTube Studio.",
    analyticsTimeRange: "Interval de temps d'analítica",
    analyzingVideo: "S'està analitzant el vídeo...",
    anyoneCanDiscover: "Qualsevol pot descobrir",
    apiWebhookUsageMetricsLiveData: "Mètriques d'ús d'API i webhook (dades en directe)",
    apiKeyCreatedSaveItNow: "S'ha creat la clau d'API. Deseu-la ara perquè només es mostra una vegada.",
    apiKeyName: "Nom de la clau d'API",
    apiKeyNameCannotBeEmpty: "El nom de la clau d'API no pot estar buit.",
    apiKeyNotFoundOrDoes: "No s'ha trobat la clau d'API o no us pertany.",
    apiKeyPermanentlyRevoked: "S'ha revocat permanentment la clau d'API.",
    apiKeyRotatedThePreviousKey: "S'ha girat la clau d'API. La clau anterior s'ha desactivat immediatament.",
    appealApproved: "Apel·lació aprovada",
    appealReason: "Motiu de l'apel·lació",
    appealReasonIsRequired: "Cal el motiu de l'apel·lació.",
    appealRecordNotFound: "No s'ha trobat el registre d'apel·lació.",
    appealSentToAdminModerationTeam: "S'ha enviat l'apel·lació a l'equip de moderació d'administradors",
    appears: "Apareix",
    applyVisibility: "Aplica la visibilitat",
    applyWinner: "Aplica el guanyador",
    approvePublishCard: "Aprova i publica la targeta",
    approveShow: "Aprova i mostra",
    asset: "Recurs:",
    attachYourChannelVideoOptional: "Adjunta el vídeo del teu canal (opcional)",
    attributes: "Atributs",
    audience: "Públic",
    audienceRetentionCurvePerSecond: "Corba de retenció del públic (per segon)",
    audioDescriptionAd: "Audiodescripció (AD)",
    audioDescriptionAdTracksMustBe: "Les pistes d'audiodescripció (AD) han de ser de tipus àudio.",
    audioDubbingInstrumentalTrack: "Pista de doblatge d'àudio / instrumental",
    audioDubbingLanguage: "Idioma de doblatge d'àudio",
    audioDubbingTracks: "Pistes de doblatge d'àudio",
    audioSyncOffsetMilliseconds: "Desplaçament de sincronització d'àudio en mil·lisegons",
    audioTrackLabel: "Etiqueta de la pista d'àudio",
    audioTrackLabelEGEnglish: "Etiqueta de la pista d'àudio (p. ex. doblatge en anglès / audiodescripció)",
    audio: "Àudio:",
    auditHistory: "Historial d'auditoria",
    authenticationScopes: "Autenticació i àmbits",
    authenticationIsRequiredToManageThe: "Cal autenticació per gestionar l'API del creador.",
    autoSelectTimerSeconds: "Temporitzador de selecció automàtica (segons)",
    avgLatency: "Latència mitjana",
    avgViews: "visualitzacions mitjanes",
    avgWatch: "Visualització mitjana:",
    back1Second: "Enrere 1 segon",
    backFromDescription: "Torna de la descripció",
    backToStudioCameraGallery: "Torna a càmera i galeria de l'Estudi",
    backdrop: "Fons",
    bearerApiKeyForEndpointTest: "Clau d'API portadora per a la prova d'extrem",
    bestPublishingHours: "Millors hores de publicació",
    blockDanmakuSender: "Bloqueja el remitent del danmaku",
    blockUser: "Bloqueja l'usuari",
    brandSponsorPartnerNameOptional: "Nom de la marca / soci patrocinador (opcional)",
    broadcastPremiereDetails: "Detalls d'emissió i estrena",
    broadcastTitle: "Títol de l'emissió",
    broadcastTitleCannotBeEmpty: "El títol de l'emissió no pot estar buit.",
    broadcastVisibility: "Visibilitat de l'emissió",
    browserWebviewWebrtcSupport: "Compatibilitat amb WebRTC del navegador/WebView:",
    bulkChangeVisibility: "Canvi massiu de visibilitat",
    bulkChangeZone: "Canvi massiu de zona",
    by: "Per",
    calloutText: "Text de crida",
    calls: "crides",
    cameraHidden: "Càmera amagada",
    cameraIsNotReadyEnableCamera: "La càmera no està a punt. Activeu el permís de càmera per gravar.",
    camera: "Càmera:",
    cancelCheck: "Cancel·la la comprovació",
    cancelEdit: "Cancel·la l'edició",
    cancelTimer: "Cancel·la el temporitzador",
    cannotRotateTheSecretOnA: "No es pot girar el secret en un webhook revocat.",
    cardTargetVideo: "Vídeo objectiu de la targeta",
    cardsEndScreens: "Targetes i pantalles finals",
    changeSchedule: "Canvia el programa",
    channelAnalytics: "Analítica del canal",
    chapter: "Capítol",
    chapterEditorTimeline: "Editor de capítols (línia de temps)",
    chapterMarker: "Marcador de capítol",
    chapterName: "Nom del capítol",
    chapterTitle: "Títol del capítol",
    checkCancelledYouCanRetryAnytime: "S'ha cancel·lat la comprovació. Podeu tornar-ho a provar en qualsevol moment sense perdre els canvis de l'esborrany.",
    checkVideoQualityBeforePublishing: "Comprova la qualitat del vídeo abans de publicar",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Comprova metadades, miniatura, solapament/velocitat de subtítols, fotogrames foscos i nivells d'àudio al dispositiu abans de publicar. Només els problemes crítics bloquegen la publicació; els esborranys privats sempre es poden desar.",
    choiceOptions24Options: "Opcions de tria (2–4 opcions)",
    chooseARecordingLimitFrom15: "Trieu un límit de gravació de 15 a 180 segons",
    chooseAVideoFrameOrUpload: "Trieu un fotograma del vídeo o pengeu una imatge personalitzada",
    chooseFileFromDevice: "Trieu un fitxer del dispositiu...",
    chooseMp3AudioFromDevice: "Trieu àudio MP3 del dispositiu",
    chunkedUploadQueue: "Cua de pujada fragmentada",
    cleanChannelStatus: "Estat de canal net",
    clearLanguageSearch: "Esborra la cerca d'idioma",
    clearLocation: "Esborra la ubicació",
    clicks: "Clics:",
    clipLinkCopied: "S'ha copiat l'enllaç del clip!",
    clipPublished: "S'ha publicat el clip!",
    clipTitle: "Títol del clip",
    closeAudioPicker: "Tanca el selector d'àudio",
    closeBroadcastDetails: "Tanca els detalls de l'emissió",
    closeDurationModal: "Tanca el modal de durada",
    closeKurotubeStudio: "Tanca KuroTube Studio",
    closeLiveBroadcast: "Tanca l'emissió en directe",
    closeLiveModal: "Tanca el modal en directe",
    closePost: "Tanca la publicació",
    closeShortsCamera: "Tanca la càmera de Shorts",
    collaboration: "Col·laboració",
    collaborationCommentsClipsReactionDuetRemix: "Col·laboració, comentaris, clips, duet de reacció, remescla i danmaku",
    commaSeparatedTagsAnimeAction: "Etiquetes separades per comes (Anime, Acció...)",
    commentModerationUpdated: "S'ha actualitzat la moderació de comentaris",
    comments: "comentaris",
    comments_2: "Comentaris",
    community: "Comunitat",
    communityViewerPermissions: "Permisos comunitaris i d'espectadors",
    communityContributionReviewQueue: "Cua de revisió de contribucions comunitàries",
    communityContributionsSubDub: "Contribucions comunitàries (subtítols i doblatge)",
    communityGuidelinesViolation: "Infracció de les normes de la comunitat",
    communityPostPublished: "S'ha publicat la publicació comunitària",
    communityPostPublished_2: "S'ha publicat la publicació comunitària!",
    confirmReject: "Confirma el rebuig",
    connectingDeviceCamera: "S'està connectant la càmera del dispositiu...",
    connectingLiveCamera: "S'està connectant la càmera en directe...",
    contentIsIntendedForGeneralAudiences: "El contingut està destinat a públic general, adolescents o adults.",
    contributionRejectedWithReasonSentTo: "Contribució rebutjada amb motiu enviat al remitent.",
    contributor: "Col·laborador:",
    controlWhoCanSeeThisVideo: "Controleu qui pot veure aquest vídeo",
    copiedToClipboard: "S'ha copiat al porta-retalls",
    copy: "Copia",
    copyClipLink: "Copia l'enllaç del clip",
    copyCurl: "Copia cURL",
    copyTheLinkAboveManually: "Copieu l'enllaç anterior manualment.",
    correct: "Correcte",
    couldNotDecodeInThisBrowser: "No s'ha pogut descodificar en aquest navegador",
    coverImageUrl: "URL de la imatge de portada",
    createATitleTypeToMention: "Creeu un títol (escriviu @ per mencionar un canal)",
    createAVertical916Upload: "Creeu una pujada vertical 9:16",
    createClip: "Crea un clip",
    createClip560s: "Crea un clip (5–60 s)",
    createCommunityPost: "Crea una publicació comunitària",
    createNewApiKey: "Crea una clau d'API nova",
    createNewPlaylist: "Crea una llista de reproducció nova",
    createNewSeries: "Crea una sèrie nova",
    createPost: "Crea una publicació",
    creating: "S'està creant...",
    creatorApiRestEndpointTester: "Provador d'extrems REST de l'API del creador",
    creatorApiWebhooksIntegrationAnalytics: "API del creador, webhooks i analítica d'integració",
    creatorChannelNotFoundForThis: "No s'ha trobat el canal del creador per a aquest compte.",
    creatorOriginalWork: "Obra original del creador",
    creatorStudioMenu: "Menú de l'Estudi del creador",
    critical: "Crític",
    criticalIssuesFoundDuringPreFlight: "S'han trobat problemes crítics durant la comprovació prèvia al vol.",
    customThumbnailPngJpgWebp: "Miniatura personalitzada (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "S'ha actualitzat la moderació del danmaku",
    decisionPointBranch: "Punt de decisió (branca)",
    decisionTypeToAppeal: "Tipus de decisió a apel·lar",
    declarePaidSponsorshipsOrBrandPartnerships: "Declareu patrocinis pagats o associacions de marca",
    defaultPublicationZone: "Zona de publicació per defecte",
    deleteCard: "Suprimeix la targeta",
    deleteChapter: "Suprimeix el capítol",
    deleteCommunityPost: "Suprimeix la publicació comunitària",
    deleteEndScreen: "Suprimeix la pantalla final",
    deletePlaylist: "Suprimeix la llista de reproducció",
    deletePost: "Suprimeix la publicació",
    deleteSelected: "Suprimeix els seleccionats",
    deleteSeries: "Suprimeix la sèrie",
    deleteVideo: "Suprimeix el vídeo",
    delta: "Diferència",
    devicePhoto: "Foto del dispositiu",
    directViewersToOtherEpisodesOr: "Adreceu els espectadors a altres episodis o vídeos del vostre canal",
    disableC: "Desactiva C",
    displayFloatingLiveCommentsDirectlyOver: "Mostra comentaris en directe flotants directament sobre el reproductor de vídeo.",
    doNotAttachAVideo: "No adjunteu un vídeo",
    doesNotMeetTrackQualityStandards: "No compleix els estàndards de qualitat de pista.",
    donTShowThisVideoTo: "No mostris aquest vídeo als espectadors menors de 18 anys.",
    draft: "ESBORRANY",
    draftHidden: "Esborrany (amagat)",
    draftSaved: "S'ha desat l'esborrany",
    dragClipEnd: "Arrossega el final del clip",
    dragClipStart: "Arrossega l'inici del clip",
    dragTheScrubberToPreviewLyrics: "Arrossegueu el depurador per previsualitzar el temps de la lletra...",
    dubbedAlternativeVersion: "Versió doblada / alternativa",
    eGOriginalWorkLicensePermission: "p. ex. permís de llicència de l'obra original o context del clip",
    edit: "Edita",
    editApprove: "Edita i aprova",
    editApproveXRaySuggestion: "Edita i aprova el suggeriment X-Ray",
    editTracks: "Edita i pistes",
    editStreamDetails: "Edita els detalls de l'emissió",
    editThumbnail: "Edita la miniatura",
    editVideoThumbnail: "Edita la miniatura del vídeo",
    editXRayCard: "Edita la targeta X-Ray",
    effects: "Efectes",
    enableADisclosureLabelIfVisuals: "Activeu una etiqueta de revelació si les imatges, veus o escenes realistes s'han generat amb IA.",
    enableCameraMicrophone: "Activa la càmera i el micròfon",
    enableIfTheVideoCoversPlot: "Activeu-ho si el vídeo cobreix finals d'argument; els espectadors amb la guàrdia d'espòilers activada rebran un avís abans de veure vistes prèvies/comentaris.",
    end: "Fi",
    endScreenTargetVideo: "Vídeo objectiu de la pantalla final",
    endScreens: "Pantalles finals",
    endpointsCopyExamples: "Extrems i exemples de còpia",
    enterAtLeast2PollOptions: "Introduïu almenys 2 opcions d'enquesta.",
    enterBroadcastOrPremiereTitle: "Introduïu el títol de l'emissió o l'estrena...",
    episodeAddedToSeason: "S'ha afegit l'episodi a la temporada!",
    episodeTitle: "Títol de l'episodi",
    errorsRateLimit: "Errors / límit de velocitat",
    eventType: "Tipus d'esdeveniment",
    events: "Esdeveniments:",
    exampleEpicClimaxBattleMoment: "Exemple: moment de batalla culminant èpic!",
    exampleNewEpisodeQACasual: "Exemple: preguntes i respostes de nou episodi, xat informal...",
    exampleStudioAnimediaId: "Exemple: ID de Studio Animedia",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Expliqueu per què s'hauria de reconsiderar aquesta decisió de moderació...",
    failedToAddEpisode: "No s'ha pogut afegir l'episodi.",
    failedToAddSeason: "No s'ha pogut afegir la temporada.",
    failedToApplyBulkAction: "No s'ha pogut aplicar l'acció massiva.",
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
    failedToDeleteXRayCard: "No s'ha pogut suprimir la targeta X-Ray.",
    failedToGenerateAiSubtitles: "No s'han pogut generar subtítols d'IA.",
    failedToImportShortVideo: "No s'ha pogut importar el vídeo Short.",
    failedToLoadStudioApiData: "No s'han pogut carregar les dades de l'API de l'Estudi.",
    failedToLoadStudioManagementData: "No s'han pogut carregar les dades de gestió de l'estudi.",
    failedToModerateComment: "No s'ha pogut moderar el comentari.",
    failedToModerateDanmaku: "No s'ha pogut moderar el danmaku.",
    failedToPrepareVideoDraft: "No s'ha pogut preparar l'esborrany del vídeo.",
    failedToProcessGalleryVideo: "No s'ha pogut processar el vídeo de la galeria.",
    failedToProcessSuggestion: "No s'ha pogut processar el suggeriment.",
    failedToProcessXRaySuggestion: "No s'ha pogut processar el suggeriment X-Ray.",
    failedToPublishPost: "No s'ha pogut publicar la publicació.",
    failedToReachWebhookEndpointCheck: "No s'ha pogut arribar a l'extrem del webhook (comproveu CORS / connectivitat del servidor).",
    failedToReadVideoFileMetadata: "No s'han pogut llegir les metadades del fitxer de vídeo.",
    failedToRejectContribution: "No s'ha pogut rebutjar la contribució.",
    failedToReorderCards: "No s'han pogut reordenar les targetes.",
    failedToRevokeApiKey: "No s'ha pogut revocar la clau d'API.",
    failedToRevokeWebhook: "No s'ha pogut revocar el webhook.",
    failedToRollbackToBaseline: "No s'ha pogut tornar a la línia base.",
    failedToRotateApiKey: "No s'ha pogut girar la clau d'API.",
    failedToRotateWebhookSecret: "No s'ha pogut girar el secret del webhook.",
    failedToRunPreFlightQa: "No s'ha pogut executar l'anàlisi de contingut prèvia al vol.",
    failedToSaveABExperiment: "No s'ha pogut desar l'experiment A/B.",
    failedToSaveInteractiveEvent: "No s'ha pogut desar l'esdeveniment interactiu.",
    failedToSaveLyrics: "No s'ha pogut desar la lletra.",
    failedToSaveReleaseSchedule: "No s'ha pogut desar el calendari de publicació.",
    failedToSaveShortRecording: "No s'ha pogut desar la gravació de Short.",
    failedToSaveVideoChanges: "No s'han pogut desar els canvis del vídeo.",
    failedToSaveXRayCard: "No s'ha pogut desar la targeta X-Ray.",
    failedToSaveXRayEdit: "No s'ha pogut desar l'edició X-Ray.",
    failedToSubmitAppeal: "No s'ha pogut enviar l'apel·lació.",
    failedToTriggerWebhookEvent: "No s'ha pogut activar l'esdeveniment del webhook.",
    failedToUpdateExperimentStatus: "No s'ha pogut actualitzar l'estat de l'experiment.",
    failedToUpdateStatus: "No s'ha pogut actualitzar l'estat.",
    failedToUpdateWebhookStatus: "No s'ha pogut actualitzar l'estat del webhook.",
    failedToUploadTrack: "No s'ha pogut penjar la pista.",
    failedToUploadVideoFile: "No s'ha pogut penjar el fitxer de vídeo.",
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
    forward1Second: "Endavant 1 segon",
    frameLoopCapture: "Captura de fotograma i bucle",
    frameSamplingUnsupportedCorsBlocked: "Mostreig de fotogrames no compatible / CORS bloquejat",
    generatingThumbnailSprite: "S'està generant la miniatura i l'sprite...",
    goLive: "Passa a en directe",
    h: "h",
    heart: "Cor",
    hidden: "Amagat",
    hideDraft: "Amaga l'esborrany",
    homeCardPreview: "Vista prèvia de la targeta d'inici",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "He revisat els avísos no crítics següents i tot i així vull permetre la publicació d'aquest vídeo.",
    importLrcVttFileToPreview: "Importa un fitxer .LRC / .VTT per previsualitzar",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "En mode WebView/SPA de client, els lliuraments HTTP POST a extrems externs utilitzen fetch directe i estan subjectes a la política CORS de l'extrem de destinació. En desplegaments de Cloud Functions, els lliuraments s'executen de servidor a servidor sense límits CORS.",
    inVideoCards: "Targetes dins el vídeo",
    indonesianDubbing: "Doblatge en indonesi",
    integrationNameEGObsAutomation: "Nom de la integració (p. ex. automatització OBS)",
    interactiveEventSaved: "S'ha desat l'esdeveniment interactiu!",
    interactiveTimelineEditor: "Editor de línia de temps interactiva",
    interactiveVideoBranchingQuizPoll: "Vídeo interactiu (ramificació, qüestionari, enquesta)",
    interactiveVideoAnalytics: "Analítica de vídeo interactiu",
    intro: "Introducció",
    invalidFile: "Fitxer no vàlid.",
    invalidShortVideoFormat: "Format de vídeo Short no vàlid.",
    isThisVideoMadeForKids: "Aquest vídeo està fet per a infants? (obligatori)",
    issueApiKey: "Emmet una clau d'API",
    jumpSec: "Salt (s)",
    kuroAnalytics: "Analítica Kuro",
    kurotubeCreator: "Creador de KuroTube",
    kurotubeCreatorChannel: "Canal de creador de KuroTube.",
    kurotubeGuest: "Convidat de KuroTube",
    kurotubeStudioEncounteredAnError: "KuroTube Studio ha trobat un error",
    kurotubeStudioManagementTools: "Eines de gestió de KuroTube Studio",
    kurotubeStudioModes: "Modes de KuroTube Studio",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio només mostra mètriques reals de les vostres visualitzacions, temps de visualització, comentaris i subscripcions. Pengeu i mireu els vostres vídeos per començar a registrar telemetria.",
    kurotubeZoneCategory: "Zona / categoria de KuroTube",
    last30Days: "Darrers 30 dies",
    last7Days: "Darrers 7 dies",
    last90Days: "Darrers 90 dies",
    lastUsed: "Utilitzat per darrera vegada:",
    licenseDistributionRights: "Llicència i drets de distribució",
    lighting: "Il·luminació",
    likes: "m'agrada",
    limit: "Límit",
    liveAudio: "Àudio en directe",
    liveInteractionModerationSyncedSettings: "Interacció en directe i moderació (configuració sincronitzada)",
    liveReadinessPremiereSchedule: "Preparació en directe i programa d'estrena",
    liveStreamingStatus: "Estat de l'emissió en directe",
    liveTelemetryStatisticalVerdict: "Telemetria en directe i veredicte estadístic",
    location: "Ubicació",
    locationContentZone: "Ubicació i zona de contingut",
    locationZone: "Ubicació • Zona",
    lyricsJapanese: "Lletra (japonès)",
    lyricsContentOrFileIsEmpty: "El contingut o el fitxer de la lletra és buit.",
    lyricsLabelEGRomajiEnglish: "Etiqueta de la lletra (p. ex. Romaji + traducció a l'anglès)",
    lyricsLanguage: "Idioma de la lletra",
    lyricsTrackLabel: "Etiqueta de la pista de lletra",
    madeForKids: "Fet per a infants",
    madeSpecificallyForKids: "Fet específicament per a infants",
    mainThumbnail: "Miniatura principal",
    manageContentPlaylists: "Gestiona contingut i llistes de reproducció",
    manageInteractionsCollaboration: "Gestiona interaccions i col·laboració",
    manageSha256HashedApiKeys: "Gestioneu claus d'API amb hash SHA-256, extrems REST amb límit de velocitat i webhooks signats HMAC-SHA256.",
    manageStudio: "Gestiona l'Estudi",
    markAsInstrumentalTrackFor1: "Marca com a pista instrumental (per al mode karaoke d'1 toc)",
    markAsSpoilerFollowsSpoilerGuard: "Marca com a espòiler (segueix les regles de la guàrdia d'espòilers)",
    markClipAsSpoiler: "Marca el clip com a espòiler",
    markThisVideoAsGreatFor: "Marqueu aquest vídeo com a ideal per practicar idiomes amb el mode d'estudi, captura de vocabulari de subtítols i bucle de línies.",
    markVideoAsSpoilerHeavy: "Marca el vídeo com a amb molts espòilers",
    max3ThumbnailVariants2Title: "Màx. 3 variants de miniatura i 2 variants de títol • significació Z-test del 95% + protecció de retenció",
    maxRetries: "Reintents màxims:",
    mediaMetadataCheckBeforePublishing: "Comprovació de contingut i metadades abans de publicar",
    mentionChannel: "Menciona el canal",
    messageCannotBeEmpty: "El missatge no pot estar buit.",
    mic: "Mic",
    microphoneMuted: "Micròfon silenciat",
    minSamplesVariant: "Mostres mínimes/variant:",
    moderationWarning: "Avís de moderació",
    more: "Més",
    moveDown: "Baixa",
    moveUp: "Puja",
    moveZone: "Mou la zona",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV o MKV • Obre automàticament la pantalla Afegeix detalls",
    multiPartSeries: "Sèrie en diverses parts",
    mute: "Silencia",
    muted: "Silenciat",
    myVideoContainsPaidPromotion: "El meu vídeo conté promoció pagada",
    newApiKeyShownOnceOnly: "Clau d'API nova (es mostra només una vegada)",
    newEpisodeDraftViaApi: "Esborrany d'episodi nou mitjançant API",
    newPlaylistName: "Nom de la llista de reproducció nova",
    newPlaylistVisibility: "Visibilitat de la llista de reproducció nova",
    newSeries: "Sèrie nova",
    newShort: "Short nou",
    newUpdateFromKurotubeStudio: "Actualització nova de KuroTube Studio!",
    newUpload: "Pujada nova",
    newUploadsAndInteractionsAreDisabled: "Les pujades i interaccions noves estan desactivades fins que un administrador aprovi la vostra apel·lació.",
    newVideo: "Vídeo nou",
    noActiveABExperimentsYet: "Encara no hi ha experiments A/B actius. Obriu l'editor de vídeo a Els meus vídeos per començar a provar variants.",
    noApiKeysYetCreateYour: "Encara no hi ha claus d'API. Creeu la primera clau a dalt per accedir als extrems REST del creador.",
    noChaptersYetClickAddChapter: "Encara no hi ha capítols. Feu clic a Afegeix capítol per dividir segments de vídeo.",
    noCommentsOnYourVideosYet: "Encara no hi ha comentaris als vostres vídeos.",
    noCommunityPostsForYourChannel: "Encara no hi ha publicacions comunitàries per al vostre canal.",
    noCommunityXRaySuggestionsAwaiting: "No hi ha suggeriments X-Ray comunitaris pendents de revisió.",
    noCompletePlaybackSessionsYetTo: "Encara no hi ha sessions de reproducció completes per construir una corba de retenció. Mireu un dels vostres vídeos a la pàgina Mira durant uns segons per registrar mostres reals.",
    noDanmakuOnYourVideosYet: "Encara no hi ha danmaku als vostres vídeos.",
    noEndScreenVideoRecommendationsYet: "Encara no hi ha recomanacions de vídeo de pantalla final.",
    noIncomingContributionsForYourVideos: "Encara no hi ha contribucions entrants per als vostres vídeos.",
    noInteractiveCardsScheduledAtAny: "Encara no hi ha targetes interactives programades en cap marca de temps.",
    noInteractiveEventsDecisionQuizPoll: "Encara no s'han enregistrat esdeveniments interactius (decisió/qüestionari/enquesta) ni respostes d'espectadors.",
    noInteractiveEventsYet: "Encara no hi ha esdeveniments interactius.",
    noMatchingChannelsFound: "No s'ha trobat cap canal coincident.",
    noPlaylistsYetCreateYourFirst: "Encara no hi ha llistes de reproducció. Creeu la primera llista de reproducció a sota.",
    noPremiereSchedulesYet: "Encara no hi ha programes d'estrena",
    noRealAnalyticsDataYet: "Encara no hi ha dades d'analítica reals",
    noSavedPlaylistsYet: "Encara no hi ha llistes de reproducció desades.",
    noSessionRecordsInThisCategory: "Encara no hi ha registres de sessió en aquesta categoria.",
    noValidLyricsTimestampsFoundUse: "No s'han trobat marques de temps de lletra vàlides (utilitzeu format LRC [mm:ss.xx] o VTT).",
    noValidSubtitleTimeCuesFound: "No s'han trobat indicacions de temps de subtítols vàlides (admet VTT, SRT, ASS).",
    noVideosInThisFilter: "Sense vídeos en aquest filtre",
    noVideosOnThisChannelYet: "Encara no hi ha vídeos en aquest canal",
    noWebhookEventDeliveriesYet: "Encara no hi ha lliuraments d'esdeveniments de webhook.",
    noXRayCardSuggestionsSubmitted: "Encara no s'han enviat suggeriments de targetes X-Ray per als vostres vídeos.",
    noXRayCardsForThis: "Encara no hi ha targetes X-Ray per a aquest vídeo.",
    noItIsNotMadeFor: "No, no està fet per a infants",
    nodeJsExpressWebhookHmacSha256: "Verificació HMAC-SHA256 de webhook de Node.js / Express",
    nonCriticalWarningsAcknowledgedVideoIs: "Avísos no crítics reconeguts. El vídeo està a punt per publicar.",
    officialAnimatedSeries: "Sèrie animada oficial.",
    on: "ACTIVAT",
    onlyAdminsOrModeratorsCanExecute: "Només els administradors o moderadors poden executar accions de moderació.",
    onlyAdminsOrModeratorsCanProcess: "Només els administradors o moderadors poden processar apel·lacions.",
    onlyTheSha256HashIs: "Només el hash SHA-256 s'emmagatzema a la base de dades. Gireu la clau si la perdeu.",
    openAnyVideoInTheContent: "Obriu qualsevol vídeo a la pestanya Contingut o Edita i pistes i, a continuació, definiu Visibilitat a Programat / Estrena.",
    openQa: "Obre QA",
    openWaitingRoom: "Obre la sala d'espera",
    option: "Opció",
    optionalImageUrlHttpsOr: "URL d'imatge opcional (https://... o ./...)",
    optionalLinkHttpsOrWatch: "Enllaç opcional (https://... o /watch/...)",
    orient: "Orienta",
    originalVideoLanguage: "Idioma original del vídeo",
    paidPromotionBrand: "Promoció pagada i marca",
    pasteYourBearerApiKeyKrt: "Enganxeu la vostra clau d'API portadora (krt_live_...)",
    pathsCompleted: "camins completats",
    pause: "Posa en pausa",
    paused: "En pausa",
    percentageOfViewersRetainedUpTo: "Percentatge d'espectadors retinguts fins a cada marca de temps segons mostres de reproducció reals.",
    personalizedAdsCertainFeaturesWillBe: "Els anuncis personalitzats i certes funcions estaran restringides per a la seguretat infantil.",
    pick: "Tria",
    pickAQuickPhotoOrUpload: "Trieu una foto ràpida o pengeu des de la galeria:",
    pickDeviceVideo: "Trieu un vídeo del dispositiu",
    pickVideoFromGalleryDeviceStorage: "Trieu un vídeo de la galeria / emmagatzematge del dispositiu",
    playlistCreated: "S'ha creat la llista de reproducció",
    playlistDeleted: "S'ha suprimit la llista de reproducció",
    playlistNameEGEpisodes1: "Nom de la llista de reproducció (p. ex. col·lecció d'episodis 1-12)",
    playlistNameEGFavoriteAnime: "Nom de la llista de reproducció (p. ex. anime preferit 2026)",
    playlistTitleCannotBeEmpty: "El títol de la llista de reproducció no pot estar buit.",
    playlistVisibility: "Visibilitat de la llista de reproducció",
    pleaseSignInFirstToAccess: "Primer inicieu sessió per accedir a KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Primer escriviu el motiu de la vostra apel·lació.",
    poll: "Enquesta",
    pollOptions: "Opcions d'enquesta",
    popularChoicePaths: "Camins de tria populars:",
    post: "Publicació",
    postAttachment: "Adjunt de la publicació",
    postDeleted: "S'ha suprimit la publicació",
    practice: "Pràctica",
    practiceMode: "MODE PRÀCTICA",
    preFlightQaAnalysisCancelledVideo: "S'ha cancel·lat l'anàlisi QA prèvia al vol. L'esborrany del vídeo es manté segur.",
    preFlightQaCompletedWithSome: "S'ha completat el QA prèvia al vol amb alguns avísos no crítics.",
    preFlightQaReady: "QA prèvia al vol a punt",
    prePublishPreFlightQa: "QA prèvia al vol abans de publicar",
    premiereVideosFeatureACountdownWaiting: "Els vídeos d'estrena tenen una sala d'espera amb compte enrere i xat en directe en temps real abans que comenci la reproducció.",
    premieresScheduledReleases: "Estrenes i publicacions programades",
    preparingAddDetailsScreen: "S'està preparant la pantalla Afegeix detalls...",
    preparingThumbnails: "S'estan preparant les miniatures...",
    preview: "Vista prèvia",
    previewFrom: "Vista prèvia des de",
    primaryThumbnailDefault: "Miniatura principal (per defecte)",
    private: "Privat",
    privateVideoDraftTitle: "Títol de l'esborrany de vídeo privat",
    privateDraft: "privat/esborrany",
    proposer: "Proponent:",
    public: "públic",
    public_2: "Públic",
    publicCommunityCircleFeed: "Públic • Canal comunitari i de cercle",
    publishClip: "Publica el clip",
    publishPost: "Publica la publicació",
    publishVideosToCompareReleaseHour: "Publiqueu vídeos per comparar el rendiment de l'hora de publicació.",
    published: "Publicat",
    publishing: "S'està publicant...",
    qaReportIsStaleReRun: "L'informe QA està desactualitzat • Torneu a executar-lo abans de publicar",
    questionOrInteractiveChoicePrompt: "Pregunta o avís de tria interactiva...",
    queueHistory: "Cua i historial",
    quizAccuracy: "Precisió del qüestionari:",
    quizAnswerExplanationShownAfterViewer: "Explicació de la resposta del qüestionari mostrada després que l'espectador respongui...",
    quotaOnDeviceProcessing: "Quota i processament al dispositiu",
    range: "interval",
    range15180Seconds: "interval de 15–180 segons",
    rateLimitErrorSchemaWebhookHmac: "Límit de velocitat, esquema d'errors i verificació HMAC de webhook",
    reRunQa: "Torna a executar QA",
    readyToEditDetails: "A punt per editar detalls",
    readyToSaveOnUploadSave: "A punt per desar en pujar/desar",
    realMultiViewerLiveStreamingIs: "L'emissió en directe real multi-espectador no està simulada ni falsejada en aquest entorn WebView local perquè l'emissió RTMP/HLS o WebRTC requereix un servidor d'ingestió extern i SFU/CDN.",
    realTimeAnalytics: "Analítica en temps real",
    realTimeDanmaku: "Danmaku en temps real",
    realTimeTimelineReactions: "Reaccions de la línia de temps en temps real",
    reason: "Motiu:",
    recentContent: "Contingut recent",
    recommendedProductionIntegrationOptions: "Opcions d'integració de producció recomanades:",
    recordingOutputIsEmptyMakeSure: "La sortida de gravació és buida. Assegureu-vos que la càmera està activa o importeu un vídeo de la galeria.",
    redeliverySucceeded: "S'ha aconseguit el relliurament!",
    refreshAnalytics: "Actualitza l'analítica",
    regardlessOfYourLocationYouAre: "Independentment de la vostra ubicació, legalment heu de complir la Llei de protecció de la privacitat en línia dels infants (COPPA) i les Normes de la comunitat de KuroTube.",
    regardlessOfYourLocationYouRe: "Independentment de la vostra ubicació, legalment heu de complir la Llei de protecció de la privacitat en línia dels infants (COPPA). Digueu-nos si el vostre contingut està fet per a infants.",
    regularVideo: "Vídeo normal",
    releaseScheduleAddedToCalendar: "S'ha afegit el calendari de publicació al calendari!",
    reload: "Torna a carregar",
    reloadStudio: "Torna a carregar l'Estudi",
    remixCreation: "Creació de remescles",
    removeAudio: "Treu l'àudio",
    removeFromQueue: "Treu de la cua",
    removeImage: "Treu la imatge",
    removePoll: "Treu l'enquesta",
    replace: "Substitueix",
    reportNotFound: "No s'ha trobat la denúncia.",
    reselectFile: "Torna a seleccionar el fitxer",
    responses: "respostes",
    restrictCertainChatFeaturesPerCoppa: "Restringeix certes funcions de xat segons la política COPPA",
    resume: "Reprèn",
    retouch: "Retoca",
    retry: "Torna-ho a provar",
    retryFailed: "Ha fallat el reintent.",
    retryAfterWaitSecondsWhenHttp: "Retry-After: espereu segons quan es retorni HTTP 429 RATE_LIMITED",
    reviewCommunitySubtitlesDubbingAndX: "Reviseu els subtítols comunitaris, el doblatge i els suggeriments de targetes d'informació X-Ray abans de publicar a la pàgina de visualització.",
    reviewerNote: "Nota del revisor:",
    revoked: "Revocat",
    rollbackBaseline: "Torna a la línia base",
    rotate: "Gira",
    rotateSecret: "Gira el secret",
    rtcpeerconnectionAvailable: "RTCPeerConnection disponible",
    runABTest: "Executa una prova A/B",
    running: "S'està executant...",
    s: "s",
    savePublishCard: "Desa i publica la targeta",
    savePublishLyricsTrack: "Desa i publica la pista de lletra",
    saveCardChanges: "Desa els canvis de la targeta",
    saveDraft: "Desa l'esborrany",
    saveNewSeries: "Desa la sèrie nova",
    savePlaylist: "Desa la llista de reproducció",
    savePrivateDraft: "Desa l'esborrany privat",
    saveSchedule: "Desa el programa",
    saveSettings: "Desa la configuració",
    saveThisVideoToYourChannel: "Desa aquest vídeo a la col·lecció de llistes de reproducció o sèries del vostre canal",
    saveWebhook: "Desa el webhook",
    sceneContextDescription: "Descripció del context de l'escena...",
    schedulePremiere: "Programa i estrena",
    scheduleEpisodeRelease: "Programa la publicació de l'episodi",
    scheduleLatestVideoAsPremiere: "Programa el vídeo més recent com a estrena",
    scheduleNotSet: "Programa no definit",
    scheduled: "Programat",
    scheduledReleaseTime: "Hora de publicació programada",
    scheduledReleaseTime_2: "Hora de publicació programada",
    sdhDeafHohSfxSpeakers: "SDH (sords/amb dificultats auditives: [SFX] i parlants)",
    sdhTracksMustBeOfType: "Les pistes SDH han de ser de tipus subtítol.",
    searchAiCaptionTargetLanguage: "Cerca l'idioma objectiu de subtítols d'IA...",
    searchOrTypeCityCountryE: "Cercqueu o escriviu ciutat / país (p. ex. Tòquio, Japó)",
    searchVideoTitleOrZone: "Cerca el títol del vídeo o la zona...",
    searchingChannels: "S'estan cercant canals...",
    seasonsFor: "Temporades per a",
    sec: "s",
    second: "Segon",
    secondsBeforeEnd: "Segons abans del final",
    select916ShortsVideo: "Seleccioneu un vídeo Shorts 9:16",
    selectASeasonAndVideoFirst: "Primer seleccioneu una temporada i un vídeo.",
    selectAValidScheduledBroadcastTime: "Seleccioneu una hora d'emissió programada vàlida.",
    selectAnImageFilePngJpg: "Seleccioneu un fitxer d'imatge (PNG/JPG/WebP) per a la miniatura.",
    selectAnImageFilePngJpg_2: "Seleccioneu un fitxer d'imatge (PNG/JPG/WebP) per a la traducció de la miniatura.",
    selectAtLeastOneValidApi: "Seleccioneu almenys un àmbit de permís d'API vàlid.",
    selectAtLeastOneWebhookEvent: "Seleccioneu almenys un tipus d'esdeveniment de webhook.",
    selectAudience: "Seleccioneu el públic",
    selectFiles: "Seleccioneu fitxers",
    selectHd169VideoFile: "Seleccioneu un fitxer de vídeo HD / 16:9 del dispositiu",
    selectLanguageForThumbnailTranslation: "Seleccioneu l'idioma per a la traducció de la miniatura",
    selectManually: "Seleccioneu manualment",
    selectMultiPartEpisodes: "Seleccioneu episodis en diverses parts",
    selectRemovedVideo: "Seleccioneu el vídeo tret",
    selectRestEndpoint: "Seleccioneu l'extrem REST",
    selectVideoFile: "Seleccioneu el fitxer de vídeo",
    selectVideoFilesToUpload: "Seleccioneu fitxers de vídeo per penjar",
    selected: "seleccionat",
    seriesDeleted: "S'ha suprimit la sèrie.",
    seriesId: "ID de la sèrie",
    seriesTitleEGAzureHorizon: "Títol de la sèrie (p. ex. Azure Horizon)",
    sessions: "sessions",
    setAsPremiere: "Defineix com a estrena",
    setTitleVisibilityAndAudienceCompliance: "Definiu el títol, la visibilitat i el compliment del públic",
    setUpPremiereCountdown: "Configureu el compte enrere de l'estrena",
    shareLatestEpisodeAnnouncementsOrGreet: "Compartiu anuncis d'episodis més recents o saludeu els vostres fans...",
    shareStreamLink: "Comparteix l'enllaç de l'emissió",
    shortSeriesSynopsis: "Sinopsi curta de la sèrie...",
    shortsVertical916: "Shorts (vertical 9:16)",
    shortsVideoDuration: "Durada del vídeo Shorts",
    shortsVideoDurationSlider15To: "Control lliscant de durada del vídeo Shorts de 15 a 180 segons",
    show: "Mostra",
    showComment: "Mostra el comentari",
    showCountdownLiveChatRoomBefore: "Mostra el compte enrere i la sala de xat en directe abans que es reprodueixi el vídeo.",
    showDanmaku: "Mostra el danmaku",
    showDislikeCount: "Mostra el recompte de no m'agrada",
    showLess: "Mostra'n menys",
    shownWhenAViewerSLanguage: "Es mostra quan l'idioma d'un espectador no té una miniatura localitzada.",
    sign: "SIGNE",
    signInNow: "Inicieu sessió ara",
    signInToDeleteVideos: "Inicieu sessió per suprimir vídeos.",
    signInToKurotubeStudio: "Inicieu sessió a KuroTube Studio",
    signInToManageUploadQueues: "Inicieu sessió per gestionar cues de pujada, contingut de vídeo, analítica de retenció i estrenes de canal.",
    signInToSubmitAnAppeal: "Inicieu sessió per enviar una apel·lació.",
    signLanguageInterpreterPip: "Intèrpret de llengua de signes (PiP)",
    signLanguageTracksMustBeOf: "Les pistes de llengua de signes han de ser de tipus vídeo.",
    someTracksFailedToUpload: "Algunes pistes no s'han pogut penjar.",
    splitEpisodeSegmentsSoViewersCan: "Dividiu segments d'episodis perquè els espectadors puguin saltar als moments clau",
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
    studioComplianceQuality: "Compliment i qualitat de l'Estudi",
    studyFriendly: "Apte per estudiar",
    studyFriendly_2: "Apte per estudiar",
    submitModerationAppeal: "Envia una apel·lació de moderació",
    subtitleFileIsEmpty: "El fitxer de subtítols és buit.",
    subtitleLabel: "Etiqueta del subtítol",
    subtitleLabelAutoFilledByLanguage: "Etiqueta del subtítol (omplerta automàticament per idioma)",
    subtitleLanguage: "Idioma del subtítol",
    subtitlesVttSrtAssAiCaptions: "Subtítols (VTT / SRT / ASS) i subtítols d'IA",
    subtitlesAudio: "Subtítols i àudio",
    subtitlesLyricsAudioVideo: "Subtítols, lletra, àudio i vídeo",
    suchAsPaidProductPlacementSponsorships: "Com ara col·locació de producte pagada, patrocinis o avals.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Lletra sincronitzada i karaoke (LRC / LRC millorat / VTT)",
    tapUploadAboveToSelectA: "Toqueu Penja a dalt per seleccionar un vídeo i completar-ne els detalls de publicació.",
    targetAiSubtitleLanguage: "Idioma objectiu de subtítols d'IA",
    tellViewersAboutYourVideoTimestamps: "Expliqueu als espectadors el vostre vídeo, marques de temps, crèdits o #etiquetes",
    testNewUploadEvent: "Prova l'esdeveniment de pujada nova",
    testThumbnailsTitlesWithStatisticalSignificance: "Proveu miniatures i títols amb significació estadística",
    testTitlesAndThumbnails: "Prova títols i miniatures",
    theVideoOwnerDisabledClipCreation: "El propietari del vídeo ha desactivat la creació de clips per a aquest vídeo.",
    thereAreNoActiveWarningsOr: "No hi ha avísos actius ni sancions de moderació al vostre compte.",
    thumbnailSubtitles: "Miniatura i subtítols",
    thumbnailBUrlData: "URL / dades de la miniatura B",
    thumbnailCUrlData: "URL / dades de la miniatura C",
    thumbnailTranslations: "Traduccions de miniatures",
    thumbnailVariantC: "Variant C de la miniatura",
    time: "Hora:",
    timestampSeconds: "Marca de temps (segons)",
    titleEGFrierenSawanoHiroyuki: "Títol (p. ex. Frieren, Sawano Hiroyuki — BSO)",
    titleThumbnailABExperiment: "Experiment A/B de títol i miniatura",
    titleThumbnailABExperiments: "Experiments A/B de títol i miniatura",
    titleThumbnailRolledBackToBaseline: "S'ha tornat el títol i la miniatura a la línia base.",
    titleThumbnailOrTrackListChanged: "El títol, la miniatura o la llista de pistes han canviat des de l'últim informe QA. Torneu a executar QA abans de publicar per mantenir els resultats precisos.",
    to: "a",
    toHelpViewersDiscoverYourVideo: "per ajudar els espectadors a descobrir el vostre vídeo.",
    topicBroadcastNote: "Tema / nota d'emissió",
    totalCalls: "Total de crides",
    totalDuration: "Durada total:",
    totalViews: "visualitzacions totals",
    trackRemoved: "S'ha tret la pista",
    trackVersionHistory: "Historial de versions de la pista",
    unlisted: "no llistat",
    unlisted_2: "No llistat",
    unpin: "Desfixa",
    unsupportedVideoFormat: "Format de vídeo no compatible.",
    upcomingEpisodeTitle: "Títol del proper episodi",
    upload: "Penja",
    upload1OrMultipleAudioDubs: "Penja 1 o diversos doblatges d'àudio",
    upload1OrMultipleVideoDub: "Penja 1 o diverses pistes de doblatge de vídeo",
    upload1OrMultipleVttSrt: "Penja 1 o diversos fitxers VTT / SRT / ASS",
    uploadFailed: "Ha fallat la pujada",
    uploadFormat: "Format de pujada",
    uploadFromGallery: "Penja des de la galeria",
    uploadNow: "Penja ara",
    uploadSequentialAnimeTutorialEpisodes: "Penja episodis seqüencials d'anime / tutorials",
    uploadVideosViaTheUploadTab: "Pengeu vídeos mitjançant la pestanya Penja per gestionar detalls, subtítols i programes de publicació aquí.",
    uploadingDetails: "S'estan penjant detalls...",
    uploadingVideo: "S'està penjant el vídeo...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Les pujades es posen en pausa automàticament perquè el mode «Penja només amb Wi-Fi» està actiu.",
    uploadsAreSplitInto256Kb: "Les pujades es divideixen en fragments de 256 KB perquè puguin reprendre's amb seguretat si es desconnecten. Les miniatures candidates i els sprites de cerca s'extreuen directament al dispositiu abans d'obrir la pantalla Afegeix detalls.",
    usage: "Ús:",
    useTheEditButtonOnEach: "Utilitzeu el botó d'edició a cada vídeo per gestionar visibilitat, públic COPPA, mencions @canal al títol, promocions pagades, capítols de la línia de temps, subtítols d'IA i pantalles finals.",
    useTheSliderOrLeftRight: "Utilitzeu el control lliscant o les fletxes esquerra/dreta en un marcador per desplaçar segons.",
    userIsNotAuthenticated: "L'usuari no està autenticat.",
    userNotFound: "No s'ha trobat l'usuari.",
    variantBThumbnail: "Miniatura de la variant B",
    variantBTitleMax2Title: "Títol de la variant B (màx. 2 variants de títol en total)",
    versionHistory: "Historial de versions",
    viaInviteLinkOnly: "Només mitjançant enllaç d'invitació",
    videoCards: "Targetes de vídeo",
    videoChapters: "Capítols del vídeo",
    videoDeleted: "S'ha suprimit el vídeo",
    videoDescriptionUpTo10000Characters: "Descripció del vídeo de fins a 10000 caràcters",
    videoDetailsUploadedSaved: "S'han penjat i desat els detalls del vídeo",
    videoDubbingTrackLanguageVersion: "Pista de doblatge de vídeo / versió d'idioma",
    videoDubbingTrackLanguage: "Idioma de la pista de doblatge de vídeo",
    videoDubbingTracks: "Pistes de doblatge de vídeo",
    videoFrameOptions: "Opcions de fotograma de vídeo",
    videoFrameSampling: "Mostreig de fotogrames de vídeo",
    videoLocation: "Ubicació del vídeo",
    videoMoodVibeMoodDiscovery: "Estat d'ànim / ambient del vídeo (descoberta d'estat d'ànim)",
    videoMoodSpoilerProtectionAiLanguage: "Estat d'ànim del vídeo, protecció contra espòilers, IA, idioma i etiquetes",
    videoNotFound: "No s'ha trobat el vídeo.",
    videoPassedAllPreFlightQa: "El vídeo ha superat totes les comprovacions QA prèvies al vol!",
    videoPreview: "Vista prèvia del vídeo",
    videoReadyCompleteDetailsBeforePublishing: "Vídeo a punt! Completeu els detalls abans de publicar.",
    videoRemoval: "Supressió del vídeo",
    videoSyncOffsetMilliseconds: "Desplaçament de sincronització de vídeo en mil·lisegons",
    videoTagsCommaSeparatedMax20: "Etiquetes del vídeo (separades per comes, màx. 20)",
    videoTitleIsRequired: "Cal el títol del vídeo.",
    videoTitleMustBe100Characters: "El títol del vídeo ha de tenir 100 caràcters o menys.",
    videoTrackLabel: "Etiqueta de la pista de vídeo",
    videosCommentsCommunityPosts: "vídeos, comentaris i publicacions comunitàries",
    viewAll: "Mostra-ho tot",
    viewerClipping: "Retall de l'espectador",
    viewerSuggestions: "Suggeriments d'espectadors",
    viewers: "espectadors",
    views: "visualitzacions",
    visibility: "Visibilitat",
    warningHistoryAppealStatus: "Historial d'avísos i estat d'apel·lació",
    warnings: "Avísos",
    webhookCreatedCopyYourHmacSigning: "S'ha creat el webhook. Copieu ara el vostre secret de signatura HMAC.",
    webhookDeliveryLogNotFound: "No s'ha trobat el registre de lliurament del webhook.",
    webhookDeliveryLogsMax5Retries: "Registres de lliurament de webhook (màx. 5 reintents + carta morta)",
    webhookEnabled: "S'ha activat el webhook.",
    webhookEndpointUrl: "URL de l'extrem del webhook",
    webhookEndpointUrlIsInvalidOr: "La URL de l'extrem del webhook no és vàlida o està bloquejada.",
    webhookHmacSigningSecretShownOnce: "Secret de signatura HMAC del webhook (es mostra només una vegada)",
    webhookName: "Nom del webhook",
    webhookNameEGDiscordRelay: "Nom del webhook (p. ex. retransmissió Discord)",
    webhookNameCannotBeEmpty: "El nom del webhook no pot estar buit.",
    webhookNotFound: "No s'ha trobat el webhook.",
    webhookRevoked: "S'ha revocat el webhook.",
    webhookSigningSecretRotated: "S'ha girat el secret de signatura del webhook.",
    webhooksOkDlq: "Webhooks (correcte / carta morta)",
    webvttStoredInBlob: "WebVTT emmagatzemat en blob.",
    whatAreYouWorkingOnShare: "En què esteu treballant? Compartiu clips, enquestes o la vostra darrera publicació...",
    winningVariantAppliedToVideo: "S'ha aplicat la variant guanyadora al vídeo!",
    writeAClearRejectionReasonFor: "Escriviu un motiu clar de rebuig per al col·laborador...",
    writeAMessageOrAttachA: "Primer escriviu un missatge o adjunteu una foto/vídeo.",
    writeFullEpisodeSynopsisKeyChapter: "Escriviu la sinopsi completa de l'episodi, marques de temps de capítols clau, crèdits musicals, enllaços de referència o @mencioneu canals col·laboradors...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (utilitzeu-lo com a clau d'idempotència)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: màxim de sol·licituds per minut per a la clau d'API",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: quota restant a la finestra activa",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: segons d'època quan es restableix la quota",
    xRayCardCategory: "Categoria de la targeta X-Ray",
    xRayCardEditedPublished: "S'ha editat i publicat la targeta X-Ray.",
    xRayCardUpdated: "S'ha actualitzat la targeta X-Ray.",
    xRayInfoCards: "Targetes d'informació X-Ray",
    xRayInfoCardsCommunitySuggestions: "Targetes d'informació X-Ray i suggeriments comunitaris",
    xRayPublishStatus: "Estat de publicació X-Ray",
    xRaySuggestionEditedPublished: "S'ha editat i publicat el suggeriment X-Ray.",
    xRaySuggestions: "Suggeriments X-Ray",
    yesItIsMadeForKids: "Sí, està fet per a infants",
    youCanChoose1ImageFor: "Podeu triar 1 imatge per a l'idioma seleccionat, o seleccionar diversos fitxers anomenats ",
    youDoNotHaveAnySeries: "Encara no teniu cap sèrie. Creeu la primera sèrie a dalt!",
    youDoNotHavePermissionTo: "No teniu permís per suprimir aquest vídeo.",
    youDoNotHavePermissionTo_2: "No teniu permís per editar aquest vídeo.",
    yourAccountIsSuspendedBanned: "El vostre compte està suspès (prohibit)",
    zone: "Zona:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " comptes per gestionar la sembra de demostració, la moderació, els comentaris dels usuaris i la seguretat.",
    demoBadgeOnCards: "Insígnia \"DEMO\" a les targetes",
    demoBadgeShown: "Es mostra la insígnia \"DEMO\".",
    demoFiles: "Fitxers /demo/",
    accessDeniedAdminOnly: "Accés denegat • Només administradors",
    accountAppeal: "Apel·lació del compte",
    accountBanLifted: "S'ha aixecat la prohibició del compte.",
    actionReasonNoteForWarningBan: "Nota del motiu de l'acció (per a avís / prohibició)...",
    active: "Actiu",
    actor: "Actor:",
    addHomeBanner: "Afegeix un bàner d'inici",
    addShopItemVirtualCoins: "Afegeix un element de botiga (monedes virtuals)",
    adminConsole: "Consola d'administració",
    adminPermissionRequired: "Cal permís d'administrador",
    allDemoDocuments: "Tots els documents de demostració",
    andThe: "i el",
    appealApprovedAccountContentRestored: "Apel·lació aprovada i compte/contingut restaurat.",
    appealRejected: "S'ha rebutjat l'apel·lació.",
    approve: "Aprova",
    approvedByAdmin: "Aprovat per l'administrador",
    auto: "Automàtic",
    avatarFrame: "Marc d'avatar",
    badgeEGNew: "Insígnia (p. ex. NOU)",
    badgeLabel: "Etiqueta de la insígnia",
    banAccount: "Prohibeix el compte",
    banned: "PROHIBIT",
    bannerDeleted: "S'ha suprimit el bàner.",
    banners: "Bàners",
    bannersList: "Llista de bàners",
    browser: "Navegador:",
    coinPrice: "Preu en monedes",
    coinReward: "Recompensa en monedes",
    coinShopItemAdded: "S'ha afegit l'element de la botiga de monedes!",
    coins: "Monedes",
    consumableItem: "Element consumible",
    cosmeticItemName: "Nom de l'element cosmètic...",
    create5FeaturedCreatorChannelsKagero: "Creeu 5 canals de creadors destacats (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 vídeos originals (360p–4K, 24–240 FPS), 12 Shorts, doblatge opcional, subtítols VTT, capítols i danmaku.",
    createSeasonalEvent: "Crea un esdeveniment de temporada",
    daily: "Diari",
    dailyCheckIn: "Registre diari",
    danmakuStyle: "Estil de danmaku",
    deleteText: "Suprimeix",
    deleteAll: "Suprimeix-ho tot",
    deleteAllDemo: "Suprimeix tota la demostració",
    deleteAllDemoData: "Voleu suprimir totes les dades de demostració?",
    deleteDemo: "SUPRIMEIX LA DEMOSTRACIÓ",
    demoChannels: "Canals de demostració",
    demoDataGenerationCancelled: "S'ha cancel·lat la generació de dades de demostració.",
    demoDataStatus: "Estat de les dades de demostració",
    demoSeederQuickUploadModerationFeedback: "Sembra de demostració, pujada ràpida, moderació, comentaris i seguretat.",
    demoVideos: "vídeos de demostració",
    description: "Descripció",
    device: "Dispositiu:",
    durationDays: "Durada (dies)",
    eventAccentColor: "Color d'accent de l'esdeveniment",
    eventDeleted: "S'ha suprimit l'esdeveniment.",
    event: "Esdeveniment:",
    evidence: "Evidència:",
    exampleKurotubeEpisode1Teaser: "Exemple: avançament de l'episodi 1 de KuroTube",
    excluded: "exclòs.",
    expReward: "Recompensa EXP",
    failedToAddShopItem: "No s'ha pogut afegir l'element de la botiga.",
    failedToApproveAppeal: "No s'ha pogut aprovar l'apel·lació.",
    failedToApproveVideo: "No s'ha pogut aprovar el vídeo.",
    failedToBanTargetAccount: "No s'ha pogut prohibir el compte objectiu.",
    failedToDeleteBanner: "No s'ha pogut suprimir el bàner.",
    failedToDeleteDemoData: "No s'han pogut suprimir les dades de demostració.",
    failedToDeleteEvent: "No s'ha pogut suprimir l'esdeveniment.",
    failedToDeleteMission: "No s'ha pogut suprimir la missió.",
    failedToDeleteReportTarget: "No s'ha pogut suprimir l'objectiu de la denúncia.",
    failedToDeleteShopItem: "No s'ha pogut suprimir l'element de la botiga.",
    failedToDeleteVideo: "No s'ha pogut suprimir el vídeo.",
    failedToDismissReport: "No s'ha pogut descartar la denúncia.",
    failedToHideVideo: "No s'ha pogut amagar el vídeo.",
    failedToPopulateDemoData: "No s'han pogut omplir les dades de demostració.",
    failedToRejectAppeal: "No s'ha pogut rebutjar l'apel·lació.",
    failedToSaveBanner: "No s'ha pogut desar el bàner.",
    failedToSaveEvent: "No s'ha pogut desar l'esdeveniment.",
    failedToSaveMission: "No s'ha pogut desar la missió.",
    failedToSendWarning: "No s'ha pogut enviar l'avís.",
    failedToUpdateBadgeSetting: "No s'ha pogut actualitzar la configuració de la insígnia.",
    failedToUpdateBannerStatus: "No s'ha pogut actualitzar l'estat del bàner.",
    failedToUpdateEventStatus: "No s'ha pogut actualitzar l'estat de l'esdeveniment.",
    failedToUpdateFeedbackStatus: "No s'ha pogut actualitzar l'estat dels comentaris.",
    failedToUpdateItemStatus: "No s'ha pogut actualitzar l'estat de l'element.",
    failedToUpdateMissionStatus: "No s'ha pogut actualitzar l'estat de la missió.",
    failedToUpdateUserBanStatus: "No s'ha pogut actualitzar l'estat de prohibició de l'usuari.",
    failedToUploadVideo: "No s'ha pogut penjar el vídeo.",
    featured: "DESTACAT",
    featuredContentCuratedByKurotubeAdmins: "Contingut destacat seleccionat pels administradors de KuroTube.",
    feedback: "Comentaris",
    feedbackBugReportsInbox: "Safata d'entrada de comentaris i informes d'errors",
    feedbackScreenshotAttachment: "Adjunt de captura de pantalla de comentaris",
    fillDemoData: "Omple les dades de demostració",
    folderWillBeDeletedYourReal: "la carpeta se suprimirà. Els vostres vídeos reals romandran segurs.",
    followChannel: "Segueix el canal",
    hide: "Amaga",
    highlightTitle: "Títol destacat...",
    home: "Inici",
    homeBannerAdded: "S'ha afegit el bàner d'inici.",
    ifEmptyAFrameIsAutomatically: "Si és buit, es captura automàticament un fotograma del vídeo.",
    imageUrlOptional: "URL de la imatge (opcional)",
    items: "Elements",
    kuroOutfit: "Vestit de Kuro",
    kurotubeAdminPanel: "Tauler d'administració de KuroTube",
    limitedSeasonalEvents: "Esdeveniments de temporada limitats",
    loadingAnalyticsSummary: "S'està carregant el resum d'analítica...",
    manageMissions: "Gestiona les missions",
    markAsShort916: "Marca com a Short (9:16)",
    markAsSpoilerHeavy: "Marca com a amb molts espòilers",
    markDemoVideosOnTheFeed: "Marca els vídeos de demostració al canal.",
    markResolved: "Marca com a resolt",
    markReviewed: "Marca com a revisat",
    mediaSize: "Mida del contingut",
    minLevel: "Nivell mínim",
    missionDeleted: "S'ha suprimit la missió.",
    missionTitleEGWatch5: "Títol de la missió (p. ex. mira 5 vídeos d'anime)...",
    moderation: "Moderació",
    newMissionAdded: "S'ha afegit una missió nova!",
    noAppealsSubmittedYet: "Encara no s'han enviat apel·lacions.",
    noBannersSavedYet: "Encara no hi ha bàners desats.",
    noMatchingAuditLogEntriesYet: "Encara no hi ha entrades coincidents al registre d'auditoria.",
    noNonDemoAccountsRegisteredYet: "Encara no hi ha comptes no de demostració registrats.",
    noReportsMatchThisFilter: "Cap denúncia no coincideix amb aquest filtre.",
    noSeasonalEventLinkGeneral: "Sense enllaç d'esdeveniment de temporada (general)",
    noUserFeedbackMatchesTheFilter: "Cap comentari d'usuari no coincideix amb el filtre.",
    noVideosInDatabaseYet: "Encara no hi ha vídeos a la base de dades.",
    oneTime: "Una vegada",
    openOnly: "Només oberts",
    openReports: "Denúncies obertes",
    or: "o",
    originalVideoSourcesOfflineFallback: "Fonts de vídeo originals i alternativa fora de línia",
    password: "Contrasenya:",
    pending: "pendent",
    phase: "Fase:",
    play: "Reprodueix",
    postComment: "Publica un comentari",
    previewToken: "Testimoni de vista prèvia",
    profileTheme: "Tema del perfil",
    publishVideo: "Publica el vídeo",
    quickInitial1VideoTitleUpload: "Pujada ràpida inicial d'1 vídeo + títol abans de l'etapa 7 de l'Estudi.",
    quickUploadAdmin: "Pujada ràpida (administrador)",
    readOnlyChronologicalTrailForSign: "Rastre cronològic de només lectura per a inicis de sessió, 2FA, revocacions de sessions i límits de velocitat.",
    realAnalyticsNonDemo: "Analítica real (no de demostració)",
    realChannels: "Canals reals",
    realVideos: "Vídeos reals",
    reject: "Rebutja",
    rejectedByAdmin: "Rebutjat per l'administrador",
    reloadAnalytics: "Torna a carregar l'analítica",
    reportDismissed: "S'ha descartat la denúncia.",
    reportsQueue: "Cua de denúncies",
    reviewAppeals: "Revisa les apel·lacions",
    reviewerNote: "Nota del revisor...",
    role: "Rol:",
    routeZonesAnime: "Ruta (/zones/anime)",
    route: "Ruta:",
    royaltyFreeVideoCatalog: "Catàleg de vídeos lliures de drets",
    safeToReRunWithoutDuplicates: "Segur tornar a executar sense duplicats. Suprimiu les dades de demostració després de penjar vídeos reals a l'Estudi (etapa 7).",
    saveBanner: "Desa el bàner",
    saveMission: "Desa la missió",
    searchActionUidUsernameOrSummary: "Cerca acció, UID, nom d'usuari o resum...",
    seasonal: "De temporada",
    seasonalEventNameEGWinter: "Nom de l'esdeveniment de temporada (p. ex. gala hivernal de l'escull)...",
    seasonalEventSaved: "S'ha desat l'esdeveniment de temporada!",
    security: "Seguretat",
    securityAuditLogImmutable: "Registre d'auditoria de seguretat (immutable)",
    selectAVideoAndEnterA: "Primer seleccioneu un vídeo i introduïu un títol.",
    sender: "Remitent:",
    shareVideo: "Comparteix el vídeo",
    shopItemDeleted: "S'ha suprimit l'element de la botiga.",
    shortEventDescription: "Descripció curta de l'esdeveniment...",
    shortSubtitle: "Subtítol curt...",
    shortVideoSummary: "Resum curt del vídeo...",
    showingUserFeedbackSubmittedFromSettings: "Es mostren els comentaris d'usuaris enviats des de Configuració (S12-04) i el Centre d'ajuda.",
    stickerPack: "Paquet d'adhesius",
    subCategory: "Subcategoria",
    switchAccount: "Canvia de compte",
    tagsCommaSeparated: "Etiquetes (separades per comes)",
    target: "Objectiu",
    targetAccountBanned: "S'ha prohibit el compte objectiu.",
    targetDeletedTakenDown: "Objectiu suprimit/retirat.",
    testAccount: "Compte de prova:",
    thisPageIsOnlyAvailableFor: "Aquesta pàgina només està disponible per a ",
    thumbnailOptional: "Miniatura (opcional)",
    toContinue: "per continuar:",
    toUpdateToTheLatestSeekable: "per actualitzar al format cercable més recent.",
    total: "total",
    type: "Tipus",
    typeDeleteDemoToConfirm: "Escriviu SUPRIMEIX LA DEMOSTRACIÓ per confirmar.",
    unban: "Desprohibeix",
    until: "fins a",
    uploadVideo: "Penja un vídeo",
    userModeration: "Moderació d'usuaris",
    usesOfficialRoyaltyFreeHttpsStreaming: "Utilitza fonts oficials d'emissió HTTPS lliures de drets (Wikimedia Commons, Internet Archive, Blender Foundation, Video.js) amb alternativa automàtica a clips locals quan està fora de línia.",
    videoApproved: "S'ha aprovat el vídeo.",
    videoDeleted: "S'ha suprimit el vídeo.",
    videoFileMp4Webm: "Fitxer de vídeo (MP4/WebM) *",
    videoHidden: "S'ha amagat el vídeo.",
    videoMoodOptional: "Estat d'ànim del vídeo (opcional)",
    videoTitle: "Títol del vídeo *",
    videosShorts: "Vídeos i Shorts",
    videosList: "Llista de vídeos",
    views: "Visualitzacions",
    virtualCoinShop: "Botiga de monedes virtuals",
    warn: "Avís",
    warningSentToUser: "S'ha enviat un avís a l'usuari.",
    warnings: "Avísos:",
    watchMinutes: "Minuts de visualització",
    watchVideos: "Mira vídeos",
    weekly: "Setmanal",
    zone: "Zona",
  },
  accessibility: {
    poseExpressionVariants: "(Variants de postura/expressió)",
    aBExperimentsRequire2To: "Els experiments A/B requereixen de 2 a 3 variants.",
    buttonsButtonRippleEffect: "Botons (efecte de botó i ondulació):",
    closeDrawer: "Tanca el calaix",
    closeDrawer_2: "Tanca el calaix",
    closeReactionDuet: "Tanca el duet de reacció",
    closeVoting: "Tanca la votació",
    dangerButtonClicked: "S'ha fet clic al botó de perill!",
    ghostButtonClicked: "S'ha fet clic al botó fantasma!",
    iconbuttonClicked: "S'ha fet clic al botó d'icona",
    localAccountVerificationEmailUseThe: "Correu de verificació del compte local. Utilitzeu el testimoni o el botó següent per continuar.",
    maximum2TitleVariants: "Màxim 2 variants de títol.",
    maximum3ThumbnailVariants: "Màxim 3 variants de miniatura.",
    openAdminPanel: "Obre el tauler d'administració",
    openAnyVideoAndTapThe: "Obriu qualsevol vídeo i toqueu el botó Estudi sota el reproductor per capturar paraules dels subtítols.",
    openAnyVideoPlayerToCreate: "Obriu qualsevol reproductor de vídeo per crear notes Markdown amb marca de temps o marcadors de color a la barra de cerca.",
    openSlideDrawerDemo: "Obre la demostració del calaix lliscant",
    openVoting: "Obre la votació",
    outlineButtonClicked: "S'ha fet clic al botó de contorn!",
    primaryButtonClicked: "S'ha fet clic al botó principal!",
    secondaryButtonClicked: "S'ha fet clic al botó secundari!",
    toggle: "Activa/desactiva",
    toggleAllIcons: "Activa/desactiva totes les icones",
    uploadedSintel1080pBlenderOpenMovie: "Penjat: Sintel 1080p Blender Open Movie Review!",
  },
  routes: {
    applicationError: "Error de l'aplicació",
    failedToLoadAdminPanel: "No s'ha pogut carregar el tauler d'administració",
    failedToLoadChannel: "No s'ha pogut carregar el canal",
    failedToLoadCircleDetails: "No s'han pogut carregar els detalls del cercle",
    failedToLoadClipDetails: "No s'han pogut carregar els detalls del clip",
    failedToLoadClips: "No s'han pogut carregar els clips",
    failedToLoadCommunityCircles: "No s'han pogut carregar els cercles comunitaris",
    failedToLoadCommunityGuidelines: "No s'han pogut carregar les normes de la comunitat",
    failedToLoadContributionsHub: "No s'ha pogut carregar el centre de contribucions",
    failedToLoadConversation: "No s'ha pogut carregar la conversa",
    failedToLoadDataInspector: "No s'ha pogut carregar l'inspector de dades",
    failedToLoadDevMailbox: "No s'ha pogut carregar la bústia de desenvolupament",
    failedToLoadDigitalWellbeing: "No s'ha pogut carregar el benestar digital",
    failedToLoadDownloads: "No s'han pogut carregar les baixades",
    failedToLoadEmbedPlayer: "No s'ha pogut carregar el reproductor incrustat",
    failedToLoadFollowing: "No s'han pogut carregar els seguits",
    failedToLoadHelpCenter: "No s'ha pogut carregar el centre d'ajuda",
    failedToLoadHelpTopic: "No s'ha pogut carregar el tema d'ajuda",
    failedToLoadHistory: "No s'ha pogut carregar l'historial",
    failedToLoadHome: "No s'ha pogut carregar l'inici",
    failedToLoadKuroReward: "No s'ha pogut carregar Kuro Reward",
    failedToLoadKuroShop: "No s'ha pogut carregar Kuro Shop",
    failedToLoadKurotubeStudio: "No s'ha pogut carregar KuroTube Studio",
    failedToLoadKurowrapped: "No s'ha pogut carregar KuroWrapped",
    failedToLoadLikedVideos: "No s'han pogut carregar els vídeos agradats",
    failedToLoadMessages: "No s'han pogut carregar els missatges",
    failedToLoadMyNotes: "No s'han pogut carregar les meves notes",
    failedToLoadNotifications: "No s'han pogut carregar les notificacions",
    failedToLoadOnThisDay: "No s'han pogut carregar els records d'avui fa anys",
    failedToLoadPasswordRecovery: "No s'ha pogut carregar la recuperació de contrasenya",
    failedToLoadPasswordReset: "No s'ha pogut carregar el restabliment de contrasenya",
    failedToLoadPlaylists: "No s'han pogut carregar les llistes de reproducció",
    failedToLoadPrivacyPolicy: "No s'ha pogut carregar la política de privacitat",
    failedToLoadPrivateVault: "No s'ha pogut carregar la caixa forta privada",
    failedToLoadProfile: "No s'ha pogut carregar el perfil",
    failedToLoadRegistrationPage: "No s'ha pogut carregar la pàgina de registre",
    failedToLoadReleaseSchedule: "No s'ha pogut carregar el calendari de publicació",
    failedToLoadSearchResults: "No s'han pogut carregar els resultats de cerca",
    failedToLoadSeriesDetails: "No s'han pogut carregar els detalls de la sèrie",
    failedToLoadSeriesHub: "No s'ha pogut carregar el centre de sèries",
    failedToLoadSettings: "No s'ha pogut carregar la configuració",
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
    pageNotFound: "No s'ha trobat la pàgina",
  },
  gamification: {
    msg_1StreakShield: " (+1 escut de ratxa)",
    streakFreezeActive: " (congelació de ratxa activa!)",
    buy: "+ Compra",
    buyMore: "+ Compra'n més",
    msg_1StreakFreezeCrystal: "+1 cristall de congelació de ratxa",
    avatarFrame: "+Marc d'avatar",
    msg_1DayMissed1StreakFreeze: "1 dia perdut — 1 congelació de ratxa protegirà automàticament la vostra ratxa avui.",
    accountIsInactiveOrRestricted: "El compte està inactiu o restringit.",
    activeBoostsNone: "Impulsos actius: cap",
    activity: "Activitat",
    allLevels: "Tots els nivells",
    alreadyCheckedInToday: "Ja us heu registrat avui.",
    angry: "Enfadat",
    autoArmed: "Armat automàticament",
    avatarPreview: "Vista prèvia de l'avatar",
    awesome: "Genial!",
    badgeUnlocked: "INSÍGNIA DESBLOQUEJADA!",
    best: "El millor",
    bonusTidalCyanFrame: "Bonificació: marc cian de marea",
    buy_2: "Compra",
    buyNow: "Compra ara",
    cancelChangeMethod: "Cancel·la i canvia el mètode",
    categorySpotlight: "Focus de categoria",
    checkStatusSimulatePaymentSuccess: "Comprova l'estat / simula l'èxit del pagament",
    checkInFailed: "Ha fallat el registre",
    checkedInToday: "Registrat avui",
    claim: "Reclama",
    claimed: "Reclamat",
    claiming: "S'està reclamant...",
    closeBadgeDetails: "Tanca els detalls de la insígnia",
    closeCelebration: "Tanca la celebració",
    closeDialog: "Tanca el diàleg",
    closePreview: "Tanca la vista prèvia",
    coinsDayCap: "Límit diari de monedes",
    common: "Comú",
    completeTargetToUnlock: "Completa l'objectiu per desbloquejar",
    copied: "Copiat!",
    current: "Actual",
    d7Grand: "D7 • Gran",
    dailyCheckIn: "Registre diari",
    dailyCoinCap: "Límit diari de monedes",
    date: "Data",
    detail: "Detall",
    downloadQr: "Baixa el QR",
    epic: "Èpic",
    equip: "Equipa",
    equipNow: "Equipa ara",
    equipped: "Equipat",
    equippedCosmeticUpdated: "S'ha actualitzat el cosmètic equipat!",
    excited: "Emocionat",
    failedToClaimMission: "No s'ha pogut reclamar la missió",
    failedToEquipItem: "No s'ha pogut equipar l'element",
    failedToUpdateProfileShowcase: "No s'ha pogut actualitzar l'aparador del perfil",
    failedToUseItem: "No s'ha pogut utilitzar l'element",
    filterMonth: "Filtra el mes",
    fireShot: "Tret de foc",
    frame: "Marc",
    framePreview: "Vista prèvia del marc",
    happy: "Feliç",
    instantQrisAllEWallets: "QRIS instantani (totes les carteres electròniques)",
    insufficientVirtualCoinsBalance: "Saldo insuficient de monedes virtuals.",
    itemIsNotAvailableInThe: "L'element no està disponible a la botiga.",
    itemNotOwnedInInventory: "Element no posseït a l'inventari.",
    jealous: "Gelós",
    kuroInteractive: "Kuro (interactiu)",
    kuroCostume: "Vestit de Kuro",
    kuroMascot: "Mascota Kuro",
    kuroRewardNavigation: "Navegació de Kuro Reward",
    kuroShop: "Botiga Kuro",
    kuroShopCategories: "Categories de la botiga Kuro",
    kuroShopCategoryCarousel: "Carrusel de categories de la botiga Kuro",
    kyuuuTapKuroToChat: "Kyuuu~! Toqueu Kuro per xatejar!",
    ledger: "Llibre major",
    ledgerEntryDetails: "Detalls de l'entrada del llibre major",
    legendary: "Llegendari",
    levelUp: "PUJA DE NIVELL!",
    levels06Roadmap: "Full de ruta de nivells 0–6",
    limited: "Limitat",
    limitedEvent: "ESDEVENIMENT LIMITAT",
    list: "Llista",
    locked: "Bloquejat",
    love: "Amor",
    maxLevel: "Nivell màxim",
    minimize: "Minimitza",
    missed2DaysCheckInRestarts: "Heu perdut 2+ dies — el registre es reinicia des del dia 1.",
    missionNotFound: "No s'ha trobat la missió.",
    missionProgressHasNotReachedThe: "El progrés de la missió encara no ha assolit l'objectiu.",
    missionRewardHasAlreadyBeenClaimed: "La recompensa de la missió ja s'ha reclamat per a aquest període.",
    mood: "Estat d'ànim",
    needCoins: "Calen monedes",
    newPerksUnlocked: "Avantatges nous desbloquejats:",
    nextItem: "Element següent",
    noActiveMissions: "Sense missions actives",
    noBadgesInThisCategory: "Sense insígnies en aquesta categoria",
    noMatchingOutfitsOrItemsFound: "No s'ha trobat cap vestit o element coincident.",
    noPublicCatalogVideosFoundYet: "Encara no s'han trobat vídeos de catàleg públic.",
    noUnlockedBadgesYet: "Encara no hi ha insígnies desbloquejades",
    notOwned0x: "No posseït (0x)",
    on: "Activat",
    onlyAdminsCanDeleteCatalogItems: "Només els administradors poden suprimir elements del catàleg.",
    onlyAdminsCanManageSeasonalEvents: "Només els administradors poden gestionar esdeveniments de temporada.",
    onlyAdminsCanModifyMissions: "Només els administradors poden modificar missions.",
    onlyAdminsCanModifyShopItems: "Només els administradors poden modificar elements de la botiga.",
    openKuroBuddy: "Obre Kuro Buddy",
    outOfStockPurchaseOneFirst: "Sense estoc. Primer compreu-ne un a la botiga Kuro.",
    owned: "En propietat",
    pet: "Mascota",
    pinned: "Fixat",
    pressFireShotToPreviewLive: "Premeu \"Tret de foc\" per previsualitzar danmaku volador en directe",
    previewOnProfileCardBackdrop: "Vista prèvia al fons de la targeta de perfil",
    previousItem: "Element anterior",
    progress: "Progrés",
    purchaseFailed: "Ha fallat la compra",
    rare: "Rar",
    readyToday: "A punt avui",
    recommend: "Recomana",
    removeFromShowcase: "Treu de l'aparador",
    rest: "Descans",
    rewardsOutfits: "Recompenses i vestits",
    sad: "Trist",
    scared: "Espantat",
    searchLedger: "Cerca al llibre major...",
    searchOutfitsFramesDanmakuStickers: "Cerca vestits, marcs, danmaku, adhesius...",
    selectKuroMood: "Seleccioneu l'estat d'ànim de Kuro:",
    serverVerified: "Verificat pel servidor",
    shopItemNotFound: "No s'ha trobat l'element de la botiga.",
    showAll: "Mostra-ho tot",
    showAllBadges: "Mostra totes les insígnies",
    signInIsRequired: "Cal iniciar sessió.",
    signInToEarnLevel06: "Inicieu sessió per guanyar EXP de nivell 0–6, ratxes de registre diari, missions i 34 insígnies il·lustrades.",
    signInToEquipItems: "Inicieu sessió per equipar elements.",
    signInToPreviewAndUnlock: "Inicieu sessió per previsualitzar i desbloquejar vestits Kuro, marcs d'avatar, temes de perfil i elements d'utilitat amb monedes virtuals.",
    signInToTrackYourVirtual: "Inicieu sessió per fer el seguiment del vostre saldo de monedes virtuals i EXP.",
    signInWithAnActiveAccount: "Inicieu sessió amb un compte actiu per reclamar missions.",
    signInWithAnActiveAccount_2: "Inicieu sessió amb un compte actiu per fer el registre diari.",
    signInWithAnActiveAccount_3: "Inicieu sessió amb un compte actiu per comprar.",
    signInWithAnActiveAccount_4: "Inicieu sessió amb un compte actiu per utilitzar elements d'utilitat.",
    sort: "Ordena:",
    statusUnlocked: "Estat: desbloquejat!",
    streakFreezeCrystalWorksAutomaticallyTo: "El cristall de congelació de ratxa funciona automàticament per protegir la vostra ratxa si perdeu 1 dia.",
    streakFreezeCrystals: "Cristalls de congelació de ratxa",
    supportedByAllEWalletsMobile: "Compatible amb totes les carteres electròniques i la banca mòbil",
    table: "Taula",
    tapKuroToSeeReactions: "Toqueu Kuro per veure reaccions!",
    tapKuro: "Toqueu Kuro!",
    tapLevel: "Toqueu el nivell",
    tapTakoOrPickAnExpression: "Toqueu Tako o trieu una expressió a sota!",
    theme: "TEMA",
    thisSeasonalEditionItemIsNo: "Aquest element d'edició de temporada ja no està actiu.",
    tickle: "Pessigolles",
    timestamp: "Marca de temps",
    toggleKuroBuddyPanel: "Activa/desactiva el tauler Kuro Buddy",
    totalPayment: "Pagament total",
    tryText: "Prova",
    trySelectingAnotherMissionFilter: "Proveu de seleccionar un altre filtre de missió.",
    unlockThisBadgeFirstToShowcase: "Primer desbloquegeu aquesta insígnia per mostrar-la.",
    unlocked: "Desbloquejat",
    upcoming: "Proper",
    use: "Utilitza",
    utilityItemNotFound: "No s'ha trobat l'element d'utilitat.",
    validFor: "Vàlid per a:",
    verifiedLedgerEntries: "entrades verificades del llibre major",
    verifyingBankIndonesiaQris: "S'està verificant el QRIS de Bank Indonesia...",
    viewEventMissions: "Mostra les missions de l'esdeveniment",
    virtualCoins: "Monedes virtuals",
    watchVideosPostCommentsOrCheck: "Mireu vídeos, publiqueu comentaris o registreu-vos diàriament per desbloquejar les vostres primeres insígnies.",
    yaaawnKuroIsTakingA5: "Baaaadall... Kuro fa una migdiada de 5 minuts... Zzz",
    youAlreadyOwnThisCosmeticItem: "Ja posseïu aquest element cosmètic.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (local)",
    accountCreatedPleasePersonalizeYourProfile: "Compte creat! Personalitzeu el vostre perfil.",
    accountEmailAddress: "Adreça de correu del compte",
    accountNotFoundToComplete2fa: "No s'ha trobat el compte per completar la verificació 2FA.",
    addAnotherAccount: "Afegeix un altre compte",
    alreadyHaveAnAccount: "Ja teniu un compte?",
    anErrorOccurredWhileProcessingThe: "S'ha produït un error en processar la sol·licitud.",
    and: "i",
    animeFanContentCreatorOnKurotube: "Fan d'anime i creador de contingut a KuroTube!",
    appTheme: "Tema de l'aplicació",
    appearanceLanguage: "Aparença i idioma",
    available: "Disponible",
    backToSignIn: "Torna a Inicia sessió",
    becauseKurotubeRunsOnALocal: "Com que KuroTube funciona amb un backend local d'etapa 2, s'ha enviat un correu simulat a ",
    checkingAvailability: "S'està comprovant la disponibilitat...",
    chooseAGoogleAccount: "Trieu un compte de Google",
    chooseAnActiveKurotubeAccount: "Trieu un compte actiu de KuroTube",
    chooseYourProfileAvatar: "Trieu l'avatar del vostre perfil",
    chooseYourVisualThemeAndApp: "Trieu el vostre tema visual i l'idioma de l'aplicació",
    closeAccountSwitcher: "Tanca el commutador de comptes",
    closeSignIn: "Tanca l'inici de sessió",
    confirmNewPassword: "Confirma la contrasenya nova",
    connecting: "S'està connectant...",
    continue: "Continua",
    continueThisAction: "continua aquesta acció",
    continueToKurotubeWithOneTap: "Continua a KuroTube amb un toc:",
    continueWatchingAsGuest: "Continua mirant com a convidat",
    continueWithThisEmail: "Continua amb aquest correu",
    createAStrongNewPasswordFor: "Creeu una contrasenya nova segura per al vostre compte de KuroTube",
    createKurotubeAccount: "Crea un compte de KuroTube",
    createNewAccount: "Crea un compte nou",
    creatingAccount: "S'està creant el compte...",
    currentPasswordIsIncorrect: "La contrasenya actual és incorrecta",
    darkTheme: "Tema fosc",
    dateOfBirthMin13Years: "Data de naixement (mín. 13 anys)",
    demoAccountsAreForInteractionSimulation: "Els comptes de demostració només són per a simulació d'interacció i no es poden utilitzar per iniciar sessió.",
    demoAccountsCannotBeUsedTo: "Els comptes de demostració no es poden utilitzar per iniciar sessió.",
    devMailboxDevMailbox: "Bústia de desenvolupament (/dev/mailbox)",
    displayName: "Nom visible",
    emailAddress: "Adreça de correu",
    emailOrUsername: "Correu o nom d'usuari",
    emailOrUsernameNotFound: "No s'ha trobat el correu o nom d'usuari",
    enterOneOfYourUnusedSingle: "Introduïu un dels vostres codis de recuperació d'un sol ús no utilitzats (p. ex. ABCD-1234).",
    enterThe6DigitCodeFrom: "Introduïu el codi de 6 dígits de l'aplicació d'autenticació.",
    enterYourEmailOrUsername: "Introduïu el vostre correu o nom d'usuari...",
    enterYourPassword: "Introduïu la vostra contrasenya...",
    enterYourRegisteredEmailToReceive: "Introduïu el vostre correu registrat per rebre un enllaç de recuperació",
    exampleSakuraHaruka: "Exemple: Sakura Haruka",
    failedToResetPassword: "No s'ha pogut restablir la contrasenya",
    failedToSwitchAccount: "No s'ha pogut canviar de compte",
    failedToSwitchProfile: "No s'ha pogut canviar de perfil",
    fair: "Acceptable",
    finishEnterHome: "Acaba i entra a l'inici",
    forgotPassword: "Heu oblidat la contrasenya?",
    forgotPassword_2: "Heu oblidat la contrasenya?",
    googleSignInFailedPleaseTry: "Ha fallat l'inici de sessió amb Google. Torneu-ho a provar.",
    hidePassword: "Amaga la contrasenya",
    iAgreeToKurotube: "Accepto KuroTube",
    invalidAuthenticatorCode: "Codi d'autenticació no vàlid.",
    invalidEmailAddressFormat: "Format d'adreça de correu no vàlid",
    invalidOrAlreadyUsedRecoveryCode: "Codi de recuperació no vàlid o ja utilitzat.",
    joinTheLargestCommunityOfAnime: "Uniu-vos a la comunitat més gran de creadors i espectadors d'anime",
    kidsProfile: "Perfil infantil",
    kurotubeUsersMustBeAtLeast: "Els usuaris de KuroTube han de tenir almenys 13 anys.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube adaptarà les recomanacions de vídeo al vostre canal d'inici",
    lightTheme: "Tema clar",
    minimum8Characters: "Mínim 8 caràcters...",
    mustBeSignedIn: "Cal haver iniciat sessió",
    mustBeSignedInToChange: "Cal haver iniciat sessió per canviar la contrasenya",
    mustBeSignedInToUpdate: "Cal haver iniciat sessió per actualitzar el perfil",
    nameEmailCom: "nom@correu.com",
    nameGmailCom: "nom@gmail.com",
    newPassword: "Contrasenya nova",
    newPasswordMustBeAtLeast: "La contrasenya nova ha de tenir almenys 8 caràcters",
    newToKurotubeCommunity: "Nou a la comunitat KuroTube?",
    noSavedAccountsYetSignIn: "Encara no hi ha comptes desats. Inicieu sessió per afegir un compte.",
    openDevMailbox: "Obre la bústia de desenvolupament",
    or: "O",
    password: "Contrasenya",
    passwordConfirmationDoesNotMatch: "La confirmació de la contrasenya no coincideix",
    passwordMustBeAtLeast8: "La contrasenya ha de tenir almenys 8 caràcters",
    passwordResetLinkSentToDev: "S'ha enviat l'enllaç de restabliment de contrasenya a /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "El testimoni de restabliment de contrasenya no és vàlid o ha caducat.",
    passwordStrength: "Fortalesa de la contrasenya:",
    passwordUpdatedPleaseSignIn: "S'ha actualitzat la contrasenya! Inicieu sessió.",
    pickAFavoritePresetCharacterOr: "Trieu un personatge predefinit preferit o pengeu la vostra pròpia foto",
    pleaseEnterAValidEmailAddress: "Introduïu una adreça de correu vàlida",
    pleaseEnterYourDateOfBirth: "Introduïu la vostra data de naixement (política d'edat)",
    pleaseEnterYourDisplayName: "Introduïu el vostre nom visible",
    pleaseEnterYourKurotubeAccountDetails: "Introduïu les dades del vostre compte de KuroTube.",
    pleaseEnterYourKurotubeEmailOr: "Introduïu el vostre correu o nom d'usuari de KuroTube",
    pleaseEnterYourPassword: "Introduïu la vostra contrasenya",
    primaryLanguage: "Idioma principal",
    profileNotFound: "No s'ha trobat el perfil",
    quickSignInAsNakamaGoogle: "Inici ràpid de sessió com a Nakama Google",
    recovery: "Recuperació",
    recoveryLinkSent: "S'ha enviat l'enllaç de recuperació!",
    registrationFailedPleaseTryAgain: "Ha fallat el registre. Torneu-ho a provar.",
    rememberMe: "Recorda'm",
    repeatNewPassword: "Repetiu la contrasenya nova...",
    resetPassword: "Restableix la contrasenya",
    resetTokenNotFoundPleaseCheck: "No s'ha trobat el testimoni de restabliment. Comproveu l'enllaç de nou.",
    savedAccounts: "Comptes desats",
    selectedAccountWasNotFound: "No s'ha trobat el compte seleccionat",
    showPassword: "Mostra la contrasenya",
    signIn: "Inicia sessió",
    signInFailedPleaseVerifyYour: "Ha fallat l'inici de sessió. Verifiqueu les vostres credencials.",
    signInHere: "Inicieu sessió aquí",
    signInToKurotube: "Inicieu sessió a KuroTube",
    signInWithGoogle: "Inicieu sessió amb Google",
    signInWithYourKurotubeAccount: "Inicieu sessió amb el vostre compte de KuroTube per interactuar, desar l'historial de visualització i donar suport als vostres creadors preferits!",
    signOutOfAllAccounts: "Tanca la sessió de tots els comptes",
    signUp: "Registra't",
    signUpNow: "Registra't ara",
    signedOutOfAllAccounts: "S'ha tancat la sessió de tots els comptes",
    signingIn: "S'està iniciant sessió...",
    strong: "Forta",
    switchAccountProfile: "Canvia de compte i perfil",
    termsOfServiceV10: "Condicions del servei v1.0",
    twoStepVerification: "Verificació en dos passos",
    twoStepVerification2faIsRequired: "La verificació en dos passos (2FA) és obligatòria per a aquest compte.",
    uniqueUsername: "Nom d'usuari únic",
    updating: "S'està actualitzant...",
    uploadCustomPhoto: "Penja una foto personalitzada",
    userNotFound: "No s'ha trobat l'usuari",
    usernameIsInvalidOrAlreadyTaken: "El nom d'usuari no és vàlid o ja està en ús",
    verificationFailedPleaseCheckYourCode: "Ha fallat la verificació. Comproveu el vostre codi.",
    verificationToken: "Testimoni de verificació",
    verificationTokenIsInvalidOrExpired: "El testimoni de verificació no és vàlid o ha caducat.",
    verifySignIn: "Verifica i inicia sessió",
    verifyUsingYourRegisteredWebauthnPasskey: "Verifiqueu amb la vostra clau d'accés WebAuthn registrada o la biometria del dispositiu.",
    verifyWithPasskey: "Verifica amb clau d'accés",
    verifyingPasskey: "S'està verificant la clau d'accés...",
    veryStrongSecure: "Molt forta (segura)",
    veryWeak: "Molt feble",
    welcomeToKurotube: "Benvingut a KuroTube!",
    whatAreYourInterests: "Quins són els vostres interessos?",
    youMustAgreeToTheKurotube: "Heu d'acceptar les Condicions del servei de KuroTube.",
    yourEmailHasBeenVerifiedPlease: "S'ha verificat el vostre correu! Inicieu sessió.",
  },
  analytics: {
    activeDays: "dies actius",
    activityIndex0100: "Índex d'activitat (0–100)",
    additionalCountriesBreakdown: "Desglossament de països addicionals",
    audienceAnalyticsCards: "Targetes d'analítica del públic",
    backToYourAudience: "Torna al vostre públic",
    clipsCreated: "Clips creats",
    completeBreakdown: "Desglossament complet",
    downloadPngCard: "Baixa la targeta PNG",
    failedToRenderKurowrappedCard: "No s'ha pogut representar la targeta KuroWrapped.",
    favoriteChannels: "Canals preferits",
    hourlyViewingDensity: "Densitat de visualització per hora",
    hrs: "h",
    index0100: "Índex 0–100",
    kurowrappedCardIsReadyToShare: "La targeta KuroWrapped està a punt per compartir!",
    latestCreation: "Creació més recent",
    latestRelease: "Publicació més recent",
    nextAudienceCard: "Targeta de públic següent",
    notesSaved: "Notes desades",
    onThisDayMemories: "Records d'avui fa anys",
    openFullBreakdown: "Obre el desglossament complet",
    peak: "Pico",
    previousAudienceCard: "Targeta de públic anterior",
    recentActivity: "Activitat recent",
    selectKurowrappedYear: "Seleccioneu l'any de KuroWrapped",
    selected: "Seleccionat",
    sessionDurationDistribution: "Distribució de la durada de la sessió",
    shareCard: "Comparteix la targeta",
    shares: "Comparticions",
    swipeTapAnyCardForFull: "Llisqueu i toqueu qualsevol targeta per a detalls complets",
    topVideosLiveStreams: "Vídeos i emissions en directe principals",
    topZones: "Zones principals",
    totalFollowers: "Total de seguidors",
    videosDays: "Vídeos i dies",
    viewCategoryDetails: "Mostra els detalls de la categoria",
    viewWatchesClipsAchievementsFromThis: "Mostra visualitzacions, clips i assoliments d'aquest dia en anys anteriors",
    watchTime: "Temps de visualització",
    watchTime_2: "Temps de visualització",
    weeklyActivityDistribution: "Distribució d'activitat setmanal",
    window: "Finestra",
    yourAudience: "El vostre públic",
  },
  search: {
    allDurations: "Totes les durades",
    allQualities: "Totes les qualitats",
    allTypes: "Tots els tipus",
    anytime: "En qualsevol moment",
    channels: "Canals",
    communityCircles: "Cercles comunitaris",
    contentChannels: "Contingut i canals",
    duration: "Durada",
    episode: "Episodi",
    exploreSearchContent: "Explora i cerca contingut",
    followers: "seguidors",
    hasSubtitlesVtt: "Té subtítols (VTT)",
    highestRated: "Els més ben valorats",
    insideVideoSubtitles: "Dins el vídeo (subtítols)",
    long10Min: "Llarg (> 10 min)",
    medium110Min: "Mitjà (1 - 10 min)",
    members: "membres",
    mostPopular: "Els més populars",
    mostRelevant: "Els més rellevants",
    multiAudioDubbed: "Multiàudio / doblat",
    newest: "Els més nous",
    noMatchingResults: "Sense resultats coincidents",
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
    tryDifferentKeywordsOrAdjustDuration: "Proveu paraules clau diferents o ajusteu els filtres de durada, qualitat i data de pujada.",
    typeWordsOrDialogueSpokenInside: "Escriviu paraules o diàlegs parlats dins els vídeos a la barra de cerca de dalt per saltar directament a aquest moment.",
    uploadDate: "Data de pujada",
    videoMood: "Estat d'ànim del vídeo",
    videos: "VÍDEOS",
    visitChannel: "Visita el canal",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Sessions actives, 2FA i privacitat",
    allTopics: "Tots els temes",
    backToHelpCenter: "Torna al centre d'ajuda",
    clickToUploadScreenshot: "Feu clic per penjar una captura de pantalla",
    closeTopicExplorer: "Tanca l'explorador de temes",
    configurePipCaptionsDanmaku: "Configureu PiP, subtítols i danmaku",
    contactUs: "Contacteu-nos",
    describeYourIssueInDetailIncluding: "Descriviu el vostre problema en detall, incloent-hi quan va passar o qualsevol missatge d'error...",
    didThisOfficialGuideHelpResolve: "Aquesta guia oficial us ha ajudat a resoldre el vostre problema?",
    documentTableOfContents: "Taula de continguts del document",
    expandAllSteps: "Amplia tots els passos",
    failedToSendSupportMessage: "No s'ha pogut enviar el missatge de suport.",
    findGuidesFor60fpsPlaybackDanmaku: "Trobeu guies per a reproducció a 60 FPS, danmaku, subtítols, configuració del compte i emmagatzematge fora de línia.",
    guideCategories: "Categories de guies",
    guideStepsCopiedToClipboard: "S'han copiat els passos de la guia al porta-retalls.",
    guideSummary: "Resum de la guia",
    guidelines: "Directrius",
    help: "Ajuda",
    helpPolicySettings: "Configuració d'ajuda i política",
    helpCategories: "Categories d'ajuda",
    helpCenter: "Centre d'ajuda",
    helpSettings: "Configuració d'ajuda",
    helpTopicExplorer: "Explorador de temes d'ajuda",
    helpTopicSearchResults: "Resultats de cerca de temes d'ajuda",
    howCanWeHelp: "Com us podem ajudar?",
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
    offlineDownloads: "Baixades fora de línia",
    openHelpTopicExplorer: "Obre l'explorador de temes d'ajuda",
    openTopicExplorer: "Obre l'explorador de temes",
    playerAudio: "Reproductor i àudio",
    pleaseDescribeYourIssueMin8: "Descriviu el vostre problema (mín. 8 caràcters)",
    pngJpgUpTo5mb: "PNG, JPG fins a 5 MB",
    popular: "Popular",
    popularSearches: "Cerques populars:",
    prerequisitesRequirements: "Requisits previs i requeriments",
    print: "Imprimeix",
    privacy: "Privacitat",
    questionsAboutThisPolicyContactKurotube: "Preguntes sobre aquesta política? Contacteu amb el suport de KuroTube.",
    quickJump: "Salt ràpid",
    quickSelfService: "Autoservei ràpid",
    readGuide: "Llegeix la guia",
    removeScreenshot: "Treu la captura de pantalla",
    reportAnIssue: "Informa d'un problema",
    screenshotAttachmentOptional: "Adjunt de captura de pantalla (opcional):",
    screenshotPreview: "Vista prèvia de la captura",
    searchHelpTopics: "Cerca temes d'ajuda",
    searchTopicsDanmakuSubtitlesPip: "Cerca temes (danmaku, subtítols, PiP)...",
    selectACategoryOrSearchStep: "Seleccioneu una categoria o cercqueu guies pas a pas",
    sendHelpMessage: "Envia un missatge d'ajuda",
    sendTicketScreenshots: "Envia el tiquet i les captures",
    sendingReport: "S'està enviant l'informe...",
    show8PopularTopics: "Mostra 8 temes populars",
    showing: "S'està mostrant",
    stepByStepProcedure: "Procediment pas a pas",
    stillNeedHelpSendAnIssue: "Encara necessiteu ajuda? Envieu un informe de problema a l'equip oficial de suport de KuroTube.",
    supportMessageSavedTheKurotubeSupport: "S'ha desat el missatge de suport! L'equip de suport i administració de KuroTube el pot revisar.",
    terms: "Condicions",
    thankYouForYourFeedback: "Gràcies pels vostres comentaris!",
    thankYouForYourFeedbackOur: "Gràcies pels vostres comentaris! El nostre equip continua millorant les nostres guies.",
    theHelpTopicYouAreLooking: "El tema d'ajuda que cerqueu pot haver-se actualitzat o mogut.",
    topicNotFound: "No s'ha trobat el tema",
    topics: "temes",
    topics_2: "Temes",
    unableToCopyGuideRightNow: "Ara mateix no es pot copiar la guia.",
    viewGuide: "Mostra la guia",
    yesHelpful: "Sí, útil",
  },
  misc: {
    more: "...més",
    clickToTestActiveStateMicro: "(Feu clic per provar l'estat actiu i la microanimació)",
    noManualMeaningAdded: "(No s'ha afegit cap significat manual)",
    you: "(Vós)",
    importFontsCssActive: "@import fonts.css actiu",
    msg_1ColorPaletteDesignTokens: "1. Paleta de colors i testimonis de disseny",
    msg_2TypographyKurofontShowcase: "2. Tipografia i mostra de KuroFont",
    msg_3TakoMascotChibiBlueOctopus: "3. Mascota Tako (poppet blau chibi)",
    msg_4CustomSvgIconSet26: "4. Conjunt d'icones SVG personalitzades (26 icones uniformes)",
    msg_5ReusableBaseUiComponents: "5. Components d'interfície base reutilitzables",
    msg_6DigitCodeDoesNotMatch: "El codi de 6 dígits no coincideix. Assegureu-vos que el rellotge del dispositiu és precís i torneu-ho a provar.",
    accountIsRestrictedFromCreatingTime: "El compte està restringit per crear càpsules del temps.",
    addedToPlaylist: "S'ha afegit a la llista de reproducció!",
    additionalDetailsOptional: "Detalls addicionals (opcional)",
    allAnimeModernColorTokensKurofont: "Tots els testimonis de color moderns d'anime, tipografia KuroFont, mascota Tako (6 postures), 26 icones SVG uniformes amb microanimacions i components base reutilitzables per a les properes etapes.",
    animation: "Animació",
    animeVideoTitle: "Títol del vídeo d'anime",
    appLockPinMustBe4: "El PIN de bloqueig de l'aplicació ha de tenir de 4 a 8 dígits.",
    approveSuggestion: "Aprova el suggeriment",
    approved: "Aprovat",
    approvedSkipSegments: "Segments d'omissió aprovats",
    audioSyncCalibration: "Calibratge de sincronització d'àudio",
    audioVolumeLevel: "Nivell de volum d'àudio",
    authenticationIsRequiredForThisAction: "Cal autenticació per a aquesta acció.",
    autoCommunity: "Comunitat automàtica",
    autoSync: "Sincronització automàtica",
    autoplayMustBeMutedMuted1: "Reproducció automàtica (ha d'estar silenciada / muted=1)",
    autoplayNextVideo: "Reprodueix automàticament el vídeo següent",
    avatarsBadgesChipsVideoCard: "Avatars, insígnies, xips i targeta de vídeo:",
    backToFullEpisode: "Torna a l'episodi complet",
    blockedUrl: "URL bloquejat",
    browserDoesNotSupportDuetRecording: "El navegador no admet la gravació de duets",
    canvas2dContextIsUnavailable: "El context de llenç 2D no està disponible",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream no és compatible amb aquest WebView",
    cardRescheduledForTomorrow1Day: "Targeta reprogramada per a demà (interval d'1 dia).",
    changesSavedSuccessfully: "Els canvis s'han desat correctament!",
    chapterOrSkipMarkerLabelIs: "Cal l'etiqueta del capítol o marcador d'omissió.",
    chapterTitleEGMainDiscussion: "Títol del capítol (p. ex. discussió principal)",
    checkbox: "Casella de selecció",
    chooseOpmlXmlFile: "Trieu un fitxer .opml / .xml",
    clear: "Esborra",
    clearMailbox: "Esborra la bústia",
    clipTitleIsRequired: "Cal el títol del clip.",
    clipsHighlightsAreDisabledByThe: "El creador ha desactivat els clips i moments destacats en aquest vídeo.",
    commentsAreDisabledOnThisVideo: "Els comentaris estan desactivats en aquest vídeo.",
    communityChaptersSkipMarkers: "Capítols comunitaris i marcadors d'omissió",
    communityCircle: "Cercle comunitari",
    communityContribution: "Contribució comunitària",
    communityHighlights: "Moments destacats comunitaris",
    communityHighlightsAreTurnedOffBy: "El creador ha desactivat els moments destacats comunitaris per a aquest vídeo.",
    communityTrack: "Pista comunitària",
    compareTwoVideosSideBySide: "Compareu dos vídeos costat per costat amb sincronització opcional de rellotge mestre",
    configureIceStunTurn: "Configureu ICE STUN TURN",
    contentCategory: "Categoria de contingut",
    contentIsLoadedDirectlyFromThe: "El contingut es carrega directament des de la base de dades local. Inicieu sessió com a administrador per penjar vídeos o sembrar dades de demostració.",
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
    copyUrlManuallyFromTheField: "Copieu l'URL manualment des del camp.",
    createFirstClip: "Crea el primer clip",
    createYourFavoriteMomentClipFirst: "Primer creeu el vostre clip de moment preferit perquè la comunitat pugui votar i construir un reel de moments destacats.",
    creatorCurated: "Seleccionat pel creador",
    dataExportedToJson: "Dades exportades a JSON",
    databaseResetToDemoData: "S'ha restablert la base de dades a dades de demostració",
    decisionPoint: "Punt de decisió",
    defaultAudio: "Àudio per defecte",
    defaultEmbedAudioTrack: "Pista d'àudio incrustada per defecte",
    defaultEmbedSubtitle: "Subtítol incrustat per defecte",
    defaultMicrophone: "Micròfon per defecte",
    describeTheContextOrTimestampOf: "Descriviu el context o la marca de temps del problema...",
    describeThisEpisodeOrSongLyrics: "Descriviu aquest episodi o la lletra de la cançó...",
    destinationDomain: "Domini de destinació",
    devMailbox: "Bústia de desenvolupament",
    disableHighlightsTab: "Desactiva la pestanya de moments destacats",
    documentId: "ID del document",
    documents: "Documents",
    downloadQrSvg: "Baixa el QR SVG",
    dueDate: "Data de venciment",
    dueNow: "Venç ara",
    duplicate: "Duplica",
    editPlaylist: "Edita la llista de reproducció",
    editVocabulary: "Edita el vocabulari",
    embedDisabledRestricted: "Incrustació desactivada / restringida",
    embedUrl: "URL d'incrustació",
    enableDefaultSubtitles: "Activa els subtítols per defecte",
    endSec: "Fi (s)",
    enterAValidPinToDisable: "Introduïu un PIN vàlid per desactivar el bloqueig de l'aplicació.",
    exampleCyberSakuraEpisode01: "Exemple: Cyber Sakura Episodi 01...",
    exampleEnglishFansub: "Exemple: anglès (fansub)",
    experimentConfigurationSavedAndStarted: "S'ha desat i iniciat la configuració de l'experiment.",
    exploreRecommended: "Explora els recomanats",
    exported: "Exportat:",
    feedIsUnavailable: "El canal no està disponible.",
    feedUrl: "URL del canal",
    followYourFavoriteCreatorsSoTheir: "Seguiu els vostres creadors preferits perquè les seves darreres pujades apareguin a la pestanya Seguint.",
    formInputsTextControls: "Entrades de formulari i controls de text:",
    from: "De:",
    gearClicked: "S'ha fet clic a l'engranatge",
    goHome: "Ves a l'inici",
    heightPx: "Alçada (px)",
    hoverForTooltip: "Passeu el cursor per a la informació sobre eines",
    iceServerConfigurationPublicStunOptional: "Configuració del servidor ICE (STUN públic i TURN opcional)",
    iframeHtmlCode: "Codi HTML de l'iframe",
    importOpml20SubscriptionsWith: "Importa subscripcions OPML 2.0 (amb vista prèvia)",
    indexeddbIsNotSupportedInThis: "IndexedDB no és compatible amb aquest entorn",
    infoNotificationDisplayed: "S'ha mostrat la notificació d'informació!",
    interactiveDrawer: "Calaix interactiu",
    interactiveEventsMustHaveBetween2: "Els esdeveniments interactius han de tenir entre 2 i 4 opcions.",
    internetConnectionRestored: "S'ha restablert la connexió a Internet!",
    invalidChoice: "Trià no vàlida.",
    invalidClipTimeRange: "Interval de temps de clip no vàlid.",
    invalidDateTimeFormatUseYyyy: "Format de data/hora no vàlid. Utilitzeu AAAA-MM-DDTHH:mm",
    invalidEventTimestamp: "Marca de temps d'esdeveniment no vàlida.",
    invalidIanaTimezone: "Zona horària IANA no vàlida.",
    invalidMoodSelection: "Selecció d'estat d'ànim no vàlida.",
    invalidOpmlFileOrBlockedBy: "Fitxer OPML no vàlid o bloquejat per comprovació de seguretat.",
    invalidSettingsValue: "Valor de configuració no vàlid.",
    invalidUrlFormat: "Format d'URL no vàlid",
    jsonCopied: "S'ha copiat el JSON",
    kurotubeFeaturedHighlights: "Moments destacats de KuroTube",
    kurotubeFeedRefreshed: "S'ha actualitzat el canal de KuroTube!",
    kurotubeMyNotesBookmarks: "Les meves notes i marcadors de KuroTube",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube necessita permís de càmera i micròfon per gravar la vostra reacció juntament amb el vídeo original. La càmera no gravarà automàticament fins que premeu Grava.",
    kurotubeShareLink: "Enllaç de compartició de KuroTube",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: emissió de vídeo d'anime original a 60 FPS",
    learning: "Aprenentatge",
    leave: "Surt",
    leftPanel: "Tauler esquerre",
    less: "menys",
    lightMode: "Mode clar",
    likedYourCommentHyperbubbleAnalogSynth: "M'ha agradat el vostre comentari: \"Hyperbubble analog synth sounds amazing\"",
    link: "Enllaç:",
    localDbRoleSimulationJsonExport: "Base de dades local, simulació de rols i exportació JSON",
    localVerificationOrPasswordResetEmails: "Els correus locals de verificació o restabliment de contrasenya apareixeran aquí.",
    m: "m",
    mailboxCleared: "S'ha esborrat la bústia",
    markerAppliedDirectlyToVideo: "S'ha aplicat el marcador directament al vídeo!",
    markerApprovedMergedIntoVideo: "S'ha aprovat el marcador i s'ha fusionat al vídeo!",
    masterClockSynced: "Rellotge mestre: sincronitzat",
    mastered: "Dominat",
    meaning: "Significat",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder no està disponible en aquest navegador",
    mentionedYouInACommentTakokuro: "Us ha mencionat en un comentari: \"@takokuro check out this new 4K 50fps fractal!\"",
    micMuted: "Mic silenciat",
    microphonePermissionDeniedEnableRecordAudio: "S'ha denegat el permís del micròfon. Activeu RECORD_AUDIO a la configuració d'Android/navegador.",
    millisecondSyncCalibration: "Calibratge de sincronització en mil·lisegons",
    moveHighlightDown: "Baixa el moment destacat",
    moveHighlightUp: "Puja el moment destacat",
    myNotesBookmarks: "Les meves notes i marcadors",
    newPlaylistName: "Nom de la llista de reproducció nova...",
    nextEp: "Episodi següent",
    nextSlide: "Diapositiva següent",
    noDefaultSubtitle: "Sense subtítol per defecte",
    noMatchingVocabularyFound: "No s'ha trobat cap vocabulari coincident.",
    noVideoSegmentsToStitch: "No hi ha segments de vídeo per cosir",
    noVideosInThisCategory: "Sense vídeos en aquesta categoria",
    notAuthorizedToApplyWinner: "No esteu autoritzat a aplicar el guanyador.",
    notAuthorizedToModifyThisExperiment: "No esteu autoritzat a modificar aquest experiment.",
    notAuthorizedToRollBackExperiment: "No esteu autoritzat a revertir aquest experiment.",
    notesExportedToJsonJson: "Notes exportades a JSON (.json)",
    notesExportedToMarkdownMd: "Notes exportades a Markdown (.md)",
    notesForCreatorOptional: "Notes per al creador (opcional)",
    notification: "Notificació",
    now: "Ara",
    oembed10EndpointResponse: "Resposta de l'extrem oEmbed 1.0",
    officialKurotubeChannel: "Canal oficial de KuroTube.",
    onlyAdminAccountsAreAllowedTo: "Només els comptes d'administrador poden utilitzar aquesta funció de pujada ràpida.",
    onlyScheduledTimeCapsulesCanBe: "Només es poden editar les càpsules del temps programades.",
    onlyTheVideoCreatorCanManage: "Només el creador del vídeo pot gestionar els moments destacats.",
    onlyTheVideoOwnerCanCreate: "Només el propietari del vídeo pot crear experiments A/B.",
    onlyTheVideoOwnerCanManage: "Només el propietari del vídeo pot gestionar les reaccions de la línia de temps.",
    onlyTheVideoOwnerOrAdmin: "Només el propietari del vídeo o l'administrador poden aprovar suggeriments.",
    onlyTheVideoOwnerOrAdmin_2: "Només el propietari del vídeo o l'administrador poden gestionar esdeveniments interactius.",
    oopsSomethingWentWrong: "Vaja! Alguna cosa ha anat malament",
    opml20SubscriptionImport: "Importació de subscripcions OPML 2.0",
    opmlXmlContents: "Continguts XML OPML",
    options: "Opcions",
    originalVideo: "Vídeo original",
    pasteOpml20FileContents: "Enganxeu aquí el contingut del fitxer OPML 2.0 (p. ex. <opml version=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Notes personals Markdown i marcadors de marca de temps desats localment i indexats per cerca",
    playAt: "Reprodueix a",
    playBoth: "Reprodueix els dos",
    playlistLinkCopied: "S'ha copiat l'enllaç de la llista de reproducció!",
    playlistSavedToYourLibrary: "S'ha desat la llista de reproducció a la vostra biblioteca",
    pleaseSelectATrackFileFirst: "Primer seleccioneu un fitxer de pista.",
    pleaseSignInFirstToReport: "Primer inicieu sessió per denunciar contingut.",
    previewXml: "Vista prèvia XML",
    previousSlide: "Diapositiva anterior",
    privateFeed: "Canal privat",
    privateOrScheduledVideosCannotBe: "Els vídeos privats o programats no es poden incrustar ni compartir mitjançant incrustació.",
    proposeNewMarker: "Proposa un marcador nou",
    publicFeedUrl: "URL del canal públic",
    publicModerationApprovedContentOnly: "Només contingut públic aprovat per moderació",
    publishReactionDuet: "Publica el duet de reacció",
    pullDownToRefreshFeed: "Estireu cap avall per actualitzar el canal",
    questionOrPromptTextIsRequired: "Cal el text de la pregunta o avís.",
    reEnableHighlights: "Torna a activar els moments destacats",
    reaction: "Reacció",
    reactionDuetNotAllowed: "Duet de reacció no permès",
    reactionDuetPublishedWithOriginalVideo: "S'ha publicat el duet de reacció amb atribució del vídeo original!",
    reactionDuetStudio: "Estudi de duet de reacció",
    reactionDuetTitle: "Títol del duet de reacció",
    reactions: "reaccions",
    readingRomaji: "Lectura / Romaji",
    readyToAdd: "A punt per afegir",
    readyToTalk: "A punt per parlar",
    reconnect: "Torna a connectar",
    reedSolomonQrCode: "Codi QR Reed-Solomon",
    refreshingVideosFromDatabase: "S'estan actualitzant els vídeos de la base de dades...",
    rejectSuggestion: "Rebutja el suggeriment",
    releaseToRefreshFeed: "Deixeu anar per actualitzar el canal",
    reportContent: "Denuncia el contingut",
    requestingCameraPermission: "S'està sol·licitant el permís de càmera...",
    resetTheEntireLocalDatabaseAnd: "Voleu restablir tota la base de dades local i tornar a carregar les dades de demostració?",
    restartHere: "Reinicia aquí",
    restoreAutomaticSelection: "Restaura la selecció automàtica",
    retake: "Torna a fer",
    rightPanel: "Tauler dret",
    rss20Atom10: "Canal RSS 2.0 i Atom 1.0",
    rssAtomFeedsAreOnlyAvailable: "Els canals RSS/Atom només estan disponibles per a col·leccions públiques",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection no està disponible en aquest entorn WebView.",
    saveConfiguration: "Desa la configuració",
    savePlaylist: "Desa la llista de reproducció",
    saveToPlaylist: "Desa a la llista de reproducció",
    saveVocabularyFromTheVideoPlayer: "Deseu vocabulari del reproductor de vídeo, practiqueu amb targetes SM-2 i exporteu la vostra baralla CSV d'Anki.",
    searchLanguageEnglishIndonesia: "Cerca l'idioma (anglès, indonesi, japonès...)",
    searchMyNotes: "Cerca les meves notes",
    searchNoteTextBookmarkLabelsOr: "Cerca text de notes, etiquetes de marcadors o títols de vídeos...",
    searchWordReadingMeaning: "Cerca paraula, lectura, significat...",
    selectADocumentToViewJson: "Seleccioneu un document per veure els detalls JSON.",
    selectAVideoToPlay: "Seleccioneu un vídeo per reproduir",
    selectAnEmailToRead: "Seleccioneu un correu per llegir",
    selectAnOpmlFileOrPaste: "Primer seleccioneu un fitxer OPML o enganxeu contingut XML OPML.",
    selectMicrophone: "Seleccioneu el micròfon",
    selectReportReason: "Seleccioneu el motiu de la denúncia",
    selectRole: "Seleccioneu el rol",
    shareEmbedVideo: "Comparteix i incrustra el vídeo",
    shareLink: "Comparteix l'enllaç",
    sharePlaylist: "Comparteix la llista de reproducció",
    shareQrEmbed: "Comparteix, QR i incrustació",
    showAnswer: "Mostra la resposta",
    showPlayerControls: "Mostra els controls del reproductor",
    sideBySide: "Costat per costat",
    signInAsOwnerOrAdmin: "Inicieu sessió com a propietari o administrador per revisar suggeriments.",
    signInFirst: "Primer inicieu sessió.",
    signInForStudyMode: "Inicieu sessió per al mode d'estudi",
    signInToApplyTheExperiment: "Inicieu sessió per aplicar el guanyador de l'experiment.",
    signInToChooseABranch: "Inicieu sessió per triar una branca o qüestionari interactiu.",
    signInToConfigure2faAuthenticator: "Inicieu sessió per configurar l'autenticador 2FA.",
    signInToConfigureVideoHighlights: "Inicieu sessió per configurar els moments destacats del vídeo.",
    signInToCreateAPlaylist: "Inicieu sessió per crear una llista de reproducció",
    signInToCreateAndPublish: "Inicieu sessió per crear i publicar clips.",
    signInToEditATime: "Inicieu sessió per editar una càpsula del temps.",
    signInToEnableAppLock: "Inicieu sessió per activar el bloqueig de l'aplicació.",
    signInToFollowChannels: "Inicieu sessió per seguir canals.",
    signInToLikeThisVideo: "Inicieu sessió per agradar aquest vídeo.",
    signInToManageAB: "Inicieu sessió per gestionar experiments A/B.",
    signInToPostAComment: "Inicieu sessió per publicar un comentari.",
    signInToReactToComments: "Inicieu sessió per reaccionar als comentaris.",
    signInToRegisterAPasskey: "Inicieu sessió per registrar una clau d'accés.",
    signInToRollBack: "Inicieu sessió per revertir.",
    signInToSaveToWatch: "Inicieu sessió per desar a Mira més tard.",
    signInToScheduleATime: "Inicieu sessió per programar una càpsula del temps.",
    signInToSendDanmaku: "Inicieu sessió per enviar danmaku.",
    signInToSendTimelineReactions: "Inicieu sessió per enviar reaccions de la línia de temps.",
    signInToSuggestChaptersOr: "Inicieu sessió per suggerir capítols o marcadors d'omissió.",
    signInToUpdateExperimentStatus: "Inicieu sessió per actualitzar l'estat de l'experiment.",
    signInToVoteForThe: "Inicieu sessió per votar pel millor moment.",
    signInToVoteOnThis: "Inicieu sessió per votar sobre l'estat d'ànim d'aquest vídeo.",
    signInWithAnActiveAccount: "Inicieu sessió amb un compte actiu per publicar un duet de reacció.",
    signInWithAnActiveAccount_2: "Inicieu sessió amb un compte actiu per desar vocabulari del mode d'estudi.",
    simulatedVerificationPasswordResetEmails: "Correus simulats de verificació i restabliment de contrasenya",
    slider: "Control lliscant",
    sm2Flashcards: "Targetes SM-2",
    sortVocabulary: "Ordena el vocabulari",
    speaking: "Parlant",
    speakingReleaseToMute: "Parlant (deixeu anar per silenciar)",
    splitComparisonView: "Vista de comparació dividida",
    spoilerGuardAheadOfYourWatch: "Guàrdia d'espòilers: per davant del vostre progrés de visualització (toqueu per mostrar)",
    startSec: "Inici (s)",
    startAtSpecificTimeT: "Comença en un moment específic (?t=)",
    startDuetRecording: "Inicia la gravació del duet",
    startRecommendedVideosAutomatically: "Inicia automàticament els vídeos recomanats",
    startSeconds: "Segons d'inici",
    started4k60fpsPremiereWorldWildlife: "S'ha iniciat l'estrena 4K 60FPS: documental de vida salvatge mundial",
    stopReviewDuet: "Atura i revisa el duet",
    storageFullWhileAssemblingVideoFree: "Emmagatzematge ple en muntar el vídeo. Allibereu espai local i torneu-ho a provar.",
    studyModeStudySm2: "Mode d'estudi (estudi i SM-2)",
    submitContribution: "Envia la contribució",
    submitReport: "Envia la denúncia",
    submitTrackContribution: "Envia la contribució de pista",
    subscribeChannel: "SUBSCRIU-TE AL CANAL",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Vocabulari capturat de subtítols i targetes de repetició espaiada",
    successToast: "Avís d'èxit",
    suggestChaptersSkipIntroOutroVote: "Suggereix capítols, omet la introducció/final, vota o aprova com a propietari",
    suggestionRejected: "S'ha rebutjat el suggeriment.",
    switchTestAccount: "Canvia el compte de prova",
    switchToAdminDemoAccount: "Canvia al compte d'administrador / demostració",
    tabs: "Pestanyes",
    takoMascotKawaiiModernComponents: "Mascota Tako i components moderns kawaii",
    tapCardToRevealMeaningReading: "Toqueu la targeta per mostrar el significat, la lectura i la frase de context",
    targetLanguage: "Idioma objectiu",
    technicalDetails: "Detalls tècnics",
    theCreatorHasDisabledCommunityContributions: "El creador ha desactivat les contribucions comunitàries per a aquest vídeo.",
    theHighlightsTabIsDisabledFor: "La pestanya de moments destacats està desactivada per a aquest vídeo.",
    theOriginalCreatorDisabledReactionDuet: "El creador original ha desactivat els permisos de duet de reacció per a aquest vídeo.",
    theOriginalVideoCreatorDisabledReaction: "El creador del vídeo original ha desactivat els permisos de duet de reacció per a aquest vídeo.",
    theVideoOwnerHasDisabledEmbedding: "El propietari del vídeo ha desactivat la incrustació per a aquest contingut.",
    theVotingPeriodForBestMoments: "El període de votació per als millors moments d'aquest vídeo està tancat.",
    thisDeviceBrowserDoesNotSupport: "Aquest dispositiu/navegador no admet l'entrada de micròfon WebRTC.",
    thisIsAFriendlyAnimeTooltip: "Aquest és un consell d'anime amigable!",
    thisSideDrawerCanBeUsed: "Aquest calaix lateral es pot utilitzar per a llistes de reproducció, cues de mira més tard o configuració ràpida.",
    thisTotpCodeHasAlreadyBeen: "Aquest codi TOTP ja s'ha utilitzat. Espereu el següent codi de 30 segons.",
    thisVideoIsUnavailableForEmbedding: "Aquest vídeo no està disponible per incrustar a causa de l'estat de moderació.",
    tied: "Empatat",
    timeCapsuleIsNoLongerIn: "La càpsula del temps ja no està en estat programat.",
    timeCapsuleLengthMustBe1500: "La longitud de la càpsula del temps ha de ser de 1500 caràcters o menys.",
    timeCapsuleTextMustBe1: "El text de la càpsula del temps ha de tenir d'1 a 1500 caràcters.",
    timeCapsuleUnlockTimeMustBe: "L'hora de desbloqueig de la càpsula del temps ha de ser en el futur.",
    timedOutReadingVideoMetadataOr: "S'ha esgotat el temps en llegir les metadades del vídeo o el fitxer està malmès.",
    timelineReactionsAreDisabledByThe: "El propietari del vídeo ha desactivat les reaccions de la línia de temps.",
    timingSyncNotesTranslationGlossaryOr: "Notes de sincronització de temps, glossari de traducció o crèdits...",
    to: "A:",
    tokenCode: "Codi del testimoni",
    totpAuthenticatorIsNotActiveOn: "L'autenticador TOTP no està actiu en aquest compte.",
    totpCodeOrPasswordVerificationIs: "Cal la verificació amb codi TOTP o contrasenya per desactivar 2FA.",
    trackLabel: "Etiqueta de la pista",
    trendingTopics: "Temes en tendència",
    trimClipBeforePublishing: "Retalla el clip abans de publicar",
    tryPickingAnotherCategoryOrReset: "Proveu de triar una altra categoria o restabliu el filtre a Tots.",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478 (opcional)",
    unknownLimitedContainerMetadataInBrowser: "Desconegut (metadades de contenidor limitades al navegador)",
    unlockTimeMustBeInThe: "L'hora de desbloqueig ha de ser en el futur.",
    unlockingNow: "S'està desbloquejant ara",
    unmatched: "Sense coincidència",
    unrecognizedEncryptedTotpKeyFormat: "Format de clau TOTP xifrada no reconegut.",
    unsupportedPhotoFormatUsePngJpg: "Format de foto no compatible. Utilitzeu .png, .jpg, .jpeg, .heic o .gif.",
    unsupportedReactionEmoji: "Emoji de reacció no compatible.",
    uploadAudioDubFileMp3Wav: "Penja el fitxer de doblatge d'àudio (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Penja el fitxer de subtítols (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Utilitzeu auriculars mentre graveu perquè el so del vídeo original no es retroalimenti al vostre micròfon.",
    userAvatar: "Avatar d'usuari",
    usesPublicStunByDefaultFor: "Utilitza STUN públic per defecte per a P2P. Per a NAT estricte entre xarxes, introduïu les vostres pròpies credencials TURN (mai codificades a l'aplicació).",
    validationGoesHere: "La validació va aquí...",
    verification: "Verificació",
    verifyAccount: "Verifica el compte",
    video: "vídeo",
    videoCardClicked: "S'ha fet clic a la targeta de vídeo!",
    videoDescriptionSynopsis: "Descripció i sinopsi del vídeo",
    videoFileCouldNotBeDecoded: "El reproductor del navegador no ha pogut descodificar el fitxer de vídeo.",
    videoIsUnavailableForHighlightVoting: "El vídeo no està disponible per a la votació de moments destacats.",
    videoIsUnavailableForTimeCapsules: "El vídeo no està disponible per a càpsules del temps.",
    videoLinkQrCode: "Codi QR de l'enllaç del vídeo",
    viewAllCategories: "Mostra totes les categories",
    viewerReactionDensityMapOnTimeline: "Mapa de densitat de reaccions dels espectadors a la línia de temps",
    vocabulary: "Vocabulari",
    vocabularyUpdated: "S'ha actualitzat el vocabulari.",
    voiceRoomAccessDenied: "S'ha denegat l'accés a la sala de veu.",
    voteForTopMomentClipsFrom: "Voteu pels clips de moments principals d'aquest episodi per destacar-los al reel de moments destacats.",
    votingClosed: "Votació tancada",
    votingOpen: "Votació oberta",
    watchNow: "MIRA ARA",
    watchRoomVoiceChat: "Xat de veu de la sala de visualització",
    widthPx: "Amplada (px)",
    word: "Paraula",
    youDoNotHavePermissionTo: "No teniu permís per editar aquesta càpsula del temps.",
    yourAccountIsRestrictedFromVoting: "El vostre compte està restringit per votar.",
    yourReportHasBeenSentTo: "S'ha enviat la vostra denúncia a l'equip de moderació de KuroTube.",
    yourStoryPathMap: "El vostre mapa de camí d'història",
    daySun: "Dg",
    dayMon: "Dl",
    dayTue: "Dt",
    dayWed: "Dc",
    dayThu: "Dj",
    dayFri: "Dv",
    daySat: "Ds",
    sleepModeActiveAutoplayPaused: "Mode de son actiu — reproducció automàtica en pausa.",
    loopRecordingEmptyCors: "La gravació del bucle és buida. Assegureu-vos que el vídeo s'està reproduint i admet CORS.",
    noEffect: "Sense efecte",
    kuroHud: "HUD Kuro",
    sakuraFrame: "Marc Sakura",
    studioVignette: "Vinyeta d'estudi",
    calculating: "S'està calculant...",
    fileWord: "fitxer",
    msg_28Days: "28 dies",
    welcomeYourCommunity: "Doneu la benvinguda a la vostra comunitat",
    inviteFollowersToStartADiscussion: "Convideu els seguidors a iniciar una discussió publicant un missatge de benvinguda d'estudi a punt per utilitzar.",
    useTemplate: "Utilitza la plantilla",
    pinFeaturedPost: "Fixa la publicació destacada",
    highlightReleaseSchedulesOrYourLatest: "Destaqueu els programes de publicació o la vostra darrera enquesta a la part superior del canal comunitari.",
    managePin: "Gestiona la fixació",
    growYourCommunity: "Feu créixer la vostra comunitat",
    inviteMoreFansToJoinBy: "Convideu més fans a unir-se compartint l'enllaç del centre comunitari del vostre canal.",
    publicCreatorOnly: "Públic • Només creador",
    creatorOnlyPostsModeActive: "Mode de publicacions només de creador actiu",
    creatorOnly: "Només creador",
    myPosts: "Les meves publicacions",
    saveModerationSettings: "Desa la configuració de moderació",
    promoteToModerator: "Promou a moderador",
    memberMutedFor15Minutes: "Membre silenciat durant 15 minuts.",
    mute15Minutes: "Silencia 15 minuts",
    notFound: "No s'ha trobat",
    noNotifications: "Sense notificacions",
    tapToExpand: "Toqueu per ampliar",
    mentionMessageCollapsedTapToShow: "Missatge de menció (@) reduït — Toqueu per mostrar",
    kidsProfile: "+ Perfil infantil",
    darkDefault: "Fosc (per defecte)",
    light: "Clar",
    amoledPureBlack: "AMOLED negre pur",
    highContrastWcagAaa: "Alt contrast (WCAG AAA)",
    fullAnimations: "Animacions completes",
    reducedMotion: "Moviment reduït",
    offNoTransitions: "Desactivat (sense transicions)",
    msg_56pxLarge: "56 px (gran)",
    comfortableDefault: "Còmode (per defecte)",
    shortcutGuide: "Guia de dreceres \"?\"",
    smooth60fps: "Suau a 60 fps",
    batterySaver: "Estalvi de bateria",
    maxQuality: "Qualitat màxima",
    quietHoursOff: "Hores tranquil·les: DESACTIVADES",
    viewer: "Espectador",
    incognitoOff: "Incògnit desactivat",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, claus d'accés, PIN de bloqueig de l'aplicació i sessions",
    preferNotToSay: "Prefereixo no dir-ho",
    apply: "Aplica",
    thatNicknameIsReservedOrDisallowed: "Aquest sobrenom està reservat o no permès.",
    saveAvatar: "Desa l'avatar",
    month: "Mes",
    standby: "En espera",
    deviceSettings: "Configuració del dispositiu",
    disabledAll: "Tot desactivat",
    highBetterQualityClearerImages: "Alta (millor qualitat, imatges més clares)",
    autoRecommended: "Automàtic (recomanat)",
    adjustsToGiveYouTheBest: "S'ajusta per donar-vos la millor experiència per a les vostres condicions",
    higherPictureQuality: "Qualitat d'imatge més alta",
    usesMoreData: "Utilitza més dades",
    dataSaver: "Estalvi de dades",
    lowerPictureQuality: "Qualitat d'imatge més baixa",
    higherAudioQuality: "Qualitat d'àudio més alta",
    availableForSomeVideosWithKurotube: "Disponible per a alguns vídeos amb KuroTube Premium. Utilitza més dades.",
    usesLessData: "Utilitza menys dades",
    enableAutoPlay: "Activa la reproducció automàtica",
    autoPlayOnWiFiData: "Reproducció automàtica amb Wi-Fi/dades gratuïtes/mòbils",
    default: "Per defecte",
    browserPictureInPictureApiIs: "L'API d'imatge dins imatge del navegador no està disponible en aquest navegador; el minireproductor de reserva es manté actiu.",
    standardMode: "Mode estàndard",
    autoBalanceVolumeBetweenDifferentVideos: "Equilibra automàticament el volum entre vídeos diferents",
    highDynamicMode: "Mode dinàmic alt",
    retainMoreSoundDetailsButVolume: "Retén més detalls de so, però el volum és menor",
    downloadVideosToSdCardNo: "Baixa vídeos a la targeta SD (no s'ha detectat cap targeta SD extraïble en aquest dispositiu)",
    supporterRanksTierBadges: "Rangs de seguidors i insígnies de nivell",
    activeViewersBuildChannelLoyaltyPoints: "Els espectadors actius acumulen punts de fidelitat del canal durant les emissions en directe de KuroTube per aparèixer al tauler de seguidors principals i mostrar insígnies de nivell del canal. Si ho desactiveu, s'amaga la vostra posició al tauler i es desactiven les insígnies de nivell.",
    liveWatchExpBonus: "Bonificació d'EXP per visualització en directe",
    yourKurotubeAccountSteadilyEarnsBonus: "El vostre compte de KuroTube guanya constantment EXP de bonificació mentre mireu activament emissions en directe en curs.",
    liveGiftStickerHighlights: "Regals en directe i adhesius destacats",
    animatedStickerMilestonesAndKurocoinSupport: "Les fites d'adhesius animats i els regals de suport KuroCoin enviats durant una emissió apareixen com a avisos destacats al canal de xat de l'emissió.",
    copyDiagnosticInfo: "Copia la informació de diagnòstic",
    submitFeedback: "Envia comentaris",
    notYetCertified: "Encara no certificat",
    msg_15Minutes: "15 minuts",
    msg_30Minutes: "30 minuts",
    msg_60Minutes: "60 minuts",
    msg_120Minutes: "120 minuts",
    postUnpinned: "S'ha desfixat la publicació.",
    readMore: "...Llegeix més",
    postPublishedSuccessfully: "S'ha publicat la publicació correctament!",
    showSceneStrip: "Mostra la tira d'escenes",
    controlA: "Control (A)",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "S'ha desat l'esborrany de l'experiment A/B.",
    addVariantC: "+ Afegeix la variant C",
    optionAExploreNorthCorridor: "Opció A — Explora el passadís nord",
    optionBReturnToMainDeck: "Opció B — Torna a la coberta principal",
    startingPreFlightQa: "S'està iniciant el QA prèvia al vol...",
    startPreFlightQa: "Inicia el QA prèvia al vol",
    allChecksPassedWithNoWarnings: "Totes les comprovacions superades sense avísos",
    requiresAudioDecodeVideoMetadata: "Requereix descodificació d'àudio + metadades de vídeo",
    totalViews: "Total de visualitzacions",
    avgWatchTime: "Temps mitjà de visualització",
    interactionsReactions: "Interaccions i reaccions",
    channelFollowers: "Seguidors del canal",
    trafficSources: "Fonts de trànsit",
    viewerDevices: "Dispositius dels espectadors",
    estimatedRegionCountryLocale: "Regió / país estimat (configuració regional)",
    submitAppealRequest: "Envia la sol·licitud d'apel·lació",
    showMore: "Mostra'n més",
    anyoneCanSearchForAndView: "Qualsevol pot cercar i veure",
    anyoneWithTheLinkCanView: "Qualsevol amb l'enllaç pot veure",
    onlyYouAndPeopleYouChoose: "Només vós i les persones que trieu podeu veure",
    pickADateAndTimeTo: "Trieu una data i hora per fer públic el vostre vídeo o estrena",
    private: "privat",
    createAdd: "Crea i afegeix",
    webhookPaused: "S'ha posat en pausa el webhook.",
    deliveryAttemptedAndLoggedCheckEndpoint: "S'ha intentat el lliurament i s'ha registrat (comproveu CORS/servidor de l'extrem si l'estat és reintentant).",
    usageTester: "Ús i provador",
    documentation: "Documentació",
    neverUsed: "Mai utilitzat",
    enable: "Activa",
    sendRequest: "Envia la sol·licitud",
    localAudioReady: "Àudio local a punt",
    cameraUnavailable: "Càmera no disponible",
    less_2: "Menys",
    notMadeForKids: "No fet per a infants",
    practiceMode: "Mode pràctica",
    holdRiskyChatMessagesForReview: "Retén els missatges de xat de risc per a revisió",
    showTopFansLeaderboardDuringLive: "Mostra la classificació de fans principals durant el directe",
    grantWatchTimeExpToViewers: "Concedeix EXP de temps de visualització als espectadors",
    showLiveMilestoneCelebrations: "Mostra celebracions de fites en directe",
    permissionRequired: "Cal permís",
    reviewContributions: "Revisa les contribucions",
    commentsDanmaku: "Comentaris i danmaku",
    communityPosts: "Publicacions comunitàries",
    hideComment: "Amaga el comentari",
    hideDanmaku: "Amaga el danmaku",
    attachImageOptional: "Adjunta una imatge (opcional)",
    shortsVideo: "Vídeo Shorts",
    manageContent: "Gestiona el contingut",
    retentionViewsPerformance: "Retenció, visualitzacions i rendiment",
    uploadQueue: "Cua de pujada",
    chunkedMultiPartUploads: "Pujades fragmentades i en diverses parts",
    premiereSchedule: "Programa d'estrena",
    configureCountdownWaitingRoom: "Configureu el compte enrere i la sala d'espera",
    statusAppeals: "Estat i apel·lacions",
    policyAccountReviews: "Revisions de política i compte",
    deviceAudio: "Àudio del dispositiu",
    addSound: "Afegeix so",
    startShortsRecording: "Inicia la gravació de Shorts",
    heldWiFiOnlyUploadIs: "Retingut (la pujada només amb Wi-Fi està activada a Configuració d'estalvi de dades)",
    auto169HdRatioDetection: "Automàtic (detecció de relació HD 16:9)",
    selectVideosToUpload: "Seleccioneu vídeos per penjar",
    recommendedForRegularVideosAutoShorts: "Recomanat per a vídeos normals i Shorts automàtics",
    publishedDirectlyToTheKurotubeShorts: "Publicat directament al canal de Shorts de KuroTube",
    groupSequentialEpisodesP1P2Etc: "Agrupa episodis seqüencials (P1, P2, etc.)",
    watchRelatedEpisode: "Mira l'episodi relacionat",
    aiDisclosure: "Revelació d'IA",
    tags: "Etiquetes",
    includesPaidPromotion: "Inclou promoció pagada",
    uploadSubtitlesOrAutoGenerate: "Penja subtítols o genera automàticament",
    manageMultiLanguageDubbing: "Gestiona el doblatge multilingüe",
    manageVideoVersions: "Gestiona les versions del vídeo",
    thumbnailsPerLanguage: "Miniatures per idioma",
    manageVideoChapters: "Gestiona els capítols del vídeo",
    passedAllPreFlightQaChecks: "Ha superat totes les comprovacions QA prèvies al vol",
    xRayCardAdded: "S'ha afegit la targeta X-Ray.",
    addNewXRayCard: "Afegeix una targeta X-Ray nova",
    addXRayCard: "Afegeix una targeta X-Ray",
    suggestionSubmittedForCommunityVotingOwner: "Suggeriment enviat per a votació comunitària i aprovació del propietari.",
    labelEGAnimeIntroEnd: "Etiqueta (p. ex. introducció d'anime / crèdits finals)",
    pending: "Pendent",
    removedFromPlaylist: "S'ha tret de la llista de reproducció",
    linkQr: "Enllaç i QR",
    embed: "Incrustació",
    signInToSaveStudyVocabulary: "Inicieu sessió per desar vocabulari d'estudi.",
    captureVocabularyLoopLine: "Captura vocabulari i repeteix la línia",
    saveVocabularyStudyMode: "Desa el vocabulari (mode d'estudi)",
    moment: "Moment",
    closeVocabularyForm: "Tanca el formulari de vocabulari",
    loopThisLine: "Repeteix aquesta línia",
    repeatSegment: "Repeteix el segment",
    loopActive: "Bucle actiu",
    loopLine: "Repeteix la línia",
    tapAWordFromTheActive: "Toqueu una paraula del subtítol actiu o editeu directament:",
    wordPhrase: "Paraula / frase",
    eGNakama: "p. ex. ありがとう / nakama...",
    readingOptional: "Lectura (opcional)",
    eGArigatou: "p. ex. arigatou",
    meaningTranslation: "Significat / traducció",
    eGThankYou: "p. ex. Thank you",
    additionalNotesOptional: "Notes addicionals (opcional)",
    usageContextOrGrammarNotes: "Context d'ús o notes gramaticals...",
    openStudy: "Obre /study",
    saveToFlashcards: "Desa a les targetes",
    signInToUseWatchLater: "Inicieu sessió per utilitzar Mira més tard",
    videoLinkCopiedToClipboard: "S'ha copiat l'enllaç del vídeo al porta-retalls!",
    unableToCopyLink: "No s'ha pogut copiar l'enllaç",
    videoHiddenFromYourRecommendations: "Vídeo amagat de les vostres recomanacions",
    reportVideo: "Denuncia el vídeo",
    study: "Estudi",
    joinVoice: "Uneix-te a la veu",
    holdPttOrVKey: "Mantén premut PTT (o la tecla V)",
    micActive: "Mic actiu",
    listen: "Escolta",
    copyOrderNo: "Copia el núm. de comanda.",
    demoBadgeHidden: "S'ha amagat la insígnia \"DEMO\".",
    startingDemoDataGeneration: "S'està iniciant la generació de dades de demostració...",
    seeder: "Sembra",
    gamification: "Gamificació",
    allStatuses: "Tots els estats",
    video_2: "Vídeo",
    removedVideo: "Vídeo tret",
    accountBanned: "S'ha prohibit el compte.",
    info: "Informació",
    warning: "Avís",
    thankYouForSupportingThisWeek: "Gràcies per donar suport a la publicació de l'episodi especial d'aquesta setmana! Estigueu atents als clips entre bastidors a la pestanya Vídeos i Shorts.",
    msg_2HoursAgo: "fa 2 hores",
    openAnimationCollection1BigBuck: "Obre la col·lecció d'animació núm. 1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Obre la col·lecció d'animació núm. 2 — Sintel 4K Fantasy",
    openAnimationCollection3CaminandesLlamigos: "Obre la col·lecció d'animació núm. 3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Obre la col·lecció d'animació núm. 4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "Prova vertical de moviment ràpid a 240 FPS — precisió alta de fotogrames",
    msg_482k: "48,2 mil",
    msg_120FpsExtremeActionSlowMotion: "Acció extrema a 120 FPS — claredat en càmera lenta",
    msg_317k: "31,7 mil",
    msg_3DaysAgo: "fa 3 dies",
    verticalOceanWavesHdTropicalScenery: "Onades oceàniques verticals — paisatge tropical HD",
    msg_194k: "19,4 mil",
    msg_6DaysAgo: "fa 6 dies",
    polls: "Enquestes",
    writeAPostOrDiscussionFor: "Escriviu una publicació o discussió per a aquest canal...",
    joinCircle: "Uneix-te al cercle",
    sendAMessageToTheChat: "Envieu un missatge a la sala de xat...",
    joinCircleToSendMessages: "Uniu-vos al cercle per enviar missatges",
    rsvpConfirmed: "S'ha confirmat la confirmació!",
    watchPartyReminderEnabled: "S'ha activat el recordatori de festa de visualització!",
    wiFiCellular: "Wi-Fi i mòbil",
    popularTopics: "Temes populars",
    yourFeedbackHasBeenNotedTo: "S'han pres nota dels vostres comentaris per millorar aquesta guia.",
    copySteps: "Copia els passos",
    collapseAllSteps: "Redueix tots els passos",
    kurowrappedCardDownloaded: "S'ha baixat la targeta KuroWrapped!",
    memoryCardDownloaded: "S'ha baixat la targeta de record.",
    clips: "Clips",
    badges: "Insígnies",
    tapArrowsToBrowseOtherDates: "Toqueu les fletxes per explorar altres dates",
    allActive: "Tot actiu",
    archive: "Arxiu",
    personal: "Personal",
    directChat: "Xat directe",
    unarchived: "S'ha desarxivat.",
    notes: "Notes",
    note: "Nota",
    importantPriority: "Important i prioritari",
    readyToPreview: "A punt per previsualitzar",
    buildDigest: "Crea el resum",
    newVideoAlertsFromChannelsYou: "Les alertes de vídeos nous dels canals que seguiu, les respostes de comentaris i les interaccions apareixeran aquí en temps real.",
    setPriority: "Defineix la prioritat",
    markAsRead: "Marca com a llegit",
    markChannelPriority: "Marca la prioritat del canal",
    unlockPrivateVault: "Desbloqueja la caixa forta privada",
    offItemsRemainInThisVault: "Desactivat: els elements romanen en aquesta llista de la caixa forta però es mantenen visibles als canals principals.",
    vaultQuickHideDisabled: "S'ha desactivat l'amagat ràpid de la caixa forta",
    wellbeing: "Benestar",
    lockedByAppLockPin: "Bloquejat pel PIN de bloqueig de l'aplicació",
    playVideo: "Reprodueix el vídeo",
    pauseShort: "Posa en pausa el Short",
    youGuest: "Vós (convidat)",
    noShortsVideos916Yet: "Encara no hi ha vídeos Shorts (9:16)",
    resetFiltersToGetBackTo: "Restabliu els filtres per tornar a gaudir de tots els Shorts de KuroTube.",
    sendFeedback: "Envia comentaris",
    masterClockFree: "Rellotge mestre: lliure",
    content: "Contingut",
    premiere: "Estrena",
    appeals: "Apel·lacions",
    allDueCardsCompleted: "Totes les targetes vençudes completades!",
    theSm2AlgorithmHasScheduled: "L'algoritme SM-2 ha programat la vostra propera sessió de repàs segons el vostre domini.",
    again: "De nou",
    msg_1Day: "1 dia",
    hard: "Difícil",
    good: "Bé",
    easy: "Fàcil",
    msg_1TokensColors: "1. Testimonis i colors",
    msg_2TypographyKurofont: "2. Tipografia (KuroFont)",
    msg_3TakoMascot6Poses: "3. Mascota Tako (6 postures)",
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
    localAccountPasswordResetRequestClick: "Sol·licitud de restabliment de contrasenya del compte local. Feu clic al botó següent per restablir la contrasenya.",
    experimentConfigurationSaved: "S'ha desat la configuració de l'experiment.",
    videoTitleAndThumbnailRestoredTo: "S'han restaurat el títol i la miniatura del vídeo a la línia base prèvia a l'experiment.",
    newTrackContributionPendingReview: "Nova contribució de pista pendent de revisió",
    trackContributionRejected: "S'ha rebutjat la contribució de pista",
    trackContributionApproved50Exp: "Contribució de pista aprovada! (+50 EXP)",
    channelNotFound: "No s'ha trobat el canal.",
    privateOrUnlistedPlaylistsAreNot: "Les llistes de reproducció privades o no llistades no s'exposen mitjançant canals públics.",
    kurotubePlaylist: "Llista de reproducció de KuroTube",
    channelNotFoundInLocalKurotube: "No s'ha trobat el canal al directori local de KuroTube.",
    alreadySubscribed: "Ja subscrit.",
    signInToImportOpmlSubscriptions: "Inicieu sessió per importar subscripcions OPML.",
    simulatedTemporaryFailureWhileWritingSubscription: "Fallada temporal simulada en escriure la subscripció.",
    channelIsNoLongerAvailable: "El canal ja no està disponible.",
    failedToSubscribeToThisChannel: "No s'ha pogut subscriure a aquest canal.",
    dailyCheckIn: "registre diari",
    missionRewardClaim: "reclamació de recompensa de missió",
    highlightVote: "vot destacat",
    msg_127001Local2fa: "127.0.0.1 (local + 2FA)",
    verifyYourKurotubeAccount: "Verifiqueu el vostre compte de KuroTube",
    ifTheEmailIsRegisteredA: "Si el correu està registrat, s'ha enviat un enllaç de restabliment a la vostra safata d'entrada (comproveu /dev/mailbox).",
    resetYourKurotubePassword: "Restabliu la vostra contrasenya de KuroTube",
    passwordResetLinkHasBeenSent: "S'ha enviat l'enllaç de restabliment de contrasenya a /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Resum automàtic: contingut d'anime i videojocs d'alta qualitat presentat per KuroTube.",
    usernameMustBe330Characters: "El nom d'usuari ha de tenir de 3 a 30 caràcters (lletres minúscules, números, _, ., -)",
    invalidEmailFormat: "Format de correu no vàlid",
    videoTitleCannotBeEmpty: "El títol del vídeo no pot estar buit",
    videoTitleMax100Characters: "Títol del vídeo màx. 100 caràcters",
    commentCannotBeEmpty: "El comentari no pot estar buit",
    commentMax2000Characters: "Comentari màx. 2.000 caràcters",
    clipTitleIsRequired_2: "Cal el títol del clip",
    clipDurationMustBeBetween5: "La durada del clip ha d'estar entre 5 i 60 segons",
    seriesTitleIsRequired: "Cal el títol de la sèrie",
    seasonTitleIsRequired: "Cal el títol de la temporada",
    episodeTitleAndVideoReferenceAre: "Cal el títol de l'episodi i la referència del vídeo",
    invalidWatchlistStatus: "Estat de la llista de seguiment no vàlid",
    seriesRatingMustBeBetween1: "La valoració de la sèrie ha d'estar entre 1 i 10",
    releaseScheduleMustHaveATitle: "El calendari de publicació ha de tenir un títol i una hora ISO UTC vàlida",
    subtitleAudioContributionDataIsIncomplete: "Les dades de contribució de subtítols/àudio són incompletes",
    contributionRequestMustIncludeVideoType: "La sol·licitud de contribució ha d'incloure vídeo, tipus i idioma",
    interactiveEventMustHaveAPrompt: "L'esdeveniment interactiu ha de tenir un avís i de 2 a 4 opcions",
    invalidTimelineReactionEmojiOrTimestamp: "Emoji de reacció de la línia de temps o marca de temps no vàlids",
    securityAuditLogRequiresUidAction: "El registre d'auditoria de seguretat requereix uid, acció i resum.",
    sensitiveDataCannotBeStoredIn: "Les dades sensibles no es poden emmagatzemar als registres d'auditoria.",
    mfaCredentialsRequireOwnerUid: "Les credencials MFA requereixen l'uid del propietari.",
    mfaSecretsPinsOrRecoveryCodes: "Els secrets MFA, els PIN o els codis de recuperació no s'han d'emmagatzemar en text pla.",
    invalidSpoilerProgress: "Progrés d'espòiler no vàlid.",
    xRayCardRequiresVideoidAnd: "La targeta X-Ray requereix videoId i títol.",
    xRayCardTimeRangeMust: "L'interval de temps de la targeta X-Ray ha de complir 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "El suggeriment X-Ray requereix un títol.",
    invalidXRaySuggestionCategory: "Categoria de suggeriment X-Ray no vàlida.",
    invalidXRaySuggestionTimeRange: "Interval de temps de suggeriment X-Ray no vàlid.",
    vocabularyEntryRequiresAWordAnd: "L'entrada de vocabulari requereix una paraula i una referència de vídeo.",
    invalidVocabularyTimestamp: "Marca de temps de vocabulari no vàlida.",
    sm2StudyCardMustLink: "La targeta d'estudi SM-2 ha d'enllaçar amb una entrada de vocabulari.",
    sm2EaseFactorMinimumIs: "El factor de facilitat mínim SM-2 és 1,3.",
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
    invalidCommunityHighlightVote: "Vot de moment destacat comunitari no vàlid.",
    invalidVideoHighlightConfiguration: "Configuració de moments destacats del vídeo no vàlida.",
    invalidHighlightMode: "Mode de moments destacats no vàlid.",
    invalidPreFlightQaReport: "Informe QA prèvia al vol no vàlid.",
    settingsDocumentRequiresUidAndGroupid: "El document de configuració requereix uid i groupId.",
    unsupportedSettingsSchemaVersion: "Versió d'esquema de configuració no compatible.",
    feedbackCategoryIsRequired: "Cal la categoria de comentaris.",
    feedbackMessageMustBeBetween5: "El missatge de comentaris ha de tenir entre 5 i 4000 caràcters.",
    kurotubeSecurity: "Seguretat de KuroTube",
    newDeviceLoginDetected: "S'ha detectat un inici de sessió en un dispositiu nou",
    totp2faAuthenticatorEnabledOnAccount: "S'ha activat l'autenticador TOTP 2FA al compte.",
    totp2faAuthenticatorDisabled: "S'ha desactivat l'autenticador TOTP 2FA.",
    totpChallengeVerifiedSuccessfully: "S'ha verificat correctament el repte TOTP.",
    msg_10NewSingleUseRecoveryCodes: "S'han generat 10 codis de recuperació nous d'un sol ús.",
    invalidOrAlreadyUsedRecoveryCode: "Codi de recuperació no vàlid o ja utilitzat.",
    webauthnPasskeyVerificationSucceeded: "S'ha verificat correctament la clau d'accés WebAuthn.",
    passkeyRemovedFromAccount: "S'ha tret la clau d'accés del compte.",
    appLockDisabled: "S'ha desactivat el bloqueig de l'aplicació.",
    appLockUnlockedWithPin: "S'ha desbloquejat el bloqueig de l'aplicació amb PIN.",
    appLockPinAttemptFailed: "Ha fallat l'intent de PIN de bloqueig de l'aplicació.",
    directMessage: "missatge directe",
    image: "[Imatge]",
    messageDeleted: "Missatge suprimit",
    dynamicsPost: "publicació dinàmica",
    postComment: "comentari de publicació",
    casualHangoutForCircleMembers: "Trobada informal per a membres del cercle",
    episodeTheoriesLoreRecommendations: "Teories d'episodis, lore i recomanacions",
    yourCircleMembershipRequestHasBeen: "S'ha acceptat la vostra sol·licitud de pertinença al cercle.",
    circleRoomMessage: "missatge de sala de cercle",
    messageDeletedByModerator: "Missatge suprimit pel moderador",
    messageRemovedByModerator: "Missatge tret pel moderador",
    kurotubeModeration: "Moderació de KuroTube",
    accountWarning: "Avís de compte",
    accountSuspended: "Compte suspès",
    kurotubeAppealsTeam: "Equip d'apel·lacions de KuroTube",
    appealRejected: "Apel·lació rebutjada",
    timeCapsule: "càpsula del temps",
    timeCapsuleUnlocked: "S'ha desbloquejat la càpsula del temps",
    videoWasRemovedOrHiddenBy: "El vídeo s'ha tret o amagat per moderació abans que la càpsula es desbloquegés.",
    videoCommentsWereDisabledByThe: "Els comentaris del vídeo s'han desactivat pel creador quan ha arribat l'hora de desbloqueig.",
    timelineReactions: "reaccions de la línia de temps",
    directMessage_2: "Missatge directe",
    videoReaction: "reacció al vídeo",
    videoComment: "comentari del vídeo",
    commentReaction: "reacció al comentari",
    videosSavedToWatchLater: "Vídeos desats a Mira més tard.",
    signInToJoinWatchRoom: "Inicieu sessió per unir-vos al xat de veu de la sala de visualització.",
    yourAccountIsRestrictedFromAccessing: "El vostre compte està restringit per accedir al xat de veu.",
    thisPrivateCircleWatchPartyRoom: "Aquesta sala privada de festa de visualització del cercle només és accessible per a membres del cercle.",
    approvedByOwner: "Aprovat pel propietari.",
    xmlDocumentsWithExternalDoctypeEntity: "Els documents XML amb DOCTYPE/ENTITY externs es rebutgen per seguretat (protecció XXE).",
    unsafeXmlurl: "xmlUrl insegur.",
    unsafeHtmlurl: "htmlUrl insegur.",
    unrecognizedFileFormatUseAValid: "Format de fitxer no reconegut. Utilitzeu un fitxer JSON o OPML vàlid.",
  },
};
