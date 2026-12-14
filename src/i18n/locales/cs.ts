import type { en } from './en';

export const cs: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Moderní platforma pro streamování videí',
    searchPlaceholder: 'Hledat KuroTube',
    upload: 'Nahrát',
    notifications: 'Oznámení',
    profile: 'Profil',
    login: 'Přihlásit se',
    logout: 'Odhlásit se',
    guest: 'Host',
    settings: 'Nastavení',
    language: 'Jazyk',
    theme: 'Motiv',
    dark: 'Tmavý',
    light: 'Světlý',
    close: 'Zavřít',
    cancel: 'Zrušit',
    confirm: 'Potvrdit',
    retry: 'Zkusit znovu',
    loading: 'Načítání...',
    empty: 'Zatím žádný obsah',
    errorTitle: 'Něco se pokazilo',
    errorDesc: 'Omlouváme se, došlo k systémové chybě. Zkuste to prosím později znovu.',
    backToHome: 'Zpět na domovskou stránku',
    pageNotFound: 'Stránka nenalezena',
    pageNotFoundDesc: 'Kuro prohledal celé hlubiny oceánu, ale tuto stránku nemohl najít :(',
    viewAll: 'Zobrazit vše',
  },
  nav: {
    home: 'Domů',
    shorts: 'Shorts',
    subscriptions: 'Sledovat',
    profile: 'Vy',
    history: 'Historie',
    playlists: 'Playlists',
    watchLater: 'Přehrát později',
    likedVideos: 'Oblíbená videa',
    wallet: 'Virtual Coin Wallet',
    rewards: 'Kuro Odměna',
    shop: 'Kuro Shop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Nápověda Střed',
    styleGuide: 'Style Guide (Dev)',
  },
  kuroCoin: {
    title: 'KuroTube Virtual Mince',
    totalCoins: 'Virtual Coin Zůstatek',
    coinRate: 'Virtual Only • Ne Real-Money Value',
    withdrawal: 'Kuro Shop',
    withdrawableBalance: 'Lifetime Earned',
    balanceUnderReview: 'Lifetime Spent',
    monthlyDetails: 'Měsíčně Coin & EXP Ledger',
    income: 'Earned',
    expenditure: 'Spent',
    viewAllMonths: 'Zobrazit vše Months',
    noRecords: 'Ne coin nebo EXP activity recorded pro toto period yet.',
    buyCoins: 'Denně Zkontrolovat-V & Missions',
    topUp: 'Earn Mince',
    exchangeRateNote: 'KuroCoins jsou 100% virtual. Earn je via sledovat čas, komentáře, denně zkontrolovat-ins, missions, a tvůrce engagement — ne real-money payments nebo cashouts.',
    withdrawalNotice: 'Utraťte virtuální mince v obchodě Kuro Shop za rámečky avatarů, styly danmaku, balíčky samolepek a oblečky maskota Kuro.',
  },
  header: {
    searchAria: 'Hledat bar',
    uploadTooltip: 'Nahrát nové video',
    notificationsTooltip: 'Activity oznámení',
    mascotTooltip: 'Dobrý den! Já jsem Kuro, Official KuroTube maskot!',
    mascotAnimationToggle: 'Maskot Animace',
    voiceListening: 'Listening...',
    voiceListeningPlaceholder: 'Listening... mluvit nyní',
    voiceSearchStart: 'Začít voice hledat',
    voiceSearchStop: 'Zastavit voice hledat',
    voiceSearchNoMatch: 'Řeč se nepodařilo rozpoznat. Zkuste to prosím znovu.',
    voiceSearchPermissionDenied: 'Microphone permission je povinné pro voice hledat.',
    voiceSearchUnavailable: 'Hlasové vyhledávání není na tomto zařízení k dispozici.',
  },
  home: {
    heroTitle: 'Vítejte to KuroTube!',
    heroSubtitle: 'Bezplatná platforma pro nahrávání videí. Sledujte originální videa v úžasné kvalitě až 240 FPS s moderním vizuálním motivem.',
    exploreBtn: 'Prozkoumat obsah',
    featuredTitle: 'Doporučené Videa',
    latestUploads: 'Nejnovější Uploads',
    categoryAll: 'Vše',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Hraní & Walkthrough',
    categoryMusic: 'Obálka & Remix',
    categoryTutorial: 'Animace Tutorial',
    categoryVlog: 'Otaku Vlog',
  },
  stages: {
    stage1: 'Fáze 1: Základy a návrhový systém (aktivní)',
    stage2: 'Fáze 2: Přehrávač videa a stránka sledování',
    stage3: 'Stage 3: Advanced Hledat & Filtering',
    stage4: 'Stage 4: Vertical 60FPS KuroShorts',
    stage5: 'Stage 5: Historie, Playlists & Collections',
    stage6: 'Stage 6: Sledovat & Channels',
    stage7: 'Stage 7: Authentication & Uživatel Accounts',
    stage8: 'Fáze 8: Studio pro tvůrce a správa videí',
    stage9: 'Fáze 9: Nahrávání videí a zpracovatelský kanál',
    stage10: 'Stage 10: Komentáře, Danmaku & Interactions',
    stage11: 'Stage 11: Automated AI Smart Titulky',
    stage12: 'Stage 12: Tvůrce Mince & Tipping',
    stage13: 'Fáze 13: Offline mezipaměť a režim synchronizace',
  },
  styleguide: {
    title: 'Návrhový systém KuroTube a přehlídka tokenů',
    subtitle: 'Comprehensive přehlídka of design tokeny, typografie, vlastní SVG ikona sada, a základní UI komponenty.',
    colorsSection: '1. Barva Paleta & Motiv Tokeny',
    typographySection: '2. Typografie & KuroFont',
    mascotSection: '3. Kuro Maskot (Chibi Modrý Chobotnice) 6 Výrazy',
    iconsSection: '4. Vlastní SVG Ikona Sada (26 Ikony s Micro-animations)',
    componentsSection: '5. Opakovaně použitelné Základní UI Komponenty',
  },
};

export const csNative = {
  appName: 'KuroTube',
  mascotLogoDesc: 'KuroTube Logo',
  errorLoadTitle: 'Nepodařilo se načíst stránku',
  errorLoadFallback: 'Při načítání rozhraní došlo v KuroTube k chybě načítání. Klepněte na tlačítko níže a zkuste to znovu.',
  actionRetry: 'Znovu načíst',
  bootFailedTitle: 'Selhalo to Začít KuroTube',
  bootReload: 'Znovu načíst',
  shareTitle: 'Sdílet',
  voicePermissionDenied: 'Přístup k mikrofonu byl odepřen',
  voiceNoMatch: 'Nebyla rozpoznána žádná řeč',
  voiceTimeout: 'Vypršel časový limit řečjá',
  voiceAudioError: 'Chyba nahrávání zvuku',
  voiceNetworkError: 'Chyba sítě',
  voiceUnknownError: 'Chyba řeči {error}',
  voiceRecognizerUnavailable: 'Speech recognition Nedostupné',
  voiceStartFailed: 'Selhalo to začít speech recognizer',
  chooserAll: 'Vybrat soubor (video, fotka, zvuk, dokument)',
  chooserVideoOrImage: 'Vyberte video nebo obrázek',
  chooserVideo: 'Vyberte video',
  chooserAudio: 'Vyberte zvukový soubor',
  chooserSubtitle: 'Vyberte Subtitle Soubor',
  chooserImage: 'Vyberte Obrázek / GIF',
  chooserFile: 'Vybrat soubor',
  assetMissingError: 'Bundled index.html Nenalezeno v assets.',
  appLoadErrorPrefix: 'Nepodařilo se načíst aplikaci: {detail}',
  appUnresponsiveError: 'Obsah aplikace nereaguje.',
  rendererStoppedError: 'WebView renderer stopped unexpectedly.',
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

export const csVideos = {
  "items": {
    "v1": {
      "title": 'Big Buck Bunny 4K 60FPS — Blender otevřený film – přehlídka [Ultra HD]',
      "timestamp": '2 hodiny zpět'
    },
    "v2": {
      "title": 'Fast Motion Test 240 FPS Native — High Frame Ohodnotit Clarity Test',
      "timestamp": '5 hodiny zpět'
    },
    "v3": {
      "title": 'Sintel 4K Master — Otevřen Fantasy Short Film [60FPS]',
      "timestamp": '1 den zpět'
    },
    "v4": {
      "title": 'Caminandes: Llamigos — Patagonia Comedy Animace [1080p]',
      "timestamp": '2 dny zpět'
    },
    "v5": {
      "title": 'Classical Orchestra Symphony — HD Studio Symphonic Concert',
      "timestamp": '3 dny zpět'
    },
    "v6": {
      "title": 'Oceans (ukázka Video.js) — Průzkum hlubokomořského života v HD',
      "timestamp": '4 dny zpět'
    },
    "v7": {
      "title": 'Spring — Mountain Fantasy Animated Short Film [4K]',
      "timestamp": '5 dny zpět'
    },
    "v8": {
      "title": 'ISS Space Station Tour Ultra HD [4K 50FPS NASA]',
      "timestamp": '1 týden zpět'
    },
    "v9": {
      "title": 'Tears of Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]',
      "timestamp": '1 týden zpět'
    },
    "h1": {
      "title": 'Sintel 4K Master — Otevřený animovaný film a klíčové scény',
      "timestamp": '2 dny zpět',
      "description": 'Official otevřen-source fantasy animated film presented v 4K s multilingual subtitle podpora.',
      "likesFormatted": '28.4K'
    },
    "h2": {
      "title": 'Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition',
      "timestamp": 'Včera',
      "description": 'Otevřen-source animated short film v 4K 60FPS pro KuroTube přehrávání benchmarking.',
      "likesFormatted": '42.1K'
    },
    "h3": {
      "title": 'Spring — Mountain Prologue & Volumetric Lighting',
      "timestamp": '4 dny zpět',
      "description": 'Poetic animated short sada v misty mountains s cinematic volumetric lighting.',
      "likesFormatted": '9.8K'
    },
    "h4": {
      "title": 'Fast Motion Test 240 FPS Native — High Frame Ohodnotit Přehlídka',
      "timestamp": '2 hodiny zpět',
      "description": 'Native 240 FPS technical motion test pro checking frame smoothness a player responsiveness.',
      "likesFormatted": '31.2K'
    },
    "bv1": {
      "title": 'KuroTube Studio Original — Big Buck Bunny 4K 60FPS',
      "timestamp": '22 hodiny zpět',
      "description": 'Otevřen-source 4K 60FPS animated přehlídka.',
      "likesFormatted": '24.6K'
    },
    "bv2": {
      "title": 'Hibiki Soundcraft — Studio Master Symphony Concert HD',
      "timestamp": '7 dny zpět',
      "description": 'Orchestrální hudební vystoupení s křišťálově čistým studiovým zvukem.',
      "likesFormatted": '41.0K'
    },
    "bv3": {
      "title": 'Ze zákulisí: Rigging Caminandes a pracovní postup animace',
      "timestamp": '10-28',
      "description": 'Otevřen 3D character rigging, lighting, a compositing breakdown.',
      "likesFormatted": '8.2K'
    },
    "bv4": {
      "title": 'Twilight Vibes & Acoustic Studio Chill Session',
      "timestamp": '10-20',
      "description": 'Uklidňující akustická hudba ke studiu a práci s ostrým zvukem.',
      "likesFormatted": '53.9K'
    },
    "bv5": {
      "title": 'Tears of Steel 4K — Sci-Fi & VFX Compositing Breakdown',
      "timestamp": '10-12',
      "description": 'Otevřen sci-fi VFX film production přehlídka v 4K resolution.',
      "likesFormatted": '14.1K'
    },
    "bv6": {
      "title": 'Otevřen Film Archive: Elephants Dream 1080p Remaster',
      "timestamp": '09-30',
      "description": 'Classic Blender Foundation otevřen-source film project v HD resolution.',
      "likesFormatted": '4.7K'
    },
    "bv7": {
      "title": 'ISS Space Station Tour Ultra HD [4K 50FPS]',
      "timestamp": '09-15',
      "description": 'Official NASA 4K 50FPS documentary footage z Earth orbit.',
      "likesFormatted": '67.3K'
    },
    "bv8": {
      "title": 'Dolphins & Coral Reefs — Pelagic Documentary',
      "timestamp": 'Včera',
      "description": 'Marine wildlife footage v crisp HD kvalita.',
      "likesFormatted": '310'
    },
    "bv9": {
      "title": 'Polar Glacier Expedition & Ice Landscapes',
      "timestamp": '08-20',
      "description": 'Documentary of glacial landscapes a polar climate dynamics.',
      "likesFormatted": '1.9K'
    },
    "bv10": {
      "title": 'Oceans & Twilight Shores — Visual Relaxation Compilation',
      "timestamp": '06-10',
      "description": 'Vlny oceánu a poklidná pobřežní scenérie v HD rozlišení.',
      "likesFormatted": '38.5K'
    },
    "cv1": {
      "title": 'Otevřen Animace Collection #1 — Big Buck Bunny 4K',
      "timestamp": '1 yr zpět',
      "description": 'Archive of otevřen-licensed 4K 60FPS animace.',
      "likesFormatted": '142'
    },
    "cv2": {
      "title": 'Otevřen Animace Collection #2 — Sintel 4K Fantasy',
      "timestamp": '1 yr zpět',
      "description": 'Indonesian a Japanese subtitled edition pro Sintel 4K.',
      "likesFormatted": '295'
    },
    "cv3": {
      "title": 'Otevřen Animace Collection #3 — Caminandes Llamigos',
      "timestamp": '11 mos zpět',
      "description": 'Lighthearted comedy animace suitable pro vše ages.',
      "likesFormatted": '410'
    },
    "cv4": {
      "title": 'Otevřen Animace Collection #4 — Spring Mountain Prelude',
      "timestamp": '9 mos zpět',
      "description": 'Story of a shepherd a forest spirits v misty mountains.',
      "likesFormatted": '520'
    },
    "cs1": {
      "title": 'Vertical Fast Motion 240 FPS Test — High Frame Precision',
      "timestamp": '1 den zpět',
      "description": 'High frame ohodnotit 240 FPS test v vertical Shorts format.',
      "likesFormatted": '5.4K'
    },
    "cs2": {
      "title": 'Extreme Action 120 FPS — Slow-Motion Clarity',
      "timestamp": '3 dny zpět',
      "description": 'Native 120 FPS fast-action clip pro vertical clarity testing.',
      "likesFormatted": '3.9K'
    },
    "cs3": {
      "title": 'Svislé vlny oceánu — scenérie tropické pláže v HD',
      "timestamp": '6 dny zpět',
      "description": 'Otevřen-licensed high-resolution vertical coastal footage.',
      "likesFormatted": '2.1K'
    }
  },
  "fallback": {
    "feedDescription": '{title} — Prezentováno ve vysoké kvalitě na KuroTube. Vaše poslední pozice přehrávání se ukládá automaticky, takže můžete kdykoli pokračovat.',
    "feedLikesFormatted": '24.8K',
    "latestReleaseTitle": 'Nejnovější vydání videa KuroTube [Přehlídka studia]',
    "streamTitle": 'KuroTube Stream — Video #{id}',
    "justNowTimestamp": 'Právě teď',
    "defaultDescription": 'Official KuroTube broadcast s automatic local-úložiště přehrávání position tracking.',
    "defaultLikesFormatted": '12.4K'
  }
};

export const csLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": 'KuroTube Podmínky služod',
    "subtitle": 'Závazná pravidla pro používání streamovací platformy KuroTube, virtuálních odměn a nástrojů pro tvůrce.',
    "sections": {
      "acceptance": {
        "heading": '1. Acceptance & Eligibility',
        "paragraphs": [
          "Přístupem ke KuroTube nebo jeho používáním souhlasíte s dodržováním těchto podmínek služby a všech platných místních zákonů.",
          "Musíte být starší než 13 let (nebo dosáhnout minimálního věku pro digitální souhlas ve vaší jurisdikci) nebo používat dohlížený dětský profil spravovaný rodičem či opatrovníkem."
        ]
      },
      "user-content": {
        "heading": '2. Obsah tvůrců a duševní vlastnictví',
        "paragraphs": [
          "Tvůrci si ponechávají vlastnictví originálních anime animací, coverů, vlogů, titulků a komentářů, které nahrají na KuroTube.",
          "Udělujete KuroTube nevýhradní licenci k hostování, překódování, titulkování, vodoznaku (pokud jej sami povolíte) a distribuci vašich zveřejněných videí napříč kanály a vloženími.",
          "Nenahrávejte neoprávněné epizody chráněné autorským právem, malware ani zavádějící metadata."
        ]
      },
      "virtual-coins": {
        "heading": '3. Virtual KuroCoins & Odměny',
        "paragraphs": [
          "KuroCoiny a EXP za dobu sledování jsou 100% virtuální body získané účastí v komunitě a sledovací aktivitou. Nemají žádnou reálnou peněžní hodnotu a nelze je koupit, prodat, převést mimo platformu ani vyplatit v hotovosti."
        ]
      },
      "conduct": {
        "heading": '4. Anti-Harassment & Moderation',
        "paragraphs": [
          "Účty porušující naše pokyny pro komunitu nebo obcházející preference příjemce proti obtěžování mohou čelit odstranění obsahu, omezení komentářů, dočasnému pozastavení nebo trvalému zákazu, s možností odvolání v aplikaci."
        ]
      },
      "contact": {
        "heading": '5. Legal & Podpora Kontakt',
        "paragraphs": [
          "V případě dotazů k podmínkám nebo oznámení kontaktujte support@kurotube.app nebo odešlete hlášení v aplikaci přes Nastavení -> Nápověda a zásady -> Odeslat zpětnou vazbu."
        ]
      }
    }
  },
  "privacy": {
    "title": 'KuroTube Zásady ochrany osobních údajů',
    "subtitle": 'Transparentní sdělení o tom, jak KuroTube nakládá s profily účtů, předvolbami, místním úložištěm a zabezpečenými daty.',
    "sections": {
      "data-collected": {
        "heading": '1. Informace Vy Provide & Local-First Úložiště',
        "paragraphs": [
          "KuroTube ukládá profil vašeho účtu (přezdívku, avatar, pohlaví, datum narození, životopis, UID), nastavení ve všech 12 základních kategoriích a pokročilých kartách, historii sledování, playlisty a offline stažená videa lokálně na vašem zařízení pomocí IndexedDB a localStorage.",
          "Nastavení vázaná na zařízení (výběr SD karty a časová razítka čištění místní mezipaměti) zůstávají výhradně na tomto zařízení a nikdy nepřepíší ostatní zařízení."
        ]
      },
      "privacy-controls": {
        "heading": '2. Váš Soukromí & Safety Controls',
        "paragraphs": [
          "Ovládáte viditelnost odběrů, oblíbených videí a playlistů, režim inkognito, okna automatického mazání historie (7/30/90 dní), zamykání soukromého trezoru PINem, chytré filtry DM, seznamy blokovaných klíčových slov a omezení proti obtěžování.",
          "Oznámení o zabezpečení účtu zůstávají ve výchozím nastavení zapnutá a mohou vás upozornit i během režimu Nerušit, aby nebyla neoprávněná aktivita nikdy skryta."
        ]
      },
      "export-deletion": {
        "heading": '3. Data Export, Retention & Deletion',
        "paragraphs": [
          "Kompletní zálohu JSON nebo soubor odběrů OPML můžete kdykoli exportovat v Nastavení -> Pokročilé -> Data a úložiště, nebo uvolnit mezipaměť aplikace, aniž by to ovlivnilo offline videa.",
          "Dotazy týkající se ochrany soukromí a údajů lze zasílat na privacy@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": 'KuroTube Pokyny pro komunitu',
    "subtitle": 'Keeping KuroTube welcoming, spoiler-safe, a respectful pro anime fans a tvůrci.',
    "sections": {
      "respect": {
        "heading": '1. Být Respectful & Zero Harassment',
        "paragraphs": [
          "Žádné nenávistné projevy, doxxing, cílené obtěžování ani nevyžádané explicitní soukromé zprávy. Tvůrci mohou omezit komentáře, názory a soukromé zprávy na sledované účty nebo zablokovat urážlivé uživatele."
        ]
      },
      "spoilers": {
        "heading": '2. Tag Anime & Manga Spoilers',
        "paragraphs": [
          "Always toggle the Spoiler tag on comments, danmaku, or community posts containing recent episode plot twists so Spoiler Guard can protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": '3. Reporting & Appeals',
        "paragraphs": [
          "Nahlas porušení přímo z jakéhokoli videa, komentáře nebo chatu, nebo kontaktuj safety@kurotube.app. Na varování o vymáhání a odebrání se můžeš čistě odvolat uvnitř Studia pro tvůrce."
        ]
      }
    }
  }
};

export const csZones = {
  "zones": {
    "anime": {
      "name": 'Anime',
      "description": 'Seasonal anime seriál, AMVs, sakuga breakdowns, a nejnovější epizoda reviews.',
      "tagline": 'Sakuga, AMV & Seasonal',
      "subCategories": {
        "seasonal-series": 'Sezónní seriál',
        "anime-mv": 'Anime MV / AMV',
        "sakuga": 'Sakuga & Analysis',
        "anime-recommendations": 'Recommendations'
      }
    },
    "animation": {
      "name": 'Animace',
      "description": 'Original 2D/3D animace, CGI, character rigging, a independent animator showcases.',
      "tagline": '2D, 3D CGI & Nezávislý',
      "subCategories": {
        "animation-2d": '2D Animace',
        "animation-3d": '3D & CGI',
        "motion-graphics": 'Motion Graphics',
        "indie-short": 'Nezávislý Shorts'
      }
    },
    "music": {
      "name": 'Hudba',
      "description": 'J-Pop covers, orchestral soundtracks, chill lo-fi, acoustic guitar, a original arrangements.',
      "tagline": 'OST, Lo-Fi & Covers',
      "subCategories": {
        "cover-acoustic": 'Obálka & Acoustic',
        "ost-orchestra": 'OST & Orchestra',
        "lofi-chill": 'Lo-Fi & Chill',
        "synth-electronic": 'Synth & Electronic'
      }
    },
    "dance": {
      "name": 'Tanec',
      "description": 'Idol tanec covers, tradiční Nusantara dances, a modern street freestyle.',
      "tagline": 'Choreography & Stage',
      "subCategories": {
        "dance-cover": 'Tanec Obálka',
        "traditional-dance": 'Tradiční Tanec',
        "freestyle": 'Freestyle & Street'
      }
    },
    "games": {
      "name": 'Games',
      "description": 'Exciting gameplay, boss fight guides, lore deep-dives, a esports highlights.',
      "tagline": 'Esports, Lore & Přehrát',
      "subCategories": {
        "walkthrough": 'Gameplay & Walkthrough',
        "esports": 'Esports',
        "game-reviews": 'Recenze',
        "lore-secrets": 'Lore & Secrets'
      }
    },
    "knowledge": {
      "name": 'Knowledge',
      "description": 'Popular science, astronomy, cultural historie, Japanese jazyk, a logic.',
      "tagline": 'Science, Historie & Lang',
      "subCategories": {
        "science-space": 'Science & Space',
        "history-culture": 'Historie & Culture',
        "language": 'Jazyk Learning'
      }
    },
    "technology": {
      "name": 'Tech',
      "description": 'Web & Android coding, creative tutorials, gadget reviews, a practical AI.',
      "tagline": 'Coding, Gadget & AI',
      "subCategories": {
        "coding-ai": 'Coding & AI',
        "gadget-reviews": 'Gadget Reviews',
        "uiux-creative": 'Design & Creative'
      }
    },
    "lifestyle": {
      "name": 'Lifestyle',
      "description": 'Denně vlogs, aesthetic desk setups, productivity routines, a travel.',
      "tagline": 'Vlog, Setup & Travel',
      "subCategories": {
        "daily-vlog": 'Denně Vlog',
        "productivity": 'Productivity',
        "travel": 'Travel'
      }
    },
    "food": {
      "name": 'Food',
      "description": 'Homemade ramen recipes, street food, Japanese desserts, a matcha craft.',
      "tagline": 'Ramen, Recipes & Cafe',
      "subCategories": {
        "home-recipes": 'Domácí recepty',
        "japanese-asian-food": 'Japanese & Asian Food',
        "cafe-drinks": 'Cafe & Drinks'
      }
    },
    "animals": {
      "name": 'Animals',
      "description": 'Roztomilé kočičí momenty, oceánová a chobotnicová akvária a vzdělávání o divoké přírodě.',
      "tagline": 'Pets, Marine & Wildlife',
      "subCategories": {
        "cats-dogs": 'Pets',
        "marine-life": 'Marine Life',
        "wildlife-education": 'Wildlife'
      }
    },
    "sports": {
      "name": 'Sporty',
      "description": 'Fitness workouts, badminton, morning runs, a shodují analysis.',
      "tagline": 'Arena, Racket & Fit',
      "subCategories": {
        "workout": 'Workout',
        "badminton-football": 'Badminton & Football'
      }
    },
    "film": {
      "name": 'Film',
      "description": 'Nezávislý short films, cinematography breakdowns, a cinema barva grading.',
      "tagline": 'Cinema, Studio & Nezávislý',
      "subCategories": {
        "short-film": 'Short Film',
        "cinematography": 'Cinematography'
      }
    }
  },
  "homeCategoryChips": {
    "all": 'Vše',
    "anime": 'Anime',
    "animation": 'Animace',
    "music": 'Hudba',
    "games": 'Games',
    "knowledge": 'Science',
    "technology": 'Tech',
    "food": 'Food',
    "film": 'Film',
    "new_creators": 'Noví tvůrci'
  }
};

export const csSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": 'Profil účtu',
    "time-management": 'Čas Management',
    "notification": 'Notification',
    "message-settings": 'Nastavení zpráv',
    "other-settings": 'Ostatní nastavení',
    "quality": 'Kvalita',
    "playback": 'Přehrávání',
    "data-saving": 'Ukládání dat',
    "downloads": 'Downloads',
    "livestream": 'Livestream',
    "accessibility": 'Accessibility',
    "help-and-policy": 'Nápověda a zásady'
  },
  "checklist": {
    "S01-01": {
      "label": 'Avatar',
      "description": 'Nahrát, square-crop, nebo odebrat profil obrázek (max 5 MB JPG/PNG/WebP).'
    },
    "S01-02": {
      "label": 'Nickname',
      "description": '2–24 znaků, profanity-filtered, 7-den cooldown mezi changes.'
    },
    "S01-03": {
      "label": 'Gender',
      "description": 'Vyberte Muž, Žena, Nebinární nebo Raději neuvádět.'
    },
    "S01-04": {
      "label": 'Datum narození',
      "description": 'Accessible datum picker; ne future dates; asks confirmation na změnit.'
    },
    "S01-05": {
      "label": 'Osobní Signature',
      "description": 'Multiline bio nahoru to 120 znaků s živě counter.'
    },
    "S01-06": {
      "label": 'UID (Unique Identification)',
      "description": 'Přečteno-only účet identifier s one-klepněte kopírovat button.'
    },
    "S01-07": {
      "label": 'QR Kód Profil',
      "description": 'Offline QR kód profilu s uložením, sdílením a kopírováním odkazu.'
    },
    "S02-01": {
      "label": 'Graph Statistic',
      "description": 'Denní, týdenní a měsíční graf doby sledování s rozdělením podle kategorií a přístupnou datovou tabulkou.'
    },
    "S02-02": {
      "label": 'Remind mně kdy it\'s bedtime',
      "description": 'Soft wind-dolů prompt během váš sleep window s 10-min snooze a dismiss.'
    },
    "S02-03": {
      "label": 'Remind mně to vzít a break',
      "description": 'Pauses aktivní přehrávání v chosen interval (15–90 min) s Pokračovat nebo Dismiss.'
    },
    "S02-04": {
      "label": 'Shorts Feed Limit',
      "description": 'Shows Tako zastavit card kdy denně Shorts sledovat čas reaches limit.'
    },
    "S03-01": {
      "label": 'Master Přepnout',
      "description": 'Otevře nastavení oprávnění pro oznámení operačního systému zařízení nebo prohlížeče.'
    },
    "S03-02": {
      "label": 'Nerušit',
      "description": 'Silences non-critical oznámení while keeping Zabezpečení účtu alerts aktivní.'
    },
    "S03-03": {
      "label": 'Interaction Notification [líbí se, komentář, @]',
      "description": 'Dostávejte oznámení, když se uživatelům líbí váš obsah, komentují ho nebo vás v něm @zmíní.'
    },
    "S03-04": {
      "label": 'Naplánováno Digest',
      "description": 'Sbalte aktualizace do naplánovaného souhrnu oznámení.'
    },
    "S03-05": {
      "label": 'Subscriptions',
      "description": 'Upozornit, když odebíraní tvůrci nahrají nová videa nebo premiéry.'
    },
    "S03-06": {
      "label": 'Anime/Drama Aktualizovat Reminders',
      "description": 'Notify kdy tracked anime nebo drama releases pusťte.'
    },
    "S03-07": {
      "label": 'Seriál Aktualizovat Reminders',
      "description": 'Upozornit na nové epizody nebo sezóny sledovaných seriálů.'
    },
    "S03-08": {
      "label": 'Připomenutí aktualizací vyhledávaného obsahu',
      "description": 'Upozornění na uložená témata vyhledávání a nová odpovídající nahrání.'
    },
    "S03-09": {
      "label": 'Other Subscription/Naplánováno Reminders',
      "description": 'Additional reminders z followed channels a premieres.'
    },
    "S03-10": {
      "label": 'Recommended Videa',
      "description": 'Kurátorská doporučení videí odpovídající vašim zájmům.'
    },
    "S03-11": {
      "label": 'Doporučené způsoby, jak vytvořit',
      "description": 'Tvůrce inspiration, trendy templates, a remix challenges.'
    },
    "S03-12": {
      "label": 'Activity na Můj kanál',
      "description": 'Odběratel milestones, komunita engagement, a kanál mentions.'
    },
    "S03-13": {
      "label": 'Activity na Můj Komentáře',
      "description": 'Odpovědi, tvůrce hearts, a to se mi líbí na komentáře vy posted.'
    },
    "S03-14": {
      "label": 'Propagační obsah a nabídky',
      "description": 'Opt-v only announcements pro seasonal events a doporučené campaigns.'
    },
    "S03-15": {
      "label": 'Mentions',
      "description": 'Notify kdy another tvůrce nebo uživatel @mentions váš handle.'
    },
    "S03-16": {
      "label": 'Product Updates',
      "description": 'Vydání funkcí, vylepšení a oznámení platformy.'
    },
    "S03-17": {
      "label": 'Sledovat na TV',
      "description": 'Oznámení kdy casting nebo pairing s Smart TV devices.'
    },
    "S03-18": {
      "label": 'Zakázat Sounds & Vibrations',
      "description": 'Zobrazit silent oznámení bez notification chimes nebo haptic vibration.'
    },
    "S03-19": {
      "label": 'Právě se přehrává',
      "description": 'Zobrazit persistent media control notification během background přehrávání.'
    },
    "S03-20": {
      "label": 'Ostatní znovu používají můj obsah',
      "description": 'Notify kdy diváci vytvořit clips, reactions, nebo duets z váš videa.'
    },
    "S03-21": {
      "label": 'Nahrát Služba Oznámení',
      "description": 'Alerts pro nahrát completion, encoding readiness, a preflight QA výsledky.'
    },
    "S03-22": {
      "label": 'Value-Added Služba Oznámení',
      "description": 'Tvůrce odznaky, seasonal mission odměny, a virtual coin updates.'
    },
    "S03-23": {
      "label": 'Zabezpečení účtu Notification',
      "description": 'Kritická upozornění na nová přihlášení zařízení, změny hesla/PINu a MFA.'
    },
    "S03-24": {
      "label": 'V-App Nahoře Banner Reminder',
      "description": 'Zobrazit non-blocking nahoře notification banners while browsing uvnitř KuroTube.'
    },
    "S04-01": {
      "label": 'Notification',
      "description": 'Povolit nebo ztlumit incoming direct message a chat room oznámení.'
    },
    "S04-02": {
      "label": 'Direct Messages Smart Filtr',
      "description": 'Automatically filtr spam, suspicious odkazy, a neznámá sender bursts.'
    },
    "S04-03": {
      "label": 'Spravovat výchozí klíčová slova blokovaných zpráv',
      "description": 'Přidat, toggle, odebrat, nebo obnovit keywords to automatically skrýt matching messages.'
    },
    "S04-04": {
      "label": 'Odpovědi & @',
      "description": 'Vyberte kdo může notify nebo reach vy via odpovědi a @mentions.'
    },
    "S04-05": {
      "label": 'To se mi líbí',
      "description": 'Vyberte čí to se mi líbí trigger oznámení na váš videa a komentáře.'
    },
    "S04-06": {
      "label": 'Noví sledující',
      "description": 'Souhrn Nedávné oznámení, Nikdy nebo Připomenout mi pro nové sledující.'
    },
    "S04-07": {
      "label": 'Collapse Mentioned Uživatel Messages',
      "description": 'Sbalte zprávy vláken s více zmínkami do kompaktních rozbalitelných náhledů.'
    },
    "S04-08": {
      "label": 'Blocklist Management',
      "description": 'Zobrazit a odblokovat blokováno uživatelé; synced directly s Soukromí blokováno uživatelé.'
    },
    "S04-09": {
      "label": 'Anti-Harassment Notification',
      "description": 'Separately restrict kdo může post komentáře, opinions, nebo send soukromé messages.'
    },
    "S05-01": {
      "label": 'Vymazat Úložiště Space',
      "description": 'Získejte zpět miniatury v mezipaměti a dočasná data bez smazání stažených souborů nebo účtu.'
    },
    "S05-02": {
      "label": 'Obrázek Watermark Nastavení',
      "description": 'Vyberte Zakázáne, Střed of Obrázek, nebo Vpravo Dole pro exported/shared obrázky.'
    },
    "S05-03": {
      "label": 'Automaticky-Prepare Installation Packages na Wi-Fi',
      "description": 'Pre-stage app shell updates only kdy Připojeno to unmetered Wi-Fi.'
    },
    "S05-04": {
      "label": 'Clipboard Automaticky-Jump',
      "description": 'Offer an explicit banner prompt kdy vy paste/focus s a KuroTube odkaz.'
    },
    "S05-05": {
      "label": 'Screenshot Quick Sharing',
      "description": 'Quick sdílet button po player frame capture (respects Vault/Incognito rules).'
    },
    "S05-06": {
      "label": 'Timer',
      "description": 'Automaticky-pozastavit přehrávání po Zakázáne, 15, 30, 60, 120 min, nebo Vlastní délka.'
    },
    "S06-01": {
      "label": 'Kvalita videa v mobilních sítích',
      "description": 'Automaticky (doporučeno), Vyšší kvalita obrazu nebo Spořič dat u mobilních dat.'
    },
    "S06-02": {
      "label": 'Kvalita videa na Wi-Fi',
      "description": 'Přepínač submenu: Automaticky (doporučeno), Vyšší kvalita obrazu nebo Spořič dat.'
    },
    "S06-03": {
      "label": 'Kvalita zvuku',
      "description": 'Vyberte Vyšší kvalita zvuku nebo Normální předvolbu zvukového streamu.'
    },
    "S07-01": {
      "label": 'Automaticky přehrát další video',
      "description": 'Automaticky přejít na další video nebo epizodu, když přehrávání skončí.'
    },
    "S07-02": {
      "label": 'Double-Klepněte to Seek',
      "description": 'Seek interval z 5 to 60 sekundy (step 5s), použito pro double-klepněte a arrow keys.'
    },
    "S07-03": {
      "label": 'Zoom to Fit Screen',
      "description": 'Výchozí režim poměru stran videa vyplní zobrazovací plochu bez černých pruhů letterbox.'
    },
    "S07-04": {
      "label": 'Picture-v-Picture',
      "description": 'Povolit floating Picture-v-Picture přehrávání kde supported od váš browser/device.'
    },
    "S08-01": {
      "label": 'Režim ukládání dat',
      "description": 'Hlavní přepínač uplatňující datově úsporné limity napříč streamováním a stahováním.'
    },
    "S08-02": {
      "label": 'Reduce Smart Stáhnout Kvalita',
      "description": 'Omezí doporučená chytrá stahování na pozadí na 360p.'
    },
    "S08-03": {
      "label": 'Reduce Stáhnout Kvalita',
      "description": 'Automaticky omezit offline stahování na 480p nebo nižší.'
    },
    "S08-04": {
      "label": 'Stahovat pouze přes Wi-Fi nebo neomezená data',
      "description": 'Pozastavit downloads na metered cellular networks unless explicitly overridden.'
    },
    "S08-05": {
      "label": 'Nahrát nad Wi-Fi Only',
      "description": 'Zařaďte nahrávání videí tvůrců do fronty v mobilních sítích, dokud nebude k dispozici Wi-Fi.'
    },
    "S08-06": {
      "label": 'Ztlumeno Přehrávání if Feeds nad Wi-Fi Only',
      "description": 'Vypněte animované náhledy po najetí / vložené náhledy v mobilních datech; načítat pouze na Wi-Fi.'
    },
    "S08-07": {
      "label": 'Vybrat kvalitu pro každé video',
      "description": 'Prompt kvalita choice na cellular přehrávání instead of používání výchozí automaticky.'
    },
    "S08-08": {
      "label": 'Připomenutí využití mobilních dat',
      "description": 'Upozornit, když streamování s vysokým datovým tokem využívá značná mobilní data.'
    },
    "S08-09": {
      "label": 'Snížit kvalitu videa',
      "description": 'Dynamicky omezit datový tok / rozlišení přehrávání, aby se šetřila šířka pásma.'
    },
    "S09-01": {
      "label": 'Stáhnout Kvalita',
      "description": 'Výchozí offline rozlišení: 144p, 240p, 360p, 480p, 720p, 1080p nebo 1440p.'
    },
    "S09-02": {
      "label": 'Stáhnout nad Wi-Fi Only',
      "description": 'Před zahájením nového stahování videí vyžadovat připojení Wi-Fi.'
    },
    "S09-03": {
      "label": 'Recommended Downloads',
      "description": 'Povolit KuroTube navrhovat nebo zařazovat do fronty chytré offline výběry na Wi-Fi.'
    },
    "S09-04": {
      "label": 'Použít SD Card',
      "description": 'Ukládat offline videa na vyměnitelné úložiště SD, když je k dispozici na Androidu.'
    },
    "S09-05": {
      "label": 'Smazat vše Downloads',
      "description": 'Odebrat všechna offline videa s potvrzovací výzvou zobrazující počet a uvolněnou velikost.'
    },
    "S09-06": {
      "label": 'K dispozici Úložiště',
      "description": 'Visual bar of Internal Úložiště (a SD Card if present) používání real úložiště quota.'
    },
    "S10-01": {
      "label": 'Hold pro Review',
      "description": 'Automatically hold flagged nebo potentially inappropriate Živý chat messages.'
    },
    "S10-02": {
      "label": 'Nahoře Fans (Žebříček)',
      "description": 'Zobrazit Nahoře Fans žebříček během živě streams a kanál premieres.'
    },
    "S10-03": {
      "label": 'Sledovat Čas XP',
      "description": 'Earn a award živě sledovat-čas EXP toward seasonal odznaky.'
    },
    "S10-04": {
      "label": 'Superchat & Sticker Celebrations',
      "description": 'Zobrazit celebratory animations pro virtual superchat stickers v Živý chat.'
    },
    "S11-01": {
      "label": 'Accessibility Player',
      "description": 'Keep player controls visible longer s vymazat focusable přeskočit/titulky controls.'
    },
    "S12-01": {
      "label": 'Nápověda',
      "description": 'Otevřen Nápověda Střed FAQ s instant hledat a topic guides.'
    },
    "S12-02": {
      "label": 'KuroTube Zásady ochrany osobních údajů',
      "description": 'Přečtěte si, jak KuroTube chrání váš účet, místní data a ovládací prvky soukromí.',
      "submenuGroupLabel": 'Informační centrum'
    },
    "S12-03": {
      "label": 'KuroTube Podmínky služod',
      "description": 'Review usage rules, tvůrce ownership, a virtual coin pokyny.',
      "submenuGroupLabel": 'Informační centrum'
    },
    "S12-04": {
      "label": 'Send Zpětná vazba',
      "description": 'Odesílejte hlášení o chybách nebo návrhy přímo do databáze ke kontrole administrátorem.',
      "submenuGroupLabel": 'Informační centrum'
    },
    "S12-05": {
      "label": 'O aplikaci KuroTube',
      "description": 'App version, build hash, otevřen-source licenses, PWA install, a Pokyny pro komunitu.',
      "submenuGroupLabel": 'Informační centrum'
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": 'Účet',
      "description": 'Sub-profiles, Připojeno identity, a deletion status'
    },
    "adv-appearance": {
      "title": 'Vzhled',
      "description": 'Tmavý, Světlý, AMOLED, High Contrast, Motiv Studio & motion'
    },
    "adv-language-region": {
      "title": 'Jazyk',
      "description": 'Jazyk aplikace a překlad příspěvků pomocí AI'
    },
    "adv-player": {
      "title": 'Player',
      "description": 'Rychlost, loop, remappable keyboard shortcuts, a gestures'
    },
    "adv-audio": {
      "title": 'Audio',
      "description": 'SFX, předvolby ekvalizéru, normalizace hlasitosti a zvukové stopy'
    },
    "adv-subtitles": {
      "title": 'Titulky',
      "description": 'Titulky sizing, background opacity, bilingual, SDH, Reklama & Sign Jazyk'
    },
    "adv-danmaku": {
      "title": 'Danmaku',
      "description": 'Danmaku density, opacity, rychlost, a Spoiler Guard odkaz'
    },
    "adv-background-playback": {
      "title": 'Background přehrávání',
      "description": 'Režim pouze zvuk a ovládací prvky přehrávání na pozadí'
    },
    "adv-data-storage": {
      "title": 'Data a úložiště',
      "description": 'Historie automaticky-smazat, cache clearing, performance tier, export/import'
    },
    "adv-notifications": {
      "title": 'Oznámení',
      "description": 'Quiet hodiny, časové pásmo, frequency caps, a Smart Digest'
    },
    "adv-privacy": {
      "title": 'Soukromí',
      "description": 'Incognito, Soukromé Vault, subscriptions, to se mi líbí, a blocklist'
    },
    "adv-security": {
      "title": 'Zabezpečení',
      "description": 'Heslo, 2FA/TOTP, Passkeys, App Lock PIN, aktivní sessions & audit log'
    },
    "adv-parental-controls": {
      "title": 'Parental controls',
      "description": 'Kids Mode, týdně kids nahlásit, a Shorts/čas PIN lock'
    },
    "adv-about": {
      "title": 'O aplikaci',
      "description": 'Podmínky, Zásady ochrany osobních údajů, Pokyny pro komunitu, Zpětná vazba, Licenses'
    }
  },
  "validation": {
    "nicknameLength": 'Nickname musí být 2 to 24 znaků',
    "nicknameProhibited": 'Nickname contains a reserved nebo prohibited word',
    "payloadObject": 'Nastavení payload musí být an object',
    "invalidGender": 'Neplatné gender selection',
    "futureDob": 'Datum narození nemůže být v budoucnosti',
    "signatureMax": 'Osobní signature max length je 120 znaků',
    "invalidCertification": 'Neplatné certification status',
    "breakIntervalRange": 'Break interval musí být mezi 5 a 240 minuty',
    "shortsLimitRange": 'Shorts limit musí být mezi 5 a 360 minuty',
    "invalidRepliesAudience": 'Neplatné Odpovědi & @ publikum option',
    "invalidLikesAudience": 'Neplatné To se mi líbí publikum option',
    "invalidFollowersOption": 'Neplatná možnost Noví sledující',
    "invalidFieldAudience": 'Neplatná hodnota publika pole {field}',
    "invalidBlocklistArray": 'Neplatné seznam blokování pole klíčových slov',
    "invalidWatermark": 'Neplatné vodoznak umístění',
    "invalidDefaultImageQuality": 'Neplatné výchozí obrázek kvalita',
    "invalidTimerOption": 'Neplatné časovač možnost',
    "customTimerRange": 'Vlastní časovač minuty musí být mezi 1 a 600',
    "invalidSleepReminder": 'Neplatné spánek připomenutí možnost',
    "invalidMobileQuality": 'Neplatné mobilní síť kvalita',
    "invalidWifiQuality": 'Neplatné Wi-Fi kvalita',
    "invalidAudioQuality": 'Neplatné zvuk kvalita',
    "doubleTapRange": 'dvojitý-klepněte posun musí být 5 do 60 sekundy (krok 5)',
    "invalidSingleColAutoplay": 'Neplatné jednosloupcový automatické přehrávání možnost',
    "invalidHomepageAutoplay": 'Neplatné domovská stránka automatické přehrávání možnost',
    "invalidPipSize": 'Neplatné PiP velikost možnost',
    "invalidAudioDynamic": 'Neplatné zvuk dynamický režim',
    "invalidColorFilter": 'Neplatné barva filtr režim',
    "invalidDownloadRes": 'Neplatné stáhnout rozlišení',
    "invalidHideControlsDelay": 'Neplatné skrýt přehrávač ovládací prvky zpoždění',
    "invalidThemeMode": 'Neplatné motiv režim',
    "invalidMotionMode": 'Neplatné pohyb režim',
    "invalidLanguage": 'Neplatné jazyk výběr',
    "invalidAiTranslation": 'Neplatné AI překlad nastavení',
    "fontScaleRange": 'písmo měřítko musí být mezi 85% a 200%',
    "unknownGroup": 'Neznámá nastavení skupina: {groupId}'
  }
};

export const csHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-account-1": {
    "title": 'Jak do Registrovat se a nový Účet a Authenticate na KuroTube',
    "summary": 'KuroTube nabízí flexibilní úvod pro nový diváci. Vy může registrovat se an oficiální účet používání ověřeno Google sign-v integrace nebo procházet obsah okamžitě via Host režim bez registrace nahoru front.',
    "prerequisites": 'An aktivní internetové připojení a an aktivní Google účet pokud vy chtít do synchronizovat data napříč zařízení.',
    "notes": 'Pro Host režim uživatelé, vše data je uloženo místně na váš zařízení. Vy může odkaz an oficiální Google účet kdykoli v Nastavení účtu bez losing místní Historie sledování.',
    "steps": [
      {
        "title": 'Otevřen Uživatel navigace nabídka',
        "description": 'Na KuroTube Domovská stránka, klepněte Uživatel Profil ikona v nahoře-vpravo roh nebo swipe z vlevo okraj do otevřen navigace zásuvka.',
        "keywords": [
          "User Profile",
          "Drawer Menu",
          "KuroTube"
        ]
      },
      {
        "title": 'Vyberte Váš ověření způsob',
        "description": 'Klepněte Přihlásit se s Google pro automatic synchronizovat via Google Credential Manager, nebo klepněte Procházet jako Host pokud vy chtít do začít sledování videa okamžitě bez credentials.',
        "keywords": [
          "Přihlásit se pomocí Google",
          "Credential Manager",
          "Guest Mode"
        ]
      },
      {
        "title": 'Potvrdit souhlas a Účet autorizace',
        "description": 'Sledovat One-Klepněte Přihlásit se autorizace výzva. Jednou ověření dokončí, váš profil stane se aktivní s přístup do historie a seznamy videí.',
        "keywords": [
          "Přihlášení jedním klepnutím",
          "Account Authorization",
          "User Profile"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": 'Guide do Updating Zobrazit Jméno, Uživatel identifikátor, a Kanál avatar fotografie',
    "summary": 'Každý tvůrce a anime fanoušek na KuroTube může přizpůsobit jejich kanál identita do vybudovat a výraznou a rozpoznatelnou přítomnost v komunita.',
    "prerequisites": 'Signed-v uživatel účet s a 1:1 JPG, PNG, nebo WebP obrázek pro avatar.',
    "notes": 'Kanál identifikátor změny jsou omezeny do dvakrát každý 14 dny do udržet váš kanál odkazy konzistentní.',
    "steps": [
      {
        "title": 'Otevřen Váš Kanál Stránka',
        "description": 'Klepněte Profil tab v dole navigace bar, then vyberte Váš Kanál.',
        "keywords": [
          "Profile",
          "Your Channel",
          "Identity"
        ]
      },
      {
        "title": 'Otevřen identita úprava formulář',
        "description": 'Klepněte Upravit profil pod váš Název kanálu karta do otevřen profil editor.',
        "keywords": [
          "Edit Profile",
          "Form"
        ]
      },
      {
        "title": 'Aktualizovat Details a Nahrát a nový avatar',
        "description": 'Zadejte a nový Zobrazit Jméno a unique Kanál identifikátor (@uživatelské jméno format). Klepněte camera ikona na váš Profilová fotka do vyberte a nový avatar z váš zařízení.',
        "keywords": [
          "Display Name",
          "Channel Handle",
          "Avatar"
        ]
      },
      {
        "title": 'Uložit Váš změny',
        "description": 'Review váš bio text a vybráno fotografie, then klepněte Uložto změny. Updates použít okamžitě napříč KuroTube.',
        "keywords": [
          "Save Changes",
          "KuroTube Network"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": 'Heslo Recovery Procedure a Handling Uzamčen Accounts',
    "summary": 'pokud vy forget váš heslo nebo váš účet je temporarily uzamčen pro safety, KuroTube provides encrypted e-mail-based self-služba recovery.',
    "prerequisites": 'přístup do inbox z e-mail adresa registrováno na váš KuroTube účet.',
    "notes": 'pokud recovery e-mail je ne v váš primary inbox, zkontrolovat váš Spam nebo Promotions folder.',
    "steps": [
      {
        "title": 'Otevřen Účet Recovery',
        "description": 'Na sign-v dialog, klepněte Zapomněli jste heslo? odkaz beneath input pole.',
        "keywords": [
          "Forgot Password?",
          "Account Recovery"
        ]
      },
      {
        "title": 'Send a Obnovit Odkaz Request',
        "description": 'Zadejte váš registrováno e-mail adresa a klepněte Send Recovery Odkaz.',
        "keywords": [
          "Registered Email",
          "Send Recovery Link"
        ]
      },
      {
        "title": 'Ověřit Používání Zabezpečení Odkaz',
        "description": 'Otevřen váš e-mail app, locate oficiální message z KuroTeam Zabezpečení, a klikněte ověření odkaz v rámci jeho 15-minuta validity window.',
        "keywords": [
          "KuroTeam Security",
          "Verification Link",
          "15-Minute Expiry"
        ]
      },
      {
        "title": 'Vytvořit a Strong Nové heslo',
        "description": 'Vyberte a Nové heslo s v least 8 znaků combining uppercase letters, numbers, a special symbols.',
        "keywords": [
          "Strong Password",
          "8 Characters",
          "Special Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": 'Managing Multiple Accounts a Switching Tvůrce Kanál Profiles',
    "summary": 'Uživatelé managing multiple anime channels (such jako hudba curation a hraní channels) může přepnout profiles seamlessly bez repeatedly signing out a zpět v.',
    "notes": 'Notification preferences jsou managed independently pro each kanál profil.',
    "steps": [
      {
        "title": 'Otevřen Účet Switcher',
        "description": 'Otevřen navigace zásuvka, then klepněte small arrow další do váš primary profil jméno.',
        "keywords": [
          "Drawer",
          "Account Switcher",
          "Primary Profile"
        ]
      },
      {
        "title": 'Vyberte an Účet nebo Přidat a nový One',
        "description": 'Klepněte another saved kanál profil z list, nebo klepněte Přidat Účet do odkaz an additional účet.',
        "keywords": [
          "Add Account",
          "Channel List"
        ]
      },
      {
        "title": 'Potvrdit Session Přepnout',
        "description": 'KuroTube okamžitě loads configuration, historie, a permissions z chosen kanál.',
        "keywords": [
          "Session Switch",
          "Permissions"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": 'Jak do Ověřit a nový E-mail Adresa Po Registration',
    "summary": 'Verifying váš e-mail lets vy recover váš účet, receive zabezpečení alerts, a unlock full nahrát a komentář features na KuroTube.',
    "notes": 'ověření odkazy remain valid pro 24 hodiny a může být resent z Nastavení účtu.',
    "steps": [
      {
        "title": 'Zkontrolovat Váš Registrováno E-mail Inbox',
        "description": 'Otevřen inbox z váš registrováno e-mail a look pro oficiální KuroTube E-mail Confirmation message.',
        "keywords": [
          "Email Verification",
          "Inbox"
        ]
      },
      {
        "title": 'Klikněte Potvrdit nebo Zadejte Kód',
        "description": 'Klepněte Ověřit Nyní uvnitř e-mail nebo zadejte 6-digit confirmation kód v app ověření dialog.',
        "keywords": [
          "Confirmation Code",
          "Verify Now"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": 'Rules pro Choosing a Unique @uživatelské jméno identifikátor a Vlastní Kanál Odkaz',
    "summary": 'Kanál handles let diváci najít váš kanál directly s an @ prefix a dát vy a clean vlastní short URL.',
    "notes": 'Previously použito handles jsou released po a 14-den cooldown period.',
    "steps": [
      {
        "title": 'Otevřen identifikátor Nastavení v Upravit profil',
        "description": 'Jít do Profil > Upravit profil a locate Kanál identifikátor pole.',
        "keywords": [
          "Channel Handle",
          "Short URL"
        ]
      },
      {
        "title": 'Použít System-Povoleno Znaků',
        "description": 'Použít 3 do 30 znaků s lowercase letters, numbers, dots, underscores, nebo hyphens bez spaces.',
        "keywords": [
          "Allowed Characters",
          "Unique Username"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": 'Nahrávání a Customizing Váš Tvůrce Kanál Header Banner',
    "summary": 'A kanál banner provides wide visual branding v nahoře z váš kanál stránka napříč phones a tablets.',
    "prerequisites": 'Prepare an obrázek v least 2048x1152 pixels s important text centered v safe area.',
    "steps": [
      {
        "title": 'Otevřen Manage Kanál',
        "description": 'Jít do Váš Kanál a klepněte Upravit profil nebo pencil ikona na banner area.',
        "keywords": [
          "Channel Banner",
          "Edit Profile"
        ]
      },
      {
        "title": 'Vyberte a Crop Obrázek banneru',
        "description": 'Vybrat an obrázek z váš gallery, adjust crop so core artwork fits mobilní viewports, a klepněte Uložit.',
        "keywords": [
          "Crop Banner",
          "Safe Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": 'Adding Bio Descriptions, Vydání Schedules, a Social Media Odkazy',
    "summary": 'Filling out O aplikaci section helps nový diváci understand váš anime obsah focus a najít váš oficiální komunita odkazy.',
    "steps": [
      {
        "title": 'Otevřen O aplikaci pole v Upravit profil',
        "description": 'Jít do Profil > Upravit profil a scroll do Popis kanálu.',
        "keywords": [
          "Channel Bio",
          "About Channel"
        ]
      },
      {
        "title": 'Přidat oficiální Odkazy a Uložit',
        "description": 'Psát váš kanál souhrn a přidat nahoru do 5 ověřeno external odkazy such jako X, Discord, nebo váš tvůrce site.',
        "keywords": [
          "Social Links",
          "Release Schedule"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": 'Eligibility a Applying pro Kanál Ověřeno Odznak',
    "summary": ' ověřeno checkmark confirms authenticity z oficiální studios, VTubers, anisong musicians, nebo popular tvůrci na KuroTube.',
    "prerequisites": 'V least 10,000 aktivní odběratelé, a dokončit profil, a konzistentní original uploads.',
    "steps": [
      {
        "title": 'Zkontrolovat Eligibility v Studio pro tvůrce',
        "description": 'Otevřen Profil > Studio pro tvůrce > ověření Status do zkontrolovat automatic eligibility criteria.',
        "keywords": [
          "Verified Badge",
          "Verification Status"
        ]
      },
      {
        "title": 'Submit Authenticity Review formulář',
        "description": 'Attach brand identita proof nebo oficiální portfolio odkazy, a wait 5–7 firma dny pro KuroTeam review.',
        "keywords": [
          "Authenticity Review",
          "KuroTeam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": 'Feature Differences Mezi Host režim a Registrováno Accounts',
    "summary": 'Understand differences mezi browsing jako a Host a signing v s an oficiální účet so vy může vyberte co suits váš needs.',
    "steps": [
      {
        "title": 'Zkontrolovat Host režim Capabilities',
        "description": 'V Host režim, vy může freely sledovat 60FPS videa, hledat obsah, a udržet místní historie na one zařízení.',
        "keywords": [
          "Guest Mode",
          "Local History"
        ]
      },
      {
        "title": 'Unlock Full Features od Signing V',
        "description": 'Přihlásit se do odebírat do channels, post Danmaku, použít KuroCoin, a synchronizovat seznamy videí do cloud.',
        "keywords": [
          "Official Account",
          "Cloud Sync"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": 'Migrace historie a uložených seznamů z režimu hosta na nový účet',
    "summary": 'Když přejdeš z režimu hosta na oficiální účet, tvá nedávná místní historie sledování a uložené seznamy se hladce sloučí.',
    "steps": [
      {
        "title": 'Přihlásit se z an Aktivní Host Session',
        "description": 'Otevřen zásuvka nebo Profil while v a Host session, then klepněte Přihlásit se nebo Registrovat se.',
        "keywords": [
          "Data Migration",
          "Guest Session"
        ]
      },
      {
        "title": 'Schválit Merging místní data',
        "description": 'Kdy prompted, vyberte Merge místní Historie do transfer Přehrát později a zařízení historie do váš účet.',
        "keywords": [
          "Merge History",
          "Watch Later"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": 'Přepínání jazyka rozhraní aplikace mezi indonéštinou a angličtinou',
    "summary": 'KuroTube supports instant živě jazyk switching napříč interface bez restarting app.',
    "steps": [
      {
        "title": 'Otevřen Zobrazit Nastavení',
        "description": 'Otevři Nastavení z postranního panelu nebo nabídky profilu a pak vyber Zobrazení a aplikace.',
        "keywords": [
          "Language Settings",
          "Display & App"
        ]
      },
      {
        "title": 'Vyberte Váš Preferred Jazyk',
        "description": 'Vyberte English nebo Bahasa Indonesia v jazyk selector. Vše navigace popisky a menus aktualizovat okamžitě.',
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": 'Jak do Request Permanent Účet Deletion a 14-Den Grace Period',
    "summary": 'Uživatelé může permanently smazat jejich účet a osobní data s a 14-den grace period protecting against accidental deletion.',
    "notes": 'Během 14-den grace period, vy může zrušit deletion kdykoli od signing zpět v.',
    "steps": [
      {
        "title": 'přístup Deletion Options v Nastavení',
        "description": 'Jít do Nastavení > Účet & Zabezpečení a scroll do Danger Zone v dole.',
        "keywords": [
          "Delete Account",
          "Danger Zone"
        ]
      },
      {
        "title": 'Potvrdit Deletion Naplánovat',
        "description": 'Klepněte Request Účet Deletion a dokončit ověření. účet enters a 14-den hold před permanent removal.',
        "keywords": [
          "14-Day Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": 'Canceling an Účet Deletion Request Před Deadline',
    "summary": 'pokud vy změnit váš mind po scheduling účet closure, vy může restore váš účet v one klepněte.',
    "steps": [
      {
        "title": 'Sign Zpět Into Naplánováno Účet',
        "description": 'Přihlásit se používání váš e-mail a heslo před naplánováno deletion datum.',
        "keywords": [
          "Cancel Account Deletion",
          "Reactivation"
        ]
      },
      {
        "title": 'Klepněte Zrušit Deletion',
        "description": 'Otevřen Nastavení > Účet & Zabezpečení a klepněte Zrušit Účet Deletion do restore full services.',
        "keywords": [
          "Account Recovery",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": 'Stahování kopie tvých osobních dat a archivu aktivity',
    "summary": 'Export dat ti umožní zálohovat historii sledování, komentáře a metadata videí ve formátu JSON nebo CSV.',
    "steps": [
      {
        "title": 'Otevřen Soukromí & data Nastavení',
        "description": 'Přejdi do Nastavení > Soukromí a data a vyber Exportovat má data.',
        "keywords": [
          "Export Data",
          "Personal Archive"
        ]
      },
      {
        "title": 'Vyberte Kategorie a Stáhnout Soubor',
        "description": 'Zkontrolovat data kategorie do include a klepněte Vytvořit Archive. A stáhnout odkaz je odeslán do váš ověřeno e-mail.',
        "keywords": [
          "JSON",
          "CSV",
          "Download Archive"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": 'Linking a Changing Primary E-mail Adresa na KuroTube',
    "summary": 'Updating váš primary e-mail ensures zabezpečení alerts a oznámení udržet arriving pokud váš old inbox je retired.',
    "steps": [
      {
        "title": 'Jít do Účet & Zabezpečení Nastavení',
        "description": 'Otevřen Nastavení a vyberte Registrováno E-mail v nahoře z Účet & Zabezpečení tab.',
        "keywords": [
          "Change Email",
          "Primary Email"
        ]
      },
      {
        "title": 'Ověřit Ownership z Old a nový Emails',
        "description": 'Potvrdit via OTP odeslán do váš old e-mail, then klikněte activation odkaz v váš nový inbox.',
        "keywords": [
          "Verify New Email",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": 'Managing Profil Online Status a Komunita Availability',
    "summary": 'Vy může control whether green online indicator dot na váš avatar je visible do tvůrci a přátelé.',
    "steps": [
      {
        "title": 'Otevřen Profil Soukromí Nastavení',
        "description": 'Jít do Profil > Nastavení > Soukromí & data.',
        "keywords": [
          "Online Status",
          "Profile Privacy"
        ]
      },
      {
        "title": 'Toggle přítomnost Indicator Na nebo Off',
        "description": 'Přepnout Zobrazit Online Status na nebo off based na váš soukromí preference.',
        "keywords": [
          "Green Dot",
          "Privacy"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": 'Syncing Profil a Preferences napříč Telefon a Tablet',
    "summary": 'seznamy videí, přehrávání průběh, a zobrazit preferences automatically synchronizovat kdy vy Přihlásit se na another zařízení.',
    "steps": [
      {
        "title": 'Použít Same Google nebo E-mail Účet',
        "description": 'Ověřit both zařízení jsou signed into identical KuroTube účet ID.',
        "keywords": [
          "Sync",
          "Multi-Device"
        ]
      },
      {
        "title": 'Pull Dolů do Obnovit data',
        "description": 'Pull dolů do obnovit na Profil nebo Domů do okamžitě load váš nejnovější sledovat průběh.',
        "keywords": [
          "Pull to Refresh",
          "Watch Progress"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": 'Changing Váš Heslo účtu Periodically v Zabezpečení Nastavení',
    "summary": 'Updating váš heslo regularly helps protect tvůrce accounts against credential leaks na third-party services.',
    "steps": [
      {
        "title": 'Otevřen Změnit heslo formulář',
        "description": 'Jít do Nastavení > Účet & Zabezpečení a najít Změnit heslo panel.',
        "keywords": [
          "Change Password",
          "Account Security"
        ]
      },
      {
        "title": 'Zadejte Aktuální a nový Passwords',
        "description": 'Zadejte váš Aktuální heslo, typ a Nové heslo z v least 8 znaků a potvrdit do, then klepněte Uložit.',
        "keywords": [
          "Current Password",
          "New Password"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": 'Configuring Veřejné Profil Karty na Váš Kanál Stránka',
    "summary": 'Váš veřejné profil karta displays odběratel count, celkem videa, a a short souhrn visible do návštěvníci.',
    "steps": [
      {
        "title": 'Náhled Váš Veřejné Kanál',
        "description": 'Otevřen Profil a klepněte Zobrazit Kanál do inspect jak návštěvníci vidět váš kanál.',
        "keywords": [
          "View Channel",
          "Profile Card"
        ]
      },
      {
        "title": 'Adjust Layout a Viditelnost',
        "description": 'Použít soukromí toggles do decide whether váš subscriptions list a Oblíbená videa appear na veřejné tabs.',
        "keywords": [
          "Public Tabs",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": 'Adding a Backup Telefonní číslo pro Emergency Recovery',
    "summary": 'An aktivní mobilní Telefonní číslo serves jako a fast fallback pokud vy lose přístup do váš primary e-mail inbox.',
    "steps": [
      {
        "title": 'Otevřen Zabezpečení účtu Nastavení',
        "description": 'Přejdi do Nastavení > Účet a zabezpečení a vyber Telefon pro obnovení.',
        "keywords": [
          "Phone Number",
          "Emergency Recovery"
        ]
      },
      {
        "title": 'Ověřit 6-Digit SMS Kód',
        "description": 'Zadejte váš Telefonní číslo s země kód (e.g. +62) a submit 6-digit SMS kód.',
        "keywords": [
          "SMS Code",
          "Country Code"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": 'Handling Temporary Účet Suspension Notices',
    "summary": 'Understand temporary suspension reasons a jak do submit an oficiální appeal pokud a restriction byl triggered mistakenly.',
    "steps": [
      {
        "title": 'Přečteno Notice Reason',
        "description": 'Review restriction details odeslán do váš registrováno e-mail nebo displayed v sign-v banner.',
        "keywords": [
          "Account Suspended",
          "Policy Violation"
        ]
      },
      {
        "title": 'Submit an Appeal via Podpora formulář',
        "description": 'Klepněte Submit Appeal a clearly explain context so moderators může review váš Stav účtu.',
        "keywords": [
          "Submit Appeal",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": 'nastavení Časové pásmo Preferences a Premiéra Datum Formats',
    "summary": 'Časové pásmo nastavení ensure anime Premiéra countdowns a nový epizoda vydání schedules reflect váš místní čas accurately.',
    "steps": [
      {
        "title": 'Otevřen Zobrazit & App Nastavení',
        "description": 'Přejdi do Nastavení > Zobrazení a aplikace a najdi Časové pásmo.',
        "keywords": [
          "Time Zone",
          "Local Time"
        ]
      },
      {
        "title": 'Povolit Automatic zařízení Detekce',
        "description": 'Vyberte Sledovat System Časové pásmo nebo manually vyberte a zone such jako Asia/Jakarta (GMT+7).',
        "keywords": [
          "GMT+7",
          "Premiere Schedule"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": 'Managing Firma, VTuber Agency, a Hudba Popisek Brand Accounts',
    "summary": 'Brand accounts povolit multiple managers do operate an oficiální kanál bez sharing primary vlastník heslo.',
    "steps": [
      {
        "title": 'Convert do a Brand Kanál v Studio',
        "description": 'Otevřen Studio pro tvůrce > Nastavení kanálu > Tým Permissions.',
        "keywords": [
          "Brand Account",
          "VTuber Agency"
        ]
      },
      {
        "title": 'Invite Trusted Managers nebo Editors',
        "description": 'Zadejte tým člen emails a assign je roles jako Manager, editor, nebo Analýzy Divák.',
        "keywords": [
          "Team Roles",
          "Channel Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": 'Troubleshooting Google One-Klepněte Sign-V Failures na Android',
    "summary": 'pokud Google sign-v výzva fails do appear nebo load váš účet, sledovat tyto Credential Manager troubleshooting kroky.',
    "steps": [
      {
        "title": 'Ensure Google Přehrát Services Jsou Installed a Aktivní',
        "description": 'Zkontrolovat pro Google Přehrát Services updates na váš Android zařízení a ověřit v least one Google účet je signed v.',
        "keywords": [
          "Google Play Services",
          "Jedno klepnutí"
        ]
      },
      {
        "title": 'Použít Alternative E-mail Sign-V',
        "description": 'pokud issues persist na non-GMS zařízení, použít Přihlásit se s E-mail & Heslo na přihlášení screen.',
        "keywords": [
          "Alternative Login",
          "Email Password"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": 'Signing Out Safely na Shared zařízení',
    "summary": 'Vždy Odhlásit se po používání a borrowed telefon nebo tablet so váš Historie sledování a KuroCoin zůstatek remain protected.',
    "steps": [
      {
        "title": 'Otevřen Účet nabídka v Nahoře-Vpravo roh',
        "description": 'Klepněte váš profil avatar v header nebo otevřen Profil tab v dole navigace bar.',
        "keywords": [
          "Sign Out",
          "Shared Device"
        ]
      },
      {
        "title": 'Vyberte Odhlásit se a Vymazat Session Cache',
        "description": 'Klepněte Odhlásit se. app clears váš aktivní session token a safely returns do Host režim.',
        "keywords": [
          "Sign Out",
          "Session Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": 'Guide do sledování 60FPS Ultra HD Anime a rozlišení Nastavení',
    "summary": 'KuroTube je built do přehrát anime a action animace v native 60FPS high frame rates, delivering noticeably smoother fight choreography a visual effects than standard players.',
    "prerequisites": 'Minimum internetové připojení rychlost z 10 Mbps pro 1080p 60FPS a 25 Mbps pro 4K UHD.',
    "notes": 'pokud váš internetové rychlost fluctuates, KuroTube intelligently enables adaptive bitrate streaming do udržet přehrávání smooth.',
    "steps": [
      {
        "title": 'Otevřen video přehrávač Nastavení',
        "description": 'Zatímco se video přehrává, klepni na obrazovku a zobraz ovládací prvky přehrávače, pak klepni na ikonu ozubeného kolečka (Nastavení) v pravém horním rohu.',
        "keywords": [
          "Player Controls",
          "Gear Icon",
          "Settings"
        ]
      },
      {
        "title": 'Vyberte video Kvalita nabídka',
        "description": 'V rozbalovací nabídce vyber Kvalita videa. Uvidíš seznam dostupných rozlišení označených 60FPS.',
        "keywords": [
          "Video Quality",
          "60FPS Resolution",
          "1080p60"
        ]
      },
      {
        "title": 'Použít Preferred rozlišení',
        "description": 'Vyberte 1080p 60FPS nebo 4K 60FPS. přehrávač transitions seamlessly bez interrupting zvuk přehrávání.',
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": 'Jak do Použít Picture-v-Picture (PiP) a Mini přehrávač',
    "summary": 'Picture-v-Picture (PiP) lets vy sledovat anime epizody v a floating mini window while používání other apps nebo browsing KuroTube.',
    "prerequisites": 'Picture-v-Picture (PiP) permission je Povoleno v váš Android zařízení system nastavení.',
    "notes": 'do zavřít PiP window, simply přetáhněte do onto dismiss X v dole z váš screen.',
    "steps": [
      {
        "title": 'Přehrát video v Standard nebo Celá obrazovka Zobrazit',
        "description": 'Začít přehrává se váš chosen anime video, then klepněte screen do zobrazit přehrávač control bar.',
        "keywords": [
          "Control Bar",
          "Anime Video"
        ]
      },
      {
        "title": 'Klepněte Picture-v-Picture Ikona',
        "description": 'Klepněte PiP (dual-screen) tlačítko v dole přehrávač ovládací prvky, nebo press váš Android Domů tlačítko/gesture while přehrávání je aktivní.',
        "keywords": [
          "PiP Icon",
          "Dual Screen",
          "Home Button"
        ]
      },
      {
        "title": 'Přesunout a Resize Mini Window',
        "description": 'Přetáhněte floating window do any roh z váš screen nebo resize do používání a two-finger pinch-do-zoom gesture.',
        "keywords": [
          "Floating Window",
          "Pinch-to-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": 'Theater režim a Screen Automaticky-Rotation Nastavení',
    "summary": 'Theater režim provides a cinematic viewing frame od widening přehrávač napříč viewport bez hiding komentáře nebo descriptions.',
    "notes": 'Vy může lock screen orientation do prevent accidental rotation používání Rotation Lock toggle v quick přehrávač nabídka.',
    "steps": [
      {
        "title": 'Otevřen video Zobrazit ovládací prvky',
        "description": 'Klepněte přehrává se video screen a locate Theater režim ikona na vpravo side z control bar.',
        "keywords": [
          "Theater Mode",
          "Video Controls"
        ]
      },
      {
        "title": 'Přepnout do Cinematic Celá obrazovka Orientation',
        "description": 'Klepněte Celá obrazovka tlačítko nebo rotate váš telefon into landscape orientation pokud system Automaticky-Rotate je Povoleno.',
        "keywords": [
          "Fullscreen",
          "Auto-Rotate",
          "Landscape"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": 'Configuring Titulky, Timing synchronizovat, a Text Styling',
    "summary": 'KuroTube supports oficiální a komunita multi-jazyk titulky s crisp, customizable typografie tailored pro smartphone screens.',
    "notes": 'pokud titulky lag behind character dialogue od a few milliseconds, použít Subtitle synchronizovat slider v advanced nabídka.',
    "steps": [
      {
        "title": 'Zapnout Uzavřen Titulky',
        "description": 'Klepněte CC ikona na přehrávač bar do povolit titulky okamžitě.',
        "keywords": [
          "CC Icon",
          "Closed Captions",
          "Subtitles"
        ]
      },
      {
        "title": 'Vyberte K dispozici Jazyk',
        "description": 'Vyberte váš preferred jazyk, such jako Bahasa Indonesia nebo English, z subtitle jazyk list.',
        "keywords": [
          "Indonesian",
          "English",
          "Official Subtitles"
        ]
      },
      {
        "title": 'Adjust Text Velikost a Background Contrast',
        "description": 'Jít do přehrávač Nastavení > Subtitle Style do adjust písmo velikost (Small, Medium, Large) a pusťte-shadow contrast.',
        "keywords": [
          "Subtitle Style",
          "Font Size",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": 'Selecting Dual zvuk Tracks (Original Seiyuu vs. Indonesian Dub)',
    "summary": 'Vybráno anime titles na KuroTube include multi-track zvuk, allowing vy do přepnout mezi original Japanese voice acting a oficiální Indonesian dubbing.',
    "notes": 'Dostupnost duálního zvuku závisí na licenčních podmínkách každého distributora anime na platformě.',
    "steps": [
      {
        "title": 'Otevřen zvuk Track nabídka',
        "description": 'Klepněte Gear ikona na přehrávač ovládací prvky a vyberte zvuk Track.',
        "keywords": [
          "Gear Icon",
          "Audio Track"
        ]
      },
      {
        "title": 'Vyberte Character Voice Jazyk',
        "description": 'Vyberte Japanese (Original) nebo Indonesian (Dub). zvuk switches instantly bez restarting přehrávání z beginning.',
        "keywords": [
          "Japanese Audio",
          "Dubbing",
          "Original Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": 'Ukládání mobilní data a Optimizing síť Usage',
    "summary": 'Pro snížení spotřeby mobilních dat na cestách nebo v měřených sítích nabízí KuroTube chytrý režim spořiče dat.',
    "notes": 'Jakmile se tvé zařízení znovu připojí k Wi-Fi, kvalita videa se automaticky vrátí na tvou nejvyšší preferenci.',
    "steps": [
      {
        "title": 'Otevřen App Nastavení',
        "description": 'Otevřen Nastavení z navigace sidebar nebo váš profil ikona.',
        "keywords": [
          "Settings",
          "Data Saver"
        ]
      },
      {
        "title": 'Povolit data Saver režim',
        "description": 'Zapnout data Saver toggle. Toto automatically caps streaming rozlišení v 480p whenever a cellular síť je zjištěno.',
        "keywords": [
          "Data Saver",
          "480p Cap",
          "Cellular Network"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": 'Jak do Stáhnout Videa a Sledovat Offline',
    "summary": 'Vy může uložit anime videa into místní app úložiště do sledovat kdykoli na flights nebo v areas bez mobilní reception.',
    "prerequisites": 'V least 500 MB z zdarma internal úložiště space na váš zařízení.',
    "notes": 'Stažená videa jsou systémově šifrována a bezpečně uložena uvnitř interního adresáře aplikace KuroTube.',
    "steps": [
      {
        "title": 'Vyberte a video do Stáhnout',
        "description": 'Otevři stránku sledování anime videa, které chceš uložit místně.',
        "keywords": [
          "Local Storage",
          "Download Video"
        ]
      },
      {
        "title": 'Klepněte Stáhnout tlačítko',
        "description": 'V action bar beneath Název videa, klepněte Stáhnout (Offline). Vyberte váš preferred stáhnout kvalita (Standard 480p nebo HD 720p).',
        "keywords": [
          "Download",
          "Offline Save",
          "Download Quality"
        ]
      },
      {
        "title": 'přístup Saved Videa v Offline Knihovna',
        "description": 'Po uložení lze videa přehrát kdykoli z uložených stažených souborů na kartě Profil bez nutnosti mobilních dat.',
        "keywords": [
          "Offline Downloads",
          "Zero Data"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": 'Changing video Přehrávání Rychlost z 0.25x do 2.0x',
    "summary": 'Adjust přehrávání rychlost do break dolů sakuga animace frames v slow pohyb nebo rychlost through epizoda recaps.',
    "steps": [
      {
        "title": 'Otevřen Přehrávání Rychlost nabídka',
        "description": 'Klepněte Gear ikona v přehrávač a vyberte Přehrávání Rychlost.',
        "keywords": [
          "Playback Speed",
          "Slow Motion"
        ]
      },
      {
        "title": 'Vyberte Desired Rychlost Multiplier',
        "description": 'Vybrat 0.25x, 0.5x, 1.0x (Normal), 1.25x, 1.5x, nebo 2.0x. zvuk pitch je automatically preserved so voices stay natural.',
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": 'Používání dvojitý-Klepněte Gestures do Fast-Vpřed a Rewind',
    "summary": 'Přeskočit scenes nebo replay key dialogue lines instantly bez manually dragging průběh bar.',
    "steps": [
      {
        "title": 'dvojitý-Klepněte Vpravo nebo Vlevo Side',
        "description": 'dvojitý-klepněte vpravo side z přehrávač do přeskočit vpřed 10 sekundy, nebo vlevo side do rewind 10 sekundy.',
        "keywords": [
          "Double Tap",
          "Seek 10s"
        ]
      },
      {
        "title": 'přizpůsobit posun krok Délka',
        "description": 'Vy může přizpůsobit jump interval (5, 10, 15, nebo 30 sekundy) uvnitř přehrávač Nastavení.',
        "keywords": [
          "Seek Interval",
          "Player Gestures"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": 'Adjusting Screen Brightness a Hlasitost s Swipe Gestures',
    "summary": 'V celá obrazovka režim, vertical swipes na either side adjust brightness a zvuk hlasitost bez opening system panels.',
    "steps": [
      {
        "title": 'Swipe Vlevo Side pro Brightness',
        "description": 'V celá obrazovka režim, swipe nahoru nebo dolů na vlevo half z screen do adjust zobrazit brightness.',
        "keywords": [
          "Screen Brightness",
          "Swipe Gesture"
        ]
      },
      {
        "title": 'Swipe Vpravo Side pro Media Hlasitost',
        "description": 'Swipe nahoru nebo dolů na vpravo half z screen do raise nebo lower Android media hlasitost smoothly.',
        "keywords": [
          "Media Volume",
          "Audio Sync"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": 'Enabling Přeskočit Intro a Přeskočit Outro Buttons',
    "summary": 'Během multi-epizoda marathons, automatic Přeskočit Intro tlačítko jumps vy straight into main story.',
    "steps": [
      {
        "title": 'Povolit Intro Markers v přehrávač Nastavení',
        "description": 'Jít do Nastavení > Přehrávání a povolit Zobrazit Přeskočit Intro & Outro Buttons.',
        "keywords": [
          "Skip Intro",
          "Outro",
          "Binge Watch"
        ]
      },
      {
        "title": 'Klepněte Přeskočit Kdy Opening Motiv Starts',
        "description": 'A floating Přeskočit Intro tlačítko appears pro 8 sekundy v beginning z opening sequence.',
        "keywords": [
          "Skip Button",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": 'Navigating video Kapitoly a Segment Timestamps',
    "summary": 'Long-formulář videa such jako anime reviews nebo OST compilations feature kapitola markers so vy může jump straight do specific segments.',
    "steps": [
      {
        "title": 'Zobrazit Segments na Průběh Bar',
        "description": 'Notice divider ticks along průběh bar beneath přehrávač marking boundaries mezi kapitoly.',
        "keywords": [
          "Video Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": 'Otevřen Full Kapitola List',
        "description": 'Klepněte kapitola popisek další do časovač do zobrazit dokončit kapitola list s náhled thumbnails.',
        "keywords": [
          "Chapter List",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": 'Enabling Automaticky Loop režim pro Hudba Videa',
    "summary": 'Poslouchat do váš oblíbené anime opening, OST, nebo remix na continuous opakovat od enabling Loop režim.',
    "steps": [
      {
        "title": 'Otevřen přehrávač Additional Options',
        "description": 'Klepni na ikonu ozubeného kolečka během přehrávání hudebního videa nebo jakéhokoli klipu.',
        "keywords": [
          "Loop Video",
          "Repeat Playback"
        ]
      },
      {
        "title": 'Zapnout Loop Toggle',
        "description": 'Zapni Smyčku. Video se bez problémů restartuje od 0:00, jakmile skončí.',
        "keywords": [
          "Anime Music",
          "Repeat"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": 'Configuring Další-Epizoda Automatické přehrávání',
    "summary": 'Automatické přehrávání automaticky zařadí a přehraje další epizodu nebo související video po 5sekundovém odpočtu na konci.',
    "steps": [
      {
        "title": 'Locate Automatické přehrávání Toggle Nad přehrávač',
        "description": 'V nahoře přehrávač overlay nebo nad Dále list, locate Automatické přehrávání toggle přepnout.',
        "keywords": [
          "Autoplay",
          "Next Episode"
        ]
      },
      {
        "title": 'Toggle Na nebo Off jako Desired',
        "description": 'Zapni ho pro nepřetržité přehrávání, nebo ho vypni, pokud chceš, aby se přehrávání po jednom videu zastavilo.',
        "keywords": [
          "Autoplay Switch",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": 'Používání Screen Lock do Prevent Accidental Touches',
    "summary": 'Touch lock disables vše přehrávač buttons a gestures while vy hold váš telefon comfortably.',
    "steps": [
      {
        "title": 'Klepněte Lock Ikona v Celá obrazovka',
        "description": 'Zadejte celá obrazovka režim a klepněte Padlock (Screen Lock) ikona na dole control bar.',
        "keywords": [
          "Screen Lock",
          "Touch Lock"
        ]
      },
      {
        "title": 'Unlock s Klepněte a Hold',
        "description": 'do restore přehrávač ovládací prvky, klepněte screen jednou a press a hold Unlock tlačítko pro 1 sekunda.',
        "keywords": [
          "Unlock",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": 'Přehrává se video zvuk v Background s Screen Off',
    "summary": 'Pokračuj v poslechu otaku podcastů, anisong skladeb a anime diskusí na pozadí, i když přepínáš aplikace nebo zamykáš obrazovku.',
    "steps": [
      {
        "title": 'Povolit Background Přehrát',
        "description": 'Jít do Nastavení > Přehrávání a povolit Přehrát zvuk v Background.',
        "keywords": [
          "Background Play",
          "Screen Off"
        ]
      },
      {
        "title": 'Control via Android Media Notification',
        "description": 'Kdy app je minimized, pozastavit nebo přeskočit tracks directly z Android media notification shade.',
        "keywords": [
          "Media Notification",
          "Anisong Audio"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": 'Managing Dále Fronta Bez Interrupting Přehrávání',
    "summary": 'Vytvoř sekvenční frontu videí pro svou relaci sledování, zatímco aktuální video stále hraje hladce.',
    "steps": [
      {
        "title": 'Klepněte Three-Dot nabídka na a Recommended video',
        "description": 'Při procházení doporučených videí pod přehrávačem klepni na nabídku se třemi tečkami na libovolné kartě videa.',
        "keywords": [
          "Play Queue",
          "Up Next"
        ]
      },
      {
        "title": 'Vyberte Přidat do Fronta',
        "description": 'Vybrat Přidat do Fronta do append do konec, nebo Přehrát Další do place do okamžitě další v line.',
        "keywords": [
          "Play Next",
          "Manage Queue"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": 'Expanding video do Fill celý Telefon Screen (Zoom-do-Fill)',
    "summary": 'Eliminate black pillarbox bars na tall smartphone displays (20:9 nebo 21:9) s an outward pinch gesture.',
    "steps": [
      {
        "title": 'Zadejte Full Landscape režim',
        "description": 'Zadejte celá obrazovka režim first so full zobrazit canvas je aktivní.',
        "keywords": [
          "Zoom to Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": 'Perform a Two-Finger Pinch Out',
        "description": 'Spread two fingers napříč video do expand do bezel edges, a pinch inward do revert do native 16:9.',
        "keywords": [
          "Pinch Zoom",
          "Original Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": 'sledování HDR Videa a High dynamický Range Nastavení',
    "summary": 'Na modern OLED screens, HDR-tagged videa deliver richer barvy a luminous contrast během anime battle effects.',
    "prerequisites": 'zařízení features an HDR10-capable nebo OLED zobrazit panel.',
    "steps": [
      {
        "title": 'Zkontrolovat HDR Odznak v Kvalita nabídka',
        "description": 'Klepněte Gear Ikona > video Kvalita a vybrat a rozlišení displaying HDR odznak (e.g., 1080p60 HDR).',
        "keywords": [
          "HDR10",
          "OLED Display"
        ]
      },
      {
        "title": 'Povolit Automatic Peak Brightness',
        "description": ' přehrávač automatically boosts temporary peak brightness so tmavý-scene details remain vymazat.',
        "keywords": [
          "Peak Brightness",
          "Contrast"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": 'Casting KuroTube Videa do TV via Chromecast & Cast',
    "summary": 'Užívat si anime na váš Smart TV s family používání wireless casting nad same Wi-Fi síť.',
    "prerequisites": 'Both váš telefon a Smart TV jsou Připojeno do same Wi-Fi síť.',
    "steps": [
      {
        "title": 'Klepněte Cast Ikona v přehrávač roh',
        "description": 'Klepněte video přehrávač a press screen-s-Wi-Fi (Cast) ikona v nahoře.',
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": 'Vyberte Target zařízení',
        "description": 'Vyberte váš Smart TV nebo Chromecast z list. Váš telefon then acts jako a přehrávání remote.',
        "keywords": [
          "Remote Control",
          "Wireless Cast"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": 'Displaying Technical přehrávač Diagnostics (Stats pro Nerds)',
    "summary": 'Sleduj telemetrii v reálném čase, jako je aktivní rozlišení, ztracené snímky, kodek videa a stav vyrovnávací paměti sítě.',
    "steps": [
      {
        "title": 'Povolit Diagnostics v Nastavení',
        "description": 'Jít do Nastavení > Přehrávání > Stats pro Nerds a turn toggle na.',
        "keywords": [
          "Stats for Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": 'Otevřen Stats Overlay Během Přehrávání',
        "description": 'Klepněte three-dot nabídka na přehrávač a vyberte Zobrazit Stats pro Nerds do monitor bitrate a síť health.',
        "keywords": [
          "AV1 Codec",
          "Network Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": 'Enabling Cinematic Ambient režim Around přehrávač',
    "summary": 'Okolní režim vrhá jemnou záři pod rám videa, která dynamicky odpovídá barevné paletě anime scény.',
    "steps": [
      {
        "title": 'Otevřen přehrávač Zobrazit Nastavení',
        "description": 'While sledování v standard portrait zobrazit, klepněte Gear ikona na přehrávač ovládací prvky.',
        "keywords": [
          "Ambient Mode",
          "Color Palette"
        ]
      },
      {
        "title": 'Zapnout Ambient režim',
        "description": 'Povol okolní režim, aby zmírnil přechod mezi rámem videa a tmavým OLED pozadím.',
        "keywords": [
          "Dark Background",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": 'Používání Miniatura Previews Kdy Scrubbing Timeline',
    "summary": 'Vidět živě frame thumbnails vpravo nad váš finger while dragging timeline do locate exact scene vy chtít.',
    "steps": [
      {
        "title": 'Touch a Hold Scrubber Thumb',
        "description": 'Place váš finger na přehrávání scrubber dot a slide gently vlevo nebo vpravo.',
        "keywords": [
          "Timeline Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": 'Slide Upward pro Fine Precision Seeking',
        "description": 'Přetáhněte váš finger slightly upward while scrubbing do zoom into jednotlivý-sekunda seeking precision.',
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": 'Přehrává se High-rozlišení zvuk pro Concerts & Hudba Videa',
    "summary": 'Videa tagged Hudba / MV deliver high-bitrate zvuk streams do preserve instrument clarity a vocal nuance.',
    "steps": [
      {
        "title": 'Vyberte HD video Kvalita nebo Higher',
        "description": 'Vytvořit sure data Saver režim nebo low 240p rozlišení je ne aktivní.',
        "keywords": [
          "Hi-Res Audio",
          "Anime MV"
        ]
      },
      {
        "title": 'Povolit High-Kvalita zvuk Priority v Nastavení',
        "description": 'Pod Nastavení > Přehrávání, povolit High-Kvalita zvuk Priority pro full-bitrate Opus/AAC streaming.',
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": 'Enabling Stable Hlasitost do Prevent Sudden Loudness Jumps',
    "summary": 'Balances hlasitost levels mezi quiet dialogue scenes a explosive action sequences pro comfortable earphone listening.',
    "steps": [
      {
        "title": 'Otevřen video přehrávač Nastavení',
        "description": 'Klepněte Gear ikona na přehrává se video a locate Additional Nastavení.',
        "keywords": [
          "Stable Volume",
          "Audio Normalization"
        ]
      },
      {
        "title": 'Zapnout Stable Hlasitost',
        "description": 'Zapnout Stable Hlasitost so dynamický range differences jsou leveled automatically v real čas.',
        "keywords": [
          "Dynamic Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": 'nastavení a spánek časovač pro Late-Night Viewing',
    "summary": 'Naplánovat automatic přehrávání pozastavit so videa don\'t udržet running overnight pokud vy fall asleep.',
    "steps": [
      {
        "title": 'Otevřen spánek časovač nabídka',
        "description": 'Klepněte Gear ikona v přehrávač a vyberte spánek časovač.',
        "keywords": [
          "Sleep Timer",
          "Auto Pause"
        ]
      },
      {
        "title": 'Vyberte Countdown Délka',
        "description": 'Vyberte 15 minuty, 30 minuty, 60 minuty, nebo Konec z video. Přehrávání pauses automatically kdy časovač expires.',
        "keywords": [
          "Countdown",
          "End of Video"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": 'Configuring Automatic Domů Feed video Previews (Inline Náhled)',
    "summary": 'jako vy scroll through Domů feed, karty může silently přehrát a moving náhled s titulky so vy může sample obsah před opening.',
    "steps": [
      {
        "title": 'Otevřen Domů Feed Přehrávání Nastavení',
        "description": 'Jít do Nastavení > Vzhled & App > Přehrávání v Feeds.',
        "keywords": [
          "Inline Preview",
          "Home Feed"
        ]
      },
      {
        "title": 'Vyberte Náhled Activation režim',
        "description": 'Vyberte Vždy Na, Wi-Fi Only do uložit mobilní data, nebo Off.',
        "keywords": [
          "Wi-Fi Only",
          "Save Data"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": 'Joining Naplánováno Premieres v Real Čas',
    "summary": 'Premiéry umožňují fanouškům sledovat zcela novou epizodu nebo hudební video společně v přesně stejnou sekundu po boku tvůrce.',
    "steps": [
      {
        "title": 'Klepněte Notify Mně na Premiéra karta',
        "description": 'Na a countdown Premiéra karta, klepněte Notify Mně do receive an alert 5 minuty před broadcast begins.',
        "keywords": [
          "Premiere",
          "Notify Me"
        ]
      },
      {
        "title": 'Join Waiting Room a Živý chat',
        "description": 'Otevřen sledovat stránka před countdown ends do chat živě s other fans a tvůrce.',
        "keywords": [
          "Waiting Room",
          "Live Chat"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": 'Enabling AI Automaticky-Translated Titulky Kdy Váš Jazyk Je Missing',
    "summary": 'Použij chytrý překlad titulků pomocí AI k převedení japonských nebo anglických titulků do tvého preferovaného jazyka za chodu.',
    "steps": [
      {
        "title": 'Zapnout Titulky First',
        "description": 'Klepněte CC ikona a otevřen přehrávač Nastavení > Titulky.',
        "keywords": [
          "Auto-Translate",
          "AI Captions"
        ]
      },
      {
        "title": 'Vyberte Automaticky-Translate do Váš Jazyk',
        "description": 'Klepněte Automaticky-Translate a vyberte váš desired target jazyk z list.',
        "keywords": [
          "Target Language",
          "AI Translation"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": 'nastavení Separate Výchozí video Kvalita pro Wi-Fi a mobilní data',
    "summary": 'Configure automatic kvalita profiles so přehrávač defaults do 1080p60 na Wi-Fi a data-ukládání rozlišení na cellular networks.',
    "steps": [
      {
        "title": 'Otevřen video Kvalita Preferences',
        "description": 'Navigate do Nastavení > Přehrávání > Kvalita Preferences.',
        "keywords": [
          "Quality Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": 'Assign Profiles pro Each síť Typ',
        "description": 'Vybrat Higher Picture Kvalita pro Wi-Fi a data Saver pro mobilní Networks.',
        "keywords": [
          "Network Profile",
          "Automatic"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": 'Jak do Procházet 60FPS Vertical Feed v KuroShorts',
    "summary": 'KuroShorts delivers snappy 60FPS vertical clips vy může swipe through smoothly nahoru nebo dolů.',
    "steps": [
      {
        "title": 'Otevřen Shorts Tab v navigace',
        "description": 'Klepněte KuroShorts ikona na dole navigace bar na phones nebo vlevo sidebar na tablets.',
        "keywords": [
          "Shorts Tab",
          "Vertical Navigation"
        ]
      },
      {
        "title": 'Swipe Vertically Mezi Clips',
        "description": 'Swipe nahoru do advance do další clip nebo swipe dolů do return do předchozí one.',
        "keywords": [
          "Vertical Swipe",
          "60FPS Clips"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": 'Reusing Trendy zvuk a Hudba Z Another KuroShort',
    "summary": 'Sample viral anisong tracks nebo sound clips z existing Shorts directly into váš own vertical creation.',
    "steps": [
      {
        "title": 'Klepněte Spinning zvuk Disc v Dole Vpravo',
        "description": 'While sledování a Short, klepněte rotating hudba disc ikona v dole-vpravo roh.',
        "keywords": [
          "Audio Disc",
          "Trending Sound"
        ]
      },
      {
        "title": 'Vyberte Použít Toto Sound',
        "description": 'Na sound details stránka, klepněte Použít Toto Sound do otevřen Shorts camera preloaded s track.',
        "keywords": [
          "Použít tento zvuk",
          "Shorts Camera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": 'Adding Timed Text Overlays v KuroShorts editor',
    "summary": 'Přidat dialogue titulky nebo punchline overlays do appear a disappear v exact moments v váš Short.',
    "steps": [
      {
        "title": 'Otevřen Shorts úprava Screen',
        "description": 'Po selecting nebo recording váš vertical clip, klepněte Text (Aa) tool.',
        "keywords": [
          "Timed Text",
          "Shorts Editor"
        ]
      },
      {
        "title": 'Adjust Text Zobrazit Délka',
        "description": 'Typ váš text, klepněte text bubble, a vyberte Timing do přetáhněte začít a konec body along timeline.',
        "keywords": [
          "Timeline",
          "Text Timing"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": 'Linking a Long-formulář Related video Uvnitř a KuroShort',
    "summary": 'Pošli diváky krátkých videí rovnou na tvou celou epizodu nebo dlouhometrážní Anime MV pomocí klikatelného odkazu na související video.',
    "steps": [
      {
        "title": 'Otevřen Shorts Nahrát Details',
        "description": 'Na nahrát details screen před publishing váš Short, klepněte Related video.',
        "keywords": [
          "Related Video",
          "Shorts Link"
        ]
      },
      {
        "title": 'Vyberte a Celé video Z Váš Kanál',
        "description": 'Vybrat a relevant full-length video. A clickable odkaz chip appears vpravo nad Short název.',
        "keywords": [
          "Shorts Link",
          "Video Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": 'Applying Barva Filters a Anime Effects v Shorts Recorder',
    "summary": 'Enhance váš footage s barva grading presets líbí se cyberpunk neon, sakura pastel, nebo cinematic anime contrast.',
    "steps": [
      {
        "title": 'Otevřen Filtr Panel v Shorts Camera',
        "description": 'Klepněte Filters ikona na vpravo toolbar z Shorts camera interface.',
        "keywords": [
          "Anime Filters",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": 'Náhled a Vyberte Váš Preset',
        "description": 'Swipe through presets živě a klepněte váš oblíbené look před recording.',
        "keywords": [
          "Sakura Pastel",
          "Color Grading"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": 'Používání Green Screen S Vlastní Anime Backgrounds',
    "summary": 'Nahraď své fyzické pozadí fotkami nebo klipy z galerie při natáčení anime reakcí.',
    "steps": [
      {
        "title": 'Vyberte Green Screen v Shorts Camera',
        "description": 'Klepněte Green Screen ikona na side toolbar z Shorts camera.',
        "keywords": [
          "Green Screen",
          "Background"
        ]
      },
      {
        "title": 'Vybrat Background Media a Adjust Position',
        "description": 'Vyberte a backdrop z váš zařízení, then pinch a přetáhněte do resize nebo reposition yourself.',
        "keywords": [
          "Anime Reaction",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": 'Balancing Original zvuk a Background Hudba Hlasitost v Shorts',
    "summary": 'Zajisti, aby tvůj komentář zůstal jasný a srozumitelný nad energickými anisong skladbami na pozadí.',
    "steps": [
      {
        "title": 'Otevřen Hlasitost Mixer v Shorts editor',
        "description": 'While úprava váš clip, klepněte zvuk Mixer slider ikona.',
        "keywords": [
          "Audio Mixer",
          "Narration Volume"
        ]
      },
      {
        "title": 'Zůstatek Original Sound a Hudba Track Sliders',
        "description": 'Sada Original Sound do 85–100% a lower Hudba Track Hlasitost do around 20–35%.',
        "keywords": [
          "Music Track",
          "Original Sound"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": 'Remixing Long KuroTube Videa Into Shorts Clips',
    "summary": 'Turn iconic long-formulář moments into KuroShorts clips s automatic attribution zpět do original tvůrce.',
    "steps": [
      {
        "title": 'Klepněte Remix Pod Source video',
        "description": 'Kdy sledování a remix-Povoleno video, klepněte Remix a vyberte Cut into a Short.',
        "keywords": [
          "Remix Shorts",
          "Auto Attribution"
        ]
      },
      {
        "title": 'Vyberte Nahoru do a 60-Sekunda Segment',
        "description": 'Přetáhněte selector box do capture nahoru do 60 sekundy, then proceed do editor.',
        "keywords": [
          "Trim Clip",
          "60 Seconds"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": 'Selecting a Vlastní Obálka Frame pro Váš KuroShort',
    "summary": 'Vyber nejostřejší snímek z tvého vertikálního videa, aby ho reprezentoval na mřížce tvého kanálu a ve vyhledávání.',
    "steps": [
      {
        "title": 'Klepněte Pencil Ikona na Obálka Náhled',
        "description": 'Na Shorts nahrát details screen, klepněte pencil ikona nad obálka Náhled miniatury.',
        "keywords": [
          "Cover Frame",
          "Shorts Thumbnail"
        ]
      },
      {
        "title": 'Scrub do Váš Ideal Frame a Potvrdit',
        "description": 'Slide scrubber do clearest frame a klepněte Hotovo.',
        "keywords": [
          "Frame Picker",
          "Channel Profile"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": 'Pausing, Scrubbing, a Viewing Komentáře v Shorts přehrávač',
    "summary": 'Learn quick ovládací prvky v vertical Shorts přehrávač, including reading odpovědi a scrubbing do moments.',
    "steps": [
      {
        "title": 'Klepněte Jednou do Pozastavit a Pokračovat',
        "description": 'Klepněte střed z screen do pozastavit přehrávání a reveal dole timeline scrubber.',
        "keywords": [
          "Pause Shorts",
          "Seek Bar"
        ]
      },
      {
        "title": 'Klepněte Komentáře na Vpravo Action Column',
        "description": 'Klepněte komentář bubble na vpravo side do otevřen komentář sheet while přehrávání continues.',
        "keywords": [
          "Shorts Comments",
          "Comment Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": 'Ukládání Oblíbené Sounds pro Upcoming Shorts Projects',
    "summary": 'Záložka popular hudba nebo dialogue clips do váš osobní collection so oni jsou ready whenever vy film.',
    "steps": [
      {
        "title": 'Otevřen Shorts zvuk Detail Stránka',
        "description": 'Klepněte song název nebo sound jméno v dole z Shorts přehrávač.',
        "keywords": [
          "Save Sound",
          "Music Collection"
        ]
      },
      {
        "title": 'Klepněte Přidat dělat oblíbených',
        "description": 'Klepněte Záložka ikona do store track pod Saved tab v váš sound picker.',
        "keywords": [
          "Bookmark Audio",
          "Saved Tab"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": 'Používání Hands-Zdarma Countdown Recording Timers',
    "summary": ' 3s nebo 10s countdown časovač lets cosplayers a tanec obálka tvůrci získat into position hands-zdarma.',
    "steps": [
      {
        "title": 'Klepněte Stopwatch Ikona v Shorts Camera',
        "description": 'Na vpravo camera toolbar, klepněte časovač před starting váš vzít.',
        "keywords": [
          "Camera Timer",
          "Cosplay Cover"
        ]
      },
      {
        "title": 'Vyberte Countdown zpoždění a Zastavit Point',
        "description": 'Vybrat a 3s nebo 10s zpoždění a přetáhněte marker do sada kde recording automatically stops.',
        "keywords": [
          "Countdown",
          "Auto Stop"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": 'Recording Multi-Segment Shorts a Undoing Last Clip',
    "summary": 'Film multiple takes into one Short a undo váš last vzít bez losing dříve clips.',
    "steps": [
      {
        "title": 'Klepněte nebo Hold Record pro Each Segment',
        "description": 'Record first segment, pozastavit, změnit camera angle, a record váš další segment.',
        "keywords": [
          "Multi-Segment",
          "Clip Transition"
        ]
      },
      {
        "title": 'Použít Undo pokud a Vzít Goes Wrong',
        "description": 'Klepněte curved Undo arrow další do record tlačítko do zahodit only most recent segment.',
        "keywords": [
          "Undo Clip",
          "Previous Clip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": 'Používání Align Tool pro Seamless Cosplay Transitions',
    "summary": ' Align overlay displays a faint ghost z váš předchozí clip’s last frame so outfit swaps line nahoru seamlessly.',
    "steps": [
      {
        "title": 'Record Váš Opening Vzít First',
        "description": 'Film váš initial vzít v position, then pozastavit recording.',
        "keywords": [
          "Align Tool",
          "Cosplay Transition"
        ]
      },
      {
        "title": 'Toggle Na Align Ghost Overlay',
        "description": 'Klepněte Align ikona na camera toolbar do shodují váš póza do předchozí frame.',
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": 'Adding a Voiceover Po úprava Váš Shorts Clips',
    "summary": 'Record commentary nebo narration nad sakuga cuts jednou váš visual timeline je assembled.',
    "steps": [
      {
        "title": 'Otevřen Post-Capture Upravit Screen',
        "description": 'Potvrdit capture na camera screen a klepněte Microphone (Voiceover) ikona v dole.',
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": 'Record Voiceover Along Timeline',
        "description": 'Přesunout playhead kde vy chtít do mluvit a hold microphone tlačítko do record.',
        "keywords": [
          "Timeline",
          "Voice Recording"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": 'Reading Performance & Retention Analýzy pro KuroShorts',
    "summary": 'Sleduj metriky Zobrazeno vs. Přejeté pryč ve Studiu a měř, jak účinně tvé první 3 sekundy zaujmou diváky.',
    "steps": [
      {
        "title": 'Otevřen Shorts obsah Tab v Studio pro tvůrce',
        "description": 'Jít do Studio pro tvůrce > obsah > Shorts a vyberte a clip.',
        "keywords": [
          "Shorts Analytics",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": 'Evaluate Retention a Loop Ohodnotit',
        "description": 'Zkontrolovat percentage z diváci finishing Short a průměrné loop replays.',
        "keywords": [
          "Audience Retention",
          "Loop Rate"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": 'Giving Zpětná vazba Kdy Shorts Recommendations Dělat ne Fit Váš Interests',
    "summary": 'Nápověda KuroShorts feed filtr out off-topic clips so recommendations focus na váš oblíbené anime genres.',
    "steps": [
      {
        "title": 'Otevřen Three Dots na Short',
        "description": 'Klepněte three-dot nabídka ikona while viewing Short.',
        "keywords": [
          "Not Interested",
          "Shorts Personalization"
        ]
      },
      {
        "title": 'Vyberte ne Interested nebo Dělat ne Recommend Kanál',
        "description": ' přehrávač skips clip a okamžitě tunes váš Shorts taste profil.',
        "keywords": [
          "Do Not Recommend",
          "Feed Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": 'Turning Na Automaticky Titulky pro KuroShorts Přehrávání',
    "summary": 'Sledovat spoken Shorts s automatic titulky even while sledování ztlumeno v veřejné.',
    "steps": [
      {
        "title": 'Klepněte Three Dots na Shorts Screen',
        "description": 'Uvnitř Shorts přehrávač, klepněte three dots a vyberte Titulky.',
        "keywords": [
          "Shorts Captions",
          "Muted Mode"
        ]
      },
      {
        "title": 'Vyberte an K dispozici Titulky Jazyk',
        "description": 'Vyberte English nebo Bahasa Indonesia do zobrazit synchronized titulky nad název area.',
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": 'Adding Interactive Anketa Stickers Uvnitř KuroShorts',
    "summary": 'Zeptat se diváci do hlasovat na oblíbené znaků nebo další epizoda ideas directly via interactive Shorts anketa stickers.',
    "steps": [
      {
        "title": 'Vyberte Anketa nebo Q&A Sticker v editor',
        "description": 'Klepněte Stickers ikona na Shorts upravit screen po recording.',
        "keywords": [
          "Poll Sticker",
          "Viewer Interaction"
        ]
      },
      {
        "title": 'Fill v Váš Otázka a Odpovědět Choices',
        "description": 'Zadejte a short výzva s 2 do 4 choices a position do uvnitř safe screen area.',
        "keywords": [
          "Quick Poll",
          "Safe Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": 'Sharing KuroShorts Clips do Messaging Apps nebo Social Media',
    "summary": 'Sdílet direct odkazy nebo export vertical clips s váš kanál vodoznak pro cross-platform promotion.',
    "steps": [
      {
        "title": 'Klepněte Sdílet Arrow na Shorts Screen',
        "description": 'Klepněte Sdílet arrow na vpravo-hand action column.',
        "keywords": [
          "Share Shorts",
          "Copy Link"
        ]
      },
      {
        "title": 'Vybrat a Target App nebo Kopírovat Short Odkaz',
        "description": 'Vyberte any installed social app nebo klepněte Kopírovat odkaz.',
        "keywords": [
          "Short URL",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": 'Syncing Clip Cuts Automatically do Hudba Beats',
    "summary": 'Automaticky-Beat synchronizovat trims a sequence z photos nebo anime cuts automatically do shodují tempo z váš chosen track.',
    "steps": [
      {
        "title": 'Vyberte Multiple Gallery Clips pro Shorts',
        "description": 'Klepněte Gallery v Shorts camera a vybrat 3 do 10 clips nebo photos.',
        "keywords": [
          "Auto-Beat Sync",
          "AMV Shorts"
        ]
      },
      {
        "title": 'Povolit Automaticky Beat synchronizovat',
        "description": 'Vybrat váš hudba track first, then toggle synchronizovat do Beat so cuts snap cleanly do rhythm.',
        "keywords": [
          "Song Beat",
          "Auto Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": 'Fixing Blurry KuroShorts Kvalita Po Nahrát',
    "summary": 'Avoid excessive recompression a wait pro server-side HD/60FPS encoding do dokončit cleanly.',
    "steps": [
      {
        "title": 'Export v 1080x1920 S Sufficient Bitrate',
        "description": 'Export v 12–18 Mbps v 60FPS používání MP4 H.264 před nahrávání do Shorts.',
        "keywords": [
          "Blurry Video",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": 'Wait pro HD Zpracování Před Publishing',
        "description": 'udržet váš nahrát Neuvedeno pro 5–10 minuty until HD 60FPS transcoding finishes před switching do Veřejné.',
        "keywords": [
          "HD Processing",
          "Public Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": 'Supported video Soubor Formats a Specification Standards v KuroTube Studio',
    "summary": 'KuroTube Studio podporuje různé moderní formáty video souborů s vysokou účinností komprese, aby komunitě doručilo nejlepší vizuální kvalitu.',
    "notes": 'Maximální velikost souboru na video nahrané prostřednictvím KuroCreator Studia je 10 GB na video.',
    "steps": [
      {
        "title": 'Ensure Compatible Container Format',
        "description": 'Systém podporuje kontejnery souborů MP4, WebM a MKV. Důrazně doporučujeme používat kodeky videa H.264, H.265 (HEVC) nebo AV1 pro maximální účinnost streamování.',
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": 'Zkontrolovat Aspect Ratio a rozlišení',
        "description": 'Použít a 16:9 (horizontal) aspect ratio pro standard videa s a minimum rozlišení z 1280x720 (720p) nahoru do 3840x2160 (4K).',
        "keywords": [
          "16:9 Ratio",
          "1080p Resolution",
          "4K Resolution"
        ]
      },
      {
        "title": 'Adjust Frame Ohodnotit a zvuk Nastavení',
        "description": 'KuroTube supports constant frame rates nahoru do 60 FPS. Pro zvuk tracks, použít AAC Stereo nebo Opus codecs s a minimum bitrate z 192 kbps.',
        "keywords": [
          "Constant 60 FPS",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": 'Guide do Producing a Nahrávání Vertical KuroShorts Videa',
    "summary": 'KuroShorts je a powerful way pro tvůrci do sdílet anime sakuga clips, meme compilations, nebo hudba snippets nahoru do 60 sekundy long v vertical format.',
    "notes": 'KuroShorts automatically supports seamless looping přehrávání s gapless hudba synchronization.',
    "steps": [
      {
        "title": 'Prepare a Vertical video',
        "description": 'Ujisti se, že tvé video má vertikální poměr stran 9:16 (rozlišení 1080x1920) a délku nepřesahující 60 sekund.',
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Second Limit"
        ]
      },
      {
        "title": 'Nahrát via Vytvořit Shorts nabídka',
        "description": 'Klepněte Přidat (+) tlačítko na main navigace bar, then vyberte Vytvořit KuroShorts.',
        "keywords": [
          "Add (+) Button",
          "KuroShorts"
        ]
      },
      {
        "title": 'Include Relevant Hashtags',
        "description": 'Include #KuroShorts hashtag a anime category v popis so váš video je recommended na diváci\' Shorts feeds.',
        "keywords": [
          "#KuroShorts",
          "Shorts Feed",
          "Anime Category"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": 'Guide do Creating a nastavení Eye-Catching Anime Thumbnails',
    "summary": 'Miniatura je první prvek, který potenciální diváci uvidí v domovském kanálu. Vysoce kvalitní miniatury prokazatelně zvyšují míru prokliku (CTR) tvého videa.',
    "notes": 'Avoid low-rozlišení obrázky nebo overly small text so thumbnails remain crisp a legible na smartphone screens.',
    "steps": [
      {
        "title": 'Prepare a High-Kvalita Obrázek Soubor',
        "description": 'Vytvořit a 1280x720 pixel obrázek (16:9 aspect ratio) pod 5 MB v PNG nebo WebP format.',
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Format"
        ]
      },
      {
        "title": 'Nahrát Obrázek v Studio formulář',
        "description": 'V video nahrát details krok, klepněte Nahrát Vlastní Miniatura area a vybrat obrázek z váš zařízení úložiště.',
        "keywords": [
          "Custom Thumbnail",
          "Studio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": 'Optimization Strategy pro Anime video Titles, Category Štítky, a Descriptions',
    "summary": 'Používání accurate anime klíčová slova v titles a štítky helps KuroTube algorithm recommend váš work do vpravo publikum.',
    "notes": 'Použít popis do list tvůrce Odkazy na sociální sítě, background hudba credits, a kapitola timestamps.',
    "steps": [
      {
        "title": 'Psát an Informative Název',
        "description": 'Uveď název anime, číslo epizody nebo motiv videa a vizuální štítky kvality, jako je [60FPS] nebo [Anime MV].',
        "keywords": [
          "Informative Title",
          "[60FPS]",
          "[Anime MV]"
        ]
      },
      {
        "title": 'Vyberte a Relevant Category',
        "description": 'Vyberte appropriate primary category (Hudba, Anime MV, Hraní, Tutorial, nebo Exploration) z category dropdown nabídka.',
        "keywords": [
          "Primary Category",
          "Anime MV",
          "Music"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": 'Anime Autorská práva Rules, Background Hudba Licensing, a ContentID System',
    "summary": 'KuroTube upholds intellectual property protection pro anime studio licensors a hudba composers worldwide.',
    "notes": 'A ContentID autorská práva claim bude ne restrict přehrávání z váš video unless rights holder submits a specific takedown request.',
    "steps": [
      {
        "title": 'Understand Fair Použít Policy',
        "description": 'AMVs (Anime Hudba Videa), reviews, a visual analyses jsou povoleno jako long jako oni contain creative transformation a dělat ne re-nahrát full anime epizody bez permission.',
        "keywords": [
          "Fair Use",
          "Creative Transformation",
          "Copyright"
        ]
      },
      {
        "title": 'Automated ContentID Scan',
        "description": 'Když je video nahráno, skener ContentID od KuroTube porovná zvuk s naší licenční databází. Pokud je zjištěna oficiálně licencovaná hudba, automatický nárok na autorská práva se sdílí s držitelem práv.',
        "keywords": [
          "ContentID",
          "Copyright Claim",
          "Music License"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": 'Automatically Scheduling video Publikovat Dates a Times',
    "summary": 'Nahrát multiple videa nad weekend a sada automated vydání schedules so váš kanál stays konzistentní Každý den.',
    "steps": [
      {
        "title": 'Otevřen Viditelnost krok While Nahrávání',
        "description": 'Ve formuláři Nahrát video ve Studiu pokračuj do závěrečné fáze Viditelnost.',
        "keywords": [
          "Publish Schedule",
          "Visibility"
        ]
      },
      {
        "title": 'Sada Datum, Čas, a Časové pásmo',
        "description": 'Vyberte Naplánovat možnost, sada datum a optimal vydání hodina pro váš publikum, then klepněte Uložit Naplánovat.',
        "keywords": [
          "Auto Publish",
          "Studio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": 'nastavení Nahoru a Premiéra pro Hudba video Releases nebo Special Epizody',
    "summary": 'Premiéra spojuje uvedení nového videa se živým chatem a filmovým odpočtem a mění vydání ve společnou divadelní událost s tvou komunitou.',
    "steps": [
      {
        "title": 'Naplánovat video a Zkontrolovat Sada jako Premiéra',
        "description": 'V nahrát Viditelnost nabídka, vyberte Naplánovat a zkontrolovat Sada jako Premiéra box.',
        "keywords": [
          "Set Premiere",
          "Countdown"
        ]
      },
      {
        "title": 'Vyberte a Countdown Motiv a Sdílet Odkaz',
        "description": 'Vybrat a 2-minuta visual countdown motiv a sdílet sledovat stránka odkaz před event begins.',
        "keywords": [
          "Countdown Theme",
          "Watch Page"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": 'Nahrávání Multi-Jazyk Subtitle Soubory v SRT, VTT, nebo ASS Format',
    "summary": 'Podpora international audiences od attaching multiple subtitle soubory translated into different languages.',
    "steps": [
      {
        "title": 'Otevřen Titulky nabídka v Studio Podrobnosti videa',
        "description": 'Jít do Studio pro tvůrce > obsah, vyberte desired video, a klepněte Titulky tab.',
        "keywords": [
          "Upload SRT",
          "ASS Subtitle",
          "VTT"
        ]
      },
      {
        "title": 'Přidat Jazyk a Nahrát Text Soubor',
        "description": 'Klepněte Přidat Jazyk, vyberte target jazyk, a nahrát čas-synced.srt nebo.vtt soubor.',
        "keywords": [
          "Multi-Language",
          "Time Sync"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": 'Adding video Kapitoly (Timestamps) v Descriptions pro Easy navigace',
    "summary": 'Adding sequential timestamps v Popis videa automatically splits přehrávač scrubber into clean kapitola segments.',
    "steps": [
      {
        "title": 'Začít Timestamp List v 00:00',
        "description": 'V Studio Popis videa box, začít first list line s 00:00 followed od opening kapitola název.',
        "keywords": [
          "00:00",
          "Video Chapters"
        ]
      },
      {
        "title": 'Include v Least Three Sequential Timestamps',
        "description": 'Ensure each kapitola je v least 10 sekundy long a listed v ascending chronological objednávka (e.g. 00:00, 01:25, 04:10).',
        "keywords": [
          "Chapter Order",
          "Video Description"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": 'Configuring Konec Screens do Recommend Další Videa',
    "summary": 'Použít finále 5 do 20 sekundy z a video do zobrazit a Odebírat tlačítko along s odkazy do váš other seznamy videí nebo videa.',
    "steps": [
      {
        "title": 'Otevřen Koncová obrazovka editor v Studio',
        "description": 'Vyberte a video v least 25 sekundy long v Studio pro tvůrce, then otevřen editor > Koncová obrazovka.',
        "keywords": [
          "End Screen",
          "Outro Cards"
        ]
      },
      {
        "title": 'Přidat video, Seznam videí, nebo Odebírat Elements',
        "description": 'Vybrat an K dispozici template layout, adjust karta positions, a klepněte Uložit.',
        "keywords": [
          "Subscribe Element",
          "Card Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": 'nastavení a Kanál Trailer pro nový Návštěvníci',
    "summary": 'Automatically přehlídka an introduction video nebo váš best work v very nahoře z váš kanál stránka.',
    "steps": [
      {
        "title": 'Otevřen Kanál Customization v Studio',
        "description": 'Jít do Studio pro tvůrce > Customization > Layout.',
        "keywords": [
          "Channel Trailer",
          "Channel Layout"
        ]
      },
      {
        "title": 'Vyberte Trailer a Doporučené video pro Odběratelé',
        "description": 'Assign one video pro non-odebíráno návštěvníci a one recent highlight video pro returning odběratelé.',
        "keywords": [
          "New Visitors",
          "Returning Subscribers"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": 'Managing Čeká nebo Nedokončeno video Nahrát Drafts',
    "summary": 'Videa still nahrávání nebo missing povinné metadata jsou automatically saved jako Drafts until vy jsou ready do publikovat je.',
    "steps": [
      {
        "title": 'přístup Drafts Filtr v obsah',
        "description": 'Otevřen Studio pro tvůrce > obsah a filtr viditelnost status do Drafts.',
        "keywords": [
          "Upload Drafts",
          "Content Status"
        ]
      },
      {
        "title": 'Pokračovat úprava nebo Smazat Drafts',
        "description": 'Klepněte koncept název do dokončit filling v popis, miniatura, a publication naplánovat.',
        "keywords": [
          "Complete Metadata",
          "Delete Draft"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": 'Updating Titles, Descriptions, a Thumbnails Po Publishing',
    "summary": 'Optimize metadata nebo test aktualizován thumbnails whenever a publikováno video\'s klikněte-through ohodnotit má room do grow.',
    "steps": [
      {
        "title": 'Vyberte video z Studio obsah List',
        "description": 'Otevřen Studio pro tvůrce > obsah a klepněte Upravit (pencil) ikona na target video.',
        "keywords": [
          "Edit Video",
          "CTR Optimization"
        ]
      },
      {
        "title": 'Aktualizovat Metadata a Klepněte Uložit',
        "description": 'Swap miniatura obrázek nebo refine název, then klepněte Uložit v nahoře-vpravo roh. změny použít bez resetting zobrazit counts.',
        "keywords": [
          "Change Thumbnail",
          "Save Changes"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": 'Trimming Začít, Uprostřed, nebo Konec video Segments via Studio editor',
    "summary": 'Odebrat overly long waiting screens nebo post-livestream mistakes bez having do smazat a re-nahrát váš video.',
    "steps": [
      {
        "title": 'Otevřen Trim & Cut Tool v Studio',
        "description": 'Jít do Podrobnosti videa v Studio pro tvůrce a vyberte editor > Trim & Cut.',
        "keywords": [
          "Trim & Cut",
          "Video Editor"
        ]
      },
      {
        "title": 'Označit Ranges do Odebrat a Process',
        "description": 'Přetáhněte modrý trim handles nebo vytvořit uprostřed splits, náhled result, a klikněte Uložit do reprocess na server.',
        "keywords": [
          "Middle Cut",
          "Server Processing"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": 'Applying Age Restrictions (18+) a Publikum Labeling',
    "summary": 'Ensure mature-themed anime, intense horror, nebo graphic action scenes jsou labeled accurately pro komunita compliance.',
    "steps": [
      {
        "title": 'Otevřen Publikum Section v Nahrát Details',
        "description": 'V Studio nahrát/upravit formulář, scroll dolů do Publikum & Věkové omezení section.',
        "keywords": [
          "Age Restriction",
          "18+ Content"
        ]
      },
      {
        "title": 'Vyberte Mature Publikum Only',
        "description": 'Povolit možnost do restrict váš video do diváci aged 18 a nad kdy appropriate.',
        "keywords": [
          "Community Compliance",
          "Age Filter"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": 'Adding Placené Promotion a Sponsorship Disclosure Popisky',
    "summary": 'Divák transparency je povinné whenever váš video includes placené product reviews, game sponsorships, nebo endorsements.',
    "steps": [
      {
        "title": 'Otevřen Advanced Options v Podrobnosti videa',
        "description": 'Otevřen Upravit video stránka v Studio a klepněte Zobrazit více.',
        "keywords": [
          "Paid Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": 'Zkontrolovat Můj video Contains Placené Promotion',
        "description": 'Povolit disclosure checkbox so a brief notice banner appears v začít z přehrávání.',
        "keywords": [
          "Sponsor Disclosure",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": 'Understanding Zhlédnutí, Sledovat Čas, a Odběratel Growth Analýzy Nástěnka',
    "summary": 'Track váš kanál growth v real čas through key metric charts v Studio pro tvůrce nástěnka.',
    "steps": [
      {
        "title": 'Otevřen Analýzy Tab v Studio pro tvůrce',
        "description": 'Klepněte Analýzy nabídka na váš kanál do zobrazit a 28-den performance overview.',
        "keywords": [
          "Channel Analytics",
          "Watch Hours"
        ]
      },
      {
        "title": 'Compare 7, 28, nebo 90-Den Ranges',
        "description": 'Použít datum-range picker v nahoře-vpravo roh do evaluate jak each nahrát drives odběratel spikes.',
        "keywords": [
          "Key Metrics",
          "Subscriber Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": 'Reading Publikum Retention Graphs a Pusťte-off Body',
    "summary": ' retention curve highlights exact sekundy kde diváci přeskočit ahead, replay, nebo leave váš video.',
    "steps": [
      {
        "title": 'Vyberte a Specific video v Analýzy',
        "description": 'Otevřen Analýzy > obsah a vyberte a full-length video do inspect retention details.',
        "keywords": [
          "Retention Graph",
          "Drop-off"
        ]
      },
      {
        "title": 'Identify Peaks a Valleys na Chart',
        "description": 'Klepněte spike body do spot most replayed scenes a improve sections kde diváci commonly pusťte off.',
        "keywords": [
          "Peak Moments",
          "Content Review"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": 'Analyzing Publikum Demographics a Aktivní Divák Hodiny',
    "summary": 'Learn age brackets, geographic regions, a peak hodiny kdy váš odběratelé jsou most aktivní na KuroTube.',
    "steps": [
      {
        "title": 'Otevřen Publikum Sub-tab v Analýzy',
        "description": 'Na Studio pro tvůrce Analýzy stránka, přepnout nahoře tab do Publikum.',
        "keywords": [
          "Audience Demographics",
          "Active Hours"
        ]
      },
      {
        "title": 'Review Divák Aktivní Times Heatmap',
        "description": 'Look v darkest purple bars na "Kdy jsou vaši diváci na KuroTube" chart do vybrat optimal nahrát times.',
        "keywords": [
          "Heatmap",
          "Optimal Upload Schedule"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": 'Exporting Kanál Analýzy Reports jako CSV a Spreadsheets',
    "summary": 'Stáhnout dokončit video performance tables pro sponsor decks nebo production tým archives.',
    "steps": [
      {
        "title": 'Zadejte Studio Analýzy Advanced režim',
        "description": 'Otevřen Analýzy v Studio pro tvůrce a vyberte Zobrazit Více / Advanced režim.',
        "keywords": [
          "CSV Export",
          "Sponsor Report"
        ]
      },
      {
        "title": 'Klepněte Export Ikona v Nahoře Vpravo',
        "description": 'Vyberte CSV (.csv) format do stáhnout per-video metric breakdowns pro váš vybráno datum range.',
        "keywords": [
          "Video Metrics",
          "Download Report"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": 'Starting a Živě Stream pro Gameplay nebo Drawing Sessions',
    "summary": 'Interact živě s anime fanoušek komunita through živě streams nahoru do 1080p 60FPS.',
    "prerequisites": 'Ověřeno účet s ne aktivní guideline strikes v past 90 dny.',
    "steps": [
      {
        "title": 'Otevřen Jít Živě z Vytvořit (+) tlačítko',
        "description": 'Klepněte Přidat (+) tlačítko a vybrat Jít Živě, nebo configure váš Stream Key z Studio nástěnka.',
        "keywords": [
          "Live Streaming",
          "Stream Key"
        ]
      },
      {
        "title": 'Configure Název, Category, a RTMP Software',
        "description": 'Kopírovat Server URL a Stream Key into OBS Studio nebo vyberte váš mobilní camera do jít živě okamžitě.',
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60FPS Live"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": 'Configuring Ultra-Low Latency pro Živě Streaming',
    "summary": 'Minimize zpoždění mezi váš mic zvuk a divák responses v Živý chat do pod 2 sekundy.',
    "steps": [
      {
        "title": 'Otevřen Živě Control Room v Studio',
        "description": 'Před pressing Jít Živě, scroll do Stream Nastavení v Živě Control Room.',
        "keywords": [
          "Ultra-Low Latency",
          "Live Control Room"
        ]
      },
      {
        "title": 'Vyberte Ultra-Low Latency možnost',
        "description": 'Vyberte Ultra-Low Latency pro snappy real-čas chat interaction, nebo Normal Latency pokud prioritizing 4K visual sharpness.',
        "keywords": [
          "Fast Response",
          "Live Chat"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": 'Managing Automatic VOD Archives Po a Živě Stream Ends',
    "summary": 'Uložit živě stream recordings jako VOD videa so diváci kdo missed broadcast může sledovat na demand.',
    "steps": [
      {
        "title": 'Sada Post-Stream Archive do Veřejné nebo Neuvedeno',
        "description": 'V Živě Control Room, sada post-stream viditelnost do Neuvedeno pokud vy plan do trim intro před making do veřejné.',
        "keywords": [
          "VOD Archive",
          "Post-Live"
        ]
      },
      {
        "title": 'Wait pro Chat Replay Zpracování',
        "description": 'Živý chat logs automatically synchronizovat s VOD replay v rámci a few minuty po broadcast ends.',
        "keywords": [
          "Chat Replay",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": 'Disputing an Erroneous ContentID Autorská práva Claim',
    "summary": 'pokud váš video uses royalty-zdarma nebo properly licensed zvuk yet receives an inaccurate claim, submit a dispute directly v Studio.',
    "steps": [
      {
        "title": 'Otevřen Claim Details na Affected video',
        "description": 'V Studio pro tvůrce > obsah, klepněte Autorská práva Claim odznak v Restrictions column a vyberte Zobrazit Details.',
        "keywords": [
          "ContentID Dispute",
          "Claim Appeal"
        ]
      },
      {
        "title": 'Vyberte Dispute Reason a Attach Licence',
        "description": 'Vyberte "Mám oficiální licenci" nebo "Original work", attach váš licence proof kód, a submit.',
        "keywords": [
          "License Proof",
          "Royalty-Free"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": 'Understanding Autorská práva Strikes vs. Standard Claims',
    "summary": 'Understand legal implications a recovery kroky pokud váš kanál receives a formal autorská práva takedown strike.',
    "steps": [
      {
        "title": 'Zkontrolovat Strikes Panel v Studio Nástěnka',
        "description": 'Otevřen Studio pro tvůrce Nástěnka do zkontrolovat pro any aktivní strikes a jejich expiration dates.',
        "keywords": [
          "Copyright Strike",
          "Active Strike"
        ]
      },
      {
        "title": 'Dokončit Autorská práva School nebo Request Retraction',
        "description": 'Strikes last 90 dny nebo může být cleared sooner pokud claimant retracts notice nebo an appeal je upheld.',
        "keywords": [
          "90 Days",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": 'Používání KuroTube Royalty-Zdarma zvuk Knihovna (KuroAudio Knihovna)',
    "summary": 'Stáhnout hundreds z zdarma lo-fi instrumentals, anime orchestral tracks, a sound effects s zero autorská práva claim worries.',
    "steps": [
      {
        "title": 'Otevřen zvuk Knihovna v Studio pro tvůrce',
        "description": 'Otevřen Studio pro tvůrce a vyberte hudba note ikona (zvuk Knihovna) z navigace nabídka.',
        "keywords": [
          "KuroAudio Library",
          "Royalty-Free"
        ]
      },
      {
        "title": 'Filtr od Mood a Stáhnout Tracks',
        "description": 'Filtr od genre, tempo, nebo mood, náhled track, a stáhnout high-kvalita WAV nebo MP3 zvuk soubory.',
        "keywords": [
          "Anime Lo-fi",
          "Sound Effects"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": 'Používání Výchozí Popis Templates do Rychlost Nahoru Uploads',
    "summary": 'Sada výchozí text such jako donation odkazy, gear credits, a standard hashtags do pre-fill na každý nový video nahrát.',
    "steps": [
      {
        "title": 'Jít do Studio Nastavení > Nahrát Defaults',
        "description": 'Otevřen Studio pro tvůrce > Nastavení (gear ikona) a vyberte Nahrát Defaults tab.',
        "keywords": [
          "Upload Defaults",
          "Description Template"
        ]
      },
      {
        "title": 'Uložit Výchozí Popis a Viditelnost',
        "description": 'Fill v váš popis boilerplate, vyberte váš výchozí category a jazyk, then klepněte Uložit.',
        "keywords": [
          "Default Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": 'Adding Informace Karty Během video Přehrávání',
    "summary": 'Zobrazit a subtle floating odkaz v nahoře-vpravo roh z video whenever vy reference a předchozí epizoda nebo related seznam videí.',
    "steps": [
      {
        "title": 'Vyberte Karty v Studio video editor',
        "description": 'Otevřen Podrobnosti videa > editor > Informace Karty.',
        "keywords": [
          "Info Cards",
          "Floating Links"
        ]
      },
      {
        "title": 'Sada Vzhled Timestamp a Linked obsah',
        "description": 'Přesunout playhead do exact moment vy mention reference, vybrat a video nebo Seznam videí, a uložit.',
        "keywords": [
          "Trigger Timestamp",
          "Video Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": 'Creating Kanál Sections do Organize Váš Kanál Domů',
    "summary": 'udržet váš kanál domovská stránka neatly organized s dedicated shelves pro Anime MVs, KuroShorts, Popular Seriál, a Nejnovější Uploads.',
    "steps": [
      {
        "title": 'Otevřen Layout Customization v Studio',
        "description": 'Navigate do Studio pro tvůrce > Customization > Layout > Doporučené Sections.',
        "keywords": [
          "Sections",
          "Channel Home"
        ]
      },
      {
        "title": 'Přidat a Reorder obsah Shelves',
        "description": 'Klepněte Přidat Section, vybrat a category nebo seznam videí, then přetáhněte identifikátor do rearrange row objednávka.',
        "keywords": [
          "Reorder Rows",
          "Featured Playlists"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": 'Managing video Viditelnost: Veřejné, Neuvedeno, a Soukromé',
    "summary": 'Know kdy do použít Neuvedeno pro odkaz-only previews versus Soukromé pro internal kanál archives.',
    "steps": [
      {
        "title": 'Vyberte Viditelnost Status Kdy Nahrávání nebo úprava',
        "description": 'Otevřen Viditelnost dropdown na Podrobnosti videa stránka uvnitř Studio pro tvůrce.',
        "keywords": [
          "Public",
          "Unlisted",
          "Private"
        ]
      },
      {
        "title": 'Použít Viditelnost do Fits Váš Needs',
        "description": 'Vyberte Veřejné pro hledat discovery, Neuvedeno pro odkaz-shared client previews, nebo Soukromé so only váš účet může zobrazit do.',
        "keywords": [
          "Unlisted",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": 'Guide do Používání Danmaku (Real-Čas Floating Screen Komentáře)',
    "summary": 'Danmaku lets divák komentáře glide directly napříč video frame v exact timestamps, creating an exciting shared sledovat-party atmosphere.',
    "notes": 'Danmaku komentáře jsou moderated automatically do prevent profanity nebo spam z obstructing video.',
    "steps": [
      {
        "title": 'Zapnout Danmaku Screen Overlay',
        "description": 'Klepněte Danmaku speech-bubble ikona na dole přehrávač bar do zobrazit nebo skrýt floating komentáře.',
        "keywords": [
          "Danmaku Toggle",
          "Floating Comments",
          "Player Bar"
        ]
      },
      {
        "title": 'Send Váš Danmaku Komentář',
        "description": 'Typ váš message nebo reaction v Danmaku input pole pod video a klepněte Send. Váš komentář scrolls napříč v do exact timestamp.',
        "keywords": [
          "Danmaku Input",
          "Real-Time Reaction",
          "Video Timestamp"
        ]
      },
      {
        "title": 'přizpůsobit Danmaku Density a Rychlost',
        "description": 'Jít do Nastavení > Danmaku Nastavení do configure text opacity, scroll rychlost, a maximum visible rows.',
        "keywords": [
          "Text Opacity",
          "Scroll Speed",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": 'Komentář Moderation, Spoiler Štítky, a Profanity Filtering',
    "summary": 'Tvůrci mít full control do udržet komentář sections clean, welcoming, a zdarma z unwanted anime spoilers.',
    "notes": 'Diváci může also skrýt [SPOILER]-tagged komentáře od enabling anti-spoiler protection v jejich profil nastavení.',
    "steps": [
      {
        "title": 'Otevřen Tvůrce Komunita Nastavení',
        "description": 'Jít do KuroCreator Studio > Nastavení > Komunita Filters.',
        "keywords": [
          "KuroCreator Studio",
          "Community Filters"
        ]
      },
      {
        "title": 'Přidat Blokováno Words',
        "description": 'Přidat character spoiler klíčová slova nebo inappropriate podmínky do automatic seznam blokování.',
        "keywords": [
          "Blocked Words",
          "Spoiler Filter",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": 'Reporting Negative Komentáře, Hate Speech, a Spam',
    "summary": 'KuroTube je built na mutual respect. Uživatelé může nahlásit harassment, scams, nebo hate speech pro výzva moderation.',
    "notes": 'Reporter identities remain strictly confidential a jsou nikdy disclosed do nahlášeno účet.',
    "steps": [
      {
        "title": 'Otevřen nabídka na Target Komentář',
        "description": 'Klepněte vertical three-dot ikona beside komentář vy chtít do nahlásit.',
        "keywords": [
          "Three Dots",
          "Comment Menu"
        ]
      },
      {
        "title": 'Vyberte a Nahlásit Reason',
        "description": 'Vybrat an infringement category: Spam nebo Scam, Hate Speech, Unmarked Spoiler, nebo Harassment.',
        "keywords": [
          "Report Reason",
          "Spam",
          "Hate Speech"
        ]
      },
      {
        "title": 'Submit Nahlásit do Moderators',
        "description": 'Klepněte Submit Nahlásit. KuroTube moderators review a vzít action v rámci 24 hodiny.',
        "keywords": [
          "Submit Report",
          "KuroTeam Moderation"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": 'Pinning a Nahoře Komentář na Váš Kanál video',
    "summary": 'Tvůrci může pin an important komentář v nahoře z thread pro corrections, credit odkazy, nebo announcements.',
    "steps": [
      {
        "title": 'Locate Komentář do Pin',
        "description": 'Otevřen komentář thread na váš kanál video a klepněte three-dot ikona beside komentář.',
        "keywords": [
          "Pin Comment",
          "Top Comment"
        ]
      },
      {
        "title": 'Vyberte Pin',
        "description": 'Potvrdit pinning. Only one komentář může být pinned per video v a čas.',
        "keywords": [
          "Top Comment",
          "Confirm"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": 'Giving a Tvůrce Heart a Replying do Diváci',
    "summary": 'Highlight great divák komentáře používání Tvůrce Heart odznak featuring váš kanál avatar.',
    "steps": [
      {
        "title": 'Klepněte Heart Ikona Pod a Divák Komentář',
        "description": 'While signed v jako kanál vlastník, klepněte heart ikona další do thumbs-nahoru tlačítko.',
        "keywords": [
          "Creator Heart",
          "Appreciation"
        ]
      },
      {
        "title": 'Automatic Notification do Divák',
        "description": ' commenter receives a notification zobrazuje se jejich komentář byl hearted od tvůrce.',
        "keywords": [
          "Heart Notification",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": 'Creating Text, Obrázek, a GIF Posts v Váš Kanál Komunita Tab',
    "summary": 'Sdílet behind--scenes updates, artwork sketches, nebo memes s odběratelé bez nahrávání a Celé video.',
    "steps": [
      {
        "title": 'Otevřen Komunita Tab na Váš Kanál',
        "description": 'Otevřen Váš Kanál, přepnout do Komunita tab, a klepněte Vytvořit Post.',
        "keywords": [
          "Community Tab",
          "GIF Posts"
        ]
      },
      {
        "title": 'Attach Obrázky nebo GIFs a Publikovat',
        "description": 'Psát váš aktualizovat, attach nahoru do 5 obrázky nebo animated GIFs, a klepněte Post.',
        "keywords": [
          "Community Images",
          "Channel Updates"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": 'Running Text a Obrázek Ankety v Komunita Tab',
    "summary": 'Let váš publikum hlasovat na který anime název vy měl podle review další s instant ankety.',
    "steps": [
      {
        "title": 'Vyberte Anketa režim v Komunita Composer',
        "description": 'Na váš kanál Komunita tab, klepněte Anketa ikona v dole toolbar.',
        "keywords": [
          "Community Poll",
          "Voting"
        ]
      },
      {
        "title": 'Přidat 2 do 5 Options a Publikovat',
        "description": 'Zadejte váš otázka a nahoru do 5 choices (s volitelné obrázky), then klepněte Post.',
        "keywords": [
          "Image Poll",
          "Answer Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": 'Enabling Slow režim v Živý chat',
    "summary": 'Prevent chat flooding kdy thousands z diváci talk simultaneously od adding a cooldown mezi messages.',
    "steps": [
      {
        "title": 'Otevřen Chat Nastavení v Živě Control Room',
        "description": 'V Živě Streaming nebo Premiéra ovládací prvky, klepněte gear ikona uvnitř Živý chat panel.',
        "keywords": [
          "Slow Mode",
          "Live Chat"
        ]
      },
      {
        "title": 'Vyberte Cooldown Interval v Sekundy',
        "description": 'Zapnout Slow režim a vyberte 5s, 15s, 30s, nebo 60s mezi messages.',
        "keywords": [
          "Message Interval",
          "Live Moderation"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": 'Enabling Odběratelé-Only Živý chat',
    "summary": 'udržet živě conversations focused a protected z spam bots od restricting chat do kanál odběratelé.',
    "steps": [
      {
        "title": 'Otevřen Živý chat Participant Nastavení',
        "description": 'Klepněte three-dot nabídka v nahoře z Živý chat box během a stream.',
        "keywords": [
          "Subscribers Only",
          "Anti-Bot"
        ]
      },
      {
        "title": 'Zapnout Odběratelé-Only režim & Minimum Délka',
        "description": 'Vyberte Odběratelé Only a sada minimum subscription age (such jako 10 minuty nebo 1 den).',
        "keywords": [
          "Subscription Requirement",
          "Managed Chat"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": 'Assigning Komunita Moderators do Supervise Živý chat',
    "summary": 'Udělit trusted komunita členové permission do odebrat rule-breaking messages nebo timeout spammers.',
    "steps": [
      {
        "title": 'Přidat a Uživatel identifikátor do Moderátor List',
        "description": 'Jít do Studio pro tvůrce > Nastavení > Komunita > Moderators.',
        "keywords": [
          "Chat Moderator",
          "Wrench Icon"
        ]
      },
      {
        "title": 'Vyberte Standard nebo Managing Moderátor',
        "description": 'Paste jejich kanál URL nebo @identifikátor. Moderators zobrazit a special modrý odznak beside jejich jméno v Živý chat.',
        "keywords": [
          "Moderator Badge",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": 'Používání [SPOILER] Štítky a Epizoda Discussion Etiquette',
    "summary": 'Protect diváci kdo mít ne watched nejnovější epizoda yet od marking plot details s spoiler štítky.',
    "steps": [
      {
        "title": 'Začít Komentáře s [SPOILER] Tag',
        "description": 'Typ [SPOILER] v beginning z váš komentář před writing recent anime nebo manga plot details.',
        "keywords": [
          "Spoiler Tag",
          "Community Etiquette"
        ]
      },
      {
        "title": 'Text Automatically Blurs Until Tapped',
        "description": 'Váš komentář renders behind a klepněte-do-reveal overlay so diváci jsou ne spoiled accidentally.',
        "keywords": [
          "Blur Overlay",
          "Tap to Reveal"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": 'Enabling Osobní Anti-Spoiler Protection v Komentáře & Danmaku',
    "summary": 'Automatically skrýt spoiler-tagged komentáře a blokováno klíčová slova while catching nahoru na ongoing anime seriál.',
    "steps": [
      {
        "title": 'Otevřen Soukromí & Komunita Nastavení',
        "description": 'Jít do Nastavení > Soukromí & data > Anti-Spoiler Filtr.',
        "keywords": [
          "Anti-Spoiler",
          "Viewer Protection"
        ]
      },
      {
        "title": 'Zapnout Spoiler-Zdarma režim',
        "description": 'Zapnout Skrýt Spoiler Komentáře so risky remarks stay collapsed unless vy vyberte do reveal je.',
        "keywords": [
          "Hide Spoilers",
          "Collapsed Comments"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": 'Adding Interactive Timestamps Uvnitř Komentáře',
    "summary": 'Odkaz exact scene times v váš komentáře so readers může jump straight do do moment v one klepněte.',
    "steps": [
      {
        "title": 'Typ MM:SS Čas Format v Váš Komentář',
        "description": 'Psát timestamps líbí se 03:45 nebo 12:08 uvnitř váš komentář text.',
        "keywords": [
          "Comment Timestamp",
          "Format 03:45"
        ]
      },
      {
        "title": 'Post do Convert into Clickable Modrý Odkazy',
        "description": 'KuroTube turns timestamps into clickable modrý posun odkazy pro video přehrávač.',
        "keywords": [
          "Blue Link",
          "Jump Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": 'Formatting Bold, Italic, a Strikethrough Text v Komentáře',
    "summary": 'Highlight key body v anime reviews nebo dialogue quotes používání simple text formatting syntax.',
    "steps": [
      {
        "title": 'Wrap Words s Formatting Symbols',
        "description": 'Wrap text s asterisks (*bold*), underscores (_italic_), nebo hyphens (-strikethrough-).',
        "keywords": [
          "Text Formatting",
          "Bold Italic"
        ]
      },
      {
        "title": 'Post a Ověřit Rendered Style',
        "description": 'Jednou posted, váš komentář displays s applied formatting.',
        "keywords": [
          "Comment Style",
          "Review"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": 'Timing Out a Hiding Uživatelé Z Váš Kanál',
    "summary": 'udržet discussions peaceful od hiding disruptive uživatelé so jejich komentáře ne longer appear na váš videa.',
    "steps": [
      {
        "title": 'Klepněte Three Dots na Disruptive Komentář',
        "description": 'Otevřen options další do uživatel sending spam nebo insults.',
        "keywords": [
          "Block User",
          "Hide User"
        ]
      },
      {
        "title": 'Vyberte Skrýt Uživatel z Kanál',
        "description": 'Vyberte Skrýt Uživatel z Kanál. Jejich future komentáře stay invisible do other diváci na váš videa.',
        "keywords": [
          "Channel Hide",
          "Community Safety"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": 'Sending Tako Maskot Výraz Stickers v Živý chat & Komentáře',
    "summary": 'Zobrazit váš enthusiasm používání oficiální animated stickers z Tako, cute modrý maskot, s 12 výrazy.',
    "steps": [
      {
        "title": 'Klepněte Sticker Ikona v Message Input Box',
        "description": 'Uvnitř komentář nebo Živý chat bar, klepněte sticker ikona na vpravo side.',
        "keywords": [
          "Tako Stickers",
          "Mascot Expressions"
        ]
      },
      {
        "title": 'Vybrat a Tako Sticker a Send',
        "description": 'Vyberte výrazy such jako Milovat, Excited, Thumbs-Nahoru, nebo Surprised do pusťte je into chat.',
        "keywords": [
          "Tako Chibi",
          "Live Chat"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": 'Mentioning Tvůrci nebo Uživatelé s @identifikátor Štítky',
    "summary": 'Tag přátelé nebo tvůrci v discussions so oni receive direct odpovědět oznámení.',
    "steps": [
      {
        "title": 'Typ @ Followed od identifikátor Jméno',
        "description": 'While composing a komentář nebo odpovědět, typ @ followed od first letters z uživatelské jméno.',
        "keywords": [
          "Mention",
          "@handle"
        ]
      },
      {
        "title": 'Vyberte Účet z Autocomplete',
        "description": 'Klepněte matching účet v popup list do odkaz mention notification properly.',
        "keywords": [
          "Autocomplete",
          "Tag Notification"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": 'Customizing Danmaku Barvy a Screen Position (Nahoře/Dole)',
    "summary": 'Style váš Danmaku message jako pinned nahoře/dole titulky pro překlad poznámky nebo special reactions.',
    "steps": [
      {
        "title": 'Klepněte Paleta Ikona Beside Danmaku Input',
        "description": 'Kdy typing a Danmaku komentář pod přehrávač, klepněte barva paleta ikona.',
        "keywords": [
          "Danmaku Colors",
          "Text Position"
        ]
      },
      {
        "title": 'Vyberte Barva a Zobrazit režim',
        "description": 'Vybrat a text barva (white, cyan, sakura, gold) a vyberte Scroll, Fixed Nahoře, nebo Fixed Dole režim.',
        "keywords": [
          "Cyan",
          "Sakura",
          "Display Mode"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": 'Reviewing Komentáře Held pro Review v Studio pro tvůrce',
    "summary": 'Komentáře containing suspicious odkazy nebo sensitive podmínky jsou held until vy schválit nebo odebrat je.',
    "steps": [
      {
        "title": 'Otevřen Komentáře v Studio pro tvůrce',
        "description": 'Jít do Studio pro tvůrce > Komunita > Held pro Review tab.',
        "keywords": [
          "Held for Review",
          "Moderation Queue"
        ]
      },
      {
        "title": 'Schválit, Smazat, nebo Označit jako Spam',
        "description": 'Klepněte checkmark do publikovat komentář nebo trash ikona do odebrat do permanently.',
        "keywords": [
          "Approve Comment",
          "Delete Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": 'Enabling nebo Disabling Komentáře na Specific Videa',
    "summary": 'Tvůrci může pozastavit komentáře na an individual video nebo require approval před publishing.',
    "steps": [
      {
        "title": 'Otevřen Podrobnosti videa v Studio',
        "description": 'Vyberte target video v Studio pro tvůrce > obsah a otevřen Komentáře & Hodnocení.',
        "keywords": [
          "Disable Comments",
          "Strict Moderation"
        ]
      },
      {
        "title": 'Vyberte Komentář Viditelnost Policy',
        "description": 'Vyberte Povolit Vše, Hold Potentially Inappropriate Komentáře, Hold Vše, nebo Zakázat Komentáře.',
        "keywords": [
          "Hold All",
          "Video Settings"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": 'Sorting Komentáře od Nahoře nebo Nejnovější First',
    "summary": 'Přepnout komentář sorting do přečteno nahoře-voted discussions nebo monitor freshest živě reactions chronologically.',
    "steps": [
      {
        "title": 'Klepněte Seřadit podle v Komentář Header',
        "description": 'Pod video přehrávač, klepněte Seřadit ikona beside Komentáře heading.',
        "keywords": [
          "Sort Comments",
          "Top vs Newest"
        ]
      },
      {
        "title": 'Vyberte Nejlepší komentáře nebo Nejnovější First',
        "description": 'Vyberte Nejnovější First do zobrazit incoming komentáře v reverse chronological objednávka.',
        "keywords": [
          "Chronological",
          "Top Discussions"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": 'Creating a Sharing 5–60 Sekunda video Clips',
    "summary": 'Turn funny moments nebo epic anime scenes into loopable 5–60 sekunda shareable clips.',
    "steps": [
      {
        "title": 'Klepněte Scissors (Clip) tlačítko Pod přehrávač',
        "description": 'While sledování a video, scroll action row beneath název a klepněte Vytvořit Clip.',
        "keywords": [
          "Create Clip",
          "Epic Moment"
        ]
      },
      {
        "title": 'Vyberte Čas Range, Přidat Název, a Sdílet',
        "description": 'Sada a délka mezi 5 a 60 sekundy, název váš clip, a klepněte Sdílet Clip.',
        "keywords": [
          "Clip Link",
          "60-Second Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": 'Jak Líbí se a Dislike Affect Recommendations',
    "summary": 'Líbí se a Dislike signals tune váš Domů recommendations while providing soukromé tvůrce zpětná vazba.',
    "steps": [
      {
        "title": 'Klepněte Thumbs Nahoru do Uložit do Oblíbená videa',
        "description": 'Videa vy líbí se jsou automatically saved do váš Oblíbená videa seznam videí v Knihovna.',
        "keywords": [
          "Liked Videos",
          "Like Button"
        ]
      },
      {
        "title": 'Dislike Counts Remain Soukromé',
        "description": 'Dislike counts remain soukromé pro tvůrce evaluation v Studio a jsou skryto publicly.',
        "keywords": [
          "Private Feedback",
          "Dislike"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": 'Managing Komentář Odpovědět a Komunita Activity Oznámení',
    "summary": 'Vyberte whether do receive alerts pro odpovědi, mentions, nebo komunita ankety z odebíráno channels.',
    "steps": [
      {
        "title": 'Otevřen App Notification Nastavení',
        "description": 'Klepněte bell ikona, then klepněte gear ikona na Oznámení stránka.',
        "keywords": [
          "Reply Alerts",
          "Notification Bell"
        ]
      },
      {
        "title": 'Toggle Notification Kategorie',
        "description": 'Toggle Odpovědi do můj komentáře, Mentions, a Komunita Posts jako desired.',
        "keywords": [
          "Mentions",
          "Community Posts"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": 'Adding Vlastní Blokováno Words pro Živý chat Moderation',
    "summary": 'Automatically filtr external odkazy, gambling spam, a profanity používání kanál-wide blocklists.',
    "steps": [
      {
        "title": 'Otevřen Blokováno Words v Komunita Nastavení',
        "description": 'Jít do Studio pro tvůrce > Nastavení > Komunita > Automated Filters.',
        "keywords": [
          "Blocked Words",
          "Automated Filters"
        ]
      },
      {
        "title": 'Separate klíčová slova od Commas a Povolit Blokovat Odkazy',
        "description": 'Zadejte comma-separated blokováno podmínky a povolit Blokovat URLs v nový komentáře.',
        "keywords": [
          "Block URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": 'Requesting a Review pokud Váš Komentář Byl Mistakenly Removed',
    "summary": 'pokud a respectful anime komentář byl held due do false-positive keyword matching, vy může submit do pro review.',
    "steps": [
      {
        "title": 'Zkontrolovat Komentář Removal Notice',
        "description": 'Otevřen system notice regarding held nebo removed komentář a review flagged část.',
        "keywords": [
          "Comment Review",
          "AI Filter"
        ]
      },
      {
        "title": 'Submit a Text Appeal do Komunita Podpora',
        "description": 'Použít Nápověda Střed kontakt formulář pod Komentáře & Danmaku s a snippet z váš message.',
        "keywords": [
          "Comment Appeal",
          "Help Center"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": 'Understanding Můj KuroCoin Digital Currency a Exchange Ohodnotit',
    "summary": 'KuroCoin je KuroTube\'s oficiální digital currency, fixed v 1 KuroCoin = Rp 1,000 (nebo $0.10) pro tvůrce podpora transactions.',
    "steps": [
      {
        "title": 'Otevřen Můj KuroCoin Wallet',
        "description": 'Otevřen navigace zásuvka nebo Sidebar a vyberte Můj KuroCoin.',
        "keywords": [
          "My KuroCoin",
          "Exchange Rate"
        ]
      },
      {
        "title": 'Monitor Aktivní Zůstatek a Měsíčně Historie',
        "description": 'Na wallet nástěnka, zobrazit Celkem KuroCoin, Withdrawable Zůstatek, a Zůstatek Pod Review.',
        "keywords": [
          "Total KuroCoin",
          "Withdrawable Balance"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": 'Jak do Nahoře Nahoru KuroCoin Bundles z Wallet Stránka',
    "summary": 'Nahoře nahoru váš KuroCoin zůstatek s tiered bundles do include bonus mince pro sending gifts a subscribing do VIP channels.',
    "steps": [
      {
        "title": 'Klepněte Buy Mince v Wallet',
        "description": 'Otevřen Můj KuroCoin stránka a klepněte Buy Mince tlačítko.',
        "keywords": [
          "Top Up",
          "Buy Coins"
        ]
      },
      {
        "title": 'Vyberte Coin Bundle a Payment způsob',
        "description": 'Vyberte váš desired bundle, vyberte QRIS nebo an E-Wallet payment způsob, a potvrdit.',
        "keywords": [
          "Coin Bundle",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": 'Guide do Nahoře-Nahoru Payments Používání dynamický QRIS Codes',
    "summary": 'KuroTube\'s dynamický QRIS system generates a unique QR kód per transaction compatible s Indonesian banking apps a e-wallets.',
    "steps": [
      {
        "title": 'Vyberte QRIS v Pokladna',
        "description": 'V Nahoře Nahoru payment modal, vyberte QRIS do generate a dynamický QR kód s exact payable amount.',
        "keywords": [
          "Dynamic QRIS",
          "Scan QR"
        ]
      },
      {
        "title": 'Scan nebo Uložit QR Obrázek Před Expiration',
        "description": 'Scan QR kód používání váš mobilní banking nebo e-wallet app v rámci displayed payment countdown.',
        "keywords": [
          "Mobile Banking",
          "Payment Window"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": 'Jak do Nahoře Nahoru Používání GoPay Digital Wallet',
    "summary": 'Dokončit KuroCoin nahoře-ups quickly používání GoPay účet linked na váš Android telefon.',
    "steps": [
      {
        "title": 'Vyberte GoPay z Payment Methods',
        "description": 'Na KuroCoin pokladna screen, vyberte GoPay a klepněte Pokračovat do Payment.',
        "keywords": [
          "GoPay",
          "Instant Payment"
        ]
      },
      {
        "title": 'Authorize s Váš Gojek PIN',
        "description": 'Potvrdit invoice breakdown a zadejte váš GoPay PIN until transaction status updates do Dokončeno.',
        "keywords": [
          "GoPay PIN",
          "Confirm Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": 'Jak do Nahoře Nahoru Používání DANA Digital Wallet',
    "summary": 'Použít váš DANA zůstatek nebo linked bank karta uvnitř DANA do buy KuroCoin bundles s zero skryto fees.',
    "steps": [
      {
        "title": 'Vyberte DANA Payment způsob',
        "description": 'Klepněte DANA v Můj KuroCoin payment selector.',
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": 'Ověřit Telefonní číslo a DANA PIN',
        "description": 'Sledovat secure redirect do DANA pokladna a potvrdit váš PIN do receive mince instantly.',
        "keywords": [
          "DANA PIN",
          "Instant Coins"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": 'Jak do Nahoře Nahoru Používání OVO Digital Wallet',
    "summary": 'Pay pro KuroCoin bundles používání váš OVO-registrováno Telefonní číslo via OVO push notification approval.',
    "steps": [
      {
        "title": 'Vyberte OVO a Zadejte Registrováno Telefonní číslo',
        "description": 'Vyberte OVO na payment screen a zadejte mobilní number linked do váš OVO účet.',
        "keywords": [
          "OVO",
          "Push Notification"
        ]
      },
      {
        "title": 'Schválit Payment v OVO App v rámci 60 Sekundy',
        "description": 'Otevřen incoming OVO push alert na váš telefon a klepněte Pay před 60-sekunda časovač expires.',
        "keywords": [
          "Confirm OVO",
          "60 Seconds"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": 'Jak do Nahoře Nahoru Používání ShopeePay a LinkAja',
    "summary": 'Podpora váš oblíbené anime tvůrci seamlessly používání váš ShopeePay nebo LinkAja zůstatek directly z wallet.',
    "steps": [
      {
        "title": 'Vyberte ShopeePay nebo LinkAja Logo',
        "description": 'V KuroCoin Nahoře Nahoru formulář, klepněte ShopeePay nebo LinkAja a press Pay Nyní.',
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": 'Dokončit platbu v propojené aplikaci peněženky',
        "description": 'Zadejte váš e-wallet zabezpečení PIN a return do KuroTube do vidět váš aktualizován zůstatek.',
        "keywords": [
          "Security PIN",
          "Balance Update"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": 'Sending Animated Gifts a Podpora Stickers Během Živě Streams',
    "summary": 'Zobrazit direct appreciation do streamers a anime tvůrci během živě broadcasts s animated KuroCoin gifts.',
    "steps": [
      {
        "title": 'Klepněte Dárek Box Ikona v Živý chat',
        "description": 'While sledování a Živě Stream nebo Premiéra, klepněte dárek ikona beside Živý chat input.',
        "keywords": [
          "Animated Gift",
          "Live Chat"
        ]
      },
      {
        "title": 'Vybrat a Dárek a Potvrdit Send',
        "description": 'Vyberte a dárek tier v KuroCoin a klepněte Send. A special animace plays na screen pro everyone sledování.',
        "keywords": [
          "Send Gift",
          "Creator Support"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": 'Sending Highlighted Super Danmaku Messages v Videa & Živě',
    "summary": 'Super Danmaku pins váš otázka nebo shout-out do nahoře z chat s a vibrant highlighted background.',
    "steps": [
      {
        "title": 'Vyberte Highlight Message v Podpora nabídka',
        "description": 'Klepněte KuroCoin ikona v Živý chat bar a vyberte Super Danmaku / Highlight Message.',
        "keywords": [
          "Super Danmaku",
          "Highlight Message"
        ]
      },
      {
        "title": 'Psát Message, Vyberte Barva Tier, a Send',
        "description": 'Higher KuroCoin tiers udržet váš highlighted message pinned v nahoře z chat pro longer.',
        "keywords": [
          "Color Tier",
          "Pin Message"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": 'Subscribing do VIP Kanál Memberships',
    "summary": 'Unlock členové-only videa, loyalty odznaky beside váš jméno, a exclusive tvůrce sticker packs through měsíčně memberships.',
    "steps": [
      {
        "title": 'Klepněte Join tlačítko na a Kanál Stránka',
        "description": 'Visit váš oblíbené tvůrce\'s kanál a klepněte Join další do Odebírat tlačítko.',
        "keywords": [
          "VIP Membership",
          "Join Button"
        ]
      },
      {
        "title": 'Vyberte VIP Tier a Potvrdit s KuroCoin',
        "description": 'Review each Tier\'s perks a potvrdit měsíčně billing používání váš KuroCoin zůstatek.',
        "keywords": [
          "VIP Tier",
          "Members-Only Videos"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": 'Monetizace Eligibility Requirements pro KuroTube Tvůrci',
    "summary": 'Learn odběratel thresholds, sledovat-hodina targets, a policy requirements needed do povolit KuroCoin monetizace.',
    "steps": [
      {
        "title": 'Meet 1,000 Odběratel a Sledovat-Hodina Threshold',
        "description": 'Reach v least 1,000 odběratelé along s 4,000 regular sledovat hodiny nebo 3 million KuroShorts zhlédnutí v 90 dny.',
        "keywords": [
          "Monetization Requirements",
          "4,000 Watch Hours"
        ]
      },
      {
        "title": 'Použít pro Review v Studio Earn Tab',
        "description": 'Povolit 2FA, maintain zero aktivní policy strikes, a klepněte Použít Nyní v Studio Monetizace tab.',
        "keywords": [
          "Monetization Review",
          "Creator Studio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": 'Withdrawable Zůstatek vs. Zůstatek Pod Review Explained',
    "summary": 'Understand proč newly received gifts nebo royalties temporarily zobrazit jako Pod Review před moving do Withdrawable Zůstatek.',
    "steps": [
      {
        "title": 'Zkontrolovat Zůstatek Breakdown v Můj KuroCoin',
        "description": 'Zkontrolovat two main zůstatek karty: Withdrawable KuroCoin a KuroCoin Pod Review.',
        "keywords": [
          "Under Review",
          "Security Clearing"
        ]
      },
      {
        "title": 'Wait pro 72-Hodina Zabezpečení Clearing Window',
        "description": 'nový tvůrce earnings undergo anti-fraud ověření pro 1–3 firma dny před clearing into Withdrawable Zůstatek.',
        "keywords": [
          "Royalty Verification",
          "Ready to Withdraw"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": 'Withdrawing KuroCoin Zůstatek do a místní Bank Účet',
    "summary": 'Cash out váš KuroCoin tvůrce earnings directly into váš bank účet v rámci 1 firma den.',
    "prerequisites": 'Withdrawable Zůstatek meets minimum payout threshold a KYC identita ověření je dokončit.',
    "steps": [
      {
        "title": 'Klepněte Withdraw v Můj KuroCoin',
        "description": 'Otevřen Můj KuroCoin a klepněte Withdraw tlačítko.',
        "keywords": [
          "Withdrawal",
          "Cash Out"
        ]
      },
      {
        "title": 'Zadejte Coin Amount a Destination Bank Účet',
        "description": 'Vyberte váš bank (BCA, Mandiri, BRI, BNI, etc.), zadejte an účet registrováno pod váš own jméno, a potvrdit.',
        "keywords": [
          "Bank Account",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": 'Withdrawing KuroCoin Zůstatek do a Ověřeno E-Wallet',
    "summary": 'V addition do bank transfers, tvůrci může cash out earnings directly do GoPay, DANA, nebo OVO.',
    "steps": [
      {
        "title": 'Vyberte E-Wallet v Withdrawal formulář',
        "description": 'Na Můj KuroCoin withdrawal screen, přepnout payout způsob do E-Wallet.',
        "keywords": [
          "E-Wallet Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": 'Ověřit Účet Holder Telefonní číslo',
        "description": 'Ensure váš e-wallet účet je fully ověřeno/upgraded so payout limits jsou ne zamítnuto.',
        "keywords": [
          "Verified Wallet",
          "Phone Number"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": 'Tvůrce identita ověření (KYC) Před First Payout',
    "summary": 'identita ověření protects tvůrce earnings against neautorizováno withdrawals a complies s financial regulations.',
    "steps": [
      {
        "title": 'Otevřen KYC formulář v Wallet Nastavení',
        "description": 'Jít do Můj KuroCoin > Tvůrce identita ověření.',
        "keywords": [
          "Creator KYC",
          "Funds Security"
        ]
      },
      {
        "title": 'Nahrát a Vymazat Government-Issued ID',
        "description": 'Capture váš ID karta nebo passport v bright lighting along s a quick selfie zkontrolovat. Reviews dokončit v rámci 24 hodiny.',
        "keywords": [
          "ID Verification",
          "Selfie Check"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": 'Viewing Měsíčně Transaction Historie a oficiální Invoices',
    "summary": 'Track vše incoming a outgoing KuroCoin activity od měsíc a otevřen digital invoices dokončit s objednávka numbers.',
    "steps": [
      {
        "title": 'Vyberte a Měsíc Pod Měsíčně KuroCoin souhrn',
        "description": 'Na Můj KuroCoin stránka, klepněte měsíc selector nebo Zobrazit vše Months do inspect váš dokončit ledger.',
        "keywords": [
          "Monthly History",
          "Income Filter"
        ]
      },
      {
        "title": 'Klepněte Any Transaction Row do Zobrazit Invoice',
        "description": 'Klepněte any transaction row do otevřen oficiální Transaction Invoice modal s full objednávka ID a status.',
        "keywords": [
          "Official Invoice",
          "Order Number"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": 'Resolving Čeká KuroCoin Purchases nebo Missing Zůstatek',
    "summary": 'pokud váš bank nebo e-wallet byl debited ale váš KuroCoin zůstatek hasn\'t aktualizován yet, sledovat tyto synchronizovat checks.',
    "steps": [
      {
        "title": 'Wait 5 Minuty a Obnovit Wallet Stránka',
        "description": 'Reopen Můj KuroCoin a zkontrolovat whether objednávka number appears v váš transaction historie.',
        "keywords": [
          "Missing Balance",
          "Pending Order"
        ]
      },
      {
        "title": 'Kontakt Podpora s Váš Payment Receipt',
        "description": 'pokud mince haven\'t arrived po 15 minuty, submit objednávka number a payment screenshot via Nápověda Střed.',
        "keywords": [
          "Payment Receipt",
          "Billing Support"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": 'Refund Policy a Neautorizováno Transaction Disputes',
    "summary": 'Learn který coin purchases qualify pro refunds a jak do nahlásit neautorizováno účet charges.',
    "steps": [
      {
        "title": 'Potvrdit Mince Remain Unused',
        "description": 'Refund requests může být filed v rámci 48 hodiny z purchase provided coin zůstatek remains untouched.',
        "keywords": [
          "KuroCoin Refund",
          "48 Hours"
        ]
      },
      {
        "title": 'Submit a Refund Ticket v Nápověda Střed',
        "description": 'Include Transaction ID a reason so náš billing tým může review refund eligibility.',
        "keywords": [
          "Transaction ID",
          "Billing Team"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": 'Understanding Minimum Payouts, Clearing Fees, a Withdrawal Taxes',
    "summary": 'Review minimum withdrawal amounts a transparent clearing nebo bank fee breakdowns před initiating a payout.',
    "steps": [
      {
        "title": 'Inspect souhrn Před Confirming Withdrawal',
        "description": ' Withdraw formulář clearly breaks dolů gross amount, clearing fee, a net payout před confirmation.',
        "keywords": [
          "Minimum Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": 'Meet 50 KuroCoin Minimum Threshold',
        "description": 'Ensure váš Withdrawable Zůstatek je v least 50 KuroCoin (Rp 50,000 / $5.00) do povolit payout confirmation.',
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": 'Enabling a Dedicated Transaction Zabezpečení PIN pro Můj KuroCoin',
    "summary": 'Přidat a 6-digit PIN requirement před sending high-hodnota gifts, buying mince, nebo withdrawing tvůrce payouts.',
    "steps": [
      {
        "title": 'Otevřen Wallet Zabezpečení Nastavení',
        "description": 'Klepněte gear ikona v Můj KuroCoin a vyberte Sada Wallet PIN.',
        "keywords": [
          "Wallet PIN",
          "Transaction Security"
        ]
      },
      {
        "title": 'Sada a Unique 6-Digit PIN',
        "description": 'Vyberte a non-obvious 6-digit combination a avoid birthdates do udržet váš zůstatek protected.',
        "keywords": [
          "6-Digit PIN",
          "Balance Protection"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": 'Understanding Reklama Příjmy Sdílet a fanoušek Podpora Splits',
    "summary": 'KuroTube nabízí tvůrci a competitive příjmy sdílet napříč video reklamy, VIP memberships, a KuroCoin gifts.',
    "steps": [
      {
        "title": 'Review Příjmy Split Percentages v Studio',
        "description": 'Otevřen Studio pro tvůrce > Earn do inspect exact net příjmy split ratios pro each monetizace stream.',
        "keywords": [
          "Revenue Share",
          "Ad Royalties"
        ]
      },
      {
        "title": 'Monitor Denně Příjmy Estimates',
        "description": 'Estimated royalties aktualizovat každý 24 hodiny a finalize cleanly v konec z each calendar měsíc.',
        "keywords": [
          "Monthly Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": 'Buying a Sending Exclusive Anime Sticker Packs z Komunita Store',
    "summary": 'Spend KuroCoin do unlock omezeny-edition anime sticker bundles usable napříč komentář threads a živě chats na KuroTube.',
    "steps": [
      {
        "title": 'Otevřen Sticker Catalog z Sticker Picker',
        "description": 'Klepněte sticker ikona v komentáře a press košík (+) tlačítko do procházet prémiové packs.',
        "keywords": [
          "Exclusive Stickers",
          "Community Store"
        ]
      },
      {
        "title": 'Uplatnit s KuroCoin a Stáhnout Pack',
        "description": 'Vyberte váš oblíbené sticker pack, potvrdit KuroCoin purchase, a začít používání je permanently.',
        "keywords": [
          "Sticker Bundle",
          "Redeem Coins"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": 'Managing Aktivní VIP Memberships a Canceling Automaticky-Renewal',
    "summary": 'Review vše aktivní kanál memberships a Vypnout další-měsíc automaticky-renewal kdykoli bez penalty.',
    "steps": [
      {
        "title": 'Otevřen VIP Memberships v Váš Wallet',
        "description": 'Jít do Můj KuroCoin > Aktivní Memberships nebo otevřen Memberships tab na váš Profil.',
        "keywords": [
          "Manage Memberships",
          "Auto-Renewal"
        ]
      },
      {
        "title": 'Vyberte Zrušit Renewal',
        "description": 'Klepněte kanál a vyberte Zakázat Automaticky-Renewal. Váš VIP perks remain aktivní through konec z aktuální billing cycle.',
        "keywords": [
          "Cancel VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": 'Switching Wallet Zobrazit Currency Mezi IDR a USD',
    "summary": 'Estimated KuroCoin fiat equivalents automatically adapt do váš app jazyk a currency preference.',
    "steps": [
      {
        "title": 'Zkontrolovat Ohodnotit Informace v Můj KuroCoin',
        "description": 'Klepněte informace (já) ikona v Můj KuroCoin header do zobrazit fixed equivalents z Rp 1,000 a $0.10 per coin.',
        "keywords": [
          "IDR USD Conversion",
          "Fixed Rate"
        ]
      },
      {
        "title": 'Změnit Jazyk nebo Currency Preference v Nastavení',
        "description": 'Přepnout mezi English a Indonesian v Nastavení > Zobrazit & Jazyk do aktualizovat primary zobrazit currency.',
        "keywords": [
          "Currency Format",
          "Region Settings"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": 'Claiming Seasonal Event Odměny a KuroCoin Bonus Vouchers',
    "summary": 'Uplatnit oficiální promo codes z KuroCon komunita events nebo tvůrce giveaways do claim bonus KuroCoin.',
    "steps": [
      {
        "title": 'Otevřen Uplatnit Kód v Můj KuroCoin',
        "description": 'Scroll dolů Můj KuroCoin a klepněte Uplatnit Voucher Kód.',
        "keywords": [
          "Voucher Code",
          "Event Bonus"
        ]
      },
      {
        "title": 'Zadejte oficiální Promo kód a Claim',
        "description": 'Zadejte uppercase Promo kód accurately před seasonal event window closes.',
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": 'Recognizing Zdarma KuroCoin Generator Scams a Phishing Odkazy',
    "summary": 'Protect váš účet od nikdy entering passwords nebo OTP codes na third-party sites promising zdarma KuroCoin.',
    "steps": [
      {
        "title": 'Beware z Generator Sites a Suspicious DMs',
        "description": 'KuroTeam nikdy distributes KuroCoin through external websites asking pro váš přihlášení credentials nebo ověření deposits.',
        "keywords": [
          "Anti-Phishing",
          "Coin Scam"
        ]
      },
      {
        "title": 'Nahlásit Scam Accounts do Zabezpečení',
        "description": 'okamžitě nahlásit spam komentáře promoting coin generators a změnit váš heslo pokud vy otevřeno any suspicious odkaz.',
        "keywords": [
          "Phishing Report",
          "Wallet Security"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": 'Jak do Vytvořit a nový Anime Seznam videí a Přidat Videa',
    "summary": 'Organize opening themes, oblíbené epizody, nebo animace tutorials into neat themed seznamy videí.',
    "steps": [
      {
        "title": 'Klepněte Uložit na přehrávač nebo video karta',
        "description": 'Vyberte Uložit / Přidat do Seznam videí ikona pod přehrávač nebo uvnitř a video karta three-dot nabídka.',
        "keywords": [
          "Create Playlist",
          "Save Video"
        ]
      },
      {
        "title": 'Klepněte + nový Seznam videí a Zadejte a Název',
        "description": 'Zadejte a seznam videí jméno, vybrat a soukromí úroveň (Veřejné, Neuvedeno, nebo Soukromé), a klepněte Vytvořit.',
        "keywords": [
          "New Playlist",
          "Playlist Privacy"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": 'Reordering Seznam videí Videa a nastavení a Vlastní Obálka Miniatura',
    "summary": 'Objednávka epizody sequentially nebo sada váš best video frame jako seznam videí obálka miniatura.',
    "steps": [
      {
        "title": 'Otevřen Seznam videí Details v Knihovna',
        "description": 'Jít do seznamy videí z sidebar a otevřen seznam videí vy wish do upravit.',
        "keywords": [
          "Video Order",
          "Playlist Details"
        ]
      },
      {
        "title": 'Přetáhněte Handles Beside Videa do Reorder',
        "description": 'Press a přetáhněte two-line identifikátor beside any item do reorder, nebo vyberte Sada jako Seznam videí Miniatura z three-dot nabídka.',
        "keywords": [
          "Drag and Drop",
          "Playlist Thumbnail"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": 'Inviting Přátelé do Co-Manage a Collaborative Seznam videí',
    "summary": 'Collaborative seznamy videí povolit multiple uživatelé do přidat hudba videa nebo anime recommendations do same shared list.',
    "steps": [
      {
        "title": 'Otevřen Upravit Seznam videí Nastavení a Povolit Collaboration',
        "description": 'Klepněte pencil ikona na váš seznam videí a otevřen Collaborators.',
        "keywords": [
          "Collaborative Playlist",
          "Invite Friends"
        ]
      },
      {
        "title": 'Sdílet Collaborator Invite Odkaz',
        "description": 'Toggle Collaborators Může Přidat Videa na a kopírovat invite odkaz do send do přátelé.',
        "keywords": [
          "Invite Link",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": 'Používání Přehrát později do Uložit Videa pro Váš Fronta',
    "summary": 'Quickly záložka zajímavé videa na Domů do Přehrát později so vy dělat ne lose track z je kdy busy.',
    "steps": [
      {
        "title": 'Klepněte Clock Ikona nebo Three-Dot nabídka',
        "description": 'Otevřen three-dot nabídka na any video karta a vyberte Uložit do Přehrát později.',
        "keywords": [
          "Watch Later",
          "Save Queue"
        ]
      },
      {
        "title": 'Vymazat Watched Videa',
        "description": 'Otevřen Přehrát později a vyberte Odebrat Watched Videa do udržet váš fronta tidy.',
        "keywords": [
          "Remove Watched",
          "Watch Queue"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": 'Resuming Přehrávání Automatically Z Kde Vy Vlevo Off',
    "summary": 'KuroTube remembers váš last přehrávání timestamp so videa pokračovat vpravo kde vy vlevo off kdy reopened.',
    "steps": [
      {
        "title": 'Zkontrolovat Průběh Bar na video Thumbnails',
        "description": 'Partially watched videa zobrazit a cyan průběh bar along dole okraj z miniatura.',
        "keywords": [
          "Resume Playback",
          "Last Position"
        ]
      },
      {
        "title": 'Klepněte video do Pokračovat Automatically',
        "description": 'Reopen video z Domů nebo Historie do vybrat nahoru okamžitě z saved timestamp.',
        "keywords": [
          "Progress Bar",
          "Resume"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": 'Managing Váš Oblíbená videa List a Filtering od Category',
    "summary": 'Revisit každý anime MV, OST, nebo review vy liked v one organized knihovna stránka.',
    "steps": [
      {
        "title": 'Otevřen Oblíbená videa v Knihovna',
        "description": 'Klepněte Oblíbená videa v Sidebar nebo navigace zásuvka.',
        "keywords": [
          "Liked Videos",
          "Library"
        ]
      },
      {
        "title": 'Přehrát Vše Sequentially nebo Náhodné přehrávání',
        "description": 'Klepněte Přehrát Vše nebo Náhodné přehrávání do přehrát through váš oblíbené continuously.',
        "keywords": [
          "Play All",
          "Shuffle"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": 'Downloading an celý Seznam videí Offline pro Long Trips',
    "summary": 'Uložit čas před flights nebo train rides od downloading an celý seznam videí z epizody v a jednotlivý klepněte.',
    "steps": [
      {
        "title": 'Otevřen Seznam videí do Stáhnout',
        "description": 'Otevřen any seznam videí detail stránka containing offline-eligible videa.',
        "keywords": [
          "Download Playlist",
          "Travel"
        ]
      },
      {
        "title": 'Klepněte Stáhnout v Seznam videí Header',
        "description": 'Klepněte downward arrow ikona v nahoře z seznam videí a vybrat váš preferred rozlišení.',
        "keywords": [
          "Offline Resolution",
          "Batch Download"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": 'Restricting Offline Downloads do Wi-Fi Only',
    "summary": 'Prevent large epizoda downloads z draining cellular data od limiting downloads do Wi-Fi networks.',
    "steps": [
      {
        "title": 'Otevřen App Stáhnout Nastavení',
        "description": 'Jít do Profil > Downloads a klepněte Gear ikona v nahoře vpravo.',
        "keywords": [
          "Wi-Fi Only",
          "Download Settings"
        ]
      },
      {
        "title": 'Povolit Stáhnout nad Wi-Fi Only',
        "description": 'Zapnout Stáhnout nad Wi-Fi Only so queues pozastavit automatically na cellular data.',
        "keywords": [
          "Auto Pause",
          "Save Data"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": 'Používání Smart Downloads Tailored do Váš Interests',
    "summary": 'Smart Downloads automatically saves upcoming epizody nebo curated picks while charging na Wi-Fi.',
    "steps": [
      {
        "title": 'Povolit Smart Downloads v Downloads',
        "description": 'Otevřen Downloads > Nastavení a Zapnout Smart Downloads.',
        "keywords": [
          "Smart Downloads",
          "Automatic"
        ]
      },
      {
        "title": 'Sada a Maximum Úložiště Cap',
        "description": 'Sada a úložiště cap (such jako 2 GB nebo 5 GB) so váš zařízení úložiště nikdy fills nahoru unexpectedly.',
        "keywords": [
          "Storage Cap",
          "Device Storage"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": 'Renewing Offline video Licenses Po 30 Dny',
    "summary": 'Offline saved videa require a brief internetové zkontrolovat každý 30 dny do ověřit licence validity.',
    "steps": [
      {
        "title": 'Connect do an Aktivní Internetové Připojení',
        "description": 'Connect váš telefon do Wi-Fi nebo mobilní data pro a few sekundy a launch KuroTube.',
        "keywords": [
          "Offline License",
          "30 Days"
        ]
      },
      {
        "title": 'Otevřen Downloads pro Automatic Renewal',
        "description": 'Váš downloads list automatically refreshes offline přehrávání certificates pro another 30 dny.',
        "keywords": [
          "Renew Certificate",
          "Downloads"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": 'Mazání konkrétních stažených videí nebo uvolňování offline úložiště',
    "summary": 'Zdarma nahoru Android úložiště space od removing downloaded videa vy mít již finished sledování.',
    "steps": [
      {
        "title": 'Otevřen Downloads Stránka',
        "description": 'Přejdi do Profil > Stažené soubory a zobraz velikost souboru každého uloženého videa.',
        "keywords": [
          "Delete Download",
          "Free Storage"
        ]
      },
      {
        "title": 'Klepněte Three Dots a Vyberte Odebrat z Downloads',
        "description": 'Vy může also klepněte Smazat vše Downloads v Stáhnout Nastavení do Vymazat vše saved soubory v jednou.',
        "keywords": [
          "File Size",
          "Delete All"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": 'Choosing Standard vs. HD Kvalita pro Offline Downloads',
    "summary": 'Zůstatek stáhnout soubor velikost against K dispozici zařízení úložiště před ukládání videa offline.',
    "steps": [
      {
        "title": 'Otevřen Stáhnout Kvalita Nastavení',
        "description": 'Jít do Downloads > Nastavení > Stáhnout Kvalita.',
        "keywords": [
          "Download Quality",
          "480p vs 720p"
        ]
      },
      {
        "title": 'Vyberte Zeptat se Each Čas nebo Sada a Výchozí Kvalita',
        "description": 'Vyberte 480p pro compact soubory (~120 MB per epizoda) nebo 720p/1080p pro crisp HD přehrávání.',
        "keywords": [
          "Compact Size",
          "Ask Each Time"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": 'Managing Odebíráno Channels a Vydání Bell Oznámení',
    "summary": 'Manage anime channels vy sledovat a vybrat který ones send instant bell alerts na nový uploads.',
    "steps": [
      {
        "title": 'Otevřen Subscriptions a Klepněte Vše',
        "description": 'Otevřen Subscriptions a klepněte Vše nebo Manage v nahoře vpravo z váš kanál row.',
        "keywords": [
          "Subscriptions",
          "Bell Notification"
        ]
      },
      {
        "title": 'Vybrat Vše, Personalized, nebo Žádné na Bell Ikona',
        "description": 'Klepněte bell ikona beside each kanál do přizpůsobit instant nahrát oznámení.',
        "keywords": [
          "All Notifications",
          "Manage Channels"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": 'Filtering Subscriptions Feed od Long Videa, Shorts, nebo Živě',
    "summary": 'Použít filtr chips na Subscriptions do focus na full epizody bez mixing v short clips.',
    "steps": [
      {
        "title": 'Otevřen Subscriptions Stránka',
        "description": 'Klepněte Subscriptions v main navigace.',
        "keywords": [
          "Subscriptions Filter",
          "Long Videos"
        ]
      },
      {
        "title": 'Klepněte a Filtr Chip Nad video Feed',
        "description": 'Vybrat Dnes, Pokračovat sledování, Unwatched, Živě, nebo Posts.',
        "keywords": [
          "Unwatched",
          "Filter Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": 'Removing a jednotlivý video z Historie sledování Bez Clearing Everything',
    "summary": 'Odebrat accidentally clicked videa so oni dělat ne influence váš Domů anime recommendations.',
    "steps": [
      {
        "title": 'Otevřen Historie sledování',
        "description": 'Otevřen Profil nebo sidebar a vyberte Historie.',
        "keywords": [
          "Remove History",
          "Single Item"
        ]
      },
      {
        "title": 'Klepněte Three Dots a Vyberte Odebrat z Historie sledování',
        "description": ' video je okamžitě removed z váš historie a excluded z future recommendations.',
        "keywords": [
          "Clean Recommendations",
          "Three-Dot Menu"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": 'Enabling Sledovat Break Reminders',
    "summary": 'Protect váš eyes během late-night anime marathons s automatic break prompts v chosen intervals.',
    "steps": [
      {
        "title": 'Otevřen Čas Watched Nastavení v Profil',
        "description": 'Jít do Nastavení > Zobrazit & App > Remind Mně do Vzít a Break.',
        "keywords": [
          "Watch Break",
          "Eye Health"
        ]
      },
      {
        "title": 'Sada Break připomenutí Frequency',
        "description": 'Vyberte každý 30, 60, nebo 90 minuty. Přehrávání gently pauses do zobrazit a break připomenutí.',
        "keywords": [
          "Break Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": 'Scheduling a Bedtime připomenutí',
    "summary": 'Sada bedtime začít a konec times so KuroTube reminds vy do wrap nahoru late-night viewing.',
    "steps": [
      {
        "title": 'Otevřen Bedtime připomenutí Nastavení',
        "description": 'Jít do Nastavení > Zobrazit & App > Remind Mně Kdy do Je Bedtime.',
        "keywords": [
          "Bedtime Reminder",
          "Sleep Schedule"
        ]
      },
      {
        "title": 'Sada Začít Čas a Wait Until video Finishes',
        "description": 'Zadejte váš spánek hodiny a povolit Wait until video finishes před displaying připomenutí.',
        "keywords": [
          "Wait Until Finish",
          "Bedtime Hours"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": 'Adding a jednotlivý video do Multiple seznamy videí v Jednou',
    "summary": 'Assign one video do Oblíbené Hudba a Animace References simultaneously z a jednotlivý dialog.',
    "steps": [
      {
        "title": 'Otevřen Uložit do Seznam videí Dialog',
        "description": 'Klepněte Uložit pod přehrávač nebo v a video karta nabídka.',
        "keywords": [
          "Multi-Playlist",
          "Checkboxes"
        ]
      },
      {
        "title": 'Zkontrolovat Vše Target seznamy videí',
        "description": 'Vyberte checkboxes beside každý seznam videí vy chtít, then zavřít modal.',
        "keywords": [
          "Select Playlists",
          "Quick Save"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": 'Searching pro a Specific video Uvnitř a Long Historie sledování',
    "summary": 'Najít videa vy watched weeks zpět bez manually scrolling through hundreds z entries.',
    "steps": [
      {
        "title": 'Otevřen Historie a Klepněte Hledat Historie Bar',
        "description": 'Jít do Historie a klepněte Hledat Historie sledování v nahoře.',
        "keywords": [
          "Search History",
          "Date Filter"
        ]
      },
      {
        "title": 'Typ Anime Název nebo Tvůrce klíčová slova',
        "description": ' list filters dynamicky do zobrazit matching past videa.',
        "keywords": [
          "History Keywords",
          "Find Video"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": 'Sharing Veřejné seznamy videí do Communities a Social Media',
    "summary": 'Sdílet váš curated list z best anime opening themes s přátelé via a jednotlivý clean seznam videí odkaz.',
    "steps": [
      {
        "title": 'Sada Seznam videí Soukromí do Veřejné nebo Neuvedeno',
        "description": 'Otevřen váš seznam videí a ověřit do je ne sada do Soukromé so others může zobrazit do.',
        "keywords": [
          "Share Playlist",
          "Public"
        ]
      },
      {
        "title": 'Klepněte Sdílet v Seznam videí Header',
        "description": 'Klepněte Sdílet ikona a kopírovat odkaz nebo send directly do messaging apps.',
        "keywords": [
          "Copy Link",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": 'Ukládání Another Tvůrce’s Seznam videí do Váš Knihovna',
    "summary": 'Sledovat curated seznamy videí z other channels so nový epizody appear automatically v váš Knihovna.',
    "steps": [
      {
        "title": 'Otevřen Seznam videí na Tvůrce’s Kanál',
        "description": 'Vyberte seznamy videí tab na any kanál stránka a otevřen seznam videí vy chtít.',
        "keywords": [
          "Save External Playlist",
          "Library"
        ]
      },
      {
        "title": 'Klepněte Přidat (+) Uložit do Knihovna',
        "description": 'Klepněte Uložit Seznam videí so do remains accessible v váš Knihovna nabídka.',
        "keywords": [
          "Library",
          "Auto Update"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": 'Fixing Offline Downloads Stuck v 0% nebo Pozastaveno',
    "summary": 'pokud stáhnout queues stall despite an aktivní připojení, obnovit fronta a zkontrolovat zařízení úložiště a Wi-Fi nastavení.',
    "steps": [
      {
        "title": 'Zkontrolovat Wi-Fi Only Nastavení a Zdarma Úložiště',
        "description": 'Vytvořit sure Wi-Fi Only je ne blocking cellular downloads a ověřit v least 500 MB zdarma space.',
        "keywords": [
          "Stalled Queue",
          "Download 0%"
        ]
      },
      {
        "title": 'Pozastavit a Pokračovat Stáhnout Fronta',
        "description": 'Klepněte stalled item v Downloads, vyberte Pozastavit then Pokračovat, nebo odebrat a re-stáhnout.',
        "keywords": [
          "Pozastavit a pokračovat",
          "Re-download"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": 'Používání karty Čas sledování ke sledování aktivity sledování',
    "summary": 'Zobrazit denně a týdně celkem sledovat délka metrics directly z váš Profil nabídka.',
    "steps": [
      {
        "title": 'Otevřen Čas Watched v Profil Tab',
        "description": 'Otevřen Profil tab a vyberte Čas Watched.',
        "keywords": [
          "Time Watched",
          "Daily Stats"
        ]
      },
      {
        "title": 'Review Last 7 Dny Chart',
        "description": 'Zkontrolovat váš denně průměrné sledovat minuty a adjust break reminders z same screen.',
        "keywords": [
          "Weekly Chart",
          "Time Control"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": 'Accessing místní Downloads Quickly While Completely Offline',
    "summary": 'Použít quick shortcuts do reach váš Downloads stránka even kdy váš zařízení má zero síť connectivity.',
    "steps": [
      {
        "title": 'Otevřen KuroTube While Offline',
        "description": 'Kdy Odpojeno, app shows an Offline banner s a direct shortcut tlačítko do Downloads.',
        "keywords": [
          "Airplane Mode",
          "Offline Shortcut"
        ]
      },
      {
        "title": 'Klepněte Otevřen Downloads',
        "description": 'Vybrat any saved video do přehrát okamžitě s HD kvalita a místní titulky.',
        "keywords": [
          "Play Offline",
          "Local Subtitles"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": 'Jak do Povolit Two-krok ověření (2FA) s OTP',
    "summary": 'Two-krok ověření protects váš KuroTube účet z neautorizováno přístup od requiring an OTP kód whenever signing v z a nový zařízení.',
    "prerequisites": 'An authenticator app (Google Authenticator / Microsoft Authenticator) nebo an aktivní mobilní Telefonní číslo.',
    "notes": 'Store váš emergency Backup Codes v a safe place v case vy ever lose přístup do váš zařízení.',
    "steps": [
      {
        "title": 'Otevřen Soukromí & Zabezpečení nabídka',
        "description": 'Jít do Nastavení > Zabezpečení účtu > Two-krok ověření.',
        "keywords": [
          "Settings",
          "Account Security",
          "2-Step Verification"
        ]
      },
      {
        "title": 'Odkaz Váš Authenticator App',
        "description": 'Scan secret QR kód nebo zadejte setup key into váš authenticator app.',
        "keywords": [
          "Secret QR Code",
          "Google Authenticator"
        ]
      },
      {
        "title": 'Ověřit Váš First 6-Digit Kód',
        "description": 'Zadejte 6-digit kód displayed v váš authenticator app do potvrdit účet protection activation.',
        "keywords": [
          "6-Digit OTP",
          "Confirm Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": 'Managing Historie sledování, Hledat Historie, a Seznam videí Soukromí',
    "summary": 'KuroTube gives vy dokončit control nad váš browsing historie data do udržet váš osobní anime sledovat activity soukromé.',
    "notes": 'Clearing váš Historie sledování resets personalized video recommendations na váš Domů feed.',
    "steps": [
      {
        "title": 'Otevřen Historie Nastavení',
        "description": 'Otevřen Historie sledování z váš profil, then klepněte Options tlačítko v nahoře-vpravo roh.',
        "keywords": [
          "Watch History",
          "Options"
        ]
      },
      {
        "title": 'Pozastavit nebo Vymazat Historie',
        "description": 'Vyberte Pozastavit Historie sledování do sledovat bez recording entries, nebo Vymazat vše Historie do wipe váš viewing log.',
        "keywords": [
          "Pause History",
          "Clear All History"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": 'Managing Android zařízení Permissions (Camera, Microphone, a Úložiště)',
    "summary": 'KuroTube adheres do Least Privilege principle, requesting only permissions strictly povinné pro specific uživatel features.',
    "notes": 'Vy může odebrat volitelné permissions kdykoli bez affecting core anime video přehrávání v KuroTube.',
    "steps": [
      {
        "title": 'Otevřen App Permissions Nastavení',
        "description": 'Jít do Nastavení > App Permissions uvnitř KuroTube, nebo otevřen Android System Nastavení > Apps > KuroTube > Permissions.',
        "keywords": [
          "App Permissions",
          "System Settings"
        ]
      },
      {
        "title": 'Manage Camera a Microphone přístup',
        "description": 'Camera a Microphone permissions jsou only needed kdy recording uploads v Studio pro tvůrce, taking a profil fotografie, nebo používání Voice Hledat.',
        "keywords": [
          "Camera Permission",
          "Microphone Permission",
          "Creator Studio"
        ]
      },
      {
        "title": 'Manage Media a Úložiště přístup',
        "description": 'Úložiště přístup je použito solely pro ukládání offline downloads a exporting uživatel-requested captures.',
        "keywords": [
          "Storage Permission",
          "Offline Downloads"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": 'Monitoring a Ending Aktivní Přihlášení Sessions na Other zařízení',
    "summary": 'Inspect každý telefon, tablet, nebo browser aktuálně signed v do váš účet a odebrat unfamiliar zařízení okamžitě.',
    "steps": [
      {
        "title": 'Otevřen Aktivní Sessions List v Nastavení',
        "description": 'Jít do Nastavení > Účet & Zabezpečení a scroll do zařízení & Aktivní Sessions panel.',
        "keywords": [
          "Active Sessions",
          "Unfamiliar Device"
        ]
      },
      {
        "title": 'Klepněte Odhlásit se na Any Unrecognized zařízení',
        "description": 'Klepněte Odhlášení/Odebrat ikona další do any suspicious zařízení, then aktualizovat váš Heslo účtu vpravo away.',
        "keywords": [
          "End Session",
          "Change Password"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": 'Používání 2FA Backup Codes pokud Vy Lose Váš Telefon',
    "summary": 'Přihlásit se do váš účet even pokud váš authenticator zařízení je lost nebo broken od entering a jednotlivý-použít 8-digit backup recovery kód.',
    "steps": [
      {
        "title": 'Vyberte Zkusit Another Way na OTP Screen',
        "description": 'Kdy prompted pro a 6-digit 2FA kód, klepněte Použít Emergency Backup Kód odkaz.',
        "keywords": [
          "Backup Codes",
          "Lost OTP"
        ]
      },
      {
        "title": 'Zadejte jeden z vašich uložených záložních kódů',
        "description": 'Zadejte an unused backup kód, then generate a fresh sada uvnitř Zabezpečení Nastavení okamžitě.',
        "keywords": [
          "Emergency Code",
          "Generate New Codes"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": 'Turning Na Incognito režim While sledování',
    "summary": 'Procházet a sledovat videa bez leaving traces v váš Historie sledování, hledat historie, nebo recommendation profil.',
    "steps": [
      {
        "title": 'Otevřen Účet nabídka nebo Profil Tab',
        "description": 'Klepněte váš profil avatar a vyberte Zapnout Incognito režim.',
        "keywords": [
          "Incognito Mode",
          "Private Browsing"
        ]
      },
      {
        "title": 'Vypnout Incognito režim Kdy Hotovo',
        "description": ' incognito hat ikona stays visible v nahoře bar while aktivní. Klepněte do kdykoli do konec soukromé session.',
        "keywords": [
          "No History Trace",
          "Private Session"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": 'nastavení Soukromí pro Subscriptions, Oblíbená videa, a Saved seznamy videí',
    "summary": 'Skrýt váš odebíráno channels a oblíbené seznamy videí so only vy může zobrazit je.',
    "steps": [
      {
        "title": 'Otevřen Soukromí & data v Nastavení',
        "description": 'Jít do Nastavení > Soukromí & data a najít Veřejné Viditelnost toggles.',
        "keywords": [
          "Subscription Privacy",
          "Private Playlists"
        ]
      },
      {
        "title": 'Povolit udržet Můj Lists Soukromé Toggles',
        "description": 'Toggle na udržet vše můj subscriptions soukromé, udržet Oblíbená videa soukromé, a udržet saved seznamy videí soukromé.',
        "keywords": [
          "Privacy Toggles",
          "Hide Lists"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": 'Enabling Restricted režim pro Family Viewing',
    "summary": 'Filtr out mature themes, intense violence, a sensitive komentáře kdy sharing váš zařízení s kids nebo family.',
    "steps": [
      {
        "title": 'Jít do Nastavení > Soukromí & data',
        "description": 'Otevřen Nastavení a look pro Restricted režim možnost.',
        "keywords": [
          "Restricted Mode",
          "Family Safe"
        ]
      },
      {
        "title": 'Zapnout Restricted režim a Lock s PIN',
        "description": 'Zapnout Restricted režim přepnout. Vy může also lock toto nastavení na zařízení so do cannot být casually Zakázáne.',
        "keywords": [
          "Content Filter",
          "PIN Lock"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": 'Managing Microphone Permission Exclusively pro Voice Hledat',
    "summary": 'KuroTube activates microphone only kdy vy press Voice Hledat mic tlačítko a nikdy records zvuk v background.',
    "steps": [
      {
        "title": 'Udělit Microphone Permission Kdy Prompted',
        "description": ' Poprvé vy klepněte mic ikona v hledat bar, vyberte "Při používání aplikace" na Android permission výzva.',
        "keywords": [
          "Microphone Permission",
          "Voice Search"
        ]
      },
      {
        "title": 'Review nebo Odebrat Permission kdykoli',
        "description": 'pokud previously odmítnuto, klepněte Otevřen App Nastavení v výzva nebo jít through Nastavení > Soukromí.',
        "keywords": [
          "Revoke Permission",
          "Android Permission"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": 'Používání Android fotografie Picker Bez Broad Úložiště Permissions',
    "summary": 'Kdy picking profil avatars nebo screenshot attachments, KuroTube uses Android\'s built-v fotografie Picker so app only accesses obrázek vy vyberte.',
    "steps": [
      {
        "title": 'Klepněte Obrázek Nahrát v Profil nebo Nápověda Střed',
        "description": 'Klepněte váš profil avatar while úprava nebo screenshot nahrát box v a podpora ticket.',
        "keywords": [
          "Photo Picker",
          "Media Privacy"
        ]
      },
      {
        "title": 'Vyberte an Obrázek z Android System Picker',
        "description": 'Only chosen fotografie je shared s app bez granting přístup do váš celý gallery.',
        "keywords": [
          "Least Privilege",
          "Gallery Security"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": 'Handling Sign-V Alerts z Neznámá Locations nebo zařízení',
    "summary": 'Emergency kroky do vzít vpravo away pokud vy receive a zabezpečení alert o aplikaci a sign-v z a zařízení vy don\'t recognize.',
    "steps": [
      {
        "title": 'Klikněte ne Mně v Zabezpečení Alert E-mail',
        "description": 'Otevřen KuroTeam Zabezpečení alert e-mail a klepněte Secure Můj Účet.',
        "keywords": [
          "Suspicious Login",
          "Secure Account"
        ]
      },
      {
        "title": 'Odebrat Vše Sessions, Změnit heslo, a Ověřit 2FA',
        "description": 'Sada a Nové heslo, konec vše aktivní zařízení sessions v Nastavení, a review váš authenticator setup.',
        "keywords": [
          "Revoke Sessions",
          "Verify 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": 'Reporting Kanál Impersonation nebo Tvůrce identita Theft',
    "summary": 'Nahlásit fake accounts pretending do použít váš Název kanálu, avatar, a uploads do mislead diváci.',
    "steps": [
      {
        "title": 'Otevřen Impersonator Kanál a Klepněte Three Dots',
        "description": 'Navigate do impersonator\'s kanál profil a vyberte Nahlásit Uživatel.',
        "keywords": [
          "Impersonation",
          "Fake Account"
        ]
      },
      {
        "title": 'Vyberte Impersonation a Include Original Kanál URL',
        "description": 'Include váš oficiální kanál URL so moderators může ověřit ownership a act against fake účet.',
        "keywords": [
          "Verify Ownership",
          "Impersonation Report"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": 'Requesting video Removal pro Soukromí Violations nebo Doxxing',
    "summary": 'pokud someone\'s video exposes váš sensitive osobní details bez souhlas (domů adresa, Telefonní číslo, nebo face), soubor a soukromí removal request.',
    "steps": [
      {
        "title": 'Note video URL a Violation Timestamps',
        "description": 'Kopírovat video odkaz a exact timestamp range kde váš soukromé informace appears.',
        "keywords": [
          "Anti-Doxxing",
          "Privacy Violation"
        ]
      },
      {
        "title": 'Submit Soukromí Complaint via Nápověda Střed',
        "description": 'Vyberte Zabezpečení & Soukromí v Kontaktujte nás formulář a specify který segments musí být blurred nebo removed.',
        "keywords": [
          "Remove Personal Info",
          "Privacy Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": 'Verifying Authentic oficiální Emails z KuroTeam Zabezpečení',
    "summary": 'Potvrdit do heslo obnovit messages nebo účet notices truly originate z KuroTube\'s oficiální domain před clicking any odkaz.',
    "steps": [
      {
        "title": 'Zkontrolovat Full Sender Adresa a SPF/DKIM ověření',
        "description": 'oficiální KuroTube emails jsou vždy odeslán z ověřeno domains a bude nikdy zeptat se pro váš heslo.',
        "keywords": [
          "Email Authenticity",
          "Official Domain"
        ]
      },
      {
        "title": 'Zkontrolovat V-App Zabezpečení Střed Kdy Unsure',
        "description": 'Avoid clicking suspicious odkazy; otevřen Nastavení directly uvnitř app do ověřit Stav účtu.',
        "keywords": [
          "Anti-Phishing",
          "Account Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": 'Managing Volitelné Regional Místo Preferences',
    "summary": 'Místo permission je strictly volitelné a only použito pokud vy povolit regional trend discovery a localized payment methods.',
    "steps": [
      {
        "title": 'Review Místo Request v Permission Nastavení',
        "description": 'Jít do Nastavení > Soukromí & data > App Permissions a inspect Místo status.',
        "keywords": [
          "Location Permission",
          "Regional Trends"
        ]
      },
      {
        "title": 'Vyberte obsah Region Manually Bez GPS',
        "description": 'Vy může vždy vyberte váš obsah region manually v Nastavení bez granting zařízení GPS přístup.',
        "keywords": [
          "Manual Region",
          "No GPS Needed"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": 'Managing místní zařízení Úložiště (LocalStorage & IndexedDB)',
    "summary": 'Learn co data je uloženo místně na váš zařízení a jak do vymazat do kdykoli pro dokončit soukromí.',
    "steps": [
      {
        "title": 'Understand Co data Je uloženo místně',
        "description": 'místní úložiště holds motiv preferences, přehrávání pokračovat timestamps, a profil caches so app opens fast offline.',
        "keywords": [
          "IndexedDB",
          "Local Data"
        ]
      },
      {
        "title": 'Vymazat místní Browsing data v Nastavení',
        "description": 'Otevřen Nastavení > Úložiště & data a vyberte Vymazat místní data do obnovit WebView/browser session úložiště.',
        "keywords": [
          "Clear Data",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": 'Protecting Kids s Parental ovládací prvky',
    "summary": 'Combine Restricted režim, historie pozastavit, a PIN locks do udržet kid-friendly anime viewing safe.',
    "steps": [
      {
        "title": 'Povolit Restricted režim a zařízení Lock',
        "description": 'Jít do Nastavení > Soukromí & data, povolit Restricted režim, a lock do s zařízení ověření.',
        "keywords": [
          "Parental Control",
          "Kid Friendly"
        ]
      },
      {
        "title": 'Zakázat Automatické přehrávání a Sada Denně Screen Limits',
        "description": 'Vypnout Automatické přehrávání a sada a Break připomenutí každý 30 minuty do manage denně screen čas.',
        "keywords": [
          "Screen Time",
          "Daily Limit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": 'Disabling Personalized Reklamy Based na Historie sledování',
    "summary": 'Configure váš soukromí nastavení so promotional recommendations nikdy rely na váš osobní hledat nebo Historie sledování.',
    "steps": [
      {
        "title": 'Otevřen Nastavení > Soukromí & data',
        "description": 'Scroll do Personalization & Analýzy section na Soukromí & data stránka.',
        "keywords": [
          "Ad Personalization",
          "Data Privacy"
        ]
      },
      {
        "title": 'Vypnout Promotional Personalization',
        "description": 'Toggle Vypnout do receive only generic promotions s zero interest tracking.',
        "keywords": [
          "Disable Tracking",
          "Privacy"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": 'Evaluating Safety z External Odkazy v Tvůrce video Descriptions',
    "summary": 'KuroTube shows an interstitial upozornění screen whenever vy klepněte potentially risky external odkazy v descriptions nebo komentáře.',
    "steps": [
      {
        "title": 'Inspect Target Domain na Odkaz Confirmation Screen',
        "description": 'Kdy tapping an external URL, zkontrolovat full destination domain zobrazeno v KuroTube\'s redirect výzva.',
        "keywords": [
          "External Link",
          "Warning Dialog"
        ]
      },
      {
        "title": 'Zrušit pokud Domain Looks Unfamiliar nebo Mimics oficiální Sites',
        "description": 'Klepněte Return do KuroTube pokud destination uses lookalike spelling nebo a suspicious domain extension.',
        "keywords": [
          "Prevent Malware",
          "Spoofed URL"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": 'Reviewing Zabezpečení účtu Activity Logs pro Last 30 Dny',
    "summary": 'Audit heslo změny, e-mail odkaz updates, a sensitive sign-v events nad past měsíc.',
    "steps": [
      {
        "title": 'Jít do Nastavení > Účet & Zabezpečení',
        "description": 'Otevřen Recent Zabezpečení Activity pod Účet & Zabezpečení tab.',
        "keywords": [
          "Security Log",
          "Account Audit"
        ]
      },
      {
        "title": 'Zkontrolovat Timestamp, zařízení Typ, a Action',
        "description": 'Ověřit do každý logged zabezpečení event shody váš own actions.',
        "keywords": [
          "Security Events",
          "Login History"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": 'Submitting an oficiální Autorská práva Removal Notice (DMCA Takedown)',
    "summary": 'Rights holders může submit a formal takedown notice pokud jejich original video work byl re-uploaded v full bez autorizace.',
    "steps": [
      {
        "title": 'Prepare Proof z Original Ownership',
        "description": 'Record váš original video URL, infringing re-nahrát URL, a podporující autorská práva documentation.',
        "keywords": [
          "DMCA Takedown",
          "Copyright"
        ]
      },
      {
        "title": 'Submit Autorská práva Infringement formulář',
        "description": 'Použít Nahlásit na video > Infringes Můj Rights > Autorská práva Issue so náš legal tým může review do.',
        "keywords": [
          "Legal Team",
          "Re-upload"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": 'Protecting Tvůrce Accounts Against Hijacking',
    "summary": 'Sledovat toto advanced zabezpečení checklist pro channels s large odběratel bases a aktivní KuroCoin balances.',
    "steps": [
      {
        "title": 'Require App-Based 2FA Instead z SMS',
        "description": 'Authenticator apps jsou daleko více resilient against SIM-swapping attacks than SMS OTP.',
        "keywords": [
          "Anti-Hijacking",
          "Authenticator App"
        ]
      },
      {
        "title": 'Použít a Separate Dedicated E-mail pro Studio Management',
        "description": 'Nikdy list váš primary sign-v e-mail jako váš veřejné firma inquiry e-mail na váš kanál stránka.',
        "keywords": [
          "Business Email",
          "Creator Security"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": 'Clearing Hledat Historie Automatically a Manually',
    "summary": 'Odebrat past keyword suggestions vy typed into KuroTube hledat bar.',
    "steps": [
      {
        "title": 'Klepněte Hledat Bar do Zobrazit Recent Queries',
        "description": 'Klepněte Hledat box v nahoře z screen a long-press any recent keyword do odebrat do individually.',
        "keywords": [
          "Search History",
          "Remove Keyword"
        ]
      },
      {
        "title": 'Vymazat vše Hledat Historie v Nastavení',
        "description": 'Jít do Nastavení > Soukromí & data a klepněte Vymazat Hledat Historie do wipe celý log instantly.',
        "keywords": [
          "Clear Search",
          "Search Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": 'Understanding data Encryption a Připojení Zabezpečení v KuroTube',
    "summary": 'Vše ověření traffic, KuroCoin transactions, a podpora messages jsou encrypted používání modern TLS protocols.',
    "steps": [
      {
        "title": 'Encrypted Přihlášení & Payment Sessions',
        "description": 'Heslo credentials jsou nikdy uloženo v plain text a vše token exchanges occur nad encrypted channels.',
        "keywords": [
          "TLS Encryption",
          "Password Hashing"
        ]
      },
      {
        "title": 'udržet Váš App Version Nahoru do Datum',
        "description": 'udržet KuroTube aktualizován do receive nejnovější zabezpečení certificate renewals a system patches.',
        "keywords": [
          "Security Patch",
          "Latest Version"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": 'Managing Android App Oznámení a System Alert Channels',
    "summary": 'Configure POST_Oznámení na Android 13+ so vy only receive notification channels do matter do vy.',
    "steps": [
      {
        "title": 'Otevřen Android Notification Nastavení pro KuroTube',
        "description": 'Otevřen zařízení Nastavení > Apps > KuroTube > Oznámení.',
        "keywords": [
          "Android Notifications",
          "Notification Channels"
        ]
      },
      {
        "title": 'Vypnout Unneeded Channels',
        "description": 'Toggle channels such jako Subscription Uploads, Komentář Odpovědi, nebo Zabezpečení Alerts independently.',
        "keywords": [
          "Notification Categories",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": 'Reporting Technical Zabezpečení Vulnerabilities (Responsible Disclosure)',
    "summary": 'Zabezpečení researchers nebo uživatelé kdo discover a soukromí gap nebo zabezpečení bug může nahlásit do responsibly do KuroTeam.',
    "steps": [
      {
        "title": 'Document Reproduction kroky Safely',
        "description": 'Record technical findings bez accessing nebo altering other uživatelé\' data nebo running aggressive load tests.',
        "keywords": [
          "Bug Bounty",
          "Security Vulnerability"
        ]
      },
      {
        "title": 'Submit Nahlásit Pod Zabezpečení & Soukromí',
        "description": 'Send full details via Nápověda Střed > Kontaktujte nás so náš zabezpečení tým může investigate promptly.',
        "keywords": [
          "Security Team",
          "Responsible Disclosure"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": 'Tips pro Finding Anime Titles, OSTs, a Tvůrci S Specific klíčová slova',
    "summary": 'Použít KuroTube’s smart hledat bar do locate videa od song název, character jméno, voice actor, nebo tvůrce kanál.',
    "steps": [
      {
        "title": 'Klepněte Magnifying Glass v Nahoře Header',
        "description": 'Zadejte an anime název nebo tvůrce jméno v KuroTube Hledat bar a vybrat z instant suggestions.',
        "keywords": [
          "Search KuroTube",
          "Keywords"
        ]
      },
      {
        "title": 'Použít Quotes pro Exact Phrase Matching',
        "description": 'Wrap phrases v dvojitý quotes (e.g., "Opening 60FPS") do najít exact word sequences.',
        "keywords": [
          "Exact Phrase",
          "Search Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": 'Používání Voice Hledat v English a Indonesian',
    "summary": 'Najít oblíbené anime videa hands-zdarma od speaking titles through built-v Android speech recognition.',
    "prerequisites": 'Microphone permission granted a Google speech recognition Povoleno.',
    "steps": [
      {
        "title": 'Klepněte Microphone Ikona Beside Hledat Bar',
        "description": 'Klepněte microphone ikona do launch Tako’s listening indicator.',
        "keywords": [
          "Voice Search",
          "Microphone Icon"
        ]
      },
      {
        "title": 'Mluvit Váš klíčová slova Clearly',
        "description": 'Říct anime název nebo tvůrce jméno aloud. Živě transcription populates Výsledky vyhledávání automatically.',
        "keywords": [
          "Voice Transcription",
          "Real-Time"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": 'Filtering Výsledky vyhledávání od Category, Délka, a 60FPS Kvalita',
    "summary": 'Narrow Výsledky vyhledávání do full-length videa, Shorts clips, nebo ověřeno 60FPS a 4K uploads.',
    "steps": [
      {
        "title": 'Otevřen Filtr Panel na Výsledky vyhledávání',
        "description": 'Po running a hledat, klepněte Filtr pod hledat bar.',
        "keywords": [
          "Search Filters",
          "60FPS"
        ]
      },
      {
        "title": 'Použít Combined Criteria',
        "description": 'Vyberte nahrát datum (Toto Týden/Toto Měsíc), typ (video/Kanál/Seznam videí), a HD/60FPS odznaky.',
        "keywords": [
          "Upload Date",
          "Filter Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": 'Finding Channels Directly S @identifikátor Hledat',
    "summary": 'Typing @ followed od a tvůrce identifikátor surfaces jejich oficiální kanál karta vpravo v nahoře.',
    "steps": [
      {
        "title": 'Začít Váš Hledat S @',
        "description": 'Typ pro example @kuroteam nebo @tvůrce_jméno into hledat bar.',
        "keywords": [
          "@handle Search",
          "Official Channel"
        ]
      },
      {
        "title": 'Klepněte Kanál karta v Nahoře',
        "description": ' matching kanál karta s odběratel count a Odebírat tlačítko appears first.',
        "keywords": [
          "Channel Card",
          "Top Result"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": 'Exploring obsah od Komunita Trendy #Hashtags',
    "summary": 'Klepněte modrý hashtags nad titles nebo uvnitř descriptions do procházet curated feeds z matching anime topics.',
    "steps": [
      {
        "title": 'Klepněte a Hashtag na Sledovat nebo Hledat Stránky',
        "description": 'Klepněte štítky líbí se #AnimeMV, #Sakuga, nebo #KuroShorts beneath video přehrávač.',
        "keywords": [
          "#Tag",
          "Hashtag"
        ]
      },
      {
        "title": 'Prozkoumat Curated Hashtag Stránka',
        "description": ' hashtag stránka showcases Nejpopulárnější a nejnovější uploads používání do tag.',
        "keywords": [
          "Tag Curation",
          "Trending"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": 'Meeting Tako Interactive Maskot v App Menus',
    "summary": 'Tako cute chibi modrý chobotnice je KuroTube’s oficiální maskot featuring 12 animated výrazy a sound effects.',
    "steps": [
      {
        "title": 'Klepněte Tako v Header nebo navigace zásuvka',
        "description": 'Klepněte Tako v nahoře bar nebo uvnitř maskot stage v navigace zásuvka.',
        "keywords": [
          "Tako Mascot",
          "12 Expressions"
        ]
      },
      {
        "title": 'Cycle Výrazy a Playful Sound Effects',
        "description": 'Each klepněte cycles through animated reactions líbí se Happy, Winking, Milovat, a Excited.',
        "keywords": [
          "Tako Animation",
          "Mascot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": 'Toggling Tako Maskot Animations do Uložit Battery',
    "summary": 'pokud vy upřednostňovat a static interface bez maskot pohyb v menus, turn Tako animations off v one klepněte.',
    "steps": [
      {
        "title": 'Otevřen Nastavení > Zobrazit & App',
        "description": 'Otevřen Nastavení a jít do Zobrazit & App.',
        "keywords": [
          "Mascot Animation",
          "Save Battery"
        ]
      },
      {
        "title": 'Toggle Maskot Animations',
        "description": 'Přepnout Maskot Animations na nebo off kdykoli according do váš visual preference.',
        "keywords": [
          "Animation Toggle",
          "Display Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": 'Používání Domů Category Chips do Přepnout Topics Quickly',
    "summary": ' category bar v nahoře z Domů lets vy filtr váš feed into Anime MV, Hraní, Hudba Covers, nebo Vlogs instantly.',
    "steps": [
      {
        "title": 'Scroll Category Bar v Nahoře z Domů',
        "description": 'Na Domů, swipe horizontally napříč chips líbí se Vše, Anime MV, Hraní, Hudba Covers, a Tutorials.',
        "keywords": [
          "Category Chips",
          "Home Feed"
        ]
      },
      {
        "title": 'Klepněte Váš Desired Category',
        "description": ' video feed updates vpravo away; klepněte Vše do return do váš blended Domů feed.',
        "keywords": [
          "Home Filter",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": 'Hiding Unwanted Videa S ne Interested',
    "summary": 'Říct Domů recommendations kdy vy dislike a suggested topic so future suggestions become sharper.',
    "steps": [
      {
        "title": 'Klepněte Three Dots na a Domů video karta',
        "description": 'Otevřen three-dot nabídka na any video karta vy chtít do odebrat z Domů.',
        "keywords": [
          "Not Interested",
          "Home Feed"
        ]
      },
      {
        "title": 'Vyberte ne Interested a Volitelné Reason',
        "description": ' video disappears okamžitě a vy může provide zpětná vazba líbí se Již watched nebo ne můj interest.',
        "keywords": [
          "Recommendation Reason",
          "Tune Feed"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": 'Stopping Recommendations Z a Specific Kanál',
    "summary": 'pokud an unfollowed kanál keeps appearing v váš suggestions, ztlumit jeho recommendations easily.',
    "steps": [
      {
        "title": 'Otevřen Three Dots na Any video Z do Kanál',
        "description": 'Klepněte three-dot ikona na karta v Domů nebo Dále.',
        "keywords": [
          "Do Not Recommend",
          "Mute Channel"
        ]
      },
      {
        "title": 'Vyberte Don’t Recommend Kanál',
        "description": 'Videa z do kanál zastavit appearing v Domů suggestions unless vy hledat pro je.',
        "keywords": [
          "Clean Feed",
          "Preferences"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": 'Jak KuroTube Domů Recommendations Work a Jak do Obnovit Je',
    "summary": 'Learn co signals shape váš Domů feed a jak do obnovit váš recommendation profil z scratch.',
    "steps": [
      {
        "title": 'Understand Key Recommendation Signals',
        "description": 'Suggestions reflect Historie sledování, odebíráno channels, sledovat completion ohodnotit, a Oblíbená videa.',
        "keywords": [
          "Home Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": 'Obnovit Recommendations od Clearing Historie',
        "description": 'Otevřen Nastavení > Soukromí & data a vymazat Sledovat & Hledat Historie do začít fresh.',
        "keywords": [
          "Reset Algorithm",
          "Refresh Feed"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": 'Enabling a Customizing OLED Tmavý Motiv (#00040C)',
    "summary": 'KuroTube features a deep OLED tmavý motiv s cyan accents (#2596být) pro comfortable night viewing a AMOLED power savings.',
    "steps": [
      {
        "title": 'Otevřen Motiv v Zobrazit Nastavení',
        "description": 'Přejdi do Nastavení > Zobrazení a aplikace > Motiv aplikace.',
        "keywords": [
          "OLED Dark Theme",
          "AMOLED"
        ]
      },
      {
        "title": 'Vyberte Tmavý, Světlý, nebo Sledovat System',
        "description": 'Vyberte Tmavý režim pro ultra-deep #00040C OLED contrast na compatible screens.',
        "keywords": [
          "Dark Mode",
          "Comfortable Contrast"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": 'Používání KuroTube S Android TalkBack Screen Reader',
    "summary": 'Vše navigace items, action ikony, a video karty include descriptive popisky pro Android screen-reader uživatelé.',
    "steps": [
      {
        "title": 'Povolit TalkBack v Android Accessibility Nastavení',
        "description": 'Zapnout Android’s screen reader v váš zařízení system accessibility nastavení.',
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": 'Swipe Vlevo nebo Vpravo do Navigate Interactive ovládací prvky',
        "description": 'TalkBack announces video titles, durations, kanál names, a přehrávač control functions.',
        "keywords": [
          "Screen Reader",
          "Spoken Navigation"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": 'Adjusting System & V-App písmo měřítko pro Easier Reading',
    "summary": 'KuroTube respects system písmo scaling a provides dedicated titulky sizing pro effortless readability.',
    "steps": [
      {
        "title": 'Adjust písmo Velikost v zařízení Zobrazit Nastavení',
        "description": 'Otevřen Android Nastavení > Zobrazit > písmo Velikost & Style do měřítko UI text.',
        "keywords": [
          "Font Scale",
          "Readability"
        ]
      },
      {
        "title": 'měřítko přehrávač Titulky Independently',
        "description": 'Uvnitř přehrávač, klepněte Gear > Titulky > písmo Velikost do resize titulky separately.',
        "keywords": [
          "Subtitle Size",
          "Large Text"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": 'Přehrává se Obálka Songs & Anime OSTs S Hudba režim',
    "summary": 'Hudba & Obálka videa carry a note odznak a podpora continuous seznam videí a background listening.',
    "steps": [
      {
        "title": 'Vyberte Hudba / Obálka & Remix na Domů',
        "description": 'Klepněte Obálka & Remix chip v nahoře z Domů nebo hledat pro váš oblíbené anisong.',
        "keywords": [
          "Music Mode",
          "Cover & Remix"
        ]
      },
      {
        "title": 'Povolit Background Přehrát nebo Loop',
        "description": 'Fronta hudba videa sequentially nebo Zapnout background zvuk do poslouchat while používání other apps.',
        "keywords": [
          "Anisong",
          "Music Playlist"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": 'Discovering nový Anime Releases via Doporučené & Trendy',
    "summary": 'udržet nahoru s fresh sakuga cuts, týdně nahoře AMVs, a trendy discussions napříč komunita.',
    "steps": [
      {
        "title": 'Zkontrolovat Doporučené Videa v Nahoře z Domů',
        "description": 'Otevřen Domů do procházet Doporučené Videa curated od visual kvalita a rising engagement.',
        "keywords": [
          "Featured Videos",
          "Trending Anime"
        ]
      },
      {
        "title": 'Prozkoumat Category Trends',
        "description": 'Použít category chips do zkontrolovat trendy picks napříč Hudba, Hraní, a Anime MV.',
        "keywords": [
          "Trending Charts",
          "Explore"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": 'Používání Adaptive navigace Layouts na Tablets a Foldables',
    "summary": 'Na wide screens, tablets, a foldables, KuroTube automatically adapts dole navigace into a side navigace Rail.',
    "steps": [
      {
        "title": 'Rotate Tablet nebo Unfold Váš Foldable zařízení',
        "description": 'Jednou screen width crosses tablet breakpoint, primary navigace moves cleanly do vlevo okraj.',
        "keywords": [
          "Tablet Layout",
          "Foldable"
        ]
      },
      {
        "title": 'Collapse nebo Expand Sidebar do Fit',
        "description": 'Klepněte nahoře-vlevo nabídka ikona do expand sidebar popisky nebo compact je do ikony.',
        "keywords": [
          "Compact Sidebar",
          "Large Screen"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": 'Configuring obsah Jazyk a Regional Recommendation Preferences',
    "summary": 'Adjust váš obsah region kdy vy chtít trendy feeds tailored do Indonesia, Japan, nebo Global tvůrci.',
    "steps": [
      {
        "title": 'Otevřen Nastavení > Zobrazit & App',
        "description": 'Scroll do Místo & obsah Jazyk uvnitř Zobrazit & App nastavení.',
        "keywords": [
          "Content Region",
          "Japanese Creators"
        ]
      },
      {
        "title": 'Vyberte Váš Preferred Trendy Region',
        "description": 'Vybrat Indonesia, Japan, nebo Global so váš Domů feed reflects váš chosen region.',
        "keywords": [
          "Indonesia",
          "Global"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": 'Používání Fast Hledat Suggestions a Popular klíčová slova',
    "summary": 'jako vy typ just a word nebo two, autocomplete suggests matching anime seriál a trendy topics.',
    "steps": [
      {
        "title": 'Začít Typing v KuroTube Hledat Bar',
        "description": 'Typ first few letters z an anime název před hitting Hledat.',
        "keywords": [
          "Search Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": 'Klepněte a Suggestion nebo Použít Refine Arrow',
        "description": 'Klepněte any suggestion do hledat vpravo away, nebo klepněte arrow ikona do refine do further.',
        "keywords": [
          "Refine Query",
          "Fast Search"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": 'Disabling Hledat Suggestions Based na Past Historie',
    "summary": 'udržet váš hledat bar clean na shared screens od pausing past keyword historie úložiště.',
    "steps": [
      {
        "title": 'Jít do Nastavení > Soukromí & data',
        "description": 'Otevřen Soukromí & data a scroll do Hledat Historie nastavení.',
        "keywords": [
          "Pozastavit historii vyhledávání",
          "Clean Search Bar"
        ]
      },
      {
        "title": 'Povolit Pozastavit Hledat Historie',
        "description": 'Zapnout Pozastavit Hledat Historie so future queries jsou ne uloženo jako suggestions.',
        "keywords": [
          "Search Privacy",
          "Pause"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": 'Enabling Distraction-Zdarma Focus režim na Sledovat Stránka',
    "summary": 'Skrýt side recommendations a komentáře temporarily while immersing yourself v dramatic epizody.',
    "steps": [
      {
        "title": 'Vyberte Theater režim nebo Celá obrazovka v přehrávač',
        "description": 'Klepněte Theater režim do spotlight wide video viewport.',
        "keywords": [
          "Focus Mode",
          "Distraction-Free"
        ]
      },
      {
        "title": 'Toggle Off Danmaku Temporarily pokud Needed',
        "description": 'Klepněte Danmaku toggle do vymazat floating text během key emotional scenes.',
        "keywords": [
          "Hide Danmaku",
          "Cinematic Mode"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": 'Understanding Ověřeno Odznaky a Hudba Popisky na video Karty',
    "summary": 'Learn co ověřeno checkmarks, hudba-note odznaky, a 60FPS/Živě štítky mean napříč video karty.',
    "steps": [
      {
        "title": 'Identify Modrý Checkmarks a Hudba Note Odznaky',
        "description": 'A modrý checkmark marks an oficiální ověřeno kanál, while a hudba note marks oficiální artist releases.',
        "keywords": [
          "Verified Badge",
          "Music Label"
        ]
      },
      {
        "title": 'Zkontrolovat rozlišení a Délka Odznaky na Thumbnails',
        "description": ' dole-vpravo miniatura roh shows celkem délka, nebo red Živě kdy streaming živě.',
        "keywords": [
          "LIVE Badge",
          "Video Duration"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": 'Používání Long-Press Quick Actions na video Karty',
    "summary": 'Uložit do Přehrát později nebo kopírovat odkazy faster od pressing a holding any video karta na Domů.',
    "steps": [
      {
        "title": 'Press a Hold Any video karta pro 1 Sekunda',
        "description": 'Na Domů nebo hledat feeds, press a hold název nebo miniatura.',
        "keywords": [
          "Long Press",
          "Context Menu"
        ]
      },
      {
        "title": 'Vyberte a Quick Action Z nabídka',
        "description": 'Vybrat Uložit do Přehrát později, Přidat do Fronta, Uložit do Seznam videí, nebo Sdílet.',
        "keywords": [
          "Quick Actions",
          "Queue"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": 'Reporting Inappropriate Výsledky vyhledávání nebo Autocomplete Predictions',
    "summary": 'Nápověda udržet hledat clean od reporting misleading nebo policy-violating autocomplete predictions.',
    "steps": [
      {
        "title": 'Long-Press Problematic Hledat Suggestion',
        "description": 'Uvnitř autocomplete suggestions, press a hold inappropriate prediction row.',
        "keywords": [
          "Report Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": 'Vyberte Nahlásit Hledat Prediction',
        "description": 'Vybrat a nahlásit reason a submit so náš hledat kvalita tým může review a filtr do.',
        "keywords": [
          "Search Quality",
          "Filter Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": 'Troubleshooting video Načítání, Stuttering, nebo Slow Přehrávání',
    "summary": 'Stuttering nebo načítání je obvykle caused od fluctuating síť bandwidth, accumulated app cache, nebo a video rozlišení do exceeds váš připojení rychlost.',
    "notes": 'pokud načítání persists napříč vše videa, zkontrolovat whether váš zařízení Battery Saver režim je throttling GPU performance.',
    "steps": [
      {
        "title": 'Zkontrolovat síť Signal Stability',
        "description": 'Ensure váš Wi-Fi nebo 4G/5G signal je steady. Vy může test od opening another stránka do potvrdit aktivní data availability.',
        "keywords": [
          "Network Stability",
          "Wi-Fi",
          "4G/5G Signal"
        ]
      },
      {
        "title": 'Temporarily Lower video rozlišení',
        "description": 'Klepněte Gear ikona na přehrávač a krok dolů rozlišení z 1080p 60FPS do 720p nebo 480p do lighten data načítání.',
        "keywords": [
          "Gear Icon",
          "720p Resolution",
          "480p Resolution"
        ]
      },
      {
        "title": 'Znovu načíst přehrávač Session',
        "description": 'Pull dolů na screen do obnovit stránka, nebo zavřít přehrávač a reopen video.',
        "keywords": [
          "Refresh Page",
          "Reload"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": 'Fixing Missing Sound nebo Out-z-synchronizovat zvuk a video',
    "summary": 'Silent přehrávání nebo zvuk lagging a few sekundy behind character lip-synchronizovat může být resolved s a few quick zvuk calibration kroky.',
    "notes": 'KuroTube\'s opening sequence uses high-definition stereo zvuk directly integrated s váš zařízení zvuk hardware.',
    "steps": [
      {
        "title": 'Zkontrolovat Physical Media Hlasitost Úroveň',
        "description": 'Press váš phone\'s physical Hlasitost Nahoru tlačítko. Ensure media slider je nad 50% a ne ztlumeno nebo silenced od Dělat ne Disturb.',
        "keywords": [
          "Volume Up",
          "Media Slider",
          "Silent Mode"
        ]
      },
      {
        "title": 'Zkontrolovat Bluetooth zvuk zařízení Připojení',
        "description": 'pokud používání wireless earbuds nebo speakers, vytvořit sure a low-latency codec (AAC/aptX) je Povoleno do minimize Bluetooth zvuk lag.',
        "keywords": [
          "Bluetooth Earphones",
          "Low Latency",
          "AAC Codec"
        ]
      },
      {
        "title": 'Resync video přehrávač',
        "description": 'Rewind 5 sekundy od dvojitý-tapping vlevo side z screen do re-align zvuk a video decoders.',
        "keywords": [
          "Rewind 5 Seconds",
          "Audio Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": 'Jak vymazat mezipaměť aplikace a aktualizovat verzi KuroTube',
    "summary": 'Periodically clearing temporary cache soubory keeps KuroTube lightweight, snappy, a zdarma z interface glitches.',
    "notes": 'Clearing cache nikdy deletes váš účet nebo Přehrát později fronta.',
    "steps": [
      {
        "title": 'Otevřen KuroTube Nastavení',
        "description": 'Otevřen Nastavení z application navigace sidebar.',
        "keywords": [
          "Settings",
          "App Cache"
        ]
      },
      {
        "title": 'Vyberte Vymazat Cache možnost',
        "description": 'Scroll do Úložiště & data a klepněte Vymazat App Cache. Temporary soubory a thumbnails jsou removed bez deleting váš offline downloads.',
        "keywords": [
          "Clear Cache",
          "Storage & Data",
          "Temporary Files"
        ]
      },
      {
        "title": 'Zkontrolovat pro Nejnovější Version Updates',
        "description": 'Pod O aplikaci KuroTube, klepněte Zkontrolovat pro Updates do ověřit vy jsou running nejnovější bug fixes a 60FPS stability improvements.',
        "keywords": [
          "About KuroTube",
          "Check Updates",
          "60FPS Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": 'Fixing Black video Screen While zvuk Keeps Přehrává se',
    "summary": 'A black picture s working zvuk je typically caused od a hardware video decoder initialization hiccup nebo a PiP window transition.',
    "steps": [
      {
        "title": 'Přepnout rozlišení One krok do Obnovit Decoder',
        "description": 'Klepněte Gear Ikona > video Kvalita, vyberte a different rozlišení (e.g., 1080p do 720p), then přepnout zpět.',
        "keywords": [
          "Black Screen",
          "Decoder Reset"
        ]
      },
      {
        "title": 'Aktualizovat Android System WebView a Restartovat App',
        "description": 'Ensure Android System WebView je nahoru do datum, then swipe KuroTube uzavřen z Recent Apps a relaunch.',
        "keywords": [
          "System WebView",
          "Restart App"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": 'Handling Neočekávaná App Crashes (Force Zavřít)',
    "summary": 'Prevent sudden crashes od freeing nahoru background RAM a clearing corrupted WebView cache soubory.',
    "steps": [
      {
        "title": 'Zavřít Heavy Background Apps',
        "description": 'Leave adequate zdarma RAM a v least 1 GB z zdarma internal úložiště před přehrává se 4K 60FPS streams.',
        "keywords": [
          "Force Close",
          "Device RAM"
        ]
      },
      {
        "title": 'Vymazat App Cache v Android Nastavení',
        "description": 'Jít do zařízení Nastavení > Apps > KuroTube > Úložiště > Vymazat Cache (avoid Vymazat data pokud vy mít offline downloads).',
        "keywords": [
          "Android Clear Cache",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": 'Fixing Celá obrazovka ne Rotating Automatically do Landscape',
    "summary": 'pokud pressing celá obrazovka nebo tilting váš telefon fails do přepnout orientation, zkontrolovat váš Android system rotation lock.',
    "steps": [
      {
        "title": 'Zkontrolovat Automaticky-Rotate Toggle v Android Quick Nastavení',
        "description": 'Swipe dolů váš status bar a ověřit do Automaticky-Rotate je turned na.',
        "keywords": [
          "Auto-Rotate",
          "Fullscreen"
        ]
      },
      {
        "title": 'Klepněte Celá obrazovka Frame Ikona Manually',
        "description": 'Klepněte roh-brackets celá obrazovka ikona v dole-vpravo přehrávač roh do force landscape bez relying na gyroscope.',
        "keywords": [
          "Landscape Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": 'Syncing Physical Telefon Hlasitost Buttons s KuroTube přehrávač Slider',
    "summary": 'KuroTube integrates hardware AudioManager events so pressing váš phone\'s side hlasitost keys stays v synchronizovat s v-přehrávač hlasitost bar.',
    "steps": [
      {
        "title": 'Ensure Hlasitost Keys Control Media Stream',
        "description": 'Uvnitř KuroTube přehrávač, Hlasitost Nahoru/Dolů keys automatically control Android media zvuk stream.',
        "keywords": [
          "Physical Volume",
          "Media Stream"
        ]
      },
      {
        "title": 'Zkontrolovat Dělat ne Disturb nebo Safe Hlasitost Limits',
        "description": 'pokud hlasitost stops increasing past 70%, zkontrolovat pro Android\'s Safe Headphone Hlasitost Limit upozornění výzva.',
        "keywords": [
          "Volume Limit",
          "Sync"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": 'Handling Stalled nebo Slow App Opening Intro Animace',
    "summary": ' KuropeningH/KuropeningV launch intro adapts automatically do screen orientation s a 7.5-sekunda safety timeout.',
    "steps": [
      {
        "title": 'Wait pro Automatic Transition do Domů',
        "description": 'pokud CPU load je high v startup, app automatically skips past intro po a few sekundy into Domů.',
        "keywords": [
          "App Intro",
          "Home Transition"
        ]
      },
      {
        "title": 'udržet zařízení Orientation Steady pro First 3 Sekundy',
        "description": 'Avoid rotating váš zařízení repeatedly během opening animace so native přehrávač dělá ne znovu načíst asset.',
        "keywords": [
          "Initial Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": 'Resolving video Uploads Stuck v a Certain Percentage',
    "summary": 'Pokračovat large video uploads interrupted od síť switches nebo zařízení spánek režim.',
    "steps": [
      {
        "title": 'Temporarily udržet Screen Na / Unrestrict Battery While Nahrávání',
        "description": 'udržet screen aktivní nebo exempt KuroTube z background battery throttling kdy nahrávání soubory nad 1 GB.',
        "keywords": [
          "Upload Stuck",
          "Battery"
        ]
      },
      {
        "title": 'Pokračovat z Studio pro tvůrce Drafts',
        "description": 'Re-vyberte same video soubor v Studio; uploads automatically pokračovat z last dokončeno chunk kdy supported.',
        "keywords": [
          "Resume Upload",
          "Studio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": 'Fixing Thumbnails a Kanál Avatars Failing do Load na Domů',
    "summary": 'Fix gray placeholder boxes nebo broken obrázek ikony od checking DNS filters a refreshing obrázek cache.',
    "steps": [
      {
        "title": 'Zkontrolovat Whether Soukromé DNS nebo Reklama-Blockers Blokovat Assets',
        "description": 'Aggressive DNS rules může blokovat external obrázek CDNs. Zkusit temporarily switching off vlastní Soukromé DNS.',
        "keywords": [
          "Missing Thumbnails",
          "Private DNS"
        ]
      },
      {
        "title": 'Pull Dolů Domů Screen do Znovu načíst',
        "description": 'Pull do obnovit nebo vymazat obrázek cache pod Nastavení > Úložiště & data.',
        "keywords": [
          "Pull to Refresh",
          "Image Cache"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": 'Reducing Battery Drain While sledování 60FPS Anime',
    "summary": '60FPS a 4K decoding demand higher GPU throughput; sledovat tyto tips do preserve battery během long viewing sessions.',
    "steps": [
      {
        "title": 'Použít 720p nebo Standard 1080p Pod 25% Battery',
        "description": 'Stepping dolů z 4K do 1080p nebo 720p cuts hardware video decoding power usage substantially.',
        "keywords": [
          "Save Battery",
          "60FPS"
        ]
      },
      {
        "title": 'Použít OLED Tmavý Motiv a Moderate Brightness',
        "description": ' #00040C tmavý motiv turns off black OLED pixels a keeps váš telefon running cooler.',
        "keywords": [
          "OLED Display",
          "Device Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": 'Preventing Telefon Overheating Během Živě Streams nebo 4K Přehrávání',
    "summary": 'Prevent thermal throttling a frame drops caused od zařízení heat buildup během extended viewing sessions.',
    "steps": [
      {
        "title": 'Odebrat Thick Cases a Avoid Fast Charging While sledování',
        "description": 'Fast charging simultaneously s 60FPS streaming dramatically increases battery heat.',
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": 'Vypnout Ambient režim a krok Dolů do 720p60',
        "description": 'Dát váš telefon a 5-minuta cooldown nebo reduce GPU workload od disabling extra visual shaders.',
        "keywords": [
          "Reduce GPU Load",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": 'Fixing Bluetooth zvuk zpoždění na TWS Earbuds a Headphones',
    "summary": 'pokud zvuk lags a fraction z a sekunda behind video na wireless headphones, povolit low-latency režim na váš zvuk gear.',
    "steps": [
      {
        "title": 'Zapnout Game / Low Latency režim v Váš Earbuds App',
        "description": 'Most modern TWS earbuds include a Game režim do drops Bluetooth latency z ~250ms do pod 60ms.',
        "keywords": [
          "Bluetooth TWS",
          "Game Mode"
        ]
      },
      {
        "title": 'Přepnout zvuk Codec v Android Nastavení pokud Needed',
        "description": 'Použít AAC nebo aptX Adaptive codecs kde supported a reduce 2.4GHz wireless interference.',
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": 'Adjusting Zobrazit Fit pro Notches, Punch-Holes & okraj-do-okraj Screens',
    "summary": 'KuroTube fully supports Android okraj-do-okraj insets so status bars a navigace gestures nikdy obscure interactive ovládací prvky.',
    "steps": [
      {
        "title": 'Použít Native 16:9 Fit pokud a Camera Cutout Covers Titulky',
        "description": 'Pinch inward během celá obrazovka přehrávání do return video uvnitř safe margins away z front camera cutout.',
        "keywords": [
          "Camera Cutout",
          "Edge-to-Edge"
        ]
      },
      {
        "title": 'Zkontrolovat Android Celá obrazovka App Cutout nastavení',
        "description": 'Pod Android Nastavení > Zobrazit > Camera Cutout / Celá obrazovka Apps, ensure KuroTube je sada do Automaticky.',
        "keywords": [
          "Punch-Hole",
          "Status Bar"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": 'Používání KuroTube v Split-Screen a Multi-Window režim',
    "summary": 'Sledovat anime v nahoře half z váš screen while taking poznámky nebo replying do messages v dole half na Android.',
    "steps": [
      {
        "title": 'Otevřen Recent Apps a Klepněte KuroTube App Ikona',
        "description": 'Klepněte KuroTube ikona nad jeho náhled karta v Android Recent Apps switcher.',
        "keywords": [
          "Split Screen",
          "Multi-Window"
        ]
      },
      {
        "title": 'Vyberte Split Screen a Vybrat a Sekunda App',
        "description": 'KuroTube\'s responsive UI automatically adapts do narrow container dimensions.',
        "keywords": [
          "Responsive Layout",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": 'Fixing Virtual Keyboard Covering Komentář nebo Danmaku Input Fields',
    "summary": 'pokud na-screen keyboard obscures komentář input box while typing, adjust scroll focus nebo přepnout orientation temporarily.',
    "steps": [
      {
        "title": 'Scroll Komentář zásuvka Nahoru Slightly Před Typing',
        "description": 'Klepněte komentář box so viewport scrolls input cleanly nad soft keyboard.',
        "keywords": [
          "Soft Keyboard",
          "Comment Box"
        ]
      },
      {
        "title": 'Použít Portrait režim pro Long Komentáře',
        "description": 'Hold telefon vertically kdy composing longer odpovědi pro maximum reading space nad keyboard.',
        "keywords": [
          "Portrait Mode",
          "Typing"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": 'Troubleshooting přehrávač Chyba Messages nebo Unsupported Format Warnings',
    "summary": 'Resolve přehrávání errors caused od vypršel media stream tokeny nebo sudden připojení drops.',
    "steps": [
      {
        "title": 'Klepněte Opakovat na přehrávač Chyba Overlay',
        "description": 'Klepněte Znovu načíst v střed z přehrávač do request a fresh, valid stream URL.',
        "keywords": [
          "Player Error",
          "Reload"
        ]
      },
      {
        "title": 'Zkontrolovat Váš Android System Datum & Čas',
        "description": 'An out-z-synchronizovat zařízení clock může cause HTTPS streaming certificate checks do neprospěl(a).',
        "keywords": [
          "Automatic Time",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": 'Fixing Delayed Push oznámení pro nový Uploads',
    "summary": 'Ensure Android battery optimization je ne putting KuroTube\'s background notification listener do spánek.',
    "steps": [
      {
        "title": 'Sada KuroTube Battery Usage do Unrestricted',
        "description": 'Otevřen zařízení Nastavení > Apps > KuroTube > Battery a vyberte Unrestricted.',
        "keywords": [
          "Delayed Notifications",
          "Unrestricted Battery"
        ]
      },
      {
        "title": 'Povolit Background data Usage',
        "description": 'Ověřit system data Saver je ne blocking background síť data pro KuroTube.',
        "keywords": [
          "Background Data",
          "Push Notification"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": 'Checking VPN, Proxy, a Soukromé DNS Compatibility While Streaming',
    "summary": 'Distant VPN tunnels může bottleneck 60FPS streaming throughput nebo trigger extra zabezpečení challenges.',
    "steps": [
      {
        "title": 'Pozastavit VPN Temporarily Během Heavy Načítání',
        "description": 'Connect directly through váš místní ISP do reach nearest low-latency CDN okraj server.',
        "keywords": [
          "VPN",
          "Nearest CDN"
        ]
      },
      {
        "title": 'Použít Split Tunneling pokud VPN Je Povinné',
        "description": 'Bypass KuroTube v váš VPN app\'s Split Tunneling list so video streams run v full rychlost.',
        "keywords": [
          "Split Tunneling",
          "Full Speed"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": 'Fixing Visual Glitches nebo UI Stutter na Older GPUs',
    "summary": 'Optimize scrolling a animace smoothness na budget nebo older Android hardware.',
    "steps": [
      {
        "title": 'Vypnout Maskot Animations a Reduce pohyb',
        "description": 'Otevřen Nastavení > Vzhled & App a zakázat Tako Maskot Animations / Reduce pohyb do ease UI rendering.',
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": 'Aktualizovat Android System WebView z Přehrát Store',
        "description": 'Updating WebView installs nejnovější Chromium hardware acceleration fixes.',
        "keywords": [
          "Update WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": 'Recovering App pokud a Blank Screen Appears na navigace',
    "summary": 'Použít built-v Znovu načíst tlačítko nebo Chyba Boundary recovery whenever a stránka module fails do load.',
    "steps": [
      {
        "title": 'Klepněte Znovu načíst na Recovery Overlay',
        "description": 'Každý zobrazit je protected od an ErrorBoundary offering Opakovat a Zpět na domovskou stránku recovery actions.',
        "keywords": [
          "Blank Screen",
          "ErrorBoundary"
        ]
      },
      {
        "title": 'Zavřít App z Recent Apps a Relaunch',
        "description": 'Closing a reopening spawns a fresh WebView renderer process.',
        "keywords": [
          "Fresh Renderer",
          "Recent Apps"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": 'Minimum Android OS Requirements a zařízení Specifications',
    "summary": 'Zkontrolovat do váš telefon nebo tablet meets baseline requirements pro smooth 60FPS přehrávání, Voice Hledat, a KuroShorts.',
    "steps": [
      {
        "title": 'Ověřit Minimum Android Version (Android 7.0 / API 24)',
        "description": 'KuroTube supports Android 7.0 Nougat a newer, s peak performance na Android 10 through Android 16.',
        "keywords": [
          "Android 7.0",
          "API 24"
        ]
      },
      {
        "title": 'Ensure Adequate RAM a Zdarma Úložiště',
        "description": 'V least 3 GB z RAM a 500 MB z zdarma úložiště jsou recommended pro caching a offline downloads.',
        "keywords": [
          "3 GB RAM",
          "Minimum Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": 'Troubleshooting Screenshot Attachment Uploads v Nápověda Střed',
    "summary": 'pokud a screenshot fails do attach na Kontaktujte nás formulář, ověřit obrázek format a 5 MB soubor velikost limit.',
    "steps": [
      {
        "title": 'Použít PNG, JPG, nebo WebP Obrázek Formats',
        "description": 'Avoid selecting RAW camera soubory nebo PDFs v Nápověda Střed screenshot picker.',
        "keywords": [
          "Screenshot Attachment",
          "5MB Limit"
        ]
      },
      {
        "title": 'Resize nebo Crop Obrázky Larger Than 5 MB',
        "description": 'Standard telefon screenshots jsou typically 300 KB–2 MB; crop do relevant area pokud oversized.',
        "keywords": [
          "Compress Image",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": 'Používání Android Zpět tlačítko do Dismiss Modals a Drawers',
    "summary": 'Pressing Android Zpět tlačítko nebo okraj gesture cleanly exits celá obrazovka režim, closes otevřen drawers, nebo navigates Zpět na domovskou stránku.',
    "steps": [
      {
        "title": 'Press Zpět Jednou do Exit Celá obrazovka video',
        "description": 'While sledování v landscape celá obrazovka, a zpět gesture exits smoothly zpět do standard sledovat stránka.',
        "keywords": [
          "Back Button",
          "Gesture Navigation"
        ]
      },
      {
        "title": 'Press Zpět do Return do Předchozí stránka',
        "description": 'V-app HashRouter navigace historie integrates seamlessly s Android\'s system Zpět handling.',
        "keywords": [
          "HashRouter",
          "Back Navigation"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": 'Including Dokončit Diagnostic Informace Kdy Contacting Podpora',
    "summary": 'Nápověda KuroTeam engineers resolve bugs faster od including váš app version, zařízení model, a reproduction kroky.',
    "steps": [
      {
        "title": 'Zkontrolovat App Version v Nastavení > O aplikaci',
        "description": 'Note KuroTube vybudovat number (e.g., v1.1.8+Stable.202611292200) a váš Android telefon model.',
        "keywords": [
          "Diagnostic Info",
          "App Version"
        ]
      },
      {
        "title": 'Submit Details v Kontaktujte nás formulář',
        "description": 'Describe kroky leading nahoru do chyba, exact chyba text zobrazeno, a attach a screenshot pokud K dispozici.',
        "keywords": [
          "Contact Us",
          "Bug Report"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": 'Recovering Corrupted místní Úložiště Database (IndexedDB)',
    "summary": 'pokud místní Historie sledování nebo host session data fails do uložit due do úložiště corruption, safely re-initialize místní database.',
    "steps": [
      {
        "title": 'synchronizovat nebo Note Important Items First',
        "description": 'Pokud jsi přihlášen(a) k účtu, tvá synchronizovaná data zůstanou bezpečně zachována.',
        "keywords": [
          "Corrupted IndexedDB",
          "Local Reset"
        ]
      },
      {
        "title": 'Run Cache & místní Session Cleanup v Nastavení',
        "description": 'Jít do Nastavení > Úložiště & data, vyberte Obnovit místní Cache, a relaunch app.',
        "keywords": [
          "Reset Database",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": 'Jak do Začít a Navigate KuroTube Domovská stránka',
    "summary": 'A quick guide do používání navigace bar, instant hledat, a Shorts, Subscriptions, a Knihovna tabs.',
    "steps": [
      {
        "title": 'Vyberte a obsah Zone na Domů',
        "description": 'Použít category tabs such jako Anime, Donghua, Hudba, nebo Hraní v nahoře z Domů do filtr feed v real čas.',
        "keywords": [
          "home",
          "navigation",
          "getting started",
          "zones"
        ]
      },
      {
        "title": 'Použít "?" Keyboard Shortcut',
        "description": 'Press otázka označit (?) key v any čas do Zobrazit vše přehrávač a navigace shortcuts.',
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": 'Installing KuroTube jako a Domů Screen App (PWA)',
    "summary": 'Install KuroTube do váš Android nebo desktop domů screen pro a celá obrazovka zkušenosti a offline downloads přístup.',
    "steps": [
      {
        "title": 'Jít do Nastavení -> Nápověda & Policy -> O aplikaci KuroTube',
        "description": 'Klepněte Install KuroTube App tlačítko nebo použít Install ikona v váš browser adresa bar.',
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
    "title": 'Managing Kanál Subscriptions a Nejnovější Feed Filters',
    "summary": 'Organize váš oblíbené channels, seřadit nejnovější uploads, a import/export OPML subscription lists.',
    "steps": [
      {
        "title": 'Otevřen Subscriptions nabídka',
        "description": 'Klepněte Subscriptions ikona v navigace do zobrazit nejnovější releases exclusively z channels vy sledovat.',
        "keywords": [
          "subscriptions",
          "subscribe",
          "feed"
        ]
      },
      {
        "title": 'OPML Portability',
        "description": 'Přejdi do Nastavení -> Pokročilé -> Úložiště a data pro export nebo import seznamů odběrů OPML.',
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
    "title": 'Subscribing do Veřejné Kanál RSS 2.0 a Atom 1.0 Feeds',
    "summary": 'Každý tvůrce kanál provides an oficiální RSS/Atom feed odkaz do automatically excludes soukromé a Vault videa.',
    "steps": [
      {
        "title": 'Kopírovat RSS Odkaz z Kanál Profil',
        "description": 'Otevřen a tvůrce kanál stránka a vyberte RSS / Atom Feed možnost do kopírovat do into an external feed reader.',
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": 'Reading Sledovat Čas Statistics Charts (Denně, Týdně, Měsíčně)',
    "summary": 'Track celkem minuty watched, denně averages, a category breakdowns via Nastavení -> Čas Management.',
    "steps": [
      {
        "title": 'Vyberte Den, Týden, nebo Měsíc Range',
        "description": 'Jít do Nastavení -> 2) Čas Management a klepněte Den, Týden, nebo Měsíc na Statistics Chart karta.',
        "keywords": [
          "watch time",
          "statistics",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": 'Enabling Bedtime Reminders, Break Alerts, a Denně Shorts Limits',
    "summary": 'Sada a bedtime připomenutí naplánovat (HH:MM), periodic break reminders, a a denně Shorts feed limit s unlock PIN.',
    "steps": [
      {
        "title": 'Configure Bedtime Hodiny a Break Interval',
        "description": 'Toggle na Bedtime připomenutí a vyberte začít/konec times. pokud Shorts limit je reached, unlock do s váš Parental Control PIN kdy Povoleno.',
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
    "title": 'Differences Mezi zařízení Master Toggle, Dělat ne Disturb (DND), a Zabezpečení účtu',
    "summary": ' Master Toggle manages zařízení OS notification permission, while Zabezpečení účtu Alerts remain aktivní even kdy DND je na.',
    "steps": [
      {
        "title": 'Otevřen Nastavení -> 3) Oznámení',
        "description": 'Klepněte nahoře row do manage OS permissions. Použít DND do silence regular oznámení bez blocking critical Zabezpečení účtu alerts.',
        "keywords": [
          "notifications",
          "dnd",
          "security",
          "permissions"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": 'Configuring Naplánováno Digests a Quiet Hodiny',
    "summary": 'Bundle denně nebo týdně kanál alerts into one smart digest a povolit automatic Quiet Hodiny.',
    "steps": [
      {
        "title": 'Povolit Naplánováno Digest & Kanál Rules',
        "description": 'Jít do Nastavení -> Oznámení -> Naplánováno Digest nebo configure Quiet Hodiny v Advanced Nastavení -> Oznámení.',
        "keywords": [
          "digest",
          "summary",
          "quiet hours"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": 'Controlling Kdo Může Komentář, Odpovědět, a Send Direct Messages',
    "summary": 'Restrict interactions do Everyone nebo Followed Uživatelé Only independently through Message Nastavení.',
    "steps": [
      {
        "title": 'Otevřen Anti-Harassment ovládací prvky Submenu',
        "description": 'Jít do Nastavení -> 4) Message Nastavení -> Anti-Harassment Alerts a configure each interaction skupina independently.',
        "keywords": [
          "anti-harassment",
          "comments",
          "dm",
          "block"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": 'Managing Blokováno klíčová slova a Účet Blocklists',
    "summary": 'Filtr spam phrases automatically, přidat vlastní blokováno words, nebo hledat a odblokovat accounts z váš seznam blokování.',
    "steps": [
      {
        "title": 'Manage klíčová slova & seznam blokování',
        "description": 'V Message Nastavení, otevřen Manage Výchozí seznam blokování klíčová slova do upravit filters nebo seznam blokování Management do odblokovat accounts.',
        "keywords": [
          "keywords",
          "spam",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": 'Enabling Accessibility přehrávač, AAA High Contrast, a AMOLED režim',
    "summary": 'přizpůsobit High Contrast themes, písmo scaling nahoru do 150%, 56px touch targets, a reduced pohyb.',
    "steps": [
      {
        "title": 'Povolit Accessibility přehrávač & Motiv Studio',
        "description": 'Jít do Nastavení -> 11) Accessibility nebo Advanced Nastavení -> Zobrazit & Motiv do přizpůsobit contrast, písmo měřítko, a pohyb režim.',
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
    "title": 'Používání zvuk Popis (Reklama), SDH Titulky, a Sign Jazyk Overlays',
    "summary": ' přehrávač supports background zvuk ducking kdy Reklama je aktivní, titulky scaling, a a sign jazyk overlay window.',
    "steps": [
      {
        "title": 'Configure Accessibility Track Preferences',
        "description": 'Jít do Nastavení -> Advanced -> Titulky & Accessibility Tracks do prioritize SDH, zvuk Popis, a titulky písmo velikost.',
        "keywords": [
          "audio description",
          "sdh",
          "sign language",
          "subtitles"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": 'Capturing video Frames, video Loops, a Obrázek Watermarks',
    "summary": 'Capture PNG/WebP frames nebo nahoru do 5-sekunda video loops s volitelné watermarks a quick sdílet podpora.',
    "steps": [
      {
        "title": 'Configure Watermarks & Quick Sdílet',
        "description": 'V Nastavení -> 5) Other Nastavení, vyberte váš Obrázek vodoznak position (Off, Střed, Dole Vpravo) před capturing frames v přehrávač.',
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
    "title": 'Adding Timestamp poznámky, X-Ray Karty, a Čas Capsules',
    "summary": 'Záložka key video moments s osobní poznámky, procházet character trivia via X-Ray, nebo naplánovat a Čas Capsule.',
    "steps": [
      {
        "title": 'Otevřen poznámky nebo X-Ray Tab na Sledovat Stránka',
        "description": 'While sledování a video, použít X-Ray & poznámky panel do uložit timestamps nebo inspect epizoda trivia.',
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
    "title": 'Learning Japanese & Anime Podmínky s Study režim',
    "summary": 'Zobrazit dual bilingual titulky, opakovat segments s A-B looping, a uložit nový vocabulary do váš study deck.',
    "steps": [
      {
        "title": 'Otevřen Study režim Stránka (/study)',
        "description": 'Vyberte a subtitled video a povolit dual subtitle zobrazit a sentence looping.',
        "keywords": [
          "study",
          "learning",
          "dual subtitles",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": 'Tracking Seriál Vydání Schedules a Joining Circle Communities',
    "summary": 'Zobrazit týdně epizoda vydání calendar a discuss nejnovější epizoda theories s fanoušek Circles.',
    "steps": [
      {
        "title": 'Otevřen Vydání Calendar & Circles Stránky',
        "description": 'Použít Vydání Calendar nabídka do povolit anime/seriál aktualizovat reminders a Circles stránka pro discussion rooms.',
        "keywords": [
          "calendar",
          "series",
          "circle",
          "community"
        ]
      }
    ]
  }
};

export const csCatalogs = {
  "costumeThemeLabels": {
    "all": 'Vše Themes',
    "classic": 'Classic & Iconic',
    "sports": 'Sport Arena',
    "professions": 'Professions',
    "fantasy": 'Fantasy & RPG',
    "scifi": 'Sci-Fi & Cyber',
    "matsuri": 'Japan Matsuri',
    "music": 'Hudba & Idol',
    "culinary": 'Culinary & Cafe',
    "cozy": 'Cozy & Animal',
    "adventure": 'Adventure & Seasonal'
  },
  "costumes": {
    "sailor_cap": {
      "name": 'Harbor Sailor Cap',
      "description": 'Crisp navy-white sailor cap s joyful sea-breeze výraz a kerchief.'
    },
    "sakura_bow": {
      "name": 'Sakura Festival Ribbon',
      "description": 'Festive pink ribbon s blushing idol gaze a blossom smile.'
    },
    "cyber_visor": {
      "name": 'Neon Cyber Visor',
      "description": 'Futuristic cyan AR visor s pixel-optic stare a cyber smirk.'
    },
    "oni_mask": {
      "name": 'Matsuri Kitsune Mask',
      "description": 'omezeny seasonal festival mask s mischievous grin a lantern prop.'
    },
    "crown_aurora": {
      "name": 'Sovereign Aurora Crown',
      "description": 'Golden crystal crown crafted pro oceán Sovereigns s regal serene eyes.'
    },
    "kuro_director": {
      "name": 'Kuro Studio Director',
      "description": 'Studio beret, clapperboard prop, a sharp creative director focus.'
    },
    "classic_gent": {
      "name": 'Dapper Gentleman Tako',
      "description": 'Shiny golden monocle, dapper mustache grin, a bow tie.'
    },
    "star_guardian": {
      "name": 'Starlight Guardian Kuro',
      "description": 'Celestial beret s glowing hvězdička glasses a magical wand.'
    },
    "hero_red_scarf": {
      "name": 'Justice Scarf Striker',
      "description": 'Bold crimson scarf billowing s fiery justice eyes.'
    },
    "football_striker": {
      "name": 'Striker Ace Footballer',
      "description": 'Fierce striker gaze, sweatband, jersey collar, a soccer ball ready pro kickoff!'
    },
    "football_keeper": {
      "name": 'Golden Glove Keeper',
      "description": 'Focused goalkeeper squint, keeper cap, a outstretched ball uložit.'
    },
    "football_referee": {
      "name": 'Shodují Referee Whistle',
      "description": 'Strict referee eyes s whistle blown a yellow/red karta ready.'
    },
    "basketball_mvp": {
      "name": 'Slam Dunk MVP',
      "description": 'Hyped buzzer-beater grin s court headband a spinning basketball.'
    },
    "tennis_ace": {
      "name": 'Grand Slam Tennis Ace',
      "description": 'Cool wink beneath a crisp sun visor while swinging a tennis racket.'
    },
    "badminton_smash": {
      "name": 'Shuttlecock Smash Pro',
      "description": 'Lightning-fast badminton focus s sweatdrop a feather shuttle racket.'
    },
    "baseball_batter": {
      "name": 'Domů Run Slugger',
      "description": 'Cheeky slugger wink s batting cap a wooden domů-run bat.'
    },
    "boxing_champ": {
      "name": 'Heavyweight Champ',
      "description": 'Fierce ring warrior eyes, band-aid grit, padded headgear & red boxing glove.'
    },
    "karate_blackbelt": {
      "name": 'Dojo Blackbelt Master',
      "description": 'Calm martial arts focus, white-red hachimaki, a championship gold medaile.'
    },
    "swimmer_splash": {
      "name": 'oceán Butterfly Swimmer',
      "description": 'Cheerful splash eyes behind tinted swim goggles a swim cap.'
    },
    "cyclist_aero": {
      "name": 'Tour Sprint Cyclist',
      "description": 'Aerodynamic cycling helmet, sleek sport visor, a energetic grin.'
    },
    "racer_f1": {
      "name": 'Apex Formula Racer',
      "description": 'Pro racing helmet s tinted visor a checkered victory označit!'
    },
    "surfer_wave": {
      "name": 'Tidal Wave Surfer',
      "description": 'Laid-zpět shades, tropical lei collar, a bright surfboard.'
    },
    "skater_street": {
      "name": 'Street Kickflip Skater',
      "description": 'Backwards skate cap, toothy grin, hoodie, a street skateboard.'
    },
    "archery_ranger": {
      "name": 'Precision Bow Archer',
      "description": 'Laser-sharp jednotlivý-eye aim s quiver collar a wooden bow.'
    },
    "gym_lifter": {
      "name": 'Iron Tentacle Lifter',
      "description": 'Sweating determined face lifting a heavy steel dumbbell!'
    },
    "fencer_duelist": {
      "name": 'Royal Fencing Duelist',
      "description": 'Aristocratic focused gaze s crisp fencing foil a victory stance.'
    },
    "master_chef": {
      "name": 'Five-Hvězdička Master Chef',
      "description": 'Happy rosy smile pod a tall white chef toque while whisking nahoru soup.'
    },
    "detective_noir": {
      "name": 'Mystery Clue Detective',
      "description": 'Inquisitive eyebrow, monocle stare, deerstalker hat, a magnifying glass.'
    },
    "astronaut_cosmos": {
      "name": 'Deep Space Astronaut',
      "description": 'Wide starry eyes uvnitř a gleaming space helmet holding a laser beacon.'
    },
    "doctor_care": {
      "name": 'Dr. Tako Medical Hero',
      "description": 'Kind reassuring smile s head-mirror reflector, stethoscope, a care kit.'
    },
    "firefighter_rescue": {
      "name": 'Blaze Rescue Firefighter',
      "description": 'Fearless firefighter stare pod yellow rescue helmet s water hose.'
    },
    "police_patrol": {
      "name": 'Harbor Patrol Officer',
      "description": 'Sharp patrol eyes behind cool aviators, peaked cap, a whistle.'
    },
    "pilot_sky": {
      "name": 'Sky Captain Aviator',
      "description": 'Dashing aviator goggles na flight cap s golden wing odznak a compass.'
    },
    "scholar_grad": {
      "name": 'Nahoře Honor Graduate',
      "description": 'Studious round glasses, mortarboard cap, crimson tie, a stacked books.'
    },
    "painter_atelier": {
      "name": 'Atelier Canvas Painter',
      "description": 'Dreamy artistic eyes, velvet beret, a colorful paintbrush.'
    },
    "engineer_mech": {
      "name": 'Mecha Pit Mechanic',
      "description": 'Oil-smudged grin s welding goggles, safety helmet, a wrench.'
    },
    "photo_journalist": {
      "name": 'Scoop Camera Reporter',
      "description": 'Alert camera-flash smile s press cap a DSLR camera ready.'
    },
    "plumber_tako": {
      "name": 'Pipe Fixer Craftsman',
      "description": 'Goofy cheerful grin s thick mustache a trusty plunger prop.'
    },
    "arcane_wizard": {
      "name": 'Arcane Hvězdička Wizard',
      "description": 'Glowing mystical eyes pod a starry pointed hat holding an arcane wand.'
    },
    "paladin_knight": {
      "name": 'Silver Crest Paladin',
      "description": 'Noble determined eyes behind steel helm crest s sword & shield.'
    },
    "viking_raider": {
      "name": 'Nordic Storm Viking',
      "description": 'Roaring fang grin beneath curved horned helmet a wooden battle shield.'
    },
    "celestial_angel": {
      "name": 'Seraphim Halo Angel',
      "description": 'Pure blissful eyes beneath a floating golden halo s healing glow.'
    },
    "imp_rascal": {
      "name": 'Crimson Cheeky Imp',
      "description": 'Playful sharp grin s cute crimson horns a glowing potion flask.'
    },
    "potion_witch": {
      "name": 'Midnight Brew Witch',
      "description": 'Sly cat-líbí se wink pod wide witch hat brewing bubbly elixirs.'
    },
    "alchemist_sage": {
      "name": 'Grand Tome Alchemist',
      "description": 'Curious spectacles scanning an otevřen ancient spellbook z glowing runes.'
    },
    "elven_oracle": {
      "name": 'Moonlight Elven Oracle',
      "description": 'Serene cosmic eyes framed od a golden circlet a floating crystal orb.'
    },
    "royal_jester": {
      "name": 'Carnival Court Jester',
      "description": 'Silly spiral-dizzy eyes, playful tongue blep, a twin-bell jester hat!'
    },
    "dragon_tamer": {
      "name": 'Ember Dragon Tamer',
      "description": 'Blazing dragon-slit eyes s fiery scarf a crystal flame orb.'
    },
    "unicorn_dreamer": {
      "name": 'Pastel Unicorn Dreamer',
      "description": 'Heart-sparkling eyes beneath a pearlescent unicorn horn a flower scarf.'
    },
    "pirate_corsair": {
      "name": 'Seven Seas Captain',
      "description": 'Daring pirate grin s tricorne hat, gold trim, a shiny treasure coin!'
    },
    "esports_pro": {
      "name": 'Esports Arena Champion',
      "description": 'Hyper-focused gamer eyes s RGB neon headset a wireless pro controller.'
    },
    "mecha_pilot": {
      "name": 'Gundam Frame Mecha Pilot',
      "description": 'Zero-G combat gaze wearing a V-fin mecha crest a tactical collar.'
    },
    "vr_metaverse": {
      "name": 'VR Metaverse Diver',
      "description": 'Sleek futuristic VR headset glowing neon pink s amazed otevřen mouth.'
    },
    "android_ai": {
      "name": 'Holo-Core Android Unit',
      "description": 'Digital pixel optics, twin cyber antennae, a floating holo tablet.'
    },
    "pixel_arcade": {
      "name": 'Retro 8-Bit Arcade Kid',
      "description": 'Cheeky pixel shades, cap, a retro console controller ready pro high skóre.'
    },
    "cyber_hacker": {
      "name": 'Neon Grid Netrunner',
      "description": 'Mysterious night-vision optics cracking firewalls na holographic deck.'
    },
    "galactic_ranger": {
      "name": 'Starfleet Laser Ranger',
      "description": 'Daring cosmic smirk, floating holo-halo, a plasma blaster!'
    },
    "alien_ufo": {
      "name": 'Cosmic UFO Návštěvník',
      "description": 'Giant sparkling alien curiosity eyes, glowing antennae, a space orb.'
    },
    "steampunk_inventor": {
      "name": 'Brass Gear Inventor',
      "description": 'Eccentric monocle-goggle inventor clutching a gleaming brass wrench.'
    },
    "cyber_idol_v2": {
      "name": 'Vocaloid Hologram Hvězdička',
      "description": 'Twin glowing neon cyber headphones s sparkling hvězdička idol gaze.'
    },
    "time_traveler": {
      "name": 'Chrono Portal Traveler',
      "description": 'Shocked spiral gaze sledování čas bend through a golden pocket compass.'
    },
    "shogun_kabuto": {
      "name": 'Crimson Kabuto Shogun',
      "description": 'Commanding samurai gaze pod golden crescent kabuto a katana.'
    },
    "shinobi_shadow": {
      "name": 'Midnight Shadow Ninja',
      "description": 'Sharp shinobi eyes beneath metal headband protector a spinning shuriken.'
    },
    "kitsune_shrine": {
      "name": 'Inari Shrine Fox',
      "description": 'Sly playful fox-slit eyes s white-red fox ears a lucky omikuji.'
    },
    "ronin_wandering": {
      "name": 'Wandering Straw Ronin',
      "description": 'Cool half-lidded stoic stare shaded od a wide bamboo kasa hat.'
    },
    "taiko_drummer": {
      "name": 'Matsuri Taiko Beat',
      "description": 'Bursting festival hype s twisted matsuri headband a twin drumsticks!'
    },
    "maiko_sakura": {
      "name": 'Kyoto Kanzashi Dancer',
      "description": 'Graceful kimono collar, floral kanzashi hairpins, a painted folding fanoušek.'
    },
    "onsen_relax": {
      "name": 'Hot Spring Onsen Towel',
      "description": 'Blissful steamed-out sleepy smile s folded white towel na head a matcha.'
    },
    "ramen_yatai": {
      "name": 'Yatai Ramen Master',
      "description": 'Mouthwatering starry gaze wearing an adorable ramen bowl crest & chopsticks!'
    },
    "daruma_luck": {
      "name": 'Golden Luck Daruma',
      "description": 'Fierce lucky-charm brows bringing dobře fortune s festival lantern.'
    },
    "tengu_wind": {
      "name": 'Mountain Tengu Spirit',
      "description": 'Mischievous mountain spirit s red oni mask charm a sacred wind fanoušek.'
    },
    "sushi_chef_edo": {
      "name": 'Edo Sushi Artisan',
      "description": 'Crisp twisted headband, kimono collar, a fresh salmon sushi platter!'
    },
    "idol_center": {
      "name": 'Stage Střed Hvězdička Idol',
      "description": 'Dazzling starlight eyes, sparkling tiara, ribbon, a glowing concert mic!'
    },
    "rock_shredder": {
      "name": 'Electric Rock Shredder',
      "description": 'Wild rockstar wink s hvězdička shades a blazing crimson electric guitar!'
    },
    "dj_club_spin": {
      "name": 'Neon Turntable DJ',
      "description": 'Groovy beat-dropping smile wearing studio DJ cans a holding vinyl disc.'
    },
    "symphony_maestro": {
      "name": 'Grand Orchestra Maestro',
      "description": 'Refined musical poise s conductor hat, bow tie, a baton wand.'
    },
    "violin_virtuoso": {
      "name": 'Moonlight Violinist',
      "description": 'Soulful uzavřen-eye výraz přehrává se a polished wooden violin.'
    },
    "jazz_trumpeter": {
      "name": 'Midnight Jazz Brass',
      "description": 'Smooth soulful groove s tmavý shades, beret, a golden trumpet!'
    },
    "fan_wotagei": {
      "name": 'Super fanoušek Lightstick',
      "description": 'Heart-eyes idol supporter cheering loudly s glowing dual-barva lightstick!'
    },
    "karaoke_diva": {
      "name": 'Pop Karaoke Superstar',
      "description": 'Singing heart out s heart-shaped glasses a wireless microphone!'
    },
    "lofi_chill": {
      "name": 'Lo-Fi Study Beats',
      "description": 'Drowsy peaceful vibe pod cozy headphones s steaming coffee mug.'
    },
    "drum_punk": {
      "name": 'Garage Punk Drummer',
      "description": 'Rebellious fang grin, band-aid cheek, spiked clip, a drumsticks.'
    },
    "boba_lover": {
      "name": 'Brown Sugar Boba fanoušek',
      "description": 'Cheeks puffed sipping pearl boba tea beneath an adorable boba cup hat!'
    },
    "french_baker": {
      "name": 'Parisian Croissant Baker',
      "description": 'Warm delighted smile, berry beret, apron, a crispy golden baguette!'
    },
    "cafe_barista": {
      "name": 'Latte Art Barista',
      "description": 'Charming café wink s green barista visor, apron, a latte mug.'
    },
    "patissier_sweet": {
      "name": 'Strawberry Cake Patissier',
      "description": 'Heart-filled eyes decorating sweet pastries s cream ribbon & whisk.'
    },
    "icecream_summer": {
      "name": 'Gelato Cone Scooper',
      "description": 'Refreshed happy blep licking a towering dvojitý-scoop ice cream cone!'
    },
    "pizza_party": {
      "name": 'Cheesy Pizza Night',
      "description": 'Excited cheesy grin holding a hot melted pepperoni pizza slice!'
    },
    "matcha_master": {
      "name": 'Ceremonial Matcha Host',
      "description": 'Calm tradiční hospitality serving frothy Uji matcha tea.'
    },
    "onigiri_picnic": {
      "name": 'Morning Picnic Onigiri',
      "description": 'Rushing morning toast-style cute mouth chomping a seaweed onigiri!'
    },
    "taiyaki_festival": {
      "name": 'Sweet Taiyaki Treat',
      "description": 'Drooling happy sparkle eyes holding a warm golden fish-shaped taiyaki.'
    },
    "takoyaki_grill": {
      "name": 'Osaka Takoyaki Flipper',
      "description": 'Proud sizzling chef squint s frying pan flipping hot chobotnice balls!'
    },
    "neko_black_cat": {
      "name": 'Midnight Neko Ears',
      "description": 'Mischievous cat-slit eyes, whiskers, bell collar, a yarn ball toy!'
    },
    "usagi_bunny": {
      "name": 'Fluffy Pastel Bunny',
      "description": 'Adorable floppy bunny ears, shy rosy blush, a strawberry ribbon.'
    },
    "panda_bamboo": {
      "name": 'Sleepy Bamboo Panda',
      "description": 'Drowsy adorable eyes uvnitř a round panda hoodie hugging a cozy pillow.'
    },
    "frog_rainy": {
      "name": 'Rainy Den Froggy',
      "description": 'Cheerful round frog hoodie keeping dry s a giant green leaf umbrella!'
    },
    "shiba_inu": {
      "name": 'Loyal Shiba Inu Hoodie',
      "description": 'Excited bouncy puppy eyes uvnitř a fluffy golden Shiba hoodie!'
    },
    "bear_honey": {
      "name": 'Warm Honey Teddy Bear',
      "description": 'Sweet teddy-bear hoodie, soft freckles, a a dripping jar z honey!'
    },
    "penguin_chilly": {
      "name": 'Polar Chilly Penguin',
      "description": 'Round cute penguin hood s winter scarf a squeaky yellow rubber duck!'
    },
    "dino_chomp": {
      "name": 'Little Chomp Dino',
      "description": 'Fierce yet cute toothy dino rawr uvnitř a spiked green dinosaur onesie!'
    },
    "bumble_bee": {
      "name": 'Buzzy Honey Bee',
      "description": 'Glowing curiosity eyes, twin bobble antennae, a sweet golden honey jar.'
    },
    "sleepy_pajama": {
      "name": 'Midnight Hvězdička Pajamas',
      "description": 'Cozy half-asleep smile s cloud spánek mask pushed nahoru & fluffy pillow!'
    },
    "sprout_chill": {
      "name": 'Peaceful Leaf Sprout',
      "description": 'Zen serene uzavřen smile s a fresh little green leaf sprout atop head.'
    },
    "arctic_parka": {
      "name": 'Arctic Explorer Parka',
      "description": 'Snow goggles na a fur-trimmed explorer hood holding brass binoculars.'
    },
    "safari_ranger": {
      "name": 'Jungle Safari Scout',
      "description": 'Curious scouting eyes pod pith helmet peeking through binoculars.'
    },
    "cowboy_sheriff": {
      "name": 'Wild West Sheriff Tako',
      "description": 'Sly squinting standoff stare s wide cowboy hat a golden hvězdička odznak!'
    },
    "deep_diver": {
      "name": 'Abyssal Scuba Diver',
      "description": 'Bubbly wide-eyed underwater wonder s scuba mask a treasure coin!'
    },
    "angler_fisher": {
      "name": 'Harbor Dock Angler',
      "description": 'Patient peaceful grin s straw sun hat a fishing rod cast do sea!'
    },
    "santa_holiday": {
      "name": 'Winter Santa Kuro',
      "description": 'Jolly rosy-cheeked Santa smile s fluffy beard-mustache & dárek box!'
    },
    "halloween_pumpkin": {
      "name": 'Spooky Pumpkin Lantern',
      "description": 'Playful spooky-cute jack-o-lantern grin carrying a trick-nebo-treat bucket!'
    },
    "spring_botanist": {
      "name": 'Spring Meadow Florist',
      "description": 'Gentle beaming smile pod braided flower crown holding fresh bouquet.'
    },
    "autumn_cozy": {
      "name": 'Autumn Maple Knit',
      "description": 'Warm snuggly wink v a knitted beanie clutching a steaming pumpkin latte!'
    },
    "mountaineer_peak": {
      "name": 'Summit Peak Climber',
      "description": 'Wind-kissed victory grin na high mountain summit s expedition compass.'
    },
    "campfire_camper": {
      "name": 'Starry Night Camper',
      "description": 'Awestruck eyes sledování fireflies s warm beanie a glowing lantern.'
    },
    "aurora_voyager": {
      "name": 'Aurora Ice Voyager',
      "description": 'Dazzling prism crown-hood explorer holding a radiant northern crystal orb!'
    }
  },
  "gamificationLevels": {
    "0": {
      "name": 'Driftling',
      "perks": [
        "Up to 30 Virtual Coins/day earn cap",
        "2 Danmaku colors (White, Sky Blue)",
        "150-char comment limit"
      ]
    },
    "1": {
      "name": 'Wavewalker',
      "perks": [
        "50 Virtual Coins/day earn cap",
        "3 Danmaku colors + 300-char comments",
        "Unlocks Avatar Frames in Kuro Shop"
      ]
    },
    "2": {
      "name": 'Reef Scholar',
      "perks": [
        "80 Virtual Coins/day earn cap",
        "4 Danmaku colors + Neon Glow style",
        "500-char comment limit"
      ]
    },
    "3": {
      "name": 'Deep Explorer',
      "perks": [
        "120 Virtual Coins/day earn cap",
        "5 Danmaku colors + Pixel Retro style",
        "800-char comments & extra Mascot outfits"
      ]
    },
    "4": {
      "name": 'Abyssal Artisan',
      "perks": [
        "175 Virtual Coins/day earn cap",
        "6 Danmaku colors + Sakura Gradient style",
        "1,200-char comments + Prestige badge aura"
      ]
    },
    "5": {
      "name": 'Luminary Maestro',
      "perks": [
        "250 Virtual Coins/day earn cap",
        "All 7 Danmaku colors + Gold Aurora style",
        "1,600-char comments + All Kuro Shop tiers unlocked"
      ]
    },
    "6": {
      "name": 'oceán Sovereign',
      "perks": [
        "Maximum 400 Virtual Coins/day earn cap",
        "Sovereign Lv6 Crown Badge & 2,000-char comments",
        "Exclusive Crown Aurora mascot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": 'Den 1',
    "2": 'Den 2',
    "3": 'Den 3 + Freeze',
    "4": 'Den 4',
    "5": 'Den 5',
    "6": 'Den 6',
    "7": 'Den 7 Grand'
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": 'Kuro Matsuri: Sakura Wave',
      "description": 'Celebrate autumn anime premiéra festival s seasonal missions a a omezeny Sakura Wave odznak!',
      "badgeText": 'omezeny EVENT'
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": 'Denně Harbor Zkontrolovat-V',
      "description": 'Dokončit váš denně zkontrolovat-v série jednou dnes.'
    },
    "mis_daily_watch3": {
      "title": 'Sledovat 3 Videa',
      "description": 'Sledovat 3 unique videa nebo Shorts dnes.'
    },
    "mis_daily_comment1": {
      "title": 'Leave a Thoughtful Komentář',
      "description": 'Post v least 1 komentář na any video dnes.'
    },
    "mis_daily_share1": {
      "title": 'Sdílet a video',
      "description": 'Sdílet 1 video via chat nebo odkaz dnes.'
    },
    "mis_weekly_watch10": {
      "title": 'Týdně Binge Explorer',
      "description": 'Sledovat 10 videa během aktuální týden.'
    },
    "mis_weekly_comments5": {
      "title": 'Týdně Komunita Voice',
      "description": 'Leave 5 komentáře napříč KuroTube toto týden.'
    },
    "mis_weekly_follow2": {
      "title": 'Discover nový Tvůrci',
      "description": 'Sledovat 2 channels toto týden.'
    },
    "mis_once_first_follow": {
      "title": 'First Crew Ally',
      "description": 'Sledovat váš first KuroTube tvůrce kanál.'
    },
    "mis_once_first_upload": {
      "title": 'Tvůrce Debut',
      "description": 'Nahrát váš first video nebo Short v Studio.'
    },
    "mis_seasonal_matsuri_watch": {
      "title": 'Matsuri Viewing Marathon',
      "description": 'Sledovat 5 videa během Kuro Matsuri seasonal festival.'
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": 'First Splash',
      "description": 'Sledovat váš first video.'
    },
    "ach_watch_10": {
      "title": 'Anime Enthusiast',
      "description": 'Sledovat 10 videa celkem.'
    },
    "ach_watch_25": {
      "title": 'Seriál Marathoner',
      "description": 'Sledovat 25 videa celkem.'
    },
    "ach_watch_50": {
      "title": 'Otaku Archivist',
      "description": 'Sledovat 50 videa celkem.'
    },
    "ach_min_30": {
      "title": 'Half-Hodina Diver',
      "description": 'Accumulate 30 minuty watched.'
    },
    "ach_min_120": {
      "title": 'Deep Stream Voyager',
      "description": 'Accumulate 120 minuty watched.'
    },
    "ach_cmt_1": {
      "title": 'First Ripple',
      "description": 'Post váš first komentář.'
    },
    "ach_cmt_10": {
      "title": 'Aktivní Commentator',
      "description": 'Post 10 komentáře.'
    },
    "ach_cmt_30": {
      "title": 'Lorekeeper',
      "description": 'Post 30 komentáře.'
    },
    "ach_follow_1": {
      "title": 'Crew Recruit',
      "description": 'Sledovat 1 kanál.'
    },
    "ach_follow_5": {
      "title": 'Circle Supporter',
      "description": 'Sledovat 5 channels.'
    },
    "ach_follow_12": {
      "title": 'Patron z Tvůrci',
      "description": 'Sledovat 12 channels.'
    },
    "ach_share_1": {
      "title": 'Signal Flare',
      "description": 'Sdílet 1 video.'
    },
    "ach_share_10": {
      "title": 'Wave Broadcaster',
      "description": 'Sdílet 10 videa.'
    },
    "ach_contrib_1": {
      "title": 'Voice & Verse Ally',
      "description": 'Mít 1 komunita subtitle nebo dub schváleno.'
    },
    "ach_contrib_5": {
      "title": 'Master Localization Guild',
      "description": 'Mít 5 komunita titulky nebo dubs schváleno.'
    },
    "ach_up_1": {
      "title": 'First Premiéra',
      "description": 'Nahrát 1 video do Studio.'
    },
    "ach_up_5": {
      "title": 'Rising Director',
      "description": 'Nahrát 5 videa.'
    },
    "ach_up_15": {
      "title": 'Studio Legend',
      "description": 'Nahrát 15 videa.'
    },
    "ach_like_5": {
      "title": 'Spark z Applause',
      "description": 'Receive 5 do se mi líbí na váš videa.'
    },
    "ach_like_25": {
      "title": 'Crowd Oblíbené',
      "description": 'Receive 25 do se mi líbí na váš videa.'
    },
    "ach_like_100": {
      "title": 'Acclaimed Auteur',
      "description": 'Receive 100 do se mi líbí na váš videa.'
    },
    "ach_str_3": {
      "title": 'Steady Tide',
      "description": 'Reach a 3-den zkontrolovat-v série.'
    },
    "ach_str_7": {
      "title": 'Týdně Anchor',
      "description": 'Reach a 7-den zkontrolovat-v série.'
    },
    "ach_str_14": {
      "title": 'Unbroken Aktuální',
      "description": 'Reach a 14-den zkontrolovat-v série.'
    },
    "ach_str_30": {
      "title": 'Eternal Voyager',
      "description": 'Reach a 30-den zkontrolovat-v série.'
    },
    "ach_lvl_2": {
      "title": 'Reef Promotion',
      "description": 'Reach Úroveň 2 (Reef Scholar).'
    },
    "ach_lvl_4": {
      "title": 'Abyssal Ascension',
      "description": 'Reach Úroveň 4 (Abyssal Artisan).'
    },
    "ach_lvl_6": {
      "title": 'oceán Sovereign',
      "description": 'Reach Maximum Úroveň 6.'
    },
    "ach_mis_1": {
      "title": 'Bounty Beginner',
      "description": 'Claim 1 mission odměna.'
    },
    "ach_mis_10": {
      "title": 'Taskmaster',
      "description": 'Claim 10 mission odměny.'
    },
    "ach_coins_200": {
      "title": 'Pearl Gatherer',
      "description": 'Earn 200 lifetime Virtual Mince.'
    },
    "ach_coins_1000": {
      "title": 'Sunken Vault',
      "description": 'Earn 1,000 lifetime Virtual Mince.'
    },
    "ach_cos_1": {
      "title": 'First Cosmetic',
      "description": 'Own 1 cosmetic item z Kuro Shop.'
    },
    "ach_cos_5": {
      "title": 'Kuro Fashionista',
      "description": 'Own 5 cosmetic items.'
    },
    "ach_seasonal_sakura_wave": {
      "title": 'Sakura Wave Herald',
      "description": 'omezeny odznak earned během Kuro Matsuri: Sakura Wave.'
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": 'Tidal Cyan Frame',
      "description": 'Glowing deep-sea cyan border pro váš avatar.'
    },
    "frame_sakura": {
      "name": 'Sakura Blossom Frame',
      "description": 'Soft sakura pink-indigo gradient avatar ring.'
    },
    "frame_cyber_gold": {
      "name": 'Solar Sovereign Frame',
      "description": 'Prestige golden cyber halo frame.'
    },
    "frame_aurora": {
      "name": 'Aurora Matrix Frame',
      "description": 'Emerald a electric cyan aurora shimmer.'
    },
    "theme_obsidian": {
      "name": 'Obsidian Wave Motiv',
      "description": 'Crisp deep-modrý accent backdrop na váš profil.'
    },
    "theme_sakura_night": {
      "name": 'Sakura Nightfall Motiv',
      "description": 'Cherry-blossom twilight karta accent.'
    },
    "theme_abyss_neon": {
      "name": 'Abyssal Neon Grid',
      "description": 'Electric aqua-violet horizon glow.'
    },
    "danmu_neon_glow": {
      "name": 'Neon Glow Danmaku',
      "description": 'Adds crisp cyber glow around váš flying danmaku.'
    },
    "danmu_pixel_retro": {
      "name": 'Pixel Arcade Danmaku',
      "description": 'Sharp retro arcade bordered danmaku style.'
    },
    "danmu_sakura_gradient": {
      "name": 'Sakura Gradient Danmaku',
      "description": 'Two-tone pink-sky danmaku calligraphy.'
    },
    "danmu_gold_aurora": {
      "name": 'Gold Aurora Danmaku',
      "description": 'Prestigious radiant gold danmaku style.'
    },
    "pack_kuro_party": {
      "name": 'Kuro Party Sticker Pack',
      "description": 'Unlocks Party & Starlight komentář stickers.'
    },
    "pack_sakura_chibi": {
      "name": 'Sakura Chibi Stickers',
      "description": 'Unlocks Blossom & Encore komentář stickers.'
    },
    "item_streak_freeze": {
      "name": 'Série Freeze Crystal',
      "description": 'Protects váš denně zkontrolovat-v série pokud vy miss 1 den.'
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": 'Vlastní Mascots',
      "subtitle": 'Dress Tako v 115 unique themed outfits & výrazy.',
      "badge": 'Maskot'
    },
    "sticker_pack": {
      "title": 'Sticker Packs',
      "subtitle": '110 expressive sticker packs pro video komentář threads.',
      "badge": 'STICKERS'
    },
    "consumable": {
      "title": 'Utility Items',
      "subtitle": '125 série shields, EXP elixirs & denně utility items.',
      "badge": 'ITEMS'
    },
    "danmaku_style": {
      "title": 'Danmaku Styles',
      "subtitle": '105 floating neon, retro & aurora danmaku styles.',
      "badge": 'DANMAKU'
    },
    "profile_theme": {
      "title": 'Profil Themes',
      "subtitle": '120 atmospheric profil karta backdrops & glow palettes.',
      "badge": 'THEMES'
    },
    "avatar_frame": {
      "title": 'avatar Frames',
      "subtitle": '105 radiant ring borders pro váš profil & žebříček.',
      "badge": 'FRAMES'
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": 'EXP Elixir',
      "effect": 'Accelerates sledovat a mission EXP gain'
    },
    "coin_magnet": {
      "name": 'Coin Magnet',
      "effect": 'Draws bonus Virtual Mince z denně activities'
    },
    "streak_charm": {
      "name": 'Série Charm',
      "effect": 'Reinforces zkontrolovat-v momentum s Ember heat'
    },
    "danmu_boost": {
      "name": 'Danmaku Booster',
      "effect": 'Energizes živě komentář viditelnost along video streams'
    },
    "upload_turbo": {
      "name": 'Tvůrce Turbo',
      "effect": 'Supercharges Studio vydání odměny na premieres'
    },
    "premiere_pass": {
      "name": 'Premiéra Ticket',
      "effect": 'Grants front-row premiéra excitement v živě rooms'
    },
    "live_beacon": {
      "name": 'Stage Beacon',
      "effect": 'Broadcasts energetic živě podpora ripples do hosts'
    },
    "quest_scroll": {
      "name": 'Quest Scroll',
      "effect": 'Unlocks crisp guidance poznámky pro denně tasks'
    },
    "badge_polish": {
      "name": 'Crest Polish',
      "effect": 'Adds ceremonial luster do showcased profil odznaky'
    },
    "aegis_core": {
      "name": 'Aegis Core',
      "effect": 'Buffers consecutive harbor zkontrolovat-ins against delays'
    },
    "echo_amp": {
      "name": 'Acoustic Amp',
      "effect": 'Tunes soundtrack clarity vibes uvnitř listening rooms'
    },
    "archive_key": {
      "name": 'Vault Key',
      "effect": 'Opens curated collector vaults pro seasonal keepsakes'
    },
    "lucky_pearl": {
      "name": 'Harbor Pearl',
      "effect": 'Radiates rare oceanic fortune napříč odměna chests'
    }
  },
  "consumableTiers": {
    "drop": {
      "name": 'Dew',
      "duration": '30m sprint'
    },
    "ripple": {
      "name": 'Ripple',
      "duration": '1h session'
    },
    "tide": {
      "name": 'Tide',
      "duration": '2h run'
    },
    "pulse": {
      "name": 'Pulse',
      "duration": '4h blokovat'
    },
    "crest": {
      "name": 'Crest',
      "duration": '6h shift'
    },
    "surge": {
      "name": 'Surge',
      "duration": '12h span'
    },
    "prism": {
      "name": 'Prism',
      "duration": '1 full den'
    },
    "nova": {
      "name": 'Nova',
      "duration": '2 dny'
    },
    "aurora": {
      "name": 'Aurora',
      "duration": '3 dny'
    },
    "sovereign": {
      "name": 'Sovereign',
      "duration": '7 dny'
    }
  },
  "consumableNameTemplate": '{famName} {tierName} ({roman})',
  "consumableDescriptionTemplate": '{effect} od +{powerPct}% napříč a {duration}.',
  "danmuFamilies": {
    "laser": {
      "name": 'Laser Cyan',
      "phrase": 'HYPER synchronizovat'
    },
    "hologram": {
      "name": 'Holo Violet',
      "phrase": 'HOLO STAGE'
    },
    "koi": {
      "name": 'Crimson Koi',
      "phrase": 'FESTIVAL HIT'
    },
    "starburst": {
      "name": 'Starburst Gold',
      "phrase": 'ENCORE MAX'
    },
    "mech": {
      "name": 'Mecha HUD',
      "phrase": 'UNIT-01 READY'
    },
    "frost": {
      "name": 'Glacier Mint',
      "phrase": 'CRYSTAL Vymazat'
    },
    "tempest": {
      "name": 'Tempest Indigo',
      "phrase": 'STORM SURGE'
    },
    "ember": {
      "name": 'Sunset Ember',
      "phrase": 'BLAZING SCENE'
    },
    "lofi": {
      "name": 'Cassette Lo-Fi',
      "phrase": 'CHILL 60FPS'
    },
    "prism": {
      "name": 'Prism Lime',
      "phrase": 'PERFECT LOOP'
    },
    "celestial": {
      "name": 'Celestial Rose',
      "phrase": 'STARLIGHT Chat'
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": 'Stream',
      "desc": 'Clean high-contrast pill glide pro'
    },
    "surge": {
      "name": 'Surge',
      "desc": 'Crisp energized border série tuned pro'
    },
    "wave": {
      "name": 'Wave',
      "desc": 'Silky dual-tone oceán sweep carrying'
    },
    "dash": {
      "name": 'Dash',
      "desc": 'Aerodynamic rychlost-line trail highlighting'
    },
    "burst": {
      "name": 'Burst',
      "desc": 'Radiant střed-bloom odznak amplifying'
    },
    "spark": {
      "name": 'Spark',
      "desc": 'Spark-edged živě commentary banner v'
    },
    "ribbon": {
      "name": 'Ribbon',
      "desc": 'Luminous festival ribbon calligraphy v'
    },
    "flash": {
      "name": 'Flash',
      "desc": 'Strobe-sharp premiéra highlight capsule v'
    },
    "drift": {
      "name": 'Drift',
      "desc": 'Atmospheric cinema marquee frame crafted v'
    },
    "echo": {
      "name": 'Sovereign Echo',
      "desc": 'Prestige twin-aura broadcast nameplate v'
    }
  },
  "danmuItemNameTemplate": '{famName} {treatmentName} Danmaku',
  "danmuItemDescTemplate": '{treatmentDesc} {famNameLower} aura typografie.',
  "stickerUniverses": {
    "harbor": {
      "name": 'Harbor Crew',
      "chips": [
        "Ahoy!",
        "Sail!",
        "Aye!"
      ]
    },
    "boba": {
      "name": 'Matcha Boba',
      "chips": [
        "Sip!",
        "Matcha!",
        "Yum!"
      ]
    },
    "console": {
      "name": 'Retro Arcade',
      "chips": [
        "1UP!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": 'Encore Stage',
      "chips": [
        "Encore!",
        "Spot!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": 'Vektor Cyber',
      "chips": [
        "Sync!",
        "Ping!",
        "Boost!"
      ]
    },
    "kotatsu": {
      "name": 'Winter Kotatsu',
      "chips": [
        "Cozy!",
        "Snug!",
        "Warm!"
      ]
    },
    "taiko": {
      "name": 'Matsuri Taiko',
      "chips": [
        "Don!",
        "Matsuri!",
        "Hype!"
      ]
    },
    "cosmos": {
      "name": 'Astro Tako',
      "chips": [
        "Orbit!",
        "Nova!",
        "Warp!"
      ]
    },
    "atelier": {
      "name": 'Pixel Atelier',
      "chips": [
        "Sketch!",
        "Muse!",
        "Draw!"
      ]
    },
    "dojo": {
      "name": 'Shinobi Dojo',
      "chips": [
        "Swift!",
        "Dash!",
        "Focus!"
      ]
    },
    "lofi": {
      "name": 'Rainy Lo-Fi',
      "chips": [
        "Chill!",
        "Mood!",
        "Beat!"
      ]
    },
    "reef": {
      "name": 'Abyssal Reef',
      "chips": [
        "Splash!",
        "Dive!",
        "Pearl!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": 'Expressive Sada',
      "editionWords": [
        "Joy",
        "Wink",
        "Hi!"
      ],
      "desc": 'Unlocks animated komentář chips pro '
    },
    "moods": {
      "name": 'Denně Moods',
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": 'Everyday divák reactions inspired od'
    },
    "trio": {
      "name": 'Chibi Trio',
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": 'Cute three-odznak collector sticker sheet v'
    },
    "party": {
      "name": 'Sledovat Party',
      "editionWords": [
        "Popcorn",
        "Watch",
        "Join!"
      ],
      "desc": 'Premiéra & sledovat-together cheers featuring'
    },
    "emotes": {
      "name": 'Živě Emotes',
      "editionWords": [
        "Live!",
        "Chat",
        "Echo"
      ],
      "desc": 'Crisp živě-chat style reaction stamps pro'
    },
    "stamps": {
      "name": 'Artisan Stamps',
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": 'Stylized tvůrce approval odznaky crafted pro'
    },
    "cheers": {
      "name": 'Cheer Squad',
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": 'High-energy fandom podpora stickers z'
    },
    "drops": {
      "name": 'Encore Drops',
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": 'Collector encore edition komentář stickers pro'
    },
    "deluxe": {
      "name": 'Deluxe Box',
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": 'Signature foil-trimmed deluxe sticker kit z'
    }
  },
  "stickerItemNameTemplate": '{univName} {edName}',
  "stickerItemDescTemplate": '{edDesc} {univName} collection.',
  "frameSeries": {
    "arcane": {
      "name": 'Arcane Iris',
      "hue": 'violet-cyan shimmer'
    },
    "solaris": {
      "name": 'Solaris Blaze',
      "hue": 'amber-scarlet flare'
    },
    "glacier": {
      "name": 'Glacier Frost',
      "hue": 'crystalline ice modrý'
    },
    "blossom": {
      "name": 'Peach Blossom',
      "hue": 'petal rose mist'
    },
    "jade": {
      "name": 'Jade Lantern',
      "hue": 'luminous emerald jade'
    },
    "nebula": {
      "name": 'Nebula Drift',
      "hue": 'cosmic magenta indigo'
    },
    "voltage": {
      "name": 'Voltage Lime',
      "hue": 'electric lime-teal'
    },
    "crimson": {
      "name": 'Crimson Oni',
      "hue": 'ruby & lacquer gold'
    },
    "coral": {
      "name": 'Coral Lagoon',
      "hue": 'reef peach-teal'
    },
    "prism": {
      "name": 'Prism Spectrum',
      "hue": 'tri-band optic rainbow'
    },
    "midnight": {
      "name": 'Moonlit Indigo',
      "hue": 'midnight sapphire tide'
    }
  },
  "frameCrafts": {
    "crest": {
      "name": 'Crest',
      "desc": 'Sculpted emblem ring crafted s'
    },
    "orbit": {
      "name": 'Orbit',
      "desc": 'Dual-track orbital bezel layered v'
    },
    "prism": {
      "name": 'Prism',
      "desc": 'Refractive crystal-cut border radiating'
    },
    "halo": {
      "name": 'Halo',
      "desc": 'Soft-diffused luminous halo glazed v'
    },
    "vortex": {
      "name": 'Vortex',
      "desc": 'Swirling deep-aktuální rim spinning s'
    },
    "filigree": {
      "name": 'Filigree',
      "desc": 'Fine artisan filigree trim inlaid s'
    },
    "beacon": {
      "name": 'Beacon',
      "desc": 'Harbor lighthouse beacon ring pulsing'
    },
    "lattice": {
      "name": 'Lattice',
      "desc": 'Precision geometric lattice band woven z'
    },
    "sigil": {
      "name": 'Sigil',
      "desc": 'Archivist arcane sigil ring sealed v'
    },
    "crown": {
      "name": 'Diadem',
      "desc": 'Sovereign tiered diadem frame forged s'
    }
  },
  "frameItemNameTemplate": '{seriesName} {craftName} Frame',
  "frameItemDescTemplate": '{craftDesc} {hue}.',
  "themeBiomes": {
    "harbor": {
      "name": 'Moonlit Harbor',
      "region": 'coastal lantern piers'
    },
    "kagero": {
      "name": 'Kagero Stage',
      "region": 'studio synth spotlights'
    },
    "polar": {
      "name": 'Polar Spire',
      "region": 'arctic crystal spires'
    },
    "courtyard": {
      "name": 'Blossom Courtyard',
      "region": 'drifting sakura petals'
    },
    "arcade": {
      "name": 'Velvet Arcade',
      "region": 'retro cabinet scanlines'
    },
    "trench": {
      "name": 'Coral Trench',
      "region": 'bioluminescent reef currents'
    },
    "loft": {
      "name": 'Starlight Loft',
      "region": 'midnight rooftop constellations'
    },
    "bamboo": {
      "name": 'Bamboo Mist',
      "region": 'tranquil jade forest mist'
    },
    "shibuya": {
      "name": 'Neon Crossing',
      "region": 'rain-slick cyber crossroads'
    },
    "observatory": {
      "name": 'Comet Dome',
      "region": 'glass astronomical horizon'
    },
    "shrine": {
      "name": 'Crimson Torii',
      "region": 'amber festival shrine kroky'
    },
    "vault": {
      "name": 'Obsidian Vault',
      "region": 'faceted tmavý basalt chambers'
    }
  },
  "themeMoods": {
    "dusk": {
      "name": 'Dusk',
      "mood": 'warm sunset amber glow'
    },
    "midnight": {
      "name": 'Midnight',
      "mood": 'calm midnight azure sheen'
    },
    "aurora": {
      "name": 'Aurora',
      "mood": 'shifting emerald sky ribbons'
    },
    "horizon": {
      "name": 'Horizon',
      "mood": 'crisp wide-screen dawn gradient'
    },
    "mirage": {
      "name": 'Mirage',
      "mood": 'iridescent vaporwave haze'
    },
    "glow": {
      "name": 'Pulse',
      "mood": 'rhythmic neon contour aura'
    },
    "frost": {
      "name": 'Rime',
      "mood": 'frosted sapphire ice sheen'
    },
    "prism": {
      "name": 'Prism',
      "mood": 'spectrum-split světlý refraction'
    },
    "eclipse": {
      "name": 'Eclipse',
      "mood": 'dramatic solar-corona rim'
    },
    "sovereign": {
      "name": 'Celestial',
      "mood": 'regal gilded starlight ambiance'
    }
  },
  "themeItemNameTemplate": '{biomeName} {moodName} Motiv',
  "themeItemDescTemplate": 'Profil backdrop blending {region} s {mood}.',
  "checkinDayVisuals": {
    "1": 'Harbor Dawn • First krok z váš týdně série',
    "2": 'Otevřen Sky Meadow • Denně coin & EXP boost',
    "3": 'Arctic Glacier • Den 3 coin & EXP odměna',
    "4": 'Prism Lens Lab • Escalating Virtual Coin odměna',
    "5": 'Holo Symphony Stage • Tvůrce & divák EXP boost',
    "6": 'Aurora Night Horizon • One krok z Grand Den',
    "7": 'oceán Aurora • Grand Odměna +90 Mince & +100 EXP'
  },
  "levelTierVisuals": {
    "0": 'Otevřen surf waters z starting horizon',
    "1": 'Exploring bright skies s váš crew',
    "2": 'Luminous geometric reef architecture',
    "3": 'Diving deep into crystalline polar trenches',
    "4": 'Abyssal hologram symphony chamber',
    "5": 'Curator precision optical hvězdička chamber',
    "6": 'oceán Sovereign beneath Aurora Borealis'
  },
  "shopVisualMap": {
    "frame_ocean": 'Svěží hlubokomořská azurová záře hřebene',
    "frame_sakura": 'Soft twilight blossom ring',
    "frame_cyber_gold": 'Precision golden optical halo',
    "frame_aurora": 'Emerald polar aurora shimmer',
    "theme_obsidian": 'Deep obsidian glacial modrý karta',
    "theme_sakura_night": 'Violet nightfall horizon motiv',
    "theme_abyss_neon": 'Luminous abyssal geometric matrix',
    "danmu_neon_glow": 'Hologram neon danmaku glow',
    "danmu_pixel_retro": 'Classic arcade bordered danmaku style',
    "danmu_sakura_gradient": 'Smooth blossom-do-sky danmaku calligraphy',
    "danmu_gold_aurora": 'Radiant gold aura nad polar skies',
    "pack_kuro_party": 'Cheerful party stickers pro komentáře',
    "pack_sakura_chibi": 'Festival chibi stickers pro komentáře',
    "outfit_sailor_cap": 'Ready do sail napříč otevřen waters',
    "outfit_sakura_bow": 'Autumn blossom ribbon styling',
    "outfit_cyber_visor": 'Futuristic AR optics z Vektor Lab',
    "outfit_oni_mask": 'omezeny Kuro Matsuri stage mask',
    "outfit_crown_aurora": 'Royal aurora crystal sovereign crown',
    "item_streak_freeze": 'Glacial shield protecting váš Denní série'
  },
  "shopCategoryFallbacks": {
    "avatar_frame": 'Glowing avatar border',
    "profile_theme": 'Profil karta scene motiv',
    "danmaku_style": 'Živě Danmaku text effect',
    "sticker_pack": 'Komunita komentář sticker pack',
    "mascot_outfit": 'Exclusive Kuro maskot accessory',
    "default": 'Denně progression utility item'
  }
};

export const csServices = {
  "moods": {
    "chill": {
      "label": 'Chill',
      "tagline": 'Easygoing pace do unwind'
    },
    "hype": {
      "label": 'Hype',
      "tagline": 'High-energy action a momentum'
    },
    "focus": {
      "label": 'Focus',
      "tagline": 'Deep work a steady concentration'
    },
    "cozy": {
      "label": 'Cozy',
      "tagline": 'Warm, comforting atmosphere'
    },
    "emotional": {
      "label": 'Emotional',
      "tagline": 'Heartfelt stories a moving arcs'
    },
    "funny": {
      "label": 'Funny',
      "tagline": 'Lighthearted comedy a laughs'
    },
    "dark": {
      "label": 'Tmavý',
      "tagline": 'Mystery, thriller, a late-night intrigue'
    },
    "educational": {
      "label": 'Educational',
      "tagline": 'Insights, science, a deep dives'
    }
  },
  "moodPeriods": {
    "morning": 'Focused Morning',
    "midday": 'Midday Discovery',
    "evening": 'Evening Unwind',
    "night": 'Late Night'
  },
  "xrayCategories": {
    "character": 'Character',
    "voice_actor": 'Voice Actor',
    "music_track": 'Hudba Track',
    "location": 'Místo',
    "trivia": 'Trivia'
  },
  "contrastPresets": {
    "high_contrast_dark": 'High Contrast Tmavý',
    "high_contrast_yellow": 'High Contrast Yellow',
    "light_box": 'Světlý Box',
    "default": 'Výchozí'
  },
  "duetSupport": {
    "noMediaDevices": 'Toto browser dělá ne expose camera/microphone capture (getUserMedia).',
    "noMediaRecorder": 'Toto browser dělá ne podpora MediaRecorder pro duet recording.',
    "noCaptureStream": 'Toto browser dělá ne podpora canvas.captureStream pro duet composition.'
  },
  "policyAntiHarassment": {
    "blocked": 'Vy cannot interact s toto tvůrce because váš účet je na jejich seznam blokování.',
    "mentionDisabled": 'Toto uživatel má Povoleno One-klikněte Anti-Harassment a je ne receiving @ mentions.',
    "oneClickFollowedOnly": 'Protected od One-klikněte Anti-Harassment (followed accounts only).',
    "disabledAll": 'Toto uživatel má Zakázáne toto interaction v jejich Message Nastavení.',
    "followedOnly": 'Restricted do accounts followed od toto uživatel (Anti-Harassment nastavení).'
  },
  "security": {
    "webAuthn": {
      "insecureContext": 'WebAuthn Passkeys require a secure HTTPS nebo localhost origin.',
      "unsupported": 'WebAuthn je ne K dispozici v toto WebView nebo browser.',
      "supported": 'WebAuthn Passkeys jsou supported na toto zařízení.'
    },
    "appCheck": {
      "configuredLabel": 'reCAPTCHA Key Present (místní Client Runtime)',
      "localLabel": 'místní-Only IndexedDB režim; Ne Server App Zkontrolovat Enforcement',
      "configuredDetail": 'VITE_RECAPTCHA_SITE_KEY je configured, while aktivní persistence runs v místní IndexedDB bez a remote Firebase server enforcement endpoint.',
      "localDetail": 'KuroTube runs v místní IndexedDB / WebView režim; Firebase App Zkontrolovat tokeny jsou ne server-enforced zde.'
    },
    "checkup": {
      "passwordTitle": 'Heslo Credential',
      "passwordDescHasPwd": 'Heslo účtu je protected s PBKDF2 SHA-256.',
      "passwordDescGoogle": 'Účet signs v via Google bez a místní heslo.',
      "passwordVerified": 'Ověřeno',
      "passwordReview": 'Review',
      "mfaTitle": 'Two-krok ověření (TOTP / Passkey)',
      "mfaDesc": 'Protects sign-v a sensitive actions s 6-digit codes nebo a zařízení Passkey.',
      "statusEnabled": 'Povoleno',
      "statusDisabled": 'Zakázáne',
      "recoveryTitle": 'Backup Recovery Codes',
      "recoveryDesc": 'udržet jednotlivý-použít backup codes v case váš authenticator je lost.',
      "recoveryRemaining": '{count} Remaining',
      "sessionsTitle": 'Aktivní Session Hygiene',
      "sessionsDesc": 'Odebrat stale nebo unfamiliar zařízení ne použito v nad 30 dny.',
      "sessionsClean": 'Clean',
      "sessionsStale": '{count} Stale',
      "appLockTitle": 'místní App Lock (PIN)',
      "appLockDesc": 'Locks app screen kdy backgrounded nebo po inactivity.'
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": 'Otevřen 3D Cinema, Cel-Shading & Rigging',
    "demo_ch_2": 'Synth Sessions, OST & Acoustic Performances',
    "demo_ch_3": '4K Wildlife, Aurora Borealis & Space Docs',
    "demo_ch_4": '4K UHD, 240 FPS Slow-Mo & Precision pohyb Lab',
    "demo_ch_5": '4K Sci-Fi, Scenic Journeys & World Docs'
  }
};

export const csAnalytics = {
  "cards": {
    "geography": {
      "title": 'Geography',
      "subtitle": 'Sdílet z diváci od region',
      "expandLabel": 'Zobrazit vše countries',
      "collapseLabel": 'Zobrazit fewer countries',
      "rows": {
        "af": {
      "label": 'Afghanistan'
   },
   "al": {
      "label": 'Albania'
   },
   "dz": {
      "label": 'Algeria'
   },
   "ad": {
      "label": 'Andorra'
   },
   "ao": {
      "label": 'Angola'
   },
   "ag": {
      "label": 'Antigua a Barbuda'
   },
   "ar": {
      "label": 'Argentina'
   },
   "am": {
      "label": 'Armenia'
   },
   "au": {
      "label": 'Australia'
   },
   "at": {
      "label": 'Austria'
   },
   "az": {
      "label": 'Azerbaijan'
   },
   "bs": {
      "label": 'Bahamas'
   },
   "bh": {
      "label": 'Bahrain'
   },
   "bd": {
      "label": 'Bangladesh'
   },
   "bb": {
      "label": 'Barbados'
   },
   "by": {
      "label": 'Belarus'
   },
   "be": {
      "label": 'Belgium'
   },
   "bz": {
      "label": 'Belize'
   },
   "bj": {
      "label": 'Benin'
   },
   "bt": {
      "label": 'Bhutan'
   },
   "bo": {
      "label": 'Bolivia'
   },
   "ba": {
      "label": 'Bosnia a Herzegovina'
   },
   "bw": {
      "label": 'Botswana'
   },
   "br": {
      "label": 'Brazil'
   },
   "bn": {
      "label": 'Brunei'
   },
   "bg": {
      "label": 'Bulgaria'
   },
   "bf": {
      "label": 'Burkina Faso'
   },
   "bi": {
      "label": 'Burundi'
   },
   "kh": {
      "label": 'Cambodia'
   },
   "cm": {
      "label": 'Cameroon'
   },
   "ca": {
      "label": 'Canada'
   },
   "cv": {
      "label": 'Cape Verde'
   },
   "cf": {
      "label": 'Central African Republic'
   },
   "td": {
      "label": 'Chad'
   },
   "cl": {
      "label": 'Chile'
   },
   "cn": {
      "label": 'China'
   },
   "co": {
      "label": 'Colombia'
   },
   "km": {
      "label": 'Comoros'
   },
   "cr": {
      "label": 'Costa Rica'
   },
   "hr": {
      "label": 'Croatia'
   },
   "cu": {
      "label": 'Cuba'
   },
   "cy": {
      "label": 'Cyprus'
   },
   "cz": {
      "label": 'Czech Republic'
   },
   "cd": {
      "label": 'Democratic Republic z Congo'
   },
   "dk": {
      "label": 'Denmark'
   },
   "dj": {
      "label": 'Djibouti'
   },
   "dm": {
      "label": 'Dominica'
   },
   "do": {
      "label": 'Dominican Republic'
   },
   "ec": {
      "label": 'Ecuador'
   },
   "eg": {
      "label": 'Egypt'
   },
   "sv": {
      "label": 'El Salvador'
   },
   "gq": {
      "label": 'Equatorial Guinea'
   },
   "er": {
      "label": 'Eritrea'
   },
   "ee": {
      "label": 'Estonia'
   },
   "sz": {
      "label": 'Eswatini'
   },
   "et": {
      "label": 'Ethiopia'
   },
   "fm": {
      "label": 'Federated States z Micronesia'
   },
   "fj": {
      "label": 'Fiji'
   },
   "fi": {
      "label": 'Finland'
   },
   "fr": {
      "label": 'France'
   },
   "ga": {
      "label": 'Gabon'
   },
   "gm": {
      "label": 'Gambia'
   },
   "ge": {
      "label": 'Georgia'
   },
   "de": {
      "label": 'Germany'
   },
   "gh": {
      "label": 'Ghana'
   },
   "gr": {
      "label": 'Greece'
   },
   "gd": {
      "label": 'Grenada'
   },
   "gt": {
      "label": 'Guatemala'
   },
   "gn": {
      "label": 'Guinea'
   },
   "gw": {
      "label": 'Guinea-Bissau'
   },
   "gy": {
      "label": 'Guyana'
   },
   "ht": {
      "label": 'Haiti'
   },
   "va": {
      "label": 'Holy Vidět'
   },
   "hn": {
      "label": 'Honduras'
   },
   "hu": {
      "label": 'Hungary'
   },
   "is": {
      "label": 'Iceland'
   },
   "in": {
      "label": 'India'
   },
   "id": {
      "label": 'Indonesia'
   },
   "ir": {
      "label": 'Iran'
   },
   "iq": {
      "label": 'Iraq'
   },
   "ie": {
      "label": 'Ireland'
   },
   "il": {
      "label": 'Israel'
   },
   "it": {
      "label": 'Italy'
   },
   "ci": {
      "label": 'Ivory Coast'
   },
   "jm": {
      "label": 'Jamaica'
   },
   "jp": {
      "label": 'Japan'
   },
   "jo": {
      "label": 'Jordan'
   },
   "kz": {
      "label": 'Kazakhstan'
   },
   "ke": {
      "label": 'Kenya'
   },
   "ki": {
      "label": 'Kiribati'
   },
   "kw": {
      "label": 'Kuwait'
   },
   "kg": {
      "label": 'Kyrgyzstan'
   },
   "la": {
      "label": 'Laos'
   },
   "lv": {
      "label": 'Latvia'
   },
   "lb": {
      "label": 'Lebanon'
   },
   "ls": {
      "label": 'Lesotho'
   },
   "lr": {
      "label": 'Liberia'
   },
   "ly": {
      "label": 'Libya'
   },
   "li": {
      "label": 'Liechtenstein'
   },
   "lt": {
      "label": 'Lithuania'
   },
   "lu": {
      "label": 'Luxembourg'
   },
   "mg": {
      "label": 'Madagascar'
   },
   "mw": {
      "label": 'Malawi'
   },
   "my": {
      "label": 'Malaysia'
   },
   "mv": {
      "label": 'Maldives'
   },
   "ml": {
      "label": 'Mali'
   },
   "mt": {
      "label": 'Malta'
   },
   "mh": {
      "label": 'Marshall Islands'
   },
   "mr": {
      "label": 'Mauritania'
   },
   "mu": {
      "label": 'Mauritius'
   },
   "mx": {
      "label": 'Mexico'
   },
   "md": {
      "label": 'Moldova'
   },
   "mc": {
      "label": 'Monaco'
   },
   "mn": {
      "label": 'Mongolia'
   },
   "me": {
      "label": 'Montenegro'
   },
   "ma": {
      "label": 'Morocco'
   },
   "mz": {
      "label": 'Mozambique'
   },
   "mm": {
      "label": 'Myanmar'
   },
   "na": {
      "label": 'Namibia'
   },
   "nr": {
      "label": 'Nauru'
   },
   "np": {
      "label": 'Nepal'
   },
   "nl": {
      "label": 'Netherlands'
   },
   "nz": {
      "label": 'nový Zealand'
   },
   "ni": {
      "label": 'Nicaragua'
   },
   "ne": {
      "label": 'Niger'
   },
   "ng": {
      "label": 'Nigeria'
   },
   "kp": {
      "label": 'North Korea'
   },
   "mk": {
      "label": 'North Macedonia'
   },
   "no": {
      "label": 'Norway'
   },
   "om": {
      "label": 'Oman'
   },
   "pk": {
      "label": 'Pakistan'
   },
   "pw": {
      "label": 'Palau'
   },
   "ps": {
      "label": 'Palestine'
   },
   "pa": {
      "label": 'Panama'
   },
   "pg": {
      "label": 'Papua nový Guinea'
   },
   "py": {
      "label": 'Paraguay'
   },
   "pe": {
      "label": 'Peru'
   },
   "ph": {
      "label": 'Philippines'
   },
   "pl": {
      "label": 'Poland'
   },
   "pt": {
      "label": 'Portugal'
   },
   "qa": {
      "label": 'Qatar'
   },
   "cg": {
      "label": 'Republic z Congo'
   },
   "ro": {
      "label": 'Romania'
   },
   "ru": {
      "label": 'Russia'
   },
   "rw": {
      "label": 'Rwanda'
   },
   "kn": {
      "label": 'Saint Kitts a Nevis'
   },
   "lc": {
      "label": 'Saint Lucia'
   },
   "vc": {
      "label": 'Saint Vincent a Grenadines'
   },
   "ws": {
      "label": 'Samoa'
   },
   "sm": {
      "label": 'San Marino'
   },
   "st": {
      "label": 'Sao Tome a Principe'
   },
   "sa": {
      "label": 'Saudi Arabia'
   },
   "sn": {
      "label": 'Senegal'
   },
   "rs": {
      "label": 'Serbia'
   },
   "sc": {
      "label": 'Seychelles'
   },
   "sl": {
      "label": 'Sierra Leone'
   },
   "sg": {
      "label": 'Singapore'
   },
   "sk": {
      "label": 'Slovakia'
   },
   "si": {
      "label": 'Slovenia'
   },
   "sb": {
      "label": 'Solomon Islands'
   },
   "so": {
      "label": 'Somalia'
   },
   "za": {
      "label": 'South Africa'
   },
   "kr": {
      "label": 'South Korea'
   },
   "ss": {
      "label": 'South Sudan'
   },
   "es": {
      "label": 'Spain'
   },
   "lk": {
      "label": 'Sri Lanka'
   },
   "sd": {
      "label": 'Sudan'
   },
   "sr": {
      "label": 'Suriname'
   },
   "se": {
      "label": 'Sweden'
   },
   "ch": {
      "label": 'Switzerland'
   },
   "sy": {
      "label": 'Syria'
   },
   "tj": {
      "label": 'Tajikistan'
   },
   "tz": {
      "label": 'Tanzania'
   },
   "th": {
      "label": 'Thailand'
   },
   "tl": {
      "label": 'Timor-Leste'
   },
   "tg": {
      "label": 'Togo'
   },
   "to": {
      "label": 'Tonga'
   },
   "tt": {
      "label": 'Trinidad a Tobago'
   },
   "tn": {
      "label": 'Tunisia'
   },
   "tm": {
      "label": 'Turkmenistan'
   },
   "tv": {
      "label": 'Tuvalu'
   },
   "tr": {
      "label": 'Türkiye'
   },
   "ug": {
      "label": 'Uganda'
   },
   "ua": {
      "label": 'Ukraine'
   },
   "ae": {
      "label": 'United Arab Emirates'
   },
   "gb": {
      "label": 'United Kingdom'
   },
   "us": {
      "label": 'United States'
   },
   "uy": {
      "label": 'Uruguay'
   },
   "uz": {
      "label": 'Uzbekistan'
   },
   "vu": {
      "label": 'Vanuatu'
   },
   "ve": {
      "label": 'Venezuela'
   },
   "vn": {
      "label": 'Vietnam'
   },
   "ye": {
      "label": 'Yemen'
   },
   "zm": {
      "label": 'Zambia'
   },
   "zw": {
      "label": 'Zimbabwe'
        },
        "other": {
          "label": 'Other countries'
        }
      },
      "expandedRows": {
        "my": 'Malaysia',
        "ph": 'Philippines',
        "gb": 'United Kingdom',
        "kr": 'South Korea'
      }
    },
    "gender": {
      "title": 'Gender',
      "subtitle": 'Divák gender distribution',
      "rows": {
        "male": {
          "label": 'Male'
        },
        "female": {
          "label": 'Female'
        },
        "user_specified": {
          "label": 'Uživatel-specified'
        }
      }
    },
    "traffic_sources": {
      "title": 'Jak Diváci Najít Toto Kanál',
      "subtitle": 'Primary traffic acquisition sources',
      "rows": {
        "yt_search": {
          "label": 'YouTube Hledat'
        },
        "suggested": {
          "label": 'Suggested Videa'
        },
        "browse": {
          "label": 'Procházet Features'
        },
        "external": {
          "label": 'External Sources'
        },
        "channel_pages": {
          "label": 'Kanál Stránky'
        },
        "playlists": {
          "label": 'seznamy videí'
        },
        "notifications": {
          "label": 'Oznámení'
        },
        "other_sources": {
          "label": 'Other Sources'
        }
      }
    },
    "device_type": {
      "title": 'zařízení Typ',
      "subtitle": 'zařízení použito do sledovat váš kanál',
      "rows": {
        "phone": {
          "label": 'Telefon'
        },
        "laptop": {
          "label": 'Laptop'
        },
        "desktop": {
          "label": 'Desktop'
        },
        "television": {
          "label": 'Television'
        },
        "tablet": {
          "label": 'Tablet'
        }
      }
    },
    "age": {
      "title": 'Age',
      "subtitle": 'Publikum age skupina breakdown',
      "rows": {
        "13_17": {
          "label": '13–17'
        },
        "18_24": {
          "label": '18–24'
        },
        "25_34": {
          "label": '25–34'
        },
        "35_44": {
          "label": '35–44'
        },
        "45_54": {
          "label": '45–54'
        },
        "55_64": {
          "label": '55–64'
        },
        "65_plus": {
          "label": '65+'
        }
      }
    },
    "subtitle_languages": {
      "title": 'Nahoře Subtitle/CC Languages',
      "subtitle": 'Most frequently Povoleno titulky tracks',
      "rows": {
            "cc_af": {
          "label": 'Afrikaans'
     },
     "cc_sq": {
          "label": 'Albanian'
     },
     "cc_am": {
          "label": 'Amharic'
     },
     "cc_ar": {
          "label": 'Arabic'
     },
     "cc_arc": {
          "label": 'Aramaic'
     },
     "cc_hy": {
          "label": 'Armenian'
     },
     "cc_ay": {
          "label": 'Aymara'
     },
     "cc_az": {
          "label": 'Azerbaijani'
     },
     "cc_be": {
          "label": 'Belarusian'
     },
     "cc_bzj": {
          "label": 'Belizean Creole'
     },
     "cc_bn": {
          "label": 'Bengali'
     },
     "cc_ber": {
          "label": 'Berber'
     },
     "cc_bi": {
          "label": 'Bislama'
     },
     "cc_bs": {
          "label": 'Bosnian'
     },
     "cc_bg": {
          "label": 'Bulgarian'
     },
     "cc_my": {
          "label": 'Burmese'
     },
     "cc_ca": {
          "label": 'Catalan'
     },
     "cc_ny": {
          "label": 'Chewa'
     },
     "cc_chb": {
          "label": 'Chibarwe'
     },
     "cc_zh-Hans": {
          "label": 'Chinese (Simplified)'
     },
     "cc_zh-TW": {
          "label": 'Chinese (Taiwan)'
     },
     "cc_zh-Hant": {
          "label": 'Chinese (Tradiční)'
     },
     "cc_zdj": {
          "label": 'Comorian'
     },
     "cc_hr": {
          "label": 'Croatian'
     },
     "cc_cs": {
          "label": 'Czech'
     },
     "cc_da": {
          "label": 'Danish'
     },
     "cc_prs": {
          "label": 'Dari'
     },
     "cc_nl": {
          "label": 'Dutch'
     },
     "cc_dz": {
          "label": 'Dzongkha'
     },
     "cc_en": {
          "label": 'English'
     },
     "cc_et": {
          "label": 'Estonian'
     },
     "cc_hif": {
          "label": 'Fiji Hindi'
     },
     "cc_fj": {
          "label": 'Fijian'
     },
     "cc_fil": {
          "label": 'Filipino'
     },
     "cc_fi": {
          "label": 'Finnish'
     },
     "cc_fr": {
          "label": 'French'
     },
     "cc_ka": {
          "label": 'Georgian'
     },
     "cc_de": {
          "label": 'German'
     },
     "cc_gil": {
          "label": 'Gilbertese'
     },
     "cc_el": {
          "label": 'Greek'
     },
     "cc_gn": {
          "label": 'Guaraní'
     },
     "cc_ht": {
          "label": 'Haitian Creole'
     },
     "cc_he": {
          "label": 'Hebrew'
     },
     "cc_hz": {
          "label": 'Herero'
     },
     "cc_hi": {
          "label": 'Hindi'
     },
     "cc_ho": {
          "label": 'Hiri Motu'
     },
     "cc_hu": {
          "label": 'Hungarian'
     },
     "cc_is": {
          "label": 'Icelandic'
     },
     "cc_id": {
          "label": 'Indonesian'
     },
     "cc_ga": {
          "label": 'Irish'
     },
     "cc_it": {
          "label": 'Italian'
     },
     "cc_jam": {
          "label": 'Jamaican Patois'
     },
     "cc_ja": {
          "label": 'Japanese'
     },
     "cc_jv": {
          "label": 'Javanese'
     },
     "cc_kck": {
          "label": 'Kalanga'
     },
     "cc_kk": {
          "label": 'Kazakh'
     },
     "cc_km": {
          "label": 'Khmer'
     },
     "cc_naq": {
          "label": 'Khoekhoe'
     },
     "cc_khi": {
          "label": 'Khoisan'
     },
     "cc_kg": {
          "label": 'Kikongo'
     },
     "cc_rw": {
          "label": 'Kinyarwanda'
     },
     "cc_rn": {
          "label": 'Kirundi'
     },
     "cc_ko": {
          "label": 'Korean'
     },
     "cc_kwn": {
          "label": 'Kwangali'
     },
     "cc_ky": {
          "label": 'Kyrgyz'
     },
     "cc_lo": {
          "label": 'Lao'
     },
     "cc_la": {
          "label": 'Latin'
     },
     "cc_lv": {
          "label": 'Latvian'
     },
     "cc_ln": {
          "label": 'Lingala'
     },
     "cc_lt": {
          "label": 'Lithuanian'
     },
     "cc_loz": {
          "label": 'Lozi'
     },
     "cc_lb": {
          "label": 'Luxembourgish'
     },
     "cc_mk": {
          "label": 'Macedonian'
     },
     "cc_mg": {
          "label": 'Malagasy'
     },
     "cc_ms": {
          "label": 'Malay'
     },
     "cc_dv": {
          "label": 'Maldivian'
     },
     "cc_mt": {
          "label": 'Maltese'
     },
     "cc_mh": {
          "label": 'Marshallese'
     },
     "cc_mfe": {
          "label": 'Mauritian Creole'
     },
     "cc_mn": {
          "label": 'Mongolian'
     },
     "cc_cnr": {
          "label": 'Montenegrin'
     },
     "cc_mi": {
          "label": 'Māori'
     },
     "cc_na": {
          "label": 'Nauru'
     },
     "cc_ndc": {
          "label": 'Ndau'
     },
     "cc_ng": {
          "label": 'Ndonga'
     },
     "cc_ne": {
          "label": 'Nepali'
     },
     "cc_nzs": {
          "label": 'nový Zealand Sign Jazyk'
     },
     "cc_nde": {
          "label": 'Northern Ndebele'
     },
     "cc_nso": {
          "label": 'Northern Sotho'
     },
     "cc_nb": {
          "label": 'Norwegian Bokmål'
     },
     "cc_nn": {
          "label": 'Norwegian Nynorsk'
     },
     "cc_pau": {
          "label": 'Palauan'
     },
     "cc_ps": {
          "label": 'Pashto'
     },
     "cc_fa": {
          "label": 'Persian (Farsi)'
     },
     "cc_pl": {
          "label": 'Polish'
     },
     "cc_pt": {
          "label": 'Portuguese'
     },
     "cc_qu": {
          "label": 'Quechua'
     },
     "cc_ro": {
          "label": 'Romanian'
     },
     "cc_rm": {
          "label": 'Romansh'
     },
     "cc_ru": {
          "label": 'Russian'
     },
     "cc_smi": {
          "label": 'Sami'
     },
     "cc_sm": {
          "label": 'Samoan'
     },
     "cc_sg": {
          "label": 'Sango'
     },
     "cc_sr": {
          "label": 'Serbian'
     },
     "cc_crs": {
          "label": 'Seychellois Creole'
     },
     "cc_sn": {
          "label": 'Shona'
     },
     "cc_si": {
          "label": 'Sinhala'
     },
     "cc_sk": {
          "label": 'Slovak'
     },
     "cc_sl": {
          "label": 'Slovene'
     },
     "cc_so": {
          "label": 'Somali'
     },
     "cc_ckb": {
          "label": 'Sorani'
     },
     "cc_sot": {
          "label": 'Sotho'
     },
     "cc_nr": {
          "label": 'Southern Ndebele'
     },
     "cc_st": {
          "label": 'Southern Sotho'
     },
     "cc_es": {
          "label": 'Spanish'
     },
     "cc_su": {
          "label": 'Sundanese'
     },
     "cc_sw": {
          "label": 'Swahili'
     },
     "cc_ss": {
          "label": 'Swazi'
     },
     "cc_sv": {
          "label": 'Swedish'
     },
     "cc_tg": {
          "label": 'Tajik'
     },
     "cc_ta": {
          "label": 'Tamil'
     },
     "cc_tet": {
          "label": 'Tetum'
     },
     "cc_th": {
          "label": 'Thai'
     },
     "cc_ti": {
          "label": 'Tigrinya'
     },
     "cc_tpi": {
          "label": 'Tok Pisin'
     },
     "cc_toi": {
          "label": 'Tonga'
     },
     "cc_to": {
          "label": 'Tongan'
     },
     "cc_lua": {
          "label": 'Tshiluba'
     },
     "cc_ts": {
          "label": 'Tsonga'
     },
     "cc_tn": {
          "label": 'Tswana'
     },
     "cc_tr": {
          "label": 'Turkish'
     },
     "cc_tk": {
          "label": 'Turkmen'
     },
     "cc_tvl": {
          "label": 'Tuvaluan'
     },
     "cc_uk": {
          "label": 'Ukrainian'
     },
     "cc_pov": {
          "label": 'Upper Guinea Creole'
     },
     "cc_ur": {
          "label": 'Urdu'
     },
     "cc_uz": {
          "label": 'Uzbek'
     },
     "cc_ve": {
          "label": 'Venda'
     },
     "cc_vi": {
          "label": 'Vietnamese'
     },
     "cc_xh": {
          "label": 'Xhosa'
     },
     "cc_zsl": {
          "label": 'Zimbabwean Sign Jazyk'
     },
     "cc_zu": {
          "label": 'Zulu'
        },
        "cc_other": {
          "label": 'Other Languages'
        }
      }
    },
    "subscriber_watch_time": {
      "title": 'Sledující Sledovat Čas',
      "subtitle": 'Sledovat čas split od sledovat status',
      "rows": {
        "subscribed": {
          "label": 'Sledováno'
        },
        "not_subscribed": {
          "label": 'ne sledováno'
        }
      }
    },
    "returning_vs_new": {
      "title": 'Returning vs. nový Diváci',
      "subtitle": 'Loyal publikum retention vs. nový reach',
      "rows": {
        "returning": {
          "label": 'Returning Diváci'
        },
        "new": {
          "label": 'nový Diváci'
        }
      }
    },
    "viewer_activity": {
      "title": 'Divák Activity',
      "subtitle": 'Relative denně activity index (0–100 měřítko)',
      "peakBadge": 'Peak: Saturday (96)',
      "rows": {
        "mon": {
          "label": 'Monday',
          "shortLabel": 'Mon'
        },
        "tue": {
          "label": 'Tuesday',
          "shortLabel": 'Tue'
        },
        "wed": {
          "label": 'Wednesday',
          "shortLabel": 'Wed'
        },
        "thu": {
          "label": 'Thursday',
          "shortLabel": 'Thu'
        },
        "fri": {
          "label": 'Friday',
          "shortLabel": 'Fri'
        },
        "sat": {
          "label": 'Saturday',
          "shortLabel": 'Sat'
        },
        "sun": {
          "label": 'Sunday',
          "shortLabel": 'Sun'
        }
      }
    },
    "active_hours": {
      "title": 'Most Aktivní Viewing Hodiny',
      "subtitle": 'Relative viewing density index per 4-hodina blokovat',
      "peakBadge": 'Peak: 20:00–24:00',
      "rows": {
        "h00_04": {
          "label": '00:00–04:00',
          "shortLabel": '00-04'
        },
        "h04_08": {
          "label": '04:00–08:00',
          "shortLabel": '04-08'
        },
        "h08_12": {
          "label": '08:00–12:00',
          "shortLabel": '08-12'
        },
        "h12_16": {
          "label": '12:00–16:00',
          "shortLabel": '12-16'
        },
        "h16_20": {
          "label": '16:00–20:00',
          "shortLabel": '16-20'
        },
        "h20_24": {
          "label": '20:00–24:00',
          "shortLabel": '20-24'
        }
      }
    },
    "viewer_interests": {
      "title": 'Divák Interests',
      "subtitle": 'Nejpopulárnější obsah kategorie among diváci',
      "rows": {
        "gaming": {
          "label": 'Hraní'
        },
        "technology": {
          "label": 'Technologie'
        },
        "entertainment": {
          "label": 'Entertainment'
        },
        "animation": {
          "label": 'Animace'
        },
        "music": {
          "label": 'Hudba'
        },
        "education": {
          "label": 'Education'
        }
      }
    },
    "operating_systems": {
      "title": 'Operating Systems',
      "subtitle": 'Platforms použito napříč divák sessions',
      "rows": {
        "android": {
          "label": 'Android'
        },
        "windows": {
          "label": 'Windows'
        },
        "ios": {
          "label": 'iOS'
        },
        "macos": {
          "label": 'macOS'
        },
        "linux": {
          "label": 'Linux'
        },
        "os_other": {
          "label": 'Other'
        }
      }
    },
    "average_duration": {
      "title": 'Průměrné Viewing Délka',
      "subtitle": 'Distribution z publikum session lengths',
      "peakBadge": 'Sweet spot: 5–10 min',
      "rows": {
        "under_1": {
          "label": 'Pod 1 minuta',
          "shortLabel": '<1m'
        },
        "1_3": {
          "label": '1–3 minuty',
          "shortLabel": '1-3m'
        },
        "3_5": {
          "label": '3–5 minuty',
          "shortLabel": '3-5m'
        },
        "5_10": {
          "label": '5–10 minuty',
          "shortLabel": '5-10m'
        },
        "10_20": {
          "label": '10–20 minuty',
          "shortLabel": '10-20m'
        },
        "over_20": {
          "label": 'Nad 20 minuty',
          "shortLabel": '>20m'
        }
      }
    },
    "viewing_frequency": {
      "title": 'Viewing Frequency',
      "subtitle": 'Jak často diváci return do sledovat',
      "rows": {
        "daily": {
          "label": 'Denně'
        },
        "several_week": {
          "label": 'Several times a týden'
        },
        "weekly": {
          "label": 'Týdně'
        },
        "several_month": {
          "label": 'Several times a měsíc'
        },
        "rarely": {
          "label": 'Zřídka'
        }
      }
    },
    "content_discovery": {
      "title": 'obsah Discovery',
      "subtitle": 'Jak diváci discover individual videa',
      "rows": {
        "search_results": {
          "label": 'Výsledky vyhledávání'
        },
        "recommendations": {
          "label": 'Recommendations'
        },
        "home_feed": {
          "label": 'Domů Feed'
        },
        "shared_links": {
          "label": 'Shared Odkazy'
        },
        "disc_playlists": {
          "label": 'seznamy videí'
        },
        "channel_profile": {
          "label": 'Kanál Profil'
        }
      }
    },
    "audience_engagement": {
      "title": 'Publikum Engagement',
      "subtitle": 'Breakdown z divák interaction actions',
      "rows": {
        "likes": {
          "label": 'do se mi líbí'
        },
        "comments": {
          "label": 'Komentáře'
        },
        "shares": {
          "label": 'Shares'
        },
        "playlist_saves": {
          "label": 'Seznam videí Saves'
        },
        "other_interactions": {
          "label": 'Other Interactions'
        }
      }
    },
    "location_type": {
      "title": 'Divák Místo Typ',
      "subtitle": 'Geographical environment z diváci',
      "rows": {
        "urban": {
          "label": 'Urban'
        },
        "suburban": {
          "label": 'Suburban'
        },
        "rural": {
          "label": 'Rural'
        }
      }
    },
    "audience_language": {
      "title": 'Publikum Jazyk',
      "subtitle": 'Primary spoken/vybráno jazyk (independent z titulky)',
      "rows": {
            "lang_af": {
          "label": 'Afrikaans'
     },
     "lang_sq": {
          "label": 'Albanian'
     },
     "lang_am": {
          "label": 'Amharic'
     },
     "lang_ar": {
          "label": 'Arabic'
     },
     "lang_arc": {
          "label": 'Aramaic'
     },
     "lang_hy": {
          "label": 'Armenian'
     },
     "lang_ay": {
          "label": 'Aymara'
     },
     "lang_az": {
          "label": 'Azerbaijani'
     },
     "lang_be": {
          "label": 'Belarusian'
     },
     "lang_bzj": {
          "label": 'Belizean Creole'
     },
     "lang_bn": {
          "label": 'Bengali'
     },
     "lang_ber": {
          "label": 'Berber'
     },
     "lang_bi": {
          "label": 'Bislama'
     },
     "lang_bs": {
          "label": 'Bosnian'
     },
     "lang_bg": {
          "label": 'Bulgarian'
     },
     "lang_my": {
          "label": 'Burmese'
     },
     "lang_ca": {
          "label": 'Catalan'
     },
     "lang_ny": {
          "label": 'Chewa'
     },
     "lang_chb": {
          "label": 'Chibarwe'
     },
     "lang_zh-Hans": {
          "label": 'Chinese (Simplified)'
     },
     "lang_zh-TW": {
          "label": 'Chinese (Taiwan)'
     },
     "lang_zh-Hant": {
          "label": 'Chinese (Tradiční)'
     },
     "lang_zdj": {
          "label": 'Comorian'
     },
     "lang_hr": {
          "label": 'Croatian'
     },
     "lang_cs": {
          "label": 'Czech'
     },
     "lang_da": {
          "label": 'Danish'
     },
     "lang_prs": {
          "label": 'Dari'
     },
     "lang_nl": {
          "label": 'Dutch'
     },
     "lang_dz": {
          "label": 'Dzongkha'
     },
     "lang_en": {
          "label": 'English'
     },
     "lang_et": {
          "label": 'Estonian'
     },
     "lang_hif": {
          "label": 'Fiji Hindi'
     },
     "lang_fj": {
          "label": 'Fijian'
     },
     "lang_fil": {
          "label": 'Filipino'
     },
     "lang_fi": {
          "label": 'Finnish'
     },
     "lang_fr": {
          "label": 'French'
     },
     "lang_ka": {
          "label": 'Georgian'
     },
     "lang_de": {
          "label": 'German'
     },
     "lang_gil": {
          "label": 'Gilbertese'
     },
     "lang_el": {
          "label": 'Greek'
     },
     "lang_gn": {
          "label": 'Guaraní'
     },
     "lang_ht": {
          "label": 'Haitian Creole'
     },
     "lang_he": {
          "label": 'Hebrew'
     },
     "lang_hz": {
          "label": 'Herero'
     },
     "lang_hi": {
          "label": 'Hindi'
     },
     "lang_ho": {
          "label": 'Hiri Motu'
     },
     "lang_hu": {
          "label": 'Hungarian'
     },
     "lang_is": {
          "label": 'Icelandic'
     },
     "lang_id": {
          "label": 'Indonesian'
     },
     "lang_ga": {
          "label": 'Irish'
     },
     "lang_it": {
          "label": 'Italian'
     },
     "lang_jam": {
          "label": 'Jamaican Patois'
     },
     "lang_ja": {
          "label": 'Japanese'
     },
     "lang_jv": {
          "label": 'Javanese'
     },
     "lang_kck": {
          "label": 'Kalanga'
     },
     "lang_kk": {
          "label": 'Kazakh'
     },
     "lang_km": {
          "label": 'Khmer'
     },
     "lang_naq": {
          "label": 'Khoekhoe'
     },
     "lang_khi": {
          "label": 'Khoisan'
     },
     "lang_kg": {
          "label": 'Kikongo'
     },
     "lang_rw": {
          "label": 'Kinyarwanda'
     },
     "lang_rn": {
          "label": 'Kirundi'
     },
     "lang_ko": {
          "label": 'Korean'
     },
     "lang_kwn": {
          "label": 'Kwangali'
     },
     "lang_ky": {
          "label": 'Kyrgyz'
     },
     "lang_lo": {
          "label": 'Lao'
     },
     "lang_la": {
          "label": 'Latin'
     },
     "lang_lv": {
          "label": 'Latvian'
     },
     "lang_ln": {
          "label": 'Lingala'
     },
     "lang_lt": {
          "label": 'Lithuanian'
     },
     "lang_loz": {
          "label": 'Lozi'
     },
     "lang_lb": {
          "label": 'Luxembourgish'
     },
     "lang_mk": {
          "label": 'Macedonian'
     },
     "lang_mg": {
          "label": 'Malagasy'
     },
     "lang_ms": {
          "label": 'Malay'
     },
     "lang_dv": {
          "label": 'Maldivian'
     },
     "lang_mt": {
          "label": 'Maltese'
     },
     "lang_mh": {
          "label": 'Marshallese'
     },
     "lang_mfe": {
          "label": 'Mauritian Creole'
     },
     "lang_mn": {
          "label": 'Mongolian'
     },
     "lang_cnr": {
          "label": 'Montenegrin'
     },
     "lang_mi": {
          "label": 'Māori'
     },
     "lang_na": {
          "label": 'Nauru'
     },
     "lang_ndc": {
          "label": 'Ndau'
     },
     "lang_ng": {
          "label": 'Ndonga'
     },
     "lang_ne": {
          "label": 'Nepali'
     },
     "lang_nzs": {
          "label": 'nový Zealand Sign Jazyk'
     },
     "lang_nde": {
          "label": 'Northern Ndebele'
     },
     "lang_nso": {
          "label": 'Northern Sotho'
     },
     "lang_nb": {
          "label": 'Norwegian Bokmål'
     },
     "lang_nn": {
          "label": 'Norwegian Nynorsk'
     },
     "lang_pau": {
          "label": 'Palauan'
     },
     "lang_ps": {
          "label": 'Pashto'
     },
     "lang_fa": {
          "label": 'Persian (Farsi)'
     },
     "lang_pl": {
          "label": 'Polish'
     },
     "lang_pt": {
          "label": 'Portuguese'
     },
     "lang_qu": {
          "label": 'Quechua'
     },
     "lang_ro": {
          "label": 'Romanian'
     },
     "lang_rm": {
          "label": 'Romansh'
     },
     "lang_ru": {
          "label": 'Russian'
     },
     "lang_smi": {
          "label": 'Sami'
     },
     "lang_sm": {
          "label": 'Samoan'
     },
     "lang_sg": {
          "label": 'Sango'
     },
     "lang_sr": {
          "label": 'Serbian'
     },
     "lang_crs": {
          "label": 'Seychellois Creole'
     },
     "lang_sn": {
          "label": 'Shona'
     },
     "lang_si": {
          "label": 'Sinhala'
     },
     "lang_sk": {
          "label": 'Slovak'
     },
     "lang_sl": {
          "label": 'Slovene'
     },
     "lang_so": {
          "label": 'Somali'
     },
     "lang_ckb": {
          "label": 'Sorani'
     },
     "lang_sot": {
          "label": 'Sotho'
     },
     "lang_nr": {
          "label": 'Southern Ndebele'
     },
     "lang_st": {
          "label": 'Southern Sotho'
     },
     "lang_es": {
          "label": 'Spanish'
     },
     "lang_su": {
          "label": 'Sundanese'
     },
     "lang_sw": {
          "label": 'Swahili'
     },
     "lang_ss": {
          "label": 'Swazi'
     },
     "lang_sv": {
          "label": 'Swedish'
     },
     "lang_tg": {
          "label": 'Tajik'
     },
     "lang_ta": {
          "label": 'Tamil'
     },
     "lang_tet": {
          "label": 'Tetum'
     },
     "lang_th": {
          "label": 'Thai'
     },
     "lang_ti": {
          "label": 'Tigrinya'
     },
     "lang_tpi": {
          "label": 'Tok Pisin'
     },
     "lang_toi": {
          "label": 'Tonga'
     },
     "lang_to": {
          "label": 'Tongan'
     },
     "lang_lua": {
          "label": 'Tshiluba'
     },
     "lang_ts": {
          "label": 'Tsonga'
     },
     "lang_tn": {
          "label": 'Tswana'
     },
     "lang_tr": {
          "label": 'Turkish'
     },
     "lang_tk": {
          "label": 'Turkmen'
     },
     "lang_tvl": {
          "label": 'Tuvaluan'
     },
     "lang_uk": {
          "label": 'Ukrainian'
     },
     "lang_pov": {
          "label": 'Upper Guinea Creole'
     },
     "lang_ur": {
          "label": 'Urdu'
     },
     "lang_uz": {
          "label": 'Uzbek'
     },
     "lang_ve": {
          "label": 'Venda'
     },
     "lang_vi": {
          "label": 'Vietnamese'
     },
     "lang_xh": {
          "label": 'Xhosa'
     },
     "lang_zsl": {
          "label": 'Zimbabwean Sign Jazyk'
     },
     "lang_zu": {
          "label": 'Zulu'
     },
        "lang_other": {
          "label": 'Other'
        }
      }
    }
  },
  "peakActivityBadgeTemplate": 'Peak: {label} ({value})',
  "peakHourBadgeTemplate": 'Peak: {range}'
};

export const csUi = {
  onboardingInterests: {
    Anime: 'Seasonal Anime',
    Gaming: 'Hraní & Esports',
    Music: 'Hudba & J-Pop',
    VTuber: 'Virtual YouTuber',
    Tech: 'Tech & Coding',
    Art: 'Illustration & Design',
    Cosplay: 'Cosplay & Events',
    Tutorial: 'Tips & Tutorials',
  },
  channelVideoFilters: {
    latest: 'Nejnovější',
    popular: 'Popular',
    oldest: 'Nejstarší',
    public: 'Veřejné',
    private: 'Soukromé',
  },
  badgeRarityLabels: {
    common: 'Common',
    rare: 'Rare',
    epic: 'Epic',
    legendary: 'Legendary',
    limited: 'omezeny',
  },
  profileMascotAvatars: {
    cheerful: 'Cheerful Tako',
    gamer: 'Gamer Tako',
    music: 'Hudba Tako',
    artist: 'Artist Tako',
    idol: 'Idol Tako',
    mecha: 'Mecha Tako',
  },
  settingsFeedbackCategories: {
    other: 'General',
    playback: 'přehrávač & Danmaku',
    accessibility: 'Titulky & UI',
    bug: 'Bug & Crash',
    feature: 'Feature Suggestion',
    safety: 'Safety & Soukromí',
  },
  postComposer: {
    vibes: {
      update: 'Aktualizovat',
      sakuga: 'Sakuga',
      music: 'Hudba',
      discussion: 'Discussion',
      bts: 'Behind Scenes',
    },
    templates: {
      release: {
        label: 'Vydání Announcement',
        text: ' nejnovější epizoda je out nyní! Který scene gave vy chills most? #newrelease #anime',
      },
      tanya: {
        label: 'Zeptat se Fans',
        text: 'Kdo gets váš hlasovat pro best moment nebo character toto týden? Sdílet váš thoughts v komentáře! #anime',
      },
      sakuga: {
        label: 'Sakuga Spotlight',
        text: 'Frame-od-frame animace breakdown z náš oblíbené climax scene. pohyb detail je unreal! #sakuga',
      },
      bts: {
        label: 'Behind Scenes',
        text: 'A sneak peek z toto týden’s production process před heading into finále render! #behindthescenes',
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: 'Potvrzeno',
      estimated: 'Estimated',
      unsupported: 'Unsupported',
    },
    severity: {
      critical: 'Critical (Blocks Publikovat)',
      warning: 'Upozornění (Dismissible)',
      informational: 'Informational',
    },
  },
  studioGalleryClips: {
    clip_spring_opener: 'KuroTube Horizontal Cinematic Opener',
    clip_synth_session: 'Synth & Živě Studio zvuk Session',
    clip_elephants_reel: 'Mecha Animace & 3D Render Reel',
    clip_sakura_concert: 'Kuro Matsuri Night Festival Highlight',
    clip_glacier_expedition: 'oceán & Arctic Pole Documentary',
    clip_vertical_short: 'KuroTube Vertical Shorts Clip',
    clip_moon_tycho: 'Tycho Lunar Crater HD Timelapse',
    clip_fractal_cube: '60FPS Fractal Cube Shader Simulation',
    clip_ocean_splash: '120FPS oceánové vlny ve zpomaleném pohybu',
    clip_short_cosplay: 'KuroTube Character Costume Teaser',
    clip_bbb_nest: 'Classic Morning Animace Cutscene',
    clip_kangaroo_wild: 'Australian Wildlife & Nature Clip',
  },
  studioPostingPicks: {
    pick_1: 'Kuro Matsuri Festival',
    pick_2: 'Studio Animace Clip',
    pick_3: 'Sakura Short Spotlight',
  },
  studioShortsMode: {
    audioSakuraBeat: 'Sakura Wave Lo-Fi',
    backdrops: {
      none: 'Ne Backdrop',
      stage_sakura: 'Festival Stage',
      stage_glacier: 'Nordic Glacier',
      stage_aurora: 'Aurora Borealis',
    },
  },
  playerFeedbackIssues: {
    endless_buffering: 'Endless načítání',
    playback_stuttering: 'Přehrávání stuttering',
    page_hijacking: 'Stránka hijacking',
    progress_not_working: 'Lišta průběhu nefunguje',
    black_screen: 'Black screen',
    av_out_of_sync: 'zvuk/video out z synchronizovat',
    danmu_not_displayed: 'Danmu se nezobrazuje',
    poor_quality: 'Slabé video kvalita',
  },
  reportReasons: {
    spam: 'Spam nebo misleading obsah',
    copyright: 'Autorská práva infringement / re-nahrát',
    harassment: 'Hate speech nebo harassment',
    inappropriate: 'Adult obsah / explicit violence',
    other: 'Other',
  },
  timelineReactions: {
    hype: 'Hype',
    funny: 'Funny',
    amazed: 'Amazed',
    moved: 'Moved',
    love: 'Milovat',
    awesome: 'Skvělé',
  },
  channelTabs: {
    home: 'Domů',
    video: 'Videa',
    short: 'Shorts',
    live: 'Živě',
    playlist: 'seznamy videí',
    posts: 'Posts',
  },
  downloadFilterTabs: {
    all: 'Vše',
    anime: 'Anime',
    original: 'Originals',
    mv: 'MV & Hudba',
  },
  helpCenter: {
    quickTags: {
      Danmaku: 'Danmaku',
      Subtitle: 'Subtitle',
      "60FPS": '60FPS',
      Download: 'Stáhnout',
      PiP: 'PiP',
      Account: 'Účet',
    },
    categories: {
      "Account" : 'Účet & Profil',
      "Watching videos": 'Přehrávání & 60FPS',
      "Uploading videos": 'Studio pro tvůrce',
      "Comments" : 'Komentáře & Danmaku',
      "Security & privacy": 'Zabezpečení & Soukromí',
      "Technical issues": 'Bugs & Technical',
      " Other" : 'Other',
    },
    topicSettingsMap: {
      "Video Playback": 'Přehrávání Nastavení',
      "Accessibility & Display": 'Accessibility Nastavení',
      "Library & Offline": 'Stáhnout Nastavení',
      "Notifications & Digest": 'Notification Nastavení',
      "Security & Privacy": 'Zabezpečení & Soukromí',
      "Anti-Harassment & Safety": 'Komentář Safety',
      "Time Management & Wellbeing": 'Digital Wellbeing',
      "Interaction & Community": 'Interaction Nastavení',
      "Account & Profile": 'Nastavení účtu',
      "Subscriptions & Feed": 'Feed Nastavení',
      "Creator Studio": 'Otevřen Studio pro tvůrce',
      "KuroShorts" : 'Otevřen KuroShorts',
      "Technical Support": 'Nápověda & Diagnostics',
    },
  },
  homeFeedTabs: {
    recommended: 'Recommended',
    popular: 'Popular',
    latest: 'Nejnovější',
    following: 'Sledováno',
  },
  memoriesTimezones: {
     "Pacific/Niue": 'Niue (GMT: -11)',
     "Pacific/Pago_Pago": 'Pago Pago (GMT: -11)',
     "America/Adak": 'Adak (GMT: -10)',
     "Pacific/Honolulu": 'Honolulu (GMT: -10)',
     "Pacific/Rarotonga": 'Rarotonga (GMT: -10)',
     "Pacific/Tahiti": 'Tahiti (GMT: -10)',
     "Pacific/Marquesas": 'Marquesas (GMT: -9:30)',
     "America/Anchorage": 'Anchorage (GMT: -9)',
     "America/Juneau": 'Juneau (GMT: -9)',
     "America/Metlakatla": 'Metlakatla (GMT: -9)',
     "America/Nome": 'Nome (GMT: -9)',
     "America/Sitka": 'Sitka (GMT: -9)',
     "America/Yakutat": 'Yakutat (GMT: -9)',
     "Pacific/Gambier": 'Gambier (GMT: -9)',
     "America/Los_Angeles": 'Los Angeles (GMT: -8)',
     "America/Tijuana": 'Tijuana (GMT: -8)',
     "America/Vancouver": 'Vancouver (GMT: -8)',
     "Pacific/Pitcairn": 'Pitcairn (GMT: -8)',
     "America/Boise": 'Boise (GMT: -7)',
     "America/Cambridge_Bay": 'Cambridge Bay (GMT: -7)',
     "America/Ciudad_Juarez": 'Ciudad Juarez (GMT: -7)',
     "America/Dawson": 'Dawson (GMT: -7)',
     "America/Dawson_Creek": 'Dawson Creek (GMT: -7)',
     "America/Denver": 'Denver (GMT: -7)',
     "America/Edmonton": 'Edmonton (GMT: -7)',
     "America/Fort_Nelson": 'Fort Nelson (GMT: -7)',
     "America/Hermosillo": 'Hermosillo (GMT: -7)',
     "America/Inuvik": 'Inuvik (GMT: -7)',
     "America/Mazatlan": 'Mazatlan (GMT: -7)',
     "America/Phoenix": 'Phoenix (GMT: -7)',
     "America/Whitehorse": 'Whitehorse (GMT: -7)',
     "America/Bahia_Banderas": 'Bahia Banderas (GMT: -6)',
     "America/Belize": 'Belize (GMT: -6)',
     "America/Chicago": 'Chicago (GMT: -6)',
     "America/Chihuahua": 'Chihuahua (GMT: -6)',
     "America/Costa_Rica": 'Costa Rica (GMT: -6)',
     "America/El_Salvador": 'El Salvador (GMT: -6)',
     "America/Guatemala": 'Guatemala (GMT: -6)',
     "America/Indiana/Knox": 'Knox (GMT: -6)',
     "America/Indiana/Tell_City": 'Říct Město (GMT: -6)',
     "America/Managua": 'Managua (GMT: -6)',
     "America/Matamoros": 'Matamoros (GMT: -6)',
     "America/Menominee": 'Menominee (GMT: -6)',
     "America/Merida": 'Merida (GMT: -6)',
     "America/Mexico_City": 'Mexico Město (GMT: -6)',
     "America/Monterrey": 'Monterrey (GMT: -6)',
     "America/North_Dakota/Beulah": 'Beulah (GMT: -6)',
     "America/North_Dakota/Center": 'Střed (GMT: -6)',
     "America/North_Dakota/New_Salem": 'nový Salem (GMT: -6)',
     "America/Ojinaga": 'Ojinaga (GMT: -6)',
     "America/Rankin_Inlet": 'Rankin Inlet (GMT: -6)',
     "America/Regina": 'Regina (GMT: -6)',
     "America/Resolute": 'Resolute (GMT: -6)',
     "America/Swift_Current": 'Swift Aktuální (GMT: -6)',
     "America/Tegucigalpa": 'Tegucigalpa (GMT: -6)',
     "America/Winnipeg": 'Winnipeg (GMT: -6)',
     "Pacific/Galapagos": 'Galapagos (GMT: -6)',
     "America/Bogota": 'Bogota (GMT: -5)',
     "America/Cancun": 'Cancun (GMT: -5)',
     "America/Detroit": 'Detroit (GMT: -5)',
     "America/Eirunepe": 'Eirunepe (GMT: -5)',
     "America/Grand_Turk": 'Grand Turk (GMT: -5)',
     "America/Guayaquil": 'Guayaquil (GMT: -5)',
     "America/Havana": 'Havana (GMT: -5)',
     "America/Indiana/Indianapolis": 'Indianapolis (GMT: -5)',
     "America/Indiana/Marengo": 'Marengo (GMT: -5)',
     "America/Indiana/Petersburg": 'Petersburg (GMT: -5)',
     "America/Indiana/Vevay": 'Vevay (GMT: -5)',
     "America/Indiana/Vincennes": 'Vincennes (GMT: -5)',
     "America/Indiana/Winamac": 'Winamac (GMT: -5)',
     "America/Iqaluit": 'Iqaluit (GMT: -5)',
     "America/Jamaica": 'Jamaica (GMT: -5)',
     "America/Kentucky/Louisville": 'Louisville (GMT: -5)',
     "America/Kentucky/Monticello": 'Monticello (GMT: -5)',
     "America/Lima": 'Lima (GMT: -5)',
     "America/New_York": 'nový York (GMT: -5)',
     "America/Panama": 'Panama (GMT: -5)',
     "America/Port-au-Prince": 'Port-au-Prince (GMT: -5)',
     "America/Rio_Branco": 'Rio Branco (GMT: -5)',
     "America/Toronto": 'Toronto (GMT: -5)',
     "Pacific/Easter": 'Easter (GMT: -5)',
     "America/Barbados": 'Barbados (GMT: -4)',
     "America/Boa_Vista": 'Boa Vista (GMT: -4)',
     "America/Campo_Grande": 'Campo Grande (GMT: -4)',
     "America/Caracas": 'Caracas (GMT: -4)',
     "America/Cuiaba": 'Cuiaba (GMT: -4)',
     "America/Glace_Bay": 'Glace Bay (GMT: -4)',
     "America/Goose_Bay": 'Goose Bay (GMT: -4)',
     "America/Guyana": 'Guyana (GMT: -4)',
     "America/Halifax": 'Halifax (GMT: -4)',
     "America/La_Paz": 'La Paz (GMT: -4)',
     "America/Manaus": 'Manaus (GMT: -4)',
     "America/Martinique": 'Martinique (GMT: -4)',
     "America/Moncton": 'Moncton (GMT: -4)',
     "America/Porto_Velho": 'Porto Velho (GMT: -4)',
     "America/Puerto_Rico": 'Puerto Rico (GMT: -4)',
     "America/Santo_Domingo": 'Santo Domingo (GMT: -4)',
     "America/Thule": 'Thule (GMT: -4)',
     "Atlantic/Bermuda": 'Bermuda (GMT: -4)',
     "America/St_Johns": 'St Johns (GMT: -3:30)',
     "America/Araguaina": 'Araguaina (GMT: -3)',
     "America/Argentina/Buenos_Aires": 'Buenos Aires (GMT: -3)',
     "America/Argentina/Catamarca": 'Catamarca (GMT: -3)',
     "America/Argentina/Cordoba": 'Cordoba (GMT: -3)',
     "America/Argentina/Jujuy": 'Jujuy (GMT: -3)',
     "America/Argentina/La_Rioja": 'La Rioja (GMT: -3)',
     "America/Argentina/Mendoza": 'Mendoza (GMT: -3)',
     "America/Argentina/Rio_Gallegos": 'Rio Gallegos (GMT: -3)',
     "America/Argentina/Salta": 'Salta (GMT: -3)',
     "America/Argentina/San_Juan": 'San Juan (GMT: -3)',
     "America/Argentina/San_Luis": 'San Luis (GMT: -3)',
     "America/Argentina/Tucuman": 'Tucuman (GMT: -3)',
     "America/Argentina/Ushuaia": 'Ushuaia (GMT: -3)',
     "America/Asuncion": 'Asuncion (GMT: -3)',
     "America/Bahia": 'Bahia (GMT: -3)',
     "America/Belem": 'Belem (GMT: -3)',
     "America/Cayenne": 'Cayenne (GMT: -3)',
     "America/Coyhaique": 'Coyhaique (GMT: -3)',
     "America/Fortaleza": 'Fortaleza (GMT: -3)',
     "America/Maceio": 'Maceio (GMT: -3)',
     "America/Miquelon": 'Miquelon (GMT: -3)',
     "America/Montevideo": 'Montevideo (GMT: -3)',
     "America/Paramaribo": 'Paramaribo (GMT: -3)',
     "America/Punta_Arenas": 'Punta Arenas (GMT: -3)',
     "America/Recife": 'Recife (GMT: -3)',
     "America/Santarem": 'Santarem (GMT: -3)',
     "America/Santiago": 'Santiago (GMT: -3)',
     "America/Sao_Paulo": 'Sao Paulo (GMT: -3)',
     "Antarctica/Palmer": 'Palmer (GMT: -3)',
     "Antarctica/Rothera": 'Rothera (GMT: -3)',
     "Atlantic/Stanley": 'Stanley (GMT: -3)',
     "America/Noronha": 'Noronha (GMT: -2)',
     "America/Nuuk": 'Nuuk (GMT: -2)',
     "America/Scoresbysund": 'Scoresbysund (GMT: -2)',
     "Atlantic/South_Georgia": 'South Georgia (GMT: -2)',
     "Atlantic/Azores": 'Azores (GMT: -1)',
     "Atlantic/Cape_Verde": 'Cape Verde (GMT: -1)',
     "Africa/Abidjan": 'Abidjan (GMT: +0)',
     "Africa/Bissau": 'Bissau (GMT: +0)',
     "Africa/Monrovia": 'Monrovia (GMT: +0)',
     "Africa/Sao_Tome": 'Sao Tome (GMT: +0)',
     "America/Danmarkshavn": 'Danmarkshavn (GMT: +0)',
     "Antarctica/Troll": 'Troll (GMT: +0)',
     "Atlantic/Canary": 'Canary (GMT: +0)',
     "Atlantic/Faroe": 'Faroe (GMT: +0)',
     "Atlantic/Madeira": 'Madeira (GMT: +0)',
     "Europe/Dublin": 'Dublin (GMT: +0)',
     "Europe/Lisbon": 'Lisbon (GMT: +0)',
     "Europe/London": 'London (GMT: +0)',
     "Africa/Algiers": 'Algiers (GMT: +1)',
     "Africa/Casablanca": 'Casablanca (GMT: +1)',
     "Africa/Ceuta": 'Ceuta (GMT: +1)',
     "Africa/El_Aaiun": 'El Aaiun (GMT: +1)',
     "Africa/Lagos": 'Lagos (GMT: +1)',
     "Africa/Ndjamena": 'Ndjamena (GMT: +1)',
     "Africa/Tunis": 'Tunis (GMT: +1)',
     "Europe/Andorra": 'Andorra (GMT: +1)',
     "Europe/Belgrade": 'Belgrade (GMT: +1)',
     "Europe/Berlin": 'Berlin (GMT: +1)',
     "Europe/Brussels": 'Brussels (GMT: +1)',
     "Europe/Budapest": 'Budapest (GMT: +1)',
     "Europe/Gibraltar": 'Gibraltar (GMT: +1)',
     "Europe/Madrid": 'Madrid (GMT: +1)',
     "Europe/Malta": 'Malta (GMT: +1)',
     "Europe/Paris": 'Paris (GMT: +1)',
     "Europe/Prague": 'Prague (GMT: +1)',
     "Europe/Rome": 'Rome (GMT: +1)',
     "Europe/Tirane": 'Tirane (GMT: +1)',
     "Europe/Vienna": 'Vienna (GMT: +1)',
     "Europe/Warsaw": 'Warsaw (GMT: +1)',
     "Europe/Zurich": 'Zurich (GMT: +1)',
     "Africa/Cairo": 'Cairo (GMT: +2)',
     "Africa/Johannesburg": 'Johannesburg (GMT: +2)',
     "Africa/Juba": 'Juba (GMT: +2)',
     "Africa/Khartoum": 'Khartoum (GMT: +2)',
     "Africa/Maputo": 'Maputo (GMT: +2)',
     "Africa/Tripoli": 'Tripoli (GMT: +2)',
     "Africa/Windhoek": 'Windhoek (GMT: +2)',
     "Asia/Beirut": 'Beirut (GMT: +2)',
     "Asia/Famagusta": 'Famagusta (GMT: +2)',
     "Asia/Gaza": 'Gaza (GMT: +2)',
     "Asia/Hebron": 'Hebron (GMT: +2)',
     "Asia/Jerusalem": 'Jerusalem (GMT: +2)',
     "Asia/Nicosia": 'Nicosia (GMT: +2)',
     "Europe/Athens": 'Athens (GMT: +2)',
     "Europe/Bucharest": 'Bucharest (GMT: +2)',
     "Europe/Chisinau": 'Chisinau (GMT: +2)',
     "Europe/Helsinki": 'Helsinki (GMT: +2)',
     "Europe/Kaliningrad": 'Kaliningrad (GMT: +2)',
     "Europe/Kyiv": 'Kyiv (GMT: +2)',
     "Europe/Riga": 'Riga (GMT: +2)',
     "Europe/Sofia": 'Sofia (GMT: +2)',
     "Europe/Tallinn": 'Tallinn (GMT: +2)',
     "Europe/Vilnius": 'Vilnius (GMT: +2)',
     "Africa/Nairobi": 'Nairobi (GMT: +3)',
     "Asia/Amman": 'Amman (GMT: +3)',
     "Asia/Baghdad": 'Baghdad (GMT: +3)',
     "Asia/Damascus": 'Damascus (GMT: +3)',
     "Asia/Qatar": 'Qatar (GMT: +3)',
     "Asia/Riyadh": 'Riyadh (GMT: +3)',
     "Europe/Istanbul": 'Istanbul (GMT: +3)',
     "Europe/Kirov": 'Kirov (GMT: +3)',
     "Europe/Minsk": 'Minsk (GMT: +3)',
     "Europe/Moscow": 'Moscow (GMT: +3)',
     "Europe/Simferopol": 'Simferopol (GMT: +3)',
     "Europe/Volgograd": 'Volgograd (GMT: +3)',
     "Asia/Tehran": 'Tehran (GMT: +3:30)',
     "Asia/Baku": 'Baku (GMT: +4)',
     "Asia/Dubai": 'Dubai (GMT: +4)',
     "Asia/Tbilisi": 'Tbilisi (GMT: +4)',
     "Asia/Yerevan": 'Yerevan (GMT: +4)',
     "Europe/Astrakhan": 'Astrakhan (GMT: +4)',
     "Europe/Samara": 'Samara (GMT: +4)',
     "Europe/Saratov": 'Saratov (GMT: +4)',
     "Europe/Ulyanovsk": 'Ulyanovsk (GMT: +4)',
     "Indian/Mauritius": 'Mauritius (GMT: +4)',
     "Asia/Kabul": 'Kabul (GMT: +4:30)',
     "Antarctica/Mawson": 'Mawson (GMT: +5)',
     "Antarctica/Vostok": 'Vostok (GMT: +5)',
     "Asia/Almaty": 'Almaty (GMT: +5)',
     "Asia/Aqtau": 'Aqtau (GMT: +5)',
     "Asia/Aqtobe": 'Aqtobe (GMT: +5)',
     "Asia/Ashgabat": 'Ashgabat (GMT: +5)',
     "Asia/Atyrau": 'Atyrau (GMT: +5)',
     "Asia/Dushanbe": 'Dushanbe (GMT: +5)',
     "Asia/Karachi": 'Karachi (GMT: +5)',
     "Asia/Oral": 'Oral (GMT: +5)',
     "Asia/Qostanay": 'Qostanay (GMT: +5)',
     "Asia/Qyzylorda": 'Qyzylorda (GMT: +5)',
     "Asia/Samarkand": 'Samarkand (GMT: +5)',
     "Asia/Tashkent": 'Tashkent (GMT: +5)',
     "Asia/Yekaterinburg": 'Yekaterinburg (GMT: +5)',
     "Indian/Maldives": 'Maldives (GMT: +5)',
     "Asia/Colombo": 'Colombo (GMT: +5:30)',
     "Asia/Kolkata": 'Kolkata (GMT: +5:30)',
     "Asia/Kathmandu": 'Kathmandu (GMT: +5:45)',
     "Asia/Bishkek": 'Bishkek (GMT: +6)',
     "Asia/Dhaka": 'Dhaka (GMT: +6)',
     "Asia/Omsk": 'Omsk (GMT: +6)',
     "Asia/Thimphu": 'Thimphu (GMT: +6)',
     "Asia/Urumqi": 'Urumqi (GMT: +6)',
     "Indian/Chagos": 'Chagos (GMT: +6)',
     "Asia/Yangon": 'Yangon (GMT: +6:30)',
     "Antarctica/Davis": 'Davis (GMT: +7)',
     "Asia/Bangkok": 'Bangkok (GMT: +7)',
     "Asia/Barnaul": 'Barnaul (GMT: +7)',
     "Asia/Ho_Chi_Minh": 'Ho Chi Minh (GMT: +7)',
     "Asia/Hovd": 'Hovd (GMT: +7)',
     "Asia/Jakarta": 'Jakarta (GMT: +7)',
     "Asia/Krasnoyarsk": 'Krasnoyarsk (GMT: +7)',
     "Asia/Novokuznetsk": 'Novokuznetsk (GMT: +7)',
     "Asia/Novosibirsk": 'Novosibirsk (GMT: +7)',
     "Asia/Pontianak": 'Pontianak (GMT: +7)',
     "Asia/Tomsk": 'Tomsk (GMT: +7)',
     "Antarctica/Casey": 'Casey (GMT: +8)',
     "Asia/Hong_Kong": 'Hong Kong (GMT: +8)',
     "Asia/Irkutsk": 'Irkutsk (GMT: +8)',
     "Asia/Kuching": 'Kuching (GMT: +8)',
     "Asia/Macau": 'Macau (GMT: +8)',
     "Asia/Makassar": 'Makassar (GMT: +8)',
     "Asia/Manila": 'Manila (GMT: +8)',
     "Asia/Shanghai": 'Shanghai (GMT: +8)',
     "Asia/Singapore": 'Singapore (GMT: +8)',
     "Asia/Taipei": 'Taipei (GMT: +8)',
     "Asia/Ulaanbaatar": 'Ulaanbaatar (GMT: +8)',
     "Australia/Perth": 'Perth (GMT: +8)',
     "Australia/Eucla": 'Eucla (GMT: +8:45)',
     "Asia/Chita": 'Chita (GMT: +9)',
     "Asia/Dili": 'Dili (GMT: +9)',
     "Asia/Jayapura": 'Jayapura (GMT: +9)',
     "Asia/Khandyga": 'Khandyga (GMT: +9)',
     "Asia/Pyongyang": 'Pyongyang (GMT: +9)',
     "Asia/Seoul": 'Seoul (GMT: +9)',
     "Asia/Tokyo": 'Tokyo (GMT: +9)',
     "Asia/Yakutsk": 'Yakutsk (GMT: +9)',
     "Pacific/Palau": 'Palau (GMT: +9)',
     "Australia/Darwin": 'Darwin (GMT: +9:30)',
     "Asia/Ust-Nera": 'Ust-Nera (GMT: +10)',
     "Asia/Vladivostok": 'Vladivostok (GMT: +10)',
     "Australia/Brisbane": 'Brisbane (GMT: +10)',
     "Australia/Lindeman": 'Lindeman (GMT: +10)',
     "Pacific/Guam": 'Guam (GMT: +10)',
     "Pacific/Port_Moresby": 'Port Moresby (GMT: +10)',
     "Australia/Adelaide": 'Adelaide (GMT: +10:30)',
     "Australia/Broken_Hill": 'Broken Hill (GMT: +10:30)',
     "Antarctica/Macquarie": 'Macquarie (GMT: +11)',
     "Asia/Magadan": 'Magadan (GMT: +11)',
     "Asia/Sakhalin": 'Sakhalin (GMT: +11)',
     "Asia/Srednekolymsk": 'Srednekolymsk (GMT: +11)',
     "Australia/Hobart": 'Hobart (GMT: +11)',
     "Australia/Lord_Howe": 'Lord Howe (GMT: +11)',
     "Australia/Melbourne": 'Melbourne (GMT: +11)',
     "Australia/Sydney": 'Sydney (GMT: +11)',
     "Pacific/Bougainville": 'Bougainville (GMT: +11)',
     "Pacific/Efate": 'Efate (GMT: +11)',
     "Pacific/Guadalcanal": 'Guadalcanal (GMT: +11)',
     "Pacific/Kosrae": 'Kosrae (GMT: +11)',
     "Pacific/Noumea": 'Noumea (GMT: +11)',
     "Asia/Anadyr": 'Anadyr (GMT: +12)',
     "Asia/Kamchatka": 'Kamchatka (GMT: +12)',
     "Pacific/Fiji": 'Fiji (GMT: +12)',
     "Pacific/Kwajalein": 'Kwajalein (GMT: +12)',
     "Pacific/Nauru": 'Nauru (GMT: +12)',
     "Pacific/Norfolk": 'Norfolk (GMT: +12)',
     "Pacific/Tarawa": 'Tarawa (GMT: +12)',
     "Pacific/Apia": 'Apia (GMT: +13)',
     "Pacific/Auckland": 'Auckland (GMT: +13)',
     "Pacific/Fakaofo": 'Fakaofo (GMT: +13)',
     "Pacific/Kanton": 'Kanton (GMT: +13)',
     "Pacific/Tongatapu": 'Tongatapu (GMT: +13)',
     "Pacific/Chatham": 'Chatham (GMT: +13:45)',
     "Pacific/Kiritimati": 'Kiritimati (GMT: +14)',
     UTC: 'UTC',
  },
  notificationFilters: {
    all: 'Vše',
    comments: 'Komentáře',
    mentions: 'Mentions',
    subscriptions: 'Sledováno',
  },
  rewardsTabs: {
    overview: 'Zkontrolovat-V',
    missions: 'Missions',
    badges: 'Odznaky',
  },
  seriesWatchlistLabels: {
    watching: 'sledování',
    plan_to_watch: 'Plan do Sledovat',
    completed: 'Dokončeno',
    dropped: 'Dropped',
  },
  settingsRootSections: {
    account: 'Účet & Wellbeing',
    alerts: 'Oznámení & Messaging',
    preferences: 'Preferences & Přehrávání',
    support: 'Podpora & Policies',
  },
  shopPage: {
    categories: {
      all: 'Vše',
      mascot_outfit: 'Outfits',
      avatar_frame: 'Frames',
      profile_theme: 'Themes',
      danmaku_style: 'Danmaku',
      sticker_pack: 'Stickers',
      consumable: 'Utility Items',
    },
    sortOptions: {
      featured: 'Doporučené',
      price_asc: 'Low Cena',
      price_desc: 'High Cena',
      rarity: 'Nahoře Rarity',
    },
    mascotExpressions: {
      happy: 'Happy',
      excited: 'Excited',
      angry: 'Angry',
      sad: 'Sad',
      love: 'Milovat',
      winking: 'Wink',
      surprised: 'Shocked',
      scared: 'Scared',
      sleeping: 'Sleepy',
      "thumbs-up": 'Nice',
      costume: 'Výchozí',
    },
    frameBackdrops: {
      void: 'Tmavý',
      ocean: 'oceán',
      sakura: 'Sakura',
    },
  },
  shortsFeedbackIssues: {
    stutter: 'video stuttering / načítání',
    audioSync: 'zvuk out z synchronizovat',
    blurry: 'Blurry video kvalita',
    subtitles: 'Mismatched titulky',
    buttons: 'Buttons ne responding',
    layout: 'Screen layout issue',
  },
} as const;

export const csSeed = {
  notifications: {
    n1: {
      author: 'Kagero Renderworks',
      title: 'Kagero Renderworks',
      message: 'Uploaded: Big Buck Bunny 4K 60fps — Blender Otevřen-Source Animated Film.',
      timeAgo: '16 hodiny zpět',
    },
    n2: {
      author: 'Vektor Optik Lab',
      title: 'Vektor Optik Lab',
      message: 'Uploaded: Fast pohyb Test 240 FPS & Native 120 FPS Benchmark.',
      timeAgo: '5 hodiny zpět',
    },
    n3: {
      author: 'Pro vás',
      title: 'Pro vás',
      message: 'Aurora Borealis Čas-Lapse — Northern Lights Green Sky 1080p',
      timeAgo: '35 mins zpět',
    },
    n4: {
      author: 'Pro vás',
      title: 'Pro vás',
      message: 'Hyperbubble — A Synthesizer pro Christmas [oficiální MV HD]',
      timeAgo: '7 hodiny zpět',
    },
    n5: {
      author: 'Vy received 6 do se mi líbí',
      title: 'Vy received 6 do se mi líbí',
      message: '" Detail animace v 60 FPS je úžasně ostrý!" na Big Buck Bunny 4K',
      timeAgo: '2 hodiny zpět',
    },
    n6: {
      author: 'KuroTube System',
      title: 'KuroTube Aktualizovat v1.1.7',
      message: '4K & 240 FPS video catalog a multi-window podpora jsou nyní aktivní!',
      timeAgo: '4 hodiny zpět',
    },
    n7: {
      author: 'Nadia Kirana',
      title: 'Nadia Kirana',
      message: 'Replied do váš komentář: "Naprostý souhlas, lesní scéna Spring je úchvatná!"',
      timeAgo: '1 den zpět',
    },
    n8: {
      author: 'Bagas Prakoso',
      title: 'Bagas Prakoso',
      message: 'Mentioned vy v a komentář: "@takokuro podívej se na toto 240 FPS demo"',
      timeAgo: '2 dny zpět',
    },
    welcome: {
      senderName: 'KuroTube System',
      title: 'Vítejte do KuroTube!',
      message: 'Váš tvůrce účet je ready. Prozkoumat profil features, analýzy, a nahrát váš best work.',
    },
  },
  simulatedNotifications: {
    justNow: 'Právě teď',
    uploadSintel: 'Uploaded: Sintel 1080p Blender Otevřen Movie Review!',
    mentionFractal: 'Mentioned vy v a komentář: "@takokuro podívej se na tento nový 4K 50fps fraktál!"',
    premiereWildlife: 'Started 4K 60FPS Premiéra: World Wildlife Documentary',
    likedSynth: 'Liked váš komentář: "Analogový syntezátor Hyperbubble zní úžasně"',
  },
  relativeTime: {
    justNow: 'Právě teď',
    yesterday: 'Včera',
    lastWeek: 'Minulý týden',
    lastMonth: 'Minulý měsíc',
    today: 'Dnes',
    secondsAgo: '{count}s zpět',
    minutesAgo: '{count} mins zpět',
    hoursAgo: '{count} hodiny zpět',
    daysAgo: '{count} dny zpět',
    weeksAgo: '{count} weeks zpět',
    monthsAgo: '{count} months zpět',
    yearsAgo: '{count} years zpět',
  },
  notificationDigest: {
    forYou: 'Pro vás',
    receivedLikes: 'Vy received {count} do se mi líbí',
    dailyDigest: 'Denně Digest',
    weeklyDigest: 'Týdně Digest',
    digestSummary: 'Digest souhrn',
    digestSuffix: 'Digest',
    digestCount: '{cadence} Digest: {count} updates',
    updatesFromChannels: '{count} updates z {channels} channels ({cadence}).',
    noNewUpdates: 'Ne nový updates pro {cadence} digest ({period}).',
    uploadedPrefix: 'Uploaded: ',
    mentionedPrefix: 'Mentioned vy v a komentář: ',
    repliedPrefix: 'Replied do váš komentář: ',
    likedPrefix: 'Liked váš komentář: ',
    premierePrefix: 'Started 4K 60FPS Premiéra: ',
    summaryUpdates: 'Vy mít {count} updates v toto souhrn.',
  },
  eqPresets: {
    flat: 'Flat',
    anime_ost: 'Anime OST',
    anime_vocals: 'Anime Vocals',
    voice: 'Voice Boost',
    bass_boost: 'Bass Boost',
    concert: 'Concert',
    night: 'Night režim',
  },
  shortcutActions: {
    play_pause: 'Přehrát / Pozastavit',
    seek_back: 'posun Backward',
    seek_forward: 'posun Vpřed',
    mute: 'Ztlumit zvuk',
    fullscreen: 'Celá obrazovka',
    theater: 'Theater režim',
    captions: 'Titulky / Titulky',
    danmaku: 'Toggle Danmaku',
    pip: 'Picture-v-Picture',
    volume_up: 'Hlasitost Nahoru',
    volume_down: 'Hlasitost Dolů',
    help: 'Keyboard Shortcuts',
  },
  helpCategories: {
    All: 'Vše',
    "Accessibility & Display": 'Accessibility & Zobrazit',
    "Account & Profile": 'Účet & Profil',
    "Anti-Harassment & Safety": 'Anti-Harassment & Safety',
    "Technical Support": 'Technical Podpora',
    "Interaction & Community": 'Interaction & Komunita',
    "Security & Privacy": 'Zabezpečení & Soukromí',
    "Clips" : 'Clips',
    "Clips, Notes & X-Ray": 'Clips, poznámky & X-Ray',
    "Library & Offline": 'Knihovna & Offline',
    "KuroShorts" : 'KuroShorts',
    "Subscriptions & Feed": 'Subscriptions & Feed',
    "Time Management & Wellbeing": 'Čas Management & Wellbeing',
    "Getting Started & Navigation": 'Getting Started & navigace',
    "Study Mode": 'Study režim',
    "Study Mode, Series & Circles": 'Study režim, Seriál & Circles',
    "My KuroCoin & Monetization": 'Můj KuroCoin & Monetizace',
    "Notifications & Digest": 'Oznámení & Digest',
    "Video Playback": 'video Přehrávání',
    "Search & Personalization": 'Hledat & Personalization',
    "Creator Studio": 'Studio pro tvůrce',
  },
  seedUsers: {
    adminBio: 'oficiální KuroTube Platform správce. Overseeing komunita safety a stability.',
    creatorBio: 'oficiální KuroTube Tvůrce kanál. Releasing kvalita obsah každý Saturday!',
    modBio: 'KuroTube komunita moderátor.',
    viewerBio: 'Hardcore anime fanoušek & loyal KuroTube divák.',
  },
  demoSeed: {
    deletingProgress: 'Removing demo documents v {collection}...',
    deletingMediaProgress: 'Cleaning nahoru media soubory v Úložiště /demo/...',
    deletingDone: 'Hotovo! Removed {deletedDocs} documents a {deletedFiles} /demo/ soubory.',
    chapterIntro: 'Opening & Intro',
    chapterMain: 'Main Scene',
    chapterOutro: 'souhrn & Outro',
    danmakuSmooth: 'Native {quality} • {fps} FPS stream je silky smooth!',
    danmakuSync: 'zvuk a visuals jsou perfectly synced!',
    pinnedComment: 'oficiální otevřen-licensed {quality} ({fps} FPS) stream — plays smoothly vpravo away!',
    demoGenerationAborted: 'Demo data generation byl zrušeno.',
    preparingUsers: 'Preparing demo divák účet {index}/{total}: {name}',
    preparingChannels: 'Preparing demo kanál {index}/{total}: {name}',
    preparingVideos: 'Preparing video {index}/{total}: {title}...',
    preparingShorts: 'Preparing Short {index}/{total}: {title}...',
    preparingBanners: 'Preparing doporučené banners & demo seznam videí...',
    fillDone: 'Hotovo! {videos} 16:9 otevřen-source videa & {shorts} Shorts jsou ready do sledovat.',
    playlistTitle: 'Autorská práva-Zdarma video Collection: 4K 60fps, 240fps & Animace',
    playlistDesc: 'Curated seznam videí z otevřen-source Blender 4K films, 240 FPS pohyb benchmarks, CC-Od MVs, a nature explorations.',
    banners: {
      b1Title: 'Big Buck Bunny 4K 60fps — CC-Od Otevřen Movie',
      b1Subtitle: 'Sledovat Blender Foundation 3D animace v Ultra HD 4K 60 FPS nebo data-ukládání 360p.',
      b2Title: 'Hudba Zone: Hyperbubble Synth MV & CC-Od Performances',
      b2Subtitle: 'Užívat si oficiální Creative Commons analog synthesizer hudba videa s crisp zvuk.',
      b3Title: '240 FPS pohyb Lab & 4K World Scenery',
      b3Subtitle: 'Benchmark přehrávač s native 240 FPS streams, 4K 50 FPS fractals, a Full HD Aurora Borealis.',
    },
  },
  demoVtt: {
    welcome: 'Vítejte do KuroTube: {title}',
    opening: 'Opening sequence featuring crisp visual framing a balanced zvuk.',
    mainScene: 'Presenting main scene synchronized accurately s přehrávání.',
    motionClarity: 'Notice pohyb clarity, barva grading, a smooth scene transitions.',
    adaptivePlayback: 'Adaptive přehrávání keeps titulky tightly aligned s každý timestamp.',
    switchTracks: 'Přepnout mezi Demo tracks nebo AI translations kdykoli z subtitle nabídka.',
    closing: 'Approaching closing segment a souhrn highlights.',
    thanks: 'Děkujeme pro sledování {title} na KuroTube.',
  },
  stage11Seed: {
    serAzureSynopsis: 'A cyberpunk oceán explorer\'s expedition through sunken tower ruins do recover lost fragments z world memory.',
    serSakuraSynopsis: 'A musical anime seriál o aplikaci an electronic synth producer duo blending tradiční melodies s modern beats.',
    ssnAzure1Synopsis: ' beginning z descent into first abyssal zone.',
    ssnAzure2Synopsis: 'Confrontation v tower core v 8,000 meters depth.',
    epAz101Title: 'Gate z Modrý oceán',
    epAz101Synopsis: 'Kuro unseals first oceán tower a discovers a mysterious vocal signal.',
    epAz102Title: 'Echoes v Glass Corridor',
    epAz102Synopsis: 'First encounter s guardian z underwater corridor.',
    epAz201Title: 'Awakening z Neon Reactor',
    epAz201Synopsis: 'Entering sekunda sezóna s a nový navigace system a twin challenges.',
    epSk101Title: 'First Note v Shibuya',
    epSk101Synopsis: 'Debut rooftop stage performance v dusk.',
    relAzEp3Title: 'Symphony z Deep Aktuální',
    relSkEp2Title: 'Spring Night Resonance',
    relAzEp4Title: 'Světlý v Trench\'s Konec',
    reqJaNote: 'Full Japanese titulky needed s opening dialogue timing.',
    reqIdNote: 'Indonesian voiceover dubbing pro epizoda 2 lore narration.',
    ievDecisionTitle: 'Azure Tower Crossroads',
    ievDecisionPrompt: 'Vyberte dive route pro další scene:',
    ievChoiceCorridor: 'Zadejte Glass Corridor (0:14)',
    ievChoiceReactor: 'Dive into Neon Reactor (0:02)',
    ievQuizTitle: 'oceán Lore Kvíz',
    ievQuizPrompt: 'Co je main energy source uvnitř Deep Azure Tower?',
    ievQuizExplanation: ' Modrý Resonance Core maintains deep-sea pressure stability.',
    ievQuizChoiceA: 'Modrý Resonance Core',
    ievQuizChoiceB: 'Red Volcanic Crystal',
    ievQuizChoiceC: 'South Cloud Turbine',
  },
  communityDemoPosts: [
    {
      id: 'demo_c1',
      text: 'Behind scenes z Epizoda 02 "Starlight Journey": sunset sky coloring a neon glow lighting mít nyní entered finále compositing. Děkujeme vše pro váš patience!',
      createdAt: '2h zpět',
      likes: 428,
      commentsCount: 36,
      imageUrl: './thumbnails/demo_vid_01.jpg',
      sampleReplies: [
        {
          id: 'r1',
          author: 'Renji Animace',
          text: ' lighting gradients look so alive! Cannot wait pro vydání.',
          time: '1h zpět',
        },
        {
          id: 'r2',
          author: 'Mika_Ch',
          text: 'Bude tam být a behind--scenes breakdown z compositing tým too?',
          time: '42m zpět',
        },
      ],
    },
    {
      id: 'demo_c2',
      text: 'Nápověda nás vybrat konec-z-měsíc special na KuroTube! winning možnost bude jít straight into production s studio tým Příští týden.',
      createdAt: '1d zpět',
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Živé otázky a odpovědi s animačním týmem", votes: 315 },
        { id: "opt3", label: "3D Character Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: 'r3',
          author: 'KaitoBeats',
          text: 'Voted pro Acoustic Remix MV! Mít měl original na opakovat.',
          time: '18h zpět',
        },
      ],
    },
    {
      id: 'demo_c3',
      text: ' background skóre a opening motiv archive pro "Neo Tokyo Dream" je nyní K dispozici v master zvuk kvalita directly uvnitř kanál seznamy videí.',
      createdAt: '4d zpět',
      likes: 319,
      commentsCount: 27,
      imageUrl: './thumbnails/demo_vid_08.jpg',
      sampleReplies: [
        {
          id: 'r4',
          author: 'SoraSynth',
          text: ' bass mastering a ambient pads sound crystal vymazat na headphones.',
          time: '3d zpět',
        },
      ],
    },
    {
      id: 'demo_c4',
      text: 'Prospěl(a) 1,000 sledující together s komunita! Každý komentář, piece z zpětná vazba, a zobrazit z podpora fuels náš commitment do independent animace kvalita.',
      createdAt: '1w zpět',
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: 'r5',
          author: 'Hana_Art',
          text: 'Congrats na milestone! udržet creating pro animace komunita.',
          time: '5d zpět',
        },
      ],
    },
    {
      id: 'demo_c5',
      text: 'My jsou preparing nový multi-jazyk subtitle podpora pro náš classic epizoda archive. Pusťte any jazyk requests nebo glossary fixes vy chtít added pod.',
      createdAt: '2w zpět',
      likes: 245,
      commentsCount: 63,
      imageUrl: './thumbnails/demo_vid_09.jpg',
      sampleReplies: [
        {
          id: 'r6',
          author: 'Natsume_Sub',
          text: 'Dual-line Indonesian a Japanese titulky podle být super užitečné pro studying!',
          time: '1w zpět',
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
      "May",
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
      "Kuro loves you! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Thank you for petting me! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: 'Happy! (≧▽≦)♡',
      sad: 'Sad... (╥﹏╥)',
      scared: 'Spooked! (⊙д⊙)',
      angry: 'Feisty! (ง •̀_•́)ง',
      jealous: 'Jealous! (¬_¬\')',
      love: 'Full z milovat! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)',
      excited: 'Super hyped! ヽ(>∀<☆)ノ',
      winking: 'Winking! (｡•̀ᴗ-)✧',
      thinking: 'Pondering anime... (￣ω￣;)',
      "thumbs-up": 'Skvělé! (๑˃ᴗ˂)ﻭ',
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: csVideos,
  legal: csLegal,
  zones: csZones,
  settingsSchema: csSettingsSchema,
  helpTopics: csHelpTopics,
  catalogs: csCatalogs,
  services: csServices,
  analytics: csAnalytics,
  ui: csUi,
} as const;

export const csDynamic: Record<string, string> = {
  welcomeUser: 'Vítejte, {username}',
  videosAvailable: '{count} videa K dispozici',
  downloadedFile: 'Stažen {fileName}',
  externalLinkWarning: 'Vy jsou leaving {brand} pro a third-party site. Vytvořit sure vy trust toto domain před entering osobní informace nebo passwords.',
  channelNoVideosInCategory: 'Ne videa nalezeno v "{category}".',
  memoriesWatchedYearsAgoOne: '{channelName} • Watched {yearsAgo} rok zpět',
  memoriesWatchedYearsAgoOther: '{channelName} • Watched {yearsAgo} years zpět',
  memoriesYearsAgoGroupOne: '{yearsAgo} Rok Zpět ({year})',
  memoriesYearsAgoGroupOther: '{yearsAgo} Years Zpět ({year})',
  memoriesYearsAgoHeaderOne: '{yearsAgo} Rok Zpět • {year}',
  memoriesYearsAgoHeaderOther: '{yearsAgo} Years Zpět • {year}',
  memoriesItemCountOne: '{count} memory',
  memoriesItemCountOther: '{count} memories',
  wantTo: 'Chtít do {resolvedAction}?',
  stepOf3AccountPersonalization: 'krok {step} z 3: Účet Personalization',
  copiedToClipboard: '{label} zkopírováno do clipboard',
  views: '{formattedViews} zhlédnutí',
  followers: '{formattedSubs} sledující',
  posts: '{channelTitle} Posts',
  postsBy: 'Posts od {channelTitle}',
  voted: 'Voted: {label}',
  inviteCodeCopied: 'Invite kód {inviteCode} zkopírováno!',
  approved: '{displayName} schváleno.',
  roleChangedTo: 'Role changed do {nextRole}.',
  feedUrlCopied: '{format} feed URL zkopírováno',
  xmlFileDownloaded: '{format} XML soubor downloaded',
  subscribeRssOrAtomFor: 'Odebírat RSS nebo Atom pro {targetTitle}',
  rssAtomFeed: 'RSS & Atom Feed {targetTitle}',
  totalPublicItems: 'Celkem veřejné items: {totalItems}',
  xmlPreview: 'XML Náhled ({format})',
  downloadXml: 'Stáhnout.{format}.xml',
  opmlImportFollowedDuplicateFailed: 'OPML Import: +{subscribedCount} followed, {duplicateCount} duplicate, {failedCount} selhalo',
  xxeAntiSsrfValidationActiveMax: 'XXE & anti-SSRF validation aktivní • Max {value1} outlines per import',
  extraOutlinesExceededTheLimitAnd: '{truncatedCount} extra outlines exceeded {maxLimit} limit a byli skipped.',
  confirmImportChannels: 'Potvrdit Import ({readyCount} Channels)',
  importResultSucceededDuplicateFailed: 'Import Result: {subscribedCount} succeeded • {duplicateCount} duplicate • {failedCount} selhalo',
  retryFailedItems: 'Opakovat {retryableFailedItemsCount} Selhalo Items',
  guides: '{helpTopicsCount} Guides',
  searchFromHelpGuidesEG: 'Hledat z {helpTopicsCount} nápověda guides (e.g. 4K, subtitle, účet, stáhnout)...',
  tryChangingYourSearchKeywordOr: 'Zkusit changing váš hledat keyword nebo vyberte another category z {helpTopicsCount} K dispozici topics.',
  showAll: 'Zobrazit Vše ({helpTopicsCount})',
  steps: '{stepsCount} kroky',
  loadMoreRemaining: 'Načíst další ({visibleCount} remaining)',
  kidsProfileCreated: 'Kids profil "{kidsName}" vytvořen!',
  uploading: 'Nahrávání {bannerProgress}%',
  links: '{linksCount} odkazy',
  swappedWith: 'Swapped "{keyName}" s "{conflictLabel}".',
  shortcutUpdatedTo: 'Shortcut aktualizován do "{keyName}"',
  lowContrast1451: 'Low contrast ({contrast}:1 < 4.5:1 WCAG AA).',
  securityScore100: 'Zabezpečení Skóre: {score}/100',
  activeSessions: 'Aktivní Sessions ({sessionsCount})',
  youCanChangeYourNicknameAgain: 'Vy může změnit váš nickname znovu v {cooldownDaysLeft} den(s).',
  cooldownNoteD: 'Cooldown note: {cooldownDaysLeft}d',
  saveDateOfBirthAs: 'Uložit Datum narození jako "{value1}"?',
  avgMinDaily: 'Avg {avgMinutes} min denně',
  everyMin: 'Každý {breakIntervalMinutes} min',
  getAllYourNotificationsAsA: 'Získat vše váš oznámení jako a denně digest v {value1}. Klepněte do přizpůsobit delivery čas.',
  silenceNotificationsDuringTapToCustomize: 'Silence oznámení během {value1} – {value2}. Klepněte do přizpůsobit čas.',
  currentBrowserPermission: 'Aktuální oprávnění prohlížeče: {notifPerm}',
  browserNotificationPermission: 'Oprávnění prohlížeče pro oznámení: {res}',
  cleared: 'Cleared {value1}',
  thisClearsTemporaryThumbnailsSearchCache: 'Toto clears temporary thumbnails, hledat cache, a runtime caches (~{value1}). Váš saved offline downloads a účet přihlášení stay intact.',
  effectiveCapP: 'Effective cap: {effectiveRes}p',
  removeDownloadedVideoSFromThis: 'Odebrat {count} downloaded video(s) ({value2}) z toto zařízení? Online záložky a seznamy videí stay intact.',
  feedbackReceivedRefThankYouFor: 'Zpětná vazba received (Ref: {feedbackSubmittedRef}). Děkujeme pro helping improve KuroTube!',
  updated: 'Aktualizován {name}',
  muted: '{authorName} ztlumeno.',
  blocked: '{authorName} blokováno.',
  postIn: 'Post v {circleName}',
  imageAttachments9: 'Obrázek Attachments ({totalImages}/9)',
  pollOptions5: 'Anketa Options ({pollOptionsCount}/5)',
  option: 'možnost {value1}',
  attachScene: 'Attach scene {value1}',
  scene: 'Scene {value1}',
  startAt: 'Začít v {formattedTs}',
  experimentStatusUpdated: 'Experiment status aktualizován ({action}).',
  passedWithNoCriticalIssuesWarning: 'Prospěl(a) s ne critical issues ({warning} upozornění(s))',
  aspectResolutionContrastHeuristicsOverlapCps: 'Aspect/rozlišení/contrast heuristics + overlap & {subtitleMaxCpsWarn} CPS limit',
  contributionApprovedAddedAsAnOfficial: 'Contribution "{label}" schváleno & added jako an oficiální track! (+50 EXP pro {contributorName})',
  xRayCardApprovedPublished: 'X-Ray karta "{title}" schváleno & publikováno.',
  editDetails: 'Upravit details {title}',
  play: 'Přehrát {title}',
  searchLanguagesEnglishIndonesian: 'Hledat {WORLD_LANGUAGESCount}+ languages (English, Indonesian, 日本語, العربية...)',
  close: 'Zavřít {title}',
  videos: '{value1} videa',
  originalVideoLanguageLanguages: 'Original video Jazyk ({WORLD_LANGUAGESCount}+ Languages)',
  lyrics: 'Lyrics ({value1})',
  dubbing: '{value1} Dubbing',
  version: '{value1} Version',
  supports1UpToGlobalLanguages: 'Podporuje více než {WORLD_LANGUAGESCount}+ globálních jazyků',
  lyrics_2: 'Lyrics ({lyricsCount})',
  languages: '{WORLD_LANGUAGESCount}+ languages',
  captionValidationCuesMaxChSec: 'Titulky Validation: {cuesCount} cues • Max {maxCps} ch/sec',
  orAutoGenerateAiSubtitlesIn: 'Nebo automaticky-generate AI Titulky v any z {WORLD_LANGUAGESCount}+ languages:',
  generateAiSubtitles: 'Generate AI Titulky ({value1})',
  lines: '{linesCount} lines',
  previewS: 'Náhled @ {value1}s',
  tipUploadRepeatedlyToAddUp: 'Tip: Nahrát repeatedly do přidat nahoru do {WORLD_LANGUAGESCount}+ languages, nebo vyberte multiple soubory v jednou (suffixes líbí se ',
  tipAddVideoVersionsInUp: 'Tip: Přidat video versions v nahoru do {WORLD_LANGUAGESCount}+ languages nebo nahrát multiple soubory v jednou.',
  attachedTracks: 'Attached Tracks ({tracksCount})',
  deleteTrack: 'Smazat track {label}',
  uploadThumbnailsForUpToViewer: 'Nahrát thumbnails pro nahoru do {WORLD_LANGUAGESCount}+ divák languages (Volitelné)',
  uploadYourOwnCustomThumbnailImages: 'Nahrát váš own vlastní miniatura obrázky per jazyk (nahoru do {WORLD_LANGUAGESCount}+ global languages). Thumbnails v feed & přehrávač automatically shodují divák\'s app nebo zařízení jazyk.',
  addLanguageThumbnailAttached: 'Přidat Jazyk Miniatura ({entriesCount} attached)',
  replaceThumbnailImage: 'Replace Miniatura Obrázek ({selectedLang})',
  thumbnailTranslations: 'Miniatura Translations ({entriesCount})',
  replaceImage: 'Replace {langCode} obrázek',
  deleteThumbnailTranslation: 'Smazat miniatura překlad {langCode}',
  noActiveWebhookIsSubscribedTo: 'Ne aktivní webhook je odebíráno do {eventType}.',
  webhookSDelivered: '{delivered} webhook(s) delivered.',
  uploading_2: 'Nahrávání {value1}%...',
  isLiveNow: '{hostName} je živě nyní!',
  visibilityUpdatedForVideos: 'Viditelnost aktualizován pro {selectedIdsCount} videa',
  zoneUpdatedForVideos: 'Zone aktualizován pro {selectedIdsCount} videa',
  videosDeleted: '{selectedIdsCount} videa smazán',
  select: 'Vyberte {title}',
  deleteText: 'Smazat {title}',
  commentsOnYourVideos: 'Komentáře na Váš Videa ({commentsCount})',
  danmakuOnYourVideos: 'Danmaku na Váš Videa ({danmakuListCount})',
  yourPlaylists: 'Váš seznamy videí ({playlistsCount})',
  deletePlaylist: 'Smazat seznam videí {title}',
  communityPosts: 'Komunita Posts ({postsCount})',
  seriesCreated: 'Seriál "{title}" vytvořen!',
  seasonAdded: 'Sezóna {nextNum} added!',
  seasonTitle: 'Sezóna {value1} název',
  remixFrom: 'Remix z {value1}{title}{value3}',
  audioSpeedX: 'zvuk: {selectedAudioTitle} ({artist}) • Rychlost {speedMultiplier}x',
  remixOf: 'Remix z {title}',
  shortsDurationSeconds15To180: 'Shorts délka {durationLimitSec} sekundy (15 do 180 sekundy)',
  uploadIsReadyToEditDetails: 'Nahrát "{title}" je ready do upravit details',
  uploadSPausedTapResumeTo: '{interruptedCount} nahrát(s) pozastaveno. Klepněte Pokračovat do pokračovat saved chunks.',
  languageThumbnailReadyToSave: 'Jazyk miniatura ({langCode}) ready do uložit',
  languageThumbnailsReadyToSave: '{addedCount} jazyk thumbnails ready do uložit',
  thumbnailTranslationRemoved: 'Miniatura překlad ({langCode}) removed',
  playlistCreated: 'Seznam videí "{title}" vytvořen',
  trackAdded: '{type} track "{label}" added',
  lyricsTrackSaved: 'Lyrics track "{label}" saved!',
  audioDescription: 'zvuk Popis {langDisplay}',
  signLanguage: 'Sign Jazyk {langDisplay}',
  multiLanguageTracksAdded: '{createdListCount} multi-jazyk {type} tracks added',
  aiSubtitlesGenerated: 'AI titulky ({label}) generated',
  more: '{value1} (+{value2} více)',
  tags: 'Štítky ({parsedTagCount})',
  mentioning: 'Mentioning {value1}',
  sponsoredBy: 'Sponzorováno od {paidPromotionBrand}',
  multiLanguage: 'Multi-jazyk ({WORLD_LANGUAGESCount}+)',
  subtitles: '{subtitleTracksListCount} titulky ({value2})',
  tracks: '{audioTracksListCount} tracks ({value2})',
  videos_2: '{videoTracksListCount} videa ({value2})',
  languages_2: '{localizedLangCodesCount} languages ({value2})',
  chapters: '{chaptersCount} kapitoly • {title}',
  cardsEndScreens: '{videoCardsCount} karty • {endScreensCount} konec screens',
  criticalIssuesBlockingPublish: '{criticalCount} critical issues blocking publikovat',
  warnings: '{warningCount} warnings {value2}',
  cardPublishedToXRay: 'karta "{title}" publikováno do X-Ray!',
  endSecondsMaxS: 'Konec (sekundy, max {value1}s)',
  activeChapters: 'Aktivní Kapitoly ({mergedChaptersCount})',
  communitySuggestions: 'Komunita Suggestions ({pendingOrOtherCount})',
  playlistCreatedVideoSaved: 'Seznam videí "{title}" vytvořen & video saved!',
  scanWithAPhoneCameraTo: 'Scan s a telefon camera do otevřen video directly{value1}.',
  sendReaction: 'Send {label} reaction',
  capacityParticipantsMinToTalk: 'Capacity {previewCount}/{VOICE_ROOM_MAX_PEERS} participants (min {VOICE_ROOM_MIN_PEERS} do talk)',
  microphone: 'Microphone {value1}',
  waitingForOtherParticipantsToJoin: 'Waiting pro other participants do join (min {VOICE_ROOM_MIN_PEERS} participants pro aktivní call).',
  doneDemoVideosShortsCreated: 'Hotovo! {createdVideos} demo videa & {createdShorts} Shorts vytvořen.',
  demoDocsFilesDeleted: '{deletedDocs} demo docs & {deletedFiles} soubory smazán.',
  feedbackStatusUpdatedTo: 'Zpětná vazba status aktualizován do "{nextStatus}".',
  videoPublished: 'video "{title}" publikováno!',
  olderDemoVideosDetectedPress: '{demoStatus} older demo videa zjištěno. Press ',
  filterShopItems: 'Filtr {gShopItemsCount} shop items...',
  unfollowed: 'Unfollowed {channelTitleText}',
  following: 'Sledováno {channelTitleText}',
  playing: 'Přehrává se: {title}',
  playingShort: 'Přehrává se Short: {title}',
  videoDownloadedPToOfflineLibrary: 'Video ({effectivePx}p) staženo do knihovny bez připojení!',
  membersOwner: '{membersCount} členové • #{topicTag} • Vlastník: {ownerName}',
  shareAPostIn: 'Sdílet a post v {name}...',
  writeAMessageSlowModeS: 'Psát a message (slow režim {slowModeSec}s)...',
  roomCreated: 'Room #{name} vytvořen!',
  circleCreated: 'Circle "{name}" vytvořen!',
  membersPosts: '{membersCount} členové • {postsCount} posts • #{topicTag}',
  likeClip: 'Líbí se clip {title}',
  shareClip: 'Sdílet clip {title}',
  deleteClip: 'Smazat clip {title}',
  removedFromOfflineStorage: '"{title}" removed z offline úložiště',
  playingAllOfflineVideosVideos: 'Přehrává se vše offline videa ({filteredVideosCount} videa)',
  offlineSuggestionsMatchingYourQualityPreference: 'Offline návrhy odpovídající tvé preferenci kvality ({effectiveDownloadPx}p)',
  allOfflineVideosWillBeRemoved: 'Vše {videosCount} offline videa ({totalUsedFormatted}) bude být removed z místní úložiště na toto zařízení.',
  noTopicsMatchedTryAnotherKeyword: 'Ne topics matched "{searchQuery}". Zkusit another keyword, procházet vše guides, nebo použít kontakt formulář pod.',
  browseAllTopics: 'Procházet Vše Topics ({helpTopicsCount})',
  browseAllKurotubeHelpGuides: 'Procházet Vše {helpTopicsCount} KuroTube Nápověda Guides',
  exploreFullscreenDirectoryWithCategoryFilters: 'Prozkoumat celá obrazovka directory s {helpCategoriesCount} category filters a instant hledat',
  reportSavedRefThankYou: 'Nahlásit saved (Ref: {submittedTicketRef}). Děkujeme!',
  guideSteps: '{stepsCount} guide kroky',
  step: 'krok {step}: {title}',
  relatedTopicsIn: 'Related Topics v {value1}',
  noNonDemoActivityHistoryYet: 'Zatím žádné non-demo activity historie yet v {year}. Sledovat original uploaded videa, vytvořit clips, nebo uložit poznámky do automatically fill váš KuroWrapped.',
  versionUpdated: 'Version {value1} · Aktualizován {value2}',
  memoriesFromPastYearS: '{totalItems} memories z {groupsCount} past rok(s)',
  noMemoriesForYet: 'Zatím žádné memories pro {monthDayLabel} yet',
  noMemoriesInThisCategoryFor: 'Ne memories v toto category pro {monthDayLabel}.',
  memoryCardPreview: 'Memory karta Náhled {year}',
  blocked_2: '{name} blokováno.',
  notificationsFromMuted: 'Oznámení z "{author}" ztlumeno',
  channelRuleForUpdated: 'Kanál rule pro {author} aktualizován.',
  noNotificationsFoundFor: 'Ne oznámení nalezeno pro "{searchKeyword}".',
  muteNotifications: 'Ztlumit {author} oznámení',
  hiddenVideos: 'Skryto Videa ({vaultVideoIdsCount})',
  hiddenPlaylists: 'Skryto seznamy videí ({vaultPlaylistIdsCount})',
  backTo: 'Zpět do {backLabel}',
  duetFrom: 'Duet z {originalChannelName}',
  comments: 'Komentáře ({commentsCount})',
  maximumSourceResolution: 'Maximum source rozlišení ({sourceWidth}×{sourceHeight})',
  selectVideoFor: 'Vyberte video pro {label}',
  pause: 'Pozastavit {label}',
  unmute: 'Unmute {label}',
  speed: 'Rychlost {label}',
  mascotAnimation: 'Maskot Animace {value1}',
  expressionSelected: 'Výraz vybráno: {expr}',
  postsDiscussingThisTopic: '{postsCount} posts discussing toto topic',
  noPostsYetFor: 'Zatím žádné posts yet pro #{cleanTag}',
  beTheFirstToStartA: 'Být first do začít a discussion s #{cleanTag}.',
  limitM: 'Limit {dailyLimitMinutes}m',
  dailyLimitOfMinutesReachedToday: 'Denně limit z {dailyLimitMinutes} minuty reached dnes. Consider taking a short break.',
  gentleReminderAfterExceedingDailyDuration: 'Gentle připomenutí po exceeding denně délka ({dailyLimitMinutes} min)',
  kuroBreakReminderMin: 'Kuro Break připomenutí ({breakIntervalMinutes} min)',
  switchedTo: 'Switched do @{username} ({role})',
  role: 'Role @{username} -> {newRole}',
  deleteDocument: 'Smazat document {path}?',
  collectionIsEmpty: 'Collection "{activeCollection}" je prázdné.',
  inbox: 'Inbox ({emailsCount})',
  invalidTimestampOnLine: 'Neplatné timestamp na line "{line}".',
  linesExceedTheReadingSpeedThreshold: '{fastCuesCount} lines exceed reading rychlost threshold z {maxCpsThreshold} chars/sec (max {maxCps} chars/sec).',
  aRequestForThisVideoAlready: 'A {type} request ({cleanLang}) pro toto video již exists na board.',
  thisRequestIsCurrentlyBeingWorked: 'Toto request je aktuálně being worked na od {value1}.',
  requestTimedOutAfterMs: 'Request timed out po {timeoutMs}ms',
  attemptLimitReachedDeliveryMovedTo: 'Attempt limit ({maxAttempts}/{maxAttempts2}) reached — delivery moved do Dead Letter status.',
  requiresAtLeastLevelToUnlock: 'Requires v least Úroveň {minLevel} do unlock toto item.',
  accountTemporarilyLockedDueToToo: 'Účet temporarily uzamčen due do too many selhalo pokusů. Zkuste do prosím znovu v {remainingMinutes} minuty.',
  tooManyFailedAttemptsAccountLocked: 'Too many selhalo pokusů. Účet je uzamčen pro {LOCKOUT_MINUTES} minuty.',
  incorrectPasswordRemainingAttempts: 'Nesprávný heslo. Remaining pokusů: {attempts}',
  usernameIsAlreadyTakenPleaseChoose: 'Uživatelské jméno @{username} je již obsazeno. Prosím vyberte another uživatelské jméno.',
  emailIsAlreadyRegisteredPleaseSign: 'E-mail {email} je již registrováno. Prosím Přihlásit se nebo použít another e-mail.',
  usernameIsAlreadyTaken: 'Uživatelské jméno @{cleanUsername} je již obsazeno.',
  securityPolicyAccessDeniedOn: '[Zabezpečení Policy] Přístup odepřen na {collection}:{action} - {message}',
  documentSizeKbExceedsTheKb: 'Document velikost ({value1} KB) exceeds {maxDocumentSizeKb} KB limit',
  roleDoesNotHavePermissionFor: 'Role \'{currentRole}\' dělá ne mít permission pro action \'{action}\'',
  totpVerificationTemporarilyLockedMinUse: 'TOTP ověření temporarily uzamčen ({mins} min). Použít a Passkey nebo Recovery Kód.',
  kurotubeReleaseScheduleForEpisode: 'KuroTube vydání naplánovat pro {seriesTitle} Epizoda {episodeNumber}',
  repostedSPost: 'Reposted @{authorName}\'s post',
  officialCommunityForFans: 'oficiální komunita pro {cleanName} fans.',
  youAreMutedInThisCircle: 'Vy jsou ztlumeno v toto Circle ({mins} min remaining).',
  messageContainsABlockedWordIn: 'Message contains a blokováno word v toto Circle ({value1}).',
  slowModeEnabledSWaitS: 'Slow režim Povoleno ({slowModeSec}s). Wait {waitSec}s více.',
  yourAppealWasApproved: 'Váš appeal byl schváleno ({value1}).',
  yourAccountIsCurrentlySuspendedSubmit: 'Váš účet je aktuálně pozastaven ({value1}). Submit an appeal v Appeals tab.',
  pleaseSelectAValidFile: 'Prosím vyberte a valid {value1} soubor.',
  invalidTimezone: 'Neplatné časové pásmo: {timezone}',
  uploadedBy: '{cleanTitle} — Uploaded od {title}.',
  commentExceedsTheLevelCharacterLimit: 'Komentář exceeds Úroveň {realLevel} character limit ({cleanCount}/{maxChars} chars). Increase váš EXP Úroveň pro longer komentáře.',
  multiPartSeriesParts: 'Multi-Část Seriál ({partDocsCount} Části)',
  endTimeSExceedsVideoDuration: 'Konec čas ({value1}s) exceeds video délka ({value2}s).',
  timeRangeOverlapsWithOtherCard: 'Čas range overlaps s {overlappingCount} other karta(s) ({value2}).',
  viewAllDetails: 'Zobrazit vše {totalCount} details',
  playingAllVideos: 'Přehrává se vše ({displayedVideosCount} videa)',
  videoDownloadedPToOfflineCollection: 'Video ({effectivePx}p) staženo do kolekce bez připojení!',
  m: '{val}M',
  k: '{val}K',
  hrs: '{formatted} hrs',
  mAgo: '{mins}m zpět',
  hAgo: '{hrs}h zpět',
  dAgo: '{days}d zpět',
  wAgo: '{weeks}w zpět',
  moAgo: '{months}mo zpět',
  helloEveryoneWelcomeToTheOfficial: 'Dobrý den everyone! Vítejte do oficiální {channelTitle} komunita space. Sdílet váš epizoda ideas nebo oblíbené topics zde!',
  seekS: 'posun -/+ {doubleTapSeekSeconds}s',
  unlocked: '{unlockedCount}/{achievementsCount} Odemčen',
  all: 'Vše ({achievementsCount})',
  unlocked_2: 'Odemčen ({unlockedCount})',
  unlockedOn: 'Odemčen na {unlockedDateText}',
  pinToProfileShowcase3: 'Pin do Profil Přehlídka ({showcasedIdsCount}/3)',
  day: 'Den {day}',
  d: 'D{day}',
  claimDayReward: 'Claim Den {activeDayNumber} Odměna',
  lvDanmaku: 'Lv.{level} Danmaku!',
  previewColor: 'Náhled barva {hex}',
  missions: '{filteredMissionsCount} Missions',
  switchedTo_2: 'Switched do {displayName}!',
  switchedToProfile: 'Switched do profil: {value1}',
  profilesInThisAccount: 'Profiles v Toto Účet ({displayName})',
  kuroRecommends: 'Kuro recommends: "{title}"!',
  kuroMood: 'Kuro mood: {next}',
  activeWatchSessionM: 'Aktivní sledovat session: {value1}m',
  pet: 'Pet ({petCount})',
  levelExp: 'Úroveň {level} EXP',
  enterPinForToUnlock: 'Zadejte PIN pro {displayName} do unlock',
  sLoopReadyToSave: '{durationSec}s loop ({extension}) ready do uložit!',
  sMax5s: '{loopDuration}s (max 5s)',
  recordingLoop: 'Recording Loop... {value1}%',
  recordSLoop: 'Record {loopDuration}s Loop',
  save: 'Uložit {extension}',
  sClipIsReadyToShare: '{spanSec}s clip ({value2} - {value3}) je ready do sdílet!',
  imageAttached: '{extBadge} Obrázek Attached',
  revealAll: 'Reveal Vše ({hiddenSpoilerCount})',
  scheduledTimeCapsules: 'Naplánováno Čas Capsules ({timeCapsulesCount})',
  totalReplies: 'Celkem {totalReplyCount} Odpovědi',
  contributionSubmittedForCreatorReview: '{trackType} contribution ({language}) submitted pro tvůrce review!',
  votedFor: 'Voted pro "{title}"',
  playReel: 'Přehrát Reel ({playableClipsCount})',
  clipByLikes: 'Clip od {creatorName} • {value2} do se mi líbí',
  step_2: 'krok {value1}',
  switchedToInstrumentalTrack: 'Switched do instrumental track: {label}',
  totalEpisodes: 'Celkem {episodesCount} epizody',
  bookmarkLabelAt: 'Záložka popisek v {value1}',
  selectColor: 'Vyberte barva {hex}',
  writeMarkdownNoteAtBoldCode: 'Psát Markdown note v {value1}... (**bold**, `kód`, - list)',
  qrCodeFor: 'QR Kód pro {title}',
  by: 'od {creatorName}',
  showingInfoAt: 'Zobrazuje se informace v {value1}',
  infoCardsAcrossThisVideo: '{publishedCardsCount} informace karty napříč toto video',
  all_2: 'Vše ({publishedCardsCount})',
  kFollowers: '{value1}K sledující',
  resume: 'Pokračovat {resumeLabel}',
  watched: '{progressPct}% watched',
  importCompletePlaylistsChannels: 'Import dokončen: +{importedPlaylists} seznamů videí, +{res} kanálů',
  playlistCreated_2: 'Seznam videí "{clean}" vytvořen!',
  releases: '{dayItemsCount} Releases • {value2}',
  noScheduledEpisodesFor: 'Ne naplánováno epizody pro {value1}.',
  frameOwnedBonusCoins: ' (Frame owned: +{value1} bonus Mince)',
  dayCheckInCoinsExp: 'Den {streakDays} Zkontrolovat-V! +{rewardCoins} Mince, +{rewardExp} EXP{freezeNote}{fallbackNote}',
  missionClaimedCoinsExp: 'Mission claimed! +{rewardCoins} Mince & +{rewardExp} EXP',
  showcaseUpdated3: 'Přehlídka aktualizován ({nextCount}/3)',
  searchResults: 'Výsledky vyhledávání: "{query}"',
  resultsFoundAcrossTitleDescriptionTags: '{totalCount} výsledky nalezeno (napříč název, popis, štítky, a Název kanálu)',
  rated10: 'Rated {score}/10!',
  watchEp: 'Sledovat Ep {episodeNumber}',
  yourCurrentRating10: 'Váš aktuální hodnocení: {score}/10',
  purchasedWithVirtualCoins: 'Purchased "{name}" s Virtual Mince!',
  activated: 'Aktivován "{itemTitle}"!{bonusSuffix}',
  collectionItems: 'Collection: {size} / {all} items',
  streakShieldXArmed: 'Série Shield: {freezeReserveCount}x Armed',
  activeX: 'Aktivní x{consumableQty}',
  armedX: 'Armed x{consumableQty}',
  buyMoreX: 'Buy Více ({consumableQty}x)',
  loadMoreRemaining_2: 'Načíst další ({displayedItemsCount} remaining)',
  sentStickerX: 'Odeslán "{selectedLabel}" sticker ({value2}x)',
  ownedX: 'Owned: {itemQty}x',
  active: 'Aktivní ({badgeTag})',
  useX: 'Použít ({itemQty}x)',
  youVeWatchedMinutesOfShorts: 'vy\'ve watched {value1} minuty z Shorts dnes (limit: {tmSettings} min).',
  mobileDataActiveCappedAtP: 'mobilní data aktivní · Capped v {maxResolutionPx}p',
  intervalDEf: 'Interval {value1}d • EF {value2}',
  mViews: '{val}M zhlédnutí',
  kViews: '{val}K zhlédnutí',
  views_2: '{n} zhlédnutí',
  following_2: 'Sledováno {title}!',
  unfollowed_2: 'Unfollowed {title}',
  manage: 'Manage {title}',
  dailyLimitOfMinReachedMin: 'Denně limit z {dailyLimitMinutes} min reached ({todayMinutes} min dnes). Consider taking a short break.',
  playbackPreferencesRememberedFor: 'Přehrávání preferences remembered pro {channelName}',
  remotePlaybackReadyTapBelowTo: 'Remote Přehrávání ready ({value1}). Klepněte pod do vybrat a target screen.',
  savedOffline: 'Saved offline ({fileSizeFormatted})',
  spoilerDanmakuHiddenShow: '{hiddenDanmuCount} Spoiler Danmaku skryto • Zobrazit',
  fastReadCps: 'Fast přečteno • {cueCps} cps',
  skipped: 'Skipped {label}',
  resumedFrom: 'Resumed z {value1}',
  sleepTimerSetForMin: 'spánek časovač sada pro {val} min',
  kuroAudioFxProfileSavedWeb: 'Kuro zvuk FX: {preset} (profil saved; Web zvuk EQ aktivní na místní streams)',
  kuroAudioFx: 'Kuro zvuk FX: {preset}',
  subtitles_2: 'Titulky: {value1}',
  aiSubtitles: 'AI Titulky: {code}',
  pathMap: 'Path Map ({stepsCount})',
  sendDanmuAt: 'Send danmu v {value1}...',
  blocked_3: '{authorName} blokováno',
  muted_2: '{authorName} ztlumeno',
  clippedByFromOriginalVideo: 'clipped od {creatorName} z original video',
  following_3: 'Sledováno {title}',
  streamingOverCellularPEnableData: 'Streaming nad cellular ({maxResolutionPx}p). Povolit data Ukládání v Nastavení do conserve mobilní data.',
  messagesHeldForModeratorReviewS10: '{heldPremiereChatsCount} messages held pro moderátor review (S10-01).',
  by_2: 'od {contributorName}',
  reportTrack: 'Nahlásit track {label}',
  allZones: 'Vše Zones ({ZONESCount})',
  topZone: 'Nahoře {nameEn} Zone',
  zone: '{nameEn} Zone',
  seriesInZone: 'Seriál v {nameEn} Zone',
  circlesInZone: 'Circles v {nameEn} Zone',
  twoStepVerificationPassedWelcomeBack: 'Two-krok ověření prospěl(a). Vítejte zpět, {displayName}!',
  signedInWithGoogleAs: 'Signed v s Google jako {displayName}!',
  welcomeBackToKurotube: 'Vítejte zpět do KuroTube, {displayName}!',
  clipYouMadeFrom: 'Clip vy vytvořeno z {videoTitle}',
  favoriteClipFrom: 'Oblíbené clip z {videoTitle}',
  badgeExp: 'Odznak +{rewardExp} EXP',
  totalMemoriesSavedOnKurotube: 'Celkem {itemsCount} memories saved na KuroTube',
  invalidIanaTimeZoneValidExample: 'Neplatné IANA Časové pásmo: "{nextTz}". Valid example: Asia/Jakarta.',
  from: '{uniqueItemsCount} {noun} z {author}',
  noNewUpdatesForDigest: 'Ne nový updates pro {value1} digest ({periodKey}).',
  updatesFromChannels: '{entriesCount} updates z {size} channels ({value3}).',
  digestUpdates: '{value1} Digest: {entriesCount} updates',
  dHM: '{days}d {hours}h {mins}m',
  hMS: '{hours}h {mins}m {secs}s',
  mS: '{mins}m {secs}s',
  mAgo_2: '{diffMin}m zpět',
  hAgo_2: '{diffHour}h zpět',
  dAgo_2: '{diffDay}d zpět',
  wAgo_2: '{diffWeek}w zpět',
  moAgo_2: '{diffMonth}mo zpět',
  yAgo: '{diffYear}y zpět',
  minsHrs: '{totalMinutes} mins ({totalHours} hrs)',
  daysVideos: '{activeDays} dny • {videosCount} videa',
  clipsNotes: '{clipsCreatedCount} clips • {notesSavedCount} poznámky',
  views_3: '{views} zhlédnutí',
  mSubscribers: '{val}M odběratelé',
  kSubscribers: '{val}K odběratelé',
  subscribers: '{count} odběratelé',
  formatNotSupportedMedia: 'Formát "{name}" není podporován. Použij MP4, WebM, MOV, MKV nebo M4V.',
  fileZeroBytesMedia: 'Soubor "{name}" je 0 bytes nebo corrupted.',
  fileSizeExceedsLimitMedia: 'Velikost z "{name}" ({size}) exceeds {maxSize} nahrát limit.',
  fileAlreadyInQueueMedia: 'Soubor "{name}" s same velikost je již v fronta.',
  etaSecondsLeft: '{secs}s vlevo',
  etaMinsSecs: '{mins}m {secs}s',
  etaHoursMins: '{hours}h {mins}m',
  studyVocabAlreadyExists: '"{word}" již exists — poznámky & context aktualizován!',
  studyVocabSaved: '"{word}" saved do Vocabulary & Flashcards!',
};

export const csPhrases = {
  navigation: {
    msg_1Champion: '#1 Champion',
    msg_12ZoneCategories: '12 Zone Kategorie',
    adminDashboard: 'Admin Nástěnka',
    adminPanel: 'Admin Panel',
    adminPanelUpload: 'Admin Panel & Nahrát',
    allCircles: 'Vše Circles →',
    allSeries: 'Vše Seriál →',
    allZones: 'Vše Zones',
    antiCheatVerifiedRespectsPrivacyOpt: 'Anti-cheat ověřeno & respects soukromí opt-out nastavení.',
    backFromSearch: 'Zpět z hledat',
    bedtimeMode: 'Bedtime režim',
    bottomNavigationError: 'Dole navigace Chyba',
    channelProfile: 'Kanál & Profil',
    closeIncognitoInfo: 'Zavřít incognito informace',
    creatorStudio: 'Studio pro tvůrce',
    creatorsLikes: 'Tvůrci (do se mi líbí)',
    creatorsViews: 'Tvůrci (Zhlédnutí)',
    demoSeederModerationBanners: 'Demo Seeder, Moderation & Banners',
    drawerMenuError: 'zásuvka nabídka Chyba',
    exitIncognitoMode: 'Exit Incognito režim',
    exitedIncognitoMode: 'Exited Incognito režim',
    explore: 'Prozkoumat',
    explore12CuratedContentCategoriesTop: 'Prozkoumat 12 curated obsah kategorie & nahoře leaderboards.',
    failedToLoadPage: 'Nepodařilo se načíst stránku',
    gamificationOverlayError: 'Gamification Overlay Chyba',
    guest: 'Host',
    guestMode: 'Host režim',
    headerError: 'Header Chyba',
    incognito: 'Incognito',
    incognitoModeActive: 'Incognito režim Aktivní',
    incognitoModeStatus: 'Incognito režim Status',
    introSplashError: 'Intro Splash Chyba',
    kurotubeAnimeMusicCreativeVideo: 'KuroTube — Anime, Hudba & Creative video',
    kurotubeHome: 'KuroTube Domů',
    leaderboard: 'Žebříček',
    localDataEmailInspector: 'místní data & e-mail inspector',
    mainNavigation: 'Main navigace',
    manageVideosBranding: 'Manage videa & branding',
    memories: 'Memories',
    messages: 'Messages',
    miniplayerError: 'Miniplayer Chyba',
    monthly: 'Měsíčně',
    mostCommented: 'Most Commented',
    multiAccountKidsProfile: 'Multi-účet & Kids Profil',
    myNotes: 'Můj poznámky',
    navigationDrawer: 'navigace zásuvka',
    noVerifiedLeaderboardEntriesForThis: 'Ne ověřeno žebříček entries pro toto filtr yet.',
    noVideosAvailableToRankIn: 'Ne videa K dispozici do hodnocení v toto category yet.',
    noVideosFoundInThisSub: 'Ne videa nalezeno v toto sub-category yet.',
    openMessages: 'Otevřen Messages',
    openNavigationDrawer: 'Otevřen navigace zásuvka',
    openNotifications: 'Otevřen Oznámení',
    openZone: 'Otevřen Zone',
    privacySettings: 'Soukromí Nastavení',
    profile: 'Profil',
    rankings: 'Rankings',
    releaseSchedule: 'Vydání Naplánovat',
    removeHistory: 'Odebrat historie',
    searchHistory: 'Hledat Historie',
    searchSuggestions: 'Hledat Suggestions',
    skipToMainContent: 'Přeskočit do main obsah',
    subCategories: 'sub-kategorie',
    switchText: 'Přepnout',
    system: 'System',
    timeManagement: 'Čas Management',
    topVideos: 'Nahoře Videa',
    topZoneSeries: 'Nahoře Zone Seriál',
    trackContributions: 'Track Contributions',
    trackTopScoringVideosAcrossAll: 'Track nahoře scoring videa napříč vše 12 zones',
    trendingSearches: 'Trendy Searches',
    uploadAiSubtitlesAnalytics: 'Nahrát, AI titulky & analýzy',
    userProfileMenu: 'Uživatel Profil nabídka',
    videosFound: 'videa nalezeno',
    viewHub: 'Zobrazit Hub',
    viewWeeklyTopRankings: 'Zobrazit Týdně Nahoře Rankings',
    viewersExp: 'Diváci (EXP)',
    youHaveSignedOutOfYour: 'Vy mít signed out z váš účet.',
    yourCollection: 'Váš Collection',
    zonesRankings: 'Zones & Rankings',
  },
  settings: {
    current: '(Aktuální)',
    msg_2faSessionsPin: '2FA, sessions, PIN',
    msg_48DigitPin: '4–8 digit PIN',
    msg_5BandCustomEqualizerDb: '5-Band Vlastní Equalizer (dB)',
    msg_6DigitCode: '6-digit kód',
    msg_7Days: '7 Dny',
    msg_7DayWatchActivity: '7-Den Sledovat Activity',
    aboutAiDubbing: 'O aplikaci AI Dubbing',
    aboutAiTranslation: 'O aplikaci AI překlad',
    aboutKurotube: 'O aplikaci KuroTube',
    accentColor: 'Accent Barva',
    accessibility: 'Accessibility',
    accessibilityPlayer: 'Accessibility přehrávač',
    accountSubProfiles: 'Účet & Sub-Profiles',
    accountWellbeing: 'Účet & Wellbeing',
    accountDataExported: 'Účet data exported',
    accountSecurity: 'Zabezpečení účtu',
    accountSecurityNotification: 'Zabezpečení účtu notification',
    accountUnblocked: 'Účet unblocked',
    activeDaysVideos: 'Aktivní Dny & Videa',
    activeMode: 'Aktivní režim:',
    activityOnMyChannel: 'Activity na Můj kanál',
    activityOnMyComments: 'Activity na můj komentáře',
    add: 'Přidat',
    addAShortBio: 'Přidat a short bio...',
    addBlockedKeyword: 'Přidat blokováno keyword...',
    addPasskey: 'Přidat Passkey',
    addToVault: 'Přidat do Vault',
    admin: 'Admin',
    advancedSettings: 'Advanced Nastavení',
    advancedSettingsHdrFps: 'Advanced Nastavení (HDR & FPS)',
    after10Seconds: 'Po 10 sekundy',
    after30Seconds: 'Po 30 sekundy',
    after5Seconds: 'Po 5 sekundy',
    afterAddingMessagesContainingBlockedWords: 'Po adding, messages containing blokováno words bude ne longer být přijato',
    afterEnablingMessagesFromNonFollowers: 'Po enabling, messages z non-sledující bude být folded into non-sledující messages folder',
    afterEnablingOnlyReceivePrivateMessages: 'Po enabling, only receive soukromé messages, danmu, a komentáře z followed uživatelé, a ne longer receive @ mentions.',
    afterTurningOffTheAppHomepage: 'Po turning off, APP domovská stránka bude ne longer zobrazit numeric reminders.',
    aiTranslation: 'AI překlad',
    all: 'Vše',
    allBlockedAccountsUnblocked: 'Vše blokováno accounts unblocked',
    allNotes: 'Vše poznámky',
    allOfflineDownloadsDeleted: 'Vše offline downloads smazán.',
    allResolutions: 'Vše Resolutions',
    allVideosAreAlreadyInThe: 'Vše videa jsou již v Vault.',
    allowTimelineReactionsAndStickerResponses: 'Povolit timeline reactions a sticker responses na váš komentáře',
    alwaysAutoPlay: 'Vždy Automaticky-Přehrát',
    alwaysShowCaptionsWhenAvailable: 'Vždy zobrazit titulky kdy K dispozici',
    alwaysTranslatePosts: 'Vždy translate posts',
    alwaysZoomSoThatVideosFill: 'Vždy zoom so do videa fill screen v full screen',
    animeDramaUpdateReminders: 'Anime/drama aktualizovat reminders',
    antiHarassmentInteraction: 'Anti-Harassment & Interaction',
    appSharingPreferences: 'App & Sharing Preferences',
    appLanguage: 'App Jazyk',
    appLockPin: 'App Lock PIN',
    appLockPinSaved: 'App Lock PIN saved',
    appearanceThemeStudio: 'Vzhled & Motiv Studio',
    appliesToDoubleTapLeftRight: 'Applies do dvojitý-klepněte vlevo/vpravo gestures a keyboard posun arrows (5–60 sekundy).',
    applyForCertification: 'Použít pro Certification',
    asc: 'Asc',
    aspectRatio: 'Aspect Ratio',
    attachDiagnosticLogSummary: 'Attach diagnostic log souhrn',
    attachScreenshot: 'Attach Screenshot',
    attachedScreenshotPreview: 'Attached screenshot náhled',
    audioSoundEffects: 'zvuk & Sound Effects',
    audioDescription: 'zvuk Popis',
    audioMode: 'zvuk režim',
    audioQuality: 'zvuk kvalita',
    audioOnlyBandwidthMode: 'zvuk-Only Bandwidth režim',
    auditEntries: 'Audit entries',
    autoHighQualityOnWiFi: 'Automaticky (High kvalita na Wi-Fi, normal na mobilní data)',
    autoFpsWatchdogGuard: 'Automaticky FPS Watchdog Guard',
    autoFixContrast: 'Automaticky-fix Contrast',
    autoFullscreenOnVideoPage: 'Automaticky-celá obrazovka na video stránka',
    autoFullscreenPlaybackOnVideoPage: 'Automaticky-celá obrazovka přehrávání na video stránka',
    autoPlayNext: 'Automaticky-přehrát Další',
    autoPlayOnVideoPage: 'Automaticky-přehrát na video stránka',
    autoPlaySingleColumnVideosIn: 'Automaticky-přehrát jednosloupcový videa v dynamický/activity stránky',
    autoPlayUnderMobileData: 'Automaticky-Přehrát pod mobilní data',
    autoPrepareInstallationPackagesOnWi: 'Automaticky-Prepare Installation Packages na Wi-Fi',
    automaticallyAdjustsSettingsToSaveMobile: 'Automatically adjusts nastavení do uložit mobilní data',
    automaticallyOpensAMiniWindowWhen: 'Automatically opens a mini window kdy switching out z app do pokračovat přehrává se videa/živě streams',
    automaticallyTranslatesVideoTitlesDescriptionsAnd: 'Automaticky překládá názvy videí, popisy a příspěvky do tvého zvoleného jazyka aplikace, když je podporován.',
    autoplayNextVideo: 'Automaticky přehrát další video',
    autoplaySettings: 'Automatické přehrávání Nastavení',
    availableStorage: 'K dispozici úložiště',
    availableStorageUsed: 'K dispozici úložiště použito',
    avatar: 'avatar',
    avatarCroppedAndUpdated: 'avatar cropped a aktualizován',
    avatarRemoved: 'avatar removed',
    back: 'Zpět',
    backToHelpPolicy: 'Zpět do Nápověda & Policy',
    backToResolution: 'Zpět do rozlišení',
    backToSettings: 'Zpět do nastavení',
    backToSettings_2: 'Zpět do Nastavení',
    backgroundPlay: 'Background Přehrát',
    backgroundPlayback: 'Background Přehrávání',
    backspace: 'Backspace',
    bedtimeModeDimUiPauseAutoplay: 'Bedtime režim (Dim UI & Pozastavit Automatické přehrávání)',
    bedtimeScheduleSaved: 'Bedtime naplánovat saved',
    bedtimeSnoozedFor10Minutes: 'Bedtime snoozed pro 10 minuty',
    bilingualSubtitles: 'Bilingual Titulky',
    bio: 'Bio',
    bioSaved: 'Bio saved',
    blocked: 'Blokováno',
    blocklist: 'seznam blokování',
    blueYellowFilter: 'Modrý/Yellow filtr',
    blurEpisodeSpoilersDanmakuPlotLeaks: 'Blur epizoda spoilers & danmaku plot leaks automatically.',
    breakTimeLimits: 'Break & čas limits',
    breakReminderInterval: 'Break připomenutí interval',
    breakReminderUpdated: 'Break připomenutí aktualizován',
    buildLoyaltyPointsDuringBroadcastsTo: 'vybudovat loyalty body během broadcasts do climb kanál supporter board a zobrazit tier odznaky. Disabling toto hides váš hodnocení a odemčen odznaky.',
    bypassesDnd: 'Bypasses DND',
    cacheDownloads: 'Cache & downloads',
    cancel: 'Zrušit',
    canvasIsUnavailable: 'Canvas je Nedostupné.',
    captionFileContentIsEmpty: 'Titulky soubor obsah je prázdné.',
    captionFontSize: 'Titulky písmo Velikost',
    capture: 'Capture',
    castExternalPlayback: 'Cast & External Přehrávání',
    castToTvExternalDisplay: 'Cast do TV / External Zobrazit',
    category: 'Category',
    centerOfImage: 'Střed z obrázek',
    certificationRequestSubmittedForReview: 'Certification request submitted pro review.',
    changePassword: 'Změnit heslo',
    channel: 'Kanál',
    channelSettings: 'Nastavení kanálu',
    charging: 'Charging',
    chartRange: 'Chart range',
    chatMessages: 'Chat messages',
    checkForUpdates: 'Zkontrolovat pro Updates',
    checkingAppLockStatus: 'Checking App Lock status...',
    chooseDemoDubbingEmbeddedAudioTrack: 'Vyberte Demo dubbing (embedded zvuk track) nebo AI Dubbing (živě translated voiceover). Dubbing selections nikdy alter subtitle nastavení.',
    choosePhoto: 'Vyberte fotografie',
    clearCache: 'Vymazat Cache',
    clearStorageSpace: 'Vymazat Úložiště Space',
    clip: 'Clip',
    clipboardAutoJump: 'Clipboard Automaticky-Jump',
    clipsNotes: 'CLIPS & poznámky',
    close: 'Zavřít',
    closeOpenModalOrMenu: 'Zavřít otevřen modal nebo nabídka',
    collapseUnfollowedUserMessages: 'Collapse unfollowed uživatel messages',
    collectSteadyAccountExpBonusesWhile: 'Collect steady účet EXP bonuses while tuned v do aktivní KuroTube streams.',
    colorBookmarks: 'Barva Záložky',
    colorFilters: 'Barva Filters',
    colorTheme: 'Barva Motiv',
    comment: 'Komentář',
    communityChaptersSkip: 'Komunita Kapitoly & Přeskočit',
    communityGuidelines: 'Pokyny pro komunitu',
    compact: 'Compact',
    completedKurotubeProfileNickname: 'Dokončeno KuroTube profil & nickname',
    confirm: 'Potvrdit',
    confirmDateOfBirth: 'Potvrdit Datum narození',
    contactEmailOptional: 'Kontakt E-mail (volitelné)',
    contacts: 'Kontakty',
    contentRecommendation: 'obsah Recommendation',
    continueAudioWhenSwitchingTabsMinimizing: 'Pokračovat zvuk kdy switching tabs/minimizing',
    continuePlayingVideoAudioWhenThe: 'Pokračovat přehrává se video zvuk kdy screen je uzamčen nebo app je v background',
    continuousCare: 'Continuous Care',
    copied: 'Zkopírováno',
    copyLink: 'Kopírovat odkaz',
    copyLinkForExternalPlayer: 'Kopírovat odkaz pro External přehrávač',
    copyVideoLink: 'Kopírovat video Odkaz',
    cornerCompanionBuddy: 'roh Companion Buddy',
    couldNotAccessClipboard: 'Mohl ne přístup clipboard.',
    couldNotCheckUpdatesRightNow: 'Mohl ne zkontrolovat updates vpravo nyní.',
    creator: 'Tvůrce',
    creatorAssistant: 'Tvůrce Assistant',
    cropProfileAvatar: 'Crop Profil avatar',
    currentPassword: 'Aktuální heslo',
    currentlyActive: 'Aktuálně Aktivní',
    custom: 'Vlastní',
    customMinutes: 'vlastní minuty',
    customMinutes1600: 'Vlastní minuty (1–600):',
    customSpeed: 'Vlastní Rychlost',
    custom_2: 'Vlastní:',
    customizePlaybackKeysAnytimeUnderSettings: 'přizpůsobit přehrávání keys kdykoli pod Nastavení → Přehrávání → přehrávač.',
    customizeQuietSoundsWindow: 'přizpůsobit Quiet Sounds Window',
    customizeScheduledDigestTime: 'přizpůsobit Naplánováno Digest Čas',
    dailyDeliveryTime: 'Denně Delivery Čas',
    dailyLimit: 'Denně limit',
    dailyLimitDuration: 'Denně limit délka',
    dailyLimitSettingsSaved: 'Denně limit Nastavení bylo uloženo',
    dailyWatchLimit: 'Denně Sledovat Limit',
    danmakuOpacity: 'Danmaku Opacity',
    danmuQuickSelectFeature: 'Danmu Quick Vyberte Feature',
    danmuSettings: 'Danmu Nastavení',
    danmuToggleStatusChangesWillSync: 'Danmu toggle status změny bude synchronizovat do vše videa na toto zařízení',
    dataMonitoringControl: 'data monitoring & control',
    dataSavingMode: 'data ukládání režim',
    dateOfBirth: 'Datum narození',
    dateOfBirthUpdated: 'Datum narození aktualizován',
    day: 'Den',
    defaultImageQuality: 'Výchozí Obrázek Kvalita',
    defaultKidsProfileRatingLimit: 'Výchozí Kids Profil Hodnocení Limit',
    defaultPipSize: 'Výchozí PiP velikost',
    defaultPlaybackSpeed: 'Výchozí Přehrávání Rychlost',
    defaultSettings: 'Výchozí nastavení',
    deleteAllDownloads: 'Smazat vše downloads',
    deleteAllDownloads_2: 'Smazat vše Downloads?',
    deleteNote: 'Smazat note',
    desc: 'Desc',
    describeWhatHappenedOrWhatYou: 'Describe co happened nebo co vy suggest...',
    details: 'Details',
    deuteranopiaGreenWeak: 'Deuteranopia (Green-Weak)',
    deviceLabel: 'zařízení popisek',
    deviceNotificationSettings: 'zařízení Notification Nastavení',
    diagnosticSnapshotCopiedToClipboard: 'Diagnostic snapshot zkopírováno do clipboard.',
    digest: 'Digest',
    digestGenerated: 'Digest generated',
    digitalWellbeing: 'Digital Wellbeing',
    directMessageReadReceipts: 'Direct Message Přečteno Receipts',
    directMessageSmartFilter: 'Direct Message Smart Filtr',
    disable: 'Zakázat',
    disableSoundsVibrations: 'Zakázat sounds & vibrations',
    disableTotp: 'Zakázat TOTP',
    disabled: 'Zakázáne',
    dismiss: 'Dismiss',
    dismissNotification: 'Dismiss notification',
    display: 'Zobrazit',
    displayAccessibilityControlsInThePlayer: 'Zobrazit accessibility ovládací prvky v přehrávač',
    displayArea: 'Zobrazit Area',
    displayQuickMediaPlaybackStatusIn: 'Zobrazit quick media přehrávání status v notification bar.',
    doNotDisturb: 'Dělat ne Disturb',
    doNotRemind: 'Dělat ne Remind',
    done: 'Hotovo',
    doubleClickThePipToAdjust: 'dvojitý-klikněte PiP do adjust jeho velikost',
    doubleTapToSeek: 'dvojitý-klepněte do posun',
    download: 'Stáhnout',
    downloadHelp: 'Stáhnout nápověda',
    downloadOverWiFiOnly: 'Stáhnout nad Wi-Fi only',
    downloadQuality: 'Stáhnout kvalita',
    downloadVideosToSdCard: 'Stáhnout videa do SD karta',
    dynamicRangeSdrHdr: 'dynamický Range (SDR / HDR)',
    editPlayer: 'Upravit přehrávač',
    editShortcuts: 'Upravit shortcuts',
    eligibilityChecklist: 'Eligibility Checklist',
    enableAppLockPinFirst: 'Povolit App Lock PIN First',
    enableBedtimeSchedule: 'Povolit bedtime naplánovat',
    enableBreakReminder: 'Povolit break připomenutí',
    enableClickableSubtitlesForFeedback: 'Povolit clickable titulky pro zpětná vazba',
    enableDailyLimit: 'Povolit denně limit',
    enableDanmu: 'Povolit Danmu',
    enableEnhancedSecurity: 'Povolit Enhanced Zabezpečení',
    enableGyroscopeRotation: 'Povolit gyroscope rotation',
    enableHttpsPlayback: 'Povolit HTTPS Přehrávání',
    enableKeywordFilter: 'Povolit keyword filtr',
    enableLiveDanmakuByDefault: 'Povolit živě Danmaku od výchozí',
    enableToMoveSubtitles: 'Povolit do přesunout titulky',
    enableWebPush: 'Povolit Web Push',
    enabled: 'Povoleno',
    endOfEpisode: 'Konec z epizoda',
    endOfEps: 'Konec z Eps',
    endTime: 'Konec Čas',
    endTimeHhMm: 'Konec Čas (HH:MM)',
    enhancedStageWidthClarity: 'Enhanced stage width & clarity',
    enterAppLockPin: 'Zadejte App Lock PIN',
    enterParentalAppLockPin: 'Zadejte Parental / App Lock PIN',
    enterYourAppLockPin: 'Zadejte váš App Lock PIN...',
    episodes: 'Epizody',
    equalizerPreset: 'Equalizer Preset',
    error: 'Chyba',
    everyone: 'Everyone',
    exportJson: 'Export JSON',
    exportOpml: 'Export OPML',
    externalAutoPip: 'External Automaticky PiP',
    eyeProtectionMode: 'Eye Protection režim',
    failedProcessingAvatarImage: 'Selhalo zpracování avatar obrázek.',
    failedSubmittingFeedback: 'Selhalo submitting zpětná vazba.',
    failedToGenerateKurowrappedCard: 'Nepodařilo se vygenerovat kartu KuroWrapped.',
    failedToVerifyPin: 'Nepodařilo se ověřit PIN.',
    fast: 'Fast',
    favoriteCreators: 'Oblíbené Tvůrci',
    feedbackCategory: 'Zpětná vazba category',
    feedbackSavedAdminsCanReviewIt: 'Zpětná vazba saved! Admins může review do v Admin Panel.',
    female: 'Female',
    fill: 'Fill',
    filterHoldSuspiciousMessages: 'Filtr & hold suspicious messages',
    filterBlockedUsers: 'Filtr blokováno uživatelé',
    filterBlockedUsers_2: 'Filtr blokováno uživatelé...',
    filterOpenSourceLicenses: 'Filtr otevřen-source licenses',
    filterPackages: 'Filtr packages...',
    findAnswersToYourQuestionsAbout: 'Najít odpovědi do váš otázky o aplikaci downloading videa',
    fineTuneSpeed01x80x: 'Fine-tune Rychlost (0.1x–8.0x)',
    fit: 'Fit',
    focusedMidRangeDialogueClarity: 'Focused mid-range dialogue clarity',
    followed: 'Followed',
    followedUsers: 'Followed Uživatelé',
    followingNotifications: 'Sledováno oznámení',
    fontSize: 'písmo Velikost',
    forColorBlindness: 'Pro barva-blindness',
    forConsistentSecurityPrivateVaultShares: 'Pro konzistentní zabezpečení, Soukromé Vault shares váš App Lock PIN — tam je ne separate PIN. Povolit App Lock PIN v Účet & Zabezpečení Nastavení před opening Vault.',
    frameRateFps: 'Frame Ohodnotit (FPS)',
    free: 'zdarma',
    full: 'Full',
    fullShareTimestampQrEmbed: 'Full Sdílet, Timestamp QR & Vložit',
    gender: 'Gender',
    generateDigestNow: 'Generate Digest Nyní',
    gotIt: 'Získáno do',
    grayscale: 'Grayscale',
    greenRedFilter: 'Green/Red filtr',
    half: 'Half',
    helpCenterFaq: 'Nápověda Střed (FAQ)',
    hideGuide: 'Skrýt "?" Guide',
    hideFineTune01x80x: 'Skrýt Fine-tune (0.1x–8.0x)',
    hidePlayerControls: 'Skrýt přehrávač ovládací prvky',
    high: 'High',
    historyAutoDelete: 'Historie Automaticky-Smazat',
    homepageAutoPlay: 'domovská stránka Automaticky-přehrát',
    horizontal: 'Horizontal',
    ignore: 'Ignore',
    imageWatermarkSettings: 'Obrázek vodoznak nastavení',
    importOpml: 'Import OPML',
    inReview: 'V Review',
    inAppMini: 'V-App Mini',
    inAppNotificationBanner: 'V-app notification banner',
    inAppTopBannerReminders: 'V-app nahoře banner reminders',
    inPlayerShortcutCheatSheet: 'V-přehrávač Shortcut Cheat Sheet',
    incognitoActive: 'Incognito aktivní',
    incognitoBrowsingMode: 'Incognito Browsing režim',
    incorrectAppLockPin: 'Nesprávný App Lock PIN.',
    incorrectPinOrDoesNotMatch: 'Nesprávný PIN nebo dělá ne shodují App Lock.',
    incorrectPin: 'Nesprávný PIN.',
    informationCenter: 'Informační centrum',
    installKurotubeApp: 'Install KuroTube App',
    interactionNotification: 'Interaction Notification',
    interactionNotifications: 'Interaction Oznámení',
    internalAutoPip: 'Internal Automaticky PiP',
    invalidCode: 'Neplatný kód',
    invalidDate: 'Neplatné datum',
    ipLocationDisplay: 'IP Místo Zobrazit',
    issueDescription: 'Issue Popis',
    keepEnabled: 'udržet Povoleno',
    keepLikedVideosPrivate: 'udržet Oblíbená videa soukromé',
    keepSavedPlaylistsPrivate: 'udržet saved seznamy videí soukromé',
    keepSubscriptionsPrivate: 'udržet subscriptions soukromé',
    keyboardShortcuts: 'Keyboard Shortcuts',
    kidsProfileWeeklyReport: 'Kids Profil Týdně Nahlásit',
    kurotubeRealStatsNoDemoData: 'KuroTube • Real Stats (Ne Demo data)',
    kurotubeCertification: 'KuroTube Certification',
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: 'KuroTube Certification confirms authentic tvůrci, original channels, a trusted partners.',
    kurotubeLinkDetected: 'KuroTube odkaz zjištěno',
    kurotubeLocked: 'KuroTube Uzamčen',
    kurotubeViewer: 'KuroTube Divák',
    language: 'Jazyk',
    large: 'Large',
    largeSubtitles: 'Large Titulky',
    last7Days: 'Last 7 dny',
    layoutDensity: 'Layout Density',
    legalHelpAppInfo: 'Legal, Nápověda & App Informace',
    like: 'Líbí se',
    likes: 'do se mi líbí',
    listLoop: 'List loop',
    liveChat: 'Živý chat',
    liveGiftStickerHighlights: 'Živě dárek & sticker highlights',
    liveSensorActive: 'Živě Sensor Aktivní',
    liveWatchExpBonus: 'Živě sledovat EXP bonus',
    loadingYourSavedPreferences: 'Načítání váš saved preferences...',
    lock: 'Lock',
    lockNow: 'Lock Nyní',
    longPressToSpeedUp: 'Long press do rychlost nahoru',
    loopPlayback: 'Loop přehrávání',
    low: 'Low',
    male: 'Male',
    manageNotificationDeliveryForEachSubscribed: 'Manage notification delivery pro each odebíráno kanál.',
    manageSubProfilesAccount: 'Manage Sub-Profiles & Účet',
    manualBedtimeModeTurnedOff: 'Manual Bedtime režim turned off',
    markerColor: 'Marker barva:',
    masterSwitchForReceivingNotifications: 'Master přepnout pro receiving oznámení',
    maxAvatarSizeIs5Mb: 'Max avatar velikost je 5 MB.',
    medium: 'Medium',
    mentions: 'Mentions',
    messageBlocklistKeywords: 'Message seznam blokování klíčová slova',
    messageReceptionSettings: 'Message Reception Nastavení',
    min: 'min',
    minDay: 'min/den',
    minutes: 'minuty',
    minutes_2: 'Minuty',
    mirrorFlip: 'Mirror Flip',
    mobileDataUsageReminder: 'mobilní data usage připomenutí',
    morePlaybackSettings: 'Více přehrávání nastavení',
    motionAnimations: 'pohyb & Animations',
    motionActive: 'pohyb Aktivní',
    mutedPlaybackInFeedsOverWi: 'Ztlumeno přehrávání v feeds nad Wi-Fi only',
    never: 'Nikdy',
    neverMind: 'Nikdy Mind',
    newBadges: 'nový odznaky',
    newFollowers: 'nový Sledující',
    newPasswordMin8Chars: 'Nové heslo (min 8 chars)',
    newVersionAvailable: 'nový version K dispozici',
    nickname: 'Nickname',
    nicknameMustBe224Characters: 'Nickname musí být 2–24 znaků.',
    nicknameSaved: 'Nickname saved',
    no: 'Ne',
    noAdditionalPlaylistsAvailable: 'Ne additional seznamy videí K dispozici.',
    noBlockedAccountsYet: 'Zatím žádné blokováno accounts yet.',
    noKidsProfileConfiguredYetCreate: 'Zatím žádné kids profil configured yet. Vytvořit a Kids sub-profil v Profil stránka do monitor child-specific týdně reports.',
    noLoop: 'Ne loop',
    noMatchingSettingsFound: 'Ne matching nastavení nalezeno.',
    noNotesOrBookmarksSavedYet: 'Zatím žádné poznámky nebo záložky saved yet.',
    noPlaylistsInsidePrivateVaultYet: 'Zatím žádné seznamy videí uvnitř Soukromé Vault yet.',
    noRealActivityYet: 'Zatím žádná skutečná aktivita',
    noValidWebvttSrtTimestampCues: 'Ne valid WebVTT/SRT timestamp cues nalezeno (format: HH:MM:SS.mmm --> HH:MM:SS.mmm).',
    noVideosInsidePrivateVaultYet: 'Zatím žádné videa uvnitř Soukromé Vault yet.',
    nonBinary: 'Non-binary',
    normal: 'Normal',
    normalLessDataFasterLoading: 'Normal (Méně data, faster načítání)',
    notInterested: 'ne Interested',
    notesMarkdown: 'poznámky (Markdown)',
    notesBookmarks: 'poznámky & Záložky',
    notifications: 'Oznámení',
    notifyMeAboutActivityFromThe: 'Upozorňovat mě na aktivitu z kanálů, které odebírám',
    notifyMeAboutCommentsAndOther: 'Notify mně o aplikaci komentáře a other activity na Můj kanál nebo videa',
    notifyMeAboutRepliesLikesAnd: 'Notify mně o aplikaci odpovědi, do se mi líbí, a other activity na můj komentáře, a activity na můj posts na other channels',
    notifyMeOfNewProductUpdates: 'Notify mně z nový product updates a announcements',
    notifyMeOfPromotionalContentAnd: 'Notify mně z promotional obsah a offerings, líbí se členové-only perks',
    notifyMeOfSuggestedPostsFor: 'Notify mně z suggested posts pro Můj kanál',
    notifyMeOfVideosIMight: 'Notify mně z videa Já mohl podle líbí se based na co Já sledovat',
    notifyMeWhenIReceiveA: 'Notify mně kdy Já receive a nový odznak',
    notifyMeWhenOthersMentionMy: 'Notify mně kdy others mention Můj kanál',
    notifyMeWhenOthersShareRemix: 'Notify mně kdy others sdílet, remix, nebo respond do můj obsah na jejich channels',
    notifyMeWithRecommendedTrendsAnd: 'Notify mně s recommended trends a ways do vytvořit',
    nowPlaying: 'Právě se přehrává',
    off: 'Off',
    offerAQuickPromptToOpen: 'Offer a quick výzva do otevřen KuroTube video odkazy zjištěno v váš clipboard.',
    offlineStorage: 'Offline Úložiště',
    onAndroidThisActionLaunchesOs: 'Na Android, toto action launches OS App Notification Nastavení directly. V a web browser, request permission pod nebo použít site nastavení.',
    onVaultItemsAreHiddenFrom: 'Na: Vault items jsou skryto z Domů, Hledat, Historie, seznamy videí, Subtitle Index & Miniplayer.',
    onceEnabledYourCommentsAndReplies: 'Jednou Povoleno, váš komentáře a odpovědi v komentář section bude zobrazit váš IP místo',
    oneClickAntiHarassment: 'One-klikněte Anti-Harassment',
    ongoingSafeguarding: 'Ongoing Safeguarding',
    onlyDownloadOverWiFiAnd: 'Only stáhnout nad Wi-Fi a unrestricted mobilní data',
    opacity: 'Opacity',
    open: 'Otevřen',
    openCreatorStudio: 'Otevřen Studio pro tvůrce',
    openKeyboardShortcuts: 'Otevřen Keyboard Shortcuts',
    openKidsWeeklyReportWellbeing: 'Otevřen Kids Týdně Nahlásit & Wellbeing',
    openPrivateVault: 'Otevřen Soukromé Vault',
    openStudyModeBilingualAudioSubs: 'Otevřen Study režim (Bilingual zvuk/Subs)',
    openSourceLicenses: 'Otevřen-Source Licenses',
    opensAMiniWindowWhenNavigating: 'Opens a mini window kdy navigating do other v-app stránky do pokračovat video přehrávání',
    opmlImported: 'OPML imported',
    optOutOfPublicLeaderboards: 'Opt out z veřejné leaderboards',
    originalBalancedAudioOutput: 'Original balanced zvuk output',
    other: 'Other',
    otherNotifications: 'Other Oznámení',
    otherSettings: 'Other Nastavení',
    otherSubscriptionScheduledReminders: 'Other subscription/naplánováno reminders',
    othersReusingMyContent: 'Others reusing můj obsah',
    parentalControlsKidsMode: 'Parental ovládací prvky & Kids režim',
    parentalPinProtectionIsEnabledEnter: 'Parental PIN protection je Povoleno. Zadejte váš PIN do reduce nebo zakázat čas limits.',
    parentalPinRequirementDisabled: 'Parental PIN requirement Zakázáne.',
    passkeyAdded: 'Passkey added',
    passkeyUnavailable: 'Passkey Nedostupné.',
    passkeyVerificationCancelled: 'Passkey ověření zrušeno.',
    passkeys: 'Passkeys',
    passwordChanged: 'Heslo bylo změněne',
    pauseLocalWatchSearchHistoryWhile: 'Pozastavit místní sledovat & hledat historie while browsing',
    performanceEngineDataExportImport: 'Výkonnostní modul a export/import dat',
    pictureInPicture: 'Picture-v-picture',
    pictureInPicture_2: 'Picture-v-Picture',
    pinProtectionKidsWeeklySummaryAnd: 'PIN protection, Kids týdně souhrn, a bedtime enforcement',
    pinToDisable: 'PIN do zakázat',
    pinchToRotateOrZoom: 'Pinch do rotate nebo zoom',
    pipPlayback: 'PiP Přehrávání',
    pipSubtitlesAudio: 'PiP, titulky, zvuk',
    playPauseVideo: 'Přehrát / Pozastavit video',
    playbackFeedback: 'Přehrávání Zpětná vazba',
    playbackSettings: 'Přehrávání Nastavení',
    playbackSpeed: 'Přehrávání Rychlost',
    playerDanmaku: 'přehrávač & Danmaku',
    playerRemappableKeyboardShortcuts: 'přehrávač & Remappable Keyboard Shortcuts',
    playlistAddedToPrivateVault: 'Seznam videí added do Soukromé Vault.',
    playlistRemovedFromVault: 'Seznam videí removed z Vault.',
    playlists: 'seznamy videí',
    pleaseEnterADetailedMessageMin: 'Prosím zadejte a detailed message (min 8 znaků).',
    pleaseEnterASubjectMin3: 'Prosím zadejte a subject (min 3 znaků).',
    pleaseModifyNotificationSettingsForKurotube: 'Prosím modify notification nastavení pro KuroTube v váš zařízení\'s Nastavení - Oznámení',
    pleaseSelectAJpegPngOr: 'Prosím vyberte a JPEG, PNG, nebo WebP obrázek.',
    postSuggestions: 'Post suggestions',
    postsWillBeTranslatedIntoYour: 'Posts bude být translated into váš vybráno jazyk kdy possible.',
    preCacheAppUpdatesAndOffline: 'Pre-cache app updates a offline worker bundles only na unmetered Wi-Fi.',
    predictiveFeedPrefetch: 'Predictive Feed Prefetch',
    preferAudioDescriptionTrack: 'Upřednostňovat zvuk Popis Track',
    preferSdhCaptionsDeafHardOf: 'Upřednostňovat SDH Titulky (Deaf/Hard-z-Hearing)',
    pressAnytimeInTheVideoPlayer: 'Press "?" kdykoli v video přehrávač do otevřen vše shortcuts. Klikněte any row pod a press a nový key do remap (conflicts automatically swap).',
    pressKey: 'Press key...',
    privacyVault: 'Soukromí & Vault',
    privacyPolicy: 'Zásady ochrany osobních údajů',
    privateMessageNotifications: 'Soukromé message oznámení',
    privateVault: 'Soukromé Vault',
    privateVaultIsTiedToYour: 'Soukromé Vault je tied do váš účet a protected od váš App Lock PIN.',
    privateVaultLocked: 'Soukromé Vault uzamčen.',
    productUpdates: 'Product updates',
    profileAvatar: 'Profil avatar',
    profileLinkCopied: 'Profil odkaz zkopírováno',
    profilePhoto: 'Profil fotografie',
    profileQrCode: 'Profil QR Kód',
    promotionalContentAndOfferings: 'Promotional obsah a offerings',
    promotions: 'Promotions',
    promptRemotePlaybackDevice: 'výzva Remote Přehrávání zařízení',
    protanopiaRedWeak: 'Protanopia (Red-Weak)',
    protectAndHideYourSelectedVideos: 'Protect a skrýt váš vybráno videa a seznamy videí',
    qrCodeProfile: 'QR Kód Profil',
    queueFlaggedOrSpammyLiveChat: 'Fronta flagged nebo spammy Živý chat messages pro host approval před oni appear na stream',
    quickHideFromAllFeeds: 'Quick-Skrýt z Vše Feeds',
    quietHoursOn: 'Quiet Hodiny: Na',
    reactionManagement: 'Reaction Management',
    ready: 'Ready',
    realTimeActivityPulse1sInterval: 'Real-Čas Activity Pulse (1s Interval)',
    realTimeDeviceScreenSensors: 'Real-Čas zařízení & Screen Sensors',
    receiveNotifications: 'Receive Oznámení',
    receiveNotificationsForNewFollowers: 'Receive oznámení pro nový sledující?',
    recommendPotentiallyInterestingContent: 'Recommend potentially zajímavé obsah',
    recommendationsForYou: 'Recommendations Pro vás',
    recommendedDownloads: 'Recommended downloads',
    recommendedVideos: 'Recommended videa',
    recommendedWaysToCreate: 'Doporučené způsoby, jak vytvořit',
    redGreenFilter: 'Red/Green filtr',
    reduceDownloadQuality: 'Reduce stáhnout kvalita',
    reduceSmartDownloadsQuality: 'Reduce Smart downloads kvalita',
    reduceVideoQuality: 'Reduce video kvalita',
    refresh: 'Obnovit',
    regenerateRecoveryCodes: 'Regenerate Recovery Codes',
    remappablePlayerShortcuts: 'Remappable přehrávač Shortcuts',
    rememberDanmuToggleStatus: 'Remember danmu toggle status',
    rememberPrefsForChannel: 'Remember Prefs pro Kanál',
    remindMeToTakeABreak: 'Remind mně do vzít a break',
    remindMeWhenItSTime: 'Remind mně kdy it\'s čas do spánek',
    reminders: 'Reminders',
    remindersBedtimeMode: 'Reminders & Bedtime režim',
    remove: 'Odebrat',
    replies: 'Odpovědi & @',
    report: 'Nahlásit',
    reportCommunityAudioTrack: 'Nahlásit komunita zvuk track',
    reportCommunitySubtitleTrack: 'Nahlásit komunita subtitle track',
    reportThisCommunitySubtitle: 'Nahlásit toto komunita subtitle',
    reportThisCommunityTrack: 'Nahlásit toto komunita track',
    requestBrowserNotificationPermission: 'Požádat o oprávnění prohlížeče pro oznámení',
    requireAppPinForTimeContent: 'Require App PIN pro čas/obsah overrides',
    reset: 'Obnovit',
    resolution: 'rozlišení',
    restoreDefaultKeywords: 'Restore Výchozí klíčová slova',
    revoke: 'Odebrat',
    revokeOthers: 'Odebrat Others',
    rightBottomOfImage: 'Vpravo dole z obrázek',
    role: 'Role',
    sample: 'Sample',
    save: 'Uložit',
    saveQr: 'Uložit QR',
    saved: 'Saved',
    saving: 'Ukládání...',
    schedule: 'Naplánovat',
    scheduledDigest: 'Naplánováno digest',
    screen: 'Screen',
    screenshotAttached: 'Screenshot attached',
    screenshotMustBe5MbOr: 'Screenshot musí být 5 MB nebo smaller.',
    screenshotQuickSharing: 'Screenshot Quick Sharing',
    scrollSpeed: 'Scroll Rychlost',
    sdCard: 'SD karta',
    sdCardStorageUsed: 'SD karta úložiště použito',
    sdhTracksShouldIncludeSoundEffect: 'SDH tracks měl podle include sound effect štítky [líbí se toto] nebo mluvčí names (Jméno:).',
    searchContentUpdateReminder: 'Hledat obsah aktualizovat připomenutí',
    searchSettings: 'Hledat nastavení',
    searchSettings_2: 'Hledat nastavení...',
    seconds: 'sekundy',
    secret: 'Secret',
    securityAlertsWarnYouAboutUnrecognized: 'Zabezpečení alerts warn vy o aplikaci unrecognized logins, heslo změny, a 2FA změny even kdy Dělat ne Disturb je aktivní. Jste si jisti?',
    securityCenter: 'Zabezpečení Střed',
    seeOriginal: 'Vidět Original',
    seekDuration: 'posun délka',
    selectFilter: 'Vyberte filtr',
    selectQualityForEveryVideo: 'Vyberte kvalita pro každý video',
    selfServiceTools: 'Self-Služba Tools',
    sendDanmu: 'Send danmu',
    sending: 'Sending...',
    sensorsWatch: 'Sensors & Sledovat',
    sent: 'Odeslán',
    series: 'Seriál',
    seriesUpdateReminders: 'Seriál aktualizovat reminders',
    serviceNotifications: 'Služba oznámení',
    session: 'Session',
    set: 'Sada',
    setAppLockPinInSettings: 'Sada App Lock PIN v Nastavení',
    setHowLongYouCanScroll: 'Sada jak long vy může scroll Shorts video feed each den',
    setPin: 'Sada PIN',
    setUpTotp2fa: 'Sada Nahoru TOTP 2FA',
    settings: 'Nastavení',
    settingsCategories: 'Nastavení kategorie',
    settingsCategoryNotFound: 'Nastavení Category Nenalezeno',
    sfxMasterVolume: 'SFX Master Hlasitost',
    share: 'Sdílet',
    shortBookmarkDescriptionOptional: 'Short záložka popis (volitelné)...',
    shortSummaryOfYourFeedback: 'Short souhrn z váš zpětná vazba',
    shortTermProtection: 'Short-term Protection',
    shortsFeedLimit: 'Shorts feed limit',
    showAQuickShareBarAfter: 'Zobrazit a quick sdílet bar po capturing an v-přehrávač video frame.',
    showHighlightedChatNoticesWhenViewers: 'Zobrazit highlighted chat notices kdy diváci reach KuroCoin dárek nebo animated sticker milestones.',
    showSignLanguagePipOverlayWhen: 'Zobrazit Sign Jazyk PIP Overlay kdy K dispozici',
    signIn: 'Přihlásit se',
    signInRequired: 'Přihlásit se Povinné',
    signInToAccount: 'Přihlásit se do Účet',
    signInToCustomizePerChannel: 'Přihlásit se do přizpůsobit per-kanál notification alerts.',
    signInToImportSubscriptionsOr: 'Přihlásit se do import subscriptions nebo seznamy videí.',
    signInToManage2faPasskeys: 'Přihlásit se do manage 2FA, passkeys, a aktivní zařízení sessions.',
    signInToManageLinkedIdentities: 'Přihlásit se do manage linked identities a sub-profiles.',
    signInToOpenPrivateVault: 'Přihlásit se do otevřen Soukromé Vault.',
    signLanguage: 'Sign Jazyk',
    signOut: 'Odhlásit se',
    signOutAccount: 'Odhlásit se účet',
    signedInKurotubeAccountInGood: 'Signed-v KuroTube účet v dobře standing',
    singleEpisode: 'jednotlivý Epizoda',
    singleColumnVideoAutoplay: 'jednosloupcový video Automatické přehrávání',
    singleTapDanmuToLikeOr: 'jednotlivý-klepněte danmu do líbí se nebo nahlásit',
    sleepReminder: 'spánek připomenutí',
    sleepTimer: 'spánek časovač',
    sleepTimerEndedPlaybackPaused: 'spánek časovač ended — přehrávání pozastaveno.',
    slow: 'Slow',
    small: 'Small',
    smartDigestQuietHoursWebPush: 'Smart Digest, Quiet Hodiny & Web Push',
    snooze10m: 'Snooze 10m',
    social: 'Social',
    someFeaturesMayNotDisplayOn: 'Some features může ne zobrazit na screen due do different video properties',
    source: 'Source',
    speed: 'Rychlost',
    spoilerGuard: 'Spoiler Guard',
    startPlaybackWhenEnteringVideoDetails: 'Začít přehrávání kdy entering Podrobnosti videa',
    startTime: 'Začít Čas',
    startTimeHhMm: 'Začít Čas (HH:MM)',
    stretch: 'Stretch',
    subject: 'Subject',
    submit: 'Submit',
    submitEncounteredPlaybackIssuesWeLl: 'Submit encountered přehrávání issues, we\'ll fix je ASAP meow~',
    subscriptionReservationNotifications: 'Subscription/reservation oznámení',
    subscriptions: 'Subscriptions',
    subscriptionsExportedAsOpml: 'Subscriptions exported jako OPML',
    subtitleAiDubbing: 'Subtitle & AI Dubbing',
    subtitleFeedbackMode: 'Subtitle Zpětná vazba režim',
    subtitleRepositioning: 'Subtitle repositioning',
    subtitleSettings: 'Subtitle Nastavení',
    subtitles: 'Titulky',
    subtitlesSdhAccessibilityTracks: 'Titulky, SDH & Accessibility Tracks',
    suggestVideosIMightLikeTo: 'Suggest videa Já mohl podle líbí se do sledovat na TV.',
    supporterRanksLevelBadges: 'Supporter ranks & úroveň odznaky',
    surfaceColor: 'Surface Barva',
    switchBetweenHalfFullScreenPlayer: 'Přepnout mezi half/full screen přehrávač via gyroscope',
    switchProfileVerifyIdentityOrManage: 'Přepnout profil, ověřit identita, nebo manage Stav účtu',
    takoMascotAnimations: 'Tako Maskot Animations',
    tapDanmuToLikeCopyEtc: 'Klepněte danmu do líbí se, kopírovat, etc.',
    tapHereToManageNotificationSettings: 'Klepněte zde do manage notification nastavení pro each odebíráno kanál',
    tappingHomeButtonWhileWatchingContinues: 'Tapping Domů tlačítko while sledování continues přehrávání v a miniature přehrávač na nahoře z other apps',
    termsOfService: 'Podmínky služod',
    textSizeScaling: 'Text Velikost Scaling',
    thatNicknameIsAlreadyTaken: 'do nickname je již obsazeno.',
    themeStudioAa451: 'Motiv Studio (AA 4.5:1 Contrast Guard)',
    timer: 'časovač',
    today: 'Dnes',
    todaySScreenWatchTime24: 'Today\'s Screen & Sledovat Čas (24 Hodiny)',
    toggleCaptions: 'Toggle Titulky',
    toggleDanmaku: 'Toggle Danmaku',
    toggleDanmu: 'Toggle Danmu',
    toggleFullscreen: 'Toggle Celá obrazovka',
    toggleMute: 'Toggle Ztlumit',
    toggleTheaterMode: 'Toggle Theater režim',
    top: 'Nahoře',
    topSafeZones: 'Nahoře safe zones',
    topZones: 'Nahoře ZONES',
    totalWatchTimeReal: 'Celkem Sledovat Čas (REAL)',
    totpCodeToDisable: 'TOTP kód do zakázat',
    totpDisabled: 'TOTP Zakázáne.',
    totpEnabled: 'TOTP Povoleno!',
    touchTargetSize: 'Touch Target Velikost',
    translationSubtitles: 'překlad & Titulky',
    triggersKuroMascotBreakSuggestionsDuring: 'Triggers Kuro maskot break suggestions během continuous sledování',
    tritanopiaBlueWeak: 'Tritanopia (Modrý-Weak)',
    turnOff: 'Vypnout',
    turnOffAccountSecurityNotification: 'Vypnout Zabezpečení účtu Notification?',
    turnOffBedtimeModeNow: 'Vypnout Bedtime režim Nyní',
    twoFingerDoubleTapToToggle: 'Two-finger dvojitý-klepněte do toggle danmu',
    uiSoundEffectsKawaiiSfx: 'UI Sound Effects (Kawaii SFX)',
    uidCopied: 'UID zkopírováno',
    ultraHd: 'Ultra HD',
    unblock: 'Odblokovat',
    unblockAll: 'Odblokovat Vše',
    unfollowedUserMessageAlerts: 'Unfollowed Uživatel Message Alerts',
    unlockWithPasskey: 'Unlock s Passkey',
    unset: 'Unset',
    untitledPlaylist: 'Untitled Seznam videí',
    updatePassword: 'Aktualizovat Heslo',
    updateReadyReloadToApply: 'Aktualizovat ready — znovu načíst do použít!',
    updateRemindersForFollowedCreators: 'Aktualizovat reminders pro followed tvůrci',
    updates: 'Updates',
    uploadAJpegPngOrWebp: 'Nahrát a JPEG, PNG, nebo WebP fotografie (max 5 MB). Vy může crop do před ukládání.',
    uploadOverWiFiOnly: 'Nahrát nad Wi-Fi only',
    uploadServiceNotification: 'Nahrát Služba Notification',
    useJpegPngOrWebpScreenshot: 'Použít JPEG, PNG, nebo WebP screenshot.',
    useSdCard: 'Použít SD karta',
    used: 'použito',
    usedForAgeRestrictedContentVerification: 'Použito pro age-restricted obsah ověření.',
    valueAddedServiceNotifications: 'hodnota-added služba oznámení',
    vaultQuickHideEnabled: 'Vault Quick-Skrýt Povoleno',
    vaultWillAutomaticallyRelockWhenYou: 'Vault bude automatically relock kdy vy leave toto stránka nebo přepnout apps.',
    verificationUnderReview: 'ověření Pod Review',
    verified: 'Ověřeno',
    verifiedCreatorAccount: 'Ověřeno Tvůrce Účet',
    verify: 'Ověřit',
    verifyParentalAppLockPin: 'Ověřit Parental / App Lock PIN',
    verifying: 'Verifying...',
    vertical: 'Vertical',
    videoAddedToPrivateVault: 'Video přidáno do soukromého trezoru.',
    videoNotes: 'video poznámky',
    videoQualityOnMobileNetworks: 'video kvalita na mobilní networks',
    videoQualityOnWiFi: 'video kvalita na Wi-Fi',
    videoRemovedFromVault: 'video removed z Vault.',
    videoShareCode: 'video Sdílet Kód',
    videoSourceDisplaySupportCheck: 'video Source & Zobrazit Podpora Zkontrolovat',
    videos: 'videa',
    videos_2: 'Videa',
    volumeNormalization: 'Hlasitost Normalization',
    warmLowFrequencyPunch: 'Warm low-frequency punch',
    watch: 'Sledovat',
    watchLater: 'Přehrát později',
    watchOnTv: 'Sledovat na TV',
    watchOnTvAlerts: 'Sledovat na TV Alerts',
    watchTimeStatistics: 'Sledovat čas statistics',
    watched: 'Watched',
    watchedThisWeek: 'Watched toto týden',
    watchedToday: 'Watched dnes',
    watermarkLivePreview: 'vodoznak Živě Náhled',
    week: 'Týden',
    weeklyTotal: 'Týdně celkem',
    whenAutoplayIsEnabledASuggested: 'Kdy automatické přehrávání je Povoleno, a suggested video bude automatically přehrát další.',
    whenEnabledNoPushNotificationsWill: 'Kdy Povoleno, ne Push oznámení bude být received během Dělat ne Disturb hodiny',
    whenEnabledSuspectedHarassmentAndInappropriate: 'Kdy Povoleno, suspected harassment a inappropriate conversations bude být automatically blokováno',
    whenEnabledWatermarksWillBeAdded: 'Kdy Povoleno, watermarks bude být added do obrázky posted v dynamics a komentáře',
    whenEnabledYouWillReceivePush: 'Kdy Povoleno, vy bude receive Push oznámení while používání app',
    whetherToReceiveNotificationsForLikes: 'Whether do receive oznámení pro do se mi líbí a similar actions',
    whoCanPostComments: 'Kdo může post komentáře',
    whoCanPostDanmu: 'Kdo může post danmu',
    whoCanSendPrivateMessages: 'Kdo může send soukromé messages',
    wiFiOnly: 'Wi-Fi Only',
    writeAShortBioOrAnime: 'Psát a short bio nebo anime quote...',
    yes: 'Ano',
    youAppearOfflineChangesAreSaved: 'Vy appear offline. změny jsou saved místně a queued pro synchronizovat kdy vy reconnect.',
    youAreOnTheLatestVersion: 'Vy jsou na nejnovější version (v1.1.8+Stable.202611292200).',
    youHaveNotSubscribedToAny: 'Vy mít ne odebíráno do any channels yet.',
    youWillReceiveNotificationsForComments: 'Vy bude receive oznámení pro komentáře, danmu (bullet komentář), etc. z tyto people',
    yourChannel: 'Váš kanál',
    yourScheduledDailyDigestIsReady: 'Váš naplánováno denně digest je ready v Oznámení.',
    zoom: 'Zoom',
    zoomToFillScreen: 'Zoom do fill screen',
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: 'Action potvrzeno!',
    audioEchoWarning: 'zvuk Echo Upozornění',
    closeContributionModal: 'Zavřít contribution modal',
    closeFeedDialog: 'Zavřít feed dialog',
    closeModal: 'Zavřít modal',
    closeOpmlImportModal: 'Zavřít OPML import modal',
    closeShareDialog: 'Zavřít sdílet dialog',
    confirmKurotubeAction: 'Potvrdit KuroTube Action',
    deleteDocument: 'Smazat document',
    deleteEmail: 'Smazat e-mail',
    deleteVocabulary: 'Smazat vocabulary',
    deviceStorageQuotaIsFullDelete: 'zařízení úložiště quota je full. Smazat místní videa nebo old downloads a Zkusit znovu.',
    dialog: 'Dialog',
    documentDeleted: 'Document smazán',
    emailDeleted: 'E-mail smazán',
    externalLinkWarning: 'External Odkaz Upozornění',
    failedToRemoveVideo: 'Nepodařilo se odebrat video.',
    highlightVoteRemoved: 'Highlight hlasovat removed.',
    noteDeleted: 'Note smazán',
    openDemoModal: 'Otevřen Demo Modal',
    overlaysModalDrawerToastSystem: 'Overlays, Modal, zásuvka & Toast System:',
    passkeyRegistrationWasCancelledOrFailed: 'Passkey registration byl zrušeno nebo selhalo.',
    removeFromPlaylist: 'Odebrat z seznam videí',
    removedFromSaved: 'Removed z saved',
    signInToCancelATime: 'Přihlásit se do zrušit a čas capsule.',
    signInToDeleteClips: 'Přihlásit se do smazat clips.',
    signInToDeleteComments: 'Přihlásit se do smazat komentáře.',
    signInToRemoveYourVote: 'Přihlásit se do odebrat váš hlasovat.',
    takoAlwaysMakesSureDialogsLook: 'Tako vždy makes sure dialogs look clean na mobilní a tablet zařízení!',
    takoNoticedAnUnexpectedIssueLoading: 'Tako noticed an neočekávaná issue načítání toto zobrazit. Použít actions pod do recover.',
    thisIsAKurotubeModalDialog: 'Toto je a KuroTube modal dialog s smooth 60FPS spring animace, scroll locking, a konzistentní tlačítko layout.',
    videoRemovedFromPlaylist: 'video removed z seznam videí.',
    vocabularyDeleted: 'Vocabulary smazán.',
    warningQualityLoweredDueToNetwork: 'Upozornění: Kvalita lowered due do síť!',
    youDoNotHavePermissionTo: 'Vy dělat ne mít permission do zrušit toto čas capsule.',
    youDoNotHavePermissionTo_2: 'Vy dělat ne mít permission do smazat toto komentář.',
  },
  notifications: {
    simulate: '+ Simulate',
    allNotificationsCleared: 'Vše oznámení cleared',
    allNotificationsMarkedAsRead: 'Vše oznámení marked jako přečteno',
    allWatchActivityAndCreatorUpdates: 'Vše sledovat activity a tvůrce updates bude appear zde.',
    browserNotificationPermissionIsDeniedEnable: 'Oprávnění prohlížeče pro oznámení je zamítnuto. Povol ho v nastavení webu svého prohlížeče.',
    building: 'Building...',
    bundleIntoDigest: 'Bundle into Digest',
    clearAll: 'Vymazat vše',
    clearNotifications: 'Vymazat oznámení',
    clearSearch: 'Vymazat Hledat',
    digestIsCurrentlyPausedOrSnoozed: 'Digest je aktuálně pozastaveno nebo snoozed.',
    digestSnoozedFor2Hours: 'Digest snoozed pro 2 hodiny.',
    hideThisNotification: 'Skrýt toto notification',
    items: 'items',
    justNow: 'Právě teď',
    loadingMoreNotifications: 'Načítání více oznámení...',
    localNotificationPermissionIsAvailableBut: 'místní notification permission je K dispozici, ale VAPID / FCM background push je ne configured v toto místní runtime — remote background push kdy uzavřen requires server deployment.',
    markAllAsRead: 'Označto vše jako přečtené',
    markAsUnread: 'Označto jako nepřečtené',
    moveToDigest: 'Přesunout do Digest',
    muteChannel: 'Ztlumit Kanál',
    newText: 'nový',
    newEpisodes: 'nový epizody',
    newNotificationReceived: 'nový notification received!',
    newVideos: 'nový videa',
    noMatchingResults: 'Ne matching výsledky',
    noUnreadNotifications: 'Ne nepřečteno oznámení',
    notificationHidden: 'Notification skryto',
    notificationOptions: 'Notification Options',
    notificationRemoved: 'Notification removed',
    notificationSettings: 'Notification nastavení',
    notificationsCleared: 'Oznámení cleared',
    openFull: 'Otevřen Full →',
    optionsMenu: 'Options nabídka',
    priority: 'Priority',
    priority_2: 'Priority: ',
    quietHoursActive: 'Quiet Hodiny Aktivní',
    quietHoursFormatMustBeHh: 'Quiet hodiny format musí být HH:mm (00:00 - 23:59).',
    readAll: 'Přečteno Vše',
    removeChannelPriority: 'Odebrat Kanál Priority',
    removePriority: 'Odebrat Priority',
    searchNotifications: 'Hledat Oznámení',
    searchNotifications_2: 'Hledat oznámení...',
    signInToSaveChannelRules: 'Přihlásit se do uložit kanál rules.',
    signInToYourAccountTo: 'Přihlas se ke svému účtu a ulož si předvolby oznámení.',
    simulateIncomingNotification: 'Simulate incoming notification',
    smartDigest: 'Smart Digest',
    snooze2h: 'Snooze 2h',
    tapToCollapse: 'Klepněte do collapse',
    thisBrowserAndroidWebviewDoesNot: 'Toto browser / Android WebView dělá ne podpora Web Notification API. Alerts bude still být delivered do váš v-app oznámení.',
    unread: 'Nepřečteno',
    viewAllNotifications: 'Zobrazit vše Oznámení',
    watchNow: 'Sledovat nyní',
    webPushIsReadyToReceive: 'Web Push je ready do receive oznámení kdy permitted.',
  },
  states: {
    aBExperimentNotFound: 'A/B experiment Nenalezeno.',
    aBVariantNotFound: 'A/B varianta Nenalezeno.',
    clipNotFoundOrHiddenBy: 'Clip Nenalezeno nebo skryto od moderation.',
    commentOrPhotoCannotBeEmpty: 'Komentář nebo fotografie cannot být prázdné.',
    componentFailedToLoad: 'Komponenta selhalo do load',
    danmakuTextCannotBeEmpty: 'Danmaku text cannot být prázdné.',
    deviceIsStillOfflineCheckWi: 'zařízení je still offline. Zkontrolovat Wi-Fi nebo airplane režim.',
    duetRecordingFileIsEmptyOr: 'Duet recording soubor je prázdné nebo má ne bylo recorded yet.',
    emptyFile0BytesPleaseChoose: 'Prázdné soubor (0 bytes). Prosím vyberte a valid video soubor.',
    failedToChangeRole: 'Nepodařilo se změnit role',
    failedToCopyJson: 'Nepodařilo se kopírovat JSON',
    failedToDownloadFeed: 'Nepodařilo se stáhnout feed.',
    failedToExportData: 'Nepodařilo se export data:',
    failedToJoinVoiceChat: 'Nepodařilo se připojit k hlasové konverzaci.',
    failedToLoadBundledDemoVideo: 'Nepodařilo se načíst bundled demo video asset',
    failedToLoadImageForCompression: 'Nepodařilo se načíst obrázek pro compression',
    failedToLoadVideoSegment: 'Nepodařilo se načíst video segment!',
    failedToLoadXmlFeed: 'Nepodařilo se načíst XML feed.',
    failedToOpenMicrophone: 'Nepodařilo se otevřen microphone.',
    failedToPublishReactionDuet: 'Nepodařilo se publikovat reakční duet.',
    failedToReadOpmlFile: 'Nepodařilo se přečteno OPML soubor.',
    failedToRecordCardReview: 'Nepodařilo se record karta review.',
    failedToRunOpmlImport: 'Nepodařilo se run OPML import.',
    failedToSubmitContribution: 'Nepodařilo se submit contribution.',
    failedToSubmitHighlightVote: 'Nepodařilo se submit highlight hlasovat.',
    failedToSubmitReportPleaseSign: 'Nepodařilo se submit nahlásit. Prosím Přihlásit se first.',
    failedToSubmitSuggestion: 'Nepodařilo se submit suggestion.',
    failedToUpdatePlaylist: 'Nepodařilo se aktualizovat seznam videí',
    failedToVote: 'Nepodařilo se hlasovat.',
    inboxEmpty: 'Inbox Prázdné',
    inputWithError: 'Input s Chyba',
    interactiveEventNotFoundForThis: 'Interactive event Nenalezeno pro toto video.',
    kurotubeIsEngineeredWith60fpsPerformance: 'KuroTube je engineered s 60FPS performance, Chyba Boundary isolation, multi-jazyk podpora, a responsive layouts napříč phones, tablets, desktops, a ultrawide screens.',
    loadingOembed: 'Načítání oEmbed...',
    loadingPlaylists: 'Načítání seznamy videí...',
    loadingTopicPosts: 'Načítání topic posts...',
    loadingXmlFeed: 'Načítání XML feed...',
    loadingYourStudyDeck: 'Načítání váš study deck...',
    loading: 'Načítání...',
    noCommunityMarkerSuggestionsForThis: 'Ne komunita marker suggestions pro toto video yet.',
    noMomentClipsForThisEpisode: 'Ne moment clips pro toto epizoda yet',
    noNotesOrBookmarksYet: 'Zatím žádné poznámky nebo záložky yet',
    noPasskeysRegisteredOnThisAccount: 'Ne Passkeys registrováno na toto účet yet.',
    noPublicItemsAvailableForThis: 'Ne veřejné items K dispozici pro toto feed yet.',
    noSavedPlaylistsYetCreateYour: 'Zatím žádné saved seznamy videí yet. Vytvořit váš first seznam videí pod.',
    noSavedVocabularyYet: 'Zatím žádné uložená slovní zásoba',
    noVideosFromFollowedChannelsYet: 'Zatím žádné videa z sledovaných kanálů',
    noVideosInDatabaseYet: 'Zatím žádné videa v databázi',
    noteContentOrBookmarkLabelCannot: 'Note obsah nebo záložka popisek cannot být prázdné.',
    offlineModeNoInternetConnectionShowing: 'Offline režim — Žádné internetové připojení. Zobrazuje se saved místní data.',
    originalSourceVideoNotFound: 'Original source video Nenalezeno.',
    playlistNameCannotBeEmpty: 'Seznam videí jméno cannot být prázdné.',
    playlistNotFound: 'Seznam videí Nenalezeno.',
    schemaValidationFailed: 'Schema validation selhalo',
    sourceVideoNotFound: 'Source video Nenalezeno.',
    studyCardNotFound: 'Study karta Nenalezeno.',
    suggestionNotFound: 'Suggestion Nenalezeno.',
    thisPlaylistHasNoVideosYet: 'Toto seznam videí má ne videa yet.',
    timeCapsuleCommentCannotBeEmpty: 'Čas capsule komentář cannot být prázdné.',
    timeCapsuleNotFound: 'Čas capsule Nenalezeno.',
    uploadingContribution: 'Nahrávání contribution...',
    useVideoOptionsToDownloadOffline: 'Použij možnosti videa ke stažení bez připojení.',
    userSessionNotFound: 'Uživatel session Nenalezeno.',
    vocabularyEntryNotFound: 'Vocabulary entry Nenalezeno.',
    wordOrPhraseCannotBeEmpty: 'Word nebo phrase cannot být prázdné.',
  },
  player: {
    follow: '+ Sledovat',
    msg_1DayAgo: '1 den zpět',
    about: 'O aplikaci',
    active: 'aktivní',
    adaptsToVideoSourceResolutionScreen: 'Adapts do video source rozlišení & screen',
    advanceLyrics025Seconds: 'Advance lyrics 0.25 sekundy',
    audioDubbingTrack: 'zvuk Dubbing Track',
    audioModeActive: 'zvuk režim Aktivní',
    audioTrackChanged: 'zvuk track changed.',
    authenticationRequired: 'ověření povinné.',
    backToHome: 'Zpět na domovskou stránku',
    backToMenu: 'Zpět do nabídka',
    backgroundPlay: 'Background přehrát',
    backgroundPlayDisabled: 'Background přehrát Zakázáne',
    backgroundPlayEnabled: 'Background přehrát Povoleno',
    beTheFirstToComment: 'Buďte první, kdo okomentuje!',
    beTheFirstToSuggest: 'Být first do suggest',
    bedtimeModeActiveAutoplayPaused: 'Bedtime režim aktivní — automatické přehrávání pozastaveno.',
    best560SecondHighlightMomentsStraight: 'Best 5–60 sekunda highlight moments straight z native přehrávač',
    bookmarkSaved: 'Záložka saved!',
    brightness: 'Brightness',
    browserWirelessDisplayPickerAvailable: 'Browser wireless zobrazit picker K dispozici.',
    bufferingVideo: 'Načítání video',
    by: 'od',
    canvasStreamIsNotSupportedOn: 'Canvas stream je ne supported na toto zařízení.',
    captionFileIsInvalidAndCould: 'Titulky soubor je neplatné a mohl ne být fully parsed.',
    cardTitleEGCharacterName: 'karta název (e.g. Character jméno, OST název...)',
    castTargetPromptCompleted: 'Cast target výzva dokončeno.',
    cellularNetworkDetectedChoosePlaybackQuality: 'Cellular síť zjištěno — vyberte přehrávání kvalita.',
    character: 'Character',
    checkingAudioDubbingTracks: 'Checking zvuk dubbing tracks...',
    clearScreen: 'Vymazat Screen',
    clearSearch: 'Vymazat hledat',
    clearXRaySearch: 'Vymazat X-Ray hledat',
    clipContainsSpoilers: 'Clip Contains Spoilers',
    clipDeleted: 'Clip smazán.',
    clipLinkCopiedToClipboard: 'Clip odkaz zkopírováno do clipboard!',
    clip: 'Clip:',
    clippedBy: 'Clipped od',
    closeCard: 'Zavřít karta',
    closeComments: 'Zavřít komentáře',
    closeDescription: 'Zavřít popis',
    closeDetails: 'Zavřít details',
    closeEndScreen: 'Zavřít Koncová obrazovka',
    closeFeedback: 'Zavřít zpětná vazba',
    closeLyricsPanel: 'Zavřít lyrics panel',
    closeMenu: 'Zavřít nabídka',
    closeMiniplayer: 'Zavřít miniplayer',
    closeSignLanguageWindow: 'Zavřít sign jazyk window',
    closeXRay: 'Zavřít X-Ray',
    commentDeleted: 'Komentář byl smazán',
    commentPosted: 'Komentář posted!',
    commentReported: 'Komentář nahlášeno',
    communityClips: 'Komunita Clips',
    communityTrackContributors: 'Komunita Track Contributors',
    containsSpoiler: 'Contains Spoiler',
    containsSpoilers: 'Contains Spoilers',
    contributionsHub: 'Contributions Hub →',
    copyFailed: 'Kopírovat selhalo',
    createShortNow: 'Vytvořit Short Nyní',
    creatorAuthenticationRequired: 'Tvůrce ověření povinné.',
    creatorsCanUploadLrcEnhancedLrc: 'Tvůrci může nahrát.LRC, Enhanced LRC (<mm:ss.xx>), nebo.VTT soubory via Studio Track Manager.',
    dailyShortsLimitReached: 'Denně Shorts Limit Reached',
    danmakuIsDisabledByTheCreator: 'Danmaku je Zakázáne od tvůrce.',
    danmuColor: 'Danmu Barva:',
    danmuCopied: 'Danmu zkopírováno',
    danmuDisabled: 'Danmu Zakázáne',
    danmuLiked: 'Danmu liked',
    danmuPosted: 'Danmu posted!',
    danmuReported: 'Danmu nahlášeno',
    danmuSent: 'Danmu odeslán!',
    danmuUnliked: 'Danmu unliked',
    defaultView: 'Výchozí Zobrazit',
    delayLyrics025Seconds: 'zpoždění lyrics 0.25 sekundy',
    describeTypoTranslationFixOrTiming: 'Describe typo, překlad fix, nebo timing offset...',
    describeYourFeedbackOrIssue: 'Describe váš zpětná vazba nebo issue...',
    dislike: 'Dislike',
    dismissReminder: 'Dismiss připomenutí',
    donTRecommendThisChannel: 'Don\'t recommend toto kanál',
    downloadBlockedWiFiOnlyDownload: 'Stáhnout blokováno: Wi-Fi-only stáhnout policy je aktivní na cellular.',
    editedApprovedByOwner: 'Edited & schváleno od vlastník.',
    embedUnavailable: 'Vložit Nedostupné',
    embeddingIsNotAllowedForThis: 'Embedding je ne povoleno pro toto video.',
    endS: 'Konec (s)',
    endSeconds: 'Konec (sekundy)',
    endScreenRecommendations: 'Koncová obrazovka Recommendations',
    endTimeMustBeGreaterThan: 'Konec čas musí být greater than začít čas.',
    enterParentalPin: 'Zadejte Parental PIN',
    errorLoadingMedia: 'Chyba načítání media.',
    exitFullscreen: 'Exit celá obrazovka',
    exitFullscreenKaraokeView: 'Exit celá obrazovka karaoke zobrazit',
    expandPlayer: 'Expand přehrávač',
    factDescriptionOrContextForThis: 'Fact popis nebo context pro toto timestamp...',
    failedSendingFeedback: 'Selhalo sending zpětná vazba',
    failedToCancelTimeCapsule: 'Nepodařilo se zrušit čas capsule.',
    failedToCaptureVideoFrame: 'Nepodařilo se capture video frame.',
    failedToCreateScreenshotImageFile: 'Nepodařilo se vytvořit screenshot obrázek soubor.',
    failedToDeleteClip: 'Nepodařilo se smazat clip.',
    failedToLoadEmbedPlayer: 'Nepodařilo se načíst vložit přehrávač.',
    failedToLoadLyricsFile: 'Nepodařilo se načíst lyrics soubor.',
    failedToLoadLyricsTrack: 'Nepodařilo se načíst lyrics track.',
    failedToLoadShortVideo: 'Nepodařilo se načíst krátké video',
    failedToPostComment: 'Nepodařilo se post komentář',
    failedToRecordVideoLoop: 'Nepodařilo se record video loop.',
    failedToRestartInteractiveStoryPath: 'Nepodařilo se restartovat interactive story path.',
    failedToSaveNote: 'Nepodařilo se uložit note.',
    failedToSaveOffline: 'Nepodařilo se uložit offline',
    failedToScheduleTimeCapsule: 'Nepodařilo se Čas naplánování capsule.',
    failedToSendXRaySuggestion: 'Nepodařilo se odeslat návrh X-Ray.',
    failedToUpdateTimeCapsule: 'Nepodařilo se aktualizovat čas capsule.',
    featuredClip: 'Doporučené Clip',
    follow_2: 'Sledovat',
    followYourFavoriteCreatorsSoTheir: 'Sledovat váš oblíbené tvůrci so jejich short videa appear v toto tab.',
    followers: 'Sledující',
    following: 'Sledováno',
    frameSavedToDevice: 'Frame saved do zařízení.',
    fullscreen: 'Celá obrazovka',
    fullscreenKaraokeMode: 'Celá obrazovka karaoke režim',
    fullscreenKaraokeMode_2: 'Celá obrazovka Karaoke režim',
    hiddenFromRecommendations: 'Skryto z recommendations',
    highlights: 'Highlights',
    highlightsReelFinishedPlaying: 'Highlights Reel finished přehrává se.',
    includeActiveSubtitleOverlay: 'Include aktivní subtitle overlay',
    instrumentalMode: 'Instrumental režim',
    instrumentalUnavailable: 'Instrumental Nedostupné',
    invalidCaptionFile: 'Neplatné titulky soubor:',
    invalidVideoId: 'Neplatné video ID.',
    invalidXRayCardCategory: 'Neplatné X-Ray karta category.',
    invalidXRayCardImageUrl: 'Neplatné X-Ray karta obrázek URL.',
    jumpTo: 'Jump do',
    kurotubeClip: 'KuroTube Clip',
    likeClip: 'Líbí se clip',
    likeShort: 'Líbí se Short',
    linkCopiedToClipboard: 'Odkaz zkopírováno do clipboard',
    linkMustBeAValidHttp: 'Odkaz musí být a valid http(s) URL nebo internal route (/sledovat/...).',
    loadingAndParsingLyrics: 'Načítání a parsing lyrics...',
    loadingKurotubeEmbedPlayer: 'Načítání KuroTube vložit přehrávač...',
    loadingKurotubeShorts916: 'Načítání KuroTube Shorts 9:16...',
    loadingSubtitleLanguages: 'Načítání subtitle languages...',
    loadingVideo: 'Načítání video...',
    locationSetting: 'Místo / nastavení',
    lockScreen: 'Lock screen',
    lockedTapLock: 'Uzamčen • Klepněte lock',
    loopMax5s: 'Loop (Max 5s)',
    loopDuration: 'Loop Délka',
    loopThisLine: 'Loop Toto Line:',
    lyrics: 'Lyrics',
    lyricsFileContentIsEmptyOr: 'Lyrics soubor obsah je prázdné nebo unreadable.',
    lyricsFormatWarnings: 'Lyrics Format Warnings',
    manageTimeSettings: 'Manage Čas Nastavení',
    markDanmuAsSpoiler: 'Označit Danmu jako Spoiler',
    markdownNoteSaved: 'Markdown note saved!',
    markedAsNotInterested: 'Marked jako ne Interested',
    mediarecorderRecordingIsNotSupportedOn: 'MediaRecorder recording je ne supported na toto browser.',
    minimizeToMiniplayer: 'Minimize do Miniplayer',
    musicOst: 'Hudba / OST',
    newText: 'nový',
    nextEpisode: 'Další epizoda',
    noCastDevicesFoundOnCurrent: 'Ne Cast zařízení nalezeno na aktuální síť.',
    noClipsPublishedYet: 'Zatím žádné clips publikováno yet',
    noInstrumentalAudioTrackProvidedBy: 'Ne instrumental zvuk track provided od tvůrce.',
    noLiveShortsRightNow: 'Ne Živě Shorts Vpravo Nyní',
    noLyricsTrackYet: 'Zatím žádné lyrics track yet',
    noMessagesInTheWaitingRoom: 'Ne messages v waiting room yet. Říct dobrý den do tvůrce a other diváci!',
    noNativeCastReceiverAvailableIn: 'Ne native Cast receiver K dispozici v toto WebView.',
    noShortsFromFollowedChannelsYet: 'Zatím žádné Shorts ze sledovaných kanálů',
    noSyncedLyricsHaveBeenAdded: 'Ne synced lyrics mít bylo added do toto video yet.',
    noValidTimestampedLyricLinesFound: 'Ne valid timestamped lyric lines nalezeno v toto track.',
    noXRayCardsMatchYour: 'Ne X-Ray karty shodují váš filtr.',
    notInterested: 'ne interested',
    noteTheCreatorHasNotUploaded: 'Note: tvůrce má ne uploaded a dedicated instrumental zvuk track pro toto video yet.',
    nowShowing: 'Nyní Zobrazuje se',
    onlyTheVideoOwnerCanEdit: 'Only video vlastník může upravit oficiální X-Ray karty.',
    onlyTheVideoOwnerCanModerate: 'Only video vlastník může moderate X-Ray karta suggestions.',
    openAnyVideoAndPressThe: 'Otevřen any video a press Clip tlačítko v přehrávač do trim a 5–60 sekunda segment.',
    openSourceVideo: 'Otevřen Source video',
    original: 'Original',
    originalAudio: 'Original zvuk',
    originalAudio_2: 'Original zvuk',
    originalBy: 'Original od ',
    originalVideo: 'Original video',
    originalVideoResolutionStream: 'Original video rozlišení stream',
    ownerDisabledCapturesForThisVideo: 'Vlastník Zakázáne captures pro toto video.',
    pauseVideo: 'Pozastavit video',
    pictureInPictureIsDisabledIn: 'Picture-v-Picture je Zakázáne v Přehrávání Nastavení.',
    pictureInPictureUnavailable: 'Picture-v-Picture Nedostupné',
    playClipSegment: 'Přehrát Clip Segment',
    playShort: 'Přehrát Short',
    playVideo: 'Přehrát video',
    playbackEnded: 'Přehrávání ended.',
    playbackFeedbackSubmitted: 'Přehrávání zpětná vazba submitted!',
    playbackPosition: 'Přehrávání position',
    playerSettings: 'přehrávač nastavení',
    playingVideo: 'Přehrává se video.',
    position: 'Position',
    premiereLive: 'Premiéra Živě',
    premiereWaitingRoom: 'Premiéra WAITING ROOM',
    preparingMedia: 'Preparing media...',
    quickShare: 'Quick Sdílet',
    readyToScanForRemotePlayback: 'Ready do scan pro Remote Přehrávání / external zobrazit.',
    recordedLoopOutputIsEmptyEnsure: 'Recorded loop output je prázdné. Ensure video je přehrává se a supports CORS.',
    reference: 'Reference',
    rejectedByVideoOwner: 'Zamítnuto od video vlastník.',
    releaseToMinimize: 'Vydání do Minimize',
    resetLyricsOffset: 'Obnovit lyrics offset',
    resizeSignLanguageWindow: 'Resize sign jazyk window',
    restart: 'Restartovat',
    retakeFrame: 'Retake Frame',
    revealClip: 'Reveal Clip',
    revealVideo: 'Reveal video',
    sceneXRay: 'Scene X-Ray',
    scheduledPremiere: 'Naplánováno premiéra:',
    screenLockedTapLockToUnlock: 'Screen uzamčen. Klepněte lock do unlock.',
    screenshotFrame: 'Screenshot frame',
    screenshotQuickSharingIsActive: 'Screenshot Quick Sharing je aktivní',
    searchCharactersVoiceActorsMusicOr: 'Hledat znaků, voice actors, hudba, nebo trivia...',
    searchClipTitleSourceVideoOr: 'Hledat clip název, source video, nebo tvůrce...',
    searchClips: 'Hledat clips',
    searchShorts: 'Hledat Shorts',
    searchTitleCreatorOrTag: 'Hledat název, tvůrce, nebo #tag...',
    segments: 'Segments',
    selectAudioTrack: 'Vyberte zvuk Track',
    selectLyricsTrack: 'Vyberte lyrics track',
    selectSubtitles: 'Vyberte Titulky',
    send: 'Send',
    sendComment: 'Send komentář',
    sendFeedback: 'Send zpětná vazba',
    sendShortsFeedback: 'Send Shorts Zpětná vazba',
    sent: 'Odeslán!',
    settingsMenu: 'Nastavení nabídka',
    shareClip: 'Sdílet clip',
    shortDescription: 'Short Popis',
    shortNotFound: 'Short Nenalezeno',
    shortSubtitleOptionalEGCv: 'Short subtitle (volitelné, e.g. CV: Hiroshi Kamiya)',
    shortXRayCardDescriptionIs: 'Short X-Ray karta popis je povinné.',
    shortsOptions: 'Shorts options',
    shortsVideoOptions: 'Možnosti videa Shorts',
    showAllShorts: 'Zobrazit Vše Shorts',
    showScreenUi: 'Zobrazit Screen UI',
    showShort: 'Zobrazit Short',
    showUi: 'Zobrazit UI',
    sign: 'Sign',
    signInToBlock: 'Přihlásit se do blokovat',
    signInToFollow: 'Přihlásit se do sledovat',
    signInToLikeClips: 'Přihlásit se do líbí se clips.',
    signInToReact: 'Přihlásit se do react',
    signInToReport: 'Přihlásit se do nahlásit',
    signInToSaveStoryChoices: 'Přihlásit se do uložit story choices.',
    signInToSendPremiereChat: 'Přihlásit se do send Premiéra chat.',
    signInWithAnActiveAccount: 'Přihlásit se s an aktivní účet do manage X-Ray karty.',
    signInWithAnActiveAccount_2: 'Přihlásit se s an aktivní účet do submit an X-Ray karta suggestion.',
    signLanguageInterpreter: 'Sign Jazyk Interpreter',
    signLanguageWindowUseArrowKeys: 'Sign Jazyk window (použít arrow keys do přesunout)',
    skip: 'Přeskočit',
    sleepModeActiveAutoPlayPaused: 'spánek režim aktivní — automaticky-přehrát pozastaveno.',
    sleepTimerFinishedPlaybackPaused: 'spánek časovač finished, přehrávání pozastaveno.',
    spoilerGuardActiveTapToReveal: 'Spoiler Guard aktivní — klepněte video do reveal',
    spoilerGuardIsHidingThisShort: 'Spoiler Guard je hiding toto Short do protect váš viewing zkušenosti.',
    spoilerHeavyVideo: 'Spoiler-Heavy video',
    startS: 'Začít (s)',
    startAndEndTimesMustBe: 'Začít a konec times musí být non-negative numbers.',
    stopLoop: 'Zastavit Loop',
    style: 'Style:',
    subOff: 'Sub Off',
    submitToModerationQueue: 'Submit do Moderation Fronta',
    submittingSuggestion: 'Submitting Suggestion...',
    subtitleFeedback: 'Subtitle Zpětná vazba',
    subtitleFeedbackSent: 'Subtitle zpětná vazba odeslán!',
    subtitlesChanged: 'Titulky changed.',
    subtitlesOff: 'Titulky off',
    suggestCard: 'Suggest karta',
    suggestXRayCardToCreator: 'Suggest X-Ray karta do Tvůrce',
    switchToVideo: 'Přepnout do video',
    switchedBackToOriginalVocals: 'Switched zpět do original vocals',
    switchedToOriginalAudioText: 'Přepnuto na původní zvuk a text',
    syncAdjustment: 'synchronizovat Adjustment',
    syncedLyricsKaraoke: 'Synced Lyrics & Karaoke',
    syncedLyricsKaraokeMode: 'Synced Lyrics & Karaoke režim',
    tapPlayToStartPlayback: 'Klepněte Přehrát do začít přehrávání',
    tapToReveal: 'Klepněte do reveal',
    tapToRevealClip: 'Klepněte do Reveal Clip',
    tapToRevealThisXRay: 'Klepněte do reveal toto X-Ray informace',
    theVideoOwnerDisabledFrameLoop: ' video vlastník Zakázáne frame & loop capture pro toto video.',
    theaterMode: 'Theater režim',
    thisSdhSubtitleTrackHasA: 'Toto SDH subtitle track má a corrupted nebo neplatné timestamp format.',
    thisVideoDoesNotHaveAny: 'Toto video dělá ne mít any subtitle jazyk tracks yet.',
    thisVideoIsMarkedAsSpoiler: 'Toto video je marked jako spoiler-heavy od jeho tvůrce.',
    thisVideoOnlyProvidesOriginalAudio: 'Toto video only provides original zvuk s ne extra dubbing zvuk tracks.',
    thisWebviewDoesNotExposeNative: 'Toto WebView dělá ne expose native Remote Přehrávání API. Kopírovat odkaz pod do otevřen na a TV nebo external přehrávač.',
    timeCapsuleCancelled: 'Čas capsule zrušeno.',
    timeCapsuleScheduled: 'Čas capsule naplánováno!',
    timeCapsuleUpdated: 'Čas capsule aktualizován.',
    toChat: 'do Chat',
    toggleSignLanguagePip: 'Toggle Sign Jazyk PiP',
    toggleSubtitles: 'Toggle titulky',
    translation: 'překlad',
    trending: 'Trendy',
    tryAgain: 'Zkusit znovu',
    unavailable: 'Nedostupné',
    unlockScreen: 'Unlock screen',
    unlockViaLevelOrCoinShop: 'Unlock via Úroveň nebo Coin Shop',
    unlockWithPin: 'Unlock s PIN',
    unmute: 'Unmute',
    upNext: 'Dále',
    uploaded: 'Uploaded',
    verifiedCreator: 'Ověřeno Tvůrce',
    verifyPinExtend: 'Ověřit PIN & Extend',
    videoEnded: 'video ended',
    videoFailedToLoadCheckConnection: 'video selhalo do load. Zkontrolovat připojení nebo znovu načíst.',
    videoFramePreview: 'video frame náhled',
    videoIsNotReadyToCapture: 'video je ne ready do capture.',
    videoLoopSaved: 'video loop saved.',
    videoMiniplayer: 'video miniplayer',
    videoPaused: 'video pozastaveno',
    videoPaused_2: 'video pozastaveno.',
    videoPlaying: 'video přehrává se',
    videoQuality: 'video kvalita',
    videoSceneXRay: 'video Scene X-Ray',
    videoSourceDoesNotAllowCanvas: 'video source dělá ne povolit canvas recording (CORS).',
    videoSourceIsRestrictedByCors: 'video source je restricted od CORS so frame cannot být exported.',
    viewOriginal: 'Zobrazit Original',
    viewReset: 'Zobrazit Obnovit',
    vocalsOffInstrumental: 'Vocals: Off (Instrumental)',
    voiceActor: 'Voice Actor',
    volume: 'Hlasitost',
    waitingRoomActive: 'Waiting Room Aktivní',
    watchFull: 'Sledovat Full',
    watchLater: 'Přehrát později',
    watchOnKurotube: 'Sledovat na KuroTube',
    watchPartyRoom: 'Sledovat Party Room',
    watching: 'sledování',
    webpCompact: 'WebP (Compact)',
    willPauseAtEndOfEpisode: 'Bude pozastavit v konec z epizoda',
    writeAComment: 'Napsat komentář...',
    writeALiveChatMessage: 'Psát a Živý chat message...',
    xRayCardSuggestionNotFound: 'X-Ray karta suggestion Nenalezeno.',
    xRayCardSuggestionSentTo: 'X-Ray karta suggestion odeslán do tvůrce review fronta.',
    xRayCardTitleIsRequired: 'X-Ray karta název je povinné.',
    xRayCardTitleMustBe: 'X-Ray karta název musí být 80 znaků nebo fewer.',
    xRayVideoInfo: 'X-Ray video Informace',
  },
  downloads: {
    allOfflineVideosRemoved: 'Vše offline videa removed',
    allOfflineVideosWereRemovedDownload: 'Vše offline videa byli removed. Stáhnout váš oblíbené videa do sledovat bez mobilní data.',
    deleteAllDownloadedVideos: 'Smazat vše downloaded videa?',
    downloadPausedBecauseDownloadOverWi: 'Stáhnout pozastaveno because "Stahování pouze přes Wi-Fi" je Povoleno na a cellular připojení.',
    downloaded: 'Staženo',
    downloads: 'Downloads',
    fileSize: 'Soubor Velikost',
    formatCodec: 'Format & Codec',
    free: 'Zdarma',
    internalAppStorage: 'Internal App Úložiště',
    loadingMoreDownloadedVideos: 'Načítání více downloaded videa...',
    manage: 'Manage',
    noDownloadedVideosYet: 'Zatím žádná stažená videa',
    noOfflineVideosToPlay: 'Ne offline videa do přehrát',
    offlineDemoDownloadsRestored: 'Offline demo downloads restored',
    offlineFileDetails: 'Offline Soubor Details',
    offlineVideoOptions: 'Možnosti videa bez připojení',
    playAll: 'Přehrát Vše',
    playOfflineVideo: 'Přehrát Offline video',
    playingOffline: 'Přehrává se offline',
    removeFromOfflineStorage: 'Odebrat z Offline Úložiště',
    restoreOfflineDemoCollection: 'Restore Offline Demo Collection',
    smartRecommendedDownloads: 'Smart Recommended Downloads',
    storage: 'Úložiště',
    targetQuality: 'Target Kvalita',
    title: 'Název',
    videosBelowCanBePlayedAnytime: 'Videa pod může být played kdykoli bez internetové připojení nebo mobilní data.',
    wiFiOnlyOn: 'Wi-Fi Only Na',
    yesDeleteAll: 'Ano, Smazat vše',
  },
  community: {
    attachment: '[Attachment]',
    add: '+ Přidat',
    addWatchlist: '+ Přidat Watchlist',
    msg_1Hour: '+1 Hodina',
    msg_30Coins: '+30 Mince',
    msg_1TapFill: '1-Klepněte Fill',
    msg_100Completed: '100% dokončeno',
    msg_15Seconds: '15 sekundy',
    msg_2DaysAgo: '2 dny zpět',
    msg_25VotingOptions: '2–5 hlasování options',
    msg_30Seconds: '30 sekundy',
    msg_5DaysAgo: '5 dny zpět',
    msg_5Seconds: '5 sekundy',
    msg_60Seconds: '60 sekundy',
    accept: 'Přijmout',
    acceptRequest: 'Přijmout request',
    accountIsRestricted: 'Účet je restricted.',
    activeTitles: 'Aktivní Titles',
    addAShortNoteOptional: 'Přidat a short note (volitelné)...',
    addChannels: 'Přidat Channels',
    addPoll: 'Přidat anketa',
    addToCategory: 'Přidat do category',
    addToPlaylist: 'Přidat do Seznam videí',
    addYourQuoteComment: 'Přidat váš quote komentář...',
    addedToWatchLater: 'Added do Přehrát později',
    airing: 'AIRING',
    airingNow: 'Airing Nyní',
    allHours: 'Vše Hodiny',
    allSubscriptions: 'Vše subscriptions',
    allowFollowersToParticipateBySending: 'Povolit sledující do participate od sending posts a odpovědi',
    allowFollowersToSubmitPostsIn: 'Povolit sledující do submit posts v váš Posts tab',
    analytics: 'Analýzy',
    animatedGifBannerUploaded: 'Animated GIF banner uploaded!',
    animationAndSeriesCollectionsCuratedBy: 'Animace a seriál collections curated od tvůrce.',
    animeSeries: 'Anime / Seriál',
    animeFanClubsCuratedTopicsChat: 'Anime fanoušek clubs, curated topics, chat rooms & sledovat party events.',
    appearanceIdentityStudioLinks: 'Vzhled, identita & studio odkazy',
    approved50Exp: 'Schváleno (+50 EXP)',
    archiveChat: 'Archive chat',
    attachImage: 'Attach obrázek',
    attachKurotubeVideo: 'Attach KuroTube video',
    attachPhoto: 'Attach fotografie',
    attachVideo: 'Attach video',
    attachedVideo: 'Attached video',
    attachment_2: 'Attachment',
    audioDubbing: 'zvuk Dubbing',
    autoPublish: 'Automaticky-publikovat',
    autoPublishSchedule: 'Automaticky-Publikovat Naplánovat',
    automaticallySyncedForEveryVideoAnd: 'Automatically synced pro každý video a Short vy sledovat.',
    avatarUpdated: 'avatar aktualizován!',
    backToCircleDirectory: 'Zpět do Circle Directory',
    backToMessagesList: 'Zpět do messages list',
    backToProfileMenu: 'Zpět do Profil nabídka',
    backToSeriesHub: 'Zpět do Seriál Hub',
    backToToday: 'Zpět do Dnes',
    banFromCircle: 'Ban z Circle',
    bannedMembers: 'Zablokován Členové',
    bannerSafeArea: 'Banner Safe Area',
    beFriendlyRespectFellowMembersNo: 'Být friendly & respect fellow členové\nNo untagged spoilers',
    beFriendlyAndRespectFellowMembers: 'Být friendly a respect fellow členové.',
    blockUser: 'Blokovat uživatel',
    bookmarkFavoriteTimestamp: 'Záložka oblíbené timestamp',
    bookmarkMomentStartSec: 'Záložka Moment Začít (sec)',
    braveSoulGoForgeThoseTrending: 'Brave soul! Jít forge ty trendy komentáře!',
    broadcasts: 'broadcasts',
    byPopularity: 'Od popularity',
    calendar: 'Calendar',
    cannotSanctionTheCircleOwner: 'Cannot sanction Circle vlastník.',
    cannotSendMessageDueToAn: 'Cannot Odeslat zprávu due do an aktivní blokovat.',
    cannotStartAConversationBecauseOne: 'Cannot začít a conversation because one party blokováno other.',
    canvasIsUnavailableInNonBrowser: 'Canvas je Nedostupné v non-browser environment.',
    capsuleTimezone: 'Capsule časové pásmo',
    categories: 'Kategorie',
    categoriesMenu: 'Kategorie nabídka',
    categoriesOfChannels: 'Kategorie z channels',
    categorizeThisChannelForEasierAccess: 'Categorize toto kanál pro easier přístup',
    categoryDeleted: 'Category smazán.',
    categoryFilter: 'Category filtr:',
    categoryNameCannotBeEmpty: 'Category jméno cannot být prázdné.',
    categoryOptions: 'Category options',
    categoryTitle: 'Category název...',
    categoryUpdated: 'Category aktualizován!',
    ch: 'ch',
    changeBanner: 'Změnit Banner',
    changeWatchlistStatus: 'Změnit watchlist status',
    channelBannerUpdated: 'Kanál banner aktualizován!',
    channelBio: 'Kanál Bio',
    channelBioMax3000Words: 'Kanál bio max 3000 words',
    channelCategoriesUpdated: 'Kanál kategorie aktualizován!',
    channelClub: 'Kanál Club',
    channelCommunityLinkCopiedToClipboard: 'Kanál komunita odkaz zkopírováno do clipboard!',
    channelDisplayName: 'Kanál zobrazit jméno',
    channelIdentity: 'Kanál identita',
    channelLinkCopiedToClipboard: 'Kanál odkaz zkopírováno do clipboard!',
    channelName: 'Název kanálu',
    channelNameCannotBeEmpty: 'Název kanálu cannot být prázdné',
    channelNotFound: 'Kanál Nenalezeno',
    channelSavedToCategory: 'Kanál saved do category!',
    channelUrl: 'Kanál URL',
    channels: 'channels',
    channelsSelected: 'channels vybráno',
    channelsYouFollowAreHiddenFrom: 'Kanály, které sleduješ, jsou skryty před návštěvníky',
    chatAttachment: 'Chat attachment',
    chatRoomIsQuietSayHello: 'Chat room je quiet. Říct dobrý den do členové!',
    chatRoomModerationRules: 'Chat Room Moderation & Rules',
    chatRooms: 'Chat Rooms',
    choosePhotoFromDevice: 'Vyberte fotografie z zařízení',
    chooseVideoToSend: 'Vyber video k odeslání',
    circleBanRemoved: 'Circle ban removed.',
    circleCategory: 'Circle Category',
    circleInviteCode: 'Circle Invite Kód',
    circleModerationSettingsSaved: 'Circle moderation Nastavení bylo uloženo!',
    circleName: 'Circle Jméno',
    circleNameIsRequired: 'Circle jméno je povinné.',
    circleNotFound: 'Circle Nenalezeno.',
    circleOwnerCannotLeaveBeforeDeleting: 'Circle vlastník cannot leave před deleting nebo transferring ownership.',
    circleRules: 'Circle Rules',
    circleRules1PerLine: 'Circle Rules (1 per line)',
    circlesCommunities: 'Circles & Communities',
    claimEpisodeTranslationOrVoiceDubbing: 'Claim epizoda překlad nebo voice-dubbing quests, nahrát váš track, a earn guild bounties upon tvůrce approval.',
    claimedBy: 'Claimed od',
    classicBroadcastAlmanac: 'Classic Broadcast Almanac',
    clipsMoments: 'Clips & Moments',
    closeComposer: 'Zavřít composer',
    closeForm: 'Zavřít formulář',
    closeImage: 'Zavřít obrázek',
    closeOptions: 'Zavřít options',
    closePreview: 'Zavřít Náhled',
    collapseReplies: 'Collapse odpovědi',
    collectionOfVideosYouHaveLiked: 'Collection z videa vy mít liked.',
    commentCannotBeEmpty: 'Komentář cannot být prázdné.',
    commentOptions: 'Komentář options',
    commentsDanmaku: 'Komentáře / Danmaku',
    commentsAreTurnedOffByThe: 'Komentáře jsou turned off od tvůrce pro toto video.',
    communityRequested: 'Komunita requested',
    communityScoreDistribution: 'Komunita Skóre Distribution',
    communitySettings: 'Komunita nastavení',
    completed: 'Dokončeno',
    connectedLinks: 'Připojeno Odkazy',
    contextNoteOrTranslationStyle: 'Context note nebo překlad style...',
    contributionNotFound: 'Contribution Nenalezeno.',
    contributionsAreDisabledByTheVideo: 'Contributions jsou Zakázáne od video vlastník.',
    conversationArchived: 'Conversation archived.',
    conversationNotFound: 'Conversation Nenalezeno.',
    conversations: 'Conversations',
    copyInviteCode: 'Kopírovat invite kód',
    create: 'Vytvořit',
    createCategory: 'Vytvořit category',
    createCircle: 'Vytvořit Circle',
    createGroup: 'Vytvořit Skupina',
    createGroupChat: 'Vytvořit skupina chat',
    createGroupChatMax50: 'Vytvořit Skupina Chat (Max 50)',
    createNewChatRoom: 'Vytvořit nový Chat Room',
    createNewCommunityCircle: 'Vytvořit nový Komunita Circle',
    createNewPlaylist: 'Vytvořit nový seznam videí',
    createPoll: 'Vytvořto anketu',
    createPoll_2: 'Vytvořto anketu',
    createPost: 'Vytvořit post',
    createTrackQuest: 'Vytvořit Track Quest',
    createYourFirstCircleForAnime: 'Vytvořit váš first Circle pro anime, discussion topics, nebo kanál fanoušek clubs!',
    creatorViewerOnKurotube: 'Tvůrce & divák na KuroTube.',
    creatorLiveStreamsWillAppearHere: 'Tvůrce živě streams bude appear zde automatically.',
    creatorQuickTemplates: 'Tvůrce Quick Templates',
    curatedMultiSeasonEpisodesAutoTracked: 'Curated multi-sezóna epizody, automaticky-tracked průběh, a watchlist management.',
    curatedVideoAndAnimationCreatorOn: 'Curated video a animace tvůrce na KuroTube.',
    daytime: 'Daytime',
    decline: 'Odmítnout',
    declineRequest: 'Odmítnout request',
    deleteCategory: 'Smazat category',
    deleteComment: 'Smazat komentář',
    deleteMessage: 'Smazat message',
    deletePost: 'Smazat Post',
    demoteToMember: 'Demote do člen',
    describeTheFocusOfThisCircle: 'Describe focus z toto circle...',
    directMessages: 'Direct Messages',
    discoverSeries: 'Discover Seriál',
    discussion: 'Discussion',
    discussionPosted: 'Discussion posted!',
    dislikeComment: 'Dislike komentář',
    dismissCard: 'Dismiss karta',
    doesNotMeetSyncOrAudio: 'Dělá ne meet synchronizovat nebo zvuk kvalita standards yet.',
    downloadPausedBecauseDownloadOverWi: 'Stáhnout pozastaveno because "Stahování pouze přes Wi-Fi" je Povoleno na cellular síť.',
    downloadPausedBecauseDownloadOverWi_2: 'Stáhnout pozastaveno because "Stahování pouze přes Wi-Fi" režim je aktivní na cellular síť.',
    downloadPngMemoryCard: 'Stáhnout PNG memory karta',
    downloadVideoSaveOffline: 'Stáhnout video (Uložit bez připojení)',
    dropped: 'Dropped',
    dubbingAudioFormatMustBeMp3: 'Dubbing zvuk format musí být.mp3,.wav,.ogg,.webm,.m4a, nebo.mp4.',
    dynamicPost: 'dynamický Post',
    earlier: 'Dříve',
    editCategory: 'Upravit category',
    editCategory_2: 'Upravit Category',
    editChannel: 'Upravit kanál',
    editMessage: 'Upravit message',
    editPost: 'Upravit post',
    editPost_2: 'Upravit Post',
    editTimeCapsule: 'Upravit Čas Capsule',
    edited: 'edited',
    editingMessage: 'úprava message...',
    emojiReaction: 'Emoji reaction',
    enterACircleInviteCode: 'Zadejte a Circle invite kód.',
    episodeTitleAndReferenceVideoAre: 'Epizoda název a reference video jsou povinné.',
    episodes: 'epizody',
    episodesWatched: 'epizody watched',
    eventNotFound: 'Event Nenalezeno.',
    eventTitle: 'Event Název',
    exampleMangaSpoilers: 'example: manga-spoilers',
    exampleMechaAnimeFanClub: 'Example: Mecha Anime fanoušek Club',
    exampleSpecialEpisodeWatchParty: 'Example: Special Epizoda Sledovat Party',
    exploreCircles: 'Prozkoumat Circles',
    exploreVideos: 'Prozkoumat Videa',
    failedToCreateCircle: 'Nepodařilo se vytvořit kruh.',
    failedToCreateEvent: 'Nepodařilo se vytvořit událost.',
    failedToCreateGroup: 'Nepodařilo se vytvořit skupina.',
    failedToCreateQuestRequest: 'Nepodařilo se vytvořit quest request.',
    failedToCreateRoom: 'Nepodařilo se vytvořit room.',
    failedToExportMemoryCard: 'Nepodařilo se export memory karta.',
    failedToGenerateMemoryPng: 'Nepodařilo se generate memory PNG.',
    failedToImportPlaylistsJson: 'Nepodařilo se import seznamy videí JSON.',
    failedToInitialize2dCanvasContext: 'Nepodařilo se initialize 2D plátna kontext.',
    failedToPostSeriesDiscussion: 'Nepodařilo se post seriál discussion.',
    failedToProcessAvatar: 'Nepodařilo se process avatar:',
    failedToProcessBanner: 'Nepodařilo se process banner:',
    failedToProcessQuestClaim: 'Nepodařilo se process quest claim.',
    failedToQuoteRepost: 'Nepodařilo se quote repost.',
    failedToRenderMemoryCardPreview: 'Nepodařilo se render memory karta náhled.',
    failedToRepost: 'Nepodařilo se repost.',
    failedToSavePost: 'Nepodařilo se uložit post.',
    failedToSaveProfile: 'Nepodařilo se Uložto profil',
    failedToSaveSettings: 'Nepodařilo se uložit nastavení.',
    failedToSendChatRoomMessage: 'Nepodařilo se send chat room message.',
    failedToSendComment: 'Nepodařilo se send komentář.',
    failedToSendMessage: 'Nepodařilo se Odeslat zprávu.',
    failedToSendToThisUser: 'Nepodařilo se send do toto uživatel.',
    failedToShareVideoToChat: 'Nepodařilo se sdílet video do chat.',
    failedToUnfollow: 'Nepodařilo se unfollow',
    failedToUpdateFollowStatus: 'Nepodařilo se aktualizovat sledovat status',
    failedToUpdateMembership: 'Nepodařilo se aktualizovat membership.',
    failedToUpdateWatchlist: 'Nepodařilo se aktualizovat watchlist.',
    fanForum: 'fanoušek Forum',
    fanForumOpenFollowersCanAlso: 'fanoušek Forum Otevřen — sledující může also vytvořit posts.',
    featuredAnimatedSeriesOnKurotube: 'Doporučené animated seriál na KuroTube.',
    featuredPostPinnedToTop: 'Doporučené post pinned do nahoře',
    flashbackOfWatchedVideosMomentClips: 'Flashback z watched videa, moment clips & odznaky z předchozí years',
    followAtLeast1SeriesFirst: 'Sledovat v least 1 seriál first do export schedules do váš calendar (.ics).',
    followCreatorsFirstToAddThem: 'Sledovat tvůrci first do přidat je do a category.',
    followThisChannel: 'sledovat toto kanál',
    followYourFavoriteCreatorsBelowSo: 'Sledovat váš oblíbené tvůrci pod so oni appear vpravo v váš subscriptions list a kategorie.',
    followedChannelsHaveNoVideoUploads: 'Sledované kanály zatím nemají žádná nahraná videa.',
    followerDiscussionForum: 'Sledující Discussion Forum',
    followerPostsEnabled: 'Sledující posts Povoleno',
    followersFollowingListIsPrivatePer: 'Sledující & sledováno list je soukromé per soukromí nastavení.',
    followingSeries: 'Sledováno seriál!',
    fullSchedule: 'Full Naplánovat',
    gallery: 'Gallery',
    generalTopic: 'General Topic',
    generateNewCode: 'Generate nový kód',
    group: 'Skupina',
    groupChat: 'Skupina Chat',
    groupChatNameIsRequired: 'Skupina chat jméno je povinné.',
    groupChatName: 'Skupina chat jméno...',
    groupChatsSupportUpTo50: 'Skupina chats podpora nahoru do 50 členové.',
    haveAnInviteCodeEnterCode: 'Mít an invite kód? Zadejte kód...',
    hideFollowingList: 'Skrýt Sledováno List',
    hideSceneStrip: 'Skrýt Scene Strip',
    hideSpoilers: 'Skrýt Spoilers',
    highQualityAnimationMusicVideoAnd: 'High-kvalita animace, hudba video, a independent documentary kanál.',
    history: 'Historie',
    historyOptions: 'Historie options',
    image: 'Obrázek',
    imagePreview: 'Obrázek náhled',
    importJson: 'Import JSON',
    inProgress: 'V Průběh',
    incognitoModeIsActiveCurrentWatches: 'Incognito režim je aktivní: aktuální watches a Soukromé Vault items jsou nikdy added do Memories.',
    incomingMessageRequests: 'Incoming Message Requests',
    independentCreativeChannelOnKurotubeShowcasing: 'Independent creative kanál na KuroTube showcasing original animace, J-pop hudba videa, behind--scenes documentaries, a exclusive visual works.',
    interactionVisibility: 'Interaction & Viditelnost',
    invalidChatRoomName: 'Neplatné chat room jméno.',
    invalidReleaseTime: 'Neplatné vydání čas.',
    invalidSeasonForThisSeries: 'Neplatné sezóna pro toto seriál.',
    inviteCodeIsInvalidOrExpired: 'Invite kód je neplatné nebo vypršel.',
    inviteCodeUpdated: 'Invite kód aktualizován.',
    isNotSomeoneYouFollowAccept: 'je ne someone vy sledovat. Přijmout message request?',
    isTyping: 'je typing...',
    join: 'Join',
    joinRequestSentToModerators: 'Join request odeslán do moderators!',
    joinRequests: 'Join Requests',
    joinRoom: 'Join Room',
    joinThisCircleFirstToSend: 'Nejprve se připoj k tomuto kruhu, abys mohl(a) odesílat zprávy.',
    joinedOnOct142025: 'Připojil(a) se Oct 14, 2025',
    k: 'K',
    kickMember: 'Kick člen',
    kidsProfileName: 'Kids profil jméno...',
    kurotubeStickers: 'KuroTube Stickers',
    kurotubeUser: 'KuroTube Uživatel',
    languageAndSubtitleSupportIsAvailable: 'Jazyk a subtitle podpora je K dispozici v Indonesian, English (Nás), English (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, a Russian.',
    languageAndTrackLabelAreRequired: 'Jazyk a track popisek jsou povinné.',
    languageCodeIsRequired: 'Jazyk kód je povinné.',
    latest: 'Nejnovější',
    latestAnimation: 'Nejnovější Animace',
    levelTier: 'Úroveň Tier',
    library: 'Knihovna',
    liked: 'Liked',
    likedClip: 'Liked Clip',
    likedVideos: 'Oblíbená videa',
    likedVideos_2: 'Oblíbená videa',
    linkCopied: 'Odkaz zkopírováno!',
    linkVideo: 'Odkaz video',
    links: 'Odkazy',
    loadingChannel: 'Načítání Kanál...',
    loadingCircle: 'Načítání Circle...',
    loadingCircles: 'Načítání Circles...',
    loadingComments: 'Načítání komentáře...',
    loadingMemoriesArchive: 'Načítání memories archive...',
    loadingQuestBoard: 'Načítání quest board...',
    loadingSchedule: 'Načítání naplánovat...',
    loadingSeries: 'Načítání seriál...',
    m: 'M',
    managePlaylistsInStudio: 'Manage seznamy videí v Studio',
    markAsSpoiler: 'Označit jako Spoiler',
    markCommentAsSpoiler: 'Označit komentář jako spoiler',
    markWatched: 'Označit Watched',
    maximum9ImagesPerPost: 'Maximum 9 obrázky per post.',
    maximumGifFileSizeIs15: 'Maximum GIF soubor velikost je 15 MB',
    member: 'Člen',
    memberBannedFromCircle: 'Člen zablokován z Circle.',
    memberKicked: 'Člen kicked.',
    members: 'Členové',
    membersList: 'Členové List',
    memoriesCategoryFilter: 'Memories category filtr',
    memoriesTimezone: 'Memories časové pásmo',
    memoryCardIsReadyToShare: 'Memory karta je ready do sdílet!',
    memoryCardSharingCancelled: 'Memory karta sharing zrušeno.',
    message: 'Message',
    messageFilteredSmartFilterBlockedWords: 'Message filtered (Smart Filtr / Blokováno Words) — Klepněte do zobrazit',
    messageRequestAccepted: 'Message request přijato!',
    messageRequestDeclined: 'Message request odmítnuto.',
    messageUpdated: 'Message aktualizován.',
    more: 'více',
    moreInfo: 'Více Informace',
    moreOptions: 'Více options',
    mostRelevant: 'Most relevant',
    mostVideos: 'Most videa',
    mostViewed: 'Nejsledovanější',
    music: 'Hudba',
    muteChatNotifications: 'Ztlumit chat oznámení',
    muteRemoved: 'Ztlumit removed.',
    muteUser: 'Ztlumit Uživatel',
    myCircles: 'Můj Circles',
    myClip: 'Můj Clip',
    mySubmissions: 'Můj Submissions',
    new1On1Chat: 'nový 1-na-1 chat',
    newCategory: 'nový category',
    newCategory_2: 'nový Category',
    newCategoryCreated: 'nový category vytvořen!',
    newPlaylist: 'nový Seznam videí',
    newPost: 'nový Post',
    newRoom: 'nový Room',
    newestReleases: 'Nejnovější releases',
    next: 'Další',
    nextDate: 'Další datum',
    nextDay: 'Další den',
    nextMonth: 'Příští měsíc',
    next_2: 'Další:',
    night: 'Night',
    noCategoriesYetTapNewCategory: 'Zatím žádné kategorie yet. Klepněte "+ Nová kategorie" do vytvořit one.',
    noChannelCategoriesYet: 'Zatím žádné kanál kategorie yet.',
    noChannelsInThisCategoryYet: 'Zatím žádné channels v toto category yet.',
    noCirclesFoundYet: 'Zatím žádné circles nalezeno yet',
    noCommentsYetBeTheFirst: 'Zatím žádné komentáře. Buďte první, kdo okomentuje!',
    noCommentsYetBeTheFirst_2: 'Zatím žádné komentáře. Být first!',
    noConversationsInThisTabYet: 'Zatím žádné conversations v toto tab yet.',
    noDiscussionsYet: 'Zatím žádné discussions yet.',
    noEpisodesAddedToThisSeason: 'Ne epizody added do toto sezóna yet.',
    noFollowedChannelsYet: 'Zatím žádné sledované kanály',
    noHistoryMatchesYourFilters: 'Ne historie shody váš filters.',
    noLiveStreamsRightNow: 'Ne Živě Streams Vpravo Nyní',
    noMatchingCategories: 'Ne matching kategorie.',
    noMatchingSeriesFound: 'Ne matching seriál nalezeno.',
    noMessagesYet: 'Zatím žádné messages yet',
    noMessagesYetStartAConversation: 'Zatím žádné messages yet. Začít a conversation nebo sdílet váš oblíbené video!',
    noPostsInThisCategoryYet: 'Zatím žádné posts v toto category yet.',
    noPostsInThisCircleYet: 'Zatím žádné posts v toto Circle yet.',
    noRequestsMatchingThisFilter: 'Ne requests matching toto filtr.',
    noScheduledEpisodesMatchThisFilter: 'Ne naplánováno epizody shodují toto filtr.',
    noSpamHarmfulLinksOrUnmarked: 'Ne spam, harmful odkazy, nebo unmarked spoilers.',
    noVideos: 'Ne Videa',
    noVideosInThisCollectionYet: 'Zatím žádné videa v toto collection yet.',
    noVideosToPlay: 'Ne videa do přehrát',
    noWatchActivityYet: 'Zatím žádné sledovat activity yet.',
    noWatchPartyEventsScheduledYet: 'Zatím žádné sledovat Party events naplánováno yet.',
    noWatchlistItemsInThisStatus: 'Ne watchlist items v toto status.',
    none: 'Žádné',
    notAuthorizedToDeleteThisMessage: 'Nemáte oprávnění do smazat toto message.',
    notAuthorizedToEditThisPost: 'Nemáte oprávnění do upravit toto post.',
    notificationPreferenceUpdated: 'Notification preference aktualizován.',
    off0s: 'Off (0s)',
    offAir: 'Off-Air',
    oldestReleases: 'Nejstarší releases',
    onKurotube: 'na KuroTube',
    onAir: 'Na-AIR',
    ongoing: 'Ongoing',
    onlyCreatorsOrAdminsCanManage: 'Only tvůrci nebo admins může manage seriál.',
    onlyTheCircleOwnerCanChange: 'Only Circle vlastník může změnit moderátor roles.',
    onlyTheCircleOwnerOrModerators: 'Only Circle vlastník nebo moderators může perform toto action.',
    onlyTheClaimerOrAnAdmin: 'Only claimer nebo an admin může vydání toto claim.',
    onlyTheVideoOwnerCanChange: 'Only video vlastník může změnit contribution permissions.',
    onlyTheVideoOwnerOrAn: 'Only video vlastník nebo an admin může schválit/zamítnout toto contribution.',
    openHistory: 'Otevřen Historie',
    openVideoDetails: 'Otevřen Podrobnosti videa',
    originalPostNotFound: 'Original post Nenalezeno.',
    pauseHistory: 'Pozastavit Historie',
    pendingApproval: 'Čeká Approval',
    personalized: 'Personalized',
    photo: 'fotografie',
    photoGallery: 'fotografie Gallery',
    pin: 'Pin',
    pinChat: 'Pin chat',
    pinPost: 'Pin post',
    planToWatch: 'Plan do Sledovat',
    playAll: 'Přehrát vše',
    playInShorts: 'Přehrát v Shorts',
    playNow: 'Přehrát nyní',
    playlistMenu: 'Seznam videí nabídka',
    playlistName: 'Seznam videí jméno...',
    playlistOptions: 'Seznam videí options',
    playlistTitle: 'Seznam videí Název',
    playlistsExportedToJson: 'seznamy videí exported do JSON!',
    pleaseSignInFirstToSave: 'Prosím Přihlásit se first do uložit do watchlist.',
    pleaseSignInFirstToSubmit: 'Prosím Přihlásit se first do submit a contribution.',
    pleaseSignInFirst: 'Prosím Přihlásit se first.',
    pleaseSignInToFollowThis: 'Prosím Přihlásit se do sledovat toto seriál.',
    pleaseSignInToMarkEpisodes: 'Prosím Přihlásit se do označit epizody.',
    pleaseSignInToSubmitA: 'Prosím Přihlásit se do submit a hodnocení.',
    pollNotFound: 'Anketa Nenalezeno.',
    postContainsSpoilers: 'Post Contains Spoilers',
    postContentCannotBeEmpty: 'Post obsah cannot být prázdné.',
    postDeleted: 'Post smazán.',
    postLinkCopiedToClipboard: 'Post odkaz zkopírováno do clipboard',
    postLinkCopied: 'Post odkaz zkopírováno!',
    postNewQuest: 'Post nový Quest',
    postNotFound: 'Post Nenalezeno.',
    postOptions: 'Post options',
    postPinnedToTopOfFeed: 'Příspěvek připnutý nahoře v kanálu příspěvků',
    postPinned: 'Post pinned.',
    postScheduledForAutomaticPublishing: 'Post naplánováno pro automatic publishing.',
    postUpdated: 'Post aktualizován.',
    posting: 'Posting...',
    posts: 'Posts',
    prev: 'Prev',
    previousDate: 'Předchozí datum',
    previousDay: 'Předchozí den',
    previousMonth: 'Předchozí měsíc',
    privateApprovalCode: 'Soukromé (Approval / Kód)',
    privateFollowingList: 'Soukromé Sledováno List',
    privateVideos: 'Soukromé videa',
    profileAndChannelUpdated: 'Profil a kanál aktualizován!',
    publicInstantJoin: 'Veřejné (Instant Join)',
    publicOpenForum: 'Veřejné • Otevřen Forum',
    publicVideos: 'Veřejné videa',
    publish: 'Publikovat',
    publishEvent: 'Publikovat Event',
    publishFailed: 'Publikovat Selhalo',
    publishRequest: 'Publikovat Request',
    questBoard: 'Quest Board',
    questClaimReleased: 'Quest claim released.',
    questClaimedSubmitYourTrack: 'Quest claimed! Submit váš track.',
    questRequestPublished: 'Quest request publikováno!',
    quoteRepostPublished: 'Quote repost publikováno!',
    ratingScoreMustBeBetween1: 'Hodnocení skóre musí být mezi 1 a 10.',
    ratings: 'hodnocení',
    recentConversations: 'Recent Conversations',
    recentlyAdded: 'Nedávno added',
    recentlyFollowed: 'Nedávno followed',
    recentlySubscribed: 'Nedávno odebíráno',
    referenceVideoNotFoundInDatabase: 'Reference video Nenalezeno v database.',
    refreshMemories: 'Obnovit memories',
    rejectionNote: 'Rejection note:',
    relatedZone: 'Related Zone',
    releaseCalendar: 'Vydání Calendar',
    releaseScheduleNotFound: 'Vydání naplánovat Nenalezeno.',
    release: 'Vydání:',
    released: 'Released',
    remind: 'Remind',
    remindMe: 'Remind Mně',
    reminded: 'Reminded',
    reminderEnabledYouWillBeNotified: 'připomenutí Povoleno! Vy bude být notified kdy do releases.',
    reminderRemoved: 'připomenutí removed.',
    reminderTurnedOff: 'připomenutí turned off.',
    removeAttachedVideo: 'Odebrat attached video',
    removeFromHistory: 'Odebrat z historie',
    removeFromHistory_2: 'Odebrat z Historie',
    removeLink: 'Odebrat odkaz',
    removeNewImage: 'Odebrat nový obrázek',
    removeOption: 'Odebrat možnost',
    removedFromWatchHistory: 'Removed z Historie sledování',
    removedFromWatchLater: 'Removed z Přehrát později',
    reply: 'Odpovědět',
    replyAdded: 'Odpovědět added',
    replyToMessage: 'Odpovědět do message',
    replyingTo: 'Replying do',
    reportCircle: 'Nahlásit Circle',
    reportMessage: 'Nahlásit message',
    reportPost: 'Nahlásit Post',
    repost: 'Repost',
    repostPreview: 'Repost náhled',
    repostedToFeed: 'Reposted do feed!',
    requestDeclined: 'Request odmítnuto.',
    requestNotFound: 'Request Nenalezeno.',
    requestToJoin: 'Request do Join',
    resetDraft: 'Obnovit koncept',
    resetDraft_2: 'Obnovit Koncept',
    resumeHistory: 'Pokračovat Historie',
    rsvpCancelled: 'RSVP zrušeno.',
    rules1PerLine: 'Rules (1 per line)',
    saveChanges: 'Uložto změny',
    saveChannelToCategory: 'Uložit kanál do category',
    saveChannelTo: 'Uložit kanál do...',
    saveToWatchLater: 'Uložit do Přehrát později',
    savedOffline: 'Saved offline',
    savedPlaylistsArePrivate: 'Saved seznamy videí Jsou Soukromé',
    savedTitles: 'Saved Titles',
    savedToWatchLater: 'Saved do Přehrát později',
    scheduleAsTimeCapsuleConfidentialUntil: 'Naplánovat jako Čas Capsule (Confidential until unlock)',
    schedulePost: 'Naplánovat post',
    scheduleRelease: 'Naplánovat Vydání',
    scheduleWatchParty: 'Naplánovat Sledovat Party',
    searchCategories: 'Hledat kategorie',
    searchCategories_2: 'Hledat kategorie...',
    searchCategory: 'Hledat category',
    searchCircleNameOrTopic: 'Hledat circle jméno nebo #topic...',
    searchConversations: 'Hledat conversations',
    searchConversations_2: 'Hledat conversations...',
    searchInChat: 'Hledat v chat',
    searchKurotubeVideosToAttach: 'Hledat KuroTube videa do attach...',
    searchMessagesOrVideoTitles: 'Hledat zprávy nebo názvy videí...',
    searchNameOrUsername: 'Hledat jméno nebo @uživatelské jméno...',
    searchPosts: 'Hledat posts',
    searchPostsOrTopics: 'Hledat posts nebo topics...',
    searchSeriesOrTag: 'Hledat seriál nebo #tag...',
    searchUsersToDm: 'Hledat uživatelé do DM...',
    searchVideoOrLanguage: 'Hledat video nebo jazyk...',
    searchVideoTitle: 'Hledat Název videa...',
    searchVideoTitlesOrCreatorsIn: 'Hledat video titles nebo tvůrci v historie...',
    seasonNotFound: 'Sezóna Nenalezeno.',
    seasonTitleIsRequired: 'Sezóna název je povinné.',
    seasonsArchiveWatchlist: 'Sezóny Archive & Watchlist',
    selectAVideoForWatchParty: 'Vyberte a video pro Sledovat Party.',
    selectAtLeast1OtherMember: 'Vyberte v least 1 other člen do vytvořit a skupina chat.',
    selectOrStartAChat: 'Vyberte nebo Začít a Chat',
    selectVideo: 'Vyberte video',
    sendMessage: 'Odeslat zprávu',
    sendRealTime1On1: 'Send real-čas 1-na-1 messages nebo vytvořit skupiny z nahoru do 50 členové s KuroTube video sharing.',
    sendRoomMessage: 'Send room message',
    seriesCatalog: 'Seriál Catalog',
    seriesNotFound: 'Seriál Nenalezeno.',
    seriesSpotlight: 'Seriál SPOTLIGHT',
    seriesTitleIsRequired: 'Seriál název je povinné.',
    seriesLevelDiscussionIsSeparateFrom: 'Seriál-úroveň discussion je separate z individual epizoda komentáře a danmaku.',
    shareAClipAnimeTheoryOr: 'Sdílet a clip, anime theory, nebo váš další aktualizovat...',
    shareAPreviewTheoryOrNext: 'Sdílet a náhled, theory, nebo další aktualizovat...',
    shareAnnouncementsProductionClipsOrQuestions: 'Sdílet announcements, production clips, nebo otázky...',
    shareLink: 'Sdílet Odkaz',
    shareMemoryCard: 'Sdílet memory karta',
    sharePost: 'Sdílet post',
    shareTheoriesOrSeriesLevelReview: 'Sdílet theories nebo seriál-úroveň review...',
    shareToDynamicPostsFeed: 'Sdílet do dynamického kanálu příspěvků',
    shareVideoLink: 'Sdílet video Odkaz',
    shareVideoToChatPost: 'Sdílet video do konverzace / příspěvku',
    showAllCategories: 'Zobrazit Vše Kategorie',
    showOrHideSceneStrip: 'Zobrazit nebo skrýt scene strip',
    shows: 'Shows',
    signInToClaimRequests: 'Přihlásit se do claim requests.',
    signInToCreateAPlaylist: 'Přihlásit se do vytvořit a seznam videí.',
    signInToCreateASubtitle: 'Přihlásit se do vytvořit a subtitle/dubbing request.',
    signInToDiscussThisSeries: 'Přihlásit se do discuss toto seriál.',
    signInToEnableReleaseReminders: 'Přihlásit se do povolit vydání reminders.',
    signInToExportFollowedSeries: 'Přihlásit se do export followed seriál calendar.',
    signInToFollowThisSeries: 'Přihlásit se do sledovat toto seriál.',
    signInToLikePosts: 'Přihlásit se do líbí se posts.',
    signInToManageYourWatchlist: 'Přihlásit se do manage váš Watchlist',
    signInToMarkEpisodeProgress: 'Přihlásit se do označit epizoda průběh.',
    signInToRateThisSeries: 'Přihlásit se do ohodnotit toto seriál.',
    signInToReviewContributions: 'Přihlásit se do review contributions.',
    signInToSave: 'Přihlásit se do uložit',
    signInToSaveToWatch: 'Přihlásit se do uložit do Přehrát později',
    signInToSaveToYour: 'Přihlásit se do uložit do váš watchlist.',
    signInToSendVideosTo: 'Přihlásit se do send videa do direct nebo skupina chats.',
    signInToSharePosts: 'Přihlásit se do sdílet posts.',
    signInToUpvoteRequests: 'Přihlásit se do upvote requests.',
    signInToUpvote: 'Přihlásit se do upvote.',
    signInToViewFollowedChannels: 'Přihlásit se do Zobrazit Followed Channels',
    signInToVoteInPolls: 'Přihlásit se do hlasovat v ankety.',
    signInToYourKurotubeAccount: 'Přihlas se ke svému účtu KuroTube, abys mohl(a) odesílat přímé zprávy a připojovat se ke skupinovým konverzacím v reálném čase.',
    simulcastReleaseCalendar: 'Simulcast Vydání Calendar',
    slowModeSeconds: 'Slow režim (sekundy)',
    sortBy: 'Seřadit podle',
    start1On1Chat: 'Začít 1-na-1 Chat',
    startWatchingAnyVideoOrShort: 'Začít sledování any video nebo Short — váš activity bude appear vpravo zde.',
    startsAt: 'Starts v',
    subProfileWithKidFriendlyContent: 'Sub-profil s kid-friendly obsah filtr',
    submitTrack: 'Submit Track',
    subscriptionOptions: 'Subscription options',
    subscriptionsExportedToOpml: 'Subscriptions exported do OPML',
    subscriptionsFeed: 'Subscriptions Feed',
    subtitleDubbingQuestBoard: 'Subtitle & Dubbing Quest Board',
    subtitleFileHasNoValidDialogue: 'Subtitle soubor má ne valid dialogue cues.',
    subtitleFormatMustBeVttSrt: 'Subtitle format musí být.vtt,.srt, nebo.ass/.ssa.',
    tapAnyHighlightedDateToInspect: 'Klepněte any highlighted datum do inspect releases',
    tapCardForProfileFullCatalog: 'Klepněte karta pro profil & full catalog',
    targetEpisode: 'Target Epizoda',
    targetUserNotFound: 'Target Uživatel nenalezen.',
    targetVideo: 'Target video',
    targetVideoNotFound: 'Target video Nenalezeno.',
    tellViewersAboutYourChannelAnd: 'Říct diváci o aplikaci váš kanál a nahrát naplánovat...',
    the15MinutePostEditWindow: '15minutové okno pro úpravu příspěvku vypršelo.',
    theAccountOwnerHasHiddenSaved: ' účet vlastník má skryto saved seznamy videí per jejich soukromí preferences.',
    theChannelOwnerHasTemporarilyDisabled: ' kanál vlastník má temporarily Zakázáne posts z sledující.',
    theCreatorDisabledCommunityContributionsFor: ' tvůrce Zakázáne komunita contributions pro toto video.',
    thisRequestHasAlreadyBeenFulfilled: 'Toto request má již bylo fulfilled.',
    thisUserDoesNotAcceptIncoming: 'Toto uživatel dělá ne přijmout incoming messages.',
    timeCapsule: 'Čas Capsule',
    timeCapsuleMode: 'Čas Capsule režim',
    timeCapsuleUnlockTime: 'Čas capsule unlock čas',
    timeCapsuleCommentContentIsLocked: 'Čas-capsule komentář obsah je uzamčen until unlock čas.',
    today: 'Dnes',
    toggleWatchlist: 'Toggle Watchlist',
    tomorrow1200: 'Zítra 12:00',
    tonight1900: 'Dnes večer 19:00',
    topComments: 'Nejlepší komentáře',
    topRated: 'Nahoře Rated',
    topic: 'Topic',
    topicTag: 'Topic Tag',
    totalEpisodes: 'Celkem Epizody',
    trackType: 'Track Typ',
    translateComment: 'Translate komentář',
    tryChangingYourSearchKeywordsOr: 'Zkuste změnit vyhledávací klíčová slova nebo vybrat "Vše" filtr.',
    unableToOpenConversation: 'Unable do otevřen conversation.',
    unableToOpenDmConversation: 'Unable do otevřen DM conversation.',
    unclaim: 'Unclaim',
    unfollow: 'Unfollow',
    unfollowedSeries: 'Unfollowed seriál.',
    unsupportedFormatChoosePngJpgJpeg: 'Unsupported format. Vyberte.png,.jpg,.jpeg,.heic, nebo.gif',
    upTo9Images: 'Nahoru do 9 obrázky',
    uploadImage: 'Nahrát obrázek',
    user: 'Uživatel',
    videoFeed: 'video Feed',
    videoLinkCopied: 'video odkaz zkopírováno!',
    videoOptions: 'video options',
    videoRemovedFromWatchHistory: 'video removed z Historie sledování.',
    videoSentToNewChat: 'Video odesláno do nové konverzace!',
    videoSharedToConversation: 'Video sdíleno do konverzace!',
    videoSharedToDynamicPostsFeed: 'Video sdíleno do dynamického kanálu příspěvků!',
    videosYouSavedToWatchLater: 'Videa vy saved do Přehrát později.',
    videosYouWatchWillAutomaticallyAppear: 'Videa vy sledovat bude automatically appear zde.',
    viewChannel: 'Zobrazit Kanál →',
    viewFullWeeklySchedule: 'Zobrazit Full Týdně Naplánovat',
    viewKurowrapped: 'Zobrazit KuroWrapped',
    viewPlaylist: 'Zobrazit seznam videí',
    viewPlaylistDetails: 'Zobrazit seznam videí details',
    viewSeries: 'Zobrazit Seriál',
    viewVideo: 'Zobrazit video',
    viewVideoFeed: 'Zobrazit video Feed',
    viewer: 'divák',
    viewingFollowersList: 'Viewing sledující list',
    visual: 'Visual:',
    vote: 'Hlasovat',
    votes: 'hlasy',
    votes_2: 'Hlasy',
    watchHistory: 'Historie sledování',
    watchHistoryIsEmpty: 'Historie sledování je prázdné',
    watchHistoryRecordingPaused: 'Historie sledování recording pozastaveno.',
    watchHistoryRecordingResumed: 'Historie sledování recording resumed.',
    watchParty: 'Sledovat Party',
    watchPartyEventTitleIsRequired: 'Sledovat Party event název je povinné.',
    watchPartyScheduleCreated: 'Sledovat Party naplánovat vytvořen!',
    watchSeries: 'Sledovat Seriál',
    watching: 'sledování',
    watchlist: 'Watchlist',
    watchlistCompletion: 'Watchlist Completion',
    watchlistStatus: 'Watchlist status',
    watchlistStatus_2: 'Watchlist Status',
    watchlistUpdated: 'Watchlist aktualizován',
    whenYouWatchAnimeCreateHighlight: 'Kdy vy sledovat anime, vytvořit highlight clips, nebo unlock odznaky dnes, ty moments bude reappear na toto datum Příští rok.',
    wordFilterCommaSeparated: 'Word Filtr (comma-separated)',
    words: 'words',
    writeAConfidentialMessageForThe: 'Psát a confidential message pro future...',
    writeAMessageOrAttachMedia: 'Psát a message nebo attach media first.',
    writeAMessageAttachAnImage: 'Psát a message, attach an obrázek, nebo vybrat a video do send.',
    writeAMessage: 'Psát a message...',
    writeAReply: 'Psát a odpovědět...',
    writeYourPostContentFirst: 'Psát váš post obsah first',
    yesterday: 'Včera',
    you: 'Vy',
    youAreBannedFromThisCircle: 'Vy jsou zablokován z toto Circle.',
    youAreNotAMemberOf: 'Vy jsou ne a člen z toto conversation.',
    youCannotBlockOrMuteYour: 'Vy cannot blokovat nebo ztlumit váš own účet.',
    youCannotEditThisMessage: 'Vy cannot upravit toto message.',
    youCannotMessageYourOwnAccount: 'Vy cannot message váš own účet.',
    youDoNotHavePermissionTo: 'Vy dělat ne mít permission do upravit seriál owned od another tvůrce.',
    youHaveNotSubmittedAnyContributions: 'Vy mít ne submitted any contributions yet.',
    youLeftTheCircle: 'Vy vlevo Circle.',
    yourAccountIsCurrentlyRestricted: 'Váš účet je aktuálně restricted.',
    yourAccountIsSuspendedAndCannot: 'Váš účet je pozastaven a cannot perform social interactions.',
    yourCategory: 'Váš category',
    yourCustomPlaylistsAndWatchLater: 'Váš vlastní seznamy videí a Přehrát později collection.',
    yourRating110: 'Váš Hodnocení (1–10)',
  },
  studio: {
    sfxDetected: ' • [SFX] zjištěno',
    speakerLabelsDetected: ' • Mluvčí popisky zjištěno',
    areAutoDetected: ' jsou automaticky-zjištěno).',
    atOnce: ' v jednou.',
    selectChannelVideo: '-- Vyberte Kanál video --',
    optional: '(Volitelné)',
    addEpisodeToSeason: '+ Přidat Epizoda do Sezóna',
    addOption: '+ Přidat možnost',
    msg_1LivekitCloudRunWebrtcSfu: '1. LiveKit / Cloud Run WebRTC SFU: low-latency živě broadcasting straight z camera s per-tvůrce room tokeny.',
    msg_100Standard: '100 (Standard)',
    msg_2MuxLiveOrLivepeerStudio: '2. Mux Živě nebo Livepeer Studio: ingests RTMP streams z OBS/mobilní apps a distributes HLS (.m3u8) URLs do KuroTube přehrávač.',
    msg_250Strict: '250 (Strict)',
    msg_3MeanwhileUseThePremiereFeature: '3. Meanwhile, použít Premiéra feature nad pro synchronized sledovat parties s a waiting room a real Živý chat.',
    msg_30QuickTest: '30 (Quick Test)',
    aRevokedApiKeyCannotBe: 'A revoked API key cannot být rotated. Vytvořit a nový key.',
    aRevokedWebhookCannotBeRe: 'A revoked webhook cannot být re-Povoleno.',
    aBExperimentStarted: 'A/B experiment started!',
    aBExperiments: 'A/B Experiments',
    aBExperimentsTitleThumbnail: 'A/B Experiments (Název & Miniatura)',
    aVDurationDelta: 'A/V Délka Delta',
    accountSuspensionBan: 'Účet Suspension (Ban)',
    activeEventsOnVideo: 'Aktivní Events na video',
    activeThumbnailPreview: 'Aktivní Náhled miniatury',
    addCard: 'Přidat kartu',
    addChapter: 'Přidat Kapitola',
    addCharacterVoiceActorMusicLocation: 'Přidat character, voice actor, hudba, místo & trivia details na timeline',
    addDescription: 'Přidat popis',
    addDetails: 'Přidat details',
    addEndScreen: 'Přidat Koncová obrazovka',
    addEventToTimeline: 'Přidat Event do Timeline',
    addFromGallery: 'Přidat z gallery',
    addOption_2: 'Přidat možnost',
    addRecordingLocationAndChooseA: 'Přidat recording místo a vyberte a KuroTube category zone',
    addShortsAudio: 'Přidat Shorts zvuk',
    addToPlaylist: 'Přidat do seznam videí',
    addVideoInfoTrivia: 'Přidat video informace & trivia',
    addVideoInteractions: 'Přidat video interactions',
    addWebhookSubscription: 'Přidat Webhook Subscription',
    additionalEvidenceNoteOptional: 'Additional Evidence Note (Volitelné)',
    adminOnly: 'Admin only.',
    ageRestriction18Only: 'Věkové omezení (18+ only)',
    aiContentDisclosed: 'AI obsah disclosed',
    allAlbums: 'Vše albums',
    allChannelVideos: 'Vše Kanál Videa',
    allInteractionsDisabled: 'Vše interactions Zakázáne',
    allTime: 'Vše Čas',
    allVisibility: 'Vše Viditelnost',
    allowCamera: 'Povolit Camera',
    allowCameraAndMicrophoneAccessTo: 'Povolit camera a microphone přístup do začít recording Shorts.',
    allowCameraAndMicrophoneSoLive: 'Povolit camera a microphone so Živě náhled stays aktivní.',
    allowEmbeddingEmbedOembed: 'Povolit vkládání (Vložit & oEmbed)',
    allowOtherCreatorsToUseAudio: 'Povolit other tvůrci do použít zvuk nebo clips pro Shorts remixes.',
    allowPartnerCreatorsToCollaborateAnd: 'Povolit partner tvůrci do collaborate a odkaz toto video.',
    allowReactionBarAndFloatingReactions: 'Povolit reaction bar a floating reactions along video timeline.',
    allowReactionDuets: 'Povolit Reaction Duets',
    allowTheDislikeFeedbackButtonTo: 'Povolit dislike zpětná vazba tlačítko do appear pod přehrávač.',
    allowThisVideoToBeEmbedded: 'Povolit toto video do být embedded na external sites via chromeless vložit, oEmbed, a RSS.',
    allowViewersToCapturePngWebp: 'Povolit diváci do capture PNG/WebP frames nebo record short loops z toto video.',
    allowViewersToClip560s: 'Povolit diváci do clip 5-60s segments do sdílet na a Clip stránka.',
    allowViewersToRecordSideBy: 'Povolit diváci do record side-od-side nebo Picture-v-Picture reaction videa s original source credit.',
    allowViewersToSubmitCommunitySubtitles: 'Povolit diváci do submit komunita titulky nebo dubbing tracks pro toto video.',
    allowViewersToWriteAndDiscuss: 'Povolit diváci do psát a discuss v komentáře section.',
    alreadyLiveAiredNow: 'Již Živě / Aired Nyní',
    alteredOrSyntheticAiContent: 'Altered nebo synthetic AI obsah',
    alternativeVideoResolution: 'Alternative video rozlišení',
    alternativeVideoTrackLabel: 'Alternative video track popisek',
    anAiUsageDisclosureLabelWill: 'An AI Usage disclosure popisek bude být attached do Podrobnosti videa.',
    anIssueOccurredWhileLoadingThe: 'Při načítání panelu KuroTube Studio došlo k problému.',
    analyticsTimeRange: 'Analýzy čas range',
    analyzingVideo: 'Analyzing video...',
    anyoneCanDiscover: 'Anyone může discover',
    apiWebhookUsageMetricsLiveData: 'API & Webhook Usage Metrics (Živě data)',
    apiKeyCreatedSaveItNow: 'API key vytvořen. Uložit do nyní because do je only zobrazeno jednou.',
    apiKeyName: 'API Key Jméno',
    apiKeyNameCannotBeEmpty: 'API key jméno cannot být prázdné.',
    apiKeyNotFoundOrDoes: 'API key Nenalezeno nebo dělá ne belong do vy.',
    apiKeyPermanentlyRevoked: 'API key permanently revoked.',
    apiKeyRotatedThePreviousKey: 'API key rotated. předchozí key byl deaktivován okamžitě.',
    appealApproved: 'Appeal Schváleno',
    appealReason: 'Důvod odvolání',
    appealReasonIsRequired: 'Appeal reason je povinné.',
    appealRecordNotFound: 'Appeal record Nenalezeno.',
    appealSentToAdminModerationTeam: 'Appeal odeslán do Admin moderation tým',
    appears: 'Appears',
    applyVisibility: 'Použít Viditelnost',
    applyWinner: 'Použít Winner',
    approvePublishCard: 'Schválit & Publikovat karta',
    approveShow: 'Schválit & zobrazit',
    asset: 'Asset:',
    attachYourChannelVideoOptional: 'Attach Váš Kanál video (volitelné)',
    attributes: 'Attributes',
    audience: 'Publikum',
    audienceRetentionCurvePerSecond: 'Publikum Retention Curve (Per Sekunda)',
    audioDescriptionAd: 'zvuk Popis (Reklama)',
    audioDescriptionAdTracksMustBe: 'zvuk Popis (Reklama) tracks musí být z typ zvuk.',
    audioDubbingInstrumentalTrack: 'zvuk Dubbing / Instrumental Track',
    audioDubbingLanguage: 'zvuk dubbing jazyk',
    audioDubbingTracks: 'zvuk Dubbing Tracks',
    audioSyncOffsetMilliseconds: 'zvuk synchronizovat offset milliseconds',
    audioTrackLabel: 'zvuk track popisek',
    audioTrackLabelEGEnglish: 'zvuk track popisek (e.g., English Dub / zvuk Popis)',
    audio: 'zvuk:',
    auditHistory: 'Audit Historie',
    authenticationScopes: 'ověření & Scopes',
    authenticationIsRequiredToManageThe: 'ověření je povinné do manage Tvůrce API.',
    autoSelectTimerSeconds: 'Automaticky-Vyberte časovač (Sekundy)',
    avgLatency: 'Avg Latency',
    avgViews: 'avg zhlédnutí',
    avgWatch: 'Avg Sledovat:',
    back1Second: 'Zpět 1 sekunda',
    backFromDescription: 'Zpět z popis',
    backToStudioCameraGallery: 'Zpět do Studio Camera & Gallery',
    backdrop: 'Backdrop',
    bearerApiKeyForEndpointTest: 'Bearer API Key pro endpoint test',
    bestPublishingHours: 'Best Publishing Hodiny',
    blockDanmakuSender: 'Blokovat danmaku sender',
    blockUser: 'Blokovat Uživatel',
    brandSponsorPartnerNameOptional: 'Název značky / sponzora / partnera (Volitelné)',
    broadcastPremiereDetails: 'Broadcast & Premiéra Details',
    broadcastTitle: 'Broadcast Název',
    broadcastTitleCannotBeEmpty: 'Broadcast název cannot být prázdné.',
    broadcastVisibility: 'Broadcast Viditelnost',
    browserWebviewWebrtcSupport: 'Browser/WebView WebRTC Podpora:',
    bulkChangeVisibility: 'Bulk změnit viditelnost',
    bulkChangeZone: 'Bulk změnit zone',
    by: 'Od',
    calloutText: 'Callout text',
    calls: 'calls',
    cameraHidden: 'Camera skryto',
    cameraIsNotReadyEnableCamera: 'Camera je ne ready. Povolit camera permission do record.',
    camera: 'Camera:',
    cancelCheck: 'Zrušit Zkontrolovat',
    cancelEdit: 'Zrušit Upravit',
    cancelTimer: 'Zrušit časovač',
    cannotRotateTheSecretOnA: 'Cannot rotate secret na a revoked webhook.',
    cardTargetVideo: 'karta target video',
    cardsEndScreens: 'Karty & Konec Screens',
    changeSchedule: 'Změnit Naplánovat',
    channelAnalytics: 'Kanál Analýzy',
    chapter: 'Kapitola',
    chapterEditorTimeline: 'Kapitola editor (Timeline)',
    chapterMarker: 'Kapitola marker',
    chapterName: 'Kapitola jméno',
    chapterTitle: 'Kapitola název',
    checkCancelledYouCanRetryAnytime: 'Zkontrolovat zrušeno. Vy může opakovat kdykoli bez losing koncept změny.',
    checkVideoQualityBeforePublishing: 'Zkontrolovat video kvalita před publishing',
    checksMetadataThumbnailSubtitleOverlapSpeed: 'Checks metadata, miniatura, subtitle overlap/rychlost, tmavý video frames, a zvuk levels na-zařízení před publishing. Only critical issues blokovat publishing; soukromé drafts může vždy být saved.',
    choiceOptions24Options: 'Choice Options (2–4 options)',
    chooseARecordingLimitFrom15: 'Vyberte a recording limit z 15 do 180 sekundy',
    chooseAVideoFrameOrUpload: 'Vyberte a video frame nebo nahrát a vlastní obrázek',
    chooseFileFromDevice: 'Vybrat soubor z zařízení...',
    chooseMp3AudioFromDevice: 'Vyberte MP3 / zvuk z zařízení',
    chunkedUploadQueue: 'Chunked Nahrát Fronta',
    cleanChannelStatus: 'Clean Kanál Status',
    clearLanguageSearch: 'Vymazat jazyk hledat',
    clearLocation: 'Vymazat Místo',
    clicks: 'Clicks:',
    clipLinkCopied: 'Clip odkaz zkopírováno!',
    clipPublished: 'Clip publikováno!',
    clipTitle: 'Clip Název',
    closeAudioPicker: 'Zavřít zvuk picker',
    closeBroadcastDetails: 'Zavřít Broadcast Details',
    closeDurationModal: 'Zavřít délka modal',
    closeKurotubeStudio: 'Zavřít KuroTube Studio',
    closeLiveBroadcast: 'Zavřít Živě Broadcast',
    closeLiveModal: 'Zavřít živě modal',
    closePost: 'Zavřít Post',
    closeShortsCamera: 'Zavřít Shorts Camera',
    collaboration: 'Collaboration',
    collaborationCommentsClipsReactionDuetRemix: 'Collaboration, Komentáře, Clips, Reaction Duet, Remix & Danmaku',
    commaSeparatedTagsAnimeAction: 'Comma-separated štítky (Anime, Action...)',
    commentModerationUpdated: 'Komentář moderation aktualizován',
    comments: 'komentáře',
    comments_2: 'Komentáře',
    community: 'Komunita',
    communityViewerPermissions: 'Komunita & Divák Permissions',
    communityContributionReviewQueue: 'Komunita Contribution Review Fronta',
    communityContributionsSubDub: 'Komunita Contributions (Sub & Dub)',
    communityGuidelinesViolation: 'Pokyny pro komunitu violation',
    communityPostPublished: 'Komunita post publikováno',
    communityPostPublished_2: 'Komunita post publikováno!',
    confirmReject: 'Potvrdit Zamítnout',
    connectingDeviceCamera: 'Připojování zařízení camera...',
    connectingLiveCamera: 'Připojování Živě camera...',
    contentIsIntendedForGeneralAudiences: 'obsah je intended pro general audiences, teens, nebo adults.',
    contributionRejectedWithReasonSentTo: 'Contribution zamítnuto s reason odeslán do submitter.',
    contributor: 'Contributor:',
    controlWhoCanSeeThisVideo: 'Control kdo může vidět toto video',
    copiedToClipboard: 'Zkopírováno do clipboard',
    copy: 'Kopírovat',
    copyClipLink: 'Kopírovat Clip Odkaz',
    copyCurl: 'Kopírovat cURL',
    copyTheLinkAboveManually: 'Kopírovat odkaz nad manually.',
    correct: 'Correct',
    couldNotDecodeInThisBrowser: 'Mohl ne decode v toto browser',
    coverImageUrl: 'Obrázek obálky URL',
    createATitleTypeToMention: 'Vytvořit a název (typ @ do mention a kanál)',
    createAVertical916Upload: 'Vytvořit a vertical 9:16 nahrát',
    createClip: 'Vytvořit Clip',
    createClip560s: 'Vytvořit Clip (5–60s)',
    createCommunityPost: 'Vytvořit Komunita Post',
    createNewApiKey: 'Vytvořit nový API Key',
    createNewPlaylist: 'Vytvořit nový Seznam videí',
    createNewSeries: 'Vytvořit nový Seriál',
    createPost: 'Vytvořit Post',
    creating: 'Creating...',
    creatorApiRestEndpointTester: 'Tvůrce API REST Endpoint Tester',
    creatorApiWebhooksIntegrationAnalytics: 'Tvůrce API, Webhooks & integrace Analýzy',
    creatorChannelNotFoundForThis: 'Tvůrce kanál Nenalezeno pro toto účet.',
    creatorOriginalWork: 'Tvůrce Original Work',
    creatorStudioMenu: 'Studio pro tvůrce nabídka',
    critical: 'Critical',
    criticalIssuesFoundDuringPreFlight: 'Critical issues nalezeno během Pre-Flight QA zkontrolovat.',
    customThumbnailPngJpgWebp: 'Vlastní miniatura (PNG / JPG / WebP)',
    d: 'd',
    danmakuModerationUpdated: 'Danmaku moderation aktualizován',
    decisionPointBranch: 'Decision Point (Branch)',
    decisionTypeToAppeal: 'Decision Typ do Appeal',
    declarePaidSponsorshipsOrBrandPartnerships: 'Declare placené sponsorships nebo brand partnerships',
    defaultPublicationZone: 'Výchozí Publication Zone',
    deleteCard: 'Smazat karta',
    deleteChapter: 'Smazat kapitola',
    deleteCommunityPost: 'Smazat komunita post',
    deleteEndScreen: 'Smazat Koncová obrazovka',
    deletePlaylist: 'Smazat seznam videí',
    deletePost: 'Smazat post',
    deleteSelected: 'Smazat Vybráno',
    deleteSeries: 'Smazat Seriál',
    deleteVideo: 'Smazat video',
    delta: 'Delta',
    devicePhoto: 'zařízení fotografie',
    directViewersToOtherEpisodesOr: 'Direct diváci do other epizody nebo videa na váš kanál',
    disableC: 'Zakázat C',
    displayFloatingLiveCommentsDirectlyOver: 'Zobrazit floating živě komentáře directly nad video přehrávač.',
    doNotAttachAVideo: 'Dělat ne attach a video',
    doesNotMeetTrackQualityStandards: 'Dělá ne meet track kvalita standards.',
    donTShowThisVideoTo: 'Don\'t zobrazit toto video do diváci pod 18.',
    draft: 'Koncept',
    draftHidden: 'Koncept (Skryto)',
    draftSaved: 'Koncept saved',
    dragClipEnd: 'Přetáhněte clip konec',
    dragClipStart: 'Přetáhněte clip začít',
    dragTheScrubberToPreviewLyrics: 'Přetáhněte scrubber do náhled lyrics timing...',
    dubbedAlternativeVersion: 'Dubbed / Alternative Version',
    eGOriginalWorkLicensePermission: 'e.g. original work licence permission nebo clip context',
    edit: 'Upravit',
    editApprove: 'Upravit & Schválit',
    editApproveXRaySuggestion: 'Upravit & Schválit X-Ray Suggestion',
    editTracks: 'Upravit & Tracks',
    editStreamDetails: 'Upravit stream details',
    editThumbnail: 'Upravit miniatura',
    editVideoThumbnail: 'Upravit video miniatura',
    editXRayCard: 'Upravit X-Ray karta',
    effects: 'Effects',
    enableADisclosureLabelIfVisuals: 'Povolit a disclosure popisek pokud visuals, voices, nebo realistic scenes byli generated používání AI.',
    enableCameraMicrophone: 'Povolit Camera & Microphone',
    enableIfTheVideoCoversPlot: 'Povolit pokud video covers plot endings; diváci s Spoiler Guard Povoleno bude získat a upozornění před seeing previews/komentáře.',
    end: 'Konec',
    endScreenTargetVideo: 'Koncová obrazovka target video',
    endScreens: 'Konec Screens',
    endpointsCopyExamples: 'Endpoints & Kopírovat Examples',
    enterAtLeast2PollOptions: 'Zadejte v least 2 anketa options.',
    enterBroadcastOrPremiereTitle: 'Zadejte broadcast nebo Premiéra název...',
    episodeAddedToSeason: 'Epizoda added do sezóna!',
    episodeTitle: 'Epizoda Název',
    errorsRateLimit: 'Errors / Ohodnotit Limit',
    eventType: 'Event Typ',
    events: 'Events:',
    exampleEpicClimaxBattleMoment: 'Example: Epic climax battle moment!',
    exampleNewEpisodeQACasual: 'Example: nový Epizoda Q&A, Casual Chat...',
    exampleStudioAnimediaId: 'Example: Studio Animedia ID',
    experiments: 'experiments',
    explainWhyThisModerationDecisionShould: 'Explain proč toto moderation decision měl podle být reconsidered...',
    failedToAddEpisode: 'Nepodařilo se přidat epizoda.',
    failedToAddSeason: 'Nepodařilo se přidat sezóna.',
    failedToApplyBulkAction: 'Nepodařilo se použít bulk action.',
    failedToApplyWinner: 'Nepodařilo se použít winner.',
    failedToApproveContribution: 'Nepodařilo se schválit contribution.',
    failedToCopyText: 'Nepodařilo se kopírovat text.',
    failedToCreateApiKey: 'Nepodařilo se vytvořit API key.',
    failedToCreateClip: 'Nepodařilo se vytvořit clip.',
    failedToCreatePlaylist: 'Nepodařilo se Vytvořto seznam videí.',
    failedToCreateSeries: 'Nepodařilo se vytvořit seriál.',
    failedToCreateWebhook: 'Nepodařilo se vytvořit webhook.',
    failedToDeletePlaylist: 'Nepodařilo se smazat seznam videí.',
    failedToDeletePost: 'Nepodařilo se smazat post.',
    failedToDeleteSeries: 'Nepodařilo se smazat seriál.',
    failedToDeleteTrack: 'Nepodařilo se smazat track.',
    failedToDeleteXRayCard: 'Nepodařilo se smazat kartu X-Ray.',
    failedToGenerateAiSubtitles: 'Nepodařilo se vygenerovat AI titulky.',
    failedToImportShortVideo: 'Nepodařilo se import krátké video.',
    failedToLoadStudioApiData: 'Nepodařilo se načíst Studio API data.',
    failedToLoadStudioManagementData: 'Nepodařilo se načíst studio management data.',
    failedToModerateComment: 'Nepodařilo se moderate komentář.',
    failedToModerateDanmaku: 'Nepodařilo se moderate danmaku.',
    failedToPrepareVideoDraft: 'Nepodařilo se prepare video koncept.',
    failedToProcessGalleryVideo: 'Nepodařilo se process gallery video.',
    failedToProcessSuggestion: 'Nepodařilo se process suggestion.',
    failedToProcessXRaySuggestion: 'Nepodařilo se zpracovat návrh X-Ray.',
    failedToPublishPost: 'Nepodařilo se publikovat post.',
    failedToReachWebhookEndpointCheck: 'Nepodařilo se dosáhnout koncového bodu webhooku (zkontroluj CORS / připojení k serveru).',
    failedToReadVideoFileMetadata: 'Nepodařilo se přečteno video soubor metadata.',
    failedToRejectContribution: 'Nepodařilo se zamítnout contribution.',
    failedToReorderCards: 'Nepodařilo se reorder karty.',
    failedToRevokeApiKey: 'Nepodařilo se odebrat API key.',
    failedToRevokeWebhook: 'Nepodařilo se odebrat webhook.',
    failedToRollbackToBaseline: 'Nepodařilo se rollback do baseline.',
    failedToRotateApiKey: 'Nepodařilo se rotate API key.',
    failedToRotateWebhookSecret: 'Nepodařilo se rotate webhook secret.',
    failedToRunPreFlightQa: 'Nepodařilo se run Pre-Flight QA médií analýzu.',
    failedToSaveABExperiment: 'Nepodařilo se uložit /B experiment.',
    failedToSaveInteractiveEvent: 'Nepodařilo se uložit interactive event.',
    failedToSaveLyrics: 'Nepodařilo se uložit lyrics.',
    failedToSaveReleaseSchedule: 'Nepodařilo se uložit vydání naplánovat.',
    failedToSaveShortRecording: 'Nepodařilo se uložit krátké zaznamenávání.',
    failedToSaveVideoChanges: 'Nepodařilo se uložit video změny.',
    failedToSaveXRayCard: 'Nepodařilo se uložit kartu X-Ray.',
    failedToSaveXRayEdit: 'Nepodařilo se uložit úpravu X-Ray.',
    failedToSubmitAppeal: 'Nepodařilo se submit appeal.',
    failedToTriggerWebhookEvent: 'Nepodařilo se trigger webhook event.',
    failedToUpdateExperimentStatus: 'Nepodařilo se aktualizovat experiment status.',
    failedToUpdateStatus: 'Nepodařilo se aktualizovat status.',
    failedToUpdateWebhookStatus: 'Nepodařilo se aktualizovat webhook status.',
    failedToUploadTrack: 'Nepodařilo se nahrát track.',
    failedToUploadVideoFile: 'Nepodařilo se Nahrát video soubor.',
    filterAnalyticsVideo: 'Filtr analýzy video',
    filterAttachedTracksList: 'Filtr attached tracks list',
    filterLanguages: 'Filtr languages...',
    filterThumbnailTranslationsList: 'Filtr miniatura translations list',
    filterTracks: 'Filtr tracks...',
    filterVideoType: 'Filtr video typ',
    filterVisibility: 'Filtr viditelnost',
    filters: 'Filters',
    fixSuggestion: 'Fix suggestion:',
    flip: 'Flip',
    forward1Second: 'Vpřed 1 sekunda',
    frameLoopCapture: 'Frame & Loop Capture',
    frameSamplingUnsupportedCorsBlocked: 'Frame sampling unsupported / CORS blokováno',
    generatingThumbnailSprite: 'Generating miniatura & sprite...',
    goLive: 'Jít Živě',
    h: 'h',
    heart: 'Heart',
    hidden: 'Skryto',
    hideDraft: 'Skrýt koncept',
    homeCardPreview: 'Domů karta Náhled',
    httpsYourDomainComWebhook: '{hodnota}',
    iHaveReviewedTheNonCritical: 'Já mít reviewed non-critical warnings pod a still chtít do povolit publishing toto video.',
    importLrcVttFileToPreview: 'Import.LRC /.VTT Soubor do Náhled',
    impressions: 'Impressions:',
    inClientWebviewSpaModeHttp: 'V client WebView/SPA režim, HTTP POST deliveries do external endpoints použít direct fetch a jsou subject do destination endpoint CORS policy. V Cloud Functions deployments, deliveries run server-do-server bez CORS limits.',
    inVideoCards: 'V-video Karty',
    indonesianDubbing: 'Indonesian Dubbing',
    integrationNameEGObsAutomation: 'integrace jméno (e.g. OBS Automation)',
    interactiveEventSaved: 'Interactive event saved!',
    interactiveTimelineEditor: 'Interactive Timeline editor',
    interactiveVideoBranchingQuizPoll: 'Interactive video (Branching, Kvíz, Anketa)',
    interactiveVideoAnalytics: 'Interactive video Analýzy',
    intro: 'Intro',
    invalidFile: 'Neplatné soubor.',
    invalidShortVideoFormat: 'Neplatný formát krátkého videa.',
    isThisVideoMadeForKids: 'Je toto video Určeno dětem? (Povinné)',
    issueApiKey: 'Issue API Key',
    jumpSec: 'Jump (sec)',
    kuroAnalytics: 'Kuro Analýzy',
    kurotubeCreator: 'KuroTube Tvůrce',
    kurotubeCreatorChannel: 'KuroTube tvůrce kanál.',
    kurotubeGuest: 'KuroTube Host',
    kurotubeStudioEncounteredAnError: 'KuroTube Studio narazilo na chybu',
    kurotubeStudioManagementTools: 'KuroTube Studio Management Tools',
    kurotubeStudioModes: 'KuroTube Studio Modes',
    kurotubeStudioOnlyDisplaysRealMetrics: 'KuroTube Studio zobrazuje pouze skutečné metriky z tvých zhlédnutí, doby sledování, komentářů a odběrů. Nahraj a sleduj svá videa, abys začal zaznamenávat telemetrii.',
    kurotubeZoneCategory: 'KuroTube Zone / Category',
    last30Days: 'Last 30 Dny',
    last7Days: 'Last 7 Dny',
    last90Days: 'Last 90 Dny',
    lastUsed: 'Last použito:',
    licenseDistributionRights: 'Licence & Distribution Rights',
    lighting: 'Lighting',
    likes: 'do se mi líbí',
    limit: 'Limit',
    liveAudio: 'Živě zvuk',
    liveInteractionModerationSyncedSettings: 'Živě Interaction & Moderation (Synced Nastavení)',
    liveReadinessPremiereSchedule: 'Živě Readiness & Premiéra Naplánovat',
    liveStreamingStatus: 'Živě Streaming Status',
    liveTelemetryStatisticalVerdict: 'Živě Telemetry & Statistical Verdict',
    location: 'Místo',
    locationContentZone: 'Místo & obsah Zone',
    locationZone: 'Místo • Zone',
    lyricsJapanese: 'Lyrics (Japanese)',
    lyricsContentOrFileIsEmpty: 'Lyrics obsah nebo soubor je prázdné.',
    lyricsLabelEGRomajiEnglish: 'Lyrics popisek (e.g., Romaji + English překlad)',
    lyricsLanguage: 'Lyrics jazyk',
    lyricsTrackLabel: 'Lyrics track popisek',
    madeForKids: 'Určeno dětem',
    madeSpecificallyForKids: 'Vytvořeno specifically pro Kids',
    mainThumbnail: 'Main Miniatura',
    manageContentPlaylists: 'Manage obsah & seznamy videí',
    manageInteractionsCollaboration: 'Manage Interactions & Collaboration',
    manageSha256HashedApiKeys: 'Manage SHA-256 hashed API keys, ohodnotit-omezeny REST endpoints, a HMAC-SHA256 signed webhooks.',
    manageStudio: 'Manage Studio',
    markAsInstrumentalTrackFor1: 'Označit jako Instrumental Track (pro 1-klepněte Karaoke režim)',
    markAsSpoilerFollowsSpoilerGuard: 'Označit jako Spoiler (follows Spoiler Guard rules)',
    markClipAsSpoiler: 'Označit Clip jako Spoiler',
    markThisVideoAsGreatFor: 'Označit toto video jako great pro jazyk practice s Study režim, subtitle vocab capture & line looping.',
    markVideoAsSpoilerHeavy: 'Označit video jako Spoiler Heavy',
    max3ThumbnailVariants2Title: 'Max 3 miniatura varianty & 2 název varianty • 95% Z-test significance + retention guardrail',
    maxRetries: 'Max retries:',
    mediaMetadataCheckBeforePublishing: 'Media & metadata zkontrolovat před publishing',
    mentionChannel: 'Mention kanál',
    messageCannotBeEmpty: 'Message cannot být prázdné.',
    mic: 'Mic',
    microphoneMuted: 'Microphone ztlumeno',
    minSamplesVariant: 'Min Samples/Varianta:',
    moderationWarning: 'Moderation Upozornění',
    more: 'Více',
    moveDown: 'Přesunout dolů',
    moveUp: 'Přesunout nahoru',
    moveZone: 'Přesunout Zone',
    mp4WebmMovOrMkvAutomatically: 'MP4, WEBM, MOV, nebo MKV • Automatically opens Přidat details screen',
    multiPartSeries: 'Multi-Část Seriál',
    mute: 'Ztlumit',
    muted: 'Ztlumeno',
    myVideoContainsPaidPromotion: 'Můj video contains placené promotion',
    newApiKeyShownOnceOnly: 'nový API Key (Zobrazeno Jednou Only)',
    newEpisodeDraftViaApi: 'nový Epizoda Koncept via API',
    newPlaylistName: 'nový seznam videí jméno',
    newPlaylistVisibility: 'nový seznam videí viditelnost',
    newSeries: 'nový Seriál',
    newShort: 'nový Short',
    newUpdateFromKurotubeStudio: 'nový aktualizovat z KuroTube Studio!',
    newUpload: 'nový Nahrát',
    newUploadsAndInteractionsAreDisabled: 'nový uploads a interactions jsou Zakázáne until an Admin approves váš appeal.',
    newVideo: 'nový video',
    noActiveABExperimentsYet: 'Zatím žádné aktivní A/B experiments yet. Otevřen video editor v Moje videa do začít varianta testing.',
    noApiKeysYetCreateYour: 'Zatím žádné aPI keys yet. Vytvořit váš first key nad do přístup Tvůrce REST endpoints.',
    noChaptersYetClickAddChapter: 'Zatím žádné kapitoly yet. Klikněte Přidat Kapitola do split video segments.',
    noCommentsOnYourVideosYet: 'Zatím žádné komentáře na váš videa yet.',
    noCommunityPostsForYourChannel: 'Ne komunita posts pro váš kanál yet.',
    noCommunityXRaySuggestionsAwaiting: 'Ne komunita X-Ray suggestions awaiting review.',
    noCompletePlaybackSessionsYetTo: 'Zatím žádné dokončené relace přehrávání pro vytvoření křivky udržení. Sleduj jedno ze svých videí na stránce Sledovat několik sekund, abys zaznamenal skutečné vzorky.',
    noDanmakuOnYourVideosYet: 'Zatím žádné danmaku na váš videa yet.',
    noEndScreenVideoRecommendationsYet: 'Zatím žádné koncová obrazovka video recommendations yet.',
    noIncomingContributionsForYourVideos: 'Ne incoming contributions pro váš videa yet.',
    noInteractiveCardsScheduledAtAny: 'Ne interactive karty naplánováno v any timestamp yet.',
    noInteractiveEventsDecisionQuizPoll: 'Ne interactive events (Decision/Kvíz/Anketa) nebo divák responses recorded yet.',
    noInteractiveEventsYet: 'Zatím žádné interactive events yet.',
    noMatchingChannelsFound: 'Ne matching channels nalezeno.',
    noPlaylistsYetCreateYourFirst: 'Zatím žádné seznamy videí yet. Vytvořit váš first seznam videí pod.',
    noPremiereSchedulesYet: 'Zatím žádné premiéra plány',
    noRealAnalyticsDataYet: 'Zatím žádné skutečná analytická data',
    noSavedPlaylistsYet: 'Zatím žádné saved seznamy videí yet.',
    noSessionRecordsInThisCategory: 'Ne session records v toto category yet.',
    noValidLyricsTimestampsFoundUse: 'Ne valid lyrics timestamps nalezeno (použít LRC [mm:ss.xx] nebo VTT format).',
    noValidSubtitleTimeCuesFound: 'Ne valid subtitle čas cues nalezeno (supports VTT, SRT, ASS).',
    noVideosInThisFilter: 'Ne Videa v Toto Filtr',
    noVideosOnThisChannelYet: 'Zatím žádné videa na toto kanál yet',
    noWebhookEventDeliveriesYet: 'Zatím žádné webhook event deliveries yet.',
    noXRayCardSuggestionsSubmitted: 'Ne X-Ray karta suggestions submitted pro váš videa yet.',
    noXRayCardsForThis: 'Ne X-Ray karty pro toto video yet.',
    noItIsNotMadeFor: 'Ne, do je Není určeno dětem',
    nodeJsExpressWebhookHmacSha256: 'Node.js / Express webhook HMAC-SHA256 ověření',
    nonCriticalWarningsAcknowledgedVideoIs: 'Non-critical warnings acknowledged. video je ready do publikovat.',
    officialAnimatedSeries: 'oficiální animated seriál.',
    on: 'Na',
    onlyAdminsOrModeratorsCanExecute: 'Only Admins nebo Moderators může execute moderation actions.',
    onlyAdminsOrModeratorsCanProcess: 'Only Admins nebo Moderators může process appeals.',
    onlyTheSha256HashIs: 'Only SHA-256 hash je uloženo v database. Rotate key pokud lost.',
    openAnyVideoInTheContent: 'Otevřen any video v obsah nebo Upravit & Tracks tab, then sada Viditelnost do Naplánováno / Premiéra.',
    openQa: 'Otevřen QA',
    openWaitingRoom: 'Otevřen Waiting Room',
    option: 'možnost',
    optionalImageUrlHttpsOr: 'Volitelné obrázek URL ({hodnota} nebo./...)',
    optionalLinkHttpsOrWatch: 'Volitelné odkaz ({hodnota} nebo /sledovat/...)',
    orient: 'Orient',
    originalVideoLanguage: 'Original video Jazyk',
    paidPromotionBrand: 'Placené promotion & brand',
    pasteYourBearerApiKeyKrt: 'Paste váš Bearer API key (krt_živě_...)',
    pathsCompleted: 'paths dokončeno',
    pause: 'Pozastavit',
    paused: 'Pozastaveno',
    percentageOfViewersRetainedUpTo: 'Percentage z diváci retained nahoru do each timestamp based na real přehrávání samples.',
    personalizedAdsCertainFeaturesWillBe: 'Personalized reklamy & certain features bude být restricted pro child safety.',
    pick: 'Vybrat',
    pickAQuickPhotoOrUpload: 'Vybrat a quick fotografie nebo nahrát z gallery:',
    pickDeviceVideo: 'Vybrat zařízení video',
    pickVideoFromGalleryDeviceStorage: 'Vybrat video z gallery / zařízení úložiště',
    playlistCreated: 'Seznam videí byl vytvořen',
    playlistDeleted: 'Seznam videí byl smazán',
    playlistNameEGEpisodes1: 'Seznam videí jméno (e.g. Epizody 1-12 Collection)',
    playlistNameEGFavoriteAnime: 'Seznam videí jméno (e.g., Oblíbené Anime 2026)',
    playlistTitleCannotBeEmpty: 'Seznam videí název cannot být prázdné.',
    playlistVisibility: 'Seznam videí viditelnost',
    pleaseSignInFirstToAccess: 'Prosím Přihlásit se first do přístup KuroTube Studio.',
    pleaseWriteYourAppealReasonFirst: 'Prosím psát váš appeal reason first.',
    poll: 'Anketa',
    pollOptions: 'Anketa Options',
    popularChoicePaths: 'Popular Choice Paths:',
    post: 'Post',
    postAttachment: 'Post attachment',
    postDeleted: 'Post smazán',
    practice: 'Practice',
    practiceMode: 'PRACTICE režim',
    preFlightQaAnalysisCancelledVideo: 'Pre-Flight QA analysis zrušeno. video koncept stays safe.',
    preFlightQaCompletedWithSome: 'Pre-Flight QA dokončeno s some non-critical warnings.',
    preFlightQaReady: 'Pre-Flight QA Ready',
    prePublishPreFlightQa: 'Pre-Publikovat Pre-Flight QA',
    premiereVideosFeatureACountdownWaiting: 'Premiéra videa feature a countdown waiting room a real-čas Živý chat před přehrávání begins.',
    premieresScheduledReleases: 'Premieres & Naplánováno Releases',
    preparingAddDetailsScreen: 'Preparing Přidat details screen...',
    preparingThumbnails: 'Preparing thumbnails...',
    preview: 'Náhled',
    previewFrom: 'Náhled z',
    primaryThumbnailDefault: 'Primary Miniatura (Výchozí)',
    private: 'Soukromé',
    privateVideoDraftTitle: 'Soukromé video koncept název',
    privateDraft: 'soukromé/koncept',
    proposer: 'Proposer:',
    public: 'veřejné',
    public_2: 'Veřejné',
    publicCommunityCircleFeed: 'Veřejné • Komunita & Circle Feed',
    publishClip: 'Publikovat Clip',
    publishPost: 'Publikovat Post',
    publishVideosToCompareReleaseHour: 'Publikovat videa do compare vydání hodina performance.',
    published: 'Publikováno',
    publishing: 'Publishing...',
    qaReportIsStaleReRun: 'QA nahlásit je stale • Re-run před publishing',
    questionOrInteractiveChoicePrompt: 'Otázka nebo interactive choice výzva...',
    queueHistory: 'Fronta & Historie',
    quizAccuracy: 'Kvíz Accuracy:',
    quizAnswerExplanationShownAfterViewer: 'Kvíz odpovědět explanation zobrazeno po divák odpovědi...',
    quotaOnDeviceProcessing: 'Quota & Na-zařízení Zpracování',
    range: 'range',
    range15180Seconds: 'range 15–180 sekundy',
    rateLimitErrorSchemaWebhookHmac: 'Ohodnotit Limit, Chyba Schema & Webhook HMAC ověření',
    reRunQa: 'Re-run QA',
    readyToEditDetails: 'Ready do upravit details',
    readyToSaveOnUploadSave: 'Ready do uložit na Nahrát/Uložit',
    realMultiViewerLiveStreamingIs: 'Real multi-divák živě streaming je ne simulated nebo faked v toto místní WebView environment because RTMP/HLS nebo WebRTC broadcasting requires an external ingest server a SFU/CDN.',
    realTimeAnalytics: 'Real-Čas Analýzy',
    realTimeDanmaku: 'Real-Čas Danmaku',
    realTimeTimelineReactions: 'Real-Čas Timeline Reactions',
    reason: 'Reason:',
    recentContent: 'Recent obsah',
    recommendedProductionIntegrationOptions: 'Recommended Production integrace Options:',
    recordingOutputIsEmptyMakeSure: 'Recording output je prázdné. Vytvořit sure camera je aktivní nebo import a video z gallery.',
    redeliverySucceeded: 'Redelivery succeeded!',
    refreshAnalytics: 'Obnovit analýzy',
    regardlessOfYourLocationYouAre: 'bez ohledu z váš místo, vy jsou legally povinné do comply s Children\'s Online Soukromí Protection Act (COPPA) & KuroTube Pokyny pro komunitu.',
    regardlessOfYourLocationYouRe: 'bez ohledu z váš místo, vy\'re legally povinné do comply s Children\'s Online Soukromí Protection Act (COPPA). Říct nás whether váš obsah je Určeno dětem.',
    regularVideo: 'Regular video',
    releaseScheduleAddedToCalendar: 'Vydání naplánovat added do Calendar!',
    reload: 'Znovu načíst',
    reloadStudio: 'Znovu načíst Studio',
    remixCreation: 'Remix creation',
    removeAudio: 'Odebrat zvuk',
    removeFromQueue: 'Odebrat z fronta',
    removeImage: 'Odebrat obrázek',
    removePoll: 'Odebrat Anketa',
    replace: 'Replace',
    reportNotFound: 'Nahlásit Nenalezeno.',
    reselectFile: 'Reselect soubor',
    responses: 'responses',
    restrictCertainChatFeaturesPerCoppa: 'Restrict certain chat features per COPPA policy',
    resume: 'Pokračovat',
    retouch: 'Retouch',
    retry: 'Opakovat',
    retryFailed: 'Opakovat selhalo.',
    retryAfterWaitSecondsWhenHttp: 'Opakovat-Po: Wait sekundy kdy HTTP 429 Ohodnotit_omezeny je returned',
    reviewCommunitySubtitlesDubbingAndX: 'Review komunita titulky, dubbing, a X-Ray Informace karta suggestions před publishing do sledovat stránka.',
    reviewerNote: 'Reviewer Note:',
    revoked: 'Revoked',
    rollbackBaseline: 'Rollback Baseline',
    rotate: 'Rotate',
    rotateSecret: 'Rotate Secret',
    rtcpeerconnectionAvailable: 'RTCPeerConnection K dispozici',
    runABTest: 'Run A/B Test',
    running: 'Running...',
    s: 's',
    savePublishCard: 'Uložit & Publikovat karta',
    savePublishLyricsTrack: 'Uložit & Publikovat Lyrics Track',
    saveCardChanges: 'Uložit karta změny',
    saveDraft: 'Uložit Koncept',
    saveNewSeries: 'Uložit nový Seriál',
    savePlaylist: 'Uložit Seznam videí',
    savePrivateDraft: 'Uložit Soukromé Koncept',
    saveSchedule: 'Uložit Naplánovat',
    saveSettings: 'Uložit Nastavení',
    saveThisVideoToYourChannel: 'Uložit toto video do váš kanál seznam videí collection nebo seriál',
    saveWebhook: 'Uložit Webhook',
    sceneContextDescription: 'Scene context popis...',
    schedulePremiere: 'Naplánovat & Premiéra',
    scheduleEpisodeRelease: 'Naplánovat Epizoda Vydání',
    scheduleLatestVideoAsPremiere: 'Naplánovat Nejnovější video jako Premiéra',
    scheduleNotSet: 'Naplánovat ne sada',
    scheduled: 'Naplánováno',
    scheduledReleaseTime: 'Naplánováno vydání čas',
    scheduledReleaseTime_2: 'Naplánováno Vydání Čas',
    sdhDeafHohSfxSpeakers: 'SDH (Deaf/HoH: [SFX] & Speakers)',
    sdhTracksMustBeOfType: 'SDH tracks musí být z typ subtitle.',
    searchAiCaptionTargetLanguage: 'Hledat AI titulky target jazyk...',
    searchOrTypeCityCountryE: 'Hledat nebo typ město / země (e.g. Tokyo, Japan)',
    searchVideoTitleOrZone: 'Hledat Název videa nebo zone...',
    searchingChannels: 'Searching channels...',
    seasonsFor: 'Sezóny pro',
    sec: 'sec',
    second: 'Sekunda',
    secondsBeforeEnd: 'Sekundy před konec',
    select916ShortsVideo: 'Vyberte 9:16 Shorts video',
    selectASeasonAndVideoFirst: 'Vyberte a sezóna a video first.',
    selectAValidScheduledBroadcastTime: 'Vyberte a valid naplánováno broadcast čas.',
    selectAnImageFilePngJpg: 'Vyberte an obrázek soubor (PNG/JPG/WebP) pro miniatura.',
    selectAnImageFilePngJpg_2: 'Vyberte an obrázek soubor (PNG/JPG/WebP) pro miniatura překlad.',
    selectAtLeastOneValidApi: 'Vyberte v least one valid API permission scope.',
    selectAtLeastOneWebhookEvent: 'Vyberte v least one webhook event typ.',
    selectAudience: 'Vyberte publikum',
    selectFiles: 'Vybrat soubory',
    selectHd169VideoFile: 'Vyberte HD / 16:9 video soubor z zařízení',
    selectLanguageForThumbnailTranslation: 'Vyberte jazyk pro miniatura překlad',
    selectManually: 'Vyberte Manually',
    selectMultiPartEpisodes: 'Vyberte Multi-Část Epizody',
    selectRemovedVideo: 'Vyberte Removed video',
    selectRestEndpoint: 'Vyberte REST Endpoint',
    selectVideoFile: 'Vyberte video soubor',
    selectVideoFilesToUpload: 'Vyberte video soubory do nahrát',
    selected: 'vybráno',
    seriesDeleted: 'Seriál smazán.',
    seriesId: 'Seriál ID',
    seriesTitleEGAzureHorizon: 'Seriál název (e.g. Azure Horizon)',
    sessions: 'sessions',
    setAsPremiere: 'Sada jako Premiéra',
    setTitleVisibilityAndAudienceCompliance: 'Sada název, viditelnost, a publikum compliance',
    setUpPremiereCountdown: 'Sada nahoru premiéra countdown',
    shareLatestEpisodeAnnouncementsOrGreet: 'Sdílet nejnovější epizoda announcements nebo greet váš fans...',
    shareStreamLink: 'Sdílet Stream Odkaz',
    shortSeriesSynopsis: 'Short seriál synopsis...',
    shortsVertical916: 'Shorts (Vertical 9:16)',
    shortsVideoDuration: 'Shorts video Délka',
    shortsVideoDurationSlider15To: 'Posuvník délky videa Shorts 15 až 180 sekund',
    show: 'Zobrazit',
    showComment: 'Zobrazit komentář',
    showCountdownLiveChatRoomBefore: 'Zobrazit countdown & Živý chat room před video plays.',
    showDanmaku: 'Zobrazit danmaku',
    showDislikeCount: 'Zobrazit dislike count',
    showLess: 'Zobrazit méně',
    shownWhenAViewerSLanguage: 'Zobrazeno kdy a divák\'s jazyk doesn\'t mít a localized miniatura.',
    sign: 'SIGN',
    signInNow: 'Přihlásit se Nyní',
    signInToDeleteVideos: 'Přihlásit se do smazat videa.',
    signInToKurotubeStudio: 'Přihlásit se do KuroTube Studio',
    signInToManageUploadQueues: 'Přihlásit se do manage nahrát queues, video obsah, retention analýzy, a kanál Premieres.',
    signInToSubmitAnAppeal: 'Přihlásit se do submit an appeal.',
    signLanguageInterpreterPip: 'Sign Jazyk Interpreter (PiP)',
    signLanguageTracksMustBeOf: 'Sign Jazyk tracks musí být z typ video.',
    someTracksFailedToUpload: 'Some tracks selhalo do nahrát.',
    splitEpisodeSegmentsSoViewersCan: 'Split epizoda segments so diváci může jump do key moments',
    standardDubbingAudio: 'Standard Dubbing / zvuk',
    standardKurotubeLicense: 'Standard KuroTube Licence',
    standardSubtitles: 'Standard Titulky',
    standardVideoVersion: 'Standard video Version',
    start: 'Začít',
    startSeconds: 'Začít (sekundy)',
    startPart: 'Začít Část',
    startTimeForChapter: 'Začít čas pro kapitola',
    stop: 'Zastavit',
    stopPracticeMode: 'Zastavit practice režim',
    stopShortsRecording: 'Zastavit Shorts recording',
    storageUsed: 'Úložiště použito:',
    studioComplianceQuality: 'Studio Compliance & Kvalita',
    studyFriendly: 'Study Friendly',
    studyFriendly_2: 'Study-Friendly',
    submitModerationAppeal: 'Submit Moderation Appeal',
    subtitleFileIsEmpty: 'Subtitle soubor je prázdné.',
    subtitleLabel: 'Subtitle popisek',
    subtitleLabelAutoFilledByLanguage: 'Subtitle popisek (automaticky-filled od jazyk)',
    subtitleLanguage: 'Subtitle jazyk',
    subtitlesVttSrtAssAiCaptions: 'Titulky (VTT / SRT / ASS) & AI Titulky',
    subtitlesAudio: 'Titulky & zvuk',
    subtitlesLyricsAudioVideo: 'Titulky, Lyrics, zvuk & video',
    suchAsPaidProductPlacementSponsorships: 'Such jako placené product umístění, sponsorships, nebo endorsements.',
    syncedLyricsKaraokeLrcEnhancedLrc: 'Synced Lyrics & Karaoke (LRC / Enhanced LRC / VTT)',
    tapUploadAboveToSelectA: 'Klepněte Nahrát nad do vyberte a video a dokončit jeho publishing details.',
    targetAiSubtitleLanguage: 'Target AI subtitle jazyk',
    tellViewersAboutYourVideoTimestamps: 'Říct diváci o aplikaci váš video, timestamps, credits, nebo #štítky',
    testNewUploadEvent: 'Test nový_nahrát Event',
    testThumbnailsTitlesWithStatisticalSignificance: 'Test thumbnails & titles s statistical significance',
    testTitlesAndThumbnails: 'Test titles a thumbnails',
    theVideoOwnerDisabledClipCreation: ' video vlastník Zakázáne clip creation pro toto video.',
    thereAreNoActiveWarningsOr: 'Tam jsou ne aktivní warnings nebo moderation sanctions na váš účet.',
    thumbnailSubtitles: 'Miniatura & Titulky',
    thumbnailBUrlData: 'Miniatura B URL / data',
    thumbnailCUrlData: 'Miniatura C URL / data',
    thumbnailTranslations: 'Miniatura Translations',
    thumbnailVariantC: 'Miniatura Varianta C',
    time: 'Čas:',
    timestampSeconds: 'Timestamp (Sekundy)',
    titleEGFrierenSawanoHiroyuki: 'Název (e.g. Frieren, Sawano Hiroyuki — OST)',
    titleThumbnailABExperiment: 'Název & Miniatura A/B Experiment',
    titleThumbnailABExperiments: 'Název & Miniatura A/B Experiments',
    titleThumbnailRolledBackToBaseline: 'Název & miniatura rolled zpět do baseline.',
    titleThumbnailOrTrackListChanged: 'Název, miniatura, nebo track list changed since last QA nahlásit. Re-run QA před publishing do udržet výsledky accurate.',
    to: 'do',
    toHelpViewersDiscoverYourVideo: 'do nápověda diváci discover váš video.',
    topicBroadcastNote: 'Topic / Broadcast Note',
    totalCalls: 'Celkem Calls',
    totalDuration: 'Celkem Délka:',
    totalViews: 'celkem zhlédnutí',
    trackRemoved: 'Track removed',
    trackVersionHistory: 'Track Version Historie',
    unlisted: 'neuvedeno',
    unlisted_2: 'Neuvedeno',
    unpin: 'Unpin',
    unsupportedVideoFormat: 'Unsupported video format.',
    upcomingEpisodeTitle: 'Upcoming Epizoda Název',
    upload: 'Nahrát',
    upload1OrMultipleAudioDubs: 'Nahrát 1 nebo Multiple zvuk Dubs',
    upload1OrMultipleVideoDub: 'Nahrát 1 nebo Multiple video Dub Tracks',
    upload1OrMultipleVttSrt: 'Nahrát 1 nebo Multiple VTT / SRT / ASS Soubory',
    uploadFailed: 'Nahrávání se nezdařilo',
    uploadFormat: 'Nahrát Format',
    uploadFromGallery: 'Nahrát z gallery',
    uploadNow: 'Nahrát Nyní',
    uploadSequentialAnimeTutorialEpisodes: 'Nahrát sequential anime / tutorial epizody',
    uploadVideosViaTheUploadTab: 'Nahrát videa via Nahrát tab do manage details, titulky, a vydání schedules zde.',
    uploadingDetails: 'Nahrávání details...',
    uploadingVideo: 'Nahrávání video...',
    uploadsAreAutomaticallyPausedBecauseUpload: 'Uploads jsou automatically pozastaveno because "Nahrávání pouze přes Wi-Fi" režim je aktivní.',
    uploadsAreSplitInto256Kb: 'Uploads jsou split into 256 KB chunks so oni může safely pokračovat pokud Odpojeno. Miniatura candidates a posun sprites jsou extracted directly na-zařízení před opening Přidat details screen.',
    usage: 'Usage:',
    useTheEditButtonOnEach: 'Použít upravit tlačítko na each video do manage Viditelnost, Publikum COPPA, název @kanál mentions, Placené Promotions, Timeline Kapitoly, AI Titulky, a Konec Screens.',
    useTheSliderOrLeftRight: 'Použít slider nebo vlevo/vpravo arrow keys na a marker do shift sekundy.',
    userIsNotAuthenticated: 'Uživatel je ne authenticated.',
    userNotFound: 'Uživatel nenalezen.',
    variantBThumbnail: 'Varianta B Miniatura',
    variantBTitleMax2Title: 'Varianta B Název (Max 2 název varianty celkem)',
    versionHistory: 'Version Historie',
    viaInviteLinkOnly: 'Via invite odkaz only',
    videoCards: 'video Karty',
    videoChapters: 'video Kapitoly',
    videoDeleted: 'video bylo smazáne',
    videoDescriptionUpTo10000Characters: 'Popis videa nahoru do 10000 znaků',
    videoDetailsUploadedSaved: 'Podrobnosti videa uploaded & saved',
    videoDubbingTrackLanguageVersion: 'video Dubbing Track / Jazyk Version',
    videoDubbingTrackLanguage: 'video dubbing track jazyk',
    videoDubbingTracks: 'video Dubbing Tracks',
    videoFrameOptions: 'video Frame Options',
    videoFrameSampling: 'video Frame Sampling',
    videoLocation: 'video Místo',
    videoMoodVibeMoodDiscovery: 'video Mood / Vibe (Mood Discovery)',
    videoMoodSpoilerProtectionAiLanguage: 'video Mood, Spoiler Protection, AI, Jazyk & Štítky',
    videoNotFound: 'video Nenalezeno.',
    videoPassedAllPreFlightQa: 'video prospěl(a) vše Pre-Flight QA checks!',
    videoPreview: 'video Náhled',
    videoReadyCompleteDetailsBeforePublishing: 'video ready! Dokončit details před publishing.',
    videoRemoval: 'video Removal',
    videoSyncOffsetMilliseconds: 'video synchronizovat offset milliseconds',
    videoTagsCommaSeparatedMax20: 'video Štítky (Comma-separated, max 20)',
    videoTitleIsRequired: 'Název videa je povinné.',
    videoTitleMustBe100Characters: 'Název videa musí být 100 znaků nebo fewer.',
    videoTrackLabel: 'video track popisek',
    videosCommentsCommunityPosts: 'videa, komentáře & komunita posts',
    viewAll: 'Zobrazit vše',
    viewerClipping: 'Divák Clipping',
    viewerSuggestions: 'Divák Suggestions',
    viewers: 'diváci',
    views: 'zhlédnutí',
    visibility: 'Viditelnost',
    warningHistoryAppealStatus: 'Historie upozornění a stav odvolání',
    warnings: 'Warnings',
    webhookCreatedCopyYourHmacSigning: 'Webhook vytvořen. Kopírovat váš HMAC signing secret nyní.',
    webhookDeliveryLogNotFound: 'Webhook delivery log Nenalezeno.',
    webhookDeliveryLogsMax5Retries: 'Webhook Delivery Logs (Max 5 Retries + Dead Letter)',
    webhookEnabled: 'Webhook Povoleno.',
    webhookEndpointUrl: 'Webhook Endpoint URL',
    webhookEndpointUrlIsInvalidOr: 'Webhook endpoint URL je neplatné nebo blokováno.',
    webhookHmacSigningSecretShownOnce: 'Webhook HMAC Signing Secret (Zobrazeno Jednou Only)',
    webhookName: 'Webhook Jméno',
    webhookNameEGDiscordRelay: 'Webhook jméno (e.g. Discord Relay)',
    webhookNameCannotBeEmpty: 'Webhook jméno cannot být prázdné.',
    webhookNotFound: 'Webhook Nenalezeno.',
    webhookRevoked: 'Webhook revoked.',
    webhookSigningSecretRotated: 'Webhook signing secret rotated.',
    webhooksOkDlq: 'Webhooks (OK / DLQ)',
    webvttStoredInBlob: 'WebVTT uloženo v blob.',
    whatAreYouWorkingOnShare: 'Co jsou vy working na? Sdílet clips, ankety, nebo váš nejnovější vydání...',
    winningVariantAppliedToVideo: 'Winning varianta applied do video!',
    writeAClearRejectionReasonFor: 'Psát a vymazat rejection reason pro contributor...',
    writeAMessageOrAttachA: 'Psát a message nebo attach a fotografie/video first.',
    writeFullEpisodeSynopsisKeyChapter: 'Psát Celá epizoda synopsis, key kapitola timestamps, hudba credits, reference odkazy, nebo @mention collaborator channels...',
    xKurotubeDeliveryEventIdUse: 'X-KuroTube-Delivery: <event_id> (použít jako idempotency key)',
    xRatelimitLimitMaximumRequestsPer: 'X-RateLimit-Limit: Maximum requests per minuta pro API key',
    xRatelimitRemainingRemainingQuotaIn: 'X-RateLimit-Remaining: Remaining quota v aktivní window',
    xRatelimitResetEpochSecondsWhen: 'X-RateLimit-Obnovit: Epoch sekundy kdy quota resets',
    xRayCardCategory: 'X-Ray karta category',
    xRayCardEditedPublished: 'X-Ray karta edited & publikováno.',
    xRayCardUpdated: 'X-Ray karta aktualizován.',
    xRayInfoCards: 'X-Ray Informace Karty',
    xRayInfoCardsCommunitySuggestions: 'X-Ray Informace Karty & Komunita Suggestions',
    xRayPublishStatus: 'X-Ray publikovat status',
    xRaySuggestionEditedPublished: 'X-Ray suggestion edited & publikováno.',
    xRaySuggestions: 'X-Ray Suggestions',
    yesItIsMadeForKids: 'Ano, do je Určeno dětem',
    youCanChoose1ImageFor: 'Vy může vyberte 1 obrázek pro vybráno jazyk, nebo vyberte multiple soubory named ',
    youDoNotHaveAnySeries: 'Vy dělat ne mít any seriál yet. Vytvořit váš first seriál nad!',
    youDoNotHavePermissionTo: 'Vy dělat ne mít permission do smazat toto video.',
    youDoNotHavePermissionTo_2: 'Vy dělat ne mít permission do upravit toto video.',
    yourAccountIsSuspendedBanned: 'Váš Účet je Pozastaven (Zablokován)',
    zone: 'Zone:',
  },
  moderation: {
    accountsToManageDemoSeederModeration: ' accounts do manage demo seeder, moderation, uživatel zpětná vazba, a zabezpečení.',
    demoBadgeOnCards: '"DEMO" Odznak na Karty',
    demoBadgeShown: '"DEMO" odznak zobrazeno.',
    demoFiles: '/demo/ Soubory',
    accessDeniedAdminOnly: 'Přístup odepřen • Admin Only',
    accountAppeal: 'Účet Appeal',
    accountBanLifted: 'Účet ban lifted.',
    actionReasonNoteForWarningBan: 'Action reason note (pro upozornění / ban)...',
    active: 'Aktivní',
    actor: 'Actor:',
    addHomeBanner: 'Přidat Domů Banner',
    addShopItemVirtualCoins: 'Přidat Shop Item (Virtual Mince)',
    adminConsole: 'Admin Console',
    adminPermissionRequired: 'Admin Permission Povinné',
    allDemoDocuments: 'Vše demo documents',
    andThe: 'a ',
    appealApprovedAccountContentRestored: 'Appeal schváleno & účet/obsah restored.',
    appealRejected: 'Appeal zamítnuto.',
    approve: 'Schválit',
    approvedByAdmin: 'Schváleno od admin',
    auto: 'Automaticky',
    avatarFrame: 'avatar Frame',
    badgeEGNew: 'Odznak (e.g. nový)',
    badgeLabel: 'Odznak Popisek',
    banAccount: 'Ban Účet',
    banned: 'Zablokován',
    bannerDeleted: 'Banner smazán.',
    banners: 'Banners',
    bannersList: 'Banners List',
    browser: 'Browser:',
    coinPrice: 'Coin Cena',
    coinReward: 'Coin Odměna',
    coinShopItemAdded: 'Coin Shop item added!',
    coins: 'Mince',
    consumableItem: 'Consumable Item',
    cosmeticItemName: 'Cosmetic item jméno...',
    create5FeaturedCreatorChannelsKagero: 'Vytvořit 5 doporučené tvůrce channels (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Archive), 14 original videa (360p–4K, 24–240 FPS), 12 Shorts, volitelné dubbing, VTT titulky, kapitoly & danmaku.',
    createSeasonalEvent: 'Vytvořit Seasonal Event',
    daily: 'Denně',
    dailyCheckIn: 'Denně Zkontrolovat-v',
    danmakuStyle: 'Danmaku Style',
    deleteText: 'Smazat',
    deleteAll: 'Smazat vše',
    deleteAllDemo: 'Smazat vše demo',
    deleteAllDemoData: 'Smazat vše Demo data?',
    deleteDemo: 'Smazat DEMO',
    demoChannels: 'Demo Channels',
    demoDataGenerationCancelled: 'Demo data generation zrušeno.',
    demoDataStatus: 'Demo data Status',
    demoSeederQuickUploadModerationFeedback: 'Demo seeder, quick nahrát, moderation, zpětná vazba & zabezpečení.',
    demoVideos: 'demo videa',
    description: 'Popis',
    device: 'zařízení:',
    durationDays: 'Délka (dny)',
    eventAccentColor: 'Event accent barva',
    eventDeleted: 'Event smazán.',
    event: 'Event:',
    evidence: 'Evidence:',
    exampleKurotubeEpisode1Teaser: 'Example: KuroTube Epizoda 1 Teaser',
    excluded: 'excluded.',
    expReward: 'EXP Odměna',
    failedToAddShopItem: 'Nepodařilo se přidat shop item.',
    failedToApproveAppeal: 'Nepodařilo se schválit appeal.',
    failedToApproveVideo: 'Nepodařilo se schválit video.',
    failedToBanTargetAccount: 'Nepodařilo se ban target účet.',
    failedToDeleteBanner: 'Nepodařilo se smazat banner.',
    failedToDeleteDemoData: 'Nepodařilo se smazat demo data.',
    failedToDeleteEvent: 'Nepodařilo se smazat event.',
    failedToDeleteMission: 'Nepodařilo se smazat mission.',
    failedToDeleteReportTarget: 'Nepodařilo se smazat nahlásit target.',
    failedToDeleteShopItem: 'Nepodařilo se smazat shop item.',
    failedToDeleteVideo: 'Nepodařilo se smazat video.',
    failedToDismissReport: 'Nepodařilo se dismiss nahlásit.',
    failedToHideVideo: 'Nepodařilo se skrýt video.',
    failedToPopulateDemoData: 'Nepodařilo se populate demo data.',
    failedToRejectAppeal: 'Nepodařilo se zamítnout appeal.',
    failedToSaveBanner: 'Nepodařilo se uložit banner.',
    failedToSaveEvent: 'Nepodařilo se uložit event.',
    failedToSaveMission: 'Nepodařilo se uložit mission.',
    failedToSendWarning: 'Nepodařilo se send upozornění.',
    failedToUpdateBadgeSetting: 'Nepodařilo se aktualizovat odznak nastavení.',
    failedToUpdateBannerStatus: 'Nepodařilo se aktualizovat banner status.',
    failedToUpdateEventStatus: 'Nepodařilo se aktualizovat event status.',
    failedToUpdateFeedbackStatus: 'Nepodařilo se aktualizovat zpětná vazba status.',
    failedToUpdateItemStatus: 'Nepodařilo se aktualizovat item status.',
    failedToUpdateMissionStatus: 'Nepodařilo se aktualizovat mission status.',
    failedToUpdateUserBanStatus: 'Nepodařilo se aktualizovat uživatel ban status.',
    failedToUploadVideo: 'Nepodařilo se Nahrát video.',
    featured: 'Doporučené',
    featuredContentCuratedByKurotubeAdmins: 'Doporučené obsah curated od KuroTube admins.',
    feedback: 'Zpětná vazba',
    feedbackBugReportsInbox: 'Zpětná vazba & Bug Reports Inbox',
    feedbackScreenshotAttachment: 'Zpětná vazba screenshot attachment',
    fillDemoData: 'Fill demo data',
    folderWillBeDeletedYourReal: 'folder bude být smazán. Váš real videa remain safe.',
    followChannel: 'Sledovat Kanál',
    hide: 'Skrýt',
    highlightTitle: 'Highlight název...',
    home: 'Domů',
    homeBannerAdded: 'Domů banner added.',
    ifEmptyAFrameIsAutomatically: 'pokud prázdné, a frame je automatically captured z video.',
    imageUrlOptional: 'Obrázek URL (volitelné)',
    items: 'Items',
    kuroOutfit: 'Kuro Outfit',
    kurotubeAdminPanel: 'KuroTube Admin Panel',
    limitedSeasonalEvents: 'omezeny Seasonal Events',
    loadingAnalyticsSummary: 'Načítání analýzy souhrn...',
    manageMissions: 'Manage Missions',
    markAsShort916: 'Označit jako Short (9:16)',
    markAsSpoilerHeavy: 'Označit jako Spoiler-Heavy',
    markDemoVideosOnTheFeed: 'Označit demo videa na feed.',
    markResolved: 'Označit Resolved',
    markReviewed: 'Označit Reviewed',
    mediaSize: 'Media Velikost',
    minLevel: 'Min Úroveň',
    missionDeleted: 'Mission smazán.',
    missionTitleEGWatch5: 'Mission název (e.g. Sledovat 5 Anime Videa)...',
    moderation: 'Moderation',
    newMissionAdded: 'nový mission added!',
    noAppealsSubmittedYet: 'Zatím žádné appeals submitted yet.',
    noBannersSavedYet: 'Zatím žádné banners saved yet.',
    noMatchingAuditLogEntriesYet: 'Zatím žádné matching audit log entries yet.',
    noNonDemoAccountsRegisteredYet: 'Zatím žádné non-demo accounts registrováno yet.',
    noReportsMatchThisFilter: 'Ne reports shodují toto filtr.',
    noSeasonalEventLinkGeneral: 'Ne seasonal event odkaz (General)',
    noUserFeedbackMatchesTheFilter: 'Ne uživatel zpětná vazba shody filtr.',
    noVideosInDatabaseYet: 'Zatím žádné videa v database yet.',
    oneTime: 'One-Čas',
    openOnly: 'Otevřen Only',
    openReports: 'Otevřen Reports',
    or: 'nebo',
    originalVideoSourcesOfflineFallback: 'Original video Sources & Offline Fallback',
    password: 'Heslo:',
    pending: 'čeká',
    phase: 'Phase:',
    play: 'Přehrát',
    postComment: 'Post Komentář',
    previewToken: 'Náhled Token',
    profileTheme: 'Profil Motiv',
    publishVideo: 'Publikovat video',
    quickInitial1VideoTitleUpload: 'Quick initial 1 video + název nahrát před Studio Stage 7.',
    quickUploadAdmin: 'Quick Nahrát (Admin)',
    readOnlyChronologicalTrailForSign: 'Přečteno-only chronological trail pro sign-ins, 2FA, session revocations, a ohodnotit limits.',
    realAnalyticsNonDemo: 'Real Analýzy (Non-Demo)',
    realChannels: 'Real Channels',
    realVideos: 'Real Videa',
    reject: 'Zamítnout',
    rejectedByAdmin: 'Zamítnuto od admin',
    reloadAnalytics: 'Znovu načíst Analýzy',
    reportDismissed: 'Nahlásit dismissed.',
    reportsQueue: 'Reports Fronta',
    reviewAppeals: 'Review Appeals',
    reviewerNote: 'Reviewer note...',
    role: 'Role:',
    routeZonesAnime: 'Route (/zones/anime)',
    route: 'Route:',
    royaltyFreeVideoCatalog: 'Royalty-Zdarma video Catalog',
    safeToReRunWithoutDuplicates: 'Bezpečné pro opětovné spuštění bez duplicit. Smaž demo data poté, co budou skutečná videa nahrána ve Studiu (fáze 7).',
    saveBanner: 'Uložit Banner',
    saveMission: 'Uložit Mission',
    searchActionUidUsernameOrSummary: 'Hledat action, UID, uživatelské jméno, nebo souhrn...',
    seasonal: 'Seasonal',
    seasonalEventNameEGWinter: 'Seasonal Event Jméno (e.g. Winter Reef Gala)...',
    seasonalEventSaved: 'Seasonal event saved!',
    security: 'Zabezpečení',
    securityAuditLogImmutable: 'Zabezpečení Audit Log (Immutable)',
    selectAVideoAndEnterA: 'Vyberte a video a zadejte a název first.',
    sender: 'Sender:',
    shareVideo: 'Sdílet video',
    shopItemDeleted: 'Shop item smazán.',
    shortEventDescription: 'Short event popis...',
    shortSubtitle: 'Short subtitle...',
    shortVideoSummary: 'Short video souhrn...',
    showingUserFeedbackSubmittedFromSettings: 'Zobrazuje se uživatel zpětná vazba submitted z Nastavení (S12-04) a Nápověda Střed.',
    stickerPack: 'Sticker Pack',
    subCategory: 'Sub-Category',
    switchAccount: 'Přepnout Účet',
    tagsCommaSeparated: 'Štítky (comma separated)',
    target: 'Target',
    targetAccountBanned: 'Target Účet je zablokován.',
    targetDeletedTakenDown: 'Target smazán/obsazeno dolů.',
    testAccount: 'Test účet:',
    thisPageIsOnlyAvailableFor: 'Toto stránka je only K dispozici pro ',
    thumbnailOptional: 'Miniatura (Volitelné)',
    toContinue: 'do pokračovat:',
    toUpdateToTheLatestSeekable: 'pro aktualizaci na nejnovější formát s možností přetáčení.',
    total: 'celkem',
    type: 'Typ',
    typeDeleteDemoToConfirm: 'Typ Smazat DEMO do potvrdit.',
    unban: 'Unban',
    until: 'until',
    uploadVideo: 'Nahrát video',
    userModeration: 'Uživatel Moderation',
    usesOfficialRoyaltyFreeHttpsStreaming: 'Uses oficiální royalty-zdarma HTTPS streaming sources (Wikimedia Commons, Internetové Archive, Blender Foundation, video.js) s automatic fallback do místní clips kdy offline.',
    videoApproved: 'video schváleno.',
    videoDeleted: 'video bylo smazáne.',
    videoFileMp4Webm: 'video Soubor (MP4/WebM) *',
    videoHidden: 'video skryto.',
    videoMoodOptional: 'video Mood (Volitelné)',
    videoTitle: 'Název videa *',
    videosShorts: 'Videa & Shorts',
    videosList: 'Videa List',
    views: 'Zhlédnutí',
    virtualCoinShop: 'Virtual Coin Shop',
    warn: 'Warn',
    warningSentToUser: 'Upozornění odeslán do uživatel.',
    warnings: 'Warnings:',
    watchMinutes: 'Sledovat Minuty',
    watchVideos: 'Sledovat Videa',
    weekly: 'Týdně',
    zone: 'Zone',
  },
  accessibility: {
    poseExpressionVariants: '(Póza/Výraz Varianty)',
    aBExperimentsRequire2To: 'A/B experiments require 2 do 3 varianty.',
    buttonsButtonRippleEffect: 'Buttons (tlačítko & Ripple Effect):',
    closeDrawer: 'Zavřít zásuvka',
    closeDrawer_2: 'Zavřít zásuvka',
    closeReactionDuet: 'Zavřít Reaction Duet',
    closeVoting: 'Zavřít Hlasování',
    dangerButtonClicked: 'Danger tlačítko clicked!',
    ghostButtonClicked: 'Ghost tlačítko clicked!',
    iconbuttonClicked: 'IconButton clicked',
    localAccountVerificationEmailUseThe: 'místní účet ověření e-mail. Použít token nebo tlačítko pod do pokračovat.',
    maximum2TitleVariants: 'Maximum 2 název varianty.',
    maximum3ThumbnailVariants: 'Maximum 3 miniatura varianty.',
    openAdminPanel: 'Otevřen Admin Panel',
    openAnyVideoAndTapThe: 'Otevřen any video a klepněte Study tlačítko pod přehrávač do capture words z titulky.',
    openAnyVideoPlayerToCreate: 'Otevřen any video přehrávač do vytvořit Markdown timestamp poznámky nebo barva záložky na posun bar.',
    openSlideDrawerDemo: 'Otevřen Slide zásuvka Demo',
    openVoting: 'Otevřen Hlasování',
    outlineButtonClicked: 'Outline tlačítko clicked!',
    primaryButtonClicked: 'Primary tlačítko clicked!',
    secondaryButtonClicked: 'Secondary tlačítko clicked!',
    toggle: 'Toggle',
    toggleAllIcons: 'Toggle Vše Ikony',
    uploadedSintel1080pBlenderOpenMovie: 'Uploaded: Sintel 1080p Blender Otevřen Movie Review!',
  },
  routes: {
    applicationError: 'Application Chyba',
    failedToLoadAdminPanel: 'Nepodařilo se načíst panel správce',
    failedToLoadChannel: 'Nepodařilo se načíst Kanál',
    failedToLoadCircleDetails: 'Nepodařilo se načíst kruh podrobnosti',
    failedToLoadClipDetails: 'Nepodařilo se načíst klip podrobnosti',
    failedToLoadClips: 'Nepodařilo se načíst klipy',
    failedToLoadCommunityCircles: 'Nepodařilo se načíst Komunita Circles',
    failedToLoadCommunityGuidelines: 'Nepodařilo se načíst Pokyny pro komunitu',
    failedToLoadContributionsHub: 'Nepodařilo se načíst příspěvků centrum',
    failedToLoadConversation: 'Nepodařilo se načíst konverzace',
    failedToLoadDataInspector: 'Nepodařilo se načíst data inspektor',
    failedToLoadDevMailbox: 'Nepodařilo se načíst vývojářská schránka',
    failedToLoadDigitalWellbeing: 'Nepodařilo se načíst digitální pohoda',
    failedToLoadDownloads: 'Nepodařilo se načíst stažení',
    failedToLoadEmbedPlayer: 'Nepodařilo se načíst Vložit přehrávač',
    failedToLoadFollowing: 'Nepodařilo se načíst Sledováno',
    failedToLoadHelpCenter: 'Nepodařilo se načíst Nápověda Střed',
    failedToLoadHelpTopic: 'Nepodařilo se načíst Nápověda téma',
    failedToLoadHistory: 'Nepodařilo se načíst Historie',
    failedToLoadHome: 'Nepodařilo se načíst Domů',
    failedToLoadKuroReward: 'Nepodařilo se načíst Kuro Odměna',
    failedToLoadKuroShop: 'Nepodařilo se načíst Kuro obchod',
    failedToLoadKurotubeStudio: 'Nepodařilo se načíst KuroTube Studio',
    failedToLoadKurowrapped: 'Nepodařilo se načíst KuroWrapped',
    failedToLoadLikedVideos: 'Nepodařilo se načíst Oblíbená videa',
    failedToLoadMessages: 'Nepodařilo se načíst zprávy',
    failedToLoadMyNotes: 'Nepodařilo se načíst Můj poznámky',
    failedToLoadNotifications: 'Nepodařilo se načíst Oznámení',
    failedToLoadOnThisDay: 'Nepodařilo se načíst Na Toto Den vzpomínky',
    failedToLoadPasswordRecovery: 'Nepodařilo se načíst Heslo obnovení',
    failedToLoadPasswordReset: 'Nepodařilo se načíst Heslo Obnovit',
    failedToLoadPlaylists: 'Nepodařilo se načíst seznamy videí',
    failedToLoadPrivacyPolicy: 'Nepodařilo se načíst Zásady ochrany osobních údajů',
    failedToLoadPrivateVault: 'Nepodařilo se načíst Soukromé trezor',
    failedToLoadProfile: 'Nepodařilo se načíst Profil',
    failedToLoadRegistrationPage: 'Nepodařilo se načíst registrace Stránka',
    failedToLoadReleaseSchedule: 'Nepodařilo se načíst Vydání Naplánovat',
    failedToLoadSearchResults: 'Nepodařilo se načíst Výsledky vyhledávání',
    failedToLoadSeriesDetails: 'Nepodařilo se načíst Seriál podrobnosti',
    failedToLoadSeriesHub: 'Nepodařilo se načíst Seriál centrum',
    failedToLoadSettings: 'Nepodařilo se načíst Nastavení',
    failedToLoadShorts: 'Nepodařilo se načíst Shorts',
    failedToLoadSignInPage: 'Nepodařilo se načíst Přihlásit se Stránka',
    failedToLoadSplitView: 'Nepodařilo se načíst rozdělené Zobrazit',
    failedToLoadStudyMode: 'Nepodařilo se načíst studijní režim',
    failedToLoadStyleGuide: 'Nepodařilo se načíst stylu průvodce',
    failedToLoadTermsOfService: 'Nepodařilo se načíst Podmínky služod',
    failedToLoadTopic: 'Nepodařilo se načíst téma',
    failedToLoadVideoPlayer: 'Nepodařilo se načíst video přehrávač',
    failedToLoadVirtualCoinAccount: 'Nepodařilo se načíst virtuální Coin Účet',
    failedToLoadWatchLater: 'Nepodařilo se načíst Přehrát později',
    failedToLoadZones: 'Nepodařilo se načíst zóny',
    pageNotFound: 'Stránka nenalezena',
  },
  gamification: {
    msg_1StreakShield: ' (+1 Série Shield)',
    streakFreezeActive: ' (Série Freeze aktivní!)',
    buy: '+ Buy',
    buyMore: '+ Buy Více',
    msg_1StreakFreezeCrystal: '+1 Série Freeze Crystal',
    avatarFrame: '+avatar Frame',
    msg_1DayMissed1StreakFreeze: '1 den missed — 1 Série Freeze bude automaticky-protect váš série dnes.',
    accountIsInactiveOrRestricted: 'Účet je neaktivní nebo restricted.',
    activeBoostsNone: 'Aktivní boosts: Žádné',
    activity: 'Activity',
    allLevels: 'Vše Levels',
    alreadyCheckedInToday: 'Již zaškrtnuto v dnes.',
    angry: 'Angry',
    autoArmed: 'Automaticky-Armed',
    avatarPreview: 'avatar Náhled',
    awesome: 'Skvělé!',
    badgeUnlocked: 'Odznak Odemčen!',
    best: 'Best',
    bonusTidalCyanFrame: 'Bonus: Tidal Cyan Frame',
    buy_2: 'Buy',
    buyNow: 'Koupit nyní',
    cancelChangeMethod: 'Zrušit & Změnit způsob',
    categorySpotlight: 'Category Spotlight',
    checkStatusSimulatePaymentSuccess: 'Zkontrolovat Status / Simulate Payment Úspěch',
    checkInFailed: 'Zkontrolovat-v selhalo',
    checkedInToday: 'Zaškrtnuto V Dnes',
    claim: 'Claim',
    claimed: 'Claimed',
    claiming: 'Claiming...',
    closeBadgeDetails: 'Zavřít odznak details',
    closeCelebration: 'Zavřít celebration',
    closeDialog: 'Zavřít dialog',
    closePreview: 'Zavřít náhled',
    coinsDayCap: 'Mince/Den Cap',
    common: 'Common',
    completeTargetToUnlock: 'Dokončit cíl pro odemčení',
    copied: 'Zkopírováno!',
    current: 'Aktuální',
    d7Grand: 'D7 • Grand',
    dailyCheckIn: 'Denně Zkontrolovat-V',
    dailyCoinCap: 'Denně Coin Cap',
    date: 'Datum',
    detail: 'Detail',
    downloadQr: 'Stáhnout QR',
    epic: 'Epic',
    equip: 'Equip',
    equipNow: 'Equip Nyní',
    equipped: 'Equipped',
    equippedCosmeticUpdated: 'Equipped cosmetic aktualizován!',
    excited: 'Excited',
    failedToClaimMission: 'Nepodařilo se claim mission',
    failedToEquipItem: 'Nepodařilo se equip item',
    failedToUpdateProfileShowcase: 'Nepodařilo se aktualizovat profil přehlídka',
    failedToUseItem: 'Nepodařilo se použít item',
    filterMonth: 'Filtr měsíc',
    fireShot: 'Fire Shot',
    frame: 'Frame',
    framePreview: 'Frame Náhled',
    happy: 'Happy',
    instantQrisAllEWallets: 'Instant QRIS (Vše E-Wallets)',
    insufficientVirtualCoinsBalance: 'Insufficient Virtual Mince zůstatek.',
    itemIsNotAvailableInThe: 'Item je ne K dispozici v shop.',
    itemNotOwnedInInventory: 'Item ne owned v inventory.',
    jealous: 'Jealous',
    kuroInteractive: 'Kuro (Interactive)',
    kuroCostume: 'Kuro Costume',
    kuroMascot: 'Kuro Maskot',
    kuroRewardNavigation: 'Kuro Odměna navigace',
    kuroShop: 'Kuro Shop',
    kuroShopCategories: 'Kuro Shop Kategorie',
    kuroShopCategoryCarousel: 'Kuro Shop Category Carousel',
    kyuuuTapKuroToChat: 'Kyuuu~! Klepněte Kuro do chat!',
    ledger: 'Ledger',
    ledgerEntryDetails: 'Ledger Entry Details',
    legendary: 'Legendary',
    levelUp: 'Úroveň Nahoru!',
    levels06Roadmap: 'Levels 0–6 Roadmap',
    limited: 'omezeny',
    limitedEvent: 'omezeny EVENT',
    list: 'List',
    locked: 'Uzamčen',
    love: 'Milovat',
    maxLevel: 'Max Úroveň',
    minimize: 'Minimize',
    missed2DaysCheckInRestarts: 'Missed 2+ dny — zkontrolovat-v restarts z Den 1.',
    missionNotFound: 'Mission Nenalezeno.',
    missionProgressHasNotReachedThe: 'Mission průběh má ne reached target yet.',
    missionRewardHasAlreadyBeenClaimed: 'Mission odměna má již bylo claimed pro toto period.',
    mood: 'Mood',
    needCoins: 'Potřebovat Mince',
    newPerksUnlocked: 'nový Perks Odemčen:',
    nextItem: 'Další item',
    noActiveMissions: 'Ne Aktivní Missions',
    noBadgesInThisCategory: 'Ne Odznaky v Toto Category',
    noMatchingOutfitsOrItemsFound: 'Ne matching outfits nebo items nalezeno.',
    noPublicCatalogVideosFoundYet: 'Zatím žádné veřejné catalog videa nalezeno yet.',
    noUnlockedBadgesYet: 'Zatím žádné odemčené odznaky',
    notOwned0x: 'ne owned (0x)',
    on: 'Na',
    onlyAdminsCanDeleteCatalogItems: 'Only Admins může smazat catalog items.',
    onlyAdminsCanManageSeasonalEvents: 'Only Admins může manage seasonal events.',
    onlyAdminsCanModifyMissions: 'Only Admins může modify missions.',
    onlyAdminsCanModifyShopItems: 'Only Admins může modify shop items.',
    openKuroBuddy: 'Otevřen Kuro Buddy',
    outOfStockPurchaseOneFirst: 'Není skladem. Purchase one first v Kuro Shop.',
    owned: 'Owned',
    pet: 'Pet',
    pinned: 'Pinned',
    pressFireShotToPreviewLive: 'Press "Fire Shot" do náhled živě flying danmaku',
    previewOnProfileCardBackdrop: 'Náhled na profil karta backdrop',
    previousItem: 'Předchozí item',
    progress: 'Průběh',
    purchaseFailed: 'Purchase selhalo',
    rare: 'Rare',
    readyToday: 'Ready Dnes',
    recommend: 'Recommend',
    removeFromShowcase: 'Odebrat z Přehlídka',
    rest: 'Rest',
    rewardsOutfits: 'Odměny & Outfits',
    sad: 'Sad',
    scared: 'Scared',
    searchLedger: 'Hledat ledger...',
    searchOutfitsFramesDanmakuStickers: 'Hledat outfits, frames, danmaku, stickers...',
    selectKuroMood: 'Vyberte Kuro Mood:',
    serverVerified: 'Server Ověřeno',
    shopItemNotFound: 'Shop item Nenalezeno.',
    showAll: 'Zobrazit Vše',
    showAllBadges: 'Zobrazit Vše Odznaky',
    signInIsRequired: 'Přihlásit se je povinné.',
    signInToEarnLevel06: 'Přihlásit se do earn Úroveň 0–6 EXP, Denně Zkontrolovat-V streaks, missions, a 34 illustrated odznaky.',
    signInToEquipItems: 'Přihlásit se do equip items.',
    signInToPreviewAndUnlock: 'Přihlásit se do náhled a unlock Kuro outfits, avatar frames, profil themes, a utility items s Virtual Mince.',
    signInToTrackYourVirtual: 'Přihlásit se do track váš Virtual Coin & EXP zůstatek.',
    signInWithAnActiveAccount: 'Přihlásit se s an aktivní účet do claim missions.',
    signInWithAnActiveAccount_2: 'Přihlásit se s an aktivní účet do perform denně zkontrolovat-v.',
    signInWithAnActiveAccount_3: 'Přihlásit se s an aktivní účet do shop.',
    signInWithAnActiveAccount_4: 'Přihlásit se s an aktivní účet do použít utility items.',
    sort: 'Seřadit:',
    statusUnlocked: 'Status: Odemčen!',
    streakFreezeCrystalWorksAutomaticallyTo: 'Série Freeze Crystal works automatically do protect váš série pokud vy miss 1 den.',
    streakFreezeCrystals: 'Série Freeze Crystals',
    supportedByAllEWalletsMobile: 'Supported od Vše E-Wallets & mobilní Banking',
    table: 'Table',
    tapKuroToSeeReactions: 'Klepněte Kuro do vidět reactions!',
    tapKuro: 'Klepněte Kuro!',
    tapLevel: 'Klepněte úroveň',
    tapTakoOrPickAnExpression: 'Klepněte Tako nebo vybrat an výraz pod!',
    theme: 'Motiv',
    thisSeasonalEditionItemIsNo: 'Toto seasonal edition item je ne longer aktivní.',
    tickle: 'Tickle',
    timestamp: 'Timestamp',
    toggleKuroBuddyPanel: 'Toggle Kuro Buddy panel',
    totalPayment: 'Celkem Payment',
    tryText: 'Zkusit',
    trySelectingAnotherMissionFilter: 'Zkusit selecting another mission filtr.',
    unlockThisBadgeFirstToShowcase: 'Nejprve odemkni tento odznak, abys ho mohl prezentovat.',
    unlocked: 'Odemčen',
    upcoming: 'Upcoming',
    use: 'Použít',
    utilityItemNotFound: 'Utility item Nenalezeno.',
    validFor: 'Valid pro:',
    verifiedLedgerEntries: 'ověřeno ledger entries',
    verifyingBankIndonesiaQris: 'Verifying Bank Indonesia QRIS...',
    viewEventMissions: 'Zobrazit Event Missions',
    virtualCoins: 'Virtual Mince',
    watchVideosPostCommentsOrCheck: 'Sledovat videa, post komentáře, nebo zkontrolovat v denně do unlock váš first odznaky.',
    yaaawnKuroIsTakingA5: 'Yaaawn... Kuro je taking a 5-minuta nap... Zzz',
    youAlreadyOwnThisCosmeticItem: 'Vy již own toto cosmetic item.',
  },
  auth: {
    msg: '.',
    msg_127001Local: '127.0.0.1 (místní)',
    accountCreatedPleasePersonalizeYourProfile: 'Účet byl vytvořen! Prosím personalize váš profil.',
    accountEmailAddress: 'E-mail účtu Adresa',
    accountNotFoundToComplete2fa: 'Účet nenalezen do dokončit 2FA ověření.',
    addAnotherAccount: 'Přidat Another Účet',
    alreadyHaveAnAccount: 'Již mít an účet?',
    anErrorOccurredWhileProcessingThe: 'An chyba occurred while zpracování request.',
    and: 'a',
    animeFanContentCreatorOnKurotube: 'Anime fanoušek & obsah tvůrce na KuroTube!',
    appTheme: 'App Motiv',
    appearanceLanguage: 'Vzhled & Jazyk',
    available: 'K dispozici',
    backToSignIn: 'Zpět do Přihlásit se',
    becauseKurotubeRunsOnALocal: 'Because KuroTube runs na a místní Stage 2 backend, a simulated e-mail má bylo odeslán do ',
    checkingAvailability: 'Checking availability...',
    chooseAGoogleAccount: 'Vyberte a Google účet',
    chooseAnActiveKurotubeAccount: 'Vyberte an aktivní KuroTube účet',
    chooseYourProfileAvatar: 'Vyberte Váš Profil avatar',
    chooseYourVisualThemeAndApp: 'Vyberte váš visual motiv a app jazyk',
    closeAccountSwitcher: 'Zavřít účet switcher',
    closeSignIn: 'Zavřít Přihlásit se',
    confirmNewPassword: 'Potvrdit Nové heslo',
    connecting: 'Připojování...',
    continue: 'Pokračovat',
    continueThisAction: 'pokračovat toto action',
    continueToKurotubeWithOneTap: 'Pokračovat do KuroTube s one klepněte:',
    continueWatchingAsGuest: 'Pokračovat sledování jako Host',
    continueWithThisEmail: 'Pokračovat s toto e-mail',
    createAStrongNewPasswordFor: 'Vytvořit a strong Nové heslo pro váš KuroTube účet',
    createKurotubeAccount: 'Vytvořit KuroTube Účet',
    createNewAccount: 'Vytvořit nový Účet',
    creatingAccount: 'Creating účet...',
    currentPasswordIsIncorrect: 'Aktuální heslo je nesprávný',
    darkTheme: 'Tmavý Motiv',
    dateOfBirthMin13Years: 'Datum narození (Min. 13 years old)',
    demoAccountsAreForInteractionSimulation: 'Demo accounts jsou pro interaction simulation only a cannot být použito do Přihlásit se.',
    demoAccountsCannotBeUsedTo: 'Demo accounts cannot být použito do Přihlásit se.',
    devMailboxDevMailbox: 'Dev Mailbox (/dev/mailbox)',
    displayName: 'Zobrazit Jméno',
    emailAddress: 'E-mail Adresa',
    emailOrUsername: 'E-mail nebo uživatelské jméno',
    emailOrUsernameNotFound: 'E-mail nebo uživatelské jméno Nenalezeno',
    enterOneOfYourUnusedSingle: 'Zadejte one z váš unused jednotlivý-použít recovery codes (e.g. ABCD-1234).',
    enterThe6DigitCodeFrom: 'Zadejte 6-digit kód z váš authenticator app.',
    enterYourEmailOrUsername: 'Zadejte váš e-mail nebo uživatelské jméno...',
    enterYourPassword: 'Zadejte váš heslo...',
    enterYourRegisteredEmailToReceive: 'Zadejte váš registrováno e-mail do receive a recovery odkaz',
    exampleSakuraHaruka: 'Example: Sakura Haruka',
    failedToResetPassword: 'Nepodařilo se Obnovit heslo',
    failedToSwitchAccount: 'Nepodařilo se přepnout účet',
    failedToSwitchProfile: 'Nepodařilo se přepnout profil',
    fair: 'Fair',
    finishEnterHome: 'Dokončit & Zadejte Domů',
    forgotPassword: 'Zapomněli jste heslo?',
    forgotPassword_2: 'Zapomněli jste heslo?',
    googleSignInFailedPleaseTry: 'Google sign-v selhalo. Zkuste do prosím znovu.',
    hidePassword: 'Skrýt heslo',
    iAgreeToKurotube: 'Já agree do KuroTube',
    invalidAuthenticatorCode: 'Neplatné authenticator kód.',
    invalidEmailAddressFormat: 'Neplatný e-mail adresa format',
    invalidOrAlreadyUsedRecoveryCode: 'Neplatné nebo již použito recovery kód.',
    joinTheLargestCommunityOfAnime: 'Join largest komunita z anime tvůrci a diváci',
    kidsProfile: 'Kids Profil',
    kurotubeUsersMustBeAtLeast: 'KuroTube uživatelé musí být v least 13 years old.',
    kurotubeWillTailorVideoRecommendationsOn: 'KuroTube bude tailor video recommendations na váš domů feed',
    lightTheme: 'Světlý Motiv',
    minimum8Characters: 'Minimum 8 znaků...',
    mustBeSignedIn: 'Musí být signed v',
    mustBeSignedInToChange: 'Musí být signed v do Změnit heslo',
    mustBeSignedInToUpdate: 'Musí být signed v do aktualizovat profil',
    nameEmailCom: '{hodnota}',
    nameGmailCom: '{hodnota}',
    newPassword: 'Nové heslo',
    newPasswordMustBeAtLeast: 'Nové heslo musí být v least 8 znaků',
    newToKurotubeCommunity: 'nový do KuroTube Komunita?',
    noSavedAccountsYetSignIn: 'Zatím žádné uložené účty. Přihlas se a přidej účet.',
    openDevMailbox: 'Otevřen Dev Mailbox',
    or: 'Nebo',
    password: 'Heslo',
    passwordConfirmationDoesNotMatch: 'Heslo confirmation dělá ne shodují',
    passwordMustBeAtLeast8: 'Heslo musí být v least 8 znaků',
    passwordResetLinkSentToDev: 'Heslo obnovit odkaz odeslán do /dev/mailbox!',
    passwordResetTokenIsInvalidOr: 'Heslo obnovit token je neplatné nebo vypršel.',
    passwordStrength: 'Heslo strength:',
    passwordUpdatedPleaseSignIn: 'Heslo aktualizován! Prosím Přihlásit se.',
    pickAFavoritePresetCharacterOr: 'Vybrat a oblíbené preset character nebo nahrát váš own fotografie',
    pleaseEnterAValidEmailAddress: 'Prosím zadejte a valid e-mail adresa',
    pleaseEnterYourDateOfBirth: 'Prosím zadejte váš Datum narození (Age Policy)',
    pleaseEnterYourDisplayName: 'Prosím zadejte váš zobrazit jméno',
    pleaseEnterYourKurotubeAccountDetails: 'Prosím zadejte váš KuroTube účet details.',
    pleaseEnterYourKurotubeEmailOr: 'Prosím zadejte váš KuroTube e-mail nebo uživatelské jméno',
    pleaseEnterYourPassword: 'Prosím zadejte váš heslo',
    primaryLanguage: 'Primary Jazyk',
    profileNotFound: 'Profil Nenalezeno',
    quickSignInAsNakamaGoogle: 'Quick Přihlásit se jako Nakama Google',
    recovery: 'Recovery',
    recoveryLinkSent: 'Recovery Odkaz Odeslán!',
    registrationFailedPleaseTryAgain: 'Registration selhalo. Zkuste do prosím znovu.',
    rememberMe: 'Zapamatovat si mě',
    repeatNewPassword: 'Opakovat Nové heslo...',
    resetPassword: 'Obnovit heslo',
    resetTokenNotFoundPleaseCheck: 'Obnovit token Nenalezeno. Prosím zkontrolovat váš odkaz znovu.',
    savedAccounts: 'Saved Accounts',
    selectedAccountWasNotFound: 'Vybráno účet byl Nenalezeno',
    showPassword: 'Zobrazit heslo',
    signIn: 'Přihlásit se',
    signInFailedPleaseVerifyYour: 'Přihlásit se selhalo. Prosím ověřit váš credentials.',
    signInHere: 'Přihlásit se zde',
    signInToKurotube: 'Přihlásit se do KuroTube',
    signInWithGoogle: 'Přihlásit se s Google',
    signInWithYourKurotubeAccount: 'Přihlásit se s váš KuroTube účet do interact, uložit Historie sledování, a podpora váš oblíbené tvůrci!',
    signOutOfAllAccounts: 'Odhlásit se z Vše Accounts',
    signUp: 'Registrovat se',
    signUpNow: 'Registrovat se Nyní',
    signedOutOfAllAccounts: 'Signed out z vše accounts',
    signingIn: 'Signing v...',
    strong: 'Strong',
    switchAccountProfile: 'Přepnout Účet & Profil',
    termsOfServiceV10: 'Podmínky služod v1.0',
    twoStepVerification: 'Two-krok ověření',
    twoStepVerification2faIsRequired: 'Two-krok ověření (2FA) je povinné pro toto účet.',
    uniqueUsername: 'Unique Uživatelské jméno',
    updating: 'Updating...',
    uploadCustomPhoto: 'Nahrát Vlastní fotografie',
    userNotFound: 'Uživatel nenalezen',
    usernameIsInvalidOrAlreadyTaken: 'Uživatelské jméno je neplatné nebo již obsazeno',
    verificationFailedPleaseCheckYourCode: 'ověření selhalo. Prosím zkontrolovat váš kód.',
    verificationToken: 'ověření Token',
    verificationTokenIsInvalidOrExpired: 'ověření token je neplatné nebo vypršel.',
    verifySignIn: 'Ověřit & Přihlásit se',
    verifyUsingYourRegisteredWebauthnPasskey: 'Ověřit používání váš registrováno WebAuthn passkey nebo zařízení biometrics.',
    verifyWithPasskey: 'Ověřit s Passkey',
    verifyingPasskey: 'Verifying Passkey...',
    veryStrongSecure: 'Very Strong (Secure)',
    veryWeak: 'Very Weak',
    welcomeToKurotube: 'Vítejte do KuroTube!',
    whatAreYourInterests: 'Co Jsou Váš Interests?',
    youMustAgreeToTheKurotube: 'Vy musí agree do KuroTube Podmínky služod.',
    yourEmailHasBeenVerifiedPlease: 'Váš e-mail má bylo ověřeno! Prosím Přihlásit se.',
  },
  analytics: {
    activeDays: 'aktivní dny',
    activityIndex0100: 'Activity Index (0–100)',
    additionalCountriesBreakdown: 'Additional Countries Breakdown',
    audienceAnalyticsCards: 'Publikum analýzy karty',
    backToYourAudience: 'Zpět do Váš Publikum',
    clipsCreated: 'Clips vytvořen',
    completeBreakdown: 'Dokončit Breakdown',
    downloadPngCard: 'Stáhnout PNG karta',
    failedToRenderKurowrappedCard: 'Nepodařilo se render KuroWrapped karta.',
    favoriteChannels: 'Oblíbené Channels',
    hourlyViewingDensity: 'Hourly Viewing Density',
    hrs: 'hrs',
    index0100: 'Index 0–100',
    kurowrappedCardIsReadyToShare: 'KuroWrapped karta je ready do sdílet!',
    latestCreation: 'Nejnovější Creation',
    latestRelease: 'Nejnovější Vydání',
    nextAudienceCard: 'Další publikum karta',
    notesSaved: 'poznámky saved',
    onThisDayMemories: 'Na Toto Den Memories',
    openFullBreakdown: 'Otevřen full breakdown',
    peak: 'Peak',
    previousAudienceCard: 'Předchozí publikum karta',
    recentActivity: 'Recent Activity',
    selectKurowrappedYear: 'Vyberte KuroWrapped rok',
    selected: 'Vybráno',
    sessionDurationDistribution: 'Session Délka Distribution',
    shareCard: 'Sdílet karta',
    shares: 'Shares',
    swipeTapAnyCardForFull: 'Swipe & klepněte any karta pro full details',
    topVideosLiveStreams: 'Nahoře Videa & Živě Streams',
    topZones: 'Nahoře Zones',
    totalFollowers: 'Celkem Sledující',
    videosDays: 'Videa & Dny',
    viewCategoryDetails: 'Zobrazit category details',
    viewWatchesClipsAchievementsFromThis: 'Zobrazit watches, clips & úspěchy z toto den v past years',
    watchTime: 'Sledovat čas',
    watchTime_2: 'Sledovat Čas',
    weeklyActivityDistribution: 'Týdně Activity Distribution',
    window: 'Window',
    yourAudience: 'Váš Publikum',
  },
  search: {
    allDurations: 'Vše Durations',
    allQualities: 'Vše Qualities',
    allTypes: 'Vše Types',
    anytime: 'kdykoli',
    channels: 'Channels',
    communityCircles: 'Komunita Circles',
    contentChannels: 'obsah & Channels',
    duration: 'Délka',
    episode: 'Epizoda',
    exploreSearchContent: 'Prozkoumat & Hledat obsah',
    followers: 'sledující',
    hasSubtitlesVtt: 'Má Titulky (VTT)',
    highestRated: 'Highest Rated',
    insideVideoSubtitles: 'Uvnitř video (Titulky)',
    long10Min: 'Long (> 10 min)',
    medium110Min: 'Medium (1 - 10 min)',
    members: 'členové',
    mostPopular: 'Nejpopulárnější',
    mostRelevant: 'Most Relevant',
    multiAudioDubbed: 'Multi-zvuk / Dubbed',
    newest: 'Nejnovější',
    noMatchingResults: 'Ne Matching Výsledky',
    quality: 'Kvalita',
    resetFilters: 'Obnovit Filters',
    season: 'Sezóna',
    seasons: 'Sezóny',
    seriesSeasons: 'Seriál & Sezóny',
    short1Min: 'Short (< 1 min)',
    showAllContent: 'Zobrazit Vše obsah',
    sortResults: 'Seřadit výsledky',
    thisMonth: 'Toto Měsíc',
    thisWeek: 'Toto Týden',
    thisYear: 'Toto Rok',
    tryDifferentKeywordsOrAdjustDuration: 'Zkusit different klíčová slova nebo adjust délka, kvalita, a nahrát datum filters.',
    typeWordsOrDialogueSpokenInside: 'Typ words nebo dialogue spoken uvnitř videa v hledat bar nad do jump straight do do moment.',
    uploadDate: 'Nahrát Datum',
    videoMood: 'video Mood',
    videos: 'Videa',
    visitChannel: 'Visit Kanál',
  },
  legalAndHelp: {
    activeSessions2faPrivacy: 'Aktivní sessions, 2FA & soukromí',
    allTopics: 'Vše Topics',
    backToHelpCenter: 'Zpět do Nápověda Střed',
    clickToUploadScreenshot: 'Klikněte do nahrát screenshot',
    closeTopicExplorer: 'Zavřít Topic Explorer',
    configurePipCaptionsDanmaku: 'Configure PiP, titulky & danmaku',
    contactUs: 'Kontaktujte nás',
    describeYourIssueInDetailIncluding: 'Describe váš issue v detail, including kdy do occurred nebo any chyba messages...',
    didThisOfficialGuideHelpResolve: 'Dělal toto oficiální guide nápověda resolve váš issue?',
    documentTableOfContents: 'Document table z contents',
    expandAllSteps: 'Expand Vše kroky',
    failedToSendSupportMessage: 'Nepodařilo se send podpora message.',
    findGuidesFor60fpsPlaybackDanmaku: 'Najít guides pro 60FPS přehrávání, danmaku, titulky, Nastavení účtu, a offline úložiště.',
    guideCategories: 'Guide Kategorie',
    guideStepsCopiedToClipboard: 'Guide kroky zkopírováno do clipboard.',
    guideSummary: 'Guide souhrn',
    guidelines: 'Pokyny',
    help: 'Nápověda',
    helpPolicySettings: 'Nápověda & Policy Nastavení',
    helpCategories: 'Nápověda Kategorie',
    helpCenter: 'Nápověda Střed',
    helpSettings: 'Nápověda Nastavení',
    helpTopicExplorer: 'Nápověda Topic Explorer',
    helpTopicSearchResults: 'Nápověda Topic Výsledky vyhledávání',
    howCanWeHelp: 'Jak může my nápověda?',
    issueCategory: 'Issue Category:',
    issueDescription: 'Issue Popis:',
    kurotubeHelpCenter: 'KuroTube Nápověda Střed',
    kurotubeHelpTopicExplorer: 'KuroTube Nápověda Topic Explorer',
    loadingMoreTopics: 'Načítání více topics...',
    manageCacheResolution: 'Manage cache & rozlišení',
    maximumScreenshotSizeIs5mb: 'Maximum screenshot velikost je 5MB',
    noMatchingTopicsFound: 'Ne Matching Topics Nalezeno',
    notHelpful: 'ne Užitečné',
    of: 'z',
    officialGuide: 'oficiální Guide',
    officialNotesKuroteamTips: 'oficiální poznámky & KuroTeam Tips',
    officialPolicyLegalDocuments: 'oficiální Policy & Legal Documents',
    offlineDownloads: 'Offline Downloads',
    openHelpTopicExplorer: 'Otevřen Nápověda Topic Explorer',
    openTopicExplorer: 'Otevřen Topic Explorer',
    playerAudio: 'přehrávač & zvuk',
    pleaseDescribeYourIssueMin8: 'Prosím describe váš issue (min 8 znaků)',
    pngJpgUpTo5mb: 'PNG, JPG nahoru do 5MB',
    popular: 'Popular',
    popularSearches: 'Popular searches:',
    prerequisitesRequirements: 'předpoklady & Requirements',
    print: 'Print',
    privacy: 'Soukromí',
    questionsAboutThisPolicyContactKurotube: 'Otázky o aplikaci toto policy? Kontakt KuroTube Podpora.',
    quickJump: 'Quick Jump',
    quickSelfService: 'Quick Self-Služba',
    readGuide: 'Přečteno Guide',
    removeScreenshot: 'Odebrat screenshot',
    reportAnIssue: 'Nahlásit an Issue',
    screenshotAttachmentOptional: 'Screenshot Attachment (Volitelné):',
    screenshotPreview: 'Screenshot Náhled',
    searchHelpTopics: 'Hledat nápověda topics',
    searchTopicsDanmakuSubtitlesPip: 'Hledat topics (danmaku, titulky, PiP)...',
    selectACategoryOrSearchStep: 'Vyberte a category nebo hledat krok-od-krok guides',
    sendHelpMessage: 'Send Nápověda Message',
    sendTicketScreenshots: 'Send ticket & screenshots',
    sendingReport: 'Sending Nahlásit...',
    show8PopularTopics: 'Zobrazit 8 Popular Topics',
    showing: 'Zobrazuje se',
    stepByStepProcedure: 'krok-od-krok Procedure',
    stillNeedHelpSendAnIssue: 'Still potřebovat nápověda? Send an issue nahlásit do oficiální KuroTube podpora tým.',
    supportMessageSavedTheKurotubeSupport: 'Podpora message saved! KuroTube podpora & Admin tým může review do.',
    terms: 'Podmínky',
    thankYouForYourFeedback: 'Děkujeme pro váš zpětná vazba!',
    thankYouForYourFeedbackOur: 'Děkujeme pro váš zpětná vazba! Náš tým continues improving náš guides.',
    theHelpTopicYouAreLooking: ' nápověda topic vy jsou looking pro může mít bylo aktualizován nebo moved.',
    topicNotFound: 'Topic Nenalezeno',
    topics: 'topics',
    topics_2: 'Topics',
    unableToCopyGuideRightNow: 'Unable do kopírovat guide vpravo nyní.',
    viewGuide: 'Zobrazit Guide',
    yesHelpful: 'Ano, Užitečné',
  },
  misc: {
    more: '...více',
    clickToTestActiveStateMicro: '(Klikněte do test aktivní stát & micro-animace)',
    noManualMeaningAdded: '(Ne manual meaning added)',
    you: '(Vy)',
    importFontsCssActive: '@import fonts.css aktivní',
    msg_1ColorPaletteDesignTokens: '1. Barva Paleta & Design Tokeny',
    msg_2TypographyKurofontShowcase: '2. Typografie & KuroFont Přehlídka',
    msg_3TakoMascotChibiBlueOctopus: '3. Tako Maskot (Chibi Modrý Chobotnice)',
    msg_4CustomSvgIconSet26: '4. Vlastní SVG Ikona Sada (26 Uniform Ikony)',
    msg_5ReusableBaseUiComponents: '5. Opakovaně použitelné Základní UI Komponenty',
    msg_6DigitCodeDoesNotMatch: '6-digit kód dělá ne shodují. Ensure zařízení clock je accurate a Zkusit znovu.',
    accountIsRestrictedFromCreatingTime: 'Účet je restricted z creating čas capsules.',
    addedToPlaylist: 'Přidáne dělat seznamu videí!',
    additionalDetailsOptional: 'Additional Details (Volitelné)',
    allAnimeModernColorTokensKurofont: 'Vše anime-modern barva tokeny, KuroFont typografie, Tako maskot (6 pózy), 26 uniform SVG ikony s micro-animations, a opakovaně použitelné základní komponenty pro upcoming stages.',
    animation: 'Animace',
    animeVideoTitle: 'Anime Název videa',
    appLockPinMustBe4: 'App Lock PIN musí být 4 do 8 digits.',
    approveSuggestion: 'Schválit suggestion',
    approved: 'Schváleno',
    approvedSkipSegments: 'Schváleno Přeskočit Segments',
    audioSyncCalibration: 'zvuk synchronizovat Calibration',
    audioVolumeLevel: 'zvuk Hlasitost Úroveň',
    authenticationIsRequiredForThisAction: 'ověření je povinné pro toto action.',
    autoCommunity: 'Automaticky Komunita',
    autoSync: 'Automaticky-synchronizovat',
    autoplayMustBeMutedMuted1: 'Automatické přehrávání (musí být ztlumeno / ztlumeno=1)',
    autoplayNextVideo: 'Automaticky přehrát další video',
    avatarsBadgesChipsVideoCard: 'Avatars, Odznaky, Chips & video karta:',
    backToFullEpisode: 'Zpět do Celá epizoda',
    blockedUrl: 'Blokováno URL',
    browserDoesNotSupportDuetRecording: 'Browser Dělá ne Podpora Duet Recording',
    canvas2dContextIsUnavailable: 'Canvas 2D context je Nedostupné',
    canvasCapturestreamIsNotSupportedIn: 'canvas.captureStream je ne supported v toto WebView',
    cardRescheduledForTomorrow1Day: 'karta rescheduled pro zítra (1-den interval).',
    changesSavedSuccessfully: 'Změny byly uloženy successfully!',
    chapterOrSkipMarkerLabelIs: 'Kapitola nebo přeskočit marker popisek je povinné.',
    chapterTitleEGMainDiscussion: 'Kapitola název (e.g., Main Discussion)',
    checkbox: 'Checkbox',
    chooseOpmlXmlFile: 'Vyberte.opml /.xml Soubor',
    clear: 'Vymazat',
    clearMailbox: 'Vymazat mailbox',
    clipTitleIsRequired: 'Clip název je povinné.',
    clipsHighlightsAreDisabledByThe: 'Clips & Highlights jsou Zakázáne od tvůrce na toto video.',
    commentsAreDisabledOnThisVideo: 'Komentáře jsou zakázány na toto video.',
    communityChaptersSkipMarkers: 'Komunita Kapitoly & Přeskočit Markers',
    communityCircle: 'Komunita Circle',
    communityContribution: 'Komunita Contribution',
    communityHighlights: 'Komunita Highlights',
    communityHighlightsAreTurnedOffBy: 'Komunita Highlights jsou turned off od tvůrce pro toto video.',
    communityTrack: 'Komunita Track',
    compareTwoVideosSideBySide: 'Compare two videa side od side s volitelné Master Clock synchronization',
    configureIceStunTurn: 'Configure ICE STUN TURN',
    contentCategory: 'obsah Category',
    contentIsLoadedDirectlyFromThe: 'obsah je loaded directly z místní database. Přihlásit se jako Admin do nahrát videa nebo seed demo data.',
    continueOpening: 'Pokračovat Opening',
    continuePlayback: 'Pokračovat Přehrávání',
    continueWatchingSeries: 'Pokračovat sledování Seriál',
    contribute: 'Contribute',
    contributeSubtitleAudioDub: 'Contribute Subtitle / zvuk Dub',
    contributionsAreDisabledForThisVideo: 'Contributions jsou Zakázáne pro toto video.',
    controlOriginal: 'Control (Original)',
    copyHtmlTags: 'Kopírovat HTML Štítky',
    copyIframe: 'Kopírovat Iframe',
    copyJson: 'Kopírovat JSON',
    copyUrlManuallyFromTheField: 'Kopírovat URL manually z pole.',
    createFirstClip: 'Vytvořit First Clip',
    createYourFavoriteMomentClipFirst: 'Vytvořit váš oblíbené moment clip first so komunita může hlasovat a vybudovat a Highlights Reel.',
    creatorCurated: 'Tvůrce Curated',
    dataExportedToJson: 'data exported do JSON',
    databaseResetToDemoData: 'Databáze obnovena na ukázková data',
    decisionPoint: 'Decision Point',
    defaultAudio: 'Výchozí zvuk',
    defaultEmbedAudioTrack: 'Výchozí vložit zvuk track',
    defaultEmbedSubtitle: 'Výchozí vložit subtitle',
    defaultMicrophone: 'Výchozí Microphone',
    describeTheContextOrTimestampOf: 'Describe context nebo timestamp z issue...',
    describeThisEpisodeOrSongLyrics: 'Describe toto epizoda nebo song lyrics...',
    destinationDomain: 'Destination Domain',
    devMailbox: 'Dev Mailbox',
    disableHighlightsTab: 'Zakázat Highlights Tab',
    documentId: 'Document ID',
    documents: 'Documents',
    downloadQrSvg: 'Stáhnout QR SVG',
    dueDate: 'Due Datum',
    dueNow: 'Due Nyní',
    duplicate: 'Duplicate',
    editPlaylist: 'Upravit seznam videí',
    editVocabulary: 'Upravit vocabulary',
    embedDisabledRestricted: 'Vložit Zakázáne / Restricted',
    embedUrl: 'Vložit URL',
    enableDefaultSubtitles: 'Povolit Výchozí Titulky',
    endSec: 'Konec (sec)',
    enterAValidPinToDisable: 'Zadejte a valid PIN do zakázat App Lock.',
    exampleCyberSakuraEpisode01: 'Example: Cyber Sakura Epizoda 01...',
    exampleEnglishFansub: 'Example: English (Fansub)',
    experimentConfigurationSavedAndStarted: 'Experiment configuration saved a started.',
    exploreRecommended: 'Prozkoumat Recommended',
    exported: 'Exported:',
    feedIsUnavailable: 'Feed je Nedostupné.',
    feedUrl: 'Feed URL',
    followYourFavoriteCreatorsSoTheir: 'Sledovat váš oblíbené tvůrci so jejich nejnovější uploads appear v Sledováno tab.',
    formInputsTextControls: 'formulář Inputs & Text ovládací prvky:',
    from: 'Z:',
    gearClicked: 'Gear clicked',
    goHome: 'Jít Domů',
    heightPx: 'Height (px)',
    hoverForTooltip: 'Hover pro Tooltip',
    iceServerConfigurationPublicStunOptional: 'ICE Server Configuration (Veřejné STUN & Volitelné TURN)',
    iframeHtmlCode: 'Iframe HTML Kód',
    importOpml20SubscriptionsWith: 'Import OPML 2.0 Subscriptions (S Náhled)',
    indexeddbIsNotSupportedInThis: 'IndexedDB je ne supported v toto environment',
    infoNotificationDisplayed: 'Informace notification displayed!',
    interactiveDrawer: 'Interactive zásuvka',
    interactiveEventsMustHaveBetween2: 'Interactive events musí mít mezi 2 a 4 choices.',
    internetConnectionRestored: 'Internetové připojení restored!',
    invalidChoice: 'Neplatné choice.',
    invalidClipTimeRange: 'Neplatné clip čas range.',
    invalidDateTimeFormatUseYyyy: 'Neplatné datum/čas format. Použít YYYY-MM-DDTHH:mm',
    invalidEventTimestamp: 'Neplatné event timestamp.',
    invalidIanaTimezone: 'Neplatné IANA časové pásmo.',
    invalidMoodSelection: 'Neplatné mood výběr.',
    invalidOpmlFileOrBlockedBy: 'Neplatné OPML soubor nebo blokováno od zabezpečení zkontrolovat.',
    invalidSettingsValue: 'Neplatné nastavení hodnota.',
    invalidUrlFormat: 'Neplatné URL format',
    jsonCopied: 'JSON zkopírováno',
    kurotubeFeaturedHighlights: 'KuroTube Doporučené Highlights',
    kurotubeFeedRefreshed: 'KuroTube feed refreshed!',
    kurotubeMyNotesBookmarks: 'KuroTube Můj poznámky & Záložky',
    kurotubeNeedsCameraAndMicrophonePermission: 'KuroTube needs camera a microphone permission do record váš reaction alongside original video. camera bude ne record automatically until vy press Record.',
    kurotubeShareLink: 'KuroTube sdílet odkaz',
    kurotubeOriginal60fpsAnimeVideoStreaming: 'KuroTube: Original 60FPS Anime video Streaming',
    learning: 'Learning',
    leave: 'Leave',
    leftPanel: 'Vlevo Panel',
    less: 'méně',
    lightMode: 'Světlý režim',
    likedYourCommentHyperbubbleAnalogSynth: 'Liked váš komentář: "Analogový syntezátor Hyperbubble zní úžasně"',
    link: 'Odkaz:',
    localDbRoleSimulationJsonExport: 'místní DB, role simulation & JSON export',
    localVerificationOrPasswordResetEmails: 'místní ověření nebo heslo obnovit emails bude appear zde.',
    m: 'm',
    mailboxCleared: 'Mailbox cleared',
    markerAppliedDirectlyToVideo: 'Marker applied directly do video!',
    markerApprovedMergedIntoVideo: 'Marker schváleno & merged into video!',
    masterClockSynced: 'Master Clock: Synced',
    mastered: 'Mastered',
    meaning: 'Meaning',
    mediarecorderIsUnavailableInThisBrowser: 'MediaRecorder je Nedostupné v toto browser',
    mentionedYouInACommentTakokuro: 'Mentioned vy v a komentář: "@takokuro podívej se na tento nový 4K 50fps fraktál!"',
    micMuted: 'Mic Ztlumeno',
    microphonePermissionDeniedEnableRecordAudio: 'Přístup k mikrofonu byl odepřen. Povolit RECORD_zvuk v Android/browser nastavení.',
    millisecondSyncCalibration: 'Millisecond synchronizovat calibration',
    moveHighlightDown: 'Přesunout highlight dolů',
    moveHighlightUp: 'Přesunout highlight nahoru',
    myNotesBookmarks: 'Můj poznámky & Záložky',
    newPlaylistName: 'nový seznam videí jméno...',
    nextEp: 'Další Ep',
    nextSlide: 'Další slide',
    noDefaultSubtitle: 'Ne Výchozí Subtitle',
    noMatchingVocabularyFound: 'Ne matching vocabulary nalezeno.',
    noVideoSegmentsToStitch: 'Ne video segments do stitch',
    noVideosInThisCategory: 'Ne Videa v Toto Category',
    notAuthorizedToApplyWinner: 'Nemáte oprávnění do použít winner.',
    notAuthorizedToModifyThisExperiment: 'Nemáte oprávnění do modify toto experiment.',
    notAuthorizedToRollBackExperiment: 'Nemáte oprávnění do roll zpět experiment.',
    notesExportedToJsonJson: 'poznámky exported do JSON (.json)',
    notesExportedToMarkdownMd: 'poznámky exported do Markdown (.md)',
    notesForCreatorOptional: 'poznámky pro Tvůrce (Volitelné)',
    notification: 'Notification',
    now: 'Nyní',
    oembed10EndpointResponse: 'oEmbed 1.0 Endpoint Response',
    officialKurotubeChannel: 'oficiální KuroTube kanál.',
    onlyAdminAccountsAreAllowedTo: 'Only Admin accounts jsou povoleno do použít toto quick nahrát feature.',
    onlyScheduledTimeCapsulesCanBe: 'Only naplánováno čas capsules může být edited.',
    onlyTheVideoCreatorCanManage: 'Only video tvůrce může manage Highlights.',
    onlyTheVideoOwnerCanCreate: 'Only video vlastník může vytvořit A/B experiments.',
    onlyTheVideoOwnerCanManage: 'Pouze vlastník videa může spravovat reakce na časové ose.',
    onlyTheVideoOwnerOrAdmin: 'Only video vlastník nebo admin může schválit suggestions.',
    onlyTheVideoOwnerOrAdmin_2: 'Only video vlastník nebo admin může manage interactive events.',
    oopsSomethingWentWrong: 'Oops! Něco se pokazilo',
    opml20SubscriptionImport: 'OPML 2.0 Subscription Import',
    opmlXmlContents: 'OPML XML Contents',
    options: 'Options',
    originalVideo: 'Original video',
    pasteOpml20FileContents: 'Paste OPML 2.0 soubor contents zde (e.g. <opml version="2.0"><body><outline... /></body></opml>)',
    personalMarkdownNotesTimestampMarkersSaved: 'Osobní Markdown poznámky & timestamp markers saved místně a hledat-indexed',
    playAt: 'Přehrát v',
    playBoth: 'Přehrát Both',
    playlistLinkCopied: 'Seznam videí odkaz zkopírováno!',
    playlistSavedToYourLibrary: 'Seznam videí saved do váš knihovna',
    pleaseSelectATrackFileFirst: 'Prosím vyberte a track soubor first.',
    pleaseSignInFirstToReport: 'Prosím Přihlásit se first do nahlásit obsah.',
    previewXml: 'Náhled XML',
    previousSlide: 'Předchozí slide',
    privateFeed: 'Soukromé Feed',
    privateOrScheduledVideosCannotBe: 'Soukromé nebo naplánováno videa cannot být embedded nebo shared via vložit.',
    proposeNewMarker: 'Propose nový Marker',
    publicFeedUrl: 'Veřejné Feed URL',
    publicModerationApprovedContentOnly: 'Veřejné moderation-schváleno obsah only',
    publishReactionDuet: 'Publikovat Reaction Duet',
    pullDownToRefreshFeed: 'Pull dolů do obnovit feed',
    questionOrPromptTextIsRequired: 'Otázka nebo výzva text je povinné.',
    reEnableHighlights: 'Re-povolit Highlights',
    reaction: 'Reaction',
    reactionDuetNotAllowed: 'Reaction Duet ne Povoleno',
    reactionDuetPublishedWithOriginalVideo: 'Reaction Duet publikováno s original video attribution!',
    reactionDuetStudio: 'Reaction Duet Studio',
    reactionDuetTitle: 'Reaction Duet Název',
    reactions: 'reactions',
    readingRomaji: 'Reading / Romaji',
    readyToAdd: 'Ready do přidat',
    readyToTalk: 'Ready do talk',
    reconnect: 'Reconnect',
    reedSolomonQrCode: 'Reed-Solomon QR Kód',
    refreshingVideosFromDatabase: 'Refreshing videa z database...',
    rejectSuggestion: 'Zamítnout suggestion',
    releaseToRefreshFeed: 'Vydání do obnovit feed',
    reportContent: 'Nahlásit obsah',
    requestingCameraPermission: 'Requesting Camera Permission...',
    resetTheEntireLocalDatabaseAnd: 'Obnovit celý místní database a znovu načíst demo data?',
    restartHere: 'Restartovat zde',
    restoreAutomaticSelection: 'Restore Automatic výběr',
    retake: 'Retake',
    rightPanel: 'Vpravo Panel',
    rss20Atom10: 'RSS 2.0 & Atom 1.0 Feed',
    rssAtomFeedsAreOnlyAvailable: 'RSS/Atom feeds jsou only K dispozici pro veřejné collections',
    rtcpeerconnectionIsUnavailableInThisWebview: 'RTCPeerConnection je Nedostupné v toto WebView environment.',
    saveConfiguration: 'Uložit Configuration',
    savePlaylist: 'Uložit seznam videí',
    saveToPlaylist: 'Uložit do Seznam videí',
    saveVocabularyFromTheVideoPlayer: 'Uložit vocabulary z video přehrávač, practice s SM-2 Flashcards, a export váš Anki CSV deck.',
    searchLanguageEnglishIndonesia: 'Hledat jazyk (English, Indonesia, 日本語...)',
    searchMyNotes: 'Hledat můj poznámky',
    searchNoteTextBookmarkLabelsOr: 'Hledat note text, záložka popisky, nebo video titles...',
    searchWordReadingMeaning: 'Hledat word, reading, meaning...',
    selectADocumentToViewJson: 'Vyberte a document do zobrazit JSON details.',
    selectAVideoToPlay: 'Vyberte a video do přehrát',
    selectAnEmailToRead: 'Vyberte an e-mail do přečteno',
    selectAnOpmlFileOrPaste: 'Vyberte an OPML soubor nebo paste OPML XML contents first.',
    selectMicrophone: 'Vyberte microphone',
    selectReportReason: 'Vyberte Nahlásit Reason',
    selectRole: 'Vyberte role',
    shareEmbedVideo: 'Sdílet & Vložit video',
    shareLink: 'Sdílet odkaz',
    sharePlaylist: 'Sdílet seznam videí',
    shareQrEmbed: 'Sdílet, QR & Vložit',
    showAnswer: 'Zobrazit Odpovědět',
    showPlayerControls: 'Zobrazit přehrávač ovládací prvky',
    sideBySide: 'Side-od-Side',
    signInAsOwnerOrAdmin: 'Přihlásit se jako vlastník nebo admin do review suggestions.',
    signInFirst: 'Přihlásit se first.',
    signInForStudyMode: 'Přihlásit se pro Study režim',
    signInToApplyTheExperiment: 'Přihlásit se do použít experiment winner.',
    signInToChooseABranch: 'Přihlásit se do vyberte a branch nebo interactive kvíz.',
    signInToConfigure2faAuthenticator: 'Přihlásit se do configure 2FA authenticator.',
    signInToConfigureVideoHighlights: 'Přihlásit se do configure video Highlights.',
    signInToCreateAPlaylist: 'Přihlásit se do vytvořit a seznam videí',
    signInToCreateAndPublish: 'Přihlásit se do vytvořit a publikovat clips.',
    signInToEditATime: 'Přihlásit se do upravit a čas capsule.',
    signInToEnableAppLock: 'Přihlásit se do povolit App Lock.',
    signInToFollowChannels: 'Přihlásit se do sledovat channels.',
    signInToLikeThisVideo: 'Přihlásit se do líbí se toto video.',
    signInToManageAB: 'Přihlásit se do manage A/B Experiments.',
    signInToPostAComment: 'Přihlásit se do post a komentář.',
    signInToReactToComments: 'Přihlásit se do react do komentáře.',
    signInToRegisterAPasskey: 'Přihlásit se do registrovat se a Passkey.',
    signInToRollBack: 'Přihlásit se do roll zpět.',
    signInToSaveToWatch: 'Přihlásit se do uložit do Přehrát později.',
    signInToScheduleATime: 'Přihlásit se do naplánovat a čas capsule.',
    signInToSendDanmaku: 'Přihlásit se do send danmaku.',
    signInToSendTimelineReactions: 'Přihlásit se do send timeline reactions.',
    signInToSuggestChaptersOr: 'Přihlásit se do suggest kapitoly nebo přeskočit markers.',
    signInToUpdateExperimentStatus: 'Přihlásit se do aktualizovat experiment status.',
    signInToVoteForThe: 'Přihlásit se do hlasovat pro best moment.',
    signInToVoteOnThis: 'Přihlásit se do hlasovat na toto video mood.',
    signInWithAnActiveAccount: 'Přihlásit se s an aktivní účet do publikovat a Reaction Duet.',
    signInWithAnActiveAccount_2: 'Přihlásit se s an aktivní účet do uložit Study režim vocabulary.',
    simulatedVerificationPasswordResetEmails: 'Simulated ověření & heslo obnovit emails',
    slider: 'Slider',
    sm2Flashcards: 'SM-2 Flashcards',
    sortVocabulary: 'Seřadit vocabulary',
    speaking: 'Speaking',
    speakingReleaseToMute: 'Speaking (Vydání do ztlumit)',
    splitComparisonView: 'Split Comparison Zobrazit',
    spoilerGuardAheadOfYourWatch: 'Spoiler Guard: ahead z váš sledovat průběh (Klepněte do reveal)',
    startSec: 'Začít (sec)',
    startAtSpecificTimeT: 'Začít v specific čas (?t=)',
    startDuetRecording: 'Začít Duet Recording',
    startRecommendedVideosAutomatically: 'Začít recommended videa automatically',
    startSeconds: 'Začít sekundy',
    started4k60fpsPremiereWorldWildlife: 'Started 4K 60FPS Premiéra: World Wildlife Documentary',
    stopReviewDuet: 'Zastavit & Review Duet',
    storageFullWhileAssemblingVideoFree: 'Úložiště full while assembling video. Zdarma nahoru místní space a opakovat.',
    studyModeStudySm2: 'Study režim (Study & SM-2)',
    submitContribution: 'Submit Contribution',
    submitReport: 'Submit Nahlásit',
    submitTrackContribution: 'Submit Track Contribution',
    subscribeChannel: 'Odebírat Kanál',
    subtitleCapturedVocabularySpacedRepetitionFlashcards: 'Subtitle-captured vocabulary & spaced repetition flashcards',
    successToast: 'Úspěch Toast',
    suggestChaptersSkipIntroOutroVote: 'Suggest kapitoly, přeskočit intro/outro, hlasovat, nebo schválit jako vlastník',
    suggestionRejected: 'Suggestion zamítnuto.',
    switchTestAccount: 'Přepnout Test Účet',
    switchToAdminDemoAccount: 'Přepnout do Admin / Demo Účet',
    tabs: 'Tabs',
    takoMascotKawaiiModernComponents: 'Tako Maskot & Kawaii-Modern Komponenty',
    tapCardToRevealMeaningReading: 'Klepněte karta do reveal meaning, reading & context sentence',
    targetLanguage: 'Target Jazyk',
    technicalDetails: 'Technical details',
    theCreatorHasDisabledCommunityContributions: ' tvůrce má Zakázáne komunita contributions pro toto video.',
    theHighlightsTabIsDisabledFor: ' Highlights tab je Zakázáne pro toto video.',
    theOriginalCreatorDisabledReactionDuet: ' original tvůrce Zakázáne Reaction Duet permissions pro toto video.',
    theOriginalVideoCreatorDisabledReaction: ' original video tvůrce Zakázáne Reaction Duet permissions pro toto video.',
    theVideoOwnerHasDisabledEmbedding: ' video vlastník má Zakázáne embedding pro toto obsah.',
    theVotingPeriodForBestMoments: ' hlasování period pro best moments na toto video je uzavřen.',
    thisDeviceBrowserDoesNotSupport: 'Toto zařízení/browser dělá ne podpora WebRTC microphone input.',
    thisIsAFriendlyAnimeTooltip: 'Toto je a friendly anime tooltip!',
    thisSideDrawerCanBeUsed: 'Toto side zásuvka může být použito pro seznamy videí, sledovat-později queues, nebo quick nastavení.',
    thisTotpCodeHasAlreadyBeen: 'Toto TOTP kód má již bylo použito. Wait pro další 30-sekunda kód.',
    thisVideoIsUnavailableForEmbedding: 'Toto video je Nedostupné pro embedding due do moderation status.',
    tied: 'Tied',
    timeCapsuleIsNoLongerIn: 'Čas capsule je ne longer v naplánováno status.',
    timeCapsuleLengthMustBe1500: 'Čas capsule length musí být 1500 znaků nebo méně.',
    timeCapsuleTextMustBe1: 'Text časové kapsle musí mít 1 až 1500 znaků.',
    timeCapsuleUnlockTimeMustBe: 'Čas capsule unlock čas musí být v future.',
    timedOutReadingVideoMetadataOr: 'Timed out reading video metadata nebo soubor je corrupted.',
    timelineReactionsAreDisabledByThe: 'Timeline reactions jsou Zakázáne od video vlastník.',
    timingSyncNotesTranslationGlossaryOr: 'Timing synchronizovat poznámky, překlad glossary, nebo credits...',
    to: 'do:',
    tokenCode: 'Token Kód',
    totpAuthenticatorIsNotActiveOn: 'TOTP authenticator je ne aktivní na toto účet.',
    totpCodeOrPasswordVerificationIs: 'TOTP kód nebo heslo ověření je povinné do zakázat 2FA.',
    trackLabel: 'Track Popisek',
    trendingTopics: 'Trendy Topics',
    trimClipBeforePublishing: 'Trim Clip Před Publishing',
    tryPickingAnotherCategoryOrReset: 'Zkusit picking another category nebo obnovit filtr do Vše.',
    turnTurnYourdomainCom3478Optional: 'turn:turn.yourdomain.com:3478 (volitelné)',
    unknownLimitedContainerMetadataInBrowser: 'Neznámá (omezeny container metadata v browser)',
    unlockTimeMustBeInThe: 'Čas odemčení musí být v budoucnosti.',
    unlockingNow: 'Unlocking nyní',
    unmatched: 'Unmatched',
    unrecognizedEncryptedTotpKeyFormat: 'Unrecognized encrypted TOTP key format.',
    unsupportedPhotoFormatUsePngJpg: 'Unsupported fotografie format. Použít.png,.jpg,.jpeg,.heic, nebo.gif.',
    unsupportedReactionEmoji: 'Unsupported reaction emoji.',
    uploadAudioDubFileMp3Wav: 'Nahrát zvuk Dub Soubor (.mp3,.wav,.ogg,.m4a,.webm)',
    uploadSubtitleFileVttSrtAss: 'Nahrát Subtitle Soubor (.vtt,.srt,.ass)',
    useHeadphonesEarphonesWhileRecordingSo: 'Použít headphones/earphones while recording so original video sound dělá ne feed zpět into váš microphone.',
    userAvatar: 'Uživatel avatar',
    usesPublicStunByDefaultFor: 'Uses veřejné STUN od výchozí pro P2P. Pro strict NAT napříč networks, zadejte váš own TURN credentials (nikdy hardcoded v app).',
    validationGoesHere: 'Validation goes zde...',
    verification: 'ověření',
    verifyAccount: 'Ověřit Účet',
    video: 'video',
    videoCardClicked: 'video karta clicked!',
    videoDescriptionSynopsis: 'Popis videa & Synopsis',
    videoFileCouldNotBeDecoded: 'video soubor mohl ne být decoded od browser přehrávač.',
    videoIsUnavailableForHighlightVoting: 'video je Nedostupné pro highlight hlasování.',
    videoIsUnavailableForTimeCapsules: 'video je Nedostupné pro čas capsules.',
    videoLinkQrCode: 'video odkaz QR kód',
    viewAllCategories: 'Zobrazit vše Kategorie',
    viewerReactionDensityMapOnTimeline: 'Divák reaction density map na timeline',
    vocabulary: 'Vocabulary',
    vocabularyUpdated: 'Vocabulary aktualizován.',
    voiceRoomAccessDenied: 'Voice room Přístup odepřen.',
    voteForTopMomentClipsFrom: 'Hlasovat pro nahoře moment clips z toto epizoda do feature v Highlights Reel.',
    votingClosed: 'Hlasování Uzavřen',
    votingOpen: 'Hlasování Otevřen',
    watchNow: 'Sledovat nyní',
    watchRoomVoiceChat: 'Sledovat Room Voice Chat',
    widthPx: 'Width (px)',
    word: 'Word',
    youDoNotHavePermissionTo: 'Vy dělat ne mít permission do upravit toto čas capsule.',
    yourAccountIsRestrictedFromVoting: 'Váš účet je restricted z hlasování.',
    yourReportHasBeenSentTo: 'Váš nahlásit má bylo odeslán do KuroTube moderation tým.',
    yourStoryPathMap: 'Váš Story Path Map',
    daySun: 'Sun',
    dayMon: 'Mon',
    dayTue: 'Tue',
    dayWed: 'Wed',
    dayThu: 'Thu',
    dayFri: 'Fri',
    daySat: 'Sat',
    sleepModeActiveAutoplayPaused: 'spánek režim aktivní — automatické přehrávání pozastaveno.',
    loopRecordingEmptyCors: 'Loop recording je prázdné. Vytvořit sure video je přehrává se a supports CORS.',
    noEffect: 'Ne Effect',
    kuroHud: 'Kuro HUD',
    sakuraFrame: 'Sakura Frame',
    studioVignette: 'Studio Vignette',
    calculating: 'Calculating...',
    fileWord: 'soubor',
    msg_28Days: '28 Dny',
    welcomeYourCommunity: 'Vítejte Váš Komunita',
    inviteFollowersToStartADiscussion: 'Invite sledující do začít a discussion od posting a ready-do-použít studio vítejte message.',
    useTemplate: 'Použít Template',
    pinFeaturedPost: 'Pin Doporučené Post',
    highlightReleaseSchedulesOrYourLatest: 'Highlight vydání schedules nebo váš nejnovější anketa v very nahoře z komunita feed.',
    managePin: 'Manage Pin',
    growYourCommunity: 'Grow Váš Komunita',
    inviteMoreFansToJoinBy: 'Invite více fans do join od sharing váš kanál komunita hub odkaz.',
    publicCreatorOnly: 'Veřejné • Tvůrce Only',
    creatorOnlyPostsModeActive: 'Tvůrce-only posts režim aktivní',
    creatorOnly: 'Tvůrce Only',
    myPosts: 'Můj posts',
    saveModerationSettings: 'Uložit Moderation Nastavení',
    promoteToModerator: 'Promote do Moderátor',
    memberMutedFor15Minutes: 'Člen ztlumeno pro 15 minuty.',
    mute15Minutes: 'Ztlumit 15 minuty',
    notFound: 'Nenalezeno',
    noNotifications: 'Ne oznámení',
    tapToExpand: 'Klepněte do expand',
    mentionMessageCollapsedTapToShow: 'Mention (@) message collapsed — Klepněte do zobrazit',
    kidsProfile: '+ Kids Profil',
    darkDefault: 'Tmavý (Výchozí)',
    light: 'Světlý',
    amoledPureBlack: 'AMOLED Pure Black',
    highContrastWcagAaa: 'High Contrast (WCAG AAA)',
    fullAnimations: 'Full Animations',
    reducedMotion: 'Reduced pohyb',
    offNoTransitions: 'Off (Ne Transitions)',
    msg_56pxLarge: '56px (Large)',
    comfortableDefault: 'Comfortable (Výchozí)',
    shortcutGuide: 'Shortcut "?" Guide',
    smooth60fps: 'Smooth 60fps',
    batterySaver: 'Battery Saver',
    maxQuality: 'Max Kvalita',
    quietHoursOff: 'Quiet Hodiny: OFF',
    viewer: 'Divák',
    incognitoOff: 'Incognito off',
    msg_2faTotpPasskeysAppLockPin: '2FA/TOTP, Passkeys, App Lock PIN & Sessions',
    preferNotToSay: 'Upřednostňovat ne do říct',
    apply: 'Použít',
    thatNicknameIsReservedOrDisallowed: 'do nickname je reserved nebo disallowed.',
    saveAvatar: 'Uložit avatar',
    month: 'Měsíc',
    standby: 'Standby',
    deviceSettings: 'zařízení Nastavení',
    disabledAll: 'Zakázáne Vše',
    highBetterQualityClearerImages: 'High (Better kvalita, clearer obrázky)',
    autoRecommended: 'Automaticky (recommended)',
    adjustsToGiveYouTheBest: 'Adjusts do dát vy best zkušenosti pro váš conditions',
    higherPictureQuality: 'Higher picture kvalita',
    usesMoreData: 'Uses více data',
    dataSaver: 'data saver',
    lowerPictureQuality: 'Lower picture kvalita',
    higherAudioQuality: 'Higher zvuk kvalita',
    availableForSomeVideosWithKurotube: 'K dispozici pro some videa s KuroTube Prémiové. Uses více data.',
    usesLessData: 'Uses méně data',
    enableAutoPlay: 'Povolit Automaticky-Přehrát',
    autoPlayOnWiFiData: 'Automaticky-Přehrát na Wi-Fi/data-Zdarma/mobilní',
    default: 'Výchozí',
    browserPictureInPictureApiIs: 'Browser Picture-v-Picture API je Nedostupné na toto browser; fallback mini-přehrávač stays aktivní.',
    standardMode: 'Standard režim',
    autoBalanceVolumeBetweenDifferentVideos: 'Automaticky-zůstatek hlasitost mezi different videa',
    highDynamicMode: 'High dynamický režim',
    retainMoreSoundDetailsButVolume: 'Retain více sound details, ale hlasitost je smaller',
    downloadVideosToSdCardNo: 'Stáhnout videa do SD karta (ne removable SD karta zjištěno na toto zařízení)',
    supporterRanksTierBadges: 'Supporter Ranks & Tier Odznaky',
    activeViewersBuildChannelLoyaltyPoints: 'Aktivní diváci vybudovat kanál loyalty body během KuroTube živě broadcasts do appear na nahoře supporter board a zobrazit kanál tier odznaky. Turning toto off hides váš hodnocení na board a disables tier odznaky.',
    liveWatchExpBonus: 'Živě Sledovat EXP Bonus',
    yourKurotubeAccountSteadilyEarnsBonus: 'Váš KuroTube účet steadily earns bonus EXP while actively sledování ongoing živě streams.',
    liveGiftStickerHighlights: 'Živě Dárek & Sticker Highlights',
    animatedStickerMilestonesAndKurocoinSupport: 'Animated sticker milestones a KuroCoin podpora gifts odeslán během a broadcast appear jako highlighted notices v stream chat feed.',
    copyDiagnosticInfo: 'Kopírovat Diagnostic Informace',
    submitFeedback: 'Submit Zpětná vazba',
    notYetCertified: 'ne Yet Certified',
    msg_15Minutes: '15 minuty',
    msg_30Minutes: '30 minuty',
    msg_60Minutes: '60 minuty',
    msg_120Minutes: '120 minuty',
    postUnpinned: 'Post unpinned.',
    readMore: '...Číst více',
    postPublishedSuccessfully: 'Post publikováno successfully!',
    showSceneStrip: 'Zobrazit Scene Strip',
    controlA: 'Control (A)',
    variantB: 'Varianta B',
    variantC: 'Varianta C',
    aBExperimentDraftSaved: 'A/B experiment koncept saved.',
    addVariantC: '+ Přidat Varianta C',
    optionAExploreNorthCorridor: 'možnost A — Prozkoumat North Corridor',
    optionBReturnToMainDeck: 'možnost B — Return do Main Deck',
    startingPreFlightQa: 'Starting Pre-Flight QA...',
    startPreFlightQa: 'Začít Pre-Flight QA',
    allChecksPassedWithNoWarnings: 'Vše checks prospěl(a) s ne warnings',
    requiresAudioDecodeVideoMetadata: 'Requires zvuk decode + video metadata',
    totalViews: 'Celkem Zhlédnutí',
    avgWatchTime: 'Avg Sledovat Čas',
    interactionsReactions: 'Interactions & Reactions',
    channelFollowers: 'Kanál Sledující',
    trafficSources: 'Traffic Sources',
    viewerDevices: 'Divák zařízení',
    estimatedRegionCountryLocale: 'Estimated Region / Země (Locale)',
    submitAppealRequest: 'Submit Appeal Request',
    showMore: 'Zobrazit více',
    anyoneCanSearchForAndView: 'Anyone může hledat pro a zobrazit',
    anyoneWithTheLinkCanView: 'Anyone s odkaz může zobrazit',
    onlyYouAndPeopleYouChoose: 'Only vy a people vy vyberte může zobrazit',
    pickADateAndTimeTo: 'Vybrat a datum a čas do vytvořit váš video veřejné nebo Premiéra',
    private: 'soukromé',
    createAdd: 'Vytvořit & Přidat',
    webhookPaused: 'Webhook pozastaveno.',
    deliveryAttemptedAndLoggedCheckEndpoint: 'Delivery attempted a logged (zkontrolovat endpoint CORS/server pokud status je retrying).',
    usageTester: 'Usage & Tester',
    documentation: 'Documentation',
    neverUsed: 'Nikdy použito',
    enable: 'Povolit',
    sendRequest: 'Send Request',
    localAudioReady: 'místní zvuk ready',
    cameraUnavailable: 'Camera Nedostupné',
    less_2: 'Méně',
    notMadeForKids: 'Není určeno dětem',
    practiceMode: 'Practice režim',
    holdRiskyChatMessagesForReview: 'Hold risky chat messages pro review',
    showTopFansLeaderboardDuringLive: 'Zobrazit Nahoře Fans žebříček během živě',
    grantWatchTimeExpToViewers: 'Udělit sledovat-čas EXP do diváci',
    showLiveMilestoneCelebrations: 'Zobrazit živě milestone celebrations',
    permissionRequired: 'Permission povinné',
    reviewContributions: 'Review Contributions',
    commentsDanmaku: 'Komentáře & Danmaku',
    communityPosts: 'Komunita Posts',
    hideComment: 'Skrýt komentář',
    hideDanmaku: 'Skrýt danmaku',
    attachImageOptional: 'Attach Obrázek (Volitelné)',
    shortsVideo: 'Shorts video',
    manageContent: 'Manage obsah',
    retentionViewsPerformance: 'Retention, zhlédnutí & performance',
    uploadQueue: 'Nahrát Fronta',
    chunkedMultiPartUploads: 'Chunked & multi-část uploads',
    premiereSchedule: 'Premiéra Naplánovat',
    configureCountdownWaitingRoom: 'Configure countdown & waiting room',
    statusAppeals: 'Status & Appeals',
    policyAccountReviews: 'Policy & účet reviews',
    deviceAudio: 'zařízení zvuk',
    addSound: 'Přidat sound',
    startShortsRecording: 'Začít Shorts recording',
    heldWiFiOnlyUploadIs: 'Held (Wi-Fi-only nahrát je Povoleno v data Ukládání Nastavení)',
    auto169HdRatioDetection: 'Automaticky (16:9 HD / Ratio Detekce)',
    selectVideosToUpload: 'Vyberte videa do nahrát',
    recommendedForRegularVideosAutoShorts: 'Doporučeno pro běžná videa a automatické Shorts',
    publishedDirectlyToTheKurotubeShorts: 'Publikováno přímo do kanálu KuroTube Shorts',
    groupSequentialEpisodesP1P2Etc: 'Skupina sequential epizody (P1, P2, etc.)',
    watchRelatedEpisode: 'Sledovat related epizoda',
    aiDisclosure: 'AI disclosure',
    tags: 'Štítky',
    includesPaidPromotion: 'Includes placené promotion',
    uploadSubtitlesOrAutoGenerate: 'Nahrát Titulky nebo Automaticky-generate',
    manageMultiLanguageDubbing: 'Manage multi-jazyk dubbing',
    manageVideoVersions: 'Spravovat verze videa',
    thumbnailsPerLanguage: 'Thumbnails per jazyk',
    manageVideoChapters: 'Manage video kapitoly',
    passedAllPreFlightQaChecks: 'Prospěl(a) vše Pre-Flight QA checks',
    xRayCardAdded: 'X-Ray karta added.',
    addNewXRayCard: 'Přidat nový X-Ray karta',
    addXRayCard: 'Přidat X-Ray karta',
    suggestionSubmittedForCommunityVotingOwner: 'Suggestion submitted pro komunita hlasování & vlastník approval.',
    labelEGAnimeIntroEnd: 'Popisek (e.g., Anime Intro / Konec Credits)',
    pending: 'Čeká',
    removedFromPlaylist: 'Removed z seznam videí',
    linkQr: 'Odkaz & QR',
    embed: 'Vložit',
    signInToSaveStudyVocabulary: 'Přihlásit se do uložit study vocabulary.',
    captureVocabularyLoopLine: 'Capture Vocabulary & Loop Line',
    saveVocabularyStudyMode: 'Uložit Vocabulary (Study režim)',
    moment: 'Moment',
    closeVocabularyForm: 'Zavřít vocabulary formulář',
    loopThisLine: 'Loop Toto Line',
    repeatSegment: 'Opakovat segment',
    loopActive: 'Loop Aktivní',
    loopLine: 'Loop Line',
    tapAWordFromTheActive: 'Klepněte a word z aktivní subtitle nebo upravit directly:',
    wordPhrase: 'Word / Phrase',
    eGNakama: 'e.g. ありがとう / nakama...',
    readingOptional: 'Reading (Volitelné)',
    eGArigatou: 'e.g. arigatou',
    meaningTranslation: 'Meaning / překlad',
    eGThankYou: 'e.g. Děkujeme',
    additionalNotesOptional: 'Additional poznámky (Volitelné)',
    usageContextOrGrammarNotes: 'Usage context nebo grammar poznámky...',
    openStudy: 'Otevřen /study',
    saveToFlashcards: 'Uložit do Flashcards',
    signInToUseWatchLater: 'Přihlásit se do použít Přehrát později',
    videoLinkCopiedToClipboard: 'video odkaz zkopírováno do clipboard!',
    unableToCopyLink: 'Unable do Kopírovat odkaz',
    videoHiddenFromYourRecommendations: 'video skryto z váš recommendations',
    reportVideo: 'Nahlásit video',
    study: 'Study',
    joinVoice: 'Join Voice',
    holdPttOrVKey: 'Hold PTT (nebo V key)',
    micActive: 'Mic Aktivní',
    listen: 'Poslouchat',
    copyOrderNo: 'Kopírovat Objednávka Ne.',
    demoBadgeHidden: '"DEMO" odznak skryto.',
    startingDemoDataGeneration: 'Starting demo data generation...',
    seeder: 'Seeder',
    gamification: 'Gamification',
    allStatuses: 'Vše Statuses',
    video_2: 'video',
    removedVideo: 'Removed video',
    accountBanned: 'Účet je zablokován.',
    info: 'Informace',
    warning: 'Upozornění',
    thankYouForSupportingThisWeek: 'Děkujeme pro podporující toto week\'s special epizoda vydání! Stay tuned pro behind--scenes clips v Videa & Shorts tab.',
    msg_2HoursAgo: '2 hodiny zpět',
    openAnimationCollection1BigBuck: 'Otevřen Animace Collection #1 — Big Buck Bunny 4K',
    openAnimationCollection2Sintel4k: 'Otevřen Animace Collection #2 — Sintel 4K Fantasy',
    openAnimationCollection3CaminandesLlamigos: 'Otevřen Animace Collection #3 — Caminandes Llamigos',
    openAnimationCollection4SpringMountain: 'Otevřen Animace Collection #4 — Spring Mountain Prelude',
    msg_240FpsFastMotionVerticalTest: '240 FPS Fast pohyb Vertical Test — High Frame Precision',
    msg_482k: '48.2K',
    msg_120FpsExtremeActionSlowMotion: '120 FPS Extreme Action — Slow pohyb Clarity',
    msg_317k: '31.7K',
    msg_3DaysAgo: '3 dny zpět',
    verticalOceanWavesHdTropicalScenery: 'Vertical oceán Waves — HD Tropical Scenery',
    msg_194k: '19.4K',
    msg_6DaysAgo: '6 dny zpět',
    polls: 'Ankety',
    writeAPostOrDiscussionFor: 'Psát a post nebo discussion pro toto kanál...',
    joinCircle: 'Join Circle',
    sendAMessageToTheChat: 'Odeslat zprávu do místnosti konverzace...',
    joinCircleToSendMessages: 'Připoj se ke kruhu, abys mohl(a) odesílat zprávy',
    rsvpConfirmed: 'RSVP potvrzeno!',
    watchPartyReminderEnabled: 'Sledovat Party připomenutí Povoleno!',
    wiFiCellular: 'Wi-Fi & Cellular',
    popularTopics: 'Popular Topics',
    yourFeedbackHasBeenNotedTo: 'Váš zpětná vazba má bylo noted do improve toto guide.',
    copySteps: 'Kopírovat kroky',
    collapseAllSteps: 'Collapse Vše kroky',
    kurowrappedCardDownloaded: 'KuroWrapped karta downloaded!',
    memoryCardDownloaded: 'Memory karta downloaded.',
    clips: 'Clips',
    badges: 'Odznaky',
    tapArrowsToBrowseOtherDates: 'Klepněte arrows do procházet other dates',
    allActive: 'Vše Aktivní',
    archive: 'Archive',
    personal: 'Osobní',
    directChat: 'Direct Chat',
    unarchived: 'Unarchived.',
    notes: 'poznámky',
    note: 'Note',
    importantPriority: 'Important & Priority',
    readyToPreview: 'Ready do Náhled',
    buildDigest: 'vybudovat Digest',
    newVideoAlertsFromChannelsYou: 'nový video alerts z channels vy sledovat, komentář odpovědi, a interactions bude appear zde v real čas.',
    setPriority: 'Sada Priority',
    markAsRead: 'Označto jako přečtené',
    markChannelPriority: 'Označit Kanál Priority',
    unlockPrivateVault: 'Unlock Soukromé Vault',
    offItemsRemainInThisVault: 'Off: Items remain v toto vault list ale stay visible v main feeds.',
    vaultQuickHideDisabled: 'Vault Quick-Skrýt Zakázáne',
    wellbeing: 'Wellbeing',
    lockedByAppLockPin: 'Uzamčen od App Lock PIN',
    playVideo: 'Přehrát video',
    pauseShort: 'Pozastavit Short',
    youGuest: 'Vy (Host)',
    noShortsVideos916Yet: 'Zatím žádná Shorts videa (9:16)',
    resetFiltersToGetBackTo: 'Obnov filtry, abys se vrátil k užívání všech KuroTube Shorts.',
    sendFeedback: 'Send Zpětná vazba',
    masterClockFree: 'Master Clock: Zdarma',
    content: 'obsah',
    premiere: 'Premiéra',
    appeals: 'Appeals',
    allDueCardsCompleted: 'Vše Due Karty Dokončeno!',
    theSm2AlgorithmHasScheduled: ' SM-2 algorithm má naplánováno váš další review session based na váš mastery.',
    again: 'Znovu',
    msg_1Day: '1 den',
    hard: 'Hard',
    good: 'Dobře',
    easy: 'Easy',
    msg_1TokensColors: '1. Tokeny & Barvy',
    msg_2TypographyKurofont: '2. Typografie (KuroFont)',
    msg_3TakoMascot6Poses: '3. Tako Maskot (6 Pózy)',
    msg_426SvgIconSet: '4. 26 SVG Ikona Sada',
    msg_5BaseUiComponents: '5. Základní UI Komponenty',
    darkMode: 'Tmavý režim',
    sensorReady: 'Sensor Ready',
    network: 'síť',
    power: 'Power',
    bedtimeModeActiveNow: 'Bedtime režim aktivní nyní',
    enableBedtimeModeNowTestUi: 'Povolit Bedtime režim Nyní (Test UI Dim)',
    kidsProfileAvailable: 'Kids Profil K dispozici',
    sendRecoveryLink: 'Send Recovery Odkaz',
    saveNewPassword: 'Uložit Nové heslo',
    passwordReset: 'Heslo Obnovit',
    localAccountPasswordResetRequestClick: 'místní Heslo účtu obnovit request. Klikněte tlačítko pod do obnovit váš heslo.',
    experimentConfigurationSaved: 'Experiment configuration saved.',
    videoTitleAndThumbnailRestoredTo: 'Název videa a miniatura restored do pre-experiment baseline.',
    newTrackContributionPendingReview: 'nový Track Contribution Čeká Review',
    trackContributionRejected: 'Track Contribution Zamítnuto',
    trackContributionApproved50Exp: 'Track Contribution Schváleno! (+50 EXP)',
    channelNotFound: 'Kanál Nenalezeno.',
    privateOrUnlistedPlaylistsAreNot: 'Soukromé nebo neuvedeno seznamy videí jsou ne exposed via veřejné feeds.',
    kurotubePlaylist: 'KuroTube Seznam videí',
    channelNotFoundInLocalKurotube: 'Kanál Nenalezeno v místní KuroTube directory.',
    alreadySubscribed: 'Již odebíráno.',
    signInToImportOpmlSubscriptions: 'Přihlas se k importu odběrů OPML.',
    simulatedTemporaryFailureWhileWritingSubscription: 'Simulated temporary failure while writing subscription.',
    channelIsNoLongerAvailable: 'Kanál je ne longer K dispozici.',
    failedToSubscribeToThisChannel: 'Nepodařilo se odebírat tento kanál.',
    dailyCheckIn: 'denně zkontrolovat-v',
    missionRewardClaim: 'mission odměna claim',
    highlightVote: 'highlight hlasovat',
    msg_127001Local2fa: '127.0.0.1 (místní + 2FA)',
    verifyYourKurotubeAccount: 'Ověřit Váš KuroTube Účet',
    ifTheEmailIsRegisteredA: 'pokud e-mail je registrováno, a obnovit odkaz má bylo odeslán do váš inbox (zkontrolovat /dev/mailbox).',
    resetYourKurotubePassword: 'Obnovit Váš KuroTube Heslo',
    passwordResetLinkHasBeenSent: 'Heslo obnovit odkaz má bylo odeslán do /dev/mailbox!',
    autoSummaryHighQualityAnimeAnd: 'Automaticky-souhrn: High-kvalita anime a hraní obsah presented od KuroTube.',
    usernameMustBe330Characters: 'Uživatelské jméno musí být 3-30 znaků (lowercase letters, numbers, _,., -)',
    invalidEmailFormat: 'Neplatný e-mail format',
    videoTitleCannotBeEmpty: 'Název videa cannot být prázdné',
    videoTitleMax100Characters: 'Název videa max 100 znaků',
    commentCannotBeEmpty: 'Komentář cannot být prázdné',
    commentMax2000Characters: 'Komentář max 2,000 znaků',
    clipTitleIsRequired_2: 'Clip název je povinné',
    clipDurationMustBeBetween5: 'Clip délka musí být mezi 5 a 60 sekundy',
    seriesTitleIsRequired: 'Seriál název je povinné',
    seasonTitleIsRequired: 'Sezóna název je povinné',
    episodeTitleAndVideoReferenceAre: 'Epizoda název a video reference jsou povinné',
    invalidWatchlistStatus: 'Neplatné watchlist status',
    seriesRatingMustBeBetween1: 'Seriál hodnocení musí být mezi 1 a 10',
    releaseScheduleMustHaveATitle: 'Vydání naplánovat musí mít a název a valid UTC ISO čas',
    subtitleAudioContributionDataIsIncomplete: 'Subtitle/zvuk contribution data je nedokončeno',
    contributionRequestMustIncludeVideoType: 'Contribution request musí include video, typ, a jazyk',
    interactiveEventMustHaveAPrompt: 'Interactive event musí mít a výzva a 2-4 choices',
    invalidTimelineReactionEmojiOrTimestamp: 'Neplatné timeline reaction emoji nebo timestamp',
    securityAuditLogRequiresUidAction: 'Zabezpečení audit log requires uid, action, a souhrn.',
    sensitiveDataCannotBeStoredIn: 'Sensitive data cannot být uloženo v audit logs.',
    mfaCredentialsRequireOwnerUid: 'MFA credentials require vlastník uid.',
    mfaSecretsPinsOrRecoveryCodes: 'MFA secrets, PINs, nebo recovery codes musí ne být uloženo v plaintext.',
    invalidSpoilerProgress: 'Neplatné spoiler průběh.',
    xRayCardRequiresVideoidAnd: 'X-Ray karta requires videoId a název.',
    xRayCardTimeRangeMust: 'X-Ray karta čas range musí satisfy 0 <= startSec < endSec.',
    xRaySuggestionRequiresATitle: 'X-Ray suggestion requires a název.',
    invalidXRaySuggestionCategory: 'Neplatné X-Ray suggestion category.',
    invalidXRaySuggestionTimeRange: 'Neplatné X-Ray suggestion čas range.',
    vocabularyEntryRequiresAWordAnd: 'Vocabulary entry requires a word a video reference.',
    invalidVocabularyTimestamp: 'Neplatné vocabulary timestamp.',
    sm2StudyCardMustLink: 'SM-2 study karta musí odkaz do a vocabulary entry.',
    sm2EaseFactorMinimumIs: 'SM-2 ease factor minimum je 1.3.',
    invalidSm2Interval: 'Neplatné SM-2 interval.',
    invalidPrivateVaultStructure: 'Neplatné Soukromé Vault structure.',
    timeCapsuleRequiresVideoAuthorUnlock: 'Čas capsule requires video, author, unlock čas, a časové pásmo.',
    timeCapsuleContentMustBe1: 'Čas capsule obsah musí být 1 do 1500 znaků.',
    invalidTimeCapsuleUnlockTimeFormat: 'Neplatný formát času odemčení časové kapsle.',
    invalidWatchRoomVoiceParticipantData: 'Neplatné Sledovat Room voice participant data.',
    incompleteWebrtcSignal: 'Nedokončeno WebRTC signal.',
    aBExperimentRequiresAtLeast: 'A/B experiment requires v least 2 varianty a a video reference.',
    maximum3ThumbnailVariantsAnd2: 'Maximum 3 miniatura varianty a 2 název varianty per A/B experiment.',
    invalidABExperimentTelemetry: 'Neplatné A/B experiment telemetry.',
    invalidABEventType: 'Neplatné A/B event typ.',
    invalidCommunityHighlightVote: 'Neplatné komunita highlight hlasovat.',
    invalidVideoHighlightConfiguration: 'Neplatné video highlight configuration.',
    invalidHighlightMode: 'Neplatné highlight režim.',
    invalidPreFlightQaReport: 'Neplatné Pre-Flight QA nahlásit.',
    settingsDocumentRequiresUidAndGroupid: 'Nastavení document requires uid a groupId.',
    unsupportedSettingsSchemaVersion: 'Unsupported nastavení schema version.',
    feedbackCategoryIsRequired: 'Zpětná vazba category je povinné.',
    feedbackMessageMustBeBetween5: 'Zpětná vazba message musí být mezi 5 a 4000 znaků.',
    kurotubeSecurity: 'KuroTube Zabezpečení',
    newDeviceLoginDetected: 'nový zařízení Přihlášení Zjištěno',
    totp2faAuthenticatorEnabledOnAccount: 'TOTP 2FA authenticator Povoleno na účet.',
    totp2faAuthenticatorDisabled: 'TOTP 2FA authenticator Zakázáne.',
    totpChallengeVerifiedSuccessfully: 'TOTP challenge ověřeno successfully.',
    msg_10NewSingleUseRecoveryCodes: '10 nový jednotlivý-použít recovery codes byli generated.',
    invalidOrAlreadyUsedRecoveryCode: 'Neplatné nebo již-použito recovery kód.',
    webauthnPasskeyVerificationSucceeded: 'WebAuthn Passkey ověření succeeded.',
    passkeyRemovedFromAccount: 'Passkey removed z účet.',
    appLockDisabled: 'App Lock Zakázáne.',
    appLockUnlockedWithPin: 'App Lock odemčen s PIN.',
    appLockPinAttemptFailed: 'App Lock PIN attempt selhalo.',
    directMessage: 'direct message',
    image: '[Obrázek]',
    messageDeleted: 'Message smazán',
    dynamicsPost: 'dynamics post',
    postComment: 'post komentář',
    casualHangoutForCircleMembers: 'Casual hangout pro circle členové',
    episodeTheoriesLoreRecommendations: 'Epizoda theories, lore & recommendations',
    yourCircleMembershipRequestHasBeen: 'Váš Circle membership request má bylo přijato.',
    circleRoomMessage: 'circle room message',
    messageDeletedByModerator: 'Message smazán od moderátor',
    messageRemovedByModerator: 'Message removed od moderátor',
    kurotubeModeration: 'KuroTube Moderation',
    accountWarning: 'Účet Upozornění',
    accountSuspended: 'Účet je pozastaven',
    kurotubeAppealsTeam: 'KuroTube Appeals Tým',
    appealRejected: 'Appeal Zamítnuto',
    timeCapsule: 'čas capsule',
    timeCapsuleUnlocked: 'Čas Capsule Odemčen',
    videoWasRemovedOrHiddenBy: 'video byl removed nebo skryto od moderation před capsule odemčen.',
    videoCommentsWereDisabledByThe: 'video komentáře byli Zakázáne od tvůrce kdy unlock čas arrived.',
    timelineReactions: 'timeline reactions',
    directMessage_2: 'Direct Message',
    videoReaction: 'video reaction',
    videoComment: 'video komentář',
    commentReaction: 'komentář reaction',
    videosSavedToWatchLater: 'Videa saved do Přehrát později.',
    signInToJoinWatchRoom: 'Přihlásit se do join Sledovat Room Voice Chat.',
    yourAccountIsRestrictedFromAccessing: 'Váš účet je restricted z accessing voice chat.',
    thisPrivateCircleWatchPartyRoom: 'Toto soukromé Circle Sledovat Party room může only být accessed od Circle členové.',
    approvedByOwner: 'Schváleno od vlastník.',
    xmlDocumentsWithExternalDoctypeEntity: 'XML dokumenty s externím DOCTYPE/ENTITY jsou z bezpečnostních důvodů zamítnuty (ochrana XXE).',
    unsafeXmlurl: 'Unsafe xmlUrl.',
    unsafeHtmlurl: 'Unsafe htmlUrl.',
    unrecognizedFileFormatUseAValid: 'Unrecognized soubor format. Použít a valid JSON nebo OPML soubor.',
  },
};
