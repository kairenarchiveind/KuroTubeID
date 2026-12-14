import type { en } from './en';

export const fi: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Moderni Video Suoratoisto Alusta',
    searchPlaceholder: 'Hae KuroTube',
    upload: 'Lataa',
    notifications: 'Ilmoitukset',
    profile: 'Profiili',
    login: 'Kirjaudu sisään',
    logout: 'Kirjaudu ulos',
    guest: 'Vieras',
    settings: 'Asetukset',
    language: 'Kieli',
    theme: 'Teema',
    dark: 'Tumma',
    light: 'Vaalea',
    close: 'Sulje',
    cancel: 'Peruuta',
    confirm: 'Vahvista',
    retry: 'Yritä uudelleen',
    loading: 'Ladataan...',
    empty: 'Ei sisältöä vielä',
    errorTitle: 'Jotain meni pieleen',
    errorDesc: 'Pahoittelut, järjestelmä tapahtui virhe. Ole hyvä yritä myöhemmin uudelleen.',
    backToHome: 'Takaisin etusivulle',
    pageNotFound: 'Sivua ei löytynyt',
    pageNotFoundDesc: 'Kuro etsi koko meri syvyydet mutta voisi ei löydä tämä sivu:(',
    viewAll: 'Näytä kaikki',
  },
  nav: {
    home: 'Etusivu',
    shorts: 'Shortsit',
    subscriptions: 'Seuraa',
    profile: 'Sinä',
    history: 'Historia',
    playlists: 'Soittolistat',
    watchLater: 'Katso myöhemmin',
    likedVideos: 'Tykätyt videot',
    wallet: 'Virtuaalinen Kolikko Lompakko',
    rewards: 'Kuro Palkitse',
    shop: 'Kuro Ostele',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Ohjekeskus',
    styleGuide: 'Tyyli Opasta (Dev)',
  },
  kuroCoin: {
    title: 'KuroTube Virtuaalinen Kolikot',
    totalCoins: 'Virtuaalinen Kolikko Saldo',
    coinRate: 'Virtuaalinen Vain • Ei Todellinen-Money Arvo',
    withdrawal: 'Kuro Ostele',
    withdrawableBalance: 'Elinaikainen Ansaittu',
    balanceUnderReview: 'Elinaikainen Käytetty',
    monthlyDetails: 'Monthly Kolikko & EXP Ledger',
    income: 'Ansaittu',
    expenditure: 'Käytetty',
    viewAllMonths: 'Näytä kaikki Kuukautta',
    noRecords: 'Ei kolikko tai EXP toiminta tallennettu varten tämä jakso vielä.',
    buyCoins: 'Päivittäinen Tarkista--ssa & Tehtävät',
    topUp: 'Ansaitse Kolikot',
    exchangeRateNote: 'KuroCoins ovat100% virtuaalinen. Ansaitse heitä kautta katseluaika, kommentit, päivittäinen tarkista-ins, tehtävät, ja tekijä sitoutuminen — ei todellinen-money maksut tai lunastukset.',
    withdrawalNotice: 'Käytä Virtuaalinen Kolikot -ssa Kuro Ostele päällä avatar kehykset, danmaku tyylit, tarra packs, ja Kuro mascot outfits.',
  },
  header: {
    searchAria: 'Hakupalkki',
    uploadTooltip: 'Lataa uusi video',
    notificationsTooltip: 'Toiminta ilmoitukset',
    mascotTooltip: 'Hei! Minä olen Kuro, Virallinen KuroTube mascot!',
    mascotAnimationToggle: 'Mascot Animaatio',
    voiceListening: 'Kuuntelu...',
    voiceListeningPlaceholder: 'Kuuntelu... puhu nyt',
    voiceSearchStart: 'Aloita äänihaku',
    voiceSearchStop: 'Pysäytä äänihaku',
    voiceSearchNoMatch: 'Voisi ei tunnista puhe. Ole hyvä yritä uudelleen.',
    voiceSearchPermissionDenied: 'Mikrofoni käyttöoikeus on pakollinen varten äänihaku.',
    voiceSearchUnavailable: 'Äänihaku on ei käytettävissä päällä tämä laite.',
  },
  home: {
    heroTitle: 'Tervetuloa asti KuroTube!',
    heroSubtitle: 'Maksuton Video Lataa Alusta, Katso alkuperäinen videot -ssa stunning laatu ylös asti240 FPSkanssa moderni visuaalinen teema.',
    exploreBtn: 'Tutki Sisältö',
    featuredTitle: 'Suositellut Videot',
    latestUploads: 'Uusimmat lataukset',
    categoryAll: 'Kaikki',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Pelaaminen & Läpipeluu',
    categoryMusic: 'Cover & Remix',
    categoryTutorial: 'Animaatio Opetus',
    categoryVlog: 'Otaku Vlogi',
  },
  stages: {
    stage1: 'Vaihe1: Foundation & Suunnittele Järjestelmä (Aktiivinen)',
    stage2: 'Vaihe2: Videosoitin & Katso Sivu',
    stage3: 'Vaihe3: Edistynyt haku & Filtering',
    stage4: 'Vaihe4: Vertical60FPSKuroShorts',
    stage5: 'Vaihe5: Historia, Soittolistat & Kokoelmat',
    stage6: 'Vaihe6: Seuraa & Kanavat',
    stage7: 'Vaihe7: Authentication & Käyttäjä Tilit',
    stage8: 'Vaihe8: Tekijästudio & Video Hallinta',
    stage9: 'Vaihe9: Video Lataa & Käsitellään Pipeline',
    stage10: 'Vaihe10: Kommentit, Danmaku & Interactions',
    stage11: 'Vaihe11: Automated Tekoäly Älykäs Tekstitykset',
    stage12: 'Vaihe12: Tekijä Kolikot & Tipping',
    stage13: 'Vaihe13: Offline Välimuisti & Synkronoi Tila',
  },
  styleguide: {
    title: 'KuroTube Suunnittele Järjestelmä & Tunnus Showcase',
    subtitle: 'Comprehensive showcase suunnittele tunnukset, typografia, mukautettu SVG kuvake aseta, ja perustu UI komponentit.',
    colorsSection: '1. Väri Palette & Teema Tunnukset',
    typographySection: '2. Typografia & KuroFont',
    mascotSection: '3. Kuro Mascot (Chibi Sininen Octopus)6Expressions',
    iconsSection: '4. Mukautettu SVG Kuvake Aseta (26Kuvakkeet kanssa Micro-animations)',
    componentsSection: '5. Reusable Perustu UI Komponentit',
  },
};

export const fiNative = {
  appName: "KuroTube",
  mascotLogoDesc: "KuroTube Logo",
  errorLoadTitle: "Epäonnistui Lataa Sivu",
  errorLoadFallback: "KuroTube encountered virhe ladataan käyttöliittymä. Napauta painike alla asti yritä uudelleen.",
  actionRetry: "Lataa uudelleen",
  bootFailedTitle: "Epäonnistui Aloita KuroTube",
  bootReload: "Lataa uudelleen",
  shareTitle: "Jaa",
  voicePermissionDenied: "Mikrofoni käyttöoikeus evätty",
  voiceNoMatch: "Ei puhe vastaa",
  voiceTimeout: "Puhe timeout",
  voiceAudioError: "Ääni tallennus virhe",
  voiceNetworkError: "Verkko virhe",
  voiceUnknownError: "Puhe virhe{error}",
  voiceRecognizerUnavailable: "Puhe recognition ei käytettävissä",
  voiceStartFailed: "Epäonnistui aloita puhe recognizer",
  chooserAll: "Valitse Tiedosto (Video, Kuva, Ääni, Asiakirja)",
  chooserVideoOrImage: "Valitse Video tai Kuva",
  chooserVideo: "Valitse Video",
  chooserAudio: "Valitse Ääni Tiedosto",
  chooserSubtitle: "Valitse Tekstitys Tiedosto",
  chooserImage: "Valitse Kuva / GIF",
  chooserFile: "Valitse Tiedosto",
  assetMissingError: "Bundledindex.htmlei löytynyt -ssa assets.",
  appLoadErrorPrefix: "Epäonnistui lataa sovellus:{detail}",
  appUnresponsiveError: "Sovellus sisältö on ei responding.",
  rendererStoppedError: "WebView renderer pysäytetty unexpectedly.",
} as const;


export interface FiHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface FiHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: FiHelpStepSeed[];
}

export const fiVideos = {
  "items": {
    "v1": {
      "title": "Suuri Buck Bunny4K60FPS— Blender Avaa Elokuva Showcase [Ultra HD]",
      "timestamp": "2tuntia sitten"
    },
    "v2": {
      "title": "Nopea Liike Testaa240 FPSNatiivi — Korkea Kehys Arvioi Clarity Testaa",
      "timestamp": "5tuntia sitten"
    },
    "v3": {
      "title": "Sintel4KMestari — Avaa Fantasia Lyhyt Film [60FPS]",
      "timestamp": "1päivä sitten"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Komedia Animaatio [1080p]",
      "timestamp": "2päivää sitten"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Studio Symphonic Concert",
      "timestamp": "3päivää sitten"
    },
    "v6": {
      "title": "Oceans (Video.jsNäyte) — Deep Sea Marine Elämä Exploration HD",
      "timestamp": "4päivää sitten"
    },
    "v7": {
      "title": "Spring — Mountain Fantasia Animoitu Lyhyt Film [4K]",
      "timestamp": "5päivää sitten"
    },
    "v8": {
      "title": "ISS Tila Asema Kiertele Ultra HD [4K50FPSNASA]",
      "timestamp": "1viikko sitten"
    },
    "v9": {
      "title": "Tears Steel4K— Cinematic Tieteisfiktio VFX Production [60FPS]",
      "timestamp": "1viikko sitten"
    },
    "h1": {
      "title": "Sintel4KMestari — Avaa Animaatio Ominaisuus & Avain Scenes",
      "timestamp": "2päivää sitten",
      "description": "Virallinen avaa-lähde fantasia animoitu film esitetty -ssa4Kkanssa multilingual tekstitys tuki.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Suuri Buck Bunny4K60FPS— Renderworks Studio Erityinen Edition",
      "timestamp": "Eilen",
      "description": "Avaa-lähde animoitu lyhyt film -ssa4K60FPSvarten KuroTube toisto benchmarking.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "4päivää sitten",
      "description": "Poetic animoitu lyhyt aseta -ssa misty mountains kanssa cinematic volumetric lighting.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Nopea Liike Testaa240 FPSNatiivi — Korkea Kehys Arvioi Showcase",
      "timestamp": "2tuntia sitten",
      "description": "Natiivi240 FPStekninen liike testaa varten checking kehys smoothness ja soitin responsiveness.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Studio Alkuperäinen — Suuri Buck Bunny4K60FPS",
      "timestamp": "22tuntia sitten",
      "description": "Avaa-lähde4K60FPSanimoitu showcase.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Mestari Symphony Concert HD",
      "timestamp": "7päivää sitten",
      "description": "Orchestral musiikki suorituskyky kanssa crystal-tyhjennä studio ääni.",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Takana Scenes: Caminandes Rigging & Animaatio Workflow",
      "timestamp": "10-28",
      "description": "Avaa 3D hahmo rigging, lighting, ja compositing breakdown.",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Studio Chill Istunto",
      "timestamp": "10-20",
      "description": "Relaxing acoustic musiikki varten studying ja toimii kanssa crisp ääni.",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears Steel4K— Tieteisfiktio & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "Avaa tieteisfiktio VFX film production showcase -ssa4Ktarkkuus.",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Avaa Film Arkisto: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Classic Blender Foundation avaa-lähde film projekti -ssa HD tarkkuus.",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Tila Asema Kiertele Ultra HD [4K50FPS]",
      "timestamp": "09-15",
      "description": "Virallinen NASA4K50FPSdokumentti footage alkaen Earth orbit.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Dokumentti",
      "timestamp": "Eilen",
      "description": "Marine wildlife footage -ssa crisp HD laatu.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Dokumentti glacial landscapes ja polar climate dynamics.",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visuaalinen Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Meri waves ja serene coastal scenery -ssa HD tarkkuus.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Avaa Animaatio Kokoelma #1— Suuri Buck Bunny4K",
      "timestamp": "1yr sitten",
      "description": "Arkisto avaa-licensed4K60FPSanimaatio.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Avaa Animaatio Kokoelma #2— Sintel4KFantasia",
      "timestamp": "1yr sitten",
      "description": "Indonesia ja Japani subtitled edition varten Sintel4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Avaa Animaatio Kokoelma #3— Caminandes Llamigos",
      "timestamp": "11mos sitten",
      "description": "Lighthearted komedia animaatio suitable varten kaikki ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Avaa Animaatio Kokoelma #4— Spring Mountain Prelude",
      "timestamp": "9mos sitten",
      "description": "Tarina shepherd ja forest spirits -ssa misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Nopea Liike240 FPSTestaa — Korkea Kehys Precision",
      "timestamp": "1päivä sitten",
      "description": "Korkea kehys arvioi240 FPStestaa -ssa vertical Shortsit muoto.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Toiminta120 FPS— Hidas-Liike Clarity",
      "timestamp": "3päivää sitten",
      "description": "Natiivi120 FPSnopea-toiminta leike varten vertical clarity testing.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Meri Waves — Tropical Beach Scenery HD",
      "timestamp": "6päivää sitten",
      "description": "Avaa-licensed korkea-tarkkuus vertical coastal footage.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title}— Esitetty -ssa korkea laatu päällä KuroTube. Sinun viimeinen toisto sijainti on tallennettu automaattisesti joten sinä voi jatka anytime.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Uusimmat KuroTube Video Julkaise [Studio Showcase]",
    "streamTitle": "KuroTube Striimaa — Video #{id}",
    "justNowTimestamp": "Juuri nyt",
    "defaultDescription": "Virallinen KuroTube lähetys kanssa automatic paikallinen-tallennustila toisto sijainti seuranta.",
    "defaultLikesFormatted": "12.4K"
  }
};

export const fiLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "KuroTube Käyttöehdot",
    "subtitle": "Governing säännöt varten käyttäen KuroTube suoratoisto alusta, virtuaalinen palkinnot, ja tekijä työkalut.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "Tekijänä käyttäminen tai käyttäen KuroTube, sinä hyväksy asti comply kanssa nämä Käyttöehdot ja kaikki applicable paikallinen laws.",
          "Sinä täytyy olla vähintään13vuotta vanha (tai vähimmäis digitaalinen suostumus ikä -ssa sinun jurisdiction) tai käytä supervised Kids Profiili hallittu tekijänä vanhempi tai guardian."
        ]
      },
      "user-content": {
        "heading": "2. Tekijä Sisältö & Intellectual Property",
        "paragraphs": [
          "Tekijät säilytä ownership alkuperäinen anime animations, covers, vlogs, tekstitykset, ja kommentit he lataa asti KuroTube.",
          "Sinä myönnä KuroTube non-yksinoikeudellinen lisenssi asti isännöi, transcode, tekstitys, watermark (kun käytössä tekijänä sinä), ja jaa sinun julkaistu videot poikki feeds ja embeds.",
          "Tee ei lataa luvaton copyrighted jaksot, malware, tai misleading metatiedot."
        ]
      },
      "virtual-coins": {
        "heading": "3. Virtuaalinen KuroCoins & Palkinnot",
        "paragraphs": [
          "KuroCoins ja Katso-Aika EXP ovat100% virtuaalinen pisteet ansaittu läpi yhteisö participation ja katso toiminta. He kanna nolla todellinen-money monetary arvo ja ei voida olla ostettu, sold, siirretty externally, tai redeemed varten käteinen."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Harassment & Valvonta",
        "paragraphs": [
          "Tilit violating meidän Yhteisön ohjeet tai bypassing recipient Anti-Harassment asetukset toukokuu kasvot sisältö removal, kommentti rajoitus, väliaikainen suspension, tai permanent kiellä, aihe asti meidän -ssa-sovellus Appeals käsittele."
        ]
      },
      "contact": {
        "heading": "5. Juridinen & Tuki Yhteystieto",
        "paragraphs": [
          "Varten ehdot inquiries tai huomautukset, yhteystietosupport@kurotube.apptai lähetä -ssa-sovellus ilmoita kautta Asetukset -> Auta ja Käytäntö -> Lähetä Palaute."
        ]
      }
    }
  },
  "privacy": {
    "title": "KuroTube Tietosuojakäytäntö",
    "subtitle": "Transparent disclosure miten KuroTube tunnukset tili profiilit, asetukset, paikallinen tallennustila, ja tietoturva tiedot.",
    "sections": {
      "data-collected": {
        "heading": "1. Tiedot Sinä Tarjoa & Paikallinen-Ensimmäinen Tallennustila",
        "paragraphs": [
          "KuroTube stores tilisi profiili (nickname, avatar, sukupuoli, päivämäärä birth, esittely, UID), asetukset poikki kaikki12core luokat ja Edistynyt välilehdet, katseluhistoria, soittolistat, ja offline lataukset locally päällä sinun laite käyttäen IndexedDB ja localStorage.",
          "Laite-bound asetukset (SD kortti valinta ja paikallinen välimuisti cleanup timestamps) pysy strictly päällä tämä laite ja ei koskaan overwrite muu laitteet."
        ]
      },
      "privacy-controls": {
        "heading": "2. Sinun Tietosuoja & Turvallisuus Hallintanapit",
        "paragraphs": [
          "Sinä hallitse visibility tilaukset, tykätyt videot, ja soittolistat, Incognito selaaminen tila, Historia Automaattinen-Poista ikkunat (7/30/90päivät), Yksityinen Holvi Kiinnitä locking, DM älykäs suodattimet, avainsana blocklists, ja Anti-Harassment rajoitukset.",
          "Tili Tietoturva Ilmoitukset pysy käytössä tekijänä oletus ja voi edelleen hälytä sinä aikana Tee Ei Disturb joten luvaton toiminta on ei koskaan piilotettu."
        ]
      },
      "export-deletion": {
        "heading": "3. Tiedot Vie, Retention & Poistaminen",
        "paragraphs": [
          "Sinä toukokuu vie täydellinen JSON varmuuskopioi tai OPML tilaukset tiedosto anytime -ssa Asetukset -> Edistynyt -> Tiedot ja tallennustila, tai tyhjennä sovellus välimuisti tila ilman affecting offline videot.",
          "Tietosuoja ja Tiedot Suojaus kysymykset toukokuu olla lähetetty astiprivacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "KuroTube Yhteisön ohjeet",
    "subtitle": "Keeping KuroTube welcoming, juonipaljastus-turvallinen, ja respectful varten anime fanit ja tekijät.",
    "sections": {
      "respect": {
        "heading": "1. Olla Respectful & Nolla Harassment",
        "paragraphs": [
          "Ei vihaa puhe, doxxing, targeted harassment, tai unwanted explicit DMs. Tekijät voi rajoita kommentit, mielipiteet, ja yksityinen viestit asti Seurattu tilit tai estä abusive käyttäjät."
        ]
      },
      "spoilers": {
        "heading": "2. Tunniste Anime & Manga Spoilers",
        "paragraphs": [
          "Aina kytkin Juonipaljastus tunniste päällä kommentit, danmaku, tai yhteisö julkaisut containing viimeaikainen jakso plot twists joten Juonipaljastus Suoja voi suojaa fellow fanit."
        ]
      },
      "safety-reporting": {
        "heading": "3. Ilmoittaminen & Appeals",
        "paragraphs": [
          "Ilmoita violations suoraan alkaen mikä tahansa video, kommentti, tai keskustelu, tai yhteystietosafety@kurotube.app. Enforcement varoitukset ja removals voi olla appealed cleanly sisällä Tekijästudio."
        ]
      }
    }
  }
};

export const fiZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Seasonal anime sarja, AMVs, sakuga breakdowns, ja uusimmat jakso arvostelut.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Seasonal Sarja",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analyysi",
        "anime-recommendations": "Suositukset"
      }
    },
    "animation": {
      "name": "Animaatio",
      "description": "Alkuperäinen 2D/3D animaatio, CGI, hahmo rigging, ja independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animaatio",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Liike Graphics",
        "indie-short": "Indie Shortsit"
      }
    },
    "music": {
      "name": "Musiikki",
      "description": "J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, ja alkuperäinen arrangements.",
      "tagline": "OST, Lo-Fi & Covers",
      "subCategories": {
        "cover-acoustic": "Cover & Acoustic",
        "ost-orchestra": "OST & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Tanssi",
      "description": "Idol tanssi covers, perinteinen Nusantara dances, ja moderni katu freestyle.",
      "tagline": "Choreography & Vaihe",
      "subCategories": {
        "dance-cover": "Tanssi Cover",
        "traditional-dance": "Perinteinen Tanssi",
        "freestyle": "Freestyle & Katu"
      }
    },
    "games": {
      "name": "Pelit",
      "description": "Exciting gameplay, boss taistele oppaat, lore deep-dives, ja esports kohokohdat.",
      "tagline": "Esports, Lore & Toista",
      "subCategories": {
        "walkthrough": "Gameplay & Läpipeluu",
        "esports": "Esports",
        "game-reviews": "Arvostelut",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Knowledge",
      "description": "Suositut tiede, astronomy, cultural historia, Japani kieli, ja logic.",
      "tagline": "Tiede, Historia & Kieli",
      "subCategories": {
        "science-space": "Tiede & Tila",
        "history-culture": "Historia & Culture",
        "language": "Kieli Oppiminen"
      }
    },
    "technology": {
      "name": "Tekniikka",
      "description": "Verkko & Android coding, creative opetukset, gadget arvostelut, ja practical Tekoäly.",
      "tagline": "Coding, Gadget & Tekoäly",
      "subCategories": {
        "coding-ai": "Coding & Tekoäly",
        "gadget-reviews": "Gadget Arvostelut",
        "uiux-creative": "Suunnittele & Creative"
      }
    },
    "lifestyle": {
      "name": "Lifestyle",
      "description": "Päivittäinen vlogs, aesthetic desk setups, productivity routines, ja matkusta.",
      "tagline": "Vlogi, Asennus & Matkusta",
      "subCategories": {
        "daily-vlog": "Päivittäinen Vlogi",
        "productivity": "Productivity",
        "travel": "Matkusta"
      }
    },
    "food": {
      "name": "Food",
      "description": "Homemade ramen recipes, katu food, Japani desserts, ja matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Etusivu Recipes",
        "japanese-asian-food": "Japani & Asian Food",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Animals",
      "description": "Cute cat moments, meri & octopus aquariums, ja wildlife koulutus.",
      "tagline": "Pets, Marine & Wildlife",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Elämä",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Urheilu",
      "description": "Fitness workouts, badminton, aamu runs, ja vastaa analyysi.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Film",
      "description": "Indie lyhyt films, cinematography breakdowns, ja cinema väri grading.",
      "tagline": "Cinema, Studio & Indie",
      "subCategories": {
        "short-film": "Lyhyt Film",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Kaikki",
    "anime": "Anime",
    "animation": "Animaatio",
    "music": "Musiikki",
    "games": "Pelit",
    "knowledge": "Tiede",
    "technology": "Tekniikka",
    "food": "Food",
    "film": "Film",
    "new_creators": "Uusi Tekijät"
  }
};

export const fiSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Tili Profiili",
    "time-management": "Aika Hallinta",
    "notification": "Ilmoitus",
    "message-settings": "Viesti Asetukset",
    "other-settings": "Muu Asetukset",
    "quality": "Laatu",
    "playback": "Toisto",
    "data-saving": "Tiedot Tallennetaan",
    "downloads": "Lataukset",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Auta ja Käytäntö"
  },
  "checklist": {
    "S01-01": {
      "label": "Avatar",
      "description": "Lataa, square-rajaa, tai poista profiili kuva (enint.5MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Nickname",
      "description": "2–24merkit, profanity-suodatettu,7-päivä cooldown välillä muutokset."
    },
    "S01-03": {
      "label": "Sukupuoli",
      "description": "Valitse Male, Nainen, Non-binary, tai Suosi ei asti sano."
    },
    "S01-04": {
      "label": "Päivämäärä Birth",
      "description": "Accessible päivämäärä picker; ei tulevaisuus päivämäärät; asks vahvistus päällä muuta."
    },
    "S01-05": {
      "label": "Henkilökohtainen Signature",
      "description": "Multiline esittely ylös asti120merkit kanssa elä counter."
    },
    "S01-06": {
      "label": "UID (Ainutlaatuinen Identification)",
      "description": "Lue-vain tili identifier kanssa yksi-napauta kopioi painike."
    },
    "S01-07": {
      "label": "QR Koodi Profiili",
      "description": "Offline-capable profiili QR koodi kanssa tallenna, jaa, ja kopioi linkki."
    },
    "S02-01": {
      "label": "Graph Statistic",
      "description": "Päivittäinen, weekly, ja monthly katso-aika chart kanssa per-luokka jaa ja accessible tiedot taulukko."
    },
    "S02-02": {
      "label": "Muistuta minua kun it's bedtime",
      "description": "Soft kelaa-down kehota aikana sinun nuku ikkuna kanssa10-väh. snooze ja dismiss."
    },
    "S02-03": {
      "label": "Muistuta minua asti ota rikko",
      "description": "Pauses aktiivinen toisto klo valittu interval (15–90väh.) kanssa Jatka tai Dismiss."
    },
    "S02-04": {
      "label": "Shortsit Syötä Rajoita",
      "description": "Näyttää Tako pysäytä kortti kun päivittäinen Shortsit katseluaika reaches rajoita."
    },
    "S03-01": {
      "label": "Mestari Vaihda",
      "description": "Opens laite OS tai selain ilmoitus käyttöoikeus asetukset."
    },
    "S03-02": {
      "label": "Tee Ei Disturb",
      "description": "Silences non-critical ilmoitukset kun keeping Tili Tietoturva hälytykset aktiivinen."
    },
    "S03-03": {
      "label": "Interaction Ilmoitus [tykkää, kommentti, @]",
      "description": "Vastaanota ilmoitukset kun käyttäjät tykkää, kommentti, tai @mainitse sinun sisältö."
    },
    "S03-04": {
      "label": "Aikataulutettu Kooste",
      "description": "Bundle päivitykset sisään aikataulutettu ilmoitus kooste."
    },
    "S03-05": {
      "label": "Tilaukset",
      "description": "Ilmoita kun tilattu tekijät lataa uudet videot tai premieres."
    },
    "S03-06": {
      "label": "Anime/Draama Päivitä Muistutukset",
      "description": "Ilmoita kun seurattu anime tai draama releases pudota."
    },
    "S03-07": {
      "label": "Sarja Päivitä Muistutukset",
      "description": "Ilmoita päällä uusi jaksot tai kaudet varten seurattu sarja."
    },
    "S03-08": {
      "label": "Hae Sisältö Päivitä Muistutukset",
      "description": "Hälytykset varten tallennettu hae aiheet ja uusi matching lataukset."
    },
    "S03-09": {
      "label": "Muu Tilaus/Aikataulutettu Muistutukset",
      "description": "Additional muistutukset alkaen seurattu kanavat ja premieres."
    },
    "S03-10": {
      "label": "Suositellut Videot",
      "description": "Curated video suositukset matching sinun kiinnostuksen kohteet."
    },
    "S03-11": {
      "label": "Suositellut Tavat asti Luo",
      "description": "Tekijä inspiration, nousussa mallit, ja remix haasteet."
    },
    "S03-12": {
      "label": "Toiminta päällä Minun Kanava",
      "description": "Tilaaja milestones, yhteisö sitoutuminen, ja kanava maininnat."
    },
    "S03-13": {
      "label": "Toiminta päällä Minun Kommentit",
      "description": "Vastaukset, tekijä sydämet, ja tykkäykset päällä kommentit sinä julkaistu."
    },
    "S03-14": {
      "label": "Promotional Sisältö ja Tarjoukset",
      "description": "Opt--ssa vain announcements varten seasonal tapahtumat ja suositellut campaigns."
    },
    "S03-15": {
      "label": "Maininnat",
      "description": "Ilmoita kun another tekijä tai käyttäjä @maininnat sinun käsittele."
    },
    "S03-16": {
      "label": "Tuote Päivitykset",
      "description": "Ominaisuus releases, improvements, ja alusta announcements."
    },
    "S03-17": {
      "label": "Katso päällä TV",
      "description": "Ilmoitukset kun casting tai pairing kanssa Älykäs TV laitteet."
    },
    "S03-18": {
      "label": "Poista käytöstä Äänet & Vibrations",
      "description": "Näytä silent ilmoitukset ilman ilmoitus chimes tai haptic vibration."
    },
    "S03-19": {
      "label": "Nyt Toistetaan",
      "description": "Näytä persistent media hallitse ilmoitus aikana tausta toisto."
    },
    "S03-20": {
      "label": "Muut Reusing Minun Sisältö",
      "description": "Ilmoita kun katsojat luo leikkeet, reaktiot, tai duets alkaen videosi."
    },
    "S03-21": {
      "label": "Lataa Palvelu Ilmoitukset",
      "description": "Hälytykset varten lataa completion, encoding readiness, ja preflight QA tulokset."
    },
    "S03-22": {
      "label": "Arvo-Lisätty Palvelu Ilmoitukset",
      "description": "Tekijä merkit, seasonal tehtävä palkinnot, ja virtuaalinen kolikko päivitykset."
    },
    "S03-23": {
      "label": "Tili Tietoturva Ilmoitus",
      "description": "Critical hälytykset varten uusi laite logins, salasana/Kiinnitä muutokset, ja MFA."
    },
    "S03-24": {
      "label": "-ssa-Sovellus Yläosa Banneri Muistutus",
      "description": "Näytä non-esto yläosa ilmoitus banners kun selaaminen sisällä KuroTube."
    },
    "S04-01": {
      "label": "Ilmoitus",
      "description": "Ota käyttöön tai mykistä saapuva suora viesti ja keskustelu huone ilmoitukset."
    },
    "S04-02": {
      "label": "Suora Viestit Älykäs Suodata",
      "description": "Automaattisesti suodata spam, suspicious linkit, ja tuntematon sender bursts."
    },
    "S04-03": {
      "label": "Hallitse Oletus Viesti Blocklist Avainsanat",
      "description": "Lisää, kytkin, poista, tai nollaa avainsanat tuo automaattisesti piilota matching viestit."
    },
    "S04-04": {
      "label": "Vastaukset & @",
      "description": "Valitse kuka voi ilmoita tai saavuta sinä kautta vastaukset ja @maininnat."
    },
    "S04-05": {
      "label": "Tykkäykset",
      "description": "Valitse kenen tykkäykset laukaise ilmoitukset päällä videosi ja kommentit."
    },
    "S04-06": {
      "label": "Uusi Seuraajat",
      "description": "Viimeaikainen Ilmoitus, Ei koskaan, tai Muistuta Minua yhteenveto varten uusi seuraajat."
    },
    "S04-07": {
      "label": "Collapse Mainittu Käyttäjä Viestit",
      "description": "Collapse multi-mainitse ketju viestit sisään compact expandable previews."
    },
    "S04-08": {
      "label": "Blocklist Hallinta",
      "description": "Näytä ja poista esto estetty käyttäjät; synkronoitu suoraan kanssa Tietosuoja estetty käyttäjät."
    },
    "S04-09": {
      "label": "Anti-Harassment Ilmoitus",
      "description": "Separately rajoita kuka voi julkaise kommentit, mielipiteet, tai lähetä yksityinen viestit."
    },
    "S05-01": {
      "label": "Tyhjennä Tallennustila Tila",
      "description": "Reclaim cached pikkukuvat ja temp tiedot ilman poistaminen lataukset tai tili."
    },
    "S05-02": {
      "label": "Kuva Watermark Asetukset",
      "description": "Valitse Pois käytöstä, Keskus Kuva, tai Oikea Alaosa varten exported/jaettu kuvat."
    },
    "S05-03": {
      "label": "Automaattinen-Valmistele Installation Packages päällä Wi-Fi",
      "description": "Pre-vaihe sovellus shell päivitykset vain kun yhdistetty asti unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Clipboard Automaattinen-Hyppää",
      "description": "Tarjoa explicit banneri kehota kun sinä liitä/keskity kanssa KuroTube linkitä."
    },
    "S05-05": {
      "label": "Kuvakaappaus Nopea Jakaminen",
      "description": "Nopea jakopainike jälkeen soitin kehys tallenna (respects Holvi/Incognito säännöt)."
    },
    "S05-06": {
      "label": "Timer",
      "description": "Automaattinen-keskeytä toisto jälkeen Pois käytöstä,15,30,60,120väh., tai Mukautettu kesto."
    },
    "S06-01": {
      "label": "Videon laatu päällä Mobiili Networks",
      "description": "Automaattinen (Suositellut), Higher Kuva Laatu, tai Tiedot Saver päällä cellular tiedot."
    },
    "S06-02": {
      "label": "Videon laatu päällä Wi-Fi",
      "description": "Submenu radio: Automaattinen (Suositellut), Higher Kuva Laatu, tai Tiedot Saver."
    },
    "S06-03": {
      "label": "Äänen laatu",
      "description": "Valitse Higher Äänen laatu tai Normaali ääni striimaa asetus."
    },
    "S07-01": {
      "label": "Automaattinen toisto Seuraava Video",
      "description": "Automaattisesti edisty asti seuraava video tai jakso kun toisto finishes."
    },
    "S07-02": {
      "label": "Kaksinkertainen-Napauta asti Etsi",
      "description": "Etsi interval alkaen5asti60sekuntia (astu 5s), käytetty varten kaksinkertainen-napauta ja arrow avaimet."
    },
    "S07-03": {
      "label": "Zoomaa asti Fit Näyttö",
      "description": "Oletus video kuvasuhde tila fills viewport ilman black letterbox bars."
    },
    "S07-04": {
      "label": "Kuva--ssa-Kuva",
      "description": "Salli floating Kuva--ssa-Kuva toisto missä tuettu tekijänä sinun selain/laite."
    },
    "S08-01": {
      "label": "Tiedot Tallennetaan Tila",
      "description": "Mestari vaihda applying tiedot-conscious caps poikki suoratoisto ja lataukset."
    },
    "S08-02": {
      "label": "Vähennä Älykäs Lataa Laatu",
      "description": "Cap suositellut tausta älykäs lataukset asti 360p."
    },
    "S08-03": {
      "label": "Vähennä Lataa Laatu",
      "description": "Automaattisesti cap offline lataukset asti 480p tai laske."
    },
    "S08-04": {
      "label": "Vain Lataa yli Wi-Fi tai Unrestricted Tiedot",
      "description": "Keskeytä lataukset päällä metered cellular networks ellei explicitly overridden."
    },
    "S08-05": {
      "label": "Lataa yli Wi-Fi Vain",
      "description": "Jonota tekijä video lataukset päällä cellular networks asti Wi-Fi on käytettävissä."
    },
    "S08-06": {
      "label": "Mykistetty Toisto jos Feeds yli Wi-Fi Vain",
      "description": "Poista käytöstä mobiili-tiedot animoitu hover/inline previews; lataa päällä Wi-Fi vain."
    },
    "S08-07": {
      "label": "Valitse Laatu varten Jokainen Video",
      "description": "Kehota laatu valinta päällä cellular toisto sen sijaan käyttäen oletus automaattinen."
    },
    "S08-08": {
      "label": "Mobiilidata Käyttö Muistutus",
      "description": "Ilmoita kun korkea-bitrate suoratoisto käyttää significant cellular tiedot."
    },
    "S08-09": {
      "label": "Vähennä Videon laatu",
      "description": "Cap toisto bitrate/tarkkuus dynamically asti conserve bandwidth."
    },
    "S09-01": {
      "label": "Lataa Laatu",
      "description": "Oletus offline tarkkuus: 144p, 240p, 360p, 480p, 720p, 1080p, tai 1440p."
    },
    "S09-02": {
      "label": "Lataa yli Wi-Fi Vain",
      "description": "Vaadi Wi-Fi yhteys ennen aloitetaan uusi video lataukset."
    },
    "S09-03": {
      "label": "Suositellut Lataukset",
      "description": "Salli KuroTube asti ehdota tai jonota älykäs offline picks päällä Wi-Fi."
    },
    "S09-04": {
      "label": "Käytä SD Kortti",
      "description": "Tallenna offline videot asti removable SD tallennustila kun käytettävissä päällä Android."
    },
    "S09-05": {
      "label": "Poista Kaikki Lataukset",
      "description": "Poista kaikki offline videot kanssa vahvistus kehota näytetään laske ja freed koko."
    },
    "S09-06": {
      "label": "Käytettävissä Tallennustila",
      "description": "Visuaalinen palkki Internal Tallennustila (ja SD Kortti jos esitä) käyttäen todellinen tallennustila quota."
    },
    "S10-01": {
      "label": "Pidä varten Arvioi",
      "description": "Automaattisesti pidä liputettu tai potentially inappropriate livekeskustelu viestit."
    },
    "S10-02": {
      "label": "Yläosa Fanit (Leaderboard)",
      "description": "Näytä Yläosa Fanit leaderboard aikana elä striimit ja kanava premieres."
    },
    "S10-03": {
      "label": "Katseluaika XP",
      "description": "Ansaitse ja palkitse elä katso-aika EXP kohti seasonal merkit."
    },
    "S10-04": {
      "label": "Superchat & Tarra Celebrations",
      "description": "Näytä celebratory animations varten virtuaalinen superchat tarrat -ssa livekeskustelu."
    },
    "S11-01": {
      "label": "Accessibility Soitin",
      "description": "Pidä soitin hallintanapit näkyvä longer kanssa tyhjennä focusable ohita/tekstitys hallintanapit."
    },
    "S12-01": {
      "label": "Auta",
      "description": "Avaa Ohjekeskus UKK kanssa instant hae ja aihe oppaat."
    },
    "S12-02": {
      "label": "KuroTube Tietosuojakäytäntö",
      "description": "Lue miten KuroTube protects tilisi, paikallinen tiedot, ja tietosuoja hallintanapit.",
      "submenuGroupLabel": "Tiedot Keskus"
    },
    "S12-03": {
      "label": "KuroTube Käyttöehdot",
      "description": "Arvioi käyttö säännöt, tekijä ownership, ja virtuaalinen kolikko ohjeet.",
      "submenuGroupLabel": "Tiedot Keskus"
    },
    "S12-04": {
      "label": "Lähetä Palaute",
      "description": "Lähetä bug ilmoitukset tai ehdotukset suoraan asti database varten Ylläpitäjä arvioi.",
      "submenuGroupLabel": "Tiedot Keskus"
    },
    "S12-05": {
      "label": "Tietoa KuroTube",
      "description": "Sovellus versio, rakenna hash, avaa-lähde licenses, PWA asenna, ja Yhteisön ohjeet.",
      "submenuGroupLabel": "Tiedot Keskus"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Tili",
      "description": "Sub-profiilit, yhdistetty identiteetti, ja poistaminen tila"
    },
    "adv-appearance": {
      "title": "Ulkoasu",
      "description": "Tumma, Vaalea, AMOLED, Korkea Kontrasti, Teema Studio & liike"
    },
    "adv-language-region": {
      "title": "Kieli",
      "description": "Sovellus kieli ja Tekoäly julkaise käännös"
    },
    "adv-player": {
      "title": "Soitin",
      "description": "Nopeus, loop, remappable keyboard shortcuts, ja gestures"
    },
    "adv-audio": {
      "title": "Ääni",
      "description": "SFX, equalizer presets, äänenvoimakkuus normalization, ja ääni tracks"
    },
    "adv-subtitles": {
      "title": "Tekstitykset",
      "description": "Tekstitys sizing, tausta läpinäkyvyys, bilingual, SDH, AD & Kirjaudu Kieli"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, läpinäkyvyys, nopeus, ja Juonipaljastus Suoja linkitä"
    },
    "adv-background-playback": {
      "title": "Tausta toisto",
      "description": "Ääni-vain tila ja tausta toista hallintanapit"
    },
    "adv-data-storage": {
      "title": "Tiedot ja tallennustila",
      "description": "Historia automaattinen-poista, välimuisti clearing, suorituskyky tier, vie/tuo"
    },
    "adv-notifications": {
      "title": "Ilmoitukset",
      "description": "Hiljainen tuntia, aikavyöhyke, taajuus caps, ja Älykäs Kooste"
    },
    "adv-privacy": {
      "title": "Tietosuoja",
      "description": "Incognito, Yksityinen Holvi, tilaukset, tykkäykset, ja blocklist"
    },
    "adv-security": {
      "title": "Tietoturva",
      "description": "Salasana, 2FA/TOTP, Pääsyavaimet, Sovellus Lukitse Kiinnitä, aktiivinen istunnot & audit kirjaa"
    },
    "adv-parental-controls": {
      "title": "Parental hallintanapit",
      "description": "Kids Tila, weekly kids ilmoita, ja Shortsit/aika Kiinnitä lukitse"
    },
    "adv-about": {
      "title": "Tietoa",
      "description": "Ehdot, Tietosuojakäytäntö, Yhteisön ohjeet, Palaute, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Nickname täytyy olla2asti24merkit",
    "nicknameProhibited": "Nickname sisältää varattu tai prohibited sana",
    "payloadObject": "Asetukset payload täytyy olla objekti",
    "invalidGender": "Virheellinen sukupuoli valinta",
    "futureDob": "Päivämäärä birth ei voida olla -ssa tulevaisuus",
    "signatureMax": "Henkilökohtainen signature enint. pituus on120merkit",
    "invalidCertification": "Virheellinen certification tila",
    "breakIntervalRange": "Rikko interval täytyy olla välillä5ja240minuuttia",
    "shortsLimitRange": "Shortsit rajoita täytyy olla välillä5ja360minuuttia",
    "invalidRepliesAudience": "Virheellinen Vastaukset & @ yleisö vaihtoehto",
    "invalidLikesAudience": "Virheellinen Tykkäykset yleisö vaihtoehto",
    "invalidFollowersOption": "Virheellinen Uusi Seuraajat vaihtoehto",
    "invalidFieldAudience": "Virheellinen{field}yleisö arvo",
    "invalidBlocklistArray": "Virheellinen blocklist avainsanat array",
    "invalidWatermark": "Virheellinen watermark placement",
    "invalidDefaultImageQuality": "Virheellinen oletus kuva laatu",
    "invalidTimerOption": "Virheellinen timer vaihtoehto",
    "customTimerRange": "Mukautettu timer minuuttia täytyy olla välillä1ja600",
    "invalidSleepReminder": "Virheellinen nuku muistutus vaihtoehto",
    "invalidMobileQuality": "Virheellinen mobiili verkko laatu",
    "invalidWifiQuality": "Virheellinen Wi-Fi laatu",
    "invalidAudioQuality": "Virheellinen äänen laatu",
    "doubleTapRange": "Kaksinkertainen-napauta etsi täytyy olla5asti60sekuntia (astu5)",
    "invalidSingleColAutoplay": "Virheellinen yksittäinen-sarake automaattinen toisto vaihtoehto",
    "invalidHomepageAutoplay": "Virheellinen homepage automaattinen toisto vaihtoehto",
    "invalidPipSize": "Virheellinen PiP koko vaihtoehto",
    "invalidAudioDynamic": "Virheellinen ääni dynamic tila",
    "invalidColorFilter": "Virheellinen väri suodata tila",
    "invalidDownloadRes": "Virheellinen lataa tarkkuus",
    "invalidHideControlsDelay": "Virheellinen piilota soitin hallintanapit viivytä",
    "invalidThemeMode": "Virheellinen teema tila",
    "invalidMotionMode": "Virheellinen liike tila",
    "invalidLanguage": "Virheellinen kieli valinta",
    "invalidAiTranslation": "Virheellinen Tekoäly käännös asettaminen",
    "fontScaleRange": "Fontti skaalaa täytyy olla välillä85% ja200%",
    "unknownGroup": "Tuntematon asetukset ryhmä:{groupId}"
  }
};

export const fiHelpTopics: Record<string, FiHelpTopicSeed> = {
  "art-account-1": {
    "title": "Miten asti Rekisteröidy Uusi tili ja Authenticate päällä KuroTube",
    "summary": "KuroTube tarjoukset flexible onboarding varten uusi katsojat. Sinä voi rekisteröidy virallinen tili käyttäen vahvistettu Google kirjaudu--ssa integraatio tai selaa sisältö välittömästi kautta Vierastila ilman registering ylös etuosa.",
    "prerequisites": "aktiivinen internet-yhteys ja aktiivinen Google tili jos sinä halua asti synkronoi tiedot poikki laitteet.",
    "notes": "Varten Vierastila käyttäjät, kaikki tiedot on tallennettu locally päällä sinun laite. Sinä voi linkitä virallinen Google tili anytime -ssa Tiliasetukset ilman losing paikallinen katseluhistoria.",
    "steps": [
      {
        "title": "Avaa Käyttäjä Navigointi Valikko",
        "description": "Päällä KuroTube etusivu, napauta Käyttäjäprofiili kuvake -ssa yläosa-oikea kulma tai swipe alkaen poistui edge asti avaa navigointi drawer.",
        "keywords": [
          "Käyttäjäprofiili",
          "Drawer Valikko",
          "KuroTube"
        ]
      },
      {
        "title": "Valitse Sinun Authentication Menetelmä",
        "description": "Napauta Kirjaudu sisään googlella varten automatic synkronoi kautta Google Credential Hallinnoija, tai napauta Selaa kuin Vieras jos sinä halua asti aloita katselu videot välittömästi ilman credentials.",
        "keywords": [
          "Kirjaudu sisään googlella",
          "Credential Hallinnoija",
          "Vierastila"
        ]
      },
      {
        "title": "Vahvista Suostumus ja Tili Authorization",
        "description": "Seuraa Yksi-Napauta Kirjaudu sisään authorization kehota. Kerran verification completes, profiilisi tulee aktiivinen kanssa käytä asti historia ja soittolistat.",
        "keywords": [
          "Yksi-Napauta Kirjaudu sisään",
          "Tili Authorization",
          "Käyttäjäprofiili"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Opasta asti Päivitetään Näyttönimi, Käyttäjä Käsittele, ja Kanava Avatar Kuva",
    "summary": "Jokainen tekijä ja anime fani päällä KuroTube voi mukauta heidän kanava identiteetti asti rakenna distinct ja recognizable läsnäolo -ssa yhteisö.",
    "prerequisites": "Kirjautunut--ssa käyttäjä tili kanssa1:1JPG, PNG, tai WebP kuva varten avatar.",
    "notes": "Kanavatunnus muutokset ovat rajoitettu asti twice jokainen14päivät asti pidä kanavasi linkit consistent.",
    "steps": [
      {
        "title": "Avaa Kanavasi Sivu",
        "description": "Napauta Profiili välilehti -ssa alaosa navigointi palkki, sitten valitse Kanavasi.",
        "keywords": [
          "Profiili",
          "Kanavasi",
          "Identiteetti"
        ]
      },
      {
        "title": "Avaa Identiteetti Muokkaaminen Muodosta",
        "description": "Napauta Muokkaa Profiili alla kanavasi nimeä kortti asti avaa profiili editori.",
        "keywords": [
          "Muokkaa Profiili",
          "Muodosta"
        ]
      },
      {
        "title": "Päivitä Tiedot ja Lataa Uusi Avatar",
        "description": "Syötä uusi Näyttönimi ja ainutlaatuinen Kanavatunnus (@käyttäjänimi muoto). Napauta kamera kuvake päällä profiilisi kuva asti valitse uusi avatar alkaen sinun laite.",
        "keywords": [
          "Näyttönimi",
          "Kanavatunnus",
          "Avatar"
        ]
      },
      {
        "title": "Tallenna Sinun Muutokset",
        "description": "Arvioi sinun esittely teksti ja valittu kuva, sitten napauta Tallenna muutokset. Päivitykset käytä välittömästi poikki KuroTube.",
        "keywords": [
          "Tallenna muutokset",
          "KuroTube Verkko"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Salasanan palautus Procedure ja Handling Lukittu Tilit",
    "summary": "Jos sinä unohda salasanasi tai tilisi on temporarily lukittu varten turvallisuus, KuroTube tarjoaa salattu lähetä sähköpostia-perustuu self-palvelu palautus.",
    "prerequisites": "Käytä asti inbox sähköpostiosoite rekisteröity päällä sinun KuroTube tili.",
    "notes": "Jos palautus lähetä sähköpostia on ei -ssa sinun ensisijainen inbox, tarkista sinun Spam tai Promotions folder.",
    "steps": [
      {
        "title": "Avaa Tilin palautus",
        "description": "Päällä kirjaudu--ssa valintaikkuna, napauta Unohditko salasanan? linkitä beneath syöte kenttä.",
        "keywords": [
          "Unohditko salasanan?",
          "Tilin palautus"
        ]
      },
      {
        "title": "Lähetä Nollaa Linkitä Pyydä",
        "description": "Syötä sinun rekisteröity sähköpostiosoite ja napauta Lähetä Palautus Linkitä.",
        "keywords": [
          "Rekisteröity Lähetä sähköpostia",
          "Lähetä Palautus Linkitä"
        ]
      },
      {
        "title": "Vahvista Käyttäen Tietoturva Linkitä",
        "description": "Avaa sinun lähetä sähköpostia sovellus, paikanna virallinen viesti alkaen KuroTeam Tietoturva, ja napsauta vahvistuslinkki sisällä sen15-minuutti validity ikkuna.",
        "keywords": [
          "KuroTeam Tietoturva",
          "Vahvistuslinkki",
          "15-Minuutti Expiry"
        ]
      },
      {
        "title": "Luo Vahva Uusi salasana",
        "description": "Valitse uusi salasana kanssa vähintään8merkit combining isot kirjaimet letters, numerot, ja erityinen symbolit.",
        "keywords": [
          "Vahva salasana",
          "8Merkit",
          "Erityinen Symbolit"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Useita Tilit ja Vaihtaminen Tekijäkanava Profiilit",
    "summary": "Käyttäjät managing useita anime kanavat (tällainen kuin musiikki curation ja pelaaminen kanavat) voi vaihda profiilit seamlessly ilman repeatedly signing ulos ja takaisin -ssa.",
    "notes": "Ilmoitusasetukset ovat hallittu independently varten jokainen kanava profiili.",
    "steps": [
      {
        "title": "Avaa Tili Switcher",
        "description": "Avaa navigointi drawer, sitten napauta pieni arrow vieressä sinun ensisijainen profiili nimeä.",
        "keywords": [
          "Drawer",
          "Tili Switcher",
          "Ensisijainen Profiili"
        ]
      },
      {
        "title": "Valitse Tili tai Lisää Uusi Yksi",
        "description": "Napauta another tallennettu kanava profiili alkaen luettelo, tai napauta Lisää Tili asti linkitä additional tili.",
        "keywords": [
          "Lisää Tili",
          "Kanava Luettelo"
        ]
      },
      {
        "title": "Vahvista Istunto Vaihda",
        "description": "KuroTube välittömästi loads configuration, historia, ja käyttöoikeudet valittu kanava.",
        "keywords": [
          "Istunto Vaihda",
          "Käyttöoikeudet"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "Miten asti Vahvista Uusi Sähköpostiosoite Jälkeen Rekisteröityminen",
    "summary": "Vahvistetaan sinun lähetä sähköpostia lets sinä palauta tilisi, vastaanota tietoturva hälytykset, ja avaa lukitus täysi lataa ja kommentti ominaisuudet päällä KuroTube.",
    "notes": "Verification linkit pysy kelvollinen varten24tuntia ja voi olla resent alkaen Tiliasetukset.",
    "steps": [
      {
        "title": "Tarkista Sinun Rekisteröity Lähetä sähköpostia Inbox",
        "description": "Avaa inbox sinun rekisteröity lähetä sähköpostia ja katso varten virallinen KuroTube Lähetä sähköpostia Vahvistus viesti.",
        "keywords": [
          "Lähetä sähköpostia Verification",
          "Inbox"
        ]
      },
      {
        "title": "Napsauta Vahvista tai Syötä Koodi",
        "description": "Napauta Vahvista Nyt sisällä lähetä sähköpostia tai syötä6-digit vahvistus koodi -ssa sovellus verification valintaikkuna.",
        "keywords": [
          "Vahvistus Koodi",
          "Vahvista Nyt"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Säännöt varten Choosing Ainutlaatuinen @käyttäjänimi Käsittele ja Mukautettu Kanava Linkitä",
    "summary": "Kanava tunnukset anna katsojat löydä kanavasi suoraan kanssa @ prefix ja anna sinä puhdista mukautettu lyhyt URL-osoite.",
    "notes": "Aiemmin käytetty tunnukset ovat julkaistu jälkeen14-päivä cooldown jakso.",
    "steps": [
      {
        "title": "Avaa Käsittele Asetukset -ssa Muokkaa Profiili",
        "description": "Siirry asti Profiili > Muokkaa Profiili ja paikanna Kanavatunnus kenttä.",
        "keywords": [
          "Kanavatunnus",
          "Lyhyt URL-osoite"
        ]
      },
      {
        "title": "Käytä Järjestelmä-Sallittu Merkit",
        "description": "Käytä3asti30merkit kanssa lowercase letters, numerot, dots, underscores, tai hyphens ilman spaces.",
        "keywords": [
          "Sallittu Merkit",
          "Ainutlaatuinen Käyttäjänimi"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Ladataan ja Customizing Sinun Tekijäkanava Ylätunniste Banneri",
    "summary": "kanava banneri tarjoaa laaja visuaalinen branding klo yläosa kanavasi sivu poikki phones ja tablets.",
    "prerequisites": "Valmistele kuva vähintään 2048x1152 pixels kanssa tärkeä teksti centered -ssa turvallinen alue.",
    "steps": [
      {
        "title": "Avaa Hallitse Kanava",
        "description": "Siirry asti Kanavasi ja napauta Muokkaa Profiili tai pencil kuvake päällä banneri alue.",
        "keywords": [
          "Kanava Banneri",
          "Muokkaa Profiili"
        ]
      },
      {
        "title": "Valitse ja Rajaa Banneri Kuva",
        "description": "Poimi kuva alkaen sinun galleria, adjust rajaa joten core artwork fits mobiili viewports, ja napauta Tallenna.",
        "keywords": [
          "Rajaa Banneri",
          "Turvallinen Alue"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Lisääminen Esittely Kuvaukset, Julkaise Schedules, ja Sosiaalinen Media Linkit",
    "summary": "Filling ulos Tietoa osio auttaa uusi katsojat ymmärtä sinun anime sisältö keskity ja löydä sinun virallinen yhteisö linkit.",
    "steps": [
      {
        "title": "Avaa Tietoa Kenttä -ssa Muokkaa Profiili",
        "description": "Siirry asti Profiili > Muokkaa Profiili ja scroll asti Kanava Kuvaus.",
        "keywords": [
          "Kanava Esittely",
          "Tietoa Kanava"
        ]
      },
      {
        "title": "Lisää Virallinen Linkit ja Tallenna",
        "description": "Kirjoita kanavasi yhteenveto ja lisää ylös asti5vahvistettu ulkoinen linkit tällainen kuin X, Discord, tai sinun tekijä sivusto.",
        "keywords": [
          "Sosiaalinen Linkit",
          "Julkaise Aikatauluta"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Eligibility ja Applying varten Kanava Vahvistettu Merkki",
    "summary": "vahvistettu checkmark confirms authenticity virallinen studios, VTubers, anisong musicians, tai suositut tekijät päällä KuroTube.",
    "prerequisites": "Vähintään10,000aktiivinen tilaajat, täydellinen profiili, ja consistent alkuperäinen lataukset.",
    "steps": [
      {
        "title": "Tarkista Eligibility -ssa Tekijästudio",
        "description": "Avaa Profiili > Tekijästudio > Verification Tila asti tarkista automatic eligibility kriteerit.",
        "keywords": [
          "Vahvistettu Merkki",
          "Verification Tila"
        ]
      },
      {
        "title": "Lähetä Authenticity Arvioi Muodosta",
        "description": "Liitä brändi identiteetti proof tai virallinen portfolio linkit, ja odota5–7business päivät varten KuroTeam arvioi.",
        "keywords": [
          "Authenticity Arvioi",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Ominaisuus Differences Välillä Vierastila ja Rekisteröity Tilit",
    "summary": "Ymmärtä differences välillä selaaminen kuin Vieras ja signing -ssa kanssa virallinen tili joten sinä voi valitse mitä suits sinun tarvitsee.",
    "steps": [
      {
        "title": "Tarkista Vierastila Capabilities",
        "description": "-ssa Vierastila, sinä voi freely katso60FPSvideot, hae sisältö, ja pidä paikallinen historia päällä yksi laite.",
        "keywords": [
          "Vierastila",
          "Paikallinen Historia"
        ]
      },
      {
        "title": "Avaa lukitus Täysi Ominaisuudet tekijänä Signing -ssa",
        "description": "Kirjaudu sisään asti tilaa asti kanavat, julkaise Danmaku, käytä KuroCoin, ja synkronoi soittolistat asti pilvi.",
        "keywords": [
          "Virallinen Tili",
          "Pilvi Synkronoi"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Vierastila Historia ja Tallennettu Luettelot asti Uusi tili",
    "summary": "Kun sinä päivitä alkaen Vierastila asti virallinen tili, sinun viimeaikainen paikallinen katseluhistoria ja tallennettu luettelot yhdistä cleanly.",
    "steps": [
      {
        "title": "Kirjaudu sisään alkaen Aktiivinen Vieras Istunto",
        "description": "Avaa Drawer tai Profiili kun -ssa Vieras istunto, sitten napauta Kirjaudu sisään tai Rekisteröidy.",
        "keywords": [
          "Tiedot Migration",
          "Vieras Istunto"
        ]
      },
      {
        "title": "Hyväksy Merging Paikallinen Tiedot",
        "description": "Kun prompted, valitse Yhdistä Paikallinen Historia asti siirrä Katso myöhemmin ja laite historia asti tilisi.",
        "keywords": [
          "Yhdistä Historia",
          "Katso myöhemmin"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Vaihtaminen Sovellus Käyttöliittymä Kieli Välillä Indonesia ja Englanti",
    "summary": "KuroTube tukee instant elä kieli vaihtaminen poikki käyttöliittymä ilman restarting sovellus.",
    "steps": [
      {
        "title": "Avaa Näytä Asetukset",
        "description": "Avaa Asetukset alkaen sidebar tai profiili valikko, sitten valitse Näytä & Sovellus.",
        "keywords": [
          "Kieli Asetukset",
          "Näytä & Sovellus"
        ]
      },
      {
        "title": "Valitse Sinun Preferred Kieli",
        "description": "Valitse Englanti tai Bahasa Indonesia -ssa kieli selector. Kaikki navigointi tunnisteet ja valikot päivitä välittömästi.",
        "keywords": [
          "Bahasa Indonesia",
          "Englanti"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "Miten asti Pyydä Permanent Tili Poistaminen ja14-Päivä Grace Jakso",
    "summary": "Käyttäjät voi permanently poista heidän tili ja henkilökohtainen tiedot kanssa14-päivä grace jakso protecting vastaan accidental poistaminen.",
    "notes": "Aikana14-päivä grace jakso, sinä voi peruuta poistaminen anytime tekijänä signing takaisin -ssa.",
    "steps": [
      {
        "title": "Käytä Poistaminen Vaihtoehdot -ssa Asetukset",
        "description": "Siirry asti Asetukset > Tili & Tietoturva ja scroll asti Vaara Vyöhyke klo alaosa.",
        "keywords": [
          "Poista Tili",
          "Vaara Vyöhyke"
        ]
      },
      {
        "title": "Vahvista Poistaminen Aikatauluta",
        "description": "Napauta Pyydä Tili Poistaminen ja täydellinen verification. tili enters14-päivä pidä ennen permanent removal.",
        "keywords": [
          "14-Päivä Grace Jakso",
          "Permanent Poistaminen"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Canceling Tili Poistaminen Pyydä Ennen Deadline",
    "summary": "Jos sinä muuta sinun mind jälkeen scheduling tili closure, sinä voi palauta tilisi -ssa yksi napauta.",
    "steps": [
      {
        "title": "Kirjaudu Takaisin Sisään Aikataulutettu Tili",
        "description": "Kirjaudu sisään käyttäen sinun lähetä sähköpostia ja salasana ennen aikataulutettu poistaminen päivämäärä.",
        "keywords": [
          "Peruuta Tili Poistaminen",
          "Reactivation"
        ]
      },
      {
        "title": "Napauta Peruuta Poistaminen",
        "description": "Avaa Asetukset > Tili & Tietoturva ja napauta Peruuta Tili Poistaminen asti palauta täysi palvelut.",
        "keywords": [
          "Tilin palautus",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Lataaminen Kopioi Sinun Henkilökohtainen Tiedot ja Toiminta Arkisto",
    "summary": "Tiedot vie lets sinä takaisin ylös katseluhistoria, kommentit, ja video metatiedot -ssa JSON tai CSV muoto.",
    "steps": [
      {
        "title": "Avaa Tietosuoja & Tiedot Asetukset",
        "description": "Siirry asti Asetukset > Tietosuoja & Tiedot ja valitse Vie Minun Tiedot.",
        "keywords": [
          "Vie Tiedot",
          "Henkilökohtainen Arkisto"
        ]
      },
      {
        "title": "Valitse Luokat ja Lataa Tiedosto",
        "description": "Tarkista tiedot luokat asti sisällytä ja napauta Luo Arkisto. lataa linkitä on lähetetty asti sinun vahvistettu lähetä sähköpostia.",
        "keywords": [
          "JSON",
          "CSV",
          "Lataa Arkisto"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking ja Muuttaminen Ensisijainen Sähköpostiosoite päällä KuroTube",
    "summary": "Päivitetään sinun ensisijainen lähetä sähköpostia ensures tietoturva hälytykset ja ilmoitukset pidä arriving jos sinun vanha inbox on retired.",
    "steps": [
      {
        "title": "Siirry asti Tili & Tietoturva Asetukset",
        "description": "Avaa Asetukset ja valitse Rekisteröity Lähetä sähköpostia klo yläosa Tili & Tietoturva välilehti.",
        "keywords": [
          "Muuta Lähetä sähköpostia",
          "Ensisijainen Lähetä sähköpostia"
        ]
      },
      {
        "title": "Vahvista Ownership Vanha ja Uusi Sähköpostit",
        "description": "Vahvista kautta OTP lähetetty asti sinun vanha lähetä sähköpostia, sitten napsauta activation linkitä -ssa sinun uusi inbox.",
        "keywords": [
          "Vahvista Uusi Lähetä sähköpostia",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Profiili Verkossa Tila ja Yhteisö Availability",
    "summary": "Sinä voi hallitse onko green verkossa indicator dot päällä sinun avatar on näkyvä asti tekijät ja ystävät.",
    "steps": [
      {
        "title": "Avaa Profiili Tietosuoja-asetukset",
        "description": "Siirry asti Profiili > Asetukset > Tietosuoja & Tiedot.",
        "keywords": [
          "Verkossa Tila",
          "Profiili Tietosuoja"
        ]
      },
      {
        "title": "Kytkin Läsnäolo Indicator Päällä tai Pois päältä",
        "description": "Vaihda Näytä Verkossa Tila päällä tai pois päältä perustuu päällä sinun tietosuoja asetus.",
        "keywords": [
          "Green Dot",
          "Tietosuoja"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Synkronoidaan Profiili ja Asetukset Poikki Soita ja Tablet",
    "summary": "Soittolistat, toisto edisty, ja näytä asetukset automaattisesti synkronoi kun sinä kirjaudu sisään päällä another laite.",
    "steps": [
      {
        "title": "Käytä Sama Google tai Lähetä sähköpostia Tili",
        "description": "Vahvista molemmat laitteet ovat kirjautunut sisään identical KuroTube tili Tunnus.",
        "keywords": [
          "Synkronoi",
          "Multi-Laite"
        ]
      },
      {
        "title": "Vedä Down asti Päivitä Tiedot",
        "description": "Vedä down asti päivitä päällä Profiili tai Etusivu asti välittömästi lataa sinun uusimmat katso edisty.",
        "keywords": [
          "Vedä asti Päivitä",
          "Katso Edisty"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Muuttaminen Tilisi Salasana Periodically -ssa Tietoturva Asetukset",
    "summary": "Päivitetään salasanasi regularly auttaa suojaa tekijä tilit vastaan credential leaks päällä kolmas-party palvelut.",
    "steps": [
      {
        "title": "Avaa Muuta Salasana Muodosta",
        "description": "Siirry asti Asetukset > Tili & Tietoturva ja löydä Muuta Salasana paneeli.",
        "keywords": [
          "Muuta Salasana",
          "Tili Tietoturva"
        ]
      },
      {
        "title": "Syötä Nykyinen ja Uusi Salasanat",
        "description": "Syötä sinun nykyinen salasana, kirjoita uusi salasana vähintään8merkit ja vahvista se, sitten napauta Tallenna.",
        "keywords": [
          "Nykyinen Salasana",
          "Uusi salasana"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Configuring Julkinen Profiili Kortit päällä Kanavasi Sivu",
    "summary": "Sinun julkinen profiili kortti displays tilaaja laske, yhteensä videot, ja lyhyt yhteenveto näkyvä asti visitors.",
    "steps": [
      {
        "title": "Esikatselu Sinun Julkinen Kanava",
        "description": "Avaa Profiili ja napauta Näytä Kanava asti tarkasta miten visitors näe kanavasi.",
        "keywords": [
          "Näytä Kanava",
          "Profiili Kortti"
        ]
      },
      {
        "title": "Adjust Asettelu ja Visibility",
        "description": "Käytä tietosuoja toggles asti päätä onko sinun tilaukset luettelo ja tykätyt videot näy päällä julkinen välilehdet.",
        "keywords": [
          "Julkinen Välilehdet",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Lisääminen Varmuuskopioi Soita Numero varten Emergency Palautus",
    "summary": "aktiivinen mobiili soita numero serves kuin nopea fallback jos sinä menetä käytä asti sinun ensisijainen lähetä sähköpostia inbox.",
    "steps": [
      {
        "title": "Avaa Tili Tietoturva Asetukset",
        "description": "Siirry asti Asetukset > Tili & Tietoturva ja valitse Palautus Soita.",
        "keywords": [
          "Soita Numero",
          "Emergency Palautus"
        ]
      },
      {
        "title": "Vahvista6-Digit SMS Koodi",
        "description": "Syötä sinun soita numero kanssa maa koodi (e.g. +62) ja lähetä6-digit SMS koodi.",
        "keywords": [
          "SMS Koodi",
          "Maa Koodi"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Väliaikainen Tili Suspension Huomautukset",
    "summary": "Ymmärtä väliaikainen suspension syyt ja miten asti lähetä virallinen appeal jos rajoitus oli laukaistu mistakenly.",
    "steps": [
      {
        "title": "Lue Huomaa Syy",
        "description": "Arvioi rajoitus tiedot lähetetty asti sinun rekisteröity lähetä sähköpostia tai näytetty -ssa kirjaudu--ssa banneri.",
        "keywords": [
          "Tili Keskeytetty",
          "Käytäntö Violation"
        ]
      },
      {
        "title": "Lähetä Appeal kautta Tuki Muodosta",
        "description": "Napauta Lähetä Appeal ja selvästi selitä context joten moderators voi arvioi tilisi tila.",
        "keywords": [
          "Lähetä Appeal",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Asettaminen Aika Vyöhyke Asetukset ja Ensi-ilta Päivämäärä Muodot",
    "summary": "Aika vyöhyke asetukset varmista anime Ensi-ilta countdowns ja uusi jakso julkaise schedules heijasta sinun paikallinen aika accurately.",
    "steps": [
      {
        "title": "Avaa Näytä & Sovellus Asetukset",
        "description": "Siirry asti Asetukset > Näytä & Sovellus ja paikanna Aika Vyöhyke.",
        "keywords": [
          "Aika Vyöhyke",
          "Paikallinen Aika"
        ]
      },
      {
        "title": "Ota käyttöön Automatic Laite Detection",
        "description": "Valitse Seuraa Järjestelmä Aika Vyöhyke tai manually valitse vyöhyke tällainen kuin Asia/Jakarta (GMT+7).",
        "keywords": [
          "GMT+7",
          "Ensi-ilta Aikatauluta"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Managing Business, VTuber Agency, ja Musiikki Merkitse Brändi Tilit",
    "summary": "Brändi tilit salli useita managers asti käytä virallinen kanava ilman jakaminen ensisijainen omistaja salasana.",
    "steps": [
      {
        "title": "Muunna asti Brändi Kanava -ssa Studio",
        "description": "Avaa Tekijästudio > Kanava Asetukset > Tiimi Käyttöoikeudet.",
        "keywords": [
          "Brändi Tili",
          "VTuber Agency"
        ]
      },
      {
        "title": "Kutsu Luotettu Managers tai Editors",
        "description": "Syötä tiimi jäsen sähköpostit ja määritä heitä roolit kuin Hallinnoija, Editori, tai Analytiikka Katsoja.",
        "keywords": [
          "Tiimi Roolit",
          "Kanava Editori"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Troubleshooting Google Yksi-Napauta Kirjaudu--ssa Failures päällä Android",
    "summary": "Jos Google kirjaudu--ssa kehota fails asti näy tai lataa tilisi, seuraa nämä Credential Hallinnoija troubleshooting vaiheet.",
    "steps": [
      {
        "title": "Varmista Google Toista Palvelut Ovat Asennettu ja Aktiivinen",
        "description": "Tarkista varten Google Toista Palvelut päivitykset päällä sinun Android laite ja vahvista vähintään yksi Google tili on kirjautunut -ssa.",
        "keywords": [
          "Google Toista Palvelut",
          "Yksi-Napauta"
        ]
      },
      {
        "title": "Käytä Vaihtoehto Lähetä sähköpostia Kirjaudu--ssa",
        "description": "Jos ongelmat pysy päällä non-GMS laitteet, käytä Kirjaudu sisään kanssa Lähetä sähköpostia & Salasana päällä kirjautuminen näyttö.",
        "keywords": [
          "Vaihtoehto Kirjautuminen",
          "Lähetä sähköpostia Salasana"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Signing Ulos Safely päällä Jaettu Laitteet",
    "summary": "Aina kirjaudu ulos jälkeen käyttäen borrowed soita tai tablet joten sinun katseluhistoria ja KuroCoin saldo pysy suojattu.",
    "steps": [
      {
        "title": "Avaa Tili Valikko -ssa Yläosa-Oikea Kulma",
        "description": "Napauta profiilisi avatar -ssa ylätunniste tai avaa Profiili välilehti -ssa alaosa navigointi palkki.",
        "keywords": [
          "Kirjaudu ulos",
          "Jaettu Laite"
        ]
      },
      {
        "title": "Valitse Kirjaudu ulos ja Tyhjennä Istunto Välimuisti",
        "description": "Napauta Kirjaudu ulos. sovellus clears sinun aktiivinen istunto tunnus ja safely returns asti Vierastila.",
        "keywords": [
          "Kirjaudu ulos",
          "Istunto Tunnus"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Opasta asti Katselu60FPSUltra HD Anime ja Tarkkuus Asetukset",
    "summary": "KuroTube on rakennettu asti toista anime ja toiminta animaatio klo natiivi60FPSkorkea kehys rates, delivering noticeably smoother taistele choreography ja visuaalinen tehosteet kuin vakio players.",
    "prerequisites": "Vähimmäis internet-yhteys nopeus10Mbps varten 1080p60FPSja25Mbps varten4KUHD.",
    "notes": "Jos sinun internet nopeus fluctuates, KuroTube intelligently enables adaptive bitrate suoratoisto asti pidä toisto smooth.",
    "steps": [
      {
        "title": "Avaa Videosoitin Asetukset",
        "description": "Kun video on toistetaan, napauta näyttö asti paljasta soitin hallintanapit, sitten napauta Gear (Asetukset) kuvake -ssa yläosa-oikea kulma.",
        "keywords": [
          "Soitin Hallintanapit",
          "Gear Kuvake",
          "Asetukset"
        ]
      },
      {
        "title": "Valitse Videon laatu Valikko",
        "description": "-ssa pop-ylös valikko, valitse Videon laatu. Sinä näe luettelo käytettävissä resolutions labeled kanssa60FPS.",
        "keywords": [
          "Videon laatu",
          "60FPSTarkkuus",
          "1080p60"
        ]
      },
      {
        "title": "Käytä Preferred Tarkkuus",
        "description": "Valitse 1080p60FPStai4K60FPS. soitin transitions seamlessly ilman interrupting ääni toisto.",
        "keywords": [
          "1080p60FPS",
          "4K60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "Miten asti Käytä Kuva--ssa-Kuva (PiP) ja Mini Soitin",
    "summary": "Kuva--ssa-Kuva (PiP) lets sinä katso anime jaksot -ssa floating mini ikkuna kun käyttäen muu apps tai selaaminen KuroTube.",
    "prerequisites": "Kuva--ssa-Kuva (PiP) käyttöoikeus on käytössä -ssa sinun Android laite järjestelmä asetukset.",
    "notes": "Asti sulje PiP ikkuna, yksinkertaisesti vedä se onto dismiss X klo alaosa sinun näyttö.",
    "steps": [
      {
        "title": "Toista Video -ssa Vakio tai Koko näyttö Näytä",
        "description": "Aloita toistetaan sinun valittu anime video, sitten napauta näyttö asti näytä soitin hallitse palkki.",
        "keywords": [
          "Hallitse Palkki",
          "Anime Video"
        ]
      },
      {
        "title": "Napauta Kuva--ssa-Kuva Kuvake",
        "description": "Napauta PiP (dual-näyttö) painike -ssa alaosa soitin hallintanapit, tai paina sinun Android Etusivu painike/gesture kun toisto on aktiivinen.",
        "keywords": [
          "PiP Kuvake",
          "Dual Näyttö",
          "Etusivu Painike"
        ]
      },
      {
        "title": "Siirrä ja Resize Mini Ikkuna",
        "description": "Vedä floating ikkuna asti mikä tahansa kulma sinun näyttö tai resize se käyttäen two-finger pinch-asti-zoomaa gesture.",
        "keywords": [
          "Floating Ikkuna",
          "Pinch-asti-zoomaa"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Theater Tila ja Näyttö Automaattinen-Rotation Asetukset",
    "summary": "Theater Tila tarjoaa cinematic katselu kehys tekijänä widening soitin poikki viewport ilman hiding kommentit tai kuvaukset.",
    "notes": "Sinä voi lukitse näyttö orientation asti estä accidental rotation käyttäen Rotation Lukitse kytkin -ssa nopea soitin valikko.",
    "steps": [
      {
        "title": "Avaa Video Näytä Hallintanapit",
        "description": "Napauta toistetaan video näyttö ja paikanna Theater Tila kuvake päällä oikea sivu hallitse palkki.",
        "keywords": [
          "Theater Tila",
          "Video Hallintanapit"
        ]
      },
      {
        "title": "Vaihda asti Cinematic Koko näyttö Orientation",
        "description": "Napauta Koko näyttö painike tai kierrä sinun soita sisään landscape orientation jos järjestelmä Automaattinen-Kierrä on käytössä.",
        "keywords": [
          "Koko näyttö",
          "Automaattinen-Kierrä",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Configuring Tekstitykset, Ajoitus Synkronoi, ja Teksti Styling",
    "summary": "KuroTube tukee virallinen ja yhteisö multi-kieli tekstitykset kanssa crisp, customizable typografia tailored varten smartphone näytöt.",
    "notes": "Jos tekstitykset lag takana hahmo dialogue tekijänä muutama milliseconds, käytä Tekstitys Synkronoi slider -ssa edistynyt valikko.",
    "steps": [
      {
        "title": "Käännä Päällä Tekstitykset",
        "description": "Napauta Tekstitys kuvake päällä soitin palkki asti ota käyttöön tekstitykset välittömästi.",
        "keywords": [
          "Tekstitys Kuvake",
          "Tekstitykset",
          "Tekstitykset"
        ]
      },
      {
        "title": "Valitse Käytettävissä Kieli",
        "description": "Valitse sinun preferred kieli, tällainen kuin Bahasa Indonesia tai Englanti, alkaen tekstitys kieli luettelo.",
        "keywords": [
          "Indonesia",
          "Englanti",
          "Virallinen Tekstitykset"
        ]
      },
      {
        "title": "Adjust Teksti Koko ja Tausta Kontrasti",
        "description": "Siirry asti Soitin Asetukset > Tekstitys Tyyli asti adjust fontti koko (Pieni, Medium, Suuri) ja pudota-varjo kontrasti.",
        "keywords": [
          "Tekstitys Tyyli",
          "Fontti Koko",
          "Pudota Varjo"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Ääni Tracks (Alkuperäinen Seiyuu vastaan. Indonesia Dub)",
    "summary": "Valittu anime otsikot päällä KuroTube sisällytä multi-seuraa ääni, allowing sinä asti vaihda välillä alkuperäinen Japani ääni acting ja virallinen Indonesia dubbing.",
    "notes": "Dual ääni availability depends päällä licensing ehdot jokainen anime distributor päällä alusta.",
    "steps": [
      {
        "title": "Avaa Ääni Seuraa Valikko",
        "description": "Napauta Gear kuvake päällä soitin hallintanapit ja valitse Ääni Seuraa.",
        "keywords": [
          "Gear Kuvake",
          "Ääni Seuraa"
        ]
      },
      {
        "title": "Valitse Hahmo Ääni Kieli",
        "description": "Valitse Japani (Alkuperäinen) tai Indonesia (Dub). Ääni switches instantly ilman restarting toisto alkaen beginning.",
        "keywords": [
          "Japani Ääni",
          "Dubbing",
          "Alkuperäinen Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Tallennetaan Mobiilidata ja Optimizing Verkko Käyttö",
    "summary": "Asti vähennä mobiilidata käyttö kun traveling tai päällä metered networks, KuroTube tarjoukset älykäs Tiedot Saver tila.",
    "notes": "Kerran sinun laite reconnects asti Wi-Fi, videon laatu automaattisesti returns asti sinun highest asetus.",
    "steps": [
      {
        "title": "Avaa Sovellus Asetukset",
        "description": "Avaa Asetukset alkaen navigointi sidebar tai profiilisi kuvake.",
        "keywords": [
          "Asetukset",
          "Tiedot Saver"
        ]
      },
      {
        "title": "Ota käyttöön Tiedot Saver Tila",
        "description": "Käännä päällä Tiedot Saver kytkin. Tämä automaattisesti caps suoratoisto tarkkuus klo 480p whenever cellular verkko on havaittu.",
        "keywords": [
          "Tiedot Saver",
          "480p Cap",
          "Cellular Verkko"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "Miten asti Lataa Videot ja Katso Offline",
    "summary": "Sinä voi tallenna anime videot sisään paikallinen sovellus tallennustila asti katso anytime päällä flights tai -ssa areas ilman mobiili reception.",
    "prerequisites": "Vähintään500MB maksuton internal tallennustila tila päällä sinun laite.",
    "notes": "Ladattu videot ovat järjestelmä-salattu ja tallennettu securely sisällä KuroTube's internal sovellus directory.",
    "steps": [
      {
        "title": "Valitse Video asti Lataa",
        "description": "Avaa katso sivu anime video sinä halua asti tallenna locally.",
        "keywords": [
          "Paikallinen Tallennustila",
          "Lataa Video"
        ]
      },
      {
        "title": "Napauta Lataa Painike",
        "description": "-ssa toiminta palkki beneath videon otsikko, napauta Lataa (Offline). Valitse sinun preferred lataa laatu (Vakio 480p tai HD 720p).",
        "keywords": [
          "Lataa",
          "Offline Tallenna",
          "Lataa Laatu"
        ]
      },
      {
        "title": "Käytä Tallennettu Videot -ssa Offline Kirjasto",
        "description": "Kerran tallennettu, videot voi olla toistettu anytime alkaen Offline Lataukset -ssa Profiili välilehti kanssa nolla mobiilidata pakollinen.",
        "keywords": [
          "Offline Lataukset",
          "Nolla Tiedot"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Muuttaminen Video Toistonopeus alkaen0.25x asti2.0x",
    "summary": "Adjust toistonopeus asti rikko down sakuga animaatio kehykset -ssa hidas liike tai nopeus läpi jakso recaps.",
    "steps": [
      {
        "title": "Avaa Toistonopeus Valikko",
        "description": "Napauta Gear kuvake -ssa soitin ja valitse Toistonopeus.",
        "keywords": [
          "Toistonopeus",
          "Hidas Liike"
        ]
      },
      {
        "title": "Valitse Desired Nopeus Multiplier",
        "description": "Poimi0.25x,0.5x,1.0x (Normaali),1.25x,1.5x, tai2.0x. Ääni pitch on automaattisesti preserved joten voices pysy natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "Käyttäen Kaksinkertainen-Napauta Gestures asti Nopea-Välitä eteenpäin ja Rewind",
    "summary": "Ohita scenes tai replay avain dialogue lines instantly ilman manually dragging edisty palkki.",
    "steps": [
      {
        "title": "Kaksinkertainen-Napauta Oikea tai Poistui Sivu",
        "description": "Kaksinkertainen-napauta oikea sivu soitin asti ohita välitä eteenpäin10sekuntia, tai poistui sivu asti rewind10sekuntia.",
        "keywords": [
          "Kaksinkertainen Napauta",
          "Etsi 10s"
        ]
      },
      {
        "title": "Mukauta Etsi Astu Kesto",
        "description": "Sinä voi mukauta hyppää interval (5,10,15, tai30sekuntia) sisällä Soitin Asetukset.",
        "keywords": [
          "Etsi Interval",
          "Soitin Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Näyttö Kirkkaus ja Äänenvoimakkuus kanssa Swipe Gestures",
    "summary": "-ssa koko näyttö tila, vertical swipes päällä joko sivu adjust kirkkaus ja ääni äänenvoimakkuus ilman avaaminen järjestelmä panels.",
    "steps": [
      {
        "title": "Swipe Poistui Sivu varten Kirkkaus",
        "description": "-ssa koko näyttö tila, swipe ylös tai down päällä poistui puoli näyttö asti adjust näytä kirkkaus.",
        "keywords": [
          "Näyttö Kirkkaus",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Swipe Oikea Sivu varten Media Äänenvoimakkuus",
        "description": "Swipe ylös tai down päällä oikea puoli näyttö asti nosta tai laske Android media äänenvoimakkuus smoothly.",
        "keywords": [
          "Media Äänenvoimakkuus",
          "Ääni Synkronoi"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Ohita Intro ja Ohita Outro Painikkeet",
    "summary": "Aikana multi-jakso marathons, automatic Ohita Intro painike jumps sinä straight sisään pää tarina.",
    "steps": [
      {
        "title": "Ota käyttöön Intro Markers -ssa Soitin Asetukset",
        "description": "Siirry asti Asetukset > Toisto ja ota käyttöön Näytä Ohita Intro & Outro Painikkeet.",
        "keywords": [
          "Ohita Intro",
          "Outro",
          "Binge Katso"
        ]
      },
      {
        "title": "Napauta Ohita Kun Avaaminen Teema Alkaa",
        "description": "floating Ohita Intro painike appears varten8sekuntia klo beginning avaaminen sequence.",
        "keywords": [
          "Ohita Painike",
          "Avaaminen Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Video Luvut ja Segment Timestamps",
    "summary": "Pitkä-muodosta videot tällainen kuin anime arvostelut tai OST compilations ominaisuus luku markers joten sinä voi hyppää straight asti tietty segments.",
    "steps": [
      {
        "title": "Näytä Segments päällä Edisty Palkki",
        "description": "Huomaa divider ticks along edisty palkki beneath soitin marking boundaries välillä luvut.",
        "keywords": [
          "Video Luvut",
          "Edisty Segments"
        ]
      },
      {
        "title": "Avaa Täysi Luku Luettelo",
        "description": "Napauta luku merkitse vieressä timer asti näytä täydellinen luku luettelo kanssa esikatselu pikkukuvat.",
        "keywords": [
          "Luku Luettelo",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Enabling Automaattinen Loop Tila varten Musiikki Videot",
    "summary": "Kuuntele asti sinun suosikki anime avaaminen, OST, tai remix päällä continuous toista tekijänä enabling Loop tila.",
    "steps": [
      {
        "title": "Avaa Soitin Additional Vaihtoehdot",
        "description": "Napauta Gear kuvake kun toistetaan musiikki video tai mikä tahansa leike.",
        "keywords": [
          "Loop Video",
          "Toista Toisto"
        ]
      },
      {
        "title": "Käännä Päällä Loop Kytkin",
        "description": "Käännä päällä Loop. video seamlessly käynnistä uudelleen alkaen0:00kuin pian kuin se finishes.",
        "keywords": [
          "Anime Musiikki",
          "Toista"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Configuring Seuraava-Jakso Automaattinen toisto",
    "summary": "Automaattinen toisto automaattisesti queues ja plays seuraava jakso tai liittyvä video jälkeen5-toinen countdown klo lopeta.",
    "steps": [
      {
        "title": "Paikanna Automaattinen toisto Kytkin Yllä Soitin",
        "description": "-ssa yläosa soitin overlay tai yllä Seuraavaksi luettelo, paikanna Automaattinen toisto kytkin vaihda.",
        "keywords": [
          "Automaattinen toisto",
          "Seuraava Jakso"
        ]
      },
      {
        "title": "Kytkin Päällä tai Pois päältä kuin Desired",
        "description": "Kytkin se päällä varten continuous toisto, tai käännä se pois päältä jos sinä halua toisto asti pysäytä jälkeen yksittäinen video.",
        "keywords": [
          "Automaattinen toisto Vaihda",
          "Automaattinen Pysäytä"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "Käyttäen Näyttö Lukitse asti Estä Accidental Touches",
    "summary": "Koske lukitse disables kaikki soitin painikkeet ja gestures kun sinä pidä sinun soita comfortably.",
    "steps": [
      {
        "title": "Napauta Lukitse Kuvake -ssa Koko näyttö",
        "description": "Syötä koko näyttö tila ja napauta Padlock (Näyttö Lukitse) kuvake päällä alaosa hallitse palkki.",
        "keywords": [
          "Näyttö Lukitse",
          "Koske Lukitse"
        ]
      },
      {
        "title": "Avaa lukitus kanssa Napauta ja Pidä",
        "description": "Asti palauta soitin hallintanapit, napauta näyttö kerran ja paina ja pidä Avaa lukitus painike varten1toinen.",
        "keywords": [
          "Avaa lukitus",
          "Accidental Koske Suoja"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Toistetaan Video Ääni -ssa Tausta kanssa Näyttö Pois päältä",
    "summary": "Pidä kuuntelu asti otaku podcasts, anisong tracks, ja anime discussions -ssa tausta jopa kun vaihtaminen apps tai locking sinun näyttö.",
    "steps": [
      {
        "title": "Ota käyttöön Tausta Toista",
        "description": "Siirry asti Asetukset > Toisto ja ota käyttöön Toista Ääni -ssa Tausta.",
        "keywords": [
          "Tausta Toista",
          "Näyttö Pois päältä"
        ]
      },
      {
        "title": "Hallitse kautta Android Media Ilmoitus",
        "description": "Kun sovellus on minimized, keskeytä tai ohita tracks suoraan alkaen Android media ilmoitus shade.",
        "keywords": [
          "Media Ilmoitus",
          "Anisong Ääni"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Managing Seuraavaksi Jonota Ilman Interrupting Toisto",
    "summary": "Rakenna sequential jonota videot varten sinun katselu istunto kun nykyinen video pitää toistetaan smoothly.",
    "steps": [
      {
        "title": "Napauta Three-Dot Valikko päällä Suositellut Video",
        "description": "Kun selaaminen ehdotettu videot alla soitin, napauta three-dot valikko päällä mikä tahansa video kortti.",
        "keywords": [
          "Toista Jonota",
          "Seuraavaksi"
        ]
      },
      {
        "title": "Valitse Lisää asti Jonota",
        "description": "Poimi Lisää asti Jonota asti append asti lopeta, tai Toista Vieressä aseta se välittömästi seuraava -ssa line.",
        "keywords": [
          "Toista Seuraava",
          "Hallitse Jonota"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Video asti Täytä Koko Soita Näyttö (Zoomaa-asti-Täytä)",
    "summary": "Poista black pillarbox bars päällä tall smartphone displays (20:9tai21:9) kanssa outward pinch gesture.",
    "steps": [
      {
        "title": "Syötä Täysi Landscape Tila",
        "description": "Syötä koko näyttö tila ensimmäinen joten täysi näytä canvas on aktiivinen.",
        "keywords": [
          "Zoomaa asti Täytä",
          "20:9Kuvasuhde Ratio"
        ]
      },
      {
        "title": "Suorita Two-Finger Pinch Ulos",
        "description": "Levitä two fingers poikki video asti laajenna asti bezel edges, ja pinch inward asti revert asti natiivi16:9.",
        "keywords": [
          "Pinch Zoomaa",
          "Alkuperäinen Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Katselu HDR Videot ja Korkea Dynamic Alue Asetukset",
    "summary": "Päällä moderni OLED näytöt, HDR-tagged videot toimita richer värit ja luminous kontrasti aikana anime battle tehosteet.",
    "prerequisites": "Laite ominaisuudet HDR10-capable tai OLED näytä paneeli.",
    "steps": [
      {
        "title": "Tarkista HDR Merkki -ssa Laatu Valikko",
        "description": "Napauta Gear Kuvake > Videon laatu ja poimi tarkkuus displaying HDR merkki (e.g., 1080p60 HDR).",
        "keywords": [
          "HDR10",
          "OLED Näytä"
        ]
      },
      {
        "title": "Salli Automatic Peak Kirkkaus",
        "description": "soitin automaattisesti boosts väliaikainen peak kirkkaus joten tumma-scene tiedot pysy tyhjennä.",
        "keywords": [
          "Peak Kirkkaus",
          "Kontrasti"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Videot asti TV kautta Chromecast & Cast",
    "summary": "Nauti anime päällä sinun Älykäs TV kanssa perhe käyttäen wireless casting yli sama Wi-Fi verkko.",
    "prerequisites": "Molemmat sinun soita ja Älykäs TV ovat yhdistetty asti sama Wi-Fi verkko.",
    "steps": [
      {
        "title": "Napauta Cast Kuvake -ssa Soitin Kulma",
        "description": "Napauta videosoitin ja paina näyttö-kanssa-Wi-Fi (Cast) kuvake klo yläosa.",
        "keywords": [
          "Chromecast",
          "Älykäs TV"
        ]
      },
      {
        "title": "Valitse Kohdista Laite",
        "description": "Valitse sinun Älykäs TV tai Chromecast alkaen luettelo. Sinun soita sitten acts kuin toisto etä.",
        "keywords": [
          "Etä Hallitse",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Tekninen Soitin Diagnostics (Stats varten Nerds)",
    "summary": "Valvo todellinen-aika telemetry tällainen kuin aktiivinen tarkkuus, dropped kehykset, video codec, ja verkko buffer terveys.",
    "steps": [
      {
        "title": "Ota käyttöön Diagnostics -ssa Asetukset",
        "description": "Siirry asti Asetukset > Toisto > Stats varten Nerds ja käännä kytkin päällä.",
        "keywords": [
          "Stats varten Nerds",
          "Dropped Kehykset"
        ]
      },
      {
        "title": "Avaa Stats Overlay Aikana Toisto",
        "description": "Napauta three-dot valikko päällä soitin ja valitse Näytä Stats varten Nerds asti valvo bitrate ja verkko terveys.",
        "keywords": [
          "AV1 Codec",
          "Verkko Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Enabling Cinematic Ambient Tila Noin Soitin",
    "summary": "Ambient Tila casts subtle glow beneath video kehys tuo dynamically osumat anime scene's väri palette.",
    "steps": [
      {
        "title": "Avaa Soitin Näytä Asetukset",
        "description": "Kun katselu -ssa vakio pysty näytä, napauta Gear kuvake päällä soitin hallintanapit.",
        "keywords": [
          "Ambient Tila",
          "Väri Palette"
        ]
      },
      {
        "title": "Käännä Päällä Ambient Tila",
        "description": "Ota käyttöön Ambient Tila asti soften transition välillä video kehys ja tumma OLED tausta.",
        "keywords": [
          "Tumma Tausta",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "Käyttäen Pikkukuva Previews Kun Scrubbing Aikajana",
    "summary": "Näe elä kehys pikkukuvat oikea yllä sinun finger kun dragging aikajana asti paikanna tarkka scene sinä halua.",
    "steps": [
      {
        "title": "Koske ja Pidä Scrubber Thumb",
        "description": "Aseta sinun finger päällä toisto scrubber dot ja liu'uta gently poistui tai oikea.",
        "keywords": [
          "Aikajana Scrubbing",
          "Scene Esikatselu"
        ]
      },
      {
        "title": "Liu'uta Upward varten Hyvä Precision Seeking",
        "description": "Vedä sinun finger slightly upward kun scrubbing asti zoomaa sisään yksittäinen-toinen seeking precision.",
        "keywords": [
          "Hyvä Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Toistetaan Korkea-Tarkkuus Ääni varten Concerts & Musiikki Videot",
    "summary": "Videot tagged Musiikki / MV toimita korkea-bitrate ääni striimit asti säilytä soitin clarity ja vocal nuance.",
    "steps": [
      {
        "title": "Valitse HD Videon laatu tai Higher",
        "description": "Tee varma Tiedot Saver tila tai matala 240p tarkkuus on ei aktiivinen.",
        "keywords": [
          "Hi-Res Ääni",
          "Anime MV"
        ]
      },
      {
        "title": "Ota käyttöön Korkea-Laatu Ääni Priority -ssa Asetukset",
        "description": "Alla Asetukset > Toisto, ota käyttöön Korkea-Laatu Ääni Priority varten täysi-bitrate Opus/AAC suoratoisto.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Enabling Vakaa Äänenvoimakkuus asti Estä Sudden Loudness Jumps",
    "summary": "Balances äänenvoimakkuus tasot välillä hiljainen dialogue scenes ja explosive toiminta sequences varten comfortable earphone kuuntelu.",
    "steps": [
      {
        "title": "Avaa Videosoitin Asetukset",
        "description": "Napauta Gear kuvake päällä toistetaan video ja paikanna Additional Asetukset.",
        "keywords": [
          "Vakaa Äänenvoimakkuus",
          "Ääni Normalization"
        ]
      },
      {
        "title": "Käännä Päällä Vakaa Äänenvoimakkuus",
        "description": "Käännä päällä Vakaa Äänenvoimakkuus joten dynamic alue differences ovat leveled automaattisesti -ssa todellinen aika.",
        "keywords": [
          "Dynamic Alue",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Asettaminen Nuku Timer varten Myöhässä-Yö Katselu",
    "summary": "Aikatauluta automatic toisto keskeytä joten videot don't pidä käynnissä overnight jos sinä kaadu asleep.",
    "steps": [
      {
        "title": "Avaa Nuku Timer Valikko",
        "description": "Napauta Gear kuvake -ssa soitin ja valitse Nuku Timer.",
        "keywords": [
          "Nuku Timer",
          "Automaattinen Keskeytä"
        ]
      },
      {
        "title": "Valitse Countdown Kesto",
        "description": "Valitse15minuuttia,30minuuttia,60minuuttia, tai Lopeta Video. Toisto pauses automaattisesti kun timer vanhenee.",
        "keywords": [
          "Countdown",
          "Lopeta Video"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Configuring Automatic Etusivu Syötä Video Previews (Inline Esikatselu)",
    "summary": "Kuin sinä scroll läpi Etusivu syötä, kortit voi silently toista moving esikatselu kanssa tekstitykset joten sinä voi näyte sisältö ennen avaaminen.",
    "steps": [
      {
        "title": "Avaa Etusivu Syötä Toisto Asetukset",
        "description": "Siirry asti Asetukset > Ulkoasu & Sovellus > Toisto -ssa Feeds.",
        "keywords": [
          "Inline Esikatselu",
          "Etusivu Syötä"
        ]
      },
      {
        "title": "Valitse Esikatselu Activation Tila",
        "description": "Valitse Aina Päällä, Wi-Fi Vain asti tallenna mobiilidata, tai Pois päältä.",
        "keywords": [
          "Wi-Fi Vain",
          "Tallenna Tiedot"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Liittyminen Aikataulutettu Premieres -ssa Todellinen Aika",
    "summary": "Premieres anna fanit katso brändi-uusi jakso tai musiikki video yhdessä klo tarkka sama toinen alongside tekijä.",
    "steps": [
      {
        "title": "Napauta Ilmoita Minua päällä Ensi-ilta Kortti",
        "description": "Päällä countdown Ensi-ilta kortti, napauta Ilmoita Minua asti vastaanota hälytä5minuuttia ennen lähetys begins.",
        "keywords": [
          "Ensi-ilta",
          "Ilmoita Minua"
        ]
      },
      {
        "title": "Liity Odotetaan Huone ja Livekeskustelu",
        "description": "Avaa katso sivu ennen countdown ends asti keskustelu elä kanssa muu fanit ja tekijä.",
        "keywords": [
          "Odotetaan Huone",
          "Livekeskustelu"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Enabling Tekoäly Automaattinen-Käännetty Tekstitykset Kun Sinun Kieli On Puuttuu",
    "summary": "Käytä älykäs Tekoäly tekstitys käännös asti muunna Japani tai Englanti tekstitykset sisään sinun preferred kieli päällä lennä.",
    "steps": [
      {
        "title": "Käännä Päällä Tekstitykset Ensimmäinen",
        "description": "Napauta Tekstitys kuvake ja avaa Soitin Asetukset > Tekstitykset.",
        "keywords": [
          "Automaattinen-Käännä",
          "Tekoäly Tekstitykset"
        ]
      },
      {
        "title": "Valitse Automaattinen-Käännä asti Sinun Kieli",
        "description": "Napauta Automaattinen-Käännä ja valitse sinun desired kohdista kieli alkaen luettelo.",
        "keywords": [
          "Kohdista Kieli",
          "Tekoäly Käännös"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Asettaminen Separate Oletus Videon laatu varten Wi-Fi ja Mobiilidata",
    "summary": "Configure automatic laatu profiilit joten soitin defaults asti 1080p60 päällä Wi-Fi ja tiedot-tallennetaan tarkkuus päällä cellular networks.",
    "steps": [
      {
        "title": "Avaa Videon laatu Asetukset",
        "description": "Siirry asti Asetukset > Toisto > Laatu Asetukset.",
        "keywords": [
          "Laatu Asetukset",
          "Wi-Fi vastaan Cellular"
        ]
      },
      {
        "title": "Määritä Profiilit varten Jokainen Verkko Kirjoita",
        "description": "Poimi Higher Kuva Laatu varten Wi-Fi ja Tiedot Saver varten Mobiili Networks.",
        "keywords": [
          "Verkko Profiili",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Miten asti Selaa60FPSVertical Syötä -ssa KuroShorts",
    "summary": "KuroShorts delivers snappy60FPSvertical leikkeet sinä voi swipe läpi smoothly ylös tai down.",
    "steps": [
      {
        "title": "Avaa Shortsit Välilehti -ssa Navigointi",
        "description": "Napauta KuroShorts kuvake päällä alaosa navigointi palkki päällä phones tai poistui sidebar päällä tablets.",
        "keywords": [
          "Shortsit Välilehti",
          "Vertical Navigointi"
        ]
      },
      {
        "title": "Swipe Vertically Välillä Leikkeet",
        "description": "Swipe ylös asti edisty asti seuraava leike tai swipe down asti palaa asti edellinen yksi.",
        "keywords": [
          "Vertical Swipe",
          "60FPSLeikkeet"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reusing Nousussa Ääni ja Musiikki Alkaen Another KuroShort",
    "summary": "Näyte viral anisong tracks tai ääni leikkeet alkaen olemassa oleva Shortsit suoraan sisään sinun omista vertical luominen.",
    "steps": [
      {
        "title": "Napauta Spinning Ääni Disc klo Alaosa Oikea",
        "description": "Kun katselu Lyhyt, napauta rotating musiikki disc kuvake -ssa alaosa-oikea kulma.",
        "keywords": [
          "Ääni Disc",
          "Nousussa Ääni"
        ]
      },
      {
        "title": "Valitse Käytä Tämä Ääni",
        "description": "Päällä ääni tiedot sivu, napauta Käytä Tämä Ääni asti avaa Shortsit kamera preloaded kanssa seuraa.",
        "keywords": [
          "Käytä Tämä Ääni",
          "Shortsit Kamera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Lisääminen Timed Teksti Overlays -ssa KuroShorts Editori",
    "summary": "Lisää dialogue tekstitykset tai punchline overlays tuo näy ja katoa klo tarkka moments -ssa sinun Lyhyt.",
    "steps": [
      {
        "title": "Avaa Shortsit Muokkaaminen Näyttö",
        "description": "Jälkeen selecting tai tallennus sinun vertical leike, napauta Teksti (Aa) työkalu.",
        "keywords": [
          "Timed Teksti",
          "Shortsit Editori"
        ]
      },
      {
        "title": "Adjust Teksti Näytä Kesto",
        "description": "Kirjoita sinun teksti, napauta teksti bubble, ja valitse Ajoitus asti vedä aloita ja lopeta pisteet along aikajana.",
        "keywords": [
          "Aikajana",
          "Teksti Ajoitus"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking Pitkä-Muodosta Liittyvä Video Sisällä KuroShort",
    "summary": "Lähetä Shortsit katsojat straight asti sinun täysi jakso tai pitkä-muodosta Anime MV käyttäen clickable Liittyvä Video linkitä.",
    "steps": [
      {
        "title": "Avaa Shortsit Lataa Tiedot",
        "description": "Päällä lataa tiedot näyttö ennen julkaiseminen sinun Lyhyt, napauta Liittyvä Video.",
        "keywords": [
          "Liittyvä Video",
          "Shortsit Linkitä"
        ]
      },
      {
        "title": "Valitse Täysi Video Alkaen Kanavasi",
        "description": "Poimi olennainen täysi-pituus video. clickable linkitä chip appears oikea yllä Lyhyt otsikoi.",
        "keywords": [
          "Shortsit Linkitä",
          "Video Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Applying Väri Suodattimet ja Anime Tehosteet -ssa Shortsit Recorder",
    "summary": "Paranna sinun footage kanssa väri grading presets tykkää cyberpunk neon, sakura pastel, tai cinematic anime kontrasti.",
    "steps": [
      {
        "title": "Avaa Suodata Paneeli -ssa Shortsit Kamera",
        "description": "Napauta Suodattimet kuvake päällä oikea toolbar Shortsit kamera käyttöliittymä.",
        "keywords": [
          "Anime Suodattimet",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Esikatselu ja Valitse Sinun Preset",
        "description": "Swipe läpi presets elä ja napauta sinun suosikki katso ennen tallennus.",
        "keywords": [
          "Sakura Pastel",
          "Väri Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "Käyttäen Green Näyttö Kanssa Mukautettu Anime Backgrounds",
    "summary": "Korvaa sinun physical tausta kanssa kuvat tai leikkeet alkaen sinun galleria kun filming anime reaktiot.",
    "steps": [
      {
        "title": "Valitse Green Näyttö -ssa Shortsit Kamera",
        "description": "Napauta Green Näyttö kuvake päällä sivu toolbar Shortsit kamera.",
        "keywords": [
          "Green Näyttö",
          "Tausta"
        ]
      },
      {
        "title": "Poimi Tausta Media ja Adjust Sijainti",
        "description": "Valitse backdrop alkaen sinun laite, sitten pinch ja vedä asti resize tai reposition itse.",
        "keywords": [
          "Anime Reaktio",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Alkuperäinen Ääni ja Tausta Musiikki Äänenvoimakkuus -ssa Shortsit",
    "summary": "Varmista sinun commentary ääni stays crisp ja intelligible yli energetic anisong tausta tracks.",
    "steps": [
      {
        "title": "Avaa Äänenvoimakkuus Mixer -ssa Shortsit Editori",
        "description": "Kun muokkaaminen sinun leike, napauta Ääni Mixer slider kuvake.",
        "keywords": [
          "Ääni Mixer",
          "Narration Äänenvoimakkuus"
        ]
      },
      {
        "title": "Saldo Alkuperäinen Ääni ja Musiikki Seuraa Sliders",
        "description": "Aseta Alkuperäinen Ääni asti85–100% ja laske Musiikki Seuraa Äänenvoimakkuus asti noin20–35%.",
        "keywords": [
          "Musiikki Seuraa",
          "Alkuperäinen Ääni"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Pitkä KuroTube Videot Sisään Shortsit Leikkeet",
    "summary": "Käännä iconic pitkä-muodosta moments sisään KuroShorts leikkeet kanssa automatic attribution takaisin asti alkuperäinen tekijä.",
    "steps": [
      {
        "title": "Napauta Remix Alla Lähde Video",
        "description": "Kun katselu remix-käytössä video, napauta Remix ja valitse Leikkaa sisään Lyhyt.",
        "keywords": [
          "Remix Shortsit",
          "Automaattinen Attribution"
        ]
      },
      {
        "title": "Valitse Ylös asti60-Toinen Segment",
        "description": "Vedä selector ruutu asti tallenna ylös asti60sekuntia, sitten jatka asti editori.",
        "keywords": [
          "Leikkaa Leike",
          "60Sekuntia"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting Mukautettu Cover Kehys varten Sinun KuroShort",
    "summary": "Poimi sharpest kehys alkaen sinun vertical video asti edusta se päällä kanavasi grid ja hae.",
    "steps": [
      {
        "title": "Napauta Pencil Kuvake päällä Cover Esikatselu",
        "description": "Päällä Shortsit lataa tiedot näyttö, napauta pencil kuvake yli cover pikkukuva esikatselu.",
        "keywords": [
          "Cover Kehys",
          "Shortsit Pikkukuva"
        ]
      },
      {
        "title": "Scrub asti Sinun Ideal Kehys ja Vahvista",
        "description": "Liu'uta scrubber asti clearest kehys ja napauta Tehty.",
        "keywords": [
          "Kehys Picker",
          "Kanava Profiili"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pausing, Scrubbing, ja Katselu Kommentit -ssa Shortsit Soitin",
    "summary": "Opi nopea hallintanapit -ssa vertical Shortsit soitin, mukaan lukien lukeminen vastaukset ja scrubbing asti moments.",
    "steps": [
      {
        "title": "Napauta Kerran asti Keskeytä ja Jatka",
        "description": "Napauta keskus näyttö asti keskeytä toisto ja paljasta alaosa aikajana scrubber.",
        "keywords": [
          "Keskeytä Shortsit",
          "Etsi Palkki"
        ]
      },
      {
        "title": "Napauta Kommentit päällä Oikea Toiminta Sarake",
        "description": "Napauta kommentti bubble päällä oikea sivu asti avaa kommentti sheet kun toisto continues.",
        "keywords": [
          "Shortsit Kommentit",
          "Kommentti Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Tallennetaan Suosikki Äänet varten Upcoming Shortsit Projects",
    "summary": "Tallenna kirjanmerkki suositut musiikki tai dialogue leikkeet asti sinun henkilökohtainen kokoelma joten he ovat valmis whenever sinä film.",
    "steps": [
      {
        "title": "Avaa Shortsit Ääni Tiedot Sivu",
        "description": "Napauta kappale otsikoi tai ääni nimeä klo alaosa Shortsit soitin.",
        "keywords": [
          "Tallenna Ääni",
          "Musiikki Kokoelma"
        ]
      },
      {
        "title": "Napauta Lisää asti Suosikit",
        "description": "Napauta Tallenna kirjanmerkki kuvake asti tallenna seuraa alla Tallennettu välilehti -ssa sinun ääni picker.",
        "keywords": [
          "Tallenna kirjanmerkki Ääni",
          "Tallennettu Välilehti"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "Käyttäen Hands-Maksuton Countdown Tallennus Timers",
    "summary": "3s tai 10s countdown timer lets cosplayers ja tanssi cover tekijät hae sisään sijainti hands-maksuton.",
    "steps": [
      {
        "title": "Napauta Stopwatch Kuvake -ssa Shortsit Kamera",
        "description": "Päällä oikea kamera toolbar, napauta Timer ennen aloitetaan sinun ota.",
        "keywords": [
          "Kamera Timer",
          "Cosplay Cover"
        ]
      },
      {
        "title": "Valitse Countdown Viivytä ja Pysäytä Piste",
        "description": "Poimi 3s tai 10s viivytä ja vedä marker asti aseta missä tallennus automaattisesti stops.",
        "keywords": [
          "Countdown",
          "Automaattinen Pysäytä"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Tallennus Multi-Segment Shortsit ja Undoing Viimeinen Leike",
    "summary": "Film useita ottaa sisään yksi Lyhyt ja kumoa sinun viimeinen ota ilman losing earlier leikkeet.",
    "steps": [
      {
        "title": "Napauta tai Pidä Tallenna varten Jokainen Segment",
        "description": "Tallenna ensimmäinen segment, keskeytä, muuta kamera angle, ja tallenna sinun seuraava segment.",
        "keywords": [
          "Multi-Segment",
          "Leike Transition"
        ]
      },
      {
        "title": "Käytä Kumoa Jos Ota Siirtyy Väärin",
        "description": "Napauta curved Kumoa arrow vieressä tallenna painike asti discard vain useimmat viimeaikainen segment.",
        "keywords": [
          "Kumoa Leike",
          "Edellinen Leike"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "Käyttäen Align Työkalu varten Seamless Cosplay Transitions",
    "summary": "Align overlay displays faint ghost sinun edellinen leike’s viimeinen kehys joten outfit swaps line ylös seamlessly.",
    "steps": [
      {
        "title": "Tallenna Sinun Avaaminen Ota Ensimmäinen",
        "description": "Film sinun alkuperäinen ota -ssa sijainti, sitten keskeytä tallennus.",
        "keywords": [
          "Align Työkalu",
          "Cosplay Transition"
        ]
      },
      {
        "title": "Kytkin Päällä Align Ghost Overlay",
        "description": "Napauta Align kuvake päällä kamera toolbar asti vastaa sinun pose asti edellinen kehys.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Lisääminen Voiceover Jälkeen Muokkaaminen Sinun Shortsit Leikkeet",
    "summary": "Tallenna commentary tai narration yli sakuga cuts kerran sinun visuaalinen aikajana on assembled.",
    "steps": [
      {
        "title": "Avaa Julkaise-Tallenna Muokkaa Näyttö",
        "description": "Vahvista tallenna päällä kamera näyttö ja napauta Mikrofoni (Voiceover) kuvake klo alaosa.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Tallenna Voiceover Along Aikajana",
        "description": "Siirrä playhead missä sinä halua asti puhu ja pidä mikrofoni painike asti tallenna.",
        "keywords": [
          "Aikajana",
          "Ääni Tallennus"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Lukeminen Suorituskyky & Retention Analytiikka varten KuroShorts",
    "summary": "Seuraa Katsottu vastaan. Swiped Away metrics -ssa Studio asti mittaa miten effectively sinun ensimmäinen3sekuntia hook katsojat.",
    "steps": [
      {
        "title": "Avaa Shortsit Sisältö Välilehti -ssa Tekijästudio",
        "description": "Siirry asti Tekijästudio > Sisältö > Shortsit ja valitse leike.",
        "keywords": [
          "Shortsit Analytiikka",
          "Katsottu vastaan Swiped"
        ]
      },
      {
        "title": "Arvioi Retention ja Loop Arvioi",
        "description": "Tarkista percentage katsojat finishing Lyhyt ja average loop replays.",
        "keywords": [
          "Yleisö Retention",
          "Loop Arvioi"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Antaminen Palaute Kun Shortsit Suositukset Tee Ei Fit Sinun Kiinnostuksen kohteet",
    "summary": "Auta KuroShorts syötä suodata ulos pois päältä-aihe leikkeet joten suositukset keskity päällä sinun suosikki anime lajityypit.",
    "steps": [
      {
        "title": "Avaa Three Dots päällä Lyhyt",
        "description": "Napauta three-dot valikko kuvake kun katselu Lyhyt.",
        "keywords": [
          "Ei Interested",
          "Shortsit Personalization"
        ]
      },
      {
        "title": "Valitse Ei Interested tai Tee Ei Suosittele Kanava",
        "description": "soitin skips leike ja välittömästi tunes sinun Shortsit maku profiili.",
        "keywords": [
          "Tee Ei Suosittele",
          "Syötä Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning Päällä Automaattinen Tekstitykset varten KuroShorts Toisto",
    "summary": "Seuraa spoken Shortsit kanssa automatic tekstitykset jopa kun katselu mykistetty -ssa julkinen.",
    "steps": [
      {
        "title": "Napauta Three Dots päällä Shortsit Näyttö",
        "description": "Sisällä Shortsit soitin, napauta three dots ja valitse Tekstitykset.",
        "keywords": [
          "Shortsit Tekstitykset",
          "Mykistetty Tila"
        ]
      },
      {
        "title": "Valitse Käytettävissä Tekstitys Kieli",
        "description": "Valitse Englanti tai Bahasa Indonesia asti näytä synchronized tekstitykset yllä otsikoi alue.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Lisääminen Interactive Kysely Tarrat Sisällä KuroShorts",
    "summary": "Kysy katsojat asti äänestä päällä suosikki merkit tai seuraava jakso ideat suoraan kautta interactive Shortsit kysely tarrat.",
    "steps": [
      {
        "title": "Valitse Kysely tai Q& Tarra -ssa Editori",
        "description": "Napauta Tarrat kuvake päällä Shortsit muokkaa näyttö jälkeen tallennus.",
        "keywords": [
          "Kysely Tarra",
          "Katsoja Interaction"
        ]
      },
      {
        "title": "Täytä -ssa Sinun Kysy ja Vastaa Valinnat",
        "description": "Syötä lyhyt kehota kanssa2asti4valinnat ja sijainti se sisällä turvallinen näyttö alue.",
        "keywords": [
          "Nopea Kysely",
          "Turvallinen Alue"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Jakaminen KuroShorts Leikkeet asti Messaging Apps tai Sosiaalinen Media",
    "summary": "Jaa suora linkit tai vie vertical leikkeet kanssa kanavasi watermark varten ylitä-alusta promotion.",
    "steps": [
      {
        "title": "Napauta Jaa Arrow päällä Shortsit Näyttö",
        "description": "Napauta Jaa arrow päällä oikea-hand toiminta sarake.",
        "keywords": [
          "Jaa Shortsit",
          "Kopioi linkki"
        ]
      },
      {
        "title": "Poimi Kohdista Sovellus tai Kopioi Lyhyt Linkitä",
        "description": "Valitse mikä tahansa asennettu sosiaalinen sovellus tai napauta Kopioi linkki.",
        "keywords": [
          "Lyhyt URL-osoite",
          "Ylitä-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Synkronoidaan Leike Cuts Automaattisesti asti Musiikki Beats",
    "summary": "Automaattinen-Beat Synkronoi trims sequence kuvat tai anime cuts automaattisesti asti vastaa tempo sinun valittu seuraa.",
    "steps": [
      {
        "title": "Valitse Useita Galleria Leikkeet varten Shortsit",
        "description": "Napauta Galleria -ssa Shortsit kamera ja poimi3asti10leikkeet tai kuvat.",
        "keywords": [
          "Automaattinen-Beat Synkronoi",
          "AMV Shortsit"
        ]
      },
      {
        "title": "Ota käyttöön Automaattinen Beat Synkronoi",
        "description": "Poimi sinun musiikki seuraa ensimmäinen, sitten kytkin Synkronoi asti Beat joten cuts napsauta cleanly asti rhythm.",
        "keywords": [
          "Kappale Beat",
          "Automaattinen Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Fixing Blurry KuroShorts Laatu Jälkeen Lataa",
    "summary": "Vältä excessive recompression ja odota varten palvelin-sivu HD/60FPSencoding asti viimeistele cleanly.",
    "steps": [
      {
        "title": "Vie klo 1080x1920 Kanssa Sufficient Bitrate",
        "description": "Vie klo12–18Mbps klo60FPSkäyttäen MP4 H.264ennen ladataan asti Shortsit.",
        "keywords": [
          "Blurry Video",
          "18Mbps Bitrate"
        ]
      },
      {
        "title": "Odota varten HD Käsitellään Ennen Julkaiseminen",
        "description": "Pidä sinun lataa Listaamaton varten5–10minuuttia asti HD60FPStranscoding finishes ennen vaihtaminen asti Julkinen.",
        "keywords": [
          "HD Käsitellään",
          "Julkinen Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Tuettu Video Tiedosto Muodot ja Specification Standards -ssa KuroTube Studio",
    "summary": "KuroTube Studio tukee valikoima moderni video tiedosto muodot kanssa korkea compression efficiency asti toimita paras visuaalinen laatu varten yhteisö.",
    "notes": "enimmäis tiedosto koko per video ladattu kautta KuroCreator Studio on10GB per video.",
    "steps": [
      {
        "title": "Varmista Compatible Container Muoto",
        "description": "järjestelmä tukee MP4, WebM, ja MKV tiedosto containers. Me strongly suosittele käyttäen H.264, H.265(HEVC), tai AV1 video codecs varten enimmäis suoratoisto efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Tarkista Kuvasuhde Ratio ja Tarkkuus",
        "description": "Käytä16:9(vaaka) kuvasuhde ratio varten vakio videot kanssa vähimmäis tarkkuus 1280x720 (720p) ylös asti 3840x2160 (4K).",
        "keywords": [
          "16:9Ratio",
          "1080p Tarkkuus",
          "4KTarkkuus"
        ]
      },
      {
        "title": "Adjust Kehys Arvioi ja Ääni Asetukset",
        "description": "KuroTube tukee constant kehys rates ylös asti60 FPS. Varten ääni tracks, käytä AAC Stereo tai Opus codecs kanssa vähimmäis bitrate192kbps.",
        "keywords": [
          "Constant60 FPS",
          "AAC Stereo",
          "Opus192kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Opasta asti Producing ja Ladataan Vertical KuroShorts Videot",
    "summary": "KuroShorts on powerful tapa varten tekijät asti jaa anime sakuga leikkeet, meme compilations, tai musiikki snippets ylös asti60sekuntia pitkä -ssa vertical muoto.",
    "notes": "KuroShorts automaattisesti tukee seamless looping toisto kanssa gapless musiikki synchronization.",
    "steps": [
      {
        "title": "Valmistele Vertical Video",
        "description": "Tee varma videosi on9:16vertical kuvasuhde ratio (1080x1920 tarkkuus) ja kesto ei exceeding60sekuntia.",
        "keywords": [
          "9:16Vertical Muoto",
          "1080x1920",
          "60Toinen Rajoita"
        ]
      },
      {
        "title": "Lataa kautta Luo Shortsit Valikko",
        "description": "Napauta Lisää (+) painike päällä pää navigointi palkki, sitten valitse Luo KuroShorts.",
        "keywords": [
          "Lisää (+) Painike",
          "KuroShorts"
        ]
      },
      {
        "title": "Sisällytä Olennainen Aihetunnisteet",
        "description": "Sisällytä #KuroShorts aihetunniste ja anime luokka -ssa kuvaus joten videosi on suositellut päällä katsojat' Shortsit feeds.",
        "keywords": [
          "#KuroShorts",
          "Shortsit Syötä",
          "Anime Luokka"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Opasta asti Luominen ja Asettaminen Eye-Catching Anime Pikkukuvat",
    "summary": "pikkukuva on ensimmäinen element prospective katsojat näe päällä etusivu syötä. Korkea-laatu pikkukuvat ovat proven asti tehosta videosi's napsauta-läpi arvioi (CTR).",
    "notes": "Vältä matala-tarkkuus kuvat tai overly pieni teksti joten pikkukuvat pysy crisp ja legible päällä smartphone näytöt.",
    "steps": [
      {
        "title": "Valmistele Korkea-Laatu Kuva Tiedosto",
        "description": "Luo 1280x720 pixel kuva (16:9kuvasuhde ratio) alla5MB -ssa PNG tai WebP muoto.",
        "keywords": [
          "1280x720",
          "16:9Ratio",
          "PNG Muoto"
        ]
      },
      {
        "title": "Lataa Kuva -ssa Studio Muodosta",
        "description": "-ssa video lataa tiedot astu, napauta Lataa Mukautettu Pikkukuva alue ja poimi kuva alkaen sinun laite tallennustila.",
        "keywords": [
          "Mukautettu Pikkukuva",
          "Studio Muodosta"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategia varten Anime Video Otsikot, Luokka Tunnisteet, ja Kuvaukset",
    "summary": "Käyttäen accurate anime avainsanat -ssa otsikot ja tunnisteet auttaa KuroTube algorithm suosittele sinun toimi asti oikea yleisö.",
    "notes": "Käytä kuvaus asti luettelo tekijä sosiaalinen linkit, tausta musiikki hyvitykset, ja luku timestamps.",
    "steps": [
      {
        "title": "Kirjoita Informative Otsikoi",
        "description": "Sisällytä anime otsikoi, jakso numero tai video teema, ja visuaalinen laatu tunnisteet tällainen kuin [60FPS] tai [Anime MV].",
        "keywords": [
          "Informative Otsikoi",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Valitse Olennainen Luokka",
        "description": "Valitse appropriate ensisijainen luokka (Musiikki, Anime MV, Pelaaminen, Opetus, tai Exploration) alkaen luokka dropdown valikko.",
        "keywords": [
          "Ensisijainen Luokka",
          "Anime MV",
          "Musiikki"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Tekijänoikeus Säännöt, Tausta Musiikki Licensing, ja ContentID Järjestelmä",
    "summary": "KuroTube upholds intellectual property suojaus varten anime studio licensors ja musiikki composers worldwide.",
    "notes": "ContentID tekijänoikeus lunasta ei rajoita toisto videosi ellei oikeudet holder submits tietty takedown pyydä.",
    "steps": [
      {
        "title": "Ymmärtä Fair Käytä Käytäntö",
        "description": "AMVs (Anime Musiikki Videot), arvostelut, ja visuaalinen analyses ovat sallittu kuin pitkä kuin he sisällä creative transformation ja tee ei re-lataa täysi anime jaksot ilman käyttöoikeus.",
        "keywords": [
          "Fair Käytä",
          "Creative Transformation",
          "Tekijänoikeus"
        ]
      },
      {
        "title": "Automated ContentID Skannaa",
        "description": "Kun video on ladattu, KuroTube's ContentID scanner osumat ääni vastaan meidän licensing database. Jos officially licensed musiikki on havaittu, automatic tekijänoikeus lunasta on jaettu kanssa oikeudet holder.",
        "keywords": [
          "ContentID",
          "Tekijänoikeus Lunasta",
          "Musiikki Lisenssi"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Automaattisesti Scheduling Video Julkaise Päivämäärät ja Kertaa",
    "summary": "Lataa useita videot yli weekend ja aseta automated julkaise schedules joten kanavasi stays consistent jokainen päivä.",
    "steps": [
      {
        "title": "Avaa Visibility Astu Kun Ladataan",
        "description": "-ssa Studio Lataa video muodosta, jatka asti lopullinen Visibility vaihe.",
        "keywords": [
          "Julkaise Aikatauluta",
          "Visibility"
        ]
      },
      {
        "title": "Aseta Päivämäärä, Aika, ja Aika Vyöhyke",
        "description": "Valitse Aikatauluta vaihtoehto, aseta päivämäärä ja optimal julkaise tunti varten sinun yleisö, sitten napauta Tallenna Aikatauluta.",
        "keywords": [
          "Automaattinen Julkaise",
          "Studio Kalenteri"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Asettaminen Ylös Ensi-ilta varten Musiikki Video Releases tai Erityinen Jaksot",
    "summary": "Ensi-ilta pairs uusi video käynnistä kanssa livekeskustelu ja cinematic countdown, turning julkaise sisään jaettu theater tapahtuma kanssa sinun yhteisö.",
    "steps": [
      {
        "title": "Aikatauluta Video ja Tarkista Aseta kuin Ensi-ilta",
        "description": "-ssa lataa Visibility valikko, valitse Aikatauluta ja tarkista Aseta kuin Ensi-ilta ruutu.",
        "keywords": [
          "Aseta Ensi-ilta",
          "Countdown"
        ]
      },
      {
        "title": "Valitse Countdown Teema ja Jaa Linkitä",
        "description": "Poimi2-minuutti visuaalinen countdown teema ja jaa katso sivu linkitä ennen tapahtuma begins.",
        "keywords": [
          "Countdown Teema",
          "Katso Sivu"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Ladataan Multi-Kieli Tekstitys Tiedostot -ssa SRT, VTT, tai ASS Muoto",
    "summary": "Tuki international audiences tekijänä attaching useita tekstitys tiedostot käännetty sisään eri kielet.",
    "steps": [
      {
        "title": "Avaa Tekstitykset Valikko -ssa Studio Video Tiedot",
        "description": "Siirry asti Tekijästudio > Sisältö, valitse desired video, ja napauta Tekstitykset välilehti.",
        "keywords": [
          "Lataa SRT",
          "ASS Tekstitys",
          "VTT"
        ]
      },
      {
        "title": "Lisää Kieli ja Lataa Teksti Tiedosto",
        "description": "Napauta Lisää Kieli, valitse kohdista kieli, ja lataa aika-synkronoitu.srt tai.vtt tiedosto.",
        "keywords": [
          "Multi-Kieli",
          "Aika Synkronoi"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Lisääminen Video Luvut (Timestamps) -ssa Kuvaukset varten Helppo Navigointi",
    "summary": "Lisääminen sequential timestamps -ssa videon kuvaus automaattisesti splits soitin scrubber sisään puhdista luku segments.",
    "steps": [
      {
        "title": "Aloita Aikaleima Luettelo klo00:00",
        "description": "-ssa Studio videon kuvaus ruutu, aloita ensimmäinen luettelo line kanssa00:00seurattu tekijänä avaaminen luku otsikoi.",
        "keywords": [
          "00:00",
          "Video Luvut"
        ]
      },
      {
        "title": "Sisällytä vähintään Three Sequential Timestamps",
        "description": "Varmista jokainen luku on vähintään10sekuntia pitkä ja listed -ssa ascending chronological tilaa (e.g.00:00,01:25,04:10).",
        "keywords": [
          "Luku Tilaa",
          "Videon kuvaus"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Configuring Lopeta Näytöt asti Suosittele Seuraava Videot",
    "summary": "Käytä lopullinen5asti20sekuntia video asti näytä Tilaa painike along kanssa linkit asti sinun muu soittolistat tai videot.",
    "steps": [
      {
        "title": "Avaa Lopeta Näyttö Editori -ssa Studio",
        "description": "Valitse video vähintään25sekuntia pitkä -ssa Tekijästudio, sitten avaa Editori > Lopeta Näyttö.",
        "keywords": [
          "Lopeta Näyttö",
          "Outro Kortit"
        ]
      },
      {
        "title": "Lisää Video, Soittolista, tai Tilaa Elements",
        "description": "Poimi käytettävissä malli asettelu, adjust kortti positions, ja napauta Tallenna.",
        "keywords": [
          "Tilaa Element",
          "Kortti Mallit"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Asettaminen Kanava Traileri varten Uusi Visitors",
    "summary": "Automaattisesti showcase introduction video tai sinun paras toimi klo erittäin yläosa kanavasi sivu.",
    "steps": [
      {
        "title": "Avaa Kanava Customization -ssa Studio",
        "description": "Siirry asti Tekijästudio > Customization > Asettelu.",
        "keywords": [
          "Kanava Traileri",
          "Kanava Asettelu"
        ]
      },
      {
        "title": "Valitse Traileri ja Suositellut Video varten Tilaajat",
        "description": "Määritä yksi video varten non-tilattu visitors ja yksi viimeaikainen korosta video varten returning tilaajat.",
        "keywords": [
          "Uusi Visitors",
          "Returning Tilaajat"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Managing Odottaa tai Incomplete Video Lataa Luonnokset",
    "summary": "Videot edelleen ladataan tai puuttuu pakollinen metatiedot ovat automaattisesti tallennettu kuin Luonnokset asti sinä ovat valmis asti julkaise heitä.",
    "steps": [
      {
        "title": "Käytä Luonnokset Suodata -ssa Sisältö",
        "description": "Avaa Tekijästudio > Sisältö ja suodata visibility tila asti Luonnokset.",
        "keywords": [
          "Lataa Luonnokset",
          "Sisältö Tila"
        ]
      },
      {
        "title": "Jatka Muokkaaminen tai Poista Luonnokset",
        "description": "Napauta luonnos otsikoi asti viimeistele filling -ssa kuvaus, pikkukuva, ja publication aikatauluta.",
        "keywords": [
          "Täydellinen Metatiedot",
          "Poista Luonnos"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Päivitetään Otsikot, Kuvaukset, ja Pikkukuvat Jälkeen Julkaiseminen",
    "summary": "Optimoi metatiedot tai testaa päivitetty pikkukuvat whenever julkaistu video's napsauta-läpi arvioi on huone asti kasva.",
    "steps": [
      {
        "title": "Valitse Video alkaen Studio Sisältö Luettelo",
        "description": "Avaa Tekijästudio > Sisältö ja napauta Muokkaa (pencil) kuvake päällä kohdista video.",
        "keywords": [
          "Muokkaa Video",
          "CTR Optimization"
        ]
      },
      {
        "title": "Päivitä Metatiedot ja Napauta Tallenna",
        "description": "Vaihda pikkukuva kuva tai refine otsikoi, sitten napauta Tallenna -ssa yläosa-oikea kulma. Muutokset käytä ilman resetting näytä counts.",
        "keywords": [
          "Muuta Pikkukuva",
          "Tallenna muutokset"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Aloita, Keskikohta, tai Lopeta Video Segments kautta Studio Editori",
    "summary": "Poista overly pitkä odotetaan näytöt tai julkaise-livestream mistakes ilman asti poista ja re-lataa videosi.",
    "steps": [
      {
        "title": "Avaa Leikkaa & Leikkaa Työkalu -ssa Studio",
        "description": "Siirry asti video tiedot -ssa Tekijästudio ja valitse Editori > Leikkaa & Leikkaa.",
        "keywords": [
          "Leikkaa & Leikkaa",
          "Video Editori"
        ]
      },
      {
        "title": "Merkitse Ranges asti Poista ja Käsittele",
        "description": "Vedä sininen leikkaa tunnukset tai luo keskikohta splits, esikatselu tulos, ja napsauta Tallenna asti reprocess päällä palvelin.",
        "keywords": [
          "Keskikohta Leikkaa",
          "Palvelin Käsitellään"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Applying Ikä Rajoitukset (18+) ja Yleisö Labeling",
    "summary": "Varmista mature-themed anime, intense kauhu, tai graphic toiminta scenes ovat labeled accurately varten yhteisö compliance.",
    "steps": [
      {
        "title": "Avaa Yleisö Osio -ssa Lataa Tiedot",
        "description": "-ssa Studio lataa/muokkaa muodosta, scroll down asti Yleisö & Ikä Rajoitus osio.",
        "keywords": [
          "Ikä Rajoitus",
          "18+ Sisältö"
        ]
      },
      {
        "title": "Valitse Mature Yleisö Vain",
        "description": "Ota käyttöön vaihtoehto asti rajoita videosi asti katsojat aged18ja yli kun appropriate.",
        "keywords": [
          "Yhteisö Compliance",
          "Ikä Suodata"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Lisääminen Maksullinen Promotion ja Sponsorship Disclosure Tunnisteet",
    "summary": "Katsoja läpinäkyvyys on pakollinen whenever videosi sisältää maksullinen tuote arvostelut, peli sponsorships, tai endorsements.",
    "steps": [
      {
        "title": "Avaa Edistynyt Vaihtoehdot -ssa Video Tiedot",
        "description": "Avaa Muokkaa Video sivu -ssa Studio ja napauta Näytä lisää.",
        "keywords": [
          "Maksullinen Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Tarkista Minun Video Sisältää Maksullinen Promotion",
        "description": "Ota käyttöön disclosure checkbox joten brief huomaa banneri appears klo aloita toisto.",
        "keywords": [
          "Sponsoroi Disclosure",
          "Läpinäkyvyys"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Understanding Katselukerrat, Katseluaika, ja Tilaaja Kasvu Analytiikka Dashboard",
    "summary": "Seuraa kanavasi kasvu -ssa todellinen aika läpi avain metric charts -ssa Tekijästudio dashboard.",
    "steps": [
      {
        "title": "Avaa Analytiikka Välilehti -ssa Tekijästudio",
        "description": "Napauta Analytiikka valikko päällä kanavasi asti näytä28-päivä suorituskyky overview.",
        "keywords": [
          "Kanava Analytiikka",
          "Katso Tuntia"
        ]
      },
      {
        "title": "Vertaa7,28, tai90-Päivä Ranges",
        "description": "Käytä päivämäärä-alue picker -ssa yläosa-oikea kulma asti arvioi miten jokainen lataa drives tilaaja spikes.",
        "keywords": [
          "Avain Metrics",
          "Tilaaja Kasvu"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Lukeminen Yleisö Retention Graphs ja Pudota-pois päältä Pisteet",
    "summary": "retention curve kohokohdat tarkka sekuntia missä katsojat ohita ahead, replay, tai poistu videosi.",
    "steps": [
      {
        "title": "Valitse Tietty Video -ssa Analytiikka",
        "description": "Avaa Analytiikka > Sisältö ja valitse täysi-pituus video asti tarkasta retention tiedot.",
        "keywords": [
          "Retention Graph",
          "Pudota-pois päältä"
        ]
      },
      {
        "title": "Tunnista Peaks ja Valleys päällä Chart",
        "description": "Napauta spike pisteet asti havaitse useimmat replayed scenes ja paranna osiot missä katsojat commonly pudota pois päältä.",
        "keywords": [
          "Peak Moments",
          "Sisältö Arvioi"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Yleisö Demographics ja Aktiivinen Katsoja Tuntia",
    "summary": "Opi ikä brackets, geographic regions, ja peak tuntia kun sinun tilaajat ovat useimmat aktiivinen päällä KuroTube.",
    "steps": [
      {
        "title": "Avaa Yleisö Sub-välilehti -ssa Analytiikka",
        "description": "Päällä Tekijästudio Analytiikka sivu, vaihda yläosa välilehti asti Yleisö.",
        "keywords": [
          "Yleisö Demographics",
          "Aktiivinen Tuntia"
        ]
      },
      {
        "title": "Arvioi Katsoja Aktiivinen Kertaa Heatmap",
        "description": "Katso klo darkest purple bars päällä \"Kun Sinun Katsojat Ovat päällä KuroTube\" chart asti poimi optimal lataa kertaa.",
        "keywords": [
          "Heatmap",
          "Optimal Lataa Aikatauluta"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Kanava Analytiikka Ilmoitukset kuin CSV ja Spreadsheets",
    "summary": "Lataa täydellinen video suorituskyky taulukot varten sponsoroi decks tai production tiimi archives.",
    "steps": [
      {
        "title": "Syötä Studio Analytiikka Edistynyt Tila",
        "description": "Avaa Analytiikka -ssa Tekijästudio ja valitse Näytä Lisää / Edistynyt Tila.",
        "keywords": [
          "CSV Vie",
          "Sponsoroi Ilmoita"
        ]
      },
      {
        "title": "Napauta Vie Kuvake -ssa Yläosa Oikea",
        "description": "Valitse CSV (.csv) muoto asti lataa per-video metric breakdowns varten sinun valittu päivämäärä alue.",
        "keywords": [
          "Video Metrics",
          "Lataa Ilmoita"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Aloitetaan Suora lähetys varten Gameplay tai Drawing Istunnot",
    "summary": "Toimi vuorovaikutuksessa elä kanssa anime fani yhteisö läpi elä striimit ylös asti 1080p60FPS.",
    "prerequisites": "Vahvistettu tili kanssa ei aktiivinen guideline strikes -ssa mennyt90päivät.",
    "steps": [
      {
        "title": "Avaa Siirry Elä alkaen Luo (+) Painike",
        "description": "Napauta Lisää (+) painike ja poimi Siirry Elä, tai configure sinun Striimaa Avain alkaen Studio dashboard.",
        "keywords": [
          "Suoratoisto",
          "Striimaa Avain"
        ]
      },
      {
        "title": "Configure Otsikoi, Luokka, ja RTMP Ohjelmisto",
        "description": "Kopioi Palvelin URL-osoite ja Striimaa Avain sisään OBS Studio tai valitse sinun mobiili kamera asti siirry elä välittömästi.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPSElä"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Configuring Ultra-Matala Latency varten Suoratoisto",
    "summary": "Minimize viivytä välillä sinun mic ääni ja katsoja responses -ssa Livekeskustelu asti alla2sekuntia.",
    "steps": [
      {
        "title": "Avaa Elä Hallitse Huone -ssa Studio",
        "description": "Ennen pressing Siirry Elä, scroll asti Striimaa Asetukset -ssa Elä Hallitse Huone.",
        "keywords": [
          "Ultra-Matala Latency",
          "Elä Hallitse Huone"
        ]
      },
      {
        "title": "Valitse Ultra-Matala Latency Vaihtoehto",
        "description": "Valitse Ultra-Matala Latency varten snappy todellinen-aika keskustelu interaction, tai Normaali Latency jos prioritizing4Kvisuaalinen sharpness.",
        "keywords": [
          "Nopea Vastaus",
          "Livekeskustelu"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Managing Automatic VOD Archives Jälkeen Suora lähetys Ends",
    "summary": "Tallenna suora lähetys recordings kuin VOD videot joten katsojat kuka missattu lähetys voi katso päällä vaadi.",
    "steps": [
      {
        "title": "Aseta Julkaise-Striimaa Arkisto asti Julkinen tai Listaamaton",
        "description": "-ssa Elä Hallitse Huone, aseta julkaise-striimaa visibility asti Listaamaton jos sinä suunnittele asti leikkaa intro ennen tekeminen se julkinen.",
        "keywords": [
          "VOD Arkisto",
          "Julkaise-Elä"
        ]
      },
      {
        "title": "Odota varten Keskustelu Replay Käsitellään",
        "description": "Livekeskustelu logs automaattisesti synkronoi kanssa VOD replay sisällä muutama minuuttia jälkeen lähetys ends.",
        "keywords": [
          "Keskustelu Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing Erroneous ContentID Tekijänoikeus Lunasta",
    "summary": "Jos videosi käyttää royalty-maksuton tai properly licensed ääni vielä receives inaccurate lunasta, lähetä dispute suoraan -ssa Studio.",
    "steps": [
      {
        "title": "Avaa Lunasta Tiedot päällä Affected Video",
        "description": "-ssa Tekijästudio > Sisältö, napauta Tekijänoikeus Lunasta merkki -ssa Rajoitukset sarake ja valitse Näytä Tiedot.",
        "keywords": [
          "ContentID Dispute",
          "Lunasta Appeal"
        ]
      },
      {
        "title": "Valitse Dispute Syy ja Liitä Lisenssi",
        "description": "Valitse \"Minä pidä virallinen lisenssi\" tai \"Alkuperäinen toimi\", liitä sinun lisenssi proof koodi, ja lähetä.",
        "keywords": [
          "Lisenssi Proof",
          "Royalty-Maksuton"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Understanding Tekijänoikeus Strikes vastaan. Vakio Claims",
    "summary": "Ymmärtä juridinen implications ja palautus vaiheet jos kanavasi receives formal tekijänoikeus takedown lakko.",
    "steps": [
      {
        "title": "Tarkista Strikes Paneeli -ssa Studio Dashboard",
        "description": "Avaa Tekijästudio Dashboard asti tarkista varten mikä tahansa aktiivinen strikes ja heidän expiration päivämäärät.",
        "keywords": [
          "Tekijänoikeus Lakko",
          "Aktiivinen Lakko"
        ]
      },
      {
        "title": "Täydellinen Tekijänoikeus Koulu tai Pyydä Retraction",
        "description": "Strikes viimeinen90päivät tai voi olla cleared sooner jos claimant retracts huomaa tai appeal on upheld.",
        "keywords": [
          "90Päivät",
          "Lunasta Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "Käyttäen KuroTube Royalty-Maksuton Ääni Kirjasto (KuroAudio Kirjasto)",
    "summary": "Lataa hundreds maksuton lo-fi instrumentals, anime orchestral tracks, ja ääni tehosteet kanssa nolla tekijänoikeus lunasta worries.",
    "steps": [
      {
        "title": "Avaa Ääni Kirjasto -ssa Tekijästudio",
        "description": "Avaa Tekijästudio ja valitse musiikki merkitse muistiin kuvake (Ääni Kirjasto) alkaen navigointi valikko.",
        "keywords": [
          "KuroAudio Kirjasto",
          "Royalty-Maksuton"
        ]
      },
      {
        "title": "Suodata tekijänä Mood ja Lataa Tracks",
        "description": "Suodata tekijänä lajityyppi, tempo, tai mood, esikatselu seuraa, ja lataa korkea-laatu WAV tai MP3 ääni tiedostot.",
        "keywords": [
          "Anime Lo-fi",
          "Ääni Tehosteet"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "Käyttäen Oletus Kuvaus Mallit asti Nopeus Ylös Lataukset",
    "summary": "Aseta oletus teksti tällainen kuin donation linkit, gear hyvitykset, ja vakio aihetunnisteet asti pre-täytä päällä jokainen uusi video lataa.",
    "steps": [
      {
        "title": "Siirry asti Studio Asetukset > Lataa Defaults",
        "description": "Avaa Tekijästudio > Asetukset (gear kuvake) ja valitse Lataa Defaults välilehti.",
        "keywords": [
          "Lataa Defaults",
          "Kuvaus Malli"
        ]
      },
      {
        "title": "Tallenna Oletus Kuvaus ja Visibility",
        "description": "Täytä -ssa sinun kuvaus boilerplate, valitse sinun oletus luokka ja kieli, sitten napauta Tallenna.",
        "keywords": [
          "Oletus Aihetunnisteet",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Lisääminen Tiedot Kortit Aikana Video Toisto",
    "summary": "Näytä subtle floating linkitä -ssa yläosa-oikea kulma video whenever sinä viite edellinen jakso tai liittyvä soittolista.",
    "steps": [
      {
        "title": "Valitse Kortit -ssa Studio Video Editori",
        "description": "Avaa video tiedot > Editori > Tiedot Kortit.",
        "keywords": [
          "Tiedot Kortit",
          "Floating Linkit"
        ]
      },
      {
        "title": "Aseta Ulkoasu Aikaleima ja Linkitetty Sisältö",
        "description": "Siirrä playhead asti tarkka hetki sinä mainitse viite, poimi Video tai Soittolista, ja tallenna.",
        "keywords": [
          "Laukaise Aikaleima",
          "Video Viite"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Luominen Kanava Osiot asti Järjestä Kanavasi Etusivu",
    "summary": "Pidä kanavasi homepage neatly järjestetty kanssa dedicated shelves varten Anime MVs, KuroShorts, Suositut Sarja, ja Uusimmat lataukset.",
    "steps": [
      {
        "title": "Avaa Asettelu Customization -ssa Studio",
        "description": "Siirry asti Tekijästudio > Customization > Asettelu > Suositellut Osiot.",
        "keywords": [
          "Osiot",
          "Kanava Etusivu"
        ]
      },
      {
        "title": "Lisää ja Reorder Sisältö Shelves",
        "description": "Napauta Lisää Osio, poimi luokka tai soittolista, sitten vedä käsittele asti rearrange row tilaa.",
        "keywords": [
          "Reorder Rows",
          "Suositellut Soittolistat"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Video Visibility: Julkinen, Listaamaton, ja Yksityinen",
    "summary": "Tiedä kun asti käytä Listaamaton varten linkitä-vain previews vastaan Yksityinen varten internal kanava archives.",
    "steps": [
      {
        "title": "Valitse Visibility Tila Kun Ladataan tai Muokkaaminen",
        "description": "Avaa Visibility dropdown päällä video tiedot sivu sisällä Tekijästudio.",
        "keywords": [
          "Julkinen",
          "Listaamaton",
          "Yksityinen"
        ]
      },
      {
        "title": "Käytä Visibility Tuo Fits Sinun Tarvitsee",
        "description": "Valitse Julkinen varten hae löytäminen, Listaamaton varten linkitä-jaettu asiakas previews, tai Yksityinen joten vain tilisi voi näytä se.",
        "keywords": [
          "Listaamaton",
          "Asiakas Esikatselu"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Opasta asti Käyttäen Danmaku (Todellinen-Aika Floating Näyttö Kommentit)",
    "summary": "Danmaku lets katsoja kommentit glide suoraan poikki video kehys klo tarkka timestamps, luominen exciting jaettu katso-party atmosphere.",
    "notes": "Danmaku kommentit ovat moderated automaattisesti asti estä profanity tai spam alkaen obstructing video.",
    "steps": [
      {
        "title": "Käännä Päällä Danmaku Näyttö Overlay",
        "description": "Napauta Danmaku puhe-bubble kuvake päällä alaosa soitin palkki asti näytä tai piilota floating kommentit.",
        "keywords": [
          "Danmaku Kytkin",
          "Floating Kommentit",
          "Soitin Palkki"
        ]
      },
      {
        "title": "Lähetä Sinun Danmaku Kommentti",
        "description": "Kirjoita sinun viesti tai reaktio -ssa Danmaku syöte kenttä alla video ja napauta Lähetä. Sinun kommentti scrolls poikki klo tuo tarkka aikaleima.",
        "keywords": [
          "Danmaku Syöte",
          "Todellinen-Aika Reaktio",
          "Video Aikaleima"
        ]
      },
      {
        "title": "Mukauta Danmaku Density ja Nopeus",
        "description": "Siirry asti Asetukset > Danmaku Asetukset asti configure teksti läpinäkyvyys, scroll nopeus, ja enimmäis näkyvä rows.",
        "keywords": [
          "Teksti Läpinäkyvyys",
          "Scroll Nopeus",
          "Enint. Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Kommentti Valvonta, Juonipaljastus Tunnisteet, ja Profanity Filtering",
    "summary": "Tekijät on täysi hallitse asti pidä kommentti osiot puhdista, welcoming, ja maksuton alkaen unwanted anime spoilers.",
    "notes": "Katsojat voi myös piilota [Juonipaljastus]-tagged kommentit tekijänä enabling anti-juonipaljastus suojaus -ssa heidän profiili asetukset.",
    "steps": [
      {
        "title": "Avaa Tekijä Yhteisö Asetukset",
        "description": "Siirry asti KuroCreator Studio > Asetukset > Yhteisö Suodattimet.",
        "keywords": [
          "KuroCreator Studio",
          "Yhteisö Suodattimet"
        ]
      },
      {
        "title": "Lisää Estetty Sanat",
        "description": "Lisää hahmo juonipaljastus avainsanat tai inappropriate ehdot asti automatic blocklist.",
        "keywords": [
          "Estetty Sanat",
          "Juonipaljastus Suodata",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Ilmoittaminen Negatiivinen Kommentit, Vihaa Puhe, ja Spam",
    "summary": "KuroTube on rakennettu päällä mutual respect. Käyttäjät voi ilmoita harassment, scams, tai vihaa puhe varten kehota valvonta.",
    "notes": "Reporter identities pysy strictly confidential ja ovat ei koskaan disclosed asti ilmoitettu tili.",
    "steps": [
      {
        "title": "Avaa Valikko päällä Kohdista Kommentti",
        "description": "Napauta vertical three-dot kuvake beside kommentti sinä halua asti ilmoita.",
        "keywords": [
          "Three Dots",
          "Kommentti Valikko"
        ]
      },
      {
        "title": "Valitse Ilmoita Syy",
        "description": "Poimi infringement luokka: Spam tai Scam, Vihaa Puhe, Unmarked Juonipaljastus, tai Harassment.",
        "keywords": [
          "Ilmoita Syy",
          "Spam",
          "Vihaa Puhe"
        ]
      },
      {
        "title": "Lähetä Ilmoita asti Moderators",
        "description": "Napauta Lähetä Ilmoita. KuroTube moderators arvioi ja ota toiminta sisällä24tuntia.",
        "keywords": [
          "Lähetä Ilmoita",
          "KuroTeam Valvonta"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning Yläosa Kommentti päällä Kanavasi Video",
    "summary": "Tekijät voi kiinnitä tärkeä kommentti klo yläosa ketju varten corrections, hyvitä linkit, tai announcements.",
    "steps": [
      {
        "title": "Paikanna Kommentti asti Kiinnitä",
        "description": "Avaa kommentti ketju päällä kanavasi video ja napauta three-dot kuvake beside kommentti.",
        "keywords": [
          "Kiinnitä Kommentti",
          "Yläosa Kommentti"
        ]
      },
      {
        "title": "Valitse Kiinnitä",
        "description": "Vahvista pinning. Vain yksi kommentti voi olla kiinnitetty per video klo aika.",
        "keywords": [
          "Yläosa Kommentti",
          "Vahvista"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Antaminen Tekijä Sydän ja Replying asti Katsojat",
    "summary": "Korosta great katsoja kommentit käyttäen Tekijä Sydän merkki featuring kanavasi avatar.",
    "steps": [
      {
        "title": "Napauta Sydän Kuvake Alla Katsoja Kommentti",
        "description": "Kun kirjautunut -ssa kuin kanava omistaja, napauta sydän kuvake vieressä thumbs-ylös painike.",
        "keywords": [
          "Tekijä Sydän",
          "Appreciation"
        ]
      },
      {
        "title": "Automatic Ilmoitus asti Katsoja",
        "description": "commenter receives ilmoitus näytetään heidän kommentti oli hearted tekijänä tekijä.",
        "keywords": [
          "Sydän Ilmoitus",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Luominen Teksti, Kuva, ja GIF Julkaisut -ssa Kanavasi Yhteisö Välilehti",
    "summary": "Jaa takana--scenes päivitykset, artwork sketches, tai memes kanssa tilaajat ilman ladataan täysi video.",
    "steps": [
      {
        "title": "Avaa Yhteisö Välilehti päällä Kanavasi",
        "description": "Avaa Kanavasi, vaihda asti Yhteisö välilehti, ja napauta Luo Julkaise.",
        "keywords": [
          "Yhteisö Välilehti",
          "GIF Julkaisut"
        ]
      },
      {
        "title": "Liitä Kuvat tai GIFs ja Julkaise",
        "description": "Kirjoita sinun päivitä, liitä ylös asti5kuvat tai animoitu GIFs, ja napauta Julkaise.",
        "keywords": [
          "Yhteisö Kuvat",
          "Kanava Päivitykset"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Käynnissä Teksti ja Kuva Polls -ssa Yhteisö Välilehti",
    "summary": "Anna sinun yleisö äänestä päällä mikä anime otsikoi sinä pitäisi arvioi seuraava kanssa instant polls.",
    "steps": [
      {
        "title": "Valitse Kysely Tila -ssa Yhteisö Composer",
        "description": "Päällä kanavasi Yhteisö välilehti, napauta Kysely kuvake -ssa alaosa toolbar.",
        "keywords": [
          "Yhteisö Kysely",
          "Äänestäminen"
        ]
      },
      {
        "title": "Lisää2asti5Vaihtoehdot ja Julkaise",
        "description": "Syötä sinun kysy ja ylös asti5valinnat (kanssa valinnainen kuvat), sitten napauta Julkaise.",
        "keywords": [
          "Kuva Kysely",
          "Vastaa Valinnat"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Enabling Hidas Tila -ssa Livekeskustelu",
    "summary": "Estä keskustelu flooding kun thousands katsojat puhu simultaneously tekijänä lisääminen cooldown välillä viestit.",
    "steps": [
      {
        "title": "Avaa Keskustelu Asetukset -ssa Elä Hallitse Huone",
        "description": "-ssa Suoratoisto tai Ensi-ilta hallintanapit, napauta gear kuvake sisällä Livekeskustelu paneeli.",
        "keywords": [
          "Hidas Tila",
          "Livekeskustelu"
        ]
      },
      {
        "title": "Valitse Cooldown Interval -ssa Sekuntia",
        "description": "Käännä päällä Hidas Tila ja valitse 5s, 15s, 30s, tai 60s välillä viestit.",
        "keywords": [
          "Viesti Interval",
          "Elä Valvonta"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Enabling Tilaajat-Vain Livekeskustelu",
    "summary": "Pidä elä conversations focused ja suojattu alkaen spam bots tekijänä restricting keskustelu asti kanava tilaajat.",
    "steps": [
      {
        "title": "Avaa Livekeskustelu Osallistuja Asetukset",
        "description": "Napauta three-dot valikko klo yläosa livekeskustelu ruutu aikana striimaa.",
        "keywords": [
          "Tilaajat Vain",
          "Anti-Botti"
        ]
      },
      {
        "title": "Käännä Päällä Tilaajat-Vain Tila & Vähimmäis Kesto",
        "description": "Valitse Tilaajat Vain ja aseta vähimmäis tilaus ikä (tällainen kuin10minuuttia tai1päivä).",
        "keywords": [
          "Tilaus Requirement",
          "Hallittu Keskustelu"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Yhteisö Moderators asti Supervise Livekeskustelu",
    "summary": "Myönnä luotettu yhteisö jäsenet käyttöoikeus asti poista sääntö-breaking viestit tai timeout spammers.",
    "steps": [
      {
        "title": "Lisää Käyttäjä Käsittele asti Valvoja Luettelo",
        "description": "Siirry asti Tekijästudio > Asetukset > Yhteisö > Moderators.",
        "keywords": [
          "Keskustelu Valvoja",
          "Wrench Kuvake"
        ]
      },
      {
        "title": "Valitse Vakio tai Managing Valvoja",
        "description": "Liitä heidän kanava URL-osoite tai @käsittele. Moderators näytä erityinen sininen merkki beside heidän nimeä -ssa livekeskustelu.",
        "keywords": [
          "Valvoja Merkki",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "Käyttäen [Juonipaljastus] Tunnisteet ja Jakso Keskustelu Etiquette",
    "summary": "Suojaa katsojat kuka on ei katsottu uusimmat jakso vielä tekijänä marking plot tiedot kanssa juonipaljastus tunnisteet.",
    "steps": [
      {
        "title": "Aloita Kommentit kanssa [Juonipaljastus] Tunniste",
        "description": "Kirjoita [Juonipaljastus] klo beginning sinun kommentti ennen kirjoittaminen viimeaikainen anime tai manga plot tiedot.",
        "keywords": [
          "Juonipaljastus Tunniste",
          "Yhteisö Etiquette"
        ]
      },
      {
        "title": "Teksti Automaattisesti Blurs Asti Napautettu",
        "description": "Sinun kommentti renders takana napauta-asti-paljasta overlay joten katsojat ovat ei spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Napauta asti Paljasta"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Enabling Henkilökohtainen Anti-Juonipaljastus Suojaus -ssa Kommentit & Danmaku",
    "summary": "Automaattisesti piilota juonipaljastus-tagged kommentit ja estetty avainsanat kun catching ylös päällä ongoing anime sarja.",
    "steps": [
      {
        "title": "Avaa Tietosuoja & Yhteisö Asetukset",
        "description": "Siirry asti Asetukset > Tietosuoja & Tiedot > Anti-Juonipaljastus Suodata.",
        "keywords": [
          "Anti-Juonipaljastus",
          "Katsoja Suojaus"
        ]
      },
      {
        "title": "Käännä Päällä Juonipaljastus-Maksuton Tila",
        "description": "Vaihda päällä Piilota Juonipaljastus Kommentit joten risky remarks pysy collapsed ellei sinä valitse asti paljasta heitä.",
        "keywords": [
          "Piilota Spoilers",
          "Collapsed Kommentit"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Lisääminen Interactive Timestamps Sisällä Kommentit",
    "summary": "Linkitä tarkka scene kertaa -ssa sinun kommentit joten readers voi hyppää straight asti tuo hetki -ssa yksi napauta.",
    "steps": [
      {
        "title": "Kirjoita MM:SS Aika Muoto -ssa Sinun Kommentti",
        "description": "Kirjoita timestamps tykkää03:45tai12:08sisällä sinun kommentti teksti.",
        "keywords": [
          "Kommentti Aikaleima",
          "Muoto03:45"
        ]
      },
      {
        "title": "Julkaise asti Muunna sisään Clickable Sininen Linkit",
        "description": "KuroTube turns timestamps sisään clickable sininen etsi linkit varten videosoitin.",
        "keywords": [
          "Sininen Linkitä",
          "Hyppää Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Formatting Bold, Italic, ja Strikethrough Teksti -ssa Kommentit",
    "summary": "Korosta avain pisteet -ssa anime arvostelut tai dialogue quotes käyttäen yksinkertainen teksti formatting syntax.",
    "steps": [
      {
        "title": "Kääri Sanat kanssa Formatting Symbolit",
        "description": "Kääri teksti kanssa asterisks (*bold*), underscores (_italic_), tai hyphens (-strikethrough-).",
        "keywords": [
          "Teksti Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": "Julkaise ja Vahvista Rendered Tyyli",
        "description": "Kerran julkaistu, sinun kommentti displays kanssa käytetty formatting.",
        "keywords": [
          "Kommentti Tyyli",
          "Arvioi"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Ajoitus Ulos ja Hiding Käyttäjät Alkaen Kanavasi",
    "summary": "Pidä discussions peaceful tekijänä hiding disruptive käyttäjät joten heidän kommentit ei longer näy päällä videosi.",
    "steps": [
      {
        "title": "Napauta Three Dots päällä Disruptive Kommentti",
        "description": "Avaa vaihtoehdot vieressä käyttäjä lähetetään spam tai insults.",
        "keywords": [
          "Estä Käyttäjä",
          "Piilota Käyttäjä"
        ]
      },
      {
        "title": "Valitse Piilota Käyttäjä alkaen Kanava",
        "description": "Valitse Piilota Käyttäjä alkaen Kanava. Heidän tulevaisuus kommentit pysy näkymätön asti muu katsojat päällä videosi.",
        "keywords": [
          "Kanava Piilota",
          "Yhteisö Turvallisuus"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Lähetetään Tako Mascot Ilme Tarrat -ssa Livekeskustelu & Kommentit",
    "summary": "Näytä sinun enthusiasm käyttäen virallinen animoitu tarrat Tako, cute sininen mascot, kanssa12expressions.",
    "steps": [
      {
        "title": "Napauta Tarra Kuvake -ssa Viesti Syöte Ruutu",
        "description": "Sisällä kommentti tai Livekeskustelu palkki, napauta tarra kuvake päällä oikea sivu.",
        "keywords": [
          "Tako Tarrat",
          "Mascot Expressions"
        ]
      },
      {
        "title": "Poimi Tako Tarra ja Lähetä",
        "description": "Valitse expressions tällainen kuin Rakasta, Excited, Thumbs-Ylös, tai Surprised asti pudota heitä sisään keskustelu.",
        "keywords": [
          "Tako Chibi",
          "Livekeskustelu"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Tekijät tai Käyttäjät kanssa @käsittele Tunnisteet",
    "summary": "Tunniste ystävät tai tekijät -ssa discussions joten he vastaanota suora vastaa ilmoitukset.",
    "steps": [
      {
        "title": "Kirjoita @ Seurattu tekijänä Käsittele Nimeä",
        "description": "Kun composing kommentti tai vastaa, kirjoita @ seurattu tekijänä ensimmäinen letters käyttäjänimi.",
        "keywords": [
          "Mainitse",
          "@käsittele"
        ]
      },
      {
        "title": "Valitse Tili alkaen Autocomplete",
        "description": "Napauta matching tili -ssa popup luettelo asti linkitä mainitse ilmoitus properly.",
        "keywords": [
          "Autocomplete",
          "Tunniste Ilmoitus"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Värit ja Näyttö Sijainti (Yläosa/Alaosa)",
    "summary": "Tyyli sinun Danmaku viesti kuin kiinnitetty yläosa/alaosa tekstitykset varten käännös muistiinpanot tai erityinen reaktiot.",
    "steps": [
      {
        "title": "Napauta Palette Kuvake Beside Danmaku Syöte",
        "description": "Kun typing Danmaku kommentti alla soitin, napauta väri palette kuvake.",
        "keywords": [
          "Danmaku Värit",
          "Teksti Sijainti"
        ]
      },
      {
        "title": "Valitse Väri ja Näytä Tila",
        "description": "Poimi teksti väri (valkoinen, cyan, sakura, gold) ja valitse Scroll, Korjattu Yläosa, tai Korjattu Alaosa tila.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Näytä Tila"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Kommentit Held varten Arvioi -ssa Tekijästudio",
    "summary": "Kommentit containing suspicious linkit tai sensitive ehdot ovat held asti sinä hyväksy tai poista heitä.",
    "steps": [
      {
        "title": "Avaa Kommentit -ssa Tekijästudio",
        "description": "Siirry asti Tekijästudio > Yhteisö > Held varten Arvioi välilehti.",
        "keywords": [
          "Held varten Arvioi",
          "Valvonta Jonota"
        ]
      },
      {
        "title": "Hyväksy, Poista, tai Merkitse kuin Spam",
        "description": "Napauta checkmark asti julkaise kommentti tai trash kuvake asti poista se permanently.",
        "keywords": [
          "Hyväksy Kommentti",
          "Poista Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Enabling tai Disabling Kommentit päällä Tietty Videot",
    "summary": "Tekijät voi keskeytä kommentit päällä individual video tai vaadi approval ennen julkaiseminen.",
    "steps": [
      {
        "title": "Avaa Video Tiedot -ssa Studio",
        "description": "Valitse kohdista video -ssa Tekijästudio > Sisältö ja avaa Kommentit & Arviot.",
        "keywords": [
          "Poista käytöstä Kommentit",
          "Strict Valvonta"
        ]
      },
      {
        "title": "Valitse Kommentti Visibility Käytäntö",
        "description": "Valitse Salli Kaikki, Pidä Potentially Inappropriate Kommentit, Pidä Kaikki, tai Poista käytöstä Kommentit.",
        "keywords": [
          "Pidä Kaikki",
          "Videon asetukset"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sorting Kommentit tekijänä Yläosa tai Uusin Ensimmäinen",
    "summary": "Vaihda kommentti sorting asti lue yläosa-äänestetty discussions tai valvo freshest elä reaktiot chronologically.",
    "steps": [
      {
        "title": "Napauta Lajittele -ssa Kommentti Ylätunniste",
        "description": "Alla videosoitin, napauta Lajittele kuvake beside Kommentit heading.",
        "keywords": [
          "Lajittele Kommentit",
          "Yläosa vastaan Uusin"
        ]
      },
      {
        "title": "Valitse Yläosa Kommentit tai Uusin Ensimmäinen",
        "description": "Valitse Uusin Ensimmäinen asti näytä saapuva kommentit -ssa reverse chronological tilaa.",
        "keywords": [
          "Chronological",
          "Yläosa Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Luominen ja Jakaminen5–60Toinen Video Leikkeet",
    "summary": "Käännä funny moments tai epic anime scenes sisään loopable5–60toinen shareable leikkeet.",
    "steps": [
      {
        "title": "Napauta Scissors (Leike) Painike Alla Soitin",
        "description": "Kun katselu video, scroll toiminta row beneath otsikoi ja napauta Luo Leike.",
        "keywords": [
          "Luo Leike",
          "Epic Hetki"
        ]
      },
      {
        "title": "Valitse Aika Alue, Lisää Otsikoi, ja Jaa",
        "description": "Aseta kesto välillä5ja60sekuntia, otsikoi sinun leike, ja napauta Jaa Leike.",
        "keywords": [
          "Leike Linkitä",
          "60-Toinen Alue"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "Miten Tykkää ja En tykkää Affect Suositukset",
    "summary": "Tykkää ja En tykkää signals viritä sinun Etusivu suositukset kun tarjoaminen yksityinen tekijä palaute.",
    "steps": [
      {
        "title": "Napauta Thumbs Ylös asti Tallenna asti Tykätyt videot",
        "description": "Videot sinä tykkää ovat automaattisesti tallennettu asti sinun Tykätyt videot soittolista -ssa Kirjasto.",
        "keywords": [
          "Tykätyt videot",
          "Tykkäyspainike"
        ]
      },
      {
        "title": "En tykkää Counts Pysy Yksityinen",
        "description": "En tykkää counts pysy yksityinen varten tekijä evaluation -ssa Studio ja ovat piilotettu publicly.",
        "keywords": [
          "Yksityinen Palaute",
          "En tykkää"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Managing Kommentti Vastaa ja Yhteisö Toiminta Ilmoitukset",
    "summary": "Valitse onko asti vastaanota hälytykset varten vastaukset, maininnat, tai yhteisö polls alkaen tilattu kanavat.",
    "steps": [
      {
        "title": "Avaa Sovellus Ilmoitus Asetukset",
        "description": "Napauta bell kuvake, sitten napauta gear kuvake päällä Ilmoitukset sivu.",
        "keywords": [
          "Vastaa Hälytykset",
          "Ilmoitus Bell"
        ]
      },
      {
        "title": "Kytkin Ilmoitus Luokat",
        "description": "Kytkin Vastaukset asti minun kommentit, Maininnat, ja Yhteisö Julkaisut kuin desired.",
        "keywords": [
          "Maininnat",
          "Yhteisö Julkaisut"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Lisääminen Mukautettu Estetty Sanat varten Livekeskustelu Valvonta",
    "summary": "Automaattisesti suodata ulkoinen linkit, gambling spam, ja profanity käyttäen kanava-laaja blocklists.",
    "steps": [
      {
        "title": "Avaa Estetty Sanat -ssa Yhteisö Asetukset",
        "description": "Siirry asti Tekijästudio > Asetukset > Yhteisö > Automated Suodattimet.",
        "keywords": [
          "Estetty Sanat",
          "Automated Suodattimet"
        ]
      },
      {
        "title": "Separate Avainsanat tekijänä Commas ja Ota käyttöön Estä Linkit",
        "description": "Syötä comma-separated estetty ehdot ja ota käyttöön Estä URLs -ssa uusi kommentit.",
        "keywords": [
          "Estä URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting Arvioi Jos Sinun Kommentti Oli Mistakenly Poistettu",
    "summary": "Jos respectful anime kommentti oli held due asti false-positiivinen avainsana matching, sinä voi lähetä se varten arvioi.",
    "steps": [
      {
        "title": "Tarkista Kommentti Removal Huomaa",
        "description": "Avaa järjestelmä huomaa regarding held tai poistettu kommentti ja arvioi liputettu osa.",
        "keywords": [
          "Kommentti Arvioi",
          "Tekoäly Suodata"
        ]
      },
      {
        "title": "Lähetä Teksti Appeal asti Yhteisö Tuki",
        "description": "Käytä Ohjekeskus yhteystieto muodosta alla Kommentit & Danmaku kanssa snippet sinun viesti.",
        "keywords": [
          "Kommentti Appeal",
          "Ohjekeskus"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Understanding Minun KuroCoin Digitaalinen Currency ja Vaihda Arvioi",
    "summary": "KuroCoin on KuroTube's virallinen digitaalinen currency, korjattu klo1KuroCoin = Rp1,000(tai $0.10) varten tekijä tuki transactions.",
    "steps": [
      {
        "title": "Avaa Minun KuroCoin Lompakko",
        "description": "Avaa navigointi Drawer tai Sidebar ja valitse Minun KuroCoin.",
        "keywords": [
          "Minun KuroCoin",
          "Vaihda Arvioi"
        ]
      },
      {
        "title": "Valvo Aktiivinen Saldo ja Monthly Historia",
        "description": "Päällä lompakko dashboard, näytä Yhteensä KuroCoin, Withdrawable Saldo, ja Saldo Alla Arvioi.",
        "keywords": [
          "Yhteensä KuroCoin",
          "Withdrawable Saldo"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Miten asti Yläosa Ylös KuroCoin Bundles alkaen Lompakko Sivu",
    "summary": "Yläosa ylös sinun KuroCoin saldo kanssa tiered bundles tuo sisällytä bonus kolikot varten lähetetään lahjat ja subscribing asti VIP kanavat.",
    "steps": [
      {
        "title": "Napauta Osta Kolikot -ssa Lompakko",
        "description": "Avaa Minun KuroCoin sivu ja napauta Osta Kolikot painike.",
        "keywords": [
          "Yläosa Ylös",
          "Osta Kolikot"
        ]
      },
      {
        "title": "Valitse Kolikko Bundle ja Maksu Menetelmä",
        "description": "Valitse sinun desired bundle, valitse QRIS tai E-Lompakko maksu menetelmä, ja vahvista.",
        "keywords": [
          "Kolikko Bundle",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Opasta asti Yläosa-Ylös Maksut Käyttäen Dynamic QRIS Koodit",
    "summary": "KuroTube's Dynamic QRIS järjestelmä generates ainutlaatuinen QR koodi per transaction compatible kanssa Indonesia banking apps ja e-lompakot.",
    "steps": [
      {
        "title": "Valitse QRIS klo Checkout",
        "description": "-ssa Yläosa Ylös maksu modal, valitse QRIS asti luo dynamic QR koodi kanssa tarkka payable määrä.",
        "keywords": [
          "Dynamic QRIS",
          "Skannaa QR"
        ]
      },
      {
        "title": "Skannaa tai Tallenna QR Kuva Ennen Expiration",
        "description": "Skannaa QR koodi käyttäen sinun mobiili banking tai e-lompakko sovellus sisällä näytetty maksu countdown.",
        "keywords": [
          "Mobiili Banking",
          "Maksu Ikkuna"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Miten asti Yläosa Ylös Käyttäen GoPay Digitaalinen Lompakko",
    "summary": "Täydellinen KuroCoin yläosa-ups nopeasti käyttäen GoPay tili linkitetty päällä sinun Android soita.",
    "steps": [
      {
        "title": "Valitse GoPay alkaen Maksu Menetelmät",
        "description": "Päällä KuroCoin checkout näyttö, valitse GoPay ja napauta Jatka asti Maksu.",
        "keywords": [
          "GoPay",
          "Instant Maksu"
        ]
      },
      {
        "title": "Authorize kanssa Sinun Gojek Kiinnitä",
        "description": "Vahvista invoice breakdown ja syötä sinun GoPay Kiinnitä asti transaction tila päivitykset asti Valmis.",
        "keywords": [
          "GoPay Kiinnitä",
          "Vahvista Veloita"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Miten asti Yläosa Ylös Käyttäen DANA Digitaalinen Lompakko",
    "summary": "Käytä sinun DANA saldo tai linkitetty bank kortti sisällä DANA asti osta KuroCoin bundles kanssa nolla piilotettu fees.",
    "steps": [
      {
        "title": "Valitse DANA Maksu Menetelmä",
        "description": "Napauta DANA -ssa Minun KuroCoin maksu selector.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Vahvista Soita Numero ja DANA Kiinnitä",
        "description": "Seuraa suojattu redirect asti DANA checkout ja vahvista sinun Kiinnitä asti vastaanota kolikot instantly.",
        "keywords": [
          "DANA Kiinnitä",
          "Instant Kolikot"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Miten asti Yläosa Ylös Käyttäen OVO Digitaalinen Lompakko",
    "summary": "Maksa varten KuroCoin bundles käyttäen sinun OVO-rekisteröity soita numero kautta OVO työnnä ilmoitus approval.",
    "steps": [
      {
        "title": "Valitse OVO ja Syötä Rekisteröity Soita Numero",
        "description": "Valitse OVO päällä maksu näyttö ja syötä mobiili numero linkitetty asti sinun OVO tili.",
        "keywords": [
          "OVO",
          "Työnnä Ilmoitus"
        ]
      },
      {
        "title": "Hyväksy Maksu -ssa OVO Sovellus Sisällä60Sekuntia",
        "description": "Avaa saapuva OVO työnnä hälytä päällä sinun soita ja napauta Maksa ennen60-toinen timer vanhenee.",
        "keywords": [
          "Vahvista OVO",
          "60Sekuntia"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Miten asti Yläosa Ylös Käyttäen ShopeePay ja LinkAja",
    "summary": "Tuki sinun suosikki anime tekijät seamlessly käyttäen sinun ShopeePay tai LinkAja saldo suoraan alkaen lompakko.",
    "steps": [
      {
        "title": "Valitse ShopeePay tai LinkAja Logo",
        "description": "-ssa KuroCoin Yläosa Ylös muodosta, napauta ShopeePay tai LinkAja ja paina Maksa Nyt.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Täydellinen Maksu -ssa Linkitetty Lompakko Sovellus",
        "description": "Syötä sinun e-lompakko tietoturva Kiinnitä ja palaa asti KuroTube asti näe sinun päivitetty saldo.",
        "keywords": [
          "Tietoturva Kiinnitä",
          "Saldo Päivitä"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Lähetetään Animoitu Lahjat ja Tuki Tarrat Aikana Elä Striimit",
    "summary": "Näytä suora appreciation asti streamers ja anime tekijät aikana elä broadcasts kanssa animoitu KuroCoin lahjat.",
    "steps": [
      {
        "title": "Napauta Lahja Ruutu Kuvake -ssa Livekeskustelu",
        "description": "Kun katselu Suora lähetys tai Ensi-ilta, napauta lahja kuvake beside livekeskustelu syöte.",
        "keywords": [
          "Animoitu Lahja",
          "Livekeskustelu"
        ]
      },
      {
        "title": "Poimi Lahja ja Vahvista Lähetä",
        "description": "Valitse lahja tier -ssa KuroCoin ja napauta Lähetä. erityinen animaatio plays päällä näyttö varten kaikki katselu.",
        "keywords": [
          "Lähetä Lahja",
          "Tekijä Tuki"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Lähetetään Korostettu Super Danmaku Viestit -ssa Videot & Elä",
    "summary": "Super Danmaku pins sinun kysy tai huuda-ulos asti yläosa keskustelu kanssa vibrant korostettu tausta.",
    "steps": [
      {
        "title": "Valitse Korosta Viesti -ssa Tuki Valikko",
        "description": "Napauta KuroCoin kuvake -ssa Livekeskustelu palkki ja valitse Super Danmaku / Korosta Viesti.",
        "keywords": [
          "Super Danmaku",
          "Korosta Viesti"
        ]
      },
      {
        "title": "Kirjoita Viesti, Valitse Väri Tier, ja Lähetä",
        "description": "Higher KuroCoin tiers pidä sinun korostettu viesti kiinnitetty klo yläosa keskustelu varten longer.",
        "keywords": [
          "Väri Tier",
          "Kiinnitä Viesti"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing asti VIP Kanava Memberships",
    "summary": "Avaa lukitus jäsenet-vain videot, loyalty merkit beside sinun nimeä, ja yksinoikeudellinen tekijä tarra packs läpi monthly memberships.",
    "steps": [
      {
        "title": "Napauta Liity Painike päällä Kanava Sivu",
        "description": "Vieraile sinun suosikki tekijä's kanava ja napauta Liity vieressä Tilaa painike.",
        "keywords": [
          "VIP Jäsenyys",
          "Liity Painike"
        ]
      },
      {
        "title": "Valitse VIP Tier ja Vahvista kanssa KuroCoin",
        "description": "Arvioi jokainen Tier's perks ja vahvista monthly laskutus käyttäen sinun KuroCoin saldo.",
        "keywords": [
          "VIP Tier",
          "Jäsenet-Vain Videot"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Monetization Eligibility Requirements varten KuroTube Tekijät",
    "summary": "Opi tilaaja thresholds, katso-tunti targets, ja käytäntö requirements tarvitaan asti ota käyttöön KuroCoin monetization.",
    "steps": [
      {
        "title": "Tapaa1,000Tilaaja ja Katso-Tunti Threshold",
        "description": "Saavuta vähintään1,000tilaajat along kanssa4,000säännöllinen katso tuntia tai3million KuroShorts katselukerrat -ssa90päivät.",
        "keywords": [
          "Monetization Requirements",
          "4,000Katso Tuntia"
        ]
      },
      {
        "title": "Käytä varten Arvioi -ssa Studio Ansaitse Välilehti",
        "description": "Ota käyttöön 2FA, ylläpidä nolla aktiivinen käytäntö strikes, ja napauta Käytä Nyt -ssa Studio Monetization välilehti.",
        "keywords": [
          "Monetization Arvioi",
          "Tekijästudio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Withdrawable Saldo vastaan. Saldo Alla Arvioi Selitetty",
    "summary": "Ymmärtä miksi newly vastaanotettu lahjat tai royalties temporarily näytä kuin Alla Arvioi ennen moving asti Withdrawable Saldo.",
    "steps": [
      {
        "title": "Tarkista Saldo Breakdown -ssa Minun KuroCoin",
        "description": "Tarkista two pää saldo kortit: Withdrawable KuroCoin ja KuroCoin Alla Arvioi.",
        "keywords": [
          "Alla Arvioi",
          "Tietoturva Clearing"
        ]
      },
      {
        "title": "Odota varten72-Tunti Tietoturva Clearing Ikkuna",
        "description": "Uusi tekijä ansiot undergo anti-fraud verification varten1–3business päivät ennen clearing sisään Withdrawable Saldo.",
        "keywords": [
          "Royalty Verification",
          "Valmis asti Nosta"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Saldo asti Paikallinen Bank Tili",
    "summary": "Käteinen ulos sinun KuroCoin tekijä ansiot suoraan sisään sinun bank tili sisällä1business päivä.",
    "prerequisites": "Withdrawable Saldo meets vähimmäis payout threshold ja KYC identiteetti verification on täydellinen.",
    "steps": [
      {
        "title": "Napauta Nosta -ssa Minun KuroCoin",
        "description": "Avaa Minun KuroCoin ja napauta Nosta painike.",
        "keywords": [
          "Withdrawal",
          "Käteinen Ulos"
        ]
      },
      {
        "title": "Syötä Kolikko Määrä ja Destination Bank Tili",
        "description": "Valitse sinun bank (BCA, Mandiri, BRI, BNI, jne..), syötä tili rekisteröity alla sinun omista nimeä, ja vahvista.",
        "keywords": [
          "Bank Tili",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Saldo asti Vahvistettu E-Lompakko",
    "summary": "-ssa addition asti bank transfers, tekijät voi käteinen ulos ansiot suoraan asti GoPay, DANA, tai OVO.",
    "steps": [
      {
        "title": "Valitse E-Lompakko -ssa Withdrawal Muodosta",
        "description": "Päällä Minun KuroCoin withdrawal näyttö, vaihda payout menetelmä asti E-Lompakko.",
        "keywords": [
          "E-Lompakko Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Vahvista Tili Holder Soita Numero",
        "description": "Varmista sinun e-lompakko tili on täysin vahvistettu/päivitetty joten payout rajat ovat ei hylätty.",
        "keywords": [
          "Vahvistettu Lompakko",
          "Soita Numero"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Tekijä Identiteetti Verification (KYC) Ennen Ensimmäinen Payout",
    "summary": "Identiteetti verification protects tekijä ansiot vastaan luvaton withdrawals ja complies kanssa financial regulations.",
    "steps": [
      {
        "title": "Avaa KYC Muodosta -ssa Lompakko Asetukset",
        "description": "Siirry asti Minun KuroCoin > Tekijä Identiteetti Verification.",
        "keywords": [
          "Tekijä KYC",
          "Funds Tietoturva"
        ]
      },
      {
        "title": "Lataa Tyhjennä Hallitus-Issued Tunnus",
        "description": "Tallenna sinun Tunnus kortti tai passport -ssa bright lighting along kanssa nopea selfie tarkista. Arvostelut täydellinen sisällä24tuntia.",
        "keywords": [
          "Tunnus Verification",
          "Selfie Tarkista"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Katselu Monthly Transaction Historia ja Virallinen Invoices",
    "summary": "Seuraa kaikki saapuva ja lähtevä KuroCoin toiminta tekijänä kuukausi ja avaa digitaalinen invoices täydellinen kanssa tilaa numerot.",
    "steps": [
      {
        "title": "Valitse Kuukausi Alla Monthly KuroCoin Yhteenveto",
        "description": "Päällä Minun KuroCoin sivu, napauta kuukausi selector tai Näytä kaikki Kuukautta asti tarkasta sinun täydellinen ledger.",
        "keywords": [
          "Monthly Historia",
          "Income Suodata"
        ]
      },
      {
        "title": "Napauta Mikä tahansa Transaction Row asti Näytä Invoice",
        "description": "Napauta mikä tahansa transaction row asti avaa Virallinen Transaction Invoice modal kanssa täysi tilaa Tunnus ja tila.",
        "keywords": [
          "Virallinen Invoice",
          "Tilaa Numero"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Odottaa KuroCoin Ostokset tai Puuttuu Saldo",
    "summary": "Jos sinun bank tai e-lompakko oli debited mutta sinun KuroCoin saldo hasn't päivitetty vielä, seuraa nämä synkronoi checks.",
    "steps": [
      {
        "title": "Odota5Minuuttia ja Päivitä Lompakko Sivu",
        "description": "Reopen Minun KuroCoin ja tarkista onko tilaa numero appears -ssa sinun transaction historia.",
        "keywords": [
          "Puuttuu Saldo",
          "Odottaa Tilaa"
        ]
      },
      {
        "title": "Yhteystieto Tuki kanssa Sinun Maksu Receipt",
        "description": "Jos kolikot haven't saapui jälkeen15minuuttia, lähetä tilaa numero ja maksu kuvakaappaus kautta Ohjekeskus.",
        "keywords": [
          "Maksu Receipt",
          "Laskutus Tuki"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Refund Käytäntö ja Luvaton Transaction Disputes",
    "summary": "Opi mikä kolikko ostokset pätevyys varten refunds ja miten asti ilmoita luvaton tili charges.",
    "steps": [
      {
        "title": "Vahvista Kolikot Pysy Unused",
        "description": "Refund pyynnöt toukokuu olla filed sisällä48tuntia osta toimitettu kolikko saldo remains untouched.",
        "keywords": [
          "KuroCoin Refund",
          "48Tuntia"
        ]
      },
      {
        "title": "Lähetä Refund Ticket -ssa Ohjekeskus",
        "description": "Sisällytä Transaction Tunnus ja syy joten meidän laskutus tiimi voi arvioi refund eligibility.",
        "keywords": [
          "Transaction Tunnus",
          "Laskutus Tiimi"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Understanding Vähimmäis Payouts, Clearing Fees, ja Withdrawal Taxes",
    "summary": "Arvioi vähimmäis withdrawal amounts ja transparent clearing tai bank fee breakdowns ennen initiating payout.",
    "steps": [
      {
        "title": "Tarkasta Yhteenveto Ennen Confirming Withdrawal",
        "description": "Nosta muodosta selvästi breaks down gross määrä, clearing fee, ja net payout ennen vahvistus.",
        "keywords": [
          "Vähimmäis Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": "Tapaa50KuroCoin Vähimmäis Threshold",
        "description": "Varmista sinun Withdrawable Saldo on vähintään50KuroCoin (Rp50,000/ $5.00) asti ota käyttöön payout vahvistus.",
        "keywords": [
          "50KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Enabling Dedicated Transaction Tietoturva Kiinnitä varten Minun KuroCoin",
    "summary": "Lisää6-digit Kiinnitä requirement ennen lähetetään korkea-arvo lahjat, ostaminen kolikot, tai withdrawing tekijä payouts.",
    "steps": [
      {
        "title": "Avaa Lompakko Tietoturva Asetukset",
        "description": "Napauta gear kuvake -ssa Minun KuroCoin ja valitse Aseta Lompakko Kiinnitä.",
        "keywords": [
          "Lompakko Kiinnitä",
          "Transaction Tietoturva"
        ]
      },
      {
        "title": "Aseta Ainutlaatuinen6-Digit Kiinnitä",
        "description": "Valitse non-ilmeinen6-digit combination ja vältä birthdates asti pidä sinun saldo suojattu.",
        "keywords": [
          "6-Digit Kiinnitä",
          "Saldo Suojaus"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Understanding Ad Revenue Jaa ja Fani Tuki Splits",
    "summary": "KuroTube tarjoukset tekijät competitive revenue jaa poikki video ads, VIP memberships, ja KuroCoin lahjat.",
    "steps": [
      {
        "title": "Arvioi Revenue Jaa Percentages -ssa Studio",
        "description": "Avaa Tekijästudio > Ansaitse asti tarkasta tarkka net revenue jaa ratios varten jokainen monetization striimaa.",
        "keywords": [
          "Revenue Jaa",
          "Ad Royalties"
        ]
      },
      {
        "title": "Valvo Päivittäinen Revenue Estimates",
        "description": "Estimated royalties päivitä jokainen24tuntia ja finalize cleanly klo lopeta jokainen kalenteri kuukausi.",
        "keywords": [
          "Monthly Reconciliation",
          "Net Ansiot"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Ostaminen ja Lähetetään Yksinoikeudellinen Anime Tarra Packs alkaen Yhteisö Tallenna",
    "summary": "Käytä KuroCoin asti avaa lukitus rajoitettu-edition anime tarra bundles usable poikki kommentti ketjut ja elä keskustelut päällä KuroTube.",
    "steps": [
      {
        "title": "Avaa Tarra Catalog alkaen Tarra Picker",
        "description": "Napauta tarra kuvake -ssa kommentit ja paina cart (+) painike asti selaa premium packs.",
        "keywords": [
          "Yksinoikeudellinen Tarrat",
          "Yhteisö Tallenna"
        ]
      },
      {
        "title": "Redeem kanssa KuroCoin ja Lataa Pakkaa",
        "description": "Valitse sinun suosikki tarra pakkaa, vahvista KuroCoin osta, ja aloita käyttäen heitä permanently.",
        "keywords": [
          "Tarra Bundle",
          "Redeem Kolikot"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Managing Aktiivinen VIP Memberships ja Canceling Automaattinen-Renewal",
    "summary": "Arvioi kaikki aktiivinen kanava memberships ja käännä pois päältä seuraava-kuukausi automaattinen-renewal anytime ilman rangaistus.",
    "steps": [
      {
        "title": "Avaa VIP Memberships -ssa Sinun Lompakko",
        "description": "Siirry asti Minun KuroCoin > Aktiivinen Memberships tai avaa Memberships välilehti päällä profiilisi.",
        "keywords": [
          "Hallitse Memberships",
          "Automaattinen-Renewal"
        ]
      },
      {
        "title": "Valitse Peruuta Renewal",
        "description": "Napauta kanava ja valitse Poista käytöstä Automaattinen-Renewal. Sinun VIP perks pysy aktiivinen läpi lopeta nykyinen laskutus cycle.",
        "keywords": [
          "Peruuta VIP",
          "Laskutus Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Vaihtaminen Lompakko Näytä Currency Välillä IDR ja USD",
    "summary": "Estimated KuroCoin fiat equivalents automaattisesti adapt asti sinun sovellus kieli ja currency asetus.",
    "steps": [
      {
        "title": "Tarkista Arvioi Tiedot -ssa Minun KuroCoin",
        "description": "Napauta tiedot (minä) kuvake -ssa Minun KuroCoin ylätunniste asti näytä korjattu equivalents Rp1,000ja $0.10per kolikko.",
        "keywords": [
          "IDR USD Conversion",
          "Korjattu Arvioi"
        ]
      },
      {
        "title": "Muuta Kieli tai Currency Asetus -ssa Asetukset",
        "description": "Vaihda välillä Englanti ja Indonesia -ssa Asetukset > Näytä & Kieli asti päivitä ensisijainen näytä currency.",
        "keywords": [
          "Currency Muoto",
          "Alue Asetukset"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Tapahtuma Palkinnot ja KuroCoin Bonus Vouchers",
    "summary": "Redeem virallinen promo koodit alkaen KuroCon yhteisö tapahtumat tai tekijä giveaways asti lunasta bonus KuroCoin.",
    "steps": [
      {
        "title": "Avaa Redeem Koodi -ssa Minun KuroCoin",
        "description": "Scroll down Minun KuroCoin ja napauta Redeem Voucher Koodi.",
        "keywords": [
          "Voucher Koodi",
          "Tapahtuma Bonus"
        ]
      },
      {
        "title": "Syötä Virallinen Promo Koodi ja Lunasta",
        "description": "Syötä isot kirjaimet promo koodi accurately ennen seasonal tapahtuma ikkuna closes.",
        "keywords": [
          "KuroCon",
          "Lunasta Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Maksuton KuroCoin Generator Scams ja Phishing Linkit",
    "summary": "Suojaa tilisi tekijänä ei koskaan syöttäminen salasanat tai OTP koodit päällä kolmas-party sites promising maksuton KuroCoin.",
    "steps": [
      {
        "title": "Beware Generator Sites ja Suspicious DMs",
        "description": "KuroTeam ei koskaan distributes KuroCoin läpi ulkoinen verkkosivustot asking varten sinun kirjautuminen credentials tai verification deposits.",
        "keywords": [
          "Anti-Phishing",
          "Kolikko Scam"
        ]
      },
      {
        "title": "Ilmoita Scam Tilit asti Tietoturva",
        "description": "Välittömästi ilmoita spam kommentit promoting kolikko generators ja muuta salasanasi jos sinä avattu mikä tahansa suspicious linkitä.",
        "keywords": [
          "Phishing Ilmoita",
          "Lompakko Tietoturva"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "Miten asti Luo Uusi Anime Soittolista ja Lisää Videot",
    "summary": "Järjestä avaaminen teemat, suosikki jaksot, tai animaatio opetukset sisään neat themed soittolistat.",
    "steps": [
      {
        "title": "Napauta Tallenna päällä Soitin tai Video Kortti",
        "description": "Valitse Tallenna / Lisää soittolistalle kuvake alla soitin tai sisällä video kortti three-dot valikko.",
        "keywords": [
          "Luo soittolista",
          "Tallenna Video"
        ]
      },
      {
        "title": "Napauta + Uusi Soittolista ja Syötä Otsikoi",
        "description": "Syötä soittolista nimeä, poimi tietosuoja taso (Julkinen, Listaamaton, tai Yksityinen), ja napauta Luo.",
        "keywords": [
          "Uusi Soittolista",
          "Soittolista Tietosuoja"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Soittolista Videot ja Asettaminen Mukautettu Cover Pikkukuva",
    "summary": "Tilaa jaksot sequentially tai aseta sinun paras video kehys kuin soittolista cover pikkukuva.",
    "steps": [
      {
        "title": "Avaa Soittolista Tiedot -ssa Kirjasto",
        "description": "Siirry asti Soittolistat alkaen sidebar ja avaa soittolista sinä toivo asti muokkaa.",
        "keywords": [
          "Video Tilaa",
          "Soittolista Tiedot"
        ]
      },
      {
        "title": "Vedä Tunnukset Beside Videot asti Reorder",
        "description": "Paina ja vedä two-line käsittele beside mikä tahansa kohde asti reorder, tai valitse Aseta kuin Soittolista Pikkukuva alkaen three-dot valikko.",
        "keywords": [
          "Vedä ja Pudota",
          "Soittolista Pikkukuva"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Ystävät asti Co-Hallitse Collaborative Soittolista",
    "summary": "Collaborative soittolistat salli useita käyttäjät asti lisää musiikki videot tai anime suositukset asti sama jaettu luettelo.",
    "steps": [
      {
        "title": "Avaa Muokkaa Soittolista Asetukset ja Ota käyttöön Yhteistyö",
        "description": "Napauta pencil kuvake päällä sinun soittolista ja avaa Collaborators.",
        "keywords": [
          "Collaborative Soittolista",
          "Kutsu Ystävät"
        ]
      },
      {
        "title": "Jaa Collaborator Kutsu Linkitä",
        "description": "Kytkin Collaborators Voi Lisää Videot päällä ja kopioi kutsu linkitä asti lähetä asti ystävät.",
        "keywords": [
          "Kutsu Linkitä",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "Käyttäen Katso myöhemmin asti Tallenna Videot varten Sinun Jonota",
    "summary": "Nopeasti tallenna kirjanmerkki interesting videot päällä Etusivu asti Katso myöhemmin joten sinä tee ei menetä seuraa heitä kun busy.",
    "steps": [
      {
        "title": "Napauta Clock Kuvake tai Three-Dot Valikko",
        "description": "Avaa three-dot valikko päällä mikä tahansa video kortti ja valitse Tallenna asti Katso myöhemmin.",
        "keywords": [
          "Katso myöhemmin",
          "Tallenna Jonota"
        ]
      },
      {
        "title": "Tyhjennä Katsottu Videot",
        "description": "Avaa Katso myöhemmin ja valitse Poista Katsottu Videot asti pidä sinun jonota tidy.",
        "keywords": [
          "Poista Katsottu",
          "Katso Jonota"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Toisto Automaattisesti Alkaen Missä Sinä Poistui Pois päältä",
    "summary": "KuroTube remembers sinun viimeinen toisto aikaleima joten videot jatka oikea missä sinä poistui pois päältä kun reopened.",
    "steps": [
      {
        "title": "Tarkista Edisty Palkki päällä Video Pikkukuvat",
        "description": "Osittain katsottu videot näytä cyan edisty palkki along alaosa edge pikkukuva.",
        "keywords": [
          "Jatka Toisto",
          "Viimeinen Sijainti"
        ]
      },
      {
        "title": "Napauta Video asti Jatka Automaattisesti",
        "description": "Reopen video alkaen Etusivu tai Historia asti poimi ylös välittömästi alkaen tallennettu aikaleima.",
        "keywords": [
          "Edisty Palkki",
          "Jatka"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Managing Sinun Tykätyt videot Luettelo ja Filtering tekijänä Luokka",
    "summary": "Revisit jokainen anime MV, OST, tai arvioi sinä tykätty -ssa yksi järjestetty kirjasto sivu.",
    "steps": [
      {
        "title": "Avaa Tykätyt videot -ssa Kirjasto",
        "description": "Napauta Tykätyt videot -ssa Sidebar tai Navigointi Drawer.",
        "keywords": [
          "Tykätyt videot",
          "Kirjasto"
        ]
      },
      {
        "title": "Toista Kaikki Sequentially tai Shuffle",
        "description": "Napauta Toista Kaikki tai Shuffle asti toista läpi sinun suosikit continuously.",
        "keywords": [
          "Toista Kaikki",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Lataaminen Koko Soittolista Offline varten Pitkä Trips",
    "summary": "Tallenna aika ennen flights tai kouluta rides tekijänä lataaminen koko soittolista jaksot -ssa yksittäinen napauta.",
    "steps": [
      {
        "title": "Avaa Soittolista asti Lataa",
        "description": "Avaa mikä tahansa soittolista tiedot sivu containing offline-oikeutettu videot.",
        "keywords": [
          "Lataa Soittolista",
          "Matkusta"
        ]
      },
      {
        "title": "Napauta Lataa -ssa Soittolista Ylätunniste",
        "description": "Napauta downward arrow kuvake klo yläosa soittolista ja poimi sinun preferred tarkkuus.",
        "keywords": [
          "Offline Tarkkuus",
          "Erä Lataa"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Offline Lataukset asti Wi-Fi Vain",
    "summary": "Estä suuri jakso lataukset alkaen draining cellular tiedot tekijänä limiting lataukset asti Wi-Fi networks.",
    "steps": [
      {
        "title": "Avaa Sovellus Lataa Asetukset",
        "description": "Siirry asti Profiili > Lataukset ja napauta Gear kuvake -ssa yläosa oikea.",
        "keywords": [
          "Wi-Fi Vain",
          "Lataa Asetukset"
        ]
      },
      {
        "title": "Ota käyttöön Lataa yli Wi-Fi Vain",
        "description": "Vaihda päällä Lataa yli Wi-Fi Vain joten queues keskeytä automaattisesti päällä cellular tiedot.",
        "keywords": [
          "Automaattinen Keskeytä",
          "Tallenna Tiedot"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "Käyttäen Älykäs Lataukset Tailored asti Sinun Kiinnostuksen kohteet",
    "summary": "Älykäs Lataukset automaattisesti saves upcoming jaksot tai curated picks kun charging päällä Wi-Fi.",
    "steps": [
      {
        "title": "Ota käyttöön Älykäs Lataukset -ssa Lataukset",
        "description": "Avaa Lataukset > Asetukset ja käännä päällä Älykäs Lataukset.",
        "keywords": [
          "Älykäs Lataukset",
          "Automatic"
        ]
      },
      {
        "title": "Aseta Enimmäis Tallennustila Cap",
        "description": "Aseta tallennustila cap (tällainen kuin2GB tai5GB) joten sinun laite tallennustila ei koskaan fills ylös unexpectedly.",
        "keywords": [
          "Tallennustila Cap",
          "Laite Tallennustila"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Offline Video Licenses Jälkeen30Päivät",
    "summary": "Offline tallennettu videot vaadi brief internet tarkista jokainen30päivät asti vahvista lisenssi validity.",
    "steps": [
      {
        "title": "Yhdistä asti Aktiivinen Internet-yhteys",
        "description": "Yhdistä sinun soita asti Wi-Fi tai mobiilidata varten muutama sekuntia ja käynnistä KuroTube.",
        "keywords": [
          "Offline Lisenssi",
          "30Päivät"
        ]
      },
      {
        "title": "Avaa Lataukset varten Automatic Renewal",
        "description": "Sinun lataukset luettelo automaattisesti refreshes offline toisto certificates varten another30päivät.",
        "keywords": [
          "Uusi Varmenne",
          "Lataukset"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Poistaminen Tietty Ladattu Videot tai Freeing Offline Tallennustila",
    "summary": "Maksuton ylös Android tallennustila tila tekijänä poistaminen ladattu videot sinä on jo valmis katselu.",
    "steps": [
      {
        "title": "Avaa Lataukset Sivu",
        "description": "Siirry asti Profiili > Lataukset asti näytä tiedosto koko jokainen tallennettu video.",
        "keywords": [
          "Poista Lataa",
          "Maksuton Tallennustila"
        ]
      },
      {
        "title": "Napauta Three Dots ja Valitse Poista alkaen Lataukset",
        "description": "Sinä voi myös napauta Poista Kaikki Lataukset -ssa Lataa Asetukset asti tyhjennä kaikki tallennettu tiedostot klo kerran.",
        "keywords": [
          "Tiedosto Koko",
          "Poista Kaikki"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Vakio vastaan. HD Laatu varten Offline Lataukset",
    "summary": "Saldo lataa tiedosto koko vastaan käytettävissä laite tallennustila ennen tallennetaan videot offline.",
    "steps": [
      {
        "title": "Avaa Lataa Laatu Asetukset",
        "description": "Siirry asti Lataukset > Asetukset > Lataa Laatu.",
        "keywords": [
          "Lataa Laatu",
          "480p vastaan 720p"
        ]
      },
      {
        "title": "Valitse Kysy Jokainen Aika tai Aseta Oletus Laatu",
        "description": "Valitse 480p varten compact tiedostot (~120MB per jakso) tai 720p/1080p varten crisp HD toisto.",
        "keywords": [
          "Compact Koko",
          "Kysy Jokainen Aika"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Managing Tilattu Kanavat ja Julkaise Bell Ilmoitukset",
    "summary": "Hallitse anime kanavat sinä seuraa ja poimi mikä ones lähetä instant bell hälytykset päällä uusi lataukset.",
    "steps": [
      {
        "title": "Avaa Tilaukset ja Napauta Kaikki",
        "description": "Avaa Tilaukset ja napauta Kaikki tai Hallitse klo yläosa oikea kanavasi row.",
        "keywords": [
          "Tilaukset",
          "Bell Ilmoitus"
        ]
      },
      {
        "title": "Poimi Kaikki, Personalized, tai Ei mitään päällä Bell Kuvake",
        "description": "Napauta bell kuvake beside jokainen kanava asti mukauta instant lataa ilmoitukset.",
        "keywords": [
          "Kaikki ilmoitukset",
          "Hallitse Kanavat"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering Tilaukset Syötä tekijänä Pitkä Videot, Shortsit, tai Elä",
    "summary": "Käytä suodata chips päällä Tilaukset asti keskity päällä täysi jaksot ilman mixing -ssa lyhyt leikkeet.",
    "steps": [
      {
        "title": "Avaa Tilaukset Sivu",
        "description": "Napauta Tilaukset -ssa pää navigointi.",
        "keywords": [
          "Tilaukset Suodata",
          "Pitkä Videot"
        ]
      },
      {
        "title": "Napauta Suodata Chip Yllä Video Syötä",
        "description": "Poimi Tänään, Jatka Katselu, Unwatched, Elä, tai Julkaisut.",
        "keywords": [
          "Unwatched",
          "Suodata Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Poistaminen Yksittäinen Video alkaen Katseluhistoria Ilman Clearing Kaikki",
    "summary": "Poista accidentally clicked videot joten he tee ei influence sinun Etusivu anime suositukset.",
    "steps": [
      {
        "title": "Avaa Katseluhistoria",
        "description": "Avaa Profiili tai sidebar ja valitse Historia.",
        "keywords": [
          "Poista Historia",
          "Yksittäinen Kohde"
        ]
      },
      {
        "title": "Napauta Three Dots ja Valitse Poista alkaen Katseluhistoria",
        "description": "video on välittömästi poistettu alkaen sinun historia ja excluded alkaen tulevaisuus suositukset.",
        "keywords": [
          "Puhdista Suositukset",
          "Three-Dot Valikko"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Katso Rikko Muistutukset",
    "summary": "Suojaa sinun silmät aikana myöhässä-yö anime marathons kanssa automatic rikko kehotteet klo valittu intervals.",
    "steps": [
      {
        "title": "Avaa Aika Katsottu Asetukset -ssa Profiili",
        "description": "Siirry asti Asetukset > Näytä & Sovellus > Muistuta Minua asti Ota Rikko.",
        "keywords": [
          "Katso Rikko",
          "Eye Terveys"
        ]
      },
      {
        "title": "Aseta Rikko Muistutus Taajuus",
        "description": "Valitse jokainen30,60, tai90minuuttia. Toisto gently pauses asti näytä rikko muistutus.",
        "keywords": [
          "Rikko Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling Bedtime Muistutus",
    "summary": "Aseta bedtime aloita ja lopeta kertaa joten KuroTube reminds sinä asti kääri ylös myöhässä-yö katselu.",
    "steps": [
      {
        "title": "Avaa Bedtime Muistutus Asetukset",
        "description": "Siirry asti Asetukset > Näytä & Sovellus > Muistuta Minua Kun Se On Bedtime.",
        "keywords": [
          "Bedtime Muistutus",
          "Nuku Aikatauluta"
        ]
      },
      {
        "title": "Aseta Aloita Aika ja Odota Asti Video Finishes",
        "description": "Syötä sinun nuku tuntia ja ota käyttöön Odota asti video finishes ennen displaying muistutus.",
        "keywords": [
          "Odota Asti Viimeistele",
          "Bedtime Tuntia"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Lisääminen Yksittäinen Video asti Useita Soittolistat klo Kerran",
    "summary": "Määritä yksi video asti Suosikki Musiikki ja Animaatio References simultaneously alkaen yksittäinen valintaikkuna.",
    "steps": [
      {
        "title": "Avaa Tallenna asti Soittolista Valintaikkuna",
        "description": "Napauta Tallenna alla soitin tai -ssa video kortti valikko.",
        "keywords": [
          "Multi-Soittolista",
          "Checkboxes"
        ]
      },
      {
        "title": "Tarkista Kaikki Kohdista Soittolistat",
        "description": "Valitse checkboxes beside jokainen soittolista sinä halua, sitten sulje modal.",
        "keywords": [
          "Valitse Soittolistat",
          "Nopea Tallenna"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Haetaan varten Tietty Video Sisällä Pitkä Katseluhistoria",
    "summary": "Löydä videot sinä katsottu viikkoa sitten ilman manually scrolling läpi hundreds merkinnät.",
    "steps": [
      {
        "title": "Avaa Historia ja Napauta Hakuhistoria Palkki",
        "description": "Siirry asti Historia ja napauta Hae katseluhistoria klo yläosa.",
        "keywords": [
          "Hakuhistoria",
          "Päivämäärä Suodata"
        ]
      },
      {
        "title": "Kirjoita Anime Otsikoi tai Tekijä Avainsanat",
        "description": "luettelo suodattimet dynamically asti näytä matching mennyt videot.",
        "keywords": [
          "Historia Avainsanat",
          "Löydä Video"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Jakaminen Julkinen Soittolistat asti Communities ja Sosiaalinen Media",
    "summary": "Jaa sinun curated luettelo paras anime avaaminen teemat kanssa ystävät kautta yksittäinen puhdista soittolista linkitä.",
    "steps": [
      {
        "title": "Aseta Soittolista Tietosuoja asti Julkinen tai Listaamaton",
        "description": "Avaa sinun soittolista ja vahvista se on ei aseta asti Yksityinen joten muut voi näytä se.",
        "keywords": [
          "Jaa Soittolista",
          "Julkinen"
        ]
      },
      {
        "title": "Napauta Jaa -ssa Soittolista Ylätunniste",
        "description": "Napauta Jaa kuvake ja kopioi linkitä tai lähetä suoraan asti messaging apps.",
        "keywords": [
          "Kopioi linkki",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Tallennetaan Another Tekijä’s Soittolista asti Sinun Kirjasto",
    "summary": "Seuraa curated soittolistat alkaen muu kanavat joten uusi jaksot näy automaattisesti -ssa sinun Kirjasto.",
    "steps": [
      {
        "title": "Avaa Soittolista päällä Tekijä’s Kanava",
        "description": "Valitse Soittolistat välilehti päällä mikä tahansa kanava sivu ja avaa soittolista sinä halua.",
        "keywords": [
          "Tallenna Ulkoinen Soittolista",
          "Kirjasto"
        ]
      },
      {
        "title": "Napauta Lisää (+) Tallenna asti Kirjasto",
        "description": "Napauta Tallenna Soittolista joten se remains accessible -ssa sinun Kirjasto valikko.",
        "keywords": [
          "Kirjasto",
          "Automaattinen Päivitä"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Fixing Offline Lataukset Stuck klo0% tai Keskeytetty",
    "summary": "Jos lataa queues stall despite aktiivinen yhteys, päivitä jonota ja tarkista laite tallennustila ja Wi-Fi asetukset.",
    "steps": [
      {
        "title": "Tarkista Wi-Fi Vain Asetukset ja Maksuton Tallennustila",
        "description": "Tee varma Wi-Fi Vain on ei esto cellular lataukset ja vahvista vähintään500MB maksuton tila.",
        "keywords": [
          "Stalled Jonota",
          "Lataa0%"
        ]
      },
      {
        "title": "Keskeytä ja Jatka Lataa Jonota",
        "description": "Napauta stalled kohde -ssa Lataukset, valitse Keskeytä sitten Jatka, tai poista ja re-lataa.",
        "keywords": [
          "Keskeytä ja Jatka",
          "Re-lataa"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "Käyttäen Aika Katsottu Kortti asti Seuraa Katselu Toiminta",
    "summary": "Näytä päivittäinen ja weekly yhteensä katso kesto metrics suoraan alkaen profiilisi valikko.",
    "steps": [
      {
        "title": "Avaa Aika Katsottu -ssa Profiili Välilehti",
        "description": "Avaa Profiili välilehti ja valitse Aika Katsottu.",
        "keywords": [
          "Aika Katsottu",
          "Päivittäinen Stats"
        ]
      },
      {
        "title": "Arvioi Viimeinen7Päivät Chart",
        "description": "Tarkista sinun päivittäinen average katso minuuttia ja adjust rikko muistutukset alkaen sama näyttö.",
        "keywords": [
          "Weekly Chart",
          "Aika Hallitse"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Käyttäminen Paikallinen Lataukset Nopeasti Kun Täysin Offline",
    "summary": "Käytä nopea shortcuts asti saavuta sinun Lataukset sivu jopa kun sinun laite on nolla verkko connectivity.",
    "steps": [
      {
        "title": "Avaa KuroTube Kun Offline",
        "description": "Kun disconnected, sovellus näyttää Offline banneri kanssa suora shortcut painike asti Lataukset.",
        "keywords": [
          "Lentotila",
          "Offline Shortcut"
        ]
      },
      {
        "title": "Napauta Avaa Lataukset",
        "description": "Poimi mikä tahansa tallennettu video asti toista välittömästi kanssa HD laatu ja paikallinen tekstitykset.",
        "keywords": [
          "Toista Offline",
          "Paikallinen Tekstitykset"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "Miten asti Ota käyttöön Two-Astu Verification (2FA) kanssa OTP",
    "summary": "Two-astu verification protects sinun KuroTube tili alkaen luvaton käytä tekijänä requiring OTP koodi whenever signing -ssa alkaen uusi laite.",
    "prerequisites": "authenticator sovellus (Google Authenticator / Microsoft Authenticator) tai aktiivinen mobiili soita numero.",
    "notes": "Tallenna sinun emergency Varmuuskopioi Koodit -ssa turvallinen aseta -ssa tapaus sinä ever menetä käytä asti sinun laite.",
    "steps": [
      {
        "title": "Avaa Tietosuoja & Tietoturva Valikko",
        "description": "Siirry asti Asetukset > Tili Tietoturva > Two-Astu Verification.",
        "keywords": [
          "Asetukset",
          "Tili Tietoturva",
          "2-Astu Verification"
        ]
      },
      {
        "title": "Linkitä Sinun Authenticator Sovellus",
        "description": "Skannaa salaisuus QR koodi tai syötä asennus avain sisään sinun authenticator sovellus.",
        "keywords": [
          "Salaisuus QR Koodi",
          "Google Authenticator"
        ]
      },
      {
        "title": "Vahvista Sinun Ensimmäinen6-Digit Koodi",
        "description": "Syötä6-digit koodi näytetty -ssa sinun authenticator sovellus asti vahvista tili suojaus activation.",
        "keywords": [
          "6-Digit OTP",
          "Vahvista Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Katseluhistoria, Hakuhistoria, ja Soittolista Tietosuoja",
    "summary": "KuroTube antaa sinä täydellinen hallitse yli sinun selaaminen historia tiedot asti pidä sinun henkilökohtainen anime katso toiminta yksityinen.",
    "notes": "Clearing sinun katseluhistoria resets personalized video suositukset päällä sinun Etusivu syötä.",
    "steps": [
      {
        "title": "Avaa Historia Asetukset",
        "description": "Avaa Katseluhistoria alkaen profiilisi, sitten napauta Vaihtoehdot painike -ssa yläosa-oikea kulma.",
        "keywords": [
          "Katseluhistoria",
          "Vaihtoehdot"
        ]
      },
      {
        "title": "Keskeytä tai Tyhjennä Historia",
        "description": "Valitse Keskeytä Katseluhistoria asti katso ilman tallennus merkinnät, tai Tyhjennä Kaikki Historia asti pyyhi sinun katselu kirjaa.",
        "keywords": [
          "Keskeytä Historia",
          "Tyhjennä Kaikki Historia"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Managing Android Laite Käyttöoikeudet (Kamera, Mikrofoni, ja Tallennustila)",
    "summary": "KuroTube adheres asti Least Privilege principle, requesting vain käyttöoikeudet strictly pakollinen varten tietty käyttäjä ominaisuudet.",
    "notes": "Sinä voi revoke valinnainen käyttöoikeudet anytime ilman affecting core anime video toisto -ssa KuroTube.",
    "steps": [
      {
        "title": "Avaa Sovellus Käyttöoikeudet Asetukset",
        "description": "Siirry asti Asetukset > Sovellus Käyttöoikeudet sisällä KuroTube, tai avaa Android Järjestelmä Asetukset > Apps > KuroTube > Käyttöoikeudet.",
        "keywords": [
          "Sovellus Käyttöoikeudet",
          "Järjestelmä Asetukset"
        ]
      },
      {
        "title": "Hallitse Kamera ja Mikrofoni Käytä",
        "description": "Kamera ja Mikrofoni käyttöoikeudet ovat vain tarvitaan kun tallennus lataukset -ssa Tekijästudio, ottaminen profiili kuva, tai käyttäen Äänihaku.",
        "keywords": [
          "Kamera Käyttöoikeus",
          "Mikrofoni Käyttöoikeus",
          "Tekijästudio"
        ]
      },
      {
        "title": "Hallitse Media ja Tallennustila Käytä",
        "description": "Tallennustila käytä on käytetty solely varten tallennetaan offline lataukset ja exporting käyttäjä-pyydetty captures.",
        "keywords": [
          "Tallennustila Käyttöoikeus",
          "Offline Lataukset"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring ja Ending Aktiivinen Kirjautuminen Istunnot päällä Muu Laitteet",
    "summary": "Tarkasta jokainen soita, tablet, tai selain tällä hetkellä kirjautunut -ssa asti tilisi ja revoke unfamiliar laitteet välittömästi.",
    "steps": [
      {
        "title": "Avaa Aktiivinen Istunnot Luettelo -ssa Asetukset",
        "description": "Siirry asti Asetukset > Tili & Tietoturva ja scroll asti Laitteet & Aktiivinen Istunnot paneeli.",
        "keywords": [
          "Aktiivinen Istunnot",
          "Unfamiliar Laite"
        ]
      },
      {
        "title": "Napauta Kirjaudu ulos päällä Mikä tahansa Tunnistamaton Laite",
        "description": "Napauta Uloskirjautuminen/Poista kuvake vieressä mikä tahansa suspicious laite, sitten päivitä tilisi salasana oikea away.",
        "keywords": [
          "Lopeta Istunto",
          "Muuta Salasana"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "Käyttäen 2FA Varmuuskopioi Koodit Jos Sinä Menetä Sinun Soita",
    "summary": "Kirjaudu sisään asti tilisi jopa jos sinun authenticator laite on menetetty tai broken tekijänä syöttäminen yksittäinen-käytä8-digit varmuuskopioi palautuskoodi.",
    "steps": [
      {
        "title": "Valitse Yritä Another Tapa päällä OTP Näyttö",
        "description": "Kun prompted varten6-digit 2FA koodi, napauta Käytä Emergency Varmuuskopioi Koodi linkitä.",
        "keywords": [
          "Varmuuskopioi Koodit",
          "Menetetty OTP"
        ]
      },
      {
        "title": "Syötä Yksi Sinun Tallennettu Varmuuskopioi Koodit",
        "description": "Syötä unused varmuuskopioi koodi, sitten luo fresh aseta sisällä Tietoturva Asetukset välittömästi.",
        "keywords": [
          "Emergency Koodi",
          "Luo Uusi Koodit"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning Päällä Incognito Tila Kun Katselu",
    "summary": "Selaa ja katso videot ilman leaving traces -ssa sinun katseluhistoria, hakuhistoria, tai suositus profiili.",
    "steps": [
      {
        "title": "Avaa Tili Valikko tai Profiili Välilehti",
        "description": "Napauta profiilisi avatar ja valitse Käännä Päällä Incognito Tila.",
        "keywords": [
          "Incognito Tila",
          "Yksityinen Selaaminen"
        ]
      },
      {
        "title": "Käännä Pois päältä Incognito Tila Kun Tehty",
        "description": "incognito hat kuvake stays näkyvä -ssa yläosa palkki kun aktiivinen. Napauta se anytime asti lopeta yksityinen istunto.",
        "keywords": [
          "Ei Historia Trace",
          "Yksityinen Istunto"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Asettaminen Tietosuoja varten Tilaukset, Tykätyt videot, ja Tallennettu Soittolistat",
    "summary": "Piilota sinun tilattu kanavat ja suosikki soittolistat joten vain sinä voi näytä heitä.",
    "steps": [
      {
        "title": "Avaa Tietosuoja & Tiedot -ssa Asetukset",
        "description": "Siirry asti Asetukset > Tietosuoja & Tiedot ja löydä Julkinen Visibility toggles.",
        "keywords": [
          "Tilaus Tietosuoja",
          "Yksityinen Soittolistat"
        ]
      },
      {
        "title": "Ota käyttöön Pidä Minun Luettelot Yksityinen Toggles",
        "description": "Kytkin päällä Pidä kaikki minun tilaukset yksityinen, Pidä tykätyt videot yksityinen, ja Pidä tallennettu soittolistat yksityinen.",
        "keywords": [
          "Tietosuoja Toggles",
          "Piilota Luettelot"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Enabling Rajoitettu Tila varten Perhe Katselu",
    "summary": "Suodata ulos mature teemat, intense väkivalta, ja sensitive kommentit kun jakaminen sinun laite kanssa kids tai perhe.",
    "steps": [
      {
        "title": "Siirry asti Asetukset > Tietosuoja & Tiedot",
        "description": "Avaa Asetukset ja katso varten Rajoitettu Tila vaihtoehto.",
        "keywords": [
          "Rajoitettu Tila",
          "Perhe Turvallinen"
        ]
      },
      {
        "title": "Käännä Päällä Rajoitettu Tila ja Lukitse kanssa Kiinnitä",
        "description": "Käännä päällä Rajoitettu Tila vaihda. Sinä voi myös lukitse tämä asetus päällä laite joten se ei voida olla casually pois käytöstä.",
        "keywords": [
          "Sisältö Suodata",
          "Kiinnitä Lukitse"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Managing Mikrofoni Käyttöoikeus Exclusively varten Äänihaku",
    "summary": "KuroTube activates mikrofoni vain kun sinä paina Äänihaku mic painike ja ei koskaan tallenteet ääni -ssa tausta.",
    "steps": [
      {
        "title": "Myönnä Mikrofoni Käyttöoikeus Kun Prompted",
        "description": "ensimmäinen aika sinä napauta mic kuvake -ssa hakupalkki, valitse \"Kun käyttäen sovellus\" päällä Android käyttöoikeus kehota.",
        "keywords": [
          "Mikrofoni Käyttöoikeus",
          "Äänihaku"
        ]
      },
      {
        "title": "Arvioi tai Revoke Käyttöoikeus Anytime",
        "description": "Jos aiemmin evätty, napauta Avaa Sovellus Asetukset -ssa kehota tai siirry läpi Asetukset > Tietosuoja.",
        "keywords": [
          "Revoke Käyttöoikeus",
          "Android Käyttöoikeus"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "Käyttäen Android Kuva Picker Ilman Broad Tallennustila Käyttöoikeudet",
    "summary": "Kun picking profiili avatars tai kuvakaappaus attachments, KuroTube käyttää Android's rakennettu--ssa Kuva Picker joten sovellus vain accesses kuva sinä valitse.",
    "steps": [
      {
        "title": "Napauta Kuva Lataa -ssa Profiili tai Ohjekeskus",
        "description": "Napauta profiilisi avatar kun muokkaaminen tai kuvakaappaus lataa ruutu -ssa tuki ticket.",
        "keywords": [
          "Kuva Picker",
          "Media Tietosuoja"
        ]
      },
      {
        "title": "Valitse Kuva alkaen Android Järjestelmä Picker",
        "description": "Vain valittu kuva on jaettu kanssa sovellus ilman granting käytä asti sinun koko galleria.",
        "keywords": [
          "Least Privilege",
          "Galleria Tietoturva"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Kirjaudu--ssa Hälytykset alkaen Tuntematon Locations tai Laitteet",
    "summary": "Emergency vaiheet asti ota oikea away jos sinä vastaanota tietoturva hälytä tietoa kirjaudu--ssa alkaen laite sinä don't tunnista.",
    "steps": [
      {
        "title": "Napsauta Ei Minua -ssa Tietoturva Hälytä Lähetä sähköpostia",
        "description": "Avaa KuroTeam Tietoturva hälytä lähetä sähköpostia ja napauta Suojattu Minun Tili.",
        "keywords": [
          "Suspicious Kirjautuminen",
          "Suojattu Tili"
        ]
      },
      {
        "title": "Revoke Kaikki Istunnot, Muuta Salasana, ja Vahvista 2FA",
        "description": "Aseta uusi salasana, lopeta kaikki aktiivinen laite istunnot -ssa Asetukset, ja arvioi sinun authenticator asennus.",
        "keywords": [
          "Revoke Istunnot",
          "Vahvista 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Ilmoittaminen Kanava Impersonation tai Tekijä Identiteetti Theft",
    "summary": "Ilmoita fake tilit pretending asti käytä kanavasi nimeä, avatar, ja lataukset asti mislead katsojat.",
    "steps": [
      {
        "title": "Avaa Impersonator Kanava ja Napauta Three Dots",
        "description": "Siirry asti impersonator's kanava profiili ja valitse Ilmoita Käyttäjä.",
        "keywords": [
          "Impersonation",
          "Fake Tili"
        ]
      },
      {
        "title": "Valitse Impersonation ja Sisällytä Alkuperäinen Kanava URL-osoite",
        "description": "Sisällytä sinun virallinen kanava URL-osoite joten moderators voi vahvista ownership ja act vastaan fake tili.",
        "keywords": [
          "Vahvista Ownership",
          "Impersonation Ilmoita"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Video Removal varten Tietosuoja Violations tai Doxxing",
    "summary": "Jos someone's video exposes sinun sensitive henkilökohtainen tiedot ilman suostumus (etusivu osoite, soita numero, tai kasvot), tiedosto tietosuoja removal pyydä.",
    "steps": [
      {
        "title": "Merkitse muistiin Video URL-osoite ja Violation Timestamps",
        "description": "Kopioi video linkitä ja tarkka aikaleima alue missä sinun yksityinen tiedot appears.",
        "keywords": [
          "Anti-Doxxing",
          "Tietosuoja Violation"
        ]
      },
      {
        "title": "Lähetä Tietosuoja Complaint kautta Ohjekeskus",
        "description": "Valitse Tietoturva & Tietosuoja -ssa Yhteystieto Meitä muodosta ja specify mikä segments täytyy olla blurred tai poistettu.",
        "keywords": [
          "Poista Henkilökohtainen Tiedot",
          "Tietosuoja Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Vahvistetaan Authentic Virallinen Sähköpostit alkaen KuroTeam Tietoturva",
    "summary": "Vahvista tuo salasana nollaa viestit tai tili huomautukset truly peräisin alkaen KuroTube's virallinen verkkotunnus ennen clicking mikä tahansa linkitä.",
    "steps": [
      {
        "title": "Tarkista Täysi Sender Osoite ja SPF/DKIM Verification",
        "description": "Virallinen KuroTube sähköpostit ovat aina lähetetty alkaen vahvistettu domains ja ei koskaan kysy varten salasanasi.",
        "keywords": [
          "Lähetä sähköpostia Authenticity",
          "Virallinen Verkkotunnus"
        ]
      },
      {
        "title": "Tarkista -ssa-Sovellus Tietoturva Keskus Kun Unsure",
        "description": "Vältä clicking suspicious linkit; avaa Asetukset suoraan sisällä sovellus asti vahvista tili tila.",
        "keywords": [
          "Anti-Phishing",
          "Tili Tila"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Managing Valinnainen Regional Sijainti Asetukset",
    "summary": "Sijainti käyttöoikeus on strictly valinnainen ja vain käytetty jos sinä ota käyttöön regional trendi löytäminen ja localized maksu menetelmät.",
    "steps": [
      {
        "title": "Arvioi Sijainti Pyydä -ssa Käyttöoikeus Asetukset",
        "description": "Siirry asti Asetukset > Tietosuoja & Tiedot > Sovellus Käyttöoikeudet ja tarkasta Sijainti tila.",
        "keywords": [
          "Sijainti Käyttöoikeus",
          "Regional Trendit"
        ]
      },
      {
        "title": "Valitse Sisältö Alue Manually Ilman GPS",
        "description": "Sinä voi aina valitse sinun sisältö alue manually -ssa Asetukset ilman granting laite GPS käytä.",
        "keywords": [
          "Manual Alue",
          "Ei GPS Tarvitaan"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Managing Paikallinen Laite Tallennustila (LocalStorage & IndexedDB)",
    "summary": "Opi mitä tiedot on tallennettu locally päällä sinun laite ja miten asti tyhjennä se anytime varten täydellinen tietosuoja.",
    "steps": [
      {
        "title": "Ymmärtä Mitä Tiedot On Tallennettu Locally",
        "description": "Paikallinen tallennustila holds teema asetukset, toisto jatka timestamps, ja profiili caches joten sovellus opens nopea offline.",
        "keywords": [
          "IndexedDB",
          "Paikallinen Tiedot"
        ]
      },
      {
        "title": "Tyhjennä Paikallinen Selaaminen Tiedot -ssa Asetukset",
        "description": "Avaa Asetukset > Tallennustila & Tiedot ja valitse Tyhjennä Paikallinen Tiedot asti nollaa WebView/selain istunto tallennustila.",
        "keywords": [
          "Tyhjennä Tiedot",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Kids kanssa Parental Hallintanapit",
    "summary": "Yhdistä Rajoitettu Tila, historia keskeytä, ja Kiinnitä locks asti pidä kid-friendly anime katselu turvallinen.",
    "steps": [
      {
        "title": "Ota käyttöön Rajoitettu Tila ja Laite Lukitse",
        "description": "Siirry asti Asetukset > Tietosuoja & Tiedot, ota käyttöön Rajoitettu Tila, ja lukitse se kanssa laite verification.",
        "keywords": [
          "Parental Hallitse",
          "Kid Friendly"
        ]
      },
      {
        "title": "Poista käytöstä Automaattinen toisto ja Aseta Päivittäinen Näyttö Rajat",
        "description": "Käännä pois päältä Automaattinen toisto ja aseta Rikko Muistutus jokainen30minuuttia asti hallitse päivittäinen näyttö aika.",
        "keywords": [
          "Näyttö Aika",
          "Päivittäinen Rajoita"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Perustuu päällä Katseluhistoria",
    "summary": "Configure sinun tietosuoja-asetukset joten promotional suositukset ei koskaan luota päällä sinun henkilökohtainen hae tai katseluhistoria.",
    "steps": [
      {
        "title": "Avaa Asetukset > Tietosuoja & Tiedot",
        "description": "Scroll asti Personalization & Analytiikka osio päällä Tietosuoja & Tiedot sivu.",
        "keywords": [
          "Ad Personalization",
          "Tiedot Tietosuoja"
        ]
      },
      {
        "title": "Käännä Pois päältä Promotional Personalization",
        "description": "Kytkin vaihda Pois päältä asti vastaanota vain generic promotions kanssa nolla kiinnosta seuranta.",
        "keywords": [
          "Poista käytöstä Seuranta",
          "Tietosuoja"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Turvallisuus Ulkoinen Linkit -ssa Tekijä Video Kuvaukset",
    "summary": "KuroTube näyttää interstitial varoitus näyttö whenever sinä napauta potentially risky ulkoinen linkit -ssa kuvaukset tai kommentit.",
    "steps": [
      {
        "title": "Tarkasta Kohdista Verkkotunnus päällä Linkitä Vahvistus Näyttö",
        "description": "Kun tapping ulkoinen URL-osoite, tarkista täysi destination verkkotunnus näytetty -ssa KuroTube's redirect kehota.",
        "keywords": [
          "Ulkoinen Linkitä",
          "Varoitus Valintaikkuna"
        ]
      },
      {
        "title": "Peruuta Jos Verkkotunnus Looks Unfamiliar tai Mimics Virallinen Sites",
        "description": "Napauta Palaa asti KuroTube jos destination käyttää lookalike oikeinkirjoitus tai suspicious verkkotunnus extension.",
        "keywords": [
          "Estä Malware",
          "Spoofed URL-osoite"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Tili Tietoturva Toiminta Logs varten Viimeinen30Päivät",
    "summary": "Audit salasana muutokset, lähetä sähköpostia linkitä päivitykset, ja sensitive kirjaudu--ssa tapahtumat yli mennyt kuukausi.",
    "steps": [
      {
        "title": "Siirry asti Asetukset > Tili & Tietoturva",
        "description": "Avaa Viimeaikainen Tietoturva Toiminta alla Tili & Tietoturva välilehti.",
        "keywords": [
          "Tietoturva Kirjaa",
          "Tili Audit"
        ]
      },
      {
        "title": "Tarkista Aikaleima, Laite Kirjoita, ja Toiminta",
        "description": "Vahvista tuo jokainen logged tietoturva tapahtuma osumat sinun omista actions.",
        "keywords": [
          "Tietoturva Tapahtumat",
          "Kirjautuminen Historia"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting Virallinen Tekijänoikeus Removal Huomaa (DMCA Takedown)",
    "summary": "Oikeudet holders voi lähetä formal takedown huomaa jos heidän alkuperäinen video toimi oli re-ladattu -ssa täysi ilman authorization.",
    "steps": [
      {
        "title": "Valmistele Proof Alkuperäinen Ownership",
        "description": "Tallenna sinun alkuperäinen video URL-osoite, infringing re-lataa URL-osoite, ja supporting tekijänoikeus documentation.",
        "keywords": [
          "DMCA Takedown",
          "Tekijänoikeus"
        ]
      },
      {
        "title": "Lähetä Tekijänoikeus Infringement Muodosta",
        "description": "Käytä Ilmoita päällä video > Infringes Minun Oikeudet > Tekijänoikeus Ongelma joten meidän juridinen tiimi voi arvioi se.",
        "keywords": [
          "Juridinen Tiimi",
          "Re-lataa"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Tekijä Tilit Vastaan Hijacking",
    "summary": "Seuraa tämä edistynyt tietoturva checklist varten kanavat kanssa suuri tilaaja bases ja aktiivinen KuroCoin balances.",
    "steps": [
      {
        "title": "Vaadi Sovellus-Perustuu 2FA Sen sijaan SMS",
        "description": "Authenticator apps ovat far lisää resilient vastaan SIM-swapping attacks kuin SMS OTP.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator Sovellus"
        ]
      },
      {
        "title": "Käytä Separate Dedicated Lähetä sähköpostia varten Studio Hallinta",
        "description": "Ei koskaan luettelo sinun ensisijainen kirjaudu--ssa lähetä sähköpostia kuin sinun julkinen business inquiry lähetä sähköpostia päällä kanavasi sivu.",
        "keywords": [
          "Business Lähetä sähköpostia",
          "Tekijä Tietoturva"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Clearing Hakuhistoria Automaattisesti ja Manually",
    "summary": "Poista mennyt avainsana ehdotukset sinä kirjoitettu sisään KuroTube hakupalkki.",
    "steps": [
      {
        "title": "Napauta Hakupalkki asti Näytä Viimeaikainen Queries",
        "description": "Napauta Hae ruutu klo yläosa näyttö ja pitkä-paina mikä tahansa viimeaikainen avainsana asti poista se individually.",
        "keywords": [
          "Hakuhistoria",
          "Poista Avainsana"
        ]
      },
      {
        "title": "Tyhjennä Kaikki Hakuhistoria -ssa Asetukset",
        "description": "Siirry asti Asetukset > Tietosuoja & Tiedot ja napauta Tyhjennä Hakuhistoria asti pyyhi koko kirjaa instantly.",
        "keywords": [
          "Tyhjennä Hae",
          "Hae Kirjaa"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Understanding Tiedot Encryption ja Yhteys Tietoturva -ssa KuroTube",
    "summary": "Kaikki authentication liikenne, KuroCoin transactions, ja tuki viestit ovat salattu käyttäen moderni TLS protocols.",
    "steps": [
      {
        "title": "Salattu Kirjautuminen & Maksu Istunnot",
        "description": "Salasana credentials ovat ei koskaan tallennettu -ssa plain teksti ja kaikki tunnus exchanges tapahtuu yli salattu kanavat.",
        "keywords": [
          "TLS Encryption",
          "Salasana Hashing"
        ]
      },
      {
        "title": "Pidä Sinun Sovellus Versio Ylös asti Päivämäärä",
        "description": "Pidä KuroTube päivitetty asti vastaanota uusimmat tietoturva varmenne renewals ja järjestelmä patches.",
        "keywords": [
          "Tietoturva Patch",
          "Uusin versio"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Managing Android Sovellus Ilmoitukset ja Järjestelmä Hälytä Kanavat",
    "summary": "Configure Julkaise_Ilmoitukset päällä Android13+ joten sinä vain vastaanota ilmoitus kanavat tuo merkitse asti sinä.",
    "steps": [
      {
        "title": "Avaa Android Ilmoitus Asetukset varten KuroTube",
        "description": "Avaa Laite Asetukset > Apps > KuroTube > Ilmoitukset.",
        "keywords": [
          "Android Ilmoitukset",
          "Ilmoitus Kanavat"
        ]
      },
      {
        "title": "Käännä Pois päältä Unneeded Kanavat",
        "description": "Kytkin kanavat tällainen kuin Tilaus Lataukset, Kommentti Vastaukset, tai Tietoturva Hälytykset independently.",
        "keywords": [
          "Ilmoitus Luokat",
          "Android13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Ilmoittaminen Tekninen Tietoturva Vulnerabilities (Responsible Disclosure)",
    "summary": "Tietoturva researchers tai käyttäjät kuka löydä tietosuoja gap tai tietoturva bug voi ilmoita se responsibly asti KuroTeam.",
    "steps": [
      {
        "title": "Asiakirja Reproduction Vaiheet Safely",
        "description": "Tallenna tekninen findings ilman käyttäminen tai altering muu käyttäjät' tiedot tai käynnissä aggressive lataa testit.",
        "keywords": [
          "Bug Bounty",
          "Tietoturva Haavoittuvuus"
        ]
      },
      {
        "title": "Lähetä Ilmoita Alla Tietoturva & Tietosuoja",
        "description": "Lähetä täysi tiedot kautta Ohjekeskus > Yhteystieto Meitä joten meidän tietoturva tiimi voi investigate promptly.",
        "keywords": [
          "Tietoturva Tiimi",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Tipit varten Löytäminen Anime Otsikot, OSTs, ja Tekijät Kanssa Tietty Avainsanat",
    "summary": "Käytä KuroTube’s älykäs hakupalkki asti paikanna videot tekijänä kappale otsikoi, hahmo nimeä, ääni actor, tai tekijäkanava.",
    "steps": [
      {
        "title": "Napauta Magnifying Glass -ssa Yläosa Ylätunniste",
        "description": "Syötä anime otsikoi tai tekijä nimeä -ssa KuroTube Hakupalkki ja poimi alkaen instant ehdotukset.",
        "keywords": [
          "Hae KuroTube",
          "Avainsanat"
        ]
      },
      {
        "title": "Käytä Quotes varten Tarkka Lause Matching",
        "description": "Kääri lauseet -ssa kaksinkertainen quotes (e.g., \"Avaaminen60FPS\") asti löydä tarkka sana sequences.",
        "keywords": [
          "Tarkka Lause",
          "Hae Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "Käyttäen Äänihaku -ssa Englanti ja Indonesia",
    "summary": "Löydä suosikki anime videot hands-maksuton tekijänä puhuminen otsikot läpi rakennettu--ssa Android puhe recognition.",
    "prerequisites": "Mikrofoni käyttöoikeus myönnetty ja Google puhe recognition käytössä.",
    "steps": [
      {
        "title": "Napauta Mikrofoni Kuvake Beside Hakupalkki",
        "description": "Napauta mikrofoni kuvake asti käynnistä Tako’s kuuntelu indicator.",
        "keywords": [
          "Äänihaku",
          "Mikrofoni Kuvake"
        ]
      },
      {
        "title": "Puhu Sinun Avainsanat Selvästi",
        "description": "Sano anime otsikoi tai tekijä nimeä aloud. Elä transcription populates hakutulokset automaattisesti.",
        "keywords": [
          "Ääni Transcription",
          "Todellinen-Aika"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Hakutulokset tekijänä Luokka, Kesto, ja60FPSLaatu",
    "summary": "Narrow hakutulokset asti täysi-pituus videot, Shortsit leikkeet, tai vahvistettu60FPSja4Klataukset.",
    "steps": [
      {
        "title": "Avaa Suodata Paneeli päällä Hakutulokset",
        "description": "Jälkeen käynnissä hae, napauta Suodata alla hakupalkki.",
        "keywords": [
          "Hae Suodattimet",
          "60FPS"
        ]
      },
      {
        "title": "Käytä Combined Kriteerit",
        "description": "Valitse lataa päivämäärä (Tämä Viikko/Tämä Kuukausi), kirjoita (Video/Kanava/Soittolista), ja HD/60FPSmerkit.",
        "keywords": [
          "Lataa Päivämäärä",
          "Suodata Kriteerit"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Löytäminen Kanavat Suoraan Kanssa @käsittele Hae",
    "summary": "Typing @ seurattu tekijänä tekijä käsittele surfaces heidän virallinen kanava kortti oikea klo yläosa.",
    "steps": [
      {
        "title": "Aloita Sinun Hae Kanssa @",
        "description": "Kirjoita varten esimerkki @kuroteam tai @tekijä_nimeä sisään hakupalkki.",
        "keywords": [
          "@käsittele Hae",
          "Virallinen Kanava"
        ]
      },
      {
        "title": "Napauta Kanava Kortti klo Yläosa",
        "description": "matching kanava kortti kanssa tilaaja laske ja Tilaa painike appears ensimmäinen.",
        "keywords": [
          "Kanava Kortti",
          "Yläosa Tulos"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Sisältö tekijänä Yhteisö Nousussa #Aihetunnisteet",
    "summary": "Napauta sininen aihetunnisteet yllä otsikot tai sisällä kuvaukset asti selaa curated feeds matching anime aiheet.",
    "steps": [
      {
        "title": "Napauta Aihetunniste päällä Katso tai Hae Sivut",
        "description": "Napauta tunnisteet tykkää #AnimeMV, #Sakuga, tai #KuroShorts beneath videosoitin.",
        "keywords": [
          "#Tunniste",
          "Aihetunniste"
        ]
      },
      {
        "title": "Tutki Curated Aihetunniste Sivu",
        "description": "aihetunniste sivu showcases useimmat suositut ja uusin lataukset käyttäen tuo tunniste.",
        "keywords": [
          "Tunniste Curation",
          "Nousussa"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Tapaaminen Tako Interactive Mascot -ssa Sovellus Valikot",
    "summary": "Tako cute chibi sininen octopus on KuroTube’s virallinen mascot featuring12animoitu expressions ja ääni tehosteet.",
    "steps": [
      {
        "title": "Napauta Tako -ssa Ylätunniste tai Navigointi Drawer",
        "description": "Napauta Tako klo yläosa palkki tai sisällä mascot vaihe -ssa Navigointi Drawer.",
        "keywords": [
          "Tako Mascot",
          "12Expressions"
        ]
      },
      {
        "title": "Cycle Expressions ja Playful Ääni Tehosteet",
        "description": "Jokainen napauta cycles läpi animoitu reaktiot tykkää Onnellinen, Winking, Rakasta, ja Excited.",
        "keywords": [
          "Tako Animaatio",
          "Mascot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Mascot Animations asti Tallenna Akku",
    "summary": "Jos sinä suosi static käyttöliittymä ilman mascot liike -ssa valikot, käännä Tako animations pois päältä -ssa yksi napauta.",
    "steps": [
      {
        "title": "Avaa Asetukset > Näytä & Sovellus",
        "description": "Avaa Asetukset ja siirry asti Näytä & Sovellus.",
        "keywords": [
          "Mascot Animaatio",
          "Tallenna Akku"
        ]
      },
      {
        "title": "Kytkin Mascot Animations",
        "description": "Vaihda Mascot Animations päällä tai pois päältä anytime according asti sinun visuaalinen asetus.",
        "keywords": [
          "Animaatio Kytkin",
          "Näytä Asetus"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "Käyttäen Etusivu Luokka Chips asti Vaihda Aiheet Nopeasti",
    "summary": "luokka palkki klo yläosa Etusivu lets sinä suodata sinun syötä sisään Anime MV, Pelaaminen, Musiikki Covers, tai Vlogs instantly.",
    "steps": [
      {
        "title": "Scroll Luokka Palkki klo Yläosa Etusivu",
        "description": "Päällä Etusivu, swipe horizontally poikki chips tykkää Kaikki, Anime MV, Pelaaminen, Musiikki Covers, ja Opetukset.",
        "keywords": [
          "Luokka Chips",
          "Etusivu Syötä"
        ]
      },
      {
        "title": "Napauta Sinun Desired Luokka",
        "description": "video syötä päivitykset oikea away; napauta Kaikki asti palaa asti sinun blended Etusivu syötä.",
        "keywords": [
          "Etusivu Suodata",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Hiding Unwanted Videot Kanssa Ei Interested",
    "summary": "Kerro Etusivu suositukset kun sinä en tykkää ehdotettu aihe joten tulevaisuus ehdotukset tule sharper.",
    "steps": [
      {
        "title": "Napauta Three Dots päällä Etusivu Video Kortti",
        "description": "Avaa three-dot valikko päällä mikä tahansa video kortti sinä halua asti poista alkaen Etusivu.",
        "keywords": [
          "Ei Interested",
          "Etusivu Syötä"
        ]
      },
      {
        "title": "Valitse Ei Interested ja Valinnainen Syy",
        "description": "video disappears välittömästi ja sinä voi tarjoa palaute tykkää Jo katsottu tai Ei minun kiinnosta.",
        "keywords": [
          "Suositus Syy",
          "Viritä Syötä"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Suositukset Alkaen Tietty Kanava",
    "summary": "Jos unfollowed kanava pitää appearing -ssa sinun ehdotukset, mykistä sen suositukset helposti.",
    "steps": [
      {
        "title": "Avaa Three Dots päällä Mikä tahansa Video Alkaen Tuo Kanava",
        "description": "Napauta three-dot kuvake päällä kortti -ssa Etusivu tai Seuraavaksi.",
        "keywords": [
          "Tee Ei Suosittele",
          "Mykistä Kanava"
        ]
      },
      {
        "title": "Valitse Don’t Suosittele Kanava",
        "description": "Videot alkaen tuo kanava pysäytä appearing -ssa Etusivu ehdotukset ellei sinä hae varten heitä.",
        "keywords": [
          "Puhdista Syötä",
          "Asetukset"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "Miten KuroTube Etusivu Suositukset Toimi ja Miten asti Nollaa Heitä",
    "summary": "Opi mitä signals shape sinun Etusivu syötä ja miten asti nollaa sinun suositus profiili alkaen scratch.",
    "steps": [
      {
        "title": "Ymmärtä Avain Suositus Signals",
        "description": "Ehdotukset heijasta katseluhistoria, tilattu kanavat, katso completion arvioi, ja tykätyt videot.",
        "keywords": [
          "Etusivu Algorithm",
          "Kiinnosta Signals"
        ]
      },
      {
        "title": "Nollaa Suositukset tekijänä Clearing Historia",
        "description": "Avaa Asetukset > Tietosuoja & Tiedot ja tyhjennä Katso & Hakuhistoria asti aloita fresh.",
        "keywords": [
          "Nollaa Algorithm",
          "Päivitä Syötä"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling ja Customizing OLED Tumma Teema (#00040C)",
    "summary": "KuroTube ominaisuudet deep OLED tumma teema kanssa cyan accents (#2596olla) varten comfortable yö katselu ja AMOLED virta savings.",
    "steps": [
      {
        "title": "Avaa Teema -ssa Näytä Asetukset",
        "description": "Siirry asti Asetukset > Näytä & Sovellus > Sovellus Teema.",
        "keywords": [
          "OLED Tumma Teema",
          "AMOLED"
        ]
      },
      {
        "title": "Valitse Tumma, Vaalea, tai Seuraa Järjestelmä",
        "description": "Valitse Tumma tila varten ultra-deep #00040C OLED kontrasti päällä compatible näytöt.",
        "keywords": [
          "Tumma tila",
          "Comfortable Kontrasti"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "Käyttäen KuroTube Kanssa Android TalkBack Näyttö Reader",
    "summary": "Kaikki navigointi kohteet, toiminta kuvakkeet, ja video kortit sisällytä descriptive tunnisteet varten Android näyttö-reader käyttäjät.",
    "steps": [
      {
        "title": "Ota käyttöön TalkBack -ssa Android Accessibility Asetukset",
        "description": "Käännä päällä Android’s näyttö reader -ssa sinun laite järjestelmä accessibility asetukset.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Swipe Poistui tai Oikea asti Siirry Interactive Hallintanapit",
        "description": "TalkBack announces video otsikot, durations, kanava nimet, ja soitin hallitse toiminnot.",
        "keywords": [
          "Näyttö Reader",
          "Spoken Navigointi"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting Järjestelmä & -ssa-Sovellus Fontti Skaalaa varten Easier Lukeminen",
    "summary": "KuroTube respects järjestelmä fontti scaling ja tarjoaa dedicated tekstitys sizing varten effortless readability.",
    "steps": [
      {
        "title": "Adjust Fontti Koko -ssa Laite Näytä Asetukset",
        "description": "Avaa Android Asetukset > Näytä > Fontti Koko & Tyyli asti skaalaa UI teksti.",
        "keywords": [
          "Fontti Skaalaa",
          "Readability"
        ]
      },
      {
        "title": "Skaalaa Soitin Tekstitykset Independently",
        "description": "Sisällä soitin, napauta Gear > Tekstitykset > Fontti Koko asti resize tekstitykset separately.",
        "keywords": [
          "Tekstitys Koko",
          "Suuri Teksti"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Toistetaan Cover Kappaleet & Anime OSTs Kanssa Musiikki Tila",
    "summary": "Musiikki & Cover videot kanna merkitse muistiin merkki ja tuki continuous soittolista ja tausta kuuntelu.",
    "steps": [
      {
        "title": "Valitse Musiikki / Cover & Remix päällä Etusivu",
        "description": "Napauta Cover & Remix chip klo yläosa Etusivu tai hae varten sinun suosikki anisong.",
        "keywords": [
          "Musiikki Tila",
          "Cover & Remix"
        ]
      },
      {
        "title": "Ota käyttöön Tausta Toista tai Loop",
        "description": "Jonota musiikki videot sequentially tai käännä päällä tausta ääni asti kuuntele kun käyttäen muu apps.",
        "keywords": [
          "Anisong",
          "Musiikki Soittolista"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Uusi Anime Releases kautta Suositellut & Nousussa",
    "summary": "Pidä ylös kanssa fresh sakuga cuts, weekly yläosa AMVs, ja nousussa discussions poikki yhteisö.",
    "steps": [
      {
        "title": "Tarkista Suositellut Videot klo Yläosa Etusivu",
        "description": "Avaa Etusivu asti selaa Suositellut Videot curated tekijänä visuaalinen laatu ja rising sitoutuminen.",
        "keywords": [
          "Suositellut Videot",
          "Nousussa Anime"
        ]
      },
      {
        "title": "Tutki Luokka Trendit",
        "description": "Käytä luokka chips asti tarkista nousussa picks poikki Musiikki, Pelaaminen, ja Anime MV.",
        "keywords": [
          "Nousussa Charts",
          "Tutki"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "Käyttäen Adaptive Navigointi Layouts päällä Tablets ja Foldables",
    "summary": "Päällä laaja näytöt, tablets, ja foldables, KuroTube automaattisesti adapts alaosa navigointi sisään sivu Navigointi Rail.",
    "steps": [
      {
        "title": "Kierrä Tablet tai Unfold Sinun Foldable Laite",
        "description": "Kerran näyttö leveys crosses tablet breakpoint, ensisijainen navigointi moves cleanly asti poistui edge.",
        "keywords": [
          "Tablet Asettelu",
          "Foldable"
        ]
      },
      {
        "title": "Collapse tai Laajenna Sidebar asti Fit",
        "description": "Napauta yläosa-poistui valikko kuvake asti laajenna sidebar tunnisteet tai compact heitä asti kuvakkeet.",
        "keywords": [
          "Compact Sidebar",
          "Suuri Näyttö"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Configuring Sisältö Kieli ja Regional Suositus Asetukset",
    "summary": "Adjust sinun sisältö alue kun sinä halua nousussa feeds tailored asti Indonesia, Japani, tai Maailmanlaajuinen tekijät.",
    "steps": [
      {
        "title": "Avaa Asetukset > Näytä & Sovellus",
        "description": "Scroll asti Sijainti & Sisältö Kieli sisällä Näytä & Sovellus asetukset.",
        "keywords": [
          "Sisältö Alue",
          "Japani Tekijät"
        ]
      },
      {
        "title": "Valitse Sinun Preferred Nousussa Alue",
        "description": "Poimi Indonesia, Japani, tai Maailmanlaajuinen joten sinun Etusivu syötä reflects sinun valittu alue.",
        "keywords": [
          "Indonesia",
          "Maailmanlaajuinen"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "Käyttäen Nopea Hae Ehdotukset ja Suositut Avainsanat",
    "summary": "Kuin sinä kirjoita vain sana tai two, autocomplete suggests matching anime sarja ja nousussa aiheet.",
    "steps": [
      {
        "title": "Aloita Typing -ssa KuroTube Hakupalkki",
        "description": "Kirjoita ensimmäinen muutama letters anime otsikoi ennen hitting Hae.",
        "keywords": [
          "Hae Ehdotukset",
          "Autocomplete"
        ]
      },
      {
        "title": "Napauta Ehdotus tai Käytä Refine Arrow",
        "description": "Napauta mikä tahansa ehdotus asti hae oikea away, tai napauta arrow kuvake asti refine se further.",
        "keywords": [
          "Refine Query",
          "Nopea Hae"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Hae Ehdotukset Perustuu päällä Mennyt Historia",
    "summary": "Pidä sinun hakupalkki puhdista päällä jaettu näytöt tekijänä pausing mennyt avainsana historia tallennustila.",
    "steps": [
      {
        "title": "Siirry asti Asetukset > Tietosuoja & Tiedot",
        "description": "Avaa Tietosuoja & Tiedot ja scroll asti Hakuhistoria asetukset.",
        "keywords": [
          "Keskeytä Hakuhistoria",
          "Puhdista Hakupalkki"
        ]
      },
      {
        "title": "Ota käyttöön Keskeytä Hakuhistoria",
        "description": "Käännä päällä Keskeytä Hakuhistoria joten tulevaisuus queries ovat ei tallennettu kuin ehdotukset.",
        "keywords": [
          "Hae Tietosuoja",
          "Keskeytä"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Enabling Distraction-Maksuton Keskity Tila päällä Katso Sivu",
    "summary": "Piilota sivu suositukset ja kommentit temporarily kun immersing itse -ssa dramatic jaksot.",
    "steps": [
      {
        "title": "Valitse Theater Tila tai Koko näyttö -ssa Soitin",
        "description": "Napauta Theater Tila asti spotlight laaja video viewport.",
        "keywords": [
          "Keskity Tila",
          "Distraction-Maksuton"
        ]
      },
      {
        "title": "Kytkin Pois päältä Danmaku Temporarily Jos Tarvitaan",
        "description": "Napauta Danmaku kytkin asti tyhjennä floating teksti aikana avain emotional scenes.",
        "keywords": [
          "Piilota Danmaku",
          "Cinematic Tila"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Understanding Vahvistettu Merkit ja Musiikki Tunnisteet päällä Video Kortit",
    "summary": "Opi mitä vahvistettu checkmarks, musiikki-merkitse muistiin merkit, ja60FPS/Elä tunnisteet tarkoita poikki video kortit.",
    "steps": [
      {
        "title": "Tunnista Sininen Checkmarks ja Musiikki Merkitse muistiin Merkit",
        "description": "sininen checkmark marks virallinen vahvistettu kanava, kun musiikki merkitse muistiin marks virallinen taiteilija releases.",
        "keywords": [
          "Vahvistettu Merkki",
          "Musiikki Merkitse"
        ]
      },
      {
        "title": "Tarkista Tarkkuus ja Kesto Merkit päällä Pikkukuvat",
        "description": "alaosa-oikea pikkukuva kulma näyttää yhteensä kesto, tai punainen Elä kun suoratoisto elä.",
        "keywords": [
          "Elä Merkki",
          "Video Kesto"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "Käyttäen Pitkä-Paina Nopea Actions päällä Video Kortit",
    "summary": "Tallenna asti Katso myöhemmin tai kopioi linkit faster tekijänä pressing ja holding mikä tahansa video kortti päällä Etusivu.",
    "steps": [
      {
        "title": "Paina ja Pidä Mikä tahansa Video Kortti varten1Toinen",
        "description": "Päällä Etusivu tai hae feeds, paina ja pidä otsikoi tai pikkukuva.",
        "keywords": [
          "Pitkä Paina",
          "Context Valikko"
        ]
      },
      {
        "title": "Valitse Nopea Toiminta Alkaen Valikko",
        "description": "Poimi Tallenna asti Katso myöhemmin, Lisää asti Jonota, Tallenna asti Soittolista, tai Jaa.",
        "keywords": [
          "Nopea Actions",
          "Jonota"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Ilmoittaminen Inappropriate Hakutulokset tai Autocomplete Predictions",
    "summary": "Auta pidä hae puhdista tekijänä ilmoittaminen misleading tai käytäntö-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Pitkä-Paina Problematic Hae Ehdotus",
        "description": "Sisällä autocomplete ehdotukset, paina ja pidä inappropriate prediction row.",
        "keywords": [
          "Ilmoita Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Valitse Ilmoita Hae Prediction",
        "description": "Poimi ilmoita syy ja lähetä joten meidän hae laatu tiimi voi arvioi ja suodata se.",
        "keywords": [
          "Hae Laatu",
          "Suodata Ehdotukset"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Troubleshooting Video Buffering, Stuttering, tai Hidas Toisto",
    "summary": "Stuttering tai buffering on yleensä caused tekijänä fluctuating verkko bandwidth, accumulated sovellus välimuisti, tai video tarkkuus tuo exceeds sinun yhteys nopeus.",
    "notes": "Jos buffering persists poikki kaikki videot, tarkista onko sinun laite Akku Saver tila on throttling GPU suorituskyky.",
    "steps": [
      {
        "title": "Tarkista Verkko Signaali Stability",
        "description": "Varmista sinun Wi-Fi tai 4G/5G signaali on steady. Sinä voi testaa tekijänä avaaminen another sivu asti vahvista aktiivinen tiedot availability.",
        "keywords": [
          "Verkko Stability",
          "Wi-Fi",
          "4G/5G Signaali"
        ]
      },
      {
        "title": "Temporarily Laske Video Tarkkuus",
        "description": "Napauta Gear kuvake päällä soitin ja astu down tarkkuus alkaen 1080p60FPSasti 720p tai 480p asti lighten tiedot ladataan.",
        "keywords": [
          "Gear Kuvake",
          "720p Tarkkuus",
          "480p Tarkkuus"
        ]
      },
      {
        "title": "Lataa uudelleen Soitin Istunto",
        "description": "Vedä down päällä näyttö asti päivitä sivu, tai sulje soitin ja reopen video.",
        "keywords": [
          "Päivitä Sivu",
          "Lataa uudelleen"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Fixing Puuttuu Ääni tai Ulos--Synkronoi Ääni ja Video",
    "summary": "Silent toisto tai ääni lagging muutama sekuntia takana hahmo lip-synkronoi voi olla ratkaistu kanssa muutama nopea ääni calibration vaiheet.",
    "notes": "KuroTube's avaaminen sequence käyttää korkea-definition stereo ääni suoraan integrated kanssa sinun laite ääni hardware.",
    "steps": [
      {
        "title": "Tarkista Physical Media Äänenvoimakkuus Taso",
        "description": "Paina sinun phone's physical Äänenvoimakkuus Ylös painike. Varmista media slider on yllä50% ja ei mykistetty tai silenced tekijänä Tee Ei Disturb.",
        "keywords": [
          "Äänenvoimakkuus Ylös",
          "Media Slider",
          "Silent Tila"
        ]
      },
      {
        "title": "Tarkista Bluetooth Ääni Laite Yhteys",
        "description": "Jos käyttäen wireless earbuds tai speakers, tee varma matala-latency codec (AAC/aptX) on käytössä asti minimize Bluetooth ääni lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Matala Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync Videosoitin",
        "description": "Rewind5sekuntia tekijänä kaksinkertainen-tapping poistui sivu näyttö asti re-align ääni ja video decoders.",
        "keywords": [
          "Rewind5Sekuntia",
          "Ääni Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "Miten asti Tyhjennä Sovellus Välimuisti ja Päivitä Sinun KuroTube Versio",
    "summary": "Periodically clearing väliaikainen välimuisti tiedostot pitää KuroTube lightweight, snappy, ja maksuton käyttöliittymä glitches.",
    "notes": "Clearing välimuisti ei koskaan deletes tilisi tai Katso myöhemmin jonota.",
    "steps": [
      {
        "title": "Avaa KuroTube Asetukset",
        "description": "Avaa Asetukset alkaen sovellus navigointi sidebar.",
        "keywords": [
          "Asetukset",
          "Sovellus Välimuisti"
        ]
      },
      {
        "title": "Valitse Tyhjennä välimuisti Vaihtoehto",
        "description": "Scroll asti Tallennustila & Tiedot ja napauta Tyhjennä Sovellus Välimuisti. Väliaikainen tiedostot ja pikkukuvat ovat poistettu ilman poistaminen sinun offline lataukset.",
        "keywords": [
          "Tyhjennä välimuisti",
          "Tallennustila & Tiedot",
          "Väliaikainen Tiedostot"
        ]
      },
      {
        "title": "Tarkista varten Uusin versio Päivitykset",
        "description": "Alla Tietoa KuroTube, napauta Tarkista varten Päivitykset asti vahvista sinä ovat käynnissä uusimmat bug fixes ja60FPSstability improvements.",
        "keywords": [
          "Tietoa KuroTube",
          "Tarkista Päivitykset",
          "60FPSStability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Fixing Black Video Näyttö Kun Ääni Pitää Toistetaan",
    "summary": "black kuva kanssa toimii ääni on tyypillisesti caused tekijänä hardware video decoder initialization hiccup tai PiP ikkuna transition.",
    "steps": [
      {
        "title": "Vaihda Tarkkuus Yksi Astu asti Nollaa Decoder",
        "description": "Napauta Gear Kuvake > Videon laatu, valitse eri tarkkuus (e.g., 1080p asti 720p), sitten vaihda takaisin.",
        "keywords": [
          "Black Näyttö",
          "Decoder Nollaa"
        ]
      },
      {
        "title": "Päivitä Android Järjestelmä WebView ja Käynnistä uudelleen Sovellus",
        "description": "Varmista Android Järjestelmä WebView on ylös asti päivämäärä, sitten swipe KuroTube suljettu alkaen Viimeaikainen Apps ja relaunch.",
        "keywords": [
          "Järjestelmä WebView",
          "Käynnistä uudelleen Sovellus"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Unexpected Sovellus Crashes (Pakota Sulje)",
    "summary": "Estä sudden crashes tekijänä freeing ylös tausta RAM ja clearing corrupted WebView välimuisti tiedostot.",
    "steps": [
      {
        "title": "Sulje Heavy Tausta Apps",
        "description": "Poistu adequate maksuton RAM ja vähintään1GB maksuton internal tallennustila ennen toistetaan4K60FPSstriimit.",
        "keywords": [
          "Pakota Sulje",
          "Laite RAM"
        ]
      },
      {
        "title": "Tyhjennä Sovellus Välimuisti -ssa Android Asetukset",
        "description": "Siirry asti Laite Asetukset > Apps > KuroTube > Tallennustila > Tyhjennä välimuisti (vältä Tyhjennä Tiedot jos sinä on offline lataukset).",
        "keywords": [
          "Android Tyhjennä välimuisti",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Fixing Koko näyttö Ei Rotating Automaattisesti asti Landscape",
    "summary": "Jos pressing koko näyttö tai tilting sinun soita fails asti vaihda orientation, tarkista sinun Android järjestelmä rotation lukitse.",
    "steps": [
      {
        "title": "Tarkista Automaattinen-Kierrä Kytkin -ssa Android Nopea Asetukset",
        "description": "Swipe down sinun tila palkki ja vahvista tuo Automaattinen-Kierrä on käännetty päällä.",
        "keywords": [
          "Automaattinen-Kierrä",
          "Koko näyttö"
        ]
      },
      {
        "title": "Napauta Koko näyttö Kehys Kuvake Manually",
        "description": "Napauta kulma-brackets koko näyttö kuvake -ssa alaosa-oikea soitin kulma asti pakota landscape ilman relying päällä gyroscope.",
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Synkronoidaan Physical Soita Äänenvoimakkuus Painikkeet kanssa KuroTube Soitin Slider",
    "summary": "KuroTube integrates hardware AudioManager tapahtumat joten pressing sinun phone's sivu äänenvoimakkuus avaimet stays -ssa synkronoi kanssa -ssa-soitin äänenvoimakkuus palkki.",
    "steps": [
      {
        "title": "Varmista Äänenvoimakkuus Avaimet Hallitse Media Striimaa",
        "description": "Sisällä KuroTube soitin, Äänenvoimakkuus Ylös/Down avaimet automaattisesti hallitse Android media ääni striimaa.",
        "keywords": [
          "Physical Äänenvoimakkuus",
          "Media Striimaa"
        ]
      },
      {
        "title": "Tarkista Tee Ei Disturb tai Turvallinen Äänenvoimakkuus Rajat",
        "description": "Jos äänenvoimakkuus stops increasing mennyt70%, tarkista varten Android's Turvallinen Headphone Äänenvoimakkuus Rajoita varoitus kehota.",
        "keywords": [
          "Äänenvoimakkuus Rajoita",
          "Synkronoi"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled tai Hidas Sovellus Avaaminen Intro Animaatio",
    "summary": "KuropeningH/KuropeningV käynnistä intro adapts automaattisesti asti näyttö orientation kanssa7.5-toinen turvallisuus timeout.",
    "steps": [
      {
        "title": "Odota varten Automatic Transition asti Etusivu",
        "description": "Jos CPU lataa on korkea klo startup, sovellus automaattisesti skips mennyt intro jälkeen muutama sekuntia sisään Etusivu.",
        "keywords": [
          "Sovellus Intro",
          "Etusivu Transition"
        ]
      },
      {
        "title": "Pidä Laite Orientation Steady varten Ensimmäinen3Sekuntia",
        "description": "Vältä rotating sinun laite repeatedly aikana avaaminen animaatio joten natiivi soitin tekee ei lataa uudelleen asset.",
        "keywords": [
          "Alkuperäinen Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Video Lataukset Stuck klo Certain Percentage",
    "summary": "Jatka suuri video lataukset interrupted tekijänä verkko switches tai laite nuku tila.",
    "steps": [
      {
        "title": "Temporarily Pidä Näyttö Päällä / Unrestrict Akku Kun Ladataan",
        "description": "Pidä näyttö aktiivinen tai exempt KuroTube alkaen tausta akku throttling kun ladataan tiedostot yli1GB.",
        "keywords": [
          "Lataa Stuck",
          "Akku"
        ]
      },
      {
        "title": "Jatka alkaen Tekijästudio Luonnokset",
        "description": "Re-valitse sama video tiedosto -ssa Studio; lataukset automaattisesti jatka alkaen viimeinen valmis chunk kun tuettu.",
        "keywords": [
          "Jatka Lataa",
          "Studio Luonnokset"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Fixing Pikkukuvat ja Kanava Avatars Failing asti Lataa päällä Etusivu",
    "summary": "Korjaa gray placeholder boxes tai broken kuva kuvakkeet tekijänä checking DNS suodattimet ja refreshing kuva välimuisti.",
    "steps": [
      {
        "title": "Tarkista Onko Yksityinen DNS tai Ad-Blockers Estä Assets",
        "description": "Aggressive DNS säännöt voi estä ulkoinen kuva CDNs. Yritä temporarily vaihtaminen pois päältä mukautettu Yksityinen DNS.",
        "keywords": [
          "Puuttuu Pikkukuvat",
          "Yksityinen DNS"
        ]
      },
      {
        "title": "Vedä Down Etusivu Näyttö asti Lataa uudelleen",
        "description": "Vedä asti päivitä tai tyhjennä kuva välimuisti alla Asetukset > Tallennustila & Tiedot.",
        "keywords": [
          "Vedä asti Päivitä",
          "Kuva Välimuisti"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Akku Drain Kun Katselu60FPSAnime",
    "summary": "60FPSja4Kdecoding vaadi higher GPU throughput; seuraa nämä tipit asti säilytä akku aikana pitkä katselu istunnot.",
    "steps": [
      {
        "title": "Käytä 720p tai Vakio 1080p Alla25% Akku",
        "description": "Stepping down alkaen4Kasti 1080p tai 720p cuts hardware video decoding virta käyttö substantially.",
        "keywords": [
          "Tallenna Akku",
          "60FPS"
        ]
      },
      {
        "title": "Käytä OLED Tumma Teema ja Moderate Kirkkaus",
        "description": "#00040C tumma teema turns pois päältä black OLED pixels ja pitää sinun soita käynnissä cooler.",
        "keywords": [
          "OLED Näytä",
          "Laite Lämpötila"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Soita Overheating Aikana Elä Striimit tai4KToisto",
    "summary": "Estä thermal throttling ja kehys drops caused tekijänä laite heat buildup aikana extended katselu istunnot.",
    "steps": [
      {
        "title": "Poista Thick Tapaukset ja Vältä Nopea Charging Kun Katselu",
        "description": "Nopea charging simultaneously kanssa60FPSsuoratoisto dramatically increases akku heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Käännä Pois päältä Ambient Tila ja Astu Down asti 720p60",
        "description": "Anna sinun soita5-minuutti cooldown tai vähennä GPU workload tekijänä disabling ylimääräinen visuaalinen shaders.",
        "keywords": [
          "Vähennä GPU Lataa",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Fixing Bluetooth Ääni Viivytä päällä TWS Earbuds ja Kuulokkeet",
    "summary": "Jos ääni lags fraction toinen takana video päällä wireless kuulokkeet, ota käyttöön matala-latency tila päällä sinun ääni gear.",
    "steps": [
      {
        "title": "Käännä Päällä Peli / Matala Latency Tila -ssa Sinun Earbuds Sovellus",
        "description": "Useimmat moderni TWS earbuds sisällytä Peli Tila tuo drops Bluetooth latency alkaen ~250ms asti alla 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Peli Tila"
        ]
      },
      {
        "title": "Vaihda Ääni Codec -ssa Android Asetukset Jos Tarvitaan",
        "description": "Käytä AAC tai aptX Adaptive codecs missä tuettu ja vähennä2.4GHz wireless interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Näytä Fit varten Notches, Punch-Holes & Edge-asti-Edge Näytöt",
    "summary": "KuroTube täysin tukee Android Edge-asti-Edge insets joten tila bars ja navigointi gestures ei koskaan obscure interactive hallintanapit.",
    "steps": [
      {
        "title": "Käytä Natiivi16:9Fit Jos Kamera Cutout Covers Tekstitykset",
        "description": "Pinch inward aikana koko näyttö toisto asti palaa video sisällä turvallinen margins away alkaen etuosa kamera cutout.",
        "keywords": [
          "Kamera Cutout",
          "Edge-asti-Edge"
        ]
      },
      {
        "title": "Tarkista Android Koko näyttö Sovellus Cutout Asettaminen",
        "description": "Alla Android Asetukset > Näytä > Kamera Cutout / Koko näyttö Apps, varmista KuroTube on aseta asti Automaattinen.",
        "keywords": [
          "Punch-Hole",
          "Tila Palkki"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "Käyttäen KuroTube -ssa Jaa-Näyttö ja Multi-Ikkuna Tila",
    "summary": "Katso anime -ssa yläosa puoli sinun näyttö kun ottaminen muistiinpanot tai replying asti viestit -ssa alaosa puoli päällä Android.",
    "steps": [
      {
        "title": "Avaa Viimeaikainen Apps ja Napauta KuroTube Sovellus Kuvake",
        "description": "Napauta KuroTube kuvake yllä sen esikatselu kortti -ssa Android Viimeaikainen Apps switcher.",
        "keywords": [
          "Jaa Näyttö",
          "Multi-Ikkuna"
        ]
      },
      {
        "title": "Valitse Jaa Näyttö ja Poimi Toinen Sovellus",
        "description": "KuroTube's responsive UI automaattisesti adapts asti narrow container dimensions.",
        "keywords": [
          "Responsive Asettelu",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Fixing Virtuaalinen Keyboard Covering Kommentti tai Danmaku Syöte Kentät",
    "summary": "Jos päällä-näyttö keyboard obscures kommentti syöte ruutu kun typing, adjust scroll keskity tai vaihda orientation temporarily.",
    "steps": [
      {
        "title": "Scroll Kommentti Drawer Ylös Slightly Ennen Typing",
        "description": "Napauta kommentti ruutu joten viewport scrolls syöte cleanly yllä soft keyboard.",
        "keywords": [
          "Soft Keyboard",
          "Kommentti Ruutu"
        ]
      },
      {
        "title": "Käytä Pysty Tila varten Pitkä Kommentit",
        "description": "Pidä soita vertically kun composing longer vastaukset varten enimmäis lukeminen tila yllä keyboard.",
        "keywords": [
          "Pysty Tila",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Troubleshooting Soitin Virhe Viestit tai Unsupported Muoto Varoitukset",
    "summary": "Ratkaise toisto virheet caused tekijänä vanhentunut media striimaa tunnukset tai sudden yhteys drops.",
    "steps": [
      {
        "title": "Napauta Retry päällä Soitin Virhe Overlay",
        "description": "Napauta Lataa uudelleen -ssa keskus soitin asti pyydä fresh, kelvollinen striimaa URL-osoite.",
        "keywords": [
          "Soitin Virhe",
          "Lataa uudelleen"
        ]
      },
      {
        "title": "Tarkista Sinun Android Järjestelmä Päivämäärä & Aika",
        "description": "ulos--synkronoi laite clock voi aiheuta HTTPS suoratoisto varmenne checks asti epäonnistu.",
        "keywords": [
          "Automatic Aika",
          "HTTPS Varmenne"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Fixing Delayed Työnnä-ilmoitukset varten Uusi Lataukset",
    "summary": "Varmista Android akku optimization on ei putting KuroTube's tausta ilmoitus listener asti nuku.",
    "steps": [
      {
        "title": "Aseta KuroTube Akku Käyttö asti Unrestricted",
        "description": "Avaa Laite Asetukset > Apps > KuroTube > Akku ja valitse Unrestricted.",
        "keywords": [
          "Delayed Ilmoitukset",
          "Unrestricted Akku"
        ]
      },
      {
        "title": "Salli Tausta Tiedot Käyttö",
        "description": "Vahvista järjestelmä Tiedot Saver on ei esto tausta verkko tiedot varten KuroTube.",
        "keywords": [
          "Tausta Tiedot",
          "Työnnä Ilmoitus"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking VPN, Proxy, ja Yksityinen DNS Compatibility Kun Suoratoisto",
    "summary": "Distant VPN tunnels voi bottleneck60FPSsuoratoisto throughput tai laukaise ylimääräinen tietoturva haasteet.",
    "steps": [
      {
        "title": "Keskeytä VPN Temporarily Aikana Heavy Buffering",
        "description": "Yhdistä suoraan läpi sinun paikallinen ISP asti saavuta nearest matala-latency CDN edge palvelin.",
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": "Käytä Jaa Tunneling Jos VPN On Pakollinen",
        "description": "Bypass KuroTube -ssa sinun VPN sovellus's Jaa Tunneling luettelo joten video striimit suorita klo täysi nopeus.",
        "keywords": [
          "Jaa Tunneling",
          "Täysi Nopeus"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Fixing Visuaalinen Glitches tai UI Stutter päällä Older GPUs",
    "summary": "Optimoi scrolling ja animaatio smoothness päällä budget tai older Android hardware.",
    "steps": [
      {
        "title": "Käännä Pois päältä Mascot Animations ja Vähennä Liike",
        "description": "Avaa Asetukset > Ulkoasu & Sovellus ja poista käytöstä Tako Mascot Animations / Vähennä Liike asti helpota UI rendering.",
        "keywords": [
          "Visuaalinen Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Päivitä Android Järjestelmä WebView alkaen Toista Tallenna",
        "description": "Päivitetään WebView installs uusimmat Chromium hardware acceleration fixes.",
        "keywords": [
          "Päivitä WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering Sovellus Jos Tyhjä Näyttö Appears päällä Navigointi",
    "summary": "Käytä rakennettu--ssa Lataa uudelleen painike tai Virhe Boundary palautus whenever sivu module fails asti lataa.",
    "steps": [
      {
        "title": "Napauta Lataa uudelleen päällä Palautus Overlay",
        "description": "Jokainen näytä on suojattu tekijänä ErrorBoundary offering Retry ja Takaisin etusivulle palautus actions.",
        "keywords": [
          "Tyhjä Näyttö",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Sulje Sovellus alkaen Viimeaikainen Apps ja Relaunch",
        "description": "Closing ja reopening spawns fresh WebView renderer käsittele.",
        "keywords": [
          "Fresh Renderer",
          "Viimeaikainen Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Vähimmäis Android OS Requirements ja Laite Specifications",
    "summary": "Tarkista tuo sinun soita tai tablet meets baseline requirements varten smooth60FPStoisto, Äänihaku, ja KuroShorts.",
    "steps": [
      {
        "title": "Vahvista Vähimmäis Android Versio (Android7.0/ Rajapinta24)",
        "description": "KuroTube tukee Android7.0Nougat ja newer, kanssa peak suorituskyky päällä Android10läpi Android16.",
        "keywords": [
          "Android7.0",
          "Rajapinta24"
        ]
      },
      {
        "title": "Varmista Adequate RAM ja Maksuton Tallennustila",
        "description": "Vähintään3GB RAM ja500MB maksuton tallennustila ovat suositellut varten caching ja offline lataukset.",
        "keywords": [
          "3GB RAM",
          "Vähimmäis Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Troubleshooting Kuvakaappaus Attachment Lataukset -ssa Ohjekeskus",
    "summary": "Jos kuvakaappaus fails asti liitä päällä Yhteystieto Meitä muodosta, vahvista kuva muoto ja5MB tiedosto koko rajoita.",
    "steps": [
      {
        "title": "Käytä PNG, JPG, tai WebP Kuva Muodot",
        "description": "Vältä selecting RAW kamera tiedostot tai PDFs -ssa Ohjekeskus kuvakaappaus picker.",
        "keywords": [
          "Kuvakaappaus Attachment",
          "5MB Rajoita"
        ]
      },
      {
        "title": "Resize tai Rajaa Kuvat Larger Kuin5MB",
        "description": "Vakio soita screenshots ovat tyypillisesti300KB–2MB; rajaa asti olennainen alue jos oversized.",
        "keywords": [
          "Compress Kuva",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "Käyttäen Android Takaisin Painike asti Dismiss Modals ja Drawers",
    "summary": "Pressing Android Takaisin painike tai edge gesture cleanly exits koko näyttö tila, closes avaa drawers, tai navigates takaisin etusivulle.",
    "steps": [
      {
        "title": "Paina Takaisin Kerran asti Poistu Koko näyttö Video",
        "description": "Kun katselu -ssa landscape koko näyttö, takaisin gesture exits smoothly takaisin asti vakio katso sivu.",
        "keywords": [
          "Takaisin Painike",
          "Gesture Navigointi"
        ]
      },
      {
        "title": "Paina Takaisin asti Palaa asti Edellinen Sivu",
        "description": "-ssa-sovellus HashRouter navigointi historia integrates seamlessly kanssa Android's järjestelmä Takaisin handling.",
        "keywords": [
          "HashRouter",
          "Takaisin Navigointi"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Mukaan lukien Täydellinen Diagnostic Tiedot Kun Contacting Tuki",
    "summary": "Auta KuroTeam engineers ratkaise bugs faster tekijänä mukaan lukien sinun sovellus versio, laite malli, ja reproduction vaiheet.",
    "steps": [
      {
        "title": "Tarkista Sovellus Versio -ssa Asetukset > Tietoa",
        "description": "Merkitse muistiin KuroTube rakenna numero (e.g., v1.1.8+Vakaa.202611292200) ja sinun Android soita malli.",
        "keywords": [
          "Diagnostic Tiedot",
          "Sovellus Versio"
        ]
      },
      {
        "title": "Lähetä Tiedot -ssa Yhteystieto Meitä Muodosta",
        "description": "Kuvaile vaiheet leading ylös asti virhe, tarkka virhe teksti näytetty, ja liitä kuvakaappaus jos käytettävissä.",
        "keywords": [
          "Yhteystieto Meitä",
          "Bug Ilmoita"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Paikallinen Tallennustila Database (IndexedDB)",
    "summary": "Jos paikallinen katseluhistoria tai vieras istunto tiedot fails asti tallenna due asti tallennustila corruption, safely re-initialize paikallinen database.",
    "steps": [
      {
        "title": "Synkronoi tai Merkitse muistiin Tärkeä Kohteet Ensimmäinen",
        "description": "Jos kirjautunut -ssa asti tili, sinun synkronoitu tiedot remains preserved safely.",
        "keywords": [
          "Corrupted IndexedDB",
          "Paikallinen Nollaa"
        ]
      },
      {
        "title": "Suorita Välimuisti & Paikallinen Istunto Cleanup -ssa Asetukset",
        "description": "Siirry asti Asetukset > Tallennustila & Tiedot, valitse Nollaa Paikallinen Välimuisti, ja relaunch sovellus.",
        "keywords": [
          "Nollaa Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Miten asti Aloita ja Siirry KuroTube Etusivu",
    "summary": "nopea opasta asti käyttäen navigointi palkki, instant hae, ja Shortsit, Tilaukset, ja Kirjasto välilehdet.",
    "steps": [
      {
        "title": "Valitse Sisältö Vyöhyke päällä Etusivu",
        "description": "Käytä luokka välilehdet tällainen kuin Anime, Donghua, Musiikki, tai Pelaaminen klo yläosa Etusivu asti suodata syötä -ssa todellinen aika.",
        "keywords": [
          "etusivu",
          "navigointi",
          "hakeminen aloitettu",
          "vyöhykkeet"
        ]
      },
      {
        "title": "Käytä \"?\" Keyboard Shortcut",
        "description": "Paina kysy merkitse (?) avain klo mikä tahansa aika asti näytä kaikki soitin ja navigointi shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTube kuin Etusivu Näyttö Sovellus (PWA)",
    "summary": "Asenna KuroTube asti sinun Android tai työpöytä etusivu näyttö varten koko näyttö koe ja offline lataukset käytä.",
    "steps": [
      {
        "title": "Siirry asti Asetukset -> Auta & Käytäntö -> Tietoa KuroTube",
        "description": "Napauta Asenna KuroTube Sovellus painike tai käytä Asenna kuvake -ssa sinun selain osoite palkki.",
        "keywords": [
          "pwa",
          "asenna",
          "sovellus",
          "offline"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Kanava Tilaukset ja Uusimmat Syötä Suodattimet",
    "summary": "Järjestä sinun suosikki kanavat, lajittele uusimmat lataukset, ja tuo/vie OPML tilaus luettelot.",
    "steps": [
      {
        "title": "Avaa Tilaukset Valikko",
        "description": "Napauta Tilaukset kuvake -ssa navigointi asti näytä uusin releases exclusively alkaen kanavat sinä seuraa.",
        "keywords": [
          "tilaukset",
          "tilaa",
          "syötä"
        ]
      },
      {
        "title": "OPML Portability",
        "description": "Siirry asti Asetukset -> Edistynyt -> Tallennustila & Tiedot asti vie tai tuo OPML tilaus luettelot.",
        "keywords": [
          "opml",
          "vie",
          "tuo",
          "rss"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "Subscribing asti Julkinen Kanava RSS2.0ja Atom1.0Feeds",
    "summary": "Jokainen tekijäkanava tarjoaa virallinen RSS/Atom syötä linkitä tuo automaattisesti excludes yksityinen ja Holvi videot.",
    "steps": [
      {
        "title": "Kopioi RSS Linkitä alkaen Kanava Profiili",
        "description": "Avaa tekijäkanava sivu ja valitse RSS / Atom Syötä vaihtoehto asti kopioi se sisään ulkoinen syötä reader.",
        "keywords": [
          "rss",
          "atom",
          "syötä"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Lukeminen Katseluaika Statistics Charts (Päivittäinen, Weekly, Monthly)",
    "summary": "Seuraa yhteensä minuuttia katsottu, päivittäinen averages, ja luokka breakdowns kautta Asetukset -> Aika Hallinta.",
    "steps": [
      {
        "title": "Valitse Päivä, Viikko, tai Kuukausi Alue",
        "description": "Siirry asti Asetukset ->2) Aika Hallinta ja napauta Päivä, Viikko, tai Kuukausi päällä Statistics Chart kortti.",
        "keywords": [
          "katseluaika",
          "statistics",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Enabling Bedtime Muistutukset, Rikko Hälytykset, ja Päivittäinen Shortsit Rajat",
    "summary": "Aseta bedtime muistutus aikatauluta (HH:MM), periodic rikko muistutukset, ja päivittäinen Shortsit syötä rajoita kanssa avaa lukitus Kiinnitä.",
    "steps": [
      {
        "title": "Configure Bedtime Tuntia ja Rikko Interval",
        "description": "Kytkin päällä Bedtime Muistutus ja valitse aloita/lopeta kertaa. Jos Shortsit rajoita on saavutettu, avaa lukitus se kanssa sinun Parental Hallitse Kiinnitä kun käytössä.",
        "keywords": [
          "bedtime",
          "rikko",
          "shortsit rajoita",
          "kiinnitä"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Differences Välillä Laite Mestari Kytkin, Tee Ei Disturb (DND), ja Tili Tietoturva",
    "summary": "Mestari Kytkin manages laite OS ilmoitus käyttöoikeus, kun Tili Tietoturva Hälytykset pysy aktiivinen jopa kun DND on päällä.",
    "steps": [
      {
        "title": "Avaa Asetukset ->3) Ilmoitukset",
        "description": "Napauta yläosa row asti hallitse OS käyttöoikeudet. Käytä DND asti silence säännöllinen ilmoitukset ilman esto critical tili tietoturva hälytykset.",
        "keywords": [
          "ilmoitukset",
          "dnd",
          "tietoturva",
          "käyttöoikeudet"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Configuring Aikataulutettu Digests ja Hiljainen Tuntia",
    "summary": "Bundle päivittäinen tai weekly kanava hälytykset sisään yksi älykäs kooste ja ota käyttöön automatic Hiljainen Tuntia.",
    "steps": [
      {
        "title": "Ota käyttöön Aikataulutettu Kooste & Kanava Säännöt",
        "description": "Siirry asti Asetukset -> Ilmoitukset -> Aikataulutettu Kooste tai configure Hiljainen Tuntia -ssa Edistynyt Asetukset -> Ilmoitukset.",
        "keywords": [
          "kooste",
          "yhteenveto",
          "hiljainen tuntia"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Kuka Voi Kommentti, Vastaa, ja Lähetä Suora Viestit",
    "summary": "Rajoita interactions asti Kaikki tai Seurattu Käyttäjät Vain independently läpi Viesti Asetukset.",
    "steps": [
      {
        "title": "Avaa Anti-Harassment Hallintanapit Submenu",
        "description": "Siirry asti Asetukset ->4) Viesti Asetukset -> Anti-Harassment Hälytykset ja configure jokainen interaction ryhmä independently.",
        "keywords": [
          "anti-harassment",
          "kommentit",
          "dm",
          "estä"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Managing Estetty Avainsanat ja Tili Blocklists",
    "summary": "Suodata spam lauseet automaattisesti, lisää mukautettu estetty sanat, tai hae ja poista esto tilit alkaen sinun blocklist.",
    "steps": [
      {
        "title": "Hallitse Avainsanat & Blocklist",
        "description": "-ssa Viesti Asetukset, avaa Hallitse Oletus Blocklist Avainsanat asti muokkaa suodattimet tai Blocklist Hallinta asti poista esto tilit.",
        "keywords": [
          "avainsanat",
          "spam",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Enabling Accessibility Soitin, AAA Korkea Kontrasti, ja AMOLED Tila",
    "summary": "Mukauta Korkea Kontrasti teemat, fontti scaling ylös asti150%, 56px koske targets, ja vähennetty liike.",
    "steps": [
      {
        "title": "Ota käyttöön Accessibility Soitin & Teema Studio",
        "description": "Siirry asti Asetukset ->11) Accessibility tai Edistynyt Asetukset -> Näytä & Teema asti mukauta kontrasti, fontti skaalaa, ja liike tila.",
        "keywords": [
          "accessibility",
          "korkea kontrasti",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "Käyttäen Ääni Kuvaus (AD), SDH Tekstitykset, ja Kirjaudu Kieli Overlays",
    "summary": "soitin tukee tausta ääni ducking kun AD on aktiivinen, tekstitys scaling, ja kirjaudu kieli overlay ikkuna.",
    "steps": [
      {
        "title": "Configure Accessibility Seuraa Asetukset",
        "description": "Siirry asti Asetukset -> Edistynyt -> Tekstitykset & Accessibility Tracks asti priorisoi SDH, Ääni Kuvaus, ja tekstitys fontti koko.",
        "keywords": [
          "ääni kuvaus",
          "sdh",
          "kirjaudu kieli",
          "tekstitykset"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Video Kehykset, Video Loops, ja Kuva Watermarks",
    "summary": "Tallenna PNG/WebP kehykset tai ylös asti5-toinen video loops kanssa valinnainen watermarks ja nopea jaa tuki.",
    "steps": [
      {
        "title": "Configure Watermarks & Nopea Jaa",
        "description": "-ssa Asetukset ->5) Muu Asetukset, valitse sinun Kuva Watermark sijainti (Pois päältä, Keskus, Alaosa Oikea) ennen capturing kehykset -ssa soitin.",
        "keywords": [
          "watermark",
          "tallenna",
          "kuvakaappaus",
          "leike"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Lisääminen Aikaleima Muistiinpanot, X-Säde Kortit, ja Aika Capsules",
    "summary": "Tallenna kirjanmerkki avain video moments kanssa henkilökohtainen muistiinpanot, selaa hahmo trivia kautta X-Säde, tai aikatauluta Aika Kapseli.",
    "steps": [
      {
        "title": "Avaa Muistiinpanot tai X-Säde Välilehti päällä Katso Sivu",
        "description": "Kun katselu video, käytä X-Säde & Muistiinpanot paneeli asti tallenna timestamps tai tarkasta jakso trivia.",
        "keywords": [
          "xray",
          "muistiinpanot",
          "aikaleima",
          "kapseli"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Oppiminen Japani & Anime Ehdot kanssa Opiskele Tila",
    "summary": "Näytä dual bilingual tekstitykset, toista segments kanssa -B looping, ja tallenna uusi vocabulary asti sinun opiskele deck.",
    "steps": [
      {
        "title": "Avaa Opiskele Tila Sivu (/opiskele)",
        "description": "Valitse subtitled video ja ota käyttöön dual tekstitys näytä ja sentence looping.",
        "keywords": [
          "opiskele",
          "oppiminen",
          "dual tekstitykset",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Seuranta Sarja Julkaise Schedules ja Liittyminen Piiri Communities",
    "summary": "Näytä weekly jakso julkaise kalenteri ja keskustele uusimmat jakso theories kanssa fani Piirit.",
    "steps": [
      {
        "title": "Avaa Julkaise Kalenteri & Piirit Sivut",
        "description": "Käytä Julkaise Kalenteri valikko asti ota käyttöön anime/sarja päivitä muistutukset ja Piirit sivu varten keskustelu huoneet.",
        "keywords": [
          "kalenteri",
          "sarja",
          "piiri",
          "yhteisö"
        ]
      }
    ]
  }
};

export const fiCatalogs = {
  "costumeThemeLabels": {
    "all": "Kaikki Teemat",
    "classic": "Classic & Iconic",
    "sports": "Urheilu Arena",
    "professions": "Professions",
    "fantasy": "Fantasia & RPG",
    "scifi": "Tieteisfiktio & Cyber",
    "matsuri": "Japani Matsuri",
    "music": "Musiikki & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Animal",
    "adventure": "Seikkailu & Seasonal"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Cap",
      "description": "Crisp navy-valkoinen sailor cap kanssa joyful sea-breeze ilme ja kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pink ribbon kanssa blushing idol gaze ja blossom hymyile."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor kanssa pixel-optic stare ja cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Rajoitettu seasonal festival mask kanssa mischievous grin ja lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Golden crystal crown crafted varten Meri Sovereigns kanssa regal serene silmät."
    },
    "kuro_director": {
      "name": "Kuro Studio Director",
      "description": "Studio beret, clapperboard prop, ja sharp creative director keskity."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Shiny golden monocle, dapper mustache grin, ja bow sido."
    },
    "star_guardian": {
      "name": "Starlight Guardian Kuro",
      "description": "Celestial beret kanssa glowing star glasses ja magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing kanssa fiery justice silmät."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker gaze, sweatband, jersey collar, ja soccer ball valmis varten kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper cap, ja outstretched ball tallenna."
    },
    "football_referee": {
      "name": "Vastaa Referee Whistle",
      "description": "Strict referee silmät kanssa whistle blown ja keltainen/punainen kortti valmis."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater grin kanssa court headband ja spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Cool wink beneath crisp sun visor kun swinging tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Lightning-nopea badminton keskity kanssa sweatdrop ja feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Etusivu Suorita Slugger",
      "description": "Cheeky slugger wink kanssa batting cap ja wooden etusivu-suorita bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce soi warrior silmät, band-aid grit, padded headgear & punainen boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Mestari",
      "description": "Rauhoita martial arts keskity, valkoinen-punainen hachimaki, ja championship gold medal."
    },
    "swimmer_splash": {
      "name": "Meri Butterfly Swimmer",
      "description": "Cheerful splash silmät takana tinted swim goggles ja swim cap."
    },
    "cyclist_aero": {
      "name": "Kiertele Sprint Cyclist",
      "description": "Aerodynamic cycling helmet, sleek sport visor, ja energetic grin."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing helmet kanssa tinted visor ja checkered victory liputa!"
    },
    "surfer_wave": {
      "name": "Tidal Heiluta Surfer",
      "description": "Laid-takaisin shades, tropical lei collar, ja bright surfboard."
    },
    "skater_street": {
      "name": "Katu Kickflip Skater",
      "description": "Backwards skate cap, toothy grin, hoodie, ja katu skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp yksittäinen-eye tavoittele kanssa quiver collar ja wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined kasvot lifting heavy steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused gaze kanssa crisp fencing foil ja victory stance."
    },
    "master_chef": {
      "name": "Five-Star Mestari Chef",
      "description": "Onnellinen rosy hymyile alla tall valkoinen chef toque kun whisking ylös soup."
    },
    "detective_noir": {
      "name": "Mysteeri Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, ja magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Tila Astronaut",
      "description": "Laaja starry silmät sisällä gleaming tila helmet holding laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Laji reassuring hymyile kanssa head-mirror reflector, stethoscope, ja välitä kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Pelasta Firefighter",
      "description": "Fearless firefighter stare alla keltainen pelasta helmet kanssa vesi hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol silmät takana cool aviators, peaked cap, ja whistle."
    },
    "pilot_sky": {
      "name": "Sky Captain Aviator",
      "description": "Dashing aviator goggles päällä flight cap kanssa golden wing merkki ja compass."
    },
    "scholar_grad": {
      "name": "Yläosa Honor Graduate",
      "description": "Studious kierros glasses, mortarboard cap, crimson sido, ja stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic silmät, velvet beret, ja colorful paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged grin kanssa welding goggles, turvallisuus helmet, ja wrench."
    },
    "photo_journalist": {
      "name": "Scoop Kamera Reporter",
      "description": "Hälytä kamera-välähdä hymyile kanssa paina cap ja DSLR kamera valmis."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful grin kanssa thick mustache ja trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Star Wizard",
      "description": "Glowing mystical silmät alla starry pointed hat holding arcane wand."
    },
    "paladin_knight": {
      "name": "Silver Crest Paladin",
      "description": "Noble determined silmät takana steel helm crest kanssa sword & suojaa."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet ja wooden battle suojaa."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful silmät beneath floating golden halo kanssa healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp grin kanssa cute crimson horns ja glowing potion flask."
    },
    "potion_witch": {
      "name": "Midnight Brew Witch",
      "description": "Sly cat-tykkää wink alla laaja witch hat brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Curious spectacles scanning avaa ancient spellbook glowing runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Serene cosmic silmät framed tekijänä golden circlet ja floating crystal orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy silmät, playful tongue blep, ja twin-bell jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit silmät kanssa fiery scarf ja crystal flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Sydän-sparkling silmät beneath pearlescent unicorn horn ja flower scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate grin kanssa tricorne hat, gold leikkaa, ja shiny treasure kolikko!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused gamer silmät kanssa RGB neon headset ja wireless pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Kehys Mecha Pilot",
      "description": "Nolla-G combat gaze wearing V-fin mecha crest ja tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset glowing neon pink kanssa amazed avaa mouth."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Digitaalinen pixel optics, twin cyber antennae, ja floating holo tablet."
    },
    "pixel_arcade": {
      "name": "Retro8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, cap, ja retro console controller valmis varten korkea pisteytä."
    },
    "cyber_hacker": {
      "name": "Neon Grid Netrunner",
      "description": "Mysterious yö-vision optics cracking firewalls päällä holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, ja plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity silmät, glowing antennae, ja tila orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Star",
      "description": "Twin glowing neon cyber kuulokkeet kanssa sparkling star idol gaze."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral gaze katselu aika bend läpi golden pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai gaze alla golden crescent kabuto ja katana."
    },
    "shinobi_shadow": {
      "name": "Midnight Varjo Ninja",
      "description": "Sharp shinobi silmät beneath metal headband protector ja spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit silmät kanssa valkoinen-punainen fox ears ja lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Cool puoli-lidded stoic stare shaded tekijänä laaja bamboo kasa hat."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting festival hype kanssa twisted matsuri headband ja twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, ja painted folding fani."
    },
    "onsen_relax": {
      "name": "Hot Spring Onsen Towel",
      "description": "Blissful steamed-ulos sleepy hymyile kanssa folded valkoinen towel päällä head ja matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Mestari",
      "description": "Mouthwatering starry gaze wearing adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing hyvä fortune kanssa festival lantern."
    },
    "tengu_wind": {
      "name": "Mountain Tengu Spirit",
      "description": "Mischievous mountain spirit kanssa punainen oni mask charm ja sacred kelaa fani."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Crisp twisted headband, kimono collar, ja fresh salmon sushi platter!"
    },
    "idol_center": {
      "name": "Vaihe Keskus Star Idol",
      "description": "Dazzling starlight silmät, sparkling tiara, ribbon, ja glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar wink kanssa star shades ja blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping hymyile wearing studio DJ cans ja holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise kanssa conductor hat, bow sido, ja baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful suljettu-eye ilme toistetaan polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Midnight Jazz Brass",
      "description": "Smooth soulful groove kanssa tumma shades, beret, ja golden trumpet!"
    },
    "fan_wotagei": {
      "name": "Super Fani Lightstick",
      "description": "Sydän-silmät idol supporter cheering loudly kanssa glowing dual-väri lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing sydän ulos kanssa sydän-shaped glasses ja wireless mikrofoni!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Opiskele Beats",
      "description": "Drowsy peaceful vibe alla cozy kuulokkeet kanssa steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked leike, ja drumsticks."
    },
    "boba_lover": {
      "name": "Brown Sugar Boba Fani",
      "description": "Cheeks puffed sipping pearl boba tea beneath adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Warm delighted hymyile, berry beret, apron, ja crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Taide Barista",
      "description": "Charming café wink kanssa green barista visor, apron, ja latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Sydän-filled silmät decorating sweet pastries kanssa cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Päivitetty onnellinen blep licking towering kaksinkertainen-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Yö",
      "description": "Excited cheesy grin holding hot melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Isännöi",
      "description": "Rauhoita perinteinen hospitality serving frothy Uji matcha tea."
    },
    "onigiri_picnic": {
      "name": "Aamu Picnic Onigiri",
      "description": "Rushing aamu toast-tyyli cute mouth chomping seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Kohtele",
      "description": "Drooling onnellinen sparkle silmät holding warm golden fish-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka Takoyaki Flipper",
      "description": "Proud sizzling chef squint kanssa frying pan flipping hot octopus balls!"
    },
    "neko_black_cat": {
      "name": "Midnight Neko Ears",
      "description": "Mischievous cat-slit silmät, whiskers, bell collar, ja yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, ja strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable silmät sisällä kierros panda hoodie hugging cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Päivä Froggy",
      "description": "Cheerful kierros frog hoodie keeping dry kanssa giant green leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy silmät sisällä fluffy golden Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Warm Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, ja dripping jar honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Kierros cute penguin hood kanssa talvi scarf ja squeaky keltainen rubber duck!"
    },
    "dino_chomp": {
      "name": "Vähän Chomp Dino",
      "description": "Fierce vielä cute toothy dino rawr sisällä spiked green dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity silmät, twin bobble antennae, ja sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Midnight Star Pajamas",
      "description": "Cozy puoli-asleep hymyile kanssa pilvi nuku mask pushed ylös & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen serene suljettu hymyile kanssa fresh vähän green leaf sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles päällä fur-leikattu explorer hood holding brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Curious scouting silmät alla pith helmet peeking läpi binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild West Sheriff Tako",
      "description": "Sly squinting standoff stare kanssa laaja cowboy hat ja golden star merkki!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly laaja-eyed underwater ihmettele kanssa scuba mask ja treasure kolikko!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful grin kanssa straw sun hat ja fishing rod cast asti sea!"
    },
    "santa_holiday": {
      "name": "Talvi Santa Kuro",
      "description": "Jolly rosy-cheeked Santa hymyile kanssa fluffy beard-mustache & lahja ruutu!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-cute jack-o-lantern grin carrying trick-tai-kohtele bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming hymyile alla braided flower crown holding fresh bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Warm snuggly wink -ssa knitted beanie clutching steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Peak Climber",
      "description": "Kelaa-kissed victory grin päällä korkea mountain summit kanssa expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Yö Camper",
      "description": "Awestruck silmät katselu fireflies kanssa warm beanie ja glowing lantern."
    },
    "aurora_voyager": {
      "name": "Aurora Ice Voyager",
      "description": "Dazzling prism crown-hood explorer holding radiant northern crystal orb!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "Ylös asti30Virtuaalinen Kolikot/päivä ansaitse cap",
        "2Danmaku värit (Valkoinen, Sky Sininen)",
        "150-char kommentti rajoita"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50Virtuaalinen Kolikot/päivä ansaitse cap",
        "3Danmaku värit +300-char kommentit",
        "Unlocks Avatar Kehykset -ssa Kuro Ostele"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80Virtuaalinen Kolikot/päivä ansaitse cap",
        "4Danmaku värit + Neon Glow tyyli",
        "500-char kommentti rajoita"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120Virtuaalinen Kolikot/päivä ansaitse cap",
        "5Danmaku värit + Pixel Retro tyyli",
        "800-char kommentit & ylimääräinen Mascot outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175Virtuaalinen Kolikot/päivä ansaitse cap",
        "6Danmaku värit + Sakura Gradient tyyli",
        "1,200-char kommentit + Prestige merkki aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250Virtuaalinen Kolikot/päivä ansaitse cap",
        "Kaikki7Danmaku värit + Gold Aurora tyyli",
        "1,600-char kommentit + Kaikki Kuro Ostele tiers avattu"
      ]
    },
    "6": {
      "name": "Meri Sovereign",
      "perks": [
        "Enimmäis400Virtuaalinen Kolikot/päivä ansaitse cap",
        "Sovereign Lv6 Crown Merkki &2,000-char kommentit",
        "Yksinoikeudellinen Crown Aurora mascot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Päivä1",
    "2": "Päivä2",
    "3": "Päivä3+ Freeze",
    "4": "Päivä4",
    "5": "Päivä5",
    "6": "Päivä6",
    "7": "Päivä7Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Heiluta",
      "description": "Juhli autumn anime ensi-ilta festival kanssa seasonal tehtävät ja rajoitettu Sakura Heiluta merkki!",
      "badgeText": "Rajoitettu Tapahtuma"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Päivittäinen Harbor Tarkista--ssa",
      "description": "Täydellinen sinun päivittäinen tarkista--ssa streak kerran tänään."
    },
    "mis_daily_watch3": {
      "title": "Katso3Videot",
      "description": "Katso3ainutlaatuinen videot tai Shortsit tänään."
    },
    "mis_daily_comment1": {
      "title": "Poistu Thoughtful Kommentti",
      "description": "Julkaise vähintään1kommentti päällä mikä tahansa video tänään."
    },
    "mis_daily_share1": {
      "title": "Jaa Video",
      "description": "Jaa1video kautta keskustelu tai linkitä tänään."
    },
    "mis_weekly_watch10": {
      "title": "Weekly Binge Explorer",
      "description": "Katso10videot aikana nykyinen viikko."
    },
    "mis_weekly_comments5": {
      "title": "Weekly Yhteisö Ääni",
      "description": "Poistu5kommentit poikki KuroTube tämä viikko."
    },
    "mis_weekly_follow2": {
      "title": "Löydä Uusi Tekijät",
      "description": "Seuraa2kanavat tämä viikko."
    },
    "mis_once_first_follow": {
      "title": "Ensimmäinen Crew Ally",
      "description": "Seuraa sinun ensimmäinen KuroTube tekijäkanava."
    },
    "mis_once_first_upload": {
      "title": "Tekijä Debut",
      "description": "Lataa sinun ensimmäinen video tai Lyhyt -ssa Studio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Katselu Marathon",
      "description": "Katso5videot aikana Kuro Matsuri seasonal festival."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Ensimmäinen Splash",
      "description": "Katso sinun ensimmäinen video."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Katso10videot yhteensä."
    },
    "ach_watch_25": {
      "title": "Sarja Marathoner",
      "description": "Katso25videot yhteensä."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Katso50videot yhteensä."
    },
    "ach_min_30": {
      "title": "Puoli-Tunti Diver",
      "description": "Accumulate30minuuttia katsottu."
    },
    "ach_min_120": {
      "title": "Deep Striimaa Voyager",
      "description": "Accumulate120minuuttia katsottu."
    },
    "ach_cmt_1": {
      "title": "Ensimmäinen Ripple",
      "description": "Julkaise sinun ensimmäinen kommentti."
    },
    "ach_cmt_10": {
      "title": "Aktiivinen Commentator",
      "description": "Julkaise10kommentit."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Julkaise30kommentit."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Seuraa1kanava."
    },
    "ach_follow_5": {
      "title": "Piiri Supporter",
      "description": "Seuraa5kanavat."
    },
    "ach_follow_12": {
      "title": "Patron Tekijät",
      "description": "Seuraa12kanavat."
    },
    "ach_share_1": {
      "title": "Signaali Flare",
      "description": "Jaa1video."
    },
    "ach_share_10": {
      "title": "Heiluta Broadcaster",
      "description": "Jaa10videot."
    },
    "ach_contrib_1": {
      "title": "Ääni & Verse Ally",
      "description": "On1yhteisö tekstitys tai dub hyväksytty."
    },
    "ach_contrib_5": {
      "title": "Mestari Localization Guild",
      "description": "On5yhteisö tekstitykset tai dubs hyväksytty."
    },
    "ach_up_1": {
      "title": "Ensimmäinen Ensi-ilta",
      "description": "Lataa1video asti Studio."
    },
    "ach_up_5": {
      "title": "Rising Director",
      "description": "Lataa5videot."
    },
    "ach_up_15": {
      "title": "Studio Legend",
      "description": "Lataa15videot."
    },
    "ach_like_5": {
      "title": "Spark Applause",
      "description": "Vastaanota5tykkäykset päällä videosi."
    },
    "ach_like_25": {
      "title": "Crowd Suosikki",
      "description": "Vastaanota25tykkäykset päällä videosi."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Vastaanota100tykkäykset päällä videosi."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Saavuta3-päivä tarkista--ssa streak."
    },
    "ach_str_7": {
      "title": "Weekly Anchor",
      "description": "Saavuta7-päivä tarkista--ssa streak."
    },
    "ach_str_14": {
      "title": "Unbroken Nykyinen",
      "description": "Saavuta14-päivä tarkista--ssa streak."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Saavuta30-päivä tarkista--ssa streak."
    },
    "ach_lvl_2": {
      "title": "Reef Promotion",
      "description": "Saavuta Taso2(Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Abyssal Ascension",
      "description": "Saavuta Taso4(Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Meri Sovereign",
      "description": "Saavuta Enimmäis Taso6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Lunasta1tehtävä palkitse."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Lunasta10tehtävä palkinnot."
    },
    "ach_coins_200": {
      "title": "Pearl Gatherer",
      "description": "Ansaitse200elinaikainen Virtuaalinen Kolikot."
    },
    "ach_coins_1000": {
      "title": "Sunken Holvi",
      "description": "Ansaitse1,000elinaikainen Virtuaalinen Kolikot."
    },
    "ach_cos_1": {
      "title": "Ensimmäinen Cosmetic",
      "description": "Omista1cosmetic kohde alkaen Kuro Ostele."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Omista5cosmetic kohteet."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Heiluta Herald",
      "description": "Rajoitettu merkki ansaittu aikana Kuro Matsuri: Sakura Heiluta."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Tidal Cyan Kehys",
      "description": "Glowing deep-sea cyan reunus varten sinun avatar."
    },
    "frame_sakura": {
      "name": "Sakura Blossom Kehys",
      "description": "Soft sakura pink-indigo gradient avatar soi."
    },
    "frame_cyber_gold": {
      "name": "Solar Sovereign Kehys",
      "description": "Prestige golden cyber halo kehys."
    },
    "frame_aurora": {
      "name": "Aurora Matrix Kehys",
      "description": "Emerald ja electric cyan aurora shimmer."
    },
    "theme_obsidian": {
      "name": "Obsidian Heiluta Teema",
      "description": "Crisp deep-sininen accent backdrop päällä profiilisi."
    },
    "theme_sakura_night": {
      "name": "Sakura Nightfall Teema",
      "description": "Cherry-blossom twilight kortti accent."
    },
    "theme_abyss_neon": {
      "name": "Abyssal Neon Grid",
      "description": "Electric aqua-violet horizon glow."
    },
    "danmu_neon_glow": {
      "name": "Neon Glow Danmaku",
      "description": "Adds crisp cyber glow noin sinun flying danmaku."
    },
    "danmu_pixel_retro": {
      "name": "Pixel Arcade Danmaku",
      "description": "Sharp retro arcade bordered danmaku tyyli."
    },
    "danmu_sakura_gradient": {
      "name": "Sakura Gradient Danmaku",
      "description": "Two-sävy pink-sky danmaku calligraphy."
    },
    "danmu_gold_aurora": {
      "name": "Gold Aurora Danmaku",
      "description": "Prestigious radiant gold danmaku tyyli."
    },
    "pack_kuro_party": {
      "name": "Kuro Party Tarra Pakkaa",
      "description": "Unlocks Party & Starlight kommentti tarrat."
    },
    "pack_sakura_chibi": {
      "name": "Sakura Chibi Tarrat",
      "description": "Unlocks Blossom & Encore kommentti tarrat."
    },
    "item_streak_freeze": {
      "name": "Streak Freeze Crystal",
      "description": "Protects sinun päivittäinen tarkista--ssa streak jos sinä missaa1päivä."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Mukautettu Mascots",
      "subtitle": "Pukeudu Tako -ssa115ainutlaatuinen themed outfits & expressions.",
      "badge": "MASCOT"
    },
    "sticker_pack": {
      "title": "Tarra Packs",
      "subtitle": "110expressive tarra packs varten video kommentti ketjut.",
      "badge": "STICKERS"
    },
    "consumable": {
      "title": "Utility Kohteet",
      "subtitle": "125streak shields, EXP elixirs & päivittäinen utility kohteet.",
      "badge": "ITEMS"
    },
    "danmaku_style": {
      "title": "Danmaku Tyylit",
      "subtitle": "105floating neon, retro & aurora danmaku tyylit.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Profiili Teemat",
      "subtitle": "120atmospheric profiili kortti backdrops & glow palettes.",
      "badge": "THEMES"
    },
    "avatar_frame": {
      "title": "Avatar Kehykset",
      "subtitle": "105radiant soi borders varten profiilisi & leaderboard.",
      "badge": "FRAMES"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "EXP Elixir",
      "effect": "Accelerates katso ja tehtävä EXP hanki"
    },
    "coin_magnet": {
      "name": "Kolikko Magnet",
      "effect": "Draws bonus Virtuaalinen Kolikot alkaen päivittäinen toiminnot"
    },
    "streak_charm": {
      "name": "Streak Charm",
      "effect": "Reinforces tarkista--ssa momentum kanssa Ember heat"
    },
    "danmu_boost": {
      "name": "Danmaku Booster",
      "effect": "Energizes elä kommentti visibility along video striimit"
    },
    "upload_turbo": {
      "name": "Tekijä Turbo",
      "effect": "Supercharges Studio julkaise palkinnot päällä premieres"
    },
    "premiere_pass": {
      "name": "Ensi-ilta Ticket",
      "effect": "Grants etuosa-row ensi-ilta excitement -ssa elä huoneet"
    },
    "live_beacon": {
      "name": "Vaihe Beacon",
      "effect": "Broadcasts energetic elä tuki ripples asti hosts"
    },
    "quest_scroll": {
      "name": "Quest Scroll",
      "effect": "Unlocks crisp guidance muistiinpanot varten päivittäinen tehtävät"
    },
    "badge_polish": {
      "name": "Crest Puola",
      "effect": "Adds ceremonial luster asti showcased profiili merkit"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Buffers consecutive harbor tarkista-ins vastaan delays"
    },
    "echo_amp": {
      "name": "Acoustic Amp",
      "effect": "Tunes soundtrack clarity vibes sisällä kuuntelu huoneet"
    },
    "archive_key": {
      "name": "Holvi Avain",
      "effect": "Opens curated collector vaults varten seasonal keepsakes"
    },
    "lucky_pearl": {
      "name": "Harbor Pearl",
      "effect": "Radiates rare oceanic fortune poikki palkitse chests"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Dew",
      "duration": "30m sprint"
    },
    "ripple": {
      "name": "Ripple",
      "duration": "1h istunto"
    },
    "tide": {
      "name": "Tide",
      "duration": "2h suorita"
    },
    "pulse": {
      "name": "Pulse",
      "duration": "4h estä"
    },
    "crest": {
      "name": "Crest",
      "duration": "6h siirrä"
    },
    "surge": {
      "name": "Surge",
      "duration": "12h span"
    },
    "prism": {
      "name": "Prism",
      "duration": "1täysi päivä"
    },
    "nova": {
      "name": "Nova",
      "duration": "2päivät"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3päivät"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7päivät"
    }
  },
  "consumableNameTemplate": "{famName}{tierName}({roman})",
  "consumableDescriptionTemplate": "{effect}tekijänä +{powerPct}% poikki{duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Laser Cyan",
      "phrase": "HYPER Synkronoi"
    },
    "hologram": {
      "name": "Holo Violet",
      "phrase": "HOLO Vaihe"
    },
    "koi": {
      "name": "Crimson Koi",
      "phrase": "FESTIVAL Osuu"
    },
    "starburst": {
      "name": "Starburst Gold",
      "phrase": "ENCORE Enint."
    },
    "mech": {
      "name": "Mecha HUD",
      "phrase": "UNIT-01Valmis"
    },
    "frost": {
      "name": "Glacier Mint",
      "phrase": "CRYSTAL Tyhjennä"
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
      "phrase": "CHILL60FPS"
    },
    "prism": {
      "name": "Prism Lime",
      "phrase": "PERFECT LOOP"
    },
    "celestial": {
      "name": "Celestial Rose",
      "phrase": "STARLIGHT Keskustelu"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Striimaa",
      "desc": "Puhdista korkea-kontrasti pill glide varten"
    },
    "surge": {
      "name": "Surge",
      "desc": "Crisp energized reunus streak tuned varten"
    },
    "wave": {
      "name": "Heiluta",
      "desc": "Silky dual-sävy meri sweep carrying"
    },
    "dash": {
      "name": "Dash",
      "desc": "Aerodynamic nopeus-line trail highlighting"
    },
    "burst": {
      "name": "Burst",
      "desc": "Radiant keskus-bloom merkki amplifying"
    },
    "spark": {
      "name": "Spark",
      "desc": "Spark-edged elä commentary banneri -ssa"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Luminous festival ribbon calligraphy -ssa"
    },
    "flash": {
      "name": "Välähdä",
      "desc": "Strobe-sharp ensi-ilta korosta kapseli -ssa"
    },
    "drift": {
      "name": "Drift",
      "desc": "Atmospheric cinema marquee kehys crafted -ssa"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Prestige twin-aura lähetys nameplate -ssa"
    }
  },
  "danmuItemNameTemplate": "{famName}{treatmentName}Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc}{famNameLower}aura typografia.",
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
        "1Ylös!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Encore Vaihe",
      "chips": [
        "Encore!",
        "Havaitse!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Synkronoi!",
        "Ping!",
        "Tehosta!"
      ]
    },
    "kotatsu": {
      "name": "Talvi Kotatsu",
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
        "Piirrä!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Swift!",
        "Dash!",
        "Keskity!"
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
      "name": "Expressive Aseta",
      "editionWords": [
        "Joy",
        "Wink",
        "Hi!"
      ],
      "desc": "Unlocks animoitu kommentti chips varten"
    },
    "moods": {
      "name": "Päivittäinen Moods",
      "editionWords": [
        "Sip",
        "Rentoudu",
        "Merkitse muistiin"
      ],
      "desc": "Everyday katsoja reaktiot inspired tekijänä"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Heiluta",
        "Cutie"
      ],
      "desc": "Cute three-merkki collector tarra sheet -ssa"
    },
    "party": {
      "name": "Katselujuhla",
      "editionWords": [
        "Popcorn",
        "Katso",
        "Liity!"
      ],
      "desc": "Ensi-ilta & katso-yhdessä cheers featuring"
    },
    "emotes": {
      "name": "Elä Emotes",
      "editionWords": [
        "Elä!",
        "Keskustelu",
        "Echo"
      ],
      "desc": "Crisp elä-keskustelu tyyli reaktio stamps varten"
    },
    "stamps": {
      "name": "Artisan Stamps",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Stylized tekijä approval merkit crafted varten"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Heiluta",
        "Nosta"
      ],
      "desc": "Korkea-energia fandom tuki tarrat alkaen"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Pudota!",
        "Välähdä",
        "Encore"
      ],
      "desc": "Collector encore edition kommentti tarrat varten"
    },
    "deluxe": {
      "name": "Deluxe Ruutu",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Signature foil-leikattu deluxe tarra kit"
    }
  },
  "stickerItemNameTemplate": "{univName}{edName}",
  "stickerItemDescTemplate": "{edDesc}{univName}kokoelma.",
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
      "hue": "crystalline ice sininen"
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
      "desc": "Sculpted emblem soi crafted kanssa"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Dual-seuraa orbital bezel layered -ssa"
    },
    "prism": {
      "name": "Prism",
      "desc": "Refractive crystal-leikkaa reunus radiating"
    },
    "halo": {
      "name": "Halo",
      "desc": "Soft-diffused luminous halo glazed -ssa"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Swirling deep-nykyinen rim spinning kanssa"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Hyvä artisan filigree leikkaa inlaid kanssa"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Harbor lighthouse beacon soi pulsing"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Precision geometric lattice band woven alkaen"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Archivist arcane sigil soi sealed -ssa"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Sovereign tiered diadem kehys forged kanssa"
    }
  },
  "frameItemNameTemplate": "{seriesName}{craftName}Kehys",
  "frameItemDescTemplate": "{craftDesc}{hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Moonlit Harbor",
      "region": "coastal lantern piers"
    },
    "kagero": {
      "name": "Kagero Vaihe",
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
      "region": "amber festival shrine vaiheet"
    },
    "vault": {
      "name": "Obsidian Holvi",
      "region": "faceted tumma basalt chambers"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "warm sunset amber glow"
    },
    "midnight": {
      "name": "Midnight",
      "mood": "rauhoita midnight azure sheen"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "shifting emerald sky ribbons"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "crisp laaja-näyttö dawn gradient"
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
      "mood": "spectrum-jaa vaalea refraction"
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
  "themeItemNameTemplate": "{biomeName}{moodName}Teema",
  "themeItemDescTemplate": "Profiili backdrop blending{region}kanssa{mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • Ensimmäinen astu sinun weekly streak",
    "2": "Avaa Sky Meadow • Päivittäinen kolikko & EXP tehosta",
    "3": "Arctic Glacier • Päivä3kolikko & EXP palkitse",
    "4": "Prism Lens Lab • Escalating Virtuaalinen Kolikko palkitse",
    "5": "Holo Symphony Vaihe • Tekijä & katsoja EXP tehosta",
    "6": "Aurora Yö Horizon • Yksi astu alkaen Grand Päivä",
    "7": "Meri Aurora • Grand Palkitse +90Kolikot & +100EXP"
  },
  "levelTierVisuals": {
    "0": "Avaa surf waters aloitetaan horizon",
    "1": "Exploring bright skies kanssa sinun crew",
    "2": "Luminous geometric reef architecture",
    "3": "Diving deep sisään crystalline polar trenches",
    "4": "Abyssal hologram symphony chamber",
    "5": "Curator precision optical star chamber",
    "6": "Meri Sovereign beneath Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Crisp deep-sea cyan crest glow",
    "frame_sakura": "Soft twilight blossom soi",
    "frame_cyber_gold": "Precision golden optical halo",
    "frame_aurora": "Emerald polar aurora shimmer",
    "theme_obsidian": "Deep obsidian glacial sininen kortti",
    "theme_sakura_night": "Violet nightfall horizon teema",
    "theme_abyss_neon": "Luminous abyssal geometric matrix",
    "danmu_neon_glow": "Hologram neon danmaku glow",
    "danmu_pixel_retro": "Classic arcade bordered danmaku tyyli",
    "danmu_sakura_gradient": "Smooth blossom-asti-sky danmaku calligraphy",
    "danmu_gold_aurora": "Radiant gold aura yli polar skies",
    "pack_kuro_party": "Cheerful party tarrat varten kommentit",
    "pack_sakura_chibi": "Festival chibi tarrat varten kommentit",
    "outfit_sailor_cap": "Valmis asti sail poikki avaa waters",
    "outfit_sakura_bow": "Autumn blossom ribbon styling",
    "outfit_cyber_visor": "Futuristic AR optics alkaen Vektor Lab",
    "outfit_oni_mask": "Rajoitettu Kuro Matsuri vaihe mask",
    "outfit_crown_aurora": "Royal aurora crystal sovereign crown",
    "item_streak_freeze": "Glacial suojaa protecting sinun päivittäinen streak"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Glowing avatar reunus",
    "profile_theme": "Profiili kortti scene teema",
    "danmaku_style": "Elä Danmaku teksti tehoste",
    "sticker_pack": "Yhteisö kommentti tarra pakkaa",
    "mascot_outfit": "Yksinoikeudellinen Kuro mascot accessory",
    "default": "Päivittäinen progression utility kohde"
  }
};

export const fiServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Easygoing pace asti unwind"
    },
    "hype": {
      "label": "Hype",
      "tagline": "Korkea-energia toiminta ja momentum"
    },
    "focus": {
      "label": "Keskity",
      "tagline": "Deep toimi ja steady concentration"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Warm, comforting atmosphere"
    },
    "emotional": {
      "label": "Emotional",
      "tagline": "Heartfelt tarinat ja moving arcs"
    },
    "funny": {
      "label": "Funny",
      "tagline": "Lighthearted komedia ja laughs"
    },
    "dark": {
      "label": "Tumma",
      "tagline": "Mysteeri, jännitys, ja myöhässä-yö intrigue"
    },
    "educational": {
      "label": "Educational",
      "tagline": "Insights, tiede, ja deep dives"
    }
  },
  "moodPeriods": {
    "morning": "Focused Aamu",
    "midday": "Midday Löytäminen",
    "evening": "Evening Unwind",
    "night": "Myöhässä Yö"
  },
  "xrayCategories": {
    "character": "Hahmo",
    "voice_actor": "Ääni Actor",
    "music_track": "Musiikki Seuraa",
    "location": "Sijainti",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "Korkea Kontrasti Tumma",
    "high_contrast_yellow": "Korkea Kontrasti Keltainen",
    "light_box": "Vaalea Ruutu",
    "default": "Oletus"
  },
  "duetSupport": {
    "noMediaDevices": "Tämä selain tekee ei expose kamera/mikrofoni tallenna (getUserMedia).",
    "noMediaRecorder": "Tämä selain tekee ei tuki MediaRecorder varten duet tallennus.",
    "noCaptureStream": "Tämä selain tekee ei tuki canvas.captureStream varten duet composition."
  },
  "policyAntiHarassment": {
    "blocked": "Sinä ei voida toimi vuorovaikutuksessa kanssa tämä tekijä koska tilisi on päällä heidän blocklist.",
    "mentionDisabled": "Tämä käyttäjä on käytössä Yksi-napsauta Anti-Harassment ja on ei receiving @ maininnat.",
    "oneClickFollowedOnly": "Suojattu tekijänä Yksi-napsauta Anti-Harassment (seurattu tilit vain).",
    "disabledAll": "Tämä käyttäjä on pois käytöstä tämä interaction -ssa heidän Viesti Asetukset.",
    "followedOnly": "Rajoitettu asti tilit seurattu tekijänä tämä käyttäjä (Anti-Harassment asettaminen)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Pääsyavaimet vaadi suojattu HTTPS tai localhost origin.",
      "unsupported": "WebAuthn on ei käytettävissä -ssa tämä WebView tai selain.",
      "supported": "WebAuthn Pääsyavaimet ovat tuettu päällä tämä laite."
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA Avain Esitä (Paikallinen Asiakas Runtime)",
      "localLabel": "Paikallinen-Vain IndexedDB Tila; Ei Palvelin Sovellus Tarkista Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_Sivusto_Avain on configured, kun aktiivinen persistence runs -ssa paikallinen IndexedDB ilman etä Firebase palvelin enforcement endpoint.",
      "localDetail": "KuroTube runs -ssa paikallinen IndexedDB / WebView tila; Firebase Sovellus Tarkista tunnukset ovat ei palvelin-enforced täällä."
    },
    "checkup": {
      "passwordTitle": "Salasana Credential",
      "passwordDescHasPwd": "Tili salasana on suojattu kanssa PBKDF2 SHA-256.",
      "passwordDescGoogle": "Tili signs -ssa kautta Google ilman paikallinen salasana.",
      "passwordVerified": "Vahvistettu",
      "passwordReview": "Arvioi",
      "mfaTitle": "Two-Astu Verification (TOTP / Pääsyavain)",
      "mfaDesc": "Protects kirjaudu--ssa ja sensitive actions kanssa6-digit koodit tai laite Pääsyavain.",
      "statusEnabled": "Käytössä",
      "statusDisabled": "Pois käytöstä",
      "recoveryTitle": "Varmuuskopioi Palautuskoodit",
      "recoveryDesc": "Pidä yksittäinen-käytä varmuuskopioi koodit -ssa tapaus sinun authenticator on menetetty.",
      "recoveryRemaining": "{count}Jäljellä",
      "sessionsTitle": "Aktiivinen Istunto Hygiene",
      "sessionsDesc": "Revoke stale tai unfamiliar laitteet ei käytetty -ssa yli30päivät.",
      "sessionsClean": "Puhdista",
      "sessionsStale": "{count}Stale",
      "appLockTitle": "Paikallinen Sovellus Lukitse (Kiinnitä)",
      "appLockDesc": "Locks sovellus näyttö kun backgrounded tai jälkeen inactivity."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Avaa 3D Cinema, Cel-Shading & Rigging",
    "demo_ch_2": "Synth Istunnot, OST & Acoustic Performances",
    "demo_ch_3": "4KWildlife, Aurora Borealis & Tila Docs",
    "demo_ch_4": "4KUHD,240 FPSHidas-Mo & Precision Liike Lab",
    "demo_ch_5": "4KTieteisfiktio, Scenic Journeys & Maailma Docs"
  }
};

export const fiAnalytics = {
  "cards": {
    "geography": {
      "title": "Geography",
      "subtitle": "Jaa katsojat tekijänä alue",
      "expandLabel": "Näytä kaikki maat",
      "collapseLabel": "Näytä fewer maat",
      "rows": {
        "af": {
      "label": "Afganistan"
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
      "label": "Argentiina"
   },
   "am": {
      "label": "Armenia"
   },
   "au": {
      "label": "Australia"
   },
   "at": {
      "label": "Itävalta"
   },
   "az": {
      "label": "Azerbaidžan"
   },
   "bs": {
      "label": "Bahama"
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
      "label": "Valko-Venäjä"
   },
   "be": {
      "label": "Belgia"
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
      "label": "Bosnia ja Hertsegovina"
   },
   "bw": {
      "label": "Botswana"
   },
   "br": {
      "label": "Brasilia"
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
      "label": "Kambodža"
   },
   "cm": {
      "label": "Kamerun"
   },
   "ca": {
      "label": "Kanada"
   },
   "cv": {
      "label": "Kap Verde"
   },
   "cf": {
      "label": "Keski- Afrikkalainen Tasavalta"
   },
   "td": {
      "label": "Tšad"
   },
   "cl": {
      "label": "Chile"
   },
   "cn": {
      "label": "Kiina"
   },
   "co": {
      "label": "Kolumbia"
   },
   "km": {
      "label": "Komorit"
   },
   "cr": {
      "label": "Costa Rica"
   },
   "hr": {
      "label": "Kroatia"
   },
   "cu": {
      "label": "Kuuba"
   },
   "cy": {
      "label": "Kypros"
   },
   "cz": {
      "label": "Tšekki Tasavalta"
   },
   "cd": {
      "label": "Demokraattinen Tasavalta Kongo"
   },
   "dk": {
      "label": "Tanska"
   },
   "dj": {
      "label": "Djibouti"
   },
   "dm": {
      "label": "Dominica"
   },
   "do": {
      "label": "Dominikaaninen Tasavalta"
   },
   "ec": {
      "label": "Ecuador"
   },
   "eg": {
      "label": "Egypti"
   },
   "sv": {
      "label": "El Salvador"
   },
   "gq": {
      "label": "Päiväntasaajan Guinea"
   },
   "er": {
      "label": "Eritrea"
   },
   "ee": {
      "label": "Viro"
   },
   "sz": {
      "label": "Eswatini"
   },
   "et": {
      "label": "Etiopia"
   },
   "fm": {
      "label": "Federated Yhdysvallat Mikronesia"
   },
   "fj": {
      "label": "Fidži"
   },
   "fi": {
      "label": "Suomi"
   },
   "fr": {
      "label": "Ranska"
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
      "label": "Saksa"
   },
   "gh": {
      "label": "Ghana"
   },
   "gr": {
      "label": "Kreikka"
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
      "label": "Pyhä Näe"
   },
   "hn": {
      "label": "Honduras"
   },
   "hu": {
      "label": "Unkari"
   },
   "is": {
      "label": "Islanti"
   },
   "in": {
      "label": "Intia"
   },
   "id": {
      "label": "Indonesia"
   },
   "ir": {
      "label": "Iran"
   },
   "iq": {
      "label": "Irak"
   },
   "ie": {
      "label": "Irlanti"
   },
   "il": {
      "label": "Israel"
   },
   "it": {
      "label": "Italia"
   },
   "ci": {
      "label": "Norsunluu Rannikko"
   },
   "jm": {
      "label": "Jamaika"
   },
   "jp": {
      "label": "Japani"
   },
   "jo": {
      "label": "Jordania"
   },
   "kz": {
      "label": "Kazakstan"
   },
   "ke": {
      "label": "Kenia"
   },
   "ki": {
      "label": "Kiribati"
   },
   "kw": {
      "label": "Kuwait"
   },
   "kg": {
      "label": "Kirgisia"
   },
   "la": {
      "label": "Laos"
   },
   "lv": {
      "label": "Latvia"
   },
   "lb": {
      "label": "Libanon"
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
      "label": "Liettua"
   },
   "lu": {
      "label": "Luxemburg"
   },
   "mg": {
      "label": "Madagaskar"
   },
   "mw": {
      "label": "Malawi"
   },
   "my": {
      "label": "Malesia"
   },
   "mv": {
      "label": "Malediivit"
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
      "label": "Meksiko"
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
      "label": "Marokko"
   },
   "mz": {
      "label": "Mosambik"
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
      "label": "Alankomaat"
   },
   "nz": {
      "label": "Uusi Seelanti"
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
      "label": "Pohjois- Korea"
   },
   "mk": {
      "label": "Pohjois- Makedonia"
   },
   "no": {
      "label": "Norja"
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
      "label": "Palestiina"
   },
   "pa": {
      "label": "Panama"
   },
   "pg": {
      "label": "Papua Uusi Guinea"
   },
   "py": {
      "label": "Paraguay"
   },
   "pe": {
      "label": "Peru"
   },
   "ph": {
      "label": "Filippiinit"
   },
   "pl": {
      "label": "Puola"
   },
   "pt": {
      "label": "Portugali"
   },
   "qa": {
      "label": "Qatar"
   },
   "cg": {
      "label": "Tasavalta Kongo"
   },
   "ro": {
      "label": "Romania"
   },
   "ru": {
      "label": "Venäjä"
   },
   "rw": {
      "label": "Ruanda"
   },
   "kn": {
      "label": "Saint Kitts ja Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent ja Grenadiinit"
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
      "label": "Saudi- Arabia"
   },
   "sn": {
      "label": "Senegal"
   },
   "rs": {
      "label": "Serbia"
   },
   "sc": {
      "label": "Seychellit"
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
      "label": "Salomon Islands"
   },
   "so": {
      "label": "Somalia"
   },
   "za": {
      "label": "Etelä- Africa"
   },
   "kr": {
      "label": "Etelä- Korea"
   },
   "ss": {
      "label": "Etelä- Sudan"
   },
   "es": {
      "label": "Espanja"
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
      "label": "Ruotsi"
   },
   "ch": {
      "label": "Sveitsi"
   },
   "sy": {
      "label": "Syyria"
   },
   "tj": {
      "label": "Tadžikistan"
   },
   "tz": {
      "label": "Tansania"
   },
   "th": {
      "label": "Thaimaa"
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
      "label": "Turkki"
   },
   "ug": {
      "label": "Uganda"
   },
   "ua": {
      "label": "Ukraina"
   },
   "ae": {
      "label": "Yhdistynyt Arabiemiirikunnat Emiraatit"
   },
   "gb": {
      "label": "Yhdistynyt Kuningaskunta"
   },
   "us": {
      "label": "Yhdistynyt Yhdysvallat"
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
      "label": "Jemen"
   },
   "zm": {
      "label": "Sambia"
   },
   "zw": {
      "label": "Zimbabwe"
        },
        "other": {
          "label": "Muu maat"
        }
      },
      "expandedRows": {
        "my": "Malesia",
        "ph": "Filippiinit",
        "gb": "Yhdistynyt Kuningaskunta",
        "kr": "Etelä- Korea"
      }
    },
    "gender": {
      "title": "Sukupuoli",
      "subtitle": "Katsoja sukupuoli distribution",
      "rows": {
        "male": {
          "label": "Male"
        },
        "female": {
          "label": "Nainen"
        },
        "user_specified": {
          "label": "Käyttäjä-specified"
        }
      }
    },
    "traffic_sources": {
      "title": "Miten Katsojat Löydä Tämä kanava",
      "subtitle": "Ensisijainen liikenne acquisition lähteet",
      "rows": {
        "yt_search": {
          "label": "YouTube Hae"
        },
        "suggested": {
          "label": "Ehdotettu Videot"
        },
        "browse": {
          "label": "Selaa Ominaisuudet"
        },
        "external": {
          "label": "Ulkoinen Lähteet"
        },
        "channel_pages": {
          "label": "Kanava Sivut"
        },
        "playlists": {
          "label": "Soittolistat"
        },
        "notifications": {
          "label": "Ilmoitukset"
        },
        "other_sources": {
          "label": "Muu Lähteet"
        }
      }
    },
    "device_type": {
      "title": "Laite Kirjoita",
      "subtitle": "Laitteet käytetty asti katso kanavasi",
      "rows": {
        "phone": {
          "label": "Soita"
        },
        "laptop": {
          "label": "Laptop"
        },
        "desktop": {
          "label": "Työpöytä"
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
      "title": "Ikä",
      "subtitle": "Yleisö ikä ryhmä breakdown",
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
      "title": "Yläosa Tekstitys/Tekstitys Kielet",
      "subtitle": "Useimmat frequently käytössä tekstitys tracks",
      "rows": {
            "cc_af": {
          "label": "Afrikaans"
     },
     "cc_sq": {
          "label": "Albania"
     },
     "cc_am": {
          "label": "Amhara"
     },
     "cc_ar": {
          "label": "Arabia"
     },
     "cc_arc": {
          "label": "Aramea"
     },
     "cc_hy": {
          "label": "Armenia"
     },
     "cc_ay": {
          "label": "Aimara"
     },
     "cc_az": {
          "label": "Azerbaidžan"
     },
     "cc_be": {
          "label": "Valkovenäjä"
     },
     "cc_bzj": {
          "label": "Belizean Kreoli"
     },
     "cc_bn": {
          "label": "Bengali"
     },
     "cc_ber": {
          "label": "Berberi"
     },
     "cc_bi": {
          "label": "Bislama"
     },
     "cc_bs": {
          "label": "Bosnia"
     },
     "cc_bg": {
          "label": "Bulgaria"
     },
     "cc_my": {
          "label": "Burma"
     },
     "cc_ca": {
          "label": "Katalaani"
     },
     "cc_ny": {
          "label": "Chewa"
     },
     "cc_chb": {
          "label": "Chibarwe"
     },
     "cc_zh-Hans": {
          "label": "Kiina (Yksinkertaistettu)"
     },
     "cc_zh-TW": {
          "label": "Kiina (Taiwan)"
     },
     "cc_zh-Hant": {
          "label": "Kiina (Perinteinen)"
     },
     "cc_zdj": {
          "label": "Comorian"
     },
     "cc_hr": {
          "label": "Kroatia"
     },
     "cc_cs": {
          "label": "Tšekki"
     },
     "cc_da": {
          "label": "Tanska"
     },
     "cc_prs": {
          "label": "Dari"
     },
     "cc_nl": {
          "label": "Hollanti"
     },
     "cc_dz": {
          "label": "Dzongkha"
     },
     "cc_en": {
          "label": "Englanti"
     },
     "cc_et": {
          "label": "Viro"
     },
     "cc_hif": {
          "label": "Fidži Hindi"
     },
     "cc_fj": {
          "label": "Fidži"
     },
     "cc_fil": {
          "label": "Filipino"
     },
     "cc_fi": {
          "label": "Suomi"
     },
     "cc_fr": {
          "label": "Ranska"
     },
     "cc_ka": {
          "label": "Georgia"
     },
     "cc_de": {
          "label": "Saksa"
     },
     "cc_gil": {
          "label": "Gilbertese"
     },
     "cc_el": {
          "label": "Kreikka"
     },
     "cc_gn": {
          "label": "Guaraní"
     },
     "cc_ht": {
          "label": "Haitilainen Kreoli"
     },
     "cc_he": {
          "label": "Heprea"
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
          "label": "Unkari"
     },
     "cc_is": {
          "label": "Islanti"
     },
     "cc_id": {
          "label": "Indonesia"
     },
     "cc_ga": {
          "label": "Iiri"
     },
     "cc_it": {
          "label": "Italia"
     },
     "cc_jam": {
          "label": "Jamaican Patois"
     },
     "cc_ja": {
          "label": "Japani"
     },
     "cc_jv": {
          "label": "Jaava"
     },
     "cc_kck": {
          "label": "Kalanga"
     },
     "cc_kk": {
          "label": "Kazakki"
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
          "label": "Korea"
     },
     "cc_kwn": {
          "label": "Kwangali"
     },
     "cc_ky": {
          "label": "Kirgiisi"
     },
     "cc_lo": {
          "label": "Lao"
     },
     "cc_la": {
          "label": "Latina"
     },
     "cc_lv": {
          "label": "Latvia"
     },
     "cc_ln": {
          "label": "Lingala"
     },
     "cc_lt": {
          "label": "Liettua"
     },
     "cc_loz": {
          "label": "Lozi"
     },
     "cc_lb": {
          "label": "Luxemburg"
     },
     "cc_mk": {
          "label": "Makedonia"
     },
     "cc_mg": {
          "label": "Malagassi"
     },
     "cc_ms": {
          "label": "Malaiji"
     },
     "cc_dv": {
          "label": "Malediivi"
     },
     "cc_mt": {
          "label": "Malta"
     },
     "cc_mh": {
          "label": "Marshall"
     },
     "cc_mfe": {
          "label": "Mauritian Kreoli"
     },
     "cc_mn": {
          "label": "Mongoli"
     },
     "cc_cnr": {
          "label": "Montenegro"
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
          "label": "Uusi Seelanti Kirjaudu Kieli"
     },
     "cc_nde": {
          "label": "Northern Ndebele"
     },
     "cc_nso": {
          "label": "Northern Sotho"
     },
     "cc_nb": {
          "label": "Norja Bokmål"
     },
     "cc_nn": {
          "label": "Norja Nynorsk"
     },
     "cc_pau": {
          "label": "Palauan"
     },
     "cc_ps": {
          "label": "Paštu"
     },
     "cc_fa": {
          "label": "Persia (Farsi)"
     },
     "cc_pl": {
          "label": "Puola"
     },
     "cc_pt": {
          "label": "Portugali"
     },
     "cc_qu": {
          "label": "Ketšua"
     },
     "cc_ro": {
          "label": "Romania"
     },
     "cc_rm": {
          "label": "Retoromaani"
     },
     "cc_ru": {
          "label": "Venäjä"
     },
     "cc_smi": {
          "label": "Saame"
     },
     "cc_sm": {
          "label": "Samoa"
     },
     "cc_sg": {
          "label": "Sango"
     },
     "cc_sr": {
          "label": "Serbia"
     },
     "cc_crs": {
          "label": "Seychellois Kreoli"
     },
     "cc_sn": {
          "label": "Shona"
     },
     "cc_si": {
          "label": "Sinhala"
     },
     "cc_sk": {
          "label": "Slovakki"
     },
     "cc_sl": {
          "label": "Sloveeni"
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
          "label": "Espanja"
     },
     "cc_su": {
          "label": "Sunda"
     },
     "cc_sw": {
          "label": "Swahili"
     },
     "cc_ss": {
          "label": "Swazi"
     },
     "cc_sv": {
          "label": "Ruotsi"
     },
     "cc_tg": {
          "label": "Tadžikki"
     },
     "cc_ta": {
          "label": "Tamili"
     },
     "cc_tet": {
          "label": "Tetum"
     },
     "cc_th": {
          "label": "Thai"
     },
     "cc_ti": {
          "label": "Tigrinja"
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
          "label": "Turkki"
     },
     "cc_tk": {
          "label": "Turkmeeni"
     },
     "cc_tvl": {
          "label": "Tuvalu"
     },
     "cc_uk": {
          "label": "Ukraina"
     },
     "cc_pov": {
          "label": "Ylä Guinea Kreoli"
     },
     "cc_ur": {
          "label": "Urdu"
     },
     "cc_uz": {
          "label": "Uzbekki"
     },
     "cc_ve": {
          "label": "Venda"
     },
     "cc_vi": {
          "label": "Vietnam"
     },
     "cc_xh": {
          "label": "Xhosa"
     },
     "cc_zsl": {
          "label": "Zimbabwean Kirjaudu Kieli"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Muu Kielet"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Seuraaja Katseluaika",
      "subtitle": "Katseluaika jaa tekijänä seuraa tila",
      "rows": {
        "subscribed": {
          "label": "Seurataan"
        },
        "not_subscribed": {
          "label": "Ei seurataan"
        }
      }
    },
    "returning_vs_new": {
      "title": "Returning vastaan. Uusi Katsojat",
      "subtitle": "Loyal yleisö retention vastaan. uusi saavuta",
      "rows": {
        "returning": {
          "label": "Returning Katsojat"
        },
        "new": {
          "label": "Uusi Katsojat"
        }
      }
    },
    "viewer_activity": {
      "title": "Katsoja Toiminta",
      "subtitle": "Relative päivittäinen toiminta hakemisto (0–100skaalaa)",
      "peakBadge": "Peak: Lauantai (96)",
      "rows": {
        "mon": {
          "label": "Maanantai",
          "shortLabel": "Mon"
        },
        "tue": {
          "label": "Tiistai",
          "shortLabel": "Tue"
        },
        "wed": {
          "label": "Keskiviikko",
          "shortLabel": "Wed"
        },
        "thu": {
          "label": "Torstai",
          "shortLabel": "Thu"
        },
        "fri": {
          "label": "Perjantai",
          "shortLabel": "Fri"
        },
        "sat": {
          "label": "Lauantai",
          "shortLabel": "Sat"
        },
        "sun": {
          "label": "Sunnuntai",
          "shortLabel": "Sun"
        }
      }
    },
    "active_hours": {
      "title": "Useimmat Aktiivinen Katselu Tuntia",
      "subtitle": "Relative katselu density hakemisto per4-tunti estä",
      "peakBadge": "Peak:20:00–24:00",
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
      "title": "Katsoja Kiinnostuksen kohteet",
      "subtitle": "Useimmat suositut sisältö luokat joukossa katsojat",
      "rows": {
        "gaming": {
          "label": "Pelaaminen"
        },
        "technology": {
          "label": "Teknologia"
        },
        "entertainment": {
          "label": "Entertainment"
        },
        "animation": {
          "label": "Animaatio"
        },
        "music": {
          "label": "Musiikki"
        },
        "education": {
          "label": "Koulutus"
        }
      }
    },
    "operating_systems": {
      "title": "Operating Järjestelmät",
      "subtitle": "Platforms käytetty poikki katsoja istunnot",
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
      "title": "Average Katselu Kesto",
      "subtitle": "Distribution yleisö istunto lengths",
      "peakBadge": "Sweet havaitse:5–10väh.",
      "rows": {
        "under_1": {
          "label": "Alla1minuutti",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3minuuttia",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5minuuttia",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10minuuttia",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20minuuttia",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Yli20minuuttia",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Katselu Taajuus",
      "subtitle": "Miten usein katsojat palaa asti katso",
      "rows": {
        "daily": {
          "label": "Päivittäinen"
        },
        "several_week": {
          "label": "Useita kertaa viikko"
        },
        "weekly": {
          "label": "Weekly"
        },
        "several_month": {
          "label": "Useita kertaa kuukausi"
        },
        "rarely": {
          "label": "Harvoin"
        }
      }
    },
    "content_discovery": {
      "title": "Sisältö Löytäminen",
      "subtitle": "Miten katsojat löydä individual videot",
      "rows": {
        "search_results": {
          "label": "Hakutulokset"
        },
        "recommendations": {
          "label": "Suositukset"
        },
        "home_feed": {
          "label": "Etusivu Syötä"
        },
        "shared_links": {
          "label": "Jaettu Linkit"
        },
        "disc_playlists": {
          "label": "Soittolistat"
        },
        "channel_profile": {
          "label": "Kanava Profiili"
        }
      }
    },
    "audience_engagement": {
      "title": "Yleisö Sitoutuminen",
      "subtitle": "Breakdown katsoja interaction actions",
      "rows": {
        "likes": {
          "label": "Tykkäykset"
        },
        "comments": {
          "label": "Kommentit"
        },
        "shares": {
          "label": "Jaot"
        },
        "playlist_saves": {
          "label": "Soittolista Saves"
        },
        "other_interactions": {
          "label": "Muu Interactions"
        }
      }
    },
    "location_type": {
      "title": "Katsoja Sijainti Kirjoita",
      "subtitle": "Geographical environment katsojat",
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
      "title": "Yleisö Kieli",
      "subtitle": "Ensisijainen spoken/valittu kieli (independent tekstitykset)",
      "rows": {
            "lang_af": {
          "label": "Afrikaans"
     },
     "lang_sq": {
          "label": "Albania"
     },
     "lang_am": {
          "label": "Amhara"
     },
     "lang_ar": {
          "label": "Arabia"
     },
     "lang_arc": {
          "label": "Aramea"
     },
     "lang_hy": {
          "label": "Armenia"
     },
     "lang_ay": {
          "label": "Aimara"
     },
     "lang_az": {
          "label": "Azerbaidžan"
     },
     "lang_be": {
          "label": "Valkovenäjä"
     },
     "lang_bzj": {
          "label": "Belizean Kreoli"
     },
     "lang_bn": {
          "label": "Bengali"
     },
     "lang_ber": {
          "label": "Berberi"
     },
     "lang_bi": {
          "label": "Bislama"
     },
     "lang_bs": {
          "label": "Bosnia"
     },
     "lang_bg": {
          "label": "Bulgaria"
     },
     "lang_my": {
          "label": "Burma"
     },
     "lang_ca": {
          "label": "Katalaani"
     },
     "lang_ny": {
          "label": "Chewa"
     },
     "lang_chb": {
          "label": "Chibarwe"
     },
     "lang_zh-Hans": {
          "label": "Kiina (Yksinkertaistettu)"
     },
     "lang_zh-TW": {
          "label": "Kiina (Taiwan)"
     },
     "lang_zh-Hant": {
          "label": "Kiina (Perinteinen)"
     },
     "lang_zdj": {
          "label": "Comorian"
     },
     "lang_hr": {
          "label": "Kroatia"
     },
     "lang_cs": {
          "label": "Tšekki"
     },
     "lang_da": {
          "label": "Tanska"
     },
     "lang_prs": {
          "label": "Dari"
     },
     "lang_nl": {
          "label": "Hollanti"
     },
     "lang_dz": {
          "label": "Dzongkha"
     },
     "lang_en": {
          "label": "Englanti"
     },
     "lang_et": {
          "label": "Viro"
     },
     "lang_hif": {
          "label": "Fidži Hindi"
     },
     "lang_fj": {
          "label": "Fidži"
     },
     "lang_fil": {
          "label": "Filipino"
     },
     "lang_fi": {
          "label": "Suomi"
     },
     "lang_fr": {
          "label": "Ranska"
     },
     "lang_ka": {
          "label": "Georgia"
     },
     "lang_de": {
          "label": "Saksa"
     },
     "lang_gil": {
          "label": "Gilbertese"
     },
     "lang_el": {
          "label": "Kreikka"
     },
     "lang_gn": {
          "label": "Guaraní"
     },
     "lang_ht": {
          "label": "Haitilainen Kreoli"
     },
     "lang_he": {
          "label": "Heprea"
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
          "label": "Unkari"
     },
     "lang_is": {
          "label": "Islanti"
     },
     "lang_id": {
          "label": "Indonesia"
     },
     "lang_ga": {
          "label": "Iiri"
     },
     "lang_it": {
          "label": "Italia"
     },
     "lang_jam": {
          "label": "Jamaican Patois"
     },
     "lang_ja": {
          "label": "Japani"
     },
     "lang_jv": {
          "label": "Jaava"
     },
     "lang_kck": {
          "label": "Kalanga"
     },
     "lang_kk": {
          "label": "Kazakki"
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
          "label": "Korea"
     },
     "lang_kwn": {
          "label": "Kwangali"
     },
     "lang_ky": {
          "label": "Kirgiisi"
     },
     "lang_lo": {
          "label": "Lao"
     },
     "lang_la": {
          "label": "Latina"
     },
     "lang_lv": {
          "label": "Latvia"
     },
     "lang_ln": {
          "label": "Lingala"
     },
     "lang_lt": {
          "label": "Liettua"
     },
     "lang_loz": {
          "label": "Lozi"
     },
     "lang_lb": {
          "label": "Luxemburg"
     },
     "lang_mk": {
          "label": "Makedonia"
     },
     "lang_mg": {
          "label": "Malagassi"
     },
     "lang_ms": {
          "label": "Malaiji"
     },
     "lang_dv": {
          "label": "Malediivi"
     },
     "lang_mt": {
          "label": "Malta"
     },
     "lang_mh": {
          "label": "Marshall"
     },
     "lang_mfe": {
          "label": "Mauritian Kreoli"
     },
     "lang_mn": {
          "label": "Mongoli"
     },
     "lang_cnr": {
          "label": "Montenegro"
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
          "label": "Uusi Seelanti Kirjaudu Kieli"
     },
     "lang_nde": {
          "label": "Northern Ndebele"
     },
     "lang_nso": {
          "label": "Northern Sotho"
     },
     "lang_nb": {
          "label": "Norja Bokmål"
     },
     "lang_nn": {
          "label": "Norja Nynorsk"
     },
     "lang_pau": {
          "label": "Palauan"
     },
     "lang_ps": {
          "label": "Paštu"
     },
     "lang_fa": {
          "label": "Persia (Farsi)"
     },
     "lang_pl": {
          "label": "Puola"
     },
     "lang_pt": {
          "label": "Portugali"
     },
     "lang_qu": {
          "label": "Ketšua"
     },
     "lang_ro": {
          "label": "Romania"
     },
     "lang_rm": {
          "label": "Retoromaani"
     },
     "lang_ru": {
          "label": "Venäjä"
     },
     "lang_smi": {
          "label": "Saame"
     },
     "lang_sm": {
          "label": "Samoa"
     },
     "lang_sg": {
          "label": "Sango"
     },
     "lang_sr": {
          "label": "Serbia"
     },
     "lang_crs": {
          "label": "Seychellois Kreoli"
     },
     "lang_sn": {
          "label": "Shona"
     },
     "lang_si": {
          "label": "Sinhala"
     },
     "lang_sk": {
          "label": "Slovakki"
     },
     "lang_sl": {
          "label": "Sloveeni"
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
          "label": "Espanja"
     },
     "lang_su": {
          "label": "Sunda"
     },
     "lang_sw": {
          "label": "Swahili"
     },
     "lang_ss": {
          "label": "Swazi"
     },
     "lang_sv": {
          "label": "Ruotsi"
     },
     "lang_tg": {
          "label": "Tadžikki"
     },
     "lang_ta": {
          "label": "Tamili"
     },
     "lang_tet": {
          "label": "Tetum"
     },
     "lang_th": {
          "label": "Thai"
     },
     "lang_ti": {
          "label": "Tigrinja"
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
          "label": "Turkki"
     },
     "lang_tk": {
          "label": "Turkmeeni"
     },
     "lang_tvl": {
          "label": "Tuvalu"
     },
     "lang_uk": {
          "label": "Ukraina"
     },
     "lang_pov": {
          "label": "Ylä Guinea Kreoli"
     },
     "lang_ur": {
          "label": "Urdu"
     },
     "lang_uz": {
          "label": "Uzbekki"
     },
     "lang_ve": {
          "label": "Venda"
     },
     "lang_vi": {
          "label": "Vietnam"
     },
     "lang_xh": {
          "label": "Xhosa"
     },
     "lang_zsl": {
          "label": "Zimbabwean Kirjaudu Kieli"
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
  "peakActivityBadgeTemplate": "Peak:{label}({value})",
  "peakHourBadgeTemplate": "Peak:{range}"
};

export const fiUi = {
  onboardingInterests: {
    Anime: "Seasonal Anime",
    Gaming: "Pelaaminen & Esports",
    Music: "Musiikki & J-Pop",
    VTuber: "Virtuaalinen YouTuber",
    Tech: "Tekniikka & Coding",
    Art: "Illustration & Suunnittele",
    Cosplay: "Cosplay & Tapahtumat",
    Tutorial: "Tipit & Opetukset",
  },
  channelVideoFilters: {
    latest: "Uusimmat",
    popular: "Suositut",
    oldest: "Vanhin",
    public: "Julkinen",
    private: "Yksityinen",
  },
  badgeRarityLabels: {
    common: "Yleinen",
    rare: "Rare",
    epic: "Epic",
    legendary: "Legendary",
    limited: "Rajoitettu",
  },
  profileMascotAvatars: {
    cheerful: "Cheerful Tako",
    gamer: "Gamer Tako",
    music: "Musiikki Tako",
    artist: "Taiteilija Tako",
    idol: "Idol Tako",
    mecha: "Mecha Tako",
  },
  settingsFeedbackCategories: {
    other: "Yleinen",
    playback: "Soitin & Danmaku",
    accessibility: "Tekstitykset & UI",
    bug: "Bug & Crash",
    feature: "Ominaisuus Ehdotus",
    safety: "Turvallisuus & Tietosuoja",
  },
  postComposer: {
    vibes: {
      update: "Päivitä",
      sakuga: "Sakuga",
      music: "Musiikki",
      discussion: "Keskustelu",
      bts: "Takana Scenes",
    },
    templates: {
      release: {
        label: "Julkaise Ilmoitus",
        text: "uusimmat jakso on ulos nyt! Mikä scene gave sinä chills useimmat? #newrelease #anime",
      },
      tanya: {
        label: "Kysy Fanit",
        text: "Kuka hakee sinun äänestä varten paras hetki tai hahmo tämä viikko? Jaa sinun ajatukset -ssa kommentit! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Kehys-tekijänä-kehys animaatio breakdown meidän suosikki climax scene. liike tiedot on unreal! #sakuga",
      },
      bts: {
        label: "Takana Scenes",
        text: "sneak peek tämä viikko’s production käsittele ennen heading sisään lopullinen renderöi! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Vahvistettu",
      estimated: "Estimated",
      unsupported: "Unsupported",
    },
    severity: {
      critical: "Critical (Blocks Julkaise)",
      warning: "Varoitus (Dismissible)",
      informational: "Informational",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Vaaka Cinematic Opener",
    clip_synth_session: "Synth & Elä Studio Ääni Istunto",
    clip_elephants_reel: "Mecha Animaatio & 3D Renderöi Reel",
    clip_sakura_concert: "Kuro Matsuri Yö Festival Korosta",
    clip_glacier_expedition: "Meri & Arctic Pole Dokumentti",
    clip_vertical_short: "KuroTube Vertical Shortsit Leike",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60FPSFractal Cube Shader Simulation",
    clip_ocean_splash: "120FPSMeri Waves Hidas Liike",
    clip_short_cosplay: "KuroTube Hahmo Costume Teaser",
    clip_bbb_nest: "Classic Aamu Animaatio Cutscene",
    clip_kangaroo_wild: "Australian Wildlife & Luonto Leike",
  },
  studioPostingPicks: {
    pick_1: "Kuro Matsuri Festival",
    pick_2: "Studio Animaatio Leike",
    pick_3: "Sakura Lyhyt Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Heiluta Lo-Fi",
    backdrops: {
      none: "Ei Backdrop",
      stage_sakura: "Festival Vaihe",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Endless buffering",
    playback_stuttering: "Toisto stuttering",
    page_hijacking: "Sivu hijacking",
    progress_not_working: "Edisty palkki ei toimii",
    black_screen: "Black näyttö",
    av_out_of_sync: "Ääni/video ulkopuolelle synkronoi",
    danmu_not_displayed: "Danmu ei näytetty",
    poor_quality: "Poor videon laatu",
  },
  reportReasons: {
    spam: "Spam tai misleading sisältö",
    copyright: "Tekijänoikeus infringement / re-lataa",
    harassment: "Vihaa puhe tai harassment",
    inappropriate: "Aikuinen sisältö / explicit väkivalta",
    other: "Muu",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Funny",
    amazed: "Amazed",
    moved: "Siirretty",
    love: "Rakasta",
    awesome: "Awesome",
  },
  channelTabs: {
    home: "Etusivu",
    video: "Videot",
    short: "Shortsit",
    live: "Elä",
    playlist: "Soittolistat",
    posts: "Julkaisut",
  },
  downloadFilterTabs: {
    all: "Kaikki",
    anime: "Anime",
    original: "Originals",
    mv: "MV & Musiikki",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Tekstitys",
      "60FPS": "60FPS",
      Download: "Lataa",
      PiP: "PiP",
      Account: "Tili",
    },
    categories: {
      "Account" : "Tili & Profiili",
      "Watching videos": "Toisto &60FPS",
      "Uploading videos": "Tekijästudio",
      "Comments" : "Kommentit & Danmaku",
      "Security & privacy": "Tietoturva & Tietosuoja",
      "Technical issues": "Bugs & Tekninen",
      " Other" : "Muu",
    },
    topicSettingsMap: {
      "Video Playback": "Toisto Asetukset",
      "Accessibility & Display": "Accessibility Asetukset",
      "Library & Offline": "Lataa Asetukset",
      "Notifications & Digest": "Ilmoitus Asetukset",
      "Security & Privacy": "Tietoturva & Tietosuoja",
      "Anti-Harassment & Safety": "Kommentti Turvallisuus",
      "Time Management & Wellbeing": "Digitaalinen Wellbeing",
      "Interaction & Community": "Interaction Asetukset",
      "Account & Profile": "Tiliasetukset",
      "Subscriptions & Feed": "Syötä Asetukset",
      "Creator Studio": "Avaa Tekijästudio",
      "KuroShorts" : "Avaa KuroShorts",
      "Technical Support": "Auta & Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Suositellut",
    popular: "Suositut",
    latest: "Uusimmat",
    following: "Seurataan",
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
    all: "Kaikki",
    comments: "Kommentit",
    mentions: "Maininnat",
    subscriptions: "Seurataan",
  },
  rewardsTabs: {
    overview: "Tarkista--ssa",
    missions: "Tehtävät",
    badges: "Merkit",
  },
  seriesWatchlistLabels: {
    watching: "Katselu",
    plan_to_watch: "Suunnittele asti Katso",
    completed: "Valmis",
    dropped: "Dropped",
  },
  settingsRootSections: {
    account: "Tili & Wellbeing",
    alerts: "Ilmoitukset & Messaging",
    preferences: "Asetukset & Toisto",
    support: "Tuki & Käytännöt",
  },
  shopPage: {
    categories: {
      all: "Kaikki",
      mascot_outfit: "Outfits",
      avatar_frame: "Kehykset",
      profile_theme: "Teemat",
      danmaku_style: "Danmaku",
      sticker_pack: "Tarrat",
      consumable: "Utility Kohteet",
    },
    sortOptions: {
      featured: "Suositellut",
      price_asc: "Matala Hinta",
      price_desc: "Korkea Hinta",
      rarity: "Yläosa Rarity",
    },
    mascotExpressions: {
      happy: "Onnellinen",
      excited: "Excited",
      angry: "Angry",
      sad: "Sad",
      love: "Rakasta",
      winking: "Wink",
      surprised: "Shocked",
      scared: "Scared",
      sleeping: "Sleepy",
      "thumbs-up": "Mukava",
      costume: "Oletus",
    },
    frameBackdrops: {
      void: "Tumma",
      ocean: "Meri",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video stuttering / buffering",
    audioSync: "Ääni ulkopuolelle synkronoi",
    blurry: "Blurry videon laatu",
    subtitles: "Mismatched tekstitykset",
    buttons: "Painikkeet ei responding",
    layout: "Näyttö asettelu ongelma",
  },
} as const;

export const fiSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Ladattu: Suuri Buck Bunny4K60fps — Blender Avaa-Lähde Animoitu Film.",
      timeAgo: "16tuntia sitten",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Ladattu: Nopea Liike Testaa240 FPS& Natiivi120 FPSBenchmark.",
      timeAgo: "5tuntia sitten",
    },
    n3: {
      author: "Sinulle",
      title: "Sinulle",
      message: "Aurora Borealis Aika-Lapse — Northern Lights Green Sky 1080p",
      timeAgo: "35mins sitten",
    },
    n4: {
      author: "Sinulle",
      title: "Sinulle",
      message: "Hyperbubble — Synthesizer varten Christmas [Virallinen MV HD]",
      timeAgo: "7tuntia sitten",
    },
    n5: {
      author: "Sinä vastaanotettu6tykkäykset",
      title: "Sinä vastaanotettu6tykkäykset",
      message: "\"60 FPSanimaatio tiedot on super crisp!\" päällä Suuri Buck Bunny4K",
      timeAgo: "2tuntia sitten",
    },
    n6: {
      author: "KuroTube Järjestelmä",
      title: "KuroTube Päivitä v1.1.7",
      message: "4K&240 FPSvideo catalog ja multi-ikkuna tuki ovat nyt aktiivinen!",
      timeAgo: "4tuntia sitten",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Vastattu asti sinun kommentti: \"Täysin hyväksy, Spring forest scene on stunning!\"",
      timeAgo: "1päivä sitten",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mainittu sinä -ssa kommentti: \"@takokuro tarkista ulos tämä240 FPSdemo\"",
      timeAgo: "2päivää sitten",
    },
    welcome: {
      senderName: "KuroTube Järjestelmä",
      title: "Tervetuloa asti KuroTube!",
      message: "Sinun tekijä tili on valmis. Tutki profiili ominaisuudet, analytiikka, ja lataa sinun paras toimi.",
    },
  },
  simulatedNotifications: {
    justNow: "Juuri nyt",
    uploadSintel: "Ladattu: Sintel 1080p Blender Avaa Elokuva Arvioi!",
    mentionFractal: "Mainittu sinä -ssa kommentti: \"@takokuro tarkista ulos tämä uusi4K50fps fractal!\"",
    premiereWildlife: "Aloitettu4K60FPSEnsi-ilta: Maailma Wildlife Dokumentti",
    likedSynth: "Tykätty sinun kommentti: \"Hyperbubble analog synth äänet amazing\"",
  },
  relativeTime: {
    justNow: "Juuri nyt",
    yesterday: "Eilen",
    lastWeek: "Viimeinen viikko",
    lastMonth: "Viimeinen kuukausi",
    today: "Tänään",
    secondsAgo: "{count}s sitten",
    minutesAgo: "{count}mins sitten",
    hoursAgo: "{count}tuntia sitten",
    daysAgo: "{count}päivää sitten",
    weeksAgo: "{count}viikkoa sitten",
    monthsAgo: "{count}kuukautta sitten",
    yearsAgo: "{count}vuotta sitten",
  },
  notificationDigest: {
    forYou: "Sinulle",
    receivedLikes: "Sinä vastaanotettu{count}tykkäykset",
    dailyDigest: "Päivittäinen Kooste",
    weeklyDigest: "Weekly Kooste",
    digestSummary: "Kooste Yhteenveto",
    digestSuffix: "Kooste",
    digestCount: "{cadence}Kooste:{count}päivitykset",
    updatesFromChannels: "{count}päivitykset alkaen{channels}kanavat ({cadence}).",
    noNewUpdates: "Ei uusi päivitykset varten{cadence}kooste ({period}).",
    uploadedPrefix: "Ladattu:",
    mentionedPrefix: "Mainittu sinä -ssa kommentti:",
    repliedPrefix: "Vastattu asti sinun kommentti:",
    likedPrefix: "Tykätty sinun kommentti:",
    premierePrefix: "Aloitettu4K60FPSEnsi-ilta:",
    summaryUpdates: "Sinä on{count}päivitykset -ssa tämä yhteenveto.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime OST",
    anime_vocals: "Anime Vocals",
    voice: "Ääni Tehosta",
    bass_boost: "Bass Tehosta",
    concert: "Concert",
    night: "Yö Tila",
  },
  shortcutActions: {
    play_pause: "Toista / Keskeytä",
    seek_back: "Etsi Backward",
    seek_forward: "Etsi Välitä eteenpäin",
    mute: "Mykistä Ääni",
    fullscreen: "Koko näyttö",
    theater: "Theater Tila",
    captions: "Tekstitykset / Tekstitykset",
    danmaku: "Kytkin Danmaku",
    pip: "Kuva--ssa-Kuva",
    volume_up: "Äänenvoimakkuus Ylös",
    volume_down: "Äänenvoimakkuus Down",
    help: "Keyboard Shortcuts",
  },
  helpCategories: {
    All: "Kaikki",
    "Accessibility & Display": "Accessibility & Näytä",
    "Account & Profile": "Tili & Profiili",
    "Anti-Harassment & Safety": "Anti-Harassment & Turvallisuus",
    "Technical Support": "Tekninen Tuki",
    "Interaction & Community": "Interaction & Yhteisö",
    "Security & Privacy": "Tietoturva & Tietosuoja",
    "Clips" : "Leikkeet",
    "Clips, Notes & X-Ray": "Leikkeet, Muistiinpanot & X-Säde",
    "Library & Offline": "Kirjasto & Offline",
    "KuroShorts" : "KuroShorts",
    "Subscriptions & Feed": "Tilaukset & Syötä",
    "Time Management & Wellbeing": "Aika Hallinta & Wellbeing",
    "Getting Started & Navigation": "Hakeminen Aloitettu & Navigointi",
    "Study Mode": "Opiskele Tila",
    "Study Mode, Series & Circles": "Opiskele Tila, Sarja & Piirit",
    "My KuroCoin & Monetization": "Minun KuroCoin & Monetization",
    "Notifications & Digest": "Ilmoitukset & Kooste",
    "Video Playback": "Video Toisto",
    "Search & Personalization": "Hae & Personalization",
    "Creator Studio": "Tekijästudio",
  },
  seedUsers: {
    adminBio: "Virallinen KuroTube Alusta ylläpitäjä. Overseeing yhteisö turvallisuus ja stability.",
    creatorBio: "Virallinen KuroTube Tekijäkanava. Releasing laatu sisältö jokainen Lauantai!",
    modBio: "KuroTube yhteisö valvoja.",
    viewerBio: "Hardcore anime fani & loyal KuroTube katsoja.",
  },
  demoSeed: {
    deletingProgress: "Poistaminen demo asiakirjat -ssa{collection}...",
    deletingMediaProgress: "Cleaning ylös media tiedostot -ssa Tallennustila /demo/...",
    deletingDone: "Tehty! Poistettu{deletedDocs}asiakirjat ja{deletedFiles}/demo/ tiedostot.",
    chapterIntro: "Avaaminen & Intro",
    chapterMain: "Pää Scene",
    chapterOutro: "Yhteenveto & Outro",
    danmakuSmooth: "Natiivi{quality}•{fps}FPS striimaa on silky smooth!",
    danmakuSync: "Ääni ja visuals ovat perfectly synkronoitu!",
    pinnedComment: "Virallinen avaa-licensed{quality}({fps}FPS) striimaa — plays smoothly oikea away!",
    demoGenerationAborted: "Demo tiedot generation oli canceled.",
    preparingUsers: "Preparing demo katsoja tili{index}/{total}:{name}",
    preparingChannels: "Preparing demo kanava{index}/{total}:{name}",
    preparingVideos: "Preparing video{index}/{total}:{title}...",
    preparingShorts: "Preparing Lyhyt{index}/{total}:{title}...",
    preparingBanners: "Preparing suositellut banners & demo soittolista...",
    fillDone: "Tehty!{videos}16:9avaa-lähde videot &{shorts}Shortsit ovat valmis asti katso.",
    playlistTitle: "Tekijänoikeus-Maksuton Video Kokoelma:4K60fps, 240fps & Animaatio",
    playlistDesc: "Curated soittolista avaa-lähde Blender4Kfilms,240 FPSliike benchmarks, Tekstitys-Tekijänä MVs, ja luonto explorations.",
    banners: {
      b1Title: "Suuri Buck Bunny4K60fps — Tekstitys-Tekijänä Avaa Elokuva",
      b1Subtitle: "Katso Blender Foundation 3D animaatio -ssa Ultra HD4K60 FPStai tiedot-tallennetaan 360p.",
      b2Title: "Musiikki Vyöhyke: Hyperbubble Synth MV & Tekstitys-Tekijänä Performances",
      b2Subtitle: "Nauti virallinen Creative Commons analog synthesizer musiikki videot kanssa crisp ääni.",
      b3Title: "240 FPSLiike Lab &4KMaailma Scenery",
      b3Subtitle: "Benchmark soitin kanssa natiivi240 FPSstriimit,4K50 FPSfractals, ja Täysi HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Tervetuloa asti KuroTube:{title}",
    opening: "Avaaminen sequence featuring crisp visuaalinen framing ja balanced ääni.",
    mainScene: "Presenting pää scene synchronized accurately kanssa toisto.",
    motionClarity: "Huomaa liike clarity, väri grading, ja smooth scene transitions.",
    adaptivePlayback: "Adaptive toisto pitää tekstitykset tightly aligned kanssa jokainen aikaleima.",
    switchTracks: "Vaihda välillä Demo tracks tai Tekoäly käännökset anytime alkaen tekstitys valikko.",
    closing: "Approaching closing segment ja yhteenveto kohokohdat.",
    thanks: "Kiitos varten katselu{title}päällä KuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "cyberpunk meri explorer's expedition läpi sunken tower ruins asti palauta menetetty fragments maailma muisti.",
    serSakuraSynopsis: "musical anime sarja tietoa electronic synth producer duo blending perinteinen melodies kanssa moderni beats.",
    ssnAzure1Synopsis: "beginning descent sisään ensimmäinen abyssal vyöhyke.",
    ssnAzure2Synopsis: "Confrontation klo tower core klo8,000meters depth.",
    epAz101Title: "Gate Sininen Meri",
    epAz101Synopsis: "Kuro unseals ensimmäinen meri tower ja discovers mysterious vocal signaali.",
    epAz102Title: "Echoes -ssa Glass Corridor",
    epAz102Synopsis: "Ensimmäinen kohtaa kanssa guardian underwater corridor.",
    epAz201Title: "Awakening Neon Reactor",
    epAz201Synopsis: "Syöttäminen toinen kausi kanssa uusi navigointi järjestelmä ja twin haasteet.",
    epSk101Title: "Ensimmäinen Merkitse muistiin -ssa Shibuya",
    epSk101Synopsis: "Debut rooftop vaihe suorituskyky klo dusk.",
    relAzEp3Title: "Symphony Deep Nykyinen",
    relSkEp2Title: "Spring Yö Resonance",
    relAzEp4Title: "Vaalea klo Trench's Lopeta",
    reqJaNote: "Täysi Japani tekstitykset tarvitaan kanssa avaaminen dialogue ajoitus.",
    reqIdNote: "Indonesia voiceover dubbing varten jakso2lore narration.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Valitse dive reitti varten seuraava scene:",
    ievChoiceCorridor: "Syötä Glass Corridor (0:14)",
    ievChoiceReactor: "Dive sisään Neon Reactor (0:02)",
    ievQuizTitle: "Meri Lore Tietovisa",
    ievQuizPrompt: "Mitä on pää energia lähde sisällä Deep Azure Tower?",
    ievQuizExplanation: "Sininen Resonance Core maintains deep-sea pressure stability.",
    ievQuizChoiceA: "Sininen Resonance Core",
    ievQuizChoiceB: "Punainen Volcanic Crystal",
    ievQuizChoiceC: "Etelä- Pilvi Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Takana scenes Jakso02\"Starlight Matka\": sunset sky coloring ja neon glow lighting on nyt syötetty lopullinen compositing. Kiitos kaikki varten sinun patience!",
      createdAt: "2h sitten",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./pikkukuvat/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animaatio",
          text: "lighting gradients katso joten alive! Ei voida odota varten julkaise.",
          time: "1h sitten",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "siellä olla takana--scenes breakdown alkaen compositing tiimi myös?",
          time: "42m sitten",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Auta meitä poimi lopeta--kuukausi erityinen päällä KuroTube! winning vaihtoehto siirry straight sisään production kanssa studio tiimi seuraava viikko.",
      createdAt: "1d sitten",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Elä Q& Kanssa Animaatio Tiimi", votes: 315 },
        { id: "opt3", label: "3D Hahmo Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "Äänestetty varten Acoustic Remix MV! On oli alkuperäinen päällä toista.",
          time: "18h sitten",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "tausta pisteytä ja avaaminen teema arkisto varten \"Neo Tokyo Dream\" on nyt käytettävissä -ssa mestari äänen laatu suoraan sisällä kanava soittolistat.",
      createdAt: "4d sitten",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./pikkukuvat/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "bass mastering ja ambient pads ääni crystal tyhjennä päällä kuulokkeet.",
          time: "3d sitten",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Läpäisty1,000seuraajat yhdessä kanssa yhteisö! Jokainen kommentti, piece palaute, ja näytä tuki fuels meidän commitment asti independent animaatio laatu.",
      createdAt: "1w sitten",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Taide",
          text: "Congrats päällä milestone! Pidä luominen varten animaatio yhteisö.",
          time: "5d sitten",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Me ovat preparing uusi multi-kieli tekstitys tuki varten meidän classic jakso arkisto. Pudota mikä tahansa kieli pyynnöt tai glossary fixes sinä halua lisätty alla.",
      createdAt: "2w sitten",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./pikkukuvat/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Dual-line Indonesia ja Japani tekstitykset olla super helpful varten studying!",
          time: "1w sitten",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["Sunnuntai", "Maanantai", "Tiistai", "Keskiviikko", "Torstai", "Perjantai", "Lauantai"],
    daysShortEn: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
    monthsEn: [
      "Tammikuu",
      "Helmikuu",
      "Maaliskuu",
      "Huhtikuu",
      "Toukokuu",
      "Kesäkuu",
      "Heinäkuu",
      "Elokuu",
      "Syyskuu",
      "Lokakuu",
      "Marraskuu",
      "Joulukuu",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "Ehehehe~ tuo tickles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro loves sinä! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Kiitos varten petting minua! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Onnellinen! (≧▽≦)♡",
      sad: "Sad... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Täysi rakasta! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["Ei Tehoste", "Kuro HUD", "Sakura Kehys", "Studio Vignette"],
  },
  videos: fiVideos,
  legal: fiLegal,
  zones: fiZones,
  settingsSchema: fiSettingsSchema,
  helpTopics: fiHelpTopics,
  catalogs: fiCatalogs,
  services: fiServices,
  analytics: fiAnalytics,
  ui: fiUi,
} as const;

export const fiDynamic: Record<string, string> = {
  welcomeUser: "Tervetuloa,{username}",
  videosAvailable: "{count}videot käytettävissä",
  downloadedFile: "Ladattu{fileName}",
  externalLinkWarning: "Sinä ovat leaving{brand}varten kolmas-party sivusto. Tee varma sinä luota tämä verkkotunnus ennen syöttäminen henkilökohtainen tiedot tai salasanat.",
  channelNoVideosInCategory: "Ei videot löytynyt -ssa \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName}• Katsottu{yearsAgo}vuosi sitten",
  memoriesWatchedYearsAgoOther: "{channelName}• Katsottu{yearsAgo}vuotta sitten",
  memoriesYearsAgoGroupOne: "{yearsAgo}Vuosi sitten ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo}Vuotta sitten ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo}Vuosi sitten •{year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo}Vuotta sitten •{year}",
  memoriesItemCountOne: "{count}muisti",
  memoriesItemCountOther: "{count}memories",
  wantTo: "Halua asti{resolvedAction}?",
  stepOf3AccountPersonalization: "Astu{step}3: Tili Personalization",
  copiedToClipboard: "{label}kopioitu asti clipboard",
  views: "{formattedViews}katselukerrat",
  followers: "{formattedSubs}seuraajat",
  posts: "{channelTitle}Julkaisut",
  postsBy: "Julkaisut tekijänä{channelTitle}",
  voted: "Äänestetty:{label}",
  inviteCodeCopied: "Kutsu koodi{inviteCode}kopioitu!",
  approved: "{displayName}hyväksytty.",
  roleChangedTo: "Rooli muutettu asti{nextRole}.",
  feedUrlCopied: "{format}syötä URL-osoite kopioitu",
  xmlFileDownloaded: "{format}XML tiedosto ladattu",
  subscribeRssOrAtomFor: "Tilaa RSS tai Atom varten{targetTitle}",
  rssAtomFeed: "RSS & Atom Syötä{targetTitle}",
  totalPublicItems: "Yhteensä julkinen kohteet:{totalItems}",
  xmlPreview: "XML Esikatselu ({format})",
  downloadXml: "Lataa.{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML Tuo: +{subscribedCount}seurattu,{duplicateCount}duplicate,{failedCount}epäonnistui",
  xxeAntiSsrfValidationActiveMax: "XXE & anti-SSRF vahvistus aktiivinen • Enint.{value1}outlines per tuo",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount}ylimääräinen outlines exceeded{maxLimit}rajoita ja olivat ohitettu.",
  confirmImportChannels: "Vahvista Tuo ({readyCount}Kanavat)",
  importResultSucceededDuplicateFailed: "Tuo Tulos:{subscribedCount}succeeded •{duplicateCount}duplicate •{failedCount}epäonnistui",
  retryFailedItems: "Retry{retryableFailedItemsCount}Epäonnistui Kohteet",
  guides: "{helpTopicsCount}Oppaat",
  searchFromHelpGuidesEG: "Hae alkaen{helpTopicsCount}auta oppaat (e.g.4K, tekstitys, tili, lataa)...",
  tryChangingYourSearchKeywordOr: "Yritä muuttaminen sinun hae avainsana tai valitse another luokka alkaen{helpTopicsCount}käytettävissä aiheet.",
  showAll: "Näytä Kaikki ({helpTopicsCount})",
  steps: "{stepsCount} steps",
  loadMoreRemaining: "Lataa Lisää ({visibleCount}jäljellä)",
  kidsProfileCreated: "Kids profiili \"{kidsName}\" luotu!",
  uploading: "Ladataan{bannerProgress}%",
  links: "{linksCount}linkit",
  swappedWith: "Swapped \"{keyName}\" kanssa \"{conflictLabel}\".",
  shortcutUpdatedTo: "Shortcut päivitetty asti \"{keyName}\"",
  lowContrast1451: "Matala kontrasti ({contrast}:1<4.5:1WCAG AA).",
  securityScore100: "Tietoturva Pisteytä:{score}/100",
  activeSessions: "Aktiivinen Istunnot ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Sinä voi muuta sinun nickname again -ssa{cooldownDaysLeft}päivä(s).",
  cooldownNoteD: "Cooldown merkitse muistiin:{cooldownDaysLeft}d",
  saveDateOfBirthAs: "Tallenna päivämäärä birth kuin \"{value1}\"?",
  avgMinDaily: "Avg{avgMinutes}väh. päivittäinen",
  everyMin: "Jokainen{breakIntervalMinutes}väh.",
  getAllYourNotificationsAsA: "Hae kaikki sinun ilmoitukset kuin päivittäinen kooste klo{value1}. Napauta asti mukauta toimitus aika.",
  silenceNotificationsDuringTapToCustomize: "Silence ilmoitukset aikana{value1}–{value2}. Napauta asti mukauta aika.",
  currentBrowserPermission: "Nykyinen Selain Käyttöoikeus:{notifPerm}",
  browserNotificationPermission: "Selain ilmoitus käyttöoikeus:{res}",
  cleared: "Cleared{value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Tämä clears väliaikainen pikkukuvat, hae välimuisti, ja runtime caches (~{value1}). Sinun tallennettu offline lataukset ja tili kirjautuminen pysy intact.",
  effectiveCapP: "Effective cap:{effectiveRes}p",
  removeDownloadedVideoSFromThis: "Poista{count}ladattu video(s) ({value2}) alkaen tämä laite? Verkossa kirjanmerkit ja soittolistat pysy intact.",
  feedbackReceivedRefThankYouFor: "Palaute vastaanotettu (Ref:{feedbackSubmittedRef}). Kiitos varten helping paranna KuroTube!",
  updated: "Päivitetty{name}",
  muted: "{authorName}mykistetty.",
  blocked: "{authorName}estetty.",
  postIn: "Julkaise -ssa{circleName}",
  imageAttachments9: "Kuva Attachments ({totalImages}/9)",
  pollOptions5: "Kysely Vaihtoehdot ({pollOptionsCount}/5)",
  option: "Vaihtoehto{value1}",
  attachScene: "Liitä scene{value1}",
  scene: "Scene{value1}",
  startAt: "Aloita klo{formattedTs}",
  experimentStatusUpdated: "Experiment tila päivitetty ({action}).",
  passedWithNoCriticalIssuesWarning: "Läpäisty kanssa ei critical ongelmat ({warning}varoitus(s))",
  aspectResolutionContrastHeuristicsOverlapCps: "Kuvasuhde/tarkkuus/kontrasti heuristics + overlap &{subtitleMaxCpsWarn}CPS rajoita",
  contributionApprovedAddedAsAnOfficial: "Contribution \"{label}\" hyväksytty & lisätty kuin virallinen seuraa! (+50EXP varten{contributorName})",
  xRayCardApprovedPublished: "X-Säde Kortti \"{title}\" hyväksytty & julkaistu.",
  editDetails: "Muokkaa tiedot{title}",
  play: "Toista{title}",
  searchLanguagesEnglishIndonesian: "Hae{WORLD_LANGUAGESCount}+ kielet (Englanti, Indonesia, 日本語, العربية...)",
  close: "Sulje{title}",
  videos: "{value1}videot",
  originalVideoLanguageLanguages: "Alkuperäinen Video Kieli ({WORLD_LANGUAGESCount}+ Kielet)",
  lyrics: "Lyrics ({value1})",
  dubbing: "{value1}Dubbing",
  version: "{value1}Versio",
  supports1UpToGlobalLanguages: "Tukee >1ylös asti{WORLD_LANGUAGESCount}+ maailmanlaajuinen kielet",
  lyrics_2: "Lyrics ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ kielet",
  captionValidationCuesMaxChSec: "Tekstitys Vahvistus:{cuesCount}cues • Enint.{maxCps}ch/sec",
  orAutoGenerateAiSubtitlesIn: "Tai automaattinen-luo Tekoäly Tekstitykset -ssa mikä tahansa{WORLD_LANGUAGESCount}+ kielet:",
  generateAiSubtitles: "Luo Tekoäly Tekstitykset ({value1})",
  lines: "{linesCount}lines",
  previewS: "Esikatselu @{value1}s",
  tipUploadRepeatedlyToAddUp: "Anna tippi: Lataa repeatedly asti lisää ylös asti{WORLD_LANGUAGESCount}+ kielet, tai valitse useita tiedostot klo kerran (suffixes tykkää",
  tipAddVideoVersionsInUp: "Anna tippi: Lisää video versiot -ssa ylös asti{WORLD_LANGUAGESCount}+ kielet tai lataa useita tiedostot klo kerran.",
  attachedTracks: "Liitetty Tracks ({tracksCount})",
  deleteTrack: "Poista seuraa{label}",
  uploadThumbnailsForUpToViewer: "Lataa pikkukuvat varten ylös asti{WORLD_LANGUAGESCount}+ katsoja kielet (Valinnainen)",
  uploadYourOwnCustomThumbnailImages: "Lataa sinun omista mukautettu pikkukuva kuvat per kieli (ylös asti{WORLD_LANGUAGESCount}+ maailmanlaajuinen kielet). Pikkukuvat -ssa syötä & soitin automaattisesti vastaa katsoja's sovellus tai laite kieli.",
  addLanguageThumbnailAttached: "Lisää Kieli Pikkukuva ({entriesCount}liitetty)",
  replaceThumbnailImage: "Korvaa Pikkukuva Kuva ({selectedLang})",
  thumbnailTranslations: "Pikkukuva Käännökset ({entriesCount})",
  replaceImage: "Korvaa{langCode}kuva",
  deleteThumbnailTranslation: "Poista pikkukuva käännös{langCode}",
  noActiveWebhookIsSubscribedTo: "Ei aktiivinen webhook on tilattu asti{eventType}.",
  webhookSDelivered: "{delivered}webhook(s) toimitettu.",
  uploading_2: "Ladataan{value1}%...",
  isLiveNow: "{hostName}on elä nyt!",
  visibilityUpdatedForVideos: "Visibility päivitetty varten{selectedIdsCount}videot",
  zoneUpdatedForVideos: "Vyöhyke päivitetty varten{selectedIdsCount}videot",
  videosDeleted: "{selectedIdsCount}videot poistettu",
  select: "Valitse{title}",
  deleteText: "Poista{title}",
  commentsOnYourVideos: "Kommentit päällä Videosi ({commentsCount})",
  danmakuOnYourVideos: "Danmaku päällä Videosi ({danmakuListCount})",
  yourPlaylists: "Sinun Soittolistat ({playlistsCount})",
  deletePlaylist: "Poista soittolista{title}",
  communityPosts: "Yhteisö Julkaisut ({postsCount})",
  seriesCreated: "Sarja \"{title}\" luotu!",
  seasonAdded: "Kausi{nextNum}lisätty!",
  seasonTitle: "Kausi{value1}otsikoi",
  remixFrom: "Remix alkaen{value1}{title}{value3}",
  audioSpeedX: "Ääni:{selectedAudioTitle}({artist}) • Nopeus{speedMultiplier}x",
  remixOf: "Remix{title}",
  shortsDurationSeconds15To180: "Shortsit kesto{durationLimitSec}sekuntia (15asti180sekuntia)",
  uploadIsReadyToEditDetails: "Lataa \"{title}\" on valmis asti muokkaa tiedot",
  uploadSPausedTapResumeTo: "{interruptedCount}lataa(s) keskeytetty. Napauta Jatka asti jatka tallennettu chunks.",
  languageThumbnailReadyToSave: "Kieli pikkukuva ({langCode}) valmis asti tallenna",
  languageThumbnailsReadyToSave: "{addedCount}kieli pikkukuvat valmis asti tallenna",
  thumbnailTranslationRemoved: "Pikkukuva käännös ({langCode}) poistettu",
  playlistCreated: "Soittolista \"{title}\" luotu",
  trackAdded: "{type}seuraa \"{label}\" lisätty",
  lyricsTrackSaved: "Lyrics seuraa \"{label}\" tallennettu!",
  audioDescription: "Ääni Kuvaus{langDisplay}",
  signLanguage: "Kirjaudu Kieli{langDisplay}",
  multiLanguageTracksAdded: "{createdListCount}multi-kieli{type}tracks lisätty",
  aiSubtitlesGenerated: "Tekoäly tekstitykset ({label}) luotu",
  more: "{value1}(+{value2}lisää)",
  tags: "Tunnisteet ({parsedTagCount})",
  mentioning: "Mentioning{value1}",
  sponsoredBy: "Sponsored tekijänä{paidPromotionBrand}",
  multiLanguage: "Multi-kieli ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount}tekstitykset ({value2})",
  tracks: "{audioTracksListCount}tracks ({value2})",
  videos_2: "{videoTracksListCount}videot ({value2})",
  languages_2: "{localizedLangCodesCount}kielet ({value2})",
  chapters: "{chaptersCount}luvut •{title}",
  cardsEndScreens: "{videoCardsCount}kortit •{endScreensCount}lopeta näytöt",
  criticalIssuesBlockingPublish: "{criticalCount}critical ongelmat esto julkaise",
  warnings: "{warningCount}varoitukset{value2}",
  cardPublishedToXRay: "Kortti \"{title}\" julkaistu asti X-Säde!",
  endSecondsMaxS: "Lopeta (sekuntia, enint.{value1}s)",
  activeChapters: "Aktiivinen Luvut ({mergedChaptersCount})",
  communitySuggestions: "Yhteisö Ehdotukset ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Soittolista \"{title}\" luotu & video tallennettu!",
  scanWithAPhoneCameraTo: "Skannaa kanssa soita kamera asti avaa video suoraan{value1}.",
  sendReaction: "Lähetä{label}reaktio",
  capacityParticipantsMinToTalk: "Capacity{previewCount}/{VOICE_ROOM_MAX_PEERS}osallistujat (väh.{VOICE_ROOM_MIN_PEERS}asti puhu)",
  microphone: "Mikrofoni{value1}",
  waitingForOtherParticipantsToJoin: "Odotetaan varten muu osallistujat asti liity (väh.{VOICE_ROOM_MIN_PEERS}osallistujat varten aktiivinen soita).",
  doneDemoVideosShortsCreated: "Tehty!{createdVideos}demo videot &{createdShorts}Shortsit luotu.",
  demoDocsFilesDeleted: "{deletedDocs}demo docs &{deletedFiles}tiedostot poistettu.",
  feedbackStatusUpdatedTo: "Palaute tila päivitetty asti \"{nextStatus}\".",
  videoPublished: "Video \"{title}\" julkaistu!",
  olderDemoVideosDetectedPress: "{demoStatus}older demo videot havaittu. Paina",
  filterShopItems: "Suodata{gShopItemsCount}ostele kohteet...",
  unfollowed: "Unfollowed{channelTitleText}",
  following: "Seurataan{channelTitleText}",
  playing: "Toistetaan:{title}",
  playingShort: "Toistetaan Lyhyt:{title}",
  videoDownloadedPToOfflineLibrary: "Video ladattu ({effectivePx}p) asti Offline kirjasto!",
  membersOwner: "{membersCount}jäsenet • #{topicTag}• Omistaja:{ownerName}",
  shareAPostIn: "Jaa julkaise -ssa{name}...",
  writeAMessageSlowModeS: "Kirjoita viesti (hidas tila{slowModeSec}s)...",
  roomCreated: "Huone #{name}luotu!",
  circleCreated: "Piiri \"{name}\" luotu!",
  membersPosts: "{membersCount}jäsenet •{postsCount}julkaisut • #{topicTag}",
  likeClip: "Tykkää leike{title}",
  shareClip: "Jaa leike{title}",
  deleteClip: "Poista leike{title}",
  removedFromOfflineStorage: "\"{title}\" poistettu alkaen offline tallennustila",
  playingAllOfflineVideosVideos: "Toistetaan kaikki offline videot ({filteredVideosCount}videot)",
  offlineSuggestionsMatchingYourQualityPreference: "Offline ehdotukset matching sinun laatu asetus ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Kaikki{videosCount}offline videot ({totalUsedFormatted}) olla poistettu alkaen paikallinen tallennustila päällä tämä laite.",
  noTopicsMatchedTryAnotherKeyword: "Ei aiheet vastasi \"{searchQuery}\". Yritä another avainsana, selaa kaikki oppaat, tai käytä yhteystieto muodosta alla.",
  browseAllTopics: "Selaa Kaikki Aiheet ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Selaa Kaikki{helpTopicsCount}KuroTube Auta Oppaat",
  exploreFullscreenDirectoryWithCategoryFilters: "Tutki koko näyttö directory kanssa{helpCategoriesCount}luokka suodattimet ja instant hae",
  reportSavedRefThankYou: "Ilmoita tallennettu (Ref:{submittedTicketRef}). Kiitos!",
  guideSteps: "{stepsCount}opasta vaiheet",
  step: "Astu{step}:{title}",
  relatedTopicsIn: "Liittyvä Aiheet -ssa{value1}",
  noNonDemoActivityHistoryYet: "Ei non-demo toiminta historia vielä -ssa{year}. Katso alkuperäinen ladattu videot, luo leikkeet, tai tallenna muistiinpanot asti automaattisesti täytä sinun KuroWrapped.",
  versionUpdated: "Versio{value1}· Päivitetty{value2}",
  memoriesFromPastYearS: "{totalItems}memories alkaen{groupsCount}mennyt vuosi(s)",
  noMemoriesForYet: "Ei memories varten{monthDayLabel}vielä",
  noMemoriesInThisCategoryFor: "Ei memories -ssa tämä luokka varten{monthDayLabel}.",
  memoryCardPreview: "Muisti Kortti Esikatselu{year}",
  blocked_2: "{name}estetty.",
  notificationsFromMuted: "Ilmoitukset alkaen \"{author}\" mykistetty",
  channelRuleForUpdated: "Kanava sääntö varten{author}päivitetty.",
  noNotificationsFoundFor: "Ei ilmoitukset löytynyt varten \"{searchKeyword}\".",
  muteNotifications: "Mykistä{author}ilmoitukset",
  hiddenVideos: "Piilotettu Videot ({vaultVideoIdsCount})",
  hiddenPlaylists: "Piilotettu Soittolistat ({vaultPlaylistIdsCount})",
  backTo: "Takaisin asti{backLabel}",
  duetFrom: "Duet alkaen{originalChannelName}",
  comments: "Kommentit ({commentsCount})",
  maximumSourceResolution: "Enimmäis lähde tarkkuus ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Valitse video varten{label}",
  pause: "Keskeytä{label}",
  unmute: "Poista mykistys{label}",
  speed: "Nopeus{label}",
  mascotAnimation: "Mascot Animaatio{value1}",
  expressionSelected: "Ilme valittu:{expr}",
  postsDiscussingThisTopic: "{postsCount}julkaisut discussing tämä aihe",
  noPostsYetFor: "Ei julkaisut vielä varten #{cleanTag}",
  beTheFirstToStartA: "Olla ensimmäinen asti aloita keskustelu kanssa #{cleanTag}.",
  limitM: "Rajoita{dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Päivittäinen rajoita{dailyLimitMinutes}minuuttia saavutettu tänään. Harkitse ottaminen lyhyt rikko.",
  gentleReminderAfterExceedingDailyDuration: "Gentle muistutus jälkeen exceeding päivittäinen kesto ({dailyLimitMinutes}väh.)",
  kuroBreakReminderMin: "Kuro Rikko Muistutus ({breakIntervalMinutes}väh.)",
  switchedTo: "Vaihdettu asti @{username}({role})",
  role: "Rooli @{username}->{newRole}",
  deleteDocument: "Poista asiakirja{path}?",
  collectionIsEmpty: "Kokoelma \"{activeCollection}\" on tyhjä.",
  inbox: "Inbox ({emailsCount})",
  invalidTimestampOnLine: "Virheellinen aikaleima päällä line \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount}lines ylitä lukeminen nopeus threshold{maxCpsThreshold}chars/sec (enint.{maxCps}chars/sec).",
  aRequestForThisVideoAlready: "{type}pyydä ({cleanLang}) varten tämä video jo on olemassa päällä taulu.",
  thisRequestIsCurrentlyBeingWorked: "Tämä pyydä on tällä hetkellä oleminen toimi päällä tekijänä{value1}.",
  requestTimedOutAfterMs: "Pyydä timed ulos jälkeen{timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Yritä rajoita ({maxAttempts}/{maxAttempts2}) saavutettu — toimitus siirretty asti Dead Kirjain tila.",
  requiresAtLeastLevelToUnlock: "Vaatii vähintään Taso{minLevel}asti avaa lukitus tämä kohde.",
  accountTemporarilyLockedDueToToo: "Tili temporarily lukittu due asti myös monet epäonnistui attempts. Ole hyvä yritä uudelleen -ssa{remainingMinutes}minuuttia.",
  tooManyFailedAttemptsAccountLocked: "Myös monet epäonnistui attempts. Tili lukittu varten{LOCKOUT_MINUTES}minuuttia.",
  incorrectPasswordRemainingAttempts: "Virheellinen salasana. Jäljellä attempts:{attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Käyttäjänimi @{username}on jo otettu. Ole hyvä valitse another käyttäjänimi.",
  emailIsAlreadyRegisteredPleaseSign: "Lähetä sähköpostia{email}on jo rekisteröity. Ole hyvä kirjaudu sisään tai käytä another lähetä sähköpostia.",
  usernameIsAlreadyTaken: "Käyttäjänimi @{cleanUsername}on jo otettu.",
  securityPolicyAccessDeniedOn: "[Tietoturva Käytäntö] Käytä evätty päällä{collection}:{action}-{message}",
  documentSizeKbExceedsTheKb: "Asiakirja koko ({value1}KB) exceeds{maxDocumentSizeKb}KB rajoita",
  roleDoesNotHavePermissionFor: "Rooli '{currentRole}' tekee ei on käyttöoikeus varten toiminta '{action}'",
  totpVerificationTemporarilyLockedMinUse: "TOTP verification temporarily lukittu ({mins}väh.). Käytä Pääsyavain tai Palautuskoodi.",
  kurotubeReleaseScheduleForEpisode: "KuroTube julkaise aikatauluta varten{seriesTitle}Jakso{episodeNumber}",
  repostedSPost: "Reposted @{authorName}'s julkaise",
  officialCommunityForFans: "Virallinen yhteisö varten{cleanName}fanit.",
  youAreMutedInThisCircle: "Sinä ovat mykistetty -ssa tämä Piiri ({mins}väh. jäljellä).",
  messageContainsABlockedWordIn: "Viesti sisältää estetty sana -ssa tämä Piiri ({value1}).",
  slowModeEnabledSWaitS: "Hidas tila käytössä ({slowModeSec}s). Odota{waitSec}s lisää.",
  yourAppealWasApproved: "Sinun appeal oli hyväksytty ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Tilisi on tällä hetkellä keskeytetty ({value1}). Lähetä appeal -ssa Appeals välilehti.",
  pleaseSelectAValidFile: "Ole hyvä valitse kelvollinen{value1}tiedosto.",
  invalidTimezone: "Virheellinen aikavyöhyke:{timezone}",
  uploadedBy: "{cleanTitle}— Ladattu tekijänä{title}.",
  commentExceedsTheLevelCharacterLimit: "Kommentti exceeds Taso{realLevel}hahmo rajoita ({cleanCount}/{maxChars}chars). Lisää sinun EXP Taso varten longer kommentit.",
  multiPartSeriesParts: "Multi-Osa Sarja ({partDocsCount}Parts)",
  endTimeSExceedsVideoDuration: "Lopeta aika ({value1}s) exceeds video kesto ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Aika alue overlaps kanssa{overlappingCount}muu kortti(s) ({value2}).",
  viewAllDetails: "Näytä kaikki{totalCount}tiedot",
  playingAllVideos: "Toistetaan kaikki ({displayedVideosCount}videot)",
  videoDownloadedPToOfflineCollection: "Video ladattu ({effectivePx}p) asti Offline kokoelma!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted}hrs",
  mAgo: "{mins}m sitten",
  hAgo: "{hrs}h sitten",
  dAgo: "{days}d sitten",
  wAgo: "{weeks}w sitten",
  moAgo: "{months}mo sitten",
  helloEveryoneWelcomeToTheOfficial: "Hei kaikki! Tervetuloa asti virallinen{channelTitle}yhteisö tila. Jaa sinun jakso ideat tai suosikki aiheet täällä!",
  seekS: "Etsi -/+{doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount}Avattu",
  all: "Kaikki ({achievementsCount})",
  unlocked_2: "Avattu ({unlockedCount})",
  unlockedOn: "Avattu päällä{unlockedDateText}",
  pinToProfileShowcase3: "Kiinnitä asti Profiili Showcase ({showcasedIdsCount}/3)",
  day: "Päivä{day}",
  d: "D{day}",
  claimDayReward: "Lunasta Päivä{activeDayNumber}Palkitse",
  lvDanmaku: "Lv.{level}Danmaku!",
  previewColor: "Esikatselu väri{hex}",
  missions: "{filteredMissionsCount}Tehtävät",
  switchedTo_2: "Vaihdettu asti{displayName}!",
  switchedToProfile: "Vaihdettu asti profiili:{value1}",
  profilesInThisAccount: "Profiilit -ssa Tämä tili ({displayName})",
  kuroRecommends: "Kuro recommends: \"{title}\"!",
  kuroMood: "Kuro mood:{next}",
  activeWatchSessionM: "Aktiivinen katso istunto:{value1}m",
  pet: "Pet ({petCount})",
  levelExp: "Taso{level}EXP",
  enterPinForToUnlock: "Syötä Kiinnitä varten{displayName}asti avaa lukitus",
  sLoopReadyToSave: "{durationSec}s loop ({extension}) valmis asti tallenna!",
  sMax5s: "{loopDuration}s (enint. 5s)",
  recordingLoop: "Tallennus Loop...{value1}%",
  recordSLoop: "Tallenna{loopDuration}s Loop",
  save: "Tallenna{extension}",
  sClipIsReadyToShare: "{spanSec}s leike ({value2}-{value3}) on valmis asti jaa!",
  imageAttached: "{extBadge}Kuva Liitetty",
  revealAll: "Paljasta Kaikki ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Aikataulutettu Aika Capsules ({timeCapsulesCount})",
  totalReplies: "Yhteensä{totalReplyCount}Vastaukset",
  contributionSubmittedForCreatorReview: "{trackType}contribution ({language}) lähetetty varten tekijä arvioi!",
  votedFor: "Äänestetty varten \"{title}\"",
  playReel: "Toista Reel ({playableClipsCount})",
  clipByLikes: "Leike tekijänä{creatorName}•{value2}tykkäykset",
  step_2: "Astu{value1}",
  switchedToInstrumentalTrack: "Vaihdettu asti instrumental seuraa:{label}",
  totalEpisodes: "Yhteensä{episodesCount}jaksot",
  bookmarkLabelAt: "Tallenna kirjanmerkki merkitse klo{value1}",
  selectColor: "Valitse väri{hex}",
  writeMarkdownNoteAtBoldCode: "Kirjoita Markdown merkitse muistiin klo{value1}... (**bold**, `koodi`, - luettelo)",
  qrCodeFor: "QR Koodi varten{title}",
  by: "tekijänä{creatorName}",
  showingInfoAt: "Näytetään tiedot klo{value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount}tiedot kortit poikki tämä video",
  all_2: "Kaikki ({publishedCardsCount})",
  kFollowers: "{value1}K seuraajat",
  resume: "Jatka{resumeLabel}",
  watched: "{progressPct}% katsottu",
  importCompletePlaylistsChannels: "Tuo täydellinen: +{importedPlaylists}soittolistat, +{res}kanavat",
  playlistCreated_2: "Soittolista \"{clean}\" luotu!",
  releases: "{dayItemsCount}Releases •{value2}",
  noScheduledEpisodesFor: "Ei aikataulutettu jaksot varten{value1}.",
  frameOwnedBonusCoins: "(Kehys owned: +{value1}bonus Kolikot)",
  dayCheckInCoinsExp: "Päivä{streakDays}Tarkista--ssa! +{rewardCoins}Kolikot, +{rewardExp}EXP{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Tehtävä lunastettu! +{rewardCoins}Kolikot & +{rewardExp}EXP",
  showcaseUpdated3: "Showcase päivitetty ({nextCount}/3)",
  searchResults: "Hakutulokset: \"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount}tulokset löytynyt (poikki otsikoi, kuvaus, tunnisteet, ja kanava nimeä)",
  rated10: "Arvioitu{score}/10!",
  watchEp: "Katso Ep{episodeNumber}",
  yourCurrentRating10: "Sinun nykyinen arvio:{score}/10",
  purchasedWithVirtualCoins: "Ostettu \"{name}\" kanssa Virtuaalinen Kolikot!",
  activated: "Activated \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Kokoelma:{size}/{all}kohteet",
  streakShieldXArmed: "Streak Suojaa:{freezeReserveCount}x Armed",
  activeX: "Aktiivinen x{consumableQty}",
  armedX: "Armed x{consumableQty}",
  buyMoreX: "Osta Lisää ({consumableQty}x)",
  loadMoreRemaining_2: "Lataa Lisää ({displayedItemsCount}jäljellä)",
  sentStickerX: "Lähetetty \"{selectedLabel}\" tarra ({value2}x)",
  ownedX: "Owned:{itemQty}x",
  active: "Aktiivinen ({badgeTag})",
  useX: "Käytä ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "You've katsottu{value1}minuuttia Shortsit tänään (rajoita:{tmSettings}väh.).",
  mobileDataActiveCappedAtP: "Mobiilidata aktiivinen · Capped klo{maxResolutionPx}p",
  intervalDEf: "Interval{value1}d • EF{value2}",
  mViews: "{val}M katselukerrat",
  kViews: "{val}K katselukerrat",
  views_2: "{n}katselukerrat",
  following_2: "Seurataan{title}!",
  unfollowed_2: "Unfollowed{title}",
  manage: "Hallitse{title}",
  dailyLimitOfMinReachedMin: "Päivittäinen rajoita{dailyLimitMinutes}väh. saavutettu ({todayMinutes}väh. tänään). Harkitse ottaminen lyhyt rikko.",
  playbackPreferencesRememberedFor: "Toisto asetukset muistettu varten{channelName}",
  remotePlaybackReadyTapBelowTo: "Etä Toisto valmis ({value1}). Napauta alla asti poimi kohdista näyttö.",
  savedOffline: "Tallennettu offline ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount}Juonipaljastus Danmaku piilotettu • Näytä",
  fastReadCps: "Nopea lue •{cueCps}cps",
  skipped: "Ohitettu{label}",
  resumedFrom: "Resumed alkaen{value1}",
  sleepTimerSetForMin: "Nuku timer aseta varten{val}väh.",
  kuroAudioFxProfileSavedWeb: "Kuro Ääni FX:{preset}(profiili tallennettu; Verkko Ääni EQ aktiivinen päällä paikallinen striimit)",
  kuroAudioFx: "Kuro Ääni FX:{preset}",
  subtitles_2: "Tekstitykset:{value1}",
  aiSubtitles: "Tekoäly Tekstitykset:{code}",
  pathMap: "Polku Kartta ({stepsCount})",
  sendDanmuAt: "Lähetä danmu klo{value1}...",
  blocked_3: "{authorName}estetty",
  muted_2: "{authorName}mykistetty",
  clippedByFromOriginalVideo: "clipped tekijänä{creatorName}alkaen alkuperäinen video",
  following_3: "Seurataan{title}",
  streamingOverCellularPEnableData: "Suoratoisto yli cellular ({maxResolutionPx}p). Ota käyttöön Tiedot Tallennetaan -ssa Asetukset asti conserve mobiilidata.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount}viestit held varten valvoja arvioi (S10-01).",
  by_2: "tekijänä{contributorName}",
  reportTrack: "Ilmoita seuraa{label}",
  allZones: "Kaikki Vyöhykkeet ({ZONESCount})",
  topZone: "Yläosa{nameEn}Vyöhyke",
  zone: "{nameEn}Vyöhyke",
  seriesInZone: "Sarja -ssa{nameEn}Vyöhyke",
  circlesInZone: "Piirit -ssa{nameEn}Vyöhyke",
  twoStepVerificationPassedWelcomeBack: "Two-astu verification läpäisty. Tervetuloa takaisin,{displayName}!",
  signedInWithGoogleAs: "Kirjautunut -ssa kanssa Google kuin{displayName}!",
  welcomeBackToKurotube: "Tervetuloa takaisin asti KuroTube,{displayName}!",
  clipYouMadeFrom: "Leike sinä made alkaen{videoTitle}",
  favoriteClipFrom: "Suosikki leike alkaen{videoTitle}",
  badgeExp: "Merkki +{rewardExp}EXP",
  totalMemoriesSavedOnKurotube: "Yhteensä{itemsCount}memories tallennettu päällä KuroTube",
  invalidIanaTimeZoneValidExample: "Virheellinen IANA aika vyöhyke: \"{nextTz}\". Kelvollinen esimerkki: Asia/Jakarta.",
  from: "{uniqueItemsCount}{noun}alkaen{author}",
  noNewUpdatesForDigest: "Ei uusi päivitykset varten{value1}kooste ({periodKey}).",
  updatesFromChannels: "{entriesCount}päivitykset alkaen{size}kanavat ({value3}).",
  digestUpdates: "{value1}Kooste:{entriesCount}päivitykset",
  dHM: "{days}d{hours}h{mins}m",
  hMS: "{hours}h{mins}m{secs}s",
  mS: "{mins}m{secs}s",
  mAgo_2: "{diffMin}m sitten",
  hAgo_2: "{diffHour}h sitten",
  dAgo_2: "{diffDay}d sitten",
  wAgo_2: "{diffWeek}w sitten",
  moAgo_2: "{diffMonth}mo sitten",
  yAgo: "{diffYear}y sitten",
  minsHrs: "{totalMinutes}mins ({totalHours}hrs)",
  daysVideos: "{activeDays}päivät •{videosCount}videot",
  clipsNotes: "{clipsCreatedCount}leikkeet •{notesSavedCount}muistiinpanot",
  views_3: "{views}katselukerrat",
  mSubscribers: "{val}M tilaajat",
  kSubscribers: "{val}K tilaajat",
  subscribers: "{count}tilaajat",
  formatNotSupportedMedia: "Muoto \"{name}\" on ei tuettu. Käytä MP4, WebM, MOV, MKV, tai M4V.",
  fileZeroBytesMedia: "Tiedosto \"{name}\" on0bytes tai corrupted.",
  fileSizeExceedsLimitMedia: "Koko \"{name}\" ({size}) exceeds{maxSize}lataa rajoita.",
  fileAlreadyInQueueMedia: "Tiedosto \"{name}\" kanssa sama koko on jo -ssa jonota.",
  etaSecondsLeft: "{secs}s poistui",
  etaMinsSecs: "{mins}m{secs}s",
  etaHoursMins: "{hours}h{mins}m",
  studyVocabAlreadyExists: "\"{word}\" jo on olemassa — muistiinpanot & context päivitetty!",
  studyVocabSaved: "\"{word}\" tallennettu asti Vocabulary & Flashcards!",
};

export const fiPhrases = {
  navigation: {
    msg_1Champion: "#1Champion",
    msg_12ZoneCategories: "12Vyöhyke Luokat",
    adminDashboard: "Ylläpitäjä Dashboard",
    adminPanel: "Ylläpitäjä Paneeli",
    adminPanelUpload: "Ylläpitäjä Paneeli & Lataa",
    allCircles: "Kaikki Piirit →",
    allSeries: "Kaikki Sarja →",
    allZones: "Kaikki Vyöhykkeet",
    antiCheatVerifiedRespectsPrivacyOpt: "Anti-cheat vahvistettu & respects tietosuoja opt-ulos asetukset.",
    backFromSearch: "Takaisin alkaen hae",
    bedtimeMode: "Bedtime Tila",
    bottomNavigationError: "Alaosa Navigointi Virhe",
    channelProfile: "Kanava & Profiili",
    closeIncognitoInfo: "Sulje incognito tiedot",
    creatorStudio: "Tekijästudio",
    creatorsLikes: "Tekijät (Tykkäykset)",
    creatorsViews: "Tekijät (Katselukerrat)",
    demoSeederModerationBanners: "Demo Seeder, Valvonta & Banners",
    drawerMenuError: "Drawer Valikko Virhe",
    exitIncognitoMode: "Poistu Incognito Tila",
    exitedIncognitoMode: "Exited Incognito Tila",
    explore: "Tutki",
    explore12CuratedContentCategoriesTop: "Tutki12curated sisältö luokat & yläosa leaderboards.",
    failedToLoadPage: "Epäonnistui Lataa Sivu",
    gamificationOverlayError: "Gamification Overlay Virhe",
    guest: "Vieras",
    guestMode: "Vierastila",
    headerError: "Ylätunniste Virhe",
    incognito: "Incognito",
    incognitoModeActive: "Incognito Tila Aktiivinen",
    incognitoModeStatus: "Incognito Tila Tila",
    introSplashError: "Intro Splash Virhe",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Musiikki & Creative Video",
    kurotubeHome: "KuroTube Etusivu",
    leaderboard: "Leaderboard",
    localDataEmailInspector: "Paikallinen tiedot & lähetä sähköpostia inspector",
    mainNavigation: "Pää Navigointi",
    manageVideosBranding: "Hallitse videot & branding",
    memories: "Memories",
    messages: "Viestit",
    miniplayerError: "Miniplayer Virhe",
    monthly: "Monthly",
    mostCommented: "Useimmat Commented",
    multiAccountKidsProfile: "Multi-tili & Kids Profiili",
    myNotes: "Minun Muistiinpanot",
    navigationDrawer: "Navigointi Drawer",
    noVerifiedLeaderboardEntriesForThis: "Ei vahvistettu leaderboard merkinnät varten tämä suodata vielä.",
    noVideosAvailableToRankIn: "Ei videot käytettävissä asti sijoita -ssa tämä luokka vielä.",
    noVideosFoundInThisSub: "Ei videot löytynyt -ssa tämä sub-luokka vielä.",
    openMessages: "Avaa Viestit",
    openNavigationDrawer: "Avaa Navigointi Drawer",
    openNotifications: "Avaa Ilmoitukset",
    openZone: "Avaa Vyöhyke",
    privacySettings: "Tietosuoja-asetukset",
    profile: "Profiili",
    rankings: "Rankings",
    releaseSchedule: "Julkaise Aikatauluta",
    removeHistory: "Poista historia",
    searchHistory: "Hakuhistoria",
    searchSuggestions: "Hae Ehdotukset",
    skipToMainContent: "Ohita asti pää sisältö",
    subCategories: "sub-luokat",
    switchText: "Vaihda",
    system: "Järjestelmä",
    timeManagement: "Aika Hallinta",
    topVideos: "Yläosa Videot",
    topZoneSeries: "Yläosa Vyöhyke Sarja",
    trackContributions: "Seuraa Contributions",
    trackTopScoringVideosAcrossAll: "Seuraa yläosa scoring videot poikki kaikki12vyöhykkeet",
    trendingSearches: "Nousussa Searches",
    uploadAiSubtitlesAnalytics: "Lataa, Tekoäly tekstitykset & analytiikka",
    userProfileMenu: "Käyttäjäprofiili Valikko",
    videosFound: "videot löytynyt",
    viewHub: "Näytä Hub",
    viewWeeklyTopRankings: "Näytä Weekly Yläosa Rankings",
    viewersExp: "Katsojat (EXP)",
    youHaveSignedOutOfYour: "Sinä on kirjautunut ulkopuolelle tilisi.",
    yourCollection: "Sinun Kokoelma",
    zonesRankings: "Vyöhykkeet & Rankings",
  },
  settings: {
    current: "(Nykyinen)",
    msg_2faSessionsPin: "2FA, istunnot, Kiinnitä",
    msg_48DigitPin: "4–8digit Kiinnitä",
    msg_5BandCustomEqualizerDb: "5-Band Mukautettu Equalizer (dB)",
    msg_6DigitCode: "6-digit koodi",
    msg_7Days: "7Päivät",
    msg_7DayWatchActivity: "7-Päivä Katso Toiminta",
    aboutAiDubbing: "Tietoa Tekoäly Dubbing",
    aboutAiTranslation: "Tietoa Tekoäly Käännös",
    aboutKurotube: "Tietoa KuroTube",
    accentColor: "Accent Väri",
    accessibility: "Accessibility",
    accessibilityPlayer: "Accessibility soitin",
    accountSubProfiles: "Tili & Sub-Profiilit",
    accountWellbeing: "Tili & Wellbeing",
    accountDataExported: "Tili tiedot exported",
    accountSecurity: "Tili Tietoturva",
    accountSecurityNotification: "Tili tietoturva ilmoitus",
    accountUnblocked: "Tili estoton",
    activeDaysVideos: "Aktiivinen Päivät & Videot",
    activeMode: "Aktiivinen tila:",
    activityOnMyChannel: "Toiminta päällä minun kanava",
    activityOnMyComments: "Toiminta päällä minun kommentit",
    add: "Lisää",
    addAShortBio: "Lisää lyhyt esittely...",
    addBlockedKeyword: "Lisää estetty avainsana...",
    addPasskey: "Lisää Pääsyavain",
    addToVault: "Lisää asti Holvi",
    admin: "Ylläpitäjä",
    advancedSettings: "Edistynyt Asetukset",
    advancedSettingsHdrFps: "Edistynyt Asetukset (HDR & FPS)",
    after10Seconds: "Jälkeen10sekuntia",
    after30Seconds: "Jälkeen30sekuntia",
    after5Seconds: "Jälkeen5sekuntia",
    afterAddingMessagesContainingBlockedWords: "Jälkeen lisääminen, viestit containing estetty sanat ei longer olla hyväksytty",
    afterEnablingMessagesFromNonFollowers: "Jälkeen enabling, viestit alkaen non-seuraajat olla folded sisään non-seuraaja viestit folder",
    afterEnablingOnlyReceivePrivateMessages: "Jälkeen enabling, vain vastaanota yksityinen viestit, danmu, ja kommentit alkaen seurattu käyttäjät, ja ei longer vastaanota @ maininnat.",
    afterTurningOffTheAppHomepage: "Jälkeen turning pois päältä, Sovellus homepage ei longer näytä numeric muistutukset.",
    aiTranslation: "Tekoäly Käännös",
    all: "Kaikki",
    allBlockedAccountsUnblocked: "Kaikki estetty tilit estoton",
    allNotes: "Kaikki Muistiinpanot",
    allOfflineDownloadsDeleted: "Kaikki offline lataukset poistettu.",
    allResolutions: "Kaikki Resolutions",
    allVideosAreAlreadyInThe: "Kaikki videot ovat jo -ssa Holvi.",
    allowTimelineReactionsAndStickerResponses: "Salli aikajana reaktiot ja tarra responses päällä sinun kommentit",
    alwaysAutoPlay: "Aina Automaattinen-Toista",
    alwaysShowCaptionsWhenAvailable: "Aina näytä tekstitykset kun käytettävissä",
    alwaysTranslatePosts: "Aina käännä julkaisut",
    alwaysZoomSoThatVideosFill: "Aina zoomaa joten tuo videot täytä näyttö -ssa koko näyttö",
    animeDramaUpdateReminders: "Anime/draama päivitä muistutukset",
    antiHarassmentInteraction: "Anti-Harassment & Interaction",
    appSharingPreferences: "Sovellus & Jakaminen Asetukset",
    appLanguage: "Sovellus Kieli",
    appLockPin: "Sovellus Lukitse Kiinnitä",
    appLockPinSaved: "Sovellus Lukitse Kiinnitä tallennettu",
    appearanceThemeStudio: "Ulkoasu & Teema Studio",
    appliesToDoubleTapLeftRight: "Applies asti kaksinkertainen-napauta poistui/oikea gestures ja keyboard etsi arrows (5–60sekuntia).",
    applyForCertification: "Käytä varten Certification",
    asc: "Asc",
    aspectRatio: "Kuvasuhde Ratio",
    attachDiagnosticLogSummary: "Liitä diagnostic kirjaa yhteenveto",
    attachScreenshot: "Liitä Kuvakaappaus",
    attachedScreenshotPreview: "Liitetty kuvakaappaus esikatselu",
    audioSoundEffects: "Ääni & Ääni Tehosteet",
    audioDescription: "Ääni Kuvaus",
    audioMode: "Ääni Tila",
    audioQuality: "Äänen laatu",
    audioOnlyBandwidthMode: "Ääni-Vain Bandwidth Tila",
    auditEntries: "Audit merkinnät",
    autoHighQualityOnWiFi: "Automaattinen (Korkea laatu päällä Wi-Fi, normaali päällä mobiilidata)",
    autoFpsWatchdogGuard: "Automaattinen FPS Watchdog Suoja",
    autoFixContrast: "Automaattinen-korjaa Kontrasti",
    autoFullscreenOnVideoPage: "Automaattinen-koko näyttö päällä video sivu",
    autoFullscreenPlaybackOnVideoPage: "Automaattinen-koko näyttö toisto päällä video sivu",
    autoPlayNext: "Automaattinen-toista Seuraava",
    autoPlayOnVideoPage: "Automaattinen-toista päällä video sivu",
    autoPlaySingleColumnVideosIn: "Automaattinen-toista yksittäinen-sarake videot -ssa dynamic/toiminta sivut",
    autoPlayUnderMobileData: "Automaattinen-Toista alla mobiilidata",
    autoPrepareInstallationPackagesOnWi: "Automaattinen-Valmistele Installation Packages päällä Wi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Automaattisesti adjusts asetukset asti tallenna mobiilidata",
    automaticallyOpensAMiniWindowWhen: "Automaattisesti opens mini ikkuna kun vaihtaminen ulkopuolelle sovellus asti jatka toistetaan videot/elä striimit",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Automaattisesti translates video otsikot, kuvaukset, ja julkaisut sisään sinun valittu Sovellus Kieli kun tuettu.",
    autoplayNextVideo: "Automaattinen toisto seuraava video",
    autoplaySettings: "Automaattinen toisto Asetukset",
    availableStorage: "Käytettävissä tallennustila",
    availableStorageUsed: "Käytettävissä tallennustila käytetty",
    avatar: "Avatar",
    avatarCroppedAndUpdated: "Avatar cropped ja päivitetty",
    avatarRemoved: "Avatar poistettu",
    back: "Takaisin",
    backToHelpPolicy: "Takaisin asti Auta & Käytäntö",
    backToResolution: "Takaisin asti tarkkuus",
    backToSettings: "Takaisin asti asetukset",
    backToSettings_2: "Takaisin asti Asetukset",
    backgroundPlay: "Tausta Toista",
    backgroundPlayback: "Tausta Toisto",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Bedtime Tila (Dim UI & Keskeytä Automaattinen toisto)",
    bedtimeScheduleSaved: "Bedtime aikatauluta tallennettu",
    bedtimeSnoozedFor10Minutes: "Bedtime snoozed varten10minuuttia",
    bilingualSubtitles: "Bilingual Tekstitykset",
    bio: "Esittely",
    bioSaved: "Esittely tallennettu",
    blocked: "Estetty",
    blocklist: "Blocklist",
    blueYellowFilter: "Sininen/Keltainen suodata",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Blur jakso spoilers & danmaku plot leaks automaattisesti.",
    breakTimeLimits: "Rikko & aika rajat",
    breakReminderInterval: "Rikko muistutus interval",
    breakReminderUpdated: "Rikko muistutus päivitetty",
    buildLoyaltyPointsDuringBroadcastsTo: "Rakenna loyalty pisteet aikana broadcasts asti kiipeä kanava supporter taulu ja näytä tier merkit. Disabling tämä hides sinun sijoita ja avattu merkit.",
    bypassesDnd: "Bypasses DND",
    cacheDownloads: "Välimuisti & lataukset",
    cancel: "Peruuta",
    canvasIsUnavailable: "Canvas on ei käytettävissä.",
    captionFileContentIsEmpty: "Tekstitys tiedosto sisältö on tyhjä.",
    captionFontSize: "Tekstitys Fontti Koko",
    capture: "Tallenna",
    castExternalPlayback: "Cast & Ulkoinen Toisto",
    castToTvExternalDisplay: "Cast asti TV / Ulkoinen Näytä",
    category: "Luokka",
    centerOfImage: "Keskus kuva",
    certificationRequestSubmittedForReview: "Certification pyydä lähetetty varten arvioi.",
    changePassword: "Muuta Salasana",
    channel: "Kanava",
    channelSettings: "Kanava asetukset",
    charging: "Charging",
    chartRange: "Chart alue",
    chatMessages: "Keskustelu viestit",
    checkForUpdates: "Tarkista varten Päivitykset",
    checkingAppLockStatus: "Checking Sovellus Lukitse tila...",
    chooseDemoDubbingEmbeddedAudioTrack: "Valitse Demo dubbing (embedded ääni seuraa) tai Tekoäly Dubbing (elä käännetty voiceover). Dubbing selections ei koskaan alter tekstitys asetukset.",
    choosePhoto: "Valitse Kuva",
    clearCache: "Tyhjennä välimuisti",
    clearStorageSpace: "Tyhjennä Tallennustila Tila",
    clip: "Leike",
    clipboardAutoJump: "Clipboard Automaattinen-Hyppää",
    clipsNotes: "Leikkeet & Muistiinpanot",
    close: "Sulje",
    closeOpenModalOrMenu: "Sulje avaa modal tai valikko",
    collapseUnfollowedUserMessages: "Collapse unfollowed käyttäjä viestit",
    collectSteadyAccountExpBonusesWhile: "Kerää steady tili EXP bonuses kun tuned -ssa asti aktiivinen KuroTube striimit.",
    colorBookmarks: "Väri Kirjanmerkit",
    colorFilters: "Väri Suodattimet",
    colorTheme: "Väri Teema",
    comment: "Kommentti",
    communityChaptersSkip: "Yhteisö Luvut & Ohita",
    communityGuidelines: "Yhteisön ohjeet",
    compact: "Compact",
    completedKurotubeProfileNickname: "Valmis KuroTube profiili & nickname",
    confirm: "Vahvista",
    confirmDateOfBirth: "Vahvista Päivämäärä Birth",
    contactEmailOptional: "Yhteystieto Lähetä sähköpostia (valinnainen)",
    contacts: "Yhteystiedot",
    contentRecommendation: "Sisältö Suositus",
    continueAudioWhenSwitchingTabsMinimizing: "Jatka ääni kun vaihtaminen välilehdet/minimizing",
    continuePlayingVideoAudioWhenThe: "Jatka toistetaan video ääni kun näyttö on lukittu tai sovellus on -ssa tausta",
    continuousCare: "Continuous Välitä",
    copied: "Kopioitu",
    copyLink: "Kopioi linkki",
    copyLinkForExternalPlayer: "Kopioi linkki varten Ulkoinen Soitin",
    copyVideoLink: "Kopioi Video Linkitä",
    cornerCompanionBuddy: "Kulma Companion Buddy",
    couldNotAccessClipboard: "Voisi ei käytä clipboard.",
    couldNotCheckUpdatesRightNow: "Voisi ei tarkista päivitykset oikea nyt.",
    creator: "Tekijä",
    creatorAssistant: "Tekijä Assistant",
    cropProfileAvatar: "Rajaa Profiili Avatar",
    currentPassword: "Nykyinen salasana",
    currentlyActive: "Tällä hetkellä Aktiivinen",
    custom: "Mukautettu",
    customMinutes: "mukautettu minuuttia",
    customMinutes1600: "Mukautettu minuuttia (1–600):",
    customSpeed: "Mukautettu Nopeus",
    custom_2: "Mukautettu:",
    customizePlaybackKeysAnytimeUnderSettings: "Mukauta toisto avaimet anytime alla Asetukset → Toisto → Soitin.",
    customizeQuietSoundsWindow: "Mukauta Hiljainen Äänet Ikkuna",
    customizeScheduledDigestTime: "Mukauta Aikataulutettu Kooste Aika",
    dailyDeliveryTime: "Päivittäinen Toimitus Aika",
    dailyLimit: "Päivittäinen rajoita",
    dailyLimitDuration: "Päivittäinen rajoita kesto",
    dailyLimitSettingsSaved: "Päivittäinen rajoita asetukset tallennettu",
    dailyWatchLimit: "Päivittäinen Katso Rajoita",
    danmakuOpacity: "Danmaku Läpinäkyvyys",
    danmuQuickSelectFeature: "Danmu Nopea Valitse Ominaisuus",
    danmuSettings: "Danmu Asetukset",
    danmuToggleStatusChangesWillSync: "Danmu kytkin tila muutokset synkronoi asti kaikki videot päällä tämä laite",
    dataMonitoringControl: "Tiedot monitoring & hallitse",
    dataSavingMode: "Tiedot tallennetaan tila",
    dateOfBirth: "Päivämäärä Birth",
    dateOfBirthUpdated: "Päivämäärä birth päivitetty",
    day: "Päivä",
    defaultImageQuality: "Oletus Kuva Laatu",
    defaultKidsProfileRatingLimit: "Oletus Kids Profiili Arvio Rajoita",
    defaultPipSize: "Oletus PiP koko",
    defaultPlaybackSpeed: "Oletus Toistonopeus",
    defaultSettings: "Oletus asetukset",
    deleteAllDownloads: "Poista kaikki lataukset",
    deleteAllDownloads_2: "Poista Kaikki Lataukset?",
    deleteNote: "Poista merkitse muistiin",
    desc: "Kuvaus",
    describeWhatHappenedOrWhatYou: "Kuvaile mitä tapahtui tai mitä sinä ehdota...",
    details: "Tiedot",
    deuteranopiaGreenWeak: "Deuteranopia (Green-Heikko)",
    deviceLabel: "Laite merkitse",
    deviceNotificationSettings: "Laite Ilmoitus Asetukset",
    diagnosticSnapshotCopiedToClipboard: "Diagnostic snapshot kopioitu asti clipboard.",
    digest: "Kooste",
    digestGenerated: "Kooste luotu",
    digitalWellbeing: "Digitaalinen Wellbeing",
    directMessageReadReceipts: "Suora Viesti Lue Receipts",
    directMessageSmartFilter: "Suora Viesti Älykäs Suodata",
    disable: "Poista käytöstä",
    disableSoundsVibrations: "Poista käytöstä äänet & vibrations",
    disableTotp: "Poista käytöstä TOTP",
    disabled: "Pois käytöstä",
    dismiss: "Dismiss",
    dismissNotification: "Dismiss ilmoitus",
    display: "Näytä",
    displayAccessibilityControlsInThePlayer: "Näytä accessibility hallintanapit -ssa soitin",
    displayArea: "Näytä Alue",
    displayQuickMediaPlaybackStatusIn: "Näytä nopea media toisto tila -ssa ilmoitus palkki.",
    doNotDisturb: "Tee Ei Disturb",
    doNotRemind: "Tee Ei Muistuta",
    done: "Tehty",
    doubleClickThePipToAdjust: "Kaksinkertainen-napsauta PiP asti adjust sen koko",
    doubleTapToSeek: "Kaksinkertainen-napauta asti etsi",
    download: "Lataa",
    downloadHelp: "Lataa auta",
    downloadOverWiFiOnly: "Lataa yli Wi-Fi vain",
    downloadQuality: "Lataa laatu",
    downloadVideosToSdCard: "Lataa videot asti SD kortti",
    dynamicRangeSdrHdr: "Dynamic Alue (SDR / HDR)",
    editPlayer: "Muokkaa Soitin",
    editShortcuts: "Muokkaa shortcuts",
    eligibilityChecklist: "Eligibility Checklist",
    enableAppLockPinFirst: "Ota käyttöön Sovellus Lukitse Kiinnitä Ensimmäinen",
    enableBedtimeSchedule: "Ota käyttöön bedtime aikatauluta",
    enableBreakReminder: "Ota käyttöön rikko muistutus",
    enableClickableSubtitlesForFeedback: "Ota käyttöön clickable tekstitykset varten palaute",
    enableDailyLimit: "Ota käyttöön päivittäinen rajoita",
    enableDanmu: "Ota käyttöön Danmu",
    enableEnhancedSecurity: "Ota käyttöön Enhanced Tietoturva",
    enableGyroscopeRotation: "Ota käyttöön gyroscope rotation",
    enableHttpsPlayback: "Ota käyttöön HTTPS Toisto",
    enableKeywordFilter: "Ota käyttöön avainsana suodata",
    enableLiveDanmakuByDefault: "Ota käyttöön elä Danmaku tekijänä oletus",
    enableToMoveSubtitles: "Ota käyttöön asti siirrä tekstitykset",
    enableWebPush: "Ota käyttöön Verkko Työnnä",
    enabled: "Käytössä",
    endOfEpisode: "Lopeta jakso",
    endOfEps: "Lopeta Eps",
    endTime: "Lopeta Aika",
    endTimeHhMm: "Lopeta Aika (HH:MM)",
    enhancedStageWidthClarity: "Enhanced vaihe leveys & clarity",
    enterAppLockPin: "Syötä Sovellus Lukitse Kiinnitä",
    enterParentalAppLockPin: "Syötä Parental / Sovellus Lukitse Kiinnitä",
    enterYourAppLockPin: "Syötä sinun Sovellus Lukitse Kiinnitä...",
    episodes: "Jaksot",
    equalizerPreset: "Equalizer Preset",
    error: "Virhe",
    everyone: "Kaikki",
    exportJson: "Vie JSON",
    exportOpml: "Vie OPML",
    externalAutoPip: "Ulkoinen Automaattinen PiP",
    eyeProtectionMode: "Eye Suojaus Tila",
    failedProcessingAvatarImage: "Epäonnistui käsitellään avatar kuva.",
    failedSubmittingFeedback: "Epäonnistui submitting palaute.",
    failedToGenerateKurowrappedCard: "Epäonnistui luo KuroWrapped kortti.",
    failedToVerifyPin: "Epäonnistui vahvista Kiinnitä.",
    fast: "Nopea",
    favoriteCreators: "Suosikki Tekijät",
    feedbackCategory: "Palaute luokka",
    feedbackSavedAdminsCanReviewIt: "Palaute tallennettu! Admins voi arvioi se -ssa Ylläpitäjä Paneeli.",
    female: "Nainen",
    fill: "Täytä",
    filterHoldSuspiciousMessages: "Suodata & pidä suspicious viestit",
    filterBlockedUsers: "Suodata estetty käyttäjät",
    filterBlockedUsers_2: "Suodata estetty käyttäjät...",
    filterOpenSourceLicenses: "Suodata avaa-lähde licenses",
    filterPackages: "Suodata packages...",
    findAnswersToYourQuestionsAbout: "Löydä answers asti sinun kysymykset tietoa lataaminen videot",
    fineTuneSpeed01x80x: "Hyvä-viritä Nopeus (0.1x–8.0x)",
    fit: "Fit",
    focusedMidRangeDialogueClarity: "Focused mid-alue dialogue clarity",
    followed: "Seurattu",
    followedUsers: "Seurattu Käyttäjät",
    followingNotifications: "Seurataan ilmoitukset",
    fontSize: "Fontti Koko",
    forColorBlindness: "Varten väri-blindness",
    forConsistentSecurityPrivateVaultShares: "Varten consistent tietoturva, Yksityinen Holvi jaot sinun Sovellus Lukitse Kiinnitä — siellä on ei separate Kiinnitä. Ota käyttöön Sovellus Lukitse Kiinnitä -ssa Tili & Tietoturva Asetukset ennen avaaminen Holvi.",
    frameRateFps: "Kehys Arvioi (FPS)",
    free: "maksuton",
    full: "Täysi",
    fullShareTimestampQrEmbed: "Täysi Jaa, Aikaleima QR & Upota",
    gender: "Sukupuoli",
    generateDigestNow: "Luo Kooste Nyt",
    gotIt: "Got se",
    grayscale: "Grayscale",
    greenRedFilter: "Green/Punainen suodata",
    half: "Puoli",
    helpCenterFaq: "Ohjekeskus (UKK)",
    hideGuide: "Piilota \"?\" Opasta",
    hideFineTune01x80x: "Piilota Hyvä-viritä (0.1x–8.0x)",
    hidePlayerControls: "Piilota soitin hallintanapit",
    high: "Korkea",
    historyAutoDelete: "Historia Automaattinen-Poista",
    homepageAutoPlay: "Homepage Automaattinen-toista",
    horizontal: "Vaaka",
    ignore: "Ohita",
    imageWatermarkSettings: "Kuva watermark asetukset",
    importOpml: "Tuo OPML",
    inReview: "-ssa Arvioi",
    inAppMini: "-ssa-Sovellus Mini",
    inAppNotificationBanner: "-ssa-sovellus ilmoitus banneri",
    inAppTopBannerReminders: "-ssa-sovellus yläosa banneri muistutukset",
    inPlayerShortcutCheatSheet: "-ssa-Soitin Shortcut Cheat Sheet",
    incognitoActive: "Incognito aktiivinen",
    incognitoBrowsingMode: "Incognito Selaaminen Tila",
    incorrectAppLockPin: "Virheellinen Sovellus Lukitse Kiinnitä.",
    incorrectPinOrDoesNotMatch: "Virheellinen Kiinnitä tai tekee ei vastaa Sovellus Lukitse.",
    incorrectPin: "Virheellinen Kiinnitä.",
    informationCenter: "Tiedot Keskus",
    installKurotubeApp: "Asenna KuroTube Sovellus",
    interactionNotification: "Interaction Ilmoitus",
    interactionNotifications: "Interaction Ilmoitukset",
    internalAutoPip: "Internal Automaattinen PiP",
    invalidCode: "Virheellinen koodi",
    invalidDate: "Virheellinen päivämäärä",
    ipLocationDisplay: "IP Sijainti Näytä",
    issueDescription: "Ongelma Kuvaus",
    keepEnabled: "Pidä Käytössä",
    keepLikedVideosPrivate: "Pidä tykätyt videot yksityinen",
    keepSavedPlaylistsPrivate: "Pidä tallennettu soittolistat yksityinen",
    keepSubscriptionsPrivate: "Pidä tilaukset yksityinen",
    keyboardShortcuts: "Keyboard Shortcuts",
    kidsProfileWeeklyReport: "Kids Profiili Weekly Ilmoita",
    kurotubeRealStatsNoDemoData: "KuroTube • Todellinen Stats (Ei Demo Tiedot)",
    kurotubeCertification: "KuroTube Certification",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "KuroTube Certification confirms authentic tekijät, alkuperäinen kanavat, ja luotettu partners.",
    kurotubeLinkDetected: "KuroTube linkitä havaittu",
    kurotubeLocked: "KuroTube Lukittu",
    kurotubeViewer: "KuroTube Katsoja",
    language: "Kieli",
    large: "Suuri",
    largeSubtitles: "Suuri Tekstitykset",
    last7Days: "Viimeinen7päivät",
    layoutDensity: "Asettelu Density",
    legalHelpAppInfo: "Juridinen, Auta & Sovellus Tiedot",
    like: "Tykkää",
    likes: "Tykkäykset",
    listLoop: "Luettelo loop",
    liveChat: "Livekeskustelu",
    liveGiftStickerHighlights: "Elä lahja & tarra kohokohdat",
    liveSensorActive: "Elä Sensor Aktiivinen",
    liveWatchExpBonus: "Elä katso EXP bonus",
    loadingYourSavedPreferences: "Ladataan sinun tallennettu asetukset...",
    lock: "Lukitse",
    lockNow: "Lukitse Nyt",
    longPressToSpeedUp: "Pitkä paina asti nopeus ylös",
    loopPlayback: "Loop toisto",
    low: "Matala",
    male: "Male",
    manageNotificationDeliveryForEachSubscribed: "Hallitse ilmoitus toimitus varten jokainen tilattu kanava.",
    manageSubProfilesAccount: "Hallitse Sub-Profiilit & Tili",
    manualBedtimeModeTurnedOff: "Manual Bedtime Tila käännetty pois päältä",
    markerColor: "Marker väri:",
    masterSwitchForReceivingNotifications: "Mestari vaihda varten receiving ilmoitukset",
    maxAvatarSizeIs5Mb: "Enint. avatar koko on5MB.",
    medium: "Medium",
    mentions: "Maininnat",
    messageBlocklistKeywords: "Viesti Blocklist Avainsanat",
    messageReceptionSettings: "Viesti Reception Asetukset",
    min: "väh.",
    minDay: "väh./päivä",
    minutes: "minuuttia",
    minutes_2: "Minuuttia",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Mobiilidata käyttö muistutus",
    morePlaybackSettings: "Lisää toisto asetukset",
    motionAnimations: "Liike & Animations",
    motionActive: "Liike Aktiivinen",
    mutedPlaybackInFeedsOverWi: "Mykistetty toisto -ssa feeds yli Wi-Fi vain",
    never: "Ei koskaan",
    neverMind: "Ei koskaan Mind",
    newBadges: "Uusi merkit",
    newFollowers: "Uusi Seuraajat",
    newPasswordMin8Chars: "Uusi salasana (väh.8chars)",
    newVersionAvailable: "Uusi versio käytettävissä",
    nickname: "Nickname",
    nicknameMustBe224Characters: "Nickname täytyy olla2–24merkit.",
    nicknameSaved: "Nickname tallennettu",
    no: "Ei",
    noAdditionalPlaylistsAvailable: "Ei additional soittolistat käytettävissä.",
    noBlockedAccountsYet: "Ei estetty tilit vielä.",
    noKidsProfileConfiguredYetCreate: "Ei Kids profiili configured vielä. Luo Kids sub-profiili -ssa Profiili sivu asti valvo lapsi-tietty weekly ilmoitukset.",
    noLoop: "Ei loop",
    noMatchingSettingsFound: "Ei matching asetukset löytynyt.",
    noNotesOrBookmarksSavedYet: "Ei muistiinpanot tai kirjanmerkit tallennettu vielä.",
    noPlaylistsInsidePrivateVaultYet: "Ei soittolistat sisällä Yksityinen Holvi vielä.",
    noRealActivityYet: "Ei todellinen toiminta vielä",
    noValidWebvttSrtTimestampCues: "Ei kelvollinen WebVTT/SRT aikaleima cues löytynyt (muoto: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Ei videot sisällä Yksityinen Holvi vielä.",
    nonBinary: "Non-binary",
    normal: "Normaali",
    normalLessDataFasterLoading: "Normaali (Vähemmän tiedot, faster ladataan)",
    notInterested: "Ei Interested",
    notesMarkdown: "Muistiinpanot (Markdown)",
    notesBookmarks: "Muistiinpanot & Kirjanmerkit",
    notifications: "Ilmoitukset",
    notifyMeAboutActivityFromThe: "Ilmoita minua tietoa toiminta alkaen kanavat I'm tilattu asti",
    notifyMeAboutCommentsAndOther: "Ilmoita minua tietoa kommentit ja muu toiminta päällä minun kanava tai videot",
    notifyMeAboutRepliesLikesAnd: "Ilmoita minua tietoa vastaukset, tykkäykset, ja muu toiminta päällä minun kommentit, ja toiminta päällä minun julkaisut päällä muu kanavat",
    notifyMeOfNewProductUpdates: "Ilmoita minua uusi tuote päivitykset ja announcements",
    notifyMeOfPromotionalContentAnd: "Ilmoita minua promotional sisältö ja offerings, tykkää jäsenet-vain perks",
    notifyMeOfSuggestedPostsFor: "Ilmoita minua ehdotettu julkaisut varten minun kanava",
    notifyMeOfVideosIMight: "Ilmoita minua videot Minä saattaa tykkää perustuu päällä mitä Minä katso",
    notifyMeWhenIReceiveA: "Ilmoita minua kun Minä vastaanota uusi merkki",
    notifyMeWhenOthersMentionMy: "Ilmoita minua kun muut mainitse minun kanava",
    notifyMeWhenOthersShareRemix: "Ilmoita minua kun muut jaa, remix, tai vastaa asti minun sisältö päällä heidän kanavat",
    notifyMeWithRecommendedTrendsAnd: "Ilmoita minua kanssa suositellut trendit ja tavat asti luo",
    nowPlaying: "Nyt toistetaan",
    off: "Pois päältä",
    offerAQuickPromptToOpen: "Tarjoa nopea kehota asti avaa KuroTube video linkit havaittu -ssa sinun clipboard.",
    offlineStorage: "Offline Tallennustila",
    onAndroidThisActionLaunchesOs: "Päällä Android, tämä toiminta launches OS Sovellus Ilmoitus Asetukset suoraan. -ssa verkko selain, pyydä käyttöoikeus alla tai käytä sivusto asetukset.",
    onVaultItemsAreHiddenFrom: "Päällä: Holvi kohteet ovat piilotettu alkaen Etusivu, Hae, Historia, Soittolistat, Tekstitys Hakemisto & Miniplayer.",
    onceEnabledYourCommentsAndReplies: "Kerran käytössä, sinun kommentit ja vastaukset -ssa kommenttiosio näytä sinun IP sijainti",
    oneClickAntiHarassment: "Yksi-napsauta Anti-Harassment",
    ongoingSafeguarding: "Ongoing Safeguarding",
    onlyDownloadOverWiFiAnd: "Vain lataa yli Wi-Fi ja unrestricted mobiilidata",
    opacity: "Läpinäkyvyys",
    open: "Avaa",
    openCreatorStudio: "Avaa Tekijästudio",
    openKeyboardShortcuts: "Avaa Keyboard Shortcuts",
    openKidsWeeklyReportWellbeing: "Avaa Kids Weekly Ilmoita & Wellbeing",
    openPrivateVault: "Avaa Yksityinen Holvi",
    openStudyModeBilingualAudioSubs: "Avaa Opiskele Tila (Bilingual Ääni/Subs)",
    openSourceLicenses: "Avaa-Lähde Licenses",
    opensAMiniWindowWhenNavigating: "Opens mini ikkuna kun navigating asti muu -ssa-sovellus sivut asti jatka video toisto",
    opmlImported: "OPML imported",
    optOutOfPublicLeaderboards: "Opt ulkopuolelle julkinen leaderboards",
    originalBalancedAudioOutput: "Alkuperäinen balanced ääni tulosta",
    other: "Muu",
    otherNotifications: "Muu Ilmoitukset",
    otherSettings: "Muu Asetukset",
    otherSubscriptionScheduledReminders: "Muu tilaus/aikataulutettu muistutukset",
    othersReusingMyContent: "Muut reusing minun sisältö",
    parentalControlsKidsMode: "Parental Hallintanapit & Kids Tila",
    parentalPinProtectionIsEnabledEnter: "Parental Kiinnitä suojaus on käytössä. Syötä sinun Kiinnitä asti vähennä tai poista käytöstä aika rajat.",
    parentalPinRequirementDisabled: "Parental Kiinnitä requirement pois käytöstä.",
    passkeyAdded: "Pääsyavain lisätty",
    passkeyUnavailable: "Pääsyavain ei käytettävissä.",
    passkeyVerificationCancelled: "Pääsyavain verification peruutettu.",
    passkeys: "Pääsyavaimet",
    passwordChanged: "Salasana muutettu",
    pauseLocalWatchSearchHistoryWhile: "Keskeytä paikallinen katso & hakuhistoria kun selaaminen",
    performanceEngineDataExportImport: "Suorituskyky Engine & Tiedot Vie/Tuo",
    pictureInPicture: "Kuva--ssa-kuva",
    pictureInPicture_2: "Kuva--ssa-Kuva",
    pinProtectionKidsWeeklySummaryAnd: "Kiinnitä suojaus, Kids weekly yhteenveto, ja bedtime enforcement",
    pinToDisable: "Kiinnitä asti poista käytöstä",
    pinchToRotateOrZoom: "Pinch asti kierrä tai zoomaa",
    pipPlayback: "PiP Toisto",
    pipSubtitlesAudio: "PiP, tekstitykset, ääni",
    playPauseVideo: "Toista / Keskeytä video",
    playbackFeedback: "Toisto Palaute",
    playbackSettings: "Toisto Asetukset",
    playbackSpeed: "Toistonopeus",
    playerDanmaku: "Soitin & Danmaku",
    playerRemappableKeyboardShortcuts: "Soitin & Remappable Keyboard Shortcuts",
    playlistAddedToPrivateVault: "Soittolista lisätty asti Yksityinen Holvi.",
    playlistRemovedFromVault: "Soittolista poistettu alkaen Holvi.",
    playlists: "Soittolistat",
    pleaseEnterADetailedMessageMin: "Ole hyvä syötä detailed viesti (väh.8merkit).",
    pleaseEnterASubjectMin3: "Ole hyvä syötä aihe (väh.3merkit).",
    pleaseModifyNotificationSettingsForKurotube: "Ole hyvä muokkaa ilmoitus asetukset varten KuroTube -ssa sinun laite's Asetukset - Ilmoitukset",
    pleaseSelectAJpegPngOr: "Ole hyvä valitse JPEG, PNG, tai WebP kuva.",
    postSuggestions: "Julkaise ehdotukset",
    postsWillBeTranslatedIntoYour: "Julkaisut olla käännetty sisään sinun valittu kieli kun mahdollinen.",
    preCacheAppUpdatesAndOffline: "Pre-välimuisti sovellus päivitykset ja offline worker bundles vain päällä unmetered Wi-Fi.",
    predictiveFeedPrefetch: "Predictive Syötä Prefetch",
    preferAudioDescriptionTrack: "Suosi Ääni Kuvaus Seuraa",
    preferSdhCaptionsDeafHardOf: "Suosi SDH Tekstitykset (Deaf/Vaikea--Hearing)",
    pressAnytimeInTheVideoPlayer: "Paina \"?\" anytime -ssa videosoitin asti avaa kaikki shortcuts. Napsauta mikä tahansa row alla ja paina uusi avain asti remap (conflicts automaattisesti vaihda).",
    pressKey: "Paina avain...",
    privacyVault: "Tietosuoja & Holvi",
    privacyPolicy: "Tietosuojakäytäntö",
    privateMessageNotifications: "Yksityinen viesti ilmoitukset",
    privateVault: "Yksityinen Holvi",
    privateVaultIsTiedToYour: "Yksityinen Holvi on tied asti tilisi ja suojattu tekijänä sinun Sovellus Lukitse Kiinnitä.",
    privateVaultLocked: "Yksityinen Holvi lukittu.",
    productUpdates: "Tuote päivitykset",
    profileAvatar: "Profiili avatar",
    profileLinkCopied: "Profiili linkitä kopioitu",
    profilePhoto: "Profiili Kuva",
    profileQrCode: "Profiili QR Koodi",
    promotionalContentAndOfferings: "Promotional sisältö ja offerings",
    promotions: "Promotions",
    promptRemotePlaybackDevice: "Kehota Etä Toisto Laite",
    protanopiaRedWeak: "Protanopia (Punainen-Heikko)",
    protectAndHideYourSelectedVideos: "Suojaa ja piilota sinun valittu videot ja soittolistat",
    qrCodeProfile: "QR Koodi Profiili",
    queueFlaggedOrSpammyLiveChat: "Jonota liputettu tai spammy livekeskustelu viestit varten isännöi approval ennen he näy päällä striimaa",
    quickHideFromAllFeeds: "Nopea-Piilota alkaen Kaikki Feeds",
    quietHoursOn: "Hiljainen Tuntia: Päällä",
    reactionManagement: "Reaktio Hallinta",
    ready: "Valmis",
    realTimeActivityPulse1sInterval: "Todellinen-Aika Toiminta Pulse (1s Interval)",
    realTimeDeviceScreenSensors: "Todellinen-Aika Laite & Näyttö Sensors",
    receiveNotifications: "Vastaanota Ilmoitukset",
    receiveNotificationsForNewFollowers: "Vastaanota ilmoitukset varten uusi seuraajat?",
    recommendPotentiallyInterestingContent: "Suosittele potentially interesting sisältö",
    recommendationsForYou: "Suositukset sinulle",
    recommendedDownloads: "Suositellut lataukset",
    recommendedVideos: "Suositellut videot",
    recommendedWaysToCreate: "Suositellut tavat asti luo",
    redGreenFilter: "Punainen/Green suodata",
    reduceDownloadQuality: "Vähennä lataa laatu",
    reduceSmartDownloadsQuality: "Vähennä Älykäs lataukset laatu",
    reduceVideoQuality: "Vähennä videon laatu",
    refresh: "Päivitä",
    regenerateRecoveryCodes: "Regenerate Palautuskoodit",
    remappablePlayerShortcuts: "Remappable Soitin Shortcuts",
    rememberDanmuToggleStatus: "Muista danmu kytkin tila",
    rememberPrefsForChannel: "Muista Prefs varten Kanava",
    remindMeToTakeABreak: "Muistuta minua asti ota rikko",
    remindMeWhenItSTime: "Muistuta minua kun it's aika asti nuku",
    reminders: "Muistutukset",
    remindersBedtimeMode: "Muistutukset & Bedtime Tila",
    remove: "Poista",
    replies: "Vastaukset & @",
    report: "Ilmoita",
    reportCommunityAudioTrack: "Ilmoita yhteisö ääni seuraa",
    reportCommunitySubtitleTrack: "Ilmoita yhteisö tekstitys seuraa",
    reportThisCommunitySubtitle: "Ilmoita tämä yhteisö tekstitys",
    reportThisCommunityTrack: "Ilmoita tämä yhteisö seuraa",
    requestBrowserNotificationPermission: "Pyydä Selain Ilmoitus Käyttöoikeus",
    requireAppPinForTimeContent: "Vaadi Sovellus Kiinnitä varten aika/sisältö overrides",
    reset: "Nollaa",
    resolution: "Tarkkuus",
    restoreDefaultKeywords: "Palauta Oletus Avainsanat",
    revoke: "Revoke",
    revokeOthers: "Revoke Muut",
    rightBottomOfImage: "Oikea alaosa kuva",
    role: "Rooli",
    sample: "Näyte",
    save: "Tallenna",
    saveQr: "Tallenna QR",
    saved: "Tallennettu",
    saving: "Tallennetaan...",
    schedule: "Aikatauluta",
    scheduledDigest: "Aikataulutettu kooste",
    screen: "Näyttö",
    screenshotAttached: "Kuvakaappaus liitetty",
    screenshotMustBe5MbOr: "Kuvakaappaus täytyy olla5MB tai smaller.",
    screenshotQuickSharing: "Kuvakaappaus Nopea Jakaminen",
    scrollSpeed: "Scroll Nopeus",
    sdCard: "SD Kortti",
    sdCardStorageUsed: "SD kortti tallennustila käytetty",
    sdhTracksShouldIncludeSoundEffect: "SDH tracks pitäisi sisällytä ääni tehoste tunnisteet [tykkää tämä] tai kaiutin nimet (Nimeä:).",
    searchContentUpdateReminder: "Hae sisältö päivitä muistutus",
    searchSettings: "Hae asetukset",
    searchSettings_2: "Hae asetukset...",
    seconds: "sekuntia",
    secret: "Salaisuus",
    securityAlertsWarnYouAboutUnrecognized: "Tietoturva hälytykset varoitta sinä tietoa tunnistamaton logins, salasana muutokset, ja 2FA muutokset jopa kun Tee Ei Disturb on aktiivinen. Ovat sinä varma?",
    securityCenter: "Tietoturva Keskus",
    seeOriginal: "Näe Alkuperäinen",
    seekDuration: "Etsi kesto",
    selectFilter: "Valitse suodata",
    selectQualityForEveryVideo: "Valitse laatu varten jokainen video",
    selfServiceTools: "Self-Palvelu Työkalut",
    sendDanmu: "Lähetä danmu",
    sending: "Lähetetään...",
    sensorsWatch: "Sensors & Katso",
    sent: "Lähetetty",
    series: "Sarja",
    seriesUpdateReminders: "Sarja päivitä muistutukset",
    serviceNotifications: "Palvelu ilmoitukset",
    session: "Istunto",
    set: "Aseta",
    setAppLockPinInSettings: "Aseta Sovellus Lukitse Kiinnitä -ssa Asetukset",
    setHowLongYouCanScroll: "Aseta miten pitkä sinä voi scroll Shortsit video syötä jokainen päivä",
    setPin: "Aseta Kiinnitä",
    setUpTotp2fa: "Aseta Ylös TOTP 2FA",
    settings: "Asetukset",
    settingsCategories: "Asetukset luokat",
    settingsCategoryNotFound: "Asetukset Luokka Ei Löytynyt",
    sfxMasterVolume: "SFX Mestari Äänenvoimakkuus",
    share: "Jaa",
    shortBookmarkDescriptionOptional: "Lyhyt tallenna kirjanmerkki kuvaus (valinnainen)...",
    shortSummaryOfYourFeedback: "Lyhyt yhteenveto sinun palaute",
    shortTermProtection: "Lyhyt-ehto Suojaus",
    shortsFeedLimit: "Shortsit syötä rajoita",
    showAQuickShareBarAfter: "Näytä nopea jaa palkki jälkeen capturing -ssa-soitin video kehys.",
    showHighlightedChatNoticesWhenViewers: "Näytä korostettu keskustelu huomautukset kun katsojat saavuta KuroCoin lahja tai animoitu tarra milestones.",
    showSignLanguagePipOverlayWhen: "Näytä Kirjaudu Kieli PIP Overlay kun käytettävissä",
    signIn: "Kirjaudu sisään",
    signInRequired: "Kirjaudu sisään Pakollinen",
    signInToAccount: "Kirjaudu sisään asti Tili",
    signInToCustomizePerChannel: "Kirjaudu sisään asti mukauta per-kanava ilmoitus hälytykset.",
    signInToImportSubscriptionsOr: "Kirjaudu sisään asti tuo tilaukset tai soittolistat.",
    signInToManage2faPasskeys: "Kirjaudu sisään asti hallitse 2FA, pääsyavaimet, ja aktiivinen laite istunnot.",
    signInToManageLinkedIdentities: "Kirjaudu sisään asti hallitse linkitetty identities ja sub-profiilit.",
    signInToOpenPrivateVault: "Kirjaudu sisään asti avaa Yksityinen Holvi.",
    signLanguage: "Kirjaudu Kieli",
    signOut: "Kirjaudu ulos",
    signOutAccount: "Kirjaudu ulos tili",
    signedInKurotubeAccountInGood: "Kirjautunut--ssa KuroTube tili -ssa hyvä standing",
    singleEpisode: "Yksittäinen Jakso",
    singleColumnVideoAutoplay: "Yksittäinen-sarake Video Automaattinen toisto",
    singleTapDanmuToLikeOr: "Yksittäinen-napauta danmu asti tykkää tai ilmoita",
    sleepReminder: "Nuku Muistutus",
    sleepTimer: "Nuku Timer",
    sleepTimerEndedPlaybackPaused: "Nuku timer päättyi — toisto keskeytetty.",
    slow: "Hidas",
    small: "Pieni",
    smartDigestQuietHoursWebPush: "Älykäs Kooste, Hiljainen Tuntia & Verkko Työnnä",
    snooze10m: "Snooze 10m",
    social: "Sosiaalinen",
    someFeaturesMayNotDisplayOn: "Joitakin ominaisuudet toukokuu ei näytä päällä näyttö due asti eri video properties",
    source: "Lähde",
    speed: "Nopeus",
    spoilerGuard: "Juonipaljastus Suoja",
    startPlaybackWhenEnteringVideoDetails: "Aloita toisto kun syöttäminen video tiedot",
    startTime: "Aloita Aika",
    startTimeHhMm: "Aloita Aika (HH:MM)",
    stretch: "Venytä",
    subject: "Aihe",
    submit: "Lähetä",
    submitEncounteredPlaybackIssuesWeLl: "Lähetä encountered toisto ongelmat, we'll korjaa heitä ASAP meow~",
    subscriptionReservationNotifications: "Tilaus/reservation ilmoitukset",
    subscriptions: "Tilaukset",
    subscriptionsExportedAsOpml: "Tilaukset exported kuin OPML",
    subtitleAiDubbing: "Tekstitys & Tekoäly Dubbing",
    subtitleFeedbackMode: "Tekstitys Palaute Tila",
    subtitleRepositioning: "Tekstitys repositioning",
    subtitleSettings: "Tekstitys Asetukset",
    subtitles: "Tekstitykset",
    subtitlesSdhAccessibilityTracks: "Tekstitykset, SDH & Accessibility Tracks",
    suggestVideosIMightLikeTo: "Ehdota videot Minä saattaa tykkää asti katso päällä TV.",
    supporterRanksLevelBadges: "Supporter ranks & taso merkit",
    surfaceColor: "Pinta Väri",
    switchBetweenHalfFullScreenPlayer: "Vaihda välillä puoli/koko näyttö soitin kautta gyroscope",
    switchProfileVerifyIdentityOrManage: "Vaihda profiili, vahvista identiteetti, tai hallitse tili tila",
    takoMascotAnimations: "Tako Mascot Animations",
    tapDanmuToLikeCopyEtc: "Napauta danmu asti tykkää, kopioi, jne..",
    tapHereToManageNotificationSettings: "Napauta täällä asti hallitse ilmoitus asetukset varten jokainen tilattu kanava",
    tappingHomeButtonWhileWatchingContinues: "Tapping Etusivu painike kun katselu continues toisto -ssa miniature soitin päällä yläosa muu apps",
    termsOfService: "Käyttöehdot",
    textSizeScaling: "Teksti Koko Scaling",
    thatNicknameIsAlreadyTaken: "Tuo nickname on jo otettu.",
    themeStudioAa451: "Teema Studio (AA4.5:1Kontrasti Suoja)",
    timer: "Timer",
    today: "Tänään",
    todaySScreenWatchTime24: "Tänään's Näyttö & Katseluaika (24Tuntia)",
    toggleCaptions: "Kytkin Tekstitykset",
    toggleDanmaku: "Kytkin Danmaku",
    toggleDanmu: "Kytkin Danmu",
    toggleFullscreen: "Kytkin Koko näyttö",
    toggleMute: "Kytkin Mykistä",
    toggleTheaterMode: "Kytkin Theater Tila",
    top: "Yläosa",
    topSafeZones: "Yläosa turvallinen vyöhykkeet",
    topZones: "Yläosa Vyöhykkeet",
    totalWatchTimeReal: "Yhteensä Katseluaika (Todellinen)",
    totpCodeToDisable: "TOTP koodi asti poista käytöstä",
    totpDisabled: "TOTP pois käytöstä.",
    totpEnabled: "TOTP käytössä!",
    touchTargetSize: "Koske Kohdista Koko",
    translationSubtitles: "Käännös & Tekstitykset",
    triggersKuroMascotBreakSuggestionsDuring: "Triggers Kuro mascot rikko ehdotukset aikana continuous katselu",
    tritanopiaBlueWeak: "Tritanopia (Sininen-Heikko)",
    turnOff: "Käännä Pois päältä",
    turnOffAccountSecurityNotification: "Käännä pois päältä Tili Tietoturva Ilmoitus?",
    turnOffBedtimeModeNow: "Käännä Pois päältä Bedtime Tila Nyt",
    twoFingerDoubleTapToToggle: "Two-finger kaksinkertainen-napauta asti kytkin danmu",
    uiSoundEffectsKawaiiSfx: "UI Ääni Tehosteet (Kawaii SFX)",
    uidCopied: "UID kopioitu",
    ultraHd: "Ultra HD",
    unblock: "Poista esto",
    unblockAll: "Poista esto Kaikki",
    unfollowedUserMessageAlerts: "Unfollowed Käyttäjä Viesti Hälytykset",
    unlockWithPasskey: "Avaa lukitus kanssa Pääsyavain",
    unset: "Unset",
    untitledPlaylist: "Untitled Soittolista",
    updatePassword: "Päivitä Salasana",
    updateReadyReloadToApply: "Päivitä valmis — lataa uudelleen asti käytä!",
    updateRemindersForFollowedCreators: "Päivitä muistutukset varten seurattu tekijät",
    updates: "Päivitykset",
    uploadAJpegPngOrWebp: "Lataa JPEG, PNG, tai WebP kuva (enint.5MB). Sinä voi rajaa se ennen tallennetaan.",
    uploadOverWiFiOnly: "Lataa yli Wi-Fi vain",
    uploadServiceNotification: "Lataa Palvelu Ilmoitus",
    useJpegPngOrWebpScreenshot: "Käytä JPEG, PNG, tai WebP kuvakaappaus.",
    useSdCard: "Käytä SD kortti",
    used: "käytetty",
    usedForAgeRestrictedContentVerification: "Käytetty varten ikä-rajoitettu sisältö verification.",
    valueAddedServiceNotifications: "Arvo-lisätty palvelu ilmoitukset",
    vaultQuickHideEnabled: "Holvi Nopea-Piilota käytössä",
    vaultWillAutomaticallyRelockWhenYou: "Holvi automaattisesti relock kun sinä poistu tämä sivu tai vaihda apps.",
    verificationUnderReview: "Verification Alla Arvioi",
    verified: "Vahvistettu",
    verifiedCreatorAccount: "Vahvistettu Tekijä Tili",
    verify: "Vahvista",
    verifyParentalAppLockPin: "Vahvista Parental / Sovellus Lukitse Kiinnitä",
    verifying: "Vahvistetaan...",
    vertical: "Vertical",
    videoAddedToPrivateVault: "Video lisätty asti Yksityinen Holvi.",
    videoNotes: "Video Muistiinpanot",
    videoQualityOnMobileNetworks: "Videon laatu päällä mobiili networks",
    videoQualityOnWiFi: "Videon laatu päällä Wi-Fi",
    videoRemovedFromVault: "Video poistettu alkaen Holvi.",
    videoShareCode: "Video Jaa Koodi",
    videoSourceDisplaySupportCheck: "Video Lähde & Näytä Tuki Tarkista",
    videos: "videot",
    videos_2: "Videot",
    volumeNormalization: "Äänenvoimakkuus Normalization",
    warmLowFrequencyPunch: "Warm matala-taajuus punch",
    watch: "Katso",
    watchLater: "Katso myöhemmin",
    watchOnTv: "Katso päällä TV",
    watchOnTvAlerts: "Katso päällä TV Hälytykset",
    watchTimeStatistics: "Katseluaika statistics",
    watched: "Katsottu",
    watchedThisWeek: "Katsottu tämä viikko",
    watchedToday: "Katsottu tänään",
    watermarkLivePreview: "Watermark Elä Esikatselu",
    week: "Viikko",
    weeklyTotal: "Weekly yhteensä",
    whenAutoplayIsEnabledASuggested: "Kun automaattinen toisto on käytössä, ehdotettu video automaattisesti toista seuraava.",
    whenEnabledNoPushNotificationsWill: "Kun käytössä, ei työnnä-ilmoitukset olla vastaanotettu aikana Tee Ei Disturb tuntia",
    whenEnabledSuspectedHarassmentAndInappropriate: "Kun käytössä, suspected harassment ja inappropriate conversations olla automaattisesti estetty",
    whenEnabledWatermarksWillBeAdded: "Kun käytössä, watermarks olla lisätty asti kuvat julkaistu -ssa dynamics ja kommentit",
    whenEnabledYouWillReceivePush: "Kun käytössä, sinä vastaanota työnnä-ilmoitukset kun käyttäen sovellus",
    whetherToReceiveNotificationsForLikes: "Onko asti vastaanota ilmoitukset varten tykkäykset ja samankaltainen actions",
    whoCanPostComments: "Kuka voi julkaise kommentit",
    whoCanPostDanmu: "Kuka voi julkaise danmu",
    whoCanSendPrivateMessages: "Kuka voi lähetä yksityinen viestit",
    wiFiOnly: "Wi-Fi Vain",
    writeAShortBioOrAnime: "Kirjoita lyhyt esittely tai anime lainaus...",
    yes: "Kyllä",
    youAppearOfflineChangesAreSaved: "Sinä näy offline. Muutokset ovat tallennettu locally ja queued varten synkronoi kun sinä reconnect.",
    youAreOnTheLatestVersion: "Sinä ovat päällä uusin versio (v1.1.8+Vakaa.202611292200).",
    youHaveNotSubscribedToAny: "Sinä on ei tilattu asti mikä tahansa kanavat vielä.",
    youWillReceiveNotificationsForComments: "Sinä vastaanota ilmoitukset varten kommentit, danmu (bullet kommentti), jne.. alkaen nämä ihmiset",
    yourChannel: "Kanavasi",
    yourScheduledDailyDigestIsReady: "Sinun aikataulutettu päivittäinen kooste on valmis -ssa Ilmoitukset.",
    zoom: "Zoomaa",
    zoomToFillScreen: "Zoomaa asti täytä näyttö",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Toiminta vahvistettu!",
    audioEchoWarning: "Ääni Echo Varoitus",
    closeContributionModal: "Sulje contribution modal",
    closeFeedDialog: "Sulje syötä valintaikkuna",
    closeModal: "Sulje modal",
    closeOpmlImportModal: "Sulje OPML tuo modal",
    closeShareDialog: "Sulje jaa valintaikkuna",
    confirmKurotubeAction: "Vahvista KuroTube Toiminta",
    deleteDocument: "Poista asiakirja",
    deleteEmail: "Poista lähetä sähköpostia",
    deleteVocabulary: "Poista vocabulary",
    deviceStorageQuotaIsFullDelete: "Laite tallennustila quota on täysi. Poista paikallinen videot tai vanha lataukset ja yritä uudelleen.",
    dialog: "Valintaikkuna",
    documentDeleted: "Asiakirja poistettu",
    emailDeleted: "Lähetä sähköpostia poistettu",
    externalLinkWarning: "Ulkoinen Linkitä Varoitus",
    failedToRemoveVideo: "Epäonnistui poista video.",
    highlightVoteRemoved: "Korosta äänestä poistettu.",
    noteDeleted: "Merkitse muistiin poistettu",
    openDemoModal: "Avaa Demo Modal",
    overlaysModalDrawerToastSystem: "Overlays, Modal, Drawer & Toast Järjestelmä:",
    passkeyRegistrationWasCancelledOrFailed: "Pääsyavain rekisteröityminen oli peruutettu tai epäonnistui.",
    removeFromPlaylist: "Poista alkaen soittolista",
    removedFromSaved: "Poistettu alkaen tallennettu",
    signInToCancelATime: "Kirjaudu sisään asti peruuta aika kapseli.",
    signInToDeleteClips: "Kirjaudu sisään asti poista leikkeet.",
    signInToDeleteComments: "Kirjaudu sisään asti poista kommentit.",
    signInToRemoveYourVote: "Kirjaudu sisään asti poista sinun äänestä.",
    takoAlwaysMakesSureDialogsLook: "Tako aina tekee varma dialogs katso puhdista päällä mobiili ja tablet laitteet!",
    takoNoticedAnUnexpectedIssueLoading: "Tako huomattu unexpected ongelma ladataan tämä näytä. Käytä actions alla asti palauta.",
    thisIsAKurotubeModalDialog: "Tämä on KuroTube modal valintaikkuna kanssa smooth60FPSspring animaatio, scroll locking, ja consistent painike asettelu.",
    videoRemovedFromPlaylist: "Video poistettu alkaen soittolista.",
    vocabularyDeleted: "Vocabulary poistettu.",
    warningQualityLoweredDueToNetwork: "Varoitus: Laatu lowered due asti verkko!",
    youDoNotHavePermissionTo: "Sinä tee ei on käyttöoikeus asti peruuta tämä aika kapseli.",
    youDoNotHavePermissionTo_2: "Sinä tee ei on käyttöoikeus asti poista tämä kommentti.",
  },
  notifications: {
    simulate: "+ Simulate",
    allNotificationsCleared: "Kaikki ilmoitukset cleared",
    allNotificationsMarkedAsRead: "Kaikki ilmoitukset merkitty kuin lue",
    allWatchActivityAndCreatorUpdates: "Kaikki katso toiminta ja tekijä päivitykset näy täällä.",
    browserNotificationPermissionIsDeniedEnable: "Selain ilmoitus käyttöoikeus on evätty. Ota käyttöön se -ssa sinun selain sivusto asetukset.",
    building: "Building...",
    bundleIntoDigest: "Bundle sisään Kooste",
    clearAll: "Tyhjennä Kaikki",
    clearNotifications: "Tyhjennä ilmoitukset",
    clearSearch: "Tyhjennä Hae",
    digestIsCurrentlyPausedOrSnoozed: "Kooste on tällä hetkellä keskeytetty tai snoozed.",
    digestSnoozedFor2Hours: "Kooste snoozed varten2tuntia.",
    hideThisNotification: "Piilota tämä ilmoitus",
    items: "kohteet",
    justNow: "Juuri nyt",
    loadingMoreNotifications: "Ladataan lisää ilmoitukset...",
    localNotificationPermissionIsAvailableBut: "Paikallinen ilmoitus käyttöoikeus on käytettävissä, mutta VAPID / FCM tausta työnnä on ei configured -ssa tämä paikallinen runtime — etä tausta työnnä kun suljettu vaatii palvelin deployment.",
    markAllAsRead: "Merkitse kaikki kuin lue",
    markAsUnread: "Merkitse kuin lukematon",
    moveToDigest: "Siirrä asti Kooste",
    muteChannel: "Mykistä Kanava",
    newText: "uusi",
    newEpisodes: "uusi jaksot",
    newNotificationReceived: "Uusi ilmoitus vastaanotettu!",
    newVideos: "uudet videot",
    noMatchingResults: "Ei matching tulokset",
    noUnreadNotifications: "Ei lukematon ilmoitukset",
    notificationHidden: "Ilmoitus piilotettu",
    notificationOptions: "Ilmoitus Vaihtoehdot",
    notificationRemoved: "Ilmoitus poistettu",
    notificationSettings: "Ilmoitus asetukset",
    notificationsCleared: "Ilmoitukset cleared",
    openFull: "Avaa Täysi →",
    optionsMenu: "Vaihtoehdot Valikko",
    priority: "Priority",
    priority_2: "Priority:",
    quietHoursActive: "Hiljainen Tuntia Aktiivinen",
    quietHoursFormatMustBeHh: "Hiljainen tuntia muoto täytyy olla HH:mm (00:00-23:59).",
    readAll: "Lue Kaikki",
    removeChannelPriority: "Poista Kanava Priority",
    removePriority: "Poista Priority",
    searchNotifications: "Hae Ilmoitukset",
    searchNotifications_2: "Hae ilmoitukset...",
    signInToSaveChannelRules: "Kirjaudu sisään asti tallenna kanava säännöt.",
    signInToYourAccountTo: "Kirjaudu sisään asti tilisi asti tallenna ilmoitusasetukset.",
    simulateIncomingNotification: "Simulate saapuva ilmoitus",
    smartDigest: "Älykäs Kooste",
    snooze2h: "Snooze 2h",
    tapToCollapse: "Napauta asti collapse",
    thisBrowserAndroidWebviewDoesNot: "Tämä selain / Android WebView tekee ei tuki Verkko Ilmoitus Rajapinta. Hälytykset edelleen olla toimitettu asti sinun -ssa-sovellus ilmoitukset.",
    unread: "Lukematon",
    viewAllNotifications: "Näytä Kaikki ilmoitukset",
    watchNow: "Katso Nyt",
    webPushIsReadyToReceive: "Verkko Työnnä on valmis asti vastaanota ilmoitukset kun permitted.",
  },
  states: {
    aBExperimentNotFound: "/B experiment ei löytynyt.",
    aBVariantNotFound: "/B variant ei löytynyt.",
    clipNotFoundOrHiddenBy: "Leike ei löytynyt tai piilotettu tekijänä valvonta.",
    commentOrPhotoCannotBeEmpty: "Kommentti tai kuva ei voida olla tyhjä.",
    componentFailedToLoad: "Komponentti epäonnistui lataa",
    danmakuTextCannotBeEmpty: "Danmaku teksti ei voida olla tyhjä.",
    deviceIsStillOfflineCheckWi: "Laite on edelleen offline. Tarkista Wi-Fi tai lentotila.",
    duetRecordingFileIsEmptyOr: "Duet tallennus tiedosto on tyhjä tai on ei ollut tallennettu vielä.",
    emptyFile0BytesPleaseChoose: "Tyhjä tiedosto (0bytes). Ole hyvä valitse kelvollinen video tiedosto.",
    failedToChangeRole: "Epäonnistui muuta rooli",
    failedToCopyJson: "Epäonnistui kopioi JSON",
    failedToDownloadFeed: "Epäonnistui lataa syötä.",
    failedToExportData: "Epäonnistui vie tiedot:",
    failedToJoinVoiceChat: "Epäonnistui liity ääni keskustelu.",
    failedToLoadBundledDemoVideo: "Epäonnistui lataa bundled demo video asset",
    failedToLoadImageForCompression: "Epäonnistui lataa kuva varten compression",
    failedToLoadVideoSegment: "Epäonnistui lataa video segment!",
    failedToLoadXmlFeed: "Epäonnistui lataa XML syötä.",
    failedToOpenMicrophone: "Epäonnistui avaa mikrofoni.",
    failedToPublishReactionDuet: "Epäonnistui julkaise Reaktio Duet.",
    failedToReadOpmlFile: "Epäonnistui lue OPML tiedosto.",
    failedToRecordCardReview: "Epäonnistui tallenna kortti arvioi.",
    failedToRunOpmlImport: "Epäonnistui suorita OPML tuo.",
    failedToSubmitContribution: "Epäonnistui lähetä contribution.",
    failedToSubmitHighlightVote: "Epäonnistui lähetä korosta äänestä.",
    failedToSubmitReportPleaseSign: "Epäonnistui lähetä ilmoita. Ole hyvä kirjaudu sisään ensimmäinen.",
    failedToSubmitSuggestion: "Epäonnistui lähetä ehdotus.",
    failedToUpdatePlaylist: "Epäonnistui päivitä soittolista",
    failedToVote: "Epäonnistui äänestä.",
    inboxEmpty: "Inbox Tyhjä",
    inputWithError: "Syöte kanssa Virhe",
    interactiveEventNotFoundForThis: "Interactive tapahtuma ei löytynyt varten tämä video.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube on engineered kanssa60FPSsuorituskyky, Virhe Boundary isolation, multi-kieli tuki, ja responsive layouts poikki phones, tablets, desktops, ja ultrawide näytöt.",
    loadingOembed: "Ladataan oEmbed...",
    loadingPlaylists: "Ladataan soittolistat...",
    loadingTopicPosts: "Ladataan aihe julkaisut...",
    loadingXmlFeed: "Ladataan XML syötä...",
    loadingYourStudyDeck: "Ladataan sinun opiskele deck...",
    loading: "Ladataan...",
    noCommunityMarkerSuggestionsForThis: "Ei yhteisö marker ehdotukset varten tämä video vielä.",
    noMomentClipsForThisEpisode: "Ei hetki leikkeet varten tämä jakso vielä",
    noNotesOrBookmarksYet: "Ei muistiinpanot tai kirjanmerkit vielä",
    noPasskeysRegisteredOnThisAccount: "Ei Pääsyavaimet rekisteröity päällä tämä tili vielä.",
    noPublicItemsAvailableForThis: "Ei julkinen kohteet käytettävissä varten tämä syötä vielä.",
    noSavedPlaylistsYetCreateYour: "Ei tallennettu soittolistat vielä. Luo sinun ensimmäinen soittolista alla.",
    noSavedVocabularyYet: "Ei Tallennettu Vocabulary Vielä",
    noVideosFromFollowedChannelsYet: "Ei Videot alkaen Seurattu Kanavat Vielä",
    noVideosInDatabaseYet: "Ei Videot -ssa Database Vielä",
    noteContentOrBookmarkLabelCannot: "Merkitse muistiin sisältö tai tallenna kirjanmerkki merkitse ei voida olla tyhjä.",
    offlineModeNoInternetConnectionShowing: "Offline-tila — Ei internet-yhteys. Näytetään tallennettu paikallinen tiedot.",
    originalSourceVideoNotFound: "Alkuperäinen lähde video ei löytynyt.",
    playlistNameCannotBeEmpty: "Soittolista nimeä ei voida olla tyhjä.",
    playlistNotFound: "Soittolista ei löytynyt.",
    schemaValidationFailed: "Schema vahvistus epäonnistui",
    sourceVideoNotFound: "Lähde video ei löytynyt.",
    studyCardNotFound: "Opiskele kortti ei löytynyt.",
    suggestionNotFound: "Ehdotus ei löytynyt.",
    thisPlaylistHasNoVideosYet: "Tämä soittolista on ei videot vielä.",
    timeCapsuleCommentCannotBeEmpty: "Aika kapseli kommentti ei voida olla tyhjä.",
    timeCapsuleNotFound: "Aika kapseli ei löytynyt.",
    uploadingContribution: "Ladataan contribution...",
    useVideoOptionsToDownloadOffline: "Käytä video vaihtoehdot asti lataa offline.",
    userSessionNotFound: "Käyttäjä istunto ei löytynyt.",
    vocabularyEntryNotFound: "Vocabulary merkintä ei löytynyt.",
    wordOrPhraseCannotBeEmpty: "Sana tai lause ei voida olla tyhjä.",
  },
  player: {
    follow: "+ Seuraa",
    msg_1DayAgo: "1päivä sitten",
    about: "Tietoa",
    active: "aktiivinen",
    adaptsToVideoSourceResolutionScreen: "Adapts asti video lähde tarkkuus & näyttö",
    advanceLyrics025Seconds: "Edisty lyrics0.25sekuntia",
    audioDubbingTrack: "Ääni Dubbing Seuraa",
    audioModeActive: "Ääni Tila Aktiivinen",
    audioTrackChanged: "Ääni seuraa muutettu.",
    authenticationRequired: "Authentication pakollinen.",
    backToHome: "Takaisin etusivulle",
    backToMenu: "Takaisin asti valikko",
    backgroundPlay: "Tausta toista",
    backgroundPlayDisabled: "Tausta toista pois käytöstä",
    backgroundPlayEnabled: "Tausta toista käytössä",
    beTheFirstToComment: "Olla ensimmäinen asti kommentti!",
    beTheFirstToSuggest: "Olla ensimmäinen asti ehdota",
    bedtimeModeActiveAutoplayPaused: "Bedtime tila aktiivinen — automaattinen toisto keskeytetty.",
    best560SecondHighlightMomentsStraight: "Paras5–60toinen korosta moments straight alkaen natiivi soitin",
    bookmarkSaved: "Tallenna kirjanmerkki tallennettu!",
    brightness: "Kirkkaus",
    browserWirelessDisplayPickerAvailable: "Selain wireless näytä picker käytettävissä.",
    bufferingVideo: "Buffering video",
    by: "tekijänä",
    canvasStreamIsNotSupportedOn: "Canvas striimaa on ei tuettu päällä tämä laite.",
    captionFileIsInvalidAndCould: "Tekstitys tiedosto on virheellinen ja voisi ei olla täysin parsed.",
    cardTitleEGCharacterName: "Kortti otsikoi (e.g. Hahmo nimeä, OST otsikoi...)",
    castTargetPromptCompleted: "Cast kohdista kehota valmis.",
    cellularNetworkDetectedChoosePlaybackQuality: "Cellular verkko havaittu — valitse toiston laatu.",
    character: "Hahmo",
    checkingAudioDubbingTracks: "Checking ääni dubbing tracks...",
    clearScreen: "Tyhjennä Näyttö",
    clearSearch: "Tyhjennä hae",
    clearXRaySearch: "Tyhjennä X-Säde hae",
    clipContainsSpoilers: "Leike Sisältää Spoilers",
    clipDeleted: "Leike poistettu.",
    clipLinkCopiedToClipboard: "Leike linkitä kopioitu asti clipboard!",
    clip: "Leike:",
    clippedBy: "Clipped tekijänä",
    closeCard: "Sulje kortti",
    closeComments: "Sulje kommentit",
    closeDescription: "Sulje kuvaus",
    closeDetails: "Sulje tiedot",
    closeEndScreen: "Sulje Lopeta Näyttö",
    closeFeedback: "Sulje palaute",
    closeLyricsPanel: "Sulje lyrics paneeli",
    closeMenu: "Sulje valikko",
    closeMiniplayer: "Sulje miniplayer",
    closeSignLanguageWindow: "Sulje kirjaudu kieli ikkuna",
    closeXRay: "Sulje X-Säde",
    commentDeleted: "Kommentti poistettu",
    commentPosted: "Kommentti julkaistu!",
    commentReported: "Kommentti ilmoitettu",
    communityClips: "Yhteisö Leikkeet",
    communityTrackContributors: "Yhteisö Seuraa Contributors",
    containsSpoiler: "Sisältää Juonipaljastus",
    containsSpoilers: "Sisältää Spoilers",
    contributionsHub: "Contributions Hub →",
    copyFailed: "Kopioi epäonnistui",
    createShortNow: "Luo Lyhyt Nyt",
    creatorAuthenticationRequired: "Tekijä authentication pakollinen.",
    creatorsCanUploadLrcEnhancedLrc: "Tekijät voi lataa.LRC, Enhanced LRC (<mm:ss.xx>), tai.VTT tiedostot kautta Studio Seuraa Hallinnoija.",
    dailyShortsLimitReached: "Päivittäinen Shortsit Rajoita Saavutettu",
    danmakuIsDisabledByTheCreator: "Danmaku on pois käytöstä tekijänä tekijä.",
    danmuColor: "Danmu Väri:",
    danmuCopied: "Danmu kopioitu",
    danmuDisabled: "Danmu Pois käytöstä",
    danmuLiked: "Danmu tykätty",
    danmuPosted: "Danmu julkaistu!",
    danmuReported: "Danmu ilmoitettu",
    danmuSent: "Danmu lähetetty!",
    danmuUnliked: "Danmu unliked",
    defaultView: "Oletus Näytä",
    delayLyrics025Seconds: "Viivytä lyrics0.25sekuntia",
    describeTypoTranslationFixOrTiming: "Kuvaile typo, käännös korjaa, tai ajoitus offset...",
    describeYourFeedbackOrIssue: "Kuvaile sinun palaute tai ongelma...",
    dislike: "En tykkää",
    dismissReminder: "Dismiss muistutus",
    donTRecommendThisChannel: "Don't suosittele tämä kanava",
    downloadBlockedWiFiOnlyDownload: "Lataa estetty: Wi-Fi-vain lataa käytäntö on aktiivinen päällä cellular.",
    editedApprovedByOwner: "Muokattu & hyväksytty tekijänä omistaja.",
    embedUnavailable: "Upota Ei käytettävissä",
    embeddingIsNotAllowedForThis: "Embedding on ei sallittu varten tämä video.",
    endS: "Lopeta (s)",
    endSeconds: "Lopeta (sekuntia)",
    endScreenRecommendations: "Lopeta Näyttö Suositukset",
    endTimeMustBeGreaterThan: "Lopeta aika täytyy olla greater kuin aloita aika.",
    enterParentalPin: "Syötä Parental Kiinnitä",
    errorLoadingMedia: "Virhe ladataan media.",
    exitFullscreen: "Poistu koko näyttö",
    exitFullscreenKaraokeView: "Poistu koko näyttö karaoke näytä",
    expandPlayer: "Laajenna soitin",
    factDescriptionOrContextForThis: "Tosiasia kuvaus tai context varten tämä aikaleima...",
    failedSendingFeedback: "Epäonnistui lähetetään palaute",
    failedToCancelTimeCapsule: "Epäonnistui peruuta aika kapseli.",
    failedToCaptureVideoFrame: "Epäonnistui tallenna video kehys.",
    failedToCreateScreenshotImageFile: "Epäonnistui luo kuvakaappaus kuva tiedosto.",
    failedToDeleteClip: "Epäonnistui poista leike.",
    failedToLoadEmbedPlayer: "Epäonnistui lataa upota soitin.",
    failedToLoadLyricsFile: "Epäonnistui lataa lyrics tiedosto.",
    failedToLoadLyricsTrack: "Epäonnistui lataa lyrics seuraa.",
    failedToLoadShortVideo: "Epäonnistui lataa Lyhyt video",
    failedToPostComment: "Epäonnistui julkaise kommentti",
    failedToRecordVideoLoop: "Epäonnistui tallenna video loop.",
    failedToRestartInteractiveStoryPath: "Epäonnistui käynnistä uudelleen interactive tarina polku.",
    failedToSaveNote: "Epäonnistui tallenna merkitse muistiin.",
    failedToSaveOffline: "Epäonnistui tallenna offline",
    failedToScheduleTimeCapsule: "Epäonnistui aikatauluta aika kapseli.",
    failedToSendXRaySuggestion: "Epäonnistui lähetä X-Säde ehdotus.",
    failedToUpdateTimeCapsule: "Epäonnistui päivitä aika kapseli.",
    featuredClip: "Suositellut Leike",
    follow_2: "Seuraa",
    followYourFavoriteCreatorsSoTheir: "Seuraa sinun suosikki tekijät joten heidän lyhyet videot näy -ssa tämä välilehti.",
    followers: "Seuraajat",
    following: "Seurataan",
    frameSavedToDevice: "Kehys tallennettu asti laite.",
    fullscreen: "Koko näyttö",
    fullscreenKaraokeMode: "Koko näyttö karaoke tila",
    fullscreenKaraokeMode_2: "Koko näyttö Karaoke Tila",
    hiddenFromRecommendations: "Piilotettu alkaen suositukset",
    highlights: "Kohokohdat",
    highlightsReelFinishedPlaying: "Kohokohdat Reel valmis toistetaan.",
    includeActiveSubtitleOverlay: "Sisällytä aktiivinen tekstitys overlay",
    instrumentalMode: "Instrumental Tila",
    instrumentalUnavailable: "Instrumental Ei käytettävissä",
    invalidCaptionFile: "Virheellinen tekstitys tiedosto:",
    invalidVideoId: "Virheellinen video Tunnus.",
    invalidXRayCardCategory: "Virheellinen X-Säde kortti luokka.",
    invalidXRayCardImageUrl: "Virheellinen X-Säde kortti kuva URL-osoite.",
    jumpTo: "Hyppää asti",
    kurotubeClip: "KuroTube Leike",
    likeClip: "Tykkää leike",
    likeShort: "Tykkää Lyhyt",
    linkCopiedToClipboard: "Linkitä kopioitu asti clipboard",
    linkMustBeAValidHttp: "Linkitä täytyy olla kelvollinen http(s) URL-osoite tai internal reitti (/katso/...).",
    loadingAndParsingLyrics: "Ladataan ja parsing lyrics...",
    loadingKurotubeEmbedPlayer: "Ladataan KuroTube upota soitin...",
    loadingKurotubeShorts916: "Ladataan KuroTube Shortsit9:16...",
    loadingSubtitleLanguages: "Ladataan tekstitys kielet...",
    loadingVideo: "Ladataan video...",
    locationSetting: "Sijainti / Asettaminen",
    lockScreen: "Lukitse näyttö",
    lockedTapLock: "Lukittu • Napauta lukitse",
    loopMax5s: "Loop (Enint. 5s)",
    loopDuration: "Loop Kesto",
    loopThisLine: "Loop Tämä Line:",
    lyrics: "Lyrics",
    lyricsFileContentIsEmptyOr: "Lyrics tiedosto sisältö on tyhjä tai unreadable.",
    lyricsFormatWarnings: "Lyrics Muoto Varoitukset",
    manageTimeSettings: "Hallitse Aika Asetukset",
    markDanmuAsSpoiler: "Merkitse Danmu kuin Juonipaljastus",
    markdownNoteSaved: "Markdown merkitse muistiin tallennettu!",
    markedAsNotInterested: "Merkitty kuin Ei Interested",
    mediarecorderRecordingIsNotSupportedOn: "MediaRecorder tallennus on ei tuettu päällä tämä selain.",
    minimizeToMiniplayer: "Minimize asti Miniplayer",
    musicOst: "Musiikki / OST",
    newText: "Uusi",
    nextEpisode: "Seuraava jakso",
    noCastDevicesFoundOnCurrent: "Ei Cast laitteet löytynyt päällä nykyinen verkko.",
    noClipsPublishedYet: "Ei leikkeet julkaistu vielä",
    noInstrumentalAudioTrackProvidedBy: "Ei instrumental ääni seuraa toimitettu tekijänä tekijä.",
    noLiveShortsRightNow: "Ei Elä Shortsit Oikea Nyt",
    noLyricsTrackYet: "Ei lyrics seuraa vielä",
    noMessagesInTheWaitingRoom: "Ei viestit -ssa odotetaan huone vielä. Sano hei asti tekijä ja muu katsojat!",
    noNativeCastReceiverAvailableIn: "Ei natiivi Cast receiver käytettävissä -ssa tämä WebView.",
    noShortsFromFollowedChannelsYet: "Ei Shortsit alkaen Seurattu Kanavat Vielä",
    noSyncedLyricsHaveBeenAdded: "Ei synkronoitu lyrics on ollut lisätty asti tämä video vielä.",
    noValidTimestampedLyricLinesFound: "Ei kelvollinen timestamped lyric lines löytynyt -ssa tämä seuraa.",
    noXRayCardsMatchYour: "Ei X-Säde kortit vastaa sinun suodata.",
    notInterested: "Ei interested",
    noteTheCreatorHasNotUploaded: "Merkitse muistiin: tekijä on ei ladattu dedicated instrumental ääni seuraa varten tämä video vielä.",
    nowShowing: "Nyt Näytetään",
    onlyTheVideoOwnerCanEdit: "Vain video omistaja voi muokkaa virallinen X-Säde kortit.",
    onlyTheVideoOwnerCanModerate: "Vain video omistaja voi moderate X-Säde kortti ehdotukset.",
    openAnyVideoAndPressThe: "Avaa mikä tahansa video ja paina Leike painike -ssa soitin asti leikkaa5–60toinen segment.",
    openSourceVideo: "Avaa Lähde Video",
    original: "Alkuperäinen",
    originalAudio: "Alkuperäinen ääni",
    originalAudio_2: "Alkuperäinen Ääni",
    originalBy: "Alkuperäinen tekijänä",
    originalVideo: "Alkuperäinen Video",
    originalVideoResolutionStream: "Alkuperäinen video tarkkuus striimaa",
    ownerDisabledCapturesForThisVideo: "Omistaja pois käytöstä captures varten tämä video.",
    pauseVideo: "Keskeytä video",
    pictureInPictureIsDisabledIn: "Kuva--ssa-Kuva on pois käytöstä -ssa Toisto Asetukset.",
    pictureInPictureUnavailable: "Kuva--ssa-Kuva ei käytettävissä",
    playClipSegment: "Toista Leike Segment",
    playShort: "Toista Lyhyt",
    playVideo: "Toista video",
    playbackEnded: "Toisto päättyi.",
    playbackFeedbackSubmitted: "Toisto palaute lähetetty!",
    playbackPosition: "Toisto sijainti",
    playerSettings: "Soitin asetukset",
    playingVideo: "Toistetaan video.",
    position: "Sijainti",
    premiereLive: "Ensi-ilta Elä",
    premiereWaitingRoom: "Ensi-ilta Odotetaan Huone",
    preparingMedia: "Preparing media...",
    quickShare: "Nopea Jaa",
    readyToScanForRemotePlayback: "Valmis asti skannaa varten Etä Toisto / ulkoinen näytä.",
    recordedLoopOutputIsEmptyEnsure: "Tallennettu loop tulosta on tyhjä. Varmista video on toistetaan ja tukee CORS.",
    reference: "Viite",
    rejectedByVideoOwner: "Hylätty tekijänä video omistaja.",
    releaseToMinimize: "Julkaise asti Minimize",
    resetLyricsOffset: "Nollaa lyrics offset",
    resizeSignLanguageWindow: "Resize kirjaudu kieli ikkuna",
    restart: "Käynnistä uudelleen",
    retakeFrame: "Retake Kehys",
    revealClip: "Paljasta Leike",
    revealVideo: "Paljasta Video",
    sceneXRay: "Scene X-Säde",
    scheduledPremiere: "Aikataulutettu ensi-ilta:",
    screenLockedTapLockToUnlock: "Näyttö lukittu. Napauta lukitse asti avaa lukitus.",
    screenshotFrame: "Kuvakaappaus kehys",
    screenshotQuickSharingIsActive: "Kuvakaappaus Nopea Jakaminen on aktiivinen",
    searchCharactersVoiceActorsMusicOr: "Hae merkit, ääni actors, musiikki, tai trivia...",
    searchClipTitleSourceVideoOr: "Hae leike otsikoi, lähde video, tai tekijä...",
    searchClips: "Hae leikkeet",
    searchShorts: "Hae Shortsit",
    searchTitleCreatorOrTag: "Hae otsikoi, tekijä, tai #tunniste...",
    segments: "Segments",
    selectAudioTrack: "Valitse Ääni Seuraa",
    selectLyricsTrack: "Valitse lyrics seuraa",
    selectSubtitles: "Valitse Tekstitykset",
    send: "Lähetä",
    sendComment: "Lähetä kommentti",
    sendFeedback: "Lähetä palaute",
    sendShortsFeedback: "Lähetä Shortsit Palaute",
    sent: "Lähetetty!",
    settingsMenu: "Asetukset valikko",
    shareClip: "Jaa leike",
    shortDescription: "Lyhyt Kuvaus",
    shortNotFound: "Lyhyt Ei Löytynyt",
    shortSubtitleOptionalEGCv: "Lyhyt tekstitys (valinnainen, e.g. CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Lyhyt X-Säde kortti kuvaus on pakollinen.",
    shortsOptions: "Shortsit vaihtoehdot",
    shortsVideoOptions: "Shortsit Video Vaihtoehdot",
    showAllShorts: "Näytä Kaikki Shortsit",
    showScreenUi: "Näytä Näyttö UI",
    showShort: "Näytä Lyhyt",
    showUi: "Näytä UI",
    sign: "Kirjaudu",
    signInToBlock: "Kirjaudu sisään asti estä",
    signInToFollow: "Kirjaudu sisään asti seuraa",
    signInToLikeClips: "Kirjaudu sisään asti tykkää leikkeet.",
    signInToReact: "Kirjaudu sisään asti reagoi",
    signInToReport: "Kirjaudu sisään asti ilmoita",
    signInToSaveStoryChoices: "Kirjaudu sisään asti tallenna tarina valinnat.",
    signInToSendPremiereChat: "Kirjaudu sisään asti lähetä Ensi-ilta keskustelu.",
    signInWithAnActiveAccount: "Kirjaudu sisään kanssa aktiivinen tili asti hallitse X-Säde kortit.",
    signInWithAnActiveAccount_2: "Kirjaudu sisään kanssa aktiivinen tili asti lähetä X-Säde kortti ehdotus.",
    signLanguageInterpreter: "Kirjaudu Kieli Interpreter",
    signLanguageWindowUseArrowKeys: "Kirjaudu Kieli ikkuna (käytä arrow avaimet asti siirrä)",
    skip: "Ohita",
    sleepModeActiveAutoPlayPaused: "Nuku Tila aktiivinen — automaattinen-toista keskeytetty.",
    sleepTimerFinishedPlaybackPaused: "Nuku timer valmis, toisto keskeytetty.",
    spoilerGuardActiveTapToReveal: "Juonipaljastus Suoja aktiivinen — napauta video asti paljasta",
    spoilerGuardIsHidingThisShort: "Juonipaljastus Suoja on hiding tämä Lyhyt asti suojaa sinun katselu koe.",
    spoilerHeavyVideo: "Juonipaljastus-Heavy Video",
    startS: "Aloita (s)",
    startAndEndTimesMustBe: "Aloita ja lopeta kertaa täytyy olla non-negatiivinen numerot.",
    stopLoop: "Pysäytä Loop",
    style: "Tyyli:",
    subOff: "Sub Pois päältä",
    submitToModerationQueue: "Lähetä asti Valvonta Jonota",
    submittingSuggestion: "Submitting Ehdotus...",
    subtitleFeedback: "Tekstitys Palaute",
    subtitleFeedbackSent: "Tekstitys palaute lähetetty!",
    subtitlesChanged: "Tekstitykset muutettu.",
    subtitlesOff: "Tekstitykset pois päältä",
    suggestCard: "Ehdota Kortti",
    suggestXRayCardToCreator: "Ehdota X-Säde Kortti asti Tekijä",
    switchToVideo: "Vaihda asti Video",
    switchedBackToOriginalVocals: "Vaihdettu takaisin asti alkuperäinen vocals",
    switchedToOriginalAudioText: "Vaihdettu asti alkuperäinen ääni & teksti",
    syncAdjustment: "Synkronoi Adjustment",
    syncedLyricsKaraoke: "Synkronoitu Lyrics & Karaoke",
    syncedLyricsKaraokeMode: "Synkronoitu Lyrics & Karaoke Tila",
    tapPlayToStartPlayback: "Napauta Toista asti aloita toisto",
    tapToReveal: "Napauta asti paljasta",
    tapToRevealClip: "Napauta asti Paljasta Leike",
    tapToRevealThisXRay: "Napauta asti paljasta tämä X-Säde tiedot",
    theVideoOwnerDisabledFrameLoop: "video omistaja pois käytöstä kehys & loop tallenna varten tämä video.",
    theaterMode: "Theater Tila",
    thisSdhSubtitleTrackHasA: "Tämä SDH tekstitys seuraa on corrupted tai virheellinen aikaleima muoto.",
    thisVideoDoesNotHaveAny: "Tämä video tekee ei on mikä tahansa tekstitys kieli tracks vielä.",
    thisVideoIsMarkedAsSpoiler: "Tämä video on merkitty kuin juonipaljastus-heavy tekijänä sen tekijä.",
    thisVideoOnlyProvidesOriginalAudio: "Tämä video vain tarjoaa alkuperäinen ääni kanssa ei ylimääräinen dubbing ääni tracks.",
    thisWebviewDoesNotExposeNative: "Tämä WebView tekee ei expose natiivi Etä Toisto Rajapinta. Kopioi linkitä alla asti avaa päällä TV tai ulkoinen soitin.",
    timeCapsuleCancelled: "Aika kapseli peruutettu.",
    timeCapsuleScheduled: "Aika kapseli aikataulutettu!",
    timeCapsuleUpdated: "Aika kapseli päivitetty.",
    toChat: "Asti Keskustelu",
    toggleSignLanguagePip: "Kytkin Kirjaudu Kieli PiP",
    toggleSubtitles: "Kytkin tekstitykset",
    translation: "Käännös",
    trending: "Nousussa",
    tryAgain: "Yritä uudelleen",
    unavailable: "Ei käytettävissä",
    unlockScreen: "Avaa lukitus näyttö",
    unlockViaLevelOrCoinShop: "Avaa lukitus kautta Taso tai Kolikko Ostele",
    unlockWithPin: "Avaa lukitus kanssa Kiinnitä",
    unmute: "Poista mykistys",
    upNext: "Seuraavaksi",
    uploaded: "Ladattu",
    verifiedCreator: "Vahvistettu Tekijä",
    verifyPinExtend: "Vahvista Kiinnitä & Laajenna",
    videoEnded: "Video päättyi",
    videoFailedToLoadCheckConnection: "Video epäonnistui lataa. Tarkista yhteys tai lataa uudelleen.",
    videoFramePreview: "Video kehys esikatselu",
    videoIsNotReadyToCapture: "Video on ei valmis asti tallenna.",
    videoLoopSaved: "Video loop tallennettu.",
    videoMiniplayer: "Video miniplayer",
    videoPaused: "Video keskeytetty",
    videoPaused_2: "Video keskeytetty.",
    videoPlaying: "Video toistetaan",
    videoQuality: "Videon laatu",
    videoSceneXRay: "Video Scene X-Säde",
    videoSourceDoesNotAllowCanvas: "Video lähde tekee ei salli canvas tallennus (CORS).",
    videoSourceIsRestrictedByCors: "Video lähde on rajoitettu tekijänä CORS joten kehys ei voida olla exported.",
    viewOriginal: "Näytä Alkuperäinen",
    viewReset: "Näytä Nollaa",
    vocalsOffInstrumental: "Vocals: Pois päältä (Instrumental)",
    voiceActor: "Ääni Actor",
    volume: "Äänenvoimakkuus",
    waitingRoomActive: "Odotetaan Huone Aktiivinen",
    watchFull: "Katso Täysi",
    watchLater: "Katso myöhemmin",
    watchOnKurotube: "Katso päällä KuroTube",
    watchPartyRoom: "Katselujuhla Huone",
    watching: "katselu",
    webpCompact: "WebP (Compact)",
    willPauseAtEndOfEpisode: "keskeytä klo lopeta jakso",
    writeAComment: "Kirjoita kommentti...",
    writeALiveChatMessage: "Kirjoita livekeskustelu viesti...",
    xRayCardSuggestionNotFound: "X-Säde kortti ehdotus ei löytynyt.",
    xRayCardSuggestionSentTo: "X-Säde kortti ehdotus lähetetty asti tekijä arvioi jonota.",
    xRayCardTitleIsRequired: "X-Säde kortti otsikoi on pakollinen.",
    xRayCardTitleMustBe: "X-Säde kortti otsikoi täytyy olla80merkit tai fewer.",
    xRayVideoInfo: "X-Säde Video Tiedot",
  },
  downloads: {
    allOfflineVideosRemoved: "Kaikki offline videot poistettu",
    allOfflineVideosWereRemovedDownload: "Kaikki offline videot olivat poistettu. Lataa sinun suosikki videot asti katso ilman mobiilidata.",
    deleteAllDownloadedVideos: "Poista kaikki ladattu videot?",
    downloadPausedBecauseDownloadOverWi: "Lataa keskeytetty koska \"Lataa yli Wi-Fi vain\" on käytössä päällä cellular yhteys.",
    downloaded: "Ladattu",
    downloads: "Lataukset",
    fileSize: "Tiedosto Koko",
    formatCodec: "Muoto & Codec",
    free: "Maksuton",
    internalAppStorage: "Internal Sovellus Tallennustila",
    loadingMoreDownloadedVideos: "Ladataan lisää ladattu videot...",
    manage: "Hallitse",
    noDownloadedVideosYet: "Ei Ladattu Videot Vielä",
    noOfflineVideosToPlay: "Ei offline videot asti toista",
    offlineDemoDownloadsRestored: "Offline demo lataukset palautettu",
    offlineFileDetails: "Offline Tiedosto Tiedot",
    offlineVideoOptions: "Offline video vaihtoehdot",
    playAll: "Toista Kaikki",
    playOfflineVideo: "Toista Offline Video",
    playingOffline: "Toistetaan offline",
    removeFromOfflineStorage: "Poista alkaen Offline Tallennustila",
    restoreOfflineDemoCollection: "Palauta Offline Demo Kokoelma",
    smartRecommendedDownloads: "Älykäs Suositellut Lataukset",
    storage: "Tallennustila",
    targetQuality: "Kohdista Laatu",
    title: "Otsikoi",
    videosBelowCanBePlayedAnytime: "Videot alla voi olla toistettu anytime ilman internet-yhteys tai mobiilidata.",
    wiFiOnlyOn: "Wi-Fi Vain Päällä",
    yesDeleteAll: "Kyllä, Poista Kaikki",
  },
  community: {
    attachment: "[Attachment]",
    add: "+ Lisää",
    addWatchlist: "+ Lisää Katselulista",
    msg_1Hour: "+1Tunti",
    msg_30Coins: "+30Kolikot",
    msg_1TapFill: "1-Napauta Täytä",
    msg_100Completed: "100% valmis",
    msg_15Seconds: "15sekuntia",
    msg_2DaysAgo: "2päivää sitten",
    msg_25VotingOptions: "2–5äänestäminen vaihtoehdot",
    msg_30Seconds: "30sekuntia",
    msg_5DaysAgo: "5päivää sitten",
    msg_5Seconds: "5sekuntia",
    msg_60Seconds: "60sekuntia",
    accept: "Hyväksy",
    acceptRequest: "Hyväksy pyydä",
    accountIsRestricted: "Tili on rajoitettu.",
    activeTitles: "Aktiivinen Otsikot",
    addAShortNoteOptional: "Lisää lyhyt merkitse muistiin (valinnainen)...",
    addChannels: "Lisää Kanavat",
    addPoll: "Lisää kysely",
    addToCategory: "Lisää asti luokka",
    addToPlaylist: "Lisää soittolistalle",
    addYourQuoteComment: "Lisää sinun lainaus kommentti...",
    addedToWatchLater: "Lisätty asti Katso myöhemmin",
    airing: "AIRING",
    airingNow: "Airing Nyt",
    allHours: "Kaikki Tuntia",
    allSubscriptions: "Kaikki tilaukset",
    allowFollowersToParticipateBySending: "Salli seuraajat asti osallistu tekijänä lähetetään julkaisut ja vastaukset",
    allowFollowersToSubmitPostsIn: "Salli seuraajat asti lähetä julkaisut -ssa sinun Julkaisut välilehti",
    analytics: "Analytiikka",
    animatedGifBannerUploaded: "Animoitu GIF banneri ladattu!",
    animationAndSeriesCollectionsCuratedBy: "Animaatio ja sarja kokoelmat curated tekijänä tekijä.",
    animeSeries: "Anime / Sarja",
    animeFanClubsCuratedTopicsChat: "Anime fani clubs, curated aiheet, keskustelu huoneet & katselujuhla tapahtumat.",
    appearanceIdentityStudioLinks: "Ulkoasu, identiteetti & studio linkit",
    approved50Exp: "Hyväksytty (+50EXP)",
    archiveChat: "Arkisto keskustelu",
    attachImage: "Liitä kuva",
    attachKurotubeVideo: "Liitä KuroTube video",
    attachPhoto: "Liitä kuva",
    attachVideo: "Liitä video",
    attachedVideo: "Liitetty video",
    attachment_2: "Attachment",
    audioDubbing: "Ääni Dubbing",
    autoPublish: "Automaattinen-julkaise",
    autoPublishSchedule: "Automaattinen-Julkaise Aikatauluta",
    automaticallySyncedForEveryVideoAnd: "Automaattisesti synkronoitu varten jokainen video ja Lyhyt sinä katso.",
    avatarUpdated: "Avatar päivitetty!",
    backToCircleDirectory: "Takaisin asti Piiri Directory",
    backToMessagesList: "Takaisin asti viestit luettelo",
    backToProfileMenu: "Takaisin asti Profiili Valikko",
    backToSeriesHub: "Takaisin asti Sarja Hub",
    backToToday: "Takaisin asti Tänään",
    banFromCircle: "Kiellä alkaen Piiri",
    bannedMembers: "Kielletty Jäsenet",
    bannerSafeArea: "Banneri Turvallinen Alue",
    beFriendlyRespectFellowMembersNo: "Olla friendly & respect fellow jäsenet\\nNo untagged spoilers",
    beFriendlyAndRespectFellowMembers: "Olla friendly ja respect fellow jäsenet.",
    blockUser: "Estä käyttäjä",
    bookmarkFavoriteTimestamp: "Tallenna kirjanmerkki suosikki aikaleima",
    bookmarkMomentStartSec: "Tallenna kirjanmerkki Hetki Aloita (sec)",
    braveSoulGoForgeThoseTrending: "Brave soul! Siirry forge nuo nousussa kommentit!",
    broadcasts: "broadcasts",
    byPopularity: "Tekijänä suosio",
    calendar: "Kalenteri",
    cannotSanctionTheCircleOwner: "Ei voida sanction Piiri omistaja.",
    cannotSendMessageDueToAn: "Ei voida lähetä viesti due asti aktiivinen estä.",
    cannotStartAConversationBecauseOne: "Ei voida aloita conversation koska yksi party estetty muu.",
    canvasIsUnavailableInNonBrowser: "Canvas on ei käytettävissä -ssa non-selain environment.",
    capsuleTimezone: "Kapseli aikavyöhyke",
    categories: "Luokat",
    categoriesMenu: "Luokat valikko",
    categoriesOfChannels: "Luokat kanavat",
    categorizeThisChannelForEasierAccess: "Categorize tämä kanava varten easier käytä",
    categoryDeleted: "Luokka poistettu.",
    categoryFilter: "Luokka suodata:",
    categoryNameCannotBeEmpty: "Luokka nimeä ei voida olla tyhjä.",
    categoryOptions: "Luokka vaihtoehdot",
    categoryTitle: "Luokka otsikoi...",
    categoryUpdated: "Luokka päivitetty!",
    ch: "ch",
    changeBanner: "Muuta Banneri",
    changeWatchlistStatus: "Muuta katselulista tila",
    channelBannerUpdated: "Kanava banneri päivitetty!",
    channelBio: "Kanava Esittely",
    channelBioMax3000Words: "Kanava esittely enint.3000sanat",
    channelCategoriesUpdated: "Kanava luokat päivitetty!",
    channelClub: "Kanava Club",
    channelCommunityLinkCopiedToClipboard: "Kanava yhteisö linkitä kopioitu asti clipboard!",
    channelDisplayName: "Kanava näyttönimi",
    channelIdentity: "Kanava Identiteetti",
    channelLinkCopiedToClipboard: "Kanava linkitä kopioitu asti clipboard!",
    channelName: "Kanava Nimeä",
    channelNameCannotBeEmpty: "Kanava nimeä ei voida olla tyhjä",
    channelNotFound: "Kanava Ei Löytynyt",
    channelSavedToCategory: "Kanava tallennettu asti luokka!",
    channelUrl: "Kanava URL-osoite",
    channels: "kanavat",
    channelsSelected: "kanavat valittu",
    channelsYouFollowAreHiddenFrom: "Kanavat sinä seuraa ovat piilotettu alkaen visitors",
    chatAttachment: "Keskustelu attachment",
    chatRoomIsQuietSayHello: "Keskustelu huone on hiljainen. Sano hei asti jäsenet!",
    chatRoomModerationRules: "Keskustelu Huone Valvonta & Säännöt",
    chatRooms: "Keskustelu Huoneet",
    choosePhotoFromDevice: "Valitse kuva alkaen laite",
    chooseVideoToSend: "Valitse Video asti Lähetä",
    circleBanRemoved: "Piiri kiellä poistettu.",
    circleCategory: "Piiri Luokka",
    circleInviteCode: "Piiri Kutsu Koodi",
    circleModerationSettingsSaved: "Piiri valvonta asetukset tallennettu!",
    circleName: "Piiri Nimeä",
    circleNameIsRequired: "Piiri nimeä on pakollinen.",
    circleNotFound: "Piiri ei löytynyt.",
    circleOwnerCannotLeaveBeforeDeleting: "Piiri omistaja ei voida poistu ennen poistaminen tai transferring ownership.",
    circleRules: "Piiri Säännöt",
    circleRules1PerLine: "Piiri Säännöt (1per line)",
    circlesCommunities: "Piirit & Communities",
    claimEpisodeTranslationOrVoiceDubbing: "Lunasta jakso käännös tai ääni-dubbing quests, lataa sinun seuraa, ja ansaitse guild bounties tekijä approval.",
    claimedBy: "Lunastettu tekijänä",
    classicBroadcastAlmanac: "Classic Lähetys Almanac",
    clipsMoments: "Leikkeet & Moments",
    closeComposer: "Sulje composer",
    closeForm: "Sulje muodosta",
    closeImage: "Sulje kuva",
    closeOptions: "Sulje vaihtoehdot",
    closePreview: "Sulje Esikatselu",
    collapseReplies: "Collapse vastaukset",
    collectionOfVideosYouHaveLiked: "Kokoelma videot sinä on tykätty.",
    commentCannotBeEmpty: "Kommentti ei voida olla tyhjä.",
    commentOptions: "Kommentti vaihtoehdot",
    commentsDanmaku: "Kommentit / Danmaku",
    commentsAreTurnedOffByThe: "Kommentit ovat käännetty pois päältä tekijänä tekijä varten tämä video.",
    communityRequested: "Yhteisö pyydetty",
    communityScoreDistribution: "Yhteisö Pisteytä Distribution",
    communitySettings: "Yhteisö asetukset",
    completed: "Valmis",
    connectedLinks: "Yhdistetty Linkit",
    contextNoteOrTranslationStyle: "Context merkitse muistiin tai käännös tyyli...",
    contributionNotFound: "Contribution ei löytynyt.",
    contributionsAreDisabledByTheVideo: "Contributions ovat pois käytöstä tekijänä video omistaja.",
    conversationArchived: "Conversation arkistoitu.",
    conversationNotFound: "Conversation ei löytynyt.",
    conversations: "Conversations",
    copyInviteCode: "Kopioi kutsu koodi",
    create: "Luo",
    createCategory: "Luo luokka",
    createCircle: "Luo Piiri",
    createGroup: "Luo Ryhmä",
    createGroupChat: "Luo ryhmä keskustelu",
    createGroupChatMax50: "Luo Ryhmä Keskustelu (Enint.50)",
    createNewChatRoom: "Luo Uusi Keskustelu Huone",
    createNewCommunityCircle: "Luo Uusi Yhteisö Piiri",
    createNewPlaylist: "Luo uusi soittolista",
    createPoll: "Luo kysely",
    createPoll_2: "Luo Kysely",
    createPost: "Luo julkaise",
    createTrackQuest: "Luo Seuraa Quest",
    createYourFirstCircleForAnime: "Luo sinun ensimmäinen Piiri varten anime, keskustelu aiheet, tai kanava fani clubs!",
    creatorViewerOnKurotube: "Tekijä & katsoja päällä KuroTube.",
    creatorLiveStreamsWillAppearHere: "Tekijä elä striimit näy täällä automaattisesti.",
    creatorQuickTemplates: "Tekijä Nopea Mallit",
    curatedMultiSeasonEpisodesAutoTracked: "Curated multi-kausi jaksot, automaattinen-seurattu edisty, ja katselulista hallinta.",
    curatedVideoAndAnimationCreatorOn: "Curated video ja animaatio tekijä päällä KuroTube.",
    daytime: "Daytime",
    decline: "Hylkää",
    declineRequest: "Hylkää pyydä",
    deleteCategory: "Poista luokka",
    deleteComment: "Poista kommentti",
    deleteMessage: "Poista viesti",
    deletePost: "Poista Julkaise",
    demoteToMember: "Demote asti jäsen",
    describeTheFocusOfThisCircle: "Kuvaile keskity tämä piiri...",
    directMessages: "Suora Viestit",
    discoverSeries: "Löydä Sarja",
    discussion: "Keskustelu",
    discussionPosted: "Keskustelu julkaistu!",
    dislikeComment: "En tykkää kommentti",
    dismissCard: "Dismiss kortti",
    doesNotMeetSyncOrAudio: "Tekee ei tapaa synkronoi tai äänen laatu standards vielä.",
    downloadPausedBecauseDownloadOverWi: "Lataa keskeytetty koska \"Lataa yli Wi-Fi vain\" on käytössä päällä cellular verkko.",
    downloadPausedBecauseDownloadOverWi_2: "Lataa keskeytetty koska \"Lataa yli Wi-Fi vain\" tila on aktiivinen päällä cellular verkko.",
    downloadPngMemoryCard: "Lataa PNG muisti kortti",
    downloadVideoSaveOffline: "Lataa Video (Tallenna Offline)",
    dropped: "Dropped",
    dubbingAudioFormatMustBeMp3: "Dubbing ääni muoto täytyy olla.mp3,.wav,.ogg,.webm,.m4, tai.mp4.",
    dynamicPost: "Dynamic Julkaise",
    earlier: "Earlier",
    editCategory: "Muokkaa luokka",
    editCategory_2: "Muokkaa Luokka",
    editChannel: "Muokkaa Kanava",
    editMessage: "Muokkaa viesti",
    editPost: "Muokkaa julkaise",
    editPost_2: "Muokkaa Julkaise",
    editTimeCapsule: "Muokkaa Aika Kapseli",
    edited: "muokattu",
    editingMessage: "Muokkaaminen viesti...",
    emojiReaction: "Emoji reaktio",
    enterACircleInviteCode: "Syötä Piiri kutsu koodi.",
    episodeTitleAndReferenceVideoAre: "Jakso otsikoi ja viite video ovat pakollinen.",
    episodes: "jaksot",
    episodesWatched: "jaksot katsottu",
    eventNotFound: "Tapahtuma ei löytynyt.",
    eventTitle: "Tapahtuma Otsikoi",
    exampleMangaSpoilers: "esimerkki: manga-spoilers",
    exampleMechaAnimeFanClub: "Esimerkki: Mecha Anime Fani Club",
    exampleSpecialEpisodeWatchParty: "Esimerkki: Erityinen Jakso Katselujuhla",
    exploreCircles: "Tutki Piirit",
    exploreVideos: "Tutki Videot",
    failedToCreateCircle: "Epäonnistui luo Piiri.",
    failedToCreateEvent: "Epäonnistui luo tapahtuma.",
    failedToCreateGroup: "Epäonnistui luo ryhmä.",
    failedToCreateQuestRequest: "Epäonnistui luo quest pyydä.",
    failedToCreateRoom: "Epäonnistui luo huone.",
    failedToExportMemoryCard: "Epäonnistui vie muisti kortti.",
    failedToGenerateMemoryPng: "Epäonnistui luo muisti PNG.",
    failedToImportPlaylistsJson: "Epäonnistui tuo soittolistat JSON.",
    failedToInitialize2dCanvasContext: "Epäonnistui initialize 2D Canvas context.",
    failedToPostSeriesDiscussion: "Epäonnistui julkaise sarja keskustelu.",
    failedToProcessAvatar: "Epäonnistui käsittele avatar:",
    failedToProcessBanner: "Epäonnistui käsittele banneri:",
    failedToProcessQuestClaim: "Epäonnistui käsittele quest lunasta.",
    failedToQuoteRepost: "Epäonnistui lainaus repost.",
    failedToRenderMemoryCardPreview: "Epäonnistui renderöi muisti kortti esikatselu.",
    failedToRepost: "Epäonnistui repost.",
    failedToSavePost: "Epäonnistui tallenna julkaise.",
    failedToSaveProfile: "Epäonnistui tallenna profiili",
    failedToSaveSettings: "Epäonnistui tallenna asetukset.",
    failedToSendChatRoomMessage: "Epäonnistui lähetä keskustelu huone viesti.",
    failedToSendComment: "Epäonnistui lähetä kommentti.",
    failedToSendMessage: "Epäonnistui lähetä viesti.",
    failedToSendToThisUser: "Epäonnistui lähetä asti tämä käyttäjä.",
    failedToShareVideoToChat: "Epäonnistui jaa video asti keskustelu.",
    failedToUnfollow: "Epäonnistui lopeta seuraaminen",
    failedToUpdateFollowStatus: "Epäonnistui päivitä seuraa tila",
    failedToUpdateMembership: "Epäonnistui päivitä jäsenyys.",
    failedToUpdateWatchlist: "Epäonnistui päivitä katselulista.",
    fanForum: "Fani Forum",
    fanForumOpenFollowersCanAlso: "Fani Forum Avaa — seuraajat voi myös luo julkaisut.",
    featuredAnimatedSeriesOnKurotube: "Suositellut animoitu sarja päällä KuroTube.",
    featuredPostPinnedToTop: "Suositellut julkaise kiinnitetty asti yläosa",
    flashbackOfWatchedVideosMomentClips: "Flashback katsottu videot, hetki leikkeet & merkit alkaen edellinen vuotta",
    followAtLeast1SeriesFirst: "Seuraa vähintään1sarja ensimmäinen asti vie schedules asti sinun kalenteri (.ics).",
    followCreatorsFirstToAddThem: "Seuraa tekijät ensimmäinen asti lisää heitä asti luokka.",
    followThisChannel: "seuraa tämä kanava",
    followYourFavoriteCreatorsBelowSo: "Seuraa sinun suosikki tekijät alla joten he näy oikea -ssa sinun tilaukset luettelo ja luokat.",
    followedChannelsHaveNoVideoUploads: "Seurattu kanavat on ei video lataukset vielä.",
    followerDiscussionForum: "Seuraaja Keskustelu Forum",
    followerPostsEnabled: "Seuraaja julkaisut käytössä",
    followersFollowingListIsPrivatePer: "Seuraajat & seurataan luettelo on yksityinen per tietosuoja-asetukset.",
    followingSeries: "Seurataan sarja!",
    fullSchedule: "Täysi Aikatauluta",
    gallery: "Galleria",
    generalTopic: "Yleinen Aihe",
    generateNewCode: "Luo uusi koodi",
    group: "Ryhmä",
    groupChat: "Ryhmä Keskustelu",
    groupChatNameIsRequired: "Ryhmä keskustelu nimeä on pakollinen.",
    groupChatName: "Ryhmä keskustelu nimeä...",
    groupChatsSupportUpTo50: "Ryhmä keskustelut tuki ylös asti50jäsenet.",
    haveAnInviteCodeEnterCode: "On kutsu koodi? Syötä koodi...",
    hideFollowingList: "Piilota Seurataan Luettelo",
    hideSceneStrip: "Piilota Scene Strip",
    hideSpoilers: "Piilota Spoilers",
    highQualityAnimationMusicVideoAnd: "Korkea-laatu animaatio, musiikki video, ja independent dokumentti kanava.",
    history: "Historia",
    historyOptions: "Historia vaihtoehdot",
    image: "Kuva",
    imagePreview: "Kuva esikatselu",
    importJson: "Tuo JSON",
    inProgress: "Käynnissä",
    incognitoModeIsActiveCurrentWatches: "Incognito Tila on aktiivinen: nykyinen watches ja Yksityinen Holvi kohteet ovat ei koskaan lisätty asti Memories.",
    incomingMessageRequests: "Saapuva Viesti Pyynnöt",
    independentCreativeChannelOnKurotubeShowcasing: "Independent creative kanava päällä KuroTube showcasing alkuperäinen animaatio, J-pop musiikki videot, takana--scenes documentaries, ja yksinoikeudellinen visuaalinen toimii.",
    interactionVisibility: "Interaction & Visibility",
    invalidChatRoomName: "Virheellinen keskustelu huone nimeä.",
    invalidReleaseTime: "Virheellinen julkaise aika.",
    invalidSeasonForThisSeries: "Virheellinen kausi varten tämä sarja.",
    inviteCodeIsInvalidOrExpired: "Kutsu koodi on virheellinen tai vanhentunut.",
    inviteCodeUpdated: "Kutsu koodi päivitetty.",
    isNotSomeoneYouFollowAccept: "on ei joku sinä seuraa. Hyväksy viesti pyydä?",
    isTyping: "on typing...",
    join: "Liity",
    joinRequestSentToModerators: "Liity pyydä lähetetty asti moderators!",
    joinRequests: "Liity Pyynnöt",
    joinRoom: "Liity Huone",
    joinThisCircleFirstToSend: "Liity tämä Piiri ensimmäinen asti lähetä viestit.",
    joinedOnOct142025: "Liittynyt päällä Oct14,2025",
    k: "K",
    kickMember: "Potkaise jäsen",
    kidsProfileName: "Kids profiili nimeä...",
    kurotubeStickers: "KuroTube Tarrat",
    kurotubeUser: "KuroTube Käyttäjä",
    languageAndSubtitleSupportIsAvailable: "Kieli ja tekstitys tuki on käytettävissä -ssa Indonesia, Englanti (Meitä), Englanti (UK), Japani, Korea, Mandarin, Español, Français, Deutsch, Português, Arabia, Thai, Tiếng Việt, ja Venäjä.",
    languageAndTrackLabelAreRequired: "Kieli ja seuraa merkitse ovat pakollinen.",
    languageCodeIsRequired: "Kieli koodi on pakollinen.",
    latest: "Uusimmat",
    latestAnimation: "Uusimmat Animaatio",
    levelTier: "Taso Tier",
    library: "Kirjasto",
    liked: "Tykätty",
    likedClip: "Tykätty Leike",
    likedVideos: "Tykätyt videot",
    likedVideos_2: "Tykätyt videot",
    linkCopied: "Linkitä kopioitu!",
    linkVideo: "Linkitä video",
    links: "Linkit",
    loadingChannel: "Ladataan Kanava...",
    loadingCircle: "Ladataan Piiri...",
    loadingCircles: "Ladataan Piirit...",
    loadingComments: "Ladataan kommentit...",
    loadingMemoriesArchive: "Ladataan memories arkisto...",
    loadingQuestBoard: "Ladataan quest taulu...",
    loadingSchedule: "Ladataan aikatauluta...",
    loadingSeries: "Ladataan sarja...",
    m: "M",
    managePlaylistsInStudio: "Hallitse Soittolistat -ssa Studio",
    markAsSpoiler: "Merkitse kuin Juonipaljastus",
    markCommentAsSpoiler: "Merkitse kommentti kuin juonipaljastus",
    markWatched: "Merkitse Katsottu",
    maximum9ImagesPerPost: "Enimmäis9kuvat per julkaise.",
    maximumGifFileSizeIs15: "Enimmäis GIF tiedosto koko on15MB",
    member: "Jäsen",
    memberBannedFromCircle: "Jäsen kielletty alkaen Piiri.",
    memberKicked: "Jäsen kicked.",
    members: "Jäsenet",
    membersList: "Jäsenet Luettelo",
    memoriesCategoryFilter: "Memories luokka suodata",
    memoriesTimezone: "Memories aikavyöhyke",
    memoryCardIsReadyToShare: "Muisti kortti on valmis asti jaa!",
    memoryCardSharingCancelled: "Muisti kortti jakaminen peruutettu.",
    message: "Viesti",
    messageFilteredSmartFilterBlockedWords: "Viesti suodatettu (Älykäs Suodata / Estetty Sanat) — Napauta asti näytä",
    messageRequestAccepted: "Viesti pyydä hyväksytty!",
    messageRequestDeclined: "Viesti pyydä declined.",
    messageUpdated: "Viesti päivitetty.",
    more: "lisää",
    moreInfo: "Lisää Tiedot",
    moreOptions: "Lisää vaihtoehdot",
    mostRelevant: "Useimmat olennainen",
    mostVideos: "Useimmat videot",
    mostViewed: "Useimmat katsottu",
    music: "Musiikki",
    muteChatNotifications: "Mykistä keskustelu ilmoitukset",
    muteRemoved: "Mykistä poistettu.",
    muteUser: "Mykistä Käyttäjä",
    myCircles: "Minun Piirit",
    myClip: "Minun Leike",
    mySubmissions: "Minun Submissions",
    new1On1Chat: "Uusi1-päällä-1keskustelu",
    newCategory: "Uusi luokka",
    newCategory_2: "Uusi Luokka",
    newCategoryCreated: "Uusi luokka luotu!",
    newPlaylist: "Uusi Soittolista",
    newPost: "Uusi Julkaise",
    newRoom: "Uusi Huone",
    newestReleases: "Uusin releases",
    next: "Seuraava",
    nextDate: "Seuraava päivämäärä",
    nextDay: "Seuraava päivä",
    nextMonth: "Seuraava kuukausi",
    next_2: "Seuraava:",
    night: "Yö",
    noCategoriesYetTapNewCategory: "Ei luokat vielä. Napauta \"+ Uusi luokka\" asti luo yksi.",
    noChannelCategoriesYet: "Ei kanava luokat vielä.",
    noChannelsInThisCategoryYet: "Ei kanavat -ssa tämä luokka vielä.",
    noCirclesFoundYet: "Ei Piirit löytynyt vielä",
    noCommentsYetBeTheFirst: "Ei kommentit vielä. Olla ensimmäinen asti kommentti!",
    noCommentsYetBeTheFirst_2: "Ei kommentit vielä. Olla ensimmäinen!",
    noConversationsInThisTabYet: "Ei conversations -ssa tämä välilehti vielä.",
    noDiscussionsYet: "Ei discussions vielä.",
    noEpisodesAddedToThisSeason: "Ei jaksot lisätty asti tämä kausi vielä.",
    noFollowedChannelsYet: "Ei Seurattu Kanavat Vielä",
    noHistoryMatchesYourFilters: "Ei historia osumat sinun suodattimet.",
    noLiveStreamsRightNow: "Ei Elä Striimit Oikea Nyt",
    noMatchingCategories: "Ei matching luokat.",
    noMatchingSeriesFound: "Ei matching sarja löytynyt.",
    noMessagesYet: "Ei viestit vielä",
    noMessagesYetStartAConversation: "Ei viestit vielä. Aloita conversation tai jaa sinun suosikki video!",
    noPostsInThisCategoryYet: "Ei julkaisut -ssa tämä luokka vielä.",
    noPostsInThisCircleYet: "Ei julkaisut -ssa tämä Piiri vielä.",
    noRequestsMatchingThisFilter: "Ei pyynnöt matching tämä suodata.",
    noScheduledEpisodesMatchThisFilter: "Ei aikataulutettu jaksot vastaa tämä suodata.",
    noSpamHarmfulLinksOrUnmarked: "Ei spam, harmful linkit, tai unmarked spoilers.",
    noVideos: "Ei Videot",
    noVideosInThisCollectionYet: "Ei videot -ssa tämä kokoelma vielä.",
    noVideosToPlay: "Ei videot asti toista",
    noWatchActivityYet: "Ei katso toiminta vielä.",
    noWatchPartyEventsScheduledYet: "Ei Katselujuhla tapahtumat aikataulutettu vielä.",
    noWatchlistItemsInThisStatus: "Ei katselulista kohteet -ssa tämä tila.",
    none: "Ei mitään",
    notAuthorizedToDeleteThisMessage: "Ei authorized asti poista tämä viesti.",
    notAuthorizedToEditThisPost: "Ei authorized asti muokkaa tämä julkaise.",
    notificationPreferenceUpdated: "Ilmoitus asetus päivitetty.",
    off0s: "Pois päältä (0s)",
    offAir: "Pois päältä-Air",
    oldestReleases: "Vanhin releases",
    onKurotube: "päällä KuroTube",
    onAir: "ON-AIR",
    ongoing: "Ongoing",
    onlyCreatorsOrAdminsCanManage: "Vain tekijät tai admins voi hallitse sarja.",
    onlyTheCircleOwnerCanChange: "Vain Piiri omistaja voi muuta valvoja roolit.",
    onlyTheCircleOwnerOrModerators: "Vain Piiri omistaja tai moderators voi suorita tämä toiminta.",
    onlyTheClaimerOrAnAdmin: "Vain claimer tai ylläpitäjä voi julkaise tämä lunasta.",
    onlyTheVideoOwnerCanChange: "Vain video omistaja voi muuta contribution käyttöoikeudet.",
    onlyTheVideoOwnerOrAn: "Vain video omistaja tai ylläpitäjä voi hyväksy/hylkää tämä contribution.",
    openHistory: "Avaa Historia",
    openVideoDetails: "Avaa Video Tiedot",
    originalPostNotFound: "Alkuperäinen julkaise ei löytynyt.",
    pauseHistory: "Keskeytä Historia",
    pendingApproval: "Odottaa Approval",
    personalized: "Personalized",
    photo: "Kuva",
    photoGallery: "Kuva Galleria",
    pin: "Kiinnitä",
    pinChat: "Kiinnitä keskustelu",
    pinPost: "Kiinnitä julkaise",
    planToWatch: "Suunnittele asti Katso",
    playAll: "Toista kaikki",
    playInShorts: "Toista -ssa Shortsit",
    playNow: "Toista nyt",
    playlistMenu: "Soittolista valikko",
    playlistName: "Soittolista nimeä...",
    playlistOptions: "Soittolista vaihtoehdot",
    playlistTitle: "Soittolista Otsikoi",
    playlistsExportedToJson: "Soittolistat exported asti JSON!",
    pleaseSignInFirstToSave: "Ole hyvä kirjaudu sisään ensimmäinen asti tallenna asti katselulista.",
    pleaseSignInFirstToSubmit: "Ole hyvä kirjaudu sisään ensimmäinen asti lähetä contribution.",
    pleaseSignInFirst: "Ole hyvä kirjaudu sisään ensimmäinen.",
    pleaseSignInToFollowThis: "Ole hyvä kirjaudu sisään asti seuraa tämä sarja.",
    pleaseSignInToMarkEpisodes: "Ole hyvä kirjaudu sisään asti merkitse jaksot.",
    pleaseSignInToSubmitA: "Ole hyvä kirjaudu sisään asti lähetä arvio.",
    pollNotFound: "Kysely ei löytynyt.",
    postContainsSpoilers: "Julkaise Sisältää Spoilers",
    postContentCannotBeEmpty: "Julkaise sisältö ei voida olla tyhjä.",
    postDeleted: "Julkaise poistettu.",
    postLinkCopiedToClipboard: "Julkaise linkitä kopioitu asti clipboard",
    postLinkCopied: "Julkaise linkitä kopioitu!",
    postNewQuest: "Julkaise Uusi Quest",
    postNotFound: "Julkaise ei löytynyt.",
    postOptions: "Julkaise vaihtoehdot",
    postPinnedToTopOfFeed: "Julkaise kiinnitetty asti yläosa syötä",
    postPinned: "Julkaise kiinnitetty.",
    postScheduledForAutomaticPublishing: "Julkaise aikataulutettu varten automatic julkaiseminen.",
    postUpdated: "Julkaise päivitetty.",
    posting: "Julkaiseminen...",
    posts: "Julkaisut",
    prev: "Prev",
    previousDate: "Edellinen päivämäärä",
    previousDay: "Edellinen päivä",
    previousMonth: "Edellinen kuukausi",
    privateApprovalCode: "Yksityinen (Approval / Koodi)",
    privateFollowingList: "Yksityinen Seurataan Luettelo",
    privateVideos: "Yksityinen videot",
    profileAndChannelUpdated: "Profiili ja kanava päivitetty!",
    publicInstantJoin: "Julkinen (Instant Liity)",
    publicOpenForum: "Julkinen • Avaa Forum",
    publicVideos: "Julkinen videot",
    publish: "Julkaise",
    publishEvent: "Julkaise Tapahtuma",
    publishFailed: "Julkaise Epäonnistui",
    publishRequest: "Julkaise Pyydä",
    questBoard: "Quest Taulu",
    questClaimReleased: "Quest lunasta julkaistu.",
    questClaimedSubmitYourTrack: "Quest lunastettu! Lähetä sinun seuraa.",
    questRequestPublished: "Quest pyydä julkaistu!",
    quoteRepostPublished: "Lainaus repost julkaistu!",
    ratingScoreMustBeBetween1: "Arvio pisteytä täytyy olla välillä1ja10.",
    ratings: "arviot",
    recentConversations: "Viimeaikainen Conversations",
    recentlyAdded: "Äskettäin lisätty",
    recentlyFollowed: "Äskettäin seurattu",
    recentlySubscribed: "Äskettäin tilattu",
    referenceVideoNotFoundInDatabase: "Viite video ei löytynyt -ssa database.",
    refreshMemories: "Päivitä memories",
    rejectionNote: "Rejection merkitse muistiin:",
    relatedZone: "Liittyvä Vyöhyke",
    releaseCalendar: "Julkaise Kalenteri",
    releaseScheduleNotFound: "Julkaise aikatauluta ei löytynyt.",
    release: "Julkaise:",
    released: "Julkaistu",
    remind: "Muistuta",
    remindMe: "Muistuta Minua",
    reminded: "Muistutettu",
    reminderEnabledYouWillBeNotified: "Muistutus käytössä! Sinä olla ilmoitettu kun se releases.",
    reminderRemoved: "Muistutus poistettu.",
    reminderTurnedOff: "Muistutus käännetty pois päältä.",
    removeAttachedVideo: "Poista liitetty video",
    removeFromHistory: "Poista alkaen historia",
    removeFromHistory_2: "Poista alkaen Historia",
    removeLink: "Poista linkitä",
    removeNewImage: "Poista uusi kuva",
    removeOption: "Poista vaihtoehto",
    removedFromWatchHistory: "Poistettu alkaen katseluhistoria",
    removedFromWatchLater: "Poistettu alkaen Katso myöhemmin",
    reply: "Vastaa",
    replyAdded: "Vastaa lisätty",
    replyToMessage: "Vastaa käyttäjälle viesti",
    replyingTo: "Replying asti",
    reportCircle: "Ilmoita Piiri",
    reportMessage: "Ilmoita viesti",
    reportPost: "Ilmoita Julkaise",
    repost: "Repost",
    repostPreview: "Repost esikatselu",
    repostedToFeed: "Reposted asti syötä!",
    requestDeclined: "Pyydä declined.",
    requestNotFound: "Pyydä ei löytynyt.",
    requestToJoin: "Pyydä asti Liity",
    resetDraft: "Nollaa luonnos",
    resetDraft_2: "Nollaa Luonnos",
    resumeHistory: "Jatka Historia",
    rsvpCancelled: "RSVP peruutettu.",
    rules1PerLine: "Säännöt (1per line)",
    saveChanges: "Tallenna muutokset",
    saveChannelToCategory: "Tallenna kanava asti luokka",
    saveChannelTo: "Tallenna kanava asti...",
    saveToWatchLater: "Tallenna asti Katso myöhemmin",
    savedOffline: "Tallennettu offline",
    savedPlaylistsArePrivate: "Tallennettu Soittolistat Ovat Yksityinen",
    savedTitles: "Tallennettu Otsikot",
    savedToWatchLater: "Tallennettu asti Katso myöhemmin",
    scheduleAsTimeCapsuleConfidentialUntil: "Aikatauluta kuin Aika Kapseli (Confidential asti avaa lukitus)",
    schedulePost: "Aikatauluta julkaise",
    scheduleRelease: "Aikatauluta Julkaise",
    scheduleWatchParty: "Aikatauluta Katselujuhla",
    searchCategories: "Hae luokat",
    searchCategories_2: "Hae luokat...",
    searchCategory: "Hae luokka",
    searchCircleNameOrTopic: "Hae piiri nimeä tai #aihe...",
    searchConversations: "Hae conversations",
    searchConversations_2: "Hae conversations...",
    searchInChat: "Hae -ssa keskustelu",
    searchKurotubeVideosToAttach: "Hae KuroTube videot asti liitä...",
    searchMessagesOrVideoTitles: "Hae viestit tai video otsikot...",
    searchNameOrUsername: "Hae nimeä tai @käyttäjänimi...",
    searchPosts: "Hae julkaisut",
    searchPostsOrTopics: "Hae julkaisut tai aiheet...",
    searchSeriesOrTag: "Hae sarja tai #tunniste...",
    searchUsersToDm: "Hae käyttäjät asti DM...",
    searchVideoOrLanguage: "Hae video tai kieli...",
    searchVideoTitle: "Hae videon otsikko...",
    searchVideoTitlesOrCreatorsIn: "Hae video otsikot tai tekijät -ssa historia...",
    seasonNotFound: "Kausi ei löytynyt.",
    seasonTitleIsRequired: "Kausi otsikoi on pakollinen.",
    seasonsArchiveWatchlist: "Kaudet Arkisto & Katselulista",
    selectAVideoForWatchParty: "Valitse video varten Katselujuhla.",
    selectAtLeast1OtherMember: "Valitse vähintään1muu jäsen asti luo ryhmä keskustelu.",
    selectOrStartAChat: "Valitse tai Aloita Keskustelu",
    selectVideo: "Valitse Video",
    sendMessage: "Lähetä viesti",
    sendRealTime1On1: "Lähetä todellinen-aika1-päällä-1viestit tai luo ryhmät ylös asti50jäsenet kanssa KuroTube video jakaminen.",
    sendRoomMessage: "Lähetä huone viesti",
    seriesCatalog: "Sarja Catalog",
    seriesNotFound: "Sarja ei löytynyt.",
    seriesSpotlight: "Sarja SPOTLIGHT",
    seriesTitleIsRequired: "Sarja otsikoi on pakollinen.",
    seriesLevelDiscussionIsSeparateFrom: "Sarja-taso keskustelu on separate alkaen individual jakso kommentit ja danmaku.",
    shareAClipAnimeTheoryOr: "Jaa leike, anime theory, tai sinun seuraava päivitä...",
    shareAPreviewTheoryOrNext: "Jaa esikatselu, theory, tai seuraava päivitä...",
    shareAnnouncementsProductionClipsOrQuestions: "Jaa announcements, production leikkeet, tai kysymykset...",
    shareLink: "Jaa Linkitä",
    shareMemoryCard: "Jaa muisti kortti",
    sharePost: "Jaa julkaise",
    shareTheoriesOrSeriesLevelReview: "Jaa theories tai sarja-taso arvioi...",
    shareToDynamicPostsFeed: "Jaa asti Dynamic Julkaisut Syötä",
    shareVideoLink: "Jaa Video Linkitä",
    shareVideoToChatPost: "Jaa Video asti Keskustelu / Julkaise",
    showAllCategories: "Näytä Kaikki Luokat",
    showOrHideSceneStrip: "Näytä tai piilota scene strip",
    shows: "Näyttää",
    signInToClaimRequests: "Kirjaudu sisään asti lunasta pyynnöt.",
    signInToCreateAPlaylist: "Kirjaudu sisään asti luo soittolista.",
    signInToCreateASubtitle: "Kirjaudu sisään asti luo tekstitys/dubbing pyydä.",
    signInToDiscussThisSeries: "Kirjaudu sisään asti keskustele tämä sarja.",
    signInToEnableReleaseReminders: "Kirjaudu sisään asti ota käyttöön julkaise muistutukset.",
    signInToExportFollowedSeries: "Kirjaudu sisään asti vie seurattu sarja kalenteri.",
    signInToFollowThisSeries: "Kirjaudu sisään asti seuraa tämä sarja.",
    signInToLikePosts: "Kirjaudu sisään asti tykkää julkaisut.",
    signInToManageYourWatchlist: "Kirjaudu sisään asti hallitse sinun Katselulista",
    signInToMarkEpisodeProgress: "Kirjaudu sisään asti merkitse jakso edisty.",
    signInToRateThisSeries: "Kirjaudu sisään asti arvioi tämä sarja.",
    signInToReviewContributions: "Kirjaudu sisään asti arvioi contributions.",
    signInToSave: "Kirjaudu sisään asti tallenna",
    signInToSaveToWatch: "Kirjaudu sisään asti tallenna asti Katso myöhemmin",
    signInToSaveToYour: "Kirjaudu sisään asti tallenna asti sinun katselulista.",
    signInToSendVideosTo: "Kirjaudu sisään asti lähetä videot asti suora tai ryhmä keskustelut.",
    signInToSharePosts: "Kirjaudu sisään asti jaa julkaisut.",
    signInToUpvoteRequests: "Kirjaudu sisään asti upvote pyynnöt.",
    signInToUpvote: "Kirjaudu sisään asti upvote.",
    signInToViewFollowedChannels: "Kirjaudu sisään asti Näytä Seurattu Kanavat",
    signInToVoteInPolls: "Kirjaudu sisään asti äänestä -ssa polls.",
    signInToYourKurotubeAccount: "Kirjaudu sisään asti sinun KuroTube tili asti lähetä suora viestit ja liity todellinen-aika ryhmä keskustelut.",
    simulcastReleaseCalendar: "Simulcast Julkaise Kalenteri",
    slowModeSeconds: "Hidas Tila (sekuntia)",
    sortBy: "Lajittele",
    start1On1Chat: "Aloita1-päällä-1Keskustelu",
    startWatchingAnyVideoOrShort: "Aloita katselu mikä tahansa video tai Lyhyt — sinun toiminta näy oikea täällä.",
    startsAt: "Alkaa klo",
    subProfileWithKidFriendlyContent: "Sub-profiili kanssa kid-friendly sisältö suodata",
    submitTrack: "Lähetä Seuraa",
    subscriptionOptions: "Tilaus vaihtoehdot",
    subscriptionsExportedToOpml: "Tilaukset exported asti OPML",
    subscriptionsFeed: "Tilaukset Syötä",
    subtitleDubbingQuestBoard: "Tekstitys & Dubbing Quest Taulu",
    subtitleFileHasNoValidDialogue: "Tekstitys tiedosto on ei kelvollinen dialogue cues.",
    subtitleFormatMustBeVttSrt: "Tekstitys muoto täytyy olla.vtt,.srt, tai.ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Napauta mikä tahansa korostettu päivämäärä asti tarkasta releases",
    tapCardForProfileFullCatalog: "Napauta kortti varten profiili & täysi catalog",
    targetEpisode: "Kohdista Jakso",
    targetUserNotFound: "Kohdista käyttäjä ei löytynyt.",
    targetVideo: "Kohdista Video",
    targetVideoNotFound: "Kohdista video ei löytynyt.",
    tellViewersAboutYourChannelAnd: "Kerro katsojat tietoa kanavasi ja lataa aikatauluta...",
    the15MinutePostEditWindow: "15-minuutti julkaise muokkaa ikkuna on vanhentunut.",
    theAccountOwnerHasHiddenSaved: "tili omistaja on piilotettu tallennettu soittolistat per heidän tietosuoja asetukset.",
    theChannelOwnerHasTemporarilyDisabled: "kanava omistaja on temporarily pois käytöstä julkaisut alkaen seuraajat.",
    theCreatorDisabledCommunityContributionsFor: "tekijä pois käytöstä yhteisö contributions varten tämä video.",
    thisRequestHasAlreadyBeenFulfilled: "Tämä pyydä on jo ollut fulfilled.",
    thisUserDoesNotAcceptIncoming: "Tämä käyttäjä tekee ei hyväksy saapuva viestit.",
    timeCapsule: "Aika Kapseli",
    timeCapsuleMode: "Aika Kapseli Tila",
    timeCapsuleUnlockTime: "Aika kapseli avaa lukitus aika",
    timeCapsuleCommentContentIsLocked: "Aika-kapseli kommentti sisältö on lukittu asti avaa lukitus aika.",
    today: "TODAY",
    toggleWatchlist: "Kytkin Katselulista",
    tomorrow1200: "Huomenna12:00",
    tonight1900: "Tonight19:00",
    topComments: "Yläosa Kommentit",
    topRated: "Yläosa Arvioitu",
    topic: "Aihe",
    topicTag: "Aihe Tunniste",
    totalEpisodes: "Yhteensä Jaksot",
    trackType: "Seuraa Kirjoita",
    translateComment: "Käännä kommentti",
    tryChangingYourSearchKeywordsOr: "Yritä muuttaminen sinun hae avainsanat tai selecting \"Kaikki\" suodata.",
    unableToOpenConversation: "Ei voida avaa conversation.",
    unableToOpenDmConversation: "Ei voida avaa DM conversation.",
    unclaim: "Unclaim",
    unfollow: "Lopeta seuraaminen",
    unfollowedSeries: "Unfollowed sarja.",
    unsupportedFormatChoosePngJpgJpeg: "Unsupported muoto. Valitse.png,.jpg,.jpeg,.heic, tai.gif",
    upTo9Images: "Ylös asti9kuvat",
    uploadImage: "Lataa kuva",
    user: "Käyttäjä",
    videoFeed: "Video Syötä",
    videoLinkCopied: "Video linkitä kopioitu!",
    videoOptions: "Video vaihtoehdot",
    videoRemovedFromWatchHistory: "Video poistettu alkaen katseluhistoria.",
    videoSentToNewChat: "Video lähetetty asti uusi keskustelu!",
    videoSharedToConversation: "Video jaettu asti conversation!",
    videoSharedToDynamicPostsFeed: "Video jaettu asti Dynamic Julkaisut syötä!",
    videosYouSavedToWatchLater: "Videot sinä tallennettu asti katso myöhemmin.",
    videosYouWatchWillAutomaticallyAppear: "Videot sinä katso automaattisesti näy täällä.",
    viewChannel: "Näytä Kanava →",
    viewFullWeeklySchedule: "Näytä Täysi Weekly Aikatauluta",
    viewKurowrapped: "Näytä KuroWrapped",
    viewPlaylist: "Näytä soittolista",
    viewPlaylistDetails: "Näytä soittolista tiedot",
    viewSeries: "Näytä Sarja",
    viewVideo: "Näytä Video",
    viewVideoFeed: "Näytä Video Syötä",
    viewer: "katsoja",
    viewingFollowersList: "Katselu seuraajat luettelo",
    visual: "Visuaalinen:",
    vote: "Äänestä",
    votes: "äänet",
    votes_2: "Äänet",
    watchHistory: "Katseluhistoria",
    watchHistoryIsEmpty: "Katseluhistoria on tyhjä",
    watchHistoryRecordingPaused: "Katseluhistoria tallennus keskeytetty.",
    watchHistoryRecordingResumed: "Katseluhistoria tallennus resumed.",
    watchParty: "Katselujuhla",
    watchPartyEventTitleIsRequired: "Katselujuhla tapahtuma otsikoi on pakollinen.",
    watchPartyScheduleCreated: "Katselujuhla aikatauluta luotu!",
    watchSeries: "Katso Sarja",
    watching: "Katselu",
    watchlist: "Katselulista",
    watchlistCompletion: "Katselulista Completion",
    watchlistStatus: "Katselulista tila",
    watchlistStatus_2: "Katselulista Tila",
    watchlistUpdated: "Katselulista päivitetty",
    whenYouWatchAnimeCreateHighlight: "Kun sinä katso anime, luo korosta leikkeet, tai avaa lukitus merkit tänään, nuo moments reappear päällä tämä päivämäärä seuraava vuosi.",
    wordFilterCommaSeparated: "Sana Suodata (comma-separated)",
    words: "sanat",
    writeAConfidentialMessageForThe: "Kirjoita confidential viesti varten tulevaisuus...",
    writeAMessageOrAttachMedia: "Kirjoita viesti tai liitä media ensimmäinen.",
    writeAMessageAttachAnImage: "Kirjoita viesti, liitä kuva, tai poimi video asti lähetä.",
    writeAMessage: "Kirjoita viesti...",
    writeAReply: "Kirjoita vastaa...",
    writeYourPostContentFirst: "Kirjoita sinun julkaise sisältö ensimmäinen",
    yesterday: "Eilen",
    you: "Sinä",
    youAreBannedFromThisCircle: "Sinä ovat kielletty alkaen tämä Piiri.",
    youAreNotAMemberOf: "Sinä ovat ei jäsen tämä conversation.",
    youCannotBlockOrMuteYour: "Sinä ei voida estä tai mykistä sinun omista tili.",
    youCannotEditThisMessage: "Sinä ei voida muokkaa tämä viesti.",
    youCannotMessageYourOwnAccount: "Sinä ei voida viesti sinun omista tili.",
    youDoNotHavePermissionTo: "Sinä tee ei on käyttöoikeus asti muokkaa sarja owned tekijänä another tekijä.",
    youHaveNotSubmittedAnyContributions: "Sinä on ei lähetetty mikä tahansa contributions vielä.",
    youLeftTheCircle: "Sinä poistui Piiri.",
    yourAccountIsCurrentlyRestricted: "Tilisi on tällä hetkellä rajoitettu.",
    yourAccountIsSuspendedAndCannot: "Tilisi on keskeytetty ja ei voida suorita sosiaalinen interactions.",
    yourCategory: "Sinun luokka",
    yourCustomPlaylistsAndWatchLater: "Sinun mukautettu soittolistat ja Katso myöhemmin kokoelma.",
    yourRating110: "Sinun Arvio (1–10)",
  },
  studio: {
    sfxDetected: "• [SFX] havaittu",
    speakerLabelsDetected: "• Kaiutin tunnisteet havaittu",
    areAutoDetected: "ovat automaattinen-havaittu).",
    atOnce: "klo kerran.",
    selectChannelVideo: "-- Valitse Kanava Video --",
    optional: "(Valinnainen)",
    addEpisodeToSeason: "+ Lisää Jakso asti Kausi",
    addOption: "+ Lisää Vaihtoehto",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Pilvi Suorita WebRTC SFU: matala-latency elä broadcasting straight alkaen kamera kanssa per-tekijä huone tunnukset.",
    msg_100Standard: "100(Vakio)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Elä tai Livepeer Studio: ingests RTMP striimit alkaen OBS/mobiili apps ja distributes HLS (.m3u8) URLs asti KuroTube soitin.",
    msg_250Strict: "250(Strict)",
    msg_3MeanwhileUseThePremiereFeature: "3. Meanwhile, käytä Ensi-ilta ominaisuus yllä varten synchronized katso parties kanssa odotetaan huone ja todellinen livekeskustelu.",
    msg_30QuickTest: "30(Nopea Testaa)",
    aRevokedApiKeyCannotBe: "revoked Rajapinta avain ei voida olla rotated. Luo uusi avain.",
    aRevokedWebhookCannotBeRe: "revoked webhook ei voida olla re-käytössä.",
    aBExperimentStarted: "/B experiment aloitettu!",
    aBExperiments: "/B Experiments",
    aBExperimentsTitleThumbnail: "/B Experiments (Otsikoi & Pikkukuva)",
    aVDurationDelta: "/V Kesto Delta",
    accountSuspensionBan: "Tili Suspension (Kiellä)",
    activeEventsOnVideo: "Aktiivinen Tapahtumat päällä Video",
    activeThumbnailPreview: "Aktiivinen pikkukuva esikatselu",
    addCard: "Lisää Kortti",
    addChapter: "Lisää Luku",
    addCharacterVoiceActorMusicLocation: "Lisää hahmo, ääni actor, musiikki, sijainti & trivia tiedot päällä aikajana",
    addDescription: "Lisää kuvaus",
    addDetails: "Lisää tiedot",
    addEndScreen: "Lisää Lopeta Näyttö",
    addEventToTimeline: "Lisää Tapahtuma asti Aikajana",
    addFromGallery: "Lisää alkaen galleria",
    addOption_2: "Lisää Vaihtoehto",
    addRecordingLocationAndChooseA: "Lisää tallennus sijainti ja valitse KuroTube luokka vyöhyke",
    addShortsAudio: "Lisää Shortsit Ääni",
    addToPlaylist: "Lisää soittolistalle",
    addVideoInfoTrivia: "Lisää video tiedot & trivia",
    addVideoInteractions: "Lisää video interactions",
    addWebhookSubscription: "Lisää Webhook Tilaus",
    additionalEvidenceNoteOptional: "Additional Evidence Merkitse muistiin (Valinnainen)",
    adminOnly: "Ylläpitäjä vain.",
    ageRestriction18Only: "Ikä rajoitus (18+ vain)",
    aiContentDisclosed: "Tekoäly sisältö disclosed",
    allAlbums: "Kaikki albums",
    allChannelVideos: "Kaikki Kanava Videot",
    allInteractionsDisabled: "Kaikki interactions pois käytöstä",
    allTime: "Kaikki Aika",
    allVisibility: "Kaikki Visibility",
    allowCamera: "Salli Kamera",
    allowCameraAndMicrophoneAccessTo: "Salli kamera ja mikrofoni käytä asti aloita tallennus Shortsit.",
    allowCameraAndMicrophoneSoLive: "Salli kamera ja mikrofoni joten Elä esikatselu stays aktiivinen.",
    allowEmbeddingEmbedOembed: "Salli Embedding (Upota & oEmbed)",
    allowOtherCreatorsToUseAudio: "Salli muu tekijät asti käytä ääni tai leikkeet varten Shortsit remixes.",
    allowPartnerCreatorsToCollaborateAnd: "Salli kumppani tekijät asti collaborate ja linkitä tämä video.",
    allowReactionBarAndFloatingReactions: "Salli reaktio palkki ja floating reaktiot along video aikajana.",
    allowReactionDuets: "Salli Reaktio Duets",
    allowTheDislikeFeedbackButtonTo: "Salli en tykkää palaute painike asti näy alla soitin.",
    allowThisVideoToBeEmbedded: "Salli tämä video asti olla embedded päällä ulkoinen sites kautta chromeless upota, oEmbed, ja RSS.",
    allowViewersToCapturePngWebp: "Salli katsojat asti tallenna PNG/WebP kehykset tai tallenna lyhyt loops alkaen tämä video.",
    allowViewersToClip560s: "Salli katsojat asti leike5-60s segments asti jaa päällä Leike sivu.",
    allowViewersToRecordSideBy: "Salli katsojat asti tallenna sivu-tekijänä-sivu tai Kuva--ssa-Kuva reaktio videot kanssa alkuperäinen lähde hyvitä.",
    allowViewersToSubmitCommunitySubtitles: "Salli katsojat asti lähetä yhteisö tekstitykset tai dubbing tracks varten tämä video.",
    allowViewersToWriteAndDiscuss: "Salli katsojat asti kirjoita ja keskustele -ssa kommentit osio.",
    alreadyLiveAiredNow: "Jo Elä / Aired Nyt",
    alteredOrSyntheticAiContent: "Altered tai synthetic Tekoäly sisältö",
    alternativeVideoResolution: "Vaihtoehto video tarkkuus",
    alternativeVideoTrackLabel: "Vaihtoehto video seuraa merkitse",
    anAiUsageDisclosureLabelWill: "Tekoäly Käyttö disclosure merkitse olla liitetty asti video tiedot.",
    anIssueOccurredWhileLoadingThe: "ongelma tapahtui kun ladataan KuroTube Studio paneeli.",
    analyticsTimeRange: "Analytiikka aika alue",
    analyzingVideo: "Analyzing video...",
    anyoneCanDiscover: "Anyone voi löydä",
    apiWebhookUsageMetricsLiveData: "Rajapinta & Webhook Käyttö Metrics (Elä Tiedot)",
    apiKeyCreatedSaveItNow: "Rajapinta avain luotu. Tallenna se nyt koska se on vain näytetty kerran.",
    apiKeyName: "Rajapinta Avain Nimeä",
    apiKeyNameCannotBeEmpty: "Rajapinta avain nimeä ei voida olla tyhjä.",
    apiKeyNotFoundOrDoes: "Rajapinta avain ei löytynyt tai tekee ei kuulu asti sinä.",
    apiKeyPermanentlyRevoked: "Rajapinta avain permanently revoked.",
    apiKeyRotatedThePreviousKey: "Rajapinta avain rotated. edellinen avain oli deactivated välittömästi.",
    appealApproved: "Appeal Hyväksytty",
    appealReason: "Appeal Syy",
    appealReasonIsRequired: "Appeal syy on pakollinen.",
    appealRecordNotFound: "Appeal tallenna ei löytynyt.",
    appealSentToAdminModerationTeam: "Appeal lähetetty asti Ylläpitäjä valvonta tiimi",
    appears: "Appears",
    applyVisibility: "Käytä Visibility",
    applyWinner: "Käytä Voittaja",
    approvePublishCard: "Hyväksy & Julkaise Kortti",
    approveShow: "Hyväksy & näytä",
    asset: "Asset:",
    attachYourChannelVideoOptional: "Liitä Kanavasi Video (valinnainen)",
    attributes: "Attributes",
    audience: "Yleisö",
    audienceRetentionCurvePerSecond: "Yleisö Retention Curve (Per Toinen)",
    audioDescriptionAd: "Ääni Kuvaus (AD)",
    audioDescriptionAdTracksMustBe: "Ääni Kuvaus (AD) tracks täytyy olla kirjoita ääni.",
    audioDubbingInstrumentalTrack: "Ääni Dubbing / Instrumental Seuraa",
    audioDubbingLanguage: "Ääni dubbing kieli",
    audioDubbingTracks: "Ääni Dubbing Tracks",
    audioSyncOffsetMilliseconds: "Ääni synkronoi offset milliseconds",
    audioTrackLabel: "Ääni seuraa merkitse",
    audioTrackLabelEGEnglish: "Ääni seuraa merkitse (e.g., Englanti Dub / Ääni Kuvaus)",
    audio: "Ääni:",
    auditHistory: "Audit Historia",
    authenticationScopes: "Authentication & Scopes",
    authenticationIsRequiredToManageThe: "Authentication on pakollinen asti hallitse Tekijä Rajapinta.",
    autoSelectTimerSeconds: "Automaattinen-Valitse Timer (Sekuntia)",
    avgLatency: "Avg Latency",
    avgViews: "avg katselukerrat",
    avgWatch: "Avg Katso:",
    back1Second: "Takaisin1toinen",
    backFromDescription: "Takaisin alkaen kuvaus",
    backToStudioCameraGallery: "Takaisin asti Studio Kamera & Galleria",
    backdrop: "Backdrop",
    bearerApiKeyForEndpointTest: "Bearer Rajapinta Avain varten endpoint testaa",
    bestPublishingHours: "Paras Julkaiseminen Tuntia",
    blockDanmakuSender: "Estä danmaku sender",
    blockUser: "Estä Käyttäjä",
    brandSponsorPartnerNameOptional: "Brändi / Sponsoroi Kumppani Nimeä (Valinnainen)",
    broadcastPremiereDetails: "Lähetys & Ensi-ilta Tiedot",
    broadcastTitle: "Lähetys Otsikoi",
    broadcastTitleCannotBeEmpty: "Lähetys otsikoi ei voida olla tyhjä.",
    broadcastVisibility: "Lähetys Visibility",
    browserWebviewWebrtcSupport: "Selain/WebView WebRTC Tuki:",
    bulkChangeVisibility: "Bulk muuta visibility",
    bulkChangeZone: "Bulk muuta vyöhyke",
    by: "Tekijänä",
    calloutText: "Callout teksti",
    calls: "puhelut",
    cameraHidden: "Kamera piilotettu",
    cameraIsNotReadyEnableCamera: "Kamera on ei valmis. Ota käyttöön kamera käyttöoikeus asti tallenna.",
    camera: "Kamera:",
    cancelCheck: "Peruuta Tarkista",
    cancelEdit: "Peruuta Muokkaa",
    cancelTimer: "Peruuta Timer",
    cannotRotateTheSecretOnA: "Ei voida kierrä salaisuus päällä revoked webhook.",
    cardTargetVideo: "Kortti kohdista video",
    cardsEndScreens: "Kortit & Lopeta Näytöt",
    changeSchedule: "Muuta Aikatauluta",
    channelAnalytics: "Kanava Analytiikka",
    chapter: "Luku",
    chapterEditorTimeline: "Luku Editori (Aikajana)",
    chapterMarker: "Luku marker",
    chapterName: "Luku nimeä",
    chapterTitle: "Luku otsikoi",
    checkCancelledYouCanRetryAnytime: "Tarkista peruutettu. Sinä voi retry anytime ilman losing luonnos muutokset.",
    checkVideoQualityBeforePublishing: "Tarkista videon laatu ennen julkaiseminen",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Checks metatiedot, pikkukuva, tekstitys overlap/nopeus, tumma video kehykset, ja ääni tasot päällä-laite ennen julkaiseminen. Vain critical ongelmat estä julkaiseminen; yksityinen luonnokset voi aina olla tallennettu.",
    choiceOptions24Options: "Valinta Vaihtoehdot (2–4vaihtoehdot)",
    chooseARecordingLimitFrom15: "Valitse tallennus rajoita alkaen15asti180sekuntia",
    chooseAVideoFrameOrUpload: "Valitse video kehys tai lataa mukautettu kuva",
    chooseFileFromDevice: "Valitse tiedosto alkaen laite...",
    chooseMp3AudioFromDevice: "Valitse MP3 / Ääni alkaen Laite",
    chunkedUploadQueue: "Chunked Lataa Jonota",
    cleanChannelStatus: "Puhdista Kanava Tila",
    clearLanguageSearch: "Tyhjennä kieli hae",
    clearLocation: "Tyhjennä Sijainti",
    clicks: "Clicks:",
    clipLinkCopied: "Leike linkitä kopioitu!",
    clipPublished: "Leike julkaistu!",
    clipTitle: "Leike Otsikoi",
    closeAudioPicker: "Sulje ääni picker",
    closeBroadcastDetails: "Sulje Lähetys Tiedot",
    closeDurationModal: "Sulje kesto modal",
    closeKurotubeStudio: "Sulje KuroTube Studio",
    closeLiveBroadcast: "Sulje Elä Lähetys",
    closeLiveModal: "Sulje elä modal",
    closePost: "Sulje Julkaise",
    closeShortsCamera: "Sulje Shortsit Kamera",
    collaboration: "Yhteistyö",
    collaborationCommentsClipsReactionDuetRemix: "Yhteistyö, Kommentit, Leikkeet, Reaktio Duet, Remix & Danmaku",
    commaSeparatedTagsAnimeAction: "Comma-separated tunnisteet (Anime, Toiminta...)",
    commentModerationUpdated: "Kommentti valvonta päivitetty",
    comments: "kommentit",
    comments_2: "Kommentit",
    community: "Yhteisö",
    communityViewerPermissions: "Yhteisö & Katsoja Käyttöoikeudet",
    communityContributionReviewQueue: "Yhteisö Contribution Arvioi Jonota",
    communityContributionsSubDub: "Yhteisö Contributions (Sub & Dub)",
    communityGuidelinesViolation: "Yhteisön ohjeet violation",
    communityPostPublished: "Yhteisö julkaise julkaistu",
    communityPostPublished_2: "Yhteisö julkaise julkaistu!",
    confirmReject: "Vahvista Hylkää",
    connectingDeviceCamera: "Connecting laite kamera...",
    connectingLiveCamera: "Connecting Elä kamera...",
    contentIsIntendedForGeneralAudiences: "Sisältö on intended varten yleinen audiences, teinit, tai adults.",
    contributionRejectedWithReasonSentTo: "Contribution hylätty kanssa syy lähetetty asti submitter.",
    contributor: "Contributor:",
    controlWhoCanSeeThisVideo: "Hallitse kuka voi näe tämä video",
    copiedToClipboard: "Kopioitu asti clipboard",
    copy: "Kopioi",
    copyClipLink: "Kopioi Leike Linkitä",
    copyCurl: "Kopioi cURL",
    copyTheLinkAboveManually: "Kopioi linkitä yllä manually.",
    correct: "Korjaa",
    couldNotDecodeInThisBrowser: "Voisi ei decode -ssa tämä selain",
    coverImageUrl: "Cover kuva URL-osoite",
    createATitleTypeToMention: "Luo otsikoi (kirjoita @ asti mainitse kanava)",
    createAVertical916Upload: "Luo vertical9:16lataa",
    createClip: "Luo Leike",
    createClip560s: "Luo Leike (5–60s)",
    createCommunityPost: "Luo Yhteisö Julkaise",
    createNewApiKey: "Luo Uusi Rajapinta Avain",
    createNewPlaylist: "Luo Uusi Soittolista",
    createNewSeries: "Luo Uusi Sarja",
    createPost: "Luo Julkaise",
    creating: "Luominen...",
    creatorApiRestEndpointTester: "Tekijä Rajapinta Lepo Endpoint Tester",
    creatorApiWebhooksIntegrationAnalytics: "Tekijä Rajapinta, Webhooks & Integraatio Analytiikka",
    creatorChannelNotFoundForThis: "Tekijäkanava ei löytynyt varten tämä tili.",
    creatorOriginalWork: "Tekijä Alkuperäinen Toimi",
    creatorStudioMenu: "Tekijästudio Valikko",
    critical: "Critical",
    criticalIssuesFoundDuringPreFlight: "Critical ongelmat löytynyt aikana Pre-Flight QA tarkista.",
    customThumbnailPngJpgWebp: "Mukautettu pikkukuva (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Danmaku valvonta päivitetty",
    decisionPointBranch: "Decision Piste (Branch)",
    decisionTypeToAppeal: "Decision Kirjoita asti Appeal",
    declarePaidSponsorshipsOrBrandPartnerships: "Ilmoita maksullinen sponsorships tai brändi partnerships",
    defaultPublicationZone: "Oletus Publication Vyöhyke",
    deleteCard: "Poista kortti",
    deleteChapter: "Poista luku",
    deleteCommunityPost: "Poista yhteisö julkaise",
    deleteEndScreen: "Poista lopeta näyttö",
    deletePlaylist: "Poista soittolista",
    deletePost: "Poista julkaise",
    deleteSelected: "Poista Valittu",
    deleteSeries: "Poista Sarja",
    deleteVideo: "Poista video",
    delta: "Delta",
    devicePhoto: "Laite Kuva",
    directViewersToOtherEpisodesOr: "Suora katsojat asti muu jaksot tai videot päällä kanavasi",
    disableC: "Poista käytöstä C",
    displayFloatingLiveCommentsDirectlyOver: "Näytä floating elä kommentit suoraan yli videosoitin.",
    doNotAttachAVideo: "Tee ei liitä video",
    doesNotMeetTrackQualityStandards: "Tekee ei tapaa seuraa laatu standards.",
    donTShowThisVideoTo: "Don't näytä tämä video asti katsojat alla18.",
    draft: "DRAFT",
    draftHidden: "Luonnos (Piilotettu)",
    draftSaved: "Luonnos tallennettu",
    dragClipEnd: "Vedä leike lopeta",
    dragClipStart: "Vedä leike aloita",
    dragTheScrubberToPreviewLyrics: "Vedä scrubber asti esikatselu lyrics ajoitus...",
    dubbedAlternativeVersion: "Dubbed / Vaihtoehto Versio",
    eGOriginalWorkLicensePermission: "e.g. alkuperäinen toimi lisenssi käyttöoikeus tai leike context",
    edit: "Muokkaa",
    editApprove: "Muokkaa & Hyväksy",
    editApproveXRaySuggestion: "Muokkaa & Hyväksy X-Säde Ehdotus",
    editTracks: "Muokkaa & Tracks",
    editStreamDetails: "Muokkaa striimaa tiedot",
    editThumbnail: "Muokkaa pikkukuva",
    editVideoThumbnail: "Muokkaa video pikkukuva",
    editXRayCard: "Muokkaa X-Säde Kortti",
    effects: "Tehosteet",
    enableADisclosureLabelIfVisuals: "Ota käyttöön disclosure merkitse jos visuals, voices, tai realistic scenes olivat luotu käyttäen Tekoäly.",
    enableCameraMicrophone: "Ota käyttöön Kamera & Mikrofoni",
    enableIfTheVideoCoversPlot: "Ota käyttöön jos video covers plot endings; katsojat kanssa Juonipaljastus Suoja käytössä hae varoitus ennen seeing previews/kommentit.",
    end: "Lopeta",
    endScreenTargetVideo: "Lopeta näyttö kohdista video",
    endScreens: "Lopeta Näytöt",
    endpointsCopyExamples: "Endpoints & Kopioi Esimerkit",
    enterAtLeast2PollOptions: "Syötä vähintään2kysely vaihtoehdot.",
    enterBroadcastOrPremiereTitle: "Syötä lähetys tai Ensi-ilta otsikoi...",
    episodeAddedToSeason: "Jakso lisätty asti kausi!",
    episodeTitle: "Jakso Otsikoi",
    errorsRateLimit: "Virheet / Arvioi Rajoita",
    eventType: "Tapahtuma Kirjoita",
    events: "Tapahtumat:",
    exampleEpicClimaxBattleMoment: "Esimerkki: Epic climax battle hetki!",
    exampleNewEpisodeQACasual: "Esimerkki: Uusi Jakso Q&, Casual Keskustelu...",
    exampleStudioAnimediaId: "Esimerkki: Studio Animedia Tunnus",
    experiments: "experiments",
    explainWhyThisModerationDecisionShould: "Selitä miksi tämä valvonta decision pitäisi olla reconsidered...",
    failedToAddEpisode: "Epäonnistui lisää jakso.",
    failedToAddSeason: "Epäonnistui lisää kausi.",
    failedToApplyBulkAction: "Epäonnistui käytä bulk toiminta.",
    failedToApplyWinner: "Epäonnistui käytä voittaja.",
    failedToApproveContribution: "Epäonnistui hyväksy contribution.",
    failedToCopyText: "Epäonnistui kopioi teksti.",
    failedToCreateApiKey: "Epäonnistui luo Rajapinta avain.",
    failedToCreateClip: "Epäonnistui luo leike.",
    failedToCreatePlaylist: "Epäonnistui luo soittolista.",
    failedToCreateSeries: "Epäonnistui luo sarja.",
    failedToCreateWebhook: "Epäonnistui luo webhook.",
    failedToDeletePlaylist: "Epäonnistui poista soittolista.",
    failedToDeletePost: "Epäonnistui poista julkaise.",
    failedToDeleteSeries: "Epäonnistui poista sarja.",
    failedToDeleteTrack: "Epäonnistui poista seuraa.",
    failedToDeleteXRayCard: "Epäonnistui poista X-Säde kortti.",
    failedToGenerateAiSubtitles: "Epäonnistui luo Tekoäly tekstitykset.",
    failedToImportShortVideo: "Epäonnistui tuo Lyhyt video.",
    failedToLoadStudioApiData: "Epäonnistui lataa Studio Rajapinta tiedot.",
    failedToLoadStudioManagementData: "Epäonnistui lataa studio hallinta tiedot.",
    failedToModerateComment: "Epäonnistui moderate kommentti.",
    failedToModerateDanmaku: "Epäonnistui moderate danmaku.",
    failedToPrepareVideoDraft: "Epäonnistui valmistele video luonnos.",
    failedToProcessGalleryVideo: "Epäonnistui käsittele galleria video.",
    failedToProcessSuggestion: "Epäonnistui käsittele ehdotus.",
    failedToProcessXRaySuggestion: "Epäonnistui käsittele X-Säde ehdotus.",
    failedToPublishPost: "Epäonnistui julkaise julkaise.",
    failedToReachWebhookEndpointCheck: "Epäonnistui saavuta webhook endpoint (tarkista CORS / palvelin connectivity).",
    failedToReadVideoFileMetadata: "Epäonnistui lue video tiedosto metatiedot.",
    failedToRejectContribution: "Epäonnistui hylkää contribution.",
    failedToReorderCards: "Epäonnistui reorder kortit.",
    failedToRevokeApiKey: "Epäonnistui revoke Rajapinta avain.",
    failedToRevokeWebhook: "Epäonnistui revoke webhook.",
    failedToRollbackToBaseline: "Epäonnistui rollback asti baseline.",
    failedToRotateApiKey: "Epäonnistui kierrä Rajapinta avain.",
    failedToRotateWebhookSecret: "Epäonnistui kierrä webhook salaisuus.",
    failedToRunPreFlightQa: "Epäonnistui suorita Pre-Flight QA media analyysi.",
    failedToSaveABExperiment: "Epäonnistui tallenna /B experiment.",
    failedToSaveInteractiveEvent: "Epäonnistui tallenna interactive tapahtuma.",
    failedToSaveLyrics: "Epäonnistui tallenna lyrics.",
    failedToSaveReleaseSchedule: "Epäonnistui tallenna julkaise aikatauluta.",
    failedToSaveShortRecording: "Epäonnistui tallenna Lyhyt tallennus.",
    failedToSaveVideoChanges: "Epäonnistui tallenna video muutokset.",
    failedToSaveXRayCard: "Epäonnistui tallenna X-Säde kortti.",
    failedToSaveXRayEdit: "Epäonnistui tallenna X-Säde muokkaa.",
    failedToSubmitAppeal: "Epäonnistui lähetä appeal.",
    failedToTriggerWebhookEvent: "Epäonnistui laukaise webhook tapahtuma.",
    failedToUpdateExperimentStatus: "Epäonnistui päivitä experiment tila.",
    failedToUpdateStatus: "Epäonnistui päivitä tila.",
    failedToUpdateWebhookStatus: "Epäonnistui päivitä webhook tila.",
    failedToUploadTrack: "Epäonnistui lataa seuraa.",
    failedToUploadVideoFile: "Epäonnistui lataa video tiedosto.",
    filterAnalyticsVideo: "Suodata analytiikka video",
    filterAttachedTracksList: "Suodata liitetty tracks luettelo",
    filterLanguages: "Suodata kielet...",
    filterThumbnailTranslationsList: "Suodata pikkukuva käännökset luettelo",
    filterTracks: "Suodata tracks...",
    filterVideoType: "Suodata video kirjoita",
    filterVisibility: "Suodata visibility",
    filters: "Suodattimet",
    fixSuggestion: "Korjaa ehdotus:",
    flip: "Flip",
    forward1Second: "Välitä eteenpäin1toinen",
    frameLoopCapture: "Kehys & Loop Tallenna",
    frameSamplingUnsupportedCorsBlocked: "Kehys sampling unsupported / CORS estetty",
    generatingThumbnailSprite: "Luodaan pikkukuva & sprite...",
    goLive: "Siirry Elä",
    h: "h",
    heart: "Sydän",
    hidden: "Piilotettu",
    hideDraft: "Piilota luonnos",
    homeCardPreview: "Etusivu Kortti Esikatselu",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "Minä on arvioitu non-critical varoitukset alla ja edelleen halua asti salli julkaiseminen tämä video.",
    importLrcVttFileToPreview: "Tuo.LRC /.VTT Tiedosto asti Esikatselu",
    impressions: "Impressions:",
    inClientWebviewSpaModeHttp: "-ssa asiakas WebView/SPA tila, HTTP Julkaise deliveries asti ulkoinen endpoints käytä suora fetch ja ovat aihe asti destination endpoint CORS käytäntö. -ssa Pilvi Toiminnot deployments, deliveries suorita palvelin-asti-palvelin ilman CORS rajat.",
    inVideoCards: "-ssa-Video Kortit",
    indonesianDubbing: "Indonesia Dubbing",
    integrationNameEGObsAutomation: "Integraatio nimeä (e.g. OBS Automation)",
    interactiveEventSaved: "Interactive tapahtuma tallennettu!",
    interactiveTimelineEditor: "Interactive Aikajana Editori",
    interactiveVideoBranchingQuizPoll: "Interactive Video (Branching, Tietovisa, Kysely)",
    interactiveVideoAnalytics: "Interactive Video Analytiikka",
    intro: "Intro",
    invalidFile: "Virheellinen tiedosto.",
    invalidShortVideoFormat: "Virheellinen Lyhyt video muoto.",
    isThisVideoMadeForKids: "On tämä video made varten kids? (Pakollinen)",
    issueApiKey: "Ongelma Rajapinta Avain",
    jumpSec: "Hyppää (sec)",
    kuroAnalytics: "Kuro Analytiikka",
    kurotubeCreator: "KuroTube Tekijä",
    kurotubeCreatorChannel: "KuroTube tekijäkanava.",
    kurotubeGuest: "KuroTube Vieras",
    kurotubeStudioEncounteredAnError: "KuroTube Studio Encountered Virhe",
    kurotubeStudioManagementTools: "KuroTube Studio Hallinta Työkalut",
    kurotubeStudioModes: "KuroTube Studio Modes",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio vain displays todellinen metrics alkaen sinun katselukerrat, katseluaika, kommentit, ja tilaukset. Lataa ja katso videosi asti aloita tallennus telemetry.",
    kurotubeZoneCategory: "KuroTube Vyöhyke / Luokka",
    last30Days: "Viimeinen30Päivät",
    last7Days: "Viimeinen7Päivät",
    last90Days: "Viimeinen90Päivät",
    lastUsed: "Viimeinen käytetty:",
    licenseDistributionRights: "Lisenssi & Distribution Oikeudet",
    lighting: "Lighting",
    likes: "tykkäykset",
    limit: "Rajoita",
    liveAudio: "Elä Ääni",
    liveInteractionModerationSyncedSettings: "Elä Interaction & Valvonta (Synkronoitu Asetukset)",
    liveReadinessPremiereSchedule: "Elä Readiness & Ensi-ilta Aikatauluta",
    liveStreamingStatus: "Suoratoisto Tila",
    liveTelemetryStatisticalVerdict: "Elä Telemetry & Statistical Verdict",
    location: "Sijainti",
    locationContentZone: "Sijainti & Sisältö Vyöhyke",
    locationZone: "Sijainti • Vyöhyke",
    lyricsJapanese: "Lyrics (Japani)",
    lyricsContentOrFileIsEmpty: "Lyrics sisältö tai tiedosto on tyhjä.",
    lyricsLabelEGRomajiEnglish: "Lyrics merkitse (e.g., Romaji + Englanti Käännös)",
    lyricsLanguage: "Lyrics kieli",
    lyricsTrackLabel: "Lyrics seuraa merkitse",
    madeForKids: "Made varten Kids",
    madeSpecificallyForKids: "Made erityisesti varten Kids",
    mainThumbnail: "Pää Pikkukuva",
    manageContentPlaylists: "Hallitse Sisältö & Soittolistat",
    manageInteractionsCollaboration: "Hallitse Interactions & Yhteistyö",
    manageSha256HashedApiKeys: "Hallitse SHA-256hashed Rajapinta avaimet, arvioi-rajoitettu Lepo endpoints, ja HMAC-SHA256 kirjautunut webhooks.",
    manageStudio: "Hallitse Studio",
    markAsInstrumentalTrackFor1: "Merkitse kuin Instrumental Seuraa (varten1-napauta Karaoke tila)",
    markAsSpoilerFollowsSpoilerGuard: "Merkitse kuin Juonipaljastus (follows Juonipaljastus Suoja säännöt)",
    markClipAsSpoiler: "Merkitse Leike kuin Juonipaljastus",
    markThisVideoAsGreatFor: "Merkitse tämä video kuin great varten kieli harjoittele kanssa Opiskele Tila, tekstitys vocab tallenna & line looping.",
    markVideoAsSpoilerHeavy: "Merkitse Video kuin Juonipaljastus Heavy",
    max3ThumbnailVariants2Title: "Enint.3pikkukuva variants &2otsikoi variants •95% Z-testaa significance + retention guardrail",
    maxRetries: "Enint. retries:",
    mediaMetadataCheckBeforePublishing: "Media & metatiedot tarkista ennen julkaiseminen",
    mentionChannel: "Mainitse kanava",
    messageCannotBeEmpty: "Viesti ei voida olla tyhjä.",
    mic: "Mic",
    microphoneMuted: "Mikrofoni mykistetty",
    minSamplesVariant: "Väh. Näytteet/Variant:",
    moderationWarning: "Valvonta Varoitus",
    more: "Lisää",
    moveDown: "Siirrä down",
    moveUp: "Siirrä ylös",
    moveZone: "Siirrä Vyöhyke",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, tai MKV • Automaattisesti opens Lisää tiedot näyttö",
    multiPartSeries: "Multi-Osa Sarja",
    mute: "Mykistä",
    muted: "Mykistetty",
    myVideoContainsPaidPromotion: "Minun video sisältää maksullinen promotion",
    newApiKeyShownOnceOnly: "Uusi Rajapinta Avain (Näytetty Kerran Vain)",
    newEpisodeDraftViaApi: "Uusi Jakso Luonnos kautta Rajapinta",
    newPlaylistName: "Uusi soittolista nimeä",
    newPlaylistVisibility: "Uusi soittolista visibility",
    newSeries: "Uusi Sarja",
    newShort: "Uusi Lyhyt",
    newUpdateFromKurotubeStudio: "Uusi päivitä alkaen KuroTube Studio!",
    newUpload: "Uusi Lataa",
    newUploadsAndInteractionsAreDisabled: "Uusi lataukset ja interactions ovat pois käytöstä asti Ylläpitäjä approves sinun appeal.",
    newVideo: "Uusi video",
    noActiveABExperimentsYet: "Ei aktiivinen /B experiments vielä. Avaa video editori -ssa Minun Videot asti aloita variant testing.",
    noApiKeysYetCreateYour: "Ei Rajapinta avaimet vielä. Luo sinun ensimmäinen avain yllä asti käytä Tekijä Lepo endpoints.",
    noChaptersYetClickAddChapter: "Ei luvut vielä. Napsauta Lisää Luku asti jaa video segments.",
    noCommentsOnYourVideosYet: "Ei kommentit päällä videosi vielä.",
    noCommunityPostsForYourChannel: "Ei yhteisö julkaisut varten kanavasi vielä.",
    noCommunityXRaySuggestionsAwaiting: "Ei yhteisö X-Säde ehdotukset awaiting arvioi.",
    noCompletePlaybackSessionsYetTo: "Ei täydellinen toisto istunnot vielä asti rakenna retention curve. Katso yksi videosi päällä Katso sivu varten muutama sekuntia asti tallenna todellinen näytteet.",
    noDanmakuOnYourVideosYet: "Ei danmaku päällä videosi vielä.",
    noEndScreenVideoRecommendationsYet: "Ei lopeta näyttö video suositukset vielä.",
    noIncomingContributionsForYourVideos: "Ei saapuva contributions varten videosi vielä.",
    noInteractiveCardsScheduledAtAny: "Ei interactive kortit aikataulutettu klo mikä tahansa aikaleima vielä.",
    noInteractiveEventsDecisionQuizPoll: "Ei interactive tapahtumat (Decision/Tietovisa/Kysely) tai katsoja responses tallennettu vielä.",
    noInteractiveEventsYet: "Ei interactive tapahtumat vielä.",
    noMatchingChannelsFound: "Ei matching kanavat löytynyt.",
    noPlaylistsYetCreateYourFirst: "Ei soittolistat vielä. Luo sinun ensimmäinen soittolista alla.",
    noPremiereSchedulesYet: "Ei Ensi-ilta Schedules Vielä",
    noRealAnalyticsDataYet: "Ei Todellinen Analytiikka Tiedot Vielä",
    noSavedPlaylistsYet: "Ei tallennettu soittolistat vielä.",
    noSessionRecordsInThisCategory: "Ei istunto tallenteet -ssa tämä luokka vielä.",
    noValidLyricsTimestampsFoundUse: "Ei kelvollinen lyrics timestamps löytynyt (käytä LRC [mm:ss.xx] tai VTT muoto).",
    noValidSubtitleTimeCuesFound: "Ei kelvollinen tekstitys aika cues löytynyt (tukee VTT, SRT, ASS).",
    noVideosInThisFilter: "Ei Videot -ssa Tämä Suodata",
    noVideosOnThisChannelYet: "Ei videot päällä tämä kanava vielä",
    noWebhookEventDeliveriesYet: "Ei webhook tapahtuma deliveries vielä.",
    noXRayCardSuggestionsSubmitted: "Ei X-Säde Kortti ehdotukset lähetetty varten videosi vielä.",
    noXRayCardsForThis: "Ei X-Säde kortit varten tämä video vielä.",
    noItIsNotMadeFor: "Ei, se on ei made varten kids",
    nodeJsExpressWebhookHmacSha256: "Node.js/ Ilmaise webhook HMAC-SHA256 verification",
    nonCriticalWarningsAcknowledgedVideoIs: "Non-critical varoitukset acknowledged. Video on valmis asti julkaise.",
    officialAnimatedSeries: "Virallinen animoitu sarja.",
    on: "ON",
    onlyAdminsOrModeratorsCanExecute: "Vain Admins tai Moderators voi suorita valvonta actions.",
    onlyAdminsOrModeratorsCanProcess: "Vain Admins tai Moderators voi käsittele appeals.",
    onlyTheSha256HashIs: "Vain SHA-256hash on tallennettu -ssa database. Kierrä avain jos menetetty.",
    openAnyVideoInTheContent: "Avaa mikä tahansa video -ssa Sisältö tai Muokkaa & Tracks välilehti, sitten aseta Visibility asti Aikataulutettu / Ensi-ilta.",
    openQa: "Avaa QA",
    openWaitingRoom: "Avaa Odotetaan Huone",
    option: "Vaihtoehto",
    optionalImageUrlHttpsOr: "Valinnainen kuva URL-osoite (https://...tai./...)",
    optionalLinkHttpsOrWatch: "Valinnainen linkitä (https://...tai /katso/...)",
    orient: "Orient",
    originalVideoLanguage: "Alkuperäinen Video Kieli",
    paidPromotionBrand: "Maksullinen promotion & brändi",
    pasteYourBearerApiKeyKrt: "Liitä sinun Bearer Rajapinta avain (krt_elä_...)",
    pathsCompleted: "paths valmis",
    pause: "Keskeytä",
    paused: "Keskeytetty",
    percentageOfViewersRetainedUpTo: "Percentage katsojat säilytetty ylös asti jokainen aikaleima perustuu päällä todellinen toisto näytteet.",
    personalizedAdsCertainFeaturesWillBe: "Personalized ads & certain ominaisuudet olla rajoitettu varten lapsi turvallisuus.",
    pick: "Poimi",
    pickAQuickPhotoOrUpload: "Poimi nopea kuva tai lataa alkaen galleria:",
    pickDeviceVideo: "Poimi Laite Video",
    pickVideoFromGalleryDeviceStorage: "Poimi video alkaen galleria / laite tallennustila",
    playlistCreated: "Soittolista luotu",
    playlistDeleted: "Soittolista poistettu",
    playlistNameEGEpisodes1: "Soittolista nimeä (e.g. Jaksot1-12Kokoelma)",
    playlistNameEGFavoriteAnime: "Soittolista nimeä (e.g., Suosikki Anime2026)",
    playlistTitleCannotBeEmpty: "Soittolista otsikoi ei voida olla tyhjä.",
    playlistVisibility: "Soittolista visibility",
    pleaseSignInFirstToAccess: "Ole hyvä kirjaudu sisään ensimmäinen asti käytä KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Ole hyvä kirjoita sinun appeal syy ensimmäinen.",
    poll: "Kysely",
    pollOptions: "Kysely Vaihtoehdot",
    popularChoicePaths: "Suositut Valinta Paths:",
    post: "Julkaise",
    postAttachment: "Julkaise attachment",
    postDeleted: "Julkaise poistettu",
    practice: "Harjoittele",
    practiceMode: "Harjoittele Tila",
    preFlightQaAnalysisCancelledVideo: "Pre-Flight QA analyysi peruutettu. Video luonnos stays turvallinen.",
    preFlightQaCompletedWithSome: "Pre-Flight QA valmis kanssa joitakin non-critical varoitukset.",
    preFlightQaReady: "Pre-Flight QA Valmis",
    prePublishPreFlightQa: "Pre-Julkaise Pre-Flight QA",
    premiereVideosFeatureACountdownWaiting: "Ensi-ilta videot ominaisuus countdown odotetaan huone ja todellinen-aika livekeskustelu ennen toisto begins.",
    premieresScheduledReleases: "Premieres & Aikataulutettu Releases",
    preparingAddDetailsScreen: "Preparing Lisää tiedot näyttö...",
    preparingThumbnails: "Preparing pikkukuvat...",
    preview: "Esikatselu",
    previewFrom: "Esikatselu alkaen",
    primaryThumbnailDefault: "Ensisijainen Pikkukuva (Oletus)",
    private: "Yksityinen",
    privateVideoDraftTitle: "Yksityinen video luonnos otsikoi",
    privateDraft: "yksityinen/luonnos",
    proposer: "Proposer:",
    public: "julkinen",
    public_2: "Julkinen",
    publicCommunityCircleFeed: "Julkinen • Yhteisö & Piiri Syötä",
    publishClip: "Julkaise Leike",
    publishPost: "Julkaise Julkaise",
    publishVideosToCompareReleaseHour: "Julkaise videot asti vertaa julkaise tunti suorituskyky.",
    published: "Julkaistu",
    publishing: "Julkaiseminen...",
    qaReportIsStaleReRun: "QA ilmoita on stale • Re-suorita ennen julkaiseminen",
    questionOrInteractiveChoicePrompt: "Kysy tai interactive valinta kehota...",
    queueHistory: "Jonota & Historia",
    quizAccuracy: "Tietovisa Accuracy:",
    quizAnswerExplanationShownAfterViewer: "Tietovisa vastaa explanation näytetty jälkeen katsoja answers...",
    quotaOnDeviceProcessing: "Quota & Päällä-Laite Käsitellään",
    range: "alue",
    range15180Seconds: "alue15–180sekuntia",
    rateLimitErrorSchemaWebhookHmac: "Arvioi Rajoita, Virhe Schema & Webhook HMAC Verification",
    reRunQa: "Re-suorita QA",
    readyToEditDetails: "Valmis asti muokkaa tiedot",
    readyToSaveOnUploadSave: "Valmis asti tallenna päällä Lataa/Tallenna",
    realMultiViewerLiveStreamingIs: "Todellinen multi-katsoja suoratoisto on ei simulated tai faked -ssa tämä paikallinen WebView environment koska RTMP/HLS tai WebRTC broadcasting vaatii ulkoinen ingest palvelin ja SFU/CDN.",
    realTimeAnalytics: "Todellinen-Aika Analytiikka",
    realTimeDanmaku: "Todellinen-Aika Danmaku",
    realTimeTimelineReactions: "Todellinen-Aika Aikajana Reaktiot",
    reason: "Syy:",
    recentContent: "Viimeaikainen Sisältö",
    recommendedProductionIntegrationOptions: "Suositellut Production Integraatio Vaihtoehdot:",
    recordingOutputIsEmptyMakeSure: "Tallennus tulosta on tyhjä. Tee varma kamera on aktiivinen tai tuo video alkaen galleria.",
    redeliverySucceeded: "Redelivery succeeded!",
    refreshAnalytics: "Päivitä analytiikka",
    regardlessOfYourLocationYouAre: "Regardless sinun sijainti, sinä ovat legally pakollinen asti comply kanssa Children's Verkossa Tietosuoja Suojaus Act (COPPA) & KuroTube Yhteisön ohjeet.",
    regardlessOfYourLocationYouRe: "Regardless sinun sijainti, you're legally pakollinen asti comply kanssa Children's Verkossa Tietosuoja Suojaus Act (COPPA). Kerro meitä onko sinun sisältö on made varten kids.",
    regularVideo: "Säännöllinen Video",
    releaseScheduleAddedToCalendar: "Julkaise aikatauluta lisätty asti Kalenteri!",
    reload: "Lataa uudelleen",
    reloadStudio: "Lataa uudelleen Studio",
    remixCreation: "Remix luominen",
    removeAudio: "Poista Ääni",
    removeFromQueue: "Poista alkaen jonota",
    removeImage: "Poista kuva",
    removePoll: "Poista Kysely",
    replace: "Korvaa",
    reportNotFound: "Ilmoita ei löytynyt.",
    reselectFile: "Reselect tiedosto",
    responses: "responses",
    restrictCertainChatFeaturesPerCoppa: "Rajoita certain keskustelu ominaisuudet per COPPA käytäntö",
    resume: "Jatka",
    retouch: "Retouch",
    retry: "Retry",
    retryFailed: "Retry epäonnistui.",
    retryAfterWaitSecondsWhenHttp: "Retry-Jälkeen: Odota sekuntia kun HTTP429Arvioi_Rajoitettu on palautettu",
    reviewCommunitySubtitlesDubbingAndX: "Arvioi yhteisö tekstitykset, dubbing, ja X-Säde Tiedot Kortti ehdotukset ennen julkaiseminen asti katso sivu.",
    reviewerNote: "Reviewer Merkitse muistiin:",
    revoked: "Revoked",
    rollbackBaseline: "Rollback Baseline",
    rotate: "Kierrä",
    rotateSecret: "Kierrä Salaisuus",
    rtcpeerconnectionAvailable: "RTCPeerConnection Käytettävissä",
    runABTest: "Suorita /B Testaa",
    running: "Käynnissä...",
    s: "s",
    savePublishCard: "Tallenna & Julkaise Kortti",
    savePublishLyricsTrack: "Tallenna & Julkaise Lyrics Seuraa",
    saveCardChanges: "Tallenna Kortti Muutokset",
    saveDraft: "Tallenna Luonnos",
    saveNewSeries: "Tallenna Uusi Sarja",
    savePlaylist: "Tallenna Soittolista",
    savePrivateDraft: "Tallenna Yksityinen Luonnos",
    saveSchedule: "Tallenna Aikatauluta",
    saveSettings: "Tallenna Asetukset",
    saveThisVideoToYourChannel: "Tallenna tämä video asti kanavasi soittolista kokoelma tai sarja",
    saveWebhook: "Tallenna Webhook",
    sceneContextDescription: "Scene context kuvaus...",
    schedulePremiere: "Aikatauluta & Ensi-ilta",
    scheduleEpisodeRelease: "Aikatauluta Jakso Julkaise",
    scheduleLatestVideoAsPremiere: "Aikatauluta Uusimmat Video kuin Ensi-ilta",
    scheduleNotSet: "Aikatauluta ei aseta",
    scheduled: "Aikataulutettu",
    scheduledReleaseTime: "Aikataulutettu julkaise aika",
    scheduledReleaseTime_2: "Aikataulutettu Julkaise Aika",
    sdhDeafHohSfxSpeakers: "SDH (Deaf/HoH: [SFX] & Speakers)",
    sdhTracksMustBeOfType: "SDH tracks täytyy olla kirjoita tekstitys.",
    searchAiCaptionTargetLanguage: "Hae Tekoäly tekstitys kohdista kieli...",
    searchOrTypeCityCountryE: "Hae tai kirjoita city / maa (e.g. Tokyo, Japani)",
    searchVideoTitleOrZone: "Hae videon otsikko tai vyöhyke...",
    searchingChannels: "Haetaan kanavat...",
    seasonsFor: "Kaudet varten",
    sec: "sec",
    second: "Toinen",
    secondsBeforeEnd: "Sekuntia ennen lopeta",
    select916ShortsVideo: "Valitse9:16Shortsit Video",
    selectASeasonAndVideoFirst: "Valitse kausi ja video ensimmäinen.",
    selectAValidScheduledBroadcastTime: "Valitse kelvollinen aikataulutettu lähetys aika.",
    selectAnImageFilePngJpg: "Valitse kuva tiedosto (PNG/JPG/WebP) varten pikkukuva.",
    selectAnImageFilePngJpg_2: "Valitse kuva tiedosto (PNG/JPG/WebP) varten pikkukuva käännös.",
    selectAtLeastOneValidApi: "Valitse vähintään yksi kelvollinen Rajapinta käyttöoikeus scope.",
    selectAtLeastOneWebhookEvent: "Valitse vähintään yksi webhook tapahtuma kirjoita.",
    selectAudience: "Valitse yleisö",
    selectFiles: "Valitse Tiedostot",
    selectHd169VideoFile: "Valitse HD /16:9video tiedosto alkaen laite",
    selectLanguageForThumbnailTranslation: "Valitse kieli varten pikkukuva käännös",
    selectManually: "Valitse Manually",
    selectMultiPartEpisodes: "Valitse Multi-Osa Jaksot",
    selectRemovedVideo: "Valitse Poistettu Video",
    selectRestEndpoint: "Valitse Lepo Endpoint",
    selectVideoFile: "Valitse video tiedosto",
    selectVideoFilesToUpload: "Valitse video tiedostot asti lataa",
    selected: "valittu",
    seriesDeleted: "Sarja poistettu.",
    seriesId: "Sarja Tunnus",
    seriesTitleEGAzureHorizon: "Sarja otsikoi (e.g. Azure Horizon)",
    sessions: "istunnot",
    setAsPremiere: "Aseta kuin Ensi-ilta",
    setTitleVisibilityAndAudienceCompliance: "Aseta otsikoi, visibility, ja yleisö compliance",
    setUpPremiereCountdown: "Aseta ylös ensi-ilta countdown",
    shareLatestEpisodeAnnouncementsOrGreet: "Jaa uusimmat jakso announcements tai tervehdi sinun fanit...",
    shareStreamLink: "Jaa Striimaa Linkitä",
    shortSeriesSynopsis: "Lyhyt sarja synopsis...",
    shortsVertical916: "Shortsit (Vertical9:16)",
    shortsVideoDuration: "Shortsit Video Kesto",
    shortsVideoDurationSlider15To: "Shortsit video kesto slider15asti180sekuntia",
    show: "Näytä",
    showComment: "Näytä kommentti",
    showCountdownLiveChatRoomBefore: "Näytä countdown & livekeskustelu huone ennen video plays.",
    showDanmaku: "Näytä danmaku",
    showDislikeCount: "Näytä en tykkää laske",
    showLess: "Näytä vähemmän",
    shownWhenAViewerSLanguage: "Näytetty kun katsoja's kieli doesn't on localized pikkukuva.",
    sign: "SIGN",
    signInNow: "Kirjaudu sisään Nyt",
    signInToDeleteVideos: "Kirjaudu sisään asti poista videot.",
    signInToKurotubeStudio: "Kirjaudu sisään asti KuroTube Studio",
    signInToManageUploadQueues: "Kirjaudu sisään asti hallitse lataa queues, video sisältö, retention analytiikka, ja kanava Premieres.",
    signInToSubmitAnAppeal: "Kirjaudu sisään asti lähetä appeal.",
    signLanguageInterpreterPip: "Kirjaudu Kieli Interpreter (PiP)",
    signLanguageTracksMustBeOf: "Kirjaudu Kieli tracks täytyy olla kirjoita video.",
    someTracksFailedToUpload: "Joitakin tracks epäonnistui lataa.",
    splitEpisodeSegmentsSoViewersCan: "Jaa jakso segments joten katsojat voi hyppää asti avain moments",
    standardDubbingAudio: "Vakio Dubbing / Ääni",
    standardKurotubeLicense: "Vakio KuroTube Lisenssi",
    standardSubtitles: "Vakio Tekstitykset",
    standardVideoVersion: "Vakio Video Versio",
    start: "Aloita",
    startSeconds: "Aloita (sekuntia)",
    startPart: "Aloita Osa",
    startTimeForChapter: "Aloita aika varten luku",
    stop: "Pysäytä",
    stopPracticeMode: "Pysäytä harjoittele tila",
    stopShortsRecording: "Pysäytä Shortsit tallennus",
    storageUsed: "Tallennustila käytetty:",
    studioComplianceQuality: "Studio Compliance & Laatu",
    studyFriendly: "Opiskele Friendly",
    studyFriendly_2: "Opiskele-Friendly",
    submitModerationAppeal: "Lähetä Valvonta Appeal",
    subtitleFileIsEmpty: "Tekstitys tiedosto on tyhjä.",
    subtitleLabel: "Tekstitys merkitse",
    subtitleLabelAutoFilledByLanguage: "Tekstitys merkitse (automaattinen-filled tekijänä kieli)",
    subtitleLanguage: "Tekstitys kieli",
    subtitlesVttSrtAssAiCaptions: "Tekstitykset (VTT / SRT / ASS) & Tekoäly Tekstitykset",
    subtitlesAudio: "Tekstitykset & Ääni",
    subtitlesLyricsAudioVideo: "Tekstitykset, Lyrics, Ääni & Video",
    suchAsPaidProductPlacementSponsorships: "Tällainen kuin maksullinen tuote placement, sponsorships, tai endorsements.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Synkronoitu Lyrics & Karaoke (LRC / Enhanced LRC / VTT)",
    tapUploadAboveToSelectA: "Napauta Lataa yllä asti valitse video ja täydellinen sen julkaiseminen tiedot.",
    targetAiSubtitleLanguage: "Kohdista Tekoäly tekstitys kieli",
    tellViewersAboutYourVideoTimestamps: "Kerro katsojat tietoa videosi, timestamps, hyvitykset, tai #tunnisteet",
    testNewUploadEvent: "Testaa uusi_lataus Tapahtuma",
    testThumbnailsTitlesWithStatisticalSignificance: "Testaa pikkukuvat & otsikot kanssa statistical significance",
    testTitlesAndThumbnails: "Testaa otsikot ja pikkukuvat",
    theVideoOwnerDisabledClipCreation: "video omistaja pois käytöstä leike luominen varten tämä video.",
    thereAreNoActiveWarningsOr: "Siellä ovat ei aktiivinen varoitukset tai valvonta sanctions päällä tilisi.",
    thumbnailSubtitles: "Pikkukuva & Tekstitykset",
    thumbnailBUrlData: "Pikkukuva B URL-osoite / tiedot",
    thumbnailCUrlData: "Pikkukuva C URL-osoite / tiedot",
    thumbnailTranslations: "Pikkukuva Käännökset",
    thumbnailVariantC: "Pikkukuva Variant C",
    time: "Aika:",
    timestampSeconds: "Aikaleima (Sekuntia)",
    titleEGFrierenSawanoHiroyuki: "Otsikoi (e.g. Frieren, Sawano Hiroyuki — OST)",
    titleThumbnailABExperiment: "Otsikoi & Pikkukuva /B Experiment",
    titleThumbnailABExperiments: "Otsikoi & Pikkukuva /B Experiments",
    titleThumbnailRolledBackToBaseline: "Otsikoi & pikkukuva rolled takaisin asti baseline.",
    titleThumbnailOrTrackListChanged: "Otsikoi, pikkukuva, tai seuraa luettelo muutettu lähtien viimeinen QA ilmoita. Re-suorita QA ennen julkaiseminen asti pidä tulokset accurate.",
    to: "asti",
    toHelpViewersDiscoverYourVideo: "asti auta katsojat löydä videosi.",
    topicBroadcastNote: "Aihe / Lähetys Merkitse muistiin",
    totalCalls: "Yhteensä Puhelut",
    totalDuration: "Yhteensä Kesto:",
    totalViews: "yhteensä katselukerrat",
    trackRemoved: "Seuraa poistettu",
    trackVersionHistory: "Seuraa Versio Historia",
    unlisted: "listaamaton",
    unlisted_2: "Listaamaton",
    unpin: "Unpin",
    unsupportedVideoFormat: "Unsupported video muoto.",
    upcomingEpisodeTitle: "Upcoming Jakso Otsikoi",
    upload: "Lataa",
    upload1OrMultipleAudioDubs: "Lataa1tai Useita Ääni Dubs",
    upload1OrMultipleVideoDub: "Lataa1tai Useita Video Dub Tracks",
    upload1OrMultipleVttSrt: "Lataa1tai Useita VTT / SRT / ASS Tiedostot",
    uploadFailed: "Lataa epäonnistui",
    uploadFormat: "Lataa Muoto",
    uploadFromGallery: "Lataa alkaen galleria",
    uploadNow: "Lataa Nyt",
    uploadSequentialAnimeTutorialEpisodes: "Lataa sequential anime / opetus jaksot",
    uploadVideosViaTheUploadTab: "Lataa videot kautta Lataa välilehti asti hallitse tiedot, tekstitykset, ja julkaise schedules täällä.",
    uploadingDetails: "Ladataan tiedot...",
    uploadingVideo: "Ladataan video...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Lataukset ovat automaattisesti keskeytetty koska \"Lataa yli Wi-Fi vain\" tila on aktiivinen.",
    uploadsAreSplitInto256Kb: "Lataukset ovat jaa sisään256KB chunks joten he voi safely jatka jos disconnected. Pikkukuva candidates ja etsi sprites ovat extracted suoraan päällä-laite ennen avaaminen Lisää tiedot näyttö.",
    usage: "Käyttö:",
    useTheEditButtonOnEach: "Käytä muokkaa painike päällä jokainen video asti hallitse Visibility, Yleisö COPPA, otsikoi @kanava maininnat, Maksullinen Promotions, Aikajana Luvut, Tekoäly Tekstitykset, ja Lopeta Näytöt.",
    useTheSliderOrLeftRight: "Käytä slider tai poistui/oikea arrow avaimet päällä marker asti siirrä sekuntia.",
    userIsNotAuthenticated: "Käyttäjä on ei authenticated.",
    userNotFound: "Käyttäjä ei löytynyt.",
    variantBThumbnail: "Variant B Pikkukuva",
    variantBTitleMax2Title: "Variant B Otsikoi (Enint.2otsikoi variants yhteensä)",
    versionHistory: "Versio Historia",
    viaInviteLinkOnly: "Kautta kutsu linkitä vain",
    videoCards: "Video Kortit",
    videoChapters: "Video Luvut",
    videoDeleted: "Video poistettu",
    videoDescriptionUpTo10000Characters: "Videon kuvaus ylös asti10000merkit",
    videoDetailsUploadedSaved: "Video tiedot ladattu & tallennettu",
    videoDubbingTrackLanguageVersion: "Video Dubbing Seuraa / Kieli Versio",
    videoDubbingTrackLanguage: "Video dubbing seuraa kieli",
    videoDubbingTracks: "Video Dubbing Tracks",
    videoFrameOptions: "Video Kehys Vaihtoehdot",
    videoFrameSampling: "Video Kehys Sampling",
    videoLocation: "Video Sijainti",
    videoMoodVibeMoodDiscovery: "Video Mood / Vibe (Mood Löytäminen)",
    videoMoodSpoilerProtectionAiLanguage: "Video Mood, Juonipaljastus Suojaus, Tekoäly, Kieli & Tunnisteet",
    videoNotFound: "Video ei löytynyt.",
    videoPassedAllPreFlightQa: "Video läpäisty kaikki Pre-Flight QA checks!",
    videoPreview: "Video Esikatselu",
    videoReadyCompleteDetailsBeforePublishing: "Video valmis! Täydellinen tiedot ennen julkaiseminen.",
    videoRemoval: "Video Removal",
    videoSyncOffsetMilliseconds: "Video synkronoi offset milliseconds",
    videoTagsCommaSeparatedMax20: "Video Tunnisteet (Comma-separated, enint.20)",
    videoTitleIsRequired: "Videon otsikko on pakollinen.",
    videoTitleMustBe100Characters: "Videon otsikko täytyy olla100merkit tai fewer.",
    videoTrackLabel: "Video seuraa merkitse",
    videosCommentsCommunityPosts: "videot, kommentit & yhteisö julkaisut",
    viewAll: "Näytä kaikki",
    viewerClipping: "Katsoja Clipping",
    viewerSuggestions: "Katsoja Ehdotukset",
    viewers: "katsojat",
    views: "katselukerrat",
    visibility: "Visibility",
    warningHistoryAppealStatus: "Varoitus Historia & Appeal Tila",
    warnings: "Varoitukset",
    webhookCreatedCopyYourHmacSigning: "Webhook luotu. Kopioi sinun HMAC signing salaisuus nyt.",
    webhookDeliveryLogNotFound: "Webhook toimitus kirjaa ei löytynyt.",
    webhookDeliveryLogsMax5Retries: "Webhook Toimitus Logs (Enint.5Retries + Dead Kirjain)",
    webhookEnabled: "Webhook käytössä.",
    webhookEndpointUrl: "Webhook Endpoint URL-osoite",
    webhookEndpointUrlIsInvalidOr: "Webhook endpoint URL-osoite on virheellinen tai estetty.",
    webhookHmacSigningSecretShownOnce: "Webhook HMAC Signing Salaisuus (Näytetty Kerran Vain)",
    webhookName: "Webhook Nimeä",
    webhookNameEGDiscordRelay: "Webhook nimeä (e.g. Discord Relay)",
    webhookNameCannotBeEmpty: "Webhook nimeä ei voida olla tyhjä.",
    webhookNotFound: "Webhook ei löytynyt.",
    webhookRevoked: "Webhook revoked.",
    webhookSigningSecretRotated: "Webhook signing salaisuus rotated.",
    webhooksOkDlq: "Webhooks (OK / DLQ)",
    webvttStoredInBlob: "WebVTT tallennettu -ssa blob.",
    whatAreYouWorkingOnShare: "Mitä ovat sinä toimii päällä? Jaa leikkeet, polls, tai sinun uusimmat julkaise...",
    winningVariantAppliedToVideo: "Winning variant käytetty asti video!",
    writeAClearRejectionReasonFor: "Kirjoita tyhjennä rejection syy varten contributor...",
    writeAMessageOrAttachA: "Kirjoita viesti tai liitä kuva/video ensimmäinen.",
    writeFullEpisodeSynopsisKeyChapter: "Kirjoita täysi jakso synopsis, avain luku timestamps, musiikki hyvitykset, viite linkit, tai @mainitse collaborator kanavat...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Toimitus: <tapahtuma_tunnus> (käytä kuin idempotency avain)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Rajoita: Enimmäis pyynnöt per minuutti varten Rajapinta avain",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Jäljellä: Jäljellä quota -ssa aktiivinen ikkuna",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Nollaa: Epoch sekuntia kun quota resets",
    xRayCardCategory: "X-Säde kortti luokka",
    xRayCardEditedPublished: "X-Säde Kortti muokattu & julkaistu.",
    xRayCardUpdated: "X-Säde kortti päivitetty.",
    xRayInfoCards: "X-Säde Tiedot Kortit",
    xRayInfoCardsCommunitySuggestions: "X-Säde Tiedot Kortit & Yhteisö Ehdotukset",
    xRayPublishStatus: "X-Säde julkaise tila",
    xRaySuggestionEditedPublished: "X-Säde ehdotus muokattu & julkaistu.",
    xRaySuggestions: "X-Säde Ehdotukset",
    yesItIsMadeForKids: "Kyllä, se on made varten kids",
    youCanChoose1ImageFor: "Sinä voi valitse1kuva varten valittu kieli, tai valitse useita tiedostot nimetty",
    youDoNotHaveAnySeries: "Sinä tee ei on mikä tahansa sarja vielä. Luo sinun ensimmäinen sarja yllä!",
    youDoNotHavePermissionTo: "Sinä tee ei on käyttöoikeus asti poista tämä video.",
    youDoNotHavePermissionTo_2: "Sinä tee ei on käyttöoikeus asti muokkaa tämä video.",
    yourAccountIsSuspendedBanned: "Tilisi on Keskeytetty (Kielletty)",
    zone: "Vyöhyke:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: "tilit asti hallitse demo seeder, valvonta, käyttäjä palaute, ja tietoturva.",
    demoBadgeOnCards: "\"Demo\" Merkki päällä Kortit",
    demoBadgeShown: "\"Demo\" merkki näytetty.",
    demoFiles: "/demo/ Tiedostot",
    accessDeniedAdminOnly: "Käytä Evätty • Ylläpitäjä Vain",
    accountAppeal: "Tili Appeal",
    accountBanLifted: "Tili kiellä lifted.",
    actionReasonNoteForWarningBan: "Toiminta syy merkitse muistiin (varten varoitus / kiellä)...",
    active: "Aktiivinen",
    actor: "Actor:",
    addHomeBanner: "Lisää Etusivu Banneri",
    addShopItemVirtualCoins: "Lisää Ostele Kohde (Virtuaalinen Kolikot)",
    adminConsole: "Ylläpitäjä Console",
    adminPermissionRequired: "Ylläpitäjä Käyttöoikeus Pakollinen",
    allDemoDocuments: "Kaikki demo asiakirjat",
    andThe: "ja",
    appealApprovedAccountContentRestored: "Appeal hyväksytty & tili/sisältö palautettu.",
    appealRejected: "Appeal hylätty.",
    approve: "Hyväksy",
    approvedByAdmin: "Hyväksytty tekijänä ylläpitäjä",
    auto: "Automaattinen",
    avatarFrame: "Avatar Kehys",
    badgeEGNew: "Merkki (e.g. Uusi)",
    badgeLabel: "Merkki Merkitse",
    banAccount: "Kiellä Tili",
    banned: "BANNED",
    bannerDeleted: "Banneri poistettu.",
    banners: "Banners",
    bannersList: "Banners Luettelo",
    browser: "Selain:",
    coinPrice: "Kolikko Hinta",
    coinReward: "Kolikko Palkitse",
    coinShopItemAdded: "Kolikko Ostele kohde lisätty!",
    coins: "Kolikot",
    consumableItem: "Consumable Kohde",
    cosmeticItemName: "Cosmetic kohde nimeä...",
    create5FeaturedCreatorChannelsKagero: "Luo5suositellut tekijä kanavat (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Arkisto),14alkuperäinen videot (360p–4K,24–240 FPS),12Shortsit, valinnainen dubbing, VTT tekstitykset, luvut & danmaku.",
    createSeasonalEvent: "Luo Seasonal Tapahtuma",
    daily: "Päivittäinen",
    dailyCheckIn: "Päivittäinen Tarkista--ssa",
    danmakuStyle: "Danmaku Tyyli",
    deleteText: "Poista",
    deleteAll: "Poista Kaikki",
    deleteAllDemo: "Poista kaikki demo",
    deleteAllDemoData: "Poista Kaikki Demo Tiedot?",
    deleteDemo: "Poista Demo",
    demoChannels: "Demo Kanavat",
    demoDataGenerationCancelled: "Demo tiedot generation peruutettu.",
    demoDataStatus: "Demo Tiedot Tila",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, nopea lataa, valvonta, palaute & tietoturva.",
    demoVideos: "demo videot",
    description: "Kuvaus",
    device: "Laite:",
    durationDays: "Kesto (päivät)",
    eventAccentColor: "Tapahtuma accent väri",
    eventDeleted: "Tapahtuma poistettu.",
    event: "Tapahtuma:",
    evidence: "Evidence:",
    exampleKurotubeEpisode1Teaser: "Esimerkki: KuroTube Jakso1Teaser",
    excluded: "excluded.",
    expReward: "EXP Palkitse",
    failedToAddShopItem: "Epäonnistui lisää ostele kohde.",
    failedToApproveAppeal: "Epäonnistui hyväksy appeal.",
    failedToApproveVideo: "Epäonnistui hyväksy video.",
    failedToBanTargetAccount: "Epäonnistui kiellä kohdista tili.",
    failedToDeleteBanner: "Epäonnistui poista banneri.",
    failedToDeleteDemoData: "Epäonnistui poista demo tiedot.",
    failedToDeleteEvent: "Epäonnistui poista tapahtuma.",
    failedToDeleteMission: "Epäonnistui poista tehtävä.",
    failedToDeleteReportTarget: "Epäonnistui poista ilmoita kohdista.",
    failedToDeleteShopItem: "Epäonnistui poista ostele kohde.",
    failedToDeleteVideo: "Epäonnistui poista video.",
    failedToDismissReport: "Epäonnistui dismiss ilmoita.",
    failedToHideVideo: "Epäonnistui piilota video.",
    failedToPopulateDemoData: "Epäonnistui populate demo tiedot.",
    failedToRejectAppeal: "Epäonnistui hylkää appeal.",
    failedToSaveBanner: "Epäonnistui tallenna banneri.",
    failedToSaveEvent: "Epäonnistui tallenna tapahtuma.",
    failedToSaveMission: "Epäonnistui tallenna tehtävä.",
    failedToSendWarning: "Epäonnistui lähetä varoitus.",
    failedToUpdateBadgeSetting: "Epäonnistui päivitä merkki asettaminen.",
    failedToUpdateBannerStatus: "Epäonnistui päivitä banneri tila.",
    failedToUpdateEventStatus: "Epäonnistui päivitä tapahtuma tila.",
    failedToUpdateFeedbackStatus: "Epäonnistui päivitä palaute tila.",
    failedToUpdateItemStatus: "Epäonnistui päivitä kohde tila.",
    failedToUpdateMissionStatus: "Epäonnistui päivitä tehtävä tila.",
    failedToUpdateUserBanStatus: "Epäonnistui päivitä käyttäjä kiellä tila.",
    failedToUploadVideo: "Epäonnistui lataa video.",
    featured: "FEATURED",
    featuredContentCuratedByKurotubeAdmins: "Suositellut sisältö curated tekijänä KuroTube admins.",
    feedback: "Palaute",
    feedbackBugReportsInbox: "Palaute & Bug Ilmoitukset Inbox",
    feedbackScreenshotAttachment: "Palaute kuvakaappaus attachment",
    fillDemoData: "Täytä demo tiedot",
    folderWillBeDeletedYourReal: "folder olla poistettu. Sinun todellinen videot pysy turvallinen.",
    followChannel: "Seuraa Kanava",
    hide: "Piilota",
    highlightTitle: "Korosta otsikoi...",
    home: "Etusivu",
    homeBannerAdded: "Etusivu banneri lisätty.",
    ifEmptyAFrameIsAutomatically: "Jos tyhjä, kehys on automaattisesti tallennettu alkaen video.",
    imageUrlOptional: "Kuva URL-osoite (valinnainen)",
    items: "Kohteet",
    kuroOutfit: "Kuro Outfit",
    kurotubeAdminPanel: "KuroTube Ylläpitäjä Paneeli",
    limitedSeasonalEvents: "Rajoitettu Seasonal Tapahtumat",
    loadingAnalyticsSummary: "Ladataan analytiikka yhteenveto...",
    manageMissions: "Hallitse Tehtävät",
    markAsShort916: "Merkitse kuin Lyhyt (9:16)",
    markAsSpoilerHeavy: "Merkitse kuin Juonipaljastus-Heavy",
    markDemoVideosOnTheFeed: "Merkitse demo videot päällä syötä.",
    markResolved: "Merkitse Ratkaistu",
    markReviewed: "Merkitse Arvioitu",
    mediaSize: "Media Koko",
    minLevel: "Väh. Taso",
    missionDeleted: "Tehtävä poistettu.",
    missionTitleEGWatch5: "Tehtävä otsikoi (e.g. Katso5Anime Videot)...",
    moderation: "Valvonta",
    newMissionAdded: "Uusi tehtävä lisätty!",
    noAppealsSubmittedYet: "Ei appeals lähetetty vielä.",
    noBannersSavedYet: "Ei banners tallennettu vielä.",
    noMatchingAuditLogEntriesYet: "Ei matching audit kirjaa merkinnät vielä.",
    noNonDemoAccountsRegisteredYet: "Ei non-demo tilit rekisteröity vielä.",
    noReportsMatchThisFilter: "Ei ilmoitukset vastaa tämä suodata.",
    noSeasonalEventLinkGeneral: "Ei seasonal tapahtuma linkitä (Yleinen)",
    noUserFeedbackMatchesTheFilter: "Ei käyttäjä palaute osumat suodata.",
    noVideosInDatabaseYet: "Ei videot -ssa database vielä.",
    oneTime: "Yksi-Aika",
    openOnly: "Avaa Vain",
    openReports: "Avaa Ilmoitukset",
    or: "tai",
    originalVideoSourcesOfflineFallback: "Alkuperäinen Video Lähteet & Offline Fallback",
    password: "Salasana:",
    pending: "odottaa",
    phase: "Phase:",
    play: "Toista",
    postComment: "Julkaise Kommentti",
    previewToken: "Esikatselu Tunnus",
    profileTheme: "Profiili Teema",
    publishVideo: "Julkaise Video",
    quickInitial1VideoTitleUpload: "Nopea alkuperäinen1video + otsikoi lataa ennen Studio Vaihe7.",
    quickUploadAdmin: "Nopea Lataa (Ylläpitäjä)",
    readOnlyChronologicalTrailForSign: "Lue-vain chronological trail varten kirjaudu-ins, 2FA, istunto revocations, ja arvioi rajat.",
    realAnalyticsNonDemo: "Todellinen Analytiikka (Non-Demo)",
    realChannels: "Todellinen Kanavat",
    realVideos: "Todellinen Videot",
    reject: "Hylkää",
    rejectedByAdmin: "Hylätty tekijänä ylläpitäjä",
    reloadAnalytics: "Lataa uudelleen Analytiikka",
    reportDismissed: "Ilmoita dismissed.",
    reportsQueue: "Ilmoitukset Jonota",
    reviewAppeals: "Arvioi Appeals",
    reviewerNote: "Reviewer merkitse muistiin...",
    role: "Rooli:",
    routeZonesAnime: "Reitti (/vyöhykkeet/anime)",
    route: "Reitti:",
    royaltyFreeVideoCatalog: "Royalty-Maksuton Video Catalog",
    safeToReRunWithoutDuplicates: "Turvallinen asti re-suorita ilman duplicates. Poista demo tiedot jälkeen todellinen videot ovat ladattu -ssa Studio (Vaihe7).",
    saveBanner: "Tallenna Banneri",
    saveMission: "Tallenna Tehtävä",
    searchActionUidUsernameOrSummary: "Hae toiminta, UID, käyttäjänimi, tai yhteenveto...",
    seasonal: "Seasonal",
    seasonalEventNameEGWinter: "Seasonal Tapahtuma Nimeä (e.g. Talvi Reef Gala)...",
    seasonalEventSaved: "Seasonal tapahtuma tallennettu!",
    security: "Tietoturva",
    securityAuditLogImmutable: "Tietoturva Audit Kirjaa (Immutable)",
    selectAVideoAndEnterA: "Valitse video ja syötä otsikoi ensimmäinen.",
    sender: "Sender:",
    shareVideo: "Jaa Video",
    shopItemDeleted: "Ostele kohde poistettu.",
    shortEventDescription: "Lyhyt tapahtuma kuvaus...",
    shortSubtitle: "Lyhyt tekstitys...",
    shortVideoSummary: "Lyhyt video yhteenveto...",
    showingUserFeedbackSubmittedFromSettings: "Näytetään käyttäjä palaute lähetetty alkaen Asetukset (S12-04) ja Ohjekeskus.",
    stickerPack: "Tarra Pakkaa",
    subCategory: "Sub-Luokka",
    switchAccount: "Vaihda Tili",
    tagsCommaSeparated: "Tunnisteet (comma separated)",
    target: "Kohdista",
    targetAccountBanned: "Kohdista tili kielletty.",
    targetDeletedTakenDown: "Kohdista poistettu/otettu down.",
    testAccount: "Testaa tili:",
    thisPageIsOnlyAvailableFor: "Tämä sivu on vain käytettävissä varten",
    thumbnailOptional: "Pikkukuva (Valinnainen)",
    toContinue: "asti jatka:",
    toUpdateToTheLatestSeekable: "asti päivitä asti uusimmat seekable muoto.",
    total: "yhteensä",
    type: "Kirjoita",
    typeDeleteDemoToConfirm: "Kirjoita Poista Demo asti vahvista.",
    unban: "Unban",
    until: "asti",
    uploadVideo: "Lataa video",
    userModeration: "Käyttäjä Valvonta",
    usesOfficialRoyaltyFreeHttpsStreaming: "Käyttää virallinen royalty-maksuton HTTPS suoratoisto lähteet (Wikimedia Commons, Internet Arkisto, Blender Foundation,Video.js) kanssa automatic fallback asti paikallinen leikkeet kun offline.",
    videoApproved: "Video hyväksytty.",
    videoDeleted: "Video poistettu.",
    videoFileMp4Webm: "Video Tiedosto (MP4/WebM) *",
    videoHidden: "Video piilotettu.",
    videoMoodOptional: "Video Mood (Valinnainen)",
    videoTitle: "Videon otsikko *",
    videosShorts: "Videot & Shortsit",
    videosList: "Videot Luettelo",
    views: "Katselukerrat",
    virtualCoinShop: "Virtuaalinen Kolikko Ostele",
    warn: "Varoitta",
    warningSentToUser: "Varoitus lähetetty asti käyttäjä.",
    warnings: "Varoitukset:",
    watchMinutes: "Katso Minuuttia",
    watchVideos: "Katso Videot",
    weekly: "Weekly",
    zone: "Vyöhyke",
  },
  accessibility: {
    poseExpressionVariants: "(Pose/Ilme Variants)",
    aBExperimentsRequire2To: "/B experiments vaadi2asti3variants.",
    buttonsButtonRippleEffect: "Painikkeet (Painike & Ripple Tehoste):",
    closeDrawer: "Sulje drawer",
    closeDrawer_2: "Sulje Drawer",
    closeReactionDuet: "Sulje Reaktio Duet",
    closeVoting: "Sulje Äänestäminen",
    dangerButtonClicked: "Vaara painike clicked!",
    ghostButtonClicked: "Ghost painike clicked!",
    iconbuttonClicked: "IconButton clicked",
    localAccountVerificationEmailUseThe: "Paikallinen tili verification lähetä sähköpostia. Käytä tunnus tai painike alla asti jatka.",
    maximum2TitleVariants: "Enimmäis2otsikoi variants.",
    maximum3ThumbnailVariants: "Enimmäis3pikkukuva variants.",
    openAdminPanel: "Avaa Ylläpitäjä Paneeli",
    openAnyVideoAndTapThe: "Avaa mikä tahansa video ja napauta Opiskele painike alla soitin asti tallenna sanat alkaen tekstitykset.",
    openAnyVideoPlayerToCreate: "Avaa mikä tahansa videosoitin asti luo Markdown aikaleima muistiinpanot tai väri kirjanmerkit päällä etsi palkki.",
    openSlideDrawerDemo: "Avaa Liu'uta Drawer Demo",
    openVoting: "Avaa Äänestäminen",
    outlineButtonClicked: "Outline painike clicked!",
    primaryButtonClicked: "Ensisijainen painike clicked!",
    secondaryButtonClicked: "Secondary painike clicked!",
    toggle: "Kytkin",
    toggleAllIcons: "Kytkin Kaikki Kuvakkeet",
    uploadedSintel1080pBlenderOpenMovie: "Ladattu: Sintel 1080p Blender Avaa Elokuva Arvioi!",
  },
  routes: {
    applicationError: "Sovellus Virhe",
    failedToLoadAdminPanel: "Epäonnistui Lataa Ylläpitäjä Paneeli",
    failedToLoadChannel: "Epäonnistui Lataa Kanava",
    failedToLoadCircleDetails: "Epäonnistui Lataa Piiri Tiedot",
    failedToLoadClipDetails: "Epäonnistui Lataa Leike Tiedot",
    failedToLoadClips: "Epäonnistui Lataa Leikkeet",
    failedToLoadCommunityCircles: "Epäonnistui Lataa Yhteisö Piirit",
    failedToLoadCommunityGuidelines: "Epäonnistui Lataa Yhteisön ohjeet",
    failedToLoadContributionsHub: "Epäonnistui Lataa Contributions Hub",
    failedToLoadConversation: "Epäonnistui Lataa Conversation",
    failedToLoadDataInspector: "Epäonnistui Lataa Tiedot Inspector",
    failedToLoadDevMailbox: "Epäonnistui Lataa Dev Mailbox",
    failedToLoadDigitalWellbeing: "Epäonnistui Lataa Digitaalinen Wellbeing",
    failedToLoadDownloads: "Epäonnistui Lataa Lataukset",
    failedToLoadEmbedPlayer: "Epäonnistui Lataa Upota Soitin",
    failedToLoadFollowing: "Epäonnistui Lataa Seurataan",
    failedToLoadHelpCenter: "Epäonnistui Lataa Ohjekeskus",
    failedToLoadHelpTopic: "Epäonnistui Lataa Auta Aihe",
    failedToLoadHistory: "Epäonnistui Lataa Historia",
    failedToLoadHome: "Epäonnistui Lataa Etusivu",
    failedToLoadKuroReward: "Epäonnistui Lataa Kuro Palkitse",
    failedToLoadKuroShop: "Epäonnistui Lataa Kuro Ostele",
    failedToLoadKurotubeStudio: "Epäonnistui Lataa KuroTube Studio",
    failedToLoadKurowrapped: "Epäonnistui Lataa KuroWrapped",
    failedToLoadLikedVideos: "Epäonnistui Lataa Tykätyt videot",
    failedToLoadMessages: "Epäonnistui Lataa Viestit",
    failedToLoadMyNotes: "Epäonnistui Lataa Minun Muistiinpanot",
    failedToLoadNotifications: "Epäonnistui Lataa Ilmoitukset",
    failedToLoadOnThisDay: "Epäonnistui Lataa Päällä Tämä Päivä Memories",
    failedToLoadPasswordRecovery: "Epäonnistui Lataa Salasanan palautus",
    failedToLoadPasswordReset: "Epäonnistui Lataa Salasana Nollaa",
    failedToLoadPlaylists: "Epäonnistui Lataa Soittolistat",
    failedToLoadPrivacyPolicy: "Epäonnistui Lataa Tietosuojakäytäntö",
    failedToLoadPrivateVault: "Epäonnistui Lataa Yksityinen Holvi",
    failedToLoadProfile: "Epäonnistui Lataa Profiili",
    failedToLoadRegistrationPage: "Epäonnistui Lataa Rekisteröityminen Sivu",
    failedToLoadReleaseSchedule: "Epäonnistui Lataa Julkaise Aikatauluta",
    failedToLoadSearchResults: "Epäonnistui Lataa Hakutulokset",
    failedToLoadSeriesDetails: "Epäonnistui Lataa Sarja Tiedot",
    failedToLoadSeriesHub: "Epäonnistui Lataa Sarja Hub",
    failedToLoadSettings: "Epäonnistui Lataa Asetukset",
    failedToLoadShorts: "Epäonnistui Lataa Shortsit",
    failedToLoadSignInPage: "Epäonnistui Lataa Kirjaudu sisään Sivu",
    failedToLoadSplitView: "Epäonnistui Lataa Jaa Näytä",
    failedToLoadStudyMode: "Epäonnistui Lataa Opiskele Tila",
    failedToLoadStyleGuide: "Epäonnistui Lataa Tyyli Opasta",
    failedToLoadTermsOfService: "Epäonnistui Lataa Käyttöehdot",
    failedToLoadTopic: "Epäonnistui Lataa Aihe",
    failedToLoadVideoPlayer: "Epäonnistui Lataa Videosoitin",
    failedToLoadVirtualCoinAccount: "Epäonnistui Lataa Virtuaalinen Kolikko Tili",
    failedToLoadWatchLater: "Epäonnistui Lataa Katso myöhemmin",
    failedToLoadZones: "Epäonnistui Lataa Vyöhykkeet",
    pageNotFound: "Sivua ei löytynyt",
  },
  gamification: {
    msg_1StreakShield: "(+1Streak Suojaa)",
    streakFreezeActive: "(Streak Freeze aktiivinen!)",
    buy: "+ Osta",
    buyMore: "+ Osta Lisää",
    msg_1StreakFreezeCrystal: "+1Streak Freeze Crystal",
    avatarFrame: "+Avatar Kehys",
    msg_1DayMissed1StreakFreeze: "1päivä missattu —1Streak Freeze automaattinen-suojaa sinun streak tänään.",
    accountIsInactiveOrRestricted: "Tili on ei-aktiivinen tai rajoitettu.",
    activeBoostsNone: "Aktiivinen boosts: Ei mitään",
    activity: "Toiminta",
    allLevels: "Kaikki Tasot",
    alreadyCheckedInToday: "Jo tarkistettu -ssa tänään.",
    angry: "Angry",
    autoArmed: "Automaattinen-Armed",
    avatarPreview: "Avatar Esikatselu",
    awesome: "Awesome!",
    badgeUnlocked: "Merkki Avattu!",
    best: "Paras",
    bonusTidalCyanFrame: "Bonus: Tidal Cyan Kehys",
    buy_2: "Osta",
    buyNow: "Osta Nyt",
    cancelChangeMethod: "Peruuta & Muuta Menetelmä",
    categorySpotlight: "Luokka Spotlight",
    checkStatusSimulatePaymentSuccess: "Tarkista Tila / Simulate Maksu Onnistui",
    checkInFailed: "Tarkista--ssa epäonnistui",
    checkedInToday: "Tarkistettu -ssa Tänään",
    claim: "Lunasta",
    claimed: "Lunastettu",
    claiming: "Claiming...",
    closeBadgeDetails: "Sulje merkki tiedot",
    closeCelebration: "Sulje celebration",
    closeDialog: "Sulje valintaikkuna",
    closePreview: "Sulje esikatselu",
    coinsDayCap: "Kolikot/Päivä Cap",
    common: "Yleinen",
    completeTargetToUnlock: "Täydellinen Kohdista asti Avaa lukitus",
    copied: "Kopioitu!",
    current: "Nykyinen",
    d7Grand: "D7 • Grand",
    dailyCheckIn: "Päivittäinen Tarkista--ssa",
    dailyCoinCap: "Päivittäinen Kolikko Cap",
    date: "Päivämäärä",
    detail: "Tiedot",
    downloadQr: "Lataa QR",
    epic: "Epic",
    equip: "Equip",
    equipNow: "Equip Nyt",
    equipped: "Equipped",
    equippedCosmeticUpdated: "Equipped cosmetic päivitetty!",
    excited: "Excited",
    failedToClaimMission: "Epäonnistui lunasta tehtävä",
    failedToEquipItem: "Epäonnistui equip kohde",
    failedToUpdateProfileShowcase: "Epäonnistui päivitä profiili showcase",
    failedToUseItem: "Epäonnistui käytä kohde",
    filterMonth: "Suodata kuukausi",
    fireShot: "Tuli Shot",
    frame: "Kehys",
    framePreview: "Kehys Esikatselu",
    happy: "Onnellinen",
    instantQrisAllEWallets: "Instant QRIS (Kaikki E-Lompakot)",
    insufficientVirtualCoinsBalance: "Insufficient Virtuaalinen Kolikot saldo.",
    itemIsNotAvailableInThe: "Kohde on ei käytettävissä -ssa ostele.",
    itemNotOwnedInInventory: "Kohde ei owned -ssa inventory.",
    jealous: "Jealous",
    kuroInteractive: "Kuro (Interactive)",
    kuroCostume: "Kuro Costume",
    kuroMascot: "Kuro Mascot",
    kuroRewardNavigation: "Kuro Palkitse Navigointi",
    kuroShop: "Kuro Ostele",
    kuroShopCategories: "Kuro Ostele Luokat",
    kuroShopCategoryCarousel: "Kuro Ostele Luokka Carousel",
    kyuuuTapKuroToChat: "Kyuuu~! Napauta Kuro asti keskustelu!",
    ledger: "Ledger",
    ledgerEntryDetails: "Ledger Merkintä Tiedot",
    legendary: "Legendary",
    levelUp: "Taso Ylös!",
    levels06Roadmap: "Tasot0–6Roadmap",
    limited: "Rajoitettu",
    limitedEvent: "Rajoitettu Tapahtuma",
    list: "Luettelo",
    locked: "Lukittu",
    love: "Rakasta",
    maxLevel: "Enint. Taso",
    minimize: "Minimize",
    missed2DaysCheckInRestarts: "Missattu2+ päivät — tarkista--ssa restarts alkaen Päivä1.",
    missionNotFound: "Tehtävä ei löytynyt.",
    missionProgressHasNotReachedThe: "Tehtävä edisty on ei saavutettu kohdista vielä.",
    missionRewardHasAlreadyBeenClaimed: "Tehtävä palkitse on jo ollut lunastettu varten tämä jakso.",
    mood: "Mood",
    needCoins: "Tarvitse Kolikot",
    newPerksUnlocked: "Uusi Perks Avattu:",
    nextItem: "Seuraava kohde",
    noActiveMissions: "Ei Aktiivinen Tehtävät",
    noBadgesInThisCategory: "Ei Merkit -ssa Tämä Luokka",
    noMatchingOutfitsOrItemsFound: "Ei matching outfits tai kohteet löytynyt.",
    noPublicCatalogVideosFoundYet: "Ei julkinen catalog videot löytynyt vielä.",
    noUnlockedBadgesYet: "Ei Avattu Merkit Vielä",
    notOwned0x: "Ei owned (0x)",
    on: "Päällä",
    onlyAdminsCanDeleteCatalogItems: "Vain Admins voi poista catalog kohteet.",
    onlyAdminsCanManageSeasonalEvents: "Vain Admins voi hallitse seasonal tapahtumat.",
    onlyAdminsCanModifyMissions: "Vain Admins voi muokkaa tehtävät.",
    onlyAdminsCanModifyShopItems: "Vain Admins voi muokkaa ostele kohteet.",
    openKuroBuddy: "Avaa Kuro Buddy",
    outOfStockPurchaseOneFirst: "Ulkopuolelle stock. Osta yksi ensimmäinen -ssa Kuro Ostele.",
    owned: "Owned",
    pet: "Pet",
    pinned: "Kiinnitetty",
    pressFireShotToPreviewLive: "Paina \"Tuli Shot\" asti esikatselu elä flying danmaku",
    previewOnProfileCardBackdrop: "Esikatselu päällä profiili kortti backdrop",
    previousItem: "Edellinen kohde",
    progress: "Edisty",
    purchaseFailed: "Osta epäonnistui",
    rare: "Rare",
    readyToday: "Valmis Tänään",
    recommend: "Suosittele",
    removeFromShowcase: "Poista alkaen Showcase",
    rest: "Lepo",
    rewardsOutfits: "Palkinnot & Outfits",
    sad: "Sad",
    scared: "Scared",
    searchLedger: "Hae ledger...",
    searchOutfitsFramesDanmakuStickers: "Hae outfits, kehykset, danmaku, tarrat...",
    selectKuroMood: "Valitse Kuro Mood:",
    serverVerified: "Palvelin Vahvistettu",
    shopItemNotFound: "Ostele kohde ei löytynyt.",
    showAll: "Näytä Kaikki",
    showAllBadges: "Näytä Kaikki Merkit",
    signInIsRequired: "Kirjaudu sisään on pakollinen.",
    signInToEarnLevel06: "Kirjaudu sisään asti ansaitse Taso0–6EXP, Päivittäinen Tarkista--ssa streaks, tehtävät, ja34illustrated merkit.",
    signInToEquipItems: "Kirjaudu sisään asti equip kohteet.",
    signInToPreviewAndUnlock: "Kirjaudu sisään asti esikatselu ja avaa lukitus Kuro outfits, avatar kehykset, profiili teemat, ja utility kohteet kanssa Virtuaalinen Kolikot.",
    signInToTrackYourVirtual: "Kirjaudu sisään asti seuraa sinun Virtuaalinen Kolikko & EXP saldo.",
    signInWithAnActiveAccount: "Kirjaudu sisään kanssa aktiivinen tili asti lunasta tehtävät.",
    signInWithAnActiveAccount_2: "Kirjaudu sisään kanssa aktiivinen tili asti suorita päivittäinen tarkista--ssa.",
    signInWithAnActiveAccount_3: "Kirjaudu sisään kanssa aktiivinen tili asti ostele.",
    signInWithAnActiveAccount_4: "Kirjaudu sisään kanssa aktiivinen tili asti käytä utility kohteet.",
    sort: "Lajittele:",
    statusUnlocked: "Tila: Avattu!",
    streakFreezeCrystalWorksAutomaticallyTo: "Streak Freeze Crystal toimii automaattisesti asti suojaa sinun streak jos sinä missaa1päivä.",
    streakFreezeCrystals: "Streak Freeze Crystals",
    supportedByAllEWalletsMobile: "Tuettu tekijänä Kaikki E-Lompakot & Mobiili Banking",
    table: "Taulukko",
    tapKuroToSeeReactions: "Napauta Kuro asti näe reaktiot!",
    tapKuro: "Napauta Kuro!",
    tapLevel: "Napauta taso",
    tapTakoOrPickAnExpression: "Napauta Tako tai poimi ilme alla!",
    theme: "THEME",
    thisSeasonalEditionItemIsNo: "Tämä seasonal edition kohde on ei longer aktiivinen.",
    tickle: "Tickle",
    timestamp: "Aikaleima",
    toggleKuroBuddyPanel: "Kytkin Kuro Buddy paneeli",
    totalPayment: "Yhteensä Maksu",
    tryText: "Yritä",
    trySelectingAnotherMissionFilter: "Yritä selecting another tehtävä suodata.",
    unlockThisBadgeFirstToShowcase: "Avaa lukitus tämä merkki ensimmäinen asti showcase se.",
    unlocked: "Avattu",
    upcoming: "Upcoming",
    use: "Käytä",
    utilityItemNotFound: "Utility kohde ei löytynyt.",
    validFor: "Kelvollinen varten:",
    verifiedLedgerEntries: "vahvistettu ledger merkinnät",
    verifyingBankIndonesiaQris: "Vahvistetaan Bank Indonesia QRIS...",
    viewEventMissions: "Näytä Tapahtuma Tehtävät",
    virtualCoins: "Virtuaalinen Kolikot",
    watchVideosPostCommentsOrCheck: "Katso videot, julkaise kommentit, tai tarkista -ssa päivittäinen asti avaa lukitus sinun ensimmäinen merkit.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro on ottaminen5-minuutti nap... Zzz",
    youAlreadyOwnThisCosmeticItem: "Sinä jo omista tämä cosmetic kohde.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1(Paikallinen)",
    accountCreatedPleasePersonalizeYourProfile: "Tili luotu! Ole hyvä personalize profiilisi.",
    accountEmailAddress: "Tili Sähköpostiosoite",
    accountNotFoundToComplete2fa: "Tili ei löytynyt asti täydellinen 2FA verification.",
    addAnotherAccount: "Lisää Another Tili",
    alreadyHaveAnAccount: "Jo on tili?",
    anErrorOccurredWhileProcessingThe: "tapahtui virhe kun käsitellään pyydä.",
    and: "ja",
    animeFanContentCreatorOnKurotube: "Anime fani & sisältö tekijä päällä KuroTube!",
    appTheme: "Sovellus Teema",
    appearanceLanguage: "Ulkoasu & Kieli",
    available: "Käytettävissä",
    backToSignIn: "Takaisin asti Kirjaudu sisään",
    becauseKurotubeRunsOnALocal: "Koska KuroTube runs päällä paikallinen Vaihe2backend, simulated lähetä sähköpostia on ollut lähetetty asti",
    checkingAvailability: "Checking availability...",
    chooseAGoogleAccount: "Valitse Google tili",
    chooseAnActiveKurotubeAccount: "Valitse aktiivinen KuroTube tili",
    chooseYourProfileAvatar: "Valitse Profiilisi Avatar",
    chooseYourVisualThemeAndApp: "Valitse sinun visuaalinen teema ja sovellus kieli",
    closeAccountSwitcher: "Sulje tili switcher",
    closeSignIn: "Sulje kirjaudu sisään",
    confirmNewPassword: "Vahvista Uusi salasana",
    connecting: "Connecting...",
    continue: "Jatka",
    continueThisAction: "jatka tämä toiminta",
    continueToKurotubeWithOneTap: "Jatka asti KuroTube kanssa yksi napauta:",
    continueWatchingAsGuest: "Jatka Katselu kuin Vieras",
    continueWithThisEmail: "Jatka kanssa tämä lähetä sähköpostia",
    createAStrongNewPasswordFor: "Luo vahva uusi salasana varten sinun KuroTube tili",
    createKurotubeAccount: "Luo KuroTube Tili",
    createNewAccount: "Luo Uusi tili",
    creatingAccount: "Luominen tili...",
    currentPasswordIsIncorrect: "Nykyinen salasana on virheellinen",
    darkTheme: "Tumma Teema",
    dateOfBirthMin13Years: "Päivämäärä Birth (Väh..13vuotta vanha)",
    demoAccountsAreForInteractionSimulation: "Demo tilit ovat varten interaction simulation vain ja ei voida olla käytetty asti kirjaudu sisään.",
    demoAccountsCannotBeUsedTo: "Demo tilit ei voida olla käytetty asti kirjaudu sisään.",
    devMailboxDevMailbox: "Dev Mailbox (/dev/mailbox)",
    displayName: "Näyttönimi",
    emailAddress: "Sähköpostiosoite",
    emailOrUsername: "Lähetä sähköpostia tai käyttäjänimi",
    emailOrUsernameNotFound: "Lähetä sähköpostia tai käyttäjänimi ei löytynyt",
    enterOneOfYourUnusedSingle: "Syötä yksi sinun unused yksittäinen-käytä palautuskoodit (e.g. ABCD-1234).",
    enterThe6DigitCodeFrom: "Syötä6-digit koodi alkaen sinun authenticator sovellus.",
    enterYourEmailOrUsername: "Syötä sinun lähetä sähköpostia tai käyttäjänimi...",
    enterYourPassword: "Syötä salasanasi...",
    enterYourRegisteredEmailToReceive: "Syötä sinun rekisteröity lähetä sähköpostia asti vastaanota palautus linkitä",
    exampleSakuraHaruka: "Esimerkki: Sakura Haruka",
    failedToResetPassword: "Epäonnistui nollaa salasana",
    failedToSwitchAccount: "Epäonnistui vaihda tili",
    failedToSwitchProfile: "Epäonnistui vaihda profiili",
    fair: "Fair",
    finishEnterHome: "Viimeistele & Syötä Etusivu",
    forgotPassword: "Unohditko salasanan?",
    forgotPassword_2: "Unohditko salasanan?",
    googleSignInFailedPleaseTry: "Google kirjaudu--ssa epäonnistui. Ole hyvä yritä uudelleen.",
    hidePassword: "Piilota salasana",
    iAgreeToKurotube: "Minä hyväksy asti KuroTube",
    invalidAuthenticatorCode: "Virheellinen authenticator koodi.",
    invalidEmailAddressFormat: "Virheellinen sähköpostiosoite muoto",
    invalidOrAlreadyUsedRecoveryCode: "Virheellinen tai jo käytetty palautuskoodi.",
    joinTheLargestCommunityOfAnime: "Liity largest yhteisö anime tekijät ja katsojat",
    kidsProfile: "Kids Profiili",
    kurotubeUsersMustBeAtLeast: "KuroTube käyttäjät täytyy olla vähintään13vuotta vanha.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube tailor video suositukset päällä sinun etusivu syötä",
    lightTheme: "Vaalea Teema",
    minimum8Characters: "Vähimmäis8merkit...",
    mustBeSignedIn: "Täytyy olla kirjautunut -ssa",
    mustBeSignedInToChange: "Täytyy olla kirjautunut -ssa asti muuta salasana",
    mustBeSignedInToUpdate: "Täytyy olla kirjautunut -ssa asti päivitä profiili",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "Uusi salasana",
    newPasswordMustBeAtLeast: "Uusi salasana täytyy olla vähintään8merkit",
    newToKurotubeCommunity: "Uusi asti KuroTube Yhteisö?",
    noSavedAccountsYetSignIn: "Ei tallennettu tilit vielä. Kirjaudu sisään asti lisää tili.",
    openDevMailbox: "Avaa Dev Mailbox",
    or: "OR",
    password: "Salasana",
    passwordConfirmationDoesNotMatch: "Salasana vahvistus tekee ei vastaa",
    passwordMustBeAtLeast8: "Salasana täytyy olla vähintään8merkit",
    passwordResetLinkSentToDev: "Salasana nollaa linkitä lähetetty asti /dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Salasana nollaa tunnus on virheellinen tai vanhentunut.",
    passwordStrength: "Salasana vahvuus:",
    passwordUpdatedPleaseSignIn: "Salasana päivitetty! Ole hyvä kirjaudu sisään.",
    pickAFavoritePresetCharacterOr: "Poimi suosikki preset hahmo tai lataa sinun omista kuva",
    pleaseEnterAValidEmailAddress: "Ole hyvä syötä kelvollinen sähköpostiosoite",
    pleaseEnterYourDateOfBirth: "Ole hyvä syötä sinun päivämäärä birth (Ikä Käytäntö)",
    pleaseEnterYourDisplayName: "Ole hyvä syötä sinun näyttönimi",
    pleaseEnterYourKurotubeAccountDetails: "Ole hyvä syötä sinun KuroTube tili tiedot.",
    pleaseEnterYourKurotubeEmailOr: "Ole hyvä syötä sinun KuroTube lähetä sähköpostia tai käyttäjänimi",
    pleaseEnterYourPassword: "Ole hyvä syötä salasanasi",
    primaryLanguage: "Ensisijainen Kieli",
    profileNotFound: "Profiili ei löytynyt",
    quickSignInAsNakamaGoogle: "Nopea Kirjaudu sisään kuin Nakama Google",
    recovery: "Palautus",
    recoveryLinkSent: "Palautus Linkitä Lähetetty!",
    registrationFailedPleaseTryAgain: "Rekisteröityminen epäonnistui. Ole hyvä yritä uudelleen.",
    rememberMe: "Muista minua",
    repeatNewPassword: "Toista uusi salasana...",
    resetPassword: "Nollaa Salasana",
    resetTokenNotFoundPleaseCheck: "Nollaa tunnus ei löytynyt. Ole hyvä tarkista sinun linkitä again.",
    savedAccounts: "Tallennettu Tilit",
    selectedAccountWasNotFound: "Valittu tili oli ei löytynyt",
    showPassword: "Näytä salasana",
    signIn: "Kirjaudu sisään",
    signInFailedPleaseVerifyYour: "Kirjaudu sisään epäonnistui. Ole hyvä vahvista sinun credentials.",
    signInHere: "Kirjaudu sisään täällä",
    signInToKurotube: "Kirjaudu sisään asti KuroTube",
    signInWithGoogle: "Kirjaudu sisään googlella",
    signInWithYourKurotubeAccount: "Kirjaudu sisään kanssa sinun KuroTube tili asti toimi vuorovaikutuksessa, tallenna katseluhistoria, ja tuki sinun suosikki tekijät!",
    signOutOfAllAccounts: "Kirjaudu ulos Kaikki Tilit",
    signUp: "Kirjaudu Ylös",
    signUpNow: "Kirjaudu Ylös Nyt",
    signedOutOfAllAccounts: "Kirjautunut ulkopuolelle kaikki tilit",
    signingIn: "Signing -ssa...",
    strong: "Vahva",
    switchAccountProfile: "Vaihda Tili & Profiili",
    termsOfServiceV10: "Käyttöehdot v1.0",
    twoStepVerification: "Two-Astu Verification",
    twoStepVerification2faIsRequired: "Two-astu verification (2FA) on pakollinen varten tämä tili.",
    uniqueUsername: "Ainutlaatuinen Käyttäjänimi",
    updating: "Päivitetään...",
    uploadCustomPhoto: "Lataa Mukautettu Kuva",
    userNotFound: "Käyttäjä ei löytynyt",
    usernameIsInvalidOrAlreadyTaken: "Käyttäjänimi on virheellinen tai jo otettu",
    verificationFailedPleaseCheckYourCode: "Verification epäonnistui. Ole hyvä tarkista sinun koodi.",
    verificationToken: "Verification Tunnus",
    verificationTokenIsInvalidOrExpired: "Verification tunnus on virheellinen tai vanhentunut.",
    verifySignIn: "Vahvista & Kirjaudu sisään",
    verifyUsingYourRegisteredWebauthnPasskey: "Vahvista käyttäen sinun rekisteröity WebAuthn pääsyavain tai laite biometrics.",
    verifyWithPasskey: "Vahvista kanssa Pääsyavain",
    verifyingPasskey: "Vahvistetaan Pääsyavain...",
    veryStrongSecure: "Erittäin Vahva (Suojattu)",
    veryWeak: "Erittäin Heikko",
    welcomeToKurotube: "Tervetuloa asti KuroTube!",
    whatAreYourInterests: "Mitä Ovat Sinun Kiinnostuksen kohteet?",
    youMustAgreeToTheKurotube: "Sinä täytyy hyväksy asti KuroTube Käyttöehdot.",
    yourEmailHasBeenVerifiedPlease: "Sinun lähetä sähköpostia on ollut vahvistettu! Ole hyvä kirjaudu sisään.",
  },
  analytics: {
    activeDays: "aktiivinen päivät",
    activityIndex0100: "Toiminta Hakemisto (0–100)",
    additionalCountriesBreakdown: "Additional Maat Breakdown",
    audienceAnalyticsCards: "Yleisö analytiikka kortit",
    backToYourAudience: "Takaisin asti Sinun Yleisö",
    clipsCreated: "Leikkeet luotu",
    completeBreakdown: "Täydellinen Breakdown",
    downloadPngCard: "Lataa PNG Kortti",
    failedToRenderKurowrappedCard: "Epäonnistui renderöi KuroWrapped kortti.",
    favoriteChannels: "Suosikki Kanavat",
    hourlyViewingDensity: "Hourly Katselu Density",
    hrs: "hrs",
    index0100: "Hakemisto0–100",
    kurowrappedCardIsReadyToShare: "KuroWrapped kortti on valmis asti jaa!",
    latestCreation: "Uusimmat Luominen",
    latestRelease: "Uusimmat Julkaise",
    nextAudienceCard: "Seuraava yleisö kortti",
    notesSaved: "Muistiinpanot tallennettu",
    onThisDayMemories: "Päällä Tämä Päivä Memories",
    openFullBreakdown: "Avaa täysi breakdown",
    peak: "Peak",
    previousAudienceCard: "Edellinen yleisö kortti",
    recentActivity: "Viimeaikainen Toiminta",
    selectKurowrappedYear: "Valitse KuroWrapped vuosi",
    selected: "Valittu",
    sessionDurationDistribution: "Istunto Kesto Distribution",
    shareCard: "Jaa Kortti",
    shares: "Jaot",
    swipeTapAnyCardForFull: "Swipe & napauta mikä tahansa kortti varten täysi tiedot",
    topVideosLiveStreams: "Yläosa Videot & Elä Striimit",
    topZones: "Yläosa Vyöhykkeet",
    totalFollowers: "Yhteensä Seuraajat",
    videosDays: "Videot & Päivät",
    viewCategoryDetails: "Näytä luokka tiedot",
    viewWatchesClipsAchievementsFromThis: "Näytä watches, leikkeet & achievements alkaen tämä päivä -ssa mennyt vuotta",
    watchTime: "Katseluaika",
    watchTime_2: "Katseluaika",
    weeklyActivityDistribution: "Weekly Toiminta Distribution",
    window: "Ikkuna",
    yourAudience: "Sinun Yleisö",
  },
  search: {
    allDurations: "Kaikki Durations",
    allQualities: "Kaikki Qualities",
    allTypes: "Kaikki Tyypit",
    anytime: "Anytime",
    channels: "Kanavat",
    communityCircles: "Yhteisö Piirit",
    contentChannels: "Sisältö & Kanavat",
    duration: "Kesto",
    episode: "Jakso",
    exploreSearchContent: "Tutki & Hae Sisältö",
    followers: "seuraajat",
    hasSubtitlesVtt: "On Tekstitykset (VTT)",
    highestRated: "Highest Arvioitu",
    insideVideoSubtitles: "Sisällä Video (Tekstitykset)",
    long10Min: "Pitkä (>10väh.)",
    medium110Min: "Medium (1-10väh.)",
    members: "jäsenet",
    mostPopular: "Useimmat Suositut",
    mostRelevant: "Useimmat Olennainen",
    multiAudioDubbed: "Multi-Ääni / Dubbed",
    newest: "Uusin",
    noMatchingResults: "Ei Matching Tulokset",
    quality: "Laatu",
    resetFilters: "Nollaa Suodattimet",
    season: "Kausi",
    seasons: "Kaudet",
    seriesSeasons: "Sarja & Kaudet",
    short1Min: "Lyhyt (<1väh.)",
    showAllContent: "Näytä Kaikki Sisältö",
    sortResults: "Lajittele tulokset",
    thisMonth: "Tämä Kuukausi",
    thisWeek: "Tämä Viikko",
    thisYear: "Tämä Vuosi",
    tryDifferentKeywordsOrAdjustDuration: "Yritä eri avainsanat tai adjust kesto, laatu, ja lataa päivämäärä suodattimet.",
    typeWordsOrDialogueSpokenInside: "Kirjoita sanat tai dialogue spoken sisällä videot -ssa hakupalkki yllä asti hyppää straight asti tuo hetki.",
    uploadDate: "Lataa Päivämäärä",
    videoMood: "Video Mood",
    videos: "VIDEOS",
    visitChannel: "Vieraile Kanava",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Aktiivinen istunnot, 2FA & tietosuoja",
    allTopics: "Kaikki Aiheet",
    backToHelpCenter: "Takaisin asti Ohjekeskus",
    clickToUploadScreenshot: "Napsauta asti lataa kuvakaappaus",
    closeTopicExplorer: "Sulje Aihe Explorer",
    configurePipCaptionsDanmaku: "Configure PiP, tekstitykset & danmaku",
    contactUs: "Yhteystieto Meitä",
    describeYourIssueInDetailIncluding: "Kuvaile sinun ongelma -ssa tiedot, mukaan lukien kun se tapahtui tai mikä tahansa virhe viestit...",
    didThisOfficialGuideHelpResolve: "Teki tämä virallinen opasta auta ratkaise sinun ongelma?",
    documentTableOfContents: "Asiakirja taulukko sisällöt",
    expandAllSteps: "Laajenna Kaikki Vaiheet",
    failedToSendSupportMessage: "Epäonnistui lähetä tuki viesti.",
    findGuidesFor60fpsPlaybackDanmaku: "Löydä oppaat varten60FPStoisto, danmaku, tekstitykset, tiliasetukset, ja offline tallennustila.",
    guideCategories: "Opasta Luokat",
    guideStepsCopiedToClipboard: "Opasta vaiheet kopioitu asti clipboard.",
    guideSummary: "Opasta Yhteenveto",
    guidelines: "Ohjeet",
    help: "Auta",
    helpPolicySettings: "Auta & Käytäntö Asetukset",
    helpCategories: "Auta Luokat",
    helpCenter: "Ohjekeskus",
    helpSettings: "Auta Asetukset",
    helpTopicExplorer: "Auta Aihe Explorer",
    helpTopicSearchResults: "Auta Aihe Hakutulokset",
    howCanWeHelp: "Miten voi me auta?",
    issueCategory: "Ongelma Luokka:",
    issueDescription: "Ongelma Kuvaus:",
    kurotubeHelpCenter: "KuroTube Ohjekeskus",
    kurotubeHelpTopicExplorer: "KuroTube Auta Aihe Explorer",
    loadingMoreTopics: "Ladataan lisää aiheet...",
    manageCacheResolution: "Hallitse välimuisti & tarkkuus",
    maximumScreenshotSizeIs5mb: "Enimmäis kuvakaappaus koko on 5MB",
    noMatchingTopicsFound: "Ei Matching Aiheet Löytynyt",
    notHelpful: "Ei Helpful",
    of: "",
    officialGuide: "Virallinen Opasta",
    officialNotesKuroteamTips: "Virallinen Muistiinpanot & KuroTeam Tipit",
    officialPolicyLegalDocuments: "Virallinen Käytäntö & Juridinen Asiakirjat",
    offlineDownloads: "Offline Lataukset",
    openHelpTopicExplorer: "Avaa Auta Aihe Explorer",
    openTopicExplorer: "Avaa Aihe Explorer",
    playerAudio: "Soitin & Ääni",
    pleaseDescribeYourIssueMin8: "Ole hyvä kuvaile sinun ongelma (väh.8merkit)",
    pngJpgUpTo5mb: "PNG, JPG ylös asti 5MB",
    popular: "Suositut",
    popularSearches: "Suositut searches:",
    prerequisitesRequirements: "Edellytykset & Requirements",
    print: "Tulosta",
    privacy: "Tietosuoja",
    questionsAboutThisPolicyContactKurotube: "Kysymykset tietoa tämä käytäntö? Yhteystieto KuroTube Tuki.",
    quickJump: "Nopea Hyppää",
    quickSelfService: "Nopea Self-Palvelu",
    readGuide: "Lue Opasta",
    removeScreenshot: "Poista kuvakaappaus",
    reportAnIssue: "Ilmoita Ongelma",
    screenshotAttachmentOptional: "Kuvakaappaus Attachment (Valinnainen):",
    screenshotPreview: "Kuvakaappaus Esikatselu",
    searchHelpTopics: "Hae auta aiheet",
    searchTopicsDanmakuSubtitlesPip: "Hae aiheet (danmaku, tekstitykset, PiP)...",
    selectACategoryOrSearchStep: "Valitse luokka tai hae astu-tekijänä-astu oppaat",
    sendHelpMessage: "Lähetä Auta Viesti",
    sendTicketScreenshots: "Lähetä ticket & screenshots",
    sendingReport: "Lähetetään Ilmoita...",
    show8PopularTopics: "Näytä8Suositut Aiheet",
    showing: "Näytetään",
    stepByStepProcedure: "Astu-tekijänä-Astu Procedure",
    stillNeedHelpSendAnIssue: "Edelleen tarvitse auta? Lähetä ongelma ilmoita asti virallinen KuroTube tuki tiimi.",
    supportMessageSavedTheKurotubeSupport: "Tuki viesti tallennettu! KuroTube tuki & Ylläpitäjä tiimi voi arvioi se.",
    terms: "Ehdot",
    thankYouForYourFeedback: "Kiitos varten sinun palaute!",
    thankYouForYourFeedbackOur: "Kiitos varten sinun palaute! Meidän tiimi continues improving meidän oppaat.",
    theHelpTopicYouAreLooking: "auta aihe sinä ovat katsominen varten toukokuu on ollut päivitetty tai siirretty.",
    topicNotFound: "Aihe Ei Löytynyt",
    topics: "aiheet",
    topics_2: "Aiheet",
    unableToCopyGuideRightNow: "Ei voida kopioi opasta oikea nyt.",
    viewGuide: "Näytä Opasta",
    yesHelpful: "Kyllä, Helpful",
  },
  misc: {
    more: "...lisää",
    clickToTestActiveStateMicro: "(Napsauta asti testaa aktiivinen ilmoita & micro-animaatio)",
    noManualMeaningAdded: "(Ei manual meaning lisätty)",
    you: "(Sinä)",
    importFontsCssActive: "@tuo fontit.css aktiivinen",
    msg_1ColorPaletteDesignTokens: "1. Väri Palette & Suunnittele Tunnukset",
    msg_2TypographyKurofontShowcase: "2. Typografia & KuroFont Showcase",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako Mascot (Chibi Sininen Octopus)",
    msg_4CustomSvgIconSet26: "4. Mukautettu SVG Kuvake Aseta (26Uniform Kuvakkeet)",
    msg_5ReusableBaseUiComponents: "5. Reusable Perustu UI Komponentit",
    msg_6DigitCodeDoesNotMatch: "6-digit koodi tekee ei vastaa. Varmista laite clock on accurate ja yritä uudelleen.",
    accountIsRestrictedFromCreatingTime: "Tili on rajoitettu alkaen luominen aika capsules.",
    addedToPlaylist: "Lisätty asti soittolista!",
    additionalDetailsOptional: "Additional Tiedot (Valinnainen)",
    allAnimeModernColorTokensKurofont: "Kaikki anime-moderni väri tunnukset, KuroFont typografia, Tako mascot (6poses),26uniform SVG kuvakkeet kanssa micro-animations, ja reusable perustu komponentit varten upcoming vaiheet.",
    animation: "Animaatio",
    animeVideoTitle: "Anime Videon otsikko",
    appLockPinMustBe4: "Sovellus Lukitse Kiinnitä täytyy olla4asti8digits.",
    approveSuggestion: "Hyväksy ehdotus",
    approved: "Hyväksytty",
    approvedSkipSegments: "Hyväksytty Ohita Segments",
    audioSyncCalibration: "Ääni Synkronoi Calibration",
    audioVolumeLevel: "Ääni Äänenvoimakkuus Taso",
    authenticationIsRequiredForThisAction: "Authentication on pakollinen varten tämä toiminta.",
    autoCommunity: "Automaattinen Yhteisö",
    autoSync: "Automaattinen-synkronoi",
    autoplayMustBeMutedMuted1: "Automaattinen toisto (täytyy olla mykistetty / mykistetty=1)",
    autoplayNextVideo: "Automaattinen toisto Seuraava Video",
    avatarsBadgesChipsVideoCard: "Avatars, Merkit, Chips & Video Kortti:",
    backToFullEpisode: "Takaisin asti Täysi Jakso",
    blockedUrl: "Estetty URL-osoite",
    browserDoesNotSupportDuetRecording: "Selain Tekee Ei Tuki Duet Tallennus",
    canvas2dContextIsUnavailable: "Canvas 2D context on ei käytettävissä",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream on ei tuettu -ssa tämä WebView",
    cardRescheduledForTomorrow1Day: "Kortti rescheduled varten huomenna (1-päivä interval).",
    changesSavedSuccessfully: "Muutokset tallennettu onnistuneesti!",
    chapterOrSkipMarkerLabelIs: "Luku tai ohita marker merkitse on pakollinen.",
    chapterTitleEGMainDiscussion: "Luku otsikoi (e.g., Pää Keskustelu)",
    checkbox: "Checkbox",
    chooseOpmlXmlFile: "Valitse.opml /.xml Tiedosto",
    clear: "Tyhjennä",
    clearMailbox: "Tyhjennä mailbox",
    clipTitleIsRequired: "Leike otsikoi on pakollinen.",
    clipsHighlightsAreDisabledByThe: "Leikkeet & Kohokohdat ovat pois käytöstä tekijänä tekijä päällä tämä video.",
    commentsAreDisabledOnThisVideo: "Kommentit ovat pois käytöstä päällä tämä video.",
    communityChaptersSkipMarkers: "Yhteisö Luvut & Ohita Markers",
    communityCircle: "Yhteisö Piiri",
    communityContribution: "Yhteisö Contribution",
    communityHighlights: "Yhteisö Kohokohdat",
    communityHighlightsAreTurnedOffBy: "Yhteisö Kohokohdat ovat käännetty pois päältä tekijänä tekijä varten tämä video.",
    communityTrack: "Yhteisö Seuraa",
    compareTwoVideosSideBySide: "Vertaa two videot sivu tekijänä sivu kanssa valinnainen Mestari Clock synchronization",
    configureIceStunTurn: "Configure ICE STUN Käännä",
    contentCategory: "Sisältö Luokka",
    contentIsLoadedDirectlyFromThe: "Sisältö on ladattu suoraan alkaen paikallinen database. Kirjaudu sisään kuin Ylläpitäjä asti lataa videot tai seed demo tiedot.",
    continueOpening: "Jatka Avaaminen",
    continuePlayback: "Jatka Toisto",
    continueWatchingSeries: "Jatka Katselu Sarja",
    contribute: "Osallistu",
    contributeSubtitleAudioDub: "Osallistu Tekstitys / Ääni Dub",
    contributionsAreDisabledForThisVideo: "Contributions ovat pois käytöstä varten tämä video.",
    controlOriginal: "Hallitse (Alkuperäinen)",
    copyHtmlTags: "Kopioi HTML Tunnisteet",
    copyIframe: "Kopioi Iframe",
    copyJson: "Kopioi JSON",
    copyUrlManuallyFromTheField: "Kopioi URL-osoite manually alkaen kenttä.",
    createFirstClip: "Luo Ensimmäinen Leike",
    createYourFavoriteMomentClipFirst: "Luo sinun suosikki hetki leike ensimmäinen joten yhteisö voi äänestä ja rakenna Kohokohdat Reel.",
    creatorCurated: "Tekijä Curated",
    dataExportedToJson: "Tiedot exported asti JSON",
    databaseResetToDemoData: "Database nollaa asti demo tiedot",
    decisionPoint: "Decision Piste",
    defaultAudio: "Oletus Ääni",
    defaultEmbedAudioTrack: "Oletus upota ääni seuraa",
    defaultEmbedSubtitle: "Oletus upota tekstitys",
    defaultMicrophone: "Oletus Mikrofoni",
    describeTheContextOrTimestampOf: "Kuvaile context tai aikaleima ongelma...",
    describeThisEpisodeOrSongLyrics: "Kuvaile tämä jakso tai kappale lyrics...",
    destinationDomain: "Destination Verkkotunnus",
    devMailbox: "Dev Mailbox",
    disableHighlightsTab: "Poista käytöstä Kohokohdat Välilehti",
    documentId: "Asiakirja Tunnus",
    documents: "Asiakirjat",
    downloadQrSvg: "Lataa QR SVG",
    dueDate: "Due Päivämäärä",
    dueNow: "Due Nyt",
    duplicate: "Duplicate",
    editPlaylist: "Muokkaa soittolista",
    editVocabulary: "Muokkaa vocabulary",
    embedDisabledRestricted: "Upota Pois käytöstä / Rajoitettu",
    embedUrl: "Upota URL-osoite",
    enableDefaultSubtitles: "Ota käyttöön Oletus Tekstitykset",
    endSec: "Lopeta (sec)",
    enterAValidPinToDisable: "Syötä kelvollinen Kiinnitä asti poista käytöstä Sovellus Lukitse.",
    exampleCyberSakuraEpisode01: "Esimerkki: Cyber Sakura Jakso01...",
    exampleEnglishFansub: "Esimerkki: Englanti (Fansub)",
    experimentConfigurationSavedAndStarted: "Experiment configuration tallennettu ja aloitettu.",
    exploreRecommended: "Tutki Suositellut",
    exported: "Exported:",
    feedIsUnavailable: "Syötä on ei käytettävissä.",
    feedUrl: "Syötä URL-osoite",
    followYourFavoriteCreatorsSoTheir: "Seuraa sinun suosikki tekijät joten heidän uusimmat lataukset näy -ssa Seurataan välilehti.",
    formInputsTextControls: "Muodosta Inputs & Teksti Hallintanapit:",
    from: "Alkaen:",
    gearClicked: "Gear clicked",
    goHome: "Siirry Etusivu",
    heightPx: "Height (px)",
    hoverForTooltip: "Hover varten Tooltip",
    iceServerConfigurationPublicStunOptional: "ICE Palvelin Configuration (Julkinen STUN & Valinnainen Käännä)",
    iframeHtmlCode: "Iframe HTML Koodi",
    importOpml20SubscriptionsWith: "Tuo OPML2.0Tilaukset (Kanssa Esikatselu)",
    indexeddbIsNotSupportedInThis: "IndexedDB on ei tuettu -ssa tämä environment",
    infoNotificationDisplayed: "Tiedot ilmoitus näytetty!",
    interactiveDrawer: "Interactive Drawer",
    interactiveEventsMustHaveBetween2: "Interactive tapahtumat täytyy on välillä2ja4valinnat.",
    internetConnectionRestored: "Internet-yhteys palautettu!",
    invalidChoice: "Virheellinen valinta.",
    invalidClipTimeRange: "Virheellinen leike aika alue.",
    invalidDateTimeFormatUseYyyy: "Virheellinen päivämäärä/aika muoto. Käytä YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Virheellinen tapahtuma aikaleima.",
    invalidIanaTimezone: "Virheellinen IANA aikavyöhyke.",
    invalidMoodSelection: "Virheellinen mood valinta.",
    invalidOpmlFileOrBlockedBy: "Virheellinen OPML tiedosto tai estetty tekijänä tietoturva tarkista.",
    invalidSettingsValue: "Virheellinen asetukset arvo.",
    invalidUrlFormat: "Virheellinen URL-osoite muoto",
    jsonCopied: "JSON kopioitu",
    kurotubeFeaturedHighlights: "KuroTube Suositellut Kohokohdat",
    kurotubeFeedRefreshed: "KuroTube syötä päivitetty!",
    kurotubeMyNotesBookmarks: "KuroTube Minun Muistiinpanot & Kirjanmerkit",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube tarvitsee kamera ja mikrofoni käyttöoikeus asti tallenna sinun reaktio alongside alkuperäinen video. kamera ei tallenna automaattisesti asti sinä paina Tallenna.",
    kurotubeShareLink: "KuroTube jaa linkitä",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Alkuperäinen60FPSAnime Video Suoratoisto",
    learning: "Oppiminen",
    leave: "Poistu",
    leftPanel: "Poistui Paneeli",
    less: "vähemmän",
    lightMode: "Vaalea tila",
    likedYourCommentHyperbubbleAnalogSynth: "Tykätty sinun kommentti: \"Hyperbubble analog synth äänet amazing\"",
    link: "Linkitä:",
    localDbRoleSimulationJsonExport: "Paikallinen DB, rooli simulation & JSON vie",
    localVerificationOrPasswordResetEmails: "Paikallinen verification tai salasana nollaa sähköpostit näy täällä.",
    m: "m",
    mailboxCleared: "Mailbox cleared",
    markerAppliedDirectlyToVideo: "Marker käytetty suoraan asti video!",
    markerApprovedMergedIntoVideo: "Marker hyväksytty & merged sisään video!",
    masterClockSynced: "Mestari Clock: Synkronoitu",
    mastered: "Mastered",
    meaning: "Meaning",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder on ei käytettävissä -ssa tämä selain",
    mentionedYouInACommentTakokuro: "Mainittu sinä -ssa kommentti: \"@takokuro tarkista ulos tämä uusi4K50fps fractal!\"",
    micMuted: "Mic Mykistetty",
    microphonePermissionDeniedEnableRecordAudio: "Mikrofoni käyttöoikeus evätty. Ota käyttöön Tallenna_Ääni -ssa Android/selain asetukset.",
    millisecondSyncCalibration: "Millisecond synkronoi calibration",
    moveHighlightDown: "Siirrä korosta down",
    moveHighlightUp: "Siirrä korosta ylös",
    myNotesBookmarks: "Minun Muistiinpanot & Kirjanmerkit",
    newPlaylistName: "Uusi soittolista nimeä...",
    nextEp: "Seuraava Ep",
    nextSlide: "Seuraava liu'uta",
    noDefaultSubtitle: "Ei Oletus Tekstitys",
    noMatchingVocabularyFound: "Ei matching vocabulary löytynyt.",
    noVideoSegmentsToStitch: "Ei video segments asti stitch",
    noVideosInThisCategory: "Ei Videot -ssa Tämä Luokka",
    notAuthorizedToApplyWinner: "Ei authorized asti käytä voittaja.",
    notAuthorizedToModifyThisExperiment: "Ei authorized asti muokkaa tämä experiment.",
    notAuthorizedToRollBackExperiment: "Ei authorized asti roll takaisin experiment.",
    notesExportedToJsonJson: "Muistiinpanot exported asti JSON (.json)",
    notesExportedToMarkdownMd: "Muistiinpanot exported asti Markdown (.md)",
    notesForCreatorOptional: "Muistiinpanot varten Tekijä (Valinnainen)",
    notification: "Ilmoitus",
    now: "Nyt",
    oembed10EndpointResponse: "oEmbed1.0Endpoint Vastaus",
    officialKurotubeChannel: "Virallinen KuroTube kanava.",
    onlyAdminAccountsAreAllowedTo: "Vain Ylläpitäjä tilit ovat sallittu asti käytä tämä nopea lataa ominaisuus.",
    onlyScheduledTimeCapsulesCanBe: "Vain aikataulutettu aika capsules voi olla muokattu.",
    onlyTheVideoCreatorCanManage: "Vain video tekijä voi hallitse Kohokohdat.",
    onlyTheVideoOwnerCanCreate: "Vain video omistaja voi luo /B experiments.",
    onlyTheVideoOwnerCanManage: "Vain video omistaja voi hallitse aikajana reaktiot.",
    onlyTheVideoOwnerOrAdmin: "Vain video omistaja tai ylläpitäjä voi hyväksy ehdotukset.",
    onlyTheVideoOwnerOrAdmin_2: "Vain video omistaja tai ylläpitäjä voi hallitse interactive tapahtumat.",
    oopsSomethingWentWrong: "Oops! Jotain meni pieleen",
    opml20SubscriptionImport: "OPML2.0Tilaus Tuo",
    opmlXmlContents: "OPML XML Sisällöt",
    options: "Vaihtoehdot",
    originalVideo: "Alkuperäinen video",
    pasteOpml20FileContents: "Liitä OPML2.0tiedosto sisällöt täällä (e.g. <opml versio=\"2.0\"><sisältö><outline... /></sisältö></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Henkilökohtainen Markdown muistiinpanot & aikaleima markers tallennettu locally ja hae-indexed",
    playAt: "Toista klo",
    playBoth: "Toista Molemmat",
    playlistLinkCopied: "Soittolista linkitä kopioitu!",
    playlistSavedToYourLibrary: "Soittolista tallennettu asti sinun kirjasto",
    pleaseSelectATrackFileFirst: "Ole hyvä valitse seuraa tiedosto ensimmäinen.",
    pleaseSignInFirstToReport: "Ole hyvä kirjaudu sisään ensimmäinen asti ilmoita sisältö.",
    previewXml: "Esikatselu XML",
    previousSlide: "Edellinen liu'uta",
    privateFeed: "Yksityinen Syötä",
    privateOrScheduledVideosCannotBe: "Yksityinen tai aikataulutettu videot ei voida olla embedded tai jaettu kautta upota.",
    proposeNewMarker: "Propose Uusi Marker",
    publicFeedUrl: "Julkinen Syötä URL-osoite",
    publicModerationApprovedContentOnly: "Julkinen valvonta-hyväksytty sisältö vain",
    publishReactionDuet: "Julkaise Reaktio Duet",
    pullDownToRefreshFeed: "Vedä down asti päivitä syötä",
    questionOrPromptTextIsRequired: "Kysy tai kehota teksti on pakollinen.",
    reEnableHighlights: "Re-ota käyttöön Kohokohdat",
    reaction: "Reaktio",
    reactionDuetNotAllowed: "Reaktio Duet Ei Sallittu",
    reactionDuetPublishedWithOriginalVideo: "Reaktio Duet julkaistu kanssa alkuperäinen video attribution!",
    reactionDuetStudio: "Reaktio Duet Studio",
    reactionDuetTitle: "Reaktio Duet Otsikoi",
    reactions: "reaktiot",
    readingRomaji: "Lukeminen / Romaji",
    readyToAdd: "Valmis asti lisää",
    readyToTalk: "Valmis asti puhu",
    reconnect: "Reconnect",
    reedSolomonQrCode: "Reed-Salomon QR Koodi",
    refreshingVideosFromDatabase: "Refreshing videot alkaen database...",
    rejectSuggestion: "Hylkää ehdotus",
    releaseToRefreshFeed: "Julkaise asti päivitä syötä",
    reportContent: "Ilmoita Sisältö",
    requestingCameraPermission: "Requesting Kamera Käyttöoikeus...",
    resetTheEntireLocalDatabaseAnd: "Nollaa koko paikallinen database ja lataa uudelleen demo tiedot?",
    restartHere: "Käynnistä uudelleen täällä",
    restoreAutomaticSelection: "Palauta Automatic Valinta",
    retake: "Retake",
    rightPanel: "Oikea Paneeli",
    rss20Atom10: "RSS2.0& Atom1.0Syötä",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom feeds ovat vain käytettävissä varten julkinen kokoelmat",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection on ei käytettävissä -ssa tämä WebView environment.",
    saveConfiguration: "Tallenna Configuration",
    savePlaylist: "Tallenna soittolista",
    saveToPlaylist: "Tallenna asti Soittolista",
    saveVocabularyFromTheVideoPlayer: "Tallenna vocabulary alkaen videosoitin, harjoittele kanssa SM-2Flashcards, ja vie sinun Anki CSV deck.",
    searchLanguageEnglishIndonesia: "Hae kieli (Englanti, Indonesia, 日本語...)",
    searchMyNotes: "Hae minun muistiinpanot",
    searchNoteTextBookmarkLabelsOr: "Hae merkitse muistiin teksti, tallenna kirjanmerkki tunnisteet, tai video otsikot...",
    searchWordReadingMeaning: "Hae sana, lukeminen, meaning...",
    selectADocumentToViewJson: "Valitse asiakirja asti näytä JSON tiedot.",
    selectAVideoToPlay: "Valitse video asti toista",
    selectAnEmailToRead: "Valitse lähetä sähköpostia asti lue",
    selectAnOpmlFileOrPaste: "Valitse OPML tiedosto tai liitä OPML XML sisällöt ensimmäinen.",
    selectMicrophone: "Valitse mikrofoni",
    selectReportReason: "Valitse Ilmoita Syy",
    selectRole: "Valitse rooli",
    shareEmbedVideo: "Jaa & Upota Video",
    shareLink: "Jaa linkitä",
    sharePlaylist: "Jaa soittolista",
    shareQrEmbed: "Jaa, QR & Upota",
    showAnswer: "Näytä Vastaa",
    showPlayerControls: "Näytä soitin hallintanapit",
    sideBySide: "Sivu-tekijänä-Sivu",
    signInAsOwnerOrAdmin: "Kirjaudu sisään kuin omistaja tai ylläpitäjä asti arvioi ehdotukset.",
    signInFirst: "Kirjaudu sisään ensimmäinen.",
    signInForStudyMode: "Kirjaudu sisään varten Opiskele Tila",
    signInToApplyTheExperiment: "Kirjaudu sisään asti käytä experiment voittaja.",
    signInToChooseABranch: "Kirjaudu sisään asti valitse branch tai interactive tietovisa.",
    signInToConfigure2faAuthenticator: "Kirjaudu sisään asti configure 2FA authenticator.",
    signInToConfigureVideoHighlights: "Kirjaudu sisään asti configure Video Kohokohdat.",
    signInToCreateAPlaylist: "Kirjaudu sisään asti luo soittolista",
    signInToCreateAndPublish: "Kirjaudu sisään asti luo ja julkaise leikkeet.",
    signInToEditATime: "Kirjaudu sisään asti muokkaa aika kapseli.",
    signInToEnableAppLock: "Kirjaudu sisään asti ota käyttöön Sovellus Lukitse.",
    signInToFollowChannels: "Kirjaudu sisään asti seuraa kanavat.",
    signInToLikeThisVideo: "Kirjaudu sisään asti tykkää tämä video.",
    signInToManageAB: "Kirjaudu sisään asti hallitse /B Experiments.",
    signInToPostAComment: "Kirjaudu sisään asti julkaise kommentti.",
    signInToReactToComments: "Kirjaudu sisään asti reagoi asti kommentit.",
    signInToRegisterAPasskey: "Kirjaudu sisään asti rekisteröidy Pääsyavain.",
    signInToRollBack: "Kirjaudu sisään asti roll takaisin.",
    signInToSaveToWatch: "Kirjaudu sisään asti tallenna asti Katso myöhemmin.",
    signInToScheduleATime: "Kirjaudu sisään asti aikatauluta aika kapseli.",
    signInToSendDanmaku: "Kirjaudu sisään asti lähetä danmaku.",
    signInToSendTimelineReactions: "Kirjaudu sisään asti lähetä aikajana reaktiot.",
    signInToSuggestChaptersOr: "Kirjaudu sisään asti ehdota luvut tai ohita markers.",
    signInToUpdateExperimentStatus: "Kirjaudu sisään asti päivitä experiment tila.",
    signInToVoteForThe: "Kirjaudu sisään asti äänestä varten paras hetki.",
    signInToVoteOnThis: "Kirjaudu sisään asti äänestä päällä tämä video mood.",
    signInWithAnActiveAccount: "Kirjaudu sisään kanssa aktiivinen tili asti julkaise Reaktio Duet.",
    signInWithAnActiveAccount_2: "Kirjaudu sisään kanssa aktiivinen tili asti tallenna Opiskele Tila vocabulary.",
    simulatedVerificationPasswordResetEmails: "Simulated verification & salasana nollaa sähköpostit",
    slider: "Slider",
    sm2Flashcards: "SM-2Flashcards",
    sortVocabulary: "Lajittele vocabulary",
    speaking: "Puhuminen",
    speakingReleaseToMute: "Puhuminen (Julkaise asti mykistä)",
    splitComparisonView: "Jaa Comparison Näytä",
    spoilerGuardAheadOfYourWatch: "Juonipaljastus Suoja: ahead sinun katso edisty (Napauta asti paljasta)",
    startSec: "Aloita (sec)",
    startAtSpecificTimeT: "Aloita klo tietty aika (?t=)",
    startDuetRecording: "Aloita Duet Tallennus",
    startRecommendedVideosAutomatically: "Aloita suositellut videot automaattisesti",
    startSeconds: "Aloita sekuntia",
    started4k60fpsPremiereWorldWildlife: "Aloitettu4K60FPSEnsi-ilta: Maailma Wildlife Dokumentti",
    stopReviewDuet: "Pysäytä & Arvioi Duet",
    storageFullWhileAssemblingVideoFree: "Tallennustila täysi kun assembling video. Maksuton ylös paikallinen tila ja retry.",
    studyModeStudySm2: "Opiskele Tila (Opiskele & SM-2)",
    submitContribution: "Lähetä Contribution",
    submitReport: "Lähetä Ilmoita",
    submitTrackContribution: "Lähetä Seuraa Contribution",
    subscribeChannel: "Tilaa Kanava",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Tekstitys-tallennettu vocabulary & spaced repetition flashcards",
    successToast: "Onnistui Toast",
    suggestChaptersSkipIntroOutroVote: "Ehdota luvut, ohita intro/outro, äänestä, tai hyväksy kuin omistaja",
    suggestionRejected: "Ehdotus hylätty.",
    switchTestAccount: "Vaihda Testaa Tili",
    switchToAdminDemoAccount: "Vaihda asti Ylläpitäjä / Demo Tili",
    tabs: "Välilehdet",
    takoMascotKawaiiModernComponents: "Tako Mascot & Kawaii-Moderni Komponentit",
    tapCardToRevealMeaningReading: "Napauta kortti asti paljasta meaning, lukeminen & context sentence",
    targetLanguage: "Kohdista Kieli",
    technicalDetails: "Tekninen tiedot",
    theCreatorHasDisabledCommunityContributions: "tekijä on pois käytöstä yhteisö contributions varten tämä video.",
    theHighlightsTabIsDisabledFor: "Kohokohdat välilehti on pois käytöstä varten tämä video.",
    theOriginalCreatorDisabledReactionDuet: "alkuperäinen tekijä pois käytöstä Reaktio Duet käyttöoikeudet varten tämä video.",
    theOriginalVideoCreatorDisabledReaction: "alkuperäinen video tekijä pois käytöstä Reaktio Duet käyttöoikeudet varten tämä video.",
    theVideoOwnerHasDisabledEmbedding: "video omistaja on pois käytöstä embedding varten tämä sisältö.",
    theVotingPeriodForBestMoments: "äänestäminen jakso varten paras moments päällä tämä video on suljettu.",
    thisDeviceBrowserDoesNotSupport: "Tämä laite/selain tekee ei tuki WebRTC mikrofoni syöte.",
    thisIsAFriendlyAnimeTooltip: "Tämä on friendly anime tooltip!",
    thisSideDrawerCanBeUsed: "Tämä sivu drawer voi olla käytetty varten soittolistat, katso-myöhemmin queues, tai nopea asetukset.",
    thisTotpCodeHasAlreadyBeen: "Tämä TOTP koodi on jo ollut käytetty. Odota varten seuraava30-toinen koodi.",
    thisVideoIsUnavailableForEmbedding: "Tämä video on ei käytettävissä varten embedding due asti valvonta tila.",
    tied: "Tied",
    timeCapsuleIsNoLongerIn: "Aika kapseli on ei longer -ssa aikataulutettu tila.",
    timeCapsuleLengthMustBe1500: "Aika kapseli pituus täytyy olla1500merkit tai vähemmän.",
    timeCapsuleTextMustBe1: "Aika kapseli teksti täytyy olla1asti1500merkit.",
    timeCapsuleUnlockTimeMustBe: "Aika kapseli avaa lukitus aika täytyy olla -ssa tulevaisuus.",
    timedOutReadingVideoMetadataOr: "Timed ulos lukeminen video metatiedot tai tiedosto on corrupted.",
    timelineReactionsAreDisabledByThe: "Aikajana reaktiot ovat pois käytöstä tekijänä video omistaja.",
    timingSyncNotesTranslationGlossaryOr: "Ajoitus synkronoi muistiinpanot, käännös glossary, tai hyvitykset...",
    to: "Asti:",
    tokenCode: "Tunnus Koodi",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator on ei aktiivinen päällä tämä tili.",
    totpCodeOrPasswordVerificationIs: "TOTP koodi tai salasana verification on pakollinen asti poista käytöstä 2FA.",
    trackLabel: "Seuraa Merkitse",
    trendingTopics: "Nousussa Aiheet",
    trimClipBeforePublishing: "Leikkaa Leike Ennen Julkaiseminen",
    tryPickingAnotherCategoryOrReset: "Yritä picking another luokka tai nollaa suodata asti Kaikki.",
    turnTurnYourdomainCom3478Optional: "käännä:käännä.yourdomain.com:3478(valinnainen)",
    unknownLimitedContainerMetadataInBrowser: "Tuntematon (rajoitettu container metatiedot -ssa selain)",
    unlockTimeMustBeInThe: "Avaa lukitus aika täytyy olla -ssa tulevaisuus.",
    unlockingNow: "Unlocking nyt",
    unmatched: "Unmatched",
    unrecognizedEncryptedTotpKeyFormat: "Tunnistamaton salattu TOTP avain muoto.",
    unsupportedPhotoFormatUsePngJpg: "Unsupported kuva muoto. Käytä.png,.jpg,.jpeg,.heic, tai.gif.",
    unsupportedReactionEmoji: "Unsupported reaktio emoji.",
    uploadAudioDubFileMp3Wav: "Lataa Ääni Dub Tiedosto (.mp3,.wav,.ogg,.m4,.webm)",
    uploadSubtitleFileVttSrtAss: "Lataa Tekstitys Tiedosto (.vtt,.srt,.ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Käytä kuulokkeet/earphones kun tallennus joten alkuperäinen video ääni tekee ei syötä takaisin sisään sinun mikrofoni.",
    userAvatar: "Käyttäjä Avatar",
    usesPublicStunByDefaultFor: "Käyttää julkinen STUN tekijänä oletus varten P2P. Varten strict NAT poikki networks, syötä sinun omista Käännä credentials (ei koskaan hardcoded -ssa sovellus).",
    validationGoesHere: "Vahvistus siirtyy täällä...",
    verification: "Verification",
    verifyAccount: "Vahvista Tili",
    video: "video",
    videoCardClicked: "Video Kortti clicked!",
    videoDescriptionSynopsis: "Videon kuvaus & Synopsis",
    videoFileCouldNotBeDecoded: "Video tiedosto voisi ei olla decoded tekijänä selain soitin.",
    videoIsUnavailableForHighlightVoting: "Video on ei käytettävissä varten korosta äänestäminen.",
    videoIsUnavailableForTimeCapsules: "Video on ei käytettävissä varten aika capsules.",
    videoLinkQrCode: "Video linkitä QR koodi",
    viewAllCategories: "Näytä kaikki Luokat",
    viewerReactionDensityMapOnTimeline: "Katsoja reaktio density kartta päällä aikajana",
    vocabulary: "Vocabulary",
    vocabularyUpdated: "Vocabulary päivitetty.",
    voiceRoomAccessDenied: "Ääni huone käytä evätty.",
    voteForTopMomentClipsFrom: "Äänestä varten yläosa hetki leikkeet alkaen tämä jakso asti ominaisuus -ssa Kohokohdat Reel.",
    votingClosed: "Äänestäminen Suljettu",
    votingOpen: "Äänestäminen Avaa",
    watchNow: "Katso Nyt",
    watchRoomVoiceChat: "Katseluhuone Ääni Keskustelu",
    widthPx: "Leveys (px)",
    word: "Sana",
    youDoNotHavePermissionTo: "Sinä tee ei on käyttöoikeus asti muokkaa tämä aika kapseli.",
    yourAccountIsRestrictedFromVoting: "Tilisi on rajoitettu alkaen äänestäminen.",
    yourReportHasBeenSentTo: "Sinun ilmoita on ollut lähetetty asti KuroTube valvonta tiimi.",
    yourStoryPathMap: "Sinun Tarina Polku Kartta",
    daySun: "Sun",
    dayMon: "Mon",
    dayTue: "Tue",
    dayWed: "Wed",
    dayThu: "Thu",
    dayFri: "Fri",
    daySat: "Sat",
    sleepModeActiveAutoplayPaused: "Nuku tila aktiivinen — automaattinen toisto keskeytetty.",
    loopRecordingEmptyCors: "Loop tallennus on tyhjä. Tee varma video on toistetaan ja tukee CORS.",
    noEffect: "Ei Tehoste",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Sakura Kehys",
    studioVignette: "Studio Vignette",
    calculating: "Calculating...",
    fileWord: "tiedosto",
    msg_28Days: "28Päivät",
    welcomeYourCommunity: "Tervetuloa Sinun Yhteisö",
    inviteFollowersToStartADiscussion: "Kutsu seuraajat asti aloita keskustelu tekijänä julkaiseminen valmis-asti-käytä studio tervetuloa viesti.",
    useTemplate: "Käytä Malli",
    pinFeaturedPost: "Kiinnitä Suositellut Julkaise",
    highlightReleaseSchedulesOrYourLatest: "Korosta julkaise schedules tai sinun uusimmat kysely klo erittäin yläosa yhteisö syötä.",
    managePin: "Hallitse Kiinnitä",
    growYourCommunity: "Kasva Sinun Yhteisö",
    inviteMoreFansToJoinBy: "Kutsu lisää fanit asti liity tekijänä jakaminen kanavasi yhteisö hub linkitä.",
    publicCreatorOnly: "Julkinen • Tekijä Vain",
    creatorOnlyPostsModeActive: "Tekijä-vain julkaisut tila aktiivinen",
    creatorOnly: "Tekijä Vain",
    myPosts: "Minun julkaisut",
    saveModerationSettings: "Tallenna Valvonta Asetukset",
    promoteToModerator: "Edistä asti Valvoja",
    memberMutedFor15Minutes: "Jäsen mykistetty varten15minuuttia.",
    mute15Minutes: "Mykistä15minuuttia",
    notFound: "Ei Löytynyt",
    noNotifications: "Ei ilmoitukset",
    tapToExpand: "Napauta asti laajenna",
    mentionMessageCollapsedTapToShow: "Mainitse (@) viesti collapsed — Napauta asti näytä",
    kidsProfile: "+ Kids Profiili",
    darkDefault: "Tumma (Oletus)",
    light: "Vaalea",
    amoledPureBlack: "AMOLED Pure Black",
    highContrastWcagAaa: "Korkea Kontrasti (WCAG AAA)",
    fullAnimations: "Täysi Animations",
    reducedMotion: "Vähennetty Liike",
    offNoTransitions: "Pois päältä (Ei Transitions)",
    msg_56pxLarge: "56px (Suuri)",
    comfortableDefault: "Comfortable (Oletus)",
    shortcutGuide: "Shortcut \"?\" Opasta",
    smooth60fps: "Smooth 60fps",
    batterySaver: "Akku Saver",
    maxQuality: "Enint. Laatu",
    quietHoursOff: "Hiljainen Tuntia: Pois päältä",
    viewer: "Katsoja",
    incognitoOff: "Incognito pois päältä",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Pääsyavaimet, Sovellus Lukitse Kiinnitä & Istunnot",
    preferNotToSay: "Suosi ei asti sano",
    apply: "Käytä",
    thatNicknameIsReservedOrDisallowed: "Tuo nickname on varattu tai disallowed.",
    saveAvatar: "Tallenna Avatar",
    month: "Kuukausi",
    standby: "Standby",
    deviceSettings: "Laite Asetukset",
    disabledAll: "Pois käytöstä Kaikki",
    highBetterQualityClearerImages: "Korkea (Parempi laatu, clearer kuvat)",
    autoRecommended: "Automaattinen (suositellut)",
    adjustsToGiveYouTheBest: "Adjusts asti anna sinä paras koe varten sinun conditions",
    higherPictureQuality: "Higher kuva laatu",
    usesMoreData: "Käyttää lisää tiedot",
    dataSaver: "Tiedot saver",
    lowerPictureQuality: "Laske kuva laatu",
    higherAudioQuality: "Higher äänen laatu",
    availableForSomeVideosWithKurotube: "Käytettävissä varten joitakin videot kanssa KuroTube Premium. Käyttää lisää tiedot.",
    usesLessData: "Käyttää vähemmän tiedot",
    enableAutoPlay: "Ota käyttöön Automaattinen-Toista",
    autoPlayOnWiFiData: "Automaattinen-Toista päällä Wi-Fi/Tiedot-Maksuton/Mobiili",
    default: "Oletus",
    browserPictureInPictureApiIs: "Selain Kuva--ssa-Kuva Rajapinta on ei käytettävissä päällä tämä selain; fallback mini-soitin stays aktiivinen.",
    standardMode: "Vakio Tila",
    autoBalanceVolumeBetweenDifferentVideos: "Automaattinen-saldo äänenvoimakkuus välillä eri videot",
    highDynamicMode: "Korkea Dynamic Tila",
    retainMoreSoundDetailsButVolume: "Säilytä lisää ääni tiedot, mutta äänenvoimakkuus on smaller",
    downloadVideosToSdCardNo: "Lataa videot asti SD kortti (ei removable SD kortti havaittu päällä tämä laite)",
    supporterRanksTierBadges: "Supporter Ranks & Tier Merkit",
    activeViewersBuildChannelLoyaltyPoints: "Aktiivinen katsojat rakenna kanava loyalty pisteet aikana KuroTube elä broadcasts asti näy päällä yläosa supporter taulu ja näytä kanava tier merkit. Turning tämä pois päältä hides sinun sijoita päällä taulu ja disables tier merkit.",
    liveWatchExpBonus: "Elä Katso EXP Bonus",
    yourKurotubeAccountSteadilyEarnsBonus: "Sinun KuroTube tili steadily earns bonus EXP kun actively katselu ongoing elä striimit.",
    liveGiftStickerHighlights: "Elä Lahja & Tarra Kohokohdat",
    animatedStickerMilestonesAndKurocoinSupport: "Animoitu tarra milestones ja KuroCoin tuki lahjat lähetetty aikana lähetys näy kuin korostettu huomautukset -ssa striimaa keskustelu syötä.",
    copyDiagnosticInfo: "Kopioi Diagnostic Tiedot",
    submitFeedback: "Lähetä Palaute",
    notYetCertified: "Ei Vielä Certified",
    msg_15Minutes: "15minuuttia",
    msg_30Minutes: "30minuuttia",
    msg_60Minutes: "60minuuttia",
    msg_120Minutes: "120minuuttia",
    postUnpinned: "Julkaise unpinned.",
    readMore: "...Lue lisää",
    postPublishedSuccessfully: "Julkaise julkaistu onnistuneesti!",
    showSceneStrip: "Näytä Scene Strip",
    controlA: "Hallitse ()",
    variantB: "Variant B",
    variantC: "Variant C",
    aBExperimentDraftSaved: "/B experiment luonnos tallennettu.",
    addVariantC: "+ Lisää Variant C",
    optionAExploreNorthCorridor: "Vaihtoehto — Tutki Pohjois- Corridor",
    optionBReturnToMainDeck: "Vaihtoehto B — Palaa asti Pää Deck",
    startingPreFlightQa: "Aloitetaan Pre-Flight QA...",
    startPreFlightQa: "Aloita Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Kaikki checks läpäisty kanssa ei varoitukset",
    requiresAudioDecodeVideoMetadata: "Vaatii ääni decode + video metatiedot",
    totalViews: "Yhteensä Katselukerrat",
    avgWatchTime: "Avg Katseluaika",
    interactionsReactions: "Interactions & Reaktiot",
    channelFollowers: "Kanava Seuraajat",
    trafficSources: "Liikenne Lähteet",
    viewerDevices: "Katsoja Laitteet",
    estimatedRegionCountryLocale: "Estimated Alue / Maa (Locale)",
    submitAppealRequest: "Lähetä Appeal Pyydä",
    showMore: "Näytä lisää",
    anyoneCanSearchForAndView: "Anyone voi hae varten ja näytä",
    anyoneWithTheLinkCanView: "Anyone kanssa linkitä voi näytä",
    onlyYouAndPeopleYouChoose: "Vain sinä ja ihmiset sinä valitse voi näytä",
    pickADateAndTimeTo: "Poimi päivämäärä ja aika asti tee videosi julkinen tai Ensi-ilta",
    private: "yksityinen",
    createAdd: "Luo & Lisää",
    webhookPaused: "Webhook keskeytetty.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Toimitus yritetty ja logged (tarkista endpoint CORS/palvelin jos tila on retrying).",
    usageTester: "Käyttö & Tester",
    documentation: "Documentation",
    neverUsed: "Ei koskaan käytetty",
    enable: "Ota käyttöön",
    sendRequest: "Lähetä Pyydä",
    localAudioReady: "Paikallinen ääni valmis",
    cameraUnavailable: "Kamera Ei käytettävissä",
    less_2: "Vähemmän",
    notMadeForKids: "Ei Made varten Kids",
    practiceMode: "Harjoittele tila",
    holdRiskyChatMessagesForReview: "Pidä risky keskustelu viestit varten arvioi",
    showTopFansLeaderboardDuringLive: "Näytä Yläosa Fanit leaderboard aikana elä",
    grantWatchTimeExpToViewers: "Myönnä katso-aika EXP asti katsojat",
    showLiveMilestoneCelebrations: "Näytä elä milestone celebrations",
    permissionRequired: "Käyttöoikeus pakollinen",
    reviewContributions: "Arvioi Contributions",
    commentsDanmaku: "Kommentit & Danmaku",
    communityPosts: "Yhteisö Julkaisut",
    hideComment: "Piilota kommentti",
    hideDanmaku: "Piilota danmaku",
    attachImageOptional: "Liitä Kuva (Valinnainen)",
    shortsVideo: "Shortsit Video",
    manageContent: "Hallitse Sisältö",
    retentionViewsPerformance: "Retention, katselukerrat & suorituskyky",
    uploadQueue: "Lataa Jonota",
    chunkedMultiPartUploads: "Chunked & multi-osa lataukset",
    premiereSchedule: "Ensi-ilta Aikatauluta",
    configureCountdownWaitingRoom: "Configure countdown & odotetaan huone",
    statusAppeals: "Tila & Appeals",
    policyAccountReviews: "Käytäntö & tili arvostelut",
    deviceAudio: "Laite Ääni",
    addSound: "Lisää ääni",
    startShortsRecording: "Aloita Shortsit tallennus",
    heldWiFiOnlyUploadIs: "Held (Wi-Fi-vain lataa on käytössä -ssa Tiedot Tallennetaan Asetukset)",
    auto169HdRatioDetection: "Automaattinen (16:9HD / Ratio Detection)",
    selectVideosToUpload: "Valitse videot asti lataa",
    recommendedForRegularVideosAutoShorts: "Suositellut varten säännöllinen videot & automaattinen-Shortsit",
    publishedDirectlyToTheKurotubeShorts: "Julkaistu suoraan asti KuroTube Shortsit syötä",
    groupSequentialEpisodesP1P2Etc: "Ryhmä sequential jaksot (P1, P2, jne..)",
    watchRelatedEpisode: "Katso liittyvä jakso",
    aiDisclosure: "Tekoäly disclosure",
    tags: "Tunnisteet",
    includesPaidPromotion: "Sisältää maksullinen promotion",
    uploadSubtitlesOrAutoGenerate: "Lataa Tekstitykset tai Automaattinen-luo",
    manageMultiLanguageDubbing: "Hallitse multi-kieli dubbing",
    manageVideoVersions: "Hallitse video versiot",
    thumbnailsPerLanguage: "Pikkukuvat per kieli",
    manageVideoChapters: "Hallitse video luvut",
    passedAllPreFlightQaChecks: "Läpäisty kaikki Pre-Flight QA checks",
    xRayCardAdded: "X-Säde kortti lisätty.",
    addNewXRayCard: "Lisää Uusi X-Säde Kortti",
    addXRayCard: "Lisää X-Säde Kortti",
    suggestionSubmittedForCommunityVotingOwner: "Ehdotus lähetetty varten yhteisö äänestäminen & omistaja approval.",
    labelEGAnimeIntroEnd: "Merkitse (e.g., Anime Intro / Lopeta Hyvitykset)",
    pending: "Odottaa",
    removedFromPlaylist: "Poistettu alkaen soittolista",
    linkQr: "Linkitä & QR",
    embed: "Upota",
    signInToSaveStudyVocabulary: "Kirjaudu sisään asti tallenna opiskele vocabulary.",
    captureVocabularyLoopLine: "Tallenna Vocabulary & Loop Line",
    saveVocabularyStudyMode: "Tallenna Vocabulary (Opiskele Tila)",
    moment: "Hetki",
    closeVocabularyForm: "Sulje vocabulary muodosta",
    loopThisLine: "Loop Tämä Line",
    repeatSegment: "Toista segment",
    loopActive: "Loop Aktiivinen",
    loopLine: "Loop Line",
    tapAWordFromTheActive: "Napauta sana alkaen aktiivinen tekstitys tai muokkaa suoraan:",
    wordPhrase: "Sana / Lause",
    eGNakama: "e.g. ありがとう / nakama...",
    readingOptional: "Lukeminen (Valinnainen)",
    eGArigatou: "e.g. arigatou",
    meaningTranslation: "Meaning / Käännös",
    eGThankYou: "e.g. Kiitos",
    additionalNotesOptional: "Additional Muistiinpanot (Valinnainen)",
    usageContextOrGrammarNotes: "Käyttö context tai grammar muistiinpanot...",
    openStudy: "Avaa /opiskele",
    saveToFlashcards: "Tallenna asti Flashcards",
    signInToUseWatchLater: "Kirjaudu sisään asti käytä Katso myöhemmin",
    videoLinkCopiedToClipboard: "Video linkitä kopioitu asti clipboard!",
    unableToCopyLink: "Ei voida kopioi linkki",
    videoHiddenFromYourRecommendations: "Video piilotettu alkaen sinun suositukset",
    reportVideo: "Ilmoita Video",
    study: "Opiskele",
    joinVoice: "Liity Ääni",
    holdPttOrVKey: "Pidä PTT (tai V avain)",
    micActive: "Mic Aktiivinen",
    listen: "Kuuntele",
    copyOrderNo: "Kopioi Tilaa Ei.",
    demoBadgeHidden: "\"Demo\" merkki piilotettu.",
    startingDemoDataGeneration: "Aloitetaan demo tiedot generation...",
    seeder: "Seeder",
    gamification: "Gamification",
    allStatuses: "Kaikki Statuses",
    video_2: "Video",
    removedVideo: "Poistettu Video",
    accountBanned: "Tili kielletty.",
    info: "Tiedot",
    warning: "Varoitus",
    thankYouForSupportingThisWeek: "Kiitos varten supporting tämä week's erityinen jakso julkaise! Pysy tuned varten takana--scenes leikkeet -ssa Videot & Shortsit välilehti.",
    msg_2HoursAgo: "2tuntia sitten",
    openAnimationCollection1BigBuck: "Avaa Animaatio Kokoelma #1— Suuri Buck Bunny4K",
    openAnimationCollection2Sintel4k: "Avaa Animaatio Kokoelma #2— Sintel4KFantasia",
    openAnimationCollection3CaminandesLlamigos: "Avaa Animaatio Kokoelma #3— Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Avaa Animaatio Kokoelma #4— Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPSNopea Liike Vertical Testaa — Korkea Kehys Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 FPSExtreme Toiminta — Hidas Liike Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3päivää sitten",
    verticalOceanWavesHdTropicalScenery: "Vertical Meri Waves — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6päivää sitten",
    polls: "Polls",
    writeAPostOrDiscussionFor: "Kirjoita julkaise tai keskustelu varten tämä kanava...",
    joinCircle: "Liity Piiri",
    sendAMessageToTheChat: "Lähetä viesti asti keskustelu huone...",
    joinCircleToSendMessages: "Liity Piiri asti lähetä viestit",
    rsvpConfirmed: "RSVP vahvistettu!",
    watchPartyReminderEnabled: "Katselujuhla muistutus käytössä!",
    wiFiCellular: "Wi-Fi & Cellular",
    popularTopics: "Suositut Aiheet",
    yourFeedbackHasBeenNotedTo: "Sinun palaute on ollut merkitty asti paranna tämä opasta.",
    copySteps: "Kopioi Vaiheet",
    collapseAllSteps: "Collapse Kaikki Vaiheet",
    kurowrappedCardDownloaded: "KuroWrapped kortti ladattu!",
    memoryCardDownloaded: "Muisti kortti ladattu.",
    clips: "Leikkeet",
    badges: "Merkit",
    tapArrowsToBrowseOtherDates: "Napauta arrows asti selaa muu päivämäärät",
    allActive: "Kaikki Aktiivinen",
    archive: "Arkisto",
    personal: "Henkilökohtainen",
    directChat: "Suora Keskustelu",
    unarchived: "Unarchived.",
    notes: "Muistiinpanot",
    note: "Merkitse muistiin",
    importantPriority: "Tärkeä & Priority",
    readyToPreview: "Valmis asti Esikatselu",
    buildDigest: "Rakenna Kooste",
    newVideoAlertsFromChannelsYou: "Uusi video hälytykset alkaen kanavat sinä seuraa, kommentti vastaukset, ja interactions näy täällä -ssa todellinen aika.",
    setPriority: "Aseta Priority",
    markAsRead: "Merkitse kuin lue",
    markChannelPriority: "Merkitse Kanava Priority",
    unlockPrivateVault: "Avaa lukitus Yksityinen Holvi",
    offItemsRemainInThisVault: "Pois päältä: Kohteet pysy -ssa tämä holvi luettelo mutta pysy näkyvä -ssa pää feeds.",
    vaultQuickHideDisabled: "Holvi Nopea-Piilota pois käytöstä",
    wellbeing: "Wellbeing",
    lockedByAppLockPin: "Lukittu tekijänä Sovellus Lukitse Kiinnitä",
    playVideo: "Toista Video",
    pauseShort: "Keskeytä Lyhyt",
    youGuest: "Sinä (Vieras)",
    noShortsVideos916Yet: "Ei Shortsit Videot (9:16) Vielä",
    resetFiltersToGetBackTo: "Nollaa suodattimet asti hae takaisin asti enjoying kaikki KuroTube Shortsit.",
    sendFeedback: "Lähetä Palaute",
    masterClockFree: "Mestari Clock: Maksuton",
    content: "Sisältö",
    premiere: "Ensi-ilta",
    appeals: "Appeals",
    allDueCardsCompleted: "Kaikki Due Kortit Valmis!",
    theSm2AlgorithmHasScheduled: "SM-2algorithm on aikataulutettu sinun seuraava arvioi istunto perustuu päällä sinun mastery.",
    again: "Again",
    msg_1Day: "1päivä",
    hard: "Vaikea",
    good: "Hyvä",
    easy: "Helppo",
    msg_1TokensColors: "1. Tunnukset & Värit",
    msg_2TypographyKurofont: "2. Typografia (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako Mascot (6Poses)",
    msg_426SvgIconSet: "4.26SVG Kuvake Aseta",
    msg_5BaseUiComponents: "5. Perustu UI Komponentit",
    darkMode: "Tumma tila",
    sensorReady: "Sensor Valmis",
    network: "Verkko",
    power: "Virta",
    bedtimeModeActiveNow: "Bedtime Tila aktiivinen nyt",
    enableBedtimeModeNowTestUi: "Ota käyttöön Bedtime Tila Nyt (Testaa UI Dim)",
    kidsProfileAvailable: "Kids Profiili Käytettävissä",
    sendRecoveryLink: "Lähetä Palautus Linkitä",
    saveNewPassword: "Tallenna Uusi salasana",
    passwordReset: "Salasana Nollaa",
    localAccountPasswordResetRequestClick: "Paikallinen tili salasana nollaa pyydä. Napsauta painike alla asti nollaa salasanasi.",
    experimentConfigurationSaved: "Experiment configuration tallennettu.",
    videoTitleAndThumbnailRestoredTo: "Videon otsikko ja pikkukuva palautettu asti pre-experiment baseline.",
    newTrackContributionPendingReview: "Uusi Seuraa Contribution Odottaa Arvioi",
    trackContributionRejected: "Seuraa Contribution Hylätty",
    trackContributionApproved50Exp: "Seuraa Contribution Hyväksytty! (+50EXP)",
    channelNotFound: "Kanava ei löytynyt.",
    privateOrUnlistedPlaylistsAreNot: "Yksityinen tai listaamaton soittolistat ovat ei paljastunut kautta julkinen feeds.",
    kurotubePlaylist: "KuroTube Soittolista",
    channelNotFoundInLocalKurotube: "Kanava ei löytynyt -ssa paikallinen KuroTube directory.",
    alreadySubscribed: "Jo tilattu.",
    signInToImportOpmlSubscriptions: "Kirjaudu sisään asti tuo OPML tilaukset.",
    simulatedTemporaryFailureWhileWritingSubscription: "Simulated väliaikainen epäonnistuminen kun kirjoittaminen tilaus.",
    channelIsNoLongerAvailable: "Kanava on ei longer käytettävissä.",
    failedToSubscribeToThisChannel: "Epäonnistui tilaa asti tämä kanava.",
    dailyCheckIn: "päivittäinen tarkista--ssa",
    missionRewardClaim: "tehtävä palkitse lunasta",
    highlightVote: "korosta äänestä",
    msg_127001Local2fa: "127.0.0.1(Paikallinen + 2FA)",
    verifyYourKurotubeAccount: "Vahvista Sinun KuroTube Tili",
    ifTheEmailIsRegisteredA: "Jos lähetä sähköpostia on rekisteröity, nollaa linkitä on ollut lähetetty asti sinun inbox (tarkista /dev/mailbox).",
    resetYourKurotubePassword: "Nollaa Sinun KuroTube Salasana",
    passwordResetLinkHasBeenSent: "Salasana nollaa linkitä on ollut lähetetty asti /dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Automaattinen-yhteenveto: Korkea-laatu anime ja pelaaminen sisältö esitetty tekijänä KuroTube.",
    usernameMustBe330Characters: "Käyttäjänimi täytyy olla3-30merkit (lowercase letters, numerot, _,., -)",
    invalidEmailFormat: "Virheellinen lähetä sähköpostia muoto",
    videoTitleCannotBeEmpty: "Videon otsikko ei voida olla tyhjä",
    videoTitleMax100Characters: "Videon otsikko enint.100merkit",
    commentCannotBeEmpty: "Kommentti ei voida olla tyhjä",
    commentMax2000Characters: "Kommentti enint.2,000merkit",
    clipTitleIsRequired_2: "Leike otsikoi on pakollinen",
    clipDurationMustBeBetween5: "Leike kesto täytyy olla välillä5ja60sekuntia",
    seriesTitleIsRequired: "Sarja otsikoi on pakollinen",
    seasonTitleIsRequired: "Kausi otsikoi on pakollinen",
    episodeTitleAndVideoReferenceAre: "Jakso otsikoi ja video viite ovat pakollinen",
    invalidWatchlistStatus: "Virheellinen katselulista tila",
    seriesRatingMustBeBetween1: "Sarja arvio täytyy olla välillä1ja10",
    releaseScheduleMustHaveATitle: "Julkaise aikatauluta täytyy on otsikoi ja kelvollinen UTC ISO aika",
    subtitleAudioContributionDataIsIncomplete: "Tekstitys/ääni contribution tiedot on incomplete",
    contributionRequestMustIncludeVideoType: "Contribution pyydä täytyy sisällytä video, kirjoita, ja kieli",
    interactiveEventMustHaveAPrompt: "Interactive tapahtuma täytyy on kehota ja2-4valinnat",
    invalidTimelineReactionEmojiOrTimestamp: "Virheellinen aikajana reaktio emoji tai aikaleima",
    securityAuditLogRequiresUidAction: "Tietoturva audit kirjaa vaatii uid, toiminta, ja yhteenveto.",
    sensitiveDataCannotBeStoredIn: "Sensitive tiedot ei voida olla tallennettu -ssa audit logs.",
    mfaCredentialsRequireOwnerUid: "MFA credentials vaadi omistaja uid.",
    mfaSecretsPinsOrRecoveryCodes: "MFA secrets, PINs, tai palautuskoodit täytyy ei olla tallennettu -ssa plaintext.",
    invalidSpoilerProgress: "Virheellinen juonipaljastus edisty.",
    xRayCardRequiresVideoidAnd: "X-Säde kortti vaatii videoId ja otsikoi.",
    xRayCardTimeRangeMust: "X-Säde kortti aika alue täytyy tyydytä0<= startSec < endSec.",
    xRaySuggestionRequiresATitle: "X-Säde ehdotus vaatii otsikoi.",
    invalidXRaySuggestionCategory: "Virheellinen X-Säde ehdotus luokka.",
    invalidXRaySuggestionTimeRange: "Virheellinen X-Säde ehdotus aika alue.",
    vocabularyEntryRequiresAWordAnd: "Vocabulary merkintä vaatii sana ja video viite.",
    invalidVocabularyTimestamp: "Virheellinen vocabulary aikaleima.",
    sm2StudyCardMustLink: "SM-2opiskele kortti täytyy linkitä asti vocabulary merkintä.",
    sm2EaseFactorMinimumIs: "SM-2helpota factor vähimmäis on1.3.",
    invalidSm2Interval: "Virheellinen SM-2interval.",
    invalidPrivateVaultStructure: "Virheellinen Yksityinen Holvi rakenne.",
    timeCapsuleRequiresVideoAuthorUnlock: "Aika kapseli vaatii video, kirjoittaja, avaa lukitus aika, ja aikavyöhyke.",
    timeCapsuleContentMustBe1: "Aika kapseli sisältö täytyy olla1asti1500merkit.",
    invalidTimeCapsuleUnlockTimeFormat: "Virheellinen aika kapseli avaa lukitus aika muoto.",
    invalidWatchRoomVoiceParticipantData: "Virheellinen Katseluhuone ääni osallistuja tiedot.",
    incompleteWebrtcSignal: "Incomplete WebRTC signaali.",
    aBExperimentRequiresAtLeast: "/B experiment vaatii vähintään2variants ja video viite.",
    maximum3ThumbnailVariantsAnd2: "Enimmäis3pikkukuva variants ja2otsikoi variants per /B experiment.",
    invalidABExperimentTelemetry: "Virheellinen /B experiment telemetry.",
    invalidABEventType: "Virheellinen /B tapahtuma kirjoita.",
    invalidCommunityHighlightVote: "Virheellinen yhteisö korosta äänestä.",
    invalidVideoHighlightConfiguration: "Virheellinen video korosta configuration.",
    invalidHighlightMode: "Virheellinen korosta tila.",
    invalidPreFlightQaReport: "Virheellinen Pre-Flight QA ilmoita.",
    settingsDocumentRequiresUidAndGroupid: "Asetukset asiakirja vaatii uid ja groupId.",
    unsupportedSettingsSchemaVersion: "Unsupported asetukset schema versio.",
    feedbackCategoryIsRequired: "Palaute luokka on pakollinen.",
    feedbackMessageMustBeBetween5: "Palaute viesti täytyy olla välillä5ja4000merkit.",
    kurotubeSecurity: "KuroTube Tietoturva",
    newDeviceLoginDetected: "Uusi Laite Kirjautuminen Havaittu",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator käytössä päällä tili.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator pois käytöstä.",
    totpChallengeVerifiedSuccessfully: "TOTP haasta vahvistettu onnistuneesti.",
    msg_10NewSingleUseRecoveryCodes: "10uusi yksittäinen-käytä palautuskoodit olivat luotu.",
    invalidOrAlreadyUsedRecoveryCode: "Virheellinen tai jo-käytetty palautuskoodi.",
    webauthnPasskeyVerificationSucceeded: "WebAuthn Pääsyavain verification succeeded.",
    passkeyRemovedFromAccount: "Pääsyavain poistettu alkaen tili.",
    appLockDisabled: "Sovellus Lukitse pois käytöstä.",
    appLockUnlockedWithPin: "Sovellus Lukitse avattu kanssa Kiinnitä.",
    appLockPinAttemptFailed: "Sovellus Lukitse Kiinnitä yritä epäonnistui.",
    directMessage: "suora viesti",
    image: "[Kuva]",
    messageDeleted: "Viesti poistettu",
    dynamicsPost: "dynamics julkaise",
    postComment: "julkaise kommentti",
    casualHangoutForCircleMembers: "Casual hangout varten piiri jäsenet",
    episodeTheoriesLoreRecommendations: "Jakso theories, lore & suositukset",
    yourCircleMembershipRequestHasBeen: "Sinun Piiri jäsenyys pyydä on ollut hyväksytty.",
    circleRoomMessage: "piiri huone viesti",
    messageDeletedByModerator: "Viesti poistettu tekijänä valvoja",
    messageRemovedByModerator: "Viesti poistettu tekijänä valvoja",
    kurotubeModeration: "KuroTube Valvonta",
    accountWarning: "Tili Varoitus",
    accountSuspended: "Tili Keskeytetty",
    kurotubeAppealsTeam: "KuroTube Appeals Tiimi",
    appealRejected: "Appeal Hylätty",
    timeCapsule: "aika kapseli",
    timeCapsuleUnlocked: "Aika Kapseli Avattu",
    videoWasRemovedOrHiddenBy: "Video oli poistettu tai piilotettu tekijänä valvonta ennen kapseli avattu.",
    videoCommentsWereDisabledByThe: "Video kommentit olivat pois käytöstä tekijänä tekijä kun avaa lukitus aika saapui.",
    timelineReactions: "aikajana reaktiot",
    directMessage_2: "Suora Viesti",
    videoReaction: "video reaktio",
    videoComment: "video kommentti",
    commentReaction: "kommentti reaktio",
    videosSavedToWatchLater: "Videot tallennettu asti katso myöhemmin.",
    signInToJoinWatchRoom: "Kirjaudu sisään asti liity Katseluhuone Ääni Keskustelu.",
    yourAccountIsRestrictedFromAccessing: "Tilisi on rajoitettu alkaen käyttäminen ääni keskustelu.",
    thisPrivateCircleWatchPartyRoom: "Tämä yksityinen Piiri Katselujuhla huone voi vain olla käytetty tekijänä Piiri jäsenet.",
    approvedByOwner: "Hyväksytty tekijänä omistaja.",
    xmlDocumentsWithExternalDoctypeEntity: "XML asiakirjat kanssa ulkoinen DOCTYPE/ENTITY ovat hylätty varten tietoturva (XXE suoja).",
    unsafeXmlurl: "Vaarallinen xmlUrl.",
    unsafeHtmlurl: "Vaarallinen htmlUrl.",
    unrecognizedFileFormatUseAValid: "Tunnistamaton tiedosto muoto. Käytä kelvollinen JSON tai OPML tiedosto.",
  },
};
