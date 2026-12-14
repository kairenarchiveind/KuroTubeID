import type { en } from './en';

export const zhHant: typeof en = {
  common: {
    appName: '庫羅影片',
    tagline: '現代影片串流平台',
    searchPlaceholder: '搜尋庫羅影片',
    upload: '上傳',
    notifications: '通知',
    profile: '個人檔案',
    login: '登入',
    logout: '登出',
    guest: '訪客',
    settings: '設定',
    language: '語言',
    theme: '主題',
    dark: '深色',
    light: '淺色',
    close: '關閉',
    cancel: '取消',
    confirm: '確認',
    retry: '再試一次',
    loading: '載入中…',
    empty: '尚無內容',
    errorTitle: '發生錯誤',
    errorDesc: '抱歉，系統發生錯誤。請稍後再試一次。',
    backToHome: '回到首頁',
    pageNotFound: '找不到頁面',
    pageNotFoundDesc: '庫羅搜遍了整個深海，卻找不到這個頁面 :(',
    viewAll: '查看全部',
  },
  nav: {
    home: '首頁',
    shorts: '短片',
    subscriptions: '追蹤',
    profile: '我的',
    history: '觀看紀錄',
    playlists: '播放清單',
    watchLater: '稍後觀看',
    likedVideos: '喜歡的影片',
    wallet: '虛擬金幣錢包',
    rewards: '庫羅獎勵',
    shop: '庫羅商店',
    kurotubestudio: '庫羅影片工作室',
    helpCenter: '幫助中心',
    styleGuide: '樣式指南（開發用）',
  },
  kuroCoin: {
    title: '庫羅影片虛擬金幣',
    totalCoins: '虛擬金幣餘額',
    coinRate: '僅虛擬使用 • 無實際金錢價值',
    withdrawal: '庫羅商店',
    withdrawableBalance: '累計獲得',
    balanceUnderReview: '累計花費',
    monthlyDetails: '每月金幣與經驗值明細',
    income: '已獲得',
    expenditure: '已花費',
    viewAllMonths: '查看所有月份',
    noRecords: '此期間尚無金幣或經驗值活動紀錄。',
    buyCoins: '每日簽到與任務',
    topUp: '賺取金幣',
    exchangeRateNote: '庫羅金幣 100% 為虛擬貨幣。可透過觀看時數、留言、每日簽到、任務與創作者互動賺取 — 無實際金錢付款或兌現。',
    withdrawalNotice: '在庫羅商店使用虛擬金幣兌換頭像框、彈幕樣式、貼圖包與庫羅吉祥物服裝。',
  },
  header: {
    searchAria: '搜尋列',
    uploadTooltip: '上傳新影片',
    notificationsTooltip: '活動通知',
    mascotTooltip: '您好！我是庫羅，庫羅影片的官方吉祥物！',
    mascotAnimationToggle: '吉祥物動畫',
    voiceListening: '聆聽中…',
    voiceListeningPlaceholder: '聆聽中…請說話',
    voiceSearchStart: '開始語音搜尋',
    voiceSearchStop: '停止語音搜尋',
    voiceSearchNoMatch: '無法辨識語音。請再試一次。',
    voiceSearchPermissionDenied: '語音搜尋需要麥克風權限。',
    voiceSearchUnavailable: '此裝置不支援語音搜尋。',
  },
  home: {
    heroTitle: '歡迎來到庫羅影片！',
    heroSubtitle: '免費影片上傳平台，以最高 240 幀/秒的驚人畫質與現代視覺主題觀看原創影片。',
    exploreBtn: '探索內容',
    featuredTitle: '精選影片',
    latestUploads: '最新上傳',
    categoryAll: '全部',
    categoryAnime: '動畫音樂視頻',
    categoryGaming: '遊戲與攻略',
    categoryMusic: '翻唱與混音',
    categoryTutorial: '動畫教學',
    categoryVlog: '御宅視頻博客',
  },
  stages: {
    stage1: '階段 1：基礎與設計系統（進行中）',
    stage2: '階段 2：影片播放器與觀看頁面',
    stage3: '階段 3：進階搜尋與篩選',
    stage4: '階段 4：直式 60幀/秒庫羅短片',
    stage5: '階段 5：紀錄、播放清單與收藏',
    stage6: '階段 6：追蹤與頻道',
    stage7: '階段 7：驗證與使用者帳號',
    stage8: '階段 8：創作者工作室與影片管理',
    stage9: '階段 9：影片上傳與處理流程',
    stage10: '階段 10：留言、彈幕與互動',
    stage11: '階段 11：自動人工智能智慧字幕',
    stage12: '階段 12：創作者金幣與打賞',
    stage13: '階段 13：離線快取與同步模式',
  },
  styleguide: {
    title: '庫羅影片設計系統與代幣展示',
    subtitle: '設計標記、字體、自訂SVG圖示集與基礎用戶介面元件的完整展示。',
    colorsSection: '1. 色彩調色盤與主題代幣',
    typographySection: '2. 字體排版與庫羅字體',
    mascotSection: '3. 庫羅吉祥物（迷你藍色章魚）6 種表情',
    iconsSection: '4. 自訂 SVG 圖示集（26 個圖示，含微動畫）',
    componentsSection: '5. 可重複使用的基礎用戶介面元件',
  },
};

export const zhHantNative = {
  appName: "庫羅影片",
  mascotLogoDesc: "庫羅影片標誌",
  errorLoadTitle: "載入頁面失敗",
  errorLoadFallback: "庫羅影片載入介面時發生錯誤。請點選下方按鈕再試一次。",
  actionRetry: "重新載入",
  bootFailedTitle: "啟動庫羅影片失敗",
  bootReload: "重新載入",
  shareTitle: "分享",
  voicePermissionDenied: "麥克風權限遭拒絕",
  voiceNoMatch: "無語音相符結果",
  voiceTimeout: "語音逾時",
  voiceAudioError: "錄音錯誤",
  voiceNetworkError: "網路錯誤",
  voiceUnknownError: "語音錯誤 {error}",
  voiceRecognizerUnavailable: "語音辨識無法使用",
  voiceStartFailed: "無法啟動語音辨識",
  chooserAll: "選擇檔案（影片、相片、音訊、文件）",
  chooserVideoOrImage: "選擇影片或圖片",
  chooserVideo: "選擇影片",
  chooserAudio: "選擇音訊檔案",
  chooserSubtitle: "選擇字幕檔案",
  chooserImage: "選擇圖片 / GIF",
  chooserFile: "選擇檔案",
  assetMissingError: "在資源中找不到內建的 index.html。",
  appLoadErrorPrefix: "載入應用程式失敗：{detail}",
  appUnresponsiveError: "應用程式內容沒有回應。",
  rendererStoppedError: "網頁檢視渲染器意外停止。",
} as const;


export interface ZhHantHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface ZhHantHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: ZhHantHelpStepSeed[];
}

export const zhHantVideos = {
  "items": {
    "v1": {
      "title": "Big Buck Bunny 4K 60FPS — Blender Open Movie Showcase [Ultra HD]",
      "timestamp": "2 小時前"
    },
    "v2": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Clarity Test",
      "timestamp": "5 小時前"
    },
    "v3": {
      "title": "Sintel 4K Master — Open Fantasy Short Film [60FPS]",
      "timestamp": "1 天前"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animation [1080p]",
      "timestamp": "2 天前"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Studio Symphonic Concert",
      "timestamp": "3 天前"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Sea Marine Life Exploration HD",
      "timestamp": "4 天前"
    },
    "v7": {
      "title": "Spring — Mountain Fantasy Animated Short Film [4K]",
      "timestamp": "5 天前"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "1 週前"
    },
    "v9": {
      "title": "Tears of Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "1 週前"
    },
    "h1": {
      "title": "Sintel 4K Master — Open Animation Feature & Key Scenes",
      "timestamp": "2 天前",
      "description": "Official open-source fantasy animated film presented in 4K with multilingual subtitle support.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition",
      "timestamp": "昨天",
      "description": "Open-source animated short film in 4K 60幀/秒 for 庫羅影片 playback benchmarking.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "4 天前",
      "description": "Poetic animated short set in misty mountains with cinematic volumetric lighting.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Showcase",
      "timestamp": "2 小時前",
      "description": "Native 240 幀/秒 technical motion test for checking frame smoothness and player responsiveness.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Studio Original — Big Buck Bunny 4K 60FPS",
      "timestamp": "22 小時前",
      "description": "Open-source 4K 60幀/秒 animated showcase.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Master Symphony Concert HD",
      "timestamp": "7 天前",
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
      "description": "Blender基金會經典開源電影作品，以高畫質解析度呈現。",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Official 美國國家航空航天局 4K 50幀/秒 documentary footage from Earth orbit.",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Documentary",
      "timestamp": "昨天",
      "description": "Marine wildlife footage in crisp 高清 quality.",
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
      "description": "Ocean waves and serene coastal scenery in 高清解析度.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Open Animation Collection #1 — Big Buck Bunny 4K",
      "timestamp": "1 年前",
      "description": "Archive of open-licensed 4K 60幀/秒 animation.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Open Animation Collection #2 — Sintel 4K Fantasy",
      "timestamp": "1 年前",
      "description": "Indonesian and Japanese subtitled edition for Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Open Animation Collection #3 — Caminandes Llamigos",
      "timestamp": "11 個月前",
      "description": "Lighthearted comedy animation suitable for all ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Open Animation Collection #4 — Spring Mountain Prelude",
      "timestamp": "9 個月前",
      "description": "Story of a shepherd and forest spirits in misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Fast Motion 240 FPS Test — High Frame Precision",
      "timestamp": "1 天前",
      "description": "High frame rate 240 幀/秒 test in vertical 短片 format.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Motion Clarity",
      "timestamp": "3 天前",
      "description": "Native 120 幀/秒 fast-action clip for vertical clarity testing.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "6 天前",
      "description": "Open-licensed high-resolution vertical coastal footage.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — 以高畫質在庫羅影片上呈現。您的上次播放位置會自動儲存，方便您隨時繼續觀看。",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "最新庫羅影片發布 [工作室展示]",
    "streamTitle": "庫羅影片直播 — 影片 #{id}",
    "justNowTimestamp": "剛剛",
    "defaultDescription": "庫羅影片官方直播，具備自動本機儲存播放位置追蹤功能。",
    "defaultLikesFormatted": "12.4K"
  }
};

export const zhHantLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "庫羅影片服務條款",
    "subtitle": "規範使用庫羅影片串流平台、虛擬獎勵與創作者工具的規則。",
    "sections": {
      "acceptance": {
        "heading": "1. 接受與資格",
        "paragraphs": [
          "存取或使用庫羅影片，即表示您同意遵守本服務條款及所有適用的當地法律。",
          "您必須年滿 13 歲（或您所在司法管轄區的最低數位同意年齡），或使用由家長或監護人管理的受監督兒童個人檔案。"
        ]
      },
      "user-content": {
        "heading": "2. 創作者內容與智慧財產權",
        "paragraphs": [
          "創作者保留其上傳至庫羅影片的原創動畫、翻唱、視頻博客、字幕與留言的所有權。",
          "您授予庫羅影片非專屬授權，以託管、轉碼、加上字幕、在您啟用時加上浮水印，並在動態與嵌入內容中散佈您已發布的影片。",
          "請勿上傳未經授權的受版權保護劇集、惡意軟體或誤導性詮釋資料。"
        ]
      },
      "virtual-coins": {
        "heading": "3. 虛擬庫羅金幣與獎勵",
        "paragraphs": [
          "庫羅金幣與觀看時數經驗值是 100% 虛擬點數，透過社群參與與觀看活動獲得。它們不具任何實際金錢價值，不可購買、出售、對外轉讓或兌換現金。"
        ]
      },
      "conduct": {
        "heading": "4. 反騷擾與審核",
        "paragraphs": [
          "違反我們社群準則或規避收件者反騷擾偏好的帳號，可能面臨內容移除、留言限制、暫時停權或永久停權，並受應用程式內申訴流程約束。"
        ]
      },
      "contact": {
        "heading": "5. 法律與支援聯絡方式",
        "paragraphs": [
          "如有條款查詢或通知，請聯絡 support@kurotube.app，或透過「設定 -> 說明與政策 -> 傳送意見回饋」提交應用程式內回報。"
        ]
      }
    }
  },
  "privacy": {
    "title": "庫羅影片隱私權政策",
    "subtitle": "透明說明庫羅影片如何處理帳號個人檔案、偏好設定、本機儲存與安全性資料。",
    "sections": {
      "data-collected": {
        "heading": "1. 您提供的資訊與本機優先儲存",
        "paragraphs": [
          "庫羅影片會將您的帳號個人檔案（暱稱、頭像、性別、出生日期、簡介、UID）、全部12個核心類別與進階分頁的設定、觀看紀錄、播放清單與離線下載內容，儲存在您裝置上的本地資料庫與本地儲存中。",
          "裝置綁定設定（SD 卡選擇與本機快取清理時間戳記）僅保留在此裝置上，絕不會覆寫其他裝置。"
        ]
      },
      "privacy-controls": {
        "heading": "2. 您的隱私與安全控制",
        "paragraphs": [
          "您可以控制追蹤內容、喜歡的影片與播放清單的可見度、無痕瀏覽模式、紀錄自動刪除期間（7/30/90 天）、私人保險庫個人識別碼鎖定、私訊智慧篩選、關鍵字封鎖清單與反騷擾限制。",
          "帳號安全通知預設保持啟用，即使在勿擾模式下仍可提醒您，讓未經授權的活動絕不會被隱藏。"
        ]
      },
      "export-deletion": {
        "heading": "3. 資料匯出、保留與刪除",
        "paragraphs": [
          "您可以隨時在「設定 -> 進階 -> 資料與儲存空間」匯出完整的JSON備份或訂閱清單檔案，或清除應用程式快取空間而不影響離線影片。",
          "隱私與資料保護問題可寄至 privacy@kurotube.app。"
        ]
      }
    }
  },
  "guidelines": {
    "title": "庫羅影片社群準則",
    "subtitle": "讓庫羅影片對動畫迷與創作者保持友善、不暴雷且互相尊重。",
    "sections": {
      "respect": {
        "heading": "1. 互相尊重，零騷擾",
        "paragraphs": [
          "禁止仇恨言論、人肉搜尋、針對性騷擾或不受歡迎的露骨私訊。創作者可將留言、意見與私訊限制為僅追蹤帳號，或封鎖辱罵使用者。"
        ]
      },
      "spoilers": {
        "heading": "2. 標記動畫與漫畫劇透",
        "paragraphs": [
          "請務必對包含最新劇集劇情轉折的留言、彈幕或社群貼文開啟劇透標籤，讓劇透防護功能保護其他粉絲。"
        ]
      },
      "safety-reporting": {
        "heading": "3. 檢舉與申訴",
        "paragraphs": [
          "可直接從任何影片、留言或聊天檢舉違規內容，或聯絡 safety@kurotube.app。執法警告與移除內容可在創作者工作室內順利申訴。"
        ]
      }
    }
  }
};

export const zhHantZones = {
  "zones": {
    "anime": {
      "name": "動畫",
      "description": "當季動畫系列、動畫音樂視頻、作畫解析與最新劇集評論。",
      "tagline": "作畫、動畫音樂視頻與當季",
      "subCategories": {
        "seasonal-series": "當季系列",
        "anime-mv": "動畫音樂視頻 / 動畫音樂視頻",
        "sakuga": "作畫與解析",
        "anime-recommendations": "推薦"
      }
    },
    "animation": {
      "name": "動畫製作",
      "description": "原創2D/3D動畫、電腦特效、角色綁定與獨立動畫師作品展示。",
      "tagline": "2D、3D電腦特效與獨立動畫",
      "subCategories": {
        "animation-2d": "2D 動畫",
        "animation-3d": "3D 與電腦特效",
        "motion-graphics": "動態圖形",
        "indie-short": "獨立短片"
      }
    },
    "music": {
      "name": "音樂",
      "description": "日本流行音樂翻唱、管弦樂原聲帶、輕鬆低保真音樂、原聲吉他與原創編曲。",
      "tagline": "原聲音樂、低保真音樂與翻唱",
      "subCategories": {
        "cover-acoustic": "翻唱與原聲",
        "ost-orchestra": "原聲音樂與管弦樂",
        "lofi-chill": "低保真音樂與輕鬆",
        "synth-electronic": "合成器與電子"
      }
    },
    "dance": {
      "name": "舞蹈",
      "description": "偶像舞蹈翻跳、傳統群島舞蹈與現代街頭自由式。",
      "tagline": "編舞與舞台",
      "subCategories": {
        "dance-cover": "舞蹈翻跳",
        "traditional-dance": "傳統舞蹈",
        "freestyle": "自由式與街頭"
      }
    },
    "games": {
      "name": "遊戲",
      "description": "精彩遊戲實況、頭目戰攻略、劇情深入解析與電競精華。",
      "tagline": "電競、劇情與遊玩",
      "subCategories": {
        "walkthrough": "遊戲實況與攻略",
        "esports": "電競",
        "game-reviews": "評論",
        "lore-secrets": "劇情與祕密"
      }
    },
    "knowledge": {
      "name": "知識",
      "description": "科普、天文、文化歷史、日語與邏輯。",
      "tagline": "科學、歷史與語言",
      "subCategories": {
        "science-space": "科學與太空",
        "history-culture": "歷史與文化",
        "language": "語言學習"
      }
    },
    "technology": {
      "name": "科技",
      "description": "網頁與安卓程式設計、創意教學、小工具評論與實用人工智能。",
      "tagline": "程式設計、小工具與人工智能",
      "subCategories": {
        "coding-ai": "程式設計與人工智能",
        "gadget-reviews": "小工具評論",
        "uiux-creative": "設計與創意"
      }
    },
    "lifestyle": {
      "name": "生活風格",
      "description": "日常視頻博客、美學桌面佈置、生產力日常與旅行。",
      "tagline": "視頻博客、佈置與旅行",
      "subCategories": {
        "daily-vlog": "日常視頻博客",
        "productivity": "生產力",
        "travel": "旅行"
      }
    },
    "food": {
      "name": "美食",
      "description": "自製拉麵食譜、街頭美食、日本甜點與抹茶工藝。",
      "tagline": "拉麵、食譜與咖啡館",
      "subCategories": {
        "home-recipes": "家常食譜",
        "japanese-asian-food": "日本與亞洲美食",
        "cafe-drinks": "咖啡館與飲品"
      }
    },
    "animals": {
      "name": "動物",
      "description": "可愛貓咪時刻、海洋與章魚水族館，以及野生動物教育。",
      "tagline": "寵物、海洋與野生動物",
      "subCategories": {
        "cats-dogs": "寵物",
        "marine-life": "海洋生物",
        "wildlife-education": "野生動物"
      }
    },
    "sports": {
      "name": "運動",
      "description": "健身訓練、羽球、晨跑與比賽解析。",
      "tagline": "競技場、球拍與健身",
      "subCategories": {
        "workout": "健身訓練",
        "badminton-football": "羽球與足球"
      }
    },
    "film": {
      "name": "電影",
      "description": "獨立短片、電影攝影解析與電影調色。",
      "tagline": "電影、工作室與獨立",
      "subCategories": {
        "short-film": "短片",
        "cinematography": "電影攝影"
      }
    }
  },
  "homeCategoryChips": {
    "all": "全部",
    "anime": "動畫",
    "animation": "動畫製作",
    "music": "音樂",
    "games": "遊戲",
    "knowledge": "科學",
    "technology": "科技",
    "food": "美食",
    "film": "電影",
    "new_creators": "新創作者"
  }
};

export const zhHantSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>;
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "帳號個人檔案",
    "time-management": "時間管理",
    "notification": "通知",
    "message-settings": "訊息設定",
    "other-settings": "其他設定",
    "quality": "畫質",
    "playback": "播放",
    "data-saving": "節省數據",
    "downloads": "下載",
    "livestream": "直播",
    "accessibility": "無障礙",
    "help-and-policy": "說明與政策"
  },
  "checklist": {
    "S01-01": {
      "label": "頭像",
      "description": "上傳、正方形裁切或移除個人檔案圖片（最大5 MB JPG/PNG/WebP）。"
    },
    "S01-02": {
      "label": "暱稱",
      "description": "2–24個字元，經過不當用語篩選，變更間隔需7天。"
    },
    "S01-03": {
      "label": "性別",
      "description": "選擇男性、女性、非二元性別或不願透露。"
    },
    "S01-04": {
      "label": "出生日期",
      "description": "無障礙日期選擇器；不可選擇未來日期；變更時會要求確認。"
    },
    "S01-05": {
      "label": "個人簽名",
      "description": "最多120個字元的多行簡介，附即時字數計數。"
    },
    "S01-06": {
      "label": "UID（唯一識別碼）",
      "description": "唯讀帳號識別碼，附一鍵複製按鈕。"
    },
    "S01-07": {
      "label": "二維碼個人檔案",
      "description": "可離線使用的個人檔案二維碼，可儲存、分享與複製連結。"
    },
    "S02-01": {
      "label": "圖表統計",
      "description": "每日、每週與每月觀看時數圖表，含各類別分佈與無障礙資料表。"
    },
    "S02-02": {
      "label": "提醒我該睡覺了",
      "description": "在睡眠時段顯示溫和的放鬆提醒，附10分鐘貪睡與關閉。"
    },
    "S02-03": {
      "label": "提醒我休息一下",
      "description": "在所選間隔（15–90分鐘）暫停播放中的影片，附繼續或關閉。"
    },
    "S02-04": {
      "label": "短片動態限制",
      "description": "當每日短片觀看時數達到上限時，顯示塔科停止卡片。"
    },
    "S03-01": {
      "label": "主開關",
      "description": "開啟裝置作業系統或瀏覽器通知權限設定。"
    },
    "S03-02": {
      "label": "勿擾模式",
      "description": "靜音非關鍵通知，同時保持帳號安全提醒為啟用狀態。"
    },
    "S03-03": {
      "label": "互動通知 [讚、留言、@]",
      "description": "當使用者按讚、留言或 @提及您的內容時接收通知。"
    },
    "S03-04": {
      "label": "排程摘要",
      "description": "將更新彙整為排程通知摘要。"
    },
    "S03-05": {
      "label": "追蹤內容",
      "description": "在追蹤的創作者上傳新影片或首播時通知。"
    },
    "S03-06": {
      "label": "動畫／戲劇更新提醒",
      "description": "在追蹤的動畫或戲劇發布時通知。"
    },
    "S03-07": {
      "label": "系列更新提醒",
      "description": "在追蹤的系列有新劇集或新季度時通知。"
    },
    "S03-08": {
      "label": "搜尋內容更新提醒",
      "description": "針對已儲存的搜尋主題與新的相符上傳內容發出提醒。"
    },
    "S03-09": {
      "label": "其他追蹤／排程提醒",
      "description": "來自追蹤頻道與首播的其他提醒。"
    },
    "S03-10": {
      "label": "推薦影片",
      "description": "符合您興趣的精選影片推薦。"
    },
    "S03-11": {
      "label": "推薦創作方式",
      "description": "創作者靈感、熱門範本與混音挑戰。"
    },
    "S03-12": {
      "label": "我頻道上的活動",
      "description": "追蹤者里程碑、社群互動與頻道提及。"
    },
    "S03-13": {
      "label": "我留言上的活動",
      "description": "您發布的留言的回覆、創作者愛心與讚。"
    },
    "S03-14": {
      "label": "宣傳內容與優惠",
      "description": "僅限自願訂閱的季節活動與精選活動公告。"
    },
    "S03-15": {
      "label": "提及",
      "description": "當其他創作者或使用者 @提及您的帳號時通知。"
    },
    "S03-16": {
      "label": "產品更新",
      "description": "功能發布、改進與平台公告。"
    },
    "S03-17": {
      "label": "在電視上觀看",
      "description": "在與智慧電視裝置投放或配對時通知。"
    },
    "S03-18": {
      "label": "停用音效與震動",
      "description": "顯示無通知音效或觸覺震動的靜音通知。"
    },
    "S03-19": {
      "label": "現正播放",
      "description": "在背景播放期間顯示持續性的媒體控制通知。"
    },
    "S03-20": {
      "label": "其他人重複使用我的內容",
      "description": "當觀眾從您的影片建立剪輯、反應或合拍時通知。"
    },
    "S03-21": {
      "label": "上傳服務通知",
      "description": "上傳完成、編碼就緒與預檢品質保證結果的提醒。"
    },
    "S03-22": {
      "label": "加值服務通知",
      "description": "創作者徽章、季節任務獎勵與虛擬金幣更新。"
    },
    "S03-23": {
      "label": "帳號安全通知",
      "description": "新裝置登入、密碼／個人識別碼變更與多重驗證的關鍵提醒。"
    },
    "S03-24": {
      "label": "應用程式內頂部橫幅提醒",
      "description": "在庫羅影片內瀏覽時顯示非阻擋式頂部通知橫幅。"
    },
    "S04-01": {
      "label": "通知",
      "description": "啟用或靜音傳入的私訊與聊天室通知。"
    },
    "S04-02": {
      "label": "私訊智慧篩選",
      "description": "自動篩選垃圾訊息、可疑連結與未知寄件者的大量訊息。"
    },
    "S04-03": {
      "label": "管理預設訊息封鎖關鍵字",
      "description": "新增、切換、移除或重設會自動隱藏相符訊息的關鍵字。"
    },
    "S04-04": {
      "label": "回覆與 @",
      "description": "選擇誰可以透過回覆與 @提及通知或聯絡您。"
    },
    "S04-05": {
      "label": "讚",
      "description": "選擇誰的讚會在您的影片與留言上觸發通知。"
    },
    "S04-06": {
      "label": "新追蹤者",
      "description": "新追蹤者的最新通知、永不或提醒我摘要。"
    },
    "S04-07": {
      "label": "收合提及使用者的訊息",
      "description": "將多重提及的討論串訊息收合為精簡的可展開預覽。"
    },
    "S04-08": {
      "label": "封鎖清單管理",
      "description": "查看並解除封鎖已封鎖的使用者；直接與隱私權封鎖使用者同步。"
    },
    "S04-09": {
      "label": "反騷擾通知",
      "description": "分別限制誰可以發布留言、意見或傳送私訊。"
    },
    "S05-01": {
      "label": "清除儲存空間",
      "description": "回收快取縮圖與暫存資料，不刪除下載內容或帳號。"
    },
    "S05-02": {
      "label": "圖片浮水印設定",
      "description": "為匯出／分享的圖片選擇停用、圖片中央或右下角。"
    },
    "S05-03": {
      "label": "僅在無線網絡下自動準備安裝套件",
      "description": "僅在連接至非計量無線網絡時預先準備應用程式殼層更新。"
    },
    "S05-04": {
      "label": "剪貼簿自動跳轉",
      "description": "當您貼上／聚焦含有庫羅影片連結時提供明確的橫幅提示。"
    },
    "S05-05": {
      "label": "螢幕截圖快速分享",
      "description": "播放器畫面擷取後顯示快速分享按鈕（遵守保險庫／無痕規則）。"
    },
    "S05-06": {
      "label": "計時器",
      "description": "在停用、15、30、60、120分鐘或自訂時長後自動暫停播放。"
    },
    "S06-01": {
      "label": "行動網路影片畫質",
      "description": "在行動數據上選擇自動（建議）、較高畫質或節省數據。"
    },
    "S06-02": {
      "label": "無線網絡影片畫質",
      "description": "子選單單選：自動（建議）、較高畫質或節省數據。"
    },
    "S06-03": {
      "label": "音訊品質",
      "description": "選擇較高音訊品質或一般音訊串流偏好。"
    },
    "S07-01": {
      "label": "自動播放下一部影片",
      "description": "播放結束時自動播放下一部影片或劇集。"
    },
    "S07-02": {
      "label": "點按兩下快轉",
      "description": "快轉間隔5至60秒（間隔5秒），用於點按兩下與方向鍵。"
    },
    "S07-03": {
      "label": "縮放以填滿螢幕",
      "description": "預設影片長寬比模式會填滿檢視區，不顯示黑色信箱橫條。"
    },
    "S07-04": {
      "label": "子母畫面",
      "description": "在瀏覽器／裝置支援時允許浮動子母畫面播放。"
    },
    "S08-01": {
      "label": "節省數據模式",
      "description": "主開關，對串流與下載套用注重數據用量的上限。"
    },
    "S08-02": {
      "label": "降低智慧下載畫質",
      "description": "將建議的背景智慧下載上限設為360p。"
    },
    "S08-03": {
      "label": "降低下載畫質",
      "description": "自動將離線下載上限設為480p 或更低。"
    },
    "S08-04": {
      "label": "僅透過無線網絡或非計量數據下載",
      "description": "除非明確覆寫，否則在計量行動網路上暫停下載。"
    },
    "S08-05": {
      "label": "僅透過無線網絡上傳",
      "description": "在行動網路上將創作者影片上傳排入佇列，直到有無線網絡可用。"
    },
    "S08-06": {
      "label": "若動態僅在無線網絡下才靜音播放",
      "description": "停用行動數據動畫懸停／內嵌預覽；僅在無線網絡下載入。"
    },
    "S08-07": {
      "label": "為每部影片選擇畫質",
      "description": "在行動網路播放時提示選擇畫質，而非使用預設自動畫質。"
    },
    "S08-08": {
      "label": "行動數據用量提醒",
      "description": "在高位元率串流使用大量行動數據時通知。"
    },
    "S08-09": {
      "label": "降低影片畫質",
      "description": "動態限制播放位元率／解析度以節省頻寬。"
    },
    "S09-01": {
      "label": "下載畫質",
      "description": "預設離線解析度：144p、240p、360p、480p、720p、1080p 或1440p。"
    },
    "S09-02": {
      "label": "僅透過無線網絡下載",
      "description": "開始新的影片下載前需要無線網絡連線。"
    },
    "S09-03": {
      "label": "推薦下載",
      "description": "允許庫羅影片在無線網絡下建議或排入智慧離線精選。"
    },
    "S09-04": {
      "label": "使用 SD 卡",
      "description": "在安卓上可用時，將離線影片儲存至可移除 SD 儲存空間。"
    },
    "S09-05": {
      "label": "刪除所有下載",
      "description": "移除所有離線影片，並顯示確認提示，包含數量與釋放的大小。"
    },
    "S09-06": {
      "label": "可用儲存空間",
      "description": "使用實際儲存配額顯示內部儲存空間（及 SD 卡若有）的視覺化長條。"
    },
    "S10-01": {
      "label": "留待審查",
      "description": "自動保留已標記或可能不當的即時聊天訊息。"
    },
    "S10-02": {
      "label": "頂級粉絲（排行榜）",
      "description": "在直播與頻道首播期間顯示頂級粉絲排行榜。"
    },
    "S10-03": {
      "label": "觀看時數經驗值",
      "description": "賺取並授予即時觀看時數經驗值，以獲得季節徽章。"
    },
    "S10-04": {
      "label": "超級留言與貼圖慶祝",
      "description": "在即時聊天中顯示虛擬超級留言貼圖的慶祝動畫。"
    },
    "S11-01": {
      "label": "無障礙播放器",
      "description": "讓播放器控制項顯示更久，並提供清晰可聚焦的跳過／字幕控制項。"
    },
    "S12-01": {
      "label": "說明",
      "description": "開啟說明中心常見問題，附即時搜尋與主題指南。"
    },
    "S12-02": {
      "label": "庫羅影片隱私權政策",
      "description": "閱讀庫羅影片如何保護您的帳號、本機資料與隱私控制。",
      "submenuGroupLabel": "資訊中心"
    },
    "S12-03": {
      "label": "庫羅影片服務條款",
      "description": "查看使用規則、創作者所有權與虛擬金幣準則。",
      "submenuGroupLabel": "資訊中心"
    },
    "S12-04": {
      "label": "傳送意見回饋",
      "description": "直接將錯誤回報或建議傳送至資料庫，供管理員審查。",
      "submenuGroupLabel": "資訊中心"
    },
    "S12-05": {
      "label": "關在庫羅影片",
      "description": "應用程式版本、組建雜湊、開放原始碼授權、漸進式網頁應用程式安裝與社群準則。",
      "submenuGroupLabel": "資訊中心"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "帳號",
      "description": "子個人檔案、已連結身分與刪除狀態"
    },
    "adv-appearance": {
      "title": "外觀",
      "description": "深色、淺色、AMOLED、高對比、主題工作室與動態效果"
    },
    "adv-language-region": {
      "title": "語言",
      "description": "應用程式語言與人工智能貼文翻譯"
    },
    "adv-player": {
      "title": "播放器",
      "description": "速度、循環、可重新對應的鍵盤快速鍵與手勢"
    },
    "adv-audio": {
      "title": "音訊",
      "description": "音效、等化器預設、音量正規化與音軌"
    },
    "adv-subtitles": {
      "title": "字幕",
      "description": "字幕大小、背景不透明度、雙語、聽障字幕、口述影像與手語"
    },
    "adv-danmaku": {
      "title": "彈幕",
      "description": "彈幕密度、不透明度、速度與劇透防護連結"
    },
    "adv-background-playback": {
      "title": "背景播放",
      "description": "僅音訊模式與背景播放控制"
    },
    "adv-data-storage": {
      "title": "資料與儲存空間",
      "description": "紀錄自動刪除、快取清除、效能層級、匯出／匯入"
    },
    "adv-notifications": {
      "title": "通知",
      "description": "安靜時段、時區、頻率上限與智慧摘要"
    },
    "adv-privacy": {
      "title": "隱私權",
      "description": "無痕、私人保險庫、追蹤內容、讚與封鎖清單"
    },
    "adv-security": {
      "title": "安全性",
      "description": "密碼、雙重驗證/一次性密碼、通行金鑰、應用程式鎖定個人識別碼、進行中的工作階段與稽核紀錄"
    },
    "adv-parental-controls": {
      "title": "家長控制",
      "description": "兒童模式、每週兒童報告與短片／時間個人識別碼鎖定"
    },
    "adv-about": {
      "title": "關於",
      "description": "條款、隱私權政策、社群準則、意見回饋、授權"
    }
  },
  "validation": {
    "nicknameLength": "暱稱必須為2至24個字元",
    "nicknameProhibited": "暱稱包含保留或禁止的字詞",
    "payloadObject": "設定承載必須為物件",
    "invalidGender": "無效的性別選擇",
    "futureDob": "出生日期不可為未來日期",
    "signatureMax": "個人簽名長度上限為120個字元",
    "invalidCertification": "無效的認證狀態",
    "breakIntervalRange": "休息間隔必須介於5至240分鐘之間",
    "shortsLimitRange": "短片上限必須介於5至360分鐘之間",
    "invalidRepliesAudience": "無效的回覆與 @ 對象選項",
    "invalidLikesAudience": "無效的讚對象選項",
    "invalidFollowersOption": "無效的新追蹤者選項",
    "invalidFieldAudience": "無效的 {field} 對象值",
    "invalidBlocklistArray": "無效的封鎖關鍵字陣列",
    "invalidWatermark": "無效的浮水印位置",
    "invalidDefaultImageQuality": "無效的預設圖片畫質",
    "invalidTimerOption": "無效的計時器選項",
    "customTimerRange": "自訂計時器分鐘數必須介於1至600之間",
    "invalidSleepReminder": "無效的睡眠提醒選項",
    "invalidMobileQuality": "無效的行動網路畫質",
    "invalidWifiQuality": "無效的無線網絡畫質",
    "invalidAudioQuality": "無效的音訊品質",
    "doubleTapRange": "點按兩下快轉必須為5至60秒（間隔5）",
    "invalidSingleColAutoplay": "無效的單欄自動播放選項",
    "invalidHomepageAutoplay": "無效的首頁自動播放選項",
    "invalidPipSize": "無效的子母畫面尺寸選項",
    "invalidAudioDynamic": "無效的音訊動態模式",
    "invalidColorFilter": "無效的色彩濾鏡模式",
    "invalidDownloadRes": "無效的下載解析度",
    "invalidHideControlsDelay": "無效的隱藏播放器控制項延遲",
    "invalidThemeMode": "無效的主題模式",
    "invalidMotionMode": "無效的動態模式",
    "invalidLanguage": "無效的語言選擇",
    "invalidAiTranslation": "無效的人工智能翻譯設定",
    "fontScaleRange": "字體縮放比例必須介於85% 至200% 之間",
    "unknownGroup": "未知的設定群組：{groupId}"
  }
};

export const zhHantHelpTopics: Record<string, ZhHantHelpTopicSeed> = {
  "art-account-1": {
    "title": "如何註冊新帳號並在庫羅影片完成驗證",
    "summary": "庫羅影片為新觀眾提供靈活的入門方式。您可以使用已驗證的谷歌登入註冊官方帳號，或透過訪客模式立即瀏覽內容，無需預先註冊。",
    "prerequisites": "已啟用的網路連線；如需在裝置之間同步資料，則需要已啟用的谷歌帳號。",
    "notes": "訪客模式使用者的所有資料均儲存在您的裝置上。您可以隨時在帳號設定中連結官方谷歌帳號，而不會遺失本機觀看紀錄。",
    "steps": [
      {
        "title": "開啟使用者導覽選單",
        "description": "在庫羅影片首頁頁面, 點選使用者個人檔案圖示在右上方角落或滑動從左側邊緣到開啟導覽側邊欄.",
        "keywords": [
          "使用者個人檔案",
          "側邊欄選單",
          "庫羅影片"
        ]
      },
      {
        "title": "選擇您的",
        "description": "點選「使用谷歌登入」，透過谷歌憑證管理員自動同步；或點選「以訪客身分瀏覽」，即可立即開始觀看影片，無需憑證。",
        "keywords": [
          "使用谷歌登入",
          "憑證管理員",
          "訪客模式"
        ]
      },
      {
        "title": "確認同意與帳號授權",
        "description": "追蹤一鍵登入授權提示. 一次驗證完成, 您的個人檔案變成已啟用使用存取紀錄與播放清單.",
        "keywords": [
          "一鍵登入",
          "帳號授權",
          "使用者個人檔案"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "顯示名稱、使用者帳號與頻道頭像相片指南",
    "summary": "每個創作者與動畫於庫羅影片可以自訂他們的頻道到建立與在社群.",
    "prerequisites": "已登入的使用者帳號，並準備一張1:1的JPG、PNG或WebP頭像圖片。",
    "notes": "頻道帳號改變是受限到兩次每個14天到保留您的頻道連結一致.",
    "steps": [
      {
        "title": "開啟您的頻道頁面",
        "description": "點選個人檔案分頁在底部導覽列, 然後選擇您的頻道.",
        "keywords": [
          "個人檔案",
          "您的頻道",
          "身分"
        ]
      },
      {
        "title": "開啟身分編輯形成",
        "description": "點選編輯個人檔案下方您的頻道名稱卡片到開啟個人檔案編輯.",
        "keywords": [
          "編輯個人檔案",
          "形成"
        ]
      },
      {
        "title": "更新詳細資訊與上傳新頭像",
        "description": "輸入新的顯示名稱與獨特的頻道帳號（@用戶名稱格式）。點選個人檔案圖片上的相機圖示，從裝置中選擇新的頭像。",
        "keywords": [
          "顯示名稱",
          "頻道帳號",
          "頭像"
        ]
      },
      {
        "title": "儲存您的變更",
        "description": "查看您的簡介文字與已選相片, 然後點選儲存變更. 更新套用立即跨越庫羅影片.",
        "keywords": [
          "儲存變更",
          "庫羅影片網路"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "密碼復原流程與處理已鎖定帳號",
    "summary": "如果您忘記您的密碼或您的帳號是已鎖定以安全, 庫羅影片提供已加密復原.",
    "prerequisites": "存取收件匣的電子郵件地址已註冊於您的庫羅影片帳號.",
    "notes": "如果復原電子郵件是不在您的主要收件匣, 檢查您的垃圾訊息或促銷.",
    "steps": [
      {
        "title": "開啟帳號復原",
        "description": "於登入對話框, 點選忘記密碼? 連結下方輸入.",
        "keywords": [
          "忘記密碼?",
          "帳號復原"
        ]
      },
      {
        "title": "傳送重設連結請求",
        "description": "輸入您的已註冊電子郵件地址與點選傳送復原連結.",
        "keywords": [
          "已註冊電子郵件",
          "傳送復原連結"
        ]
      },
      {
        "title": "驗證使用安全性連結",
        "description": "開啟您的電子郵件應用程式, 找到官方訊息從庫羅團隊安全性, 與點選驗證連結在內它的15-分鐘視窗.",
        "keywords": [
          "庫羅團隊安全性",
          "驗證連結",
          "15-分鐘"
        ]
      },
      {
        "title": "建立強烈新密碼",
        "description": "選擇新密碼使用於最少8,, 與特別.",
        "keywords": [
          "強烈密碼",
          "8",
          "特別"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "管理帳號與切換創作者頻道",
    "summary": "使用者多個動畫頻道 (例如作為音樂與頻道) 可以切換無縫無需登入外出與返回在.",
    "notes": "通知是以每頻道個人檔案.",
    "steps": [
      {
        "title": "開啟帳號",
        "description": "開啟導覽側邊欄, 然後點選小下一個到您的主要個人檔案名稱.",
        "keywords": [
          "側邊欄",
          "帳號",
          "個人檔案"
        ]
      },
      {
        "title": "選擇帳號或新增新一個",
        "description": "點選另一個已儲存頻道個人檔案從清單, 或點選新增帳號到連結帳號.",
        "keywords": [
          "新增帳號",
          "頻道清單"
        ]
      },
      {
        "title": "確認工作階段切換",
        "description": "庫羅影片立即裝載, 紀錄, 與的所選頻道.",
        "keywords": [
          "工作階段切換",
          "權限"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "如何驗證新電子郵件地址之後",
    "summary": "驗證您的電子郵件讓您您的帳號, 接收安全性提醒, 與解鎖完整上傳與留言於庫羅影片.",
    "notes": "驗證連結保留有效以24小時與可以是從帳號設定.",
    "steps": [
      {
        "title": "檢查您的已註冊電子郵件",
        "description": "開啟收件匣的您的已註冊電子郵件與查看以官方庫羅影片電子郵件訊息.",
        "keywords": [
          "電子郵件驗證",
          ""
        ]
      },
      {
        "title": "點選確認或輸入代碼",
        "description": "點選驗證現在內部電子郵件或輸入6位數字代碼在應用程式驗證對話框.",
        "keywords": [
          "代碼",
          "驗證現在"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "選擇獨特 @用戶名稱帳號與自訂頻道連結的規則",
    "summary": "頻道帳號讓觀眾可直接以 @ 前綴找到您的頻道，並提供簡潔的自訂短網址。",
    "notes": "先前處理是之後14-天.",
    "steps": [
      {
        "title": "開啟帳號設定在編輯個人檔案",
        "description": "前往個人檔案 > 編輯個人檔案與找頻道帳號.",
        "keywords": [
          "頻道帳號",
          "短連結"
        ]
      },
      {
        "title": "使用",
        "description": "使用3到30使用,,,, 或無需.",
        "keywords": [
          "允許",
          "獨特使用者名稱"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "上傳與自訂您的創作者頻道頁首橫幅",
    "summary": "頻道橫幅提供寬視覺於頂部的您的頻道頁面跨越與.",
    "prerequisites": "圖片於最少20481152使用重要文字在安全區域.",
    "steps": [
      {
        "title": "開啟管理頻道",
        "description": "前往您的頻道與點選編輯個人檔案或圖示於橫幅區域.",
        "keywords": [
          "頻道橫幅",
          "編輯個人檔案"
        ]
      },
      {
        "title": "選擇與裁切橫幅圖片",
        "description": "選擇圖片從您的相簿, 調整因此適合手機, 與點選儲存.",
        "keywords": [
          "裁切橫幅",
          "安全"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "新增簡介, 發布, 與媒體連結",
    "summary": "外出關於新觀眾理解您的動畫內容與尋找您的官方社群連結.",
    "steps": [
      {
        "title": "開啟關於在編輯個人檔案",
        "description": "前往個人檔案 > 編輯個人檔案與捲動到頻道說明.",
        "keywords": [
          "頻道簡介",
          "關於頻道"
        ]
      },
      {
        "title": "新增官方連結與儲存",
        "description": "撰寫頻道摘要，並新增最多5個已驗證的外部連結，例如X平台、Discord或您的創作者網站。",
        "keywords": [
          "連結",
          "發布排程"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "與以頻道驗證徽章",
    "summary": "已驗證的官方,,, 或熱門創作者於庫羅影片.",
    "prerequisites": "至少10,000已啟用訂閱者, 完整個人檔案, 與一致原創上傳.",
    "steps": [
      {
        "title": "檢查在創作者工作室",
        "description": "開啟個人檔案 > 創作者工作室 > 驗證狀態到檢查自動.",
        "keywords": [
          "驗證徽章",
          "驗證狀態"
        ]
      },
      {
        "title": "提交查看形成",
        "description": "附加或官方連結, 與等待5–7天以庫羅團隊查看.",
        "keywords": [
          "查看",
          "庫羅團隊"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "功能之間訪客模式與已註冊帳號",
    "summary": "理解之間作為訪客與登入使用官方帳號因此您可以選擇什麼適合您的需要.",
    "steps": [
      {
        "title": "檢查訪客模式",
        "description": "在訪客模式, 您可以觀看60幀/秒影片, 搜尋內容, 與保留本機紀錄於一個裝置.",
        "keywords": [
          "訪客模式",
          "本機紀錄"
        ]
      },
      {
        "title": "解鎖完整由登入",
        "description": "登入到頻道, 彈幕, 使用庫羅金幣, 與同步播放清單到.",
        "keywords": [
          "官方帳號",
          "同步"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "訪客模式紀錄與已儲存到新帳號",
    "summary": "當您升級從訪客模式到官方帳號, 您的最近本機觀看紀錄與已儲存合併順利.",
    "steps": [
      {
        "title": "登入從已啟用訪客工作階段",
        "description": "開啟側邊欄或個人檔案當在訪客工作階段, 然後點選登入或註冊.",
        "keywords": [
          "資料",
          "訪客工作階段"
        ]
      },
      {
        "title": "本機資料",
        "description": "當, 選擇合併本機紀錄到觀看更晚與裝置紀錄到您的帳號.",
        "keywords": [
          "合併紀錄",
          "觀看更晚"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "切換應用程式介面語言之間印尼語與英語",
    "summary": "庫羅影片支援即時語言跨越介面無需應用程式.",
    "steps": [
      {
        "title": "開啟顯示設定",
        "description": "開啟設定從側邊欄或個人檔案選單, 然後選擇顯示 & 應用程式.",
        "keywords": [
          "語言設定",
          "顯示 & 應用程式"
        ]
      },
      {
        "title": "選擇您的語言",
        "description": "在語言選擇器中選擇英語或Bahasa Indonesia。所有導覽標籤與選單會立即更新。",
        "keywords": [
          "Bahasa Indonesia",
          "英語"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "如何請求帳號刪除與14-天",
    "summary": "使用者可以刪除他們的帳號與資料使用14-天保護反對.",
    "notes": "期間14-天, 您可以取消隨時由登入返回在.",
    "steps": [
      {
        "title": "存取刪除在設定",
        "description": "前往設定 > 帳號 & 安全性與捲動到專區於底部.",
        "keywords": [
          "刪除帳號",
          "專區"
        ]
      },
      {
        "title": "確認刪除排程",
        "description": "點選請求帳號刪除與完整驗證. 帳號進入14-天握住之前.",
        "keywords": [
          "14-天",
          "刪除"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "帳號刪除請求之前",
    "summary": "如果您變更您的之後帳號, 您可以還原您的帳號在一個點選.",
    "steps": [
      {
        "title": "登入返回到排程帳號",
        "description": "登入使用您的電子郵件與密碼之前排程.",
        "keywords": [
          "取消帳號刪除",
          ""
        ]
      },
      {
        "title": "點選取消刪除",
        "description": "開啟設定 > 帳號 & 安全性與點選取消帳號刪除到還原完整.",
        "keywords": [
          "帳號復原",
          ""
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "下載複製的您的資料與封存",
    "summary": "資料匯出可讓您以JSON或CSV格式備份觀看紀錄、留言與影片詮釋資料。",
    "steps": [
      {
        "title": "開啟隱私權 & 資料設定",
        "description": "前往設定 > 隱私權 & 資料與選擇匯出我的資料.",
        "keywords": [
          "匯出資料",
          "封存"
        ]
      },
      {
        "title": "選擇與下載檔案",
        "description": "檢查資料到包含與點選建立封存. 下載連結是到您的已驗證電子郵件.",
        "keywords": [
          "JSON",
          "CSV",
          "下載封存"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "與變更電子郵件地址於庫羅影片",
    "summary": "您的主要電子郵件安全性提醒與通知保留如果您的舊收件匣是.",
    "steps": [
      {
        "title": "前往帳號 & 安全性設定",
        "description": "開啟設定與選擇已註冊電子郵件於頂部的帳號 & 安全性分頁.",
        "keywords": [
          "變更電子郵件",
          "電子郵件"
        ]
      },
      {
        "title": "驗證的舊與新",
        "description": "確認透過一次性密碼到您的舊電子郵件, 然後點選連結在您的新收件匣.",
        "keywords": [
          "驗證新電子郵件",
          "一次性密碼"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "管理個人檔案線上狀態與社群",
    "summary": "您可以控制線上圓點於您的頭像是可見到創作者與朋友.",
    "steps": [
      {
        "title": "開啟個人檔案隱私權設定",
        "description": "前往個人檔案 > 設定 > 隱私權 & 資料.",
        "keywords": [
          "線上狀態",
          "個人檔案隱私權"
        ]
      },
      {
        "title": "切換於或關閉",
        "description": "切換顯示線上狀態於或關閉基於於您的隱私權.",
        "keywords": [
          "",
          "隱私權"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "個人檔案與偏好設定跨越手機與平板",
    "summary": "播放清單, 播放, 與顯示自動同步當您登入於另一個裝置.",
    "steps": [
      {
        "title": "使用相同谷歌或電子郵件帳號",
        "description": "確認兩部裝置均已登入同一個庫羅影片帳號。",
        "keywords": [
          "同步",
          ""
        ]
      },
      {
        "title": "拉動下到重新整理資料",
        "description": "拉動下到重新整理於個人檔案或首頁到立即裝載您的最新觀看.",
        "keywords": [
          "拉動到重新整理",
          "觀看"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "變更您的帳號密碼在安全性設定",
    "summary": "您的密碼保護創作者反對於.",
    "steps": [
      {
        "title": "開啟變更密碼形成",
        "description": "前往設定 > 帳號 & 安全性與尋找變更密碼面板.",
        "keywords": [
          "變更密碼",
          "帳號安全性"
        ]
      },
      {
        "title": "輸入目前與新",
        "description": "輸入您的目前密碼, 輸入新密碼的至少8與確認它, 然後點選儲存.",
        "keywords": [
          "目前密碼",
          "新密碼"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "設定公開個人檔案卡片於您的頻道頁面",
    "summary": "您的公開個人檔案卡片顯示計數, 總計影片, 與短摘要可見到.",
    "steps": [
      {
        "title": "預覽您的公開頻道",
        "description": "開啟個人檔案與點選查看頻道到檢查如何看見您的頻道.",
        "keywords": [
          "查看頻道",
          "個人檔案卡片"
        ]
      },
      {
        "title": "調整版面與可見度",
        "description": "使用隱私權到決定您的清單與已按讚影片於公開.",
        "keywords": [
          "公開",
          "可見度"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "新增備份手機號碼以復原",
    "summary": "已啟用手機手機號碼作為快速如果您輸掉存取您的主要電子郵件收件匣.",
    "steps": [
      {
        "title": "開啟帳號安全性設定",
        "description": "前往設定 > 帳號 & 安全性與選擇復原手機.",
        "keywords": [
          "手機號碼",
          "復原"
        ]
      },
      {
        "title": "驗證6位數字簡訊代碼",
        "description": "請輸入附有國家代碼的手機號碼（例如+62），並提交6位數簡訊驗證碼。",
        "keywords": [
          "簡訊代碼",
          "國家代碼"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "處理帳號停權",
    "summary": "理解停權與如何提交官方申訴如果是.",
    "steps": [
      {
        "title": "注意到",
        "description": "查看詳細資訊到您的已註冊電子郵件或在登入橫幅.",
        "keywords": [
          "帳號已停權",
          "政策違規"
        ]
      },
      {
        "title": "提交申訴透過支援形成",
        "description": "點選提交申訴與因此可以查看您的帳號狀態.",
        "keywords": [
          "提交申訴",
          ""
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "設定時間專區偏好設定與首播日期",
    "summary": "時間設定動畫首播與新劇集排程您的本機時間.",
    "steps": [
      {
        "title": "開啟顯示 & 應用程式設定",
        "description": "前往設定 > 顯示 & 應用程式與找到時間專區.",
        "keywords": [
          "時間專區",
          "本機時間"
        ]
      },
      {
        "title": "啟用自動裝置",
        "description": "選擇「跟隨系統時區」，或手動選取時區，例如亞洲/雅加達 (GMT+7)。",
        "keywords": [
          "GMT+7",
          "首播排程"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "管理, 虛擬主播, 與音樂帳號",
    "summary": "允許多個到操作官方頻道無需分享主要擁有者密碼.",
    "steps": [
      {
        "title": "轉換到頻道在工作室",
        "description": "開啟創作者工作室 > 頻道設定 > 團隊權限.",
        "keywords": [
          "帳號",
          "虛擬主播"
        ]
      },
      {
        "title": "受信任或",
        "description": "輸入團隊與他們作為管理員, 編輯, 或數據分析.",
        "keywords": [
          "團隊角色",
          "頻道編輯"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "谷歌一個-點選登入於安卓",
    "summary": "如果谷歌登入提示失敗到或裝載您的帳號, 追蹤這些憑證管理員.",
    "steps": [
      {
        "title": "確保谷歌播放是已安裝與已啟用",
        "description": "檢查以谷歌播放更新於您的安卓裝置與驗證於最少一個谷歌帳號是已登入.",
        "keywords": [
          "谷歌播放",
          "一個-點選"
        ]
      },
      {
        "title": "使用電子郵件登入",
        "description": "如果於裝置, 使用登入使用電子郵件 & 密碼於螢幕.",
        "keywords": [
          "",
          "電子郵件密碼"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "登入登出安全地於已分享裝置",
    "summary": "總是登入外出之後使用手機或平板因此您的觀看紀錄與庫羅金幣餘額保留已保護.",
    "steps": [
      {
        "title": "開啟帳號選單在右上方角落",
        "description": "點選您的個人檔案頭像在或開啟個人檔案分頁在底部導覽列.",
        "keywords": [
          "登入登出",
          "已分享裝置"
        ]
      },
      {
        "title": "選擇登入登出與清晰工作階段快取",
        "description": "點選登入登出. 應用程式清除您的已啟用工作階段與安全地返回到訪客模式.",
        "keywords": [
          "登入登出",
          "工作階段"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "指南到觀看60幀/秒高清動畫與解析度設定",
    "summary": "庫羅影片是播放動畫與操作於60幀/秒高影格, 戰鬥與視覺影響比標準.",
    "prerequisites": "最小網路連線速度的10 兆比特每秒以1080 60幀/秒與25 兆比特每秒以4 超高畫質.",
    "notes": "如果您的網路速度, 庫羅影片串流到保留播放平滑.",
    "steps": [
      {
        "title": "開啟影片播放器設定",
        "description": "當影片是播放, 點選螢幕到顯示播放器控制, 然後點選設定 (設定) 圖示在右上方角落.",
        "keywords": [
          "播放器控制",
          "設定圖示",
          "設定"
        ]
      },
      {
        "title": "選擇影片畫質選單",
        "description": "在上選單, 選擇影片畫質. 您將看見清單的可用使用60幀/秒.",
        "keywords": [
          "影片畫質",
          "60幀/秒解析度",
          "108060"
        ]
      },
      {
        "title": "解析度",
        "description": "選擇1080 60幀/秒或4 60幀/秒. 播放器無縫無需音訊播放.",
        "keywords": [
          "1080 60幀/秒",
          "4 60幀/秒",
          ""
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "如何使用子母畫面 (子母畫面) 與迷您播放器",
    "summary": "子母畫面 (子母畫面) 讓您觀看動畫劇集在迷您視窗當使用其他或庫羅影片.",
    "prerequisites": "子母畫面 (子母畫面) 權限是已啟用在您的安卓裝置系統設定.",
    "notes": "要關閉子母畫面視窗，只需將其拖曳到螢幕底部的關閉X上。",
    "steps": [
      {
        "title": "播放影片在標準或全螢幕查看",
        "description": "開始播放您的所選動畫影片, 然後點選螢幕到顯示播放器控制列.",
        "keywords": [
          "控制列",
          "動畫影片"
        ]
      },
      {
        "title": "點選子母畫面圖示",
        "description": "點選子母畫面 () 按鈕在底部播放器控制, 或按下您的安卓首頁按鈕/ 當播放是已啟用.",
        "keywords": [
          "子母畫面圖示",
          "螢幕",
          "首頁按鈕"
        ]
      },
      {
        "title": "移動與調整大小迷您視窗",
        "description": "拖曳視窗到任何角落的您的螢幕或它使用兩個- 到-.",
        "keywords": [
          "視窗",
          "到-"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "模式與螢幕自動- 設定",
    "summary": "模式提供觀看影格由播放器跨越無需隱藏留言或.",
    "notes": "您可以鎖定螢幕到使用鎖定切換在快速播放器選單.",
    "steps": [
      {
        "title": "開啟影片顯示控制",
        "description": "點選播放影片螢幕與找到模式圖示於右側側的控制列.",
        "keywords": [
          "模式",
          "影片控制"
        ]
      },
      {
        "title": "切換全螢幕",
        "description": "點選全螢幕按鈕或您的手機到如果系統自動旋轉是已啟用.",
        "keywords": [
          "全螢幕",
          "自動-旋轉",
          ""
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "設定字幕, 同步, 與文字",
    "summary": "庫羅影片支援官方與社群字幕使用, 以螢幕.",
    "notes": "如果字幕後面字元由少數, 使用字幕同步在進階選單.",
    "steps": [
      {
        "title": "轉動於關閉字幕",
        "description": "點選 CC 圖示於播放器列到啟用字幕立即.",
        "keywords": [
          "CC 圖示",
          "關閉字幕",
          "字幕"
        ]
      },
      {
        "title": "選擇可用語言",
        "description": "從字幕語言清單中選擇您偏好的語言，例如Bahasa Indonesia或英語。",
        "keywords": [
          "印尼語",
          "英語",
          "官方字幕"
        ]
      },
      {
        "title": "調整文字大小與背景對比度",
        "description": "前往播放器設定 > 字幕樣式到調整字體大小 (小,, 大) 與放下- 對比.",
        "keywords": [
          "字幕樣式",
          "字體大小",
          "放下"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "選擇雙音軌（原創聲優對比印尼語配音）",
    "summary": "庫羅影片上部分動畫作品提供多音軌，可讓您在原創日語配音與官方印尼語配音之間切換。",
    "notes": "音訊於條款的每動畫於.",
    "steps": [
      {
        "title": "開啟音訊音軌選單",
        "description": "點選設定圖示於播放器控制與選擇音訊音軌.",
        "keywords": [
          "設定圖示",
          "音訊音軌"
        ]
      },
      {
        "title": "選擇字元語音語言",
        "description": "選擇日語（原創）或印尼語（配音）。音訊會即時切換，無需從頭重新播放。",
        "keywords": [
          "日語音訊",
          "",
          "原創聲優"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "儲存資料與網路",
    "summary": "到手機資料當或於, 庫羅影片提供資料節省模式模式.",
    "notes": "一次您的裝置到, 影片畫質自動返回到您的最高.",
    "steps": [
      {
        "title": "開啟應用程式設定",
        "description": "開啟設定從導覽側邊欄或您的個人檔案圖示.",
        "keywords": [
          "設定",
          "資料節省模式"
        ]
      },
      {
        "title": "啟用資料節省模式模式",
        "description": "轉動於資料節省模式切換. 此自動串流解析度於480每當網路是.",
        "keywords": [
          "資料節省模式",
          "480 帽子",
          "網路"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "如何下載影片與觀看離線",
    "summary": "您可以儲存動畫影片到本機應用程式儲存空間到觀看隨時於或在無需手機.",
    "prerequisites": "至少500 MB 的免費儲存空間太空於您的裝置.",
    "notes": "已下載影片是與已儲存安全地內部庫羅影片' 應用程式.",
    "steps": [
      {
        "title": "選擇影片到下載",
        "description": "開啟觀看頁面的動畫影片您想要到儲存.",
        "keywords": [
          "本機儲存空間",
          "下載影片"
        ]
      },
      {
        "title": "點選下載按鈕",
        "description": "在操作列下方影片標題, 點選下載 (離線). 選擇您的下載畫質 (標準480或高清 720).",
        "keywords": [
          "下載",
          "離線儲存",
          "下載畫質"
        ]
      },
      {
        "title": "存取已儲存影片在離線媒體庫",
        "description": "一次已儲存, 影片可以是隨時從離線下載在個人檔案分頁使用手機資料必要.",
        "keywords": [
          "離線下載",
          "資料"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "變更影片播放速度從0.25到2.0",
    "summary": "調整播放速度到打破下在或速度透過劇集.",
    "steps": [
      {
        "title": "開啟播放速度選單",
        "description": "點選設定圖示在播放器與選擇播放速度.",
        "keywords": [
          "播放速度",
          ""
        ]
      },
      {
        "title": "選擇速度",
        "description": "選擇0.25, 0.5, 1.0 (正常), 1.25, 1.5, 或2.0. 音訊是自動因此.",
        "keywords": [
          "2.0",
          ""
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "使用點選到快速- 與",
    "summary": "跳過場景或金鑰立即無需手動列.",
    "steps": [
      {
        "title": "點選右側或左側側",
        "description": "右側側的播放器到跳過向前10秒, 或左側側到10秒.",
        "keywords": [
          "點選",
          "10"
        ]
      },
      {
        "title": "自訂步驟時長",
        "description": "您可以自訂跳躍 (5, 10, 15, 或30秒) 內部播放器設定.",
        "keywords": [
          "",
          "播放器"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "使用滑動手勢調整螢幕亮度與音量",
    "summary": "在全螢幕模式, 垂直於任一側調整亮度與音訊音量無需開啟系統.",
    "steps": [
      {
        "title": "滑動左側側以亮度",
        "description": "在全螢幕模式, 滑動上或下於左側的螢幕到調整顯示亮度.",
        "keywords": [
          "螢幕亮度",
          "滑動"
        ]
      },
      {
        "title": "滑動右側側以媒體音量",
        "description": "滑動上或下於右側的螢幕到抬起或更低安卓音量.",
        "keywords": [
          "媒體音量",
          "音訊同步"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "啟用跳過開場與跳過",
    "summary": "期間, 自動跳過開場按鈕跳躍您直到.",
    "steps": [
      {
        "title": "啟用開場在播放器設定",
        "description": "前往設定 > 播放與啟用顯示跳過開場 &.",
        "keywords": [
          "跳過開場",
          "",
          "觀看"
        ]
      },
      {
        "title": "點選跳過當主題",
        "description": "跳過開場按鈕以8秒於的開啟.",
        "keywords": [
          "跳過按鈕",
          ""
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "影片與",
    "summary": "形成影片例如作為動畫或原聲音樂功能章節因此您可以跳躍直到特定.",
    "steps": [
      {
        "title": "查看於列",
        "description": "注意到沿著列下方播放器之間.",
        "keywords": [
          "影片",
          ""
        ]
      },
      {
        "title": "開啟完整清單",
        "description": "點選章節下一個到到查看完整章節清單使用預覽.",
        "keywords": [
          "清單",
          ""
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "啟用自動循環模式以音樂影片",
    "summary": "到您的喜愛動畫開啟, 原聲音樂, 或於由啟用循環模式.",
    "steps": [
      {
        "title": "開啟播放器",
        "description": "點選設定圖示當播放音樂影片或任何剪輯.",
        "keywords": [
          "循環影片",
          "播放"
        ]
      },
      {
        "title": "轉動於循環切換",
        "description": "轉動於循環. 影片將無縫重新啟動從0:00作為作為它完成.",
        "keywords": [
          "動畫音樂",
          ""
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "設定接下來-劇集自動播放",
    "summary": "自動播放自動與遊玩下一個劇集或相關影片之後5-秒倒數於結束.",
    "steps": [
      {
        "title": "自動播放切換上方播放器",
        "description": "在頂部播放器或上方上下一個清單, 找到自動播放切換切換.",
        "keywords": [
          "自動播放",
          "下一個劇集"
        ]
      },
      {
        "title": "切換於或關閉作為",
        "description": "切換它於以播放, 或轉動它關閉如果您想要播放到停止之後影片.",
        "keywords": [
          "自動播放切換",
          "自動停止"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "使用螢幕鎖定到",
    "summary": "觸摸鎖定所有播放器與當您握住您的手機.",
    "steps": [
      {
        "title": "點選鎖定圖示在全螢幕",
        "description": "輸入全螢幕模式與點選 (螢幕鎖定) 圖示於底部控制列.",
        "keywords": [
          "螢幕鎖定",
          "觸摸鎖定"
        ]
      },
      {
        "title": "解鎖使用點選與握住",
        "description": "到還原播放器控制, 點選螢幕一次與按下與握住解鎖按鈕以1秒.",
        "keywords": [
          "解鎖",
          "觸摸防護"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "播放影片音訊在背景使用螢幕關閉",
    "summary": "保持聆聽到,, 與動畫在背景甚至當或您的螢幕.",
    "steps": [
      {
        "title": "啟用背景播放",
        "description": "前往設定 > 播放與啟用播放音訊在背景.",
        "keywords": [
          "背景播放",
          "螢幕關閉"
        ]
      },
      {
        "title": "控制透過安卓媒體通知",
        "description": "當應用程式是, 暫停或跳過直接從安卓通知.",
        "keywords": [
          "媒體通知",
          "音訊"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "管理上下一個佇列無需播放",
    "summary": "建立的影片以您的觀看工作階段當目前影片保留播放.",
    "steps": [
      {
        "title": "點選三個- 選單於建議影片",
        "description": "當影片下方播放器, 點選三個-圓點選單於任何影片卡片.",
        "keywords": [
          "播放佇列",
          "上下一個"
        ]
      },
      {
        "title": "選擇新增到佇列",
        "description": "選擇新增到佇列到到結束, 或播放下一個到它立即下一個在行.",
        "keywords": [
          "播放下一個",
          "管理佇列"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "影片到填入手機螢幕 (縮放-到-填入)",
    "summary": "於高顯示 (20:9或21:9) 使用向外.",
    "steps": [
      {
        "title": "輸入完整模式",
        "description": "輸入全螢幕模式第一因此完整顯示是已啟用.",
        "keywords": [
          "縮放到填入",
          "20:9 長寬比"
        ]
      },
      {
        "title": "執行兩個- 登出",
        "description": "兩個跨越影片到擴張到, 與向內到到16:9.",
        "keywords": [
          "縮放",
          "原創"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "觀看HDR影片與高動態範圍設定",
    "summary": "於現代有機發光二極管屏幕螢幕, 影片與對比期間動畫戰鬥影響.",
    "prerequisites": "裝置配備支援HDR10或有機發光二極管屏幕的顯示面板。",
    "steps": [
      {
        "title": "在畫質選單中檢查HDR徽章",
        "description": "點選設定圖示 > 影片畫質，選擇帶有HDR徽章的解析度（例如1080p60 HDR）。",
        "keywords": [
          "HDR10",
          "有機發光二極管屏幕顯示"
        ]
      },
      {
        "title": "自動亮度",
        "description": "播放器自動亮度因此詳細資訊保留清晰.",
        "keywords": [
          "亮度",
          "對比度"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "透過Chromecast與投放將庫羅影片投放到電視",
    "summary": "在相同網路上，於智慧電視上享受動畫。",
    "prerequisites": "您的手機與智慧電視已連接到相同網路。",
    "steps": [
      {
        "title": "點選圖示在播放器角落",
        "description": "點選影片播放器與按下與- () 圖示於頂部.",
        "keywords": [
          "",
          "智慧電視"
        ]
      },
      {
        "title": "選擇裝置",
        "description": "從清單中選擇您的智慧電視或Chromecast。手機接著會成為播放遙控器。",
        "keywords": [
          "控制",
          ""
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "播放器 ( 以)",
    "summary": "時間例如作為已啟用解析度,, 影片, 與網路.",
    "steps": [
      {
        "title": "啟用在設定",
        "description": "前往設定 > 播放 > 以與轉動切換於.",
        "keywords": [
          "以",
          ""
        ]
      },
      {
        "title": "開啟期間播放",
        "description": "點選三個-圓點選單於播放器與選擇顯示以到與網路.",
        "keywords": [
          "1",
          "網路"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "啟用模式周圍播放器",
    "summary": "模式下方影片影格該匹配動畫 ' 色彩.",
    "steps": [
      {
        "title": "開啟播放器顯示設定",
        "description": "當觀看在標準查看, 點選設定圖示於播放器控制.",
        "keywords": [
          "模式",
          "色彩"
        ]
      },
      {
        "title": "轉動於模式",
        "description": "啟用模式到之間影片影格與黑暗有機發光二極管屏幕背景.",
        "keywords": [
          "黑暗背景",
          ""
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "使用縮圖當",
    "summary": "看見即時影格右側上方您的當到找到精確您想要.",
    "steps": [
      {
        "title": "觸摸與握住",
        "description": "您的於播放圓點與滑動左側或右側.",
        "keywords": [
          "",
          "預覽"
        ]
      },
      {
        "title": "滑動向上以",
        "description": "拖曳您的向上當到.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "播放高- 音訊以 & 音樂影片",
    "summary": "影片音樂 / 音樂視頻高- 音訊到與.",
    "steps": [
      {
        "title": "選擇高清影片畫質或更高",
        "description": "製作資料節省模式模式或低240解析度是不已啟用.",
        "keywords": [
          "音訊",
          "動畫音樂視頻"
        ]
      },
      {
        "title": "啟用高-畫質音訊在設定",
        "description": "在「設定 > 播放」下，啟用「高品質音訊優先」，以完整位元率串流Opus／AAC。",
        "keywords": [
          "",
          "AAC"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "啟用音量到",
    "summary": "音量之間安靜場景與操作以聆聽.",
    "steps": [
      {
        "title": "開啟影片播放器設定",
        "description": "點選設定圖示於播放影片與找設定.",
        "keywords": [
          "音量",
          "音訊"
        ]
      },
      {
        "title": "轉動於音量",
        "description": "轉動於音量因此是自動在時間.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "設定以",
    "summary": "排程自動播放暫停因此影片 ' 保留如果您下降.",
    "steps": [
      {
        "title": "開啟選單",
        "description": "點選設定圖示在播放器與選擇.",
        "keywords": [
          "",
          "自動暫停"
        ]
      },
      {
        "title": "選擇時長",
        "description": "選擇15分鐘, 30分鐘, 60分鐘, 或結束的影片. 播放暫停自動當.",
        "keywords": [
          "",
          "結束的影片"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "設定自動首頁動態影片 ( 預覽)",
    "summary": "作為您捲動透過首頁動態, 可以播放移動預覽使用字幕因此您可以內容之前開啟.",
    "steps": [
      {
        "title": "開啟首頁動態播放設定",
        "description": "前往設定 > 外觀 & 應用程式 > 播放在.",
        "keywords": [
          "預覽",
          "首頁動態"
        ]
      },
      {
        "title": "選擇預覽模式",
        "description": "選擇總是於, 僅到儲存手機資料, 或關閉.",
        "keywords": [
          "僅",
          "儲存資料"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "排程在時間",
    "summary": "粉絲觀看劇集或音樂影片於精確相同秒創作者.",
    "steps": [
      {
        "title": "點選於首播卡片",
        "description": "於倒數首播卡片, 點選到接收提醒5分鐘之前開始.",
        "keywords": [
          "首播",
          ""
        ]
      },
      {
        "title": "加入等待房間與即時聊天",
        "description": "開啟觀看頁面之前倒數結束到聊天即時使用其他粉絲與創作者.",
        "keywords": [
          "等待房間",
          "即時聊天"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "啟用人工智能自動- 字幕當您的語言是",
    "summary": "使用人工智能字幕到轉換日語或英語字幕到您的語言於飛行.",
    "steps": [
      {
        "title": "轉動於字幕第一",
        "description": "點選 CC 圖示與開啟播放器設定 > 字幕.",
        "keywords": [
          "自動-",
          "人工智能字幕"
        ]
      },
      {
        "title": "選擇自動- 到您的語言",
        "description": "點選自動- 與選擇您的語言從清單.",
        "keywords": [
          "語言",
          "人工智能"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "為無線網絡與行動數據設定各自的預設影片畫質",
    "summary": "設定自動畫質因此播放器到108060於與解析度於.",
    "steps": [
      {
        "title": "開啟影片畫質偏好設定",
        "description": "前往設定 > 播放 > 畫質偏好設定.",
        "keywords": [
          "畫質偏好設定",
          "對比"
        ]
      },
      {
        "title": "以每網路類型",
        "description": "選擇更高畫質以與資料節省模式以.",
        "keywords": [
          "網路個人檔案",
          "自動"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "如何瀏覽60幀/秒垂直動態在庫羅短片",
    "summary": "庫羅短片60幀/秒垂直剪輯您可以滑動透過上或下.",
    "steps": [
      {
        "title": "開啟短片分頁在導覽",
        "description": "點選庫羅短片圖示於底部導覽列於或左側側邊欄於.",
        "keywords": [
          "短片分頁",
          "垂直導覽"
        ]
      },
      {
        "title": "滑動之間剪輯",
        "description": "滑動上到下一個剪輯或滑動下到返回到上一個一個.",
        "keywords": [
          "垂直滑動",
          "60幀/秒剪輯"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "熱門音訊與音樂從另一個",
    "summary": "爆紅或音效剪輯從短片直接到您的自己垂直.",
    "steps": [
      {
        "title": "點選音訊於底部右側",
        "description": "當觀看短, 點選音樂圖示在底部-右角落.",
        "keywords": [
          "音訊",
          "熱門音效"
        ]
      },
      {
        "title": "選擇使用此音效",
        "description": "於音效詳細資訊頁面, 點選使用此音效到開啟短片相機使用音軌.",
        "keywords": [
          "使用此音效",
          "短片相機"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "新增文字在庫羅短片編輯",
    "summary": "新增字幕或該與於精確在您的短.",
    "steps": [
      {
        "title": "開啟短片編輯螢幕",
        "description": "之後或錄製您的垂直剪輯, 點選文字 ().",
        "keywords": [
          "文字",
          "短片編輯"
        ]
      },
      {
        "title": "調整文字顯示時長",
        "description": "類型您的文字, 點選文字, 與選擇拖曳開始與結束指向沿著.",
        "keywords": [
          "",
          "文字"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "形成相關影片內部",
    "summary": "傳送短片觀眾直到您的完整劇集或形成動畫音樂視頻使用相關影片連結.",
    "steps": [
      {
        "title": "開啟短片上傳詳細資訊",
        "description": "在上傳詳細資訊螢幕之前您的短, 點選相關影片.",
        "keywords": [
          "相關影片",
          "短片連結"
        ]
      },
      {
        "title": "選擇完整影片從您的頻道",
        "description": "選擇完整- 影片. 連結右側上方短標題.",
        "keywords": [
          "短片連結",
          "影片"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "色彩篩選與動畫在短片",
    "summary": "您的使用色彩讚, 櫻花, 或動畫對比.",
    "steps": [
      {
        "title": "開啟篩選面板在短片相機",
        "description": "點選篩選圖示於右側的短片相機介面.",
        "keywords": [
          "動畫篩選",
          "霓虹"
        ]
      },
      {
        "title": "預覽與選擇您的",
        "description": "滑動透過即時與點選您的喜愛查看之前錄製.",
        "keywords": [
          "櫻花",
          "色彩"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "使用螢幕使用自訂動畫",
    "summary": "您的背景使用或剪輯從您的相簿當動畫.",
    "steps": [
      {
        "title": "選擇螢幕在短片相機",
        "description": "點選螢幕圖示於側的短片相機.",
        "keywords": [
          "螢幕",
          "背景"
        ]
      },
      {
        "title": "選擇背景媒體與調整",
        "description": "選擇從您的裝置, 然後與拖曳到或.",
        "keywords": [
          "動畫",
          ""
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "原創音訊與背景音樂音量在短片",
    "summary": "確保您的語音與上方背景.",
    "steps": [
      {
        "title": "開啟音量在短片編輯",
        "description": "當您的剪輯, 點選音訊圖示.",
        "keywords": [
          "音訊",
          "音量"
        ]
      },
      {
        "title": "餘額原創音效與音樂音軌",
        "description": "設定原創音效到85–100% 與更低音樂音軌音量到周圍20–35%.",
        "keywords": [
          "音樂音軌",
          "原創音效"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "長庫羅影片影片到短片剪輯",
    "summary": "轉動形成到庫羅短片剪輯使用自動返回到原創創作者.",
    "steps": [
      {
        "title": "點選下方影片",
        "description": "當觀看影片, 點選與選擇切斷到短.",
        "keywords": [
          "短片",
          "自動"
        ]
      },
      {
        "title": "選擇上到60-秒",
        "description": "拖曳方框到上到60秒, 然後到編輯.",
        "keywords": [
          "剪輯",
          "60 秒"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "自訂覆蓋影格以您的",
    "summary": "選擇影格從您的垂直影片到它於您的頻道與搜尋.",
    "steps": [
      {
        "title": "點選圖示於覆蓋預覽",
        "description": "於短片上傳詳細資訊螢幕, 點選圖示上方覆蓋縮圖預覽.",
        "keywords": [
          "覆蓋影格",
          "短片縮圖"
        ]
      },
      {
        "title": "到您的理想影格與確認",
        "description": "滑動到影格與點選完成.",
        "keywords": [
          "影格",
          "頻道個人檔案"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": ",, 與留言在短片播放器",
    "summary": "學習快速控制在垂直短片播放器, 包含閱讀回覆與到.",
    "steps": [
      {
        "title": "點選一次到暫停與繼續",
        "description": "點選中央的螢幕到暫停播放與顯示底部.",
        "keywords": [
          "暫停短片",
          "列"
        ]
      },
      {
        "title": "點選留言於右側",
        "description": "點選留言於右側側開啟留言當播放繼續.",
        "keywords": [
          "短片留言",
          "留言"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "儲存以短片",
    "summary": "熱門音樂或剪輯到您的因此他們是就緒每當您.",
    "steps": [
      {
        "title": "開啟短片音訊頁面",
        "description": "點選標題或音效名稱於底部的短片播放器.",
        "keywords": [
          "儲存音效",
          "音樂"
        ]
      },
      {
        "title": "點選新增到收藏",
        "description": "點選圖示到儲存音軌下方已儲存分頁在您的音效.",
        "keywords": [
          "音訊",
          "已儲存分頁"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "使用免費",
    "summary": "3或10倒數讓與跳舞覆蓋創作者取得到免費.",
    "steps": [
      {
        "title": "點選圖示在短片相機",
        "description": "於右側相機, 點選之前開始您的拿取.",
        "keywords": [
          "相機",
          "覆蓋"
        ]
      },
      {
        "title": "選擇與停止指向",
        "description": "選擇3或10與拖曳到設定哪裡錄製自動停止.",
        "keywords": [
          "",
          "自動停止"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "短片與最後剪輯",
    "summary": "多個拿取到一個短與您的最後拿取無需遺失更早剪輯.",
    "steps": [
      {
        "title": "點選或握住錄製以每",
        "description": "錄製第一, 暫停, 變更相機, 與您的下一個.",
        "keywords": [
          "",
          "剪輯"
        ]
      },
      {
        "title": "使用如果",
        "description": "點選下一個到按鈕到僅最多最近.",
        "keywords": [
          "剪輯",
          "上一個剪輯"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "使用以",
    "summary": "顯示的您的上一個剪輯’ 最後影格因此行上無縫.",
    "steps": [
      {
        "title": "錄製您的第一",
        "description": "您的拿取在, 然後暫停錄製.",
        "keywords": [
          "",
          ""
        ]
      },
      {
        "title": "切換於",
        "description": "點選圖示於相機到匹配您的到上一個影格.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "新增之後編輯您的短片剪輯",
    "summary": "錄製或上方切斷一次您的視覺是.",
    "steps": [
      {
        "title": "開啟貼文- 編輯螢幕",
        "description": "確認於相機螢幕與點選麥克風 () 圖示於底部.",
        "keywords": [
          "",
          ""
        ]
      },
      {
        "title": "錄製沿著",
        "description": "移動哪裡您想要到說與握住麥克風按鈕到.",
        "keywords": [
          "",
          "語音"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "閱讀效能 & 數據分析以庫羅短片",
    "summary": "音軌對比. 遠離在工作室到測量如何您的第一3秒觀眾.",
    "steps": [
      {
        "title": "開啟短片內容分頁在創作者工作室",
        "description": "前往創作者工作室 > 內容 > 短片與選擇剪輯.",
        "keywords": [
          "短片數據分析",
          "對比"
        ]
      },
      {
        "title": "與循環",
        "description": "檢查的觀眾短與平均循環.",
        "keywords": [
          "觀眾",
          "循環"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "提供意見回饋當短片推薦執行不適合您的",
    "summary": "說明庫羅短片動態篩選外出關閉- 剪輯因此推薦於您的喜愛動畫.",
    "steps": [
      {
        "title": "開啟三個圓點於短",
        "description": "點選三個-圓點選單圖示當觀看短.",
        "keywords": [
          "不",
          "短片"
        ]
      },
      {
        "title": "選擇不或執行不頻道",
        "description": "播放器跳過剪輯與立即您的短片品嚐個人檔案.",
        "keywords": [
          "執行不",
          "動態"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "於自動字幕以庫羅短片播放",
    "summary": "追蹤短片使用自動字幕甚至當觀看已靜音在公開.",
    "steps": [
      {
        "title": "點選三個圓點於短片螢幕",
        "description": "內部短片播放器, 點選三個與選擇字幕.",
        "keywords": [
          "短片字幕",
          "已靜音模式"
        ]
      },
      {
        "title": "選擇可用字幕語言",
        "description": "選擇英語或Bahasa Indonesia，以在標題區域上方顯示同步字幕。",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "新增內部庫羅短片",
    "summary": "詢問觀眾到於喜愛或下一個劇集直接透過短片.",
    "steps": [
      {
        "title": "選擇或 & 在編輯",
        "description": "點選圖示於短片編輯螢幕之後錄製.",
        "keywords": [
          "",
          ""
        ]
      },
      {
        "title": "填入在您的提問與回答",
        "description": "輸入短提示使用2到4與它內部安全螢幕區域.",
        "keywords": [
          "",
          "安全"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "分享庫羅短片剪輯到應用程式或媒體",
    "summary": "分享連結或匯出垂直剪輯使用您的頻道以.",
    "steps": [
      {
        "title": "點選分享於短片螢幕",
        "description": "點選分享於右- 操作.",
        "keywords": [
          "分享短片",
          "複製連結"
        ]
      },
      {
        "title": "選擇應用程式或複製短連結",
        "description": "選擇任何已安裝應用程式或點選複製連結.",
        "keywords": [
          "短連結",
          ""
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "剪輯自動到音樂",
    "summary": "自動- 同步的或動畫切斷自動到匹配的您的所選音軌.",
    "steps": [
      {
        "title": "選擇相簿剪輯以短片",
        "description": "點選相簿在短片相機與選擇3到10剪輯或.",
        "keywords": [
          "自動- 同步",
          "動畫音樂視頻短片"
        ]
      },
      {
        "title": "啟用自動同步",
        "description": "選擇您的音樂音軌第一, 然後切換同步因此切斷順利到.",
        "keywords": [
          "",
          "自動"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "修復模糊庫羅短片畫質之後上傳",
    "summary": "與等待以側高清/60幀/秒到完成順利.",
    "steps": [
      {
        "title": "匯出於10801920使用",
        "description": "匯出於12–18 兆比特每秒於60幀/秒使用 MP4.264之前上傳短片.",
        "keywords": [
          "模糊影片",
          "18 兆比特每秒"
        ]
      },
      {
        "title": "等待以高清之前",
        "description": "保持您的上傳不公開以5–10分鐘直到高清 60幀/秒完成之前到公開.",
        "keywords": [
          "高清",
          "公開可見度"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "支援影片檔案與在庫羅影片工作室",
    "summary": "庫羅影片工作室支援的現代影片檔案使用高到最佳視覺畫質以社群.",
    "notes": "最大檔案大小每影片已上傳透過庫羅創作者工作室是10每影片.",
    "steps": [
      {
        "title": "確保相容",
        "description": "系統支援 MP4,, 與 MKV 檔案. 使用.264,.265 (), 或1影片以最大串流.",
        "keywords": [
          "MP4",
          "",
          "MKV",
          "1",
          ".264"
        ]
      },
      {
        "title": "檢查與解析度",
        "description": "使用16:9 (水平) 以標準影片使用最小解析度的1280720 (720) 上到38402160 (4).",
        "keywords": [
          "16:9 比例",
          "1080 解析度",
          "4 解析度"
        ]
      },
      {
        "title": "調整影格與音訊設定",
        "description": "庫羅影片支援影格上到60 幀/秒. 以音訊, 使用 AAC 或使用最小的192.",
        "keywords": [
          "60 幀/秒",
          "AAC",
          "192"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "指南到與上傳垂直庫羅短片影片",
    "summary": "庫羅短片是以創作者到分享動畫剪輯,, 或音樂上到60秒長在垂直.",
    "notes": "庫羅短片自動支援播放使用音樂.",
    "steps": [
      {
        "title": "垂直影片",
        "description": "製作您的影片有9:16垂直 (10801920解析度) 與時長不60秒.",
        "keywords": [
          "9:16 垂直",
          "10801920",
          "60 秒"
        ]
      },
      {
        "title": "上傳透過建立短片選單",
        "description": "點選新增 (+) 按鈕於導覽列, 然後選擇建立庫羅短片.",
        "keywords": [
          "新增 (+) 按鈕",
          "庫羅短片"
        ]
      },
      {
        "title": "加入相關主題標籤",
        "description": "包含 #庫羅短片與動畫類別在說明因此您的影片是建議於 ' 短片.",
        "keywords": [
          "#庫羅短片",
          "短片動態",
          "動畫類別"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "指南到與設定動畫",
    "summary": "縮圖是第一觀眾看見於首頁動態. 高- 是到您的 ' 透過 ().",
    "notes": "低- 或小文字因此保留與在螢幕上.",
    "steps": [
      {
        "title": "高-畫質圖片檔案",
        "description": "建立1280720圖片 (16:9) 下方5 MB 在 PNG 或 WebP.",
        "keywords": [
          "1280720",
          "16:9 比例",
          "PNG"
        ]
      },
      {
        "title": "上傳圖片在工作室形成",
        "description": "在影片上傳詳細資訊, 點選上傳自訂縮圖區域與選擇圖片從您的裝置儲存空間.",
        "keywords": [
          "自訂縮圖",
          "工作室形成"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "以動畫影片, 類別標籤, 與",
    "summary": "使用動畫關鍵字在與庫羅影片您的工作到右側.",
    "notes": "使用說明到清單創作者連結, 背景音樂, 與章節時間戳記.",
    "steps": [
      {
        "title": "標題",
        "description": "包含動畫標題, 劇集號碼或影片主題, 與視覺畫質例如作為 [60幀/秒] 或 [動畫音樂視頻].",
        "keywords": [
          "標題",
          "[60幀/秒]",
          "[動畫音樂視頻]"
        ]
      },
      {
        "title": "選擇類別",
        "description": "選擇主要類別 (音樂, 動畫音樂視頻,,, 或) 從類別選單.",
        "keywords": [
          "類別",
          "動畫音樂視頻",
          "音樂"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "動畫版權, 背景音樂, 與內容識別系統",
    "summary": "庫羅影片以動畫與音樂.",
    "notes": "內容識別版權將不限制播放的您的影片特定請求.",
    "steps": [
      {
        "title": "理解使用政策",
        "description": "(動畫音樂影片),, 與視覺是允許作為長作為他們包含創意與做不上傳完整動畫劇集無需權限.",
        "keywords": [
          "使用",
          "創意",
          "版權"
        ]
      },
      {
        "title": "自動化內容識別掃描",
        "description": "當影片是已上傳, 庫羅影片' 內容識別匹配音訊反對我們的. 如果音樂是, 自動版權是已分享使用.",
        "keywords": [
          "內容識別",
          "版權",
          "音樂"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "自動影片與",
    "summary": "上傳多個影片上方與設定排程因此您的頻道一致每個天.",
    "steps": [
      {
        "title": "開啟可見度步驟當上傳",
        "description": "在工作室上傳影片形成, 到可見度.",
        "keywords": [
          "排程",
          "可見度"
        ]
      },
      {
        "title": "設定日期, 時間, 與時間專區",
        "description": "選擇排程選項, 設定與最佳小時以您的, 然後點選儲存排程.",
        "keywords": [
          "自動",
          "工作室行事曆"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "設定上首播以音樂影片或特別劇集",
    "summary": "首播新影片使用即時聊天與倒數, 到已分享使用您的社群.",
    "steps": [
      {
        "title": "排程影片與檢查設定作為首播",
        "description": "在上傳可見度選單, 選擇排程與檢查設定作為首播方框.",
        "keywords": [
          "設定首播",
          ""
        ]
      },
      {
        "title": "選擇主題與分享連結",
        "description": "選擇2-分鐘視覺倒數主題與分享觀看頁面連結之前開始.",
        "keywords": [
          "主題",
          "觀看頁面"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "上傳語言字幕檔案在 SRT, VTT, 或 ASS",
    "summary": "支援由多個字幕檔案到不同.",
    "steps": [
      {
        "title": "開啟字幕選單在工作室影片詳細資訊",
        "description": "前往創作者工作室 > 內容, 選擇影片, 與點選字幕分頁.",
        "keywords": [
          "上傳 SRT",
          "ASS 字幕",
          "VTT"
        ]
      },
      {
        "title": "新增語言與上傳文字檔案",
        "description": "點選新增語言, 選擇語言, 與上傳時間-. 或. 檔案.",
        "keywords": [
          "語言",
          "時間同步"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "新增影片 () 在以簡單導覽",
    "summary": "新增時間戳記在影片說明自動分割播放器到乾淨章節.",
    "steps": [
      {
        "title": "開始清單於00:00",
        "description": "在工作室影片說明方框, 開始第一清單行使用00:00已追蹤由開啟章節標題.",
        "keywords": [
          "00:00",
          "影片"
        ]
      },
      {
        "title": "包含於最少三個",
        "description": "確保每章節是至少10秒長與在訂購 (e.g. 00:00, 01:25, 04:10).",
        "keywords": [
          "",
          "影片說明"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "設定結束到下一個影片",
    "summary": "使用5到20秒的影片到顯示訂閱按鈕沿著使用連結到您的其他播放清單或影片.",
    "steps": [
      {
        "title": "開啟結束螢幕編輯在工作室",
        "description": "選擇影片於最少25秒長在創作者工作室, 然後開啟編輯 > 結束螢幕.",
        "keywords": [
          "結束螢幕",
          "卡片"
        ]
      },
      {
        "title": "新增影片, 播放清單, 或訂閱",
        "description": "選擇可用版面, 調整卡片, 與點選儲存.",
        "keywords": [
          "訂閱",
          "卡片"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "設定頻道預告片以新",
    "summary": "自動影片或您的最佳工作於非常頂部的您的頻道頁面.",
    "steps": [
      {
        "title": "開啟頻道在工作室",
        "description": "前往創作者工作室 > > 版面.",
        "keywords": [
          "頻道預告片",
          "頻道版面"
        ]
      },
      {
        "title": "選擇預告片與精選影片以",
        "description": "一個影片以與一個最近影片以訂閱者.",
        "keywords": [
          "新",
          ""
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "管理待處理或不完整影片上傳草稿",
    "summary": "仍在上傳或缺少必要資料的影片會自動儲存為草稿，直至您準備發布。",
    "steps": [
      {
        "title": "存取草稿篩選在內容",
        "description": "開啟創作者工作室 > 內容與篩選可見度狀態到草稿.",
        "keywords": [
          "上傳草稿",
          "內容狀態"
        ]
      },
      {
        "title": "繼續編輯或刪除草稿",
        "description": "點選標題到完成在說明, 縮圖, 與排程.",
        "keywords": [
          "完整",
          "刪除草稿"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": ",, 與之後",
    "summary": "或測試已更新每當 ' 透過有到成長.",
    "steps": [
      {
        "title": "選擇影片從工作室內容清單",
        "description": "開啟創作者工作室 > 內容與點選編輯 () 圖示於影片.",
        "keywords": [
          "編輯影片",
          ""
        ]
      },
      {
        "title": "更新與點選儲存",
        "description": "縮圖圖片或標題, 然後點選儲存在右上方角落. 變更套用無需查看計數.",
        "keywords": [
          "變更縮圖",
          "儲存變更"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "開始,, 或結束影片透過工作室編輯",
    "summary": "移除長等待螢幕或無需到刪除與上傳您的影片.",
    "steps": [
      {
        "title": "開啟 & 切斷在工作室",
        "description": "前往影片詳細資訊在創作者工作室與選擇編輯 > & 切斷.",
        "keywords": [
          "& 切斷",
          "影片編輯"
        ]
      },
      {
        "title": "到移除與",
        "description": "拖曳處理或建立分割, 預覽, 與點選儲存到於.",
        "keywords": [
          "切斷",
          ""
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "(18+) 與觀眾",
    "summary": "確保動畫, 強烈, 或操作場景是以社群.",
    "steps": [
      {
        "title": "開啟觀眾在上傳詳細資訊",
        "description": "在工作室上傳/編輯形成, 捲動下到觀眾 &.",
        "keywords": [
          "",
          "18+ 內容"
        ]
      },
      {
        "title": "選擇觀眾僅",
        "description": "啟用選項到限制您的影片到觀眾18與上方當.",
        "keywords": [
          "社群",
          "篩選"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "新增付費與",
    "summary": "是必要每當您的影片包含付費,, 或.",
    "steps": [
      {
        "title": "開啟進階在影片詳細資訊",
        "description": "開啟編輯影片頁面在工作室與點選顯示更多.",
        "keywords": [
          "付費",
          ""
        ]
      },
      {
        "title": "檢查我的影片付費",
        "description": "啟用因此注意到橫幅於開始的播放.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "理解, 觀看時間, 與數據分析",
    "summary": "音軌您的頻道在時間透過金鑰在創作者工作室.",
    "steps": [
      {
        "title": "開啟數據分析分頁在創作者工作室",
        "description": "點選數據分析選單於您的頻道到查看28-天效能.",
        "keywords": [
          "頻道數據分析",
          "觀看小時"
        ]
      },
      {
        "title": "比較7, 28, 或90-天",
        "description": "使用右上方角落到如何評估每上傳.",
        "keywords": [
          "金鑰",
          ""
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "閱讀觀眾與放下-關閉點數",
    "summary": "精確秒哪裡觀眾跳過,, 或離開您的影片.",
    "steps": [
      {
        "title": "選擇特定影片在數據分析",
        "description": "開啟數據分析 > 內容與選擇完整- 影片到檢查詳細資訊.",
        "keywords": [
          "",
          "放下-關閉"
        ]
      },
      {
        "title": "識別與於",
        "description": "點選指向到最多場景與哪裡觀眾放下關閉.",
        "keywords": [
          "",
          "內容查看"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "觀眾與已啟用小時",
    "summary": "學習,, 與小時當您的訂閱者是最多已啟用於庫羅影片.",
    "steps": [
      {
        "title": "開啟觀眾在數據分析",
        "description": "在創作者工作室數據分析頁面, 切換頂部分頁到觀眾.",
        "keywords": [
          "觀眾",
          "啟用中小時"
        ]
      },
      {
        "title": "查看觀眾活躍時間熱力圖",
        "description": "查看「當您的觀眾在庫羅影片上」圖表中最深的紫色長條，以選擇最佳上傳時間。",
        "keywords": [
          "",
          "最佳上傳排程"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "頻道數據分析作為 CSV 與",
    "summary": "下載完整影片效能以或團隊.",
    "steps": [
      {
        "title": "輸入工作室數據分析進階模式",
        "description": "開啟數據分析在創作者工作室與選擇查看更多 / 進階模式.",
        "keywords": [
          "CSV 匯出",
          "檢舉"
        ]
      },
      {
        "title": "點選匯出圖示在頂部右側",
        "description": "選擇 CSV (.) 下載每- 以您的已選.",
        "keywords": [
          "影片",
          "下載檢舉"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "開始即時串流以或工作階段",
    "summary": "即時使用動畫社群透過即時上到1080 60幀/秒.",
    "prerequisites": "已驗證帳號使用無已啟用在過去90天.",
    "steps": [
      {
        "title": "開啟前往即時從建立 (+) 按鈕",
        "description": "點選新增 (+) 按鈕與選擇前往即時, 或您的串流金鑰從工作室.",
        "keywords": [
          "即時串流",
          "串流金鑰"
        ]
      },
      {
        "title": "設定標題, 類別, 與",
        "description": "複製連結與串流金鑰到工作室或選擇您的手機相機到前往即時立即.",
        "keywords": [
          "工作室",
          "",
          "60幀/秒即時"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "設定低延遲以即時串流",
    "summary": "最小化之間您的音訊與在即時聊天到下方2秒.",
    "steps": [
      {
        "title": "開啟即時控制房間在工作室",
        "description": "之前前往即時, 捲動到串流設定在即時控制房間.",
        "keywords": [
          "低延遲",
          "即時控制房間"
        ]
      },
      {
        "title": "選擇低延遲選項",
        "description": "選擇低延遲以時間聊天, 或正常延遲如果4視覺.",
        "keywords": [
          "快速",
          "即時聊天"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "管理自動之後即時串流",
    "summary": "儲存即時串流作為影片因此觀眾誰可以觀看於要求.",
    "steps": [
      {
        "title": "設定貼文-串流封存到公開或不公開",
        "description": "在即時控制房間, 設定串流可見度到不公開如果您規劃到之前製作它公開.",
        "keywords": [
          "封存",
          "貼文-直播"
        ]
      },
      {
        "title": "等待以聊天",
        "description": "即時聊天自動同步使用內少數分鐘之後結束.",
        "keywords": [
          "聊天",
          ""
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "內容識別版權",
    "summary": "如果您的影片免費或正確地音訊尚未接收, 提交直接在工作室.",
    "steps": [
      {
        "title": "開啟詳細資訊於影片",
        "description": "在創作者工作室 > 內容, 點選版權徽章在與選擇查看詳細資訊.",
        "keywords": [
          "內容識別",
          "申訴"
        ]
      },
      {
        "title": "選擇申訴原因並附上授權證明",
        "description": "選擇「我持有官方授權」或「原創作品」，附上您的授權證明代碼，然後提交。",
        "keywords": [
          "",
          "免費"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "理解版權對比. 標準",
    "summary": "理解法律與復原如果您的頻道接收版權.",
    "steps": [
      {
        "title": "檢查面板在工作室",
        "description": "開啟創作者工作室到檢查以任何已啟用與他們的.",
        "keywords": [
          "版權",
          "啟用中"
        ]
      },
      {
        "title": "完整版權或請求",
        "description": "最後90天或可以是如果注意到或申訴是.",
        "keywords": [
          "90 天",
          ""
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "使用庫羅影片免費音訊媒體庫 ( 媒體庫)",
    "summary": "下載的免費, 動畫, 與音效影響使用版權擔心.",
    "steps": [
      {
        "title": "開啟音訊媒體庫在創作者工作室",
        "description": "開啟創作者工作室與選擇音樂圖示 (音訊媒體庫) 從導覽選單.",
        "keywords": [
          "媒體庫",
          "免費"
        ]
      },
      {
        "title": "篩選由與下載",
        "description": "篩選由,, 或, 預覽音軌, 與下載高- WAV 或 MP3音訊檔案.",
        "keywords": [
          "動畫",
          "音效"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "使用預設說明到速度上",
    "summary": "設定預設文字例如作為連結,, 與標準到填入於每個新影片上傳.",
    "steps": [
      {
        "title": "前往工作室設定 > 上傳",
        "description": "開啟創作者工作室 > 設定 ( 圖示) 與選擇上傳分頁.",
        "keywords": [
          "上傳",
          "說明"
        ]
      },
      {
        "title": "儲存預設說明與可見度",
        "description": "填入在您的說明, 選擇您的預設類別與語言, 然後點選儲存.",
        "keywords": [
          "預設",
          ""
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "新增卡片期間影片播放",
    "summary": "顯示連結在右上方角落的影片每當您上一個劇集或相關播放清單.",
    "steps": [
      {
        "title": "選擇卡片在工作室影片編輯",
        "description": "開啟影片詳細資訊 > 編輯 > 卡片.",
        "keywords": [
          "卡片",
          "連結"
        ]
      },
      {
        "title": "設定外觀與已連結內容",
        "description": "移動到精確您, 選擇影片或播放清單, 與儲存.",
        "keywords": [
          "",
          "影片"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "頻道到您的頻道首頁",
    "summary": "保持您的頻道使用以動畫, 庫羅短片, 熱門系列, 與最新.",
    "steps": [
      {
        "title": "開啟版面在工作室",
        "description": "前往創作者工作室 > > 版面 > 精選.",
        "keywords": [
          "",
          "頻道首頁"
        ]
      },
      {
        "title": "新增與內容",
        "description": "點選新增, 選擇類別或播放清單, 然後拖曳帳號到訂購.",
        "keywords": [
          "",
          "精選播放清單"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "管理影片可見度: 公開, 不公開, 與私人",
    "summary": "知道當使用不公開以連結-僅私人以頻道.",
    "steps": [
      {
        "title": "在上傳或編輯時選擇可見度狀態",
        "description": "開啟可見度於影片詳細資訊頁面內部創作者工作室.",
        "keywords": [
          "公開",
          "不公開",
          "私人"
        ]
      },
      {
        "title": "可見度該您的",
        "description": "選擇公開以搜尋, 不公開以連結-, 或私人因此僅您的帳號可以查看它.",
        "keywords": [
          "不公開",
          "預覽"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "指南到使用彈幕 (時間螢幕留言)",
    "summary": "彈幕讓留言直接跨越影片影格於精確時間戳記, 已分享觀看-.",
    "notes": "彈幕留言是自動到或垃圾訊息從影片.",
    "steps": [
      {
        "title": "轉動於彈幕螢幕",
        "description": "點選彈幕圖示於底部播放器列顯示或隱藏留言.",
        "keywords": [
          "彈幕切換",
          "留言",
          "播放器列"
        ]
      },
      {
        "title": "傳送您的彈幕留言",
        "description": "類型您的訊息或在彈幕輸入下方影片與點選傳送. 您的留言跨越於該精確.",
        "keywords": [
          "彈幕",
          "時間",
          "影片"
        ]
      },
      {
        "title": "自訂彈幕與速度",
        "description": "前往設定 > 彈幕設定文字, 捲動速度, 與最大可見.",
        "keywords": [
          "文字",
          "捲動速度",
          ""
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "留言, 劇透標籤, 與",
    "summary": "創作者有完整控制到保留留言乾淨,, 與免費從動畫.",
    "notes": "觀眾可以也隱藏 []- 留言由啟用在他們的個人檔案設定.",
    "steps": [
      {
        "title": "開啟創作者社群設定",
        "description": "前往庫羅創作者工作室 > 設定 > 社群篩選.",
        "keywords": [
          "庫羅創作者工作室",
          "社群篩選"
        ]
      },
      {
        "title": "新增已封鎖",
        "description": "新增字元關鍵字或條款到自動.",
        "keywords": [
          "已封鎖",
          "劇透篩選",
          ""
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "留言, 討厭, 與垃圾訊息",
    "summary": "庫羅影片是於尊重. 使用者可以檢舉騷擾,, 或討厭以提示.",
    "notes": "保留與是永不到已檢舉帳號.",
    "steps": [
      {
        "title": "開啟選單於留言",
        "description": "點選垂直三個-圓點圖示旁邊留言您想要到檢舉.",
        "keywords": [
          "三個圓點",
          "留言選單"
        ]
      },
      {
        "title": "選擇檢舉",
        "description": "選擇類別: 垃圾訊息或, 討厭, 劇透, 或騷擾.",
        "keywords": [
          "檢舉",
          "垃圾訊息",
          "討厭"
        ]
      },
      {
        "title": "提交檢舉到",
        "description": "點選提交檢舉. 庫羅影片查看與拿取操作在內24小時.",
        "keywords": [
          "提交檢舉",
          "庫羅團隊"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "頂部留言於您的頻道影片",
    "summary": "創作者可以個人識別碼重要留言於頂部的以, 連結, 或.",
    "steps": [
      {
        "title": "留言到個人識別碼",
        "description": "開啟留言於您的頻道影片與點選三個-圓點圖示旁邊留言.",
        "keywords": [
          "個人識別碼留言",
          "頂部留言"
        ]
      },
      {
        "title": "選擇個人識別碼",
        "description": "確認. 僅一個留言可以是每影片於時間.",
        "keywords": [
          "頂部留言",
          "確認"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "提供創作者與到觀眾",
    "summary": "很棒留言使用創作者徽章您的頻道頭像.",
    "steps": [
      {
        "title": "點選圖示下方留言",
        "description": "當已登入作為頻道擁有者, 點選圖示下一個到上按鈕.",
        "keywords": [
          "創作者",
          ""
        ]
      },
      {
        "title": "自動通知到",
        "description": "接收通知顯示他們的留言是由創作者.",
        "keywords": [
          "通知",
          ""
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "文字, 圖片, 與 GIF 在您的頻道社群分頁",
    "summary": "分享後面--場景更新,, 或使用訂閱者無需上傳完整影片.",
    "steps": [
      {
        "title": "開啟社群分頁於您的頻道",
        "description": "開啟您的頻道, 切換社群分頁, 與點選建立貼文.",
        "keywords": [
          "社群分頁",
          "GIF"
        ]
      },
      {
        "title": "附加或與",
        "description": "您的更新, 附加上到5或, 與點選貼文.",
        "keywords": [
          "社群",
          "頻道更新"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "文字與圖片在社群分頁",
    "summary": "您的於哪個動畫標題您應該查看下一個使用.",
    "steps": [
      {
        "title": "選擇模式在社群",
        "description": "在您的頻道社群分頁, 點選圖示在底部.",
        "keywords": [
          "社群",
          ""
        ]
      },
      {
        "title": "新增2到5與",
        "description": "輸入您的提問與上到5 (使用選用), 然後點選貼文.",
        "keywords": [
          "圖片",
          "回答"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "啟用模式在即時聊天",
    "summary": "聊天當的觀眾談話由之間訊息.",
    "steps": [
      {
        "title": "開啟聊天設定在即時控制房間",
        "description": "在即時串流或首播控制, 點選圖示內部即時聊天面板.",
        "keywords": [
          "模式",
          "即時聊天"
        ]
      },
      {
        "title": "選擇在秒",
        "description": "轉動於模式與選擇5, 15, 30, 或60之間訊息.",
        "keywords": [
          "訊息",
          "即時"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "啟用僅即時聊天",
    "summary": "保持即時專注與已保護從垃圾訊息由聊天到頻道訂閱者.",
    "steps": [
      {
        "title": "開啟即時聊天設定",
        "description": "點選三個-圓點選單於頂部的即時聊天方框期間串流.",
        "keywords": [
          "僅",
          ""
        ]
      },
      {
        "title": "轉動於僅模式 & 最小時長",
        "description": "選擇僅與設定最小 (例如作為10分鐘或1天).",
        "keywords": [
          "訂閱",
          "聊天"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "社群到即時聊天",
    "summary": "社群權限到移除訊息或.",
    "steps": [
      {
        "title": "新增使用者帳號到清單",
        "description": "前往創作者工作室 > 設定 > 社群 >.",
        "keywords": [
          "聊天",
          "圖示"
        ]
      },
      {
        "title": "選擇標準或管理",
        "description": "貼上他們的頻道網址或 @帳號。管理員的名稱旁會在直播聊天中顯示特殊的藍色徽章。",
        "keywords": [
          "徽章",
          ""
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "使用 [] 標籤與劇集",
    "summary": "保護觀眾誰有不最新劇集尚未由詳細資訊使用.",
    "steps": [
      {
        "title": "開始留言使用 [] 標籤",
        "description": "類型 [] 於的您的留言之前撰寫最近動畫或詳細資訊.",
        "keywords": [
          "劇透標籤",
          "社群"
        ]
      },
      {
        "title": "文字自動直到",
        "description": "您的留言後面到-顯示因此觀眾是不.",
        "keywords": [
          "",
          "點選到顯示"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "啟用劇透在留言 & 彈幕",
    "summary": "自動隱藏留言與已封鎖關鍵字當上於動畫系列.",
    "steps": [
      {
        "title": "開啟隱私權 & 社群設定",
        "description": "前往設定 > 隱私權 & 資料 > 劇透篩選.",
        "keywords": [
          "劇透",
          ""
        ]
      },
      {
        "title": "轉動於劇透-免費模式",
        "description": "切換於隱藏劇透留言因此您選擇顯示他們.",
        "keywords": [
          "隱藏",
          "留言"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "新增內部留言",
    "summary": "連結精確在您的留言因此可以跳躍直到該在一個點選.",
    "steps": [
      {
        "title": "類型 MM: 時間在您的留言",
        "description": "時間戳記讚03:45或12:08內部您的留言文字.",
        "keywords": [
          "留言",
          "格式 03:45"
        ]
      },
      {
        "title": "貼文到轉換到連結",
        "description": "庫羅影片轉動時間戳記到連結以影片播放器.",
        "keywords": [
          "連結",
          "跳躍"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "大膽,, 與文字在留言",
    "summary": "金鑰指向在動畫或使用文字.",
    "steps": [
      {
        "title": "包裹使用",
        "description": "包裹文字使用 (*大膽*), (__), 或 (-).",
        "keywords": [
          "文字",
          "大膽"
        ]
      },
      {
        "title": "貼文與驗證樣式",
        "description": "一次, 您的留言顯示使用.",
        "keywords": [
          "留言樣式",
          "查看"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "登出與隱藏使用者從您的頻道",
    "summary": "保持由隱藏使用者因此他們的留言無更長於您的影片.",
    "steps": [
      {
        "title": "點選三個圓點於留言",
        "description": "開啟下一個到使用者傳送垃圾訊息或.",
        "keywords": [
          "封鎖使用者",
          "隱藏使用者"
        ]
      },
      {
        "title": "選擇隱藏使用者從頻道",
        "description": "選擇隱藏使用者從頻道. 留言不可見到其他觀眾於您的影片.",
        "keywords": [
          "頻道隱藏",
          "社群安全"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "傳送塔科吉祥物在即時聊天 & 留言",
    "summary": "顯示您的使用官方的塔科, 可愛, 使用12.",
    "steps": [
      {
        "title": "點選圖示在訊息",
        "description": "內部留言或即時聊天列, 點選圖示於右側側.",
        "keywords": [
          "塔科",
          "吉祥物"
        ]
      },
      {
        "title": "選擇塔科與傳送",
        "description": "選擇例如作為愛,, 上, 或到放下他們到聊天.",
        "keywords": [
          "塔科",
          "即時聊天"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "以 @帳號標籤提及創作者或使用者",
    "summary": "標籤朋友或創作者在因此他們接收回覆通知.",
    "steps": [
      {
        "title": "輸入 @ 後接帳號名稱",
        "description": "撰寫留言或回覆時，輸入 @ 後接使用者名稱的前幾個字母。",
        "keywords": [
          "",
          "@handle"
        ]
      },
      {
        "title": "選擇帳號從",
        "description": "點選帳號在清單到連結通知正確地.",
        "keywords": [
          "",
          "標籤通知"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "自訂彈幕與螢幕 (頂部/底部)",
    "summary": "樣式您的彈幕訊息作為頂部/底部字幕以或特別.",
    "steps": [
      {
        "title": "點選圖示旁邊彈幕",
        "description": "當彈幕留言下方播放器, 點選色彩圖示.",
        "keywords": [
          "彈幕",
          "文字"
        ]
      },
      {
        "title": "選擇色彩與顯示模式",
        "description": "選擇文字色彩 (,, 櫻花,) 與選擇捲動, 頂部, 或底部模式.",
        "keywords": [
          "",
          "櫻花",
          "顯示模式"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "留言以查看在創作者工作室",
    "summary": "留言包含連結或條款是直到您核准或移除他們.",
    "steps": [
      {
        "title": "開啟留言在創作者工作室",
        "description": "前往創作者工作室 > 社群 > 以查看分頁.",
        "keywords": [
          "以查看",
          "佇列"
        ]
      },
      {
        "title": ", 刪除, 或作為垃圾訊息",
        "description": "點選到留言或圖示到移除它.",
        "keywords": [
          "留言",
          "刪除垃圾訊息"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "啟用或停用留言於特定影片",
    "summary": "創作者可以暫停留言於影片或需要之前.",
    "steps": [
      {
        "title": "開啟影片詳細資訊在工作室",
        "description": "選擇影片在創作者工作室 > 內容與開啟留言 &.",
        "keywords": [
          "停用留言",
          ""
        ]
      },
      {
        "title": "選擇留言可見度政策",
        "description": "選擇所有, 握住留言, 握住所有, 或停用留言.",
        "keywords": [
          "握住所有",
          "影片設定"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "留言由頂部或最新第一",
    "summary": "切換留言到閱讀頂部- 或即時.",
    "steps": [
      {
        "title": "點選由在留言頁首",
        "description": "下方影片播放器, 點選圖示旁邊留言.",
        "keywords": [
          "留言",
          "頂部對比最新"
        ]
      },
      {
        "title": "選擇頂部留言或最新第一",
        "description": "選擇最新第一到查看留言在訂購.",
        "keywords": [
          "",
          "頂部"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "與分享5–60秒影片剪輯",
    "summary": "轉動或動畫場景到5–60秒剪輯.",
    "steps": [
      {
        "title": "點選 (剪輯) 按鈕下方播放器",
        "description": "當觀看影片, 捲動操作下方標題與點選建立剪輯.",
        "keywords": [
          "建立剪輯",
          ""
        ]
      },
      {
        "title": "選擇時間, 新增標題, 與分享",
        "description": "設定時長之間5與60秒, 標題您的剪輯, 與點選分享剪輯.",
        "keywords": [
          "剪輯連結",
          "60-秒"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "如何讚與不喜歡影響推薦",
    "summary": "讚與不喜歡您的首頁推薦當提供私人創作者意見回饋.",
    "steps": [
      {
        "title": "點選上到儲存到已按讚影片",
        "description": "影片您讚是自動已儲存到您的已按讚影片播放清單在媒體庫.",
        "keywords": [
          "已按讚影片",
          "讚按鈕"
        ]
      },
      {
        "title": "不喜歡私人",
        "description": "不喜歡計數保留私人以創作者在工作室與是已隱藏.",
        "keywords": [
          "私人意見回饋",
          "不喜歡"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "管理留言回覆與社群通知",
    "summary": "選擇接收提醒以回覆,, 或社群從已訂閱頻道.",
    "steps": [
      {
        "title": "開啟應用程式通知設定",
        "description": "點選圖示, 然後點選圖示於通知頁面.",
        "keywords": [
          "回覆",
          "通知"
        ]
      },
      {
        "title": "切換通知",
        "description": "切換我的留言,, 與社群作為.",
        "keywords": [
          "",
          "社群"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "新增自訂已封鎖以即時聊天",
    "summary": "自動篩選外部連結, 垃圾訊息, 與使用.",
    "steps": [
      {
        "title": "開啟已封鎖在社群設定",
        "description": "前往創作者工作室 > 設定 > 社群 > 篩選.",
        "keywords": [
          "已封鎖",
          "篩選"
        ]
      },
      {
        "title": "分離關鍵字由與啟用封鎖連結",
        "description": "輸入已封鎖條款與啟用封鎖在新留言.",
        "keywords": [
          "封鎖",
          ""
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "查看如果您的留言",
    "summary": "如果動畫留言是到關鍵字, 您可以提交它以查看.",
    "steps": [
      {
        "title": "檢查留言注意到",
        "description": "開啟系統注意到或留言與查看.",
        "keywords": [
          "留言查看",
          "人工智能篩選"
        ]
      },
      {
        "title": "提交文字申訴到社群支援",
        "description": "使用說明中央形成下方留言 & 彈幕使用的您的訊息.",
        "keywords": [
          "留言申訴",
          "說明中央"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "理解我的庫羅金幣與",
    "summary": "庫羅金幣是庫羅影片' 官方, 於1庫羅金幣 = 1,000 (或 $0.10) 以創作者支援.",
    "steps": [
      {
        "title": "開啟我的庫羅金幣錢包",
        "description": "開啟導覽側邊欄或側邊欄與選擇我的庫羅金幣.",
        "keywords": [
          "我的庫羅金幣",
          ""
        ]
      },
      {
        "title": "已啟用餘額與紀錄",
        "description": "於錢包, 查看總計庫羅金幣, 可提領餘額, 與餘額下方查看.",
        "keywords": [
          "總計庫羅金幣",
          "可提領餘額"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "如何頂部上庫羅金幣從錢包頁面",
    "summary": "頂部上您的庫羅金幣餘額使用該包含金幣以傳送與到貴賓頻道.",
    "steps": [
      {
        "title": "點選金幣在錢包",
        "description": "開啟我的庫羅金幣頁面與點選金幣按鈕.",
        "keywords": [
          "頂部上",
          "金幣"
        ]
      },
      {
        "title": "選擇金幣與付款",
        "description": "選擇您的, 選擇 QRIS 或付款, 與確認.",
        "keywords": [
          "金幣",
          "庫羅金幣"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "使用動態QRIS碼儲值付款指南",
    "summary": "庫羅影片' QRIS 系統產生獨特 QR 代碼每相容使用印尼語與.",
    "steps": [
      {
        "title": "在結帳時選擇QRIS",
        "description": "在頂部上付款, 選擇 QRIS 到產生 QR 代碼使用精確.",
        "keywords": [
          "QRIS",
          "QR"
        ]
      },
      {
        "title": "或儲存 QR 圖片之前",
        "description": "QR 代碼使用您的手機或應用程式在內付款倒數.",
        "keywords": [
          "",
          "付款視窗"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "如何頂部上使用 GoPay 錢包",
    "summary": "完整庫羅金幣頂部- 快速使用 GoPay 帳號已連結於您的安卓手機.",
    "steps": [
      {
        "title": "選擇 GoPay 從付款",
        "description": "在庫羅影片金幣螢幕, 選擇 GoPay 與點選繼續付款.",
        "keywords": [
          "GoPay",
          "付款"
        ]
      },
      {
        "title": "使用您的個人識別碼",
        "description": "確認與輸入您的 GoPay 個人識別碼直到狀態更新到已完成.",
        "keywords": [
          "GoPay 個人識別碼",
          "確認"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "如何頂部上使用 DANA 錢包",
    "summary": "使用您的 DANA 餘額或已連結卡片內部 DANA 購買庫羅金幣使用已隱藏.",
    "steps": [
      {
        "title": "選擇 DANA 付款",
        "description": "點選 DANA 在我的庫羅金幣付款.",
        "keywords": [
          "DANA",
          ""
        ]
      },
      {
        "title": "驗證手機號碼與 DANA 個人識別碼",
        "description": "追蹤保護到 DANA 與確認您的個人識別碼到接收金幣立即.",
        "keywords": [
          "DANA 個人識別碼",
          "金幣"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "如何頂部上使用 OVO 錢包",
    "summary": "以庫羅金幣使用您的手機號碼透過 OVO 推動通知.",
    "steps": [
      {
        "title": "選擇 OVO 與輸入已註冊手機號碼",
        "description": "選擇 OVO 於付款螢幕與輸入手機號碼已連結到您的 OVO 帳號.",
        "keywords": [
          "OVO",
          "推動通知"
        ]
      },
      {
        "title": "付款在 OVO 應用程式在內60秒",
        "description": "開啟 OVO 推動提醒於您的手機與點選之前60-秒.",
        "keywords": [
          "確認 OVO",
          "60 秒"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "如何頂部上使用與",
    "summary": "支援您的喜愛動畫創作者無縫使用您的或餘額直接從錢包.",
    "steps": [
      {
        "title": "選擇或",
        "description": "在庫羅金幣頂部上形成, 點選或與按下現在.",
        "keywords": [
          "",
          ""
        ]
      },
      {
        "title": "完整付款在已連結錢包應用程式",
        "description": "輸入您的安全性個人識別碼與返回到庫羅影片到看見您的已更新餘額.",
        "keywords": [
          "安全性個人識別碼",
          "餘額更新"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "傳送與支援期間即時",
    "summary": "顯示到與動畫創作者期間即時使用庫羅金幣.",
    "steps": [
      {
        "title": "點選禮物圖示在即時聊天",
        "description": "當觀看即時串流或首播, 點選圖示旁邊即時聊天輸入.",
        "keywords": [
          "禮物",
          "即時聊天"
        ]
      },
      {
        "title": "選擇禮物與確認傳送",
        "description": "選擇在庫羅金幣與點選傳送. 特別遊玩於螢幕以每個人觀看.",
        "keywords": [
          "傳送禮物",
          "創作者支援"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "傳送彈幕訊息在影片 & 即時",
    "summary": "彈幕您的提問或大喊-外出到頂部的聊天使用鮮豔背景.",
    "steps": [
      {
        "title": "選擇訊息在支援選單",
        "description": "點選庫羅金幣圖示在即時聊天列與選擇彈幕 / 訊息.",
        "keywords": [
          "彈幕",
          "訊息"
        ]
      },
      {
        "title": "訊息, 選擇色彩, 與傳送",
        "description": "更高庫羅金幣保留您的訊息於頂部的聊天以更長.",
        "keywords": [
          "色彩",
          "個人識別碼訊息"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "到貴賓頻道",
    "summary": "解鎖僅影片, 旁邊您的名稱, 與獨家創作者打包透過.",
    "steps": [
      {
        "title": "點選加入按鈕於頻道頁面",
        "description": "您的喜愛 ' 頻道與點選加入下一個到訂閱按鈕.",
        "keywords": [
          "貴賓會員",
          "加入按鈕"
        ]
      },
      {
        "title": "選擇貴賓與確認使用庫羅金幣",
        "description": "查看每 ' 與確認使用您的庫羅金幣餘額.",
        "keywords": [
          "貴賓",
          "僅影片"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "以庫羅影片創作者",
    "summary": "學習, 觀看-, 與政策到啟用庫羅金幣.",
    "steps": [
      {
        "title": "1,000與觀看-小時",
        "description": "至少1,000訂閱者沿著使用4,000觀看小時或3庫羅短片在90天.",
        "keywords": [
          "",
          "4,000 觀看小時"
        ]
      },
      {
        "title": "以查看在工作室分頁",
        "description": "啟用雙重驗證, 已啟用政策, 與點選現在在工作室分頁.",
        "keywords": [
          "查看",
          "創作者工作室"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "可提領餘額對比. 餘額下方查看",
    "summary": "理解為何或顯示作為下方查看之前移動到可提領餘額.",
    "steps": [
      {
        "title": "檢查餘額在我的庫羅金幣",
        "description": "檢查兩個餘額: 可提領庫羅金幣與庫羅金幣下方查看.",
        "keywords": [
          "下方查看",
          "安全性清除"
        ]
      },
      {
        "title": "等待以72-小時安全性清除視窗",
        "description": "新創作者驗證以1–3天之前到可提領餘額.",
        "keywords": [
          "驗證",
          "就緒到"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "庫羅金幣餘額到本機帳號",
    "summary": "外出您的庫羅金幣創作者直接到您的帳號在內1天.",
    "prerequisites": "可提領餘額最小與驗證是完整.",
    "steps": [
      {
        "title": "點選在我的庫羅金幣",
        "description": "開啟我的庫羅金幣與點選按鈕.",
        "keywords": [
          "",
          "登出"
        ]
      },
      {
        "title": "輸入金幣與帳號",
        "description": "選擇您的 (,,,,.), 輸入帳號已註冊下方您的自己名稱, 與確認.",
        "keywords": [
          "帳號",
          "清除"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "庫羅金幣餘額到已驗證",
    "summary": "在到, 創作者可以外出直接到 GoPay, DANA, 或 OVO.",
    "steps": [
      {
        "title": "選擇在形成",
        "description": "於我的庫羅金幣螢幕, 切換.",
        "keywords": [
          "",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "驗證帳號手機號碼",
        "description": "確保您的帳號是完全已驗證/ 因此限制是不已拒絕.",
        "keywords": [
          "已驗證錢包",
          "手機號碼"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "創作者身分驗證 () 之前第一",
    "summary": "身分驗證保護創作者反對未授權與使用.",
    "steps": [
      {
        "title": "開啟形成在錢包設定",
        "description": "前往我的庫羅金幣 > 創作者身分驗證.",
        "keywords": [
          "創作者",
          "安全性"
        ]
      },
      {
        "title": "上傳清晰識別碼",
        "description": "您的識別碼卡片或在明亮沿著使用快速檢查. 完整在內24小時.",
        "keywords": [
          "識別碼驗證",
          "檢查"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "交易紀錄與官方",
    "summary": "音軌所有與庫羅金幣由月與開啟完整使用訂購.",
    "steps": [
      {
        "title": "選擇月下方庫羅金幣摘要",
        "description": "於我的庫羅金幣頁面, 點選月或查看所有到檢查您的完整.",
        "keywords": [
          "紀錄",
          "篩選"
        ]
      },
      {
        "title": "點選任何交易到查看",
        "description": "點選任何到開啟官方交易使用完整訂購識別碼與狀態.",
        "keywords": [
          "官方",
          "號碼"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "待處理庫羅金幣或餘額",
    "summary": "如果您的或是但您的庫羅金幣餘額 ' 已更新尚未, 追蹤這些同步檢查.",
    "steps": [
      {
        "title": "等待5分鐘與重新整理錢包頁面",
        "description": "我的庫羅金幣與檢查訂購號碼在您的紀錄.",
        "keywords": [
          "餘額",
          "待處理"
        ]
      },
      {
        "title": "支援使用您的付款",
        "description": "如果金幣 ' 之後15分鐘, 提交訂購號碼與付款透過說明中央.",
        "keywords": [
          "付款",
          "支援"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "政策與未授權交易",
    "summary": "學習哪個金幣以與如何檢舉未授權帳號收費.",
    "steps": [
      {
        "title": "確認金幣",
        "description": "請求可能是在內48小時的金幣餘額.",
        "keywords": [
          "庫羅金幣",
          "48 小時"
        ]
      },
      {
        "title": "提交在說明中央",
        "description": "包含交易識別碼與因此我們的團隊可以查看.",
        "keywords": [
          "交易識別碼",
          "團隊"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "理解最小, 清除, 與",
    "summary": "查看最小與或之前.",
    "steps": [
      {
        "title": "檢查摘要之前確認",
        "description": "形成打破下,, 與之前.",
        "keywords": [
          "最小",
          "清除"
        ]
      },
      {
        "title": "50庫羅金幣最小",
        "description": "確保您的可提領餘額是至少50庫羅金幣 ( 50,000 / $5.00) 到啟用.",
        "keywords": [
          "50 庫羅金幣",
          ""
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "啟用交易安全性個人識別碼以我的庫羅金幣",
    "summary": "新增6位數字個人識別碼之前傳送高-值, 金幣, 或創作者.",
    "steps": [
      {
        "title": "開啟錢包安全性設定",
        "description": "點選圖示在我的庫羅金幣與選擇設定錢包個人識別碼.",
        "keywords": [
          "錢包個人識別碼",
          "交易安全性"
        ]
      },
      {
        "title": "設定獨特6位數字個人識別碼",
        "description": "選擇6位數字與到保留您的餘額已保護.",
        "keywords": [
          "6位數字個人識別碼",
          "餘額"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "理解收益分享與支援",
    "summary": "庫羅影片提供創作者分享跨越影片, 貴賓, 與庫羅金幣.",
    "steps": [
      {
        "title": "查看收益分割在工作室",
        "description": "開啟創作者工作室 > 檢查精確分割以每串流.",
        "keywords": [
          "收益分享",
          ""
        ]
      },
      {
        "title": "每日收益",
        "description": "更新每個24小時與順利於結束的每月.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "與傳送獨家動畫從社群",
    "summary": "庫羅金幣到解鎖動畫跨越留言與即時於庫羅影片.",
    "steps": [
      {
        "title": "開啟從",
        "description": "點選圖示在留言與按下 (+) 按鈕到瀏覽進階打包.",
        "keywords": [
          "獨家",
          "社群"
        ]
      },
      {
        "title": "使用庫羅金幣與下載打包",
        "description": "選擇您的喜愛打包, 確認庫羅金幣, 與開始使用他們.",
        "keywords": [
          "",
          "金幣"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "管理已啟用貴賓與自動-",
    "summary": "查看所有已啟用頻道與轉動關閉接下來- 隨時無需.",
    "steps": [
      {
        "title": "開啟貴賓在您的錢包",
        "description": "前往我的庫羅金幣 > 已啟用或開啟分頁於您的個人檔案.",
        "keywords": [
          "管理",
          "自動-"
        ]
      },
      {
        "title": "選擇取消",
        "description": "點選頻道與選擇停用自動-. 您的貴賓保留已啟用透過結束的目前.",
        "keywords": [
          "取消貴賓",
          ""
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "切換錢包顯示之間與",
    "summary": "庫羅金幣自動適應到您的應用程式語言與.",
    "steps": [
      {
        "title": "檢查在我的庫羅金幣",
        "description": "點選 () 圖示在我的庫羅金幣到查看的1,000與 $0.10每金幣.",
        "keywords": [
          "",
          ""
        ]
      },
      {
        "title": "變更語言或在設定",
        "description": "切換之間英語與印尼語在設定 > 顯示 & 語言到更新主要顯示.",
        "keywords": [
          "",
          "設定"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "季節活動與庫羅金幣",
    "summary": "官方從社群或創作者到庫羅金幣.",
    "steps": [
      {
        "title": "開啟代碼在我的庫羅金幣",
        "description": "捲動下我的庫羅金幣與點選代碼.",
        "keywords": [
          "代碼",
          "活動"
        ]
      },
      {
        "title": "輸入官方代碼與",
        "description": "輸入代碼之前季節視窗關閉.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "免費庫羅金幣與連結",
    "summary": "保護您的帳號由永不或一次性密碼於免費庫羅金幣.",
    "steps": [
      {
        "title": "的與",
        "description": "庫羅團隊永不庫羅金幣透過外部詢問以您的憑證或驗證.",
        "keywords": [
          "",
          "金幣"
        ]
      },
      {
        "title": "檢舉帳號到安全性",
        "description": "立即檢舉垃圾訊息留言金幣與變更您的密碼如果您任何連結.",
        "keywords": [
          "檢舉",
          "錢包安全性"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "如何建立新動畫播放清單與新增影片",
    "summary": "開啟, 喜愛劇集, 或到播放清單.",
    "steps": [
      {
        "title": "點選儲存於播放器或影片卡片",
        "description": "選擇儲存 / 新增到播放清單圖示下方播放器或內部影片卡片三個-圓點選單.",
        "keywords": [
          "建立播放清單",
          "儲存影片"
        ]
      },
      {
        "title": "點選 + 新播放清單與輸入標題",
        "description": "輸入播放清單名稱, 選擇隱私權 (公開, 不公開, 或私人), 與點選建立.",
        "keywords": [
          "新播放清單",
          "播放清單隱私權"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "播放清單影片與設定自訂覆蓋縮圖",
    "summary": "劇集或設定您的最佳影片影格作為播放清單覆蓋縮圖.",
    "steps": [
      {
        "title": "開啟播放清單詳細資訊在媒體庫",
        "description": "前往播放清單從側邊欄與開啟播放清單您希望到編輯.",
        "keywords": [
          "影片",
          "播放清單詳細資訊"
        ]
      },
      {
        "title": "拖曳旁邊影片到",
        "description": "按下與拖曳兩個-行帳號旁邊任何項目到, 或選擇設定作為播放清單縮圖從三個-圓點選單.",
        "keywords": [
          "拖曳與放下",
          "播放清單縮圖"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "朋友到管理播放清單",
    "summary": "播放清單允許多個使用者到新增音樂影片或動畫推薦到相同已分享清單.",
    "steps": [
      {
        "title": "開啟編輯播放清單設定與啟用",
        "description": "點選圖示於您的播放清單與開啟.",
        "keywords": [
          "播放清單",
          "朋友"
        ]
      },
      {
        "title": "分享連結",
        "description": "切換可以新增影片於與複製連結到傳送到朋友.",
        "keywords": [
          "連結",
          ""
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "使用觀看更晚到儲存影片以您的佇列",
    "summary": "快速影片於首頁到觀看更晚因此您做不輸掉音軌的他們當.",
    "steps": [
      {
        "title": "點選圖示或三個- 選單",
        "description": "開啟三個-圓點選單於任何影片卡片與選擇儲存到觀看更晚.",
        "keywords": [
          "觀看更晚",
          "儲存佇列"
        ]
      },
      {
        "title": "清晰已觀看影片",
        "description": "開啟觀看更晚與選擇移除已觀看影片到保留您的.",
        "keywords": [
          "移除已觀看",
          "觀看佇列"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "播放自動從哪裡您左側關閉",
    "summary": "庫羅影片記得您的最後播放因此影片繼續右側哪裡您左側關閉當.",
    "steps": [
      {
        "title": "檢查列在影片",
        "description": "部分影片顯示列沿著底部邊緣的縮圖.",
        "keywords": [
          "繼續播放",
          "最後"
        ]
      },
      {
        "title": "點選影片到繼續自動",
        "description": "影片從首頁或紀錄到選擇上立即從已儲存.",
        "keywords": [
          "列",
          "繼續"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "管理您的已按讚影片清單與由類別",
    "summary": "在一個已整理好的媒體庫頁面中，重溫您按讚的每一部動畫音樂視頻、原聲音樂或評論。",
    "steps": [
      {
        "title": "開啟已按讚影片在媒體庫",
        "description": "點選已按讚影片在側邊欄或導覽側邊欄.",
        "keywords": [
          "已按讚影片",
          "媒體庫"
        ]
      },
      {
        "title": "播放所有或",
        "description": "點選播放所有或播放透過您的.",
        "keywords": [
          "播放所有",
          ""
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "下載播放清單離線以長",
    "summary": "儲存時間之前或訓練由下載播放清單的劇集在點選.",
    "steps": [
      {
        "title": "開啟播放清單到下載",
        "description": "開啟任何播放清單頁面包含離線- 影片.",
        "keywords": [
          "下載播放清單",
          ""
        ]
      },
      {
        "title": "點選下載在播放清單頁首",
        "description": "點選向下圖示於頂部的播放清單與選擇您的解析度.",
        "keywords": [
          "離線解析度",
          "下載"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "離線下載到僅",
    "summary": "大劇集下載從資料由下載到.",
    "steps": [
      {
        "title": "開啟應用程式下載設定",
        "description": "前往個人檔案 > 下載與點選設定圖示在頂部右側.",
        "keywords": [
          "僅",
          "下載設定"
        ]
      },
      {
        "title": "啟用下載上方僅",
        "description": "切換於下載上方僅因此暫停自動於資料.",
        "keywords": [
          "自動暫停",
          "儲存資料"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "使用智慧下載到您的",
    "summary": "智慧下載自動儲存劇集或挑選當於.",
    "steps": [
      {
        "title": "啟用智慧下載在下載",
        "description": "開啟下載 > 設定與轉動於智慧下載.",
        "keywords": [
          "智慧下載",
          "自動"
        ]
      },
      {
        "title": "設定最大儲存空間上限",
        "description": "設定儲存空間帽子 (例如作為2或5) 因此您的裝置儲存空間永不填入上.",
        "keywords": [
          "儲存空間帽子",
          "裝置儲存空間"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "離線影片之後30天",
    "summary": "離線已儲存影片需要網路檢查每個30天到驗證.",
    "steps": [
      {
        "title": "連接到已啟用網路連線",
        "description": "連接您的手機到或手機資料以少數秒與庫羅影片.",
        "keywords": [
          "離線",
          "30 天"
        ]
      },
      {
        "title": "開啟下載以自動",
        "description": "您的下載清單自動重新整理離線播放以另一個30天.",
        "keywords": [
          "",
          "下載"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "特定已下載影片或離線儲存空間",
    "summary": "免費上安卓儲存空間太空由已下載影片您有已經已完成觀看.",
    "steps": [
      {
        "title": "開啟下載頁面",
        "description": "前往個人檔案 > 下載到查看檔案大小的每已儲存影片.",
        "keywords": [
          "刪除下載",
          "免費儲存空間"
        ]
      },
      {
        "title": "點選三個圓點與選擇移除從下載",
        "description": "您可以也點選刪除所有下載在下載設定清晰所有已儲存檔案於一次.",
        "keywords": [
          "檔案大小",
          "刪除所有"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "標準對比. 高清畫質以離線下載",
    "summary": "餘額下載檔案大小反對可用裝置儲存空間之前儲存影片離線.",
    "steps": [
      {
        "title": "開啟下載畫質設定",
        "description": "前往下載 > 設定 > 下載畫質.",
        "keywords": [
          "下載畫質",
          "480 對比 720"
        ]
      },
      {
        "title": "選擇詢問每時間或設定預設畫質",
        "description": "選擇480以檔案 (~120 MB 每劇集) 或720/1080以高清播放.",
        "keywords": [
          "大小",
          "詢問每時間"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "管理已訂閱頻道與發布通知",
    "summary": "管理動畫頻道您追蹤與選擇哪個傳送提醒於新上傳.",
    "steps": [
      {
        "title": "開啟訂閱與點選所有",
        "description": "開啟訂閱與點選所有或管理於頂部右側的您的頻道.",
        "keywords": [
          "訂閱",
          "通知"
        ]
      },
      {
        "title": "選擇所有,, 或無於圖示",
        "description": "點選圖示旁邊每頻道到自訂上傳通知.",
        "keywords": [
          "所有通知",
          "管理頻道"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "訂閱動態由長影片, 短片, 或即時",
    "summary": "使用篩選於訂閱到於完整劇集無需在短剪輯.",
    "steps": [
      {
        "title": "開啟訂閱頁面",
        "description": "點選訂閱在導覽.",
        "keywords": [
          "訂閱篩選",
          "長影片"
        ]
      },
      {
        "title": "點選篩選上方影片動態",
        "description": "選擇今天, 繼續觀看,, 即時, 或.",
        "keywords": [
          "",
          "篩選"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "影片從觀看紀錄無需清除一切",
    "summary": "移除影片因此他們做不影響您的首頁動畫推薦.",
    "steps": [
      {
        "title": "開啟觀看紀錄",
        "description": "開啟個人檔案或側邊欄與選擇紀錄.",
        "keywords": [
          "移除紀錄",
          "項目"
        ]
      },
      {
        "title": "點選三個圓點與選擇移除從觀看紀錄",
        "description": "影片是立即從您的紀錄與從推薦.",
        "keywords": [
          "乾淨推薦",
          "三個- 選單"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "啟用觀看打破",
    "summary": "保護您的眼睛期間動畫使用自動打破於所選.",
    "steps": [
      {
        "title": "開啟時間已觀看設定在個人檔案",
        "description": "前往設定 > 顯示 & 應用程式 > 提醒到打破.",
        "keywords": [
          "觀看打破",
          ""
        ]
      },
      {
        "title": "設定打破提醒",
        "description": "選擇每個30, 60, 或90分鐘. 播放暫停到顯示打破提醒.",
        "keywords": [
          "打破",
          ""
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "就寢提醒",
    "summary": "設定開始與結束因此庫羅影片提醒您到包裹上觀看.",
    "steps": [
      {
        "title": "開啟就寢提醒設定",
        "description": "前往設定 > 顯示 & 應用程式 > 提醒當它是就寢.",
        "keywords": [
          "就寢提醒",
          "排程"
        ]
      },
      {
        "title": "設定開始時間與等待直到影片",
        "description": "輸入您的小時與啟用等待直到影片完成之前提醒.",
        "keywords": [
          "等待直到完成",
          "就寢小時"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "新增影片到播放清單於一次",
    "summary": "一個影片到音樂與從對話框.",
    "steps": [
      {
        "title": "開啟儲存到播放清單對話框",
        "description": "點選儲存下方播放器或在影片卡片選單.",
        "keywords": [
          "播放清單",
          ""
        ]
      },
      {
        "title": "檢查所有播放清單",
        "description": "選擇旁邊每個播放清單您想要, 然後接近.",
        "keywords": [
          "選擇播放清單",
          "儲存"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "搜尋以特定影片內部長觀看紀錄",
    "summary": "尋找影片您無需手動透過的.",
    "steps": [
      {
        "title": "開啟紀錄與點選搜尋紀錄列",
        "description": "前往紀錄與點選搜尋觀看紀錄於頂部.",
        "keywords": [
          "搜尋紀錄",
          "日期篩選"
        ]
      },
      {
        "title": "類型動畫標題或創作者關鍵字",
        "description": "清單到顯示過去影片.",
        "keywords": [
          "紀錄關鍵字",
          "尋找影片"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "分享公開播放清單到與媒體",
    "summary": "分享您的清單的最佳動畫開啟使用朋友透過乾淨播放清單連結.",
    "steps": [
      {
        "title": "設定播放清單隱私權到公開或不公開",
        "description": "開啟您的播放清單與驗證它是不設定私人因此可以查看它.",
        "keywords": [
          "分享播放清單",
          "公開"
        ]
      },
      {
        "title": "點選分享在播放清單頁首",
        "description": "點選分享圖示與複製連結或傳送直接到.",
        "keywords": [
          "複製連結",
          "動畫"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "儲存另一個創作者’ 播放清單到您的媒體庫",
    "summary": "追蹤播放清單從其他頻道因此新劇集自動在您的媒體庫.",
    "steps": [
      {
        "title": "開啟播放清單於創作者’ 頻道",
        "description": "選擇播放清單分頁於任何頻道頁面與開啟播放清單您想要.",
        "keywords": [
          "儲存播放清單",
          "媒體庫"
        ]
      },
      {
        "title": "點選新增 (+) 儲存到媒體庫",
        "description": "點選儲存播放清單因此它可存取在您的媒體庫選單.",
        "keywords": [
          "媒體庫",
          "自動更新"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "修復離線下載於0% 或已暫停",
    "summary": "如果下載已啟用連線, 重新整理與檢查裝置儲存空間與設定.",
    "steps": [
      {
        "title": "檢查僅設定與免費儲存空間",
        "description": "製作僅是不下載與驗證於最少500 MB 免費太空.",
        "keywords": [
          "佇列",
          "下載 0%"
        ]
      },
      {
        "title": "暫停與繼續下載佇列",
        "description": "點選項目在下載, 選擇暫停然後繼續, 或移除與下載.",
        "keywords": [
          "暫停與繼續",
          "下載"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "使用時間已觀看卡片到音軌",
    "summary": "查看每日與每週總計觀看時長直接從您的個人檔案選單.",
    "steps": [
      {
        "title": "開啟時間已觀看在個人檔案分頁",
        "description": "開啟個人檔案分頁，選擇「觀看時間」。",
        "keywords": [
          "時間已觀看",
          "每日"
        ]
      },
      {
        "title": "查看最後7天",
        "description": "檢查您的每日平均觀看分鐘與調整打破從相同螢幕.",
        "keywords": [
          "每週",
          "時間控制"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "本機下載快速當完全離線",
    "summary": "使用快速到您的下載頁面甚至當您的裝置有網路.",
    "steps": [
      {
        "title": "開啟庫羅影片當離線",
        "description": "當已中斷, 應用程式顯示離線橫幅使用按鈕到下載.",
        "keywords": [
          "模式",
          "離線"
        ]
      },
      {
        "title": "點選開啟下載",
        "description": "選擇任何已儲存影片到播放立即使用高清畫質與本機字幕.",
        "keywords": [
          "播放離線",
          "本機字幕"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "如何啟用兩步驟驗證 (雙重驗證) 使用一次性密碼",
    "summary": "兩個- 驗證保護您的庫羅影片帳號從未授權存取由一次性密碼代碼每當登入從新裝置.",
    "prerequisites": "應用程式 (谷歌 /) 或已啟用手機手機號碼.",
    "notes": "您的備份在安全在您曾經輸掉存取您的裝置.",
    "steps": [
      {
        "title": "開啟隱私權 & 安全性選單",
        "description": "前往設定 > 帳號安全性 > 兩步驟驗證.",
        "keywords": [
          "設定",
          "帳號安全性",
          "2-步驟驗證"
        ]
      },
      {
        "title": "連結您的應用程式",
        "description": "秘密 QR 代碼或輸入金鑰到您的應用程式.",
        "keywords": [
          "秘密 QR 代碼",
          "谷歌"
        ]
      },
      {
        "title": "驗證您的第一6位數字代碼",
        "description": "輸入6位數字代碼在您的應用程式到確認帳號.",
        "keywords": [
          "6位數字一次性密碼",
          "確認"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "管理觀看紀錄, 搜尋紀錄, 與播放清單隱私權",
    "summary": "庫羅影片給予您完整控制上方您的紀錄資料到保留您的動畫觀看私人.",
    "notes": "清除您的觀看紀錄重設影片推薦於您的首頁動態.",
    "steps": [
      {
        "title": "開啟紀錄設定",
        "description": "開啟觀看紀錄從您的個人檔案, 然後點選按鈕在右上方角落.",
        "keywords": [
          "觀看紀錄",
          ""
        ]
      },
      {
        "title": "暫停或清晰紀錄",
        "description": "選擇暫停觀看紀錄到觀看無需錄製, 或清晰所有紀錄到擦拭您的觀看.",
        "keywords": [
          "暫停紀錄",
          "清晰所有紀錄"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "管理安卓裝置權限 (相機, 麥克風, 與儲存空間)",
    "summary": "庫羅影片到最少, 僅必要以特定使用者.",
    "notes": "您可以選用隨時無需動畫影片播放在庫羅影片.",
    "steps": [
      {
        "title": "開啟應用程式權限設定",
        "description": "前往「設定」>「應用程式權限」（位於庫羅影片內），或開啟安卓系統設定>「應用程式」>庫羅影片>「權限」。",
        "keywords": [
          "應用程式權限",
          "系統設定"
        ]
      },
      {
        "title": "管理相機與麥克風存取",
        "description": "相機與麥克風是僅當錄製上傳在創作者工作室, 拍攝個人檔案相片, 或使用語音搜尋.",
        "keywords": [
          "相機權限",
          "麥克風權限",
          "創作者工作室"
        ]
      },
      {
        "title": "管理媒體與儲存空間存取",
        "description": "儲存空間存取是以儲存離線下載與.",
        "keywords": [
          "儲存空間權限",
          "離線下載"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "與結束已啟用工作階段於其他裝置",
    "summary": "檢查每個手機, 平板, 或瀏覽器目前已登入到您的帳號與裝置立即.",
    "steps": [
      {
        "title": "開啟已啟用工作階段清單在設定",
        "description": "前往設定 > 帳號 & 安全性與捲動到裝置 & 已啟用工作階段面板.",
        "keywords": [
          "啟用中工作階段",
          "裝置"
        ]
      },
      {
        "title": "點選登入登出於任何裝置",
        "description": "點選 /移除圖示下一個到任何裝置, 然後更新您的帳號密碼右側.",
        "keywords": [
          "結束工作階段",
          "變更密碼"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "使用雙重驗證備份如果您輸掉您的手機",
    "summary": "登入到您的帳號甚至如果您的裝置是或由使用8位數字備份復原代碼.",
    "steps": [
      {
        "title": "選擇嘗試另一個於一次性密碼螢幕",
        "description": "當以6位數字雙重驗證代碼, 點選使用備份代碼連結.",
        "keywords": [
          "備份",
          "一次性密碼"
        ]
      },
      {
        "title": "輸入一個的您的已儲存備份",
        "description": "輸入備份代碼, 然後產生新鮮設定內部安全性設定立即.",
        "keywords": [
          "代碼",
          "產生新"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "於模式當觀看",
    "summary": "瀏覽與觀看影片無需在您的觀看紀錄, 搜尋紀錄, 或個人檔案.",
    "steps": [
      {
        "title": "開啟帳號選單或個人檔案分頁",
        "description": "點選您的個人檔案頭像與選擇轉動於模式.",
        "keywords": [
          "模式",
          "私人"
        ]
      },
      {
        "title": "轉動關閉模式當完成",
        "description": "帽子圖示可見在頂部列當已啟用. 點選它隨時到結束私人工作階段.",
        "keywords": [
          "沒有紀錄",
          "私人工作階段"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "設定隱私權以訂閱, 已按讚影片, 與已儲存播放清單",
    "summary": "隱藏您的已訂閱頻道與喜愛播放清單因此僅您可以查看他們.",
    "steps": [
      {
        "title": "開啟隱私權 & 資料在設定",
        "description": "前往設定 > 隱私權 & 資料與尋找公開可見度.",
        "keywords": [
          "訂閱隱私權",
          "私人播放清單"
        ]
      },
      {
        "title": "啟用保持我的私人",
        "description": "切換於保持所有我的私人, 保持已按讚影片私人, 與保持已儲存播放清單私人.",
        "keywords": [
          "隱私權",
          "隱藏"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "啟用受限模式以",
    "summary": "篩選外出, 強烈, 與留言當分享您的裝置使用或.",
    "steps": [
      {
        "title": "前往設定 > 隱私權 & 資料",
        "description": "開啟設定與查看以受限模式選項.",
        "keywords": [
          "受限模式",
          "安全"
        ]
      },
      {
        "title": "轉動於受限模式與鎖定使用個人識別碼",
        "description": "轉動於受限模式切換. 您可以也鎖定此在裝置上因此它是已停用.",
        "keywords": [
          "內容篩選",
          "個人識別碼鎖定"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "管理麥克風權限以語音搜尋",
    "summary": "庫羅影片麥克風僅當您按下語音搜尋按鈕與永不音訊在背景.",
    "steps": [
      {
        "title": "在提示時授予麥克風權限",
        "description": "第一次點選搜尋列中的麥克風圖示時，請在安卓權限提示中選擇「使用應用程式時」。",
        "keywords": [
          "麥克風權限",
          "語音搜尋"
        ]
      },
      {
        "title": "查看或權限",
        "description": "如果先前, 點選開啟應用程式設定在提示或前往透過設定 > 隱私權.",
        "keywords": [
          "權限",
          "安卓權限"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "使用安卓相片無需儲存空間權限",
    "summary": "當個人檔案或, 庫羅影片安卓' 在相片因此應用程式僅圖片您選擇.",
    "steps": [
      {
        "title": "點選圖片上傳在個人檔案或說明中央",
        "description": "點選您的個人檔案頭像當或上傳方框在支援.",
        "keywords": [
          "相片",
          "媒體隱私權"
        ]
      },
      {
        "title": "選擇圖片從安卓系統",
        "description": "僅所選相片是已分享使用應用程式無需存取您的相簿.",
        "keywords": [
          "最少",
          "相簿安全性"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "處理登入從或裝置",
    "summary": "到拿取右側如果您接收安全性提醒關於登入從裝置您 ' 認識.",
    "steps": [
      {
        "title": "點選不在安全性提醒電子郵件",
        "description": "開啟庫羅團隊安全性提醒電子郵件與點選保護我的帳號.",
        "keywords": [
          "",
          "保護帳號"
        ]
      },
      {
        "title": "所有工作階段, 變更密碼, 與驗證雙重驗證",
        "description": "設定新密碼, 結束所有已啟用裝置在設定, 與查看您的.",
        "keywords": [
          "工作階段",
          "驗證雙重驗證"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "頻道或創作者身分",
    "summary": "檢舉到使用您的頻道名稱, 頭像, 與上傳觀眾.",
    "steps": [
      {
        "title": "開啟頻道與點選三個圓點",
        "description": "前往 ' 頻道個人檔案與選擇檢舉使用者.",
        "keywords": [
          "",
          "帳號"
        ]
      },
      {
        "title": "選擇與包含原創頻道連結",
        "description": "包含您的官方頻道連結因此可以驗證與行動反對帳號.",
        "keywords": [
          "驗證",
          "檢舉"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "影片以隱私權或",
    "summary": "如果某人' 影片暴露您的詳細資訊無需 (首頁地址, 手機號碼, 或臉), 檔案隱私權請求.",
    "steps": [
      {
        "title": "影片連結與違規",
        "description": "複製影片連結與精確哪裡您的私人資訊.",
        "keywords": [
          "",
          "隱私權違規"
        ]
      },
      {
        "title": "提交隱私權透過說明中央",
        "description": "選擇安全性 & 隱私權在形成與哪個必須是或.",
        "keywords": [
          "移除",
          "隱私權"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "驗證官方從庫羅團隊安全性",
    "summary": "確認該密碼重設訊息或帳號注意到從庫羅影片' 官方之前任何連結.",
    "steps": [
      {
        "title": "檢查完整地址與 / 驗證",
        "description": "官方庫羅影片是總是從已驗證與將永不詢問以您的密碼.",
        "keywords": [
          "電子郵件",
          "官方"
        ]
      },
      {
        "title": "檢查在- 安全性中央當",
        "description": "連結; 開啟設定直接內部應用程式到驗證帳號狀態.",
        "keywords": [
          "",
          "帳號狀態"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "管理選用位置偏好設定",
    "summary": "位置權限是選用與僅如果您啟用與付款.",
    "steps": [
      {
        "title": "查看位置請求在權限設定",
        "description": "前往設定 > 隱私權 & 資料 > 應用程式權限與檢查位置狀態.",
        "keywords": [
          "位置權限",
          ""
        ]
      },
      {
        "title": "選擇內容手動無需定位系統",
        "description": "您可以總是選擇您的內容手動在設定無需裝置定位系統存取.",
        "keywords": [
          "手動",
          "沒有定位系統"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "管理本機裝置儲存空間 ( & 本地資料庫)",
    "summary": "學習什麼資料是已儲存於您的裝置與如何清晰它隨時以完整隱私權.",
    "steps": [
      {
        "title": "理解什麼資料是",
        "description": "本機儲存空間握住主題, 播放繼續時間戳記, 與個人檔案因此應用程式開啟快速離線.",
        "keywords": [
          "本地資料庫",
          "本機資料"
        ]
      },
      {
        "title": "清晰本機資料在設定",
        "description": "開啟設定 > 儲存空間 & 資料與選擇清晰本機資料到重設網頁檢視/瀏覽器工作階段儲存空間.",
        "keywords": [
          "清晰資料",
          "網頁檢視"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "保護使用控制",
    "summary": "結合受限模式, 紀錄暫停, 與個人識別碼鎖定到保留動畫觀看安全.",
    "steps": [
      {
        "title": "啟用受限模式與裝置鎖定",
        "description": "前往設定 > 隱私權 & 資料, 啟用受限模式, 與鎖定它使用裝置驗證.",
        "keywords": [
          "控制",
          ""
        ]
      },
      {
        "title": "停用自動播放與設定每日螢幕",
        "description": "轉動關閉自動播放與設定打破提醒每個30分鐘到管理每日螢幕時間.",
        "keywords": [
          "螢幕時間",
          "每日"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "停用基於於觀看紀錄",
    "summary": "設定您的隱私權設定因此推薦永不於您的搜尋或觀看紀錄.",
    "steps": [
      {
        "title": "開啟設定 > 隱私權 & 資料",
        "description": "捲動到 & 數據分析於隱私權 & 資料頁面.",
        "keywords": [
          "",
          "資料隱私權"
        ]
      },
      {
        "title": "關閉促銷個人化",
        "description": "切換切換關閉到接收僅使用.",
        "keywords": [
          "停用",
          "隱私權"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "安全的連結在創作者影片",
    "summary": "庫羅影片顯示警告螢幕每當您點選外部連結在或留言.",
    "steps": [
      {
        "title": "檢查於連結螢幕",
        "description": "當外部連結, 檢查完整已顯示在庫羅影片' 提示.",
        "keywords": [
          "連結",
          "警告對話框"
        ]
      },
      {
        "title": "取消如果或官方",
        "description": "點選返回到庫羅影片如果或.",
        "keywords": [
          "",
          "連結"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "帳號安全性以最後30天",
    "summary": "密碼改變, 電子郵件連結更新, 與登入上方過去月.",
    "steps": [
      {
        "title": "前往設定 > 帳號 & 安全性",
        "description": "開啟最近安全性下方帳號 & 安全性分頁.",
        "keywords": [
          "安全性",
          "帳號"
        ]
      },
      {
        "title": "檢查, 裝置類型, 與",
        "description": "驗證該每個已登入安全性匹配您的自己.",
        "keywords": [
          "安全性",
          "紀錄"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "官方版權注意到 ()",
    "summary": "可以提交注意到如果他們的原創影片工作是在完整無需授權.",
    "steps": [
      {
        "title": "的原創",
        "description": "錄製您的原創影片連結, 上傳連結, 與支援版權.",
        "keywords": [
          "",
          "版權"
        ]
      },
      {
        "title": "提交版權形成",
        "description": "使用檢舉於影片 > 我的 > 版權因此我們的法律團隊可以查看它.",
        "keywords": [
          "法律團隊",
          "上傳"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "保護創作者帳號反對",
    "summary": "追蹤此進階安全性以頻道使用大與已啟用庫羅金幣.",
    "steps": [
      {
        "title": "需要雙重驗證改為的簡訊",
        "description": "是遠更多反對攻擊比簡訊一次性密碼.",
        "keywords": [
          "",
          "應用程式"
        ]
      },
      {
        "title": "使用分離電子郵件以工作室",
        "description": "永不清單您的主要登入電子郵件作為您的公開電子郵件於您的頻道頁面.",
        "keywords": [
          "電子郵件",
          "創作者安全性"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "清除搜尋紀錄自動與手動",
    "summary": "移除過去關鍵字建議您到庫羅影片搜尋列.",
    "steps": [
      {
        "title": "點選搜尋列到查看最近",
        "description": "點選搜尋方框於頂部的螢幕與按壓任何最近關鍵字到移除它.",
        "keywords": [
          "搜尋紀錄",
          "移除關鍵字"
        ]
      },
      {
        "title": "清晰所有搜尋紀錄在設定",
        "description": "前往設定 > 隱私權 & 資料與點選清晰搜尋紀錄到擦拭立即.",
        "keywords": [
          "清晰搜尋",
          "搜尋"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "理解資料與連線安全性在庫羅影片",
    "summary": "所有, 庫羅金幣, 與支援訊息是已加密使用現代.",
    "steps": [
      {
        "title": "已加密 & 付款工作階段",
        "description": "密碼憑證是永不已儲存在文字與所有上方已加密頻道.",
        "keywords": [
          "",
          "密碼"
        ]
      },
      {
        "title": "保持您的應用程式版本上到日期",
        "description": "保持庫羅影片已更新到接收最新安全性與系統.",
        "keywords": [
          "安全性",
          "最新版本"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "管理安卓應用程式通知與系統提醒頻道",
    "summary": "設定 _通知於安卓 13+ 因此您僅接收通知頻道該到您.",
    "steps": [
      {
        "title": "開啟安卓通知設定以庫羅影片",
        "description": "開啟裝置設定 > 應用程式 > 庫羅影片 > 通知.",
        "keywords": [
          "安卓通知",
          "通知頻道"
        ]
      },
      {
        "title": "轉動關閉頻道",
        "description": "切換頻道例如作為訂閱, 留言, 或安全性.",
        "keywords": [
          "通知",
          "安卓 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "安全性 ()",
    "summary": "安全性或使用者誰探索隱私權或安全性可以檢舉它到庫羅團隊.",
    "steps": [
      {
        "title": "安全地",
        "description": "錄製無需或其他 ' 資料或裝載測試.",
        "keywords": [
          "",
          "安全性"
        ]
      },
      {
        "title": "提交檢舉下方安全性 & 隱私權",
        "description": "傳送完整詳細資訊透過說明中央 > 因此我們的安全性團隊可以調查.",
        "keywords": [
          "安全性團隊",
          ""
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "以尋找動畫,, 與創作者使用特定關鍵字",
    "summary": "使用庫羅影片’ 搜尋列到找到影片由標題, 字元名稱, 語音, 或創作者頻道.",
    "steps": [
      {
        "title": "點選在頂部頁首",
        "description": "輸入動畫標題或創作者名稱在庫羅影片搜尋列與選擇從建議.",
        "keywords": [
          "搜尋庫羅影片",
          "關鍵字"
        ]
      },
      {
        "title": "使用引號進行精確片語比對",
        "description": "用雙引號包住片語（例如「Opening 60幀/秒」）來尋找精確的詞序。",
        "keywords": [
          "",
          "搜尋"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "使用語音搜尋在英語與印尼語",
    "summary": "尋找喜愛動畫影片免費由透過在安卓.",
    "prerequisites": "麥克風權限與谷歌已啟用.",
    "steps": [
      {
        "title": "點選麥克風圖示旁邊搜尋列",
        "description": "點選麥克風圖示到塔科’ 聆聽.",
        "keywords": [
          "語音搜尋",
          "麥克風圖示"
        ]
      },
      {
        "title": "您的關鍵字",
        "description": "動畫標題或創作者名稱. 即時搜尋自動.",
        "keywords": [
          "語音",
          "時間"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "搜尋由類別, 時長, 與60幀/秒畫質",
    "summary": "窄搜尋到完整- 影片, 短片剪輯, 或已驗證60幀/秒與4上傳.",
    "steps": [
      {
        "title": "開啟篩選面板於搜尋",
        "description": "之後搜尋, 點選篩選下方搜尋列.",
        "keywords": [
          "搜尋篩選",
          "60幀/秒"
        ]
      },
      {
        "title": "套用組合條件",
        "description": "選擇上傳 (此週/此月), 輸入 (影片/頻道/播放清單), 與高清/60幀/秒.",
        "keywords": [
          "上傳日期",
          "篩選"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "直接以 @帳號搜尋找頻道",
    "summary": "輸入 @ 後接創作者帳號，即可在最上方顯示其官方頻道卡片。",
    "steps": [
      {
        "title": "以 @ 開始搜尋",
        "description": "例如在搜尋列中輸入 @kuroteam 或 @創作者_。",
        "keywords": [
          "@handle",
          "官方頻道"
        ]
      },
      {
        "title": "點選頻道卡片於頂部",
        "description": "頻道卡片使用計數與訂閱按鈕第一.",
        "keywords": [
          "頻道卡片",
          "頂部"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "內容由社群熱門 #",
    "summary": "點選上方或內部到瀏覽的動畫.",
    "steps": [
      {
        "title": "點選於觀看或搜尋",
        "description": "點選讚 #, #, 或 #庫羅短片下方影片播放器.",
        "keywords": [
          "#標籤",
          ""
        ]
      },
      {
        "title": "探索頁面",
        "description": "頁面最多熱門與最新上傳使用該.",
        "keywords": [
          "標籤",
          "熱門"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "塔科吉祥物在應用程式",
    "summary": "塔科可愛章魚是庫羅影片’ 官方12與音效影響.",
    "steps": [
      {
        "title": "點選塔科在頁首或導覽側邊欄",
        "description": "點選塔科於頂部列或內部在導覽側邊欄.",
        "keywords": [
          "塔科吉祥物",
          "12"
        ]
      },
      {
        "title": "與音效",
        "description": "每點選透過讚開心,, 愛, 與.",
        "keywords": [
          "塔科",
          "吉祥物"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "塔科吉祥物到儲存電池",
    "summary": "如果您偏好介面無需在, 轉動塔科關閉在一個點選.",
    "steps": [
      {
        "title": "開啟設定 > 顯示 & 應用程式",
        "description": "開啟設定與前往顯示 & 應用程式.",
        "keywords": [
          "吉祥物",
          "儲存電池"
        ]
      },
      {
        "title": "切換吉祥物",
        "description": "切換吉祥物於或關閉隨時到您的視覺.",
        "keywords": [
          "切換",
          "顯示"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "使用首頁類別到切換快速",
    "summary": "類別列於頂部的首頁讓您篩選您的動態到動畫音樂視頻,, 音樂, 或立即.",
    "steps": [
      {
        "title": "捲動類別列於頂部的首頁",
        "description": "在首頁, 滑動跨越讚所有, 動畫音樂視頻,, 音樂, 與.",
        "keywords": [
          "類別",
          "首頁動態"
        ]
      },
      {
        "title": "點選您的類別",
        "description": "影片動態更新右側; 點選所有到返回到您的首頁動態.",
        "keywords": [
          "首頁篩選",
          "動畫音樂視頻"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "隱藏影片使用不",
    "summary": "首頁推薦當您不喜歡因此建議.",
    "steps": [
      {
        "title": "點選三個圓點於首頁影片卡片",
        "description": "開啟三個-圓點選單於任何影片卡片您想要到移除從首頁.",
        "keywords": [
          "不",
          "首頁動態"
        ]
      },
      {
        "title": "選擇不與選用",
        "description": "影片立即與您可以意見回饋讚已經或不我的.",
        "keywords": [
          "",
          "動態"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "推薦從特定頻道",
    "summary": "如果已取消追蹤頻道保留在您的建議, 它的推薦輕鬆.",
    "steps": [
      {
        "title": "開啟三個圓點於任何影片從該頻道",
        "description": "點選三個-圓點圖示於卡片在首頁或上下一個.",
        "keywords": [
          "執行不",
          "靜音頻道"
        ]
      },
      {
        "title": "選擇 ’ 頻道",
        "description": "影片從該頻道停止在首頁建議您搜尋以他們.",
        "keywords": [
          "乾淨動態",
          "偏好設定"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "如何庫羅影片首頁推薦工作與如何重設",
    "summary": "學習什麼您的首頁動態與如何重設您的個人檔案從.",
    "steps": [
      {
        "title": "理解金鑰",
        "description": "建議觀看紀錄, 已訂閱頻道, 觀看, 與已按讚影片.",
        "keywords": [
          "首頁",
          ""
        ]
      },
      {
        "title": "重設推薦由清除紀錄",
        "description": "開啟設定 > 隱私權 & 資料與清晰觀看 & 搜尋紀錄到開始新鮮.",
        "keywords": [
          "重設",
          "重新整理動態"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "啟用與自訂有機發光二極管屏幕黑暗主題 (#00040)",
    "summary": "庫羅影片深有機發光二極管屏幕黑暗主題使用 (#2596是) 以觀看與 AMOLED.",
    "steps": [
      {
        "title": "開啟主題在顯示設定",
        "description": "前往設定 > 顯示 & 應用程式 > 應用程式主題.",
        "keywords": [
          "有機發光二極管屏幕黑暗主題",
          "AMOLED"
        ]
      },
      {
        "title": "選擇黑暗, 輕, 或追蹤系統",
        "description": "選擇黑暗模式以 #00040 有機發光二極管屏幕對比於相容螢幕.",
        "keywords": [
          "黑暗模式",
          "對比度"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "使用庫羅影片使用安卓螢幕",
    "summary": "所有導覽, 操作, 與影片包含以安卓使用者.",
    "steps": [
      {
        "title": "啟用在安卓設定",
        "description": "轉動於安卓’ 螢幕在您的裝置系統設定.",
        "keywords": [
          "",
          ""
        ]
      },
      {
        "title": "滑動左側或右側到前往控制",
        "description": "影片,, 頻道, 與播放器控制.",
        "keywords": [
          "螢幕",
          "導覽"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "系統 & 在- 字體以更簡單閱讀",
    "summary": "庫羅影片尊重系統字體與提供字幕以.",
    "steps": [
      {
        "title": "調整字體大小在裝置顯示設定",
        "description": "開啟安卓設定 > 顯示 > 字體大小 & 樣式到用戶介面文字.",
        "keywords": [
          "字體",
          ""
        ]
      },
      {
        "title": "播放器字幕",
        "description": "內部播放器, 點選設定 > 字幕 > 字體大小到字幕.",
        "keywords": [
          "字幕大小",
          "大文字"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "播放覆蓋 & 動畫使用音樂模式",
    "summary": "音樂 & 覆蓋影片攜帶徽章與支援播放清單與背景聆聽.",
    "steps": [
      {
        "title": "選擇音樂 / 覆蓋 & 在首頁",
        "description": "點選覆蓋 & 於頂部的首頁或搜尋以您的喜愛.",
        "keywords": [
          "音樂模式",
          "覆蓋 &"
        ]
      },
      {
        "title": "啟用背景播放或循環",
        "description": "佇列音樂影片或轉動於背景音訊到聆聽當使用其他.",
        "keywords": [
          "",
          "音樂播放清單"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "新動畫透過精選 & 熱門",
    "summary": "保持上使用新鮮切斷, 每週頂部, 與熱門跨越社群.",
    "steps": [
      {
        "title": "檢查精選影片於頂部的首頁",
        "description": "開啟首頁到瀏覽精選影片由視覺畫質與.",
        "keywords": [
          "精選影片",
          "熱門動畫"
        ]
      },
      {
        "title": "探索類別",
        "description": "使用類別到檢查熱門挑選跨越音樂,, 與動畫音樂視頻.",
        "keywords": [
          "熱門",
          "探索"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "使用導覽於與",
    "summary": "於寬螢幕,, 與, 庫羅影片自動適應底部導覽到側導覽.",
    "steps": [
      {
        "title": "旋轉平板或展開您的裝置",
        "description": "一次螢幕寬度平板, 主要導覽順利到左側邊緣.",
        "keywords": [
          "平板版面",
          ""
        ]
      },
      {
        "title": "收合或展開側邊欄到適合",
        "description": "點選左上方選單圖示到擴張側邊欄或他們到.",
        "keywords": [
          "側邊欄",
          "大螢幕"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "設定內容語言與偏好設定",
    "summary": "當您想查看針對印尼、日本或全球創作者量身打造的熱門動態時，請調整您的內容地區。",
    "steps": [
      {
        "title": "開啟設定 > 顯示 & 應用程式",
        "description": "捲動到位置 & 內容語言內部顯示 & 應用程式設定.",
        "keywords": [
          "內容",
          "日語創作者"
        ]
      },
      {
        "title": "選擇您的熱門",
        "description": "選擇印尼、日本或全球，讓您的首頁動態反映您所選的地區。",
        "keywords": [
          "印尼",
          ""
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "使用快速搜尋建議與熱門關鍵字",
    "summary": "作為您輸入只需單字或兩個, 動畫系列與熱門.",
    "steps": [
      {
        "title": "開始在庫羅影片搜尋列",
        "description": "類型第一少數的動畫標題之前搜尋.",
        "keywords": [
          "搜尋建議",
          ""
        ]
      },
      {
        "title": "點選或使用",
        "description": "點選任何到搜尋右側, 或點選圖示到它.",
        "keywords": [
          "",
          "快速搜尋"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "停用搜尋建議基於於紀錄",
    "summary": "保持您的搜尋列乾淨於已分享螢幕由過去關鍵字紀錄儲存空間.",
    "steps": [
      {
        "title": "前往設定 > 隱私權 & 資料",
        "description": "開啟隱私權 & 資料與捲動到搜尋紀錄設定.",
        "keywords": [
          "暫停搜尋紀錄",
          "乾淨搜尋列"
        ]
      },
      {
        "title": "啟用暫停搜尋紀錄",
        "description": "轉動於暫停搜尋紀錄因此是不已儲存作為建議.",
        "keywords": [
          "搜尋隱私權",
          "暫停"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "啟用免費模式於觀看頁面",
    "summary": "隱藏側推薦與留言當在劇集.",
    "steps": [
      {
        "title": "選擇模式或全螢幕在播放器",
        "description": "點選模式到寬影片.",
        "keywords": [
          "模式",
          "免費"
        ]
      },
      {
        "title": "切換關閉彈幕如果",
        "description": "點選彈幕切換清晰文字期間金鑰場景.",
        "keywords": [
          "隱藏彈幕",
          "模式"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "理解驗證徽章與音樂於影片卡片",
    "summary": "學習什麼已驗證,, 與60幀/秒/即時跨越影片.",
    "steps": [
      {
        "title": "識別與音樂",
        "description": "官方已驗證頻道, 當音樂官方.",
        "keywords": [
          "驗證徽章",
          "音樂"
        ]
      },
      {
        "title": "檢查解析度與時長於",
        "description": "底部-右縮圖角落顯示總計時長, 或即時當串流即時.",
        "keywords": [
          "即時徽章",
          "影片時長"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "使用按壓於影片卡片",
    "summary": "儲存到觀看更晚或複製連結更快由與任何影片卡片於首頁.",
    "steps": [
      {
        "title": "按下與握住任何影片卡片以1秒",
        "description": "在首頁或搜尋, 按下與握住標題或縮圖.",
        "keywords": [
          "長按下",
          "選單"
        ]
      },
      {
        "title": "選擇從選單",
        "description": "選擇儲存到觀看更晚, 新增到佇列, 儲存到播放清單, 或分享.",
        "keywords": [
          "",
          "佇列"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "搜尋或",
    "summary": "說明保留搜尋乾淨由或.",
    "steps": [
      {
        "title": "按壓搜尋",
        "description": "內部建議, 按下與握住.",
        "keywords": [
          "檢舉",
          ""
        ]
      },
      {
        "title": "選擇檢舉搜尋",
        "description": "選擇檢舉與提交因此我們的搜尋畫質團隊可以查看與篩選它.",
        "keywords": [
          "搜尋畫質",
          "篩選建議"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "影片,, 或播放",
    "summary": "或是通常由網路, 應用程式快取, 或影片解析度該您的連線速度.",
    "notes": "如果跨越所有影片, 檢查您的裝置電池節省模式模式是圖形處理器效能.",
    "steps": [
      {
        "title": "檢查網路訊號",
        "description": "確保您的或4/5訊號是. 您可以測試由開啟另一個頁面到確認已啟用資料.",
        "keywords": [
          "網路",
          "",
          "4/5 訊號"
        ]
      },
      {
        "title": "更低影片解析度",
        "description": "點選設定圖示於播放器與下解析度從1080 60幀/秒到720或480到資料載入.",
        "keywords": [
          "設定圖示",
          "720 解析度",
          "480 解析度"
        ]
      },
      {
        "title": "重新載入播放器工作階段",
        "description": "拉動下在螢幕上到重新整理頁面, 或接近播放器與影片.",
        "keywords": [
          "重新整理頁面",
          "重新載入"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "修復音效或登出-同步音訊與影片",
    "summary": "靜音播放或音訊少數秒後面字元可以是使用少數快速音訊.",
    "notes": "庫羅影片' 開啟高- 音訊直接使用您的裝置音訊.",
    "steps": [
      {
        "title": "檢查媒體音量等級",
        "description": "按下您的 ' 音量上按鈕. 確保是上方50% 與不已靜音或由執行不.",
        "keywords": [
          "音量上",
          "媒體",
          "靜音模式"
        ]
      },
      {
        "title": "檢查藍牙音訊裝置連線",
        "description": "如果使用或, 製作低- (AAC/) 是已啟用到藍牙音訊.",
        "keywords": [
          "藍牙",
          "低延遲",
          "AAC"
        ]
      },
      {
        "title": "影片播放器",
        "description": "5秒由左側側的螢幕到音訊與影片.",
        "keywords": [
          "5 秒",
          "音訊"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "如何清晰應用程式快取與更新您的庫羅影片版本",
    "summary": "快取檔案保留庫羅影片,, 與免費的介面.",
    "notes": "清除快取永不刪除您的帳號或觀看更晚.",
    "steps": [
      {
        "title": "開啟庫羅影片設定",
        "description": "開啟設定從導覽側邊欄.",
        "keywords": [
          "設定",
          "應用程式快取"
        ]
      },
      {
        "title": "選擇清晰快取選項",
        "description": "捲動到儲存空間 & 資料與點選清晰應用程式快取. 檔案與是無需您的離線下載.",
        "keywords": [
          "清晰快取",
          "儲存空間 & 資料",
          "檔案"
        ]
      },
      {
        "title": "檢查以最新版本更新",
        "description": "下方關在庫羅影片, 點選檢查以更新到驗證您是最新修復與60幀/秒.",
        "keywords": [
          "關於庫羅影片",
          "檢查更新",
          "60幀/秒"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "修復影片螢幕當音訊播放",
    "summary": "使用運作音訊是由影片或子母畫面視窗.",
    "steps": [
      {
        "title": "切換解析度一個步驟到重設",
        "description": "點選設定圖示 > 影片畫質, 選擇不同解析度 (e.g., 1080到720), 然後切換返回.",
        "keywords": [
          "螢幕",
          "重設"
        ]
      },
      {
        "title": "更新安卓系統網頁檢視與重新啟動應用程式",
        "description": "確保安卓系統網頁檢視是上到, 然後滑動庫羅影片關閉從最近應用程式與.",
        "keywords": [
          "系統網頁檢視",
          "重新啟動應用程式"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "處理應用程式 ( 接近)",
    "summary": "釋放背景記憶體並清除損壞的網頁檢視快取檔案，以防止突然閃退。",
    "steps": [
      {
        "title": "接近沉重背景應用程式",
        "description": "離開免費記憶體與最少1的免費儲存空間之前播放4 60幀/秒.",
        "keywords": [
          "接近",
          "裝置記憶體"
        ]
      },
      {
        "title": "清晰應用程式快取在安卓設定",
        "description": "前往裝置設定 > 應用程式 > 庫羅影片 > 儲存空間 > 清晰快取 ( 清晰資料如果您有離線下載).",
        "keywords": [
          "安卓清晰快取",
          ""
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "修復全螢幕不自動到",
    "summary": "如果全螢幕或您的手機失敗到切換, 檢查您的安卓系統鎖定.",
    "steps": [
      {
        "title": "檢查自動旋轉切換在安卓設定",
        "description": "滑動下您的狀態列與驗證該自動旋轉是於.",
        "keywords": [
          "自動-旋轉",
          "全螢幕"
        ]
      },
      {
        "title": "點選全螢幕影格圖示手動",
        "description": "點選角落- 全螢幕圖示在底部-右播放器角落到無需於.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "手機音量使用庫羅影片播放器",
    "summary": "庫羅影片因此您的 ' 側音量在同步使用- 音量列.",
    "steps": [
      {
        "title": "確保音量控制媒體串流",
        "description": "內部庫羅影片播放器, 音量上/下自動控制安卓音訊串流.",
        "keywords": [
          "音量",
          "媒體串流"
        ]
      },
      {
        "title": "檢查執行不或安全音量",
        "description": "如果音量停止過去70%, 檢查以安卓' 安全音量警告提示.",
        "keywords": [
          "音量",
          "同步"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "處理或應用程式開場",
    "summary": "/ 適應自動到螢幕使用7.5-秒安全.",
    "steps": [
      {
        "title": "等待以自動到首頁",
        "description": "如果中央處理器裝載是高於, 應用程式自動跳過過去之後少數秒到首頁.",
        "keywords": [
          "應用程式開場",
          "首頁"
        ]
      },
      {
        "title": "保持裝置以第一3秒",
        "description": "您的裝置期間開啟因此播放器做不重新載入.",
        "keywords": [
          "",
          ""
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "影片於特定",
    "summary": "繼續大影片上傳由網路或裝置模式.",
    "steps": [
      {
        "title": "保持螢幕於 / 電池當上傳",
        "description": "保持螢幕已啟用或庫羅影片從背景電池當上傳檔案上方1.",
        "keywords": [
          "上傳",
          "電池"
        ]
      },
      {
        "title": "繼續從創作者工作室草稿",
        "description": "選擇相同影片檔案在工作室; 上傳自動繼續從最後已完成當支援.",
        "keywords": [
          "繼續上傳",
          "工作室草稿"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "修復與頻道到裝載於首頁",
    "summary": "或圖片由檢查域名系統與圖片快取.",
    "steps": [
      {
        "title": "檢查私人域名系統或封鎖",
        "description": "域名系統可以封鎖外部圖片. 嘗試關閉自訂私人域名系統.",
        "keywords": [
          "",
          "私人域名系統"
        ]
      },
      {
        "title": "拉動下首頁螢幕到重新載入",
        "description": "拉動到重新整理或清晰圖片快取下方設定 > 儲存空間 & 資料.",
        "keywords": [
          "拉動到重新整理",
          "圖片快取"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "電池當觀看60幀/秒動畫",
    "summary": "60幀/秒與4要求更高圖形處理器; 追蹤這些到電池期間長觀看.",
    "steps": [
      {
        "title": "使用720或標準1080下方25% 電池",
        "description": "下從4到1080或720切斷影片.",
        "keywords": [
          "儲存電池",
          "60幀/秒"
        ]
      },
      {
        "title": "使用有機發光二極管屏幕黑暗主題與亮度",
        "description": "#00040黑暗主題轉動關閉有機發光二極管屏幕與保留您的手機.",
        "keywords": [
          "有機發光二極管屏幕顯示",
          "裝置"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "防止手機期間即時或4播放",
    "summary": "與影格放下由裝置加熱期間觀看.",
    "steps": [
      {
        "title": "移除厚與快速當觀看",
        "description": "快速使用60幀/秒串流增加電池加熱.",
        "keywords": [
          "",
          ""
        ]
      },
      {
        "title": "轉動關閉模式與步驟下到72060",
        "description": "您的手機5-分鐘或圖形處理器由停用視覺.",
        "keywords": [
          "圖形處理器裝載",
          "72060"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "修復藍牙音訊於與",
    "summary": "如果音訊的秒後面影片於, 啟用低- 模式於您的音訊.",
    "steps": [
      {
        "title": "轉動於 / 低延遲模式在您的應用程式",
        "description": "最多現代包含模式該放下藍牙從 ~250到下方60.",
        "keywords": [
          "藍牙",
          "模式"
        ]
      },
      {
        "title": "切換音訊在安卓設定如果",
        "description": "使用 AAC 或哪裡支援與2.4.",
        "keywords": [
          "AAC",
          ""
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "顯示適合以, & 邊緣-到-邊緣",
    "summary": "庫羅影片完全支援安卓邊緣-到-邊緣因此狀態與導覽永不控制.",
    "steps": [
      {
        "title": "使用16:9適合如果相機字幕",
        "description": "向內期間全螢幕播放到返回影片內部安全從前面相機.",
        "keywords": [
          "相機",
          "邊緣-到-邊緣"
        ]
      },
      {
        "title": "檢查安卓全螢幕應用程式設定",
        "description": "下方安卓設定 > 顯示 > 相機 / 全螢幕應用程式, 庫羅影片是設定自動.",
        "keywords": [
          "",
          "狀態列"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "使用庫羅影片在分割-螢幕與視窗模式",
    "summary": "觀看動畫在頂部的您的螢幕當拍攝或到訊息在底部於安卓.",
    "steps": [
      {
        "title": "開啟最近應用程式與點選庫羅影片應用程式圖示",
        "description": "點選庫羅影片圖示上方它的預覽卡片在安卓最近應用程式.",
        "keywords": [
          "分割螢幕",
          "視窗"
        ]
      },
      {
        "title": "選擇分割螢幕與選擇秒應用程式",
        "description": "庫羅影片' 用戶介面自動適應到窄.",
        "keywords": [
          "版面",
          ""
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "修復留言或彈幕",
    "summary": "如果在- 留言輸入方框當, 調整捲動或切換.",
    "steps": [
      {
        "title": "捲動留言側邊欄上之前",
        "description": "點選留言方框因此輸入順利上方柔軟.",
        "keywords": [
          "柔軟",
          "留言"
        ]
      },
      {
        "title": "使用模式以長留言",
        "description": "握住手機當更長回覆以最大閱讀太空上方.",
        "keywords": [
          "模式",
          ""
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "播放器錯誤訊息或不支援",
    "summary": "播放由串流或連線放下.",
    "steps": [
      {
        "title": "點選重試於播放器錯誤",
        "description": "點選重新載入在中央的播放器到請求新鮮, 有效串流連結.",
        "keywords": [
          "播放器錯誤",
          "重新載入"
        ]
      },
      {
        "title": "檢查您的安卓系統日期 & 時間",
        "description": "外出- 裝置可以串流檢查失敗.",
        "keywords": [
          "自動時間",
          ""
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "修復推動通知以新",
    "summary": "確保安卓電池是不放置庫羅影片' 背景通知到.",
    "steps": [
      {
        "title": "設定庫羅影片電池到不受限",
        "description": "開啟裝置設定 > 應用程式 > 庫羅影片 > 電池與選擇不受限.",
        "keywords": [
          "通知",
          "不受限電池"
        ]
      },
      {
        "title": "背景資料",
        "description": "驗證系統資料節省模式是不背景網路資料以庫羅影片.",
        "keywords": [
          "背景資料",
          "推動通知"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "串流時檢查虛擬私人網絡、代理與私人域名系統的相容性",
    "summary": "遠距離虛擬私人網絡通道可能拖慢60幀/秒串流速度，或觸發額外的安全性驗證。",
    "steps": [
      {
        "title": "暫停虛擬私人網絡期間沉重",
        "description": "連接直接透過您的本機到低- 邊緣.",
        "keywords": [
          "虛擬私人網絡",
          ""
        ]
      },
      {
        "title": "使用分割如果虛擬私人網絡是必要",
        "description": "庫羅影片在您的虛擬私人網絡 ' 分割清單因此影片跑步於完整速度.",
        "keywords": [
          "分割",
          "完整速度"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "修復或用戶介面於",
    "summary": "與或安卓.",
    "steps": [
      {
        "title": "轉動關閉吉祥物與",
        "description": "開啟設定 > 外觀 & 應用程式與停用塔科吉祥物 / 到用戶介面.",
        "keywords": [
          "",
          "圖形處理器"
        ]
      },
      {
        "title": "更新安卓系統網頁檢視從播放",
        "description": "網頁檢視安裝最新修復.",
        "keywords": [
          "更新網頁檢視",
          ""
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "應用程式如果螢幕於導覽",
    "summary": "使用重新載入按鈕或錯誤復原每當頁面失敗到裝載.",
    "steps": [
      {
        "title": "點選重新載入於復原",
        "description": "每個查看是已保護由提供重試與返回到首頁復原.",
        "keywords": [
          "螢幕",
          ""
        ]
      },
      {
        "title": "接近應用程式從最近應用程式與",
        "description": "與新鮮網頁檢視處理.",
        "keywords": [
          "新鮮",
          "最近應用程式"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "最小安卓 OS 與裝置",
    "summary": "檢查該您的手機或平板以平滑60幀/秒播放, 語音搜尋, 與庫羅短片.",
    "steps": [
      {
        "title": "驗證最小安卓版本 (安卓 7.0 / 應用程式介面 24)",
        "description": "庫羅影片支援安卓 7.0與, 使用效能於安卓 10透過安卓 16.",
        "keywords": [
          "安卓 7.0",
          "應用程式介面 24"
        ]
      },
      {
        "title": "確保記憶體與免費儲存空間",
        "description": "至少3的記憶體與500 MB 的免費儲存空間是建議以與離線下載.",
        "keywords": [
          "3 記憶體",
          "最小"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "在說明中央",
    "summary": "如果失敗到附加於形成, 驗證圖片與5 MB 檔案大小限制.",
    "steps": [
      {
        "title": "使用 PNG, JPG, 或 WebP 圖片",
        "description": "RAW 相機檔案或在說明中央.",
        "keywords": [
          "",
          "5MB"
        ]
      },
      {
        "title": "調整大小或裁切更大比5 MB",
        "description": "標準手機是300 –2 MB; 到區域如果.",
        "keywords": [
          "圖片",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "使用安卓返回按鈕到與",
    "summary": "安卓返回按鈕或邊緣順利離開全螢幕模式, 關閉開啟, 或返回到首頁.",
    "steps": [
      {
        "title": "按下返回一次到離開全螢幕影片",
        "description": "當觀看在全螢幕, 返回離開返回到標準觀看頁面.",
        "keywords": [
          "返回按鈕",
          "導覽"
        ]
      },
      {
        "title": "按下返回到返回到上一個頁面",
        "description": "在- 導覽紀錄無縫使用安卓' 系統返回.",
        "keywords": [
          "",
          "返回導覽"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "包含完整當支援",
    "summary": "說明庫羅團隊更快由包含您的應用程式版本, 裝置, 與.",
    "steps": [
      {
        "title": "檢查應用程式版本在設定 > 關於",
        "description": "庫羅影片建立號碼 (e.g., 1.1.8+.202611292200) 與您的安卓手機.",
        "keywords": [
          "",
          "應用程式版本"
        ]
      },
      {
        "title": "提交詳細資訊在形成",
        "description": "上到錯誤, 精確錯誤文字已顯示, 與附加如果可用.",
        "keywords": [
          "",
          "檢舉"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "本機儲存空間 (本地資料庫)",
    "summary": "如果本機觀看紀錄或工作階段資料失敗到儲存到儲存空間, 安全地本機.",
    "steps": [
      {
        "title": "同步或重要第一",
        "description": "如果已登入到帳號, 您的已同步資料安全地.",
        "keywords": [
          "本地資料庫",
          "本機重設"
        ]
      },
      {
        "title": "跑步快取 & 本機工作階段在設定",
        "description": "前往設定 > 儲存空間 & 資料, 選擇重設本機快取, 與應用程式.",
        "keywords": [
          "重設",
          ""
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "如何已開始與前往庫羅影片首頁頁面",
    "summary": "快速到使用導覽列, 搜尋, 與短片, 訂閱, 與媒體庫.",
    "steps": [
      {
        "title": "選擇內容專區於首頁",
        "description": "使用類別例如作為動畫,, 音樂, 或於頂部的首頁到篩選動態在時間.",
        "keywords": [
          "首頁",
          "導覽",
          "取得已開始",
          ""
        ]
      },
      {
        "title": "使用「?」鍵盤快速鍵",
        "description": "隨時按下問號 (?) 鍵，即可查看所有播放器與導覽快速鍵。",
        "keywords": [
          "",
          "",
          ""
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "庫羅影片作為首頁螢幕應用程式 (漸進式網頁應用程式)",
    "summary": "安裝庫羅影片到您的安卓或首頁螢幕以全螢幕體驗與離線下載存取.",
    "steps": [
      {
        "title": "前往設定 -> 說明 & 政策 -> 關在庫羅影片",
        "description": "點選安裝庫羅影片應用程式按鈕或使用安裝圖示在您的瀏覽器地址列.",
        "keywords": [
          "",
          "安裝",
          "應用程式",
          "離線"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "管理頻道訂閱與最新動態篩選",
    "summary": "您的喜愛頻道, 最新上傳, 與匯入/匯出訂閱清單.",
    "steps": [
      {
        "title": "開啟訂閱選單",
        "description": "點選訂閱圖示在導覽到查看最新從頻道您追蹤.",
        "keywords": [
          "",
          "",
          "動態"
        ]
      },
      {
        "title": "訂閱清單可攜性",
        "description": "前往設定 -> 進階 -> 儲存空間 & 資料到匯出或匯入訂閱清單.",
        "keywords": [
          "",
          "匯出",
          "匯入",
          ""
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "到公開頻道資訊聚合 2.0與原子1.0",
    "summary": "每個創作者頻道提供官方資訊聚合/原子動態連結該自動排除私人與影片.",
    "steps": [
      {
        "title": "複製資訊聚合連結從頻道個人檔案",
        "description": "開啟創作者頻道頁面與選擇資訊聚合 / 原子動態選項到複製它到外部動態.",
        "keywords": [
          "",
          "",
          "動態"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "閱讀觀看時間 (每日, 每週,)",
    "summary": "音軌總計分鐘, 每日, 與類別透過設定 -> 時間.",
    "steps": [
      {
        "title": "選擇天, 週, 或月",
        "description": "前往設定 -> 2) 時間與點選天, 週, 或月於卡片.",
        "keywords": [
          "觀看時間",
          "",
          "",
          ""
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "啟用就寢, 打破, 與每日短片",
    "summary": "設定提醒排程 (HH:MM), 打破, 與每日短片動態限制使用解鎖個人識別碼.",
    "steps": [
      {
        "title": "設定就寢小時與打破",
        "description": "切換於就寢提醒與選擇開始/結束. 如果短片限制是, 解鎖它使用您的控制個人識別碼當已啟用.",
        "keywords": [
          "",
          "打破",
          "限制",
          "個人識別碼"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "之間裝置大師切換, 執行不 (), 與帳號安全性",
    "summary": "大師切換管理裝置 OS 通知權限, 當帳號安全性保留已啟用甚至當是於.",
    "steps": [
      {
        "title": "開啟設定 -> 3) 通知",
        "description": "點選頂部到管理 OS. 使用到通知無需帳號安全性提醒.",
        "keywords": [
          "通知",
          "",
          "安全性",
          ""
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "設定排程與安靜小時",
    "summary": "每日或每週頻道提醒到一個摘要與啟用自動安靜小時.",
    "steps": [
      {
        "title": "啟用排程摘要 & 頻道",
        "description": "前往設定 -> 通知 -> 排程摘要或安靜小時在進階設定 -> 通知.",
        "keywords": [
          "摘要",
          "摘要",
          "安靜小時"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "誰可以留言, 回覆, 與傳送訊息",
    "summary": "到每個人或已追蹤使用者僅透過訊息設定.",
    "steps": [
      {
        "title": "開啟控制",
        "description": "前往設定 -> 4) 訊息設定 -> 與每.",
        "keywords": [
          "",
          "留言",
          "",
          "封鎖"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "管理已封鎖關鍵字與帳號",
    "summary": "篩選垃圾訊息自動, 新增自訂已封鎖, 或搜尋與解除封鎖從您的.",
    "steps": [
      {
        "title": "管理關鍵字 &",
        "description": "在訊息設定, 開啟管理預設關鍵字到編輯或到解除封鎖.",
        "keywords": [
          "關鍵字",
          "垃圾訊息",
          ""
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "啟用播放器, 高對比度, 與 AMOLED 模式",
    "summary": "自訂高對比度, 字體上到150%, 56觸摸, 與.",
    "steps": [
      {
        "title": "啟用播放器 & 主題工作室",
        "description": "前往設定 -> 11) 或進階設定 -> 顯示 & 主題到自訂對比, 字體, 與模式.",
        "keywords": [
          "",
          "高對比",
          "",
          ""
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "使用音訊說明 (口述影像), 聽障字幕字幕, 與登入語言",
    "summary": "播放器支援背景音訊當口述影像是已啟用, 字幕, 與登入語言視窗.",
    "steps": [
      {
        "title": "設定音軌偏好設定",
        "description": "前往設定 -> 進階 -> 字幕 & 到聽障字幕, 音訊說明, 與字幕字體大小.",
        "keywords": [
          "音訊說明",
          "",
          "登入語言",
          "字幕"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "影片, 影片, 與圖片",
    "summary": "PNG/WebP 或上到5-秒影片使用選用與快速分享支援.",
    "steps": [
      {
        "title": "設定 & 分享",
        "description": "在設定 -> 5) 其他設定, 選擇您的圖片 (關閉, 中央, 底部右側) 之前在播放器.",
        "keywords": [
          "",
          "",
          "",
          "剪輯"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "新增, 卡片, 與時間",
    "summary": "金鑰影片使用, 瀏覽字元透過, 或排程時間.",
    "steps": [
      {
        "title": "開啟或分頁於觀看頁面",
        "description": "當觀看影片, 使用 & 面板到儲存時間戳記或檢查劇集.",
        "keywords": [
          "",
          "",
          "",
          ""
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "學習日語 & 動畫條款使用學習模式",
    "summary": "顯示字幕, 使用, 與儲存新到您的學習.",
    "steps": [
      {
        "title": "開啟學習模式頁面 (/學習)",
        "description": "選擇影片與啟用字幕顯示與.",
        "keywords": [
          "學習",
          "學習",
          "字幕",
          ""
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "系列發布與圈子",
    "summary": "查看每週劇集與最新劇集使用圈子.",
    "steps": [
      {
        "title": "開啟發布行事曆 & 圈子",
        "description": "使用發布行事曆選單到啟用動畫/系列更新與圈子頁面以.",
        "keywords": [
          "",
          "系列",
          "",
          "社群"
        ]
      }
    ]
  }
};

export const zhHantCatalogs = {
  "costumeThemeLabels": {
    "all": "全部主題",
    "classic": "經典 & 標誌性",
    "sports": "運動競技場",
    "professions": "職業",
    "fantasy": "奇幻 & RPG",
    "scifi": "科幻 & 賽博",
    "matsuri": "日本祭典",
    "music": "音樂 & 偶像",
    "culinary": "烹飪 & 咖啡館",
    "cozy": "溫馨 & 動物",
    "adventure": "冒險 & 季節"
  },
  "costumes": {
    "水手_cap": {
      "name": "港口水手帽子",
      "description": "清爽海軍白水手帽子與歡樂海風表情與頭巾."
    },
    "sakura_弓": {
      "name": "櫻花祭典緞帶",
      "description": "節慶粉紅緞帶與臉紅偶像目光與花朵微笑."
    },
    "賽博_visor": {
      "name": "霓虹賽博遮陽板",
      "description": "未來感青色 AR 遮陽板與 pixel-optic 凝視與賽博微笑."
    },
    "鬼_面具": {
      "name": "祭典狐狸面具",
      "description": "限量季節祭典面具與調皮咧嘴笑與燈籠道具."
    },
    "皇冠_極光": {
      "name": "君主極光皇冠",
      "description": "金色水晶皇冠精製的海洋 Sovereigns 與莊嚴寧靜眼睛."
    },
    "kuro_導演": {
      "name": "庫羅工作室導演",
      "description": "工作室貝雷帽, 場記板道具, 與銳利創意導演專注."
    },
    "classic_gent": {
      "name": "時髦紳士塔可",
      "description": "閃亮金色單片眼鏡, 整潔鬍子咧嘴笑, 與弓領帶."
    },
    "星星_守護者": {
      "name": "星光守護者庫羅",
      "description": "天界貝雷帽與發光星星眼鏡與魔法魔杖."
    },
    "英雄_red_圍巾": {
      "name": "正義圍巾前鋒",
      "description": "大膽深紅圍巾飄揚與熾熱正義眼睛."
    },
    "football_前鋒": {
      "name": "前鋒王牌 Footballer",
      "description": "兇猛前鋒目光, 吸汗帶, 球衣領子, 與足球球準備就緒的開球!"
    },
    "football_keeper": {
      "name": "金色手套守門員",
      "description": "專注守門員真眼, keeper 帽子, 與伸展球撲救."
    },
    "football_裁判": {
      "name": "Match 裁判哨子",
      "description": "嚴格裁判眼睛與哨子吹響與黃色/red 牌準備就緒."
    },
    "籃球_mvp": {
      "name": "灌籃扣籃 MVP",
      "description": "興奮壓哨球咧嘴笑與球場頭帶與旋轉籃球."
    },
    "網球_ace": {
      "name": "盛大灌籃網球王牌",
      "description": "酷眨眼在下方清爽太陽遮陽板一邊揮動網球球拍."
    },
    "羽毛球_smash": {
      "name": "羽毛球扣殺 Pro",
      "description": "Lightning-fast 羽毛球專注與汗滴與羽毛羽球球拍."
    },
    "棒球_batter": {
      "name": "全壘打跑壘重砲手",
      "description": "俏皮重砲手眨眼與打擊帽子與木製 home-run 球棒."
    },
    "拳擊_champ": {
      "name": "重量級冠軍",
      "description": "兇猛擂台戰士眼睛, band-aid 毅力, 加墊頭盔 & red 拳擊手套."
    },
    "空手道_blackbelt": {
      "name": "道場黑帶大師",
      "description": "平靜武術 arts 專注, white-red 頭巾, 與冠軍金色獎牌."
    },
    "swimmer_水花": {
      "name": "海洋蝴蝶 Swimmer",
      "description": "開心水花眼睛在後方有色游泳護目鏡與游泳帽子."
    },
    "單車手_aero": {
      "name": "巡迴衝刺 Cyclist",
      "description": "流線型 cycling 頭盔, 流暢運動遮陽板, 與充滿活力咧嘴笑."
    },
    "賽車手_f1": {
      "name": "頂點方程式 Racer",
      "description": "Pro 賽車頭盔與有色遮陽板與格紋勝利旗幟!"
    },
    "衝浪者_wave": {
      "name": "潮汐海浪 Surfer",
      "description": "Laid-back 墨鏡, 熱帶花環領子, 與明亮衝浪板."
    },
    "滑板手_街頭": {
      "name": "街頭翻板 Skater",
      "description": "反戴滑板帽子, 露齒咧嘴笑, 連帽衫, 與街頭滑板."
    },
    "archery_ranger": {
      "name": "精準弓弓箭手",
      "description": "Laser-sharp single-eye 瞖準與箭筒領子與木製弓."
    },
    "健身房_lifter": {
      "name": "鋼鐵觸手舉重者",
      "description": "流汗堅定臉舉起沉重鋼哑鈴!"
    },
    "擊劍手_duelist": {
      "name": "皇家擊劍決鬥者",
      "description": "貴族專注目光與清爽 fencing 花劍與勝利姿勢."
    },
    "master_主廚": {
      "name": "五星大師主廚",
      "description": "開心紅潤微笑在下方高白色主廚廚師帽一邊攪拌 up 湯."
    },
    "偵探_noir": {
      "name": "懸疑線索偵探",
      "description": "好奇眉毛, 單片眼鏡凝視, 獵鹿帽帽子, 與放大鏡片."
    },
    "太空人_cosmos": {
      "name": "深度太空太空人",
      "description": "寬大星光眼睛在內閃亮太空頭盔按住雷射信標."
    },
    "醫生_care": {
      "name": "Dr. 塔可 Medical 英雄",
      "description": "親切令人安心微笑與 head-mirror reflector, 聽診器, 與 care kit."
    },
    "消防員_救援": {
      "name": "火焰救援消防員",
      "description": "無畏消防員凝視在下方黃色救援頭盔與水水管."
    },
    "警察_巡邏": {
      "name": "港口巡邏警官",
      "description": "銳利巡邏眼睛在後方酷飛行員眼鏡, 尖頂帽子, 與哨子."
    },
    "飛行員_sky": {
      "name": "Sky 機長飛行員",
      "description": "英俊 aviator 護目鏡於飛行帽子與金色翅膀徽章與指南針."
    },
    "學者_grad": {
      "name": "頂尖榮譽畢業生",
      "description": "好学圓形眼鏡, 學士帽帽子, 深紅領帶, 與堆疊書籍."
    },
    "畫家_atelier": {
      "name": "畫室畫布畫家",
      "description": "如夢藝術眼睛, 天鵝絡貝雷帽, 與多彩畫筆."
    },
    "工程師_mech": {
      "name": "機甲 Pit 技巫",
      "description": "Oil-smudged 咧嘴笑與焊接護目鏡, 安全頭盔, 與扳手."
    },
    "photo_journalist": {
      "name": "獨家相機記者",
      "description": "敏銳 camera-flash 微笑與新聞帽子與單眼相機相機準備就緒."
    },
    "水管工_tako": {
      "name": "水管修理工工匠",
      "description": "滑稽開心咧嘴笑與濃密鬍子與可靠通管器道具."
    },
    "奧秘_巫師": {
      "name": "奧秘星星巫師",
      "description": "在星光尖頂帽子下閃爍著神秘的眼睛，手持一根奧秘魔杖。"
    },
    "聖騎士_knight": {
      "name": "銀色徽章 Paladin",
      "description": "高貴堅定眼睛在後方鋼頭盔 crest 與劍 & 盾牌."
    },
    "維京_raider": {
      "name": "北歐風暴維京人",
      "description": "咆哮獵牙咧嘴笑在下方彎曲有角頭盔與木製戰斗盾牌."
    },
    "celestial_天使": {
      "name": "熾天使光環天使",
      "description": "純潔幸福眼睛在下方浮動金色光環與癒癒光輝."
    },
    "小惡魔_rascal": {
      "name": "Crimson 俏皮小惡魔",
      "description": "好玩銳利咧嘴笑與可愛深紅角與發光藥水燒瓶."
    },
    "藥水_女巫": {
      "name": "午夜釀造女巫",
      "description": "狡黓像貓眨眼在下方 wide 女巫帽子釀造冒泡藥劑."
    },
    "錢金術士_sage": {
      "name": "盛大典籍錢金術士",
      "description": "好奇的眼鏡正在瀏覽一本打開的古老咒語書上發光的符文。"
    },
    "精靈_oracle": {
      "name": "月光精靈神諭者",
      "description": "寧靜宇嬙眼睛圍繞由金色頭環與浮動水晶寶珠."
    },
    "royal_弄臣": {
      "name": "嘉年華宮廷弄臣",
      "description": "傻氣 spiral-dizzy 眼睛, 好玩舌頭吐舌, 與 twin-bell 弄臣帽子!"
    },
    "龍_tamer": {
      "name": "餘燼龍馴龍者",
      "description": "燃燒 dragon-slit 眼睛與熾熱圍巾與水晶火焰寶珠."
    },
    "獨角獸_dreamer": {
      "name": "粉彩獨角獸夢想家",
      "description": "Heart-sparkling 眼睛在下方 pearlescent 獨角獸 horn 與花圍巾."
    },
    "海盜_corsair": {
      "name": "七海洋機長",
      "description": "大膽海盜咧嘴笑與三角帽帽子, 金色飾邊, 與閃亮寶藏金幣!"
    },
    "電競_專業": {
      "name": "Esports 競技場冠軍",
      "description": "Hyper-focused 玩家眼睛與 RGB neon 耳機與無線專業控制器."
    },
    "mecha_飛行員": {
      "name": "鋼彈機體機甲駕駛員",
      "description": "Zero-G 戰斗目光戴著 V-fin mecha crest 與戰術領子."
    },
    "vr_metaverse": {
      "name": "虛擬實境元宇宙潛水員",
      "description": "流線未來感虛擬實境耳機發光 neon 粉紅與驚詝 open 嘴巴."
    },
    "安卓_ai": {
      "name": "全息核心安卓機體",
      "description": "數位像素光學, 雙賽博觸角, 與浮動全息平板."
    },
    "像素_街機": {
      "name": "復古 8-位元 Arcade 少年",
      "description": "俏皮像素墨鏡, 帽子, 與 retro 主機控制器準備就緒的高分數."
    },
    "賽博_黑客": {
      "name": "霓虹網格網路行者",
      "description": "神秘 night-vision 光學破解防火牆於全息操作台."
    },
    "galactic_ranger": {
      "name": "星際艦隊雷射遊俠",
      "description": "大膽宇嬙微笑, 浮動 holo-halo, 與電漦爆能槍!"
    },
    "外星人_ufo": {
      "name": "宇宙幽飛物訪客",
      "description": "巨大閃爍外星人好奇眼睛, 發光觸角, 與太空寶珠."
    },
    "steampunk_發明家": {
      "name": "銅管齒輪發明家",
      "description": "古怪 monocle-goggle 發明家緊握閃亮黃銅扳手."
    },
    "賽博_偶像_v2": {
      "name": "虛擬歌手全息星星",
      "description": "雙發光 neon 賽博 headphones 與閃爍星星偶像目光."
    },
    "time_traveler": {
      "name": "時空傳送門旅人",
      "description": "震驚螺旋目光看著 time 彎曲透過金色口袋指南針."
    },
    "將軍_kabuto": {
      "name": "Crimson Kabuto Shogun",
      "description": "威嚴武士目光在下方金色新月 kabuto 與武士刀."
    },
    "忍者_shadow": {
      "name": "午夜影子忍者",
      "description": "銳利忍者眼睛在下方金屬頭帶護額與旋轉手裏劍."
    },
    "狐仙_shrine": {
      "name": "稻荷神社狐狸",
      "description": "狡黓好玩狐瞳眼睛與 white-red 狐狸耳朵與幸運籤."
    },
    "浪人_wandering": {
      "name": "流浪稻草浪人",
      "description": "酷 half-lidded 沉穩凝視遮蔭由 wide 竹斗笠帽子."
    },
    "太鼓_drummer": {
      "name": "祭典太鼓節奏",
      "description": "爆發祭典熱情與扭結祭典頭帶與雙鼓棒!"
    },
    "maiko_sakura": {
      "name": "京都髮簇舞者",
      "description": "優雅和服領子, 花卉髮簇髮夾, 與彩繪摺疊粉絲."
    },
    "溫泉_relax": {
      "name": "熱春天溫泉毛巾",
      "description": "幸福 steamed-out 困倦微笑與摺疊白色毛巾於頭與抹茶."
    },
    "拉麵_yatai": {
      "name": "攔位拉麵大師",
      "description": "令人垂涎的星光目光，戴著可愛的拉麵碗徽章與筷子！"
    },
    "達摩_luck": {
      "name": "金色幸運達摩",
      "description": "兇猛幸運物眉毛帶來好福氣與祭典燈籠."
    },
    "天狗_wind": {
      "name": "山天狗精靈",
      "description": "調皮的山間精靈，戴著紅色鬼面具護身符與神聖的風扇。"
    },
    "壽司_主廚_edo": {
      "name": "江戶壽司工匠",
      "description": "清爽扭結頭帶, 和服領子, 與新鮮鮭魚壽司拼盤!"
    },
    "偶像_center": {
      "name": "舞台中心星星偶像",
      "description": "耀眼星光眼睛, 閃爍皇冠, 緞帶, 與發光演唱會麥克風!"
    },
    "搖滾_shredder": {
      "name": "電音搖滾速彈手",
      "description": "狂野搖滾明星眨眼與星星墨鏡與 blazing 深紅電音吉他!"
    },
    "dj_club_spin": {
      "name": "霓虹唱盤 DJ",
      "description": "帶感 beat-dropping 微笑戴著錄音室 DJ 耳機與按住黑膠唱片."
    },
    "交響樂_maestro": {
      "name": "盛大管弦樂團指揮家",
      "description": "優雅音樂姿態與指揮帽子, 弓領帶, 與指揮棒魔杖."
    },
    "小提琴_virtuoso": {
      "name": "月光小提琴手",
      "description": "深情閉眼表情演奏光亮木製小提琴."
    },
    "爵士_trumpeter": {
      "name": "午夜爵士銅管",
      "description": "流暢深情律動與深色墨鏡, 貝雷帽, 與金色小號!"
    },
    "粉絲_wotagei": {
      "name": "超級粉絲應援棒",
      "description": "Heart-eyes 偶像支持者歡呼大聲與發光 dual-color lightstick!"
    },
    "卡拉OK_diva": {
      "name": "流行卡拉OK 巨星",
      "description": "唱歌心出來與 heart-shaped 眼鏡與無線麥克風!"
    },
    "低保真_chill": {
      "name": "低保真音樂学習節奏",
      "description": "昏昏欲睡平靜氛圍在下方舒適 headphones 與冒熱氣咖啡馬克杯."
    },
    "鼓_punk": {
      "name": "車庫龐克鼓手",
      "description": "反逆獵牙咧嘴笑, band-aid 臉頰, 尖刺髮夾, 與鼓棒."
    },
    "珍珠奶茶_lover": {
      "name": "黑糖糖珍珠粉絲",
      "description": "臉頰鼓起，啜飲著珍珠奶茶，戴著一頂可愛的珍珠奶茶杯子帽子！"
    },
    "法式_baker": {
      "name": "巴黎可頮麵包師",
      "description": "溫暖開心微笑, 莓果貝雷帽, 圍裙, 與酥脆金色法棍!"
    },
    "咖啡館_咖啡師": {
      "name": "拿鐵藝術咖啡師",
      "description": "迷人 café 眨眼與綠色咖啡師遮陽板, 圍裙, 與拿鐵馬克杯."
    },
    "甜點師_甜美": {
      "name": "草莓蛋糕甜點師",
      "description": "Heart-filled 眼睛裝飾甜美糕點與奶油緞帶 & whisk."
    },
    "冰淋淋_summer": {
      "name": "義式冰淋淋甜筒挖勺",
      "description": "神清氣爽開心吐舌舔著高聦雙球冰奶油 cone!"
    },
    "披薩_party": {
      "name": "芝士披薩夜晚",
      "description": "興奮芝士咧嘴笑按住熱騰融化義大利香腸披薩一片!"
    },
    "抹茶_master": {
      "name": "儀式 Matcha 主人",
      "description": "平靜傳統好客端上起泡宇治抹茶茶."
    },
    "飯團_picnic": {
      "name": "早晨野餐飯團",
      "description": "匆忙早晨 toast-style 可愛嘴巴大口咬海苔飯團!"
    },
    "鯻魚燒_festival": {
      "name": "甜美鯻魚燒點心",
      "description": "流口水開心閃爍眼睛按住溫暖金色 fish-shaped 鯻魚燒."
    },
    "章魚燒_grill": {
      "name": "大阪章魚燒翻面手",
      "description": "自豪滋滋作響主廚真眼與煎平底鍋翻動熱騰章魚丸子!"
    },
    "貓_black_cat": {
      "name": "午夜貓耳朵",
      "description": "調皮 cat-slit 眼睛, 鬍鬚, 鈴鐚領子, 與毛線球玩具!"
    },
    "兔子_兔子": {
      "name": "毛茸茸粉彩兔子",
      "description": "可愛垂耳兔子耳朵, 害羞紅潤臉紅, 與草莓緞帶."
    },
    "熊貓_竹": {
      "name": "困倦竹子熊貓",
      "description": "昏昏欲睡可愛眼睛在內圓形熊貓連帽衫抱著舒適枕頭."
    },
    "青蛙_rainy": {
      "name": "雨天第青蛙",
      "description": "開心圓形青蛙連帽衫保持干燥與巨大綠色葉子雨傘!"
    },
    "柴犬_inu": {
      "name": "忠誠柴犬犬連帽衫",
      "description": "興奮蹦跳小狗眼睛在內毛茸茸金色柴犬連帽衫!"
    },
    "熊_蜂蜜": {
      "name": "溫暖蜂蜜泰迪熊",
      "description": "甜美 teddy-bear 連帽衫, 柔和雀斑, 與滴落罐子的蜂蜜!"
    },
    "企鴵_chilly": {
      "name": "極地寒冷企鵝",
      "description": "圓滾可愛企鴵帽子與冬天圍巾與會吱吱叫黃色橡膠鴨子!"
    },
    "恐龍_chomp": {
      "name": "小咬恐龍",
      "description": "兇猛卻可愛露齒恐龍吼在內尖刺綠色恐龍連身衣!"
    },
    "大黃蜂_bee": {
      "name": "嗡嗡蜂蜜蜜蜂",
      "description": "發光好奇眼睛, 雙搖晃觸角, 與甜美金色蜂蜜罐子."
    },
    "困倦_pajama": {
      "name": "午夜星星睡衣",
      "description": "溫馨半睡半醒微笑與雲睡眠面具推起 up & 毛茸茸枕頭!"
    },
    "嫩芽_chill": {
      "name": "平靜葉子嫩芽",
      "description": "禪寧靜閉著微笑與新鮮小綠色葉子嫩芽在頂部頭."
    },
    "北極_parka": {
      "name": "北極探索者派克大衣",
      "description": "雪護目鏡於毛邊探險家帽子按住黃銅望遠鏡."
    },
    "狩獵旅行_ranger": {
      "name": "叢林狩獵旅行偵察員",
      "description": "好奇偵察眼睛在下方軟木頭盔窿視透過望遠鏡."
    },
    "牛仔_sheriff": {
      "name": "狂野西部警長塔可",
      "description": "狡黓真眼對峙凝視與 wide 牛仔帽子與金色星星徽章!"
    },
    "深海_diver": {
      "name": "深淵水肺潛水員",
      "description": "冒泡眓大眼睛水下驚奇與水肺面具與寶藏金幣!"
    },
    "釣魚者_fisher": {
      "name": "港口碼頭釣魚者",
      "description": "耐心平靜咧嘴笑與草太陽帽子與釣魚釣竿抛竿海洋!"
    },
    "聖誕老人_holiday": {
      "name": "冬天聖誕老人庫羅",
      "description": "歡樂紅潤臉頰聖誕老人微笑與毛茸茸 beard-mustache & 禮物盒子!"
    },
    "萬聖節_南瓜": {
      "name": "詭異南瓜燈籠",
      "description": "俏皮的詭譎可愛南瓜燈咧嘴笑著，提著一個不給糖就搗蛋的糖果桶！"
    },
    "春天_botanist": {
      "name": "春天草原花藝師",
      "description": "溫柔笑容滿面微笑在下方編辮花皇冠按住新鮮花束."
    },
    "秋天_舒適": {
      "name": "秋季楓葉針織",
      "description": "溫暖溫暖舒適眨眼在針織毛線帽緊握冒熱氣南瓜拿鐵!"
    },
    "登山者_peak": {
      "name": "頂峰山峰攀登者",
      "description": "Wind-kissed 勝利咧嘴笑於高山頂峰與探險指南針."
    },
    "營火_camper": {
      "name": "星空夜晚露營者",
      "description": "驚嘆眼睛看著螢火蟲與溫暖毛線帽與發光燈籠."
    },
    "極光_voyager": {
      "name": "極光冰旅人",
      "description": "耀眼棱鏡 crown-hood 探險家按住光芒四射北方水晶寶珠!"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "Driftling",
      "perks": [
        "每日最多可獲得30虛擬金幣",
        "2 彈幕顏色 (White, Sky Blue)",
        "150字元留言上限"
      ]
    },
    "1": {
      "name": "Wavewalker",
      "perks": [
        "50 虛擬金幣/天可獲得帽子",
        "3種彈幕顏色 + 300字元留言",
        "在庫羅商店解鎖頭像外框"
      ]
    },
    "2": {
      "name": "Reef 學者",
      "perks": [
        "80 虛擬金幣/天可獲得帽子",
        "4 彈幕顏色 + 霓虹輝光風格",
        "500字元留言上限"
      ]
    },
    "3": {
      "name": "深度探索者",
      "perks": [
        "120 虛擬金幣/天可獲得帽子",
        "5 彈幕顏色 + 像素復古風格",
        "800字元留言 & 額外吉祥物服裝"
      ]
    },
    "4": {
      "name": "深淵工匠",
      "perks": [
        "175 虛擬金幣/天可獲得帽子",
        "6 彈幕顏色 + 櫻花漸變風格",
        "1,200字元留言 + 聲望徽章光環"
      ]
    },
    "5": {
      "name": "Luminary 指揮家",
      "perks": [
        "250 虛擬金幣/天可獲得帽子",
        "全部7 彈幕顏色 + Gold 極光風格",
        "1,600字元留言 + 全部庫羅商店等級已解鎖"
      ]
    },
    "6": {
      "name": "海洋君主",
      "perks": [
        "每日最多可獲得400虛擬金幣",
        "君主Lv6皇冠徽章 & 2,000字元留言",
        "獨家皇冠極光吉祥物服裝資格"
      ]
    }
  },
  "checkinRewards": {
    "1": "第 1",
    "2": "第 2",
    "3": "第3 + Freeze",
    "4": "第 4",
    "5": "第 5",
    "6": "第 6",
    "7": "第 7 盛大"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "庫羅祭典: 櫻花海浪",
      "description": "慶祝秋季動畫首播祭典與季節任務與限量櫻花海浪徽章!",
      "badgeText": "限量 EVENT"
    }
  },
  "missions": {
    "mis_每日_checkin": {
      "title": "每日港口簽到",
      "description": "完成您的每日簽到連續一次今天."
    },
    "mis_每日_watch3": {
      "title": "觀看3 影片",
      "description": "今天觀看3部獨特影片或短片。"
    },
    "mis_每日_留言1": {
      "title": "留下用心留言",
      "description": "發布 at 至少1 留言在任何影片今天."
    },
    "mis_每日_share1": {
      "title": "分享影片",
      "description": "今天透過聊天或連結分享1部影片。"
    },
    "mis_weekly_watch10": {
      "title": "每週馬拉松探索者",
      "description": "觀看10影片期間目前週."
    },
    "mis_weekly_留言5": {
      "title": "每週社群聲音",
      "description": "留下5 留言在庫羅影片本週."
    },
    "mis_weekly_follow2": {
      "title": "探索新創作者",
      "description": "追蹤2頻道本週."
    },
    "mis_once_第一_follow": {
      "title": "第一夥伴盟友",
      "description": "追蹤您的第一庫羅影片創作者頻道."
    },
    "mis_once_第一_upload": {
      "title": "創作者出道",
      "description": "在工作室上傳您的第一部影片或短片。"
    },
    "mis_seasonal_matsuri_watch": {
      "title": "祭典觀看馬拉松",
      "description": "觀看5影片期間庫羅祭典季節祭典."
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "第一水花",
      "description": "觀看您的第一影片."
    },
    "ach_watch_10": {
      "title": "動畫愛好者",
      "description": "觀看10影片總計."
    },
    "ach_watch_25": {
      "title": "Series 馬拉松選手",
      "description": "觀看25影片總計."
    },
    "ach_watch_50": {
      "title": "Otaku 檔案管理員",
      "description": "觀看50影片總計."
    },
    "ach_min_30": {
      "title": "Half-Hour 潛水員",
      "description": "累積 30 分鐘觀看."
    },
    "ach_min_120": {
      "title": "Deep Stream Voyager",
      "description": "累積 120 分鐘觀看."
    },
    "ach_cmt_1": {
      "title": "第一澟澟",
      "description": "發布您的第一留言."
    },
    "ach_cmt_10": {
      "title": "Active 評論員",
      "description": "發布10 留言."
    },
    "ach_cmt_30": {
      "title": "Lorekeeper",
      "description": "發布30 留言."
    },
    "ach_follow_1": {
      "title": "夥伴新兵",
      "description": "追蹤1 頻道."
    },
    "ach_follow_5": {
      "title": "Circle 支持者",
      "description": "追蹤5頻道."
    },
    "ach_follow_12": {
      "title": "贊助者的創作者",
      "description": "追蹤12頻道."
    },
    "ach_share_1": {
      "title": "訊號閃光",
      "description": "分享1影片."
    },
    "ach_share_10": {
      "title": "海浪廣播員",
      "description": "分享10影片."
    },
    "ach_contrib_1": {
      "title": "聲音 & 詩篇盟友",
      "description": "擁有1個已通過的社群字幕或配音。"
    },
    "ach_contrib_5": {
      "title": "大師本地化公會",
      "description": "擁有5個已通過的社群字幕或配音。"
    },
    "ach_up_1": {
      "title": "第一首播",
      "description": "上傳1影片工作室."
    },
    "ach_up_5": {
      "title": "Rising 導演",
      "description": "上傳5影片."
    },
    "ach_up_15": {
      "title": "工作室傳奇",
      "description": "上傳15影片."
    },
    "ach_like_5": {
      "title": "Spark 的掌聲",
      "description": "獲得 5 按讚在您的影片."
    },
    "ach_like_25": {
      "title": "Crowd 最愛",
      "description": "獲得 25 按讚在您的影片."
    },
    "ach_like_100": {
      "title": "Acclaimed 作者",
      "description": "獲得 100 按讚在您的影片."
    },
    "ach_str_3": {
      "title": "穩定潮汐",
      "description": "達成 3-天簽到連續."
    },
    "ach_str_7": {
      "title": "每週錨點",
      "description": "達成 7-天簽到連續."
    },
    "ach_str_14": {
      "title": "不間斷目前",
      "description": "達成 14-天簽到連續."
    },
    "ach_str_30": {
      "title": "永恆 Voyager",
      "description": "達成 30-天簽到連續."
    },
    "ach_lvl_2": {
      "title": "Reef 晋升",
      "description": "達成等級 2 (Reef 學者)."
    },
    "ach_lvl_4": {
      "title": "Abyssal 晋升",
      "description": "達成等級 4 (Abyssal 工匠)."
    },
    "ach_lvl_6": {
      "title": "海洋君主",
      "description": "達成最高等級 6."
    },
    "ach_mis_1": {
      "title": "懸賞新手",
      "description": "領取 1 mission reward."
    },
    "ach_mis_10": {
      "title": "Taskmaster",
      "description": "領取 10 mission rewards."
    },
    "ach_coins_200": {
      "title": "珍珠收集者",
      "description": "獲得200終身虛擬金幣。"
    },
    "ach_coins_1000": {
      "title": "Sunken 寶庫",
      "description": "獲得1,000終身虛擬金幣。"
    },
    "ach_cos_1": {
      "title": "第一 Cosmetic",
      "description": "擁有1件來自庫羅商店的裝飾品。"
    },
    "ach_cos_5": {
      "title": "庫羅時尚達人",
      "description": "擁有 5 裝飾道具."
    },
    "ach_seasonal_sakura_wave": {
      "title": "櫻花海浪傳令官",
      "description": "限量徽章期間獲得的庫羅祭典: 櫻花海浪."
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "潮汐青色相框",
      "description": "為您的頭像打造發光的深海青色邊框。"
    },
    "frame_sakura": {
      "name": "櫻花綻放相框",
      "description": "柔和的櫻花粉靛漸層頭像光環。"
    },
    "frame_cyber_gold": {
      "name": "太陽君主相框",
      "description": "尊貴的金色賽博光暈相框。"
    },
    "frame_aurora": {
      "name": "極光矩陣相框",
      "description": "翠綠與電光青色的極光微光。"
    },
    "theme_obsidian": {
      "name": "黑曜波浪主題",
      "description": "您個人檔案上清爽的深藍點綴背景。"
    },
    "theme_sakura_night": {
      "name": "櫻花夜幕主題",
      "description": "櫻花黃昏卡片點綴。"
    },
    "theme_abyss_neon": {
      "name": "深淵霓虹網格",
      "description": "電光水藍紫色地平線光輝。"
    },
    "danmu_neon_glow": {
      "name": "霓虹發光彈幕",
      "description": "為您的飛越彈幕加上清爽的賽博光輝。"
    },
    "danmu_pixel_retro": {
      "name": "像素街機彈幕",
      "description": "銳利的復古街機描邊彈幕風格。"
    },
    "danmu_sakura_gradient": {
      "name": "櫻花漸層彈幕",
      "description": "雙色粉天藍彈幕書法。"
    },
    "danmu_gold_aurora": {
      "name": "金色極光彈幕",
      "description": "尊貴燦爛的金色彈幕風格。"
    },
    "pack_kuro_party": {
      "name": "庫羅派對貼圖包",
      "description": "解鎖派對與星光留言貼圖。"
    },
    "pack_sakura_chibi": {
      "name": "櫻花 Q 版貼圖",
      "description": "解鎖花開與安可留言貼圖。"
    },
    "item_streak_freeze": {
      "name": "連續簽到凍結水晶",
      "description": "若您錯過1天，可保護您的每日簽到連續紀錄。"
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "自訂吉祥物",
      "subtitle": "為塔科穿上115種獨特主題服裝與表情。",
      "badge": "吉祥物"
    },
    "sticker_pack": {
      "title": "貼圖包",
      "subtitle": "110種生動貼圖包，適用在影片留言串。",
      "badge": "貼圖"
    },
    "consumable": {
      "title": "實用道具",
      "subtitle": "125種連續簽到護盾、經驗值藥水與每日實用道具。",
      "badge": "道具"
    },
    "danmaku_style": {
      "title": "彈幕風格",
      "subtitle": "105種漂浮霓虹、復古與極光彈幕風格。",
      "badge": "彈幕"
    },
    "profile_theme": {
      "title": "個人檔案主題",
      "subtitle": "120種氛圍個人檔案卡片背景與發光配色。",
      "badge": "主題"
    },
    "avatar_frame": {
      "title": "頭像相框",
      "subtitle": "105種燦爛光環邊框，適用在您的個人檔案與排行榜。",
      "badge": "相框"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "經驗值藥水",
      "effect": "加速觀看與任務經驗值獲得"
    },
    "coin_magnet": {
      "name": "金幣磁鐵",
      "effect": "從每日活動吸引額外虛擬金幣"
    },
    "streak_charm": {
      "name": "連續簽到護符",
      "effect": "以 Ember 熱度強化簽到動能"
    },
    "danmu_boost": {
      "name": "彈幕增幅器",
      "effect": "提升即時留言在影片串流中的能見度"
    },
    "upload_turbo": {
      "name": "創作者加速器",
      "effect": "強化工作室首播發布獎勵"
    },
    "premiere_pass": {
      "name": "首播門票",
      "effect": "在直播間帶來前排首播的興奮感"
    },
    "live_beacon": {
      "name": "舞台信標",
      "effect": "向主持人廣播充滿活力的直播支持漣漪"
    },
    "quest_scroll": {
      "name": "任務卷軸",
      "effect": "為每日任務解鎖清爽的指引筆記"
    },
    "badge_polish": {
      "name": "徽章拋光劑",
      "effect": "為展示中的個人檔案徽章增添莊重光澤"
    },
    "aegis_core": {
      "name": "神盾核心",
      "effect": "緩衝連續港口簽到因延遲造成的影響"
    },
    "echo_amp": {
      "name": "音響擴大器",
      "effect": "調整聆聽室內的配樂清晰氛圍"
    },
    "archive_key": {
      "name": "寶庫鑰匙",
      "effect": "開啟精選收藏家寶庫，取得季節紀念品"
    },
    "lucky_pearl": {
      "name": "港口珍珠",
      "effect": "在獎勵寶箱間散發稀有的海洋好運"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "露珠",
      "duration": "30分鐘衝刺"
    },
    "ripple": {
      "name": "漣漪",
      "duration": "1小時場次"
    },
    "tide": {
      "name": "潮汐",
      "duration": "2小時行程"
    },
    "pulse": {
      "name": "脈動",
      "duration": "4小時時段"
    },
    "crest": {
      "name": "浪峰",
      "duration": "6小時班次"
    },
    "surge": {
      "name": "湧浪",
      "duration": "12小時跨度"
    },
    "prism": {
      "name": "稜鏡",
      "duration": "完整1天"
    },
    "nova": {
      "name": "新星",
      "duration": "2天"
    },
    "aurora": {
      "name": "極光",
      "duration": "3天"
    },
    "sovereign": {
      "name": "君主",
      "duration": "7天"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect}，在 {duration} 內提升 +{powerPct}%。",
  "danmuFamilies": {
    "laser": {
      "name": "雷射青色",
      "phrase": "HYPER SYNC"
    },
    "hologram": {
      "name": "全息紫色",
      "phrase": "HOLO STAGE"
    },
    "koi": {
      "name": "緋紅錦鯉",
      "phrase": "FESTIVAL HIT"
    },
    "starburst": {
      "name": "星爆金色",
      "phrase": "ENCORE MAX"
    },
    "mech": {
      "name": "機甲 HUD",
      "phrase": "UNIT-01 READY"
    },
    "frost": {
      "name": "冰川薄荷",
      "phrase": "CRYSTAL CLEAR"
    },
    "tempest": {
      "name": "暴風靛藍",
      "phrase": "STORM SURGE"
    },
    "ember": {
      "name": "夕陽餘燼",
      "phrase": "BLAZING SCENE"
    },
    "lofi": {
      "name": "卡帶低保真音樂",
      "phrase": "CHILL 60幀/秒"
    },
    "prism": {
      "name": "稜鏡萊姆",
      "phrase": "PERFECT LOOP"
    },
    "celestial": {
      "name": "天界玫瑰",
      "phrase": "STARLIGHT CHAT"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "串流",
      "desc": "適用於的乾淨高對比藥丸滑動"
    },
    "surge": {
      "name": "湧浪",
      "desc": "適用於的清爽充滿活力邊框條紋"
    },
    "wave": {
      "name": "波浪",
      "desc": "承載的絲滑雙色海洋掃掠"
    },
    "dash": {
      "name": "疾馳",
      "desc": "凸顯的空氣動力速度線軌跡"
    },
    "burst": {
      "name": "爆發",
      "desc": "放大的燦爛中心綻放徽章"
    },
    "spark": {
      "name": "火花",
      "desc": "以呈現的火花邊緣即時留言橫幅"
    },
    "ribbon": {
      "name": "緞帶",
      "desc": "以呈現的發光節慶緞帶書法"
    },
    "flash": {
      "name": "閃光",
      "desc": "以呈現的頻閃銳利首播亮點膠囊"
    },
    "drift": {
      "name": "漂移",
      "desc": "以打造的大氣電影院招牌框架"
    },
    "echo": {
      "name": "君主回音",
      "desc": "以呈現的尊貴雙光暈廣播名牌"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} 彈幕",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower} 光暈字體。",
  "stickerUniverses": {
    "harbor": {
      "name": "港口船員",
      "chips": [
        "Ahoy!",
        "Sail!",
        "Aye!"
      ]
    },
    "boba": {
      "name": "抹茶珍珠奶茶",
      "chips": [
        "Sip!",
        "Matcha!",
        "Yum!"
      ]
    },
    "console": {
      "name": "復古街機",
      "chips": [
        "1UP!",
        "Combo!",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "安可舞台",
      "chips": [
        "Encore!",
        "Spot!",
        "Bravo!"
      ]
    },
    "cyber": {
      "name": "Vektor 賽博",
      "chips": [
        "同步!",
        "Ping!",
        "Boost!"
      ]
    },
    "kotatsu": {
      "name": "冬季暖桌",
      "chips": [
        "Cozy!",
        "Snug!",
        "Warm!"
      ]
    },
    "taiko": {
      "name": "祭典太鼓",
      "chips": [
        "Don!",
        "Matsuri!",
        "Hype!"
      ]
    },
    "cosmos": {
      "name": "星際塔科",
      "chips": [
        "Orbit!",
        "Nova!",
        "Warp!"
      ]
    },
    "atelier": {
      "name": "像素工作室",
      "chips": [
        "Sketch!",
        "Muse!",
        "Draw!"
      ]
    },
    "dojo": {
      "name": "忍者道場",
      "chips": [
        "Swift!",
        "Dash!",
        "Focus!"
      ]
    },
    "lofi": {
      "name": "雨天低保真音樂",
      "chips": [
        "Chill!",
        "Mood!",
        "Beat!"
      ]
    },
    "reef": {
      "name": "深淵珊瑚礁",
      "chips": [
        "Splash!",
        "Dive!",
        "Pearl!"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "生動套組",
      "editionWords": [
        "Joy",
        "Wink",
        "Hi!"
      ],
      "desc": "解鎖適用於的動畫留言小卡"
    },
    "moods": {
      "name": "每日心情",
      "editionWords": [
        "Sip",
        "Relax",
        "Note"
      ],
      "desc": "受啟發的日常觀眾反應"
    },
    "trio": {
      "name": "Q 版三人組",
      "editionWords": [
        "Trio",
        "Wave",
        "Cutie"
      ],
      "desc": "以呈現的可愛三徽章收藏貼圖"
    },
    "party": {
      "name": "觀影派對",
      "editionWords": [
        "Popcorn",
        "Watch",
        "Join!"
      ],
      "desc": "以首播與一起觀看歡呼為主題"
    },
    "emotes": {
      "name": "即時表情",
      "editionWords": [
        "直播!",
        "聊天",
        "Echo"
      ],
      "desc": "適用於的清爽即時聊天風格反應印章"
    },
    "stamps": {
      "name": "工匠印章",
      "editionWords": [
        "Stamp",
        "Seal",
        "Ink"
      ],
      "desc": "專為打造的風格化創作者認可徽章"
    },
    "cheers": {
      "name": "應援團",
      "editionWords": [
        "Cheer!",
        "Wave",
        "Raise"
      ],
      "desc": "來自的高能量粉絲支持貼圖"
    },
    "drops": {
      "name": "安可掉落",
      "editionWords": [
        "Drop!",
        "Flash",
        "Encore"
      ],
      "desc": "適用於的收藏安可版留言貼圖"
    },
    "deluxe": {
      "name": "豪華盒裝",
      "editionWords": [
        "Crown",
        "Foil",
        "VIP"
      ],
      "desc": "的招牌燙金邊豪華貼圖套組"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName} 收藏。",
  "frameSeries": {
    "arcane": {
      "name": "奧祕虹膜",
      "hue": "紫青微光"
    },
    "solaris": {
      "name": "太陽烈焰",
      "hue": "琥珀緋紅光芒"
    },
    "glacier": {
      "name": "冰川霜凍",
      "hue": "結晶冰藍"
    },
    "blossom": {
      "name": "桃花綻放",
      "hue": "花瓣玫瑰薄霧"
    },
    "jade": {
      "name": "翡翠燈籠",
      "hue": "發光翠綠翡翠"
    },
    "nebula": {
      "name": "星雲漂移",
      "hue": "宇宙品紅靛藍"
    },
    "voltage": {
      "name": "電壓萊姆",
      "hue": "電光萊姆青色"
    },
    "crimson": {
      "name": "緋紅鬼怪",
      "hue": "紅寶石與漆金"
    },
    "coral": {
      "name": "珊瑚潟湖",
      "hue": "珊瑚礁桃青"
    },
    "prism": {
      "name": "稜鏡光譜",
      "hue": "三色帶光學彩虹"
    },
    "midnight": {
      "name": "月光靛藍",
      "hue": "午夜藍寶石潮汐"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "徽章",
      "desc": "以打造的雕刻徽章環"
    },
    "orbit": {
      "name": "軌道",
      "desc": "以分層的雙軌軌道邊框"
    },
    "prism": {
      "name": "稜鏡",
      "desc": "散發的折射水晶切割邊框"
    },
    "halo": {
      "name": "光暈",
      "desc": "以釉面的柔和漫射發光光暈"
    },
    "vortex": {
      "name": "漩渦",
      "desc": "伴隨旋轉的渦旋深流邊緣"
    },
    "filigree": {
      "name": "金絲花紋",
      "desc": "以鑲嵌的精緻工匠金絲花紋飾邊"
    },
    "beacon": {
      "name": "信標",
      "desc": "脈動的港口燈塔信標環"
    },
    "lattice": {
      "name": "格柵",
      "desc": "以編織的精密幾何格柵帶"
    },
    "sigil": {
      "name": "印記",
      "desc": "以封印的檔案管理員奧祕印記環"
    },
    "crown": {
      "name": "冠冕",
      "desc": "以鍛造的君主分層冠冕相框"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} 相框",
  "frameItemDescTemplate": "{craftDesc} {hue}。",
  "themeBiomes": {
    "harbor": {
      "name": "月光港口",
      "region": "沿海燈籠碼頭"
    },
    "kagero": {
      "name": "Kagero 舞台",
      "region": "工作室合成聚光燈"
    },
    "polar": {
      "name": "極地尖塔",
      "region": "北極水晶尖塔"
    },
    "courtyard": {
      "name": "花開庭院",
      "region": "飄落的櫻花花瓣"
    },
    "arcade": {
      "name": "絲絨街機",
      "region": "復古機台掃描線"
    },
    "trench": {
      "name": "珊瑚海溝",
      "region": "生物發光珊瑚礁水流"
    },
    "loft": {
      "name": "星光閣樓",
      "region": "午夜屋頂星座"
    },
    "bamboo": {
      "name": "竹林薄霧",
      "region": "寧靜翡翠森林薄霧"
    },
    "shibuya": {
      "name": "霓虹十字路口",
      "region": "雨濕賽博十字路口"
    },
    "observatory": {
      "name": "彗星穹頂",
      "region": "玻璃天文地平線"
    },
    "shrine": {
      "name": "緋紅鳥居",
      "region": "琥珀節慶神社階梯"
    },
    "vault": {
      "name": "黑曜寶庫",
      "region": "多面暗色玄武岩廳堂"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "黃昏",
      "mood": "溫暖夕陽琥珀光輝"
    },
    "midnight": {
      "name": "午夜",
      "mood": "平靜午夜蔚藍光澤"
    },
    "aurora": {
      "name": "極光",
      "mood": "變幻的翠綠天空緞帶"
    },
    "horizon": {
      "name": "地平線",
      "mood": "清爽寬螢幕黎明漸層"
    },
    "mirage": {
      "name": "海市蜃樓",
      "mood": "虹彩蒸汽波薄霧"
    },
    "glow": {
      "name": "脈動",
      "mood": "律動霓虹輪廓光暈"
    },
    "frost": {
      "name": "霜凍",
      "mood": "霜覆藍寶石冰面光澤"
    },
    "prism": {
      "name": "稜鏡",
      "mood": "光譜分離光折射"
    },
    "eclipse": {
      "name": "日食",
      "mood": "壯觀的日冕邊緣"
    },
    "sovereign": {
      "name": "天界",
      "mood": "莊嚴鎏金星光氛圍"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName} 主題",
  "themeItemDescTemplate": "個人檔案背景融合 {region} 與 {mood}。",
  "checkinDayVisuals": {
    "1": "港口黎明 • 每週連續簽到的第一步",
    "2": "開闊天空草原 • 每日金幣與經驗值加成",
    "3": "北極冰川 • 第 3 天金幣與經驗值獎勵",
    "4": "稜鏡透鏡實驗室 • 遞增虛擬金幣獎勵",
    "5": "全息交響舞台 • 創作者與觀眾經驗值加成",
    "6": "極光夜空地平線 • 距離盛大之日僅一步之遙",
    "7": "海洋極光 • 盛大獎勵 +90 金幣與 +100 經驗值"
  },
  "levelTierVisuals": {
    "0": "起始地平線的開闊海浪水域",
    "1": "與你的夥伴一起探索明亮天空",
    "2": "發光幾何珊瑚礁建築",
    "3": "潛入結晶極地海溝深處",
    "4": "深淵全息交響樂廳",
    "5": "策展人精密光學星辰廳堂",
    "6": "極光下的海洋君主"
  },
  "shopVisualMap": {
    "frame_ocean": "清爽深海青色徽章光輝",
    "frame_sakura": "柔和黃昏花開光環",
    "frame_cyber_gold": "精密金色光學光暈",
    "frame_aurora": "翠綠極地極光微光",
    "theme_obsidian": "深色黑曜冰川藍卡片",
    "theme_sakura_night": "紫色夜幕地平線主題",
    "theme_abyss_neon": "發光深淵幾何矩陣",
    "danmu_neon_glow": "全息霓虹彈幕光輝",
    "danmu_pixel_retro": "經典街機描邊彈幕風格",
    "danmu_sakura_gradient": "流暢花開到天空彈幕書法",
    "danmu_gold_aurora": "極地天空上的燦爛金色光暈",
    "pack_kuro_party": "歡樂派對留言貼圖",
    "pack_sakura_chibi": "節慶 Q 版留言貼圖",
    "outfit_sailor_cap": "準備揚帆橫越開闊水域",
    "outfit_sakura_bow": "秋日花開緞帶造型",
    "outfit_cyber_visor": "來自 Vektor 實驗室的未來 AR 光學裝置",
    "outfit_oni_mask": "限量庫羅祭典舞台面具",
    "outfit_crown_aurora": "皇家極光水晶君主皇冠",
    "item_streak_freeze": "保護每日連續簽到的冰川護盾"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "發光頭像邊框",
    "profile_theme": "個人檔案卡片場景主題",
    "danmaku_style": "即時彈幕文字效果",
    "sticker_pack": "社群留言貼圖包",
    "mascot_outfit": "獨家庫羅吉祥物配件",
    "default": "每日進度實用道具"
  }
};

export const zhHantServices = {
  "moods": {
    "chill": {
      "label": "放鬆",
      "tagline": "輕鬆自在的步調，讓您放鬆身心"
    },
    "hype": {
      "label": "熱血",
      "tagline": "高能量動作與衝勁"
    },
    "focus": {
      "label": "專注",
      "tagline": "深度投入與穩定的專注力"
    },
    "cozy": {
      "label": "溫馨",
      "tagline": "溫暖、令人安心的氛圍"
    },
    "emotional": {
      "label": "感性",
      "tagline": "真摯的故事與動人的情節"
    },
    "funny": {
      "label": "搞笑",
      "tagline": "輕鬆幽默與笑聲"
    },
    "dark": {
      "label": "黑暗",
      "tagline": "懸疑、驚悚與深夜謎團"
    },
    "educational": {
      "label": "教育",
      "tagline": "見解、科學與深度探討"
    }
  },
  "moodPeriods": {
    "morning": "專注早晨",
    "midday": "正午探索",
    "evening": "夜晚放鬆",
    "night": "深夜"
  },
  "xrayCategories": {
    "character": "角色",
    "voice_actor": "配音員",
    "music_track": "音樂曲目",
    "location": "地點",
    "trivia": "冷知識"
  },
  "contrastPresets": {
    "high_contrast_dark": "高對比深色",
    "high_contrast_yellow": "高對比黃色",
    "light_box": "亮色框",
    "default": "預設"
  },
  "duetSupport": {
    "noMediaDevices": "此瀏覽器未提供相機/麥克風擷取功能 (getUserMedia)。",
    "noMediaRecorder": "此瀏覽器不支援用於合唱錄製的 MediaRecorder。",
    "noCaptureStream": "此瀏覽器不支援用於合唱合成的 canvas.captureStream。"
  },
  "policyAntiHarassment": {
    "blocked": "您無法與這位創作者互動，因為您的帳號在對方的封鎖名單上。",
    "mentionDisabled": "這位使用者已啟用一鍵防騷擾功能，不接收 @ 提及。",
    "oneClickFollowedOnly": "受一鍵防騷擾保護（僅限已追蹤的帳號）。",
    "disabledAll": "這位使用者已在訊息設定中停用此互動。",
    "followedOnly": "僅限這位使用者追蹤的帳號（防騷擾設定）。"
  },
  "security": {
    "webAuthn": {
      "insecureContext": "網絡認證通行密鑰需要安全的 HTTPS 或 localhost 來源。",
      "unsupported": "此網頁檢視或瀏覽器不支援網絡認證。",
      "supported": "此裝置支援網絡認證通行密鑰。"
    },
    "appCheck": {
      "configuredLabel": "已存在 reCAPTCHA 金鑰（本機用戶端執行階段）",
      "localLabel": "僅本機本地資料庫模式；無伺服器應用程式 Check 強制執行",
      "configuredDetail": "已設定 VITE_RECAPTCHA_SITE_KEY，而有效的持續性儲存會在本機本地資料庫中執行，且無遠端 Firebase 伺服器強制執行端點。",
      "localDetail": "庫羅影片在本機本地資料庫 / 網頁檢視模式中執行；Firebase 應用程式 Check 權杖在此不會由伺服器強制執行。"
    },
    "checkup": {
      "passwordTitle": "密碼憑證",
      "passwordDescHasPwd": "帳號密碼受 PBKDF2 SHA-256保護。",
      "passwordDescGoogle": "帳號透過谷歌登入，無本機密碼。",
      "passwordVerified": "已驗證",
      "passwordReview": "檢閱",
      "mfaTitle": "兩步驟驗證 (一次性密碼 / 通行密鑰)",
      "mfaDesc": "以6位數驗證碼或裝置通行密鑰保護登入與敏感操作。",
      "statusEnabled": "已啟用",
      "statusDisabled": "已停用",
      "recoveryTitle": "備用復原代碼",
      "recoveryDesc": "若驗證器遺失，請保留一次性備用代碼。",
      "recoveryRemaining": "剩餘 {數量} 組",
      "sessionsTitle": "活躍工作階段衛生",
      "sessionsDesc": "撤銷超過30天未使用的過期或陌生裝置。",
      "sessionsClean": "乾淨",
      "sessionsStale": "{數量} 個過期",
      "appLockTitle": "本機應用程式鎖定 (個人識別碼)",
      "appLockDesc": "在切換至背景或閒置一段時間後鎖定應用程式畫面。"
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "開放3D 電影院、賽璐璐著色與綁定",
    "demo_ch_2": "合成器場次、原聲音樂與原聲演出",
    "demo_ch_3": "4K 野生動物、極光與太空紀錄片",
    "demo_ch_4": "4K 超高畫質、240 幀/秒慢動作與精密動作實驗室",
    "demo_ch_5": "4K 科幻、風景之旅與世界紀錄片"
  }
};

export const zhHantAnalytics = {
  "cards": {
    "geography": {
      "title": "地理位置",
      "subtitle": "依地區劃分的觀眾占比",
      "expandLabel": "查看所有國家",
      "collapseLabel": "顯示較少國家",
      "rows": {
        "af": {
      "label": "阿富汗"
   },
   "al": {
      "label": "阿爾巴尼亞"
   },
   "dz": {
      "label": "阿爾及利亞"
   },
   "ad": {
      "label": "安道爾"
   },
   "ao": {
      "label": "安哥拉"
   },
   "ag": {
      "label": "安地卡及巴布達"
   },
   "ar": {
      "label": "阿根廷"
   },
   "am": {
      "label": "亞美尼亞"
   },
   "au": {
      "label": "澳洲"
   },
   "at": {
      "label": "奧地利"
   },
   "az": {
      "label": "亞塞拜然"
   },
   "bs": {
      "label": "巴哈馬"
   },
   "bh": {
      "label": "巴林"
   },
   "bd": {
      "label": "孟加拉"
   },
   "bb": {
      "label": "巴貝多"
   },
   "by": {
      "label": "白俄羅斯"
   },
   "be": {
      "label": "比利時"
   },
   "bz": {
      "label": "貝里斯"
   },
   "bj": {
      "label": "貝南"
   },
   "bt": {
      "label": "不丹"
   },
   "bo": {
      "label": "玻利維亞"
   },
   "ba": {
      "label": "波士尼亞與赫塞哥維納"
   },
   "bw": {
      "label": "波札那"
   },
   "br": {
      "label": "巴西"
   },
   "bn": {
      "label": "汶萊"
   },
   "bg": {
      "label": "保加利亞"
   },
   "bf": {
      "label": "布吉納法索"
   },
   "bi": {
      "label": "蒲隆地"
   },
   "kh": {
      "label": "柬埔寨"
   },
   "cm": {
      "label": "喀麥隆"
   },
   "ca": {
      "label": "加拿大"
   },
   "cv": {
      "label": "維德角"
   },
   "cf": {
      "label": "中非共和國"
   },
   "td": {
      "label": "查德"
   },
   "cl": {
      "label": "智利"
   },
   "cn": {
      "label": "中國"
   },
   "co": {
      "label": "哥倫比亞"
   },
   "km": {
      "label": "葛摩"
   },
   "cr": {
      "label": "哥斯大黎加"
   },
   "hr": {
      "label": "克羅埃西亞"
   },
   "cu": {
      "label": "古巴"
   },
   "cy": {
      "label": "賽普勒斯"
   },
   "cz": {
      "label": "捷克共和國"
   },
   "cd": {
      "label": "剛果民主共和國"
   },
   "dk": {
      "label": "丹麥"
   },
   "dj": {
      "label": "吉布地"
   },
   "dm": {
      "label": "多米尼克"
   },
   "do": {
      "label": "多明尼加共和國"
   },
   "ec": {
      "label": "厄瓜多"
   },
   "eg": {
      "label": "埃及"
   },
   "sv": {
      "label": "薩爾瓦多"
   },
   "gq": {
      "label": "赤道幾內亞"
   },
   "er": {
      "label": "厄利垂亞"
   },
   "ee": {
      "label": "愛沙尼亞"
   },
   "sz": {
      "label": "史瓦帝尼"
   },
   "et": {
      "label": "衣索比亞"
   },
   "fm": {
      "label": "密克羅尼西亞聯邦"
   },
   "fj": {
      "label": "斐濟"
   },
   "fi": {
      "label": "芬蘭"
   },
   "fr": {
      "label": "法國"
   },
   "ga": {
      "label": "加彭"
   },
   "gm": {
      "label": "甘比亞"
   },
   "ge": {
      "label": "喬治亞"
   },
   "de": {
      "label": "德國"
   },
   "gh": {
      "label": "迦納"
   },
   "gr": {
      "label": "希臘"
   },
   "gd": {
      "label": "格瑞那達"
   },
   "gt": {
      "label": "瓜地馬拉"
   },
   "gn": {
      "label": "幾內亞"
   },
   "gw": {
      "label": "幾內亞比索"
   },
   "gy": {
      "label": "蓋亞那"
   },
   "ht": {
      "label": "海地"
   },
   "va": {
      "label": "教廷"
   },
   "hn": {
      "label": "宏都拉斯"
   },
   "hu": {
      "label": "匈牙利"
   },
   "is": {
      "label": "冰島"
   },
   "在": {
      "label": "印度"
   },
   "id": {
      "label": "印尼"
   },
   "ir": {
      "label": "伊朗"
   },
   "iq": {
      "label": "伊拉克"
   },
   "ie": {
      "label": "愛爾蘭"
   },
   "il": {
      "label": "以色列"
   },
   "it": {
      "label": "義大利"
   },
   "ci": {
      "label": "象牙海岸"
   },
   "jm": {
      "label": "牙買加"
   },
   "jp": {
      "label": "日本"
   },
   "jo": {
      "label": "約旦"
   },
   "kz": {
      "label": "哈薩克"
   },
   "ke": {
      "label": "肯亞"
   },
   "ki": {
      "label": "吉里巴斯"
   },
   "kw": {
      "label": "科威特"
   },
   "kg": {
      "label": "吉爾吉斯"
   },
   "la": {
      "label": "寮國"
   },
   "lv": {
      "label": "拉脫維亞"
   },
   "lb": {
      "label": "黎巴嫩"
   },
   "ls": {
      "label": "賴索托"
   },
   "lr": {
      "label": "賴比瑞亞"
   },
   "ly": {
      "label": "利比亞"
   },
   "li": {
      "label": "列支敦斯登"
   },
   "lt": {
      "label": "立陶宛"
   },
   "lu": {
      "label": "盧森堡"
   },
   "mg": {
      "label": "馬達加斯加"
   },
   "mw": {
      "label": "馬拉威"
   },
   "my": {
      "label": "馬來西亞"
   },
   "mv": {
      "label": "馬爾地夫"
   },
   "ml": {
      "label": "馬利"
   },
   "mt": {
      "label": "馬爾他"
   },
   "mh": {
      "label": "馬紹爾群島"
   },
   "mr": {
      "label": "茅利塔尼亞"
   },
   "mu": {
      "label": "模里西斯"
   },
   "mx": {
      "label": "墨西哥"
   },
   "md": {
      "label": "摩爾多瓦"
   },
   "mc": {
      "label": "摩納哥"
   },
   "mn": {
      "label": "蒙古"
   },
   "me": {
      "label": "蒙特內哥羅"
   },
   "ma": {
      "label": "摩洛哥"
   },
   "mz": {
      "label": "莫三比克"
   },
   "mm": {
      "label": "緬甸"
   },
   "na": {
      "label": "納米比亞"
   },
   "nr": {
      "label": "諾魯語"
   },
   "np": {
      "label": "尼泊爾"
   },
   "nl": {
      "label": "荷蘭"
   },
   "nz": {
      "label": "紐西蘭"
   },
   "ni": {
      "label": "尼加拉瓜"
   },
   "ne": {
      "label": "尼日"
   },
   "ng": {
      "label": "奈及利亞"
   },
   "kp": {
      "label": "北韓"
   },
   "mk": {
      "label": "北馬其頓"
   },
   "no": {
      "label": "挪威"
   },
   "om": {
      "label": "阿曼"
   },
   "pk": {
      "label": "巴基斯坦"
   },
   "pw": {
      "label": "帛琉"
   },
   "ps": {
      "label": "巴勒斯坦"
   },
   "pa": {
      "label": "巴拿馬"
   },
   "pg": {
      "label": "巴布亞紐幾內亞"
   },
   "py": {
      "label": "巴拉圭"
   },
   "pe": {
      "label": "秘魯"
   },
   "ph": {
      "label": "菲律賓"
   },
   "pl": {
      "label": "波蘭"
   },
   "pt": {
      "label": "葡萄牙"
   },
   "qa": {
      "label": "卡達"
   },
   "cg": {
      "label": "剛果共和國"
   },
   "ro": {
      "label": "羅馬尼亞"
   },
   "ru": {
      "label": "俄羅斯"
   },
   "rw": {
      "label": "盧安達"
   },
   "kn": {
      "label": "聖克里斯多福及尼維斯"
   },
   "lc": {
      "label": "聖露西亞"
   },
   "vc": {
      "label": "聖文森及格瑞那丁"
   },
   "ws": {
      "label": "薩摩亞"
   },
   "sm": {
      "label": "聖馬利諾"
   },
   "st": {
      "label": "聖多美及普林西比"
   },
   "sa": {
      "label": "沙烏地阿拉伯"
   },
   "sn": {
      "label": "塞內加爾"
   },
   "rs": {
      "label": "塞爾維亞"
   },
   "sc": {
      "label": "塞席爾"
   },
   "sl": {
      "label": "獅子山"
   },
   "sg": {
      "label": "新加坡"
   },
   "sk": {
      "label": "斯洛伐克"
   },
   "si": {
      "label": "斯洛維尼亞"
   },
   "sb": {
      "label": "索羅門群島"
   },
   "so": {
      "label": "索馬利亞"
   },
   "za": {
      "label": "南非"
   },
   "kr": {
      "label": "南韓"
   },
   "ss": {
      "label": "南蘇丹"
   },
   "es": {
      "label": "西班牙"
   },
   "lk": {
      "label": "斯里蘭卡"
   },
   "sd": {
      "label": "蘇丹"
   },
   "sr": {
      "label": "蘇利南"
   },
   "se": {
      "label": "瑞典"
   },
   "ch": {
      "label": "瑞士"
   },
   "sy": {
      "label": "敘利亞"
   },
   "tj": {
      "label": "塔吉克"
   },
   "tz": {
      "label": "坦尚尼亞"
   },
   "th": {
      "label": "泰國"
   },
   "tl": {
      "label": "東帝汶"
   },
   "tg": {
      "label": "多哥"
   },
   "": {
      "label": "東加"
   },
   "tt": {
      "label": "千里達及托巴哥"
   },
   "tn": {
      "label": "突尼西亞"
   },
   "tm": {
      "label": "土庫曼"
   },
   "tv": {
      "label": "吐瓦魯"
   },
   "tr": {
      "label": "土耳其"
   },
   "ug": {
      "label": "烏干達"
   },
   "ua": {
      "label": "烏克蘭"
   },
   "ae": {
      "label": "阿拉伯聯合大公國"
   },
   "gb": {
      "label": "英國"
   },
   "us": {
      "label": "美國"
   },
   "uy": {
      "label": "烏拉圭"
   },
   "uz": {
      "label": "烏茲別克"
   },
   "vu": {
      "label": "萬那杜"
   },
   "ve": {
      "label": "委內瑞拉"
   },
   "vn": {
      "label": "越南"
   },
   "ye": {
      "label": "葉門"
   },
   "zm": {
      "label": "尚比亞"
   },
   "zw": {
      "label": "辛巴威"
        },
        "other": {
          "label": "其他國家"
        }
      },
      "expandedRows": {
        "my": "馬來西亞",
        "ph": "菲律賓",
        "gb": "英國",
        "kr": "南韓"
      }
    },
    "gender": {
      "title": "性別",
      "subtitle": "觀眾性別分布",
      "rows": {
        "male": {
          "label": "男性"
        },
        "female": {
          "label": "女性"
        },
        "user_specified": {
          "label": "使用者指定"
        }
      }
    },
    "traffic_sources": {
      "title": "觀眾如何找到此頻道",
      "subtitle": "主要流量獲取來源",
      "rows": {
        "yt_search": {
          "label": "油管搜尋"
        },
        "suggested": {
          "label": "推薦影片"
        },
        "browse": {
          "label": "瀏覽功能"
        },
        "external": {
          "label": "外部來源"
        },
        "channel_pages": {
          "label": "頻道頁面"
        },
        "playlists": {
          "label": "播放清單"
        },
        "notifications": {
          "label": "通知"
        },
        "other_sources": {
          "label": "其他來源"
        }
      }
    },
    "device_type": {
      "title": "裝置類型",
      "subtitle": "用來觀看您頻道的裝置",
      "rows": {
        "phone": {
          "label": "手機"
        },
        "laptop": {
          "label": "筆記型電腦"
        },
        "desktop": {
          "label": "桌上型電腦"
        },
        "television": {
          "label": "電視"
        },
        "tablet": {
          "label": "平板電腦"
        }
      }
    },
    "age": {
      "title": "年齡",
      "subtitle": "觀眾年齡層分布",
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
      "title": "熱門字幕/CC 語言",
      "subtitle": "最常啟用的字幕軌道",
      "rows": {
            "cc_af": {
          "label": "南非荷蘭語"
     },
     "cc_sq": {
          "label": "阿爾巴尼亞語"
     },
     "cc_am": {
          "label": "阿姆哈拉語"
     },
     "cc_ar": {
          "label": "阿拉伯語"
     },
     "cc_arc": {
          "label": "阿拉姆語"
     },
     "cc_hy": {
          "label": "亞美尼亞語"
     },
     "cc_ay": {
          "label": "艾馬拉語"
     },
     "cc_az": {
          "label": "亞塞拜然語"
     },
     "cc_be": {
          "label": "白俄羅斯語"
     },
     "cc_bzj": {
          "label": "貝里斯克里奧爾語"
     },
     "cc_bn": {
          "label": "孟加拉語"
     },
     "cc_ber": {
          "label": "柏柏語"
     },
     "cc_bi": {
          "label": "比斯拉馬語"
     },
     "cc_bs": {
          "label": "波士尼亞語"
     },
     "cc_bg": {
          "label": "保加利亞語"
     },
     "cc_my": {
          "label": "緬甸語"
     },
     "cc_ca": {
          "label": "加泰隆尼亞語"
     },
     "cc_ny": {
          "label": "契瓦語"
     },
     "cc_chb": {
          "label": "奇巴爾韋語"
     },
     "cc_zh-Hans": {
          "label": "中文（簡體）"
     },
     "cc_zh-TW": {
          "label": "中文（臺灣）"
     },
     "cc_zh-Hant": {
          "label": "中文（繁體）"
     },
     "cc_zdj": {
          "label": "葛摩語"
     },
     "cc_hr": {
          "label": "克羅埃西亞語"
     },
     "cc_cs": {
          "label": "捷克語"
     },
     "cc_da": {
          "label": "丹麥語"
     },
     "cc_prs": {
          "label": "達利語"
     },
     "cc_nl": {
          "label": "荷蘭語"
     },
     "cc_dz": {
          "label": "宗喀語"
     },
     "cc_en": {
          "label": "英語"
     },
     "cc_et": {
          "label": "愛沙尼亞語"
     },
     "cc_hif": {
          "label": "斐濟印地語"
     },
     "cc_fj": {
          "label": "斐濟語"
     },
     "cc_fil": {
          "label": "菲律賓語"
     },
     "cc_fi": {
          "label": "芬蘭語"
     },
     "cc_fr": {
          "label": "法語"
     },
     "cc_ka": {
          "label": "喬治亞語"
     },
     "cc_de": {
          "label": "德語"
     },
     "cc_gil": {
          "label": "吉爾伯特語"
     },
     "cc_el": {
          "label": "希臘語"
     },
     "cc_gn": {
          "label": "瓜拉尼語"
     },
     "cc_ht": {
          "label": "海地克里奧爾語"
     },
     "cc_he": {
          "label": "希伯來語"
     },
     "cc_hz": {
          "label": "赫雷羅語"
     },
     "cc_hi": {
          "label": "印地語"
     },
     "cc_ho": {
          "label": "希里莫圖語"
     },
     "cc_hu": {
          "label": "匈牙利語"
     },
     "cc_is": {
          "label": "冰島語"
     },
     "cc_id": {
          "label": "印尼語"
     },
     "cc_ga": {
          "label": "愛爾蘭語"
     },
     "cc_it": {
          "label": "義大利語"
     },
     "cc_jam": {
          "label": "牙買加方言"
     },
     "cc_ja": {
          "label": "日語"
     },
     "cc_jv": {
          "label": "爪哇語"
     },
     "cc_kck": {
          "label": "卡蘭加語"
     },
     "cc_kk": {
          "label": "哈薩克語"
     },
     "cc_km": {
          "label": "高棉語"
     },
     "cc_naq": {
          "label": "科伊科伊語"
     },
     "cc_khi": {
          "label": "科伊桑語"
     },
     "cc_kg": {
          "label": "剛果語"
     },
     "cc_rw": {
          "label": "盧安達語"
     },
     "cc_rn": {
          "label": "隆迪語"
     },
     "cc_ko": {
          "label": "韓語"
     },
     "cc_kwn": {
          "label": "寬加利語"
     },
     "cc_ky": {
          "label": "吉爾吉斯語"
     },
     "cc_lo": {
          "label": "寮語"
     },
     "cc_la": {
          "label": "拉丁語"
     },
     "cc_lv": {
          "label": "拉脫維亞語"
     },
     "cc_ln": {
          "label": "林加拉語"
     },
     "cc_lt": {
          "label": "立陶宛語"
     },
     "cc_loz": {
          "label": "洛齊語"
     },
     "cc_lb": {
          "label": "盧森堡語"
     },
     "cc_mk": {
          "label": "馬其頓語"
     },
     "cc_mg": {
          "label": "馬拉加斯語"
     },
     "cc_ms": {
          "label": "馬來語"
     },
     "cc_dv": {
          "label": "馬爾地夫語"
     },
     "cc_mt": {
          "label": "馬爾他語"
     },
     "cc_mh": {
          "label": "馬紹爾語"
     },
     "cc_mfe": {
          "label": "模里西斯克里奧爾語"
     },
     "cc_mn": {
          "label": "蒙古語"
     },
     "cc_cnr": {
          "label": "蒙特內哥羅語"
     },
     "cc_mi": {
          "label": "毛利語"
     },
     "cc_na": {
          "label": "諾魯語"
     },
     "cc_ndc": {
          "label": "恩道語"
     },
     "cc_ng": {
          "label": "恩東加語"
     },
     "cc_ne": {
          "label": "尼泊爾語"
     },
     "cc_nzs": {
          "label": "紐西蘭手語"
     },
     "cc_nde": {
          "label": "北恩德貝勒語"
     },
     "cc_nso": {
          "label": "北索托語"
     },
     "cc_nb": {
          "label": "挪威書面語"
     },
     "cc_nn": {
          "label": "挪威新挪威語"
     },
     "cc_pau": {
          "label": "帛琉語"
     },
     "cc_ps": {
          "label": "普什圖語"
     },
     "cc_fa": {
          "label": "波斯語（法斯語）"
     },
     "cc_pl": {
          "label": "波蘭語"
     },
     "cc_pt": {
          "label": "葡萄牙語"
     },
     "cc_qu": {
          "label": "克丘亞語"
     },
     "cc_ro": {
          "label": "羅馬尼亞語"
     },
     "cc_rm": {
          "label": "羅曼什語"
     },
     "cc_ru": {
          "label": "俄語"
     },
     "cc_smi": {
          "label": "薩米語"
     },
     "cc_sm": {
          "label": "薩摩亞語"
     },
     "cc_sg": {
          "label": "桑戈語"
     },
     "cc_sr": {
          "label": "塞爾維亞語"
     },
     "cc_crs": {
          "label": "塞席爾克里奧爾語"
     },
     "cc_sn": {
          "label": "紹納語"
     },
     "cc_si": {
          "label": "僧伽羅語"
     },
     "cc_sk": {
          "label": "斯洛伐克語"
     },
     "cc_sl": {
          "label": "斯洛維尼亞語"
     },
     "cc_so": {
          "label": "索馬利語"
     },
     "cc_ckb": {
          "label": "索拉尼語"
     },
     "cc_sot": {
          "label": "索托語"
     },
     "cc_nr": {
          "label": "南恩德貝勒語"
     },
     "cc_st": {
          "label": "南索托語"
     },
     "cc_es": {
          "label": "西班牙語"
     },
     "cc_su": {
          "label": "巽他語"
     },
     "cc_sw": {
          "label": "史瓦希里語"
     },
     "cc_ss": {
          "label": "史瓦帝語"
     },
     "cc_sv": {
          "label": "瑞典語"
     },
     "cc_tg": {
          "label": "塔吉克語"
     },
     "cc_ta": {
          "label": "坦米爾語"
     },
     "cc_tet": {
          "label": "德頓語"
     },
     "cc_th": {
          "label": "泰語"
     },
     "cc_ti": {
          "label": "提格利尼亞語"
     },
     "cc_tpi": {
          "label": "托克皮辛語"
     },
     "cc_toi": {
          "label": "東加"
     },
     "cc_to": {
          "label": "東加語"
     },
     "cc_lua": {
          "label": "奇盧巴語"
     },
     "cc_ts": {
          "label": "聰加語"
     },
     "cc_tn": {
          "label": "茨瓦納語"
     },
     "cc_tr": {
          "label": "土耳其語"
     },
     "cc_tk": {
          "label": "土庫曼語"
     },
     "cc_tvl": {
          "label": "吐瓦魯語"
     },
     "cc_uk": {
          "label": "烏克蘭語"
     },
     "cc_pov": {
          "label": "上幾內亞克里奧爾語"
     },
     "cc_ur": {
          "label": "烏都語"
     },
     "cc_uz": {
          "label": "烏茲別克語"
     },
     "cc_ve": {
          "label": "文達語"
     },
     "cc_vi": {
          "label": "越南語"
     },
     "cc_xh": {
          "label": "科薩語"
     },
     "cc_zsl": {
          "label": "辛巴威手語"
     },
     "cc_zu": {
          "label": "祖魯語"
        },
        "cc_other": {
          "label": "其他語言"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "追蹤者觀看時間",
      "subtitle": "依追蹤狀態劃分的觀看時間",
      "rows": {
        "subscribed": {
          "label": "追蹤中"
        },
        "not_subscribed": {
          "label": "未追蹤"
        }
      }
    },
    "returning_vs_new": {
      "title": "回訪觀眾與新觀眾",
      "subtitle": "忠實觀眾留存與新觸及對比",
      "rows": {
        "returning": {
          "label": "回訪觀眾"
        },
        "new": {
          "label": "新觀眾"
        }
      }
    },
    "viewer_activity": {
      "title": "觀眾活動",
      "subtitle": "相對每日活動指數（0–100分）",
      "peakBadge": "高峰：星期六 (96)",
      "rows": {
        "mon": {
          "label": "星期一",
          "shortLabel": "一"
        },
        "tue": {
          "label": "星期二",
          "shortLabel": "二"
        },
        "wed": {
          "label": "星期三",
          "shortLabel": "三"
        },
        "thu": {
          "label": "星期四",
          "shortLabel": "四"
        },
        "fri": {
          "label": "星期五",
          "shortLabel": "五"
        },
        "sat": {
          "label": "星期六",
          "shortLabel": "六"
        },
        "sun": {
          "label": "星期日",
          "shortLabel": "日"
        }
      }
    },
    "active_hours": {
      "title": "最活躍的觀看時段",
      "subtitle": "每4小時時段的相對觀看密度指數",
      "peakBadge": "高峰：20:00–24:00",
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
      "title": "觀眾興趣",
      "subtitle": "觀眾中最受歡迎的內容類別",
      "rows": {
        "gaming": {
          "label": "遊戲"
        },
        "technology": {
          "label": "科技"
        },
        "entertainment": {
          "label": "娛樂"
        },
        "animation": {
          "label": "動畫"
        },
        "music": {
          "label": "音樂"
        },
        "education": {
          "label": "教育"
        }
      }
    },
    "operating_systems": {
      "title": "作業系統",
      "subtitle": "觀眾工作階段中使用的平台",
      "rows": {
        "android": {
          "label": "安卓"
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
          "label": "其他"
        }
      }
    },
    "average_duration": {
      "title": "平均觀看時長",
      "subtitle": "觀眾工作階段長度分布",
      "peakBadge": "最佳區間：5–10分鐘",
      "rows": {
        "under_1": {
          "label": "未滿1分鐘",
          "shortLabel": "<1分"
        },
        "1_3": {
          "label": "1–3分鐘",
          "shortLabel": "1-3分"
        },
        "3_5": {
          "label": "3–5分鐘",
          "shortLabel": "3-5分"
        },
        "5_10": {
          "label": "5–10分鐘",
          "shortLabel": "5-10分"
        },
        "10_20": {
          "label": "10–20分鐘",
          "shortLabel": "10-20分"
        },
        "over_20": {
          "label": "超過20分鐘",
          "shortLabel": ">20分"
        }
      }
    },
    "viewing_frequency": {
      "title": "觀看頻率",
      "subtitle": "觀眾回來觀看的頻率",
      "rows": {
        "daily": {
          "label": "每日"
        },
        "several_week": {
          "label": "每週數次"
        },
        "weekly": {
          "label": "每週"
        },
        "several_month": {
          "label": "每月數次"
        },
        "rarely": {
          "label": "很少"
        }
      }
    },
    "content_discovery": {
      "title": "內容探索",
      "subtitle": "觀眾如何發現個別影片",
      "rows": {
        "search_results": {
          "label": "搜尋結果"
        },
        "recommendations": {
          "label": "推薦"
        },
        "home_feed": {
          "label": "首頁動態"
        },
        "shared_links": {
          "label": "分享連結"
        },
        "disc_playlists": {
          "label": "播放清單"
        },
        "channel_profile": {
          "label": "頻道個人檔案"
        }
      }
    },
    "audience_engagement": {
      "title": "觀眾互動",
      "subtitle": "觀眾互動行為分布",
      "rows": {
        "likes": {
          "label": "喜歡"
        },
        "comments": {
          "label": "留言"
        },
        "shares": {
          "label": "分享"
        },
        "playlist_saves": {
          "label": "播放清單儲存"
        },
        "other_interactions": {
          "label": "其他互動"
        }
      }
    },
    "location_type": {
      "title": "觀眾地點類型",
      "subtitle": "觀眾的地理環境",
      "rows": {
        "urban": {
          "label": "都市"
        },
        "suburban": {
          "label": "郊區"
        },
        "rural": {
          "label": "鄉村"
        }
      }
    },
    "audience_language": {
      "title": "觀眾語言",
      "subtitle": "主要口說/選定語言（與字幕無關）",
      "rows": {
            "lang_af": {
          "label": "南非荷蘭語"
     },
     "lang_sq": {
          "label": "阿爾巴尼亞語"
     },
     "lang_am": {
          "label": "阿姆哈拉語"
     },
     "lang_ar": {
          "label": "阿拉伯語"
     },
     "lang_arc": {
          "label": "阿拉姆語"
     },
     "lang_hy": {
          "label": "亞美尼亞語"
     },
     "lang_ay": {
          "label": "艾馬拉語"
     },
     "lang_az": {
          "label": "亞塞拜然語"
     },
     "lang_be": {
          "label": "白俄羅斯語"
     },
     "lang_bzj": {
          "label": "貝里斯克里奧爾語"
     },
     "lang_bn": {
          "label": "孟加拉語"
     },
     "lang_ber": {
          "label": "柏柏語"
     },
     "lang_bi": {
          "label": "比斯拉馬語"
     },
     "lang_bs": {
          "label": "波士尼亞語"
     },
     "lang_bg": {
          "label": "保加利亞語"
     },
     "lang_my": {
          "label": "緬甸語"
     },
     "lang_ca": {
          "label": "加泰隆尼亞語"
     },
     "lang_ny": {
          "label": "契瓦語"
     },
     "lang_chb": {
          "label": "奇巴爾韋語"
     },
     "lang_zh-Hans": {
          "label": "中文（簡體）"
     },
     "lang_zh-TW": {
          "label": "中文（臺灣）"
     },
     "lang_zh-Hant": {
          "label": "中文（繁體）"
     },
     "lang_zdj": {
          "label": "葛摩語"
     },
     "lang_hr": {
          "label": "克羅埃西亞語"
     },
     "lang_cs": {
          "label": "捷克語"
     },
     "lang_da": {
          "label": "丹麥語"
     },
     "lang_prs": {
          "label": "達利語"
     },
     "lang_nl": {
          "label": "荷蘭語"
     },
     "lang_dz": {
          "label": "宗喀語"
     },
     "lang_en": {
          "label": "英語"
     },
     "lang_et": {
          "label": "愛沙尼亞語"
     },
     "lang_hif": {
          "label": "斐濟印地語"
     },
     "lang_fj": {
          "label": "斐濟語"
     },
     "lang_fil": {
          "label": "菲律賓語"
     },
     "lang_fi": {
          "label": "芬蘭語"
     },
     "lang_fr": {
          "label": "法語"
     },
     "lang_ka": {
          "label": "喬治亞語"
     },
     "lang_de": {
          "label": "德語"
     },
     "lang_gil": {
          "label": "吉爾伯特語"
     },
     "lang_el": {
          "label": "希臘語"
     },
     "lang_gn": {
          "label": "瓜拉尼語"
     },
     "lang_ht": {
          "label": "海地克里奧爾語"
     },
     "lang_he": {
          "label": "希伯來語"
     },
     "lang_hz": {
          "label": "赫雷羅語"
     },
     "lang_hi": {
          "label": "印地語"
     },
     "lang_ho": {
          "label": "希里莫圖語"
     },
     "lang_hu": {
          "label": "匈牙利語"
     },
     "lang_is": {
          "label": "冰島語"
     },
     "lang_id": {
          "label": "印尼語"
     },
     "lang_ga": {
          "label": "愛爾蘭語"
     },
     "lang_it": {
          "label": "義大利語"
     },
     "lang_jam": {
          "label": "牙買加方言"
     },
     "lang_ja": {
          "label": "日語"
     },
     "lang_jv": {
          "label": "爪哇語"
     },
     "lang_kck": {
          "label": "卡蘭加語"
     },
     "lang_kk": {
          "label": "哈薩克語"
     },
     "lang_km": {
          "label": "高棉語"
     },
     "lang_naq": {
          "label": "科伊科伊語"
     },
     "lang_khi": {
          "label": "科伊桑語"
     },
     "lang_kg": {
          "label": "剛果語"
     },
     "lang_rw": {
          "label": "盧安達語"
     },
     "lang_rn": {
          "label": "隆迪語"
     },
     "lang_ko": {
          "label": "韓語"
     },
     "lang_kwn": {
          "label": "寬加利語"
     },
     "lang_ky": {
          "label": "吉爾吉斯語"
     },
     "lang_lo": {
          "label": "寮語"
     },
     "lang_la": {
          "label": "拉丁語"
     },
     "lang_lv": {
          "label": "拉脫維亞語"
     },
     "lang_ln": {
          "label": "林加拉語"
     },
     "lang_lt": {
          "label": "立陶宛語"
     },
     "lang_loz": {
          "label": "洛齊語"
     },
     "lang_lb": {
          "label": "盧森堡語"
     },
     "lang_mk": {
          "label": "馬其頓語"
     },
     "lang_mg": {
          "label": "馬拉加斯語"
     },
     "lang_ms": {
          "label": "馬來語"
     },
     "lang_dv": {
          "label": "馬爾地夫語"
     },
     "lang_mt": {
          "label": "馬爾他語"
     },
     "lang_mh": {
          "label": "馬紹爾語"
     },
     "lang_mfe": {
          "label": "模里西斯克里奧爾語"
     },
     "lang_mn": {
          "label": "蒙古語"
     },
     "lang_cnr": {
          "label": "蒙特內哥羅語"
     },
     "lang_mi": {
          "label": "毛利語"
     },
     "lang_na": {
          "label": "諾魯語"
     },
     "lang_ndc": {
          "label": "恩道語"
     },
     "lang_ng": {
          "label": "恩東加語"
     },
     "lang_ne": {
          "label": "尼泊爾語"
     },
     "lang_nzs": {
          "label": "紐西蘭手語"
     },
     "lang_nde": {
          "label": "北恩德貝勒語"
     },
     "lang_nso": {
          "label": "北索托語"
     },
     "lang_nb": {
          "label": "挪威書面語"
     },
     "lang_nn": {
          "label": "挪威新挪威語"
     },
     "lang_pau": {
          "label": "帛琉語"
     },
     "lang_ps": {
          "label": "普什圖語"
     },
     "lang_fa": {
          "label": "波斯語（法斯語）"
     },
     "lang_pl": {
          "label": "波蘭語"
     },
     "lang_pt": {
          "label": "葡萄牙語"
     },
     "lang_qu": {
          "label": "克丘亞語"
     },
     "lang_ro": {
          "label": "羅馬尼亞語"
     },
     "lang_rm": {
          "label": "羅曼什語"
     },
     "lang_ru": {
          "label": "俄語"
     },
     "lang_smi": {
          "label": "薩米語"
     },
     "lang_sm": {
          "label": "薩摩亞語"
     },
     "lang_sg": {
          "label": "桑戈語"
     },
     "lang_sr": {
          "label": "塞爾維亞語"
     },
     "lang_crs": {
          "label": "塞席爾克里奧爾語"
     },
     "lang_sn": {
          "label": "紹納語"
     },
     "lang_si": {
          "label": "僧伽羅語"
     },
     "lang_sk": {
          "label": "斯洛伐克語"
     },
     "lang_sl": {
          "label": "斯洛維尼亞語"
     },
     "lang_so": {
          "label": "索馬利語"
     },
     "lang_ckb": {
          "label": "索拉尼語"
     },
     "lang_sot": {
          "label": "索托語"
     },
     "lang_nr": {
          "label": "南恩德貝勒語"
     },
     "lang_st": {
          "label": "南索托語"
     },
     "lang_es": {
          "label": "西班牙語"
     },
     "lang_su": {
          "label": "巽他語"
     },
     "lang_sw": {
          "label": "史瓦希里語"
     },
     "lang_ss": {
          "label": "史瓦帝語"
     },
     "lang_sv": {
          "label": "瑞典語"
     },
     "lang_tg": {
          "label": "塔吉克語"
     },
     "lang_ta": {
          "label": "坦米爾語"
     },
     "lang_tet": {
          "label": "德頓語"
     },
     "lang_th": {
          "label": "泰語"
     },
     "lang_ti": {
          "label": "提格利尼亞語"
     },
     "lang_tpi": {
          "label": "托克皮辛語"
     },
     "lang_toi": {
          "label": "東加"
     },
     "lang_to": {
          "label": "東加語"
     },
     "lang_lua": {
          "label": "奇盧巴語"
     },
     "lang_ts": {
          "label": "聰加語"
     },
     "lang_tn": {
          "label": "茨瓦納語"
     },
     "lang_tr": {
          "label": "土耳其語"
     },
     "lang_tk": {
          "label": "土庫曼語"
     },
     "lang_tvl": {
          "label": "吐瓦魯語"
     },
     "lang_uk": {
          "label": "烏克蘭語"
     },
     "lang_pov": {
          "label": "上幾內亞克里奧爾語"
     },
     "lang_ur": {
          "label": "烏都語"
     },
     "lang_uz": {
          "label": "烏茲別克語"
     },
     "lang_ve": {
          "label": "文達語"
     },
     "lang_vi": {
          "label": "越南語"
     },
     "lang_xh": {
          "label": "科薩語"
     },
     "lang_zsl": {
          "label": "辛巴威手語"
     },
     "lang_zu": {
          "label": "祖魯語"
     },
        "lang_other": {
          "label": "其他"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "高峰：{標籤} ({值})",
  "peakHourBadgeTemplate": "高峰：{range}"
};

export const zhHantUi = {
  onboardingInterests: {
    Anime: "當季動畫",
    Gaming: "遊戲與電競",
    Music: "音樂與日本流行音樂",
    VTuber: "虛擬 YouTuber",
    Tech: "科技與程式設計",
    Art: "插畫與設計",
    Cosplay: "Cosplay 與活動",
    Tutorial: "技巧與教學",
  },
  channelVideoFilters: {
    latest: "最新",
    popular: "熱門",
    oldest: "最舊",
    public: "公開",
    private: "私人",
  },
  badgeRarityLabels: {
    common: "普通",
    rare: "稀有",
    epic: "史詩",
    legendary: "傳說",
    limited: "限量",
  },
  profileMascotAvatars: {
    cheerful: "開心塔科",
    gamer: "玩家塔科",
    music: "音樂塔科",
    artist: "藝術家塔科",
    idol: "偶像塔科",
    mecha: "機甲塔科",
  },
  settingsFeedbackCategories: {
    other: "一般",
    playback: "播放器與彈幕",
    accessibility: "字幕與介面",
    bug: "錯誤與當機",
    feature: "功能建議",
    safety: "安全與隱私",
  },
  postComposer: {
    vibes: {
      update: "更新",
      sakuga: "作畫",
      music: "音樂",
      discussion: "討論",
      bts: "幕後花絮",
    },
    templates: {
      release: {
        label: "發布公告",
        text: "最新一集現正播出！哪個場景最讓您起雞皮疙瘩？ #newrelease #anime",
      },
      tanya: {
        label: "問問粉絲",
        text: "本週最佳時刻或角色，您投給誰？在留言分享您的想法！ #anime",
      },
      sakuga: {
        label: "作畫焦點",
        text: "逐格解析我們最喜歡的高潮場景。動作細節令人難以置信！ #sakuga",
      },
      bts: {
        label: "幕後花絮",
        text: "在進入最終渲染之前，先睹為快本週的製作流程！ #behindthescenes",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "已確認",
      estimated: "預估",
      unsupported: "不支援",
    },
    severity: {
      critical: "重大（阻擋發布）",
      warning: "警告（可忽略）",
      informational: "資訊",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "庫羅影片橫向電影開場",
    clip_synth_session: "合成器與現場錄音室音訊場次",
    clip_elephants_reel: "機甲動畫與 3D 渲染精選",
    clip_sakura_concert: "庫羅祭典夜間慶典精華",
    clip_glacier_expedition: "海洋與北極紀錄片",
    clip_vertical_short: "庫羅影片直式短影音片段",
    clip_moon_tycho: "第谷月球隕石坑高清縮時攝影",
    clip_fractal_cube: "60幀/秒碎形立方體著色器模擬",
    clip_ocean_splash: "120幀/秒海浪慢動作",
    clip_short_cosplay: "庫羅影片角色服裝預告",
    clip_bbb_nest: "經典晨間動畫過場",
    clip_kangaroo_wild: "澳洲野生動物與自然片段",
  },
  studioPostingPicks: {
    pick_1: "庫羅祭典",
    pick_2: "工作室動畫片段",
    pick_3: "櫻花短片焦點",
  },
  studioShortsMode: {
    audioSakuraBeat: "櫻花海浪低保真音樂",
    backdrops: {
      none: "無背景",
      stage_sakura: "祭典舞台",
      stage_glacier: "北歐冰川",
      stage_aurora: "極光",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "無止境緩衝",
    playback_stuttering: "播放卡頓",
    page_hijacking: "頁面劫持",
    progress_not_working: "進度列無法運作",
    black_screen: "黑畫面",
    av_out_of_sync: "音訊/影像不同步",
    danmu_not_displayed: "彈幕未顯示",
    poor_quality: "影片畫質不佳",
  },
  reportReasons: {
    spam: "垃圾訊息或誤導性內容",
    copyright: "侵犯版權 / 重新上傳",
    harassment: "仇恨言論或騷擾",
    inappropriate: "成人內容 / 露骨暴力",
    other: "其他",
  },
  timelineReactions: {
    hype: "熱血",
    funny: "搞笑",
    amazed: "驚訝",
    moved: "感動",
    love: "喜愛",
    awesome: "太棒了",
  },
  channelTabs: {
    home: "首頁",
    video: "影片",
    short: "短影音",
    live: "直播",
    playlist: "播放清單",
    posts: "貼文",
  },
  downloadFilterTabs: {
    all: "全部",
    anime: "動畫",
    original: "原創",
    mv: "音樂視頻與音樂",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "彈幕",
      Subtitle: "字幕",
      "60FPS": "60幀/秒",
      Download: "下載",
      PiP: "子母畫面",
      Account: "帳號",
    },
    categories: {
      "帳號" : "帳號與個人檔案",
      "Watching videos": "播放與60幀/秒",
      "Uploading videos": "創作者工作室",
      "Comments" : "留言與彈幕",
      "安全性 & privacy": "安全與隱私",
      "Technical issues": "錯誤與技術",
      " Other" : "其他",
    },
    topicSettingsMap: {
      "Video Playback": "播放設定",
      "Accessibility & 顯示": "無障礙設定",
      "媒體庫 & Offline": "下載設定",
      "Notifications & Digest": "通知設定",
      "安全性 & 隱私權": "安全性 & 隱私權",
      "Anti-Harassment & Safety": "留言安全",
      "Time Management & Wellbeing": "數位健康",
      "Interaction & Community": "互動設定",
      "帳號 & 個人檔案": "帳號設定",
      "訂閱內容 & Feed": "動態設定",
      "創作者工作室": "開啟創作者工作室",
      "KuroShorts" : "開啟庫羅短片",
      "Technical Support": "說明與診斷",
    },
  },
  homeFeedTabs: {
    recommended: "推薦",
    popular: "熱門",
    latest: "最新",
    following: "追蹤中",
  },
  memoriesTimezones: {
     "Pacific/Niue": "紐埃 (GMT: -11)",
     "Pacific/Pago_Pago": "帕果帕果 (GMT: -11)",
     "America/Adak": "阿達克 (GMT: -10)",
     "Pacific/Honolulu": "檀香山 (GMT: -10)",
     "Pacific/Rarotonga": "拉羅湯加 (GMT: -10)",
     "Pacific/Tahiti": "塔希提 (GMT: -10)",
     "Pacific/Marquesas": "馬克薩斯 (GMT: -9:30)",
     "America/Anchorage": "安克雷奇 (GMT: -9)",
     "America/Juneau": "朱諾 (GMT: -9)",
     "America/Metlakatla": "梅特拉卡特拉 (GMT: -9)",
     "America/Nome": "諾姆 (GMT: -9)",
     "America/Sitka": "錫特卡 (GMT: -9)",
     "America/Yakutat": "亞庫塔特 (GMT: -9)",
     "Pacific/Gambier": "甘比爾 (GMT: -9)",
     "America/Los_Angeles": "洛杉磯 (GMT: -8)",
     "America/Tijuana": "蒂華納 (GMT: -8)",
     "America/Vancouver": "溫哥華 (GMT: -8)",
     "Pacific/Pitcairn": "皮特凱恩 (GMT: -8)",
     "America/Boise": "博伊西 (GMT: -7)",
     "America/Cambridge_Bay": "劍橋灣 (GMT: -7)",
     "America/Ciudad_Juarez": "華雷斯城 (GMT: -7)",
     "America/Dawson": "道森 (GMT: -7)",
     "America/Dawson_Creek": "道森克里克 (GMT: -7)",
     "America/Denver": "丹佛 (GMT: -7)",
     "America/Edmonton": "埃德蒙頓 (GMT: -7)",
     "America/Fort_Nelson": "納爾遜堡 (GMT: -7)",
     "America/Hermosillo": "埃莫西約 (GMT: -7)",
     "America/Inuvik": "伊努維克 (GMT: -7)",
     "America/Mazatlan": "馬薩特蘭 (GMT: -7)",
     "America/Phoenix": "菲尼克斯 (GMT: -7)",
     "America/Whitehorse": "白馬市 (GMT: -7)",
     "America/Bahia_Banderas": "巴伊亞班德拉斯 (GMT: -6)",
     "America/Belize": "伯利茲 (GMT: -6)",
     "America/Chicago": "芝加哥 (GMT: -6)",
     "America/Chihuahua": "奇瓦瓦 (GMT: -6)",
     "America/Costa_Rica": "哥斯達黎加 (GMT: -6)",
     "America/El_Salvador": "薩爾瓦多 (GMT: -6)",
     "America/Guatemala": "瓜地馬拉 (GMT: -6)",
     "America/Indiana/Knox": "諾克斯 (GMT: -6)",
     "America/Indiana/Tell_City": "特爾城 (GMT: -6)",
     "America/Managua": "馬那瓜 (GMT: -6)",
     "America/Matamoros": "馬塔莫羅斯 (GMT: -6)",
     "America/Menominee": "梅諾米尼 (GMT: -6)",
     "America/Merida": "梅里達 (GMT: -6)",
     "America/Mexico_City": "墨西哥城 (GMT: -6)",
     "America/Monterrey": "蒙特雷 (GMT: -6)",
     "America/North_Dakota/Beulah": "比尤拉 (GMT: -6)",
     "America/North_Dakota/Center": "森特 (GMT: -6)",
     "America/North_Dakota/New_Salem": "新塞勒姆 (GMT: -6)",
     "America/Ojinaga": "奧希納加 (GMT: -6)",
     "America/Rankin_Inlet": "蘭金因萊特 (GMT: -6)",
     "America/Regina": "里賈納 (GMT: -6)",
     "America/Resolute": "雷索盧特 (GMT: -6)",
     "America/Swift_Current": "斯威夫特卡倫特 (GMT: -6)",
     "America/Tegucigalpa": "德古斯加巴 (GMT: -6)",
     "America/Winnipeg": "溫尼伯 (GMT: -6)",
     "Pacific/Galapagos": "加拉帕戈斯 (GMT: -6)",
     "America/Bogota": "波哥大 (GMT: -5)",
     "America/Cancun": "坎昆 (GMT: -5)",
     "America/Detroit": "底特律 (GMT: -5)",
     "America/Eirunepe": "埃魯內佩 (GMT: -5)",
     "America/Grand_Turk": "大特克 (GMT: -5)",
     "America/Guayaquil": "瓜亞基爾 (GMT: -5)",
     "America/Havana": "哈瓦那 (GMT: -5)",
     "America/Indiana/Indianapolis": "印第安納波利斯 (GMT: -5)",
     "America/Indiana/Marengo": "馬倫戈 (GMT: -5)",
     "America/Indiana/Petersburg": "彼得斯堡 (GMT: -5)",
     "America/Indiana/Vevay": "維維 (GMT: -5)",
     "America/Indiana/Vincennes": "文森斯 (GMT: -5)",
     "America/Indiana/Winamac": "威納馬克 (GMT: -5)",
     "America/Iqaluit": "伊卡盧伊特 (GMT: -5)",
     "America/Jamaica": "牙買加 (GMT: -5)",
     "America/Kentucky/Louisville": "路易斯維爾 (GMT: -5)",
     "America/Kentucky/Monticello": "蒙蒂塞洛 (GMT: -5)",
     "America/Lima": "利馬 (GMT: -5)",
     "America/New_York": "紐約 (GMT: -5)",
     "America/Panama": "巴拿馬 (GMT: -5)",
     "America/Port-au-Prince": "太子港 (GMT: -5)",
     "America/Rio_Branco": "里奧布蘭科 (GMT: -5)",
     "America/Toronto": "多倫多 (GMT: -5)",
     "Pacific/Easter": "復活節島 (GMT: -5)",
     "America/Barbados": "巴巴多斯 (GMT: -4)",
     "America/Boa_Vista": "博阿維斯塔 (GMT: -4)",
     "America/Campo_Grande": "坎普格蘭德 (GMT: -4)",
     "America/Caracas": "加拉加斯 (GMT: -4)",
     "America/Cuiaba": "庫亞巴 (GMT: -4)",
     "America/Glace_Bay": "格萊斯貝 (GMT: -4)",
     "America/Goose_Bay": "古斯貝 (GMT: -4)",
     "America/Guyana": "蓋亞那 (GMT: -4)",
     "America/Halifax": "哈利法克斯 (GMT: -4)",
     "America/La_Paz": "拉巴斯 (GMT: -4)",
     "America/Manaus": "馬瑙斯 (GMT: -4)",
     "America/Martinique": "馬提尼克 (GMT: -4)",
     "America/Moncton": "蒙克頓 (GMT: -4)",
     "America/Porto_Velho": "波多韋柳 (GMT: -4)",
     "America/Puerto_Rico": "波多黎各 (GMT: -4)",
     "America/Santo_Domingo": "聖多明哥 (GMT: -4)",
     "America/Thule": "圖勒 (GMT: -4)",
     "Atlantic/Bermuda": "百慕大 (GMT: -4)",
     "America/St_Johns": "聖約翰斯 (GMT: -3:30)",
     "America/Araguaina": "阿拉瓜伊納 (GMT: -3)",
     "America/Argentina/Buenos_Aires": "布宜諾斯艾利斯 (GMT: -3)",
     "America/Argentina/Catamarca": "卡塔馬卡 (GMT: -3)",
     "America/Argentina/Cordoba": "科爾多瓦 (GMT: -3)",
     "America/Argentina/Jujuy": "胡胡伊 (GMT: -3)",
     "America/Argentina/La_Rioja": "拉里奧哈 (GMT: -3)",
     "America/Argentina/Mendoza": "門多薩 (GMT: -3)",
     "America/Argentina/Rio_Gallegos": "里奧加耶戈斯 (GMT: -3)",
     "America/Argentina/Salta": "薩爾塔 (GMT: -3)",
     "America/Argentina/San_Juan": "聖胡安 (GMT: -3)",
     "America/Argentina/San_Luis": "聖路易斯 (GMT: -3)",
     "America/Argentina/Tucuman": "圖庫曼 (GMT: -3)",
     "America/Argentina/Ushuaia": "烏斯懷亞 (GMT: -3)",
     "America/Asuncion": "亞松森 (GMT: -3)",
     "America/Bahia": "巴伊亞 (GMT: -3)",
     "America/Belem": "貝倫 (GMT: -3)",
     "America/Cayenne": "卡宴 (GMT: -3)",
     "America/Coyhaique": "科伊艾克 (GMT: -3)",
     "America/Fortaleza": "福塔萊薩 (GMT: -3)",
     "America/Maceio": "馬塞約 (GMT: -3)",
     "America/Miquelon": "密克隆 (GMT: -3)",
     "America/Montevideo": "蒙得維的亞 (GMT: -3)",
     "America/Paramaribo": "帕拉馬里博 (GMT: -3)",
     "America/Punta_Arenas": "蓬塔阿雷納斯 (GMT: -3)",
     "America/Recife": "累西腓 (GMT: -3)",
     "America/Santarem": "聖塔倫 (GMT: -3)",
     "America/Santiago": "聖地牙哥 (GMT: -3)",
     "America/Sao_Paulo": "聖保羅 (GMT: -3)",
     "Antarctica/Palmer": "帕爾默 (GMT: -3)",
     "Antarctica/Rothera": "羅瑟拉 (GMT: -3)",
     "Atlantic/Stanley": "斯坦利 (GMT: -3)",
     "America/Noronha": "諾羅尼亞 (GMT: -2)",
     "America/Nuuk": "努克 (GMT: -2)",
     "America/Scoresbysund": "斯科斯比松 (GMT: -2)",
     "Atlantic/South_Georgia": "南喬治亞 (GMT: -2)",
     "Atlantic/Azores": "亞速爾群島 (GMT: -1)",
     "Atlantic/Cape_Verde": "佛得角 (GMT: -1)",
     "Africa/Abidjan": "阿比讓 (GMT: +0)",
     "Africa/Bissau": "比紹 (GMT: +0)",
     "Africa/Monrovia": "蒙羅維亞 (GMT: +0)",
     "Africa/Sao_Tome": "聖多美 (GMT: +0)",
     "America/Danmarkshavn": "丹麥港 (GMT: +0)",
     "Antarctica/Troll": "特羅爾 (GMT: +0)",
     "Atlantic/Canary": "加那利 (GMT: +0)",
     "Atlantic/Faroe": "法羅 (GMT: +0)",
     "Atlantic/Madeira": "馬德拉 (GMT: +0)",
     "Europe/Dublin": "都柏林 (GMT: +0)",
     "Europe/Lisbon": "里斯本 (GMT: +0)",
     "Europe/London": "倫敦 (GMT: +0)",
     "Africa/Algiers": "阿爾及爾 (GMT: +1)",
     "Africa/Casablanca": "卡薩布蘭卡 (GMT: +1)",
     "Africa/Ceuta": "休達 (GMT: +1)",
     "Africa/El_Aaiun": "阿尤恩 (GMT: +1)",
     "Africa/Lagos": "拉各斯 (GMT: +1)",
     "Africa/Ndjamena": "恩賈梅納 (GMT: +1)",
     "Africa/Tunis": "突尼斯 (GMT: +1)",
     "Europe/Andorra": "安道爾 (GMT: +1)",
     "Europe/Belgrade": "貝爾格萊德 (GMT: +1)",
     "Europe/Berlin": "柏林 (GMT: +1)",
     "Europe/Brussels": "布魯塞爾 (GMT: +1)",
     "Europe/Budapest": "布達佩斯 (GMT: +1)",
     "Europe/Gibraltar": "直布羅陀 (GMT: +1)",
     "Europe/Madrid": "馬德里 (GMT: +1)",
     "Europe/Malta": "馬爾他 (GMT: +1)",
     "Europe/Paris": "巴黎 (GMT: +1)",
     "Europe/Prague": "布拉格 (GMT: +1)",
     "Europe/Rome": "羅馬 (GMT: +1)",
     "Europe/Tirane": "地拉那 (GMT: +1)",
     "Europe/Vienna": "維也納 (GMT: +1)",
     "Europe/Warsaw": "華沙 (GMT: +1)",
     "Europe/Zurich": "蘇黎世 (GMT: +1)",
     "Africa/Cairo": "開羅 (GMT: +2)",
     "Africa/Johannesburg": "約翰內斯堡 (GMT: +2)",
     "Africa/Juba": "朱巴 (GMT: +2)",
     "Africa/Khartoum": "喀土穆 (GMT: +2)",
     "Africa/Maputo": "馬普托 (GMT: +2)",
     "Africa/Tripoli": "的黎波里 (GMT: +2)",
     "Africa/Windhoek": "溫得和克 (GMT: +2)",
     "Asia/Beirut": "貝魯特 (GMT: +2)",
     "Asia/Famagusta": "法馬古斯塔 (GMT: +2)",
     "Asia/Gaza": "加沙 (GMT: +2)",
     "Asia/Hebron": "希伯崙 (GMT: +2)",
     "Asia/Jerusalem": "耶路撒冷 (GMT: +2)",
     "Asia/Nicosia": "尼科西亞 (GMT: +2)",
     "Europe/Athens": "雅典 (GMT: +2)",
     "Europe/Bucharest": "布加勒斯特 (GMT: +2)",
     "Europe/Chisinau": "基希訥烏 (GMT: +2)",
     "Europe/Helsinki": "赫爾辛基 (GMT: +2)",
     "Europe/Kaliningrad": "加里寧格勒 (GMT: +2)",
     "Europe/Kyiv": "基輔 (GMT: +2)",
     "Europe/Riga": "里加 (GMT: +2)",
     "Europe/Sofia": "索菲亞 (GMT: +2)",
     "Europe/Tallinn": "塔林 (GMT: +2)",
     "Europe/Vilnius": "維爾紐斯 (GMT: +2)",
     "Africa/Nairobi": "奈洛比 (GMT: +3)",
     "Asia/Amman": "安曼 (GMT: +3)",
     "Asia/Baghdad": "巴格達 (GMT: +3)",
     "Asia/Damascus": "大馬士革 (GMT: +3)",
     "Asia/Qatar": "卡達 (GMT: +3)",
     "Asia/Riyadh": "利雅德 (GMT: +3)",
     "Europe/Istanbul": "伊斯坦堡 (GMT: +3)",
     "Europe/Kirov": "基洛夫 (GMT: +3)",
     "Europe/Minsk": "明斯克 (GMT: +3)",
     "Europe/Moscow": "莫斯科 (GMT: +3)",
     "Europe/Simferopol": "辛菲羅波爾 (GMT: +3)",
     "Europe/Volgograd": "伏爾加格勒 (GMT: +3)",
     "Asia/Tehran": "德黑蘭 (GMT: +3:30)",
     "Asia/Baku": "巴庫 (GMT: +4)",
     "Asia/Dubai": "杜拜 (GMT: +4)",
     "Asia/Tbilisi": "第比利斯 (GMT: +4)",
     "Asia/Yerevan": "葉里溫 (GMT: +4)",
     "Europe/Astrakhan": "阿斯特拉罕 (GMT: +4)",
     "Europe/Samara": "薩馬拉 (GMT: +4)",
     "Europe/Saratov": "薩拉托夫 (GMT: +4)",
     "Europe/Ulyanovsk": "烏里揚諾夫斯克 (GMT: +4)",
     "Indian/Mauritius": "模里西斯 (GMT: +4)",
     "Asia/Kabul": "喀布爾 (GMT: +4:30)",
     "Antarctica/Mawson": "莫森 (GMT: +5)",
     "Antarctica/Vostok": "沃斯托克 (GMT: +5)",
     "Asia/Almaty": "阿拉木圖 (GMT: +5)",
     "Asia/Aqtau": "阿克套 (GMT: +5)",
     "Asia/Aqtobe": "阿克托別 (GMT: +5)",
     "Asia/Ashgabat": "阿什哈巴德 (GMT: +5)",
     "Asia/Atyrau": "阿特勞 (GMT: +5)",
     "Asia/Dushanbe": "杜尚別 (GMT: +5)",
     "Asia/Karachi": "卡拉奇 (GMT: +5)",
     "Asia/Oral": "烏拉爾 (GMT: +5)",
     "Asia/Qostanay": "庫斯塔奈 (GMT: +5)",
     "Asia/Qyzylorda": "克孜勒奧爾達 (GMT: +5)",
     "Asia/Samarkand": "撒馬爾罕 (GMT: +5)",
     "Asia/Tashkent": "塔什干 (GMT: +5)",
     "Asia/Yekaterinburg": "葉卡捷琳堡 (GMT: +5)",
     "Indian/Maldives": "馬爾地夫 (GMT: +5)",
     "Asia/Colombo": "可倫坡 (GMT: +5:30)",
     "Asia/Kolkata": "加爾各答 (GMT: +5:30)",
     "Asia/Kathmandu": "加德滿都 (GMT: +5:45)",
     "Asia/Bishkek": "比什凱克 (GMT: +6)",
     "Asia/Dhaka": "達卡 (GMT: +6)",
     "Asia/Omsk": "鄂木斯克 (GMT: +6)",
     "Asia/Thimphu": "廷布 (GMT: +6)",
     "Asia/Urumqi": "烏魯木齊 (GMT: +6)",
     "Indian/Chagos": "查戈斯 (GMT: +6)",
     "Asia/Yangon": "仰光 (GMT: +6:30)",
     "Antarctica/Davis": "戴維斯 (GMT: +7)",
     "Asia/Bangkok": "曼谷 (GMT: +7)",
     "Asia/Barnaul": "巴爾瑙爾 (GMT: +7)",
     "Asia/Ho_Chi_Minh": "胡志明市 (GMT: +7)",
     "Asia/Hovd": "科布多 (GMT: +7)",
     "Asia/Jakarta": "雅加達 (GMT: +7)",
     "Asia/Krasnoyarsk": "克拉斯諾亞爾斯克 (GMT: +7)",
     "Asia/Novokuznetsk": "新庫茲涅茨克 (GMT: +7)",
     "Asia/Novosibirsk": "新西伯利亞 (GMT: +7)",
     "Asia/Pontianak": "坤甸 (GMT: +7)",
     "Asia/Tomsk": "托木斯克 (GMT: +7)",
     "Antarctica/Casey": "凱西 (GMT: +8)",
     "Asia/Hong_Kong": "香港 (GMT: +8)",
     "Asia/Irkutsk": "伊爾庫茨克 (GMT: +8)",
     "Asia/Kuching": "古晉 (GMT: +8)",
     "Asia/Macau": "澳門 (GMT: +8)",
     "Asia/Makassar": "望加錫 (GMT: +8)",
     "Asia/Manila": "馬尼拉 (GMT: +8)",
     "Asia/Shanghai": "上海 (GMT: +8)",
     "Asia/Singapore": "新加坡 (GMT: +8)",
     "Asia/Taipei": "臺北 (GMT: +8)",
     "Asia/Ulaanbaatar": "烏蘭巴托 (GMT: +8)",
     "Australia/Perth": "珀斯 (GMT: +8)",
     "Australia/Eucla": "尤克拉 (GMT: +8:45)",
     "Asia/Chita": "赤塔 (GMT: +9)",
     "Asia/Dili": "帝力 (GMT: +9)",
     "Asia/Jayapura": "查亞普拉 (GMT: +9)",
     "Asia/Khandyga": "漢德加 (GMT: +9)",
     "Asia/Pyongyang": "平壤 (GMT: +9)",
     "Asia/Seoul": "首爾 (GMT: +9)",
     "Asia/Tokyo": "東京 (GMT: +9)",
     "Asia/Yakutsk": "雅庫茨克 (GMT: +9)",
     "Pacific/Palau": "帛琉 (GMT: +9)",
     "Australia/Darwin": "達爾文 (GMT: +9:30)",
     "Asia/Ust-Nera": "烏斯季涅拉 (GMT: +10)",
     "Asia/Vladivostok": "海參崴 (GMT: +10)",
     "Australia/Brisbane": "布里斯班 (GMT: +10)",
     "Australia/Lindeman": "林德曼 (GMT: +10)",
     "Pacific/Guam": "關島 (GMT: +10)",
     "Pacific/Port_Moresby": "莫士比港 (GMT: +10)",
     "Australia/Adelaide": "阿德雷德 (GMT: +10:30)",
     "Australia/Broken_Hill": "布羅肯希爾 (GMT: +10:30)",
     "Antarctica/Macquarie": "麥夸里 (GMT: +11)",
     "Asia/Magadan": "馬加丹 (GMT: +11)",
     "Asia/Sakhalin": "薩哈林 (GMT: +11)",
     "Asia/Srednekolymsk": "中科雷姆斯克 (GMT: +11)",
     "Australia/Hobart": "霍巴特 (GMT: +11)",
     "Australia/Lord_Howe": "豪勳爵 (GMT: +11)",
     "Australia/Melbourne": "墨爾本 (GMT: +11)",
     "Australia/Sydney": "悉尼 (GMT: +11)",
     "Pacific/Bougainville": "布干維爾 (GMT: +11)",
     "Pacific/Efate": "埃法特 (GMT: +11)",
     "Pacific/Guadalcanal": "瓜達爾卡納爾 (GMT: +11)",
     "Pacific/Kosrae": "科斯雷 (GMT: +11)",
     "Pacific/Noumea": "努美阿 (GMT: +11)",
     "Asia/Anadyr": "阿納德爾 (GMT: +12)",
     "Asia/Kamchatka": "堪察加 (GMT: +12)",
     "Pacific/Fiji": "斐濟 (GMT: +12)",
     "Pacific/Kwajalein": "瓜加林 (GMT: +12)",
     "Pacific/Nauru": "諾魯 (GMT: +12)",
     "Pacific/Norfolk": "諾福克 (GMT: +12)",
     "Pacific/Tarawa": "塔拉瓦 (GMT: +12)",
     "Pacific/Apia": "阿皮亞 (GMT: +13)",
     "Pacific/Auckland": "奧克蘭 (GMT: +13)",
     "Pacific/Fakaofo": "法考福 (GMT: +13)",
     "Pacific/Kanton": "坎頓 (GMT: +13)",
     "Pacific/Tongatapu": "湯加塔布 (GMT: +13)",
     "Pacific/Chatham": "查塔姆 (GMT: +13:45)",
     "Pacific/Kiritimati": "聖誕島 (GMT: +14)",
     UTC: "UTC",
  },
  notificationFilters: {
    all: "全部",
    comments: "留言",
    mentions: "提及",
    subscriptions: "追蹤中",
  },
  rewardsTabs: {
    overview: "簽到",
    missions: "任務",
    badges: "徽章",
  },
  seriesWatchlistLabels: {
    watching: "觀看中",
    plan_to_watch: "計畫觀看",
    completed: "已完成",
    dropped: "已放棄",
  },
  settingsRootSections: {
    account: "帳號與健康",
    alerts: "通知與訊息",
    preferences: "偏好設定與播放",
    support: "支援與政策",
  },
  shopPage: {
    categories: {
      all: "全部",
      mascot_outfit: "服裝",
      avatar_frame: "相框",
      profile_theme: "主題",
      danmaku_style: "彈幕",
      sticker_pack: "貼圖",
      consumable: "實用道具",
    },
    sortOptions: {
      featured: "精選",
      price_asc: "低價格",
      price_desc: "高價格",
      rarity: "最高稀有度",
    },
    mascotExpressions: {
      happy: "開心",
      excited: "興奮",
      angry: "生氣",
      sad: "難過",
      love: "喜愛",
      winking: "眨眼",
      surprised: "震驚",
      scared: "害怕",
      sleeping: "想睡",
      "thumbs-up": "讚",
      costume: "預設",
    },
    frameBackdrops: {
      void: "深色",
      ocean: "海洋",
      sakura: "櫻花",
    },
  },
  shortsFeedbackIssues: {
    stutter: "影片卡頓 / 緩衝",
    audioSync: "音訊不同步",
    blurry: "模糊的影片畫質",
    subtitles: "字幕不同步",
    buttons: "按鈕無回應",
    layout: "畫面版面問題",
  },
} as const;

export const zhHantSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "已上傳：Big Buck Bunny 4K 60幀/秒 — Blender 開源動畫電影。",
      timeAgo: "16 小時前",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "已上傳：快速動態測試 240幀/秒與原生 120幀/秒基準測試。",
      timeAgo: "5 小時前",
    },
    n3: {
      author: "為您推薦",
      title: "為您推薦",
      message: "極光延時攝影 — 北方綠色天空 1080p",
      timeAgo: "35 分鐘前",
    },
    n4: {
      author: "為您推薦",
      title: "為您推薦",
      message: "Hyperbubble — 聖誕節合成器之歌［官方音樂影片高清］",
      timeAgo: "7 小時前",
    },
    n5: {
      author: "您收到 6 個喜歡",
      title: "您收到 6 個喜歡",
      message: "\"60幀/秒動畫細節超級清晰！\" 於 Big Buck Bunny 4K",
      timeAgo: "2 小時前",
    },
    n6: {
      author: "庫羅影片系統",
      title: "庫羅影片更新 v1.1.7",
      message: "4K 與 240 幀/秒影片目錄及多視窗支援現已啟用！",
      timeAgo: "4 小時前",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "回覆了您的留言：\"完全同意，Spring 森林場景令人驚豔！\"",
      timeAgo: "1 天前",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "在留言中提及您：\"@takokuro 快來看這個 240幀/秒示範\"",
      timeAgo: "2 天前",
    },
    welcome: {
      senderName: "庫羅影片系統",
      title: "歡迎來到庫羅影片！",
      message: "您的創作者帳號已就緒。探索個人檔案功能、分析數據，並上傳您最好的作品。",
    },
  },
  simulatedNotifications: {
    justNow: "剛剛",
    uploadSintel: "已上傳：Sintel 1080p Blender 開放電影評測！",
    mentionFractal: "在留言中提及您：\"@takokuro 快來看這個全新 4K 50幀/秒碎形！\"",
    premiereWildlife: "開始 4K 60幀/秒首播：世界野生動物紀錄片",
    likedSynth: "喜歡了您的留言：\"Hyperbubble 類比合成器聲音太棒了\"",
  },
  relativeTime: {
    justNow: "剛剛",
    yesterday: "昨天",
    lastWeek: "上週",
    lastMonth: "上個月",
    today: "今天",
    secondsAgo: "{count} 秒前",
    minutesAgo: "{count} 分鐘前",
    hoursAgo: "{count} 小時前",
    daysAgo: "{count} 天前",
    weeksAgo: "{count} 週前",
    monthsAgo: "{count} 個月前",
    yearsAgo: "{count} 年前",
  },
  notificationDigest: {
    forYou: "為您推薦",
    receivedLikes: "您收到 {count} 個喜歡",
    dailyDigest: "每日摘要",
    weeklyDigest: "每週摘要",
    digestSummary: "摘要總覽",
    digestSuffix: "摘要",
    digestCount: "{cadence} 摘要：{count} 則更新",
    updatesFromChannels: "{count} 則來自 {channels} 個頻道 ({cadence}) 的更新。",
    noNewUpdates: "{cadence} 摘要無新更新 ({period})。",
    uploadedPrefix: "已上傳：",
    mentionedPrefix: "在留言中提及您：",
    repliedPrefix: "回覆了您的留言：",
    likedPrefix: "喜歡了您的留言：",
    premierePrefix: "開始 4K 60幀/秒首播：",
    summaryUpdates: "此摘要中有 {count} 則更新。",
  },
  eqPresets: {
    flat: "平坦",
    anime_ost: "動畫原聲音樂",
    anime_vocals: "動畫人聲",
    voice: "人聲增強",
    bass_boost: "低音增強",
    concert: "演唱會",
    night: "夜間模式",
  },
  shortcutActions: {
    play_pause: "播放 / 暫停",
    seek_back: "向後快轉",
    seek_forward: "向前快轉",
    mute: "靜音",
    fullscreen: "全螢幕",
    theater: "劇院模式",
    captions: "字幕",
    danmaku: "切換彈幕",
    pip: "子母畫面",
    volume_up: "提高音量",
    volume_down: "降低音量",
    help: "鍵盤快速鍵",
  },
  helpCategories: {
    All: "全部",
    "Accessibility & 顯示": "無障礙與顯示",
    "帳號 & 個人檔案": "帳號與個人檔案",
    "Anti-Harassment & Safety": "防騷擾與安全",
    "Technical Support": "技術支援",
    "Interaction & Community": "互動與社群",
    "安全性 & 隱私權": "安全與隱私",
    "Clips" : "片段",
    "Clips, Notes & X-Ray": "片段、筆記與 X光",
    "媒體庫 & Offline": "媒體庫與離線",
    "KuroShorts" : "庫羅短片",
    "訂閱內容 & Feed": "訂閱與動態",
    "Time Management & Wellbeing": "時間管理與健康",
    "Getting Started & Navigation": "入門與導覽",
    "Study Mode": "學習模式",
    "Study Mode, Series & Circles": "學習模式、系列與圈子",
    "我的KuroCoin & Monetization": "我的庫羅幣與營利",
    "Notifications & Digest": "通知與摘要",
    "Video Playback": "影片播放",
    "搜尋 & Personalization": "搜尋與個人化",
    "創作者工作室": "創作者工作室",
  },
  seedUsers: {
    adminBio: "官方庫羅影片平台管理員。負責監督社群安全與穩定。",
    creatorBio: "官方庫羅影片創作者頻道。每週六發布優質內容！",
    modBio: "庫羅影片社群版主。",
    viewerBio: "重度動畫迷與忠實庫羅影片觀眾。",
  },
  demoSeed: {
    deletingProgress: "正在 {collection} 中移除示範文件...",
    deletingMediaProgress: "正在清理儲存空間／示範／中的媒體檔案...",
    deletingDone: "完成！已移除 {deletedDocs} 份文件與 {deletedFiles} 個／示範／檔案。",
    chapterIntro: "開場與介紹",
    chapterMain: "主要場景",
    chapterOutro: "總結與結尾",
    danmakuSmooth: "原生 {quality} • {fps} 幀/秒串流絲滑流暢！",
    danmakuSync: "音訊與畫面完美同步！",
    pinnedComment: "官方開放授權 {quality}（{fps} 幀/秒）串流 — 立即流暢播放！",
    demoGenerationAborted: "示範資料產生已取消。",
    preparingUsers: "正在準備示範觀眾帳號 {index}/{total}：{name}",
    preparingChannels: "正在準備示範頻道 {index}/{total}：{name}",
    preparingVideos: "正在準備影片 {index}/{total}：{title}...",
    preparingShorts: "正在準備短影音 {index}/{total}：{title}...",
    preparingBanners: "正在準備精選橫幅與示範播放清單...",
    fillDone: "完成！{videos} 部 16:9 開放原始碼影片與 {shorts} 部短影音已可觀看。",
    playlistTitle: "免版權影片合集：4K 60幀/秒、240幀/秒與動畫",
    playlistDesc: "精選開放原始碼 Blender 4K 影片、240幀/秒動作基準、CC-BY 音樂影片與自然探索的播放清單。",
    banners: {
      b1Title: "Big Buck Bunny 4K 60幀/秒 — CC-BY 開放電影",
      b1Subtitle: "以超高清 4K 60幀/秒或省流量的 360p 觀看 Blender 基金會 3D 動畫。",
      b2Title: "音樂區：Hyperbubble 合成器音樂影片與 CC-BY 演出",
      b2Subtitle: "欣賞官方創用 CC 類比合成器音樂影片，音質清爽。",
      b3Title: "240幀/秒動態實驗室與 4K 世界風景",
      b3Subtitle: "以原生 240幀/秒串流、4K 50幀/秒碎形與全高清極光測試播放器。",
    },
  },
  demoVtt: {
    welcome: "歡迎來到庫羅影片：{title}",
    opening: "開場序列，呈現清爽的視覺構圖與均衡的音訊。",
    mainScene: "呈現與播放精準同步的主要場景。",
    motionClarity: "注意動作清晰度、色彩分級與流暢的場景轉換。",
    adaptivePlayback: "自適應播放讓字幕與每個時間戳記緊密對齊。",
    switchTracks: "隨時從字幕選單切換示範軌道或人工智能翻譯。",
    closing: "即將進入結尾段落與總結重點。",
    thanks: "感謝您在庫羅影片上觀看 {title}。",
  },
  stage11Seed: {
    serAzureSynopsis: "一位賽博龐克海洋探險家穿越沉沒的塔樓廢墟，尋回失落的世界記憶碎片。",
    serSakuraSynopsis: "一部音樂動畫系列，講述一對電子合成器製作人雙人組將傳統旋律與現代節拍融合的故事。",
    ssnAzure1Synopsis: "開始下潛至第一個深淵區域。",
    ssnAzure2Synopsis: "在 8,000 公尺深處的塔樓核心對峙。",
    epAz101Title: "藍色海洋之門",
    epAz101Synopsis: "庫羅解封第一座海洋塔樓，發現神祕的聲音訊號。",
    epAz102Title: "玻璃走廊的回音",
    epAz102Synopsis: "首次遭遇水下走廊的守護者。",
    epAz201Title: "霓虹反應爐的覺醒",
    epAz201Synopsis: "以全新的導航系統與雙重挑戰進入第二季。",
    epSk101Title: "澀谷的第一個音符",
    epSk101Synopsis: "黃昏時分的首次屋頂舞台演出。",
    relAzEp3Title: "深層洋流交響曲",
    relSkEp2Title: "春夜共鳴",
    relAzEp4Title: "海溝盡頭的光",
    reqJaNote: "需要完整的日文字幕與開場對白時間軸。",
    reqIdNote: "需要為第 2 集傳說旁白提供印尼語配音。",
    ievDecisionTitle: "蔚藍高塔十字路口",
    ievDecisionPrompt: "選擇下一個場景的下潛路線：",
    ievChoiceCorridor: "進入玻璃走廊 (0:14)",
    ievChoiceReactor: "潛入霓虹反應爐 (0:02)",
    ievQuizTitle: "海洋傳說測驗",
    ievQuizPrompt: "蔚藍高塔內的主要能量來源是什麼？",
    ievQuizExplanation: "藍色共鳴核心維持深海壓力穩定。",
    ievQuizChoiceA: "藍色共鳴核心",
    ievQuizChoiceB: "紅色火山水晶",
    ievQuizChoiceC: "南方雲端渦輪",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "第02集幕後花絮 \"Starlight Journey\"：夕陽天空著色與霓虹發光燈光現已進入最終合成。感謝大家的耐心等候！",
      createdAt: "2 小時前",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "燈光漸層看起來栩栩如生！等不及發布了。",
          time: "1 小時前",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "合成團隊也會有幕後解析嗎？",
          time: "42 分鐘前",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "幫我們選出庫羅影片本月底特別節目！獲勝選項將於下週直接與工作室團隊進入製作。",
      createdAt: "1 天前",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — 原聲混音音樂影片", votes: 540 },
        { id: "opt2", label: "與動畫團隊直播問答", votes: 315 },
        { id: "opt3", label: "3D 角色骨架解析", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "投給原聲混音音樂影片！原版我已經重播不停了。",
          time: "18 小時前",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "\"Neo Tokyo Dream\" 的背景配樂與開場主題典藏現已以母帶音質直接在頻道播放清單中提供。",
      createdAt: "4 天前",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "低音母帶與環境音墊在耳機上聽起來晶瑩剔透。",
          time: "3 天前",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "與社群一起突破 1,000 位追蹤者！每一則留言、每一份回饋與每一份支持，都推動我們堅持獨立動畫品質。",
      createdAt: "1 週前",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "恭喜達成里程碑！繼續為動畫社群創作吧。",
          time: "5 天前",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "我們正在為經典集數典藏準備新的多語言字幕支援。請在下方留下您想新增的語言需求或詞彙修正。",
      createdAt: "2 週前",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "印尼語與日語雙行字幕對學習會很有幫助！",
          time: "1 週前",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    daysShortEn: ["日", "一", "二", "三", "四", "五", "六"],
    monthsEn: [
      "一月",
      "二月",
      "三月",
      "四月",
      "五月",
      "六月",
      "七月",
      "八月",
      "九月",
      "十月",
      "十一月",
      "十二月",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "嘿嘿嘿~ 好癢喔！ (⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "庫羅愛您！ ♡ ( ˶ˆᗜˆ˵) ♡",
      "謝謝您摸摸我！ ( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "開心！ (≧▽≦)♡",
      sad: "難過... (╥﹏╥)",
      scared: "嚇到了！ (⊙д⊙)",
      angry: "好鬥！ (ง •̀_•́)ง",
      jealous: "吃醋了！ (¬_¬')",
      love: "充滿愛！ ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "超級興奮！ ヽ(>∀<☆)ノ",
      winking: "眨眼！ (｡•̀ᴗ-)✧",
      thinking: "思考動畫中... (￣ω￣;)",
      "thumbs-up": "太棒了！ (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["無效果", "Kuro HUD", "櫻花相框", "工作室暗角"],
  },
  videos: zhHantVideos,
  legal: zhHantLegal,
  zones: zhHantZones,
  settingsSchema: zhHantSettingsSchema,
  helpTopics: zhHantHelpTopics,
  catalogs: zhHantCatalogs,
  services: zhHantServices,
  analytics: zhHantAnalytics,
  ui: zhHantUi,
} as const;

export const zhHantDynamic: Record<string, string> = {
  welcomeUser: "歡迎回來，{username}",
  videosAvailable: "{count} 部影片可用",
  downloadedFile: "已下載 {fileName}",
  externalLinkWarning: "你即將離開 {brand}，前往第三方網站。輸入個人資訊或密碼前，請確認你信任此網域。",
  channelNoVideosInCategory: "在「{category}」中找不到影片。",
  memoriesWatchedYearsAgoOne: "{channelName} • {yearsAgo} 年前觀看",
  memoriesWatchedYearsAgoOther: "{channelName} • {yearsAgo} 年前觀看",
  memoriesYearsAgoGroupOne: "{yearsAgo} 年前（{year}）",
  memoriesYearsAgoGroupOther: "{yearsAgo} 年前（{year}）",
  memoriesYearsAgoHeaderOne: "{yearsAgo} 年前 • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} 年前 • {year}",
  memoriesItemCountOne: "{count} 則回憶",
  memoriesItemCountOther: "{count} 則回憶",
  wantTo: "想{resolvedAction}嗎？",
  stepOf3AccountPersonalization: "第 {step} 步，共 3 步：帳號個人化",
  copiedToClipboard: "{label} 已複製到剪貼簿",
  views: "{formattedViews} 次觀看",
  followers: "{formattedSubs} 位追蹤者",
  posts: "{channelTitle} 的貼文",
  postsBy: "來自 {channelTitle} 的貼文",
  voted: "已投票：{label}",
  inviteCodeCopied: "邀請碼 {inviteCode} 已複製！",
  approved: "{displayName} 已核准。",
  roleChangedTo: "角色已變更為 {nextRole}。",
  feedUrlCopied: "{format} 訂閱來源網址已複製",
  xmlFileDownloaded: "{format} XML 檔案已下載",
  subscribeRssOrAtomFor: "訂閱 {targetTitle} 的資訊聚合或原子",
  rssAtomFeed: "{targetTitle} 的資訊聚合與原子訂閱來源",
  totalPublicItems: "公開項目總數：{totalItems}",
  xmlPreview: "XML 預覽（{format}）",
  downloadXml: "下載.{format}.xml",
  opmlImportFollowedDuplicateFailed: "訂閱清單匯入：+{subscribedCount} 已追蹤，{duplicateCount} 重複，{failedCount} 失敗",
  xxeAntiSsrfValidationActiveMax: "XXE 與反 SSRF 驗證已啟用 • 每次匯入最多 {值1} 個大綱",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} 個額外大綱超出 {maxLimit} 上限，已略過。",
  confirmImportChannels: "確認匯入（{readyCount} 個頻道）",
  importResultSucceededDuplicateFailed: "匯入結果：{subscribedCount} 成功 • {duplicateCount} 重複 • {failedCount} 失敗",
  retryFailedItems: "重試 {retryableFailedItemsCount} 個失敗項目",
  guides: "{helpTopicsCount} 篇指南",
  searchFromHelpGuidesEG: "從 {helpTopicsCount} 篇說明指南中搜尋（例如 4K、字幕、帳號、下載）…",
  tryChangingYourSearchKeywordOr: "請嘗試更換搜尋關鍵字，或從 {helpTopicsCount} 個可用主題中選擇其他類別。",
  showAll: "顯示全部（{helpTopicsCount}）",
  steps: "{stepsCount} 個步驟",
  loadMoreRemaining: "載入更多（還剩 {visibleCount} 則）",
  kidsProfileCreated: "兒童個人檔案「{kidsName}」已建立！",
  uploading: "上傳中 {bannerProgress}%",
  links: "{linksCount} 個連結",
  swappedWith: "已將「{keyName}」與「{conflictLabel}」互換。",
  shortcutUpdatedTo: "捷徑已更新為「{keyName}」",
  lowContrast1451: "對比度偏低（{contrast}:1 < 4.5:1 WCAG AA）。",
  securityScore100: "安全性評分：{score}/100",
  activeSessions: "使用中的工作階段（{sessionsCount}）",
  youCanChangeYourNicknameAgain: "你可以在 {cooldownDaysLeft} 天後再次變更暱稱。",
  cooldownNoteD: "冷卻期備註：{cooldownDaysLeft} 天",
  saveDateOfBirthAs: "要將出生日期儲存為「{value1}」嗎？",
  avgMinDaily: "平均每日 {avgMinutes} 分鐘",
  everyMin: "每 {breakIntervalMinutes} 分鐘",
  getAllYourNotificationsAsA: "每天在 {value1} 以每日摘要接收所有通知。點選以自訂傳送時間。",
  silenceNotificationsDuringTapToCustomize: "在 {value1} – {value2} 期間靜音通知。點選以自訂時間。",
  currentBrowserPermission: "目前瀏覽器權限：{notifPerm}",
  browserNotificationPermission: "瀏覽器通知權限：{res}",
  cleared: "已清除 {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "這會清除暫存縮圖、搜尋快取與執行階段快取（約 {value1}）。你儲存的離線下載與帳號登入狀態將保持不變。",
  effectiveCapP: "有效上限：{effectiveRes}p",
  removeDownloadedVideoSFromThis: "要從此裝置移除 {count} 部已下載影片（{value2}）嗎？線上書籤與播放清單將保持不變。",
  feedbackReceivedRefThankYouFor: "已收到意見回饋（編號：{feedbackSubmittedRef}）。感謝你協助改善庫羅影片！",
  updated: "已更新 {name}",
  muted: "已靜音 {authorName}。",
  blocked: "已封鎖 {authorName}。",
  postIn: "在 {circleName} 發佈貼文",
  imageAttachments9: "圖片附件（{totalImages}/9）",
  pollOptions5: "投票選項（{pollOptionsCount}/5）",
  option: "選項 {value1}",
  attachScene: "附加場景 {value1}",
  scene: "場景 {value1}",
  startAt: "從 {formattedTs} 開始",
  experimentStatusUpdated: "實驗狀態已更新（{action}）。",
  passedWithNoCriticalIssuesWarning: "通過，無重大問題（{warning} 則警告）",
  aspectResolutionContrastHeuristicsOverlapCps: "長寬比／解析度／對比度啟發式 + 重疊與 {subtitleMaxCpsWarn} CPS 上限",
  contributionApprovedAddedAsAnOfficial: "投稿「{label}」已核准並新增為官方音軌！（{contributorName} +50 經驗值）",
  xRayCardApprovedPublished: "X光卡片「{title}」已核准並發布。",
  editDetails: "編輯 {title} 的詳細資訊",
  play: "播放 {title}",
  searchLanguagesEnglishIndonesian: "搜尋 {WORLD_LANGUAGESCount}+ 種語言（English、Indonesian、日本語、العربية…）",
  close: "關閉 {title}",
  videos: "{value1} 部影片",
  originalVideoLanguageLanguages: "原始影片語言（{WORLD_LANGUAGESCount}+ 種語言）",
  lyrics: "歌詞（{value1}）",
  dubbing: "{value1} 配音",
  version: "{value1} 版本",
  supports1UpToGlobalLanguages: "支援超過 1 種至 {WORLD_LANGUAGESCount}+ 種全球語言",
  lyrics_2: "歌詞（{lyricsCount}）",
  languages: "{WORLD_LANGUAGESCount}+ 種語言",
  captionValidationCuesMaxChSec: "字幕驗證：{cuesCount} 個提示 • 最高 {maxCps} 字元／秒",
  orAutoGenerateAiSubtitlesIn: "或以以下 {WORLD_LANGUAGESCount}+ 種語言自動產生人工智能字幕：",
  generateAiSubtitles: "產生人工智能字幕（{value1}）",
  lines: "{linesCount} 行",
  previewS: "於 {value1} 秒處預覽",
  tipUploadRepeatedlyToAddUp: "提示：重複上傳可新增最多 {WORLD_LANGUAGESCount}+ 種語言，或一次選取多個檔案（副檔名如 ",
  tipAddVideoVersionsInUp: "提示：新增最多 {WORLD_LANGUAGESCount}+ 種語言的影片版本，或一次上傳多個檔案。",
  attachedTracks: "已附加音軌（{tracksCount}）",
  deleteTrack: "刪除音軌 {label}",
  uploadThumbnailsForUpToViewer: "為最多 {WORLD_LANGUAGESCount}+ 種觀眾語言上傳縮圖（選填）",
  uploadYourOwnCustomThumbnailImages: "為每種語言上傳你自己的自訂縮圖圖片（最多 {WORLD_LANGUAGESCount}+ 種全球語言）。動態與播放器中的縮圖會自動配合觀眾的應用程式或裝置語言。",
  addLanguageThumbnailAttached: "新增語言縮圖（已附加 {entriesCount} 張）",
  replaceThumbnailImage: "取代縮圖圖片（{selectedLang}）",
  thumbnailTranslations: "縮圖翻譯（{entriesCount}）",
  replaceImage: "取代 {langCode} 圖片",
  deleteThumbnailTranslation: "刪除 {langCode} 的縮圖翻譯",
  noActiveWebhookIsSubscribedTo: "沒有使用中的網路鉤子訂閱 {eventType}。",
  webhookSDelivered: "已傳送 {delivered} 個網路鉤子。",
  uploading_2: "上傳中 {value1}%…",
  isLiveNow: "{hostName} 正在直播！",
  visibilityUpdatedForVideos: "已更新 {selectedIdsCount} 部影片的可見性",
  zoneUpdatedForVideos: "已更新 {selectedIdsCount} 部影片的專區",
  videosDeleted: "已刪除 {selectedIdsCount} 部影片",
  select: "選取 {title}",
  deleteText: "刪除 {title}",
  commentsOnYourVideos: "你影片的留言（{commentsCount}）",
  danmakuOnYourVideos: "你影片的彈幕（{danmakuListCount}）",
  yourPlaylists: "你的播放清單（{playlistsCount}）",
  deletePlaylist: "刪除播放清單 {title}",
  communityPosts: "社群貼文（{postsCount}）",
  seriesCreated: "系列「{title}」已建立！",
  seasonAdded: "第 {nextNum} 季已新增！",
  seasonTitle: "第 {value1} 季標題",
  remixFrom: "混剪自 {value1}{title}{value3}",
  audioSpeedX: "音訊：{selectedAudioTitle}（{artist}）• 速度 {speedMultiplier}x",
  remixOf: "{title} 的混剪",
  shortsDurationSeconds15To180: "短片長度 {durationLimitSec} 秒（15 至 180 秒）",
  uploadIsReadyToEditDetails: "上傳「{title}」已可編輯詳細資訊",
  uploadSPausedTapResumeTo: "{interruptedCount} 個上傳已暫停。點選「繼續」以接續已儲存的區塊。",
  languageThumbnailReadyToSave: "語言縮圖（{langCode}）已可儲存",
  languageThumbnailsReadyToSave: "{addedCount} 張語言縮圖已可儲存",
  thumbnailTranslationRemoved: "已移除縮圖翻譯（{langCode}）",
  playlistCreated: "播放清單「{title}」已建立",
  trackAdded: "{type} 音軌「{label}」已新增",
  lyricsTrackSaved: "歌詞音軌「{label}」已儲存！",
  audioDescription: "口述影像 {langDisplay}",
  signLanguage: "手語 {langDisplay}",
  multiLanguageTracksAdded: "已新增 {createdListCount} 條多語言 {type} 音軌",
  aiSubtitlesGenerated: "已產生人工智能字幕（{label}）",
  more: "{value1}（另有 {value2} 項）",
  tags: "標籤（{parsedTagCount}）",
  mentioning: "正在提及 {value1}",
  sponsoredBy: "由 {paidPromotionBrand} 贊助",
  multiLanguage: "多語言（{WORLD_LANGUAGESCount}+）",
  subtitles: "{subtitleTracksListCount} 個字幕（{value2}）",
  tracks: "{audioTracksListCount} 條音軌（{value2}）",
  videos_2: "{videoTracksListCount} 部影片（{value2}）",
  languages_2: "{localizedLangCodesCount} 種語言（{value2}）",
  chapters: "{chaptersCount} 個章節 • {title}",
  cardsEndScreens: "{videoCardsCount} 張卡片 • {endScreensCount} 個片尾畫面",
  criticalIssuesBlockingPublish: "{criticalCount} 個重大問題阻擋發布",
  warnings: "{warningCount} 則警告 {value2}",
  cardPublishedToXRay: "卡片「{title}」已發布到 X光！",
  endSecondsMaxS: "結束（秒，最多 {value1} 秒）",
  activeChapters: "使用中的章節（{mergedChaptersCount}）",
  communitySuggestions: "社群建議（{pendingOrOtherCount}）",
  playlistCreatedVideoSaved: "播放清單「{title}」已建立，影片已儲存！",
  scanWithAPhoneCameraTo: "用手機相機掃描即可直接開啟影片{value1}。",
  sendReaction: "傳送 {label} 反應",
  capacityParticipantsMinToTalk: "容量 {previewCount}/{VOICE_ROOM_MAX_PEERS} 位參與者（至少 {VOICE_ROOM_MIN_PEERS} 人才能發言）",
  microphone: "麥克風 {value1}",
  waitingForOtherParticipantsToJoin: "正在等待其他參與者加入（需要至少 {VOICE_ROOM_MIN_PEERS} 位參與者才能開始通話）。",
  doneDemoVideosShortsCreated: "完成！已建立 {createdVideos} 部示範影片與 {createdShorts} 部短片。",
  demoDocsFilesDeleted: "已刪除 {deletedDocs} 份示範文件與 {deletedFiles} 個檔案。",
  feedbackStatusUpdatedTo: "意見回饋狀態已更新為「{nextStatus}」。",
  videoPublished: "影片「{title}」已發布！",
  olderDemoVideosDetectedPress: "偵測到 {demoStatus} 部較舊的示範影片。請按 ",
  filterShopItems: "篩選 {gShopItemsCount} 件商店商品…",
  unfollowed: "已取消追蹤 {channelTitleText}",
  following: "正在追蹤 {channelTitleText}",
  playing: "正在播放：{title}",
  playingShort: "正在播放短片：{標題}",
  videoDownloadedPToOfflineLibrary: "影片已下載（{effectivePx}p）到離線媒體庫！",
  membersOwner: "{membersCount} 位成員 • #{topicTag} • 擁有者：{ownerName}",
  shareAPostIn: "在 {name} 分享貼文…",
  writeAMessageSlowModeS: "撰寫訊息（慢速模式 {slowModeSec} 秒）…",
  roomCreated: "聊天室 #{name} 已建立！",
  circleCreated: "圈子「{name}」已建立！",
  membersPosts: "{membersCount} 位成員 • {postsCount} 則貼文 • #{topicTag}",
  likeClip: "喜歡剪輯 {title}",
  shareClip: "分享剪輯 {title}",
  deleteClip: "刪除剪輯 {title}",
  removedFromOfflineStorage: "「{title}」已從離線儲存空間移除",
  playingAllOfflineVideosVideos: "正在播放全部離線影片（{filteredVideosCount} 部影片）",
  offlineSuggestionsMatchingYourQualityPreference: "符合你畫質偏好的離線建議（{effectiveDownloadPx}p）",
  allOfflineVideosWillBeRemoved: "全部 {videosCount} 部離線影片（{totalUsedFormatted}）將從此裝置的本機儲存空間移除。",
  noTopicsMatchedTryAnotherKeyword: "沒有符合「{searchQuery}」的主題。請嘗試其他關鍵字、瀏覽全部指南，或使用下方的聯絡表單。",
  browseAllTopics: "瀏覽全部主題（{helpTopicsCount}）",
  browseAllKurotubeHelpGuides: "瀏覽全部 {helpTopicsCount} 篇庫羅影片說明指南",
  exploreFullscreenDirectoryWithCategoryFilters: "使用 {helpCategoriesCount} 個類別篩選器與即時搜尋瀏覽全螢幕目錄",
  reportSavedRefThankYou: "檢舉已儲存（編號：{submittedTicketRef}）。謝謝你！",
  guideSteps: "{stepsCount} 個指南步驟",
  step: "步驟 {step}：{title}",
  relatedTopicsIn: "{value1} 中的相關主題",
  noNonDemoActivityHistoryYet: "{year} 尚無非示範活動紀錄。觀看原創上傳影片、建立剪輯或儲存筆記，即可自動填入你的庫羅年度回顧。",
  versionUpdated: "版本 {value1} • 已更新 {value2}",
  memoriesFromPastYearS: "過去 {groupsCount} 年的 {totalItems} 則回憶",
  noMemoriesForYet: "尚無 {monthDayLabel} 的回憶",
  noMemoriesInThisCategoryFor: "此類別在 {monthDayLabel} 尚無回憶。",
  memoryCardPreview: "回憶卡片預覽 {year}",
  blocked_2: "已封鎖 {name}。",
  notificationsFromMuted: "已靜音來自「{author}」的通知",
  channelRuleForUpdated: "已更新 {author} 的頻道規則。",
  noNotificationsFoundFor: "找不到符合「{searchKeyword}」的通知。",
  muteNotifications: "靜音 {author} 的通知",
  hiddenVideos: "隱藏影片（{vaultVideoIdsCount}）",
  hiddenPlaylists: "隱藏播放清單（{vaultPlaylistIdsCount}）",
  backTo: "返回 {backLabel}",
  duetFrom: "來自 {originalChannelName} 的合拍",
  comments: "留言（{commentsCount}）",
  maximumSourceResolution: "最高來源解析度（{sourceWidth}×{sourceHeight}）",
  selectVideoFor: "為 {label} 選取影片",
  pause: "暫停 {label}",
  unmute: "取消靜音 {label}",
  speed: "速度 {label}",
  mascotAnimation: "吉祥物動畫 {value1}",
  expressionSelected: "已選取表情：{expr}",
  postsDiscussingThisTopic: "{postsCount} 則貼文正在討論此主題",
  noPostsYetFor: "尚無 #{cleanTag} 的貼文",
  beTheFirstToStartA: "成為第一個以 #{cleanTag} 展開討論的人。",
  limitM: "上限 {dailyLimitMinutes} 分鐘",
  dailyLimitOfMinutesReachedToday: "今日已達到每日上限 {dailyLimitMinutes} 分鐘。建議休息一下。",
  gentleReminderAfterExceedingDailyDuration: "超過每日時長（{dailyLimitMinutes} 分鐘）後的溫馨提醒",
  kuroBreakReminderMin: "庫羅休息提醒（{breakIntervalMinutes} 分鐘）",
  switchedTo: "已切換到 @{username}（{role}）",
  role: "角色 @{username} -> {newRole}",
  deleteDocument: "要刪除文件 {path} 嗎？",
  collectionIsEmpty: "集合「{activeCollection}」是空的。",
  inbox: "收件匣（{emailsCount}）",
  invalidTimestampOnLine: "第「{line}」行時間戳記無效。",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} 行超過閱讀速度上限 {maxCpsThreshold} 字元／秒（最高 {maxCps} 字元／秒）。",
  aRequestForThisVideoAlready: "此影片已存在一個 {type} 請求（{cleanLang}）。",
  thisRequestIsCurrentlyBeingWorked: "此請求目前由 {value1} 處理中。",
  requestTimedOutAfterMs: "請求在 {timeoutMs} 毫秒後逾時",
  attemptLimitReachedDeliveryMovedTo: "已達嘗試上限（{maxAttempts}/{maxAttempts2}）— 傳送已移至 Dead Letter 狀態。",
  requiresAtLeastLevelToUnlock: "需要至少達到等級 {minLevel} 才能解鎖此項目。",
  accountTemporarilyLockedDueToToo: "因失敗次數過多，帳號已暫時鎖定。請在 {remainingMinutes} 分鐘後再試。",
  tooManyFailedAttemptsAccountLocked: "失敗次數過多。帳號已鎖定 {LOCKOUT_MINUTES} 分鐘。",
  incorrectPasswordRemainingAttempts: "密碼錯誤。剩餘嘗試次數：{attempts}",
  usernameIsAlreadyTakenPleaseChoose: "使用者名稱 @{username} 已被使用。請選擇其他使用者名稱。",
  emailIsAlreadyRegisteredPleaseSign: "電子郵件 {email} 已註冊。請登入或使用其他電子郵件。",
  usernameIsAlreadyTaken: "使用者名稱 @{cleanUsername} 已被使用。",
  securityPolicyAccessDeniedOn: "[安全性政策] 已拒絕存取 {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "文件大小（{value1} KB）超過 {maxDocumentSizeKb} KB 上限",
  roleDoesNotHavePermissionFor: "角色「{currentRole}」沒有執行「{action}」的權限",
  totpVerificationTemporarilyLockedMinUse: "一次性密碼驗證已暫時鎖定（{分鐘} 分鐘）。請使用通行密鑰或復原碼。",
  kurotubeReleaseScheduleForEpisode: "庫羅影片發布排程：{seriesTitle} 第 {episodeNumber} 集",
  repostedSPost: "已轉發 @{authorName} 的貼文",
  officialCommunityForFans: "{cleanName} 粉絲的官方社群。",
  youAreMutedInThisCircle: "你在此圈子中已被靜音（還剩 {mins} 分鐘）。",
  messageContainsABlockedWordIn: "訊息在此圈子中包含遭封鎖的字詞（{value1}）。",
  slowModeEnabledSWaitS: "慢速模式已啟用（{slowModeSec} 秒）。請再等 {waitSec} 秒。",
  yourAppealWasApproved: "你的申訴已核准（{value1}）。",
  yourAccountIsCurrentlySuspendedSubmit: "你的帳號目前已停權（{value1}）。請在「申訴」分頁中提交申訴。",
  pleaseSelectAValidFile: "請選取有效的 {value1} 檔案。",
  invalidTimezone: "無效的時區：{timezone}",
  uploadedBy: "{cleanTitle} — 由 {title} 上傳。",
  commentExceedsTheLevelCharacterLimit: "留言超出等級 {realLevel} 的字元上限（{cleanCount}/{maxChars} 字元）。提升經驗值等級可發表更長的留言。",
  multiPartSeriesParts: "多集系列（{partDocsCount} 集）",
  endTimeSExceedsVideoDuration: "結束時間（{value1} 秒）超過影片長度（{value2} 秒）。",
  timeRangeOverlapsWithOtherCard: "時間範圍與其他 {overlappingCount} 張卡片重疊（{value2}）。",
  viewAllDetails: "檢視全部 {totalCount} 項詳細資訊",
  playingAllVideos: "正在播放全部（{displayedVideosCount} 部影片）",
  videoDownloadedPToOfflineCollection: "影片已下載（{effectivePx}p）到離線收藏！",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} 小時",
  mAgo: "{mins} 分鐘前",
  hAgo: "{hrs} 小時前",
  dAgo: "{days} 天前",
  wAgo: "{weeks} 週前",
  moAgo: "{months} 個月前",
  helloEveryoneWelcomeToTheOfficial: "大家好！歡迎來到官方 {channelTitle} 社群空間。在此分享你的分集構想或喜愛的主題吧！",
  seekS: "快轉 -/+ {doubleTapSeekSeconds} 秒",
  unlocked: "已解鎖 {unlockedCount}/{achievementsCount}",
  all: "全部（{achievementsCount}）",
  unlocked_2: "已解鎖（{unlockedCount}）",
  unlockedOn: "於 {unlockedDateText} 解鎖",
  pinToProfileShowcase3: "釘選到個人檔案展示區（{showcasedIdsCount}/3）",
  day: "第 {day} 天",
  d: "D{day}",
  claimDayReward: "領取第 {activeDayNumber} 天獎勵",
  lvDanmaku: "Lv.{level} 彈幕！",
  previewColor: "預覽顏色 {hex}",
  missions: "{filteredMissionsCount} 個任務",
  switchedTo_2: "已切換到 {displayName}！",
  switchedToProfile: "已切換到個人檔案：{value1}",
  profilesInThisAccount: "此帳號中的個人檔案（{displayName}）",
  kuroRecommends: "庫羅推薦：「{title}」！",
  kuroMood: "庫羅心情：{next}",
  activeWatchSessionM: "使用中的觀看工作階段：{value1} 分鐘",
  pet: "寵物（{petCount}）",
  levelExp: "等級 {level} 經驗值",
  enterPinForToUnlock: "輸入 {displayName} 的個人識別碼以解鎖",
  sLoopReadyToSave: "{durationSec} 秒循環（{extension}）已可儲存！",
  sMax5s: "{loopDuration} 秒（最多 5 秒）",
  recordingLoop: "正在錄製循環… {value1}%",
  recordSLoop: "錄製 {loopDuration} 秒循環",
  save: "儲存 {extension}",
  sClipIsReadyToShare: "{spanSec} 秒剪輯（{value2} - {value3}）已可分享！",
  imageAttached: "{extBadge} 圖片已附加",
  revealAll: "全部顯示（{hiddenSpoilerCount}）",
  scheduledTimeCapsules: "已排程的時光膠囊（{timeCapsulesCount}）",
  totalReplies: "共 {totalReplyCount} 則回覆",
  contributionSubmittedForCreatorReview: "{trackType} 投稿（{language}）已提交給創作者審核！",
  votedFor: "已投票給「{title}」",
  playReel: "播放 Reel（{playableClipsCount}）",
  clipByLikes: "來自 {creatorName} 的剪輯 • {value2} 個讚",
  step_2: "步驟 {value1}",
  switchedToInstrumentalTrack: "已切換到伴奏音軌：{label}",
  totalEpisodes: "共 {episodesCount} 集",
  bookmarkLabelAt: "於 {value1} 的書籤標籤",
  selectColor: "選取顏色 {hex}",
  writeMarkdownNoteAtBoldCode: "在 {值1} 撰寫標記語言筆記…（**粗體**、`code`、- 清單）",
  qrCodeFor: "{標題} 的 QR Code",
  by: "作者：{creatorName}",
  showingInfoAt: "正在顯示 {value1} 的資訊",
  infoCardsAcrossThisVideo: "此影片共 {publishedCardsCount} 張資訊卡片",
  all_2: "全部（{publishedCardsCount}）",
  kFollowers: "{value1}K 位追蹤者",
  resume: "繼續 {resumeLabel}",
  watched: "已觀看 {progressPct}%",
  importCompletePlaylistsChannels: "匯入完成：+{importedPlaylists} 個播放清單、+{res} 個頻道",
  playlistCreated_2: "播放清單「{clean}」已建立！",
  releases: "{dayItemsCount} 個發布 • {value2}",
  noScheduledEpisodesFor: "尚無 {value1} 的排程分集。",
  frameOwnedBonusCoins: "（已擁有相框：+{value1} 額外金幣）",
  dayCheckInCoinsExp: "第 {streakDays} 天簽到！+{rewardCoins} 金幣、+{rewardExp} 經驗值{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "任務已領取！+{rewardCoins} 金幣與 +{rewardExp} 經驗值",
  showcaseUpdated3: "展示區已更新（{nextCount}/3）",
  searchResults: "搜尋結果：「{query}」",
  resultsFoundAcrossTitleDescriptionTags: "找到 {totalCount} 則結果（涵蓋標題、說明、標籤與頻道名稱）",
  rated10: "已評分 {score}/10！",
  watchEp: "觀看第 {episodeNumber} 集",
  yourCurrentRating10: "你目前的評分：{score}/10",
  purchasedWithVirtualCoins: "已用虛擬金幣購買「{name}」！",
  activated: "已啟用「{itemTitle}」！{bonusSuffix}",
  collectionItems: "收藏：{size} / {all} 件",
  streakShieldXArmed: "連續簽到護盾：{freezeReserveCount}x 已啟用",
  activeX: "使用中 x{consumableQty}",
  armedX: "已啟用 x{consumableQty}",
  buyMoreX: "再購買（{consumableQty}x）",
  loadMoreRemaining_2: "載入更多（還剩 {displayedItemsCount} 則）",
  sentStickerX: "已傳送「{selectedLabel}」貼圖（{value2}x）",
  ownedX: "已擁有：{itemQty}x",
  active: "使用中（{badgeTag}）",
  useX: "使用（{itemQty}x）",
  youVeWatchedMinutesOfShorts: "你今天已觀看 {value1} 分鐘短片（上限：{tmSettings} 分鐘）。",
  mobileDataActiveCappedAtP: "行動數據已啟用 • 上限 {maxResolutionPx}p",
  intervalDEf: "間隔 {值1} 天 • EF {值2}",
  mViews: "{val}M 次觀看",
  kViews: "{val}K 次觀看",
  views_2: "{n} 次觀看",
  following_2: "正在追蹤 {title}！",
  unfollowed_2: "已取消追蹤 {title}",
  manage: "管理 {title}",
  dailyLimitOfMinReachedMin: "已達到每日上限 {dailyLimitMinutes} 分鐘（今日 {todayMinutes} 分鐘）。建議休息一下。",
  playbackPreferencesRememberedFor: "已記住 {channelName} 的播放偏好",
  remotePlaybackReadyTapBelowTo: "遠端播放已就緒（{value1}）。點選下方以選擇目標螢幕。",
  savedOffline: "已離線儲存（{fileSizeFormatted}）",
  spoilerDanmakuHiddenShow: "已隱藏 {hiddenDanmuCount} 條爆雷彈幕 • 顯示",
  fastReadCps: "快速閱讀 • {cueCps} cps",
  skipped: "已略過 {label}",
  resumedFrom: "已從 {value1} 繼續",
  sleepTimerSetForMin: "睡眠定時器已設定為 {val} 分鐘",
  kuroAudioFxProfileSavedWeb: "庫羅音效：{preset}（已儲存設定檔；本機串流已啟用網頁音訊EQ）",
  kuroAudioFx: "庫羅音效：{preset}",
  subtitles_2: "字幕：{value1}",
  aiSubtitles: "人工智能字幕：{code}",
  pathMap: "路徑地圖（{stepsCount}）",
  sendDanmuAt: "在 {value1} 傳送彈幕…",
  blocked_3: "已封鎖 {authorName}",
  muted_2: "已靜音 {authorName}",
  clippedByFromOriginalVideo: "由 {creatorName} 從原始影片剪輯",
  following_3: "正在追蹤 {title}",
  streamingOverCellularPEnableData: "正在透過行動網路串流（{maxResolutionPx}p）。請在「設定」中啟用「節省數據」以節省行動數據。",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} 則訊息已保留，等待版主審核（S10-01）。",
  by_2: "作者：{contributorName}",
  reportTrack: "檢舉音軌 {label}",
  allZones: "全部專區（{ZONESCount}）",
  topZone: "熱門 {nameEn} 專區",
  zone: "{nameEn} 專區",
  seriesInZone: "{nameEn} 專區中的系列",
  circlesInZone: "{nameEn} 專區中的圈子",
  twoStepVerificationPassedWelcomeBack: "兩步驟驗證已通過。歡迎回來，{displayName}！",
  signedInWithGoogleAs: "已使用谷歌帳號 {displayName} 登入！",
  welcomeBackToKurotube: "歡迎回到庫羅影片，{displayName}！",
  clipYouMadeFrom: "你從 {videoTitle} 製作的剪輯",
  favoriteClipFrom: "來自 {videoTitle} 的喜愛剪輯",
  badgeExp: "徽章 +{rewardExp} 經驗值",
  totalMemoriesSavedOnKurotube: "在庫羅影片上共儲存了 {itemsCount} 則回憶",
  invalidIanaTimeZoneValidExample: "無效的 IANA 時區：「{nextTz}」。有效範例：Asia/Jakarta。",
  from: "{author} 的 {uniqueItemsCount} 則{noun}",
  noNewUpdatesForDigest: "{value1} 摘要尚無新更新（{periodKey}）。",
  updatesFromChannels: "來自 {size} 個頻道的 {entriesCount} 則更新（{value3}）。",
  digestUpdates: "{value1} 摘要：{entriesCount} 則更新",
  dHM: "{days} 天 {hours} 小時 {mins} 分鐘",
  hMS: "{hours} 小時 {mins} 分鐘 {secs} 秒",
  mS: "{mins} 分鐘 {secs} 秒",
  mAgo_2: "{diffMin} 分鐘前",
  hAgo_2: "{diffHour} 小時前",
  dAgo_2: "{diffDay} 天前",
  wAgo_2: "{diffWeek} 週前",
  moAgo_2: "{diffMonth} 個月前",
  yAgo: "{diffYear} 年前",
  minsHrs: "{totalMinutes} 分鐘（{totalHours} 小時）",
  daysVideos: "{activeDays} 天 • {videosCount} 部影片",
  clipsNotes: "{clipsCreatedCount} 個剪輯 • {notesSavedCount} 則筆記",
  views_3: "{views} 次觀看",
  mSubscribers: "{val}M 位訂閱者",
  kSubscribers: "{val}K 位訂閱者",
  subscribers: "{count} 位訂閱者",
  formatNotSupportedMedia: "不支援「{名稱}」格式。請使用 MP4、WebM、MOV、MKV 或 M4V。",
  fileZeroBytesMedia: "檔案「{name}」為 0 位元組或已損毀。",
  fileSizeExceedsLimitMedia: "「{name}」的大小（{size}）超過 {maxSize} 上傳上限。",
  fileAlreadyInQueueMedia: "相同大小的檔案「{name}」已在佇列中。",
  etaSecondsLeft: "還剩 {secs} 秒",
  etaMinsSecs: "{mins} 分鐘 {secs} 秒",
  etaHoursMins: "{hours} 小時 {mins} 分鐘",
  studyVocabAlreadyExists: "「{word}」已存在 — 筆記與上下文已更新！",
  studyVocabSaved: "「{word}」已儲存到單字與閃卡！",
};

export const zhHantPhrases = {
  navigation: {
    msg_1Champion: "#1 冠軍",
    msg_12ZoneCategories: "12 大專區類別",
    adminDashboard: "管理員儀表板",
    adminPanel: "管理員面板",
    adminPanelUpload: "管理員面板與上傳",
    allCircles: "全部圈子 →",
    allSeries: "全部系列 →",
    allZones: "全部專區",
    antiCheatVerifiedRespectsPrivacyOpt: "已通過反作弊驗證，並尊重隱私退出設定。",
    backFromSearch: "返回搜尋",
    bedtimeMode: "就寢模式",
    bottomNavigationError: "底部導覽錯誤",
    channelProfile: "頻道與個人檔案",
    closeIncognitoInfo: "關閉無痕資訊",
    creatorStudio: "創作者工作室",
    creatorsLikes: "創作者（按讚數）",
    creatorsViews: "創作者（觀看次數）",
    demoSeederModerationBanners: "示範資料產生器、審核與橫幅",
    drawerMenuError: "抽屜選單錯誤",
    exitIncognitoMode: "退出無痕模式",
    exitedIncognitoMode: "已退出無痕模式",
    explore: "探索",
    explore12CuratedContentCategoriesTop: "探索 12 個精選內容類別與熱門排行榜。",
    failedToLoadPage: "載入頁面失敗",
    gamificationOverlayError: "遊戲化浮層錯誤",
    guest: "訪客",
    guestMode: "訪客模式",
    headerError: "頁首錯誤",
    incognito: "無痕",
    incognitoModeActive: "無痕模式已啟用",
    incognitoModeStatus: "無痕模式狀態",
    introSplashError: "開場閃屏錯誤",
    kurotubeAnimeMusicCreativeVideo: "庫羅影片 — 動畫、音樂與創意影片",
    kurotubeHome: "庫羅影片首頁",
    leaderboard: "排行榜",
    localDataEmailInspector: "本機資料與電子郵件檢查器",
    mainNavigation: "主導覽",
    manageVideosBranding: "管理影片與品牌",
    memories: "回憶",
    messages: "訊息",
    miniplayerError: "迷你播放器錯誤",
    monthly: "每月",
    mostCommented: "最多留言",
    multiAccountKidsProfile: "多帳號與兒童個人檔案",
    myNotes: "我的筆記",
    navigationDrawer: "導覽抽屜",
    noVerifiedLeaderboardEntriesForThis: "此篩選條件尚無已驗證的排行榜項目。",
    noVideosAvailableToRankIn: "此類別尚無可排名的影片。",
    noVideosFoundInThisSub: "此子類別尚無影片。",
    openMessages: "開啟訊息",
    openNavigationDrawer: "開啟導覽抽屜",
    openNotifications: "開啟通知",
    openZone: "開啟專區",
    privacySettings: "隱私設定",
    profile: "個人檔案",
    rankings: "排名",
    releaseSchedule: "發布排程",
    removeHistory: "移除紀錄",
    searchHistory: "搜尋紀錄",
    searchSuggestions: "搜尋建議",
    skipToMainContent: "跳到主要內容",
    subCategories: "子類別",
    switchText: "切換",
    system: "系統",
    timeManagement: "時間管理",
    topVideos: "熱門影片",
    topZoneSeries: "熱門專區系列",
    trackContributions: "追蹤投稿",
    trackTopScoringVideosAcrossAll: "追蹤全部 12 個專區中得分最高的影片",
    trendingSearches: "熱門搜尋",
    uploadAiSubtitlesAnalytics: "上傳、人工智能字幕與數據分析",
    userProfileMenu: "使用者個人檔案選單",
    videosFound: "部影片",
    viewHub: "檢視中心",
    viewWeeklyTopRankings: "檢視每週熱門排名",
    viewersExp: "觀眾（經驗值）",
    youHaveSignedOutOfYour: "你已登出帳號。",
    yourCollection: "你的收藏",
    zonesRankings: "專區與排名",
  },
  settings: {
    current: "（目前）",
    msg_2faSessionsPin: "雙重驗證、工作階段、個人識別碼",
    msg_48DigitPin: "4–8 位數個人識別碼",
    msg_5BandCustomEqualizerDb: "5段自訂等化器（dB）",
    msg_6DigitCode: "6 位數驗證碼",
    msg_7Days: "7 天",
    msg_7DayWatchActivity: "7 日觀看活動",
    aboutAiDubbing: "關於人工智能配音",
    aboutAiTranslation: "關於人工智能翻譯",
    aboutKurotube: "關於庫羅影片",
    accentColor: "強調色",
    accessibility: "無障礙",
    accessibilityPlayer: "無障礙播放器",
    accountSubProfiles: "帳號與子個人檔案",
    accountWellbeing: "帳號與身心健康",
    accountDataExported: "帳號資料已匯出",
    accountSecurity: "帳號安全性",
    accountSecurityNotification: "帳號安全性通知",
    accountUnblocked: "帳號已解除封鎖",
    activeDaysVideos: "活躍天數與影片",
    activeMode: "目前模式：",
    activityOnMyChannel: "我頻道上的活動",
    activityOnMyComments: "我留言中的活動",
    add: "新增",
    addAShortBio: "新增簡短簡介…",
    addBlockedKeyword: "新增封鎖關鍵字…",
    addPasskey: "新增通行密鑰",
    addToVault: "加入保險庫",
    admin: "管理員",
    advancedSettings: "進階設定",
    advancedSettingsHdrFps: "進階設定（HDR 與幀/秒）",
    after10Seconds: "10 秒後",
    after30Seconds: "30 秒後",
    after5Seconds: "5 秒後",
    afterAddingMessagesContainingBlockedWords: "新增後，含有遭封鎖字詞的訊息將不再被接受",
    afterEnablingMessagesFromNonFollowers: "啟用後，來自非追蹤者的訊息將收合到非追蹤者訊息資料夾",
    afterEnablingOnlyReceivePrivateMessages: "啟用後，僅接收來自已追蹤使用者的私人訊息、彈幕與留言，且不再接收 @ 提及。",
    afterTurningOffTheAppHomepage: "關閉後，APP 首頁將不再顯示數字提醒。",
    aiTranslation: "人工智能翻譯",
    all: "全部",
    allBlockedAccountsUnblocked: "所有遭封鎖帳號已解除封鎖",
    allNotes: "全部筆記",
    allOfflineDownloadsDeleted: "所有離線下載已刪除。",
    allResolutions: "全部解析度",
    allVideosAreAlreadyInThe: "所有影片已在保險庫中。",
    allowTimelineReactionsAndStickerResponses: "允許在你的留言上使用時間軸反應與貼圖回覆",
    alwaysAutoPlay: "一律自動播放",
    alwaysShowCaptionsWhenAvailable: "可用時一律顯示字幕",
    alwaysTranslatePosts: "一律翻譯貼文",
    alwaysZoomSoThatVideosFill: "一律放大，讓影片在全螢幕時填滿螢幕",
    animeDramaUpdateReminders: "動畫／戲劇更新提醒",
    antiHarassmentInteraction: "反騷擾與互動",
    appSharingPreferences: "應用程式與分享偏好",
    appLanguage: "應用程式語言",
    appLockPin: "應用程式鎖定個人識別碼",
    appLockPinSaved: "應用程式鎖定個人識別碼已儲存",
    appearanceThemeStudio: "外觀與主題工作室",
    appliesToDoubleTapLeftRight: "適用於點按兩下左／右手勢與鍵盤快轉方向鍵（5–60 秒）。",
    applyForCertification: "申請認證",
    asc: "遞增",
    aspectRatio: "長寬比",
    attachDiagnosticLogSummary: "附加診斷記錄摘要",
    attachScreenshot: "附加螢幕截圖",
    attachedScreenshotPreview: "已附加螢幕截圖預覽",
    audioSoundEffects: "音訊與音效",
    audioDescription: "口述影像",
    audioMode: "音訊模式",
    audioQuality: "音訊品質",
    audioOnlyBandwidthMode: "僅音訊頻寬模式",
    auditEntries: "稽核項目",
    autoHighQualityOnWiFi: "自動（無線網絡下為高畫質，行動數據下為一般畫質）",
    autoFpsWatchdogGuard: "自動幀/秒監控守護",
    autoFixContrast: "自動修正對比度",
    autoFullscreenOnVideoPage: "影片頁面自動全螢幕",
    autoFullscreenPlaybackOnVideoPage: "影片頁面自動全螢幕播放",
    autoPlayNext: "自動播放下一部",
    autoPlayOnVideoPage: "影片頁面自動播放",
    autoPlaySingleColumnVideosIn: "在動態／活動頁面自動播放單欄影片",
    autoPlayUnderMobileData: "行動數據下自動播放",
    autoPrepareInstallationPackagesOnWi: "在無線網絡下自動準備安裝套件",
    automaticallyAdjustsSettingsToSaveMobile: "自動調整設定以節省行動數據",
    automaticallyOpensAMiniWindowWhen: "離開應用程式時自動開啟迷你視窗，繼續播放影片／直播",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "在支援的情況下，自動將影片標題、說明與貼文翻譯為你選擇的應用程式語言。",
    autoplayNextVideo: "自動播放下一部影片",
    autoplaySettings: "自動播放設定",
    availableStorage: "可用儲存空間",
    availableStorageUsed: "已使用的可用儲存空間",
    avatar: "頭像",
    avatarCroppedAndUpdated: "頭像已裁切並更新",
    avatarRemoved: "頭像已移除",
    back: "返回",
    backToHelpPolicy: "返回說明與政策",
    backToResolution: "返回解析度",
    backToSettings: "返回設定",
    backToSettings_2: "返回設定",
    backgroundPlay: "背景播放",
    backgroundPlayback: "背景播放",
    backspace: "Backspace",
    bedtimeModeDimUiPauseAutoplay: "就寢模式（調暗介面並暫停自動播放）",
    bedtimeScheduleSaved: "就寢排程已儲存",
    bedtimeSnoozedFor10Minutes: "就寢提醒已延後 10 分鐘",
    bilingualSubtitles: "雙語字幕",
    bio: "簡介",
    bioSaved: "簡介已儲存",
    blocked: "已封鎖",
    blocklist: "封鎖清單",
    blueYellowFilter: "藍／黃濾鏡",
    blurEpisodeSpoilersDanmakuPlotLeaks: "自動模糊分集爆雷與彈幕劇情洩漏。",
    breakTimeLimits: "休息與時間限制",
    breakReminderInterval: "休息提醒間隔",
    breakReminderUpdated: "休息提醒已更新",
    buildLoyaltyPointsDuringBroadcastsTo: "在直播期間累積忠誠度積分，以在頻道支持者排行榜上晉升並顯示階級徽章。停用此功能會隱藏你的排名與已解鎖徽章。",
    bypassesDnd: "略過勿擾模式",
    cacheDownloads: "快取與下載",
    cancel: "取消",
    canvasIsUnavailable: "畫布無法使用。",
    captionFileContentIsEmpty: "字幕檔案內容是空的。",
    captionFontSize: "字幕字體大小",
    capture: "擷取",
    castExternalPlayback: "投放與外部播放",
    castToTvExternalDisplay: "投放到電視／外部顯示器",
    category: "類別",
    centerOfImage: "圖片中央",
    certificationRequestSubmittedForReview: "認證申請已提交審核。",
    changePassword: "變更密碼",
    channel: "頻道",
    channelSettings: "頻道設定",
    charging: "充電中",
    chartRange: "圖表範圍",
    chatMessages: "聊天訊息",
    checkForUpdates: "檢查更新",
    checkingAppLockStatus: "正在檢查應用程式鎖定狀態…",
    chooseDemoDubbingEmbeddedAudioTrack: "選擇示範配音（內嵌音軌）或人工智能配音（即時翻譯旁白）。配音選擇絕不會改變字幕設定。",
    choosePhoto: "選擇相片",
    clearCache: "清除快取",
    clearStorageSpace: "清除儲存空間",
    clip: "剪輯",
    clipboardAutoJump: "剪貼簿自動跳轉",
    clipsNotes: "剪輯與筆記",
    close: "關閉",
    closeOpenModalOrMenu: "關閉開啟的對話方塊或選單",
    collapseUnfollowedUserMessages: "收合未追蹤使用者的訊息",
    collectSteadyAccountExpBonusesWhile: "在收看庫羅影片直播時，收集穩定的帳號經驗值加成。",
    colorBookmarks: "彩色書籤",
    colorFilters: "色彩濾鏡",
    colorTheme: "色彩主題",
    comment: "留言",
    communityChaptersSkip: "社群章節與略過",
    communityGuidelines: "社群準則",
    compact: "精簡",
    completedKurotubeProfileNickname: "已完成庫羅影片個人檔案與暱稱",
    confirm: "確認",
    confirmDateOfBirth: "確認出生日期",
    contactEmailOptional: "聯絡電子郵件（選填）",
    contacts: "聯絡人",
    contentRecommendation: "內容推薦",
    continueAudioWhenSwitchingTabsMinimizing: "切換分頁／最小化時繼續播放音訊",
    continuePlayingVideoAudioWhenThe: "螢幕鎖定或應用程式在背景時，繼續播放影片音訊",
    continuousCare: "持續照護",
    copied: "已複製",
    copyLink: "複製連結",
    copyLinkForExternalPlayer: "複製外部播放器連結",
    copyVideoLink: "複製影片連結",
    cornerCompanionBuddy: "角落夥伴",
    couldNotAccessClipboard: "無法存取剪貼簿。",
    couldNotCheckUpdatesRightNow: "目前無法檢查更新。",
    creator: "創作者",
    creatorAssistant: "創作者助理",
    cropProfileAvatar: "裁切個人檔案頭像",
    currentPassword: "目前密碼",
    currentlyActive: "目前使用中",
    custom: "自訂",
    customMinutes: "自訂分鐘數",
    customMinutes1600: "自訂分鐘數（1–600）：",
    customSpeed: "自訂速度",
    custom_2: "自訂：",
    customizePlaybackKeysAnytimeUnderSettings: "可隨時在「設定 → 播放 → 播放器」下自訂播放按鍵。",
    customizeQuietSoundsWindow: "自訂安靜時段",
    customizeScheduledDigestTime: "自訂排程摘要時間",
    dailyDeliveryTime: "每日傳送時間",
    dailyLimit: "每日上限",
    dailyLimitDuration: "每日上限時長",
    dailyLimitSettingsSaved: "每日上限設定已儲存",
    dailyWatchLimit: "每日觀看上限",
    danmakuOpacity: "彈幕不透明度",
    danmuQuickSelectFeature: "彈幕快速選取功能",
    danmuSettings: "彈幕設定",
    danmuToggleStatusChangesWillSync: "彈幕開關狀態變更將同步到此裝置上的所有影片",
    dataMonitoringControl: "數據監控與控制",
    dataSavingMode: "節省數據模式",
    dateOfBirth: "出生日期",
    dateOfBirthUpdated: "出生日期已更新",
    day: "天",
    defaultImageQuality: "預設圖片品質",
    defaultKidsProfileRatingLimit: "預設兒童個人檔案分級上限",
    defaultPipSize: "預設子母畫面大小",
    defaultPlaybackSpeed: "預設播放速度",
    defaultSettings: "預設設定",
    deleteAllDownloads: "刪除所有下載",
    deleteAllDownloads_2: "刪除所有下載？",
    deleteNote: "刪除筆記",
    desc: "遞減",
    describeWhatHappenedOrWhatYou: "描述發生的情況或你的建議…",
    details: "詳細資訊",
    deuteranopiaGreenWeak: "綠色弱視（Deuteranopia）",
    deviceLabel: "裝置標籤",
    deviceNotificationSettings: "裝置通知設定",
    diagnosticSnapshotCopiedToClipboard: "診斷快照已複製到剪貼簿。",
    digest: "摘要",
    digestGenerated: "摘要已產生",
    digitalWellbeing: "數位健康",
    directMessageReadReceipts: "私訊已讀回條",
    directMessageSmartFilter: "私訊智慧篩選",
    disable: "停用",
    disableSoundsVibrations: "停用音效與震動",
    disableTotp: "停用一次性密碼",
    disabled: "已停用",
    dismiss: "關閉",
    dismissNotification: "關閉通知",
    display: "顯示",
    displayAccessibilityControlsInThePlayer: "在播放器中顯示無障礙控制項",
    displayArea: "顯示區域",
    displayQuickMediaPlaybackStatusIn: "在通知列中顯示快速媒體播放狀態。",
    doNotDisturb: "勿擾模式",
    doNotRemind: "不再提醒",
    done: "完成",
    doubleClickThePipToAdjust: "點按兩下子母畫面以調整大小",
    doubleTapToSeek: "點按兩下以快轉",
    download: "下載",
    downloadHelp: "下載說明",
    downloadOverWiFiOnly: "僅透過無線網絡下載",
    downloadQuality: "下載品質",
    downloadVideosToSdCard: "將影片下載到 SD 卡",
    dynamicRangeSdrHdr: "動態範圍（SDR / HDR）",
    editPlayer: "編輯播放器",
    editShortcuts: "編輯捷徑",
    eligibilityChecklist: "資格檢查清單",
    enableAppLockPinFirst: "請先啟用應用程式鎖定個人識別碼",
    enableBedtimeSchedule: "啟用就寢排程",
    enableBreakReminder: "啟用休息提醒",
    enableClickableSubtitlesForFeedback: "啟用可點按字幕以提供意見回饋",
    enableDailyLimit: "啟用每日上限",
    enableDanmu: "啟用彈幕",
    enableEnhancedSecurity: "啟用增強安全性",
    enableGyroscopeRotation: "啟用陀螺儀旋轉",
    enableHttpsPlayback: "啟用 HTTPS 播放",
    enableKeywordFilter: "啟用關鍵字篩選",
    enableLiveDanmakuByDefault: "預設啟用即時彈幕",
    enableToMoveSubtitles: "啟用以移動字幕",
    enableWebPush: "啟用 Web 推播",
    enabled: "已啟用",
    endOfEpisode: "分集結尾",
    endOfEps: "分集結尾",
    endTime: "結束時間",
    endTimeHhMm: "結束時間（HH:MM）",
    enhancedStageWidthClarity: "增強的舞台寬度與清晰度",
    enterAppLockPin: "輸入應用程式鎖定個人識別碼",
    enterParentalAppLockPin: "輸入家長／應用程式鎖定個人識別碼",
    enterYourAppLockPin: "輸入你的應用程式鎖定個人識別碼…",
    episodes: "分集",
    equalizerPreset: "等化器預設",
    error: "錯誤",
    everyone: "所有人",
    exportJson: "匯出 JSON",
    exportOpml: "匯出訂閱清單",
    externalAutoPip: "外部自動子母畫面",
    eyeProtectionMode: "護眼模式",
    failedProcessingAvatarImage: "處理頭像圖片失敗。",
    failedSubmittingFeedback: "提交意見回饋失敗。",
    failedToGenerateKurowrappedCard: "產生庫羅年度回顧卡片失敗。",
    failedToVerifyPin: "驗證個人識別碼失敗。",
    fast: "快速",
    favoriteCreators: "喜愛的創作者",
    feedbackCategory: "意見回饋類別",
    feedbackSavedAdminsCanReviewIt: "意見回饋已儲存！管理員可在管理員面板中審核。",
    female: "女性",
    fill: "填滿",
    filterHoldSuspiciousMessages: "篩選並保留可疑訊息",
    filterBlockedUsers: "篩選遭封鎖的使用者",
    filterBlockedUsers_2: "篩選遭封鎖的使用者…",
    filterOpenSourceLicenses: "篩選開放原始碼授權",
    filterPackages: "篩選套件…",
    findAnswersToYourQuestionsAbout: "尋找下載影片相關問題的答案",
    fineTuneSpeed01x80x: "微調速度（0.1x–8.0x）",
    fit: "符合",
    focusedMidRangeDialogueClarity: "聚焦的中頻對話清晰度",
    followed: "已追蹤",
    followedUsers: "已追蹤的使用者",
    followingNotifications: "追蹤通知",
    fontSize: "字體大小",
    forColorBlindness: "色盲適用",
    forConsistentSecurityPrivateVaultShares: "為保持安全性一致，私人保險庫共用你的應用程式鎖定個人識別碼 — 沒有獨立的個人識別碼。開啟保險庫前，請先在「帳號與安全性設定」中啟用應用程式鎖定個人識別碼。",
    frameRateFps: "影格率（幀/秒）",
    free: "免費",
    full: "完整",
    fullShareTimestampQrEmbed: "完整分享、時間戳記 QR 與嵌入",
    gender: "性別",
    generateDigestNow: "立即產生摘要",
    gotIt: "知道了",
    grayscale: "灰階",
    greenRedFilter: "綠／紅濾鏡",
    half: "一半",
    helpCenterFaq: "說明中心（常見問題）",
    hideGuide: "隱藏「?」指南",
    hideFineTune01x80x: "隱藏微調（0.1x–8.0x）",
    hidePlayerControls: "隱藏播放器控制項",
    high: "高",
    historyAutoDelete: "紀錄自動刪除",
    homepageAutoPlay: "首頁自動播放",
    horizontal: "水平",
    ignore: "忽略",
    imageWatermarkSettings: "圖片浮水印設定",
    importOpml: "匯入訂閱清單",
    inReview: "審核中",
    inAppMini: "應用程式內迷你",
    inAppNotificationBanner: "應用程式內通知橫幅",
    inAppTopBannerReminders: "應用程式內頂部橫幅提醒",
    inPlayerShortcutCheatSheet: "播放器內捷徑速查表",
    incognitoActive: "無痕模式使用中",
    incognitoBrowsingMode: "無痕瀏覽模式",
    incorrectAppLockPin: "應用程式鎖定個人識別碼不正確。",
    incorrectPinOrDoesNotMatch: "個人識別碼不正確，或與應用程式鎖定不符。",
    incorrectPin: "個人識別碼不正確。",
    informationCenter: "資訊中心",
    installKurotubeApp: "安裝庫羅影片應用程式",
    interactionNotification: "互動通知",
    interactionNotifications: "互動通知",
    internalAutoPip: "內部自動子母畫面",
    invalidCode: "驗證碼無效",
    invalidDate: "日期無效",
    ipLocationDisplay: "IP 位置顯示",
    issueDescription: "問題描述",
    keepEnabled: "保持啟用",
    keepLikedVideosPrivate: "將按讚影片設為私人",
    keepSavedPlaylistsPrivate: "將已儲存播放清單設為私人",
    keepSubscriptionsPrivate: "將訂閱設為私人",
    keyboardShortcuts: "鍵盤捷徑",
    kidsProfileWeeklyReport: "兒童個人檔案每週報告",
    kurotubeRealStatsNoDemoData: "庫羅影片 • 真實統計（無示範資料）",
    kurotubeCertification: "庫羅影片認證",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "庫羅影片認證可確認真實創作者、原創頻道與可信合作夥伴。",
    kurotubeLinkDetected: "偵測到庫羅影片連結",
    kurotubeLocked: "庫羅影片已鎖定",
    kurotubeViewer: "庫羅影片觀眾",
    language: "語言",
    large: "大",
    largeSubtitles: "大字幕",
    last7Days: "過去 7 天",
    layoutDensity: "版面密度",
    legalHelpAppInfo: "法律、說明與應用程式資訊",
    like: "喜歡",
    likes: "讚",
    listLoop: "清單循環",
    liveChat: "即時聊天",
    liveGiftStickerHighlights: "直播禮物與貼圖精選",
    liveSensorActive: "即時感測器使用中",
    liveWatchExpBonus: "直播觀看經驗值加成",
    loadingYourSavedPreferences: "正在載入你儲存的偏好設定…",
    lock: "鎖定",
    lockNow: "立即鎖定",
    longPressToSpeedUp: "長按以加速",
    loopPlayback: "循環播放",
    low: "低",
    male: "男性",
    manageNotificationDeliveryForEachSubscribed: "管理每個已訂閱頻道的通知傳送方式。",
    manageSubProfilesAccount: "管理子個人檔案與帳號",
    manualBedtimeModeTurnedOff: "手動就寢模式已關閉",
    markerColor: "標記顏色：",
    masterSwitchForReceivingNotifications: "接收通知的總開關",
    maxAvatarSizeIs5Mb: "頭像大小上限為 5 MB。",
    medium: "中",
    mentions: "提及",
    messageBlocklistKeywords: "訊息封鎖清單關鍵字",
    messageReceptionSettings: "訊息接收設定",
    min: "分鐘",
    minDay: "分鐘／天",
    minutes: "分鐘",
    minutes_2: "分鐘",
    mirrorFlip: "鏡像翻轉",
    mobileDataUsageReminder: "行動數據用量提醒",
    morePlaybackSettings: "更多播放設定",
    motionAnimations: "動態與動畫",
    motionActive: "動態使用中",
    mutedPlaybackInFeedsOverWi: "僅在無線網絡下於動態中靜音播放",
    never: "永不",
    neverMind: "沒關係",
    newBadges: "新徽章",
    newFollowers: "新追蹤者",
    newPasswordMin8Chars: "新密碼（至少 8 個字元）",
    newVersionAvailable: "有新版本可用",
    nickname: "暱稱",
    nicknameMustBe224Characters: "暱稱必須為 2–24 個字元。",
    nicknameSaved: "暱稱已儲存",
    no: "否",
    noAdditionalPlaylistsAvailable: "沒有其他可用播放清單。",
    noBlockedAccountsYet: "尚無遭封鎖帳號。",
    noKidsProfileConfiguredYetCreate: "尚未設定兒童個人檔案。請在個人檔案頁面建立兒童子個人檔案，以監控兒童專屬每週報告。",
    noLoop: "不循環",
    noMatchingSettingsFound: "找不到符合的設定。",
    noNotesOrBookmarksSavedYet: "尚無已儲存筆記或書籤。",
    noPlaylistsInsidePrivateVaultYet: "私人保險庫中尚無播放清單。",
    noRealActivityYet: "尚無真實活動",
    noValidWebvttSrtTimestampCues: "找不到有效的 WebVTT／SRT 時間戳記提示（格式：HH:MM:SS.mmm --> HH:MM:SS.mmm）。",
    noVideosInsidePrivateVaultYet: "私人保險庫中尚無影片。",
    nonBinary: "非二元",
    normal: "一般",
    normalLessDataFasterLoading: "一般（較省數據、載入較快）",
    notInterested: "不感興趣",
    notesMarkdown: "筆記（標記語言）",
    notesBookmarks: "筆記與書籤",
    notifications: "通知",
    notifyMeAboutActivityFromThe: "通知我關於我訂閱頻道的活動",
    notifyMeAboutCommentsAndOther: "通知我關於我頻道或影片上的留言與其他活動",
    notifyMeAboutRepliesLikesAnd: "通知我關於我留言的回覆、讚與其他活動，以及我在其他頻道貼文上的活動",
    notifyMeOfNewProductUpdates: "通知我新產品更新與公告",
    notifyMeOfPromotionalContentAnd: "通知我宣傳內容與優惠，如僅限會員的福利",
    notifyMeOfSuggestedPostsFor: "通知我為我頻道建議的貼文",
    notifyMeOfVideosIMight: "通知我根據觀看紀錄可能喜歡的影片",
    notifyMeWhenIReceiveA: "收到新徽章時通知我",
    notifyMeWhenOthersMentionMy: "其他人提及我頻道時通知我",
    notifyMeWhenOthersShareRemix: "其他人在其頻道上分享、混剪或回應我內容時通知我",
    notifyMeWithRecommendedTrendsAnd: "通知我推薦趨勢與創作方式",
    nowPlaying: "正在播放",
    off: "關閉",
    offerAQuickPromptToOpen: "提供快速提示，以開啟在剪貼簿中偵測到的庫羅影片連結。",
    offlineStorage: "離線儲存空間",
    onAndroidThisActionLaunchesOs: "在安卓上，此操作會直接開啟作業系統的應用程式通知設定。在網頁瀏覽器中，請在下方要求權限或使用網站設定。",
    onVaultItemsAreHiddenFrom: "開啟：保險庫項目將從首頁、搜尋、紀錄、播放清單、字幕索引與迷你播放器中隱藏。",
    onceEnabledYourCommentsAndReplies: "啟用後，您在留言區的留言與回覆將顯示您的 IP 位置",
    oneClickAntiHarassment: "一鍵反騷擾",
    ongoingSafeguarding: "持續保護",
    onlyDownloadOverWiFiAnd: "僅透過無線網絡與不受限的行動數據下載",
    opacity: "不透明度",
    open: "開啟",
    openCreatorStudio: "開啟創作者工作室",
    openKeyboardShortcuts: "開啟鍵盤捷徑",
    openKidsWeeklyReportWellbeing: "開啟兒童每週報告與身心健康",
    openPrivateVault: "開啟私人保險庫",
    openStudyModeBilingualAudioSubs: "開啟學習模式（雙語音訊／字幕）",
    openSourceLicenses: "開放原始碼授權",
    opensAMiniWindowWhenNavigating: "前往應用程式內其他頁面時開啟迷你視窗，繼續播放影片",
    opmlImported: "訂閱清單已匯入",
    optOutOfPublicLeaderboards: "退出公開排行榜",
    originalBalancedAudioOutput: "原始平衡音訊輸出",
    other: "其他",
    otherNotifications: "其他通知",
    otherSettings: "其他設定",
    otherSubscriptionScheduledReminders: "其他訂閱／排程提醒",
    othersReusingMyContent: "其他人重複使用我的內容",
    parentalControlsKidsMode: "家長控制與兒童模式",
    parentalPinProtectionIsEnabledEnter: "家長個人識別碼保護已啟用。請輸入個人識別碼以降低或停用時間限制。",
    parentalPinRequirementDisabled: "家長個人識別碼要求已停用。",
    passkeyAdded: "通行密鑰已新增",
    passkeyUnavailable: "通行密鑰無法使用。",
    passkeyVerificationCancelled: "通行密鑰驗證已取消。",
    passkeys: "通行密鑰",
    passwordChanged: "密碼已變更",
    pauseLocalWatchSearchHistoryWhile: "瀏覽時暫停本機觀看與搜尋紀錄",
    performanceEngineDataExportImport: "效能引擎與資料匯出／匯入",
    pictureInPicture: "子母畫面",
    pictureInPicture_2: "子母畫面",
    pinProtectionKidsWeeklySummaryAnd: "個人識別碼保護、兒童每週摘要與就寢強制執行",
    pinToDisable: "輸入個人識別碼以停用",
    pinchToRotateOrZoom: "雙指縮放以旋轉或放大",
    pipPlayback: "子母畫面播放",
    pipSubtitlesAudio: "子母畫面、字幕、音訊",
    playPauseVideo: "播放／暫停影片",
    playbackFeedback: "播放意見回饋",
    playbackSettings: "播放設定",
    playbackSpeed: "播放速度",
    playerDanmaku: "播放器與彈幕",
    playerRemappableKeyboardShortcuts: "播放器與可重新對應鍵盤捷徑",
    playlistAddedToPrivateVault: "播放清單已加入私人保險庫。",
    playlistRemovedFromVault: "播放清單已從保險庫移除。",
    playlists: "播放清單",
    pleaseEnterADetailedMessageMin: "請輸入詳細訊息（至少 8 個字元）。",
    pleaseEnterASubjectMin3: "請輸入主旨（至少 3 個字元）。",
    pleaseModifyNotificationSettingsForKurotube: "請在裝置的「設定 - 通知」中修改庫羅影片的通知設定",
    pleaseSelectAJpegPngOr: "請選取 JPEG、PNG 或 WebP 圖片。",
    postSuggestions: "貼文建議",
    postsWillBeTranslatedIntoYour: "貼文會在可能的情況下翻譯為你選擇的語言。",
    preCacheAppUpdatesAndOffline: "僅在非計量無線網絡下預先快取應用程式更新與離線工作程式套件。",
    predictiveFeedPrefetch: "預測動態預取",
    preferAudioDescriptionTrack: "偏好口述影像音軌",
    preferSdhCaptionsDeafHardOf: "偏好聽障字幕字幕（聽障／弱聽）",
    pressAnytimeInTheVideoPlayer: "在影片播放器中隨時按「?」以開啟所有捷徑。點按下方任一列並按下新按鍵即可重新對應（衝突會自動互換）。",
    pressKey: "按下按鍵…",
    privacyVault: "隱私與保險庫",
    privacyPolicy: "隱私權政策",
    privateMessageNotifications: "私人訊息通知",
    privateVault: "私人保險庫",
    privateVaultIsTiedToYour: "私人保險庫與你的帳號綁定，並受應用程式鎖定個人識別碼保護。",
    privateVaultLocked: "私人保險庫已鎖定。",
    productUpdates: "產品更新",
    profileAvatar: "個人檔案頭像",
    profileLinkCopied: "個人檔案連結已複製",
    profilePhoto: "個人檔案相片",
    profileQrCode: "個人檔案 QR Code",
    promotionalContentAndOfferings: "宣傳內容與優惠",
    promotions: "促銷",
    promptRemotePlaybackDevice: "提示遠端播放裝置",
    protanopiaRedWeak: "紅色弱視（Protanopia）",
    protectAndHideYourSelectedVideos: "保護並隱藏你選取的影片與播放清單",
    qrCodeProfile: "QR Code 個人檔案",
    queueFlaggedOrSpammyLiveChat: "將被標記或疑似垃圾的即時聊天訊息排入佇列，等待主持人核准後才顯示在直播中",
    quickHideFromAllFeeds: "從所有動態快速隱藏",
    quietHoursOn: "安靜時段：開啟",
    reactionManagement: "反應管理",
    ready: "就緒",
    realTimeActivityPulse1sInterval: "即時活動脈衝（1 秒間隔）",
    realTimeDeviceScreenSensors: "即時裝置與螢幕感測器",
    receiveNotifications: "接收通知",
    receiveNotificationsForNewFollowers: "要接收新追蹤者的通知嗎？",
    recommendPotentiallyInterestingContent: "推薦可能感興趣的內容",
    recommendationsForYou: "為你推薦",
    recommendedDownloads: "推薦下載",
    recommendedVideos: "推薦影片",
    recommendedWaysToCreate: "推薦創作方式",
    redGreenFilter: "紅／綠濾鏡",
    reduceDownloadQuality: "降低下載品質",
    reduceSmartDownloadsQuality: "降低智慧下載品質",
    reduceVideoQuality: "降低影片品質",
    refresh: "重新整理",
    regenerateRecoveryCodes: "重新產生復原碼",
    remappablePlayerShortcuts: "可重新對應播放器捷徑",
    rememberDanmuToggleStatus: "記住彈幕開關狀態",
    rememberPrefsForChannel: "記住此頻道的偏好",
    remindMeToTakeABreak: "提醒我休息",
    remindMeWhenItSTime: "到睡覺時間時提醒我",
    reminders: "提醒",
    remindersBedtimeMode: "提醒與就寢模式",
    remove: "移除",
    replies: "回覆與 @",
    report: "檢舉",
    reportCommunityAudioTrack: "檢舉社群音訊音軌",
    reportCommunitySubtitleTrack: "檢舉社群字幕音軌",
    reportThisCommunitySubtitle: "檢舉此社群字幕",
    reportThisCommunityTrack: "檢舉此社群音軌",
    requestBrowserNotificationPermission: "要求瀏覽器通知權限",
    requireAppPinForTimeContent: "時間／內容覆寫需要應用程式個人識別碼",
    reset: "重設",
    resolution: "解析度",
    restoreDefaultKeywords: "還原預設關鍵字",
    revoke: "撤銷",
    revokeOthers: "撤銷其他",
    rightBottomOfImage: "圖片右下角",
    role: "角色",
    sample: "範例",
    save: "儲存",
    saveQr: "儲存 QR",
    saved: "已儲存",
    saving: "儲存中…",
    schedule: "排程",
    scheduledDigest: "排程摘要",
    screen: "螢幕",
    screenshotAttached: "螢幕截圖已附加",
    screenshotMustBe5MbOr: "螢幕截圖必須為 5 MB 或更小。",
    screenshotQuickSharing: "螢幕截圖快速分享",
    scrollSpeed: "捲動速度",
    sdCard: "SD 卡",
    sdCardStorageUsed: "已使用的 SD 卡儲存空間",
    sdhTracksShouldIncludeSoundEffect: "聽障字幕音軌應包含音效標籤 [像這樣] 或發言者名稱（NAME:）。",
    searchContentUpdateReminder: "搜尋內容更新提醒",
    searchSettings: "搜尋設定",
    searchSettings_2: "搜尋設定…",
    seconds: "秒",
    secret: "密碼",
    securityAlertsWarnYouAboutUnrecognized: "安全性提醒會在勿擾模式啟用時，仍提醒你無法辨識的登入、密碼變更與雙重驗證變更。確定嗎？",
    securityCenter: "安全性中心",
    seeOriginal: "查看原文",
    seekDuration: "快轉時長",
    selectFilter: "選取篩選器",
    selectQualityForEveryVideo: "為每部影片選取畫質",
    selfServiceTools: "自助工具",
    sendDanmu: "傳送彈幕",
    sending: "傳送中…",
    sensorsWatch: "感測器與觀看",
    sent: "已傳送",
    series: "系列",
    seriesUpdateReminders: "系列更新提醒",
    serviceNotifications: "服務通知",
    session: "工作階段",
    set: "設定",
    setAppLockPinInSettings: "在設定中設定應用程式鎖定個人識別碼",
    setHowLongYouCanScroll: "設定你每天可捲動短片影片動態的時長",
    setPin: "設定個人識別碼",
    setUpTotp2fa: "設定一次性密碼雙重驗證",
    settings: "設定",
    settingsCategories: "設定類別",
    settingsCategoryNotFound: "找不到設定類別",
    sfxMasterVolume: "音效主音量",
    share: "分享",
    shortBookmarkDescriptionOptional: "簡短書籤說明（選填）…",
    shortSummaryOfYourFeedback: "你的意見回饋簡短摘要",
    shortTermProtection: "短期保護",
    shortsFeedLimit: "短片動態上限",
    showAQuickShareBarAfter: "在播放器中擷取影片畫面後，顯示快速分享列。",
    showHighlightedChatNoticesWhenViewers: "當觀眾達到庫羅金幣禮物或動畫貼圖里程碑時，顯示醒目聊天通知。",
    showSignLanguagePipOverlayWhen: "可用時顯示手語子母畫面浮層",
    signIn: "登入",
    signInRequired: "需要登入",
    signInToAccount: "登入帳號",
    signInToCustomizePerChannel: "登入以自訂每個頻道的通知提醒。",
    signInToImportSubscriptionsOr: "登入以匯入訂閱或播放清單。",
    signInToManage2faPasskeys: "登入以管理雙重驗證、通行密鑰與使用中的裝置工作階段。",
    signInToManageLinkedIdentities: "登入以管理已連結身分與子個人檔案。",
    signInToOpenPrivateVault: "登入以開啟私人保險庫。",
    signLanguage: "手語",
    signOut: "登出",
    signOutAccount: "登出帳號",
    signedInKurotubeAccountInGood: "已登入的庫羅影片帳號狀態良好",
    singleEpisode: "單集",
    singleColumnVideoAutoplay: "單欄影片自動播放",
    singleTapDanmuToLikeOr: "點按一下彈幕以按讚或檢舉",
    sleepReminder: "睡眠提醒",
    sleepTimer: "睡眠定時器",
    sleepTimerEndedPlaybackPaused: "睡眠定時器已結束 — 播放已暫停。",
    slow: "慢速",
    small: "小",
    smartDigestQuietHoursWebPush: "智慧摘要、安靜時段與 Web 推播",
    snooze10m: "延後 10 分鐘",
    social: "社交",
    someFeaturesMayNotDisplayOn: "由於影片屬性不同，部分功能可能不會顯示在螢幕上",
    source: "來源",
    speed: "速度",
    spoilerGuard: "防爆雷",
    startPlaybackWhenEnteringVideoDetails: "進入影片詳細資訊時開始播放",
    startTime: "開始時間",
    startTimeHhMm: "開始時間（HH:MM）",
    stretch: "拉伸",
    subject: "主旨",
    submit: "提交",
    submitEncounteredPlaybackIssuesWeLl: "提交遇到的播放問題，我們會盡快修復喵~",
    subscriptionReservationNotifications: "訂閱／預約通知",
    subscriptions: "訂閱",
    subscriptionsExportedAsOpml: "訂閱已匯出為訂閱清單",
    subtitleAiDubbing: "字幕與人工智能配音",
    subtitleFeedbackMode: "字幕意見回饋模式",
    subtitleRepositioning: "字幕重新定位",
    subtitleSettings: "字幕設定",
    subtitles: "字幕",
    subtitlesSdhAccessibilityTracks: "字幕、聽障字幕與無障礙音軌",
    suggestVideosIMightLikeTo: "建議我可能想在電視上觀看的影片。",
    supporterRanksLevelBadges: "支持者階級與等級徽章",
    surfaceColor: "表面顏色",
    switchBetweenHalfFullScreenPlayer: "透過陀螺儀切換半屏／全屏播放器",
    switchProfileVerifyIdentityOrManage: "切換個人檔案、驗證身分或管理帳號狀態",
    takoMascotAnimations: "塔科吉祥物動畫",
    tapDanmuToLikeCopyEtc: "點按彈幕以按讚、複製等。",
    tapHereToManageNotificationSettings: "點按此處以管理每個已訂閱頻道的通知設定",
    tappingHomeButtonWhileWatchingContinues: "觀看時點按首頁按鈕，會在其他應用程式上方以迷你播放器繼續播放",
    termsOfService: "服務條款",
    textSizeScaling: "文字大小縮放",
    thatNicknameIsAlreadyTaken: "該暱稱已被使用。",
    themeStudioAa451: "主題工作室（AA 4.5:1對比度保護）",
    timer: "計時器",
    today: "今天",
    todaySScreenWatchTime24: "今日螢幕與觀看時間（24 小時）",
    toggleCaptions: "切換字幕",
    toggleDanmaku: "切換彈幕",
    toggleDanmu: "切換彈幕",
    toggleFullscreen: "切換全螢幕",
    toggleMute: "切換靜音",
    toggleTheaterMode: "切換劇院模式",
    top: "頂部",
    topSafeZones: "頂部安全區域",
    topZones: "熱門專區",
    totalWatchTimeReal: "總觀看時間（真實）",
    totpCodeToDisable: "要停用的一次性密碼驗證碼",
    totpDisabled: "一次性密碼已停用。",
    totpEnabled: "一次性密碼已啟用！",
    touchTargetSize: "觸控目標大小",
    translationSubtitles: "翻譯與字幕",
    triggersKuroMascotBreakSuggestionsDuring: "在持續觀看期間觸發庫羅吉祥物休息建議",
    tritanopiaBlueWeak: "藍色弱視（Tritanopia）",
    turnOff: "關閉",
    turnOffAccountSecurityNotification: "要關閉帳號安全性通知嗎？",
    turnOffBedtimeModeNow: "立即關閉就寢模式",
    twoFingerDoubleTapToToggle: "雙指點按兩下以切換彈幕",
    uiSoundEffectsKawaiiSfx: "介面音效（可愛音效）",
    uidCopied: "UID 已複製",
    ultraHd: "超高畫質",
    unblock: "解除封鎖",
    unblockAll: "全部解除封鎖",
    unfollowedUserMessageAlerts: "未追蹤使用者訊息提醒",
    unlockWithPasskey: "使用通行密鑰解鎖",
    unset: "未設定",
    untitledPlaylist: "未命名播放清單",
    updatePassword: "更新密碼",
    updateReadyReloadToApply: "更新已就緒 — 重新載入以套用！",
    updateRemindersForFollowedCreators: "已追蹤創作者的更新提醒",
    updates: "更新",
    uploadAJpegPngOrWebp: "上傳 JPEG、PNG 或 WebP 相片（上限5 MB）。儲存前可裁切。",
    uploadOverWiFiOnly: "僅透過無線網絡上傳",
    uploadServiceNotification: "上傳服務通知",
    useJpegPngOrWebpScreenshot: "請使用 JPEG、PNG 或 WebP 螢幕截圖。",
    useSdCard: "使用 SD 卡",
    used: "已使用",
    usedForAgeRestrictedContentVerification: "用於年齡限制內容驗證。",
    valueAddedServiceNotifications: "加值服務通知",
    vaultQuickHideEnabled: "保險庫快速隱藏已啟用",
    vaultWillAutomaticallyRelockWhenYou: "離開此頁面或切換應用程式時，保險庫會自動重新鎖定。",
    verificationUnderReview: "驗證審核中",
    verified: "已驗證",
    verifiedCreatorAccount: "已驗證創作者帳號",
    verify: "驗證",
    verifyParentalAppLockPin: "驗證家長／應用程式鎖定個人識別碼",
    verifying: "驗證中…",
    vertical: "直式",
    videoAddedToPrivateVault: "影片已加入私人保險庫。",
    videoNotes: "影片筆記",
    videoQualityOnMobileNetworks: "行動網路上的影片品質",
    videoQualityOnWiFi: "無線網絡下的影片品質",
    videoRemovedFromVault: "影片已從保險庫移除。",
    videoShareCode: "影片分享碼",
    videoSourceDisplaySupportCheck: "影片來源與顯示支援檢查",
    videos: "部影片",
    videos_2: "影片",
    volumeNormalization: "音量正規化",
    warmLowFrequencyPunch: "溫暖的低頻衝擊",
    watch: "觀看",
    watchLater: "稍後觀看",
    watchOnTv: "在電視上觀看",
    watchOnTvAlerts: "在電視上觀看提醒",
    watchTimeStatistics: "觀看時間統計",
    watched: "已觀看",
    watchedThisWeek: "本週已觀看",
    watchedToday: "今日已觀看",
    watermarkLivePreview: "浮水印即時預覽",
    week: "週",
    weeklyTotal: "每週總計",
    whenAutoplayIsEnabledASuggested: "啟用自動播放時，系統會自動播放建議影片。",
    whenEnabledNoPushNotificationsWill: "啟用後，在勿擾時段內不會收到推播通知",
    whenEnabledSuspectedHarassmentAndInappropriate: "啟用後，疑似騷擾與不當對話將自動封鎖",
    whenEnabledWatermarksWillBeAdded: "啟用後，浮水印將新增到動態與留言中發布的圖片",
    whenEnabledYouWillReceivePush: "啟用後，使用應用程式期間你將收到推播通知",
    whetherToReceiveNotificationsForLikes: "是否接收讚與類似操作的通知",
    whoCanPostComments: "誰可以發表留言",
    whoCanPostDanmu: "誰可以發表彈幕",
    whoCanSendPrivateMessages: "誰可以傳送私人訊息",
    wiFiOnly: "僅無線網絡",
    writeAShortBioOrAnime: "撰寫簡短簡介或動畫名言…",
    yes: "是",
    youAppearOfflineChangesAreSaved: "你似乎已離線。變更已儲存在本機，並會在重新連線時排入同步。",
    youAreOnTheLatestVersion: "您使用的是最新版本（v1.1.8+Stable.202611292200）。",
    youHaveNotSubscribedToAny: "你尚未訂閱任何頻道。",
    youWillReceiveNotificationsForComments: "你將收到這些人的留言、彈幕等通知",
    yourChannel: "你的頻道",
    yourScheduledDailyDigestIsReady: "你的排程每日摘要已在通知中就緒。",
    zoom: "縮放",
    zoomToFillScreen: "放大以填滿螢幕",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "已確認操作！",
    audioEchoWarning: "音訊回音警告",
    closeContributionModal: "關閉投稿視窗",
    closeFeedDialog: "關閉動態對話框",
    closeModal: "關閉視窗",
    closeOpmlImportModal: "關閉訂閱清單匯入視窗",
    closeShareDialog: "關閉分享對話框",
    confirmKurotubeAction: "確認庫羅影片操作",
    deleteDocument: "刪除文件",
    deleteEmail: "刪除電子郵件",
    deleteVocabulary: "刪除單字",
    deviceStorageQuotaIsFullDelete: "裝置儲存空間配額已滿。請刪除本機影片或舊下載項目後再試一次。",
    dialog: "對話框",
    documentDeleted: "文件已刪除",
    emailDeleted: "電子郵件已刪除",
    externalLinkWarning: "外部連結警告",
    failedToRemoveVideo: "無法移除影片。",
    highlightVoteRemoved: "亮點投票已移除。",
    noteDeleted: "筆記已刪除",
    openDemoModal: "開啟示範視窗",
    overlaysModalDrawerToastSystem: "覆蓋層、視窗、抽屜與提示系統：",
    passkeyRegistrationWasCancelledOrFailed: "通行金鑰註冊已取消或失敗。",
    removeFromPlaylist: "從播放清單移除",
    removedFromSaved: "已從已儲存項目移除",
    signInToCancelATime: "登入以取消時間膠囊。",
    signInToDeleteClips: "登入以刪除剪輯。",
    signInToDeleteComments: "登入以刪除留言。",
    signInToRemoveYourVote: "登入以移除你的投票。",
    takoAlwaysMakesSureDialogsLook: "塔科總是確保對話框在手機和平板上看起來乾淨俐落！",
    takoNoticedAnUnexpectedIssueLoading: "塔科注意到載入此檢視時發生未預期的問題。請使用下方操作來復原。",
    thisIsAKurotubeModalDialog: "這是一個庫羅影片 modal 對話框，具有流暢的60幀/秒彈簧動畫、捲動鎖定和一致的按鈕版面。",
    videoRemovedFromPlaylist: "影片已從播放清單移除。",
    vocabularyDeleted: "單字已刪除。",
    warningQualityLoweredDueToNetwork: "警告：因網路原因已降低畫質！",
    youDoNotHavePermissionTo: "你沒有權限取消此時間膠囊。",
    youDoNotHavePermissionTo_2: "你沒有權限刪除此留言。",
  },
  notifications: {
    simulate: "+ 模擬",
    allNotificationsCleared: "所有通知已清除",
    allNotificationsMarkedAsRead: "所有通知已標示為已讀",
    allWatchActivityAndCreatorUpdates: "所有觀看活動和創作者更新都會顯示在這裡。",
    browserNotificationPermissionIsDeniedEnable: "瀏覽器通知權限已被拒絕。請在瀏覽器網站設定中啟用。",
    building: "建立中…",
    bundleIntoDigest: "合併為摘要",
    clearAll: "全部清除",
    clearNotifications: "清除通知",
    clearSearch: "清除搜尋",
    digestIsCurrentlyPausedOrSnoozed: "摘要目前已暫停或已延後。",
    digestSnoozedFor2Hours: "摘要已延後 2 小時。",
    hideThisNotification: "隱藏此通知",
    items: "個項目",
    justNow: "剛剛",
    loadingMoreNotifications: "正在載入更多通知…",
    localNotificationPermissionIsAvailableBut: "本機通知權限可用，但此本機執行環境未設定 VAPID / FCM 背景推播——關閉應用程式時的遠端背景推播需要伺服器部署。",
    markAllAsRead: "全部標示為已讀",
    markAsUnread: "標示為未讀",
    moveToDigest: "移至摘要",
    muteChannel: "靜音頻道",
    newText: "新",
    newEpisodes: "個新集數",
    newNotificationReceived: "收到新通知！",
    newVideos: "部新影片",
    noMatchingResults: "沒有相符結果",
    noUnreadNotifications: "沒有未讀通知",
    notificationHidden: "通知已隱藏",
    notificationOptions: "通知選項",
    notificationRemoved: "通知已移除",
    notificationSettings: "通知設定",
    notificationsCleared: "通知已清除",
    openFull: "開啟完整內容 →",
    optionsMenu: "選項選單",
    priority: "優先",
    priority_2: "優先：",
    quietHoursActive: "勿擾時段啟用中",
    quietHoursFormatMustBeHh: "勿擾時段格式必須為 HH:mm（00:00 - 23:59）。",
    readAll: "全部讀取",
    removeChannelPriority: "移除頻道優先",
    removePriority: "移除優先",
    searchNotifications: "搜尋通知",
    searchNotifications_2: "搜尋通知…",
    signInToSaveChannelRules: "登入以儲存頻道規則。",
    signInToYourAccountTo: "登入你的帳號以儲存通知偏好設定。",
    simulateIncomingNotification: "模擬傳入通知",
    smartDigest: "智慧摘要",
    snooze2h: "延後 2 小時",
    tapToCollapse: "點按以收合",
    thisBrowserAndroidWebviewDoesNot: "此瀏覽器／安卓網頁檢視不支援網頁通知應用程式介面。提醒仍會傳送到您的應用程式內通知。",
    unread: "未讀",
    viewAllNotifications: "查看所有通知",
    watchNow: "立即觀看",
    webPushIsReadyToReceive: "網頁推播已就緒，獲准後即可接收通知。",
  },
  states: {
    aBExperimentNotFound: "找不到 A/B 實驗。",
    aBVariantNotFound: "找不到 A/B 變體。",
    clipNotFoundOrHiddenBy: "找不到剪輯，或已因審核而隱藏。",
    commentOrPhotoCannotBeEmpty: "留言或相片不可為空。",
    componentFailedToLoad: "元件載入失敗",
    danmakuTextCannotBeEmpty: "彈幕文字不可為空。",
    deviceIsStillOfflineCheckWi: "裝置仍然離線。請檢查無線網絡或飛航模式。",
    duetRecordingFileIsEmptyOr: "合唱錄製檔案為空或尚未錄製。",
    emptyFile0BytesPleaseChoose: "空檔案（0 位元組）。請選擇有效的影片檔案。",
    failedToChangeRole: "無法變更角色",
    failedToCopyJson: "無法複製 JSON",
    failedToDownloadFeed: "無法下載動態。",
    failedToExportData: "無法匯出資料：",
    failedToJoinVoiceChat: "無法加入語音聊天。",
    failedToLoadBundledDemoVideo: "無法載入內附示範影片素材",
    failedToLoadImageForCompression: "無法載入影像以進行壓縮",
    failedToLoadVideoSegment: "無法載入影片片段！",
    failedToLoadXmlFeed: "無法載入 XML 動態。",
    failedToOpenMicrophone: "無法開啟麥克風。",
    failedToPublishReactionDuet: "無法發布反應合唱。",
    failedToReadOpmlFile: "無法讀取訂閱清單檔案。",
    failedToRecordCardReview: "無法記錄卡片複習。",
    failedToRunOpmlImport: "無法執行訂閱清單匯入。",
    failedToSubmitContribution: "無法提交投稿。",
    failedToSubmitHighlightVote: "無法提交亮點投票。",
    failedToSubmitReportPleaseSign: "無法提交檢舉。請先登入。",
    failedToSubmitSuggestion: "無法提交建議。",
    failedToUpdatePlaylist: "無法更新播放清單",
    failedToVote: "無法投票。",
    inboxEmpty: "收件匣為空",
    inputWithError: "有錯誤的輸入",
    interactiveEventNotFoundForThis: "找不到此影片的互動活動。",
    kurotubeIsEngineeredWith60fpsPerformance: "庫羅影片以 60幀/秒效能、錯誤邊界隔離、多語言支援，以及跨手機、平板、桌機和超寬螢幕的響應式版面打造。",
    loadingOembed: "正在載入 oEmbed…",
    loadingPlaylists: "正在載入播放清單…",
    loadingTopicPosts: "正在載入主題貼文…",
    loadingXmlFeed: "正在載入 XML 動態…",
    loadingYourStudyDeck: "正在載入你的學習牌組…",
    loading: "載入中…",
    noCommunityMarkerSuggestionsForThis: "此影片尚無社群標記建議。",
    noMomentClipsForThisEpisode: "此集尚無時刻剪輯",
    noNotesOrBookmarksYet: "尚無筆記或書籤",
    noPasskeysRegisteredOnThisAccount: "此帳號尚未註冊任何通行金鑰。",
    noPublicItemsAvailableForThis: "此動態尚無可用的公開項目。",
    noSavedPlaylistsYetCreateYour: "尚無已儲存的播放清單。請在下方建立你的第一個播放清單。",
    noSavedVocabularyYet: "尚無已儲存單字",
    noVideosFromFollowedChannelsYet: "尚無來自追蹤頻道的影片",
    noVideosInDatabaseYet: "資料庫中尚無影片",
    noteContentOrBookmarkLabelCannot: "筆記內容或書籤標籤不可為空。",
    offlineModeNoInternetConnectionShowing: "離線模式——沒有網際網路連線。正在顯示已儲存的本機資料。",
    originalSourceVideoNotFound: "找不到原始來源影片。",
    playlistNameCannotBeEmpty: "播放清單名稱不可為空。",
    playlistNotFound: "找不到播放清單。",
    schemaValidationFailed: "結構描述驗證失敗",
    sourceVideoNotFound: "找不到來源影片。",
    studyCardNotFound: "找不到學習卡片。",
    suggestionNotFound: "找不到建議。",
    thisPlaylistHasNoVideosYet: "此播放清單尚無影片。",
    timeCapsuleCommentCannotBeEmpty: "時間膠囊留言不可為空。",
    timeCapsuleNotFound: "找不到時間膠囊。",
    uploadingContribution: "正在上傳投稿…",
    useVideoOptionsToDownloadOffline: "使用影片選項以下載離線內容。",
    userSessionNotFound: "找不到使用者工作階段。",
    vocabularyEntryNotFound: "找不到單字條目。",
    wordOrPhraseCannotBeEmpty: "單字或片語不可為空。",
  },
  player: {
    follow: "+ 追蹤",
    msg_1DayAgo: "1 天前",
    about: "關於",
    active: "啟用中",
    adaptsToVideoSourceResolutionScreen: "適應影片來源解析度與螢幕",
    advanceLyrics025Seconds: "將歌詞提前 0.25 秒",
    audioDubbingTrack: "配音音軌",
    audioModeActive: "音訊模式啟用中",
    audioTrackChanged: "音軌已變更。",
    authenticationRequired: "需要驗證。",
    backToHome: "回到首頁",
    backToMenu: "回到選單",
    backgroundPlay: "背景播放",
    backgroundPlayDisabled: "背景播放已停用",
    backgroundPlayEnabled: "背景播放已啟用",
    beTheFirstToComment: "成為第一個留言的人！",
    beTheFirstToSuggest: "成為第一個建議的人",
    bedtimeModeActiveAutoplayPaused: "就寢模式啟用中——自動播放已暫停。",
    best560SecondHighlightMomentsStraight: "直接來自原生播放器的最佳 5–60 秒亮點時刻",
    bookmarkSaved: "書籤已儲存！",
    brightness: "亮度",
    browserWirelessDisplayPickerAvailable: "瀏覽器無線顯示選取器可用。",
    bufferingVideo: "正在緩衝影片",
    by: "作者",
    canvasStreamIsNotSupportedOn: "此裝置不支援畫布串流。",
    captionFileIsInvalidAndCould: "字幕檔案無效，無法完整解析。",
    cardTitleEGCharacterName: "卡片標題（例如角色名稱、原聲音樂標題…）",
    castTargetPromptCompleted: "投放目標提示已完成。",
    cellularNetworkDetectedChoosePlaybackQuality: "偵測到行動網路——請選擇播放畫質。",
    character: "角色",
    checkingAudioDubbingTracks: "正在檢查配音音軌…",
    clearScreen: "清除螢幕",
    clearSearch: "清除搜尋",
    clearXRaySearch: "清除 X光搜尋",
    clipContainsSpoilers: "剪輯包含劇透",
    clipDeleted: "剪輯已刪除。",
    clipLinkCopiedToClipboard: "剪輯連結已複製到剪貼簿！",
    clip: "剪輯：",
    clippedBy: "剪輯者",
    closeCard: "關閉卡片",
    closeComments: "關閉留言",
    closeDescription: "關閉說明",
    closeDetails: "關閉詳細資訊",
    closeEndScreen: "關閉片尾畫面",
    closeFeedback: "關閉意見回饋",
    closeLyricsPanel: "關閉歌詞面板",
    closeMenu: "關閉選單",
    closeMiniplayer: "關閉迷你播放器",
    closeSignLanguageWindow: "關閉手語視窗",
    closeXRay: "關閉 X光",
    commentDeleted: "留言已刪除",
    commentPosted: "留言已發布！",
    commentReported: "留言已檢舉",
    communityClips: "社群剪輯",
    communityTrackContributors: "社群音軌貢獻者",
    containsSpoiler: "包含劇透",
    containsSpoilers: "包含劇透",
    contributionsHub: "投稿中心 →",
    copyFailed: "複製失敗",
    createShortNow: "立即建立短片",
    creatorAuthenticationRequired: "需要創作者驗證。",
    creatorsCanUploadLrcEnhancedLrc: "創作者可透過工作室音軌管理員上傳.LRC、增強版 LRC（<mm:ss.xx>）或.VTT 檔案。",
    dailyShortsLimitReached: "已達每日短片上限",
    danmakuIsDisabledByTheCreator: "彈幕已被創作者停用。",
    danmuColor: "彈幕顏色：",
    danmuCopied: "彈幕已複製",
    danmuDisabled: "彈幕已停用",
    danmuLiked: "已喜歡彈幕",
    danmuPosted: "彈幕已發布！",
    danmuReported: "彈幕已檢舉",
    danmuSent: "彈幕已傳送！",
    danmuUnliked: "已取消喜歡彈幕",
    defaultView: "預設檢視",
    delayLyrics025Seconds: "將歌詞延後 0.25 秒",
    describeTypoTranslationFixOrTiming: "描述錯字、翻譯修正或時間偏移…",
    describeYourFeedbackOrIssue: "描述你的意見回饋或問題…",
    dislike: "不喜歡",
    dismissReminder: "關閉提醒",
    donTRecommendThisChannel: "不要推薦此頻道",
    downloadBlockedWiFiOnlyDownload: "下載已封鎖：行動網路下「僅透過無線網絡下載」政策已啟用。",
    editedApprovedByOwner: "已由擁有者編輯並核准。",
    embedUnavailable: "無法嵌入",
    embeddingIsNotAllowedForThis: "此影片不允許嵌入。",
    endS: "結束（秒）",
    endSeconds: "結束（秒）",
    endScreenRecommendations: "片尾畫面推薦",
    endTimeMustBeGreaterThan: "結束時間必須大於開始時間。",
    enterParentalPin: "輸入家長個人識別碼",
    errorLoadingMedia: "載入媒體時發生錯誤。",
    exitFullscreen: "離開全螢幕",
    exitFullscreenKaraokeView: "離開全螢幕卡拉確定檢視",
    expandPlayer: "展開播放器",
    factDescriptionOrContextForThis: "此時間戳記的事實說明或背景…",
    failedSendingFeedback: "傳送意見回饋失敗",
    failedToCancelTimeCapsule: "無法取消時間膠囊。",
    failedToCaptureVideoFrame: "無法擷取影片畫面。",
    failedToCreateScreenshotImageFile: "無法建立螢幕擷取圖影像檔案。",
    failedToDeleteClip: "無法刪除剪輯。",
    failedToLoadEmbedPlayer: "無法載入嵌入播放器。",
    failedToLoadLyricsFile: "無法載入歌詞檔案。",
    failedToLoadLyricsTrack: "無法載入歌詞音軌。",
    failedToLoadShortVideo: "無法載入短片影片",
    failedToPostComment: "無法發布留言",
    failedToRecordVideoLoop: "無法錄製影片循環。",
    failedToRestartInteractiveStoryPath: "無法重新開始互動故事路徑。",
    failedToSaveNote: "無法儲存筆記。",
    failedToSaveOffline: "無法儲存離線內容",
    failedToScheduleTimeCapsule: "無法排程時間膠囊。",
    failedToSendXRaySuggestion: "無法傳送 X光建議。",
    failedToUpdateTimeCapsule: "無法更新時間膠囊。",
    featuredClip: "精選剪輯",
    follow_2: "追蹤",
    followYourFavoriteCreatorsSoTheir: "追蹤你最喜歡的創作者，讓他們的短影片出現在此分頁。",
    followers: "追蹤者",
    following: "追蹤中",
    frameSavedToDevice: "畫面已儲存到裝置。",
    fullscreen: "全螢幕",
    fullscreenKaraokeMode: "全螢幕卡拉確定模式",
    fullscreenKaraokeMode_2: "全螢幕卡拉確定模式",
    hiddenFromRecommendations: "已從推薦中隱藏",
    highlights: "亮點",
    highlightsReelFinishedPlaying: "亮點精選已播放完畢。",
    includeActiveSubtitleOverlay: "包含目前字幕覆蓋層",
    instrumentalMode: "伴奏模式",
    instrumentalUnavailable: "無伴奏可用",
    invalidCaptionFile: "無效的字幕檔案：",
    invalidVideoId: "無效的影片識別碼。",
    invalidXRayCardCategory: "無效的 X光卡片類別。",
    invalidXRayCardImageUrl: "無效的 X光卡片圖片網址。",
    jumpTo: "跳至",
    kurotubeClip: "庫羅影片剪輯",
    likeClip: "喜歡剪輯",
    likeShort: "喜歡短片",
    linkCopiedToClipboard: "連結已複製到剪貼簿",
    linkMustBeAValidHttp: "連結必須是有效的 http(s) 網址或內部路由（/watch/...）。",
    loadingAndParsingLyrics: "正在載入並解析歌詞…",
    loadingKurotubeEmbedPlayer: "正在載入庫羅影片嵌入播放器…",
    loadingKurotubeShorts916: "正在載入庫羅影片短片 9:16…",
    loadingSubtitleLanguages: "正在載入字幕語言…",
    loadingVideo: "正在載入影片…",
    locationSetting: "地點 / 場景",
    lockScreen: "鎖定螢幕",
    lockedTapLock: "已鎖定 • 點按鎖定",
    loopMax5s: "循環（最長 5 秒）",
    loopDuration: "循環長度",
    loopThisLine: "循環此行：",
    lyrics: "歌詞",
    lyricsFileContentIsEmptyOr: "歌詞檔案內容為空或無法讀取。",
    lyricsFormatWarnings: "歌詞格式警告",
    manageTimeSettings: "管理時間設定",
    markDanmuAsSpoiler: "將彈幕標示為劇透",
    markdownNoteSaved: "標記語言筆記已儲存！",
    markedAsNotInterested: "已標示為沒興趣",
    mediarecorderRecordingIsNotSupportedOn: "此瀏覽器不支援 MediaRecorder 錄製。",
    minimizeToMiniplayer: "最小化為迷你播放器",
    musicOst: "音樂 / 原聲音樂",
    newText: "新",
    nextEpisode: "下一集",
    noCastDevicesFoundOnCurrent: "目前網路上找不到投放裝置。",
    noClipsPublishedYet: "尚無已發布的剪輯",
    noInstrumentalAudioTrackProvidedBy: "創作者未提供伴奏音軌。",
    noLiveShortsRightNow: "目前沒有直播短片",
    noLyricsTrackYet: "尚無歌詞音軌",
    noMessagesInTheWaitingRoom: "等候室尚無訊息。向創作者和其他觀眾打聲招呼吧！",
    noNativeCastReceiverAvailableIn: "此網頁檢視中沒有可用的原生投放接收器。",
    noShortsFromFollowedChannelsYet: "尚無來自追蹤頻道的短片",
    noSyncedLyricsHaveBeenAdded: "此影片尚無已新增的同步歌詞。",
    noValidTimestampedLyricLinesFound: "此音軌中找不到有效的含時間戳記歌詞行。",
    noXRayCardsMatchYour: "沒有符合你篩選條件的 X光卡片。",
    notInterested: "沒興趣",
    noteTheCreatorHasNotUploaded: "注意：創作者尚未為此影片上傳專屬伴奏音軌。",
    nowShowing: "現正播放",
    onlyTheVideoOwnerCanEdit: "只有影片擁有者可以編輯官方 X光卡片。",
    onlyTheVideoOwnerCanModerate: "只有影片擁有者可以審核 X光卡片建議。",
    openAnyVideoAndPressThe: "開啟任何影片，並按下播放器中的剪輯按鈕，即可修剪 5–60 秒的片段。",
    openSourceVideo: "開啟來源影片",
    original: "原始",
    originalAudio: "原始音訊",
    originalAudio_2: "原始音訊",
    originalBy: "原作者 ",
    originalVideo: "原始影片",
    originalVideoResolutionStream: "原始影片解析度串流",
    ownerDisabledCapturesForThisVideo: "擁有者已停用此影片的擷取功能。",
    pauseVideo: "暫停影片",
    pictureInPictureIsDisabledIn: "子母畫面已在播放設定中停用。",
    pictureInPictureUnavailable: "無法使用子母畫面",
    playClipSegment: "播放剪輯片段",
    playShort: "播放短片",
    playVideo: "播放影片",
    playbackEnded: "播放已結束。",
    playbackFeedbackSubmitted: "播放意見回饋已提交！",
    playbackPosition: "播放位置",
    playerSettings: "播放器設定",
    playingVideo: "正在播放影片。",
    position: "位置",
    premiereLive: "首播直播",
    premiereWaitingRoom: "首播等候室",
    preparingMedia: "正在準備媒體…",
    quickShare: "快速分享",
    readyToScanForRemotePlayback: "已就緒，可掃描遠端播放 / 外部顯示器。",
    recordedLoopOutputIsEmptyEnsure: "錄製的循環輸出為空。請確保影片正在播放且支援跨來源資源共用。",
    reference: "參考",
    rejectedByVideoOwner: "已被影片擁有者拒絕。",
    releaseToMinimize: "放開以最小化",
    resetLyricsOffset: "重設歌詞偏移",
    resizeSignLanguageWindow: "調整手語視窗大小",
    restart: "重新開始",
    retakeFrame: "重新擷取畫面",
    revealClip: "顯示剪輯",
    revealVideo: "顯示影片",
    sceneXRay: "場景 X光",
    scheduledPremiere: "排程首播：",
    screenLockedTapLockToUnlock: "螢幕已鎖定。點按鎖定以解鎖。",
    screenshotFrame: "擷取畫面",
    screenshotQuickSharingIsActive: "螢幕擷取圖快速分享已啟用",
    searchCharactersVoiceActorsMusicOr: "搜尋角色、聲優、音樂或冷知識…",
    searchClipTitleSourceVideoOr: "搜尋剪輯標題、來源影片或創作者…",
    searchClips: "搜尋剪輯",
    searchShorts: "搜尋短片",
    searchTitleCreatorOrTag: "搜尋標題、創作者或 #標籤…",
    segments: "片段",
    selectAudioTrack: "選擇音軌",
    selectLyricsTrack: "選擇歌詞音軌",
    selectSubtitles: "選擇字幕",
    send: "傳送",
    sendComment: "傳送留言",
    sendFeedback: "傳送意見回饋",
    sendShortsFeedback: "傳送短片意見回饋",
    sent: "已傳送！",
    settingsMenu: "設定選單",
    shareClip: "分享剪輯",
    shortDescription: "簡短說明",
    shortNotFound: "找不到短片",
    shortSubtitleOptionalEGCv: "簡短副標題（選填，例如 CV：神谷浩史）",
    shortXRayCardDescriptionIs: "簡短 X光卡片說明為必填。",
    shortsOptions: "短片選項",
    shortsVideoOptions: "短片影片選項",
    showAllShorts: "顯示所有短片",
    showScreenUi: "顯示螢幕用戶介面",
    showShort: "顯示短片",
    showUi: "顯示用戶介面",
    sign: "手語",
    signInToBlock: "登入以封鎖",
    signInToFollow: "登入以追蹤",
    signInToLikeClips: "登入以喜歡剪輯。",
    signInToReact: "登入以回應",
    signInToReport: "登入以檢舉",
    signInToSaveStoryChoices: "登入以儲存故事選擇。",
    signInToSendPremiereChat: "登入以傳送首播聊天。",
    signInWithAnActiveAccount: "登入有效的帳號以管理 X光卡片。",
    signInWithAnActiveAccount_2: "登入有效的帳號以提交 X光卡片建議。",
    signLanguageInterpreter: "手語翻譯員",
    signLanguageWindowUseArrowKeys: "手語視窗（使用方向鍵移動）",
    skip: "跳過",
    sleepModeActiveAutoPlayPaused: "睡眠模式啟用中——自動播放已暫停。",
    sleepTimerFinishedPlaybackPaused: "睡眠計時器已結束，播放已暫停。",
    spoilerGuardActiveTapToReveal: "劇透防護啟用中——點按影片以顯示",
    spoilerGuardIsHidingThisShort: "劇透防護正在隱藏此短片，以保護您的觀看體驗。",
    spoilerHeavyVideo: "重劇透影片",
    startS: "開始（秒）",
    startAndEndTimesMustBe: "開始和結束時間必須是非負數。",
    stopLoop: "停止循環",
    style: "樣式：",
    subOff: "字幕關閉",
    submitToModerationQueue: "提交至審核佇列",
    submittingSuggestion: "正在提交建議…",
    subtitleFeedback: "字幕意見回饋",
    subtitleFeedbackSent: "字幕意見回饋已傳送！",
    subtitlesChanged: "字幕已變更。",
    subtitlesOff: "字幕已關閉",
    suggestCard: "建議卡片",
    suggestXRayCardToCreator: "向創作者建議 X光卡片",
    switchToVideo: "切換至影片",
    switchedBackToOriginalVocals: "已切回原始人聲",
    switchedToOriginalAudioText: "已切換至原始音訊與文字",
    syncAdjustment: "同步調整",
    syncedLyricsKaraoke: "同步歌詞與卡拉確定",
    syncedLyricsKaraokeMode: "同步歌詞與卡拉確定模式",
    tapPlayToStartPlayback: "點按播放以開始播放",
    tapToReveal: "點按以顯示",
    tapToRevealClip: "點按以顯示剪輯",
    tapToRevealThisXRay: "點按以顯示此 X光資訊",
    theVideoOwnerDisabledFrameLoop: "影片擁有者已停用此影片的畫面與循環擷取功能。",
    theaterMode: "劇院模式",
    thisSdhSubtitleTrackHasA: "此聽障字幕字幕音軌的時間戳記格式已損毀或無效。",
    thisVideoDoesNotHaveAny: "此影片尚無任何字幕語言音軌。",
    thisVideoIsMarkedAsSpoiler: "此影片已被創作者標示為重劇透。",
    thisVideoOnlyProvidesOriginalAudio: "此影片僅提供原始音訊，沒有額外的配音音軌。",
    thisWebviewDoesNotExposeNative: "此網頁檢視未公開原生遠端播放應用程式介面。請複製下方連結，在電視或外部播放器上開啟。",
    timeCapsuleCancelled: "時間膠囊已取消。",
    timeCapsuleScheduled: "時間膠囊已排程！",
    timeCapsuleUpdated: "時間膠囊已更新。",
    toChat: "前往聊天",
    toggleSignLanguagePip: "切換手語子母畫面",
    toggleSubtitles: "切換字幕",
    translation: "翻譯",
    trending: "熱門",
    tryAgain: "再試一次",
    unavailable: "無法使用",
    unlockScreen: "解鎖螢幕",
    unlockViaLevelOrCoinShop: "透過等級或金幣商店解鎖",
    unlockWithPin: "使用個人識別碼解鎖",
    unmute: "取消靜音",
    upNext: "接下來播放",
    uploaded: "已上傳",
    verifiedCreator: "已驗證創作者",
    verifyPinExtend: "驗證個人識別碼並延長",
    videoEnded: "影片已結束",
    videoFailedToLoadCheckConnection: "影片載入失敗。請檢查連線或重新載入。",
    videoFramePreview: "影片畫面預覽",
    videoIsNotReadyToCapture: "影片尚未就緒，無法擷取。",
    videoLoopSaved: "影片循環已儲存。",
    videoMiniplayer: "影片迷你播放器",
    videoPaused: "影片已暫停",
    videoPaused_2: "影片已暫停。",
    videoPlaying: "影片播放中",
    videoQuality: "影片畫質",
    videoSceneXRay: "影片場景 X光",
    videoSourceDoesNotAllowCanvas: "影片來源不允許畫布錄製（跨來源資源共用）。",
    videoSourceIsRestrictedByCors: "影片來源受跨來源資源共用限制，因此無法匯出畫面。",
    viewOriginal: "查看原始內容",
    viewReset: "檢視已重設",
    vocalsOffInstrumental: "人聲：關閉（伴奏）",
    voiceActor: "聲優",
    volume: "音量",
    waitingRoomActive: "等候室啟用中",
    watchFull: "觀看完整內容",
    watchLater: "稍後觀看",
    watchOnKurotube: "在庫羅影片上觀看",
    watchPartyRoom: "觀看派對房間",
    watching: "觀看中",
    webpCompact: "WebP（精簡）",
    willPauseAtEndOfEpisode: "將在集數結束時暫停",
    writeAComment: "撰寫留言…",
    writeALiveChatMessage: "撰寫即時聊天訊息…",
    xRayCardSuggestionNotFound: "找不到 X光卡片建議。",
    xRayCardSuggestionSentTo: "X光卡片建議已傳送至創作者審核佇列。",
    xRayCardTitleIsRequired: "X光卡片標題為必填。",
    xRayCardTitleMustBe: "X光卡片標題必須在 80 字元以內。",
    xRayVideoInfo: "X光影片資訊",
  },
  downloads: {
    allOfflineVideosRemoved: "所有離線影片已移除",
    allOfflineVideosWereRemovedDownload: "所有離線影片已移除。下載你喜歡的影片，即可在沒有行動數據時觀看。",
    deleteAllDownloadedVideos: "要刪除所有已下載的影片嗎？",
    downloadPausedBecauseDownloadOverWi: "下載已暫停：行動網路下已啟用「僅透過無線網絡下載」。",
    downloaded: "已下載",
    downloads: "下載",
    fileSize: "檔案大小",
    formatCodec: "格式與編解碼器",
    free: "免費",
    internalAppStorage: "應用程式內部儲存空間",
    loadingMoreDownloadedVideos: "正在載入更多已下載的影片…",
    manage: "管理",
    noDownloadedVideosYet: "尚無已下載的影片",
    noOfflineVideosToPlay: "沒有可播放的離線影片",
    offlineDemoDownloadsRestored: "離線示範下載已還原",
    offlineFileDetails: "離線檔案詳細資訊",
    offlineVideoOptions: "離線影片選項",
    playAll: "全部播放",
    playOfflineVideo: "播放離線影片",
    playingOffline: "離線播放中",
    removeFromOfflineStorage: "從離線儲存空間移除",
    restoreOfflineDemoCollection: "還原離線示範合集",
    smartRecommendedDownloads: "智慧推薦下載",
    storage: "儲存空間",
    targetQuality: "目標畫質",
    title: "標題",
    videosBelowCanBePlayedAnytime: "下方影片可隨時播放，無需網際網路連線或行動數據。",
    wiFiOnlyOn: "僅無線網絡已開啟",
    yesDeleteAll: "是，全部刪除",
  },
  community: {
    attachment: "[附件]",
    add: "+ 新增",
    addWatchlist: "+ 新增待看清單",
    msg_1Hour: "+1 小時",
    msg_30Coins: "+30 金幣",
    msg_1TapFill: "一鍵填入",
    msg_100Completed: "已完成 100%",
    msg_15Seconds: "15 秒",
    msg_2DaysAgo: "2 天前",
    msg_25VotingOptions: "2–5 個投票選項",
    msg_30Seconds: "30 秒",
    msg_5DaysAgo: "5 天前",
    msg_5Seconds: "5 秒",
    msg_60Seconds: "60 秒",
    accept: "接受",
    acceptRequest: "接受請求",
    accountIsRestricted: "帳號已受限制。",
    activeTitles: "啟用中的稱號",
    addAShortNoteOptional: "新增簡短備註（選填）…",
    addChannels: "新增頻道",
    addPoll: "新增投票",
    addToCategory: "新增至類別",
    addToPlaylist: "新增至播放清單",
    addYourQuoteComment: "新增你的引用留言…",
    addedToWatchLater: "已新增至稍後觀看",
    airing: "播出中",
    airingNow: "現正播出",
    allHours: "全部時段",
    allSubscriptions: "所有訂閱",
    allowFollowersToParticipateBySending: "允許追蹤者透過傳送貼文和回覆來參與",
    allowFollowersToSubmitPostsIn: "允許追蹤者在你的貼文分頁中提交貼文",
    analytics: "數據分析",
    animatedGifBannerUploaded: "動畫 GIF 橫幅已上傳！",
    animationAndSeriesCollectionsCuratedBy: "由創作者精選的動畫與系列合集。",
    animeSeries: "動畫 / 系列",
    animeFanClubsCuratedTopicsChat: "動畫粉絲俱樂部、精選主題、聊天室與觀看派對活動。",
    appearanceIdentityStudioLinks: "外觀、身分與工作室連結",
    approved50Exp: "已核准（+50 經驗值）",
    archiveChat: "封存聊天",
    attachImage: "附加圖片",
    attachKurotubeVideo: "附加庫羅影片",
    attachPhoto: "附加相片",
    attachVideo: "附加影片",
    attachedVideo: "已附加的影片",
    attachment_2: "附件",
    audioDubbing: "配音",
    autoPublish: "自動發布",
    autoPublishSchedule: "自動發布排程",
    automaticallySyncedForEveryVideoAnd: "您觀看的每部影片和短片都會自動同步。",
    avatarUpdated: "頭像已更新！",
    backToCircleDirectory: "回到圈子目錄",
    backToMessagesList: "回到訊息列表",
    backToProfileMenu: "回到個人檔案選單",
    backToSeriesHub: "回到系列中心",
    backToToday: "回到今天",
    banFromCircle: "從圈子中封鎖",
    bannedMembers: "被封鎖的成員",
    bannerSafeArea: "橫幅安全區域",
    beFriendlyRespectFellowMembersNo: "友善對待並尊重其他成員\n沒有標示的劇透一律禁止",
    beFriendlyAndRespectFellowMembers: "友善對待並尊重其他成員。",
    blockUser: "封鎖使用者",
    bookmarkFavoriteTimestamp: "將喜愛的時間戳記加入書籤",
    bookmarkMomentStartSec: "書籤時刻開始（秒）",
    braveSoulGoForgeThoseTrending: "勇敢的靈魂！去打造那些熱門留言吧！",
    broadcasts: "廣播",
    byPopularity: "依熱門程度",
    calendar: "行事曆",
    cannotSanctionTheCircleOwner: "無法處分圈子擁有者。",
    cannotSendMessageDueToAn: "因處於封鎖狀態，無法傳送訊息。",
    cannotStartAConversationBecauseOne: "無法開始對話，因為其中一方封鎖了另一方。",
    canvasIsUnavailableInNonBrowser: "畫布在非瀏覽器環境中無法使用。",
    capsuleTimezone: "膠囊時區",
    categories: "類別",
    categoriesMenu: "類別選單",
    categoriesOfChannels: "頻道類別",
    categorizeThisChannelForEasierAccess: "為此頻道分類，方便存取",
    categoryDeleted: "類別已刪除。",
    categoryFilter: "類別篩選：",
    categoryNameCannotBeEmpty: "類別名稱不可為空。",
    categoryOptions: "類別選項",
    categoryTitle: "類別標題…",
    categoryUpdated: "類別已更新！",
    ch: "頻道",
    changeBanner: "更換橫幅",
    changeWatchlistStatus: "變更待看清單狀態",
    channelBannerUpdated: "頻道橫幅已更新！",
    channelBio: "頻道簡介",
    channelBioMax3000Words: "頻道簡介上限 3000 字",
    channelCategoriesUpdated: "頻道類別已更新！",
    channelClub: "頻道俱樂部",
    channelCommunityLinkCopiedToClipboard: "頻道社群連結已複製到剪貼簿！",
    channelDisplayName: "頻道顯示名稱",
    channelIdentity: "頻道身分",
    channelLinkCopiedToClipboard: "頻道連結已複製到剪貼簿！",
    channelName: "頻道名稱",
    channelNameCannotBeEmpty: "頻道名稱不可為空",
    channelNotFound: "找不到頻道",
    channelSavedToCategory: "頻道已儲存至類別！",
    channelUrl: "頻道網址",
    channels: "個頻道",
    channelsSelected: "個頻道已選取",
    channelsYouFollowAreHiddenFrom: "你追蹤的頻道已對訪客隱藏",
    chatAttachment: "聊天附件",
    chatRoomIsQuietSayHello: "聊天室很安靜。向成員們打聲招呼吧！",
    chatRoomModerationRules: "聊天室審核與規則",
    chatRooms: "聊天室",
    choosePhotoFromDevice: "從裝置選擇相片",
    chooseVideoToSend: "選擇要傳送的影片",
    circleBanRemoved: "圈子封鎖已移除。",
    circleCategory: "圈子類別",
    circleInviteCode: "圈子邀請碼",
    circleModerationSettingsSaved: "圈子審核設定已儲存！",
    circleName: "圈子名稱",
    circleNameIsRequired: "圈子名稱為必填。",
    circleNotFound: "找不到圈子。",
    circleOwnerCannotLeaveBeforeDeleting: "圈子擁有者在刪除或轉移所有權之前無法離開。",
    circleRules: "圈子規則",
    circleRules1PerLine: "圈子規則（每行一條）",
    circlesCommunities: "圈子與社群",
    claimEpisodeTranslationOrVoiceDubbing: "認領集數翻譯或配音任務，上傳你的音軌，經創作者核准後即可獲得公會賞金。",
    claimedBy: "認領者",
    classicBroadcastAlmanac: "經典播出年鑑",
    clipsMoments: "剪輯與時刻",
    closeComposer: "關閉編輯器",
    closeForm: "關閉表單",
    closeImage: "關閉圖片",
    closeOptions: "關閉選項",
    closePreview: "關閉預覽",
    collapseReplies: "收合回覆",
    collectionOfVideosYouHaveLiked: "你喜歡過的影片合集。",
    commentCannotBeEmpty: "留言不可為空。",
    commentOptions: "留言選項",
    commentsDanmaku: "留言 / 彈幕",
    commentsAreTurnedOffByThe: "此影片的留言已被創作者關閉。",
    communityRequested: "社群要求",
    communityScoreDistribution: "社群評分分佈",
    communitySettings: "社群設定",
    completed: "已完成",
    connectedLinks: "已連結的連結",
    contextNoteOrTranslationStyle: "背景備註或翻譯風格…",
    contributionNotFound: "找不到投稿。",
    contributionsAreDisabledByTheVideo: "投稿已被影片擁有者停用。",
    conversationArchived: "對話已封存。",
    conversationNotFound: "找不到對話。",
    conversations: "對話",
    copyInviteCode: "複製邀請碼",
    create: "建立",
    createCategory: "建立類別",
    createCircle: "建立圈子",
    createGroup: "建立群組",
    createGroupChat: "建立群組聊天",
    createGroupChatMax50: "建立群組聊天（最多 50 人）",
    createNewChatRoom: "建立新聊天室",
    createNewCommunityCircle: "建立新社群圈子",
    createNewPlaylist: "建立新播放清單",
    createPoll: "建立投票",
    createPoll_2: "建立投票",
    createPost: "建立貼文",
    createTrackQuest: "建立音軌任務",
    createYourFirstCircleForAnime: "為動畫、討論主題或頻道粉絲俱樂部建立你的第一個圈子！",
    creatorViewerOnKurotube: "庫羅影片上的創作者與觀眾。",
    creatorLiveStreamsWillAppearHere: "創作者直播將自動顯示在這裡。",
    creatorQuickTemplates: "創作者快速範本",
    curatedMultiSeasonEpisodesAutoTracked: "精選多季集數、自動追蹤進度與待看清單管理。",
    curatedVideoAndAnimationCreatorOn: "庫羅影片上的精選影片與動畫創作者。",
    daytime: "白天",
    decline: "拒絕",
    declineRequest: "拒絕請求",
    deleteCategory: "刪除類別",
    deleteComment: "刪除留言",
    deleteMessage: "刪除訊息",
    deletePost: "刪除貼文",
    demoteToMember: "降級為成員",
    describeTheFocusOfThisCircle: "描述此圈子的主題…",
    directMessages: "私人訊息",
    discoverSeries: "探索系列",
    discussion: "討論",
    discussionPosted: "討論已發布！",
    dislikeComment: "不喜歡留言",
    dismissCard: "關閉卡片",
    doesNotMeetSyncOrAudio: "尚未達到同步或音訊品質標準。",
    downloadPausedBecauseDownloadOverWi: "下載已暫停：行動網路下已啟用「僅透過無線網絡下載」。",
    downloadPausedBecauseDownloadOverWi_2: "下載已暫停：行動網路下「僅透過無線網絡下載」模式已啟用。",
    downloadPngMemoryCard: "下載 PNG 回憶卡",
    downloadVideoSaveOffline: "下載影片（儲存離線）",
    dropped: "已棄追",
    dubbingAudioFormatMustBeMp3: "配音音訊格式必須為.mp3、.wav、.ogg、.webm、.m4或.mp4。",
    dynamicPost: "動態貼文",
    earlier: "較早",
    editCategory: "編輯類別",
    editCategory_2: "編輯類別",
    editChannel: "編輯頻道",
    editMessage: "編輯訊息",
    editPost: "編輯貼文",
    editPost_2: "編輯貼文",
    editTimeCapsule: "編輯時間膠囊",
    edited: "已編輯",
    editingMessage: "正在編輯訊息…",
    emojiReaction: "表情符號回應",
    enterACircleInviteCode: "輸入圈子邀請碼。",
    episodeTitleAndReferenceVideoAre: "集數標題與參考影片為必填。",
    episodes: "集",
    episodesWatched: "已觀看集數",
    eventNotFound: "找不到活動。",
    eventTitle: "活動標題",
    exampleMangaSpoilers: "範例：manga-spoilers",
    exampleMechaAnimeFanClub: "範例：機甲動畫粉絲俱樂部",
    exampleSpecialEpisodeWatchParty: "範例：特別集數觀看派對",
    exploreCircles: "探索圈子",
    exploreVideos: "探索影片",
    failedToCreateCircle: "無法建立圈子。",
    failedToCreateEvent: "無法建立活動。",
    failedToCreateGroup: "無法建立群組。",
    failedToCreateQuestRequest: "無法建立任務請求。",
    failedToCreateRoom: "無法建立房間。",
    failedToExportMemoryCard: "無法匯出回憶卡。",
    failedToGenerateMemoryPng: "無法產生回憶 PNG。",
    failedToImportPlaylistsJson: "無法匯入播放清單 JSON。",
    failedToInitialize2dCanvasContext: "無法初始化2D 畫布內容。",
    failedToPostSeriesDiscussion: "無法發布系列討論。",
    failedToProcessAvatar: "無法處理頭像：",
    failedToProcessBanner: "無法處理橫幅：",
    failedToProcessQuestClaim: "無法處理任務認領。",
    failedToQuoteRepost: "無法引用轉發。",
    failedToRenderMemoryCardPreview: "無法轉譯回憶卡預覽。",
    failedToRepost: "無法轉發。",
    failedToSavePost: "無法儲存貼文。",
    failedToSaveProfile: "無法儲存個人檔案",
    failedToSaveSettings: "無法儲存設定。",
    failedToSendChatRoomMessage: "無法傳送聊天室訊息。",
    failedToSendComment: "無法傳送留言。",
    failedToSendMessage: "無法傳送訊息。",
    failedToSendToThisUser: "無法傳送給此使用者。",
    failedToShareVideoToChat: "無法將影片分享至聊天。",
    failedToUnfollow: "無法取消追蹤",
    failedToUpdateFollowStatus: "無法更新追蹤狀態",
    failedToUpdateMembership: "無法更新成員資格。",
    failedToUpdateWatchlist: "無法更新待看清單。",
    fanForum: "粉絲論壇",
    fanForumOpenFollowersCanAlso: "粉絲論壇開放中——追蹤者也可以建立貼文。",
    featuredAnimatedSeriesOnKurotube: "庫羅影片上的精選動畫系列。",
    featuredPostPinnedToTop: "精選貼文已置頂",
    flashbackOfWatchedVideosMomentClips: "過去幾年觀看過的影片、時刻剪輯與徽章回顧",
    followAtLeast1SeriesFirst: "請先追蹤至少1個系列，才能將排程匯出至您的行事曆（.ics）。",
    followCreatorsFirstToAddThem: "請先追蹤創作者，才能將他們加入類別。",
    followThisChannel: "追蹤此頻道",
    followYourFavoriteCreatorsBelowSo: "在下方追蹤你最喜歡的創作者，讓他們直接出現在你的訂閱清單和類別中。",
    followedChannelsHaveNoVideoUploads: "追蹤的頻道尚無影片上傳。",
    followerDiscussionForum: "追蹤者討論論壇",
    followerPostsEnabled: "追蹤者貼文已啟用",
    followersFollowingListIsPrivatePer: "依隱私設定，追蹤者與追蹤中清單為私人。",
    followingSeries: "已追蹤系列！",
    fullSchedule: "完整排程",
    gallery: "圖庫",
    generalTopic: "一般主題",
    generateNewCode: "產生新代碼",
    group: "群組",
    groupChat: "群組聊天",
    groupChatNameIsRequired: "群組聊天名稱為必填。",
    groupChatName: "群組聊天名稱…",
    groupChatsSupportUpTo50: "群組聊天支援最多 50 位成員。",
    haveAnInviteCodeEnterCode: "有邀請碼嗎？請輸入代碼…",
    hideFollowingList: "隱藏追蹤中清單",
    hideSceneStrip: "隱藏場景條",
    hideSpoilers: "隱藏劇透",
    highQualityAnimationMusicVideoAnd: "高品質動畫、音樂影片與獨立紀錄片頻道。",
    history: "歷史記錄",
    historyOptions: "歷史記錄選項",
    image: "圖片",
    imagePreview: "圖片預覽",
    importJson: "匯入 JSON",
    inProgress: "進行中",
    incognitoModeIsActiveCurrentWatches: "無痕模式已啟用：目前的觀看紀錄與私人保險庫項目永遠不會加入回憶。",
    incomingMessageRequests: "收到的訊息請求",
    independentCreativeChannelOnKurotubeShowcasing: "庫羅影片上的獨立創意頻道，展示原創動畫、J-pop 音樂影片、幕後紀錄片與獨家視覺作品。",
    interactionVisibility: "互動與可見度",
    invalidChatRoomName: "無效的聊天室名稱。",
    invalidReleaseTime: "無效的發布時間。",
    invalidSeasonForThisSeries: "此系列的季無效。",
    inviteCodeIsInvalidOrExpired: "邀請碼無效或已過期。",
    inviteCodeUpdated: "邀請碼已更新。",
    isNotSomeoneYouFollowAccept: "不是你追蹤的人。要接受訊息請求嗎？",
    isTyping: "正在輸入…",
    join: "加入",
    joinRequestSentToModerators: "加入請求已傳送給版主！",
    joinRequests: "加入請求",
    joinRoom: "加入房間",
    joinThisCircleFirstToSend: "請先加入此圈子才能傳送訊息。",
    joinedOnOct142025: "於 2025 年 10 月 14 日加入",
    k: "K",
    kickMember: "踢出成員",
    kidsProfileName: "兒童個人檔案名稱…",
    kurotubeStickers: "庫羅影片貼圖",
    kurotubeUser: "庫羅影片使用者",
    languageAndSubtitleSupportIsAvailable: "提供印尼文、英文（美國）、英文（英國）、日文、韓文、中文、西班牙文、法文、德文、葡萄牙文、阿拉伯文、泰文、越南文和俄文的語言與字幕支援。",
    languageAndTrackLabelAreRequired: "語言與音軌標籤為必填。",
    languageCodeIsRequired: "語言代碼為必填。",
    latest: "最新",
    latestAnimation: "最新動畫",
    levelTier: "等級階層",
    library: "資料庫",
    liked: "已喜歡",
    likedClip: "已喜歡的剪輯",
    likedVideos: "喜歡的影片",
    likedVideos_2: "喜歡的影片",
    linkCopied: "連結已複製！",
    linkVideo: "連結影片",
    links: "連結",
    loadingChannel: "正在載入頻道…",
    loadingCircle: "正在載入圈子…",
    loadingCircles: "正在載入圈子…",
    loadingComments: "正在載入留言…",
    loadingMemoriesArchive: "正在載入回憶封存…",
    loadingQuestBoard: "正在載入任務看板…",
    loadingSchedule: "正在載入排程…",
    loadingSeries: "正在載入系列…",
    m: "M",
    managePlaylistsInStudio: "在工作室中管理播放清單",
    markAsSpoiler: "標示為劇透",
    markCommentAsSpoiler: "將留言標示為劇透",
    markWatched: "標示為已觀看",
    maximum9ImagesPerPost: "每則貼文最多 9 張圖片。",
    maximumGifFileSizeIs15: "GIF 檔案大小上限為 15 MB",
    member: "成員",
    memberBannedFromCircle: "成員已從圈子中封鎖。",
    memberKicked: "成員已踢出。",
    members: "成員",
    membersList: "成員清單",
    memoriesCategoryFilter: "回憶類別篩選",
    memoriesTimezone: "回憶時區",
    memoryCardIsReadyToShare: "回憶卡已可分享！",
    memoryCardSharingCancelled: "回憶卡分享已取消。",
    message: "訊息",
    messageFilteredSmartFilterBlockedWords: "訊息已篩選（智慧篩選 / 封鎖字詞）——點按以顯示",
    messageRequestAccepted: "訊息請求已接受！",
    messageRequestDeclined: "訊息請求已拒絕。",
    messageUpdated: "訊息已更新。",
    more: "更多",
    moreInfo: "更多資訊",
    moreOptions: "更多選項",
    mostRelevant: "最相關",
    mostVideos: "最多影片",
    mostViewed: "最多觀看",
    music: "音樂",
    muteChatNotifications: "靜音聊天通知",
    muteRemoved: "靜音已移除。",
    muteUser: "靜音使用者",
    myCircles: "我的圈子",
    myClip: "我的剪輯",
    mySubmissions: "我的提交",
    new1On1Chat: "新 1 對 1 聊天",
    newCategory: "新類別",
    newCategory_2: "新類別",
    newCategoryCreated: "新類別已建立！",
    newPlaylist: "新播放清單",
    newPost: "新貼文",
    newRoom: "新房間",
    newestReleases: "最新發布",
    next: "下一步",
    nextDate: "下一個日期",
    nextDay: "下一天",
    nextMonth: "下一個月",
    next_2: "下一個：",
    night: "夜晚",
    noCategoriesYetTapNewCategory: "尚無類別。點按「+ 新類別」以建立一個。",
    noChannelCategoriesYet: "尚無頻道類別。",
    noChannelsInThisCategoryYet: "此類別中尚無頻道。",
    noCirclesFoundYet: "尚無找到的圈子",
    noCommentsYetBeTheFirst: "尚無留言。成為第一個留言的人！",
    noCommentsYetBeTheFirst_2: "尚無留言。成為第一個留言的人！",
    noConversationsInThisTabYet: "此分頁中尚無對話。",
    noDiscussionsYet: "尚無討論。",
    noEpisodesAddedToThisSeason: "此季尚無新增的集數。",
    noFollowedChannelsYet: "尚無追蹤的頻道",
    noHistoryMatchesYourFilters: "沒有符合你篩選條件的歷史記錄。",
    noLiveStreamsRightNow: "目前沒有直播",
    noMatchingCategories: "沒有相符的類別。",
    noMatchingSeriesFound: "找不到相符的系列。",
    noMessagesYet: "尚無訊息",
    noMessagesYetStartAConversation: "尚無訊息。開始對話或分享你最喜歡的影片吧！",
    noPostsInThisCategoryYet: "此類別中尚無貼文。",
    noPostsInThisCircleYet: "此圈子中尚無貼文。",
    noRequestsMatchingThisFilter: "沒有符合此篩選條件的請求。",
    noScheduledEpisodesMatchThisFilter: "沒有符合此篩選條件的排程集數。",
    noSpamHarmfulLinksOrUnmarked: "沒有垃圾訊息、有害連結或未標示的劇透。",
    noVideos: "沒有影片",
    noVideosInThisCollectionYet: "此合集中尚無影片。",
    noVideosToPlay: "沒有可播放的影片",
    noWatchActivityYet: "尚無觀看活動。",
    noWatchPartyEventsScheduledYet: "尚無排程的觀看派對活動。",
    noWatchlistItemsInThisStatus: "此狀態中沒有待看清單項目。",
    none: "無",
    notAuthorizedToDeleteThisMessage: "你無權刪除此訊息。",
    notAuthorizedToEditThisPost: "你無權編輯此貼文。",
    notificationPreferenceUpdated: "通知偏好設定已更新。",
    off0s: "關閉（0 秒）",
    offAir: "停播",
    oldestReleases: "最舊發布",
    onKurotube: "在庫羅影片上",
    onAir: "播出中",
    ongoing: "連載中",
    onlyCreatorsOrAdminsCanManage: "只有創作者或管理員可以管理系列。",
    onlyTheCircleOwnerCanChange: "只有圈子擁有者可以變更版主角色。",
    onlyTheCircleOwnerOrModerators: "只有圈子擁有者或版主可以執行此操作。",
    onlyTheClaimerOrAnAdmin: "只有認領者或管理員可以釋放此認領。",
    onlyTheVideoOwnerCanChange: "只有影片擁有者可以變更投稿權限。",
    onlyTheVideoOwnerOrAn: "只有影片擁有者或管理員可以核准／拒絕此投稿。",
    openHistory: "開啟歷史記錄",
    openVideoDetails: "開啟影片詳細資訊",
    originalPostNotFound: "找不到原始貼文。",
    pauseHistory: "暫停歷史記錄",
    pendingApproval: "待核准",
    personalized: "個人化",
    photo: "相片",
    photoGallery: "相片圖庫",
    pin: "置頂",
    pinChat: "置頂聊天",
    pinPost: "置頂貼文",
    planToWatch: "計畫觀看",
    playAll: "全部播放",
    playInShorts: "在短片中播放",
    playNow: "立即播放",
    playlistMenu: "播放清單選單",
    playlistName: "播放清單名稱…",
    playlistOptions: "播放清單選項",
    playlistTitle: "播放清單標題",
    playlistsExportedToJson: "播放清單已匯出為 JSON！",
    pleaseSignInFirstToSave: "請先登入以儲存至待看清單。",
    pleaseSignInFirstToSubmit: "請先登入以提交投稿。",
    pleaseSignInFirst: "請先登入。",
    pleaseSignInToFollowThis: "請登入以追蹤此系列。",
    pleaseSignInToMarkEpisodes: "請登入以標示集數。",
    pleaseSignInToSubmitA: "請登入以提交評分。",
    pollNotFound: "找不到投票。",
    postContainsSpoilers: "貼文包含劇透",
    postContentCannotBeEmpty: "貼文內容不可為空。",
    postDeleted: "貼文已刪除。",
    postLinkCopiedToClipboard: "貼文連結已複製到剪貼簿",
    postLinkCopied: "貼文連結已複製！",
    postNewQuest: "發布新任務",
    postNotFound: "找不到貼文。",
    postOptions: "貼文選項",
    postPinnedToTopOfFeed: "貼文已置頂於動態頂部",
    postPinned: "貼文已置頂。",
    postScheduledForAutomaticPublishing: "貼文已排程自動發布。",
    postUpdated: "貼文已更新。",
    posting: "發布中…",
    posts: "貼文",
    prev: "上一則",
    previousDate: "上一個日期",
    previousDay: "上一天",
    previousMonth: "上一個月",
    privateApprovalCode: "私人（核准／代碼）",
    privateFollowingList: "私人追蹤中清單",
    privateVideos: "私人影片",
    profileAndChannelUpdated: "個人檔案與頻道已更新！",
    publicInstantJoin: "公開（即時加入）",
    publicOpenForum: "公開 • 開放論壇",
    publicVideos: "公開影片",
    publish: "發布",
    publishEvent: "發布活動",
    publishFailed: "發布失敗",
    publishRequest: "發布請求",
    questBoard: "任務看板",
    questClaimReleased: "任務認領已釋放。",
    questClaimedSubmitYourTrack: "任務已認領！請提交你的音軌。",
    questRequestPublished: "任務請求已發布！",
    quoteRepostPublished: "引用轉發已發布！",
    ratingScoreMustBeBetween1: "評分必須介於 1 到 10 之間。",
    ratings: "則評分",
    recentConversations: "近期對話",
    recentlyAdded: "最近新增",
    recentlyFollowed: "最近追蹤",
    recentlySubscribed: "最近訂閱",
    referenceVideoNotFoundInDatabase: "在資料庫中找不到參考影片。",
    refreshMemories: "重新整理回憶",
    rejectionNote: "拒絕備註：",
    relatedZone: "相關專區",
    releaseCalendar: "發布行事曆",
    releaseScheduleNotFound: "找不到發布排程。",
    release: "發布：",
    released: "已發布",
    remind: "提醒",
    remindMe: "提醒我",
    reminded: "已提醒",
    reminderEnabledYouWillBeNotified: "提醒已啟用！發布時會通知你。",
    reminderRemoved: "提醒已移除。",
    reminderTurnedOff: "提醒已關閉。",
    removeAttachedVideo: "移除已附加的影片",
    removeFromHistory: "從歷史記錄中移除",
    removeFromHistory_2: "從歷史記錄中移除",
    removeLink: "移除連結",
    removeNewImage: "移除新圖片",
    removeOption: "移除選項",
    removedFromWatchHistory: "已從觀看歷史記錄中移除",
    removedFromWatchLater: "已從稍後觀看中移除",
    reply: "回覆",
    replyAdded: "回覆已新增",
    replyToMessage: "回覆訊息",
    replyingTo: "回覆對象",
    reportCircle: "檢舉圈子",
    reportMessage: "檢舉訊息",
    reportPost: "檢舉貼文",
    repost: "轉發",
    repostPreview: "轉發預覽",
    repostedToFeed: "已轉發至動態！",
    requestDeclined: "請求已拒絕。",
    requestNotFound: "找不到請求。",
    requestToJoin: "請求加入",
    resetDraft: "重設草稿",
    resetDraft_2: "重設草稿",
    resumeHistory: "恢復歷史記錄",
    rsvpCancelled: "RSVP 已取消。",
    rules1PerLine: "規則（每行一條）",
    saveChanges: "儲存變更",
    saveChannelToCategory: "將頻道儲存至類別",
    saveChannelTo: "將頻道儲存至…",
    saveToWatchLater: "儲存至稍後觀看",
    savedOffline: "已儲存離線內容",
    savedPlaylistsArePrivate: "已儲存的播放清單為私人",
    savedTitles: "已儲存的標題",
    savedToWatchLater: "已儲存至稍後觀看",
    scheduleAsTimeCapsuleConfidentialUntil: "排程為時間膠囊（解鎖前保密）",
    schedulePost: "排程貼文",
    scheduleRelease: "排程發布",
    scheduleWatchParty: "排程觀看派對",
    searchCategories: "搜尋類別",
    searchCategories_2: "搜尋類別…",
    searchCategory: "搜尋類別",
    searchCircleNameOrTopic: "搜尋圈子名稱或 #主題…",
    searchConversations: "搜尋對話",
    searchConversations_2: "搜尋對話…",
    searchInChat: "在聊天中搜尋",
    searchKurotubeVideosToAttach: "搜尋要附加的庫羅影片…",
    searchMessagesOrVideoTitles: "搜尋訊息或影片標題…",
    searchNameOrUsername: "搜尋名稱或 @使用者名稱…",
    searchPosts: "搜尋貼文",
    searchPostsOrTopics: "搜尋貼文或主題…",
    searchSeriesOrTag: "搜尋系列或 #標籤…",
    searchUsersToDm: "搜尋要私訊的使用者…",
    searchVideoOrLanguage: "搜尋影片或語言…",
    searchVideoTitle: "搜尋影片標題…",
    searchVideoTitlesOrCreatorsIn: "搜尋歷史記錄中的影片標題或創作者…",
    seasonNotFound: "找不到季。",
    seasonTitleIsRequired: "季標題為必填。",
    seasonsArchiveWatchlist: "季封存與待看清單",
    selectAVideoForWatchParty: "請為觀看派對選擇一部影片。",
    selectAtLeast1OtherMember: "請至少選擇 1 位其他成員以建立群組聊天。",
    selectOrStartAChat: "選取或開始聊天",
    selectVideo: "選取影片",
    sendMessage: "傳送訊息",
    sendRealTime1On1: "即時傳送 1 對 1 訊息，或建立最多 50 位成員的群組並分享庫羅影片。",
    sendRoomMessage: "傳送房間訊息",
    seriesCatalog: "系列目錄",
    seriesNotFound: "找不到系列。",
    seriesSpotlight: "系列焦點",
    seriesTitleIsRequired: "系列標題為必填。",
    seriesLevelDiscussionIsSeparateFrom: "系列層級討論與個別集數留言和彈幕是分開的。",
    shareAClipAnimeTheoryOr: "分享剪輯、動畫理論或你的最新動態…",
    shareAPreviewTheoryOrNext: "分享預告、理論或最新動態…",
    shareAnnouncementsProductionClipsOrQuestions: "分享公告、製作剪輯或問題…",
    shareLink: "分享連結",
    shareMemoryCard: "分享回憶卡",
    sharePost: "分享貼文",
    shareTheoriesOrSeriesLevelReview: "分享理論或系列層級評論…",
    shareToDynamicPostsFeed: "分享至動態貼文動態",
    shareVideoLink: "分享影片連結",
    shareVideoToChatPost: "分享影片至聊天／貼文",
    showAllCategories: "顯示所有類別",
    showOrHideSceneStrip: "顯示或隱藏場景條",
    shows: "節目",
    signInToClaimRequests: "登入以認領請求。",
    signInToCreateAPlaylist: "登入以建立播放清單。",
    signInToCreateASubtitle: "登入以建立字幕／配音請求。",
    signInToDiscussThisSeries: "登入以討論此系列。",
    signInToEnableReleaseReminders: "登入以啟用發布提醒。",
    signInToExportFollowedSeries: "登入以匯出追蹤系列行事曆。",
    signInToFollowThisSeries: "登入以追蹤此系列。",
    signInToLikePosts: "登入以喜歡貼文。",
    signInToManageYourWatchlist: "登入以管理你的待看清單",
    signInToMarkEpisodeProgress: "登入以標示集數進度。",
    signInToRateThisSeries: "登入以評分此系列。",
    signInToReviewContributions: "登入以審核投稿。",
    signInToSave: "登入以儲存",
    signInToSaveToWatch: "登入以儲存至稍後觀看",
    signInToSaveToYour: "登入以儲存至你的待看清單。",
    signInToSendVideosTo: "登入以將影片傳送至私人或群組聊天。",
    signInToSharePosts: "登入以分享貼文。",
    signInToUpvoteRequests: "登入以支持請求。",
    signInToUpvote: "登入以支持。",
    signInToViewFollowedChannels: "登入以查看追蹤的頻道",
    signInToVoteInPolls: "登入以在投票中投票。",
    signInToYourKurotubeAccount: "登入你的庫羅影片帳號以傳送私人訊息並加入即時群組聊天。",
    simulcastReleaseCalendar: "同步播出發布行事曆",
    slowModeSeconds: "慢速模式（秒）",
    sortBy: "排序依據",
    start1On1Chat: "開始 1 對 1 聊天",
    startWatchingAnyVideoOrShort: "開始觀看任何影片或短片——您的活動會直接顯示在這裡。",
    startsAt: "開始於",
    subProfileWithKidFriendlyContent: "具有兒童友善內容篩選的子個人檔案",
    submitTrack: "提交音軌",
    subscriptionOptions: "訂閱選項",
    subscriptionsExportedToOpml: "訂閱已匯出為訂閱清單",
    subscriptionsFeed: "訂閱動態",
    subtitleDubbingQuestBoard: "字幕與配音任務看板",
    subtitleFileHasNoValidDialogue: "字幕檔案沒有有效的對話提示。",
    subtitleFormatMustBeVttSrt: "字幕格式必須為.vtt、.srt 或.ass/.ssa。",
    tapAnyHighlightedDateToInspect: "點按任何標示的日期以查看發布內容",
    tapCardForProfileFullCatalog: "點按卡片以查看個人檔案與完整目錄",
    targetEpisode: "目標集數",
    targetUserNotFound: "找不到目標使用者。",
    targetVideo: "目標影片",
    targetVideoNotFound: "找不到目標影片。",
    tellViewersAboutYourChannelAnd: "告訴觀眾關於你的頻道和上傳排程…",
    the15MinutePostEditWindow: "15 分鐘貼文編輯期限已過。",
    theAccountOwnerHasHiddenSaved: "帳號擁有者已依其隱私偏好設定隱藏已儲存的播放清單。",
    theChannelOwnerHasTemporarilyDisabled: "頻道擁有者已暫時停用追蹤者的貼文。",
    theCreatorDisabledCommunityContributionsFor: "創作者已停用此影片的社群投稿。",
    thisRequestHasAlreadyBeenFulfilled: "此請求已完成。",
    thisUserDoesNotAcceptIncoming: "此使用者不接受傳入訊息。",
    timeCapsule: "時間膠囊",
    timeCapsuleMode: "時間膠囊模式",
    timeCapsuleUnlockTime: "時間膠囊解鎖時間",
    timeCapsuleCommentContentIsLocked: "時間膠囊留言內容在解鎖時間之前處於鎖定狀態。",
    today: "今天",
    toggleWatchlist: "切換待看清單",
    tomorrow1200: "明天 12:00",
    tonight1900: "今晚 19:00",
    topComments: "熱門留言",
    topRated: "最高評分",
    topic: "主題",
    topicTag: "主題標籤",
    totalEpisodes: "集數總數",
    trackType: "音軌類型",
    translateComment: "翻譯留言",
    tryChangingYourSearchKeywordsOr: "請嘗試變更搜尋關鍵字或選取「全部」篩選條件。",
    unableToOpenConversation: "無法開啟對話。",
    unableToOpenDmConversation: "無法開啟私訊對話。",
    unclaim: "取消認領",
    unfollow: "取消追蹤",
    unfollowedSeries: "已取消追蹤系列。",
    unsupportedFormatChoosePngJpgJpeg: "不支援的格式。請選擇.png、.jpg、.jpeg、.heic 或.gif",
    upTo9Images: "最多 9 張圖片",
    uploadImage: "上傳圖片",
    user: "使用者",
    videoFeed: "影片動態",
    videoLinkCopied: "影片連結已複製！",
    videoOptions: "影片選項",
    videoRemovedFromWatchHistory: "影片已從觀看歷史記錄中移除。",
    videoSentToNewChat: "影片已傳送至新聊天！",
    videoSharedToConversation: "影片已分享至對話！",
    videoSharedToDynamicPostsFeed: "影片已分享至動態貼文動態！",
    videosYouSavedToWatchLater: "你儲存至稍後觀看的影片。",
    videosYouWatchWillAutomaticallyAppear: "你觀看的影片會自動顯示在這裡。",
    viewChannel: "查看頻道 →",
    viewFullWeeklySchedule: "查看完整每週排程",
    viewKurowrapped: "查看庫羅年度回顧",
    viewPlaylist: "查看播放清單",
    viewPlaylistDetails: "查看播放清單詳細資訊",
    viewSeries: "查看系列",
    viewVideo: "查看影片",
    viewVideoFeed: "查看影片動態",
    viewer: "觀眾",
    viewingFollowersList: "正在查看追蹤者清單",
    visual: "視覺：",
    vote: "投票",
    votes: "票",
    votes_2: "投票",
    watchHistory: "觀看歷史記錄",
    watchHistoryIsEmpty: "觀看歷史記錄為空",
    watchHistoryRecordingPaused: "觀看歷史記錄錄製已暫停。",
    watchHistoryRecordingResumed: "觀看歷史記錄錄製已恢復。",
    watchParty: "觀看派對",
    watchPartyEventTitleIsRequired: "觀看派對活動標題為必填。",
    watchPartyScheduleCreated: "觀看派對排程已建立！",
    watchSeries: "觀看系列",
    watching: "觀看中",
    watchlist: "待看清單",
    watchlistCompletion: "待看清單完成度",
    watchlistStatus: "待看清單狀態",
    watchlistStatus_2: "待看清單狀態",
    watchlistUpdated: "待看清單已更新",
    whenYouWatchAnimeCreateHighlight: "當你今天觀看動畫、建立亮點剪輯或解鎖徽章時，這些時刻將在明年的這一天再次出現。",
    wordFilterCommaSeparated: "字詞篩選（以逗號分隔）",
    words: "個字",
    writeAConfidentialMessageForThe: "為未來寫一則保密訊息…",
    writeAMessageOrAttachMedia: "請先撰寫訊息或附加媒體。",
    writeAMessageAttachAnImage: "撰寫訊息、附加圖片，或選擇要傳送的影片。",
    writeAMessage: "撰寫訊息…",
    writeAReply: "撰寫回覆…",
    writeYourPostContentFirst: "請先撰寫你的貼文內容",
    yesterday: "昨天",
    you: "你",
    youAreBannedFromThisCircle: "你已被此圈子封鎖。",
    youAreNotAMemberOf: "你不是此對話的成員。",
    youCannotBlockOrMuteYour: "你無法封鎖或靜音自己的帳號。",
    youCannotEditThisMessage: "你無法編輯此訊息。",
    youCannotMessageYourOwnAccount: "你無法傳送訊息給自己的帳號。",
    youDoNotHavePermissionTo: "你無權編輯其他創作者擁有的系列。",
    youHaveNotSubmittedAnyContributions: "你尚未提交任何投稿。",
    youLeftTheCircle: "你已離開圈子。",
    yourAccountIsCurrentlyRestricted: "你的帳號目前已受限制。",
    yourAccountIsSuspendedAndCannot: "你的帳號已被停權，無法進行社交互動。",
    yourCategory: "你的類別",
    yourCustomPlaylistsAndWatchLater: "你的自訂播放清單與稍後觀看合集。",
    yourRating110: "你的評分（1–10）",
  },
  studio: {
    sfxDetected: "• 偵測到 [SFX]",
    speakerLabelsDetected: " • 偵測到說話者標籤",
    areAutoDetected: " 會自動偵測）。",
    atOnce: " 一次。",
    selectChannelVideo: "-- 選取頻道影片 --",
    optional: "（選填）",
    addEpisodeToSeason: "+ 新增集數至季",
    addOption: "+ 新增選項",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU：直接從相機進行低延遲直播，每位創作者皆有專屬房間權杖。",
    msg_100Standard: "100（標準）",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux 直播或 Livepeer 工作室：從 OBS／行動應用程式接收即時訊息傳輸協定串流，並將 HLS（.m3u8）網址分發給庫羅影片播放器。",
    msg_250Strict: "250（嚴格）",
    msg_3MeanwhileUseThePremiereFeature: "3. 同時，請使用上方的首播功能，以等候室和即時聊天進行同步觀看派對。",
    msg_30QuickTest: "30（快速測試）",
    aRevokedApiKeyCannotBe: "已撤銷的應用程式介面金鑰無法輪換。請建立新金鑰。",
    aRevokedWebhookCannotBeRe: "已撤銷的網路鉤子無法重新啟用。",
    aBExperimentStarted: "A/B 實驗已開始！",
    aBExperiments: "A/B 實驗",
    aBExperimentsTitleThumbnail: "A/B 實驗（標題與縮圖）",
    aVDurationDelta: "影音長度差異",
    accountSuspensionBan: "帳號停權（封鎖）",
    activeEventsOnVideo: "影片上的啟用活動",
    activeThumbnailPreview: "啟用中的縮圖預覽",
    addCard: "新增卡片",
    addChapter: "新增章節",
    addCharacterVoiceActorMusicLocation: "在時間軸上新增角色、聲優、音樂、地點與冷知識詳細資訊",
    addDescription: "新增說明",
    addDetails: "新增詳細資訊",
    addEndScreen: "新增片尾畫面",
    addEventToTimeline: "新增活動至時間軸",
    addFromGallery: "從圖庫新增",
    addOption_2: "新增選項",
    addRecordingLocationAndChooseA: "新增錄製地點並選擇庫羅影片類別專區",
    addShortsAudio: "新增短片音訊",
    addToPlaylist: "新增至播放清單",
    addVideoInfoTrivia: "新增影片資訊與冷知識",
    addVideoInteractions: "新增影片互動",
    addWebhookSubscription: "新增網路鉤子訂閱",
    additionalEvidenceNoteOptional: "額外證據備註（選填）",
    adminOnly: "僅限管理員。",
    ageRestriction18Only: "年齡限制（僅限 18 歲以上）",
    aiContentDisclosed: "已揭露人工智能內容",
    allAlbums: "所有專輯",
    allChannelVideos: "所有頻道影片",
    allInteractionsDisabled: "所有互動已停用",
    allTime: "全部時間",
    allVisibility: "所有可見度",
    allowCamera: "允許相機",
    allowCameraAndMicrophoneAccessTo: "允許相機和麥克風存取以開始錄製短片。",
    allowCameraAndMicrophoneSoLive: "允許相機和麥克風，讓直播預覽保持啟用。",
    allowEmbeddingEmbedOembed: "允許嵌入（嵌入與 oEmbed）",
    allowOtherCreatorsToUseAudio: "允許其他創作者將音訊或剪輯用於短片混音。",
    allowPartnerCreatorsToCollaborateAnd: "允許合作創作者協作並連結此影片。",
    allowReactionBarAndFloatingReactions: "允許反應列與浮動反應沿著影片時間軸顯示。",
    allowReactionDuets: "允許反應合唱",
    allowTheDislikeFeedbackButtonTo: "允許不喜歡意見回饋按鈕顯示在播放器下方。",
    allowThisVideoToBeEmbedded: "允許此影片透過無邊框嵌入、oEmbed 和資訊聚合嵌入外部網站。",
    allowViewersToCapturePngWebp: "允許觀眾從此影片擷取 PNG／WebP 畫面或錄製短循環。",
    allowViewersToClip560s: "允許觀眾剪輯 5–60 秒片段以在剪輯頁面分享。",
    allowViewersToRecordSideBy: "允許觀眾錄製並排或子母畫面反應影片，並附上原始來源出處。",
    allowViewersToSubmitCommunitySubtitles: "允許觀眾為此影片提交社群字幕或配音音軌。",
    allowViewersToWriteAndDiscuss: "允許觀眾在留言區撰寫與討論。",
    alreadyLiveAiredNow: "已直播／現正播出",
    alteredOrSyntheticAiContent: "經修改或合成的人工智能內容",
    alternativeVideoResolution: "替代影片解析度",
    alternativeVideoTrackLabel: "替代影片音軌標籤",
    anAiUsageDisclosureLabelWill: "人工智能使用揭露標籤將附加至影片詳細資訊。",
    anIssueOccurredWhileLoadingThe: "載入庫羅影片工作室面板時發生問題。",
    analyticsTimeRange: "數據分析時間範圍",
    analyzingVideo: "正在分析影片…",
    anyoneCanDiscover: "任何人都可以探索",
    apiWebhookUsageMetricsLiveData: "應用程式介面與網路鉤子使用指標（即時資料）",
    apiKeyCreatedSaveItNow: "應用程式介面金鑰已建立。請立即儲存，因為它只會顯示一次。",
    apiKeyName: "應用程式介面金鑰名稱",
    apiKeyNameCannotBeEmpty: "應用程式介面金鑰名稱不可為空。",
    apiKeyNotFoundOrDoes: "找不到應用程式介面金鑰，或它不屬於你。",
    apiKeyPermanentlyRevoked: "應用程式介面金鑰已永久撤銷。",
    apiKeyRotatedThePreviousKey: "應用程式介面金鑰已輪換。先前的金鑰已立即停用。",
    appealApproved: "申訴已核准",
    appealReason: "申訴原因",
    appealReasonIsRequired: "申訴原因為必填。",
    appealRecordNotFound: "找不到申訴紀錄。",
    appealSentToAdminModerationTeam: "申訴已傳送給管理員審核團隊",
    appears: "出現",
    applyVisibility: "套用可見度",
    applyWinner: "套用優勝者",
    approvePublishCard: "核准並發布卡片",
    approveShow: "核准並顯示",
    asset: "素材：",
    attachYourChannelVideoOptional: "附加你的頻道影片（選填）",
    attributes: "屬性",
    audience: "觀眾",
    audienceRetentionCurvePerSecond: "觀眾留存曲線（每秒）",
    audioDescriptionAd: "口述影像（口述影像）",
    audioDescriptionAdTracksMustBe: "口述影像（口述影像）音軌的類型必須為音訊。",
    audioDubbingInstrumentalTrack: "配音／伴奏音軌",
    audioDubbingLanguage: "配音語言",
    audioDubbingTracks: "配音音軌",
    audioSyncOffsetMilliseconds: "音訊同步偏移（毫秒）",
    audioTrackLabel: "音軌標籤",
    audioTrackLabelEGEnglish: "音軌標籤（例如英文配音／口述影像）",
    audio: "音訊：",
    auditHistory: "稽核紀錄",
    authenticationScopes: "驗證與範圍",
    authenticationIsRequiredToManageThe: "管理創作者應用程式介面需要驗證。",
    autoSelectTimerSeconds: "自動選取計時器（秒）",
    avgLatency: "平均延遲",
    avgViews: "平均觀看",
    avgWatch: "平均觀看：",
    back1Second: "倒退 1 秒",
    backFromDescription: "從說明返回",
    backToStudioCameraGallery: "回到工作室相機與圖庫",
    backdrop: "背景",
    bearerApiKeyForEndpointTest: "用於端點測試的 Bearer 應用程式介面金鑰",
    bestPublishingHours: "最佳發布時段",
    blockDanmakuSender: "封鎖彈幕傳送者",
    blockUser: "封鎖使用者",
    brandSponsorPartnerNameOptional: "品牌／贊助夥伴名稱（選填）",
    broadcastPremiereDetails: "播出與首播詳細資訊",
    broadcastTitle: "播出標題",
    broadcastTitleCannotBeEmpty: "播出標題不可為空。",
    broadcastVisibility: "播出可見度",
    browserWebviewWebrtcSupport: "瀏覽器／網頁檢視 WebRTC 支援：",
    bulkChangeVisibility: "批次變更可見度",
    bulkChangeZone: "批次變更專區",
    by: "作者",
    calloutText: "標註文字",
    calls: "次呼叫",
    cameraHidden: "相機已隱藏",
    cameraIsNotReadyEnableCamera: "相機尚未就緒。請啟用相機權限以錄製。",
    camera: "相機：",
    cancelCheck: "取消檢查",
    cancelEdit: "取消編輯",
    cancelTimer: "取消計時器",
    cannotRotateTheSecretOnA: "無法輪換已撤銷網路鉤子的密鑰。",
    cardTargetVideo: "卡片目標影片",
    cardsEndScreens: "卡片與片尾畫面",
    changeSchedule: "變更排程",
    channelAnalytics: "頻道數據分析",
    chapter: "章節",
    chapterEditorTimeline: "章節編輯器（時間軸）",
    chapterMarker: "章節標記",
    chapterName: "章節名稱",
    chapterTitle: "章節標題",
    checkCancelledYouCanRetryAnytime: "檢查已取消。你可以隨時重試，不會遺失草稿變更。",
    checkVideoQualityBeforePublishing: "發布前檢查影片品質",
    checksMetadataThumbnailSubtitleOverlapSpeed: "在發布前於裝置上檢查中繼資料、縮圖、字幕重疊／速度、偏暗影片畫面和音訊音量。只有嚴重問題會阻擋發布；私人草稿隨時可以儲存。",
    choiceOptions24Options: "選項（2–4 個選項）",
    chooseARecordingLimitFrom15: "從 15 到 180 秒中選擇錄製上限",
    chooseAVideoFrameOrUpload: "選擇影片畫面或上傳自訂圖片",
    chooseFileFromDevice: "從裝置選擇檔案…",
    chooseMp3AudioFromDevice: "從裝置選擇 MP3／音訊",
    chunkedUploadQueue: "分塊上傳佇列",
    cleanChannelStatus: "乾淨的頻道狀態",
    clearLanguageSearch: "清除語言搜尋",
    clearLocation: "清除地點",
    clicks: "點擊：",
    clipLinkCopied: "剪輯連結已複製！",
    clipPublished: "剪輯已發布！",
    clipTitle: "剪輯標題",
    closeAudioPicker: "關閉音訊選取器",
    closeBroadcastDetails: "關閉播出詳細資訊",
    closeDurationModal: "關閉長度視窗",
    closeKurotubeStudio: "關閉庫羅影片工作室",
    closeLiveBroadcast: "關閉直播",
    closeLiveModal: "關閉直播視窗",
    closePost: "關閉貼文",
    closeShortsCamera: "關閉短片相機",
    collaboration: "協作",
    collaborationCommentsClipsReactionDuetRemix: "協作、留言、剪輯、反應合唱、混音與彈幕",
    commaSeparatedTagsAnimeAction: "以逗號分隔的標籤（動畫、動作…）",
    commentModerationUpdated: "留言審核已更新",
    comments: "則留言",
    comments_2: "留言",
    community: "社群",
    communityViewerPermissions: "社群與觀眾權限",
    communityContributionReviewQueue: "社群投稿審核佇列",
    communityContributionsSubDub: "社群投稿（字幕與配音）",
    communityGuidelinesViolation: "違反社群守則",
    communityPostPublished: "社群貼文已發布",
    communityPostPublished_2: "社群貼文已發布！",
    confirmReject: "確認拒絕",
    connectingDeviceCamera: "正在連接裝置相機…",
    connectingLiveCamera: "正在連接直播相機…",
    contentIsIntendedForGeneralAudiences: "內容適合一般觀眾、青少年或成人。",
    contributionRejectedWithReasonSentTo: "投稿已拒絕，並已將原因傳送給提交者。",
    contributor: "投稿者：",
    controlWhoCanSeeThisVideo: "控制誰可以看到此影片",
    copiedToClipboard: "已複製到剪貼簿",
    copy: "複製",
    copyClipLink: "複製剪輯連結",
    copyCurl: "複製 cURL",
    copyTheLinkAboveManually: "請手動複製上方的連結。",
    correct: "正確",
    couldNotDecodeInThisBrowser: "無法在此瀏覽器中解碼",
    coverImageUrl: "封面圖片網址",
    createATitleTypeToMention: "建立標題（輸入 @ 以提及頻道）",
    createAVertical916Upload: "建立直式 9:16 上傳",
    createClip: "建立剪輯",
    createClip560s: "建立剪輯（5–60 秒）",
    createCommunityPost: "建立社群貼文",
    createNewApiKey: "建立新應用程式介面金鑰",
    createNewPlaylist: "建立新播放清單",
    createNewSeries: "建立新系列",
    createPost: "建立貼文",
    creating: "建立中…",
    creatorApiRestEndpointTester: "創作者應用程式介面 REST 端點測試器",
    creatorApiWebhooksIntegrationAnalytics: "創作者應用程式介面、網路鉤子與整合數據分析",
    creatorChannelNotFoundForThis: "找不到此帳號的創作者頻道。",
    creatorOriginalWork: "創作者原創作品",
    creatorStudioMenu: "創作者工作室選單",
    critical: "嚴重",
    criticalIssuesFoundDuringPreFlight: "起飛前品質保證檢查中發現嚴重問題。",
    customThumbnailPngJpgWebp: "自訂縮圖（PNG／JPG／WebP）",
    d: "天",
    danmakuModerationUpdated: "彈幕審核已更新",
    decisionPointBranch: "決策點（分支）",
    decisionTypeToAppeal: "要申訴的決策類型",
    declarePaidSponsorshipsOrBrandPartnerships: "申報付費贊助或品牌合作",
    defaultPublicationZone: "預設發布專區",
    deleteCard: "刪除卡片",
    deleteChapter: "刪除章節",
    deleteCommunityPost: "刪除社群貼文",
    deleteEndScreen: "刪除片尾畫面",
    deletePlaylist: "刪除播放清單",
    deletePost: "刪除貼文",
    deleteSelected: "刪除所選項目",
    deleteSeries: "刪除系列",
    deleteVideo: "刪除影片",
    delta: "差異",
    devicePhoto: "裝置相片",
    directViewersToOtherEpisodesOr: "引導觀眾前往你頻道上的其他集數或影片",
    disableC: "停用 C",
    displayFloatingLiveCommentsDirectlyOver: "直接在影片播放器上方顯示浮動即時留言。",
    doNotAttachAVideo: "不要附加影片",
    doesNotMeetTrackQualityStandards: "未達到音軌品質標準。",
    donTShowThisVideoTo: "不要將此影片顯示給未滿 18 歲的觀眾。",
    draft: "草稿",
    draftHidden: "草稿（隱藏）",
    draftSaved: "草稿已儲存",
    dragClipEnd: "拖曳剪輯結尾",
    dragClipStart: "拖曳剪輯開頭",
    dragTheScrubberToPreviewLyrics: "拖曳進度條以預覽歌詞時間…",
    dubbedAlternativeVersion: "配音／替代版本",
    eGOriginalWorkLicensePermission: "例如原創作品授權或剪輯背景",
    edit: "編輯",
    editApprove: "編輯並核准",
    editApproveXRaySuggestion: "編輯並核准 X光建議",
    editTracks: "編輯與音軌",
    editStreamDetails: "編輯串流詳細資訊",
    editThumbnail: "編輯縮圖",
    editVideoThumbnail: "編輯影片縮圖",
    editXRayCard: "編輯 X光卡片",
    effects: "效果",
    enableADisclosureLabelIfVisuals: "如果視覺效果、聲音或逼真場景是使用人工智能產生的，請啟用揭露標籤。",
    enableCameraMicrophone: "啟用相機與麥克風",
    enableIfTheVideoCoversPlot: "如果影片涉及劇情結局，請啟用；啟用劇透防護的觀眾在看到預覽／留言前會先收到警告。",
    end: "結束",
    endScreenTargetVideo: "片尾畫面目標影片",
    endScreens: "片尾畫面",
    endpointsCopyExamples: "端點與複製範例",
    enterAtLeast2PollOptions: "請輸入至少 2 個投票選項。",
    enterBroadcastOrPremiereTitle: "輸入播出或首播標題…",
    episodeAddedToSeason: "集數已新增至季！",
    episodeTitle: "集數標題",
    errorsRateLimit: "錯誤／速率限制",
    eventType: "活動類型",
    events: "活動：",
    exampleEpicClimaxBattleMoment: "範例：史詩般的高潮戰鬥時刻！",
    exampleNewEpisodeQACasual: "範例：新集數 Q&A、輕鬆聊天…",
    exampleStudioAnimediaId: "範例：工作室 Animedia 識別碼",
    experiments: "個實驗",
    explainWhyThisModerationDecisionShould: "說明為何應重新考慮此審核決定…",
    failedToAddEpisode: "無法新增集數。",
    failedToAddSeason: "無法新增季。",
    failedToApplyBulkAction: "無法套用批次操作。",
    failedToApplyWinner: "無法套用優勝者。",
    failedToApproveContribution: "無法核准投稿。",
    failedToCopyText: "無法複製文字。",
    failedToCreateApiKey: "無法建立應用程式介面金鑰。",
    failedToCreateClip: "無法建立剪輯。",
    failedToCreatePlaylist: "無法建立播放清單。",
    failedToCreateSeries: "無法建立系列。",
    failedToCreateWebhook: "無法建立網路鉤子。",
    failedToDeletePlaylist: "無法刪除播放清單。",
    failedToDeletePost: "無法刪除貼文。",
    failedToDeleteSeries: "無法刪除系列。",
    failedToDeleteTrack: "無法刪除音軌。",
    failedToDeleteXRayCard: "無法刪除 X光卡片。",
    failedToGenerateAiSubtitles: "無法產生人工智能字幕。",
    failedToImportShortVideo: "無法匯入短片影片。",
    failedToLoadStudioApiData: "無法載入工作室應用程式介面資料。",
    failedToLoadStudioManagementData: "無法載入工作室管理資料。",
    failedToModerateComment: "無法審核留言。",
    failedToModerateDanmaku: "無法審核彈幕。",
    failedToPrepareVideoDraft: "無法準備影片草稿。",
    failedToProcessGalleryVideo: "無法處理圖庫影片。",
    failedToProcessSuggestion: "無法處理建議。",
    failedToProcessXRaySuggestion: "無法處理 X光建議。",
    failedToPublishPost: "無法發布貼文。",
    failedToReachWebhookEndpointCheck: "無法連接網路鉤子端點（請檢查跨來源資源共用／伺服器連線）。",
    failedToReadVideoFileMetadata: "無法讀取影片檔案中繼資料。",
    failedToRejectContribution: "無法拒絕投稿。",
    failedToReorderCards: "無法重新排序卡片。",
    failedToRevokeApiKey: "無法撤銷應用程式介面金鑰。",
    failedToRevokeWebhook: "無法撤銷網路鉤子。",
    failedToRollbackToBaseline: "無法回復至基準。",
    failedToRotateApiKey: "無法輪換應用程式介面金鑰。",
    failedToRotateWebhookSecret: "無法輪換網路鉤子密鑰。",
    failedToRunPreFlightQa: "無法執行起飛前品質保證媒體分析。",
    failedToSaveABExperiment: "無法儲存 A/B 實驗。",
    failedToSaveInteractiveEvent: "無法儲存互動活動。",
    failedToSaveLyrics: "無法儲存歌詞。",
    failedToSaveReleaseSchedule: "無法儲存發布排程。",
    failedToSaveShortRecording: "無法儲存短片錄製。",
    failedToSaveVideoChanges: "無法儲存影片變更。",
    failedToSaveXRayCard: "無法儲存 X光卡片。",
    failedToSaveXRayEdit: "無法儲存 X光編輯。",
    failedToSubmitAppeal: "無法提交申訴。",
    failedToTriggerWebhookEvent: "無法觸發網路鉤子事件。",
    failedToUpdateExperimentStatus: "無法更新實驗狀態。",
    failedToUpdateStatus: "無法更新狀態。",
    failedToUpdateWebhookStatus: "無法更新網路鉤子狀態。",
    failedToUploadTrack: "無法上傳音軌。",
    failedToUploadVideoFile: "無法上傳影片檔案。",
    filterAnalyticsVideo: "篩選數據分析影片",
    filterAttachedTracksList: "篩選已附加音軌清單",
    filterLanguages: "篩選語言…",
    filterThumbnailTranslationsList: "篩選縮圖翻譯清單",
    filterTracks: "篩選音軌…",
    filterVideoType: "篩選影片類型",
    filterVisibility: "篩選可見度",
    filters: "篩選",
    fixSuggestion: "修正建議：",
    flip: "翻轉",
    forward1Second: "前進 1 秒",
    frameLoopCapture: "畫面與循環擷取",
    frameSamplingUnsupportedCorsBlocked: "不支援畫面取樣／跨來源資源共用已封鎖",
    generatingThumbnailSprite: "正在產生縮圖與精靈圖…",
    goLive: "開始直播",
    h: "小時",
    heart: "喜歡",
    hidden: "隱藏",
    hideDraft: "隱藏草稿",
    homeCardPreview: "首頁卡片預覽",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "我已檢閱下方非嚴重警告，仍希望允許發布此影片。",
    importLrcVttFileToPreview: "匯入 .LRC／.VTT 檔案以預覽",
    impressions: "曝光：",
    inClientWebviewSpaModeHttp: "在用戶端網頁檢視／SPA 模式中，對外部端點的 HTTP POST 傳送使用直接 fetch，並受目的地端點跨來源資源共用政策約束。在 Cloud Functions 部署中，傳送會以伺服器對伺服器方式執行，不受跨來源資源共用限制。",
    inVideoCards: "影片內卡片",
    indonesianDubbing: "印尼文配音",
    integrationNameEGObsAutomation: "整合名稱（例如 OBS 自動化）",
    interactiveEventSaved: "互動活動已儲存！",
    interactiveTimelineEditor: "互動時間軸編輯器",
    interactiveVideoBranchingQuizPoll: "互動影片（分支、測驗、投票）",
    interactiveVideoAnalytics: "互動影片數據分析",
    intro: "片頭",
    invalidFile: "無效的檔案。",
    invalidShortVideoFormat: "無效的短片影片格式。",
    isThisVideoMadeForKids: "這部影片是為兒童製作的嗎？（必填）",
    issueApiKey: "發行應用程式介面金鑰",
    jumpSec: "跳轉（秒）",
    kuroAnalytics: "庫羅數據分析",
    kurotubeCreator: "庫羅影片創作者",
    kurotubeCreatorChannel: "庫羅影片創作者頻道。",
    kurotubeGuest: "庫羅影片訪客",
    kurotubeStudioEncounteredAnError: "庫羅影片工作室發生錯誤",
    kurotubeStudioManagementTools: "庫羅影片工作室管理工具",
    kurotubeStudioModes: "庫羅影片工作室模式",
    kurotubeStudioOnlyDisplaysRealMetrics: "庫羅影片工作室只顯示您觀看次數、觀看時間、留言和訂閱的真實指標。上傳並觀看您的影片以開始記錄遙測資料。",
    kurotubeZoneCategory: "庫羅影片專區／類別",
    last30Days: "過去 30 天",
    last7Days: "過去 7 天",
    last90Days: "過去 90 天",
    lastUsed: "上次使用：",
    licenseDistributionRights: "授權與分發權利",
    lighting: "燈光",
    likes: "個喜歡",
    limit: "上限",
    liveAudio: "直播音訊",
    liveInteractionModerationSyncedSettings: "直播互動與審核（同步設定）",
    liveReadinessPremiereSchedule: "直播就緒與首播排程",
    liveStreamingStatus: "直播狀態",
    liveTelemetryStatisticalVerdict: "即時遙測與統計判定",
    location: "地點",
    locationContentZone: "地點與內容專區",
    locationZone: "地點 • 專區",
    lyricsJapanese: "歌詞（日文）",
    lyricsContentOrFileIsEmpty: "歌詞內容或檔案為空。",
    lyricsLabelEGRomajiEnglish: "歌詞標籤（例如羅馬拼音＋英文翻譯）",
    lyricsLanguage: "歌詞語言",
    lyricsTrackLabel: "歌詞音軌標籤",
    madeForKids: "為兒童製作",
    madeSpecificallyForKids: "專門為兒童製作",
    mainThumbnail: "主要縮圖",
    manageContentPlaylists: "管理內容與播放清單",
    manageInteractionsCollaboration: "管理互動與協作",
    manageSha256HashedApiKeys: "管理 SHA-256雜湊應用程式介面金鑰、受速率限制的 REST 端點，以及 HMAC-SHA256簽署的網路鉤子。",
    manageStudio: "管理工作室",
    markAsInstrumentalTrackFor1: "標示為伴奏音軌（用於一鍵卡拉確定模式）",
    markAsSpoilerFollowsSpoilerGuard: "標示為劇透（遵循劇透防護規則）",
    markClipAsSpoiler: "將剪輯標示為劇透",
    markThisVideoAsGreatFor: "將此影片標示為適合使用學習模式、字幕單字擷取與逐行循環來練習語言。",
    markVideoAsSpoilerHeavy: "將影片標示為重劇透",
    max3ThumbnailVariants2Title: "最多 3 個縮圖變體與 2 個標題變體 • 95% Z 檢定顯著性＋留存護欄",
    maxRetries: "重試上限：",
    mediaMetadataCheckBeforePublishing: "發布前媒體與中繼資料檢查",
    mentionChannel: "提及頻道",
    messageCannotBeEmpty: "訊息不可為空。",
    mic: "麥克風",
    microphoneMuted: "麥克風已靜音",
    minSamplesVariant: "每變體最小樣本數：",
    moderationWarning: "審核警告",
    more: "更多",
    moveDown: "向下移動",
    moveUp: "向上移動",
    moveZone: "移動專區",
    mp4WebmMovOrMkvAutomatically: "MP4、WEBM、MOV 或 MKV • 自動開啟「新增詳細資訊」畫面",
    multiPartSeries: "多集系列",
    mute: "靜音",
    muted: "已靜音",
    myVideoContainsPaidPromotion: "我的影片包含付費宣傳",
    newApiKeyShownOnceOnly: "新應用程式介面金鑰（僅顯示一次）",
    newEpisodeDraftViaApi: "透過應用程式介面建立的新集數草稿",
    newPlaylistName: "新播放清單名稱",
    newPlaylistVisibility: "新播放清單可見度",
    newSeries: "新系列",
    newShort: "新短片",
    newUpdateFromKurotubeStudio: "來自庫羅影片工作室的新更新！",
    newUpload: "新上傳",
    newUploadsAndInteractionsAreDisabled: "新上傳與互動已停用，直到管理員核准你的申訴。",
    newVideo: "新影片",
    noActiveABExperimentsYet: "尚無啟用的 A/B 實驗。請在「我的影片」中開啟影片編輯器以開始變體測試。",
    noApiKeysYetCreateYour: "尚無應用程式介面金鑰。請在上方建立您的第一個金鑰以存取創作者 REST 端點。",
    noChaptersYetClickAddChapter: "尚無章節。請按一下「新增章節」以分割影片片段。",
    noCommentsOnYourVideosYet: "你的影片尚無留言。",
    noCommunityPostsForYourChannel: "你的頻道尚無社群貼文。",
    noCommunityXRaySuggestionsAwaiting: "沒有等待審核的社群 X光建議。",
    noCompletePlaybackSessionsYetTo: "尚無完整的播放工作階段可建立留存曲線。請在觀看頁面上觀看你的其中一部影片幾秒鐘以記錄真實樣本。",
    noDanmakuOnYourVideosYet: "你的影片尚無彈幕。",
    noEndScreenVideoRecommendationsYet: "尚無片尾畫面影片推薦。",
    noIncomingContributionsForYourVideos: "你的影片尚無收到的投稿。",
    noInteractiveCardsScheduledAtAny: "任何時間戳記尚無排程的互動卡片。",
    noInteractiveEventsDecisionQuizPoll: "尚無互動活動（決策／測驗／投票）或觀眾回應紀錄。",
    noInteractiveEventsYet: "尚無互動活動。",
    noMatchingChannelsFound: "找不到相符的頻道。",
    noPlaylistsYetCreateYourFirst: "尚無播放清單。請在下方建立你的第一個播放清單。",
    noPremiereSchedulesYet: "尚無首播排程",
    noRealAnalyticsDataYet: "尚無真實數據分析資料",
    noSavedPlaylistsYet: "尚無已儲存的播放清單。",
    noSessionRecordsInThisCategory: "此類別中尚無工作階段紀錄。",
    noValidLyricsTimestampsFoundUse: "找不到有效的歌詞時間戳記（請使用 LRC [mm:ss.xx] 或 VTT 格式）。",
    noValidSubtitleTimeCuesFound: "找不到有效的字幕時間提示（支援 VTT、SRT、ASS）。",
    noVideosInThisFilter: "此篩選條件中沒有影片",
    noVideosOnThisChannelYet: "此頻道尚無影片",
    noWebhookEventDeliveriesYet: "尚無網路鉤子事件傳送紀錄。",
    noXRayCardSuggestionsSubmitted: "你的影片尚無提交的 X光卡片建議。",
    noXRayCardsForThis: "此影片尚無 X光卡片。",
    noItIsNotMadeFor: "否，不是為兒童製作",
    nodeJsExpressWebhookHmacSha256: "Node.js／Express 網路鉤子 HMAC-SHA256驗證",
    nonCriticalWarningsAcknowledgedVideoIs: "非嚴重警告已確認。影片已可發布。",
    officialAnimatedSeries: "官方動畫系列。",
    on: "開啟",
    onlyAdminsOrModeratorsCanExecute: "只有管理員或版主可以執行審核操作。",
    onlyAdminsOrModeratorsCanProcess: "只有管理員或版主可以處理申訴。",
    onlyTheSha256HashIs: "資料庫中只儲存 SHA-256雜湊值。如果遺失，請輪換金鑰。",
    openAnyVideoInTheContent: "在「內容」或「編輯與音軌」分頁中開啟任何影片，然後將可見度設為「排程／首播」。",
    openQa: "開啟品質保證",
    openWaitingRoom: "開啟等候室",
    option: "選項",
    optionalImageUrlHttpsOr: "選填圖片網址（https://... 或 ./...）",
    optionalLinkHttpsOrWatch: "選填連結（https://... 或 /watch/...）",
    orient: "方向",
    originalVideoLanguage: "原始影片語言",
    paidPromotionBrand: "付費宣傳與品牌",
    pasteYourBearerApiKeyKrt: "貼上您的 Bearer 應用程式介面金鑰（krt_live_...）",
    pathsCompleted: "條路徑已完成",
    pause: "暫停",
    paused: "已暫停",
    percentageOfViewersRetainedUpTo: "根據真實播放樣本，截至每個時間戳記的觀眾留存百分比。",
    personalizedAdsCertainFeaturesWillBe: "個人化廣告與某些功能將因兒童安全而受限制。",
    pick: "挑選",
    pickAQuickPhotoOrUpload: "挑選快速相片或從圖庫上傳：",
    pickDeviceVideo: "挑選裝置影片",
    pickVideoFromGalleryDeviceStorage: "從圖庫／裝置儲存空間挑選影片",
    playlistCreated: "播放清單已建立",
    playlistDeleted: "播放清單已刪除",
    playlistNameEGEpisodes1: "播放清單名稱（例如第 1–12 集合集）",
    playlistNameEGFavoriteAnime: "播放清單名稱（例如 2026 年最愛動畫）",
    playlistTitleCannotBeEmpty: "播放清單標題不可為空。",
    playlistVisibility: "播放清單可見度",
    pleaseSignInFirstToAccess: "請先登入以存取庫羅影片工作室。",
    pleaseWriteYourAppealReasonFirst: "請先寫下你的申訴原因。",
    poll: "投票",
    pollOptions: "投票選項",
    popularChoicePaths: "熱門選擇路徑：",
    post: "貼文",
    postAttachment: "貼文附件",
    postDeleted: "貼文已刪除",
    practice: "練習",
    practiceMode: "練習模式",
    preFlightQaAnalysisCancelledVideo: "起飛前品質保證分析已取消。影片草稿保持安全。",
    preFlightQaCompletedWithSome: "起飛前品質保證已完成，但有一些非嚴重警告。",
    preFlightQaReady: "起飛前品質保證已就緒",
    prePublishPreFlightQa: "發布前起飛前品質保證",
    premiereVideosFeatureACountdownWaiting: "首播影片在播放開始前設有倒數等候室和即時聊天。",
    premieresScheduledReleases: "首播與排程發布",
    preparingAddDetailsScreen: "正在準備「新增詳細資訊」畫面…",
    preparingThumbnails: "正在準備縮圖…",
    preview: "預覽",
    previewFrom: "預覽來源",
    primaryThumbnailDefault: "主要縮圖（預設）",
    private: "私人",
    privateVideoDraftTitle: "私人影片草稿標題",
    privateDraft: "私人／草稿",
    proposer: "提案者：",
    public: "公開",
    public_2: "公開",
    publicCommunityCircleFeed: "公開 • 社群與圈子動態",
    publishClip: "發布剪輯",
    publishPost: "發布貼文",
    publishVideosToCompareReleaseHour: "發布影片以比較發布時段的成效。",
    published: "已發布",
    publishing: "發布中…",
    qaReportIsStaleReRun: "品質保證報告已過時 • 發布前請重新執行",
    questionOrInteractiveChoicePrompt: "問題或互動選擇提示…",
    queueHistory: "佇列與歷史記錄",
    quizAccuracy: "測驗正確率：",
    quizAnswerExplanationShownAfterViewer: "觀眾回答後顯示的測驗答案說明…",
    quotaOnDeviceProcessing: "配額與裝置上處理",
    range: "範圍",
    range15180Seconds: "範圍 15–180 秒",
    rateLimitErrorSchemaWebhookHmac: "速率限制、錯誤結構描述與網路鉤子 HMAC 驗證",
    reRunQa: "重新執行品質保證",
    readyToEditDetails: "已可編輯詳細資訊",
    readyToSaveOnUploadSave: "已可在上傳／儲存時儲存",
    realMultiViewerLiveStreamingIs: "在此本機網頁檢視環境中並未模擬或偽造真實多觀眾直播，因為即時訊息傳輸協定／HLS 或 WebRTC 廣播需要外部擷取伺服器和 SFU／CDN。",
    realTimeAnalytics: "即時數據分析",
    realTimeDanmaku: "即時彈幕",
    realTimeTimelineReactions: "即時時間軸反應",
    reason: "原因：",
    recentContent: "近期內容",
    recommendedProductionIntegrationOptions: "建議的製作整合選項：",
    recordingOutputIsEmptyMakeSure: "錄製輸出為空。請確保相機已啟用，或從圖庫匯入影片。",
    redeliverySucceeded: "重新傳送成功！",
    refreshAnalytics: "重新整理數據分析",
    regardlessOfYourLocationYouAre: "無論您身在何處，您在法律上都必須遵守《兒童線上隱私保護法》（COPPA）與庫羅影片社群守則。",
    regardlessOfYourLocationYouRe: "無論您身在何處，您在法律上都必須遵守《兒童線上隱私保護法》（COPPA）。請告訴我們您的內容是否為兒童製作。",
    regularVideo: "一般影片",
    releaseScheduleAddedToCalendar: "發布排程已新增至行事曆！",
    reload: "重新載入",
    reloadStudio: "重新載入工作室",
    remixCreation: "混音建立",
    removeAudio: "移除音訊",
    removeFromQueue: "從佇列中移除",
    removeImage: "移除圖片",
    removePoll: "移除投票",
    replace: "取代",
    reportNotFound: "找不到檢舉。",
    reselectFile: "重新選擇檔案",
    responses: "則回應",
    restrictCertainChatFeaturesPerCoppa: "依 COPPA 政策限制某些聊天功能",
    resume: "繼續",
    retouch: "修飾",
    retry: "重試",
    retryFailed: "重試失敗。",
    retryAfterWaitSecondsWhenHttp: "Retry-After：當傳回 HTTP 429 RATE_LIMITED 時等待的秒數",
    reviewCommunitySubtitlesDubbingAndX: "在發布至觀看頁面之前，先審核社群字幕、配音和 X光資訊卡建議。",
    reviewerNote: "審核者備註：",
    revoked: "已撤銷",
    rollbackBaseline: "回復基準",
    rotate: "旋轉",
    rotateSecret: "輪換密鑰",
    rtcpeerconnectionAvailable: "RTCPeerConnection 可用",
    runABTest: "執行 A/B 測試",
    running: "執行中…",
    s: "秒",
    savePublishCard: "儲存並發布卡片",
    savePublishLyricsTrack: "儲存並發布歌詞音軌",
    saveCardChanges: "儲存卡片變更",
    saveDraft: "儲存草稿",
    saveNewSeries: "儲存新系列",
    savePlaylist: "儲存播放清單",
    savePrivateDraft: "儲存私人草稿",
    saveSchedule: "儲存排程",
    saveSettings: "儲存設定",
    saveThisVideoToYourChannel: "將此影片儲存至你的頻道播放清單合集或系列",
    saveWebhook: "儲存網路鉤子",
    sceneContextDescription: "場景背景說明…",
    schedulePremiere: "排程與首播",
    scheduleEpisodeRelease: "排程集數發布",
    scheduleLatestVideoAsPremiere: "將最新影片排程為首播",
    scheduleNotSet: "未設定排程",
    scheduled: "已排程",
    scheduledReleaseTime: "排程發布時間",
    scheduledReleaseTime_2: "排程發布時間",
    sdhDeafHohSfxSpeakers: "聽障字幕（聾人／聽障：[SFX] 與說話者）",
    sdhTracksMustBeOfType: "聽障字幕音軌的類型必須為字幕。",
    searchAiCaptionTargetLanguage: "搜尋人工智能字幕目標語言…",
    searchOrTypeCityCountryE: "搜尋或輸入城市／國家（例如東京，日本）",
    searchVideoTitleOrZone: "搜尋影片標題或專區…",
    searchingChannels: "正在搜尋頻道…",
    seasonsFor: "季（系列：",
    sec: "秒",
    second: "秒",
    secondsBeforeEnd: "結束前的秒數",
    select916ShortsVideo: "選取 9:16 短片影片",
    selectASeasonAndVideoFirst: "請先選取一個季和一部影片。",
    selectAValidScheduledBroadcastTime: "請選取有效的排程播出時間。",
    selectAnImageFilePngJpg: "請選取圖片檔案（PNG／JPG／WebP）作為縮圖。",
    selectAnImageFilePngJpg_2: "請選取圖片檔案（PNG／JPG／WebP）作為縮圖翻譯。",
    selectAtLeastOneValidApi: "請至少選取一個有效的應用程式介面權限範圍。",
    selectAtLeastOneWebhookEvent: "請至少選取一個網路鉤子事件類型。",
    selectAudience: "選取觀眾",
    selectFiles: "選取檔案",
    selectHd169VideoFile: "從裝置選取高清／16:9 影片檔案",
    selectLanguageForThumbnailTranslation: "選取縮圖翻譯的語言",
    selectManually: "手動選取",
    selectMultiPartEpisodes: "選取多集集數",
    selectRemovedVideo: "選取已移除的影片",
    selectRestEndpoint: "選取 REST 端點",
    selectVideoFile: "選取影片檔案",
    selectVideoFilesToUpload: "選取要上傳的影片檔案",
    selected: "已選取",
    seriesDeleted: "系列已刪除。",
    seriesId: "系列識別碼",
    seriesTitleEGAzureHorizon: "系列標題（例如 Azure Horizon）",
    sessions: "個工作階段",
    setAsPremiere: "設為首播",
    setTitleVisibilityAndAudienceCompliance: "設定標題、可見度與觀眾合規",
    setUpPremiereCountdown: "設定首播倒數",
    shareLatestEpisodeAnnouncementsOrGreet: "分享最新集數公告或向你的粉絲打招呼…",
    shareStreamLink: "分享串流連結",
    shortSeriesSynopsis: "簡短系列簡介…",
    shortsVertical916: "短片（直式 9:16）",
    shortsVideoDuration: "短片影片長度",
    shortsVideoDurationSlider15To: "短片影片長度滑桿 15 到 180 秒",
    show: "顯示",
    showComment: "顯示留言",
    showCountdownLiveChatRoomBefore: "在影片播放前顯示倒數與即時聊天室。",
    showDanmaku: "顯示彈幕",
    showDislikeCount: "顯示不喜歡數",
    showLess: "顯示較少",
    shownWhenAViewerSLanguage: "在觀眾的語言沒有在地化縮圖時顯示。",
    sign: "手語",
    signInNow: "立即登入",
    signInToDeleteVideos: "登入以刪除影片。",
    signInToKurotubeStudio: "登入庫羅影片工作室",
    signInToManageUploadQueues: "登入以管理上傳佇列、影片內容、留存數據分析和頻道首播。",
    signInToSubmitAnAppeal: "登入以提交申訴。",
    signLanguageInterpreterPip: "手語翻譯員（子母畫面）",
    signLanguageTracksMustBeOf: "手語音軌的類型必須為影片。",
    someTracksFailedToUpload: "部分音軌上傳失敗。",
    splitEpisodeSegmentsSoViewersCan: "分割集數片段，讓觀眾可以跳至關鍵時刻",
    standardDubbingAudio: "標準配音／音訊",
    standardKurotubeLicense: "標準庫羅影片授權",
    standardSubtitles: "標準字幕",
    standardVideoVersion: "標準影片版本",
    start: "開始",
    startSeconds: "開始（秒）",
    startPart: "開始部分",
    startTimeForChapter: "章節開始時間",
    stop: "停止",
    stopPracticeMode: "停止練習模式",
    stopShortsRecording: "停止短片錄製",
    storageUsed: "已使用的儲存空間：",
    studioComplianceQuality: "工作室合規與品質",
    studyFriendly: "適合學習",
    studyFriendly_2: "適合學習",
    submitModerationAppeal: "提交審核申訴",
    subtitleFileIsEmpty: "字幕檔案為空。",
    subtitleLabel: "字幕標籤",
    subtitleLabelAutoFilledByLanguage: "字幕標籤（依語言自動填入）",
    subtitleLanguage: "字幕語言",
    subtitlesVttSrtAssAiCaptions: "字幕（VTT／SRT／ASS）與人工智能字幕",
    subtitlesAudio: "字幕與音訊",
    subtitlesLyricsAudioVideo: "字幕、歌詞、音訊與影片",
    suchAsPaidProductPlacementSponsorships: "例如付費產品置入、贊助或代言。",
    syncedLyricsKaraokeLrcEnhancedLrc: "同步歌詞與卡拉確定（LRC／增強版 LRC／VTT）",
    tapUploadAboveToSelectA: "點按上方的「上傳」以選取影片並完成其發布詳細資訊。",
    targetAiSubtitleLanguage: "目標人工智能字幕語言",
    tellViewersAboutYourVideoTimestamps: "告訴觀眾關於你的影片、時間戳記、製作名單或 #標籤",
    testNewUploadEvent: "測試 new_upload 事件",
    testThumbnailsTitlesWithStatisticalSignificance: "以統計顯著性測試縮圖與標題",
    testTitlesAndThumbnails: "測試標題與縮圖",
    theVideoOwnerDisabledClipCreation: "影片擁有者已停用此影片的剪輯建立功能。",
    thereAreNoActiveWarningsOr: "你的帳號上沒有任何啟用的警告或審核處分。",
    thumbnailSubtitles: "縮圖與字幕",
    thumbnailBUrlData: "縮圖 B 網址／資料",
    thumbnailCUrlData: "縮圖 C 網址／資料",
    thumbnailTranslations: "縮圖翻譯",
    thumbnailVariantC: "縮圖變體 C",
    time: "時間：",
    timestampSeconds: "時間戳記（秒）",
    titleEGFrierenSawanoHiroyuki: "標題（例如 Frieren、澤野弘之 — 原聲音樂）",
    titleThumbnailABExperiment: "標題與縮圖 A/B 實驗",
    titleThumbnailABExperiments: "標題與縮圖 A/B 實驗",
    titleThumbnailRolledBackToBaseline: "標題與縮圖已回復至基準。",
    titleThumbnailOrTrackListChanged: "自上次品質保證報告以來，標題、縮圖或音軌清單已變更。發布前請重新執行品質保證以保持結果準確。",
    to: "至",
    toHelpViewersDiscoverYourVideo: "協助觀眾探索你的影片。",
    topicBroadcastNote: "主題／播出備註",
    totalCalls: "呼叫總數",
    totalDuration: "總長度：",
    totalViews: "總觀看次數",
    trackRemoved: "音軌已移除",
    trackVersionHistory: "音軌版本紀錄",
    unlisted: "不公開",
    unlisted_2: "不公開",
    unpin: "取消置頂",
    unsupportedVideoFormat: "不支援的影片格式。",
    upcomingEpisodeTitle: "即將播出的集數標題",
    upload: "上傳",
    upload1OrMultipleAudioDubs: "上傳 1 個或多個配音",
    upload1OrMultipleVideoDub: "上傳 1 個或多個影片配音音軌",
    upload1OrMultipleVttSrt: "上傳 1 個或多個 VTT／SRT／ASS 檔案",
    uploadFailed: "上傳失敗",
    uploadFormat: "上傳格式",
    uploadFromGallery: "從圖庫上傳",
    uploadNow: "立即上傳",
    uploadSequentialAnimeTutorialEpisodes: "上傳連續的動畫／教學集數",
    uploadVideosViaTheUploadTab: "透過「上傳」分頁上傳影片，以在此處管理詳細資訊、字幕和發布排程。",
    uploadingDetails: "正在上傳詳細資訊…",
    uploadingVideo: "正在上傳影片…",
    uploadsAreAutomaticallyPausedBecauseUpload: "上傳已自動暫停，因為「僅透過無線網絡上傳」模式已啟用。",
    uploadsAreSplitInto256Kb: "上傳會分割為 256 KB 區塊，以便在中斷連線時安全續傳。縮圖候選項目和搜尋精靈圖會在開啟「新增詳細資訊」畫面之前直接在裝置上擷取。",
    usage: "用量：",
    useTheEditButtonOnEach: "使用每部影片上的編輯按鈕來管理可見度、觀眾 COPPA、標題 @頻道提及、付費宣傳、時間軸章節、人工智能字幕和片尾畫面。",
    useTheSliderOrLeftRight: "使用滑桿或左／右方向鍵在標記上移動秒數。",
    userIsNotAuthenticated: "使用者未驗證。",
    userNotFound: "找不到使用者。",
    variantBThumbnail: "變體 B 縮圖",
    variantBTitleMax2Title: "變體 B 標題（標題變體總數上限 2 個）",
    versionHistory: "版本紀錄",
    viaInviteLinkOnly: "僅透過邀請連結",
    videoCards: "影片卡片",
    videoChapters: "影片章節",
    videoDeleted: "影片已刪除",
    videoDescriptionUpTo10000Characters: "影片說明上限 10000 字元",
    videoDetailsUploadedSaved: "影片詳細資訊已上傳並儲存",
    videoDubbingTrackLanguageVersion: "影片配音音軌／語言版本",
    videoDubbingTrackLanguage: "影片配音音軌語言",
    videoDubbingTracks: "影片配音音軌",
    videoFrameOptions: "影片畫面選項",
    videoFrameSampling: "影片畫面取樣",
    videoLocation: "影片地點",
    videoMoodVibeMoodDiscovery: "影片心情／氛圍（心情探索）",
    videoMoodSpoilerProtectionAiLanguage: "影片心情、劇透防護、人工智能、語言與標籤",
    videoNotFound: "找不到影片。",
    videoPassedAllPreFlightQa: "影片已通過所有起飛前品質保證檢查！",
    videoPreview: "影片預覽",
    videoReadyCompleteDetailsBeforePublishing: "影片已就緒！發布前請完成詳細資訊。",
    videoRemoval: "影片移除",
    videoSyncOffsetMilliseconds: "影片同步偏移（毫秒）",
    videoTagsCommaSeparatedMax20: "影片標籤（以逗號分隔，最多 20 個）",
    videoTitleIsRequired: "影片標題為必填。",
    videoTitleMustBe100Characters: "影片標題必須在 100 字元以內。",
    videoTrackLabel: "影片音軌標籤",
    videosCommentsCommunityPosts: "影片、留言與社群貼文",
    viewAll: "查看全部",
    viewerClipping: "觀眾剪輯",
    viewerSuggestions: "觀眾建議",
    viewers: "位觀眾",
    views: "次觀看",
    visibility: "可見度",
    warningHistoryAppealStatus: "警告紀錄與申訴狀態",
    warnings: "警告",
    webhookCreatedCopyYourHmacSigning: "網路鉤子已建立。請立即複製您的 HMAC 簽署密鑰。",
    webhookDeliveryLogNotFound: "找不到網路鉤子傳送紀錄。",
    webhookDeliveryLogsMax5Retries: "網路鉤子傳送紀錄（最多5次重試＋死信）",
    webhookEnabled: "網路鉤子已啟用。",
    webhookEndpointUrl: "網路鉤子端點網址",
    webhookEndpointUrlIsInvalidOr: "網路鉤子端點網址無效或已被封鎖。",
    webhookHmacSigningSecretShownOnce: "網路鉤子 HMAC 簽署密鑰（僅顯示一次）",
    webhookName: "網路鉤子名稱",
    webhookNameEGDiscordRelay: "網路鉤子名稱（例如 Discord 中繼）",
    webhookNameCannotBeEmpty: "網路鉤子名稱不可為空。",
    webhookNotFound: "找不到網路鉤子。",
    webhookRevoked: "網路鉤子已撤銷。",
    webhookSigningSecretRotated: "網路鉤子簽署密鑰已輪換。",
    webhooksOkDlq: "網路鉤子（正常／死信）",
    webvttStoredInBlob: "WebVTT 已儲存在 blob 中。",
    whatAreYouWorkingOnShare: "你在做什麼？分享剪輯、投票或你的最新發布…",
    winningVariantAppliedToVideo: "優勝變體已套用至影片！",
    writeAClearRejectionReasonFor: "為投稿者寫下清楚的拒絕原因…",
    writeAMessageOrAttachA: "請先撰寫訊息或附加相片／影片。",
    writeFullEpisodeSynopsisKeyChapter: "撰寫完整集數大綱、關鍵章節時間戳記、音樂製作名單、參考連結，或 @提及合作頻道…",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery：<event_id>（用作冪等鍵）",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit：應用程式介面金鑰每分鐘的最大請求數",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining：目前時段的剩餘配額",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-重設：配額重設的 Epoch 秒數",
    xRayCardCategory: "X光卡片類別",
    xRayCardEditedPublished: "X光卡片已編輯並發布。",
    xRayCardUpdated: "X光卡片已更新。",
    xRayInfoCards: "X光資訊卡",
    xRayInfoCardsCommunitySuggestions: "X光資訊卡與社群建議",
    xRayPublishStatus: "X光發布狀態",
    xRaySuggestionEditedPublished: "X光建議已編輯並發布。",
    xRaySuggestions: "X光建議",
    yesItIsMadeForKids: "是，是為兒童製作",
    youCanChoose1ImageFor: "你可以為所選語言選擇 1 張圖片，或選取多個命名為 ",
    youDoNotHaveAnySeries: "你尚無任何系列。請在上方建立你的第一個系列！",
    youDoNotHavePermissionTo: "你無權刪除此影片。",
    youDoNotHavePermissionTo_2: "你無權編輯此影片。",
    yourAccountIsSuspendedBanned: "你的帳號已被停權（封鎖）",
    zone: "專區：",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " 個帳號可管理示範資料產生器、審核、使用者意見回饋與安全性。",
    demoBadgeOnCards: "\"DEMO\" 卡片徽章",
    demoBadgeShown: "\"DEMO\" 徽章已顯示。",
    demoFiles: "/示範/ 檔案",
    accessDeniedAdminOnly: "拒絕存取 • 僅限管理員",
    accountAppeal: "帳號申訴",
    accountBanLifted: "帳號封鎖已解除。",
    actionReasonNoteForWarningBan: "處置原因備註（警告／封鎖）…",
    active: "啟用中",
    actor: "執行者：",
    addHomeBanner: "新增首頁橫幅",
    addShopItemVirtualCoins: "新增商店商品（虛擬金幣）",
    adminConsole: "管理員主控台",
    adminPermissionRequired: "需要管理員權限",
    allDemoDocuments: "所有示範文件",
    andThe: "和",
    appealApprovedAccountContentRestored: "申訴已核准，帳號／內容已還原。",
    appealRejected: "申訴已拒絕。",
    approve: "核准",
    approvedByAdmin: "已由管理員核准",
    auto: "自動",
    avatarFrame: "頭像框",
    badgeEGNew: "徽章（例如 NEW）",
    badgeLabel: "徽章標籤",
    banAccount: "封鎖帳號",
    banned: "已封鎖",
    bannerDeleted: "橫幅已刪除。",
    banners: "橫幅",
    bannersList: "橫幅清單",
    browser: "瀏覽器：",
    coinPrice: "金幣價格",
    coinReward: "金幣獎勵",
    coinShopItemAdded: "金幣商店商品已新增！",
    coins: "金幣",
    consumableItem: "消耗品",
    cosmeticItemName: "外觀商品名稱…",
    create5FeaturedCreatorChannelsKagero: "建立5個精選創作者頻道（Kagero Renderworks、Hibiki Soundcraft、Pelagic & Polar、Vektor Optik Lab、Sinema Senja Archive）、14支原創影片（360p–4K、24–240 幀/秒）、12部短片、可選配音、VTT 字幕、章節與彈幕。",
    createSeasonalEvent: "建立季節活動",
    daily: "每日",
    dailyCheckIn: "每日簽到",
    danmakuStyle: "彈幕樣式",
    deleteText: "刪除",
    deleteAll: "全部刪除",
    deleteAllDemo: "刪除全部示範",
    deleteAllDemoData: "刪除全部示範資料？",
    deleteDemo: "刪除示範",
    demoChannels: "示範頻道",
    demoDataGenerationCancelled: "示範資料產生已取消。",
    demoDataStatus: "示範資料狀態",
    demoSeederQuickUploadModerationFeedback: "示範資料產生器、快速上傳、審核、意見回饋與安全性。",
    demoVideos: "示範影片",
    description: "說明",
    device: "裝置：",
    durationDays: "期間（天）",
    eventAccentColor: "活動強調色",
    eventDeleted: "活動已刪除。",
    event: "活動：",
    evidence: "證據：",
    exampleKurotubeEpisode1Teaser: "範例：庫羅影片第 1 集預告",
    excluded: "已排除。",
    expReward: "經驗值獎勵",
    failedToAddShopItem: "新增商店商品失敗。",
    failedToApproveAppeal: "核准申訴失敗。",
    failedToApproveVideo: "核准影片失敗。",
    failedToBanTargetAccount: "封鎖目標帳號失敗。",
    failedToDeleteBanner: "刪除橫幅失敗。",
    failedToDeleteDemoData: "刪除示範資料失敗。",
    failedToDeleteEvent: "刪除活動失敗。",
    failedToDeleteMission: "刪除任務失敗。",
    failedToDeleteReportTarget: "刪除檢舉目標失敗。",
    failedToDeleteShopItem: "刪除商店商品失敗。",
    failedToDeleteVideo: "刪除影片失敗。",
    failedToDismissReport: "駁回檢舉失敗。",
    failedToHideVideo: "隱藏影片失敗。",
    failedToPopulateDemoData: "填入示範資料失敗。",
    failedToRejectAppeal: "拒絕申訴失敗。",
    failedToSaveBanner: "儲存橫幅失敗。",
    failedToSaveEvent: "儲存活動失敗。",
    failedToSaveMission: "儲存任務失敗。",
    failedToSendWarning: "傳送警告失敗。",
    failedToUpdateBadgeSetting: "更新徽章設定失敗。",
    failedToUpdateBannerStatus: "更新橫幅狀態失敗。",
    failedToUpdateEventStatus: "更新活動狀態失敗。",
    failedToUpdateFeedbackStatus: "更新意見回饋狀態失敗。",
    failedToUpdateItemStatus: "更新商品狀態失敗。",
    failedToUpdateMissionStatus: "更新任務狀態失敗。",
    failedToUpdateUserBanStatus: "更新使用者封鎖狀態失敗。",
    failedToUploadVideo: "上傳影片失敗。",
    featured: "精選",
    featuredContentCuratedByKurotubeAdmins: "由庫羅影片管理員精選的內容。",
    feedback: "意見回饋",
    feedbackBugReportsInbox: "意見回饋與錯誤回報收件匣",
    feedbackScreenshotAttachment: "意見回饋螢幕截圖附件",
    fillDemoData: "填入示範資料",
    folderWillBeDeletedYourReal: "資料夾將被刪除。你的真實影片仍安全無虞。",
    followChannel: "追蹤頻道",
    hide: "隱藏",
    highlightTitle: "精選標題…",
    home: "首頁",
    homeBannerAdded: "首頁橫幅已新增。",
    ifEmptyAFrameIsAutomatically: "若留空，將自動從影片擷取一幀。",
    imageUrlOptional: "圖片網址（選填）",
    items: "項目",
    kuroOutfit: "庫羅服裝",
    kurotubeAdminPanel: "庫羅影片管理員面板",
    limitedSeasonalEvents: "限定季節活動",
    loadingAnalyticsSummary: "正在載入分析摘要…",
    manageMissions: "管理任務",
    markAsShort916: "標記為短片（9:16）",
    markAsSpoilerHeavy: "標記為重度劇透",
    markDemoVideosOnTheFeed: "在動態中標記示範影片。",
    markResolved: "標記為已解決",
    markReviewed: "標記為已審閱",
    mediaSize: "媒體大小",
    minLevel: "最低等級",
    missionDeleted: "任務已刪除。",
    missionTitleEGWatch5: "任務標題（例如：觀看 5 支動畫影片）…",
    moderation: "審核",
    newMissionAdded: "新任務已新增！",
    noAppealsSubmittedYet: "尚無提交的申訴。",
    noBannersSavedYet: "尚無儲存的橫幅。",
    noMatchingAuditLogEntriesYet: "尚無符合的稽核記錄。",
    noNonDemoAccountsRegisteredYet: "尚無註冊的非示範帳號。",
    noReportsMatchThisFilter: "沒有符合此篩選條件的檢舉。",
    noSeasonalEventLinkGeneral: "無季節活動連結（一般）",
    noUserFeedbackMatchesTheFilter: "沒有符合篩選條件的使用者意見回饋。",
    noVideosInDatabaseYet: "資料庫中尚無影片。",
    oneTime: "一次性",
    openOnly: "僅開啟",
    openReports: "待處理檢舉",
    or: "或",
    originalVideoSourcesOfflineFallback: "原始影片來源與離線備援",
    password: "密碼：",
    pending: "待處理",
    phase: "階段：",
    play: "播放",
    postComment: "發表留言",
    previewToken: "預覽權杖",
    profileTheme: "個人檔案主題",
    publishVideo: "發布影片",
    quickInitial1VideoTitleUpload: "在工作室第7階段前快速完成1支影片＋標題上傳。",
    quickUploadAdmin: "快速上傳（管理員）",
    readOnlyChronologicalTrailForSign: "登入、雙重驗證、工作階段撤銷與速率限制的唯讀時間順序紀錄。",
    realAnalyticsNonDemo: "真實分析（非示範）",
    realChannels: "真實頻道",
    realVideos: "真實影片",
    reject: "拒絕",
    rejectedByAdmin: "已由管理員拒絕",
    reloadAnalytics: "重新載入分析",
    reportDismissed: "檢舉已駁回。",
    reportsQueue: "檢舉佇列",
    reviewAppeals: "審閱申訴",
    reviewerNote: "審閱者備註…",
    role: "角色：",
    routeZonesAnime: "路徑（/zones/anime）",
    route: "路徑：",
    royaltyFreeVideoCatalog: "免版稅影片目錄",
    safeToReRunWithoutDuplicates: "可安全重跑而不產生重複項目。在工作室（第7階段）上傳真實影片後再刪除示範資料。",
    saveBanner: "儲存橫幅",
    saveMission: "儲存任務",
    searchActionUidUsernameOrSummary: "搜尋動作、UID、使用者名稱或摘要…",
    seasonal: "季節性",
    seasonalEventNameEGWinter: "季節活動名稱（例如：冬季礁湖盛會）…",
    seasonalEventSaved: "季節活動已儲存！",
    security: "安全性",
    securityAuditLogImmutable: "安全性稽核記錄（不可變更）",
    selectAVideoAndEnterA: "請先選取影片並輸入標題。",
    sender: "寄件者：",
    shareVideo: "分享影片",
    shopItemDeleted: "商店商品已刪除。",
    shortEventDescription: "簡短活動說明…",
    shortSubtitle: "簡短副標題…",
    shortVideoSummary: "簡短影片摘要…",
    showingUserFeedbackSubmittedFromSettings: "顯示從設定（S12-04）與說明中心提交的使用者意見回饋。",
    stickerPack: "貼圖包",
    subCategory: "子分類",
    switchAccount: "切換帳號",
    tagsCommaSeparated: "標籤（以逗號分隔）",
    target: "目標",
    targetAccountBanned: "目標帳號已封鎖。",
    targetDeletedTakenDown: "目標已刪除／下架。",
    testAccount: "測試帳號：",
    thisPageIsOnlyAvailableFor: "此頁面僅適用於 ",
    thumbnailOptional: "縮圖（選填）",
    toContinue: "以繼續：",
    toUpdateToTheLatestSeekable: "以更新為最新可搜尋格式。",
    total: "總計",
    type: "類型",
    typeDeleteDemoToConfirm: "輸入 DELETE DEMO 以確認。",
    unban: "解除封鎖",
    until: "直到",
    uploadVideo: "上傳影片",
    userModeration: "使用者審核",
    usesOfficialRoyaltyFreeHttpsStreaming: "使用官方免版稅 HTTPS 串流來源（Wikimedia Commons、Internet Archive、Blender基金會、影片.js），離線時自動備援至本機剪輯。",
    videoApproved: "影片已核准。",
    videoDeleted: "影片已刪除。",
    videoFileMp4Webm: "影片檔案（MP4/WebM）*",
    videoHidden: "影片已隱藏。",
    videoMoodOptional: "影片心情（選填）",
    videoTitle: "影片標題 *",
    videosShorts: "影片與短片",
    videosList: "影片清單",
    views: "觀看次數",
    virtualCoinShop: "虛擬金幣商店",
    warn: "警告",
    warningSentToUser: "警告已傳送給使用者。",
    warnings: "警告：",
    watchMinutes: "觀看分鐘數",
    watchVideos: "觀看影片",
    weekly: "每週",
    zone: "專區",
  },
  accessibility: {
    poseExpressionVariants: "（姿勢／表情變體）",
    aBExperimentsRequire2To: "A/B 實驗需要 2 到 3 個變體。",
    buttonsButtonRippleEffect: "按鈕（按鈕與漣漪效果）：",
    closeDrawer: "關閉抽屜",
    closeDrawer_2: "關閉抽屜",
    closeReactionDuet: "關閉回應合唱",
    closeVoting: "關閉投票",
    dangerButtonClicked: "已點擊危險按鈕！",
    ghostButtonClicked: "已點擊幽靈按鈕！",
    iconbuttonClicked: "已點擊圖示按鈕",
    localAccountVerificationEmailUseThe: "本機帳號驗證信。請使用下方的權杖或按鈕繼續。",
    maximum2TitleVariants: "最多 2 個標題變體。",
    maximum3ThumbnailVariants: "最多 3 個縮圖變體。",
    openAdminPanel: "開啟管理員面板",
    openAnyVideoAndTapThe: "開啟任何影片，點選播放器下方的「學習」按鈕，即可從字幕擷取單字。",
    openAnyVideoPlayerToCreate: "開啟任何影片播放器，即可建立標記語言時間戳記筆記或在搜尋列上標示彩色書籤。",
    openSlideDrawerDemo: "開啟滑動抽屜示範",
    openVoting: "開啟投票",
    outlineButtonClicked: "已點擊外框按鈕！",
    primaryButtonClicked: "已點擊主要按鈕！",
    secondaryButtonClicked: "已點擊次要按鈕！",
    toggle: "切換",
    toggleAllIcons: "切換全部圖示",
    uploadedSintel1080pBlenderOpenMovie: "已上傳：Sintel 1080p Blender 開啟 Movie 評測！",
  },
  routes: {
    applicationError: "應用程式錯誤",
    failedToLoadAdminPanel: "載入管理員面板失敗",
    failedToLoadChannel: "載入頻道失敗",
    failedToLoadCircleDetails: "載入圓圈詳細資料失敗",
    failedToLoadClipDetails: "載入剪輯詳細資料失敗",
    failedToLoadClips: "載入剪輯失敗",
    failedToLoadCommunityCircles: "載入社群圓圈失敗",
    failedToLoadCommunityGuidelines: "載入社群守則失敗",
    failedToLoadContributionsHub: "載入貢獻中心失敗",
    failedToLoadConversation: "載入對話失敗",
    failedToLoadDataInspector: "載入資料檢查器失敗",
    failedToLoadDevMailbox: "載入開發者信箱失敗",
    failedToLoadDigitalWellbeing: "載入數位健康失敗",
    failedToLoadDownloads: "載入下載失敗",
    failedToLoadEmbedPlayer: "載入嵌入播放器失敗",
    failedToLoadFollowing: "載入追蹤中失敗",
    failedToLoadHelpCenter: "載入說明中心失敗",
    failedToLoadHelpTopic: "載入說明主題失敗",
    failedToLoadHistory: "載入歷史記錄失敗",
    failedToLoadHome: "載入首頁失敗",
    failedToLoadKuroReward: "載入庫羅 Reward 失敗",
    failedToLoadKuroShop: "載入庫羅商店失敗",
    failedToLoadKurotubeStudio: "載入庫羅影片工作室失敗",
    failedToLoadKurowrapped: "載入庫羅年度回顧失敗",
    failedToLoadLikedVideos: "載入按讚影片失敗",
    failedToLoadMessages: "載入訊息失敗",
    failedToLoadMyNotes: "載入我的筆記失敗",
    failedToLoadNotifications: "載入通知失敗",
    failedToLoadOnThisDay: "載入「那年今日」回憶失敗",
    failedToLoadPasswordRecovery: "載入密碼復原失敗",
    failedToLoadPasswordReset: "載入密碼重設失敗",
    failedToLoadPlaylists: "載入播放清單失敗",
    failedToLoadPrivacyPolicy: "載入隱私權政策失敗",
    failedToLoadPrivateVault: "載入私人保險庫失敗",
    failedToLoadProfile: "載入個人檔案失敗",
    failedToLoadRegistrationPage: "載入註冊頁面失敗",
    failedToLoadReleaseSchedule: "載入發行時程表失敗",
    failedToLoadSearchResults: "載入搜尋結果失敗",
    failedToLoadSeriesDetails: "載入系列詳細資料失敗",
    failedToLoadSeriesHub: "載入系列中心失敗",
    failedToLoadSettings: "載入設定失敗",
    failedToLoadShorts: "載入短片失敗",
    failedToLoadSignInPage: "載入登入頁面失敗",
    failedToLoadSplitView: "載入分割檢視失敗",
    failedToLoadStudyMode: "載入學習模式失敗",
    failedToLoadStyleGuide: "載入樣式指南失敗",
    failedToLoadTermsOfService: "載入服務條款失敗",
    failedToLoadTopic: "載入主題失敗",
    failedToLoadVideoPlayer: "載入影片播放器失敗",
    failedToLoadVirtualCoinAccount: "載入虛擬金幣帳號失敗",
    failedToLoadWatchLater: "載入稍後觀看失敗",
    failedToLoadZones: "載入專區失敗",
    pageNotFound: "找不到頁面",
  },
  gamification: {
    msg_1StreakShield: "（+1 連續簽到護盾）",
    streakFreezeActive: "（連續簽到凍結已啟用！）",
    buy: "+ 購買",
    buyMore: "+ 購買更多",
    msg_1StreakFreezeCrystal: "+1 連續簽到凍結水晶",
    avatarFrame: "+頭像框",
    msg_1DayMissed1StreakFreeze: "錯過 1 天——1 個連續簽到凍結將於今天自動保護你的連續簽到。",
    accountIsInactiveOrRestricted: "帳號未啟用或受限制。",
    activeBoostsNone: "啟用中的加成：無",
    activity: "活動",
    allLevels: "全部等級",
    alreadyCheckedInToday: "今天已簽到。",
    angry: "生氣",
    autoArmed: "自動啟用",
    avatarPreview: "頭像預覽",
    awesome: "太棒了！",
    badgeUnlocked: "徽章已解鎖！",
    best: "最佳",
    bonusTidalCyanFrame: "獎勵：潮汐青色相框",
    buy_2: "購買",
    buyNow: "立即購買",
    cancelChangeMethod: "取消並變更方式",
    categorySpotlight: "分類精選",
    checkStatusSimulatePaymentSuccess: "檢查狀態／模擬付款成功",
    checkInFailed: "簽到失敗",
    checkedInToday: "今日已簽到",
    claim: "領取",
    claimed: "已領取",
    claiming: "領取中…",
    closeBadgeDetails: "關閉徽章詳細資料",
    closeCelebration: "關閉慶祝",
    closeDialog: "關閉對話框",
    closePreview: "關閉預覽",
    coinsDayCap: "金幣／每日上限",
    common: "普通",
    completeTargetToUnlock: "完成目標以解鎖",
    copied: "已複製！",
    current: "目前",
    d7Grand: "D7 • 盛大",
    dailyCheckIn: "每日簽到",
    dailyCoinCap: "每日金幣上限",
    date: "日期",
    detail: "詳細資料",
    downloadQr: "下載 QR 碼",
    epic: "史詩",
    equip: "裝備",
    equipNow: "立即裝備",
    equipped: "已裝備",
    equippedCosmeticUpdated: "已裝備的外觀已更新！",
    excited: "興奮",
    failedToClaimMission: "領取任務失敗",
    failedToEquipItem: "裝備道具失敗",
    failedToUpdateProfileShowcase: "更新個人檔案展示失敗",
    failedToUseItem: "使用道具失敗",
    filterMonth: "篩選月份",
    fireShot: "火力射擊",
    frame: "相框",
    framePreview: "相框預覽",
    happy: "開心",
    instantQrisAllEWallets: "即時 QRIS（全部電子錢包）",
    insufficientVirtualCoinsBalance: "虛擬金幣餘額不足。",
    itemIsNotAvailableInThe: "此商品不在商店中。",
    itemNotOwnedInInventory: "庫存中未擁有此道具。",
    jealous: "嫉妒",
    kuroInteractive: "庫羅（互動）",
    kuroCostume: "庫羅服裝",
    kuroMascot: "庫羅吉祥物",
    kuroRewardNavigation: "庫羅 Reward 導覽",
    kuroShop: "庫羅商店",
    kuroShopCategories: "庫羅商店分類",
    kuroShopCategoryCarousel: "庫羅商店分類輪播",
    kyuuuTapKuroToChat: "Kyuuu～！點選庫羅來聊天！",
    ledger: "帳本",
    ledgerEntryDetails: "帳本項目詳細資料",
    legendary: "傳說",
    levelUp: "升級！",
    levels06Roadmap: "等級 0–6 路線圖",
    limited: "限定",
    limitedEvent: "限定活動",
    list: "清單",
    locked: "已鎖定",
    love: "喜愛",
    maxLevel: "最高等級",
    minimize: "最小化",
    missed2DaysCheckInRestarts: "錯過 2 天以上——簽到將從第 1 天重新開始。",
    missionNotFound: "找不到任務。",
    missionProgressHasNotReachedThe: "任務進度尚未達到目標。",
    missionRewardHasAlreadyBeenClaimed: "此期間的任務獎勵已領取。",
    mood: "心情",
    needCoins: "需要金幣",
    newPerksUnlocked: "已解鎖新福利：",
    nextItem: "下一個項目",
    noActiveMissions: "沒有進行中的任務",
    noBadgesInThisCategory: "此分類中沒有徽章",
    noMatchingOutfitsOrItemsFound: "找不到符合的服裝或道具。",
    noPublicCatalogVideosFoundYet: "尚無公開目錄影片。",
    noUnlockedBadgesYet: "尚無已解鎖徽章",
    notOwned0x: "未擁有（0x）",
    on: "開啟",
    onlyAdminsCanDeleteCatalogItems: "僅管理員可刪除目錄項目。",
    onlyAdminsCanManageSeasonalEvents: "僅管理員可管理季節活動。",
    onlyAdminsCanModifyMissions: "僅管理員可修改任務。",
    onlyAdminsCanModifyShopItems: "僅管理員可修改商店商品。",
    openKuroBuddy: "開啟庫羅 Buddy",
    outOfStockPurchaseOneFirst: "已售罄。請先在庫羅商店購買一個。",
    owned: "已擁有",
    pet: "摸摸",
    pinned: "已置頂",
    pressFireShotToPreviewLive: "按下 \"Fire Shot\" 以預覽即時飛行的彈幕",
    previewOnProfileCardBackdrop: "在個人檔案卡片背景上預覽",
    previousItem: "上一個項目",
    progress: "進度",
    purchaseFailed: "購買失敗",
    rare: "稀有",
    readyToday: "今日可領",
    recommend: "推薦",
    removeFromShowcase: "從展示中移除",
    rest: "休息",
    rewardsOutfits: "獎勵與服裝",
    sad: "難過",
    scared: "害怕",
    searchLedger: "搜尋帳本…",
    searchOutfitsFramesDanmakuStickers: "搜尋服裝、相框、彈幕、貼圖…",
    selectKuroMood: "選取庫羅心情：",
    serverVerified: "伺服器已驗證",
    shopItemNotFound: "找不到商店商品。",
    showAll: "顯示全部",
    showAllBadges: "顯示全部徽章",
    signInIsRequired: "需要登入。",
    signInToEarnLevel06: "登入以賺取等級 0–6 經驗值、每日簽到連續紀錄、任務與 34 枚插畫徽章。",
    signInToEquipItems: "登入以裝備道具。",
    signInToPreviewAndUnlock: "登入以預覽並使用虛擬金幣解鎖庫羅服裝、頭像框、個人檔案主題與實用道具。",
    signInToTrackYourVirtual: "登入以追蹤你的虛擬金幣與經驗值餘額。",
    signInWithAnActiveAccount: "請以啟用中的帳號登入以領取任務。",
    signInWithAnActiveAccount_2: "請以啟用中的帳號登入以進行每日簽到。",
    signInWithAnActiveAccount_3: "請以啟用中的帳號登入以購物。",
    signInWithAnActiveAccount_4: "請以啟用中的帳號登入以使用實用道具。",
    sort: "排序：",
    statusUnlocked: "狀態：已解鎖！",
    streakFreezeCrystalWorksAutomaticallyTo: "連續簽到凍結水晶會在你錯過 1 天時自動保護你的連續簽到。",
    streakFreezeCrystals: "連續簽到凍結水晶",
    supportedByAllEWalletsMobile: "支援全部電子錢包與行動銀行",
    table: "表格",
    tapKuroToSeeReactions: "點選庫羅查看反應！",
    tapKuro: "點選庫羅！",
    tapLevel: "點選等級",
    tapTakoOrPickAnExpression: "點選塔科或在下方挑選一個表情！",
    theme: "主題",
    thisSeasonalEditionItemIsNo: "此季節限定版商品已不再啟用。",
    tickle: "搔癢",
    timestamp: "時間戳記",
    toggleKuroBuddyPanel: "切換庫羅 Buddy 面板",
    totalPayment: "總付款金額",
    tryText: "試試",
    trySelectingAnotherMissionFilter: "試著選取其他任務篩選條件。",
    unlockThisBadgeFirstToShowcase: "請先解鎖此徽章才能展示。",
    unlocked: "已解鎖",
    upcoming: "即將推出",
    use: "使用",
    utilityItemNotFound: "找不到實用道具。",
    validFor: "有效期限：",
    verifiedLedgerEntries: "已驗證的帳本項目",
    verifyingBankIndonesiaQris: "正在驗證印尼銀行 QRIS…",
    viewEventMissions: "檢視活動任務",
    virtualCoins: "虛擬金幣",
    watchVideosPostCommentsOrCheck: "觀看影片、發表留言或每日簽到，以解鎖你的第一批徽章。",
    yaaawnKuroIsTakingA5: "哈啊…庫羅正在小睡5分鐘…Zzz",
    youAlreadyOwnThisCosmeticItem: "你已擁有此外觀道具。",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1（本機）",
    accountCreatedPleasePersonalizeYourProfile: "帳號已建立！請個人化你的個人檔案。",
    accountEmailAddress: "帳號電子郵件地址",
    accountNotFoundToComplete2fa: "找不到帳號以完成雙重驗證。",
    addAnotherAccount: "新增其他帳號",
    alreadyHaveAnAccount: "已有帳號？",
    anErrorOccurredWhileProcessingThe: "處理請求時發生錯誤。",
    and: "和",
    animeFanContentCreatorOnKurotube: "庫羅影片上的動畫迷與內容創作者！",
    appTheme: "應用程式主題",
    appearanceLanguage: "外觀與語言",
    available: "可用",
    backToSignIn: "返回登入",
    becauseKurotubeRunsOnALocal: "由於庫羅影片使用本機第 2 階段後端，已將模擬信件傳送至 ",
    checkingAvailability: "正在檢查可用性…",
    chooseAGoogleAccount: "選擇谷歌帳號",
    chooseAnActiveKurotubeAccount: "選擇啟用中的庫羅影片帳號",
    chooseYourProfileAvatar: "選擇你的個人檔案頭像",
    chooseYourVisualThemeAndApp: "選擇你的視覺主題與應用程式語言",
    closeAccountSwitcher: "關閉帳號切換器",
    closeSignIn: "關閉登入",
    confirmNewPassword: "確認新密碼",
    connecting: "連線中…",
    continue: "繼續",
    continueThisAction: "繼續此操作",
    continueToKurotubeWithOneTap: "一鍵繼續使用庫羅影片：",
    continueWatchingAsGuest: "以訪客身分繼續觀看",
    continueWithThisEmail: "以此電子郵件繼續",
    createAStrongNewPasswordFor: "為你的庫羅影片帳號建立一組強密碼",
    createKurotubeAccount: "建立庫羅影片帳號",
    createNewAccount: "建立新帳號",
    creatingAccount: "正在建立帳號…",
    currentPasswordIsIncorrect: "目前密碼不正確",
    darkTheme: "深色主題",
    dateOfBirthMin13Years: "出生日期（至少 13 歲）",
    demoAccountsAreForInteractionSimulation: "示範帳號僅供互動模擬使用，無法用於登入。",
    demoAccountsCannotBeUsedTo: "示範帳號無法用於登入。",
    devMailboxDevMailbox: "開發者信箱（/dev/郵箱）",
    displayName: "顯示名稱",
    emailAddress: "電子郵件地址",
    emailOrUsername: "電子郵件或使用者名稱",
    emailOrUsernameNotFound: "找不到電子郵件或使用者名稱",
    enterOneOfYourUnusedSingle: "輸入一組未使用的單次復原碼（例如 ABCD-1234）。",
    enterThe6DigitCodeFrom: "輸入驗證器應用程式中的 6 位數驗證碼。",
    enterYourEmailOrUsername: "輸入你的電子郵件或使用者名稱…",
    enterYourPassword: "輸入你的密碼…",
    enterYourRegisteredEmailToReceive: "輸入你的註冊電子郵件以接收復原連結",
    exampleSakuraHaruka: "範例：Sakura Haruka",
    failedToResetPassword: "重設密碼失敗",
    failedToSwitchAccount: "切換帳號失敗",
    failedToSwitchProfile: "切換個人檔案失敗",
    fair: "普通",
    finishEnterHome: "完成並進入首頁",
    forgotPassword: "忘記密碼？",
    forgotPassword_2: "忘記密碼？",
    googleSignInFailedPleaseTry: "谷歌登入失敗。請再試一次。",
    hidePassword: "隱藏密碼",
    iAgreeToKurotube: "我同意庫羅影片",
    invalidAuthenticatorCode: "驗證器驗證碼無效。",
    invalidEmailAddressFormat: "電子郵件地址格式無效",
    invalidOrAlreadyUsedRecoveryCode: "復原碼無效或已使用。",
    joinTheLargestCommunityOfAnime: "加入最大的動畫創作者與觀眾社群",
    kidsProfile: "兒童個人檔案",
    kurotubeUsersMustBeAtLeast: "庫羅影片使用者必須至少年滿 13 歲。",
    kurotubeWillTailorVideoRecommendationsOn: "庫羅影片將為你的首頁動態量身打造影片推薦",
    lightTheme: "淺色主題",
    minimum8Characters: "至少 8 個字元…",
    mustBeSignedIn: "必須登入",
    mustBeSignedInToChange: "必須登入才能變更密碼",
    mustBeSignedInToUpdate: "必須登入才能更新個人檔案",
    nameEmailCom: "名稱@email.com",
    nameGmailCom: "名稱@gmail.com",
    newPassword: "新密碼",
    newPasswordMustBeAtLeast: "新密碼必須至少 8 個字元",
    newToKurotubeCommunity: "剛加入庫羅影片社群？",
    noSavedAccountsYetSignIn: "尚無已儲存帳號。登入以新增帳號。",
    openDevMailbox: "開啟開發者信箱",
    or: "或",
    password: "密碼",
    passwordConfirmationDoesNotMatch: "密碼確認不一致",
    passwordMustBeAtLeast8: "密碼必須至少 8 個字元",
    passwordResetLinkSentToDev: "密碼重設連結已傳送至 /dev/郵箱！",
    passwordResetTokenIsInvalidOr: "密碼重設權杖無效或已過期。",
    passwordStrength: "密碼強度：",
    passwordUpdatedPleaseSignIn: "密碼已更新！請登入。",
    pickAFavoritePresetCharacterOr: "挑選喜歡的預設角色或上傳你自己的照片",
    pleaseEnterAValidEmailAddress: "請輸入有效的電子郵件地址",
    pleaseEnterYourDateOfBirth: "請輸入你的出生日期（年齡政策）",
    pleaseEnterYourDisplayName: "請輸入你的顯示名稱",
    pleaseEnterYourKurotubeAccountDetails: "請輸入你的庫羅影片帳號詳細資料。",
    pleaseEnterYourKurotubeEmailOr: "請輸入你的庫羅影片電子郵件或使用者名稱",
    pleaseEnterYourPassword: "請輸入你的密碼",
    primaryLanguage: "主要語言",
    profileNotFound: "找不到個人檔案",
    quickSignInAsNakamaGoogle: "以 Nakama 谷歌快速登入",
    recovery: "復原",
    recoveryLinkSent: "復原連結已傳送！",
    registrationFailedPleaseTryAgain: "註冊失敗。請再試一次。",
    rememberMe: "記住我",
    repeatNewPassword: "重複新密碼…",
    resetPassword: "重設密碼",
    resetTokenNotFoundPleaseCheck: "找不到重設權杖。請再次檢查你的連結。",
    savedAccounts: "已儲存帳號",
    selectedAccountWasNotFound: "找不到選取的帳號",
    showPassword: "顯示密碼",
    signIn: "登入",
    signInFailedPleaseVerifyYour: "登入失敗。請驗證你的憑證。",
    signInHere: "在此登入",
    signInToKurotube: "登入庫羅影片",
    signInWithGoogle: "使用谷歌登入",
    signInWithYourKurotubeAccount: "使用你的庫羅影片帳號登入以互動、儲存觀看記錄並支持你喜愛的創作者！",
    signOutOfAllAccounts: "登出全部帳號",
    signUp: "註冊",
    signUpNow: "立即註冊",
    signedOutOfAllAccounts: "已登出全部帳號",
    signingIn: "登入中…",
    strong: "強",
    switchAccountProfile: "切換帳號與個人檔案",
    termsOfServiceV10: "服務條款 v1.0",
    twoStepVerification: "雙重驗證",
    twoStepVerification2faIsRequired: "此帳號需要雙重驗證（雙重驗證）。",
    uniqueUsername: "專屬使用者名稱",
    updating: "更新中…",
    uploadCustomPhoto: "上傳自訂照片",
    userNotFound: "找不到使用者",
    usernameIsInvalidOrAlreadyTaken: "使用者名稱無效或已被使用",
    verificationFailedPleaseCheckYourCode: "驗證失敗。請檢查你的驗證碼。",
    verificationToken: "驗證權杖",
    verificationTokenIsInvalidOrExpired: "驗證權杖無效或已過期。",
    verifySignIn: "驗證並登入",
    verifyUsingYourRegisteredWebauthnPasskey: "使用您已註冊的網絡認證通行金鑰或裝置生物辨識進行驗證。",
    verifyWithPasskey: "使用通行金鑰驗證",
    verifyingPasskey: "正在驗證通行金鑰…",
    veryStrongSecure: "非常強（安全）",
    veryWeak: "非常弱",
    welcomeToKurotube: "歡迎來到庫羅影片！",
    whatAreYourInterests: "你的興趣是什麼？",
    youMustAgreeToTheKurotube: "你必須同意庫羅影片服務條款。",
    yourEmailHasBeenVerifiedPlease: "你的電子郵件已驗證！請登入。",
  },
  analytics: {
    activeDays: "活躍天數",
    activityIndex0100: "活動指數（0–100）",
    additionalCountriesBreakdown: "其他國家／地區明細",
    audienceAnalyticsCards: "觀眾分析卡片",
    backToYourAudience: "返回你的觀眾",
    clipsCreated: "已建立剪輯",
    completeBreakdown: "完整明細",
    downloadPngCard: "下載 PNG 卡片",
    failedToRenderKurowrappedCard: "轉譯庫羅年度回顧卡片失敗。",
    favoriteChannels: "喜愛頻道",
    hourlyViewingDensity: "每小時觀看密度",
    hrs: "小時",
    index0100: "指數 0–100",
    kurowrappedCardIsReadyToShare: "庫羅年度回顧卡片已可分享！",
    latestCreation: "最新作品",
    latestRelease: "最新發布",
    nextAudienceCard: "下一張觀眾卡片",
    notesSaved: "筆記已儲存",
    onThisDayMemories: "那年今日回憶",
    openFullBreakdown: "開啟完整明細",
    peak: "高峰",
    previousAudienceCard: "上一張觀眾卡片",
    recentActivity: "近期活動",
    selectKurowrappedYear: "選取庫羅年度回顧年份",
    selected: "已選取",
    sessionDurationDistribution: "工作階段時長分佈",
    shareCard: "分享卡片",
    shares: "分享",
    swipeTapAnyCardForFull: "滑動並點選任一卡片查看完整詳細資料",
    topVideosLiveStreams: "熱門影片與直播",
    topZones: "熱門專區",
    totalFollowers: "追蹤者總數",
    videosDays: "影片與天數",
    viewCategoryDetails: "檢視分類詳細資料",
    viewWatchesClipsAchievementsFromThis: "檢視往年這一天的觀看、剪輯與成就",
    watchTime: "觀看時間",
    watchTime_2: "觀看時間",
    weeklyActivityDistribution: "每週活動分佈",
    window: "時段",
    yourAudience: "你的觀眾",
  },
  search: {
    allDurations: "全部時長",
    allQualities: "全部畫質",
    allTypes: "全部類型",
    anytime: "任何時間",
    channels: "頻道",
    communityCircles: "社群圓圈",
    contentChannels: "內容與頻道",
    duration: "時長",
    episode: "集數",
    exploreSearchContent: "探索與搜尋內容",
    followers: "追蹤者",
    hasSubtitlesVtt: "有字幕（VTT）",
    highestRated: "評分最高",
    insideVideoSubtitles: "影片內（字幕）",
    long10Min: "長（> 10 分鐘）",
    medium110Min: "中（1–10 分鐘）",
    members: "成員",
    mostPopular: "最熱門",
    mostRelevant: "最相關",
    multiAudioDubbed: "多音軌／配音",
    newest: "最新",
    noMatchingResults: "沒有符合的結果",
    quality: "畫質",
    resetFilters: "重設篩選條件",
    season: "季度",
    seasons: "季度",
    seriesSeasons: "系列與季度",
    short1Min: "短（< 1 分鐘）",
    showAllContent: "顯示全部內容",
    sortResults: "排序結果",
    thisMonth: "本月",
    thisWeek: "本週",
    thisYear: "今年",
    tryDifferentKeywordsOrAdjustDuration: "試試其他關鍵字，或調整時長、畫質與上傳日期篩選條件。",
    typeWordsOrDialogueSpokenInside: "在上方搜尋列輸入影片中說出的字詞或對白，即可直接跳到該時刻。",
    uploadDate: "上傳日期",
    videoMood: "影片心情",
    videos: "影片",
    visitChannel: "造訪頻道",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "啟用中的工作階段、雙重驗證與隱私",
    allTopics: "全部主題",
    backToHelpCenter: "返回說明中心",
    clickToUploadScreenshot: "點擊以上傳螢幕截圖",
    closeTopicExplorer: "關閉主題瀏覽器",
    configurePipCaptionsDanmaku: "設定子母畫面、字幕與彈幕",
    contactUs: "聯絡我們",
    describeYourIssueInDetailIncluding: "詳細描述你的問題，包括發生時間或任何錯誤訊息…",
    didThisOfficialGuideHelpResolve: "這份官方指南有協助解決你的問題嗎？",
    documentTableOfContents: "文件目錄",
    expandAllSteps: "展開全部步驟",
    failedToSendSupportMessage: "傳送支援訊息失敗。",
    findGuidesFor60fpsPlaybackDanmaku: "尋找 60幀/秒播放、彈幕、字幕、帳號設定與離線儲存的指南。",
    guideCategories: "指南分類",
    guideStepsCopiedToClipboard: "指南步驟已複製到剪貼簿。",
    guideSummary: "指南摘要",
    guidelines: "守則",
    help: "說明",
    helpPolicySettings: "說明與政策設定",
    helpCategories: "說明分類",
    helpCenter: "說明中心",
    helpSettings: "說明設定",
    helpTopicExplorer: "說明主題瀏覽器",
    helpTopicSearchResults: "說明主題搜尋結果",
    howCanWeHelp: "我們可以如何協助你？",
    issueCategory: "問題分類：",
    issueDescription: "問題描述：",
    kurotubeHelpCenter: "庫羅影片說明中心",
    kurotubeHelpTopicExplorer: "庫羅影片說明主題瀏覽器",
    loadingMoreTopics: "正在載入更多主題…",
    manageCacheResolution: "管理快取與解析度",
    maximumScreenshotSizeIs5mb: "螢幕截圖大小上限為 5MB",
    noMatchingTopicsFound: "找不到符合的主題",
    notHelpful: "沒有幫助",
    of: "／",
    officialGuide: "官方指南",
    officialNotesKuroteamTips: "官方備註與庫羅團隊提示",
    officialPolicyLegalDocuments: "官方政策與法律文件",
    offlineDownloads: "離線下載",
    openHelpTopicExplorer: "開啟說明主題瀏覽器",
    openTopicExplorer: "開啟主題瀏覽器",
    playerAudio: "播放器與音訊",
    pleaseDescribeYourIssueMin8: "請描述你的問題（至少 8 個字元）",
    pngJpgUpTo5mb: "PNG、JPG，最大 5MB",
    popular: "熱門",
    popularSearches: "熱門搜尋：",
    prerequisitesRequirements: "先決條件與需求",
    print: "列印",
    privacy: "隱私",
    questionsAboutThisPolicyContactKurotube: "對此政策有疑問？請聯絡庫羅影片支援團隊。",
    quickJump: "快速跳轉",
    quickSelfService: "快速自助服務",
    readGuide: "閱讀指南",
    removeScreenshot: "移除螢幕截圖",
    reportAnIssue: "回報問題",
    screenshotAttachmentOptional: "螢幕截圖附件（選填）：",
    screenshotPreview: "螢幕截圖預覽",
    searchHelpTopics: "搜尋說明主題",
    searchTopicsDanmakuSubtitlesPip: "搜尋主題（彈幕、字幕、子母畫面）…",
    selectACategoryOrSearchStep: "選取分類或搜尋逐步指南",
    sendHelpMessage: "傳送求助訊息",
    sendTicketScreenshots: "傳送工單與螢幕截圖",
    sendingReport: "正在傳送回報…",
    show8PopularTopics: "顯示 8 個熱門主題",
    showing: "顯示中",
    stepByStepProcedure: "逐步程序",
    stillNeedHelpSendAnIssue: "仍需要協助？請向官方庫羅影片支援團隊傳送問題回報。",
    supportMessageSavedTheKurotubeSupport: "支援訊息已儲存！庫羅影片支援與管理員團隊可以審閱。",
    terms: "條款",
    thankYouForYourFeedback: "感謝你的意見回饋！",
    thankYouForYourFeedbackOur: "感謝你的意見回饋！我們的團隊持續改善指南。",
    theHelpTopicYouAreLooking: "你要找的說明主題可能已更新或移動。",
    topicNotFound: "找不到主題",
    topics: "主題",
    topics_2: "主題",
    unableToCopyGuideRightNow: "目前無法複製指南。",
    viewGuide: "檢視指南",
    yesHelpful: "有幫助",
  },
  misc: {
    more: "…更多",
    clickToTestActiveStateMicro: "（點擊以測試啟用狀態與微動畫）",
    noManualMeaningAdded: "（未新增手動釋義）",
    you: "（你）",
    importFontsCssActive: "@import fonts.css 已啟用",
    msg_1ColorPaletteDesignTokens: "1. 色彩色盤與設計權杖",
    msg_2TypographyKurofontShowcase: "2. 字型與 KuroFont 展示",
    msg_3TakoMascotChibiBlueOctopus: "3. 塔科吉祥物（Q 版藍色章魚）",
    msg_4CustomSvgIconSet26: "4. 自訂 SVG 圖示集（26 個統一圖示）",
    msg_5ReusableBaseUiComponents: "5. 可重複使用的基礎用戶介面元件",
    msg_6DigitCodeDoesNotMatch: "6 位數驗證碼不符。請確認裝置時鐘準確後再試一次。",
    accountIsRestrictedFromCreatingTime: "帳號受限制，無法建立時間膠囊。",
    addedToPlaylist: "已新增至播放清單！",
    additionalDetailsOptional: "其他詳細資料（選填）",
    allAnimeModernColorTokensKurofont: "所有動畫現代色彩權杖、KuroFont 字型、塔科吉祥物（6種姿勢）、26個具微動畫的統一 SVG 圖示，以及供後續階段使用的可重複使用基礎元件。",
    animation: "動畫",
    animeVideoTitle: "動畫影片標題",
    appLockPinMustBe4: "應用程式鎖定個人識別碼必須為4至8位數字。",
    approveSuggestion: "核准建議",
    approved: "已核准",
    approvedSkipSegments: "已核准的跳過片段",
    audioSyncCalibration: "音訊同步校準",
    audioVolumeLevel: "音訊音量",
    authenticationIsRequiredForThisAction: "此操作需要驗證。",
    autoCommunity: "自動社群",
    autoSync: "自動同步",
    autoplayMustBeMutedMuted1: "自動播放（必須靜音／muted=1）",
    autoplayNextVideo: "自動播放下一支影片",
    avatarsBadgesChipsVideoCard: "頭像、徽章、標籤與影片卡片：",
    backToFullEpisode: "返回完整集數",
    blockedUrl: "已封鎖的網址",
    browserDoesNotSupportDuetRecording: "瀏覽器不支援合唱錄製",
    canvas2dContextIsUnavailable: "畫布2D 內容無法使用",
    canvasCapturestreamIsNotSupportedIn: "此網頁檢視不支援 canvas.captureStream",
    cardRescheduledForTomorrow1Day: "卡片已重新排程至明天（1 天間隔）。",
    changesSavedSuccessfully: "變更已成功儲存！",
    chapterOrSkipMarkerLabelIs: "需要章節或跳過標記標籤。",
    chapterTitleEGMainDiscussion: "章節標題（例如：Main Discussion）",
    checkbox: "核取方塊",
    chooseOpmlXmlFile: "選擇.opml／.xml 檔案",
    clear: "清除",
    clearMailbox: "清除信箱",
    clipTitleIsRequired: "需要剪輯標題。",
    clipsHighlightsAreDisabledByThe: "此影片的創作者已停用剪輯與精選。",
    commentsAreDisabledOnThisVideo: "此影片已停用留言。",
    communityChaptersSkipMarkers: "社群章節與跳過標記",
    communityCircle: "社群圓圈",
    communityContribution: "社群貢獻",
    communityHighlights: "社群精選",
    communityHighlightsAreTurnedOffBy: "此影片的創作者已關閉社群精選。",
    communityTrack: "社群音軌",
    compareTwoVideosSideBySide: "並排比較兩支影片，可選主時鐘同步",
    configureIceStunTurn: "設定 ICE STUN TURN",
    contentCategory: "內容分類",
    contentIsLoadedDirectlyFromThe: "內容直接從本機資料庫載入。請以管理員身分登入以上傳影片或產生示範資料。",
    continueOpening: "繼續開啟",
    continuePlayback: "繼續播放",
    continueWatchingSeries: "繼續觀看系列",
    contribute: "貢獻",
    contributeSubtitleAudioDub: "貢獻字幕／配音",
    contributionsAreDisabledForThisVideo: "此影片已停用貢獻。",
    controlOriginal: "控制（原始）",
    copyHtmlTags: "複製 HTML 標籤",
    copyIframe: "複製 Iframe",
    copyJson: "複製 JSON",
    copyUrlManuallyFromTheField: "請手動從欄位複製網址。",
    createFirstClip: "建立第一個剪輯",
    createYourFavoriteMomentClipFirst: "先建立你最喜歡的時刻剪輯，讓社群投票並打造精選輯。",
    creatorCurated: "創作者精選",
    dataExportedToJson: "資料已匯出至 JSON",
    databaseResetToDemoData: "資料庫已重設為示範資料",
    decisionPoint: "決策點",
    defaultAudio: "預設音訊",
    defaultEmbedAudioTrack: "預設嵌入音軌",
    defaultEmbedSubtitle: "預設嵌入字幕",
    defaultMicrophone: "預設麥克風",
    describeTheContextOrTimestampOf: "描述問題的情境或時間戳記…",
    describeThisEpisodeOrSongLyrics: "描述本集或歌曲歌詞…",
    destinationDomain: "目標網域",
    devMailbox: "開發者信箱",
    disableHighlightsTab: "停用精選分頁",
    documentId: "文件識別碼",
    documents: "文件",
    downloadQrSvg: "下載 QR SVG",
    dueDate: "到期日",
    dueNow: "立即到期",
    duplicate: "複製",
    editPlaylist: "編輯播放清單",
    editVocabulary: "編輯單字",
    embedDisabledRestricted: "嵌入已停用／受限",
    embedUrl: "嵌入網址",
    enableDefaultSubtitles: "啟用預設字幕",
    endSec: "結束（秒）",
    enterAValidPinToDisable: "請輸入有效的個人識別碼以停用應用程式鎖定。",
    exampleCyberSakuraEpisode01: "範例：Cyber Sakura Episode 01…",
    exampleEnglishFansub: "範例：English (Fansub)",
    experimentConfigurationSavedAndStarted: "實驗設定已儲存並開始。",
    exploreRecommended: "探索推薦",
    exported: "已匯出：",
    feedIsUnavailable: "動態無法使用。",
    feedUrl: "動態網址",
    followYourFavoriteCreatorsSoTheir: "追蹤你喜愛的創作者，讓他們的最新上傳出現在「追蹤中」分頁。",
    formInputsTextControls: "表單輸入與文字控制項：",
    from: "寄件者：",
    gearClicked: "已點擊齒輪",
    goHome: "返回首頁",
    heightPx: "高度（px）",
    hoverForTooltip: "懸停以顯示工具提示",
    iceServerConfigurationPublicStunOptional: "ICE 伺服器設定（公開 STUN 與選填 TURN）",
    iframeHtmlCode: "Iframe HTML 程式碼",
    importOpml20SubscriptionsWith: "匯入訂閱清單 2.0 訂閱（附預覽）",
    indexeddbIsNotSupportedInThis: "此環境不支援本地資料庫",
    infoNotificationDisplayed: "資訊通知已顯示！",
    interactiveDrawer: "互動式抽屜",
    interactiveEventsMustHaveBetween2: "互動活動必須有 2 到 4 個選項。",
    internetConnectionRestored: "網際網路連線已恢復！",
    invalidChoice: "選項無效。",
    invalidClipTimeRange: "剪輯時間範圍無效。",
    invalidDateTimeFormatUseYyyy: "日期／時間格式無效。請使用 YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "活動時間戳記無效。",
    invalidIanaTimezone: "IANA 時區無效。",
    invalidMoodSelection: "心情選項無效。",
    invalidOpmlFileOrBlockedBy: "訂閱清單檔案無效或遭安全性檢查封鎖。",
    invalidSettingsValue: "設定值無效。",
    invalidUrlFormat: "網址格式無效",
    jsonCopied: "JSON 已複製",
    kurotubeFeaturedHighlights: "庫羅影片精選精選輯",
    kurotubeFeedRefreshed: "庫羅影片動態已重新整理！",
    kurotubeMyNotesBookmarks: "庫羅影片我的筆記與書籤",
    kurotubeNeedsCameraAndMicrophonePermission: "庫羅影片需要相機與麥克風權限，才能在原始影片旁錄製你的反應。在你按下「錄製」之前，相機不會自動開始錄製。",
    kurotubeShareLink: "庫羅影片分享連結",
    kurotubeOriginal60fpsAnimeVideoStreaming: "庫羅影片：原創 60幀/秒動畫影片串流",
    learning: "學習",
    leave: "離開",
    leftPanel: "左側面板",
    less: "較少",
    lightMode: "淺色模式",
    likedYourCommentHyperbubbleAnalogSynth: "喜歡您的留言：\"Hyperbubble analog synth sounds amazing\"",
    link: "連結：",
    localDbRoleSimulationJsonExport: "本機資料庫、角色模擬與 JSON 匯出",
    localVerificationOrPasswordResetEmails: "本機驗證或密碼重設信件將顯示在這裡。",
    m: "公尺",
    mailboxCleared: "信箱已清除",
    markerAppliedDirectlyToVideo: "標記已直接套用至影片！",
    markerApprovedMergedIntoVideo: "標記已核准並合併至影片！",
    masterClockSynced: "主時鐘：已同步",
    mastered: "已熟練",
    meaning: "釋義",
    mediarecorderIsUnavailableInThisBrowser: "此瀏覽器無法使用 MediaRecorder",
    mentionedYouInACommentTakokuro: "在留言中提及您：\"@takokuro check out this new 4K 50fps fractal!\"",
    micMuted: "麥克風已靜音",
    microphonePermissionDeniedEnableRecordAudio: "麥克風權限遭拒。請在安卓／瀏覽器設定中啟用 RECORD_AUDIO。",
    millisecondSyncCalibration: "毫秒同步校準",
    moveHighlightDown: "將精選向下移動",
    moveHighlightUp: "將精選向上移動",
    myNotesBookmarks: "我的筆記與書籤",
    newPlaylistName: "新播放清單名稱…",
    nextEp: "下一集",
    nextSlide: "下一張投影片",
    noDefaultSubtitle: "無預設字幕",
    noMatchingVocabularyFound: "找不到符合的單字。",
    noVideoSegmentsToStitch: "沒有可拼接的影片片段",
    noVideosInThisCategory: "此分類中沒有影片",
    notAuthorizedToApplyWinner: "無權套用優勝者。",
    notAuthorizedToModifyThisExperiment: "無權修改此實驗。",
    notAuthorizedToRollBackExperiment: "無權回復實驗。",
    notesExportedToJsonJson: "筆記已匯出至 JSON（.json）",
    notesExportedToMarkdownMd: "筆記已匯出至標記語言（.md）",
    notesForCreatorOptional: "給創作者的備註（選填）",
    notification: "通知",
    now: "現在",
    oembed10EndpointResponse: "oEmbed 1.0端點回應",
    officialKurotubeChannel: "官方庫羅影片頻道。",
    onlyAdminAccountsAreAllowedTo: "僅管理員帳號可使用此快速上傳功能。",
    onlyScheduledTimeCapsulesCanBe: "僅排程中的時間膠囊可編輯。",
    onlyTheVideoCreatorCanManage: "僅影片創作者可管理精選。",
    onlyTheVideoOwnerCanCreate: "僅影片擁有者可建立 A/B 實驗。",
    onlyTheVideoOwnerCanManage: "僅影片擁有者可管理時間軸反應。",
    onlyTheVideoOwnerOrAdmin: "僅影片擁有者或管理員可核准建議。",
    onlyTheVideoOwnerOrAdmin_2: "僅影片擁有者或管理員可管理互動活動。",
    oopsSomethingWentWrong: "哎呀！發生錯誤",
    opml20SubscriptionImport: "訂閱清單 2.0 訂閱匯入",
    opmlXmlContents: "訂閱清單 XML 內容",
    options: "選項",
    originalVideo: "原始影片",
    pasteOpml20FileContents: "請在此貼上訂閱清單 2.0檔案內容（例如 <opml version=\"2.0\"><body><outline... /></body></opml>）",
    personalMarkdownNotesTimestampMarkersSaved: "個人標記語言筆記與時間戳記標記已儲存於本機並建立搜尋索引",
    playAt: "從此處播放",
    playBoth: "同時播放",
    playlistLinkCopied: "播放清單連結已複製！",
    playlistSavedToYourLibrary: "播放清單已儲存至你的媒體庫",
    pleaseSelectATrackFileFirst: "請先選取音軌檔案。",
    pleaseSignInFirstToReport: "請先登入以檢舉內容。",
    previewXml: "預覽 XML",
    previousSlide: "上一張投影片",
    privateFeed: "私人動態",
    privateOrScheduledVideosCannotBe: "私人或排程影片無法透過嵌入功能嵌入或分享。",
    proposeNewMarker: "提議新標記",
    publicFeedUrl: "公開動態網址",
    publicModerationApprovedContentOnly: "僅限公開審核核准的內容",
    publishReactionDuet: "發布回應合唱",
    pullDownToRefreshFeed: "下拉以重新整理動態",
    questionOrPromptTextIsRequired: "需要問題或提示文字。",
    reEnableHighlights: "重新啟用精選",
    reaction: "反應",
    reactionDuetNotAllowed: "不允許回應合唱",
    reactionDuetPublishedWithOriginalVideo: "回應合唱已發布並附上原始影片出處！",
    reactionDuetStudio: "回應合唱工作室",
    reactionDuetTitle: "回應合唱標題",
    reactions: "反應",
    readingRomaji: "讀法／羅馬拼音",
    readyToAdd: "可新增",
    readyToTalk: "可開始說話",
    reconnect: "重新連線",
    reedSolomonQrCode: "Reed-Solomon QR 碼",
    refreshingVideosFromDatabase: "正在從資料庫重新整理影片…",
    rejectSuggestion: "拒絕建議",
    releaseToRefreshFeed: "放開以重新整理動態",
    reportContent: "檢舉內容",
    requestingCameraPermission: "正在請求相機權限…",
    resetTheEntireLocalDatabaseAnd: "要重設整個本機資料庫並重新載入示範資料嗎？",
    restartHere: "從這裡重新開始",
    restoreAutomaticSelection: "還原自動選取",
    retake: "重拍",
    rightPanel: "右側面板",
    rss20Atom10: "資訊聚合 2.0與原子1.0動態",
    rssAtomFeedsAreOnlyAvailable: "資訊聚合／原子動態僅適用於公開收藏",
    rtcpeerconnectionIsUnavailableInThisWebview: "此網頁檢視環境無法使用 RTCPeerConnection。",
    saveConfiguration: "儲存設定",
    savePlaylist: "儲存播放清單",
    saveToPlaylist: "儲存至播放清單",
    saveVocabularyFromTheVideoPlayer: "從影片播放器儲存單字，使用 SM-2抽認卡練習，並匯出您的 Anki CSV 牌組。",
    searchLanguageEnglishIndonesia: "搜尋語言（English、Bahasa Indonesia、日本語…）",
    searchMyNotes: "搜尋我的筆記",
    searchNoteTextBookmarkLabelsOr: "搜尋筆記文字、書籤標籤或影片標題…",
    searchWordReadingMeaning: "搜尋單字、讀法、釋義…",
    selectADocumentToViewJson: "選取文件以檢視 JSON 詳細資料。",
    selectAVideoToPlay: "選取要播放的影片",
    selectAnEmailToRead: "選取要閱讀的信件",
    selectAnOpmlFileOrPaste: "請先選取訂閱清單檔案或貼上訂閱清單 XML 內容。",
    selectMicrophone: "選取麥克風",
    selectReportReason: "選取檢舉原因",
    selectRole: "選取角色",
    shareEmbedVideo: "分享與嵌入影片",
    shareLink: "分享連結",
    sharePlaylist: "分享播放清單",
    shareQrEmbed: "分享、QR 碼與嵌入",
    showAnswer: "顯示答案",
    showPlayerControls: "顯示播放器控制項",
    sideBySide: "並排",
    signInAsOwnerOrAdmin: "請以擁有者或管理員身分登入以審閱建議。",
    signInFirst: "請先登入。",
    signInForStudyMode: "登入以使用學習模式",
    signInToApplyTheExperiment: "登入以套用實驗優勝者。",
    signInToChooseABranch: "登入以選擇分支或互動測驗。",
    signInToConfigure2faAuthenticator: "登入以設定雙重驗證驗證器。",
    signInToConfigureVideoHighlights: "登入以設定影片精選。",
    signInToCreateAPlaylist: "登入以建立播放清單",
    signInToCreateAndPublish: "登入以建立並發布剪輯。",
    signInToEditATime: "登入以編輯時間膠囊。",
    signInToEnableAppLock: "登入以啟用應用程式鎖定。",
    signInToFollowChannels: "登入以追蹤頻道。",
    signInToLikeThisVideo: "登入以按讚此影片。",
    signInToManageAB: "登入以管理 A/B 實驗。",
    signInToPostAComment: "登入以發表留言。",
    signInToReactToComments: "登入以對留言做出反應。",
    signInToRegisterAPasskey: "登入以註冊通行金鑰。",
    signInToRollBack: "登入以回復。",
    signInToSaveToWatch: "登入以儲存至稍後觀看。",
    signInToScheduleATime: "登入以排程時間膠囊。",
    signInToSendDanmaku: "登入以傳送彈幕。",
    signInToSendTimelineReactions: "登入以傳送時間軸反應。",
    signInToSuggestChaptersOr: "登入以建議章節或跳過標記。",
    signInToUpdateExperimentStatus: "登入以更新實驗狀態。",
    signInToVoteForThe: "登入以投票選出最佳時刻。",
    signInToVoteOnThis: "登入以投票選出此影片心情。",
    signInWithAnActiveAccount: "請以啟用中的帳號登入以發布回應合唱。",
    signInWithAnActiveAccount_2: "請以啟用中的帳號登入以儲存學習模式單字。",
    simulatedVerificationPasswordResetEmails: "模擬驗證與密碼重設信件",
    slider: "滑桿",
    sm2Flashcards: "SM-2抽認卡",
    sortVocabulary: "排序單字",
    speaking: "說話中",
    speakingReleaseToMute: "說話中（放開以靜音）",
    splitComparisonView: "分割比較檢視",
    spoilerGuardAheadOfYourWatch: "劇透防護：超出你的觀看進度（點選以顯示）",
    startSec: "開始（秒）",
    startAtSpecificTimeT: "從特定時間開始（?t=）",
    startDuetRecording: "開始合唱錄製",
    startRecommendedVideosAutomatically: "自動開始推薦影片",
    startSeconds: "開始秒數",
    started4k60fpsPremiereWorldWildlife: "已開始4K 60幀/秒首播：World Wildlife 紀錄片",
    stopReviewDuet: "停止並檢閱合唱",
    storageFullWhileAssemblingVideoFree: "組裝影片時儲存空間已滿。請釋放本機空間後再試一次。",
    studyModeStudySm2: "學習模式（學習與 SM-2）",
    submitContribution: "提交貢獻",
    submitReport: "提交回報",
    submitTrackContribution: "提交音軌貢獻",
    subscribeChannel: "訂閱頻道",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "字幕擷取單字與間隔重複抽認卡",
    successToast: "成功提示",
    suggestChaptersSkipIntroOutroVote: "建議章節、跳過片頭／片尾、投票，或以擁有者身分核准",
    suggestionRejected: "建議已拒絕。",
    switchTestAccount: "切換測試帳號",
    switchToAdminDemoAccount: "切換至管理員／示範帳號",
    tabs: "分頁",
    takoMascotKawaiiModernComponents: "塔科吉祥物與可愛現代元件",
    tapCardToRevealMeaningReading: "點選卡片以顯示釋義、讀法與情境例句",
    targetLanguage: "目標語言",
    technicalDetails: "技術詳細資料",
    theCreatorHasDisabledCommunityContributions: "創作者已停用此影片的社群貢獻。",
    theHighlightsTabIsDisabledFor: "此影片已停用精選分頁。",
    theOriginalCreatorDisabledReactionDuet: "原始創作者已停用此影片的回應合唱權限。",
    theOriginalVideoCreatorDisabledReaction: "原始影片創作者已停用此影片的回應合唱權限。",
    theVideoOwnerHasDisabledEmbedding: "影片擁有者已停用此內容的嵌入功能。",
    theVotingPeriodForBestMoments: "此影片最佳時刻的投票期已結束。",
    thisDeviceBrowserDoesNotSupport: "此裝置／瀏覽器不支援 WebRTC 麥克風輸入。",
    thisIsAFriendlyAnimeTooltip: "這是個友善的動畫工具提示！",
    thisSideDrawerCanBeUsed: "此側邊抽屜可用於播放清單、稍後觀看佇列或快速設定。",
    thisTotpCodeHasAlreadyBeen: "此一次性密碼驗證碼已使用。請等待下一個30秒驗證碼。",
    thisVideoIsUnavailableForEmbedding: "此影片因審核狀態而無法嵌入。",
    tied: "平手",
    timeCapsuleIsNoLongerIn: "時間膠囊已不再是排程狀態。",
    timeCapsuleLengthMustBe1500: "時間膠囊長度必須為 1500 個字元以下。",
    timeCapsuleTextMustBe1: "時間膠囊文字必須為 1 至 1500 個字元。",
    timeCapsuleUnlockTimeMustBe: "時間膠囊解鎖時間必須在未來。",
    timedOutReadingVideoMetadataOr: "讀取影片中繼資料逾時，或檔案已損毀。",
    timelineReactionsAreDisabledByThe: "影片擁有者已停用時間軸反應。",
    timingSyncNotesTranslationGlossaryOr: "時間同步備註、翻譯詞彙表或製作名單…",
    to: "收件者：",
    tokenCode: "權杖驗證碼",
    totpAuthenticatorIsNotActiveOn: "此帳號未啟用一次性密碼驗證器。",
    totpCodeOrPasswordVerificationIs: "停用雙重驗證需要一次性密碼驗證碼或密碼驗證。",
    trackLabel: "音軌標籤",
    trendingTopics: "熱門主題",
    trimClipBeforePublishing: "發布前修剪剪輯",
    tryPickingAnotherCategoryOrReset: "試著挑選其他分類，或將篩選條件重設為全部。",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478（選填）",
    unknownLimitedContainerMetadataInBrowser: "未知（瀏覽器中容器中繼資料有限）",
    unlockTimeMustBeInThe: "解鎖時間必須在未來。",
    unlockingNow: "正在解鎖",
    unmatched: "未配對",
    unrecognizedEncryptedTotpKeyFormat: "無法辨識的加密一次性密碼金鑰格式。",
    unsupportedPhotoFormatUsePngJpg: "不支援的照片格式。請使用.png、.jpg、.jpeg、.heic 或.gif。",
    unsupportedReactionEmoji: "不支援的反應表情符號。",
    uploadAudioDubFileMp3Wav: "上傳配音檔案（.mp3、.wav、.ogg、.m4、.webm）",
    uploadSubtitleFileVttSrtAss: "上傳字幕檔案（.vtt、.srt、.ass）",
    useHeadphonesEarphonesWhileRecordingSo: "錄製時請使用耳機／耳塞式耳機，以免原始影片聲音回授至麥克風。",
    userAvatar: "使用者頭像",
    usesPublicStunByDefaultFor: "預設使用公開 STUN 進行 P2P 連線。若需跨網路嚴格 NAT，請輸入您自己的 TURN 憑證（切勿在應用程式中寫死）。",
    validationGoesHere: "驗證內容在此…",
    verification: "驗證",
    verifyAccount: "驗證帳號",
    video: "影片",
    videoCardClicked: "已點擊影片卡片！",
    videoDescriptionSynopsis: "影片說明與大綱",
    videoFileCouldNotBeDecoded: "瀏覽器播放器無法解碼影片檔案。",
    videoIsUnavailableForHighlightVoting: "影片無法參加精選投票。",
    videoIsUnavailableForTimeCapsules: "影片無法使用時間膠囊。",
    videoLinkQrCode: "影片連結 QR 碼",
    viewAllCategories: "檢視全部分類",
    viewerReactionDensityMapOnTimeline: "時間軸上的觀眾反應密度圖",
    vocabulary: "單字",
    vocabularyUpdated: "單字已更新。",
    voiceRoomAccessDenied: "語音房存取遭拒。",
    voteForTopMomentClipsFrom: "投票選出本集的熱門時刻剪輯，以收錄至精選輯。",
    votingClosed: "投票已結束",
    votingOpen: "投票進行中",
    watchNow: "立即觀看",
    watchRoomVoiceChat: "觀看房語音聊天",
    widthPx: "寬度（px）",
    word: "單字",
    youDoNotHavePermissionTo: "你無權編輯此時間膠囊。",
    yourAccountIsRestrictedFromVoting: "你的帳號受限制，無法投票。",
    yourReportHasBeenSentTo: "你的檢舉已傳送至庫羅影片審核團隊。",
    yourStoryPathMap: "你的故事路徑地圖",
    daySun: "日",
    dayMon: "一",
    dayTue: "二",
    dayWed: "三",
    dayThu: "四",
    dayFri: "五",
    daySat: "六",
    sleepModeActiveAutoplayPaused: "睡眠模式已啟用——自動播放已暫停。",
    loopRecordingEmptyCors: "循環錄製為空。請確認影片正在播放且支援跨來源資源共用。",
    noEffect: "無效果",
    kuroHud: "庫羅 HUD",
    sakuraFrame: "Sakura 相框",
    studioVignette: "工作室暗角",
    calculating: "計算中…",
    fileWord: "檔案",
    msg_28Days: "28 天",
    welcomeYourCommunity: "歡迎你的社群",
    inviteFollowersToStartADiscussion: "邀請追蹤者透過發布現成的工作室歡迎訊息開始討論。",
    useTemplate: "使用範本",
    pinFeaturedPost: "置頂精選貼文",
    highlightReleaseSchedulesOrYourLatest: "將發行時程表或最新投票置頂於社群動態最上方。",
    managePin: "管理置頂",
    growYourCommunity: "壯大你的社群",
    inviteMoreFansToJoinBy: "透過分享你的頻道社群中心連結，邀請更多粉絲加入。",
    publicCreatorOnly: "公開 • 僅限創作者",
    creatorOnlyPostsModeActive: "僅限創作者發文模式已啟用",
    creatorOnly: "僅限創作者",
    myPosts: "我的貼文",
    saveModerationSettings: "儲存審核設定",
    promoteToModerator: "提升為版主",
    memberMutedFor15Minutes: "成員已靜音 15 分鐘。",
    mute15Minutes: "靜音 15 分鐘",
    notFound: "找不到",
    noNotifications: "沒有通知",
    tapToExpand: "點選以展開",
    mentionMessageCollapsedTapToShow: "提及（@）訊息已收合——點選以顯示",
    kidsProfile: "+ 兒童個人檔案",
    darkDefault: "深色（預設）",
    light: "淺色",
    amoledPureBlack: "AMOLED 純黑",
    highContrastWcagAaa: "高對比（WCAG AAA）",
    fullAnimations: "完整動畫",
    reducedMotion: "減少動態",
    offNoTransitions: "關閉（無轉場）",
    msg_56pxLarge: "56px（大）",
    comfortableDefault: "舒適（預設）",
    shortcutGuide: "快速鍵「?」指南",
    smooth60fps: "流暢60fps",
    batterySaver: "省電模式",
    maxQuality: "最高畫質",
    quietHoursOff: "安靜時段：關閉",
    viewer: "觀眾",
    incognitoOff: "無痕模式關閉",
    msg_2faTotpPasskeysAppLockPin: "雙重驗證／一次性密碼、通行金鑰、應用程式鎖定個人識別碼與工作階段",
    preferNotToSay: "不願透露",
    apply: "套用",
    thatNicknameIsReservedOrDisallowed: "該暱稱已保留或不允許使用。",
    saveAvatar: "儲存頭像",
    month: "月",
    standby: "待機",
    deviceSettings: "裝置設定",
    disabledAll: "全部停用",
    highBetterQualityClearerImages: "高（更佳畫質、更清晰的影像）",
    autoRecommended: "自動（建議）",
    adjustsToGiveYouTheBest: "自動調整，為你的狀況提供最佳體驗",
    higherPictureQuality: "更高畫質",
    usesMoreData: "使用更多數據",
    dataSaver: "省數據模式",
    lowerPictureQuality: "較低畫質",
    higherAudioQuality: "更高音質",
    availableForSomeVideosWithKurotube: "適用於部分具備庫羅影片 Premium 的影片。使用更多數據。",
    usesLessData: "使用較少數據",
    enableAutoPlay: "啟用自動播放",
    autoPlayOnWiFiData: "在無線網絡／免流量／行動網路上自動播放",
    default: "預設",
    browserPictureInPictureApiIs: "此瀏覽器無法使用瀏覽器子母畫面應用程式介面；備援迷你播放器保持啟用。",
    standardMode: "標準模式",
    autoBalanceVolumeBetweenDifferentVideos: "在不同影片間自動平衡音量",
    highDynamicMode: "高動態模式",
    retainMoreSoundDetailsButVolume: "保留更多聲音細節，但音量較小",
    downloadVideosToSdCardNo: "將影片下載至 SD 卡（此裝置上未偵測到可移除 SD 卡）",
    supporterRanksTierBadges: "支持者排名與階級徽章",
    activeViewersBuildChannelLoyaltyPoints: "活躍觀眾在庫羅影片直播期間累積頻道忠誠度點數，以登上熱門支持者排行榜並顯示頻道階級徽章。關閉此功能會隱藏你在排行榜上的排名並停用階級徽章。",
    liveWatchExpBonus: "直播觀看經驗值獎勵",
    yourKurotubeAccountSteadilyEarnsBonus: "你的庫羅影片帳號在積極觀看進行中的直播時，會持續獲得額外經驗值獎勵。",
    liveGiftStickerHighlights: "直播禮物與貼圖精選",
    animatedStickerMilestonesAndKurocoinSupport: "直播期間傳送的動畫貼圖里程碑與庫羅幣支持禮物，會在直播聊天動態中以醒目通知呈現。",
    copyDiagnosticInfo: "複製診斷資訊",
    submitFeedback: "提交意見回饋",
    notYetCertified: "尚未認證",
    msg_15Minutes: "15 分鐘",
    msg_30Minutes: "30 分鐘",
    msg_60Minutes: "60 分鐘",
    msg_120Minutes: "120 分鐘",
    postUnpinned: "貼文已取消置頂。",
    readMore: "…閱讀更多",
    postPublishedSuccessfully: "貼文已成功發布！",
    showSceneStrip: "顯示場景條",
    controlA: "控制（A）",
    variantB: "變體 B",
    variantC: "變體 C",
    aBExperimentDraftSaved: "A/B 實驗草稿已儲存。",
    addVariantC: "+ 新增變體 C",
    optionAExploreNorthCorridor: "選項 A — 探索北走廊",
    optionBReturnToMainDeck: "選項 B — 返回主甲板",
    startingPreFlightQa: "正在開始飛行前品質保證…",
    startPreFlightQa: "開始飛行前品質保證",
    allChecksPassedWithNoWarnings: "所有檢查皆通過且無警告",
    requiresAudioDecodeVideoMetadata: "需要音訊解碼＋影片中繼資料",
    totalViews: "總觀看次數",
    avgWatchTime: "平均觀看時間",
    interactionsReactions: "互動與反應",
    channelFollowers: "頻道追蹤者",
    trafficSources: "流量來源",
    viewerDevices: "觀眾裝置",
    estimatedRegionCountryLocale: "預估地區／國家（語言環境）",
    submitAppealRequest: "提交申訴請求",
    showMore: "顯示更多",
    anyoneCanSearchForAndView: "任何人都可以搜尋並檢視",
    anyoneWithTheLinkCanView: "擁有連結的任何人都可以檢視",
    onlyYouAndPeopleYouChoose: "僅你與你選擇的人可以檢視",
    pickADateAndTimeTo: "挑選日期與時間以公開你的影片或舉辦首播",
    private: "私人",
    createAdd: "建立並新增",
    webhookPaused: "網路鉤子已暫停。",
    deliveryAttemptedAndLoggedCheckEndpoint: "已嘗試傳送並記錄（若狀態為重試中，請檢查端點跨來源資源共用／伺服器）。",
    usageTester: "使用與測試人員",
    documentation: "文件",
    neverUsed: "從未使用",
    enable: "啟用",
    sendRequest: "傳送請求",
    localAudioReady: "本機音訊已就緒",
    cameraUnavailable: "相機無法使用",
    less_2: "較少",
    notMadeForKids: "非兒童內容",
    practiceMode: "練習模式",
    holdRiskyChatMessagesForReview: "保留有風險的聊天訊息以供審閱",
    showTopFansLeaderboardDuringLive: "直播期間顯示熱門粉絲排行榜",
    grantWatchTimeExpToViewers: "授予觀眾觀看時間經驗值",
    showLiveMilestoneCelebrations: "顯示直播里程碑慶祝活動",
    permissionRequired: "需要權限",
    reviewContributions: "審閱貢獻",
    commentsDanmaku: "留言與彈幕",
    communityPosts: "社群貼文",
    hideComment: "隱藏留言",
    hideDanmaku: "隱藏彈幕",
    attachImageOptional: "附加圖片（選填）",
    shortsVideo: "短片影片",
    manageContent: "管理內容",
    retentionViewsPerformance: "留存率、觀看次數與成效",
    uploadQueue: "上傳佇列",
    chunkedMultiPartUploads: "分塊與多部分上傳",
    premiereSchedule: "首播時程表",
    configureCountdownWaitingRoom: "設定倒數與等候室",
    statusAppeals: "狀態與申訴",
    policyAccountReviews: "政策與帳號審閱",
    deviceAudio: "裝置音訊",
    addSound: "新增聲音",
    startShortsRecording: "開始短片錄製",
    heldWiFiOnlyUploadIs: "已保留（資料節省設定中已啟用僅無線網絡上傳）",
    auto169HdRatioDetection: "自動（16:9 高清／比例偵測）",
    selectVideosToUpload: "選取要上傳的影片",
    recommendedForRegularVideosAutoShorts: "建議用於一般影片與自動短片",
    publishedDirectlyToTheKurotubeShorts: "直接發布至庫羅影片短片動態",
    groupSequentialEpisodesP1P2Etc: "將連續集數分組（P1、P2 等）",
    watchRelatedEpisode: "觀看相關集數",
    aiDisclosure: "人工智能揭露",
    tags: "標籤",
    includesPaidPromotion: "包含付費宣傳",
    uploadSubtitlesOrAutoGenerate: "上傳字幕或自動產生",
    manageMultiLanguageDubbing: "管理多語言配音",
    manageVideoVersions: "管理影片版本",
    thumbnailsPerLanguage: "每種語言的縮圖",
    manageVideoChapters: "管理影片章節",
    passedAllPreFlightQaChecks: "已通過所有飛行前品質保證檢查",
    xRayCardAdded: "X光卡片已新增。",
    addNewXRayCard: "新增 X光卡片",
    addXRayCard: "新增 X光卡片",
    suggestionSubmittedForCommunityVotingOwner: "建議已提交供社群投票與擁有者核准。",
    labelEGAnimeIntroEnd: "標籤（例如：動畫片頭／片尾字幕）",
    pending: "待處理",
    removedFromPlaylist: "已從播放清單移除",
    linkQr: "連結與 QR 碼",
    embed: "嵌入",
    signInToSaveStudyVocabulary: "登入以儲存學習單字。",
    captureVocabularyLoopLine: "擷取單字與循環台詞",
    saveVocabularyStudyMode: "儲存單字（學習模式）",
    moment: "時刻",
    closeVocabularyForm: "關閉單字表單",
    loopThisLine: "循環此台詞",
    repeatSegment: "重複片段",
    loopActive: "循環已啟用",
    loopLine: "循環台詞",
    tapAWordFromTheActive: "點選作用中字幕中的單字或直接編輯：",
    wordPhrase: "單字／詞組",
    eGNakama: "例如 ありがとう／nakama…",
    readingOptional: "讀法（選填）",
    eGArigatou: "例如 arigatou",
    meaningTranslation: "釋義／翻譯",
    eGThankYou: "例如 Thank you",
    additionalNotesOptional: "其他備註（選填）",
    usageContextOrGrammarNotes: "用法情境或文法備註…",
    openStudy: "開啟／study",
    saveToFlashcards: "儲存至抽認卡",
    signInToUseWatchLater: "登入以使用稍後觀看",
    videoLinkCopiedToClipboard: "影片連結已複製到剪貼簿！",
    unableToCopyLink: "無法複製連結",
    videoHiddenFromYourRecommendations: "影片已從你的推薦中隱藏",
    reportVideo: "檢舉影片",
    study: "學習",
    joinVoice: "加入語音",
    holdPttOrVKey: "按住 PTT（或 V 鍵）",
    micActive: "麥克風啟用中",
    listen: "聆聽",
    copyOrderNo: "複製訂單編號",
    demoBadgeHidden: "\"DEMO\" 徽章已隱藏。",
    startingDemoDataGeneration: "正在開始產生示範資料…",
    seeder: "產生器",
    gamification: "遊戲化",
    allStatuses: "全部狀態",
    video_2: "影片",
    removedVideo: "已移除影片",
    accountBanned: "帳號已封鎖。",
    info: "資訊",
    warning: "警告",
    thankYouForSupportingThisWeek: "感謝你支持本週的特別集數發布！請留意「影片與短片」分頁中的幕後花絮剪輯。",
    msg_2HoursAgo: "2 小時前",
    openAnimationCollection1BigBuck: "開放動畫合集 #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "開放動畫合集 #2 — Sintel 4K 奇幻",
    openAnimationCollection3CaminandesLlamigos: "開放動畫合集 #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "開放動畫合集 #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 幀/秒快速動態直式測試 — 高影格精度",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 幀/秒極限動作 — 慢動作清晰度",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 天前",
    verticalOceanWavesHdTropicalScenery: "直式海洋波浪 — 高清熱帶風景",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 天前",
    polls: "投票",
    writeAPostOrDiscussionFor: "為此頻道撰寫貼文或討論…",
    joinCircle: "加入圓圈",
    sendAMessageToTheChat: "傳送訊息至聊天室…",
    joinCircleToSendMessages: "加入圓圈以傳送訊息",
    rsvpConfirmed: "RSVP 已確認！",
    watchPartyReminderEnabled: "Watch Party 提醒已啟用！",
    wiFiCellular: "無線網絡與行動網路",
    popularTopics: "熱門主題",
    yourFeedbackHasBeenNotedTo: "你的意見回饋已記錄，將用於改善本指南。",
    copySteps: "複製步驟",
    collapseAllSteps: "收合全部步驟",
    kurowrappedCardDownloaded: "庫羅年度回顧卡片已下載！",
    memoryCardDownloaded: "回憶卡片已下載。",
    clips: "剪輯",
    badges: "徽章",
    tapArrowsToBrowseOtherDates: "點選箭頭以瀏覽其他日期",
    allActive: "全部啟用中",
    archive: "封存",
    personal: "個人",
    directChat: "私訊",
    unarchived: "已取消封存。",
    notes: "筆記",
    note: "備註",
    importantPriority: "重要與優先",
    readyToPreview: "可預覽",
    buildDigest: "建立摘要",
    newVideoAlertsFromChannelsYou: "你追蹤的頻道的最新影片提醒、留言回覆與互動將即時顯示在這裡。",
    setPriority: "設定優先順序",
    markAsRead: "標記為已讀",
    markChannelPriority: "標記頻道優先",
    unlockPrivateVault: "解鎖私人保險庫",
    offItemsRemainInThisVault: "關閉：項目仍保留在此保險庫清單中，但會在主要動態中保持可見。",
    vaultQuickHideDisabled: "保險庫快速隱藏已停用",
    wellbeing: "健康",
    lockedByAppLockPin: "已由應用程式鎖定個人識別碼鎖定",
    playVideo: "播放影片",
    pauseShort: "暫停短片",
    youGuest: "你（訪客）",
    noShortsVideos916Yet: "尚無短片影片（9:16）",
    resetFiltersToGetBackTo: "重設篩選條件以回到享受所有庫羅影片短片。",
    sendFeedback: "傳送意見回饋",
    masterClockFree: "主時鐘：自由",
    content: "內容",
    premiere: "首播",
    appeals: "申訴",
    allDueCardsCompleted: "所有到期卡片已完成！",
    theSm2AlgorithmHasScheduled: "SM-2演算法已根據您的熟練度排程下一次複習。",
    again: "再來一次",
    msg_1Day: "1 天",
    hard: "困難",
    good: "良好",
    easy: "簡單",
    msg_1TokensColors: "1. 權杖與色彩",
    msg_2TypographyKurofont: "2. 字型（KuroFont）",
    msg_3TakoMascot6Poses: "3. 塔科吉祥物（6 種姿勢）",
    msg_426SvgIconSet: "4. 26 個 SVG 圖示集",
    msg_5BaseUiComponents: "5. 基礎用戶介面元件",
    darkMode: "深色模式",
    sensorReady: "感測器已就緒",
    network: "網路",
    power: "電源",
    bedtimeModeActiveNow: "就寢模式現已啟用",
    enableBedtimeModeNowTestUi: "立即啟用就寢模式（測試用戶介面變暗）",
    kidsProfileAvailable: "兒童個人檔案可用",
    sendRecoveryLink: "傳送復原連結",
    saveNewPassword: "儲存新密碼",
    passwordReset: "密碼重設",
    localAccountPasswordResetRequestClick: "本機帳號密碼重設請求。點擊下方按鈕以重設密碼。",
    experimentConfigurationSaved: "實驗設定已儲存。",
    videoTitleAndThumbnailRestoredTo: "影片標題與縮圖已還原至實驗前基準。",
    newTrackContributionPendingReview: "新音軌貢獻待審閱",
    trackContributionRejected: "音軌貢獻已拒絕",
    trackContributionApproved50Exp: "音軌貢獻已核准！（+50 經驗值）",
    channelNotFound: "找不到頻道。",
    privateOrUnlistedPlaylistsAreNot: "私人或未列出的播放清單不會透過公開動態公開。",
    kurotubePlaylist: "庫羅影片播放清單",
    channelNotFoundInLocalKurotube: "本機庫羅影片目錄中找不到頻道。",
    alreadySubscribed: "已訂閱。",
    signInToImportOpmlSubscriptions: "登入以匯入訂閱清單訂閱。",
    simulatedTemporaryFailureWhileWritingSubscription: "寫入訂閱時發生模擬暫時性失敗。",
    channelIsNoLongerAvailable: "頻道已不再可用。",
    failedToSubscribeToThisChannel: "訂閱此頻道失敗。",
    dailyCheckIn: "每日簽到",
    missionRewardClaim: "任務獎勵領取",
    highlightVote: "精選投票",
    msg_127001Local2fa: "127.0.0.1（本機＋雙重驗證）",
    verifyYourKurotubeAccount: "驗證你的庫羅影片帳號",
    ifTheEmailIsRegisteredA: "若該電子郵件已註冊，重設連結已傳送至您的收件匣（請查看 /dev/郵箱）。",
    resetYourKurotubePassword: "重設你的庫羅影片密碼",
    passwordResetLinkHasBeenSent: "密碼重設連結已傳送至 /dev/郵箱！",
    autoSummaryHighQualityAnimeAnd: "自動摘要：由庫羅影片呈現的高品質動畫與遊戲內容。",
    usernameMustBe330Characters: "使用者名稱必須為 3–30 個字元（小寫字母、數字、_、.、-）",
    invalidEmailFormat: "電子郵件格式無效",
    videoTitleCannotBeEmpty: "影片標題不可為空",
    videoTitleMax100Characters: "影片標題最多 100 個字元",
    commentCannotBeEmpty: "留言不可為空",
    commentMax2000Characters: "留言最多 2,000 個字元",
    clipTitleIsRequired_2: "需要剪輯標題",
    clipDurationMustBeBetween5: "剪輯時長必須介於 5 到 60 秒之間",
    seriesTitleIsRequired: "需要系列標題",
    seasonTitleIsRequired: "需要季度標題",
    episodeTitleAndVideoReferenceAre: "需要集數標題與影片參照",
    invalidWatchlistStatus: "觀看清單狀態無效",
    seriesRatingMustBeBetween1: "系列評分必須介於 1 到 10 之間",
    releaseScheduleMustHaveATitle: "發行時程表必須有標題與有效的 UTC ISO 時間",
    subtitleAudioContributionDataIsIncomplete: "字幕／音訊貢獻資料不完整",
    contributionRequestMustIncludeVideoType: "貢獻請求必須包含影片、類型與語言",
    interactiveEventMustHaveAPrompt: "互動活動必須有提示與 2–4 個選項",
    invalidTimelineReactionEmojiOrTimestamp: "時間軸反應表情符號或時間戳記無效",
    securityAuditLogRequiresUidAction: "安全性稽核記錄需要 uid、動作與摘要。",
    sensitiveDataCannotBeStoredIn: "敏感資料不得儲存於稽核記錄中。",
    mfaCredentialsRequireOwnerUid: "多重驗證憑證需要擁有者 uid。",
    mfaSecretsPinsOrRecoveryCodes: "多重驗證密鑰、個人識別碼或復原碼不得以明文儲存。",
    invalidSpoilerProgress: "劇透進度無效。",
    xRayCardRequiresVideoidAnd: "X光卡片需要 videoId 與標題。",
    xRayCardTimeRangeMust: "X光卡片時間範圍必須滿足0 <= startSec < endSec。",
    xRaySuggestionRequiresATitle: "X光建議需要標題。",
    invalidXRaySuggestionCategory: "X光建議分類無效。",
    invalidXRaySuggestionTimeRange: "X光建議時間範圍無效。",
    vocabularyEntryRequiresAWordAnd: "單字條目需要單字與影片參照。",
    invalidVocabularyTimestamp: "單字時間戳記無效。",
    sm2StudyCardMustLink: "SM-2學習卡片必須連結至單字條目。",
    sm2EaseFactorMinimumIs: "SM-2簡易度下限為1.3。",
    invalidSm2Interval: "SM-2間隔無效。",
    invalidPrivateVaultStructure: "私人保險庫結構無效。",
    timeCapsuleRequiresVideoAuthorUnlock: "時間膠囊需要影片、作者、解鎖時間與時區。",
    timeCapsuleContentMustBe1: "時間膠囊內容必須為 1 至 1500 個字元。",
    invalidTimeCapsuleUnlockTimeFormat: "時間膠囊解鎖時間格式無效。",
    invalidWatchRoomVoiceParticipantData: "觀看房語音參與者資料無效。",
    incompleteWebrtcSignal: "WebRTC 訊號不完整。",
    aBExperimentRequiresAtLeast: "A/B 實驗至少需要 2 個變體與影片參照。",
    maximum3ThumbnailVariantsAnd2: "每個 A/B 實驗最多 3 個縮圖變體與 2 個標題變體。",
    invalidABExperimentTelemetry: "A/B 實驗遙測資料無效。",
    invalidABEventType: "A/B 事件類型無效。",
    invalidCommunityHighlightVote: "社群精選投票無效。",
    invalidVideoHighlightConfiguration: "影片精選設定無效。",
    invalidHighlightMode: "精選模式無效。",
    invalidPreFlightQaReport: "飛行前品質保證報告無效。",
    settingsDocumentRequiresUidAndGroupid: "設定文件需要 uid 與 groupId。",
    unsupportedSettingsSchemaVersion: "不支援的設定結構描述版本。",
    feedbackCategoryIsRequired: "需要意見回饋分類。",
    feedbackMessageMustBeBetween5: "意見回饋訊息必須介於 5 到 4000 個字元之間。",
    kurotubeSecurity: "庫羅影片安全性",
    newDeviceLoginDetected: "偵測到新裝置登入",
    totp2faAuthenticatorEnabledOnAccount: "帳號已啟用一次性密碼雙重驗證驗證器。",
    totp2faAuthenticatorDisabled: "一次性密碼雙重驗證驗證器已停用。",
    totpChallengeVerifiedSuccessfully: "一次性密碼挑戰已成功驗證。",
    msg_10NewSingleUseRecoveryCodes: "已產生 10 組新的單次復原碼。",
    invalidOrAlreadyUsedRecoveryCode: "復原碼無效或已使用。",
    webauthnPasskeyVerificationSucceeded: "網絡認證通行金鑰驗證成功。",
    passkeyRemovedFromAccount: "通行金鑰已從帳號移除。",
    appLockDisabled: "應用程式鎖定已停用。",
    appLockUnlockedWithPin: "應用程式鎖定已使用個人識別碼解鎖。",
    appLockPinAttemptFailed: "應用程式鎖定個人識別碼嘗試失敗。",
    directMessage: "私訊",
    image: "[圖片]",
    messageDeleted: "訊息已刪除",
    dynamicsPost: "動態貼文",
    postComment: "貼文留言",
    casualHangoutForCircleMembers: "圓圈成員的輕鬆聚會",
    episodeTheoriesLoreRecommendations: "集數理論、傳說與推薦",
    yourCircleMembershipRequestHasBeen: "您的圓圈成員資格請求已接受。",
    circleRoomMessage: "圓圈房間訊息",
    messageDeletedByModerator: "訊息已由版主刪除",
    messageRemovedByModerator: "訊息已由版主移除",
    kurotubeModeration: "庫羅影片審核",
    accountWarning: "帳號警告",
    accountSuspended: "帳號已停權",
    kurotubeAppealsTeam: "庫羅影片申訴團隊",
    appealRejected: "申訴已拒絕",
    timeCapsule: "時間膠囊",
    timeCapsuleUnlocked: "時間膠囊已解鎖",
    videoWasRemovedOrHiddenBy: "影片在膠囊解鎖前已因審核而移除或隱藏。",
    videoCommentsWereDisabledByThe: "解鎖時間到達時，創作者已停用影片留言。",
    timelineReactions: "時間軸反應",
    directMessage_2: "私訊",
    videoReaction: "影片反應",
    videoComment: "影片留言",
    commentReaction: "留言反應",
    videosSavedToWatchLater: "影片已儲存至稍後觀看。",
    signInToJoinWatchRoom: "登入以加入觀看房語音聊天。",
    yourAccountIsRestrictedFromAccessing: "你的帳號受限制，無法存取語音聊天。",
    thisPrivateCircleWatchPartyRoom: "此私人圓圈 Watch Party 房間僅限圓圈成員存取。",
    approvedByOwner: "已由擁有者核准。",
    xmlDocumentsWithExternalDoctypeEntity: "基於安全性（XXE 防護），系統會拒絕含有外部 DOCTYPE／ENTITY 的 XML 文件。",
    unsafeXmlurl: "不安全的 xmlUrl。",
    unsafeHtmlurl: "不安全的 htmlUrl。",
    unrecognizedFileFormatUseAValid: "無法辨識的檔案格式。請使用有效的 JSON 或訂閱清單檔案。",
  },
};
