import type { en } from './en';

export const chb: typeof en = {
  common: {
    appName: 'KuroTube',
    tagline: 'Puratifomu Yemazuva Ano Yekutepfenyura Mavhidhiyo',
    searchPlaceholder: 'Tsvaga paKuroTube',
    upload: 'Isa',
    notifications: 'Zviziviso',
    profile: 'Mbiri',
    login: 'Pinda',
    logout: 'Buda',
    guest: 'Muenzi',
    settings: 'Magadzirirwo',
    language: 'Mutauro',
    theme: 'Dingindira',
    dark: 'Rima',
    light: 'Chiedza',
    close: 'Vhara',
    cancel: 'Kanzura',
    confirm: 'Simbisa',
    retry: 'Edza Zvakare',
    loading: 'Zviri kurodha...',
    empty: 'Hapana zvirimo parizvino',
    errorTitle: 'Pane Chakakanganisika',
    errorDesc: 'Ndine urombo, pakaitika kukanganisika kwehurongwa. Ndapota edzai zvakare gare gare.',
    backToHome: 'Dzokera Kumba',
    pageNotFound: 'Peji Haina Kuwanikwa',
    pageNotFoundDesc: 'Kuro akatsvaga kwese kwakadzika kwegungwa asi haana kuwana peji rino :(',
    viewAll: 'Ona Zvese',
  },
  nav: {
    home: 'Kumba',
    shorts: 'Mapfupi',
    subscriptions: 'Tevedzera',
    profile: 'Iwe',
    history: 'Nhoroondo',
    playlists: 'Mazita Ekutamba',
    watchLater: 'Ona Gare Gare',
    likedVideos: 'Mavhidhiyo Aunoda',
    wallet: 'Chikwama CheMari Dzechokwadi',
    rewards: 'Kuro Mubairo',
    shop: 'Kuro Shop',
    kurotubestudio: 'KuroTube Studio',
    helpCenter: 'Nzvimbo Yekubatsira',
    styleGuide: 'Maitiro Gwara (Dev)',
  },
  kuroCoin: {
    title: 'KuroTube Chaiyo Mari',
    totalCoins: 'Chaiyo Mari Mari Yauinayo',
    coinRate: 'Chaiyo Chete • Kwete Yechokwadi-Money Kukosha',
    withdrawal: 'Kuro Shop',
    withdrawableBalance: 'Lifetime Zvawakawana',
    balanceUnderReview: 'Lifetime Zvawakashandisa',
    monthlyDetails: 'Pamwedzi Mari & Exp Ledger',
    income: 'Zvawakawana',
    expenditure: 'Zvawakashandisa',
    viewAllMonths: 'Ona Zvese Months',
    noRecords: 'Kwete mari kana Exp chiitiko yakarekodhwa ye iyi nguva zvakadaro.',
    buyCoins: 'Zuva nezuva Tarisa-Mu & Mabasa',
    topUp: 'Wana Mari',
    exchangeRateNote: 'KuroCoins ndi 100% chaiyo. Wana ivo nemukati ona nguva, makomendi, zuva nezuva tarisa-ins, mabasa, ne mugadziri engagement — kwete yechokwadi-money muripo kana cashouts.',
    withdrawalNotice: 'Spend Chaiyo Mari mu re Kuro Chitoro pa mufananidzo wembiri mafuremu, danmaku styles, chinamira mapakeji, ne Kuro mascot outfits.',
  },
  header: {
    searchAria: 'Bhawa Rekutsvaga',
    uploadTooltip: 'Isa vhidhiyo itsva',
    notificationsTooltip: 'Zviziviso zvezviitiko',
    mascotTooltip: 'Mhoro! Ini am Kuro, Ye pamutemo KuroTube mascot!',
    mascotAnimationToggle: 'Kufamba Kwechidhori',
    voiceListening: 'Zviri kuteerera...',
    voiceListeningPlaceholder: 'Zviri kuteerera... taura izvozvi',
    voiceSearchStart: 'Tanga kutsvaga nezwi',
    voiceSearchStop: 'Misa kutsvaga nezwi',
    voiceSearchNoMatch: 'Hatina kunzwisisa kutaura. Ndapota edzai zvakare.',
    voiceSearchPermissionDenied: 'Mvumo yemakrofoni inodiwa pakutsvaga nezwi.',
    voiceSearchUnavailable: 'Kutsvaga nezwi hakuwanikwi pamudziyo uno.',
  },
  home: {
    heroTitle: 'Tikugashirei kuKuroTube!',
    heroSubtitle: 'A Yemahara Vhidhiyo Isa Puratifomu, Ona yekutanga mavhidhiyo mu stunning mhando kumusoro ku 240 Fps ne a yemazuva ano yekuona dingindira.',
    exploreBtn: 'Ongorora Zvirimo',
    featuredTitle: 'Mavhidhiyo Akasarudzwa',
    latestUploads: 'Zvitsva Zvaiswa',
    categoryAll: 'Zvese',
    categoryAnime: 'Anime MV',
    categoryGaming: 'Mitambo Nekutungamira',
    categoryMusic: 'Kavha NeRemix',
    categoryTutorial: 'Chidzidzo CheAnimesheni',
    categoryVlog: 'Vlog yeOtaku',
  },
  stages: {
    stage1: 'Danho 1: Nheyo & Design Sisitimu (Inoshanda)',
    stage2: 'Danho 2: Vhidhiyo Mutambi & Ona Peji',
    stage3: 'Stage 3: Yepamusoro Tsvaga & Filtering',
    stage4: 'Stage 4: Vertical 60Fps KuroMapfupi',
    stage5: 'Stage 5: Nhoroondo, Mazita Ekutamba & Collections',
    stage6: 'Danho 6: Tevedzera & Zviteshi',
    stage7: 'Danho 7: Kusimbisa & Mushandisi Maakaundi',
    stage8: 'Stage 8: Mugadziri Studio & Vhidhiyo Management',
    stage9: 'Danho 9: Vhidhiyo Isa & Kugadzirisa Pipeline',
    stage10: 'Stage 10: Makomendi, Danmaku & Interactions',
    stage11: 'Stage 11: Automated AI Smart Mazwi',
    stage12: 'Stage 12: Mugadziri Mari & Tipping',
    stage13: 'Danho 13: Pasina Indaneti Kuchengetera kwenguva & Wiriranisa Modhi',
  },
  styleguide: {
    title: 'Hurongwa Hwekugadzira hweKuroTube NeKuratidza Matokeni',
    subtitle: 'Comprehensive kuratidza ye design tokens, typography, yakagadzirwa SVG chiratidzo isa, ne base UI components.',
    colorsSection: '1. Ruvara Mavara & Dingindira Tokens',
    typographySection: '2. Typography & KuroFont',
    mascotSection: '3. Kuro Mascot (Chibi Bhuruu Octopus) 6 Maitiro',
    iconsSection: '4. Yakagadzirwa SVG Chiratidzo Isa (26 Zviratidzo ne Micro-mifananidzo inofamba)',
    componentsSection: '5. Reusable Base UI Components',
  },
};

export const chbNative = {
  appName: "KuroTube",
  mascotLogoDesc: "Logo yeKuroTube",
  errorLoadTitle: "Kutadza Kurodha Peji",
  errorLoadFallback: "KuroTube encountered a kukanganisika kurodha re chitarisiko. Dzvanya re bhatani pasi ku edza zvakare.",
  actionRetry: "Rodhazve",
  bootFailedTitle: "Kutadza Kutanga KuroTube",
  bootReload: "Rodhazve",
  shareTitle: "Govera",
  voicePermissionDenied: "Mvumo yemakrofoni yarambwa",
  voiceNoMatch: "Hapana kutaura kwakawanikwa",
  voiceTimeout: "Nguva yekutaura yapera",
  voiceAudioError: "Kukanganisika kwekurekodha inzwi",
  voiceNetworkError: "Kukanganisika kwenetiweki",
  voiceUnknownError: "Kukanganisika kwekutaura {error}",
  voiceRecognizerUnavailable: "Kuziva kutaura hakuwanikwi",
  voiceStartFailed: "Kutadza kutanga chiziviso chekutaura",
  chooserAll: "Sarudza Faira (Vhidhiyo, Mufananidzo, Inzwi, Gwaro)",
  chooserVideoOrImage: "Sarudza Vhidhiyo kana Mufananidzo",
  chooserVideo: "Sarudza Vhidhiyo",
  chooserAudio: "Sarudza Faira Rezwi",
  chooserSubtitle: "Sarudza Faira Remazwi",
  chooserImage: "Sarudza Mufananidzo / GIF",
  chooserFile: "Sarudza Faira",
  assetMissingError: "indekisi.html yakasanganiswa haina kuwanikwa mumidziyo.",
  appLoadErrorPrefix: "Kutadza kurodha chirongwa: {detail}",
  appUnresponsiveError: "Zvirimo zvechirongwa hazvisi kupindura.",
  rendererStoppedError: "Mugadziri weWebView akamira zvisingatarisirwi.",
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

export const chbVideos = {
  "items": {
    "v1": {
      "title": "Hombe Buck Bunny 4K 60Fps — Blender Vhura Firimu Kuratidza [Yepamusoro HD]",
      "timestamp": "2 maawa dzapfuura"
    },
    "v2": {
      "title": "Nekukurumidza Kufamba Edza 240 Fps Yemuno — Pamusoro Furemu Mwero Kujeka Edza",
      "timestamp": "5 maawa dzapfuura"
    },
    "v3": {
      "title": "Sintel 4K Nyanzvi — Vhura Fungidziro Pfupi Firimu [60Fps]",
      "timestamp": "1 zuva dzapfuura"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Zvinosetsa Mifananidzo inofamba [1080p]",
      "timestamp": "2 mazuva dzapfuura"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Studio Symphonic Concert",
      "timestamp": "3 mazuva dzapfuura"
    },
    "v6": {
      "title": "Oceans (Vhidhiyo.js Sample) — Deep Sea Marine Life Exploration HD",
      "timestamp": "4 mazuva dzapfuura"
    },
    "v7": {
      "title": "Spring — Gomo Fungidziro firimu pfupi ine mifananidzo inofamba [4K]",
      "timestamp": "5 mazuva dzapfuura"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50Fps NASA]",
      "timestamp": "1 vhiki dzapfuura"
    },
    "v9": {
      "title": "Tears ye Steel 4K — Cinematic Sci-Fi VFX Production [60Fps]",
      "timestamp": "1 vhiki dzapfuura"
    },
    "h1": {
      "title": "Sintel 4K Nyanzvi — Vhura Mifananidzo inofamba Chinhu & Kiyi Zviitiko",
      "timestamp": "2 mazuva dzapfuura",
      "description": "Ye pamutemo yakavhurika fungidziro inofamba firimu yakaratidzwa mu 4K ne multilingual zvinyorwa pasi tsigiro.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Hombe Buck Bunny 4K 60Fps — Renderworks Studio Yakakosha Shanduro",
      "timestamp": "Nezuro",
      "description": "yakavhurika firimu pfupi ine mifananidzo inofamba mu 4K 60Fps ye KuroTube kuedza kutamba.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "4 mazuva dzapfuura",
      "description": "Poetic inofamba pfupi isa mu misty mountains ne yefirimu volumetric chiedza.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Nekukurumidza Kufamba Edza 240 Fps Yemuno — Pamusoro Furemu Mwero Kuratidza",
      "timestamp": "2 maawa dzapfuura",
      "description": "Yemuno 240 Fps yehunyanzvi kufamba edza ye checking furemu smoothness ne mutambi responsiveness.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Studio Yepakutanga — Hombe Buck Bunny 4K 60Fps",
      "timestamp": "22 maawa dzapfuura",
      "description": "yakavhurika 4K 60Fps inofamba kuratidza.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Master Symphony Concert HD",
      "timestamp": "7 mazuva dzapfuura",
      "description": "Orchestral mumhanzi kuita ne kristaro-yakachena studio inzwi.",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Shure Re Zviitiko: Caminandes Rigging & Mifananidzo inofamba Workflow",
      "timestamp": "10-28",
      "description": "Vhura 3D hunhu rigging, chiedza, ne compositing kutsanangura.",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Ye gitare Studio Chill Chikamu",
      "timestamp": "10-20",
      "description": "mumhanzi wakapfava isu gitare wekudzidza nekushanda ne inzwi rakachena.",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears ye Steel 4K — Sci-Fi & VFX Compositing Kutsanangura",
      "timestamp": "10-12",
      "description": "Vhura sci-fi VFX firimu production kuratidza mu 4K kujeka.",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Vhura Firimu Chengeta: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Yekare Blender Nheyo yakavhurika firimu project mu HD kujeka.",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50Fps]",
      "timestamp": "09-15",
      "description": "Ye pamutemo NASA 4K 50Fps zvinyorwa vhidhiyo kubva Earth orbit.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Zvinyorwa",
      "timestamp": "Nezuro",
      "description": "Marine mhuka vhidhiyo mu rakachena HD mhando.",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "Zvinyorwa ye glacial landscapes ne polar climate ine simbas.",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "Gungwa waves ne yakanyarara coastal scenery mu HD kujeka.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Vhura Mifananidzo inofamba Muunganidzwa #1 — Hombe Buck Bunny 4K",
      "timestamp": "1 yr dzapfuura",
      "description": "Chengeta ye vhura-ine rezenisi 4K 60Fps mifananidzo inofamba.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Vhura Mifananidzo inofamba Muunganidzwa #2 — Sintel 4K Fungidziro",
      "timestamp": "1 yr dzapfuura",
      "description": "Indonesian ne Japanese subtitled shanduro ye Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Vhura Mifananidzo inofamba Muunganidzwa #3 — Caminandes Llamigos",
      "timestamp": "11 mos dzapfuura",
      "description": "Lighthearted zvinosetsa mifananidzo inofamba suitable ye zvese ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Vhura Mifananidzo inofamba Muunganidzwa #4 — Spring Gomo Prelude",
      "timestamp": "9 mos dzapfuura",
      "description": "Story ye a shepherd ne forest spirits mu misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Yakatwasuka Nekukurumidza Kufamba 240 Fps Edza — Pamusoro Furemu Kururama",
      "timestamp": "1 zuva dzapfuura",
      "description": "Pamusoro furemu mwero 240 Fps edza mu yakatwasuka Mapfupi maumbirwo.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Chiito 120 Fps — Zvishoma-Kufamba Kujeka",
      "timestamp": "3 mazuva dzapfuura",
      "description": "Yemuno 120 Fps nekukurumidza-chiito clip ye yakatwasuka kujeka testing.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "6 mazuva dzapfuura",
      "description": "Vhura-ine rezenisi pamusoro-kujeka yakatwasuka coastal vhidhiyo.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — yakaratidzwa mu mhando yepamusoro pa KuroTube. Yako nzvimbo yekupedzisira yekutamba ndi yakachengetedzwa yoga saka imi anogona tangazve chero nguva.",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "Ichangobva KuroTube Vhidhiyo Kuburitsa [Studio Kuratidza]",
    "streamTitle": "KuroTube Tepfyenura — Vhidhiyo #{id}",
    "justNowTimestamp": "Chete izvozvi",
    "defaultDescription": "Ye pamutemo KuroTube tepfyenura ne otomatiki yenzvimbo-kuchengetera kutamba nzvimbo tracking.",
    "defaultLikesFormatted": "12.4K"
  }
};

export const chbLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "Mitemo Yebasa yeKuroTube",
    "subtitle": "mitemo inotonga ye uchishandisa re KuroTube puratifomu yekutepfenyura, chaiyo mibairo, ne mugadziri zvishandiso.",
    "sections": {
      "acceptance": {
        "heading": "1. Acceptance & Eligibility",
        "paragraphs": [
          "Ne kupinda kana uchishandisa KuroTube, imi bvuma ku tevedzera ne idzi Mitemo ye Basa ne zvese inoshanda yenzvimbo mitemo.",
          "Iwe inofanira kuva pa shoma kwazvo 13 makore ekuzvarwa (kana re shoma kwazvo yedhijitari mvumo zera mu yako nzvimbo) kana shandisa a inotarisirwa Vana Mbiri inotungamirirwa ne a mubereki kana muchengeti."
        ]
      },
      "user-content": {
        "heading": "2. Mugadziri Zvirimo & Intellectual Property",
        "paragraphs": [
          "Vagadziri chengeta muridzi ye yekutanga anime mifananidzo inofamba, mabutiro, mavlog, mazwi, ne makomendi ivo isa ku KuroTube.",
          "Iwe grant KuroTube a non-yakakosha rezenisi ku host, transcode, caption, watermark (apo yakabatidzwa ne imi), ne distribute yako yakaburitswa mavhidhiyo mhiri feeds ne embeds.",
          "Ita kwete isa unauthorized copyrighted episodes, software yakaipa, kana misleading metadata."
        ]
      },
      "virtual-coins": {
        "heading": "3. Chaiyo KuroCoins & Mibairo",
        "paragraphs": [
          "KuroCoins ne Ona-Nguva Exp ndi 100% chaiyo mapoinzi zvawakawana nemukati nharaunda participation ne ona activity. Ivo carry zero yechokwadi-money monetary value ne haigoni iva bought, sold, transferred externally, kana redeemed ye mari."
        ]
      },
      "conduct": {
        "heading": "4. Anti-Kushungurudza & Kutonga",
        "paragraphs": [
          "Accounts violating yedu Nharaunda Nhungamiro kana bypassing recipient Anti-Kushungurudza preferences anogona face zvirimo removal, komendi kuganhurira, temporary suspension, kana permanent rambidza, subject ku yedu mu-app Kukwidza process."
        ]
      },
      "contact": {
        "heading": "5. Zviri pamutemo & Tsigiro Bata",
        "paragraphs": [
          "Ye mitemo inquiries kana notices, contact support@kurotube.app kana submit a mu-app mhan'ara nemukati Magadzirirwo -> Rubatsiro ne Mutemo -> Tumira Mhinduro."
        ]
      }
    }
  },
  "privacy": {
    "title": "Mutemo Wechakavanzika weKuroTube",
    "subtitle": "Inooneka kuratidza ye sei KuroTube mibato akaundi mbiri, zvaunoda, yenzvimbo kuchengetera, ne kuchengetedza data.",
    "sections": {
      "data-collected": {
        "heading": "1. Ruzivo Iwe Provide & Yenzvimbo-Yekutanga Kuchengetera",
        "paragraphs": [
          "KuroTube stores yako akaundi mbiri (nickname, mufananidzo wembiri, murume/mukadzi, zuva ye birth, nhoroondo, UID), magadzirirwo mhiri zvese 12 core zvikamu ne Yepamusoro matebhu, ona nhoroondo, rondedzero, ne pasina indaneti kudhawunirodha locally pa yako mudziyo uchishandisa IndexedDB ne localStorage.",
          "Mudziyo-bound magadzirirwo (SD card selection ne yenzvimbo kuchengetera kwenguva cleanup timestamps) remain zvakasimba pa iyi mudziyo ne kwete overwrite imwe midziyo."
        ]
      },
      "privacy-controls": {
        "heading": "2. Iwer Chakavanzika & Safety Zvidzoreso",
        "paragraphs": [
          "Iwe kudzora visibility ye subscriptions, yakafarirwa mavhidhiyo, ne rondedzero, Incognito browsing modhi, Nhoroondo Otomatiki-Dzima windows (7/30/90 mazuva), Yakavanzika Vault Pin locking, DM smart filters, izwi guru blocklists, ne Anti-Kushungurudza restrictions.",
          "Akaundi Kuchengetedza Zviziviso remain yakabatidzwa ne yepakutanga ne anogona zvakadaro yambiro imi panguva Usavhiringidze saka unauthorized activity ndi kwete yakavanzika."
        ]
      },
      "export-deletion": {
        "heading": "3. Data Export, Retention & Deletion",
        "paragraphs": [
          "Iwe anogona export a pedza JSON chengeta kopi kana Opml subscriptions faira chero nguva mu Magadzirirwo -> Yepamusoro -> Data Nekuchengetera, kana bvisa app kuchengetera kwenguva space pasina affecting pasina indaneti mavhidhiyo.",
          "Chakavanzika ne Data Protection mibvunzo anogona iva sent ku chakavanzika@kurotube.app."
        ]
      }
    }
  },
  "guidelines": {
    "title": "Nhungamiro Dzenharaunda dzeKuroTube",
    "subtitle": "Keeping KuroTube welcoming, chakavanzika-yakachengeteka, ne respectful ye anime mafani ne vagadziri.",
    "sections": {
      "respect": {
        "heading": "1. Iva Respectful & Zero Kushungurudza",
        "paragraphs": [
          "Kwete hate speech, doxxing, targeted kushungurudza, kana unwanted explicit DMs. Vagadziri anogona restrict makomendi, opinions, ne yakavanzika meseji ku Tevedzeraed accounts kana vhara abusive vashandisi."
        ]
      },
      "spoilers": {
        "heading": "2. Teki Anime & Manga Spoilers",
        "paragraphs": [
          "Nguva Dzese chinja re Spoiler teki pa makomendi, danmaku, kana nharaunda zvinyorwa containing zvitsva chikamu plot twists saka Spoiler Guard anogona protect fellow fans."
        ]
      },
      "safety-reporting": {
        "heading": "3. Reporting & Kukwidza",
        "paragraphs": [
          "Mhan'ara kutyora directly kubva chero vhidhiyo, komendi, kana hurukuro, kana contact safety@kurotube.app. Enforcement yambiro ne removals anogona iva appealed cleanly mukati Mugadziri Studio."
        ]
      }
    }
  }
};

export const chbZones = {
  "zones": {
    "anime": {
      "name": "Anime",
      "description": "Yemwaka anime nhevedzano, AMVs, sakuga kutsanangura, ne zvitsva chikamu ongororo.",
      "tagline": "Sakuga, AMV & Seasonal",
      "subCategories": {
        "seasonal-series": "Yemwaka Nhevedzano",
        "anime-mv": "Anime MV / AMV",
        "sakuga": "Sakuga & Analysis",
        "anime-recommendations": "Kurudziro"
      }
    },
    "animation": {
      "name": "Animesheni",
      "description": "Yekutanga 2D/3D animesheni, CGI, hunhu rigging, ne independent animator showcases.",
      "tagline": "2D, 3D CGI & Indie",
      "subCategories": {
        "animation-2d": "2D Animesheni",
        "animation-3d": "3D & CGI",
        "motion-graphics": "Kufamba Graphics",
        "indie-short": "Indie Mapfupi"
      }
    },
    "music": {
      "name": "Mumhanzi",
      "description": "J-Pop mabutiro, orchestral soundtracks, chill lo-fi, ye gitare guitar, ne yekutanga arrangements.",
      "tagline": "Ost, Lo-Fi & Mabutiro",
      "subCategories": {
        "cover-acoustic": "Butiro & Ye gitare",
        "ost-orchestra": "Ost & Orchestra",
        "lofi-chill": "Lo-Fi & Chill",
        "synth-electronic": "Synth & Electronic"
      }
    },
    "dance": {
      "name": "Kutamba",
      "description": "Idol kutamba mabutiro, yechivanhu Nusantara dances, ne yemazuva ano street freestyle.",
      "tagline": "Choreography & Stage",
      "subCategories": {
        "dance-cover": "Kutamba Butiro",
        "traditional-dance": "Yechivanhu Kutamba",
        "freestyle": "Freestyle & Street"
      }
    },
    "games": {
      "name": "Mitambo",
      "description": "Exciting gameplay, boss fight guides, lore deep-dives, ne esports highlights.",
      "tagline": "Esports, Lore & Tamba",
      "subCategories": {
        "walkthrough": "Gameplay & Walkthrough",
        "esports": "Esports",
        "game-reviews": "Reviews",
        "lore-secrets": "Lore & Secrets"
      }
    },
    "knowledge": {
      "name": "Ruzivo",
      "description": "Zvinozivikanwa sainzi, astronomy, yetsika nhoroondo, ChiJapani mutauro, ne logic.",
      "tagline": "Sainzi, Nhoroondo & Lang",
      "subCategories": {
        "science-space": "Sainzi & Space",
        "history-culture": "Nhoroondo & Culture",
        "language": "Mutauro Learning"
      }
    },
    "technology": {
      "name": "Tech",
      "description": "Webhu & Android coding, creative tutorials, gadget ongororo, ne practical AI.",
      "tagline": "Coding, Gadget & AI",
      "subCategories": {
        "coding-ai": "Coding & AI",
        "gadget-reviews": "Gadget Reviews",
        "uiux-creative": "Design & Creative"
      }
    },
    "lifestyle": {
      "name": "Mararamiro",
      "description": "Zuva nezuva mavlog, aesthetic desk setups, productivity routines, ne kufamba.",
      "tagline": "Vlog, Setup & Kufamba",
      "subCategories": {
        "daily-vlog": "Zuva nezuva Vlog",
        "productivity": "Productivity",
        "travel": "Kufamba"
      }
    },
    "food": {
      "name": "Chikafu",
      "description": "Kumbamade ramen recipes, street chikafu, ChiJapani desserts, ne matcha craft.",
      "tagline": "Ramen, Recipes & Cafe",
      "subCategories": {
        "home-recipes": "Kumba Recipes",
        "japanese-asian-food": "ChiJapani & Asian Chikafu",
        "cafe-drinks": "Cafe & Drinks"
      }
    },
    "animals": {
      "name": "Mhuka",
      "description": "Yakanaka cat nguva, gungwa & octopus aquariums, ne mhuka dzidzo.",
      "tagline": "Pets, Marine & Mhuka",
      "subCategories": {
        "cats-dogs": "Pets",
        "marine-life": "Marine Life",
        "wildlife-education": "Wildlife"
      }
    },
    "sports": {
      "name": "Mitambo",
      "description": "Fitness workouts, badminton, mangwanani runs, ne match analysis.",
      "tagline": "Arena, Racket & Fit",
      "subCategories": {
        "workout": "Workout",
        "badminton-football": "Badminton & Football"
      }
    },
    "film": {
      "name": "Firimu",
      "description": "Indie pfupi films, cinematography kutsanangura, ne cinema ruvara kuongorora.",
      "tagline": "Cinema, Studio & Indie",
      "subCategories": {
        "short-film": "Short Firimu",
        "cinematography": "Cinematography"
      }
    }
  },
  "homeCategoryChips": {
    "all": "Zvese",
    "anime": "Anime",
    "animation": "Animesheni",
    "music": "Mumhanzi",
    "games": "Mitambo",
    "knowledge": "Sainzi",
    "technology": "Tech",
    "food": "Chikafu",
    "film": "Firimu",
    "new_creators": "Itsva Vagadziri"
  }
};

export const chbSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "Akaundi Mbiri",
    "time-management": "Nguva Management",
    "notification": "Chiziviso",
    "message-settings": "Meseji Magadzirirwo",
    "other-settings": "Other Magadzirirwo",
    "quality": "Mhando",
    "playback": "Kutamba",
    "data-saving": "Data Saving",
    "downloads": "Kudhawunirodha",
    "livestream": "Livestream",
    "accessibility": "Accessibility",
    "help-and-policy": "Rubatsiro ne Mutemo"
  },
  "checklist": {
    "S01-01": {
      "label": "Mufananidzo",
      "description": "Isa, square-cheka, kana bvisa mbiri mufananidzo (max 5 MB JPG/PNG/WebP)."
    },
    "S01-02": {
      "label": "Zita Remadunhurirwa",
      "description": "2–24 mavara, yakasefa tsvina, 7-zuva nguva yekumirira pakati pe shanduko."
    },
    "S01-03": {
      "label": "Murume/Mukadzi",
      "description": "Sarudza Murume, Mukadzi, Isina-binary, kana Prefer kwete ku say."
    },
    "S01-04": {
      "label": "Zuva Rekuzvarwa",
      "description": "Inowanikwa zuva sarudzo; kwete yeramangwana dates; asks kusimbisa pa chinja."
    },
    "S01-05": {
      "label": "Siginicha Yega",
      "description": "Multiline nhoroondo kumusoro ku 120 mavara ne rarama counter."
    },
    "S01-06": {
      "label": "UID (Yakasiyana Identification)",
      "description": "Verenga-chete akaundi identifier ne imwe-dzvanya kopa bhatani."
    },
    "S01-07": {
      "label": "Qr Kodhi Mbiri",
      "description": "Pasina Indaneti-capable mbiri Qr kodhi ne chengetedza, govera, ne kopa chinongedzo."
    },
    "S02-01": {
      "label": "Nhamba Yemagirafu",
      "description": "Zuva nezuva, vhiki nevhiki, ne pamwedzi ona-nguva chati ne pa-chikamu paradzanisa ne inowanikwa data table."
    },
    "S02-02": {
      "label": "Yeuchidza ini apo it's nguva yekurara",
      "description": "Soft wind-pasi kurudziro panguva yako kurara hwindo ne 10-min snooze ne bvisa."
    },
    "S02-03": {
      "label": "Ndiyeuchidze kuzorora",
      "description": "Pauses inoshanda kutamba pa yakasarudzwa nguva (15–90 min) ne Tangazve kana Bvisa."
    },
    "S02-04": {
      "label": "Mapfupi Feed Limit",
      "description": "Inoratidza Tako mira kadhi apo zuva nezuva Mapfupi ona nguva reaches muganhu."
    },
    "S03-01": {
      "label": "Chinja Chikuru",
      "description": "Opens mudziyo OS kana bhurawuza chiziviso mvumo magadzirirwo."
    },
    "S03-02": {
      "label": "Usavhiringidze",
      "description": "Silences isina-yakakosha zviziviso apo keeping Akaundi Kuchengetedza yambiro inoshanda."
    },
    "S03-03": {
      "label": "Interaction Chiziviso [kuda, komendi, @]",
      "description": "Gamuchira zviziviso apo vashandisi kuda, komendi, kana @taura yako zvirimo."
    },
    "S03-04": {
      "label": "Pfupiso Yakarongwa",
      "description": "Pakeji zvinovandudzwa mu a yakarongwa chiziviso pfupiso."
    },
    "S03-05": {
      "label": "Kunyorera",
      "description": "Zivisa apo yakanyoreswa vagadziri isa itsva mavhidhiyo kana kutanga."
    },
    "S03-06": {
      "label": "Zviyeuchidzo Zvekuvandudzwa kweAnime/Mutambo",
      "description": "Zivisa apo tracked anime kana mutambo kuburitsa donhedza."
    },
    "S03-07": {
      "label": "Zviyeuchidzo Zvekuvandudzwa kweSeries",
      "description": "Zivisa pa itsva zvikamu kana seasons ye yakatevedzerwa nhevedzano."
    },
    "S03-08": {
      "label": "Zviyeuchidzo Zvekuvandudzwa Kwezvirimo Zvakatsvakwa",
      "description": "Yambiro ye zvasachengetedzwa tsvaga misoro ne itsva inoenderana kukwidza."
    },
    "S03-09": {
      "label": "Zvimwe Zviyeuchidzo Zvekunyorera/Zvakarongwa",
      "description": "Additional zviyeuchidzo kubva yakatevedzerwa zviteshi ne kutanga."
    },
    "S03-10": {
      "label": "Mavhidhiyo Anokurudzirwa",
      "description": "Yakasarudzwa vhidhiyo kurudziro inoenderana yako interests."
    },
    "S03-11": {
      "label": "Nzira Dzinokurudzirwa Dzekugadzira",
      "description": "Mugadziri inspiration, zviri kuitika templates, ne remix challenges."
    },
    "S03-12": {
      "label": "Chiitiko PaMigero Yangu",
      "description": "Subscriber milestones, nharaunda engagement, ne migero kutaura."
    },
    "S03-13": {
      "label": "Chiitiko PaMakomendi Angu",
      "description": "Mhinduro, mugadziri hearts, ne kufarira pa makomendi imi posted."
    },
    "S03-14": {
      "label": "Zvirimo Zvekusimudzira Nezvipo",
      "description": "Opt-mu chete announcements ye yemwaka zviitiko ne zvasarudzwa campaigns."
    },
    "S03-15": {
      "label": "Kutaurwa",
      "description": "Zivisa apo imwe mugadziri kana mushandisi @kutaura yako mubato."
    },
    "S03-16": {
      "label": "Kuvandudzwa Kwechigadzirwa",
      "description": "Chinhu kuburitsa, improvements, ne puratifomu announcements."
    },
    "S03-17": {
      "label": "Ona PaTV",
      "description": "Zviziviso apo casting kana pairing ne Akangwara TV midziyo."
    },
    "S03-18": {
      "label": "Dzima Manzwi Nekudedera",
      "description": "Ratidza silent zviziviso pasina chiziviso chimes kana haptic vibration."
    },
    "S03-19": {
      "label": "Zviri Kuridza Izvozvi",
      "description": "Ratidza persistent midhiya kudzora chiziviso panguva kumashure kutamba."
    },
    "S03-20": {
      "label": "Vamwe Vanoshandisazve Zvirimo Zvangu",
      "description": "Zivisa apo vaoni gadzira ma clip, maitiro, kana duets kubva yako mavhidhiyo."
    },
    "S03-21": {
      "label": "Isa Basa Zviziviso",
      "description": "Yambiro ye isa completion, encoding readiness, ne preflight QA mhedzisiro."
    },
    "S03-22": {
      "label": "Value-Added Basa Zviziviso",
      "description": "Mugadziri mabheji, yemwaka basa mibairo, ne chaiyo mari zvinovandudzwa."
    },
    "S03-23": {
      "label": "Chiziviso Chekuchengetedza Akaundi",
      "description": "Yakakosha yambiro ye itsva mudziyo logins, pasiwedhi/Pin shanduko, ne MFA."
    },
    "S03-24": {
      "label": "Chiyeuchidzo Chebhena Repamusoro MuApp",
      "description": "Kuratidza isina-kuvhara pamusoro chiziviso banners apo kuongorora mukati KuroTube."
    },
    "S04-01": {
      "label": "Chiziviso",
      "description": "Batidza kana nyararidza inouya zvakananga meseji ne hurukuro kamuri zviziviso."
    },
    "S04-02": {
      "label": "Sefa Yakangwara Yemameseji Akananga",
      "description": "Oga sefa spam, inofungidzirwa zvinongedzo, ne unknown sender bursts."
    },
    "S04-03": {
      "label": "Tonga Mazwi Akavharwa EDefault Emameseji",
      "description": "Wedzera, chinja, bvisa, kana gadzirisa patsva mazwi akakosha iyo oga vanza inoenderana meseji."
    },
    "S04-04": {
      "label": "Replies & @",
      "description": "Sarudza ani anogona zivisa kana svika imi nemukati mhinduro ne @kutaura."
    },
    "S04-05": {
      "label": "Kuda",
      "description": "Sarudza whose kufarira trigger zviziviso pa yako mavhidhiyo ne makomendi."
    },
    "S04-06": {
      "label": "Itsva Tevedzeraers",
      "description": "Zvitsva Chiziviso, Kwete, kana Yeuchidza Ini pfupiso ye itsva vatevedzeri."
    },
    "S04-07": {
      "label": "Dzikisa Mameseji Evashandisi Vakataurwa",
      "description": "Collapse yakawanda-taura thread meseji mu diki expandable kutarisa kare."
    },
    "S04-08": {
      "label": "Kutonga Rondedzero Yakavharwa",
      "description": "Ona ne vhura yakavharwa vashandisi; synced zvakananga ne Chakavanzika yakavharwa vashandisi."
    },
    "S04-09": {
      "label": "Chiziviso Chekurwisa Kushungurudza",
      "description": "Separately ganhurira ani anogona posita makomendi, opinions, kana tumira yakavanzika meseji."
    },
    "S05-01": {
      "label": "Bvisa Nzvimbo Yekuchengetera",
      "description": "Reclaim cached mifananidzo midiki ne temp data pasina deleting kudhawunirodha kana akaundi."
    },
    "S05-02": {
      "label": "Mufananidzo Chiratidzo chemvura Magadzirirwo",
      "description": "Sarudza Yakadzimwa, Pakati ye Mufananidzo, kana Chakarurama Pasi ye exported/yakagoverwa mifananidzo."
    },
    "S05-03": {
      "label": "Gadzirira Otomatiki Mapaketi Ekuisa PaWi-Fi",
      "description": "Pre-danho app shell zvinovandudzwa chete apo yakabatana ku unmetered Wi-Fi."
    },
    "S05-04": {
      "label": "Kusvetuka Otomatiki KweClipboard",
      "description": "Offer a explicit bhena kurudziro apo imi namatira/tarisa ne a KuroTube chinongedzo."
    },
    "S05-05": {
      "label": "Kugovera Nekukurumidza Kwescreenshot",
      "description": "Nekukurumidza govera bhatani mushure mutambi furemu tora (respects Dura/Yakavanzika mitemo)."
    },
    "S05-06": {
      "label": "Chenguva",
      "description": "Otomatiki-mira kutamba mushure Yakadzimwa, 15, 30, 60, 120 min, kana Yakagadzirwa nguva."
    },
    "S06-01": {
      "label": "Mhando Yevhidhiyo PaManetiweki Efoni",
      "description": "Otomatiki (Zvinokurudzirwa), Pamusoro Mufananidzo Mhando, kana Data Chengetedzo pa yefoni data."
    },
    "S06-02": {
      "label": "Mhando Yevhidhiyo PaWi-Fi",
      "description": "Submenu radio: Otomatiki (Zvinokurudzirwa), Pamusoro Mufananidzo Mhando, kana Data Chengetedzo."
    },
    "S06-03": {
      "label": "Mhando Yenzwi",
      "description": "Sarudza Pamusoro Mhando Yenzwi kana Zvakajairika inzwi tepfyenura zvaunoda."
    },
    "S07-01": {
      "label": "Tamba Vhidhiyo Inotevera Otomatiki",
      "description": "Oga advance ku re inotevera vhidhiyo kana chikamu apo kutamba inopera."
    },
    "S07-02": {
      "label": "Tinya Kaviri Kutsvaga",
      "description": "Tsvaga nguva kubva 5 ku 60 masekonzi (nhanho 5s), yakashandiswa ye kaviri-dzvanya ne museve makiyi."
    },
    "S07-03": {
      "label": "Kudza Kuti Ikwane Chidzitiro",
      "description": "Yepakutanga vhidhiyo divi modhi fills re chidzitiro pasina nhema letterbox mabhara."
    },
    "S07-04": {
      "label": "Mufananidzo-mu-Mufananidzo",
      "description": "Zveseow inoyangarara Mufananidzo-mu-Mufananidzo kutamba kupi inotsigirwa ne yako bhurawuza/mudziyo."
    },
    "S08-01": {
      "label": "Maitiro Ekuchengetedza Data",
      "description": "Nyanzvi chinja kushandisa data-conscious caps mhiri kutepfenyura ne kudhawunirodha."
    },
    "S08-02": {
      "label": "Deredza Mhando Yekudhawunirodha Yakangwara",
      "description": "Chivharo zvinokurudzirwa kumashure akangwara kudhawunirodha ku 360p."
    },
    "S08-03": {
      "label": "Deredza Mhando Yekudhawunirodha",
      "description": "Oga chivharo pasina indaneti kudhawunirodha ku 480p kana pasi."
    },
    "S08-04": {
      "label": "Dhawunirodha PaWi-Fi Kana Data Isina Muganhu Chete",
      "description": "Mira kudhawunirodha pa metered yefoni manetiweki kunze kwekunge explicitly overridden."
    },
    "S08-05": {
      "label": "Isa pamusoro Wi-Fi Chete",
      "description": "Mutsara mugadziri vhidhiyo kukwidza pa yefoni manetiweki kusvika Wi-Fi ndi iripo."
    },
    "S08-06": {
      "label": "Kutamba Kusina Inzwi Kana Zvekudya Zviri PaWi-Fi Chete",
      "description": "Dzima foni-data inofamba hover/inline kutarisa kare; rodha pa Wi-Fi chete."
    },
    "S08-07": {
      "label": "Sarudza Mhando Yevhidhiyo Yese",
      "description": "Kurudziro mhando choice pa yefoni kutamba instead ye uchishandisa yepakutanga otomatiki."
    },
    "S08-08": {
      "label": "Chiyeuchidzo Chekushandisa Data Yefoni",
      "description": "Zivisa apo pamusoro-bitrate kutepfenyura inoshandisa significant yefoni data."
    },
    "S08-09": {
      "label": "Deredza Mhando Yevhidhiyo",
      "description": "Chivharo kutamba bitrate/kujeka ine simbaally ku conserve bandwidth."
    },
    "S09-01": {
      "label": "Mhando Yekudhawunirodha",
      "description": "Yepakutanga pasina indaneti kujeka: 144p, 240p, 360p, 480p, 720p, 1080p, kana 1440p."
    },
    "S09-02": {
      "label": "Dhawunirodha PaWi-Fi Chete",
      "description": "Require Wi-Fi kubatana pamberi starting itsva vhidhiyo kudhawunirodha."
    },
    "S09-03": {
      "label": "Kudhawunirodha Kunokurudzirwa",
      "description": "Zveseow KuroTube ku suggest kana mutsara akangwara pasina indaneti picks pa Wi-Fi."
    },
    "S09-04": {
      "label": "Shandisa SD Kadhi",
      "description": "Chengetedza pasina indaneti mavhidhiyo ku removable SD kuchengetera apo iripo pa Android."
    },
    "S09-05": {
      "label": "Dzima Zvese Kudhawunirodha",
      "description": "Bvisa zvese pasina indaneti mavhidhiyo ne kusimbisa kurudziro showing kuverenga ne freed saizi."
    },
    "S09-06": {
      "label": "Nzvimbo Yekuchengetera Iripo",
      "description": "Yekuona bhara ye Yemukati Kuchengetera (ne SD Kadhi kana yazvino) uchishandisa yechokwadi kuchengetera quota."
    },
    "S10-01": {
      "label": "Bata Kuti Uongorore",
      "description": "Oga bata yakamakwa kana potentially isina kukodzera rarama hurukuro meseji."
    },
    "S10-02": {
      "label": "Pamusoro Fans (Bhodhi Revakuru)",
      "description": "Kuratidza Pamusoro Mafani bhodhi revakuru panguva rarama kutepfenyura ne migero kutanga."
    },
    "S10-03": {
      "label": "Nguva Yekuona XP",
      "description": "Wana ne award rarama ona-nguva Exp toward yemwaka mabheji."
    },
    "S10-04": {
      "label": "Mhemberero dzeSuperchat NeManamira",
      "description": "Ratidza celebratory mifananidzo inofamba ye chaiyo superchat zvinamira mu rarama hurukuro."
    },
    "S11-01": {
      "label": "Mutambi Wekuwanikwa",
      "description": "Chengeta mutambi zvidzoreso inooneka refu ne bvisa focusable svetuka/zvinyorwa zvidzoreso."
    },
    "S12-01": {
      "label": "Rubatsiro",
      "description": "Vhura Nzvimbo Yekubatsira Mibvunzo ne pakarepo tsvaga ne musoro guides."
    },
    "S12-02": {
      "label": "Mutemo Wechakavanzika weKuroTube",
      "description": "Verenga sei KuroTube protects yako akaundi, yenzvimbo data, ne chakavanzika zvidzoreso.",
      "submenuGroupLabel": "Nzvimbo Yeruzivo"
    },
    "S12-03": {
      "label": "Mitemo Yebasa yeKuroTube",
      "description": "Ongororo kushandisa mitemo, mugadziri muridzi, ne chaiyo mari nhungamiro.",
      "submenuGroupLabel": "Nzvimbo Yeruzivo"
    },
    "S12-04": {
      "label": "Tumira Mhinduro",
      "description": "Tumira bug reports kana mazano zvakananga ku re dura re data ye Mutariri ongororo.",
      "submenuGroupLabel": "Nzvimbo Yeruzivo"
    },
    "S12-05": {
      "label": "NezveKuroTube",
      "description": "App shanduro, vaka hash, vhura-kwakabva licenses, PWA isa, ne Nharaunda Nhungamiro.",
      "submenuGroupLabel": "Nzvimbo Yeruzivo"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "Akaundi",
      "description": "Sub-mbiri, yakabatana hunhu, ne kudzima mamiriro"
    },
    "adv-appearance": {
      "title": "Chitarisiko",
      "description": "Rima, Chiedza, AMOLED, Pamusoro Kusiyana, Dingindira Studio & kufamba"
    },
    "adv-language-region": {
      "title": "Mutauro",
      "description": "App mutauro ne AI post shanduro"
    },
    "adv-player": {
      "title": "Mutambi",
      "description": "Kumhanya, dzokorora, remappable keyboard shortcuts, ne zviito"
    },
    "adv-audio": {
      "title": "Inzwi",
      "description": "SFX, equalizer presets, inzwi normalization, ne inzwi tracks"
    },
    "adv-subtitles": {
      "title": "Mazwi",
      "description": "Zvinyorwa sizing, kumashure kusajeka, bilingual, SDH, AD & Pinda Mutauro"
    },
    "adv-danmaku": {
      "title": "Danmaku",
      "description": "Danmaku density, kusajeka, kumhanya, ne Chakavanzika Chengetedza chinongedzo"
    },
    "adv-background-playback": {
      "title": "Kutamba Kumashure",
      "description": "Inzwi-chete modhi ne kumashure tamba zvidzoreso"
    },
    "adv-data-storage": {
      "title": "Data Nekuchengetera",
      "description": "Nhoroondo otomatiki-dzima, kuchengetera kwenguva kubvisa, kuita danho, tuma kunze/import"
    },
    "adv-notifications": {
      "title": "Zviziviso",
      "description": "Yakanyarara maawa, timezone, frequency caps, ne Akangwara Pfupiso"
    },
    "adv-privacy": {
      "title": "Chakavanzika",
      "description": "Yakavanzika, Yakavanzika Dura, kunyoresa, kufarira, ne rondedzero yakavharwa"
    },
    "adv-security": {
      "title": "Kuchengetedza",
      "description": "Pasiwedhi, 2FA/TOTP, Passkeys, App Kiya Pin, inoshanda zvikamu & audit log"
    },
    "adv-parental-controls": {
      "title": "Kudzora Kwevabereki",
      "description": "Vana Modhi, vhiki nevhiki vana mhan'ara, ne Mapfupi/nguva Pin kiya"
    },
    "adv-about": {
      "title": "Nezve",
      "description": "Mitemo, Chakavanzika Mutemo, Nharaunda Nhungamiro, Mhinduro, Licenses"
    }
  },
  "validation": {
    "nicknameLength": "Zita Remadunhurirwa inofanira kuva 2 ku 24 mavara",
    "nicknameProhibited": "Zita Remadunhurirwa contains a reserved kana prohibited izwi",
    "payloadObject": "Magadzirirwo payload inofanira kuva a object",
    "invalidGender": "Isiri iyo murume/mukadzi selection",
    "futureDob": "Zuva ye birth haigoni iva mu re yeramangwana",
    "signatureMax": "Yako signature max kureba ndi 120 mavara",
    "invalidCertification": "Isiri iyo certification status",
    "breakIntervalRange": "Zorora nguva inofanira kuva pakati pe 5 ne 240 maminitsi",
    "shortsLimitRange": "Mapfupi muganhu inofanira kuva pakati pe 5 ne 360 maminitsi",
    "invalidRepliesAudience": "Isiri iyo Mhinduro & @ vateereri sarudzo",
    "invalidLikesAudience": "Isiri iyo Kuda vateereri sarudzo",
    "invalidFollowersOption": "Isiri iyo Itsva Tevedzeraers option",
    "invalidFieldAudience": "Isiri iyo {field} vateereri kukosha",
    "invalidBlocklistArray": "Isiri iyo blocklist mazwi akakosha array",
    "invalidWatermark": "Isiri iyo watermark kuiswa",
    "invalidDefaultImageQuality": "Isiri iyo yepakutanga mufananidzo mhando",
    "invalidTimerOption": "Isiri iyo timer option",
    "customTimerRange": "Yakagadzirwa nguva maminitsi inofanira kuva pakati pe 1 ne 600",
    "invalidSleepReminder": "Isiri iyo sleep chiyeuchidzo option",
    "invalidMobileQuality": "Isiri iyo foni netiweki mhando",
    "invalidWifiQuality": "Isiri iyo Wi-Fi mhando",
    "invalidAudioQuality": "Isiri iyo inzwi mhando",
    "doubleTapRange": "Kaviri-dzvanya tsvaga inofanira kuva 5 ku 60 masekonzi (nhanho 5)",
    "invalidSingleColAutoplay": "Isiri iyo single-column kutamba otomatiki option",
    "invalidHomepageAutoplay": "Isiri iyo homepage kutamba otomatiki option",
    "invalidPipSize": "Isiri iyo Pip saizi sarudzo",
    "invalidAudioDynamic": "Isiri iyo inzwi ine simba modhi",
    "invalidColorFilter": "Isiri iyo ruvara sefa modhi",
    "invalidDownloadRes": "Isiri iyo dhawunirodha kujeka",
    "invalidHideControlsDelay": "Isiri iyo vanza mutambi zvidzoreso kunonoka",
    "invalidThemeMode": "Isiri iyo dingindira modhi",
    "invalidMotionMode": "Isiri iyo kufamba modhi",
    "invalidLanguage": "Isiri iyo mutauro selection",
    "invalidAiTranslation": "Isiri iyo AI shanduro setting",
    "fontScaleRange": "Mavara chiyero inofanira kuva pakati pe 85% ne 200%",
    "unknownGroup": "Unknown magadzirirwo boka: {groupId}"
  }
};

export const chbHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-account-1": {
    "title": "Sei ku Nyoresa a Itsva Akaundi ne Simbisa pa KuroTube",
    "summary": "KuroTube offers inochinja onboarding ye itsva vaoni. Iwe anogona nyoresa a ye pamutemo akaundi uchishandisa yakasimbiswa Google pinda-mu integration kana ongorora zvirimo pakarepo nemukati Muenzi Modhi pasina registering kumusoro front.",
    "prerequisites": "A inoshanda indaneti kubatana ne a inoshanda Google akaundi kana imi da ku wiriranisa data mhiri midziyo.",
    "notes": "For Muenzi Mode users, zvese data is stored locally on your mudziyo. Iwe can link an official Google akaundi anytime in Akaundi Magadzirirwo without losing local ona nhoroondo.",
    "steps": [
      {
        "title": "Vhura re Mushandisi Kufamba Menyu",
        "description": "Pa re KuroTube kumba peji, dzvanya re Mushandisi Mbiri chiratidzo mu re pamusoro-chakarurama kona kana svaira kubva re kuruboshwe mucheto ku vhura re kufamba dhirowa.",
        "keywords": [
          "Mushandisi Mbiri",
          "Drawer Menyu",
          "KuroTube"
        ]
      },
      {
        "title": "Sarudza Iwer Kusimbisa Nzira",
        "description": "Dzvanya Pinda ne Google ye otomatiki wiriranisa nemukati Google Chitupa Manager, kana dzvanya Ongorora as Muenzi kana imi da ku tanga kuona mavhidhiyo pakarepo pasina credentials.",
        "keywords": [
          "Pinda ne Google",
          "Chitupa Manager",
          "Muenzi Modhi"
        ]
      },
      {
        "title": "Simbisa Mvumo ne Akaundi Authorization",
        "description": "Tevedzera re Imwe-Dzvanya Pinda authorization kurudziro. Kamwe kusimbisa completes, yako mbiri becomes inoshanda ne kupinda ku nhoroondo ne rondedzero.",
        "keywords": [
          "One-Tap Pinda",
          "Akaundi Authorization",
          "Mushandisi Mbiri"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "Gwara ku Kuvandudza Kuratidza Zita, Mushandisi Mubato, ne Migero Mufananidzo Mufananidzo",
    "summary": "Yese mugadziri ne anime fani pa KuroTube anogona gadzirisa yavo migero hunhu ku vaka a distinct ne recognizable presence mu re nharaunda.",
    "prerequisites": "Yakasainwa-mu mushandisi akaundi ne a 1:1 JPG, PNG, kana WebP mufananidzo ye re mufananidzo wembiri.",
    "notes": "Migero handle shanduko are limited ku twice every 14 days ku keep your migero links consistent.",
    "steps": [
      {
        "title": "Vhura Iwer Migero Peji",
        "description": "Dzvanya re Mbiri tebhu mu re pasi kufamba bhara, ipapo sarudza Iwer Migero.",
        "keywords": [
          "Mbiri",
          "Iwer Migero",
          "Identity"
        ]
      },
      {
        "title": "Vhura re Identity Kugadzirisa Form",
        "description": "Dzvanya Gadzirisa Mbiri pasi yako migero zita kadhi ku vhura re mbiri mupepeti.",
        "keywords": [
          "Gadzirisa Mbiri",
          "Form"
        ]
      },
      {
        "title": "Vandudza Tsananguro ne Isa a Itsva Mufananidzo",
        "description": "Pinda a itsva Kuratidza Zita ne yakasiyana Migero Mubato (@zita remushandisi maumbirwo). Dzvanya re kamera chiratidzo pa yako mbiri mufananidzo ku sarudza a itsva mufananidzo wembiri kubva yako mudziyo.",
        "keywords": [
          "Kuratidza Zita",
          "Migero Handle",
          "Mufananidzo"
        ]
      },
      {
        "title": "Chengetedza Iwer Changes",
        "description": "Ongororo yako nhoroondo zvinyorwa ne selected mufananidzo, ipapo dzvanya Chengetedza Changes. Zvinovandudzwa shandisa pakarepo mhiri KuroTube.",
        "keywords": [
          "Chengetedza Changes",
          "KuroTube Netiweki"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "Pasiwedhi Kudzorera Procedure ne Handling Locked Maakaundi",
    "summary": "Kana imi forget yako pasiwedhi kana yako akaundi ndi kwenguva locked ye safety, KuroTube inopa yakavharwa imeyili-zvichienderana self-basa kudzorera.",
    "prerequisites": "Kupinda ku re bhokisi retsamba ye re imeyili kero yakanyoreswa pa yako KuroTube akaundi.",
    "notes": "Kana imeyili yekudzorera isiri mubhokisi rako guru, tarisa mubhokisi retsamba dzisingadiwe kana retsamba dzekushambadza.",
    "steps": [
      {
        "title": "Vhura Akaundi Kudzorera",
        "description": "Pa re pinda-mu dialog, dzvanya re Kanganwa Pasiwedhi? chinongedzo pasi re yekupinda munda.",
        "keywords": [
          "Kanganwa Pasiwedhi?",
          "Akaundi Kudzorera"
        ]
      },
      {
        "title": "Tumira a Gadzirisa patsva Chinongedzo Chikumbiro",
        "description": "Pinda yako yakanyoreswa imeyili kero ne dzvanya Tumira Kudzorera Chinongedzo.",
        "keywords": [
          "Registered Imeyili",
          "Tumira Kudzorera Chinongedzo"
        ]
      },
      {
        "title": "Simbisa uchishandisa re Kuchengetedza Chinongedzo",
        "description": "Vhura yako imeyili app, wana re ye pamutemo meseji kubva Kuroteam Kuchengetedza, ne dzvanya re kusimbisa chinongedzo mukati yayo 15-miniti validity hwindo.",
        "keywords": [
          "Kuroteam Kuchengetedza",
          "Kusimbisa Chinongedzo",
          "15-Miniti Expiry"
        ]
      },
      {
        "title": "Gadzira a Ine simba Itsva Pasiwedhi",
        "description": "Sarudza a itsva pasiwedhi ne pa shoma kwazvo 8 mavara combining uppercase mavara, nhamba, ne yakakosha symbols.",
        "keywords": [
          "Ine simba Pasiwedhi",
          "8 Mavara",
          "Yakakosha Symbols"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "Managing Multiple Accounts ne Switching Mugadziri Migero Mbiris",
    "summary": "Vashandisi kutonga yakawanda anime zviteshi (sekuti as mumhanzi curation ne mitambo zviteshi) anogona chinja mbiri zvakanaka pasina repeatedly kusaina kunze ne dzokera mu.",
    "notes": "Chiziviso preferences are managed independently for each migero mbiri.",
    "steps": [
      {
        "title": "Vhura re Akaundi Switcher",
        "description": "Vhura re kufamba dhirowa, ipapo dzvanya re diki museve inotevera ku yako huru mbiri zita.",
        "keywords": [
          "Drawer",
          "Akaundi Switcher",
          "Huru Mbiri"
        ]
      },
      {
        "title": "Sarudza a Akaundi kana Wedzera a Itsva One",
        "description": "Dzvanya imwe zvasachengetedzwa migero mbiri kubva re rondedzero, kana dzvanya Wedzera Akaundi ku chinongedzo a additional akaundi.",
        "keywords": [
          "Wedzera Akaundi",
          "Migero Rondedzero"
        ]
      },
      {
        "title": "Simbisa Chikamu Chinja",
        "description": "KuroTube pakarepo loads re configuration, nhoroondo, ne mvumo ye re yakasarudzwa migero.",
        "keywords": [
          "Session Chinja",
          "Mvumo"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "Sei ku Simbisa a Itsva Imeyili Kero Mushure Kunyoresa",
    "summary": "Verifying yako imeyili rega imi dzorera yako akaundi, gamuchira kuchengetedza yambiro, ne vhura zvese isa ne komendi zvinhu pa KuroTube.",
    "notes": "Verification links remain valid for 24 hours ne can be resent from Akaundi Magadzirirwo.",
    "steps": [
      {
        "title": "Tarisa Iwer Yakanyoreswa Imeyili Bhokisi retsamba",
        "description": "Vhura re bhokisi retsamba ye yako yakanyoreswa imeyili ne tarisa ye re ye pamutemo KuroTube Imeyili Simbisaation meseji.",
        "keywords": [
          "Imeyili Kusimbisa",
          "Inbox"
        ]
      },
      {
        "title": "Dzvanya Simbisa kana Pinda re Kodhi",
        "description": "Dzvanya Simbisa Izvozvi mukati re imeyili kana pinda re 6-nhamba kusimbisa kodhi mu re app kusimbisa dialog.",
        "keywords": [
          "Simbisaation Kodhi",
          "Simbisa Izvozvi"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "Mitemo ye Choosing a Yakasiyana @zita remushandisi Mubato ne Yakagadzirwa Migero Chinongedzo",
    "summary": "Migero mibato let vaoni wana yako migero zvakananga ne a @ prefix ne give imi a chenesa yakagadzirwa pfupi Kero.",
    "notes": "Previously used handles are released after a 14-zuva nguva yekumirira period.",
    "steps": [
      {
        "title": "Vhura Mubato Magadzirirwo mu Gadzirisa Mbiri",
        "description": "Go ku Mbiri > Gadzirisa Mbiri ne locate re Migero Handle munda.",
        "keywords": [
          "Migero Handle",
          "Pfupi Kero"
        ]
      },
      {
        "title": "Shandisa Sisitimu-Zveseowed Mavara",
        "description": "Shandisa 3 ku 30 mavara ne lowercase mavara, nhamba, madoti, underscores, kana hyphens pasina spaces.",
        "keywords": [
          "Zveseowed Mavara",
          "Yakasiyana Zita remushandisi"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "Isaing ne Customizing Iwer Mugadziri Migero Musoro Bhena",
    "summary": "A migero bhena inopa yakafara yekuona branding pa re pamusoro ye yako migero peji mhiri phones ne mapiritsi.",
    "prerequisites": "Prepare a mufananidzo pa shoma kwazvo 2048x1152 pixels ne yakakosha zvinyorwa centered mu re yakachengeteka nzvimbo.",
    "steps": [
      {
        "title": "Vhura Manage Migero",
        "description": "Go ku Iwer Migero ne dzvanya Gadzirisa Mbiri kana re penzura chiratidzo pa re bhena nzvimbo.",
        "keywords": [
          "Migero Bhena",
          "Gadzirisa Mbiri"
        ]
      },
      {
        "title": "Sarudza ne Cheka re Bhena Mufananidzo",
        "description": "Sarudza a mufananidzo kubva yako galari, gadzirisa re cheka saka re pakati artwork fits foni viewports, ne dzvanya Chengetedza.",
        "keywords": [
          "Crop Bhena",
          "Yakachengeteka Area"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "Kuwedzera Nhoroondo Tsananguro, Kuburitsa Zvirongwa, ne Ye vanhu Midhiya Zvinongedzo",
    "summary": "Filling kunze re Nezve chikamu helps itsva vaoni nzwisisa yako anime zvirimo tarisa ne wana yako ye pamutemo nharaunda zvinongedzo.",
    "steps": [
      {
        "title": "Vhura re Nezve Munda mu Gadzirisa Mbiri",
        "description": "Go ku Mbiri > Gadzirisa Mbiri ne scroll ku Migero Tsananguro.",
        "keywords": [
          "Migero Nhoroondo",
          "Nezve Migero"
        ]
      },
      {
        "title": "Wedzera Ye pamutemo Zvinongedzo ne Chengetedza",
        "description": "Nyora yako migero pfupiso ne wedzera kumusoro ku 5 yakasimbiswa yekunze zvinongedzo sekuti as X, Discord, kana yako mugadziri saiti.",
        "keywords": [
          "Ye vanhu Zvinongedzo",
          "Release Schedule"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "Kukodzera ne Kushandisa ye re Migero Yakasimbiswa Bheji",
    "summary": "Re yakasimbiswa checkmark confirms re authenticity ye ye pamutemo studios, VTubers, anisong musicians, kana zvinozivikanwa vagadziri pa KuroTube.",
    "prerequisites": "Pa shoma kwazvo 10,000 inoshanda vatevedzeri, a pedza mbiri, ne consistent yekutanga kukwidza.",
    "steps": [
      {
        "title": "Tarisa Kukodzera mu Mugadziri Studio",
        "description": "Vhura Mbiri > Mugadziri Studio > Kusimbisa Mamiriro ku tarisa otomatiki kukodzera criteria.",
        "keywords": [
          "Yakasimbiswa Bheji",
          "Kusimbisa Status"
        ]
      },
      {
        "title": "Tumira re Authenticity Ongororo Fomu",
        "description": "Namatira mhando hunhu proof kana ye pamutemo portfolio zvinongedzo, ne mirira 5–7 bhizinesi mazuva ye Kuroteam ongororo.",
        "keywords": [
          "Authenticity Ongororo",
          "Kuroteam"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "Chinhu Misiyano Pakati Muenzi Modhi ne Yakanyoreswa Maakaundi",
    "summary": "Nzwisisa re misiyano pakati pe kuongorora as a Muenzi ne kusaina mu ne a ye pamutemo akaundi saka imi anogona sarudza chii suits yako needs.",
    "steps": [
      {
        "title": "Tarisa Muenzi Modhi Capabilities",
        "description": "Mu Muenzi Modhi, imi anogona freely ona 60Fps mavhidhiyo, tsvaga zvirimo, ne chengeta yenzvimbo nhoroondo pa imwe mudziyo.",
        "keywords": [
          "Muenzi Modhi",
          "Yenzvimbo Nhoroondo"
        ]
      },
      {
        "title": "Vhura Zvese Zvinhu ne Kusaina Mu",
        "description": "Pinda ku nyoresa ku zviteshi, posita Danmaku, shandisa KuroCoin, ne wiriranisa rondedzero ku re cloud.",
        "keywords": [
          "Ye pamutemo Akaundi",
          "Cloud Sync"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "Migrating Muenzi Modhi Nhoroondo ne Zvakachengetedzwa Rondedzero ku a Itsva Akaundi",
    "summary": "Apo imi upgrade kubva Muenzi Modhi ku a ye pamutemo akaundi, yako zvitsva yenzvimbo ona nhoroondo ne zvasachengetedzwa rondedzero merge zvakachena.",
    "steps": [
      {
        "title": "Pinda kubva a Inoshanda Muenzi Chikamu",
        "description": "Vhura re Dhirowa kana Mbiri apo mu a Muenzi chikamu, ipapo dzvanya Pinda kana Nyoresa.",
        "keywords": [
          "Data Migration",
          "Muenzi Session"
        ]
      },
      {
        "title": "Approve Merging Yenzvimbo Data",
        "description": "Apo prompted, sarudza Merge Yenzvimbo Nhoroondo ku tumira Ona Gare Gare ne mudziyo nhoroondo ku yako akaundi.",
        "keywords": [
          "Merge Nhoroondo",
          "Ona Gare Gare"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "Kuchinja App Chitarisiko Mutauro Pakati ChiIndonesian ne Chirungu",
    "summary": "KuroTube inotsigira pakarepo rarama mutauro kuchinja mhiri re chitarisiko pasina restarting re app.",
    "steps": [
      {
        "title": "Vhura Kuratidza Magadzirirwo",
        "description": "Vhura Magadzirirwo kubva re divi kana mbiri menyu, ipapo sarudza Kuratidza & App.",
        "keywords": [
          "Mutauro Magadzirirwo",
          "Kuratidza & App"
        ]
      },
      {
        "title": "Sarudza Iwer Preferred Mutauro",
        "description": "Sarudza Chirungu kana Bahasa Indonesia mu re mutauro sarudzo. Zvese kufamba mavara ne menus vandudza pakarepo.",
        "keywords": [
          "Bahasa Indonesia",
          "Chirungu"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "Sei ku Chikumbiro Permanent Akaundi Kudzima ne re 14-Zuva Grace Nguva",
    "summary": "Vashandisi anogona permanently dzima yavo akaundi ne yako data ne a 14-zuva grace nguva protecting kupikisa accidental kudzima.",
    "notes": "During re 14-zuva grace period, you can kanzura deletion anytime by signing dzokera in.",
    "steps": [
      {
        "title": "Kupinda Kudzima Options mu Magadzirirwo",
        "description": "Go ku Magadzirirwo > Akaundi & Kuchengetedza ne skrola ku re Danger Nzvimbo pa re pasi.",
        "keywords": [
          "Dzima Akaundi",
          "Danger Zone"
        ]
      },
      {
        "title": "Simbisa Deletion Schedule",
        "description": "Dzvanya Chikumbiro Akaundi Kudzima ne pedza kusimbisa. Re akaundi enters a 14-zuva bata pamberi permanent kubvisa.",
        "keywords": [
          "14-Zuva Grace Period",
          "Permanent Deletion"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "Kanzuraing a Akaundi Kudzima Chikumbiro Pamberi re Deadline",
    "summary": "Kana imi chinja yako mind mushure scheduling akaundi closure, imi anogona dzorera yako akaundi mu imwe dzvanya.",
    "steps": [
      {
        "title": "Pinda Dzokera Mu re Yakarongwa Akaundi",
        "description": "Pinda uchishandisa yako imeyili ne pasiwedhi pamberi re yakarongwa kudzima zuva.",
        "keywords": [
          "Kanzura Akaundi Deletion",
          "Reactivation"
        ]
      },
      {
        "title": "Tap Kanzura Deletion",
        "description": "Vhura Magadzirirwo > Akaundi & Kuchengetedza ne dzvanya Kanzura Akaundi Kudzima ku dzorera zvese masevhisi.",
        "keywords": [
          "Akaundi Kudzorera",
          "Reactivation"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "Downloading a Kopa ye Iwer Yako Data ne Chiitiko Chengeta",
    "summary": "Data tuma kunze rega imi dzokera kumusoro ona nhoroondo, makomendi, ne vhidhiyo data mu JSON kana Csv maumbirwo.",
    "steps": [
      {
        "title": "Vhura Chakavanzika & Data Magadzirirwo",
        "description": "Famba ku Magadzirirwo > Chakavanzika & Data ne sarudza Tuma kunze Yangu Data.",
        "keywords": [
          "Export Data",
          "Yako Chengeta"
        ]
      },
      {
        "title": "Sarudza Zvikamu ne Dhawunirodha Faira",
        "description": "Tarisa re data zvikamu ku sanganisira ne dzvanya Gadzira Chengeta. A dhawunirodha chinongedzo ndi yakatumirwa ku yako yakasimbiswa imeyili.",
        "keywords": [
          "JSON",
          "Csv",
          "Dhawunirodha Chengeta"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "Linking ne Changing re Huru Imeyili Kero pa KuroTube",
    "summary": "Kuvandudza yako huru imeyili ensures kuchengetedza yambiro ne zviziviso chengeta arriving kana yako yekare bhokisi retsamba ndi retired.",
    "steps": [
      {
        "title": "Go ku Akaundi & Kuchengetedza Magadzirirwo",
        "description": "Vhura Magadzirirwo ne sarudza Yakanyoreswa Imeyili pa re pamusoro ye re Akaundi & Kuchengetedza tebhu.",
        "keywords": [
          "Chinja Imeyili",
          "Huru Imeyili"
        ]
      },
      {
        "title": "Simbisa Muridzi ye Yekare ne Itsva Maimeyili",
        "description": "Simbisa nemukati re Otp yakatumirwa ku yako yekare imeyili, ipapo dzvanya re activation chinongedzo mu yako itsva bhokisi retsamba.",
        "keywords": [
          "Simbisa Itsva Imeyili",
          "OTP"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "Managing Mbiri PaIndaneti Status ne Nharaunda Availability",
    "summary": "Iwe anogona kudzora kana re girini paindaneti indicator doti pa yako mufananidzo wembiri ndi inooneka ku vagadziri ne shamwari.",
    "steps": [
      {
        "title": "Vhura Mbiri Chakavanzika Magadzirirwo",
        "description": "Go ku Mbiri > Magadzirirwo > Chakavanzika & Data.",
        "keywords": [
          "PaIndaneti Status",
          "Mbiri Chakavanzika"
        ]
      },
      {
        "title": "Chinja Presence Indicator Pa kana Dzima",
        "description": "Chinja Ratidza PaIndaneti Mamiriro pa kana dzima zvichienderana pa yako chakavanzika zvaunoda.",
        "keywords": [
          "Girini Dot",
          "Chakavanzika"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "Syncing Mbiri ne Zvaunoda Mhiri Foni ne Taphureti",
    "summary": "Mazita Ekutamba, kutamba kufambira mberi, ne kuratidza zvaunoda oga wiriranisa apo imi Pinda pa imwe mudziyo.",
    "steps": [
      {
        "title": "Shandisa re Zvakafanana Google kana Imeyili Akaundi",
        "description": "Simbisa zvose midziyo ndi yakasainwa mu re identical KuroTube akaundi ID.",
        "keywords": [
          "Sync",
          "Multi-Mudziyo"
        ]
      },
      {
        "title": "Dhonza Pasi ku Vandudza Data",
        "description": "Dhonza pasi ku vandudza pa Mbiri kana Kumba ku pakarepo rodha yako zvitsva ona kufambira mberi.",
        "keywords": [
          "Pull ku Vandudza",
          "Ona Progress"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "Changing Iwer Akaundi Pasiwedhi Periodically mu Kuchengetedza Magadzirirwo",
    "summary": "Kuvandudza yako pasiwedhi regularly helps chengetedza mugadziri maakaundi kupikisa chitupa leaks pa yechitatu-bato masevhisi.",
    "steps": [
      {
        "title": "Vhura re Chinja Pasiwedhi Fomu",
        "description": "Go ku Magadzirirwo > Akaundi & Kuchengetedza ne wana re Chinja Pasiwedhi pani.",
        "keywords": [
          "Chinja Pasiwedhi",
          "Akaundi Kuchengetedza"
        ]
      },
      {
        "title": "Pinda Yazvino ne Itsva Passwords",
        "description": "Pinda yako yazvino pasiwedhi, mhando a itsva pasiwedhi ye pa shoma kwazvo 8 mavara ne simbisa it, ipapo dzvanya Chengetedza.",
        "keywords": [
          "Yazvino Pasiwedhi",
          "Itsva Pasiwedhi"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "Kugadzirisa Pachena Mbiri Makadhi pa Iwer Migero Peji",
    "summary": "Iwer pachena mbiri kadhi inoratidza mtevedzeri kuverenga, zvese mavhidhiyo, ne a pfupi pfupiso inooneka ku vashanyi.",
    "steps": [
      {
        "title": "Preview Iwer Pachena Migero",
        "description": "Vhura Mbiri ne dzvanya Ona Migero ku ongorora sei vashanyi ona yako migero.",
        "keywords": [
          "Ona Migero",
          "Mbiri Card"
        ]
      },
      {
        "title": "Gadzirisa Marongero ne Kuoneka",
        "description": "Shandisa chakavanzika toggles ku decide kana yako kunyoresa rondedzero ne yakafarirwa mavhidhiyo oneka pa pachena matebhu.",
        "keywords": [
          "Pachena Matebhu",
          "Visibility"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "Kuwedzera a Chengeta kopi Foni Nhamba ye Chimbichimbi Kudzorera",
    "summary": "A inoshanda foni foni nhamba serves as a nekukurumidza fallback kana imi rasa kupinda ku yako huru imeyili bhokisi retsamba.",
    "steps": [
      {
        "title": "Vhura Akaundi Kuchengetedza Magadzirirwo",
        "description": "Famba ku Magadzirirwo > Akaundi & Kuchengetedza ne sarudza Kudzorera Foni.",
        "keywords": [
          "Foni Nhamba",
          "Emergency Kudzorera"
        ]
      },
      {
        "title": "Simbisa re 6-Nhamba Sms Kodhi",
        "description": "Pinda yako foni nhamba ne nyika kodhi (e.g. +62) ne tumira re 6-nhamba Sms kodhi.",
        "keywords": [
          "Sms Kodhi",
          "Nyika Kodhi"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "Handling Temporary Akaundi Suspension Notices",
    "summary": "Nzwisisa yenguva suspension reasons ne sei ku tumira a ye pamutemo kukwidza kana a kuganhurira yaive triggered mistakenly.",
    "steps": [
      {
        "title": "Verenga re Chiziviso Chikonzero",
        "description": "Ongororo re kuganhurira tsananguro yakatumirwa ku yako yakanyoreswa imeyili kana displayed mu re pinda-mu bhena.",
        "keywords": [
          "Akaundi Yakamiswa",
          "Mutemo Kutyora"
        ]
      },
      {
        "title": "Tumira a Kukwidza nemukati Tsigiro Fomu",
        "description": "Dzvanya Tumira Kukwidza ne clearly explain re context saka vatariri anogona ongororo yako akaundi mamiriro.",
        "keywords": [
          "Submit Kukwidza",
          "Moderators"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "Gadziriro Nguva Nzvimbo Zvaunoda ne Kutanga Zuva Maumbirwo",
    "summary": "Nguva nzvimbo magadzirirwo simbisa anime Kutanga countdowns ne itsva chikamu kuburitsa zvirongwa reflect yako yenzvimbo nguva accurately.",
    "steps": [
      {
        "title": "Vhura Kuratidza & App Magadzirirwo",
        "description": "Go ku Magadzirirwo > Kuratidza & App ne locate Nguva Zone.",
        "keywords": [
          "Nguva Zone",
          "Yenzvimbo Nguva"
        ]
      },
      {
        "title": "Batidza Otomatiki Mudziyo Detection",
        "description": "Sarudza Tevedzera Sisitimu Nguva Nzvimbo kana nemaoko sarudza a nzvimbo sekuti as Asia/Jakarta (Gmt+7).",
        "keywords": [
          "GMT+7",
          "Kutanga Schedule"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "Kutonga Bhizinesi, VTuber Agency, ne Mumhanzi Chitaridzo Mhando Maakaundi",
    "summary": "Mhando maakaundi bvumidza yakawanda managers ku operate a ye pamutemo migero pasina kugovera re huru muridzi pasiwedhi.",
    "steps": [
      {
        "title": "Convert ku a Mhando Migero mu Studio",
        "description": "Vhura Mugadziri Studio > Migero Magadzirirwo > Timu Mvumo.",
        "keywords": [
          "Brand Akaundi",
          "VTuber Agency"
        ]
      },
      {
        "title": "Invite Trusted Managers kana Editors",
        "description": "Pinda timu nhengo maimeyili ne pa ivo roles as Manager, Mupepeti, kana Kuongorora Muoni.",
        "keywords": [
          "Timu Roles",
          "Migero Editor"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "Kugadzirisa matambudziko Google Kupinda nekudzvanya kumwe kutadza pa Android",
    "summary": "Kana re Google pinda-mu kurudziro inokundikana ku oneka kana rodha yako akaundi, tevedzera idzi Chitupa Manager Kugadzirisa matambudziko matanho.",
    "steps": [
      {
        "title": "Simbisa Google Tamba Masevhisi Ndi Yakaiswa ne Inoshanda",
        "description": "Tarisa ye Google Tamba Masevhisi zvinovandudzwa pa yako Android mudziyo ne simbisa pa shoma kwazvo imwe Google akaundi ndi yakasainwa mu.",
        "keywords": [
          "Google Tamba Masevhisi",
          "One-Tap"
        ]
      },
      {
        "title": "Shandisa Alternative Imeyili Pinda-Mu",
        "description": "Kana issues persist pa isina-GMS midziyo, shandisa Pinda ne Imeyili & Pasiwedhi pa re pinda chidzitiro.",
        "keywords": [
          "Alternative Pinda",
          "Imeyili Pasiwedhi"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "Kusaina Kunze Zvakachengeteka pa Goverad Midziyo",
    "summary": "Nguva Dzese Budza mushure uchishandisa a borrowed foni kana taphureti saka yako ona nhoroondo ne KuroCoin mari yauinayo sara yakachengetedzwa.",
    "steps": [
      {
        "title": "Vhura re Akaundi Menyu mu re Pamusoro-Chakarurama Kona",
        "description": "Dzvanya yako mbiri mufananidzo wembiri mu re musoro kana vhura re Mbiri tebhu mu re pasi kufamba bhara.",
        "keywords": [
          "Buda",
          "Goverad Mudziyo"
        ]
      },
      {
        "title": "Sarudza Buda ne Bvisa Chikamu Kuchengetera kwenguva",
        "description": "Dzvanya Buda. Re app clears yako inoshanda chikamu token ne zvakachengeteka returns ku Muenzi Modhi.",
        "keywords": [
          "Buda",
          "Session Token"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "Gwara ku Kuona 60Fps Yepamusoro HD Anime ne Kujeka Magadzirirwo",
    "summary": "KuroTube ndi yakavakwa ku tamba anime ne chiito animesheni pa yemuno 60Fps pamusoro furemu rates, delivering noticeably smoother fight choreography ne yekuona mhedzisiro than yakajairika players.",
    "prerequisites": "Shoma kwazvo indaneti kubatana kumhanya ye 10 Mbps ye 1080p 60Fps ne 25 Mbps ye 4K UHD.",
    "notes": "If your internet kumhanya fluctuates, KuroTube intelligently enables adaptive bitrate streaming ku keep playback smooth.",
    "steps": [
      {
        "title": "Vhura Vhidhiyo Mutambi Magadzirirwo",
        "description": "Apo a vhidhiyo ndi kutamba, dzvanya re chidzitiro ku ratidza re mutambi zvidzoreso, ipapo dzvanya re Giya (Magadzirirwo) chiratidzo mu re pamusoro-chakarurama kona.",
        "keywords": [
          "Mutambi Zvidzoreso",
          "Gear Chiratidzo",
          "Magadzirirwo"
        ]
      },
      {
        "title": "Sarudza Vhidhiyo Mhando Menyu",
        "description": "Mu re pop-kumusoro menyu, sarudza Vhidhiyo Mhando. Iwe cha ona a rondedzero ye iripo resolutions labeled ne 60Fps.",
        "keywords": [
          "Vhidhiyo Mhando",
          "60Fps Kujeka",
          "1080p60"
        ]
      },
      {
        "title": "Shandisa Inodiwa Kujeka",
        "description": "Sarudza 1080p 60Fps kana 4K 60Fps. Re mutambi transitions zvakanaka pasina interrupting inzwi kutamba.",
        "keywords": [
          "1080p 60Fps",
          "4K 60Fps",
          "Seamless Buffering"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "Sei ku Shandisa Mufananidzo-mu-Mufananidzo (Pip) ne Diki Mutambi",
    "summary": "Mufananidzo-mu-Mufananidzo (Pip) rega imi ona anime zvikamu mu a inoyangarara diki hwindo apo uchishandisa imwe maapp kana kuongorora KuroTube.",
    "prerequisites": "Mufananidzo-mu-Mufananidzo (Pip) mvumo ndi yakabatidzwa mu yako Android mudziyo sisitimu magadzirirwo.",
    "notes": "To vhara re PiP window, simply drag it onto re dismiss X at re bottom of your chidzitiro.",
    "steps": [
      {
        "title": "Tamba Vhidhiyo mu Yakajairika kana Chidzitiro chizere Ona",
        "description": "Tanga kutamba yako yakasarudzwa anime vhidhiyo, ipapo dzvanya re chidzitiro ku kuratidza re mutambi kudzora bhara.",
        "keywords": [
          "Kudzora Bar",
          "Anime Vhidhiyo"
        ]
      },
      {
        "title": "Dzvanya re Mufananidzo-mu-Mufananidzo Chiratidzo",
        "description": "Dzvanya re Pip (mbiri-chidzitiro) bhatani mu re pasi mutambi zvidzoreso, kana dzvanya yako Android Kumba bhatani/chiito apo kutamba ndi inoshanda.",
        "keywords": [
          "Pip Chiratidzo",
          "Dual Chidzitiro",
          "Kumba Bhatani"
        ]
      },
      {
        "title": "Move ne Chinja saizi re Diki Window",
        "description": "Dhonza re inoyangarara hwindo ku chero kona ye yako chidzitiro kana chinja saizi it uchishandisa a mbiri-munwe pincha-ku-zoom chiito.",
        "keywords": [
          "Floating Window",
          "Pinch-ku-zoom"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "Theater Modhi ne Chidzitiro Otomatiki-Kutenderera Magadzirirwo",
    "summary": "Theater Modhi inopa a yefirimu kuona furemu ne widening re mutambi mhiri re chidzitiro pasina kuvanza makomendi kana tsananguro.",
    "notes": "Iwe can lock chidzitiro orientation ku prevent accidental rotation using re Rotation Lock toggle in re quick player menu.",
    "steps": [
      {
        "title": "Vhura Vhidhiyo Kuratidza Zvidzoreso",
        "description": "Dzvanya re kutamba vhidhiyo chidzitiro ne wana re Theater Modhi chiratidzo pa re chakarurama divi ye re kudzora bhara.",
        "keywords": [
          "Theater Modhi",
          "Vhidhiyo Zvidzoreso"
        ]
      },
      {
        "title": "Chinja ku Yefirimu Chidzitiro chizere Kutarisana",
        "description": "Dzvanya re Chidzitiro chizere bhatani kana tenderedza yako foni mu nzvimbo kutarisana kana sisitimu Otomatiki-Tenderedza ndi yakabatidzwa.",
        "keywords": [
          "Chidzitiro chizere",
          "Otomatiki-Rotate",
          "Nzvimbo"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "Kugadzirisa Mazwi, Nguva Wiriranisa, ne Zvinyorwa Styling",
    "summary": "KuroTube inotsigira ye pamutemo ne nharaunda yakawanda-mutauro mazwi ne rakachena, customizable typography tailored ye smartphone zvidzitiro.",
    "notes": "If mazwi lag behind character dialogue by a few milliseconds, use re Subtitle Sync slider in re yepamusoro menu.",
    "steps": [
      {
        "title": "Chinja Pa Vharad Mazwi",
        "description": "Dzvanya re CC chiratidzo pa re mutambi bhara ku batidza mazwi pakarepo.",
        "keywords": [
          "CC Chiratidzo",
          "Vharad Mazwi",
          "Mazwi"
        ]
      },
      {
        "title": "Sarudza Iripo Mutauro",
        "description": "Sarudza yako inodiwa mutauro, sekuti as Bahasa Indonesia kana Chirungu, kubva re zvinyorwa pasi mutauro rondedzero.",
        "keywords": [
          "ChiIndonesian",
          "Chirungu",
          "Ye pamutemo Mazwi"
        ]
      },
      {
        "title": "Gadzirisa Zvinyorwa Saizi ne Kumashure Kusiyana",
        "description": "Go ku Mutambi Magadzirirwo > Zvinyorwa pasi Maitiro ku gadzirisa mavara saizi (Diki, Pakati, Huru) ne donhedza-shadow kusiyana.",
        "keywords": [
          "Subtitle Style",
          "Mavara Saizi",
          "Drop Shadow"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "Selecting Dual Inzwi Tracks (Yekutanga Seiyuu vs. ChiIndonesian Dub)",
    "summary": "Selected anime misoro pa KuroTube sanganisira yakawanda-tevera inzwi, allowing imi ku chinja pakati pe yekutanga ChiJapani inzwi acting ne ye pamutemo ChiIndonesian dubbing.",
    "notes": "Dual inzwi availability depends on re licensing mitemo of each anime distributor on re platform.",
    "steps": [
      {
        "title": "Vhura Inzwi Tevera Menyu",
        "description": "Dzvanya re Giya chiratidzo pa re mutambi zvidzoreso ne sarudza Inzwi Tevera.",
        "keywords": [
          "Gear Chiratidzo",
          "Inzwi Track"
        ]
      },
      {
        "title": "Sarudza Hunhu Inzwi Mutauro",
        "description": "Sarudza ChiJapani (Yekutanga) kana ChiIndonesian (Dub). Inzwi switches pakarepo pasina restarting kutamba kubva re beginning.",
        "keywords": [
          "ChiJapani Inzwi",
          "Dubbing",
          "Yekutanga Seiyuu"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "Kuchengeta Foni Data ne Optimizing Netiweki Kushandisa",
    "summary": "Ku deredza foni data kushandisa apo traveling kana pa metered manetiweki, KuroTube offers a akangwara Data Chengetedzo modhi.",
    "notes": "Once your mudziyo reconnects ku Wi-Fi, vhidhiyo mhando automatically returns ku your highest preference.",
    "steps": [
      {
        "title": "Vhura App Magadzirirwo",
        "description": "Vhura Magadzirirwo kubva re kufamba divi kana yako mbiri chiratidzo.",
        "keywords": [
          "Magadzirirwo",
          "Data Saver"
        ]
      },
      {
        "title": "Batidza Data Chengetedzo Modhi",
        "description": "Chinja pa re Data Chengetedzo chinja. Iyi oga caps kutepfenyura kujeka pa 480p chero nguva a yefoni netiweki ndi detected.",
        "keywords": [
          "Data Saver",
          "480p Chivharo",
          "Cellular Netiweki"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "Sei ku Dhawunirodha Mavhidhiyo ne Ona Pasina Indaneti",
    "summary": "Iwe anogona chengetedza anime mavhidhiyo mu yenzvimbo app kuchengetera ku ona chero nguva pa flights kana mu areas pasina foni reception.",
    "prerequisites": "Pa shoma kwazvo 500 MB ye yemahara yemukati kuchengetera nzvimbo pa yako mudziyo.",
    "notes": "Downloaded videos are system-encrypted and stored securely inside KuroTube's internal app directory.",
    "steps": [
      {
        "title": "Sarudza a Vhidhiyo ku Dhawunirodha",
        "description": "Vhura re ona peji ye re anime vhidhiyo imi da ku chengetedza munzvimbo.",
        "keywords": [
          "Yenzvimbo Kuchengetera",
          "Dhawunirodha Vhidhiyo"
        ]
      },
      {
        "title": "Dzvanya re Dhawunirodha Bhatani",
        "description": "Mu re chiito bhara pasi re vhidhiyo musoro, dzvanya Dhawunirodha (Pasina Indaneti). Sarudza yako inodiwa dhawunirodha mhando (Yakajairika 480p kana HD 720p).",
        "keywords": [
          "Dhawunirodha",
          "Pasina Indaneti Chengetedza",
          "Mhando Yekudhawunirodha"
        ]
      },
      {
        "title": "Kupinda Zvakachengetedzwa Mavhidhiyo mu Pasina Indaneti Raibhurari",
        "description": "Kamwe zvasachengetedzwa, mavhidhiyo anogona iva yakatambwa chero nguva kubva Pasina Indaneti Kudhawunirodha mu re Mbiri tebhu ne zero foni data inodiwa.",
        "keywords": [
          "Pasina Indaneti Kudhawunirodha",
          "Zero Data"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "Changing Vhidhiyo Kutamba Kumhanya kubva 0.25x ku 2.0x",
    "summary": "Gadzirisa kutamba kumhanya ku zorora pasi sakuga animesheni mafuremu mu zvishoma nezvishoma kufamba kana kumhanya nemukati chikamu recaps.",
    "steps": [
      {
        "title": "Vhura Kutamba Kumhanya Menyu",
        "description": "Dzvanya re Giya chiratidzo mu re mutambi ne sarudza Kutamba Kumhanya.",
        "keywords": [
          "Kutamba Kumhanya",
          "Zvishoma nezvishoma Kufamba"
        ]
      },
      {
        "title": "Sarudza Inodiwa Kumhanya Multiplier",
        "description": "Sarudza 0.25x, 0.5x, 1.0x (Zvakajairika), 1.25x, 1.5x, kana 2.0x. Inzwi pitch ndi oga preserved saka voices stay natural.",
        "keywords": [
          "2.0x",
          "Pitch Correction"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "uchishandisa Kaviri-Dzvanya Zviito ku Nekukurumidza-Mberi ne Dzokera",
    "summary": "Svetuka zviitiko kana tamba zvakare kiyi hurukuro lines pakarepo pasina nemaoko dragging re kufambira mberi bhara.",
    "steps": [
      {
        "title": "Kaviri-Dzvanya re Chakarurama kana Kuruboshwe Divi",
        "description": "Kaviri-dzvanya re chakarurama divi ye re mutambi ku svetuka mberi 10 masekonzi, kana re kuruboshwe divi ku dzokera 10 masekonzi.",
        "keywords": [
          "Double Tap",
          "Tsvaga 10s"
        ]
      },
      {
        "title": "Gadzirisa Tsvaga Nhanho Nguva",
        "description": "Iwe anogona gadzirisa re svetuka nguva (5, 10, 15, kana 30 masekonzi) mukati Mutambi Magadzirirwo.",
        "keywords": [
          "Tsvaga Interval",
          "Mutambi Zviito"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "Adjusting Chidzitiro Kupenya ne Inzwi ne Svaira Zviito",
    "summary": "Mu chidzitiro chizere modhi, yakatwasuka swipes pa imwe divi gadzirisa kupenya ne inzwi inzwi pasina kuvhura sisitimu panels.",
    "steps": [
      {
        "title": "Svaira Kuruboshwe Divi ye Kupenya",
        "description": "Mu chidzitiro chizere modhi, svaira kumusoro kana pasi pa re kuruboshwe hafu ye re chidzitiro ku gadzirisa kuratidza kupenya.",
        "keywords": [
          "Chidzitiro Kupenya",
          "Swipe Gesture"
        ]
      },
      {
        "title": "Svaira Chakarurama Divi ye Midhiya Inzwi",
        "description": "Svaira kumusoro kana pasi pa re chakarurama hafu ye re chidzitiro ku raise kana pasi Android midhiya inzwi zvakanaka.",
        "keywords": [
          "Media Inzwi",
          "Inzwi Sync"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "Enabling Svetuka Intro ne Svetuka Outro Buttons",
    "summary": "Panguva yakawanda-chikamu marathons, re otomatiki Svetuka Kutanga bhatani jumps imi zvakananga mu re huru story.",
    "steps": [
      {
        "title": "Batidza Kutanga Markers mu Mutambi Magadzirirwo",
        "description": "Go ku Magadzirirwo > Kutamba ne batidza Ratidza Svetuka Kutanga & Outro Buttons.",
        "keywords": [
          "Svetuka Intro",
          "Outro",
          "Binge Ona"
        ]
      },
      {
        "title": "Dzvanya Svetuka Apo re Kuvhura Dingindira Starts",
        "description": "A inoyangarara Svetuka Kutanga bhatani inooneka ye 8 masekonzi pa re beginning ye re kuvhura sequence.",
        "keywords": [
          "Svetuka Bhatani",
          "Opening Sequence"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "Navigating Vhidhiyo Chapters ne Segment Timestamps",
    "summary": "Refu-fomu mavhidhiyo sekuti as anime ongororo kana Ost compilations chinhu chitsauko markers saka imi anogona svetuka zvakananga ku chaiyo zvikamu.",
    "steps": [
      {
        "title": "Ona Zvikamu pa re Kufambira mberi Bhara",
        "description": "Chiziviso re divider ticks pamwe re kufambira mberi bhara pasi re mutambi marking boundaries pakati pe chapters.",
        "keywords": [
          "Vhidhiyo Chapters",
          "Progress Segments"
        ]
      },
      {
        "title": "Vhura Zvese Chitsauko Rondedzero",
        "description": "Dzvanya re chitsauko chitaridzo inotevera ku re nguva ku ona re pedza chitsauko rondedzero ne tarisa kare mifananidzo midiki.",
        "keywords": [
          "Chapter Rondedzero",
          "Timestamps"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "Kubatidza Otomatiki Dzokorora Modhi ye Mumhanzi Mavhidhiyo",
    "summary": "Listen ku yako unoda anime kuvhura, Ost, kana sanganisa patsva pa continuous dzokorora ne kubatidza Dzokorora modhi.",
    "steps": [
      {
        "title": "Vhura Mutambi Additional Options",
        "description": "Dzvanya re Giya chiratidzo apo kutamba a mumhanzi vhidhiyo kana chero clip.",
        "keywords": [
          "Dzokorora Vhidhiyo",
          "Dzokorora Kutamba"
        ]
      },
      {
        "title": "Chinja Pa re Dzokorora Chinja",
        "description": "Chinja pa Dzokorora. Re vhidhiyo cha zvakanaka tangazve kubva 0:00 as nguva pfupi as it inopera.",
        "keywords": [
          "Anime Mumhanzi",
          "Dzokorora"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "Kugadzirisa Inotevera-Chikamu Kutamba Otomatiki",
    "summary": "Kutamba Otomatiki oga queues ne plays re inotevera chikamu kana zvine hukama vhidhiyo mushure a 5-yechipiri kuverenga pasi pa re pera.",
    "steps": [
      {
        "title": "Wana re Kutamba Otomatiki Chinja Pamusoro re Mutambi",
        "description": "Mu re pamusoro mutambi chifukidzo kana pamusoro re Kumusoro Inotevera rondedzero, wana re Kutamba Otomatiki chinja chinja.",
        "keywords": [
          "Kutamba Otomatiki",
          "Inotevera Chikamu"
        ]
      },
      {
        "title": "Chinja Pa kana Dzima as Inodiwa",
        "description": "Chinja it pa ye continuous kutamba, kana chinja it dzima kana imi da kutamba ku mira mushure a imwe vhidhiyo.",
        "keywords": [
          "Kutamba Otomatiki Chinja",
          "Otomatiki Mira"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "uchishandisa Chidzitiro Kiya ku Dzivirira Accidental Touches",
    "summary": "Touch kiya disables zvese mutambi buttons ne zviito apo imi bata yako foni comfortably.",
    "steps": [
      {
        "title": "Dzvanya re Kiya Chiratidzo mu Chidzitiro chizere",
        "description": "Pinda chidzitiro chizere modhi ne dzvanya re Padlock (Chidzitiro Kiya) chiratidzo pa re pasi kudzora bhara.",
        "keywords": [
          "Chidzitiro Lock",
          "Touch Lock"
        ]
      },
      {
        "title": "Vhura ne Dzvanya ne Bata",
        "description": "Ku dzorera mutambi zvidzoreso, dzvanya re chidzitiro kamwe ne dzvanya ne bata re Vhura bhatani ye 1 yechipiri.",
        "keywords": [
          "Unlock",
          "Accidental Touch Guard"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "Kutamba Vhidhiyo Inzwi mu re Kumashure ne Chidzitiro Dzima",
    "summary": "Chengeta kuteerera ku otaku podcasts, anisong nzira, ne anime hurukuro mu re kumashure kunyange apo kuchinja maapp kana locking yako chidzitiro.",
    "steps": [
      {
        "title": "Batidza Kumashure Tamba",
        "description": "Go ku Magadzirirwo > Kutamba ne batidza Tamba Inzwi mu Kumashure.",
        "keywords": [
          "Kumashure Tamba",
          "Chidzitiro Dzima"
        ]
      },
      {
        "title": "Kudzora nemukati Android Midhiya Chiziviso",
        "description": "Apo re app ndi minimized, mira kana svetuka nzira zvakananga kubva re Android midhiya chiziviso shade.",
        "keywords": [
          "Media Chiziviso",
          "Anisong Inzwi"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "Kutonga re Kumusoro Inotevera Mutsara Pasina Interrupting Kutamba",
    "summary": "Vaka a sequential mutsara ye mavhidhiyo ye yako kuona chikamu apo re yazvino vhidhiyo inochengeta kutamba zvakanaka.",
    "steps": [
      {
        "title": "Dzvanya re Tatu-Doti Menyu pa a Zvinokurudzirwa Vhidhiyo",
        "description": "Apo kuongorora yakakurudzirwa mavhidhiyo pasi re mutambi, dzvanya re tatu-doti menyu pa chero vhidhiyo kadhi.",
        "keywords": [
          "Tamba Mutsara",
          "Kumusoro Inotevera"
        ]
      },
      {
        "title": "Sarudza Wedzera ku Mutsara",
        "description": "Sarudza Wedzera ku Mutsara ku append ku re pera, kana Tamba Inotevera ku place it pakarepo inotevera mu mutsara.",
        "keywords": [
          "Tamba Inotevera",
          "Manage Mutsara"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "Expanding Vhidhiyo ku Fill re Entire Foni Chidzitiro (Zoom-ku-Fill)",
    "summary": "Eliminate nhema pillarbox mabhara pa tall smartphone inoratidza (20:9 kana 21:9) ne a outward pincha chiito.",
    "steps": [
      {
        "title": "Pinda Zvese Nzvimbo Modhi",
        "description": "Pinda chidzitiro chizere modhi yekutanga saka re zvese kuratidza canvas ndi inoshanda.",
        "keywords": [
          "Zoom ku Fill",
          "20:9 Aspect Ratio"
        ]
      },
      {
        "title": "Perform a Mbiri-Munwe Pincha Kunze",
        "description": "Spread mbiri fingers mhiri re vhidhiyo ku expand ku re bezel edges, ne pincha inward ku revert ku yemuno 16:9.",
        "keywords": [
          "Pinch Zoom",
          "Yekutanga Ratio"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "Kuona Hdr Mavhidhiyo ne Pamusoro ine simba Nzvimbo Magadzirirwo",
    "summary": "Pa yemazuva ano Oled zvidzitiro, Hdr-yakamakwa mavhidhiyo deliver richer mavara ne luminous kusiyana panguva anime battle mhedzisiro.",
    "prerequisites": "Mudziyo zvinhu a HDR10-capable kana Oled kuratidza panel.",
    "steps": [
      {
        "title": "Tarisa re Hdr Bheji mu Mhando Menyu",
        "description": "Dzvanya Giya Chiratidzo > Vhidhiyo Mhando ne sarudza a kujeka displaying re Hdr bheji (e.g., 1080p60 Hdr).",
        "keywords": [
          "HDR10",
          "Oled Kuratidza"
        ]
      },
      {
        "title": "Zveseow Otomatiki Pamusoro Kupenya",
        "description": "Re mutambi oga boosts yenguva pamusoro kupenya saka rima-chiitiko tsananguro sara bvisa.",
        "keywords": [
          "Pamusoro Kupenya",
          "Kusiyana"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "Casting KuroTube Mavhidhiyo ku TV nemukati Chromecast & Kukanda",
    "summary": "Enjoy anime pa yako Akangwara TV ne mhuri uchishandisa isina waya casting pamusoro re zvakafanana Wi-Fi netiweki.",
    "prerequisites": "Zvose yako foni ne Akangwara TV ndi yakabatana ku re zvakafanana Wi-Fi netiweki.",
    "steps": [
      {
        "title": "Dzvanya re Kukanda Chiratidzo mu re Mutambi Kona",
        "description": "Dzvanya re vhidhiyo mutambi ne dzvanya re chidzitiro-ne-Wi-Fi (Kukanda) chiratidzo pa re pamusoro.",
        "keywords": [
          "Chromecast",
          "Smart TV"
        ]
      },
      {
        "title": "Sarudza Chinangwa Mudziyo",
        "description": "Sarudza yako Akangwara TV kana Chromecast kubva re rondedzero. Iwer foni ipapo acts as a kutamba kure.",
        "keywords": [
          "Kure Kudzora",
          "Wireless Kukanda"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "Displaying Yehunyanzvi Mutambi Diagnostics (Nhamba ye Nerds)",
    "summary": "Tarisa yechokwadi-nguva telemetry sekuti as inoshanda kujeka, dropped mafuremu, vhidhiyo codec, ne netiweki buffer hutano.",
    "steps": [
      {
        "title": "Batidza Diagnostics mu Magadzirirwo",
        "description": "Go ku Magadzirirwo > Kutamba > Nhamba ye Nerds ne chinja re chinja pa.",
        "keywords": [
          "Stats ye Nerds",
          "Dropped Frames"
        ]
      },
      {
        "title": "Vhura Nhamba Chifukidzo Panguva Kutamba",
        "description": "Dzvanya re tatu-doti menyu pa re mutambi ne sarudza Ratidza Nhamba ye Nerds ku tarisa bitrate ne netiweki hutano.",
        "keywords": [
          "AV1 Codec",
          "Netiweki Bitrate"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "Kubatidza Yefirimu Yakapoteredza Modhi Kutenderera re Mutambi",
    "summary": "Yakapoteredza Modhi casts a subtle glow pasi re vhidhiyo furemu iyo ine simbaally matches re anime scene's ruvara mavara.",
    "steps": [
      {
        "title": "Vhura Mutambi Kuratidza Magadzirirwo",
        "description": "Apo kuona mu yakajairika portrait ona, dzvanya re Giya chiratidzo pa re mutambi zvidzoreso.",
        "keywords": [
          "Ambient Modhi",
          "Ruvara Palette"
        ]
      },
      {
        "title": "Chinja Pa Yakapoteredza Modhi",
        "description": "Batidza Yakapoteredza Modhi ku soften re shanduko pakati pe re vhidhiyo furemu ne re rima Oled kumashure.",
        "keywords": [
          "Rima Kumashure",
          "Cinematic Glow"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "uchishandisa Mufananidzo mudiki Kutarisa kare Apo Scrubbing re Nguva",
    "summary": "Ona rarama furemu mifananidzo midiki chakarurama pamusoro yako munwe apo dragging re nguva ku wana re chaiyo chiitiko imi da.",
    "steps": [
      {
        "title": "Touch ne Hold re Scrubber Thumb",
        "description": "Place yako munwe pa re kutamba scrubber doti ne slide gently kuruboshwe kana chakarurama.",
        "keywords": [
          "Timeline Scrubbing",
          "Scene Preview"
        ]
      },
      {
        "title": "Slide Upward ye Fine Kururama Seeking",
        "description": "Dhonza yako munwe slightly upward apo scrubbing ku zoom mu imwe-yechipiri seeking kururama.",
        "keywords": [
          "Fine Precision",
          "Storyboard"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "Kutamba Pamusoro-Kujeka Inzwi ye Concerts & Mumhanzi Mavhidhiyo",
    "summary": "Mavhidhiyo yakamakwa Mumhanzi / MV deliver pamusoro-bitrate inzwi kutepfenyura ku preserve instrument kujeka ne vocal nuance.",
    "steps": [
      {
        "title": "Sarudza HD Vhidhiyo Mhando kana Higher",
        "description": "Make chokwadi Data Chengetedzo modhi kana pasi 240p kujeka ndi kwete inoshanda.",
        "keywords": [
          "Mhoro-Res Inzwi",
          "Anime MV"
        ]
      },
      {
        "title": "Batidza Pamusoro-Mhando Inzwi Priority mu Magadzirirwo",
        "description": "Pasi Magadzirirwo > Kutamba, batidza Pamusoro-Mhando Inzwi Priority ye zvese-bitrate Opus/AAC kutepfenyura.",
        "keywords": [
          "Opus Codec",
          "AAC Bitrate"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "Kubatidza Yakatsiga Inzwi ku Dzivirira Sudden Loudness Jumps",
    "summary": "Balances inzwi levels pakati pe yakanyarara hurukuro zviitiko ne explosive chiito sequences ye comfortable earphone kuteerera.",
    "steps": [
      {
        "title": "Vhura Vhidhiyo Mutambi Magadzirirwo",
        "description": "Dzvanya re Giya chiratidzo pa re kutamba vhidhiyo ne wana Additional Magadzirirwo.",
        "keywords": [
          "Yakatsiga Inzwi",
          "Inzwi Normalization"
        ]
      },
      {
        "title": "Chinja Pa Yakatsiga Inzwi",
        "description": "Chinja pa Yakatsiga Inzwi saka ine simba nzvimbo misiyano ndi leveled oga mu yechokwadi nguva.",
        "keywords": [
          "ine simba Range",
          "Earphones"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "Gadziriro a Kurara Chenguva ye Late-Husiku Kuona",
    "summary": "Ronga otomatiki kutamba mira saka mavhidhiyo don't chengeta kumhanya overnight kana imi fall asleep.",
    "steps": [
      {
        "title": "Vhura Kurara Chenguva Menyu",
        "description": "Dzvanya re Giya chiratidzo mu re mutambi ne sarudza Kurara Chenguva.",
        "keywords": [
          "Sleep Chenguva",
          "Otomatiki Mira"
        ]
      },
      {
        "title": "Sarudza Kuverenga pasi Nguva",
        "description": "Sarudza 15 maminitsi, 30 maminitsi, 60 maminitsi, kana Pera ye Vhidhiyo. Kutamba pauses oga apo re nguva expires.",
        "keywords": [
          "Countdown",
          "Pera ye Vhidhiyo"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "Kugadzirisa Otomatiki Kumba Feed Vhidhiyo Kutarisa kare (Inline Tarisa kare)",
    "summary": "As imi skrola nemukati re Kumba feed, makadhi anogona silently tamba a moving tarisa kare ne mazwi saka imi anogona sample zvirimo pamberi kuvhura.",
    "steps": [
      {
        "title": "Vhura Kumba Feed Kutamba Magadzirirwo",
        "description": "Go ku Magadzirirwo > Chitarisiko & App > Kutamba mu Feed.",
        "keywords": [
          "Inline Preview",
          "Kumba Feed"
        ]
      },
      {
        "title": "Sarudza Tarisa kare Activation Modhi",
        "description": "Sarudza Nguva Dzese Pa, Wi-Fi Chete ku chengetedza foni data, kana Dzima.",
        "keywords": [
          "Wi-Fi Chete",
          "Chengetedza Data"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "Joining Yakarongwa Kutanga mu Yechokwadi Nguva",
    "summary": "Kutanga let mafani ona a mhando-itsva chikamu kana mumhanzi vhidhiyo pamwe chete pa re chaiyo zvakafanana yechipiri alongside re mugadziri.",
    "steps": [
      {
        "title": "Dzvanya Zivisa Ini pa re Kutanga Kadhi",
        "description": "Pa a kuverenga pasi Kutanga kadhi, dzvanya Zivisa Ini ku gamuchira a yambiro 5 maminitsi pamberi tepfyenura begins.",
        "keywords": [
          "Kutanga",
          "Notify Ini"
        ]
      },
      {
        "title": "Join re Kumirira Kamuri ne Rarama Hurukuro",
        "description": "Vhura re ona peji pamberi re kuverenga pasi ends ku hurukuro rarama ne imwe mafani ne re mugadziri.",
        "keywords": [
          "Kumirira Kamuri",
          "Rarama Hurukuro"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "Kubatidza AI Otomatiki-Translated Mazwi Apo Iwer Mutauro Ndi Missing",
    "summary": "Shandisa akangwara AI zvinyorwa pasi shanduro ku convert ChiJapani kana Chirungu mazwi mu yako inodiwa mutauro pa re fly.",
    "steps": [
      {
        "title": "Chinja Pa Mazwi Yekutanga",
        "description": "Dzvanya re CC chiratidzo ne vhura Mutambi Magadzirirwo > Mazwi.",
        "keywords": [
          "Otomatiki-Shandura",
          "AI Mazwi"
        ]
      },
      {
        "title": "Sarudza Otomatiki-Shandura ku Iwer Mutauro",
        "description": "Dzvanya Otomatiki-Shandura ne sarudza yako inodiwa chinangwa mutauro kubva re rondedzero.",
        "keywords": [
          "Target Mutauro",
          "AI Shanduro"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "Gadziriro Separate Yepakutanga Vhidhiyo Mhando ye Wi-Fi ne Foni Data",
    "summary": "Gadzirisa otomatiki mhando mbiri saka re mutambi defaults ku 1080p60 pa Wi-Fi ne data-kuchengeta kujeka pa yefoni manetiweki.",
    "steps": [
      {
        "title": "Vhura Vhidhiyo Mhando Preferences",
        "description": "Famba ku Magadzirirwo > Kutamba > Mhando Zvaunoda.",
        "keywords": [
          "Mhando Preferences",
          "Wi-Fi vs Cellular"
        ]
      },
      {
        "title": "Pa Mbiris ye Yese Netiweki Mhando",
        "description": "Sarudza Pamusoro Mufananidzo Mhando ye Wi-Fi ne Data Chengetedzo ye Foni Manetiweki.",
        "keywords": [
          "Netiweki Mbiri",
          "Otomatiki"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "Sei ku Ongorora re 60Fps Yakatwasuka Feed mu KuroMapfupi",
    "summary": "KuroMapfupi delivers snappy 60Fps yakatwasuka ma clip imi anogona svaira nemukati zvakanaka kumusoro kana pasi.",
    "steps": [
      {
        "title": "Vhura re Mapfupi Tebhu mu Kufamba",
        "description": "Dzvanya re KuroMapfupi chiratidzo pa re pasi kufamba bhara pa phones kana re kuruboshwe divi pa mapiritsi.",
        "keywords": [
          "Mapfupi Tebhu",
          "Vertical Navigation"
        ]
      },
      {
        "title": "Svaira Vertically Pakati Ma clip",
        "description": "Svaira kumusoro ku advance ku re inotevera clip kana svaira pasi ku dzoka ku re yapfuura imwe.",
        "keywords": [
          "Vertical Swipe",
          "60Fps Clips"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "Reuchishandisa Zviri Kuitika Inzwi ne Mumhanzi Kubva Imwe KuroShort",
    "summary": "Sample iri kufamba anisong nzira kana inzwi ma clip kubva existing Mapfupi zvakananga mu yako yako yakatwasuka creation.",
    "steps": [
      {
        "title": "Dzvanya re Spinning Inzwi Disc pa Pasi Chakarurama",
        "description": "Apo kuona a Pfupi, dzvanya re rotating mumhanzi disc chiratidzo mu re pasi-chakarurama kona.",
        "keywords": [
          "Inzwi Disc",
          "Zviri Kuitika Inzwi"
        ]
      },
      {
        "title": "Sarudza Shandisa Iyi Inzwi",
        "description": "Pa re inzwi tsananguro peji, dzvanya Shandisa Iyi Inzwi ku vhura re Mapfupi kamera preloaded ne re tevera.",
        "keywords": [
          "Shandisa Iyi Inzwi",
          "Mapfupi Kamera"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "Kuwedzera Timed Zvinyorwa Overlays mu re KuroMapfupi Mupepeti",
    "summary": "Wedzera hurukuro mazwi kana punchline overlays iyo oneka ne disappear pa chaiyo nguva mu yako Pfupi.",
    "steps": [
      {
        "title": "Vhura re Mapfupi Kugadzirisa Chidzitiro",
        "description": "Mushure selecting kana kurekodha yako yakatwasuka clip, dzvanya re Zvinyorwa (Aa) tool.",
        "keywords": [
          "Timed Zvinyorwa",
          "Mapfupi Editor"
        ]
      },
      {
        "title": "Gadzirisa Zvinyorwa Kuratidza Nguva",
        "description": "Mhando yako zvinyorwa, dzvanya re zvinyorwa bubble, ne sarudza Nguva ku dhonza tanga ne pera mapoinzi pamwe re nguva.",
        "keywords": [
          "Timeline",
          "Zvinyorwa Nguva"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "Linking a Refu-Fomu Zvine Hukama Vhidhiyo Mukati a KuroShort",
    "summary": "Tumira Mapfupi vaoni zvakananga ku yako zvese chikamu kana refu-fomu Anime MV uchishandisa a clickable Zvine Hukama Vhidhiyo chinongedzo.",
    "steps": [
      {
        "title": "Vhura Mapfupi Isa Tsananguro",
        "description": "Pa re isa tsananguro chidzitiro pamberi publishing yako Pfupi, dzvanya Zvine Hukama Vhidhiyo.",
        "keywords": [
          "Zvine Hukama Vhidhiyo",
          "Mapfupi Chinongedzo"
        ]
      },
      {
        "title": "Sarudza a Zvese Vhidhiyo Kubva Iwer Migero",
        "description": "Sarudza a relevant zvese-kureba vhidhiyo. A clickable chinongedzo chip inooneka chakarurama pamusoro re Pfupi musoro.",
        "keywords": [
          "Mapfupi Chinongedzo",
          "Vhidhiyo Promotion"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "Kushandisa Ruvara Masefa ne Anime Mhedzisiro mu re Mapfupi Rekodha",
    "summary": "Enhance yako vhidhiyo ne ruvara kuongorora presets kuda cyberpunk neon, sakura pastel, kana yefirimu anime kusiyana.",
    "steps": [
      {
        "title": "Vhura re Sefa Pani mu Mapfupi Kamera",
        "description": "Dzvanya re Masefa chiratidzo pa re chakarurama bhara rezvishandiso ye re Mapfupi kamera chitarisiko.",
        "keywords": [
          "Anime Filters",
          "Neon Cyberpunk"
        ]
      },
      {
        "title": "Preview ne Sarudza Iwer Preset",
        "description": "Svaira nemukati presets rarama ne dzvanya yako unoda tarisa pamberi kurekodha.",
        "keywords": [
          "Sakura Pastel",
          "Ruvara Kuongorora"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "uchishandisa Girini Chidzitiro Ne Yakagadzirwa Anime Backgrounds",
    "summary": "Replace yako yemuviri kumashure ne mifananidzo kana ma clip kubva yako galari apo filming anime maitiro.",
    "steps": [
      {
        "title": "Sarudza Girini Chidzitiro mu re Mapfupi Kamera",
        "description": "Dzvanya re Girini Chidzitiro chiratidzo pa re divi bhara rezvishandiso ye re Mapfupi kamera.",
        "keywords": [
          "Girini Chidzitiro",
          "Kumashure"
        ]
      },
      {
        "title": "Sarudza Kumashure Midhiya ne Gadzirisa Nzvimbo",
        "description": "Sarudza a backdrop kubva yako mudziyo, ipapo pincha ne dhonza ku chinja saizi kana reposition imi mega.",
        "keywords": [
          "Anime Maitiro",
          "Backdrop"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "Balancing Yekutanga Inzwi ne Kumashure Mumhanzi Inzwi mu Mapfupi",
    "summary": "Simbisa yako commentary inzwi stays rakachena ne intelligible pamusoro energetic anisong kumashure nzira.",
    "steps": [
      {
        "title": "Vhura Inzwi Mixer mu re Mapfupi Mupepeti",
        "description": "Apo kugadzirisa yako clip, dzvanya re Inzwi Mixer inotsvedza chiratidzo.",
        "keywords": [
          "Inzwi Mixer",
          "Narration Inzwi"
        ]
      },
      {
        "title": "Mari Yauinayo Yekutanga Inzwi ne Mumhanzi Tevera Sliders",
        "description": "Isa Yekutanga Inzwi ku 85–100% ne pasi Mumhanzi Tevera Inzwi ku kutenderera 20–35%.",
        "keywords": [
          "Mumhanzi Track",
          "Yekutanga Inzwi"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "Remixing Refu KuroTube Mavhidhiyo Mu Mapfupi Ma clip",
    "summary": "Chinja iconic refu-fomu nguva mu KuroMapfupi ma clip ne otomatiki attribution dzokera ku re yekutanga mugadziri.",
    "steps": [
      {
        "title": "Dzvanya Sanganisa patsva Pasi re Kwakabva Vhidhiyo",
        "description": "Apo kuona a sanganisa patsva-yakabatidzwa vhidhiyo, dzvanya Sanganisa patsva ne sarudza Cheka mu a Pfupi.",
        "keywords": [
          "Remix Mapfupi",
          "Otomatiki Attribution"
        ]
      },
      {
        "title": "Sarudza Kumusoro ku a 60-Yechipiri Chikamu",
        "description": "Dhonza re sarudzo bhokisi ku tora kumusoro ku 60 masekonzi, ipapo proceed ku re mupepeti.",
        "keywords": [
          "Cheka Clip",
          "60 Masekonzi"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "Selecting a Yakagadzirwa Butiro Furemu ye Iwer KuroShort",
    "summary": "Sarudza re sharpest furemu kubva yako yakatwasuka vhidhiyo ku represent it pa yako migero giridhi ne tsvaga.",
    "steps": [
      {
        "title": "Dzvanya re Penzura Chiratidzo pa Butiro Tarisa kare",
        "description": "Pa re Mapfupi isa tsananguro chidzitiro, dzvanya re penzura chiratidzo pamusoro re butiro mufananidzo mudiki tarisa kare.",
        "keywords": [
          "Butiro Frame",
          "Mapfupi Mufananidzo mudiki"
        ]
      },
      {
        "title": "Scrub ku Iwer Ideal Frame ne Simbisa",
        "description": "Slide re scrubber ku re clearest frame ne tap Zvapera.",
        "keywords": [
          "Frame Picker",
          "Migero Mbiri"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "Pauchishandisa, Scrubbing, ne Kuona Makomendi mu re Mapfupi Mutambi",
    "summary": "Dzidza nekukurumidza zvidzoreso mu re yakatwasuka Mapfupi mutambi, including kuverenga mhinduro ne scrubbing ku nguva.",
    "steps": [
      {
        "title": "Dzvanya Kamwe ku Mira ne Tangazve",
        "description": "Dzvanya re pakati ye re chidzitiro ku mira kutamba ne ratidza re pasi nguva scrubber.",
        "keywords": [
          "Mira Mapfupi",
          "Tsvaga Bar"
        ]
      },
      {
        "title": "Dzvanya Makomendi pa re Chakarurama Chiito Column",
        "description": "Dzvanya re komendi bubble pa re chakarurama divi ku vhura re komendi sheet apo kutamba continues.",
        "keywords": [
          "Mapfupi Makomendi",
          "Komendi Sheet"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "Kuchengeta Unoda Sounds ye Iri kuuya Mapfupi Projects",
    "summary": "Bhukumaka zvinozivikanwa mumhanzi kana hurukuro ma clip ku yako yako muunganidzwa saka ivo ndi yagadzirira chero nguva imi firimu.",
    "steps": [
      {
        "title": "Vhura re Mapfupi Inzwi Detail Peji",
        "description": "Dzvanya re rwiyo musoro kana inzwi zita pa re pasi ye re Mapfupi mutambi.",
        "keywords": [
          "Chengetedza Inzwi",
          "Mumhanzi Collection"
        ]
      },
      {
        "title": "Tap Wedzera ku Zaunoda",
        "description": "Dzvanya re Bhukumaka chiratidzo ku store re tevera pasi re Zvakachengetedzwa tebhu mu yako inzwi sarudzo.",
        "keywords": [
          "Bhukumaka Inzwi",
          "Zvakachengetedzwa Tebhu"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "uchishandisa Hands-Yemahara Kuverenga pasi Kurekodha Timers",
    "summary": "Re 3s kana 10s kuverenga pasi nguva rega cosplayers ne kutamba butiro vagadziri get mu nzvimbo hands-yemahara.",
    "steps": [
      {
        "title": "Dzvanya re Stopwatch Chiratidzo mu re Mapfupi Kamera",
        "description": "Pa re chakarurama kamera bhara rezvishandiso, dzvanya Chenguva pamberi starting yako tora.",
        "keywords": [
          "Kamera Chenguva",
          "Cosplay Butiro"
        ]
      },
      {
        "title": "Sarudza Kuverenga pasi Kunonoka ne Mira Point",
        "description": "Sarudza a 3s kana 10s kunonoka ne dhonza re marker ku isa kupi kurekodha oga stops.",
        "keywords": [
          "Countdown",
          "Otomatiki Mira"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "Kurekodha Yakawanda-Chikamu Mapfupi ne Undoing re Yekupedzisira Clip",
    "summary": "Firimu yakawanda takes mu imwe Pfupi ne dzosa yako yekupedzisira tora pasina losing earlier ma clip.",
    "steps": [
      {
        "title": "Dzvanya kana Bata Rekodha ye Yese Chikamu",
        "description": "Rekodha re yekutanga chikamu, mira, chinja kamera angle, ne rekodha yako inotevera chikamu.",
        "keywords": [
          "Multi-Segment",
          "Clip Shanduko"
        ]
      },
      {
        "title": "Shandisa Dzosa Kana a Tora Goes Chakakanganisika",
        "description": "Dzvanya re curved Dzosa museve inotevera ku re rekodha bhatani ku discard chete re zvizhinji zvitsva chikamu.",
        "keywords": [
          "Dzosa Clip",
          "Yapfuura Clip"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "uchishandisa re Ronga Tool ye Seamless Cosplay Transitions",
    "summary": "Re Ronga chifukidzo inoratidza a faint ghost ye yako yapfuura clip’s yekupedzisira furemu saka outfit swaps mutsara kumusoro zvakanaka.",
    "steps": [
      {
        "title": "Rekodha Iwer Kuvhura Tora Yekutanga",
        "description": "Firimu yako yekutanga tora mu nzvimbo, ipapo mira kurekodha.",
        "keywords": [
          "Ronga Tool",
          "Cosplay Shanduko"
        ]
      },
      {
        "title": "Chinja Pa re Ronga Ghost Chifukidzo",
        "description": "Dzvanya re Ronga chiratidzo pa re kamera bhara rezvishandiso ku match yako pose ku re yapfuura furemu.",
        "keywords": [
          "Ghost Overlay",
          "Pose"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "Kuwedzera a Voiceover Mushure Kugadzirisa Iwer Mapfupi Ma clip",
    "summary": "Rekodha commentary kana narration pamusoro sakuga kucheka kamwe yako yekuona nguva ndi assembled.",
    "steps": [
      {
        "title": "Vhura re Posita-Tora Gadzirisa Chidzitiro",
        "description": "Simbisa tora pa re kamera chidzitiro ne dzvanya re Maikorofooni (Voiceover) chiratidzo pa re pasi.",
        "keywords": [
          "Voiceover",
          "Narration"
        ]
      },
      {
        "title": "Rekodha Voiceover Pamwe re Nguva",
        "description": "Move re playhead kupi imi da ku speak ne bata re maikorofooni bhatani ku rekodha.",
        "keywords": [
          "Timeline",
          "Inzwi Kurekodha"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "Kuverenga Kuita & Kuchengeta Kuongorora ye KuroMapfupi",
    "summary": "Tevera Viewed vs. Swiped Kure metrics mu Studio ku measure sei effectively yako yekutanga 3 masekonzi hook vaoni.",
    "steps": [
      {
        "title": "Vhura re Mapfupi Zvirimo Tebhu mu Mugadziri Studio",
        "description": "Go ku Mugadziri Studio > Zvirimo > Mapfupi ne sarudza a clip.",
        "keywords": [
          "Mapfupi Kuongorora",
          "Viewed vs Swiped"
        ]
      },
      {
        "title": "Evaluate Kuchengeta ne Dzokorora Mwero",
        "description": "Tarisa re percentage ye vaoni finishing re Pfupi ne average dzokorora replays.",
        "keywords": [
          "Vateereri Retention",
          "Dzokorora Mwero"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "Giving Mhinduro Apo Mapfupi Kurudziro Ita Kwete Fit Iwer Interests",
    "summary": "Rubatsiro re KuroMapfupi feed sefa kunze dzima-musoro ma clip saka kurudziro tarisa pa yako unoda anime genres.",
    "steps": [
      {
        "title": "Vhura Tatu Madoti pa re Pfupi",
        "description": "Dzvanya re tatu-doti menyu chiratidzo apo kuona re Pfupi.",
        "keywords": [
          "Kwete Anofarira",
          "Mapfupi Personalization"
        ]
      },
      {
        "title": "Sarudza Kwete Anofarira kana Ita Kwete Kurudzira Migero",
        "description": "Re mutambi skips re clip ne pakarepo tunes yako Mapfupi taste mbiri.",
        "keywords": [
          "Ita Kwete Recommend",
          "Feed Algorithm"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "Turning Pa Otomatiki Mazwi ye KuroMapfupi Kutamba",
    "summary": "Tevedzera spoken Mapfupi ne otomatiki mazwi kunyange apo kuona muted mu pachena.",
    "steps": [
      {
        "title": "Dzvanya Tatu Madoti pa re Mapfupi Chidzitiro",
        "description": "Mukati re Mapfupi mutambi, dzvanya tatu madoti ne sarudza Mazwi.",
        "keywords": [
          "Mapfupi Mazwi",
          "Muted Modhi"
        ]
      },
      {
        "title": "Sarudza a Iripo Zvinyorwa Mutauro",
        "description": "Sarudza Chirungu kana Bahasa Indonesia ku ratidza synchronized mazwi pamusoro re musoro nzvimbo.",
        "keywords": [
          "Transcription",
          "Accessibility"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "Kuwedzera Inodyidzana Vhoti Zvinamira Mukati KuroMapfupi",
    "summary": "Ask vaoni ku vote pa unoda mavara kana inotevera chikamu ideas zvakananga nemukati inodyidzana Mapfupi vhoti zvinamira.",
    "steps": [
      {
        "title": "Sarudza Vhoti kana Q&A Chinamira mu Mupepeti",
        "description": "Dzvanya re Zvinamira chiratidzo pa re Mapfupi gadzirisa chidzitiro mushure kurekodha.",
        "keywords": [
          "Poll Chinamira",
          "Muoni Interaction"
        ]
      },
      {
        "title": "Fill mu Iwer Mubvunzo ne Mhinduro Choices",
        "description": "Pinda a pfupi kurudziro ne 2 ku 4 choices ne nzvimbo it mukati re yakachengeteka chidzitiro nzvimbo.",
        "keywords": [
          "Nekukurumidza Poll",
          "Yakachengeteka Area"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "Kugovera KuroMapfupi Ma clip ku Messaging Maapp kana Ye vanhu Midhiya",
    "summary": "Govera zvakananga zvinongedzo kana tuma kunze yakatwasuka ma clip ne yako migero chiratidzo chemvura ye cross-puratifomu promotion.",
    "steps": [
      {
        "title": "Dzvanya re Govera Museve pa re Mapfupi Chidzitiro",
        "description": "Dzvanya re Govera museve pa re chakarurama-hand chiito column.",
        "keywords": [
          "Govera Mapfupi",
          "Kopa Chinongedzo"
        ]
      },
      {
        "title": "Sarudza a Chinangwa App kana Kopa re Pfupi Chinongedzo",
        "description": "Sarudza chero yakaiswa ye vanhu app kana dzvanya Kopa Chinongedzo.",
        "keywords": [
          "Pfupi Kero",
          "Cross-Promotion"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "Syncing Clip Kucheka Oga ku Mumhanzi Beats",
    "summary": "Otomatiki-Beat Wiriranisa trims a sequence ye mifananidzo kana anime kucheka oga ku match re tempo ye yako yakasarudzwa tevera.",
    "steps": [
      {
        "title": "Sarudza Yakawanda Galari Ma clip ye Mapfupi",
        "description": "Dzvanya Galari mu re Mapfupi kamera ne sarudza 3 ku 10 ma clip kana mifananidzo.",
        "keywords": [
          "Otomatiki-Beat Sync",
          "AMV Mapfupi"
        ]
      },
      {
        "title": "Batidza Otomatiki Beat Sync",
        "description": "Sarudza yako mumhanzi tevera yekutanga, ipapo chinja Wiriranisa ku Beat saka kucheka snap zvakachena ku re rhythm.",
        "keywords": [
          "Rwiyo Beat",
          "Otomatiki Transitions"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "Kugadzirisa Blurry KuroMapfupi Mhando Mushure Isa",
    "summary": "Dzivisa excessive recompression ne mirira ye sevha-divi HD/60Fps encoding ku pedzisa zvakachena.",
    "steps": [
      {
        "title": "Tuma kunze pa 1080x1920 Ne Sufficient Bitrate",
        "description": "Tuma kunze pa 12–18 Mbps pa 60Fps uchishandisa MP4 H.264 pamberi uploading ku Mapfupi.",
        "keywords": [
          "Blurry Vhidhiyo",
          "18 Mbps Bitrate"
        ]
      },
      {
        "title": "Mirira ye HD Kugadzirisa Pamberi Publishing",
        "description": "Chengeta yako isa Isina kunyorwa ye 5–10 maminitsi kusvika HD 60Fps transcoding inopera pamberi kuchinja ku Pachena.",
        "keywords": [
          "HD Kugadzirisa",
          "Pachena Visibility"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "Inotsigirwa Vhidhiyo Faira Maumbirwo ne Specification Standards mu KuroTube Studio",
    "summary": "KuroTube Studio inotsigira a variety ye yemazuva ano vhidhiyo faira maumbirwo ne pamusoro compression efficiency ku deliver re zvakanakisisa yekuona mhando ye re nharaunda.",
    "notes": "The maximum file size per vhidhiyo uploaded via KuroCreator Studio is 10 GB per vhidhiyo.",
    "steps": [
      {
        "title": "Simbisa Compatible Container Maumbirwo",
        "description": "Re sisitimu inotsigira MP4, WebM, ne MKV faira containers. Isu strongly kurudzira uchishandisa H.264, H.265 (HEVC), kana AV1 vhidhiyo codecs ye hukuru kutepfenyura efficiency.",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 Codec",
          "H.264"
        ]
      },
      {
        "title": "Tarisa Divi Ratio ne Kujeka",
        "description": "Shandisa a 16:9 (horizontal) divi ratio ye yakajairika mavhidhiyo ne a shoma kwazvo kujeka ye 1280x720 (720p) kumusoro ku 3840x2160 (4K).",
        "keywords": [
          "16:9 Ratio",
          "1080p Kujeka",
          "4K Kujeka"
        ]
      },
      {
        "title": "Gadzirisa Furemu Mwero ne Inzwi Magadzirirwo",
        "description": "KuroTube inotsigira constant furemu rates kumusoro ku 60 Fps. Ye inzwi nzira, shandisa AAC Stereo kana Opus codecs ne a shoma kwazvo bitrate ye 192 kbps.",
        "keywords": [
          "Constant 60 Fps",
          "AAC Stereo",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "Gwara ku Producing ne Isaing Yakatwasuka KuroMapfupi Mavhidhiyo",
    "summary": "KuroMapfupi ndi a ine simba way ye vagadziri ku govera anime sakuga ma clip, meme compilations, kana mumhanzi snippets kumusoro ku 60 masekonzi refu mu yakatwasuka maumbirwo.",
    "notes": "KuroMapfupi automatically supports seamless looping playback with gapless mumhanzi synchronization.",
    "steps": [
      {
        "title": "Prepare a Vertical Vhidhiyo",
        "description": "Make chokwadi yako vhidhiyo ine a 9:16 yakatwasuka divi ratio (1080x1920 kujeka) ne a nguva kwete exceeding 60 masekonzi.",
        "keywords": [
          "9:16 Vertical Format",
          "1080x1920",
          "60 Yechipiri Limit"
        ]
      },
      {
        "title": "Isa nemukati Gadzira Mapfupi Menyu",
        "description": "Dzvanya re Wedzera (+) bhatani pa re huru kufamba bhara, ipapo sarudza Gadzira KuroMapfupi.",
        "keywords": [
          "Wedzera (+) Bhatani",
          "KuroMapfupi"
        ]
      },
      {
        "title": "Include Relevant Hashtags",
        "description": "Sanganisira re #KuroShorts hashtag ne anime chikamu mu re tsananguro saka yako vhidhiyo ndi yakakurudzirwa pa vaoni' Mapfupi feed.",
        "keywords": [
          "#KuroMapfupi",
          "Mapfupi Feed",
          "Anime Chikamu"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "Gwara ku Kugadzira ne Gadziriro Eye-Catching Anime Mifananidzo midiki",
    "summary": "Re mufananidzo mudiki ndi re yekutanga element prospective vaoni ona pa re kumba feed. Pamusoro-mhando mifananidzo midiki ndi proven ku boost yako video's dzvanya-nemukati mwero (CTR).",
    "notes": "Avoid pasi-resolution images kana overly diki text so thumbnails remain crisp ne legible on smartphone screens.",
    "steps": [
      {
        "title": "Prepare a Pamusoro-Mhando Mufananidzo Faira",
        "description": "Gadzira a 1280x720 pixel mufananidzo (16:9 divi ratio) pasi 5 MB mu PNG kana WebP maumbirwo.",
        "keywords": [
          "1280x720",
          "16:9 Ratio",
          "PNG Maumbirwo"
        ]
      },
      {
        "title": "Isa re Mufananidzo mu re Studio Fomu",
        "description": "Mu re vhidhiyo isa tsananguro nhanho, dzvanya re Isa Yakagadzirwa Mufananidzo mudiki nzvimbo ne sarudza re mufananidzo kubva yako mudziyo kuchengetera.",
        "keywords": [
          "Yakagadzirwa Mufananidzo mudiki",
          "Studio Form"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "Optimization Strategy ye Anime Vhidhiyo Misoro, Chikamu Mateki, ne Tsananguro",
    "summary": "uchishandisa accurate anime mazwi akakosha mu misoro ne mateki helps re KuroTube algorithm kurudzira yako basa ku re chakarurama vateereri.",
    "notes": "Use re tsananguro ku list mugadziri social links, background mumhanzi credits, ne chapter timestamps.",
    "steps": [
      {
        "title": "Nyora a Informative Musoro",
        "description": "Sanganisira re anime musoro, chikamu nhamba kana vhidhiyo dingindira, ne yekuona mhando mateki sekuti as [60Fps] kana [Anime MV].",
        "keywords": [
          "Informative Musoro",
          "[60Fps]",
          "[Anime MV]"
        ]
      },
      {
        "title": "Sarudza a Relevant Chikamu",
        "description": "Sarudza re appropriate huru chikamu (Mumhanzi, Anime MV, Mitambo, Dzidziso, kana Exploration) kubva re chikamu dropdown menyu.",
        "keywords": [
          "Huru Chikamu",
          "Anime MV",
          "Mumhanzi"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "Anime Kodzero Mitemo, Kumashure Mumhanzi Licensing, ne re Contentid Sisitimu",
    "summary": "KuroTube upholds intellectual property kudzivirira ye anime studio licensors ne mumhanzi composers worldwide.",
    "notes": "A ContentID copyright claim will not restrict playback of your vhidhiyo unless re rights holder submits a specific takedown request.",
    "steps": [
      {
        "title": "Understand Fair Shandisa Mutemo",
        "description": "AMVs (Anime Mumhanzi Mavhidhiyo), ongororo, ne yekuona analyses ndi yakabvumidzwa as refu as ivo contain creative transformation ne ita kwete re-isa zvese anime zvikamu pasina mvumo.",
        "keywords": [
          "Fair Shandisa",
          "Creative Transformation",
          "Kodzero"
        ]
      },
      {
        "title": "Automated Contentid Ongorora",
        "description": "Apo a vhidhiyo ndi yakaiswa, KuroTube's Contentid scanner matches inzwi kupikisa yedu licensing dura re data. Kana officially ine rezenisi mumhanzi ndi detected, a otomatiki kodzero tora ndi yakagoverwa ne re rights holder.",
        "keywords": [
          "Contentid",
          "Kodzero Claim",
          "Mumhanzi Rezenisi"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "Oga Scheduling Vhidhiyo Publish Dates ne Nguva",
    "summary": "Isa yakawanda mavhidhiyo pamusoro re weekend ne isa automated kuburitsa zvirongwa saka yako migero stays consistent yese zuva.",
    "steps": [
      {
        "title": "Vhura re Kuoneka Nhanho Apo Isaing",
        "description": "Mu re Studio Isa Vhidhiyo fomu, proceed ku re yekupedzisira Kuoneka danho.",
        "keywords": [
          "Publish Schedule",
          "Visibility"
        ]
      },
      {
        "title": "Set Zuva, Nguva, ne Nguva Zone",
        "description": "Sarudza re Ronga sarudzo, isa re zuva ne optimal kuburitsa awa ye yako vateereri, ipapo dzvanya Chengetedza Ronga.",
        "keywords": [
          "Otomatiki Publish",
          "Studio Calendar"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "Gadziriro Kumusoro a Kutanga ye Mumhanzi Vhidhiyo Kuburitsa kana Yakakosha Zvikamu",
    "summary": "Kutanga pairs a itsva vhidhiyo launch ne rarama hurukuro ne a yefirimu kuverenga pasi, turning re kuburitsa mu a yakagoverwa theater event ne yako nharaunda.",
    "steps": [
      {
        "title": "Ronga re Vhidhiyo ne Tarisa Isa as Kutanga",
        "description": "Mu re isa Kuoneka menyu, sarudza Ronga ne tarisa re Isa as Kutanga bhokisi.",
        "keywords": [
          "Set Kutanga",
          "Countdown"
        ]
      },
      {
        "title": "Sarudza a Kuverenga pasi Dingindira ne Govera re Chinongedzo",
        "description": "Sarudza a 2-miniti yekuona kuverenga pasi dingindira ne govera re ona peji chinongedzo pamberi re event begins.",
        "keywords": [
          "Countdown Dingindira",
          "Ona Peji"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "Isaing Yakawanda-Mutauro Zvinyorwa pasi Mafaira mu SRT, VTT, kana ASS Maumbirwo",
    "summary": "Tsigiro yepasi rose audiences ne attaching yakawanda zvinyorwa pasi mafaira translated mu yakasiyana mitauro.",
    "steps": [
      {
        "title": "Vhura re Mazwi Menyu mu Studio Vhidhiyo Tsananguro",
        "description": "Go ku Mugadziri Studio > Zvirimo, sarudza re inodiwa vhidhiyo, ne dzvanya re Mazwi tebhu.",
        "keywords": [
          "Isa SRT",
          "ASS Subtitle",
          "VTT"
        ]
      },
      {
        "title": "Wedzera Mutauro ne Isa Zvinyorwa Faira",
        "description": "Dzvanya Wedzera Mutauro, sarudza re chinangwa mutauro, ne isa re nguva-synced .srt kana .vtt faira.",
        "keywords": [
          "Multi-Mutauro",
          "Nguva Sync"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "Kuwedzera Vhidhiyo Chapters (Nguva) mu Tsananguro ye Nyore Kufamba",
    "summary": "Kuwedzera sequential nguva mu re vhidhiyo tsananguro oga splits re mutambi scrubber mu chenesa chitsauko zvikamu.",
    "steps": [
      {
        "title": "Tanga re Nguva Rondedzero pa 00:00",
        "description": "Mu re Studio vhidhiyo tsananguro bhokisi, tanga re yekutanga rondedzero mutsara ne 00:00 yakatevedzerwa ne re kuvhura chitsauko musoro.",
        "keywords": [
          "00:00",
          "Vhidhiyo Chapters"
        ]
      },
      {
        "title": "Sanganisira pa Shoma kwazvo Tatu Sequential Nguva",
        "description": "Simbisa yese chitsauko ndi pa shoma kwazvo 10 masekonzi refu ne listed mu kukwira chronological kurongeka (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "Chapter Kurongeka",
          "Vhidhiyo Tsananguro"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "Kugadzirisa Pera Zvidzitiro ku Kurudzira Inotevera Mavhidhiyo",
    "summary": "Shandisa re yekupedzisira 5 ku 20 masekonzi ye a vhidhiyo ku kuratidza a Nyorera bhatani pamwe ne zvinongedzo ku yako imwe rondedzero kana mavhidhiyo.",
    "steps": [
      {
        "title": "Vhura re Pera Chidzitiro Mupepeti mu Studio",
        "description": "Sarudza a vhidhiyo pa shoma kwazvo 25 masekonzi refu mu Mugadziri Studio, ipapo vhura Mupepeti > Pera Chidzitiro.",
        "keywords": [
          "Pera Chidzitiro",
          "Outro Cards"
        ]
      },
      {
        "title": "Wedzera Vhidhiyo, Rondedzero Yekutamba, kana Nyorera Elements",
        "description": "Sarudza a iripo template marongero, gadzirisa re kadhi positions, ne dzvanya Chengetedza.",
        "keywords": [
          "Nyorera Element",
          "Card Templates"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "Gadziriro a Migero Trailer ye Itsva Vashanyi",
    "summary": "Oga kuratidza a introduction vhidhiyo kana yako zvakanakisisa basa pa re chaizvo pamusoro ye yako migero peji.",
    "steps": [
      {
        "title": "Vhura Migero Customization mu Studio",
        "description": "Go ku Mugadziri Studio > Customization > Marongero.",
        "keywords": [
          "Migero Trailer",
          "Migero Marongero"
        ]
      },
      {
        "title": "Sarudza Trailer ne Zvakasarudzwa Vhidhiyo ye Vatevedzeri",
        "description": "Pa imwe vhidhiyo ye isina-yakanyoreswa vashanyi ne imwe zvitsva simbisa vhidhiyo ye returning vatevedzeri.",
        "keywords": [
          "Itsva Vashanyi",
          "Returning Subscribers"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "Kutonga Yakamirira kana Isina kupera Vhidhiyo Isa Zvakanyorwa",
    "summary": "Mavhidhiyo zvakadaro uploading kana missing inodiwa data ndi oga zvasachengetedzwa as Zvakanyorwa kusvika imi ndi yagadzirira ku publish ivo.",
    "steps": [
      {
        "title": "Kupinda re Zvakanyorwa Sefa mu Zvirimo",
        "description": "Vhura Mugadziri Studio > Zvirimo ne sefa re kuoneka mamiriro ku Zvakanyorwa.",
        "keywords": [
          "Isa Drafts",
          "Zvirimo Status"
        ]
      },
      {
        "title": "Tangazve Kugadzirisa kana Dzima Zvakanyorwa",
        "description": "Dzvanya re yakanyorwa musoro ku pedzisa filling mu re tsananguro, mufananidzo mudiki, ne publication ronga.",
        "keywords": [
          "Pedza Metadata",
          "Dzima Yakanyorwa"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "Kuvandudza Misoro, Tsananguro, ne Mifananidzo midiki Mushure Publishing",
    "summary": "Optimize data kana edza updated mifananidzo midiki chero nguva a yakaburitswa video's dzvanya-nemukati mwero ine kamuri ku grow.",
    "steps": [
      {
        "title": "Sarudza re Vhidhiyo kubva Studio Zvirimo Rondedzero",
        "description": "Vhura Mugadziri Studio > Zvirimo ne dzvanya re Gadzirisa (penzura) chiratidzo pa re chinangwa vhidhiyo.",
        "keywords": [
          "Gadzirisa Vhidhiyo",
          "CTR Optimization"
        ]
      },
      {
        "title": "Vandudza Data ne Dzvanya Chengetedza",
        "description": "Swap re mufananidzo mudiki mufananidzo kana refine re musoro, ipapo dzvanya Chengetedza mu re pamusoro-chakarurama kona. Changes shandisa pasina resetting ona counts.",
        "keywords": [
          "Chinja Mufananidzo mudiki",
          "Chengetedza Changes"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "Trimming Tanga, Middle, kana Pera Vhidhiyo Zvikamu nemukati Studio Mupepeti",
    "summary": "Bvisa overly refu kumirira zvidzitiro kana posita-livestream mistakes pasina having ku dzima ne re-isa yako vhidhiyo.",
    "steps": [
      {
        "title": "Vhura Cheka & Cheka Tool mu Studio",
        "description": "Go ku vhidhiyo tsananguro mu Mugadziri Studio ne sarudza Mupepeti > Cheka & Cheka.",
        "keywords": [
          "Cheka & Cheka",
          "Vhidhiyo Editor"
        ]
      },
      {
        "title": "Mark Ranges ku Bvisa ne Process",
        "description": "Dhonza re bhuruu cheka mibato kana gadzira middle splits, tarisa kare re result, ne dzvanya Chengetedza ku reprocess pa re sevha.",
        "keywords": [
          "Middle Cheka",
          "Sevha Kugadzirisa"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "Kushandisa Zera Restrictions (18+) ne Vateereri Labeling",
    "summary": "Simbisa mature-themed anime, intense zvinotyisa, kana graphic chiito zviitiko ndi labeled accurately ye nharaunda compliance.",
    "steps": [
      {
        "title": "Vhura re Vateereri Chikamu mu Isa Tsananguro",
        "description": "Mu re Studio isa/gadzirisa fomu, skrola pasi ku re Vateereri & Zera Kuganhurira chikamu.",
        "keywords": [
          "Zera Kuganhurira",
          "18+ Zvirimo"
        ]
      },
      {
        "title": "Sarudza Mature Vateereri Chete",
        "description": "Batidza re sarudzo ku ganhurira yako vhidhiyo ku vaoni aged 18 ne pamusoro apo appropriate.",
        "keywords": [
          "Nharaunda Compliance",
          "Zera Sefa"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "Kuwedzera Yakabhadharwa Promotion ne Sponsorship Kuratidza Mavara",
    "summary": "Muoni transparency ndi inodiwa chero nguva yako vhidhiyo includes yakabhadharwa product ongororo, game sponsorships, kana endorsements.",
    "steps": [
      {
        "title": "Vhura Yepamusoro Options mu Vhidhiyo Tsananguro",
        "description": "Vhura re Gadzirisa Vhidhiyo peji mu Studio ne dzvanya Ratidza Zvimwe.",
        "keywords": [
          "Yakabhadharwa Promotion",
          "Sponsorship"
        ]
      },
      {
        "title": "Tarisa Yangu Vhidhiyo Contains Yakabhadharwa Promotion",
        "description": "Batidza re kuratidza checkbox saka a brief chiziviso bhena inooneka pa re tanga ye kutamba.",
        "keywords": [
          "Sponsor Kuratidza",
          "Transparency"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "Kunzwisisa re Views, Ona Nguva, ne Mtevedzeri Growth Kuongorora Dhibhodhi",
    "summary": "Tevera yako migero growth mu yechokwadi nguva nemukati kiyi metric charts mu re Mugadziri Studio dhibhodhi.",
    "steps": [
      {
        "title": "Vhura re Kuongorora Tebhu mu Mugadziri Studio",
        "description": "Dzvanya re Kuongorora menyu pa yako migero ku ona a 28-zuva kuita overview.",
        "keywords": [
          "Migero Kuongorora",
          "Ona Maawa"
        ]
      },
      {
        "title": "Compare 7, 28, kana 90-Zuva Ranges",
        "description": "Shandisa re zuva-nzvimbo sarudzo mu re pamusoro-chakarurama kona ku evaluate sei yese isa drives mtevedzeri spikes.",
        "keywords": [
          "Key Metrics",
          "Subscriber Growth"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "Kuverenga Vateereri Kuchengeta Graphs ne Donhedza-dzima Mapoinzi",
    "summary": "Re kuchengeta curve highlights re chaiyo masekonzi kupi vaoni svetuka ahead, tamba zvakare, kana leave yako vhidhiyo.",
    "steps": [
      {
        "title": "Sarudza a Chaiyo Vhidhiyo mu Kuongorora",
        "description": "Vhura Kuongorora > Zvirimo ne sarudza a zvese-kureba vhidhiyo ku ongorora kuchengeta tsananguro.",
        "keywords": [
          "Retention Graph",
          "Drop-dzima"
        ]
      },
      {
        "title": "Identify Peaks ne Valleys pa re Chati",
        "description": "Dzvanya spike mapoinzi ku spot re zvizhinji replayed zviitiko ne improve sections kupi vaoni commonly donhedza dzima.",
        "keywords": [
          "Pamusoro Moments",
          "Zvirimo Ongororo"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "Analyzing Vateereri Demographics ne Inoshanda Muoni Maawa",
    "summary": "Dzidza zera brackets, geographic regions, ne re pamusoro maawa apo yako vatevedzeri ndi zvizhinji inoshanda pa KuroTube.",
    "steps": [
      {
        "title": "Vhura re Vateereri Sub-tebhu mu Kuongorora",
        "description": "Pa re Mugadziri Studio Kuongorora peji, chinja re pamusoro tebhu ku Vateereri.",
        "keywords": [
          "Vateereri Demographics",
          "Inoshanda Maawa"
        ]
      },
      {
        "title": "Ongororo re Muoni Inoshanda Nguva Heatmap",
        "description": "Tarisa pa re darkest pepuru mabhara pa re \"Apo Yako Vaoni Ndi pa KuroTube\" chati ku sarudza optimal isa nguva.",
        "keywords": [
          "Heatmap",
          "Optimal Isa Schedule"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "Exporting Migero Kuongorora Reports as Csv ne Spreadsheets",
    "summary": "Dhawunirodha pedza vhidhiyo kuita tables ye sponsor decks kana production timu archives.",
    "steps": [
      {
        "title": "Pinda Studio Kuongorora Yepamusoro Modhi",
        "description": "Vhura Kuongorora mu Mugadziri Studio ne sarudza Ona Zvimwe / Yepamusoro Modhi.",
        "keywords": [
          "Csv Export",
          "Sponsor Mhan'ara"
        ]
      },
      {
        "title": "Dzvanya re Tuma kunze Chiratidzo mu re Pamusoro Chakarurama",
        "description": "Sarudza Csv (.csv) maumbirwo ku dhawunirodha pa-vhidhiyo metric kutsanangura ye yako selected zuva nzvimbo.",
        "keywords": [
          "Vhidhiyo Metrics",
          "Dhawunirodha Mhan'ara"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "Starting a Rarama Tepfyenura ye Gameplay kana Drawing Zvikamu",
    "summary": "Interact rarama ne re anime fani nharaunda nemukati rarama kutepfenyura kumusoro ku 1080p 60Fps.",
    "prerequisites": "Yakasimbiswa akaundi ne kwete inoshanda guideline kurova mu re yapfuura 90 mazuva.",
    "steps": [
      {
        "title": "Vhura Go Rarama kubva re Gadzira (+) Bhatani",
        "description": "Dzvanya re Wedzera (+) bhatani ne sarudza Go Rarama, kana gadzirisa yako Tepfyenura Kiyi kubva re Studio dhibhodhi.",
        "keywords": [
          "Rarama Kutepfenyura",
          "Tepfyenura Key"
        ]
      },
      {
        "title": "Configure Musoro, Chikamu, ne RTMP Software",
        "description": "Kopa re Sevha Kero ne Tepfyenura Kiyi mu OBS Studio kana sarudza yako foni kamera ku go rarama pakarepo.",
        "keywords": [
          "OBS Studio",
          "RTMP",
          "60Fps Rarama"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "Kugadzirisa Yepamusoro-Pasi Kunonoka ye Rarama Kutepfenyura",
    "summary": "Minimize re kunonoka pakati pe yako mic inzwi ne muoni responses mu Rarama Hurukuro ku pasi 2 masekonzi.",
    "steps": [
      {
        "title": "Vhura re Rarama Kudzora Kamuri mu Studio",
        "description": "Pamberi kudzvanya Go Rarama, skrola ku Tepfyenura Magadzirirwo mu re Rarama Kudzora Kamuri.",
        "keywords": [
          "Ultra-Pasi Latency",
          "Rarama Kudzora Kamuri"
        ]
      },
      {
        "title": "Sarudza re Ultra-Pasi Latency Option",
        "description": "Sarudza Yepamusoro-Pasi Kunonoka ye snappy yechokwadi-nguva hurukuro interaction, kana Zvakajairika Kunonoka kana prioritizing 4K yekuona sharpness.",
        "keywords": [
          "Nekukurumidza Response",
          "Rarama Hurukuro"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "Kutonga Otomatiki VOD Archives Mushure a Rarama Tepfyenura Ends",
    "summary": "Chengetedza rarama tepfyenura recordings as VOD mavhidhiyo saka vaoni ani missed re tepfyenura anogona ona pa demand.",
    "steps": [
      {
        "title": "Isa Posita-Tepfyenura Chengeta ku Pachena kana Isina kunyorwa",
        "description": "Mu re Rarama Kudzora Kamuri, isa posita-tepfyenura kuoneka ku Isina kunyorwa kana imi plan ku cheka re kutanga pamberi making it pachena.",
        "keywords": [
          "VOD Chengeta",
          "Post-Rarama"
        ]
      },
      {
        "title": "Mirira ye Hurukuro Tamba zvakare Kugadzirisa",
        "description": "Rarama hurukuro logs oga wiriranisa ne re VOD tamba zvakare mukati a vashoma maminitsi mushure re tepfyenura ends.",
        "keywords": [
          "Hurukuro Tamba zvakare",
          "VOD"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "Disputing a Erroneous Contentid Kodzero Tora",
    "summary": "Kana yako vhidhiyo inoshandisa royalty-yemahara kana properly ine rezenisi inzwi zvakadaro receives a inaccurate tora, tumira a dispute zvakananga mu Studio.",
    "steps": [
      {
        "title": "Vhura Tora Tsananguro pa re Affected Vhidhiyo",
        "description": "Mu Mugadziri Studio > Zvirimo, dzvanya re Kodzero Tora bheji mu re Restrictions column ne sarudza Ona Tsananguro.",
        "keywords": [
          "Contentid Dispute",
          "Claim Kukwidza"
        ]
      },
      {
        "title": "Sarudza Dispute Chikonzero ne Namatira Rezenisi",
        "description": "Sarudza \"Ini bata a ye pamutemo rezenisi\" kana \"Yepakutanga basa\", namatira yako rezenisi proof kodhi, ne tumira.",
        "keywords": [
          "Rezenisi Proof",
          "Royalty-Yemahara"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "Kunzwisisa Kodzero Kurova vs. Yakajairika Claims",
    "summary": "Nzwisisa re zviri pamutemo implications ne kudzorera matanho kana yako migero receives a ye pamutemo kodzero takedown strike.",
    "steps": [
      {
        "title": "Tarisa re Kurova Pani mu Studio Dhibhodhi",
        "description": "Vhura re Mugadziri Studio Dhibhodhi ku tarisa ye chero inoshanda kurova ne yavo expiration dates.",
        "keywords": [
          "Kodzero Strike",
          "Inoshanda Strike"
        ]
      },
      {
        "title": "Pedza Kodzero School kana Chikumbiro Retraction",
        "description": "Kurova yekupedzisira 90 mazuva kana anogona iva cleared sooner kana re claimant retracts re chiziviso kana a kukwidza ndi upheld.",
        "keywords": [
          "90 Mazuva",
          "Claim Retraction"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "uchishandisa re KuroTube Royalty-Yemahara Inzwi Raibhurari (KuroAudio Raibhurari)",
    "summary": "Dhawunirodha hundreds ye yemahara lo-fi instrumentals, anime orchestral nzira, ne inzwi mhedzisiro ne zero kodzero tora worries.",
    "steps": [
      {
        "title": "Vhura Inzwi Raibhurari mu Mugadziri Studio",
        "description": "Vhura Mugadziri Studio ne sarudza re mumhanzi chinyorwa chiratidzo (Inzwi Raibhurari) kubva re kufamba menyu.",
        "keywords": [
          "KuroAudio Raibhurari",
          "Royalty-Yemahara"
        ]
      },
      {
        "title": "Sefa ne Mood ne Dhawunirodha Nzira",
        "description": "Sefa ne genre, tempo, kana mood, tarisa kare re tevera, ne dhawunirodha pamusoro-mhando WAV kana MP3 inzwi mafaira.",
        "keywords": [
          "Anime Lo-fi",
          "Inzwi Mhedzisiro"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "uchishandisa Yepakutanga Tsananguro Templates ku Kumhanya Kumusoro Isas",
    "summary": "Isa yepakutanga zvinyorwa sekuti as donation zvinongedzo, giya credits, ne yakajairika hashtags ku pre-fill pa yese itsva vhidhiyo isa.",
    "steps": [
      {
        "title": "Go ku Studio Magadzirirwo > Isa Defaults",
        "description": "Vhura Mugadziri Studio > Magadzirirwo (giya chiratidzo) ne sarudza re Isa Defaults tebhu.",
        "keywords": [
          "Isa Defaults",
          "Tsananguro Template"
        ]
      },
      {
        "title": "Chengetedza Yepakutanga Tsananguro ne Kuoneka",
        "description": "Fill mu yako tsananguro boilerplate, sarudza yako yepakutanga chikamu ne mutauro, ipapo dzvanya Chengetedza.",
        "keywords": [
          "Yepakutanga Hashtags",
          "Automation"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "Kuwedzera Ruzivo Makadhi Panguva Vhidhiyo Kutamba",
    "summary": "Ratidza a subtle inoyangarara chinongedzo mu re pamusoro-chakarurama kona ye re vhidhiyo chero nguva imi reference a yapfuura chikamu kana zvine hukama rondedzero yekutamba.",
    "steps": [
      {
        "title": "Sarudza Makadhi mu re Studio Vhidhiyo Mupepeti",
        "description": "Vhura vhidhiyo tsananguro > Mupepeti > Ruzivo Makadhi.",
        "keywords": [
          "Ruzivo Cards",
          "Floating Zvinongedzo"
        ]
      },
      {
        "title": "Isa Chitarisiko Nguva ne Yakabatanidzwa Zvirimo",
        "description": "Move re playhead ku re chaiyo moment imi taura re reference, sarudza a Vhidhiyo kana Rondedzero Yekutamba, ne chengetedza.",
        "keywords": [
          "Trigger Timestamp",
          "Vhidhiyo Reference"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "Kugadzira Migero Sections ku Organize Iwer Migero Kumba",
    "summary": "Chengeta yako migero homepage neatly organized ne dedicated shelves ye Anime MVs, KuroMapfupi, Zvinozivikanwa Nhevedzano, ne Zvitsva Zvaiswa.",
    "steps": [
      {
        "title": "Vhura Marongero Customization mu Studio",
        "description": "Famba ku Mugadziri Studio > Customization > Marongero > Zvakasarudzwa Sections.",
        "keywords": [
          "Sections",
          "Migero Kumba"
        ]
      },
      {
        "title": "Wedzera ne Reorder Zvirimo Shelves",
        "description": "Dzvanya Wedzera Chikamu, sarudza a chikamu kana rondedzero yekutamba, ipapo dhonza re mubato ku rearrange mutsara kurongeka.",
        "keywords": [
          "Reorder Rows",
          "Zvakasarudzwa Mazita Ekutamba"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "Managing Vhidhiyo Visibility: Pachena, Isina kunyorwa, ne Yakavanzika",
    "summary": "Know apo ku shandisa Isina kunyorwa ye chinongedzo-chete kutarisa kare versus Yakavanzika ye yemukati migero archives.",
    "steps": [
      {
        "title": "Sarudza Kuoneka Mamiriro Apo Isaing kana Kugadzirisa",
        "description": "Vhura re Kuoneka dropdown pa re vhidhiyo tsananguro peji mukati Mugadziri Studio.",
        "keywords": [
          "Pachena",
          "Isina kunyorwa",
          "Yakavanzika"
        ]
      },
      {
        "title": "Shandisa re Kuoneka Iyo Fits Iwer Needs",
        "description": "Sarudza Pachena ye tsvaga discovery, Isina kunyorwa ye chinongedzo-yakagoverwa client kutarisa kare, kana Yakavanzika saka chete yako akaundi anogona ona it.",
        "keywords": [
          "Isina kunyorwa",
          "Client Preview"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "Gwara ku uchishandisa Danmaku (Yechokwadi-Nguva Inoyangarara Chidzitiro Makomendi)",
    "summary": "Danmaku rega muoni makomendi glide zvakananga mhiri re vhidhiyo furemu pa chaiyo nguva, kugadzira a exciting yakagoverwa ona-bato atmosphere.",
    "notes": "Danmaku comments are moderated automatically ku prevent profanity kana spam from obstructing re vhidhiyo.",
    "steps": [
      {
        "title": "Chinja Pa Danmaku Chidzitiro Chifukidzo",
        "description": "Dzvanya re Danmaku kutaura-bubble chiratidzo pa re pasi mutambi bhara ku ratidza kana vanza inoyangarara makomendi.",
        "keywords": [
          "Danmaku Chinja",
          "Floating Makomendi",
          "Mutambi Bar"
        ]
      },
      {
        "title": "Tumira Iwer Danmaku Komendi",
        "description": "Mhando yako meseji kana maitiro mu re Danmaku yekupinda munda pasi re vhidhiyo ne dzvanya Tumira. Iwer komendi scrolls mhiri pa iyo chaiyo nguva.",
        "keywords": [
          "Danmaku Input",
          "Yechokwadi-Nguva Maitiro",
          "Vhidhiyo Timestamp"
        ]
      },
      {
        "title": "Customize Danmaku Density ne Kumhanya",
        "description": "Go ku Magadzirirwo > Danmaku Magadzirirwo ku gadzirisa zvinyorwa kusajeka, skrola kumhanya, ne hukuru inooneka rows.",
        "keywords": [
          "Zvinyorwa Kusajeka",
          "Scroll Kumhanya",
          "Max Rows"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "Komendi Kutonga, Spoiler Mateki, ne Profanity Filtering",
    "summary": "Vagadziri na zvese kudzora ku chengeta komendi sections chenesa, welcoming, ne yemahara kubva unwanted anime spoilers.",
    "notes": "Viewers can also vanza [SPOILER]-tagged comments by enabling anti-spoiler protection in their mbiri settings.",
    "steps": [
      {
        "title": "Vhura Mugadziri Nharaunda Magadzirirwo",
        "description": "Go ku KuroCreator Studio > Magadzirirwo > Nharaunda Filters.",
        "keywords": [
          "KuroCreator Studio",
          "Nharaunda Filters"
        ]
      },
      {
        "title": "Wedzera Yakavharwa Mazwi",
        "description": "Wedzera hunhu chakavanzika mazwi akakosha kana isina kukodzera mitemo ku re otomatiki rondedzero yakavharwa.",
        "keywords": [
          "Yakavharwa Mazwi",
          "Spoiler Sefa",
          "Blocklist"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "Reporting Negative Makomendi, Hate Speech, ne Spam",
    "summary": "KuroTube ndi yakavakwa pa mutual respect. Vashandisi anogona mhan'ara kushungurudza, scams, kana hate kutaura ye kurudziro kutonga.",
    "notes": "Reporter identities remain strictly confidential ne are kwete disclosed ku re reported akaundi.",
    "steps": [
      {
        "title": "Vhura re Menyu pa re Chinangwa Komendi",
        "description": "Dzvanya re yakatwasuka tatu-doti chiratidzo padivi re komendi imi da ku mhan'ara.",
        "keywords": [
          "Three Dots",
          "Komendi Menyu"
        ]
      },
      {
        "title": "Sarudza a Mhan'ara Reason",
        "description": "Sarudza a infringement chikamu: Spam kana Kunyengedza, Hate Kutaura, Unmarked Chakavanzika, kana Kushungurudza.",
        "keywords": [
          "Mhan'ara Reason",
          "Spam",
          "Hate Speech"
        ]
      },
      {
        "title": "Submit Mhan'ara ku Moderators",
        "description": "Dzvanya Tumira Mhan'ara. KuroTube vatariri ongororo ne tora chiito mukati 24 maawa.",
        "keywords": [
          "Submit Mhan'ara",
          "Kuroteam Kutonga"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "Pinning a Pamusoro Komendi pa Iwer Migero Vhidhiyo",
    "summary": "Vagadziri anogona pin a yakakosha komendi pa re pamusoro ye re thread ye corrections, credit zvinongedzo, kana announcements.",
    "steps": [
      {
        "title": "Locate re Komendi ku Pin",
        "description": "Vhura re komendi thread pa yako migero vhidhiyo ne dzvanya re tatu-doti chiratidzo padivi re komendi.",
        "keywords": [
          "Pin Komendi",
          "Pamusoro Komendi"
        ]
      },
      {
        "title": "Sarudza Pin",
        "description": "Simbisa pinning. Chete imwe komendi anogona iva yakapiniwa pa vhidhiyo pa a nguva.",
        "keywords": [
          "Pamusoro Komendi",
          "Simbisa"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "Giving a Mugadziri Moyo ne Replying ku Vaoni",
    "summary": "Simbisa yakanaka kwazvo muoni makomendi uchishandisa re Mugadziri Moyo bheji featuring yako migero mufananidzo wembiri.",
    "steps": [
      {
        "title": "Dzvanya re Moyo Chiratidzo Pasi a Muoni Komendi",
        "description": "Apo yakasainwa mu as re migero muridzi, dzvanya re moyo chiratidzo inotevera ku re thumbs-kumusoro bhatani.",
        "keywords": [
          "Mugadziri Heart",
          "Appreciation"
        ]
      },
      {
        "title": "Otomatiki Chiziviso ku re Muoni",
        "description": "Re commenter receives a chiziviso showing yavo komendi yaive hearted ne re mugadziri.",
        "keywords": [
          "Heart Chiziviso",
          "Interaction"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "Kugadzira Zvinyorwa, Mufananidzo, ne GIF Zvinyorwa mu Iwer Migero Nharaunda Tebhu",
    "summary": "Govera shure-re-zviitiko zvinovandudzwa, artwork sketches, kana memes ne vatevedzeri pasina uploading a zvese vhidhiyo.",
    "steps": [
      {
        "title": "Vhura re Nharaunda Tebhu pa Iwer Migero",
        "description": "Vhura Iwer Migero, chinja ku re Nharaunda tebhu, ne dzvanya Gadzira Posita.",
        "keywords": [
          "Nharaunda Tebhu",
          "GIF Zvinyorwa"
        ]
      },
      {
        "title": "Namatira Mifananidzo kana GIFs ne Publish",
        "description": "Nyora yako vandudza, namatira kumusoro ku 5 mifananidzo kana inofamba GIFs, ne dzvanya Posita.",
        "keywords": [
          "Nharaunda Mifananidzo",
          "Migero Updates"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "Kumhanya Zvinyorwa ne Mufananidzo Polls mu re Nharaunda Tebhu",
    "summary": "Let yako vateereri vote pa ipi anime musoro imi inofanira ongororo inotevera ne pakarepo polls.",
    "steps": [
      {
        "title": "Sarudza Vhoti Modhi mu Nharaunda Composer",
        "description": "Pa yako migero Nharaunda tebhu, dzvanya re Vhoti chiratidzo mu re pasi bhara rezvishandiso.",
        "keywords": [
          "Nharaunda Poll",
          "Voting"
        ]
      },
      {
        "title": "Wedzera 2 ku 5 Options ne Publish",
        "description": "Pinda yako mubvunzo ne kumusoro ku 5 choices (ne zvingasarudzwa mifananidzo), ipapo dzvanya Posita.",
        "keywords": [
          "Mufananidzo Poll",
          "Mhinduro Choices"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "Kubatidza Zvishoma nezvishoma Modhi mu Rarama Hurukuro",
    "summary": "Dzivirira hurukuro flooding apo thousands ye vaoni taura simultaneously ne kuwedzera a nguva yekumirira pakati pe meseji.",
    "steps": [
      {
        "title": "Vhura Hurukuro Magadzirirwo mu Rarama Kudzora Kamuri",
        "description": "Mu Rarama Kutepfenyura kana Kutanga zvidzoreso, dzvanya re giya chiratidzo mukati re Rarama Hurukuro pani.",
        "keywords": [
          "Zvishoma nezvishoma Modhi",
          "Rarama Hurukuro"
        ]
      },
      {
        "title": "Sarudza re Cooldown Nguva mu Masekonzi",
        "description": "Chinja pa Zvishoma nezvishoma Modhi ne sarudza 5s, 15s, 30s, kana 60s pakati pe meseji.",
        "keywords": [
          "Meseji Interval",
          "Rarama Kutonga"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "Kubatidza Vatevedzeri-Chete Rarama Hurukuro",
    "summary": "Chengeta rarama conversations focused ne yakachengetedzwa kubva spam bots ne restricting hurukuro ku migero vatevedzeri.",
    "steps": [
      {
        "title": "Vhura Rarama Hurukuro Participant Magadzirirwo",
        "description": "Dzvanya re tatu-doti menyu pa re pamusoro ye re rarama hurukuro bhokisi panguva a tepfyenura.",
        "keywords": [
          "Subscribers Chete",
          "Anti-Bot"
        ]
      },
      {
        "title": "Chinja Pa Vatevedzeri-Chete Modhi & Shoma kwazvo Nguva",
        "description": "Sarudza Vatevedzeri Chete ne isa re shoma kwazvo subscription zera (sekuti as 10 maminitsi kana 1 zuva).",
        "keywords": [
          "Subscription Requirement",
          "Inotungamirirwa Hurukuro"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "Assigning Nharaunda Vatariri ku Supervise Rarama Hurukuro",
    "summary": "Grant trusted nharaunda nhengo mvumo ku bvisa mutemo-breaking meseji kana timeout spammers.",
    "steps": [
      {
        "title": "Wedzera a Mushandisi Mubato ku re Mutariri Rondedzero",
        "description": "Go ku Mugadziri Studio > Magadzirirwo > Nharaunda > Moderators.",
        "keywords": [
          "Hurukuro Mutariri",
          "Wrench Chiratidzo"
        ]
      },
      {
        "title": "Sarudza Yakajairika kana Kutonga Mutariri",
        "description": "Namatira yavo migero Kero kana @mubato. Vatariri kuratidza a yakakosha bhuruu bheji padivi yavo zita mu rarama hurukuro.",
        "keywords": [
          "Mutariri Bheji",
          "Timeout"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "uchishandisa [Chakavanzika] Mateki ne Chikamu Discussion Etiquette",
    "summary": "Chengetedza vaoni ani na kwete yakatariswa re zvitsva chikamu zvakadaro ne marking plot tsananguro ne chakavanzika mateki.",
    "steps": [
      {
        "title": "Tanga Makomendi ne re [Chakavanzika] Teki",
        "description": "Mhando [Chakavanzika] pa re beginning ye yako komendi pamberi writing zvitsva anime kana manga plot tsananguro.",
        "keywords": [
          "Spoiler Teki",
          "Nharaunda Etiquette"
        ]
      },
      {
        "title": "Zvinyorwa Oga Blurs Kusvika Tapped",
        "description": "Iwer komendi renders shure a dzvanya-ku-ratidza chifukidzo saka vaoni ndi kwete spoiled accidentally.",
        "keywords": [
          "Blur Overlay",
          "Tap ku Ratidza"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "Kubatidza Yako Anti-Chakavanzika Kudzivirira mu Makomendi & Danmaku",
    "summary": "Oga vanza chakavanzika-yakamakwa makomendi ne yakavharwa mazwi akakosha apo catching kumusoro pa iri kuitika anime nhevedzano.",
    "steps": [
      {
        "title": "Vhura Chakavanzika & Nharaunda Magadzirirwo",
        "description": "Go ku Magadzirirwo > Chakavanzika & Data > Anti-Spoiler Sefa.",
        "keywords": [
          "Anti-Spoiler",
          "Muoni Protection"
        ]
      },
      {
        "title": "Chinja Pa Chakavanzika-Yemahara Modhi",
        "description": "Chinja pa Vanza Chakavanzika Makomendi saka risky remarks stay collapsed kunze kwekunge imi sarudza ku ratidza ivo.",
        "keywords": [
          "Vanza Spoilers",
          "Collapsed Makomendi"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "Kuwedzera Inodyidzana Nguva Mukati Makomendi",
    "summary": "Chinongedzo chaiyo chiitiko nguva mu yako makomendi saka readers anogona svetuka zvakananga ku iyo moment mu imwe dzvanya.",
    "steps": [
      {
        "title": "Mhando MM:SS Nguva Maumbirwo mu Iwer Komendi",
        "description": "Nyora nguva kuda 03:45 kana 12:08 mukati yako komendi zvinyorwa.",
        "keywords": [
          "Komendi Timestamp",
          "Maumbirwo 03:45"
        ]
      },
      {
        "title": "Posita ku Convert mu Clickable Bhuruu Zvinongedzo",
        "description": "KuroTube turns nguva mu clickable bhuruu tsvaga zvinongedzo ye re vhidhiyo mutambi.",
        "keywords": [
          "Bhuruu Chinongedzo",
          "Svetuka Scene"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "Kuronga Bold, Italic, ne Strikethrough Zvinyorwa mu Makomendi",
    "summary": "Simbisa kiyi mapoinzi mu anime ongororo kana hurukuro quotes uchishandisa nyore zvinyorwa kuronga syntax.",
    "steps": [
      {
        "title": "Wrap Mazwi ne Kuronga Symbols",
        "description": "Wrap zvinyorwa ne asterisks (*bold*), underscores (_italic_), kana hyphens (-strikethrough-).",
        "keywords": [
          "Zvinyorwa Kuronga",
          "Bold Italic"
        ]
      },
      {
        "title": "Posita ne Simbisa Rendered Maitiro",
        "description": "Kamwe posted, yako komendi inoratidza ne re applied kuronga.",
        "keywords": [
          "Komendi Style",
          "Ongororo"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "Nguva Kunze ne Kuvanza Vashandisi Kubva Iwer Migero",
    "summary": "Chengeta hurukuro peaceful ne kuvanza disruptive vashandisi saka yavo makomendi kwete refu oneka pa yako mavhidhiyo.",
    "steps": [
      {
        "title": "Dzvanya Tatu Madoti pa re Disruptive Komendi",
        "description": "Vhura re options inotevera ku re mushandisi sending spam kana insults.",
        "keywords": [
          "Vhara Mushandisi",
          "Vanza Mushandisi"
        ]
      },
      {
        "title": "Sarudza Vanza Mushandisi kubva Migero",
        "description": "Sarudza Vanza Mushandisi kubva Migero. Yavo yeramangwana makomendi stay isingaoneki ku imwe vaoni pa yako mavhidhiyo.",
        "keywords": [
          "Migero Vanza",
          "Nharaunda Safety"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "Kutumira Tako Mascot Expression Zvinamira mu Rarama Hurukuro & Makomendi",
    "summary": "Ratidza yako enthusiasm uchishandisa ye pamutemo inofamba zvinamira ye Tako, re yakanaka bhuruu mascot, ne 12 maitiro.",
    "steps": [
      {
        "title": "Dzvanya re Chinamira Chiratidzo mu re Meseji Yekupinda Bhokisi",
        "description": "Mukati re komendi kana Rarama Hurukuro bhara, dzvanya re chinamira chiratidzo pa re chakarurama divi.",
        "keywords": [
          "Tako Zvinamira",
          "Mascot Expressions"
        ]
      },
      {
        "title": "Sarudza a Tako Chinamira ne Tumira",
        "description": "Sarudza maitiro sekuti as Love, Excited, Thumbs-Kumusoro, kana Surprised ku donhedza ivo mu hurukuro.",
        "keywords": [
          "Tako Chibi",
          "Rarama Hurukuro"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "Mentioning Vagadziri kana Vashandisi ne @mubato Mateki",
    "summary": "Teki shamwari kana vagadziri mu hurukuro saka ivo gamuchira zvakananga pindura zviziviso.",
    "steps": [
      {
        "title": "Mhando @ Tevedzeraed ne re Mubato Zita",
        "description": "Apo composing a komendi kana pindura, mhando @ yakatevedzerwa ne re yekutanga mavara ye re zita remushandisi.",
        "keywords": [
          "Taura",
          "@handle"
        ]
      },
      {
        "title": "Sarudza re Akaundi kubva Autocomplete",
        "description": "Dzvanya re inoenderana akaundi mu re popup rondedzero ku chinongedzo re taura chiziviso properly.",
        "keywords": [
          "Autocomplete",
          "Teki Chiziviso"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "Customizing Danmaku Mavara ne Chidzitiro Nzvimbo (Pamusoro/Pasi)",
    "summary": "Maitiro yako Danmaku meseji as yakapiniwa pamusoro/pasi mazwi ye shanduro manotsi kana yakakosha maitiro.",
    "steps": [
      {
        "title": "Dzvanya re Mavara Chiratidzo Padivi Danmaku Yekupinda",
        "description": "Apo kunyora a Danmaku komendi pasi re mutambi, dzvanya re ruvara mavara chiratidzo.",
        "keywords": [
          "Danmaku Mavara",
          "Zvinyorwa Nzvimbo"
        ]
      },
      {
        "title": "Sarudza Ruvara ne Kuratidza Modhi",
        "description": "Sarudza a zvinyorwa ruvara (chena, cyan, sakura, goridhe) ne sarudza Skrola, Yakagadziriswa Pamusoro, kana Yakagadziriswa Pasi modhi.",
        "keywords": [
          "Cyan",
          "Sakura",
          "Kuratidza Modhi"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "Reviewing Makomendi Yakabatwa ye Ongororo mu Mugadziri Studio",
    "summary": "Makomendi containing inofungidzirwa zvinongedzo kana sensitive mitemo ndi yakabatwa kusvika imi approve kana bvisa ivo.",
    "steps": [
      {
        "title": "Vhura Makomendi mu Mugadziri Studio",
        "description": "Go ku Mugadziri Studio > Nharaunda > Yakabatwa ye Ongororo tebhu.",
        "keywords": [
          "Held ye Ongororo",
          "Kutonga Mutsara"
        ]
      },
      {
        "title": "Approve, Dzima, kana Mark as Spam",
        "description": "Dzvanya re checkmark ku publish re komendi kana re trash chiratidzo ku bvisa it permanently.",
        "keywords": [
          "Approve Komendi",
          "Dzima Spam"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "Kubatidza kana Disabling Makomendi pa Chaiyo Mavhidhiyo",
    "summary": "Vagadziri anogona mira makomendi pa a individual vhidhiyo kana require approval pamberi publishing.",
    "steps": [
      {
        "title": "Vhura Vhidhiyo Tsananguro mu Studio",
        "description": "Sarudza re chinangwa vhidhiyo mu Mugadziri Studio > Zvirimo ne vhura Makomendi & Ratings.",
        "keywords": [
          "Dzima Makomendi",
          "Yakaoma Kutonga"
        ]
      },
      {
        "title": "Sarudza Komendi Visibility Mutemo",
        "description": "Sarudza Zveseow Zvese, Bata Potentially Isina kukodzera Makomendi, Bata Zvese, kana Dzima Makomendi.",
        "keywords": [
          "Hold Zvese",
          "Vhidhiyo Magadzirirwo"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "Sorting Makomendi ne Pamusoro kana Itsva kwazvo Yekutanga",
    "summary": "Chinja komendi sorting ku verenga pamusoro-voted hurukuro kana tarisa re freshest rarama maitiro chronologically.",
    "steps": [
      {
        "title": "Dzvanya Ronga Ne mu re Komendi Musoro",
        "description": "Pasi re vhidhiyo mutambi, dzvanya re Ronga chiratidzo padivi re Makomendi heading.",
        "keywords": [
          "Ronga Makomendi",
          "Pamusoro vs Itsva kwazvo"
        ]
      },
      {
        "title": "Sarudza Pamusoro Makomendi kana Itsva kwazvo Yekutanga",
        "description": "Sarudza Itsva kwazvo Yekutanga ku ona inouya makomendi mu reverse chronological kurongeka.",
        "keywords": [
          "Chronological",
          "Pamusoro Hurukuro"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "Kugadzira ne Kugovera 5–60 Yechipiri Vhidhiyo Ma clip",
    "summary": "Chinja zvinosetsa nguva kana epic anime zviitiko mu loopable 5–60 yechipiri shareable ma clip.",
    "steps": [
      {
        "title": "Dzvanya re Scissors (Clip) Bhatani Pasi re Mutambi",
        "description": "Apo kuona a vhidhiyo, skrola re chiito mutsara pasi re musoro ne dzvanya Gadzira Clip.",
        "keywords": [
          "Gadzira Clip",
          "Epic Moment"
        ]
      },
      {
        "title": "Sarudza Nguva Range, Wedzera Musoro, ne Govera",
        "description": "Isa a nguva pakati pe 5 ne 60 masekonzi, musoro yako clip, ne dzvanya Govera Clip.",
        "keywords": [
          "Clip Chinongedzo",
          "60-Yechipiri Range"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "Sei Kuda ne Ramba Affect Kurudziro",
    "summary": "Kuda ne Ramba signals tune yako Kumba kurudziro apo providing yakavanzika mugadziri mhinduro.",
    "steps": [
      {
        "title": "Dzvanya Thumbs Kumusoro ku Chengetedza ku Mavhidhiyo Aunoda",
        "description": "Mavhidhiyo imi kuda ndi oga zvasachengetedzwa ku yako Mavhidhiyo Aunoda rondedzero yekutamba mu Raibhurari.",
        "keywords": [
          "Mavhidhiyo Aunoda",
          "Kuda Bhatani"
        ]
      },
      {
        "title": "Ramba Counts Sara Yakavanzika",
        "description": "Ramba counts sara yakavanzika ye mugadziri evaluation mu Studio ne ndi yakavanzika publicly.",
        "keywords": [
          "Yakavanzika Mhinduro",
          "Ramba"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "Kutonga Komendi Pindura ne Nharaunda Chiitiko Zviziviso",
    "summary": "Sarudza kana ku gamuchira yambiro ye mhinduro, kutaura, kana nharaunda polls kubva yakanyoreswa zviteshi.",
    "steps": [
      {
        "title": "Vhura App Chiziviso Magadzirirwo",
        "description": "Dzvanya re bhero chiratidzo, ipapo dzvanya re giya chiratidzo pa re Zviziviso peji.",
        "keywords": [
          "Pindura Alerts",
          "Chiziviso Bhero"
        ]
      },
      {
        "title": "Chinja Chiziviso Zvikamu",
        "description": "Chinja Mhinduro ku yangu makomendi, Kutaurwa, ne Nharaunda Zvinyorwa as inodiwa.",
        "keywords": [
          "Kutaurwa",
          "Nharaunda Zvinyorwa"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "Kuwedzera Yakagadzirwa Yakavharwa Mazwi ye Rarama Hurukuro Kutonga",
    "summary": "Oga sefa yekunze zvinongedzo, gambling spam, ne profanity uchishandisa migero-yakafara blocklists.",
    "steps": [
      {
        "title": "Vhura Yakavharwa Mazwi mu Nharaunda Magadzirirwo",
        "description": "Go ku Mugadziri Studio > Magadzirirwo > Nharaunda > Automated Filters.",
        "keywords": [
          "Yakavharwa Mazwi",
          "Automated Filters"
        ]
      },
      {
        "title": "Separate Mazwi Akakosha ne Commas ne Batidza Vhara Zvinongedzo",
        "description": "Pinda comma-separated yakavharwa mitemo ne batidza Vhara URLs mu itsva makomendi.",
        "keywords": [
          "Vhara URLs",
          "Anti-Spam"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "Requesting a Ongororo Kana Iwer Komendi Yaive Mistakenly Yakabviswa",
    "summary": "Kana a respectful anime komendi yaive yakabatwa due ku nhema-positive izwi guru inoenderana, imi anogona tumira it ye ongororo.",
    "steps": [
      {
        "title": "Tarisa re Komendi Kubvisa Chiziviso",
        "description": "Vhura re sisitimu chiziviso regarding re yakabatwa kana yakabviswa komendi ne ongororo re yakamakwa part.",
        "keywords": [
          "Komendi Ongororo",
          "AI Sefa"
        ]
      },
      {
        "title": "Tumira a Zvinyorwa Kukwidza ku Nharaunda Tsigiro",
        "description": "Shandisa re Nzvimbo Yekubatsira bata fomu pasi Makomendi & Danmaku ne a snippet ye yako meseji.",
        "keywords": [
          "Komendi Kukwidza",
          "Nzvimbo Yekubatsira"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "Kunzwisisa Yangu KuroCoin Yedhijitari Mari ne Exchange Mwero",
    "summary": "KuroCoin ndi KuroTube's ye pamutemo yedhijitari mari, yakagadziriswa pa 1 KuroCoin = Rp 1,000 (kana $0.10) ye mugadziri tsigiro kutengeserana.",
    "steps": [
      {
        "title": "Vhura Yangu KuroCoin Chikwama",
        "description": "Vhura re kufamba Dhirowa kana Divi ne sarudza Yangu KuroCoin.",
        "keywords": [
          "Yangu KuroCoin",
          "Exchange Mwero"
        ]
      },
      {
        "title": "Tarisa Inoshanda Mari Yauinayo ne Pamwedzi Nhoroondo",
        "description": "Pa re chikwama dhibhodhi, ona Zvese KuroCoin, Inogona kubviswa Mari Yauinayo, ne Mari Yauinayo Pasi Ongororo.",
        "keywords": [
          "Zvese KuroCoin",
          "Withdrawable Mari Yauinayo"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "Sei ku Pamusoro Kumusoro KuroCoin Mapakeji kubva re Chikwama Peji",
    "summary": "Pamusoro kumusoro yako KuroCoin mari yauinayo ne tiered mapakeji iyo sanganisira bonus mari ye kutumira zvipo ne subscribing ku Vip zviteshi.",
    "steps": [
      {
        "title": "Dzvanya Tenga Mari mu re Chikwama",
        "description": "Vhura re Yangu KuroCoin peji ne dzvanya re Tenga Mari bhatani.",
        "keywords": [
          "Pamusoro Kumusoro",
          "Tenga Mari"
        ]
      },
      {
        "title": "Sarudza Mari Pakeji ne Muripo Nzira",
        "description": "Sarudza yako inodiwa pakeji, sarudza QRIS kana a E-Chikwama muripo nzira, ne simbisa.",
        "keywords": [
          "Mari Pakeji",
          "Bonus KuroCoin"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "Gwara ku Pamusoro-Kumusoro muripo uchishandisa ine simba QRIS Makodhi",
    "summary": "KuroTube's ine simba QRIS sisitimu generates a yakasiyana Qr kodhi pa kutengeserana compatible ne Indonesian banking maapp ne e-wallets.",
    "steps": [
      {
        "title": "Sarudza QRIS pa Checkout",
        "description": "Mu re Pamusoro Kumusoro muripo modal, sarudza QRIS ku generate a ine simba Qr kodhi ne re chaiyo payable huwandu.",
        "keywords": [
          "ine simba QRIS",
          "Ongorora Qr"
        ]
      },
      {
        "title": "Ongorora kana Chengetedza re Qr Mufananidzo Pamberi Expiration",
        "description": "Ongorora re Qr kodhi uchishandisa yako foni banking kana e-chikwama app mukati re displayed muripo kuverenga pasi.",
        "keywords": [
          "Foni Banking",
          "Muripo Window"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "Sei ku Pamusoro Kumusoro uchishandisa GoPay Yedhijitari Chikwama",
    "summary": "Pedza KuroCoin pamusoro-ups quickly uchishandisa re GoPay akaundi yakabatanidzwa pa yako Android foni.",
    "steps": [
      {
        "title": "Sarudza GoPay kubva Muripo Methods",
        "description": "Pa re KuroCoin checkout chidzitiro, sarudza GoPay ne dzvanya Enderera ku Muripo.",
        "keywords": [
          "GoPay",
          "Instant Muripo"
        ]
      },
      {
        "title": "Authorize ne Iwer Gojek Pin",
        "description": "Simbisa re invoice kutsanangura ne pinda yako GoPay Pin kusvika re kutengeserana mamiriro zvinovandudzwa ku Yapera.",
        "keywords": [
          "GoPay Pin",
          "Simbisa Charge"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "Sei ku Pamusoro Kumusoro uchishandisa DANA Yedhijitari Chikwama",
    "summary": "Shandisa yako DANA mari yauinayo kana yakabatanidzwa bhangi kadhi mukati DANA ku tenga KuroCoin mapakeji ne zero yakavanzika fees.",
    "steps": [
      {
        "title": "Sarudza DANA Muripo Nzira",
        "description": "Dzvanya DANA mu re Yangu KuroCoin muripo sarudzo.",
        "keywords": [
          "DANA",
          "Checkout"
        ]
      },
      {
        "title": "Simbisa Foni Nhamba ne DANA Pin",
        "description": "Tevedzera re yakachengeteka redirect ku DANA checkout ne simbisa yako Pin ku gamuchira mari pakarepo.",
        "keywords": [
          "DANA Pin",
          "Instant Mari"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "Sei ku Pamusoro Kumusoro uchishandisa OVO Yedhijitari Chikwama",
    "summary": "Bhadhara ye KuroCoin mapakeji uchishandisa yako OVO-yakanyoreswa foni nhamba nemukati OVO sunda chiziviso approval.",
    "steps": [
      {
        "title": "Sarudza OVO ne Pinda Yakanyoreswa Foni Nhamba",
        "description": "Sarudza OVO pa re muripo chidzitiro ne pinda re foni nhamba yakabatanidzwa ku yako OVO akaundi.",
        "keywords": [
          "OVO",
          "Push Chiziviso"
        ]
      },
      {
        "title": "Approve Muripo mu re OVO App Mukati 60 Masekonzi",
        "description": "Vhura re inouya OVO sunda yambiro pa yako foni ne dzvanya Bhadhara pamberi re 60-yechipiri nguva expires.",
        "keywords": [
          "Simbisa OVO",
          "60 Masekonzi"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "Sei ku Pamusoro Kumusoro uchishandisa ShopeePay ne LinkAja",
    "summary": "Tsigiro yako unoda anime vagadziri zvakanaka uchishandisa yako ShopeePay kana LinkAja mari yauinayo zvakananga kubva re chikwama.",
    "steps": [
      {
        "title": "Sarudza ShopeePay kana LinkAja Logo",
        "description": "Mu re KuroCoin Pamusoro Kumusoro fomu, dzvanya ShopeePay kana LinkAja ne dzvanya Bhadhara Izvozvi.",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "Pedza Muripo mu re Yakabatanidzwa Chikwama App",
        "description": "Pinda yako e-chikwama kuchengetedza Pin ne dzoka ku KuroTube ku ona yako updated mari yauinayo.",
        "keywords": [
          "Kuchengetedza Pin",
          "Mari Yauinayo Vandudza"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "Kutumira Inofamba Zvipo ne Tsigiro Zvinamira Panguva Rarama Kutepfenyura",
    "summary": "Ratidza zvakananga appreciation ku streamers ne anime vagadziri panguva rarama broadcasts ne inofamba KuroCoin zvipo.",
    "steps": [
      {
        "title": "Dzvanya re Chipo Bhokisi Chiratidzo mu Rarama Hurukuro",
        "description": "Apo kuona a Rarama Tepfyenura kana Kutanga, dzvanya re chipo chiratidzo padivi re rarama hurukuro yekupinda.",
        "keywords": [
          "Inofamba Chipo",
          "Rarama Hurukuro"
        ]
      },
      {
        "title": "Sarudza a Chipo ne Simbisa Tumira",
        "description": "Sarudza a chipo danho mu KuroCoin ne dzvanya Tumira. A yakakosha animesheni plays pa chidzitiro ye munhu wese kuona.",
        "keywords": [
          "Tumira Chipo",
          "Mugadziri Support"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "Kutumira Highlighted Yepamusoro Danmaku Meseji mu Mavhidhiyo & Rarama",
    "summary": "Yepamusoro Danmaku pins yako mubvunzo kana shout-kunze ku re pamusoro ye hurukuro ne a vibrant highlighted kumashure.",
    "steps": [
      {
        "title": "Sarudza Simbisa Meseji mu Tsigiro Menyu",
        "description": "Dzvanya re KuroCoin chiratidzo mu re Rarama Hurukuro bhara ne sarudza Yepamusoro Danmaku / Simbisa Meseji.",
        "keywords": [
          "Yepamusoro Danmaku",
          "Highlight Meseji"
        ]
      },
      {
        "title": "Nyora Meseji, Sarudza Ruvara Danho, ne Tumira",
        "description": "Pamusoro KuroCoin tiers chengeta yako highlighted meseji yakapiniwa pa re pamusoro ye hurukuro ye refu.",
        "keywords": [
          "Ruvara Tier",
          "Pin Meseji"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "Subscribing ku VIP Migero Memberships",
    "summary": "Vhura nhengo-chete mavhidhiyo, loyalty mabheji padivi yako zita, ne yakakosha mugadziri chinamira mapakeji nemukati pamwedzi nhengo.",
    "steps": [
      {
        "title": "Dzvanya re Join Bhatani pa a Migero Peji",
        "description": "Visit yako yaunoda creator's chiteshi ne dzvanya Join inotevera ku re Nyoresa bhatani.",
        "keywords": [
          "VIP Membership",
          "Join Bhatani"
        ]
      },
      {
        "title": "Sarudza Vip Danho ne Simbisa ne KuroCoin",
        "description": "Ongororo yese Tier's perks ne simbisa pamwedzi billing uchishandisa yako KuroCoin mari yasara.",
        "keywords": [
          "VIP Tier",
          "Nhengo-Chete Mavhidhiyo"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "Kuwana mari Kukodzera Requirements ye KuroTube Vagadziri",
    "summary": "Dzidza re mtevedzeri thresholds, ona-awa targets, ne mutemo requirements inodiwa ku batidza KuroCoin kuwana mari.",
    "steps": [
      {
        "title": "Meet re 1,000 Mtevedzeri ne Ona-Awa Threshold",
        "description": "Svika pa shoma kwazvo 1,000 vatevedzeri pamwe ne 4,000 regular ona maawa kana 3 million KuroMapfupi views mu 90 mazuva.",
        "keywords": [
          "Kuwana mari Requirements",
          "4,000 Ona Maawa"
        ]
      },
      {
        "title": "Shandisa ye Ongororo mu Studio Wana Tebhu",
        "description": "Batidza 2FA, maintain zero inoshanda mutemo kurova, ne dzvanya Shandisa Izvozvi mu re Studio Kuwana mari tebhu.",
        "keywords": [
          "Kuwana mari Ongororo",
          "Mugadziri Studio"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "Inogona kubviswa Mari Yauinayo vs. Mari Yauinayo Pasi Ongororo Explained",
    "summary": "Nzwisisa nei newly received zvipo kana royalties kwenguva ratidza as Pasi Ongororo pamberi moving ku Inogona kubviswa Mari Yauinayo.",
    "steps": [
      {
        "title": "Tarisa Mari Yauinayo Kutsanangura mu Yangu KuroCoin",
        "description": "Tarisa re mbiri huru mari yauinayo makadhi: Inogona kubviswa KuroCoin ne KuroCoin Pasi Ongororo.",
        "keywords": [
          "Pasi Ongororo",
          "Kuchengetedza Clearing"
        ]
      },
      {
        "title": "Mirira ye re 72-Awa Kuchengetedza Kubvisa Hwindo",
        "description": "Itsva mugadziri earnings undergo anti-kunyengedza kusimbisa ye 1–3 bhizinesi mazuva pamberi kubvisa mu Inogona kubviswa Mari Yauinayo.",
        "keywords": [
          "Royalty Kusimbisa",
          "Yagadzirira ku Bvisa"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "Withdrawing KuroCoin Mari Yauinayo ku a Yenzvimbo Bhangi Akaundi",
    "summary": "Mari kunze yako KuroCoin mugadziri earnings zvakananga mu yako bhangi akaundi mukati 1 bhizinesi zuva.",
    "prerequisites": "Inogona kubviswa Mari Yauinayo meets re shoma kwazvo muripo threshold ne KYC hunhu kusimbisa ndi pedza.",
    "steps": [
      {
        "title": "Dzvanya Bvisa mu Yangu KuroCoin",
        "description": "Vhura Yangu KuroCoin ne dzvanya re Bvisa bhatani.",
        "keywords": [
          "Withdrawal",
          "Mari Kunze"
        ]
      },
      {
        "title": "Pinda Mari Huwandu ne Destination Bhangi Akaundi",
        "description": "Sarudza yako bhangi (BCA, Mandiri, BRI, BNI, etc.), pinda a akaundi yakanyoreswa pasi yako yako zita, ne simbisa.",
        "keywords": [
          "Bank Akaundi",
          "Payout Clearing"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "Withdrawing KuroCoin Mari Yauinayo ku a Yakasimbiswa E-Chikwama",
    "summary": "Mu addition ku bhangi transfers, vagadziri anogona mari kunze earnings zvakananga ku GoPay, DANA, kana OVO.",
    "steps": [
      {
        "title": "Sarudza E-Chikwama mu re Withdrawal Fomu",
        "description": "Pa re Yangu KuroCoin withdrawal chidzitiro, chinja re muripo nzira ku E-Chikwama.",
        "keywords": [
          "E-Chikwama Payout",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "Simbisa Akaundi Holder Foni Nhamba",
        "description": "Simbisa yako e-chikwama akaundi ndi fully yakasimbiswa/upgraded saka muripo limits ndi kwete rejected.",
        "keywords": [
          "Yakasimbiswa Chikwama",
          "Foni Nhamba"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "Mugadziri Hunhu Kusimbisa (KYC) Pamberi Yekutanga Muripo",
    "summary": "Hunhu kusimbisa protects mugadziri earnings kupikisa isina mvumo withdrawals ne complies ne yemari regulations.",
    "steps": [
      {
        "title": "Vhura re KYC Fomu mu Chikwama Magadzirirwo",
        "description": "Go ku Yangu KuroCoin > Mugadziri Hunhu Kusimbisa.",
        "keywords": [
          "Mugadziri KYC",
          "Funds Kuchengetedza"
        ]
      },
      {
        "title": "Isa a Bvisa Yehurumende-Issued ID",
        "description": "Tora yako ID kadhi kana passport mu inopenya chiedza pamwe ne a nekukurumidza selfie tarisa. Ongororo pedza mukati 24 maawa.",
        "keywords": [
          "ID Kusimbisa",
          "Selfie Tarisa"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "Kuona Pamwedzi Kutengeserana Nhoroondo ne Ye pamutemo Invoices",
    "summary": "Tevera zvese inouya ne outgoing KuroCoin chiitiko ne mwedzi ne vhura yedhijitari invoices pedza ne kurongeka nhamba.",
    "steps": [
      {
        "title": "Sarudza a Mwedzi Pasi Pamwedzi KuroCoin Pfupiso",
        "description": "Pa re Yangu KuroCoin peji, dzvanya re mwedzi sarudzo kana Ona Zvese Months ku ongorora yako pedza ledger.",
        "keywords": [
          "Pamwedzi Nhoroondo",
          "Income Sefa"
        ]
      },
      {
        "title": "Dzvanya Chero Kutengeserana Mutsara ku Ona Invoice",
        "description": "Dzvanya chero kutengeserana mutsara ku vhura re Ye pamutemo Kutengeserana Invoice modal ne zvese kurongeka ID ne mamiriro.",
        "keywords": [
          "Ye pamutemo Invoice",
          "Kurongeka Nhamba"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "Resolving Yakamirira KuroCoin Purchases kana Missing Mari Yauinayo",
    "summary": "Kana yako bhangi kana e-chikwama yaive debited but yako KuroCoin mari yasara hasn't updated zvakadaro, tevedzera idzi wiriranisa checks.",
    "steps": [
      {
        "title": "Mirira 5 Maminitsi ne Vandudza re Chikwama Peji",
        "description": "Reopen Yangu KuroCoin ne tarisa kana re kurongeka nhamba inooneka mu yako kutengeserana nhoroondo.",
        "keywords": [
          "Missing Mari Yauinayo",
          "Yakamirira Kurongeka"
        ]
      },
      {
        "title": "Bata Tsigiro ne Iwer Muripo Receipt",
        "description": "Kana mari haven't arrived mushure 15 maminitsi, tumira re kurongeka nhamba ne muripo mufananidzo wechidzitiro nemukati Batsira Pakati.",
        "keywords": [
          "Muripo Receipt",
          "Billing Support"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "Refund Mutemo ne Isina mvumo Kutengeserana Disputes",
    "summary": "Dzidza ipi mari purchases qualify ye refunds ne sei ku mhan'ara isina mvumo akaundi charges.",
    "steps": [
      {
        "title": "Simbisa Mari Remain Unused",
        "description": "Refund requests anogona iva filed mukati 48 maawa ye tenga provided re mari mari yauinayo remains untouched.",
        "keywords": [
          "KuroCoin Refund",
          "48 Maawa"
        ]
      },
      {
        "title": "Tumira a Refund Ticket mu Nzvimbo Yekubatsira",
        "description": "Sanganisira re Kutengeserana ID ne chikonzero saka yedu billing timu anogona ongororo refund kukodzera.",
        "keywords": [
          "Kutengeserana ID",
          "Billing Timu"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "Kunzwisisa Shoma kwazvo Payouts, Clearing Fees, ne Withdrawal Taxes",
    "summary": "Ongororo shoma kwazvo withdrawal amounts ne inooneka kubvisa kana bhangi fee kutsanangura pamberi initiating a muripo.",
    "steps": [
      {
        "title": "Ongorora re Pfupiso Pamberi Simbisaing Withdrawal",
        "description": "Re Bvisa fomu clearly breaks pasi gross huwandu, kubvisa fee, ne net muripo pamberi kusimbisa.",
        "keywords": [
          "Shoma kwazvo Payout",
          "Clearing Fee"
        ]
      },
      {
        "title": "Meet re 50 KuroCoin Shoma kwazvo Threshold",
        "description": "Simbisa yako Inogona kubviswa Mari Yauinayo ndi pa shoma kwazvo 50 KuroCoin (Rp 50,000 / $5.00) ku batidza muripo kusimbisa.",
        "keywords": [
          "50 KuroCoin",
          "Net Payout"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "Kubatidza a Dedicated Kutengeserana Kuchengetedza Pin ye Yangu KuroCoin",
    "summary": "Wedzera a 6-nhamba Pin requirement pamberi kutumira pamusoro-kukosha zvipo, buying mari, kana withdrawing mugadziri payouts.",
    "steps": [
      {
        "title": "Vhura Chikwama Kuchengetedza Magadzirirwo",
        "description": "Dzvanya re giya chiratidzo mu Yangu KuroCoin ne sarudza Isa Chikwama Pin.",
        "keywords": [
          "Chikwama Pin",
          "Kutengeserana Kuchengetedza"
        ]
      },
      {
        "title": "Isa a Yakasiyana 6-Nhamba Pin",
        "description": "Sarudza a isina-obvious 6-nhamba combination ne dzivisa birthdates ku chengeta yako mari yauinayo yakachengetedzwa.",
        "keywords": [
          "6-Digit Pin",
          "Mari Yauinayo Protection"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "Kunzwisisa Ad Revenue Govera ne Fan Support Splits",
    "summary": "KuroTube offers vagadziri a competitive revenue govera mhiri vhidhiyo ads, Vip nhengo, ne KuroCoin zvipo.",
    "steps": [
      {
        "title": "Ongororo Revenue Paradzanisa Percentages mu Studio",
        "description": "Vhura Mugadziri Studio > Wana ku ongorora chaiyo net revenue paradzanisa ratios ye yese kuwana mari tepfyenura.",
        "keywords": [
          "Revenue Govera",
          "Ad Royalties"
        ]
      },
      {
        "title": "Tarisa Zuva nezuva Revenue Estimates",
        "description": "Estimated royalties vandudza yese 24 maawa ne finalize zvakachena pa re pera ye yese calendar mwedzi.",
        "keywords": [
          "Pamwedzi Reconciliation",
          "Net Earnings"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "Buying ne Kutumira Yakakosha Anime Chinamira Mapakeji kubva re Nharaunda Store",
    "summary": "Spend KuroCoin ku vhura yakaganhurirwa-shanduro anime chinamira mapakeji usable mhiri komendi threads ne rarama chats pa KuroTube.",
    "steps": [
      {
        "title": "Vhura Chinamira Catalog kubva re Chinamira Sarudzo",
        "description": "Dzvanya re chinamira chiratidzo mu makomendi ne dzvanya re cart (+) bhatani ku ongorora yepamusoro mapakeji.",
        "keywords": [
          "Yakakosha Zvinamira",
          "Nharaunda Store"
        ]
      },
      {
        "title": "Redeem ne KuroCoin ne Dhawunirodha Pack",
        "description": "Sarudza yako unoda chinamira pack, simbisa re KuroCoin tenga, ne tanga uchishandisa ivo permanently.",
        "keywords": [
          "Chinamira Pakeji",
          "Redeem Mari"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "Kutonga Inoshanda Vip Nhengo ne Kanzuraing Otomatiki-Renewal",
    "summary": "Ongororo zvese inoshanda migero nhengo ne chinja dzima inotevera-mwedzi otomatiki-renewal chero nguva pasina penalty.",
    "steps": [
      {
        "title": "Vhura Vip Nhengo mu Iwer Chikwama",
        "description": "Go ku Yangu KuroCoin > Inoshanda Nhengo kana vhura re Nhengo tebhu pa yako Mbiri.",
        "keywords": [
          "Manage Memberships",
          "Otomatiki-Renewal"
        ]
      },
      {
        "title": "Sarudza Kanzura Renewal",
        "description": "Dzvanya re migero ne sarudza Dzima Otomatiki-Renewal. Iwer Vip perks sara inoshanda nemukati re pera ye re yazvino billing cycle.",
        "keywords": [
          "Kanzura VIP",
          "Billing Cycle"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "Kuchinja Chikwama Kuratidza Mari Pakati IDR ne USD",
    "summary": "Estimated KuroCoin fiat equivalents oga adapt ku yako app mutauro ne mari zvaunoda.",
    "steps": [
      {
        "title": "Tarisa Mwero Ruzivo mu Yangu KuroCoin",
        "description": "Dzvanya re ruzivo (ini) chiratidzo mu re Yangu KuroCoin musoro ku ona yakagadziriswa equivalents ye Rp 1,000 ne $0.10 pa mari.",
        "keywords": [
          "IDR USD Conversion",
          "Yakagadziriswa Mwero"
        ]
      },
      {
        "title": "Chinja Mutauro kana Mari Zvaunoda mu Magadzirirwo",
        "description": "Chinja pakati pe Chirungu ne ChiIndonesian mu Magadzirirwo > Kuratidza & Mutauro ku vandudza re huru kuratidza mari.",
        "keywords": [
          "Currency Maumbirwo",
          "Dunhu Magadzirirwo"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "Claiming Seasonal Event Mibairo ne KuroCoin Bonus Vouchers",
    "summary": "Redeem ye pamutemo promo makodhi kubva KuroCon nharaunda zviitiko kana mugadziri giveaways ku tora bonus KuroCoin.",
    "steps": [
      {
        "title": "Vhura Redeem Kodhi mu Yangu KuroCoin",
        "description": "Skrola pasi Yangu KuroCoin ne dzvanya Redeem Voucher Kodhi.",
        "keywords": [
          "Voucher Kodhi",
          "Event Bonus"
        ]
      },
      {
        "title": "Pinda Ye pamutemo Promo Kodhi ne Tora",
        "description": "Pinda re uppercase promo kodhi accurately pamberi re yemwaka event hwindo closes.",
        "keywords": [
          "KuroCon",
          "Claim Bonus"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "Recognizing Yemahara KuroCoin Generator Scams ne Kunyengedza Zvinongedzo",
    "summary": "Chengetedza yako akaundi ne kwete entering passwords kana Otp makodhi pa yechitatu-bato sites promising yemahara KuroCoin.",
    "steps": [
      {
        "title": "Beware ye Generator Sites ne Suspicious DMs",
        "description": "Kuroteam kwete distributes KuroCoin nemukati yekunze websites asking ye yako pinda credentials kana kusimbisa deposits.",
        "keywords": [
          "Anti-Kunyengedza",
          "Mari Kunyengedza"
        ]
      },
      {
        "title": "Mhan'ara Kunyengedza Maakaundi ku Kuchengetedza",
        "description": "Pakarepo mhan'ara spam makomendi promoting mari generators ne chinja yako pasiwedhi kana imi yakavhurwa chero inofungidzirwa chinongedzo.",
        "keywords": [
          "Kunyengedza Mhan'ara",
          "Chikwama Kuchengetedza"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "Sei ku Gadzira a Itsva Anime Rondedzero Yekutamba ne Wedzera Mavhidhiyo",
    "summary": "Organize kuvhura themes, unoda zvikamu, kana animesheni tutorials mu neat themed rondedzero.",
    "steps": [
      {
        "title": "Dzvanya Chengetedza pa re Mutambi kana Vhidhiyo Kadhi",
        "description": "Sarudza re Chengetedza / Wedzera ku Rondedzero Yekutamba chiratidzo pasi re mutambi kana mukati a vhidhiyo kadhi tatu-doti menyu.",
        "keywords": [
          "Gadzira Rondedzero Yekutamba",
          "Chengetedza Vhidhiyo"
        ]
      },
      {
        "title": "Tap + Itsva Rondedzero Yekutamba ne Enter a Musoro",
        "description": "Pinda a rondedzero yekutamba zita, sarudza a chakavanzika danho (Pachena, Isina kunyorwa, kana Yakavanzika), ne dzvanya Gadzira.",
        "keywords": [
          "Itsva Rondedzero Yekutamba",
          "Rondedzero Yekutamba Chakavanzika"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "Reordering Rondedzero Yekutamba Mavhidhiyo ne Gadziriro a Yakagadzirwa Butiro Mufananidzo mudiki",
    "summary": "Kurongeka zvikamu sequentially kana isa yako zvakanakisisa vhidhiyo furemu as re rondedzero yekutamba butiro mufananidzo mudiki.",
    "steps": [
      {
        "title": "Vhura Rondedzero Yekutamba Tsananguro mu Raibhurari",
        "description": "Go ku Mazita Ekutamba kubva re divi ne vhura re rondedzero yekutamba imi wish ku gadzirisa.",
        "keywords": [
          "Vhidhiyo Kurongeka",
          "Rondedzero Yekutamba Tsananguro"
        ]
      },
      {
        "title": "Dhonza Mibato Padivi Mavhidhiyo ku Reorder",
        "description": "Dzvanya ne dhonza re mbiri-mutsara mubato padivi chero item ku reorder, kana sarudza Isa as Rondedzero Yekutamba Mufananidzo mudiki kubva re tatu-doti menyu.",
        "keywords": [
          "Drag ne Drop",
          "Rondedzero Yekutamba Mufananidzo mudiki"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "Inviting Shamwari ku Co-Tonga a Collaborative Rondedzero Yekutamba",
    "summary": "Collaborative rondedzero bvumidza yakawanda vashandisi ku wedzera mumhanzi mavhidhiyo kana anime kurudziro ku re zvakafanana yakagoverwa rondedzero.",
    "steps": [
      {
        "title": "Vhura Gadzirisa Rondedzero Yekutamba Magadzirirwo ne Batidza Collaboration",
        "description": "Dzvanya re penzura chiratidzo pa yako rondedzero yekutamba ne vhura Collaborators.",
        "keywords": [
          "Collaborative Rondedzero Yekutamba",
          "Invite Shamwari"
        ]
      },
      {
        "title": "Govera re Collaborator Invite Chinongedzo",
        "description": "Chinja Collaborators Anogona Wedzera Mavhidhiyo pa ne kopa re invite chinongedzo ku tumira ku shamwari.",
        "keywords": [
          "Invite Chinongedzo",
          "Collaborators"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "uchishandisa Ona Gare Gare ku Chengetedza Mavhidhiyo ye Iwer Mutsara",
    "summary": "Quickly bhukumaka zvinonakidza mavhidhiyo pa Kumba ku Ona Gare Gare saka imi ita kwete rasa tevera ye ivo apo akabatikana.",
    "steps": [
      {
        "title": "Dzvanya re Clock Chiratidzo kana Tatu-Doti Menyu",
        "description": "Vhura re tatu-doti menyu pa chero vhidhiyo kadhi ne sarudza Chengetedza ku Ona Gare Gare.",
        "keywords": [
          "Ona Gare Gare",
          "Chengetedza Mutsara"
        ]
      },
      {
        "title": "Bvisa Yakatariswa Mavhidhiyo",
        "description": "Vhura Ona Gare Gare ne sarudza Bvisa Yakatariswa Mavhidhiyo ku chengeta yako mutsara tidy.",
        "keywords": [
          "Bvisa Yakatariswa",
          "Ona Mutsara"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "Resuming Kutamba Oga Kubva Kupi Iwe Kuruboshwe Dzima",
    "summary": "KuroTube remembers yako yekupedzisira kutamba nguva saka mavhidhiyo tangazve chakarurama kupi imi kuruboshwe dzima apo reopened.",
    "steps": [
      {
        "title": "Tarisa re Kufambira mberi Bhara pa Vhidhiyo Mifananidzo midiki",
        "description": "Partially yakatariswa mavhidhiyo kuratidza a cyan kufambira mberi bhara pamwe re pasi mucheto ye re mufananidzo mudiki.",
        "keywords": [
          "Tangazve Kutamba",
          "Yekupedzisira Nzvimbo"
        ]
      },
      {
        "title": "Dzvanya re Vhidhiyo ku Tangazve Oga",
        "description": "Reopen re vhidhiyo kubva Kumba kana Nhoroondo ku sarudza kumusoro pakarepo kubva re zvasachengetedzwa nguva.",
        "keywords": [
          "Progress Bar",
          "Tangazve"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "Kutonga Iwer Mavhidhiyo Aunoda Rondedzero ne Filtering ne Chikamu",
    "summary": "Revisit yese anime MV, Ost, kana ongororo imi yakafarirwa mu imwe organized raibhurari peji.",
    "steps": [
      {
        "title": "Vhura Mavhidhiyo Aunoda mu Raibhurari",
        "description": "Dzvanya Mavhidhiyo Aunoda mu re Divi kana Kufamba Dhirowa.",
        "keywords": [
          "Mavhidhiyo Aunoda",
          "Raibhurari"
        ]
      },
      {
        "title": "Tamba Zvese Sequentially kana Sanganisa",
        "description": "Dzvanya Tamba Zvese kana Sanganisa ku tamba nemukati yako zaunoda continuously.",
        "keywords": [
          "Tamba Zvese",
          "Sanganisa"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "Downloading a Entire Rondedzero Yekutamba Pasina Indaneti ye Refu Trips",
    "summary": "Chengetedza nguva pamberi flights kana train rides ne downloading a entire rondedzero yekutamba ye zvikamu mu a imwe dzvanya.",
    "steps": [
      {
        "title": "Vhura re Rondedzero Yekutamba ku Dhawunirodha",
        "description": "Vhura chero rondedzero yekutamba detail peji containing pasina indaneti-eligible mavhidhiyo.",
        "keywords": [
          "Dhawunirodha Rondedzero Yekutamba",
          "Kufamba"
        ]
      },
      {
        "title": "Dzvanya Dhawunirodha mu re Rondedzero Yekutamba Musoro",
        "description": "Dzvanya re downward museve chiratidzo pa re pamusoro ye re rondedzero yekutamba ne sarudza yako inodiwa kujeka.",
        "keywords": [
          "Pasina Indaneti Kujeka",
          "Batch Dhawunirodha"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "Restricting Pasina Indaneti Kudhawunirodha ku Wi-Fi Chete",
    "summary": "Dzivirira huru chikamu kudhawunirodha kubva draining yefoni data ne limiting kudhawunirodha ku Wi-Fi manetiweki.",
    "steps": [
      {
        "title": "Vhura App Dhawunirodha Magadzirirwo",
        "description": "Go ku Mbiri > Kudhawunirodha ne dzvanya re Giya chiratidzo mu re pamusoro chakarurama.",
        "keywords": [
          "Wi-Fi Chete",
          "Dhawunirodha Magadzirirwo"
        ]
      },
      {
        "title": "Batidza Dhawunirodha PaWi-Fi Chete",
        "description": "Chinja pa Dhawunirodha PaWi-Fi Chete saka queues mira oga pa yefoni data.",
        "keywords": [
          "Otomatiki Mira",
          "Chengetedza Data"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "uchishandisa Akangwara Kudhawunirodha Tailored ku Iwer Interests",
    "summary": "Akangwara Kudhawunirodha oga saves iri kuuya zvikamu kana yakasarudzwa picks apo charging pa Wi-Fi.",
    "steps": [
      {
        "title": "Batidza Akangwara Kudhawunirodha mu Kudhawunirodha",
        "description": "Vhura Kudhawunirodha > Magadzirirwo ne chinja pa Akangwara Kudhawunirodha.",
        "keywords": [
          "Smart Kudhawunirodha",
          "Otomatiki"
        ]
      },
      {
        "title": "Set a Hukuru Kuchengetera Chivharo",
        "description": "Isa a kuchengetera chivharo (sekuti as 2 GB kana 5 GB) saka yako mudziyo kuchengetera kwete fills kumusoro unexpectedly.",
        "keywords": [
          "Kuchengetera Chivharo",
          "Mudziyo Kuchengetera"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "Renewing Pasina Indaneti Vhidhiyo Licenses Mushure 30 Mazuva",
    "summary": "Pasina Indaneti zvasachengetedzwa mavhidhiyo require a brief indaneti tarisa yese 30 mazuva ku simbisa rezenisi validity.",
    "steps": [
      {
        "title": "Connect ku a Inoshanda Indaneti Kubatana",
        "description": "Connect yako foni ku Wi-Fi kana foni data ye a vashoma masekonzi ne launch KuroTube.",
        "keywords": [
          "Pasina Indaneti Rezenisi",
          "30 Mazuva"
        ]
      },
      {
        "title": "Vhura Kudhawunirodha ye Otomatiki Renewal",
        "description": "Iwer kudhawunirodha rondedzero oga refreshes pasina indaneti kutamba certificates ye imwe 30 mazuva.",
        "keywords": [
          "Renew Certificate",
          "Kudhawunirodha"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "Deleting Chaiyo Yakadhawunirodhwa Mavhidhiyo kana Freeing Pasina Indaneti Kuchengetera",
    "summary": "Yemahara kumusoro Android kuchengetera nzvimbo ne removing yakadhawunirodhwa mavhidhiyo imi na kare yapera kuona.",
    "steps": [
      {
        "title": "Vhura re Kudhawunirodha Peji",
        "description": "Go ku Mbiri > Kudhawunirodha ku ona re faira saizi ye yese zvasachengetedzwa vhidhiyo.",
        "keywords": [
          "Dzima Dhawunirodha",
          "Yemahara Kuchengetera"
        ]
      },
      {
        "title": "Dzvanya Tatu Madoti ne Sarudza Bvisa kubva Kudhawunirodha",
        "description": "Iwe anogona zvakare dzvanya Dzima Zvese Kudhawunirodha mu Dhawunirodha Magadzirirwo ku bvisa zvese zvasachengetedzwa mafaira pa kamwe.",
        "keywords": [
          "Faira Saizi",
          "Dzima Zvese"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "Choosing Yakajairika vs. HD Mhando ye Pasina Indaneti Kudhawunirodha",
    "summary": "Mari Yauinayo dhawunirodha faira saizi kupikisa iripo mudziyo kuchengetera pamberi kuchengeta mavhidhiyo pasina indaneti.",
    "steps": [
      {
        "title": "Vhura Mhando Yekudhawunirodha Magadzirirwo",
        "description": "Go ku Kudhawunirodha > Magadzirirwo > Mhando Yekudhawunirodha.",
        "keywords": [
          "Mhando Yekudhawunirodha",
          "480p vs 720p"
        ]
      },
      {
        "title": "Sarudza Ask Yese Nguva kana Isa a Yepakutanga Mhando",
        "description": "Sarudza 480p ye diki mafaira (~120 MB pa chikamu) kana 720p/1080p ye rakachena HD kutamba.",
        "keywords": [
          "Diki Saizi",
          "Ask Yese Nguva"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "Kutonga Yakanyoreswa Zviteshi ne Kuburitsa Bhero Zviziviso",
    "summary": "Tonga re anime zviteshi imi tevedzera ne sarudza ipi ones tumira pakarepo bhero yambiro pa itsva kukwidza.",
    "steps": [
      {
        "title": "Vhura Kunyorera ne Tap Zvese",
        "description": "Vhura Kunyorera ne dzvanya Zvese kana Tonga pa re pamusoro chakarurama ye yako migero mutsara.",
        "keywords": [
          "Kunyorera",
          "Bhero Chiziviso"
        ]
      },
      {
        "title": "Sarudza Zvese, Personalized, kana Hapana pa re Bhero Chiratidzo",
        "description": "Dzvanya re bhero chiratidzo padivi yese migero ku gadzirisa pakarepo isa zviziviso.",
        "keywords": [
          "Zvese Zviziviso",
          "Manage Zviteshi"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "Filtering re Kunyorera Feed ne Refu Mavhidhiyo, Mapfupi, kana Rarama",
    "summary": "Shandisa sefa chips pa Kunyorera ku tarisa pa zvese zvikamu pasina mixing mu pfupi ma clip.",
    "steps": [
      {
        "title": "Vhura re Kunyorera Peji",
        "description": "Dzvanya Kunyorera mu huru kufamba.",
        "keywords": [
          "Kunyorera Sefa",
          "Refu Mavhidhiyo"
        ]
      },
      {
        "title": "Dzvanya a Sefa Chip Pamusoro re Vhidhiyo Feed",
        "description": "Sarudza Nhasi, Enderera Kuona, Isina kutariswa, Rarama, kana Zvinyorwa.",
        "keywords": [
          "Isina kutariswa",
          "Sefa Chips"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "Removing a Imwe Vhidhiyo kubva Ona Nhoroondo Pasina Kubvisa Chinhu chose",
    "summary": "Bvisa accidentally clicked mavhidhiyo saka ivo ita kwete influence yako Kumba anime kurudziro.",
    "steps": [
      {
        "title": "Vhura Ona Nhoroondo",
        "description": "Vhura Mbiri kana re sidebar ne sarudza Nhoroondo.",
        "keywords": [
          "Bvisa Nhoroondo",
          "Single Item"
        ]
      },
      {
        "title": "Dzvanya Tatu Madoti ne Sarudza Bvisa kubva Ona Nhoroondo",
        "description": "Re vhidhiyo ndi pakarepo yakabviswa kubva yako nhoroondo ne excluded kubva yeramangwana kurudziro.",
        "keywords": [
          "Chenesa Kurudziro",
          "Three-Dot Menyu"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "Enabling Ona Break Reminders",
    "summary": "Chengetedza yako maziso panguva late-husiku anime marathons ne otomatiki zorora prompts pa yakasarudzwa intervals.",
    "steps": [
      {
        "title": "Vhura Nguva Yakatariswa Magadzirirwo mu Mbiri",
        "description": "Go ku Magadzirirwo > Kuratidza & App > Yeuchidza Ini ku Tora a Zorora.",
        "keywords": [
          "Ona Break",
          "Eye Hutano"
        ]
      },
      {
        "title": "Set re Break Chiyeuchidzo Frequency",
        "description": "Sarudza yese 30, 60, kana 90 maminitsi. Kutamba gently pauses ku ratidza a zorora chiyeuchidzo.",
        "keywords": [
          "Break Interval",
          "Healthy Marathon"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "Scheduling a Bedtime Chiyeuchidzo",
    "summary": "Isa nguva yekurara tanga ne pera nguva saka KuroTube reminds imi ku wrap kumusoro late-husiku kuona.",
    "steps": [
      {
        "title": "Vhura Bedtime Chiyeuchidzo Magadzirirwo",
        "description": "Go ku Magadzirirwo > Kuratidza & App > Yeuchidza Ini Apo It Ndi Nguva yekurara.",
        "keywords": [
          "Bedtime Chiyeuchidzo",
          "Sleep Schedule"
        ]
      },
      {
        "title": "Set Tanga Nguva ne Wait Until Vhidhiyo Inopera",
        "description": "Pinda yako kurara maawa ne batidza Mirira kusvika vhidhiyo inopera pamberi displaying re chiyeuchidzo.",
        "keywords": [
          "Wait Until Pedzisa",
          "Bedtime Maawa"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "Kuwedzera a Imwe Vhidhiyo ku Yakawanda Mazita Ekutamba pa Kamwe",
    "summary": "Pa imwe vhidhiyo ku Unoda Mumhanzi ne Animesheni References simultaneously kubva a imwe dialog.",
    "steps": [
      {
        "title": "Vhura Chengetedza ku Rondedzero Yekutamba Dialog",
        "description": "Dzvanya Chengetedza pasi re mutambi kana mu a vhidhiyo kadhi menyu.",
        "keywords": [
          "Multi-Rondedzero Yekutamba",
          "Checkboxes"
        ]
      },
      {
        "title": "Tarisa Zvese Chinangwa Mazita Ekutamba",
        "description": "Sarudza re checkboxes padivi yese rondedzero yekutamba imi da, ipapo vhara re modal.",
        "keywords": [
          "Sarudza Mazita Ekutamba",
          "Nekukurumidza Chengetedza"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "Searching ye a Chaiyo Vhidhiyo Mukati a Refu Ona Nhoroondo",
    "summary": "Wana mavhidhiyo imi yakatariswa weeks dzapfuura pasina nemaoko scrolling nemukati hundreds ye entries.",
    "steps": [
      {
        "title": "Vhura Nhoroondo ne Tap re Tsvaga Nhoroondo Bar",
        "description": "Go ku Nhoroondo ne dzvanya Tsvaga ona nhoroondo pa re pamusoro.",
        "keywords": [
          "Tsvaga Nhoroondo",
          "Zuva Sefa"
        ]
      },
      {
        "title": "Type Anime Musoro kana Mugadziri Mazwi Akakosha",
        "description": "Re rondedzero masefa ine simbaally ku ratidza inoenderana yapfuura mavhidhiyo.",
        "keywords": [
          "Nhoroondo Mazwi Akakosha",
          "Wana Vhidhiyo"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "Kugovera Pachena Mazita Ekutamba ku Communities ne Ye vanhu Midhiya",
    "summary": "Govera yako yakasarudzwa rondedzero ye zvakanakisisa anime kuvhura themes ne shamwari nemukati a imwe chenesa rondedzero yekutamba chinongedzo.",
    "steps": [
      {
        "title": "Set Rondedzero Yekutamba Chakavanzika ku Pachena kana Isina kunyorwa",
        "description": "Vhura yako rondedzero yekutamba ne simbisa it ndi kwete isa ku Yakavanzika saka others anogona ona it.",
        "keywords": [
          "Govera Rondedzero Yekutamba",
          "Pachena"
        ]
      },
      {
        "title": "Dzvanya Govera mu re Rondedzero Yekutamba Musoro",
        "description": "Dzvanya re Govera chiratidzo ne kopa re chinongedzo kana tumira zvakananga ku messaging maapp.",
        "keywords": [
          "Kopa Chinongedzo",
          "Anime Curation"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "Kuchengeta Imwe Mugadziri’s Rondedzero Yekutamba ku Iwer Raibhurari",
    "summary": "Tevedzera yakasarudzwa rondedzero kubva imwe zviteshi saka itsva zvikamu oneka oga mu yako Raibhurari.",
    "steps": [
      {
        "title": "Vhura re Rondedzero Yekutamba pa re Mugadziri’s Migero",
        "description": "Sarudza re Mazita Ekutamba tebhu pa chero migero peji ne vhura re rondedzero yekutamba imi da.",
        "keywords": [
          "Chengetedza External Rondedzero Yekutamba",
          "Raibhurari"
        ]
      },
      {
        "title": "Tap Wedzera (+) Chengetedza ku Raibhurari",
        "description": "Dzvanya Chengetedza Rondedzero Yekutamba saka it remains inowanikwa mu yako Raibhurari menyu.",
        "keywords": [
          "Raibhurari",
          "Otomatiki Vandudza"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "Kugadzirisa Pasina Indaneti Kudhawunirodha Stuck pa 0% kana Yakamiswa",
    "summary": "Kana dhawunirodha queues stall despite a inoshanda kubatana, vandudza re mutsara ne tarisa mudziyo kuchengetera ne Wi-Fi magadzirirwo.",
    "steps": [
      {
        "title": "Tarisa Wi-Fi Chete Magadzirirwo ne Yemahara Kuchengetera",
        "description": "Make chokwadi Wi-Fi Chete ndi kwete kuvhara yefoni kudhawunirodha ne simbisa pa shoma kwazvo 500 MB yemahara nzvimbo.",
        "keywords": [
          "Stalled Mutsara",
          "Dhawunirodha 0%"
        ]
      },
      {
        "title": "Mira ne Tangazve re Dhawunirodha Mutsara",
        "description": "Dzvanya re stalled item mu Kudhawunirodha, sarudza Mira ipapo Tangazve, kana bvisa ne re-dhawunirodha.",
        "keywords": [
          "Mira ne Tangazve",
          "Re-dhawunirodha"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "uchishandisa re Nguva Yakatariswa Kadhi ku Tevera Kuona Chiitiko",
    "summary": "Ona zuva nezuva ne vhiki nevhiki zvese ona nguva metrics zvakananga kubva yako Mbiri menyu.",
    "steps": [
      {
        "title": "Vhura Nguva Yakatariswa mu re Mbiri Tebhu",
        "description": "Vhura re Mbiri tebhu ne sarudza Nguva Yakatariswa.",
        "keywords": [
          "Nguva Yakatariswa",
          "Zuva nezuva Stats"
        ]
      },
      {
        "title": "Ongororo re Yekupedzisira 7 Mazuva Chati",
        "description": "Tarisa yako zuva nezuva average ona maminitsi ne gadzirisa zorora zviyeuchidzo kubva re zvakafanana chidzitiro.",
        "keywords": [
          "Vhiki nevhiki Chart",
          "Nguva Kudzora"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "Kupinda Yenzvimbo Kudhawunirodha Quickly Apo Completely Pasina Indaneti",
    "summary": "Shandisa nekukurumidza shortcuts ku svika yako Kudhawunirodha peji kunyange apo yako mudziyo ine zero netiweki connectivity.",
    "steps": [
      {
        "title": "Vhura KuroTube Apo Pasina Indaneti",
        "description": "Apo isina kubatana, re app inoratidza a Pasina Indaneti bhena ne a zvakananga shortcut bhatani ku Kudhawunirodha.",
        "keywords": [
          "Airplane Modhi",
          "Pasina Indaneti Shortcut"
        ]
      },
      {
        "title": "Dzvanya Vhura Kudhawunirodha",
        "description": "Sarudza chero zvasachengetedzwa vhidhiyo ku tamba pakarepo ne HD mhando ne yenzvimbo mazwi.",
        "keywords": [
          "Tamba Pasina Indaneti",
          "Yenzvimbo Mazwi"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "Sei ku Batidza Mbiri-Nhanho Kusimbisa (2FA) ne Otp",
    "summary": "Mbiri-nhanho kusimbisa protects yako KuroTube akaundi kubva isina mvumo kupinda ne requiring a Otp kodhi chero nguva kusaina mu kubva a itsva mudziyo.",
    "prerequisites": "A simbisi app (Google Simbisi / Microsoft Simbisi) kana a inoshanda foni foni nhamba.",
    "notes": "Store your emergency Backup Codes in a safe place in case you ever lose access ku your mudziyo.",
    "steps": [
      {
        "title": "Vhura Chakavanzika & Kuchengetedza Menyu",
        "description": "Go ku Magadzirirwo > Akaundi Kuchengetedza > Mbiri-Nhanho Kusimbisa.",
        "keywords": [
          "Magadzirirwo",
          "Akaundi Kuchengetedza",
          "2-Step Kusimbisa"
        ]
      },
      {
        "title": "Chinongedzo Iwer Simbisi App",
        "description": "Ongorora re chakavanzika Qr kodhi kana pinda re setup kiyi mu yako simbisi app.",
        "keywords": [
          "Chakavanzika Qr Kodhi",
          "Google Authenticator"
        ]
      },
      {
        "title": "Simbisa Iwer Yekutanga 6-Nhamba Kodhi",
        "description": "Pinda re 6-nhamba kodhi displayed mu yako simbisi app ku simbisa akaundi kudzivirira activation.",
        "keywords": [
          "6-Digit OTP",
          "Simbisa Activation"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "Managing Ona Nhoroondo, Tsvaga Nhoroondo, ne Rondedzero Yekutamba Chakavanzika",
    "summary": "KuroTube gives imi pedza kudzora pamusoro yako kuongorora nhoroondo data ku chengeta yako yako anime ona chiitiko yakavanzika.",
    "notes": "Clearing your ona nhoroondo resets personalized vhidhiyo recommendations on your Kumba feed.",
    "steps": [
      {
        "title": "Vhura Nhoroondo Magadzirirwo",
        "description": "Vhura Ona Nhoroondo kubva yako mbiri, ipapo dzvanya re Options bhatani mu re pamusoro-chakarurama kona.",
        "keywords": [
          "Ona Nhoroondo",
          "Options"
        ]
      },
      {
        "title": "Mira kana Bvisa Nhoroondo",
        "description": "Sarudza Mira Ona Nhoroondo ku ona pasina kurekodha entries, kana Bvisa Zvese Nhoroondo ku wipe yako kuona log.",
        "keywords": [
          "Mira Nhoroondo",
          "Bvisa Zvese Nhoroondo"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "Kutonga Android Mudziyo Mvumo (Kamera, Maikorofooni, ne Kuchengetera)",
    "summary": "KuroTube adheres ku re Shoma kwazvo Privilege principle, requesting chete mvumo zvakasimba inodiwa ye chaiyo mushandisi zvinhu.",
    "notes": "Iwe can revoke zvingasarudzwa permissions anytime without affecting core anime vhidhiyo playback in KuroTube.",
    "steps": [
      {
        "title": "Vhura App Mvumo Magadzirirwo",
        "description": "Go ku Magadzirirwo > App Mvumo mukati KuroTube, kana vhura Android Sisitimu Magadzirirwo > Maapp > KuroTube > Mvumo.",
        "keywords": [
          "App Mvumo",
          "Sisitimu Magadzirirwo"
        ]
      },
      {
        "title": "Tonga Kamera ne Maikorofooni Kupinda",
        "description": "Kamera ne Maikorofooni mvumo ndi chete inodiwa apo kurekodha kukwidza mu Mugadziri Studio, taking a mbiri mufananidzo, kana uchishandisa Inzwi Tsvaga.",
        "keywords": [
          "Kamera Mvumo",
          "Maikorofooni Mvumo",
          "Mugadziri Studio"
        ]
      },
      {
        "title": "Tonga Midhiya ne Kuchengetera Kupinda",
        "description": "Kuchengetera kupinda ndi yakashandiswa solely ye kuchengeta pasina indaneti kudhawunirodha ne exporting mushandisi-requested captures.",
        "keywords": [
          "Kuchengetera Mvumo",
          "Pasina Indaneti Kudhawunirodha"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "Monitoring ne Ending Inoshanda Pinda Zvikamu pa Imwe Midziyo",
    "summary": "Ongorora yese foni, taphureti, kana bhurawuza currently yakasainwa mu ku yako akaundi ne bvisa unfamiliar midziyo pakarepo.",
    "steps": [
      {
        "title": "Vhura Inoshanda Zvikamu Rondedzero mu Magadzirirwo",
        "description": "Go ku Magadzirirwo > Akaundi & Kuchengetedza ne skrola ku re Midziyo & Inoshanda Zvikamu pani.",
        "keywords": [
          "Inoshanda Sessions",
          "Unfamiliar Mudziyo"
        ]
      },
      {
        "title": "Dzvanya Buda pa Chero Unrecognized Mudziyo",
        "description": "Dzvanya re Budza/Bvisa chiratidzo inotevera ku chero inofungidzirwa mudziyo, ipapo vandudza yako akaundi pasiwedhi chakarurama kure.",
        "keywords": [
          "Pera Session",
          "Chinja Pasiwedhi"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "uchishandisa 2FA Chengeta kopi Makodhi Kana Iwe Rasa Iwer Foni",
    "summary": "Pinda ku yako akaundi kunyange kana yako simbisi mudziyo ndi lost kana broken ne entering a imwe-shandisa 8-nhamba chengeta kopi kudzorera kodhi.",
    "steps": [
      {
        "title": "Sarudza Edza Imwe Way pa re Otp Chidzitiro",
        "description": "Apo prompted ye a 6-nhamba 2FA kodhi, dzvanya re Shandisa Chimbichimbi Chengeta kopi Kodhi chinongedzo.",
        "keywords": [
          "Chengeta kopi Makodhi",
          "Lost OTP"
        ]
      },
      {
        "title": "Pinda Imwe ye Iwer Zvakachengetedzwa Chengeta kopi Makodhi",
        "description": "Pinda a unused chengeta kopi kodhi, ipapo generate a itsva isa mukati Kuchengetedza Magadzirirwo pakarepo.",
        "keywords": [
          "Emergency Kodhi",
          "Generate Itsva Makodhi"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "Turning Pa Yakavanzika Modhi Apo Kuona",
    "summary": "Ongorora ne ona mavhidhiyo pasina leaving traces mu yako ona nhoroondo, tsvaga nhoroondo, kana recommendation mbiri.",
    "steps": [
      {
        "title": "Vhura Akaundi Menyu kana Mbiri Tebhu",
        "description": "Dzvanya yako mbiri mufananidzo wembiri ne sarudza Chinja Pa Yakavanzika Modhi.",
        "keywords": [
          "Incognito Modhi",
          "Yakavanzika Browsing"
        ]
      },
      {
        "title": "Chinja Dzima Yakavanzika Modhi Apo Zvapera",
        "description": "Re yakavanzika heti chiratidzo stays inooneka mu re pamusoro bhara apo inoshanda. Dzvanya it chero nguva ku pera re yakavanzika chikamu.",
        "keywords": [
          "Kwete Nhoroondo Trace",
          "Yakavanzika Session"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "Gadziriro Chakavanzika ye Kunyorera, Mavhidhiyo Aunoda, ne Zvakachengetedzwa Mazita Ekutamba",
    "summary": "Vanza yako yakanyoreswa zviteshi ne unoda rondedzero saka chete imi anogona ona ivo.",
    "steps": [
      {
        "title": "Vhura Chakavanzika & Data mu Magadzirirwo",
        "description": "Go ku Magadzirirwo > Chakavanzika & Data ne wana re Pachena Kuoneka toggles.",
        "keywords": [
          "Subscription Chakavanzika",
          "Yakavanzika Mazita Ekutamba"
        ]
      },
      {
        "title": "Batidza Chengeta Yangu Rondedzero Yakavanzika Toggles",
        "description": "Chinja pa Chengeta zvese yangu kunyoresa yakavanzika, Chengeta yakafarirwa mavhidhiyo yakavanzika, ne Chengeta zvasachengetedzwa rondedzero yakavanzika.",
        "keywords": [
          "Chakavanzika Toggles",
          "Vanza Rondedzero"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "Kubatidza Yakaganhurirwa Modhi ye Mhuri Kuona",
    "summary": "Sefa kunze mature themes, intense violence, ne sensitive makomendi apo kugovera yako mudziyo ne vana kana mhuri.",
    "steps": [
      {
        "title": "Go ku Magadzirirwo > Chakavanzika & Data",
        "description": "Vhura Magadzirirwo ne tarisa ye re Yakaganhurirwa Modhi sarudzo.",
        "keywords": [
          "Yakaganhurirwa Modhi",
          "Mhuri Yakachengeteka"
        ]
      },
      {
        "title": "Chinja Pa Yakaganhurirwa Modhi ne Kiya ne Pin",
        "description": "Chinja pa re Yakaganhurirwa Modhi chinja. Iwe anogona zvakare kiya iyi gadziriro pa re mudziyo saka it haigoni iva casually yakadzimwa.",
        "keywords": [
          "Zvirimo Sefa",
          "Pin Lock"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "Kutonga Maikorofooni Mvumo Exclusively ye Inzwi Tsvaga",
    "summary": "KuroTube activates re maikorofooni chete apo imi dzvanya re Inzwi Tsvaga mic bhatani ne kwete records inzwi mu re kumashure.",
    "steps": [
      {
        "title": "Grant Maikorofooni Mvumo Apo Prompted",
        "description": "Re yekutanga nguva imi dzvanya re mic chiratidzo mu re tsvaga bhara, sarudza \"Apo uchishandisa re app\" pa re Android mvumo kurudziro.",
        "keywords": [
          "Maikorofooni Mvumo",
          "Inzwi Tsvaga"
        ]
      },
      {
        "title": "Ongororo kana Bvisa Mvumo Chero nguva",
        "description": "Kana previously yakarambwa, dzvanya Vhura App Magadzirirwo mu re kurudziro kana go nemukati Magadzirirwo > Chakavanzika.",
        "keywords": [
          "Bvisa Mvumo",
          "Android Mvumo"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "uchishandisa Android Mufananidzo Sarudzo Pasina Broad Kuchengetera Mvumo",
    "summary": "Apo picking mbiri avatars kana mufananidzo wechidzitiro attachments, KuroTube inoshandisa Android's yakavakwa-mu Mufananidzo Sarudzo saka re app chete accesses re mufananidzo imi sarudza.",
    "steps": [
      {
        "title": "Dzvanya Mufananidzo Isa mu Mbiri kana Nzvimbo Yekubatsira",
        "description": "Dzvanya yako mbiri mufananidzo wembiri apo kugadzirisa kana re mufananidzo wechidzitiro isa bhokisi mu a tsigiro ticket.",
        "keywords": [
          "Mufananidzo Picker",
          "Media Chakavanzika"
        ]
      },
      {
        "title": "Sarudza a Mufananidzo kubva Android Sisitimu Sarudzo",
        "description": "Chete re yakasarudzwa mufananidzo ndi yakagoverwa ne re app pasina granting kupinda ku yako entire galari.",
        "keywords": [
          "Shoma kwazvo Privilege",
          "Galari Kuchengetedza"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "Handling Pinda-Mu Yambiro kubva Unknown Locations kana Midziyo",
    "summary": "Chimbichimbi steps ku tora chakarurama kure kana imi gamuchira a kuchengetedza yambiro pamusoro a pinda-mu kubva a mudziyo imi don't recognize.",
    "steps": [
      {
        "title": "Dzvanya Kwete Ini mu re Kuchengetedza Yambiro Imeyili",
        "description": "Vhura re Kuroteam Kuchengetedza yambiro imeyili ne dzvanya Yakachengeteka Yangu Akaundi.",
        "keywords": [
          "Suspicious Pinda",
          "Yakachengeteka Akaundi"
        ]
      },
      {
        "title": "Bvisa Zvese Zvikamu, Chinja Pasiwedhi, ne Simbisa 2FA",
        "description": "Isa a itsva pasiwedhi, pera zvese inoshanda mudziyo zvikamu mu Magadzirirwo, ne ongororo yako simbisi setup.",
        "keywords": [
          "Bvisa Sessions",
          "Simbisa 2FA"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "Reporting Migero Impersonation kana Mugadziri Identity Theft",
    "summary": "Mhan'ara yekunyepedzera maakaundi pretending ku shandisa yako migero zita, mufananidzo wembiri, ne kukwidza ku mislead vaoni.",
    "steps": [
      {
        "title": "Vhura re Impersonator Migero ne Tap Three Dots",
        "description": "Famba ku re impersonator's chiteshi mbiri ne sarudza Mhan'ara Mushandisi.",
        "keywords": [
          "Impersonation",
          "Yekunyepedzera Akaundi"
        ]
      },
      {
        "title": "Sarudza Impersonation ne Sanganisira Yekutanga Migero Kero",
        "description": "Sanganisira yako ye pamutemo migero Kero saka vatariri anogona simbisa muridzi ne act kupikisa re yekunyepedzera akaundi.",
        "keywords": [
          "Simbisa Muridzi",
          "Impersonation Mhan'ara"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "Requesting Vhidhiyo Kubvisa ye Chakavanzika Kutyora kana Doxxing",
    "summary": "Kana someone's vhidhiyo exposes yako sensitive yako tsananguro pasina mvumo (kumba kero, foni nhamba, kana face), faira a privacy kubvisa chikumbiro.",
    "steps": [
      {
        "title": "Chinyorwa Vhidhiyo Kero ne Kutyora Nguva",
        "description": "Kopa re vhidhiyo chinongedzo ne re chaiyo nguva nzvimbo kupi yako yakavanzika ruzivo inooneka.",
        "keywords": [
          "Anti-Doxxing",
          "Chakavanzika Kutyora"
        ]
      },
      {
        "title": "Submit Chakavanzika Complaint nemukati Nzvimbo Yekubatsira",
        "description": "Sarudza Kuchengetedza & Chakavanzika mu re Bata Isu fomu ne specify ipi zvikamu inofanira kuva blurred kana yakabviswa.",
        "keywords": [
          "Bvisa Yako Ruzivo",
          "Chakavanzika Complaint"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "Verifying Authentic Ye pamutemo Maimeyili kubva Kuroteam Kuchengetedza",
    "summary": "Simbisa iyo pasiwedhi gadzirisa patsva meseji kana akaundi notices truly originate kubva KuroTube's ye pamutemo domeini pamberi clicking chero chinongedzo.",
    "steps": [
      {
        "title": "Tarisa Zvese Sender Kero ne SPF/DKIM Kusimbisa",
        "description": "Ye pamutemo KuroTube maimeyili ndi nguva dzese yakatumirwa kubva yakasimbiswa domains ne cha kwete ask ye yako pasiwedhi.",
        "keywords": [
          "Imeyili Authenticity",
          "Ye pamutemo Domeini"
        ]
      },
      {
        "title": "Tarisa Mu-App Kuchengetedza Pakati Apo Unsure",
        "description": "Dzivisa clicking inofungidzirwa zvinongedzo; vhura Magadzirirwo zvakananga mukati re app ku simbisa akaundi mamiriro.",
        "keywords": [
          "Anti-Kunyengedza",
          "Akaundi Status"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "Kutonga Zvingasarudzwa Yedunhu Nzvimbo Zvaunoda",
    "summary": "Nzvimbo mvumo ndi zvakasimba zvingasarudzwa ne chete yakashandiswa kana imi batidza yedunhu trend discovery ne localized muripo methods.",
    "steps": [
      {
        "title": "Ongororo Nzvimbo Chikumbiro mu Mvumo Magadzirirwo",
        "description": "Go ku Magadzirirwo > Chakavanzika & Data > App Mvumo ne ongorora Nzvimbo mamiriro.",
        "keywords": [
          "Nzvimbo Mvumo",
          "Yedunhu Trends"
        ]
      },
      {
        "title": "Sarudza Zvirimo Dunhu Nemaoko Pasina Gps",
        "description": "Iwe anogona nguva dzese sarudza yako zvirimo dunhu nemaoko mu Magadzirirwo pasina granting mudziyo Gps kupinda.",
        "keywords": [
          "Nemaoko Dunhu",
          "Kwete Gps Inodiwa"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "Kutonga Yenzvimbo Mudziyo Kuchengetera (LocalStorage & IndexedDB)",
    "summary": "Dzidza chii data ndi yakachengetedzwa munzvimbo pa yako mudziyo ne sei ku bvisa it chero nguva ye pedza chakavanzika.",
    "steps": [
      {
        "title": "Nzwisisa Chii Data Ndi Yakachengetedzwa Munzvimbo",
        "description": "Yenzvimbo kuchengetera holds dingindira zvaunoda, kutamba tangazve nguva, ne mbiri caches saka re app opens nekukurumidza pasina indaneti.",
        "keywords": [
          "IndexedDB",
          "Yenzvimbo Data"
        ]
      },
      {
        "title": "Bvisa Yenzvimbo Kuongorora Data mu Magadzirirwo",
        "description": "Vhura Magadzirirwo > Kuchengetera & Data ne sarudza Bvisa Yenzvimbo Data ku gadzirisa patsva Webview/bhurawuza chikamu kuchengetera.",
        "keywords": [
          "Bvisa Data",
          "WebView"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "Protecting Vana ne Parental Zvidzoreso",
    "summary": "Combine Yakaganhurirwa Modhi, nhoroondo mira, ne Pin locks ku chengeta kid-friendly anime kuona yakachengeteka.",
    "steps": [
      {
        "title": "Batidza Yakaganhurirwa Modhi ne Mudziyo Kiya",
        "description": "Go ku Magadzirirwo > Chakavanzika & Data, batidza Yakaganhurirwa Modhi, ne kiya it ne mudziyo kusimbisa.",
        "keywords": [
          "Parental Kudzora",
          "Kid Friendly"
        ]
      },
      {
        "title": "Dzima Kutamba Otomatiki ne Isa Zuva nezuva Chidzitiro Limits",
        "description": "Chinja dzima Kutamba Otomatiki ne isa a Zorora Chiyeuchidzo yese 30 maminitsi ku tonga zuva nezuva chidzitiro nguva.",
        "keywords": [
          "Chidzitiro Nguva",
          "Zuva nezuva Limit"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "Disabling Personalized Ads Zvichienderana pa Ona Nhoroondo",
    "summary": "Gadzirisa yako chakavanzika magadzirirwo saka promotional kurudziro kwete rely pa yako yako tsvaga kana ona nhoroondo.",
    "steps": [
      {
        "title": "Vhura Magadzirirwo > Chakavanzika & Data",
        "description": "Skrola ku re Personalization & Kuongorora chikamu pa re Chakavanzika & Data peji.",
        "keywords": [
          "Ad Personalization",
          "Data Chakavanzika"
        ]
      },
      {
        "title": "Chinja Dzima Promotional Personalization",
        "description": "Chinja re chinja Dzima ku gamuchira chete generic promotions ne zero interest tracking.",
        "keywords": [
          "Dzima Tracking",
          "Chakavanzika"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "Evaluating Safety ye Yekunze Zvinongedzo mu Mugadziri Vhidhiyo Tsananguro",
    "summary": "KuroTube inoratidza a interstitial yambiro chidzitiro chero nguva imi dzvanya potentially risky yekunze zvinongedzo mu tsananguro kana makomendi.",
    "steps": [
      {
        "title": "Ongorora Chinangwa Domeini pa re Chinongedzo Simbisaation Chidzitiro",
        "description": "Apo tapping a yekunze Kero, tarisa re izere destination domeini shown mu KuroTube's redirect kurudziro.",
        "keywords": [
          "External Chinongedzo",
          "Yambiro Dialog"
        ]
      },
      {
        "title": "Kanzura Kana re Domeini Looks Unfamiliar kana Mimics Ye pamutemo Sites",
        "description": "Dzvanya Dzoka ku KuroTube kana re destination inoshandisa lookalike spelling kana a inofungidzirwa domeini extension.",
        "keywords": [
          "Prevent Software yakaipa",
          "Spoofed Kero"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "Reviewing Akaundi Kuchengetedza Chiitiko Logs ye re Yekupedzisira 30 Mazuva",
    "summary": "Audit pasiwedhi shanduko, imeyili chinongedzo zvinovandudzwa, ne sensitive pinda-mu zviitiko pamusoro re yapfuura mwedzi.",
    "steps": [
      {
        "title": "Go ku Magadzirirwo > Akaundi & Kuchengetedza",
        "description": "Vhura Zvitsva Kuchengetedza Chiitiko pasi re Akaundi & Kuchengetedza tebhu.",
        "keywords": [
          "Kuchengetedza Log",
          "Akaundi Audit"
        ]
      },
      {
        "title": "Tarisa Nguva, Mudziyo Mhando, ne Chiito",
        "description": "Simbisa iyo yese logged kuchengetedza event matches yako yako actions.",
        "keywords": [
          "Kuchengetedza Zviitiko",
          "Pinda Nhoroondo"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "Submitting a Ye pamutemo Kodzero Kubvisa Chiziviso (DMCA Takedown)",
    "summary": "Rights holders anogona tumira a ye pamutemo takedown chiziviso kana yavo yekutanga vhidhiyo basa yaive re-yakaiswa mu zvese pasina authorization.",
    "steps": [
      {
        "title": "Prepare Proof ye Yekutanga Muridzi",
        "description": "Rekodha yako yekutanga vhidhiyo Kero, re infringing re-isa Kero, ne supporting kodzero documentation.",
        "keywords": [
          "DMCA Takedown",
          "Kodzero"
        ]
      },
      {
        "title": "Tumira re Kodzero Infringement Fomu",
        "description": "Shandisa Mhan'ara pa re vhidhiyo > Infringes Yangu Rights > Kodzero Issue saka yedu zviri pamutemo timu anogona ongororo it.",
        "keywords": [
          "Zviri pamutemo Timu",
          "Re-isa"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "Protecting Mugadziri Maakaundi Kupikisa Hijacking",
    "summary": "Tevedzera iyi yepamusoro kuchengetedza checklist ye zviteshi ne huru mtevedzeri bases ne inoshanda KuroCoin balances.",
    "steps": [
      {
        "title": "Require App-Zvichienderana 2FA Instead ye Sms",
        "description": "Simbisi maapp ndi far zvimwe resilient kupikisa SIM-swapping attacks than Sms Otp.",
        "keywords": [
          "Anti-Hijacking",
          "Authenticator App"
        ]
      },
      {
        "title": "Shandisa a Separate Dedicated Imeyili ye Studio Management",
        "description": "Kwete rondedzero yako huru pinda-mu imeyili as yako pachena bhizinesi inquiry imeyili pa yako migero peji.",
        "keywords": [
          "Bhizinesi Imeyili",
          "Mugadziri Kuchengetedza"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "Kubvisa Tsvaga Nhoroondo Oga ne Nemaoko",
    "summary": "Bvisa yapfuura izwi guru mazano imi typed mu re KuroTube tsvaga bhara.",
    "steps": [
      {
        "title": "Tap re Tsvaga Bar ku Ona Zvitsva Queries",
        "description": "Dzvanya re Tsvaga bhokisi pa re pamusoro ye re chidzitiro ne refu-dzvanya chero zvitsva izwi guru ku bvisa it individually.",
        "keywords": [
          "Tsvaga Nhoroondo",
          "Bvisa Izwi guru"
        ]
      },
      {
        "title": "Bvisa Zvese Tsvaga Nhoroondo mu Magadzirirwo",
        "description": "Go ku Magadzirirwo > Chakavanzika & Data ne tap Bvisa Tsvaga Nhoroondo ku wipe re entire log pakarepo.",
        "keywords": [
          "Bvisa Tsvaga",
          "Tsvaga Log"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "Kunzwisisa Data Encryption ne Kubatana Kuchengetedza mu KuroTube",
    "summary": "Zvese kusimbisa traffic, KuroCoin kutengeserana, ne tsigiro meseji ndi yakavharwa uchishandisa yemazuva ano TLS protocols.",
    "steps": [
      {
        "title": "Yakavharwa Pinda & Muripo Zvikamu",
        "description": "Pasiwedhi credentials ndi kwete yakachengetedzwa mu plain zvinyorwa ne zvese token exchanges occur pamusoro yakavharwa zviteshi.",
        "keywords": [
          "TLS Encryption",
          "Pasiwedhi Hashing"
        ]
      },
      {
        "title": "Chengeta Iwer App Shanduro Kumusoro ku Zuva",
        "description": "Chengeta KuroTube updated ku gamuchira re zvitsva kuchengetedza certificate renewals ne sisitimu patches.",
        "keywords": [
          "Kuchengetedza Patch",
          "Zvitsva Shanduro"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "Kutonga Android App Zviziviso ne Sisitimu Yambiro Zviteshi",
    "summary": "Gadzirisa Posita_Zviziviso pa Android 13+ saka imi chete gamuchira re chiziviso zviteshi iyo matter ku imi.",
    "steps": [
      {
        "title": "Vhura Android Chiziviso Magadzirirwo ye KuroTube",
        "description": "Vhura Mudziyo Magadzirirwo > Maapp > KuroTube > Zviziviso.",
        "keywords": [
          "Android Zviziviso",
          "Chiziviso Zviteshi"
        ]
      },
      {
        "title": "Chinja Dzima Unneeded Zviteshi",
        "description": "Chinja zviteshi sekuti as Subscription Isas, Komendi Mhinduro, kana Kuchengetedza Yambiro wega.",
        "keywords": [
          "Chiziviso Zvikamu",
          "Android 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "Reporting Yehunyanzvi Kuchengetedza Vulnerabilities (Responsible Kuratidza)",
    "summary": "Kuchengetedza researchers kana vashandisi ani wana a chakavanzika gap kana kuchengetedza bug anogona mhan'ara it responsibly ku Kuroteam.",
    "steps": [
      {
        "title": "Gwaro Reproduction Matanho Zvakachengeteka",
        "description": "Rekodha yehunyanzvi findings pasina kupinda kana altering imwe vashandisi' data kana kumhanya aggressive rodha tests.",
        "keywords": [
          "Bug Bounty",
          "Kuchengetedza Vulnerability"
        ]
      },
      {
        "title": "Tumira Mhan'ara Pasi Kuchengetedza & Chakavanzika",
        "description": "Tumira zvese tsananguro nemukati Nzvimbo Yekubatsira > Bata Isu saka yedu kuchengetedza timu anogona investigate promptly.",
        "keywords": [
          "Kuchengetedza Timu",
          "Responsible Kuratidza"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "Mazano ye Finding Anime Misoro, OSTs, ne Vagadziri Ne Chaiyo Mazwi Akakosha",
    "summary": "Shandisa KuroTube’s akangwara tsvaga bhara ku wana mavhidhiyo ne rwiyo musoro, hunhu zita, inzwi actor, kana mugadziri migero.",
    "steps": [
      {
        "title": "Dzvanya re Magnifying Glass mu re Pamusoro Musoro",
        "description": "Pinda a anime musoro kana mugadziri zita mu re KuroTube Bhawa Rekutsvaga ne sarudza kubva pakarepo mazano.",
        "keywords": [
          "Tsvaga paKuroTube",
          "Mazwi Akakosha"
        ]
      },
      {
        "title": "Shandisa Quotes ye Chaiyo Phrase Inoenderana",
        "description": "Wrap phrases mu kaviri quotes (e.g., \"Kuvhura 60Fps\") ku wana chaiyo izwi sequences.",
        "keywords": [
          "Exact Phrase",
          "Tsvaga Operators"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "uchishandisa Inzwi Tsvaga mu Chirungu ne ChiIndonesian",
    "summary": "Wana unoda anime mavhidhiyo hands-yemahara ne speaking misoro nemukati yakavakwa-mu Android kutaura recognition.",
    "prerequisites": "Maikorofooni mvumo granted ne Google kutaura recognition yakabatidzwa.",
    "steps": [
      {
        "title": "Dzvanya re Maikorofooni Chiratidzo Padivi re Tsvaga Bhara",
        "description": "Dzvanya re maikorofooni chiratidzo ku launch Tako’s kuteerera indicator.",
        "keywords": [
          "Inzwi Tsvaga",
          "Maikorofooni Chiratidzo"
        ]
      },
      {
        "title": "Speak Iwer Mazwi Akakosha Clearly",
        "description": "Say re anime musoro kana mugadziri zita aloud. Rarama transcription populates tsvaga mhedzisiro oga.",
        "keywords": [
          "Inzwi Transcription",
          "Yechokwadi-Nguva"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "Filtering Tsvaga Mhedzisiro ne Chikamu, Nguva, ne 60Fps Mhando",
    "summary": "Narrow tsvaga mhedzisiro ku zvese-kureba mavhidhiyo, Mapfupi ma clip, kana yakasimbiswa 60Fps ne 4K kukwidza.",
    "steps": [
      {
        "title": "Vhura re Sefa Pani pa Tsvaga Mhedzisiro",
        "description": "Mushure kumhanya a tsvaga, dzvanya Sefa pasi re tsvaga bhara.",
        "keywords": [
          "Tsvaga Filters",
          "60Fps"
        ]
      },
      {
        "title": "Apply Combined Criteria",
        "description": "Sarudza isa zuva (Iyi Vhiki/Iyi Mwedzi), mhando (Vhidhiyo/Migero/Rondedzero Yekutamba), ne HD/60Fps mabheji.",
        "keywords": [
          "Isa Zuva",
          "Sefa Criteria"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "Finding Zviteshi Zvakananga Ne @mubato Tsvaga",
    "summary": "Kunyora @ yakatevedzerwa ne a mugadziri mubato surfaces yavo ye pamutemo migero kadhi chakarurama pa re pamusoro.",
    "steps": [
      {
        "title": "Tanga Iwer Tsvaga Ne @",
        "description": "Mhando ye example @kuroteam kana @mugadziri_zita mu re tsvaga bhara.",
        "keywords": [
          "@handle Tsvaga",
          "Ye pamutemo Migero"
        ]
      },
      {
        "title": "Dzvanya re Migero Kadhi pa re Pamusoro",
        "description": "Re inoenderana migero kadhi ne mtevedzeri kuverenga ne Nyorera bhatani inooneka yekutanga.",
        "keywords": [
          "Migero Card",
          "Pamusoro Result"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "Exploring Zvirimo ne Nharaunda Zviri Kuitika #Hashtags",
    "summary": "Dzvanya bhuruu hashtags pamusoro misoro kana mukati tsananguro ku ongorora yakasarudzwa feed ye inoenderana anime misoro.",
    "steps": [
      {
        "title": "Dzvanya a Hashtag pa Ona kana Tsvaga Mapeji",
        "description": "Dzvanya mateki kuda #AnimeMV, #Sakuga, kana #KuroMapfupi pasi re vhidhiyo mutambi.",
        "keywords": [
          "#Teki",
          "Hashtag"
        ]
      },
      {
        "title": "Ongorora re Yakasarudzwa Hashtag Peji",
        "description": "Re hashtag peji showcases re zvizhinji zvinozivikanwa ne itsva kwazvo kukwidza uchishandisa iyo teki.",
        "keywords": [
          "Teki Curation",
          "Zviri Kuitika"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "Meeting Tako re Inodyidzana Mascot mu App Menus",
    "summary": "Tako re yakanaka chibi bhuruu octopus ndi KuroTube’s ye pamutemo mascot featuring 12 inofamba maitiro ne inzwi mhedzisiro.",
    "steps": [
      {
        "title": "Dzvanya Tako mu re Musoro kana Kufamba Dhirowa",
        "description": "Dzvanya Tako pa re pamusoro bhara kana mukati re mascot danho mu re Kufamba Dhirowa.",
        "keywords": [
          "Tako Mascot",
          "12 Expressions"
        ]
      },
      {
        "title": "Cycle Maitiro ne Playful Inzwi Mhedzisiro",
        "description": "Yese dzvanya cycles nemukati inofamba maitiro kuda Anofara, Winking, Love, ne Excited.",
        "keywords": [
          "Tako Animesheni",
          "Mascot SFX"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "Toggling Tako Kufamba Kwechidhoris ku Chengetedza Battery",
    "summary": "Kana imi prefer a static chitarisiko pasina mascot kufamba mu menus, chinja Tako mifananidzo inofamba dzima mu imwe dzvanya.",
    "steps": [
      {
        "title": "Vhura Magadzirirwo > Kuratidza & App",
        "description": "Vhura Magadzirirwo ne go ku Kuratidza & App.",
        "keywords": [
          "Kufamba Kwechidhori",
          "Chengetedza Battery"
        ]
      },
      {
        "title": "Chinja Kufamba Kwechidhoris",
        "description": "Chinja Kufamba Kwechidhoris pa kana dzima chero nguva according ku yako yekuona zvaunoda.",
        "keywords": [
          "Animesheni Chinja",
          "Kuratidza Preference"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "uchishandisa Kumba Chikamu Chips ku Chinja Misoro Quickly",
    "summary": "Re chikamu bhara pa re pamusoro ye Kumba rega imi sefa yako feed mu Anime MV, Mitambo, Mumhanzi Mabutiro, kana Mavlog pakarepo.",
    "steps": [
      {
        "title": "Skrola re Chikamu Bhara pa re Pamusoro ye Kumba",
        "description": "Pa Kumba, svaira horizontally mhiri chips kuda Zvese, Anime MV, Mitambo, Mumhanzi Mabutiro, ne Tutorials.",
        "keywords": [
          "Chikamu Chips",
          "Kumba Feed"
        ]
      },
      {
        "title": "Tap Iwer Inodiwa Chikamu",
        "description": "Re vhidhiyo feed zvinovandudzwa chakarurama kure; dzvanya Zvese ku dzoka ku yako blended Kumba feed.",
        "keywords": [
          "Kumba Sefa",
          "Anime MV"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "Kuvanza Unwanted Mavhidhiyo Ne Kwete Anofarira",
    "summary": "Tell Kumba kurudziro apo imi ramba a yakakurudzirwa musoro saka yeramangwana mazano become sharper.",
    "steps": [
      {
        "title": "Dzvanya Tatu Madoti pa a Kumba Vhidhiyo Kadhi",
        "description": "Vhura re tatu-doti menyu pa chero vhidhiyo kadhi imi da ku bvisa kubva Kumba.",
        "keywords": [
          "Kwete Anofarira",
          "Kumba Feed"
        ]
      },
      {
        "title": "Sarudza Kwete Anofarira ne Zvingasarudzwa Chikonzero",
        "description": "Re vhidhiyo disappears pakarepo ne imi anogona provide mhinduro kuda Kare yakatariswa kana Kwete yangu interest.",
        "keywords": [
          "Recommendation Reason",
          "Tune Feed"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "Stopping Kurudziro Kubva a Chaiyo Migero",
    "summary": "Kana a unfollowed migero inochengeta appearing mu yako mazano, nyararidza yayo kurudziro easily.",
    "steps": [
      {
        "title": "Vhura Tatu Madoti pa Chero Vhidhiyo Kubva Iyo Migero",
        "description": "Dzvanya re tatu-doti chiratidzo pa re kadhi mu Kumba kana Kumusoro Inotevera.",
        "keywords": [
          "Ita Kwete Recommend",
          "Nyararidza Migero"
        ]
      },
      {
        "title": "Sarudza Don’t Recommend Migero",
        "description": "Mavhidhiyo kubva iyo migero mira appearing mu Kumba mazano kunze kwekunge imi tsvaga ye ivo.",
        "keywords": [
          "Chenesa Feed",
          "Preferences"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "Sei KuroTube Kumba Kurudziro Basa ne Sei ku Gadzirisa patsva Ivo",
    "summary": "Dzidza chii signals shape yako Kumba feed ne sei ku gadzirisa patsva yako recommendation mbiri kubva scratch.",
    "steps": [
      {
        "title": "Understand Key Recommendation Signals",
        "description": "Mazano reflect ona nhoroondo, yakanyoreswa zviteshi, ona completion mwero, ne yakafarirwa mavhidhiyo.",
        "keywords": [
          "Kumba Algorithm",
          "Interest Signals"
        ]
      },
      {
        "title": "Gadzirisa patsva Kurudziro ne Kubvisa Nhoroondo",
        "description": "Vhura Magadzirirwo > Chakavanzika & Data ne bvisa Ona & Tsvaga Nhoroondo ku tanga fresh.",
        "keywords": [
          "Gadzirisa patsva Algorithm",
          "Vandudza Feed"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "Enabling ne Customizing re Oled Rima Dingindira (#00040C)",
    "summary": "KuroTube zvinhu a deep Oled rima dingindira ne cyan accents (#2596iva) ye comfortable husiku kuona ne AMOLED power savings.",
    "steps": [
      {
        "title": "Vhura Dingindira mu Kuratidza Magadzirirwo",
        "description": "Go ku Magadzirirwo > Kuratidza & App > App Dingindira.",
        "keywords": [
          "Oled Rima Dingindira",
          "AMOLED"
        ]
      },
      {
        "title": "Sarudza Rima, Chiedza, kana Tevedzera Sisitimu",
        "description": "Sarudza Rima Modhi ye yepamusoro-deep #00040C Oled kusiyana pa compatible zvidzitiro.",
        "keywords": [
          "Rima Modhi",
          "Comfortable Kusiyana"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "uchishandisa KuroTube Ne Android TalkBack Chidzitiro Reader",
    "summary": "Zvese kufamba items, chiito zviratidzo, ne vhidhiyo makadhi sanganisira descriptive mavara ye Android chidzitiro-reader vashandisi.",
    "steps": [
      {
        "title": "Batidza TalkBack mu Android Kuwanikwa Magadzirirwo",
        "description": "Chinja pa Android’s chidzitiro reader mu yako mudziyo sisitimu kuwanikwa magadzirirwo.",
        "keywords": [
          "TalkBack",
          "Accessibility"
        ]
      },
      {
        "title": "Svaira Kuruboshwe kana Chakarurama ku Famba Inodyidzana Zvidzoreso",
        "description": "TalkBack announces vhidhiyo misoro, durations, migero names, ne mutambi kudzora functions.",
        "keywords": [
          "Chidzitiro Reader",
          "Spoken Navigation"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "Adjusting Sisitimu & Mu-App Mavara Chiyero ye Easier Kuverenga",
    "summary": "KuroTube respects sisitimu mavara scaling ne inopa dedicated zvinyorwa sizing ye effortless readability.",
    "steps": [
      {
        "title": "Gadzirisa Mavara Saizi mu Mudziyo Kuratidza Magadzirirwo",
        "description": "Vhura Android Magadzirirwo > Kuratidza > Mavara Saizi & Maitiro ku chiyero UI zvinyorwa.",
        "keywords": [
          "Mavara Scale",
          "Readability"
        ]
      },
      {
        "title": "Scale Mutambi Mazwi Wega",
        "description": "Mukati re mutambi, dzvanya Giya > Mazwi > Mavara Saizi ku chinja saizi mazwi separately.",
        "keywords": [
          "Subtitle Saizi",
          "Huru Zvinyorwa"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "Kutamba Butiro Nziyo & Anime OSTs Ne Mumhanzi Modhi",
    "summary": "Mumhanzi & Butiro mavhidhiyo carry a chinyorwa bheji ne tsigiro continuous rondedzero yekutamba ne kumashure kuteerera.",
    "steps": [
      {
        "title": "Sarudza Mumhanzi / Kavha NeRemix pa Kumba",
        "description": "Dzvanya re Kavha NeRemix chip pa re pamusoro ye Kumba kana tsvaga ye yako unoda anisong.",
        "keywords": [
          "Mumhanzi Modhi",
          "Kavha NeRemix"
        ]
      },
      {
        "title": "Batidza Kumashure Tamba kana Dzokorora",
        "description": "Mutsara mumhanzi mavhidhiyo sequentially kana chinja pa kumashure inzwi ku listen apo uchishandisa imwe maapp.",
        "keywords": [
          "Anisong",
          "Mumhanzi Rondedzero Yekutamba"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "Discovering Itsva Anime Releases nemukati Zvakasarudzwa & Zviri Kuitika",
    "summary": "Chengeta kumusoro ne itsva sakuga kucheka, vhiki nevhiki pamusoro AMVs, ne zviri kuitika hurukuro mhiri re nharaunda.",
    "steps": [
      {
        "title": "Tarisa Mavhidhiyo Akasarudzwa pa re Pamusoro ye Kumba",
        "description": "Vhura Kumba ku ongorora Mavhidhiyo Akasarudzwa yakasarudzwa ne yekuona mhando ne rising engagement.",
        "keywords": [
          "Mavhidhiyo Akasarudzwa",
          "Zviri Kuitika Anime"
        ]
      },
      {
        "title": "Ongorora Chikamu Trends",
        "description": "Shandisa chikamu chips ku tarisa zviri kuitika picks mhiri Mumhanzi, Mitambo, ne Anime MV.",
        "keywords": [
          "Zviri Kuitika Charts",
          "Ongorora"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "uchishandisa Adaptive Kufamba Layouts pa Mapiritsi ne Foldables",
    "summary": "Pa yakafara zvidzitiro, mapiritsi, ne foldables, KuroTube oga adapts pasi kufamba mu a divi Kufamba Rail.",
    "steps": [
      {
        "title": "Tenderedza Taphureti kana Unfold Iwer Foldable Mudziyo",
        "description": "Kamwe chidzitiro width crosses re taphureti breakpoint, huru kufamba moves zvakachena ku re kuruboshwe mucheto.",
        "keywords": [
          "Taphureti Marongero",
          "Foldable"
        ]
      },
      {
        "title": "Collapse kana Expand re Sidebar ku Fit",
        "description": "Dzvanya re pamusoro-kuruboshwe menyu chiratidzo ku expand divi mavara kana diki ivo ku zviratidzo.",
        "keywords": [
          "Diki Sidebar",
          "Huru Chidzitiro"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "Kugadzirisa Zvirimo Mutauro ne Yedunhu Recommendation Zvaunoda",
    "summary": "Gadzirisa yako zvirimo dunhu apo imi da zviri kuitika feed tailored ku Indonesia, Japan, kana Yepasi rose vagadziri.",
    "steps": [
      {
        "title": "Vhura Magadzirirwo > Kuratidza & App",
        "description": "Skrola ku Nzvimbo & Zvirimo Mutauro mukati Kuratidza & App magadzirirwo.",
        "keywords": [
          "Zvirimo Dunhu",
          "ChiJapani Vagadziri"
        ]
      },
      {
        "title": "Sarudza Iwer Inodiwa Zviri Kuitika Dunhu",
        "description": "Sarudza Indonesia, Japan, kana Yepasi rose saka yako Kumba feed reflects yako yakasarudzwa dunhu.",
        "keywords": [
          "Indonesia",
          "Yepasi rose"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "uchishandisa Nekukurumidza Tsvaga Mazano ne Zvinozivikanwa Mazwi Akakosha",
    "summary": "As imi mhando chete a izwi kana mbiri, autocomplete suggests inoenderana anime nhevedzano ne zviri kuitika misoro.",
    "steps": [
      {
        "title": "Tanga Kunyora mu re KuroTube Tsvaga Bhara",
        "description": "Mhando re yekutanga vashoma mavara ye a anime musoro pamberi hitting Tsvaga.",
        "keywords": [
          "Tsvaga Suggestions",
          "Autocomplete"
        ]
      },
      {
        "title": "Tap a Suggestion kana Shandisa re Refine Arrow",
        "description": "Dzvanya chero suggestion ku tsvaga chakarurama kure, kana dzvanya re museve chiratidzo ku refine it further.",
        "keywords": [
          "Refine Query",
          "Nekukurumidza Tsvaga"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "Disabling Tsvaga Mazano Zvichienderana pa Yapfuura Nhoroondo",
    "summary": "Chengeta yako tsvaga bhara chenesa pa yakagoverwa zvidzitiro ne pauchishandisa yapfuura izwi guru nhoroondo kuchengetera.",
    "steps": [
      {
        "title": "Go ku Magadzirirwo > Chakavanzika & Data",
        "description": "Vhura Chakavanzika & Data ne skrola ku Tsvaga Nhoroondo magadzirirwo.",
        "keywords": [
          "Mira Tsvaga Nhoroondo",
          "Chenesa Tsvaga Bar"
        ]
      },
      {
        "title": "Batidza Mira Tsvaga Nhoroondo",
        "description": "Chinja pa Mira Tsvaga Nhoroondo saka yeramangwana queries ndi kwete yakachengetedzwa as mazano.",
        "keywords": [
          "Tsvaga Chakavanzika",
          "Mira"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "Kubatidza Distraction-Yemahara Tarisa Modhi pa re Ona Peji",
    "summary": "Vanza divi kurudziro ne makomendi kwenguva apo immersing imi mega mu dramatic zvikamu.",
    "steps": [
      {
        "title": "Sarudza Theater Modhi kana Chidzitiro chizere mu re Mutambi",
        "description": "Dzvanya Theater Modhi ku spotlight re yakafara vhidhiyo chidzitiro.",
        "keywords": [
          "Focus Modhi",
          "Distraction-Yemahara"
        ]
      },
      {
        "title": "Chinja Dzima Danmaku Kwenguva Kana Inodiwa",
        "description": "Dzvanya re Danmaku chinja ku bvisa inoyangarara zvinyorwa panguva kiyi yemanzwiro zviitiko.",
        "keywords": [
          "Vanza Danmaku",
          "Cinematic Modhi"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "Kunzwisisa Yakasimbiswa Mabheji ne Mumhanzi Mavara pa Vhidhiyo Makadhi",
    "summary": "Dzidza chii yakasimbiswa checkmarks, mumhanzi-chinyorwa mabheji, ne 60Fps/Rarama mateki mean mhiri vhidhiyo makadhi.",
    "steps": [
      {
        "title": "Identify Bhuruu Checkmarks ne Mumhanzi Chinyorwa Mabheji",
        "description": "A bhuruu checkmark marks a ye pamutemo yakasimbiswa migero, apo a mumhanzi chinyorwa marks ye pamutemo muimbi kuburitsa.",
        "keywords": [
          "Yakasimbiswa Bheji",
          "Mumhanzi Chitaridzo"
        ]
      },
      {
        "title": "Tarisa Kujeka ne Nguva Mabheji pa Mifananidzo midiki",
        "description": "Re pasi-chakarurama mufananidzo mudiki kona inoratidza zvese nguva, kana tsvuku Rarama apo kutepfenyura rarama.",
        "keywords": [
          "Rarama Bheji",
          "Vhidhiyo Nguva"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "uchishandisa Refu-Dzvanya Nekukurumidza Actions pa Vhidhiyo Makadhi",
    "summary": "Chengetedza ku Ona Gare Gare kana kopa zvinongedzo faster ne kudzvanya ne kubata chero vhidhiyo kadhi pa Kumba.",
    "steps": [
      {
        "title": "Dzvanya ne Bata Chero Vhidhiyo Kadhi ye 1 Yechipiri",
        "description": "Pa Kumba kana tsvaga feed, dzvanya ne bata re musoro kana mufananidzo mudiki.",
        "keywords": [
          "Refu Press",
          "Context Menyu"
        ]
      },
      {
        "title": "Sarudza a Nekukurumidza Chiito Kubva re Menyu",
        "description": "Sarudza Chengetedza ku Ona Gare Gare, Wedzera ku Mutsara, Chengetedza ku Rondedzero Yekutamba, kana Govera.",
        "keywords": [
          "Nekukurumidza Actions",
          "Mutsara"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "Reporting Isina kukodzera Tsvaga Results kana Autocomplete Predictions",
    "summary": "Rubatsiro chengeta tsvaga chenesa ne reporting misleading kana mutemo-violating autocomplete predictions.",
    "steps": [
      {
        "title": "Refu-Dzvanya re Problematic Tsvaga Suggestion",
        "description": "Mukati autocomplete mazano, dzvanya ne bata re isina kukodzera prediction mutsara.",
        "keywords": [
          "Mhan'ara Prediction",
          "Autocomplete"
        ]
      },
      {
        "title": "Sarudza Mhan'ara Tsvaga Prediction",
        "description": "Sarudza a mhan'ara chikonzero ne tumira saka yedu tsvaga mhando timu anogona ongororo ne sefa it.",
        "keywords": [
          "Tsvaga Mhando",
          "Sefa Suggestions"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "Kugadzirisa matambudziko Vhidhiyo Buffering, Stuttering, kana Zvishoma nezvishoma Kutamba",
    "summary": "Stuttering kana buffering ndi kazhinji caused ne fluctuating netiweki bandwidth, accumulated app kuchengetera kwenguva, kana a vhidhiyo kujeka iyo exceeds yako kubatana kumhanya.",
    "notes": "If buffering persists across zvese videos, check whether your mudziyo Battery Saver mode is throttling GPU performance.",
    "steps": [
      {
        "title": "Tarisa Netiweki Chiratidzo Stability",
        "description": "Simbisa yako Wi-Fi kana 4G/5G chiratidzo ndi steady. Iwe anogona edza ne kuvhura imwe peji ku simbisa inoshanda data availability.",
        "keywords": [
          "Netiweki Stability",
          "Wi-Fi",
          "4G/5G Chiratidzo"
        ]
      },
      {
        "title": "Kwenguva Pasi Vhidhiyo Kujeka",
        "description": "Dzvanya re Giya chiratidzo pa re mutambi ne nhanho pasi kujeka kubva 1080p 60Fps ku 720p kana 480p ku lighten data kurodha.",
        "keywords": [
          "Gear Chiratidzo",
          "720p Kujeka",
          "480p Kujeka"
        ]
      },
      {
        "title": "Rodhazve Mutambi Session",
        "description": "Dhonza pasi pa re chidzitiro ku vandudza re peji, kana vhara re mutambi ne reopen re vhidhiyo.",
        "keywords": [
          "Vandudza Peji",
          "Rodhazve"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "Kugadzirisa Missing Inzwi kana Kunze-ye-Wiriranisa Inzwi ne Vhidhiyo",
    "summary": "Silent kutamba kana inzwi lagging a vashoma masekonzi shure hunhu lip-wiriranisa anogona iva resolved ne a vashoma nekukurumidza inzwi calibration matanho.",
    "notes": "KuroTube's opening sequence uses high-definition stereo audio directly integrated with your device audio hardware.",
    "steps": [
      {
        "title": "Tarisa Yemuviri Midhiya Inzwi Danho",
        "description": "Dzvanya yako phone's yemuviri Inzwi Kumusoro bhatani. Simbisa re midhiya inotsvedza ndi pamusoro 50% ne kwete muted kana silenced ne Ita Kwete Disturb.",
        "keywords": [
          "Inzwi Kumusoro",
          "Media Inotsvedza",
          "Silent Modhi"
        ]
      },
      {
        "title": "Tarisa Bluetooth Inzwi Mudziyo Kubatana",
        "description": "Kana uchishandisa isina waya earbuds kana speakers, make chokwadi a pasi-kunonoka codec (AAC/aptX) ndi yakabatidzwa ku minimize Bluetooth inzwi lag.",
        "keywords": [
          "Bluetooth Earphones",
          "Pasi Latency",
          "AAC Codec"
        ]
      },
      {
        "title": "Resync re Vhidhiyo Mutambi",
        "description": "Dzokera 5 masekonzi ne kaviri-tapping re kuruboshwe divi ye re chidzitiro ku re-ronga re inzwi ne vhidhiyo decoders.",
        "keywords": [
          "Dzokera 5 Masekonzi",
          "Inzwi Decoder"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "Sei ku Bvisa App Kuchengetera kwenguva ne Vandudza Iwer KuroTube Shanduro",
    "summary": "Periodically kubvisa yenguva kuchengetera kwenguva mafaira inochengeta KuroTube lightweight, snappy, ne yemahara ye chitarisiko glitches.",
    "notes": "Clearing cache kwete deletes your akaundi kana Ona Gare Gare mutsara.",
    "steps": [
      {
        "title": "Vhura KuroTube Magadzirirwo",
        "description": "Vhura Magadzirirwo kubva re app kufamba divi.",
        "keywords": [
          "Magadzirirwo",
          "App Kuchengetera kwenguva"
        ]
      },
      {
        "title": "Sarudza Bvisa Kuchengetera kwenguva Sarudzo",
        "description": "Skrola ku Kuchengetera & Data ne dzvanya Bvisa App Kuchengetera kwenguva. Yenguva mafaira ne mifananidzo midiki ndi yakabviswa pasina deleting yako pasina indaneti kudhawunirodha.",
        "keywords": [
          "Bvisa Kuchengetera kwenguva",
          "Kuchengetera & Data",
          "Temporary Mafaira"
        ]
      },
      {
        "title": "Tarisa ye Zvitsva Shanduro Zvinovandudzwa",
        "description": "Pasi NezveKuroTube, dzvanya Tarisa ye Zvinovandudzwa ku simbisa imi ndi kumhanya re zvitsva bug fixes ne 60Fps stability improvements.",
        "keywords": [
          "NezveKuroTube",
          "Tarisa Updates",
          "60Fps Stability"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "Kugadzirisa Nhema Vhidhiyo Chidzitiro Apo Inzwi Inochengeta Kutamba",
    "summary": "A nhema mufananidzo ne kushanda inzwi ndi typically caused ne a hardware vhidhiyo decoder initialization hiccup kana a Pip hwindo shanduko.",
    "steps": [
      {
        "title": "Chinja Kujeka Imwe Nhanho ku Gadzirisa patsva Decoder",
        "description": "Dzvanya Giya Chiratidzo > Vhidhiyo Mhando, sarudza a yakasiyana kujeka (e.g., 1080p ku 720p), ipapo chinja dzokera.",
        "keywords": [
          "Nhema Chidzitiro",
          "Decoder Gadzirisa patsva"
        ]
      },
      {
        "title": "Vandudza Android Sisitimu Webview ne Tangazve App",
        "description": "Simbisa Android Sisitimu Webview ndi kumusoro ku zuva, ipapo svaira KuroTube yakavharwa kubva Zvitsva Maapp ne relaunch.",
        "keywords": [
          "Sisitimu WebView",
          "Tangazve App"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "Handling Unexpected App Crashes (Force Vhara)",
    "summary": "Dzivirira sudden crashes ne freeing kumusoro kumashure RAM ne kubvisa corrupted Webview kuchengetera kwenguva mafaira.",
    "steps": [
      {
        "title": "Vhara Heavy Kumashure Maapp",
        "description": "Leave adequate yemahara RAM ne pa shoma kwazvo 1 GB ye yemahara yemukati kuchengetera pamberi kutamba 4K 60Fps kutepfenyura.",
        "keywords": [
          "Force Vhara",
          "Mudziyo RAM"
        ]
      },
      {
        "title": "Bvisa App Kuchengetera kwenguva mu Android Magadzirirwo",
        "description": "Go ku Mudziyo Magadzirirwo > Maapp > KuroTube > Kuchengetera > Bvisa Kuchengetera kwenguva (dzivisa Bvisa Data kana imi na pasina indaneti kudhawunirodha).",
        "keywords": [
          "Android Bvisa Kuchengetera kwenguva",
          "Stability"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "Kugadzirisa Chidzitiro chizere Kwete Rotating Oga ku Nzvimbo",
    "summary": "Kana kudzvanya chidzitiro chizere kana tilting yako foni inokundikana ku chinja kutarisana, tarisa yako Android sisitimu kutenderera kiya.",
    "steps": [
      {
        "title": "Tarisa Otomatiki-Tenderedza Chinja mu Android Nekukurumidza Magadzirirwo",
        "description": "Svaira pasi yako mamiriro bhara ne simbisa iyo Otomatiki-Tenderedza ndi turned pa.",
        "keywords": [
          "Otomatiki-Rotate",
          "Chidzitiro chizere"
        ]
      },
      {
        "title": "Dzvanya re Chidzitiro chizere Furemu Chiratidzo Nemaoko",
        "description": "Dzvanya re kona-brackets chidzitiro chizere chiratidzo mu re pasi-chakarurama mutambi kona ku force nzvimbo pasina relying pa re gyroscope.",
        "keywords": [
          "Nzvimbo Orientation",
          "Gyroscope Sensor"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "Syncing Yemuviri Foni Inzwi Buttons ne KuroTube Mutambi Inotsvedza",
    "summary": "KuroTube integrates hardware AudioManager zviitiko saka kudzvanya yako phone's divi inzwi makiyi stays mu wiriranisa ne re mu-mutambi inzwi bhara.",
    "steps": [
      {
        "title": "Simbisa Inzwi Makiyi Kudzora Midhiya Tepfyenura",
        "description": "Mukati re KuroTube mutambi, Inzwi Kumusoro/Pasi makiyi oga kudzora re Android midhiya inzwi tepfyenura.",
        "keywords": [
          "Yemuviri Inzwi",
          "Media Tepfyenura"
        ]
      },
      {
        "title": "Tarisa Usavhiringidze kana Yakachengeteka Inzwi Limits",
        "description": "Kana inzwi stops increasing yapfuura 70%, tarisa ye Android's Yakachengeteka Headphone Inzwi Muganhu yambiro kurudziro.",
        "keywords": [
          "Inzwi Limit",
          "Sync"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "Handling Stalled kana Zvishoma nezvishoma App Opening Intro Animesheni",
    "summary": "Re KuropeningH/KuropeningV launch kutanga adapts oga ku chidzitiro kutarisana ne a 7.5-yechipiri safety timeout.",
    "steps": [
      {
        "title": "Mirira ye Otomatiki Shanduko ku Kumba",
        "description": "Kana CPU rodha ndi pamusoro pa startup, re app oga skips yapfuura re kutanga mushure a vashoma masekonzi mu Kumba.",
        "keywords": [
          "App Intro",
          "Kumba Shanduko"
        ]
      },
      {
        "title": "Chengeta Mudziyo Kutarisana Steady ye re Yekutanga 3 Masekonzi",
        "description": "Dzivisa rotating yako mudziyo repeatedly panguva re kuvhura animesheni saka re yemuno mutambi inoita kwete rodhazve re asset.",
        "keywords": [
          "Yekutanga Orientation",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "Resolving Vhidhiyo Isas Stuck pa a Chokwadi Percentage",
    "summary": "Tangazve huru vhidhiyo kukwidza interrupted ne netiweki switches kana mudziyo kurara modhi.",
    "steps": [
      {
        "title": "Kwenguva Chengeta Chidzitiro Pa / Unrestrict Bhatiri Apo Isaing",
        "description": "Chengeta re chidzitiro inoshanda kana exempt KuroTube kubva kumashure bhatiri throttling apo uploading mafaira pamusoro 1 GB.",
        "keywords": [
          "Isa Stuck",
          "Battery"
        ]
      },
      {
        "title": "Tangazve kubva Mugadziri Studio Zvakanyorwa",
        "description": "Re-sarudza re zvakafanana vhidhiyo faira mu Studio; kukwidza oga tangazve kubva re yekupedzisira yapera chunk apo inotsigirwa.",
        "keywords": [
          "Tangazve Isa",
          "Studio Drafts"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "Kugadzirisa Mifananidzo midiki ne Migero Avatars Failing ku Rodha pa Kumba",
    "summary": "Fix grey placeholder boxes kana broken mufananidzo zviratidzo ne checking Dns masefa ne refreshing re mufananidzo kuchengetera kwenguva.",
    "steps": [
      {
        "title": "Tarisa Kana Yakavanzika Dns kana Ad-Blockers Vhara Assets",
        "description": "Aggressive Dns mitemo anogona vhara yekunze mufananidzo CDNs. Edza kwenguva kuchinja dzima yakagadzirwa Yakavanzika Dns.",
        "keywords": [
          "Missing Thumbnails",
          "Yakavanzika Dns"
        ]
      },
      {
        "title": "Dhonza Pasi Kumba Chidzitiro ku Rodhazve",
        "description": "Dhonza ku vandudza kana bvisa mufananidzo kuchengetera kwenguva pasi Magadzirirwo > Kuchengetera & Data.",
        "keywords": [
          "Pull ku Vandudza",
          "Mufananidzo Kuchengetera kwenguva"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "Reducing Bhatiri Drain Apo Kuona 60Fps Anime",
    "summary": "60Fps ne 4K decoding demand pamusoro GPU throughput; tevedzera idzi mazano ku preserve bhatiri panguva refu kuona zvikamu.",
    "steps": [
      {
        "title": "Shandisa 720p kana Yakajairika 1080p Pasi 25% Bhatiri",
        "description": "Stepping pasi kubva 4K ku 1080p kana 720p kucheka hardware vhidhiyo decoding power kushandisa substantially.",
        "keywords": [
          "Chengetedza Battery",
          "60Fps"
        ]
      },
      {
        "title": "Shandisa Oled Rima Dingindira ne Moderate Kupenya",
        "description": "Re #00040C rima dingindira turns dzima nhema Oled pixels ne inochengeta yako foni kumhanya cooler.",
        "keywords": [
          "Oled Kuratidza",
          "Mudziyo Temperature"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "Preventing Foni Overheating Panguva Rarama Kutepfenyura kana 4K Kutamba",
    "summary": "Dzivirira thermal throttling ne furemu drops caused ne mudziyo heat buildup panguva extended kuona zvikamu.",
    "steps": [
      {
        "title": "Bvisa Thick Cases ne Dzivisa Nekukurumidza Charging Apo Kuona",
        "description": "Nekukurumidza charging simultaneously ne 60Fps kutepfenyura dramatically increases bhatiri heat.",
        "keywords": [
          "Overheating",
          "Thermal Throttling"
        ]
      },
      {
        "title": "Chinja Dzima Yakapoteredza Modhi ne Nhanho Pasi ku 720p60",
        "description": "Give yako foni a 5-miniti nguva yekumirira kana deredza GPU workload ne disabling extra yekuona shaders.",
        "keywords": [
          "Reduce GPU Rodha",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "Kugadzirisa Bluetooth Inzwi Kunonoka pa TWS Earbuds ne Mahedhifoni",
    "summary": "Kana inzwi lags a fraction ye a yechipiri shure vhidhiyo pa isina waya mahedhifoni, batidza pasi-kunonoka modhi pa yako inzwi giya.",
    "steps": [
      {
        "title": "Chinja Pa Game / Pasi Kunonoka Modhi mu Iwer Earbuds App",
        "description": "Zvizhinji yemazuva ano TWS earbuds sanganisira a Game Modhi iyo drops Bluetooth kunonoka kubva ~250ms ku pasi 60ms.",
        "keywords": [
          "Bluetooth TWS",
          "Game Modhi"
        ]
      },
      {
        "title": "Chinja Inzwi Codec mu Android Magadzirirwo Kana Inodiwa",
        "description": "Shandisa AAC kana aptX Adaptive codecs kupi inotsigirwa ne deredza 2.4GHz isina waya interference.",
        "keywords": [
          "AAC Codec",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "Adjusting Kuratidza Fit ye Notches, Punch-Holes & Mucheto-ku-Mucheto Zvidzitiro",
    "summary": "KuroTube fully inotsigira Android Mucheto-ku-Mucheto insets saka mamiriro mabhara ne kufamba zviito kwete obscure inodyidzana zvidzoreso.",
    "steps": [
      {
        "title": "Shandisa Yemuno 16:9 Fit Kana a Kamera Kucheka Mabutiro Mazwi",
        "description": "Pincha inward panguva chidzitiro chizere kutamba ku dzoka re vhidhiyo mukati yakachengeteka margins kure kubva re front kamera kucheka.",
        "keywords": [
          "Kamera Kucheka",
          "Edge-ku-Edge"
        ]
      },
      {
        "title": "Tarisa Android Chidzitiro chizere App Kucheka Gadziriro",
        "description": "Pasi Android Magadzirirwo > Kuratidza > Kamera Kucheka / Chidzitiro chizere Maapp, simbisa KuroTube ndi isa ku Otomatiki.",
        "keywords": [
          "Punch-Hole",
          "Status Bar"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "uchishandisa KuroTube mu Paradzanisa-Chidzitiro ne Yakawanda-Hwindo Modhi",
    "summary": "Ona anime mu re pamusoro hafu ye yako chidzitiro apo taking manotsi kana replying ku meseji mu re pasi hafu pa Android.",
    "steps": [
      {
        "title": "Vhura Zvitsva Maapp ne Dzvanya re KuroTube App Chiratidzo",
        "description": "Dzvanya re KuroTube chiratidzo pamusoro yayo tarisa kare kadhi mu re Android Zvitsva Maapp switcher.",
        "keywords": [
          "Split Chidzitiro",
          "Multi-Window"
        ]
      },
      {
        "title": "Sarudza Paradzanisa Chidzitiro ne Sarudza a Yechipiri App",
        "description": "KuroTube's responsive UI oga adapts ku narrow container dimensions.",
        "keywords": [
          "Responsive Marongero",
          "Multitasking"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "Kugadzirisa Chaiyo Keyboard Covering Komendi kana Danmaku Yekupinda Fields",
    "summary": "Kana re pa-chidzitiro keyboard obscures re komendi yekupinda bhokisi apo kunyora, gadzirisa skrola tarisa kana chinja kutarisana kwenguva.",
    "steps": [
      {
        "title": "Skrola re Komendi Dhirowa Kumusoro Slightly Pamberi Kunyora",
        "description": "Dzvanya re komendi bhokisi saka re chidzitiro scrolls re yekupinda zvakachena pamusoro re soft keyboard.",
        "keywords": [
          "Soft Keyboard",
          "Komendi Box"
        ]
      },
      {
        "title": "Shandisa Portrait Modhi ye Refu Makomendi",
        "description": "Bata re foni vertically apo composing refu mhinduro ye hukuru kuverenga nzvimbo pamusoro re keyboard.",
        "keywords": [
          "Portrait Modhi",
          "Kunyora"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "Kugadzirisa matambudziko Mutambi Kukanganisika Meseji kana Unsupported Maumbirwo Yambiro",
    "summary": "Resolve kutamba kukanganisika caused ne yapera midhiya tepfyenura tokens kana sudden kubatana drops.",
    "steps": [
      {
        "title": "Dzvanya Edza Zvakare pa re Mutambi Kukanganisika Chifukidzo",
        "description": "Dzvanya Rodhazve mu re pakati ye re mutambi ku chikumbiro a itsva, inoshanda tepfyenura Kero.",
        "keywords": [
          "Mutambi Kukanganisika",
          "Rodhazve"
        ]
      },
      {
        "title": "Tarisa Iwer Android Sisitimu Zuva & Nguva",
        "description": "A kunze-ye-wiriranisa mudziyo clock anogona cause HTTPS kutepfenyura certificate checks ku fail.",
        "keywords": [
          "Otomatiki Nguva",
          "HTTPS Certificate"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "Kugadzirisa Delayed Sunda Zviziviso ye Itsva Isas",
    "summary": "Simbisa Android bhatiri optimization ndi kwete putting KuroTube's kumashure chiziviso listener ku kurara.",
    "steps": [
      {
        "title": "Set KuroTube Battery Kushandisa ku Unrestricted",
        "description": "Vhura Mudziyo Magadzirirwo > Maapp > KuroTube > Bhatiri ne sarudza Unrestricted.",
        "keywords": [
          "Delayed Zviziviso",
          "Unrestricted Battery"
        ]
      },
      {
        "title": "Zveseow Kumashure Data Kushandisa",
        "description": "Simbisa sisitimu Data Chengetedzo ndi kwete kuvhara kumashure netiweki data ye KuroTube.",
        "keywords": [
          "Kumashure Data",
          "Push Chiziviso"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "Checking Vpn, Proxy, ne Yakavanzika Dns Compatibility Apo Kutepfenyura",
    "summary": "Distant Vpn tunnels anogona bottleneck 60Fps kutepfenyura throughput kana trigger extra kuchengetedza challenges.",
    "steps": [
      {
        "title": "Mira Vpn Kwenguva Panguva Heavy Buffering",
        "description": "Connect zvakananga nemukati yako yenzvimbo ISP ku svika re nearest pasi-kunonoka CDN mucheto sevha.",
        "keywords": [
          "Vpn",
          "Nearest CDN"
        ]
      },
      {
        "title": "Shandisa Paradzanisa Tunneling Kana Vpn Ndi Inodiwa",
        "description": "Bypass KuroTube mu yako Vpn app's Paradzanisa Tunneling rondedzero saka vhidhiyo kutepfenyura run pa izere kumhanya.",
        "keywords": [
          "Split Tunneling",
          "Zvese Kumhanya"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "Kugadzirisa Yekuona Glitches kana UI Stutter pa Older GPUs",
    "summary": "Optimize scrolling ne animesheni smoothness pa budget kana older Android hardware.",
    "steps": [
      {
        "title": "Chinja Dzima Kufamba Kwechidhoris ne Deredza Kufamba",
        "description": "Vhura Magadzirirwo > Chitarisiko & App ne dzima Tako Kufamba Kwechidhoris / Deredza Kufamba ku ease UI rendering.",
        "keywords": [
          "Visual Glitch",
          "Legacy GPU"
        ]
      },
      {
        "title": "Vandudza Android Sisitimu Webview kubva Tamba Store",
        "description": "Kuvandudza WebView installs re zvitsva Chromium hardware acceleration fixes.",
        "keywords": [
          "Vandudza WebView",
          "Hardware Acceleration"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "Recovering re App Kana a Blank Chidzitiro Inooneka pa Kufamba",
    "summary": "Shandisa re yakavakwa-mu Rodhazve bhatani kana Kukanganisika Boundary kudzorera chero nguva a peji module inokundikana ku rodha.",
    "steps": [
      {
        "title": "Dzvanya Rodhazve pa re Kudzorera Chifukidzo",
        "description": "Yese ona ndi yakachengetedzwa ne a ErrorBoundary offering Edza Zvakare ne Dzokera Kumba kudzorera actions.",
        "keywords": [
          "Blank Chidzitiro",
          "ErrorBoundary"
        ]
      },
      {
        "title": "Vhara App kubva Zvitsva Maapp ne Relaunch",
        "description": "Closing ne reopening spawns a fresh WebView renderer process.",
        "keywords": [
          "Fresh Renderer",
          "Zvitsva Maapp"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "Shoma kwazvo Android OS Requirements ne Mudziyo Specifications",
    "summary": "Tarisa iyo yako foni kana taphureti meets baseline requirements ye smooth 60Fps kutamba, Inzwi Tsvaga, ne KuroMapfupi.",
    "steps": [
      {
        "title": "Simbisa Shoma kwazvo Android Shanduro (Android 7.0 / Api 24)",
        "description": "KuroTube inotsigira Android 7.0 Nougat ne newer, ne pamusoro kuita pa Android 10 nemukati Android 16.",
        "keywords": [
          "Android 7.0",
          "Api 24"
        ]
      },
      {
        "title": "Ensure Adequate RAM ne Yemahara Kuchengetera",
        "description": "Pa shoma kwazvo 3 GB ye RAM ne 500 MB ye yemahara kuchengetera ndi zvinokurudzirwa ye caching ne pasina indaneti kudhawunirodha.",
        "keywords": [
          "3 GB RAM",
          "Shoma kwazvo Specs"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "Kugadzirisa matambudziko Mufananidzo wechidzitiro Attachment Isas mu Nzvimbo Yekubatsira",
    "summary": "Kana a mufananidzo wechidzitiro inokundikana ku namatira pa re Bata Isu fomu, simbisa re mufananidzo maumbirwo ne re 5 MB faira saizi muganhu.",
    "steps": [
      {
        "title": "Shandisa PNG, JPG, kana WebP Mufananidzo Maumbirwo",
        "description": "Dzivisa selecting RAW kamera mafaira kana PDFs mu re Nzvimbo Yekubatsira mufananidzo wechidzitiro sarudzo.",
        "keywords": [
          "Screenshot Attachment",
          "5MB Limit"
        ]
      },
      {
        "title": "Chinja saizi kana Cheka Mifananidzo Larger Than 5 MB",
        "description": "Yakajairika foni screenshots ndi typically 300 KB–2 MB; cheka ku re relevant nzvimbo kana oversized.",
        "keywords": [
          "Compress Mufananidzo",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "uchishandisa re Android Dzokera Bhatani ku Bvisa Modals ne Drawers",
    "summary": "Kudzvanya re Android Dzokera bhatani kana mucheto chiito zvakachena exits chidzitiro chizere modhi, closes vhura drawers, kana navigates dzokera ku Kumba.",
    "steps": [
      {
        "title": "Dzvanya Dzokera Kamwe ku Exit Chidzitiro chizere Vhidhiyo",
        "description": "Apo kuona mu nzvimbo chidzitiro chizere, a dzokera chiito exits zvakanaka dzokera ku re yakajairika ona peji.",
        "keywords": [
          "Dzokera Bhatani",
          "Gesture Navigation"
        ]
      },
      {
        "title": "Dzvanya Dzokera ku Dzoka ku re Yapfuura Peji",
        "description": "Mu-app HashRouter kufamba nhoroondo integrates zvakanaka ne Android's sisitimu Shure handling.",
        "keywords": [
          "HashRouter",
          "Dzokera Navigation"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "Including Pedza Diagnostic Ruzivo Apo Contacting Tsigiro",
    "summary": "Rubatsiro Kuroteam engineers resolve bugs faster ne including yako app shanduro, mudziyo model, ne reproduction matanho.",
    "steps": [
      {
        "title": "Tarisa App Shanduro mu Magadzirirwo > Nezve",
        "description": "Chinyorwa re KuroTube vaka nhamba (e.g., v1.1.8+Yakatsiga.202611292200) ne yako Android foni model.",
        "keywords": [
          "Diagnostic Ruzivo",
          "App Shanduro"
        ]
      },
      {
        "title": "Tumira Tsananguro mu re Bata Isu Fomu",
        "description": "Describe re matanho leading kumusoro ku re kukanganisika, re chaiyo kukanganisika zvinyorwa shown, ne namatira a mufananidzo wechidzitiro kana iripo.",
        "keywords": [
          "Contact Isu",
          "Bug Mhan'ara"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "Recovering Corrupted Yenzvimbo Kuchengetera Dura re data (IndexedDB)",
    "summary": "Kana yenzvimbo ona nhoroondo kana muenzi chikamu data inokundikana ku chengetedza due ku kuchengetera corruption, zvakachengeteka re-initialize re yenzvimbo dura re data.",
    "steps": [
      {
        "title": "Wiriranisa kana Chinyorwa Yakakosha Items Yekutanga",
        "description": "Kana yakasainwa mu ku a akaundi, yako synced data remains preserved zvakachengeteka.",
        "keywords": [
          "Corrupted IndexedDB",
          "Yenzvimbo Gadzirisa patsva"
        ]
      },
      {
        "title": "Run Kuchengetera kwenguva & Yenzvimbo Chikamu Cleanup mu Magadzirirwo",
        "description": "Go ku Magadzirirwo > Kuchengetera & Data, sarudza Gadzirisa patsva Yenzvimbo Kuchengetera kwenguva, ne relaunch re app.",
        "keywords": [
          "Gadzirisa patsva Dura re data",
          "Relaunch"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "Sei ku Get Yakatanga ne Famba re KuroTube Kumba Peji",
    "summary": "A nekukurumidza gwara ku uchishandisa re kufamba bhara, pakarepo tsvaga, ne re Mapfupi, Kunyorera, ne Raibhurari matebhu.",
    "steps": [
      {
        "title": "Sarudza a Zvirimo Nzvimbo pa Kumba",
        "description": "Shandisa chikamu matebhu sekuti as Anime, Donghua, Mumhanzi, kana Mitambo pa re pamusoro ye Kumba ku sefa re feed mu yechokwadi nguva.",
        "keywords": [
          "kumba",
          "navigation",
          "getting yakatanga",
          "zones"
        ]
      },
      {
        "title": "Shandisa re \"?\" Keyboard Shortcut",
        "description": "Dzvanya re mubvunzo mark (?) kiyi pa chero nguva ku ona zvese mutambi ne kufamba shortcuts.",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "Installing KuroTube as a Kumba Chidzitiro App (PWA)",
    "summary": "Isa KuroTube ku yako Android kana kombiyuta kumba chidzitiro ye a chidzitiro chizere chiitiko ne pasina indaneti kudhawunirodha kupinda.",
    "steps": [
      {
        "title": "Go ku Magadzirirwo -> Rubatsiro & Mutemo -> NezveKuroTube",
        "description": "Dzvanya re Isa KuroTube App bhatani kana shandisa re Isa chiratidzo mu yako bhurawuza kero bhara.",
        "keywords": [
          "pwa",
          "isa",
          "app",
          "pasina indaneti"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "Managing Migero Kunyorera ne Zvitsva Feed Filters",
    "summary": "Organize yako unoda zviteshi, ronga re zvitsva kukwidza, ne import/tuma kunze Opml subscription rondedzero.",
    "steps": [
      {
        "title": "Vhura re Kunyorera Menyu",
        "description": "Dzvanya re Kunyorera chiratidzo mu kufamba ku ona re itsva kwazvo kuburitsa exclusively kubva zviteshi imi tevedzera.",
        "keywords": [
          "subscriptions",
          "nyoresa",
          "feed"
        ]
      },
      {
        "title": "Opml Portability",
        "description": "Go ku Magadzirirwo -> Yepamusoro -> Kuchengetera & Data ku export kana import Opml subscription rondedzero.",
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
    "title": "Subscribing ku Pachena Migero RSS 2.0 ne Atom 1.0 Feeds",
    "summary": "Yese mugadziri migero inopa a ye pamutemo RSS/Atom feed chinongedzo iyo oga excludes yakavanzika ne Dura mavhidhiyo.",
    "steps": [
      {
        "title": "Kopa re RSS Chinongedzo kubva re Migero Mbiri",
        "description": "Vhura a mugadziri migero peji ne sarudza re RSS / Atom Feed sarudzo ku kopa it mu a yekunze feed reader.",
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "Kuverenga Ona Nguva Nhamba Charts (Zuva nezuva, Vhiki nevhiki, Pamwedzi)",
    "summary": "Tevera zvese maminitsi yakatariswa, zuva nezuva averages, ne chikamu kutsanangura nemukati Magadzirirwo -> Nguva Management.",
    "steps": [
      {
        "title": "Sarudza Zuva, Vhiki, kana Mwedzi Nzvimbo",
        "description": "Go ku Magadzirirwo -> 2) Nguva Management ne dzvanya Zuva, Vhiki, kana Mwedzi pa re Nhamba Chati kadhi.",
        "keywords": [
          "ona nguva",
          "nhamba",
          "chart",
          "wellbeing"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "Kubatidza Nguva yekurara Zviyeuchidzo, Zorora Yambiro, ne Zuva nezuva Mapfupi Limits",
    "summary": "Isa a nguva yekurara chiyeuchidzo ronga (HH:MM), periodic zorora zviyeuchidzo, ne a zuva nezuva Mapfupi feed muganhu ne vhura Pin.",
    "steps": [
      {
        "title": "Gadzirisa Nguva yekurara Maawa ne Zorora Nguva",
        "description": "Chinja pa Nguva yekurara Chiyeuchidzo ne sarudza tanga/pera nguva. Kana re Mapfupi muganhu ndi reached, vhura it ne yako Parental Kudzora Pin apo yakabatidzwa.",
        "keywords": [
          "bedtime",
          "break",
          "mapfupi limit",
          "pin"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "Misiyano Pakati Mudziyo Nyanzvi Chinja, Usavhiringidze (DND), ne Akaundi Kuchengetedza",
    "summary": "Re Nyanzvi Chinja manages mudziyo OS chiziviso mvumo, apo Akaundi Kuchengetedza Yambiro sara inoshanda kunyange apo DND ndi pa.",
    "steps": [
      {
        "title": "Vhura Magadzirirwo -> 3) Zviziviso",
        "description": "Dzvanya re pamusoro mutsara ku tonga OS mvumo. Shandisa DND ku silence regular zviziviso pasina kuvhara yakakosha akaundi kuchengetedza yambiro.",
        "keywords": [
          "zviziviso",
          "dnd",
          "kuchengetedza",
          "mvumo"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "Kugadzirisa Yakarongwa Digests ne Yakanyarara Maawa",
    "summary": "Pakeji zuva nezuva kana vhiki nevhiki migero yambiro mu imwe akangwara pfupiso ne batidza otomatiki Yakanyarara Maawa.",
    "steps": [
      {
        "title": "Batidza Pfupiso Yakarongwa & Migero Mitemo",
        "description": "Go ku Magadzirirwo -> Zviziviso -> Pfupiso Yakarongwa kana gadzirisa Yakanyarara Maawa mu Yepamusoro Magadzirirwo -> Zviziviso.",
        "keywords": [
          "digest",
          "pfupiso",
          "quiet maawa"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "Controlling Ani Anogona Komendi, Pindura, ne Tumira Zvakananga Meseji",
    "summary": "Ganhurira interactions ku Munhu wese kana Tevedzeraed Vashandisi Chete wega nemukati Meseji Magadzirirwo.",
    "steps": [
      {
        "title": "Vhura re Anti-Kushungurudza Zvidzoreso Submenu",
        "description": "Go ku Magadzirirwo -> 4) Meseji Magadzirirwo -> Anti-Kushungurudza Yambiro ne gadzirisa yese interaction boka wega.",
        "keywords": [
          "anti-kushungurudza",
          "makomendi",
          "dm",
          "vhara"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "Kutonga Yakavharwa Mazwi Akakosha ne Akaundi Blocklists",
    "summary": "Sefa spam phrases oga, wedzera yakagadzirwa yakavharwa mazwi, kana tsvaga ne vhura maakaundi kubva yako rondedzero yakavharwa.",
    "steps": [
      {
        "title": "Manage Mazwi Akakosha & Blocklist",
        "description": "Mu Meseji Magadzirirwo, vhura Tonga Yepakutanga Rondedzero yakavharwa Mazwi Akakosha ku gadzirisa masefa kana Kutonga Rondedzero Yakavharwa ku vhura maakaundi.",
        "keywords": [
          "mazwi akakosha",
          "spam",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "Kubatidza Mutambi Wekuwanikwa, AAA Pamusoro Kusiyana, ne AMOLED Modhi",
    "summary": "Gadzirisa Pamusoro Kusiyana themes, mavara scaling kumusoro ku 150%, 56px touch targets, ne reduced kufamba.",
    "steps": [
      {
        "title": "Batidza Mutambi Wekuwanikwa & Dingindira Studio",
        "description": "Go ku Magadzirirwo -> 11) Kuwanikwa kana Yepamusoro Magadzirirwo -> Kuratidza & Dingindira ku gadzirisa kusiyana, mavara chiyero, ne kufamba modhi.",
        "keywords": [
          "accessibility",
          "pamusoro kusiyana",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "uchishandisa Inzwi Tsananguro (AD), SDH Mazwi, ne Pinda Mutauro Overlays",
    "summary": "Re mutambi inotsigira kumashure inzwi ducking apo AD ndi inoshanda, zvinyorwa scaling, ne a pinda mutauro chifukidzo hwindo.",
    "steps": [
      {
        "title": "Configure Accessibility Track Preferences",
        "description": "Go ku Magadzirirwo -> Yepamusoro -> Mazwi & Kuwanikwa Nzira ku prioritize SDH, Inzwi Tsananguro, ne zvinyorwa mavara saizi.",
        "keywords": [
          "inzwi tsananguro",
          "sdh",
          "pinda mutauro",
          "mazwi"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "Capturing Vhidhiyo Mafuremu, Vhidhiyo Loops, ne Mufananidzo Watermarks",
    "summary": "Tora PNG/WebP mafuremu kana kumusoro ku 5-yechipiri vhidhiyo loops ne zvingasarudzwa watermarks ne nekukurumidza govera tsigiro.",
    "steps": [
      {
        "title": "Gadzirisa Watermarks & Nekukurumidza Govera",
        "description": "Mu Magadzirirwo -> 5) Imwe Magadzirirwo, sarudza yako Mufananidzo Chiratidzo chemvura nzvimbo (Dzima, Pakati, Pasi Chakarurama) pamberi capturing mafuremu mu re mutambi.",
        "keywords": [
          "watermark",
          "tora",
          "screenshot",
          "clip"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "Adding Timestamp Manotsi, X-Ray Cards, ne Nguva Capsules",
    "summary": "Bhukumaka kiyi vhidhiyo nguva ne yako manotsi, ongorora hunhu trivia nemukati X-Mwaranzi, kana ronga a Nguva Capsule.",
    "steps": [
      {
        "title": "Vhura re Manotsi kana X-Mwaranzi Tebhu pa re Ona Peji",
        "description": "Apo kuona a vhidhiyo, shandisa re X-Mwaranzi & Manotsi pani ku chengetedza nguva kana ongorora chikamu trivia.",
        "keywords": [
          "xray",
          "manotsi",
          "timestamp",
          "capsule"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "Learning ChiJapani & Anime Mitemo ne Kudzidza Modhi",
    "summary": "Kuratidza mbiri bilingual mazwi, dzokorora zvikamu ne A-B looping, ne chengetedza itsva vocabulary ku yako kudzidza deck.",
    "steps": [
      {
        "title": "Vhura re Kudzidza Modhi Peji (/kudzidza)",
        "description": "Sarudza a subtitled vhidhiyo ne batidza mbiri zvinyorwa pasi kuratidza ne mutsetse looping.",
        "keywords": [
          "study",
          "learning",
          "dual mazwi",
          "vocabulary"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "Tracking Nhevedzano Kuburitsa Zvirongwa ne Joining Circle Communities",
    "summary": "Ona re vhiki nevhiki chikamu kuburitsa calendar ne discuss re zvitsva chikamu theories ne fani Circles.",
    "steps": [
      {
        "title": "Vhura Kuburitsa Calendar & Circles Mapeji",
        "description": "Shandisa re Kuburitsa Calendar menyu ku batidza anime/nhevedzano vandudza zviyeuchidzo ne re Circles peji ye discussion rooms.",
        "keywords": [
          "calendar",
          "nhevedzano",
          "circle",
          "nharaunda"
        ]
      }
    ]
  }
};

export const chbCatalogs = {
  "costumeThemeLabels": {
    "all": "Zvese Dingindiras",
    "classic": "Yekare & Iconic",
    "sports": "Mitambo Arena",
    "professions": "Professions",
    "fantasy": "Fantasy & RPG",
    "scifi": "Sci-Fi & Cyber",
    "matsuri": "Japan Matsuri",
    "music": "Mumhanzi & Idol",
    "culinary": "Culinary & Cafe",
    "cozy": "Cozy & Animal",
    "adventure": "Rwendo & Yemwaka"
  },
  "costumes": {
    "sailor_cap": {
      "name": "Harbor Sailor Chivharo",
      "description": "Rakachena navy-chena sailor chivharo ne joyful sea-breeze expression ne kerchief."
    },
    "sakura_bow": {
      "name": "Sakura Festival Ribbon",
      "description": "Festive pingi ribbon ne blushing idol kutarisa ne blossom nyemwerera."
    },
    "cyber_visor": {
      "name": "Neon Cyber Visor",
      "description": "Futuristic cyan AR visor ne pixel-optic stare ne cyber smirk."
    },
    "oni_mask": {
      "name": "Matsuri Kitsune Mask",
      "description": "Yakaganhurirwa yemwaka mutambo mask ne mischievous kuseka ne lantern prop."
    },
    "crown_aurora": {
      "name": "Sovereign Aurora Crown",
      "description": "Goridhe kristaro crown crafted ye Gungwa Sovereigns ne regal yakanyarara maziso."
    },
    "kuro_director": {
      "name": "Kuro Studio Director",
      "description": "Studio beret, clapperboard prop, ne sharp creative director focus."
    },
    "classic_gent": {
      "name": "Dapper Gentleman Tako",
      "description": "Inopenya goridhe monocle, dapper mustache kuseka, ne bow tie."
    },
    "star_guardian": {
      "name": "Starlight Muchengeti Kuro",
      "description": "Celestial beret ne inopenya star glasses ne magical wand."
    },
    "hero_red_scarf": {
      "name": "Justice Scarf Striker",
      "description": "Bold crimson scarf billowing ne fiery justice maziso."
    },
    "football_striker": {
      "name": "Striker Ace Footballer",
      "description": "Fierce striker kutarisa, sweatband, jersey collar, ne soccer ball yagadzirira ye kickoff!"
    },
    "football_keeper": {
      "name": "Golden Glove Keeper",
      "description": "Focused goalkeeper squint, keeper chivharo, ne outstretched ball chengetedza."
    },
    "football_referee": {
      "name": "Match Referee Whistle",
      "description": "Yakaoma referee maziso ne whistle blown ne yero/tsvuku kadhi yagadzirira."
    },
    "basketball_mvp": {
      "name": "Slam Dunk MVP",
      "description": "Hyped buzzer-beater kuseka ne court headband ne spinning basketball."
    },
    "tennis_ace": {
      "name": "Grand Slam Tennis Ace",
      "description": "Inotonhorera kubwaira pasi a rakachena sun visor apo swinging a tennis racket."
    },
    "badminton_smash": {
      "name": "Shuttlecock Smash Pro",
      "description": "Chiedzaning-nekukurumidza badminton tarisa ne sweatdrop ne feather shuttle racket."
    },
    "baseball_batter": {
      "name": "Kumba Run Slugger",
      "description": "Cheeky slugger kubwaira ne batting chivharo ne wooden kumba-run bat."
    },
    "boxing_champ": {
      "name": "Heavyweight Champ",
      "description": "Fierce ring warrior maziso, band-aid grit, padded headgear & tsvuku boxing glove."
    },
    "karate_blackbelt": {
      "name": "Dojo Blackbelt Master",
      "description": "Calm martial arts tarisa, chena-tsvuku hachimaki, ne championship goridhe medal."
    },
    "swimmer_splash": {
      "name": "Ocean Butterfly Swimmer",
      "description": "Cheerful splash eyes behind tinted swim goggles ne swim chivharo."
    },
    "cyclist_aero": {
      "name": "Tour Sprint Cyclist",
      "description": "Aeroine simba cycling ngowani, sleek sport visor, ne energetic kuseka."
    },
    "racer_f1": {
      "name": "Apex Formula Racer",
      "description": "Pro racing ngowani ne tinted visor ne checkered victory maka!"
    },
    "surfer_wave": {
      "name": "Tidal Wave Surfer",
      "description": "Laid-dzokera shades, tropical lei collar, ne inopenya surfboard."
    },
    "skater_street": {
      "name": "Street Kickflip Skater",
      "description": "Backwards skate chivharo, toothy grin, hoodie, ne street skateboard."
    },
    "archery_ranger": {
      "name": "Precision Bow Archer",
      "description": "Laser-sharp imwe-eye aim ne quiver collar ne wooden bow."
    },
    "gym_lifter": {
      "name": "Iron Tentacle Lifter",
      "description": "Sweating determined face lifting a heavy steel dumbbell!"
    },
    "fencer_duelist": {
      "name": "Royal Fencing Duelist",
      "description": "Aristocratic focused kutarisa ne rakachena fencing foil ne victory stance."
    },
    "master_chef": {
      "name": "Five-Star Master Chef",
      "description": "Anofara rosy nyemwerera pasi a tall chena chef toque apo whisking kumusoro soup."
    },
    "detective_noir": {
      "name": "Mystery Clue Detective",
      "description": "Inquisitive eyebrow, monocle stare, deerstalker hat, ne magnifying glass."
    },
    "astronaut_cosmos": {
      "name": "Deep Space Astronaut",
      "description": "Yakafara starry maziso mukati a gleaming nzvimbo ngowani kubata a laser beacon."
    },
    "doctor_care": {
      "name": "Dr. Tako Medical Hero",
      "description": "Kind reassuring nyemwerera ne head-mirror reflector, stethoscope, ne care kit."
    },
    "firefighter_rescue": {
      "name": "Blaze Rescue Firefighter",
      "description": "Fearless firefighter stare pasi yero rescue ngowani ne water hose."
    },
    "police_patrol": {
      "name": "Harbor Patrol Officer",
      "description": "Sharp patrol maziso shure inotonhorera aviators, peaked chivharo, ne whistle."
    },
    "pilot_sky": {
      "name": "Denga Captain Aviator",
      "description": "Dashing aviator goggles pa flight chivharo ne goridhe wing bheji ne compass."
    },
    "scholar_grad": {
      "name": "Pamusoro Honor Graduate",
      "description": "Studious round glasses, mortarboard chivharo, crimson tie, ne stacked books."
    },
    "painter_atelier": {
      "name": "Atelier Canvas Painter",
      "description": "Dreamy artistic maziso, velvet beret, ne ine mavara paintbrush."
    },
    "engineer_mech": {
      "name": "Mecha Pit Mechanic",
      "description": "Oil-smudged kuseka ne welding goggles, safety ngowani, ne wrench."
    },
    "photo_journalist": {
      "name": "Scoop Kamera Reporter",
      "description": "Yambiro kamera-flash nyemwerera ne dzvanya chivharo ne DSLR kamera yagadzirira."
    },
    "plumber_tako": {
      "name": "Pipe Fixer Craftsman",
      "description": "Goofy cheerful kuseka ne thick mustache ne trusty plunger prop."
    },
    "arcane_wizard": {
      "name": "Arcane Star Wizard",
      "description": "Inopenya mystical maziso pasi a starry pointed heti kubata a arcane wand."
    },
    "paladin_knight": {
      "name": "Sirivha Crest Paladin",
      "description": "Noble determined maziso shure steel helm crest ne sword & shield."
    },
    "viking_raider": {
      "name": "Nordic Storm Viking",
      "description": "Roaring fang grin beneath curved horned helmet ne wooden battle shield."
    },
    "celestial_angel": {
      "name": "Seraphim Halo Angel",
      "description": "Pure blissful maziso pasi a inoyangarara goridhe halo ne healing glow."
    },
    "imp_rascal": {
      "name": "Crimson Cheeky Imp",
      "description": "Playful sharp kuseka ne yakanaka crimson horns ne inopenya potion flask."
    },
    "potion_witch": {
      "name": "Midnight Brew Witch",
      "description": "Sly cat-kuda kubwaira pasi yakafara witch heti brewing bubbly elixirs."
    },
    "alchemist_sage": {
      "name": "Grand Tome Alchemist",
      "description": "Inoda kuziva spectacles kuongorora a vhura yekare spellbook ye inopenya runes."
    },
    "elven_oracle": {
      "name": "Moonlight Elven Oracle",
      "description": "Yakanyarara cosmic maziso framed ne a goridhe circlet ne inoyangarara kristaro orb."
    },
    "royal_jester": {
      "name": "Carnival Court Jester",
      "description": "Silly spiral-dizzy eyes, playful tongue blep, ne twin-bhero jester hat!"
    },
    "dragon_tamer": {
      "name": "Ember Dragon Tamer",
      "description": "Blazing dragon-slit maziso ne fiery scarf ne kristaro flame orb."
    },
    "unicorn_dreamer": {
      "name": "Pastel Unicorn Dreamer",
      "description": "Heart-sparkling eyes beneath a pearlescent unicorn horn ne flower scarf."
    },
    "pirate_corsair": {
      "name": "Seven Seas Captain",
      "description": "Daring pirate kuseka ne tricorne heti, goridhe cheka, ne inopenya treasure mari!"
    },
    "esports_pro": {
      "name": "Esports Arena Champion",
      "description": "Hyper-focused gamer maziso ne RGB neon headset ne isina waya pro controller."
    },
    "mecha_pilot": {
      "name": "Gundam Frame Mecha Pilot",
      "description": "Zero-G combat gaze wearing a V-fin mecha crest ne tactical collar."
    },
    "vr_metaverse": {
      "name": "VR Metaverse Diver",
      "description": "Sleek futuristic VR headset inopenya neon pingi ne amazed vhura mouth."
    },
    "android_ai": {
      "name": "Holo-Core Android Unit",
      "description": "Yedhijitari pixel optics, twin cyber antennae, ne inoyangarara holo taphureti."
    },
    "pixel_arcade": {
      "name": "Retro 8-Bit Arcade Kid",
      "description": "Cheeky pixel shades, chivharo, ne retro console controller yagadzirira ye pamusoro zvibodzwa."
    },
    "cyber_hacker": {
      "name": "Neon Giridhi Netrunner",
      "description": "Isinganzwisisike husiku-vision optics cracking firewalls pa holographic deck."
    },
    "galactic_ranger": {
      "name": "Starfleet Laser Ranger",
      "description": "Daring cosmic smirk, floating holo-halo, ne plasma blaster!"
    },
    "alien_ufo": {
      "name": "Cosmic UFO Visitor",
      "description": "Giant sparkling alien curiosity eyes, glowing antennae, ne space orb."
    },
    "steampunk_inventor": {
      "name": "Brass Gear Inventor",
      "description": "Eccentric monocle-goggle inventor clutching a gleaming brass wrench."
    },
    "cyber_idol_v2": {
      "name": "Vocaloid Hologram Star",
      "description": "Twin inopenya neon cyber mahedhifoni ne sparkling star idol kutarisa."
    },
    "time_traveler": {
      "name": "Chrono Portal Traveler",
      "description": "Shocked spiral kutarisa kuona nguva bend nemukati a goridhe pocket compass."
    },
    "shogun_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "Commanding samurai kutarisa pasi goridhe crescent kabuto ne katana."
    },
    "shinobi_shadow": {
      "name": "Midnight Shadow Ninja",
      "description": "Sharp shinobi eyes beneath metal headband protector ne spinning shuriken."
    },
    "kitsune_shrine": {
      "name": "Inari Shrine Fox",
      "description": "Sly playful fox-slit maziso ne chena-tsvuku fox ears ne lucky omikuji."
    },
    "ronin_wandering": {
      "name": "Wandering Straw Ronin",
      "description": "Inotonhorera hafu-lidded stoic stare shaded ne a yakafara bamboo kasa heti."
    },
    "taiko_drummer": {
      "name": "Matsuri Taiko Beat",
      "description": "Bursting mutambo hype ne twisted matsuri headband ne twin drumsticks!"
    },
    "maiko_sakura": {
      "name": "Kyoto Kanzashi Dancer",
      "description": "Graceful kimono collar, floral kanzashi hairpins, ne painted folding fan."
    },
    "onsen_relax": {
      "name": "Inopisa Spring Onsen Towel",
      "description": "Blissful steamed-kunze sleepy nyemwerera ne folded chena towel pa head ne matcha."
    },
    "ramen_yatai": {
      "name": "Yatai Ramen Master",
      "description": "Mouthwatering starry gaze wearing a adorable ramen bowl crest & chopsticks!"
    },
    "daruma_luck": {
      "name": "Golden Luck Daruma",
      "description": "Fierce lucky-charm brows bringing yakanaka fortune ne mutambo lantern."
    },
    "tengu_wind": {
      "name": "Mountain Tengu Spirit",
      "description": "Mischievous gomo spirit ne tsvuku oni mask charm ne sacred wind fani."
    },
    "sushi_chef_edo": {
      "name": "Edo Sushi Artisan",
      "description": "Rakachena twisted headband, kimono collar, ne itsva salmon sushi platter!"
    },
    "idol_center": {
      "name": "Stage Center Star Idol",
      "description": "Dazzling starlight eyes, sparkling tiara, ribbon, ne glowing concert mic!"
    },
    "rock_shredder": {
      "name": "Electric Rock Shredder",
      "description": "Wild rockstar kubwaira ne star shades ne blazing crimson electric guitar!"
    },
    "dj_club_spin": {
      "name": "Neon Turntable DJ",
      "description": "Groovy beat-dropping smile wearing studio DJ cans ne holding vinyl disc."
    },
    "symphony_maestro": {
      "name": "Grand Orchestra Maestro",
      "description": "Refined musical poise ne conductor heti, bow tie, ne baton wand."
    },
    "violin_virtuoso": {
      "name": "Moonlight Violinist",
      "description": "Soulful yakavharwa-eye expression kutamba a polished wooden violin."
    },
    "jazz_trumpeter": {
      "name": "Midnight Jazz Brass",
      "description": "Smooth soulful groove ne rima shades, beret, ne goridhe trumpet!"
    },
    "fan_wotagei": {
      "name": "Yepamusoro Fan Chiedzastick",
      "description": "Moyo-maziso idol supporter cheering loudly ne inopenya mbiri-ruvara lightstick!"
    },
    "karaoke_diva": {
      "name": "Pop Karaoke Superstar",
      "description": "Singing moyo kunze ne moyo-shaped glasses ne isina waya maikorofooni!"
    },
    "lofi_chill": {
      "name": "Lo-Fi Study Beats",
      "description": "Drowsy peaceful vibe pasi cozy mahedhifoni ne steaming coffee mug."
    },
    "drum_punk": {
      "name": "Garage Punk Drummer",
      "description": "Rebellious fang grin, band-aid cheek, spiked clip, ne drumsticks."
    },
    "boba_lover": {
      "name": "Bhurauni Sugar Boba Fani",
      "description": "Cheeks puffed sipping pearl boba tea beneath a adorable boba cup hat!"
    },
    "french_baker": {
      "name": "Parisian Croissant Baker",
      "description": "Warm delighted smile, berry beret, apron, ne crispy golden baguette!"
    },
    "cafe_barista": {
      "name": "Latte Art Barista",
      "description": "Charming café kubwaira ne girini barista visor, apron, ne latte mug."
    },
    "patissier_sweet": {
      "name": "Strawberry Cake Patissier",
      "description": "Moyo-filled maziso decorating sweet pastries ne cream ribbon & whisk."
    },
    "icecream_summer": {
      "name": "Gelato Cone Scooper",
      "description": "Refreshed anofara blep licking a towering kaviri-scoop ice cream cone!"
    },
    "pizza_party": {
      "name": "Cheesy Pizza Husiku",
      "description": "Excited cheesy kuseka kubata a inopisa melted pepperoni pizza slice!"
    },
    "matcha_master": {
      "name": "Ceremonial Matcha Host",
      "description": "Calm yechivanhu hospitality serving frothy Uji matcha tea."
    },
    "onigiri_picnic": {
      "name": "Mangwanani Picnic Onigiri",
      "description": "Rushing mangwanani toast-maitiro yakanaka mouth chomping a seaweed onigiri!"
    },
    "taiyaki_festival": {
      "name": "Sweet Taiyaki Treat",
      "description": "Drooling anofara sparkle maziso kubata a warm goridhe fish-shaped taiyaki."
    },
    "takoyaki_grill": {
      "name": "Osaka Takoyaki Flipper",
      "description": "Proud sizzling chef squint ne frying pan flipping inopisa octopus balls!"
    },
    "neko_black_cat": {
      "name": "Midnight Neko Ears",
      "description": "Mischievous cat-slit eyes, whiskers, bhero collar, ne yarn ball toy!"
    },
    "usagi_bunny": {
      "name": "Fluffy Pastel Bunny",
      "description": "Adorable floppy bunny ears, shy rosy blush, ne strawberry ribbon."
    },
    "panda_bamboo": {
      "name": "Sleepy Bamboo Panda",
      "description": "Drowsy adorable maziso mukati a round panda hoodie hugging a cozy pillow."
    },
    "frog_rainy": {
      "name": "Rainy Zuva Froggy",
      "description": "Cheerful round frog hoodie keeping dry ne a giant girini leaf umbrella!"
    },
    "shiba_inu": {
      "name": "Loyal Shiba Inu Hoodie",
      "description": "Excited bouncy puppy maziso mukati a fluffy goridhe Shiba hoodie!"
    },
    "bear_honey": {
      "name": "Warm Honey Teddy Bear",
      "description": "Sweet teddy-bear hoodie, soft freckles, ne a dripping jar ye honey!"
    },
    "penguin_chilly": {
      "name": "Polar Chilly Penguin",
      "description": "Round yakanaka penguin hood ne winter scarf ne squeaky yero rubber duck!"
    },
    "dino_chomp": {
      "name": "Diki Chomp Dino",
      "description": "Fierce zvakadaro yakanaka toothy dino rawr mukati a spiked girini dinosaur onesie!"
    },
    "bumble_bee": {
      "name": "Buzzy Honey Bee",
      "description": "Glowing curiosity eyes, twin bobble antennae, ne sweet golden honey jar."
    },
    "sleepy_pajama": {
      "name": "Midnight Star Pajamas",
      "description": "Cozy hafu-asleep nyemwerera ne cloud kurara mask pushed kumusoro & fluffy pillow!"
    },
    "sprout_chill": {
      "name": "Peaceful Leaf Sprout",
      "description": "Zen yakanyarara yakavharwa nyemwerera ne a itsva diki girini leaf sprout atop head."
    },
    "arctic_parka": {
      "name": "Arctic Explorer Parka",
      "description": "Snow goggles pa a fur-trimmed explorer hood kubata brass binoculars."
    },
    "safari_ranger": {
      "name": "Jungle Safari Scout",
      "description": "Inoda kuziva scouting maziso pasi pith ngowani peeking nemukati binoculars."
    },
    "cowboy_sheriff": {
      "name": "Wild West Sheriff Tako",
      "description": "Sly squinting standoff stare ne yakafara cowboy heti ne goridhe star bheji!"
    },
    "deep_diver": {
      "name": "Abyssal Scuba Diver",
      "description": "Bubbly yakafara-eyed underwater wonder ne scuba mask ne treasure mari!"
    },
    "angler_fisher": {
      "name": "Harbor Dock Angler",
      "description": "Patient peaceful kuseka ne straw sun heti ne fishing rod kukanda ku sea!"
    },
    "santa_holiday": {
      "name": "Winter Santa Kuro",
      "description": "Jolly rosy-cheeked Santa nyemwerera ne fluffy beard-mustache & chipo bhokisi!"
    },
    "halloween_pumpkin": {
      "name": "Spooky Pumpkin Lantern",
      "description": "Playful spooky-yakanaka jack-o-lantern kuseka carrying a trick-kana-treat bucket!"
    },
    "spring_botanist": {
      "name": "Spring Meadow Florist",
      "description": "Gentle beaming nyemwerera pasi braided flower crown kubata itsva bouquet."
    },
    "autumn_cozy": {
      "name": "Autumn Maple Knit",
      "description": "Warm snuggly kubwaira mu a knitted beanie clutching a steaming pumpkin latte!"
    },
    "mountaineer_peak": {
      "name": "Summit Pamusoro Climber",
      "description": "Wind-kissed victory kuseka pa pamusoro gomo summit ne expedition compass."
    },
    "campfire_camper": {
      "name": "Starry Husiku Camper",
      "description": "Awestruck maziso kuona fireflies ne warm beanie ne inopenya lantern."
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
        "Kumusoro ku 30 Chaiyo Mari/zuva wana chivharo",
        "2 Danmaku mavara (Chena, Denga Bhuruu)",
        "150-hunhu komendi limit"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 Chaiyo Mari/zuva wana chivharo",
        "3 Danmaku mavara + 300-hunhu makomendi",
        "Unlocks Mufananidzo Frames mu Kuro Shop"
      ]
    },
    "2": {
      "name": "Reef Scholar",
      "perks": [
        "80 Chaiyo Mari/zuva wana chivharo",
        "4 Danmaku mavara + Neon Glow style",
        "500-hunhu komendi limit"
      ]
    },
    "3": {
      "name": "Deep Explorer",
      "perks": [
        "120 Chaiyo Mari/zuva wana chivharo",
        "5 Danmaku mavara + Pixel Retro style",
        "800-hunhu makomendi & extra Mascot outfits"
      ]
    },
    "4": {
      "name": "Abyssal Artisan",
      "perks": [
        "175 Chaiyo Mari/zuva wana chivharo",
        "6 Danmaku mavara + Sakura Gradient style",
        "1,200-hunhu makomendi + Prestige bheji aura"
      ]
    },
    "5": {
      "name": "Luminary Maestro",
      "perks": [
        "250 Chaiyo Mari/zuva wana chivharo",
        "Zvese 7 Danmaku mavara + Goridhe Aurora style",
        "1,600-hunhu makomendi + Zvese Kuro Shop tiers unlocked"
      ]
    },
    "6": {
      "name": "Ocean Sovereign",
      "perks": [
        "Hukuru 400 Chaiyo Mari/zuva wana chivharo",
        "Sovereign Lv6 Crown Bheji & 2,000-hunhu makomendi",
        "Yakakosha Crown Aurora mascot outfit eligibility"
      ]
    }
  },
  "checkinRewards": {
    "1": "Zuva 1",
    "2": "Zuva 2",
    "3": "Zuva 3 + Freeze",
    "4": "Zuva 4",
    "5": "Zuva 5",
    "6": "Zuva 6",
    "7": "Zuva 7 Grand"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "Kuro Matsuri: Sakura Wave",
      "description": "Celebrate re autumn anime kutanga mutambo ne yemwaka mabasa ne a yakaganhurirwa Sakura Wave bheji!",
      "badgeText": "LIMITED EVENT"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "Zuva nezuva Harbor Tarisa-Mu",
      "description": "Pedza yako zuva nezuva tarisa-mu mutsara kamwe nhasi."
    },
    "mis_daily_watch3": {
      "title": "Ona 3 Mavhidhiyo",
      "description": "Ona 3 yakasiyana mavhidhiyo kana Mapfupi nhasi."
    },
    "mis_daily_comment1": {
      "title": "Leave a Thoughtful Komendi",
      "description": "Posita pa shoma kwazvo 1 komendi pa chero vhidhiyo nhasi."
    },
    "mis_daily_share1": {
      "title": "Govera a Vhidhiyo",
      "description": "Govera 1 vhidhiyo nemukati hurukuro kana chinongedzo nhasi."
    },
    "mis_weekly_watch10": {
      "title": "Vhiki nevhiki Binge Explorer",
      "description": "Ona 10 mavhidhiyo panguva re yazvino vhiki."
    },
    "mis_weekly_comments5": {
      "title": "Vhiki nevhiki Nharaunda Inzwi",
      "description": "Leave 5 makomendi mhiri KuroTube iyi vhiki."
    },
    "mis_weekly_follow2": {
      "title": "Wana Itsva Vagadziri",
      "description": "Tevedzera 2 zviteshi iyi vhiki."
    },
    "mis_once_first_follow": {
      "title": "Yekutanga Crew Zvesey",
      "description": "Tevedzera yako yekutanga KuroTube mugadziri migero."
    },
    "mis_once_first_upload": {
      "title": "Mugadziri Debut",
      "description": "Isa yako yekutanga vhidhiyo kana Pfupi mu Studio."
    },
    "mis_seasonal_matsuri_watch": {
      "title": "Matsuri Viewing Marathon",
      "description": "Ona 5 mavhidhiyo panguva re Kuro Matsuri yemwaka mutambo."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "Yekutanga Splash",
      "description": "Ona yako yekutanga vhidhiyo."
    },
    "ach_watch_10": {
      "title": "Anime Enthusiast",
      "description": "Ona 10 mavhidhiyo zvese."
    },
    "ach_watch_25": {
      "title": "Nhevedzano Marathoner",
      "description": "Ona 25 mavhidhiyo zvese."
    },
    "ach_watch_50": {
      "title": "Otaku Archivist",
      "description": "Ona 50 mavhidhiyo zvese."
    },
    "ach_min_30": {
      "title": "Hafu-Awa Diver",
      "description": "Accumulate 30 maminitsi yakatariswa."
    },
    "ach_min_120": {
      "title": "Deep Tepfyenura Voyager",
      "description": "Accumulate 120 maminitsi yakatariswa."
    },
    "ach_cmt_1": {
      "title": "Yekutanga Ripple",
      "description": "Posita yako yekutanga komendi."
    },
    "ach_cmt_10": {
      "title": "Inoshanda Commentator",
      "description": "Posita 10 makomendi."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "Posita 30 makomendi."
    },
    "ach_follow_1": {
      "title": "Crew Recruit",
      "description": "Tevedzera 1 migero."
    },
    "ach_follow_5": {
      "title": "Circle Supporter",
      "description": "Tevedzera 5 zviteshi."
    },
    "ach_follow_12": {
      "title": "Patron ye Vagadziri",
      "description": "Tevedzera 12 zviteshi."
    },
    "ach_share_1": {
      "title": "Chiratidzo Flare",
      "description": "Govera 1 vhidhiyo."
    },
    "ach_share_10": {
      "title": "Wave Broadcaster",
      "description": "Govera 10 mavhidhiyo."
    },
    "ach_contrib_1": {
      "title": "Inzwi & Verse Zvesey",
      "description": "Na 1 nharaunda zvinyorwa pasi kana dub approved."
    },
    "ach_contrib_5": {
      "title": "Master Localization Guild",
      "description": "Na 5 nharaunda mazwi kana dubs approved."
    },
    "ach_up_1": {
      "title": "Yekutanga Kutanga",
      "description": "Isa 1 vhidhiyo ku Studio."
    },
    "ach_up_5": {
      "title": "Rising Director",
      "description": "Isa 5 mavhidhiyo."
    },
    "ach_up_15": {
      "title": "Studio Legend",
      "description": "Isa 15 mavhidhiyo."
    },
    "ach_like_5": {
      "title": "Spark ye Applause",
      "description": "Gamuchira 5 kufarira pa yako mavhidhiyo."
    },
    "ach_like_25": {
      "title": "Crowd Unoda",
      "description": "Gamuchira 25 kufarira pa yako mavhidhiyo."
    },
    "ach_like_100": {
      "title": "Acclaimed Auteur",
      "description": "Gamuchira 100 kufarira pa yako mavhidhiyo."
    },
    "ach_str_3": {
      "title": "Steady Tide",
      "description": "Svika a 3-zuva tarisa-mu mutsara."
    },
    "ach_str_7": {
      "title": "Vhiki nevhiki Anchor",
      "description": "Svika a 7-zuva tarisa-mu mutsara."
    },
    "ach_str_14": {
      "title": "Unbroken Yazvino",
      "description": "Svika a 14-zuva tarisa-mu mutsara."
    },
    "ach_str_30": {
      "title": "Eternal Voyager",
      "description": "Svika a 30-zuva tarisa-mu mutsara."
    },
    "ach_lvl_2": {
      "title": "Reef Promotion",
      "description": "Reach Danho 2 (Reef Scholar)."
    },
    "ach_lvl_4": {
      "title": "Abyssal Ascension",
      "description": "Reach Danho 4 (Abyssal Artisan)."
    },
    "ach_lvl_6": {
      "title": "Ocean Sovereign",
      "description": "Reach Hukuru Danho 6."
    },
    "ach_mis_1": {
      "title": "Bounty Beginner",
      "description": "Claim 1 basa mubairo."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "Claim 10 basa mibairo."
    },
    "ach_coins_200": {
      "title": "Pearl Gatherer",
      "description": "Wana 200 lifetime Chaiyo Mari."
    },
    "ach_coins_1000": {
      "title": "Sunken Vault",
      "description": "Wana 1,000 lifetime Chaiyo Mari."
    },
    "ach_cos_1": {
      "title": "Yekutanga Cosmetic",
      "description": "Yako 1 cosmetic item kubva Kuro Chitoro."
    },
    "ach_cos_5": {
      "title": "Kuro Fashionista",
      "description": "Yako 5 cosmetic items."
    },
    "ach_seasonal_sakura_wave": {
      "title": "Sakura Wave Herald",
      "description": "Yakaganhurirwa bheji zvawakawana panguva Kuro Matsuri: Sakura Wave."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "Furemu reTidal Cyan",
      "description": "Muganhu isu cyan wegungwa rakadzika unopenya isu mufananidzo wembiri yako."
    },
    "frame_sakura": {
      "name": "Furemu reSakura Blossom",
      "description": "Rin'i ye mufananidzo wembiri ine gradient yakapfava ye sakura pingi-indigo."
    },
    "frame_cyber_gold": {
      "name": "Furemu reSolar Sovereign",
      "description": "Furemu ye halo ye cyber yegoridhe ine mukurumbira."
    },
    "frame_aurora": {
      "name": "Furemu reAurora Matrix",
      "description": "Kupenya kwe aurora ye emerald ne cyan yemagetsi."
    },
    "theme_obsidian": {
      "name": "Thimu reObsidian Wave",
      "description": "Mashure ane accent ye deep-bhuruu yakachena pa mbiri yako."
    },
    "theme_sakura_night": {
      "name": "Thimu reSakura Nightfall",
      "description": "Accent ye kadhi ye twilight ye maruva e cherry."
    },
    "theme_abyss_neon": {
      "name": "Giridhi yeAbyssal Neon",
      "description": "Kupenya kwe horizon ye aqua-violet yemagetsi."
    },
    "danmu_neon_glow": {
      "name": "Danmaku yeNeon Glow",
      "description": "Inowedzera kupenya kwakachena kwe cyber kwakapoteredza danmaku yako inobhururuka."
    },
    "danmu_pixel_retro": {
      "name": "Danmaku yePixel Arcade",
      "description": "Maitiro e danmaku e retro arcade ane muganhu wakapinza."
    },
    "danmu_sakura_gradient": {
      "name": "Danmaku yeSakura Gradient",
      "description": "Calligraphy ye danmaku ine mavara maviri e pingi-denga."
    },
    "danmu_gold_aurora": {
      "name": "Danmaku yeGold Aurora",
      "description": "Maitiro e danmaku egoridhe anopenya ane mukurumbira."
    },
    "pack_kuro_party": {
      "name": "Paki yeStikha yeKuro Party",
      "description": "Inovhura stikha dzekutaura dze Party ne Starlight."
    },
    "pack_sakura_chibi": {
      "name": "Stikha dzeSakura Chibi",
      "description": "Inovhura stikha dzekutaura dze Blossom ne Encore."
    },
    "item_streak_freeze": {
      "name": "Crystal yeStreak Freeze",
      "description": "Inochengetedza mutsara yako ye zuva nezuva tarisa-mu kana ukapotsa zuva 1."
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "Mascots Akagadzirwa",
      "subtitle": "Pfekedza Tako muzvipfeko 115 zvakasiyana zvine dingindira ne matauriro.",
      "badge": "MASCOT"
    },
    "sticker_pack": {
      "title": "Mapaki eStikha",
      "subtitle": "Mapaki 110 e stikha anotaura ekuti ushandise mu threads dzekutaura pamavhidhiyo.",
      "badge": "STIKHA"
    },
    "consumable": {
      "title": "Zvinhu Zvinoshandiswa",
      "subtitle": "Zvinhu 125 zvekudzivirira streak, Exp elixirs ne zvinhu zvezuva nezuva.",
      "badge": "ZVINHU"
    },
    "danmaku_style": {
      "title": "Maitiro eDanmaku",
      "subtitle": "Maitiro 105 e danmaku anoyangarara ane neon, retro ne aurora.",
      "badge": "DANMAKU"
    },
    "profile_theme": {
      "title": "Thimu dzeProfile",
      "subtitle": "Mashure 120 e kadhi re mbiri ane mamiriro ekunze ne mapalette anopenya.",
      "badge": "THIMU"
    },
    "avatar_frame": {
      "title": "Mafuremu eAvatar",
      "subtitle": "Mabhodha 105 e rin'i anopenya e mbiri yako ne leaderboard.",
      "badge": "MAFUREMU"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "Exp Elixir",
      "effect": "Inomhanyisa kuwana Exp yekuona ne yemabasa"
    },
    "coin_magnet": {
      "name": "Magnet yeCoin",
      "effect": "Inokwevera bonus Chaiyo Mari kubva kumabasa ezuva nezuva"
    },
    "streak_charm": {
      "name": "Charm yeStreak",
      "effect": "Inosimbisa kufamba kwe tarisa-mu ne kupisa kwe Ember"
    },
    "danmu_boost": {
      "name": "Booster yeDanmaku",
      "effect": "Inopa simba kuoneka kwe rarama komendi pamwe chete ne kutepfenyura dzevhidhiyo"
    },
    "upload_turbo": {
      "name": "Turbo yeMusiki",
      "effect": "Inopa simba rakawanda kumibairo ye Studio release pa premieres"
    },
    "premiere_pass": {
      "name": "Tikiti rePremiere",
      "effect": "Inopa kufara kwe kutanga ye front-mutsara mumakamuri e rarama"
    },
    "live_beacon": {
      "name": "Beacon yeStage",
      "effect": "Inotepfenyura ripples dzerutsigiro rwe rarama dzine simba kune vanotambira"
    },
    "quest_scroll": {
      "name": "Scroll yeQuest",
      "effect": "Inovhura manotsi ekutungamira akachena emabasa ezuva nezuva"
    },
    "badge_polish": {
      "name": "Polish yeCrest",
      "effect": "Inowedzera kupenya kwemhemberero kumabheji e mbiri anoratidzwa"
    },
    "aegis_core": {
      "name": "Aegis Core",
      "effect": "Inodzivirira ma tarisa-mu e harbor akatevedzana kubva pakunonoka"
    },
    "echo_amp": {
      "name": "Amp yeAcoustic",
      "effect": "Inogadzirisa kujeka kwe soundtrack mukati memakamuri ekuteerera"
    },
    "archive_key": {
      "name": "Kiyi yeVault",
      "effect": "Inovhura ma vault e collector akasarudzwa ezvinhu zvekuchengeta zvemwaka"
    },
    "lucky_pearl": {
      "name": "Pearl yeHarbor",
      "effect": "Inopenya rombo rakanaka risingawanikwe regungwa pamabhokisi emibairo"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "Dova",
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
      "duration": "4h vhara"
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
      "duration": "1 izere zuva"
    },
    "nova": {
      "name": "Nova",
      "duration": "2 mazuva"
    },
    "aurora": {
      "name": "Aurora",
      "duration": "3 mazuva"
    },
    "sovereign": {
      "name": "Sovereign",
      "duration": "7 mazuva"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect} ne +{powerPct}% pamwe chete ne {duration}.",
  "danmuFamilies": {
    "laser": {
      "name": "Laser Cyan",
      "phrase": "SYNC YEPAMUSORO"
    },
    "hologram": {
      "name": "Holo Violet",
      "phrase": "STAGE YE HOLO"
    },
    "koi": {
      "name": "Koi Tsvuku",
      "phrase": "HIT YEMUTAMBO"
    },
    "starburst": {
      "name": "Starburst Goridhe",
      "phrase": "ENCORE YEPAMUSORO"
    },
    "mech": {
      "name": "Mecha HUD",
      "phrase": "UNIT-01 YAGADZIRIRA"
    },
    "frost": {
      "name": "Glacier Mint",
      "phrase": "YAKACHENA SE CRYSTAL"
    },
    "tempest": {
      "name": "Tempest Indigo",
      "phrase": "SURGE YEDUTU"
    },
    "ember": {
      "name": "Ember Yekuvira kwezuva",
      "phrase": "SCENE INOPISA"
    },
    "lofi": {
      "name": "Cassette Lo-Fi",
      "phrase": "CHILL 60Fps"
    },
    "prism": {
      "name": "Prism Lime",
      "phrase": "Dzokorora YAKAKWANA"
    },
    "celestial": {
      "name": "Celestial Rose",
      "phrase": "Hurukuro YE STARLIGHT"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "Tepfyenura",
      "desc": "Kutsvedza kwakachena kwe pill ine kusiyana yakakwira kwe"
    },
    "surge": {
      "name": "Surge",
      "desc": "Mutsetse webhodha une simba wakapinza wakagadzirirwa"
    },
    "wave": {
      "name": "Wave",
      "desc": "Kutsvaira kwegungwa kwakapfava kune mavara maviri kunotakura"
    },
    "dash": {
      "name": "Dash",
      "desc": "Mutsetse isu kumhanya-mutsara isu aeroine simba unosimbisa"
    },
    "burst": {
      "name": "Burst",
      "desc": "Bheji rinopenya kubva pakati rinowedzera"
    },
    "spark": {
      "name": "Spark",
      "desc": "Bhena yekutaura rarama ine mipendero ye spark mu"
    },
    "ribbon": {
      "name": "Ribbon",
      "desc": "Calligraphy ye ribbon yemutambo inopenya mu"
    },
    "flash": {
      "name": "Flash",
      "desc": "Capsule yekusimbisa kutanga yakapinza se strobe mu"
    },
    "drift": {
      "name": "Drift",
      "desc": "Furemu ye marquee ye cinema ine mamiriro ekunze yakagadzirwa mu"
    },
    "echo": {
      "name": "Sovereign Echo",
      "desc": "Nameplate yekutepfenyura ine aura mbiri ine mukurumbira mu"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} Danmaku",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower} aura typography.",
  "stickerUniverses": {
    "harbor": {
      "name": "Crew yeHarbor",
      "chips": [
        "Mhoro!",
        "Famba nechikepe!",
        "Hongu!"
      ]
    },
    "boba": {
      "name": "Matcha Boba",
      "chips": [
        "Sveta!",
        "Matcha!",
        "Zvinonaka!"
      ]
    },
    "console": {
      "name": "Retro Arcade",
      "chips": [
        "1Kumusoro!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "Encore Stage",
      "chips": [
        "Encore!",
        "Tarisa!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor Cyber",
      "chips": [
        "Sync!",
        "Ping!",
        "Simudzira!"
      ]
    },
    "kotatsu": {
      "name": "Kotatsu yeChando",
      "chips": [
        "Zvinodziya!",
        "Zvinofadza!",
        "Kudziya!"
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
        "Dhirowa sketch!",
        "Muse!",
        "Dhirowa!"
      ]
    },
    "dojo": {
      "name": "Shinobi Dojo",
      "chips": [
        "Kurumidza!",
        "Dash!",
        "Tarisa!"
      ]
    },
    "lofi": {
      "name": "Lo-Fi ine Mvura",
      "chips": [
        "Chill!",
        "Mood!",
        "Beat!"
      ]
    },
    "reef": {
      "name": "Reef yeAbyssal",
      "chips": [
        "Splash!",
        "Nyura!",
        "Pearl!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "Seti Inotaura",
      "editionWords": [
        "Mufaro",
        "Kuchonya",
        "Mhoro!"
      ],
      "desc": "Inovhura machipisi ekutaura ane inofamba e"
    },
    "moods": {
      "name": "Moods eZuva Nezuva",
      "editionWords": [
        "Sveta",
        "Zorora",
        "Chinyorwa"
      ],
      "desc": "Maitiro evaoni ezuva nezuva akafuridzirwa ne"
    },
    "trio": {
      "name": "Chibi Trio",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "Pepo re stikha re collector rine mabheji matatu anoyevedza mu"
    },
    "party": {
      "name": "Ona Bato",
      "editionWords": [
        "Popcorn",
        "Ona",
        "Join!"
      ],
      "desc": "Kufara kwe kutanga ne kuona pamwe chete kune"
    },
    "emotes": {
      "name": "Rarama Emotes",
      "editionWords": [
        "Rarama!",
        "Hurukuro",
        "Echo"
      ],
      "desc": "Zvitambi zvekupindura zvine maitiro e rarama-hurukuro akachena zve"
    },
    "stamps": {
      "name": "Stamps dzeArtisan",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "Mabheji emvumo ye musiki akagadzirwa zvakanaka e"
    },
    "cheers": {
      "name": "Cheer Squad",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Simudza"
      ],
      "desc": "Stikha dzerutsigiro rwe fandom dzine simba kubva ku"
    },
    "drops": {
      "name": "Encore Drops",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "Stikha dzekutaura dze collector encore shanduro dze"
    },
    "deluxe": {
      "name": "Bhokisi reDeluxe",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "Kit ye stikha ye deluxe ine foil-trimmed ye signature ye"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName} collection.",
  "frameSeries": {
    "arcane": {
      "name": "Arcane Iris",
      "hue": "kupenya kwe violet-cyan"
    },
    "solaris": {
      "name": "Solaris Blaze",
      "hue": "kupisa kwe amber-scarlet"
    },
    "glacier": {
      "name": "Glacier Frost",
      "hue": "bhuruu yechando ye crystalline"
    },
    "blossom": {
      "name": "Peach Blossom",
      "hue": "mhute ye petal rose"
    },
    "jade": {
      "name": "Jade Lantern",
      "hue": "jade ye emerald inopenya"
    },
    "nebula": {
      "name": "Nebula Drift",
      "hue": "magenta indigo ye cosmic"
    },
    "voltage": {
      "name": "Voltage Lime",
      "hue": "lime-teal yemagetsi"
    },
    "crimson": {
      "name": "Crimson Oni",
      "hue": "ruby ne goridhe ye lacquer"
    },
    "coral": {
      "name": "Coral Lagoon",
      "hue": "peach-teal ye reef"
    },
    "prism": {
      "name": "Prism Spectrum",
      "hue": "muraraungu isu optic une mabhendi matatu"
    },
    "midnight": {
      "name": "Moonlit Indigo",
      "hue": "tide ye sapphire ye pakati pehusiku"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "Crest",
      "desc": "Rin'i ye emblem yakavezwa yakagadzirwa ne"
    },
    "orbit": {
      "name": "Orbit",
      "desc": "Bezel ye orbital ine track mbiri yakarongedzwa mu"
    },
    "prism": {
      "name": "Prism",
      "desc": "Muganhu wakachekwa se crystal unodzora mwaranzi unopenya"
    },
    "halo": {
      "name": "Halo",
      "desc": "Halo inopenya yakapfava yakaparadzirwa yakaputirwa ne"
    },
    "vortex": {
      "name": "Vortex",
      "desc": "Rimu rinotenderera remvura yakadzika rinotenderera ne"
    },
    "filigree": {
      "name": "Filigree",
      "desc": "Cheka ye filigree ye artisan yakatetepa yakaiswa ne"
    },
    "beacon": {
      "name": "Beacon",
      "desc": "Rin'i ye beacon ye lighthouse ye harbor inorova"
    },
    "lattice": {
      "name": "Lattice",
      "desc": "Bhandi re lattice re geometric rakanyatsojeka rakarukwa kubva ku"
    },
    "sigil": {
      "name": "Sigil",
      "desc": "Rin'i ye sigil ye arcane ye archivist yakavharwa mu"
    },
    "crown": {
      "name": "Diadem",
      "desc": "Furemu ye diadem ine tier ine hutongi yakagadzirwa ne"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} Frame",
  "frameItemDescTemplate": "{craftDesc} {hue}.",
  "themeBiomes": {
    "harbor": {
      "name": "Harbor ine Mwedzi",
      "region": "maplatform e lantern emahombekombe"
    },
    "kagero": {
      "name": "Kagero Stage",
      "region": "spotlights dze studio synth"
    },
    "polar": {
      "name": "Polar Spire",
      "region": "spires dze crystal dze arctic"
    },
    "courtyard": {
      "name": "Blossom Courtyard",
      "region": "maruva e sakura anoyerera"
    },
    "arcade": {
      "name": "Velvet Arcade",
      "region": "scanlines dze cabinet dze retro"
    },
    "trench": {
      "name": "Coral Trench",
      "region": "ma currents e reef anopenya murima"
    },
    "loft": {
      "name": "Starlight Loft",
      "region": "mapoka enyeredzi e padenga remba pakati pehusiku"
    },
    "bamboo": {
      "name": "Bamboo Mist",
      "region": "mhute ye sango re jade yakanyarara"
    },
    "shibuya": {
      "name": "Neon Crossing",
      "region": "mharadzano dze cyber dzakanyorova nemvura"
    },
    "observatory": {
      "name": "Comet Dome",
      "region": "horizon ye astronomical yegirazi"
    },
    "shrine": {
      "name": "Crimson Torii",
      "region": "matanho e shrine emutambo e amber"
    },
    "vault": {
      "name": "Obsidian Vault",
      "region": "makamuri e basalt yakasviba ine mativi"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "Dusk",
      "mood": "kupenya kunodziya kwe amber yekuvira kwezuva"
    },
    "midnight": {
      "name": "Midnight",
      "mood": "sheen ye azure ye pakati pehusiku yakadzikama"
    },
    "aurora": {
      "name": "Aurora",
      "mood": "maribhoni edenga e emerald anochinja"
    },
    "horizon": {
      "name": "Horizon",
      "mood": "gradient yekubuda kwezuva yakachena yakafara"
    },
    "mirage": {
      "name": "Mirage",
      "mood": "mhute ye vaporwave inopenya nemavara akasiyana"
    },
    "glow": {
      "name": "Pulse",
      "mood": "aura ye contour ye neon ine rhythm"
    },
    "frost": {
      "name": "Rime",
      "mood": "sheen yechando ye sapphire yakafukidzwa nechando"
    },
    "prism": {
      "name": "Prism",
      "mood": "kudzora mwaranzi kwechiedza kwakatsemuka kuita spectrum"
    },
    "eclipse": {
      "name": "Eclipse",
      "mood": "rimu ye corona yezuva inoshamisa"
    },
    "sovereign": {
      "name": "Celestial",
      "mood": "mamiriro e starlight yakaputirwa negoridhe ine humambo"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName} Dingindira",
  "themeItemDescTemplate": "Mashure e mbiri anosanganisa {region} ne {mood}.",
  "checkinDayVisuals": {
    "1": "Harbor Dawn • Nhanho yekutanga ye streak yako yevhiki",
    "2": "Vhura Denga Meadow • Boost ye mari ne Exp yezuva nezuva",
    "3": "Arctic Glacier • Mubairo isu mari ne Exp isu Zuva 3",
    "4": "Prism Lens Lab • Mubairo isu Chaiyo Mari unokwira",
    "5": "Holo Symphony Stage • Boost ye Exp ye musiki ne muoni",
    "6": "Aurora Husiku Horizon • Nhanho imwe kubva ku Grand Zuva",
    "7": "Gungwa Aurora • Grand Mubairo +90 Mari ne +100 Exp"
  },
  "levelTierVisuals": {
    "0": "Mvura yakavhurika ye surf ye horizon yekutanga",
    "1": "Kuongorora matenga akajeka ne crew yako",
    "2": "Architecture ye reef ye geometric inopenya",
    "3": "Kunyura zvakadzika mumigero ye polar ye crystalline",
    "4": "Chamber ye symphony ye hologram ye abyssal",
    "5": "Chamber yenyeredzi ye optical ine kunyatsojeka kwe curator",
    "6": "Ocean Sovereign pasi pe Aurora Borealis"
  },
  "shopVisualMap": {
    "frame_ocean": "Kupenya kwe crest ye cyan yegungwa rakadzika kwakachena",
    "frame_sakura": "Rin'i ye blossom ye twilight yakapfava",
    "frame_cyber_gold": "Halo ye optical yegoridhe yakanyatsojeka",
    "frame_aurora": "Kupenya kwe aurora ye polar ye emerald",
    "theme_obsidian": "Kadhi ye bhuruu yechando ye obsidian yakadzika",
    "theme_sakura_night": "Thimu ye horizon ye nightfall ye violet",
    "theme_abyss_neon": "Matrix ye geometric ye abyssal inopenya",
    "danmu_neon_glow": "Kupenya kwe danmaku ye neon ye hologram",
    "danmu_pixel_retro": "Maitiro e danmaku e arcade akare ane muganhu",
    "danmu_sakura_gradient": "Calligraphy ye danmaku kubva ku blossom kuenda ku denga yakapfava",
    "danmu_gold_aurora": "Aura yegoridhe inopenya pamusoro pematenga e polar",
    "pack_kuro_party": "Stikha dzemutambo dzinofadza dzekutaura",
    "pack_sakura_chibi": "Stikha dzechibi dzemutambo dzekutaura",
    "outfit_sailor_cap": "Wagadzirira kufamba nechikepe pamvura yakavhurika",
    "outfit_sakura_bow": "Maitiro e ribbon ye blossom ye autumn",
    "outfit_cyber_visor": "Optics dze AR dzemangwana kubva ku Vektor Lab",
    "outfit_oni_mask": "Mask ye stage ye Kuro Matsuri ine muganhu",
    "outfit_crown_aurora": "Korona ye crystal ye aurora ye humambo ine sovereign",
    "item_streak_freeze": "Nhoo inotonhora inodzivirira streak yako yezuva nezuva"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "Muganhu isu mufananidzo wembiri unopenya",
    "profile_theme": "Thimu ye chiitiko ye kadhi re mbiri",
    "danmaku_style": "Mhedzisiro ye zvinyorwa zve Rarama Danmaku",
    "sticker_pack": "Paki ye stikha yekutaura ye nharaunda",
    "mascot_outfit": "Chishongedzo che Kuro mascot chakasarudzika",
    "default": "Chinhu che utility che kufambira mberi kwezuva nezuva"
  }
};

export const chbServices = {
  "moods": {
    "chill": {
      "label": "Chill",
      "tagline": "Kufamba kwakapfava kuti uzorore"
    },
    "hype": {
      "label": "Hype",
      "tagline": "Chiito chine simba rakawanda nekufamba"
    },
    "focus": {
      "label": "Focus",
      "tagline": "Basa rakadzika nekutarisa kwakadzikama"
    },
    "cozy": {
      "label": "Cozy",
      "tagline": "Mamiriro ekunze anodziya, anonyaradza"
    },
    "emotional": {
      "label": "Yemanzwiro",
      "tagline": "Nyaya dzinobata moyo ne arcs dzinofambisa"
    },
    "funny": {
      "label": "Zvinosetsa",
      "tagline": "Zvinosetsa yakareruka nekuseka"
    },
    "dark": {
      "label": "Rima",
      "tagline": "Chakavanzika, zvinotyisa, nekunetsana kwe pakati pehusiku"
    },
    "educational": {
      "label": "Yedzidzo",
      "tagline": "Nzwisiso, sainzi, nekunyura kwakadzika"
    }
  },
  "moodPeriods": {
    "morning": "Mangwanani Akatarisa",
    "midday": "Kuwana kwe Masikati",
    "evening": "Kuzorora kwe Manheru",
    "night": "Pakati peHusiku"
  },
  "xrayCategories": {
    "character": "Hunhu",
    "voice_actor": "Mutambi isu Izwi",
    "music_track": "Rwiyo rwe Mumhanzi",
    "location": "Nzvimbo",
    "trivia": "Trivia"
  },
  "contrastPresets": {
    "high_contrast_dark": "Contrast Yakakwira Yakasviba",
    "high_contrast_yellow": "Contrast Yakakwira Ye Yellow",
    "light_box": "Bhokisi re Chiedza",
    "default": "Default"
  },
  "duetSupport": {
    "noMediaDevices": "Bhurawuza iri haina kuburitsa kutora kamera/maikorofooni (getUserMedia).",
    "noMediaRecorder": "Bhurawuza iri haina kutsigira MediaRecorder yekurekodha duet.",
    "noCaptureStream": "Bhurawuza iri haina kutsigira canvas.captureStream yekugadzira duet."
  },
  "policyAntiHarassment": {
    "blocked": "Haugone kudyidzana nemusiki uyu nekuti akaundi yako iri pa rondedzero yakavharwa yavo.",
    "mentionDisabled": "Mushandisi uyu akabatidza Imwe-dzvanya Anti-Kushungurudza uye haasi kugamuchira @ kutaura.",
    "oneClickFollowedOnly": "Yakadzivirirwa ne Imwe-dzvanya Anti-Kushungurudza (ma akaundi anoteverwa chete).",
    "disabledAll": "Mushandisi uyu akadzima kudyidzana uku mu Meseji Magadzirirwo dzavo.",
    "followedOnly": "Yakaganhurirwa kuma akaundi anoteverwa nemushandisi uyu (gadziriro ye Anti-Kushungurudza)."
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn Passkeys inoda yakachengeteka HTTPS kana localhost origin.",
      "unsupported": "WebAuthn haisi kuwanikwa mu Webview kana bhurawuza iri.",
      "supported": "WebAuthn Passkeys inotsigirwa pamudziyo uyu."
    },
    "appCheck": {
      "configuredLabel": "Kiyi ye reCAPTCHA Iripo (Yenzvimbo Client Runtime)",
      "localLabel": "Modhi ye Yenzvimbo-Chete IndexedDB; Hapana Sevha App Tarisa Enforcement",
      "configuredDetail": "VITE_RECAPTCHA_Saiti_Kiyi yakagadzirwa, nepo kuchengetedza kunoshanda kuchimhanya mu yenzvimbo IndexedDB pasina kure Firebase sevha enforcement endpoint.",
      "localDetail": "KuroTube inomhanya mu yenzvimbo IndexedDB / Webview modhi; ma token e Firebase App Tarisa haasi sevha-enforced pano."
    },
    "checkup": {
      "passwordTitle": "Pasiwedhi Chitupa",
      "passwordDescHasPwd": "Pasiwedhi ye akaundi yakadzivirirwa ne PBKDF2 SHA-256.",
      "passwordDescGoogle": "Akaundi inopinda kuburikidza ne Google pasina pasiwedhi yemuno.",
      "passwordVerified": "Yakasimbiswa",
      "passwordReview": "Ongorora",
      "mfaTitle": "Mbiri-Nhanho Kusimbisa (TOTP / Passkey)",
      "mfaDesc": "Inodzivirira kupinda ne zviito zvinonzwa ne makodhi ane manhamba 6 kana Passkey yemudziyo.",
      "statusEnabled": "Yakabatidzwa",
      "statusDisabled": "Yakadzimwa",
      "recoveryTitle": "Makodhi e Chengeta kopi Kudzorera",
      "recoveryDesc": "Chengeta makodhi e chengeta kopi anoshandiswa kamwe chete kana simbisi yako yarasika.",
      "recoveryRemaining": "{count} Asara",
      "sessionsTitle": "Hutsanana hwe Inoshanda Chikamu",
      "sessionsDesc": "Bvisa midziyo yakare kana isingazivikanwe isina kushandiswa mumazuva anopfuura 30.",
      "sessionsClean": "Yakachena",
      "sessionsStale": "{count} Yakare",
      "appLockTitle": "Yenzvimbo App Kiya (Pin)",
      "appLockDesc": "Inokiya skrini ye app kana yaiswa kumashure kana mushure mekusashanda."
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "Vhura 3D Cinema, Cel-Shading ne Rigging",
    "demo_ch_2": "Synth Zvikamu, Ost ne Ye gitare Performances",
    "demo_ch_3": "4K Mhuka, Aurora Borealis ne Space Docs",
    "demo_ch_4": "4K UHD, 240 Fps Zvishoma-Mo ne Kururama Kufamba Lab",
    "demo_ch_5": "4K Sci-Fi, Scenic Journeys ne World Docs"
  }
};

export const chbAnalytics = {
  "cards": {
    "geography": {
      "title": "Jeogirafi",
      "subtitle": "Chikamu chevaoni nedunhu",
      "expandLabel": "Ona nyika dzese",
      "collapseLabel": "Ratidza nyika shoma",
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
      "label": "Antigua ne Barbuda"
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
      "label": "Bosnia ne Herzegovina"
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
      "label": "Pakati African Republic"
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
      "label": "Democratic Republic ye re Congo"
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
      "label": "Federated States ye Micronesia"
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
      "label": "Holy Ona"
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
      "label": "Itsva Zealand"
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
      "label": "Papua Itsva Guinea"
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
      "label": "Republic ye re Congo"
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
      "label": "Saint Kitts ne Nevis"
   },
   "lc": {
      "label": "Saint Lucia"
   },
   "vc": {
      "label": "Saint Vincent ne re Grenadines"
   },
   "ws": {
      "label": "Samoa"
   },
   "sm": {
      "label": "San Marino"
   },
   "st": {
      "label": "Sao Tome ne Principe"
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
      "label": "Trinidad ne Tobago"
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
          "label": "Dzimwe nyika"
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
      "title": "Murume/Mukadzi",
      "subtitle": "Kugoverwa kwe gender yevaoni",
      "rows": {
        "male": {
          "label": "Murume"
        },
        "female": {
          "label": "Mukadzi"
        },
        "user_specified": {
          "label": "Yakatsanangurwa nemushandisi"
        }
      }
    },
    "traffic_sources": {
      "title": "Mawaniro Anoita Vaoni Chiteshi Iyi",
      "subtitle": "Nzvimbo huru dzinowanikwa traffic",
      "rows": {
        "yt_search": {
          "label": "Kutsvaga kwe YouTube"
        },
        "suggested": {
          "label": "Mavhidhiyo Anokurudzirwa"
        },
        "browse": {
          "label": "Zvinhu zve Browse"
        },
        "external": {
          "label": "Nzvimbo dze Kunze"
        },
        "channel_pages": {
          "label": "Mapeji e Chiteshi"
        },
        "playlists": {
          "label": "Rondedzero"
        },
        "notifications": {
          "label": "Zviziviso"
        },
        "other_sources": {
          "label": "Dzimwe Nzvimbo"
        }
      }
    },
    "device_type": {
      "title": "Mhando ye Mudziyo",
      "subtitle": "Midziyo inoshandiswa kuona chiteshi yako",
      "rows": {
        "phone": {
          "label": "Foni"
        },
        "laptop": {
          "label": "Laptop"
        },
        "desktop": {
          "label": "Kombiyuta"
        },
        "television": {
          "label": "Terevhizheni"
        },
        "tablet": {
          "label": "Taphureti"
        }
      }
    },
    "age": {
      "title": "Zera",
      "subtitle": "Kupatsanurwa kwe zera revaoni",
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
      "title": "Mitauro Yepamusoro ye Subtitle/CC",
      "subtitle": "Ma track e caption anobatidzwa kakawanda",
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
          "label": "Chinese (Yechivanhu)"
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
          "label": "Chirungu"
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
          "label": "Itsva Zealand Pinda Mutauro"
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
          "label": "ChiShona"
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
          "label": "Zimbabwean Pinda Mutauro"
     },
     "cc_zu": {
          "label": "Zulu"
        },
        "cc_other": {
          "label": "Mimwe Mitauro"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "Nguva Yekutarisa ye Vateveri",
      "subtitle": "Nguva yekutarisa yakakamurwa ne mamiriro ekutevera",
      "rows": {
        "subscribed": {
          "label": "Kutevera"
        },
        "not_subscribed": {
          "label": "Kusateveera"
        }
      }
    },
    "returning_vs_new": {
      "title": "Vaoni Vanodzoka vs. Vaoni Vatsva",
      "subtitle": "Kuchengeta vaoni vakavimbika vs. kusvika kutsva",
      "rows": {
        "returning": {
          "label": "Vaoni Vanodzoka"
        },
        "new": {
          "label": "Vaoni Vatsva"
        }
      }
    },
    "viewer_activity": {
      "title": "Chiitiko che Muoni",
      "subtitle": "Indekisi ye chiitiko chezuva nezuva (chikero 0–100)",
      "peakBadge": "Pamusoro: Mugovera (96)",
      "rows": {
        "mon": {
          "label": "Muvhuro",
          "shortLabel": "Muv"
        },
        "tue": {
          "label": "Chipiri",
          "shortLabel": "Chi"
        },
        "wed": {
          "label": "Chitatu",
          "shortLabel": "Chit"
        },
        "thu": {
          "label": "China",
          "shortLabel": "Chin"
        },
        "fri": {
          "label": "Chishanu",
          "shortLabel": "Chis"
        },
        "sat": {
          "label": "Mugovera",
          "shortLabel": "Mug"
        },
        "sun": {
          "label": "Svondo",
          "shortLabel": "Svo"
        }
      }
    },
    "active_hours": {
      "title": "Maawa Anonyanya Kushanda Ekuona",
      "subtitle": "Indekisi ye density yekuona pa vhara ye maawa 4",
      "peakBadge": "Pamusoro: 20:00–24:00",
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
      "title": "Zvido zve Vaoni",
      "subtitle": "Mapoka ezvinyorwa anonyanya kufarirwa pakati pevaoni",
      "rows": {
        "gaming": {
          "label": "Mitambo"
        },
        "technology": {
          "label": "Tekinoroji"
        },
        "entertainment": {
          "label": "Varaidzo"
        },
        "animation": {
          "label": "Mifananidzo inofamba"
        },
        "music": {
          "label": "Mumhanzi"
        },
        "education": {
          "label": "Dzidzo"
        }
      }
    },
    "operating_systems": {
      "title": "Inoshanda Systems",
      "subtitle": "Mapuratifomu anoshandiswa mu sessions dzevaoni",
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
          "label": "Zvimwe"
        }
      }
    },
    "average_duration": {
      "title": "Avhareji Yenguva Yekutarisa",
      "subtitle": "Kugoverwa kwehurefu hwe sessions dzevaoni",
      "peakBadge": "Nzvimbo yakanaka: 5–10 min",
      "rows": {
        "under_1": {
          "label": "Pasi pe miniti 1",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "Miniti 1–3",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "Miniti 3–5",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "Miniti 5–10",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "Miniti 10–20",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "Pamusoro pe miniti 20",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "Kuwanda Kwekuona",
      "subtitle": "Kakawanda sei vaoni vanodzoka kuzoona",
      "rows": {
        "daily": {
          "label": "Zuva nezuva"
        },
        "several_week": {
          "label": "Kakawanda pavhiki"
        },
        "weekly": {
          "label": "Pavhiki"
        },
        "several_month": {
          "label": "Kakawanda pamwedzi"
        },
        "rarely": {
          "label": "Kashoma"
        }
      }
    },
    "content_discovery": {
      "title": "Kuwana Zvinyorwa",
      "subtitle": "Mawaniro anoita vaoni mavhidhiyo ega",
      "rows": {
        "search_results": {
          "label": "Mibairo Yekutsvaga"
        },
        "recommendations": {
          "label": "Kurudziro"
        },
        "home_feed": {
          "label": "Kumba Feed"
        },
        "shared_links": {
          "label": "Ma Chinongedzo Akagoverwa"
        },
        "disc_playlists": {
          "label": "Rondedzero"
        },
        "channel_profile": {
          "label": "Mbiri ye Chiteshi"
        }
      }
    },
    "audience_engagement": {
      "title": "Kubatanidzwa kwe Vaoni",
      "subtitle": "Kupatsanurwa kwezviito zvekudyidzana zvevaoni",
      "rows": {
        "likes": {
          "label": "Kufarira"
        },
        "comments": {
          "label": "Makomendi"
        },
        "shares": {
          "label": "Shares"
        },
        "playlist_saves": {
          "label": "Kuchengetedza Rondedzero"
        },
        "other_interactions": {
          "label": "Kumwe Kudyidzana"
        }
      }
    },
    "location_type": {
      "title": "Mhando ye Nzvimbo ye Muoni",
      "subtitle": "Mamiriro e geography evaoni",
      "rows": {
        "urban": {
          "label": "Muguta"
        },
        "suburban": {
          "label": "Kumativi e Guta"
        },
        "rural": {
          "label": "Kumaruwa"
        }
      }
    },
    "audience_language": {
      "title": "Mutauro isu Vaoni",
      "subtitle": "Mutauro mukuru unotaurwa/un osarudzwa (wakazvimirira kubva ku captions)",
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
          "label": "Chinese (Yechivanhu)"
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
          "label": "Chirungu"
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
          "label": "Itsva Zealand Pinda Mutauro"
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
          "label": "ChiShona"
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
          "label": "Zimbabwean Pinda Mutauro"
     },
     "lang_zu": {
          "label": "Zulu"
     },
        "lang_other": {
          "label": "Zvimwe"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "Pamusoro: {label} ({value})",
  "peakHourBadgeTemplate": "Pamusoro: {range}"
};

export const chbUi = {
  onboardingInterests: {
    Anime: "Anime ye Mwaka",
    Gaming: "Mitambo ne Esports",
    Music: "Mumhanzi ne J-Pop",
    VTuber: "YouTuber Chaiye",
    Tech: "Tekinoroji ne Coding",
    Art: "Mufananidzo ne Dhizaini",
    Cosplay: "Cosplay ne Zviitiko",
    Tutorial: "Mazano ne Tutorials",
  },
  channelVideoFilters: {
    latest: "Zvichangoburwa",
    popular: "Zvinofarirwa",
    oldest: "Zvekare",
    public: "Paruzhinji",
    private: "Yakavanzika",
  },
  badgeRarityLabels: {
    common: "Zvakajairika",
    rare: "Zvisingawanikwe",
    epic: "Epic",
    legendary: "Legendary",
    limited: "Ine Muganhu",
  },
  profileMascotAvatars: {
    cheerful: "Tako Anofara",
    gamer: "Tako Mutambi",
    music: "Tako ye Mumhanzi",
    artist: "Tako Muimbi",
    idol: "Tako Idol",
    mecha: "Tako Mecha",
  },
  settingsFeedbackCategories: {
    other: "Zvakawanda",
    playback: "Mutambi ne Danmaku",
    accessibility: "Subtitles ne UI",
    bug: "Bug ne Crash",
    feature: "Zano re Chinhu",
    safety: "Kuchengeteka ne Privacy",
  },
  postComposer: {
    vibes: {
      update: "Vandudza",
      sakuga: "Sakuga",
      music: "Mumhanzi",
      discussion: "Hurukuro",
      bts: "Kuseri kwe Zviitiko",
    },
    templates: {
      release: {
        label: "Chiziviso che Kuburitswa",
        text: "Chikamu chichangoburwa chabuda izvozvi! Ndechipi chiitiko chakakupa kutonhora zvakanyanya? #newrelease #anime",
      },
      tanya: {
        label: "Bvunza Vateveri",
        text: "Ndiani anowana vhoti yako yenguva yakanakisisa kana hunhu svondo rino? Govera pfungwa dzako mu makomendi! #anime",
      },
      sakuga: {
        label: "Sakuga Spotlight",
        text: "Kupatsanurwa kwe mifananidzo inofamba furemu-ne-furemu kwe chiitiko chedu chatinoda che climax. Tsanangudzo yekufamba haidaviriki! #sakuga",
      },
      bts: {
        label: "Kuseri kwe Zviitiko",
        text: "Kutarisa muchidimbu kwemaitiro ekugadzira esvondo rino tisati tapinda mu yekupedzisira render! #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "Yakasimbiswa",
      estimated: "Yakafungidzirwa",
      unsupported: "Haisi Kutsigirwa",
    },
    severity: {
      critical: "Yakakosha (Inovhara Kuburitsa)",
      warning: "Yambiro (Inogona Kubviswa)",
      informational: "Ine Ruzivo",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "KuroTube Horizontal Cinematic Opener",
    clip_synth_session: "Synth ne Rarama Studio Inzwi Chikamu",
    clip_elephants_reel: "Mecha Mifananidzo inofamba ne 3D Render Reel",
    clip_sakura_concert: "Kuro Matsuri Husiku Mutambo Simbisa",
    clip_glacier_expedition: "Gungwa ne Arctic Pole Zvinyorwa",
    clip_vertical_short: "KuroTube Vertical Mapfupi Clip",
    clip_moon_tycho: "Tycho Lunar Crater HD Timelapse",
    clip_fractal_cube: "60Fps Fractal Cube Shader Simulation",
    clip_ocean_splash: "120Fps Gungwa Waves Zvishoma Kufamba",
    clip_short_cosplay: "KuroTube Hunhu Costume Teaser",
    clip_bbb_nest: "Yekare Mangwanani Mifananidzo inofamba Cutscene",
    clip_kangaroo_wild: "Australian Mhuka ne Nature Clip",
  },
  studioPostingPicks: {
    pick_1: "Mutambo isu Kuro Matsuri",
    pick_2: "Studio Mifananidzo inofamba Clip",
    pick_3: "Sakura Pfupi Spotlight",
  },
  studioShortsMode: {
    audioSakuraBeat: "Sakura Wave Lo-Fi",
    backdrops: {
      none: "Hapana Backdrop",
      stage_sakura: "Festival Stage",
      stage_glacier: "Nordic Glacier",
      stage_aurora: "Aurora Borealis",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "Buffering isingapere",
    playback_stuttering: "Kutamba kunogumburwa",
    page_hijacking: "Kubirwa kwe Peji",
    progress_not_working: "Bhara re progress harisi kushanda",
    black_screen: "Skrini Nhema",
    av_out_of_sync: "Inzwi/vhidhiyo isiri mu wiriranisa",
    danmu_not_displayed: "Danmu isiri kuratidzwa",
    poor_quality: "Hunhu hwakashata hwevhidhiyo",
  },
  reportReasons: {
    spam: "Spam kana zvinyorwa zvinotsausa",
    copyright: "Kutyora kodzero / re-isa",
    harassment: "Kutaura kweruvengo kana kushungurudza",
    inappropriate: "Zvinyorwa zvevakuru / mhirizhonga yakajeka",
    other: "Zvimwe",
  },
  timelineReactions: {
    hype: "Hype",
    funny: "Zvinosetsa",
    amazed: "Kushamiswa",
    moved: "Kubayiwa",
    love: "Rudo",
    awesome: "Zvinoshamisa",
  },
  channelTabs: {
    home: "Kumba",
    video: "Mavhidhiyo",
    short: "Mapfupi",
    live: "Rarama",
    playlist: "Rondedzero",
    posts: "Zvinyorwa",
  },
  downloadFilterTabs: {
    all: "Zvese",
    anime: "Anime",
    original: "Originals",
    mv: "MV ne Mumhanzi",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "Danmaku",
      Subtitle: "Subtitle",
      "60FPS": "60FPS",
      Download: "Dhawunirodha",
      PiP: "Pip",
      Account: "Akaundi",
    },
    categories: {
      "Account" : "Akaundi ne Mbiri",
      "Watching videos": "Kutamba ne 60Fps",
      "Uploading videos": "Mugadziri Studio",
      "Comments" : "Comments ne Danmaku",
      "Security & privacy": "Kuchengeteka ne Privacy",
      "Technical issues": "Bugs ne Technical",
      " Zvimwe" : "Zvimwe",
    },
    topicSettingsMap: {
      "Video Playback": "Magadzirirwo dze Kutamba",
      "Accessibility & Display": "Magadzirirwo dze Kuwanikwa",
      "Library & Offline": "Magadzirirwo dze Dhawunirodha",
      "Notifications & Digest": "Magadzirirwo dze Zviziviso",
      "Kuchengeteka ne Privacy": "Kuchengeteka ne Privacy",
      "Anti-Harassment & Safety": "Kuchengeteka kwe Komendi",
      "Time Management & Wellbeing": "Yedhijitari Wellbeing",
      "Interaction & Community": "Magadzirirwo dze Kudyidzana",
      "Account ne Profile": "Magadzirirwo dze Akaundi",
      "Subscriptions & Feed": "Magadzirirwo dze Feed",
      "Creator Studio": "Vhura Mugadziri Studio",
      "KuroShorts" : "Vhura KuroShorts",
      "Technical Support": "Rubatsiro ne Diagnostics",
    },
  },
  homeFeedTabs: {
    recommended: "Zvinokurudzirwa",
    popular: "Zvinofarirwa",
    latest: "Zvichangoburwa",
    following: "Kutevera",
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
     "America/Indiana/Tell_City": "Tell Guta (Gmt: -6)",
     "America/Managua": "Managua (GMT: -6)",
     "America/Matamoros": "Matamoros (GMT: -6)",
     "America/Menominee": "Menominee (GMT: -6)",
     "America/Merida": "Merida (GMT: -6)",
     "America/Mexico_City": "Mexico Guta (Gmt: -6)",
     "America/Monterrey": "Monterrey (GMT: -6)",
     "America/North_Dakota/Beulah": "Beulah (GMT: -6)",
     "America/North_Dakota/Center": "Center (GMT: -6)",
     "America/North_Dakota/New_Salem": "New Salem (GMT: -6)",
     "America/Ojinaga": "Ojinaga (GMT: -6)",
     "America/Rankin_Inlet": "Rankin Inlet (GMT: -6)",
     "America/Regina": "Regina (GMT: -6)",
     "America/Resolute": "Resolute (GMT: -6)",
     "America/Swift_Current": "Swift Yazvino (Gmt: -6)",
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
    all: "Zvese",
    comments: "Makomendi",
    mentions: "Kutaura",
    subscriptions: "Kutevera",
  },
  rewardsTabs: {
    overview: "Tarisa-Mu",
    missions: "Mabasa",
    badges: "Mabheji",
  },
  seriesWatchlistLabels: {
    watching: "Kutarisa",
    plan_to_watch: "Ronga Kuona",
    completed: "Zvapera",
    dropped: "Zvakasiyiwa",
  },
  settingsRootSections: {
    account: "Akaundi ne Wellbeing",
    alerts: "Zviziviso ne Kutumira Mameseji",
    preferences: "Zvaunofarira ne Kutamba",
    support: "Rubatsiro ne Mitemo",
  },
  shopPage: {
    categories: {
      all: "Zvese",
      mascot_outfit: "Zvipfeko",
      avatar_frame: "Mafuremu",
      profile_theme: "Thimu",
      danmaku_style: "Danmaku",
      sticker_pack: "Stikha",
      consumable: "Zvinhu zve Utility",
    },
    sortOptions: {
      featured: "Zvinoratidzwa",
      price_asc: "Mutengo Wakaderera",
      price_desc: "Mutengo Wakakwira",
      rarity: "Rarity Yepamusoro",
    },
    mascotExpressions: {
      happy: "Anofara",
      excited: "Ane Kufara",
      angry: "Ane Hasha",
      sad: "Akasuruvara",
      love: "Rudo",
      winking: "Kuchonya",
      surprised: "Ashamiswa",
      scared: "Anotya",
      sleeping: "Ane Hope",
      "thumbs-up": "Zvakanaka",
      costume: "Yepakutanga",
    },
    frameBackdrops: {
      void: "Yakasviba",
      ocean: "Gungwa",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Vhidhiyo inogumburwa / buffering",
    audioSync: "Inzwi isiri mu wiriranisa",
    blurry: "Hunhu hwevhidhiyo husina kujeka",
    subtitles: "Subtitles dzisingaenderane",
    buttons: "Mabhatani haasi kupindura",
    layout: "Dambudziko re marongero ye skrini",
  },
} as const;

export const chbSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "Yakaiswa: Hombe Buck Bunny 4K 60fps — Blender yakavhurika Inofamba Firimu.",
      timeAgo: "Maawa 16 apfuura",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "Yakaiswa: Nekukurumidza Kufamba Edza 240 Fps & Yemuno 120 Fps Benchmark.",
      timeAgo: "Maawa 5 apfuura",
    },
    n3: {
      author: "Kwauri",
      title: "Kwauri",
      message: "Aurora Borealis Nguva-Lapse — Northern Lights Girini Denga 1080p",
      timeAgo: "Maminiti 35 apfuura",
    },
    n4: {
      author: "Kwauri",
      title: "Kwauri",
      message: "Hyperbubble — A Synthesizer ye Christmas [Ye pamutemo MV HD]",
      timeAgo: "Maawa 7 apfuura",
    },
    n5: {
      author: "Wakagamuchira kufarira 6",
      title: "Wakagamuchira kufarira 6",
      message: "\"Re 60 Fps mifananidzo inofamba detail ndi yepamusoro rakachena!\" pa Hombe Buck Bunny 4K",
      timeAgo: "Maawa 2 apfuura",
    },
    n6: {
      author: "KuroTube Sisitimu",
      title: "KuroTube Vandudza v1.1.7",
      message: "4K & 240 Fps vhidhiyo catalog ne yakawanda-hwindo tsigiro ndi izvozvi inoshanda!",
      timeAgo: "Maawa 4 apfuura",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "Replied ku yako komendi: \"Totally bvuma, re Spring forest chiitiko ndi stunning!\"",
      timeAgo: "Zuva 1 rapfuura",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "Mentioned imi mu a komendi: \"@takokuro tarisa kunze iyi 240 Fps kuratidza\"",
      timeAgo: "Mazuva 2 apfuura",
    },
    welcome: {
      senderName: "KuroTube Sisitimu",
      title: "Tikugashirei kuKuroTube!",
      message: "Akaundi yako yemusiki yagadzirira. Ongorora zvaunogona kuita pa mbiri, kuongorora, uye rodha basa rako rakanakisisa.",
    },
  },
  simulatedNotifications: {
    justNow: "Izvozvi",
    uploadSintel: "Yakaiswa: Sintel 1080p Blender Vhura Firimu Ongororo!",
    mentionFractal: "Wakataurwa mu komendi: \"@takokuro tarisa fractal itsva iyi ye 4K 50fps!\"",
    premiereWildlife: "Yatanga 4K 60Fps Kutanga: World Mhuka Zvinyorwa",
    likedSynth: "Wakafarira komendi yako: \"Hyperbubble analog synth sounds inoshamisa\"",
  },
  relativeTime: {
    justNow: "Izvozvi",
    yesterday: "Nezuro",
    lastWeek: "Svondo rapfuura",
    lastMonth: "Mwedzi wapfuura",
    today: "Nhasi",
    secondsAgo: "{count}s apfuura",
    minutesAgo: "{count} maminiti apfuura",
    hoursAgo: "{count} maawa apfuura",
    daysAgo: "{count} mazuva apfuura",
    weeksAgo: "{count} mavhiki apfuura",
    monthsAgo: "{count} mwedzi apfuura",
    yearsAgo: "{count} makore apfuura",
  },
  notificationDigest: {
    forYou: "Kwauri",
    receivedLikes: "Wakagamuchira kufarira {count}",
    dailyDigest: "Zuva nezuva Pfupiso",
    weeklyDigest: "Vhiki nevhiki Pfupiso",
    digestSummary: "Pfupiso ye Digest",
    digestSuffix: "Digest",
    digestCount: "{cadence} Pfupiso: {count} zvinovandudzwa",
    updatesFromChannels: "{count} zvinovandudzwa kubva ku {channels} zviteshi ({cadence}).",
    noNewUpdates: "Hapana updates itsva dze {cadence} digest ({period}).",
    uploadedPrefix: "Yakaiswa: ",
    mentionedPrefix: "Wakataurwa mu komendi: ",
    repliedPrefix: "Wakapindurwa pa komendi yako: ",
    likedPrefix: "Komendi yako yakafarirwa: ",
    premierePrefix: "Yatanga 4K 60Fps Kutanga: ",
    summaryUpdates: "Une {count} zvinovandudzwa mu pfupiso iyi.",
  },
  eqPresets: {
    flat: "Flat",
    anime_ost: "Anime Ost",
    anime_vocals: "Anime Vocals",
    voice: "Inzwi Boost",
    bass_boost: "Bass Boost",
    concert: "Konzati",
    night: "Husiku Modhi",
  },
  shortcutActions: {
    play_pause: "Tamba / Misa",
    seek_back: "Dzokera Kumashure",
    seek_forward: "Enda Mberi",
    mute: "Nyamudza Inzwi",
    fullscreen: "Chidzitiro chizere",
    theater: "Theater Modhi",
    captions: "Captions / Subtitles",
    danmaku: "Batidza/Dzima Danmaku",
    pip: "Mufananidzo-mu-Mufananidzo",
    volume_up: "Kwira Inzwi",
    volume_down: "Dzikisa Inzwi",
    help: "Keyboard Shortcuts",
  },
  helpCategories: {
    All: "Zvese",
    "Accessibility ne Display": "Kuwanikwa ne Kuratidza",
    "Account ne Profile": "Akaundi ne Mbiri",
    "Anti-Harassment ne Kuchengeteka": "Anti-Kushungurudza ne Kuchengeteka",
    "Technical Support": "Technical Support",
    "Kudyidzana ne Nharaunda": "Kudyidzana ne Nharaunda",
    "Kuchengeteka ne Privacy": "Kuchengeteka ne Privacy",
    "Clips" : "Clips",
    "Clips, Notes ne X-Ray": "Clips, Notes ne X-Ray",
    "Library ne Offline": "Raibhurari ne Pasina indaneti",
    "KuroShorts" : "KuroShorts",
    "Subscriptions ne Feed": "Subscriptions ne Feed",
    "Time Management ne Wellbeing": "Nguva Management ne Wellbeing",
    "Kutanga ne Navigation": "Kutanga ne Navigation",
    "Study Mode": "Kudzidza Modhi",
    "Study Mode, Series ne Circles": "Kudzidza Modhi, Nhevedzano ne Circles",
    "KuroCoin Yangu ne Monetization": "KuroCoin Yangu ne Monetization",
    "Zviziviso ne Digest": "Zviziviso ne Digest",
    "Kutamba kwe Vhidhiyo": "Kutamba kwe Vhidhiyo",
    "Kutsvaga ne Personalization": "Kutsvaga ne Personalization",
    "Creator Studio": "Mugadziri Studio",
  },
  seedUsers: {
    adminBio: "Mutungamiriri isu Ye pamutemo KuroTube Puratifomu. Anotarisira kuchengeteka ne kugadzikana kwenharaunda.",
    creatorBio: "Chiteshi ye Ye pamutemo KuroTube Mugadziri. Inoburitsa zvinyorwa zvemhando yepamusoro Mugovera wega wega!",
    modBio: "Mutariri wenharaunda ye KuroTube.",
    viewerBio: "Fani ye anime akasimba ne muoni akavimbika isu KuroTube.",
  },
  demoSeed: {
    deletingProgress: "Kubvisa magwaro e demo mu {collection}...",
    deletingMediaProgress: "Kuchenesa mafaira e midhiya mu Kuchengetera /kuratidza/...",
    deletingDone: "Zvapera! Wabvisa magwaro {deletedDocs} ne mafaira {deletedFiles} /demo/.",
    chapterIntro: "Kuvhura ne Intro",
    chapterMain: "Chiitiko Chikuru",
    chapterOutro: "Pfupiso ne Outro",
    danmakuSmooth: "Tepfyenura ye Yemuno {quality} • {fps} Fps yakapfava chaizvo!",
    danmakuSync: "Inzwi ne zvinoonekwa zvakanyatsoenderana!",
    pinnedComment: "Tepfyenura ye Ye pamutemo vhura-ine rezenisi {quality} ({fps} Fps) — inotamba zvakanaka ipapo ipapo!",
    demoGenerationAborted: "Kugadzirwa kwe demo data kwakadzimwa.",
    preparingUsers: "Kugadzirira kuratidza muoni akaundi {index}/{total}: {name}",
    preparingChannels: "Kugadzirira kuratidza chiteshi {index}/{total}: {name}",
    preparingVideos: "Kugadzirira vhidhiyo {index}/{total}: {title}...",
    preparingShorts: "Kugadzirira Pfupi {index}/{total}: {title}...",
    preparingBanners: "Kugadzirira mabanners anoratidzwa ne kuratidza rondedzero...",
    fillDone: "Zvapera! Mavhidhiyo {videos} 16:9 yakavhurika ne Mapfupi {shorts} agadzirira kuona.",
    playlistTitle: "Kodzero-Yemahara Vhidhiyo Muunganidzwa: 4K 60fps, 240fps & Mifananidzo inofamba",
    playlistDesc: "Rondedzero yakasarudzwa yemafirimu e yakavhurika Blender 4K, 240 Fps kufamba benchmarks, CC-Ne MVs, ne kuongorora zvisikwa.",
    banners: {
      b1Title: "Hombe Buck Bunny 4K 60fps — CC-Ne Vhura Firimu",
      b1Subtitle: "Ona Blender Nheyo 3D mifananidzo inofamba mu Yepamusoro HD 4K 60 Fps kana 360p inochengetedza data.",
      b2Title: "Mumhanzi Nzvimbo: Hyperbubble Synth MV & CC-Ne Performances",
      b2Subtitle: "Nakidzwa nemavhidhiyo e mumhanzi e ye pamutemo Creative Commons analog synthesizer ane inzwi yakachena.",
      b3Title: "240 Fps Kufamba Lab & 4K World Scenery",
      b3Subtitle: "Edza mutambi ne yemuno 240 Fps kutepfenyura, 4K 50 Fps fractals, ne Izere HD Aurora Borealis.",
    },
  },
  demoVtt: {
    welcome: "Tikugashirei kuKuroTube: {title}",
    opening: "Kutevedzana kwekuvhura kune framing yakachena ye zvinoonekwa ne inzwi yakadzikama.",
    mainScene: "Kuratidza chiitiko chikuru chakanyatsoenderana nekutamba.",
    motionClarity: "Cherechedza kujeka kwekufamba, ruvara kuongorora, ne shanduko yakapfava ye chiitiko.",
    adaptivePlayback: "Kutamba kwe adaptive kunochengeta subtitles dzakanyatsoenderana ne timestamp yega yega.",
    switchTracks: "Chinja pakati pe Kuratidza nzira kana AI translations chero nguva kubva mu zvinyorwa pasi menyu.",
    closing: "Kusvika kuchikamu chekuvhara ne pfupiso dzinonyanya kukosha.",
    thanks: "Ndatenda nekuona {title} paKuroTube.",
  },
  stage11Seed: {
    serAzureSynopsis: "Rwendo rwemuongorori wegungwa isu cyberpunk kuburikidza nematongo eshongwe dzakanyura kunotora zvidimbu zvakarasika zvendangariro yenyika.",
    serSakuraSynopsis: "Anime nhevedzano yemumhanzi nezve duo yevagadziri ve electronic synth vanosanganisa nziyo dzechinyakare ne beats dzemazuva ano.",
    ssnAzure1Synopsis: "Kutanga kwekudzika munzvimbo yekutanga ye abyssal.",
    ssnAzure2Synopsis: "Kutarisana pa core yeshongwe pa kudzika kwe 8,000 meters.",
    epAz101Title: "Gate ye re Bhuruu Gungwa",
    epAz101Synopsis: "Kuro anovhura shongwe yekutanga yegungwa uye anowana chiratidzo chezwi chisinganzwisisike.",
    epAz102Title: "Echoes mu re Glass Corridor",
    epAz102Synopsis: "Kusangana kwekutanga nemuchengeti isu corridor iri pasi pemvura.",
    epAz201Title: "Awakening ye re Neon Reactor",
    epAz201Synopsis: "Kupinda mumwaka wechipiri ne sisitimu itsva ye kufamba ne matambudziko maviri.",
    epSk101Title: "Yekutanga Chinyorwa mu Shibuya",
    epSk101Synopsis: "Kutamba kwekutanga pa rooftop stage panguva yekuvira kwezuva.",
    relAzEp3Title: "Symphony ye re Deep Yazvino",
    relSkEp2Title: "Spring Husiku Resonance",
    relAzEp4Title: "Chiedza pa re Trench's Pera",
    reqJaNote: "Subtitles dzakazara dze Japanese dzinodiwa ne nguva ye opening dialogue.",
    reqIdNote: "Indonesian voiceover dubbing yekurondedzera lore ye chikamu 2.",
    ievDecisionTitle: "Azure Tower Crossroads",
    ievDecisionPrompt: "Sarudza nzira yekunyura ye chiitiko chinotevera:",
    ievChoiceCorridor: "Pinda mu Glass Corridor (0:14)",
    ievChoiceReactor: "Nyura mu Neon Reactor (0:02)",
    ievQuizTitle: "Ocean Lore Quiz",
    ievQuizPrompt: "Ndechipi chinonyanya kupa simba mukati ini Deep Azure Tower?",
    ievQuizExplanation: "Bhuruu Resonance Pakati inochengetedza kugadzikana kwekumanikidzwa kwegungwa rakadzika.",
    ievQuizChoiceA: "Bhuruu Resonance Pakati",
    ievQuizChoiceB: "Tsvuku Volcanic Kristaro",
    ievQuizChoiceC: "South Cloud Turbine",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "Shure re zviitiko ye Chikamu 02 \"Starlight Journey\": sunset denga coloring ne neon glow chiedza na izvozvi entered yekupedzisira compositing. Tenda imi zvese ye yako patience!",
      createdAt: "2h dzapfuura",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Mifananidzo inofamba",
          text: "Re chiedza gradients tarisa saka alive! Haigoni mirira ye re kuburitsa.",
          time: "1h dzapfuura",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "Cha koko iva a shure-re-zviitiko kutsanangura kubva re compositing timu zvakare?",
          time: "42m dzapfuura",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "Batsira isu sarudza re pera-ye-mwedzi yakakosha pa KuroTube! Re winning sarudzo cha go zvakananga mu production ne re studio timu inotevera vhiki.",
      createdAt: "1d dzapfuura",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — Acoustic Remix MV", votes: 540 },
        { id: "opt2", label: "Mibvunzo neMhinduro Dzirarama NeChikwata cheMifananidzo Inofamba", votes: 315 },
        { id: "opt3", label: "3D Character Rigging Breakdown", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "Voted ye Ye gitare Sanganisa patsva MV! Na yaive ne re yepakutanga pa dzokorora.",
          time: "18h dzapfuura",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "Re kumashure zvibodzwa ne kuvhura dingindira chengeta ye \"Neo Tokyo Dream\" ndi izvozvi iripo mu nyanzvi inzwi mhando zvakananga mukati re chiteshi rondedzero.",
      createdAt: "4d dzapfuura",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "Re bass mastering ne yakapoteredza pads inzwi kristaro yakachena pa mahedhifoni.",
          time: "3d dzapfuura",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "Passed 1,000 vatevedzeri pamwe chete ne re nharaunda! Yese komendi, piece ye mhinduro, ne ratidza ye tsigiro fuels yedu commitment ku independent mifananidzo inofamba mhando.",
      createdAt: "1w dzapfuura",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "Congrats pa re milestone! Chengeta kugadzira ye re mifananidzo inofamba nharaunda.",
          time: "5d dzapfuura",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "Isu ndi preparing itsva yakawanda-mutauro zvinyorwa pasi tsigiro ye yedu yekare chikamu chengeta. Donhedza chero mutauro requests kana glossary fixes imi da added pasi.",
      createdAt: "2w dzapfuura",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "Mbiri-mutsara Indonesian ne Japanese subtitles aingada iva yepamusoro helpful ye kudzidza!",
          time: "1w dzapfuura",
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
      "Anogona",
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
      "Ehehehe~ iyo tickles! (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro loves imi! ♡ ( ˶ˆᗜˆ˵ ) ♡",
      "Tenda imi ye petting ini! ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "Anofara! (≧▽≦)♡",
      sad: "Anosuruvara... (╥﹏╥)",
      scared: "Spooked! (⊙д⊙)",
      angry: "Feisty! (ง •̀_•́)ง",
      jealous: "Jealous! (¬_¬')",
      love: "Izere ye love! ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Yepamusoro hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Yakanaka kwazvo! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: chbVideos,
  legal: chbLegal,
  zones: chbZones,
  settingsSchema: chbSettingsSchema,
  helpTopics: chbHelpTopics,
  catalogs: chbCatalogs,
  services: chbServices,
  analytics: chbAnalytics,
  ui: chbUi,
} as const;

export const chbDynamic: Record<string, string> = {
  welcomeUser: "Mauya, {username}",
  videosAvailable: "{count} mavhidhiyo aripo",
  downloadedFile: "Yadhaunirodhwa {fileName}",
  externalLinkWarning: "Uri kubva pa{brand} uchienda kune imwe saiti. Ita shuwa kuti unovimba nenzvimbo ino usati waisa ruzivo rwako kana mapassword.",
  channelNoVideosInCategory: "Hapana mavhidhiyo akawanikwa mu \"{category}\".",
  memoriesWatchedYearsAgoOne: "{channelName} • Wakatarisa makore {yearsAgo} apfuura",
  memoriesWatchedYearsAgoOther: "{channelName} • Wakatarisa makore {yearsAgo} apfuura",
  memoriesYearsAgoGroupOne: "{yearsAgo} Gore Rapfuura ({year})",
  memoriesYearsAgoGroupOther: "{yearsAgo} Makore Apfuura ({year})",
  memoriesYearsAgoHeaderOne: "{yearsAgo} Gore Rapfuura • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} Makore Apfuura • {year}",
  memoriesItemCountOne: "{count} ndangariro",
  memoriesItemCountOther: "{count} ndangariro",
  wantTo: "Unoda {resolvedAction}?",
  stepOf3AccountPersonalization: "Nhanho {step} pa3: Kugadzirisa Akaundi",
  copiedToClipboard: "{label} yakopwa kuclipboard",
  views: "{formattedViews} maonero",
  followers: "{formattedSubs} vateveri",
  posts: "{channelTitle} Zvinyorwa",
  postsBy: "Zvinyorwa na {channelTitle}",
  voted: "Wavhota: {label}",
  inviteCodeCopied: "Kodhi yekukoka {inviteCode} yakopwa!",
  approved: "{displayName} yabvumirwa.",
  roleChangedTo: "Basa rashandurwa ku {nextRole}.",
  feedUrlCopied: "{format} feed Kero yakopwa",
  xmlFileDownloaded: "{format} faira reXML radhaunirodhwa",
  subscribeRssOrAtomFor: "Tevedzera RSS kana Atom ye {targetTitle}",
  rssAtomFeed: "RSS neAtom Feed {targetTitle}",
  totalPublicItems: "Zvinhu zvese zveruzhinji: {totalItems}",
  xmlPreview: "Kuona XML ({format})",
  downloadXml: "Dhaunirodha .{format}.xml",
  opmlImportFollowedDuplicateFailed: "Kupinza Opml: +{subscribedCount} yatevedzwa, {duplicateCount} yakapetwa, {failedCount} yakundikana",
  xxeAntiSsrfValidationActiveMax: "Kuongorora XXE neanti-SSRF kuriko • Huwandu {value1} outlines pakupinza",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} outlines ekuwedzera akapfuura muganhu {maxLimit} uye akasvetwa.",
  confirmImportChannels: "Simbisa Kupinza ({readyCount} Migero)",
  importResultSucceededDuplicateFailed: "Mhedzisiro Yekupinza: {subscribedCount} yabudirira • {duplicateCount} yakapetwa • {failedCount} yakundikana",
  retryFailedItems: "Edza Zvakare {retryableFailedItemsCount} Zvinhu Zvakundikana",
  guides: "{helpTopicsCount} Madhairekitori",
  searchFromHelpGuidesEG: "Tsvaga kubva mumadhairekitori {helpTopicsCount} ekubatsira (semuenzaniso 4K, subtitle, akaundi, dhaunirodha)...",
  tryChangingYourSearchKeywordOr: "Edza kushandura izwi rako rekutsvaga kana sarudza chimwe chikamu kubva mumisoro {helpTopicsCount} iripo.",
  showAll: "Ratidza Zvese ({helpTopicsCount})",
  steps: "{stepsCount} nhanho",
  loadMoreRemaining: "Rodha Zvimwe ({visibleCount} zvakasara)",
  kidsProfileCreated: "Mbiri yevana \"{kidsName}\" yagadzirwa!",
  uploading: "Kuri kuisa {bannerProgress}%",
  links: "{linksCount} malinki",
  swappedWith: "Yachinjana \"{keyName}\" ne \"{conflictLabel}\".",
  shortcutUpdatedTo: "Nzira pfupi yagadziridzwa ku \"{keyName}\" ",
  lowContrast1451: "Kusiyana kwakaderera ({contrast}:1 < 4.5:1 WCAG AA).",
  securityScore100: "Chibodzwa Chekuchengetedza: {score}/100",
  activeSessions: "Zvikamu Zviri Kushanda ({sessionsCount})",
  youCanChangeYourNicknameAgain: "Unogona kushandura zita rako remadunhurirwa zvakare mumazuva {cooldownDaysLeft}.",
  cooldownNoteD: "Cherechedzo yekumirira: {cooldownDaysLeft}d",
  saveDateOfBirthAs: "Chengetedza zuva rekuzvarwa se \"{value1}\"?",
  avgMinDaily: "Avhareji {avgMinutes} maminitsi pazuva",
  everyMin: "Maminitsi {breakIntervalMinutes} ega ega",
  getAllYourNotificationsAsA: "Wana zviziviso zvako zvese sedhayijesti yezuva nezuva na {value1}. Tinya kuti ugadzirise nguva yekutumira.",
  silenceNotificationsDuringTapToCustomize: "Nyararidza zviziviso panguva {value1} – {value2}. Tinya kuti ugadzirise nguva.",
  currentBrowserPermission: "Mvumo Yazvino Yebrowser: {notifPerm}",
  browserNotificationPermission: "Mvumo yezviziviso yebrowser: {res}",
  cleared: "Yabviswa {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "Izvi zvinobvisa zvigunwe zvenguva pfupi, kuchengetera kwenguva yekutsvaga, uye macache ekumhanya (~{value1}). Madhaunirodha ako akachengetwa pasina indaneti uye kupinda muakaundi zvinoramba zviripo.",
  effectiveCapP: "Muganhu unoshanda: {effectiveRes}p",
  removeDownloadedVideoSFromThis: "Bvisa {count} vhidhiyo dzakadhawunirodhwa ({value2}) kubva pachishandiso ichi? Mabookmark epaindaneti nemazita ekutamba zvinoramba zviripo.",
  feedbackReceivedRefThankYouFor: "Mhinduro yagamuchirwa (Ref: {feedbackSubmittedRef}). Ndatenda nekubatsira kuvandudza KuroTube!",
  updated: "Yagadziridzwa {name}",
  muted: "{authorName} yanyaradzwa.",
  blocked: "{authorName} yavharwa.",
  postIn: "Tumira mu {circleName}",
  imageAttachments9: "Mifananidzo Yakabatanidzwa ({totalImages}/9)",
  pollOptions5: "Sarudzo dzePoll ({pollOptionsCount}/5)",
  option: "Sarudzo {value1}",
  attachScene: "Batanidza chiitiko {value1}",
  scene: "Chiitiko {value1}",
  startAt: "Tanga pa {formattedTs}",
  experimentStatusUpdated: "Mamiriro ekuedza agadziridzwa ({action}).",
  passedWithNoCriticalIssuesWarning: "Yapfuura pasina matambudziko akakomba ({warning} yambiro)",
  aspectResolutionContrastHeuristicsOverlapCps: "Mitemo yeaspect/kujeka/kusiyana + kupindirana ne muganhu {subtitleMaxCpsWarn} CPS",
  contributionApprovedAddedAsAnOfficial: "Mupiro \"{label}\" wabvumirwa uye wawedzerwa setrack yepamutemo! (+50 Exp ye {contributorName})",
  xRayCardApprovedPublished: "Kadhi reX-Mwaranzi \"{title}\" rabvumirwa uye rabuditswa.",
  editDetails: "Gadzirisa zvinyorwa {title}",
  play: "Tamba {title}",
  searchLanguagesEnglishIndonesian: "Tsvaga mitauro {WORLD_LANGUAGESCount}+ (Chirungu, Indonesian, 日本語, العربية...)",
  close: "Vhara {title}",
  videos: "{value1} mavhidhiyo",
  originalVideoLanguageLanguages: "Mutauro Wekutanga weVhidhiyo ({WORLD_LANGUAGESCount}+ Mitauro)",
  lyrics: "Mazwi ({value1})",
  dubbing: "{value1} Dubbing",
  version: "{value1} Shanduro",
  supports1UpToGlobalLanguages: "Inotsigira >1 kusvika kumitauro {WORLD_LANGUAGESCount}+ yepasi rose",
  lyrics_2: "Mazwi ({lyricsCount})",
  languages: "{WORLD_LANGUAGESCount}+ mitauro",
  captionValidationCuesMaxChSec: "Kuongorora Caption: {cuesCount} cues • Huwandu {maxCps} ch/sec",
  orAutoGenerateAiSubtitlesIn: "Kana gadzira otomatiki maAI Subtitles mune chero mitauro {WORLD_LANGUAGESCount}+:",
  generateAiSubtitles: "Gadzira maAI Subtitles ({value1})",
  lines: "{linesCount} mitsetse",
  previewS: "Ona pachinei pa {value1}s",
  tipUploadRepeatedlyToAddUp: "Zano: Isa kakawanda kuti uwedzere kusvika kumitauro {WORLD_LANGUAGESCount}+, kana sarudza mafaira akawanda panguva imwe (suffixes se ",
  tipAddVideoVersionsInUp: "Zano: Wedzera shanduro dzevhidhiyo mumitauro inosvika {WORLD_LANGUAGESCount}+ kana isa mafaira akawanda panguva imwe.",
  attachedTracks: "Matrack Akabatanidzwa ({tracksCount})",
  deleteTrack: "Bvisa tevera {label}",
  uploadThumbnailsForUpToViewer: "Isa zvigunwe zvemitauro inosvika {WORLD_LANGUAGESCount}+ yevatariri (Zvingasarudzwa)",
  uploadYourOwnCustomThumbnailImages: "Isa mifananidzo yako yezvigunwe pamutauro (kusvika kumitauro {WORLD_LANGUAGESCount}+ yepasi rose). Zvigunwe mufeed nemutambi zvinongoenderana nemutauro weapp kana chishandiso chemutariri.",
  addLanguageThumbnailAttached: "Wedzera Chigunwe Chemutauro ({entriesCount} chakabatanidzwa)",
  replaceThumbnailImage: "Tsiva Mufananidzo weChigunwe ({selectedLang})",
  thumbnailTranslations: "Shanduro dzeZvigunwe ({entriesCount})",
  replaceImage: "Tsiva mufananidzo {langCode}",
  deleteThumbnailTranslation: "Bvisa shanduro yechigunwe {langCode}",
  noActiveWebhookIsSubscribedTo: "Hapana webhook inoshanda yakanyoreswa ku {eventType}.",
  webhookSDelivered: "{delivered} webhook dzatumirwa.",
  uploading_2: "Kuri kuisa {value1}%...",
  isLiveNow: "{hostName} ari rarama izvozvi!",
  visibilityUpdatedForVideos: "Kuonekwa kwagadziridzwa kumavhidhiyo {selectedIdsCount}",
  zoneUpdatedForVideos: "Zone yagadziridzwa kumavhidhiyo {selectedIdsCount}",
  videosDeleted: "{selectedIdsCount} mavhidhiyo abviswa",
  select: "Sarudza {title}",
  deleteText: "Bvisa {title}",
  commentsOnYourVideos: "Mhinduro paMavhidhiyo Ako ({commentsCount})",
  danmakuOnYourVideos: "Danmaku paMavhidhiyo Ako ({danmakuListCount})",
  yourPlaylists: "Mazita Ako Ekutamba ({playlistsCount})",
  deletePlaylist: "Bvisa runyorwa rwekutamba {title}",
  communityPosts: "Zvinyorwa zveNharaunda ({postsCount})",
  seriesCreated: "Nhevedzano \"{title}\" yagadzirwa!",
  seasonAdded: "Mwaka {nextNum} wawedzerwa!",
  seasonTitle: "Zita remwaka {value1}",
  remixFrom: "Sanganisa patsva kubva ku {value1}{title}{value3}",
  audioSpeedX: "Inzwi: {selectedAudioTitle} ({artist}) • Kumhanya {speedMultiplier}x",
  remixOf: "Sanganisa patsva ye {title}",
  shortsDurationSeconds15To180: "Nguva yeShorts {durationLimitSec} masekonzi (15 kusvika 180 masekonzi)",
  uploadIsReadyToEditDetails: "Kuiswa \"{title}\" kwagadzirira kugadzirisa zvinyorwa",
  uploadSPausedTapResumeTo: "{interruptedCount} kuiswa kwambomiswa. Tinya Tangazve kuti uenderere mberi nemachunks akachengetwa.",
  languageThumbnailReadyToSave: "Chigunwe chemutauro ({langCode}) chagadzirira kuchengetwa",
  languageThumbnailsReadyToSave: "{addedCount} zvigunwe zvemitauro zvagadzirira kuchengetwa",
  thumbnailTranslationRemoved: "Shanduro yechigunwe ({langCode}) yabviswa",
  playlistCreated: "Rwendo rwekutamba \"{title}\" rwegadzirwa",
  trackAdded: "{type} tevera \"{label}\" yawedzerwa",
  lyricsTrackSaved: "Tevera yemazwi \"{label}\" yachengetwa!",
  audioDescription: "Tsananguro yeAudio {langDisplay}",
  signLanguage: "Mutauro weMasaini {langDisplay}",
  multiLanguageTracksAdded: "{createdListCount} matrack emitauro yakawanda {type} awedzerwa",
  aiSubtitlesGenerated: "MaAI subtitles ({label}) agadzirwa",
  more: "{value1} (+{value2} zvimwe)",
  tags: "Matagi ({parsedTagCount})",
  mentioning: "Kutaura {value1}",
  sponsoredBy: "Yakatsigirwa na {paidPromotionBrand}",
  multiLanguage: "Mitauro yakawanda ({WORLD_LANGUAGESCount}+)",
  subtitles: "{subtitleTracksListCount} subtitles ({value2})",
  tracks: "{audioTracksListCount} matrack ({value2})",
  videos_2: "{videoTracksListCount} mavhidhiyo ({value2})",
  languages_2: "{localizedLangCodesCount} mitauro ({value2})",
  chapters: "{chaptersCount} zvitsauko • {title}",
  cardsEndScreens: "{videoCardsCount} makadhi • {endScreensCount} zviratidzo zvekupedzisira",
  criticalIssuesBlockingPublish: "{criticalCount} matambudziko akakomba ari kuvhara kuburitsa",
  warnings: "{warningCount} yambiro {value2}",
  cardPublishedToXRay: "Kadhi \"{title}\" rabuditswa kuX-Mwaranzi!",
  endSecondsMaxS: "Kupera (masekonzi, huwandu {value1}s)",
  activeChapters: "Zvitsauko Zviri Kushanda ({mergedChaptersCount})",
  communitySuggestions: "Mazano eNharaunda ({pendingOrOtherCount})",
  playlistCreatedVideoSaved: "Rwendo rwekutamba \"{title}\" rwegadzirwa uye vhidhiyo yachengetwa!",
  scanWithAPhoneCameraTo: "Skena nekamera yefoni kuti uvhure vhidhiyo zvakananga{value1}.",
  sendReaction: "Tumira {label} maitiro",
  capacityParticipantsMinToTalk: "Kugona {previewCount}/{VOICE_ROOM_MAX_PEERS} vatori (vashoma {VOICE_ROOM_MIN_PEERS} kuti vataure)",
  microphone: "Maikorofoni {value1}",
  waitingForOtherParticipantsToJoin: "Kumirira vamwe vatori kuti vapinde (vashoma {VOICE_ROOM_MIN_PEERS} vatori kuti kufona kushande).",
  doneDemoVideosShortsCreated: "Zvaitwa! {createdVideos} mavhidhiyo edemo ne {createdShorts} maShorts agadzirwa.",
  demoDocsFilesDeleted: "{deletedDocs} magwaro edemo ne {deletedFiles} mafaira abviswa.",
  feedbackStatusUpdatedTo: "Mamiriro emhinduro agadziridzwa ku \"{nextStatus}\".",
  videoPublished: "Vhidhiyo \"{title}\" yebuditswa!",
  olderDemoVideosDetectedPress: "{demoStatus} mavhidhiyo ekare edemo awanikwa. Dzvanya ",
  filterShopItems: "Sefa zvinhu {gShopItemsCount} zvechitoro...",
  unfollowed: "Warega kutevedzera {channelTitleText}",
  following: "Uri kutevedzera {channelTitleText}",
  playing: "Kuri kutamba: {title}",
  playingShort: "Kuri kutamba Pfupi: {title}",
  videoDownloadedPToOfflineLibrary: "Vhidhiyo yadhaunirodhwa ({effectivePx}p) kuraibhurari yeOffline!",
  membersOwner: "{membersCount} nhengo • #{topicTag} • Muridzi: {ownerName}",
  shareAPostIn: "Govera chinyorwa mu {name}...",
  writeAMessageSlowModeS: "Nyora meseji (zvishoma modhi {slowModeSec}s)...",
  roomCreated: "Kamuri #{name} yagadzirwa!",
  circleCreated: "Denderedzwa \"{name}\" rwegadzirwa!",
  membersPosts: "{membersCount} nhengo • {postsCount} zvinyorwa • #{topicTag}",
  likeClip: "Farira clip {title}",
  shareClip: "Govera clip {title}",
  deleteClip: "Bvisa clip {title}",
  removedFromOfflineStorage: "\"{title}\" yabviswa pakuchengetwa pasina indaneti",
  playingAllOfflineVideosVideos: "Kuri kutamba mavhidhiyo ese epasina indaneti ({filteredVideosCount} mavhidhiyo)",
  offlineSuggestionsMatchingYourQualityPreference: "Mazano epasina indaneti anoenderana nezvaunoda zvemhando ({effectiveDownloadPx}p)",
  allOfflineVideosWillBeRemoved: "Mavhidhiyo ese {videosCount} epasina indaneti ({totalUsedFormatted}) achabviswa pakuchengetwa kwemuno pachishandiso ichi.",
  noTopicsMatchedTryAnotherKeyword: "Hapana misoro yakaenderana ne \"{searchQuery}\". Edza rimwe izwi, tarisa madhairekitori ese, kana shandisa fomu yekubata pazasi.",
  browseAllTopics: "Tarisa Misoro Yese ({helpTopicsCount})",
  browseAllKurotubeHelpGuides: "Tarisa Madhairekitori Ese {helpTopicsCount} eKubatsira eKuroTube",
  exploreFullscreenDirectoryWithCategoryFilters: "Ongorora dhairekitori rakazara nechidzitiro rine mafirita {helpCategoriesCount} ezvikamu uye kutsvaga nekukurumidza",
  reportSavedRefThankYou: "Ripoti yachengetwa (Ref: {submittedTicketRef}). Ndatenda!",
  guideSteps: "{stepsCount} nhanho dzedhairekitori",
  step: "Nhanho {step}: {title}",
  relatedTopicsIn: "Misoro Yakabatana mu {value1}",
  noNonDemoActivityHistoryYet: "Hapana nhoroondo yezviitiko zvisiri zvedemo parizvino mu {year}. Tarisa mavhidhiyo ekutanga akaiswa, gadzira maclip, kana chengetedza manotsi kuti uzadze KuroWrapped yako otomatiki.",
  versionUpdated: "Shanduro {value1} · Yagadziridzwa {value2}",
  memoriesFromPastYearS: "{totalItems} ndangariro kubva kumakore {groupsCount} apfuura",
  noMemoriesForYet: "Hapana ndangariro dze {monthDayLabel} parizvino",
  noMemoriesInThisCategoryFor: "Hapana ndangariro muchikamu chino che {monthDayLabel}.",
  memoryCardPreview: "Kuona Kadhi reNdangariro {year}",
  blocked_2: "{name} yavharwa.",
  notificationsFromMuted: "Zviziviso kubva kuna \"{author}\" zvanyaradzwa",
  channelRuleForUpdated: "Mutemo wechiteshi isu {author} wagadziridzwa.",
  noNotificationsFoundFor: "Hapana zviziviso zvakawanikwa zve \"{searchKeyword}\".",
  muteNotifications: "Nyararidza zviziviso zve {author}",
  hiddenVideos: "Mavhidhiyo Akavanzwa ({vaultVideoIdsCount})",
  hiddenPlaylists: "Mazita Ekutamba Akavanzwa ({vaultPlaylistIdsCount})",
  backTo: "Dzokera ku {backLabel}",
  duetFrom: "Duet kubva kuna {originalChannelName}",
  comments: "Mhinduro ({commentsCount})",
  maximumSourceResolution: "Muganhu wepamusoro wekugadzirisa kwesource ({sourceWidth}×{sourceHeight})",
  selectVideoFor: "Sarudza vhidhiyo ye {label}",
  pause: "Misa {label}",
  unmute: "Bvisa kunyarara {label}",
  speed: "Kumhanya {label}",
  mascotAnimation: "Mifananidzo inofamba yeMascot {value1}",
  expressionSelected: "Chitarisiko chasarudzwa: {expr}",
  postsDiscussingThisTopic: "{postsCount} zvinyorwa zviri kukurukura musoro uyu",
  noPostsYetFor: "Hapana zvinyorwa parizvino zve #{cleanTag}",
  beTheFirstToStartA: "Iva wekutanga kutanga hurukuro ne #{cleanTag}.",
  limitM: "Muganhu {dailyLimitMinutes}m",
  dailyLimitOfMinutesReachedToday: "Muganhu wezuva nezuva wemaminitsi {dailyLimitMinutes} wasvikwa nhasi. Funga kutora zororo pfupi.",
  gentleReminderAfterExceedingDailyDuration: "Chiyeuchidzo chinyoro mushure mekupfuura nguva yezuva nezuva ({dailyLimitMinutes} min)",
  kuroBreakReminderMin: "Chiyeuchidzo cheKuro Break ({breakIntervalMinutes} min)",
  switchedTo: "Wachinjira ku @{username} ({role})",
  role: "Basa @{username} -> {newRole}",
  deleteDocument: "Bvisa gwaro {path}?",
  collectionIsEmpty: "Muunganidzwa \"{activeCollection}\" hauna chinhu.",
  inbox: "Inbox ({emailsCount})",
  invalidTimestampOnLine: "Timestamp isiriyo pamutsetse \"{line}\".",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} mitsetse inopfuura muganhu wekumhanya kwekuverenga isu {maxCpsThreshold} chars/sec (huwandu {maxCps} chars/sec).",
  aRequestForThisVideoAlready: "Chikumbiro che {type} ({cleanLang}) chevhidhiyo iyi chatovepo pabhodhi.",
  thisRequestIsCurrentlyBeingWorked: "Chikumbiro ichi chiri kushandirwa na {value1} parizvino.",
  requestTimedOutAfterMs: "Chikumbiro chapera nguva mushure ini {timeoutMs}ms",
  attemptLimitReachedDeliveryMovedTo: "Muganhu wekuedza ({maxAttempts}/{maxAttempts2}) wasvikwa — kutumira kwaendeswa kuDead Tsamba mamiriro.",
  requiresAtLeastLevelToUnlock: "Inoda zvishoma Danho {minLevel} kuti uvhure chinhu ichi.",
  accountTemporarilyLockedDueToToo: "Akaundi yakavharwa kwenguva pfupi nekuda kwekuedza kwakawanda kwakundikana. Ndapota edzai zvakare mushure memaminitsi {remainingMinutes}.",
  tooManyFailedAttemptsAccountLocked: "Kuedza kwakawanda kwakundikana. Akaundi yakavharwa kwemaminitsi {LOCKOUT_MINUTES}.",
  incorrectPasswordRemainingAttempts: "Pasiwedhi isiriyo. Kuedza kwasara: {attempts}",
  usernameIsAlreadyTakenPleaseChoose: "Zita rekushandisa @{username} ratotorwa. Ndapota sarudza rimwe zita rekushandisa.",
  emailIsAlreadyRegisteredPleaseSign: "Imeyili {email} yatonyoreswa. Ndapota pindai kana shandisai imwe imeyili.",
  usernameIsAlreadyTaken: "Zita rekushandisa @{cleanUsername} ratotorwa.",
  securityPolicyAccessDeniedOn: "[Mutemo weKuchengetedza] Kupinda kwarambwa pa {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "Saizi yegwaro ({value1} KB) inopfuura muganhu {maxDocumentSizeKb} KB",
  roleDoesNotHavePermissionFor: "Basa '{currentRole}' harina mvumo yechiito '{action}'",
  totpVerificationTemporarilyLockedMinUse: "Kuongorora TOTP kwakavharwa kwenguva pfupi ({mins} min). Shandisai Passkey kana Kodhi Yekudzorera.",
  kurotubeReleaseScheduleForEpisode: "Chirongwa chekuburitsa cheKuroTube che {seriesTitle} Chikamu {episodeNumber}",
  repostedSPost: "Yatumirwazve chinyorwa cha @{authorName}",
  officialCommunityForFans: "Nharaunda yepamutemo yevateveri va {cleanName}.",
  youAreMutedInThisCircle: "Wanyaradzwa muDenderedzwa rino ({mins} min yasara).",
  messageContainsABlockedWordIn: "Meseji ine izwi rakarambidzwa muDenderedzwa rino ({value1}).",
  slowModeEnabledSWaitS: "Zvishoma modhi yabatidzwa ({slowModeSec}s). Mirira {waitSec}s zvakare.",
  yourAppealWasApproved: "Kukwidza kwako kwabvumirwa ({value1}).",
  yourAccountIsCurrentlySuspendedSubmit: "Akaundi yako yakamiswa parizvino ({value1}). Tumira kukwidza muTab yeKukwidza.",
  pleaseSelectAValidFile: "Ndapoita sarudza faira ririyo re {value1}.",
  invalidTimezone: "Timezone isiriyo: {timezone}",
  uploadedBy: "{cleanTitle} — Yaiswa na {title}.",
  commentExceedsTheLevelCharacterLimit: "Mhinduro inopfuura muganhu wemavara weDanho {realLevel} ({cleanCount}/{maxChars} mavara). Wedzera Danho rako reEXP kuti uwane mhinduro refu.",
  multiPartSeriesParts: "Nhevedzano ine Zvikamu Zvakawanda ({partDocsCount} Zvikamu)",
  endTimeSExceedsVideoDuration: "Nguva yekupera ({value1}s) inopfuura nguva yevhidhiyo ({value2}s).",
  timeRangeOverlapsWithOtherCard: "Nguva inopindirana nemamwe makadhi {overlappingCount} ({value2}).",
  viewAllDetails: "Ona zvese {totalCount} zvinyorwa",
  playingAllVideos: "Kuri kutamba zvese ({displayedVideosCount} mavhidhiyo)",
  videoDownloadedPToOfflineCollection: "Vhidhiyo yadhaunirodhwa ({effectivePx}p) kumuunganidzwa weOffline!",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} maawa",
  mAgo: "{mins}m apfuura",
  hAgo: "{hrs}h apfuura",
  dAgo: "{days}d apfuura",
  wAgo: "{weeks}w apfuura",
  moAgo: "{months}mo apfuura",
  helloEveryoneWelcomeToTheOfficial: "Mhoro mose! Mauya kunzvimbo yepamutemo yenharaunda ye {channelTitle}. Goveranai mazano enyu ezvikamu kana misoro yamunoda pano!",
  seekS: "Tsvaga -/+ {doubleTapSeekSeconds}s",
  unlocked: "{unlockedCount}/{achievementsCount} Zvavhurwa",
  all: "Zvese ({achievementsCount})",
  unlocked_2: "Zvavhurwa ({unlockedCount})",
  unlockedOn: "Yavhurwa pa {unlockedDateText}",
  pinToProfileShowcase3: "Pina kuProfile Showcase ({showcasedIdsCount}/3)",
  day: "ZUVA {day}",
  d: "Z{day}",
  claimDayReward: "Tora Mubairo weZuva {activeDayNumber}",
  lvDanmaku: "Lv.{level} Danmaku!",
  previewColor: "Ona ruvara {hex}",
  missions: "{filteredMissionsCount} Mishoni",
  switchedTo_2: "Wachinjira ku {displayName}!",
  switchedToProfile: "Wachinjira kumbiri: {value1}",
  profilesInThisAccount: "Mbiri MuAkaundi Ino ({displayName})",
  kuroRecommends: "Kuro anokurudzira: \"{title}\"!",
  kuroMood: "Manzwiro aKuro: {next}",
  activeWatchSessionM: "Chikamu chekuona chiri kushanda: {value1}m",
  pet: "Chipfuwo ({petCount})",
  levelExp: "Danho {level} Exp",
  enterPinForToUnlock: "Isa Pin ye {displayName} kuti uvhure",
  sLoopReadyToSave: "{durationSec}s dzokorora ({extension}) yagadzirira kuchengetwa!",
  sMax5s: "{loopDuration}s (huwandu 5s)",
  recordingLoop: "Kuri kurekodha Dzokorora... {value1}%",
  recordSLoop: "Rekodha {loopDuration}s Dzokorora",
  save: "Chengetedza {extension}",
  sClipIsReadyToShare: "{spanSec}s clip ({value2} - {value3}) yagadzirira kugoverwa!",
  imageAttached: "{extBadge} Mufananidzo Wakabatanidzwa",
  revealAll: "Ratidza Zvese ({hiddenSpoilerCount})",
  scheduledTimeCapsules: "Makapuseru Enguva Akarongwa ({timeCapsulesCount})",
  totalReplies: "Mhinduro dzese {totalReplyCount}",
  contributionSubmittedForCreatorReview: "Mupiro isu {trackType} ({language}) watumirwa kuti mugadziri aongorore!",
  votedFor: "Wavhotera \"{title}\" ",
  playReel: "Tamba Reel ({playableClipsCount})",
  clipByLikes: "Clip na {creatorName} • {value2} mafaro",
  step_2: "Nhanho {value1}",
  switchedToInstrumentalTrack: "Wachinjira kutrack yezviridzwa: {label}",
  totalEpisodes: "Zvikamu zvese {episodesCount}",
  bookmarkLabelAt: "Chiratidzo chebookmark pa {value1}",
  selectColor: "Sarudza ruvara {hex}",
  writeMarkdownNoteAtBoldCode: "Nyora chinyorwa cheMarkdown pa {value1}... (**bold**, `kodhi`, - rondedzero)",
  qrCodeFor: "Qr Kodhi ye {title}",
  by: "na {creatorName}",
  showingInfoAt: "Kuri kuratidza ruzivo pa {value1}",
  infoCardsAcrossThisVideo: "{publishedCardsCount} makadhi eruzivo muvhidhiyo ino",
  all_2: "Zvese ({publishedCardsCount})",
  kFollowers: "{value1}K vateveri",
  resume: "Enderera {resumeLabel}",
  watched: "{progressPct}% yatariswa",
  importCompletePlaylistsChannels: "Kupinza kwapera: +{importedPlaylists} mazita ekutamba, +{res} migero",
  playlistCreated_2: "Rwendo rwekutamba \"{clean}\" rwegadzirwa!",
  releases: "{dayItemsCount} Zvakaburitswa • {value2}",
  noScheduledEpisodesFor: "Hapana zvikamu zvakarongwa zve {value1}.",
  frameOwnedBonusCoins: " (Frame yaunayo: +{value1} bonus Mari)",
  dayCheckInCoinsExp: "Zuva {streakDays} Tarisa-Mu! +{rewardCoins} Mari, +{rewardExp} Exp{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "Mishoni yatorwa! +{rewardCoins} Mari ne +{rewardExp} Exp",
  showcaseUpdated3: "Showcase yagadziridzwa ({nextCount}/3)",
  searchResults: "Mhedzisiro dzekutsvaga: \"{query}\" ",
  resultsFoundAcrossTitleDescriptionTags: "{totalCount} mhedzisiro dzawanikwa (muzita, tsananguro, matagi, nezita rechiteshi)",
  rated10: "Wakayera {score}/10!",
  watchEp: "Tarisa Chikamu {episodeNumber}",
  yourCurrentRating10: "Chiyero chako chazvino: {score}/10",
  purchasedWithVirtualCoins: "Yatengwa \"{name}\" neVirtual Mari!",
  activated: "Yabatidzwa \"{itemTitle}\"!{bonusSuffix}",
  collectionItems: "Muunganidzwa: {size} / {all} zvinhu",
  streakShieldXArmed: "Streak Shield: {freezeReserveCount}x Yakagadzirira",
  activeX: "Inoshanda x{consumableQty}",
  armedX: "Yakagadzirira x{consumableQty}",
  buyMoreX: "Tenga Zvimwe ({consumableQty}x)",
  loadMoreRemaining_2: "Rodha Zvimwe ({displayedItemsCount} zvasara)",
  sentStickerX: "Yatumira chinamira \"{selectedLabel}\" ({value2}x)",
  ownedX: "Yaunayo: {itemQty}x",
  active: "Inoshanda ({badgeTag})",
  useX: "Shandisa ({itemQty}x)",
  youVeWatchedMinutesOfShorts: "Watarisa maminitsi {value1} eShorts nhasi (muganhu: {tmSettings} min).",
  mobileDataActiveCappedAtP: "Data yenharembozha inoshanda · Yakaganhurirwa pa {maxResolutionPx}p",
  intervalDEf: "Nguva {value1}d • EF {value2}",
  mViews: "{val}M maonero",
  kViews: "{val}K maonero",
  views_2: "{n} maonero",
  following_2: "Uri kutevedzera {title}!",
  unfollowed_2: "Warega kutevedzera {title}",
  manage: "Gadzirisa {title}",
  dailyLimitOfMinReachedMin: "Muganhu wezuva nezuva wemaminitsi {dailyLimitMinutes} wasvikwa ({todayMinutes} min nhasi). Funga kutora zororo pfupi.",
  playbackPreferencesRememberedFor: "Zvaunoda zvekutamba zvayeukwa zve {channelName}",
  remotePlaybackReadyTapBelowTo: "Kutamba Kuri Kure kwagadzirira ({value1}). Tinya pazasi kuti usarudze chidzitiro.",
  savedOffline: "Yachengetwa pasina indaneti ({fileSizeFormatted})",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} Spoiler Danmaku yakavanzwa • Ratidza",
  fastReadCps: "Kuverenga nekukurumidza • {cueCps} cps",
  skipped: "Yasvetwa {label}",
  resumedFrom: "Yatangazve kubva pa {value1}",
  sleepTimerSetForMin: "Sleep timer yakaiswa kwemaminitsi {val}",
  kuroAudioFxProfileSavedWeb: "Kuro Inzwi FX: {preset} (mbiri yachengetwa; Webhu Inzwi EQ inoshanda pamastream emuno)",
  kuroAudioFx: "Kuro Inzwi FX: {preset}",
  subtitles_2: "Subtitles: {value1}",
  aiSubtitles: "MaAI Subtitles: {code}",
  pathMap: "Mepu yeNzira ({stepsCount})",
  sendDanmuAt: "Tumira danmu pa {value1}...",
  blocked_3: "{authorName} yavharwa",
  muted_2: "{authorName} yanyaradzwa",
  clippedByFromOriginalVideo: "yakachekwa na {creatorName} kubva pavhidhiyo yekutanga",
  following_3: "Uri kutevedzera {title}",
  streamingOverCellularPEnableData: "Kuri kufambisa pamusoro pecellular ({maxResolutionPx}p). Batidza Kuchengetedza Data muMagadzirirwo kuti uchengetedze data renharembozha.",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} meseji dzakachengeterwa kuongororwa nemutungamiriri (S10-01).",
  by_2: "na {contributorName}",
  reportTrack: "Mhan'ara tevera {label}",
  allZones: "MaZone Ese ({ZONESCount})",
  topZone: "Zone Repamusoro re {nameEn}",
  zone: "Zone re {nameEn}",
  seriesInZone: "Nhevedzano muZone re {nameEn}",
  circlesInZone: "Madenderedzwa muZone re {nameEn}",
  twoStepVerificationPassedWelcomeBack: "Kuongorora kwematanho maviri kwapfuura. Mauya zvakare, {displayName}!",
  signedInWithGoogleAs: "Wapinda neGoogle sa {displayName}!",
  welcomeBackToKurotube: "Mauya zvakare kuKuroTube, {displayName}!",
  clipYouMadeFrom: "Clip yawakagadzira kubva ku {videoTitle}",
  favoriteClipFrom: "Clip yaunofarira kubva ku {videoTitle}",
  badgeExp: "Bheji +{rewardExp} Exp",
  totalMemoriesSavedOnKurotube: "Ndangariro dzese {itemsCount} dzakachengetwa paKuroTube",
  invalidIanaTimeZoneValidExample: "IANA timezone isiriyo: \"{nextTz}\". Muenzaniso wakarurama: Asia/Jakarta.",
  from: "{uniqueItemsCount} {noun} kubva kuna {author}",
  noNewUpdatesForDigest: "Hapana zvigadziriso zvitsva zve {value1} digest ({periodKey}).",
  updatesFromChannels: "{entriesCount} zvigadziriso kubva kumigero {size} ({value3}).",
  digestUpdates: "{value1} Digest: {entriesCount} zvigadziriso",
  dHM: "{days}d {hours}h {mins}m",
  hMS: "{hours}h {mins}m {secs}s",
  mS: "{mins}m {secs}s",
  mAgo_2: "{diffMin}m apfuura",
  hAgo_2: "{diffHour}h apfuura",
  dAgo_2: "{diffDay}d apfuura",
  wAgo_2: "{diffWeek}w apfuura",
  moAgo_2: "{diffMonth}mo apfuura",
  yAgo: "{diffYear}y apfuura",
  minsHrs: "{totalMinutes} maminitsi ({totalHours} maawa)",
  daysVideos: "{activeDays} mazuva • {videosCount} mavhidhiyo",
  clipsNotes: "{clipsCreatedCount} maclip • {notesSavedCount} manotsi",
  views_3: "{views} maonero",
  mSubscribers: "{val}M vanyoresi",
  kSubscribers: "{val}K vanyoresi",
  subscribers: "{count} vanyoresi",
  formatNotSupportedMedia: "Fomati \"{name}\" haitsigirwi. Shandisai MP4, WebM, MOV, MKV, kana M4V.",
  fileZeroBytesMedia: "Faira \"{name}\" ini0 bytes kana raora.",
  fileSizeExceedsLimitMedia: "Saizi ye \"{name}\" ({size}) inopfuura muganhu {maxSize} wekuisa.",
  fileAlreadyInQueueMedia: "Faira \"{name}\" ine saizi yakafanana ratova mumutsetse.",
  etaSecondsLeft: "{secs}s yasara",
  etaMinsSecs: "{mins}m {secs}s",
  etaHoursMins: "{hours}h {mins}m",
  studyVocabAlreadyExists: "\"{word}\" ratovepo — manotsi nemamiriro ezvinhu agadziridzwa!",
  studyVocabSaved: "\"{word}\" yachengetwa kuVocabulary neFlashcards!",
};

export const chbPhrases = {
  navigation: {
    msg_1Champion: "#1 Shasha",
    msg_12ZoneCategories: "Zvikamu 12 zveZone",
    adminDashboard: "Dashboard yeAdmin",
    adminPanel: "Pani yeAdmin",
    adminPanelUpload: "Pani yeAdmin neKuisa",
    allCircles: "Madenderedzwa Ese →",
    allSeries: "Nhevedzano Dzese →",
    allZones: "MaZone Ese",
    antiCheatVerifiedRespectsPrivacyOpt: "Yakaongororwa anti-cheat uye inoremekedza magadzirirwo ekubuda pachivande.",
    backFromSearch: "Dzokera kubva pakutsvaga",
    bedtimeMode: "Modhi Yekurara",
    bottomNavigationError: "Kukanganisika kweBottom Navigation",
    channelProfile: "Chiteshi neMbiri",
    closeIncognitoInfo: "Vhara ruzivo rweincognito",
    creatorStudio: "Studio yeMugadziri",
    creatorsLikes: "Vagadziri (Mafaro)",
    creatorsViews: "Vagadziri (Maonero)",
    demoSeederModerationBanners: "Demo Seeder, Kutonga neMabhana",
    drawerMenuError: "Kukanganisika kweDrawer Menyu",
    exitIncognitoMode: "Buda muIncognito Modhi",
    exitedIncognitoMode: "Wabuda muIncognito Modhi",
    explore: "Ongorora",
    explore12CuratedContentCategoriesTop: "Ongorora zvikamu 12 zvakasarudzwa zvemukati nemabhodhi epamusoro.",
    failedToLoadPage: "Kutadza Kurodha Peji",
    gamificationOverlayError: "Kukanganisika kweGamification Overlay",
    guest: "Muenzi",
    guestMode: "Modhi yeMuenzi",
    headerError: "Kukanganisika kweHeader",
    incognito: "Incognito",
    incognitoModeActive: "Yakavanzika Modhi Inoshanda",
    incognitoModeStatus: "Mamiriro eIncognito Modhi",
    introSplashError: "Kukanganisika kweIntro Splash",
    kurotubeAnimeMusicCreativeVideo: "KuroTube — Anime, Mimhanzi neVhidhiyo Yekugadzira",
    kurotubeHome: "Kumba kweKuroTube",
    leaderboard: "Bhodhi reVatungamiri",
    localDataEmailInspector: "Muongorori wedata remuno neemail",
    mainNavigation: "Kufamba Kukuru",
    manageVideosBranding: "Gadzirisa mavhidhiyo nebranding",
    memories: "Ndangariro",
    messages: "Meseji",
    miniplayerError: "Kukanganisika kweMiniplayer",
    monthly: "Pamwedzi",
    mostCommented: "Zvakanyanya Kupindurwa",
    multiAccountKidsProfile: "Maakaundi Akawanda neMbiri yeVana",
    myNotes: "Manotsi Angu",
    navigationDrawer: "Dhirowa reKufamba",
    noVerifiedLeaderboardEntriesForThis: "Hapana zvinyorwa zvakasimbiswa zvebhodhi reVatungamiri zvesefa iyi parizvino.",
    noVideosAvailableToRankIn: "Hapana mavhidhiyo aripo ekuyera muchikamu chino parizvino.",
    noVideosFoundInThisSub: "Hapana mavhidhiyo akawanikwa muchikamu chidiki ichi parizvino.",
    openMessages: "Vhura Meseji",
    openNavigationDrawer: "Vhura Dhirowa reKufamba",
    openNotifications: "Vhura Zviziviso",
    openZone: "Vhura Zone",
    privacySettings: "Magadzirirwo eChakavanzika",
    profile: "Mbiri",
    rankings: "Zviyero",
    releaseSchedule: "Chirongwa Chekuburitsa",
    removeHistory: "Bvisa nhoroondo",
    searchHistory: "Nhoroondo Yekutsvaga",
    searchSuggestions: "Mazano Ekutsvaga",
    skipToMainContent: "Svetuka uende kumukati mukuru",
    subCategories: "zvikamu zvidiki",
    switchText: "Chinja",
    system: "Sisitimu",
    timeManagement: "Kugadzirisa Nguva",
    topVideos: "Mavhidhiyo Epamusoro",
    topZoneSeries: "Nhevedzano Dzakanakisisa dzeZone",
    trackContributions: "Tevedzera Mipiro",
    trackTopScoringVideosAcrossAll: "Tevedzera mavhidhiyo ane zvibodzwa zvepamusoro mumaZone ese 12",
    trendingSearches: "Kutsvaga Kuri Kuitika",
    uploadAiSubtitlesAnalytics: "Isa, maAI subtitles neanalytics",
    userProfileMenu: "Menyu yeMbiri Yemushandisi",
    videosFound: "mavhidhiyo awanikwa",
    viewHub: "Ona Hub",
    viewWeeklyTopRankings: "Ona Zviyero Zvepamusoro zveVhiki",
    viewersExp: "Vatariri (Exp)",
    youHaveSignedOutOfYour: "Wabuda muakaundi yako.",
    yourCollection: "Muunganidzwa Wako",
    zonesRankings: "MaZone neZviyero",
  },
  settings: {
    current: "(Yazvino)",
    msg_2faSessionsPin: "2FA, zvikamu, Pin",
    msg_48DigitPin: "Pin yemanhamba 4–8",
    msg_5BandCustomEqualizerDb: "Equalizer Yakagadzirwa ye5-Band (dB)",
    msg_6DigitCode: "Kodhi yemanhamba 6",
    msg_7Days: "Mazuva 7",
    msg_7DayWatchActivity: "Chiitiko Chekuona cheMazuva 7",
    aboutAiDubbing: "Nezve AI Dubbing",
    aboutAiTranslation: "Nezve AI Translation",
    aboutKurotube: "Nezve KuroTube",
    accentColor: "Ruvara rweAccent",
    accessibility: "Kuwanikwa",
    accessibilityPlayer: "Mutambi wekuwanikwa",
    accountSubProfiles: "Akaundi neMbiri Diki",
    accountWellbeing: "Akaundi neHutano",
    accountDataExported: "Data reakaundi ratumirwa kunze",
    accountSecurity: "Kuchengetedza Akaundi",
    accountSecurityNotification: "Chiziviso chekuchengetedza akaundi",
    accountUnblocked: "Akaundi yavhurwa",
    activeDaysVideos: "MAZUVA ANOSHANDA NEMAVHIDHIYO",
    activeMode: "Modhi inoshanda:",
    activityOnMyChannel: "Chiitiko pachiteshi changu",
    activityOnMyComments: "Chiitiko pamhinduro dzangu",
    add: "Wedzera",
    addAShortBio: "Wedzera nhoroondo pfupi...",
    addBlockedKeyword: "Wedzera izwi rakarambidzwa...",
    addPasskey: "Wedzera Passkey",
    addToVault: "Wedzera kuVault",
    admin: "Mutariri",
    advancedSettings: "Magadzirirwo Epamusoro",
    advancedSettingsHdrFps: "Magadzirirwo Epamusoro (HDR neFPS)",
    after10Seconds: "Mushure memasekonzi 10",
    after30Seconds: "Mushure memasekonzi 30",
    after5Seconds: "Mushure memasekonzi 5",
    afterAddingMessagesContainingBlockedWords: "Mushure mekuwedzera, meseji dzine mazwi akavharwa hadzichagamuchirwi",
    afterEnablingMessagesFromNonFollowers: "Mushure mekubatidza, meseji kubva kune vasiri vateveri dzichapetwa mufolder remeseji dzevasiri vateveri",
    afterEnablingOnlyReceivePrivateMessages: "Mushure mekubatidza, gamuchira chete meseji dzakavanzika, danmu, nemhinduro kubva kuvashandisi vanoteverwa, uye usagamuchire @ kutaura.",
    afterTurningOffTheAppHomepage: "Mushure mekudzima, peji rekutanga reAPP haricharatidzi zviyeuchidzo zvenhamba.",
    aiTranslation: "AI Translation",
    all: "Zvese",
    allBlockedAccountsUnblocked: "Maakaundi ese akavharwa avhurwa",
    allNotes: "Manotsi Ese",
    allOfflineDownloadsDeleted: "Madhaunirodha ese epasina indaneti abviswa.",
    allResolutions: "Zvigadziriso Zvese",
    allVideosAreAlreadyInThe: "Mavhidhiyo ese atova muVault.",
    allowTimelineReactionsAndStickerResponses: "Bvumidza ma reactions enguva nemhinduro dzemasticker pamhinduro dzako",
    alwaysAutoPlay: "Gara uchitamba Otomatiki",
    alwaysShowCaptionsWhenAvailable: "Gara uchiratidza macaption kana aripo",
    alwaysTranslatePosts: "Gara uchishandura zvinyorwa",
    alwaysZoomSoThatVideosFill: "Gara uchikurisa kuti mavhidhiyo azadze chidzitiro muchidzitiro chakazara",
    animeDramaUpdateReminders: "Zviyeuchidzo zvezvigadziriso zveanime/mutambo",
    antiHarassmentInteraction: "Anti-Kushungurudza neKudyidzana",
    appSharingPreferences: "Zvaunoda zveApp neKugovana",
    appLanguage: "Mutauro weApp",
    appLockPin: "Pin yeApp Kiya",
    appLockPinSaved: "Pin yeApp Kiya yachengetwa",
    appearanceThemeStudio: "Chitarisiko neStudio yeDingindira",
    appliesToDoubleTapLeftRight: "Inoshanda kune zviito zvekubaya kaviri kuruboshwe/kurudyi nemiseve yekutsvaga yekhibhodi (masekonzi 5–60).",
    applyForCertification: "Nyorera Certification",
    asc: "Kukwira",
    aspectRatio: "Aspect Ratio",
    attachDiagnosticLogSummary: "Batanidza pfupiso yelog yekuongorora",
    attachScreenshot: "Batanidza Screenshot",
    attachedScreenshotPreview: "Kuona screenshot yakabatanidzwa",
    audioSoundEffects: "Inzwi neSound Mhedzisiro",
    audioDescription: "Tsananguro yeAudio",
    audioMode: "Modhi yeAudio",
    audioQuality: "Mhando yeAudio",
    audioOnlyBandwidthMode: "Modhi yeBandwidth yeAudio Chete",
    auditEntries: "Zvinyorwa zvekuongorora",
    autoHighQualityOnWiFi: "Otomatiki (Mhando yepamusoro paWi-Fi, yakajairika padata renharembozha)",
    autoFpsWatchdogGuard: "Oga Fps Watchdog Chengetedza",
    autoFixContrast: "Gadzirisa Kusiyana Otomatiki",
    autoFullscreenOnVideoPage: "Chidzitiro chakazara otomatiki papeji yevhidhiyo",
    autoFullscreenPlaybackOnVideoPage: "Kutamba muchidzitiro chakazara otomatiki papeji yevhidhiyo",
    autoPlayNext: "Tamba Inotevera Otomatiki",
    autoPlayOnVideoPage: "Tamba Otomatiki papeji yevhidhiyo",
    autoPlaySingleColumnVideosIn: "Tamba otomatiki mavhidhiyo ekoramu imwe mumapeji ane simba/ezviitiko",
    autoPlayUnderMobileData: "Tamba Otomatiki padata renharembozha",
    autoPrepareInstallationPackagesOnWi: "Gadzirira Mapakeji Ekuisa Otomatiki paWi-Fi",
    automaticallyAdjustsSettingsToSaveMobile: "Inogadzirisa magadzirirwo otomatiki kuchengetedza data renharembozha",
    automaticallyOpensAMiniWindowWhen: "Inovhura hwindo diki otomatiki kana uchibva muapp kuti uenderere mberi nekutamba mavhidhiyo/mastream",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "Inoshandura otomatiki mazita emavhidhiyo, tsananguro, nezvinyorwa mumutauro wawasarudza weApp kana ichitsigirwa.",
    autoplayNextVideo: "Tamba vhidhiyo inotevera otomatiki",
    autoplaySettings: "Magadzirirwo eAutoplay",
    availableStorage: "Kuchengetwa kuripo",
    availableStorageUsed: "Kuchengetwa kuripo kwashandiswa",
    avatar: "Mufananidzo wembiri",
    avatarCroppedAndUpdated: "Mufananidzo wembiri yachekwa uye yagadziridzwa",
    avatarRemoved: "Mufananidzo wembiri yabviswa",
    back: "Dzokera",
    backToHelpPolicy: "Dzokera kuRubatsiro neMutemo",
    backToResolution: "Dzokera kugadziriso",
    backToSettings: "Dzokera kumagadzirirwo",
    backToSettings_2: "Dzokera kuMagadzirirwo",
    backgroundPlay: "Kutamba Kumashure",
    backgroundPlayback: "Kutamba Kumashure",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "Modhi Yekurara (Dzima UI neMisa Kutamba yoga)",
    bedtimeScheduleSaved: "Chirongwa chekurara chachengetwa",
    bedtimeSnoozedFor10Minutes: "Kurara kwambomiswa kwemaminitsi 10",
    bilingualSubtitles: "Subtitles dzeMitauro Miviri",
    bio: "Nhoroondo",
    bioSaved: "Nhoroondo yachengetwa",
    blocked: "Yakavharwa",
    blocklist: "Blocklist",
    blueYellowFilter: "Sefa yeBlue/Yero",
    blurEpisodeSpoilersDanmakuPlotLeaks: "Dzima zvinoratidza zvikamu nemadanmaku anoburitsa nyaya otomatiki.",
    breakTimeLimits: "Zororo nemiganhu yenguva",
    breakReminderInterval: "Nguva yechiyeuchidzo chekuzorora",
    breakReminderUpdated: "Chiyeuchidzo chekuzorora chagadziridzwa",
    buildLoyaltyPointsDuringBroadcastsTo: "Vaka mapoinzi ekuvimbika panguva yekutepfenyura kuti ukwire pabhodhi revatsigiri vechiteshi uye uratidze mabheji ematanho. Kudzima izvi kunovanza chinzvimbo chako nemabheji awavhura.",
    bypassesDnd: "Inopfuura DND",
    cacheDownloads: "Kuchengetera kwenguva nemadhaunirodha",
    cancel: "Kanzura",
    canvasIsUnavailable: "Canvas haipo.",
    captionFileContentIsEmpty: "Zviri mufaira recaption hazvina chinhu.",
    captionFontSize: "Saizi yeFont yeCaption",
    capture: "Tora",
    castExternalPlayback: "Kukanda neKutamba Kwekunze",
    castToTvExternalDisplay: "Kukanda kuTV / Chidzitiro Chekunze",
    category: "Chikamu",
    centerOfImage: "Pakati pemufananidzo",
    certificationRequestSubmittedForReview: "Chikumbiro checertification chatumirwa kuti chiongororwe.",
    changePassword: "Chinja Pasiwedhi",
    channel: "Chiteshi",
    channelSettings: "Magadzirirwo echiteshi",
    charging: "Kuri kuchaja",
    chartRange: "Muganhu wechati",
    chatMessages: "Meseji dzekutaura",
    checkForUpdates: "Tarisa Zvigadziriso",
    checkingAppLockStatus: "Kuri kuongorora mamiriro eApp Lock...",
    chooseDemoDubbingEmbeddedAudioTrack: "Sarudza Kuratidza dubbing (tevera yeaudio yakaiswa) kana AI Dubbing (izwi rakashandurwa rarama). Sarudzo dzedubbing hadzimboshanduri magadzirirwo esubtitle.",
    choosePhoto: "Sarudza Mufananidzo",
    clearCache: "Bvisa Kuchengetera kwenguva",
    clearStorageSpace: "Bvisa Nzvimbo Yekuchengeta",
    clip: "Clip",
    clipboardAutoJump: "Clipboard Oga-Svetuka",
    clipsNotes: "MACLIP NEMANOTSI",
    close: "Vhara",
    closeOpenModalOrMenu: "Vhara modal kana menyu yakavhurika",
    collapseUnfollowedUserMessages: "Peta meseji dzevashandisi vasina kuteverwa",
    collectSteadyAccountExpBonusesWhile: "Unganidza mabhonasi eEXP eakaundi akatsiga uchiteerera mastream eKuroTube anoshanda.",
    colorBookmarks: "Mabookmark eRuvara",
    colorFilters: "Masefa eRuvara",
    colorTheme: "Dingindira reRuvara",
    comment: "Mhinduro",
    communityChaptersSkip: "Zvitsauko zveNharaunda neKusvetuka",
    communityGuidelines: "Mitemo yeNharaunda",
    compact: "Yakamanikana",
    completedKurotubeProfileNickname: "Mbiri yeKuroTube nezita remadunhurirwa zvapera",
    confirm: "Simbisa",
    confirmDateOfBirth: "Simbisa Zuva Rekuzvarwa",
    contactEmailOptional: "Imeyili Yekubata (zvingasarudzwa)",
    contacts: "Vanosangana",
    contentRecommendation: "Kurudziro Yemukati",
    continueAudioWhenSwitchingTabsMinimizing: "Enderera neaudio kana uchichinja matabhu/kuderedza",
    continuePlayingVideoAudioWhenThe: "Enderera nekutamba inzwi yevhidhiyo kana chidzitiro chakavharwa kana app iri kumashure",
    continuousCare: "Kuchengetwa Kunoenderera",
    copied: "Yakopwa",
    copyLink: "Kopa Linki",
    copyLinkForExternalPlayer: "Kopa Linki yeMutambi Wekunze",
    copyVideoLink: "Kopa Linki yeVhidhiyo",
    cornerCompanionBuddy: "Shamwari yeCorner Companion",
    couldNotAccessClipboard: "Hatikwanise kuwana clipboard.",
    couldNotCheckUpdatesRightNow: "Hatikwanise kutarisa zvigadziriso izvozvi.",
    creator: "Mugadziri",
    creatorAssistant: "Mubatsiri weMugadziri",
    cropProfileAvatar: "Cheka Mufananidzo wembiri yeMbiri",
    currentPassword: "Pasiwedhi yazvino",
    currentlyActive: "Inoshanda Parizvino",
    custom: "Yakagadzirwa",
    customMinutes: "maminitsi akagadzirwa",
    customMinutes1600: "Maminitsi akagadzirwa (1–600):",
    customSpeed: "Kumhanya Kwakagadzirwa",
    custom_2: "Yakagadzirwa:",
    customizePlaybackKeysAnytimeUnderSettings: "Gadzirisa makiyi ekutamba chero nguva pasi peMagadzirirwo → Kutamba → Mutambi.",
    customizeQuietSoundsWindow: "Gadzirisa Hwindo reManzwi Akanyarara",
    customizeScheduledDigestTime: "Gadzirisa Nguva Yedigest Yakarongwa",
    dailyDeliveryTime: "Nguva Yekutumira Yezuva Nezuva",
    dailyLimit: "Muganhu wezuva nezuva",
    dailyLimitDuration: "Nguva yemuganhu wezuva nezuva",
    dailyLimitSettingsSaved: "Magadzirirwo emuganhu wezuva nezuva achengetwa",
    dailyWatchLimit: "Muganhu weKuona weZuva Nezuva",
    danmakuOpacity: "Kujeka kweDanmaku",
    danmuQuickSelectFeature: "Chimiro cheDanmu Nekukurumidza Sarudza",
    danmuSettings: "Magadzirirwo eDanmu",
    danmuToggleStatusChangesWillSync: "Shanduko dzemamiriro ekubatidza danmu dzichawiriraniswa kumavhidhiyo ese pachishandiso ichi",
    dataMonitoringControl: "Kuongorora data nekudzora",
    dataSavingMode: "Modhi yekuchengetedza data",
    dateOfBirth: "Zuva Rekuzvarwa",
    dateOfBirthUpdated: "Zuva rekuzvarwa ragadziridzwa",
    day: "Zuva",
    defaultImageQuality: "Mhando Yekutanga yeMufananidzo",
    defaultKidsProfileRatingLimit: "Muganhu Wekutanga weRating yeMbiri yeVana",
    defaultPipSize: "Saizi Yekutanga yePiP",
    defaultPlaybackSpeed: "Kumhanya Kwekutanga Kwekutamba",
    defaultSettings: "Magadzirirwo Ekutanga",
    deleteAllDownloads: "Bvisa madhaunirodha ese",
    deleteAllDownloads_2: "Bvisa Madhaunirodha Ese?",
    deleteNote: "Bvisa chinyorwa",
    desc: "Desc",
    describeWhatHappenedOrWhatYou: "Tsanangura zvakaitika kana zvamunokurudzira...",
    details: "Zvinyorwa",
    deuteranopiaGreenWeak: "Deuteranopia (Girini-Isina simba)",
    deviceLabel: "Chiratidzo chechishandiso",
    deviceNotificationSettings: "Magadzirirwo eZviziviso zveChishandiso",
    diagnosticSnapshotCopiedToClipboard: "Mufananidzo wekuongorora wakopwa kuclipboard.",
    digest: "Digest",
    digestGenerated: "Digest yagadzirwa",
    digitalWellbeing: "Hutano hweDigital",
    directMessageReadReceipts: "Marisiti Ekuverengwa eMeseji Dzakananga",
    directMessageSmartFilter: "Sefa Yakangwara yeMeseji Dzakananga",
    disable: "Dzima",
    disableSoundsVibrations: "Dzima manzwi nekudedera",
    disableTotp: "Dzima TOTP",
    disabled: "Yakadzimwa",
    dismiss: "Rasa",
    dismissNotification: "Rasa chiziviso",
    display: "Ratidza",
    displayAccessibilityControlsInThePlayer: "Ratidza zvidzoreso zvekuwanikwa mumutambi",
    displayArea: "Nzvimbo Yekuratidza",
    displayQuickMediaPlaybackStatusIn: "Ratidza mamiriro ekutamba kwemedia nekukurumidza mubhara rezviziviso.",
    doNotDisturb: "Usavhiringidze",
    doNotRemind: "Usandiyeuchidze",
    done: "Zvaitwa",
    doubleClickThePipToAdjust: "Baya kaviri Pip kuti ugadzirise saizi yayo",
    doubleTapToSeek: "Baya kaviri kuti utsvage",
    download: "Dhaunirodha",
    downloadHelp: "Rubatsiro rwekudhaunirodha",
    downloadOverWiFiOnly: "Dhaunirodha paWi-Fi chete",
    downloadQuality: "Mhando yekudhaunirodha",
    downloadVideosToSdCard: "Dhaunirodha mavhidhiyo kuSD card",
    dynamicRangeSdrHdr: "ine simba Nzvimbo (SDR / Hdr)",
    editPlayer: "Gadzirisa Mutambi",
    editShortcuts: "Gadzirisa nzira pfupi",
    eligibilityChecklist: "Rondedzero Yekukodzera",
    enableAppLockPinFirst: "Batidza Pin yeApp Kiya Kutanga",
    enableBedtimeSchedule: "Batidza chirongwa chekurara",
    enableBreakReminder: "Batidza chiyeuchidzo chekuzorora",
    enableClickableSubtitlesForFeedback: "Batidza masubtitle anobaya kuti uwane mhinduro",
    enableDailyLimit: "Batidza muganhu wezuva nezuva",
    enableDanmu: "Batidza Danmu",
    enableEnhancedSecurity: "Batidza Kuchengetedza Kwakawedzerwa",
    enableGyroscopeRotation: "Batidza kutenderera kwegyroscope",
    enableHttpsPlayback: "Batidza Kutamba kweHTTPS",
    enableKeywordFilter: "Batidza sefa yemazwi akakosha",
    enableLiveDanmakuByDefault: "Batidza rarama Danmaku nekutanga",
    enableToMoveSubtitles: "Batidza kufambisa masubtitle",
    enableWebPush: "Batidza Webhu Sunda",
    enabled: "Yakabatidzwa",
    endOfEpisode: "Kupera kwechikamu",
    endOfEps: "Kupera kweEps",
    endTime: "Nguva Yekupera",
    endTimeHhMm: "Nguva Yekupera (HH:MM)",
    enhancedStageWidthClarity: "Hupamhi hwedariro hwakawedzerwa nekujeka",
    enterAppLockPin: "Isa Pin yeApp Kiya",
    enterParentalAppLockPin: "Isa Pin yeParental / App Kiya",
    enterYourAppLockPin: "Isa Pin yako yeApp Kiya...",
    episodes: "Zvikamu",
    equalizerPreset: "Preset yeEqualizer",
    error: "Kukanganisika",
    everyone: "Wese",
    exportJson: "Tumira JSON Kunze",
    exportOpml: "Tumira Opml Kunze",
    externalAutoPip: "Yekunze Oga Pip",
    eyeProtectionMode: "Modhi Yekudzivirira Maziso",
    failedProcessingAvatarImage: "Kutadza kugadzirisa mufananidzo weavatar.",
    failedSubmittingFeedback: "Kutadza kutumira mhinduro.",
    failedToGenerateKurowrappedCard: "Kutadza kugadzira kadhi reKuroWrapped.",
    failedToVerifyPin: "Kutadza kuongorora Pin.",
    fast: "Nekukurumidza",
    favoriteCreators: "VAGADZIRI VANODIWA",
    feedbackCategory: "Chikamu chemhinduro",
    feedbackSavedAdminsCanReviewIt: "Mhinduro yachengetwa! MaAdmin anogona kuiongorora muPani yeAdmin.",
    female: "Mukadzi",
    fill: "Zadza",
    filterHoldSuspiciousMessages: "Sefa uye chengetedza meseji dzinofungidzirwa",
    filterBlockedUsers: "Sefa vashandisi vakavharwa",
    filterBlockedUsers_2: "Sefa vashandisi vakavharwa...",
    filterOpenSourceLicenses: "Sefa marezinesi eyakavhurika",
    filterPackages: "Sefa mapakeji...",
    findAnswersToYourQuestionsAbout: "Wana mhinduro dzemibvunzo yako nezvekudhaunirodha mavhidhiyo",
    fineTuneSpeed01x80x: "Gadzirisa Kumhanya (0.1x–8.0x)",
    fit: "Kwana",
    focusedMidRangeDialogueClarity: "Kujeka kwenhaurirano yepakati yakatariswa",
    followed: "Yakateverwa",
    followedUsers: "Vashandisi Vakateverwa",
    followingNotifications: "Zviziviso zvekutevera",
    fontSize: "Saizi yeFont",
    forColorBlindness: "Yeupofu hwemavara",
    forConsistentSecurityPrivateVaultShares: "Kuti kuchengetedza kuenderane, Yakavanzika Dura inogovana Pin yako yeApp Kiya — hapana Pin yakasiyana. Batidza Pin yeApp Kiya muMagadzirirwo eAkaundi neKuchengetedza usati wavhura Dura.",
    frameRateFps: "Furemu Mwero (Fps)",
    free: "mahara",
    full: "Yakazara",
    fullShareTimestampQrEmbed: "Kugovana Kwakazara, Nguva Qr neEmbed",
    gender: "Murume/Mukadzi",
    generateDigestNow: "Gadzira Digest Izvozvi",
    gotIt: "Ndazvinzwa",
    grayscale: "Grayscale",
    greenRedFilter: "Sefa yeGreen/Tsvuku",
    half: "Hafu",
    helpCenterFaq: "Nzvimbo Yekubatsira (Mibvunzo)",
    hideGuide: "Vanza \"?\" Gwara",
    hideFineTune01x80x: "Vanza Gadzirisa (0.1x–8.0x)",
    hidePlayerControls: "Vanza zvidzoreso zvemutambi",
    high: "Pamusoro",
    historyAutoDelete: "Kudzima Nhoroondo Otomatiki",
    homepageAutoPlay: "Kutamba Otomatiki Kwepeji Rekutanga",
    horizontal: "Yakachinjika",
    ignore: "Rega",
    imageWatermarkSettings: "Magadzirirwo eWatermark yeMufananidzo",
    importOpml: "Pinza Opml",
    inReview: "Mukuongorora",
    inAppMini: "Mini yeMu-App",
    inAppNotificationBanner: "Bhana rezviziviso remu-app",
    inAppTopBannerReminders: "Zviyeuchidzo zvebhaña repamusoro remu-app",
    inPlayerShortcutCheatSheet: "Pepanhau reNzira Pfupi dzeMu-Mutambi",
    incognitoActive: "Incognito inoshanda",
    incognitoBrowsingMode: "Modhi Yekubhurawuza yeIncognito",
    incorrectAppLockPin: "Pin yeApp Kiya isiriyo.",
    incorrectPinOrDoesNotMatch: "Pin isiriyo kana haifani neApp Kiya.",
    incorrectPin: "Pin isiriyo.",
    informationCenter: "Nzvimbo yeRuzivo",
    installKurotubeApp: "Isa App yeKuroTube",
    interactionNotification: "Chiziviso cheKudyidzana",
    interactionNotifications: "Zviziviso zveKudyidzana",
    internalAutoPip: "Yemukati Oga Pip",
    invalidCode: "Kodhi isiriyo",
    invalidDate: "Zuva risiriyo",
    ipLocationDisplay: "Kuratidza Nzvimbo yeIP",
    issueDescription: "Tsananguro yeDambudziko",
    keepEnabled: "Ramba Wakabatidzwa",
    keepLikedVideosPrivate: "Chengetedza mavhidhiyo aunoda ari ega",
    keepSavedPlaylistsPrivate: "Chengetedza mazita ekutamba akachengetwa ari ega",
    keepSubscriptionsPrivate: "Chengetedza zvinyoreso zviri zvega",
    keyboardShortcuts: "Nzira Pfupi dzeKhibhodi",
    kidsProfileWeeklyReport: "Ripoti yeVhiki yeMbiri yeVana",
    kurotubeRealStatsNoDemoData: "KuroTube • Nhamba Chaiyo (Hapana Data yeDemo)",
    kurotubeCertification: "Certification yeKuroTube",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "Certification yeKuroTube inosimbisa vagadziri vechokwadi, migero yekutanga, nevadyidzani vanovimbwa.",
    kurotubeLinkDetected: "Linki yeKuroTube yawanikwa",
    kurotubeLocked: "KuroTube Yakakiyiwa",
    kurotubeViewer: "Muoni weKuroTube",
    language: "Mutauro",
    large: "Huru",
    largeSubtitles: "Masubtitle Makuru",
    last7Days: "Mazuva 7 apfuura",
    layoutDensity: "Kuwanda kweMarongero",
    legalHelpAppInfo: "Mutemo, Rubatsiro neRuzivo rweApp",
    like: "Farira",
    likes: "Mafaro",
    listLoop: "Dzokorora yerondedzero",
    liveChat: "Kutaura rarama",
    liveGiftStickerHighlights: "Zvinovhenekerwa zvezvipo rarama nemasticker",
    liveSensorActive: "Rarama Sensor Inoshanda",
    liveWatchExpBonus: "Bhonasi yeEXP yekuona rarama",
    loadingYourSavedPreferences: "Kuri kurodha zvaunoda zvakachengetwa...",
    lock: "Kiya",
    lockNow: "Kiya Izvozvi",
    longPressToSpeedUp: "Dzvanya kwenguva refu kuti ukurumidze",
    loopPlayback: "Kutamba kweLoop",
    low: "Pasi",
    male: "Murume",
    manageNotificationDeliveryForEachSubscribed: "Gadzirisa kutumira zviziviso kune chiteshi chega chega chawakanyoresa.",
    manageSubProfilesAccount: "Gadzirisa Mbiri Diki neAkaundi",
    manualBedtimeModeTurnedOff: "Modhi Yekurara yemaoko yadzimwa",
    markerColor: "Ruvara rwemarker:",
    masterSwitchForReceivingNotifications: "Chinja chikuru chekugamuchira zviziviso",
    maxAvatarSizeIs5Mb: "Saizi huru yeavatar ini5 MB.",
    medium: "Pakati",
    mentions: "Kutaura",
    messageBlocklistKeywords: "Mazwi Akavharwa eMeseji",
    messageReceptionSettings: "Magadzirirwo eKugamuchira Meseji",
    min: "min",
    minDay: "min/zuva",
    minutes: "maminitsi",
    minutes_2: "Maminitsi",
    mirrorFlip: "Mirror Flip",
    mobileDataUsageReminder: "Chiyeuchidzo chekushandisa data renharembozha",
    morePlaybackSettings: "Mamwe magadzirirwo ekutamba",
    motionAnimations: "Kufamba neAnimations",
    motionActive: "Kufamba Kunoshanda",
    mutedPlaybackInFeedsOverWi: "Kutamba kwakanyarara mumafeed paWi-Fi chete",
    never: "Kwete",
    neverMind: "Rega Zvako",
    newBadges: "Mabheji Matsva",
    newFollowers: "Vateveri Vatsva",
    newPasswordMin8Chars: "Pasiwedhi itsva (mavara mashoma 8)",
    newVersionAvailable: "Shanduro itsva iripo",
    nickname: "Zita remadunhurirwa",
    nicknameMustBe224Characters: "Zita remadunhurirwa rinofanira kuva mavara 2–24.",
    nicknameSaved: "Zita remadunhurirwa rachengetwa",
    no: "Kwete",
    noAdditionalPlaylistsAvailable: "Hapana mamwe mazita ekutamba aripo.",
    noBlockedAccountsYet: "Hapana maakaundi akavharwa parizvino.",
    noKidsProfileConfiguredYetCreate: "Hapana Mbiri yeVana yakagadzirwa parizvino. Gadzira Mbiri diki yeVana mupeji yeMbiri kuti utarise mishumo yevhiki yevana.",
    noLoop: "Hapana dzokorora",
    noMatchingSettingsFound: "Hapana magadzirirwo anoenderana akawanikwa.",
    noNotesOrBookmarksSavedYet: "Hapana manotsi kana mabookmark akachengetwa parizvino.",
    noPlaylistsInsidePrivateVaultYet: "Hapana mazita ekutamba muPrivate Vault parizvino.",
    noRealActivityYet: "Hapana chiitiko chaicho parizvino",
    noValidWebvttSrtTimestampCues: "Hapana maWebVTT/SRT timestamp cues arurama akawanikwa (fomati: HH:MM:SS.mmm --> HH:MM:SS.mmm).",
    noVideosInsidePrivateVaultYet: "Hapana mavhidhiyo muPrivate Vault parizvino.",
    nonBinary: "Non-binary",
    normal: "Zvakajairika",
    normalLessDataFasterLoading: "Zvakajairika (Data shoma, kurodha nekukurumidza)",
    notInterested: "Handifarire",
    notesMarkdown: "Manotsi (Markdown)",
    notesBookmarks: "Manotsi neMabookmark",
    notifications: "Zviziviso",
    notifyMeAboutActivityFromThe: "Ndizivise nezvechiitiko kubva kumigero yandakanyoresa",
    notifyMeAboutCommentsAndOther: "Ndizivise nezvemhinduro nezvimwe zviitiko pachiteshi changu kana mavhidhiyo",
    notifyMeAboutRepliesLikesAnd: "Ndizivise nezvemhinduro, mafaro, nezvimwe zviitiko pamhinduro dzangu, uye chiitiko pazvinyorwa zvangu pamigero yevamwe",
    notifyMeOfNewProductUpdates: "Ndizivise nezvezvigadziriso zvitsva zvechigadzirwa nezviziviso",
    notifyMeOfPromotionalContentAnd: "Ndizivise nezvemukati wekusimudzira nezvinopihwa, sezvakanakira nhengo chete",
    notifyMeOfSuggestedPostsFor: "Ndizivise nezvezvinyorwa zvinokurudzirwa zvechiteshi changu",
    notifyMeOfVideosIMight: "Ndizivise nezvemavhidhiyo andingada zvichienderana nezvandinotarisa",
    notifyMeWhenIReceiveA: "Ndizivise pandinogamuchira bheji idzva",
    notifyMeWhenOthersMentionMy: "Ndizivise kana vamwe vataura chiteshi changu",
    notifyMeWhenOthersShareRemix: "Ndizivise kana vamwe vagovana, remix, kana kupindura mukati mangu pamigero yavo",
    notifyMeWithRecommendedTrendsAnd: "Ndizivise nemaitiro anokurudzirwa nenzira dzekugadzira",
    nowPlaying: "Kuri kutamba izvozvi",
    off: "Yakadzimwa",
    offerAQuickPromptToOpen: "Ipa kukurumidza kuvhura malinki eKuroTube anowanikwa muclipboard yako.",
    offlineStorage: "Kuchengetwa Pasina Indaneti",
    onAndroidThisActionLaunchesOs: "PaAndroid, chiito ichi chinovhura Magadzirirwo eZviziviso zveOS zvakananga. Mubrowser, kumbira mvumo pazasi kana shandisa magadzirirwo esaiti.",
    onVaultItemsAreHiddenFrom: "Yakabatidzwa: Zvinhu zveVault zvakavanzwa kubva Kumba, Kutsvaga, Nhoroondo, Mazita Ekutamba, Subtitle Indekisi neMiniplayer.",
    onceEnabledYourCommentsAndReplies: "Kana yabatidzwa, mhinduro dzako nemhinduro dzako muchikamu chemhinduro dzicharatidza nzvimbo yako yeIP",
    oneClickAntiHarassment: "Anti-Kushungurudza Yekubaya Kamwe",
    ongoingSafeguarding: "Kuchengetedza Kunoenderera",
    onlyDownloadOverWiFiAnd: "Dhaunirodha chete paWi-Fi nedata renharembozha risina muganhu",
    opacity: "Kujeka",
    open: "Vhura",
    openCreatorStudio: "Vhura Studio yeMugadziri",
    openKeyboardShortcuts: "Vhura Nzira Pfupi dzeKhibhodi",
    openKidsWeeklyReportWellbeing: "Vhura Ripoti yeVhiki yeVana neHutano",
    openPrivateVault: "Vhura Yakavanzika Dura",
    openStudyModeBilingualAudioSubs: "Vhura Modhi Yekudzidza (Inzwi/Subs dzeMitauro Miviri)",
    openSourceLicenses: "Marezinesi eyakavhurika",
    opensAMiniWindowWhenNavigating: "Inovhura hwindo diki kana uchifamba uchienda kune mamwe mapeji emu-app kuti uenderere mberi nekutamba vhidhiyo",
    opmlImported: "Opml yapinzwa",
    optOutOfPublicLeaderboards: "Buda mumabhodhi eruzhinji eVatungamiri",
    originalBalancedAudioOutput: "Kubuda kweaudio yekutanga yakadzikama",
    other: "Zvimwe",
    otherNotifications: "Zvimwe Zviziviso",
    otherSettings: "Mamwe Magadzirirwo",
    otherSubscriptionScheduledReminders: "Zvimwe zviyeuchidzo zvekunyoresa/zvakarongwa",
    othersReusingMyContent: "Vamwe vari kushandisa zvakare mukati mangu",
    parentalControlsKidsMode: "Kudzora Kwevabereki neModhi yeVana",
    parentalPinProtectionIsEnabledEnter: "Kudzivirira kwePIN yevabereki kwakabatidzwa. Isa Pin yako kuti uderedze kana kudzima miganhu yenguva.",
    parentalPinRequirementDisabled: "Chinodiwa chePIN yevabereki chadzimwa.",
    passkeyAdded: "Passkey yawedzerwa",
    passkeyUnavailable: "Passkey haipo.",
    passkeyVerificationCancelled: "Kuongorora Passkey kwakanzurwa.",
    passkeys: "Mapasskey",
    passwordChanged: "Pasiwedhi yashandurwa",
    pauseLocalWatchSearchHistoryWhile: "Misa nhoroondo yekuona nekutsvaga yemuno uchibhurawuza",
    performanceEngineDataExportImport: "Injini Yekushanda neKutumira/Kupinza Data Kunze/Mukati",
    pictureInPicture: "Mufananidzo-mumufananidzo",
    pictureInPicture_2: "Mufananidzo-mu-Mufananidzo",
    pinProtectionKidsWeeklySummaryAnd: "Kudzivirira kwePIN, pfupiso yevhiki yeVana, nekumanikidza kurara",
    pinToDisable: "Pin yekudzima",
    pinchToRotateOrZoom: "Dzvinya kutenderera kana kukurisa",
    pipPlayback: "Kutamba kwePiP",
    pipSubtitlesAudio: "Pip, masubtitle, inzwi",
    playPauseVideo: "Tamba / Misa vhidhiyo",
    playbackFeedback: "Mhinduro Yekutamba",
    playbackSettings: "Magadzirirwo Ekutamba",
    playbackSpeed: "Kumhanya Kwekutamba",
    playerDanmaku: "Mutambi neDanmaku",
    playerRemappableKeyboardShortcuts: "Mutambi neNzira Pfupi dzeKhibhodi Dzinochinjika",
    playlistAddedToPrivateVault: "Rwendo rwekutamba rwawedzerwa kuPrivate Vault.",
    playlistRemovedFromVault: "Rwendo rwekutamba rwabviswa muVault.",
    playlists: "Mazita Ekutamba",
    pleaseEnterADetailedMessageMin: "Ndapoita isai meseji yakadzama (mavara mashoma 8).",
    pleaseEnterASubjectMin3: "Ndapoita isai musoro (mavara mashoma 3).",
    pleaseModifyNotificationSettingsForKurotube: "Ndapoita gadzirisai magadzirirwo ezviziviso eKuroTube muMagadzirirwo echishandiso chenyu - Zviziviso",
    pleaseSelectAJpegPngOr: "Ndapoita sarudzai mufananidzo weJPEG, PNG, kana WebP.",
    postSuggestions: "Mazano ezvinyorwa",
    postsWillBeTranslatedIntoYour: "Zvinyorwa zvichashandurwa mumutauro wamakasarudza kana zvichikwanisika.",
    preCacheAppUpdatesAndOffline: "Chengetedza zvigadziriso zveapp nemapakeji emushandi wepasina indaneti pachinei paWi-Fi isina mita chete.",
    predictiveFeedPrefetch: "Predictive Feed Prefetch",
    preferAudioDescriptionTrack: "Sarudza Track yeTsananguro yeAudio",
    preferSdhCaptionsDeafHardOf: "Sarudza maSDH Captions (Matsi / Kunzwa Zvakaoma)",
    pressAnytimeInTheVideoPlayer: "Dzvanya \"?\" chero nguva mumutambi wevhidhiyo kuti uvhure nzira pfupi dzese. Dzvanya chero mutsetse pazasi uye dzvanya kiyi itsva kuti uchinje (kusawirirana kunochinjana otomatiki).",
    pressKey: "Dzvanya kiyi...",
    privacyVault: "Chakavanzika neVault",
    privacyPolicy: "Mutemo weChakavanzika",
    privateMessageNotifications: "Zviziviso zvemeseji dzakavanzika",
    privateVault: "Yakavanzika Dura",
    privateVaultIsTiedToYour: "Yakavanzika Dura yakasungirirwa kuakaundi yako uye inodzivirirwa nePIN yako yeApp Kiya.",
    privateVaultLocked: "Yakavanzika Dura yakakiyiwa.",
    productUpdates: "Zvigadziriso zvechigadzirwa",
    profileAvatar: "Mufananidzo wembiri yembiri",
    profileLinkCopied: "Linki yembiri yakopwa",
    profilePhoto: "Mufananidzo weMbiri",
    profileQrCode: "Qr Kodhi yeMbiri",
    promotionalContentAndOfferings: "Mukati wekusimudzira nezvinopihwa",
    promotions: "Kusimudzira",
    promptRemotePlaybackDevice: "Kurudzira Chishandiso Chekutamba Kuri Kure",
    protanopiaRedWeak: "Protanopia (Tsvuku-Isina simba)",
    protectAndHideYourSelectedVideos: "Dzivirira uye viga mavhidhiyo awakasarudza nemazita ekutamba",
    qrCodeProfile: "Mbiri yeQR Kodhi",
    queueFlaggedOrSpammyLiveChat: "Isa mumutsetse meseji dzekutaura rarama dzakaratidzwa kana dzespam kuti mugamuchiri abvumire dzisati dzaonekwa pastream",
    quickHideFromAllFeeds: "Viga Nekukurumidza Kubva Kumafeed Ese",
    quietHoursOn: "Maawa Akanyarara: AKABATIDZWA",
    reactionManagement: "Kugadzirisa MaReaction",
    ready: "Yagadzirira",
    realTimeActivityPulse1sInterval: "Kurova Kwechiitiko Chaiyo (Nguva ye1s)",
    realTimeDeviceScreenSensors: "MaSensor eChishandiso neChidzitiro Chaiwo",
    receiveNotifications: "Gamuchira Zviziviso",
    receiveNotificationsForNewFollowers: "Gamuchira zviziviso zvevateveri vatsva?",
    recommendPotentiallyInterestingContent: "Kurudzira mukati unogona kunakidza",
    recommendationsForYou: "Kurudziro kwauri",
    recommendedDownloads: "Madhaunirodha anokurudzirwa",
    recommendedVideos: "Mavhidhiyo anokurudzirwa",
    recommendedWaysToCreate: "Nzira dzinokurudzirwa dzekugadzira",
    redGreenFilter: "Sefa yeRed/Girini",
    reduceDownloadQuality: "Deredza mhando yekudhaunirodha",
    reduceSmartDownloadsQuality: "Deredza mhando yeSmart kudhawunirodha",
    reduceVideoQuality: "Deredza mhando yevhidhiyo",
    refresh: "Zorora",
    regenerateRecoveryCodes: "Gadzira Makodhi Ekudzorera Matsva",
    remappablePlayerShortcuts: "Nzira Pfupi dzeMutambi Dzinochinjika",
    rememberDanmuToggleStatus: "Yeuka mamiriro ekubatidza danmu",
    rememberPrefsForChannel: "Yeuka Zvaunoda zveChiteshi",
    remindMeToTakeABreak: "Ndiyeuchidze kuti nditore zororo",
    remindMeWhenItSTime: "Ndiyeuchidze kana yave nguva yekurara",
    reminders: "Zviyeuchidzo",
    remindersBedtimeMode: "Zviyeuchidzo neModhi Yekurara",
    remove: "Bvisa",
    replies: "Mhinduro ne@",
    report: "Mhan'ara",
    reportCommunityAudioTrack: "Mhan'ara track yeaudio yenharaunda",
    reportCommunitySubtitleTrack: "Mhan'ara track yesubtitle yenharaunda",
    reportThisCommunitySubtitle: "Mhan'ara subtitle iyi yenharaunda",
    reportThisCommunityTrack: "Mhan'ara track iyi yenharaunda",
    requestBrowserNotificationPermission: "Kumbira Mvumo yeZviziviso zveBrowser",
    requireAppPinForTimeContent: "Da Pin yeApp kuti uwane nguva/mukati",
    reset: "Gadzirisa patsva",
    resolution: "Kugadzirisa",
    restoreDefaultKeywords: "Dzosera Mazwi Akakosha Ekutanga",
    revoke: "Bvisa",
    revokeOthers: "Bvisa Vamwe",
    rightBottomOfImage: "Pazasi kurudyi kwemufananidzo",
    role: "Basa",
    sample: "Muenzaniso",
    save: "Chengetedza",
    saveQr: "Chengetedza Qr",
    saved: "Yachengetwa",
    saving: "Kuri kuchengetedza...",
    schedule: "Ronga",
    scheduledDigest: "Digest yakarongwa",
    screen: "Chidzitiro",
    screenshotAttached: "Screenshot yakabatanidzwa",
    screenshotMustBe5MbOr: "Screenshot inofanira kuva 5 MB kana shoma.",
    screenshotQuickSharing: "Kugovana Screenshot Nekukurumidza",
    scrollSpeed: "Kumhanya Kwekupururudza",
    sdCard: "SD Card",
    sdCardStorageUsed: "Kuchengetwa kweSD card kwashandiswa",
    sdhTracksShouldIncludeSoundEffect: "MaSDH track anofanira kusanganisira matagi emhedzisiro yeruzha [sakadai] kana mazita evatauri (ZITA:).",
    searchContentUpdateReminder: "Chiyeuchidzo chekuvandudza mukati wekutsvaga",
    searchSettings: "Magadzirirwo ekutsvaga",
    searchSettings_2: "Magadzirirwo ekutsvaga...",
    seconds: "masekonzi",
    secret: "Chakavanzika",
    securityAlertsWarnYouAboutUnrecognized: "Yambiro dzekuchengetedza dzinokuyambira nezvekupinda kuchishandisaazivikanwe, shanduko dzepassword, neshanko dze2FA kunyangwe Usavhiringidze yakabatidzwa. Une chokwadi?",
    securityCenter: "Nzvimbo Yekuchengetedza",
    seeOriginal: "Ona Yekutanga",
    seekDuration: "Nguva yekutsvaga",
    selectFilter: "Sarudza sefa",
    selectQualityForEveryVideo: "Sarudza mhando yevhidhiyo yega yega",
    selfServiceTools: "Zvishandiso Zvekuzvibatsira",
    sendDanmu: "Tumira danmu",
    sending: "Kuri kutumira...",
    sensorsWatch: "MaSensor neKuona",
    sent: "Yatumirwa",
    series: "Nhevedzano",
    seriesUpdateReminders: "Zviyeuchidzo zvezvigadziriso zveSeries",
    serviceNotifications: "Zviziviso zvebasa",
    session: "Chikamu",
    set: "Isa",
    setAppLockPinInSettings: "Isa Pin yeApp Kiya muMagadzirirwo",
    setHowLongYouCanScroll: "Isa kuti unogona kupururudza feed yevhidhiyo yeShorts kwenguva yakareba sei zuva rega rega",
    setPin: "Isa Pin",
    setUpTotp2fa: "Gadzirisa TOTP 2FA",
    settings: "Magadzirirwo",
    settingsCategories: "Zvikamu zvemagadzirirwo",
    settingsCategoryNotFound: "Chikamu cheMagadzirirwo Hachina Kuwanikwa",
    sfxMasterVolume: "Vhoriyamu Huru yeSFX",
    share: "Govera",
    shortBookmarkDescriptionOptional: "Tsananguro pfupi yebookmark (zvingasarudzwa)...",
    shortSummaryOfYourFeedback: "Pfupiso pfupi yemhinduro yako",
    shortTermProtection: "Kudzivirira Kwenguva Pfupi",
    shortsFeedLimit: "Muganhu wefeed yeShorts",
    showAQuickShareBarAfter: "Ratidza bhara rekugovana nekukurumidza mushure mekutora furemu yevhidhiyo mumutambi.",
    showHighlightedChatNoticesWhenViewers: "Ratidza zviziviso zvekutaura zvakajekeswa kana vatariri vasvika pazviitiko zvechipo cheKuroCoin kana chinamira ine mifananidzo inofamba.",
    showSignLanguagePipOverlayWhen: "Ratidza Chifukidzo yeSign Mutauro Pip kana iripo",
    signIn: "Pinda",
    signInRequired: "Kupinda Kunodiwa",
    signInToAccount: "Pinda muAkaundi",
    signInToCustomizePerChannel: "Pinda kuti ugadzirise yambiro dzezviziviso pachiteshi.",
    signInToImportSubscriptionsOr: "Pinda kuti upinze zvinyoreso kana mazita ekutamba.",
    signInToManage2faPasskeys: "Pinda kuti ugadzirise 2FA, mapasskey, nezvikamu zvemidziyo zvinoshanda.",
    signInToManageLinkedIdentities: "Pinda kuti ugadzirise mazita akabatanidzwa nembiri diki.",
    signInToOpenPrivateVault: "Pinda kuti uvhure Yakavanzika Dura.",
    signLanguage: "Mutauro weMasaini",
    signOut: "Buda",
    signOutAccount: "Buda muakaundi",
    signedInKurotubeAccountInGood: "Akaundi yeKuroTube yawakapinda iri mumamiriro akanaka",
    singleEpisode: "Chikamu Chimwe",
    singleColumnVideoAutoplay: "Kutamba Otomatiki kweVhidhiyo yeKoramu Imwe",
    singleTapDanmuToLikeOr: "Baya danmu kamwe kuti uifarire kana kuimhan'ara",
    sleepReminder: "Chiyeuchidzo Chekurara",
    sleepTimer: "Sleep Timer",
    sleepTimerEndedPlaybackPaused: "Sleep timer yapera — kutamba kwambomiswa.",
    slow: "Zvishoma",
    small: "Diki",
    smartDigestQuietHoursWebPush: "Smart Digest, Maawa Akanyarara neWeb Push",
    snooze10m: "Misa kwemaminitsi 10",
    social: "Zvemagariro",
    someFeaturesMayNotDisplayOn: "Zvimwe zvimiro zvinogona kusaratidzwa pachidzitiro nekuda kwezvivakwa zvakasiyana zvevhidhiyo",
    source: "Kwakabva",
    speed: "Kumhanya",
    spoilerGuard: "Spoiler Guard",
    startPlaybackWhenEnteringVideoDetails: "Tanga kutamba kana uchipinda muzvinyorwa zvevhidhiyo",
    startTime: "Nguva Yekutanga",
    startTimeHhMm: "Nguva Yekutanga (HH:MM)",
    stretch: "Tatamura",
    subject: "Musoro",
    submit: "Tumira",
    submitEncounteredPlaybackIssuesWeLl: "Tumira matambudziko ekutamba awasangana nawo, tichaagadzirisa ASAP meow~",
    subscriptionReservationNotifications: "Zviziviso zvekunyoresa/kuchengetera",
    subscriptions: "Zvinyoreso",
    subscriptionsExportedAsOpml: "Zvinyoreso zvatumirwa kunze seOPML",
    subtitleAiDubbing: "Subtitle neAI Dubbing",
    subtitleFeedbackMode: "Modhi yeMhinduro yeSubtitle",
    subtitleRepositioning: "Kufambisa subtitle",
    subtitleSettings: "Magadzirirwo eSubtitle",
    subtitles: "Masubtitle",
    subtitlesSdhAccessibilityTracks: "Masubtitle, SDH neMatrack Ekuwanikwa",
    suggestVideosIMightLikeTo: "Kurudzira mavhidhiyo andingada kuona paTV.",
    supporterRanksLevelBadges: "Zviyero zvevatsigiri nemabheji ematanho",
    surfaceColor: "Ruvara rwePamusoro",
    switchBetweenHalfFullScreenPlayer: "Chinja pakati pemutambi wehafu/chidzitiro chakazara kuburikidza negyroscope",
    switchProfileVerifyIdentityOrManage: "Chinja mbiri, simbisa chitupa, kana gadzirisa mamiriro eakaundi",
    takoMascotAnimations: "Mifananidzo inofamba dzeTako Mascot",
    tapDanmuToLikeCopyEtc: "Baya danmu kuti uifarire, uikope, nezvimwe.",
    tapHereToManageNotificationSettings: "Baya pano kuti ugadzirise magadzirirwo ezviziviso kune chiteshi chega chega chawakanyoresa",
    tappingHomeButtonWhileWatchingContinues: "Kubaya bhatani reKumba uchiona kunoenderera mberi nekutamba mumutambi mudiki pamusoro pemamwe maapp",
    termsOfService: "Mitemo Yebasa",
    textSizeScaling: "Kuyera Saizi yeMavara",
    thatNicknameIsAlreadyTaken: "Zita remadunhurirwa iroro ratotorwa.",
    themeStudioAa451: "Dingindira Studio (AA 4.5:1 Kusiyana Chengetedza)",
    timer: "Timer",
    today: "Nhasi",
    todaySScreenWatchTime24: "Nguva yeChidzitiro neKuona yeNhasi (Maawa 24)",
    toggleCaptions: "Chinja Macaption",
    toggleDanmaku: "Chinja Danmaku",
    toggleDanmu: "Chinja Danmu",
    toggleFullscreen: "Chinja Chidzitiro Chakazara",
    toggleMute: "Chinja Kunyarara",
    toggleTheaterMode: "Chinja Theater Modhi",
    top: "Pamusoro",
    topSafeZones: "Nzvimbo dzakachengeteka dzepamusoro",
    topZones: "MAZONE EPAMUSORO",
    totalWatchTimeReal: "NGUVA YESE YEKUONA (CHAIYO)",
    totpCodeToDisable: "Kodhi yeTOTP yekudzima",
    totpDisabled: "TOTP yadzimwa.",
    totpEnabled: "TOTP yabatidzwa!",
    touchTargetSize: "Saizi yeTouch Target",
    translationSubtitles: "Shanduro neMasubtitle",
    triggersKuroMascotBreakSuggestionsDuring: "Inokanganisa mazano ekuzorora eKuro mascot panguva yekuona kunoenderera",
    tritanopiaBlueWeak: "Tritanopia (Bhuruu-Isina simba)",
    turnOff: "Dzima",
    turnOffAccountSecurityNotification: "Dzima Chiziviso Chekuchengetedza Akaundi?",
    turnOffBedtimeModeNow: "Dzima Modhi Yekurara Izvozvi",
    twoFingerDoubleTapToToggle: "Baya kaviri neminwe miviri kuti uchinje danmu",
    uiSoundEffectsKawaiiSfx: "Inzwi Mhedzisiro dzeUI (Kawaii SFX)",
    uidCopied: "UID yakopwa",
    ultraHd: "Ultra HD",
    unblock: "Vhura",
    unblockAll: "Vhura Zvese",
    unfollowedUserMessageAlerts: "Yambiro dzemeseji dzevashandisi vasina kuteverwa",
    unlockWithPasskey: "Vhura nePasskey",
    unset: "Haina Kuiswa",
    untitledPlaylist: "Rwendo Rwekutamba Rusina Zita",
    updatePassword: "Gadzirisa Pasiwedhi",
    updateReadyReloadToApply: "Gadziriso yagadzirira — rodha zvakare kuti ishandiswe!",
    updateRemindersForFollowedCreators: "Zviyeuchidzo zvezvigadziriso zvevagadziri vanoteverwa",
    updates: "Zvigadziriso",
    uploadAJpegPngOrWebp: "Isa mufananidzo weJPEG, PNG, kana WebP (huwandu 5 MB). Unogona kuucheka usati wachengetedza.",
    uploadOverWiFiOnly: "Isa paWi-Fi chete",
    uploadServiceNotification: "Chiziviso cheBasa Rekuisa",
    useJpegPngOrWebpScreenshot: "Shandisai screenshot yeJPEG, PNG, kana WebP.",
    useSdCard: "Shandisa SD card",
    used: "yakashandiswa",
    usedForAgeRestrictedContentVerification: "Inoshandiswa kuongorora mukati unoganhurirwa nezera.",
    valueAddedServiceNotifications: "Zviziviso zvebasa rakawedzerwa kukosha",
    vaultQuickHideEnabled: "Kuviga Nekukurumidza kweVault kwakabatidzwa",
    vaultWillAutomaticallyRelockWhenYou: "Vault ichakiya zvakare otomatiki kana wabva papeji ino kana kuchinja maapp.",
    verificationUnderReview: "Kuongorora Kuri Mukuongorora",
    verified: "Yakasimbiswa",
    verifiedCreatorAccount: "Akaundi yeMugadziri Yakasimbiswa",
    verify: "Simbisa",
    verifyParentalAppLockPin: "Simbisa Pin yeParental / App Kiya",
    verifying: "Kuri kusimbisa...",
    vertical: "Yakamira",
    videoAddedToPrivateVault: "Vhidhiyo yawedzerwa kuPrivate Vault.",
    videoNotes: "Manotsi eVhidhiyo",
    videoQualityOnMobileNetworks: "Mhando yevhidhiyo pamanetwork enharembozha",
    videoQualityOnWiFi: "Mhando yevhidhiyo paWi-Fi",
    videoRemovedFromVault: "Vhidhiyo yabviswa muVault.",
    videoShareCode: "Kodhi Yekugovana Vhidhiyo",
    videoSourceDisplaySupportCheck: "Kuongorora Kwakabva yeVhidhiyo neRutsigiro rweKuratidza",
    videos: "mavhidhiyo",
    videos_2: "Mavhidhiyo",
    volumeNormalization: "Inzwi Normalization",
    warmLowFrequencyPunch: "Kurova kunodziya kwemafrequency akaderera",
    watch: "Tarisa",
    watchLater: "Tarisa Gare Gare",
    watchOnTv: "Tarisa paTV",
    watchOnTvAlerts: "Yambiro dzeKuona paTV",
    watchTimeStatistics: "Nhamba dzenguva yekuona",
    watched: "Yatariswa",
    watchedThisWeek: "Yatariswa vhiki ino",
    watchedToday: "Yatariswa nhasi",
    watermarkLivePreview: "Kuona Chiratidzo chemvura Rarama",
    week: "Vhiki",
    weeklyTotal: "Yese yevhiki",
    whenAutoplayIsEnabledASuggested: "Kana kutamba yoga yabatidzwa, vhidhiyo inokurudzirwa ichatamba inotevera otomatiki.",
    whenEnabledNoPushNotificationsWill: "Kana yabatidzwa, hapana sunda zviziviso dzichagamuchirwa panguva yeMaawa Akanyarara",
    whenEnabledSuspectedHarassmentAndInappropriate: "Kana yabatidzwa, kushungurudzwa kunofungidzirwa nehurukuro dzisina kukodzera dzichavharwa otomatiki",
    whenEnabledWatermarksWillBeAdded: "Kana yabatidzwa, mawatermark achawedzerwa kumifananidzo yakatumirwa mumaine simbas nemhinduro",
    whenEnabledYouWillReceivePush: "Kana yabatidzwa, uchagamuchira sunda zviziviso uchishandisa app",
    whetherToReceiveNotificationsForLikes: "Kuti ugamuchire zviziviso zvemafaro nezviito zvakafanana",
    whoCanPostComments: "Ndiani anogona kutumira mhinduro",
    whoCanPostDanmu: "Ndiani anogona kutumira danmu",
    whoCanSendPrivateMessages: "Ndiani anogona kutumira meseji dzakavanzika",
    wiFiOnly: "Wi-Fi Chete",
    writeAShortBioOrAnime: "Nyora nhoroondo pfupi kana quote yeanime...",
    yes: "Hongu",
    youAppearOfflineChangesAreSaved: "Unooneka usina indaneti. Shanduko dzachengetwa munharaunda uye dzakamiswa kuti dziwirirane kana wabatana zvakare.",
    youAreOnTheLatestVersion: "Uri pashanduro yazvino (v1.1.8+Yakatsiga.202611292200).",
    youHaveNotSubscribedToAny: "Hausati wanyoresa kune chero chiteshi.",
    youWillReceiveNotificationsForComments: "Uchagamuchira zviziviso zvemhinduro, danmu (bullet komendi), nezvimwe kubva kuvanhu ava",
    yourChannel: "Chiteshi chako",
    yourScheduledDailyDigestIsReady: "Digest yako yezuva nezuva yakarongwa yagadzirira muZviziviso.",
    zoom: "Kurisa",
    zoomToFillScreen: "Kurisa kuzadza chidzitiro",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "Chiito chasimbiswa!",
    audioEchoWarning: "Yambiro yeAudio Echo",
    closeContributionModal: "Vhara modal yemupiro",
    closeFeedDialog: "Vhara dialog yefeed",
    closeModal: "Vhara modal",
    closeOpmlImportModal: "Vhara modal yekupinza Opml",
    closeShareDialog: "Vhara dialog yekugovana",
    confirmKurotubeAction: "Simbisa Chiito cheKuroTube",
    deleteDocument: "Bvisa gwaro",
    deleteEmail: "Bvisa imeyili",
    deleteVocabulary: "Bvisa mazwi",
    deviceStorageQuotaIsFullDelete: "Nzvimbo yekuchengeta yechishandiso yazara. Bvisa mavhidhiyo emuno kana madhaunirodha ekare uye edza zvakare.",
    dialog: "Dialog",
    documentDeleted: "Gwaro rabviswa",
    emailDeleted: "Imeyili yabviswa",
    externalLinkWarning: "Yambiro yeLinki Yekunze",
    failedToRemoveVideo: "Kutadza kubvisa vhidhiyo.",
    highlightVoteRemoved: "Vhoti yechinonyanya kukosha yabviswa.",
    noteDeleted: "Chinyorwa chabviswa",
    openDemoModal: "Vhura Demo Modal",
    overlaysModalDrawerToastSystem: "Sisitimu yeOverlays, Modal, Drawer neToast:",
    passkeyRegistrationWasCancelledOrFailed: "Kunyoresa Passkey kwakanzurwa kana kwakundikana.",
    removeFromPlaylist: "Bvisa kubva murwendo rwekutamba",
    removedFromSaved: "Yabviswa kubva kune dzakachengetwa",
    signInToCancelATime: "Pinda kuti ukanzure kapuseru kangava.",
    signInToDeleteClips: "Pinda kuti ubvise maclip.",
    signInToDeleteComments: "Pinda kuti ubvise mhinduro.",
    signInToRemoveYourVote: "Pinda kuti ubvise vhoti yako.",
    takoAlwaysMakesSureDialogsLook: "Tako anogara achiona kuti madialog anotaridzika zvakanaka pafoni nematablet!",
    takoNoticedAnUnexpectedIssueLoading: "Tako aona dambudziko risingatarisirwi pakurodha maonero aya. Shandisai zviito pazasi kuti mudzorere.",
    thisIsAKurotubeModalDialog: "Iyi idialog yeKuroTube modal ine mifananidzo inofamba yakatsetseka ye60Fps, kukiya kupururudza, uye marongero ebhatani anowirirana.",
    videoRemovedFromPlaylist: "Vhidhiyo yabviswa murwendo rwekutamba.",
    vocabularyDeleted: "Mazwi abviswa.",
    warningQualityLoweredDueToNetwork: "Yambiro: Mhando yadzikiswa nekuda kwenetwork!",
    youDoNotHavePermissionTo: "Hauna mvumo yekukanzura kapuseru kangava aka.",
    youDoNotHavePermissionTo_2: "Hauna mvumo yekubvisa mhinduro iyi.",
  },
  notifications: {
    simulate: "+ Tevedzera",
    allNotificationsCleared: "Zviziviso zvese zvabviswa",
    allNotificationsMarkedAsRead: "Zviziviso zvese zvamakwa sezverengwa",
    allWatchActivityAndCreatorUpdates: "Chiitiko chese chekuona nezvigadziriso zvevagadziri zvichaonekwa pano.",
    browserNotificationPermissionIsDeniedEnable: "Mvumo yezviziviso zvebrowser yarambwa. Ibatidze mumagadzirirwo esaiti yebrowser yako.",
    building: "Kuri kuvaka...",
    bundleIntoDigest: "Peta muDigest",
    clearAll: "Bvisa Zvese",
    clearNotifications: "Bvisa zviziviso",
    clearSearch: "Bvisa kutsvaga",
    digestIsCurrentlyPausedOrSnoozed: "Digest yambomiswa kana kumbomiswa parizvino.",
    digestSnoozedFor2Hours: "Digest yambomiswa kwemaawa 2.",
    hideThisNotification: "Viga chiziviso ichi",
    items: "zvinhu",
    justNow: "Izvozvi",
    loadingMoreNotifications: "Kuri kurodha zvimwe zviziviso...",
    localNotificationPermissionIsAvailableBut: "Mvumo yezviziviso yemuno iripo, asi VAPID / FCM kumashure sunda haina kugadzirwa munzvimbo ino yekumhanya — kure kumashure sunda kana yakavharwa inoda kutumirwa kwesevha.",
    markAllAsRead: "Maka zvese sezvaverengwa",
    markAsUnread: "Maka sezvisina kuverengwa",
    moveToDigest: "Enderesa kuDigest",
    muteChannel: "Nyararidza Chiteshi",
    newText: "itsva",
    newEpisodes: "zvikamu zvitsva",
    newNotificationReceived: "Chiziviso chitsva chagamuchirwa!",
    newVideos: "mavhidhiyo matsva",
    noMatchingResults: "Hapana mhedzisiro inowirirana",
    noUnreadNotifications: "Hapana zviziviso zvisina kuverengwa",
    notificationHidden: "Chiziviso chavanzwa",
    notificationOptions: "Sarudzo dzeChiziviso",
    notificationRemoved: "Chiziviso chabviswa",
    notificationSettings: "Magadzirirwo ezviziviso",
    notificationsCleared: "Zviziviso zvabviswa",
    openFull: "Vhura Zvese →",
    optionsMenu: "Menyu yeSarudzo",
    priority: "Kukosha",
    priority_2: "Kukosha: ",
    quietHoursActive: "Maawa Akanyarara Anoshanda",
    quietHoursFormatMustBeHh: "Fomati yemaawa akanyarara inofanira kuva HH:mm (00:00 - 23:59).",
    readAll: "Verenga Zvese",
    removeChannelPriority: "Bvisa Kukosha kweChiteshi",
    removePriority: "Bvisa Kukosha",
    searchNotifications: "Tsvaga Zviziviso",
    searchNotifications_2: "Tsvaga zviziviso...",
    signInToSaveChannelRules: "Pinda kuti uchengetedze mitemo yechiteshi.",
    signInToYourAccountTo: "Pinda muakaundi yako kuti uchengetedze zvaunoda zvezviziviso.",
    simulateIncomingNotification: "Tevedzera chiziviso chinopinda",
    smartDigest: "Smart Digest",
    snooze2h: "Misa 2h",
    tapToCollapse: "Baya kuti upete",
    thisBrowserAndroidWebviewDoesNot: "Bhurawuza / Android Webview iyi haitsigiri Webhu Chiziviso Api. Yambiro dzicharamba dzichiunzwa kuzviziviso zvako zvemu-app.",
    unread: "Zvisina kuverengwa",
    viewAllNotifications: "Ona Zviziviso Zvese",
    watchNow: "Tarisa Izvozvi",
    webPushIsReadyToReceive: "Webhu Sunda yagadzirira kugamuchira zviziviso kana yabvumirwa.",
  },
  states: {
    aBExperimentNotFound: "Kuedza kweA/B hakuna kuwanikwa.",
    aBVariantNotFound: "Musiyano weA/B hauna kuwanikwa.",
    clipNotFoundOrHiddenBy: "Clip haina kuwanikwa kana yakavanzwa nemoderation.",
    commentOrPhotoCannotBeEmpty: "Mhinduro kana mufananidzo haugone kuva usina chinhu.",
    componentFailedToLoad: "Chikamu chatadza kurodha",
    danmakuTextCannotBeEmpty: "Mavara edanmaku haagone kuva asina chinhu.",
    deviceIsStillOfflineCheckWi: "Chishandiso chichiri pasina indaneti. Tarisa Wi-Fi kana airplane modhi.",
    duetRecordingFileIsEmptyOr: "Faira rekurekodha duet harina chinhu kana harisati rerekodwa.",
    emptyFile0BytesPleaseChoose: "Faira risina chinhu (0 bytes). Ndapoita sarudzai faira revhidhiyo ririyo.",
    failedToChangeRole: "Kutadza kushandura basa",
    failedToCopyJson: "Kutadza kukopa JSON",
    failedToDownloadFeed: "Kutadza kudhaunirodha feed.",
    failedToExportData: "Kutadza kutumira data kunze: ",
    failedToJoinVoiceChat: "Kutadza kupinda mukutaura kwezwi.",
    failedToLoadBundledDemoVideo: "Kutadza kurodha asset yevhidhiyo yedemo yakabatanidzwa",
    failedToLoadImageForCompression: "Kutadza kurodha mufananidzo wekumanikidza",
    failedToLoadVideoSegment: "Kutadza kurodha chikamu chevhidhiyo!",
    failedToLoadXmlFeed: "Kutadza kurodha feed yeXML.",
    failedToOpenMicrophone: "Kutadza kuvhura maikorofoni.",
    failedToPublishReactionDuet: "Kutadza kuburitsa Maitiro Duet.",
    failedToReadOpmlFile: "Kutadza kuverenga faira reOPML.",
    failedToRecordCardReview: "Kutadza kurekodha ongororo yekadhi.",
    failedToRunOpmlImport: "Kutadza kumhanya kupinza Opml.",
    failedToSubmitContribution: "Kutadza kutumira mupiro.",
    failedToSubmitHighlightVote: "Kutadza kutumira vhoti yechinonyanya kukosha.",
    failedToSubmitReportPleaseSign: "Kutadza kutumira ripoti. Ndapoita pindai kutanga.",
    failedToSubmitSuggestion: "Kutadza kutumira zano.",
    failedToUpdatePlaylist: "Kutadza kugadzirisa rwendo rwekutamba",
    failedToVote: "Kutadza kuvhota.",
    inboxEmpty: "Inbox Hauna Chinhu",
    inputWithError: "Kupinza neKukanganisika",
    interactiveEventNotFoundForThis: "Chiitiko chinodyidzana hachina kuwanikwa chevhidhiyo iyi.",
    kurotubeIsEngineeredWith60fpsPerformance: "KuroTube yakagadzirwa nekushanda kwe60Fps, kuzviparadzanisa kweError Boundary, rutsigiro rwemitauro yakawanda, uye marongero anopindura pafoni, matablet, makomputa, nezvidzitiro zvakafara.",
    loadingOembed: "Kuri kurodha oEmbed...",
    loadingPlaylists: "Kuri kurodha mazita ekutamba...",
    loadingTopicPosts: "Kuri kurodha zvinyorwa zvemusoro...",
    loadingXmlFeed: "Kuri kurodha feed yeXML...",
    loadingYourStudyDeck: "Kuri kurodha deki rako rekudzidza...",
    loading: "Kuri kurodha...",
    noCommunityMarkerSuggestionsForThis: "Hapana mazano emarker enharaunda evhidhiyo iyi parizvino.",
    noMomentClipsForThisEpisode: "Hapana maclip enguva echikamu chino parizvino",
    noNotesOrBookmarksYet: "Hapana manotsi kana mabookmark parizvino",
    noPasskeysRegisteredOnThisAccount: "Hapana Mapasskey akanyoreswa paakaundi ino parizvino.",
    noPublicItemsAvailableForThis: "Hapana zvinhu zveruzhinji zviripo zvefeed iyi parizvino.",
    noSavedPlaylistsYetCreateYour: "Hapana mazita ekutamba akachengetwa parizvino. Gadzira rwendo rwako rwekutanga rwekutamba pazasi.",
    noSavedVocabularyYet: "Hapana Mazwi Akachengetwa Parizvino",
    noVideosFromFollowedChannelsYet: "Hapana Mavhidhiyo Kubva Kumigero Inoteverwa Parizvino",
    noVideosInDatabaseYet: "Hapana Mavhidhiyo MuDatabase Parizvino",
    noteContentOrBookmarkLabelCannot: "Zviri muchinyorwa kana chitaridzo chebookmark hazvigone kuva zvisina chinhu.",
    offlineModeNoInternetConnectionShowing: "Modhi yeOffline — Hapana kubatana kweindaneti. Kuri kuratidza data remuno rakachengetwa.",
    originalSourceVideoNotFound: "Vhidhiyo yekutanga yepa kwakabva haina kuwanikwa.",
    playlistNameCannotBeEmpty: "Zita rerwendo rwekutamba harigone kuva risina chinhu.",
    playlistNotFound: "Rwendo rwekutamba haruna kuwanikwa.",
    schemaValidationFailed: "Kuongorora schema kwakundikana",
    sourceVideoNotFound: "Vhidhiyo yeSource haina kuwanikwa.",
    studyCardNotFound: "Kadhi rekudzidza harina kuwanikwa.",
    suggestionNotFound: "Zano harina kuwanikwa.",
    thisPlaylistHasNoVideosYet: "Rwendo rwekutamba urwu haruna mavhidhiyo parizvino.",
    timeCapsuleCommentCannotBeEmpty: "Mhinduro yekapuseru kangava haigone kuva isina chinhu.",
    timeCapsuleNotFound: "Kapuseru kangava hakuna kuwanikwa.",
    uploadingContribution: "Kuri kuisa mupiro...",
    useVideoOptionsToDownloadOffline: "Shandisai sarudzo dzevhidhiyo kuti mudhaunirodhe pasina indaneti.",
    userSessionNotFound: "Chikamu chemushandisi hachina kuwanikwa.",
    vocabularyEntryNotFound: "Chinyorwa chemazwi hachina kuwanikwa.",
    wordOrPhraseCannotBeEmpty: "Izwi kana mutsara haugone kuva usina chinhu.",
  },
  player: {
    follow: "+ Tevedzera",
    msg_1DayAgo: "zuva 1 rapfuura",
    about: "Nezve",
    active: "inoshanda",
    adaptsToVideoSourceResolutionScreen: "Inoenderana nekugadzirisa kwesource yevhidhiyo nechidzitiro",
    advanceLyrics025Seconds: "Fambisa mazwi mberi nemasekonzi 0.25",
    audioDubbingTrack: "Track yeAudio Dubbing",
    audioModeActive: "Modhi yeAudio Inoshanda",
    audioTrackChanged: "Track yeaudio yashandurwa.",
    authenticationRequired: "Kusimbisa kunodiwa.",
    backToHome: "Dzokera Kumba",
    backToMenu: "Dzokera kumenu",
    backgroundPlay: "Kutamba kumashure",
    backgroundPlayDisabled: "Kutamba kumashure kwadzimwa",
    backgroundPlayEnabled: "Kutamba kumashure kwakabatidzwa",
    beTheFirstToComment: "Iva wekutanga kupindura!",
    beTheFirstToSuggest: "Iva wekutanga kupa zano",
    bedtimeModeActiveAutoplayPaused: "Modhi yekurara inoshanda — kutamba yoga yambomiswa.",
    best560SecondHighlightMomentsStraight: "Nguva dzakanakisa dze5–60 masekonzi dzinobva zvakananga kubva kumutambi wekuzvarwa",
    bookmarkSaved: "Bhukumaka yachengetwa!",
    brightness: "Kupenya",
    browserWirelessDisplayPickerAvailable: "Sarudzo yebrowser isina waya kuratidza iripo.",
    bufferingVideo: "Kuri kubhafa vhidhiyo",
    by: "na",
    canvasStreamIsNotSupportedOn: "Canvas tepfyenura haitsigirwi pachishandiso ichi.",
    captionFileIsInvalidAndCould: "Faira recaption haririyo uye harigone kuparserwa zvizere.",
    cardTitleEGCharacterName: "Zita rekadhi (semuenzaniso zita reCharacter, zita reOST...)",
    castTargetPromptCompleted: "Kurudziro yechinangwa checast yapera.",
    cellularNetworkDetectedChoosePlaybackQuality: "Netiweki yenharembozha yawanikwa — sarudza mhando yekutamba.",
    character: "Hunhu",
    checkingAudioDubbingTracks: "Kuri kuongorora matrack eaudio dubbing...",
    clearScreen: "Bvisa Chidzitiro",
    clearSearch: "Bvisa kutsvaga",
    clearXRaySearch: "Bvisa kutsvaga kweX-Ray",
    clipContainsSpoilers: "Clip Ine Spoilers",
    clipDeleted: "Clip yabviswa.",
    clipLinkCopiedToClipboard: "Linki yeclip yakopwa kuclipboard!",
    clip: "Clip:",
    clippedBy: "Yakachekwa na",
    closeCard: "Vhara kadhi",
    closeComments: "Vhara mhinduro",
    closeDescription: "Vhara tsananguro",
    closeDetails: "Vhara zvinyorwa",
    closeEndScreen: "Vhara Pera Chidzitiro",
    closeFeedback: "Vhara mhinduro",
    closeLyricsPanel: "Vhara pani yemazwi",
    closeMenu: "Vhara menyu",
    closeMiniplayer: "Vhara miniplayer",
    closeSignLanguageWindow: "Vhara hwindo remutauro wemasaini",
    closeXRay: "Vhara X-Ray",
    commentDeleted: "Mhinduro yabviswa",
    commentPosted: "Mhinduro yatumirwa!",
    commentReported: "Mhinduro yamhan'arwa",
    communityClips: "Maclip eNharaunda",
    communityTrackContributors: "Vabatsiri veTrack yeNharaunda",
    containsSpoiler: "Ine Spoiler",
    containsSpoilers: "Ine Spoilers",
    contributionsHub: "Hub yeMipiro →",
    copyFailed: "Kukopa kwakundikana",
    createShortNow: "Gadzira Pfupi Izvozvi",
    creatorAuthenticationRequired: "Kusimbisa kwemugadziri kunodiwa.",
    creatorsCanUploadLrcEnhancedLrc: "Vagadziri vanogona kuisa mafaira e.LRC, Enhanced LRC (<mm:ss.xx>), kana .VTT kuburikidza neStudio Track Manager.",
    dailyShortsLimitReached: "Muganhu weShorts weZuva Nezuva Wasvikwa",
    danmakuIsDisabledByTheCreator: "Danmaku yakadzimwa nemugadziri.",
    danmuColor: "Ruvara rweDanmu:",
    danmuCopied: "Danmu yakopwa",
    danmuDisabled: "Danmu Yadzimwa",
    danmuLiked: "Danmu yafariwa",
    danmuPosted: "Danmu yatumirwa!",
    danmuReported: "Danmu yamhan'arwa",
    danmuSent: "Danmu yatumirwa!",
    danmuUnliked: "Danmu yaregerwa kufarirwa",
    defaultView: "Maonero Ekutanga",
    delayLyrics025Seconds: "Nonotsa mazwi nemasekonzi 0.25",
    describeTypoTranslationFixOrTiming: "Tsanangura typo, gadziriso yeshanduro, kana kusiyana kwenguva...",
    describeYourFeedbackOrIssue: "Tsanangura mhinduro yako kana dambudziko...",
    dislike: "Kusafarira",
    dismissReminder: "Rasa chiyeuchidzo",
    donTRecommendThisChannel: "Usakurudzira chiteshi ichi",
    downloadBlockedWiFiOnlyDownload: "Kudhaunirodha kwavharwa: Mutemo wekudhaunirodha paWi-Fi chete unoshanda pacellular.",
    editedApprovedByOwner: "Yakagadziriswa uye yabvumirwa nemuridzi.",
    embedUnavailable: "Embed Haipo",
    embeddingIsNotAllowedForThis: "Kuiswa kweEmbed hakubvumirwi kuvhidhiyo iyi.",
    endS: "Kupera (s)",
    endSeconds: "Kupera (masekonzi)",
    endScreenRecommendations: "Kurudziro dzeEnd Chidzitiro",
    endTimeMustBeGreaterThan: "Nguva yekupera inofanira kuva yakakura kupfuura nguva yekutanga.",
    enterParentalPin: "Isa Pin yeParental",
    errorLoadingMedia: "Kukanganisika pakurodha media.",
    exitFullscreen: "Buda muchidzitiro chakazara",
    exitFullscreenKaraokeView: "Buda mumaonero ekaraoke echidzitiro chakazara",
    expandPlayer: "Wedzera mutambi",
    factDescriptionOrContextForThis: "Tsananguro yechokwadi kana mamiriro enguva ino...",
    failedSendingFeedback: "Kutadza kutumira mhinduro",
    failedToCancelTimeCapsule: "Kutadza kukanzura kapuseru kangava.",
    failedToCaptureVideoFrame: "Kutadza kutora furemu yevhidhiyo.",
    failedToCreateScreenshotImageFile: "Kutadza kugadzira faira remufananidzo wescreenshot.",
    failedToDeleteClip: "Kutadza kubvisa clip.",
    failedToLoadEmbedPlayer: "Kutadza kurodha mutambi weembed.",
    failedToLoadLyricsFile: "Kutadza kurodha faira remazwi.",
    failedToLoadLyricsTrack: "Kutadza kurodha track yemazwi.",
    failedToLoadShortVideo: "Kutadza kurodha vhidhiyo yeShort",
    failedToPostComment: "Kutadza kutumira mhinduro",
    failedToRecordVideoLoop: "Kutadza kurekodha dzokorora yevhidhiyo.",
    failedToRestartInteractiveStoryPath: "Kutadza kutangazve nzira yenyaya inodyidzana.",
    failedToSaveNote: "Kutadza kuchengetedza chinyorwa.",
    failedToSaveOffline: "Kutadza kuchengetedza pasina indaneti",
    failedToScheduleTimeCapsule: "Kutadza kuronga kapuseru kangava.",
    failedToSendXRaySuggestion: "Kutadza kutumira zano reX-Ray.",
    failedToUpdateTimeCapsule: "Kutadza kugadzirisa kapuseru kangava.",
    featuredClip: "Clip Yakaratidzwa",
    follow_2: "Tevedzera",
    followYourFavoriteCreatorsSoTheir: "Tevedzera vagadziri vaunofarira kuti mavhidhiyo avo mapfupi aoneke mutabhu iyi.",
    followers: "Vateveri",
    following: "Kuri kutevera",
    frameSavedToDevice: "Furemu yachengetwa kuchishandiso.",
    fullscreen: "Chidzitiro chakazara",
    fullscreenKaraokeMode: "Modhi yekaraoke yechidzitiro chakazara",
    fullscreenKaraokeMode_2: "Modhi yeKaraoke yeChidzitiro Chakazara",
    hiddenFromRecommendations: "Yakavanzwa kubva pakurudziro",
    highlights: "Zvinonyanya Kukosha",
    highlightsReelFinishedPlaying: "Reel yeHighlights yapedza kutamba.",
    includeActiveSubtitleOverlay: "Sanganisira overlay yesubtitle inoshanda",
    instrumentalMode: "Modhi yeZviridzwa",
    instrumentalUnavailable: "Zviridzwa Hazvipo",
    invalidCaptionFile: "Faira recaption risiriyo:",
    invalidVideoId: "ID yevhidhiyo isiriyo.",
    invalidXRayCardCategory: "Chikamu chekadhi reX-Ray chisiriyo.",
    invalidXRayCardImageUrl: "Kero yemufananidzo wekadhi reX-Mwaranzi isiriyo.",
    jumpTo: "Svetuka ku",
    kurotubeClip: "Clip yeKuroTube",
    likeClip: "Farira clip",
    likeShort: "Farira Pfupi",
    linkCopiedToClipboard: "Linki yakopwa kuclipboard",
    linkMustBeAValidHttp: "Linki inofanira kuva Kero yehttp(s) irurama kana nzira yemukati (/ona/...).",
    loadingAndParsingLyrics: "Kuri kurodha nekuparser mazwi...",
    loadingKurotubeEmbedPlayer: "Kuri kurodha mutambi weembed weKuroTube...",
    loadingKurotubeShorts916: "Kuri kurodha maShorts 9:16 eKuroTube...",
    loadingSubtitleLanguages: "Kuri kurodha mitauro yesubtitle...",
    loadingVideo: "Kuri kurodha vhidhiyo...",
    locationSetting: "Nzvimbo / Setting",
    lockScreen: "Kiya chidzitiro",
    lockedTapLock: "Yakakiyiwa • Baya kiya",
    loopMax5s: "Dzokorora (Huwandu 5s)",
    loopDuration: "Nguva yeLoop",
    loopThisLine: "Dzokorora Mutsetse Uno:",
    lyrics: "Mazwi",
    lyricsFileContentIsEmptyOr: "Zviri mufaira remazwi hazvina chinhu kana hazvigone kuverengwa.",
    lyricsFormatWarnings: "Yambiro dzeFomati yeMazwi",
    manageTimeSettings: "Gadzirisa Magadzirirwo Enguva",
    markDanmuAsSpoiler: "Maka Danmu seSpoiler",
    markdownNoteSaved: "Chinyorwa cheMarkdown chachengetwa!",
    markedAsNotInterested: "Yamakwa seHandifarire",
    mediarecorderRecordingIsNotSupportedOn: "Kurekodha kweMediaRecorder hakutsigirwi pabrowser ino.",
    minimizeToMiniplayer: "Deredza kuMiniplayer",
    musicOst: "Mimhanzi / Ost",
    newText: "Itsva",
    nextEpisode: "Chikamu chinotevera",
    noCastDevicesFoundOnCurrent: "Hapana midziyo yeCast yawanikwa panetwork yazvino.",
    noClipsPublishedYet: "Hapana maclip akabuditswa parizvino",
    noInstrumentalAudioTrackProvidedBy: "Hapana track yeaudio yezviridzwa yakapihwa nemugadziri.",
    noLiveShortsRightNow: "Hapana maShorts Rarama Izvozvi",
    noLyricsTrackYet: "Hapana track yemazwi parizvino",
    noMessagesInTheWaitingRoom: "Hapana meseji mukamuri yekumirira parizvino. Kwazisai mugadziri nevamwe vatariri!",
    noNativeCastReceiverAvailableIn: "Hapana mugamuchiri weCast wekuzvarwa anowanikwa muWebView iyi.",
    noShortsFromFollowedChannelsYet: "Hapana maShorts Kubva Kumigero Inoteverwa Parizvino",
    noSyncedLyricsHaveBeenAdded: "Hapana mazwi akawiriraniswa akawedzerwa kuvhidhiyo iyi parizvino.",
    noValidTimestampedLyricLinesFound: "Hapana mitsetse yemazwi ine timestamp irurama yakawanikwa mutrack iyi.",
    noXRayCardsMatchYour: "Hapana makadhi eX-Ray anoenderana nesefa yako.",
    notInterested: "Handifarire",
    noteTheCreatorHasNotUploaded: "Cherechedzai: Mugadziri haasati aisa track yakatsaurirwa yeaudio yezviridzwa yevhidhiyo iyi.",
    nowShowing: "KURI KURATIDZWA IZVOZVI",
    onlyTheVideoOwnerCanEdit: "Muridzi wevhidhiyo chete ndiye anogona kugadzirisa makadhi epamutemo eX-Ray.",
    onlyTheVideoOwnerCanModerate: "Muridzi wevhidhiyo chete ndiye anogona kutonga mazano emakadhi eX-Ray.",
    openAnyVideoAndPressThe: "Vhura chero vhidhiyo uye dzvanya bhatani reClip mumutambi kuti ucheke chikamu chemasekonzi 5–60.",
    openSourceVideo: "Vhura Vhidhiyo yeSource",
    original: "Yekutanga",
    originalAudio: "Inzwi yekutanga",
    originalAudio_2: "Inzwi Yekutanga",
    originalBy: "Yekutanga na ",
    originalVideo: "Vhidhiyo Yekutanga",
    originalVideoResolutionStream: "Tepfyenura yekugadzirisa yevhidhiyo yekutanga",
    ownerDisabledCapturesForThisVideo: "Muridzi akadzima kutora kwevhidhiyo iyi.",
    pauseVideo: "Misa vhidhiyo",
    pictureInPictureIsDisabledIn: "Mufananidzo-mu-Mufananidzo yakadzimwa muMagadzirirwo Ekutamba.",
    pictureInPictureUnavailable: "Mufananidzo-mu-Mufananidzo haipo",
    playClipSegment: "Tamba Chikamu cheClip",
    playShort: "Tamba Pfupi",
    playVideo: "Tamba vhidhiyo",
    playbackEnded: "Kutamba kwapera.",
    playbackFeedbackSubmitted: "Mhinduro yekutamba yatumirwa!",
    playbackPosition: "Nzvimbo yekutamba",
    playerSettings: "Magadzirirwo emutambi",
    playingVideo: "Kuri kutamba vhidhiyo.",
    position: "Nzvimbo",
    premiereLive: "Kutanga Rarama",
    premiereWaitingRoom: "KAMURI YEKUMIRIRA YEPREMIERE",
    preparingMedia: "Kuri kugadzirira media...",
    quickShare: "Kugovana Nekukurumidza",
    readyToScanForRemotePlayback: "Yagadzirira kuskena Kutamba Kuri Kure / kuratidza kwekunze.",
    recordedLoopOutputIsEmptyEnsure: "Kubuda kweloop yakarekodhwa hakuna chinhu. Ita shuwa kuti vhidhiyo iri kutamba uye inotsigira CORS.",
    reference: "Chirevo",
    rejectedByVideoOwner: "Yarambwa nemuridzi wevhidhiyo.",
    releaseToMinimize: "Sunungura Kuti Uderedze",
    resetLyricsOffset: "Gadzirisa patsva kusiyana kwemazwi",
    resizeSignLanguageWindow: "Gadzirisa saizi yehwindo remutauro wemasaini",
    restart: "Tangazve",
    retakeFrame: "Tora Furemu Zvakare",
    revealClip: "Ratidza Clip",
    revealVideo: "Ratidza Vhidhiyo",
    sceneXRay: "Scene X-Ray",
    scheduledPremiere: "Kutanga yakarongwa:",
    screenLockedTapLockToUnlock: "Chidzitiro chakakiyiwa. Baya kiya kuti uvhure.",
    screenshotFrame: "Furemu yescreenshot",
    screenshotQuickSharingIsActive: "Kugovana Screenshot Nekukurumidza kunoshanda",
    searchCharactersVoiceActorsMusicOr: "Tsvaga ma hunhu, vatambi vemanzwi, mimhanzi, kana trivia...",
    searchClipTitleSourceVideoOr: "Tsvaga zita reclip, vhidhiyo yesource, kana mugadziri...",
    searchClips: "Tsvaga maclip",
    searchShorts: "Tsvaga maShorts",
    searchTitleCreatorOrTag: "Tsvaga zita, mugadziri, kana #tegi...",
    segments: "Zvikamu",
    selectAudioTrack: "Sarudza Track yeAudio",
    selectLyricsTrack: "Sarudza track yemazwi",
    selectSubtitles: "Sarudza Masubtitle",
    send: "Tumira",
    sendComment: "Tumira mhinduro",
    sendFeedback: "Tumira mhinduro",
    sendShortsFeedback: "Tumira Mhinduro yeShorts",
    sent: "Yatumirwa!",
    settingsMenu: "Menyu yemagadzirirwo",
    shareClip: "Govera clip",
    shortDescription: "Tsananguro Pfupi",
    shortNotFound: "Pfupi Haina Kuwanikwa",
    shortSubtitleOptionalEGCv: "Subtitle pfupi (zvingasarudzwa, semuenzaniso CV: Hiroshi Kamiya)",
    shortXRayCardDescriptionIs: "Tsananguro pfupi yekadhi reX-Ray inodiwa.",
    shortsOptions: "Sarudzo dzeShorts",
    shortsVideoOptions: "Sarudzo dzeVhidhiyo yeShorts",
    showAllShorts: "Ratidza MaShorts Ese",
    showScreenUi: "Ratidza Chidzitiro UI",
    showShort: "Ratidza Pfupi",
    showUi: "Ratidza UI",
    sign: "Saina",
    signInToBlock: "Pinda kuti uvhare",
    signInToFollow: "Pinda kuti utevere",
    signInToLikeClips: "Pinda kuti ufarire maclip.",
    signInToReact: "Pinda kuti uite maitiro",
    signInToReport: "Pinda kuti umhan'are",
    signInToSaveStoryChoices: "Pinda kuti uchengetedze sarudzo dzenyaya.",
    signInToSendPremiereChat: "Pinda kuti utumire Kutanga hurukuro.",
    signInWithAnActiveAccount: "Pinda neakaundi inoshanda kuti ugadzirise makadhi eX-Ray.",
    signInWithAnActiveAccount_2: "Pinda neakaundi inoshanda kuti utumire zano rekadhi reX-Ray.",
    signLanguageInterpreter: "Muturikiri weMutauro weMasaini",
    signLanguageWindowUseArrowKeys: "Hwindo remutauro wemasaini (shandisa miseve kuti ufambe)",
    skip: "Svetuka",
    sleepModeActiveAutoPlayPaused: "Modhi yekurara inoshanda — kutamba otomatiki kwambomiswa.",
    sleepTimerFinishedPlaybackPaused: "Sleep timer yapera, kutamba kwambomiswa.",
    spoilerGuardActiveTapToReveal: "Spoiler Guard inoshanda — baya vhidhiyo kuti uratidze",
    spoilerGuardIsHidingThisShort: "Chakavanzika Chengetedza iri kuvanza Pfupi iyi kuchengetedza ruzivo rwako rwekuona.",
    spoilerHeavyVideo: "Vhidhiyo Ine Spoiler Dzakawanda",
    startS: "Kutanga (s)",
    startAndEndTimesMustBe: "Nguva dzekutanga nedzekupera dzinofanira kuva nhamba dzisiri dzisina kunaka.",
    stopLoop: "Misa Dzokorora",
    style: "Maitiro:",
    subOff: "Sub Yakadzimwa",
    submitToModerationQueue: "Tumira kuModeration Mutsara",
    submittingSuggestion: "Kuri kutumira Zano...",
    subtitleFeedback: "Mhinduro yeSubtitle",
    subtitleFeedbackSent: "Mhinduro yesubtitle yatumirwa!",
    subtitlesChanged: "Masubtitle ashandurwa.",
    subtitlesOff: "Masubtitle adzimwa",
    suggestCard: "Kurudzira Kadhi",
    suggestXRayCardToCreator: "Kurudzira Kadhi reX-Ray kuMugadziri",
    switchToVideo: "Chinja kuVhidhiyo",
    switchedBackToOriginalVocals: "Wadzokera kumanzwi ekutanga",
    switchedToOriginalAudioText: "Wachinjira kuaudio nemavara ekutanga",
    syncAdjustment: "Kugadzirisa Kuwiriranisa",
    syncedLyricsKaraoke: "Mazwi Akawiriraniswa neKaraoke",
    syncedLyricsKaraokeMode: "Modhi yeMazwi Akawiriraniswa neKaraoke",
    tapPlayToStartPlayback: "Baya Tamba kuti utange kutamba",
    tapToReveal: "Baya kuti uratidze",
    tapToRevealClip: "Baya Kuti Uratidze Clip",
    tapToRevealThisXRay: "Baya kuti uratidze ruzivo urwu rweX-Ray",
    theVideoOwnerDisabledFrameLoop: "Muridzi wevhidhiyo akadzima kutora furemu neloop kwevhidhiyo iyi.",
    theaterMode: "Theater Modhi",
    thisSdhSubtitleTrackHasA: "Track iyi yesubtitle yeSDH ine fomati yetimestamp yakaputsika kana isiriyo.",
    thisVideoDoesNotHaveAny: "Vhidhiyo iyi haina matrack emitauro yesubtitle parizvino.",
    thisVideoIsMarkedAsSpoiler: "Vhidhiyo iyi yakamakwa se ine spoiler dzakawanda nemugadziri wayo.",
    thisVideoOnlyProvidesOriginalAudio: "Vhidhiyo iyi inopa chete inzwi yekutanga isina mamwe matrack eaudio edubbing.",
    thisWebviewDoesNotExposeNative: "Webview iyi haiburitsi Api yekuzvarwa yeRemote Kutamba. Kopa linki iri pazasi kuti uvhure paTV kana mutambi wekunze.",
    timeCapsuleCancelled: "Kapuseru kangava kakanzurwa.",
    timeCapsuleScheduled: "Kapuseru kangava kakarongwa!",
    timeCapsuleUpdated: "Kapuseru kangava kagadziridzwa.",
    toChat: "KuKutaura",
    toggleSignLanguagePip: "Chinja Pinda Mutauro Pip",
    toggleSubtitles: "Chinja masubtitle",
    translation: "Shanduro",
    trending: "Kuri Kuitika",
    tryAgain: "Edza Zvakare",
    unavailable: "Haipo",
    unlockScreen: "Vhura chidzitiro",
    unlockViaLevelOrCoinShop: "Vhura kuburikidza neDanho kana Mari Chitoro",
    unlockWithPin: "Vhura nePIN",
    unmute: "Bvisa kunyarara",
    upNext: "Inotevera",
    uploaded: "Yaiswa",
    verifiedCreator: "Mugadziri Akasimbiswa",
    verifyPinExtend: "Simbisa Pin neWedzera",
    videoEnded: "Vhidhiyo yapera",
    videoFailedToLoadCheckConnection: "Vhidhiyo yatadza kurodha. Tarisa kubatana kana rodha zvakare.",
    videoFramePreview: "Kuona furemu yevhidhiyo",
    videoIsNotReadyToCapture: "Vhidhiyo haina kugadzirira kutora.",
    videoLoopSaved: "Dzokorora yevhidhiyo yachengetwa.",
    videoMiniplayer: "Miniplayer yevhidhiyo",
    videoPaused: "Vhidhiyo yambomiswa",
    videoPaused_2: "Vhidhiyo yambomiswa.",
    videoPlaying: "Vhidhiyo iri kutamba",
    videoQuality: "Mhando yevhidhiyo",
    videoSceneXRay: "Vhidhiyo Scene X-Ray",
    videoSourceDoesNotAllowCanvas: "Kwakabva yevhidhiyo haibvumidzi kurekodha kwecanvas (CORS).",
    videoSourceIsRestrictedByCors: "Kwakabva yevhidhiyo yakaganhurirwa neCORS saka furemu haigone kutumirwa kunze.",
    viewOriginal: "Ona Yekutanga",
    viewReset: "Ona Gadzirisa Patsva",
    vocalsOffInstrumental: "Manzwi: Akadzimwa (Zviridzwa)",
    voiceActor: "Mutambi weIzwi",
    volume: "Vhoriyamu",
    waitingRoomActive: "Kamuri Yekumirira Inoshanda",
    watchFull: "Tarisa Zvese",
    watchLater: "Tarisa gare gare",
    watchOnKurotube: "Tarisa paKuroTube",
    watchPartyRoom: "Kamuri yeWatch Party",
    watching: "vachiona",
    webpCompact: "WebP (Diki)",
    willPauseAtEndOfEpisode: "Ichambomira pakupera kwechikamu",
    writeAComment: "Nyora mhinduro...",
    writeALiveChatMessage: "Nyora meseji yekutaura rarama...",
    xRayCardSuggestionNotFound: "Zano rekadhi reX-Ray harina kuwanikwa.",
    xRayCardSuggestionSentTo: "Zano rekadhi reX-Ray ratumirwa kumutsetse wekuongorora wemugadziri.",
    xRayCardTitleIsRequired: "Zita rekadhi reX-Ray rinodiwa.",
    xRayCardTitleMustBe: "Zita rekadhi reX-Ray rinofanira kuva mavara 80 kana mashoma.",
    xRayVideoInfo: "Ruzivo rweVhidhiyo yeX-Ray",
  },
  downloads: {
    allOfflineVideosRemoved: "Mavhidhiyo ese epasina indaneti abviswa",
    allOfflineVideosWereRemovedDownload: "Mavhidhiyo ese epasina indaneti abviswa. Dhaunirodha mavhidhiyo aunofarira kuti utarise pasina data renharembozha.",
    deleteAllDownloadedVideos: "Bvisa mavhidhiyo ese akadhawunirodhwa?",
    downloadPausedBecauseDownloadOverWi: "Kudhaunirodha kwambomiswa nekuti \"Dhaunirodha paWi-Fi chete\" yakabatidzwa pakubatana kwenharembozha.",
    downloaded: "Yadhaunirodhwa",
    downloads: "Madhaunirodha",
    fileSize: "Saizi yeFaira",
    formatCodec: "Fomati neCodec",
    free: "Mahara",
    internalAppStorage: "Kuchengetwa Kwemukati kweApp",
    loadingMoreDownloadedVideos: "Kuri kurodha mamwe mavhidhiyo akadhawunirodhwa...",
    manage: "Gadzirisa",
    noDownloadedVideosYet: "Hapana Mavhidhiyo Akadhawunirodhwa Parizvino",
    noOfflineVideosToPlay: "Hapana mavhidhiyo epasina indaneti ekutamba",
    offlineDemoDownloadsRestored: "Madhaunirodha edemo epasina indaneti adzorerwa",
    offlineFileDetails: "Zvinyorwa zveFaira reOffline",
    offlineVideoOptions: "Sarudzo dzevhidhiyo yepasina indaneti",
    playAll: "Tamba Zvese",
    playOfflineVideo: "Tamba Vhidhiyo yeOffline",
    playingOffline: "Kuri kutamba pasina indaneti",
    removeFromOfflineStorage: "Bvisa kubva paKuchengetwa Pasina Indaneti",
    restoreOfflineDemoCollection: "Dzosera Muunganidzwa weDemo weOffline",
    smartRecommendedDownloads: "Madhaunirodha Anokurudzirwa eSmart",
    storage: "Kuchengetwa",
    targetQuality: "Mhando Inotarisirwa",
    title: "Zita",
    videosBelowCanBePlayedAnytime: "Mavhidhiyo ari pazasi anogona kutambwa chero nguva pasina kubatana kweindaneti kana data renharembozha.",
    wiFiOnlyOn: "Wi-Fi Chete Yakabatidzwa",
    yesDeleteAll: "Hongu, Bvisa Zvese",
  },
  community: {
    attachment: "[Chinamatira]",
    add: "+ Wedzera",
    addWatchlist: "+ Wedzera Rondedzero",
    msg_1Hour: "+Awa 1",
    msg_30Coins: "+Mari 30",
    msg_1TapFill: "Zadza neKubata Kumwe",
    msg_100Completed: "100% zvapera",
    msg_15Seconds: "Masekondi 15",
    msg_2DaysAgo: "Mazuva 2 apfuura",
    msg_25VotingOptions: "Sarudzo dzekuvhota 2–5",
    msg_30Seconds: "Masekondi 30",
    msg_5DaysAgo: "Mazuva 5 apfuura",
    msg_5Seconds: "Masekondi 5",
    msg_60Seconds: "Masekondi 60",
    accept: "Gamuchira",
    acceptRequest: "Gamuchira chikumbiro",
    accountIsRestricted: "Akaunti yakavharirwa.",
    activeTitles: "Mazita Anoshanda",
    addAShortNoteOptional: "Wedzera katsamba kapfupi (zvingasarudzwa)...",
    addChannels: "Wedzera Migero",
    addPoll: "Wedzera vhoti",
    addToCategory: "Wedzera kuchikamu",
    addToPlaylist: "Wedzera kuRondedzero",
    addYourQuoteComment: "Wedzera mhinduro yako yekutora mashoko...",
    addedToWatchLater: "Zvawedzerwa kuOna Gare gare",
    airing: "ZVIRI KURATIDZWA",
    airingNow: "Zviri Kuratidzwa Ikozvino",
    allHours: "Maawa Ese",
    allSubscriptions: "Kunyoresa kwese",
    allowFollowersToParticipateBySending: "Bvumidza vateveri kuti vatore chikamu nekutumira zvinyorwa nemhinduro",
    allowFollowersToSubmitPostsIn: "Bvumidza vateveri kuti vatumire zvinyorwa muTabu rako reZvinyorwa",
    analytics: "Ongororo",
    animatedGifBannerUploaded: "Bhena reGIF rine mifananidzo yakaiswa!",
    animationAndSeriesCollectionsCuratedBy: "Miunganidzwa yemifananidzo inofamba nenhevedzano yakasarudzwa nemusiki.",
    animeSeries: "Anime / Nhevedzano",
    animeFanClubsCuratedTopicsChat: "Makirabhu evateveri veAnime, misoro yakasarudzwa, makamuri ekutaura nezviitiko zvekutarisa pamwe chete.",
    appearanceIdentityStudioLinks: "Chitarisiko, kuzivikanwa nemalink e studio",
    approved50Exp: "Zvabvumidzwa (+50 Exp)",
    archiveChat: "Chengeta hurukuro",
    attachImage: "Namatira mufananidzo",
    attachKurotubeVideo: "Namatira vhidhiyo yeKuroTube",
    attachPhoto: "Namatira pikicha",
    attachVideo: "Namatira vhidhiyo",
    attachedVideo: "Vhidhiyo yakabatanidzwa",
    attachment_2: "Chinamatira",
    audioDubbing: "Kudubha Inzwi",
    autoPublish: "Buditsa wega",
    autoPublishSchedule: "Hurongwa hweKubuditsa Wega",
    automaticallySyncedForEveryVideoAnd: "Zvinowiriraniswa zvoga pavhidhiyo yese neShort yaunoona.",
    avatarUpdated: "Mufananidzo wembiri yavandudzwa!",
    backToCircleDirectory: "Dzokera kuDhairekitori reDenderedzwa",
    backToMessagesList: "Dzokera kurondedzero yemameseji",
    backToProfileMenu: "Dzokera kuMenyu yeProfile",
    backToSeriesHub: "Dzokera kuHub yeNhevedzano",
    backToToday: "Dzokera kuNhasi",
    banFromCircle: "Rambidza muDenderedzwa",
    bannedMembers: "Nhengo Dzakavharirwa",
    bannerSafeArea: "Nzvimbo Yakachengeteka yeBhena",
    beFriendlyRespectFellowMembersNo: "Iva neushamwari \u0026 remekedza dzimwe nhengo\nHapana spoilers dzisina kunyorwa",
    beFriendlyAndRespectFellowMembers: "Iva neushamwari uye remekedza dzimwe nhengo.",
    blockUser: "Vhara mushandisi",
    bookmarkFavoriteTimestamp: "Maka nguva yaunofarira",
    bookmarkMomentStartSec: "Maka Kutanga kweNguva (masekondi)",
    braveSoulGoForgeThoseTrending: "Mweya wakashinga! Enda unogadzira iwo mhinduro dziri kufamba!",
    broadcasts: "nhepfenyuro",
    byPopularity: "Nekuzivikanwa",
    calendar: "Karenda",
    cannotSanctionTheCircleOwner: "Haugone kuranga muridzi weDenderedzwa.",
    cannotSendMessageDueToAn: "Haugone kutumira meseji nekuda kwekuvharirwa kuripo.",
    cannotStartAConversationBecauseOne: "Haugone kutanga hurukuro nekuti mumwe akavhara mumwe.",
    canvasIsUnavailableInNonBrowser: "Canvas haipo munzvimbo isiri bhurawuza.",
    capsuleTimezone: "Nguva yeCapsule",
    categories: "Zvikamu",
    categoriesMenu: "Menyu yezvikamu",
    categoriesOfChannels: "Zvikamu zvemigero",
    categorizeThisChannelForEasierAccess: "Isa mugero uyu muchikamu kuti uwane nyore",
    categoryDeleted: "Chikamu chadzimwa.",
    categoryFilter: "Sefa yechikamu:",
    categoryNameCannotBeEmpty: "Zita rechikamu harigone kuva risina chinhu.",
    categoryOptions: "Sarudzo dzechikamu",
    categoryTitle: "Musoro wechikamu...",
    categoryUpdated: "Chikamu chavandudzwa!",
    ch: "ch",
    changeBanner: "Chinja Bhena",
    changeWatchlistStatus: "Chinja mamiriro eRondedzero",
    channelBannerUpdated: "Bhena remugero ravandudzwa!",
    channelBio: "Nhoroondo yeMugero",
    channelBioMax3000Words: "Nhoroondo yemugero inosvika mazwi 3000",
    channelCategoriesUpdated: "Zvikamu zvemugero zvavandudzwa!",
    channelClub: "Kirabhu yeMugero",
    channelCommunityLinkCopiedToClipboard: "Chinongedzo yenharaunda yemugero yakopwa!",
    channelDisplayName: "Zita rinoratidzwa remugero",
    channelIdentity: "Kuzivikanwa kweMugero",
    channelLinkCopiedToClipboard: "Chinongedzo yemugero yakopwa!",
    channelName: "Zita reMugero",
    channelNameCannotBeEmpty: "Zita remugero harigone kuva risina chinhu",
    channelNotFound: "Mugero Hauwanikwe",
    channelSavedToCategory: "Mugero wachengetwa muchikamu!",
    channelUrl: "Kero yeMugero",
    channels: "migero",
    channelsSelected: "migero yakasarudzwa",
    channelsYouFollowAreHiddenFrom: "Migero yaunotevera yakavanzwa kune vashanyi",
    chatAttachment: "Chinamatira chehurukuro",
    chatRoomIsQuietSayHello: "Kamuri yekutaura yakanyarara. Kwazisa nhengo!",
    chatRoomModerationRules: "Kutonga kweKamuri yekutaura neMitemo",
    chatRooms: "Makamuri ekutaura",
    choosePhotoFromDevice: "Sarudza pikicha kubva mumudziyo",
    chooseVideoToSend: "Sarudza Vhidhiyo yekutumira",
    circleBanRemoved: "Kurambidzwa kweDenderedzwa kwabviswa.",
    circleCategory: "Chikamu cheDenderedzwa",
    circleInviteCode: "Kodhi yekukoka yeDenderedzwa",
    circleModerationSettingsSaved: "Zvirongwa zvekutonga Denderedzwa zvachengetwa!",
    circleName: "Zita reDenderedzwa",
    circleNameIsRequired: "Zita reDenderedzwa rinodiwa.",
    circleNotFound: "Denderedzwa harawanikwe.",
    circleOwnerCannotLeaveBeforeDeleting: "Muridzi weDenderedzwa haagone kubuda asati adzima kana kuendesa muridzi.",
    circleRules: "Mitemo yeDenderedzwa",
    circleRules1PerLine: "Mitemo yeDenderedzwa (1 pamutsetse)",
    circlesCommunities: "Madenderedzwa neNharaunda",
    claimEpisodeTranslationOrVoiceDubbing: "Tora mabasa ekushandura chikamu kana kudubha inzwi, isa track yako, uye uwane mibairo yesangano mushure mekubvumidzwa nemusiki.",
    claimedBy: "Zvatorwa na",
    classicBroadcastAlmanac: "Almanac yeNhepfenyuro Yekare",
    clipsMoments: "Zvikamu neNguva",
    closeComposer: "Vhara munyori",
    closeForm: "Vhara fomu",
    closeImage: "Vhara mufananidzo",
    closeOptions: "Vhara sarudzo",
    closePreview: "Vhara Tarisiro",
    collapseReplies: "Dzikisa mhinduro",
    collectionOfVideosYouHaveLiked: "Muunganidzwa wemavhidhiyo awafarira.",
    commentCannotBeEmpty: "Mhinduro haigone kuva isina chinhu.",
    commentOptions: "Sarudzo dzemhinduro",
    commentsDanmaku: "Mhinduro / Danmaku",
    commentsAreTurnedOffByThe: "Mhinduro dzadzimwa nemusiki wevhidhiyo ino.",
    communityRequested: "Zvakumbirwa nenharaunda",
    communityScoreDistribution: "Kugoverwa kweZvibodzwa zveNharaunda",
    communitySettings: "Zvirongwa zvenharaunda",
    completed: "Zvapera",
    connectedLinks: "Malink Akabatanidzwa",
    contextNoteOrTranslationStyle: "Katsamba kemamiriro kana maitiro ekushandura...",
    contributionNotFound: "Mupiro hauwanikwe.",
    contributionsAreDisabledByTheVideo: "Mipiro yakadzimwa nemuridzi wevhidhiyo.",
    conversationArchived: "Hurukuro yachengetwa.",
    conversationNotFound: "Hurukuro haiwanikwe.",
    conversations: "Hurukuro",
    copyInviteCode: "Kopa kodhi yekukoka",
    create: "Gadzira",
    createCategory: "Gadzira chikamu",
    createCircle: "Gadzira Denderedzwa",
    createGroup: "Gadzira Boka",
    createGroupChat: "Gadzira hurukuro yeboka",
    createGroupChatMax50: "Gadzira Hurukuro yeBoka (Kusvika 50)",
    createNewChatRoom: "Gadzira Kamuri Idzva yekutaura",
    createNewCommunityCircle: "Gadzira Denderedzwa Idzva reNharaunda",
    createNewPlaylist: "Gadzira rondedzero itsva",
    createPoll: "Gadzira vhoti",
    createPoll_2: "Gadzira Vhoti",
    createPost: "Gadzira chinyorwa",
    createTrackQuest: "Gadzira Basa reTrack",
    createYourFirstCircleForAnime: "Gadzira Denderedzwa rako rekutanga reanime, misoro yekukurukura, kana makirabhu evateveri vemigero!",
    creatorViewerOnKurotube: "Musiki nemuoni paKuroTube.",
    creatorLiveStreamsWillAppearHere: "Nhepfenyuro dzemusiki dzicharatidzwa pano dzoga.",
    creatorQuickTemplates: "Matemplate Anokurumidza eMusiki",
    curatedMultiSeasonEpisodesAutoTracked: "Zvikamu zvemwaka yakawanda zvakasarudzwa, kufambira mberi kunoteverwa zvoga, nekutonga rondedzero.",
    curatedVideoAndAnimationCreatorOn: "Musiki wevhidhiyo nemifananidzo inofamba akasarudzwa paKuroTube.",
    daytime: "Masikati",
    decline: "Ramba",
    declineRequest: "Ramba chikumbiro",
    deleteCategory: "Dzima chikamu",
    deleteComment: "Dzima mhinduro",
    deleteMessage: "Dzima meseji",
    deletePost: "Dzima Chinyorwa",
    demoteToMember: "Dzikisa kuva nhengo",
    describeTheFocusOfThisCircle: "Tsanangura chinotariswa neDenderedzwa iri...",
    directMessages: "Mameseji Akananga",
    discoverSeries: "Tsvaga Nhevedzano",
    discussion: "Hurukuro",
    discussionPosted: "Hurukuro yatumirwa!",
    dislikeComment: "Sada mhinduro",
    dismissCard: "Rasa kadhi",
    doesNotMeetSyncOrAudio: "Haisati yasangana nemhando yekuwiriranisa kana inzwi.",
    downloadPausedBecauseDownloadOverWi: "Kudhawunirodha kwambomira nekuti \"Dhawunirodha paWi-Fi chete\" kwakabatidzwa panetiweki yenharembozha.",
    downloadPausedBecauseDownloadOverWi_2: "Kudhawunirodha kwambomira nekuti modhi ye\"Dhawunirodha paWi-Fi chete\" iri kushanda panetiweki yenharembozha.",
    downloadPngMemoryCard: "Dhawunirodha kadhi rendangariro rePNG",
    downloadVideoSaveOffline: "Dhawunirodha Vhidhiyo (Chengeta Pasina Indaneti)",
    dropped: "Zvasiyiwa",
    dubbingAudioFormatMustBeMp3: "Mafomati einzwi rekudubha anofanira kuva .mp3, .wav, .ogg, .webm, .m4a, kana .mp4.",
    dynamicPost: "Chinyorwa Chine Simba",
    earlier: "Pakutanga",
    editCategory: "Gadzirisa chikamu",
    editCategory_2: "Gadzirisa Chikamu",
    editChannel: "Gadzirisa Mugero",
    editMessage: "Gadzirisa meseji",
    editPost: "Gadzirisa chinyorwa",
    editPost_2: "Gadzirisa Chinyorwa",
    editTimeCapsule: "Gadzirisa Capsule yeNguva",
    edited: "zvagadziriswa",
    editingMessage: "Kugadzirisa meseji...",
    emojiReaction: "Kuita kweEmoji",
    enterACircleInviteCode: "Isa kodhi yekukoka yeDenderedzwa.",
    episodeTitleAndReferenceVideoAre: "Musoro wechikamu nevhidhiyo yereferensi zvinodiwa.",
    episodes: "zvikamu",
    episodesWatched: "zvikamu zvatariswa",
    eventNotFound: "Chiitiko hachina kuwanikwa.",
    eventTitle: "Musoro weChiitiko",
    exampleMangaSpoilers: "muenzaniso: manga-spoilers",
    exampleMechaAnimeFanClub: "Muenzaniso: Kirabhu yeVateveri veMecha Anime",
    exampleSpecialEpisodeWatchParty: "Muenzaniso: Mutambo Wekutarisa Chikamu Chakakosha",
    exploreCircles: "Ongorora Madenderedzwa",
    exploreVideos: "Ongorora Mavhidhiyo",
    failedToCreateCircle: "Kutadza kugadzira Denderedzwa.",
    failedToCreateEvent: "Kutadza kugadzira chiitiko.",
    failedToCreateGroup: "Kutadza kugadzira boka.",
    failedToCreateQuestRequest: "Kutadza kugadzira chikumbiro chebasa.",
    failedToCreateRoom: "Kutadza kugadzira kamuri.",
    failedToExportMemoryCard: "Kutadza kutumira kadhi rendangariro.",
    failedToGenerateMemoryPng: "Kutadza kugadzira PNG yendangariro.",
    failedToImportPlaylistsJson: "Kutadza kuunza JSON yemarondedzero.",
    failedToInitialize2dCanvasContext: "Kutadza kutanga mamiriro e2D Canvas.",
    failedToPostSeriesDiscussion: "Kutadza kutumira hurukuro yenhevedzano.",
    failedToProcessAvatar: "Kutadza kugadzirisa mufananidzo wembiri: ",
    failedToProcessBanner: "Kutadza kugadzirisa bhena: ",
    failedToProcessQuestClaim: "Kutadza kugadzirisa kutora basa.",
    failedToQuoteRepost: "Kutadza kutora mashoko nekutumirazve.",
    failedToRenderMemoryCardPreview: "Kutadza kuratidza tarisiro yekadhi rendangariro.",
    failedToRepost: "Kutadza kutumirazve.",
    failedToSavePost: "Kutadza kuchengeta chinyorwa.",
    failedToSaveProfile: "Kutadza kuchengeta mbiri",
    failedToSaveSettings: "Kutadza kuchengeta zvirongwa.",
    failedToSendChatRoomMessage: "Kutadza kutumira meseji yekamuri yekutaura.",
    failedToSendComment: "Kutadza kutumira mhinduro.",
    failedToSendMessage: "Kutadza kutumira meseji.",
    failedToSendToThisUser: "Kutadza kutumira kumushandisi uyu.",
    failedToShareVideoToChat: "Kutadza kugovana vhidhiyo kuhurukuro.",
    failedToUnfollow: "Kutadza kurega kutevera",
    failedToUpdateFollowStatus: "Kutadza kuvandudza mamiriro ekutevera",
    failedToUpdateMembership: "Kutadza kuvandudza nhengo.",
    failedToUpdateWatchlist: "Kutadza kuvandudza rondedzero.",
    fanForum: "Foramu yeVateveri",
    fanForumOpenFollowersCanAlso: "Foramu yeVateveri Yakavhurika — vateveri vanogonawo kugadzira zvinyorwa.",
    featuredAnimatedSeriesOnKurotube: "Nhevedzano ine mifananidzo inofamba yakasarudzwa paKuroTube.",
    featuredPostPinnedToTop: "Chinyorwa chakasarudzwa chakanamirwa pamusoro",
    flashbackOfWatchedVideosMomentClips: "Kuyeuka kwemavhidhiyo akatariswa, zvikamu zvenguva nemabheji kubva kumakore apfuura",
    followAtLeast1SeriesFirst: "Tevedza nhevedzano 1 kutanga kuti utumire hurongwa kukarenda yako (.ics).",
    followCreatorsFirstToAddThem: "Tevedza vasiki kutanga kuti uvawedzere kuchikamu.",
    followThisChannel: "tevera mugero uyu",
    followYourFavoriteCreatorsBelowSo: "Tevedza vasiki vaunofarira pazasi kuti vaonekwe murondedzero yako yekunyoresa nezvikamu.",
    followedChannelsHaveNoVideoUploads: "Migero inoteverwa haina mavhidhiyo akaiswa.",
    followerDiscussionForum: "Foramu yeHurukuro yeVateveri",
    followerPostsEnabled: "Zvinyorwa zvevateveri zvabatidzwa",
    followersFollowingListIsPrivatePer: "Rondedzero yevateveri nevateverwi yakavanzika maererano nezvirongwa zvekuvanzika.",
    followingSeries: "Kutevera nhevedzano!",
    fullSchedule: "Hurongwa Huzere",
    gallery: "Garari",
    generalTopic: "Musoro Mukuru",
    generateNewCode: "Gadzira kodhi itsva",
    group: "Boka",
    groupChat: "Hurukuro yeBoka",
    groupChatNameIsRequired: "Zita rehurukuro yeboka rinodiwa.",
    groupChatName: "Zita rehurukuro yeboka...",
    groupChatsSupportUpTo50: "Hurukuro dzeboka dzinotsigira nhengo dzinosvika 50.",
    haveAnInviteCodeEnterCode: "Une kodhi yekukoka? Isa kodhi...",
    hideFollowingList: "Vanza Rondedzero yeVateverwi",
    hideSceneStrip: "Vanza Mutsetse weZviitiko",
    hideSpoilers: "Vanza Spoilers",
    highQualityAnimationMusicVideoAnd: "Mugero wemifananidzo inofamba yemhando yepamusoro, mavhidhiyo emimhanzi, nemafirimu akazvimirira.",
    history: "Nhoroondo",
    historyOptions: "Sarudzo dzenhoroondo",
    image: "Mufananidzo",
    imagePreview: "Tarisiro yemufananidzo",
    importJson: "Unza JSON",
    inProgress: "Zviri Kuitika",
    incognitoModeIsActiveCurrentWatches: "Modhi yeIncognito iri kushanda: kutarisa kwazvino nezvinhu zvePrivate Vault hazvimbo wedzerwa kuNdangariro.",
    incomingMessageRequests: "Zvikumbiro zveMameseji Zvinopinda",
    independentCreativeChannelOnKurotubeShowcasing: "Mugero wakazvimirira wekugadzira paKuroTube unoratidza mifananidzo inofamba yepakutanga, mavhidhiyo emimhanzi eJ-pop, mafirimu ekuseri kwezviitiko, nemabasa ekuona akasarudzika.",
    interactionVisibility: "Kudyidzana neKuonekwa",
    invalidChatRoomName: "Zita rekamuri yekutaura risiri iro.",
    invalidReleaseTime: "Nguva yekuburitsa isiri iyo.",
    invalidSeasonForThisSeries: "Mwaka usiriwo wenhevedzano ino.",
    inviteCodeIsInvalidOrExpired: "Kodhi yekukoka haisi iyo kana yapera.",
    inviteCodeUpdated: "Kodhi yekukoka yavandudzwa.",
    isNotSomeoneYouFollowAccept: "haasi munhu waunotevera. Gamuchira chikumbiro chemeseji?",
    isTyping: "ari kunyora...",
    join: "Joinha",
    joinRequestSentToModerators: "Chikumbiro chekujoinha chatumirwa kuvatungamiriri!",
    joinRequests: "Zvikumbiro zvekujoinha",
    joinRoom: "Joinha Kamuri",
    joinThisCircleFirstToSend: "Joinha Denderedzwa iri kutanga kuti utumire mameseji.",
    joinedOnOct142025: "Wakajoinha paOct 14, 2025",
    k: "K",
    kickMember: "Dzinga nhengo",
    kidsProfileName: "Zita reprofile yevana...",
    kurotubeStickers: "Zvinamatira zveKuroTube",
    kurotubeUser: "Mushandisi weKuroTube",
    languageAndSubtitleSupportIsAvailable: "Rutsigiro rwemutauro nemazwi epasi pechidzitiro rwuripo muIndonesian, Chirungu (Isu), Chirungu (UK), Japanese, Korean, Mandarin, Español, Français, Deutsch, Português, Arabic, Thai, Tiếng Việt, neRussian.",
    languageAndTrackLabelAreRequired: "Mutauro nechiratidzo chetrack zvinodiwa.",
    languageCodeIsRequired: "Kodhi yemutauro inodiwa.",
    latest: "Zvichangoburwa",
    latestAnimation: "Mifananidzo Inofamba Ichangoburwa",
    levelTier: "Chikamu cheLevel",
    library: "Raibhurari",
    liked: "Zvafarira",
    likedClip: "Chikamu Chafarira",
    likedVideos: "Mavhidhiyo afarira",
    likedVideos_2: "Mavhidhiyo Afarira",
    linkCopied: "Chinongedzo yakopwa!",
    linkVideo: "Batanidza vhidhiyo",
    links: "Malink",
    loadingChannel: "Kurodha Mugero...",
    loadingCircle: "Kurodha Denderedzwa...",
    loadingCircles: "Kurodha Madenderedzwa...",
    loadingComments: "Kurodha mhinduro...",
    loadingMemoriesArchive: "Kurodha dura rendangariro...",
    loadingQuestBoard: "Kurodha bhodhi rebasa...",
    loadingSchedule: "Kurodha hurongwa...",
    loadingSeries: "Kurodha nhevedzano...",
    m: "M",
    managePlaylistsInStudio: "Tonga Marondedzero muStudio",
    markAsSpoiler: "Maka seSpoiler",
    markCommentAsSpoiler: "Maka mhinduro se spoiler",
    markWatched: "Maka seZvatariswa",
    maximum9ImagesPerPost: "Mifananidzo inosvika 9 pachinyorwa.",
    maximumGifFileSizeIs15: "Saizi huru yefaira reGIF ini15 MB",
    member: "Nhengo",
    memberBannedFromCircle: "Nhengo yavharirwa muDenderedzwa.",
    memberKicked: "Nhengo yadzingwa.",
    members: "Nhengo",
    membersList: "Rondedzero yeNhengo",
    memoriesCategoryFilter: "Sefa yechikamu chendangariro",
    memoriesTimezone: "Nguva yendangariro",
    memoryCardIsReadyToShare: "Kadhi rendangariro ragadzirira kugovanwa!",
    memoryCardSharingCancelled: "Kugovana kadhi rendangariro kwakanzurwa.",
    message: "Meseji",
    messageFilteredSmartFilterBlockedWords: "Meseji yasefa (Akangwara Sefa / Mazwi Akavharirwa) — Tinya kuratidza",
    messageRequestAccepted: "Chikumbiro chemeseji chagamuchirwa!",
    messageRequestDeclined: "Chikumbiro chemeseji charambwa.",
    messageUpdated: "Meseji yavandudzwa.",
    more: "zvimwe",
    moreInfo: "Rumwe Ruzivo",
    moreOptions: "Dzimwe sarudzo",
    mostRelevant: "Zvinonyanya kukosha",
    mostVideos: "Mavhidhiyo akawanda",
    mostViewed: "Zvatariswa zvakanyanya",
    music: "Mimhanzi",
    muteChatNotifications: "Nyararidza zviziviso zvehurukuro",
    muteRemoved: "Kunyararidza kwabviswa.",
    muteUser: "Nyararidza Mushandisi",
    myCircles: "Madenderedzwa Angu",
    myClip: "Chikamu Changu",
    mySubmissions: "Zvandatumira",
    new1On1Chat: "Hurukuro Idzva ye1-pa-1",
    newCategory: "Chikamu chitsva",
    newCategory_2: "Chikamu Chitsva",
    newCategoryCreated: "Chikamu chitsva chagadzirwa!",
    newPlaylist: "Rondedzero Itsva",
    newPost: "Chinyorwa Chitsva",
    newRoom: "Kamuri Idzva",
    newestReleases: "Zvaburitswa Zvichangoburwa",
    next: "Inotevera",
    nextDate: "Zuva rinotevera",
    nextDay: "Zuva rinotevera",
    nextMonth: "Mwedzi unotevera",
    next_2: "Inotevera:",
    night: "Husiku",
    noCategoriesYetTapNewCategory: "Hapana zvikamu. Tinya \"+ Chikamu chitsva\" kuti ugadzire chimwe.",
    noChannelCategoriesYet: "Hapana zvikamu zvemigero.",
    noChannelsInThisCategoryYet: "Hapana migero muchikamu chino.",
    noCirclesFoundYet: "Hapana Madenderedzwa awanikwa",
    noCommentsYetBeTheFirst: "Hapana mhinduro. Iva wekutanga kutaura!",
    noCommentsYetBeTheFirst_2: "Hapana mhinduro. Iva wekutanga!",
    noConversationsInThisTabYet: "Hapana hurukuro muTabu ino.",
    noDiscussionsYet: "Hapana hurukuro.",
    noEpisodesAddedToThisSeason: "Hapana zvikamu zvakawedzerwa kumwaka uno.",
    noFollowedChannelsYet: "Hapana Migero Inoteverwa",
    noHistoryMatchesYourFilters: "Hapana nhoroondo inoenderana nemasefa ako.",
    noLiveStreamsRightNow: "Hapana Nhepfenyuro Dziripo Ikozvino",
    noMatchingCategories: "Hapana zvikamu zvinoenderana.",
    noMatchingSeriesFound: "Hapana nhevedzano inoenderana yawanikwa.",
    noMessagesYet: "Hapana mameseji",
    noMessagesYetStartAConversation: "Hapana mameseji. Tanga hurukuro kana govana vhidhiyo yaunofarira!",
    noPostsInThisCategoryYet: "Hapana zvinyorwa muchikamu chino.",
    noPostsInThisCircleYet: "Hapana zvinyorwa muDenderedzwa iri.",
    noRequestsMatchingThisFilter: "Hapana zvikumbiro zvinoenderana nesefa ino.",
    noScheduledEpisodesMatchThisFilter: "Hapana zvikamu zvakarongwa zvinoenderana nesefa ino.",
    noSpamHarmfulLinksOrUnmarked: "Hapana spam, malink ane njodzi, kana spoilers dzisina kunyorwa.",
    noVideos: "Hapana Mavhidhiyo",
    noVideosInThisCollectionYet: "Hapana mavhidhiyo mumuunganidzwa uno.",
    noVideosToPlay: "Hapana mavhidhiyo ekutamba",
    noWatchActivityYet: "Hapana chiitiko chekutarisa.",
    noWatchPartyEventsScheduledYet: "Hapana zviitiko zveWatch Party zvakarongwa.",
    noWatchlistItemsInThisStatus: "Hapana zvinhu zverondedzero mumamiriro aya.",
    none: "Hapana",
    notAuthorizedToDeleteThisMessage: "Hauna mvumo yekudzima meseji ino.",
    notAuthorizedToEditThisPost: "Hauna mvumo yekugadzirisa chinyorwa ichi.",
    notificationPreferenceUpdated: "Sarudzo yezviziviso yavandudzwa.",
    off0s: "Kudzima (0s)",
    offAir: "Kunze kweMhepo",
    oldestReleases: "Zvaburitswa Zvekare",
    onKurotube: "paKuroTube",
    onAir: "PA-MHEPO",
    ongoing: "Zviri Kuenderera",
    onlyCreatorsOrAdminsCanManage: "Vasiki chete kana vatungamiriri vanogona kutonga nhevedzano.",
    onlyTheCircleOwnerCanChange: "Muridzi weDenderedzwa chete anogona kushandura mabasa evatungamiriri.",
    onlyTheCircleOwnerOrModerators: "Muridzi weDenderedzwa chete kana vatungamiriri vanogona kuita chiito ichi.",
    onlyTheClaimerOrAnAdmin: "Mutori chete kana mutungamiriri anogona kusunungura kutora uku.",
    onlyTheVideoOwnerCanChange: "Muridzi wevhidhiyo chete anogona kushandura mvumo yemipiro.",
    onlyTheVideoOwnerOrAn: "Muridzi wevhidhiyo chete kana mutungamiriri anogona kubvumidza/kuramba mupiro uyu.",
    openHistory: "Vhura Nhoroondo",
    openVideoDetails: "Vhura Zvakadzama zveVhidhiyo",
    originalPostNotFound: "Chinyorwa chepakutanga hachina kuwanikwa.",
    pauseHistory: "Mbomira Nhoroondo",
    pendingApproval: "Zvakamirira Kubvumidzwa",
    personalized: "Zvakagadzirirwa Iwe",
    photo: "Pikicha",
    photoGallery: "Garari rePikicha",
    pin: "Pin",
    pinChat: "Pin hurukuro",
    pinPost: "Pin chinyorwa",
    planToWatch: "Ronga Kuona",
    playAll: "Tamba Zvese",
    playInShorts: "Tamba muShorts",
    playNow: "Tamba Ikozvino",
    playlistMenu: "Menyu yeRondedzero",
    playlistName: "Zita rerondedzero...",
    playlistOptions: "Sarudzo dzerondedzero",
    playlistTitle: "Musoro weRondedzero",
    playlistsExportedToJson: "Marondedzero atumirwa kuJSON!",
    pleaseSignInFirstToSave: "Ndokumbira pinda kutanga kuti uchengete kurondedzero.",
    pleaseSignInFirstToSubmit: "Ndokumbira pinda kutanga kuti utumire mupiro.",
    pleaseSignInFirst: "Ndokumbira pinda kutanga.",
    pleaseSignInToFollowThis: "Ndokumbira pinda kuti utevere nhevedzano ino.",
    pleaseSignInToMarkEpisodes: "Ndokumbira pinda kuti umake zvikamu.",
    pleaseSignInToSubmitA: "Ndokumbira pinda kuti utumire chiyero.",
    pollNotFound: "Vhoti haiwanikwe.",
    postContainsSpoilers: "Chinyorwa Chine Spoilers",
    postContentCannotBeEmpty: "Zviri muchinyorwa hazvigone kuva zvisina chinhu.",
    postDeleted: "Chinyorwa chadzimwa.",
    postLinkCopiedToClipboard: "Chinongedzo yechinyorwa yakopwa",
    postLinkCopied: "Chinongedzo yechinyorwa yakopwa!",
    postNewQuest: "Tumira Basa Idzva",
    postNotFound: "Chinyorwa hachina kuwanikwa.",
    postOptions: "Sarudzo dzechinyorwa",
    postPinnedToTopOfFeed: "Chinyorwa chakanamirwa pamusoro pefeed",
    postPinned: "Chinyorwa chakanamirwa.",
    postScheduledForAutomaticPublishing: "Chinyorwa chakarongerwa kubudiswa zvoga.",
    postUpdated: "Chinyorwa chavandudzwa.",
    posting: "Kutumira...",
    posts: "Zvinyorwa",
    prev: "Yapfuura",
    previousDate: "Zuva rakapfuura",
    previousDay: "Zuva rakapfuura",
    previousMonth: "Mwedzi wapfuura",
    privateApprovalCode: "Yakavanzika (Kubvumidzwa / Kodhi)",
    privateFollowingList: "Rondedzero Yakavanzika yeVateverwi",
    privateVideos: "Mavhidhiyo Akavanzika",
    profileAndChannelUpdated: "Mbiri nemugero zvavandudzwa!",
    publicInstantJoin: "Yeruzhinji (Kujoinha Pakarepo)",
    publicOpenForum: "Yeruzhinji • Foramu Yakavhurika",
    publicVideos: "Mavhidhiyo eruzhinji",
    publish: "Buditsa",
    publishEvent: "Buditsa Chiitiko",
    publishFailed: "Kubuditsa Kwatadza",
    publishRequest: "Buditsa Chikumbiro",
    questBoard: "Bhodhi reBasa",
    questClaimReleased: "Kutora basa kwasunungurwa.",
    questClaimedSubmitYourTrack: "Basa ratorwa! Tumira track yako.",
    questRequestPublished: "Chikumbiro chebasa chabuditswa!",
    quoteRepostPublished: "Kutora mashoko nekutumirazve kwabuditswa!",
    ratingScoreMustBeBetween1: "Chibodzwa chechiyero chinofanira kuva pakati pe1 ne10.",
    ratings: "zviyero",
    recentConversations: "Hurukuro Dzichangoburwa",
    recentlyAdded: "Zvichangowedzerwa",
    recentlyFollowed: "Zvichangoteverwa",
    recentlySubscribed: "Zvichangonyoreswa",
    referenceVideoNotFoundInDatabase: "Vhidhiyo yereferensi haina kuwanikwa mudhatabhesi.",
    refreshMemories: "Vandudza ndangariro",
    rejectionNote: "Katsamba rekuramba:",
    relatedZone: "Nzvimbo Inoenderana",
    releaseCalendar: "Karenda yekuburitsa",
    releaseScheduleNotFound: "Hurongwa hwekuburitsa hahunawanikwe.",
    release: "Burutsa:",
    released: "Zvaburitswa",
    remind: "Yeuchidza",
    remindMe: "Ndiyeuchidze",
    reminded: "Zvayeuchidzwa",
    reminderEnabledYouWillBeNotified: "Chiyeuchidzo chabatidzwa! Uchaziviswa kana chaburitswa.",
    reminderRemoved: "Chiyeuchidzo chabviswa.",
    reminderTurnedOff: "Chiyeuchidzo chadzimwa.",
    removeAttachedVideo: "Bvisa vhidhiyo yakabatanidzwa",
    removeFromHistory: "Bvisa munhoroondo",
    removeFromHistory_2: "Bvisa muNhoroondo",
    removeLink: "Bvisa chinongedzo",
    removeNewImage: "Bvisa mufananidzo mutsva",
    removeOption: "Bvisa sarudzo",
    removedFromWatchHistory: "Zvabviswa munhoroondo yekutarisa",
    removedFromWatchLater: "Zvabviswa muOna Gare gare",
    reply: "Pindura",
    replyAdded: "Mhinduro yawedzerwa",
    replyToMessage: "Pindura meseji",
    replyingTo: "Kupindura kuna",
    reportCircle: "Taura Denderedzwa",
    reportMessage: "Taura meseji",
    reportPost: "Taura Chinyorwa",
    repost: "Tumirazve",
    repostPreview: "Tarisiro yekutumirazve",
    repostedToFeed: "Zvatumirwazve kufeed!",
    requestDeclined: "Chikumbiro charambwa.",
    requestNotFound: "Chikumbiro hachina kuwanikwa.",
    requestToJoin: "Kumbira Kujoinha",
    resetDraft: "Gadzirisa patsva dhirafu",
    resetDraft_2: "Gadzirisa Patsva Dhirafu",
    resumeHistory: "Tangazve Nhoroondo",
    rsvpCancelled: "RSVP yakanzurwa.",
    rules1PerLine: "Mitemo (1 pamutsetse)",
    saveChanges: "Chengeta Shanduko",
    saveChannelToCategory: "Chengeta mugero kuchikamu",
    saveChannelTo: "Chengeta mugero ku...",
    saveToWatchLater: "Chengeta kuOna Gare gare",
    savedOffline: "Zvachengetwa pasina indaneti",
    savedPlaylistsArePrivate: "Marondedzero Akachengetwa Akavanzika",
    savedTitles: "Mazita Akachengetwa",
    savedToWatchLater: "Zvachengetwa kuOna Gare gare",
    scheduleAsTimeCapsuleConfidentialUntil: "Ronga seCapsule yeNguva (Yakavanzika kusvika pakuvhurwa)",
    schedulePost: "Ronga chinyorwa",
    scheduleRelease: "Ronga Kuburitsa",
    scheduleWatchParty: "Ronga Ona Bato",
    searchCategories: "Tsvaga zvikamu",
    searchCategories_2: "Tsvaga zvikamu...",
    searchCategory: "Tsvaga chikamu",
    searchCircleNameOrTopic: "Tsvaga zita reDenderedzwa kana #musoro...",
    searchConversations: "Tsvaga hurukuro",
    searchConversations_2: "Tsvaga hurukuro...",
    searchInChat: "Tsvaga muhurukuro",
    searchKurotubeVideosToAttach: "Tsvaga mavhidhiyo eKuroTube ekunamatira...",
    searchMessagesOrVideoTitles: "Tsvaga mameseji kana mazita emavhidhiyo...",
    searchNameOrUsername: "Tsvaga zita kana @zita remushandisi...",
    searchPosts: "Tsvaga zvinyorwa",
    searchPostsOrTopics: "Tsvaga zvinyorwa kana misoro...",
    searchSeriesOrTag: "Tsvaga nhevedzano kana #tegi...",
    searchUsersToDm: "Tsvaga vashandisi veDM...",
    searchVideoOrLanguage: "Tsvaga vhidhiyo kana mutauro...",
    searchVideoTitle: "Tsvaga musoro wevhidhiyo...",
    searchVideoTitlesOrCreatorsIn: "Tsvaga mazita emavhidhiyo kana vasiki munhoroondo...",
    seasonNotFound: "Mwaka hauwanikwe.",
    seasonTitleIsRequired: "Musoro wemwaka unodiwa.",
    seasonsArchiveWatchlist: "Dura reMwaka neRondedzero",
    selectAVideoForWatchParty: "Sarudza vhidhiyo yeWatch Party.",
    selectAtLeast1OtherMember: "Sarudza imwe nhengo 1 kuti ugadzire hurukuro yeboka.",
    selectOrStartAChat: "Sarudza kana Tanga Hurukuro",
    selectVideo: "Sarudza Vhidhiyo",
    sendMessage: "Tumira meseji",
    sendRealTime1On1: "Tumira mameseji e1-pa-1 enguva chaiyo kana gadzira mapoka anosvika nhengo 50 nekugovana mavhidhiyo eKuroTube.",
    sendRoomMessage: "Tumira meseji yekamuri",
    seriesCatalog: "Katalogi yeNhevedzano",
    seriesNotFound: "Nhevedzano haiwanikwe.",
    seriesSpotlight: "CHIEDZA CHENHEVEDZANO",
    seriesTitleIsRequired: "Musoro wenhevedzano unodiwa.",
    seriesLevelDiscussionIsSeparateFrom: "Hurukuro yepadanho renhevedzano yakasiyana nemhinduro dzechikamu chimwe chete nedanmaru.",
    shareAClipAnimeTheoryOr: "Govana chikamu, dzidziso yeanime, kana vandudza yako inotevera...",
    shareAPreviewTheoryOrNext: "Govana tarisiro, dzidziso, kana vandudza inotevera...",
    shareAnnouncementsProductionClipsOrQuestions: "Govana zviziviso, zvikamu zvekugadzira, kana mibvunzo...",
    shareLink: "Govana Chinongedzo",
    shareMemoryCard: "Govana kadhi rendangariro",
    sharePost: "Govana chinyorwa",
    shareTheoriesOrSeriesLevelReview: "Govana dzidziso kana ongororo yepadanho renhevedzano...",
    shareToDynamicPostsFeed: "Govana kuFeed yeZvinyorwa Zvine Simba",
    shareVideoLink: "Govana Chinongedzo yeVhidhiyo",
    shareVideoToChatPost: "Govana Vhidhiyo kuHurukuro / Chinyorwa",
    showAllCategories: "Ratidza Zvikamu Zvese",
    showOrHideSceneStrip: "Ratidza kana vanza mutsetse wezviitiko",
    shows: "Zviratidzo",
    signInToClaimRequests: "Pinda kuti utore zvikumbiro.",
    signInToCreateAPlaylist: "Pinda kuti ugadzire rondedzero.",
    signInToCreateASubtitle: "Pinda kuti ugadzire chikumbiro chemazwi epasi pechidzitiro/kudubha.",
    signInToDiscussThisSeries: "Pinda kuti ukurukure nhevedzano ino.",
    signInToEnableReleaseReminders: "Pinda kuti ubatidze zviyeuchidzo zvekuburitsa.",
    signInToExportFollowedSeries: "Pinda kuti utumire karenda yenhevedzano inoteverwa.",
    signInToFollowThisSeries: "Pinda kuti utevere nhevedzano ino.",
    signInToLikePosts: "Pinda kuti ufarire zvinyorwa.",
    signInToManageYourWatchlist: "Pinda kuti utonge Rondedzero yako",
    signInToMarkEpisodeProgress: "Pinda kuti umake kufambira mberi kwechikamu.",
    signInToRateThisSeries: "Pinda kuti uyere nhevedzano ino.",
    signInToReviewContributions: "Pinda kuti uongorore mipiro.",
    signInToSave: "Pinda kuti uchengete",
    signInToSaveToWatch: "Pinda kuti uchengete kuOna Gare gare",
    signInToSaveToYour: "Pinda kuti uchengete kurondedzero yako.",
    signInToSendVideosTo: "Pinda kuti utumire mavhidhiyo kuhurukuro dzakananga kana dzeboka.",
    signInToSharePosts: "Pinda kuti ugovane zvinyorwa.",
    signInToUpvoteRequests: "Pinda kuti uvhotere zvikumbiro.",
    signInToUpvote: "Pinda kuti uvhote.",
    signInToViewFollowedChannels: "Pinda kuti Uone Migero Inoteverwa",
    signInToVoteInPolls: "Pinda kuti uvhote mumavhoti.",
    signInToYourKurotubeAccount: "Pinda muakaunti yako yeKuroTube kuti utumire mameseji akananga uye ujoinhe hurukuro dzeboka dzenguva chaiyo.",
    simulcastReleaseCalendar: "Karenda yekuburitsa yeSimulcast",
    slowModeSeconds: "Modhi Inononoka (masekondi)",
    sortBy: "Ronga na",
    start1On1Chat: "Tanga Hurukuro ye1-pa-1",
    startWatchingAnyVideoOrShort: "Tanga kuona chero vhidhiyo kana Pfupi — chiitiko chako chicharatidzwa pano.",
    startsAt: "Inotanga pa",
    subProfileWithKidFriendlyContent: "Sub-mbiri ine sefa yezviri muvana",
    submitTrack: "Tumira Track",
    subscriptionOptions: "Sarudzo dzekunyoresa",
    subscriptionsExportedToOpml: "Kunyoresa kwatumirwa kuOPML",
    subscriptionsFeed: "Feed yeKunyoresa",
    subtitleDubbingQuestBoard: "Bhodhi reBasa reMazwi epasi peChidzitiro neKudubha",
    subtitleFileHasNoValidDialogue: "Faira remazwi epasi pechidzitiro harina nhaurirano dzinoshanda.",
    subtitleFormatMustBeVttSrt: "Mafomati emazwi epasi pechidzitiro anofanira kuva .vtt, .srt, kana .ass/.ssa.",
    tapAnyHighlightedDateToInspect: "Tinya chero zuva rakajekeswa kuti uongorore zvaburitswa",
    tapCardForProfileFullCatalog: "Tinya kadhi kuti uone mbiri nekatalogi izere",
    targetEpisode: "Chikamu Chakanangwa",
    targetUserNotFound: "Mushandisi akanangwa haawanikwe.",
    targetVideo: "Vhidhiyo Yakanangwa",
    targetVideoNotFound: "Vhidhiyo yakanangwa haiwanikwe.",
    tellViewersAboutYourChannelAnd: "Udza vaoni nezvemugero wako nehurongwa hwekurodha...",
    the15MinutePostEditWindow: "Hwindo remaminitsi 15 rekugadzirisa chinyorwa rapera.",
    theAccountOwnerHasHiddenSaved: "Muridzi weakaunti akavanza marondedzero akachengetwa maererano nezvaanoda zvekuvanzika.",
    theChannelOwnerHasTemporarilyDisabled: "Muridzi wemugero ambomisa zvinyorwa zvevateveri.",
    theCreatorDisabledCommunityContributionsFor: "Musiki akadzima mipiro yenharaunda yevhidhiyo ino.",
    thisRequestHasAlreadyBeenFulfilled: "Chikumbiro ichi chatozadzikiswa.",
    thisUserDoesNotAcceptIncoming: "Mushandisi uyu haagamuchire mameseji anopinda.",
    timeCapsule: "Capsule yeNguva",
    timeCapsuleMode: "Modhi yeCapsule yeNguva",
    timeCapsuleUnlockTime: "Nguva yekuvhura capsule yenguva",
    timeCapsuleCommentContentIsLocked: "Zviri mumhinduro yecapsule yenguva zvakakiyiwa kusvika panguva yekuvhura.",
    today: "NHASI",
    toggleWatchlist: "Chinja Rondedzero",
    tomorrow1200: "Mangwana 12:00",
    tonight1900: "Manheru ano 19:00",
    topComments: "Mhinduro Dzakanakisa",
    topRated: "Zvakarongwa Pamusoro",
    topic: "Musoro",
    topicTag: "Tegi yeMusoro",
    totalEpisodes: "Zvikamu Zvese",
    trackType: "Rudzi rweTrack",
    translateComment: "Shandura mhinduro",
    tryChangingYourSearchKeywordsOr: "Edza kushandura mazwi ako ekutsvaga kana kusarudza sefa ye\"Zvese\".",
    unableToOpenConversation: "Hatigone kuvhura hurukuro.",
    unableToOpenDmConversation: "Hatigone kuvhura hurukuro yeDM.",
    unclaim: "Siya",
    unfollow: "Rega Kutevera",
    unfollowedSeries: "Nhevedzano yaregedzwa kuteverwa.",
    unsupportedFormatChoosePngJpgJpeg: "Fomati isingatsigirwe. Sarudza .png, .jpg, .jpeg, .heic, kana .gif",
    upTo9Images: "Kusvika mifananidzo 9",
    uploadImage: "Isa mufananidzo",
    user: "Mushandisi",
    videoFeed: "Feed yeVhidhiyo",
    videoLinkCopied: "Chinongedzo yevhidhiyo yakopwa!",
    videoOptions: "Sarudzo dzevhidhiyo",
    videoRemovedFromWatchHistory: "Vhidhiyo yabviswa munhoroondo yekutarisa.",
    videoSentToNewChat: "Vhidhiyo yatumirwa kuhurukuro itsva!",
    videoSharedToConversation: "Vhidhiyo yagovanwa kuhurukuro!",
    videoSharedToDynamicPostsFeed: "Vhidhiyo yagovanwa kuFeed yeZvinyorwa Zvine Simba!",
    videosYouSavedToWatchLater: "Mavhidhiyo awakachengeta kuti uone gare gare.",
    videosYouWatchWillAutomaticallyAppear: "Mavhidhiyo aunotarisa achaonekwa pano ega.",
    viewChannel: "Ona Mugero →",
    viewFullWeeklySchedule: "Ona Hurongwa Huzere hweVhiki",
    viewKurowrapped: "Ona KuroWrapped",
    viewPlaylist: "Ona rondedzero",
    viewPlaylistDetails: "Ona zvakadzama zverondedzero",
    viewSeries: "Ona Nhevedzano",
    viewVideo: "Ona Vhidhiyo",
    viewVideoFeed: "Ona Feed yeVhidhiyo",
    viewer: "muoni",
    viewingFollowersList: "Kuona rondedzero yevateveri",
    visual: "Chinoonekwa:",
    vote: "Vhota",
    votes: "mavhoti",
    votes_2: "Mavhoti",
    watchHistory: "Nhoroondo yekutarisa",
    watchHistoryIsEmpty: "Nhoroondo yekutarisa haina chinhu",
    watchHistoryRecordingPaused: "Kurekodha nhoroondo yekutarisa kwambomira.",
    watchHistoryRecordingResumed: "Kurekodha nhoroondo yekutarisa kwatangwa zvakare.",
    watchParty: "Ona Bato",
    watchPartyEventTitleIsRequired: "Musoro wechiitiko cheWatch Party unodiwa.",
    watchPartyScheduleCreated: "Hurongwa hweWatch Party hwadzirwa!",
    watchSeries: "Ona Nhevedzano",
    watching: "Kutarisa",
    watchlist: "Rondedzero",
    watchlistCompletion: "Kupedza Rondedzero",
    watchlistStatus: "Mamiriro eRondedzero",
    watchlistStatus_2: "Mamiriro eRondedzero",
    watchlistUpdated: "Rondedzero yavandudzwa",
    whenYouWatchAnimeCreateHighlight: "Paunoona anime, gadzira zvikamu zvinopenya, kana kuvhura mabheji nhasi, nguva idzodzo dzichaonekwa zvakare pazuva iri gore rinouya.",
    wordFilterCommaSeparated: "Sefa yeMazwi (yakaparadzaniswa nemakoma)",
    words: "mazwi",
    writeAConfidentialMessageForThe: "Nyora meseji yakavanzika yeramangwana...",
    writeAMessageOrAttachMedia: "Nyora meseji kana namatira midhiya kutanga.",
    writeAMessageAttachAnImage: "Nyora meseji, namatira mufananidzo, kana sarudza vhidhiyo yekutumira.",
    writeAMessage: "Nyora meseji...",
    writeAReply: "Nyora mhinduro...",
    writeYourPostContentFirst: "Nyora zviri muchinyorwa chako kutanga",
    yesterday: "Nezuro",
    you: "Iwe",
    youAreBannedFromThisCircle: "Wakavharirwa muDenderedzwa iri.",
    youAreNotAMemberOf: "Hausi nhengo yehurukuro ino.",
    youCannotBlockOrMuteYour: "Haugone kuvhara kana kunyararidza akaunti yako.",
    youCannotEditThisMessage: "Haugone kugadzirisa meseji ino.",
    youCannotMessageYourOwnAccount: "Haugone kutumira meseji kuakaunti yako.",
    youDoNotHavePermissionTo: "Hauna mvumo yekugadzirisa nhevedzano yemumwe musiki.",
    youHaveNotSubmittedAnyContributions: "Hausati watumira chero mipiro.",
    youLeftTheCircle: "Wabuda muDenderedzwa.",
    yourAccountIsCurrentlyRestricted: "Akaunti yako yakavharirwa parizvino.",
    yourAccountIsSuspendedAndCannot: "Akaunti yako yakamiswa uye haigone kuita kudyidzana kwevanhu.",
    yourCategory: "Chikamu chako",
    yourCustomPlaylistsAndWatchLater: "Marondedzero ako akasarudzika neOna Gare gare muunganidzwa.",
    yourRating110: "Chiyero Chako (1–10)",
  },
  studio: {
    sfxDetected: " • [SFX] yaonekwa",
    speakerLabelsDetected: " • Mazita evatauri aonekwa",
    areAutoDetected: " zvinoonekwa zvoga).",
    atOnce: " panguva imwe chete.",
    selectChannelVideo: "-- Sarudza Vhidhiyo yeChiteshi --",
    optional: "(Zvingasarudzwa)",
    addEpisodeToSeason: "+ Wedzera Chikamu kuMwaka",
    addOption: "+ Wedzera Sarudzo",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU: kutepfenyura kwakananga kubva kukamera kune kunonoka kushoma nemakamuri emunhu mumwe nemumwe.",
    msg_100Standard: "100 (Yakajairika)",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Rarama kana Livepeer Studio: inotora hova dzeRTMP kubva kuOBS/maapp enhare uye inogovera maURL eHLS (.m3u8) kumutambi weKuroTube.",
    msg_250Strict: "250 (Yakasimba)",
    msg_3MeanwhileUseThePremiereFeature: "3. Zvichakadaro, shandisa Kutanga iri pamusoro pemasangano ekuona pamwe chete ane imba yekumirira uye hurukuro chaiyo iripo.",
    msg_30QuickTest: "30 (Muedzo Unokurumidza)",
    aRevokedApiKeyCannotBe: "Kiyi yeAPI yakabviswa haigoni kutenderedzwa. Gadzira kiyi itsva.",
    aRevokedWebhookCannotBeRe: "Webhook yakabviswa haigoni kugoneswa zvakare.",
    aBExperimentStarted: "Muedzo weA/B watangwa!",
    aBExperiments: "Miedzo yeA/B",
    aBExperimentsTitleThumbnail: "Miedzo yeA/B (Musoro neChifukidzo)",
    aVDurationDelta: "Musiyano weNguva yeA/V",
    accountSuspensionBan: "Kumiswa kweAkaundi (Kurambidza)",
    activeEventsOnVideo: "Zviitiko Zviri Kushanda paVhidhiyo",
    activeThumbnailPreview: "Kuona kwekutanga kwechifukidzo chiri kushanda",
    addCard: "Wedzera Kadhi",
    addChapter: "Wedzera Chitsauko",
    addCharacterVoiceActorMusicLocation: "Wedzera munhu, mutambi wezwi, mimhanzi, nzvimbo uye ruzivo rwechokwadi pamutsara wenguva",
    addDescription: "Wedzera tsananguro",
    addDetails: "Wedzera ruzivo",
    addEndScreen: "Wedzera Chidzitiro Chekupedzisira",
    addEventToTimeline: "Wedzera Chiitiko kuMutsara Wenguva",
    addFromGallery: "Wedzera kubva kugalari",
    addOption_2: "Wedzera Sarudzo",
    addRecordingLocationAndChooseA: "Wedzera nzvimbo yekurekodha uye sarudza nzvimbo yeKuroTube",
    addShortsAudio: "Wedzera Ruzha rweMapfupi",
    addToPlaylist: "Wedzera kurondedzero yekutamba",
    addVideoInfoTrivia: "Wedzera ruzivo rwevhidhiyo neruzivo rwechokwadi",
    addVideoInteractions: "Wedzera kudyidzana kwevhidhiyo",
    addWebhookSubscription: "Wedzera Kunyoreswa kweWebhook",
    additionalEvidenceNoteOptional: "Chinyorwa Chekuwedzera Cheuchapupu (Zvingasarudzwa)",
    adminOnly: "Vatungamiri chete.",
    ageRestriction18Only: "Kurambidzwa kwezera (vane makore 18+ chete)",
    aiContentDisclosed: "Zvirimo zveAI zvaziviswa",
    allAlbums: "Maalubhamu ose",
    allChannelVideos: "Mavhidhiyo Ose eChiteshi",
    allInteractionsDisabled: "Kudyidzana kwose kwakadzimwa",
    allTime: "Nguva Yose",
    allVisibility: "Kuonekwa Kwose",
    allowCamera: "Bvumidza Kamera",
    allowCameraAndMicrophoneAccessTo: "Bvumidza kamera nemakrofoni kuti utange kurekodha Mapfupi.",
    allowCameraAndMicrophoneSoLive: "Bvumidza kamera nemakrofoni kuti kuona kwekutanga kweLive kurambe kuchiita.",
    allowEmbeddingEmbedOembed: "Bvumidza Kuisa (Kuisa ne oEmbed)",
    allowOtherCreatorsToUseAudio: "Bvumidza vamwe vagadziri kushandisa ruzha kana zvimedu zveMapfupi akagadzirwa patsva.",
    allowPartnerCreatorsToCollaborateAnd: "Bvumidza vagadziri vadyidzani kuti vabatane uye vabatanidze vhidhiyo iyi.",
    allowReactionBarAndFloatingReactions: "Bvumidza bhara rekuita uye maitiro anoyangarara pamutsara wenguva wevhidhiyo.",
    allowReactionDuets: "Bvumidza MaDuet eKuita",
    allowTheDislikeFeedbackButtonTo: "Bvumidza bhatani remhinduro yekusada kuti rioneke pasi pemutambi.",
    allowThisVideoToBeEmbedded: "Bvumidza vhidhiyo iyi kuti iiswe panzvimbo dzekunze kuburikidza nekuisa kusina chifukidzo, oEmbed, neRSS.",
    allowViewersToCapturePngWebp: "Bvumidza vaoni kutora mafuremu ePNG/WebP kana kurekodha zvishwe zvipfupi kubva pavhidhiyo iyi.",
    allowViewersToClip560s: "Bvumidza vaoni kucheka zvikamu zvemasekonzi 5-60 kuti vagovane papeji yeClip.",
    allowViewersToRecordSideBy: "Bvumidza vaoni kurekodha mavhidhiyo ekuita padivi nepadivi kana Mufananidzo-mu-Mufananidzo vachipa rukudzo kumanyuko ekutanga.",
    allowViewersToSubmitCommunitySubtitles: "Bvumidza vaoni kutumira zvinyorwa zvidiki zvenharaunda kana nzira dzekududzira dzevhidhiyo iyi.",
    allowViewersToWriteAndDiscuss: "Bvumidza vaoni kunyora nekukurukura muchikamu chemashoko.",
    alreadyLiveAiredNow: "Yatova Rarama / Yari Kuratidzwa Iye Zvino",
    alteredOrSyntheticAiContent: "Zvirimo zveAI zvakashandurwa kana zvakagadzirwa",
    alternativeVideoResolution: "Imwe sarudzo yekugadziriswa kwevhidhiyo",
    alternativeVideoTrackLabel: "Rimwe zita renzira yevhidhiyo",
    anAiUsageDisclosureLabelWill: "Chitambi chekuzivisa kushandiswa kweAI chichabatanidzwa paruzivo rwevhidhiyo.",
    anIssueOccurredWhileLoadingThe: "Dambudziko raitika pakurodha pani yeKuroTube Studio.",
    analyticsTimeRange: "Nguva yeongororo",
    analyzingVideo: "Zviri kuongorora vhidhiyo...",
    anyoneCanDiscover: "Munhu wese anogona kuiwana",
    apiWebhookUsageMetricsLiveData: "Mametriki eKushandiswa kweAPI neWebhook (Dhata Riripo)",
    apiKeyCreatedSaveItNow: "Kiyi yeAPI yagadzirwa. Ichengete izvozvi nokuti inoratidzwa kamwe chete.",
    apiKeyName: "Zita reKiyi yeAPI",
    apiKeyNameCannotBeEmpty: "Zita rekiyi yeAPI harigoni kuva risina chinhu.",
    apiKeyNotFoundOrDoes: "Kiyi yeAPI haina kuwanikwa kana haisi yako.",
    apiKeyPermanentlyRevoked: "Kiyi yeAPI yakabviswa zvachose.",
    apiKeyRotatedThePreviousKey: "Kiyi yeAPI yatenderedzwa. Kiyi yapfuura yakadzimwa ipapo ipapo.",
    appealApproved: "Kukwidza Kwabvumirwa",
    appealReason: "Chikonzero Chekukwidza",
    appealReasonIsRequired: "Chikonzero chekukwidza chinodiwa.",
    appealRecordNotFound: "Rekodhi yekukwidza haina kuwanikwa.",
    appealSentToAdminModerationTeam: "Kukwidza kwatumirwa kuchikwata chevatungamiri chekuenzanisa",
    appears: "Inooneka",
    applyVisibility: "Shandisa Kuonekwa",
    applyWinner: "Shandisa Anokunda",
    approvePublishCard: "Bvumidza uye Budisa Kadhi",
    approveShow: "Bvumidza uye Ratidza",
    asset: "Pfuma:",
    attachYourChannelVideoOptional: "Batanidza Vhidhiyo yeChiteshi Chako (zvingasarudzwa)",
    attributes: "Hunhu",
    audience: "Vateereri",
    audienceRetentionCurvePerSecond: "Mutsetse Wekuchengeta Vateereri (PaSekonzi)",
    audioDescriptionAd: "Tsananguro yeRuzha (AD)",
    audioDescriptionAdTracksMustBe: "Nzira dzeTsananguro yeRuzha (AD) dzinofanira kuva dzemhando yeruzha.",
    audioDubbingInstrumentalTrack: "Nzira yeKududzira Ruzha / YeZviridzwa",
    audioDubbingLanguage: "Mutauro wekududzira ruzha",
    audioDubbingTracks: "Nzira dzeKududzira Ruzha",
    audioSyncOffsetMilliseconds: "Kutsauka kwekuwirirana kweruzha mumamilliseconds",
    audioTrackLabel: "Zita renzira yeruzha",
    audioTrackLabelEGEnglish: "Zita renzira yeruzha (semuenzaniso, Kududzira KweChirungu / Tsananguro yeRuzha)",
    audio: "Ruzha:",
    auditHistory: "Nhoroondo Yekuongorora",
    authenticationScopes: "Kusimbiswa neMiganhu",
    authenticationIsRequiredToManageThe: "Kusimbiswa kunodiwa kuti ugadzirise Api yeMugadziri.",
    autoSelectTimerSeconds: "Nguva Yekusarudza Zvoga (Masekonzi)",
    avgLatency: "Avhareji Yekunonoka",
    avgViews: "avhareji yekuona",
    avgWatch: "Avhareji Yekutarisa:",
    back1Second: "Dzokera sekonzi 1",
    backFromDescription: "Dzokera kubva kutsananguro",
    backToStudioCameraGallery: "Dzokera kuKamera neGalari yeStudio",
    backdrop: "Kumashure",
    bearerApiKeyForEndpointTest: "Kiyi yeAPI yeBearer yekuedza magumo",
    bestPublishingHours: "Maawa Akanakisisa Ekubudisa",
    blockDanmakuSender: "Vhara anotumira danmaku",
    blockUser: "Vhara Mushandisi",
    brandSponsorPartnerNameOptional: "Zita reMubatsiri weMucherechedzo / Mutsigiri (Zvingasarudzwa)",
    broadcastPremiereDetails: "Ruzivo Rwekutepfenyura nePremiere",
    broadcastTitle: "Musoro Wekutepfenyura",
    broadcastTitleCannotBeEmpty: "Musoro wekutepfenyura haugoni kuva usina chinhu.",
    broadcastVisibility: "Kuonekwa Kwekutepfenyura",
    browserWebviewWebrtcSupport: "Tsigiro yeBrowser/WebView WebRTC:",
    bulkChangeVisibility: "Shandura kuonekwa kwakawanda",
    bulkChangeZone: "Shandura nzvimbo yakawanda",
    by: "Na",
    calloutText: "Mavara ekushevedza",
    calls: "mafoni",
    cameraHidden: "Kamera yakavanzwa",
    cameraIsNotReadyEnableCamera: "Kamera haisati yagadzirira. Gonesa mvumo yekamera kuti urekodhe.",
    camera: "Kamera:",
    cancelCheck: "Kanzura Kuongorora",
    cancelEdit: "Kanzura Kugadzirisa",
    cancelTimer: "Kanzura Nguva",
    cannotRotateTheSecretOnA: "Haugoni kutenderedza chakavanzika pawebhook yakabviswa.",
    cardTargetVideo: "Vhidhiyo inotarwa nekadhi",
    cardsEndScreens: "Makadhi neZvidzitiro Zvekupedzisira",
    changeSchedule: "Shandura Hurongwa",
    channelAnalytics: "Ongororo yeChiteshi",
    chapter: "Chitsauko",
    chapterEditorTimeline: "Mupepeti weChitsauko (Mutsara Wenguva)",
    chapterMarker: "Chiratidzo chechitsauko",
    chapterName: "Zita rechitsauko",
    chapterTitle: "Musoro wechitsauko",
    checkCancelledYouCanRetryAnytime: "Kuongorora kwakanzurwa. Unogona kuedza zvakare chero nguva uchishandisaarasikirwi nezvawanga uchinyora.",
    checkVideoQualityBeforePublishing: "Tarisa mhando yevhidhiyo usati wabudisa",
    checksMetadataThumbnailSubtitleOverlapSpeed: "Inotarisa metadata, chifukidzo, kupindirana/kumhanya kwezvinyorwa zvidiki, mafuremu evhidhiyo ane rima, nemazinga eruzha pamudziyo usati wabudisa. Matambudziko makuru chete anovhara kubudisa; zvinyorwa zvepachivande zvinogona kuchengetwa nguva dzose.",
    choiceOptions24Options: "Sarudzo dzeKusarudza (sarudzo 2-4)",
    chooseARecordingLimitFrom15: "Sarudza muganhu wekurekodha kubva pamasekonzi 15 kusvika 180",
    chooseAVideoFrameOrUpload: "Sarudza furemu yevhidhiyo kana isa mufananidzo wako",
    chooseFileFromDevice: "Sarudza faira kubva pamudziyo...",
    chooseMp3AudioFromDevice: "Sarudza MP3 / Ruzha kubva paMudziyo",
    chunkedUploadQueue: "Mutsara Wekuiswa Kwezvikamu",
    cleanChannelStatus: "Mamiriro Akachena eChiteshi",
    clearLanguageSearch: "Bvisa kutsvaga kwemutauro",
    clearLocation: "Bvisa Nzvimbo",
    clicks: "Kudzvanya:",
    clipLinkCopied: "Chinongedzo yeclip yakopwa!",
    clipPublished: "Clip yabudiswa!",
    clipTitle: "Musoro weClip",
    closeAudioPicker: "Vhara musarudzi weruzha",
    closeBroadcastDetails: "Vhara Ruzivo Rwekutepfenyura",
    closeDurationModal: "Vhara hwindo renguva",
    closeKurotubeStudio: "Vhara KuroTube Studio",
    closeLiveBroadcast: "Vhara Kutepfenyura KweLive",
    closeLiveModal: "Vhara hwindo reLive",
    closePost: "Vhara Positi",
    closeShortsCamera: "Vhara Kamera yeMapfupi",
    collaboration: "Kushandira Pamwe",
    collaborationCommentsClipsReactionDuetRemix: "Kushandira Pamwe, Mashoko, MaClip, Duet Yekuita, Remix neDanmaku",
    commaSeparatedTagsAnimeAction: "Ma tegi akapatsanurwa nemakoma (Anime, Chiito...)",
    commentModerationUpdated: "Kuenzanisa kwemashoko kwagadziridzwa",
    comments: "mashoko",
    comments_2: "Mashoko",
    community: "Nharaunda",
    communityViewerPermissions: "Mvumo dzeNharaunda neVaoni",
    communityContributionReviewQueue: "Mutsara Wekuongorora Mipiro yeNharaunda",
    communityContributionsSubDub: "Mipiro yeNharaunda (Zvinyorwa Zvidiki neKududzira)",
    communityGuidelinesViolation: "Kutyora mitemo yemharaunda",
    communityPostPublished: "Positi yemharaunda yabudiswa",
    communityPostPublished_2: "Positi yemharaunda yabudiswa!",
    confirmReject: "Simbisa Kuramba",
    connectingDeviceCamera: "Zviri kubatanidza kamera yemudziyo...",
    connectingLiveCamera: "Zviri kubatanidza kamera yeLive...",
    contentIsIntendedForGeneralAudiences: "Zvirimo zvakagadzirirwa vateereri vose, vechidiki, kana vanhu vakuru.",
    contributionRejectedWithReasonSentTo: "Mupiro wakarambwa nechikonzero chakatumirwa kune akatumira.",
    contributor: "Mupi:",
    controlWhoCanSeeThisVideo: "Dzora kuti ndiani anogona kuona vhidhiyo iyi",
    copiedToClipboard: "Yakopwa kubhodhi",
    copy: "Kopa",
    copyClipLink: "Kopa Chinongedzo yeClip",
    copyCurl: "Kopa cURL",
    copyTheLinkAboveManually: "Kopa chinongedzo iri pamusoro nemaoko.",
    correct: "Chokwadi",
    couldNotDecodeInThisBrowser: "Haina kukwanisa kududzira mubrowser ino",
    coverImageUrl: "Kero yeMufananidzo weKuvhara",
    createATitleTypeToMention: "Gadzira musoro (nyora @ kuti utaure chiteshi)",
    createAVertical916Upload: "Gadzira kuiswa kwakamira 9:16",
    createClip: "Gadzira Clip",
    createClip560s: "Gadzira Clip (5-60s)",
    createCommunityPost: "Gadzira Positi yeNharaunda",
    createNewApiKey: "Gadzira Kiyi Itsva yeAPI",
    createNewPlaylist: "Gadzira Rondedzero Itsva Yekutamba",
    createNewSeries: "Gadzira Nhevedzano Itsva",
    createPost: "Gadzira Positi",
    creating: "Zviri kugadzira...",
    creatorApiRestEndpointTester: "Muedzi weMagumo eREST eAPI yeMugadziri",
    creatorApiWebhooksIntegrationAnalytics: "Api yeMugadziri, MaWebhook neOngororo Yekubatanidza",
    creatorChannelNotFoundForThis: "Chiteshi chemugadziri hachina kuwanikwa cheakaundi iyi.",
    creatorOriginalWork: "Basa Rekutanga reMugadziri",
    creatorStudioMenu: "Menyu yeStudio yeMugadziri",
    critical: "Yakakosha",
    criticalIssuesFoundDuringPreFlight: "Matambudziko makuru awanikwa panguva yekuongorora kwePre-Flight QA.",
    customThumbnailPngJpgWebp: "Chifukidzo chako (PNG / JPG / WebP)",
    d: "d",
    danmakuModerationUpdated: "Kuenzanisa kwedanmaku kwagadziridzwa",
    decisionPointBranch: "Nzvimbo Yesarudzo (Bazi)",
    decisionTypeToAppeal: "Mhando Yesarudzo Yekukwidza",
    declarePaidSponsorshipsOrBrandPartnerships: "Zivisa kutsigirwa kwakabhadharwa kana kudyidzana kwemucherechedzo",
    defaultPublicationZone: "Nzvimbo Yekubudisa Yakasarudzwa",
    deleteCard: "Dzima kadhi",
    deleteChapter: "Dzima chitsauko",
    deleteCommunityPost: "Dzima positi yemharaunda",
    deleteEndScreen: "Dzima chidzitiro chekupedzisira",
    deletePlaylist: "Dzima rondedzero yekutamba",
    deletePost: "Dzima positi",
    deleteSelected: "Dzima Zvakasarudzwa",
    deleteSeries: "Dzima Nhevedzano",
    deleteVideo: "Dzima vhidhiyo",
    delta: "Musiyano",
    devicePhoto: "Mufananidzo weMudziyo",
    directViewersToOtherEpisodesOr: "Tungamira vaoni kune zvimwe zvikamu kana mavhidhiyo pachiteshi chako",
    disableC: "Dzima C",
    displayFloatingLiveCommentsDirectlyOver: "Ratidza mashoko eLive anoyangarara pamusoro pemutambi wevhidhiyo.",
    doNotAttachAVideo: "Usabatanidza vhidhiyo",
    doesNotMeetTrackQualityStandards: "Haisangane nemitemo yemhando yenzira.",
    donTShowThisVideoTo: "Usaratidza vhidhiyo iyi kuvaoni vari pasi pemakore 18.",
    draft: "Yakanyorwa",
    draftHidden: "Zvinyorwa (Zvakavanzwa)",
    draftSaved: "Zvinyorwa zvachengetwa",
    dragClipEnd: "Dhonza magumo eclip",
    dragClipStart: "Dhonza kutanga kweclip",
    dragTheScrubberToPreviewLyrics: "Dhonza chishandiso kuti uone nguva yemazwi...",
    dubbedAlternativeVersion: "Shanduro Yakadudzirwa / Imwe Shanduro",
    eGOriginalWorkLicensePermission: "semuenzaniso, mvumo yerezinesi yebasa rekutanga kana mamiriro eclip",
    edit: "Gadzirisa",
    editApprove: "Gadzirisa uye Bvumidza",
    editApproveXRaySuggestion: "Gadzirisa uye Bvumidza Zano reX-Ray",
    editTracks: "Gadzirisa neNzira",
    editStreamDetails: "Gadzirisa ruzivo rwehova",
    editThumbnail: "Gadzirisa chifukidzo",
    editVideoThumbnail: "Gadzirisa chifukidzo chevhidhiyo",
    editXRayCard: "Gadzirisa Kadhi reX-Ray",
    effects: "Mhedzisiro",
    enableADisclosureLabelIfVisuals: "Gonesa chitambi chekuzivisa kana mifananidzo, manzwi, kana zviitiko zvechokwadi zvakagadzirwa uchishandisa AI.",
    enableCameraMicrophone: "Gonesa Kamera neMakrofoni",
    enableIfTheVideoCoversPlot: "Gonesa kana vhidhiyo ichibata magumo enyaya; vaoni vane Spoiler Guard yakagoneswa vachawana yambiro vasati vaona zvinoonekwa zvekutanga/mashoko.",
    end: "Magumo",
    endScreenTargetVideo: "Vhidhiyo inotarwa nechidzitiro chekupedzisira",
    endScreens: "Zvidzitiro Zvekupedzisira",
    endpointsCopyExamples: "Magumo neMienzaniso Yekukopa",
    enterAtLeast2PollOptions: "Isa sarudzo dzesarudzo dzinenge 2.",
    enterBroadcastOrPremiereTitle: "Isa musoro wekutepfenyura kana Kutanga...",
    episodeAddedToSeason: "Chikamu chawedzerwa kumwaka!",
    episodeTitle: "Musoro weChikamu",
    errorsRateLimit: "Zvikanganiso / Muganhu weMwero",
    eventType: "Mhando yeChiitiko",
    events: "Zviitiko:",
    exampleEpicClimaxBattleMoment: "Muenzaniso: Nguva yehondo huru inofadza!",
    exampleNewEpisodeQACasual: "Muenzaniso: Chikamu Chitsva Q&A, Hurukuro Yakajairika...",
    exampleStudioAnimediaId: "Muenzaniso: ID yeStudio Animedia",
    experiments: "miedzo",
    explainWhyThisModerationDecisionShould: "Tsanangura kuti nei sarudzo iyi yekuenzanisa ichifanira kufungwa zvakare...",
    failedToAddEpisode: "Haina kukwanisa kuwedzera chikamu.",
    failedToAddSeason: "Haina kukwanisa kuwedzera mwaka.",
    failedToApplyBulkAction: "Haina kukwanisa kushandisa chiito chakawanda.",
    failedToApplyWinner: "Haina kukwanisa kushandisa anokunda.",
    failedToApproveContribution: "Haina kukwanisa kubvumidza mupiro.",
    failedToCopyText: "Haina kukwanisa kukopa mavara.",
    failedToCreateApiKey: "Haina kukwanisa kugadzira kiyi yeAPI.",
    failedToCreateClip: "Haina kukwanisa kugadzira clip.",
    failedToCreatePlaylist: "Haina kukwanisa kugadzira rondedzero yekutamba.",
    failedToCreateSeries: "Haina kukwanisa kugadzira nhevedzano.",
    failedToCreateWebhook: "Haina kukwanisa kugadzira webhook.",
    failedToDeletePlaylist: "Haina kukwanisa kudzima rondedzero yekutamba.",
    failedToDeletePost: "Haina kukwanisa kudzima positi.",
    failedToDeleteSeries: "Haina kukwanisa kudzima nhevedzano.",
    failedToDeleteTrack: "Haina kukwanisa kudzima nzira.",
    failedToDeleteXRayCard: "Haina kukwanisa kudzima kadhi reX-Ray.",
    failedToGenerateAiSubtitles: "Haina kukwanisa kugadzira zvinyorwa zvidiki zveAI.",
    failedToImportShortVideo: "Haina kukwanisa kuunza vhidhiyo Pfupi.",
    failedToLoadStudioApiData: "Haina kukwanisa kurodha dhata reAPI yeStudio.",
    failedToLoadStudioManagementData: "Haina kukwanisa kurodha dhata rekutarisira studio.",
    failedToModerateComment: "Haina kukwanisa kuenzanisa mashoko.",
    failedToModerateDanmaku: "Haina kukwanisa kuenzanisa danmaku.",
    failedToPrepareVideoDraft: "Haina kukwanisa kugadzirira zvinyorwa zvevhidhiyo.",
    failedToProcessGalleryVideo: "Haina kukwanisa kugadzirisa vhidhiyo yegalari.",
    failedToProcessSuggestion: "Haina kukwanisa kugadzirisa zano.",
    failedToProcessXRaySuggestion: "Haina kukwanisa kugadzirisa zano reX-Ray.",
    failedToPublishPost: "Haina kukwanisa kubudisa positi.",
    failedToReachWebhookEndpointCheck: "Haina kukwanisa kusvika kumagumo ewebhook (tarisa CORS / kubatana kwesevha).",
    failedToReadVideoFileMetadata: "Haina kukwanisa kuverenga metadata yefaira revhidhiyo.",
    failedToRejectContribution: "Haina kukwanisa kuramba mupiro.",
    failedToReorderCards: "Haina kukwanisa kuronga makadhi patsva.",
    failedToRevokeApiKey: "Haina kukwanisa kubvisa kiyi yeAPI.",
    failedToRevokeWebhook: "Haina kukwanisa kubvisa webhook.",
    failedToRollbackToBaseline: "Haina kukwanisa kudzokera kumavambo.",
    failedToRotateApiKey: "Haina kukwanisa kutenderedza kiyi yeAPI.",
    failedToRotateWebhookSecret: "Haina kukwanisa kutenderedza chakavanzika chewebhook.",
    failedToRunPreFlightQa: "Haina kukwanisa kumhanyisa kuongorora kwenhau kwePre-Flight QA.",
    failedToSaveABExperiment: "Haina kukwanisa kuchengetedza muedzo weA/B.",
    failedToSaveInteractiveEvent: "Haina kukwanisa kuchengetedza chiitiko chinodyidzana.",
    failedToSaveLyrics: "Haina kukwanisa kuchengetedza mazwi.",
    failedToSaveReleaseSchedule: "Haina kukwanisa kuchengetedza hurongwa hwekuburitsa.",
    failedToSaveShortRecording: "Haina kukwanisa kuchengetedza kurekodha Pfupi.",
    failedToSaveVideoChanges: "Haina kukwanisa kuchengetedza shanduko dzevhidhiyo.",
    failedToSaveXRayCard: "Haina kukwanisa kuchengetedza kadhi reX-Ray.",
    failedToSaveXRayEdit: "Haina kukwanisa kuchengetedza kugadziriswa kweX-Ray.",
    failedToSubmitAppeal: "Haina kukwanisa kutumira kukwidza.",
    failedToTriggerWebhookEvent: "Haina kukwanisa kukonzeresa chiitiko chewebhook.",
    failedToUpdateExperimentStatus: "Haina kukwanisa kugadziridza mamiriro emuedzo.",
    failedToUpdateStatus: "Haina kukwanisa kugadziridza mamiriro.",
    failedToUpdateWebhookStatus: "Haina kukwanisa kugadziridza mamiriro ewebhook.",
    failedToUploadTrack: "Haina kukwanisa kuisa nzira.",
    failedToUploadVideoFile: "Haina kukwanisa kuisa faira revhidhiyo.",
    filterAnalyticsVideo: "Sefa vhidhiyo yeongororo",
    filterAttachedTracksList: "Sefa rondedzero yenzira dzakabatanidzwa",
    filterLanguages: "Sefa mitauro...",
    filterThumbnailTranslationsList: "Sefa rondedzero yeshanduro dzechifukidzo",
    filterTracks: "Sefa nzira...",
    filterVideoType: "Sefa mhando yevhidhiyo",
    filterVisibility: "Sefa kuonekwa",
    filters: "Masefa",
    fixSuggestion: "Zano rekugadzirisa:",
    flip: "Pindura",
    forward1Second: "Enda mberi sekonzi 1",
    frameLoopCapture: "Kutora Furemu neChiuno",
    frameSamplingUnsupportedCorsBlocked: "Kutora sampuli yefuremu hakutsigirwi / CORS yakavharwa",
    generatingThumbnailSprite: "Zviri kugadzira chifukidzo nesprite...",
    goLive: "Enda Rarama",
    h: "h",
    heart: "Moyo",
    hidden: "Yakavanzwa",
    hideDraft: "Vanza zvinyorwa",
    homeCardPreview: "Kuona Kwekutanga kweKadhi reKumba",
    httpsYourDomainComWebhook: "https://yako-domeini.com/webhook",
    iHaveReviewedTheNonCritical: "Ndakaongorora yambiro dzisiri dzakakosha pazasi uye ndichiri kuda kubvumidza kubudisa vhidhiyo iyi.",
    importLrcVttFileToPreview: "Unza Faira re.LRC / .VTT kuti Uone",
    impressions: "Zvinoonekwa:",
    inClientWebviewSpaModeHttp: "Mumodhi yeWebView/SPA yemutengi, kutumira kweHTTP POST kunzvimbo dzekunze kunoshandisa fetch yakananga uye kunoenderana nemutemo weCORS wenzvimbo inoenda. Mukutumira kweCloud Functions, kutumira kunomhanya kubva kusevha kuenda kusevha pasina miganhu yeCORS.",
    inVideoCards: "Makadhi MuVhidhiyo",
    indonesianDubbing: "Kududzira kweIndonesian",
    integrationNameEGObsAutomation: "Zita rekubatanidza (semuenzaniso, OBS Automation)",
    interactiveEventSaved: "Chiitiko chinodyidzana chachengetwa!",
    interactiveTimelineEditor: "Mupepeti weMutsara Wenguva Unodyidzana",
    interactiveVideoBranchingQuizPoll: "Vhidhiyo Inodyidzana (Bazi, Mibvunzo, Sarudzo)",
    interactiveVideoAnalytics: "Ongororo yeVhidhiyo Inodyidzana",
    intro: "Nhanganyaya",
    invalidFile: "Faira risiri rechokwadi.",
    invalidShortVideoFormat: "Mhando yevhidhiyo Pfupi isiri yechokwadi.",
    isThisVideoMadeForKids: "Vhidhiyo iyi yakagadzirirwa vana pano? (Inodiwa)",
    issueApiKey: "Bvisa Kiyi yeAPI",
    jumpSec: "Svetuka (sek)",
    kuroAnalytics: "Ongororo yeKuro",
    kurotubeCreator: "Mugadziri weKuroTube",
    kurotubeCreatorChannel: "Chiteshi chemugadziri weKuroTube.",
    kurotubeGuest: "Muenzi weKuroTube",
    kurotubeStudioEncounteredAnError: "KuroTube Studio Yasangana Nechikanganiso",
    kurotubeStudioManagementTools: "Zvishandiso Zvekutarisira KuroTube Studio",
    kurotubeStudioModes: "Mamodhi eKuroTube Studio",
    kurotubeStudioOnlyDisplaysRealMetrics: "KuroTube Studio inoratidza chete mametriki chaiwo kubva pakuona kwako, nguva yekutarisa, mashoko, nekutevera. Isa uye tarisa mavhidhiyo ako kuti utange kurekodha telemetry.",
    kurotubeZoneCategory: "Nzvimbo / Chikamu cheKuroTube",
    last30Days: "Mazuva 30 Apfuura",
    last7Days: "Mazuva 7 Apfuura",
    last90Days: "Mazuva 90 Apfuura",
    lastUsed: "Yakapedzisira kushandiswa:",
    licenseDistributionRights: "Rezinesi neKodzero Dzekugovera",
    lighting: "Chiedza",
    likes: "vanoda",
    limit: "Muganhu",
    liveAudio: "Ruzha rweLive",
    liveInteractionModerationSyncedSettings: "Kudyidzana KweLive neKuenzanisa (Magadzirirwo Akawiriraniswa)",
    liveReadinessPremiereSchedule: "Kugadzirira Rarama neHurongwa hwePremiere",
    liveStreamingStatus: "Mamiriro Ekutepfenyura Rarama",
    liveTelemetryStatisticalVerdict: "Telemetry yeLive neMutongo Wennhamba",
    location: "Nzvimbo",
    locationContentZone: "Nzvimbo neNzvimbo Yezvirimo",
    locationZone: "Nzvimbo • Nzvimbo",
    lyricsJapanese: "Mazwi (echiJapanese)",
    lyricsContentOrFileIsEmpty: "Zvirimo zvemazwi kana faira hazvina chinhu.",
    lyricsLabelEGRomajiEnglish: "Zita remazwi (semuenzaniso, Romaji + Dudziro yeChirungu)",
    lyricsLanguage: "Mutauro wemazwi",
    lyricsTrackLabel: "Zita renzira yemazwi",
    madeForKids: "Yakagadzirirwa Vana",
    madeSpecificallyForKids: "Yakagadzirirwa vana chaizvo",
    mainThumbnail: "Chifukidzo Chikuru",
    manageContentPlaylists: "Tarisira Zvirimo neMazita Ekutamba",
    manageInteractionsCollaboration: "Tarisira Kudyidzana neKushandira Pamwe",
    manageSha256HashedApiKeys: "Tarisira makiyi eAPI akaiswa hash neSHA-256, magumo eREST ane muganhu wemwero, nemawebhook akasainwa neHMAC-SHA256.",
    manageStudio: "Tarisira Studio",
    markAsInstrumentalTrackFor1: "Maka seNzira Yezviridzwa (yemodhi yeKaraoke yekubata kamwe)",
    markAsSpoilerFollowsSpoilerGuard: "Maka seSpoiler (inotevera mitemo yeSpoiler Guard)",
    markClipAsSpoiler: "Maka Clip seSpoiler",
    markThisVideoAsGreatFor: "Maka vhidhiyo iyi seyakanaka yekudzidzira mutauro neStudy Modhi, kutora mazwi kubva muzvinyorwa zvidiki nekudzokorora mitsetse.",
    markVideoAsSpoilerHeavy: "Maka Vhidhiyo seIne Spoiler Yakawanda",
    max3ThumbnailVariants2Title: "Zvakawanda zvikamu 3 zvechifukidzo uye shanduro 2 dzemusoro • 95% kukosha kweZ-test + chengetedzo yekuchengeta",
    maxRetries: "Kuedza zvakare kwakawanda:",
    mediaMetadataCheckBeforePublishing: "Kuongorora kwenhau nemetadata usati wabudisa",
    mentionChannel: "Taura chiteshi",
    messageCannotBeEmpty: "Meseji haigoni kuva isina chinhu.",
    mic: "Maiki",
    microphoneMuted: "Makrofoni yakanyaradzwa",
    minSamplesVariant: "Sampuli Diki / Shanduro:",
    moderationWarning: "Yambiro Yekuenzanisa",
    more: "Zvimwe",
    moveDown: "Fambisa pasi",
    moveUp: "Fambisa kumusoro",
    moveZone: "Fambisa Nzvimbo",
    mp4WebmMovOrMkvAutomatically: "MP4, WEBM, MOV, kana MKV • Inovhura otomatiki chidzitiro cheWedzera ruzivo",
    multiPartSeries: "Nhevedzano Yezvikamu Zvakawanda",
    mute: "Nyarara",
    muted: "Yakanyaradzwa",
    myVideoContainsPaidPromotion: "Vhidhiyo yangu ine kusimudzira kwakabhadharwa",
    newApiKeyShownOnceOnly: "Kiyi Itsva yeAPI (Inoratidzwa Kamwe Chete)",
    newEpisodeDraftViaApi: "Zvinyorwa zveChikamu Chitsva kuburikidza neAPI",
    newPlaylistName: "Zita idzva rerondedzero yekutamba",
    newPlaylistVisibility: "Kuonekwa kwerondedzero itsva yekutamba",
    newSeries: "Nhevedzano Itsva",
    newShort: "Pfupi Itsva",
    newUpdateFromKurotubeStudio: "Kugadziridzwa kutsva kubva kuKuroTube Studio!",
    newUpload: "Kuisa Kutsva",
    newUploadsAndInteractionsAreDisabled: "Kuisa kutsva nekudyidzana kwakadzimwa kusvika Mutungamiri abvumidza kukwidza kwako.",
    newVideo: "Vhidhiyo Itsva",
    noActiveABExperimentsYet: "Hapana miedzo yeA/B iri kushanda parizvino. Vhura mupepeti wevhidhiyo muMavhidhiyo Angu kuti utange kuyedza shanduro.",
    noApiKeysYetCreateYour: "Hapana makiyi eAPI parizvino. Gadzira kiyi yako yekutanga pamusoro kuti uwane magumo eREST eMugadziri.",
    noChaptersYetClickAddChapter: "Hapana zvitsauko parizvino. Dzvanya Wedzera Chitsauko kuti upatsanure zvikamu zvevhidhiyo.",
    noCommentsOnYourVideosYet: "Hapana mashoko pamavhidhiyo ako parizvino.",
    noCommunityPostsForYourChannel: "Hapana positi dzen haraunda dzechiteshi chako parizvino.",
    noCommunityXRaySuggestionsAwaiting: "Hapana mazano eX-Ray enharaunda akamirira kuongororwa.",
    noCompletePlaybackSessionsYetTo: "Hapana zvikamu zvakakwana zvekutamba parizvino zvekuvaka mutsetse wekuchengeta. Tarisa imwe yemavhidhiyo ako papeji yeKuona kwemasekonzi mashoma kuti urekodhe sampuli chaiyo.",
    noDanmakuOnYourVideosYet: "Hapana danmaku pamavhidhiyo ako parizvino.",
    noEndScreenVideoRecommendationsYet: "Hapana mazano evhidhiyo echidzitiro chekupedzisira parizvino.",
    noIncomingContributionsForYourVideos: "Hapana mipiro iri kuuya yemavhidhiyo ako parizvino.",
    noInteractiveCardsScheduledAtAny: "Hapana makadhi anodyidzana akarongwa pane chero nguva parizvino.",
    noInteractiveEventsDecisionQuizPoll: "Hapana zviitiko zvinodyidzana (Sarudzo/Mibvunzo/Sarudzo) kana mhinduro dzevaoni dzakarekodhwa parizvino.",
    noInteractiveEventsYet: "Hapana zviitiko zvinodyidzana parizvino.",
    noMatchingChannelsFound: "Hapana zviteshi zvinoenderana zvawanikwa.",
    noPlaylistsYetCreateYourFirst: "Hapana mazita ekutamba parizvino. Gadzira rondedzero yako yekutanga pazasi.",
    noPremiereSchedulesYet: "Hapana Hurongwa hwePremiere Parizvino",
    noRealAnalyticsDataYet: "Hapana Dhata Chaiyo Yeongororo Parizvino",
    noSavedPlaylistsYet: "Hapana mazita ekutamba akachengetwa parizvino.",
    noSessionRecordsInThisCategory: "Hapana marekodhi echikamu muchikamu ichi parizvino.",
    noValidLyricsTimestampsFoundUse: "Hapana nguva dzemazwi dzakakodzera dzawanikwa (shandisa fomati yeLRC [mm:ss.xx] kana VTT).",
    noValidSubtitleTimeCuesFound: "Hapana zviratidzo zvenguva yezvinyorwa zvidiki zvakakodzera zvawanikwa (inotsigira VTT, SRT, ASS).",
    noVideosInThisFilter: "Hapana Mavhidhiyo Musefa Iyi",
    noVideosOnThisChannelYet: "Hapana mavhidhiyo pachiteshi ichi parizvino",
    noWebhookEventDeliveriesYet: "Hapana kutumira kwechiitiko chewebhook parizvino.",
    noXRayCardSuggestionsSubmitted: "Hapana mazano eKadhi reX-Ray akatumirwa emavhidhiyo ako parizvino.",
    noXRayCardsForThis: "Hapana makadhi eX-Ray evhidhiyo iyi parizvino.",
    noItIsNotMadeFor: "Kwete, haina kugadzirirwa vana",
    nodeJsExpressWebhookHmacSha256: "Kusimbiswa kwewebhook HMAC-SHA256 kweNode.js / Express",
    nonCriticalWarningsAcknowledgedVideoIs: "Yambiro dzisiri dzakakosha dzabvumirwa. Vhidhiyo yagadzirira kubudiswa.",
    officialAnimatedSeries: "Nhevedzano yepamutemo ine mifananidzo.",
    on: "Pa",
    onlyAdminsOrModeratorsCanExecute: "Vatungamiri chete kana Vaenzanisi vanogona kuita zviito zvekuenzanisa.",
    onlyAdminsOrModeratorsCanProcess: "Vatungamiri chete kana Vaenzanisi vanogona kugadzirisa kukwidza.",
    onlyTheSha256HashIs: "Hash chete yeSHA-256 ndiyo inochengetwa mudhatabhesi. Tenderedza kiyi kana yarasika.",
    openAnyVideoInTheContent: "Vhura chero vhidhiyo muZvirimo kana muGadzirisa neNzira tebhu, wobva waisa Kuonekwa kuKwarongwa / Kutanga.",
    openQa: "Vhura QA",
    openWaitingRoom: "Vhura Imba Yekumirira",
    option: "Sarudzo",
    optionalImageUrlHttpsOr: "Kero yemufananidzo inosarudzwa (https://... kana ./...)",
    optionalLinkHttpsOrWatch: "Chinongedzo inosarudzwa (https://... kana /ona/...)",
    orient: "Tungamira",
    originalVideoLanguage: "Mutauro Wekutanga weVhidhiyo",
    paidPromotionBrand: "Kusimudzira kwakabhadharwa nemucherechedzo",
    pasteYourBearerApiKeyKrt: "Namatira kiyi yako yeBearer Api (krt_rarama_...)",
    pathsCompleted: "nzira dzapedzwa",
    pause: "Mira",
    paused: "Yamira",
    percentageOfViewersRetainedUpTo: "Chikamu chevaoni vakachengetwa kusvika kunguva imwe neimwe zvichibva pamasampuli chaiwo ekutamba.",
    personalizedAdsCertainFeaturesWillBe: "Mashambadziro akasarudzwa nezvimwe zvinhu zvicharangaridzwa kuitira kuchengetedza vana.",
    pick: "Sarudza",
    pickAQuickPhotoOrUpload: "Sarudza mufananidzo unokurumidza kana isa kubva kugalari:",
    pickDeviceVideo: "Sarudza Vhidhiyo yeMudziyo",
    pickVideoFromGalleryDeviceStorage: "Sarudza vhidhiyo kubva kugalari / kuchengetedza kwemudziyo",
    playlistCreated: "Rondedzero yekutamba yagadzirwa",
    playlistDeleted: "Rondedzero yekutamba yadzimwa",
    playlistNameEGEpisodes1: "Zita rerondedzero yekutamba (semuenzaniso, Kuunganidzwa kweZvikamu 1-12)",
    playlistNameEGFavoriteAnime: "Zita rerondedzero yekutamba (semuenzaniso, Anime Yandinoda 2026)",
    playlistTitleCannotBeEmpty: "Musoro werondedzero yekutamba haugoni kuva usina chinhu.",
    playlistVisibility: "Kuonekwa kwerondedzero yekutamba",
    pleaseSignInFirstToAccess: "Ndapondei pinda kutanga kuti uwane KuroTube Studio.",
    pleaseWriteYourAppealReasonFirst: "Ndapondei nyora chikonzero chako chekukwidza kutanga.",
    poll: "Sarudzo",
    pollOptions: "Sarudzo dzeSarudzo",
    popularChoicePaths: "Nzira Dzakakurumbira Dzekusarudza:",
    post: "Positi",
    postAttachment: "Chinamatidzwa chepositi",
    postDeleted: "Positi yadzimwa",
    practice: "Dzidzira",
    practiceMode: "MODHI YEKUDZIDZIRA",
    preFlightQaAnalysisCancelledVideo: "Kuongorora kwePre-Flight QA kwakanzurwa. Zvinyorwa zvevhidhiyo zvinoramba zvakachengeteka.",
    preFlightQaCompletedWithSome: "Pre-Flight QA yapedzwa nedzimwe yambiro dzisiri dzakakosha.",
    preFlightQaReady: "Pre-Flight QA Yagadzirira",
    prePublishPreFlightQa: "Pre-Flight QA Usati Wabudisa",
    premiereVideosFeatureACountdownWaiting: "Mavhidhiyo ePremiere ane imba yekumirira yekuverenga ichidzokera kumashure uye hurukuro yeLive chaiyo isati yatanga kutamba.",
    premieresScheduledReleases: "Kutanga neKuburitswa Kwakarongwa",
    preparingAddDetailsScreen: "Zviri kugadzirira chidzitiro cheWedzera ruzivo...",
    preparingThumbnails: "Zviri kugadzirira zvifukidzo...",
    preview: "Kuona Kwekutanga",
    previewFrom: "Kuona kwekutanga kubva",
    primaryThumbnailDefault: "Chifukidzo Chekutanga (Chakasarudzwa)",
    private: "Yakavanzika",
    privateVideoDraftTitle: "Musoro wezvinyorwa zvevhidhiyo yakavanzika",
    privateDraft: "yakavanzika/zvinyorwa",
    proposer: "Mupi wezano:",
    public: "yeruzhinji",
    public_2: "Yeruzhinji",
    publicCommunityCircleFeed: "Yeruzhinji • Nharaunda neFedhi yeDenderedzwa",
    publishClip: "Budisa Clip",
    publishPost: "Budisa Positi",
    publishVideosToCompareReleaseHour: "Budisa mavhidhiyo kuti uenzanise kuita kweawa yekuburitsa.",
    published: "Yabudiswa",
    publishing: "Zviri kubudisa...",
    qaReportIsStaleReRun: "Ripoti yeQA yasakara • Mhanyisa zvakare usati wabudisa",
    questionOrInteractiveChoicePrompt: "Mubvunzo kana kukurudzira kwesarudzo inodyidzana...",
    queueHistory: "Mutsara neNhoroondo",
    quizAccuracy: "Kururama kweMibvunzo:",
    quizAnswerExplanationShownAfterViewer: "Tsananguro yemhinduro yemibvunzo inoratidzwa mushure mekunge muoni apindura...",
    quotaOnDeviceProcessing: "Quota neKugadzirisa Pamudziyo",
    range: "muganho",
    range15180Seconds: "muganho wemasekonzi 15-180",
    rateLimitErrorSchemaWebhookHmac: "Muganhu weMwero, Chikanganiso Chechirongwa neKusimbiswa kweWebhook HMAC",
    reRunQa: "Mhanyisa QA Zvakare",
    readyToEditDetails: "Yagadzirira kugadzirisa ruzivo",
    readyToSaveOnUploadSave: "Yagadzirira kuchengetedza paKuisa/Kuchengetedza",
    realMultiViewerLiveStreamingIs: "Kutepfenyura kweLive kwevaoni vakawanda chaiko hakusi kutevedzerwa kana kunyepwa munharaunda iyi yeWebView yemuno nokuti kutepfenyura kweRTMP/HLS kana WebRTC kunoda sevha yekunze yekutora uye SFU/CDN.",
    realTimeAnalytics: "Ongororo Chaiyo",
    realTimeDanmaku: "Danmaku Chaiyo",
    realTimeTimelineReactions: "Maitiro eMutsara Wenguva Chaiwo",
    reason: "Chikonzero:",
    recentContent: "Zvirimo Zvichangoburwa",
    recommendedProductionIntegrationOptions: "Sarudzo Dzinokurudzirwa dzeKubatanidza Kwekugadzira:",
    recordingOutputIsEmptyMakeSure: "Zvakabuda mukurekodha hazvina chinhu. Ita shuwa kuti kamera iri kushanda kana unza vhidhiyo kubva kugalari.",
    redeliverySucceeded: "Kutumira zvakare kwabudirira!",
    refreshAnalytics: "Zorodza ongororo",
    regardlessOfYourLocationYouAre: "Pasinei nenzvimbo yako, unofanirwa nemutemo kutevedzera Mutemo weKuchengetedza Kuvanzika Kwevana Pamhepo (COPPA) neMitemo yeNharaunda yeKuroTube.",
    regardlessOfYourLocationYouRe: "Pasinei nenzvimbo yako, unofanirwa nemutemo kutevedzera Mutemo weKuchengetedza Kuvanzika Kwevana Pamhepo (COPPA). Tiudze kana zvirimo zvako zvakagadzirirwa vana.",
    regularVideo: "Vhidhiyo Yakajairika",
    releaseScheduleAddedToCalendar: "Hurongwa hwekuburitsa hwawedzerwa kuKarenda!",
    reload: "Rodhazve",
    reloadStudio: "Rodhazve Studio",
    remixCreation: "Kugadzira Remix",
    removeAudio: "Bvisa Ruzha",
    removeFromQueue: "Bvisa kubva mumutsara",
    removeImage: "Bvisa mufananidzo",
    removePoll: "Bvisa Sarudzo",
    replace: "Tsiva",
    reportNotFound: "Ripoti haina kuwanikwa.",
    reselectFile: "Sarudza faira zvakare",
    responses: "mhinduro",
    restrictCertainChatFeaturesPerCoppa: "Rambidza zvimwe zvinhu zvehurukuro maererano nemutemo weCOPPA",
    resume: "Tangazve",
    retouch: "Gadzirisa",
    retry: "Edza Zvakare",
    retryFailed: "Kuedza zvakare kwakundikana.",
    retryAfterWaitSecondsWhenHttp: "Edza-Zvakare-Mushure: Mira masekonzi kana HTTP 429 Mwero_Yakaganhurirwa yadzoka",
    reviewCommunitySubtitlesDubbingAndX: "Ongorora zvinyorwa zvidiki zvenharaunda, kududzira, nemazano eKadhi reX-Mwaranzi Ruzivo usati wabudisa kupeji yekuona.",
    reviewerNote: "Chinyorwa cheMuongorori:",
    revoked: "Yakabviswa",
    rollbackBaseline: "Dzokera Kumavambo",
    rotate: "Tenderedza",
    rotateSecret: "Tenderedza Chakavanzika",
    rtcpeerconnectionAvailable: "RTCPeerConnection Inowanikwa",
    runABTest: "Mhanyisa Muedzo weA/B",
    running: "Zviri kumhanya...",
    s: "s",
    savePublishCard: "Chengetedza uye Budisa Kadhi",
    savePublishLyricsTrack: "Chengetedza uye Budisa Nzira Yemazwi",
    saveCardChanges: "Chengetedza Shanduko dzeKadhi",
    saveDraft: "Chengetedza Zvinyorwa",
    saveNewSeries: "Chengetedza Nhevedzano Itsva",
    savePlaylist: "Chengetedza Rondedzero Yekutamba",
    savePrivateDraft: "Chengetedza Zvinyorwa Zvakavanzika",
    saveSchedule: "Chengetedza Hurongwa",
    saveSettings: "Chengetedza Magadzirirwo",
    saveThisVideoToYourChannel: "Chengetedza vhidhiyo iyi kuunganidzwa kwerondedzero yekutamba yechiteshi chako kana nhevedzano",
    saveWebhook: "Chengetedza Webhook",
    sceneContextDescription: "Tsananguro yemamiriro echiitiko...",
    schedulePremiere: "Ronga nePremiere",
    scheduleEpisodeRelease: "Ronga Kuburitswa kweChikamu",
    scheduleLatestVideoAsPremiere: "Ronga Vhidhiyo Yekupedzisira sePremiere",
    scheduleNotSet: "Hurongwa hauna kuiswa",
    scheduled: "Yakarongwa",
    scheduledReleaseTime: "Nguva yakarongwa yekuburitsa",
    scheduledReleaseTime_2: "Nguva Yakarongwa Yekuburitsa",
    sdhDeafHohSfxSpeakers: "SDH (Matsi/HoH: [SFX] neVatauri)",
    sdhTracksMustBeOfType: "Nzira dzeSDH dzinofanira kuva dzemhando yezvinyorwa zvidiki.",
    searchAiCaptionTargetLanguage: "Tsvaga mutauro unotarwa wezvinyorwa zvidiki zveAI...",
    searchOrTypeCityCountryE: "Tsvaga kana nyora guta / nyika (semuenzaniso, Tokyo, Japan)",
    searchVideoTitleOrZone: "Tsvaga musoro wevhidhiyo kana nzvimbo...",
    searchingChannels: "Zviri kutsvaga zviteshi...",
    seasonsFor: "Mwaka ye",
    sec: "sek",
    second: "Sekonzi",
    secondsBeforeEnd: "Masekonzi magumo asati asvika",
    select916ShortsVideo: "Sarudza Vhidhiyo Pfupi ye9:16",
    selectASeasonAndVideoFirst: "Sarudza mwaka nevhidhiyo kutanga.",
    selectAValidScheduledBroadcastTime: "Sarudza nguva yakarongwa yekutepfenyura yakakodzera.",
    selectAnImageFilePngJpg: "Sarudza faira remufananidzo (PNG/JPG/WebP) wechifukidzo.",
    selectAnImageFilePngJpg_2: "Sarudza faira remufananidzo (PNG/JPG/WebP) yekushandura chifukidzo.",
    selectAtLeastOneValidApi: "Sarudza muganhu mumwe chete weAPI wakakodzera.",
    selectAtLeastOneWebhookEvent: "Sarudza mhando imwe chete yechiitiko chewebhook.",
    selectAudience: "Sarudza vateereri",
    selectFiles: "Sarudza Mafaira",
    selectHd169VideoFile: "Sarudza faira revhidhiyo reHD / 16:9 kubva pamudziyo",
    selectLanguageForThumbnailTranslation: "Sarudza mutauro wekushandura chifukidzo",
    selectManually: "Sarudza Nemaoko",
    selectMultiPartEpisodes: "Sarudza Zvikamu Zvezvikamu Zvakawanda",
    selectRemovedVideo: "Sarudza Vhidhiyo Yakabviswa",
    selectRestEndpoint: "Sarudza Magumo eREST",
    selectVideoFile: "Sarudza faira revhidhiyo",
    selectVideoFilesToUpload: "Sarudza mafaira evhidhiyo ekuisa",
    selected: "zvakasarudzwa",
    seriesDeleted: "Nhevedzano yadzimwa.",
    seriesId: "ID yeNhevedzano",
    seriesTitleEGAzureHorizon: "Musoro wenhevedzano (semuenzaniso, Azure Horizon)",
    sessions: "zvikamu",
    setAsPremiere: "Isa sePremiere",
    setTitleVisibilityAndAudienceCompliance: "Isa musoro, kuonekwa, uye kutevedzera kwevateereri",
    setUpPremiereCountdown: "Gadzirisa kuverenga kwePremiere kuchidzokera kumashure",
    shareLatestEpisodeAnnouncementsOrGreet: "Goverana zviziviso zvezvikamu zvichangoburwa kana kwazisa vateveri vako...",
    shareStreamLink: "Goverana Chinongedzo yeHova",
    shortSeriesSynopsis: "Pfupiso pfupi yenhevedzano...",
    shortsVertical916: "Mapfupi (Akamira 9:16)",
    shortsVideoDuration: "Nguva yeVhidhiyo Pfupi",
    shortsVideoDurationSlider15To: "Chisiraidhi chenguva yevhidhiyo Pfupi kubva pamasekonzi 15 kusvika 180",
    show: "Ratidza",
    showComment: "Ratidza mashoko",
    showCountdownLiveChatRoomBefore: "Ratidza kuverenga kuchidzokera kumashure neimba yekukurukura yeLive vhidhiyo isati yatamba.",
    showDanmaku: "Ratidza danmaku",
    showDislikeCount: "Ratidza huwandu hwekusada",
    showLess: "Ratidza zvishoma",
    shownWhenAViewerSLanguage: "Inoratidzwa kana mutauro wemuoni usina chifukidzo chakashandurirwa munharaunda.",
    sign: "Pinda",
    signInNow: "Pinda Iye Zvino",
    signInToDeleteVideos: "Pinda kuti udzime mavhidhiyo.",
    signInToKurotubeStudio: "Pinda kuKuroTube Studio",
    signInToManageUploadQueues: "Pinda kuti utarisire mitsara yekuisa, zvirimo zvevhidhiyo, ongororo yekuchengeta, uye Kutanga dzechiteshi.",
    signInToSubmitAnAppeal: "Pinda kuti utumire kukwidza.",
    signLanguageInterpreterPip: "Muturikiri weMutauro Wemasaini (Pip)",
    signLanguageTracksMustBeOf: "Nzira dzeMutauro Wemasaini dzinofanira kuva dzemhando yevhidhiyo.",
    someTracksFailedToUpload: "Dzimwe nzira hadzina kukwanisa kuiswa.",
    splitEpisodeSegmentsSoViewersCan: "Patsanura zvikamu zvechikamu kuti vaoni vakwanise kusvetukira kunguva dzakakosha",
    standardDubbingAudio: "Kududzira Kwakajairika / Ruzha",
    standardKurotubeLicense: "Rezinesi Rakajairika reKuroTube",
    standardSubtitles: "Zvinyorwa Zvidiki Zvakajairika",
    standardVideoVersion: "Shanduro Yakajairika yeVhidhiyo",
    start: "Tanga",
    startSeconds: "Tanga (masekonzi)",
    startPart: "Tanga Chikamu",
    startTimeForChapter: "Nguva yekutanga yechitsauko",
    stop: "Mira",
    stopPracticeMode: "Misa modhi yekudzidzira",
    stopShortsRecording: "Misa kurekodha kweMapfupi",
    storageUsed: "Kuchengetedza kwashandiswa:",
    studioComplianceQuality: "Kutevedzera kweStudio neMhando",
    studyFriendly: "Inobatsira Kudzidza",
    studyFriendly_2: "Inobatsira-Kudzidza",
    submitModerationAppeal: "Tumira Kukwidza Kwekuenzanisa",
    subtitleFileIsEmpty: "Faira rezvinyorwa zvidiki harina chinhu.",
    subtitleLabel: "Zita rezvinyorwa zvidiki",
    subtitleLabelAutoFilledByLanguage: "Zita rezvinyorwa zvidiki (rakazadzwa zvoga nemutauro)",
    subtitleLanguage: "Mutauro wezvinyorwa zvidiki",
    subtitlesVttSrtAssAiCaptions: "Zvinyorwa Zvidiki (VTT / SRT / ASS) neZvinyorwa zveAI",
    subtitlesAudio: "Zvinyorwa Zvidiki neRuzha",
    subtitlesLyricsAudioVideo: "Zvinyorwa Zvidiki, Mazwi, Ruzha neVhidhiyo",
    suchAsPaidProductPlacementSponsorships: "Sekuisa chigadzirwa chakabhadharwa, kutsigira, kana kubvumidza.",
    syncedLyricsKaraokeLrcEnhancedLrc: "Mazwi Akawiriraniswa neKaraoke (LRC / LRC Yakawedzerwa / VTT)",
    tapUploadAboveToSelectA: "Bata Isa iri pamusoro kuti usarudze vhidhiyo uye upedze ruzivo rwayo rwekubudisa.",
    targetAiSubtitleLanguage: "Mutauro unotarwa wezvinyorwa zvidiki zveAI",
    tellViewersAboutYourVideoTimestamps: "Udza vaoni nezvevhidhiyo yako, nguva, rukudzo, kana ma#tegi",
    testNewUploadEvent: "Edza chiitiko chitsva chekuisa",
    testThumbnailsTitlesWithStatisticalSignificance: "Edza zvifukidzo nemisoro nekukosha kwenhamba",
    testTitlesAndThumbnails: "Edza misoro nezvifukidzo",
    theVideoOwnerDisabledClipCreation: "Muridzi wevhidhiyo akadzima kugadzirwa kweclip kwevhidhiyo iyi.",
    thereAreNoActiveWarningsOr: "Hapana yambiro dziri kushanda kana zvirango zvekuenzanisa paakaundi yako.",
    thumbnailSubtitles: "Chifukidzo neZvinyorwa Zvidiki",
    thumbnailBUrlData: "Kero / dhata yeChifukidzo B",
    thumbnailCUrlData: "Kero / dhata yeChifukidzo C",
    thumbnailTranslations: "Shanduro dzeChifukidzo",
    thumbnailVariantC: "Shanduro C yeChifukidzo",
    time: "Nguva:",
    timestampSeconds: "Nguva (Masekonzi)",
    titleEGFrierenSawanoHiroyuki: "Musoro (semuenzaniso, Frieren, Sawano Hiroyuki — Ost)",
    titleThumbnailABExperiment: "Muedzo weA/B weMusoro neChifukidzo",
    titleThumbnailABExperiments: "Miedzo yeA/B yeMusoro neChifukidzo",
    titleThumbnailRolledBackToBaseline: "Musoro nechifukidzo zvadzokera kumavambo.",
    titleThumbnailOrTrackListChanged: "Musoro, chifukidzo, kana rondedzero yenzira zvachinja kubva paripoti yekupedzisira yeQA. Mhanyisa QA zvakare usati wabudisa kuti mhedzisiro irambe yakarurama.",
    to: "ku",
    toHelpViewersDiscoverYourVideo: "kubatsira vaoni kuwana vhidhiyo yako.",
    topicBroadcastNote: "Musoro / Chinyorwa Chekutepfenyura",
    totalCalls: "Mafoni Ose",
    totalDuration: "Nguva Yose:",
    totalViews: "kuona kwose",
    trackRemoved: "Nzira yabviswa",
    trackVersionHistory: "Nhoroondo yeShanduro yeNzira",
    unlisted: "isina kunyorwa",
    unlisted_2: "Isina Kunyorwa",
    unpin: "Bvisa pini",
    unsupportedVideoFormat: "Mhando yevhidhiyo isingatsigirwi.",
    upcomingEpisodeTitle: "Musoro weChikamu Chiri Kuuya",
    upload: "Isa",
    upload1OrMultipleAudioDubs: "Isa 1 kana Kududzira Kwakawanda kweRuzha",
    upload1OrMultipleVideoDub: "Isa 1 kana Nzira Dzakawanda dzeKududzira Vhidhiyo",
    upload1OrMultipleVttSrt: "Isa 1 kana Mafaira Akawanda eVTT / SRT / ASS",
    uploadFailed: "Kuisa kwakundikana",
    uploadFormat: "Mhando Yekuiswa",
    uploadFromGallery: "Isa kubva kugalari",
    uploadNow: "Isa Iye Zvino",
    uploadSequentialAnimeTutorialEpisodes: "Isa zvikamu zvakatevedzana zveanime / zvidzidzo",
    uploadVideosViaTheUploadTab: "Isa mavhidhiyo kuburikidza netebhu yeIsa kuti utarisire ruzivo, zvinyorwa zvidiki, nehurongwa hwekuburitsa pano.",
    uploadingDetails: "Zviri kuisa ruzivo...",
    uploadingVideo: "Zviri kuisa vhidhiyo...",
    uploadsAreAutomaticallyPausedBecauseUpload: "Kuisa kunomira zvoga nokuti modhi ye \"Isa paWi-Fi chete\" iri kushanda.",
    uploadsAreSplitInto256Kb: "Kuisa kunopatsanurwa kuita zvikamu zve256 KB kuti zvikwanise kutangazve kana zvikabviswa. Vamiriri vezvifukidzo nema sprite ekutsvaga anotorwa zvakananga pamudziyo usati wavhura chidzitiro cheWedzera ruzivo.",
    usage: "Kushandisa:",
    useTheEditButtonOnEach: "Shandisa bhatani reGadzirisa pavhidhiyo imwe neimwe kuti utarisire Kuonekwa, Vateereri COPPA, musoro @kutaura kwechiteshi, Kusimudzira Kwakabhadharwa, Zvitsauko zveMutsara Wenguva, Zvinyorwa Zvidiki zveAI, neZvidzitiro Zvekupedzisira.",
    useTheSliderOrLeftRight: "Shandisa chisiraidhi kana makiyi emiseve yekuruboshwe/kurudyi pachiratidzo kuti ufambise masekonzi.",
    userIsNotAuthenticated: "Mushandisi haana kusimbiswa.",
    userNotFound: "Mushandisi haana kuwanikwa.",
    variantBThumbnail: "Chifukidzo B cheShanduro",
    variantBTitleMax2Title: "Musoro weShanduro B (Zvakawanda shanduro 2 dzemusoro)",
    versionHistory: "Nhoroondo yeShanduro",
    viaInviteLinkOnly: "Kuburikidza nelink yekukoka chete",
    videoCards: "Makadhi eVhidhiyo",
    videoChapters: "Zvitsauko zveVhidhiyo",
    videoDeleted: "Vhidhiyo yadzimwa",
    videoDescriptionUpTo10000Characters: "Tsananguro yevhidhiyo kusvika kumavara 10000",
    videoDetailsUploadedSaved: "Ruzivo rwevhidhiyo rwaiswa nekuchengetwa",
    videoDubbingTrackLanguageVersion: "Nzira yeKududzira Vhidhiyo / Shanduro yeMutauro",
    videoDubbingTrackLanguage: "Mutauro wenzira yekududzira vhidhiyo",
    videoDubbingTracks: "Nzira dzeKududzira Vhidhiyo",
    videoFrameOptions: "Sarudzo dzeFuremu yeVhidhiyo",
    videoFrameSampling: "Kutora Sampuli yeFuremu yeVhidhiyo",
    videoLocation: "Nzvimbo yeVhidhiyo",
    videoMoodVibeMoodDiscovery: "Manzwiro eVhidhiyo / Mamiriro (Kuwana Manzwiro)",
    videoMoodSpoilerProtectionAiLanguage: "Manzwiro eVhidhiyo, Kudzivirira Spoiler, AI, Mutauro neMaTag",
    videoNotFound: "Vhidhiyo haina kuwanikwa.",
    videoPassedAllPreFlightQa: "Vhidhiyo yapasa kuongorora kwese kwePre-Flight QA!",
    videoPreview: "Kuona Kwekutanga kweVhidhiyo",
    videoReadyCompleteDetailsBeforePublishing: "Vhidhiyo yagadzirira! Pedzisa ruzivo usati wabudisa.",
    videoRemoval: "Kubviswa kweVhidhiyo",
    videoSyncOffsetMilliseconds: "Kutsauka kwekuwirirana kwevhidhiyo mumamilliseconds",
    videoTagsCommaSeparatedMax20: "MaTag eVhidhiyo (Akapatsanurwa nemakoma, zvakawanda 20)",
    videoTitleIsRequired: "Musoro wevhidhiyo unodiwa.",
    videoTitleMustBe100Characters: "Musoro wevhidhiyo unofanira kuva mavara 100 kana mashoma.",
    videoTrackLabel: "Zita renzira yevhidhiyo",
    videosCommentsCommunityPosts: "mavhidhiyo, mashoko nepositi dzen haraunda",
    viewAll: "Ona zvese",
    viewerClipping: "Kucheka kweMuoni",
    viewerSuggestions: "Mazano eVaoni",
    viewers: "vaoni",
    views: "kuona",
    visibility: "Kuonekwa",
    warningHistoryAppealStatus: "Nhoroondo yeYambiro neMamiriro eKukwidza",
    warnings: "Yambiro",
    webhookCreatedCopyYourHmacSigning: "Webhook yagadzirwa. Kopa chakavanzika chako chekusaina HMAC izvozvi.",
    webhookDeliveryLogNotFound: "Logi yekutumira yewebhook haina kuwanikwa.",
    webhookDeliveryLogsMax5Retries: "Malogi eKutumira Webhook (Kuedza Zvakare Kwakawanda 5 + Tsamba Yakafa)",
    webhookEnabled: "Webhook yagoneswa.",
    webhookEndpointUrl: "Kero yeMagumo eWebhook",
    webhookEndpointUrlIsInvalidOr: "Kero yeMagumo eWebhook haisi yechokwadi kana yakavharwa.",
    webhookHmacSigningSecretShownOnce: "Chakavanzika Chekusaina HMAC cheWebhook (Chinoratidzwa Kamwe Chete)",
    webhookName: "Zita reWebhook",
    webhookNameEGDiscordRelay: "Zita rewebhook (semuenzaniso, Discord Relay)",
    webhookNameCannotBeEmpty: "Zita rewebhook harigoni kuva risina chinhu.",
    webhookNotFound: "Webhook haina kuwanikwa.",
    webhookRevoked: "Webhook yakabviswa.",
    webhookSigningSecretRotated: "Chakavanzika chekusaina webhook chatenderedzwa.",
    webhooksOkDlq: "MaWebhook (OK / DLQ)",
    webvttStoredInBlob: "WebVTT yakachengetwa mublob.",
    whatAreYouWorkingOnShare: "Uri kushanda pachii? Goverana ma clip, sarudzo, kana kuburitswa kwako kwichangoburwa...",
    winningVariantAppliedToVideo: "Shanduro inokunda yashandiswa pavhidhiyo!",
    writeAClearRejectionReasonFor: "Nyora chikonzero chakajeka chekuramba chemupi...",
    writeAMessageOrAttachA: "Nyora meseji kana batanidza mufananidzo/vhidhiyo kutanga.",
    writeFullEpisodeSynopsisKeyChapter: "Nyora pfupiso yakazara yechikamu, nguva dzakakosha dzechitsauko, rukudzo rwemimhanzi, ma chinongedzo ekutaura, kana @taura zviteshi zvevabatsiri...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id> (shandisa sekiyi yeidempotency)",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: Zvikumbiro zvakawanda paminiti zvekiyi yeAPI",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: Quota yasara muhwindo riri kushanda",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Gadzirisa patsva: Masekonzi eEpoch apo quota inotanga patsva",
    xRayCardCategory: "Chikamu cheKadhi reX-Ray",
    xRayCardEditedPublished: "Kadhi reX-Ray ragadziriswa nekubudiswa.",
    xRayCardUpdated: "Kadhi reX-Ray ragadziridzwa.",
    xRayInfoCards: "Makadhi eRuzivo eX-Ray",
    xRayInfoCardsCommunitySuggestions: "Makadhi eRuzivo eX-Ray neMazano eNharaunda",
    xRayPublishStatus: "Mamiriro ekubudisa eX-Ray",
    xRaySuggestionEditedPublished: "Zano reX-Ray ragadziriswa nekubudiswa.",
    xRaySuggestions: "Mazano eX-Ray",
    yesItIsMadeForKids: "Hongu, yakagadzirirwa vana",
    youCanChoose1ImageFor: "Unogona kusarudza mufananidzo 1 wemutauro wakasarudzwa, kana kusarudza mafaira akawanda ane mazita ",
    youDoNotHaveAnySeries: "Hausi wane nhevedzano parizvino. Gadzira nhevedzano yako yekutanga pamusoro!",
    youDoNotHavePermissionTo: "Hausi nemvumo yekudzima vhidhiyo iyi.",
    youDoNotHavePermissionTo_2: "Hausi nemvumo yekugadzirisa vhidhiyo iyi.",
    yourAccountIsSuspendedBanned: "Akaundi Yako Yakamiswa (Yakarambidzwa)",
    zone: "Nzvimbo:",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " maakaundi ekutarisira demo seeder, kuenzanisa, mhinduro dzevashandisi, nekuchengetedza.",
    demoBadgeOnCards: "\"DEMO\" Bheji paMakadhi",
    demoBadgeShown: "\"DEMO\" bheji yaratidzwa.",
    demoFiles: "/demo/ Mafaira",
    accessDeniedAdminOnly: "Kupinda Kwakarambwa • Vatungamiri Chete",
    accountAppeal: "Kukwidza kweAkaundi",
    accountBanLifted: "Kurambidzwa kweakaundi kwabviswa.",
    actionReasonNoteForWarningBan: "Chinyorwa chechikonzero chechiito (cheyambiro / kurambidza)...",
    active: "Inoshanda",
    actor: "Mutambi:",
    addHomeBanner: "Wedzera Bhena reKumba",
    addShopItemVirtualCoins: "Wedzera Chinhu cheChitoro (Mari dzeKuro dzeVirtual)",
    adminConsole: "Konisoru yeMutungamiri",
    adminPermissionRequired: "Mvumo yeMutungamiri Inodiwa",
    allDemoDocuments: "Zvinyorwa zvese zvedemo",
    andThe: "ne",
    appealApprovedAccountContentRestored: "Kukwidza kwabvumirwa uye akaundi/zvirimo zvadzorerwa.",
    appealRejected: "Kukwidza kwarambwa.",
    approve: "Bvumidza",
    approvedByAdmin: "Yabvumirwa nemutungamiri",
    auto: "Zvoga",
    avatarFrame: "Furemu yeAvatar",
    badgeEGNew: "Bheji (semuenzaniso, Itsva)",
    badgeLabel: "Zita reBheji",
    banAccount: "Rambidza Akaundi",
    banned: "YAKARAMBIDZWA",
    bannerDeleted: "Bhena radzimwa.",
    banners: "Mabhena",
    bannersList: "Rondedzero yeMabhena",
    browser: "Bhurawuza:",
    coinPrice: "Mutengo weMari",
    coinReward: "Mubairo weMari",
    coinShopItemAdded: "Chinhu cheChitoro cheMari chawedzerwa!",
    coins: "Mari",
    consumableItem: "Chinhu Chinopedzwa",
    cosmeticItemName: "Zita rechinhu chekushongedza...",
    create5FeaturedCreatorChannelsKagero: "Gadzira zviteshi 5 zvevagadziri vakasarudzwa (Kagero Renderworks, Hibiki Soundcraft, Pelagic & Polar, Vektor Optik Lab, Sinema Senja Chengeta), mavhidhiyo 14 ekutanga (360p-4K, 24-240 Fps), Mapfupi 12, kududzira kunosarudzwa, zvinyorwa zvidiki zveVTT, zvitsauko nedanmaku.",
    createSeasonalEvent: "Gadzira Chiitiko cheMwaka",
    daily: "Zuva Nezuva",
    dailyCheckIn: "Kupinda Kwezuva Nezuva",
    danmakuStyle: "Maitiro eDanmaku",
    deleteText: "Dzima",
    deleteAll: "Dzima Zvese",
    deleteAllDemo: "Dzima demo rese",
    deleteAllDemoData: "Dzima Dhata Rese reDemo?",
    deleteDemo: "DZIMA DEMO",
    demoChannels: "Zviteshi zveDemo",
    demoDataGenerationCancelled: "Kugadzirwa kwedhata redemo kwakanzurwa.",
    demoDataStatus: "Mamiriro eDhata reDemo",
    demoSeederQuickUploadModerationFeedback: "Demo seeder, kuisa kunokurumidza, kuenzanisa, mhinduro nekuchengetedza.",
    demoVideos: "mavhidhiyo edemo",
    description: "Tsananguro",
    device: "Mudziyo:",
    durationDays: "Nguva (mazuva)",
    eventAccentColor: "Ruvara rwekukoshesa chiitiko",
    eventDeleted: "Chiitiko chadzimwa.",
    event: "Chiitiko:",
    evidence: "Uchapupu:",
    exampleKurotubeEpisode1Teaser: "Muenzaniso: KuroTube Chikamu 1 Teaser",
    excluded: "zvisingabatanidzwi.",
    expReward: "Mubairo weEXP",
    failedToAddShopItem: "Haina kukwanisa kuwedzera chinhu chechitoro.",
    failedToApproveAppeal: "Haina kukwanisa kubvumidza kukwidza.",
    failedToApproveVideo: "Haina kukwanisa kubvumidza vhidhiyo.",
    failedToBanTargetAccount: "Haina kukwanisa kurambidza akaundi inotarwa.",
    failedToDeleteBanner: "Haina kukwanisa kudzima bhena.",
    failedToDeleteDemoData: "Haina kukwanisa kudzima dhata redemo.",
    failedToDeleteEvent: "Haina kukwanisa kudzima chiitiko.",
    failedToDeleteMission: "Haina kukwanisa kudzima basa.",
    failedToDeleteReportTarget: "Haina kukwanisa kudzima chinangwa cheripoti.",
    failedToDeleteShopItem: "Haina kukwanisa kudzima chinhu chechitoro.",
    failedToDeleteVideo: "Haina kukwanisa kudzima vhidhiyo.",
    failedToDismissReport: "Haina kukwanisa kurasa ripoti.",
    failedToHideVideo: "Haina kukwanisa kuvanza vhidhiyo.",
    failedToPopulateDemoData: "Haina kukwanisa kuzadza dhata redemo.",
    failedToRejectAppeal: "Haina kukwanisa kuramba kukwidza.",
    failedToSaveBanner: "Haina kukwanisa kuchengetedza bhena.",
    failedToSaveEvent: "Haina kukwanisa kuchengetedza chiitiko.",
    failedToSaveMission: "Haina kukwanisa kuchengetedza basa.",
    failedToSendWarning: "Haina kukwanisa kutumira yambiro.",
    failedToUpdateBadgeSetting: "Haina kukwanisa kugadziridza kugadzika kwebheji.",
    failedToUpdateBannerStatus: "Haina kukwanisa kugadziridza mamiriro ebhena.",
    failedToUpdateEventStatus: "Haina kukwanisa kugadziridza mamiriro echiitiko.",
    failedToUpdateFeedbackStatus: "Haina kukwanisa kugadziridza mamiriro emhinduro.",
    failedToUpdateItemStatus: "Haina kukwanisa kugadziridza mamiriro echinhu.",
    failedToUpdateMissionStatus: "Haina kukwanisa kugadziridza mamiriro ebasa.",
    failedToUpdateUserBanStatus: "Haina kukwanisa kugadziridza mamiriro ekurambidza mushandisi.",
    failedToUploadVideo: "Haina kukwanisa kuisa vhidhiyo.",
    featured: "YAKASARUDZWA",
    featuredContentCuratedByKurotubeAdmins: "Zvirimo zvakasarudzwa zvakagadzirwa nevatungamiri veKuroTube.",
    feedback: "Mhinduro",
    feedbackBugReportsInbox: "Inbox yeMhinduro neMishumo yeBug",
    feedbackScreenshotAttachment: "Chinamatidzwa chemufananidzo wemhinduro",
    fillDemoData: "Zadza dhata redemo",
    folderWillBeDeletedYourReal: "fodha ichadzimwa. Mavhidhiyo ako chaiwo anoramba akachengeteka.",
    followChannel: "Tevedza Chiteshi",
    hide: "Vanza",
    highlightTitle: "Musoro wekusimbisa...",
    home: "Kumba",
    homeBannerAdded: "Bhena reKumba rawedzerwa.",
    ifEmptyAFrameIsAutomatically: "Kana isina chinhu, furemu inotorwa zvoga kubva pavhidhiyo.",
    imageUrlOptional: "Kero yeMufananidzo (inosarudzwa)",
    items: "Zvinhu",
    kuroOutfit: "Chipfeko cheKuro",
    kurotubeAdminPanel: "Pani yeMutungamiri weKuroTube",
    limitedSeasonalEvents: "Zviitiko Zvemwaka Zvine Muganhu",
    loadingAnalyticsSummary: "Zviri kurodha pfupiso yeongororo...",
    manageMissions: "Tarisira Mabasa",
    markAsShort916: "Maka sePfupi (9:16)",
    markAsSpoilerHeavy: "Maka seIne Spoiler Yakawanda",
    markDemoVideosOnTheFeed: "Maka mavhidhiyo edemo pafedhi.",
    markResolved: "Maka seYagadziriswa",
    markReviewed: "Maka seYaongororwa",
    mediaSize: "Saizi yeNhau",
    minLevel: "Nhomba Diki",
    missionDeleted: "Basa radzimwa.",
    missionTitleEGWatch5: "Musoro webasa (semuenzaniso, Tarisa Mavhidhiyo 5 eAnime)...",
    moderation: "Kuenzanisa",
    newMissionAdded: "Basa idzva rawedzerwa!",
    noAppealsSubmittedYet: "Hapana kukwidza kwakatumirwa parizvino.",
    noBannersSavedYet: "Hapana mabhena akachengetwa parizvino.",
    noMatchingAuditLogEntriesYet: "Hapana zvinyorwa zvelogi yekuongorora zvinoenderana parizvino.",
    noNonDemoAccountsRegisteredYet: "Hapana maakaundi asiri edemo akanyoreswa parizvino.",
    noReportsMatchThisFilter: "Hapana mishumo inoenderana nesefa iyi.",
    noSeasonalEventLinkGeneral: "Hapana chinongedzo yechiitiko chemwaka (Zvose)",
    noUserFeedbackMatchesTheFilter: "Hapana mhinduro yemushandisi inoenderana nesefa.",
    noVideosInDatabaseYet: "Hapana mavhidhiyo mudhatabhesi parizvino.",
    oneTime: "Kamwe Chete",
    openOnly: "Vhura Chete",
    openReports: "Mishumo Yakavhurika",
    or: "kana",
    originalVideoSourcesOfflineFallback: "Manyuko Ekutanga eVhidhiyo neKudzokera Kumashure Kana Pasina Indaneti",
    password: "Pasiwedhi:",
    pending: "yakamirira",
    phase: "Chikamu:",
    play: "Tamba",
    postComment: "Tumira Mashoko",
    previewToken: "Tokeni Yekuona Kwekutanga",
    profileTheme: "Dingindira reMbiri",
    publishVideo: "Budisa Vhidhiyo",
    quickInitial1VideoTitleUpload: "Kuisa kwekutanga kunokurumidza kwevhidhiyo 1 + musoro usati wasvika paStudio Stage 7.",
    quickUploadAdmin: "Kuisa Kunokurumidza (Mutungamiri)",
    readOnlyChronologicalTrailForSign: "Nzira yekuverenga chete yenguva yekupinda, 2FA, kubviswa kwezvikamu, nemiganhu yemwero.",
    realAnalyticsNonDemo: "Ongororo Chaiyo (Isiri Demo)",
    realChannels: "Zviteshi Chaiyo",
    realVideos: "Mavhidhiyo Chaiyo",
    reject: "Ramba",
    rejectedByAdmin: "Yarambwa nemutungamiri",
    reloadAnalytics: "Rodhazve Ongororo",
    reportDismissed: "Ripoti yaraswa.",
    reportsQueue: "Mutsara weMishumo",
    reviewAppeals: "Ongorora Kukwidza",
    reviewerNote: "Chinyorwa chemuongorori...",
    role: "Basa:",
    routeZonesAnime: "Nzira (/zones/anime)",
    route: "Nzira:",
    royaltyFreeVideoCatalog: "Katarogu yeVhidhiyo Isina Royalty",
    safeToReRunWithoutDuplicates: "Zvakachengeteka kumhanya zvakare pasina zvakapetwa. Dzima dhata redemo mushure mekunge mavhidhiyo chaiwo aiswa muStudio (Stage 7).",
    saveBanner: "Chengetedza Bhena",
    saveMission: "Chengetedza Basa",
    searchActionUidUsernameOrSummary: "Tsvaga chiito, UID, zita remushandisi, kana pfupiso...",
    seasonal: "Yemwaka",
    seasonalEventNameEGWinter: "Zita reChiitiko cheMwaka (semuenzaniso, Mutambo weWinter Reef)...",
    seasonalEventSaved: "Chiitiko chemwaka chachengetwa!",
    security: "Kuchengetedza",
    securityAuditLogImmutable: "Logi Yekuongorora Kuchengetedza (Isingachinjiki)",
    selectAVideoAndEnterA: "Sarudza vhidhiyo uye isa musoro kutanga.",
    sender: "Mutumiri:",
    shareVideo: "Goverana Vhidhiyo",
    shopItemDeleted: "Chinhu chechitoro chadzimwa.",
    shortEventDescription: "Tsananguro pfupi yechiitiko...",
    shortSubtitle: "Musoro mudiki pfupi...",
    shortVideoSummary: "Pfupiso pfupi yevhidhiyo...",
    showingUserFeedbackSubmittedFromSettings: "Zviri kuratidza mhinduro yemushandisi yakatumirwa kubva kuMagadzirirwo (S12-04) neNzvimbo Yekubatsira.",
    stickerPack: "Paki yeSticker",
    subCategory: "Chikamu Chidiki",
    switchAccount: "Chinja Akaundi",
    tagsCommaSeparated: "MaTag (akapatsanurwa nemakoma)",
    target: "Chinangwa",
    targetAccountBanned: "Akaundi inotarwa yakarambidzwa.",
    targetDeletedTakenDown: "Chinangwa chadzimwa/chabviswa.",
    testAccount: "Akaundi yekuedza:",
    thisPageIsOnlyAvailableFor: "Peji ino inowanikwa chete kune ",
    thumbnailOptional: "Chifukidzo (Chinosarudzwa)",
    toContinue: "kuenderera mberi:",
    toUpdateToTheLatestSeekable: "kugadziridza kufomati yazvino inotsvakwa.",
    total: "yose",
    type: "Mhando",
    typeDeleteDemoToConfirm: "Nyora DZIMA DEMO kuti usimbise.",
    unban: "Bvisa Kurambidza",
    until: "kusvika",
    uploadVideo: "Isa Vhidhiyo",
    userModeration: "Kuenzanisa kweMushandisi",
    usesOfficialRoyaltyFreeHttpsStreaming: "Inoshandisa manyuko epamutemo ekutepfenyura eHTTPS asina royalty (Wikimedia Commons, Indaneti Chengeta, Blender Nheyo, Vhidhiyo.js) nekudzokera otomatiki kumaclip emuno kana pasina indaneti.",
    videoApproved: "Vhidhiyo yabvumirwa.",
    videoDeleted: "Vhidhiyo yadzimwa.",
    videoFileMp4Webm: "Faira reVhidhiyo (MP4/WebM) *",
    videoHidden: "Vhidhiyo yakavanzwa.",
    videoMoodOptional: "Manzwiro eVhidhiyo (Anosarudzwa)",
    videoTitle: "Musoro weVhidhiyo *",
    videosShorts: "Mavhidhiyo neMapfupi",
    videosList: "Rondedzero yeMavhidhiyo",
    views: "Kuona",
    virtualCoinShop: "Chitoro cheMari dzeVirtual",
    warn: "Yambira",
    warningSentToUser: "Yambiro yatumirwa kumushandisi.",
    warnings: "Yambiro:",
    watchMinutes: "Maminitsi Ekuona",
    watchVideos: "Tarisa Mavhidhiyo",
    weekly: "Vhiki Nevhiki",
    zone: "Nzvimbo",
  },
  accessibility: {
    poseExpressionVariants: "(Misiyano yeChimiro/Chiso)",
    aBExperimentsRequire2To: "Miedzo yeA/B inoda misiyano 2 kusvika 3.",
    buttonsButtonRippleEffect: "Mabhatani (Bhatani neMhedzisiro yeRipple):",
    closeDrawer: "Vhara dhirowa",
    closeDrawer_2: "Vhara Dhirowa",
    closeReactionDuet: "Vhara Maitiro Duet",
    closeVoting: "Vhara Kuvhota",
    dangerButtonClicked: "Bhatani rengozi radzvanywa!",
    ghostButtonClicked: "Bhatani reghost radzvanywa!",
    iconbuttonClicked: "IconButton radzvanywa",
    localAccountVerificationEmailUseThe: "Imeyili yekusimbisa akaundi yemuno. Shandisa tokeni kana bhatani riri pazasi kuti uenderere mberi.",
    maximum2TitleVariants: "Misiyano yemusoro inodarika 2 haibvumirwi.",
    maximum3ThumbnailVariants: "Misiyano yethumbnail inodarika 3 haibvumirwi.",
    openAdminPanel: "Vhura Panera yeAdmin",
    openAnyVideoAndTapThe: "Vhura chero vhidhiyo wodzvanya bhatani reKudzidza riri pazasi pemutambi kuti utore mazwi kubva mumazwi epazasi.",
    openAnyVideoPlayerToCreate: "Vhura chero mutambi wevhidhiyo kuti ugadzire zvinyorwa zvenguva dzeMarkdown kana mabhukumaki emavara pabhara rekutsvaga.",
    openSlideDrawerDemo: "Vhura Demo reSlide Drawer",
    openVoting: "Vhura Kuvhota",
    outlineButtonClicked: "Bhatani reoutline radzvanywa!",
    primaryButtonClicked: "Bhatani guru radzvanywa!",
    secondaryButtonClicked: "Bhatani rechipiri radzvanywa!",
    toggle: "Chinja",
    toggleAllIcons: "Chinja Maikoni Ese",
    uploadedSintel1080pBlenderOpenMovie: "Yaiswa: Sintel 1080p Blender Vhura Firimu Ongororo!",
  },
  routes: {
    applicationError: "Kukanganisa kweApp",
    failedToLoadAdminPanel: "Kutadza Kurodha Panera yeAdmin",
    failedToLoadChannel: "Kutadza Kurodha Chiteshi",
    failedToLoadCircleDetails: "Kutadza Kurodha Ruzivo rweDenderedzwa",
    failedToLoadClipDetails: "Kutadza Kurodha Ruzivo rweClip",
    failedToLoadClips: "Kutadza Kurodha MaClip",
    failedToLoadCommunityCircles: "Kutadza Kurodha Madenderedzwa eNharaunda",
    failedToLoadCommunityGuidelines: "Kutadza Kurodha Mitemo yeNharaunda",
    failedToLoadContributionsHub: "Kutadza Kurodha Hub yeMipiro",
    failedToLoadConversation: "Kutadza Kurodha Hurukuro",
    failedToLoadDataInspector: "Kutadza Kurodha Muongorori weData",
    failedToLoadDevMailbox: "Kutadza Kurodha Bhokisi reTsamba reDev",
    failedToLoadDigitalWellbeing: "Kutadza Kurodha Hutano hweDigital",
    failedToLoadDownloads: "Kutadza Kurodha Zvakadhaunirodhwa",
    failedToLoadEmbedPlayer: "Kutadza Kurodha Mutambi weEmbed",
    failedToLoadFollowing: "Kutadza Kurodha Zvauri Kutevera",
    failedToLoadHelpCenter: "Kutadza Kurodha Nzvimbo yeRubatsiro",
    failedToLoadHelpTopic: "Kutadza Kurodha Musoro weRubatsiro",
    failedToLoadHistory: "Kutadza Kurodha Nhoroondo",
    failedToLoadHome: "Kutadza Kurodha Kumba",
    failedToLoadKuroReward: "Kutadza Kurodha Mubairo weKuro",
    failedToLoadKuroShop: "Kutadza Kurodha Chitoro cheKuro",
    failedToLoadKurotubeStudio: "Kutadza Kurodha Studio yeKuroTube",
    failedToLoadKurowrapped: "Kutadza Kurodha KuroWrapped",
    failedToLoadLikedVideos: "Kutadza Kurodha Mavhidhiyo Aunoda",
    failedToLoadMessages: "Kutadza Kurodha Mameseji",
    failedToLoadMyNotes: "Kutadza Kurodha Zvinyorwa Zvangu",
    failedToLoadNotifications: "Kutadza Kurodha Zviziviso",
    failedToLoadOnThisDay: "Kutadza Kurodha Ndangariro dzeZuva Rino",
    failedToLoadPasswordRecovery: "Kutadza Kurodha Kudzoreredza Pasiwedhi",
    failedToLoadPasswordReset: "Kutadza Kurodha Kugadzirisazve Pasiwedhi",
    failedToLoadPlaylists: "Kutadza Kurodha Mazita ekutamba",
    failedToLoadPrivacyPolicy: "Kutadza Kurodha Mutemo weKuvanzika",
    failedToLoadPrivateVault: "Kutadza Kurodha Vault Yakavanzika",
    failedToLoadProfile: "Kutadza Kurodha Mbiri",
    failedToLoadRegistrationPage: "Kutadza Kurodha Peji reKunyoresa",
    failedToLoadReleaseSchedule: "Kutadza Kurodha Hurongwa hweKuburitsa",
    failedToLoadSearchResults: "Kutadza Kurodha Mhedzisiro dzeKutsvaga",
    failedToLoadSeriesDetails: "Kutadza Kurodha Ruzivo rweSeries",
    failedToLoadSeriesHub: "Kutadza Kurodha Hub yeSeries",
    failedToLoadSettings: "Kutadza Kurodha Zvirongwa",
    failedToLoadShorts: "Kutadza Kurodha MaShorts",
    failedToLoadSignInPage: "Kutadza Kurodha Peji reKupinda",
    failedToLoadSplitView: "Kutadza Kurodha Maonero Akapatsanurwa",
    failedToLoadStudyMode: "Kutadza Kurodha Modhi yeKudzidza",
    failedToLoadStyleGuide: "Kutadza Kurodha Gwaro reMaitiro",
    failedToLoadTermsOfService: "Kutadza Kurodha Mitemo yeBasa",
    failedToLoadTopic: "Kutadza Kurodha Musoro",
    failedToLoadVideoPlayer: "Kutadza Kurodha Mutambi weVhidhiyo",
    failedToLoadVirtualCoinAccount: "Kutadza Kurodha Akaundi yeMari yeVirtual",
    failedToLoadWatchLater: "Kutadza Kurodha Tarisa Gare gare",
    failedToLoadZones: "Kutadza Kurodha Mazoni",
    pageNotFound: "Peji Haina Kuwanikwa",
  },
  gamification: {
    msg_1StreakShield: " (+1 Nhoo yeStreak)",
    streakFreezeActive: " (Kuomesa Streak kuri kushanda!)",
    buy: "+ Tenga",
    buyMore: "+ Tenga Zvakawanda",
    msg_1StreakFreezeCrystal: "+1 Kristaro Yekuomesa Streak",
    avatarFrame: "+Furemu yeAvatar",
    msg_1DayMissed1StreakFreeze: "Zuva 1 rakapotsa — 1 Kuomesa Streak kuchadzivirira streak yako nhasi.",
    accountIsInactiveOrRestricted: "Akaundi haisi kushanda kana yakavharirwa.",
    activeBoostsNone: "Maboost ari kushanda: Hapana",
    activity: "Chiitiko",
    allLevels: "Mazinga Ese",
    alreadyCheckedInToday: "Watopinda nhasi.",
    angry: "Kutsamwa",
    autoArmed: "Yakagadzirirwa Yega",
    avatarPreview: "Tarisa Mufananidzo wembiri",
    awesome: "Zvinoshamisa!",
    badgeUnlocked: "BHEJI RAVHURWA!",
    best: "Zvakanakisisa",
    bonusTidalCyanFrame: "Bhonesi: Furemu yeTidal Cyan",
    buy_2: "Tenga",
    buyNow: "Tenga Iye Zvino",
    cancelChangeMethod: "Kanzura neChinja Nzira",
    categorySpotlight: "Chikamu Chiri Pachena",
    checkStatusSimulatePaymentSuccess: "Tarisa Mamiriro / Tevedzera Kubhadhara Kwabudirira",
    checkInFailed: "Kupinda kwatadza",
    checkedInToday: "Wapinda Nhasi",
    claim: "Tora",
    claimed: "Yatorwa",
    claiming: "Kutora...",
    closeBadgeDetails: "Vhara ruzivo rwebheji",
    closeCelebration: "Vhara mhemberero",
    closeDialog: "Vhara nhaurirano",
    closePreview: "Vhara tariso",
    coinsDayCap: "Mari / Muganhu weZuva",
    common: "Zvakajairika",
    completeTargetToUnlock: "Pedzisa Chinangwa kuti Uvhure",
    copied: "Yakopwa!",
    current: "Iye Zvino",
    d7Grand: "D7 • Huru",
    dailyCheckIn: "Kupinda kweZuva Nezuva",
    dailyCoinCap: "Muganhu weMari weZuva",
    date: "Zuva",
    detail: "Ruzivo",
    downloadQr: "Dhaunirodha Qr",
    epic: "Epic",
    equip: "Pfeka",
    equipNow: "Pfeka Iye Zvino",
    equipped: "Yakapfekwa",
    equippedCosmeticUpdated: "Chishongo chakapfekwa chagadziridzwa!",
    excited: "Kufara",
    failedToClaimMission: "Kutadza kutora mishoni",
    failedToEquipItem: "Kutadza kupfeka chinhu",
    failedToUpdateProfileShowcase: "Kutadza kugadziridza kuratidzwa kwembiri",
    failedToUseItem: "Kutadza kushandisa chinhu",
    filterMonth: "Sefa mwedzi",
    fireShot: "Pfura Moto",
    frame: "Furemu",
    framePreview: "Tarisa Furemu",
    happy: "Kufara",
    instantQrisAllEWallets: "QRIS Yekukurumidza (MaE-Chikwama Ese)",
    insufficientVirtualCoinsBalance: "Mari yeVirtual yasara ishoma.",
    itemIsNotAvailableInThe: "Chinhu hachiwanikwi muchitoro.",
    itemNotOwnedInInventory: "Chinhu hachisi chako muzvinhu zvako.",
    jealous: "Godo",
    kuroInteractive: "Kuro (Inodyidzana)",
    kuroCostume: "Chipfeko cheKuro",
    kuroMascot: "Mascot weKuro",
    kuroRewardNavigation: "Kufamba kweMubairo weKuro",
    kuroShop: "Chitoro cheKuro",
    kuroShopCategories: "Zvikamu zveChitoro cheKuro",
    kuroShopCategoryCarousel: "Carousel yeZvikamu zveChitoro cheKuro",
    kyuuuTapKuroToChat: "Kyuuu~! Dzvanya Kuro kuti utaure!",
    ledger: "Bhuku reRekodhi",
    ledgerEntryDetails: "Ruzivo rweChinyorwa cheBhuku",
    legendary: "Ngano",
    levelUp: "KUKWIRA NHANHO!",
    levels06Roadmap: "Mepu yeMazinga 0–6",
    limited: "Zvishoma",
    limitedEvent: "CHIITIKO CHISHOMA",
    list: "Rondedzero",
    locked: "Yakakiyiwa",
    love: "Rudo",
    maxLevel: "Nhanho yepamusoro",
    minimize: "Deredza",
    missed2DaysCheckInRestarts: "Wakapotsa mazuva 2 kana kupfuura — kupinda kunotanga patsva kubva paZuva 1.",
    missionNotFound: "Mishoni haina kuwanikwa.",
    missionProgressHasNotReachedThe: "Kufambira mberi kwemishoni hakusati kwasvika pachinangwa.",
    missionRewardHasAlreadyBeenClaimed: "Mubairo wemishoni watotorwa kare panguva ino.",
    mood: "Mamiriro",
    needCoins: "Unoda Mari",
    newPerksUnlocked: "Zvakanakira Zvitsva Zvavhurwa:",
    nextItem: "Chinhu chinotevera",
    noActiveMissions: "Hapana Mishoni Dziri Kushanda",
    noBadgesInThisCategory: "Hapana Mabheji Muchikamu Chino",
    noMatchingOutfitsOrItemsFound: "Hapana zvipfeko kana zvinhu zvinoenderana zvakawanikwa.",
    noPublicCatalogVideosFoundYet: "Hapana mavhidhiyo eruzhinji ekatalogi akawanikwa parizvino.",
    noUnlockedBadgesYet: "Hapana Mabheji Akavhurwa Parizvino",
    notOwned0x: "Hausi muridzi (0x)",
    on: "Yakabatidzwa",
    onlyAdminsCanDeleteCatalogItems: "MaAdmin chete ndivo vanogona kudzima zvinhu zvekatalogi.",
    onlyAdminsCanManageSeasonalEvents: "MaAdmin chete ndivo vanogona kutonga zviitiko zvemwaka.",
    onlyAdminsCanModifyMissions: "MaAdmin chete ndivo vanogona kushandura mishoni.",
    onlyAdminsCanModifyShopItems: "MaAdmin chete ndivo vanogona kushandura zvinhu zvechitoro.",
    openKuroBuddy: "Vhura Shamwari yeKuro",
    outOfStockPurchaseOneFirst: "Zvapera. Tenga chimwe chekutanga muChitoro cheKuro.",
    owned: "Ndechako",
    pet: "Chipfuwo",
    pinned: "Yakanamirwa",
    pressFireShotToPreviewLive: "Dzvanya \"Pfura Moto\" kuti utarise danmaku inobhururuka ichirarama",
    previewOnProfileCardBackdrop: "Tarisa pakadhi rembiri kumashure",
    previousItem: "Chinhu chapfuura",
    progress: "Kufambira Mberi",
    purchaseFailed: "Kutenga kwatadza",
    rare: "Zvishoma",
    readyToday: "Yakagadzirira Nhasi",
    recommend: "Kurudzira",
    removeFromShowcase: "Bvisa kubva paKuratidzwa",
    rest: "Zorora",
    rewardsOutfits: "Mibairo neZvipfeko",
    sad: "Kusuwa",
    scared: "Kutya",
    searchLedger: "Tsvaga bhuku...",
    searchOutfitsFramesDanmakuStickers: "Tsvaga zvipfeko, mafuremu, danmaku, zvimiti...",
    selectKuroMood: "Sarudza Mamiriro eKuro:",
    serverVerified: "Yasimbiswa neServer",
    shopItemNotFound: "Chinhu chechitoro hachina kuwanikwa.",
    showAll: "Ratidza Zvese",
    showAllBadges: "Ratidza Mabheji Ese",
    signInIsRequired: "Kupinda kunodiwa.",
    signInToEarnLevel06: "Pinda kuti uwane Exp yeNhanho 0–6, maStreak eKupinda kweZuva Nezuva, mishoni, nemabheji 34 ane mifananidzo.",
    signInToEquipItems: "Pinda kuti upfeke zvinhu.",
    signInToPreviewAndUnlock: "Pinda kuti utarise uye uvhure zvipfeko zveKuro, mafuremu eavatar, matheme embiri, uye zvinhu zvekushandisa neMari yeVirtual.",
    signInToTrackYourVirtual: "Pinda kuti uteedzere Mari yako yeVirtual neEXP yasara.",
    signInWithAnActiveAccount: "Pinda neakaundi iri kushanda kuti utore mishoni.",
    signInWithAnActiveAccount_2: "Pinda neakaundi iri kushanda kuti uite kupinda kwezuva nezuva.",
    signInWithAnActiveAccount_3: "Pinda neakaundi iri kushanda kuti utenge.",
    signInWithAnActiveAccount_4: "Pinda neakaundi iri kushanda kuti ushandise zvinhu zvekushandisa.",
    sort: "Ronga:",
    statusUnlocked: "Mamiriro: Yavhurwa!",
    streakFreezeCrystalWorksAutomaticallyTo: "Kristaro Yekuomesa Streak inoshanda yega kudzivirira streak yako kana ukapotsa zuva 1.",
    streakFreezeCrystals: "Makristaro Ekuomesa Streak",
    supportedByAllEWalletsMobile: "Inotsigirwa neMaE-Chikwama Ese neMobile Banking",
    table: "Tafura",
    tapKuroToSeeReactions: "Dzvanya Kuro kuti uone maitiro!",
    tapKuro: "Dzvanya Kuro!",
    tapLevel: "Dzvanya nhanho",
    tapTakoOrPickAnExpression: "Dzvanya Tako kana sarudza chimiro pazasi!",
    theme: "Dingindira",
    thisSeasonalEditionItemIsNo: "Chinhu chino chemwaka hachisisiri kushanda.",
    tickle: "Kwenya",
    timestamp: "Nguva",
    toggleKuroBuddyPanel: "Chinja panera yeShamwari yeKuro",
    totalPayment: "Mubhadharo Wese",
    tryText: "Edza",
    trySelectingAnotherMissionFilter: "Edza kusarudza imwe sefa yemishoni.",
    unlockThisBadgeFirstToShowcase: "Vhura bheji iri kutanga kuti uriratidze.",
    unlocked: "Yavhurwa",
    upcoming: "Zviri Kuuya",
    use: "Shandisa",
    utilityItemNotFound: "Chinhu chekushandisa hachina kuwanikwa.",
    validFor: "Inoshanda kwe:",
    verifiedLedgerEntries: "zvinyorwa zvebhuku zvakasimbiswa",
    verifyingBankIndonesiaQris: "Kusimbisa Bank Indonesia QRIS...",
    viewEventMissions: "Ona Mishoni dzeChiitiko",
    virtualCoins: "Mari dzeVirtual",
    watchVideosPostCommentsOrCheck: "Tarisa mavhidhiyo, nyora makomendi, kana pinda zuva nezuva kuti uvhure mabheji ako ekutanga.",
    yaaawnKuroIsTakingA5: "Yaaawn... Kuro ari kurara kwemaminitsi 5... Zzz",
    youAlreadyOwnThisCosmeticItem: "Watova muridzi wechinhu ichi chekushongedza.",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1 (Yemuno)",
    accountCreatedPleasePersonalizeYourProfile: "Akaundi yagadzirwa! Ndapota gadzirisa mbiri yako.",
    accountEmailAddress: "Kero yeImeyili yeAkaundi",
    accountNotFoundToComplete2fa: "Akaundi haina kuwanikwa kuti ipedze kusimbisa kwe2FA.",
    addAnotherAccount: "Wedzera Imwe Akaundi",
    alreadyHaveAnAccount: "Watova neakaundi?",
    anErrorOccurredWhileProcessingThe: "Kukanganisa kwaitika pakugadzirisa chikumbiro.",
    and: "uye",
    animeFanContentCreatorOnKurotube: "Mudi weanime nemugadziri wezvinyorwa paKuroTube!",
    appTheme: "Dingindira yeApp",
    appearanceLanguage: "Chitarisiko neMutauro",
    available: "Chiripo",
    backToSignIn: "Dzokera kuKupinda",
    becauseKurotubeRunsOnALocal: "Nekuti KuroTube inomhanya paStage 2 backend yemuno, imeyili yekutevedzera yatumirwa ku ",
    checkingAvailability: "Kutarisa kuwanikwa...",
    chooseAGoogleAccount: "Sarudza akaundi yeGoogle",
    chooseAnActiveKurotubeAccount: "Sarudza akaundi yeKuroTube iri kushanda",
    chooseYourProfileAvatar: "Sarudza Mufananidzo wembiri yeMbiri Yako",
    chooseYourVisualThemeAndApp: "Sarudza dingindira yako yekuona nemutauro weapp",
    closeAccountSwitcher: "Vhara chinja akaundi",
    closeSignIn: "Vhara kupinda",
    confirmNewPassword: "Simbisa Pasiwedhi Itsva",
    connecting: "Kubatanidza...",
    continue: "Enderera",
    continueThisAction: "enderera chiito ichi",
    continueToKurotubeWithOneTap: "Enderera kuKuroTube nekudzvanya kumwe:",
    continueWatchingAsGuest: "Enderera Kuona seMueni",
    continueWithThisEmail: "Enderera neimeyili ino",
    createAStrongNewPasswordFor: "Gadzira pasiwedhi itsva yakasimba yeakaundi yako yeKuroTube",
    createKurotubeAccount: "Gadzira Akaundi yeKuroTube",
    createNewAccount: "Gadzira Akaundi Itsva",
    creatingAccount: "Kugadzira akaundi...",
    currentPasswordIsIncorrect: "Pasiwedhi iripo haina kunaka",
    darkTheme: "Dingindira Yakasviba",
    dateOfBirthMin13Years: "Zuva reKuzvarwa (Min. makore 13)",
    demoAccountsAreForInteractionSimulation: "Maakaundi edemo ndeekutevedzera kudyidzana chete uye haagoni kushandiswa kupinda.",
    demoAccountsCannotBeUsedTo: "Maakaundi edemo haagoni kushandiswa kupinda.",
    devMailboxDevMailbox: "Bhokisi reTsamba reDev (/dev/mailbox)",
    displayName: "Zita Rekuratidza",
    emailAddress: "Kero yeImeyili",
    emailOrUsername: "Imeyili kana zita rekushandisa",
    emailOrUsernameNotFound: "Imeyili kana zita rekushandisa harina kuwanikwa",
    enterOneOfYourUnusedSingle: "Isa imwe yemakodhi ako ekudzoreredza asina kushandiswa ekushandisa kamwe chete (semuenzaniso ABCD-1234).",
    enterThe6DigitCodeFrom: "Isa kodhi ine manhamba 6 kubva kuapp yako yekusimbisa.",
    enterYourEmailOrUsername: "Isa imeyili yako kana zita rekushandisa...",
    enterYourPassword: "Isa pasiwedhi yako...",
    enterYourRegisteredEmailToReceive: "Isa imeyili yako yakanyoreswa kuti ugamuchire chinongedzo chekudzoreredza",
    exampleSakuraHaruka: "Muenzaniso: Sakura Haruka",
    failedToResetPassword: "Kutadza kugadzirisazve pasiwedhi",
    failedToSwitchAccount: "Kutadza kuchinja akaundi",
    failedToSwitchProfile: "Kutadza kuchinja mbiri",
    fair: "Zvakanaka",
    finishEnterHome: "Pedzisa nePinda Kumba",
    forgotPassword: "Wakanganwa pasiwedhi?",
    forgotPassword_2: "Wakanganwa Pasiwedhi?",
    googleSignInFailedPleaseTry: "Kupinda neGoogle kwatadza. Ndapota edza zvakare.",
    hidePassword: "Vanza pasiwedhi",
    iAgreeToKurotube: "Ndinobvuma kuKuroTube",
    invalidAuthenticatorCode: "Kodhi yeAuthenticator haina kunaka.",
    invalidEmailAddressFormat: "Maitiro ekero yeimeyili haana kunaka",
    invalidOrAlreadyUsedRecoveryCode: "Kodhi yekudzoreredza haina kunaka kana yatova kushandiswa.",
    joinTheLargestCommunityOfAnime: "Joinha nharaunda huru kwazvo yevagadziri veanime nevaoni",
    kidsProfile: "Mbiri yeVana",
    kurotubeUsersMustBeAtLeast: "Vashandisi veKuroTube vanofanira kunge vane makore 13 zvichikwira.",
    kurotubeWillTailorVideoRecommendationsOn: "KuroTube ichagadzirisa kurudziro dzemavhidhiyo pafeed yako yekumba",
    lightTheme: "Dingindira Yakajeka",
    minimum8Characters: "Zvishoma manhamba 8...",
    mustBeSignedIn: "Unofanira kunge wapinda",
    mustBeSignedInToChange: "Unofanira kunge wapinda kuti uchinje pasiwedhi",
    mustBeSignedInToUpdate: "Unofanira kunge wapinda kuti ugadziridze mbiri",
    nameEmailCom: "zita@imeyili.com",
    nameGmailCom: "zita@gmail.com",
    newPassword: "Pasiwedhi Itsva",
    newPasswordMustBeAtLeast: "Pasiwedhi itsva inofanira kunge ine manhamba 8 zvichikwira",
    newToKurotubeCommunity: "Uri mutsva kuNharaunda yeKuroTube?",
    noSavedAccountsYetSignIn: "Hapana maakaundi akachengetwa parizvino. Pinda kuti uwedzere akaundi.",
    openDevMailbox: "Vhura Bhokisi reTsamba reDev",
    or: "KANA",
    password: "Pasiwedhi",
    passwordConfirmationDoesNotMatch: "Kusimbisa pasiwedhi hakuna kuenderana",
    passwordMustBeAtLeast8: "Pasiwedhi inofanira kunge ine manhamba 8 zvichikwira",
    passwordResetLinkSentToDev: "Chinongedzo chekugadzirisazve pasiwedhi chatumirwa ku/dev/mailbox!",
    passwordResetTokenIsInvalidOr: "Tokeni yekugadzirisazve pasiwedhi haina kunaka kana yapera.",
    passwordStrength: "Simba repasiwedhi:",
    passwordUpdatedPleaseSignIn: "Pasiwedhi yagadziridzwa! Ndapota pinda.",
    pickAFavoritePresetCharacterOr: "Sarudza munhu waunofarira akagadzirirwa kare kana isa foto yako",
    pleaseEnterAValidEmailAddress: "Ndaponde isa kero yeimeyili inoshanda",
    pleaseEnterYourDateOfBirth: "Ndaponde isa zuva rako rekuzvarwa (Mutemo weZera)",
    pleaseEnterYourDisplayName: "Ndaponde isa zita rako rekuratidza",
    pleaseEnterYourKurotubeAccountDetails: "Ndaponde isa ruzivo rweakaundi yako yeKuroTube.",
    pleaseEnterYourKurotubeEmailOr: "Ndaponde isa imeyili yako yeKuroTube kana zita rekushandisa",
    pleaseEnterYourPassword: "Ndaponde isa pasiwedhi yako",
    primaryLanguage: "Mutauro Mukuru",
    profileNotFound: "Mbiri haina kuwanikwa",
    quickSignInAsNakamaGoogle: "Pinda Nekukurumidza seNakama Google",
    recovery: "Kudzoreredza",
    recoveryLinkSent: "Chinongedzo cheKudzoreredza Chatumirwa!",
    registrationFailedPleaseTryAgain: "Kunyoresa kwatadza. Ndaponde edza zvakare.",
    rememberMe: "Ndirangarire",
    repeatNewPassword: "Dzokorora pasiwedhi itsva...",
    resetPassword: "Gadzirisazve Pasiwedhi",
    resetTokenNotFoundPleaseCheck: "Tokeni yekugadzirisazve haina kuwanikwa. Ndaponde tarisa chinongedzo chako zvakare.",
    savedAccounts: "Maakaundi Akachengetwa",
    selectedAccountWasNotFound: "Akaundi yakasarudzwa haina kuwanikwa",
    showPassword: "Ratidza pasiwedhi",
    signIn: "Pinda",
    signInFailedPleaseVerifyYour: "Kupinda kwatadza. Ndaponde simbisa ruzivo rwako.",
    signInHere: "Pinda pano",
    signInToKurotube: "Pinda kuKuroTube",
    signInWithGoogle: "Pinda neGoogle",
    signInWithYourKurotubeAccount: "Pinda neakaundi yako yeKuroTube kuti udyidzane, chengetedza nhoroondo yekuona, uye utsigire vagadziri vaunofarira!",
    signOutOfAllAccounts: "Buda muMaakaundi Ese",
    signUp: "Nyoresa",
    signUpNow: "Nyoresa Iye Zvino",
    signedOutOfAllAccounts: "Wabuda mumaakaundi ese",
    signingIn: "Kupinda...",
    strong: "Yakasimba",
    switchAccountProfile: "Chinja Akaundi neMbiri",
    termsOfServiceV10: "Mitemo yeBasa v1.0",
    twoStepVerification: "Kusimbisa Kwematanho Maviri",
    twoStepVerification2faIsRequired: "Kusimbisa kwematanho maviri (2FA) kunodiwa paakaundi ino.",
    uniqueUsername: "Zita Rekushandisa Rakasiyana",
    updating: "Kugadziridza...",
    uploadCustomPhoto: "Isa Foto Yako",
    userNotFound: "Mushandisi haana kuwanikwa",
    usernameIsInvalidOrAlreadyTaken: "Zita rekushandisa harina kunaka kana ratova kutorwa",
    verificationFailedPleaseCheckYourCode: "Kusimbisa kwatadza. Ndaponde tarisa kodhi yako.",
    verificationToken: "Tokeni yeKusimbisa",
    verificationTokenIsInvalidOrExpired: "Tokeni yekusimbisa haina kunaka kana yapera.",
    verifySignIn: "Simbisa nePinda",
    verifyUsingYourRegisteredWebauthnPasskey: "Simbisa uchishandisa passkey yako yakanyoreswa yeWebAuthn kana biometrics yemudziyo.",
    verifyWithPasskey: "Simbisa nePasskey",
    verifyingPasskey: "Kusimbisa Passkey...",
    veryStrongSecure: "Yakasimba Kwazvo (Yakachengeteka)",
    veryWeak: "Isina Simba Kwazvo",
    welcomeToKurotube: "Titambire kuKuroTube!",
    whatAreYourInterests: "Ndezvipi Zvaunofarira?",
    youMustAgreeToTheKurotube: "Unofanira kubvuma Mitemo yeBasa yeKuroTube.",
    yourEmailHasBeenVerifiedPlease: "Imeyili yako yasimbiswa! Ndaponde pinda.",
  },
  analytics: {
    activeDays: "mazuva anoshanda",
    activityIndex0100: "Indekisi yeChiitiko (0–100)",
    additionalCountriesBreakdown: "Kupatsanurwa Kwedzimwe Nyika",
    audienceAnalyticsCards: "Makadhi ekuongorora vateereri",
    backToYourAudience: "Dzokera kuVateereri Vako",
    clipsCreated: "MaClip akagadzirwa",
    completeBreakdown: "Kupatsanurwa Kwakazara",
    downloadPngCard: "Dhaunirodha Kadhi rePNG",
    failedToRenderKurowrappedCard: "Kutadza kuratidza kadhi reKuroWrapped.",
    favoriteChannels: "Zviteshi Zvaunofarira",
    hourlyViewingDensity: "Kuwanda Kwekuona Paawa",
    hrs: "maawa",
    index0100: "Indekisi 0–100",
    kurowrappedCardIsReadyToShare: "Kadhi reKuroWrapped ragadzirira kugoverwa!",
    latestCreation: "Chisikwa Chitsva",
    latestRelease: "Kuburitswa Kutsva",
    nextAudienceCard: "Kadhi revateereri rinotevera",
    notesSaved: "Zvinyorwa zvakachengetwa",
    onThisDayMemories: "Ndangariro dzeZuva Rino",
    openFullBreakdown: "Vhura kupatsanurwa kwakazara",
    peak: "Pamusoro",
    previousAudienceCard: "Kadhi revateereri rakapfuura",
    recentActivity: "Chiitiko Chazvino",
    selectKurowrappedYear: "Sarudza gore reKuroWrapped",
    selected: "Yakasarudzwa",
    sessionDurationDistribution: "Kugovewa Kwenguva yeChikamu",
    shareCard: "Govera Kadhi",
    shares: "Magove",
    swipeTapAnyCardForFull: "Swipe wodzvanya chero kadhi kuti uwane ruzivo rwakazara",
    topVideosLiveStreams: "Mavhidhiyo Epamusoro neLive Streams",
    topZones: "Mazoni Epamusoro",
    totalFollowers: "Vateveri Vese",
    videosDays: "Mavhidhiyo neMazuva",
    viewCategoryDetails: "Ona ruzivo rwechikamu",
    viewWatchesClipsAchievementsFromThis: "Ona maonero, maClip nezvawakawana kubva pazuva rino mumakore apfuura",
    watchTime: "Nguva yekuona",
    watchTime_2: "Nguva Yekuona",
    weeklyActivityDistribution: "Kugovewa Kwechiitiko cheVhiki",
    window: "Hwindo",
    yourAudience: "Vateereri Vako",
  },
  search: {
    allDurations: "Nguva Dzese",
    allQualities: "Hunhu Hwese",
    allTypes: "Mhando Dzese",
    anytime: "Nguva Ipi Zvayo",
    channels: "Zviteshi",
    communityCircles: "Madenderedzwa eNharaunda",
    contentChannels: "Zvinyorwa neZviteshi",
    duration: "Nguva",
    episode: "Chikamu",
    exploreSearchContent: "Ongorora neTsvaga Zvinyorwa",
    followers: "vateveri",
    hasSubtitlesVtt: "Ine Mazwi ePazasi (VTT)",
    highestRated: "Yakayerwa Pamusoro",
    insideVideoSubtitles: "Mukati meVhidhiyo (Mazwi ePazasi)",
    long10Min: "Refu (> maminitsi 10)",
    medium110Min: "Pakati (1 - maminitsi 10)",
    members: "nhengo",
    mostPopular: "Inonyanya Kufarirwa",
    mostRelevant: "Inonyanya Kuenderana",
    multiAudioDubbed: "Maodhiyo Akawanda / Yakadubhwa",
    newest: "Itsva",
    noMatchingResults: "Hapana Mhedzisiro Dzinoenderana",
    quality: "Hunhu",
    resetFilters: "Gadzirisazve Masefa",
    season: "Mwaka",
    seasons: "Mwaka",
    seriesSeasons: "Nhevedzano neMwaka",
    short1Min: "Pfupi (< miniti 1)",
    showAllContent: "Ratidza Zvinyorwa Zvese",
    sortResults: "Ronga mhedzisiro",
    thisMonth: "Mwedzi Uno",
    thisWeek: "Vhiki Ino",
    thisYear: "Gore Rino",
    tryDifferentKeywordsOrAdjustDuration: "Edza mazwi akasiyana kana gadzirisa masefa enguva, hunhu, nezuva rekurodha.",
    typeWordsOrDialogueSpokenInside: "Nyora mazwi kana nhaurirano inotaurwa mukati memavhidhiyo mubhara rekutsvaga riri pamusoro kuti usvetukire panguva iyoyo.",
    uploadDate: "Zuva Rekurodha",
    videoMood: "Mamiriro eVhidhiyo",
    videos: "MAVHIDHIYO",
    visitChannel: "Shanyira Chiteshi",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "Zvirongwa Zviri Kushanda, 2FA Nezvakavanzika",
    allTopics: "Misoro Yese",
    backToHelpCenter: "Dzokera Kunzvimbo Yekubatsira",
    clickToUploadScreenshot: "Dzvanya kuti uise mufananidzo wesikirini",
    closeTopicExplorer: "Vhara Muongorori Wemisoro",
    configurePipCaptionsDanmaku: "Gadzirisa Pip, zvinyorwa zvidiki nedhanimaku",
    contactUs: "Taura Nesu",
    describeYourIssueInDetailIncluding: "Rondedzera dambudziko rako zvakadzama, kusanganisira parakaitika kana chero mameseji ekukanganisika...",
    didThisOfficialGuideHelpResolve: "Gwaro iri repamutemo rakabatsira kugadzirisa dambudziko rako pano?",
    documentTableOfContents: "Tafura yezviri mugwaro",
    expandAllSteps: "Vhura Matanho Ese",
    failedToSendSupportMessage: "Kutumira meseji yerubatsiro kwakundikana.",
    findGuidesFor60fpsPlaybackDanmaku: "Tsvaga magwaro ekutamba pa60Fps, dhanimaku, zvinyorwa zvidiki, magadzirirwo eakaundi, nekuchengetedza pasina indaneti.",
    guideCategories: "Mapoka Emagwaro",
    guideStepsCopiedToClipboard: "Matanho egwaro akopwa kubhodhi.",
    guideSummary: "Pfupiso Yegwaro",
    guidelines: "Mirairo",
    help: "Rubatsiro",
    helpPolicySettings: "Magadzirirwo Erubatsiro Nemitemo",
    helpCategories: "Mapoka Erubatsiro",
    helpCenter: "Nzvimbo Yekubatsira",
    helpSettings: "Magadzirirwo Erubatsiro",
    helpTopicExplorer: "Muongorori Wemisoro Yekubatsira",
    helpTopicSearchResults: "Mhedzisiro Yekutsvaga Misoro Yekubatsira",
    howCanWeHelp: "Tingakubatsira sei?",
    issueCategory: "Boka Redambudziko:",
    issueDescription: "Tsananguro Yedambudziko:",
    kurotubeHelpCenter: "Nzvimbo Yekubatsira yeKuroTube",
    kurotubeHelpTopicExplorer: "Muongorori Wemisoro Yekubatsira yeKuroTube",
    loadingMoreTopics: "Kurodha mimwe misoro...",
    manageCacheResolution: "Gadzirisa kache nekujeka",
    maximumScreenshotSizeIs5mb: "Hukuru hukuru hwemufananidzo wesikirini ini5MB",
    noMatchingTopicsFound: "Hapana Misoro Inoenderana Yakawanikwa",
    notHelpful: "Hazvina Kubatsira",
    of: "ye",
    officialGuide: "Gwaro Repamutemo",
    officialNotesKuroteamTips: "Manotsi Epamutemo Nemazano eChikwata cheKuro",
    officialPolicyLegalDocuments: "Mitemo Yepamutemo Nemagwaro Emutemo",
    offlineDownloads: "Kudhawunirodha Pasina Indaneti",
    openHelpTopicExplorer: "Vhura Muongorori Wemisoro Yekubatsira",
    openTopicExplorer: "Vhura Muongorori Wemisoro",
    playerAudio: "Mutambi Neodhiyo",
    pleaseDescribeYourIssueMin8: "Ndopota rondedzera dambudziko rako (mavara mashoma 8)",
    pngJpgUpTo5mb: "PNG, JPG kusvika 5MB",
    popular: "Zvinofarirwa",
    popularSearches: "Kutsvaga kunofarirwa:",
    prerequisitesRequirements: "Zvinodiwa Pakutanga Nezvinodiwa",
    print: "Purinda",
    privacy: "Zvakavanzika",
    questionsAboutThisPolicyContactKurotube: "Mibvunzo pamusoro pemutemo uyu? Bata Rutsigiro rweKuroTube.",
    quickJump: "Kusvetuka Nekukurumidza",
    quickSelfService: "Kuzvibatsira Nekukurumidza",
    readGuide: "Verenga Gwaro",
    removeScreenshot: "Bvisa mufananidzo wesikirini",
    reportAnIssue: "Mhanara Dambudziko",
    screenshotAttachmentOptional: "Kubatanidza Mufananidzo Wesikirini (Zvingasarudzwa):",
    screenshotPreview: "Kutarisa Mufananidzo Wesikirini",
    searchHelpTopics: "Tsvaga misoro yekubatsira",
    searchTopicsDanmakuSubtitlesPip: "Tsvaga misoro (dhanimaku, zvinyorwa zvidiki, Pip)...",
    selectACategoryOrSearchStep: "Sarudza boka kana tsvaga magwaro nhanho nhanho",
    sendHelpMessage: "Tumira Meseji Yerubatsiro",
    sendTicketScreenshots: "Tumira tikiti nemifananidzo yesikirini",
    sendingReport: "Kutumira Mushumo...",
    show8PopularTopics: "Ratidza Misoro 8 Inofarirwa",
    showing: "Kuratidza",
    stepByStepProcedure: "Maitiro Nhanho Nhanho",
    stillNeedHelpSendAnIssue: "Uchiri kuda rubatsiro? Tumira mushumo wedambudziko kuchikwata chepamutemo cherutsigiro rweKuroTube.",
    supportMessageSavedTheKurotubeSupport: "Meseji yerutsigiro yachengetwa! Chikwata cherutsigiro cheKuroTube neVatungamiriri vanogona kuiongorora.",
    terms: "Mitemo",
    thankYouForYourFeedback: "Ndatenda nemhinduro yako!",
    thankYouForYourFeedbackOur: "Ndatenda nemhinduro yako! Chikwata chedu chinoramba chichivandudza magwaro edu.",
    theHelpTopicYouAreLooking: "Musoro wekubatsira wauri kutsvaga unogona kunge wakagadziridzwa kana kutamiswa.",
    topicNotFound: "Musoro Hauna Kuwanikwa",
    topics: "misoro",
    topics_2: "Misoro",
    unableToCopyGuideRightNow: "Hatigoni kukopa gwaro parizvino.",
    viewGuide: "Ona Gwaro",
    yesHelpful: "Hongu, Zvinobatsira",
  },
  misc: {
    more: "...zvimwe",
    clickToTestActiveStateMicro: "(Dzvanya kuti uedze mamiriro anoshanda nekanhu kadiki)",
    noManualMeaningAdded: "(Hapana chirevo chakawedzerwa nemaoko)",
    you: "(Iwe)",
    importFontsCssActive: "@import fonts.css iri kushanda",
    msg_1ColorPaletteDesignTokens: "1. Pendi Yemavara NeZviratidzo Zvekugadzira",
    msg_2TypographyKurofontShowcase: "2. Kuratidzwa Kwemanyorerwo NeKuroFont",
    msg_3TakoMascotChibiBlueOctopus: "3. Tako Mascot (Chibi Bhuruu Octopus)",
    msg_4CustomSvgIconSet26: "4. Seti Yemifananidzo Yetsika yeSVG (Mifananidzo 26 Yakafanana)",
    msg_5ReusableBaseUiComponents: "5. Zvikamu Zvekutanga zveUI Zvinogona Kushandiswazve",
    msg_6DigitCodeDoesNotMatch: "Kodhi ine manhamba 6 haifanani. Ita shuwa kuti wachi yemudziyo yakarurama woedza zvakare.",
    accountIsRestrictedFromCreatingTime: "Akaundi yakarambidzwa kugadzira macapsule enguva.",
    addedToPlaylist: "Zvawedzerwa kuzita rekutamba!",
    additionalDetailsOptional: "Rumwe Ruzivo (Zvingasarudzwa)",
    allAnimeModernColorTokensKurofont: "Matokeni ese emavara emazuva ano eanime, manyorerwo eKuroFont, Tako mascot (mimiro 6), mifananidzo 26 yakafanana yeSVG ine kanhu kadiki, nezvikamu zvekutanga zvinogona kushandiswazve zvematanho ari kuuya.",
    animation: "Mifananidzo Inofamba",
    animeVideoTitle: "Anime Vhidhiyo Musoro",
    appLockPinMustBe4: "Pin yeApp Kiya inofanira kuva manhamba 4 kusvika 8.",
    approveSuggestion: "Bvumidza zano",
    approved: "Zvabvumidzwa",
    approvedSkipSegments: "Zvikamu Zvekusvetuka Zvabvumidzwa",
    audioSyncCalibration: "Kugadzirisa Kuwiriranisa Kweodhiyo",
    audioVolumeLevel: "Huwandu Hwezwi reOdhiyo",
    authenticationIsRequiredForThisAction: "Kusimbiswa kunodiwa pachiito ichi.",
    autoCommunity: "Nharaunda Yega",
    autoSync: "Kuwiriranisa Kwega",
    autoplayMustBeMutedMuted1: "Kutamba Kwega (kunofanira kunyaradzwa / muted=1)",
    autoplayNextVideo: "Tambisa Vhidhiyo Inotevera Kwega",
    avatarsBadgesChipsVideoCard: "Mifananidzo, Mabheji, Machipisi Nekadhi Revhidhiyo:",
    backToFullEpisode: "Dzokera Kuchikamu Chizere",
    blockedUrl: "Kero Yakavharwa",
    browserDoesNotSupportDuetRecording: "Bhurawuza Hauritsigire Kurekodha Duet",
    canvas2dContextIsUnavailable: "Canvas 2D context haipo",
    canvasCapturestreamIsNotSupportedIn: "canvas.captureStream haitsigirwi muWebView ino",
    cardRescheduledForTomorrow1Day: "Kadhi rakarongwazve mangwana (nguva yezuva 1).",
    changesSavedSuccessfully: "Shanduko dzachengetwa zvinobudirira!",
    chapterOrSkipMarkerLabelIs: "Zita rechitsauko kana chiratidzo chekusvetuka rinodiwa.",
    chapterTitleEGMainDiscussion: "Zita rechitsauko (semuenzaniso, Huru Discussion)",
    checkbox: "Bhokisi Rekusarudza",
    chooseOpmlXmlFile: "Sarudza Faira re.opml / .xml",
    clear: "Bvisa",
    clearMailbox: "Bvisa bhokisi retsamba",
    clipTitleIsRequired: "Zita reclip rinodiwa.",
    clipsHighlightsAreDisabledByThe: "MaClips Nezvakanakisa zvakadzimwa nemusiki pavhidhiyo ino.",
    commentsAreDisabledOnThisVideo: "Mhinduro dzakadzimwa pavhidhiyo ino.",
    communityChaptersSkipMarkers: "Zvitsauko zveNharaunda Nezviratidzo Zvekusvetuka",
    communityCircle: "Denderedzwa reNharaunda",
    communityContribution: "Mupiro weNharaunda",
    communityHighlights: "Zvakanakisa zveNharaunda",
    communityHighlightsAreTurnedOffBy: "Zvakanakisa zveNharaunda zvakadzimwa nemusiki pavhidhiyo ino.",
    communityTrack: "Nzira yeNharaunda",
    compareTwoVideosSideBySide: "Enzanisa mavhidhiyo maviri padivi nepadivi nekuwiriranisa kweMaster Clock kungasarudzwa",
    configureIceStunTurn: "Gadzirisa ICE STUN Tendeuka",
    contentCategory: "Boka Rezvirimo",
    contentIsLoadedDirectlyFromThe: "Zvirimo zvinorodha zvakananga kubva mudhatabhesi remuno. Pinda seMutungamiriri kuti uise mavhidhiyo kana kudyara data rekuyedza.",
    continueOpening: "Ramba Uchivhura",
    continuePlayback: "Ramba Uchitamba",
    continueWatchingSeries: "Ramba Uchiona Nhevedzano",
    contribute: "Pira",
    contributeSubtitleAudioDub: "Pira Zvinyorwa Zvidiki / Dub yeOdhiyo",
    contributionsAreDisabledForThisVideo: "Mipiro yakadzimwa pavhidhiyo ino.",
    controlOriginal: "Kudzora (Kwekutanga)",
    copyHtmlTags: "Kopa MaTag eHTML",
    copyIframe: "Kopa Iframe",
    copyJson: "Kopa JSON",
    copyUrlManuallyFromTheField: "Kopa Kero nemaoko kubva mundima.",
    createFirstClip: "Gadzira Clip Yekutanga",
    createYourFavoriteMomentClipFirst: "Gadzira clip yenguva yako yaunofarira kutanga kuti nharaunda ivhote uye igadzire Reel Yezvakanakisa.",
    creatorCurated: "Zvakarongwa neMusiki",
    dataExportedToJson: "Data rakatumirwa kuJSON",
    databaseResetToDemoData: "Dhatabhesi radzorerwa kudata rekuyedza",
    decisionPoint: "Nzvimbo Yekusarudza",
    defaultAudio: "Odhiyo Yekutanga",
    defaultEmbedAudioTrack: "Nzira yeodhiyo yekuisa yekutanga",
    defaultEmbedSubtitle: "Chinyorwa chidiki chekuisa chekutanga",
    defaultMicrophone: "Maikorofoni Yekutanga",
    describeTheContextOrTimestampOf: "Rondedzera mamiriro kana nguva yedambudziko...",
    describeThisEpisodeOrSongLyrics: "Rondedzera chikamu ichi kana mazwi erwiyo...",
    destinationDomain: "Domeini Yekwakuenda",
    devMailbox: "Bhokisi reTsamba reDev",
    disableHighlightsTab: "Dzima Tebhu Yezvakanakisa",
    documentId: "ID yeGwaro",
    documents: "Magwaro",
    downloadQrSvg: "Dhawunirodha Qr SVG",
    dueDate: "Zuva Rekupedzisira",
    dueNow: "Zvava Kudiwa Iye Zvino",
    duplicate: "Dzokorora",
    editPlaylist: "Gadzirisa zita rekutamba",
    editVocabulary: "Gadzirisa mazwi",
    embedDisabledRestricted: "Kuisa Kwakadzimwa / Kwakarambidzwa",
    embedUrl: "Kero Yekuisa",
    enableDefaultSubtitles: "Gonesa Zvinyorwa Zvidiki Zvekutanga",
    endSec: "Kupera (sec)",
    enterAValidPinToDisable: "Isa Pin inoshanda kuti udzime App Kiya.",
    exampleCyberSakuraEpisode01: "Muenzaniso: Cyber Sakura Chikamu 01...",
    exampleEnglishFansub: "Muenzaniso: Chirungu (Fansub)",
    experimentConfigurationSavedAndStarted: "Kugadziriswa kwekuyedza kwachengetwa kwotangwa.",
    exploreRecommended: "Ongorora Zvinokurudzirwa",
    exported: "Zvatumirwa:",
    feedIsUnavailable: "Feed haipo.",
    feedUrl: "Kero yeFeed",
    followYourFavoriteCreatorsSoTheir: "Tevedzera vagadziri vaunofarira kuti zvavachangobva kuisa zvioneke muTab yeKutevedzera.",
    formInputsTextControls: "Zvinopinzwa zveFomu Nezvinodzora Zvinyorwa:",
    from: "Kubva:",
    gearClicked: "Giya radzvanywa",
    goHome: "Enda Kumba",
    heightPx: "Kureba (px)",
    hoverForTooltip: "Fambisa pamusoro kuti uone zano",
    iceServerConfigurationPublicStunOptional: "Kugadziriswa kweSeva yeICE (STUN Yeruzhinji NeTURN Yungasarudzwa)",
    iframeHtmlCode: "Kodhi yeHTML yeIframe",
    importOpml20SubscriptionsWith: "Pinza Kunyoreswa kweOPML 2.0 (Nekutarisa)",
    indexeddbIsNotSupportedInThis: "IndexedDB haitsigirwi munharaunda ino",
    infoNotificationDisplayed: "Chiziviso cheruzivo charatidzwa!",
    interactiveDrawer: "Dhirowa Inodyidzana",
    interactiveEventsMustHaveBetween2: "Zviitiko zvinodyidzana zvinofanira kuva nesarudzo 2 kusvika 4.",
    internetConnectionRestored: "Kubatana kweindaneti kwadzorerwa!",
    invalidChoice: "Sarudzo isiriyo.",
    invalidClipTimeRange: "Nguva yeclip isiriyo.",
    invalidDateTimeFormatUseYyyy: "Maitiro ezuva/nguva asiriyo. Shandisa YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "Nguva yechiitiko isiriyo.",
    invalidIanaTimezone: "Nzvimbo yenguva yeIANA isiriyo.",
    invalidMoodSelection: "Sarudzo yemanzwiro isiriyo.",
    invalidOpmlFileOrBlockedBy: "Faira reOPML risiriyo kana rakavharwa nekuongorora kwekuchengetedza.",
    invalidSettingsValue: "Ukoshi hwemagadzirirwo husiriyo.",
    invalidUrlFormat: "Maitiro eURL asiriyo",
    jsonCopied: "JSON yakopwa",
    kurotubeFeaturedHighlights: "Zvakanakisa Zvakaratidzwa zveKuroTube",
    kurotubeFeedRefreshed: "Feed yeKuroTube yavandudzwa!",
    kurotubeMyNotesBookmarks: "Manotsi Angu NeMabhukumaki eKuroTube",
    kurotubeNeedsCameraAndMicrophonePermission: "KuroTube inoda mvumo yekamera nemaikorofoni kuti irekodhe maitiro ako pamwe chete nevhidhiyo yekutanga. Kamera haizorekodhe yega kusvikira wadzvanya Rekodha.",
    kurotubeShareLink: "Chinongedzo chekugovera cheKuroTube",
    kurotubeOriginal60fpsAnimeVideoStreaming: "KuroTube: Kutepfenyura Kwekutanga kweVhidhiyo yeAnime pa60Fps",
    learning: "Kudzidza",
    leave: "Buda",
    leftPanel: "Pani reKuruboshwe",
    less: "zvishoma",
    lightMode: "Modhi Yechiedza",
    likedYourCommentHyperbubbleAnalogSynth: "Vakada mhinduro yako: \"Hyperbubble analog synth sounds inoshamisa\"",
    link: "Chinongedzo:",
    localDbRoleSimulationJsonExport: "Dhatabhesi remuno, kutevedzera basa nekutumira JSON",
    localVerificationOrPasswordResetEmails: "Maimeiri ekusimbisa emuno kana ekugadzirisa pasiwedhi achaonekwa pano.",
    m: "m",
    mailboxCleared: "Bhokisi retsamba rabviswa",
    markerAppliedDirectlyToVideo: "Chiratidzo chaiswa zvakananga kuvhidhiyo!",
    markerApprovedMergedIntoVideo: "Chiratidzo chabvumidzwa chosanganiswa muvhidhiyo!",
    masterClockSynced: "Wachi Huru: Yawiriraniswa",
    mastered: "Zvagona",
    meaning: "Chirevo",
    mediarecorderIsUnavailableInThisBrowser: "MediaRecorder haipo mubhurawuza ino",
    mentionedYouInACommentTakokuro: "Vakutaura mumhinduro: \"@takokuro tarisa kunze iyi itsva 4K 50fps fractal!\"",
    micMuted: "Maikorofoni Yanyaradzwa",
    microphonePermissionDeniedEnableRecordAudio: "Mvumo yemaikorofoni yarambwa. Gonesa Rekodha_Inzwi mumagadzirirwo eAndroid/bhurawuza.",
    millisecondSyncCalibration: "Kugadzirisa kuwiriranisa kwemamilliseconds",
    moveHighlightDown: "Fambisa chakanakisa pasi",
    moveHighlightUp: "Fambisa chakanakisa kumusoro",
    myNotesBookmarks: "Manotsi Angu NeMabhukumaki",
    newPlaylistName: "Zita idzva rezita rekutamba...",
    nextEp: "Chikamu Chinotevera",
    nextSlide: "Siraidhi Inotevera",
    noDefaultSubtitle: "Hapana Chinyorwa Chidiki Chekutanga",
    noMatchingVocabularyFound: "Hapana mazwi anoenderana akawanikwa.",
    noVideoSegmentsToStitch: "Hapana zvikamu zvevhidhiyo zvekubatanidza",
    noVideosInThisCategory: "Hapana Mavhidhiyo Muchikamu Chino",
    notAuthorizedToApplyWinner: "Hauna mvumo yekuisa anokunda.",
    notAuthorizedToModifyThisExperiment: "Hauna mvumo yekushandura kuyedza uku.",
    notAuthorizedToRollBackExperiment: "Hauna mvumo yekudzorera kuyedza.",
    notesExportedToJsonJson: "Manotsi atumirwa kuJSON (.json)",
    notesExportedToMarkdownMd: "Manotsi atumirwa kuMarkdown (.md)",
    notesForCreatorOptional: "Manotsi eMusiki (Zvingasarudzwa)",
    notification: "Chiziviso",
    now: "Iye Zvino",
    oembed10EndpointResponse: "Mhinduro yeoEmbed 1.0 Endpoint",
    officialKurotubeChannel: "Chiteshi chepamutemo cheKuroTube.",
    onlyAdminAccountsAreAllowedTo: "Maakaundi eMutungamiriri chete ndiwo anotenderwa kushandisa chinhu ichi chekukurumidza kuisa.",
    onlyScheduledTimeCapsulesCanBe: "Macapsule enguva akarongwa chete ndiwo anogona kugadziriswa.",
    onlyTheVideoCreatorCanManage: "Musiki wevhidhiyo chete ndiye anogona kugadzirisa Zvakanakisa.",
    onlyTheVideoOwnerCanCreate: "Muridzi wevhidhiyo chete ndiye anogona kugadzira kuyedza kweA/B.",
    onlyTheVideoOwnerCanManage: "Muridzi wevhidhiyo chete ndiye anogona kugadzirisa maitiro enguva.",
    onlyTheVideoOwnerOrAdmin: "Muridzi wevhidhiyo kana Mutungamiriri chete ndiye anogona kubvumidza mazano.",
    onlyTheVideoOwnerOrAdmin_2: "Muridzi wevhidhiyo kana Mutungamiriri chete ndiye anogona kugadzirisa zviitiko zvinodyidzana.",
    oopsSomethingWentWrong: "Hoo! Pane chakakanganisika",
    opml20SubscriptionImport: "Kupinza Kunyoreswa kweOPML 2.0",
    opmlXmlContents: "Zviri muOPML XML",
    options: "Sarudzo",
    originalVideo: "Vhidhiyo yekutanga",
    pasteOpml20FileContents: "Namatira zviri mufaira reOPML 2.0 pano (semuenzaniso <opml shanduro=\"2.0\"><body><outline ... /></body></opml>)",
    personalMarkdownNotesTimestampMarkersSaved: "Manotsi eMarkdown ega nezviratidzo zvenguva zvakachengetwa munharaunda uye zvakaiswa muindekisi yekutsvaga",
    playAt: "Tambisa pa",
    playBoth: "Tambisa Zvose",
    playlistLinkCopied: "Chinongedzo chezita rekutamba chakopwa!",
    playlistSavedToYourLibrary: "Zita rekutamba rachengetwa kuraibhurari yako",
    pleaseSelectATrackFileFirst: "Ndopota sarudza faira renzira kutanga.",
    pleaseSignInFirstToReport: "Ndopota pinda kutanga kuti umhan'are zvirimo.",
    previewXml: "Tarisa XML",
    previousSlide: "Siraidhi Yapfuura",
    privateFeed: "Feed Yakavanzika",
    privateOrScheduledVideosCannotBe: "Mavhidhiyo akavanzika kana akarongwa haagoni kuiswa kana kugoverwa nekuisa.",
    proposeNewMarker: "Kurudzira Chiratidzo Chitsva",
    publicFeedUrl: "Kero yeFeed Yeruzhinji",
    publicModerationApprovedContentOnly: "Zvirimo zvakabvumidzwa nemwero weruzhinji chete",
    publishReactionDuet: "Budisa Maitiro Duet",
    pullDownToRefreshFeed: "Dhonza pasi kuti uvandudze feed",
    questionOrPromptTextIsRequired: "Mubvunzo kana chinyorwa chekukurudzira chinodiwa.",
    reEnableHighlights: "Gonesazve Zvakanakisa",
    reaction: "Maitiro",
    reactionDuetNotAllowed: "Maitiro Duet Haisi Kutenderwa",
    reactionDuetPublishedWithOriginalVideo: "Maitiro Duet yabudiswa nekupa rukudzo kuvhidhiyo yekutanga!",
    reactionDuetStudio: "Studio yeReaction Duet",
    reactionDuetTitle: "Zita reReaction Duet",
    reactions: "maitiro",
    readingRomaji: "Kuverenga / Romaji",
    readyToAdd: "Zvagadzirira kuwedzerwa",
    readyToTalk: "Zvagadzirira kutaura",
    reconnect: "Batanidza Zvakare",
    reedSolomonQrCode: "Kodhi yeQR yeReed-Solomon",
    refreshingVideosFromDatabase: "Kuvandudza mavhidhiyo kubva mudhatabhesi...",
    rejectSuggestion: "Ramba zano",
    releaseToRefreshFeed: "Regedza kuti uvandudze feed",
    reportContent: "Mhan'ara Zvirimo",
    requestingCameraPermission: "Kukumbira Mvumo yeKamera...",
    resetTheEntireLocalDatabaseAnd: "Gadzirisa dhatabhesi rose remuno worodha data rekuyedza?",
    restartHere: "Tangazve pano",
    restoreAutomaticSelection: "Dzorera Sarudzo Yega",
    retake: "Tora Zvakare",
    rightPanel: "Pani reKurudyi",
    rss20Atom10: "Feed yeRSS 2.0 NeAtom 1.0",
    rssAtomFeedsAreOnlyAvailable: "Mafeed eRSS/Atom anowanikwa kumiunganidzwa yeruzhinji chete",
    rtcpeerconnectionIsUnavailableInThisWebview: "RTCPeerConnection haipo munharaunda ino yeWebView.",
    saveConfiguration: "Chengetedza Kugadziriswa",
    savePlaylist: "Chengetedza zita rekutamba",
    saveToPlaylist: "Chengetedza kuZita Rekutamba",
    saveVocabularyFromTheVideoPlayer: "Chengetedza mazwi kubva kumutambi wevhidhiyo, dzidzira neSM-2 Flashcards, woendesa deki yako yeAnki Csv.",
    searchLanguageEnglishIndonesia: "Tsvaga mutauro (Chirungu, ChiIndonesia, 日本語...)",
    searchMyNotes: "Tsvaga manotsi angu",
    searchNoteTextBookmarkLabelsOr: "Tsvaga chinyorwa, mavara emabhukumaki, kana mazita emavhidhiyo...",
    searchWordReadingMeaning: "Tsvaga izwi, kuverenga, chirevo...",
    selectADocumentToViewJson: "Sarudza gwaro kuti uone ruzivo rweJSON.",
    selectAVideoToPlay: "Sarudza vhidhiyo yekutamba",
    selectAnEmailToRead: "Sarudza imeiri yekuverenga",
    selectAnOpmlFileOrPaste: "Sarudza faira reOPML kana namatira zviri muOPML XML kutanga.",
    selectMicrophone: "Sarudza maikorofoni",
    selectReportReason: "Sarudza Chikonzero Chekumhan'ara",
    selectRole: "Sarudza basa",
    shareEmbedVideo: "Govera Uise Vhidhiyo",
    shareLink: "Govera chinongedzo",
    sharePlaylist: "Govera zita rekutamba",
    shareQrEmbed: "Govera, Qr NeKuisa",
    showAnswer: "Ratidza Mhinduro",
    showPlayerControls: "Ratidza zvinodzora zvemutambi",
    sideBySide: "Padivi Nepadivi",
    signInAsOwnerOrAdmin: "Pinda semuridzi kana Mutungamiriri kuti uongorore mazano.",
    signInFirst: "Pinda kutanga.",
    signInForStudyMode: "Pinda kuModhi Yekudzidza",
    signInToApplyTheExperiment: "Pinda kuti uise anokunda wekuyedza.",
    signInToChooseABranch: "Pinda kuti usarudze bazi kana mibvunzo inodyidzana.",
    signInToConfigure2faAuthenticator: "Pinda kuti ugadzirise 2FA authenticator.",
    signInToConfigureVideoHighlights: "Pinda kuti ugadzirise Zvakanakisa zveVhidhiyo.",
    signInToCreateAPlaylist: "Pinda kuti ugadzire zita rekutamba",
    signInToCreateAndPublish: "Pinda kuti ugadzire ubudise maclip.",
    signInToEditATime: "Pinda kuti ugadzirise capsule yenguva.",
    signInToEnableAppLock: "Pinda kuti ugonese App Lock.",
    signInToFollowChannels: "Pinda kuti utevedzere zviteshi.",
    signInToLikeThisVideo: "Pinda kuti ude vhidhiyo ino.",
    signInToManageAB: "Pinda kuti ugadzirise Kuyedza kweA/B.",
    signInToPostAComment: "Pinda kuti utumire mhinduro.",
    signInToReactToComments: "Pinda kuti uite maitiro kumhinduro.",
    signInToRegisterAPasskey: "Pinda kuti unyore Passkey.",
    signInToRollBack: "Pinda kuti udzorere.",
    signInToSaveToWatch: "Pinda kuti uchengetedze kuOna Gare Gare.",
    signInToScheduleATime: "Pinda kuti uronge capsule yenguva.",
    signInToSendDanmaku: "Pinda kuti utumire dhanimaku.",
    signInToSendTimelineReactions: "Pinda kuti utumire maitiro enguva.",
    signInToSuggestChaptersOr: "Pinda kuti ukurudzire zvitsauko kana zviratidzo zvekusvetuka.",
    signInToUpdateExperimentStatus: "Pinda kuti uvandudze mamiriro ekuyedza.",
    signInToVoteForThe: "Pinda kuti uvhote nguva yakanakisa.",
    signInToVoteOnThis: "Pinda kuti uvhote manzwiro evhidhiyo ino.",
    signInWithAnActiveAccount: "Pinda neakaundi inoshanda kuti ubudise Maitiro Duet.",
    signInWithAnActiveAccount_2: "Pinda neakaundi inoshanda kuti uchengetedze mazwi eModhi Yekudzidza.",
    simulatedVerificationPasswordResetEmails: "Maimeiri ekusimbisa akatevedzerwa nekugadzirisa pasiwedhi",
    slider: "Siraidha",
    sm2Flashcards: "SM-2 Flashcards",
    sortVocabulary: "Ronga mazwi",
    speaking: "Kutaura",
    speakingReleaseToMute: "Kutaura (Regedza kuti unyaradze)",
    splitComparisonView: "Kuona Kwekufananidza Kwakapatsanurwa",
    spoilerGuardAheadOfYourWatch: "Muchengeti weSpoiler: pamberi pekufambira mberi kwako kwekuona (Dzvanya kuti uburitse)",
    startSec: "Kutanga (sec)",
    startAtSpecificTimeT: "Tanga panguva chaiyo (?t=)",
    startDuetRecording: "Tanga Kurekodha Duet",
    startRecommendedVideosAutomatically: "Tanga mavhidhiyo anokurudzirwa otomatiki",
    startSeconds: "Masekonzi ekutanga",
    started4k60fpsPremiereWorldWildlife: "Yakatanga 4K 60Fps Kutanga: World Mhuka Zvinyorwa",
    stopReviewDuet: "Misa Uongorore Duet",
    storageFullWhileAssemblingVideoFree: "Kuchengetedza kwazara uchibatanidza vhidhiyo. Sunungura nzvimbo yemuno woedza zvakare.",
    studyModeStudySm2: "Modhi Yekudzidza (Kudzidza NeSM-2)",
    submitContribution: "Tumira Mupiro",
    submitReport: "Tumira Mushumo",
    submitTrackContribution: "Tumira Mupiro weNzira",
    subscribeChannel: "TEVEDZERA CHITESHI",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "Mazwi akabatwa nezvinyorwa zvidiki nemaflashcards ekudzokorora kwakaparadzaniswa",
    successToast: "Toast Yekubudirira",
    suggestChaptersSkipIntroOutroVote: "Kurudzira zvitsauko, svetuka sumo/kupera, vhota, kana bvumidza semuridzi",
    suggestionRejected: "Zano rarambwa.",
    switchTestAccount: "Chinja Akaundi Yekuyedza",
    switchToAdminDemoAccount: "Chinja kuAkaundi yeMutungamiriri / Yekuyedza",
    tabs: "MaTab",
    takoMascotKawaiiModernComponents: "Tako Mascot Nezvikamu Zvemazuva Ano zveKawaii",
    tapCardToRevealMeaningReading: "Dzvanya kadhi kuti uburitse chirevo, kuverenga nemutsara wemamiriro",
    targetLanguage: "Mutauro Wakanangwa",
    technicalDetails: "Ruzivo Rwehunyanzvi",
    theCreatorHasDisabledCommunityContributions: "Musiki akadzima mipiro yenharaunda pavhidhiyo ino.",
    theHighlightsTabIsDisabledFor: "Tebhu Yezvakanakisa yakadzimwa pavhidhiyo ino.",
    theOriginalCreatorDisabledReactionDuet: "Musiki wekutanga akadzima mvumo yeReaction Duet pavhidhiyo ino.",
    theOriginalVideoCreatorDisabledReaction: "Musiki wevhidhiyo yekutanga akadzima mvumo yeReaction Duet pavhidhiyo ino.",
    theVideoOwnerHasDisabledEmbedding: "Muridzi wevhidhiyo akadzima kuisa zvirimo izvi.",
    theVotingPeriodForBestMoments: "Nguva yekuvhota nguva dzakanakisa pavhidhiyo ino yapera.",
    thisDeviceBrowserDoesNotSupport: "Mudziyo/bhurawuza ino haitsigire kupinza maikorofoni yeWebRTC.",
    thisIsAFriendlyAnimeTooltip: "Iri izano rine hushamwari reanime!",
    thisSideDrawerCanBeUsed: "Dhirowa iri reparutivi rinogona kushandiswa kumazita ekutamba, mitsetse yekuona gare gare, kana magadzirirwo ekukurumidza.",
    thisTotpCodeHasAlreadyBeen: "Kodhi iyi yeTOTP yakashandiswa kare. Mirira kodhi inotevera yemasekonzi 30.",
    thisVideoIsUnavailableForEmbedding: "Vhidhiyo ino haipo yekuisa nekuda kwemamiriro emwero.",
    tied: "Zvakaenzana",
    timeCapsuleIsNoLongerIn: "Capsule yenguva haichisiri mumamiriro akarongwa.",
    timeCapsuleLengthMustBe1500: "Kureba kwecapsule yenguva kunofanira kuva mavara 1500 kana mashoma.",
    timeCapsuleTextMustBe1: "Chinyorwa checapsule yenguva chinofanira kuva mavara 1 kusvika 1500.",
    timeCapsuleUnlockTimeMustBe: "Nguva yekuvhura capsule yenguva inofanira kuva mune ramangwana.",
    timedOutReadingVideoMetadataOr: "Nguva yapera kuverenga metadata yevhidhiyo kana faira raora.",
    timelineReactionsAreDisabledByThe: "Maitiro enguva akadzimwa nemuridzi wevhidhiyo.",
    timingSyncNotesTranslationGlossaryOr: "Manotsi ekuwiriranisa nguva, duramazwi rekushandura, kana mubairo...",
    to: "Ku:",
    tokenCode: "Kodhi yeToken",
    totpAuthenticatorIsNotActiveOn: "TOTP authenticator haishande paakaundi ino.",
    totpCodeOrPasswordVerificationIs: "Kusimbiswa kwekodhi yeTOTP kana pasiwedhi kunodiwa kuti udzime 2FA.",
    trackLabel: "Zita reNzira",
    trendingTopics: "Misoro Iri Kufarirwa",
    trimClipBeforePublishing: "Cheka Clip Usati Wabudisa",
    tryPickingAnotherCategoryOrReset: "Edza kusarudza rimwe boka kana gadzirisa sefa kuti ive Yese.",
    turnTurnYourdomainCom3478Optional: "tendeuka:tendeuka.yourdomain.com:3478 (zvingasarudzwa)",
    unknownLimitedContainerMetadataInBrowser: "Hazvizivikanwe (metadata yemudziyo ine muganhu mubhurawuza)",
    unlockTimeMustBeInThe: "Nguva yekuvhura inofanira kuva mune ramangwana.",
    unlockingNow: "Kuvhura izvozvi",
    unmatched: "Hazvina Kufanana",
    unrecognizedEncryptedTotpKeyFormat: "Maitiro ekiyi yeTOTP yakavharidzirwa haazivikanwi.",
    unsupportedPhotoFormatUsePngJpg: "Maitiro emufananidzo haatsigirwi. Shandisa .png, .jpg, .jpeg, .heic, kana .gif.",
    unsupportedReactionEmoji: "Chiratidzo yemaitiro haitsigirwi.",
    uploadAudioDubFileMp3Wav: "Isa Faira reDub yeOdhiyo (.mp3, .wav, .ogg, .m4a, .webm)",
    uploadSubtitleFileVttSrtAss: "Isa Faira reZvinyorwa Zvidiki (.vtt, .srt, .ass)",
    useHeadphonesEarphonesWhileRecordingSo: "Shandisa mahedhifoni/maearphone uchirekodha kuti ruzha rwevhidhiyo yekutanga rurege kupinda mumaikorofoni yako.",
    userAvatar: "Mufananidzo weMushandisi",
    usesPublicStunByDefaultFor: "Inoshandisa STUN yeruzhinji nekutanga yeP2P. Kune NAT yakasimba mhiri kwemanetwork, isa magwaro ako eTURN (usambofa wakaisa zvakaoma muapp).",
    validationGoesHere: "Kusimbiswa kunoenda pano...",
    verification: "Kusimbiswa",
    verifyAccount: "Simbisa Akaundi",
    video: "vhidhiyo",
    videoCardClicked: "Kadhi revhidhiyo radzvanywa!",
    videoDescriptionSynopsis: "Tsananguro yeVhidhiyo Nepfupiso",
    videoFileCouldNotBeDecoded: "Faira revhidhiyo harina kugona kududzirwa nemutambi webhurawuza.",
    videoIsUnavailableForHighlightVoting: "Vhidhiyo haipo yekuvhotera zvakanakisa.",
    videoIsUnavailableForTimeCapsules: "Vhidhiyo haipo yemacapsule enguva.",
    videoLinkQrCode: "Kodhi yeQR yechinongedzo chevhidhiyo",
    viewAllCategories: "Ona Mapoka Ese",
    viewerReactionDensityMapOnTimeline: "Mepu yehuwandu hwemaitiro evaoni pamutsetse wenguva",
    vocabulary: "Mazwi",
    vocabularyUpdated: "Mazwi agadziridzwa.",
    voiceRoomAccessDenied: "Kupinda mukamuri yezwi kwarambwa.",
    voteForTopMomentClipsFrom: "Vhotera maclip enguva dzepamusoro kubva muchikamu chino kuti aonekwe muReel Yezvakanakisa.",
    votingClosed: "Kuvhota Kwavharwa",
    votingOpen: "Kuvhota Kwavhurwa",
    watchNow: "ONA IYE ZVINO",
    watchRoomVoiceChat: "Kutaura Nezwi muKamuri Yekutarisa",
    widthPx: "Hupamhi (px)",
    word: "Izwi",
    youDoNotHavePermissionTo: "Hauna mvumo yekugadzirisa capsule ino yenguva.",
    yourAccountIsRestrictedFromVoting: "Akaundi yako yakarambidzwa kuvhota.",
    yourReportHasBeenSentTo: "Mushumo wako watumirwa kuchikwata chemwero cheKuroTube.",
    yourStoryPathMap: "Mepu Yako Yenzira Yenyaya",
    daySun: "Svo",
    dayMon: "Muv",
    dayTue: "Chip",
    dayWed: "Chit",
    dayThu: "China",
    dayFri: "Chish",
    daySat: "Mug",
    sleepModeActiveAutoplayPaused: "Modhi yekurara iri kushanda - kutamba kwega kwambomiswa.",
    loopRecordingEmptyCors: "Kurekodha kweloop hakuna chinhu. Ita shuwa kuti vhidhiyo iri kutamba uye inotsigira CORS.",
    noEffect: "Hapana Mhedzisiro",
    kuroHud: "Kuro HUD",
    sakuraFrame: "Furemu yeSakura",
    studioVignette: "Studio Vignette",
    calculating: "Kuverenga...",
    fileWord: "faira",
    msg_28Days: "Mazuva 28",
    welcomeYourCommunity: "Gamuchira Nharaunda Yako",
    inviteFollowersToStartADiscussion: "Koka vateveri kuti vatange hurukuro nekutumira meseji yekugamuchira yakagadzirira kushandiswa yestudio.",
    useTemplate: "Shandisa Tembureti",
    pinFeaturedPost: "Pinza Positi Yakaratidzwa",
    highlightReleaseSchedulesOrYourLatest: "Ratidza zvirongwa zvekuburitsa kana vhoti yako yazvino pamusoro pefeed yenharaunda.",
    managePin: "Gadzirisa Pin",
    growYourCommunity: "Kurisa Nharaunda Yako",
    inviteMoreFansToJoinBy: "Koka vamwe vateveri kuti vajoine nekugovera chinongedzo chehub yenharaunda yechiteshi chako.",
    publicCreatorOnly: "Yeruzhinji - Musiki Chete",
    creatorOnlyPostsModeActive: "Modhi yemapositi emusiki chete iri kushanda",
    creatorOnly: "Musiki Chete",
    myPosts: "Mapositi Angu",
    saveModerationSettings: "Chengetedza Magadzirirwo Emwero",
    promoteToModerator: "Simudzira kuMutungamiriri weMwero",
    memberMutedFor15Minutes: "Nhengo yanyaradzwa kwemaminitsi 15.",
    mute15Minutes: "Nyaradza maminitsi 15",
    notFound: "Hauna Kuwanikwa",
    noNotifications: "Hapana zviziviso",
    tapToExpand: "Dzvanya kuti uwedzere",
    mentionMessageCollapsedTapToShow: "Meseji yekutaura (@) yakapetwa - Dzvanya kuti uratidze",
    kidsProfile: "+ Mbiri yeVana",
    darkDefault: "Rima (Kutanga)",
    light: "Chiedza",
    amoledPureBlack: "AMOLED Dema Rakachena",
    highContrastWcagAaa: "Kusiyana Kukuru (WCAG AAA)",
    fullAnimations: "Mifananidzo Inofamba Yakazara",
    reducedMotion: "Kufamba Kwakadzikiswa",
    offNoTransitions: "Kudzima (Hapana Shanduko)",
    msg_56pxLarge: "56px (Huru)",
    comfortableDefault: "Zvinonyaradza (Kutanga)",
    shortcutGuide: "Gwaro reMapfupi \"?\"",
    smooth60fps: "Yakapfava 60fps",
    batterySaver: "Muchengeti weBhatiri",
    maxQuality: "Hunhu Hukuru",
    quietHoursOff: "Maawa Akanyarara: KUDZIMA",
    viewer: "Muoni",
    incognitoOff: "Incognito yakadzima",
    msg_2faTotpPasskeysAppLockPin: "2FA/TOTP, Passkeys, App Kiya Pin NeZvirongwa",
    preferNotToSay: "Ndinofarira kusataura",
    apply: "Isa",
    thatNicknameIsReservedOrDisallowed: "Zita remadunhurirwa iri rakachengeterwa kana haritenderwi.",
    saveAvatar: "Chengetedza Mufananidzo",
    month: "Mwedzi",
    standby: "Kumira",
    deviceSettings: "Magadzirirwo eMudziyo",
    disabledAll: "Zvese Zvakadzimwa",
    highBetterQualityClearerImages: "Yakakwira (Hunhu huri nani, mifananidzo yakajeka)",
    autoRecommended: "Yega (inokurudzirwa)",
    adjustsToGiveYouTheBest: "Inogadzirisa kuti ikupe chiitiko chakanakisa chemamiriro ako",
    higherPictureQuality: "Hunhu hwepamusoro hwemufananidzo",
    usesMoreData: "Inoshandisa data rakawanda",
    dataSaver: "Muchengeti weData",
    lowerPictureQuality: "Hunhu hwakaderera hwemufananidzo",
    higherAudioQuality: "Hunhu hwepamusoro hweodhiyo",
    availableForSomeVideosWithKurotube: "Inowanikwa kune mamwe mavhidhiyo ane KuroTube Yepamusoro. Inoshandisa data rakawanda.",
    usesLessData: "Inoshandisa data shoma",
    enableAutoPlay: "Gonesa Kutamba Kwega",
    autoPlayOnWiFiData: "Kutamba Kwega paWi-Fi/Data-Yemahara/Yefoni",
    default: "Kutanga",
    browserPictureInPictureApiIs: "Bhurawuza Mufananidzo-mu-Mufananidzo Api haipo mubhurawuza ino; mutambi mudiki wekuchengetedza anoramba achishanda.",
    standardMode: "Modhi Yakajairika",
    autoBalanceVolumeBetweenDifferentVideos: "Enzanisa vhoriyumu otomatiki pakati pemavhidhiyo akasiyana",
    highDynamicMode: "Modhi Yakakwira Yekuchinja",
    retainMoreSoundDetailsButVolume: "Chengetedza ruzivo rwakawanda rweruzha, asi vhoriyumu idiki",
    downloadVideosToSdCardNo: "Dhawunirodha mavhidhiyo kuSD kadhi (hapana SD kadhi rinobvisika raonekwa pamudziyo uyu)",
    supporterRanksTierBadges: "Zvinzvimbo zveVatsigiri NeMabheji eTier",
    activeViewersBuildChannelLoyaltyPoints: "Vaoni vanoshanda vanovaka mapoinzi ekuvimbika kwechiteshi panguva yekutepfenyura kweKuroTube kuti vaonekwe pabhodhi repamusoro revatsigiri voratidza mabheji etier yechiteshi. Kudzima izvi kunovanza chinzvimbo chako pabhodhi uye kunodzima mabheji etier.",
    liveWatchExpBonus: "Bhonasi yeEXP Yekutarisa Rarama",
    yourKurotubeAccountSteadilyEarnsBonus: "Akaundi yako yeKuroTube inogara ichiwana bhonasi yeEXP uchitarisa zvakanaka nhepfenyuro dziri kuitika.",
    liveGiftStickerHighlights: "Zvakanakisa zveZvipo ZveLive NeZvinamira",
    animatedStickerMilestonesAndKurocoinSupport: "Zvinangwa zvezvinamira zvinofamba nezvipo zvekutsigira zveMari dzeKuro zvakatumirwa panguva yekutepfenyura zvinoonekwa sezviziviso zvakatanhwa mufeed yekutaura kwenhepfenyuro.",
    copyDiagnosticInfo: "Kopa Ruzivo Rwekuongorora",
    submitFeedback: "Tumira Mhinduro",
    notYetCertified: "Haisati Yasimbiswa",
    msg_15Minutes: "maminitsi 15",
    msg_30Minutes: "maminitsi 30",
    msg_60Minutes: "maminitsi 60",
    msg_120Minutes: "maminitsi 120",
    postUnpinned: "Positi yabviswa pin.",
    readMore: "...Verenga zvimwe",
    postPublishedSuccessfully: "Positi yabudiswa zvinobudirira!",
    showSceneStrip: "Ratidza Mutsetse weZviitiko",
    controlA: "Kudzora (A)",
    variantB: "Musiyano B",
    variantC: "Musiyano C",
    aBExperimentDraftSaved: "Dhirafu yekuyedza yeA/B yachengetwa.",
    addVariantC: "+ Wedzera Musiyano C",
    optionAExploreNorthCorridor: "Sarudzo A - Ongorora Koridho yekuMaodzanyemba",
    optionBReturnToMainDeck: "Sarudzo B - Dzokera kuDheki Huru",
    startingPreFlightQa: "Kutanga Pre-Flight QA...",
    startPreFlightQa: "Tanga Pre-Flight QA",
    allChecksPassedWithNoWarnings: "Kuongorora kwese kwapfuura pasina yambiro",
    requiresAudioDecodeVideoMetadata: "Inoda kududzirwa kweodhiyo + metadata yevhidhiyo",
    totalViews: "Maonero Ese",
    avgWatchTime: "Avhareji Yenguva Yekutarisa",
    interactionsReactions: "Kudyidzana Nemaitiro",
    channelFollowers: "Vateveri veChiteshi",
    trafficSources: "Kwakabva Traffic",
    viewerDevices: "Midziyo yeVaoni",
    estimatedRegionCountryLocale: "Nharaunda / Nyika Inofungidzirwa (Locale)",
    submitAppealRequest: "Tumira Chikumbiro Chekukwidza",
    showMore: "Ratidza zvimwe",
    anyoneCanSearchForAndView: "Munhu wese anogona kutsvaga nekuona",
    anyoneWithTheLinkCanView: "Munhu wese ane chinongedzo anogona kuona",
    onlyYouAndPeopleYouChoose: "Iwe chete nevanhu vaunosarudza ndimi munogona kuona",
    pickADateAndTimeTo: "Sarudza zuva nenguva yekuita kuti vhidhiyo yako ive yeruzhinji kana Kutanga",
    private: "yakavanzika",
    createAdd: "Gadzira Uwedzere",
    webhookPaused: "Webhook yambomiswa.",
    deliveryAttemptedAndLoggedCheckEndpoint: "Kutumira kwakaedzwa kukanyorwa (tarisa endpoint CORS/seva kana mamiriro ari kuedza zvakare).",
    usageTester: "Kushandiswa NeMuyedzi",
    documentation: "Zvinyorwa",
    neverUsed: "Haina Kumboshandiswa",
    enable: "Gonesa",
    sendRequest: "Tumira Chikumbiro",
    localAudioReady: "Odhiyo yemuno yagadzirira",
    cameraUnavailable: "Kamera Haipo",
    less_2: "Zvishoma",
    notMadeForKids: "Haina Kugadzirirwa Vana",
    practiceMode: "Modhi Yekudzidzira",
    holdRiskyChatMessagesForReview: "Bata mameseji ekutaura ane njodzi kuti aongororwe",
    showTopFansLeaderboardDuringLive: "Ratidza bhodhi revateveri vepamusoro panguva yelive",
    grantWatchTimeExpToViewers: "Ipa Exp yenguva yekutarisa kuvaoni",
    showLiveMilestoneCelebrations: "Ratidza mhemberero dzezvinangwa zvelive",
    permissionRequired: "Mvumo inodiwa",
    reviewContributions: "Ongorora Mipiro",
    commentsDanmaku: "Mhinduro Nedhanimaku",
    communityPosts: "Mapositi eNharaunda",
    hideComment: "Vanza mhinduro",
    hideDanmaku: "Vanza dhanimaku",
    attachImageOptional: "Batanidza Mufananidzo (Zvingasarudzwa)",
    shortsVideo: "Vhidhiyo yeShorts",
    manageContent: "Gadzirisa Zvirimo",
    retentionViewsPerformance: "Kuchengeta, maonero nekuita",
    uploadQueue: "Mutsetse Wekuiswa",
    chunkedMultiPartUploads: "Kuiswa kwakakamurwa nekwakawanda",
    premiereSchedule: "Chirongwa chePremiere",
    configureCountdownWaitingRoom: "Gadzirisa kuverenga pasi nekamuri yekumirira",
    statusAppeals: "Mamiriro Nekukwidza",
    policyAccountReviews: "Kuongororwa Kwemitemo NeAkaundi",
    deviceAudio: "Odhiyo yeMudziyo",
    addSound: "Wedzera ruzha",
    startShortsRecording: "Tanga Kurekodha Mapfupi",
    heldWiFiOnlyUploadIs: "Yakabatwa (kuisa paWi-Fi chete kwakagoneswa muMagadzirirwo Ekuchengetedza Data)",
    auto169HdRatioDetection: "Yega (16:9 HD / Kuonekwa kweRatio)",
    selectVideosToUpload: "Sarudza mavhidhiyo ekuiisa",
    recommendedForRegularVideosAutoShorts: "Inokurudzirwa kumavhidhiyo akajairika neauto-Mapfupi",
    publishedDirectlyToTheKurotubeShorts: "Yabudiswa zvakananga kufeed yeShorts yeKuroTube",
    groupSequentialEpisodesP1P2Etc: "Unganidza zvikamu zvinoteverana (P1, P2, nezvimwe)",
    watchRelatedEpisode: "Ona chikamu chine chekuita",
    aiDisclosure: "Kuburitswa kweAI",
    tags: "MaTag",
    includesPaidPromotion: "Inosanganisira kusimudzirwa kwakabhadharwa",
    uploadSubtitlesOrAutoGenerate: "Isa Zvinyorwa Zvidiki kana Gadzira Kwega",
    manageMultiLanguageDubbing: "Gadzirisa dub yemitauro yakawanda",
    manageVideoVersions: "Gadzirisa shanduro dzevhidhiyo",
    thumbnailsPerLanguage: "Mifananidzo midiki pamutauro",
    manageVideoChapters: "Gadzirisa zvitsauko zvevhidhiyo",
    passedAllPreFlightQaChecks: "Wapfuura kuongorora kwese kwePre-Flight QA",
    xRayCardAdded: "Kadhi reX-Ray rawedzerwa.",
    addNewXRayCard: "Wedzera Kadhi Idzva reX-Ray",
    addXRayCard: "Wedzera Kadhi reX-Ray",
    suggestionSubmittedForCommunityVotingOwner: "Zano rakatumirwa kuti nharaunda ivhote nemuridzi abvumire.",
    labelEGAnimeIntroEnd: "Zita (semuenzaniso, Sumo yeAnime / Kupera)",
    pending: "Zvakamirira",
    removedFromPlaylist: "Zvabviswa muzita rekutamba",
    linkQr: "Chinongedzo NeQR",
    embed: "Isa",
    signInToSaveStudyVocabulary: "Pinda kuti uchengetedze mazwi ekudzidza.",
    captureVocabularyLoopLine: "Bata Mazwi NeMutsetse weLoop",
    saveVocabularyStudyMode: "Chengetedza Mazwi (Modhi Yekudzidza)",
    moment: "Nguva",
    closeVocabularyForm: "Vhara fomu yemazwi",
    loopThisLine: "Dzokorora Mutsetse Uno",
    repeatSegment: "Dzokorora chikamu",
    loopActive: "Dzokorora Iri Kushanda",
    loopLine: "Mutsetse weLoop",
    tapAWordFromTheActive: "Dzvanya izwi kubva pachinyorwa chidiki chinoshanda kana gadzirisa zvakananga:",
    wordPhrase: "Izwi / Mutsara",
    eGNakama: "semuenzaniso ありがとう / nakama...",
    readingOptional: "Kuverenga (Zvingasarudzwa)",
    eGArigatou: "semuenzaniso arigatou",
    meaningTranslation: "Chirevo / Dudziro",
    eGThankYou: "semuenzaniso Ndatenda",
    additionalNotesOptional: "Manotsi Ewedzero (Zvingasarudzwa)",
    usageContextOrGrammarNotes: "Mamiriro ekushandiswa kana manotsi egirama...",
    openStudy: "Vhura /study",
    saveToFlashcards: "Chengetedza kuMaFlashcards",
    signInToUseWatchLater: "Pinda kuti ushandise Ona Gare Gare",
    videoLinkCopiedToClipboard: "Chinongedzo chevhidhiyo chakopwa kubhodhi!",
    unableToCopyLink: "Hatigoni kukopa chinongedzo",
    videoHiddenFromYourRecommendations: "Vhidhiyo yakavanzwa kubva pane zvinokurudzirwa kwauri",
    reportVideo: "Mhan'ara Vhidhiyo",
    study: "Kudzidza",
    joinVoice: "Joinha Izwi",
    holdPttOrVKey: "Bata PTT (kana kiyi V)",
    micActive: "Maikorofoni Iri Kushanda",
    listen: "Teerera",
    copyOrderNo: "Kopa Nhamba yeOdha",
    demoBadgeHidden: "\"DEMO\" bheji rakavanzwa.",
    startingDemoDataGeneration: "Kutanga kugadzira data rekuyedza...",
    seeder: "Mudyari",
    gamification: "Kutamba",
    allStatuses: "Mamiriro Ese",
    video_2: "Vhidhiyo",
    removedVideo: "Vhidhiyo Yabviswa",
    accountBanned: "Akaundi yakarambidzwa.",
    info: "Ruzivo",
    warning: "Yambiro",
    thankYouForSupportingThisWeek: "Ndatenda nekutsigira kuburitswa kwechikamu chakakosha chesvondo rino! Rambai makatarisa mavhidhiyo ari seri kwezviitiko muTab yeMavhidhiyo NeShorts.",
    msg_2HoursAgo: "maawa 2 apfuura",
    openAnimationCollection1BigBuck: "Vhura Mifananidzo inofamba Muunganidzwa #1 — Hombe Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "Vhura Mifananidzo inofamba Muunganidzwa #2 — Sintel 4K Fungidziro",
    openAnimationCollection3CaminandesLlamigos: "Vhura Mifananidzo inofamba Muunganidzwa #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "Vhura Mifananidzo inofamba Muunganidzwa #4 — Spring Gomo Prelude",
    msg_240FpsFastMotionVerticalTest: "240 Fps Nekukurumidza Kufamba Yakatwasuka Edza — Pamusoro Furemu Kururama",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 Fps Extreme Chiito — Zvishoma Kufamba Kujeka",
    msg_317k: "31.7K",
    msg_3DaysAgo: "mazuva 3 apfuura",
    verticalOceanWavesHdTropicalScenery: "Vertical Ocean Waves — HD Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "mazuva 6 apfuura",
    polls: "Mavhoti",
    writeAPostOrDiscussionFor: "Nyora positi kana hurukuro yechiteshi ichi...",
    joinCircle: "Joinha Denderedzwa",
    sendAMessageToTheChat: "Tumira meseji kukamuri yekutaura...",
    joinCircleToSendMessages: "Joinha Denderedzwa kuti utumire mameseji",
    rsvpConfirmed: "RSVP yasimbiswa!",
    watchPartyReminderEnabled: "Chiyeuchidzo cheWatch Party chagoneswa!",
    wiFiCellular: "Wi-Fi NeCellular",
    popularTopics: "Misoro Inofarirwa",
    yourFeedbackHasBeenNotedTo: "Mhinduro yako yacherechedzwa kuti ivandudze gwaro iri.",
    copySteps: "Kopa Matanho",
    collapseAllSteps: "Petesa Matanho Ese",
    kurowrappedCardDownloaded: "Kadhi reKuroWrapped radhawunirodhwa!",
    memoryCardDownloaded: "Kadhi rendangariro radhawunirodhwa.",
    clips: "MaClip",
    badges: "Mabheji",
    tapArrowsToBrowseOtherDates: "Dzvanya miseve kuti utarise mamwe mazuva",
    allActive: "Zvese Zviri Kushanda",
    archive: "Zvichengetwa",
    personal: "Zvako",
    directChat: "Kutaura Kwakananga",
    unarchived: "Zvabviswa muzvichengetwa.",
    notes: "Manotsi",
    note: "Chinyorwa",
    importantPriority: "Zvakakosha Nezvinotanga",
    readyToPreview: "Zvagadzirira Kutarisa",
    buildDigest: "Vaka Pfupiso",
    newVideoAlertsFromChannelsYou: "Yambiro dzemavhidhiyo matsva kubva kuzviteshi zvaunotevedzera, mhinduro kumhinduro, nekudyidzana zvichaonekwa pano munguva chaiyo.",
    setPriority: "Isa Chinotanga",
    markAsRead: "Maka sezvaverengwa",
    markChannelPriority: "Maka Chiteshi seChinotanga",
    unlockPrivateVault: "Vhura Vault Yakavanzika",
    offItemsRemainInThisVault: "Kudzima: Zvinhu zvinoramba zviri murondedzero yevault ino asi zvinoramba zvichionekwa mumafeed makuru.",
    vaultQuickHideDisabled: "Kuvanza Nekukurumidza kweVault kwakadzimwa",
    wellbeing: "Kugara Zvakanaka",
    lockedByAppLockPin: "Yakakiiywa nePIN yeApp Lock",
    playVideo: "Tambisa Vhidhiyo",
    pauseShort: "Misa Pfupi",
    youGuest: "Iwe (Muenzi)",
    noShortsVideos916Yet: "Hapana Mavhidhiyo eShorts (9:16) Parizvino",
    resetFiltersToGetBackTo: "Gadzirisa mafirita kuti udzokere pakunakidzwa neShorts dzese dzeKuroTube.",
    sendFeedback: "Tumira Mhinduro",
    masterClockFree: "Wachi Huru: Yemahara",
    content: "Zvirimo",
    premiere: "Kutanga",
    appeals: "Kukwidza",
    allDueCardsCompleted: "Makadhi Ese Anodiwa Apedzwa!",
    theSm2AlgorithmHasScheduled: "Algorithm yeSM-2 yakaronga chikamu chako chinotevera chekuongorora zvichienderana nehunyanzvi hwako.",
    again: "Zvakare",
    msg_1Day: "zuva 1",
    hard: "Zvakaoma",
    good: "Zvakanaka",
    easy: "Zviri nyore",
    msg_1TokensColors: "1. Matokeni Nemavara",
    msg_2TypographyKurofont: "2. Manyorerwo (KuroFont)",
    msg_3TakoMascot6Poses: "3. Tako Mascot (Mimiro 6)",
    msg_426SvgIconSet: "4. Seti yeMifananidzo 26 yeSVG",
    msg_5BaseUiComponents: "5. Zvikamu Zvekutanga zveUI",
    darkMode: "Modhi Yerima",
    sensorReady: "Sensor Yagadzirira",
    network: "Netiweki",
    power: "Simba",
    bedtimeModeActiveNow: "Modhi yekurara iri kushanda izvozvi",
    enableBedtimeModeNowTestUi: "Gonesa Modhi Yekurara Iye Zvino (Edza UI Yakasviba)",
    kidsProfileAvailable: "Mbiri yeVana Ipo",
    sendRecoveryLink: "Tumira Chinongedzo Chekudzorera",
    saveNewPassword: "Chengetedza Pasiwedhi Idzva",
    passwordReset: "Kugadzirisa Pasiwedhi",
    localAccountPasswordResetRequestClick: "Chikumbiro chekugadzirisa pasiwedhi yeakaundi yemuno. Dzvanya bhatani riri pazasi kuti ugadzirise pasiwedhi yako.",
    experimentConfigurationSaved: "Kugadziriswa kwekuyedza kwachengetwa.",
    videoTitleAndThumbnailRestoredTo: "Zita revhidhiyo nemufananidzo mudiki zvakadzorerwa kumamiriro ekutanga asati aedza.",
    newTrackContributionPendingReview: "Mupiro Mutsva weNzira Wakamirira Kuongororwa",
    trackContributionRejected: "Mupiro weNzira Warambwa",
    trackContributionApproved50Exp: "Mupiro weNzira Wabvumidzwa! (+50 Exp)",
    channelNotFound: "Chiteshi hachina kuwanikwa.",
    privateOrUnlistedPlaylistsAreNot: "Mazita ekutamba akavanzika kana asina kunyorwa haaburitswe nemafeed eruzhinji.",
    kurotubePlaylist: "Zita Rekutamba reKuroTube",
    channelNotFoundInLocalKurotube: "Chiteshi hachina kuwanikwa mudhairekitori remuno reKuroTube.",
    alreadySubscribed: "Watonyoreswa.",
    signInToImportOpmlSubscriptions: "Pinda kuti upinze kunyoreswa kweOPML.",
    simulatedTemporaryFailureWhileWritingSubscription: "Kukundikana kwenguva pfupi kwakatevedzerwa uchinyora kunyoreswa.",
    channelIsNoLongerAvailable: "Chiteshi hachichisipo.",
    failedToSubscribeToThisChannel: "Kunyoresa kuchiteshi ichi kwakundikana.",
    dailyCheckIn: "kutariswa kwezuva nezuva",
    missionRewardClaim: "kukumbira mubairo webasa",
    highlightVote: "vhoti yechakanakisa",
    msg_127001Local2fa: "127.0.0.1 (Yemuno + 2FA)",
    verifyYourKurotubeAccount: "Simbisa Akaundi Yako yeKuroTube",
    ifTheEmailIsRegisteredA: "Kana imeiri yakanyoreswa, chinongedzo chekugadzirisa chatumirwa kuinbox yako (tarisa /dev/mailbox).",
    resetYourKurotubePassword: "Gadzirisa Pasiwedhi Yako yeKuroTube",
    passwordResetLinkHasBeenSent: "Chinongedzo chekugadzirisa pasiwedhi chatumirwa ku/dev/mailbox!",
    autoSummaryHighQualityAnimeAnd: "Pfupiso yega: Zvirimo zveanime nemitambo zvemhando yepamusoro zvinounzwa neKuroTube.",
    usernameMustBe330Characters: "Zita remushandisi rinofanira kuva mavara 3-30 (mavara madiki, nhamba, _, ., -)",
    invalidEmailFormat: "Maitiro eimeiri asiriyo",
    videoTitleCannotBeEmpty: "Zita revhidhiyo harigoni kuva risina chinhu",
    videoTitleMax100Characters: "Zita revhidhiyo rinonyanya mavara 100",
    commentCannotBeEmpty: "Mhinduro haigoni kuva isina chinhu",
    commentMax2000Characters: "Mhinduro inonyanya mavara 2,000",
    clipTitleIsRequired_2: "Zita reclip rinodiwa",
    clipDurationMustBeBetween5: "Nguva yeclip inofanira kuva pakati pemasekonzi 5 ne60",
    seriesTitleIsRequired: "Zita renhevedzano rinodiwa",
    seasonTitleIsRequired: "Zita remwaka rinodiwa",
    episodeTitleAndVideoReferenceAre: "Zita rechikamu nereferensi yevhidhiyo zvinodiwa",
    invalidWatchlistStatus: "Mamiriro ewatchlist asiriyo",
    seriesRatingMustBeBetween1: "Chiyero chenhevedzano chinofanira kuva pakati pe1 ne10",
    releaseScheduleMustHaveATitle: "Chirongwa chekuburitsa chinofanira kuva nezita nenguva inoshanda yeUTC ISO",
    subtitleAudioContributionDataIsIncomplete: "Data yemupiro wezvinyorwa zvidiki/odhiyo haina kukwana",
    contributionRequestMustIncludeVideoType: "Chikumbiro chemupiro chinofanira kusanganisira vhidhiyo, rudzi, nemutauro",
    interactiveEventMustHaveAPrompt: "Chiitiko chinodyidzana chinofanira kuva nekukurudzira nesarudzo 2-4",
    invalidTimelineReactionEmojiOrTimestamp: "Chiratidzo yemaitiro enguva kana nguva isiriyo",
    securityAuditLogRequiresUidAction: "Rogi yekuongorora kwekuchengetedza inoda uid, chiito, nepfupiso.",
    sensitiveDataCannotBeStoredIn: "Data inonzwisa haigoni kuchengetwa mumalogi ekuongorora.",
    mfaCredentialsRequireOwnerUid: "Magwaro eMFA anoda uid yemuridzi.",
    mfaSecretsPinsOrRecoveryCodes: "Zvakavanzika zveMFA, maPIN, kana makodhi ekudzorera haafaniri kuchengetwa zvisina kuvharidzirwa.",
    invalidSpoilerProgress: "Kufambira mberi kwespoiler kusiriyo.",
    xRayCardRequiresVideoidAnd: "Kadhi reX-Ray rinoda videoId nezita.",
    xRayCardTimeRangeMust: "Nguva yekadhi reX-Ray inofanira kugutsa 0 <= startSec < endSec.",
    xRaySuggestionRequiresATitle: "Zano reX-Ray rinoda zita.",
    invalidXRaySuggestionCategory: "Boka rezano reX-Ray risiriyo.",
    invalidXRaySuggestionTimeRange: "Nguva yezano reX-Ray isiriyo.",
    vocabularyEntryRequiresAWordAnd: "Kupinda kwemazwi kunoda izwi nereferensi yevhidhiyo.",
    invalidVocabularyTimestamp: "Nguva yemazwi isiriyo.",
    sm2StudyCardMustLink: "Kadhi rekudzidza reSM-2 rinofanira kubatanidza nekupinda kwemazwi.",
    sm2EaseFactorMinimumIs: "Huwandu hudiki hwekureruka hweSM-2 ini1.3.",
    invalidSm2Interval: "Nguva yeSM-2 isiriyo.",
    invalidPrivateVaultStructure: "Chimiro cheVault Yakavanzika chisiri panzvimbo.",
    timeCapsuleRequiresVideoAuthorUnlock: "Capsule yenguva inoda vhidhiyo, munyori, nguva yekuvhura, nenzvimbo yenguva.",
    timeCapsuleContentMustBe1: "Zviri mucapsule yenguva zvinofanira kuva mavara 1 kusvika 1500.",
    invalidTimeCapsuleUnlockTimeFormat: "Maitiro enguva yekuvhura capsule yenguva asiriyo.",
    invalidWatchRoomVoiceParticipantData: "Data yemutori wechikamu wezwi muKamuri Yekutarisa isiriyo.",
    incompleteWebrtcSignal: "Chiratidzo cheWebRTC chisina kukwana.",
    aBExperimentRequiresAtLeast: "Kuyedza kweA/B kunoda misiyano ingangoita 2 nereferensi yevhidhiyo.",
    maximum3ThumbnailVariantsAnd2: "Mhando dzakawanda 3 dzemifananidzo midiki ne2 dzemisoro pakuyedza kweA/B.",
    invalidABExperimentTelemetry: "Telemetry yekuyedza yeA/B isiriyo.",
    invalidABEventType: "Rudzi rwechiitiko cheA/B rusiriyo.",
    invalidCommunityHighlightVote: "Vhoti yechakanakisa chenharaunda isiriyo.",
    invalidVideoHighlightConfiguration: "Kugadziriswa kwechakanakisa chevhidhiyo kusiriyo.",
    invalidHighlightMode: "Modhi yechakanakisa isiriyo.",
    invalidPreFlightQaReport: "Mushumo wePre-Flight QA usiriyo.",
    settingsDocumentRequiresUidAndGroupid: "Gwaro remagadzirirwo rinoda uid ne groupId.",
    unsupportedSettingsSchemaVersion: "Shanduro yeschema yemagadzirirwo haitsigirwi.",
    feedbackCategoryIsRequired: "Boka remhinduro rinodiwa.",
    feedbackMessageMustBeBetween5: "Meseji yemhinduro inofanira kuva pakati pemavara 5 ne4000.",
    kurotubeSecurity: "Kuchengetedza kweKuroTube",
    newDeviceLoginDetected: "Kupinda KweMudziyo Mutsva Kwawanikwa",
    totp2faAuthenticatorEnabledOnAccount: "TOTP 2FA authenticator yakagoneswa paakaundi.",
    totp2faAuthenticatorDisabled: "TOTP 2FA authenticator yakadzimwa.",
    totpChallengeVerifiedSuccessfully: "Dambudziko reTOTP rasimbiswa zvinobudirira.",
    msg_10NewSingleUseRecoveryCodes: "Makodhi matsva 10 ekudzorera anoshandiswa kamwe chete akagadzirwa.",
    invalidOrAlreadyUsedRecoveryCode: "Kodhi yekudzorera isiriyo kana yakatoshandiswa.",
    webauthnPasskeyVerificationSucceeded: "Kusimbiswa kweWebAuthn Passkey kwabudirira.",
    passkeyRemovedFromAccount: "Passkey yabviswa paakaundi.",
    appLockDisabled: "App Lock yakadzimwa.",
    appLockUnlockedWithPin: "App Lock yavhurwa nePIN.",
    appLockPinAttemptFailed: "Kuedza kwePIN yeApp Lock kwakundikana.",
    directMessage: "meseji yakananga",
    image: "[Mufananidzo]",
    messageDeleted: "Meseji yadzimwa",
    dynamicsPost: "posita yeine simbas",
    postComment: "mhinduro yeposita",
    casualHangoutForCircleMembers: "Kusangana kwakasununguka kwenhengo dzedenderedzwa",
    episodeTheoriesLoreRecommendations: "Dzidziso dzechikamu, ngano nekurudziro",
    yourCircleMembershipRequestHasBeen: "Chikumbiro chako chenhengo yeDenderedzwa chabvumidzwa.",
    circleRoomMessage: "meseji yekamuri yedenderedzwa",
    messageDeletedByModerator: "Meseji yadzimwa neMutungamiriri weMwero",
    messageRemovedByModerator: "Meseji yabviswa neMutungamiriri weMwero",
    kurotubeModeration: "Mwero weKuroTube",
    accountWarning: "Yambiro yeAkaundi",
    accountSuspended: "Akaundi Yakamiswa",
    kurotubeAppealsTeam: "Chikwata Chekukwidza cheKuroTube",
    appealRejected: "Kukwidza Kwarambwa",
    timeCapsule: "capsule yenguva",
    timeCapsuleUnlocked: "Capsule Yenguva Yavhurwa",
    videoWasRemovedOrHiddenBy: "Vhidhiyo yakabviswa kana kuvanzwa nemwero capsule isati yavhurwa.",
    videoCommentsWereDisabledByThe: "Mhinduro dzevhidhiyo dzakadzimwa nemusiki apo nguva yekuvhura yasvika.",
    timelineReactions: "maitiro enguva",
    directMessage_2: "Meseji Yakananga",
    videoReaction: "maitiro evhidhiyo",
    videoComment: "mhinduro yevhidhiyo",
    commentReaction: "maitiro emhinduro",
    videosSavedToWatchLater: "Mavhidhiyo akachengetwa kuOna Gare Gare.",
    signInToJoinWatchRoom: "Pinda kuti ujoinhe Kutarisa Kamuri Yekutaura Nezwi.",
    yourAccountIsRestrictedFromAccessing: "Akaundi yako yakarambidzwa kupinda kutaura nezwi.",
    thisPrivateCircleWatchPartyRoom: "Kamuri ino yakavanzika yeWatch Party yeDenderedzwa inogona kupindwa nenhengo dzeDenderedzwa chete.",
    approvedByOwner: "Zvabvumidzwa nemuridzi.",
    xmlDocumentsWithExternalDoctypeEntity: "Magwaro eXML ane DOCTYPE/ENTITY yekunze anorambwa nekuda kwekuchengetedza (XXE guard).",
    unsafeXmlurl: "xmlUrl isina kuchengetedzeka.",
    unsafeHtmlurl: "htmlUrl isina kuchengetedzeka.",
    unrecognizedFileFormatUseAValid: "Maitiro efaira haazivikanwi. Shandisa faira inoshanda yeJSON kana Opml.",
  },
};
