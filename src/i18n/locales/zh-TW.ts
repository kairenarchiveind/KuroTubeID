import type { en } from './en';

export const zhTW: typeof en = {
  common: {
    appName: "庫羅影片",
    tagline: '現代化影音串流平台',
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
    backToHome: '返回首頁',
    pageNotFound: '找不到頁面',
    pageNotFoundDesc: '庫羅搜遍了整片海洋深處，還是找不到這個頁面 :(',
    viewAll: '查看全部',
  },
  nav: {
    home: '首頁',
    shorts: '短影音',
    subscriptions: '追蹤',
    profile: '你',
    history: '觀看紀錄',
    playlists: '播放清單',
    watchLater: '稍後觀看',
    likedVideos: '喜歡的影片',
    wallet: '虛擬貨幣錢包',
    rewards: '庫羅獎勵',
    shop: '庫羅商店',
    kurotubestudio: '庫羅影片工作室',
    helpCenter: '說明中心',
    styleGuide: '樣式指南（開發用）',
  },
  kuroCoin: {
    title: '庫羅影片虛擬貨幣',
    totalCoins: '虛擬貨幣餘額',
    coinRate: '僅限虛擬使用 • 無實際金錢價值',
    withdrawal: '庫羅商店',
    withdrawableBalance: '累計獲得',
    balanceUnderReview: '累計花費',
    monthlyDetails: '每月貨幣與經驗值帳本',
    income: '獲得',
    expenditure: '花費',
    viewAllMonths: '查看所有月份',
    noRecords: '此期間尚無貨幣或經驗值活動紀錄。',
    buyCoins: '每日簽到與任務',
    topUp: '賺取貨幣',
    exchangeRateNote: '庫羅幣 100% 為虛擬貨幣。您可以透過觀看時長、留言、每日簽到、任務與創作者互動來賺取 — 無需實際金錢付款或兌現。',
    withdrawalNotice: '在庫羅商店使用虛擬貨幣購買頭像框、彈幕樣式、貼圖包與庫羅吉祥物服裝。',
  },
  header: {
    searchAria: '搜尋列',
    uploadTooltip: '上傳新影片',
    notificationsTooltip: '活動通知',
    mascotTooltip: '你好！我是庫羅，庫羅影片的官方吉祥物！',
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
    heroSubtitle: '免費影片上傳平台，以高達 240 幀／秒的精美畫質觀看原創影片，搭配現代視覺主題。',
    exploreBtn: '探索內容',
    featuredTitle: '精選影片',
    latestUploads: '最新上傳',
    categoryAll: '全部',
    categoryAnime: '動畫音樂影片',
    categoryGaming: '遊戲與實況',
    categoryMusic: '翻唱與混音',
    categoryTutorial: '動畫教學',
    categoryVlog: '御宅影片日誌',
  },
  stages: {
    stage1: '第 1 階段：基礎與設計系統（進行中）',
    stage2: '第 2 階段：影片播放器與觀看頁面',
    stage3: '第 3 階段：進階搜尋與篩選',
    stage4: '第 4 階段：直式 60幀／秒庫羅短影音',
    stage5: '第 5 階段：紀錄、播放清單與收藏',
    stage6: '第 6 階段：追蹤與頻道',
    stage7: '第 7 階段：驗證與使用者帳號',
    stage8: '第 8 階段：創作者工作室與影片管理',
    stage9: '第 9 階段：影片上傳與處理流程',
    stage10: '第 10 階段：留言、彈幕與互動',
    stage11: '第 11 階段：自動人工智慧智慧字幕',
    stage12: '第 12 階段：創作者貨幣與打賞',
    stage13: '第 13 階段：離線快取與同步模式',
  },
  styleguide: {
    title: '庫羅影片設計系統與代幣展示',
    subtitle: '設計標記、字體、自訂 SVG 圖示集與基礎使用者介面元件的完整展示。',
    colorsSection: '1. 色彩調色盤與主題代幣',
    typographySection: '2. 字體排版與庫羅字體',
    mascotSection: '3. 庫羅吉祥物（迷你藍色章魚）6 種表情',
    iconsSection: '4. 自訂 SVG 圖示集（26 個圖示，含微動畫）',
    componentsSection: '5. 可重複使用的基礎使用者介面元件',
  },
};

export const zhTWNative = {
  appName: "庫羅影片",
  mascotLogoDesc: "庫羅影片標誌",
  errorLoadTitle: "載入頁面失敗",
  errorLoadFallback: "庫羅影片在載入介面時發生錯誤。點選下方按鈕再試一次。",
  actionRetry: "重新載入",
  bootFailedTitle: "啟動庫羅影片失敗",
  bootReload: "重新載入",
  shareTitle: "分享",
  voicePermissionDenied: "麥克風權限已拒絕",
  voiceNoMatch: "無語音比對結果",
  voiceTimeout: "語音逾時",
  voiceAudioError: "錄音錯誤",
  voiceNetworkError: "網路錯誤",
  voiceUnknownError: "語音錯誤 {error}",
  voiceRecognizerUnavailable: "語音辨識無法使用",
  voiceStartFailed: "啟動語音辨識失敗",
  chooserAll: "選取檔案（影片、照片、音訊、文件）",
  chooserVideoOrImage: "選取影片或圖片",
  chooserVideo: "選取影片",
  chooserAudio: "選取音訊檔案",
  chooserSubtitle: "選取字幕檔案",
  chooserImage: "選取圖片 / GIF",
  chooserFile: "選取檔案",
  assetMissingError: "在資源中找不到內附的 index.html。",
  appLoadErrorPrefix: "載入應用程式失敗：{detail}",
  appUnresponsiveError: "應用程式內容沒有回應。",
  rendererStoppedError: "網頁檢視渲染器意外停止。",
} as const;


export interface ZhTWHelpStepSeed {
  title: string;
  description: string;
  keywords?: string[];
}

export interface ZhTWHelpTopicSeed {
  title: string;
  summary: string;
  prerequisites?: string;
  notes?: string;
  steps: ZhTWHelpStepSeed[];
}

export const zhTWVideos = {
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
      "description": "以 4K 呈現的官方開源奇幻動畫電影，支援多語言字幕。",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition",
      "timestamp": "昨天",
      "description": "用於庫羅影片播放效能測試的開源 4K 60幀／秒動畫短片。",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "4 天前",
      "description": "以霧氣瀰漫的山巒為背景、搭配電影級體積光效的詩意動畫短片。",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Showcase",
      "timestamp": "2 小時前",
      "description": "原生 240 幀／秒技術動態測試，用於檢查影格流暢度與播放器反應。",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Studio Original — Big Buck Bunny 4K 60FPS",
      "timestamp": "22 小時前",
      "description": "開源 4K 60幀／秒動畫展示。",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Master Symphony Concert HD",
      "timestamp": "7 天前",
      "description": "管弦樂演出，搭配清澈的錄音室音質。",
      "likesFormatted": "41.0K"
    },
    "bv3": {
      "title": "Behind The Scenes: Caminandes Rigging & Animation Workflow",
      "timestamp": "10-28",
      "description": "開放式 3D 角色骨架、燈光與合成解析。",
      "likesFormatted": "8.2K"
    },
    "bv4": {
      "title": "Twilight Vibes & Acoustic Studio Chill Session",
      "timestamp": "10-20",
      "description": "適合讀書與工作的放鬆原聲音樂，音質清澈。",
      "likesFormatted": "53.9K"
    },
    "bv5": {
      "title": "Tears of Steel 4K — Sci-Fi & VFX Compositing Breakdown",
      "timestamp": "10-12",
      "description": "4K 解析度的開源科幻特效電影製作展示。",
      "likesFormatted": "14.1K"
    },
    "bv6": {
      "title": "Open Film Archive: Elephants Dream 1080p Remaster",
      "timestamp": "09-30",
      "description": "Blender 基金會經典開源電影作品，以高畫質解析度呈現。",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "來自地球軌道的美國國家航空暨太空總署官方 4K 50幀／秒紀錄片畫面。",
      "likesFormatted": "67.3K"
    },
    "bv8": {
      "title": "Dolphins & Coral Reefs — Pelagic Documentary",
      "timestamp": "昨天",
      "description": "畫質清澈的高畫質海洋野生動物畫面。",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "Polar Glacier Expedition & Ice Landscapes",
      "timestamp": "08-20",
      "description": "記錄冰川地貌與極地氣候動態的紀錄片。",
      "likesFormatted": "1.9K"
    },
    "bv10": {
      "title": "Oceans & Twilight Shores — Visual Relaxation Compilation",
      "timestamp": "06-10",
      "description": "以高畫質解析度呈現的海浪與寧靜海岸風景。",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Open Animation Collection #1 — Big Buck Bunny 4K",
      "timestamp": "1 年前",
      "description": "開放授權 4K 60幀／秒動畫典藏。",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Open Animation Collection #2 — Sintel 4K Fantasy",
      "timestamp": "1 年前",
      "description": "Sintel 4K 的印尼文與日文字幕版。",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Open Animation Collection #3 — Caminandes Llamigos",
      "timestamp": "11 個月前",
      "description": "適合所有年齡層的輕鬆喜劇動畫。",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Open Animation Collection #4 — Spring Mountain Prelude",
      "timestamp": "9 個月前",
      "description": "霧氣瀰漫山巒中，牧羊人與森林精靈的故事。",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Fast Motion 240 FPS Test — High Frame Precision",
      "timestamp": "1 天前",
      "description": "直式短影音格式的高影格率 240 幀／秒測試。",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Motion Clarity",
      "timestamp": "3 天前",
      "description": "用於直式清晰度測試的原生 120 幀／秒快動作短片。",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "6 天前",
      "description": "開放授權的高解析度直式海岸畫面。",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — 在庫羅影片以高畫質呈現。您的上次播放位置會自動儲存，方便您隨時繼續觀看。",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "最新庫羅影片發行 [工作室展示]",
    "streamTitle": "庫羅影片直播 — 影片 #{id}",
    "justNowTimestamp": "剛剛",
    "defaultDescription": "庫羅影片官方播送，自動以本機儲存空間追蹤播放位置。",
    "defaultLikesFormatted": "12.4K"
  }
};

export const zhTWLegal: Record<'terms' | 'privacy' | 'guidelines', {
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
          "使用庫羅影片即表示您同意遵守本服務條款及所有適用的當地法律。",
          "您必須年滿 13 歲（或您所在司法管轄區的最低數位同意年齡），或使用由家長或監護人管理的受監督兒童個人檔案。"
        ]
      },
      "user-content": {
        "heading": "2. 創作者內容與智慧財產權",
        "paragraphs": [
          "創作者保留其上傳至庫羅影片的原創動畫、翻唱、影片日誌、字幕與留言的所有權。",
          "您授權庫羅影片非專屬授權，以在動態消息與嵌入內容中託管、轉碼、加上字幕、加上浮水印（由您啟用時）並散佈您已發布的影片。",
          "請勿上傳未經授權的受版權保護劇集、惡意軟體或誤導性詮釋資料。"
        ]
      },
      "virtual-coins": {
        "heading": "3. 虛擬庫羅幣與獎勵",
        "paragraphs": [
          "庫羅幣與觀看時長經驗值皆為 100% 虛擬點數，透過社群參與與觀看活動獲得，不具任何實際金錢價值，且不得購買、出售、對外轉讓或兌換現金。"
        ]
      },
      "conduct": {
        "heading": "4. 反騷擾與審核",
        "paragraphs": [
          "違反社群規範或規避收件者反騷擾偏好設定的帳號，可能面臨內容移除、留言限制、暫時停權或永久封鎖，並可透過應用程式內的申訴流程處理。"
        ]
      },
      "contact": {
        "heading": "5. 法律與支援聯絡方式",
        "paragraphs": [
          "如有條款諮詢或通知，請聯絡 support@kurotube.app，或透過「設定 -> 說明與政策 -> 傳送意見回饋」在應用程式內提交報告。"
        ]
      }
    }
  },
  "privacy": {
    "title": "庫羅影片隱私權政策",
    "subtitle": "透明揭露庫羅影片如何處理帳號個人檔案、偏好設定、本機儲存空間與安全資料。",
    "sections": {
      "data-collected": {
        "heading": "1. 您提供的資訊與本機優先儲存",
        "paragraphs": [
          "庫羅影片會將您的帳號個人檔案（暱稱、頭像、性別、出生日期、簡介、UID）、全部 12 個核心類別與進階分頁的設定、觀看紀錄、播放清單與離線下載內容，儲存在您裝置上的索引資料庫與本地儲存中。",
          "裝置綁定設定（SD 卡選擇與本機快取清理時間戳記）僅保留於此裝置，絕不會覆寫其他裝置。"
        ]
      },
      "privacy-controls": {
        "heading": "2. 您的隱私與安全控制",
        "paragraphs": [
          "您可以控制追蹤、喜歡的影片與播放清單的可見度、無痕瀏覽模式、觀看紀錄自動刪除期間（7/30/90 天）、私人保險庫個人識別碼鎖定、私訊智慧篩選、關鍵字封鎖清單與反騷擾限制。",
          "帳號安全通知預設保持啟用，即使在勿擾模式期間仍可提醒您，讓未經授權的活動不會被隱藏。"
        ]
      },
      "export-deletion": {
        "heading": "3. 資料匯出、保留與刪除",
        "paragraphs": [
          "您可以隨時在「設定 -> 進階 -> 資料與儲存空間」匯出完整的 JSON 備份或訂閱清單檔案，或在不影響離線影片的情況下清除應用程式快取空間。",
          "隱私與資料保護問題可寄至 privacy@kurotube.app。"
        ]
      }
    }
  },
  "guidelines": {
    "title": "庫羅影片社群規範",
    "subtitle": "讓庫羅影片對動畫迷與創作者保持友善、不暴雷且互相尊重。",
    "sections": {
      "respect": {
        "heading": "1. 互相尊重、零騷擾",
        "paragraphs": [
          "禁止仇恨言論、人肉搜尋、針對性騷擾或不請自來的露骨私訊。創作者可將留言、意見與私訊限制為已追蹤的帳號，或封鎖辱罵的使用者。"
        ]
      },
      "spoilers": {
        "heading": "2. 標註動畫與漫畫劇透",
        "paragraphs": [
          "對於包含近期劇集劇情轉折的留言、彈幕或社群貼文，請務必開啟劇透標籤，讓劇透防護功能保護其他粉絲。"
        ]
      },
      "safety-reporting": {
        "heading": "3. 檢舉與申訴",
        "paragraphs": [
          "可直接從任何影片、留言或聊天檢舉違規行為，或聯絡 safety@kurotube.app。執法警告與移除內容可在創作者工作室內清楚申訴。"
        ]
      }
    }
  }
};

export const zhTWZones = {
  "zones": {
    "anime": {
      "name": "動畫",
      "description": "當季動畫系列、動畫音樂影片、作畫解析與最新劇集評論。",
      "tagline": "作畫、動畫音樂影片與當季",
      "subCategories": {
        "seasonal-series": "當季系列",
        "anime-mv": "動畫音樂影片 / 動畫音樂影片",
        "sakuga": "作畫與解析",
        "anime-recommendations": "推薦"
      }
    },
    "animation": {
      "name": "動畫製作",
      "description": "原創 2D/3D 動畫、電腦特效、角色骨架與獨立動畫家展示。",
      "tagline": "2D、3D 電腦特效與獨立",
      "subCategories": {
        "animation-2d": "2D 動畫",
        "animation-3d": "3D 與電腦特效",
        "motion-graphics": "動態圖形",
        "indie-short": "獨立短片"
      }
    },
    "music": {
      "name": "音樂",
      "description": "日本流行音樂翻唱、管弦樂配樂、放鬆低傳真、原聲吉他與原創編曲。",
      "tagline": "原聲帶、低傳真與翻唱",
      "subCategories": {
        "cover-acoustic": "翻唱與原聲",
        "ost-orchestra": "原聲帶與管弦樂",
        "lofi-chill": "低傳真與放鬆",
        "synth-electronic": "合成器與電子"
      }
    },
    "dance": {
      "name": "舞蹈",
      "description": "偶像舞蹈翻跳、傳統群島舞蹈與現代街頭自由風格。",
      "tagline": "編舞與舞台",
      "subCategories": {
        "dance-cover": "舞蹈翻跳",
        "traditional-dance": "傳統舞蹈",
        "freestyle": "自由風格與街舞"
      }
    },
    "games": {
      "name": "遊戲",
      "description": "精彩遊戲實況、首領戰攻略、劇情深度解析與電競精華。",
      "tagline": "電競、劇情與實況",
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
      "description": "網頁與安卓程式設計、創意教學、裝置評測與實用人工智慧。",
      "tagline": "程式設計、裝置與人工智慧",
      "subCategories": {
        "coding-ai": "程式設計與人工智慧",
        "gadget-reviews": "裝置評測",
        "uiux-creative": "設計與創意"
      }
    },
    "lifestyle": {
      "name": "生活風格",
      "description": "日常影片日誌、美學桌面佈置、生產力日常與旅行。",
      "tagline": "影片日誌、佈置與旅行",
      "subCategories": {
        "daily-vlog": "日常影片日誌",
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
      "description": "獨立短片、攝影解析與電影色彩調色。",
      "tagline": "電影、工作室與獨立",
      "subCategories": {
        "short-film": "短片",
        "cinematography": "攝影"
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

export const zhTWSettingsSchema: {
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
      "description": "上傳、正方形裁剪或移除個人檔案圖片（最大 5 MB JPG/PNG/WebP）。"
    },
    "S01-02": {
      "label": "暱稱",
      "description": "2–24 個字元，經過不雅用語篩選，更改間隔 7 天冷卻期。"
    },
    "S01-03": {
      "label": "性別",
      "description": "選擇男性、女性、非二元性別或不願透露。"
    },
    "S01-04": {
      "label": "出生日期",
      "description": "無障礙日期選擇器；不可選擇未來日期；變更時要求確認。"
    },
    "S01-05": {
      "label": "個人簽名",
      "description": "多行簡介，最多 120 個字元，附即時計數。"
    },
    "S01-06": {
      "label": "UID（唯一識別碼）",
      "description": "唯讀帳號識別碼，附一鍵複製按鈕。"
    },
    "S01-07": {
      "label": "行動條碼個人檔案",
      "description": "可離線使用的個人檔案行動條碼，支援儲存、分享與複製連結。"
    },
    "S02-01": {
      "label": "圖表統計",
      "description": "每日、每週與每月觀看時長圖表，含分類拆分與無障礙資料表。"
    },
    "S02-02": {
      "label": "就寢時間提醒我",
      "description": "在睡眠時段顯示柔和的放鬆提示，含 10 分鐘小睡與關閉。"
    },
    "S02-03": {
      "label": "提醒我休息一下",
      "description": "在所選間隔（15–90 分鐘）暫停正在播放的內容，含繼續或關閉。"
    },
    "S02-04": {
      "label": "短影音動態上限",
      "description": "當每日短影音觀看時長達到上限時，顯示章魚停看卡片。"
    },
    "S03-01": {
      "label": "主開關",
      "description": "開啟裝置作業系統或瀏覽器通知權限設定。"
    },
    "S03-02": {
      "label": "勿擾模式",
      "description": "靜音非關鍵通知，同時保持帳號安全提醒啟用。"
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
      "label": "追蹤",
      "description": "當追蹤的創作者上傳新影片或首播時通知。"
    },
    "S03-06": {
      "label": "動畫／戲劇更新提醒",
      "description": "當追蹤的動畫或戲劇上架時通知。"
    },
    "S03-07": {
      "label": "系列更新提醒",
      "description": "當追蹤的系列有新劇集或新季時通知。"
    },
    "S03-08": {
      "label": "搜尋內容更新提醒",
      "description": "針對已儲存的搜尋主題與新的相符上傳發出提醒。"
    },
    "S03-09": {
      "label": "其他追蹤／排程提醒",
      "description": "來自追蹤頻道與首播的額外提醒。"
    },
    "S03-10": {
      "label": "推薦影片",
      "description": "符合您興趣的精選影片推薦。"
    },
    "S03-11": {
      "label": "推薦創作方式",
      "description": "創作者靈感、熱門範本與混搭挑戰。"
    },
    "S03-12": {
      "label": "我的頻道活動",
      "description": "追蹤者里程碑、社群互動與頻道提及。"
    },
    "S03-13": {
      "label": "我的留言活動",
      "description": "您發表留言的回覆、創作者愛心與按讚。"
    },
    "S03-14": {
      "label": "宣傳內容與優惠",
      "description": "僅限主動訂閱的季節活動與精選宣傳公告。"
    },
    "S03-15": {
      "label": "提及",
      "description": "當其他創作者或使用者 @提及您的代稱時通知。"
    },
    "S03-16": {
      "label": "產品更新",
      "description": "功能發布、改進與平台公告。"
    },
    "S03-17": {
      "label": "在電視上觀看",
      "description": "投放或配對智慧電視裝置時的通知。"
    },
    "S03-18": {
      "label": "停用聲音與震動",
      "description": "顯示靜音通知，不發出通知音效或觸覺震動。"
    },
    "S03-19": {
      "label": "現正播放",
      "description": "在背景播放期間顯示持續性的媒體控制通知。"
    },
    "S03-20": {
      "label": "他人重用我的內容",
      "description": "當觀眾從您的影片建立剪輯、反應或合拍時通知。"
    },
    "S03-21": {
      "label": "上傳服務通知",
      "description": "上傳完成、編碼就緒與預檢品質保證結果的提醒。"
    },
    "S03-22": {
      "label": "加值服務通知",
      "description": "創作者徽章、季節任務獎勵與虛擬貨幣更新。"
    },
    "S03-23": {
      "label": "帳號安全通知",
      "description": "新裝置登入、密碼／個人識別碼變更與多重驗證的關鍵提醒。"
    },
    "S03-24": {
      "label": "應用程式內頂部橫幅提醒",
      "description": "在庫羅影片內瀏覽時顯示不阻擋操作的頂部通知橫幅。"
    },
    "S04-01": {
      "label": "通知",
      "description": "啟用或靜音收到的私訊與聊天室通知。"
    },
    "S04-02": {
      "label": "私訊智慧篩選",
      "description": "自動篩選垃圾訊息、可疑連結與未知寄件者的訊息爆發。"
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
      "description": "選擇誰的按讚會在您的影片與留言上觸發通知。"
    },
    "S04-06": {
      "label": "新追蹤者",
      "description": "新追蹤者的「近期通知、永不或提醒我」摘要。"
    },
    "S04-07": {
      "label": "收合提及使用者的訊息",
      "description": "將多重提及的討論串訊息收合為精簡的可展開預覽。"
    },
    "S04-08": {
      "label": "封鎖清單管理",
      "description": "查看並解除封鎖已封鎖的使用者；與隱私權封鎖使用者直接同步。"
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
      "label": "僅在無線網路下自動準備安裝套件",
      "description": "僅在連接未計量無線網路時預先準備應用程式殼層更新。"
    },
    "S05-04": {
      "label": "剪貼簿自動跳轉",
      "description": "當您貼上／聚焦庫羅影片連結時，顯示明確的橫幅提示。"
    },
    "S05-05": {
      "label": "截圖快速分享",
      "description": "在播放器畫面擷取後顯示快速分享按鈕（遵守保險庫／無痕規則）。"
    },
    "S05-06": {
      "label": "計時器",
      "description": "在停用、15、30、60、120 分鐘或自訂時長後自動暫停播放。"
    },
    "S06-01": {
      "label": "行動網路影片畫質",
      "description": "在行動數據上使用自動（建議）、較高畫質或節省數據。"
    },
    "S06-02": {
      "label": "無線網路影片畫質",
      "description": "子選單選項：自動（建議）、較高畫質或節省數據。"
    },
    "S06-03": {
      "label": "音訊品質",
      "description": "選擇較高音訊品質或一般音訊串流偏好。"
    },
    "S07-01": {
      "label": "自動播放下一部影片",
      "description": "播放結束時自動前往下一部影片或劇集。"
    },
    "S07-02": {
      "label": "點按兩下快轉",
      "description": "快轉間隔 5 至 60 秒（間隔 5 秒），用於點按兩下與方向鍵。"
    },
    "S07-03": {
      "label": "縮放以填滿螢幕",
      "description": "預設影片長寬比模式會填滿可視區域，不顯示黑色信箱黑邊。"
    },
    "S07-04": {
      "label": "子母畫面",
      "description": "在瀏覽器／裝置支援時允許浮動子母畫面播放。"
    },
    "S08-01": {
      "label": "節省數據模式",
      "description": "主開關，會在串流與下載中套用節省數據上限。"
    },
    "S08-02": {
      "label": "降低智慧下載畫質",
      "description": "將建議的背景智慧下載上限設為 360p。"
    },
    "S08-03": {
      "label": "降低下載畫質",
      "description": "自動將離線下載上限設為 480p 或更低。"
    },
    "S08-04": {
      "label": "僅透過無線網路或非計量數據下載",
      "description": "在計量行動網路上暫停下載，除非明確覆寫。"
    },
    "S08-05": {
      "label": "僅透過無線網路上傳",
      "description": "在行動網路上將創作者影片上傳排入佇列，直到有無線網路可用。"
    },
    "S08-06": {
      "label": "僅在無線網路下靜音播放動態",
      "description": "停用行動數據的動畫懸停／內嵌預覽；僅在無線網路下載入。"
    },
    "S08-07": {
      "label": "為每部影片選擇畫質",
      "description": "在行動網路播放時提示選擇畫質，而非使用預設自動。"
    },
    "S08-08": {
      "label": "行動數據用量提醒",
      "description": "當高位元率串流使用大量行動數據時通知。"
    },
    "S08-09": {
      "label": "降低影片畫質",
      "description": "動態限制播放位元率／解析度以節省頻寬。"
    },
    "S09-01": {
      "label": "下載畫質",
      "description": "預設離線解析度：144p、240p、360p、480p、720p、1080p 或 1440p。"
    },
    "S09-02": {
      "label": "僅透過無線網路下載",
      "description": "在開始新的影片下載前需要無線網路連線。"
    },
    "S09-03": {
      "label": "推薦下載",
      "description": "允許庫羅影片在無線網路下建議或排入智慧離線精選。"
    },
    "S09-04": {
      "label": "使用 SD 卡",
      "description": "在安卓上有可卸除式 SD 儲存空間時，將離線影片儲存至 SD 卡。"
    },
    "S09-05": {
      "label": "刪除所有下載",
      "description": "移除所有離線影片，並顯示數量與釋放空間的確認提示。"
    },
    "S09-06": {
      "label": "可用儲存空間",
      "description": "使用實際儲存配額顯示內部儲存空間（及 SD 卡，如有）的視覺長條。"
    },
    "S10-01": {
      "label": "保留待審查",
      "description": "自動保留被標記或可能不適當的即時聊天訊息。"
    },
    "S10-02": {
      "label": "頂級粉絲（排行榜）",
      "description": "在直播與頻道首播期間顯示頂級粉絲排行榜。"
    },
    "S10-03": {
      "label": "觀看時長經驗值",
      "description": "賺取並授予即時觀看時長經驗值，以獲得季節徽章。"
    },
    "S10-04": {
      "label": "超級留言與貼圖慶祝",
      "description": "在即時聊天中顯示虛擬超級留言貼圖的慶祝動畫。"
    },
    "S11-01": {
      "label": "無障礙播放器",
      "description": "讓播放器控制項顯示更久，並提供清楚可聚焦的跳過／字幕控制項。"
    },
    "S12-01": {
      "label": "說明",
      "description": "開啟可即時搜尋與主題指南的說明中心常見問題。"
    },
    "S12-02": {
      "label": "庫羅影片隱私權政策",
      "description": "瞭解庫羅影片如何保護您的帳號、本機資料與隱私控制。",
      "submenuGroupLabel": "資訊中心"
    },
    "S12-03": {
      "label": "庫羅影片服務條款",
      "description": "檢視使用規則、創作者所有權與虛擬貨幣指南。",
      "submenuGroupLabel": "資訊中心"
    },
    "S12-04": {
      "label": "傳送意見回饋",
      "description": "將錯誤報告或建議直接傳送至資料庫，供管理員審查。",
      "submenuGroupLabel": "資訊中心"
    },
    "S12-05": {
      "label": "關於庫羅影片",
      "description": "應用程式版本、組建雜湊、開源授權、漸進式網頁應用程式安裝與社群規範。",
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
      "description": "深色、淺色、AMOLED、高對比、主題工作室與動態"
    },
    "adv-language-region": {
      "title": "語言",
      "description": "應用程式語言與人工智慧貼文翻譯"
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
      "description": "僅音訊模式與背景播放控制項"
    },
    "adv-data-storage": {
      "title": "資料與儲存空間",
      "description": "觀看紀錄自動刪除、快取清除、效能等級、匯出／匯入"
    },
    "adv-notifications": {
      "title": "通知",
      "description": "勿擾時段、時區、頻率上限與智慧摘要"
    },
    "adv-privacy": {
      "title": "隱私",
      "description": "無痕、私人保險庫、追蹤、讚與封鎖清單"
    },
    "adv-security": {
      "title": "安全性",
      "description": "密碼、雙重驗證/時間型一次性密碼、通行金鑰、應用程式鎖定個人識別碼、作用中的工作階段與稽核紀錄"
    },
    "adv-parental-controls": {
      "title": "家長監控",
      "description": "兒童模式、每週兒童報告與短影音／時間個人識別碼鎖定"
    },
    "adv-about": {
      "title": "關於",
      "description": "條款、隱私權政策、社群規範、意見回饋、授權"
    }
  },
  "validation": {
    "nicknameLength": "暱稱必須為 2 至 24 個字元",
    "nicknameProhibited": "暱稱包含保留或禁止的字詞",
    "payloadObject": "設定承載必須為物件",
    "invalidGender": "無效的性別選項",
    "futureDob": "出生日期不可在未來",
    "signatureMax": "個人簽名長度上限為 120 個字元",
    "invalidCertification": "無效的認證狀態",
    "breakIntervalRange": "休息間隔必須介於 5 至 240 分鐘",
    "shortsLimitRange": "短影音上限必須介於 5 至 360 分鐘",
    "invalidRepliesAudience": "無效的回覆與 @ 受眾選項",
    "invalidLikesAudience": "無效的讚受眾選項",
    "invalidFollowersOption": "無效的新追蹤者選項",
    "invalidFieldAudience": "無效的 {field} 受眾值",
    "invalidBlocklistArray": "無效的封鎖關鍵字陣列",
    "invalidWatermark": "無效的浮水印位置",
    "invalidDefaultImageQuality": "無效的預設圖片畫質",
    "invalidTimerOption": "無效的計時器選項",
    "customTimerRange": "自訂計時器分鐘數必須介於 1 至 600",
    "invalidSleepReminder": "無效的睡眠提醒選項",
    "invalidMobileQuality": "無效的行動網路畫質",
    "invalidWifiQuality": "無效的無線網路畫質",
    "invalidAudioQuality": "無效的音訊品質",
    "doubleTapRange": "點按兩下快轉必須為 5 至 60 秒（間隔 5）",
    "invalidSingleColAutoplay": "無效的單欄自動播放選項",
    "invalidHomepageAutoplay": "無效的首頁自動播放選項",
    "invalidPipSize": "無效的子母畫面大小選項",
    "invalidAudioDynamic": "無效的音訊動態模式",
    "invalidColorFilter": "無效的色彩濾鏡模式",
    "invalidDownloadRes": "無效的下載解析度",
    "invalidHideControlsDelay": "無效的隱藏播放器控制項延遲",
    "invalidThemeMode": "無效的主題模式",
    "invalidMotionMode": "無效的動態模式",
    "invalidLanguage": "無效的語言選項",
    "invalidAiTranslation": "無效的人工智慧翻譯設定",
    "fontScaleRange": "字體縮放必須介於 85% 至 200%",
    "unknownGroup": "未知的設定群組：{groupId}"
  }
};

export const zhTWHelpTopics: Record<string, ZhTWHelpTopicSeed> = {
  "art-account-1": {
    "title": "如何在庫羅影片註冊新帳號並完成驗證",
    "summary": "庫羅影片為新觀眾提供彈性的新手引導。您可以透過已驗證的谷歌登入整合註冊官方帳號，或不需事先註冊，直接透過訪客模式立即瀏覽內容。",
    "prerequisites": "需要可用的網路連線；若想跨裝置同步資料，還需要一個可用的谷歌帳號。",
    "notes": "訪客模式使用者的所有資料都儲存在裝置本機。您可以隨時在帳號設定中連結官方谷歌帳號，不會遺失本機觀看紀錄。",
    "steps": [
      {
        "title": "開啟使用者導覽選單",
        "description": "在庫羅影片首頁，點選右上角的使用者個人檔案圖示，或從左側邊緣滑動以開啟導覽抽屜。",
        "keywords": [
          "使用者個人檔案",
          "抽屜選單",
          "庫羅影片"
        ]
      },
      {
        "title": "選擇您的驗證方式",
        "description": "點選「使用谷歌登入」，透過谷歌憑證管理員自動同步；或點選「以訪客瀏覽」，不需憑證即可立即開始觀看影片。",
        "keywords": [
          "使用谷歌登入",
          "憑證管理員",
          "訪客模式"
        ]
      },
      {
        "title": "確認同意與帳號授權",
        "description": "依照一鍵登入授權提示操作。驗證完成後，您的個人檔案即會啟用，並可使用觀看紀錄與播放清單。",
        "keywords": [
          "一鍵登入",
          "帳號授權",
          "使用者個人檔案"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "更新顯示名稱、使用者代稱與頻道頭像照片指南",
    "summary": "庫羅影片上的每位創作者與動畫迷都可以自訂頻道身分，在社群中建立獨特且容易辨識的形象。",
    "prerequisites": "已登入的使用者帳號，並準備一張 1:1 的 JPG、PNG 或 WebP 頭像圖片。",
    "notes": "頻道代稱每 14 天最多可變更兩次，以保持頻道連結一致。",
    "steps": [
      {
        "title": "開啟您的頻道頁面",
        "description": "點選底部導覽列中的「個人檔案」分頁，然後選取「您的頻道」。",
        "keywords": [
          "個人檔案",
          "您的頻道",
          "身分"
        ]
      },
      {
        "title": "開啟身分編輯表單",
        "description": "點選頻道名稱卡片下方的「編輯個人檔案」，開啟個人檔案編輯器。",
        "keywords": [
          "編輯個人檔案",
          "表單"
        ]
      },
      {
        "title": "更新詳細資料並上傳新頭像",
        "description": "輸入新的顯示名稱與唯一的頻道代稱（@username 格式）。點選個人檔案圖片上的相機圖示，從裝置選擇新頭像。",
        "keywords": [
          "顯示名稱",
          "頻道代稱",
          "頭像"
        ]
      },
      {
        "title": "儲存您的變更",
        "description": "確認您的簡介文字與所選照片，然後點選「儲存變更」。更新會立即在庫羅影片各處生效。",
        "keywords": [
          "儲存變更",
          "庫羅影片網路"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "密碼重設程序與鎖定帳號處理",
    "summary": "若您忘記密碼或帳號因安全原因暫時鎖定，庫羅影片提供以加密電子郵件進行的自助重設服務。",
    "prerequisites": "可存取庫羅影片帳號註冊電子郵件地址的收件匣。",
    "notes": "若主要收件匣中沒有重設信件，請檢查垃圾郵件或促銷內容資料夾。",
    "steps": [
      {
        "title": "開啟帳號重設",
        "description": "在登入對話框中，點選輸入欄位下方的「忘記密碼？」連結。",
        "keywords": [
          "忘記密碼？",
          "帳號重設"
        ]
      },
      {
        "title": "傳送重設連結申請",
        "description": "輸入您的註冊電子郵件地址，然後點選「傳送重設連結」。",
        "keywords": [
          "註冊電子郵件",
          "傳送重設連結"
        ]
      },
      {
        "title": "使用安全連結驗證",
        "description": "開啟電子郵件應用程式，找到來自庫羅團隊安全的官方訊息，並在其 15 分鐘有效期限內點選驗證連結。",
        "keywords": [
          "庫羅團隊安全中心",
          "驗證連結",
          "15 分鐘到期"
        ]
      },
      {
        "title": "建立高強度的新密碼",
        "description": "選擇至少 8 個字元的新密碼，混合大寫字母、數字與特殊符號。",
        "keywords": [
          "高強度密碼",
          "8 個字元",
          "特殊符號"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "管理多個帳號並切換創作者頻道個人檔案",
    "summary": "管理多個動畫頻道（如音樂精選與遊戲頻道）的使用者，可以無縫切換個人檔案，不需反覆登出再登入。",
    "notes": "每個頻道個人檔案的通知偏好設定都是獨立管理的。",
    "steps": [
      {
        "title": "開啟帳號切換器",
        "description": "開啟導覽抽屜，然後點選主要個人檔案名稱旁的小箭頭。",
        "keywords": [
          "抽屜",
          "帳號切換器",
          "主要個人檔案"
        ]
      },
      {
        "title": "選取帳號或新增帳號",
        "description": "從清單點選另一個已儲存的頻道個人檔案，或點選「新增帳號」以連結其他帳號。",
        "keywords": [
          "新增帳號",
          "頻道清單"
        ]
      },
      {
        "title": "確認工作階段切換",
        "description": "庫羅影片會立即載入所選頻道的設定、觀看紀錄與權限。",
        "keywords": [
          "工作階段切換",
          "權限"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "註冊後如何驗證新的電子郵件地址",
    "summary": "驗證電子郵件可讓您重設帳號、接收安全提醒，並在庫羅影片解鎖完整的上傳與留言功能。",
    "notes": "驗證連結有效期為 24 小時，可從帳號設定重新傳送。",
    "steps": [
      {
        "title": "檢查註冊電子郵件收件匣",
        "description": "開啟註冊電子郵件的收件匣，尋找來自庫羅影片的官方電子郵件確認訊息。",
        "keywords": [
          "電子郵件驗證",
          "收件匣"
        ]
      },
      {
        "title": "點選確認或輸入驗證碼",
        "description": "點選電子郵件中的「立即驗證」，或在應用程式驗證對話框中輸入 6 位數確認碼。",
        "keywords": [
          "確認碼",
          "立即驗證"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "選擇唯一 @username 代稱與自訂頻道連結的規則",
    "summary": "頻道代稱可讓觀眾直接以 @ 前綴找到您的頻道，並提供簡潔的自訂短網址。",
    "notes": "先前使用過的代稱會在 14 天冷卻期後釋出。",
    "steps": [
      {
        "title": "在編輯個人檔案中開啟代稱設定",
        "description": "前往「個人檔案 > 編輯個人檔案」，找到「頻道代稱」欄位。",
        "keywords": [
          "頻道代稱",
          "短網址"
        ]
      },
      {
        "title": "使用系統允許的字元",
        "description": "使用 3 至 30 個字元，包含小寫字母、數字、點、底線或連字號，不含空格。",
        "keywords": [
          "允許的字元",
          "唯一的使用者名稱"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "上傳並自訂創作者頻道頁首橫幅",
    "summary": "頻道橫幅可在手機與平板的頻道頁面頂部提供寬幅的視覺品牌形象。",
    "prerequisites": "準備至少 2048x1152 像素的圖片，並將重要文字置於安全區域中央。",
    "steps": [
      {
        "title": "開啟管理頻道",
        "description": "前往「您的頻道」，點選「編輯個人檔案」或橫幅區域的鉛筆圖示。",
        "keywords": [
          "頻道橫幅",
          "編輯個人檔案"
        ]
      },
      {
        "title": "選取並裁剪橫幅圖片",
        "description": "從相簿選取圖片，調整裁剪讓核心畫作適合手機可視範圍，然後點選「儲存」。",
        "keywords": [
          "裁剪橫幅",
          "安全區域"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "新增簡介、上架時間表與社群媒體連結",
    "summary": "填寫「關於」區塊可協助新觀眾瞭解您的動畫內容重點，並找到您的官方社群連結。",
    "steps": [
      {
        "title": "在編輯個人檔案中開啟關於欄位",
        "description": "前往「個人檔案 > 編輯個人檔案」，捲動至「頻道說明」。",
        "keywords": [
          "頻道簡介",
          "關於頻道"
        ]
      },
      {
        "title": "新增官方連結並儲存",
        "description": "撰寫頻道摘要，並新增最多 5 個已驗證的外部連結，例如 X平台、Discord 或您的創作者網站。",
        "keywords": [
          "社群連結",
          "上架時間表"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "頻道驗證徽章的資格與申請",
    "summary": "驗證勾選標記可確認庫羅影片上官方工作室、虛擬主播、動畫歌曲音樂家或熱門創作者的身分真實性。",
    "prerequisites": "至少 10,000 名活躍追蹤者、完整的個人檔案，以及持續的原創上傳。",
    "steps": [
      {
        "title": "在創作者工作室檢查資格",
        "description": "開啟「個人檔案 > 創作者工作室 > 驗證狀態」，檢查自動資格條件。",
        "keywords": [
          "驗證徽章",
          "驗證狀態"
        ]
      },
      {
        "title": "提交真實性審查表單",
        "description": "附上品牌身分證明或官方作品集連結，並等待 5–7 個工作天供庫羅團隊審查。",
        "keywords": [
          "真實性審查",
          "庫羅團隊"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "訪客模式與註冊帳號的功能差異",
    "summary": "瞭解以訪客瀏覽與使用官方帳號登入的差異，以便選擇適合您需求的方式。",
    "steps": [
      {
        "title": "檢查訪客模式功能",
        "description": "在訪客模式中，您可以自由觀看 60幀／秒影片、搜尋內容，並在一台裝置上保留本機觀看紀錄。",
        "keywords": [
          "訪客模式",
          "本機觀看紀錄"
        ]
      },
      {
        "title": "登入以解鎖完整功能",
        "description": "登入後可追蹤頻道、發布彈幕、使用庫羅幣，並將播放清單同步至雲端。",
        "keywords": [
          "官方帳號",
          "雲端同步"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "將訪客模式觀看紀錄與已儲存清單移轉至新帳號",
    "summary": "從訪客模式升級為官方帳號時，您的近期本機觀看紀錄與已儲存清單會乾淨地合併。",
    "steps": [
      {
        "title": "從使用中的訪客工作階段登入",
        "description": "在訪客工作階段中開啟抽屜或個人檔案，然後點選「登入」或「註冊」。",
        "keywords": [
          "資料移轉",
          "訪客工作階段"
        ]
      },
      {
        "title": "核准合併本機資料",
        "description": "出現提示時，選取「合併本機觀看紀錄」，將「稍後觀看」與裝置觀看紀錄轉移至您的帳號。",
        "keywords": [
          "合併觀看紀錄",
          "稍後觀看"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "在印尼文與英文之間切換應用程式介面語言",
    "summary": "庫羅影片支援在介面中即時切換語言，不需重新啟動應用程式。",
    "steps": [
      {
        "title": "開啟顯示設定",
        "description": "從側邊欄或個人檔案選單開啟「設定」，然後選取「顯示與應用程式」。",
        "keywords": [
          "語言設定",
          "顯示與應用程式"
        ]
      },
      {
        "title": "選取您偏好的語言",
        "description": "在語言選取器中選擇英文或印尼文。所有導覽標籤與選單會立即更新。",
        "keywords": [
          "印尼文",
          "英文"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "如何申請永久刪除帳號與 14 天寬限期",
    "summary": "使用者可以永久刪除帳號與個人資料，並有 14 天寬限期防止誤刪。",
    "notes": "在 14 天寬限期內，您可以隨時重新登入以取消刪除。",
    "steps": [
      {
        "title": "在設定中存取刪除選項",
        "description": "前往「設定 > 帳號與安全性」，捲動至底部的「危險區域」。",
        "keywords": [
          "刪除帳號",
          "危險區域"
        ]
      },
      {
        "title": "確認刪除排程",
        "description": "點選「申請刪除帳號」並完成驗證。帳號會進入 14 天保留期，然後才永久移除。",
        "keywords": [
          "14 天寬限期",
          "永久刪除"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "在截止前取消帳號刪除申請",
    "summary": "若在排定關閉帳號後改變心意，您可以一鍵還原帳號。",
    "steps": [
      {
        "title": "重新登入已排定的帳號",
        "description": "在排定的刪除日期前，使用電子郵件與密碼登入。",
        "keywords": [
          "取消刪除帳號",
          "重新啟用"
        ]
      },
      {
        "title": "點選取消刪除",
        "description": "開啟「設定 > 帳號與安全性」，點選「取消刪除帳號」以還原完整服務。",
        "keywords": [
          "帳號重設",
          "重新啟用"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "下載個人資料與活動封存檔副本",
    "summary": "資料匯出可讓您以 JSON 或 CSV 格式備份觀看紀錄、留言與影片詮釋資料。",
    "steps": [
      {
        "title": "開啟隱私與資料設定",
        "description": "前往「設定 > 隱私與資料」，選擇「匯出我的資料」。",
        "keywords": [
          "匯出資料",
          "個人封存檔"
        ]
      },
      {
        "title": "選擇類別並下載檔案",
        "description": "勾選要包含的資料類別，然後點選「建立封存檔」。下載連結會傳送至您的已驗證電子郵件。",
        "keywords": [
          "JSON",
          "CSV",
          "下載封存檔"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "在庫羅影片連結與變更主要電子郵件地址",
    "summary": "更新主要電子郵件可確保在舊收件匣停用後，安全提醒與通知仍會持續送達。",
    "steps": [
      {
        "title": "前往帳號與安全性設定",
        "description": "開啟「設定」，在「帳號與安全性」分頁頂部選取「註冊電子郵件」。",
        "keywords": [
          "變更電子郵件",
          "主要電子郵件"
        ]
      },
      {
        "title": "驗證舊與新電子郵件的所有權",
        "description": "透過傳送至舊電子郵件的一次性密碼確認，然後點選新收件匣中的啟用連結。",
        "keywords": [
          "驗證新電子郵件",
          "一次性密碼"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "管理個人檔案上線狀態與社群可聯絡狀態",
    "summary": "您可以控制頭像上的綠色上線指示點是否對創作者與朋友可見。",
    "steps": [
      {
        "title": "開啟個人檔案隱私設定",
        "description": "前往「個人檔案 > 設定 > 隱私與資料」。",
        "keywords": [
          "上線狀態",
          "個人檔案隱私"
        ]
      },
      {
        "title": "切換上線指示開啟或關閉",
        "description": "根據您的隱私偏好，開啟或關閉「顯示上線狀態」。",
        "keywords": [
          "綠點",
          "隱私"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "跨手機與平板同步個人檔案與偏好設定",
    "summary": "在另一台裝置上登入時，播放清單、播放進度與顯示偏好設定會自動同步。",
    "steps": [
      {
        "title": "使用相同的谷歌或電子郵件帳號",
        "description": "確認兩台裝置都使用相同的庫羅影片帳號 ID 登入。",
        "keywords": [
          "同步",
          "多裝置"
        ]
      },
      {
        "title": "下拉以重新整理資料",
        "description": "在個人檔案或首頁下拉重新整理，立即載入最新的觀看進度。",
        "keywords": [
          "下拉重新整理",
          "觀看進度"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "在安全性設定中定期變更帳號密碼",
    "summary": "定期更新密碼有助於保護創作者帳號，免受第三方服務憑證外洩的影響。",
    "steps": [
      {
        "title": "開啟變更密碼表單",
        "description": "前往「設定 > 帳號與安全性」，找到「變更密碼」面板。",
        "keywords": [
          "變更密碼",
          "帳號安全性"
        ]
      },
      {
        "title": "輸入目前與新密碼",
        "description": "輸入目前密碼，輸入至少 8 個字元的新密碼並確認，然後點選「儲存」。",
        "keywords": [
          "目前密碼",
          "新密碼"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "在頻道頁面設定公開個人檔案卡片",
    "summary": "您的公開個人檔案卡片會向訪客顯示追蹤者人數、影片總數與簡短摘要。",
    "steps": [
      {
        "title": "預覽您的公開頻道",
        "description": "開啟個人檔案，點選「檢視頻道」，確認訪客看到的頻道樣貌。",
        "keywords": [
          "檢視頻道",
          "個人檔案卡片"
        ]
      },
      {
        "title": "調整版面配置與可見度",
        "description": "使用隱私切換開關，決定追蹤清單與喜歡的影片是否出現在公開分頁。",
        "keywords": [
          "公開分頁",
          "可見度"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "新增備用電話號碼以供緊急重設",
    "summary": "若您無法存取主要電子郵件收件匣，可用的行動電話號碼可作為快速備援。",
    "steps": [
      {
        "title": "開啟帳號安全性設定",
        "description": "前往「設定 > 帳號與安全性」，選擇「重設電話」。",
        "keywords": [
          "電話號碼",
          "緊急重設"
        ]
      },
      {
        "title": "驗證 6 位數簡訊驗證碼",
        "description": "輸入含國碼的電話號碼（例如 +62），並提交 6 位數簡訊驗證碼。",
        "keywords": [
          "簡訊驗證碼",
          "國碼"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "處理暫時停權帳號通知",
    "summary": "瞭解暫時停權的原因，以及若限制是誤觸時如何提交官方申訴。",
    "steps": [
      {
        "title": "閱讀通知原因",
        "description": "查看傳送至註冊電子郵件或顯示於登入橫幅的限制詳細資訊。",
        "keywords": [
          "帳號已停權",
          "違反政策"
        ]
      },
      {
        "title": "透過支援表單提交申訴",
        "description": "點選「提交申訴」，清楚說明背景，讓審核人員可以檢視您的帳號狀態。",
        "keywords": [
          "提交申訴",
          "審核人員"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "設定時區偏好與首播日期格式",
    "summary": "時區設定可確保動畫首播倒數與新劇集上架時間表準確反映您的當地時間。",
    "steps": [
      {
        "title": "開啟顯示與應用程式設定",
        "description": "前往「設定 > 顯示與應用程式」，找到「時區」。",
        "keywords": [
          "時區",
          "當地時間"
        ]
      },
      {
        "title": "啟用自動裝置偵測",
        "description": "選擇「跟隨系統時區」，或手動選取時區，例如亞洲/雅加達 (GMT+7)。",
        "keywords": [
          "GMT+7",
          "首播時間表"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "管理企業、虛擬主播經紀公司與音樂廠牌品牌帳號",
    "summary": "品牌帳號可讓多位管理員在不共用主要擁有者密碼的情況下營運官方頻道。",
    "steps": [
      {
        "title": "在工作室中轉換為品牌頻道",
        "description": "開啟「創作者工作室 > 頻道設定 > 團隊權限」。",
        "keywords": [
          "品牌帳號",
          "虛擬主播經紀公司"
        ]
      },
      {
        "title": "邀請信任的管理員或編輯",
        "description": "輸入團隊成員的電子郵件，並指派其為管理員、編輯或數據分析檢視者等角色。",
        "keywords": [
          "團隊角色",
          "頻道編輯"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "排解安卓上谷歌一鍵登入失敗的問題",
    "summary": "若谷歌登入提示未出現或無法載入您的帳號，請依照憑證管理員排解步驟操作。",
    "steps": [
      {
        "title": "確認已安裝並啟用谷歌應用商店服務",
        "description": "在安卓裝置上檢查谷歌應用商店服務更新，並確認至少已登入一個谷歌帳號。",
        "keywords": [
          "谷歌應用商店服務",
          "一鍵登入"
        ]
      },
      {
        "title": "使用其他電子郵件登入方式",
        "description": "若在非 GMS 裝置上問題持續存在，請在登入畫面使用「使用電子郵件與密碼登入」。",
        "keywords": [
          "其他登入方式",
          "電子郵件密碼"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "在共用裝置上安全登出",
    "summary": "使用借來的手機或平板後務必登出，以保護您的觀看紀錄與庫羅幣餘額。",
    "steps": [
      {
        "title": "開啟右上角的帳號選單",
        "description": "點選標題中的個人頭像，或開啟底部導覽列中的「個人檔案」分頁。",
        "keywords": [
          "登出",
          "共用裝置"
        ]
      },
      {
        "title": "選擇登出並清除工作階段快取",
        "description": "點選「登出」。應用程式會清除您的使用中工作階段權杖，並安全返回訪客模式。",
        "keywords": [
          "登出",
          "工作階段權杖"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "以 60幀／秒超高畫質觀看動畫與解析度設定指南",
    "summary": "庫羅影片專為以原生 60幀／秒高幀／秒播放動畫與動作動畫而打造，比一般播放器呈現更流暢的打鬥編排與視覺特效。",
    "prerequisites": "1080p 60幀／秒至少需要 10 兆位元／秒的網路連線速度，4K 超高畫質則需要 25 兆位元／秒。",
    "notes": "若您的網路速度波動，庫羅影片會智慧啟用可變位元率串流，以保持播放流暢。",
    "steps": [
      {
        "title": "開啟影片播放器設定",
        "description": "影片播放時，點選螢幕以顯示播放器控制項，然後點選右上角的齒輪（設定）圖示。",
        "keywords": [
          "播放器控制項",
          "齒輪圖示",
          "設定"
        ]
      },
      {
        "title": "選擇影片畫質選單",
        "description": "在彈出選單中選擇「影片畫質」。您會看到以 60幀／秒標示的可用解析度清單。",
        "keywords": [
          "影片畫質",
          "60幀／秒解析度",
          "1080p60"
        ]
      },
      {
        "title": "套用偏好的解析度",
        "description": "選擇 1080p 60幀／秒或 4K 60幀／秒。播放器會無縫切換，不會中斷音訊播放。",
        "keywords": [
          "1080p 60幀／秒",
          "4K 60幀／秒",
          "無縫緩衝"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "如何使用子母畫面 (子母畫面) 與迷你播放器",
    "summary": "子母畫面 (子母畫面) 可讓您在使用其他應用程式或瀏覽庫羅影片時，於浮動迷你視窗中觀看動畫劇集。",
    "prerequisites": "已在安卓裝置系統設定中啟用子母畫面 (子母畫面) 權限。",
    "notes": "若要關閉子母畫面視窗，只需將其拖曳到螢幕底部的關閉 X 上。",
    "steps": [
      {
        "title": "以標準或全螢幕檢視播放影片",
        "description": "開始播放您選擇的動畫影片，然後點選螢幕以顯示播放器控制列。",
        "keywords": [
          "控制列",
          "動畫影片"
        ]
      },
      {
        "title": "點選子母畫面圖示",
        "description": "點選底部播放器控制項中的子母畫面（雙螢幕）按鈕，或在播放期間按下安卓首頁按鈕／手勢。",
        "keywords": [
          "子母畫面圖示",
          "雙螢幕",
          "首頁按鈕"
        ]
      },
      {
        "title": "移動並調整迷你視窗大小",
        "description": "將浮動視窗拖曳到螢幕任一角落，或使用雙指捏合縮放手勢調整大小。",
        "keywords": [
          "浮動視窗",
          "捏合縮放"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "劇院模式與螢幕自動旋轉設定",
    "summary": "劇院模式會將播放器加寬至整個檢視區，提供電影級觀看畫面，同時不隱藏留言或說明。",
    "notes": "您可以使用快速播放器選單中的「旋轉鎖定」切換，鎖定螢幕方向以防止意外旋轉。",
    "steps": [
      {
        "title": "開啟影片顯示控制項",
        "description": "點選正在播放的影片畫面，在控制列右側找到劇院模式圖示。",
        "keywords": [
          "劇院模式",
          "影片控制項"
        ]
      },
      {
        "title": "切換為電影級全螢幕方向",
        "description": "點選全螢幕按鈕，或在系統自動旋轉已啟用的情況下將手機轉為橫向。",
        "keywords": [
          "全螢幕",
          "自動旋轉",
          "橫向"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "設定字幕、時間同步與文字樣式",
    "summary": "庫羅影片支援官方與社群多語言字幕，並提供清晰、可自訂的字體，專為智慧型手機螢幕設計。",
    "notes": "若字幕比角色對話慢了幾毫秒，請使用進階選單中的字幕同步滑桿。",
    "steps": [
      {
        "title": "開啟隱藏式字幕",
        "description": "點選播放器列上的字幕圖示，即可立即啟用字幕。",
        "keywords": [
          "字幕圖示",
          "隱藏式字幕",
          "字幕"
        ]
      },
      {
        "title": "選擇可用語言",
        "description": "從字幕語言清單中選擇偏好的語言，例如印尼文或英文。",
        "keywords": [
          "印尼文",
          "英文",
          "官方字幕"
        ]
      },
      {
        "title": "調整文字大小與背景對比",
        "description": "前往「播放器設定 > 字幕樣式」，調整字體大小（小、中、大）與陰影對比。",
        "keywords": [
          "字幕樣式",
          "字體大小",
          "陰影"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "選擇雙音軌（原創聲優對比印尼語配音）",
    "summary": "庫羅影片上的部分動畫作品提供多音軌音訊，讓您在日文原創配音與官方印尼語配音之間切換。",
    "notes": "雙音軌是否可用，取決於平台上各動畫發行商的授權條款。",
    "steps": [
      {
        "title": "開啟音軌選單",
        "description": "點選播放器控制項上的齒輪圖示，並選擇「音軌」。",
        "keywords": [
          "齒輪圖示",
          "音軌"
        ]
      },
      {
        "title": "選擇角色配音語言",
        "description": "選擇日文（原創）或印尼文（配音）。音訊會立即切換，無需從頭重新播放。",
        "keywords": [
          "日文音訊",
          "配音",
          "原創聲優"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "節省行動數據並最佳化網路使用量",
    "summary": "在旅行或使用計量網路時，庫羅影片提供智慧型省數據模式，可減少行動數據用量。",
    "notes": "裝置重新連接無線網路後，影片畫質會自動恢復為您的最高偏好設定。",
    "steps": [
      {
        "title": "開啟應用程式設定",
        "description": "從導覽側邊欄或個人頭像開啟「設定」。",
        "keywords": [
          "設定",
          "省數據"
        ]
      },
      {
        "title": "啟用省數據模式",
        "description": "開啟省數據切換。偵測到行動網路時，會自動將串流解析度上限設為 480p。",
        "keywords": [
          "省數據",
          "480p 上限",
          "行動網路"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "如何下載影片並離線觀看",
    "summary": "您可以將動畫影片儲存到本機應用程式儲存空間，隨時在搭機或沒有行動訊號的地區觀看。",
    "prerequisites": "裝置至少需要 500 MB 可用內部儲存空間。",
    "notes": "下載的影片經過系統加密，安全儲存在庫羅影片內部應用程式目錄中。",
    "steps": [
      {
        "title": "選擇要下載的影片",
        "description": "開啟您要儲存到本機的動畫影片觀看頁面。",
        "keywords": [
          "本機儲存空間",
          "下載影片"
        ]
      },
      {
        "title": "點選下載按鈕",
        "description": "在影片標題下方的操作列中點選「下載（離線）」。選擇偏好的下載畫質（標準 480p 或高畫質 720p）。",
        "keywords": [
          "下載",
          "離線儲存",
          "下載畫質"
        ]
      },
      {
        "title": "在離線媒體庫中存取已儲存影片",
        "description": "儲存後，可隨時從「個人檔案」分頁的「離線下載」播放影片，無需任何行動數據。",
        "keywords": [
          "離線下載",
          "零數據"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "將影片播放速度從 0.25x 調整為 2.0x",
    "summary": "調整播放速度，以慢動作拆解作畫動畫影格，或快速瀏覽劇集回顧。",
    "steps": [
      {
        "title": "開啟播放速度選單",
        "description": "點選播放器中的齒輪圖示，並選擇「播放速度」。",
        "keywords": [
          "播放速度",
          "慢動作"
        ]
      },
      {
        "title": "選擇所需的速度倍率",
        "description": "選擇 0.25x、0.5x、1.0x（正常）、1.25x、1.5x 或 2.0x。音訊音高會自動保留，讓聲音保持自然。",
        "keywords": [
          "2.0x",
          "音高校正"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "使用雙擊手勢快轉與倒轉",
    "summary": "無需手動拖曳進度列，即可立即跳過場景或重播關鍵對話台詞。",
    "steps": [
      {
        "title": "雙擊右側或左側",
        "description": "雙擊播放器右側可快轉 10 秒，雙擊左側可倒轉 10 秒。",
        "keywords": [
          "雙擊",
          "快轉 10 秒"
        ]
      },
      {
        "title": "自訂快轉間隔時間",
        "description": "您可以在播放器設定中自訂跳轉間隔（5、10、15 或 30 秒）。",
        "keywords": [
          "快轉間隔",
          "播放器手勢"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "使用滑動手勢調整螢幕亮度與音量",
    "summary": "在全螢幕模式中，左右兩側的垂直滑動可調整亮度與音訊音量，無需開啟系統面板。",
    "steps": [
      {
        "title": "向左側滑動調整亮度",
        "description": "在全螢幕模式中，在螢幕左半部上下滑動以調整顯示亮度。",
        "keywords": [
          "螢幕亮度",
          "滑動手勢"
        ]
      },
      {
        "title": "向右側滑動調整媒體音量",
        "description": "在螢幕右半部上下滑動，可流暢提高或降低安卓媒體音量。",
        "keywords": [
          "媒體音量",
          "音訊同步"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "啟用跳過片頭與跳過片尾按鈕",
    "summary": "在多集連續觀看時，自動跳過片頭按鈕可讓您直接進入主要劇情。",
    "steps": [
      {
        "title": "在播放器設定中啟用片頭標記",
        "description": "前往「設定 > 播放」，並啟用「顯示跳過片頭與片尾按鈕」。",
        "keywords": [
          "跳過片頭",
          "片尾",
          "連續觀看"
        ]
      },
      {
        "title": "在片頭主題曲開始時點選跳過",
        "description": "片頭序列開始時，浮動的「跳過片頭」按鈕會顯示 8 秒。",
        "keywords": [
          "跳過按鈕",
          "片頭序列"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "瀏覽影片章節與片段時間戳記",
    "summary": "動畫評論或原聲帶合輯等長篇影片設有章節標記，讓您可以直接跳到特定片段。",
    "steps": [
      {
        "title": "在進度列上查看片段",
        "description": "請留意播放器下方進度列上的分隔刻度，標示章節之間的邊界。",
        "keywords": [
          "影片章節",
          "進度片段"
        ]
      },
      {
        "title": "開啟完整章節清單",
        "description": "點選計時器旁的章節標籤，即可查看附有預覽縮圖的完整章節清單。",
        "keywords": [
          "章節清單",
          "時間戳記"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "啟用音樂影片自動循環模式",
    "summary": "啟用循環模式，即可連續重複聆聽喜愛的動畫片頭曲、原聲帶或混音。",
    "steps": [
      {
        "title": "開啟播放器其他選項",
        "description": "播放音樂影片或任何短片時，點選齒輪圖示。",
        "keywords": [
          "循環影片",
          "重複播放"
        ]
      },
      {
        "title": "開啟循環切換",
        "description": "開啟循環。影片結束後會立即從 0:00 無縫重新開始。",
        "keywords": [
          "動畫音樂",
          "重播"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "設定下一集自動播放",
    "summary": "自動播放會在結束時經過 5 秒倒數，自動排入並播放下一集或相關影片。",
    "steps": [
      {
        "title": "在播放器上方找到自動播放切換",
        "description": "在頂部播放器覆蓋層或「接下來播放」清單上方，找到自動播放切換開關。",
        "keywords": [
          "自動播放",
          "下一集"
        ]
      },
      {
        "title": "依需要開啟或關閉",
        "description": "開啟可連續播放；若只想在單一影片後停止播放，請關閉。",
        "keywords": [
          "自動播放開關",
          "自動停止"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "使用螢幕鎖定防止意外觸碰",
    "summary": "觸碰鎖定會停用所有播放器按鈕與手勢，讓您可以舒適地握持手機。",
    "steps": [
      {
        "title": "在全螢幕中點選鎖定圖示",
        "description": "進入全螢幕模式，點選底部控制列上的掛鎖（螢幕鎖定）圖示。",
        "keywords": [
          "螢幕鎖定",
          "觸碰鎖定"
        ]
      },
      {
        "title": "點選並長按以解鎖",
        "description": "若要恢復播放器控制項，請點選螢幕一次，並按住解鎖按鈕 1 秒。",
        "keywords": [
          "解鎖",
          "意外觸碰防護"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "在背景播放影片音訊並關閉螢幕",
    "summary": "即使切換應用程式或鎖定螢幕，也能在背景繼續聆聽御宅播客、動畫歌曲與動畫討論。",
    "steps": [
      {
        "title": "啟用背景播放",
        "description": "前往「設定 > 播放」，並啟用「在背景播放音訊」。",
        "keywords": [
          "背景播放",
          "關閉螢幕"
        ]
      },
      {
        "title": "透過安卓媒體通知控制",
        "description": "應用程式最小化時，可直接從安卓媒體通知欄暫停或跳過曲目。",
        "keywords": [
          "媒體通知",
          "動畫歌曲音訊"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "管理「接下來播放」佇列而不中斷播放",
    "summary": "在目前影片持續流暢播放的同時，為本次觀看工作階段建立連續的影片佇列。",
    "steps": [
      {
        "title": "點選推薦影片上的三點選單",
        "description": "瀏覽播放器下方的建議影片時，點選任一影片卡片上的三點選單。",
        "keywords": [
          "播放佇列",
          "接下來播放"
        ]
      },
      {
        "title": "選擇「加入佇列」",
        "description": "選擇「加入佇列」以附加到結尾，或選擇「下一個播放」以立即排在下一位。",
        "keywords": [
          "下一個播放",
          "管理佇列"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "將影片放大填滿整個手機螢幕（縮放填滿）",
    "summary": "以向外捏合手勢消除高版智慧型手機顯示器（20:9 或 21:9）上的黑色邊框。",
    "steps": [
      {
        "title": "進入全橫向模式",
        "description": "先進入全螢幕模式，讓完整顯示畫布保持作用中。",
        "keywords": [
          "縮放填滿",
          "20:9 長寬比"
        ]
      },
      {
        "title": "以雙指捏合向外放大",
        "description": "將雙指在影片上張開，以擴大至邊框邊緣；向內捏合可恢復原生 16:9。",
        "keywords": [
          "捏合縮放",
          "原始比例"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "觀看高動態範圍影片與高動態範圍設定",
    "summary": "在現代有機發光二極體螢幕螢幕上，標示高動態範圍的影片在動畫戰鬥特效中呈現更豐富的色彩與明亮對比。",
    "prerequisites": "裝置具備支援 HDR10 或有機發光二極體螢幕的顯示面板。",
    "steps": [
      {
        "title": "在畫質選單中檢查高動態範圍徽章",
        "description": "點選齒輪圖示 > 影片畫質，並選擇顯示高動態範圍徽章的解析度（例如 1080p60 高動態範圍）。",
        "keywords": [
          "HDR10",
          "有機發光二極體螢幕顯示器"
        ]
      },
      {
        "title": "允許自動峰值亮度",
        "description": "播放器會自動提升暫時峰值亮度，讓暗場景細節保持清晰。",
        "keywords": [
          "峰值亮度",
          "對比"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "透過 Chromecast 與投放將庫羅影片投放到電視",
    "summary": "透過同一無線網路網路使用無線投放，與家人一起在智慧電視上享受動畫。",
    "prerequisites": "手機與智慧電視均連接至同一無線網路網路。",
    "steps": [
      {
        "title": "點選播放器角落的投放圖示",
        "description": "點選影片播放器，並按下頂部的含無線網路符號螢幕（投放）圖示。",
        "keywords": [
          "Chromecast",
          "智慧電視"
        ]
      },
      {
        "title": "選擇目標裝置",
        "description": "從清單中選擇您的智慧電視或 Chromecast。手機接著會成為播放遙控器。",
        "keywords": [
          "遙控器",
          "無線投放"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "顯示技術播放器診斷資訊（極客數據）",
    "summary": "監控即時遙測資料，例如目前解析度、掉幀、影片編解碼器與網路緩衝健康狀態。",
    "steps": [
      {
        "title": "在設定中啟用診斷",
        "description": "前往「設定 > 播放 > 極客數據」並開啟切換。",
        "keywords": [
          "極客數據",
          "掉幀"
        ]
      },
      {
        "title": "在播放期間開啟數據覆蓋層",
        "description": "點選播放器上的三點選單，並選擇「顯示極客數據」，以監控位元率與網路健康狀態。",
        "keywords": [
          "AV1 編解碼器",
          "網路位元率"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "啟用播放器周圍的電影級環境模式",
    "summary": "環境模式會在影片畫面下方投射柔和光暈，並動態符合動畫場景的色彩調色盤。",
    "steps": [
      {
        "title": "開啟播放器顯示設定",
        "description": "以標準直向檢視觀看時，點選播放器控制項上的齒輪圖示。",
        "keywords": [
          "環境模式",
          "色彩調色盤"
        ]
      },
      {
        "title": "開啟環境模式",
        "description": "啟用環境模式，以柔和影片畫面與深色有機發光二極體螢幕背景之間的過渡。",
        "keywords": [
          "深色背景",
          "電影級光暈"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "拖曳時間軸時使用縮圖預覽",
    "summary": "拖曳時間軸時，可在手指正上方看到即時影格縮圖，以找到想要的確切場景。",
    "steps": [
      {
        "title": "按住並拖曳滑桿把手",
        "description": "將手指放在播放滑桿圓點上，輕輕向左或向右滑動。",
        "keywords": [
          "時間軸拖曳",
          "場景預覽"
        ]
      },
      {
        "title": "向上滑動以精確搜尋",
        "description": "拖曳時將手指稍微向上滑動，即可放大至單秒搜尋精確度。",
        "keywords": [
          "精確搜尋",
          "分鏡圖"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "播放演唱會與音樂影片的高解析度音訊",
    "summary": "標示為音樂／音樂影片的影片提供高位元率音訊串流，以保留樂器清晰度與人聲細微差別。",
    "steps": [
      {
        "title": "選擇高畫質影片畫質或更高",
        "description": "確認未啟用省數據模式或低 240p 解析度。",
        "keywords": [
          "高解析度音訊",
          "動畫音樂影片"
        ]
      },
      {
        "title": "在設定中啟用高品質音訊優先",
        "description": "在「設定 > 播放」下，啟用「高品質音訊優先」，以完整位元率串流 Opus／AAC。",
        "keywords": [
          "Opus 編解碼器",
          "AAC 位元率"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "啟用穩定音量以防止音量突然跳變",
    "summary": "平衡安靜對話場景與爆炸動作序列之間的音量，讓耳機聆聽更舒適。",
    "steps": [
      {
        "title": "開啟影片播放器設定",
        "description": "點選正在播放影片上的齒輪圖示，並找到「其他設定」。",
        "keywords": [
          "穩定音量",
          "音訊正規化"
        ]
      },
      {
        "title": "開啟穩定音量",
        "description": "開啟穩定音量，動態範圍差異會即時自動拉平。",
        "keywords": [
          "動態範圍",
          "耳機"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "為深夜觀看設定睡眠計時器",
    "summary": "排定自動暫停播放，讓影片不會在您睡著後整夜繼續播放。",
    "steps": [
      {
        "title": "開啟睡眠計時器選單",
        "description": "點選播放器中的齒輪圖示，並選擇「睡眠計時器」。",
        "keywords": [
          "睡眠計時器",
          "自動暫停"
        ]
      },
      {
        "title": "選擇倒數時間",
        "description": "選擇 15 分鐘、30 分鐘、60 分鐘或「影片結束」。計時器到期時會自動暫停播放。",
        "keywords": [
          "倒數",
          "影片結束"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "設定自動首頁動態影片預覽（內嵌預覽）",
    "summary": "捲動首頁動態時，卡片可無聲播放附字幕的動態預覽，讓您在開啟前先試看內容。",
    "steps": [
      {
        "title": "開啟首頁動態播放設定",
        "description": "前往「設定 > 外觀與應用程式 > 在動態中播放」。",
        "keywords": [
          "內嵌預覽",
          "首頁動態"
        ]
      },
      {
        "title": "選擇預覽啟用模式",
        "description": "選擇「一律開啟」、「僅無線網路」以節省行動數據，或「關閉」。",
        "keywords": [
          "僅無線網路",
          "節省數據"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "即時加入排定的首播",
    "summary": "首播可讓粉絲與創作者在完全相同的秒數一起觀看全新劇集或音樂影片。",
    "steps": [
      {
        "title": "在首播卡片上點選「通知我」",
        "description": "在倒數首播卡片上點選「通知我」，即可在播出開始前 5 分鐘收到提醒。",
        "keywords": [
          "首播",
          "通知我"
        ]
      },
      {
        "title": "加入等候室與即時聊天",
        "description": "在倒數結束前開啟觀看頁面，即可與其他粉絲與創作者即時聊天。",
        "keywords": [
          "等候室",
          "即時聊天"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "在缺少您的語言時啟用人工智慧自動翻譯字幕",
    "summary": "使用智慧型人工智慧字幕翻譯，即時將日文或英文字幕轉換為您的偏好語言。",
    "steps": [
      {
        "title": "先開啟字幕",
        "description": "點選字幕圖示，並開啟「播放器設定 > 字幕」。",
        "keywords": [
          "自動翻譯",
          "人工智慧字幕"
        ]
      },
      {
        "title": "選擇自動翻譯為您的語言",
        "description": "點選「自動翻譯」，並從清單中選擇所需的目標語言。",
        "keywords": [
          "目標語言",
          "人工智慧翻譯"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "為無線網路與行動數據設定不同的預設影片畫質",
    "summary": "設定自動畫質設定檔，讓播放器在無線網路上預設為 1080p60，在行動網路上預設為省數據解析度。",
    "steps": [
      {
        "title": "開啟影片畫質偏好設定",
        "description": "前往「設定 > 播放 > 畫質偏好設定」。",
        "keywords": [
          "畫質偏好設定",
          "無線網路 vs 行動網路"
        ]
      },
      {
        "title": "為每種網路類型指派設定檔",
        "description": "為無線網路選擇「更高畫質」，為行動網路選擇「省數據」。",
        "keywords": [
          "網路設定檔",
          "自動"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "如何瀏覽庫羅短片中的 60幀／秒直向動態",
    "summary": "庫羅短片提供可上下流暢滑動瀏覽的輕快 60幀／秒直向短片。",
    "steps": [
      {
        "title": "在導覽中開啟短片分頁",
        "description": "點選手機底部導覽列或平板左側邊欄上的庫羅短片圖示。",
        "keywords": [
          "短片分頁",
          "直向導覽"
        ]
      },
      {
        "title": "在短片之間垂直滑動",
        "description": "向上滑動可前往下一則短片，向下滑動可返回上一則。",
        "keywords": [
          "垂直滑動",
          "60幀／秒短片"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "重複使用另一則庫羅短片中的熱門音訊與音樂",
    "summary": "直接在您自己的直向創作中取樣現有短片中的熱門動畫歌曲或音效片段。",
    "steps": [
      {
        "title": "點選右下角旋轉的音訊唱片",
        "description": "觀看短片時，點選右下角旋轉的音樂唱片圖示。",
        "keywords": [
          "音訊唱片",
          "熱門音效"
        ]
      },
      {
        "title": "選擇「使用此音效」",
        "description": "在音效詳細資訊頁面上點選「使用此音效」，即可開啟已預載該曲目的短片相機。",
        "keywords": [
          "使用此音效",
          "短片相機"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "在庫羅短片編輯器中加入定時文字覆蓋",
    "summary": "加入在短片中確切時刻出現與消失的對話字幕或笑點覆蓋文字。",
    "steps": [
      {
        "title": "開啟短片編輯畫面",
        "description": "選擇或錄製直向短片後，點選文字 (Aa) 工具。",
        "keywords": [
          "定時文字",
          "短片編輯器"
        ]
      },
      {
        "title": "調整文字顯示時間",
        "description": "輸入文字，點選文字泡泡，並選擇「時間」，沿著時間軸拖曳開始與結束點。",
        "keywords": [
          "時間軸",
          "文字時間"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "在庫羅短片中連結長篇相關影片",
    "summary": "使用可點選的相關影片連結，將短片觀眾直接帶到您的完整劇集或長篇動畫音樂影片。",
    "steps": [
      {
        "title": "開啟短片上傳詳細資訊",
        "description": "在發布短片前的上傳詳細資訊畫面上，點選「相關影片」。",
        "keywords": [
          "相關影片",
          "短片連結"
        ]
      },
      {
        "title": "從您的頻道選擇完整影片",
        "description": "選擇相關的完整長度影片。短片標題正上方會出現可點選的連結方塊。",
        "keywords": [
          "短片連結",
          "影片推廣"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "在短片錄製器中套用色彩濾鏡與動畫特效",
    "summary": "使用賽博龐克霓虹、櫻花粉彩或電影級動畫對比等色彩分級預設值來增強畫面。",
    "steps": [
      {
        "title": "在短片相機中開啟濾鏡面板",
        "description": "點選短片相機介面右側工具列上的「濾鏡」圖示。",
        "keywords": [
          "動畫濾鏡",
          "霓虹賽博龐克"
        ]
      },
      {
        "title": "預覽並選擇預設值",
        "description": "即時滑動瀏覽預設值，在錄製前點選喜愛的外觀。",
        "keywords": [
          "櫻花粉彩",
          "色彩分級"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "使用綠幕搭配自訂動畫背景",
    "summary": "拍攝動畫反應影片時，將實體背景替換為圖庫中的照片或短片。",
    "steps": [
      {
        "title": "在短片相機中選擇綠幕",
        "description": "點選短片相機側邊工具列上的綠幕圖示。",
        "keywords": [
          "綠幕",
          "背景"
        ]
      },
      {
        "title": "選擇背景媒體並調整位置",
        "description": "從裝置選擇背景，然後捏合並拖曳以調整您自己的大小或位置。",
        "keywords": [
          "動畫反應",
          "背景"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "在短片中平衡原創音訊與背景音樂音量",
    "summary": "確保您的解說聲音在充滿活力的動畫歌曲背景音軌上保持清晰易懂。",
    "steps": [
      {
        "title": "在短片編輯器中開啟音量混音器",
        "description": "編輯短片時，點選音訊混音器滑桿圖示。",
        "keywords": [
          "音訊混音器",
          "旁白音量"
        ]
      },
      {
        "title": "平衡原創音效與音樂音軌滑桿",
        "description": "將原創音效設為 85–100%，並將音樂音軌音量降低至約 20–35%。",
        "keywords": [
          "音樂音軌",
          "原創音效"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "將長篇庫羅影片混音為短片短片",
    "summary": "將經典長篇時刻轉為庫羅短片，並自動標示回原創作者。",
    "steps": [
      {
        "title": "點選來源影片下方的混音",
        "description": "觀看可混音的影片時，點選「混音」並選擇「剪輯為短片」。",
        "keywords": [
          "混音短片",
          "自動標示"
        ]
      },
      {
        "title": "選擇最長 60 秒的片段",
        "description": "拖曳選取方塊以擷取最長 60 秒的片段，然後前往編輯器。",
        "keywords": [
          "修剪短片",
          "60 秒"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "為您的庫羅短片選擇自訂封面畫面",
    "summary": "從直向影片中選擇最清晰的影格，在頻道網格與搜尋中代表該影片。",
    "steps": [
      {
        "title": "點選封面預覽上的鉛筆圖示",
        "description": "在短片上傳詳細資訊畫面上，點選封面縮圖預覽上的鉛筆圖示。",
        "keywords": [
          "封面畫面",
          "短片縮圖"
        ]
      },
      {
        "title": "拖曳到理想影格並確認",
        "description": "滑動滑桿到最清晰的影格，然後點選「完成」。",
        "keywords": [
          "影格選擇器",
          "頻道個人檔案"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "在短片播放器中暫停、拖曳並查看留言",
    "summary": "了解直向短片播放器中的快速控制項，包括閱讀回覆與拖曳到特定時刻。",
    "steps": [
      {
        "title": "點選一次以暫停與繼續",
        "description": "點選螢幕中央以暫停播放，並顯示底部時間軸滑桿。",
        "keywords": [
          "暫停短片",
          "搜尋列"
        ]
      },
      {
        "title": "點選右側操作欄上的留言",
        "description": "點選右側的留言泡泡，即可在播放繼續的同時開啟留言表單。",
        "keywords": [
          "短片留言",
          "留言表單"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "為即將推出的短片專案儲存喜愛的音效",
    "summary": "將熱門音樂或對話片段加入書籤到您的個人收藏，隨時準備拍攝。",
    "steps": [
      {
        "title": "開啟短片音訊詳細資訊頁面",
        "description": "點選短片播放器底部的歌曲標題或音效名稱。",
        "keywords": [
          "儲存音效",
          "音樂收藏"
        ]
      },
      {
        "title": "點選「加入最愛」",
        "description": "點選書籤圖示，將曲目儲存在音效選擇器的「已儲存」分頁下。",
        "keywords": [
          "書籤音訊",
          "已儲存分頁"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "使用免持倒數錄影計時器",
    "summary": "3 秒或 10 秒倒數計時器可讓 Cosplayer 與舞蹈翻跳創作者免持就位。",
    "steps": [
      {
        "title": "點選短片相機中的碼錶圖示",
        "description": "在右側相機工具列上，開始拍攝前點選「計時器」。",
        "keywords": [
          "相機計時器",
          "Cosplay 翻跳"
        ]
      },
      {
        "title": "選擇倒數延遲與停止點",
        "description": "選擇 3 秒或 10 秒延遲，並拖曳標記以設定錄影自動停止位置。",
        "keywords": [
          "倒數",
          "自動停止"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "錄製多段短片並復原上一段短片",
    "summary": "將多次拍攝合併為一則短片，並在不遺失先前短片的情況下復原上一次拍攝。",
    "steps": [
      {
        "title": "為每個片段點選或按住錄影",
        "description": "錄製第一個片段，暫停，更換相機角度，再錄製下一個片段。",
        "keywords": [
          "多段",
          "短片轉場"
        ]
      },
      {
        "title": "若拍攝出錯請使用復原",
        "description": "點選錄影按鈕旁彎曲的復原箭頭，僅捨棄最新片段。",
        "keywords": [
          "復原短片",
          "上一段短片"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "使用對齊工具實現無縫 Cosplay 轉場",
    "summary": "對齊覆蓋層會顯示上一段短片最後影格的淡淡殘影，讓換裝無縫對齊。",
    "steps": [
      {
        "title": "先錄製開場拍攝",
        "description": "先在定位位置拍攝初始鏡頭，然後暫停錄影。",
        "keywords": [
          "對齊工具",
          "Cosplay 轉場"
        ]
      },
      {
        "title": "開啟對齊殘影覆蓋層",
        "description": "點選相機工具列上的對齊圖示，將姿勢與上一影格對齊。",
        "keywords": [
          "殘影覆蓋層",
          "姿勢"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "編輯短片短片後加入旁白",
    "summary": "視覺時間軸組裝完成後，在作畫剪輯上錄製解說或旁白。",
    "steps": [
      {
        "title": "開啟拍攝後編輯畫面",
        "description": "在相機畫面上確認拍攝，並點選底部的麥克風（旁白）圖示。",
        "keywords": [
          "旁白",
          "旁白解說"
        ]
      },
      {
        "title": "沿著時間軸錄製旁白",
        "description": "將播放頭移到想說話的位置，並按住麥克風按鈕錄製。",
        "keywords": [
          "時間軸",
          "聲音錄製"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "閱讀庫羅短片的成效與留存分析",
    "summary": "在工作室中追蹤「已觀看 vs. 滑走」指標，衡量前 3 秒吸引觀眾的效果。",
    "steps": [
      {
        "title": "在創作者工作室中開啟短片內容分頁",
        "description": "前往「創作者工作室 > 內容 > 短片」，並選擇一則短片。",
        "keywords": [
          "短片分析",
          "已觀看 vs 滑走"
        ]
      },
      {
        "title": "評估留存率與循環率",
        "description": "檢查完成短片的觀眾百分比與平均循環重播次數。",
        "keywords": [
          "觀眾留存率",
          "循環率"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "當短片推薦不符合興趣時提供回饋",
    "summary": "協助庫羅短片動態過濾掉離題短片，讓推薦聚焦於您喜愛的動畫類型。",
    "steps": [
      {
        "title": "開啟短片上的三點選單",
        "description": "觀看短片時點選三點選單圖示。",
        "keywords": [
          "不感興趣",
          "短片個人化"
        ]
      },
      {
        "title": "選擇「不感興趣」或「不要推薦此頻道」",
        "description": "播放器會跳過該短片，並立即調整您的短片品味設定檔。",
        "keywords": [
          "不要推薦",
          "動態演算法"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "開啟庫羅短片播放的自動字幕",
    "summary": "即使在公共場所靜音觀看，也可跟著自動字幕觀看有聲短片。",
    "steps": [
      {
        "title": "點選短片畫面上的三點選單",
        "description": "在短片播放器中點選三點選單，並選擇「字幕」。",
        "keywords": [
          "短片字幕",
          "靜音模式"
        ]
      },
      {
        "title": "選擇可用的字幕語言",
        "description": "選擇英文或印尼文，以在標題區域上方顯示同步字幕。",
        "keywords": [
          "轉錄",
          "無障礙"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "在庫羅短片中加入互動式投票貼紙",
    "summary": "透過互動式短片投票貼紙，直接請觀眾投票選出喜愛角色或下一集點子。",
    "steps": [
      {
        "title": "在編輯器中選擇投票或問答貼紙",
        "description": "錄製後在短片編輯畫面上點選貼紙圖示。",
        "keywords": [
          "投票貼紙",
          "觀眾互動"
        ]
      },
      {
        "title": "填寫問題與答案選項",
        "description": "輸入簡短提示與 2 至 4 個選項，並將其置於安全畫面區域內。",
        "keywords": [
          "快速投票",
          "安全區域"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "將庫羅短片短片分享到通訊應用程式或社群媒體",
    "summary": "分享直接連結，或匯出含頻道浮水印的直向短片以跨平台推廣。",
    "steps": [
      {
        "title": "點選短片畫面上的分享箭頭",
        "description": "點選右側操作欄上的分享箭頭。",
        "keywords": [
          "分享短片",
          "複製連結"
        ]
      },
      {
        "title": "選擇目標應用程式或複製短片連結",
        "description": "選擇任一已安裝的社群應用程式，或點選「複製連結」。",
        "keywords": [
          "短片網址",
          "跨平台推廣"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "將短片剪輯自動同步到音樂節拍",
    "summary": "自動節拍同步會自動修剪一連串照片或動畫剪輯，以符合所選曲目的節奏。",
    "steps": [
      {
        "title": "為短片選擇多個圖庫短片",
        "description": "在短片相機中點選「圖庫」，並選擇 3 至 10 則短片或照片。",
        "keywords": [
          "自動節拍同步",
          "動畫音樂影片短片"
        ]
      },
      {
        "title": "啟用自動節拍同步",
        "description": "先選擇音樂曲目，然後開啟「同步到節拍」，讓剪輯乾淨地對準節奏。",
        "keywords": [
          "歌曲節拍",
          "自動轉場"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "修正上傳後庫羅短片模糊的畫質",
    "summary": "避免過度重新壓縮，並等待伺服器端高畫質／60幀／秒編碼乾淨完成。",
    "steps": [
      {
        "title": "以 1080x1920 與足夠位元率匯出",
        "description": "以 60幀／秒、12–18 兆位元／秒、MP4 H.264 匯出，再上傳到短片。",
        "keywords": [
          "模糊影片",
          "18 兆位元／秒位元率"
        ]
      },
      {
        "title": "發布前等待高畫質處理完成",
        "description": "將上傳內容保持為「不公開」5–10 分鐘，直到高畫質 60幀／秒轉碼完成，再切換為「公開」。",
        "keywords": [
          "高畫質處理",
          "公開可見度"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "庫羅影片工作室支援的影片檔案格式與規格標準",
    "summary": "庫羅影片工作室支援多種具有高壓縮效率的現代影片檔案格式，為社群提供最佳視覺品質。",
    "notes": "透過 KuroCreator 工作室上傳的每支影片檔案大小上限為 10 GB。",
    "steps": [
      {
        "title": "確認相容的容器格式",
        "description": "系統支援 MP4、WebM 與 MKV 檔案容器。強烈建議使用 H.264、H.265 (HEVC) 或 AV1 影片編解碼器，以獲得最高串流效率。",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1 編解碼器",
          "H.264"
        ]
      },
      {
        "title": "檢查長寬比與解析度",
        "description": "標準影片請使用 16:9（橫向）長寬比，最低解析度為 1280x720 (720p)，最高為 3840x2160 (4K)。",
        "keywords": [
          "16:9 比例",
          "1080p 解析度",
          "4K 解析度"
        ]
      },
      {
        "title": "調整影格率與音訊設定",
        "description": "庫羅影片支援高達 60 幀／秒的固定影格率。音軌請使用 AAC 立體聲或 Opus 編解碼器，最低位元率為 192 千位元／秒。",
        "keywords": [
          "固定 60 幀／秒",
          "AAC 立體聲",
          "Opus 192 千位元／秒"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "製作並上傳直向庫羅短片影片指南",
    "summary": "庫羅短片是創作者以直向格式分享動畫作畫短片、迷因合輯或音樂片段（最長 60 秒）的強大方式。",
    "notes": "庫羅短片自動支援無縫循環播放與無間隙音樂同步。",
    "steps": [
      {
        "title": "準備直向影片",
        "description": "確認影片具有 9:16 直向長寬比（1080x1920 解析度），且長度不超過 60 秒。",
        "keywords": [
          "9:16 直向格式",
          "1080x1920",
          "60 秒上限"
        ]
      },
      {
        "title": "透過建立短片選單上傳",
        "description": "點選主導覽列上的新增 (+) 按鈕，然後選擇「建立庫羅短片」。",
        "keywords": [
          "新增 (+) 按鈕",
          "庫羅短片"
        ]
      },
      {
        "title": "加入相關主題標籤",
        "description": "在說明中加入 #庫羅短影音主題標籤與動畫類別，讓您的影片在觀眾的短片動態中被推薦。",
        "keywords": [
          "#庫羅短影音",
          "短片動態",
          "動畫類別"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "製作並設定吸睛動畫縮圖指南",
    "summary": "縮圖是潛在觀眾在首頁動態中看到的第一個元素。高品質縮圖已證實可提升影片的點擊率 (點擊率)。",
    "notes": "請避免低解析度圖片或過小的文字，讓縮圖在智慧型手機螢幕上保持清晰易讀。",
    "steps": [
      {
        "title": "準備高品質圖片檔案",
        "description": "建立 1280x720 像素圖片（16:9 長寬比），小於 5 MB，格式為 PNG 或 WebP。",
        "keywords": [
          "1280x720",
          "16:9 比例",
          "PNG 格式"
        ]
      },
      {
        "title": "在工作室表單中上傳圖片",
        "description": "在影片上傳詳細資訊步驟中，點選「上傳自訂縮圖」區域，並從裝置儲存空間選擇圖片。",
        "keywords": [
          "自訂縮圖",
          "工作室表單"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "動畫影片標題、類別標籤與說明的最佳化策略",
    "summary": "在標題與標籤中使用準確的動畫關鍵字，有助於庫羅影片演算法將您的作品推薦給正確觀眾。",
    "notes": "請使用說明列出創作者社群連結、背景音樂來源與章節時間戳記。",
    "steps": [
      {
        "title": "撰寫資訊豐富的標題",
        "description": "加入動畫標題、集數或影片主題，以及 [60幀／秒] 或 [Anime 音樂影片] 等視覺品質標籤。",
        "keywords": [
          "資訊豐富的標題",
          "[60幀／秒]",
          "[Anime 音樂影片]"
        ]
      },
      {
        "title": "選擇相關類別",
        "description": "從類別下拉選單中選擇適當的主要類別（音樂、動畫音樂影片、遊戲、教學或探索）。",
        "keywords": [
          "主要類別",
          "動畫音樂影片",
          "音樂"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "動畫版權規則、背景音樂授權與內容識別系統系統",
    "summary": "庫羅影片在全球維護動畫工作室授權方與音樂作曲家的智慧財產權保護。",
    "notes": "除非權利持有人提交特定的下架要求，否則內容識別系統版權聲明不會限制影片播放。",
    "steps": [
      {
        "title": "了解合理使用政策",
        "description": "只要含有創意轉化且未經許可重新上傳完整動畫劇集，動畫音樂影片（動畫音樂影片）、評論與視覺分析均獲允許。",
        "keywords": [
          "合理使用",
          "創意轉化",
          "版權"
        ]
      },
      {
        "title": "自動內容識別系統掃描",
        "description": "影片上傳時，庫羅影片的內容識別系統掃描器會將音訊與我們的授權資料庫比對。若偵測到官方授權音樂，會自動與權利持有人分享版權聲明。",
        "keywords": [
          "內容識別系統",
          "版權聲明",
          "音樂授權"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "自動排定影片發布日期與時間",
    "summary": "在週末上傳多支影片並設定自動發布排程，讓您的頻道每天保持一致。",
    "steps": [
      {
        "title": "上傳時開啟可見度步驟",
        "description": "在工作室上傳影片表單中，前往最後的可見度階段。",
        "keywords": [
          "發布排程",
          "可見度"
        ]
      },
      {
        "title": "設定日期、時間與時區",
        "description": "選擇「排程」選項，設定日期與最適合觀眾的發布時段，然後點選「儲存排程」。",
        "keywords": [
          "自動發布",
          "工作室行事曆"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "為音樂影片發布或特別劇集設定首播",
    "summary": "首播將新影片發布與即時聊天和電影級倒數結合，讓發布成為與社群共享的劇院活動。",
    "steps": [
      {
        "title": "排定影片並勾選「設為首播」",
        "description": "在上傳可見度選單中，選擇「排程」並勾選「設為首播」方塊。",
        "keywords": [
          "設定首播",
          "倒數"
        ]
      },
      {
        "title": "選擇倒數主題並分享連結",
        "description": "選擇 2 分鐘視覺倒數主題，並在活動開始前分享觀看頁面連結。",
        "keywords": [
          "倒數主題",
          "觀看頁面"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "以 SRT、VTT 或 ASS 格式上傳多語言字幕檔案",
    "summary": "透過附加翻譯為不同語言的多個字幕檔案，支援國際觀眾。",
    "steps": [
      {
        "title": "在工作室影片詳細資訊中開啟字幕選單",
        "description": "前往「創作者工作室 > 內容」，選擇所需影片，並點選「字幕」分頁。",
        "keywords": [
          "上傳 SRT",
          "ASS 字幕",
          "VTT"
        ]
      },
      {
        "title": "加入語言並上傳文字檔案",
        "description": "點選「加入語言」，選擇目標語言，並上傳已同步時間的 .srt 或 .vtt 檔案。",
        "keywords": [
          "多語言",
          "時間同步"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "在說明中加入影片章節（時間戳記）以便輕鬆瀏覽",
    "summary": "在影片說明中加入連續時間戳記，會自動將播放器滑桿分割為乾淨的章節片段。",
    "steps": [
      {
        "title": "從 00:00 開始時間戳記清單",
        "description": "在工作室影片說明方塊中，以 00:00 開頭第一行清單，後接開場章節標題。",
        "keywords": [
          "00:00",
          "影片章節"
        ]
      },
      {
        "title": "加入至少三個連續時間戳記",
        "description": "確保每個章節至少 10 秒長，並依遞增時間順序排列（例如 00:00、01:25、04:10）。",
        "keywords": [
          "章節順序",
          "影片說明"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "設定片尾畫面以推薦接下來的影片",
    "summary": "使用影片最後 5 至 20 秒顯示訂閱按鈕，以及連結到其他播放清單或影片。",
    "steps": [
      {
        "title": "在工作室中開啟片尾畫面編輯器",
        "description": "在創作者工作室中選擇至少 25 秒長的影片，然後開啟「編輯器 > 片尾畫面」。",
        "keywords": [
          "片尾畫面",
          "片尾卡片"
        ]
      },
      {
        "title": "加入影片、播放清單或訂閱元素",
        "description": "選擇可用的範本版面，調整卡片位置，然後點選「儲存」。",
        "keywords": [
          "訂閱元素",
          "卡片範本"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "為新訪客設定頻道預告片",
    "summary": "自動在頻道頁面最頂部展示介紹影片或最佳作品。",
    "steps": [
      {
        "title": "在工作室中開啟頻道自訂",
        "description": "前往「創作者工作室 > 自訂 > 版面配置」。",
        "keywords": [
          "頻道預告片",
          "頻道版面配置"
        ]
      },
      {
        "title": "為訂閱者選擇預告片與精選影片",
        "description": "為未訂閱訪客指派一支影片，並為回訪訂閱者指派一支最新精選影片。",
        "keywords": [
          "新訪客",
          "回訪訂閱者"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "管理待處理或未完成影片上傳草稿",
    "summary": "仍在上傳或缺少必要詮釋資料的影片會自動儲存為草稿，直到您準備發布為止。",
    "steps": [
      {
        "title": "在內容中存取草稿篩選器",
        "description": "開啟「創作者工作室 > 內容」，並將可見度狀態篩選為「草稿」。",
        "keywords": [
          "上傳草稿",
          "內容狀態"
        ]
      },
      {
        "title": "繼續編輯或刪除草稿",
        "description": "點選草稿標題，完成填寫說明、縮圖與發布排程。",
        "keywords": [
          "完成詮釋資料",
          "刪除草稿"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "發布後更新標題、說明與縮圖",
    "summary": "每當已發布影片的點擊率有成長空間時，最佳化詮釋資料或測試更新的縮圖。",
    "steps": [
      {
        "title": "從工作室內容清單中選擇影片",
        "description": "開啟「創作者工作室 > 內容」，並點選目標影片上的編輯（鉛筆）圖示。",
        "keywords": [
          "編輯影片",
          "點擊率最佳化"
        ]
      },
      {
        "title": "更新詮釋資料並點選儲存",
        "description": "更換縮圖圖片或精修標題，然後點選右上角的「儲存」。變更會套用且不會重設觀看次數。",
        "keywords": [
          "更換縮圖",
          "儲存變更"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "透過工作室編輯器修剪開頭、中間或結尾影片片段",
    "summary": "無需刪除並重新上傳影片，即可移除過長的等待畫面或直播後錯誤。",
    "steps": [
      {
        "title": "在工作室中開啟修剪與剪輯工具",
        "description": "前往創作者工作室中的影片詳細資訊，並選擇「編輯器 > 修剪與剪輯」。",
        "keywords": [
          "修剪與剪輯",
          "影片編輯器"
        ]
      },
      {
        "title": "標記要移除的範圍並處理",
        "description": "拖曳藍色修剪控點或建立中間分割，預覽結果，並點選「儲存」以在伺服器上重新處理。",
        "keywords": [
          "中間剪輯",
          "伺服器處理"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "套用年齡限制 (18+) 與觀眾標示",
    "summary": "確保成熟主題動畫、強烈恐怖或血腥動作場景正確標示，以符合社群規範。",
    "steps": [
      {
        "title": "在上傳詳細資訊中開啟觀眾區段",
        "description": "在工作室上傳／編輯表單中，向下捲動到「觀眾與年齡限制」區段。",
        "keywords": [
          "年齡限制",
          "18+ 內容"
        ]
      },
      {
        "title": "選擇僅限成熟觀眾",
        "description": "在適當情況下啟用將影片限制為 18 歲以上觀眾的選項。",
        "keywords": [
          "社群合規",
          "年齡篩選"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "加入付費推廣與贊助揭露標籤",
    "summary": "每當影片包含付費產品評論、遊戲贊助或代言時，都必須向觀眾揭露。",
    "steps": [
      {
        "title": "在影片詳細資訊中開啟進階選項",
        "description": "在工作室中開啟「編輯影片」頁面，並點選「顯示更多」。",
        "keywords": [
          "付費推廣",
          "贊助"
        ]
      },
      {
        "title": "勾選「我的影片包含付費推廣」",
        "description": "啟用揭露核取方塊，播放開始時會出現簡短通知橫幅。",
        "keywords": [
          "贊助揭露",
          "透明度"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "了解觀看次數、觀看時間與訂閱者成長分析儀表板",
    "summary": "透過創作者工作室儀表板中的關鍵指標圖表，即時追蹤頻道成長。",
    "steps": [
      {
        "title": "在創作者工作室中開啟分析分頁",
        "description": "點選頻道上的「分析」選單，查看 28 天成效總覽。",
        "keywords": [
          "頻道分析",
          "觀看時數"
        ]
      },
      {
        "title": "比較 7、28 或 90 天範圍",
        "description": "使用右上角的日期範圍選擇器，評估每次上傳如何帶動訂閱者激增。",
        "keywords": [
          "關鍵指標",
          "訂閱者成長"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "閱讀觀眾留存圖表與流失點",
    "summary": "留存曲線會突顯觀眾快轉、重播或離開影片的確切秒數。",
    "steps": [
      {
        "title": "在分析中選擇特定影片",
        "description": "開啟「分析 > 內容」，並選擇一支完整長度影片以檢查留存詳細資訊。",
        "keywords": [
          "留存圖表",
          "流失"
        ]
      },
      {
        "title": "辨識圖表上的高峰與低谷",
        "description": "點選尖峰點以找出重播最多的場景，並改善觀眾常流失的區段。",
        "keywords": [
          "高峰時刻",
          "內容評論"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "分析觀眾人口統計與活躍觀眾時段",
    "summary": "了解年齡層、地理區域，以及訂閱者在庫羅影片上最活躍的高峰時段。",
    "steps": [
      {
        "title": "在分析中開啟觀眾子分頁",
        "description": "在創作者工作室分析頁面上，將頂部分頁切換為「觀眾」。",
        "keywords": [
          "觀眾人口統計",
          "活躍時段"
        ]
      },
      {
        "title": "查看觀眾活躍時間熱力圖",
        "description": "查看「您的觀眾在庫羅影片上的上線時間」圖表中最深的紫色長條，以選擇最佳上傳時間。",
        "keywords": [
          "熱力圖",
          "最佳上傳排程"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "將頻道分析報告匯出為 CSV 與試算表",
    "summary": "下載完整的影片成效表格，供贊助簡報或製作團隊存檔使用。",
    "steps": [
      {
        "title": "進入工作室分析進階模式",
        "description": "在創作者工作室中開啟「分析」，並選擇「查看更多／進階模式」。",
        "keywords": [
          "CSV 匯出",
          "贊助報告"
        ]
      },
      {
        "title": "點選右上角的匯出圖示",
        "description": "選擇 CSV (.csv) 格式，下載所選日期範圍的每支影片指標明細。",
        "keywords": [
          "影片指標",
          "下載報告"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "開始遊戲玩法或繪畫工作階段直播",
    "summary": "透過高達 1080p 60幀／秒的直播，與動畫粉絲社群即時互動。",
    "prerequisites": "已驗證帳號，且過去 90 天內沒有有效的規範警告。",
    "steps": [
      {
        "title": "從建立 (+) 按鈕開啟「開始直播」",
        "description": "點選新增 (+) 按鈕並選擇「開始直播」，或從工作室儀表板設定串流金鑰。",
        "keywords": [
          "直播",
          "串流金鑰"
        ]
      },
      {
        "title": "設定標題、類別與即時訊息傳輸協定軟體",
        "description": "將伺服器網址與串流金鑰複製到 OBS Studio，或選擇手機相機立即開始直播。",
        "keywords": [
          "OBS Studio",
          "即時訊息傳輸協定",
          "60幀／秒直播"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "為直播設定超低延遲",
    "summary": "將麥克風音訊與觀眾在即時聊天中的回應之間的延遲降至 2 秒以內。",
    "steps": [
      {
        "title": "在工作室中開啟直播控制室",
        "description": "按下「開始直播」前，捲動到直播控制室中的「串流設定」。",
        "keywords": [
          "超低延遲",
          "直播控制室"
        ]
      },
      {
        "title": "選擇超低延遲選項",
        "description": "選擇「超低延遲」以獲得快速的即時聊天互動；若優先考量 4K 視覺清晰度，則選擇「一般延遲」。",
        "keywords": [
          "快速回應",
          "即時聊天"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "直播結束後管理自動隨選視訊封存",
    "summary": "將直播錄影儲存為隨選視訊影片，讓錯過直播的觀眾可以隨選觀看。",
    "steps": [
      {
        "title": "將直播後封存設為公開或不公開",
        "description": "在直播控制室中，將直播後可見度設為「不公開」，以便在公開前修剪開頭。",
        "keywords": [
          "隨選視訊封存",
          "直播後"
        ]
      },
      {
        "title": "等待聊天重播處理",
        "description": "直播結束後幾分鐘內，即時聊天記錄會自動與隨選視訊重播同步。",
        "keywords": [
          "聊天重播",
          "隨選視訊"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "對錯誤的內容識別系統版權聲明提出異議",
    "summary": "若您的影片使用免版稅或正確授權的音訊卻收到不準確的聲明，請直接在工作室中提出異議。",
    "steps": [
      {
        "title": "開啟受影響影片上的聲明詳細資訊",
        "description": "在「創作者工作室 > 內容」中，點選限制欄中的版權聲明徽章，並選擇「查看詳細資訊」。",
        "keywords": [
          "內容識別系統異議",
          "聲明申訴"
        ]
      },
      {
        "title": "選擇異議原因並附加授權證明",
        "description": "選擇「我持有官方授權」或「原創作品」，附加授權證明碼並提交。",
        "keywords": [
          "授權證明",
          "免版稅"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "了解版權警告與標準聲明的差別",
    "summary": "了解頻道收到正式版權下架警告時的法律影響與恢復步驟。",
    "steps": [
      {
        "title": "在工作室儀表板中檢查警告面板",
        "description": "開啟創作者工作室儀表板，檢查任何有效的警告及其到期日期。",
        "keywords": [
          "版權警告",
          "有效警告"
        ]
      },
      {
        "title": "完成版權學校或要求撤回",
        "description": "警告持續 90 天；若聲明人撤回通知或申訴成立，可更早清除。",
        "keywords": [
          "90 天",
          "聲明撤回"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "使用庫羅影片免版稅音訊庫（庫羅音訊庫）",
    "summary": "下載數百首免費 Lo-fi 器樂、動畫管弦樂曲與音效，無需擔心版權聲明。",
    "steps": [
      {
        "title": "在創作者工作室中開啟音訊庫",
        "description": "開啟創作者工作室，並從導覽選單選擇音符圖示（音訊庫）。",
        "keywords": [
          "庫羅音訊庫",
          "免版稅"
        ]
      },
      {
        "title": "依氛圍篩選並下載曲目",
        "description": "依類型、節奏或氛圍篩選，預覽曲目，並下載高品質 WAV 或 MP3 音訊檔案。",
        "keywords": [
          "動畫 Lo-fi",
          "音效"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "使用預設說明範本加速上傳",
    "summary": "設定預設文字，例如贊助連結、設備來源與標準主題標籤，以便在每次新影片上傳時預先填入。",
    "steps": [
      {
        "title": "前往工作室設定 > 上傳預設值",
        "description": "開啟「創作者工作室 > 設定（齒輪圖示）」，並選擇「上傳預設值」分頁。",
        "keywords": [
          "上傳預設值",
          "說明範本"
        ]
      },
      {
        "title": "儲存預設說明與可見度",
        "description": "填寫說明範本、選擇預設類別與語言，然後點選「儲存」。",
        "keywords": [
          "預設主題標籤",
          "自動化"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "在影片播放期間加入資訊卡",
    "summary": "每當您提及上一集或相關播放清單時，在影片右上角顯示細微的浮動連結。",
    "steps": [
      {
        "title": "在工作室影片編輯器中選擇卡片",
        "description": "開啟影片詳細資訊 > 編輯器 > 資訊卡。",
        "keywords": [
          "資訊卡",
          "浮動連結"
        ]
      },
      {
        "title": "設定出現時間戳記與連結內容",
        "description": "將播放頭移到您提及參考資料的確切時刻，選擇影片或播放清單並儲存。",
        "keywords": [
          "觸發時間戳記",
          "影片參考"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "建立頻道區段以整理頻道首頁",
    "summary": "使用專屬欄位整理頻道首頁：動畫音樂影片、庫羅短片、熱門系列與最新上傳。",
    "steps": [
      {
        "title": "在工作室中開啟版面配置自訂",
        "description": "前往「創作者工作室 > 自訂 > 版面配置 > 精選區段」。",
        "keywords": [
          "區段",
          "頻道首頁"
        ]
      },
      {
        "title": "加入並重新排序內容欄位",
        "description": "點選「加入區段」，選擇類別或播放清單，然後拖曳控點以重新排列列順序。",
        "keywords": [
          "重新排序列",
          "精選播放清單"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "管理影片可見度：公開、不公開與私人",
    "summary": "了解何時使用「不公開」進行僅限連結預覽，相較於「私人」用於內部頻道封存。",
    "steps": [
      {
        "title": "上傳或編輯時選擇可見度狀態",
        "description": "在創作者工作室中開啟影片詳細資訊頁面上的可見度下拉選單。",
        "keywords": [
          "公開",
          "不公開",
          "私人"
        ]
      },
      {
        "title": "套用符合需求的可見度",
        "description": "選擇「公開」以供搜尋發現、「不公開」以供連結分享的客戶預覽，或「私人」讓只有您的帳號可以觀看。",
        "keywords": [
          "不公開",
          "客戶預覽"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "使用彈幕（即時浮動螢幕留言）指南",
    "summary": "彈幕可讓觀眾留言直接在確切時間戳記滑過影片畫面，營造令人興奮的共享觀看派對氛圍。",
    "notes": "彈幕留言會自動審核，以防止髒話或垃圾訊息遮擋影片。",
    "steps": [
      {
        "title": "開啟彈幕螢幕覆蓋層",
        "description": "點選底部播放器列上的彈幕對話泡泡圖示，以顯示或隱藏浮動留言。",
        "keywords": [
          "彈幕切換",
          "浮動留言",
          "播放器列"
        ]
      },
      {
        "title": "傳送您的彈幕留言",
        "description": "在影片下方的彈幕輸入欄位中輸入訊息或反應，並點選「傳送」。您的留言會在該確切時間戳記滑過。",
        "keywords": [
          "彈幕輸入",
          "即時反應",
          "影片時間戳記"
        ]
      },
      {
        "title": "自訂彈幕密度與速度",
        "description": "前往「設定 > 彈幕設定」，設定文字不透明度、捲動速度與最大可見列數。",
        "keywords": [
          "文字不透明度",
          "捲動速度",
          "最大列數"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "留言審核、劇透標籤與髒話篩選",
    "summary": "創作者擁有完整控制權，可保持留言區乾淨、友善，且不受不想要的動畫劇透影響。",
    "notes": "觀眾也可以在個人檔案設定中啟用防劇透保護，以隱藏標示 [SPOILER] 的留言。",
    "steps": [
      {
        "title": "開啟創作者社群設定",
        "description": "前往「庫羅創作者工作室 > 設定 > 社群篩選」。",
        "keywords": [
          "庫羅創作者工作室",
          "社群篩選"
        ]
      },
      {
        "title": "加入封鎖字詞",
        "description": "將角色劇透關鍵字或不當用語加入自動封鎖清單。",
        "keywords": [
          "封鎖字詞",
          "劇透篩選",
          "封鎖清單"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "檢舉負面留言、仇恨言論與垃圾訊息",
    "summary": "庫羅影片建立在相互尊重的基礎上。使用者可以檢舉騷擾、詐騙或仇恨言論以進行迅速審核。",
    "notes": "檢舉者身分嚴格保密，絕不會透露給被檢舉帳號。",
    "steps": [
      {
        "title": "開啟目標留言上的選單",
        "description": "點選要檢舉留言旁的垂直三點圖示。",
        "keywords": [
          "三點選單",
          "留言選單"
        ]
      },
      {
        "title": "選擇檢舉原因",
        "description": "選擇違規類別：垃圾訊息或詐騙、仇恨言論、未標示劇透或騷擾。",
        "keywords": [
          "檢舉原因",
          "垃圾訊息",
          "仇恨言論"
        ]
      },
      {
        "title": "向審核人員提交檢舉",
        "description": "點選「提交檢舉」。庫羅影片審核人員會在 24 小時內審核並採取行動。",
        "keywords": [
          "提交檢舉",
          "庫羅團隊審核"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "在頻道影片上置頂置頂留言",
    "summary": "創作者可以在討論串頂部置頂重要留言，用於更正、來源連結或公告。",
    "steps": [
      {
        "title": "找到要置頂的留言",
        "description": "開啟頻道影片上的留言討論串，並點選留言旁的三點圖示。",
        "keywords": [
          "置頂留言",
          "置頂留言"
        ]
      },
      {
        "title": "選擇置頂",
        "description": "確認置頂。每支影片一次只能置頂一則留言。",
        "keywords": [
          "置頂留言",
          "確認"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "給創作者愛心並回覆觀眾",
    "summary": "使用附有頻道頭像的創作者愛心徽章，突顯優質觀眾留言。",
    "steps": [
      {
        "title": "點選觀眾留言下的愛心圖示",
        "description": "以頻道擁有者身分登入時，點選讚按鈕旁的愛心圖示。",
        "keywords": [
          "創作者愛心",
          "讚賞"
        ]
      },
      {
        "title": "自動通知觀眾",
        "description": "留言者會收到通知，顯示其留言獲得創作者愛心。",
        "keywords": [
          "愛心通知",
          "互動"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "在頻道社群分頁中建立文字、圖片與 GIF 貼文",
    "summary": "無需上傳完整影片，即可與訂閱者分享幕後更新、美術草稿或迷因。",
    "steps": [
      {
        "title": "在您的頻道上開啟社群分頁",
        "description": "開啟「您的頻道」，切換到「社群」分頁，並點選「建立貼文」。",
        "keywords": [
          "社群分頁",
          "GIF 貼文"
        ]
      },
      {
        "title": "附加圖片或 GIF 並發布",
        "description": "撰寫更新，附加最多 5 張圖片或動態 GIF，然後點選「發布」。",
        "keywords": [
          "社群圖片",
          "頻道更新"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "在社群分頁中進行文字與圖片投票",
    "summary": "透過即時投票，讓觀眾投票決定您接下來應評論哪部動畫作品。",
    "steps": [
      {
        "title": "在社群編輯器中選擇投票模式",
        "description": "在頻道社群分頁上，點選底部工具列中的投票圖示。",
        "keywords": [
          "社群投票",
          "投票"
        ]
      },
      {
        "title": "加入 2 至 5 個選項並發布",
        "description": "輸入問題與最多 5 個選項（含可選圖片），然後點選「發布」。",
        "keywords": [
          "圖片投票",
          "答案選項"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "在即時聊天中啟用慢速模式",
    "summary": "在數千名觀眾同時交談時，透過加入訊息之間的冷卻時間防止聊天洗版。",
    "steps": [
      {
        "title": "在直播控制室中開啟聊天設定",
        "description": "在直播或首播控制項中，點選即時聊天面板內的齒輪圖示。",
        "keywords": [
          "慢速模式",
          "即時聊天"
        ]
      },
      {
        "title": "選擇以秒為單位的冷卻間隔",
        "description": "開啟慢速模式，並選擇訊息之間 5 秒、15 秒、30 秒或 60 秒。",
        "keywords": [
          "訊息間隔",
          "即時審核"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "啟用僅限訂閱者的即時聊天",
    "summary": "將聊天限制為頻道訂閱者，保持即時對話專注且免受垃圾機器人干擾。",
    "steps": [
      {
        "title": "開啟即時聊天參與者設定",
        "description": "在直播期間點選即時聊天方塊頂部的三點選單。",
        "keywords": [
          "僅限訂閱者",
          "防機器人"
        ]
      },
      {
        "title": "開啟僅限訂閱者模式與最短時間",
        "description": "選擇「僅限訂閱者」，並設定最短訂閱年齡（例如 10 分鐘或 1 天）。",
        "keywords": [
          "訂閱要求",
          "受管理聊天"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "指派社群審核人員監督即時聊天",
    "summary": "授予信任的社群成員權限，移除違規訊息或將洗版者禁言。",
    "steps": [
      {
        "title": "將使用者代稱加入審核人員清單",
        "description": "前往「創作者工作室 > 設定 > 社群 > 審核人員」。",
        "keywords": [
          "聊天審核人員",
          "扳手圖示"
        ]
      },
      {
        "title": "選擇標準或管理審核人員",
        "description": "貼上其頻道網址或 @代稱。審核人員在即時聊天中姓名旁會顯示特殊的藍色徽章。",
        "keywords": [
          "審核人員徽章",
          "禁言"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "使用 [SPOILER] 標籤與劇集討論禮儀",
    "summary": "透過以劇透標籤標示劇情細節，保護尚未觀看最新劇集的觀眾。",
    "steps": [
      {
        "title": "以 [SPOILER] 標籤開始留言",
        "description": "在撰寫近期動畫或漫畫劇情細節前，在留言開頭輸入 [SPOILER]。",
        "keywords": [
          "劇透標籤",
          "社群禮儀"
        ]
      },
      {
        "title": "文字會自動模糊直到點選",
        "description": "您的留言會在點選顯示覆蓋層後呈現，讓觀眾不會意外被劇透。",
        "keywords": [
          "模糊覆蓋層",
          "點選顯示"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "在留言與彈幕中啟用個人防劇透保護",
    "summary": "在追看連載中動畫系列時，自動隱藏標示劇透的留言與封鎖關鍵字。",
    "steps": [
      {
        "title": "開啟隱私與社群設定",
        "description": "前往「設定 > 隱私與資料 > 防劇透篩選」。",
        "keywords": [
          "防劇透",
          "觀眾保護"
        ]
      },
      {
        "title": "開啟無劇透模式",
        "description": "開啟「隱藏劇透留言」，讓高風險留言保持收起，除非您選擇顯示。",
        "keywords": [
          "隱藏劇透",
          "收起留言"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "在留言中加入互動式時間戳記",
    "summary": "在留言中連結確切場景時間，讓讀者一鍵直接跳到該時刻。",
    "steps": [
      {
        "title": "在留言中輸入 MM:SS 時間格式",
        "description": "在留言文字中輸入 03:45 或 12:08 等時間戳記。",
        "keywords": [
          "留言時間戳記",
          "格式 03:45"
        ]
      },
      {
        "title": "發布以轉換為可點選藍色連結",
        "description": "庫羅影片會將時間戳記轉換為影片播放器的可點選藍色搜尋連結。",
        "keywords": [
          "藍色連結",
          "跳轉場景"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "在留言中設定粗體、斜體與刪除線文字格式",
    "summary": "使用簡單的文字格式語法，在動畫評論或對話引言中突顯重點。",
    "steps": [
      {
        "title": "用格式符號包覆文字",
        "description": "用星號 (*粗體*)、底線 (_斜體_) 或連字號 (-刪除線-) 包覆文字。",
        "keywords": [
          "文字格式",
          "粗體斜體"
        ]
      },
      {
        "title": "發布並確認呈現樣式",
        "description": "發布後，您的留言會顯示套用的格式。",
        "keywords": [
          "留言樣式",
          "評論"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "將使用者禁言並從頻道隱藏",
    "summary": "透過隱藏干擾型使用者，讓討論保持平和，其留言不再出現在您的影片上。",
    "steps": [
      {
        "title": "點選干擾留言上的三點選單",
        "description": "開啟傳送垃圾訊息或侮辱的用戶旁的選項。",
        "keywords": [
          "封鎖使用者",
          "隱藏使用者"
        ]
      },
      {
        "title": "選擇「從頻道隱藏使用者」",
        "description": "選擇「從頻道隱藏使用者」。其未來留言將對您影片上的其他觀眾保持隱藏。",
        "keywords": [
          "頻道隱藏",
          "社群安全"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "在即時聊天與留言中傳送塔科吉祥物表情貼紙",
    "summary": "使用官方動畫貼紙表達熱情，塔科是可愛的藍色吉祥物，共有 12 種表情。",
    "steps": [
      {
        "title": "點選訊息輸入方塊中的貼紙圖示",
        "description": "在留言或即時聊天列中，點選右側的貼紙圖示。",
        "keywords": [
          "塔科貼紙",
          "吉祥物表情"
        ]
      },
      {
        "title": "選擇塔科貼紙並傳送",
        "description": "選擇喜歡、興奮、讚或驚訝等表情，將其傳送到聊天中。",
        "keywords": [
          "塔科 Q 版",
          "即時聊天"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "使用 @代稱標註創作者或使用者",
    "summary": "在討論中標註朋友或創作者，讓他們收到直接回覆通知。",
    "steps": [
      {
        "title": "輸入 @ 後接代稱",
        "description": "撰寫留言或回覆時，輸入 @ 後接使用者名稱的開頭字母。",
        "keywords": [
          "提及",
          "@代稱"
        ]
      },
      {
        "title": "從自動完成中選擇帳號",
        "description": "點選彈出清單中符合的帳號，以正確連結提及通知。",
        "keywords": [
          "自動完成",
          "標註通知"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "自訂彈幕顏色與螢幕位置（頂部／底部）",
    "summary": "將彈幕訊息設計為置頂的頂部／底部字幕，用於翻譯註解或特殊反應。",
    "steps": [
      {
        "title": "點選彈幕輸入旁的調色盤圖示",
        "description": "在播放器下方的彈幕留言輸入時，點選色彩調色盤圖示。",
        "keywords": [
          "彈幕顏色",
          "文字位置"
        ]
      },
      {
        "title": "選擇顏色與顯示模式",
        "description": "選擇文字顏色（白色、青色、櫻花色、金色），並選擇捲動、固定頂部或固定底部模式。",
        "keywords": [
          "青色",
          "櫻花色",
          "顯示模式"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "在創作者工作室中審核待審核留言",
    "summary": "含有可疑連結或敏感詞彙的留言會被保留，直到您核准或移除。",
    "steps": [
      {
        "title": "在創作者工作室中開啟留言",
        "description": "前往「創作者工作室 > 社群 > 待審核」分頁。",
        "keywords": [
          "待審核",
          "審核佇列"
        ]
      },
      {
        "title": "核准、刪除或標示為垃圾訊息",
        "description": "點選勾選以發布留言，或點選垃圾桶圖示以永久移除。",
        "keywords": [
          "核准留言",
          "刪除垃圾訊息"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "在特定影片上啟用或停用留言",
    "summary": "創作者可以暫停個別影片的留言，或要求發布前核准。",
    "steps": [
      {
        "title": "在工作室中開啟影片詳細資訊",
        "description": "在「創作者工作室 > 內容」中選擇目標影片，並開啟「留言與評分」。",
        "keywords": [
          "停用留言",
          "嚴格審核"
        ]
      },
      {
        "title": "選擇留言可見度政策",
        "description": "選擇「允許全部」、「保留可能不當留言」、「保留全部」或「停用留言」。",
        "keywords": [
          "保留全部",
          "影片設定"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "依熱門或最新優先排序留言",
    "summary": "切換留言排序，以閱讀票數最高的討論，或依時間順序監控最新的即時反應。",
    "steps": [
      {
        "title": "點選留言標頭中的「排序依據」",
        "description": "在影片播放器下方，點選「留言」標題旁的排序圖示。",
        "keywords": [
          "排序留言",
          "熱門 vs 最新"
        ]
      },
      {
        "title": "選擇熱門留言或最新優先",
        "description": "選擇「最新優先」，以反向時間順序查看傳入留言。",
        "keywords": [
          "時間順序",
          "熱門討論"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "建立並分享 5–60 秒影片短片",
    "summary": "將有趣時刻或史詩動畫場景轉為可循環的 5–60 秒可分享短片。",
    "steps": [
      {
        "title": "點選播放器下方的剪刀（短片）按鈕",
        "description": "觀看影片時，捲動標題下方的操作列並點選「建立短片」。",
        "keywords": [
          "建立短片",
          "史詩時刻"
        ]
      },
      {
        "title": "選擇時間範圍、加入標題並分享",
        "description": "設定 5 至 60 秒的長度，為短片命名，然後點選「分享短片」。",
        "keywords": [
          "短片連結",
          "60 秒範圍"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "讚與不喜歡如何影響推薦",
    "summary": "讚與不喜歡訊號會調整您的首頁推薦，同時提供私人的創作者回饋。",
    "steps": [
      {
        "title": "點選讚以儲存到喜歡的影片",
        "description": "您按讚的影片會自動儲存到媒體庫中的「喜歡的影片」播放清單。",
        "keywords": [
          "喜歡的影片",
          "讚按鈕"
        ]
      },
      {
        "title": "不喜歡次數保持私人",
        "description": "不喜歡次數保持私人，供創作者在工作室中評估，且不公開顯示。",
        "keywords": [
          "私人回饋",
          "不喜歡"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "管理留言回覆與社群活動通知",
    "summary": "選擇是否接收回覆、提及或訂閱頻道社群投票的提醒。",
    "steps": [
      {
        "title": "開啟應用程式通知設定",
        "description": "點選鈴鐺圖示，然後點選通知頁面上的齒輪圖示。",
        "keywords": [
          "回覆提醒",
          "通知鈴鐺"
        ]
      },
      {
        "title": "切換通知類別",
        "description": "依需要切換「對我留言的回覆」、「提及」與「社群貼文」。",
        "keywords": [
          "提及",
          "社群貼文"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "為即時聊天審核加入自訂封鎖字詞",
    "summary": "使用全頻道封鎖清單，自動篩選外部連結、博弈垃圾訊息與髒話。",
    "steps": [
      {
        "title": "在社群設定中開啟封鎖字詞",
        "description": "前往「創作者工作室 > 設定 > 社群 > 自動篩選」。",
        "keywords": [
          "封鎖字詞",
          "自動篩選"
        ]
      },
      {
        "title": "以逗號分隔關鍵字並啟用封鎖連結",
        "description": "輸入以逗號分隔的封鎖詞彙，並啟用「封鎖新留言中的網址」。",
        "keywords": [
          "封鎖網址",
          "防垃圾訊息"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "若留言被誤刪，請要求審核",
    "summary": "若有禮貌的動畫留言因關鍵字誤判而被保留，您可以提交審核。",
    "steps": [
      {
        "title": "檢查留言移除通知",
        "description": "開啟關於被保留或移除留言的系統通知，並查看被標示的部分。",
        "keywords": [
          "留言審核",
          "人工智慧篩選"
        ]
      },
      {
        "title": "向社群支援提交文字申訴",
        "description": "使用說明中心「留言與彈幕」下的聯絡表單，並附上訊息片段。",
        "keywords": [
          "留言申訴",
          "說明中心"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "了解我的庫羅幣數位貨幣與匯率",
    "summary": "庫羅幣是庫羅影片的官方數位貨幣，固定匯率為 1 庫羅幣 = Rp 1,000（或 $0.10），用於創作者支援交易。",
    "steps": [
      {
        "title": "開啟我的庫羅幣錢包",
        "description": "開啟導覽抽屜或側邊欄，並選擇「我的庫羅幣」。",
        "keywords": [
          "我的庫羅幣",
          "匯率"
        ]
      },
      {
        "title": "監控可用餘額與每月紀錄",
        "description": "在錢包儀表板上查看「總庫羅幣」、「可提領餘額」與「審核中餘額」。",
        "keywords": [
          "總庫羅幣",
          "可提領餘額"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "如何從錢包頁面儲值庫羅幣組合包",
    "summary": "使用包含贈送幣的分級組合包儲值庫羅幣餘額，用於傳送禮物與訂閱 VIP 頻道。",
    "steps": [
      {
        "title": "在錢包中點選「購買金幣」",
        "description": "開啟「我的庫羅幣」頁面，並點選「購買金幣」按鈕。",
        "keywords": [
          "儲值",
          "購買金幣"
        ]
      },
      {
        "title": "選擇金幣組合包與付款方式",
        "description": "選擇所需的組合包，選擇 QRIS 或電子錢包付款方式並確認。",
        "keywords": [
          "金幣組合包",
          "贈送庫羅幣"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "使用動態 QRIS 碼儲值指南",
    "summary": "庫羅影片的動態 QRIS 系統會為每筆交易產生專屬行動條碼碼，與印尼銀行應用程式與電子錢包相容。",
    "steps": [
      {
        "title": "結帳時選擇 QRIS",
        "description": "在儲值付款彈窗中選擇 QRIS，以產生含確切應付金額的動態行動條碼碼。",
        "keywords": [
          "動態 QRIS",
          "掃描行動條碼碼"
        ]
      },
      {
        "title": "在到期前掃描或儲存行動條碼圖片",
        "description": "在顯示的付款倒數時間內，使用手機銀行或電子錢包應用程式掃描行動條碼碼。",
        "keywords": [
          "手機銀行",
          "付款期限"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "如何使用 GoPay 數位錢包儲值",
    "summary": "使用安卓手機上連結的 GoPay 帳號快速完成庫羅幣儲值。",
    "steps": [
      {
        "title": "從付款方式中選擇 GoPay",
        "description": "在庫羅幣結帳畫面上選擇 GoPay，並點選「繼續付款」。",
        "keywords": [
          "GoPay",
          "即時付款"
        ]
      },
      {
        "title": "使用您的 Gojek 個人識別碼授權",
        "description": "確認發票明細並輸入 GoPay 個人識別碼，直到交易狀態更新為「已完成」。",
        "keywords": [
          "GoPay 個人識別碼",
          "確認扣款"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "如何使用 DANA 數位錢包儲值",
    "summary": "使用 DANA 餘額或 DANA 中連結的銀行卡購買庫羅幣組合包，無隱藏費用。",
    "steps": [
      {
        "title": "選擇 DANA 付款方式",
        "description": "在「我的庫羅幣」付款選擇器中點選 DANA。",
        "keywords": [
          "DANA",
          "結帳"
        ]
      },
      {
        "title": "驗證電話號碼與 DANA 個人識別碼",
        "description": "依照安全轉址前往 DANA 結帳並確認個人識別碼，即可立即收到金幣。",
        "keywords": [
          "DANA 個人識別碼",
          "即時金幣"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "如何使用 OVO 數位錢包儲值",
    "summary": "透過 OVO 推播通知核准，使用 OVO 註冊的電話號碼支付庫羅幣組合包。",
    "steps": [
      {
        "title": "選擇 OVO 並輸入註冊電話號碼",
        "description": "在付款畫面上選擇 OVO，並輸入連結到 OVO 帳號的手機號碼。",
        "keywords": [
          "OVO",
          "推播通知"
        ]
      },
      {
        "title": "在 60 秒內於 OVO 應用程式中核准付款",
        "description": "在手機上開啟傳入的 OVO 推播提醒，並在 60 秒計時器到期前點選「付款」。",
        "keywords": [
          "確認 OVO",
          "60 秒"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "如何使用 ShopeePay 與 LinkAja 儲值",
    "summary": "直接從錢包使用 ShopeePay 或 LinkAja 餘額，無縫支援喜愛的動畫創作者。",
    "steps": [
      {
        "title": "選擇 ShopeePay 或 LinkAja 標誌",
        "description": "在庫羅幣儲值表單中點選 ShopeePay 或 LinkAja，並按下「立即付款」。",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "在連結的錢包應用程式中完成付款",
        "description": "輸入電子錢包安全個人識別碼，並返回庫羅影片查看更新後的餘額。",
        "keywords": [
          "安全個人識別碼",
          "餘額更新"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "在直播期間傳送動畫禮物與支援貼紙",
    "summary": "在直播期間使用動畫庫羅幣禮物，直接表達對主播與動畫創作者的感謝。",
    "steps": [
      {
        "title": "點選即時聊天中的禮物盒圖示",
        "description": "觀看直播或首播時，點選即時聊天輸入旁的禮物圖示。",
        "keywords": [
          "動畫禮物",
          "即時聊天"
        ]
      },
      {
        "title": "選擇禮物並確認傳送",
        "description": "選擇庫羅幣禮物級別並點選「傳送」。所有觀眾的螢幕上會播放特殊動畫。",
        "keywords": [
          "傳送禮物",
          "創作者支援"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "在影片與直播中傳送醒目超級彈幕訊息",
    "summary": "超級彈幕會將您的問題或呼喊以鮮豔的醒目背景置頂到聊天頂部。",
    "steps": [
      {
        "title": "在支援選單中選擇醒目訊息",
        "description": "點選即時聊天列中的庫羅幣圖示，並選擇「超級彈幕／醒目訊息」。",
        "keywords": [
          "超級彈幕",
          "醒目訊息"
        ]
      },
      {
        "title": "撰寫訊息、選擇顏色級別並傳送",
        "description": "較高的庫羅幣級別可讓醒目訊息在聊天頂部置頂更久。",
        "keywords": [
          "顏色級別",
          "置頂訊息"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "訂閱 VIP 頻道會員",
    "summary": "透過每月會員資格，解鎖僅限會員影片、姓名旁的忠誠徽章與獨家創作者貼紙包。",
    "steps": [
      {
        "title": "在頻道頁面上點選「加入」按鈕",
        "description": "造訪喜愛創作者的頻道，並點選訂閱按鈕旁的「加入」。",
        "keywords": [
          "VIP 會員",
          "加入按鈕"
        ]
      },
      {
        "title": "選擇 VIP 級別並使用庫羅幣確認",
        "description": "查看每個級別的福利，並使用庫羅幣餘額確認每月帳單。",
        "keywords": [
          "VIP 級別",
          "僅限會員影片"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "庫羅影片創作者營利資格要求",
    "summary": "了解啟用庫羅幣營利所需的訂閱者門檻、觀看時數目標與政策要求。",
    "steps": [
      {
        "title": "達到 1,000 位訂閱者與觀看時數門檻",
        "description": "達到至少 1,000 位訂閱者，以及 4,000 小時一般觀看時數，或 90 天內 300 萬次庫羅短片觀看。",
        "keywords": [
          "營利要求",
          "4,000 觀看時數"
        ]
      },
      {
        "title": "在工作室營利分頁中申請審核",
        "description": "啟用雙重驗證，保持零有效政策警告，並在工作室營利分頁中點選「立即申請」。",
        "keywords": [
          "營利審核",
          "創作者工作室"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "可提領餘額 vs. 審核中餘額說明",
    "summary": "了解新收到的禮物或版稅為何會暫時顯示為「審核中」，然後才轉為「可提領餘額」。",
    "steps": [
      {
        "title": "在「我的庫羅幣」中檢查餘額明細",
        "description": "檢查兩張主要餘額卡片：「可提領庫羅幣」與「審核中庫羅幣」。",
        "keywords": [
          "審核中",
          "安全清算"
        ]
      },
      {
        "title": "等待 72 小時安全清算期限",
        "description": "新創作者收益會經過 1–3 個工作天的反詐欺驗證，然後清算為可提領餘額。",
        "keywords": [
          "版稅驗證",
          "可提領"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "將庫羅幣餘額提領到本地銀行帳戶",
    "summary": "在 1 個工作天內將庫羅幣創作者收益直接兌現到銀行帳戶。",
    "prerequisites": "可提領餘額達到最低付款門檻，且 KYC 身分驗證已完成。",
    "steps": [
      {
        "title": "在「我的庫羅幣」中點選「提領」",
        "description": "開啟「我的庫羅幣」並點選「提領」按鈕。",
        "keywords": [
          "提領",
          "兌現"
        ]
      },
      {
        "title": "輸入金幣數量與目標銀行帳戶",
        "description": "選擇您的銀行（BCA、Mandiri、BRI、BNI 等），輸入以本人名義登記的帳戶並確認。",
        "keywords": [
          "銀行帳戶",
          "付款清算"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "將庫羅幣餘額提領到已驗證電子錢包",
    "summary": "除了銀行轉帳外，創作者也可將收益直接兌現到 GoPay、DANA 或 OVO。",
    "steps": [
      {
        "title": "在提領表單中選擇電子錢包",
        "description": "在「我的庫羅幣」提領畫面上，將付款方式切換為「電子錢包」。",
        "keywords": [
          "電子錢包付款",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "驗證帳戶持有人電話號碼",
        "description": "確認電子錢包帳戶已完全驗證／升級，以免付款限額遭到拒絕。",
        "keywords": [
          "已驗證錢包",
          "電話號碼"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "首次付款前的創作者身分驗證 (KYC)",
    "summary": "身分驗證可保護創作者收益免受未經授權提領，並符合金融法規。",
    "steps": [
      {
        "title": "在錢包設定中開啟 KYC 表單",
        "description": "前往「我的庫羅幣 > 創作者身分驗證」。",
        "keywords": [
          "創作者 KYC",
          "資金安全"
        ]
      },
      {
        "title": "上傳清晰的政府核發身分證件",
        "description": "在明亮光線下拍攝身分證或護照，並完成快速自拍檢查。審核會在 24 小時內完成。",
        "keywords": [
          "身分驗證",
          "自拍檢查"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "查看每月交易紀錄與官方發票",
    "summary": "依月份追蹤所有庫羅幣收支活動，並開啟附有訂單編號的數位發票。",
    "steps": [
      {
        "title": "在每月庫羅幣摘要下選擇月份",
        "description": "在「我的庫羅幣」頁面上點選月份選擇器或「查看所有月份」，檢查完整帳本。",
        "keywords": [
          "每月紀錄",
          "收入篩選"
        ]
      },
      {
        "title": "點選任一交易列以查看發票",
        "description": "點選任一交易列，開啟附有完整訂單編號與狀態的官方交易發票彈窗。",
        "keywords": [
          "官方發票",
          "訂單編號"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "解決待處理庫羅幣購買或遺失餘額問題",
    "summary": "若銀行或電子錢包已扣款但庫羅幣餘額尚未更新，請依照這些同步檢查操作。",
    "steps": [
      {
        "title": "等待 5 分鐘並重新整理錢包頁面",
        "description": "重新開啟「我的庫羅幣」，檢查交易紀錄中是否出現訂單編號。",
        "keywords": [
          "遺失餘額",
          "待處理訂單"
        ]
      },
      {
        "title": "聯絡支援並提供付款收據",
        "description": "若 15 分鐘後金幣仍未到帳，請透過說明中心提交訂單編號與付款截圖。",
        "keywords": [
          "付款收據",
          "帳單支援"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "退款政策與未經授權交易爭議",
    "summary": "了解哪些金幣購買符合退款資格，以及如何檢舉未經授權的帳戶扣款。",
    "steps": [
      {
        "title": "確認金幣仍未使用",
        "description": "只要金幣餘額未動用，可在購買後 48 小時內提出退款要求。",
        "keywords": [
          "庫羅幣退款",
          "48 小時"
        ]
      },
      {
        "title": "在說明中心提交退款工單",
        "description": "附上交易編號與原因，讓帳單團隊審核退款資格。",
        "keywords": [
          "交易編號",
          "帳單團隊"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "了解最低付款額、清算費用與提領稅額",
    "summary": "在開始付款前，查看最低提領金額與透明的清算或銀行費用明細。",
    "steps": [
      {
        "title": "在確認提領前檢查摘要",
        "description": "提領表單會在確認前清楚列出總金額、清算費用與淨付款額。",
        "keywords": [
          "最低付款額",
          "清算費用"
        ]
      },
      {
        "title": "達到 50 庫羅幣最低門檻",
        "description": "確認可提領餘額至少為 50 庫羅幣（Rp 50,000／$5.00），才能啟用付款確認。",
        "keywords": [
          "50 庫羅幣",
          "淨付款額"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "為「我的庫羅幣」啟用專屬交易安全個人識別碼",
    "summary": "在傳送高價值禮物、購買金幣或提領創作者付款前，加入 6 位數個人識別碼要求。",
    "steps": [
      {
        "title": "開啟錢包安全設定",
        "description": "點選「我的庫羅幣」中的齒輪圖示，並選擇「設定錢包個人識別碼」。",
        "keywords": [
          "錢包個人識別碼",
          "交易安全"
        ]
      },
      {
        "title": "設定獨特的 6 位數個人識別碼",
        "description": "選擇不明顯的 6 位數組合，避免使用生日，以保護餘額。",
        "keywords": [
          "6 位數個人識別碼",
          "餘額保護"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "了解廣告收益分潤與粉絲支援分潤",
    "summary": "庫羅影片為創作者提供具競爭力的收益分潤，涵蓋影片廣告、VIP 會員與庫羅幣禮物。",
    "steps": [
      {
        "title": "在工作室中查看收益分潤百分比",
        "description": "開啟「創作者工作室 > 營利」，檢查每個營利來源的確切淨收益分潤比例。",
        "keywords": [
          "收益分潤",
          "廣告版稅"
        ]
      },
      {
        "title": "監控每日收益預估",
        "description": "預估版稅每 24 小時更新一次，並在每個日曆月結束時乾淨結算。",
        "keywords": [
          "每月對帳",
          "淨收益"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "從社群商店購買並傳送獨家動畫貼紙包",
    "summary": "花費庫羅幣解鎖限量版動畫貼紙組合，可在庫羅影片的留言討論串與即時聊天中使用。",
    "steps": [
      {
        "title": "從貼紙選擇器開啟貼紙目錄",
        "description": "點選留言中的貼紙圖示，並按下購物車 (+) 按鈕以瀏覽進階包。",
        "keywords": [
          "獨家貼紙",
          "社群商店"
        ]
      },
      {
        "title": "使用庫羅幣兌換並下載包",
        "description": "選擇喜愛的貼紙包，確認庫羅幣購買，並永久開始使用。",
        "keywords": [
          "貼紙組合包",
          "兌換金幣"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "管理有效的 VIP 會員並取消自動續訂",
    "summary": "查看所有有效的頻道會員，並隨時關閉下個月的自動續訂，無需罰款。",
    "steps": [
      {
        "title": "在錢包中開啟 VIP 會員",
        "description": "前往「我的庫羅幣 > 有效會員」，或開啟個人檔案上的「會員」分頁。",
        "keywords": [
          "管理會員",
          "自動續訂"
        ]
      },
      {
        "title": "選擇「取消續訂」",
        "description": "點選頻道並選擇「停用自動續訂」。您的 VIP 福利在本計費週期結束前保持有效。",
        "keywords": [
          "取消 VIP",
          "計費週期"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "在 IDR 與 USD 之間切換錢包顯示貨幣",
    "summary": "預估的庫羅幣法定貨幣等值會自動配合應用程式語言與貨幣偏好調整。",
    "steps": [
      {
        "title": "在「我的庫羅幣」中檢查匯率資訊",
        "description": "點選「我的庫羅幣」標頭中的資訊 (i) 圖示，查看每枚金幣固定等值 Rp 1,000 與 $0.10。",
        "keywords": [
          "IDR USD 換算",
          "固定匯率"
        ]
      },
      {
        "title": "在設定中變更語言或貨幣偏好",
        "description": "在「設定 > 顯示與語言」中切換英文與印尼文，以更新主要顯示貨幣。",
        "keywords": [
          "貨幣格式",
          "地區設定"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "領取季節活動獎勵與庫羅幣贈送券",
    "summary": "兌換來自 KuroCon 社群活動或創作者贈品的官方促銷碼，以領取贈送庫羅幣。",
    "steps": [
      {
        "title": "在「我的庫羅幣」中開啟兌換碼",
        "description": "向下捲動「我的庫羅幣」並點選「兌換優惠券代碼」。",
        "keywords": [
          "優惠券代碼",
          "活動贈送"
        ]
      },
      {
        "title": "輸入官方促銷碼並領取",
        "description": "在季節活動期限結束前，準確輸入大寫促銷碼。",
        "keywords": [
          "KuroCon",
          "領取贈送"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "辨識免費庫羅幣產生器詐騙與釣魚連結",
    "summary": "絕不要在承諾免費庫羅幣的第三方網站上輸入密碼或一次性密碼碼，以保護帳號。",
    "steps": [
      {
        "title": "提防產生器網站與可疑私訊",
        "description": "庫羅團隊絕不會透過要求登入憑證或驗證存款的外部網站發送庫羅幣。",
        "keywords": [
          "防釣魚",
          "金幣詐騙"
        ]
      },
      {
        "title": "向安全部門檢舉詐騙帳號",
        "description": "立即檢舉推廣金幣產生器的垃圾留言；若開啟任何可疑連結，請變更密碼。",
        "keywords": [
          "釣魚檢舉",
          "錢包安全"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "如何建立新的動畫播放清單並加入影片",
    "summary": "將片頭主題曲、喜愛劇集或動畫教學整理為整齊的主題播放清單。",
    "steps": [
      {
        "title": "點選播放器或影片卡片上的「儲存」",
        "description": "選擇播放器下方的「儲存／加入播放清單」圖示，或影片卡片三點選單內的圖示。",
        "keywords": [
          "建立播放清單",
          "儲存影片"
        ]
      },
      {
        "title": "點選「+ 新增播放清單」並輸入標題",
        "description": "輸入播放清單名稱，選擇隱私等級（公開、不公開或私人），然後點選「建立」。",
        "keywords": [
          "新增播放清單",
          "播放清單隱私"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "重新排序播放清單影片並設定自訂封面縮圖",
    "summary": "依順序排列劇集，或將最佳影片影格設為播放清單封面縮圖。",
    "steps": [
      {
        "title": "在媒體庫中開啟播放清單詳細資訊",
        "description": "從側邊欄前往「播放清單」，並開啟要編輯的播放清單。",
        "keywords": [
          "影片順序",
          "播放清單詳細資訊"
        ]
      },
      {
        "title": "拖曳影片旁的控點以重新排序",
        "description": "按住並拖曳任一項目旁的雙線控點以重新排序，或從三點選單選擇「設為播放清單縮圖」。",
        "keywords": [
          "拖放",
          "播放清單縮圖"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "邀請朋友共同管理協作播放清單",
    "summary": "協作播放清單允許多位使用者將音樂影片或動畫推薦加入同一共享清單。",
    "steps": [
      {
        "title": "開啟編輯播放清單設定並啟用協作",
        "description": "點選播放清單上的鉛筆圖示，並開啟「協作者」。",
        "keywords": [
          "協作播放清單",
          "邀請朋友"
        ]
      },
      {
        "title": "分享協作者邀請連結",
        "description": "開啟「協作者可以加入影片」並複製邀請連結傳送給朋友。",
        "keywords": [
          "邀請連結",
          "協作者"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "使用「稍後觀看」儲存影片到佇列",
    "summary": "快速將首頁中有趣的影片加入「稍後觀看」，忙碌時不會遺失追蹤。",
    "steps": [
      {
        "title": "點選時鐘圖示或三點選單",
        "description": "開啟任一影片卡片上的三點選單，並選擇「儲存到稍後觀看」。",
        "keywords": [
          "稍後觀看",
          "儲存佇列"
        ]
      },
      {
        "title": "清除已觀看影片",
        "description": "開啟「稍後觀看」並選擇「移除已觀看影片」，保持佇列整齊。",
        "keywords": [
          "移除已觀看",
          "觀看佇列"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "自動從中斷處繼續播放",
    "summary": "庫羅影片會記住您上次的播放時間戳記，重新開啟影片時會從中斷處繼續播放。",
    "steps": [
      {
        "title": "檢查影片縮圖上的進度列",
        "description": "部分觀看的影片會在縮圖底部邊緣顯示青色進度列。",
        "keywords": [
          "繼續播放",
          "上次位置"
        ]
      },
      {
        "title": "點選影片以自動繼續",
        "description": "從首頁或紀錄重新開啟影片，即可立即從已儲存的時間戳記繼續。",
        "keywords": [
          "進度列",
          "繼續"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "管理喜歡的影片清單並依類別篩選",
    "summary": "在一個有組織的媒體庫頁面中，重溫每一支按讚的動畫音樂影片、原聲帶或評論。",
    "steps": [
      {
        "title": "在媒體庫中開啟喜歡的影片",
        "description": "點選側邊欄或導覽抽屜中的「喜歡的影片」。",
        "keywords": [
          "喜歡的影片",
          "媒體庫"
        ]
      },
      {
        "title": "依序播放全部或隨機播放",
        "description": "點選「全部播放」或「隨機播放」，連續播放喜愛內容。",
        "keywords": [
          "全部播放",
          "隨機播放"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "下載整個播放清單以供長途旅行離線使用",
    "summary": "在搭機或搭火車前，一鍵下載整個劇集播放清單，節省時間。",
    "steps": [
      {
        "title": "開啟要下載的播放清單",
        "description": "開啟包含可離線影片的任一播放清單詳細資訊頁面。",
        "keywords": [
          "下載播放清單",
          "旅行"
        ]
      },
      {
        "title": "點選播放清單標頭中的「下載」",
        "description": "點選播放清單頂部的向下箭頭圖示，並選擇偏好的解析度。",
        "keywords": [
          "離線解析度",
          "批次下載"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "將離線下載限制為僅無線網路",
    "summary": "將下載限制為無線網路網路，防止大型劇集下載耗盡行動數據。",
    "steps": [
      {
        "title": "開啟應用程式下載設定",
        "description": "前往「個人檔案 > 下載」，並點選右上角的齒輪圖示。",
        "keywords": [
          "僅無線網路",
          "下載設定"
        ]
      },
      {
        "title": "啟用「僅透過無線網路下載」",
        "description": "開啟「僅透過無線網路下載」，讓佇列在行動數據上自動暫停。",
        "keywords": [
          "自動暫停",
          "節省數據"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "使用依興趣量身打造的智慧下載",
    "summary": "智慧下載會在充電並連接無線網路時，自動儲存即將推出的劇集或精選推薦。",
    "steps": [
      {
        "title": "在下載中啟用智慧下載",
        "description": "開啟「下載 > 設定」，並開啟「智慧下載」。",
        "keywords": [
          "智慧下載",
          "自動"
        ]
      },
      {
        "title": "設定最大儲存上限",
        "description": "設定儲存上限（例如 2 GB 或 5 GB），讓裝置儲存空間不會意外填滿。",
        "keywords": [
          "儲存上限",
          "裝置儲存空間"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "30 天後更新離線影片授權",
    "summary": "離線儲存的影片每 30 天需要一次短暫的網路檢查，以驗證授權有效性。",
    "steps": [
      {
        "title": "連接至有效的網路連線",
        "description": "將手機連接無線網路或行動數據幾秒鐘，並啟動庫羅影片。",
        "keywords": [
          "離線授權",
          "30 天"
        ]
      },
      {
        "title": "開啟下載以自動更新",
        "description": "您的下載清單會自動重新整理離線播放憑證，再延長 30 天。",
        "keywords": [
          "更新憑證",
          "下載"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "刪除特定已下載影片或釋放離線儲存空間",
    "summary": "刪除已看完的已下載影片，釋放安卓儲存空間。",
    "steps": [
      {
        "title": "開啟下載頁面",
        "description": "前往「個人檔案 > 下載」，查看每支已儲存影片的檔案大小。",
        "keywords": [
          "刪除下載",
          "釋放儲存空間"
        ]
      },
      {
        "title": "點選三點選單並選擇「從下載中移除」",
        "description": "您也可以點選下載設定中的「刪除所有下載」，一次清除所有已儲存檔案。",
        "keywords": [
          "檔案大小",
          "全部刪除"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "為離線下載選擇標準 vs. 高畫質畫質",
    "summary": "在離線儲存影片前，平衡下載檔案大小與可用裝置儲存空間。",
    "steps": [
      {
        "title": "開啟下載畫質設定",
        "description": "前往「下載 > 設定 > 下載畫質」。",
        "keywords": [
          "下載畫質",
          "480p vs 720p"
        ]
      },
      {
        "title": "選擇「每次詢問」或設定預設畫質",
        "description": "選擇 480p 以獲得精簡檔案（每集約 120 MB），或選擇 720p／1080p 以獲得清晰高畫質播放。",
        "keywords": [
          "精簡大小",
          "每次詢問"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "管理訂閱頻道與發布鈴鐺通知",
    "summary": "管理追蹤的動畫頻道，並選擇哪些頻道在新上傳時傳送即時鈴鐺提醒。",
    "steps": [
      {
        "title": "開啟訂閱並點選「全部」",
        "description": "開啟「訂閱」，並點選頻道列右上角的「全部」或「管理」。",
        "keywords": [
          "訂閱",
          "鈴鐺通知"
        ]
      },
      {
        "title": "在鈴鐺圖示上選擇「全部」、「個人化」或「無」",
        "description": "點選每個頻道旁的鈴鐺圖示，自訂即時上傳通知。",
        "keywords": [
          "所有通知",
          "管理頻道"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "依長影片、短片或直播篩選訂閱動態",
    "summary": "使用訂閱上的篩選方塊，專注於完整劇集，而不混入短片。",
    "steps": [
      {
        "title": "開啟訂閱頁面",
        "description": "在主導覽中點選「訂閱」。",
        "keywords": [
          "訂閱篩選",
          "長影片"
        ]
      },
      {
        "title": "點選影片動態上方的篩選方塊",
        "description": "選擇「今天」、「繼續觀看」、「未觀看」、「直播」或「貼文」。",
        "keywords": [
          "未觀看",
          "篩選方塊"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "從觀看紀錄中移除單一影片而不清除全部",
    "summary": "移除意外點選的影片，讓它們不會影響首頁動畫推薦。",
    "steps": [
      {
        "title": "開啟觀看紀錄",
        "description": "開啟「個人檔案」或側邊欄並選擇「紀錄」。",
        "keywords": [
          "移除紀錄",
          "單一項目"
        ]
      },
      {
        "title": "點選三點選單並選擇「從觀看紀錄中移除」",
        "description": "該影片會立即從紀錄中移除，並從未來推薦中排除。",
        "keywords": [
          "乾淨推薦",
          "三點選單"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "啟用觀看休息提醒",
    "summary": "在深夜動畫馬拉松期間，以自動休息提示保護眼睛，間隔由您選擇。",
    "steps": [
      {
        "title": "在個人檔案中開啟已觀看時間設定",
        "description": "前往「設定 > 顯示與應用程式 > 提醒我休息一下」。",
        "keywords": [
          "觀看休息",
          "眼睛健康"
        ]
      },
      {
        "title": "設定休息提醒頻率",
        "description": "選擇每 30、60 或 90 分鐘。播放會輕輕暫停以顯示休息提醒。",
        "keywords": [
          "休息間隔",
          "健康馬拉松"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "排定就寢提醒",
    "summary": "設定就寢開始與結束時間，讓庫羅影片提醒您結束深夜觀看。",
    "steps": [
      {
        "title": "開啟就寢提醒設定",
        "description": "前往「設定 > 顯示與應用程式 > 提醒我該就寢了」。",
        "keywords": [
          "就寢提醒",
          "睡眠排程"
        ]
      },
      {
        "title": "設定開始時間並等到影片結束",
        "description": "輸入睡眠時間，並啟用「等到影片結束再顯示提醒」。",
        "keywords": [
          "等到結束",
          "就寢時段"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "一次將單一影片加入多個播放清單",
    "summary": "從單一對話方塊同時將一支影片指派給「喜愛音樂」與「動畫參考」。",
    "steps": [
      {
        "title": "開啟「儲存到播放清單」對話方塊",
        "description": "點選播放器下方或影片卡片選單中的「儲存」。",
        "keywords": [
          "多播放清單",
          "核取方塊"
        ]
      },
      {
        "title": "勾選所有目標播放清單",
        "description": "選擇想要的每個播放清單旁的核取方塊，然後關閉彈窗。",
        "keywords": [
          "選擇播放清單",
          "快速儲存"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "在長篇觀看紀錄中搜尋特定影片",
    "summary": "無需手動捲動數百筆記錄，即可找到數週前觀看的影片。",
    "steps": [
      {
        "title": "開啟紀錄並點選搜尋紀錄列",
        "description": "前往「紀錄」，並點選頂部的「搜尋觀看紀錄」。",
        "keywords": [
          "搜尋紀錄",
          "日期篩選"
        ]
      },
      {
        "title": "輸入動畫標題或創作者關鍵字",
        "description": "清單會動態篩選，顯示符合的過去影片。",
        "keywords": [
          "紀錄關鍵字",
          "尋找影片"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "將公開播放清單分享到社群與社群媒體",
    "summary": "透過單一乾淨的播放清單連結，與朋友分享精選的最佳動畫片頭主題曲清單。",
    "steps": [
      {
        "title": "將播放清單隱私設為公開或不公開",
        "description": "開啟播放清單並確認未設為「私人」，讓其他人可以查看。",
        "keywords": [
          "分享播放清單",
          "公開"
        ]
      },
      {
        "title": "點選播放清單標頭中的「分享」",
        "description": "點選分享圖示，複製連結或直接傳送到通訊應用程式。",
        "keywords": [
          "複製連結",
          "動畫精選"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "將另一位創作者的播放清單儲存到媒體庫",
    "summary": "追蹤其他頻道的精選播放清單，讓新劇集自動出現在媒體庫中。",
    "steps": [
      {
        "title": "在創作者頻道上開啟播放清單",
        "description": "在任一頻道頁面上選擇「播放清單」分頁，並開啟想要的播放清單。",
        "keywords": [
          "儲存外部播放清單",
          "媒體庫"
        ]
      },
      {
        "title": "點選「加入 (+) 儲存到媒體庫」",
        "description": "點選「儲存播放清單」，讓它在媒體庫選單中保持可存取。",
        "keywords": [
          "媒體庫",
          "自動更新"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "修正卡在 0% 或已暫停的離線下載",
    "summary": "若下載佇列在連線正常時仍停滯，請重新整理佇列並檢查裝置儲存空間與無線網路設定。",
    "steps": [
      {
        "title": "檢查僅無線網路設定與可用儲存空間",
        "description": "確認「僅無線網路」未封鎖行動下載，並確認至少有 500 MB 可用空間。",
        "keywords": [
          "停滯佇列",
          "下載 0%"
        ]
      },
      {
        "title": "暫停並繼續下載佇列",
        "description": "在「下載」中點選停滯項目，選擇「暫停」再選擇「繼續」，或移除並重新下載。",
        "keywords": [
          "暫停並繼續",
          "重新下載"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "使用已觀看時間卡片追蹤觀看活動",
    "summary": "直接從個人檔案選單查看每日與每週總觀看時長指標。",
    "steps": [
      {
        "title": "在個人檔案分頁中開啟已觀看時間",
        "description": "開啟「個人檔案」分頁並選擇「已觀看時間」。",
        "keywords": [
          "已觀看時間",
          "每日統計"
        ]
      },
      {
        "title": "查看過去 7 天圖表",
        "description": "檢查每日平均觀看分鐘數，並在同一畫面調整休息提醒。",
        "keywords": [
          "每週圖表",
          "時間控制"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "在完全離線時快速存取本地下載",
    "summary": "即使裝置完全沒有網路連線，也可使用快速捷徑前往下載頁面。",
    "steps": [
      {
        "title": "在離線時開啟庫羅影片",
        "description": "中斷連線時，應用程式會顯示離線橫幅，並提供前往下載的直接捷徑按鈕。",
        "keywords": [
          "飛航模式",
          "離線捷徑"
        ]
      },
      {
        "title": "點選「開啟下載」",
        "description": "選擇任一已儲存影片，即可以高畫質畫質與本地字幕立即播放。",
        "keywords": [
          "離線播放",
          "本地字幕"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "如何啟用兩步驟驗證 (雙重驗證) 與一次性密碼",
    "summary": "兩步驟驗證會在從新裝置登入時要求一次性密碼碼，保護庫羅影片帳號免受未經授權存取。",
    "prerequisites": "驗證器應用程式（谷歌 Authenticator／Microsoft Authenticator）或有效的手機號碼。",
    "notes": "請將緊急備用碼妥善保存在安全的地方，以防遺失裝置存取權。",
    "steps": [
      {
        "title": "開啟隱私與安全選單",
        "description": "前往「設定 > 帳號安全 > 兩步驟驗證」。",
        "keywords": [
          "設定",
          "帳號安全",
          "兩步驟驗證"
        ]
      },
      {
        "title": "連結驗證器應用程式",
        "description": "掃描密鑰行動條碼碼，或在驗證器應用程式中輸入設定金鑰。",
        "keywords": [
          "密鑰行動條碼碼",
          "谷歌 Authenticator"
        ]
      },
      {
        "title": "驗證第一組 6 位數代碼",
        "description": "輸入驗證器應用程式中顯示的 6 位數代碼，以確認帳號保護已啟用。",
        "keywords": [
          "6 位數一次性密碼",
          "確認啟用"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "管理觀看紀錄、搜尋紀錄與播放清單隱私",
    "summary": "庫羅影片讓您完全掌控瀏覽紀錄資料，保持個人動畫觀看活動私密。",
    "notes": "清除觀看紀錄會重設首頁動態上的個人化影片推薦。",
    "steps": [
      {
        "title": "開啟紀錄設定",
        "description": "從個人檔案開啟觀看紀錄，然後點選右上角的「選項」按鈕。",
        "keywords": [
          "觀看紀錄",
          "選項"
        ]
      },
      {
        "title": "暫停或清除紀錄",
        "description": "選擇「暫停觀看紀錄」以在不記錄項目的情況下觀看，或選擇「清除所有紀錄」以清除觀看記錄。",
        "keywords": [
          "暫停紀錄",
          "清除所有紀錄"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "管理安卓裝置權限（相機、麥克風與儲存空間）",
    "summary": "庫羅影片遵循最小權限原則，僅要求特定使用者功能嚴格所需的權限。",
    "notes": "您可以隨時撤銷可選權限，而不影響庫羅影片中的核心動畫影片播放。",
    "steps": [
      {
        "title": "開啟應用程式權限設定",
        "description": "前往庫羅影片內的「設定 > 應用程式權限」，或開啟安卓系統設定 > 應用程式 > 庫羅影片 > 權限。",
        "keywords": [
          "應用程式權限",
          "系統設定"
        ]
      },
      {
        "title": "管理相機與麥克風存取權",
        "description": "相機與麥克風權限僅在創作者工作室中錄製上傳、拍攝個人頭像或使用語音搜尋時需要。",
        "keywords": [
          "相機權限",
          "麥克風權限",
          "創作者工作室"
        ]
      },
      {
        "title": "管理媒體與儲存空間存取權",
        "description": "儲存空間存取僅用於儲存離線下載與匯出使用者要求的擷取內容。",
        "keywords": [
          "儲存空間權限",
          "離線下載"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "監控並結束其他裝置上的有效登入工作階段",
    "summary": "檢查目前登入帳號的每支手機、平板或瀏覽器，並立即撤銷不熟悉的裝置。",
    "steps": [
      {
        "title": "在設定中開啟有效工作階段清單",
        "description": "前往「設定 > 帳號與安全」，捲動到「裝置與有效工作階段」面板。",
        "keywords": [
          "有效工作階段",
          "不熟悉裝置"
        ]
      },
      {
        "title": "點選「登出」任一未辨識裝置",
        "description": "點選可疑裝置旁的「登出／移除」圖示，然後立即更新帳號密碼。",
        "keywords": [
          "結束工作階段",
          "變更密碼"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "遺失手機時使用雙重驗證備用碼",
    "summary": "即使驗證器裝置遺失或損壞，也可透過輸入單次使用的 8 位數備用復原碼登入帳號。",
    "steps": [
      {
        "title": "在一次性密碼畫面上選擇「嘗試其他方式」",
        "description": "系統提示輸入 6 位數雙重驗證代碼時，點選「使用緊急備用碼」連結。",
        "keywords": [
          "備用碼",
          "遺失一次性密碼"
        ]
      },
      {
        "title": "輸入一組已儲存的備用碼",
        "description": "輸入未使用的備用碼，然後立即在安全設定中產生一組新的備用碼。",
        "keywords": [
          "緊急代碼",
          "產生新代碼"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "觀看時開啟無痕模式",
    "summary": "瀏覽並觀看影片，不會在觀看紀錄、搜尋紀錄或推薦設定檔中留下痕跡。",
    "steps": [
      {
        "title": "開啟帳號選單或個人檔案分頁",
        "description": "點選個人頭像並選擇「開啟無痕模式」。",
        "keywords": [
          "無痕模式",
          "私人瀏覽"
        ]
      },
      {
        "title": "完成後關閉無痕模式",
        "description": "啟用時，無痕帽子圖示會保持顯示在頂部列中。隨時點選它即可結束私人工作階段。",
        "keywords": [
          "無紀錄痕跡",
          "私人工作階段"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "設定訂閱、喜歡影片與已儲存播放清單的隱私",
    "summary": "隱藏訂閱頻道與喜愛播放清單，讓只有您可以查看。",
    "steps": [
      {
        "title": "在設定中開啟隱私與資料",
        "description": "前往「設定 > 隱私與資料」，找到公開可見度切換。",
        "keywords": [
          "訂閱隱私",
          "私人播放清單"
        ]
      },
      {
        "title": "啟用「保持清單私人」切換",
        "description": "開啟「保持所有訂閱私人」、「保持喜歡影片私人」與「保持已儲存播放清單私人」。",
        "keywords": [
          "隱私切換",
          "隱藏清單"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "為家庭觀看啟用限制模式",
    "summary": "與孩子或家人共用裝置時，篩選掉成熟主題、強烈暴力與敏感留言。",
    "steps": [
      {
        "title": "前往「設定 > 隱私與資料」",
        "description": "開啟設定並尋找「限制模式」選項。",
        "keywords": [
          "限制模式",
          "家庭安全"
        ]
      },
      {
        "title": "開啟限制模式並使用個人識別碼鎖定",
        "description": "開啟限制模式切換。您也可以在裝置上鎖定此設定，使其無法隨意停用。",
        "keywords": [
          "內容篩選",
          "個人識別碼鎖定"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "僅為語音搜尋管理麥克風權限",
    "summary": "庫羅影片僅在您按下語音搜尋麥克風按鈕時啟用麥克風，絕不會在背景錄音。",
    "steps": [
      {
        "title": "收到提示時授予麥克風權限",
        "description": "第一次點選搜尋列中的麥克風圖示時，請在安卓權限提示中選擇「使用應用程式時」。",
        "keywords": [
          "麥克風權限",
          "語音搜尋"
        ]
      },
      {
        "title": "隨時查看或撤銷權限",
        "description": "若先前已拒絕，請在提示中點選「開啟應用程式設定」，或透過「設定 > 隱私」前往。",
        "keywords": [
          "撤銷權限",
          "安卓權限"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "使用安卓照片選擇器而不取得廣泛儲存權限",
    "summary": "選擇個人頭像或截圖附件時，庫羅影片使用安卓內建照片選擇器，應用程式僅存取您選擇的圖片。",
    "steps": [
      {
        "title": "在個人檔案或說明中心點選圖片上傳",
        "description": "編輯時點選個人頭像，或在支援工單中點選截圖上傳方塊。",
        "keywords": [
          "照片選擇器",
          "媒體隱私"
        ]
      },
      {
        "title": "從安卓系統選擇器中選擇圖片",
        "description": "只有所選照片會與應用程式分享，無需授予存取整個圖庫的權限。",
        "keywords": [
          "最小權限",
          "圖庫安全"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "處理來自未知位置或裝置的登入提醒",
    "summary": "若收到關於不認識裝置登入的安全提醒，請立即採取緊急步驟。",
    "steps": [
      {
        "title": "在安全提醒電子郵件中點選「不是我」",
        "description": "開啟庫羅團隊安全提醒電子郵件並點選「保護我的帳號」。",
        "keywords": [
          "可疑登入",
          "保護帳號"
        ]
      },
      {
        "title": "撤銷所有工作階段、變更密碼並驗證雙重驗證",
        "description": "設定新密碼，在設定中結束所有有效裝置工作階段，並檢查驗證器設定。",
        "keywords": [
          "撤銷工作階段",
          "驗證雙重驗證"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "檢舉頻道冒充或創作者身分盜用",
    "summary": "檢舉假帳號冒用您的頻道名稱、頭像與上傳內容以誤導觀眾。",
    "steps": [
      {
        "title": "開啟冒充者頻道並點選三點選單",
        "description": "前往冒充者的頻道個人檔案並選擇「檢舉使用者」。",
        "keywords": [
          "冒充",
          "假帳號"
        ]
      },
      {
        "title": "選擇冒充並附上原始頻道網址",
        "description": "附上官方頻道網址，讓審核人員驗證所有權並對假帳號採取行動。",
        "keywords": [
          "驗證所有權",
          "冒充檢舉"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "要求移除違反隱私或人肉搜尋的影片",
    "summary": "若某人的影片未經同意揭露您的敏感個人資料（住址、電話號碼或臉部），請提交隱私移除要求。",
    "steps": [
      {
        "title": "記錄影片網址與違規時間戳記",
        "description": "複製影片連結與私人資訊出現的確切時間戳記範圍。",
        "keywords": [
          "反人肉搜尋",
          "隱私違規"
        ]
      },
      {
        "title": "透過說明中心提交隱私投訴",
        "description": "在「聯絡我們」表單中選擇「安全與隱私」，並指定必須模糊或移除的片段。",
        "keywords": [
          "移除個人資訊",
          "隱私投訴"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "驗證來自庫羅團隊安全的真實官方電子郵件",
    "summary": "在點選任何連結前，確認密碼重設訊息或帳號通知確實來自庫羅影片官方網域。",
    "steps": [
      {
        "title": "檢查完整寄件者地址與 SPF／DKIM 驗證",
        "description": "官方庫羅影片電子郵件一律來自已驗證網域，絕不會要求提供密碼。",
        "keywords": [
          "電子郵件真實性",
          "官方網域"
        ]
      },
      {
        "title": "不確定時請檢查應用程式內安全中心",
        "description": "避免點選可疑連結；直接在應用程式內開啟設定以驗證帳號狀態。",
        "keywords": [
          "防釣魚",
          "帳號狀態"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "管理可選的地區位置偏好",
    "summary": "位置權限嚴格為可選，僅在您啟用地區趨勢探索與本地化付款方式時使用。",
    "steps": [
      {
        "title": "在權限設定中查看位置要求",
        "description": "前往「設定 > 隱私與資料 > 應用程式權限」，檢查位置狀態。",
        "keywords": [
          "位置權限",
          "地區趨勢"
        ]
      },
      {
        "title": "手動選擇內容地區而不使用定位系統",
        "description": "您可以隨時在設定中手動選擇內容地區，無需授予裝置定位系統存取權。",
        "keywords": [
          "手動地區",
          "無需定位系統"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "管理本地裝置儲存空間（LocalStorage 與索引資料庫）",
    "summary": "了解裝置上本地儲存的資料，以及如何隨時清除以獲得完整隱私。",
    "steps": [
      {
        "title": "了解本地儲存的資料",
        "description": "本地儲存空間保存佈景主題偏好、播放繼續時間戳記與個人檔案快取，讓應用程式離線快速開啟。",
        "keywords": [
          "索引資料庫",
          "本地資料"
        ]
      },
      {
        "title": "在設定中清除本地瀏覽資料",
        "description": "開啟「設定 > 儲存空間與資料」，並選擇「清除本地資料」以重設網頁檢視／瀏覽器工作階段儲存空間。",
        "keywords": [
          "清除資料",
          "網頁檢視"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "使用家長控制保護孩子",
    "summary": "結合限制模式、紀錄暫停與個人識別碼鎖定，讓適合兒童的動畫觀看更安全。",
    "steps": [
      {
        "title": "啟用限制模式與裝置鎖定",
        "description": "前往「設定 > 隱私與資料」，啟用限制模式，並使用裝置驗證鎖定。",
        "keywords": [
          "家長控制",
          "兒童友善"
        ]
      },
      {
        "title": "停用自動播放並設定每日螢幕時間限制",
        "description": "關閉自動播放，並每 30 分鐘設定一次休息提醒，以管理每日螢幕時間。",
        "keywords": [
          "螢幕時間",
          "每日上限"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "停用依觀看紀錄的個人化廣告",
    "summary": "設定隱私設定，讓促銷推薦絕不依賴個人搜尋或觀看紀錄。",
    "steps": [
      {
        "title": "開啟「設定 > 隱私與資料」",
        "description": "在隱私與資料頁面上捲動到「個人化與分析」區段。",
        "keywords": [
          "廣告個人化",
          "資料隱私"
        ]
      },
      {
        "title": "關閉促銷個人化",
        "description": "將切換關閉，僅接收無興趣追蹤的一般促銷。",
        "keywords": [
          "停用追蹤",
          "隱私"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "評估創作者影片說明中外部連結的安全性",
    "summary": "每當您點選說明或留言中可能有風險的外部連結時，庫羅影片會顯示插頁警告畫面。",
    "steps": [
      {
        "title": "在連結確認畫面上檢查目標網域",
        "description": "點選外部網址時，請檢查庫羅影片重新導向提示中顯示的完整目標網域。",
        "keywords": [
          "外部連結",
          "警告對話方塊"
        ]
      },
      {
        "title": "若網域看起來不熟悉或模仿官方網站，請取消",
        "description": "若目標使用相似拼字或可疑網域尾碼，請點選「返回庫羅影片」。",
        "keywords": [
          "防止惡意軟體",
          "偽造網址"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "查看過去 30 天的帳號安全活動記錄",
    "summary": "稽核過去一個月的密碼變更、電子郵件連結更新與敏感登入事件。",
    "steps": [
      {
        "title": "前往「設定 > 帳號與安全」",
        "description": "在「帳號與安全」分頁下開啟「近期安全活動」。",
        "keywords": [
          "安全記錄",
          "帳號稽核"
        ]
      },
      {
        "title": "檢查時間戳記、裝置類型與操作",
        "description": "確認每一筆記錄的安全事件都符合自己的操作。",
        "keywords": [
          "安全事件",
          "登入紀錄"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "提交官方版權移除通知（DMCA 下架）",
    "summary": "若原創影片作品未經授權被完整重新上傳，權利持有人可提交正式下架通知。",
    "steps": [
      {
        "title": "準備原始所有權證明",
        "description": "記錄原始影片網址、侵權重新上傳網址與支援版權文件。",
        "keywords": [
          "DMCA 下架",
          "版權"
        ]
      },
      {
        "title": "提交版權侵權表單",
        "description": "使用影片上的「檢舉 > 侵犯我的權利 > 版權問題」，讓法律團隊審核。",
        "keywords": [
          "法律團隊",
          "重新上傳"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "保護創作者帳號免遭劫持",
    "summary": "遵循此進階安全檢查清單，保護擁有大量訂閱者與有效庫羅幣餘額的頻道。",
    "steps": [
      {
        "title": "要求使用應用程式型雙重驗證而非簡訊",
        "description": "驗證器應用程式比簡訊一次性密碼更能抵抗 SIM 卡交換攻擊。",
        "keywords": [
          "防劫持",
          "驗證器應用程式"
        ]
      },
      {
        "title": "為工作室管理使用獨立專屬電子郵件",
        "description": "絕不要將主要登入電子郵件列為頻道頁面上的公開商務洽詢電子郵件。",
        "keywords": [
          "商務電子郵件",
          "創作者安全"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "自動與手動清除搜尋紀錄",
    "summary": "移除您在庫羅影片搜尋列中輸入的過去關鍵字建議。",
    "steps": [
      {
        "title": "點選搜尋列以查看近期查詢",
        "description": "點選螢幕頂部的搜尋方塊，並長按任一近期關鍵字以個別移除。",
        "keywords": [
          "搜尋紀錄",
          "移除關鍵字"
        ]
      },
      {
        "title": "在設定中清除所有搜尋紀錄",
        "description": "前往「設定 > 隱私與資料」，並點選「清除搜尋紀錄」，立即清除整個記錄。",
        "keywords": [
          "清除搜尋",
          "搜尋記錄"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "了解庫羅影片中的資料加密與連線安全",
    "summary": "所有驗證流量、庫羅幣交易與支援訊息均使用現代 TLS 通訊協定加密。",
    "steps": [
      {
        "title": "加密登入與付款工作階段",
        "description": "密碼憑證絕不會以純文字儲存，所有權杖交換均透過加密通道進行。",
        "keywords": [
          "TLS 加密",
          "密碼雜湊"
        ]
      },
      {
        "title": "保持應用程式版本最新",
        "description": "保持庫羅影片更新，以接收最新的安全憑證更新與系統修補程式。",
        "keywords": [
          "安全修補程式",
          "最新版本"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "管理安卓應用程式通知與系統提醒頻道",
    "summary": "設定安卓 13+ 上的 POST_NOTIFICATIONS，讓您僅接收對您重要的通知頻道。",
    "steps": [
      {
        "title": "開啟庫羅影片的安卓通知設定",
        "description": "開啟「裝置設定 > 應用程式 > 庫羅影片 > 通知」。",
        "keywords": [
          "安卓通知",
          "通知頻道"
        ]
      },
      {
        "title": "關閉不需要的頻道",
        "description": "獨立切換訂閱上傳、留言回覆或安全提醒等頻道。",
        "keywords": [
          "通知類別",
          "安卓 13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "檢舉技術安全弱點（負責任揭露）",
    "summary": "發現隱私漏洞或安全錯誤的安全研究人員或使用者，可以負責任地向庫羅團隊檢舉。",
    "steps": [
      {
        "title": "安全記錄重現步驟",
        "description": "記錄技術發現，不要存取或更改其他使用者的資料，也不要執行激烈的負載測試。",
        "keywords": [
          "錯誤賞金",
          "安全弱點"
        ]
      },
      {
        "title": "在「安全與隱私」下提交報告",
        "description": "透過「說明中心 > 聯絡我們」傳送完整詳細資訊，讓安全團隊迅速調查。",
        "keywords": [
          "安全團隊",
          "負責任揭露"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "用特定關鍵字尋找動畫標題、原聲帶與創作者的技巧",
    "summary": "使用庫羅影片的智慧搜尋列，依歌曲標題、角色名稱、聲優或創作者頻道尋找影片。",
    "steps": [
      {
        "title": "點按頂部標頭中的放大鏡",
        "description": "在庫羅影片搜尋列中輸入動畫標題或創作者名稱，並從即時建議中選擇。",
        "keywords": [
          "搜尋庫羅影片",
          "關鍵字"
        ]
      },
      {
        "title": "使用引號進行完全符合比對",
        "description": "用雙引號包住片語（例如 \"Opening 60幀／秒\"），即可尋找完全相同的詞序。",
        "keywords": [
          "完全符合",
          "搜尋運算子"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "使用英文與印尼文語音搜尋",
    "summary": "透過內建安卓語音辨識說出標題，免持尋找喜愛的動畫影片。",
    "prerequisites": "已授予麥克風權限，且已啟用谷歌語音辨識。",
    "steps": [
      {
        "title": "點按搜尋列旁的麥克風圖示",
        "description": "點按麥克風圖示以啟動塔科的聆聽指示器。",
        "keywords": [
          "語音搜尋",
          "麥克風圖示"
        ]
      },
      {
        "title": "清楚說出你的關鍵字",
        "description": "大聲說出動畫標題或創作者名稱。即時轉錄會自動填入搜尋結果。",
        "keywords": [
          "語音轉錄",
          "即時"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "依類別、時長與 60幀／秒畫質篩選搜尋結果",
    "summary": "將搜尋結果縮小為完整長度影片、短影音短片，或經驗證的 60幀／秒與 4K 上傳內容。",
    "steps": [
      {
        "title": "在搜尋結果上開啟篩選面板",
        "description": "執行搜尋後，點按搜尋列下方的「篩選」。",
        "keywords": [
          "搜尋篩選",
          "60幀／秒"
        ]
      },
      {
        "title": "套用組合條件",
        "description": "選擇上傳日期（本週／本月）、類型（影片／頻道／播放清單），以及高畫質／60幀／秒徽章。",
        "keywords": [
          "上傳日期",
          "篩選條件"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "直接用 @handle 搜尋尋找頻道",
    "summary": "輸入 @ 加上創作者 handle，即可在頂部看到其官方頻道卡片。",
    "steps": [
      {
        "title": "以 @ 開始搜尋",
        "description": "在搜尋列中輸入例如 @kuroteam 或 @creator_name。",
        "keywords": [
          "@handle 搜尋",
          "官方頻道"
        ]
      },
      {
        "title": "點按頂部的頻道卡片",
        "description": "符合的頻道卡片會最先出現，並顯示訂閱人數與「訂閱」按鈕。",
        "keywords": [
          "頻道卡片",
          "最上方結果"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "透過社群熱門 #主題標籤探索內容",
    "summary": "點按標題上方或說明中的藍色主題標籤，即可瀏覽相符動畫主題的精選動態。",
    "steps": [
      {
        "title": "在觀看或搜尋頁面點按主題標籤",
        "description": "點按影片播放器下方的 #AnimeMV、#Sakuga 或 #庫羅短影音等標籤。",
        "keywords": [
          "#標籤",
          "主題標籤"
        ]
      },
      {
        "title": "探索精選主題標籤頁面",
        "description": "主題標籤頁面會展示使用該標籤的最熱門與最新上傳內容。",
        "keywords": [
          "標籤精選",
          "熱門"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "在應用程式選單中認識互動吉祥物塔科",
    "summary": "塔科是可愛的 Q 版藍色章魚，是庫羅影片的官方吉祥物，擁有 12 種動畫表情與音效。",
    "steps": [
      {
        "title": "點按標頭或導覽抽屜中的塔科",
        "description": "點按頂部列中的塔科，或導覽抽屜中吉祥物舞台上的塔科。",
        "keywords": [
          "塔科吉祥物",
          "12 種表情"
        ]
      },
      {
        "title": "循環切換表情與趣味音效",
        "description": "每次點按都會循環切換開心、眨眼、喜愛、興奮等動畫反應。",
        "keywords": [
          "塔科動畫",
          "吉祥物音效"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "切換塔科吉祥物動畫以節省電量",
    "summary": "若你偏好沒有吉祥物動畫的靜態介面，可一鍵關閉塔科動畫。",
    "steps": [
      {
        "title": "開啟「設定」>「顯示與應用程式」",
        "description": "開啟「設定」並前往「顯示與應用程式」。",
        "keywords": [
          "吉祥物動畫",
          "節省電量"
        ]
      },
      {
        "title": "切換吉祥物動畫",
        "description": "可隨時依視覺偏好開啟或關閉吉祥物動畫。",
        "keywords": [
          "動畫切換",
          "顯示偏好"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "使用首頁類別標籤快速切換主題",
    "summary": "首頁頂部的類別列可讓你即時將動態篩選為動畫音樂影片、遊戲、音樂翻唱或影片日誌。",
    "steps": [
      {
        "title": "捲動首頁頂部的類別列",
        "description": "在首頁水平滑動「全部」、「動畫音樂影片」、「遊戲」、「音樂翻唱」與「教學」等標籤。",
        "keywords": [
          "類別標籤",
          "首頁動態"
        ]
      },
      {
        "title": "點按想要的類別",
        "description": "影片動態會立即更新；點按「全部」即可回到混合的首頁動態。",
        "keywords": [
          "首頁篩選",
          "動畫音樂影片"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "用「不感興趣」隱藏不想要的影片",
    "summary": "當你不喜歡某個建議主題時告訴首頁推薦，讓未來的建議更精準。",
    "steps": [
      {
        "title": "點按首頁影片卡片上的三點圖示",
        "description": "開啟任何想從首頁移除的影片卡片上的三點選單。",
        "keywords": [
          "不感興趣",
          "首頁動態"
        ]
      },
      {
        "title": "選擇「不感興趣」與選填原因",
        "description": "影片會立即消失，你也可以提供「已看過」或「不是我的興趣」等回饋。",
        "keywords": [
          "推薦原因",
          "調整動態"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "停止來自特定頻道的推薦",
    "summary": "如果某個未追蹤的頻道一直出現在建議中，可以輕鬆靜音其推薦。",
    "steps": [
      {
        "title": "開啟該頻道任一影片的三點選單",
        "description": "點按首頁或「接下來播放」中卡片上的三點圖示。",
        "keywords": [
          "不要推薦",
          "靜音頻道"
        ]
      },
      {
        "title": "選擇「不要推薦此頻道」",
        "description": "除非你主動搜尋，否則該頻道的影片將不再出現在首頁建議中。",
        "keywords": [
          "乾淨動態",
          "偏好設定"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "庫羅影片首頁推薦如何運作與如何重設",
    "summary": "了解哪些訊號會影響你的首頁動態，以及如何從頭重設推薦設定檔。",
    "steps": [
      {
        "title": "了解主要推薦訊號",
        "description": "建議會反映觀看記錄、已訂閱頻道、觀看完成率與喜歡的影片。",
        "keywords": [
          "首頁演算法",
          "興趣訊號"
        ]
      },
      {
        "title": "清除記錄以重設推薦",
        "description": "開啟「設定」>「隱私與資料」，清除「觀看與搜尋記錄」以重新開始。",
        "keywords": [
          "重設演算法",
          "重新整理動態"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "啟用並自訂有機發光二極體螢幕深色主題 (#00040C)",
    "summary": "庫羅影片提供深色有機發光二極體螢幕主題，搭配青色強調色 (#2596be)，讓夜間觀看更舒適，並節省 AMOLED 電量。",
    "steps": [
      {
        "title": "在顯示設定中開啟主題",
        "description": "前往「設定」>「顯示與應用程式」>「應用程式主題」。",
        "keywords": [
          "有機發光二極體螢幕深色主題",
          "AMOLED"
        ]
      },
      {
        "title": "選擇深色、淺色或跟隨系統",
        "description": "選擇深色模式，在相容螢幕上獲得超深 #00040C 有機發光二極體螢幕對比。",
        "keywords": [
          "深色模式",
          "舒適對比"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "搭配安卓 TalkBack 螢幕閱讀器使用庫羅影片",
    "summary": "所有導覽項目、動作圖示與影片卡片都包含描述性標籤，方便安卓螢幕閱讀器使用者使用。",
    "steps": [
      {
        "title": "在安卓無障礙設定中啟用 TalkBack",
        "description": "在裝置的系統無障礙設定中開啟安卓的螢幕閱讀器。",
        "keywords": [
          "TalkBack",
          "無障礙"
        ]
      },
      {
        "title": "向左或向右滑動以瀏覽互動控制項",
        "description": "TalkBack 會報讀影片標題、時長、頻道名稱與播放器控制功能。",
        "keywords": [
          "螢幕閱讀器",
          "語音導覽"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "調整系統與應用程式內字體縮放以便閱讀",
    "summary": "庫羅影片會尊重系統字體縮放，並提供專用的字幕大小設定，讓閱讀更輕鬆。",
    "steps": [
      {
        "title": "在裝置顯示設定中調整字體大小",
        "description": "開啟安卓「設定」>「顯示」>「字體大小與樣式」以縮放介面文字。",
        "keywords": [
          "字體縮放",
          "可讀性"
        ]
      },
      {
        "title": "獨立縮放播放器字幕",
        "description": "在播放器中點按「齒輪」>「字幕」>「字體大小」，即可單獨調整字幕大小。",
        "keywords": [
          "字幕大小",
          "大文字"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "以音樂模式播放翻唱歌曲與動畫原聲帶",
    "summary": "音樂與翻唱影片帶有音符徽章，並支援連續播放清單與背景聆聽。",
    "steps": [
      {
        "title": "在首頁選擇「音樂／翻唱與混音」",
        "description": "點按首頁頂部的「翻唱與混音」標籤，或搜尋你喜愛的動畫歌曲。",
        "keywords": [
          "音樂模式",
          "翻唱與混音"
        ]
      },
      {
        "title": "啟用背景播放或循環播放",
        "description": "依序排隊播放音樂影片，或開啟背景音訊，在使用其他應用程式時繼續聆聽。",
        "keywords": [
          "動畫歌曲",
          "音樂播放清單"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "透過精選與熱門發現新動畫發行",
    "summary": "掌握新鮮的作畫剪輯、每週熱門動畫音樂影片與社群熱門討論。",
    "steps": [
      {
        "title": "查看首頁頂部的精選影片",
        "description": "開啟首頁，瀏覽依視覺品質與上升互動精選的精選影片。",
        "keywords": [
          "精選影片",
          "熱門動畫"
        ]
      },
      {
        "title": "探索類別熱門內容",
        "description": "使用類別標籤查看音樂、遊戲與動畫音樂影片的熱門精選。",
        "keywords": [
          "熱門排行榜",
          "探索"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "在平板與摺疊裝置上使用自適應導覽版面",
    "summary": "在寬螢幕、平板與摺疊裝置上，庫羅影片會自動將底部導覽改為側邊導覽列。",
    "steps": [
      {
        "title": "旋轉平板或展開摺疊裝置",
        "description": "一旦螢幕寬度超過平板斷點，主要導覽就會乾淨地移至左側邊緣。",
        "keywords": [
          "平板版面",
          "摺疊裝置"
        ]
      },
      {
        "title": "收合或展開側邊欄以符合版面",
        "description": "點按左上角選單圖示，即可展開側邊欄標籤或將其收合為圖示。",
        "keywords": [
          "精簡側邊欄",
          "大螢幕"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "設定內容語言與地區推薦偏好",
    "summary": "當你想要依印尼、日本或全球創作者調整熱門動態時，可調整內容地區。",
    "steps": [
      {
        "title": "開啟「設定」>「顯示與應用程式」",
        "description": "在「顯示與應用程式」設定中捲動至「位置與內容語言」。",
        "keywords": [
          "內容地區",
          "日本創作者"
        ]
      },
      {
        "title": "選擇偏好的熱門地區",
        "description": "選擇印尼、日本或全球，讓首頁動態反映你選擇的地區。",
        "keywords": [
          "印尼",
          "全球"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "使用快速搜尋建議與熱門關鍵字",
    "summary": "只要輸入一兩個字，自動完成就會建議相符的動畫系列與熱門主題。",
    "steps": [
      {
        "title": "在庫羅影片搜尋列開始輸入",
        "description": "在按下搜尋前，先輸入動畫標題的前幾個字母。",
        "keywords": [
          "搜尋建議",
          "自動完成"
        ]
      },
      {
        "title": "點按建議或使用精簡箭頭",
        "description": "點按任一建議即可立即搜尋，或點按箭頭圖示進一步精簡。",
        "keywords": [
          "精簡查詢",
          "快速搜尋"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "停用依據過去記錄的搜尋建議",
    "summary": "在共用螢幕上保持搜尋列乾淨，暫停儲存過去的關鍵字記錄。",
    "steps": [
      {
        "title": "前往「設定」>「隱私與資料」",
        "description": "開啟「隱私與資料」並捲動至「搜尋記錄」設定。",
        "keywords": [
          "暫停搜尋記錄",
          "乾淨搜尋列"
        ]
      },
      {
        "title": "啟用「暫停搜尋記錄」",
        "description": "開啟「暫停搜尋記錄」，未來的查詢就不會被儲存為建議。",
        "keywords": [
          "搜尋隱私",
          "暫停"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "在觀看頁面啟用無干擾專注模式",
    "summary": "在沉浸於劇情集數時，暫時隱藏側邊推薦與留言。",
    "steps": [
      {
        "title": "在播放器中選擇劇院模式或全螢幕",
        "description": "點按劇院模式，以突顯寬版影片視窗。",
        "keywords": [
          "專注模式",
          "無干擾"
        ]
      },
      {
        "title": "如有需要，暫時關閉彈幕",
        "description": "點按彈幕切換，清除關鍵感人場景中的浮動文字。",
        "keywords": [
          "隱藏彈幕",
          "電影模式"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "了解影片卡片上的驗證徽章與音樂標籤",
    "summary": "了解影片卡片上的驗證勾選標記、音符徽章與 60幀／秒／直播標籤代表什麼意思。",
    "steps": [
      {
        "title": "辨識藍色勾選標記與音符徽章",
        "description": "藍色勾選標記代表官方驗證頻道，音符則代表官方藝人發行內容。",
        "keywords": [
          "驗證徽章",
          "音樂標籤"
        ]
      },
      {
        "title": "查看縮圖上的解析度與時長徽章",
        "description": "縮圖右下角會顯示總時長，直播時則顯示紅色直播。",
        "keywords": [
          "直播徽章",
          "影片時長"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "在影片卡片上使用長按快速動作",
    "summary": "長按首頁上的任一影片卡片，即可更快儲存至「稍後觀看」或複製連結。",
    "steps": [
      {
        "title": "長按任一影片卡片 1 秒",
        "description": "在首頁或搜尋動態中，長按標題或縮圖。",
        "keywords": [
          "長按",
          "內容選單"
        ]
      },
      {
        "title": "從選單中選擇快速動作",
        "description": "選擇「儲存至稍後觀看」、「加入佇列」、「儲存至播放清單」或「分享」。",
        "keywords": [
          "快速動作",
          "佇列"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "回報不當的搜尋結果或自動完成預測",
    "summary": "回報誤導性或違反政策的自動完成預測，協助保持搜尋乾淨。",
    "steps": [
      {
        "title": "長按有問題的搜尋建議",
        "description": "在自動完成建議中，長按不當的預測列。",
        "keywords": [
          "回報預測",
          "自動完成"
        ]
      },
      {
        "title": "選擇「回報搜尋預測」",
        "description": "選擇回報原因並提交，讓我們的搜尋品質團隊審查並篩選它。",
        "keywords": [
          "搜尋品質",
          "篩選建議"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "疑難排解影片緩衝、卡頓或播放緩慢",
    "summary": "卡頓或緩衝通常是因為網路頻寬波動、累積的應用程式快取，或影片解析度超出連線速度。",
    "notes": "如果所有影片都持續緩衝，請檢查裝置的省電模式是否正在限制圖形處理器效能。",
    "steps": [
      {
        "title": "檢查網路訊號穩定性",
        "description": "確認無線網路或 4G／5G 訊號穩定。你可以開啟其他頁面測試，確認資料連線正常。",
        "keywords": [
          "網路穩定性",
          "無線網路",
          "4G／5G 訊號"
        ]
      },
      {
        "title": "暫時降低影片解析度",
        "description": "點按播放器上的齒輪圖示，將解析度從 1080p 60幀／秒降至 720p 或 480p，以減輕資料載入負擔。",
        "keywords": [
          "齒輪圖示",
          "720p 解析度",
          "480p 解析度"
        ]
      },
      {
        "title": "重新載入播放器工作階段",
        "description": "向下拉動螢幕重新整理頁面，或關閉播放器並重新開啟影片。",
        "keywords": [
          "重新整理頁面",
          "重新載入"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "修正無聲或影音不同步",
    "summary": "無聲播放或音訊比角色嘴型慢幾秒，可以透過幾個快速音訊校準步驟解決。",
    "notes": "庫羅影片的開場序列使用直接整合裝置音訊硬體的高解析度立體聲音訊。",
    "steps": [
      {
        "title": "檢查實體媒體音量",
        "description": "按下手機的實體音量提高按鈕。確認媒體滑桿高於 50%，且未被靜音或被勿擾模式靜音。",
        "keywords": [
          "音量提高",
          "媒體滑桿",
          "靜音模式"
        ]
      },
      {
        "title": "檢查藍牙音訊裝置連線",
        "description": "若使用無線耳機或喇叭，請確認已啟用低延遲編解碼器 (AAC/aptX)，以減少藍牙音訊延遲。",
        "keywords": [
          "藍牙耳機",
          "低延遲",
          "AAC 編解碼器"
        ]
      },
      {
        "title": "重新同步影片播放器",
        "description": "雙擊螢幕左側倒轉 5 秒，以重新對齊音訊與影片解碼器。",
        "keywords": [
          "倒轉 5 秒",
          "音訊解碼器"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "如何清除應用程式快取並更新庫羅影片版本",
    "summary": "定期清除暫存快取檔案，可讓庫羅影片保持輕量、快速且沒有介面小問題。",
    "notes": "清除快取絕不會刪除你的帳號或稍後觀看佇列。",
    "steps": [
      {
        "title": "開啟庫羅影片設定",
        "description": "從應用程式導覽側邊欄開啟「設定」。",
        "keywords": [
          "設定",
          "應用程式快取"
        ]
      },
      {
        "title": "選擇清除快取選項",
        "description": "捲動至「儲存空間與資料」並點按「清除應用程式快取」。暫存檔案與縮圖會被移除，不會刪除你的離線下載內容。",
        "keywords": [
          "清除快取",
          "儲存空間與資料",
          "暫存檔案"
        ]
      },
      {
        "title": "檢查最新版本更新",
        "description": "在「關於庫羅影片」下點按「檢查更新」，確認你使用的是最新的錯誤修正與 60幀／秒穩定性改進。",
        "keywords": [
          "關於庫羅影片",
          "檢查更新",
          "60幀／秒穩定性"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "修正音訊正常但影片黑畫面",
    "summary": "有聲音但畫面全黑，通常是硬體影片解碼器初始化小問題或子母畫面視窗轉換造成的。",
    "steps": [
      {
        "title": "切換解析度一步以重設解碼器",
        "description": "點按齒輪圖示 >「影片畫質」，選擇不同解析度（例如從 1080p 切至 720p），再切換回來。",
        "keywords": [
          "黑畫面",
          "重設解碼器"
        ]
      },
      {
        "title": "更新安卓系統網頁檢視並重新啟動應用程式",
        "description": "確認安卓系統網頁檢視已是最新版本，然後從「最近使用的應用程式」將庫羅影片滑掉並重新啟動。",
        "keywords": [
          "系統網頁檢視",
          "重新啟動應用程式"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "處理應用程式意外當機（強制關閉）",
    "summary": "釋放背景記憶體並清除損毀的網頁檢視快取檔案，避免突然當機。",
    "steps": [
      {
        "title": "關閉耗資源的背景應用程式",
        "description": "在播放 4K 60幀／秒串流前，保留足夠的可用記憶體與至少 1 GB 的可用內部儲存空間。",
        "keywords": [
          "強制關閉",
          "裝置記憶體"
        ]
      },
      {
        "title": "在安卓設定中清除應用程式快取",
        "description": "前往裝置「設定」>「應用程式」>「庫羅影片」>「儲存空間」>「清除快取」（若有離線下載內容，請避免「清除資料」）。",
        "keywords": [
          "安卓清除快取",
          "穩定性"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "修正全螢幕無法自動旋轉為橫向",
    "summary": "如果按下全螢幕或傾斜手機無法切換方向，請檢查安卓系統旋轉鎖定。",
    "steps": [
      {
        "title": "檢查安卓快速設定中的自動旋轉切換",
        "description": "向下滑動狀態列，確認「自動旋轉」已開啟。",
        "keywords": [
          "自動旋轉",
          "全螢幕"
        ]
      },
      {
        "title": "手動點按全螢幕框架圖示",
        "description": "點按播放器右下角的角括號全螢幕圖示，即可強制橫向，而不依賴陀螺儀。",
        "keywords": [
          "橫向",
          "陀螺儀感應器"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "將實體手機音量按鈕與庫羅影片播放器滑桿同步",
    "summary": "庫羅影片整合硬體 AudioManager 事件，因此按下手機側邊音量鍵時，會與應用程式內音量列保持同步。",
    "steps": [
      {
        "title": "確認音量鍵控制媒體串流",
        "description": "在庫羅影片播放器中，音量提高／降低鍵會自動控制安卓媒體音訊串流。",
        "keywords": [
          "實體音量",
          "媒體串流"
        ]
      },
      {
        "title": "檢查勿擾模式或安全音量限制",
        "description": "如果音量無法超過 70%，請檢查安卓的安全耳機音量限制警告提示。",
        "keywords": [
          "音量限制",
          "同步"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "處理應用程式開啟介紹動畫卡住或緩慢",
    "summary": "KuropeningH／KuropeningV 啟動介紹會自動適應螢幕方向，並有 7.5 秒的安全逾時。",
    "steps": [
      {
        "title": "等待自動轉換至首頁",
        "description": "如果啟動時中央處理器負載很高，應用程式會在幾秒後自動跳過介紹，進入首頁。",
        "keywords": [
          "應用程式介紹",
          "首頁轉換"
        ]
      },
      {
        "title": "在最初 3 秒保持裝置方向穩定",
        "description": "避免在開場動畫期間重複旋轉裝置，以免原生播放器重新載入資源。",
        "keywords": [
          "初始方向",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "解決影片上傳卡在某個百分比的問題",
    "summary": "恢復因網路切換或裝置睡眠模式中斷的大型影片上傳。",
    "steps": [
      {
        "title": "上傳時暫時保持螢幕開啟／取消電池限制",
        "description": "上傳超過 1 GB 的檔案時，保持螢幕啟用，或將庫羅影片排除在背景電池節流之外。",
        "keywords": [
          "上傳卡住",
          "電池"
        ]
      },
      {
        "title": "從創作者工作室草稿恢復",
        "description": "在工作室中重新選擇相同影片檔案；若支援，上傳會從上次完成的區塊自動恢復。",
        "keywords": [
          "恢復上傳",
          "工作室草稿"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "修正首頁縮圖與頻道頭像無法載入",
    "summary": "檢查網域名稱系統篩選器並重新整理圖片快取，以修正灰色預留位置方塊或損毀的圖片圖示。",
    "steps": [
      {
        "title": "檢查私人網域名稱系統或廣告攔截器是否封鎖資源",
        "description": "嚴格的網域名稱系統規則可能會封鎖外部圖片 CDN。請嘗試暫時關閉自訂私人網域名稱系統。",
        "keywords": [
          "缺少縮圖",
          "私人網域名稱系統"
        ]
      },
      {
        "title": "向下拉動首頁重新載入",
        "description": "下拉重新整理，或在「設定」>「儲存空間與資料」中清除圖片快取。",
        "keywords": [
          "下拉重新整理",
          "圖片快取"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "在觀看 60幀／秒動畫時減少電池耗電",
    "summary": "60幀／秒與 4K 解碼需要更高的圖形處理器效能；依照這些技巧，在長時間觀看時節省電量。",
    "steps": [
      {
        "title": "電量低於 25% 時使用 720p 或標準 1080p",
        "description": "從 4K 降至 1080p 或 720p，可大幅減少硬體影片解碼的耗電量。",
        "keywords": [
          "節省電量",
          "60幀／秒"
        ]
      },
      {
        "title": "使用有機發光二極體螢幕深色主題與適中亮度",
        "description": "#00040C 深色主題會關閉黑色有機發光二極體螢幕像素，讓手機保持較低溫度。",
        "keywords": [
          "有機發光二極體螢幕顯示器",
          "裝置溫度"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "防止直播或 4K 播放時手機過熱",
    "summary": "防止長時間觀看期間因裝置發熱造成的熱節流與掉幀。",
    "steps": [
      {
        "title": "移除厚手機殼並避免觀看時快速充電",
        "description": "同時快速充電與 60幀／秒串流會大幅增加電池發熱。",
        "keywords": [
          "過熱",
          "熱節流"
        ]
      },
      {
        "title": "關閉環境模式並降至 720p60",
        "description": "讓手機冷卻 5 分鐘，或停用額外視覺著色器以降低圖形處理器工作負載。",
        "keywords": [
          "降低圖形處理器負載",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "修正真無線耳機與耳機的藍牙音訊延遲",
    "summary": "如果無線耳機上的音訊比影片慢一小段時間，請在音訊裝置上啟用低延遲模式。",
    "steps": [
      {
        "title": "在耳機應用程式中開啟遊戲／低延遲模式",
        "description": "大多數現代真無線耳機都有遊戲模式，可將藍牙延遲從約 250ms 降至 60ms 以下。",
        "keywords": [
          "藍牙真無線",
          "遊戲模式"
        ]
      },
      {
        "title": "如有需要，在安卓設定中切換音訊編解碼器",
        "description": "在支援的情況下使用 AAC 或 aptX Adaptive 編解碼器，並減少 2.4GHz 無線干擾。",
        "keywords": [
          "AAC 編解碼器",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "調整瀏海、挖孔與滿版螢幕的顯示適配",
    "summary": "庫羅影片完整支援安卓 Edge-to-Edge 邊距，因此狀態列與導覽手勢絕不會遮住互動控制項。",
    "steps": [
      {
        "title": "若相機挖孔遮住字幕，請使用原生 16:9 適配",
        "description": "在全螢幕播放期間向內捏合，將影片放回安全邊距，遠離前置相機挖孔。",
        "keywords": [
          "相機挖孔",
          "Edge-to-Edge"
        ]
      },
      {
        "title": "檢查安卓全螢幕應用程式挖孔設定",
        "description": "在安卓「設定」>「顯示」>「相機挖孔／全螢幕應用程式」中，確認庫羅影片已設為「自動」。",
        "keywords": [
          "挖孔",
          "狀態列"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "在分割畫面與多視窗模式中使用庫羅影片",
    "summary": "在安卓上，於螢幕上半部觀看動畫，同時在下半部做筆記或回覆訊息。",
    "steps": [
      {
        "title": "開啟「最近使用的應用程式」並點按庫羅影片應用程式圖示",
        "description": "點按安卓「最近使用的應用程式」切換器中預覽卡片上方的庫羅影片圖示。",
        "keywords": [
          "分割畫面",
          "多視窗"
        ]
      },
      {
        "title": "選擇分割畫面並挑選第二個應用程式",
        "description": "庫羅影片的響應式介面會自動適應狹窄的容器尺寸。",
        "keywords": [
          "響應式版面",
          "多工處理"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "修正虛擬鍵盤遮住留言或彈幕輸入欄位",
    "summary": "輸入時若螢幕鍵盤遮住留言輸入框，請調整捲動焦點或暫時切換方向。",
    "steps": [
      {
        "title": "輸入前稍微向上捲動留言抽屜",
        "description": "點按留言框，讓檢視區將輸入欄乾淨地捲動到軟體鍵盤上方。",
        "keywords": [
          "軟體鍵盤",
          "留言框"
        ]
      },
      {
        "title": "撰寫長留言時使用直向模式",
        "description": "撰寫較長回覆時直向握持手機，讓鍵盤上方有最大的閱讀空間。",
        "keywords": [
          "直向模式",
          "輸入"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "疑難排解播放器錯誤訊息或不支援格式警告",
    "summary": "解決因媒體串流權杖過期或連線突然中斷造成的播放錯誤。",
    "steps": [
      {
        "title": "點按播放器錯誤覆蓋層上的「重試」",
        "description": "點按播放器中央的「重新載入」，以請求全新有效的串流網址。",
        "keywords": [
          "播放器錯誤",
          "重新載入"
        ]
      },
      {
        "title": "檢查安卓系統日期與時間",
        "description": "裝置時鐘不同步可能導致 HTTPS 串流憑證檢查失敗。",
        "keywords": [
          "自動時間",
          "HTTPS 憑證"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "修正新上傳內容的推播通知延遲",
    "summary": "確認安卓電池最佳化沒有讓庫羅影片的背景通知監聽器進入睡眠。",
    "steps": [
      {
        "title": "將庫羅影片電池用量設為「不受限制」",
        "description": "開啟裝置「設定」>「應用程式」>「庫羅影片」>「電池」，並選擇「不受限制」。",
        "keywords": [
          "通知延遲",
          "不受限制電池"
        ]
      },
      {
        "title": "允許背景資料用量",
        "description": "確認系統省電模式沒有封鎖庫羅影片的背景網路資料。",
        "keywords": [
          "背景資料",
          "推播通知"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "串流時檢查虛擬私人網路、Proxy 與私人網域名稱系統相容性",
    "summary": "遙遠的虛擬私人網路通道可能會限制 60幀／秒串流吞吐量，或觸發額外的安全性驗證。",
    "steps": [
      {
        "title": "嚴重緩衝時暫時暫停虛擬私人網路",
        "description": "透過本地 ISP 直接連線，以連到最近的低延遲 CDN 邊緣伺服器。",
        "keywords": [
          "虛擬私人網路",
          "最近的 CDN"
        ]
      },
      {
        "title": "若必須使用虛擬私人網路，請使用分割通道",
        "description": "在虛擬私人網路應用程式的分割通道清單中略過庫羅影片，讓影片串流全速執行。",
        "keywords": [
          "分割通道",
          "全速"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "修正舊圖形處理器上的視覺異常或介面卡頓",
    "summary": "在平價或較舊的安卓硬體上，最佳化捲動與動畫流暢度。",
    "steps": [
      {
        "title": "關閉吉祥物動畫並減少動態效果",
        "description": "開啟「設定」>「外觀與應用程式」，停用塔科吉祥物動畫／減少動態效果，以減輕介面渲染負擔。",
        "keywords": [
          "視覺異常",
          "舊版圖形處理器"
        ]
      },
      {
        "title": "從 Play 商店更新安卓系統網頁檢視",
        "description": "更新網頁檢視會安裝最新的 Chromium 硬體加速修正。",
        "keywords": [
          "更新網頁檢視",
          "硬體加速"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "導覽時出現空白畫面時恢復應用程式",
    "summary": "每當頁面模組載入失敗時，使用內建的「重新載入」按鈕或錯誤邊界恢復。",
    "steps": [
      {
        "title": "點按恢復覆蓋層上的「重新載入」",
        "description": "每個檢視都受 ErrorBoundary 保護，提供「重試」與「回到首頁」恢復動作。",
        "keywords": [
          "空白畫面",
          "ErrorBoundary"
        ]
      },
      {
        "title": "從「最近使用的應用程式」關閉應用程式並重新啟動",
        "description": "關閉並重新開啟會產生全新的網頁檢視渲染程序。",
        "keywords": [
          "全新渲染器",
          "最近使用的應用程式"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "最低安卓 OS 需求與裝置規格",
    "summary": "確認你的手機或平板符合順暢 60幀／秒播放、語音搜尋與庫羅短影音的基本需求。",
    "steps": [
      {
        "title": "確認最低安卓版本 (安卓 7.0 / 應用程式介面 24)",
        "description": "庫羅影片支援安卓 7.0 Nougat 及更新版本，在安卓 10 至安卓 16 上效能最佳。",
        "keywords": [
          "安卓 7.0",
          "應用程式介面 24"
        ]
      },
      {
        "title": "確認足夠的記憶體與可用儲存空間",
        "description": "建議至少 3 GB 記憶體與 500 MB 可用儲存空間，以用於快取與離線下載。",
        "keywords": [
          "3 GB 記憶體",
          "最低規格"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "疑難排解求助中心中的螢幕截圖附件上傳",
    "summary": "如果螢幕截圖無法附加至「聯絡我們」表單，請確認圖片格式與 5 MB 檔案大小限制。",
    "steps": [
      {
        "title": "使用 PNG、JPG 或 WebP 圖片格式",
        "description": "避免在求助中心螢幕截圖選擇器中選擇 RAW 相機檔案或 PDF。",
        "keywords": [
          "螢幕截圖附件",
          "5MB 限制"
        ]
      },
      {
        "title": "調整超過 5 MB 的圖片大小或裁剪",
        "description": "標準手機螢幕截圖通常為 300 KB–2 MB；若太大，請裁剪至相關區域。",
        "keywords": [
          "壓縮圖片",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "使用安卓返回按鈕關閉彈出視窗與抽屜",
    "summary": "按下安卓返回按鈕或邊緣手勢，可乾淨地退出全螢幕模式、關閉開啟的抽屜，或回到首頁。",
    "steps": [
      {
        "title": "按一次返回以退出全螢幕影片",
        "description": "在橫向全螢幕觀看時，返回手勢會平順地回到標準觀看頁面。",
        "keywords": [
          "返回按鈕",
          "手勢導覽"
        ]
      },
      {
        "title": "按返回回到上一頁",
        "description": "應用程式內 HashRouter 導覽記錄與安卓的系統返回處理無縫整合。",
        "keywords": [
          "HashRouter",
          "返回導覽"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "聯絡支援時附上完整的診斷資訊",
    "summary": "附上你的應用程式版本、裝置型號與重現步驟，協助庫羅團隊工程師更快解決錯誤。",
    "steps": [
      {
        "title": "在「設定」>「關於」中查看應用程式版本",
        "description": "記下庫羅影片組建編號（例如 v1.1.8+Stable.202611292200）與你的安卓手機型號。",
        "keywords": [
          "診斷資訊",
          "應用程式版本"
        ]
      },
      {
        "title": "在「聯絡我們」表單中提交詳細資訊",
        "description": "描述導致錯誤的步驟、顯示的確切錯誤文字，如有螢幕截圖請一併附上。",
        "keywords": [
          "聯絡我們",
          "錯誤回報"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "恢復損毀的本機儲存資料庫 (索引資料庫)",
    "summary": "若因儲存空間損毀導致本機觀看記錄或訪客工作階段資料無法儲存，請安全地重新初始化本機資料庫。",
    "steps": [
      {
        "title": "先同步或記下重要項目",
        "description": "若已登入帳號，你的同步資料仍會安全保留。",
        "keywords": [
          "損毀的索引資料庫",
          "本機重設"
        ]
      },
      {
        "title": "在設定中執行快取與本機工作階段清理",
        "description": "前往「設定」>「儲存空間與資料」，選擇「重設本機快取」，並重新啟動應用程式。",
        "keywords": [
          "重設資料庫",
          "重新啟動"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "如何開始使用並瀏覽庫羅影片首頁",
    "summary": "快速指南：使用導覽列、即時搜尋，以及短影音、訂閱與媒體庫分頁。",
    "steps": [
      {
        "title": "在首頁選擇內容專區",
        "description": "使用首頁頂部的「動畫」、「東華」、「音樂」或「遊戲」等類別分頁，即時篩選動態。",
        "keywords": [
          "home",
          "navigation",
          "getting started",
          "zones"
        ]
      },
      {
        "title": "使用「?」鍵盤快速鍵",
        "description": "隨時按下問號 (?) 鍵，即可查看所有播放器與導覽快速鍵。",
        "keywords": [
          "shortcut",
          "keyboard",
          "hotkeys"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "將庫羅影片安裝為主畫面應用程式 (漸進式網頁應用程式)",
    "summary": "將庫羅影片安裝到安卓或桌面主畫面，以獲得全螢幕體驗與離線下載存取權。",
    "steps": [
      {
        "title": "前往「設定」->「說明與政策」->「關於庫羅影片」",
        "description": "點按「安裝庫羅影片應用程式」按鈕，或使用瀏覽器網址列中的安裝圖示。",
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
    "title": "管理頻道訂閱與最新動態篩選",
    "summary": "整理喜愛的頻道、排序最新上傳內容，並匯入／匯出訂閱清單訂閱清單。",
    "steps": [
      {
        "title": "開啟訂閱選單",
        "description": "點按導覽中的訂閱圖示，僅查看你追蹤的頻道的最新發行內容。",
        "keywords": [
          "subscriptions",
          "subscribe",
          "feed"
        ]
      },
      {
        "title": "訂閱清單可攜性",
        "description": "前往「設定」->「進階」->「儲存空間與資料」，以匯出或匯入訂閱清單訂閱清單。",
        "keywords": [
          "訂閱清單",
          "export",
          "import",
          "rss"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "訂閱公開頻道資訊聚合 2.0 與 Atom 1.0 動態",
    "summary": "每個創作者頻道都提供官方資訊聚合／Atom 動態連結，會自動排除私人與 Vault 影片。",
    "steps": [
      {
        "title": "從頻道個人檔案複製資訊聚合連結",
        "description": "開啟創作者頻道頁面，選擇「資訊聚合／Atom 動態」選項，將其複製到外部動態閱讀器。",
        "keywords": [
          "rss",
          "atom",
          "feed"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "閱讀觀看時間統計圖表（每日、每週、每月）",
    "summary": "透過「設定」->「時間管理」，追蹤總觀看分鐘數、每日平均值與類別明細。",
    "steps": [
      {
        "title": "選擇日、週或月範圍",
        "description": "前往「設定」-> 2) 時間管理，並點按統計圖表卡片上的「日」、「週」或「月」。",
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
    "title": "啟用就寢提醒、休息提醒與每日短影音限制",
    "summary": "設定就寢提醒排程 (HH:MM)、定期休息提醒，以及附解除鎖定個人識別碼的每日短影音動態限制。",
    "steps": [
      {
        "title": "設定就寢時段與休息間隔",
        "description": "開啟就寢提醒並選擇開始／結束時間。若達到短影音限制，啟用時可用家長監護個人識別碼解鎖。",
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
    "title": "裝置主切換、勿擾模式 (勿擾) 與帳號安全性之間的差異",
    "summary": "主切換管理裝置 OS 通知權限，而帳號安全性提醒即使在勿擾開啟時仍保持啟用。",
    "steps": [
      {
        "title": "開啟「設定」-> 3) 通知",
        "description": "點按最上方列以管理 OS 權限。使用勿擾靜音一般通知，而不封鎖重要的帳號安全性提醒。",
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
    "title": "設定排程摘要與安靜時段",
    "summary": "將每日或每週頻道提醒彙整為一個智慧摘要，並啟用自動安靜時段。",
    "steps": [
      {
        "title": "啟用排程摘要與頻道規則",
        "description": "前往「設定」->「通知」->「排程摘要」，或在「進階設定」->「通知」中設定安靜時段。",
        "keywords": [
          "digest",
          "summary",
          "quiet hours"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "控制誰可以留言、回覆與傳送私訊",
    "summary": "透過訊息設定，獨立將互動限制為「所有人」或「僅限追蹤的使用者」。",
    "steps": [
      {
        "title": "開啟反騷擾控制子選單",
        "description": "前往「設定」-> 4) 訊息設定 ->「反騷擾提醒」，並獨立設定每個互動群組。",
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
    "title": "管理封鎖關鍵字與帳號封鎖清單",
    "summary": "自動篩選垃圾訊息片語、新增自訂封鎖字詞，或從封鎖清單中搜尋並解除封鎖帳號。",
    "steps": [
      {
        "title": "管理關鍵字與封鎖清單",
        "description": "在訊息設定中，開啟「管理預設封鎖清單關鍵字」以編輯篩選器，或開啟「封鎖清單管理」以解除封鎖帳號。",
        "keywords": [
          "keywords",
          "spam",
          "blocklist"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "啟用無障礙播放器、AAA 高對比與 AMOLED 模式",
    "summary": "自訂高對比主題、最高 150% 的字體縮放、56px 觸控目標與減少動態效果。",
    "steps": [
      {
        "title": "啟用無障礙播放器與主題工作室",
        "description": "前往「設定」-> 11) 無障礙，或「進階設定」->「顯示與主題」，自訂對比、字體縮放與動態模式。",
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
    "title": "使用口述影像 (AD)、聽障字幕字幕與手語覆蓋層",
    "summary": "播放器支援 AD 啟用時的背景音訊閃避、字幕縮放與手語覆蓋層視窗。",
    "steps": [
      {
        "title": "設定無障礙音軌偏好",
        "description": "前往「設定」->「進階」->「字幕與無障礙音軌」，優先設定聽障字幕、口述影像與字幕字體大小。",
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
    "title": "擷取影片影格、影片循環與圖片浮水印",
    "summary": "擷取 PNG／WebP 影格或最長 5 秒的影片循環，並可選擇浮水印與快速分享支援。",
    "steps": [
      {
        "title": "設定浮水印與快速分享",
        "description": "在「設定」-> 5) 其他設定中，選擇圖片浮水印位置（關閉、置中、右下角），再於播放器中擷取影格。",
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
    "title": "新增時間戳記筆記、X光卡片與時光膠囊",
    "summary": "用個人筆記為重要影片時刻加上書籤，透過 X光瀏覽角色小知識，或排程時光膠囊。",
    "steps": [
      {
        "title": "在觀看頁面開啟筆記或 X光分頁",
        "description": "觀看影片時，使用「X光與筆記」面板儲存時間戳記或查看集數小知識。",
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
    "title": "以學習模式學習日文與動畫術語",
    "summary": "顯示雙語雙字幕、使用 A-B 循環重複片段，並將新詞彙儲存至學習字卡。",
    "steps": [
      {
        "title": "開啟學習模式頁面 (/study)",
        "description": "選擇有字幕的影片，並啟用雙字幕顯示與句子循環。",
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
    "title": "追蹤系列發行排程並加入 Circle 社群",
    "summary": "查看每週集數發行行事曆，並與粉絲 Circle 討論最新集數理論。",
    "steps": [
      {
        "title": "開啟發行行事曆與 Circle 頁面",
        "description": "使用發行行事曆選單啟用動畫／系列更新提醒，並使用 Circle 頁面進入討論室。",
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

export const zhTWCatalogs = {
  "costumeThemeLabels": {
    "all": "全部主題",
    "classic": "經典與標誌",
    "sports": "運動競技場",
    "professions": "職業",
    "fantasy": "奇幻與 RPG",
    "scifi": "科幻與賽博",
    "matsuri": "日本祭典",
    "music": "音樂與偶像",
    "culinary": "料理與咖啡廳",
    "cozy": "溫馨與動物",
    "adventure": "冒險與季節"
  },
  "costumes": {
    "sailor_cap": {
      "name": "港灣水手帽",
      "description": "整潔的深藍白水手帽，帶著愉快的海風表情與小領巾。"
    },
    "sakura_bow": {
      "name": "櫻花祭典緞帶",
      "description": "喜慶的粉色緞帶，帶著害羞的偶像目光與花朵微笑。"
    },
    "cyber_visor": {
      "name": "霓虹賽博遮陽板",
      "description": "未來感青色 AR 遮陽板，帶著像素光學凝視與賽博冷笑。"
    },
    "oni_mask": {
      "name": "祭典狐狸面具",
      "description": "期間限定的季節祭典面具，帶著調皮笑容與燈籠道具。"
    },
    "crown_aurora": {
      "name": "主權極光皇冠",
      "description": "為海洋主權者打造的金色水晶皇冠，帶著莊嚴寧靜的眼神。"
    },
    "kuro_director": {
      "name": "庫羅工作室導演",
      "description": "工作室貝雷帽、拍板道具，以及敏銳的創意導演專注力。"
    },
    "classic_gent": {
      "name": "優雅紳士塔科",
      "description": "閃亮的金色單片眼鏡、優雅的鬍子笑容與蝴蝶結。"
    },
    "star_guardian": {
      "name": "星光守護者庫羅",
      "description": "星空貝雷帽，搭配發光的星星眼鏡與魔法棒。"
    },
    "hero_red_scarf": {
      "name": "正義圍巾前鋒",
      "description": "大膽的深紅圍巾隨風飄揚，帶著熾熱的正義眼神。"
    },
    "football_striker": {
      "name": "前鋒王牌足球員",
      "description": "凌厲的前鋒目光、頭帶、球衣領口，以及準備開球的足球！"
    },
    "football_keeper": {
      "name": "金手套守門員",
      "description": "專注的守門員瞇眼、守門員帽，以及伸出的撲救動作。"
    },
    "football_referee": {
      "name": "比賽裁判哨子",
      "description": "嚴格的裁判眼神，吹著哨子，黃牌／紅牌已就緒。"
    },
    "basketball_mvp": {
      "name": "灌籃 MVP",
      "description": "興奮的壓哨笑容，搭配球場頭帶與旋轉的籃球。"
    },
    "tennis_ace": {
      "name": "大滿貫網球王牌",
      "description": "在整潔的遮陽帽下酷酷眨眼，同時揮動網球拍。"
    },
    "badminton_smash": {
      "name": "羽球殺球高手",
      "description": "閃電般快速的羽球專注力，帶著汗滴與羽毛球拍。"
    },
    "baseball_batter": {
      "name": "全壘打重砲手",
      "description": "調皮的重砲手眨眼，戴著打擊帽，拿著木製全壘打球棒。"
    },
    "boxing_champ": {
      "name": "重量級冠軍",
      "description": "凌厲的擂台戰士眼神、OK 繃的堅毅、護頭與紅色拳擊手套。"
    },
    "karate_blackbelt": {
      "name": "道場黑帶大師",
      "description": "平靜的武術專注力、白紅鉢卷與冠軍金牌。"
    },
    "swimmer_splash": {
      "name": "海洋蝶式泳者",
      "description": "在有色泳鏡與泳帽後的開朗水花眼神。"
    },
    "cyclist_aero": {
      "name": "巡迴衝刺單車手",
      "description": "空氣動力學單車頭盔、流線型運動遮陽板與充滿活力的笑容。"
    },
    "racer_f1": {
      "name": "頂點方程式賽車手",
      "description": "專業賽車頭盔，搭配有色面罩與格紋勝利旗幟！"
    },
    "surfer_wave": {
      "name": "潮汐衝浪者",
      "description": "悠閒的太陽眼鏡、熱帶花環項圈與明亮的衝浪板。"
    },
    "skater_street": {
      "name": "街頭翻板滑板手",
      "description": "反戴滑板帽、露齒笑容、連帽衫與街頭滑板。"
    },
    "archery_ranger": {
      "name": "精準弓箭遊俠",
      "description": "雷射般銳利的單眼瞄準，帶著箭筒領口與木弓。"
    },
    "gym_lifter": {
      "name": "鋼鐵觸手舉重者",
      "description": "滿頭大汗的堅定表情，舉起沉重的鋼製啞鈴！"
    },
    "fencer_duelist": {
      "name": "皇家擊劍決鬥者",
      "description": "貴族般的專注目光，搭配整潔的擊劍花劍與勝利姿勢。"
    },
    "master_chef": {
      "name": "五星主廚大師",
      "description": "在高高的白色主廚帽下露出開心的紅潤微笑，同時攪拌湯品。"
    },
    "detective_noir": {
      "name": "謎團線索偵探",
      "description": "好奇的眉毛、單片眼鏡凝視、獵鹿帽與放大鏡。"
    },
    "astronaut_cosmos": {
      "name": "深空太空人",
      "description": "在閃亮的太空頭盔中睜大星空般的眼睛，拿著雷射信標。"
    },
    "doctor_care": {
      "name": "塔科醫療英雄醫生",
      "description": "親切安心的微笑，帶著頭鏡反射器、聽診器與護理包。"
    },
    "firefighter_rescue": {
      "name": "烈焰救援消防員",
      "description": "在黃色救援頭盔下無畏的消防員凝視，拿著水管。"
    },
    "police_patrol": {
      "name": "港灣巡邏警官",
      "description": "在酷酷飛行員墨鏡後的銳利巡邏眼神、警帽與哨子。"
    },
    "pilot_sky": {
      "name": "天空機長飛行員",
      "description": "飛行帽上的帥氣飛行員護目鏡，搭配金色翅膀徽章與羅盤。"
    },
    "scholar_grad": {
      "name": "最高榮譽畢業生",
      "description": "好學的圓形眼鏡、學士帽、深紅領帶與堆疊的書籍。"
    },
    "painter_atelier": {
      "name": "畫室畫布畫家",
      "description": "夢幻的藝術眼神、天鵝絨貝雷帽與色彩繽紛的畫筆。"
    },
    "engineer_mech": {
      "name": "機甲維修技師",
      "description": "沾著機油的笑容，戴著焊接護目鏡、安全帽，拿著扳手。"
    },
    "photo_journalist": {
      "name": "獨家相機記者",
      "description": "警覺的相機閃光燈微笑，戴著記者帽，DSLR 相機已就緒。"
    },
    "plumber_tako": {
      "name": "水管維修工匠",
      "description": "傻呼呼的開朗笑容，留著濃密鬍子，拿著可靠的通馬桶吸盤道具。"
    },
    "arcane_wizard": {
      "name": "奧術星辰巫師",
      "description": "在星空尖帽下發光的神秘眼睛，拿著奧術魔杖。"
    },
    "paladin_knight": {
      "name": "銀色徽章聖騎士",
      "description": "在鋼盔徽章後的高貴堅定眼神，拿著劍與盾。"
    },
    "viking_raider": {
      "name": "北歐風暴維京人",
      "description": "在彎曲角盔下咆哮的獠牙笑容，拿著木製戰盾。"
    },
    "celestial_angel": {
      "name": "熾天使光環天使",
      "description": "在漂浮的金色光環下純淨喜悅的眼睛，散發療癒光芒。"
    },
    "imp_rascal": {
      "name": "深紅調皮小惡魔",
      "description": "調皮的銳利笑容，帶著可愛的深紅小角與發光的藥水瓶。"
    },
    "potion_witch": {
      "name": "午夜釀造女巫",
      "description": "在寬邊女巫帽下像貓一樣的狡黠眨眼，正在熬煮冒泡的藥劑。"
    },
    "alchemist_sage": {
      "name": "大部頭煉金術士",
      "description": "好奇的眼鏡正在瀏覽一本打開的古老咒語書，上面有發光的符文。"
    },
    "elven_oracle": {
      "name": "月光精靈神諭",
      "description": "寧靜的宇宙眼神，配戴金色額飾與漂浮的水晶球。"
    },
    "royal_jester": {
      "name": "嘉年華宮廷小丑",
      "description": "傻傻的螺旋暈眩眼睛、調皮吐舌與雙鈴小丑帽！"
    },
    "dragon_tamer": {
      "name": "餘燼馴龍者",
      "description": "燃燒的龍瞳眼睛，帶著火焰圍巾與水晶火焰球。"
    },
    "unicorn_dreamer": {
      "name": "粉彩獨角獸夢想家",
      "description": "愛心閃爍的眼睛，在珍珠光澤獨角獸角與花朵圍巾下。"
    },
    "pirate_corsair": {
      "name": "七海船長",
      "description": "大膽的海盜笑容，戴著三角帽、金色飾邊，拿著閃亮的寶藏金幣！"
    },
    "esports_pro": {
      "name": "電競競技場冠軍",
      "description": "超專注的玩家眼神，戴著 RGB 霓虹耳機，拿著無線專業控制器。"
    },
    "mecha_pilot": {
      "name": "鋼彈框架機甲駕駛員",
      "description": "零重力戰鬥目光，戴著 V 形鰭機甲徽章與戰術領口。"
    },
    "vr_metaverse": {
      "name": "VR 元宇宙潛行者",
      "description": "流線型未來感 VR 頭戴裝置，閃著霓虹粉色光芒，嘴巴驚訝地張開。"
    },
    "android_ai": {
      "name": "全息核心人造人",
      "description": "數位像素光學鏡頭、雙賽博天線與漂浮的全息平板。"
    },
    "pixel_arcade": {
      "name": "復古 8 位元街機小孩",
      "description": "調皮的像素墨鏡、帽子與復古主機控制器，已準備挑戰最高分。"
    },
    "cyber_hacker": {
      "name": "霓虹網格網路駭客",
      "description": "神秘的夜視光學鏡頭，在全息操作台上破解防火牆。"
    },
    "galactic_ranger": {
      "name": "星際艦隊雷射遊俠",
      "description": "大膽的宇宙冷笑、漂浮的全息光環與電漿爆能槍！"
    },
    "alien_ufo": {
      "name": "宇宙 UFO 訪客",
      "description": "巨大的閃爍外星好奇眼睛、發光天線與太空球。"
    },
    "steampunk_inventor": {
      "name": "黃銅齒輪發明家",
      "description": "古怪的單片護目鏡發明家，握著閃亮的黃銅扳手。"
    },
    "cyber_idol_v2": {
      "name": "虛擬偶像全息之星",
      "description": "雙發光霓虹賽博耳機，搭配閃爍的星星偶像目光。"
    },
    "time_traveler": {
      "name": "時空傳送門旅人",
      "description": "震驚的螺旋目光，看著時間透過金色懷錶羅盤彎曲。"
    },
    "shogun_kabuto": {
      "name": "深紅兜將軍",
      "description": "在金色新月兜下的威嚴武士目光，配戴武士刀。"
    },
    "shinobi_shadow": {
      "name": "午夜影忍者",
      "description": "在金屬護額與旋轉手裏劍下的銳利忍者眼睛。"
    },
    "kitsune_shrine": {
      "name": "稻荷神社狐狸",
      "description": "狡黠調皮的狐狸瞇眼，帶著白紅狐耳與幸運御神籤。"
    },
    "ronin_wandering": {
      "name": "流浪草帽浪人",
      "description": "在寬邊竹編斗笠下，冷靜半閉的堅毅凝視。"
    },
    "taiko_drummer": {
      "name": "祭典太鼓節奏",
      "description": "爆發的祭典熱情，帶著扭結的祭典頭帶與雙鼓棒！"
    },
    "maiko_sakura": {
      "name": "京都髮簪舞者",
      "description": "優雅的和服領口、花朵髮簪髮飾與彩繪折扇。"
    },
    "onsen_relax": {
      "name": "溫泉放鬆毛巾",
      "description": "幸福的蒸氣朦朧睡意微笑，頭上折著白色毛巾，拿著抹茶。"
    },
    "ramen_yatai": {
      "name": "屋台拉麵大師",
      "description": "令人垂涎的星星目光，戴著可愛的拉麵碗徽章與筷子！"
    },
    "daruma_luck": {
      "name": "金色幸運達摩",
      "description": "帶來好運的凌厲幸運眉，帶著祭典燈籠。"
    },
    "tengu_wind": {
      "name": "山間天狗精靈",
      "description": "調皮的山間精靈，帶著紅色鬼面吊飾與神聖的風扇。"
    },
    "sushi_chef_edo": {
      "name": "江戶壽司工匠",
      "description": "整潔的扭結頭帶、和服領口與新鮮鮭魚壽司拼盤！"
    },
    "idol_center": {
      "name": "舞台中央明星偶像",
      "description": "閃耀的星光眼睛、閃爍的皇冠、緞帶與發光的演唱會麥克風！"
    },
    "rock_shredder": {
      "name": "電音搖滾速彈手",
      "description": "狂野的搖滾明星眨眼，戴著星星墨鏡，拿著燃燒的深紅電吉他！"
    },
    "dj_club_spin": {
      "name": "霓虹轉盤 DJ",
      "description": "律動的節拍微笑，戴著工作室 DJ 耳機，拿著黑膠唱片。"
    },
    "symphony_maestro": {
      "name": "大管弦樂團指揮家",
      "description": "精緻的音樂姿態，戴著指揮帽、蝴蝶結，拿著指揮棒。"
    },
    "violin_virtuoso": {
      "name": "月光小提琴家",
      "description": "深情的閉眼表情，演奏著拋光的木製小提琴。"
    },
    "jazz_trumpeter": {
      "name": "午夜爵士銅管",
      "description": "流暢的深情律動，戴著深色墨鏡、貝雷帽，拿著金色小號！"
    },
    "fan_wotagei": {
      "name": "超級粉絲螢光棒",
      "description": "愛心眼的偶像支持者，大聲歡呼，拿著發光的雙色螢光棒！"
    },
    "karaoke_diva": {
      "name": "流行卡拉 OK 巨星",
      "description": "盡情高歌，戴著愛心形眼鏡，拿著無線麥克風！"
    },
    "lofi_chill": {
      "name": "低傳真讀書節奏",
      "description": "昏昏欲睡的平靜氛圍，戴著舒適的耳機，拿著冒著熱氣的咖啡杯。"
    },
    "drum_punk": {
      "name": "車庫龐克鼓手",
      "description": "叛逆的獠牙笑容、臉頰 OK 繃、尖刺髮夾與鼓棒。"
    },
    "boba_lover": {
      "name": "黑糖珍珠奶茶粉絲",
      "description": "臉頰鼓起，吸著珍珠奶茶，戴著可愛的珍珠奶茶杯帽子！"
    },
    "french_baker": {
      "name": "巴黎可頌麵包師",
      "description": "溫暖愉快的微笑、莓果貝雷帽、圍裙與酥脆的金色法棍！"
    },
    "cafe_barista": {
      "name": "拉花咖啡師",
      "description": "迷人的咖啡廳眨眼，戴著綠色咖啡師遮陽帽、圍裙，拿著拿鐵杯。"
    },
    "patissier_sweet": {
      "name": "草莓蛋糕甜點師",
      "description": "充滿愛心的眼睛，用奶油緞帶與打蛋器裝飾甜點。"
    },
    "icecream_summer": {
      "name": "冰淇淋雙球舀取員",
      "description": "神清氣爽的開心吐舌，舔著高聳的雙球冰淇淋甜筒！"
    },
    "pizza_party": {
      "name": "起司披薩之夜",
      "description": "興奮的起司笑容，拿著熱騰騰的融化義大利香腸披薩切片！"
    },
    "matcha_master": {
      "name": "儀式抹茶主人",
      "description": "平靜的傳統待客之道，奉上泡沫細膩的宇治抹茶。"
    },
    "onigiri_picnic": {
      "name": "晨間野餐飯糰",
      "description": "匆忙的晨間吐司式可愛嘴型，大口咬著海苔飯糰！"
    },
    "taiyaki_festival": {
      "name": "甜蜜鯛魚燒點心",
      "description": "流口水的開心閃爍眼睛，拿著溫暖的金色魚形鯛魚燒。"
    },
    "takoyaki_grill": {
      "name": "大阪章魚燒翻面手",
      "description": "自豪的滋滋作響主廚瞇眼，用煎鍋翻著熱騰騰的章魚燒！"
    },
    "neko_black_cat": {
      "name": "午夜貓耳",
      "description": "調皮的貓瞇眼、鬍鬚、鈴鐺項圈與毛線球玩具！"
    },
    "usagi_bunny": {
      "name": "蓬鬆粉彩兔子",
      "description": "可愛的垂耳兔耳、害羞的紅潤腮紅與草莓緞帶。"
    },
    "panda_bamboo": {
      "name": "愛睏竹子熊貓",
      "description": "昏昏欲睡的可愛眼睛，穿著圓圓的熊貓連帽衫，抱著舒適的枕頭。"
    },
    "frog_rainy": {
      "name": "雨天青蛙",
      "description": "開朗的圓圓青蛙連帽衫，拿著巨大的綠色葉子雨傘保持乾燥！"
    },
    "shiba_inu": {
      "name": "忠誠柴犬連帽衫",
      "description": "興奮跳動的小狗眼睛，穿著蓬鬆的金色柴犬連帽衫！"
    },
    "bear_honey": {
      "name": "溫暖蜂蜜泰迪熊",
      "description": "甜蜜的泰迪熊連帽衫、柔和雀斑與一罐滴著蜜的蜂蜜！"
    },
    "penguin_chilly": {
      "name": "極地寒冷企鵝",
      "description": "圓圓可愛的企鵝連帽衫，圍著冬季圍巾，拿著會吱吱叫的黃色橡皮鴨！"
    },
    "dino_chomp": {
      "name": "小咬咬恐龍",
      "description": "在尖刺綠色恐龍連身裝中，兇猛又可愛的露齒恐龍吼叫！"
    },
    "bumble_bee": {
      "name": "嗡嗡蜂蜜蜜蜂",
      "description": "發光的好奇眼睛、雙圓頭天線與甜蜜的金色蜂蜜罐。"
    },
    "sleepy_pajama": {
      "name": "午夜星星睡衣",
      "description": "舒適的半睡微笑，雲朵睡眠眼罩推到頭上，抱著蓬鬆枕頭！"
    },
    "sprout_chill": {
      "name": "平靜葉芽",
      "description": "禪意寧靜的閉眼微笑，頭頂有一株新鮮的小綠葉芽。"
    },
    "arctic_parka": {
      "name": "北極探險家派克大衣",
      "description": "毛邊探險連帽衫上的雪鏡，拿著黃銅雙筒望遠鏡。"
    },
    "safari_ranger": {
      "name": "叢林探險偵察員",
      "description": "在遮陽帽下好奇的偵察眼睛，透過雙筒望遠鏡窺視。"
    },
    "cowboy_sheriff": {
      "name": "狂野西部警長塔科",
      "description": "狡黠瞇眼的對峙凝視，戴著寬邊牛仔帽與金色星星徽章！"
    },
    "deep_diver": {
      "name": "深淵水肺潛水員",
      "description": "冒泡的睜大水下驚奇眼睛，戴著潛水面罩，拿著寶藏金幣！"
    },
    "angler_fisher": {
      "name": "港灣碼頭釣魚者",
      "description": "耐心的平靜笑容，戴著草編遮陽帽，釣竿已拋向大海！"
    },
    "santa_holiday": {
      "name": "冬季聖誕老人庫羅",
      "description": "快樂的紅潤臉頰聖誕老人微笑，留著蓬鬆的鬍子鬍鬚，拿著禮物盒！"
    },
    "halloween_pumpkin": {
      "name": "驚悚南瓜燈籠",
      "description": "調皮的驚悚可愛傑克南瓜燈笑容，提著不給糖就搗蛋的桶子！"
    },
    "spring_botanist": {
      "name": "春天草原花藝師",
      "description": "溫柔燦爛的微笑，戴著編織花冠，拿著新鮮花束。"
    },
    "autumn_cozy": {
      "name": "秋季楓葉針織",
      "description": "溫暖舒適的眨眼，戴著針織毛帽，握著冒著熱氣的南瓜拿鐵！"
    },
    "mountaineer_peak": {
      "name": "登頂攀登者",
      "description": "在高山頂峰的迎風勝利笑容，拿著探險羅盤。"
    },
    "campfire_camper": {
      "name": "星空夜晚露營者",
      "description": "看著螢火蟲的敬畏眼睛，戴著溫暖的毛帽，拿著發光的燈籠。"
    },
    "aurora_voyager": {
      "name": "極光冰雪旅人",
      "description": "令人目眩的三稜鏡皇冠連帽探險家，拿著閃耀的北方水晶球！"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "漂流者",
      "perks": [
        "每日最高 30 枚虛擬金幣賺取上限",
        "2 種彈幕顏色（白色、天空藍）",
        "150 字留言限制"
      ]
    },
    "1": {
      "name": "踏浪者",
      "perks": [
        "每日 50 枚虛擬金幣賺取上限",
        "3 種彈幕顏色 + 300 字留言",
        "在庫羅商店解鎖頭像框"
      ]
    },
    "2": {
      "name": "珊瑚學者",
      "perks": [
        "每日 80 枚虛擬金幣賺取上限",
        "4 種彈幕顏色 + 霓虹光暈樣式",
        "500 字留言限制"
      ]
    },
    "3": {
      "name": "深海探險家",
      "perks": [
        "每日 120 枚虛擬金幣賺取上限",
        "5 種彈幕顏色 + 像素復古樣式",
        "800 字留言與額外吉祥物服裝"
      ]
    },
    "4": {
      "name": "深淵工匠",
      "perks": [
        "每日 175 枚虛擬金幣賺取上限",
        "6 種彈幕顏色 + 櫻花漸層樣式",
        "1,200 字留言 + 尊榮徽章光環"
      ]
    },
    "5": {
      "name": "光輝大師",
      "perks": [
        "每日 250 枚虛擬金幣賺取上限",
        "全部 7 種彈幕顏色 + 金色極光樣式",
        "1,600 字留言 + 解鎖全部庫羅商店階級"
      ]
    },
    "6": {
      "name": "海洋主權者",
      "perks": [
        "最高每日 400 枚虛擬金幣賺取上限",
        "主權者 Lv6 皇冠徽章與 2,000 字留言",
        "專屬皇冠極光吉祥物服裝資格"
      ]
    }
  },
  "checkinRewards": {
    "1": "第 1 天",
    "2": "第 2 天",
    "3": "第 3 天 + 凍結",
    "4": "第 4 天",
    "5": "第 5 天",
    "6": "第 6 天",
    "7": "第 7 天大獎"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "庫羅祭：櫻花浪潮",
      "description": "透過季節任務與期間限定的櫻花浪潮徽章，慶祝秋季動畫首播祭典！",
      "badgeText": "期間限定活動"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "每日港灣簽到",
      "description": "今天完成一次每日簽到連續紀錄。"
    },
    "mis_daily_watch3": {
      "title": "觀看 3 支影片",
      "description": "今天觀看 3 支不同的影片或短影音。"
    },
    "mis_daily_comment1": {
      "title": "留下貼心留言",
      "description": "今天在任一影片上至少發表 1 則留言。"
    },
    "mis_daily_share1": {
      "title": "分享一支影片",
      "description": "今天透過聊天或連結分享 1 支影片。"
    },
    "mis_weekly_watch10": {
      "title": "每週狂看探險家",
      "description": "在本週內觀看 10 支影片。"
    },
    "mis_weekly_comments5": {
      "title": "每週社群之聲",
      "description": "本週在庫羅影片上留下 5 則留言。"
    },
    "mis_weekly_follow2": {
      "title": "發現新創作者",
      "description": "本週追蹤 2 個頻道。"
    },
    "mis_once_first_follow": {
      "title": "第一位船員盟友",
      "description": "追蹤你的第一個庫羅影片創作者頻道。"
    },
    "mis_once_first_upload": {
      "title": "創作者出道",
      "description": "在工作室上傳你的第一支影片或 Short。"
    },
    "mis_seasonal_matsuri_watch": {
      "title": "祭典觀看馬拉松",
      "description": "在庫羅祭季節祭典期間觀看 5 支影片。"
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "第一道浪花",
      "description": "觀看你的第一支影片。"
    },
    "ach_watch_10": {
      "title": "動畫愛好者",
      "description": "總共觀看 10 支影片。"
    },
    "ach_watch_25": {
      "title": "系列馬拉松選手",
      "description": "總共觀看 25 支影片。"
    },
    "ach_watch_50": {
      "title": "御宅檔案管理員",
      "description": "總共觀看 50 支影片。"
    },
    "ach_min_30": {
      "title": "半小時潛水員",
      "description": "累積觀看 30 分鐘。"
    },
    "ach_min_120": {
      "title": "深流旅人",
      "description": "累積觀看 120 分鐘。"
    },
    "ach_cmt_1": {
      "title": "第一圈漣漪",
      "description": "發表你的第一則留言。"
    },
    "ach_cmt_10": {
      "title": "活躍評論者",
      "description": "發表 10 則留言。"
    },
    "ach_cmt_30": {
      "title": "傳說守護者",
      "description": "發表 30 則留言。"
    },
    "ach_follow_1": {
      "title": "船員新兵",
      "description": "追蹤 1 個頻道。"
    },
    "ach_follow_5": {
      "title": "圈子支持者",
      "description": "追蹤 5 個頻道。"
    },
    "ach_follow_12": {
      "title": "創作者贊助人",
      "description": "追蹤 12 個頻道。"
    },
    "ach_share_1": {
      "title": "訊號彈",
      "description": "分享 1 支影片。"
    },
    "ach_share_10": {
      "title": "浪潮廣播員",
      "description": "分享 10 支影片。"
    },
    "ach_contrib_1": {
      "title": "聲音與詩篇盟友",
      "description": "有 1 個社群字幕或配音獲得核准。"
    },
    "ach_contrib_5": {
      "title": "大師在地化公會",
      "description": "有 5 個社群字幕或配音獲得核准。"
    },
    "ach_up_1": {
      "title": "首次首播",
      "description": "上傳 1 支影片到工作室。"
    },
    "ach_up_5": {
      "title": "崛起導演",
      "description": "上傳 5 支影片。"
    },
    "ach_up_15": {
      "title": "工作室傳奇",
      "description": "上傳 15 支影片。"
    },
    "ach_like_5": {
      "title": "掌聲火花",
      "description": "你的影片獲得 5 個讚。"
    },
    "ach_like_25": {
      "title": "眾人最愛",
      "description": "你的影片獲得 25 個讚。"
    },
    "ach_like_100": {
      "title": "備受讚譽的作者",
      "description": "你的影片獲得 100 個讚。"
    },
    "ach_str_3": {
      "title": "穩定潮汐",
      "description": "達成 3 天簽到連續紀錄。"
    },
    "ach_str_7": {
      "title": "每週錨點",
      "description": "達成 7 天簽到連續紀錄。"
    },
    "ach_str_14": {
      "title": "不斷的洋流",
      "description": "達成 14 天簽到連續紀錄。"
    },
    "ach_str_30": {
      "title": "永恆旅人",
      "description": "達成 30 天簽到連續紀錄。"
    },
    "ach_lvl_2": {
      "title": "珊瑚晉升",
      "description": "達到等級 2（珊瑚學者）。"
    },
    "ach_lvl_4": {
      "title": "深淵飛升",
      "description": "達到等級 4（深淵工匠）。"
    },
    "ach_lvl_6": {
      "title": "海洋主權者",
      "description": "達到最高等級 6。"
    },
    "ach_mis_1": {
      "title": "賞金新手",
      "description": "領取 1 個任務獎勵。"
    },
    "ach_mis_10": {
      "title": "任務大師",
      "description": "領取 10 個任務獎勵。"
    },
    "ach_coins_200": {
      "title": "珍珠收集者",
      "description": "終身賺取 200 枚虛擬金幣。"
    },
    "ach_coins_1000": {
      "title": "沉沒寶庫",
      "description": "終身賺取 1,000 枚虛擬金幣。"
    },
    "ach_cos_1": {
      "title": "第一件裝飾品",
      "description": "從庫羅商店擁有 1 件裝飾品。"
    },
    "ach_cos_5": {
      "title": "庫羅時尚達人",
      "description": "擁有 5 件裝飾品。"
    },
    "ach_seasonal_sakura_wave": {
      "title": "櫻花浪潮先驅",
      "description": "在庫羅祭：櫻花浪潮期間獲得的期間限定徽章。"
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "潮汐青色頭像框",
      "description": "為你的頭像加上發光的深海青色邊框。"
    },
    "frame_sakura": {
      "name": "櫻花盛開頭像框",
      "description": "柔和的櫻花粉靛漸層頭像光環。"
    },
    "frame_cyber_gold": {
      "name": "陽光君主頭像框",
      "description": "尊榮的金色賽博光暈頭像框。"
    },
    "frame_aurora": {
      "name": "極光矩陣頭像框",
      "description": "翠綠與電光青色的極光微光。"
    },
    "theme_obsidian": {
      "name": "黑曜波浪主題",
      "description": "個人檔案上俐落的深藍色強調背景。"
    },
    "theme_sakura_night": {
      "name": "櫻花夜幕主題",
      "description": "櫻花黃昏卡片強調色。"
    },
    "theme_abyss_neon": {
      "name": "深淵霓虹網格",
      "description": "電光水藍紫色地平線光暈。"
    },
    "danmu_neon_glow": {
      "name": "霓虹光暈彈幕",
      "description": "為你的飛越彈幕加上俐落的賽博光暈。"
    },
    "danmu_pixel_retro": {
      "name": "像素街機彈幕",
      "description": "俐落的復古街機描邊彈幕樣式。"
    },
    "danmu_sakura_gradient": {
      "name": "櫻花漸層彈幕",
      "description": "雙色粉藍天空彈幕書法。"
    },
    "danmu_gold_aurora": {
      "name": "金色極光彈幕",
      "description": "尊榮的燦爛金色彈幕樣式。"
    },
    "pack_kuro_party": {
      "name": "庫羅派對貼圖包",
      "description": "解鎖派對與星光留言貼圖。"
    },
    "pack_sakura_chibi": {
      "name": "櫻花 Q 版貼圖",
      "description": "解鎖花朵與安可留言貼圖。"
    },
    "item_streak_freeze": {
      "name": "連續簽到凍結水晶",
      "description": "若你錯過 1 天，可保護你的每日簽到連續紀錄。"
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "自訂吉祥物",
      "subtitle": "為塔科換上 115 套獨特主題服裝與表情。",
      "badge": "吉祥物"
    },
    "sticker_pack": {
      "title": "貼圖包",
      "subtitle": "110 組生動貼圖包，適用於影片留言串。",
      "badge": "貼圖"
    },
    "consumable": {
      "title": "實用道具",
      "subtitle": "125 件連續簽到護盾、經驗藥水與每日實用道具。",
      "badge": "道具"
    },
    "danmaku_style": {
      "title": "彈幕樣式",
      "subtitle": "105 種漂浮霓虹、復古與極光彈幕樣式。",
      "badge": "彈幕"
    },
    "profile_theme": {
      "title": "個人檔案主題",
      "subtitle": "120 種氛圍個人檔案卡片背景與光暈配色。",
      "badge": "主題"
    },
    "avatar_frame": {
      "title": "頭像框",
      "subtitle": "105 款燦爛光環邊框，適用於個人檔案與排行榜。",
      "badge": "頭像框"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "經驗藥水",
      "effect": "加速觀看與任務經驗值獲得"
    },
    "coin_magnet": {
      "name": "金幣磁鐵",
      "effect": "從每日活動中吸引額外虛擬金幣"
    },
    "streak_charm": {
      "name": "連續簽到護符",
      "effect": "以火焰熱度強化簽到動能"
    },
    "danmu_boost": {
      "name": "彈幕助推器",
      "effect": "提升即時留言在影片串流中的能見度"
    },
    "upload_turbo": {
      "name": "創作者渦輪",
      "effect": "強化工作室首播發行獎勵"
    },
    "premiere_pass": {
      "name": "首播門票",
      "effect": "在直播間帶來前排首播的興奮感"
    },
    "live_beacon": {
      "name": "舞台信標",
      "effect": "向主持人傳播充滿活力的直播支持漣漪"
    },
    "quest_scroll": {
      "name": "任務卷軸",
      "effect": "解鎖每日任務的俐落指引筆記"
    },
    "badge_polish": {
      "name": "徽章拋光劑",
      "effect": "為展示的個人檔案徽章增添儀式感光澤"
    },
    "aegis_core": {
      "name": "神盾核心",
      "effect": "緩衝連續港口簽到因延遲造成的影響"
    },
    "echo_amp": {
      "name": "音響擴大器",
      "effect": "調整聆聽室內的音軌清晰氛圍"
    },
    "archive_key": {
      "name": "寶庫鑰匙",
      "effect": "開啟精選收藏家寶庫，取得季節紀念品"
    },
    "lucky_pearl": {
      "name": "港口珍珠",
      "effect": "在獎勵寶箱中散發稀有的海洋好運"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "露珠",
      "duration": "30 分鐘衝刺"
    },
    "ripple": {
      "name": "漣漪",
      "duration": "1 小時場次"
    },
    "tide": {
      "name": "潮汐",
      "duration": "2 小時行程"
    },
    "pulse": {
      "name": "脈動",
      "duration": "4 小時時段"
    },
    "crest": {
      "name": "浪峰",
      "duration": "6 小時班次"
    },
    "surge": {
      "name": "湧浪",
      "duration": "12 小時時段"
    },
    "prism": {
      "name": "稜鏡",
      "duration": "完整 1 天"
    },
    "nova": {
      "name": "新星",
      "duration": "2 天"
    },
    "aurora": {
      "name": "極光",
      "duration": "3 天"
    },
    "sovereign": {
      "name": "君主",
      "duration": "7 天"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect}，在 {duration} 內提升 +{powerPct}%。",
  "danmuFamilies": {
    "laser": {
      "name": "雷射青色",
      "phrase": "超同步"
    },
    "hologram": {
      "name": "全息紫色",
      "phrase": "全息舞台"
    },
    "koi": {
      "name": "深紅錦鯉",
      "phrase": "祭典熱門"
    },
    "starburst": {
      "name": "星爆金色",
      "phrase": "安可全開"
    },
    "mech": {
      "name": "機甲 HUD",
      "phrase": "1 號機就緒"
    },
    "frost": {
      "name": "冰川薄荷",
      "phrase": "清澈透明"
    },
    "tempest": {
      "name": "暴風靛藍",
      "phrase": "風暴湧浪"
    },
    "ember": {
      "name": "夕陽餘燼",
      "phrase": "熾熱場景"
    },
    "lofi": {
      "name": "卡帶低傳真",
      "phrase": "放鬆 60幀／秒"
    },
    "prism": {
      "name": "稜鏡萊姆",
      "phrase": "完美循環"
    },
    "celestial": {
      "name": "天界玫瑰",
      "phrase": "星光聊天"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "串流",
      "desc": "俐落高對比膠囊滑動，適用於"
    },
    "surge": {
      "name": "湧浪",
      "desc": "俐落充滿活力的邊框條紋，專為"
    },
    "wave": {
      "name": "波浪",
      "desc": "絲滑雙色海洋掃動，承載"
    },
    "dash": {
      "name": "疾馳",
      "desc": "空氣動力速度線軌跡，突顯"
    },
    "burst": {
      "name": "爆發",
      "desc": "燦爛中央綻放徽章，放大"
    },
    "spark": {
      "name": "火花",
      "desc": "火花邊緣即時留言橫幅，呈現"
    },
    "ribbon": {
      "name": "緞帶",
      "desc": "發光祭典緞帶書法，呈現"
    },
    "flash": {
      "name": "閃光",
      "desc": "頻閃銳利首播亮點膠囊，呈現"
    },
    "drift": {
      "name": "漂移",
      "desc": "氛圍電影看板框架，以"
    },
    "echo": {
      "name": "君主回聲",
      "desc": "尊榮雙重光暈廣播名牌，呈現"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName} 彈幕",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower} 光暈字體。",
  "stickerUniverses": {
    "harbor": {
      "name": "港口船員",
      "chips": [
        "啊嗨！",
        "啟航！",
        "是的！"
      ]
    },
    "boba": {
      "name": "抹茶珍珠",
      "chips": [
        "啜飲！",
        "抹茶！",
        "好吃！"
      ]
    },
    "console": {
      "name": "復古街機",
      "chips": [
        "1UP！",
        "連擊！",
        "GGWP！"
      ]
    },
    "idol": {
      "name": "安可舞台",
      "chips": [
        "安可！",
        "焦點！",
        "太棒了！"
      ]
    },
    "cyber": {
      "name": "向量賽博",
      "chips": [
        "同步！",
        "Ping！",
        "加速！"
      ]
    },
    "kotatsu": {
      "name": "冬季暖桌",
      "chips": [
        "舒適！",
        "暖和！",
        "溫暖！"
      ]
    },
    "taiko": {
      "name": "祭典太鼓",
      "chips": [
        "咚！",
        "祭典！",
        "燃起來！"
      ]
    },
    "cosmos": {
      "name": "太空塔科",
      "chips": [
        "軌道！",
        "新星！",
        "曲速！"
      ]
    },
    "atelier": {
      "name": "像素工坊",
      "chips": [
        "素描！",
        "靈感！",
        "作畫！"
      ]
    },
    "dojo": {
      "name": "忍者道場",
      "chips": [
        "神速！",
        "疾馳！",
        "專注！"
      ]
    },
    "lofi": {
      "name": "雨天低傳真",
      "chips": [
        "放鬆！",
        "氛圍！",
        "節奏！"
      ]
    },
    "reef": {
      "name": "深淵珊瑚礁",
      "chips": [
        "水花！",
        "潛水！",
        "珍珠！"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "生動套組",
      "editionWords": [
        "喜悅",
        "眨眼",
        "嗨！"
      ],
      "desc": "解鎖動態留言小卡，適用於"
    },
    "moods": {
      "name": "每日心情",
      "editionWords": [
        "啜飲",
        "放鬆",
        "筆記"
      ],
      "desc": "靈感來自"
    },
    "trio": {
      "name": "Q 版三人組",
      "editionWords": [
        "三人組",
        "揮手",
        "可愛"
      ],
      "desc": "可愛的三徽章收藏貼圖，呈現"
    },
    "party": {
      "name": "觀看派對",
      "editionWords": [
        "爆米花",
        "觀看",
        "加入！"
      ],
      "desc": "首播與一起觀看的歡呼，展現"
    },
    "emotes": {
      "name": "即時表情",
      "editionWords": [
        "直播！",
        "聊天",
        "回聲"
      ],
      "desc": "俐落的即時聊天風格反應印章，適用於"
    },
    "stamps": {
      "name": "工匠印章",
      "editionWords": [
        "印章",
        "封印",
        "墨水"
      ],
      "desc": "風格化的創作者認可徽章，專為"
    },
    "cheers": {
      "name": "應援團",
      "editionWords": [
        "歡呼！",
        "揮手",
        "舉起"
      ],
      "desc": "來自"
    },
    "drops": {
      "name": "安可掉落",
      "editionWords": [
        "掉落！",
        "閃光",
        "安可"
      ],
      "desc": "收藏家安可版留言貼圖，適用於"
    },
    "deluxe": {
      "name": "豪華盒裝",
      "editionWords": [
        "皇冠",
        "燙金",
        "VIP"
      ],
      "desc": "招牌燙金邊豪華貼圖組，包含"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName} 系列。",
  "frameSeries": {
    "arcane": {
      "name": "奧術虹膜",
      "hue": "紫青微光"
    },
    "solaris": {
      "name": "日耀烈焰",
      "hue": "琥珀緋紅光芒"
    },
    "glacier": {
      "name": "冰川寒霜",
      "hue": "結晶冰藍"
    },
    "blossom": {
      "name": "桃花盛開",
      "hue": "花瓣玫瑰薄霧"
    },
    "jade": {
      "name": "翡翠燈籠",
      "hue": "發光翡翠玉石"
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
      "name": "深紅鬼怪",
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
      "desc": "以"
    },
    "orbit": {
      "name": "軌道",
      "desc": "雙軌道軌道邊框，分層呈現"
    },
    "prism": {
      "name": "稜鏡",
      "desc": "折射水晶切割邊框，散發"
    },
    "halo": {
      "name": "光暈",
      "desc": "柔和漫射發光光暈，以"
    },
    "vortex": {
      "name": "漩渦",
      "desc": "旋轉的深流邊緣，伴隨"
    },
    "filigree": {
      "name": "花絲",
      "desc": "精緻手工花絲鑲邊，鑲嵌"
    },
    "beacon": {
      "name": "信標",
      "desc": "港口燈塔信標光環，脈動"
    },
    "lattice": {
      "name": "格子",
      "desc": "精密幾何格子帶，由"
    },
    "sigil": {
      "name": "印記",
      "desc": "檔案管理員奧術印記光環，以"
    },
    "crown": {
      "name": "王冠",
      "desc": "君主階層王冠頭像框，以"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName} 頭像框",
  "frameItemDescTemplate": "{craftDesc} {hue}。",
  "themeBiomes": {
    "harbor": {
      "name": "月光港口",
      "region": "海岸燈籠碼頭"
    },
    "kagero": {
      "name": "陽炎舞台",
      "region": "工作室合成器聚光燈"
    },
    "polar": {
      "name": "極地尖塔",
      "region": "北極水晶尖塔"
    },
    "courtyard": {
      "name": "櫻花庭院",
      "region": "飄落櫻花花瓣"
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
      "name": "深紅鳥居",
      "region": "琥珀祭典神社階梯"
    },
    "vault": {
      "name": "黑曜寶庫",
      "region": "多面深色玄武岩廳堂"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "黃昏",
      "mood": "溫暖夕陽琥珀光暈"
    },
    "midnight": {
      "name": "午夜",
      "mood": "平靜午夜蔚藍光澤"
    },
    "aurora": {
      "name": "極光",
      "mood": "變幻翠綠天空緞帶"
    },
    "horizon": {
      "name": "地平線",
      "mood": "俐落寬螢幕黎明漸層"
    },
    "mirage": {
      "name": "海市蜃樓",
      "mood": "虹彩蒸汽波薄霧"
    },
    "glow": {
      "name": "脈動",
      "mood": "節奏霓虹輪廓光暈"
    },
    "frost": {
      "name": "霜",
      "mood": "霜凍藍寶石冰面光澤"
    },
    "prism": {
      "name": "稜鏡",
      "mood": "光譜分光折射"
    },
    "eclipse": {
      "name": "日蝕",
      "mood": "戲劇性日冕邊緣"
    },
    "sovereign": {
      "name": "天界",
      "mood": "尊榮鍍金星光氛圍"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName} 主題",
  "themeItemDescTemplate": "個人檔案背景融合 {region} 與 {mood}。",
  "checkinDayVisuals": {
    "1": "港口黎明 • 每週連續簽到的第一步",
    "2": "開闊天空草原 • 每日金幣與經驗值加成",
    "3": "北極冰川 • 第 3 天金幣與經驗值獎勵",
    "4": "稜鏡實驗室 • 遞增虛擬金幣獎勵",
    "5": "全息交響舞台 • 創作者與觀眾經驗值加成",
    "6": "極光夜空地平線 • 距離盛大之日僅一步之遙",
    "7": "海洋極光 • 盛大獎勵 +90 金幣與 +100 經驗值"
  },
  "levelTierVisuals": {
    "0": "起始地平線的開闊海浪",
    "1": "與你的船員一起探索明亮天空",
    "2": "發光幾何珊瑚礁建築",
    "3": "潛入結晶極地海溝深處",
    "4": "深淵全息交響樂廳",
    "5": "策展人精密光學星辰廳堂",
    "6": "極光下的海洋君主"
  },
  "shopVisualMap": {
    "frame_ocean": "俐落深海青色徽章光暈",
    "frame_sakura": "柔和黃昏櫻花光環",
    "frame_cyber_gold": "精密金色光學光暈",
    "frame_aurora": "翠綠極地極光微光",
    "theme_obsidian": "深黑曜冰川藍卡片",
    "theme_sakura_night": "紫色夜幕地平線主題",
    "theme_abyss_neon": "發光深淵幾何矩陣",
    "danmu_neon_glow": "全息霓虹彈幕光暈",
    "danmu_pixel_retro": "經典街機描邊彈幕樣式",
    "danmu_sakura_gradient": "流暢櫻花到天空彈幕書法",
    "danmu_gold_aurora": "極地天空上的燦爛金色光暈",
    "pack_kuro_party": "歡樂派對留言貼圖",
    "pack_sakura_chibi": "祭典 Q 版留言貼圖",
    "outfit_sailor_cap": "準備揚帆橫越開闊水域",
    "outfit_sakura_bow": "秋季櫻花緞帶造型",
    "outfit_cyber_visor": "來自 Vektor 實驗室的未來 AR 光學裝置",
    "outfit_oni_mask": "期間限定庫羅祭舞台面具",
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

export const zhTWServices = {
  "moods": {
    "chill": {
      "label": "放鬆",
      "tagline": "輕鬆的節奏，讓你卸下疲憊"
    },
    "hype": {
      "label": "熱血",
      "tagline": "高能量動作與衝勁"
    },
    "focus": {
      "label": "專注",
      "tagline": "深度工作與穩定專注"
    },
    "cozy": {
      "label": "溫馨",
      "tagline": "溫暖、令人安心的氛圍"
    },
    "emotional": {
      "label": "感人",
      "tagline": "真摯的故事與動人情節"
    },
    "funny": {
      "label": "搞笑",
      "tagline": "輕鬆喜劇與笑聲"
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
    "light_box": "亮色方框",
    "default": "預設"
  },
  "duetSupport": {
    "noMediaDevices": "此瀏覽器未提供相機／麥克風擷取功能（getUserMedia）。",
    "noMediaRecorder": "此瀏覽器不支援用於合唱錄製的 MediaRecorder。",
    "noCaptureStream": "此瀏覽器不支援用於合唱合成的 canvas.captureStream。"
  },
  "policyAntiHarassment": {
    "blocked": "你的帳號在該創作者的封鎖名單上，因此無法與其互動。",
    "mentionDisabled": "此使用者已啟用一鍵反騷擾功能，不接收 @ 提及。",
    "oneClickFollowedOnly": "受一鍵反騷擾保護（僅限已追蹤的帳號）。",
    "disabledAll": "此使用者已在訊息設定中停用此互動。",
    "followedOnly": "僅限此使用者追蹤的帳號（反騷擾設定）。"
  },
  "security": {
    "webAuthn": {
      "insecureContext": "網路驗證通行密鑰需要安全的 HTTPS 或 localhost 來源。",
      "unsupported": "此網頁檢視或瀏覽器不支援網路驗證。",
      "supported": "此裝置支援網路驗證通行密鑰。"
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA 金鑰已存在（本機用戶端執行環境）",
      "localLabel": "僅本機索引資料庫模式；無伺服器應用程式 Check 強制執行",
      "configuredDetail": "已設定 VITE_RECAPTCHA_SITE_KEY，而使用中的持續性儲存則在本機索引資料庫中執行，沒有遠端 Firebase 伺服器強制執行端點。",
      "localDetail": "庫羅影片在本機索引資料庫／網頁檢視模式下執行；此處不會由伺服器強制執行 Firebase 應用程式 Check 權杖。"
    },
    "checkup": {
      "passwordTitle": "密碼憑證",
      "passwordDescHasPwd": "帳號密碼以 PBKDF2 SHA-256 保護。",
      "passwordDescGoogle": "帳號透過谷歌登入，沒有本機密碼。",
      "passwordVerified": "已驗證",
      "passwordReview": "檢閱",
      "mfaTitle": "兩步驟驗證（時間型一次性密碼／通行密鑰）",
      "mfaDesc": "以 6 位數驗證碼或裝置通行密鑰保護登入與敏感操作。",
      "statusEnabled": "已啟用",
      "statusDisabled": "已停用",
      "recoveryTitle": "備用復原碼",
      "recoveryDesc": "若驗證器遺失，請保留一次性備用復原碼。",
      "recoveryRemaining": "剩餘 {count} 組",
      "sessionsTitle": "使用中工作階段衛生",
      "sessionsDesc": "撤銷超過 30 天未使用的過時或陌生裝置。",
      "sessionsClean": "乾淨",
      "sessionsStale": "{count} 個過時",
      "appLockTitle": "本機應用程式鎖定（個人識別碼）",
      "appLockDesc": "在背景執行或閒置一段時間後鎖定應用程式畫面。"
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "開放式 3D 電影、賽璐璐著色與骨架綁定",
    "demo_ch_2": "合成器場次、原聲帶與不插電演出",
    "demo_ch_3": "4K 野生動物、極光與太空紀錄片",
    "demo_ch_4": "4K 超高畫質、240 幀／秒慢動作與精密動態實驗室",
    "demo_ch_5": "4K 科幻、風景之旅與世界紀錄片"
  }
};

export const zhTWAnalytics = {
  "cards": {
    "geography": {
      "title": "地理分佈",
      "subtitle": "各區域觀眾占比",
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
      "label": "捷克"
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
      "label": "多明尼加"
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
      "label": "梵蒂岡"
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
   "in": {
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
      "label": "諾魯"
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
   "to": {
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
      "subtitle": "觀眾性別分佈",
      "rows": {
        "male": {
          "label": "男性"
        },
        "female": {
          "label": "女性"
        },
        "user_specified": {
          "label": "使用者自訂"
        }
      }
    },
    "traffic_sources": {
      "title": "觀眾如何找到此頻道",
      "subtitle": "主要流量取得來源",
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
      "subtitle": "用來觀看你頻道的裝置",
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
          "label": "平板"
        }
      }
    },
    "age": {
      "title": "年齡",
      "subtitle": "觀眾年齡層分佈",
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
      "title": "熱門字幕／CC 語言",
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
          "label": "亞拉姆語"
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
          "label": "齊切瓦語"
     },
     "cc_chb": {
          "label": "奇巴爾韋語"
     },
     "cc_zh-Hans": {
          "label": "中文（簡體）"
     },
     "cc_zh-TW": {
          "label": "中文（台灣）"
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
          "label": "達里語"
     },
     "cc_nl": {
          "label": "荷蘭語"
     },
     "cc_dz": {
          "label": "宗卡語"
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
          "label": "牙買加帕托瓦語"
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
          "label": "洛茲語"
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
          "label": "蓋丘亞語"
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
          "label": "斯瓦希里語"
     },
     "cc_ss": {
          "label": "史瓦濟語"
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
          "label": "東加語"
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
      "subtitle": "依追蹤狀態區分的觀看時間",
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
      "title": "回訪與新觀眾",
      "subtitle": "忠實觀眾留存與新觸及",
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
      "subtitle": "相對每日活動指數（0–100 分）",
      "peakBadge": "高峰：星期六（96）",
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
      "subtitle": "每 4 小時時段的相對觀看密度指數",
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
      "subtitle": "觀眾工作階段長度分佈",
      "peakBadge": "最佳區間：5–10 分鐘",
      "rows": {
        "under_1": {
          "label": "不到 1 分鐘",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3 分鐘",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5 分鐘",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10 分鐘",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20 分鐘",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "超過 20 分鐘",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "觀看頻率",
      "subtitle": "觀眾回來觀看的頻率",
      "rows": {
        "daily": {
          "label": "每天"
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
      "subtitle": "觀眾互動行為細分",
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
      "title": "觀眾所在地類型",
      "subtitle": "觀眾的地理環境",
      "rows": {
        "urban": {
          "label": "城市"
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
      "subtitle": "主要口說／選定語言（與字幕無關）",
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
          "label": "亞拉姆語"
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
          "label": "齊切瓦語"
     },
     "lang_chb": {
          "label": "奇巴爾韋語"
     },
     "lang_zh-Hans": {
          "label": "中文（簡體）"
     },
     "lang_zh-TW": {
          "label": "中文（台灣）"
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
          "label": "達里語"
     },
     "lang_nl": {
          "label": "荷蘭語"
     },
     "lang_dz": {
          "label": "宗卡語"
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
          "label": "牙買加帕托瓦語"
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
          "label": "洛茲語"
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
          "label": "蓋丘亞語"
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
          "label": "斯瓦希里語"
     },
     "lang_ss": {
          "label": "史瓦濟語"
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
          "label": "東加語"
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
  "peakActivityBadgeTemplate": "高峰：{label}（{value}）",
  "peakHourBadgeTemplate": "高峰：{range}"
};

export const zhTWUi = {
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
    limited: "限定",
  },
  profileMascotAvatars: {
    cheerful: "開朗塔科",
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
      update: "動態更新",
      sakuga: "作畫",
      music: "音樂",
      discussion: "討論",
      bts: "幕後花絮",
    },
    templates: {
      release: {
        label: "發行公告",
        text: "最新一集已經上線了！哪一幕最讓你起雞皮疙瘩？ #newrelease #anime",
      },
      tanya: {
        label: "問問粉絲",
        text: "本週最佳時刻或角色，你投給誰？在留言中分享你的想法！ #anime",
      },
      sakuga: {
        label: "作畫焦點",
        text: "逐格解析我們最喜歡的高潮場景，動作細節簡直不可思議！ #sakuga",
      },
      bts: {
        label: "幕後花絮",
        text: "進入最終算圖前，搶先看本週的製作過程！ #behindthescenes",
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
      critical: "嚴重（阻擋發佈）",
      warning: "警告（可忽略）",
      informational: "資訊",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "庫羅影片橫向電影開場",
    clip_synth_session: "合成器與現場工作室音訊場次",
    clip_elephants_reel: "機甲動畫與 3D 算圖精選",
    clip_sakura_concert: "庫羅祭夜間祭典精華",
    clip_glacier_expedition: "海洋與北極紀錄片",
    clip_vertical_short: "庫羅影片直式短片",
    clip_moon_tycho: "第谷月球隕石坑高畫質縮時攝影",
    clip_fractal_cube: "60幀／秒碎形立方體著色器模擬",
    clip_ocean_splash: "120幀／秒海浪慢動作",
    clip_short_cosplay: "庫羅影片角色服裝預告",
    clip_bbb_nest: "經典早晨動畫過場",
    clip_kangaroo_wild: "澳洲野生動物與自然短片",
  },
  studioPostingPicks: {
    pick_1: "庫羅祭祭典",
    pick_2: "工作室動畫短片",
    pick_3: "櫻花短片焦點",
  },
  studioShortsMode: {
    audioSakuraBeat: "櫻花浪潮低傳真",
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
    progress_not_working: "進度條無法使用",
    black_screen: "黑畫面",
    av_out_of_sync: "音訊／影片不同步",
    danmu_not_displayed: "彈幕未顯示",
    poor_quality: "影片畫質不佳",
  },
  reportReasons: {
    spam: "垃圾訊息或誤導內容",
    copyright: "版權侵權／重新上傳",
    harassment: "仇恨言論或騷擾",
    inappropriate: "成人內容／露骨暴力",
    other: "其他",
  },
  timelineReactions: {
    hype: "熱血",
    funny: "搞笑",
    amazed: "驚訝",
    moved: "感動",
    love: "喜愛",
    awesome: "超棒",
  },
  channelTabs: {
    home: "首頁",
    video: "影片",
    short: "短片",
    live: "直播",
    playlist: "播放清單",
    posts: "貼文",
  },
  downloadFilterTabs: {
    all: "全部",
    anime: "動畫",
    original: "原創",
    mv: "音樂影片與音樂",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "彈幕",
      Subtitle: "字幕",
      "60FPS": "60幀／秒",
      Download: "下載",
      PiP: "子母畫面",
      Account: "帳號",
    },
    categories: {
      "Account" : "帳號與個人檔案",
      "Watching videos": "播放與 60幀／秒",
      "Uploading videos": "創作者工作室",
      "Comments" : "留言與彈幕",
      "Security & privacy": "安全與隱私",
      "Technical issues": "錯誤與技術問題",
      " Other" : "其他",
    },
    topicSettingsMap: {
      "Video Playback": "播放設定",
      "Accessibility & Display": "無障礙設定",
      "Library & Offline": "下載設定",
      "Notifications & Digest": "通知設定",
      "Security & Privacy": "安全與隱私",
      "Anti-Harassment & Safety": "留言安全",
      "Time Management & Wellbeing": "數位健康",
      "Interaction & Community": "互動設定",
      "Account & Profile": "帳號設定",
      "Subscriptions & Feed": "動態設定",
      "Creator Studio": "開啟創作者工作室",
      "KuroShorts" : "開啟庫羅短影音",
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
     "Pacific/Tahiti": "大溪地 (GMT: -10)",
     "Pacific/Marquesas": "馬克薩斯 (GMT: -9:30)",
     "America/Anchorage": "安克拉治 (GMT: -9)",
     "America/Juneau": "朱諾 (GMT: -9)",
     "America/Metlakatla": "梅特拉卡特拉 (GMT: -9)",
     "America/Nome": "諾姆 (GMT: -9)",
     "America/Sitka": "錫特卡 (GMT: -9)",
     "America/Yakutat": "雅庫塔特 (GMT: -9)",
     "Pacific/Gambier": "甘比爾 (GMT: -9)",
     "America/Los_Angeles": "洛杉磯 (GMT: -8)",
     "America/Tijuana": "提華納 (GMT: -8)",
     "America/Vancouver": "溫哥華 (GMT: -8)",
     "Pacific/Pitcairn": "皮特肯 (GMT: -8)",
     "America/Boise": "波夕 (GMT: -7)",
     "America/Cambridge_Bay": "劍橋灣 (GMT: -7)",
     "America/Ciudad_Juarez": "華雷斯城 (GMT: -7)",
     "America/Dawson": "道森 (GMT: -7)",
     "America/Dawson_Creek": "道森溪 (GMT: -7)",
     "America/Denver": "丹佛 (GMT: -7)",
     "America/Edmonton": "愛德蒙頓 (GMT: -7)",
     "America/Fort_Nelson": "納爾遜堡 (GMT: -7)",
     "America/Hermosillo": "埃莫西約 (GMT: -7)",
     "America/Inuvik": "伊努維克 (GMT: -7)",
     "America/Mazatlan": "馬薩特蘭 (GMT: -7)",
     "America/Phoenix": "鳳凰城 (GMT: -7)",
     "America/Whitehorse": "懷特霍斯 (GMT: -7)",
     "America/Bahia_Banderas": "巴伊亞班德拉斯 (GMT: -6)",
     "America/Belize": "貝里斯 (GMT: -6)",
     "America/Chicago": "芝加哥 (GMT: -6)",
     "America/Chihuahua": "奇瓦瓦 (GMT: -6)",
     "America/Costa_Rica": "哥斯大黎加 (GMT: -6)",
     "America/El_Salvador": "薩爾瓦多 (GMT: -6)",
     "America/Guatemala": "瓜地馬拉 (GMT: -6)",
     "America/Indiana/Knox": "諾克斯 (GMT: -6)",
     "America/Indiana/Tell_City": "特爾城 (GMT: -6)",
     "America/Managua": "馬納瓜 (GMT: -6)",
     "America/Matamoros": "馬塔莫羅斯 (GMT: -6)",
     "America/Menominee": "梅諾米尼 (GMT: -6)",
     "America/Merida": "梅里達 (GMT: -6)",
     "America/Mexico_City": "墨西哥城 (GMT: -6)",
     "America/Monterrey": "蒙特雷 (GMT: -6)",
     "America/North_Dakota/Beulah": "比尤拉 (GMT: -6)",
     "America/North_Dakota/Center": "森特 (GMT: -6)",
     "America/North_Dakota/New_Salem": "新塞勒姆 (GMT: -6)",
     "America/Ojinaga": "奧希納加 (GMT: -6)",
     "America/Rankin_Inlet": "蘭金灣 (GMT: -6)",
     "America/Regina": "雷吉納 (GMT: -6)",
     "America/Resolute": "雷索盧特 (GMT: -6)",
     "America/Swift_Current": "斯威夫特卡倫特 (GMT: -6)",
     "America/Tegucigalpa": "特古西加爾巴 (GMT: -6)",
     "America/Winnipeg": "溫尼伯 (GMT: -6)",
     "Pacific/Galapagos": "加拉巴哥 (GMT: -6)",
     "America/Bogota": "波哥大 (GMT: -5)",
     "America/Cancun": "坎昆 (GMT: -5)",
     "America/Detroit": "底特律 (GMT: -5)",
     "America/Eirunepe": "埃魯內佩 (GMT: -5)",
     "America/Grand_Turk": "大特克 (GMT: -5)",
     "America/Guayaquil": "瓜亞基爾 (GMT: -5)",
     "America/Havana": "哈瓦那 (GMT: -5)",
     "America/Indiana/Indianapolis": "印第安納波利斯 (GMT: -5)",
     "America/Indiana/Marengo": "馬倫戈 (GMT: -5)",
     "America/Indiana/Petersburg": "彼得堡 (GMT: -5)",
     "America/Indiana/Vevay": "維維 (GMT: -5)",
     "America/Indiana/Vincennes": "文森斯 (GMT: -5)",
     "America/Indiana/Winamac": "威納馬克 (GMT: -5)",
     "America/Iqaluit": "伊卡盧伊特 (GMT: -5)",
     "America/Jamaica": "牙買加 (GMT: -5)",
     "America/Kentucky/Louisville": "路易維爾 (GMT: -5)",
     "America/Kentucky/Monticello": "蒙蒂塞洛 (GMT: -5)",
     "America/Lima": "利馬 (GMT: -5)",
     "America/New_York": "紐約 (GMT: -5)",
     "America/Panama": "巴拿馬 (GMT: -5)",
     "America/Port-au-Prince": "太子港 (GMT: -5)",
     "America/Rio_Branco": "里奧布蘭科 (GMT: -5)",
     "America/Toronto": "多倫多 (GMT: -5)",
     "Pacific/Easter": "復活節島 (GMT: -5)",
     "America/Barbados": "巴貝多 (GMT: -4)",
     "America/Boa_Vista": "博阿維斯塔 (GMT: -4)",
     "America/Campo_Grande": "大坎普 (GMT: -4)",
     "America/Caracas": "卡拉卡斯 (GMT: -4)",
     "America/Cuiaba": "庫亞巴 (GMT: -4)",
     "America/Glace_Bay": "格雷斯灣 (GMT: -4)",
     "America/Goose_Bay": "鵝灣 (GMT: -4)",
     "America/Guyana": "蓋亞那 (GMT: -4)",
     "America/Halifax": "哈利法克斯 (GMT: -4)",
     "America/La_Paz": "拉巴斯 (GMT: -4)",
     "America/Manaus": "瑪瑙斯 (GMT: -4)",
     "America/Martinique": "馬丁尼克 (GMT: -4)",
     "America/Moncton": "蒙克頓 (GMT: -4)",
     "America/Porto_Velho": "波多韋柳 (GMT: -4)",
     "America/Puerto_Rico": "波多黎各 (GMT: -4)",
     "America/Santo_Domingo": "聖多明哥 (GMT: -4)",
     "America/Thule": "圖勒 (GMT: -4)",
     "Atlantic/Bermuda": "百慕達 (GMT: -4)",
     "America/St_Johns": "聖約翰 (GMT: -3:30)",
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
     "America/Fortaleza": "福塔雷薩 (GMT: -3)",
     "America/Maceio": "馬塞約 (GMT: -3)",
     "America/Miquelon": "密克隆 (GMT: -3)",
     "America/Montevideo": "蒙特維多 (GMT: -3)",
     "America/Paramaribo": "巴拉馬利波 (GMT: -3)",
     "America/Punta_Arenas": "蓬塔阿雷納斯 (GMT: -3)",
     "America/Recife": "累西腓 (GMT: -3)",
     "America/Santarem": "聖塔倫 (GMT: -3)",
     "America/Santiago": "聖地牙哥 (GMT: -3)",
     "America/Sao_Paulo": "聖保羅 (GMT: -3)",
     "Antarctica/Palmer": "帕爾默 (GMT: -3)",
     "Antarctica/Rothera": "羅瑟拉 (GMT: -3)",
     "Atlantic/Stanley": "史丹利 (GMT: -3)",
     "America/Noronha": "諾羅尼亞 (GMT: -2)",
     "America/Nuuk": "努克 (GMT: -2)",
     "America/Scoresbysund": "斯科斯比松 (GMT: -2)",
     "Atlantic/South_Georgia": "南喬治亞 (GMT: -2)",
     "Atlantic/Azores": "亞速爾 (GMT: -1)",
     "Atlantic/Cape_Verde": "維德角 (GMT: -1)",
     "Africa/Abidjan": "阿必尚 (GMT: +0)",
     "Africa/Bissau": "比索 (GMT: +0)",
     "Africa/Monrovia": "蒙羅維亞 (GMT: +0)",
     "Africa/Sao_Tome": "聖多美 (GMT: +0)",
     "America/Danmarkshavn": "丹馬克沙文 (GMT: +0)",
     "Antarctica/Troll": "特羅爾 (GMT: +0)",
     "Atlantic/Canary": "加那利 (GMT: +0)",
     "Atlantic/Faroe": "法羅 (GMT: +0)",
     "Atlantic/Madeira": "馬德拉 (GMT: +0)",
     "Europe/Dublin": "都柏林 (GMT: +0)",
     "Europe/Lisbon": "里斯本 (GMT: +0)",
     "Europe/London": "倫敦 (GMT: +0)",
     "Africa/Algiers": "阿爾及爾 (GMT: +1)",
     "Africa/Casablanca": "卡薩布蘭加 (GMT: +1)",
     "Africa/Ceuta": "休達 (GMT: +1)",
     "Africa/El_Aaiun": "阿尤恩 (GMT: +1)",
     "Africa/Lagos": "拉哥斯 (GMT: +1)",
     "Africa/Ndjamena": "恩將納 (GMT: +1)",
     "Africa/Tunis": "突尼斯 (GMT: +1)",
     "Europe/Andorra": "安道爾 (GMT: +1)",
     "Europe/Belgrade": "貝爾格勒 (GMT: +1)",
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
     "Africa/Johannesburg": "約翰尼斯堡 (GMT: +2)",
     "Africa/Juba": "朱巴 (GMT: +2)",
     "Africa/Khartoum": "喀土穆 (GMT: +2)",
     "Africa/Maputo": "馬布多 (GMT: +2)",
     "Africa/Tripoli": "的黎波里 (GMT: +2)",
     "Africa/Windhoek": "溫荷克 (GMT: +2)",
     "Asia/Beirut": "貝魯特 (GMT: +2)",
     "Asia/Famagusta": "法馬古斯塔 (GMT: +2)",
     "Asia/Gaza": "加薩 (GMT: +2)",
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
     "Asia/Tbilisi": "提比里斯 (GMT: +4)",
     "Asia/Yerevan": "葉里溫 (GMT: +4)",
     "Europe/Astrakhan": "阿斯特拉罕 (GMT: +4)",
     "Europe/Samara": "薩馬拉 (GMT: +4)",
     "Europe/Saratov": "薩拉托夫 (GMT: +4)",
     "Europe/Ulyanovsk": "烏里揚諾夫斯克 (GMT: +4)",
     "Indian/Mauritius": "模里西斯 (GMT: +4)",
     "Asia/Kabul": "喀布爾 (GMT: +4:30)",
     "Antarctica/Mawson": "莫森 (GMT: +5)",
     "Antarctica/Vostok": "東方 (GMT: +5)",
     "Asia/Almaty": "阿拉木圖 (GMT: +5)",
     "Asia/Aqtau": "阿克套 (GMT: +5)",
     "Asia/Aqtobe": "阿克托別 (GMT: +5)",
     "Asia/Ashgabat": "阿什哈巴德 (GMT: +5)",
     "Asia/Atyrau": "阿特勞 (GMT: +5)",
     "Asia/Dushanbe": "杜尚別 (GMT: +5)",
     "Asia/Karachi": "喀拉蚩 (GMT: +5)",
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
     "Asia/Bishkek": "比斯凱克 (GMT: +6)",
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
     "Asia/Taipei": "台北 (GMT: +8)",
     "Asia/Ulaanbaatar": "烏蘭巴托 (GMT: +8)",
     "Australia/Perth": "伯斯 (GMT: +8)",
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
     "Australia/Brisbane": "布里斯本 (GMT: +10)",
     "Australia/Lindeman": "林德曼 (GMT: +10)",
     "Pacific/Guam": "關島 (GMT: +10)",
     "Pacific/Port_Moresby": "莫士比港 (GMT: +10)",
     "Australia/Adelaide": "阿德雷德 (GMT: +10:30)",
     "Australia/Broken_Hill": "布羅肯希爾 (GMT: +10:30)",
     "Antarctica/Macquarie": "麥夸里 (GMT: +11)",
     "Asia/Magadan": "馬加丹 (GMT: +11)",
     "Asia/Sakhalin": "薩哈林 (GMT: +11)",
     "Asia/Srednekolymsk": "中科雷姆斯克 (GMT: +11)",
     "Australia/Hobart": "荷巴特 (GMT: +11)",
     "Australia/Lord_Howe": "豪勳爵島 (GMT: +11)",
     "Australia/Melbourne": "墨爾本 (GMT: +11)",
     "Australia/Sydney": "雪梨 (GMT: +11)",
     "Pacific/Bougainville": "布干維爾 (GMT: +11)",
     "Pacific/Efate": "埃法特 (GMT: +11)",
     "Pacific/Guadalcanal": "瓜達康納爾 (GMT: +11)",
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
    comments: "Comments",
    mentions: "Mentions",
    subscriptions: "追蹤中",
  },
  rewardsTabs: {
    overview: "Check-In",
    missions: "Missions",
    badges: "Badges",
  },
  seriesWatchlistLabels: {
    watching: "Watching",
    plan_to_watch: "Plan to Watch",
    completed: "Completed",
    dropped: "Dropped",
  },
  settingsRootSections: {
    account: "Account & Wellbeing",
    alerts: "Notifications & Messaging",
    preferences: "Preferences & Playback",
    support: "Support & Policies",
  },
  shopPage: {
    categories: {
      all: "全部",
      mascot_outfit: "Outfits",
      avatar_frame: "Frames",
      profile_theme: "Themes",
      danmaku_style: "彈幕",
      sticker_pack: "Stickers",
      consumable: "Utility Items",
    },
    sortOptions: {
      featured: "Featured",
      price_asc: "Low Price",
      price_desc: "High Price",
      rarity: "Top Rarity",
    },
    mascotExpressions: {
      happy: "Happy",
      excited: "Excited",
      angry: "Angry",
      sad: "Sad",
      love: "喜愛",
      winking: "Wink",
      surprised: "Shocked",
      scared: "Scared",
      sleeping: "Sleepy",
      "thumbs-up": "Nice",
      costume: "Default",
    },
    frameBackdrops: {
      void: "Dark",
      ocean: "Ocean",
      sakura: "Sakura",
    },
  },
  shortsFeedbackIssues: {
    stutter: "Video stuttering / buffering",
    audioSync: "音訊不同步",
    blurry: "影片畫質模糊",
    subtitles: "字幕不相符",
    buttons: "按鈕沒有反應",
    layout: "螢幕版面問題",
  },
} as const;

export const zhTWSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "已上傳：Big Buck Bunny 4K 60fps — Blender 開源動畫電影。",
      timeAgo: "16 小時前",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "已上傳：快速動態測試 240 幀／秒與原生 120 幀／秒基準測試。",
      timeAgo: "5 小時前",
    },
    n3: {
      author: "為您推薦",
      title: "為您推薦",
      message: "極光縮時攝影 — 北方綠色天空 1080p",
      timeAgo: "35 分鐘前",
    },
    n4: {
      author: "為您推薦",
      title: "為您推薦",
      message: "Hyperbubble — 給聖誕節的合成器 [官方音樂錄影帶高畫質]",
      timeAgo: "7 小時前",
    },
    n5: {
      author: "你收到 6 個讚",
      title: "你收到 6 個讚",
      message: "\"60 幀／秒動畫細節超級清晰！\"在 Big Buck Bunny 4K 上",
      timeAgo: "2 小時前",
    },
    n6: {
      author: "庫羅影片系統",
      title: "庫羅影片更新 v1.1.7",
      message: "4K 與 240 幀／秒影片目錄及多視窗支援現已啟用！",
      timeAgo: "4 小時前",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "回覆了您的留言：\"完全同意，Spring 森林場景美極了！\"",
      timeAgo: "1 天前",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "在留言中提及您：\"@takokuro 快看看這個 240 幀／秒示範\"",
      timeAgo: "2 天前",
    },
    welcome: {
      senderName: "庫羅影片系統",
      title: "歡迎來到庫羅影片！",
      message: "你的創作者帳號已就緒。探索個人檔案功能、數據分析，並上傳你最棒的作品。",
    },
  },
  simulatedNotifications: {
    justNow: "剛剛",
    uploadSintel: "已上傳: Sintel 1080p Blender 開源電影評測!",
    mentionFractal: "在留言中提及您：\"@takokuro 快看看這個新的 4K 50 幀／秒分形！\"",
    premiereWildlife: "開始 4K 60幀／秒首播：世界野生動物紀錄片",
    likedSynth: "喜歡了您的留言：\"Hyperbubble 類比合成器音色太棒了\"",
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
    forYou: "為你推薦",
    receivedLikes: "你收到 {count} 個讚",
    dailyDigest: "每日摘要",
    weeklyDigest: "每週摘要",
    digestSummary: "摘要總覽",
    digestSuffix: "摘要",
    digestCount: "{cadence} 摘要：{count} 則更新",
    updatesFromChannels: "來自 {channels} 個頻道的 {count} 則更新（{cadence}）。",
    noNewUpdates: "{cadence} 摘要沒有新更新（{period}）。",
    uploadedPrefix: "已上傳：",
    mentionedPrefix: "在留言中提及你：",
    repliedPrefix: "回覆了你的留言：",
    likedPrefix: "喜歡了你的留言：",
    premierePrefix: "開始 4K 60幀／秒首播：",
    summaryUpdates: "這份摘要中有 {count} 則更新。",
  },
  eqPresets: {
    flat: "平坦",
    anime_ost: "動畫原聲帶",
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
    "Accessibility & Display": "無障礙與顯示",
    "Account & Profile": "帳號與個人檔案",
    "Anti-Harassment & Safety": "反騷擾與安全",
    "Technical Support": "技術支援",
    "Interaction & Community": "互動與社群",
    "Security & Privacy": "安全性與隱私",
    "Clips" : "短片",
    "Clips, Notes & X-Ray": "短片、筆記與 X光",
    "Library & Offline": "媒體庫與離線",
    "KuroShorts" : "庫羅短影音",
    "Subscriptions & Feed": "訂閱與動態",
    "Time Management & Wellbeing": "時間管理與身心健康",
    "Getting Started & Navigation": "新手入門與導覽",
    "Study Mode": "學習模式",
    "Study Mode, Series & Circles": "學習模式、系列與圈子",
    "My KuroCoin & Monetization": "我的庫羅幣與營利",
    "Notifications & Digest": "通知與摘要",
    "Video Playback": "影片播放",
    "Search & Personalization": "搜尋與個人化",
    "Creator Studio": "創作者工作室",
  },
  seedUsers: {
    adminBio: "庫羅影片官方平台管理員。負責維護社群安全與穩定。",
    creatorBio: "庫羅影片官方創作者頻道。每週六發布優質內容！",
    modBio: "庫羅影片社群版主。",
    viewerBio: "重度動畫迷與忠實的庫羅影片觀眾。",
  },
  demoSeed: {
    deletingProgress: "正在 {collection} 中刪除示範文件…",
    deletingMediaProgress: "正在清理 Storage /demo/ 中的媒體檔案…",
    deletingDone: "完成！已刪除 {deletedDocs} 份文件與 {deletedFiles} 個 /demo/ 檔案。",
    chapterIntro: "開場與簡介",
    chapterMain: "主要場景",
    chapterOutro: "總結與結尾",
    danmakuSmooth: "原生 {quality} • {fps} 幀／秒串流超順暢！",
    danmakuSync: "音訊與畫面完美同步！",
    pinnedComment: "官方開放授權 {quality}（{fps} 幀／秒）串流 — 立即順暢播放！",
    demoGenerationAborted: "示範資料產生已取消。",
    preparingUsers: "正在準備示範觀眾帳號 {index}/{total}：{name}",
    preparingChannels: "正在準備示範頻道 {index}/{total}：{name}",
    preparingVideos: "正在準備影片 {index}/{total}：{title}…",
    preparingShorts: "正在準備短影音 {index}/{total}：{title}…",
    preparingBanners: "正在準備精選橫幅與示範播放清單…",
    fillDone: "完成！{videos} 部 16:9 開放原始碼影片與 {shorts} 部短影音已可觀看。",
    playlistTitle: "免版權影片合集：4K 60幀／秒、240幀／秒與動畫",
    playlistDesc: "精選開放原始碼 Blender 4K 影片、240 幀／秒動態基準測試、CC-BY 音樂錄影帶與自然探索播放清單。",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — CC-BY 開源電影",
      b1Subtitle: "觀看 Blender 基金會 3D 動畫，以超高畫質 4K 60 幀／秒或省流量 360p 播放。",
      b2Title: "音樂區：Hyperbubble 合成器音樂錄影帶與 CC-BY 演出",
      b2Subtitle: "欣賞官方創用 CC 類比合成器音樂錄影帶，音質清晰。",
      b3Title: "240 幀／秒動態實驗室與 4K 世界風景",
      b3Subtitle: "用原生 240 幀／秒串流、4K 50 幀／秒分形與全高畫質極光來測試播放器。",
    },
  },
  demoVtt: {
    welcome: "歡迎來到庫羅影片：{title}",
    opening: "開場片段，畫面構圖清晰、音訊均衡。",
    mainScene: "正在呈現與播放準確同步的主要場景。",
    motionClarity: "留意動作清晰度、色彩分級與流暢的場景轉換。",
    adaptivePlayback: "自適應播放讓字幕與每個時間戳記緊密對齊。",
    switchTracks: "隨時從字幕選單切換示範音軌或人工智慧翻譯。",
    closing: "即將進入結尾片段與重點摘要。",
    thanks: "感謝你在庫羅影片觀看 {title}。",
  },
  stage11Seed: {
    serAzureSynopsis: "一位賽博龐克海洋探險家深入沉沒的高塔遺跡，尋回失落的世界記憶碎片。",
    serSakuraSynopsis: "一部音樂動畫影集，講述電子合成器製作人雙人組將傳統旋律與現代節奏融合的故事。",
    ssnAzure1Synopsis: "深入第一個深淵區域的起點。",
    ssnAzure2Synopsis: "在 8,000 公尺深處的高塔核心對決。",
    epAz101Title: "藍色海洋之門",
    epAz101Synopsis: "Kuro 解開第一座海洋高塔的封印，發現神祕的人聲訊號。",
    epAz102Title: "玻璃迴廊的迴響",
    epAz102Synopsis: "與水下迴廊守護者的初次相遇。",
    epAz201Title: "霓虹反應爐的覺醒",
    epAz201Synopsis: "帶著全新導航系統與雙重挑戰，進入第二季。",
    epSk101Title: "澀谷的第一個音符",
    epSk101Synopsis: "黃昏時分的首次屋頂舞台演出。",
    relAzEp3Title: "深層洋流交響曲",
    relSkEp2Title: "春夜共鳴",
    relAzEp4Title: "海溝盡頭的光",
    reqJaNote: "需要完整日文字幕，並配合開場對白時間。",
    reqIdNote: "第 2 集傳說旁白需要印尼語配音。",
    ievDecisionTitle: "Azure 高塔十字路口",
    ievDecisionPrompt: "請為下一幕選擇潛水路線：",
    ievChoiceCorridor: "進入玻璃迴廊 (0:14)",
    ievChoiceReactor: "潛入霓虹反應爐 (0:02)",
    ievQuizTitle: "海洋傳說問答",
    ievQuizPrompt: "深 Azure 高塔內的主要能源是什麼？",
    ievQuizExplanation: "藍色共鳴核心維持著深海壓力的穩定。",
    ievQuizChoiceA: "藍色共鳴核心",
    ievQuizChoiceB: "紅色火山水晶",
    ievQuizChoiceC: "南方雲端渦輪",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "第 02 集「Starlight Journey」幕後花絮：夕陽天空著色與霓虹輝光燈光現已進入最終合成。謝謝大家的耐心等候！",
      createdAt: "2小時前",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "光影漸層看起來栩栩如生！等不及正式發布了。",
          time: "1小時前",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "合成團隊也會推出幕後解析嗎？",
          time: "42分鐘前",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "請幫我們選出本月底在庫羅影片推出的特別企劃！獲勝的選項下週就會直接與工作室團隊進入製作。",
      createdAt: "1天前",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura — 木吉他混音音樂錄影帶", votes: 540 },
        { id: "opt2", label: "與動畫團隊的現場問答", votes: 315 },
        { id: "opt3", label: "3D 角色骨架綁定解析", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "投給木吉他混音音樂錄影帶了！原版我已經重播好多次了。",
          time: "18小時前",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "「Neo Tokyo Dream」的背景配樂與片頭曲典藏，現已以母帶音質直接在頻道播放清單中上架。",
      createdAt: "4天前",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "低音母帶處理與氛圍音墊用耳機聽起來清澈透亮。",
          time: "3天前",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "和社群一起突破 1,000 位追蹤者了！每一則留言、每一份回饋與每一份支持，都推動著我們堅持獨立動畫品質。",
      createdAt: "1週前",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "恭喜達成里程碑！請繼續為動畫社群創作。",
          time: "5天前",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "我們正在為經典劇集典藏準備全新的多語言字幕支援。請在下方留下您想要新增的語言需求或詞彙修正。",
      createdAt: "2週前",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "印尼文與日文雙行字幕對學習超有幫助！",
          time: "1週前",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    daysShortEn: ["週日", "週一", "週二", "週三", "週四", "週五", "週六"],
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
      "欸嘿嘿嘿～好癢！(⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "Kuro 愛您！♡ ( ˶ˆᗜˆ˵ ) ♡",
      "謝謝您摸摸我！( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "開心！(≧▽≦)♡",
      sad: "難過…(╥﹏╥)",
      scared: "嚇到了！(⊙д⊙)",
      angry: "氣呼呼！(ง •̀_•́)ง",
      jealous: "吃醋了！(¬_¬')",
      love: "滿滿的愛！ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "Super hyped! ヽ(>∀<☆)ノ",
      winking: "Winking! (｡•̀ᴗ-)✧",
      thinking: "Pondering anime... (￣ω￣;)",
      "thumbs-up": "Awesome! (๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["No Effect", "Kuro HUD", "Sakura Frame", "Studio Vignette"],
  },
  videos: zhTWVideos,
  legal: zhTWLegal,
  zones: zhTWZones,
  settingsSchema: zhTWSettingsSchema,
  helpTopics: zhTWHelpTopics,
  catalogs: zhTWCatalogs,
  services: zhTWServices,
  analytics: zhTWAnalytics,
  ui: zhTWUi,
} as const;

export const zhTWDynamic: Record<string, string> = {
  welcomeUser: "歡迎，{使用者名稱}",
  videosAvailable: "{count} 部影片可用",
  downloadedFile: "已下載 {fileName}",
  externalLinkWarning: "你即將離開 {brand} 前往第三方網站。在輸入個人資訊或密碼前，請確認你信任該網域。",
  channelNoVideosInCategory: "在「{category}」中找不到影片。",
  memoriesWatchedYearsAgoOne: "{channelName} • {yearsAgo} 年前觀看",
  memoriesWatchedYearsAgoOther: "{channelName} • {yearsAgo} 年前觀看",
  memoriesYearsAgoGroupOne: "{yearsAgo} 年前（{year}）",
  memoriesYearsAgoGroupOther: "{yearsAgo} 年前（{year}）",
  memoriesYearsAgoHeaderOne: "{yearsAgo} 年前 • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} 年前 • {year}",
  memoriesItemCountOne: "{count} 則回憶",
  memoriesItemCountOther: "{count} 則回憶",
  wantTo: "想要{resolvedAction}嗎？",
  stepOf3AccountPersonalization: "第 {step} 步，共 3 步：帳號個人化",
  copiedToClipboard: "{label} 已複製到剪貼簿",
  views: "{formattedViews} 次觀看",
  followers: "{formattedSubs} 位追蹤者",
  posts: "{channelTitle} 的貼文",
  postsBy: "{channelTitle} 的貼文",
  voted: "已投票：{label}",
  inviteCodeCopied: "邀請碼 {inviteCode} 已複製！",
  approved: "{displayName} 已核准。",
  roleChangedTo: "角色已變更為 {nextRole}。",
  feedUrlCopied: "{format} 摘要網址已複製",
  xmlFileDownloaded: "{format} XML 檔案已下載",
  subscribeRssOrAtomFor: "訂閱 {targetTitle} 的資訊聚合或 Atom",
  rssAtomFeed: "{targetTitle} 的資訊聚合與 Atom 摘要",
  totalPublicItems: "公開項目總數：{totalItems}",
  xmlPreview: "XML 預覽（{format}）",
  downloadXml: "下載 .{format}.xml",
  opmlImportFollowedDuplicateFailed: "訂閱清單匯入：已追蹤 +{subscribedCount}、重複 {duplicateCount}、失敗 {failedCount}",
  xxeAntiSsrfValidationActiveMax: "XXE 與反 SSRF 驗證已啟用 • 每次匯入最多 {value1} 個大綱",
  extraOutlinesExceededTheLimitAnd: "另有 {truncatedCount} 個大綱超過 {maxLimit} 上限，已略過。",
  confirmImportChannels: "確認匯入（{readyCount} 個頻道）",
  importResultSucceededDuplicateFailed: "匯入結果：{subscribedCount} 個成功 • {duplicateCount} 個重複 • {failedCount} 個失敗",
  retryFailedItems: "重試 {retryableFailedItemsCount} 個失敗項目",
  guides: "{helpTopicsCount} 篇指南",
  searchFromHelpGuidesEG: "從 {helpTopicsCount} 篇說明指南搜尋（例如 4K、字幕、帳號、下載）…",
  tryChangingYourSearchKeywordOr: "試著更換搜尋關鍵字，或從 {helpTopicsCount} 個可用主題中選擇另一個類別。",
  showAll: "顯示全部（{helpTopicsCount}）",
  steps: "{stepsCount} 個步驟",
  loadMoreRemaining: "載入更多（還剩 {visibleCount} 則）",
  kidsProfileCreated: "兒童個人檔案「{kidsName}」已建立！",
  uploading: "上傳中 {bannerProgress}%",
  links: "{linksCount} 個連結",
  swappedWith: "已將「{keyName}」與「{conflictLabel}」交換。",
  shortcutUpdatedTo: "快速鍵已更新為「{keyName}」",
  lowContrast1451: "對比度偏低（{contrast}:1 < 4.5:1 WCAG AA）。",
  securityScore100: "安全分數：{score}/100",
  activeSessions: "使用中的工作階段（{sessionsCount}）",
  youCanChangeYourNicknameAgain: "你可以在 {cooldownDaysLeft} 天後再次變更暱稱。",
  cooldownNoteD: "冷卻期備註：{cooldownDaysLeft} 天",
  saveDateOfBirthAs: "要將出生日期儲存為「{value1}」嗎？",
  avgMinDaily: "平均每天 {avgMinutes} 分鐘",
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
  muted: "{authorName} 已靜音。",
  blocked: "{authorName} 已封鎖。",
  postIn: "在 {circleName} 發文",
  imageAttachments9: "圖片附件（{totalImages}/9）",
  pollOptions5: "投票選項（{pollOptionsCount}/5）",
  option: "選項 {value1}",
  attachScene: "附加場景 {value1}",
  scene: "場景 {value1}",
  startAt: "從 {formattedTs} 開始",
  experimentStatusUpdated: "實驗狀態已更新（{action}）。",
  passedWithNoCriticalIssuesWarning: "通過，無重大問題（{warning} 則警告）",
  aspectResolutionContrastHeuristicsOverlapCps: "長寬比 / 解析度 / 對比啟發式 + 重疊與 {subtitleMaxCpsWarn} CPS 上限",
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
  captionValidationCuesMaxChSec: "字幕驗證：{cuesCount} 個提示 • 最高 {maxCps} 字/秒",
  orAutoGenerateAiSubtitlesIn: "或以 {WORLD_LANGUAGESCount}+ 種語言自動產生人工智慧字幕：",
  generateAiSubtitles: "產生人工智慧字幕（{value1}）",
  lines: "{linesCount} 行",
  previewS: "於 {value1} 秒預覽",
  tipUploadRepeatedlyToAddUp: "提示：重複上傳可新增至多 {WORLD_LANGUAGESCount}+ 種語言，或一次選取多個檔案（副檔名如 ",
  tipAddVideoVersionsInUp: "提示：新增至多 {WORLD_LANGUAGESCount}+ 種語言的影片版本，或一次上傳多個檔案。",
  attachedTracks: "已附加音軌（{tracksCount}）",
  deleteTrack: "刪除音軌 {label}",
  uploadThumbnailsForUpToViewer: "為至多 {WORLD_LANGUAGESCount}+ 種觀眾語言上傳縮圖（選填）",
  uploadYourOwnCustomThumbnailImages: "為每種語言上傳你自己的自訂縮圖（至多 {WORLD_LANGUAGESCount}+ 種全球語言）。動態消息與播放器中的縮圖會自動配合觀眾的應用程式或裝置語言。",
  addLanguageThumbnailAttached: "新增語言縮圖（已附加 {entriesCount} 張）",
  replaceThumbnailImage: "取代縮圖（{selectedLang}）",
  thumbnailTranslations: "縮圖翻譯（{entriesCount}）",
  replaceImage: "取代 {langCode} 圖片",
  deleteThumbnailTranslation: "刪除 {langCode} 的縮圖翻譯",
  noActiveWebhookIsSubscribedTo: "沒有使用中的 webhook 訂閱 {eventType}。",
  webhookSDelivered: "已傳送 {delivered} 個 webhook。",
  uploading_2: "上傳中 {value1}%…",
  isLiveNow: "{hostName} 正在直播！",
  visibilityUpdatedForVideos: "已更新 {selectedIdsCount} 部影片的可見度",
  zoneUpdatedForVideos: "已更新 {selectedIdsCount} 部影片的專區",
  videosDeleted: "已刪除 {selectedIdsCount} 部影片",
  select: "選取 {title}",
  deleteText: "刪除 {title}",
  commentsOnYourVideos: "你影片上的留言（{commentsCount}）",
  danmakuOnYourVideos: "你影片上的彈幕（{danmakuListCount}）",
  yourPlaylists: "你的播放清單（{playlistsCount}）",
  deletePlaylist: "刪除播放清單 {title}",
  communityPosts: "社群貼文（{postsCount}）",
  seriesCreated: "系列「{title}」已建立！",
  seasonAdded: "已新增第 {nextNum} 季！",
  seasonTitle: "第 {value1} 季標題",
  remixFrom: "混音自 {value1}{title}{value3}",
  audioSpeedX: "音訊：{selectedAudioTitle}（{artist}）• 速度 {speedMultiplier}x",
  remixOf: "混音自 {title}",
  shortsDurationSeconds15To180: "短影音長度 {durationLimitSec} 秒（15 至 180 秒）",
  uploadIsReadyToEditDetails: "上傳「{title}」已可編輯詳細資訊",
  uploadSPausedTapResumeTo: "{interruptedCount} 次上傳已暫停。點選「繼續」以接續已儲存的區塊。",
  languageThumbnailReadyToSave: "語言縮圖（{langCode}）已可儲存",
  languageThumbnailsReadyToSave: "{addedCount} 張語言縮圖已可儲存",
  thumbnailTranslationRemoved: "已移除縮圖翻譯（{langCode}）",
  playlistCreated: "播放清單「{title}」已建立",
  trackAdded: "{type} 音軌「{label}」已新增",
  lyricsTrackSaved: "歌詞音軌「{label}」已儲存！",
  audioDescription: "口述影像 {langDisplay}",
  signLanguage: "手語 {langDisplay}",
  multiLanguageTracksAdded: "已新增 {createdListCount} 條多語言 {type} 音軌",
  aiSubtitlesGenerated: "人工智慧字幕（{label}）已產生",
  more: "{value1}（另有 +{value2}）",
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
  cardPublishedToXRay: "卡片「{title}」已發布至 X光！",
  endSecondsMaxS: "結束（秒，最多 {value1} 秒）",
  activeChapters: "使用中的章節（{mergedChaptersCount}）",
  communitySuggestions: "社群建議（{pendingOrOtherCount}）",
  playlistCreatedVideoSaved: "播放清單「{title}」已建立並儲存影片！",
  scanWithAPhoneCameraTo: "用手機相機掃描即可直接開啟影片{value1}。",
  sendReaction: "傳送 {label} 反應",
  capacityParticipantsMinToTalk: "容量 {previewCount}/{VOICE_ROOM_MAX_PEERS} 人（至少 {VOICE_ROOM_MIN_PEERS} 人才能說話）",
  microphone: "麥克風 {value1}",
  waitingForOtherParticipantsToJoin: "正在等待其他參與者加入（活躍通話至少需要 {VOICE_ROOM_MIN_PEERS} 人）。",
  doneDemoVideosShortsCreated: "完成！已建立 {createdVideos} 部示範影片與 {createdShorts} 部短影音。",
  demoDocsFilesDeleted: "已刪除 {deletedDocs} 份示範文件與 {deletedFiles} 個檔案。",
  feedbackStatusUpdatedTo: "意見回饋狀態已更新為「{nextStatus}」。",
  videoPublished: "影片「{title}」已發布！",
  olderDemoVideosDetectedPress: "偵測到 {demoStatus} 部較舊的示範影片。請按下 ",
  filterShopItems: "篩選 {gShopItemsCount} 件商店商品…",
  unfollowed: "已取消追蹤 {channelTitleText}",
  following: "正在追蹤 {channelTitleText}",
  playing: "播放中：{title}",
  playingShort: "播放短影音中：{title}",
  videoDownloadedPToOfflineLibrary: "影片已下載（{effectivePx}p）至離線媒體庫！",
  membersOwner: "{membersCount} 位成員 • #{topicTag} • 擁有者：{ownerName}",
  shareAPostIn: "在 {name} 分享貼文…",
  writeAMessageSlowModeS: "撰寫訊息（慢速模式 {slowModeSec} 秒）…",
  roomCreated: "聊天室 #{name} 已建立！",
  circleCreated: "圈子「{name}」已建立！",
  membersPosts: "{membersCount} 位成員 • {postsCount} 則貼文 • #{topicTag}",
  likeClip: "喜歡短片 {title}",
  shareClip: "分享短片 {title}",
  deleteClip: "刪除短片 {title}",
  removedFromOfflineStorage: "「{title}」已從離線儲存空間移除",
  playingAllOfflineVideosVideos: "正在播放所有離線影片（{filteredVideosCount} 部影片）",
  offlineSuggestionsMatchingYourQualityPreference: "符合你畫質偏好的離線建議（{effectiveDownloadPx}p）",
  allOfflineVideosWillBeRemoved: "此裝置上的所有 {videosCount} 部離線影片（{totalUsedFormatted}）將從本機儲存空間移除。",
  noTopicsMatchedTryAnotherKeyword: "沒有符合「{searchQuery}」的主題。試試其他關鍵字、瀏覽所有指南，或使用下方聯絡表單。",
  browseAllTopics: "瀏覽所有主題（{helpTopicsCount}）",
  browseAllKurotubeHelpGuides: "瀏覽全部 {helpTopicsCount} 篇庫羅影片說明指南",
  exploreFullscreenDirectoryWithCategoryFilters: "使用 {helpCategoriesCount} 個類別篩選與即時搜尋，探索全螢幕目錄",
  reportSavedRefThankYou: "檢舉已儲存（編號：{submittedTicketRef}）。謝謝！",
  guideSteps: "{stepsCount} 個指南步驟",
  step: "步驟 {step}：{title}",
  relatedTopicsIn: "{value1} 中的相關主題",
  noNonDemoActivityHistoryYet: "{year} 尚無非示範活動紀錄。觀看原創上傳影片、建立短片或儲存筆記，即可自動填滿你的庫羅年度回顧。",
  versionUpdated: "版本 {value1} • 更新於 {value2}",
  memoriesFromPastYearS: "來自過去 {groupsCount} 年的 {totalItems} 則回憶",
  noMemoriesForYet: "尚無 {monthDayLabel} 的回憶",
  noMemoriesInThisCategoryFor: "此類別中尚無 {monthDayLabel} 的回憶。",
  memoryCardPreview: "回憶卡片預覽 {year}",
  blocked_2: "{name} 已封鎖。",
  notificationsFromMuted: "來自「{author}」的通知已靜音",
  channelRuleForUpdated: "{author} 的頻道規則已更新。",
  noNotificationsFoundFor: "找不到「{searchKeyword}」的通知。",
  muteNotifications: "靜音 {author} 的通知",
  hiddenVideos: "隱藏影片（{vaultVideoIdsCount}）",
  hiddenPlaylists: "隱藏播放清單（{vaultPlaylistIdsCount}）",
  backTo: "回到 {backLabel}",
  duetFrom: "來自 {originalChannelName} 的合拍",
  comments: "留言（{commentsCount}）",
  maximumSourceResolution: "最高來源解析度（{sourceWidth}×{sourceHeight}）",
  selectVideoFor: "為 {label} 選取影片",
  pause: "暫停 {label}",
  unmute: "取消靜音 {label}",
  speed: "速度 {label}",
  mascotAnimation: "吉祥物動畫 {value1}",
  expressionSelected: "已選取表情：{expr}",
  postsDiscussingThisTopic: "有 {postsCount} 則貼文正在討論此主題",
  noPostsYetFor: "尚無 #{cleanTag} 的貼文",
  beTheFirstToStartA: "成為第一個以 #{cleanTag} 開始討論的人。",
  limitM: "上限 {dailyLimitMinutes} 分鐘",
  dailyLimitOfMinutesReachedToday: "今天已達到每日上限 {dailyLimitMinutes} 分鐘。建議稍作休息。",
  gentleReminderAfterExceedingDailyDuration: "超過每日時長（{dailyLimitMinutes} 分鐘）後的溫和提醒",
  kuroBreakReminderMin: "庫羅休息提醒（{breakIntervalMinutes} 分鐘）",
  switchedTo: "已切換至 @{使用者名稱}（{role}）",
  role: "角色 @{使用者名稱} -> {newRole}",
  deleteDocument: "刪除文件 {path} 嗎？",
  collectionIsEmpty: "集合「{activeCollection}」是空的。",
  inbox: "收件匣（{emailsCount}）",
  invalidTimestampOnLine: "第「{line}」行時間戳記無效。",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} 行超過閱讀速度閾值 {maxCpsThreshold} 字/秒（最高 {maxCps} 字/秒）。",
  aRequestForThisVideoAlready: "此影片已存在一個 {type} 申請（{cleanLang}）。",
  thisRequestIsCurrentlyBeingWorked: "此申請目前由 {value1} 處理中。",
  requestTimedOutAfterMs: "申請在 {timeoutMs} 毫秒後逾時",
  attemptLimitReachedDeliveryMovedTo: "已達嘗試上限（{maxAttempts}/{maxAttempts2}) — 傳送已移至死信狀態。",
  requiresAtLeastLevelToUnlock: "需要至少達到 {minLevel} 級才能解鎖此物品。",
  accountTemporarilyLockedDueToToo: "因失敗次數過多，帳號暫時鎖定。請在 {remainingMinutes} 分鐘後再試一次。",
  tooManyFailedAttemptsAccountLocked: "失敗次數過多。帳號已鎖定 {LOCKOUT_MINUTES} 分鐘。",
  incorrectPasswordRemainingAttempts: "密碼錯誤。剩餘嘗試次數：{attempts}",
  usernameIsAlreadyTakenPleaseChoose: "使用者名稱 @{使用者名稱} 已被使用。請選擇其他使用者名稱。",
  emailIsAlreadyRegisteredPleaseSign: "電子郵件 {email} 已註冊。請登入或使用其他電子郵件。",
  usernameIsAlreadyTaken: "使用者名稱 @{cleanUsername} 已被使用。",
  securityPolicyAccessDeniedOn: "[安全性政策] 已拒絕存取 {collection}:{action} - {message}",
  documentSizeKbExceedsTheKb: "文件大小（{value1} KB）超過 {maxDocumentSizeKb} KB 上限",
  roleDoesNotHavePermissionFor: "角色「{currentRole}」沒有執行「{action}」的權限",
  totpVerificationTemporarilyLockedMinUse: "時間型一次性密碼驗證暫時鎖定（{mins} 分鐘）。請使用通行金鑰或復原碼。",
  kurotubeReleaseScheduleForEpisode: "庫羅影片發布時程：{seriesTitle} 第 {episodeNumber} 集",
  repostedSPost: "轉發了 @{authorName} 的貼文",
  officialCommunityForFans: "{cleanName} 粉絲官方社群。",
  youAreMutedInThisCircle: "你在此圈子中被靜音（還剩 {mins} 分鐘）。",
  messageContainsABlockedWordIn: "訊息在此圈子中包含封鎖字詞（{value1}）。",
  slowModeEnabledSWaitS: "慢速模式已啟用（{slowModeSec} 秒）。請再等 {waitSec} 秒。",
  yourAppealWasApproved: "你的申訴已核准（{value1}）。",
  yourAccountIsCurrentlySuspendedSubmit: "你的帳號目前已停權（{value1}）。請在「申訴」分頁提交申訴。",
  pleaseSelectAValidFile: "請選取有效的 {value1} 檔案。",
  invalidTimezone: "無效的時區：{timezone}",
  uploadedBy: "{cleanTitle} — 由 {title} 上傳。",
  commentExceedsTheLevelCharacterLimit: "留言超過 {realLevel} 級字元上限（{cleanCount}/{maxChars} 字）。提升你的經驗值等級以撰寫更長的留言。",
  multiPartSeriesParts: "多集系列（{partDocsCount} 集）",
  endTimeSExceedsVideoDuration: "結束時間（{value1} 秒）超過影片長度（{value2} 秒）。",
  timeRangeOverlapsWithOtherCard: "時間範圍與其他 {overlappingCount} 張卡片重疊（{value2}）。",
  viewAllDetails: "查看全部 {totalCount} 項詳細資訊",
  playingAllVideos: "正在播放全部（{displayedVideosCount} 部影片）",
  videoDownloadedPToOfflineCollection: "影片已下載（{effectivePx}p）至離線收藏！",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} 小時",
  mAgo: "{mins} 分鐘前",
  hAgo: "{hrs} 小時前",
  dAgo: "{days} 天前",
  wAgo: "{weeks} 週前",
  moAgo: "{months} 個月前",
  helloEveryoneWelcomeToTheOfficial: "大家好！歡迎來到官方 {channelTitle} 社群空間。在此分享你的劇集構想或喜愛的主題吧！",
  seekS: "快轉 -/+ {doubleTapSeekSeconds} 秒",
  unlocked: "{unlockedCount}/{achievementsCount} 已解鎖",
  all: "全部（{achievementsCount}）",
  unlocked_2: "已解鎖（{unlockedCount}）",
  unlockedOn: "解鎖於 {unlockedDateText}",
  pinToProfileShowcase3: "釘選至個人檔案展示區（{showcasedIdsCount}/3）",
  day: "第 {day} 天",
  d: "D{day}",
  claimDayReward: "領取第 {activeDayNumber} 天獎勵",
  lvDanmaku: "Lv.{level} 彈幕！",
  previewColor: "預覽顏色 {hex}",
  missions: "{filteredMissionsCount} 個任務",
  switchedTo_2: "已切換至 {displayName}！",
  switchedToProfile: "已切換至個人檔案：{value1}",
  profilesInThisAccount: "此帳號中的個人檔案（{displayName}）",
  kuroRecommends: "庫羅推薦：「{title}」！",
  kuroMood: "庫羅心情：{next}",
  activeWatchSessionM: "使用中的觀看工作階段：{value1} 分鐘",
  pet: "摸摸（{petCount}）",
  levelExp: "{level} 級經驗值",
  enterPinForToUnlock: "輸入 {displayName} 的個人識別碼以解鎖",
  sLoopReadyToSave: "{durationSec} 秒循環（{extension}）已可儲存！",
  sMax5s: "{loopDuration} 秒（最長 5 秒）",
  recordingLoop: "錄製循環中… {value1}%",
  recordSLoop: "錄製 {loopDuration} 秒循環",
  save: "儲存 {extension}",
  sClipIsReadyToShare: "{spanSec} 秒短片（{value2} - {value3}）已可分享！",
  imageAttached: "{extBadge} 圖片已附加",
  revealAll: "顯示全部（{hiddenSpoilerCount}）",
  scheduledTimeCapsules: "已排程時光膠囊（{timeCapsulesCount}）",
  totalReplies: "共 {totalReplyCount} 則回覆",
  contributionSubmittedForCreatorReview: "{trackType} 投稿（{language}）已提交供創作者審核！",
  votedFor: "已投票給「{title}」",
  playReel: "播放 Reel（{playableClipsCount}）",
  clipByLikes: "{creatorName} 的短片 • {value2} 個讚",
  step_2: "步驟 {value1}",
  switchedToInstrumentalTrack: "已切換至伴奏音軌：{label}",
  totalEpisodes: "共 {episodesCount} 集",
  bookmarkLabelAt: "{value1} 的書籤標籤",
  selectColor: "選取顏色 {hex}",
  writeMarkdownNoteAtBoldCode: "在 {value1} 撰寫標記語言筆記…（**粗體**、`code`、- 清單）",
  qrCodeFor: "{title} 的行動條碼",
  by: "作者 {creatorName}",
  showingInfoAt: "正在顯示 {value1} 的資訊",
  infoCardsAcrossThisVideo: "此影片中有 {publishedCardsCount} 張資訊卡片",
  all_2: "全部（{publishedCardsCount}）",
  kFollowers: "{value1}K 位追蹤者",
  resume: "繼續播放 {resumeLabel}",
  watched: "已觀看 {progressPct}%",
  importCompletePlaylistsChannels: "匯入完成：+{importedPlaylists} 個播放清單、+{res} 個頻道",
  playlistCreated_2: "播放清單「{clean}」已建立！",
  releases: "{dayItemsCount} 個發布 • {value2}",
  noScheduledEpisodesFor: "尚無 {value1} 的排程劇集。",
  frameOwnedBonusCoins: "（已擁有外框：+{value1} 額外金幣）",
  dayCheckInCoinsExp: "第 {streakDays} 天簽到！+{rewardCoins} 金幣、+{rewardExp} 經驗值{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "任務已領取！+{rewardCoins} 金幣與 +{rewardExp} 經驗值",
  showcaseUpdated3: "展示區已更新（{nextCount}/3）",
  searchResults: "搜尋結果：「{query}」",
  resultsFoundAcrossTitleDescriptionTags: "找到 {totalCount} 筆結果（涵蓋標題、描述、標籤與頻道名稱）",
  rated10: "評分 {score}/10！",
  watchEp: "觀看第 {episodeNumber} 集",
  yourCurrentRating10: "你目前的評分：{score}/10",
  purchasedWithVirtualCoins: "已用虛擬金幣購買「{name}」！",
  activated: "已啟用「{itemTitle}」！{bonusSuffix}",
  collectionItems: "收藏：{size} / {all} 件物品",
  streakShieldXArmed: "連續簽到護盾：已武裝 {freezeReserveCount}x",
  activeX: "使用中 x{consumableQty}",
  armedX: "已武裝 x{consumableQty}",
  buyMoreX: "再購買（{consumableQty}x）",
  loadMoreRemaining_2: "載入更多（還剩 {displayedItemsCount} 則）",
  sentStickerX: "已傳送「{selectedLabel}」貼圖（{value2}x）",
  ownedX: "已擁有：{itemQty}x",
  active: "使用中（{badgeTag}）",
  useX: "使用（{itemQty}x）",
  youVeWatchedMinutesOfShorts: "你今天已觀看 {value1} 分鐘短影音（上限：{tmSettings} 分鐘）。",
  mobileDataActiveCappedAtP: "行動數據已啟用 • 上限為 {maxResolutionPx}p",
  intervalDEf: "間隔 {value1} 天 • EF {value2}",
  mViews: "{val}M 次觀看",
  kViews: "{val}K 次觀看",
  views_2: "{n} 次觀看",
  following_2: "正在追蹤 {title}！",
  unfollowed_2: "已取消追蹤 {title}",
  manage: "管理 {title}",
  dailyLimitOfMinReachedMin: "已達到每日上限 {dailyLimitMinutes} 分鐘（今天 {todayMinutes} 分鐘）。建議稍作休息。",
  playbackPreferencesRememberedFor: "已記住 {channelName} 的播放偏好",
  remotePlaybackReadyTapBelowTo: "遠端播放已就緒（{value1}）。點選下方以選擇目標螢幕。",
  savedOffline: "已離線儲存（{fileSizeFormatted}）",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} 則劇透彈幕已隱藏 • 顯示",
  fastReadCps: "快速閱讀 • {cueCps} 字/秒",
  skipped: "已略過 {label}",
  resumedFrom: "已從 {value1} 繼續",
  sleepTimerSetForMin: "睡眠定時器已設定為 {val} 分鐘",
  kuroAudioFxProfileSavedWeb: "庫羅 Audio FX：{preset}（已儲存設定檔；Web Audio EQ 已在本地串流上啟用）",
  kuroAudioFx: "庫羅 Audio FX：{preset}",
  subtitles_2: "字幕：{value1}",
  aiSubtitles: "人工智慧字幕：{code}",
  pathMap: "路徑地圖（{stepsCount}）",
  sendDanmuAt: "在 {value1} 傳送彈幕…",
  blocked_3: "{authorName} 已封鎖",
  muted_2: "{authorName} 已靜音",
  clippedByFromOriginalVideo: "由 {creatorName} 從原始影片剪輯",
  following_3: "正在追蹤 {title}",
  streamingOverCellularPEnableData: "正在透過行動網路串流（{maxResolutionPx}p）。在「設定」中啟用「節省數據」以節省行動數據。",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} 則訊息已保留供版主審核（S10-01）。",
  by_2: "作者 {contributorName}",
  reportTrack: "檢舉音軌 {label}",
  allZones: "所有專區（{ZONESCount}）",
  topZone: "熱門 {nameEn} 專區",
  zone: "{nameEn} 專區",
  seriesInZone: "{nameEn} 專區中的系列",
  circlesInZone: "{nameEn} 專區中的圈子",
  twoStepVerificationPassedWelcomeBack: "兩步驟驗證通過。歡迎回來，{displayName}！",
  signedInWithGoogleAs: "已使用谷歌帳號 {displayName} 登入！",
  welcomeBackToKurotube: "歡迎回到庫羅影片，{displayName}！",
  clipYouMadeFrom: "你從 {videoTitle} 製作的短片",
  favoriteClipFrom: "你最愛的 {videoTitle} 短片",
  badgeExp: "徽章 +{rewardExp} 經驗值",
  totalMemoriesSavedOnKurotube: "在庫羅影片上共儲存 {itemsCount} 則回憶",
  invalidIanaTimeZoneValidExample: "無效的 IANA 時區：「{nextTz}」。有效範例：Asia/Jakarta。",
  from: "{uniqueItemsCount} 個 {noun} 來自 {author}",
  noNewUpdatesForDigest: "{value1} 摘要沒有新更新（{periodKey}）。",
  updatesFromChannels: "{entriesCount} 則更新來自 {size} 個頻道（{value3}）。",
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
  clipsNotes: "{clipsCreatedCount} 個短片 • {notesSavedCount} 則筆記",
  views_3: "{views} 次觀看",
  mSubscribers: "{val}M 位訂閱者",
  kSubscribers: "{val}K 位訂閱者",
  subscribers: "{count} 位訂閱者",
  formatNotSupportedMedia: "不支援「{name}」格式。請使用 MP4、WebM、MOV、MKV 或 M4V。",
  fileZeroBytesMedia: "檔案「{name}」為 0 位元組或已損毀。",
  fileSizeExceedsLimitMedia: "「{name}」的大小（{size}）超過 {maxSize} 上傳上限。",
  fileAlreadyInQueueMedia: "大小相同的檔案「{name}」已在佇列中。",
  etaSecondsLeft: "還剩 {secs} 秒",
  etaMinsSecs: "{mins} 分鐘 {secs} 秒",
  etaHoursMins: "{hours} 小時 {mins} 分鐘",
  studyVocabAlreadyExists: "「{word}」已存在 — 筆記與上下文已更新！",
  studyVocabSaved: "「{word}」已儲存至單字與字卡！",
};

export const zhTWPhrases = {
  navigation: {
    msg_1Champion: "#1 冠軍",
    msg_12ZoneCategories: "12 個專區類別",
    adminDashboard: "管理員主控台",
    adminPanel: "管理員面板",
    adminPanelUpload: "管理員面板與上傳",
    allCircles: "所有圈子 →",
    allSeries: "所有系列 →",
    allZones: "所有專區",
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
    gamificationOverlayError: "遊戲化覆蓋層錯誤",
    guest: "訪客",
    guestMode: "訪客模式",
    headerError: "頁首錯誤",
    incognito: "無痕",
    incognitoModeActive: "無痕模式已啟用",
    incognitoModeStatus: "無痕模式狀態",
    introSplashError: "開場啟動畫面錯誤",
    kurotubeAnimeMusicCreativeVideo: "庫羅影片 — 動畫、音樂與創意影片",
    kurotubeHome: "庫羅影片首頁",
    leaderboard: "排行榜",
    localDataEmailInspector: "本機資料與電子郵件檢查器",
    mainNavigation: "主要導覽",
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
    noVideosAvailableToRankIn: "此類別中尚無可排名的影片。",
    noVideosFoundInThisSub: "此子類別中尚無影片。",
    openMessages: "開啟訊息",
    openNavigationDrawer: "開啟導覽抽屜",
    openNotifications: "開啟通知",
    openZone: "開啟專區",
    privacySettings: "隱私設定",
    profile: "個人檔案",
    rankings: "排名",
    releaseSchedule: "發布時程",
    removeHistory: "移除紀錄",
    searchHistory: "搜尋紀錄",
    searchSuggestions: "搜尋建議",
    skipToMainContent: "跳至主要內容",
    subCategories: "子類別",
    switchText: "切換",
    system: "系統",
    timeManagement: "時間管理",
    topVideos: "熱門影片",
    topZoneSeries: "熱門專區系列",
    trackContributions: "追蹤投稿",
    trackTopScoringVideosAcrossAll: "追蹤全部 12 個專區中得分最高的影片",
    trendingSearches: "熱門搜尋",
    uploadAiSubtitlesAnalytics: "上傳、人工智慧字幕與數據分析",
    userProfileMenu: "使用者個人檔案選單",
    videosFound: "部影片已找到",
    viewHub: "檢視中心",
    viewWeeklyTopRankings: "查看每週熱門排名",
    viewersExp: "觀眾（經驗值）",
    youHaveSignedOutOfYour: "你已登出帳號。",
    yourCollection: "你的收藏",
    zonesRankings: "專區與排名",
  },
  settings: {
    current: "（目前）",
    msg_2faSessionsPin: "雙重驗證、工作階段、個人識別碼",
    msg_48DigitPin: "4–8 位數個人識別碼",
    msg_5BandCustomEqualizerDb: "5 段自訂等化器（dB）",
    msg_6DigitCode: "6 位數驗證碼",
    msg_7Days: "7 天",
    msg_7DayWatchActivity: "7 日觀看活動",
    aboutAiDubbing: "關於人工智慧配音",
    aboutAiTranslation: "關於人工智慧翻譯",
    aboutKurotube: "關於庫羅影片",
    accentColor: "強調色彩",
    accessibility: "無障礙",
    accessibilityPlayer: "無障礙播放器",
    accountSubProfiles: "帳號與子個人檔案",
    accountWellbeing: "帳號與身心健康",
    accountDataExported: "帳號資料已匯出",
    accountSecurity: "帳號安全",
    accountSecurityNotification: "帳號安全通知",
    accountUnblocked: "帳號已解除封鎖",
    activeDaysVideos: "活躍天數與影片",
    activeMode: "使用中的模式：",
    activityOnMyChannel: "我頻道上的活動",
    activityOnMyComments: "我留言上的活動",
    add: "新增",
    addAShortBio: "新增簡短自我介紹……",
    addBlockedKeyword: "新增封鎖關鍵字……",
    addPasskey: "新增通行金鑰",
    addToVault: "加入保險庫",
    admin: "管理員",
    advancedSettings: "進階設定",
    advancedSettingsHdrFps: "進階設定（高動態範圍與幀／秒）",
    after10Seconds: "10 秒後",
    after30Seconds: "30 秒後",
    after5Seconds: "5 秒後",
    afterAddingMessagesContainingBlockedWords: "新增後，含有封鎖字詞的訊息將不再被接受",
    afterEnablingMessagesFromNonFollowers: "開啟後，來自非追蹤者的訊息會被收合到非追蹤者訊息資料夾",
    afterEnablingOnlyReceivePrivateMessages: "開啟後，只會收到來自已追蹤使用者的私人訊息、彈幕與留言，也不會再收到 @ 提及。",
    afterTurningOffTheAppHomepage: "關閉後，應用程式首頁將不再顯示數字提醒。",
    aiTranslation: "人工智慧翻譯",
    all: "全部",
    allBlockedAccountsUnblocked: "所有封鎖帳號已解除封鎖",
    allNotes: "所有備註",
    allOfflineDownloadsDeleted: "所有離線下載已刪除。",
    allResolutions: "所有解析度",
    allVideosAreAlreadyInThe: "所有影片都已在保險庫中。",
    allowTimelineReactionsAndStickerResponses: "允許在你的留言上使用動態回應與貼圖回應",
    alwaysAutoPlay: "一律自動播放",
    alwaysShowCaptionsWhenAvailable: "有字幕時一律顯示字幕",
    alwaysTranslatePosts: "一律翻譯貼文",
    alwaysZoomSoThatVideosFill: "全螢幕時一律放大，讓影片填滿螢幕",
    animeDramaUpdateReminders: "動畫／戲劇更新提醒",
    antiHarassmentInteraction: "反騷擾與互動",
    appSharingPreferences: "應用程式與分享偏好設定",
    appLanguage: "應用程式語言",
    appLockPin: "應用程式鎖定個人識別碼",
    appLockPinSaved: "應用程式鎖定個人識別碼已儲存",
    appearanceThemeStudio: "外觀與主題工作室",
    appliesToDoubleTapLeftRight: "適用於點按兩下左／右手勢與鍵盤快轉按鍵（5–60 秒）。",
    applyForCertification: "申請認證",
    asc: "遞增",
    aspectRatio: "長寬比",
    attachDiagnosticLogSummary: "附加診斷紀錄摘要",
    attachScreenshot: "附加螢幕截圖",
    attachedScreenshotPreview: "已附加的螢幕截圖預覽",
    audioSoundEffects: "音訊與音效",
    audioDescription: "口述影像",
    audioMode: "音訊模式",
    audioQuality: "音訊品質",
    audioOnlyBandwidthMode: "僅音訊頻寬模式",
    auditEntries: "稽核項目",
    autoHighQualityOnWiFi: "自動（無線網路時為高畫質，行動數據時為一般畫質）",
    autoFpsWatchdogGuard: "自動幀／秒監控防護",
    autoFixContrast: "自動修正對比",
    autoFullscreenOnVideoPage: "影片頁面自動全螢幕",
    autoFullscreenPlaybackOnVideoPage: "影片頁面自動全螢幕播放",
    autoPlayNext: "自動播放下一部",
    autoPlayOnVideoPage: "在影片頁面自動播放",
    autoPlaySingleColumnVideosIn: "在動態／活動頁面自動播放單欄影片",
    autoPlayUnderMobileData: "使用行動數據時自動播放",
    autoPrepareInstallationPackagesOnWi: "在無線網路下自動準備安裝套件",
    automaticallyAdjustsSettingsToSaveMobile: "自動調整設定以節省行動數據",
    automaticallyOpensAMiniWindowWhen: "離開應用程式時自動開啟迷你視窗，繼續播放影片／直播",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "支援時，會將影片標題、說明與貼文自動翻譯成你選擇的應用程式語言。",
    autoplayNextVideo: "自動播放下一部影片",
    autoplaySettings: "自動播放設定",
    availableStorage: "可用儲存空間",
    availableStorageUsed: "已使用的可用儲存空間",
    avatar: "大頭貼",
    avatarCroppedAndUpdated: "大頭貼已裁剪並更新",
    avatarRemoved: "大頭貼已移除",
    back: "返回",
    backToHelpPolicy: "返回說明與政策",
    backToResolution: "返回解析度",
    backToSettings: "返回設定",
    backToSettings_2: "返回設定",
    backgroundPlay: "背景播放",
    backgroundPlayback: "背景播放",
    backspace: "退格鍵",
    bedtimeModeDimUiPauseAutoplay: "就寢模式（調暗介面並暫停自動播放）",
    bedtimeScheduleSaved: "就寢排程已儲存",
    bedtimeSnoozedFor10Minutes: "就寢提醒已延後 10 分鐘",
    bilingualSubtitles: "雙語字幕",
    bio: "自我介紹",
    bioSaved: "自我介紹已儲存",
    blocked: "已封鎖",
    blocklist: "封鎖清單",
    blueYellowFilter: "藍／黃濾鏡",
    blurEpisodeSpoilersDanmakuPlotLeaks: "自動模糊劇集暴雷與彈幕劇透。",
    breakTimeLimits: "休息與時間限制",
    breakReminderInterval: "休息提醒間隔",
    breakReminderUpdated: "休息提醒已更新",
    buildLoyaltyPointsDuringBroadcastsTo: "在直播期間累積忠誠度點數，攀登頻道支持者排行榜並顯示等級徽章。停用後將隱藏你的排名與已解鎖的徽章。",
    bypassesDnd: "略過勿擾模式",
    cacheDownloads: "快取與下載",
    cancel: "取消",
    canvasIsUnavailable: "畫布無法使用。",
    captionFileContentIsEmpty: "字幕檔案內容為空。",
    captionFontSize: "字幕字體大小",
    capture: "擷取",
    castExternalPlayback: "投放與外部播放",
    castToTvExternalDisplay: "投放至電視／外部顯示器",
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
    checkingAppLockStatus: "正在檢查應用程式鎖定狀態……",
    chooseDemoDubbingEmbeddedAudioTrack: "選擇示範配音（內嵌音軌）或人工智慧配音（即時翻譯旁白）。配音選擇絕不會變更字幕設定。",
    choosePhoto: "選擇照片",
    clearCache: "清除快取",
    clearStorageSpace: "清除儲存空間",
    clip: "剪輯",
    clipboardAutoJump: "剪貼簿自動跳轉",
    clipsNotes: "剪輯與備註",
    close: "關閉",
    closeOpenModalOrMenu: "關閉已開啟的彈出視窗或選單",
    collapseUnfollowedUserMessages: "收合未追蹤使用者的訊息",
    collectSteadyAccountExpBonusesWhile: "收看庫羅影片直播時，收集穩定的帳號經驗值獎勵。",
    colorBookmarks: "彩色書籤",
    colorFilters: "色彩濾鏡",
    colorTheme: "色彩主題",
    comment: "留言",
    communityChaptersSkip: "社群章節與跳過",
    communityGuidelines: "社群守則",
    compact: "緊湊",
    completedKurotubeProfileNickname: "已完成庫羅影片個人檔案與暱稱",
    confirm: "確認",
    confirmDateOfBirth: "確認出生日期",
    contactEmailOptional: "聯絡電子郵件（選填）",
    contacts: "聯絡人",
    contentRecommendation: "內容推薦",
    continueAudioWhenSwitchingTabsMinimizing: "切換分頁／縮小視窗時繼續播放音訊",
    continuePlayingVideoAudioWhenThe: "螢幕鎖定或應用程式在背景時，繼續播放影片音訊",
    continuousCare: "持續關懷",
    copied: "已複製",
    copyLink: "複製連結",
    copyLinkForExternalPlayer: "複製外部播放器用連結",
    copyVideoLink: "複製影片連結",
    cornerCompanionBuddy: "角落陪伴小夥伴",
    couldNotAccessClipboard: "無法存取剪貼簿。",
    couldNotCheckUpdatesRightNow: "目前無法檢查更新。",
    creator: "創作者",
    creatorAssistant: "創作者小幫手",
    cropProfileAvatar: "裁剪個人檔案大頭貼",
    currentPassword: "目前密碼",
    currentlyActive: "目前使用中",
    custom: "自訂",
    customMinutes: "自訂分鐘數",
    customMinutes1600: "自訂分鐘數（1–600）：",
    customSpeed: "自訂速度",
    custom_2: "自訂：",
    customizePlaybackKeysAnytimeUnderSettings: "隨時可在「設定 → 播放 → 播放器」下自訂播放按鍵。",
    customizeQuietSoundsWindow: "自訂安靜音效時段",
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
    day: "日",
    defaultImageQuality: "預設圖片品質",
    defaultKidsProfileRatingLimit: "預設兒童個人檔案分級上限",
    defaultPipSize: "預設子母畫面大小",
    defaultPlaybackSpeed: "預設播放速度",
    defaultSettings: "預設設定",
    deleteAllDownloads: "刪除所有下載",
    deleteAllDownloads_2: "刪除所有下載？",
    deleteNote: "刪除備註",
    desc: "說明",
    describeWhatHappenedOrWhatYou: "描述發生了什麼事或你的建議……",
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
    disableTotp: "停用時間型一次性密碼",
    disabled: "已停用",
    dismiss: "關閉",
    dismissNotification: "關閉通知",
    display: "顯示",
    displayAccessibilityControlsInThePlayer: "在播放器中顯示無障礙控制項",
    displayArea: "顯示區域",
    displayQuickMediaPlaybackStatusIn: "在通知列中顯示快速媒體播放狀態。",
    doNotDisturb: "勿擾模式",
    doNotRemind: "不要再提醒",
    done: "完成",
    doubleClickThePipToAdjust: "點按兩下子母畫面以調整大小",
    doubleTapToSeek: "點按兩下以快轉",
    download: "下載",
    downloadHelp: "下載說明",
    downloadOverWiFiOnly: "僅透過無線網路下載",
    downloadQuality: "下載品質",
    downloadVideosToSdCard: "將影片下載到 SD 卡",
    dynamicRangeSdrHdr: "動態範圍（SDR／高動態範圍）",
    editPlayer: "編輯播放器",
    editShortcuts: "編輯快速鍵",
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
    enableLiveDanmakuByDefault: "預設啟用直播彈幕",
    enableToMoveSubtitles: "啟用移動字幕",
    enableWebPush: "啟用網頁推播",
    enabled: "已啟用",
    endOfEpisode: "劇集結尾",
    endOfEps: "集數結尾",
    endTime: "結束時間",
    endTimeHhMm: "結束時間（HH:MM）",
    enhancedStageWidthClarity: "增強舞台寬度與清晰度",
    enterAppLockPin: "輸入應用程式鎖定個人識別碼",
    enterParentalAppLockPin: "輸入家長／應用程式鎖定個人識別碼",
    enterYourAppLockPin: "輸入你的應用程式鎖定個人識別碼……",
    episodes: "劇集",
    equalizerPreset: "等化器預設",
    error: "錯誤",
    everyone: "所有人",
    exportJson: "匯出 JSON",
    exportOpml: "匯出訂閱清單",
    externalAutoPip: "外部自動子母畫面",
    eyeProtectionMode: "護眼模式",
    failedProcessingAvatarImage: "處理大頭貼圖片失敗。",
    failedSubmittingFeedback: "提交意見回饋失敗。",
    failedToGenerateKurowrappedCard: "產生庫羅年度回顧卡片失敗。",
    failedToVerifyPin: "驗證個人識別碼失敗。",
    fast: "快速",
    favoriteCreators: "最愛創作者",
    feedbackCategory: "意見回饋類別",
    feedbackSavedAdminsCanReviewIt: "意見回饋已儲存！管理員可以在管理面板中查看。",
    female: "女性",
    fill: "填滿",
    filterHoldSuspiciousMessages: "篩選並保留可疑訊息",
    filterBlockedUsers: "篩選封鎖的使用者",
    filterBlockedUsers_2: "篩選封鎖的使用者……",
    filterOpenSourceLicenses: "篩選開放原始碼授權",
    filterPackages: "篩選套件……",
    findAnswersToYourQuestionsAbout: "找到關於下載影片問題的解答",
    fineTuneSpeed01x80x: "微調速度（0.1x–8.0x）",
    fit: "符合",
    focusedMidRangeDialogueClarity: "聚焦中頻對話清晰度",
    followed: "已追蹤",
    followedUsers: "已追蹤的使用者",
    followingNotifications: "追蹤通知",
    fontSize: "字體大小",
    forColorBlindness: "色盲適用",
    forConsistentSecurityPrivateVaultShares: "為保持一致的安全性，私人保險庫共用你的應用程式鎖定個人識別碼，沒有另外的個人識別碼。開啟保險庫前，請先在「帳號與安全性設定」中啟用應用程式鎖定個人識別碼。",
    frameRateFps: "影格率（幀／秒）",
    free: "免費",
    full: "完整",
    fullShareTimestampQrEmbed: "完整分享、時間戳記行動條碼碼與嵌入",
    gender: "性別",
    generateDigestNow: "立即產生摘要",
    gotIt: "知道了",
    grayscale: "灰階",
    greenRedFilter: "綠／紅濾鏡",
    half: "一半",
    helpCenterFaq: "說明中心（常見問題）",
    hideGuide: "隱藏 \"?\" 指南",
    hideFineTune01x80x: "隱藏微調（0.1x–8.0x）",
    hidePlayerControls: "隱藏播放器控制項",
    high: "高",
    historyAutoDelete: "記錄自動刪除",
    homepageAutoPlay: "首頁自動播放",
    horizontal: "橫向",
    ignore: "忽略",
    imageWatermarkSettings: "圖片浮水印設定",
    importOpml: "匯入訂閱清單",
    inReview: "審核中",
    inAppMini: "應用程式內迷你視窗",
    inAppNotificationBanner: "應用程式內通知橫幅",
    inAppTopBannerReminders: "應用程式內頂部橫幅提醒",
    inPlayerShortcutCheatSheet: "播放器內快速鍵速查表",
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
    issueDescription: "問題說明",
    keepEnabled: "保持啟用",
    keepLikedVideosPrivate: "將按讚的影片設為不公開",
    keepSavedPlaylistsPrivate: "將已儲存的播放清單設為不公開",
    keepSubscriptionsPrivate: "將訂閱設為不公開",
    keyboardShortcuts: "鍵盤快速鍵",
    kidsProfileWeeklyReport: "兒童個人檔案週報",
    kurotubeRealStatsNoDemoData: "庫羅影片 • 真實數據（無示範資料）",
    kurotubeCertification: "庫羅影片認證",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "庫羅影片認證可確認真實創作者、原創頻道與受信任的合作夥伴。",
    kurotubeLinkDetected: "偵測到庫羅影片連結",
    kurotubeLocked: "庫羅影片已鎖定",
    kurotubeViewer: "庫羅影片檢視器",
    language: "語言",
    large: "大",
    largeSubtitles: "大型字幕",
    last7Days: "過去 7 天",
    layoutDensity: "版面密度",
    legalHelpAppInfo: "法律、說明與應用程式資訊",
    like: "按讚",
    likes: "讚",
    listLoop: "清單循環",
    liveChat: "即時聊天",
    liveGiftStickerHighlights: "直播禮物與貼圖精選",
    liveSensorActive: "直播感測器使用中",
    liveWatchExpBonus: "直播觀看經驗值獎勵",
    loadingYourSavedPreferences: "正在載入你已儲存的偏好設定……",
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
    maxAvatarSizeIs5Mb: "大頭貼大小上限為 5 MB。",
    medium: "中",
    mentions: "提及",
    messageBlocklistKeywords: "訊息封鎖關鍵字",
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
    mutedPlaybackInFeedsOverWi: "僅在無線網路下於動態中靜音播放",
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
    noAdditionalPlaylistsAvailable: "沒有其他可用的播放清單。",
    noBlockedAccountsYet: "目前沒有封鎖的帳號。",
    noKidsProfileConfiguredYetCreate: "尚未設定兒童個人檔案。請在個人檔案頁面建立兒童子個人檔案，以監控兒童專屬週報。",
    noLoop: "不循環",
    noMatchingSettingsFound: "找不到符合的設定。",
    noNotesOrBookmarksSavedYet: "尚未儲存任何備註或書籤。",
    noPlaylistsInsidePrivateVaultYet: "私人保險庫中尚無播放清單。",
    noRealActivityYet: "尚無真實活動",
    noValidWebvttSrtTimestampCues: "找不到有效的 WebVTT／SRT 時間戳記提示（格式：HH:MM:SS.mmm --> HH:MM:SS.mmm）。",
    noVideosInsidePrivateVaultYet: "私人保險庫中尚無影片。",
    nonBinary: "非二元性別",
    normal: "一般",
    normalLessDataFasterLoading: "一般（較少數據，載入更快）",
    notInterested: "沒興趣",
    notesMarkdown: "備註（標記語言）",
    notesBookmarks: "備註與書籤",
    notifications: "通知",
    notifyMeAboutActivityFromThe: "通知我關於我訂閱頻道的活動",
    notifyMeAboutCommentsAndOther: "通知我關於我頻道或影片上的留言與其他活動",
    notifyMeAboutRepliesLikesAnd: "通知我關於我留言的回覆、按讚與其他活動，以及我在其他頻道貼文上的活動",
    notifyMeOfNewProductUpdates: "通知我有新的產品更新與公告",
    notifyMeOfPromotionalContentAnd: "通知我有促銷內容與優惠，例如僅限會員的福利",
    notifyMeOfSuggestedPostsFor: "通知我有適合我頻道的建議貼文",
    notifyMeOfVideosIMight: "通知我有我可能喜歡的影片，依我的觀看內容而定",
    notifyMeWhenIReceiveA: "通知我收到新徽章時",
    notifyMeWhenOthersMentionMy: "通知我有其他人提及我的頻道時",
    notifyMeWhenOthersShareRemix: "通知我有其他人在他們的頻道上分享、混音或回應我的內容時",
    notifyMeWithRecommendedTrendsAnd: "通知我有推薦的趨勢與創作方式",
    nowPlaying: "正在播放",
    off: "關閉",
    offerAQuickPromptToOpen: "提供快速提示，開啟在剪貼簿中偵測到的庫羅影片連結。",
    offlineStorage: "離線儲存空間",
    onAndroidThisActionLaunchesOs: "在安卓上，此操作會直接開啟系統應用程式通知設定。在網頁瀏覽器中，請在下方要求權限或使用網站設定。",
    onVaultItemsAreHiddenFrom: "開啟時：保險庫項目會在首頁、搜尋、記錄、播放清單、字幕索引與迷你播放器中隱藏。",
    onceEnabledYourCommentsAndReplies: "啟用後，你在留言區的留言與回覆將顯示你的 IP 位置",
    oneClickAntiHarassment: "一鍵反騷擾",
    ongoingSafeguarding: "持續保護",
    onlyDownloadOverWiFiAnd: "僅透過無線網路與不受限制的行動數據下載",
    opacity: "不透明度",
    open: "開啟",
    openCreatorStudio: "開啟創作者工作室",
    openKeyboardShortcuts: "開啟鍵盤快速鍵",
    openKidsWeeklyReportWellbeing: "開啟兒童週報與身心健康",
    openPrivateVault: "開啟私人保險庫",
    openStudyModeBilingualAudioSubs: "開啟學習模式（雙語音訊／字幕）",
    openSourceLicenses: "開放原始碼授權",
    opensAMiniWindowWhenNavigating: "瀏覽其他應用程式內頁面時開啟迷你視窗，以繼續播放影片",
    opmlImported: "訂閱清單已匯入",
    optOutOfPublicLeaderboards: "退出公開排行榜",
    originalBalancedAudioOutput: "原始均衡音訊輸出",
    other: "其他",
    otherNotifications: "其他通知",
    otherSettings: "其他設定",
    otherSubscriptionScheduledReminders: "其他訂閱／排程提醒",
    othersReusingMyContent: "其他人重複使用我的內容",
    parentalControlsKidsMode: "家長監護與兒童模式",
    parentalPinProtectionIsEnabledEnter: "家長個人識別碼保護已啟用。請輸入個人識別碼以降低或停用時間限制。",
    parentalPinRequirementDisabled: "家長個人識別碼要求已停用。",
    passkeyAdded: "通行金鑰已新增",
    passkeyUnavailable: "通行金鑰無法使用。",
    passkeyVerificationCancelled: "通行金鑰驗證已取消。",
    passkeys: "通行金鑰",
    passwordChanged: "密碼已變更",
    pauseLocalWatchSearchHistoryWhile: "瀏覽時暫停本機觀看與搜尋記錄",
    performanceEngineDataExportImport: "效能引擎與資料匯出／匯入",
    pictureInPicture: "子母畫面",
    pictureInPicture_2: "子母畫面",
    pinProtectionKidsWeeklySummaryAnd: "個人識別碼保護、兒童週摘要與就寢強制執行",
    pinToDisable: "輸入個人識別碼以停用",
    pinchToRotateOrZoom: "雙指縮放以旋轉或放大",
    pipPlayback: "子母畫面播放",
    pipSubtitlesAudio: "子母畫面、字幕、音訊",
    playPauseVideo: "播放／暫停影片",
    playbackFeedback: "播放意見回饋",
    playbackSettings: "播放設定",
    playbackSpeed: "播放速度",
    playerDanmaku: "播放器與彈幕",
    playerRemappableKeyboardShortcuts: "播放器與可重新對應的鍵盤快速鍵",
    playlistAddedToPrivateVault: "播放清單已加入私人保險庫。",
    playlistRemovedFromVault: "播放清單已從保險庫中移除。",
    playlists: "播放清單",
    pleaseEnterADetailedMessageMin: "請輸入詳細訊息（至少 8 個字元）。",
    pleaseEnterASubjectMin3: "請輸入主旨（至少 3 個字元）。",
    pleaseModifyNotificationSettingsForKurotube: "請在裝置的「設定 - 通知」中修改庫羅影片的通知設定",
    pleaseSelectAJpegPngOr: "請選取 JPEG、PNG 或 WebP 圖片。",
    postSuggestions: "貼文建議",
    postsWillBeTranslatedIntoYour: "貼文將在可能的情況下翻譯成你選擇的語言。",
    preCacheAppUpdatesAndOffline: "僅在不限流量無線網路下預先快取應用程式更新與離線工作者套件。",
    predictiveFeedPrefetch: "預測動態預取",
    preferAudioDescriptionTrack: "偏好口述影像音軌",
    preferSdhCaptionsDeafHardOf: "偏好聽障字幕字幕（聽障／重聽）",
    pressAnytimeInTheVideoPlayer: "在影片播放器中隨時按下 \"?\" 即可開啟所有快速鍵。點按下方任一列並按下新按鍵即可重新對應（衝突會自動交換）。",
    pressKey: "按下按鍵……",
    privacyVault: "隱私與保險庫",
    privacyPolicy: "隱私權政策",
    privateMessageNotifications: "私人訊息通知",
    privateVault: "私人保險庫",
    privateVaultIsTiedToYour: "私人保險庫已綁定你的帳號，並以你的應用程式鎖定個人識別碼保護。",
    privateVaultLocked: "私人保險庫已鎖定。",
    productUpdates: "產品更新",
    profileAvatar: "個人檔案大頭貼",
    profileLinkCopied: "個人檔案連結已複製",
    profilePhoto: "個人檔案照片",
    profileQrCode: "個人檔案行動條碼碼",
    promotionalContentAndOfferings: "促銷內容與優惠",
    promotions: "促銷",
    promptRemotePlaybackDevice: "提示遠端播放裝置",
    protanopiaRedWeak: "紅色弱視（Protanopia）",
    protectAndHideYourSelectedVideos: "保護並隱藏你選取的影片與播放清單",
    qrCodeProfile: "行動條碼碼個人檔案",
    queueFlaggedOrSpammyLiveChat: "將被標記或疑似垃圾訊息的即時聊天訊息排入佇列，待主持人核准後才會顯示在直播中",
    quickHideFromAllFeeds: "快速從所有動態中隱藏",
    quietHoursOn: "安靜時間：開啟",
    reactionManagement: "回應管理",
    ready: "就緒",
    realTimeActivityPulse1sInterval: "即時活動脈衝（1 秒間隔）",
    realTimeDeviceScreenSensors: "即時裝置與螢幕感測器",
    receiveNotifications: "接收通知",
    receiveNotificationsForNewFollowers: "收到新追蹤者時接收通知？",
    recommendPotentiallyInterestingContent: "推薦你可能感興趣的內容",
    recommendationsForYou: "為你推薦",
    recommendedDownloads: "推薦下載",
    recommendedVideos: "推薦影片",
    recommendedWaysToCreate: "推薦的創作方式",
    redGreenFilter: "紅／綠濾鏡",
    reduceDownloadQuality: "降低下載品質",
    reduceSmartDownloadsQuality: "降低智慧下載品質",
    reduceVideoQuality: "降低影片品質",
    refresh: "重新整理",
    regenerateRecoveryCodes: "重新產生復原碼",
    remappablePlayerShortcuts: "可重新對應的播放器快速鍵",
    rememberDanmuToggleStatus: "記住彈幕開關狀態",
    rememberPrefsForChannel: "記住此頻道的偏好設定",
    remindMeToTakeABreak: "提醒我休息一下",
    remindMeWhenItSTime: "提醒我該睡覺了",
    reminders: "提醒",
    remindersBedtimeMode: "提醒與就寢模式",
    remove: "移除",
    replies: "回覆與 @",
    report: "檢舉",
    reportCommunityAudioTrack: "檢舉社群音軌",
    reportCommunitySubtitleTrack: "檢舉社群字幕軌",
    reportThisCommunitySubtitle: "檢舉這個社群字幕",
    reportThisCommunityTrack: "檢舉這個社群音軌",
    requestBrowserNotificationPermission: "要求瀏覽器通知權限",
    requireAppPinForTimeContent: "時間／內容覆寫需要應用程式個人識別碼",
    reset: "重設",
    resolution: "解析度",
    restoreDefaultKeywords: "還原預設關鍵字",
    revoke: "撤銷",
    revokeOthers: "撤銷其他裝置",
    rightBottomOfImage: "圖片右下角",
    role: "角色",
    sample: "範例",
    save: "儲存",
    saveQr: "儲存行動條碼碼",
    saved: "已儲存",
    saving: "儲存中……",
    schedule: "排程",
    scheduledDigest: "排程摘要",
    screen: "螢幕",
    screenshotAttached: "已附加螢幕截圖",
    screenshotMustBe5MbOr: "螢幕截圖必須為 5 MB 以下。",
    screenshotQuickSharing: "螢幕截圖快速分享",
    scrollSpeed: "捲動速度",
    sdCard: "SD 卡",
    sdCardStorageUsed: "已使用的 SD 卡儲存空間",
    sdhTracksShouldIncludeSoundEffect: "聽障字幕音軌應包含音效標籤［像這樣］或說話者名稱（名稱：）。",
    searchContentUpdateReminder: "搜尋內容更新提醒",
    searchSettings: "搜尋設定",
    searchSettings_2: "搜尋設定……",
    seconds: "秒",
    secret: "密鑰",
    securityAlertsWarnYouAboutUnrecognized: "安全性提醒會在勿擾模式開啟時，仍提醒你注意不明登入、密碼變更與雙重驗證變更。確定要這麼做嗎？",
    securityCenter: "安全中心",
    seeOriginal: "查看原文",
    seekDuration: "快轉時長",
    selectFilter: "選取篩選器",
    selectQualityForEveryVideo: "為每部影片選取品質",
    selfServiceTools: "自助工具",
    sendDanmu: "傳送彈幕",
    sending: "傳送中……",
    sensorsWatch: "感測器與觀看",
    sent: "已傳送",
    series: "影集",
    seriesUpdateReminders: "影集更新提醒",
    serviceNotifications: "服務通知",
    session: "工作階段",
    set: "設定",
    setAppLockPinInSettings: "在設定中設定應用程式鎖定個人識別碼",
    setHowLongYouCanScroll: "設定你每天可以滑動短影音影片動態的時長",
    setPin: "設定個人識別碼",
    setUpTotp2fa: "設定時間型一次性密碼雙重驗證",
    settings: "設定",
    settingsCategories: "設定類別",
    settingsCategoryNotFound: "找不到設定類別",
    sfxMasterVolume: "音效主音量",
    share: "分享",
    shortBookmarkDescriptionOptional: "簡短書籤說明（選填）……",
    shortSummaryOfYourFeedback: "你的意見回饋簡短摘要",
    shortTermProtection: "短期保護",
    shortsFeedLimit: "短影音動態上限",
    showAQuickShareBarAfter: "在播放器中擷取影片畫面後，顯示快速分享列。",
    showHighlightedChatNoticesWhenViewers: "當觀眾達到庫羅幣禮物或動畫貼圖里程碑時，顯示醒目聊天通知。",
    showSignLanguagePipOverlayWhen: "可用時顯示手語子母畫面覆蓋",
    signIn: "登入",
    signInRequired: "需要登入",
    signInToAccount: "登入帳號",
    signInToCustomizePerChannel: "登入以自訂每個頻道的通知提醒。",
    signInToImportSubscriptionsOr: "登入以匯入訂閱或播放清單。",
    signInToManage2faPasskeys: "登入以管理雙重驗證、通行金鑰與使用中的裝置工作階段。",
    signInToManageLinkedIdentities: "登入以管理連結身分與子個人檔案。",
    signInToOpenPrivateVault: "登入以開啟私人保險庫。",
    signLanguage: "手語",
    signOut: "登出",
    signOutAccount: "登出帳號",
    signedInKurotubeAccountInGood: "已登入的庫羅影片帳號狀態良好",
    singleEpisode: "單集",
    singleColumnVideoAutoplay: "單欄影片自動播放",
    singleTapDanmuToLikeOr: "點按一下彈幕即可按讚或檢舉",
    sleepReminder: "睡眠提醒",
    sleepTimer: "睡眠定時器",
    sleepTimerEndedPlaybackPaused: "睡眠定時器已結束 — 播放已暫停。",
    slow: "慢速",
    small: "小",
    smartDigestQuietHoursWebPush: "智慧摘要、安靜時間與網頁推播",
    snooze10m: "延後 10 分鐘",
    social: "社交",
    someFeaturesMayNotDisplayOn: "由於影片屬性不同，部分功能可能不會顯示在畫面上",
    source: "來源",
    speed: "速度",
    spoilerGuard: "防暴雷",
    startPlaybackWhenEnteringVideoDetails: "進入影片詳細資訊時開始播放",
    startTime: "開始時間",
    startTimeHhMm: "開始時間（HH:MM）",
    stretch: "拉伸",
    subject: "主旨",
    submit: "提交",
    submitEncounteredPlaybackIssuesWeLl: "提交你遇到的播放問題，我們會盡快修復喵～",
    subscriptionReservationNotifications: "訂閱／預約通知",
    subscriptions: "訂閱",
    subscriptionsExportedAsOpml: "訂閱已匯出為訂閱清單",
    subtitleAiDubbing: "字幕與人工智慧配音",
    subtitleFeedbackMode: "字幕意見回饋模式",
    subtitleRepositioning: "字幕重新定位",
    subtitleSettings: "字幕設定",
    subtitles: "字幕",
    subtitlesSdhAccessibilityTracks: "字幕、聽障字幕與無障礙音軌",
    suggestVideosIMightLikeTo: "建議我可能想在電視上觀看的影片。",
    supporterRanksLevelBadges: "支持者排名與等級徽章",
    surfaceColor: "表面色彩",
    switchBetweenHalfFullScreenPlayer: "透過陀螺儀在半螢幕／全螢幕播放器之間切換",
    switchProfileVerifyIdentityOrManage: "切換個人檔案、驗證身分或管理帳號狀態",
    takoMascotAnimations: "章魚吉祥物動畫",
    tapDanmuToLikeCopyEtc: "點按彈幕即可按讚、複製等。",
    tapHereToManageNotificationSettings: "點按這裡以管理每個已訂閱頻道的通知設定",
    tappingHomeButtonWhileWatchingContinues: "觀看時點按首頁按鈕，會在其他應用程式上方以迷你播放器繼續播放",
    termsOfService: "服務條款",
    textSizeScaling: "文字大小縮放",
    thatNicknameIsAlreadyTaken: "該暱稱已被使用。",
    themeStudioAa451: "主題工作室（AA 4.5:1 對比防護）",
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
    totpCodeToDisable: "用於停用的時間型一次性密碼驗證碼",
    totpDisabled: "時間型一次性密碼已停用。",
    totpEnabled: "時間型一次性密碼已啟用！",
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
    unlockWithPasskey: "使用通行金鑰解鎖",
    unset: "未設定",
    untitledPlaylist: "未命名播放清單",
    updatePassword: "更新密碼",
    updateReadyReloadToApply: "更新已就緒 — 重新載入以套用！",
    updateRemindersForFollowedCreators: "追蹤創作者的更新提醒",
    updates: "更新",
    uploadAJpegPngOrWebp: "上傳 JPEG、PNG 或 WebP 照片（上限 5 MB）。你可以在儲存前裁剪。",
    uploadOverWiFiOnly: "僅透過無線網路上傳",
    uploadServiceNotification: "上傳服務通知",
    useJpegPngOrWebpScreenshot: "使用 JPEG、PNG 或 WebP 螢幕截圖。",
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
    verifying: "驗證中……",
    vertical: "直向",
    videoAddedToPrivateVault: "影片已加入私人保險庫。",
    videoNotes: "影片備註",
    videoQualityOnMobileNetworks: "行動網路上的影片品質",
    videoQualityOnWiFi: "無線網路上的影片品質",
    videoRemovedFromVault: "影片已從保險庫中移除。",
    videoShareCode: "影片分享碼",
    videoSourceDisplaySupportCheck: "影片來源與顯示支援檢查",
    videos: "部影片",
    videos_2: "影片",
    volumeNormalization: "音量正規化",
    warmLowFrequencyPunch: "溫暖低頻衝擊",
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
    whenAutoplayIsEnabledASuggested: "啟用自動播放時，建議影片會自動接著播放。",
    whenEnabledNoPushNotificationsWill: "啟用後，在勿擾時段內不會收到推播通知",
    whenEnabledSuspectedHarassmentAndInappropriate: "啟用後，疑似騷擾與不當對話會被自動封鎖",
    whenEnabledWatermarksWillBeAdded: "啟用後，發布在動態與留言中的圖片會加上浮水印",
    whenEnabledYouWillReceivePush: "啟用後，在使用應用程式時會收到推播通知",
    whetherToReceiveNotificationsForLikes: "是否接收按讚等動作的通知",
    whoCanPostComments: "誰可以發布留言",
    whoCanPostDanmu: "誰可以發布彈幕",
    whoCanSendPrivateMessages: "誰可以傳送私人訊息",
    wiFiOnly: "僅無線網路",
    writeAShortBioOrAnime: "寫一段簡短自我介紹或動畫台詞……",
    yes: "是",
    youAppearOfflineChangesAreSaved: "你目前顯示為離線。變更已儲存在本機，並會在重新連線時排入同步佇列。",
    youAreOnTheLatestVersion: "你使用的是最新版本（v1.1.8+Stable.202611292200）。",
    youHaveNotSubscribedToAny: "你尚未訂閱任何頻道。",
    youWillReceiveNotificationsForComments: "你會收到來自這些使用者的留言、彈幕等通知",
    yourChannel: "你的頻道",
    yourScheduledDailyDigestIsReady: "你排程的每日摘要已在通知中就緒。",
    zoom: "縮放",
    zoomToFillScreen: "放大以填滿螢幕",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "操作已確認！",
    audioEchoWarning: "音訊回音警告",
    closeContributionModal: "關閉貢獻彈出視窗",
    closeFeedDialog: "關閉動態對話方塊",
    closeModal: "關閉彈出視窗",
    closeOpmlImportModal: "關閉訂閱清單匯入彈出視窗",
    closeShareDialog: "關閉分享對話方塊",
    confirmKurotubeAction: "確認庫羅影片操作",
    deleteDocument: "刪除文件",
    deleteEmail: "刪除電子郵件",
    deleteVocabulary: "刪除單字",
    deviceStorageQuotaIsFullDelete: "裝置儲存空間配額已滿。請刪除本機影片或舊下載內容，然後再試一次。",
    dialog: "對話方塊",
    documentDeleted: "文件已刪除",
    emailDeleted: "電子郵件已刪除",
    externalLinkWarning: "外部連結警告",
    failedToRemoveVideo: "移除影片失敗。",
    highlightVoteRemoved: "精選投票已移除。",
    noteDeleted: "備註已刪除",
    openDemoModal: "開啟示範彈出視窗",
    overlaysModalDrawerToastSystem: "覆蓋層、彈出視窗、抽屜與提示系統：",
    passkeyRegistrationWasCancelledOrFailed: "通行金鑰註冊已取消或失敗。",
    removeFromPlaylist: "從播放清單中移除",
    removedFromSaved: "已從已儲存內容中移除",
    signInToCancelATime: "登入以取消時間膠囊。",
    signInToDeleteClips: "登入以刪除剪輯。",
    signInToDeleteComments: "登入以刪除留言。",
    signInToRemoveYourVote: "登入以移除你的投票。",
    takoAlwaysMakesSureDialogsLook: "章魚總是確保對話方塊在手機與平板裝置上看起來都很整潔！",
    takoNoticedAnUnexpectedIssueLoading: "章魚注意到載入這個檢視時出現未預期的問題。請使用下方的操作來復原。",
    thisIsAKurotubeModalDialog: "這是庫羅影片彈出式對話方塊，具備流暢的 60幀／秒彈簧動畫、捲動鎖定與一致的按鈕版面。",
    videoRemovedFromPlaylist: "影片已從播放清單中移除。",
    vocabularyDeleted: "單字已刪除。",
    warningQualityLoweredDueToNetwork: "警告：因網路因素已降低畫質！",
    youDoNotHavePermissionTo: "你沒有權限取消這個時間膠囊。",
    youDoNotHavePermissionTo_2: "你沒有權限刪除這則留言。",
  },
  notifications: {
    simulate: "+ 模擬",
    allNotificationsCleared: "所有通知已清除",
    allNotificationsMarkedAsRead: "所有通知已標示為已讀",
    allWatchActivityAndCreatorUpdates: "所有觀看活動與創作者更新都會顯示在這裡。",
    browserNotificationPermissionIsDeniedEnable: "瀏覽器通知權限遭到拒絕。請在瀏覽器網站設定中啟用。",
    building: "建立中……",
    bundleIntoDigest: "彙整成摘要",
    clearAll: "全部清除",
    clearNotifications: "清除通知",
    clearSearch: "清除搜尋",
    digestIsCurrentlyPausedOrSnoozed: "摘要目前已暫停或延後。",
    digestSnoozedFor2Hours: "摘要已延後 2 小時。",
    hideThisNotification: "隱藏這則通知",
    items: "個項目",
    justNow: "剛剛",
    loadingMoreNotifications: "正在載入更多通知……",
    localNotificationPermissionIsAvailableBut: "本機通知權限可用，但此本機執行環境未設定 VAPID／FCM 背景推播 — 關閉時的遠端背景推播需要伺服器部署。",
    markAllAsRead: "全部標示為已讀",
    markAsUnread: "標示為未讀",
    moveToDigest: "移至摘要",
    muteChannel: "靜音頻道",
    newText: "新",
    newEpisodes: "集新劇集",
    newNotificationReceived: "收到新通知！",
    newVideos: "部新影片",
    noMatchingResults: "沒有符合的結果",
    noUnreadNotifications: "沒有未讀通知",
    notificationHidden: "通知已隱藏",
    notificationOptions: "通知選項",
    notificationRemoved: "通知已移除",
    notificationSettings: "通知設定",
    notificationsCleared: "通知已清除",
    openFull: "開啟完整內容 →",
    optionsMenu: "選項選單",
    priority: "優先",
    priority_2: "優先順序：",
    quietHoursActive: "安靜時間使用中",
    quietHoursFormatMustBeHh: "安靜時間格式必須為 HH:mm（00:00 - 23:59）。",
    readAll: "全部已讀",
    removeChannelPriority: "移除頻道優先順序",
    removePriority: "移除優先順序",
    searchNotifications: "搜尋通知",
    searchNotifications_2: "搜尋通知……",
    signInToSaveChannelRules: "登入以儲存頻道規則。",
    signInToYourAccountTo: "登入你的帳號以儲存通知偏好設定。",
    simulateIncomingNotification: "模擬傳入通知",
    smartDigest: "智慧摘要",
    snooze2h: "延後 2 小時",
    tapToCollapse: "點按以收合",
    thisBrowserAndroidWebviewDoesNot: "此瀏覽器／安卓網頁檢視不支援網頁通知應用程式介面。提醒仍會傳送到你的應用程式內通知。",
    unread: "未讀",
    viewAllNotifications: "查看所有通知",
    watchNow: "立即觀看",
    webPushIsReadyToReceive: "網頁推播已就緒，在獲得許可時可接收通知。",
  },
  states: {
    aBExperimentNotFound: "找不到 A/B 實驗。",
    aBVariantNotFound: "找不到 A/B 變體。",
    clipNotFoundOrHiddenBy: "找不到剪輯，或剪輯已被審核隱藏。",
    commentOrPhotoCannotBeEmpty: "留言或照片不能為空。",
    componentFailedToLoad: "元件載入失敗",
    danmakuTextCannotBeEmpty: "彈幕文字不能為空。",
    deviceIsStillOfflineCheckWi: "裝置仍處於離線狀態。請檢查無線網路或飛航模式。",
    duetRecordingFileIsEmptyOr: "合唱錄製檔案為空，或尚未錄製。",
    emptyFile0BytesPleaseChoose: "檔案為空（0 位元組）。請選擇有效的影片檔案。",
    failedToChangeRole: "變更角色失敗",
    failedToCopyJson: "複製 JSON 失敗",
    failedToDownloadFeed: "下載動態失敗。",
    failedToExportData: "匯出資料失敗：",
    failedToJoinVoiceChat: "加入語音聊天失敗。",
    failedToLoadBundledDemoVideo: "載入內附示範影片素材失敗",
    failedToLoadImageForCompression: "載入要壓縮的圖片失敗",
    failedToLoadVideoSegment: "載入影片片段失敗！",
    failedToLoadXmlFeed: "載入 XML 動態失敗。",
    failedToOpenMicrophone: "開啟麥克風失敗。",
    failedToPublishReactionDuet: "發布反應合唱失敗。",
    failedToReadOpmlFile: "讀取訂閱清單檔案失敗。",
    failedToRecordCardReview: "記錄卡片複習失敗。",
    failedToRunOpmlImport: "執行訂閱清單匯入失敗。",
    failedToSubmitContribution: "提交貢獻失敗。",
    failedToSubmitHighlightVote: "提交精選投票失敗。",
    failedToSubmitReportPleaseSign: "提交檢舉失敗。請先登入。",
    failedToSubmitSuggestion: "提交建議失敗。",
    failedToUpdatePlaylist: "更新播放清單失敗",
    failedToVote: "投票失敗。",
    inboxEmpty: "收件匣為空",
    inputWithError: "輸入有錯誤",
    interactiveEventNotFoundForThis: "找不到這部影片的互動活動。",
    kurotubeIsEngineeredWith60fpsPerformance: "庫羅影片以 60幀／秒效能、錯誤邊界隔離、多語言支援，以及跨手機、平板、桌機與超寬螢幕的響應式版面精心打造。",
    loadingOembed: "正在載入 oEmbed……",
    loadingPlaylists: "正在載入播放清單……",
    loadingTopicPosts: "正在載入主題貼文……",
    loadingXmlFeed: "正在載入 XML 動態……",
    loadingYourStudyDeck: "正在載入你的學習牌組……",
    loading: "載入中……",
    noCommunityMarkerSuggestionsForThis: "這部影片尚無社群標記建議。",
    noMomentClipsForThisEpisode: "這集尚無精彩時刻剪輯",
    noNotesOrBookmarksYet: "尚無備註或書籤",
    noPasskeysRegisteredOnThisAccount: "這個帳號尚未註冊任何通行金鑰。",
    noPublicItemsAvailableForThis: "這個動態尚無可用的公開項目。",
    noSavedPlaylistsYetCreateYour: "尚無已儲存的播放清單。請在下方建立你的第一個播放清單。",
    noSavedVocabularyYet: "尚無已儲存的單字",
    noVideosFromFollowedChannelsYet: "尚無來自追蹤頻道的影片",
    noVideosInDatabaseYet: "資料庫中尚無影片",
    noteContentOrBookmarkLabelCannot: "備註內容或書籤標籤不能為空。",
    offlineModeNoInternetConnectionShowing: "離線模式 — 沒有網際網路連線。正在顯示已儲存的本機資料。",
    originalSourceVideoNotFound: "找不到原始來源影片。",
    playlistNameCannotBeEmpty: "播放清單名稱不能為空。",
    playlistNotFound: "找不到播放清單。",
    schemaValidationFailed: "結構描述驗證失敗",
    sourceVideoNotFound: "找不到來源影片。",
    studyCardNotFound: "找不到學習卡片。",
    suggestionNotFound: "找不到建議。",
    thisPlaylistHasNoVideosYet: "這個播放清單尚無影片。",
    timeCapsuleCommentCannotBeEmpty: "時間膠囊留言不能為空。",
    timeCapsuleNotFound: "找不到時間膠囊。",
    uploadingContribution: "正在上傳貢獻……",
    useVideoOptionsToDownloadOffline: "使用影片選項以下載離線內容。",
    userSessionNotFound: "找不到使用者工作階段。",
    vocabularyEntryNotFound: "找不到單字項目。",
    wordOrPhraseCannotBeEmpty: "字詞或片語不能為空。",
  },
  player: {
    follow: "+ 追蹤",
    msg_1DayAgo: "1 天前",
    about: "關於",
    active: "使用中",
    adaptsToVideoSourceResolutionScreen: "配合影片來源解析度與螢幕調整",
    advanceLyrics025Seconds: "歌詞提前 0.25 秒",
    audioDubbingTrack: "音訊配音音軌",
    audioModeActive: "音訊模式使用中",
    audioTrackChanged: "音軌已變更。",
    authenticationRequired: "需要驗證身分。",
    backToHome: "返回首頁",
    backToMenu: "返回選單",
    backgroundPlay: "背景播放",
    backgroundPlayDisabled: "背景播放已停用",
    backgroundPlayEnabled: "背景播放已啟用",
    beTheFirstToComment: "搶頭香留言！",
    beTheFirstToSuggest: "搶先提出建議",
    bedtimeModeActiveAutoplayPaused: "就寢模式使用中 — 自動播放已暫停。",
    best560SecondHighlightMomentsStraight: "直接來自原生播放器的最佳 5–60 秒精彩時刻",
    bookmarkSaved: "書籤已儲存！",
    brightness: "亮度",
    browserWirelessDisplayPickerAvailable: "瀏覽器無線顯示器挑選器可用。",
    bufferingVideo: "正在緩衝影片",
    by: "作者",
    canvasStreamIsNotSupportedOn: "此裝置不支援畫布串流。",
    captionFileIsInvalidAndCould: "字幕檔案無效，無法完整解析。",
    cardTitleEGCharacterName: "卡片標題（例如角色名稱、原聲帶標題……）",
    castTargetPromptCompleted: "投放目標提示已完成。",
    cellularNetworkDetectedChoosePlaybackQuality: "偵測到行動網路 — 請選擇播放品質。",
    character: "角色",
    checkingAudioDubbingTracks: "正在檢查音訊配音音軌……",
    clearScreen: "清除螢幕",
    clearSearch: "清除搜尋",
    clearXRaySearch: "清除 X光搜尋",
    clipContainsSpoilers: "剪輯含有暴雷",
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
    containsSpoiler: "含有暴雷",
    containsSpoilers: "含有暴雷",
    contributionsHub: "貢獻中心 →",
    copyFailed: "複製失敗",
    createShortNow: "立即建立短影音",
    creatorAuthenticationRequired: "需要創作者驗證。",
    creatorsCanUploadLrcEnhancedLrc: "創作者可透過工作室音軌管理員上傳 .LRC、增強版 LRC（<mm:ss.xx>）或 .VTT 檔案。",
    dailyShortsLimitReached: "已達到每日短影音上限",
    danmakuIsDisabledByTheCreator: "彈幕已被創作者停用。",
    danmuColor: "彈幕顏色：",
    danmuCopied: "彈幕已複製",
    danmuDisabled: "彈幕已停用",
    danmuLiked: "已按讚彈幕",
    danmuPosted: "彈幕已發布！",
    danmuReported: "彈幕已檢舉",
    danmuSent: "彈幕已傳送！",
    danmuUnliked: "已取消按讚彈幕",
    defaultView: "預設檢視",
    delayLyrics025Seconds: "歌詞延後 0.25 秒",
    describeTypoTranslationFixOrTiming: "描述錯字、翻譯修正或時間偏移……",
    describeYourFeedbackOrIssue: "描述你的意見回饋或問題……",
    dislike: "不喜歡",
    dismissReminder: "關閉提醒",
    donTRecommendThisChannel: "不要推薦這個頻道",
    downloadBlockedWiFiOnlyDownload: "下載已封鎖：行動網路下僅限無線網路下載政策已啟用。",
    editedApprovedByOwner: "已由擁有者編輯並核准。",
    embedUnavailable: "無法嵌入",
    embeddingIsNotAllowedForThis: "這部影片不允許嵌入。",
    endS: "結束（秒）",
    endSeconds: "結束（秒）",
    endScreenRecommendations: "片尾推薦",
    endTimeMustBeGreaterThan: "結束時間必須晚於開始時間。",
    enterParentalPin: "輸入家長個人識別碼",
    errorLoadingMedia: "載入媒體時發生錯誤。",
    exitFullscreen: "退出全螢幕",
    exitFullscreenKaraokeView: "退出全螢幕卡拉 OK 檢視",
    expandPlayer: "展開播放器",
    factDescriptionOrContextForThis: "這個時間戳記的事實說明或背景……",
    failedSendingFeedback: "傳送意見回饋失敗",
    failedToCancelTimeCapsule: "取消時間膠囊失敗。",
    failedToCaptureVideoFrame: "擷取影片畫面失敗。",
    failedToCreateScreenshotImageFile: "建立螢幕截圖圖片檔案失敗。",
    failedToDeleteClip: "刪除剪輯失敗。",
    failedToLoadEmbedPlayer: "載入嵌入播放器失敗。",
    failedToLoadLyricsFile: "載入歌詞檔案失敗。",
    failedToLoadLyricsTrack: "載入歌詞音軌失敗。",
    failedToLoadShortVideo: "載入短影音影片失敗",
    failedToPostComment: "發布留言失敗",
    failedToRecordVideoLoop: "錄製影片循環失敗。",
    failedToRestartInteractiveStoryPath: "重新開始互動故事路徑失敗。",
    failedToSaveNote: "儲存備註失敗。",
    failedToSaveOffline: "儲存離線內容失敗",
    failedToScheduleTimeCapsule: "排程時間膠囊失敗。",
    failedToSendXRaySuggestion: "傳送 X光建議失敗。",
    failedToUpdateTimeCapsule: "更新時間膠囊失敗。",
    featuredClip: "精選剪輯",
    follow_2: "追蹤",
    followYourFavoriteCreatorsSoTheir: "追蹤你最愛的創作者，讓他們的短影片出現在這個分頁中。",
    followers: "追蹤者",
    following: "追蹤中",
    frameSavedToDevice: "畫面已儲存到裝置。",
    fullscreen: "全螢幕",
    fullscreenKaraokeMode: "全螢幕卡拉 OK 模式",
    fullscreenKaraokeMode_2: "全螢幕卡拉 OK 模式",
    hiddenFromRecommendations: "已從推薦中隱藏",
    highlights: "精選",
    highlightsReelFinishedPlaying: "精選輯已播放完畢。",
    includeActiveSubtitleOverlay: "包含使用中的字幕覆蓋",
    instrumentalMode: "伴奏模式",
    instrumentalUnavailable: "無伴奏可用",
    invalidCaptionFile: "字幕檔案無效：",
    invalidVideoId: "影片 ID 無效。",
    invalidXRayCardCategory: "X光卡片類別無效。",
    invalidXRayCardImageUrl: "X光卡片圖片網址無效。",
    jumpTo: "跳到",
    kurotubeClip: "庫羅影片剪輯",
    likeClip: "按讚剪輯",
    likeShort: "按讚短影音",
    linkCopiedToClipboard: "連結已複製到剪貼簿",
    linkMustBeAValidHttp: "連結必須是有效的 http(s) 網址或內部路徑（/watch/……）。",
    loadingAndParsingLyrics: "正在載入並解析歌詞……",
    loadingKurotubeEmbedPlayer: "正在載入庫羅影片嵌入播放器……",
    loadingKurotubeShorts916: "正在載入庫羅影片短影音 9:16……",
    loadingSubtitleLanguages: "正在載入字幕語言……",
    loadingVideo: "正在載入影片……",
    locationSetting: "位置／設定",
    lockScreen: "鎖定螢幕",
    lockedTapLock: "已鎖定 • 點按鎖定圖示",
    loopMax5s: "循環（上限 5 秒）",
    loopDuration: "循環時長",
    loopThisLine: "循環這一行：",
    lyrics: "歌詞",
    lyricsFileContentIsEmptyOr: "歌詞檔案內容為空或無法讀取。",
    lyricsFormatWarnings: "歌詞格式警告",
    manageTimeSettings: "管理時間設定",
    markDanmuAsSpoiler: "將彈幕標示為暴雷",
    markdownNoteSaved: "標記語言備註已儲存！",
    markedAsNotInterested: "已標示為沒興趣",
    mediarecorderRecordingIsNotSupportedOn: "此瀏覽器不支援 MediaRecorder 錄製。",
    minimizeToMiniplayer: "縮小為迷你播放器",
    musicOst: "音樂／原聲帶",
    newText: "新",
    nextEpisode: "下一集",
    noCastDevicesFoundOnCurrent: "在目前網路上找不到投放裝置。",
    noClipsPublishedYet: "尚無已發布的剪輯",
    noInstrumentalAudioTrackProvidedBy: "創作者未提供伴奏音軌。",
    noLiveShortsRightNow: "目前沒有直播短影音",
    noLyricsTrackYet: "尚無歌詞音軌",
    noMessagesInTheWaitingRoom: "等候室中尚無訊息。跟創作者和其他觀眾打聲招呼吧！",
    noNativeCastReceiverAvailableIn: "此網頁檢視中沒有可用的原生投放接收器。",
    noShortsFromFollowedChannelsYet: "尚無來自追蹤頻道的短影音",
    noSyncedLyricsHaveBeenAdded: "這部影片尚未新增同步歌詞。",
    noValidTimestampedLyricLinesFound: "在這個音軌中找不到有效的含時間戳記歌詞行。",
    noXRayCardsMatchYour: "沒有符合你篩選條件的 X光卡片。",
    notInterested: "沒興趣",
    noteTheCreatorHasNotUploaded: "注意：創作者尚未為這部影片上傳專用的伴奏音軌。",
    nowShowing: "現正播放",
    onlyTheVideoOwnerCanEdit: "只有影片擁有者可以編輯官方 X光卡片。",
    onlyTheVideoOwnerCanModerate: "只有影片擁有者可以審核 X光卡片建議。",
    openAnyVideoAndPressThe: "開啟任一影片並按下播放器中的「剪輯」按鈕，即可裁剪 5–60 秒的片段。",
    openSourceVideo: "開啟來源影片",
    original: "原始",
    originalAudio: "原始音訊",
    originalAudio_2: "原始音訊",
    originalBy: "原作：",
    originalVideo: "原始影片",
    originalVideoResolutionStream: "原始影片解析度串流",
    ownerDisabledCapturesForThisVideo: "擁有者已停用這部影片的擷取功能。",
    pauseVideo: "暫停影片",
    pictureInPictureIsDisabledIn: "子母畫面已在播放設定中停用。",
    pictureInPictureUnavailable: "子母畫面無法使用",
    playClipSegment: "播放剪輯片段",
    playShort: "播放短影音",
    playVideo: "播放影片",
    playbackEnded: "播放已結束。",
    playbackFeedbackSubmitted: "播放意見回饋已提交！",
    playbackPosition: "播放位置",
    playerSettings: "播放器設定",
    playingVideo: "正在播放影片。",
    position: "位置",
    premiereLive: "首播直播",
    premiereWaitingRoom: "首播等候室",
    preparingMedia: "正在準備媒體……",
    quickShare: "快速分享",
    readyToScanForRemotePlayback: "已就緒，可掃描遠端播放／外部顯示器。",
    recordedLoopOutputIsEmptyEnsure: "錄製的循環輸出為空。請確認影片正在播放且支援跨來源資源共用。",
    reference: "參考資料",
    rejectedByVideoOwner: "已被影片擁有者拒絕。",
    releaseToMinimize: "放開以縮小",
    resetLyricsOffset: "重設歌詞偏移",
    resizeSignLanguageWindow: "調整手語視窗大小",
    restart: "重新開始",
    retakeFrame: "重新擷取畫面",
    revealClip: "顯示剪輯",
    revealVideo: "顯示影片",
    sceneXRay: "場景 X光",
    scheduledPremiere: "已排程首播：",
    screenLockedTapLockToUnlock: "螢幕已鎖定。點按鎖定圖示以解鎖。",
    screenshotFrame: "螢幕截圖畫面",
    screenshotQuickSharingIsActive: "螢幕截圖快速分享已啟用",
    searchCharactersVoiceActorsMusicOr: "搜尋角色、聲優、音樂或冷知識……",
    searchClipTitleSourceVideoOr: "搜尋剪輯標題、來源影片或創作者……",
    searchClips: "搜尋剪輯",
    searchShorts: "搜尋短影音",
    searchTitleCreatorOrTag: "搜尋標題、創作者或 #標籤……",
    segments: "片段",
    selectAudioTrack: "選取音軌",
    selectLyricsTrack: "選取歌詞音軌",
    selectSubtitles: "選取字幕",
    send: "傳送",
    sendComment: "傳送留言",
    sendFeedback: "傳送意見回饋",
    sendShortsFeedback: "傳送短影音意見回饋",
    sent: "已傳送！",
    settingsMenu: "設定選單",
    shareClip: "分享剪輯",
    shortDescription: "簡短說明",
    shortNotFound: "找不到短影音",
    shortSubtitleOptionalEGCv: "簡短副標題（選填，例如 CV：神谷浩史）",
    shortXRayCardDescriptionIs: "需要簡短的 X光卡片說明。",
    shortsOptions: "短影音選項",
    shortsVideoOptions: "短影音影片選項",
    showAllShorts: "顯示所有短影音",
    showScreenUi: "顯示螢幕介面",
    showShort: "顯示短影音",
    showUi: "顯示介面",
    sign: "手語",
    signInToBlock: "登入以封鎖",
    signInToFollow: "登入以追蹤",
    signInToLikeClips: "登入以按讚剪輯。",
    signInToReact: "登入以回應",
    signInToReport: "登入以檢舉",
    signInToSaveStoryChoices: "登入以儲存故事選擇。",
    signInToSendPremiereChat: "登入以傳送首播聊天訊息。",
    signInWithAnActiveAccount: "使用使用中的帳號登入以管理 X光卡片。",
    signInWithAnActiveAccount_2: "使用使用中的帳號登入以提交 X光卡片建議。",
    signLanguageInterpreter: "手語翻譯員",
    signLanguageWindowUseArrowKeys: "手語視窗（使用方向鍵移動）",
    skip: "跳過",
    sleepModeActiveAutoPlayPaused: "睡眠模式使用中 — 自動播放已暫停。",
    sleepTimerFinishedPlaybackPaused: "睡眠定時器已結束，播放已暫停。",
    spoilerGuardActiveTapToReveal: "防暴雷已啟用 — 點按影片以顯示",
    spoilerGuardIsHidingThisShort: "防暴雷正在隱藏這部短影音，以保護你的觀看體驗。",
    spoilerHeavyVideo: "暴雷較多的影片",
    startS: "開始（秒）",
    startAndEndTimesMustBe: "開始與結束時間必須為非負數。",
    stopLoop: "停止循環",
    style: "樣式：",
    subOff: "字幕關閉",
    submitToModerationQueue: "提交至審核佇列",
    submittingSuggestion: "正在提交建議……",
    subtitleFeedback: "字幕意見回饋",
    subtitleFeedbackSent: "字幕意見回饋已傳送！",
    subtitlesChanged: "字幕已變更。",
    subtitlesOff: "字幕已關閉",
    suggestCard: "建議卡片",
    suggestXRayCardToCreator: "向創作者建議 X光卡片",
    switchToVideo: "切換到影片",
    switchedBackToOriginalVocals: "已切換回原唱",
    switchedToOriginalAudioText: "已切換到原始音訊與文字",
    syncAdjustment: "同步調整",
    syncedLyricsKaraoke: "同步歌詞與卡拉 OK",
    syncedLyricsKaraokeMode: "同步歌詞與卡拉 OK 模式",
    tapPlayToStartPlayback: "點按播放以開始播放",
    tapToReveal: "點按以顯示",
    tapToRevealClip: "點按以顯示剪輯",
    tapToRevealThisXRay: "點按以顯示這項 X光資訊",
    theVideoOwnerDisabledFrameLoop: "影片擁有者已停用這部影片的畫面與循環擷取功能。",
    theaterMode: "劇院模式",
    thisSdhSubtitleTrackHasA: "這個聽障字幕字幕音軌的時間戳記格式已損毀或無效。",
    thisVideoDoesNotHaveAny: "這部影片尚無任何字幕語言音軌。",
    thisVideoIsMarkedAsSpoiler: "這部影片已被創作者標示為暴雷較多。",
    thisVideoOnlyProvidesOriginalAudio: "這部影片僅提供原始音訊，沒有額外的配音音軌。",
    thisWebviewDoesNotExposeNative: "這個網頁檢視未提供原生遠端播放應用程式介面。請複製下方連結，在電視或外部播放器上開啟。",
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
    videoQuality: "影片品質",
    videoSceneXRay: "影片場景 X光",
    videoSourceDoesNotAllowCanvas: "影片來源不允許畫布錄製（跨來源資源共用）。",
    videoSourceIsRestrictedByCors: "影片來源受到跨來源資源共用限制，因此無法匯出畫面。",
    viewOriginal: "查看原文",
    viewReset: "檢視已重設",
    vocalsOffInstrumental: "人聲：關閉（伴奏）",
    voiceActor: "聲優",
    volume: "音量",
    waitingRoomActive: "等候室使用中",
    watchFull: "觀看完整版",
    watchLater: "稍後觀看",
    watchOnKurotube: "在庫羅影片上觀看",
    watchPartyRoom: "一起看房間",
    watching: "觀看中",
    webpCompact: "WebP（精簡）",
    willPauseAtEndOfEpisode: "將在劇集結束時暫停",
    writeAComment: "寫一則留言……",
    writeALiveChatMessage: "寫一則即時聊天訊息……",
    xRayCardSuggestionNotFound: "找不到 X光卡片建議。",
    xRayCardSuggestionSentTo: "X光卡片建議已傳送到創作者審核佇列。",
    xRayCardTitleIsRequired: "需要 X光卡片標題。",
    xRayCardTitleMustBe: "X光卡片標題必須為 80 個字元以下。",
    xRayVideoInfo: "X光影片資訊",
  },
  downloads: {
    allOfflineVideosRemoved: "所有離線影片已移除",
    allOfflineVideosWereRemovedDownload: "所有離線影片已移除。下載你最愛的影片，在沒有行動數據時觀看。",
    deleteAllDownloadedVideos: "要刪除所有已下載的影片嗎？",
    downloadPausedBecauseDownloadOverWi: "下載已暫停，因為在行動網路連線下已啟用「僅透過無線網路下載」。",
    downloaded: "已下載",
    downloads: "下載",
    fileSize: "檔案大小",
    formatCodec: "格式與編解碼器",
    free: "免費",
    internalAppStorage: "應用程式內部儲存空間",
    loadingMoreDownloadedVideos: "正在載入更多已下載的影片……",
    manage: "管理",
    noDownloadedVideosYet: "尚無已下載的影片",
    noOfflineVideosToPlay: "沒有可播放的離線影片",
    offlineDemoDownloadsRestored: "離線示範下載已還原",
    offlineFileDetails: "離線檔案詳細資訊",
    offlineVideoOptions: "離線影片選項",
    playAll: "全部播放",
    playOfflineVideo: "播放離線影片",
    playingOffline: "離線播放中",
    removeFromOfflineStorage: "從離線儲存空間中移除",
    restoreOfflineDemoCollection: "還原離線示範收藏",
    smartRecommendedDownloads: "智慧推薦下載",
    storage: "儲存空間",
    targetQuality: "目標品質",
    title: "標題",
    videosBelowCanBePlayedAnytime: "下方的影片可隨時播放，不需要網際網路連線或行動數據。",
    wiFiOnlyOn: "僅無線網路：開啟",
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
    accountIsRestricted: "帳號受到限制。",
    activeTitles: "使用中的稱號",
    addAShortNoteOptional: "新增簡短備註（選填）……",
    addChannels: "新增頻道",
    addPoll: "新增投票",
    addToCategory: "新增到類別",
    addToPlaylist: "加入播放清單",
    addYourQuoteComment: "新增你的引用留言……",
    addedToWatchLater: "已加入稍後觀看",
    airing: "播出中",
    airingNow: "現正播出",
    allHours: "所有時段",
    allSubscriptions: "所有訂閱",
    allowFollowersToParticipateBySending: "允許追蹤者透過傳送貼文與回覆參與",
    allowFollowersToSubmitPostsIn: "允許追蹤者在你的貼文分頁提交貼文",
    analytics: "數據分析",
    animatedGifBannerUploaded: "動畫 GIF 橫幅已上傳！",
    animationAndSeriesCollectionsCuratedBy: "由創作者策劃的動畫與影集合集。",
    animeSeries: "動畫／影集",
    animeFanClubsCuratedTopicsChat: "動畫粉絲俱樂部、精選主題、聊天室與一起看派對活動。",
    appearanceIdentityStudioLinks: "外觀、身分與工作室連結",
    approved50Exp: "已通過（＋50 經驗值）",
    archiveChat: "封存聊天",
    attachImage: "附加圖片",
    attachKurotubeVideo: "附加庫羅影片影片",
    attachPhoto: "附加相片",
    attachVideo: "附加影片",
    attachedVideo: "已附加影片",
    attachment_2: "附件",
    audioDubbing: "語音配音",
    autoPublish: "自動發布",
    autoPublishSchedule: "自動發布排程",
    automaticallySyncedForEveryVideoAnd: "你觀看的每支影片與短片都會自動同步。",
    avatarUpdated: "頭像已更新！",
    backToCircleDirectory: "回到圈子目錄",
    backToMessagesList: "回到訊息列表",
    backToProfileMenu: "回到個人檔案選單",
    backToSeriesHub: "回到影集中心",
    backToToday: "回到今天",
    banFromCircle: "從圈子封鎖",
    bannedMembers: "已封鎖成員",
    bannerSafeArea: "橫幅安全範圍",
    beFriendlyRespectFellowMembersNo: "友善對待並尊重其他成員\n請勿發布未標示劇透",
    beFriendlyAndRespectFellowMembers: "友善對待並尊重其他成員。",
    blockUser: "封鎖使用者",
    bookmarkFavoriteTimestamp: "收藏喜愛的時間戳記",
    bookmarkMomentStartSec: "收藏時刻開始（秒）",
    braveSoulGoForgeThoseTrending: "勇者啊！快去打造那些熱門留言吧！",
    broadcasts: "播出",
    byPopularity: "依人氣",
    calendar: "行事曆",
    cannotSanctionTheCircleOwner: "無法處分圈子擁有者。",
    cannotSendMessageDueToAn: "因啟用封鎖，無法傳送訊息。",
    cannotStartAConversationBecauseOne: "因其中一方已封鎖對方，無法開始對話。",
    canvasIsUnavailableInNonBrowser: "畫布在非瀏覽器環境中無法使用。",
    capsuleTimezone: "時光膠囊時區",
    categories: "分類",
    categoriesMenu: "分類選單",
    categoriesOfChannels: "頻道分類",
    categorizeThisChannelForEasierAccess: "為這個頻道分類，方便日後取用",
    categoryDeleted: "分類已刪除。",
    categoryFilter: "分類篩選：",
    categoryNameCannotBeEmpty: "分類名稱不可空白。",
    categoryOptions: "分類選項",
    categoryTitle: "分類標題……",
    categoryUpdated: "分類已更新！",
    ch: "頻道",
    changeBanner: "更換橫幅",
    changeWatchlistStatus: "變更追劇清單狀態",
    channelBannerUpdated: "頻道橫幅已更新！",
    channelBio: "頻道簡介",
    channelBioMax3000Words: "頻道簡介最多 3000 字",
    channelCategoriesUpdated: "頻道分類已更新！",
    channelClub: "頻道俱樂部",
    channelCommunityLinkCopiedToClipboard: "頻道社群連結已複製到剪貼簿！",
    channelDisplayName: "頻道顯示名稱",
    channelIdentity: "頻道身分",
    channelLinkCopiedToClipboard: "頻道連結已複製到剪貼簿！",
    channelName: "頻道名稱",
    channelNameCannotBeEmpty: "頻道名稱不可空白",
    channelNotFound: "找不到頻道",
    channelSavedToCategory: "頻道已儲存到分類！",
    channelUrl: "頻道網址",
    channels: "頻道",
    channelsSelected: "個頻道已選取",
    channelsYouFollowAreHiddenFrom: "你追蹤的頻道已對訪客隱藏",
    chatAttachment: "聊天附件",
    chatRoomIsQuietSayHello: "聊天室很安靜。跟成員打聲招呼吧！",
    chatRoomModerationRules: "聊天室審核與規則",
    chatRooms: "聊天室",
    choosePhotoFromDevice: "從裝置選擇相片",
    chooseVideoToSend: "選擇要傳送的影片",
    circleBanRemoved: "圈子封鎖已解除。",
    circleCategory: "圈子分類",
    circleInviteCode: "圈子邀請碼",
    circleModerationSettingsSaved: "圈子審核設定已儲存！",
    circleName: "圈子名稱",
    circleNameIsRequired: "圈子名稱為必填。",
    circleNotFound: "找不到圈子。",
    circleOwnerCannotLeaveBeforeDeleting: "圈子擁有者須先刪除或轉移所有權，才能離開。",
    circleRules: "圈子規則",
    circleRules1PerLine: "圈子規則（每行一條）",
    circlesCommunities: "圈子與社群",
    claimEpisodeTranslationOrVoiceDubbing: "領取單集翻譯或語音配音任務，上傳你的音軌，經創作者核准後即可獲得公會獎勵。",
    claimedBy: "領取者",
    classicBroadcastAlmanac: "經典播出年鑑",
    clipsMoments: "剪輯與時刻",
    closeComposer: "關閉編輯器",
    closeForm: "關閉表單",
    closeImage: "關閉圖片",
    closeOptions: "關閉選項",
    closePreview: "關閉預覽",
    collapseReplies: "收合回覆",
    collectionOfVideosYouHaveLiked: "你按讚過的影片合集。",
    commentCannotBeEmpty: "留言不可空白。",
    commentOptions: "留言選項",
    commentsDanmaku: "留言／彈幕",
    commentsAreTurnedOffByThe: "這支影片的留言已由創作者關閉。",
    communityRequested: "社群許願",
    communityScoreDistribution: "社群評分分布",
    communitySettings: "社群設定",
    completed: "已完成",
    connectedLinks: "已連結的連結",
    contextNoteOrTranslationStyle: "背景說明或翻譯風格……",
    contributionNotFound: "找不到投稿。",
    contributionsAreDisabledByTheVideo: "投稿已由影片擁有者停用。",
    conversationArchived: "對話已封存。",
    conversationNotFound: "找不到對話。",
    conversations: "對話",
    copyInviteCode: "複製邀請碼",
    create: "建立",
    createCategory: "建立分類",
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
    createYourFirstCircleForAnime: "建立你的第一個圈子，討論動畫、主題或頻道粉絲俱樂部吧！",
    creatorViewerOnKurotube: "庫羅影片上的創作者與觀眾。",
    creatorLiveStreamsWillAppearHere: "創作者直播將自動顯示在這裡。",
    creatorQuickTemplates: "創作者快速範本",
    curatedMultiSeasonEpisodesAutoTracked: "精選多季集數、自動追蹤進度與追劇清單管理。",
    curatedVideoAndAnimationCreatorOn: "庫羅影片上的精選影片與動畫創作者。",
    daytime: "白天",
    decline: "拒絕",
    declineRequest: "拒絕請求",
    deleteCategory: "刪除分類",
    deleteComment: "刪除留言",
    deleteMessage: "刪除訊息",
    deletePost: "刪除貼文",
    demoteToMember: "降為成員",
    describeTheFocusOfThisCircle: "描述這個圈子的主題……",
    directMessages: "私訊",
    discoverSeries: "探索影集",
    discussion: "討論",
    discussionPosted: "討論已發布！",
    dislikeComment: "不喜歡這則留言",
    dismissCard: "關閉卡片",
    doesNotMeetSyncOrAudio: "尚未達到同步或音訊品質標準。",
    downloadPausedBecauseDownloadOverWi: "下載已暫停，因為已啟用「僅透過無線網路下載」，目前使用行動網路。",
    downloadPausedBecauseDownloadOverWi_2: "下載已暫停，因為「僅透過無線網路下載」模式已啟用，目前使用行動網路。",
    downloadPngMemoryCard: "下載 PNG 回憶卡",
    downloadVideoSaveOffline: "下載影片（離線儲存）",
    dropped: "已棄追",
    dubbingAudioFormatMustBeMp3: "配音音訊格式須為 .mp3、.wav、.ogg、.webm、.m4a 或 .mp4。",
    dynamicPost: "動態貼文",
    earlier: "較早",
    editCategory: "編輯分類",
    editCategory_2: "編輯分類",
    editChannel: "編輯頻道",
    editMessage: "編輯訊息",
    editPost: "編輯貼文",
    editPost_2: "編輯貼文",
    editTimeCapsule: "編輯時光膠囊",
    edited: "已編輯",
    editingMessage: "正在編輯訊息……",
    emojiReaction: "表情符號反應",
    enterACircleInviteCode: "輸入圈子邀請碼。",
    episodeTitleAndReferenceVideoAre: "單集標題與參考影片為必填。",
    episodes: "集數",
    episodesWatched: "已觀看集數",
    eventNotFound: "找不到活動。",
    eventTitle: "活動標題",
    exampleMangaSpoilers: "範例：manga-spoilers",
    exampleMechaAnimeFanClub: "範例：機甲動畫粉絲俱樂部",
    exampleSpecialEpisodeWatchParty: "範例：特別篇一起看派對",
    exploreCircles: "探索圈子",
    exploreVideos: "探索影片",
    failedToCreateCircle: "建立圈子失敗。",
    failedToCreateEvent: "建立活動失敗。",
    failedToCreateGroup: "建立群組失敗。",
    failedToCreateQuestRequest: "建立任務請求失敗。",
    failedToCreateRoom: "建立聊天室失敗。",
    failedToExportMemoryCard: "匯出回憶卡失敗。",
    failedToGenerateMemoryPng: "產生回憶 PNG 失敗。",
    failedToImportPlaylistsJson: "匯入播放清單 JSON 失敗。",
    failedToInitialize2dCanvasContext: "初始化 2D 畫布內容失敗。",
    failedToPostSeriesDiscussion: "發布影集討論失敗。",
    failedToProcessAvatar: "處理頭像失敗：",
    failedToProcessBanner: "處理橫幅失敗：",
    failedToProcessQuestClaim: "處理任務領取失敗。",
    failedToQuoteRepost: "引用轉發失敗。",
    failedToRenderMemoryCardPreview: "轉譯回憶卡預覽失敗。",
    failedToRepost: "轉發失敗。",
    failedToSavePost: "儲存貼文失敗。",
    failedToSaveProfile: "儲存個人檔案失敗",
    failedToSaveSettings: "儲存設定失敗。",
    failedToSendChatRoomMessage: "傳送聊天室訊息失敗。",
    failedToSendComment: "傳送留言失敗。",
    failedToSendMessage: "傳送訊息失敗。",
    failedToSendToThisUser: "傳送給這位使用者失敗。",
    failedToShareVideoToChat: "分享影片到聊天失敗。",
    failedToUnfollow: "取消追蹤失敗",
    failedToUpdateFollowStatus: "更新追蹤狀態失敗",
    failedToUpdateMembership: "更新成員資格失敗。",
    failedToUpdateWatchlist: "更新追劇清單失敗。",
    fanForum: "粉絲論壇",
    fanForumOpenFollowersCanAlso: "粉絲論壇已開放——追蹤者也可以建立貼文。",
    featuredAnimatedSeriesOnKurotube: "庫羅影片上的精選動畫影集。",
    featuredPostPinnedToTop: "精選貼文已置頂",
    flashbackOfWatchedVideosMomentClips: "歷年觀看影片、時刻剪輯與徽章回顧",
    followAtLeast1SeriesFirst: "請先追蹤至少 1 部影集，才能將排程匯出到你的行事曆（.ics）。",
    followCreatorsFirstToAddThem: "請先追蹤創作者，才能將他們加入分類。",
    followThisChannel: "追蹤這個頻道",
    followYourFavoriteCreatorsBelowSo: "追蹤下方你喜愛的創作者，他們就會出現在你的訂閱列表與分類中。",
    followedChannelsHaveNoVideoUploads: "追蹤的頻道尚無上傳影片。",
    followerDiscussionForum: "追蹤者討論論壇",
    followerPostsEnabled: "已啟用追蹤者貼文",
    followersFollowingListIsPrivatePer: "追蹤者與追蹤中列表依隱私設定設為私人。",
    followingSeries: "追蹤影集中！",
    fullSchedule: "完整排程",
    gallery: "相簿",
    generalTopic: "一般主題",
    generateNewCode: "產生新代碼",
    group: "群組",
    groupChat: "群組聊天",
    groupChatNameIsRequired: "群組聊天名稱為必填。",
    groupChatName: "群組聊天名稱……",
    groupChatsSupportUpTo50: "群組聊天最多支援 50 位成員。",
    haveAnInviteCodeEnterCode: "有邀請碼嗎？請輸入代碼……",
    hideFollowingList: "隱藏追蹤中列表",
    hideSceneStrip: "隱藏場景條",
    hideSpoilers: "隱藏劇透",
    highQualityAnimationMusicVideoAnd: "高品質動畫、音樂影片與獨立紀錄片頻道。",
    history: "歷史紀錄",
    historyOptions: "歷史紀錄選項",
    image: "圖片",
    imagePreview: "圖片預覽",
    importJson: "匯入 JSON",
    inProgress: "進行中",
    incognitoModeIsActiveCurrentWatches: "無痕模式已啟用：目前的觀看紀錄與私人保險庫項目絕不會加入回憶。",
    incomingMessageRequests: "收到的訊息請求",
    independentCreativeChannelOnKurotubeShowcasing: "庫羅影片上的獨立創意頻道，展示原創動畫、J-pop 音樂影片、幕後紀錄片與獨家視覺作品。",
    interactionVisibility: "互動與可見度",
    invalidChatRoomName: "聊天室名稱無效。",
    invalidReleaseTime: "發布時間無效。",
    invalidSeasonForThisSeries: "這部影集的季別無效。",
    inviteCodeIsInvalidOrExpired: "邀請碼無效或已過期。",
    inviteCodeUpdated: "邀請碼已更新。",
    isNotSomeoneYouFollowAccept: "不是你追蹤的人。要接受訊息請求嗎？",
    isTyping: "正在輸入……",
    join: "加入",
    joinRequestSentToModerators: "加入請求已傳送給管理員！",
    joinRequests: "加入請求",
    joinRoom: "加入聊天室",
    joinThisCircleFirstToSend: "請先加入這個圈子，才能傳送訊息。",
    joinedOnOct142025: "於 2025 年 10 月 14 日加入",
    k: "千",
    kickMember: "踢出成員",
    kidsProfileName: "兒童個人檔案名稱……",
    kurotubeStickers: "庫羅影片貼圖",
    kurotubeUser: "庫羅影片使用者",
    languageAndSubtitleSupportIsAvailable: "語言與字幕支援提供印尼文、英文（美國）、英文（英國）、日文、韓文、中文、西班牙文、法文、德文、葡萄牙文、阿拉伯文、泰文、越南文與俄文。",
    languageAndTrackLabelAreRequired: "語言與音軌標籤為必填。",
    languageCodeIsRequired: "語言代碼為必填。",
    latest: "最新",
    latestAnimation: "最新動畫",
    levelTier: "等級階層",
    library: "媒體庫",
    liked: "已按讚",
    likedClip: "按讚的剪輯",
    likedVideos: "按讚的影片",
    likedVideos_2: "按讚的影片",
    linkCopied: "連結已複製！",
    linkVideo: "連結影片",
    links: "連結",
    loadingChannel: "正在載入頻道……",
    loadingCircle: "正在載入圈子……",
    loadingCircles: "正在載入圈子……",
    loadingComments: "正在載入留言……",
    loadingMemoriesArchive: "正在載入回憶封存……",
    loadingQuestBoard: "正在載入任務看板……",
    loadingSchedule: "正在載入排程……",
    loadingSeries: "正在載入影集……",
    m: "百萬",
    managePlaylistsInStudio: "在工作室管理播放清單",
    markAsSpoiler: "標示為劇透",
    markCommentAsSpoiler: "將留言標示為劇透",
    markWatched: "標示為已觀看",
    maximum9ImagesPerPost: "每則貼文最多 9 張圖片。",
    maximumGifFileSizeIs15: "GIF 檔案大小上限為 15 MB",
    member: "成員",
    memberBannedFromCircle: "成員已從圈子封鎖。",
    memberKicked: "成員已踢出。",
    members: "成員",
    membersList: "成員列表",
    memoriesCategoryFilter: "回憶分類篩選",
    memoriesTimezone: "回憶時區",
    memoryCardIsReadyToShare: "回憶卡已可分享！",
    memoryCardSharingCancelled: "回憶卡分享已取消。",
    message: "訊息",
    messageFilteredSmartFilterBlockedWords: "訊息已篩選（智慧篩選／封鎖字詞）——點按以顯示",
    messageRequestAccepted: "訊息請求已接受！",
    messageRequestDeclined: "訊息請求已拒絕。",
    messageUpdated: "訊息已更新。",
    more: "更多",
    moreInfo: "更多資訊",
    moreOptions: "更多選項",
    mostRelevant: "最相關",
    mostVideos: "影片最多",
    mostViewed: "觀看次數最多",
    music: "音樂",
    muteChatNotifications: "靜音聊天通知",
    muteRemoved: "靜音已解除。",
    muteUser: "靜音使用者",
    myCircles: "我的圈子",
    myClip: "我的剪輯",
    mySubmissions: "我的投稿",
    new1On1Chat: "新一對一聊天",
    newCategory: "新分類",
    newCategory_2: "新分類",
    newCategoryCreated: "新分類已建立！",
    newPlaylist: "新播放清單",
    newPost: "新貼文",
    newRoom: "新聊天室",
    newestReleases: "最新發布",
    next: "下一步",
    nextDate: "下一個日期",
    nextDay: "下一天",
    nextMonth: "下一個月",
    next_2: "下一步：",
    night: "夜晚",
    noCategoriesYetTapNewCategory: "尚無分類。點按「＋新增分類」來建立。",
    noChannelCategoriesYet: "尚無頻道分類。",
    noChannelsInThisCategoryYet: "這個分類尚無頻道。",
    noCirclesFoundYet: "尚無找到圈子",
    noCommentsYetBeTheFirst: "尚無留言。成為第一個留言的人吧！",
    noCommentsYetBeTheFirst_2: "尚無留言。成為第一個留言的人吧！",
    noConversationsInThisTabYet: "這個分頁尚無對話。",
    noDiscussionsYet: "尚無討論。",
    noEpisodesAddedToThisSeason: "這季尚無新增集數。",
    noFollowedChannelsYet: "尚無追蹤頻道",
    noHistoryMatchesYourFilters: "沒有符合篩選條件的歷史紀錄。",
    noLiveStreamsRightNow: "目前沒有直播",
    noMatchingCategories: "沒有相符的分類。",
    noMatchingSeriesFound: "找不到相符的影集。",
    noMessagesYet: "尚無訊息",
    noMessagesYetStartAConversation: "尚無訊息。開始對話或分享你最愛的影片吧！",
    noPostsInThisCategoryYet: "這個分類尚無貼文。",
    noPostsInThisCircleYet: "這個圈子尚無貼文。",
    noRequestsMatchingThisFilter: "沒有符合此篩選條件的請求。",
    noScheduledEpisodesMatchThisFilter: "沒有符合此篩選條件的排定集數。",
    noSpamHarmfulLinksOrUnmarked: "禁止垃圾訊息、有害連結或未標示的劇透。",
    noVideos: "沒有影片",
    noVideosInThisCollectionYet: "這個合集尚無影片。",
    noVideosToPlay: "沒有可播放的影片",
    noWatchActivityYet: "尚無觀看活動。",
    noWatchPartyEventsScheduledYet: "尚無排定的一起看派對活動。",
    noWatchlistItemsInThisStatus: "此狀態沒有追劇清單項目。",
    none: "無",
    notAuthorizedToDeleteThisMessage: "你無權刪除這則訊息。",
    notAuthorizedToEditThisPost: "你無權編輯這則貼文。",
    notificationPreferenceUpdated: "通知偏好設定已更新。",
    off0s: "關閉（0 秒）",
    offAir: "停播",
    oldestReleases: "最舊發布",
    onKurotube: "在庫羅影片上",
    onAir: "播出中",
    ongoing: "連載中",
    onlyCreatorsOrAdminsCanManage: "只有創作者或管理員可以管理影集。",
    onlyTheCircleOwnerCanChange: "只有圈子擁有者可以變更管理員角色。",
    onlyTheCircleOwnerOrModerators: "只有圈子擁有者或管理員可以執行此操作。",
    onlyTheClaimerOrAnAdmin: "只有領取者或管理員可以釋出此領取。",
    onlyTheVideoOwnerCanChange: "只有影片擁有者可以變更投稿權限。",
    onlyTheVideoOwnerOrAn: "只有影片擁有者或管理員可以核准／拒絕此投稿。",
    openHistory: "開啟歷史紀錄",
    openVideoDetails: "開啟影片詳情",
    originalPostNotFound: "找不到原始貼文。",
    pauseHistory: "暫停歷史紀錄",
    pendingApproval: "等待核准",
    personalized: "個人化",
    photo: "相片",
    photoGallery: "相片藝廊",
    pin: "置頂",
    pinChat: "置頂聊天",
    pinPost: "置頂貼文",
    planToWatch: "計畫觀看",
    playAll: "全部播放",
    playInShorts: "在短片中播放",
    playNow: "立即播放",
    playlistMenu: "播放清單選單",
    playlistName: "播放清單名稱……",
    playlistOptions: "播放清單選項",
    playlistTitle: "播放清單標題",
    playlistsExportedToJson: "播放清單已匯出為 JSON！",
    pleaseSignInFirstToSave: "請先登入，才能儲存到追劇清單。",
    pleaseSignInFirstToSubmit: "請先登入，才能提交投稿。",
    pleaseSignInFirst: "請先登入。",
    pleaseSignInToFollowThis: "請登入以追蹤這部影集。",
    pleaseSignInToMarkEpisodes: "請登入以標示集數。",
    pleaseSignInToSubmitA: "請登入以提交評分。",
    pollNotFound: "找不到投票。",
    postContainsSpoilers: "貼文包含劇透",
    postContentCannotBeEmpty: "貼文內容不可空白。",
    postDeleted: "貼文已刪除。",
    postLinkCopiedToClipboard: "貼文連結已複製到剪貼簿",
    postLinkCopied: "貼文連結已複製！",
    postNewQuest: "發布新任務",
    postNotFound: "找不到貼文。",
    postOptions: "貼文選項",
    postPinnedToTopOfFeed: "貼文已置頂到動態頂部",
    postPinned: "貼文已置頂。",
    postScheduledForAutomaticPublishing: "貼文已排定自動發布。",
    postUpdated: "貼文已更新。",
    posting: "發布中……",
    posts: "貼文",
    prev: "上一則",
    previousDate: "上一個日期",
    previousDay: "上一天",
    previousMonth: "上一個月",
    privateApprovalCode: "私人（核准／代碼）",
    privateFollowingList: "私人追蹤中列表",
    privateVideos: "私人影片",
    profileAndChannelUpdated: "個人檔案與頻道已更新！",
    publicInstantJoin: "公開（立即加入）",
    publicOpenForum: "公開・開放論壇",
    publicVideos: "公開影片",
    publish: "發布",
    publishEvent: "發布活動",
    publishFailed: "發布失敗",
    publishRequest: "發布請求",
    questBoard: "任務看板",
    questClaimReleased: "任務領取已釋出。",
    questClaimedSubmitYourTrack: "任務已領取！請提交你的音軌。",
    questRequestPublished: "任務請求已發布！",
    quoteRepostPublished: "引用轉發已發布！",
    ratingScoreMustBeBetween1: "評分分數須介於 1 到 10 之間。",
    ratings: "評分",
    recentConversations: "近期對話",
    recentlyAdded: "最近新增",
    recentlyFollowed: "最近追蹤",
    recentlySubscribed: "最近訂閱",
    referenceVideoNotFoundInDatabase: "資料庫中找不到參考影片。",
    refreshMemories: "重新整理回憶",
    rejectionNote: "拒絕說明：",
    relatedZone: "相關專區",
    releaseCalendar: "發布行事曆",
    releaseScheduleNotFound: "找不到發布排程。",
    release: "發布：",
    released: "已發布",
    remind: "提醒",
    remindMe: "提醒我",
    reminded: "已提醒",
    reminderEnabledYouWillBeNotified: "提醒已啟用！發布時將通知你。",
    reminderRemoved: "提醒已移除。",
    reminderTurnedOff: "提醒已關閉。",
    removeAttachedVideo: "移除附加影片",
    removeFromHistory: "從歷史紀錄移除",
    removeFromHistory_2: "從歷史紀錄移除",
    removeLink: "移除連結",
    removeNewImage: "移除新圖片",
    removeOption: "移除選項",
    removedFromWatchHistory: "已從觀看紀錄移除",
    removedFromWatchLater: "已從稍後觀看移除",
    reply: "回覆",
    replyAdded: "回覆已新增",
    replyToMessage: "回覆訊息",
    replyingTo: "回覆對象",
    reportCircle: "檢舉圈子",
    reportMessage: "檢舉訊息",
    reportPost: "檢舉貼文",
    repost: "轉發",
    repostPreview: "轉發預覽",
    repostedToFeed: "已轉發到動態！",
    requestDeclined: "請求已拒絕。",
    requestNotFound: "找不到請求。",
    requestToJoin: "請求加入",
    resetDraft: "重設草稿",
    resetDraft_2: "重設草稿",
    resumeHistory: "恢復歷史紀錄",
    rsvpCancelled: "回覆已取消。",
    rules1PerLine: "規則（每行一條）",
    saveChanges: "儲存變更",
    saveChannelToCategory: "將頻道儲存到分類",
    saveChannelTo: "將頻道儲存到……",
    saveToWatchLater: "儲存到稍後觀看",
    savedOffline: "已離線儲存",
    savedPlaylistsArePrivate: "已儲存的播放清單為私人",
    savedTitles: "已儲存的標題",
    savedToWatchLater: "已儲存到稍後觀看",
    scheduleAsTimeCapsuleConfidentialUntil: "排定為時光膠囊（解鎖前保密）",
    schedulePost: "排定貼文",
    scheduleRelease: "排定發布",
    scheduleWatchParty: "排定一起看派對",
    searchCategories: "搜尋分類",
    searchCategories_2: "搜尋分類……",
    searchCategory: "搜尋分類",
    searchCircleNameOrTopic: "搜尋圈子名稱或 #主題……",
    searchConversations: "搜尋對話",
    searchConversations_2: "搜尋對話……",
    searchInChat: "在聊天中搜尋",
    searchKurotubeVideosToAttach: "搜尋要附加的庫羅影片影片……",
    searchMessagesOrVideoTitles: "搜尋訊息或影片標題……",
    searchNameOrUsername: "搜尋名稱或 @使用者名稱……",
    searchPosts: "搜尋貼文",
    searchPostsOrTopics: "搜尋貼文或主題……",
    searchSeriesOrTag: "搜尋影集或 #標籤……",
    searchUsersToDm: "搜尋要傳私訊的使用者……",
    searchVideoOrLanguage: "搜尋影片或語言……",
    searchVideoTitle: "搜尋影片標題……",
    searchVideoTitlesOrCreatorsIn: "在歷史紀錄中搜尋影片標題或創作者……",
    seasonNotFound: "找不到季別。",
    seasonTitleIsRequired: "季別標題為必填。",
    seasonsArchiveWatchlist: "季別封存與追劇清單",
    selectAVideoForWatchParty: "為一起看派對選擇一支影片。",
    selectAtLeast1OtherMember: "請至少選擇 1 位其他成員來建立群組聊天。",
    selectOrStartAChat: "選擇或開始聊天",
    selectVideo: "選擇影片",
    sendMessage: "傳送訊息",
    sendRealTime1On1: "傳送即時一對一訊息，或建立最多 50 位成員的群組，並分享庫羅影片影片。",
    sendRoomMessage: "傳送聊天室訊息",
    seriesCatalog: "影集目錄",
    seriesNotFound: "找不到影集。",
    seriesSpotlight: "影集焦點",
    seriesTitleIsRequired: "影集標題為必填。",
    seriesLevelDiscussionIsSeparateFrom: "影集層級討論與個別單集留言及彈幕是分開的。",
    shareAClipAnimeTheoryOr: "分享剪輯、動畫理論或你的最新動態……",
    shareAPreviewTheoryOrNext: "分享預告、理論或最新動態……",
    shareAnnouncementsProductionClipsOrQuestions: "分享公告、製作剪輯或問題……",
    shareLink: "分享連結",
    shareMemoryCard: "分享回憶卡",
    sharePost: "分享貼文",
    shareTheoriesOrSeriesLevelReview: "分享理論或影集層級評論……",
    shareToDynamicPostsFeed: "分享到動態貼文動態",
    shareVideoLink: "分享影片連結",
    shareVideoToChatPost: "分享影片到聊天／貼文",
    showAllCategories: "顯示所有分類",
    showOrHideSceneStrip: "顯示或隱藏場景條",
    shows: "節目",
    signInToClaimRequests: "請登入以領取請求。",
    signInToCreateAPlaylist: "請登入以建立播放清單。",
    signInToCreateASubtitle: "請登入以建立字幕／配音請求。",
    signInToDiscussThisSeries: "請登入以討論這部影集。",
    signInToEnableReleaseReminders: "請登入以啟用發布提醒。",
    signInToExportFollowedSeries: "請登入以匯出追蹤影集的行事曆。",
    signInToFollowThisSeries: "請登入以追蹤這部影集。",
    signInToLikePosts: "請登入以按讚貼文。",
    signInToManageYourWatchlist: "請登入以管理你的追劇清單",
    signInToMarkEpisodeProgress: "請登入以標示單集進度。",
    signInToRateThisSeries: "請登入以評分這部影集。",
    signInToReviewContributions: "請登入以審查投稿。",
    signInToSave: "請登入以儲存",
    signInToSaveToWatch: "請登入以儲存到稍後觀看",
    signInToSaveToYour: "請登入以儲存到你的追劇清單。",
    signInToSendVideosTo: "請登入以傳送影片到私訊或群組聊天。",
    signInToSharePosts: "請登入以分享貼文。",
    signInToUpvoteRequests: "請登入以贊成請求。",
    signInToUpvote: "請登入以贊成。",
    signInToViewFollowedChannels: "登入以查看追蹤的頻道",
    signInToVoteInPolls: "請登入以在投票中投票。",
    signInToYourKurotubeAccount: "登入你的庫羅影片帳號，即可傳送私訊並加入即時群組聊天。",
    simulcastReleaseCalendar: "同步播出發布行事曆",
    slowModeSeconds: "慢速模式（秒）",
    sortBy: "排序方式",
    start1On1Chat: "開始一對一聊天",
    startWatchingAnyVideoOrShort: "開始觀看任何影片或短片——你的活動就會顯示在這裡。",
    startsAt: "開始於",
    subProfileWithKidFriendlyContent: "設有兒童友善內容篩選的子個人檔案",
    submitTrack: "提交音軌",
    subscriptionOptions: "訂閱選項",
    subscriptionsExportedToOpml: "訂閱已匯出為訂閱清單",
    subscriptionsFeed: "訂閱動態",
    subtitleDubbingQuestBoard: "字幕與配音任務看板",
    subtitleFileHasNoValidDialogue: "字幕檔案沒有有效的對話提示。",
    subtitleFormatMustBeVttSrt: "字幕格式須為 .vtt、.srt 或 .ass/.ssa。",
    tapAnyHighlightedDateToInspect: "點按任何標示的日期以查看發布",
    tapCardForProfileFullCatalog: "點按卡片以查看個人檔案與完整目錄",
    targetEpisode: "目標單集",
    targetUserNotFound: "找不到目標使用者。",
    targetVideo: "目標影片",
    targetVideoNotFound: "找不到目標影片。",
    tellViewersAboutYourChannelAnd: "告訴觀眾你的頻道與上傳排程……",
    the15MinutePostEditWindow: "15 分鐘貼文編輯期限已過。",
    theAccountOwnerHasHiddenSaved: "帳號擁有者已依其隱私偏好隱藏已儲存的播放清單。",
    theChannelOwnerHasTemporarilyDisabled: "頻道擁有者已暫時停用追蹤者的貼文。",
    theCreatorDisabledCommunityContributionsFor: "創作者已停用這支影片的社群投稿。",
    thisRequestHasAlreadyBeenFulfilled: "此請求已完成。",
    thisUserDoesNotAcceptIncoming: "這位使用者不接受收到的訊息。",
    timeCapsule: "時光膠囊",
    timeCapsuleMode: "時光膠囊模式",
    timeCapsuleUnlockTime: "時光膠囊解鎖時間",
    timeCapsuleCommentContentIsLocked: "時光膠囊留言內容已鎖定，直到解鎖時間為止。",
    today: "今天",
    toggleWatchlist: "切換追劇清單",
    tomorrow1200: "明天 12:00",
    tonight1900: "今晚 19:00",
    topComments: "熱門留言",
    topRated: "最高評分",
    topic: "主題",
    topicTag: "主題標籤",
    totalEpisodes: "總集數",
    trackType: "音軌類型",
    translateComment: "翻譯留言",
    tryChangingYourSearchKeywordsOr: "試著更換搜尋關鍵字，或選擇「全部」篩選條件。",
    unableToOpenConversation: "無法開啟對話。",
    unableToOpenDmConversation: "無法開啟私訊對話。",
    unclaim: "取消領取",
    unfollow: "取消追蹤",
    unfollowedSeries: "已取消追蹤影集。",
    unsupportedFormatChoosePngJpgJpeg: "不支援的格式。請選擇 .png、.jpg、.jpeg、.heic 或 .gif",
    upTo9Images: "最多 9 張圖片",
    uploadImage: "上傳圖片",
    user: "使用者",
    videoFeed: "影片動態",
    videoLinkCopied: "影片連結已複製！",
    videoOptions: "影片選項",
    videoRemovedFromWatchHistory: "影片已從觀看紀錄移除。",
    videoSentToNewChat: "影片已傳送到新聊天！",
    videoSharedToConversation: "影片已分享到對話！",
    videoSharedToDynamicPostsFeed: "影片已分享到動態貼文動態！",
    videosYouSavedToWatchLater: "你儲存到稍後觀看的影片。",
    videosYouWatchWillAutomaticallyAppear: "你觀看的影片會自動顯示在這裡。",
    viewChannel: "查看頻道 →",
    viewFullWeeklySchedule: "查看完整每週排程",
    viewKurowrapped: "查看庫羅年度回顧",
    viewPlaylist: "查看播放清單",
    viewPlaylistDetails: "查看播放清單詳情",
    viewSeries: "查看影集",
    viewVideo: "查看影片",
    viewVideoFeed: "查看影片動態",
    viewer: "觀眾",
    viewingFollowersList: "正在查看追蹤者列表",
    visual: "視覺：",
    vote: "投票",
    votes: "票",
    votes_2: "票數",
    watchHistory: "觀看紀錄",
    watchHistoryIsEmpty: "觀看紀錄為空",
    watchHistoryRecordingPaused: "觀看紀錄錄製已暫停。",
    watchHistoryRecordingResumed: "觀看紀錄錄製已恢復。",
    watchParty: "一起看派對",
    watchPartyEventTitleIsRequired: "一起看派對活動標題為必填。",
    watchPartyScheduleCreated: "一起看派對排程已建立！",
    watchSeries: "觀看影集",
    watching: "觀看中",
    watchlist: "追劇清單",
    watchlistCompletion: "追劇清單完成度",
    watchlistStatus: "追劇清單狀態",
    watchlistStatus_2: "追劇清單狀態",
    watchlistUpdated: "追劇清單已更新",
    whenYouWatchAnimeCreateHighlight: "當你今天觀看動畫、建立精彩剪輯或解鎖徽章時，這些時刻將於明年同一天再次出現。",
    wordFilterCommaSeparated: "字詞篩選（以逗號分隔）",
    words: "字",
    writeAConfidentialMessageForThe: "寫一則給未來的保密訊息……",
    writeAMessageOrAttachMedia: "請先寫訊息或附加媒體。",
    writeAMessageAttachAnImage: "寫訊息、附加圖片，或選擇要傳送的影片。",
    writeAMessage: "寫訊息……",
    writeAReply: "寫回覆……",
    writeYourPostContentFirst: "請先寫貼文內容",
    yesterday: "昨天",
    you: "你",
    youAreBannedFromThisCircle: "你已被這個圈子封鎖。",
    youAreNotAMemberOf: "你不是這個對話的成員。",
    youCannotBlockOrMuteYour: "你無法封鎖或靜音自己的帳號。",
    youCannotEditThisMessage: "你無法編輯這則訊息。",
    youCannotMessageYourOwnAccount: "你無法傳訊息給自己的帳號。",
    youDoNotHavePermissionTo: "你無權編輯其他創作者擁有的影集。",
    youHaveNotSubmittedAnyContributions: "你尚未提交任何投稿。",
    youLeftTheCircle: "你已離開圈子。",
    yourAccountIsCurrentlyRestricted: "你的帳號目前受到限制。",
    yourAccountIsSuspendedAndCannot: "你的帳號已停權，無法進行社交互動。",
    yourCategory: "你的分類",
    yourCustomPlaylistsAndWatchLater: "你的自訂播放清單與稍後觀看合集。",
    yourRating110: "你的評分（1–10）",
  },
  studio: {
    sfxDetected: " • 已偵測到［音效］",
    speakerLabelsDetected: " • 已偵測到說話者標籤",
    areAutoDetected: " 會自動偵測）。",
    atOnce: " 一次。",
    selectChannelVideo: "-- 選擇頻道影片 --",
    optional: "（選填）",
    addEpisodeToSeason: "+ 將單集新增至季度",
    addOption: "+ 新增選項",
    msg_1LivekitCloudRunWebrtcSfu: "1. 直播套件／雲端執行即時通訊軟體轉發單元：直接從相機進行低延遲直播，並為每位創作者提供房間權杖。",
    msg_100Standard: "100（標準）",
    msg_2MuxLiveOrLivepeerStudio: "2. 多工直播或直播點工作室：從開放廣播軟體／行動應用程式接收即時訊息傳輸協定串流，並將超文字傳輸協定直播串流（.m3u8）網址散佈給庫羅影片播放器。",
    msg_250Strict: "250（嚴格）",
    msg_3MeanwhileUseThePremiereFeature: "3. 同時，使用上方的首播功能，透過等候室與即時聊天舉辦同步觀看派對。",
    msg_30QuickTest: "30（快速測試）",
    aRevokedApiKeyCannotBe: "已撤銷的應用程式介面金鑰無法輪換。請建立新的金鑰。",
    aRevokedWebhookCannotBeRe: "已撤銷的網路鉤子無法重新啟用。",
    aBExperimentStarted: "Ａ／Ｂ實驗已開始！",
    aBExperiments: "Ａ／Ｂ實驗",
    aBExperimentsTitleThumbnail: "Ａ／Ｂ實驗（標題與縮圖）",
    aVDurationDelta: "影音時長差異",
    accountSuspensionBan: "帳號停權（封鎖）",
    activeEventsOnVideo: "影片上的進行中活動",
    activeThumbnailPreview: "使用中的縮圖預覽",
    addCard: "新增卡片",
    addChapter: "新增章節",
    addCharacterVoiceActorMusicLocation: "在時間軸上新增角色、配音員、音樂、地點與冷知識詳細資訊",
    addDescription: "新增說明",
    addDetails: "新增詳細資訊",
    addEndScreen: "新增片尾畫面",
    addEventToTimeline: "將活動新增至時間軸",
    addFromGallery: "從圖庫新增",
    addOption_2: "新增選項",
    addRecordingLocationAndChooseA: "新增錄製地點並選擇一個庫羅影片分類專區",
    addShortsAudio: "新增短影音音訊",
    addToPlaylist: "新增至播放清單",
    addVideoInfoTrivia: "新增影片資訊與冷知識",
    addVideoInteractions: "新增影片互動",
    addWebhookSubscription: "新增網路鉤子訂閱",
    additionalEvidenceNoteOptional: "額外證據備註（選填）",
    adminOnly: "僅限管理員。",
    ageRestriction18Only: "年齡限制（僅限 18 歲以上）",
    aiContentDisclosed: "已揭露人工智慧內容",
    allAlbums: "所有專輯",
    allChannelVideos: "所有頻道影片",
    allInteractionsDisabled: "已停用所有互動",
    allTime: "全部時間",
    allVisibility: "所有可見性",
    allowCamera: "允許相機",
    allowCameraAndMicrophoneAccessTo: "允許存取相機與麥克風，以開始錄製短影音。",
    allowCameraAndMicrophoneSoLive: "允許存取相機與麥克風，讓直播預覽保持啟用。",
    allowEmbeddingEmbedOembed: "允許嵌入（嵌入與開放嵌入）",
    allowOtherCreatorsToUseAudio: "允許其他創作者將音訊或片段用於短影音重混。",
    allowPartnerCreatorsToCollaborateAnd: "允許合作創作者協作並連結這部影片。",
    allowReactionBarAndFloatingReactions: "允許沿著影片時間軸顯示反應列與浮動反應。",
    allowReactionDuets: "允許反應合拍",
    allowTheDislikeFeedbackButtonTo: "允許在播放器下方顯示不喜歡回饋按鈕。",
    allowThisVideoToBeEmbedded: "允許透過無邊框嵌入、開放嵌入與資訊聚合，將這部影片嵌入外部網站。",
    allowViewersToCapturePngWebp: "允許觀眾從這部影片擷取可攜式網路圖形／網路圖片影格，或錄製短迴圈。",
    allowViewersToClip560s: "允許觀眾擷取 5 至 60 秒的片段，以在片段頁面分享。",
    allowViewersToRecordSideBy: "允許觀眾錄製並排或子母畫面反應影片，並標示原始來源。",
    allowViewersToSubmitCommunitySubtitles: "允許觀眾為這部影片提交社群字幕或配音音軌。",
    allowViewersToWriteAndDiscuss: "允許觀眾在留言區撰寫與討論。",
    alreadyLiveAiredNow: "已直播／現正播出",
    alteredOrSyntheticAiContent: "經變造或合成的人工智慧內容",
    alternativeVideoResolution: "替代影片解析度",
    alternativeVideoTrackLabel: "替代影片音軌標籤",
    anAiUsageDisclosureLabelWill: "人工智慧使用揭露標籤將附加至影片詳細資訊。",
    anIssueOccurredWhileLoadingThe: "載入庫羅影片工作室面板時發生問題。",
    analyticsTimeRange: "數據分析時間範圍",
    analyzingVideo: "正在分析影片…",
    anyoneCanDiscover: "任何人皆可探索",
    apiWebhookUsageMetricsLiveData: "應用程式介面與網路鉤子使用量指標（即時資料）",
    apiKeyCreatedSaveItNow: "應用程式介面金鑰已建立。請立即儲存，因為只會顯示一次。",
    apiKeyName: "應用程式介面金鑰名稱",
    apiKeyNameCannotBeEmpty: "應用程式介面金鑰名稱不可為空。",
    apiKeyNotFoundOrDoes: "找不到應用程式介面金鑰，或不屬於你。",
    apiKeyPermanentlyRevoked: "應用程式介面金鑰已永久撤銷。",
    apiKeyRotatedThePreviousKey: "應用程式介面金鑰已輪換。先前的金鑰已立即停用。",
    appealApproved: "申訴已核准",
    appealReason: "申訴原因",
    appealReasonIsRequired: "申訴原因為必填。",
    appealRecordNotFound: "找不到申訴紀錄。",
    appealSentToAdminModerationTeam: "申訴已傳送至管理員審核團隊",
    appears: "出現",
    applyVisibility: "套用可見性",
    applyWinner: "套用優勝者",
    approvePublishCard: "核准並發布卡片",
    approveShow: "核准並顯示",
    asset: "素材：",
    attachYourChannelVideoOptional: "附加你的頻道影片（選填）",
    attributes: "屬性",
    audience: "觀眾",
    audienceRetentionCurvePerSecond: "觀眾留存曲線（每秒）",
    audioDescriptionAd: "口述影像（口述影像）",
    audioDescriptionAdTracksMustBe: "口述影像（口述影像）音軌必須為音訊類型。",
    audioDubbingInstrumentalTrack: "音訊配音／伴奏音軌",
    audioDubbingLanguage: "音訊配音語言",
    audioDubbingTracks: "音訊配音音軌",
    audioSyncOffsetMilliseconds: "音訊同步偏移毫秒",
    audioTrackLabel: "音訊音軌標籤",
    audioTrackLabelEGEnglish: "音訊音軌標籤（例如：英文配音／口述影像）",
    audio: "音訊：",
    auditHistory: "稽核紀錄",
    authenticationScopes: "驗證與範圍",
    authenticationIsRequiredToManageThe: "管理創作者應用程式介面需要驗證。",
    autoSelectTimerSeconds: "自動選取計時器（秒）",
    avgLatency: "平均延遲",
    avgViews: "平均觀看次數",
    avgWatch: "平均觀看：",
    back1Second: "倒退 1 秒",
    backFromDescription: "從說明返回",
    backToStudioCameraGallery: "返回工作室相機與圖庫",
    backdrop: "背景",
    bearerApiKeyForEndpointTest: "用於端點測試的持有人應用程式介面金鑰",
    bestPublishingHours: "最佳發布時段",
    blockDanmakuSender: "封鎖彈幕傳送者",
    blockUser: "封鎖使用者",
    brandSponsorPartnerNameOptional: "品牌／贊助夥伴名稱（選填）",
    broadcastPremiereDetails: "直播與首播詳細資訊",
    broadcastTitle: "直播標題",
    broadcastTitleCannotBeEmpty: "直播標題不可為空。",
    broadcastVisibility: "直播可見性",
    browserWebviewWebrtcSupport: "瀏覽器／網頁檢視即時通訊支援：",
    bulkChangeVisibility: "批次變更可見性",
    bulkChangeZone: "批次變更專區",
    by: "作者",
    calloutText: "標註文字",
    calls: "呼叫次數",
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
    checksMetadataThumbnailSubtitleOverlapSpeed: "在發布前於裝置上檢查中繼資料、縮圖、字幕重疊／速度、偏暗的影片影格與音訊音量。只有重大問題會阻擋發布；私人草稿隨時可以儲存。",
    choiceOptions24Options: "選擇選項（2 至 4 個選項）",
    chooseARecordingLimitFrom15: "從 15 至 180 秒中選擇錄製上限",
    chooseAVideoFrameOrUpload: "選擇一個影片影格或上傳自訂圖片",
    chooseFileFromDevice: "從裝置選擇檔案…",
    chooseMp3AudioFromDevice: "從裝置選擇動態影像專家群組第三層音訊／音訊",
    chunkedUploadQueue: "分塊上傳佇列",
    cleanChannelStatus: "乾淨的頻道狀態",
    clearLanguageSearch: "清除語言搜尋",
    clearLocation: "清除地點",
    clicks: "點擊次數：",
    clipLinkCopied: "片段連結已複製！",
    clipPublished: "片段已發布！",
    clipTitle: "片段標題",
    closeAudioPicker: "關閉音訊選擇器",
    closeBroadcastDetails: "關閉直播詳細資訊",
    closeDurationModal: "關閉時長對話框",
    closeKurotubeStudio: "關閉庫羅影片工作室",
    closeLiveBroadcast: "關閉直播",
    closeLiveModal: "關閉直播對話框",
    closePost: "關閉貼文",
    closeShortsCamera: "關閉短影音相機",
    collaboration: "協作",
    collaborationCommentsClipsReactionDuetRemix: "協作、留言、片段、反應合拍、重混與彈幕",
    commaSeparatedTagsAnimeAction: "以逗號分隔的標籤（動畫、動作…）",
    commentModerationUpdated: "留言審核已更新",
    comments: "則留言",
    comments_2: "留言",
    community: "社群",
    communityViewerPermissions: "社群與觀眾權限",
    communityContributionReviewQueue: "社群貢獻審查佇列",
    communityContributionsSubDub: "社群貢獻（字幕與配音）",
    communityGuidelinesViolation: "違反社群規範",
    communityPostPublished: "社群貼文已發布",
    communityPostPublished_2: "社群貼文已發布！",
    confirmReject: "確認拒絕",
    connectingDeviceCamera: "正在連接裝置相機…",
    connectingLiveCamera: "正在連接直播相機…",
    contentIsIntendedForGeneralAudiences: "內容適用於一般觀眾、青少年或成人。",
    contributionRejectedWithReasonSentTo: "貢獻已拒絕，並已將原因傳送給提交者。",
    contributor: "貢獻者：",
    controlWhoCanSeeThisVideo: "控制誰可以看到這部影片",
    copiedToClipboard: "已複製到剪貼簿",
    copy: "複製",
    copyClipLink: "複製片段連結",
    copyCurl: "複製客戶端網址",
    copyTheLinkAboveManually: "請手動複製上方連結。",
    correct: "正確",
    couldNotDecodeInThisBrowser: "無法在此瀏覽器中解碼",
    coverImageUrl: "封面圖片網址",
    createATitleTypeToMention: "建立標題（輸入 @ 以提及頻道）",
    createAVertical916Upload: "建立直式 9:16 上傳",
    createClip: "建立片段",
    createClip560s: "建立片段（5 至 60 秒）",
    createCommunityPost: "建立社群貼文",
    createNewApiKey: "建立新的應用程式介面金鑰",
    createNewPlaylist: "建立新播放清單",
    createNewSeries: "建立新系列",
    createPost: "建立貼文",
    creating: "建立中…",
    creatorApiRestEndpointTester: "創作者應用程式介面具象狀態傳輸端點測試器",
    creatorApiWebhooksIntegrationAnalytics: "創作者應用程式介面、網路鉤子與整合數據分析",
    creatorChannelNotFoundForThis: "找不到此帳號的創作者頻道。",
    creatorOriginalWork: "創作者原創作品",
    creatorStudioMenu: "創作者工作室選單",
    critical: "重大",
    criticalIssuesFoundDuringPreFlight: "起飛前品質檢查期間發現重大問題。",
    customThumbnailPngJpgWebp: "自訂縮圖（可攜式網路圖形／聯合影像專家群組／網路圖片）",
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
    delta: "變化量",
    devicePhoto: "裝置相片",
    directViewersToOtherEpisodesOr: "引導觀眾前往你頻道上的其他單集或影片",
    disableC: "停用Ｃ",
    displayFloatingLiveCommentsDirectlyOver: "直接在影片播放器上方顯示浮動即時留言。",
    doNotAttachAVideo: "不要附加影片",
    doesNotMeetTrackQualityStandards: "不符合音軌品質標準。",
    donTShowThisVideoTo: "不要向未滿 18 歲的觀眾顯示這部影片。",
    draft: "草稿",
    draftHidden: "草稿（已隱藏）",
    draftSaved: "草稿已儲存",
    dragClipEnd: "拖曳片段結尾",
    dragClipStart: "拖曳片段開頭",
    dragTheScrubberToPreviewLyrics: "拖曳進度條以預覽歌詞時間…",
    dubbedAlternativeVersion: "配音／替代版本",
    eGOriginalWorkLicensePermission: "例如：原創作品授權許可或片段情境",
    edit: "編輯",
    editApprove: "編輯並核准",
    editApproveXRaySuggestion: "編輯並核准透視建議",
    editTracks: "編輯與音軌",
    editStreamDetails: "編輯串流詳細資訊",
    editThumbnail: "編輯縮圖",
    editVideoThumbnail: "編輯影片縮圖",
    editXRayCard: "編輯透視卡片",
    effects: "特效",
    enableADisclosureLabelIfVisuals: "如果視覺內容、聲音或逼真場景是使用人工智慧生成的，請啟用揭露標籤。",
    enableCameraMicrophone: "啟用相機與麥克風",
    enableIfTheVideoCoversPlot: "如果影片涉及劇情結局，請啟用；已啟用劇透防護的觀眾在看到預覽／留言前會收到警告。",
    end: "結束",
    endScreenTargetVideo: "片尾畫面目標影片",
    endScreens: "片尾畫面",
    endpointsCopyExamples: "端點與複製範例",
    enterAtLeast2PollOptions: "請輸入至少 2 個投票選項。",
    enterBroadcastOrPremiereTitle: "輸入直播或首播標題…",
    episodeAddedToSeason: "單集已新增至季度！",
    episodeTitle: "單集標題",
    errorsRateLimit: "錯誤／速率限制",
    eventType: "活動類型",
    events: "活動：",
    exampleEpicClimaxBattleMoment: "範例：史詩般的高潮戰鬥時刻！",
    exampleNewEpisodeQACasual: "範例：新單集問答、輕鬆聊天…",
    exampleStudioAnimediaId: "範例：工作室動畫媒體編號",
    experiments: "個實驗",
    explainWhyThisModerationDecisionShould: "說明為何應重新考慮這項審核決策…",
    failedToAddEpisode: "新增單集失敗。",
    failedToAddSeason: "新增季度失敗。",
    failedToApplyBulkAction: "套用批次動作失敗。",
    failedToApplyWinner: "套用優勝者失敗。",
    failedToApproveContribution: "核准貢獻失敗。",
    failedToCopyText: "複製文字失敗。",
    failedToCreateApiKey: "建立應用程式介面金鑰失敗。",
    failedToCreateClip: "建立片段失敗。",
    failedToCreatePlaylist: "建立播放清單失敗。",
    failedToCreateSeries: "建立系列失敗。",
    failedToCreateWebhook: "建立網路鉤子失敗。",
    failedToDeletePlaylist: "刪除播放清單失敗。",
    failedToDeletePost: "刪除貼文失敗。",
    failedToDeleteSeries: "刪除系列失敗。",
    failedToDeleteTrack: "刪除音軌失敗。",
    failedToDeleteXRayCard: "刪除透視卡片失敗。",
    failedToGenerateAiSubtitles: "產生人工智慧字幕失敗。",
    failedToImportShortVideo: "匯入短影音失敗。",
    failedToLoadStudioApiData: "載入工作室應用程式介面資料失敗。",
    failedToLoadStudioManagementData: "載入工作室管理資料失敗。",
    failedToModerateComment: "審核留言失敗。",
    failedToModerateDanmaku: "審核彈幕失敗。",
    failedToPrepareVideoDraft: "準備影片草稿失敗。",
    failedToProcessGalleryVideo: "處理圖庫影片失敗。",
    failedToProcessSuggestion: "處理建議失敗。",
    failedToProcessXRaySuggestion: "處理透視建議失敗。",
    failedToPublishPost: "發布貼文失敗。",
    failedToReachWebhookEndpointCheck: "無法連接網路鉤子端點（請檢查跨來源資源共享／伺服器連線）。",
    failedToReadVideoFileMetadata: "讀取影片檔案中繼資料失敗。",
    failedToRejectContribution: "拒絕貢獻失敗。",
    failedToReorderCards: "重新排序卡片失敗。",
    failedToRevokeApiKey: "撤銷應用程式介面金鑰失敗。",
    failedToRevokeWebhook: "撤銷網路鉤子失敗。",
    failedToRollbackToBaseline: "還原至基準失敗。",
    failedToRotateApiKey: "輪換應用程式介面金鑰失敗。",
    failedToRotateWebhookSecret: "輪換網路鉤子密鑰失敗。",
    failedToRunPreFlightQa: "執行起飛前品質保證媒體分析失敗。",
    failedToSaveABExperiment: "儲存Ａ／Ｂ實驗失敗。",
    failedToSaveInteractiveEvent: "儲存互動活動失敗。",
    failedToSaveLyrics: "儲存歌詞失敗。",
    failedToSaveReleaseSchedule: "儲存發布排程失敗。",
    failedToSaveShortRecording: "儲存短影音錄製失敗。",
    failedToSaveVideoChanges: "儲存影片變更失敗。",
    failedToSaveXRayCard: "儲存透視卡片失敗。",
    failedToSaveXRayEdit: "儲存透視編輯失敗。",
    failedToSubmitAppeal: "提交申訴失敗。",
    failedToTriggerWebhookEvent: "觸發網路鉤子活動失敗。",
    failedToUpdateExperimentStatus: "更新實驗狀態失敗。",
    failedToUpdateStatus: "更新狀態失敗。",
    failedToUpdateWebhookStatus: "更新網路鉤子狀態失敗。",
    failedToUploadTrack: "上傳音軌失敗。",
    failedToUploadVideoFile: "上傳影片檔案失敗。",
    filterAnalyticsVideo: "篩選數據分析影片",
    filterAttachedTracksList: "篩選已附加音軌清單",
    filterLanguages: "篩選語言…",
    filterThumbnailTranslationsList: "篩選縮圖翻譯清單",
    filterTracks: "篩選音軌…",
    filterVideoType: "篩選影片類型",
    filterVisibility: "篩選可見性",
    filters: "篩選器",
    fixSuggestion: "修正建議：",
    flip: "翻轉",
    forward1Second: "快轉 1 秒",
    frameLoopCapture: "影格與迴圈擷取",
    frameSamplingUnsupportedCorsBlocked: "不支援影格取樣／跨來源資源共享已封鎖",
    generatingThumbnailSprite: "正在產生縮圖與精靈圖…",
    goLive: "開始直播",
    h: "小時",
    heart: "愛心",
    hidden: "已隱藏",
    hideDraft: "隱藏草稿",
    homeCardPreview: "首頁卡片預覽",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "我已檢閱下方非重大警告，仍希望允許發布這部影片。",
    importLrcVttFileToPreview: "匯入 .LRC／.VTT 檔案以預覽",
    impressions: "曝光次數：",
    inClientWebviewSpaModeHttp: "在用戶端網頁檢視／單頁應用程式模式中，向外部端點的超文字傳輸協定傳送是使用直接擷取，並受目的地端點跨來源資源共享政策約束。在雲端函式部署中，傳送會以伺服器對伺服器方式執行，不受跨來源資源共享限制。",
    inVideoCards: "影片內卡片",
    indonesianDubbing: "印尼文配音",
    integrationNameEGObsAutomation: "整合名稱（例如：開放廣播軟體自動化）",
    interactiveEventSaved: "互動活動已儲存！",
    interactiveTimelineEditor: "互動時間軸編輯器",
    interactiveVideoBranchingQuizPoll: "互動影片（分支、測驗、投票）",
    interactiveVideoAnalytics: "互動影片數據分析",
    intro: "開場",
    invalidFile: "檔案無效。",
    invalidShortVideoFormat: "短影音格式無效。",
    isThisVideoMadeForKids: "這部影片是為兒童製作的嗎？（必填）",
    issueApiKey: "核發應用程式介面金鑰",
    jumpSec: "跳轉（秒）",
    kuroAnalytics: "庫羅數據分析",
    kurotubeCreator: "庫羅影片創作者",
    kurotubeCreatorChannel: "庫羅影片創作者頻道。",
    kurotubeGuest: "庫羅影片訪客",
    kurotubeStudioEncounteredAnError: "庫羅影片工作室遇到錯誤",
    kurotubeStudioManagementTools: "庫羅影片工作室管理工具",
    kurotubeStudioModes: "庫羅影片工作室模式",
    kurotubeStudioOnlyDisplaysRealMetrics: "庫羅影片工作室僅顯示來自你的觀看次數、觀看時間、留言與訂閱的真實指標。請上傳並觀看你的影片，以開始記錄遙測資料。",
    kurotubeZoneCategory: "庫羅影片專區／分類",
    last30Days: "最近 30 天",
    last7Days: "最近 7 天",
    last90Days: "最近 90 天",
    lastUsed: "上次使用：",
    licenseDistributionRights: "授權與散佈權利",
    lighting: "燈光",
    likes: "個喜歡",
    limit: "上限",
    liveAudio: "直播音訊",
    liveInteractionModerationSyncedSettings: "直播互動與審核（同步設定）",
    liveReadinessPremiereSchedule: "直播就緒與首播排程",
    liveStreamingStatus: "直播串流狀態",
    liveTelemetryStatisticalVerdict: "即時遙測與統計判定",
    location: "地點",
    locationContentZone: "地點與內容專區",
    locationZone: "地點 • 專區",
    lyricsJapanese: "歌詞（日文）",
    lyricsContentOrFileIsEmpty: "歌詞內容或檔案為空。",
    lyricsLabelEGRomajiEnglish: "歌詞標籤（例如：羅馬拼音＋英文翻譯）",
    lyricsLanguage: "歌詞語言",
    lyricsTrackLabel: "歌詞音軌標籤",
    madeForKids: "為兒童製作",
    madeSpecificallyForKids: "專為兒童製作",
    mainThumbnail: "主要縮圖",
    manageContentPlaylists: "管理內容與播放清單",
    manageInteractionsCollaboration: "管理互動與協作",
    manageSha256HashedApiKeys: "管理經安全雜湊演算法 256 雜湊的應用程式介面金鑰、受速率限制的具象狀態傳輸端點，以及經訊息驗證碼安全雜湊演算法 256 簽署的網路鉤子。",
    manageStudio: "管理工作室",
    markAsInstrumentalTrackFor1: "標示為伴奏音軌（用於一鍵卡拉ＯＫ模式）",
    markAsSpoilerFollowsSpoilerGuard: "標示為劇透（遵循劇透防護規則）",
    markClipAsSpoiler: "將片段標示為劇透",
    markThisVideoAsGreatFor: "將這部影片標示為適合使用學習模式、字幕詞彙擷取與逐句重播進行語言練習。",
    markVideoAsSpoilerHeavy: "將影片標示為大量劇透",
    max3ThumbnailVariants2Title: "最多 3 種縮圖變化與 2 種標題變化 • 95% 標準分數檢定顯著性＋留存保護機制",
    maxRetries: "重試次數上限：",
    mediaMetadataCheckBeforePublishing: "發布前的媒體與中繼資料檢查",
    mentionChannel: "提及頻道",
    messageCannotBeEmpty: "訊息不可為空。",
    mic: "麥克風",
    microphoneMuted: "麥克風已靜音",
    minSamplesVariant: "每個變化版本的樣本數下限：",
    moderationWarning: "審核警告",
    more: "更多",
    moveDown: "向下移動",
    moveUp: "向上移動",
    moveZone: "移動專區",
    mp4WebmMovOrMkvAutomatically: "動態影像專家群組第四版、網路媒體、快速時間影片或馬特羅斯卡影片 • 自動開啟新增詳細資訊畫面",
    multiPartSeries: "多集系列",
    mute: "靜音",
    muted: "已靜音",
    myVideoContainsPaidPromotion: "我的影片包含付費宣傳",
    newApiKeyShownOnceOnly: "新的應用程式介面金鑰（僅顯示一次）",
    newEpisodeDraftViaApi: "透過應用程式介面建立的新單集草稿",
    newPlaylistName: "新播放清單名稱",
    newPlaylistVisibility: "新播放清單可見性",
    newSeries: "新系列",
    newShort: "新短影音",
    newUpdateFromKurotubeStudio: "來自庫羅影片工作室的新更新！",
    newUpload: "新上傳",
    newUploadsAndInteractionsAreDisabled: "在管理員核准你的申訴之前，將停用新的上傳與互動。",
    newVideo: "新影片",
    noActiveABExperimentsYet: "尚無進行中的Ａ／Ｂ實驗。請在「我的影片」中開啟影片編輯器以開始變化測試。",
    noApiKeysYetCreateYour: "尚無應用程式介面金鑰。請在上方建立第一個金鑰，以存取創作者具象狀態傳輸端點。",
    noChaptersYetClickAddChapter: "尚無章節。請按一下「新增章節」以分割影片段落。",
    noCommentsOnYourVideosYet: "你的影片尚無留言。",
    noCommunityPostsForYourChannel: "你的頻道尚無社群貼文。",
    noCommunityXRaySuggestionsAwaiting: "尚無等待審查的社群透視建議。",
    noCompletePlaybackSessionsYetTo: "尚無完整的播放工作階段可建立留存曲線。請在觀看頁面上觀看你的其中一部影片數秒，以記錄真實樣本。",
    noDanmakuOnYourVideosYet: "你的影片尚無彈幕。",
    noEndScreenVideoRecommendationsYet: "尚無片尾畫面影片推薦。",
    noIncomingContributionsForYourVideos: "你的影片尚無收到的貢獻。",
    noInteractiveCardsScheduledAtAny: "尚無在任何時間戳記排程的互動卡片。",
    noInteractiveEventsDecisionQuizPoll: "尚無互動活動（決策／測驗／投票）或觀眾回應紀錄。",
    noInteractiveEventsYet: "尚無互動活動。",
    noMatchingChannelsFound: "找不到相符的頻道。",
    noPlaylistsYetCreateYourFirst: "尚無播放清單。請在下方建立你的第一個播放清單。",
    noPremiereSchedulesYet: "尚無首播排程",
    noRealAnalyticsDataYet: "尚無真實數據分析資料",
    noSavedPlaylistsYet: "尚無已儲存的播放清單。",
    noSessionRecordsInThisCategory: "此分類中尚無工作階段紀錄。",
    noValidLyricsTimestampsFoundUse: "找不到有效的歌詞時間戳記（請使用同步歌詞［分：秒．百分秒］或網路視訊文字軌格式）。",
    noValidSubtitleTimeCuesFound: "找不到有效的字幕時間提示（支援網路視訊文字軌、次rip 字幕、進階字幕站格式）。",
    noVideosInThisFilter: "此篩選器中無影片",
    noVideosOnThisChannelYet: "此頻道尚無影片",
    noWebhookEventDeliveriesYet: "尚無網路鉤子活動傳送。",
    noXRayCardSuggestionsSubmitted: "你的影片尚無提交的透視卡片建議。",
    noXRayCardsForThis: "這部影片尚無透視卡片。",
    noItIsNotMadeFor: "否，這不是為兒童製作的",
    nodeJsExpressWebhookHmacSha256: "節點．js／快速框架網路鉤子訊息驗證碼安全雜湊演算法 256 驗證",
    nonCriticalWarningsAcknowledgedVideoIs: "已確認非重大警告。影片已可發布。",
    officialAnimatedSeries: "官方動畫系列。",
    on: "開啟",
    onlyAdminsOrModeratorsCanExecute: "只有管理員或審核人員可以執行動作審核。",
    onlyAdminsOrModeratorsCanProcess: "只有管理員或審核人員可以處理申訴。",
    onlyTheSha256HashIs: "資料庫中僅儲存安全雜湊演算法 256 雜湊值。如果遺失，請輪換金鑰。",
    openAnyVideoInTheContent: "在內容或編輯與音軌分頁中開啟任何影片，然後將可見性設為排程／首播。",
    openQa: "開啟品質保證",
    openWaitingRoom: "開啟等候室",
    option: "選項",
    optionalImageUrlHttpsOr: "選填圖片網址（https://… 或 ./…）",
    optionalLinkHttpsOrWatch: "選填連結（https://… 或 /watch/…）",
    orient: "方向",
    originalVideoLanguage: "原始影片語言",
    paidPromotionBrand: "付費宣傳與品牌",
    pasteYourBearerApiKeyKrt: "貼上你的持有人應用程式介面金鑰（krt_live_…）",
    pathsCompleted: "條路徑已完成",
    pause: "暫停",
    paused: "已暫停",
    percentageOfViewersRetainedUpTo: "根據真實播放樣本，截至每個時間戳記所留存的觀眾百分比。",
    personalizedAdsCertainFeaturesWillBe: "為了兒童安全，個人化廣告與某些功能將受到限制。",
    pick: "選擇",
    pickAQuickPhotoOrUpload: "選擇一張快速相片或從圖庫上傳：",
    pickDeviceVideo: "選擇裝置影片",
    pickVideoFromGalleryDeviceStorage: "從圖庫／裝置儲存空間選擇影片",
    playlistCreated: "播放清單已建立",
    playlistDeleted: "播放清單已刪除",
    playlistNameEGEpisodes1: "播放清單名稱（例如：單集 1 至 12 合集）",
    playlistNameEGFavoriteAnime: "播放清單名稱（例如：最愛動畫 2026）",
    playlistTitleCannotBeEmpty: "播放清單標題不可為空。",
    playlistVisibility: "播放清單可見性",
    pleaseSignInFirstToAccess: "請先登入以存取庫羅影片工作室。",
    pleaseWriteYourAppealReasonFirst: "請先寫下你的申訴原因。",
    poll: "投票",
    pollOptions: "投票選項",
    popularChoicePaths: "熱門選擇路徑：",
    post: "發布",
    postAttachment: "貼文附件",
    postDeleted: "貼文已刪除",
    practice: "練習",
    practiceMode: "練習模式",
    preFlightQaAnalysisCancelledVideo: "起飛前品質保證分析已取消。影片草稿保持安全。",
    preFlightQaCompletedWithSome: "起飛前品質保證已完成，但有一些非重大警告。",
    preFlightQaReady: "起飛前品質保證已就緒",
    prePublishPreFlightQa: "發布前起飛前品質保證",
    premiereVideosFeatureACountdownWaiting: "首播影片在播放開始前設有倒數等候室與即時聊天。",
    premieresScheduledReleases: "首播與排程發布",
    preparingAddDetailsScreen: "正在準備新增詳細資訊畫面…",
    preparingThumbnails: "正在準備縮圖…",
    preview: "預覽",
    previewFrom: "預覽自",
    primaryThumbnailDefault: "主要縮圖（預設）",
    private: "私人",
    privateVideoDraftTitle: "私人影片草稿標題",
    privateDraft: "私人／草稿",
    proposer: "提議者：",
    public: "公開",
    public_2: "公開",
    publicCommunityCircleFeed: "公開 • 社群與圈子動態",
    publishClip: "發布片段",
    publishPost: "發布貼文",
    publishVideosToCompareReleaseHour: "發布影片以比較發布時段表現。",
    published: "已發布",
    publishing: "發布中…",
    qaReportIsStaleReRun: "品質保證報告已過期 • 發布前請重新執行",
    questionOrInteractiveChoicePrompt: "問題或互動選擇提示…",
    queueHistory: "佇列與紀錄",
    quizAccuracy: "測驗正確率：",
    quizAnswerExplanationShownAfterViewer: "觀眾作答後顯示的測驗答案說明…",
    quotaOnDeviceProcessing: "配額與裝置端處理",
    range: "範圍",
    range15180Seconds: "範圍 15 至 180 秒",
    rateLimitErrorSchemaWebhookHmac: "速率限制、錯誤結構描述與網路鉤子訊息驗證碼驗證",
    reRunQa: "重新執行品質保證",
    readyToEditDetails: "可編輯詳細資訊",
    readyToSaveOnUploadSave: "可在上傳／儲存時儲存",
    realMultiViewerLiveStreamingIs: "在這個本機網頁檢視環境中，真實的多觀眾直播並非模擬或造假，因為即時訊息傳輸協定／超文字傳輸協定直播串流或即時通訊廣播需要外部擷取伺服器與轉發單元／內容傳遞網路。",
    realTimeAnalytics: "即時數據分析",
    realTimeDanmaku: "即時彈幕",
    realTimeTimelineReactions: "即時時間軸反應",
    reason: "原因：",
    recentContent: "近期內容",
    recommendedProductionIntegrationOptions: "建議的正式版整合選項：",
    recordingOutputIsEmptyMakeSure: "錄製輸出為空。請確認相機已啟用，或從圖庫匯入影片。",
    redeliverySucceeded: "重新傳送成功！",
    refreshAnalytics: "重新整理數據分析",
    regardlessOfYourLocationYouAre: "無論你的位置為何，你在法律上都必須遵守《兒童線上隱私保護法》與庫羅影片社群規範。",
    regardlessOfYourLocationYouRe: "無論你的位置為何，你在法律上都必須遵守《兒童線上隱私保護法》。請告訴我們你的內容是否為兒童製作。",
    regularVideo: "一般影片",
    releaseScheduleAddedToCalendar: "發布排程已新增至行事曆！",
    reload: "重新載入",
    reloadStudio: "重新載入工作室",
    remixCreation: "重混建立",
    removeAudio: "移除音訊",
    removeFromQueue: "從佇列移除",
    removeImage: "移除圖片",
    removePoll: "移除投票",
    replace: "取代",
    reportNotFound: "找不到檢舉。",
    reselectFile: "重新選擇檔案",
    responses: "則回應",
    restrictCertainChatFeaturesPerCoppa: "依兒童線上隱私保護法政策限制某些聊天功能",
    resume: "繼續",
    retouch: "修飾",
    retry: "重試",
    retryFailed: "重試失敗。",
    retryAfterWaitSecondsWhenHttp: "重試間隔：當傳回超文字傳輸協定 429 速率受限時，請等待數秒",
    reviewCommunitySubtitlesDubbingAndX: "在發布至觀看頁面之前，請審查社群字幕、配音與透視資訊卡片建議。",
    reviewerNote: "審查者備註：",
    revoked: "已撤銷",
    rollbackBaseline: "還原基準",
    rotate: "旋轉",
    rotateSecret: "輪換密鑰",
    rtcpeerconnectionAvailable: "即時通訊對等連線可用",
    runABTest: "執行Ａ／Ｂ測試",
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
    saveThisVideoToYourChannel: "將這部影片儲存至你的頻道播放清單合集或系列",
    saveWebhook: "儲存網路鉤子",
    sceneContextDescription: "場景情境說明…",
    schedulePremiere: "排程與首播",
    scheduleEpisodeRelease: "排程單集發布",
    scheduleLatestVideoAsPremiere: "將最新影片排程為首播",
    scheduleNotSet: "尚未設定排程",
    scheduled: "已排程",
    scheduledReleaseTime: "排程發布時間",
    scheduledReleaseTime_2: "排程發布時間",
    sdhDeafHohSfxSpeakers: "聽障字幕（聽障／重聽：［音效］與說話者）",
    sdhTracksMustBeOfType: "聽障字幕音軌必須為字幕類型。",
    searchAiCaptionTargetLanguage: "搜尋人工智慧字幕目標語言…",
    searchOrTypeCityCountryE: "搜尋或輸入城市／國家（例如：東京、日本）",
    searchVideoTitleOrZone: "搜尋影片標題或專區…",
    searchingChannels: "正在搜尋頻道…",
    seasonsFor: "季度，適用於",
    sec: "秒",
    second: "秒",
    secondsBeforeEnd: "結束前秒數",
    select916ShortsVideo: "選擇 9:16 短影音",
    selectASeasonAndVideoFirst: "請先選擇一個季度與一部影片。",
    selectAValidScheduledBroadcastTime: "請選擇有效的排程直播時間。",
    selectAnImageFilePngJpg: "為縮圖選擇一個圖片檔案（可攜式網路圖形／聯合影像專家群組／網路圖片）。",
    selectAnImageFilePngJpg_2: "為縮圖翻譯選擇一個圖片檔案（可攜式網路圖形／聯合影像專家群組／網路圖片）。",
    selectAtLeastOneValidApi: "請選擇至少一個有效的應用程式介面權限範圍。",
    selectAtLeastOneWebhookEvent: "請選擇至少一種網路鉤子活動類型。",
    selectAudience: "選擇觀眾",
    selectFiles: "選擇檔案",
    selectHd169VideoFile: "從裝置選擇高畫質／16:9 影片檔案",
    selectLanguageForThumbnailTranslation: "選擇縮圖翻譯語言",
    selectManually: "手動選擇",
    selectMultiPartEpisodes: "選擇多集單集",
    selectRemovedVideo: "選擇已移除的影片",
    selectRestEndpoint: "選擇具象狀態傳輸端點",
    selectVideoFile: "選擇影片檔案",
    selectVideoFilesToUpload: "選擇要上傳的影片檔案",
    selected: "已選取",
    seriesDeleted: "系列已刪除。",
    seriesId: "系列編號",
    seriesTitleEGAzureHorizon: "系列標題（例如：Azure Horizon）",
    sessions: "個工作階段",
    setAsPremiere: "設為首播",
    setTitleVisibilityAndAudienceCompliance: "設定標題、可見性與觀眾合規性",
    setUpPremiereCountdown: "設定首播倒數",
    shareLatestEpisodeAnnouncementsOrGreet: "分享最新單集公告或向粉絲打招呼…",
    shareStreamLink: "分享串流連結",
    shortSeriesSynopsis: "簡短系列簡介…",
    shortsVertical916: "短影音（直式 9:16）",
    shortsVideoDuration: "短影音影片時長",
    shortsVideoDurationSlider15To: "短影音影片時長滑桿 15 至 180 秒",
    show: "顯示",
    showComment: "顯示留言",
    showCountdownLiveChatRoomBefore: "在影片播放前顯示倒數與即時聊天室。",
    showDanmaku: "顯示彈幕",
    showDislikeCount: "顯示不喜歡次數",
    showLess: "顯示較少",
    shownWhenAViewerSLanguage: "當觀眾的語言沒有在地化縮圖時顯示。",
    sign: "簽署",
    signInNow: "立即登入",
    signInToDeleteVideos: "請登入以刪除影片。",
    signInToKurotubeStudio: "登入庫羅影片工作室",
    signInToManageUploadQueues: "請登入以管理上傳佇列、影片內容、留存數據分析與頻道首播。",
    signInToSubmitAnAppeal: "請登入以提交申訴。",
    signLanguageInterpreterPip: "手語翻譯員（子母畫面）",
    signLanguageTracksMustBeOf: "手語音軌必須為影片類型。",
    someTracksFailedToUpload: "部分音軌上傳失敗。",
    splitEpisodeSegmentsSoViewersCan: "分割單集段落，讓觀眾可以跳轉至關鍵時刻",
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
    stopShortsRecording: "停止短影音錄製",
    storageUsed: "已使用的儲存空間：",
    studioComplianceQuality: "工作室合規與品質",
    studyFriendly: "適合學習",
    studyFriendly_2: "適合學習",
    submitModerationAppeal: "提交審核申訴",
    subtitleFileIsEmpty: "字幕檔案為空。",
    subtitleLabel: "字幕標籤",
    subtitleLabelAutoFilledByLanguage: "字幕標籤（依語言自動填入）",
    subtitleLanguage: "字幕語言",
    subtitlesVttSrtAssAiCaptions: "字幕（網路視訊文字軌／次rip 字幕／進階字幕站）與人工智慧字幕",
    subtitlesAudio: "字幕與音訊",
    subtitlesLyricsAudioVideo: "字幕、歌詞、音訊與影片",
    suchAsPaidProductPlacementSponsorships: "例如付費產品置入、贊助或代言。",
    syncedLyricsKaraokeLrcEnhancedLrc: "同步歌詞與卡拉ＯＫ（同步歌詞／強化同步歌詞／網路視訊文字軌）",
    tapUploadAboveToSelectA: "點按上方上傳以選擇一部影片，並完成其發布詳細資訊。",
    targetAiSubtitleLanguage: "目標人工智慧字幕語言",
    tellViewersAboutYourVideoTimestamps: "向觀眾介紹你的影片、時間戳記、鳴謝或井字標籤",
    testNewUploadEvent: "測試新上傳活動",
    testThumbnailsTitlesWithStatisticalSignificance: "以統計顯著性測試縮圖與標題",
    testTitlesAndThumbnails: "測試標題與縮圖",
    theVideoOwnerDisabledClipCreation: "影片擁有者已停用這部影片的片段建立功能。",
    thereAreNoActiveWarningsOr: "你的帳號上沒有進行中的警告或審核處分。",
    thumbnailSubtitles: "縮圖與字幕",
    thumbnailBUrlData: "縮圖Ｂ網址／資料",
    thumbnailCUrlData: "縮圖Ｃ網址／資料",
    thumbnailTranslations: "縮圖翻譯",
    thumbnailVariantC: "縮圖變化Ｃ",
    time: "時間：",
    timestampSeconds: "時間戳記（秒）",
    titleEGFrierenSawanoHiroyuki: "標題（例如：Frieren, Sawano Hiroyuki — 原聲帶）",
    titleThumbnailABExperiment: "標題與縮圖Ａ／Ｂ實驗",
    titleThumbnailABExperiments: "標題與縮圖Ａ／Ｂ實驗",
    titleThumbnailRolledBackToBaseline: "標題與縮圖已還原至基準。",
    titleThumbnailOrTrackListChanged: "自上次品質保證報告以來，標題、縮圖或音軌清單已變更。請在發布前重新執行品質保證，以保持結果準確。",
    to: "至",
    toHelpViewersDiscoverYourVideo: "協助觀眾探索你的影片。",
    topicBroadcastNote: "主題／直播備註",
    totalCalls: "呼叫總數",
    totalDuration: "總時長：",
    totalViews: "次總觀看次數",
    trackRemoved: "音軌已移除",
    trackVersionHistory: "音軌版本紀錄",
    unlisted: "不公開",
    unlisted_2: "不公開",
    unpin: "取消置頂",
    unsupportedVideoFormat: "不支援的影片格式。",
    upcomingEpisodeTitle: "即將推出的單集標題",
    upload: "上傳",
    upload1OrMultipleAudioDubs: "上傳 1 個或多個音訊配音",
    upload1OrMultipleVideoDub: "上傳 1 個或多個影片配音音軌",
    upload1OrMultipleVttSrt: "上傳 1 個或多個網路視訊文字軌／次rip 字幕／進階字幕站檔案",
    uploadFailed: "上傳失敗",
    uploadFormat: "上傳格式",
    uploadFromGallery: "從圖庫上傳",
    uploadNow: "立即上傳",
    uploadSequentialAnimeTutorialEpisodes: "上傳連續的動畫／教學單集",
    uploadVideosViaTheUploadTab: "透過上傳分頁上傳影片，以在此管理詳細資訊、字幕與發布排程。",
    uploadingDetails: "正在上傳詳細資訊…",
    uploadingVideo: "正在上傳影片…",
    uploadsAreAutomaticallyPausedBecauseUpload: "上傳已自動暫停，因為「僅透過無線網路上傳」模式已啟用。",
    uploadsAreSplitInto256Kb: "上傳會分割為 256 千位元組區塊，以便在中斷連線時安全續傳。縮圖候選項目與搜尋精靈圖會在開啟新增詳細資訊畫面前，直接於裝置上擷取。",
    usage: "使用量：",
    useTheEditButtonOnEach: "使用每部影片上的編輯按鈕，以管理可見性、觀眾兒童線上隱私保護法、標題頻道提及、付費宣傳、時間軸章節、人工智慧字幕與片尾畫面。",
    useTheSliderOrLeftRight: "使用滑桿或左／右方向鍵，在標記上移動秒數。",
    userIsNotAuthenticated: "使用者未通過驗證。",
    userNotFound: "找不到使用者。",
    variantBThumbnail: "變化Ｂ縮圖",
    variantBTitleMax2Title: "變化Ｂ標題（最多共 2 種標題變化）",
    versionHistory: "版本紀錄",
    viaInviteLinkOnly: "僅透過邀請連結",
    videoCards: "影片卡片",
    videoChapters: "影片章節",
    videoDeleted: "影片已刪除",
    videoDescriptionUpTo10000Characters: "影片說明最多 10000 個字元",
    videoDetailsUploadedSaved: "影片詳細資訊已上傳並儲存",
    videoDubbingTrackLanguageVersion: "影片配音音軌／語言版本",
    videoDubbingTrackLanguage: "影片配音音軌語言",
    videoDubbingTracks: "影片配音音軌",
    videoFrameOptions: "影片影格選項",
    videoFrameSampling: "影片影格取樣",
    videoLocation: "影片地點",
    videoMoodVibeMoodDiscovery: "影片心情／氛圍（心情探索）",
    videoMoodSpoilerProtectionAiLanguage: "影片心情、劇透防護、人工智慧、語言與標籤",
    videoNotFound: "找不到影片。",
    videoPassedAllPreFlightQa: "影片已通過所有起飛前品質保證檢查！",
    videoPreview: "影片預覽",
    videoReadyCompleteDetailsBeforePublishing: "影片已就緒！請在發布前完成詳細資訊。",
    videoRemoval: "影片移除",
    videoSyncOffsetMilliseconds: "影片同步偏移毫秒",
    videoTagsCommaSeparatedMax20: "影片標籤（以逗號分隔，最多 20 個）",
    videoTitleIsRequired: "影片標題為必填。",
    videoTitleMustBe100Characters: "影片標題必須為 100 個字元以內。",
    videoTrackLabel: "影片音軌標籤",
    videosCommentsCommunityPosts: "部影片、則留言與社群貼文",
    viewAll: "查看全部",
    viewerClipping: "觀眾擷取",
    viewerSuggestions: "觀眾建議",
    viewers: "位觀眾",
    views: "次觀看",
    visibility: "可見性",
    warningHistoryAppealStatus: "警告紀錄與申訴狀態",
    warnings: "警告",
    webhookCreatedCopyYourHmacSigning: "網路鉤子已建立。請立即複製你的訊息驗證碼簽署密鑰。",
    webhookDeliveryLogNotFound: "找不到網路鉤子傳送紀錄。",
    webhookDeliveryLogsMax5Retries: "網路鉤子傳送紀錄（最多 5 次重試＋死信）",
    webhookEnabled: "網路鉤子已啟用。",
    webhookEndpointUrl: "網路鉤子端點網址",
    webhookEndpointUrlIsInvalidOr: "網路鉤子端點網址無效或遭到封鎖。",
    webhookHmacSigningSecretShownOnce: "網路鉤子訊息驗證碼簽署密鑰（僅顯示一次）",
    webhookName: "網路鉤子名稱",
    webhookNameEGDiscordRelay: "網路鉤子名稱（例如：Discord 中繼）",
    webhookNameCannotBeEmpty: "網路鉤子名稱不可為空。",
    webhookNotFound: "找不到網路鉤子。",
    webhookRevoked: "網路鉤子已撤銷。",
    webhookSigningSecretRotated: "網路鉤子簽署密鑰已輪換。",
    webhooksOkDlq: "網路鉤子（正常／死信佇列）",
    webvttStoredInBlob: "網路視訊文字軌已儲存在二進位大型物件中。",
    whatAreYouWorkingOnShare: "你正在做什麼？分享片段、投票或你的最新發布…",
    winningVariantAppliedToVideo: "優勝變化已套用至影片！",
    writeAClearRejectionReasonFor: "為貢獻者寫下清楚的拒絕原因…",
    writeAMessageOrAttachA: "請先撰寫訊息或附加相片／影片。",
    writeFullEpisodeSynopsisKeyChapter: "撰寫完整單集簡介、關鍵章節時間戳記、音樂鳴謝、參考連結，或提及協作者頻道…",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery: <event_id>（用作冪等金鑰）",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit: 應用程式介面金鑰每分鐘的最大請求數",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining: 進行中時段內的剩餘配額",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset: 配額重設時的紀元秒數",
    xRayCardCategory: "透視卡片分類",
    xRayCardEditedPublished: "透視卡片已編輯並發布。",
    xRayCardUpdated: "透視卡片已更新。",
    xRayInfoCards: "透視資訊卡片",
    xRayInfoCardsCommunitySuggestions: "透視資訊卡片與社群建議",
    xRayPublishStatus: "透視發布狀態",
    xRaySuggestionEditedPublished: "透視建議已編輯並發布。",
    xRaySuggestions: "透視建議",
    yesItIsMadeForKids: "是，這是為兒童製作的",
    youCanChoose1ImageFor: "你可以為所選語言選擇 1 張圖片，或選擇多個命名為 ",
    youDoNotHaveAnySeries: "你尚無任何系列。請在上方建立你的第一個系列！",
    youDoNotHavePermissionTo: "你沒有權限刪除這部影片。",
    youDoNotHavePermissionTo_2: "你沒有權限編輯這部影片。",
    yourAccountIsSuspendedBanned: "你的帳號已停權（已封鎖）",
    zone: "專區：",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " 個帳號，用於管理示範資料產生器、審核、使用者回饋與安全性。",
    demoBadgeOnCards: "\"DEMO\" 卡片上的徽章",
    demoBadgeShown: "已顯示 \"DEMO\" 徽章。",
    demoFiles: "/demo/ 檔案",
    accessDeniedAdminOnly: "存取遭拒 • 僅限管理員",
    accountAppeal: "帳號申訴",
    accountBanLifted: "帳號封鎖已解除。",
    actionReasonNoteForWarningBan: "操作原因備註（用於警告／封鎖）…",
    active: "進行中",
    actor: "操作者：",
    addHomeBanner: "新增首頁橫幅",
    addShopItemVirtualCoins: "新增商店商品（虛擬金幣）",
    adminConsole: "管理員主控台",
    adminPermissionRequired: "需要管理員權限",
    allDemoDocuments: "所有示範文件",
    andThe: "以及",
    appealApprovedAccountContentRestored: "申訴已核准，帳號／內容已還原。",
    appealRejected: "申訴已拒絕。",
    approve: "核准",
    approvedByAdmin: "已由管理員核准",
    auto: "自動",
    avatarFrame: "頭像框",
    badgeEGNew: "徽章（例如：全新）",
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
    consumableItem: "消耗性商品",
    cosmeticItemName: "裝飾商品名稱…",
    create5FeaturedCreatorChannelsKagero: "建立 5 個精選創作者頻道（Kagero Renderworks、Hibiki Soundcraft、Pelagic & Polar、Vektor Optik Lab、Sinema Senja Archive）、14 部原創影片（360p 至 4K、24 至 240 影格率）、12 部短影音、可選配音、網路視訊文字軌字幕、章節與彈幕。",
    createSeasonalEvent: "建立季節活動",
    daily: "每日",
    dailyCheckIn: "每日簽到",
    danmakuStyle: "彈幕樣式",
    deleteText: "刪除",
    deleteAll: "全部刪除",
    deleteAllDemo: "刪除所有示範",
    deleteAllDemoData: "要刪除所有示範資料嗎？",
    deleteDemo: "刪除示範",
    demoChannels: "示範頻道",
    demoDataGenerationCancelled: "示範資料產生已取消。",
    demoDataStatus: "示範資料狀態",
    demoSeederQuickUploadModerationFeedback: "示範資料產生器、快速上傳、審核、回饋與安全性。",
    demoVideos: "部示範影片",
    description: "說明",
    device: "裝置：",
    durationDays: "時長（天）",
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
    failedToUpdateFeedbackStatus: "更新回饋狀態失敗。",
    failedToUpdateItemStatus: "更新商品狀態失敗。",
    failedToUpdateMissionStatus: "更新任務狀態失敗。",
    failedToUpdateUserBanStatus: "更新使用者封鎖狀態失敗。",
    failedToUploadVideo: "上傳影片失敗。",
    featured: "精選",
    featuredContentCuratedByKurotubeAdmins: "由庫羅影片管理員精選的精選內容。",
    feedback: "回饋",
    feedbackBugReportsInbox: "回饋與錯誤報告收件匣",
    feedbackScreenshotAttachment: "回饋螢幕截圖附件",
    fillDemoData: "填入示範資料",
    folderWillBeDeletedYourReal: "資料夾將被刪除。你的真實影片仍保持安全。",
    followChannel: "追蹤頻道",
    hide: "隱藏",
    highlightTitle: "亮點標題…",
    home: "首頁",
    homeBannerAdded: "首頁橫幅已新增。",
    ifEmptyAFrameIsAutomatically: "如果為空，將自動從影片擷取一個影格。",
    imageUrlOptional: "圖片網址（選填）",
    items: "個商品",
    kuroOutfit: "庫羅服裝",
    kurotubeAdminPanel: "庫羅影片管理員面板",
    limitedSeasonalEvents: "限時季節活動",
    loadingAnalyticsSummary: "正在載入數據分析摘要…",
    manageMissions: "管理任務",
    markAsShort916: "標示為短影音（9:16）",
    markAsSpoilerHeavy: "標示為大量劇透",
    markDemoVideosOnTheFeed: "在動態中標示示範影片。",
    markResolved: "標示為已解決",
    markReviewed: "標示為已審查",
    mediaSize: "媒體大小",
    minLevel: "最低等級",
    missionDeleted: "任務已刪除。",
    missionTitleEGWatch5: "任務標題（例如：觀看 5 部動畫影片）…",
    moderation: "審核",
    newMissionAdded: "新任務已新增！",
    noAppealsSubmittedYet: "尚無提交的申訴。",
    noBannersSavedYet: "尚無已儲存的橫幅。",
    noMatchingAuditLogEntriesYet: "尚無相符的稽核紀錄項目。",
    noNonDemoAccountsRegisteredYet: "尚無註冊的非示範帳號。",
    noReportsMatchThisFilter: "沒有檢舉符合此篩選器。",
    noSeasonalEventLinkGeneral: "無季節活動連結（一般）",
    noUserFeedbackMatchesTheFilter: "沒有使用者回饋符合篩選器。",
    noVideosInDatabaseYet: "資料庫中尚無影片。",
    oneTime: "一次性",
    openOnly: "僅開啟",
    openReports: "開啟檢舉",
    or: "或",
    originalVideoSourcesOfflineFallback: "原始影片來源與離線備援",
    password: "密碼：",
    pending: "待處理",
    phase: "階段：",
    play: "播放",
    postComment: "發布留言",
    previewToken: "預覽權杖",
    profileTheme: "個人檔案主題",
    publishVideo: "發布影片",
    quickInitial1VideoTitleUpload: "在工作室階段 7 之前，快速初始上傳 1 部影片＋標題。",
    quickUploadAdmin: "快速上傳（管理員）",
    readOnlyChronologicalTrailForSign: "用於登入、雙重驗證、工作階段撤銷與速率限制的唯讀時間順序軌跡。",
    realAnalyticsNonDemo: "真實數據分析（非示範）",
    realChannels: "真實頻道",
    realVideos: "真實影片",
    reject: "拒絕",
    rejectedByAdmin: "已由管理員拒絕",
    reloadAnalytics: "重新載入數據分析",
    reportDismissed: "檢舉已駁回。",
    reportsQueue: "檢舉佇列",
    reviewAppeals: "審查申訴",
    reviewerNote: "審查者備註…",
    role: "角色：",
    routeZonesAnime: "路由（/zones/anime）",
    route: "路由：",
    royaltyFreeVideoCatalog: "免版稅影片目錄",
    safeToReRunWithoutDuplicates: "可安全重新執行且不會重複。在工作室（階段 7）上傳真實影片後，請刪除示範資料。",
    saveBanner: "儲存橫幅",
    saveMission: "儲存任務",
    searchActionUidUsernameOrSummary: "搜尋操作、使用者編號、使用者名稱或摘要…",
    seasonal: "季節性",
    seasonalEventNameEGWinter: "季節活動名稱（例如：冬季礁石盛會）…",
    seasonalEventSaved: "季節活動已儲存！",
    security: "安全性",
    securityAuditLogImmutable: "安全性稽核紀錄（不可變）",
    selectAVideoAndEnterA: "請先選擇一部影片並輸入標題。",
    sender: "傳送者：",
    shareVideo: "分享影片",
    shopItemDeleted: "商店商品已刪除。",
    shortEventDescription: "簡短活動說明…",
    shortSubtitle: "簡短字幕…",
    shortVideoSummary: "簡短影片摘要…",
    showingUserFeedbackSubmittedFromSettings: "顯示從設定（Ｓ12-04）與說明中心提交的使用者回饋。",
    stickerPack: "貼圖包",
    subCategory: "子分類",
    switchAccount: "切換帳號",
    tagsCommaSeparated: "標籤（以逗號分隔）",
    target: "目標",
    targetAccountBanned: "目標帳號已封鎖。",
    targetDeletedTakenDown: "目標已刪除／已下架。",
    testAccount: "測試帳號：",
    thisPageIsOnlyAvailableFor: "此頁面僅適用於 ",
    thumbnailOptional: "縮圖（選填）",
    toContinue: "以繼續：",
    toUpdateToTheLatestSeekable: "以更新至最新的可搜尋格式。",
    total: "總計",
    type: "類型",
    typeDeleteDemoToConfirm: "請輸入刪除示範以確認。",
    unban: "解除封鎖",
    until: "直到",
    uploadVideo: "上傳影片",
    userModeration: "使用者審核",
    usesOfficialRoyaltyFreeHttpsStreaming: "使用官方免版稅超文字傳輸安全協定串流來源（維基媒體共享資源、網際網路檔案館、攪拌器基金會、視訊．js），並在離線時自動備援至本機片段。",
    videoApproved: "影片已核准。",
    videoDeleted: "影片已刪除。",
    videoFileMp4Webm: "影片檔案（動態影像專家群組第四版／網路媒體）＊",
    videoHidden: "影片已隱藏。",
    videoMoodOptional: "影片心情（選填）",
    videoTitle: "影片標題＊",
    videosShorts: "影片與短影音",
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
    poseExpressionVariants: "(姿勢／表情變化)",
    aBExperimentsRequire2To: "A／B 實驗需要 2 至 3 個變體。",
    buttonsButtonRippleEffect: "按鈕（按鈕與漣漪效果）：",
    closeDrawer: "關閉抽屜",
    closeDrawer_2: "關閉抽屜",
    closeReactionDuet: "關閉反應二重唱",
    closeVoting: "關閉投票",
    dangerButtonClicked: "已點擊危險按鈕！",
    ghostButtonClicked: "已點擊幽靈按鈕！",
    iconbuttonClicked: "已點擊圖示按鈕",
    localAccountVerificationEmailUseThe: "本機帳號驗證電子郵件。請使用下方的權杖或按鈕繼續。",
    maximum2TitleVariants: "最多 2 個標題變體。",
    maximum3ThumbnailVariants: "最多 3 個縮圖變體。",
    openAdminPanel: "開啟管理面板",
    openAnyVideoAndTapThe: "開啟任意影片並點選播放器下方的學習按鈕，即可從字幕擷取單字。",
    openAnyVideoPlayerToCreate: "開啟任意影片播放器，即可在搜尋列上建立標記語言時間戳記筆記或彩色書籤。",
    openSlideDrawerDemo: "開啟滑動抽屜示範",
    openVoting: "開啟投票",
    outlineButtonClicked: "已點擊描邊按鈕！",
    primaryButtonClicked: "已點擊主要按鈕！",
    secondaryButtonClicked: "已點擊次要按鈕！",
    toggle: "切換",
    toggleAllIcons: "切換所有圖示",
    uploadedSintel1080pBlenderOpenMovie: "已上傳：Sintel 1080p Blender 開源電影評測!",
  },
  routes: {
    applicationError: "應用程式錯誤",
    failedToLoadAdminPanel: "無法載入管理面板",
    failedToLoadChannel: "無法載入頻道",
    failedToLoadCircleDetails: "無法載入圈子詳情",
    failedToLoadClipDetails: "無法載入剪輯詳情",
    failedToLoadClips: "無法載入剪輯",
    failedToLoadCommunityCircles: "無法載入社群圈子",
    failedToLoadCommunityGuidelines: "無法載入社群準則",
    failedToLoadContributionsHub: "無法載入貢獻中心",
    failedToLoadConversation: "無法載入對話",
    failedToLoadDataInspector: "無法載入資料檢查器",
    failedToLoadDevMailbox: "無法載入開發者信箱",
    failedToLoadDigitalWellbeing: "無法載入數位健康",
    failedToLoadDownloads: "無法載入下載內容",
    failedToLoadEmbedPlayer: "無法載入嵌入播放器",
    failedToLoadFollowing: "無法載入追蹤內容",
    failedToLoadHelpCenter: "無法載入說明中心",
    failedToLoadHelpTopic: "無法載入說明主題",
    failedToLoadHistory: "無法載入歷史記錄",
    failedToLoadHome: "無法載入首頁",
    failedToLoadKuroReward: "無法載入庫羅獎勵",
    failedToLoadKuroShop: "無法載入庫羅商店",
    failedToLoadKurotubeStudio: "無法載入庫羅影片工作室",
    failedToLoadKurowrapped: "無法載入庫羅回顧",
    failedToLoadLikedVideos: "無法載入喜歡的影片",
    failedToLoadMessages: "無法載入訊息",
    failedToLoadMyNotes: "無法載入我的筆記",
    failedToLoadNotifications: "無法載入通知",
    failedToLoadOnThisDay: "無法載入當年今日回憶",
    failedToLoadPasswordRecovery: "無法載入密碼復原",
    failedToLoadPasswordReset: "無法載入密碼重設",
    failedToLoadPlaylists: "無法載入播放清單",
    failedToLoadPrivacyPolicy: "無法載入隱私權政策",
    failedToLoadPrivateVault: "無法載入私人保險庫",
    failedToLoadProfile: "無法載入個人檔案",
    failedToLoadRegistrationPage: "無法載入註冊頁面",
    failedToLoadReleaseSchedule: "無法載入發佈行程",
    failedToLoadSearchResults: "無法載入搜尋結果",
    failedToLoadSeriesDetails: "無法載入系列詳情",
    failedToLoadSeriesHub: "無法載入系列中心",
    failedToLoadSettings: "無法載入設定",
    failedToLoadShorts: "無法載入短影音",
    failedToLoadSignInPage: "無法載入登入頁面",
    failedToLoadSplitView: "無法載入分割檢視",
    failedToLoadStudyMode: "無法載入學習模式",
    failedToLoadStyleGuide: "無法載入樣式指南",
    failedToLoadTermsOfService: "無法載入服務條款",
    failedToLoadTopic: "無法載入主題",
    failedToLoadVideoPlayer: "無法載入影片播放器",
    failedToLoadVirtualCoinAccount: "無法載入虛擬金幣帳戶",
    failedToLoadWatchLater: "無法載入稍後觀看",
    failedToLoadZones: "無法載入專區",
    pageNotFound: "找不到頁面",
  },
  gamification: {
    msg_1StreakShield: "（＋1 連續簽到護盾）",
    streakFreezeActive: "（連續簽到凍結已啟用！）",
    buy: "＋購買",
    buyMore: "＋購買更多",
    msg_1StreakFreezeCrystal: "＋1 連續簽到凍結水晶",
    avatarFrame: "＋頭像相框",
    msg_1DayMissed1StreakFreeze: "錯過 1 天 — 1 顆連續簽到凍結將於今天自動保護你的連續簽到。",
    accountIsInactiveOrRestricted: "帳號未啟用或已受限。",
    activeBoostsNone: "啟用中的加成：無",
    activity: "活動",
    allLevels: "所有等級",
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
    categorySpotlight: "類別焦點",
    checkStatusSimulatePaymentSuccess: "檢查狀態／模擬付款成功",
    checkInFailed: "簽到失敗",
    checkedInToday: "今天已簽到",
    claim: "領取",
    claimed: "已領取",
    claiming: "領取中…",
    closeBadgeDetails: "關閉徽章詳情",
    closeCelebration: "關閉慶祝",
    closeDialog: "關閉對話框",
    closePreview: "關閉預覽",
    coinsDayCap: "金幣／每日上限",
    common: "普通",
    completeTargetToUnlock: "完成目標即可解鎖",
    copied: "已複製！",
    current: "目前",
    d7Grand: "第 7 天 • 盛大",
    dailyCheckIn: "每日簽到",
    dailyCoinCap: "每日金幣上限",
    date: "日期",
    detail: "詳情",
    downloadQr: "下載行動條碼碼",
    epic: "史詩",
    equip: "裝備",
    equipNow: "立即裝備",
    equipped: "已裝備",
    equippedCosmeticUpdated: "已裝備的外觀已更新！",
    excited: "興奮",
    failedToClaimMission: "無法領取任務",
    failedToEquipItem: "無法裝備物品",
    failedToUpdateProfileShowcase: "無法更新個人檔案展示",
    failedToUseItem: "無法使用物品",
    filterMonth: "篩選月份",
    fireShot: "火力射擊",
    frame: "相框",
    framePreview: "相框預覽",
    happy: "開心",
    instantQrisAllEWallets: "即時 QRIS（所有電子錢包）",
    insufficientVirtualCoinsBalance: "虛擬金幣餘額不足。",
    itemIsNotAvailableInThe: "該物品不在商店中。",
    itemNotOwnedInInventory: "庫存中未擁有該物品。",
    jealous: "嫉妒",
    kuroInteractive: "庫羅（互動）",
    kuroCostume: "庫羅服裝",
    kuroMascot: "庫羅吉祥物",
    kuroRewardNavigation: "庫羅獎勵導覽",
    kuroShop: "庫羅商店",
    kuroShopCategories: "庫羅商店類別",
    kuroShopCategoryCarousel: "庫羅商店類別輪播",
    kyuuuTapKuroToChat: "啾～！點選庫羅來聊天！",
    ledger: "帳本",
    ledgerEntryDetails: "帳本項目詳情",
    legendary: "傳說",
    levelUp: "升級！",
    levels06Roadmap: "等級 0–6 路線圖",
    limited: "限量",
    limitedEvent: "限時活動",
    list: "清單",
    locked: "已鎖定",
    love: "喜愛",
    maxLevel: "最高等級",
    minimize: "最小化",
    missed2DaysCheckInRestarts: "錯過 2 天以上 — 簽到將從第 1 天重新開始。",
    missionNotFound: "找不到任務。",
    missionProgressHasNotReachedThe: "任務進度尚未達到目標。",
    missionRewardHasAlreadyBeenClaimed: "本期的任務獎勵已領取。",
    mood: "心情",
    needCoins: "需要金幣",
    newPerksUnlocked: "已解鎖新福利：",
    nextItem: "下一個物品",
    noActiveMissions: "沒有進行中的任務",
    noBadgesInThisCategory: "此類別沒有徽章",
    noMatchingOutfitsOrItemsFound: "找不到相符的服裝或物品。",
    noPublicCatalogVideosFoundYet: "尚未找到公開目錄影片。",
    noUnlockedBadgesYet: "尚未解鎖徽章",
    notOwned0x: "未擁有（0 個）",
    on: "開啟",
    onlyAdminsCanDeleteCatalogItems: "只有管理員可以刪除目錄項目。",
    onlyAdminsCanManageSeasonalEvents: "只有管理員可以管理季節活動。",
    onlyAdminsCanModifyMissions: "只有管理員可以修改任務。",
    onlyAdminsCanModifyShopItems: "只有管理員可以修改商店物品。",
    openKuroBuddy: "開啟庫羅夥伴",
    outOfStockPurchaseOneFirst: "已售罄。請先在庫羅商店購買一個。",
    owned: "已擁有",
    pet: "寵物",
    pinned: "已置頂",
    pressFireShotToPreviewLive: "按下 \"火力射擊\" 即可即時預覽飛行的彈幕",
    previewOnProfileCardBackdrop: "在個人檔案卡片背景上預覽",
    previousItem: "上一個物品",
    progress: "進度",
    purchaseFailed: "購買失敗",
    rare: "稀有",
    readyToday: "今天可領取",
    recommend: "推薦",
    removeFromShowcase: "從展示中移除",
    rest: "休息",
    rewardsOutfits: "獎勵與服裝",
    sad: "難過",
    scared: "害怕",
    searchLedger: "搜尋帳本…",
    searchOutfitsFramesDanmakuStickers: "搜尋服裝、相框、彈幕、貼圖…",
    selectKuroMood: "選擇庫羅心情：",
    serverVerified: "伺服器已驗證",
    shopItemNotFound: "找不到商店物品。",
    showAll: "顯示全部",
    showAllBadges: "顯示所有徽章",
    signInIsRequired: "需要登入。",
    signInToEarnLevel06: "登入即可賺取等級 0–6 經驗值、每日簽到連續紀錄、任務與 34 枚插畫徽章。",
    signInToEquipItems: "登入即可裝備物品。",
    signInToPreviewAndUnlock: "登入即可預覽並解鎖庫羅服裝、頭像相框、個人檔案主題與實用物品，並以虛擬金幣兌換。",
    signInToTrackYourVirtual: "登入即可追蹤你的虛擬金幣與經驗值餘額。",
    signInWithAnActiveAccount: "請以啟用中的帳號登入以領取任務。",
    signInWithAnActiveAccount_2: "請以啟用中的帳號登入以進行每日簽到。",
    signInWithAnActiveAccount_3: "請以啟用中的帳號登入以購物。",
    signInWithAnActiveAccount_4: "請以啟用中的帳號登入以使用實用物品。",
    sort: "排序：",
    statusUnlocked: "狀態：已解鎖！",
    streakFreezeCrystalWorksAutomaticallyTo: "連續簽到凍結水晶會在你錯過 1 天時自動保護你的連續簽到。",
    streakFreezeCrystals: "連續簽到凍結水晶",
    supportedByAllEWalletsMobile: "支援所有電子錢包與行動銀行",
    table: "表格",
    tapKuroToSeeReactions: "點選庫羅查看反應！",
    tapKuro: "點選庫羅！",
    tapLevel: "點選等級",
    tapTakoOrPickAnExpression: "點選章魚或在下方選擇一個表情！",
    theme: "主題",
    thisSeasonalEditionItemIsNo: "此季節限定物品已不再有效。",
    tickle: "搔癢",
    timestamp: "時間戳記",
    toggleKuroBuddyPanel: "切換庫羅夥伴面板",
    totalPayment: "總付款金額",
    tryText: "試試看",
    trySelectingAnotherMissionFilter: "請嘗試選擇其他任務篩選條件。",
    unlockThisBadgeFirstToShowcase: "請先解鎖此徽章才能展示。",
    unlocked: "已解鎖",
    upcoming: "即將推出",
    use: "使用",
    utilityItemNotFound: "找不到實用物品。",
    validFor: "有效期限：",
    verifiedLedgerEntries: "筆已驗證的帳本項目",
    verifyingBankIndonesiaQris: "正在驗證印尼銀行 QRIS…",
    viewEventMissions: "查看活動任務",
    virtualCoins: "虛擬金幣",
    watchVideosPostCommentsOrCheck: "觀看影片、發表留言或每日簽到，即可解鎖你的第一批徽章。",
    yaaawnKuroIsTakingA5: "哈啊～…庫羅正在小睡 5 分鐘…呼嚕",
    youAlreadyOwnThisCosmeticItem: "你已擁有此外觀物品。",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1（本機）",
    accountCreatedPleasePersonalizeYourProfile: "帳號已建立！請個人化你的個人檔案。",
    accountEmailAddress: "帳號電子郵件地址",
    accountNotFoundToComplete2fa: "找不到帳號，無法完成雙步驟驗證。",
    addAnotherAccount: "新增其他帳號",
    alreadyHaveAnAccount: "已有帳號？",
    anErrorOccurredWhileProcessingThe: "處理要求時發生錯誤。",
    and: "與",
    animeFanContentCreatorOnKurotube: "庫羅影片上的動畫迷與內容創作者！",
    appTheme: "應用程式主題",
    appearanceLanguage: "外觀與語言",
    available: "可用",
    backToSignIn: "返回登入",
    becauseKurotubeRunsOnALocal: "由於庫羅影片運行於本機第二階段後端，已將一封模擬電子郵件寄至 ",
    checkingAvailability: "正在檢查可用性…",
    chooseAGoogleAccount: "選擇谷歌帳號",
    chooseAnActiveKurotubeAccount: "選擇一個啟用中的庫羅影片帳號",
    chooseYourProfileAvatar: "選擇你的個人檔案頭像",
    chooseYourVisualThemeAndApp: "選擇你的視覺主題與應用程式語言",
    closeAccountSwitcher: "關閉帳號切換器",
    closeSignIn: "關閉登入",
    confirmNewPassword: "確認新密碼",
    connecting: "連線中…",
    continue: "繼續",
    continueThisAction: "繼續此操作",
    continueToKurotubeWithOneTap: "一鍵繼續前往庫羅影片：",
    continueWatchingAsGuest: "以訪客身分繼續觀看",
    continueWithThisEmail: "使用此電子郵件繼續",
    createAStrongNewPasswordFor: "為你的庫羅影片帳號建立一組強密碼",
    createKurotubeAccount: "建立庫羅影片帳號",
    createNewAccount: "建立新帳號",
    creatingAccount: "正在建立帳號…",
    currentPasswordIsIncorrect: "目前密碼不正確",
    darkTheme: "深色主題",
    dateOfBirthMin13Years: "出生日期（至少 13 歲）",
    demoAccountsAreForInteractionSimulation: "示範帳號僅供互動模擬使用，無法用來登入。",
    demoAccountsCannotBeUsedTo: "示範帳號無法用來登入。",
    devMailboxDevMailbox: "開發者信箱（/dev/信箱）",
    displayName: "顯示名稱",
    emailAddress: "電子郵件地址",
    emailOrUsername: "電子郵件或使用者名稱",
    emailOrUsernameNotFound: "找不到電子郵件或使用者名稱",
    enterOneOfYourUnusedSingle: "輸入一組未使用的一次性復原碼（例如 ABCD-1234）。",
    enterThe6DigitCodeFrom: "輸入驗證器應用程式中的 6 位數代碼。",
    enterYourEmailOrUsername: "輸入你的電子郵件或使用者名稱…",
    enterYourPassword: "輸入你的密碼…",
    enterYourRegisteredEmailToReceive: "輸入你已註冊的電子郵件以接收復原連結",
    exampleSakuraHaruka: "範例：Sakura Haruka",
    failedToResetPassword: "無法重設密碼",
    failedToSwitchAccount: "無法切換帳號",
    failedToSwitchProfile: "無法切換個人檔案",
    fair: "普通",
    finishEnterHome: "完成並進入首頁",
    forgotPassword: "忘記密碼？",
    forgotPassword_2: "忘記密碼？",
    googleSignInFailedPleaseTry: "谷歌登入失敗。請再試一次。",
    hidePassword: "隱藏密碼",
    iAgreeToKurotube: "我同意庫羅影片",
    invalidAuthenticatorCode: "驗證器代碼無效。",
    invalidEmailAddressFormat: "電子郵件地址格式無效",
    invalidOrAlreadyUsedRecoveryCode: "復原碼無效或已使用。",
    joinTheLargestCommunityOfAnime: "加入最大的動畫創作者與觀眾社群",
    kidsProfile: "兒童個人檔案",
    kurotubeUsersMustBeAtLeast: "庫羅影片使用者必須至少年滿 13 歲。",
    kurotubeWillTailorVideoRecommendationsOn: "庫羅影片將在你的首頁動態中為你量身打造影片推薦",
    lightTheme: "淺色主題",
    minimum8Characters: "至少 8 個字元…",
    mustBeSignedIn: "必須登入",
    mustBeSignedInToChange: "必須登入才能變更密碼",
    mustBeSignedInToUpdate: "必須登入才能更新個人檔案",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "新密碼",
    newPasswordMustBeAtLeast: "新密碼必須至少 8 個字元",
    newToKurotubeCommunity: "是庫羅影片社群的新成員？",
    noSavedAccountsYetSignIn: "尚無已儲存的帳號。請登入以新增帳號。",
    openDevMailbox: "開啟開發者信箱",
    or: "或",
    password: "密碼",
    passwordConfirmationDoesNotMatch: "密碼確認不一致",
    passwordMustBeAtLeast8: "密碼必須至少 8 個字元",
    passwordResetLinkSentToDev: "密碼重設連結已寄至 /dev/信箱！",
    passwordResetTokenIsInvalidOr: "密碼重設權杖無效或已過期。",
    passwordStrength: "密碼強度：",
    passwordUpdatedPleaseSignIn: "密碼已更新！請登入。",
    pickAFavoritePresetCharacterOr: "選擇喜歡的預設角色或上傳自己的照片",
    pleaseEnterAValidEmailAddress: "請輸入有效的電子郵件地址",
    pleaseEnterYourDateOfBirth: "請輸入你的出生日期（年齡政策）",
    pleaseEnterYourDisplayName: "請輸入你的顯示名稱",
    pleaseEnterYourKurotubeAccountDetails: "請輸入你的庫羅影片帳號詳細資訊。",
    pleaseEnterYourKurotubeEmailOr: "請輸入你的庫羅影片電子郵件或使用者名稱",
    pleaseEnterYourPassword: "請輸入你的密碼",
    primaryLanguage: "主要語言",
    profileNotFound: "找不到個人檔案",
    quickSignInAsNakamaGoogle: "以 Nakama 谷歌快速登入",
    recovery: "復原",
    recoveryLinkSent: "復原連結已寄出！",
    registrationFailedPleaseTryAgain: "註冊失敗。請再試一次。",
    rememberMe: "記住我",
    repeatNewPassword: "再次輸入新密碼…",
    resetPassword: "重設密碼",
    resetTokenNotFoundPleaseCheck: "找不到重設權杖。請再次檢查你的連結。",
    savedAccounts: "已儲存的帳號",
    selectedAccountWasNotFound: "找不到所選帳號",
    showPassword: "顯示密碼",
    signIn: "登入",
    signInFailedPleaseVerifyYour: "登入失敗。請確認你的憑證。",
    signInHere: "在此登入",
    signInToKurotube: "登入庫羅影片",
    signInWithGoogle: "使用谷歌登入",
    signInWithYourKurotubeAccount: "使用你的庫羅影片帳號登入，即可互動、儲存觀看記錄並支持你喜歡的創作者！",
    signOutOfAllAccounts: "登出所有帳號",
    signUp: "註冊",
    signUpNow: "立即註冊",
    signedOutOfAllAccounts: "已登出所有帳號",
    signingIn: "登入中…",
    strong: "強",
    switchAccountProfile: "切換帳號與個人檔案",
    termsOfServiceV10: "服務條款第 1.0 版",
    twoStepVerification: "雙步驟驗證",
    twoStepVerification2faIsRequired: "此帳號需要雙步驟驗證（雙因素驗證）。",
    uniqueUsername: "專屬使用者名稱",
    updating: "更新中…",
    uploadCustomPhoto: "上傳自訂照片",
    userNotFound: "找不到使用者",
    usernameIsInvalidOrAlreadyTaken: "使用者名稱無效或已被使用",
    verificationFailedPleaseCheckYourCode: "驗證失敗。請檢查你的代碼。",
    verificationToken: "驗證權杖",
    verificationTokenIsInvalidOrExpired: "驗證權杖無效或已過期。",
    verifySignIn: "驗證並登入",
    verifyUsingYourRegisteredWebauthnPasskey: "請使用已註冊的網路驗證通行密鑰或裝置生物辨識進行驗證。",
    verifyWithPasskey: "以通行密鑰驗證",
    verifyingPasskey: "正在驗證通行密鑰…",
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
    additionalCountriesBreakdown: "其他國家／地區細分",
    audienceAnalyticsCards: "觀眾分析卡片",
    backToYourAudience: "返回你的觀眾",
    clipsCreated: "已建立的剪輯",
    completeBreakdown: "完整細分",
    downloadPngCard: "下載 PNG 卡片",
    failedToRenderKurowrappedCard: "無法算繪庫羅回顧卡片。",
    favoriteChannels: "最愛頻道",
    hourlyViewingDensity: "每小時觀看密度",
    hrs: "小時",
    index0100: "指數 0–100",
    kurowrappedCardIsReadyToShare: "庫羅回顧卡片已可分享！",
    latestCreation: "最新創作",
    latestRelease: "最新發佈",
    nextAudienceCard: "下一張觀眾卡片",
    notesSaved: "已儲存的筆記",
    onThisDayMemories: "當年今日回憶",
    openFullBreakdown: "開啟完整細分",
    peak: "高峰",
    previousAudienceCard: "上一張觀眾卡片",
    recentActivity: "近期活動",
    selectKurowrappedYear: "選擇庫羅回顧年份",
    selected: "已選取",
    sessionDurationDistribution: "工作階段時長分佈",
    shareCard: "分享卡片",
    shares: "分享次數",
    swipeTapAnyCardForFull: "滑動並點選任意卡片以查看完整詳情",
    topVideosLiveStreams: "熱門影片與直播",
    topZones: "熱門專區",
    totalFollowers: "追蹤者總數",
    videosDays: "影片與天數",
    viewCategoryDetails: "查看類別詳情",
    viewWatchesClipsAchievementsFromThis: "查看往年今日的觀看、剪輯與成就",
    watchTime: "觀看時間",
    watchTime_2: "觀看時間",
    weeklyActivityDistribution: "每週活動分佈",
    window: "視窗",
    yourAudience: "你的觀眾",
  },
  search: {
    allDurations: "所有時長",
    allQualities: "所有畫質",
    allTypes: "所有類型",
    anytime: "任何時間",
    channels: "頻道",
    communityCircles: "社群圈子",
    contentChannels: "內容與頻道",
    duration: "時長",
    episode: "集數",
    exploreSearchContent: "探索與搜尋內容",
    followers: "追蹤者",
    hasSubtitlesVtt: "有字幕（VTT）",
    highestRated: "評分最高",
    insideVideoSubtitles: "影片內（字幕）",
    long10Min: "長（超過 10 分鐘）",
    medium110Min: "中（1 至 10 分鐘）",
    members: "成員",
    mostPopular: "最熱門",
    mostRelevant: "最相關",
    multiAudioDubbed: "多音軌／配音",
    newest: "最新",
    noMatchingResults: "沒有相符的結果",
    quality: "畫質",
    resetFilters: "重設篩選條件",
    season: "季度",
    seasons: "季度",
    seriesSeasons: "系列與季度",
    short1Min: "短（少於 1 分鐘）",
    showAllContent: "顯示所有內容",
    sortResults: "排序結果",
    thisMonth: "本月",
    thisWeek: "本週",
    thisYear: "今年",
    tryDifferentKeywordsOrAdjustDuration: "請嘗試不同的關鍵字，或調整時長、畫質與上傳日期篩選條件。",
    typeWordsOrDialogueSpokenInside: "在上方搜尋列中輸入影片內說出的字詞或對白，即可直接跳至該時刻。",
    uploadDate: "上傳日期",
    videoMood: "影片心情",
    videos: "影片",
    visitChannel: "造訪頻道",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "使用中的工作階段、雙重驗證與隱私",
    allTopics: "全部主題",
    backToHelpCenter: "返回說明中心",
    clickToUploadScreenshot: "點按以上傳螢幕截圖",
    closeTopicExplorer: "關閉主題瀏覽器",
    configurePipCaptionsDanmaku: "設定子母畫面、字幕與彈幕",
    contactUs: "聯絡我們",
    describeYourIssueInDetailIncluding: "請詳細描述你的問題，包含發生時間或任何錯誤訊息……",
    didThisOfficialGuideHelpResolve: "這份官方指南有協助你解決問題嗎？",
    documentTableOfContents: "文件目錄",
    expandAllSteps: "展開全部步驟",
    failedToSendSupportMessage: "傳送支援訊息失敗。",
    findGuidesFor60fpsPlaybackDanmaku: "尋找 60幀／秒播放、彈幕、字幕、帳號設定與離線儲存的指南。",
    guideCategories: "指南分類",
    guideStepsCopiedToClipboard: "指南步驟已複製到剪貼簿。",
    guideSummary: "指南摘要",
    guidelines: "準則",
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
    loadingMoreTopics: "正在載入更多主題……",
    manageCacheResolution: "管理快取與解析度",
    maximumScreenshotSizeIs5mb: "螢幕截圖大小上限為 5MB",
    noMatchingTopicsFound: "找不到相符的主題",
    notHelpful: "沒有幫助",
    of: "／",
    officialGuide: "官方指南",
    officialNotesKuroteamTips: "官方備註與庫羅團隊小提示",
    officialPolicyLegalDocuments: "官方政策與法律文件",
    offlineDownloads: "離線下載",
    openHelpTopicExplorer: "開啟說明主題瀏覽器",
    openTopicExplorer: "開啟主題瀏覽器",
    playerAudio: "播放器與音訊",
    pleaseDescribeYourIssueMin8: "請描述你的問題（至少 8 個字元）",
    pngJpgUpTo5mb: "PNG、JPG，最大 5MB",
    popular: "熱門",
    popularSearches: "熱門搜尋：",
    prerequisitesRequirements: "前置條件與需求",
    print: "列印",
    privacy: "隱私",
    questionsAboutThisPolicyContactKurotube: "對這項政策有疑問嗎？請聯絡庫羅影片支援團隊。",
    quickJump: "快速跳轉",
    quickSelfService: "快速自助服務",
    readGuide: "閱讀指南",
    removeScreenshot: "移除螢幕截圖",
    reportAnIssue: "回報問題",
    screenshotAttachmentOptional: "螢幕截圖附件（選填）：",
    screenshotPreview: "螢幕截圖預覽",
    searchHelpTopics: "搜尋說明主題",
    searchTopicsDanmakuSubtitlesPip: "搜尋主題（彈幕、字幕、子母畫面）……",
    selectACategoryOrSearchStep: "選取分類或逐步搜尋指南",
    sendHelpMessage: "傳送說明訊息",
    sendTicketScreenshots: "傳送工單與螢幕截圖",
    sendingReport: "正在傳送回報……",
    show8PopularTopics: "顯示 8 個熱門主題",
    showing: "正在顯示",
    stepByStepProcedure: "逐步程序",
    stillNeedHelpSendAnIssue: "還需要協助嗎？請向官方庫羅影片支援團隊傳送問題回報。",
    supportMessageSavedTheKurotubeSupport: "支援訊息已儲存！庫羅影片支援與管理員團隊可以查看。",
    terms: "條款",
    thankYouForYourFeedback: "感謝你的回饋！",
    thankYouForYourFeedbackOur: "感謝你的回饋！我們的團隊會持續改善指南。",
    theHelpTopicYouAreLooking: "你要找的說明主題可能已更新或移動。",
    topicNotFound: "找不到主題",
    topics: "個主題",
    topics_2: "主題",
    unableToCopyGuideRightNow: "目前無法複製指南。",
    viewGuide: "查看指南",
    yesHelpful: "是，有幫助",
  },
  misc: {
    more: "……更多",
    clickToTestActiveStateMicro: "（點按以測試啟用狀態與微動畫）",
    noManualMeaningAdded: "（未新增手動含義）",
    you: "（你）",
    importFontsCssActive: "@import fonts.css 已啟用",
    msg_1ColorPaletteDesignTokens: "1. 色彩調色盤與設計代碼",
    msg_2TypographyKurofontShowcase: "2. 字體排版與庫羅字體展示",
    msg_3TakoMascotChibiBlueOctopus: "3. 章魚吉祥物（Q 版藍色章魚）",
    msg_4CustomSvgIconSet26: "4. 自訂 SVG 圖示集（26 個統一圖示）",
    msg_5ReusableBaseUiComponents: "5. 可重複使用的基礎介面元件",
    msg_6DigitCodeDoesNotMatch: "6 位數驗證碼不相符。請確認裝置時鐘正確後再試一次。",
    accountIsRestrictedFromCreatingTime: "此帳號被限制建立時光膠囊。",
    addedToPlaylist: "已加入播放清單！",
    additionalDetailsOptional: "其他詳細資訊（選填）",
    allAnimeModernColorTokensKurofont: "全部動畫現代色彩代碼、庫羅字體排版、章魚吉祥物（6 種姿勢）、26 個統一 SVG 圖示（含微動畫），以及供後續階段使用的可重複使用基礎元件。",
    animation: "動畫",
    animeVideoTitle: "Anime Video Title",
    appLockPinMustBe4: "應用程式鎖定個人識別碼必須為 4 至 8 位數字。",
    approveSuggestion: "核准建議",
    approved: "已核准",
    approvedSkipSegments: "已核准的跳過片段",
    audioSyncCalibration: "音訊同步校準",
    audioVolumeLevel: "音訊音量",
    authenticationIsRequiredForThisAction: "此操作需要驗證身分。",
    autoCommunity: "自動社群",
    autoSync: "自動同步",
    autoplayMustBeMutedMuted1: "自動播放（必須靜音／muted=1）",
    autoplayNextVideo: "自動播放下一部影片",
    avatarsBadgesChipsVideoCard: "頭像、徽章、標籤與影片卡片：",
    backToFullEpisode: "回到完整劇集",
    blockedUrl: "已封鎖的網址",
    browserDoesNotSupportDuetRecording: "瀏覽器不支援合唱錄製",
    canvas2dContextIsUnavailable: "Canvas 2D 內容無法使用",
    canvasCapturestreamIsNotSupportedIn: "此網頁檢視不支援 canvas.captureStream",
    cardRescheduledForTomorrow1Day: "卡片已重新排程至明天（間隔 1 天）。",
    changesSavedSuccessfully: "變更已成功儲存！",
    chapterOrSkipMarkerLabelIs: "章節或跳過標記標籤為必填。",
    chapterTitleEGMainDiscussion: "章節標題（例如：主要討論）",
    checkbox: "核取方塊",
    chooseOpmlXmlFile: "選擇 .訂閱清單 / .xml 檔案",
    clear: "清除",
    clearMailbox: "清空信箱",
    clipTitleIsRequired: "片段標題為必填。",
    clipsHighlightsAreDisabledByThe: "此影片的片段與精彩片段已由創作者停用。",
    commentsAreDisabledOnThisVideo: "此影片已停用留言。",
    communityChaptersSkipMarkers: "社群章節與跳過標記",
    communityCircle: "社群圈",
    communityContribution: "社群貢獻",
    communityHighlights: "社群精彩片段",
    communityHighlightsAreTurnedOffBy: "此影片的社群精彩片段已由創作者關閉。",
    communityTrack: "社群音軌",
    compareTwoVideosSideBySide: "並排比較兩部影片，可選擇主時鐘同步",
    configureIceStunTurn: "設定 ICE STUN TURN",
    contentCategory: "內容分類",
    contentIsLoadedDirectlyFromThe: "內容直接從本機資料庫載入。請以管理員身分登入以上傳影片或填入示範資料。",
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
    createFirstClip: "建立第一個片段",
    createYourFavoriteMomentClipFirst: "先建立你最喜歡的時刻片段，讓社群可以投票並建立精彩片段合輯。",
    creatorCurated: "創作者精選",
    dataExportedToJson: "資料已匯出為 JSON",
    databaseResetToDemoData: "資料庫已重設為示範資料",
    decisionPoint: "決策點",
    defaultAudio: "預設音訊",
    defaultEmbedAudioTrack: "預設嵌入音訊軌",
    defaultEmbedSubtitle: "預設嵌入字幕",
    defaultMicrophone: "預設麥克風",
    describeTheContextOrTimestampOf: "描述問題的情境或時間戳記……",
    describeThisEpisodeOrSongLyrics: "描述這集或歌曲歌詞……",
    destinationDomain: "目的地網域",
    devMailbox: "開發人員信箱",
    disableHighlightsTab: "停用精彩片段分頁",
    documentId: "文件編號",
    documents: "文件",
    downloadQrSvg: "下載行動條碼 SVG",
    dueDate: "到期日",
    dueNow: "立即到期",
    duplicate: "重複",
    editPlaylist: "編輯播放清單",
    editVocabulary: "編輯單字",
    embedDisabledRestricted: "嵌入已停用／受限",
    embedUrl: "嵌入網址",
    enableDefaultSubtitles: "啟用預設字幕",
    endSec: "結束（秒）",
    enterAValidPinToDisable: "請輸入有效的個人識別碼以停用應用程式鎖定。",
    exampleCyberSakuraEpisode01: "範例：Cyber Sakura Episode 01……",
    exampleEnglishFansub: "範例：English (Fansub)",
    experimentConfigurationSavedAndStarted: "實驗設定已儲存並開始。",
    exploreRecommended: "探索推薦",
    exported: "已匯出：",
    feedIsUnavailable: "動態無法使用。",
    feedUrl: "動態網址",
    followYourFavoriteCreatorsSoTheir: "追蹤你喜歡的創作者，讓他們的最新上傳出現在追蹤分頁。",
    formInputsTextControls: "表單輸入與文字控制項：",
    from: "寄件者：",
    gearClicked: "已點按齒輪",
    goHome: "回到首頁",
    heightPx: "高度（px）",
    hoverForTooltip: "懸停以查看工具提示",
    iceServerConfigurationPublicStunOptional: "ICE 伺服器設定（公開 STUN 與選填 TURN）",
    iframeHtmlCode: "Iframe HTML 程式碼",
    importOpml20SubscriptionsWith: "匯入訂閱清單 2.0 訂閱（附預覽）",
    indexeddbIsNotSupportedInThis: "此環境不支援索引資料庫",
    infoNotificationDisplayed: "已顯示資訊通知！",
    interactiveDrawer: "互動式抽屜",
    interactiveEventsMustHaveBetween2: "互動活動必須有 2 至 4 個選項。",
    internetConnectionRestored: "網路連線已恢復！",
    invalidChoice: "選項無效。",
    invalidClipTimeRange: "片段時間範圍無效。",
    invalidDateTimeFormatUseYyyy: "日期／時間格式無效。請使用 YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "活動時間戳記無效。",
    invalidIanaTimezone: "IANA 時區無效。",
    invalidMoodSelection: "心情選擇無效。",
    invalidOpmlFileOrBlockedBy: "訂閱清單檔案無效或被安全性檢查封鎖。",
    invalidSettingsValue: "設定值無效。",
    invalidUrlFormat: "網址格式無效",
    jsonCopied: "JSON 已複製",
    kurotubeFeaturedHighlights: "庫羅影片精選精彩片段",
    kurotubeFeedRefreshed: "庫羅影片動態已重新整理！",
    kurotubeMyNotesBookmarks: "庫羅影片我的筆記與書籤",
    kurotubeNeedsCameraAndMicrophonePermission: "庫羅影片需要相機與麥克風權限，才能在原始影片旁錄製你的反應。在你按下錄製之前，相機不會自動開始錄製。",
    kurotubeShareLink: "庫羅影片分享連結",
    kurotubeOriginal60fpsAnimeVideoStreaming: "庫羅影片：原創 60幀／秒動畫影片串流",
    learning: "學習",
    leave: "離開",
    leftPanel: "左側面板",
    less: "收起",
    lightMode: "淺色模式",
    likedYourCommentHyperbubbleAnalogSynth: "喜歡你的留言：「Hyperbubble analog synth sounds amazing」",
    link: "連結：",
    localDbRoleSimulationJsonExport: "本機資料庫、角色模擬與 JSON 匯出",
    localVerificationOrPasswordResetEmails: "本機驗證或重設密碼電子郵件會顯示在這裡。",
    m: "公尺",
    mailboxCleared: "信箱已清空",
    markerAppliedDirectlyToVideo: "標記已直接套用到影片！",
    markerApprovedMergedIntoVideo: "標記已核准並合併到影片！",
    masterClockSynced: "主時鐘：已同步",
    mastered: "已精通",
    meaning: "含義",
    mediarecorderIsUnavailableInThisBrowser: "此瀏覽器無法使用 MediaRecorder",
    mentionedYouInACommentTakokuro: "在留言中提到你：「@takokuro check out this new 4K 50fps fractal!」",
    micMuted: "麥克風已靜音",
    microphonePermissionDeniedEnableRecordAudio: "麥克風權限被拒絕。請在安卓／瀏覽器設定中啟用 RECORD_AUDIO。",
    millisecondSyncCalibration: "毫秒同步校準",
    moveHighlightDown: "將精彩片段往下移",
    moveHighlightUp: "將精彩片段往上移",
    myNotesBookmarks: "我的筆記與書籤",
    newPlaylistName: "新播放清單名稱……",
    nextEp: "下一集",
    nextSlide: "下一張投影片",
    noDefaultSubtitle: "無預設字幕",
    noMatchingVocabularyFound: "找不到相符的單字。",
    noVideoSegmentsToStitch: "沒有可拼接的影片片段",
    noVideosInThisCategory: "此分類中沒有影片",
    notAuthorizedToApplyWinner: "無權套用優勝者。",
    notAuthorizedToModifyThisExperiment: "無權修改此實驗。",
    notAuthorizedToRollBackExperiment: "無權還原實驗。",
    notesExportedToJsonJson: "筆記已匯出為 JSON (.json)",
    notesExportedToMarkdownMd: "筆記已匯出為標記語言 (.md)",
    notesForCreatorOptional: "給創作者的備註（選填）",
    notification: "通知",
    now: "現在",
    oembed10EndpointResponse: "oEmbed 1.0 端點回應",
    officialKurotubeChannel: "官方庫羅影片頻道。",
    onlyAdminAccountsAreAllowedTo: "只有管理員帳號可以使用此快速上傳功能。",
    onlyScheduledTimeCapsulesCanBe: "只有已排程的時光膠囊可以編輯。",
    onlyTheVideoCreatorCanManage: "只有影片創作者可以管理精彩片段。",
    onlyTheVideoOwnerCanCreate: "只有影片擁有者可以建立 A/B 實驗。",
    onlyTheVideoOwnerCanManage: "只有影片擁有者可以管理時間軸反應。",
    onlyTheVideoOwnerOrAdmin: "只有影片擁有者或管理員可以核准建議。",
    onlyTheVideoOwnerOrAdmin_2: "只有影片擁有者或管理員可以管理互動活動。",
    oopsSomethingWentWrong: "哎呀！發生錯誤",
    opml20SubscriptionImport: "訂閱清單 2.0 訂閱匯入",
    opmlXmlContents: "訂閱清單 XML 內容",
    options: "選項",
    originalVideo: "原始影片",
    pasteOpml20FileContents: "請在此貼上訂閱清單 2.0 檔案內容（例如 <訂閱清單 version=\"2.0\"><body><outline ... /></body></訂閱清單>）",
    personalMarkdownNotesTimestampMarkersSaved: "個人標記語言筆記與時間戳記標記已在本機儲存並建立搜尋索引",
    playAt: "從此處播放",
    playBoth: "兩者皆播放",
    playlistLinkCopied: "播放清單連結已複製！",
    playlistSavedToYourLibrary: "播放清單已儲存到你的媒體庫",
    pleaseSelectATrackFileFirst: "請先選取音軌檔案。",
    pleaseSignInFirstToReport: "請先登入再檢舉內容。",
    previewXml: "預覽 XML",
    previousSlide: "上一張投影片",
    privateFeed: "私人動態",
    privateOrScheduledVideosCannotBe: "私人或已排程的影片無法透過嵌入分享。",
    proposeNewMarker: "提出新標記",
    publicFeedUrl: "公開動態網址",
    publicModerationApprovedContentOnly: "僅限公開審核通過的內容",
    publishReactionDuet: "發布反應合唱",
    pullDownToRefreshFeed: "下拉以重新整理動態",
    questionOrPromptTextIsRequired: "問題或提示文字為必填。",
    reEnableHighlights: "重新啟用精彩片段",
    reaction: "反應",
    reactionDuetNotAllowed: "不允許反應合唱",
    reactionDuetPublishedWithOriginalVideo: "反應合唱已發布，並標示原始影片出處！",
    reactionDuetStudio: "反應合唱工作室",
    reactionDuetTitle: "反應合唱標題",
    reactions: "個反應",
    readingRomaji: "讀音／羅馬拼音",
    readyToAdd: "準備新增",
    readyToTalk: "準備開始對話",
    reconnect: "重新連線",
    reedSolomonQrCode: "Reed-Solomon 行動條碼碼",
    refreshingVideosFromDatabase: "正在從資料庫重新整理影片……",
    rejectSuggestion: "拒絕建議",
    releaseToRefreshFeed: "放開以重新整理動態",
    reportContent: "檢舉內容",
    requestingCameraPermission: "正在要求相機權限……",
    resetTheEntireLocalDatabaseAnd: "要重設整個本機資料庫並重新載入示範資料嗎？",
    restartHere: "從這裡重新開始",
    restoreAutomaticSelection: "還原自動選取",
    retake: "重新拍攝",
    rightPanel: "右側面板",
    rss20Atom10: "資訊聚合 2.0 與 Atom 1.0 動態",
    rssAtomFeedsAreOnlyAvailable: "資訊聚合／Atom 動態僅適用於公開合集",
    rtcpeerconnectionIsUnavailableInThisWebview: "此網頁檢視環境無法使用 RTCPeerConnection。",
    saveConfiguration: "儲存設定",
    savePlaylist: "儲存播放清單",
    saveToPlaylist: "儲存到播放清單",
    saveVocabularyFromTheVideoPlayer: "從影片播放器儲存單字，使用 SM-2 閃卡練習，並匯出你的 Anki CSV 牌組。",
    searchLanguageEnglishIndonesia: "搜尋語言（English, Indonesia, 日本語……）",
    searchMyNotes: "搜尋我的筆記",
    searchNoteTextBookmarkLabelsOr: "搜尋筆記文字、書籤標籤或影片標題……",
    searchWordReadingMeaning: "搜尋單字、讀音、含義……",
    selectADocumentToViewJson: "選取文件以查看 JSON 詳細資訊。",
    selectAVideoToPlay: "選取要播放的影片",
    selectAnEmailToRead: "選取要閱讀的電子郵件",
    selectAnOpmlFileOrPaste: "請先選取訂閱清單檔案或貼上訂閱清單 XML 內容。",
    selectMicrophone: "選取麥克風",
    selectReportReason: "選取檢舉原因",
    selectRole: "選取角色",
    shareEmbedVideo: "分享與嵌入影片",
    shareLink: "分享連結",
    sharePlaylist: "分享播放清單",
    shareQrEmbed: "分享、行動條碼碼與嵌入",
    showAnswer: "顯示答案",
    showPlayerControls: "顯示播放器控制項",
    sideBySide: "並排",
    signInAsOwnerOrAdmin: "請以擁有者或管理員身分登入以查看建議。",
    signInFirst: "請先登入。",
    signInForStudyMode: "登入以使用學習模式",
    signInToApplyTheExperiment: "請登入以套用實驗優勝者。",
    signInToChooseABranch: "請登入以選擇分支或互動測驗。",
    signInToConfigure2faAuthenticator: "請登入以設定雙重驗證驗證器。",
    signInToConfigureVideoHighlights: "請登入以設定影片精彩片段。",
    signInToCreateAPlaylist: "請登入以建立播放清單",
    signInToCreateAndPublish: "請登入以建立並發布片段。",
    signInToEditATime: "請登入以編輯時光膠囊。",
    signInToEnableAppLock: "請登入以啟用應用程式鎖定。",
    signInToFollowChannels: "請登入以追蹤頻道。",
    signInToLikeThisVideo: "請登入以按讚此影片。",
    signInToManageAB: "請登入以管理 A/B 實驗。",
    signInToPostAComment: "請登入以發布留言。",
    signInToReactToComments: "請登入以回應留言。",
    signInToRegisterAPasskey: "請登入以註冊通行金鑰。",
    signInToRollBack: "請登入以還原。",
    signInToSaveToWatch: "請登入以儲存到稍後觀看。",
    signInToScheduleATime: "請登入以排程時光膠囊。",
    signInToSendDanmaku: "請登入以傳送彈幕。",
    signInToSendTimelineReactions: "請登入以傳送時間軸反應。",
    signInToSuggestChaptersOr: "請登入以建議章節或跳過標記。",
    signInToUpdateExperimentStatus: "請登入以更新實驗狀態。",
    signInToVoteForThe: "請登入以投票選出最佳時刻。",
    signInToVoteOnThis: "請登入以投票選出此影片的心情。",
    signInWithAnActiveAccount: "請使用有效的帳號登入以發布反應合唱。",
    signInWithAnActiveAccount_2: "請使用有效的帳號登入以儲存學習模式單字。",
    simulatedVerificationPasswordResetEmails: "模擬驗證與重設密碼電子郵件",
    slider: "滑桿",
    sm2Flashcards: "SM-2 閃卡",
    sortVocabulary: "排序單字",
    speaking: "發言中",
    speakingReleaseToMute: "發言中（放開以靜音）",
    splitComparisonView: "分割比較檢視",
    spoilerGuardAheadOfYourWatch: "防劇透守護：超出你的觀看進度（點按以顯示）",
    startSec: "開始（秒）",
    startAtSpecificTimeT: "從特定時間開始（?t=）",
    startDuetRecording: "開始合唱錄製",
    startRecommendedVideosAutomatically: "自動開始推薦影片",
    startSeconds: "開始秒數",
    started4k60fpsPremiereWorldWildlife: "Started 4K 60幀／秒 Premiere: World Wildlife Documentary",
    stopReviewDuet: "停止並查看合唱",
    storageFullWhileAssemblingVideoFree: "組裝影片時儲存空間已滿。請釋放本機空間後再試一次。",
    studyModeStudySm2: "學習模式（學習與 SM-2）",
    submitContribution: "提交貢獻",
    submitReport: "提交回報",
    submitTrackContribution: "提交音軌貢獻",
    subscribeChannel: "訂閱頻道",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "字幕擷取單字與間隔重複閃卡",
    successToast: "成功提示",
    suggestChaptersSkipIntroOutroVote: "建議章節、跳過片頭／片尾、投票，或以擁有者身分核准",
    suggestionRejected: "建議已拒絕。",
    switchTestAccount: "切換測試帳號",
    switchToAdminDemoAccount: "切換到管理員／示範帳號",
    tabs: "分頁",
    takoMascotKawaiiModernComponents: "章魚吉祥物與可愛現代元件",
    tapCardToRevealMeaningReading: "點按卡片以顯示含義、讀音與情境例句",
    targetLanguage: "目標語言",
    technicalDetails: "技術詳細資訊",
    theCreatorHasDisabledCommunityContributions: "創作者已停用此影片的社群貢獻。",
    theHighlightsTabIsDisabledFor: "此影片已停用精彩片段分頁。",
    theOriginalCreatorDisabledReactionDuet: "原始創作者已停用此影片的反應合唱權限。",
    theOriginalVideoCreatorDisabledReaction: "原始影片創作者已停用此影片的反應合唱權限。",
    theVideoOwnerHasDisabledEmbedding: "影片擁有者已停用此內容的嵌入功能。",
    theVotingPeriodForBestMoments: "此影片最佳時刻的投票期已結束。",
    thisDeviceBrowserDoesNotSupport: "此裝置／瀏覽器不支援 WebRTC 麥克風輸入。",
    thisIsAFriendlyAnimeTooltip: "這是一個友善的動畫工具提示！",
    thisSideDrawerCanBeUsed: "此側邊抽屜可用於播放清單、稍後觀看佇列或快速設定。",
    thisTotpCodeHasAlreadyBeen: "此時間型一次性密碼驗證碼已使用過。請等待下一個 30 秒驗證碼。",
    thisVideoIsUnavailableForEmbedding: "由於審核狀態，此影片無法嵌入。",
    tied: "平手",
    timeCapsuleIsNoLongerIn: "時光膠囊已不在已排程狀態。",
    timeCapsuleLengthMustBe1500: "時光膠囊長度必須為 1500 個字元以下。",
    timeCapsuleTextMustBe1: "時光膠囊文字必須為 1 至 1500 個字元。",
    timeCapsuleUnlockTimeMustBe: "時光膠囊解鎖時間必須在未來。",
    timedOutReadingVideoMetadataOr: "讀取影片中繼資料逾時，或檔案已損毀。",
    timelineReactionsAreDisabledByThe: "時間軸反應已由影片擁有者停用。",
    timingSyncNotesTranslationGlossaryOr: "時間同步備註、翻譯詞彙表或致謝名單……",
    to: "收件者：",
    tokenCode: "代碼",
    totpAuthenticatorIsNotActiveOn: "此帳號未啟用時間型一次性密碼驗證器。",
    totpCodeOrPasswordVerificationIs: "停用雙重驗證需要時間型一次性密碼驗證碼或密碼驗證。",
    trackLabel: "音軌標籤",
    trendingTopics: "熱門主題",
    trimClipBeforePublishing: "發布前修剪片段",
    tryPickingAnotherCategoryOrReset: "請嘗試選擇其他分類，或將篩選重設為全部。",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478（選填）",
    unknownLimitedContainerMetadataInBrowser: "未知（瀏覽器中容器中繼資料有限）",
    unlockTimeMustBeInThe: "解鎖時間必須在未來。",
    unlockingNow: "正在解鎖",
    unmatched: "未配對",
    unrecognizedEncryptedTotpKeyFormat: "無法辨識的加密時間型一次性密碼金鑰格式。",
    unsupportedPhotoFormatUsePngJpg: "不支援的照片格式。請使用 .png、.jpg、.jpeg、.heic 或 .gif。",
    unsupportedReactionEmoji: "不支援的反應表情符號。",
    uploadAudioDubFileMp3Wav: "上傳配音檔案（.mp3、.wav、.ogg、.m4a、.webm）",
    uploadSubtitleFileVttSrtAss: "上傳字幕檔案（.vtt、.srt、.ass）",
    useHeadphonesEarphonesWhileRecordingSo: "錄製時請使用耳機／耳塞，避免原始影片聲音回授到你的麥克風。",
    userAvatar: "使用者頭像",
    usesPublicStunByDefaultFor: "預設使用公開 STUN 進行 P2P。若要跨網路應付嚴格 NAT，請輸入你自己的 TURN 憑證（絕不寫死在應用程式中）。",
    validationGoesHere: "驗證內容寫在這裡……",
    verification: "驗證",
    verifyAccount: "驗證帳號",
    video: "部影片",
    videoCardClicked: "已點按影片卡片！",
    videoDescriptionSynopsis: "影片描述與簡介",
    videoFileCouldNotBeDecoded: "瀏覽器播放器無法解碼影片檔案。",
    videoIsUnavailableForHighlightVoting: "影片無法用於精彩片段投票。",
    videoIsUnavailableForTimeCapsules: "影片無法用於時光膠囊。",
    videoLinkQrCode: "影片連結行動條碼碼",
    viewAllCategories: "查看全部分類",
    viewerReactionDensityMapOnTimeline: "時間軸上的觀眾反應密度圖",
    vocabulary: "單字",
    vocabularyUpdated: "單字已更新。",
    voiceRoomAccessDenied: "語音房存取被拒絕。",
    voteForTopMomentClipsFrom: "投票選出本集的最佳時刻片段，收錄到精彩片段合輯。",
    votingClosed: "投票已結束",
    votingOpen: "投票進行中",
    watchNow: "立即觀看",
    watchRoomVoiceChat: "觀看房語音聊天",
    widthPx: "寬度（px）",
    word: "單字",
    youDoNotHavePermissionTo: "你沒有權限編輯此時光膠囊。",
    yourAccountIsRestrictedFromVoting: "你的帳號被限制投票。",
    yourReportHasBeenSentTo: "你的回報已傳送給庫羅影片審核團隊。",
    yourStoryPathMap: "你的故事路徑地圖",
    daySun: "日",
    dayMon: "一",
    dayTue: "二",
    dayWed: "三",
    dayThu: "四",
    dayFri: "五",
    daySat: "六",
    sleepModeActiveAutoplayPaused: "睡眠模式已啟用 — 自動播放已暫停。",
    loopRecordingEmptyCors: "循環錄製為空。請確認影片正在播放且支援跨來源資源共用。",
    noEffect: "無效果",
    kuroHud: "庫羅 HUD",
    sakuraFrame: "櫻花邊框",
    studioVignette: "工作室暗角",
    calculating: "計算中……",
    fileWord: "個檔案",
    msg_28Days: "28 天",
    welcomeYourCommunity: "歡迎你的社群",
    inviteFollowersToStartADiscussion: "邀請追蹤者透過發布現成的工作室歡迎訊息來開始討論。",
    useTemplate: "使用範本",
    pinFeaturedPost: "置頂精選貼文",
    highlightReleaseSchedulesOrYourLatest: "在社群動態最上方突顯發布行程或你的最新投票。",
    managePin: "管理置頂",
    growYourCommunity: "壯大你的社群",
    inviteMoreFansToJoinBy: "透過分享你的頻道社群中心連結，邀請更多粉絲加入。",
    publicCreatorOnly: "公開 • 僅限創作者",
    creatorOnlyPostsModeActive: "僅限創作者貼文模式已啟用",
    creatorOnly: "僅限創作者",
    myPosts: "我的貼文",
    saveModerationSettings: "儲存審核設定",
    promoteToModerator: "升級為版主",
    memberMutedFor15Minutes: "成員已禁言 15 分鐘。",
    mute15Minutes: "禁言 15 分鐘",
    notFound: "找不到",
    noNotifications: "沒有通知",
    tapToExpand: "點按以展開",
    mentionMessageCollapsedTapToShow: "提及（@）訊息已收合 — 點按以顯示",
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
    smooth60fps: "流暢 60fps",
    batterySaver: "省電模式",
    maxQuality: "最高畫質",
    quietHoursOff: "勿擾時段：關閉",
    viewer: "觀眾",
    incognitoOff: "無痕模式關閉",
    msg_2faTotpPasskeysAppLockPin: "雙重驗證／時間型一次性密碼、通行金鑰、應用程式鎖定個人識別碼與工作階段",
    preferNotToSay: "不願透露",
    apply: "套用",
    thatNicknameIsReservedOrDisallowed: "該暱稱已被保留或不允許使用。",
    saveAvatar: "儲存頭像",
    month: "個月",
    standby: "待機",
    deviceSettings: "裝置設定",
    disabledAll: "全部停用",
    highBetterQualityClearerImages: "高（畫質更好、影像更清晰）",
    autoRecommended: "自動（建議）",
    adjustsToGiveYouTheBest: "會調整以在你的條件下提供最佳體驗",
    higherPictureQuality: "更高的畫質",
    usesMoreData: "使用更多數據",
    dataSaver: "節省數據",
    lowerPictureQuality: "較低的畫質",
    higherAudioQuality: "更高的音質",
    availableForSomeVideosWithKurotube: "部分影片可搭配庫羅影片 Premium 使用。使用更多數據。",
    usesLessData: "使用較少數據",
    enableAutoPlay: "啟用自動播放",
    autoPlayOnWiFiData: "在無線網路／免流量／行動網路上自動播放",
    default: "預設",
    browserPictureInPictureApiIs: "此瀏覽器無法使用瀏覽器子母畫面應用程式介面；備用迷你播放器保持啟用。",
    standardMode: "標準模式",
    autoBalanceVolumeBetweenDifferentVideos: "自動平衡不同影片之間的音量",
    highDynamicMode: "高動態模式",
    retainMoreSoundDetailsButVolume: "保留更多聲音細節，但音量較小",
    downloadVideosToSdCardNo: "下載影片到 SD 卡（此裝置未偵測到可移除 SD 卡）",
    supporterRanksTierBadges: "支持者排名與等級徽章",
    activeViewersBuildChannelLoyaltyPoints: "活躍觀眾在庫羅影片直播期間累積頻道忠誠度積分，可登上頂級支持者排行榜並顯示頻道等級徽章。關閉後會隱藏你在排行榜上的排名並停用等級徽章。",
    liveWatchExpBonus: "直播觀看經驗值加成",
    yourKurotubeAccountSteadilyEarnsBonus: "你的庫羅影片帳號在積極觀看正在進行的直播時，會穩定獲得額外經驗值。",
    liveGiftStickerHighlights: "直播禮物與貼圖亮點",
    animatedStickerMilestonesAndKurocoinSupport: "直播期間傳送的動畫貼圖里程碑與庫羅幣支持禮物，會以醒目通知顯示在直播聊天動態中。",
    copyDiagnosticInfo: "複製診斷資訊",
    submitFeedback: "提交回饋",
    notYetCertified: "尚未認證",
    msg_15Minutes: "15 分鐘",
    msg_30Minutes: "30 分鐘",
    msg_60Minutes: "60 分鐘",
    msg_120Minutes: "120 分鐘",
    postUnpinned: "貼文已取消置頂。",
    readMore: "……閱讀更多",
    postPublishedSuccessfully: "貼文已成功發布！",
    showSceneStrip: "顯示場景條",
    controlA: "控制（A）",
    variantB: "變體 B",
    variantC: "變體 C",
    aBExperimentDraftSaved: "A/B 實驗草稿已儲存。",
    addVariantC: "+ 新增變體 C",
    optionAExploreNorthCorridor: "選項 A — 探索北走廊",
    optionBReturnToMainDeck: "選項 B — 返回主甲板",
    startingPreFlightQa: "正在開始飛行前品質保證……",
    startPreFlightQa: "開始飛行前品質保證",
    allChecksPassedWithNoWarnings: "所有檢查皆通過且無警告",
    requiresAudioDecodeVideoMetadata: "需要音訊解碼 + 影片中繼資料",
    totalViews: "總觀看次數",
    avgWatchTime: "平均觀看時間",
    interactionsReactions: "互動與反應",
    channelFollowers: "頻道追蹤者",
    trafficSources: "流量來源",
    viewerDevices: "觀眾裝置",
    estimatedRegionCountryLocale: "預估地區／國家（語言地區）",
    submitAppealRequest: "提交申訴請求",
    showMore: "顯示更多",
    anyoneCanSearchForAndView: "任何人都可以搜尋並查看",
    anyoneWithTheLinkCanView: "擁有連結的任何人都可以查看",
    onlyYouAndPeopleYouChoose: "只有你和你選擇的人可以查看",
    pickADateAndTimeTo: "選擇日期與時間，讓你的影片公開或首播",
    private: "不公開",
    createAdd: "建立並新增",
    webhookPaused: "網路掛鉤已暫停。",
    deliveryAttemptedAndLoggedCheckEndpoint: "已嘗試傳送並記錄（若狀態為重試中，請檢查端點跨來源資源共用／伺服器）。",
    usageTester: "使用情形與測試人員",
    documentation: "文件",
    neverUsed: "從未使用",
    enable: "啟用",
    sendRequest: "傳送請求",
    localAudioReady: "本機音訊已就緒",
    cameraUnavailable: "相機無法使用",
    less_2: "收起",
    notMadeForKids: "非兒童內容",
    practiceMode: "練習模式",
    holdRiskyChatMessagesForReview: "保留有風險的聊天訊息以供審查",
    showTopFansLeaderboardDuringLive: "直播期間顯示頂級粉絲排行榜",
    grantWatchTimeExpToViewers: "給予觀眾觀看時間經驗值",
    showLiveMilestoneCelebrations: "顯示直播里程碑慶祝活動",
    permissionRequired: "需要權限",
    reviewContributions: "審查貢獻",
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
    premiereSchedule: "首播行程",
    configureCountdownWaitingRoom: "設定倒數與等候室",
    statusAppeals: "狀態與申訴",
    policyAccountReviews: "政策與帳號審查",
    deviceAudio: "裝置音訊",
    addSound: "新增聲音",
    startShortsRecording: "開始短片錄製",
    heldWiFiOnlyUploadIs: "已保留（已在節省數據設定中啟用僅無線網路上傳）",
    auto169HdRatioDetection: "自動（16:9 高畫質／比例偵測）",
    selectVideosToUpload: "選取要上傳的影片",
    recommendedForRegularVideosAutoShorts: "建議用於一般影片與自動短片",
    publishedDirectlyToTheKurotubeShorts: "直接發布到庫羅影片短片動態",
    groupSequentialEpisodesP1P2Etc: "分組連續劇集（P1、P2 等）",
    watchRelatedEpisode: "觀看相關劇集",
    aiDisclosure: "人工智慧揭露",
    tags: "標籤",
    includesPaidPromotion: "包含付費推廣",
    uploadSubtitlesOrAutoGenerate: "上傳字幕或自動產生",
    manageMultiLanguageDubbing: "管理多語言配音",
    manageVideoVersions: "管理影片版本",
    thumbnailsPerLanguage: "每種語言的縮圖",
    manageVideoChapters: "管理影片章節",
    passedAllPreFlightQaChecks: "已通過所有飛行前品質保證檢查",
    xRayCardAdded: "X光卡片已新增。",
    addNewXRayCard: "新增 X光卡片",
    addXRayCard: "新增 X光卡片",
    suggestionSubmittedForCommunityVotingOwner: "建議已提交，供社群投票與擁有者核准。",
    labelEGAnimeIntroEnd: "標籤（例如：動畫片頭／片尾字幕）",
    pending: "待處理",
    removedFromPlaylist: "已從播放清單移除",
    linkQr: "連結與行動條碼碼",
    embed: "嵌入",
    signInToSaveStudyVocabulary: "請登入以儲存學習單字。",
    captureVocabularyLoopLine: "擷取單字與循環台詞",
    saveVocabularyStudyMode: "儲存單字（學習模式）",
    moment: "時刻",
    closeVocabularyForm: "關閉單字表單",
    loopThisLine: "循環此台詞",
    repeatSegment: "重複片段",
    loopActive: "循環已啟用",
    loopLine: "循環台詞",
    tapAWordFromTheActive: "點按使用中字幕中的單字，或直接編輯：",
    wordPhrase: "單字／詞組",
    eGNakama: "例如：ありがとう / nakama……",
    readingOptional: "讀音（選填）",
    eGArigatou: "例如：arigatou",
    meaningTranslation: "含義／翻譯",
    eGThankYou: "例如：謝謝",
    additionalNotesOptional: "其他備註（選填）",
    usageContextOrGrammarNotes: "用法情境或文法備註……",
    openStudy: "開啟／study",
    saveToFlashcards: "儲存到閃卡",
    signInToUseWatchLater: "請登入以使用稍後觀看",
    videoLinkCopiedToClipboard: "影片連結已複製到剪貼簿！",
    unableToCopyLink: "無法複製連結",
    videoHiddenFromYourRecommendations: "影片已從你的推薦中隱藏",
    reportVideo: "檢舉影片",
    study: "學習",
    joinVoice: "加入語音",
    holdPttOrVKey: "按住 PTT（或 V 鍵）",
    micActive: "麥克風使用中",
    listen: "聆聽",
    copyOrderNo: "複製訂單編號。",
    demoBadgeHidden: "「DEMO」徽章已隱藏。",
    startingDemoDataGeneration: "正在開始產生示範資料……",
    seeder: "填入器",
    gamification: "遊戲化",
    allStatuses: "全部狀態",
    video_2: "影片",
    removedVideo: "已移除的影片",
    accountBanned: "帳號已停權。",
    info: "資訊",
    warning: "警告",
    thankYouForSupportingThisWeek: "感謝你支持本週的特別劇集發布！請持續關注影片與短片分頁中的幕後花絮。",
    msg_2HoursAgo: "2 小時前",
    openAnimationCollection1BigBuck: "開放動畫合集 #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "開放動畫合集 #2 — Sintel 4K 奇幻",
    openAnimationCollection3CaminandesLlamigos: "開放動畫合集 #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "開放動畫合集 #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 幀／秒 Fast Motion Vertical Test — High Frame Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 幀／秒 Extreme Action — Slow Motion Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3 天前",
    verticalOceanWavesHdTropicalScenery: "Vertical Ocean Waves — 高畫質 Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6 天前",
    polls: "投票",
    writeAPostOrDiscussionFor: "為此頻道撰寫貼文或討論……",
    joinCircle: "加入圈子",
    sendAMessageToTheChat: "傳送訊息到聊天室……",
    joinCircleToSendMessages: "加入圈子以傳送訊息",
    rsvpConfirmed: "RSVP 已確認！",
    watchPartyReminderEnabled: "觀看派對提醒已啟用！",
    wiFiCellular: "無線網路與行動網路",
    popularTopics: "熱門主題",
    yourFeedbackHasBeenNotedTo: "你的回饋已記錄，以改善這份指南。",
    copySteps: "複製步驟",
    collapseAllSteps: "收合全部步驟",
    kurowrappedCardDownloaded: "庫羅年度回顧卡片已下載！",
    memoryCardDownloaded: "回憶卡片已下載。",
    clips: "片段",
    badges: "徽章",
    tapArrowsToBrowseOtherDates: "點按箭頭以瀏覽其他日期",
    allActive: "全部使用中",
    archive: "封存",
    personal: "個人",
    directChat: "私訊",
    unarchived: "已取消封存。",
    notes: "筆記",
    note: "備註",
    importantPriority: "重要與優先",
    readyToPreview: "準備預覽",
    buildDigest: "建立摘要",
    newVideoAlertsFromChannelsYou: "你追蹤的頻道的新影片提醒、留言回覆與互動，會即時顯示在這裡。",
    setPriority: "設定優先順序",
    markAsRead: "標示為已讀",
    markChannelPriority: "標示頻道優先",
    unlockPrivateVault: "解鎖私人保險庫",
    offItemsRemainInThisVault: "關閉：項目仍保留在此保險庫清單中，但在主要動態中保持可見。",
    vaultQuickHideDisabled: "保險庫快速隱藏已停用",
    wellbeing: "身心健康",
    lockedByAppLockPin: "已由應用程式鎖定個人識別碼鎖定",
    playVideo: "播放影片",
    pauseShort: "暫停短片",
    youGuest: "你（訪客）",
    noShortsVideos916Yet: "尚無短片影片（9:16）",
    resetFiltersToGetBackTo: "重設篩選，以回到享受所有庫羅影片短片。",
    sendFeedback: "傳送回饋",
    masterClockFree: "主時鐘：自由",
    content: "內容",
    premiere: "首播",
    appeals: "申訴",
    allDueCardsCompleted: "所有到期卡片已完成！",
    theSm2AlgorithmHasScheduled: "SM-2 演算法已根據你的精通程度排定你的下一次複習。",
    again: "再一次",
    msg_1Day: "1 天",
    hard: "困難",
    good: "良好",
    easy: "簡單",
    msg_1TokensColors: "1. 代碼與色彩",
    msg_2TypographyKurofont: "2. 字體排版（庫羅字體）",
    msg_3TakoMascot6Poses: "3. 章魚吉祥物（6 種姿勢）",
    msg_426SvgIconSet: "4. 26 個 SVG 圖示集",
    msg_5BaseUiComponents: "5. 基礎介面元件",
    darkMode: "深色模式",
    sensorReady: "感測器已就緒",
    network: "網路",
    power: "電源",
    bedtimeModeActiveNow: "就寢模式現已啟用",
    enableBedtimeModeNowTestUi: "立即啟用就寢模式（測試介面變暗）",
    kidsProfileAvailable: "兒童個人檔案可用",
    sendRecoveryLink: "傳送復原連結",
    saveNewPassword: "儲存新密碼",
    passwordReset: "重設密碼",
    localAccountPasswordResetRequestClick: "本機帳號密碼重設請求。請點按下方按鈕以重設密碼。",
    experimentConfigurationSaved: "實驗設定已儲存。",
    videoTitleAndThumbnailRestoredTo: "影片標題與縮圖已還原為實驗前基準。",
    newTrackContributionPendingReview: "新音軌貢獻待審查",
    trackContributionRejected: "音軌貢獻已拒絕",
    trackContributionApproved50Exp: "音軌貢獻已核准！（+50 經驗值）",
    channelNotFound: "找不到頻道。",
    privateOrUnlistedPlaylistsAreNot: "私人或不公開的播放清單不會透過公開動態公開。",
    kurotubePlaylist: "庫羅影片播放清單",
    channelNotFoundInLocalKurotube: "在本地庫羅影片目錄中找不到頻道。",
    alreadySubscribed: "已訂閱。",
    signInToImportOpmlSubscriptions: "請登入以匯入訂閱清單訂閱。",
    simulatedTemporaryFailureWhileWritingSubscription: "寫入訂閱時發生模擬暫時性失敗。",
    channelIsNoLongerAvailable: "頻道已無法使用。",
    failedToSubscribeToThisChannel: "訂閱此頻道失敗。",
    dailyCheckIn: "每日簽到",
    missionRewardClaim: "任務獎勵領取",
    highlightVote: "精彩片段投票",
    msg_127001Local2fa: "127.0.0.1（本機 + 雙重驗證）",
    verifyYourKurotubeAccount: "驗證你的庫羅影片帳號",
    ifTheEmailIsRegisteredA: "若該電子郵件已註冊，重設連結已傳送到你的收件匣（請查看 /dev/信箱）。",
    resetYourKurotubePassword: "重設你的庫羅影片密碼",
    passwordResetLinkHasBeenSent: "密碼重設連結已傳送到 /dev/信箱！",
    autoSummaryHighQualityAnimeAnd: "自動摘要：庫羅影片呈現的高品質動畫與遊戲內容。",
    usernameMustBe330Characters: "使用者名稱必須為 3-30 個字元（小寫字母、數字、_、.、-）",
    invalidEmailFormat: "電子郵件格式無效",
    videoTitleCannotBeEmpty: "影片標題不可為空",
    videoTitleMax100Characters: "影片標題最多 100 個字元",
    commentCannotBeEmpty: "留言不可為空",
    commentMax2000Characters: "留言最多 2,000 個字元",
    clipTitleIsRequired_2: "片段標題為必填",
    clipDurationMustBeBetween5: "片段長度必須介於 5 至 60 秒之間",
    seriesTitleIsRequired: "系列標題為必填",
    seasonTitleIsRequired: "季標題為必填",
    episodeTitleAndVideoReferenceAre: "劇集標題與影片參照為必填",
    invalidWatchlistStatus: "觀看清單狀態無效",
    seriesRatingMustBeBetween1: "系列評分必須介於 1 至 10 之間",
    releaseScheduleMustHaveATitle: "發布行程必須有標題與有效的 UTC ISO 時間",
    subtitleAudioContributionDataIsIncomplete: "字幕／音訊貢獻資料不完整",
    contributionRequestMustIncludeVideoType: "貢獻請求必須包含影片、類型與語言",
    interactiveEventMustHaveAPrompt: "互動活動必須有提示與 2-4 個選項",
    invalidTimelineReactionEmojiOrTimestamp: "時間軸反應表情符號或時間戳記無效",
    securityAuditLogRequiresUidAction: "安全性稽核紀錄需要 uid、動作與摘要。",
    sensitiveDataCannotBeStoredIn: "敏感資料不得儲存在稽核紀錄中。",
    mfaCredentialsRequireOwnerUid: "多重驗證憑證需要擁有者 uid。",
    mfaSecretsPinsOrRecoveryCodes: "多重驗證密鑰、個人識別碼或復原碼不得以明文儲存。",
    invalidSpoilerProgress: "劇透進度無效。",
    xRayCardRequiresVideoidAnd: "X光卡片需要 videoId 與標題。",
    xRayCardTimeRangeMust: "X光卡片時間範圍必須滿足 0 <= startSec < endSec。",
    xRaySuggestionRequiresATitle: "X光建議需要標題。",
    invalidXRaySuggestionCategory: "X光建議分類無效。",
    invalidXRaySuggestionTimeRange: "X光建議時間範圍無效。",
    vocabularyEntryRequiresAWordAnd: "單字條目需要單字與影片參照。",
    invalidVocabularyTimestamp: "單字時間戳記無效。",
    sm2StudyCardMustLink: "SM-2 學習卡片必須連結到單字條目。",
    sm2EaseFactorMinimumIs: "SM-2 易度因子最低為 1.3。",
    invalidSm2Interval: "SM-2 間隔無效。",
    invalidPrivateVaultStructure: "私人保險庫結構無效。",
    timeCapsuleRequiresVideoAuthorUnlock: "時光膠囊需要影片、作者、解鎖時間與時區。",
    timeCapsuleContentMustBe1: "時光膠囊內容必須為 1 至 1500 個字元。",
    invalidTimeCapsuleUnlockTimeFormat: "時光膠囊解鎖時間格式無效。",
    invalidWatchRoomVoiceParticipantData: "觀看房語音參與者資料無效。",
    incompleteWebrtcSignal: "WebRTC 訊號不完整。",
    aBExperimentRequiresAtLeast: "A/B 實驗至少需要 2 個變體與影片參照。",
    maximum3ThumbnailVariantsAnd2: "每個 A/B 實驗最多 3 個縮圖變體與 2 個標題變體。",
    invalidABExperimentTelemetry: "A/B 實驗遙測資料無效。",
    invalidABEventType: "A/B 事件類型無效。",
    invalidCommunityHighlightVote: "社群精彩片段投票無效。",
    invalidVideoHighlightConfiguration: "影片精彩片段設定無效。",
    invalidHighlightMode: "精彩片段模式無效。",
    invalidPreFlightQaReport: "飛行前品質保證報告無效。",
    settingsDocumentRequiresUidAndGroupid: "設定文件需要 uid 與 groupId。",
    unsupportedSettingsSchemaVersion: "不支援的設定結構描述版本。",
    feedbackCategoryIsRequired: "回饋分類為必填。",
    feedbackMessageMustBeBetween5: "回饋訊息必須介於 5 至 4000 個字元之間。",
    kurotubeSecurity: "庫羅影片安全性",
    newDeviceLoginDetected: "偵測到新裝置登入",
    totp2faAuthenticatorEnabledOnAccount: "帳號已啟用時間型一次性密碼雙重驗證驗證器。",
    totp2faAuthenticatorDisabled: "時間型一次性密碼雙重驗證驗證器已停用。",
    totpChallengeVerifiedSuccessfully: "時間型一次性密碼挑戰已成功驗證。",
    msg_10NewSingleUseRecoveryCodes: "已產生 10 個新的單次使用復原碼。",
    invalidOrAlreadyUsedRecoveryCode: "復原碼無效或已使用過。",
    webauthnPasskeyVerificationSucceeded: "網路驗證通行金鑰驗證成功。",
    passkeyRemovedFromAccount: "通行金鑰已從帳號移除。",
    appLockDisabled: "應用程式鎖定已停用。",
    appLockUnlockedWithPin: "應用程式鎖定已使用個人識別碼解鎖。",
    appLockPinAttemptFailed: "應用程式鎖定個人識別碼嘗試失敗。",
    directMessage: "私訊",
    image: "[圖片]",
    messageDeleted: "訊息已刪除",
    dynamicsPost: "動態貼文",
    postComment: "貼文留言",
    casualHangoutForCircleMembers: "圈子成員的輕鬆聚會",
    episodeTheoriesLoreRecommendations: "劇集理論、傳說與推薦",
    yourCircleMembershipRequestHasBeen: "你的圈子加入請求已獲接受。",
    circleRoomMessage: "圈子房間訊息",
    messageDeletedByModerator: "訊息已由版主刪除",
    messageRemovedByModerator: "訊息已由版主移除",
    kurotubeModeration: "庫羅影片審核",
    accountWarning: "帳號警告",
    accountSuspended: "帳號已停權",
    kurotubeAppealsTeam: "庫羅影片申訴團隊",
    appealRejected: "申訴已拒絕",
    timeCapsule: "時光膠囊",
    timeCapsuleUnlocked: "時光膠囊已解鎖",
    videoWasRemovedOrHiddenBy: "影片在膠囊解鎖前已被審核移除或隱藏。",
    videoCommentsWereDisabledByThe: "解鎖時間到達時，影片留言已被創作者停用。",
    timelineReactions: "時間軸反應",
    directMessage_2: "私訊",
    videoReaction: "影片反應",
    videoComment: "影片留言",
    commentReaction: "留言反應",
    videosSavedToWatchLater: "影片已儲存到稍後觀看。",
    signInToJoinWatchRoom: "請登入以加入觀看房語音聊天。",
    yourAccountIsRestrictedFromAccessing: "你的帳號被限制存取語音聊天。",
    thisPrivateCircleWatchPartyRoom: "此私人圈子觀看派對房間僅限圈子成員存取。",
    approvedByOwner: "已由擁有者核准。",
    xmlDocumentsWithExternalDoctypeEntity: "基於安全性，帶有外部 DOCTYPE／ENTITY 的 XML 文件會被拒絕（XXE 防護）。",
    unsafeXmlurl: "不安全的 xmlUrl。",
    unsafeHtmlurl: "不安全的 htmlUrl。",
    unrecognizedFileFormatUseAValid: "無法辨識的檔案格式。請使用有效的 JSON 或訂閱清單檔案。",
  },
};
