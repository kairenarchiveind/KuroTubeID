import type { en } from './en';

export const zhHans: typeof en = {
  common: {
    appName: '库罗视频',
    tagline: '现代视频流媒体平台',
    searchPlaceholder: '搜索库罗视频',
    upload: '上传',
    notifications: '通知',
    profile: '个人资料',
    login: '登录',
    logout: '退出登录',
    guest: '游客',
    settings: '设置',
    language: '语言',
    theme: '主题',
    dark: '深色',
    light: '浅色',
    close: '关闭',
    cancel: '取消',
    confirm: '确认',
    retry: '重试',
    loading: '加载中...',
    empty: '暂无内容',
    errorTitle: '出了点问题',
    errorDesc: '抱歉，系统发生错误。请稍后再试。',
    backToHome: '返回首页',
    pageNotFound: '页面未找到',
    pageNotFoundDesc: '库罗搜遍了整个海洋深处，也没能找到这个页面 :(',
    viewAll: '查看全部',
  },
  nav: {
    home: '首页',
    shorts: '短视频',
    subscriptions: '关注',
    profile: '我的',
    history: '历史记录',
    playlists: '播放列表',
    watchLater: '稍后再看',
    likedVideos: '喜欢的视频',
    wallet: '虚拟币钱包',
    rewards: '库罗奖励',
    shop: '库罗商店',
    kurotubestudio: '库罗视频创作者工作台',
    helpCenter: '帮助中心',
    styleGuide: '样式指南（开发）',
  },
  kuroCoin: {
    title: '库罗视频虚拟币',
    totalCoins: '虚拟币余额',
    coinRate: '仅虚拟 • 无真实货币价值',
    withdrawal: '库罗商店',
    withdrawableBalance: '累计获得',
    balanceUnderReview: '累计消费',
    monthlyDetails: '每月币与经验值账本',
    income: '获得',
    expenditure: '消费',
    viewAllMonths: '查看全部月份',
    noRecords: '该时段暂无币或经验值活动记录。',
    buyCoins: '每日签到与任务',
    topUp: '赚取币',
    exchangeRateNote: '库罗币100%为虚拟币。可通过观看时长、评论、每日签到、任务和创作者互动获得——无需真实货币支付，也不可提现。',
    withdrawalNotice: '在库罗商店使用虚拟币购买头像框、弹幕样式、贴纸包和库罗吉祥物服装。',
  },
  header: {
    searchAria: '搜索栏',
    uploadTooltip: '上传新视频',
    notificationsTooltip: '动态通知',
    mascotTooltip: '你好！我是库罗，库罗视频官方吉祥物！',
    mascotAnimationToggle: '吉祥物动画',
    voiceListening: '正在聆听...',
    voiceListeningPlaceholder: '正在聆听...请现在说话',
    voiceSearchStart: '开始语音搜索',
    voiceSearchStop: '停止语音搜索',
    voiceSearchNoMatch: '无法识别语音。请重试。',
    voiceSearchPermissionDenied: '语音搜索需要麦克风权限。',
    voiceSearchUnavailable: '此设备不支持语音搜索。',
  },
  home: {
    heroTitle: '欢迎来到库罗视频！',
    heroSubtitle: '免费视频上传平台，以高达240 帧/秒的惊艳画质观看原创视频，搭配现代视觉主题。',
    exploreBtn: '探索内容',
    featuredTitle: '精选视频',
    latestUploads: '最新上传',
    categoryAll: '全部',
    categoryAnime: '动漫音乐视频',
    categoryGaming: '游戏与攻略',
    categoryMusic: '翻唱与混音',
    categoryTutorial: '动画教程',
    categoryVlog: '宅文化视频日志',
  },
  stages: {
    stage1: '第1阶段：基础与设计系统（进行中）',
    stage2: '第2阶段：视频播放器与观看页',
    stage3: '第3阶段：高级搜索与筛选',
    stage4: '第4阶段：竖屏60帧/秒库罗短视频',
    stage5: '第5阶段：历史记录、播放列表与收藏',
    stage6: '第6阶段：关注与频道',
    stage7: '第7阶段：身份验证与用户账号',
    stage8: '第8阶段：创作者工作台与视频管理',
    stage9: '第9阶段：视频上传与处理流程',
    stage10: '第10阶段：评论、弹幕与互动',
    stage11: '第11阶段：自动人工智能智能字幕',
    stage12: '第12阶段：创作者币与打赏',
    stage13: '第13阶段：离线缓存与同步模式',
  },
  styleguide: {
    title: '库罗视频设计系统与令牌展示',
    subtitle: '全面展示设计令牌、排版、自定义SVG图标集和基础用户界面组件。',
    colorsSection: '1. 配色与主题令牌',
    typographySection: '2. 排版与库罗字体',
    mascotSection: '3. 库罗吉祥物（Q版蓝色章鱼）6种表情',
    iconsSection: '4. 自定义SVG图标集（26个带微动画的图标）',
    componentsSection: '5. 可复用基础用户界面组件',
  },
};

export const zhHansNative = {
  appName: "库罗视频",
  mascotLogoDesc: "库罗视频标志",
  errorLoadTitle: "页面加载失败",
  errorLoadFallback: "库罗视频加载界面时遇到错误。点击下方按钮重试。",
  actionRetry: "重新加载",
  bootFailedTitle: "库罗视频启动失败",
  bootReload: "重新加载",
  shareTitle: "分享",
  voicePermissionDenied: "麦克风权限被拒绝",
  voiceNoMatch: "未匹配到语音",
  voiceTimeout: "语音超时",
  voiceAudioError: "录音错误",
  voiceNetworkError: "网络错误",
  voiceUnknownError: "语音错误 {error}",
  voiceRecognizerUnavailable: "语音识别不可用",
  voiceStartFailed: "启动语音识别器失败",
  chooserAll: "选择文件（视频、照片、音频、文档）",
  chooserVideoOrImage: "选择视频或图片",
  chooserVideo: "选择视频",
  chooserAudio: "选择音频文件",
  chooserSubtitle: "选择字幕文件",
  chooserImage: "选择图片 / GIF",
  chooserFile: "选择文件",
  assetMissingError: "在资源中未找到内置 index.html。",
  appLoadErrorPrefix: "加载应用失败：{detail}",
  appUnresponsiveError: "应用内容无响应。",
  rendererStoppedError: "网页视图渲染器意外停止。",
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

export const zhHansVideos = {
  "items": {
    "v1": {
      "title": "Big Buck Bunny 4K 60FPS — Blender Open Movie Showcase [Ultra HD]",
      "timestamp": "2小时前"
    },
    "v2": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Clarity Test",
      "timestamp": "5小时前"
    },
    "v3": {
      "title": "Sintel 4K Master — Open Fantasy Short Film [60FPS]",
      "timestamp": "1天前"
    },
    "v4": {
      "title": "Caminandes: Llamigos — Patagonia Comedy Animation [1080p]",
      "timestamp": "2天前"
    },
    "v5": {
      "title": "Classical Orchestra Symphony — HD Studio Symphonic Concert",
      "timestamp": "3天前"
    },
    "v6": {
      "title": "Oceans (Video.js Sample) — Deep Sea Marine Life Exploration HD",
      "timestamp": "4天前"
    },
    "v7": {
      "title": "Spring — Mountain Fantasy Animated Short Film [4K]",
      "timestamp": "5天前"
    },
    "v8": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS NASA]",
      "timestamp": "1周前"
    },
    "v9": {
      "title": "Tears of Steel 4K — Cinematic Sci-Fi VFX Production [60FPS]",
      "timestamp": "1周前"
    },
    "h1": {
      "title": "Sintel 4K Master — Open Animation Feature & Key Scenes",
      "timestamp": "2天前",
      "description": "Official open-source fantasy animated film presented in 4K with multilingual subtitle support.",
      "likesFormatted": "28.4K"
    },
    "h2": {
      "title": "Big Buck Bunny 4K 60FPS — Renderworks Studio Special Edition",
      "timestamp": "昨天",
      "description": "Open-source animated short film in 4K 60帧/秒 for 库罗视频 playback benchmarking.",
      "likesFormatted": "42.1K"
    },
    "h3": {
      "title": "Spring — Mountain Prologue & Volumetric Lighting",
      "timestamp": "4天前",
      "description": "Poetic animated short set in misty mountains with cinematic volumetric lighting.",
      "likesFormatted": "9.8K"
    },
    "h4": {
      "title": "Fast Motion Test 240 FPS Native — High Frame Rate Showcase",
      "timestamp": "2小时前",
      "description": "Native 240 帧/秒 technical motion test for checking frame smoothness and player responsiveness.",
      "likesFormatted": "31.2K"
    },
    "bv1": {
      "title": "KuroTube Studio Original — Big Buck Bunny 4K 60FPS",
      "timestamp": "22小时前",
      "description": "Open-source 4K 60帧/秒 animated showcase.",
      "likesFormatted": "24.6K"
    },
    "bv2": {
      "title": "Hibiki Soundcraft — Studio Master Symphony Concert HD",
      "timestamp": "7天前",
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
      "description": "Blender基金会经典开源电影作品，以高清分辨率呈现。",
      "likesFormatted": "4.7K"
    },
    "bv7": {
      "title": "ISS Space Station Tour Ultra HD [4K 50FPS]",
      "timestamp": "09-15",
      "description": "Official 美国国家航空航天局 4K 50帧/秒 documentary footage from Earth orbit.",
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
      "description": "Ocean waves and serene coastal scenery in 高清分辨率.",
      "likesFormatted": "38.5K"
    },
    "cv1": {
      "title": "Open Animation Collection #1 — Big Buck Bunny 4K",
      "timestamp": "1年前",
      "description": "Archive of open-licensed 4K 60帧/秒 animation.",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "Open Animation Collection #2 — Sintel 4K Fantasy",
      "timestamp": "1年前",
      "description": "Indonesian and Japanese subtitled edition for Sintel 4K.",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "Open Animation Collection #3 — Caminandes Llamigos",
      "timestamp": "11个月前",
      "description": "Lighthearted comedy animation suitable for all ages.",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "Open Animation Collection #4 — Spring Mountain Prelude",
      "timestamp": "9个月前",
      "description": "Story of a shepherd and forest spirits in misty mountains.",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "Vertical Fast Motion 240 FPS Test — High Frame Precision",
      "timestamp": "1天前",
      "description": "High frame rate 240 帧/秒 test in vertical 短视频 format.",
      "likesFormatted": "5.4K"
    },
    "cs2": {
      "title": "Extreme Action 120 FPS — Slow-Motion Clarity",
      "timestamp": "3天前",
      "description": "Native 120 帧/秒 fast-action clip for vertical clarity testing.",
      "likesFormatted": "3.9K"
    },
    "cs3": {
      "title": "Vertical Ocean Waves — Tropical Beach Scenery HD",
      "timestamp": "6天前",
      "description": "Open-licensed high-resolution vertical coastal footage.",
      "likesFormatted": "2.1K"
    }
  },
  "fallback": {
    "feedDescription": "{title} — 在库罗视频以高画质呈现。您的上次播放位置会自动保存，可随时继续观看。",
    "feedLikesFormatted": "24.8K",
    "latestReleaseTitle": "库罗视频最新视频发布 [工作室展示]",
    "streamTitle": "库罗视频直播 — 视频 #{id}",
    "justNowTimestamp": "刚刚",
    "defaultDescription": "库罗视频官方直播，自动跟踪本地存储播放位置。",
    "defaultLikesFormatted": "12.4K"
  }
};

export const zhHansLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "库罗视频服务条款",
    "subtitle": "规范使用库罗视频流媒体平台、虚拟奖励和创作者工具的规则。",
    "sections": {
      "acceptance": {
        "heading": "1. 接受与资格",
        "paragraphs": [
          "访问或使用库罗视频，即表示您同意遵守本服务条款及所有适用的当地法律。",
          "您必须年满13周岁（或您所在司法管辖区的最低数字同意年龄），或使用由父母或监护人管理的受监督儿童个人资料。"
        ]
      },
      "user-content": {
        "heading": "2. 创作者内容与知识产权",
        "paragraphs": [
          "创作者保留其上传到库罗视频的原创动漫动画、翻唱、视频日志、字幕和评论的所有权。",
          "您授予库罗视频非独占许可，以托管、转码、添加字幕、添加水印（由您启用时）并在信息流和嵌入中分发您已发布的视频。",
          "请勿上传未经授权的受版权保护剧集、恶意软件或误导性元数据。"
        ]
      },
      "virtual-coins": {
        "heading": "3. 虚拟库罗币与奖励",
        "paragraphs": [
          "库罗币和观看时长经验值是100%虚拟积分，通过社区参与和观看活动获得。它们没有任何真实货币价值，不可购买、出售、对外转让或兑换现金。"
        ]
      },
      "conduct": {
        "heading": "4. 反骚扰与审核",
        "paragraphs": [
          "违反我们社区准则或绕过收件人反骚扰偏好的账号可能面临内容删除、评论限制、临时封禁或永久封禁，并可通过应用内申诉流程申诉。"
        ]
      },
      "contact": {
        "heading": "5. 法律与支持联系方式",
        "paragraphs": [
          "如有条款咨询或通知，请联系 support@kurotube.app，或通过“设置 -> 帮助与政策 -> 发送反馈”提交应用内举报。"
        ]
      }
    }
  },
  "privacy": {
    "title": "库罗视频隐私政策",
    "subtitle": "透明说明库罗视频如何处理账号个人资料、偏好设置、本地存储和安全数据。",
    "sections": {
      "data-collected": {
        "heading": "1. 您提供的信息与本地优先存储",
        "paragraphs": [
          "库罗视频将您的账号个人资料（昵称、头像、性别、出生日期、简介、UID）、12个核心类别及高级选项卡中的全部设置、观看历史、播放列表和离线下载内容本地存储在您的设备上，使用索引数据库和本地存储。",
          "设备绑定设置（SD卡选择和本地缓存清理时间戳）严格保留在本设备上，绝不会覆盖其他设备。"
        ]
      },
      "privacy-controls": {
        "heading": "2. 您的隐私与安全控制",
        "paragraphs": [
          "您可以控制关注、喜欢的视频和播放列表的可见性、隐身浏览模式、历史记录自动删除窗口（7/30/90天）、私人保险库个人识别码锁定、私信智能筛选、关键词屏蔽列表和反骚扰限制。",
          "账号安全通知默认保持开启，即使在勿扰模式下仍可提醒您，以便未经授权的活动不会被隐藏。"
        ]
      },
      "export-deletion": {
        "heading": "3. 数据导出、保留与删除",
        "paragraphs": [
          "您可以随时在“设置 -> 高级 -> 数据与存储”中导出完整的JSON备份或订阅清单文件，或清除应用缓存空间而不影响离线视频。",
          "隐私与数据保护问题可发送至 privacy@kurotube.app。"
        ]
      }
    }
  },
  "guidelines": {
    "title": "库罗视频社区准则",
    "subtitle": "让库罗视频对动漫粉丝和创作者保持友好、防剧透和互相尊重。",
    "sections": {
      "respect": {
        "heading": "1. 互相尊重，零骚扰",
        "paragraphs": [
          "禁止仇恨言论、人肉搜索、针对性骚扰或不受欢迎的露骨私信。创作者可将评论、观点和私信限制为仅关注账号，或屏蔽辱骂用户。"
        ]
      },
      "spoilers": {
        "heading": "2. 标注动漫与漫画剧透",
        "paragraphs": [
          "请始终对包含最新剧集剧情转折的评论、弹幕或社区帖子开启剧透标签，以便剧透防护功能保护其他粉丝。"
        ]
      },
      "safety-reporting": {
        "heading": "3. 举报与申诉",
        "paragraphs": [
          "可直接从任何视频、评论或聊天中举报违规行为，或联系 safety@kurotube.app。执法警告和删除可在创作者工作台内干净地申诉。"
        ]
      }
    }
  }
};

export const zhHansZones = {
  "zones": {
    "anime": {
      "name": "动漫",
      "description": "当季动漫系列、动画音乐视频、作画解析和最新剧集评论。",
      "tagline": "作画、动画音乐视频与当季",
      "subCategories": {
        "seasonal-series": "当季系列",
        "anime-mv": "动漫音乐视频 / 动画音乐视频",
        "sakuga": "作画与解析",
        "anime-recommendations": "推荐"
      }
    },
    "animation": {
      "name": "动画",
      "description": "原创2D/3D动画、电脑特效、角色绑定和独立动画人展示。",
      "tagline": "2D、3D 电脑特效与独立",
      "subCategories": {
        "animation-2d": "2D动画",
        "animation-3d": "3D与电脑特效",
        "motion-graphics": "动态图形",
        "indie-short": "独立短片"
      }
    },
    "music": {
      "name": "音乐",
      "description": "日本流行音乐翻唱、管弦乐原声、轻松低保真音乐、原声吉他和原创编曲。",
      "tagline": "原声带、低保真音乐与翻唱",
      "subCategories": {
        "cover-acoustic": "翻唱与原声",
        "ost-orchestra": "原声带与管弦乐",
        "lofi-chill": "低保真音乐与轻松氛围",
        "synth-electronic": "合成器与电子"
      }
    },
    "dance": {
      "name": "舞蹈",
      "description": "偶像舞蹈翻跳、传统群岛舞蹈和现代街头自由式。",
      "tagline": "编舞与舞台",
      "subCategories": {
        "dance-cover": "舞蹈翻跳",
        "traditional-dance": "传统舞蹈",
        "freestyle": "自由式与街头"
      }
    },
    "games": {
      "name": "游戏",
      "description": "精彩游戏玩法、首领战指南、剧情深度解析和电竞集锦。",
      "tagline": "电竞、剧情与游玩",
      "subCategories": {
        "walkthrough": "游戏玩法与攻略",
        "esports": "电竞",
        "game-reviews": "评测",
        "lore-secrets": "剧情与秘闻"
      }
    },
    "knowledge": {
      "name": "知识",
      "description": "科普、天文、文化历史、日语和逻辑。",
      "tagline": "科学、历史与语言",
      "subCategories": {
        "science-space": "科学与太空",
        "history-culture": "历史与文化",
        "language": "语言学习"
      }
    },
    "technology": {
      "name": "科技",
      "description": "网络与安卓编程、创意教程、数码评测和实用人工智能。",
      "tagline": "编程、数码与人工智能",
      "subCategories": {
        "coding-ai": "编程与人工智能",
        "gadget-reviews": "数码评测",
        "uiux-creative": "设计与创意"
      }
    },
    "lifestyle": {
      "name": "生活方式",
      "description": "日常视频日志、美学桌面布置、效率日常和旅行。",
      "tagline": "视频日志、布置与旅行",
      "subCategories": {
        "daily-vlog": "日常视频日志",
        "productivity": "效率",
        "travel": "旅行"
      }
    },
    "food": {
      "name": "美食",
      "description": "自制拉面食谱、街头美食、日式甜点和抹茶手作。",
      "tagline": "拉面、食谱与咖啡馆",
      "subCategories": {
        "home-recipes": "家常食谱",
        "japanese-asian-food": "日式与亚洲美食",
        "cafe-drinks": "咖啡馆与饮品"
      }
    },
    "animals": {
      "name": "动物",
      "description": "可爱猫咪瞬间、海洋与章鱼水族馆和野生动物科普。",
      "tagline": "宠物、海洋与野生动物",
      "subCategories": {
        "cats-dogs": "宠物",
        "marine-life": "海洋生物",
        "wildlife-education": "野生动物"
      }
    },
    "sports": {
      "name": "运动",
      "description": "健身训练、羽毛球、晨跑和比赛解析。",
      "tagline": "竞技场、球拍与健身",
      "subCategories": {
        "workout": "健身",
        "badminton-football": "羽毛球与足球"
      }
    },
    "film": {
      "name": "电影",
      "description": "独立短片、摄影解析和电影色彩分级。",
      "tagline": "电影、工作室与独立",
      "subCategories": {
        "short-film": "短片",
        "cinematography": "摄影"
      }
    }
  },
  "homeCategoryChips": {
    "all": "全部",
    "anime": "动漫",
    "animation": "动画",
    "music": "音乐",
    "games": "游戏",
    "knowledge": "科学",
    "technology": "科技",
    "food": "美食",
    "film": "电影",
    "new_creators": "新创作者"
  }
};

export const zhHansSettingsSchema: {
  categories: Record<string, string>;
  checklist: Record<string, { label: string; description: string; submenuGroupLabel?: string }>; 
  advancedTabs: Record<string, { title: string; description: string }>;
  validation: Record<string, string>;
} = {
  "categories": {
    "account-profile": "账号资料",
    "time-management": "时间管理",
    "notification": "通知",
    "message-settings": "消息设置",
    "other-settings": "其他设置",
    "quality": "画质",
    "playback": "播放",
    "data-saving": "省流量",
    "downloads": "下载",
    "livestream": "直播",
    "accessibility": "无障碍",
    "help-and-policy": "帮助与政策"
  },
  "checklist": {
    "S01-01": {
      "label": "头像",
      "description": "上传、正方形裁剪或删除个人资料图片（最大5 MB JPG/PNG/WebP）。"
    },
    "S01-02": {
      "label": "昵称",
      "description": "2–24个字符，经过脏话过滤，更改之间有7天冷却期。"
    },
    "S01-03": {
      "label": "性别",
      "description": "选择男性、女性、非二元性别或不愿透露。"
    },
    "S01-04": {
      "label": "出生日期",
      "description": "无障碍日期选择器；不接受未来日期；更改时要求确认。"
    },
    "S01-05": {
      "label": "个性签名",
      "description": "多行简介，最多120个字符，带实时计数。"
    },
    "S01-06": {
      "label": "UID（唯一标识）",
      "description": "只读账号标识符，带一键复制按钮。"
    },
    "S01-07": {
      "label": "二维码名片",
      "description": "支持离线的个人资料二维码，可保存、分享和复制链接。"
    },
    "S02-01": {
      "label": "图表统计",
      "description": "每日、每周和每月观看时长图表，带按类别拆分和无障碍数据表。"
    },
    "S02-02": {
      "label": "提醒我该睡觉了",
      "description": "在您的睡眠时段内发出温和的放松提示，带10分钟小睡和关闭。"
    },
    "S02-03": {
      "label": "提醒我休息一下",
      "description": "在所选间隔（15–90分钟）暂停正在播放的内容，带继续或关闭。"
    },
    "S02-04": {
      "label": "短视频信息流限制",
      "description": "当每日短视频观看时长达到上限时显示塔可停留卡片。"
    },
    "S03-01": {
      "label": "总开关",
      "description": "打开设备操作系统或浏览器通知权限设置。"
    },
    "S03-02": {
      "label": "勿扰模式",
      "description": "静音非关键通知，同时保持账号安全提醒处于活动状态。"
    },
    "S03-03": {
      "label": "互动通知 [点赞、评论、@]",
      "description": "当用户点赞、评论或@提及您的内容时接收通知。"
    },
    "S03-04": {
      "label": "定时摘要",
      "description": "将更新打包为定时通知摘要。"
    },
    "S03-05": {
      "label": "订阅",
      "description": "当订阅的创作者上传新视频或首播时通知。"
    },
    "S03-06": {
      "label": "动漫/剧集更新提醒",
      "description": "当追踪的动漫或剧集发布时通知。"
    },
    "S03-07": {
      "label": "系列更新提醒",
      "description": "当关注的系列有新剧集或新季时通知。"
    },
    "S03-08": {
      "label": "搜索内容更新提醒",
      "description": "针对已保存搜索主题和新匹配上传的提醒。"
    },
    "S03-09": {
      "label": "其他订阅/定时提醒",
      "description": "来自关注频道和首播的其他提醒。"
    },
    "S03-10": {
      "label": "推荐视频",
      "description": "与您的兴趣匹配的精选视频推荐。"
    },
    "S03-11": {
      "label": "推荐创作方式",
      "description": "创作者灵感、热门模板和混音挑战。"
    },
    "S03-12": {
      "label": "我的频道活动",
      "description": "订阅者里程碑、社区互动和频道提及。"
    },
    "S03-13": {
      "label": "我的评论活动",
      "description": "您发布的评论的回复、创作者点赞和点赞。"
    },
    "S03-14": {
      "label": "推广内容和优惠",
      "description": "仅订阅的季节活动和精选活动公告。"
    },
    "S03-15": {
      "label": "提及",
      "description": "当其他创作者或用户@提及您的用户名时通知。"
    },
    "S03-16": {
      "label": "产品更新",
      "description": "功能发布、改进和平台公告。"
    },
    "S03-17": {
      "label": "在电视上观看",
      "description": "与智能电视设备投屏或配对时的通知。"
    },
    "S03-18": {
      "label": "禁用声音与振动",
      "description": "显示无声通知，无通知提示音或触觉振动。"
    },
    "S03-19": {
      "label": "正在播放",
      "description": "在后台播放期间显示持久媒体控制通知。"
    },
    "S03-20": {
      "label": "他人复用我的内容",
      "description": "当观众从您的视频创建剪辑、反应或合拍时通知。"
    },
    "S03-21": {
      "label": "上传服务通知",
      "description": "上传完成、编码就绪和预检质量保证结果的提醒。"
    },
    "S03-22": {
      "label": "增值服务通知",
      "description": "创作者徽章、季节任务奖励和虚拟币更新。"
    },
    "S03-23": {
      "label": "账号安全通知",
      "description": "新设备登录、密码/个人识别码更改和多重验证的关键提醒。"
    },
    "S03-24": {
      "label": "应用内顶部横幅提醒",
      "description": "在库罗视频内浏览时显示非阻塞顶部通知横幅。"
    },
    "S04-01": {
      "label": "通知",
      "description": "启用或静音收到的私信和聊天室通知。"
    },
    "S04-02": {
      "label": "私信智能筛选",
      "description": "自动筛选垃圾信息、可疑链接和未知发送者群发。"
    },
    "S04-03": {
      "label": "管理默认消息屏蔽关键词",
      "description": "添加、切换、删除或重置自动隐藏匹配消息的关键词。"
    },
    "S04-04": {
      "label": "回复与@",
      "description": "选择谁可以通过回复和@提及通知或联系您。"
    },
    "S04-05": {
      "label": "点赞",
      "description": "选择谁的点赞会触发您视频和评论的通知。"
    },
    "S04-06": {
      "label": "新关注者",
      "description": "新关注者的最近通知、从不或提醒我摘要。"
    },
    "S04-07": {
      "label": "折叠被提及用户消息",
      "description": "将多提及话题消息折叠为紧凑可展开预览。"
    },
    "S04-08": {
      "label": "屏蔽列表管理",
      "description": "查看和取消屏蔽已屏蔽用户；与隐私已屏蔽用户直接同步。"
    },
    "S04-09": {
      "label": "反骚扰通知",
      "description": "分别限制谁可以发表评论、观点或发送私信。"
    },
    "S05-01": {
      "label": "清理存储空间",
      "description": "回收缓存缩略图和临时数据，不删除下载内容或账号。"
    },
    "S05-02": {
      "label": "图片水印设置",
      "description": "为导出/分享的图片选择禁用、图片中央或右下角。"
    },
    "S05-03": {
      "label": "无线网络下自动准备安装包",
      "description": "仅在连接不计量无线网络时预置应用外壳更新。"
    },
    "S05-04": {
      "label": "剪贴板自动跳转",
      "description": "当您粘贴/聚焦带有库罗视频链接时提供明确的横幅提示。"
    },
    "S05-05": {
      "label": "截图快速分享",
      "description": "播放器画面捕获后的快速分享按钮（遵守保险库/隐身规则）。"
    },
    "S05-06": {
      "label": "定时器",
      "description": "在禁用、15、30、60、120分钟或自定义时长后自动暂停播放。"
    },
    "S06-01": {
      "label": "移动网络下的视频画质",
      "description": "移动数据下自动（推荐）、更高画质或省流量。"
    },
    "S06-02": {
      "label": "无线网络下的视频画质",
      "description": "子菜单单选：自动（推荐）、更高画质或省流量。"
    },
    "S06-03": {
      "label": "音频画质",
      "description": "选择更高音频画质或普通音频流偏好。"
    },
    "S07-01": {
      "label": "自动播放下一个视频",
      "description": "播放结束时自动前进到下一个视频或剧集。"
    },
    "S07-02": {
      "label": "双击快进",
      "description": "快进间隔5到60秒（步长5秒），用于双击和方向键。"
    },
    "S07-03": {
      "label": "缩放以适应屏幕",
      "description": "默认视频宽高比模式填满视口，无黑边。"
    },
    "S07-04": {
      "label": "画中画",
      "description": "在浏览器/设备支持时允许浮动画中画播放。"
    },
    "S08-01": {
      "label": "省流量模式",
      "description": "在流媒体和下载中应用省流量的总开关。"
    },
    "S08-02": {
      "label": "降低智能下载画质",
      "description": "将推荐的后台智能下载上限设为360p。"
    },
    "S08-03": {
      "label": "降低下载画质",
      "description": "自动将离线下载上限设为480p或更低。"
    },
    "S08-04": {
      "label": "仅通过无线网络或不限量数据下载",
      "description": "在计量移动网络上暂停下载，除非明确覆盖。"
    },
    "S08-05": {
      "label": "仅通过无线网络上传",
      "description": "在移动网络上排队创作者视频上传，直到无线网络可用。"
    },
    "S08-06": {
      "label": "仅无线网络下信息流静音播放",
      "description": "禁用移动数据动画悬停/内联预览；仅在无线网络下加载。"
    },
    "S08-07": {
      "label": "为每个视频选择画质",
      "description": "在移动网络播放时提示选择画质，而不是使用默认自动。"
    },
    "S08-08": {
      "label": "移动数据使用提醒",
      "description": "当高码率流媒体使用大量移动数据时通知。"
    },
    "S08-09": {
      "label": "降低视频画质",
      "description": "动态限制播放码率/分辨率以节省带宽。"
    },
    "S09-01": {
      "label": "下载画质",
      "description": "默认离线分辨率：144p、240p、360p、480p、720p、1080p或1440p。"
    },
    "S09-02": {
      "label": "仅通过无线网络下载",
      "description": "开始新视频下载前要求无线网络连接。"
    },
    "S09-03": {
      "label": "推荐下载",
      "description": "允许库罗视频在无线网络下建议或排队智能离线精选。"
    },
    "S09-04": {
      "label": "使用SD卡",
      "description": "在安卓设备可用时将离线视频保存到可移动SD存储。"
    },
    "S09-05": {
      "label": "删除全部下载",
      "description": "删除全部离线视频，带显示数量和释放大小的确认提示。"
    },
    "S09-06": {
      "label": "可用存储",
      "description": "使用真实存储配额的内部存储（及SD卡如有）可视化条形图。"
    },
    "S10-01": {
      "label": "审核后发布",
      "description": "自动保留被标记或可能不当的直播聊天消息。"
    },
    "S10-02": {
      "label": "顶级粉丝（排行榜）",
      "description": "在直播和频道首播期间显示顶级粉丝排行榜。"
    },
    "S10-03": {
      "label": "观看时长经验值",
      "description": "获得并授予直播观看时长经验值，用于季节徽章。"
    },
    "S10-04": {
      "label": "超级留言与贴纸庆祝",
      "description": "在直播聊天中为虚拟超级留言贴纸显示庆祝动画。"
    },
    "S11-01": {
      "label": "无障碍播放器",
      "description": "让播放器控件保持更长时间可见，带清晰可聚焦的跳过/字幕控件。"
    },
    "S12-01": {
      "label": "帮助",
      "description": "打开帮助中心常见问题，带即时搜索和主题指南。"
    },
    "S12-02": {
      "label": "库罗视频隐私政策",
      "description": "阅读库罗视频如何保护您的账号、本地数据和隐私控制。",
      "submenuGroupLabel": "信息中心"
    },
    "S12-03": {
      "label": "库罗视频服务条款",
      "description": "查看使用规则、创作者所有权和虚拟币指南。",
      "submenuGroupLabel": "信息中心"
    },
    "S12-04": {
      "label": "发送反馈",
      "description": "将错误报告或建议直接发送到数据库供管理员审核。",
      "submenuGroupLabel": "信息中心"
    },
    "S12-05": {
      "label": "关于库罗视频",
      "description": "应用版本、构建哈希、开源许可、渐进式网页应用安装和社区准则。",
      "submenuGroupLabel": "信息中心"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "账号",
      "description": "子资料、已连接身份和删除状态"
    },
    "adv-appearance": {
      "title": "外观",
      "description": "深色、浅色、AMOLED、高对比、主题工作室与动效"
    },
    "adv-language-region": {
      "title": "语言",
      "description": "应用语言和人工智能帖子翻译"
    },
    "adv-player": {
      "title": "播放器",
      "description": "速度、循环、可重映射键盘快捷键和手势"
    },
    "adv-audio": {
      "title": "音频",
      "description": "音效、均衡器预设、音量归一化和音轨"
    },
    "adv-subtitles": {
      "title": "字幕",
      "description": "字幕大小、背景不透明度、双语、听障字幕、无障碍与手语"
    },
    "adv-danmaku": {
      "title": "弹幕",
      "description": "弹幕密度、不透明度、速度和剧透防护链接"
    },
    "adv-background-playback": {
      "title": "后台播放",
      "description": "仅音频模式和后台播放控件"
    },
    "adv-data-storage": {
      "title": "数据与存储",
      "description": "历史记录自动删除、缓存清理、性能层级、导出/导入"
    },
    "adv-notifications": {
      "title": "通知",
      "description": "安静时段、时区、频率上限和智能摘要"
    },
    "adv-privacy": {
      "title": "隐私",
      "description": "隐身、私人保险库、订阅、点赞和屏蔽列表"
    },
    "adv-security": {
      "title": "安全",
      "description": "密码、双重验证/基于时间的一次性密码、通行密钥、应用锁个人识别码、活动会话与审计日志"
    },
    "adv-parental-controls": {
      "title": "家长控制",
      "description": "儿童模式、每周儿童报告和短视频/时间个人识别码锁定"
    },
    "adv-about": {
      "title": "关于",
      "description": "条款、隐私政策、社区准则、反馈、许可证"
    }
  },
  "validation": {
    "nicknameLength": "昵称必须为2到24个字符",
    "nicknameProhibited": "昵称包含保留或禁止词语",
    "payloadObject": "设置负载必须是对象",
    "invalidGender": "无效的性别选择",
    "futureDob": "出生日期不能在未来",
    "signatureMax": "个性签名最大长度为120个字符",
    "invalidCertification": "无效的认证状态",
    "breakIntervalRange": "休息间隔必须在5到240分钟之间",
    "shortsLimitRange": "短视频限制必须在5到360分钟之间",
    "invalidRepliesAudience": "无效的回复与@受众选项",
    "invalidLikesAudience": "无效的点赞受众选项",
    "invalidFollowersOption": "无效的新关注者选项",
    "invalidFieldAudience": "无效的 {field} 受众值",
    "invalidBlocklistArray": "无效的屏蔽关键词数组",
    "invalidWatermark": "无效的水印位置",
    "invalidDefaultImageQuality": "无效的默认图片画质",
    "invalidTimerOption": "无效的定时器选项",
    "customTimerRange": "自定义定时器分钟数必须在1到600之间",
    "invalidSleepReminder": "无效的睡眠提醒选项",
    "invalidMobileQuality": "无效的移动网络画质",
    "invalidWifiQuality": "无效的无线网络画质",
    "invalidAudioQuality": "无效的音频画质",
    "doubleTapRange": "双击快进必须为5到60秒（步长5）",
    "invalidSingleColAutoplay": "无效的单列自动播放选项",
    "invalidHomepageAutoplay": "无效的主页自动播放选项",
    "invalidPipSize": "无效的画中画尺寸选项",
    "invalidAudioDynamic": "无效的音频动态模式",
    "invalidColorFilter": "无效的色彩滤镜模式",
    "invalidDownloadRes": "无效的下载分辨率",
    "invalidHideControlsDelay": "无效的隐藏播放器控件延迟",
    "invalidThemeMode": "无效的主题模式",
    "invalidMotionMode": "无效的动效模式",
    "invalidLanguage": "无效的语言选择",
    "invalidAiTranslation": "无效的人工智能翻译设置",
    "fontScaleRange": "字体缩放必须在85%到200%之间",
    "unknownGroup": "未知设置组：{groupId}"
  }
};

export const zhHansHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-account-1": {
    "title": "如何在库罗视频注册新账号并验证身份",
    "summary": "库罗视频为新观众提供灵活的入门方式。您可使用已验证的谷歌登录集成注册官方账号，或通过游客模式立即浏览内容，无需提前注册。",
    "prerequisites": "需要有效的互联网连接；如需跨设备同步数据，需要有效的谷歌账号。",
    "notes": "对于游客模式用户，所有数据都本地存储在您的设备上。您可以随时在账号设置中关联官方谷歌账号，而不会丢失本地观看历史。",
    "steps": [
      {
        "title": "打开用户导航菜单",
        "description": "在库罗视频首页，点击右上角的用户资料图标，或从左侧边缘滑动以打开导航抽屉。",
        "keywords": [
          "用户资料",
          "抽屉菜单",
          "库罗视频"
        ]
      },
      {
        "title": "选择您的验证方式",
        "description": "点击“使用谷歌登录”以通过谷歌凭据管理器自动同步，或点击“以游客身份浏览”以立即开始观看视频，无需凭据。",
        "keywords": [
          "使用谷歌登录",
          "凭据管理器",
          "游客模式"
        ]
      },
      {
        "title": "确认同意与账号授权",
        "description": "按照一键登录授权提示操作。验证完成后，您的个人资料将激活，可访问历史记录和播放列表。",
        "keywords": [
          "一键登录",
          "账号授权",
          "用户资料"
        ]
      }
    ]
  },
  "art-account-2": {
    "title": "更新显示名称、用户用户名和频道头像照片指南",
    "summary": "库罗视频上的每位创作者和动漫粉丝都可以自定义频道身份，在社区中建立独特且可识别的存在。",
    "prerequisites": "需要已登录的用户账号和1:1的JPG、PNG或WebP头像图片。",
    "notes": "频道用户名更改限制为每14天两次，以保持频道链接一致。",
    "steps": [
      {
        "title": "打开您的频道页面",
        "description": "点击底部导航栏中的“个人资料”选项卡，然后选择“我的频道”。",
        "keywords": [
          "个人资料",
          "我的频道",
          "身份"
        ]
      },
      {
        "title": "打开身份编辑表单",
        "description": "点击频道名称卡片下方的“编辑个人资料”以打开个人资料编辑器。",
        "keywords": [
          "编辑个人资料",
          "表单"
        ]
      },
      {
        "title": "更新详情并上传新头像",
        "description": "输入新的显示名称和唯一频道用户名（@username格式）。点击个人资料图片上的相机图标，从设备中选择新头像。",
        "keywords": [
          "显示名称",
          "频道用户名",
          "头像"
        ]
      },
      {
        "title": "保存您的更改",
        "description": "检查您的简介文本和所选照片，然后点击“保存更改”。更新会立即在库罗视频全平台生效。",
        "keywords": [
          "保存更改",
          "库罗视频网络"
        ]
      }
    ]
  },
  "art-account-3": {
    "title": "密码找回流程与被锁定账号处理",
    "summary": "如果您忘记密码或账号因安全原因被暂时锁定，库罗视频提供基于加密邮件的自助找回。",
    "prerequisites": "需要访问库罗视频账号上注册邮箱地址的收件箱。",
    "notes": "如果找回邮件不在主收件箱中，请检查垃圾邮件或推广文件夹。",
    "steps": [
      {
        "title": "打开账号找回",
        "description": "在登录对话框中，点击输入字段下方的“忘记密码？”链接。",
        "keywords": [
          "忘记密码？",
          "账号找回"
        ]
      },
      {
        "title": "发送重置链接请求",
        "description": "输入您的注册邮箱地址，点击“发送找回链接”。",
        "keywords": [
          "注册邮箱",
          "发送找回链接"
        ]
      },
      {
        "title": "使用安全链接验证",
        "description": "打开您的邮件应用，找到来自库罗团队安全的官方消息，并在15分钟有效期内点击验证链接。",
        "keywords": [
          "库罗团队安全",
          "验证链接",
          "15分钟有效期"
        ]
      },
      {
        "title": "创建强新密码",
        "description": "选择至少8个字符的新密码，组合大写字母、数字和特殊符号。",
        "keywords": [
          "强密码",
          "8个字符",
          "特殊符号"
        ]
      }
    ]
  },
  "art-account-4": {
    "title": "管理多个账号与切换创作者频道个人资料",
    "summary": "管理多个动漫频道（如音乐精选和游戏频道）的用户可以无缝切换个人资料，无需反复退出和重新登录。",
    "notes": "通知偏好为每个频道个人资料独立管理。",
    "steps": [
      {
        "title": "打开账号切换器",
        "description": "打开导航抽屉，然后点击主个人资料名称旁边的小箭头。",
        "keywords": [
          "抽屉",
          "账号切换器",
          "主个人资料"
        ]
      },
      {
        "title": "选择账号或添加新账号",
        "description": "从列表中点击另一个已保存的频道个人资料，或点击“添加账号”以关联其他账号。",
        "keywords": [
          "添加账号",
          "频道列表"
        ]
      },
      {
        "title": "确认会话切换",
        "description": "库罗视频会立即加载所选频道的配置、历史记录和权限。",
        "keywords": [
          "会话切换",
          "权限"
        ]
      }
    ]
  },
  "art-account-5": {
    "title": "注册后如何验证新邮箱地址",
    "summary": "验证邮箱可让您找回账号、接收安全提醒，并在库罗视频上解锁完整的上传和评论功能。",
    "notes": "验证链接在24小时内有效，可从账号设置中重新发送。",
    "steps": [
      {
        "title": "检查您的注册邮箱收件箱",
        "description": "打开注册邮箱的收件箱，查找官方库罗视频邮箱确认消息。",
        "keywords": [
          "邮箱验证",
          "收件箱"
        ]
      },
      {
        "title": "点击确认或输入验证码",
        "description": "点击邮件内的“立即验证”，或在应用验证对话框中输入6位确认码。",
        "keywords": [
          "确认码",
          "立即验证"
        ]
      }
    ]
  },
  "art-account-6": {
    "title": "选择唯一@username用户名和自定义频道链接的规则",
    "summary": "频道用户名让观众可直接通过@前缀找到您的频道，并为您提供干净的自定义短链接。",
    "notes": "之前使用的用户名在14天冷却期后释放。",
    "steps": [
      {
        "title": "在编辑个人资料中打开用户名设置",
        "description": "前往“个人资料 > 编辑个人资料”，找到频道用户名栏位。",
        "keywords": [
          "频道用户名",
          "短链接"
        ]
      },
      {
        "title": "使用系统允许的字符",
        "description": "使用3到30个字符，包含小写字母、数字、点、下划线或连字符，不含空格。",
        "keywords": [
          "允许字符",
          "唯一用户名"
        ]
      }
    ]
  },
  "art-account-7": {
    "title": "上传和自定义创作者频道横幅",
    "summary": "频道横幅在频道页面顶部提供宽幅视觉品牌展示，适用于手机和平板。",
    "prerequisites": "准备至少2048x1152像素的图片，重要文字居中于安全区域。",
    "steps": [
      {
        "title": "打开管理频道",
        "description": "前往“我的频道”，点击“编辑个人资料”或横幅区域的铅笔图标。",
        "keywords": [
          "频道横幅",
          "编辑个人资料"
        ]
      },
      {
        "title": "选择并裁剪横幅图片",
        "description": "从相册中选择图片，调整裁剪以使核心封面图适应移动视口，点击保存。",
        "keywords": [
          "裁剪横幅",
          "安全区域"
        ]
      }
    ]
  },
  "art-account-8": {
    "title": "添加简介描述、发布日程和社交媒体链接",
    "summary": "填写“简介”部分可帮助新观众了解您的动漫内容重点，并找到您的官方社区链接。",
    "steps": [
      {
        "title": "在编辑个人资料中打开简介栏位",
        "description": "前往“个人资料 > 编辑个人资料”，滚动到频道描述。",
        "keywords": [
          "频道简介",
          "关于频道"
        ]
      },
      {
        "title": "添加官方链接并保存",
        "description": "撰写频道摘要，添加最多5个已验证外部链接，如X平台、Discord或您的创作者网站。",
        "keywords": [
          "社交链接",
          "发布日程"
        ]
      }
    ]
  },
  "art-account-9": {
    "title": "频道验证徽章的资格与申请",
    "summary": "验证勾选确认官方工作室、虚拟主播、动漫歌曲音乐人或库罗视频上受欢迎创作者的真实性。",
    "prerequisites": "至少10,000名活跃订阅者、完整的个人资料和持续的原创上传。",
    "steps": [
      {
        "title": "在创作者工作台中检查资格",
        "description": "打开“个人资料 > 创作者工作台 > 验证状态”以检查自动资格标准。",
        "keywords": [
          "验证徽章",
          "验证状态"
        ]
      },
      {
        "title": "提交真实性审核表单",
        "description": "附上品牌身份证明或官方作品集链接，等待库罗团队5–7个工作日审核。",
        "keywords": [
          "真实性审核",
          "库罗团队"
        ]
      }
    ]
  },
  "art-account-10": {
    "title": "游客模式与注册账号之间的功能差异",
    "summary": "了解以游客身份浏览与使用官方账号登录之间的差异，以便选择适合您的需求。",
    "steps": [
      {
        "title": "检查游客模式功能",
        "description": "在游客模式下，您可以自由观看60帧/秒视频、搜索内容，并在一台设备上保留本地历史记录。",
        "keywords": [
          "游客模式",
          "本地历史记录"
        ]
      },
      {
        "title": "登录以解锁完整功能",
        "description": "登录以订阅频道、发布弹幕、使用库罗币并将播放列表同步到云端。",
        "keywords": [
          "官方账号",
          "云端同步"
        ]
      }
    ]
  },
  "art-account-11": {
    "title": "将游客模式历史记录和已保存列表迁移到新账号",
    "summary": "当您从游客模式升级到官方账号时，您最近的本地观看历史记录和已保存列表会干净地合并。",
    "steps": [
      {
        "title": "从活动游客会话登录",
        "description": "在游客会话中打开抽屉或个人资料，然后点击“登录”或“注册”。",
        "keywords": [
          "数据迁移",
          "游客会话"
        ]
      },
      {
        "title": "批准合并本地数据",
        "description": "在提示时，选择“合并本地历史记录”以将“稍后再看”和设备历史记录转移到您的账号。",
        "keywords": [
          "合并历史记录",
          "稍后再看"
        ]
      }
    ]
  },
  "art-account-12": {
    "title": "在印尼语和英语之间切换应用界面语言",
    "summary": "库罗视频支持即时实时语言切换，无需重启应用。",
    "steps": [
      {
        "title": "打开显示设置",
        "description": "从侧边栏或个人资料菜单打开设置，然后选择“显示与应用”。",
        "keywords": [
          "语言设置",
          "显示与应用"
        ]
      },
      {
        "title": "选择您的首选语言",
        "description": "在语言选择器中选择英语或印尼语。所有导航标签和菜单会立即更新。",
        "keywords": [
          "印尼语",
          "英语"
        ]
      }
    ]
  },
  "art-account-13": {
    "title": "如何请求永久删除账号与14天宽限期",
    "summary": "用户可永久删除账号和个人数据，14天宽限期可防止意外删除。",
    "notes": "在14天宽限期内，您可随时通过重新登录取消删除。",
    "steps": [
      {
        "title": "在设置中访问删除选项",
        "description": "前往“设置 > 账号与安全”，滚动到底部的危险区。",
        "keywords": [
          "删除账号",
          "危险区"
        ]
      },
      {
        "title": "确认删除日程",
        "description": "点击“请求删除账号”并完成验证。账号进入14天保留期，然后永久删除。",
        "keywords": [
          "14天宽限期",
          "永久删除"
        ]
      }
    ]
  },
  "art-account-14": {
    "title": "在截止日期前取消账号删除请求",
    "summary": "如果您在安排账号关闭后改变主意，可一键恢复账号。",
    "steps": [
      {
        "title": "重新登录已安排的账号",
        "description": "在计划删除日期前使用邮箱和密码登录。",
        "keywords": [
          "取消删除账号",
          "重新激活"
        ]
      },
      {
        "title": "点击取消删除",
        "description": "打开“设置 > 账号与安全”，点击“取消删除账号”以恢复完整服务。",
        "keywords": [
          "账号找回",
          "重新激活"
        ]
      }
    ]
  },
  "art-account-15": {
    "title": "下载个人数据和活动存档副本",
    "summary": "数据导出可让您以JSON或CSV格式备份观看历史、评论和视频元数据。",
    "steps": [
      {
        "title": "打开隐私与数据设置",
        "description": "前往“设置 > 隐私与数据”，选择“导出我的数据”。",
        "keywords": [
          "导出数据",
          "个人存档"
        ]
      },
      {
        "title": "选择类别并下载文件",
        "description": "勾选要包含的数据类别，点击“创建存档”。下载链接会发送到您的已验证邮箱。",
        "keywords": [
          "JSON",
          "CSV",
          "下载存档"
        ]
      }
    ]
  },
  "art-account-16": {
    "title": "关联和更改库罗视频上的主要邮箱地址",
    "summary": "更新主要邮箱可确保安全提醒和通知在旧收件箱停用时仍能送达。",
    "steps": [
      {
        "title": "前往账号与安全设置",
        "description": "打开设置，在“账号与安全”选项卡顶部选择“注册邮箱”。",
        "keywords": [
          "更改邮箱",
          "主要邮箱"
        ]
      },
      {
        "title": "验证新旧邮箱所有权",
        "description": "通过发送到旧邮箱的一次性密码确认，然后点击新收件箱中的激活链接。",
        "keywords": [
          "验证新邮箱",
          "一次性密码"
        ]
      }
    ]
  },
  "art-account-17": {
    "title": "管理个人资料在线状态和社区可用性",
    "summary": "您可以控制头像上的绿色在线指示点是否对创作者和朋友可见。",
    "steps": [
      {
        "title": "打开个人资料隐私设置",
        "description": "前往“个人资料 > 设置 > 隐私与数据”。",
        "keywords": [
          "在线状态",
          "个人资料隐私"
        ]
      },
      {
        "title": "打开或关闭在线指示器",
        "description": "根据您的隐私偏好打开或关闭“显示在线状态”。",
        "keywords": [
          "绿点",
          "隐私"
        ]
      }
    ]
  },
  "art-account-18": {
    "title": "在手机和平板之间同步个人资料和偏好设置",
    "summary": "当您在另一台设备上登录时，播放列表、播放进度和显示偏好会自动同步。",
    "steps": [
      {
        "title": "使用相同的谷歌或邮箱账号",
        "description": "验证两台设备都登录了相同的库罗视频账号ID。",
        "keywords": [
          "同步",
          "多设备"
        ]
      },
      {
        "title": "下拉刷新数据",
        "description": "在“个人资料”或“首页”下拉刷新，以立即加载最新观看进度。",
        "keywords": [
          "下拉刷新",
          "观看进度"
        ]
      }
    ]
  },
  "art-account-19": {
    "title": "在安全设置中定期更改账号密码",
    "summary": "定期更新密码有助于保护创作者账号免受第三方服务的凭据泄露。",
    "steps": [
      {
        "title": "打开更改密码表单",
        "description": "前往“设置 > 账号与安全”，找到“更改密码”面板。",
        "keywords": [
          "更改密码",
          "账号安全"
        ]
      },
      {
        "title": "输入当前和新密码",
        "description": "输入当前密码，输入至少8个字符的新密码并确认，然后点击保存。",
        "keywords": [
          "当前密码",
          "新密码"
        ]
      }
    ]
  },
  "art-account-20": {
    "title": "在频道页面配置公开个人资料卡片",
    "summary": "您的公开个人资料卡片显示订阅者数量、视频总数和访客可见的简短摘要。",
    "steps": [
      {
        "title": "预览您的公开频道",
        "description": "打开个人资料，点击“查看频道”以检查访客如何看待您的频道。",
        "keywords": [
          "查看频道",
          "个人资料卡片"
        ]
      },
      {
        "title": "调整布局和可见性",
        "description": "使用隐私开关决定您的订阅列表和喜欢的视频是否出现在公开选项卡上。",
        "keywords": [
          "公开选项卡",
          "可见性"
        ]
      }
    ]
  },
  "art-account-21": {
    "title": "添加备用手机号码以便紧急找回",
    "summary": "有效的手机号码可作为快速备用方式，以防您无法访问主要邮箱收件箱。",
    "steps": [
      {
        "title": "打开账号安全设置",
        "description": "前往“设置 > 账号与安全”，选择“找回手机”。",
        "keywords": [
          "手机号码",
          "紧急找回"
        ]
      },
      {
        "title": "验证6位短信验证码",
        "description": "输入带国家代码的手机号码（例如+62），提交6位短信验证码。",
        "keywords": [
          "短信验证码",
          "国家代码"
        ]
      }
    ]
  },
  "art-account-22": {
    "title": "处理临时账号封禁通知",
    "summary": "了解临时封禁原因，以及如果限制被误触发，如何提交官方申诉。",
    "steps": [
      {
        "title": "阅读通知原因",
        "description": "查看发送到注册邮箱的限制详情或登录横幅中显示的内容。",
        "keywords": [
          "账号已封禁",
          "政策违规"
        ]
      },
      {
        "title": "通过支持表单提交申诉",
        "description": "点击“提交申诉”，清楚说明背景，以便审核员审核您的账号状态。",
        "keywords": [
          "提交申诉",
          "审核员"
        ]
      }
    ]
  },
  "art-account-23": {
    "title": "设置时区偏好和首播日期格式",
    "summary": "时区设置可确保动漫首播倒计时和新剧集发布日程准确反映您的当地时间。",
    "steps": [
      {
        "title": "打开显示与应用设置",
        "description": "前往“设置 > 显示与应用”，找到时区。",
        "keywords": [
          "时区",
          "当地时间"
        ]
      },
      {
        "title": "启用自动设备检测",
        "description": "选择“跟随系统时区”或手动选择时区，如亚洲/雅加达 (GMT+7)。",
        "keywords": [
          "GMT+7",
          "首播日程"
        ]
      }
    ]
  },
  "art-account-24": {
    "title": "管理商业、虚拟主播机构和音乐厂牌品牌账号",
    "summary": "品牌账号允许多位管理员运营官方频道，无需共享主要所有者密码。",
    "steps": [
      {
        "title": "在工作台中转换为品牌频道",
        "description": "打开“创作者工作台 > 频道设置 > 团队权限”。",
        "keywords": [
          "品牌账号",
          "虚拟主播机构"
        ]
      },
      {
        "title": "邀请可信管理员或编辑",
        "description": "输入团队成员邮箱，分配其为管理员、编辑或分析查看者角色。",
        "keywords": [
          "团队角色",
          "频道编辑"
        ]
      }
    ]
  },
  "art-account-25": {
    "title": "排查安卓上谷歌一键登录失败",
    "summary": "如果谷歌登录提示未出现或未加载您的账号，请按照以下凭据管理器排查步骤操作。",
    "steps": [
      {
        "title": "确保谷歌服务已安装并处于活动状态",
        "description": "检查安卓设备上的谷歌服务更新，验证至少一个谷歌账号已登录。",
        "keywords": [
          "谷歌服务",
          "一键登录"
        ]
      },
      {
        "title": "使用备用邮箱登录",
        "description": "如果问题在非GMS设备上持续存在，请在登录屏幕上使用“使用邮箱与密码登录”。",
        "keywords": [
          "备用登录",
          "邮箱密码"
        ]
      }
    ]
  },
  "art-account-26": {
    "title": "在共享设备上安全退出",
    "summary": "在使用借来的手机或平板后，务必退出登录，以便您的观看历史和库罗币余额保持受保护。",
    "steps": [
      {
        "title": "打开右上角的账号菜单",
        "description": "点击标题中的个人资料头像，或打开底部导航栏中的“个人资料”选项卡。",
        "keywords": [
          "退出登录",
          "共享设备"
        ]
      },
      {
        "title": "选择退出登录并清除会话缓存",
        "description": "点击“退出登录”。应用会清除您的活动会话令牌，并安全返回游客模式。",
        "keywords": [
          "退出登录",
          "会话令牌"
        ]
      }
    ]
  },
  "art-watching-1": {
    "title": "观看60帧/秒超高清动漫和分辨率设置指南",
    "summary": "库罗视频专为以原生60帧/秒高帧率播放动漫和动作动画而打造，与标准播放器相比，格斗编排和视觉效果明显更流畅。",
    "prerequisites": "1080p 60帧/秒最低互联网连接速度为10 兆比特每秒，4K 超高清为25 兆比特每秒。",
    "notes": "如果您的网速波动，库罗视频会智能启用自适应码率流媒体以保持播放流畅。",
    "steps": [
      {
        "title": "打开视频播放器设置",
        "description": "在视频播放时，点击屏幕以显示播放器控件，然后点击右上角的齿轮（设置）图标。",
        "keywords": [
          "播放器控件",
          "齿轮图标",
          "设置"
        ]
      },
      {
        "title": "选择视频画质菜单",
        "description": "在弹出菜单中，选择“视频画质”。您将看到可用分辨率列表，标注为60帧/秒。",
        "keywords": [
          "视频画质",
          "60帧/秒分辨率",
          "1080p60"
        ]
      },
      {
        "title": "应用首选分辨率",
        "description": "选择1080p 60帧/秒或4K 60帧/秒。播放器会无缝切换，不中断音频播放。",
        "keywords": [
          "1080p 60帧/秒",
          "4K 60帧/秒",
          "无缝缓冲"
        ]
      }
    ]
  },
  "art-watching-2": {
    "title": "如何使用画中画 (画中画) 和迷你播放器",
    "summary": "画中画 (画中画) 可让您在使用其他应用或浏览库罗视频时，在浮动迷你窗口中观看动漫剧集。",
    "prerequisites": "您的安卓设备系统设置中已启用画中画 (画中画) 权限。",
    "notes": "要关闭画中画窗口，只需将其拖到屏幕底部的关闭X上。",
    "steps": [
      {
        "title": "在标准或全屏视图中播放视频",
        "description": "开始播放您选择的动漫视频，然后点击屏幕以显示播放器控制栏。",
        "keywords": [
          "控制栏",
          "动漫视频"
        ]
      },
      {
        "title": "点击画中画图标",
        "description": "点击底部播放器控件中的画中画（双屏）按钮，或在播放处于活动状态时按下安卓主页按钮/手势。",
        "keywords": [
          "画中画图标",
          "双屏",
          "主页按钮"
        ]
      },
      {
        "title": "移动和调整迷你窗口大小",
        "description": "将浮动窗口拖到屏幕任意角落，或使用双指捏合缩放手势调整大小。",
        "keywords": [
          "浮动窗口",
          "捏合缩放"
        ]
      }
    ]
  },
  "art-watching-3": {
    "title": "影院模式和屏幕自动旋转设置",
    "summary": "影院模式通过将播放器加宽到整个视口提供电影般的观看框，同时不隐藏评论或描述。",
    "notes": "您可使用快速播放器菜单中的旋转锁定开关锁定屏幕方向，以防止意外旋转。",
    "steps": [
      {
        "title": "打开视频显示控件",
        "description": "点击正在播放的视频屏幕，在控制栏右侧找到影院模式图标。",
        "keywords": [
          "影院模式",
          "视频控件"
        ]
      },
      {
        "title": "切换到电影全屏方向",
        "description": "点击全屏按钮，或在系统自动旋转已启用时将手机旋转为横屏方向。",
        "keywords": [
          "全屏",
          "自动旋转",
          "横屏"
        ]
      }
    ]
  },
  "art-watching-4": {
    "title": "配置字幕、时间同步和文字样式",
    "summary": "库罗视频支持官方和社区多语言字幕，排版清晰且可定制，专为智能手机屏幕量身打造。",
    "notes": "如果字幕比角色对话慢几毫秒，请使用高级菜单中的字幕同步滑块。",
    "steps": [
      {
        "title": "打开隐藏式字幕",
        "description": "点击播放器栏上的CC图标以立即启用字幕。",
        "keywords": [
          "CC图标",
          "隐藏式字幕",
          "字幕"
        ]
      },
      {
        "title": "选择可用语言",
        "description": "从字幕语言列表中选择您的首选语言，如印尼语或英语。",
        "keywords": [
          "印尼语",
          "英语",
          "官方字幕"
        ]
      },
      {
        "title": "调整文字大小和背景对比度",
        "description": "前往“播放器设置 > 字幕样式”以调整字体大小（小、中、大）和投影对比度。",
        "keywords": [
          "字幕样式",
          "字体大小",
          "投影"
        ]
      }
    ]
  },
  "art-watching-5": {
    "title": "选择双音轨（原声声优对比印尼语配音）",
    "summary": "库罗视频上选定的动漫作品包含多音轨音频，让您可以在原版日语配音和官方印尼语配音之间切换。",
    "notes": "双音频可用性取决于平台上每部动漫发行商的许可条款。",
    "steps": [
      {
        "title": "打开音轨菜单",
        "description": "点击播放器控件上的齿轮图标，选择“音轨”。",
        "keywords": [
          "齿轮图标",
          "音轨"
        ]
      },
      {
        "title": "选择角色配音语言",
        "description": "选择日语（原版）或印尼语（配音）。音频会立即切换，无需从头重新开始播放。",
        "keywords": [
          "日语音频",
          "配音",
          "原版声优"
        ]
      }
    ]
  },
  "art-watching-6": {
    "title": "节省移动数据和优化网络使用",
    "summary": "为了在旅行或计量网络上减少移动数据使用，库罗视频提供智能省流量模式。",
    "notes": "设备重新连接到无线网络后，视频画质会自动恢复到您的最高偏好。",
    "steps": [
      {
        "title": "打开应用设置",
        "description": "从导航侧边栏或您的个人资料图标打开设置。",
        "keywords": [
          "设置",
          "省流量"
        ]
      },
      {
        "title": "启用省流量模式",
        "description": "打开省流量开关。每当检测到移动网络时，这会自动将流媒体分辨率上限设为480p。",
        "keywords": [
          "省流量",
          "480p上限",
          "移动网络"
        ]
      }
    ]
  },
  "art-watching-7": {
    "title": "如何下载视频和离线观看",
    "summary": "您可以将动漫视频保存到本地应用存储，以便在航班上或没有移动信号的区域随时观看。",
    "prerequisites": "设备上至少500 MB的可用内部存储空间。",
    "notes": "下载的视频经过系统加密，安全存储在库罗视频内部应用目录中。",
    "steps": [
      {
        "title": "选择要下载的视频",
        "description": "打开您想要本地保存的动漫视频的观看页。",
        "keywords": [
          "本地存储",
          "下载视频"
        ]
      },
      {
        "title": "点击下载按钮",
        "description": "在视频标题下方的操作栏中，点击“下载（离线）”。选择您首选的下载画质（标准480p或高清720p）。",
        "keywords": [
          "下载",
          "离线保存",
          "下载画质"
        ]
      },
      {
        "title": "在离线库中访问已保存视频",
        "description": "保存后，可随时从“个人资料”选项卡中的“离线下载”播放视频，无需移动数据。",
        "keywords": [
          "离线下载",
          "零数据"
        ]
      }
    ]
  },
  "art-watching-8": {
    "title": "将视频播放速度从0.25x更改为2.0x",
    "summary": "调整播放速度，以慢动作分解作画动画帧，或快速通过剧集回顾。",
    "steps": [
      {
        "title": "打开播放速度菜单",
        "description": "点击播放器中的齿轮图标，选择“播放速度”。",
        "keywords": [
          "播放速度",
          "慢动作"
        ]
      },
      {
        "title": "选择所需速度倍数",
        "description": "选择0.25x、0.5x、1.0x（正常）、1.25x、1.5x或2.0x。音频音调会自动保留，声音保持自然。",
        "keywords": [
          "2.0x",
          "音调校正"
        ]
      }
    ]
  },
  "art-watching-9": {
    "title": "使用双击手势快进和倒退",
    "summary": "无需手动拖动进度条，即可立即跳过场景或重播关键对话行。",
    "steps": [
      {
        "title": "双击右侧或左侧",
        "description": "双击播放器右侧以快进10秒，或双击左侧以倒退10秒。",
        "keywords": [
          "双击",
          "快进10秒"
        ]
      },
      {
        "title": "自定义快进步长",
        "description": "您可以在播放器设置中自定义跳转间隔（5、10、15或30秒）。",
        "keywords": [
          "快进间隔",
          "播放器手势"
        ]
      }
    ]
  },
  "art-watching-10": {
    "title": "通过滑动手势调整屏幕亮度和音量",
    "summary": "在全屏模式下，两侧的垂直滑动可调整亮度和音频音量，无需打开系统面板。",
    "steps": [
      {
        "title": "向左滑动调整亮度",
        "description": "在全屏模式下，在屏幕左半部分向上或向下滑动以调整显示亮度。",
        "keywords": [
          "屏幕亮度",
          "滑动手势"
        ]
      },
      {
        "title": "向右滑动调整媒体音量",
        "description": "在屏幕右半部分向上或向下滑动以平滑提高或降低安卓媒体音量。",
        "keywords": [
          "媒体音量",
          "音频同步"
        ]
      }
    ]
  },
  "art-watching-11": {
    "title": "启用跳过片头和跳过片尾按钮",
    "summary": "在多剧集马拉松期间，自动跳过片头按钮可让您直接进入主要剧情。",
    "steps": [
      {
        "title": "在播放器设置中启用片头标记",
        "description": "前往“设置 > 播放”，启用“显示跳过片头与片尾按钮”。",
        "keywords": [
          "跳过片头",
          "片尾",
          "追剧"
        ]
      },
      {
        "title": "在片头主题开始时点击跳过",
        "description": "在片头序列开始时，浮动跳过片头按钮会出现8秒。",
        "keywords": [
          "跳过按钮",
          "片头序列"
        ]
      }
    ]
  },
  "art-watching-12": {
    "title": "导航视频章节和分段时间戳",
    "summary": "长篇视频如动漫评论或原声带合集包含章节标记，可让您直接跳转到特定分段。",
    "steps": [
      {
        "title": "查看进度条上的分段",
        "description": "注意播放器下方进度条上的分隔刻度，标记章节之间的边界。",
        "keywords": [
          "视频章节",
          "进度分段"
        ]
      },
      {
        "title": "打开完整章节列表",
        "description": "点击计时器旁边的章节标签，以查看带预览缩略图的完整章节列表。",
        "keywords": [
          "章节列表",
          "时间戳"
        ]
      }
    ]
  },
  "art-watching-13": {
    "title": "为音乐视频启用自动循环模式",
    "summary": "通过启用循环模式，持续重复收听您最喜欢的动漫片头、原声带或混音。",
    "steps": [
      {
        "title": "打开播放器附加选项",
        "description": "在播放音乐视频或任何剪辑时，点击齿轮图标。",
        "keywords": [
          "循环视频",
          "重复播放"
        ]
      },
      {
        "title": "打开循环开关",
        "description": "打开循环。视频结束后会立即从0:00无缝重新开始。",
        "keywords": [
          "动漫音乐",
          "重复"
        ]
      }
    ]
  },
  "art-watching-14": {
    "title": "配置下一集自动播放",
    "summary": "自动播放在结束时经过5秒倒计时后自动排队并播放下一集或相关视频。",
    "steps": [
      {
        "title": "在播放器上方找到自动播放开关",
        "description": "在顶部播放器覆盖层或“接下来播放”列表上方，找到自动播放开关。",
        "keywords": [
          "自动播放",
          "下一集"
        ]
      },
      {
        "title": "按需打开或关闭",
        "description": "打开以连续播放，或关闭以在单个视频后停止播放。",
        "keywords": [
          "自动播放开关",
          "自动停止"
        ]
      }
    ]
  },
  "art-watching-15": {
    "title": "使用屏幕锁定防止意外触摸",
    "summary": "触摸锁定在您舒适地握持手机时禁用所有播放器按钮和手势。",
    "steps": [
      {
        "title": "在全屏中点击锁定图标",
        "description": "进入全屏模式，点击底部控制栏上的挂锁（屏幕锁定）图标。",
        "keywords": [
          "屏幕锁定",
          "触摸锁定"
        ]
      },
      {
        "title": "点击并按住以解锁",
        "description": "要恢复播放器控件，点击屏幕一次，按住解锁按钮1秒。",
        "keywords": [
          "解锁",
          "意外触摸防护"
        ]
      }
    ]
  },
  "art-watching-16": {
    "title": "在屏幕关闭时在后台播放视频音频",
    "summary": "即使切换应用或锁定屏幕，也能在后台继续收听宅文化播客、动漫歌曲和动漫讨论。",
    "steps": [
      {
        "title": "启用后台播放",
        "description": "前往“设置 > 播放”，启用“在后台播放音频”。",
        "keywords": [
          "后台播放",
          "屏幕关闭"
        ]
      },
      {
        "title": "通过安卓媒体通知控制",
        "description": "当应用最小化时，直接从安卓媒体通知栏暂停或跳过曲目。",
        "keywords": [
          "媒体通知",
          "动漫歌曲音频"
        ]
      }
    ]
  },
  "art-watching-17": {
    "title": "在不中断播放的情况下管理“接下来播放”队列",
    "summary": "在当前视频保持流畅播放的同时，为观看会话构建连续视频队列。",
    "steps": [
      {
        "title": "点击推荐视频上的三点菜单",
        "description": "在浏览播放器下方的推荐视频时，点击任意视频卡片上的三点菜单。",
        "keywords": [
          "播放队列",
          "接下来播放"
        ]
      },
      {
        "title": "选择添加到队列",
        "description": "选择“添加到队列”以追加到末尾，或选择“接下来播放”以立即排到下一位。",
        "keywords": [
          "接下来播放",
          "管理队列"
        ]
      }
    ]
  },
  "art-watching-18": {
    "title": "将视频扩展以填满整个手机屏幕（缩放填充）",
    "summary": "在高大智能手机显示屏（20:9或21:9）上，通过向外捏合手势消除黑色竖条。",
    "steps": [
      {
        "title": "进入完整横屏模式",
        "description": "先进入全屏模式，以便完整显示画布处于活动状态。",
        "keywords": [
          "缩放填充",
          "20:9宽高比"
        ]
      },
      {
        "title": "执行双指捏合放大",
        "description": "将两指在视频上张开以扩展到边框边缘，向内捏合以恢复原生16:9。",
        "keywords": [
          "捏合缩放",
          "原始比例"
        ]
      }
    ]
  },
  "art-watching-19": {
    "title": "观看HDR视频和高动态范围设置",
    "summary": "在现代有机发光二极管屏幕上，带HDR标签的视频在动漫战斗效果期间呈现更丰富的色彩和明亮对比度。",
    "prerequisites": "设备配备支持HDR10或有机发光二极管屏幕的显示面板。",
    "steps": [
      {
        "title": "在画质菜单中检查HDR徽章",
        "description": "点击齿轮图标 > 视频画质，选择显示HDR徽章的分辨率（例如1080p60 HDR）。",
        "keywords": [
          "HDR10",
          "有机发光二极管屏幕显示屏"
        ]
      },
      {
        "title": "允许自动峰值亮度",
        "description": "播放器会自动提升临时峰值亮度，以便暗场景细节保持清晰。",
        "keywords": [
          "峰值亮度",
          "对比度"
        ]
      }
    ]
  },
  "art-watching-20": {
    "title": "通过Chromecast与投屏将库罗视频视频投射到电视",
    "summary": "使用同一无线网络网络上的无线投屏，与家人一起在智能电视上享受动漫。",
    "prerequisites": "手机和智能电视都连接到同一无线网络网络。",
    "steps": [
      {
        "title": "点击播放器角落的投屏图标",
        "description": "点击视频播放器，按顶部的屏幕加无线网络（投屏）图标。",
        "keywords": [
          "Chromecast",
          "智能电视"
        ]
      },
      {
        "title": "选择目标设备",
        "description": "从列表中选择您的智能电视或Chromecast。您的手机随后充当播放遥控器。",
        "keywords": [
          "遥控器",
          "无线投屏"
        ]
      }
    ]
  },
  "art-watching-21": {
    "title": "显示技术播放器诊断（极客统计）",
    "summary": "监控实时遥测，如活动分辨率、丢帧、视频编解码器和网络缓冲健康状况。",
    "steps": [
      {
        "title": "在设置中启用诊断",
        "description": "前往“设置 > 播放 > 极客统计”，打开开关。",
        "keywords": [
          "极客统计",
          "丢帧"
        ]
      },
      {
        "title": "在播放期间打开统计覆盖层",
        "description": "点击播放器上的三点菜单，选择“显示极客统计”以监控码率和网络健康状况。",
        "keywords": [
          "AV1编解码器",
          "网络码率"
        ]
      }
    ]
  },
  "art-watching-22": {
    "title": "在播放器周围启用电影氛围模式",
    "summary": "氛围模式在视频帧下方投射微妙光晕，动态匹配动漫场景的色彩调色板。",
    "steps": [
      {
        "title": "打开播放器显示设置",
        "description": "在标准竖屏视图中观看时，点击播放器控件上的齿轮图标。",
        "keywords": [
          "氛围模式",
          "色彩调色板"
        ]
      },
      {
        "title": "打开氛围模式",
        "description": "启用氛围模式，以柔和视频帧与深色有机发光二极管屏幕背景之间的过渡。",
        "keywords": [
          "深色背景",
          "电影光晕"
        ]
      }
    ]
  },
  "art-watching-23": {
    "title": "在拖动时间轴时使用缩略图预览",
    "summary": "在拖动时间轴时，在手指正上方看到实时帧缩略图，以定位您想要的精确场景。",
    "steps": [
      {
        "title": "触摸并按住进度条滑块",
        "description": "将手指放在播放进度条圆点上，轻轻向左或向右滑动。",
        "keywords": [
          "时间轴拖动",
          "场景预览"
        ]
      },
      {
        "title": "向上滑动以精细精确快进",
        "description": "在拖动时将手指略微向上拖动，以缩放到单秒快进精度。",
        "keywords": [
          "精细精度",
          "故事板"
        ]
      }
    ]
  },
  "art-watching-24": {
    "title": "为音乐会与音乐视频播放高分辨率音频",
    "summary": "标记为音乐/音乐视频的视频提供高码率音频流，以保留乐器清晰度和人声细微差别。",
    "steps": [
      {
        "title": "选择高清视频画质或更高",
        "description": "确保省流量模式或低240p分辨率未处于活动状态。",
        "keywords": [
          "高分辨率音频",
          "动漫音乐视频"
        ]
      },
      {
        "title": "在设置中启用高品质音频优先",
        "description": "在“设置 > 播放”下，启用高品质音频优先，以实现全码率Opus/AAC流媒体。",
        "keywords": [
          "Opus编解码器",
          "AAC码率"
        ]
      }
    ]
  },
  "art-watching-25": {
    "title": "启用稳定音量以防止突然音量跳变",
    "summary": "在安静对话场景和爆炸动作序列之间平衡音量，以便舒适地用耳机收听。",
    "steps": [
      {
        "title": "打开视频播放器设置",
        "description": "点击正在播放的视频上的齿轮图标，找到附加设置。",
        "keywords": [
          "稳定音量",
          "音频归一化"
        ]
      },
      {
        "title": "打开稳定音量",
        "description": "打开稳定音量，以便实时自动平衡动态范围差异。",
        "keywords": [
          "动态范围",
          "耳机"
        ]
      }
    ]
  },
  "art-watching-26": {
    "title": "为深夜观看设置睡眠定时器",
    "summary": "安排自动暂停播放，以便在您睡着时视频不会整夜继续播放。",
    "steps": [
      {
        "title": "打开睡眠定时器菜单",
        "description": "点击播放器中的齿轮图标，选择睡眠定时器。",
        "keywords": [
          "睡眠定时器",
          "自动暂停"
        ]
      },
      {
        "title": "选择倒计时时长",
        "description": "选择15分钟、30分钟、60分钟或视频结束。定时器到期时播放会自动暂停。",
        "keywords": [
          "倒计时",
          "视频结束"
        ]
      }
    ]
  },
  "art-watching-27": {
    "title": "配置自动主页信息流视频预览（内联预览）",
    "summary": "当您滚动主页信息流时，卡片可以静音播放移动预览并带字幕，以便在打开前试看内容。",
    "steps": [
      {
        "title": "打开主页信息流播放设置",
        "description": "前往“设置 > 外观与应用 > 信息流中的播放”。",
        "keywords": [
          "内联预览",
          "主页信息流"
        ]
      },
      {
        "title": "选择预览激活模式",
        "description": "选择始终开启、仅无线网络以节省移动数据，或关闭。",
        "keywords": [
          "仅无线网络",
          "节省数据"
        ]
      }
    ]
  },
  "art-watching-28": {
    "title": "实时加入预定首播",
    "summary": "首播让粉丝在完全相同的秒数一起观看全新剧集或音乐视频，与创作者同在。",
    "steps": [
      {
        "title": "在首播卡片上点击“提醒我”",
        "description": "在倒计时首播卡片上，点击“提醒我”以在广播开始前5分钟收到提醒。",
        "keywords": [
          "首播",
          "提醒我"
        ]
      },
      {
        "title": "加入等候室和直播聊天",
        "description": "在倒计时结束前打开观看页，与其他粉丝和创作者实时聊天。",
        "keywords": [
          "等候室",
          "直播聊天"
        ]
      }
    ]
  },
  "art-watching-29": {
    "title": "在您的语言缺失时启用人工智能自动翻译字幕",
    "summary": "使用智能人工智能字幕翻译，将日语或英语字幕实时转换为您的首选语言。",
    "steps": [
      {
        "title": "先打开字幕",
        "description": "点击CC图标，打开“播放器设置 > 字幕”。",
        "keywords": [
          "自动翻译",
          "人工智能字幕"
        ]
      },
      {
        "title": "选择自动翻译到您的语言",
        "description": "点击自动翻译，从列表中选择您所需的目标语言。",
        "keywords": [
          "目标语言",
          "人工智能翻译"
        ]
      }
    ]
  },
  "art-watching-30": {
    "title": "为无线网络和移动数据设置单独的默认视频画质",
    "summary": "配置自动画质配置文件，以便播放器在无线网络上默认为1080p60，在移动网络上默认为省流量分辨率。",
    "steps": [
      {
        "title": "打开视频画质偏好设置",
        "description": "前往“设置 > 播放 > 画质偏好”。",
        "keywords": [
          "画质偏好",
          "无线网络与移动网络"
        ]
      },
      {
        "title": "为每种网络类型分配配置文件",
        "description": "为无线网络选择更高画质，为移动网络选择省流量。",
        "keywords": [
          "网络配置文件",
          "自动"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "如何在库罗短视频中浏览60帧/秒竖屏信息流",
    "summary": "库罗短视频提供流畅的60帧/秒竖屏剪辑，您可以上下滑动浏览。",
    "steps": [
      {
        "title": "在导航中打开短视频选项卡",
        "description": "在手机上点击底部导航栏中的库罗短视频图标，或在平板上点击左侧边栏。",
        "keywords": [
          "短视频选项卡",
          "竖屏导航"
        ]
      },
      {
        "title": "在剪辑之间上下滑动",
        "description": "向上滑动以进入下一个剪辑，或向下滑动以返回上一个剪辑。",
        "keywords": [
          "竖屏滑动",
          "60帧/秒剪辑"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "从另一条库罗短视频复用热门音频和音乐",
    "summary": "直接将热门动漫歌曲曲目或声音剪辑从现有短视频采样到您自己的竖屏创作中。",
    "steps": [
      {
        "title": "点击右下角旋转的音频光盘",
        "description": "在观看短视频时，点击右下角旋转的音乐光盘图标。",
        "keywords": [
          "音频光盘",
          "热门声音"
        ]
      },
      {
        "title": "选择使用此声音",
        "description": "在声音详情页，点击“使用此声音”以打开预加载该曲目的短视频相机。",
        "keywords": [
          "使用此声音",
          "短视频相机"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "在库罗短视频编辑器中添加定时文字叠加",
    "summary": "添加对话字幕或点睛叠加，在短视频中的精确时刻出现和消失。",
    "steps": [
      {
        "title": "打开短视频编辑屏幕",
        "description": "选择或录制竖屏剪辑后，点击文字 (Aa) 工具。",
        "keywords": [
          "定时文字",
          "短视频编辑器"
        ]
      },
      {
        "title": "调整文字显示时长",
        "description": "输入文字，点击文字气泡，选择“时间”以沿时间轴拖动开始和结束点。",
        "keywords": [
          "时间轴",
          "文字时间"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "在库罗短视频内链接长篇相关视频",
    "summary": "使用可点击的相关视频链接，将短视频观众直接带到您的完整剧集或长篇动漫音乐视频。",
    "steps": [
      {
        "title": "打开短视频上传详情",
        "description": "在发布短视频前的上传详情屏幕上，点击“相关视频”。",
        "keywords": [
          "相关视频",
          "短视频链接"
        ]
      },
      {
        "title": "从您的频道选择完整视频",
        "description": "选择相关的长篇视频。可点击链接芯片会出现在短视频标题正上方。",
        "keywords": [
          "短视频链接",
          "视频推广"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "在短视频录制器中应用色彩滤镜和动漫效果",
    "summary": "通过赛博朋克霓虹、樱花粉彩或电影动漫对比等色彩分级预设增强您的素材。",
    "steps": [
      {
        "title": "在短视频相机中打开滤镜面板",
        "description": "点击短视频相机界面右侧工具栏上的滤镜图标。",
        "keywords": [
          "动漫滤镜",
          "霓虹赛博朋克"
        ]
      },
      {
        "title": "预览并选择您的预设",
        "description": "实时滑动浏览预设，在录制前点击您喜欢的外观。",
        "keywords": [
          "樱花粉彩",
          "色彩分级"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "使用绿幕与自定义动漫背景",
    "summary": "在拍摄动漫反应时，将您的实际背景替换为您相册中的照片或剪辑。",
    "steps": [
      {
        "title": "在短视频相机中选择绿幕",
        "description": "点击短视频相机侧边工具栏上的绿幕图标。",
        "keywords": [
          "绿幕",
          "背景"
        ]
      },
      {
        "title": "选择背景媒体并调整位置",
        "description": "从设备中选择背景，然后捏合拖动以调整大小或重新定位自己。",
        "keywords": [
          "动漫反应",
          "背景"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "在短视频中平衡原声与背景音乐音量",
    "summary": "确保您的评论声音在充满活力的动漫歌曲背景曲目上保持清晰易懂。",
    "steps": [
      {
        "title": "在短视频编辑器中打开音量混音器",
        "description": "在编辑剪辑时，点击音频混音器滑块图标。",
        "keywords": [
          "音频混音器",
          "旁白音量"
        ]
      },
      {
        "title": "平衡原声与音乐曲目滑块",
        "description": "将原声设为85–100%，将音乐曲目音量降低到约20–35%。",
        "keywords": [
          "音乐曲目",
          "原声"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "将长篇库罗视频混音为短视频剪辑",
    "summary": "将标志性长篇时刻转换为库罗短视频剪辑，并自动归属回原创作者。",
    "steps": [
      {
        "title": "点击源视频下方的混音",
        "description": "在观看启用混音的视频时，点击“混音”，选择“剪切为短视频”。",
        "keywords": [
          "混音短视频",
          "自动归属"
        ]
      },
      {
        "title": "选择最多60秒的分段",
        "description": "拖动选择框以捕获最多60秒，然后继续到编辑器。",
        "keywords": [
          "修剪剪辑",
          "60秒"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "为您的库罗短视频选择自定义封面帧",
    "summary": "从竖屏视频中选择最清晰的帧，以在频道网格和搜索中代表它。",
    "steps": [
      {
        "title": "点击封面预览上的铅笔图标",
        "description": "在短视频上传详情屏幕上，点击封面缩略图预览上的铅笔图标。",
        "keywords": [
          "封面帧",
          "短视频缩略图"
        ]
      },
      {
        "title": "拖动到理想帧并确认",
        "description": "滑动进度条到最清晰的帧，点击完成。",
        "keywords": [
          "帧选择器",
          "频道个人资料"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "在短视频播放器中暂停、拖动和查看评论",
    "summary": "学习竖屏短视频播放器中的快速控件，包括阅读回复和拖动到时刻。",
    "steps": [
      {
        "title": "点击一次以暂停和继续",
        "description": "点击屏幕中央以暂停播放并显示底部时间轴进度条。",
        "keywords": [
          "暂停短视频",
          "快进条"
        ]
      },
      {
        "title": "点击右侧操作列上的评论",
        "description": "点击右侧的评论气泡以打开评论表，同时播放继续。",
        "keywords": [
          "短视频评论",
          "评论表"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "为即将推出的短视频项目保存喜欢的声音",
    "summary": "将热门音乐或对话剪辑收藏到个人收藏中，以便拍摄时随时可用。",
    "steps": [
      {
        "title": "打开短视频音频详情页",
        "description": "点击短视频播放器底部的歌曲标题或声音名称。",
        "keywords": [
          "保存声音",
          "音乐收藏"
        ]
      },
      {
        "title": "点击添加到收藏",
        "description": "点击书签图标以将曲目存储在声音选择器的已保存选项卡下。",
        "keywords": [
          "收藏音频",
          "已保存选项卡"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "使用免提倒计时录制定时器",
    "summary": "3秒或10秒倒计时定时器可让Cosplayer和舞蹈翻跳创作者免提就位。",
    "steps": [
      {
        "title": "点击短视频相机中的秒表图标",
        "description": "在右侧相机工具栏上，录制前点击定时器。",
        "keywords": [
          "相机定时器",
          "Cosplay翻跳"
        ]
      },
      {
        "title": "选择倒计时延迟和停止点",
        "description": "选择3秒或10秒延迟，拖动标记以设置录制自动停止的位置。",
        "keywords": [
          "倒计时",
          "自动停止"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "录制多段短视频并撤销最后一个剪辑",
    "summary": "将多个拍摄拍摄到一个短视频中，并撤销上一次拍摄而不丢失早期剪辑。",
    "steps": [
      {
        "title": "点击或按住录制每个分段",
        "description": "录制第一个分段，暂停，更改相机角度，录制下一个分段。",
        "keywords": [
          "多段",
          "剪辑过渡"
        ]
      },
      {
        "title": "如果拍摄出错请使用撤销",
        "description": "点击录制按钮旁边的弯曲撤销箭头，仅丢弃最新分段。",
        "keywords": [
          "撤销剪辑",
          "上一个剪辑"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "使用对齐工具实现无缝Cosplay过渡",
    "summary": "对齐叠加显示上一剪辑最后一帧的淡淡重影，以便服装更换无缝对齐。",
    "steps": [
      {
        "title": "先录制开场拍摄",
        "description": "在位置上拍摄初始拍摄，然后暂停录制。",
        "keywords": [
          "对齐工具",
          "Cosplay过渡"
        ]
      },
      {
        "title": "打开对齐重影叠加",
        "description": "点击相机工具栏上的对齐图标，将姿势与上一帧匹配。",
        "keywords": [
          "重影叠加",
          "姿势"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "在编辑短视频剪辑后添加画外音",
    "summary": "在视觉时间轴组装完成后，在作画剪切上录制评论或旁白。",
    "steps": [
      {
        "title": "打开拍摄后编辑屏幕",
        "description": "在相机屏幕上确认拍摄，点击底部的麦克风（画外音）图标。",
        "keywords": [
          "画外音",
          "旁白"
        ]
      },
      {
        "title": "沿时间轴录制画外音",
        "description": "将播放头移到您想说话的位置，按住麦克风按钮录制。",
        "keywords": [
          "时间轴",
          "录音"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "阅读库罗短视频的表现与留存分析",
    "summary": "在工作台中跟踪“已观看 vs. 滑走”指标，以衡量前3秒吸引观众的效果。",
    "steps": [
      {
        "title": "在创作者工作台中打开短视频内容选项卡",
        "description": "前往“创作者工作台 > 内容 > 短视频”，选择一个剪辑。",
        "keywords": [
          "短视频分析",
          "已观看 vs 滑走"
        ]
      },
      {
        "title": "评估留存和循环率",
        "description": "检查完成短视频的观众百分比和平均循环重播次数。",
        "keywords": [
          "观众留存",
          "循环率"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "当短视频推荐不符合您的兴趣时提供反馈",
    "summary": "帮助库罗短视频信息流过滤掉离题剪辑，以便推荐聚焦于您最喜欢的动漫类型。",
    "steps": [
      {
        "title": "打开短视频上的三点菜单",
        "description": "在观看短视频时，点击三点菜单图标。",
        "keywords": [
          "不感兴趣",
          "短视频个性化"
        ]
      },
      {
        "title": "选择不感兴趣或不推荐频道",
        "description": "播放器会跳过剪辑，并立即调整您的短视频品味档案。",
        "keywords": [
          "不推荐",
          "信息流算法"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "为库罗短视频播放打开自动字幕",
    "summary": "即使在公共场合静音观看，也可跟随带自动字幕的口语短视频。",
    "steps": [
      {
        "title": "点击短视频屏幕上的三点菜单",
        "description": "在短视频播放器内，点击三点菜单，选择字幕。",
        "keywords": [
          "短视频字幕",
          "静音模式"
        ]
      },
      {
        "title": "选择可用字幕语言",
        "description": "选择英语或印尼语以在标题区域上方显示同步字幕。",
        "keywords": [
          "转录",
          "无障碍"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "在库罗短视频内添加互动投票贴纸",
    "summary": "通过互动短视频投票贴纸，直接让观众投票选出喜欢的角色或下一集想法。",
    "steps": [
      {
        "title": "在编辑器中选择投票或问答贴纸",
        "description": "在录制后，点击短视频编辑屏幕上的贴纸图标。",
        "keywords": [
          "投票贴纸",
          "观众互动"
        ]
      },
      {
        "title": "填写您的问题和答案选项",
        "description": "输入简短提示和2到4个选项，将其置于安全屏幕区域内。",
        "keywords": [
          "快速投票",
          "安全区域"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "将库罗短视频剪辑分享到消息应用或社交媒体",
    "summary": "分享直接链接或导出带频道水印的竖屏剪辑以进行跨平台推广。",
    "steps": [
      {
        "title": "点击短视频屏幕上的分享箭头",
        "description": "点击右侧操作列上的分享箭头。",
        "keywords": [
          "分享短视频",
          "复制链接"
        ]
      },
      {
        "title": "选择目标应用或复制短视频链接",
        "description": "选择任何已安装的社交应用，或点击复制链接。",
        "keywords": [
          "短视频链接",
          "跨平台推广"
        ]
      }
    ]
  },
  "art-shorts-21": {
    "title": "将剪辑剪切自动同步到音乐节拍",
    "summary": "自动节拍同步会根据所选曲目的节奏自动修剪一系列照片或动漫剪切。",
    "steps": [
      {
        "title": "为短视频选择多个相册剪辑",
        "description": "点击短视频相机中的相册，选择3到10个剪辑或照片。",
        "keywords": [
          "自动节拍同步",
          "动画音乐视频短视频"
        ]
      },
      {
        "title": "启用自动节拍同步",
        "description": "先选择音乐曲目，然后打开“同步到节拍”，使剪切干净地对齐节奏。",
        "keywords": [
          "歌曲节拍",
          "自动过渡"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "修复上传后模糊的库罗短视频画质",
    "summary": "避免过度重压缩，等待服务器端高清/60帧/秒编码干净完成。",
    "steps": [
      {
        "title": "以1080x1920导出并保证足够码率",
        "description": "在上传到短视频之前，以60帧/秒、12–18 兆比特每秒导出，使用MP4 H.264。",
        "keywords": [
          "模糊视频",
          "18 兆比特每秒码率"
        ]
      },
      {
        "title": "在发布前等待高清处理",
        "description": "保持上传为不公开5–10分钟，直到高清60帧/秒转码完成，然后再切换为公开。",
        "keywords": [
          "高清处理",
          "公开可见性"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "库罗视频工作台支持的视频文件格式与规格标准",
    "summary": "库罗视频工作台支持多种具有高压缩效率的现代视频文件格式，为社区提供最佳视觉画质。",
    "notes": "通过库罗创作者工作台上传的每个视频最大文件大小为10 GB。",
    "steps": [
      {
        "title": "确保兼容的容器格式",
        "description": "系统支持MP4、WebM和MKV文件容器。强烈建议使用H.264、H.265 (HEVC) 或AV1视频编解码器以获得最大流媒体效率。",
        "keywords": [
          "MP4",
          "WebM",
          "MKV",
          "AV1编解码器",
          "H.264"
        ]
      },
      {
        "title": "检查宽高比和分辨率",
        "description": "标准视频使用16:9（横屏）宽高比，最低分辨率1280x720 (720p)，最高3840x2160 (4K)。",
        "keywords": [
          "16:9比例",
          "1080p分辨率",
          "4K分辨率"
        ]
      },
      {
        "title": "调整帧率和音频设置",
        "description": "库罗视频支持最高60 帧/秒的恒定帧率。音频音轨请使用AAC立体声或Opus编解码器，最低码率192 千比特每秒。",
        "keywords": [
          "恒定60 帧/秒",
          "AAC立体声",
          "Opus 192 千比特每秒"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "制作和上传竖屏库罗短视频指南",
    "summary": "库罗短视频是创作者分享动漫作画剪辑、迷因合集或音乐片段的强大方式，竖屏格式最长60秒。",
    "notes": "库罗短视频自动支持无缝循环播放和无间隙音乐同步。",
    "steps": [
      {
        "title": "准备竖屏视频",
        "description": "确保视频具有9:16竖屏宽高比（1080x1920分辨率），时长不超过60秒。",
        "keywords": [
          "9:16竖屏格式",
          "1080x1920",
          "60秒限制"
        ]
      },
      {
        "title": "通过创建短视频菜单上传",
        "description": "点击主导航栏上的添加 (+) 按钮，然后选择“创建库罗短视频”。",
        "keywords": [
          "添加 (+) 按钮",
          "库罗短视频"
        ]
      },
      {
        "title": "包含相关标签",
        "description": "在描述中包含#库罗短视频标签和动漫类别，以便您的视频在观众短视频信息流中被推荐。",
        "keywords": [
          "#库罗短视频",
          "短视频信息流",
          "动漫类别"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "创建和设置吸睛动漫缩略图指南",
    "summary": "缩略图是潜在观众在主页信息流中看到的第一个元素。高质量缩略图已被证明可提高视频点击率 (CTR)。",
    "notes": "避免低分辨率图片或过小文字，以便缩略图在智能手机屏幕上保持清晰易读。",
    "steps": [
      {
        "title": "准备高质量图片文件",
        "description": "创建1280x720像素图片（16:9宽高比），小于5 MB，PNG或WebP格式。",
        "keywords": [
          "1280x720",
          "16:9比例",
          "PNG格式"
        ]
      },
      {
        "title": "在工作台表单中上传图片",
        "description": "在视频上传详情步骤中，点击“上传自定义缩略图”区域，从设备存储中选择图片。",
        "keywords": [
          "自定义缩略图",
          "工作台表单"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "动漫视频标题、类别标签和描述的优化策略",
    "summary": "在标题和标签中使用准确的动漫关键词，有助于库罗视频算法将您的作品推荐给合适的受众。",
    "notes": "使用描述列出创作者社交链接、背景音乐来源和章节时间戳。",
    "steps": [
      {
        "title": "撰写信息丰富的标题",
        "description": "包含动漫标题、剧集编号或视频主题，以及视觉画质标签如[60帧/秒]或[动漫音乐视频]。",
        "keywords": [
          "信息丰富的标题",
          "[60帧/秒]",
          "[动漫音乐视频]"
        ]
      },
      {
        "title": "选择相关类别",
        "description": "从类别下拉菜单中选择适当的主类别（音乐、动漫音乐视频、游戏、教程或探索）。",
        "keywords": [
          "主类别",
          "动漫音乐视频",
          "音乐"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "动漫版权规则、背景音乐许可和ContentID系统",
    "summary": "库罗视频为全球动漫工作室许可方和音乐作曲家维护知识产权保护。",
    "notes": "ContentID版权声明不会限制视频播放，除非权利持有人提交特定的下架请求。",
    "steps": [
      {
        "title": "了解合理使用政策",
        "description": "动画音乐视频（动漫音乐视频）、评论和视觉分析是允许的，只要包含创意转换，且不未经许可重新上传完整动漫剧集。",
        "keywords": [
          "合理使用",
          "创意转换",
          "版权"
        ]
      },
      {
        "title": "自动ContentID扫描",
        "description": "上传视频时，库罗视频的ContentID扫描器会将音频与许可数据库匹配。如果检测到官方许可音乐，会与权利持有人分享自动版权声明。",
        "keywords": [
          "ContentID",
          "版权声明",
          "音乐许可"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "自动安排视频发布日期和时间",
    "summary": "在周末上传多个视频，设置自动发布日程，以便频道每天保持一致。",
    "steps": [
      {
        "title": "上传时打开可见性步骤",
        "description": "在工作台上传视频表单中，继续到最后的可见性阶段。",
        "keywords": [
          "发布日程",
          "可见性"
        ]
      },
      {
        "title": "设置日期、时间和时区",
        "description": "选择“安排”选项，设置日期和受众的最佳发布时间，然后点击“保存日程”。",
        "keywords": [
          "自动发布",
          "工作台日历"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "为音乐视频发布或特别剧集设置首播",
    "summary": "首播将新视频发布与直播聊天和电影倒计时配对，将发布变成与社区共享的剧院活动。",
    "steps": [
      {
        "title": "安排视频并勾选设为首播",
        "description": "在上传可见性菜单中，选择“安排”并勾选“设为首播”框。",
        "keywords": [
          "设置首播",
          "倒计时"
        ]
      },
      {
        "title": "选择倒计时主题并分享链接",
        "description": "选择2分钟视觉倒计时主题，在活动开始前分享观看页链接。",
        "keywords": [
          "倒计时主题",
          "观看页"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "上传SRT、VTT或ASS格式的多语言字幕文件",
    "summary": "通过附加翻译成不同语言的多个字幕文件支持国际观众。",
    "steps": [
      {
        "title": "在工作台视频详情中打开字幕菜单",
        "description": "前往“创作者工作台 > 内容”，选择所需视频，点击字幕选项卡。",
        "keywords": [
          "上传SRT",
          "ASS字幕",
          "VTT"
        ]
      },
      {
        "title": "添加语言并上传文本文件",
        "description": "点击“添加语言”，选择目标语言，上传时间同步的.srt或.vtt文件。",
        "keywords": [
          "多语言",
          "时间同步"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "在描述中添加视频章节（时间戳）以便轻松导航",
    "summary": "在视频描述中添加连续时间戳，会自动将播放器进度条拆分为干净的章节分段。",
    "steps": [
      {
        "title": "在00:00开始时间戳列表",
        "description": "在工作台视频描述框中，第一行以00:00开头，后跟开场章节标题。",
        "keywords": [
          "00:00",
          "视频章节"
        ]
      },
      {
        "title": "包含至少三个连续时间戳",
        "description": "确保每个章节至少10秒长，并按升序时间顺序列出（例如00:00、01:25、04:10）。",
        "keywords": [
          "章节顺序",
          "视频描述"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "配置片尾画面以推荐下一个视频",
    "summary": "利用视频最后5到20秒显示订阅按钮，以及指向其他播放列表或视频的链接。",
    "steps": [
      {
        "title": "在工作台中打开片尾画面编辑器",
        "description": "在创作者工作台中选择至少25秒长的视频，然后打开“编辑器 > 片尾画面”。",
        "keywords": [
          "片尾画面",
          "片尾卡片"
        ]
      },
      {
        "title": "添加视频、播放列表或订阅元素",
        "description": "选择可用的模板布局，调整卡片位置，点击保存。",
        "keywords": [
          "订阅元素",
          "卡片模板"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "为新访客设置频道预告片",
    "summary": "在频道页面顶部自动展示介绍视频或您的最佳作品。",
    "steps": [
      {
        "title": "在工作台中打开频道自定义",
        "description": "前往“创作者工作台 > 自定义 > 布局”。",
        "keywords": [
          "频道预告片",
          "频道布局"
        ]
      },
      {
        "title": "为订阅者选择预告片和精选视频",
        "description": "为未订阅访客分配一个视频，为回访订阅者分配一个最近精选视频。",
        "keywords": [
          "新访客",
          "回访订阅者"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "管理待处理或不完整的视频上传草稿",
    "summary": "仍在上传或缺少必需元数据的视频会自动保存为草稿，直到您准备发布。",
    "steps": [
      {
        "title": "在内容中访问草稿筛选",
        "description": "打开“创作者工作台 > 内容”，将可见性状态筛选为草稿。",
        "keywords": [
          "上传草稿",
          "内容状态"
        ]
      },
      {
        "title": "继续编辑或删除草稿",
        "description": "点击草稿标题以完成填写描述、缩略图和发布日程。",
        "keywords": [
          "完成元数据",
          "删除草稿"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "发布后更新标题、描述和缩略图",
    "summary": "每当已发布视频的点击率有增长空间时，优化元数据或测试更新的缩略图。",
    "steps": [
      {
        "title": "从工作台内容列表中选择视频",
        "description": "打开“创作者工作台 > 内容”，点击目标视频上的编辑（铅笔）图标。",
        "keywords": [
          "编辑视频",
          "CTR优化"
        ]
      },
      {
        "title": "更新元数据并点击保存",
        "description": "更换缩略图或优化标题，然后点击右上角的保存。更改生效而不重置观看次数。",
        "keywords": [
          "更改缩略图",
          "保存更改"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "通过工作台编辑器修剪开始、中间或结尾视频分段",
    "summary": "无需删除并重新上传视频，即可删除过长的等待画面或直播后错误。",
    "steps": [
      {
        "title": "在工作台中打开修剪与剪切工具",
        "description": "前往创作者工作台中的视频详情，选择“编辑器 > 修剪与剪切”。",
        "keywords": [
          "修剪与剪切",
          "视频编辑器"
        ]
      },
      {
        "title": "标记要删除的范围并处理",
        "description": "拖动蓝色修剪手柄或创建中间拆分，预览结果，点击保存以在服务器上重新处理。",
        "keywords": [
          "中间剪切",
          "服务器处理"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "应用年龄限制 (18+) 和受众标签",
    "summary": "确保成熟主题动漫、强烈恐怖或 graphic 动作场景被准确标注，以符合社区规范。",
    "steps": [
      {
        "title": "在上传详情中打开受众部分",
        "description": "在工作台上传/编辑表单中，向下滚动到“受众与年龄限制”部分。",
        "keywords": [
          "年龄限制",
          "18+内容"
        ]
      },
      {
        "title": "选择仅成熟受众",
        "description": "在适当时启用将视频限制为18岁及以上观众的选项。",
        "keywords": [
          "社区合规",
          "年龄筛选"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "添加付费推广和赞助披露标签",
    "summary": "每当视频包含付费产品评论、游戏赞助或代言时，都需要观众透明度。",
    "steps": [
      {
        "title": "在视频详情中打开高级选项",
        "description": "在工作台中打开编辑视频页，点击“显示更多”。",
        "keywords": [
          "付费推广",
          "赞助"
        ]
      },
      {
        "title": "勾选我的视频包含付费推广",
        "description": "启用披露复选框，以便在播放开始时出现简短通知横幅。",
        "keywords": [
          "赞助披露",
          "透明度"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "了解观看次数、观看时长和订阅者增长分析仪表板",
    "summary": "通过创作者工作台仪表板中的关键指标图表实时跟踪频道增长。",
    "steps": [
      {
        "title": "在创作者工作台中打开分析选项卡",
        "description": "点击频道上的分析菜单，查看28天表现概览。",
        "keywords": [
          "频道分析",
          "观看时长"
        ]
      },
      {
        "title": "比较7、28或90天范围",
        "description": "使用右上角的日期范围选择器评估每次上传如何推动订阅者激增。",
        "keywords": [
          "关键指标",
          "订阅者增长"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "阅读观众留存图表和流失点",
    "summary": "留存曲线突出观众快进、重播或离开视频的精确秒数。",
    "steps": [
      {
        "title": "在分析中选择特定视频",
        "description": "打开“分析 > 内容”，选择长篇视频以检查留存详情。",
        "keywords": [
          "留存图表",
          "流失"
        ]
      },
      {
        "title": "识别图表上的峰值和低谷",
        "description": "点击峰值点以发现最常重播的场景，改进观众常流失的部分。",
        "keywords": [
          "峰值时刻",
          "内容审核"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "分析观众人口统计和活跃观众时段",
    "summary": "了解年龄段、地理区域和订阅者在库罗视频上最活跃的高峰时段。",
    "steps": [
      {
        "title": "在分析中打开受众子选项卡",
        "description": "在创作者工作台分析页上，将顶部选项卡切换到受众。",
        "keywords": [
          "观众人口统计",
          "活跃时段"
        ]
      },
      {
        "title": "查看观众活跃时间热力图",
        "description": "查看“您的观众在库罗视频上”图表上最深的紫色条，以选择最佳上传时间。",
        "keywords": [
          "热力图",
          "最佳上传日程"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "将频道分析报告导出为CSV和电子表格",
    "summary": "下载完整的视频表现表格，用于赞助商演示或制作团队存档。",
    "steps": [
      {
        "title": "进入工作台分析高级模式",
        "description": "在创作者工作台中打开分析，选择“查看更多 / 高级模式”。",
        "keywords": [
          "CSV导出",
          "赞助商报告"
        ]
      },
      {
        "title": "点击右上角的导出图标",
        "description": "选择CSV (.csv) 格式，下载所选日期范围的每视频指标明细。",
        "keywords": [
          "视频指标",
          "下载报告"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "为游戏玩法或绘画会话开始直播",
    "summary": "通过最高1080p 60帧/秒的直播与动漫粉丝社区实时互动。",
    "prerequisites": "已验证账号，过去90天内无有效准则警告。",
    "steps": [
      {
        "title": "从创建 (+) 按钮打开开始直播",
        "description": "点击添加 (+) 按钮，选择“开始直播”，或从工作台仪表板配置推流密钥。",
        "keywords": [
          "直播",
          "推流密钥"
        ]
      },
      {
        "title": "配置标题、类别和实时消息传输协议软件",
        "description": "将服务器链接和推流密钥复制到OBS Studio，或选择手机摄像头以立即开始直播。",
        "keywords": [
          "OBS Studio",
          "实时消息传输协议",
          "60帧/秒直播"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "为直播配置超低延迟",
    "summary": "将麦克风音频与观众在直播聊天中的回应之间的延迟减少到2秒以下。",
    "steps": [
      {
        "title": "在工作台中打开直播控制室",
        "description": "在按下“开始直播”之前，滚动到直播控制室中的推流设置。",
        "keywords": [
          "超低延迟",
          "直播控制室"
        ]
      },
      {
        "title": "选择超低延迟选项",
        "description": "选择超低延迟以实现快速实时聊天互动，或选择正常延迟以优先考虑4K视觉清晰度。",
        "keywords": [
          "快速回应",
          "直播聊天"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "在直播结束后管理自动随选视频存档",
    "summary": "将直播录制保存为随选视频视频，以便错过直播的观众可以按需观看。",
    "steps": [
      {
        "title": "将直播后存档设为公开或不公开",
        "description": "在直播控制室中，将直播后可见性设为不公开，如果您计划在公开前修剪片头。",
        "keywords": [
          "随选视频存档",
          "直播后"
        ]
      },
      {
        "title": "等待聊天重播处理",
        "description": "直播聊天日志在广播结束后几分钟内自动与随选视频重播同步。",
        "keywords": [
          "聊天重播",
          "随选视频"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "对错误的ContentID版权声明提出异议",
    "summary": "如果您的视频使用免版税或正确许可的音频，但收到不准确的声明，请直接在工作台中提交异议。",
    "steps": [
      {
        "title": "打开受影响视频上的声明详情",
        "description": "在“创作者工作台 > 内容”中，点击限制列中的版权声明徽章，选择“查看详情”。",
        "keywords": [
          "ContentID异议",
          "声明申诉"
        ]
      },
      {
        "title": "选择异议原因并附上许可",
        "description": "选择“我持有官方许可”或“原创作品”，附上许可证明代码，提交。",
        "keywords": [
          "许可证明",
          "免版税"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "了解版权警告与标准声明",
    "summary": "了解如果频道收到正式版权下架警告，法律影响和恢复步骤。",
    "steps": [
      {
        "title": "在工作台仪表板中检查警告面板",
        "description": "打开创作者工作台仪表板，检查任何活动警告及其到期日期。",
        "keywords": [
          "版权警告",
          "活动警告"
        ]
      },
      {
        "title": "完成版权学校或请求撤回",
        "description": "警告持续90天，如果声明人撤回通知或申诉被维持，可更早清除。",
        "keywords": [
          "90天",
          "声明撤回"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "使用库罗视频免版税音频库（库罗音频库）",
    "summary": "下载数百首免费lo-fi器乐、动漫管弦乐曲目和音效，无版权声明担忧。",
    "steps": [
      {
        "title": "在创作者工作台中打开音频库",
        "description": "打开创作者工作台，从导航菜单中选择音符图标（音频库）。",
        "keywords": [
          "库罗音频库",
          "免版税"
        ]
      },
      {
        "title": "按心情筛选并下载曲目",
        "description": "按类型、节奏或心情筛选，预览曲目，下载高质量WAV或MP3音频文件。",
        "keywords": [
          "动漫Lo-fi",
          "音效"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "使用默认描述模板加快上传",
    "summary": "设置默认文本如捐赠链接、设备来源和标准标签，以在每次新视频上传时预填充。",
    "steps": [
      {
        "title": "前往工作台设置 > 上传默认值",
        "description": "打开“创作者工作台 > 设置（齿轮图标）”，选择上传默认值选项卡。",
        "keywords": [
          "上传默认值",
          "描述模板"
        ]
      },
      {
        "title": "保存默认描述和可见性",
        "description": "填写描述样板，选择默认类别和语言，点击保存。",
        "keywords": [
          "默认标签",
          "自动化"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "在视频播放期间添加信息卡片",
    "summary": "每当您引用上一集或相关播放列表时，在视频右上角显示微妙浮动链接。",
    "steps": [
      {
        "title": "在工作台视频编辑器中选择卡片",
        "description": "打开视频详情 > 编辑器 > 信息卡片。",
        "keywords": [
          "信息卡片",
          "浮动链接"
        ]
      },
      {
        "title": "设置出现时间戳和链接内容",
        "description": "将播放头移到您提及引用的精确时刻，选择视频或播放列表，保存。",
        "keywords": [
          "触发时间戳",
          "视频引用"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "创建频道版块以组织频道主页",
    "summary": "通过动漫音乐视频、库罗短视频、热门系列和最新上传的专用货架，保持频道主页整洁有序。",
    "steps": [
      {
        "title": "在工作台中打开布局自定义",
        "description": "前往“创作者工作台 > 自定义 > 布局 > 精选版块”。",
        "keywords": [
          "版块",
          "频道主页"
        ]
      },
      {
        "title": "添加和重新排序内容货架",
        "description": "点击“添加版块”，选择类别或播放列表，然后拖动手柄以重新排版块顺序。",
        "keywords": [
          "重新排序行",
          "精选播放列表"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "管理视频可见性：公开、不公开和私密",
    "summary": "了解何时使用不公开进行仅链接预览，何时使用私密进行内部频道存档。",
    "steps": [
      {
        "title": "上传或编辑时选择可见性状态",
        "description": "在创作者工作台内视频详情页上打开可见性下拉菜单。",
        "keywords": [
          "公开",
          "不公开",
          "私密"
        ]
      },
      {
        "title": "应用适合您需求的可见性",
        "description": "选择公开以进行搜索发现，不公开以进行链接共享的客户预览，或私密以便仅您的账号可以查看。",
        "keywords": [
          "不公开",
          "客户预览"
        ]
      }
    ]
  },
  "art-comments-1": {
    "title": "使用弹幕（实时浮动屏幕评论）指南",
    "summary": "弹幕让观众评论直接在精确时间戳处滑过视频帧，营造令人兴奋的共享观看派对氛围。",
    "notes": "弹幕评论会自动审核，以防止脏话或垃圾信息遮挡视频。",
    "steps": [
      {
        "title": "打开弹幕屏幕叠加",
        "description": "点击底部播放器栏上的弹幕语音气泡图标，以显示或隐藏浮动评论。",
        "keywords": [
          "弹幕开关",
          "浮动评论",
          "播放器栏"
        ]
      },
      {
        "title": "发送您的弹幕评论",
        "description": "在视频下方的弹幕输入栏中输入消息或反应，点击发送。您的评论会在该精确时间戳处滚动。",
        "keywords": [
          "弹幕输入",
          "实时反应",
          "视频时间戳"
        ]
      },
      {
        "title": "自定义弹幕密度和速度",
        "description": "前往“设置 > 弹幕设置”以配置文字不透明度、滚动速度和最大可见行数。",
        "keywords": [
          "文字不透明度",
          "滚动速度",
          "最大行数"
        ]
      }
    ]
  },
  "art-comments-2": {
    "title": "评论审核、剧透标签和脏话过滤",
    "summary": "创作者拥有完全控制权，以保持评论区干净、友好且无不受欢迎的动漫剧透。",
    "notes": "观众也可以通过在个人资料设置中启用反剧透保护来隐藏[剧透]标签评论。",
    "steps": [
      {
        "title": "打开创作者社区设置",
        "description": "前往库罗创作者工作台 > 设置 > 社区筛选。",
        "keywords": [
          "库罗创作者工作台",
          "社区筛选"
        ]
      },
      {
        "title": "添加屏蔽词语",
        "description": "将角色剧透关键词或不当术语添加到自动屏蔽列表。",
        "keywords": [
          "屏蔽词语",
          "剧透筛选",
          "屏蔽列表"
        ]
      }
    ]
  },
  "art-comments-3": {
    "title": "举报负面评论、仇恨言论和垃圾信息",
    "summary": "库罗视频建立在互相尊重的基础上。用户可举报骚扰、诈骗或仇恨言论以便及时审核。",
    "notes": "举报者身份严格保密，绝不会透露给被举报账号。",
    "steps": [
      {
        "title": "打开目标评论上的菜单",
        "description": "点击您想举报的评论旁边的垂直三点图标。",
        "keywords": [
          "三点",
          "评论菜单"
        ]
      },
      {
        "title": "选择举报原因",
        "description": "选择侵权类别：垃圾信息或诈骗、仇恨言论、未标记剧透或骚扰。",
        "keywords": [
          "举报原因",
          "垃圾信息",
          "仇恨言论"
        ]
      },
      {
        "title": "提交举报给审核员",
        "description": "点击“提交举报”。库罗视频审核员会在24小时内审核并采取行动。",
        "keywords": [
          "提交举报",
          "库罗团队审核"
        ]
      }
    ]
  },
  "art-comments-4": {
    "title": "在频道视频上置顶评论",
    "summary": "创作者可将重要评论置顶在话题顶部，用于更正、来源链接或公告。",
    "steps": [
      {
        "title": "找到要置顶的评论",
        "description": "打开频道视频上的评论话题，点击评论旁边的三点图标。",
        "keywords": [
          "置顶评论",
          "顶部评论"
        ]
      },
      {
        "title": "选择置顶",
        "description": "确认置顶。每个视频一次只能置顶一条评论。",
        "keywords": [
          "顶部评论",
          "确认"
        ]
      }
    ]
  },
  "art-comments-5": {
    "title": "给创作者点赞并回复观众",
    "summary": "使用带有频道头像的创作者点赞徽章突出优秀观众评论。",
    "steps": [
      {
        "title": "点击观众评论下的爱心图标",
        "description": "以频道所有者身份登录时，点击点赞按钮旁边的爱心图标。",
        "keywords": [
          "创作者爱心",
          "欣赏"
        ]
      },
      {
        "title": "自动通知观众",
        "description": "评论者会收到通知，显示其评论被创作者点赞。",
        "keywords": [
          "点赞通知",
          "互动"
        ]
      }
    ]
  },
  "art-comments-6": {
    "title": "在频道社区选项卡中创建文字、图片和GIF帖子",
    "summary": "无需上传完整视频，即可与订阅者分享幕后更新、插画草图或迷因。",
    "steps": [
      {
        "title": "打开频道上的社区选项卡",
        "description": "打开“我的频道”，切换到社区选项卡，点击“创建帖子”。",
        "keywords": [
          "社区选项卡",
          "GIF帖子"
        ]
      },
      {
        "title": "附加图片或GIF并发布",
        "description": "撰写更新，附加最多5张图片或动画GIF，点击发布。",
        "keywords": [
          "社区图片",
          "频道更新"
        ]
      }
    ]
  },
  "art-comments-7": {
    "title": "在社区选项卡中运行文字和图片投票",
    "summary": "让观众投票选出您接下来应该评论哪部动漫作品，投票即时进行。",
    "steps": [
      {
        "title": "在社区编辑器中选择投票模式",
        "description": "在频道社区选项卡上，点击底部工具栏中的投票图标。",
        "keywords": [
          "社区投票",
          "投票"
        ]
      },
      {
        "title": "添加2到5个选项并发布",
        "description": "输入问题和最多5个选项（带可选图片），点击发布。",
        "keywords": [
          "图片投票",
          "答案选项"
        ]
      }
    ]
  },
  "art-comments-8": {
    "title": "在直播聊天中启用慢速模式",
    "summary": "当数千名观众同时交谈时，通过添加消息之间的冷却时间防止聊天刷屏。",
    "steps": [
      {
        "title": "在直播控制室中打开聊天设置",
        "description": "在直播或首播控件中，点击直播聊天面板内的齿轮图标。",
        "keywords": [
          "慢速模式",
          "直播聊天"
        ]
      },
      {
        "title": "选择冷却间隔秒数",
        "description": "打开慢速模式，选择消息之间5秒、15秒、30秒或60秒。",
        "keywords": [
          "消息间隔",
          "直播审核"
        ]
      }
    ]
  },
  "art-comments-9": {
    "title": "启用仅订阅者直播聊天",
    "summary": "通过将聊天限制为频道订阅者，保持直播对话专注并防止垃圾机器人。",
    "steps": [
      {
        "title": "打开直播聊天参与者设置",
        "description": "在直播期间，点击直播聊天框顶部的三点菜单。",
        "keywords": [
          "仅订阅者",
          "反机器人"
        ]
      },
      {
        "title": "打开仅订阅者模式与最短时长",
        "description": "选择“仅订阅者”，设置最短订阅时长（如10分钟或1天）。",
        "keywords": [
          "订阅要求",
          "管理聊天"
        ]
      }
    ]
  },
  "art-comments-10": {
    "title": "指派社区审核员监督直播聊天",
    "summary": "授予可信社区成员权限，以删除违规消息或超时垃圾发送者。",
    "steps": [
      {
        "title": "将用户用户名添加到审核员列表",
        "description": "前往“创作者工作台 > 设置 > 社区 > 审核员”。",
        "keywords": [
          "聊天审核员",
          "扳手图标"
        ]
      },
      {
        "title": "选择标准或管理审核员",
        "description": "粘贴其频道URL或@用户名。审核员在直播聊天中名称旁边显示特殊蓝色徽章。",
        "keywords": [
          "审核员徽章",
          "超时"
        ]
      }
    ]
  },
  "art-comments-11": {
    "title": "使用[剧透]标签和剧集讨论礼仪",
    "summary": "通过用剧透标签标记剧情细节，保护尚未观看最新剧集的观众。",
    "steps": [
      {
        "title": "以[剧透]标签开始评论",
        "description": "在撰写最近动漫或漫画剧情细节之前，在评论开头输入[剧透]。",
        "keywords": [
          "剧透标签",
          "社区礼仪"
        ]
      },
      {
        "title": "文字自动模糊直到点击",
        "description": "您的评论会在点击显示叠加后渲染，以便观众不会意外被剧透。",
        "keywords": [
          "模糊叠加",
          "点击显示"
        ]
      }
    ]
  },
  "art-comments-12": {
    "title": "在评论与弹幕中启用个人反剧透保护",
    "summary": "在追看正在连载的动漫系列时，自动隐藏剧透标签评论和屏蔽关键词。",
    "steps": [
      {
        "title": "打开隐私与社区设置",
        "description": "前往“设置 > 隐私与数据 > 反剧透筛选”。",
        "keywords": [
          "反剧透",
          "观众保护"
        ]
      },
      {
        "title": "打开无剧透模式",
        "description": "打开“隐藏剧透评论”，以便风险评论保持折叠，除非您选择显示。",
        "keywords": [
          "隐藏剧透",
          "折叠评论"
        ]
      }
    ]
  },
  "art-comments-13": {
    "title": "在评论内添加互动时间戳",
    "summary": "在评论中链接精确场景时间，以便读者一键直接跳转到该时刻。",
    "steps": [
      {
        "title": "在评论中输入MM:SS时间格式",
        "description": "在评论文字中写入时间戳，如03:45或12:08。",
        "keywords": [
          "评论时间戳",
          "格式03:45"
        ]
      },
      {
        "title": "发布以转换为可点击蓝色链接",
        "description": "库罗视频会将时间戳转换为视频播放器的可点击蓝色快进链接。",
        "keywords": [
          "蓝色链接",
          "跳转场景"
        ]
      }
    ]
  },
  "art-comments-14": {
    "title": "在评论中格式化粗体、斜体和删除线文字",
    "summary": "使用简单的文字格式化语法突出动漫评论或对话引用中的关键点。",
    "steps": [
      {
        "title": "用格式化符号包裹词语",
        "description": "用星号 (*粗体*)、下划线 (_斜体_) 或连字符 (-删除线-) 包裹文字。",
        "keywords": [
          "文字格式化",
          "粗体斜体"
        ]
      },
      {
        "title": "发布并验证渲染样式",
        "description": "发布后，您的评论会显示应用的格式。",
        "keywords": [
          "评论样式",
          "评论"
        ]
      }
    ]
  },
  "art-comments-15": {
    "title": "将用户从您的频道超时和隐藏",
    "summary": "通过隐藏破坏性用户，保持讨论和平，以便其评论不再出现在您的视频上。",
    "steps": [
      {
        "title": "点击破坏性评论上的三点菜单",
        "description": "打开发送垃圾信息或侮辱的用户的选项。",
        "keywords": [
          "屏蔽用户",
          "隐藏用户"
        ]
      },
      {
        "title": "选择从频道隐藏用户",
        "description": "选择“从频道隐藏用户”。其未来评论对您视频上的其他观众保持不可见。",
        "keywords": [
          "频道隐藏",
          "社区安全"
        ]
      }
    ]
  },
  "art-comments-16": {
    "title": "在直播聊天与评论中发送塔可吉祥物表情贴纸",
    "summary": "使用官方动画贴纸展示您的热情，塔可是可爱的蓝色吉祥物，有12种表情。",
    "steps": [
      {
        "title": "点击消息输入框中的贴纸图标",
        "description": "在评论或直播聊天栏内，点击右侧的贴纸图标。",
        "keywords": [
          "塔可贴纸",
          "吉祥物表情"
        ]
      },
      {
        "title": "选择塔可贴纸并发送",
        "description": "选择喜欢、兴奋、点赞或惊讶等表情，将其放入聊天中。",
        "keywords": [
          "塔可Q版",
          "直播聊天"
        ]
      }
    ]
  },
  "art-comments-17": {
    "title": "使用@用户名标签提及创作者或用户",
    "summary": "在讨论中标记朋友或创作者，以便他们接收直接回复通知。",
    "steps": [
      {
        "title": "输入@后跟用户名",
        "description": "在撰写评论或回复时，输入@后跟用户名的前几个字母。",
        "keywords": [
          "提及",
          "@用户名"
        ]
      },
      {
        "title": "从自动完成中选择账号",
        "description": "点击弹出列表中的匹配账号，以正确链接提及通知。",
        "keywords": [
          "自动完成",
          "标签通知"
        ]
      }
    ]
  },
  "art-comments-18": {
    "title": "自定义弹幕颜色和屏幕位置（顶部/底部）",
    "summary": "将弹幕消息样式设置为固定顶部/底部字幕，用于翻译注释或特殊反应。",
    "steps": [
      {
        "title": "点击弹幕输入旁边的调色板图标",
        "description": "在播放器下方输入弹幕评论时，点击调色板图标。",
        "keywords": [
          "弹幕颜色",
          "文字位置"
        ]
      },
      {
        "title": "选择颜色和显示模式",
        "description": "选择文字颜色（白色、青色、樱花色、金色），选择滚动、固定顶部或固定底部模式。",
        "keywords": [
          "青色",
          "樱花色",
          "显示模式"
        ]
      }
    ]
  },
  "art-comments-19": {
    "title": "在创作者工作台中审核待审核评论",
    "summary": "包含可疑链接或敏感术语的评论会被保留，直到您批准或删除。",
    "steps": [
      {
        "title": "在创作者工作台中打开评论",
        "description": "前往“创作者工作台 > 社区 > 待审核”选项卡。",
        "keywords": [
          "待审核",
          "审核队列"
        ]
      },
      {
        "title": "批准、删除或标记为垃圾信息",
        "description": "点击勾选以发布评论，或点击垃圾桶图标以永久删除。",
        "keywords": [
          "待审核",
          "审核"
        ]
      }
    ]
  },
  "art-comments-20": {
    "title": "在特定视频上启用或禁用评论",
    "summary": "创作者可暂停单个视频的评论，或要求在发布前批准。",
    "steps": [
      {
        "title": "在工作台中打开视频详情",
        "description": "在“创作者工作台 > 内容”中选择目标视频，打开“评论与评分”。",
        "keywords": [
          "禁用评论",
          "严格审核"
        ]
      },
      {
        "title": "选择评论可见性政策",
        "description": "选择允许全部、保留可能不当评论、保留全部或禁用评论。",
        "keywords": [
          "保留全部",
          "视频设置"
        ]
      }
    ]
  },
  "art-comments-21": {
    "title": "按热门或最新优先排序评论",
    "summary": "切换评论排序，以阅读得票最高的讨论或按时间顺序监控最新实时反应。",
    "steps": [
      {
        "title": "点击评论标题中的排序",
        "description": "在视频播放器下方，点击评论标题旁边的排序图标。",
        "keywords": [
          "排序评论",
          "热门 vs 最新"
        ]
      },
      {
        "title": "选择热门评论或最新优先",
        "description": "选择最新优先以按倒序查看收到的评论。",
        "keywords": [
          "时间顺序",
          "热门讨论"
        ]
      }
    ]
  },
  "art-comments-22": {
    "title": "创建和分享5–60秒视频剪辑",
    "summary": "将有趣时刻或史诗动漫场景转换为可循环的5–60秒可分享剪辑。",
    "steps": [
      {
        "title": "点击播放器下方的剪刀（剪辑）按钮",
        "description": "在观看视频时，滚动标题下方的操作行，点击“创建剪辑”。",
        "keywords": [
          "创建剪辑",
          "史诗时刻"
        ]
      },
      {
        "title": "选择时间范围，添加标题并分享",
        "description": "设置5到60秒的时长，为剪辑命名，点击“分享剪辑”。",
        "keywords": [
          "剪辑链接",
          "60秒范围"
        ]
      }
    ]
  },
  "art-comments-23": {
    "title": "点赞和点踩如何影响推荐",
    "summary": "点赞和点踩信号会调整您的主页推荐，同时提供私密创作者反馈。",
    "steps": [
      {
        "title": "点击点赞以保存到喜欢的视频",
        "description": "您点赞的视频会自动保存到资料库中的喜欢的视频播放列表。",
        "keywords": [
          "喜欢的视频",
          "点赞按钮"
        ]
      },
      {
        "title": "点踩数量保持私密",
        "description": "点踩数量保持私密，供创作者在工作台中评估，不公开显示。",
        "keywords": [
          "私密反馈",
          "点踩"
        ]
      }
    ]
  },
  "art-comments-24": {
    "title": "管理评论回复和社区活动通知",
    "summary": "选择是否接收已订阅频道的回复、提及或社区投票提醒。",
    "steps": [
      {
        "title": "打开应用通知设置",
        "description": "点击铃铛图标，然后点击通知页上的齿轮图标。",
        "keywords": [
          "回复提醒",
          "通知铃铛"
        ]
      },
      {
        "title": "切换通知类别",
        "description": "根据需要切换对我评论的回复、提及和社区帖子。",
        "keywords": [
          "提及",
          "社区帖子"
        ]
      }
    ]
  },
  "art-comments-25": {
    "title": "为直播聊天审核添加自定义屏蔽词语",
    "summary": "使用频道范围的屏蔽列表自动筛选外部链接、赌博垃圾信息和脏话。",
    "steps": [
      {
        "title": "在社区设置中打开屏蔽词语",
        "description": "前往“创作者工作台 > 设置 > 社区 > 自动筛选”。",
        "keywords": [
          "屏蔽词语",
          "自动筛选"
        ]
      },
      {
        "title": "用逗号分隔关键词并启用屏蔽链接",
        "description": "输入逗号分隔的屏蔽术语，启用在新评论中屏蔽链接。",
        "keywords": [
          "屏蔽链接",
          "反垃圾"
        ]
      }
    ]
  },
  "art-comments-26": {
    "title": "如果您的评论被误删除，请求审核",
    "summary": "如果一条礼貌的动漫评论因误报关键词匹配被保留，您可提交审核。",
    "steps": [
      {
        "title": "检查评论删除通知",
        "description": "打开关于被保留或删除评论的系统通知，检查被标记部分。",
        "keywords": [
          "评论审核",
          "人工智能筛选"
        ]
      },
      {
        "title": "向社区支持提交文字申诉",
        "description": "使用帮助中心中评论与弹幕下的联系表单，附上消息片段。",
        "keywords": [
          "评论申诉",
          "帮助中心"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "了解我的库罗币数字货币和汇率",
    "summary": "库罗币是库罗视频的官方数字货币，固定为1库罗币 = Rp 1,000（或$0.10），用于创作者支持交易。",
    "steps": [
      {
        "title": "打开我的库罗币钱包",
        "description": "打开导航抽屉或侧边栏，选择“我的库罗币”。",
        "keywords": [
          "我的库罗币",
          "汇率"
        ]
      },
      {
        "title": "监控活动余额和每月历史记录",
        "description": "在钱包仪表板上，查看总库罗币、可提现余额和审核中余额。",
        "keywords": [
          "总库罗币",
          "可提现余额"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "如何从钱包页面充值库罗币套餐",
    "summary": "使用包含奖励币的分级套餐充值库罗币余额，用于发送礼物和订阅VIP频道。",
    "steps": [
      {
        "title": "点击钱包中的购买币",
        "description": "打开“我的库罗币”页，点击“购买币”按钮。",
        "keywords": [
          "充值",
          "购买币"
        ]
      },
      {
        "title": "选择币套餐和支付方式",
        "description": "选择所需套餐，选择QRIS或电子钱包支付方式，确认。",
        "keywords": [
          "币套餐",
          "奖励库罗币"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "使用动态QRIS码充值指南",
    "summary": "库罗视频的动态QRIS系统为每笔交易生成唯一二维码，兼容印尼银行应用和电子钱包。",
    "steps": [
      {
        "title": "在结账时选择QRIS",
        "description": "在充值支付弹窗中，选择QRIS以生成带精确应付金额的动态二维码。",
        "keywords": [
          "动态QRIS",
          "扫描二维码"
        ]
      },
      {
        "title": "在到期前扫描或保存二维码图片",
        "description": "在显示的支付倒计时内，使用手机银行或电子钱包应用扫描二维码。",
        "keywords": [
          "手机银行",
          "支付窗口"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "如何使用GoPay数字钱包充值",
    "summary": "使用安卓手机上关联的GoPay账号快速完成库罗币充值。",
    "steps": [
      {
        "title": "从支付方式中选择GoPay",
        "description": "在库罗币结账屏幕上，选择GoPay，点击“继续支付”。",
        "keywords": [
          "GoPay",
          "即时支付"
        ]
      },
      {
        "title": "使用Gojek 个人识别码授权",
        "description": "确认发票明细，输入GoPay 个人识别码，直到交易状态更新为已完成。",
        "keywords": [
          "GoPay 个人识别码",
          "确认收费"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "如何使用DANA数字钱包充值",
    "summary": "使用DANA余额或DANA内关联银行卡购买库罗币套餐，零隐藏费用。",
    "steps": [
      {
        "title": "选择DANA支付方式",
        "description": "在“我的库罗币”支付选择器中点击DANA。",
        "keywords": [
          "DANA",
          "结账"
        ]
      },
      {
        "title": "验证手机号码和DANA 个人识别码",
        "description": "按照安全重定向到DANA结账，确认个人识别码以立即接收币。",
        "keywords": [
          "DANA 个人识别码",
          "即时币"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "如何使用OVO数字钱包充值",
    "summary": "使用OVO注册手机号码通过OVO推送通知批准支付库罗币套餐。",
    "steps": [
      {
        "title": "选择OVO并输入注册手机号码",
        "description": "在支付屏幕上选择OVO，输入与OVO账号关联的手机号码。",
        "keywords": [
          "OVO",
          "推送通知"
        ]
      },
      {
        "title": "在60秒内在OVO应用中批准支付",
        "description": "打开手机上收到的OVO推送提醒，在60秒计时器到期前点击支付。",
        "keywords": [
          "确认OVO",
          "60秒"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "如何使用ShopeePay和LinkAja充值",
    "summary": "直接从钱包使用ShopeePay或LinkAja余额无缝支持您最喜欢的动漫创作者。",
    "steps": [
      {
        "title": "选择ShopeePay或LinkAja标志",
        "description": "在库罗币充值表单中，点击ShopeePay或LinkAja，按“立即支付”。",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "在关联钱包应用中完成支付",
        "description": "输入电子钱包安全个人识别码，返回库罗视频查看更新的余额。",
        "keywords": [
          "安全个人识别码",
          "余额更新"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "在直播期间发送动画礼物和支持贴纸",
    "summary": "在直播期间通过动画库罗币礼物直接向主播和动漫创作者表达感谢。",
    "steps": [
      {
        "title": "点击直播聊天中的礼物盒图标",
        "description": "在观看直播或首播时，点击直播聊天输入旁边的礼物图标。",
        "keywords": [
          "动画礼物",
          "直播聊天"
        ]
      },
      {
        "title": "选择礼物并确认发送",
        "description": "选择库罗币礼物等级，点击发送。特殊动画会在屏幕上为所有观众播放。",
        "keywords": [
          "发送礼物",
          "创作者支持"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "在视频与直播中发送高亮超级弹幕消息",
    "summary": "超级弹幕会将您的问题或 shout-out 以鲜明高亮背景固定到聊天顶部。",
    "steps": [
      {
        "title": "在支持菜单中选择高亮消息",
        "description": "点击直播聊天栏中的库罗币图标，选择超级弹幕 / 高亮消息。",
        "keywords": [
          "超级弹幕",
          "高亮消息"
        ]
      },
      {
        "title": "撰写消息，选择颜色等级并发送",
        "description": "更高的库罗币等级会让您的高亮消息在聊天顶部固定更久。",
        "keywords": [
          "颜色等级",
          "固定消息"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "订阅VIP频道会员",
    "summary": "通过月度会员解锁仅会员视频、名称旁的忠诚徽章和独家创作者贴纸包。",
    "steps": [
      {
        "title": "点击频道页上的加入按钮",
        "description": "访问您最喜欢的创作者频道，点击订阅按钮旁边的“加入”。",
        "keywords": [
          "VIP会员",
          "加入按钮"
        ]
      },
      {
        "title": "选择VIP等级并用库罗币确认",
        "description": "查看每个等级的权益，使用库罗币余额确认月度计费。",
        "keywords": [
          "VIP等级",
          "仅会员视频"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "库罗视频创作者变现资格要求",
    "summary": "了解启用库罗币变现所需的订阅者门槛、观看时长目标和政策要求。",
    "steps": [
      {
        "title": "达到1,000订阅者和观看时长门槛",
        "description": "达到至少1,000订阅者，以及4,000常规观看时长或90天内300万库罗短视频观看。",
        "keywords": [
          "变现要求",
          "4,000观看时长"
        ]
      },
      {
        "title": "在工作台收益选项卡中申请审核",
        "description": "启用双重验证，保持零活动政策警告，点击工作台变现选项卡中的“立即申请”。",
        "keywords": [
          "变现审核",
          "创作者工作台"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "可提现余额 vs. 审核中余额说明",
    "summary": "了解为什么新收到的礼物或版税会暂时显示为审核中，然后才转移到可提现余额。",
    "steps": [
      {
        "title": "在我的库罗币中检查余额明细",
        "description": "检查两个主要余额卡：可提现库罗币和审核中库罗币。",
        "keywords": [
          "审核中",
          "安全清算"
        ]
      },
      {
        "title": "等待72小时安全清算窗口",
        "description": "新创作者收益会经过1–3个工作日的反欺诈验证，然后清算到可提现余额。",
        "keywords": [
          "版税验证",
          "可提现"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "将库罗币余额提现到本地银行账号",
    "summary": "将库罗币创作者收益直接提现到银行账号，1个工作日内到账。",
    "prerequisites": "可提现余额达到最低提现门槛，KYC身份验证已完成。",
    "steps": [
      {
        "title": "点击我的库罗币中的提现",
        "description": "打开“我的库罗币”，点击提现按钮。",
        "keywords": [
          "提现",
          "提现"
        ]
      },
      {
        "title": "输入币数量和目标银行账号",
        "description": "选择银行（BCA、Mandiri、BRI、BNI等），输入以您自己名义注册的账号，确认。",
        "keywords": [
          "银行账号",
          "提现清算"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "将库罗币余额提现到已验证电子钱包",
    "summary": "除银行转账外，创作者可将收益直接提现到GoPay、DANA或OVO。",
    "steps": [
      {
        "title": "在提现表单中选择电子钱包",
        "description": "在“我的库罗币”提现屏幕上，将提现方式切换为电子钱包。",
        "keywords": [
          "电子钱包提现",
          "GoPay DANA OVO"
        ]
      },
      {
        "title": "验证账号持有人手机号码",
        "description": "确保电子钱包账号已完全验证/升级，以便提现限额不会被拒绝。",
        "keywords": [
          "已验证钱包",
          "手机号码"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "首次提现前的创作者身份验证 (KYC)",
    "summary": "身份验证可保护创作者收益免受未经授权提现，并遵守金融法规。",
    "steps": [
      {
        "title": "在钱包设置中打开KYC表单",
        "description": "前往“我的库罗币 > 创作者身份验证”。",
        "keywords": [
          "创作者KYC",
          "资金安全"
        ]
      },
      {
        "title": "上传清晰的政府签发身份证件",
        "description": "在明亮光线下拍摄身份证或护照，以及快速自拍检查。审核在24小时内完成。",
        "keywords": [
          "身份证验证",
          "自拍检查"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "查看每月交易历史和官方发票",
    "summary": "按月跟踪所有收到的和发出的库罗币活动，打开带订单号的数字发票。",
    "steps": [
      {
        "title": "在每月库罗币摘要下选择月份",
        "description": "在“我的库罗币”页，点击月份选择器或“查看全部月份”以检查完整账本。",
        "keywords": [
          "每月历史记录",
          "收入筛选"
        ]
      },
      {
        "title": "点击任何交易行以查看发票",
        "description": "点击任何交易行以打开带完整订单ID和状态的官方交易发票弹窗。",
        "keywords": [
          "官方发票",
          "订单号"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "解决待处理库罗币购买或缺失余额",
    "summary": "如果银行或电子钱包已扣款，但库罗币余额尚未更新，请按照以下同步检查操作。",
    "steps": [
      {
        "title": "等待5分钟并刷新钱包页",
        "description": "重新打开“我的库罗币”，检查订单号是否出现在交易历史中。",
        "keywords": [
          "缺失余额",
          "待处理订单"
        ]
      },
      {
        "title": "带支付收据联系支持",
        "description": "如果15分钟后币仍未到账，请通过帮助中心提交订单号和支付截图。",
        "keywords": [
          "支付收据",
          "账单支持"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "退款政策和未经授权交易争议",
    "summary": "了解哪些币购买符合退款条件，以及如何报告未经授权的账号收费。",
    "steps": [
      {
        "title": "确认币仍未使用",
        "description": "退款请求可在购买后48小时内提交，前提是币余额保持未动。",
        "keywords": [
          "库罗币退款",
          "48小时"
        ]
      },
      {
        "title": "在帮助中心提交退款工单",
        "description": "包含交易ID和原因，以便账单团队审核退款资格。",
        "keywords": [
          "交易ID",
          "账单团队"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "了解最低提现额、清算费用和提现税",
    "summary": "在发起提现前，查看最低提现金额和透明清算或银行费用明细。",
    "steps": [
      {
        "title": "在确认提现前检查摘要",
        "description": "提现表单在确认前清楚列出总额、清算费用和净提现额。",
        "keywords": [
          "最低提现",
          "清算费用"
        ]
      },
      {
        "title": "达到50库罗币最低门槛",
        "description": "确保可提现余额至少50库罗币（Rp 50,000 / $5.00）以启用提现确认。",
        "keywords": [
          "50库罗币",
          "净提现额"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "为我的库罗币启用专用交易安全个人识别码",
    "summary": "在发送高价值礼物、购买币或提现创作者收益之前，添加6位个人识别码要求。",
    "steps": [
      {
        "title": "打开钱包安全设置",
        "description": "点击“我的库罗币”中的齿轮图标，选择“设置钱包个人识别码”。",
        "keywords": [
          "钱包个人识别码",
          "交易安全"
        ]
      },
      {
        "title": "设置唯一6位个人识别码",
        "description": "选择不明显的6位组合，避免生日，以保持余额受保护。",
        "keywords": [
          "6位个人识别码",
          "余额保护"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "了解广告收入分成和粉丝支持分成",
    "summary": "库罗视频为创作者提供跨视频广告、VIP会员和库罗币礼物的有竞争力收入分成。",
    "steps": [
      {
        "title": "在工作台中查看收入分成百分比",
        "description": "打开“创作者工作台 > 收益”，检查每个变现流的精确净收入分成比例。",
        "keywords": [
          "收入分成",
          "广告版税"
        ]
      },
      {
        "title": "监控每日收入估算",
        "description": "估算版税每24小时更新一次，在每个日历月末干净结算。",
        "keywords": [
          "每月对账",
          "净收益"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "从社区商店购买和发送独家动漫贴纸包",
    "summary": "花费库罗币解锁限量版动漫贴纸包，可在库罗视频的评论话题和直播聊天中使用。",
    "steps": [
      {
        "title": "从贴纸选择器打开贴纸目录",
        "description": "点击评论中的贴纸图标，按购物车 (+) 按钮浏览高级包。",
        "keywords": [
          "独家贴纸",
          "社区商店"
        ]
      },
      {
        "title": "用库罗币兑换并下载包",
        "description": "选择您最喜欢的贴纸包，确认库罗币购买，永久开始使用。",
        "keywords": [
          "贴纸包",
          "兑换币"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "管理活动VIP会员并取消自动续订",
    "summary": "查看所有活动频道会员，随时关闭下月自动续订，无罚金。",
    "steps": [
      {
        "title": "在钱包中打开VIP会员",
        "description": "前往“我的库罗币 > 活动会员”，或打开个人资料上的会员选项卡。",
        "keywords": [
          "管理会员",
          "自动续订"
        ]
      },
      {
        "title": "选择取消续订",
        "description": "点击频道，选择“禁用自动续订”。您的VIP权益在当前计费周期结束前保持活动。",
        "keywords": [
          "取消VIP",
          "计费周期"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "在IDR和USD之间切换钱包显示货币",
    "summary": "估算库罗币法币等价物会自动适应您的应用语言和货币偏好。",
    "steps": [
      {
        "title": "在我的库罗币中检查汇率信息",
        "description": "点击“我的库罗币”标题中的信息 (i) 图标，查看每币Rp 1,000和$0.10的固定等价物。",
        "keywords": [
          "IDR USD转换",
          "固定汇率"
        ]
      },
      {
        "title": "在设置中更改语言或货币偏好",
        "description": "在“设置 > 显示与语言”中在英语和印尼语之间切换，以更新主要显示货币。",
        "keywords": [
          "货币格式",
          "区域设置"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "领取季节活动奖励和库罗币奖励券",
    "summary": "从库罗大会社区活动或创作者赠品中兑换官方促销码，以领取奖励库罗币。",
    "steps": [
      {
        "title": "在我的库罗币中打开兑换码",
        "description": "向下滚动“我的库罗币”，点击“兑换券码”。",
        "keywords": [
          "券码",
          "活动奖励"
        ]
      },
      {
        "title": "输入官方促销码并领取",
        "description": "在季节活动窗口关闭前准确输入大写促销码。",
        "keywords": [
          "库罗大会",
          "领取奖励"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "识别免费库罗币生成器骗局和钓鱼链接",
    "summary": "通过绝不在承诺免费库罗币的第三方网站上输入密码或一次性密码码来保护账号。",
    "steps": [
      {
        "title": "警惕生成器网站和可疑私信",
        "description": "库罗团队绝不会通过要求登录凭据或验证存款的外部网站分发库罗币。",
        "keywords": [
          "反钓鱼",
          "币骗局"
        ]
      },
      {
        "title": "向安全部门举报骗局账号",
        "description": "立即举报推广币生成器的垃圾评论，如果打开了任何可疑链接，请更改密码。",
        "keywords": [
          "钓鱼举报",
          "钱包安全"
        ]
      }
    ]
  },
  "art-library-1": {
    "title": "如何创建新动漫播放列表并添加视频",
    "summary": "将片头主题、喜欢的剧集或动画教程整理为整洁的主题播放列表。",
    "steps": [
      {
        "title": "点击播放器或视频卡片上的保存",
        "description": "选择播放器下方的保存 / 添加到播放列表图标，或视频卡片三点菜单内的选项。",
        "keywords": [
          "创建播放列表",
          "保存视频"
        ]
      },
      {
        "title": "点击+新播放列表并输入标题",
        "description": "输入播放列表名称，选择隐私级别（公开、不公开或私密），点击创建。",
        "keywords": [
          "新播放列表",
          "播放列表隐私"
        ]
      }
    ]
  },
  "art-library-2": {
    "title": "重新排序播放列表视频并设置自定义封面缩略图",
    "summary": "按顺序排列剧集，或将最佳视频帧设为播放列表封面缩略图。",
    "steps": [
      {
        "title": "在资料库中打开播放列表详情",
        "description": "从侧边栏前往播放列表，打开您想要编辑的播放列表。",
        "keywords": [
          "视频顺序",
          "播放列表详情"
        ]
      },
      {
        "title": "拖动视频旁边的手柄以重新排序",
        "description": "按住任何项目旁边的两行手柄拖动以重新排序，或从三点菜单中选择“设为播放列表缩略图”。",
        "keywords": [
          "拖放",
          "播放列表缩略图"
        ]
      }
    ]
  },
  "art-library-3": {
    "title": "邀请朋友共同管理协作播放列表",
    "summary": "协作播放列表允许多位用户向同一共享列表添加音乐视频或动漫推荐。",
    "steps": [
      {
        "title": "打开编辑播放列表设置并启用协作",
        "description": "点击播放列表上的铅笔图标，打开协作者。",
        "keywords": [
          "协作播放列表",
          "邀请朋友"
        ]
      },
      {
        "title": "分享协作者邀请链接",
        "description": "打开“协作者可以添加视频”，复制邀请链接发送给朋友。",
        "keywords": [
          "邀请链接",
          "协作者"
        ]
      }
    ]
  },
  "art-library-4": {
    "title": "使用稍后再看保存视频以便排队",
    "summary": "在主页上快速将有趣视频收藏到稍后再看，以便忙碌时不会错过。",
    "steps": [
      {
        "title": "点击时钟图标或三点菜单",
        "description": "打开任何视频卡片上的三点菜单，选择“保存到稍后再看”。",
        "keywords": [
          "稍后再看",
          "保存队列"
        ]
      },
      {
        "title": "清除已观看视频",
        "description": "打开稍后再看，选择“删除已观看视频”以保持队列整洁。",
        "keywords": [
          "删除已观看",
          "观看队列"
        ]
      }
    ]
  },
  "art-library-5": {
    "title": "从上次离开的地方自动继续播放",
    "summary": "库罗视频会记住您上次播放时间戳，以便重新打开时视频从离开的地方继续。",
    "steps": [
      {
        "title": "检查视频缩略图上的进度条",
        "description": "部分观看的视频会在缩略图底部边缘显示青色进度条。",
        "keywords": [
          "继续播放",
          "上次位置"
        ]
      },
      {
        "title": "点击视频以自动继续",
        "description": "从主页或历史记录重新打开视频，以立即从保存的时间戳继续。",
        "keywords": [
          "进度条",
          "继续"
        ]
      }
    ]
  },
  "art-library-6": {
    "title": "管理喜欢的视频列表并按类别筛选",
    "summary": "在一个有序的资料库页中重温您点赞的每部动漫音乐视频、原声带或评论。",
    "steps": [
      {
        "title": "在资料库中打开喜欢的视频",
        "description": "点击侧边栏或导航抽屉中的“喜欢的视频”。",
        "keywords": [
          "喜欢的视频",
          "资料库"
        ]
      },
      {
        "title": "按顺序播放全部或随机播放",
        "description": "点击“播放全部”或“随机播放”以连续播放喜欢的内容。",
        "keywords": [
          "播放全部",
          "随机播放"
        ]
      }
    ]
  },
  "art-library-7": {
    "title": "为长途旅行离线下载整个播放列表",
    "summary": "在航班或火车旅行前，一键下载整个剧集播放列表，节省时间。",
    "steps": [
      {
        "title": "打开要下载的播放列表",
        "description": "打开包含符合离线资格视频的任何播放列表详情页。",
        "keywords": [
          "下载播放列表",
          "旅行"
        ]
      },
      {
        "title": "点击播放列表标题中的下载",
        "description": "点击播放列表顶部的向下箭头图标，选择首选分辨率。",
        "keywords": [
          "离线分辨率",
          "批量下载"
        ]
      }
    ]
  },
  "art-library-8": {
    "title": "将离线下载限制为仅无线网络",
    "summary": "通过将下载限制为无线网络网络，防止大剧集下载耗尽移动数据。",
    "steps": [
      {
        "title": "打开应用下载设置",
        "description": "前往“个人资料 > 下载”，点击右上角的齿轮图标。",
        "keywords": [
          "仅无线网络",
          "下载设置"
        ]
      },
      {
        "title": "启用仅通过无线网络下载",
        "description": "打开“仅通过无线网络下载”，以便队列在移动数据上自动暂停。",
        "keywords": [
          "自动暂停",
          "节省数据"
        ]
      }
    ]
  },
  "art-library-9": {
    "title": "使用为您兴趣量身定制的智能下载",
    "summary": "智能下载会在无线网络充电时自动保存即将推出的剧集或精选精选。",
    "steps": [
      {
        "title": "在下载中启用智能下载",
        "description": "打开“下载 > 设置”，打开智能下载。",
        "keywords": [
          "智能下载",
          "自动"
        ]
      },
      {
        "title": "设置最大存储上限",
        "description": "设置存储上限（如2 GB或5 GB），以便设备存储不会意外填满。",
        "keywords": [
          "存储上限",
          "设备存储"
        ]
      }
    ]
  },
  "art-library-10": {
    "title": "30天后更新离线视频许可证",
    "summary": "离线保存的视频每30天需要简短的互联网检查以验证许可证有效性。",
    "steps": [
      {
        "title": "连接到活动互联网连接",
        "description": "将手机连接到无线网络或移动数据几秒钟，启动库罗视频。",
        "keywords": [
          "离线许可证",
          "30天"
        ]
      },
      {
        "title": "打开下载以自动续订",
        "description": "您的下载列表会自动刷新离线播放证书，再延长30天。",
        "keywords": [
          "续订证书",
          "下载"
        ]
      }
    ]
  },
  "art-library-11": {
    "title": "删除特定下载视频或释放离线存储",
    "summary": "通过删除已看完的下载视频，释放安卓存储空间。",
    "steps": [
      {
        "title": "打开下载页",
        "description": "前往“个人资料 > 下载”以查看每个保存视频的文件大小。",
        "keywords": [
          "删除下载",
          "释放存储"
        ]
      },
      {
        "title": "点击三点菜单并选择从下载中删除",
        "description": "您也可以点击下载设置中的“删除全部下载”以一次清除所有保存文件。",
        "keywords": [
          "文件大小",
          "删除全部"
        ]
      }
    ]
  },
  "art-library-12": {
    "title": "为离线下载选择标准 vs. 高清画质",
    "summary": "在离线保存视频之前，平衡下载文件大小与可用设备存储。",
    "steps": [
      {
        "title": "打开下载画质设置",
        "description": "前往“下载 > 设置 > 下载画质”。",
        "keywords": [
          "下载画质",
          "480p vs 720p"
        ]
      },
      {
        "title": "选择每次询问或设置默认画质",
        "description": "选择480p以获得紧凑文件（每集约120 MB），或选择720p/1080p以获得清晰高清播放。",
        "keywords": [
          "紧凑大小",
          "每次询问"
        ]
      }
    ]
  },
  "art-library-13": {
    "title": "管理订阅频道和发布铃铛通知",
    "summary": "管理您关注的动漫频道，选择哪些频道在新上传时发送即时铃铛提醒。",
    "steps": [
      {
        "title": "打开订阅并点击全部",
        "description": "打开订阅，点击频道行右上角的全部或管理。",
        "keywords": [
          "订阅",
          "铃铛通知"
        ]
      },
      {
        "title": "在铃铛图标上选择全部、个性化或无",
        "description": "点击每个频道旁边的铃铛图标以自定义即时上传通知。",
        "keywords": [
          "全部通知",
          "管理频道"
        ]
      }
    ]
  },
  "art-library-14": {
    "title": "按长视频、短视频或直播筛选订阅信息流",
    "summary": "使用订阅上的筛选芯片，专注于完整剧集，不混入短剪辑。",
    "steps": [
      {
        "title": "打开订阅页",
        "description": "点击主导航中的订阅。",
        "keywords": [
          "订阅筛选",
          "长视频"
        ]
      },
      {
        "title": "点击视频信息流上方的筛选芯片",
        "description": "选择今天、继续观看、未观看、直播或帖子。",
        "keywords": [
          "未观看",
          "筛选芯片"
        ]
      }
    ]
  },
  "art-library-15": {
    "title": "从观看历史中删除单个视频而不清除全部",
    "summary": "删除误点击的视频，以便它们不影响您的主页动漫推荐。",
    "steps": [
      {
        "title": "打开观看历史",
        "description": "打开个人资料或侧边栏，选择历史记录。",
        "keywords": [
          "删除历史记录",
          "单个项目"
        ]
      },
      {
        "title": "点击三点菜单并选择从观看历史中删除",
        "description": "视频会立即从历史记录中删除，并从未来推荐中排除。",
        "keywords": [
          "干净推荐",
          "三点菜单"
        ]
      }
    ]
  },
  "art-library-16": {
    "title": "启用观看休息提醒",
    "summary": "在深夜动漫马拉松期间，通过在所选间隔的自动休息提示保护眼睛。",
    "steps": [
      {
        "title": "在个人资料中打开观看时间设置",
        "description": "前往“设置 > 显示与应用 > 提醒我休息一下”。",
        "keywords": [
          "观看休息",
          "眼睛健康"
        ]
      },
      {
        "title": "设置休息提醒频率",
        "description": "选择每30、60或90分钟。播放会轻柔暂停以显示休息提醒。",
        "keywords": [
          "休息间隔",
          "健康马拉松"
        ]
      }
    ]
  },
  "art-library-17": {
    "title": "安排就寝提醒",
    "summary": "设置就寝开始和结束时间，以便库罗视频提醒您结束深夜观看。",
    "steps": [
      {
        "title": "打开就寝提醒设置",
        "description": "前往“设置 > 显示与应用 > 提醒我该睡觉了”。",
        "keywords": [
          "就寝提醒",
          "睡眠日程"
        ]
      },
      {
        "title": "设置开始时间并等到视频结束",
        "description": "输入睡眠时间，启用在显示提醒前等待视频结束。",
        "keywords": [
          "等到结束",
          "就寝时间"
        ]
      }
    ]
  },
  "art-library-18": {
    "title": "一次将单个视频添加到多个播放列表",
    "summary": "从单个对话框同时将一个视频分配到喜欢的音乐和动画参考。",
    "steps": [
      {
        "title": "打开保存到播放列表对话框",
        "description": "点击播放器下方的保存，或视频卡片菜单中的选项。",
        "keywords": [
          "多播放列表",
          "复选框"
        ]
      },
      {
        "title": "勾选所有目标播放列表",
        "description": "选择每个想要的播放列表旁边的复选框，然后关闭弹窗。",
        "keywords": [
          "选择播放列表",
          "快速保存"
        ]
      }
    ]
  },
  "art-library-19": {
    "title": "在长观看历史中搜索特定视频",
    "summary": "无需手动滚动数百条记录，即可找到几周前观看的视频。",
    "steps": [
      {
        "title": "打开历史记录并点击搜索历史栏",
        "description": "前往历史记录，点击顶部的搜索观看历史。",
        "keywords": [
          "搜索历史记录",
          "日期筛选"
        ]
      },
      {
        "title": "输入动漫标题或创作者关键词",
        "description": "列表会动态筛选以显示匹配的过去视频。",
        "keywords": [
          "历史关键词",
          "找到视频"
        ]
      }
    ]
  },
  "art-library-20": {
    "title": "将公开播放列表分享到社区和社交媒体",
    "summary": "通过单个干净的播放列表链接，与朋友分享您精选的最佳动漫片头主题列表。",
    "steps": [
      {
        "title": "将播放列表隐私设为公开或不公开",
        "description": "打开播放列表，验证它未设为私密，以便他人可以查看。",
        "keywords": [
          "分享播放列表",
          "公开"
        ]
      },
      {
        "title": "点击播放列表标题中的分享",
        "description": "点击分享图标，复制链接或直接发送到消息应用。",
        "keywords": [
          "复制链接",
          "动漫精选"
        ]
      }
    ]
  },
  "art-library-21": {
    "title": "将另一位创作者的播放列表保存到您的资料库",
    "summary": "关注其他频道的精选播放列表，以便新剧集自动出现在您的资料库中。",
    "steps": [
      {
        "title": "在创作者频道上打开播放列表",
        "description": "在任何频道页上选择播放列表选项卡，打开想要的播放列表。",
        "keywords": [
          "保存外部播放列表",
          "资料库"
        ]
      },
      {
        "title": "点击添加 (+) 保存到资料库",
        "description": "点击“保存播放列表”，使其在您的资料库菜单中保持可访问。",
        "keywords": [
          "资料库",
          "自动更新"
        ]
      }
    ]
  },
  "art-library-22": {
    "title": "修复卡在0%或暂停的离线下载",
    "summary": "如果下载队列尽管连接活动仍停滞，请刷新队列，检查设备存储和无线网络设置。",
    "steps": [
      {
        "title": "检查仅无线网络设置和可用存储",
        "description": "确保仅无线网络未阻止移动数据下载，验证至少500 MB可用空间。",
        "keywords": [
          "停滞队列",
          "下载0%"
        ]
      },
      {
        "title": "暂停并恢复下载队列",
        "description": "点击下载中的停滞项目，选择暂停然后恢复，或删除并重新下载。",
        "keywords": [
          "暂停并恢复",
          "重新下载"
        ]
      }
    ]
  },
  "art-library-23": {
    "title": "使用观看时间卡片跟踪观看活动",
    "summary": "直接从个人资料菜单查看每日和每周总观看时长指标。",
    "steps": [
      {
        "title": "在个人资料选项卡中打开观看时间",
        "description": "打开个人资料选项卡，选择观看时间。",
        "keywords": [
          "观看时间",
          "每日统计"
        ]
      },
      {
        "title": "查看过去7天图表",
        "description": "检查每日平均观看分钟数，从同一屏幕调整休息提醒。",
        "keywords": [
          "每周图表",
          "时间控制"
        ]
      }
    ]
  },
  "art-library-24": {
    "title": "在完全离线时快速访问本地下载",
    "summary": "使用快速快捷方式，即使设备零网络连接，也能到达下载页。",
    "steps": [
      {
        "title": "离线时打开库罗视频",
        "description": "断开连接时，应用会显示离线横幅，带直接到下载的快捷按钮。",
        "keywords": [
          "飞行模式",
          "离线快捷方式"
        ]
      },
      {
        "title": "点击打开下载",
        "description": "选择任何保存的视频，以高清画质和本地字幕立即播放。",
        "keywords": [
          "离线播放",
          "本地字幕"
        ]
      }
    ]
  },
  "art-security-1": {
    "title": "如何启用两步验证 (双重验证) 与一次性密码",
    "summary": "两步验证通过在从新设备登录时要求一次性密码码，保护您的库罗视频账号免受未经授权访问。",
    "prerequisites": "需要验证器应用（谷歌验证器 / Microsoft验证器）或有效的手机号码。",
    "notes": "将紧急备用码保存在安全地方，以防丢失设备访问权限。",
    "steps": [
      {
        "title": "打开隐私与安全菜单",
        "description": "前往“设置 > 账号安全 > 两步验证”。",
        "keywords": [
          "设置",
          "账号安全",
          "两步验证"
        ]
      },
      {
        "title": "关联您的验证器应用",
        "description": "扫描秘密二维码，或在验证器应用中输入设置密钥。",
        "keywords": [
          "秘密二维码",
          "谷歌验证器"
        ]
      },
      {
        "title": "验证您的第一个6位码",
        "description": "输入验证器应用中显示的6位码，以确认账号保护激活。",
        "keywords": [
          "6位一次性密码",
          "确认激活"
        ]
      }
    ]
  },
  "art-security-2": {
    "title": "管理观看历史、搜索历史和播放列表隐私",
    "summary": "库罗视频让您完全控制浏览历史数据，以保持个人动漫观看活动私密。",
    "notes": "清除观看历史会重置主页信息流上的个性化视频推荐。",
    "steps": [
      {
        "title": "打开历史设置",
        "description": "从个人资料打开观看历史，然后点击右上角的选项按钮。",
        "keywords": [
          "观看历史",
          "选项"
        ]
      },
      {
        "title": "暂停或清除历史记录",
        "description": "选择“暂停观看历史”以在不记录条目的情况下观看，或选择“清除全部历史记录”以擦除观看日志。",
        "keywords": [
          "暂停历史记录",
          "清除全部历史记录"
        ]
      }
    ]
  },
  "art-security-3": {
    "title": "管理安卓设备权限（相机、麦克风和存储）",
    "summary": "库罗视频遵循最小权限原则，仅请求特定用户功能严格所需的权限。",
    "notes": "您可以随时撤销可选权限，而不影响库罗视频中的核心动漫视频播放。",
    "steps": [
      {
        "title": "打开应用权限设置",
        "description": "前往库罗视频内的“设置 > 应用权限”，或打开安卓系统设置 > 应用 > 库罗视频 > 权限。",
        "keywords": [
          "应用权限",
          "系统设置"
        ]
      },
      {
        "title": "管理相机和麦克风访问",
        "description": "相机和麦克风权限仅在创作者工作台中录制上传、拍摄个人资料照片或使用语音搜索时需要。",
        "keywords": [
          "相机权限",
          "麦克风权限",
          "创作者工作台"
        ]
      },
      {
        "title": "管理媒体和存储访问",
        "description": "存储访问仅用于保存离线下载和导出用户请求的捕获。",
        "keywords": [
          "存储权限",
          "离线下载"
        ]
      }
    ]
  },
  "art-security-4": {
    "title": "监控和结束其他设备上的活动登录会话",
    "summary": "检查当前登录您账号的每部手机、平板或浏览器，立即撤销不熟悉的设备。",
    "steps": [
      {
        "title": "在设置中打开活动会话列表",
        "description": "前往“设置 > 账号与安全”，滚动到设备与活动会话面板。",
        "keywords": [
          "活动会话",
          "不熟悉设备"
        ]
      },
      {
        "title": "点击任何未识别设备上的退出登录",
        "description": "点击任何可疑设备旁边的退出/删除图标，然后立即更新账号密码。",
        "keywords": [
          "结束会话",
          "更改密码"
        ]
      }
    ]
  },
  "art-security-5": {
    "title": "如果丢失手机，使用双重验证备用码",
    "summary": "即使验证器设备丢失或损坏，也可通过输入一次性8位备用恢复码登录账号。",
    "steps": [
      {
        "title": "在一次性密码屏幕上选择尝试其他方式",
        "description": "在提示输入6位双重验证码时，点击“使用紧急备用码”链接。",
        "keywords": [
          "备用码",
          "丢失一次性密码"
        ]
      },
      {
        "title": "输入一个已保存的备用码",
        "description": "输入未使用的备用码，然后立即在安全设置中生成新的备用码集。",
        "keywords": [
          "紧急码",
          "生成新码"
        ]
      }
    ]
  },
  "art-security-6": {
    "title": "观看时打开隐身模式",
    "summary": "在不留下观看历史、搜索历史或推荐档案痕迹的情况下浏览和观看视频。",
    "steps": [
      {
        "title": "打开账号菜单或个人资料选项卡",
        "description": "点击个人资料头像，选择“打开隐身模式”。",
        "keywords": [
          "隐身模式",
          "私密浏览"
        ]
      },
      {
        "title": "完成后关闭隐身模式",
        "description": "隐身帽图标在活动时保持在顶部栏可见。随时点击它以结束私密会话。",
        "keywords": [
          "无历史痕迹",
          "私密会话"
        ]
      }
    ]
  },
  "art-security-7": {
    "title": "为订阅、喜欢的视频和已保存播放列表设置隐私",
    "summary": "隐藏订阅频道和喜欢的播放列表，以便只有您可以查看。",
    "steps": [
      {
        "title": "在设置中打开隐私与数据",
        "description": "前往“设置 > 隐私与数据”，找到公开可见性开关。",
        "keywords": [
          "订阅隐私",
          "私密播放列表"
        ]
      },
      {
        "title": "启用保持我的列表私密开关",
        "description": "打开“保持所有订阅私密”、“保持喜欢的视频私密”和“保持已保存播放列表私密”。",
        "keywords": [
          "隐私开关",
          "隐藏列表"
        ]
      }
    ]
  },
  "art-security-8": {
    "title": "为家庭观看启用限制模式",
    "summary": "在与孩子或家人共享设备时，筛选成熟主题、强烈暴力和敏感评论。",
    "steps": [
      {
        "title": "前往设置 > 隐私与数据",
        "description": "打开设置，查找限制模式选项。",
        "keywords": [
          "限制模式",
          "家庭安全"
        ]
      },
      {
        "title": "打开限制模式并用个人识别码锁定",
        "description": "打开限制模式开关。您也可以锁定此设置，使其不能随意禁用。",
        "keywords": [
          "内容筛选",
          "个人识别码锁定"
        ]
      }
    ]
  },
  "art-security-9": {
    "title": "仅为语音搜索管理麦克风权限",
    "summary": "库罗视频仅在您按下语音搜索麦克风按钮时激活麦克风，绝不在后台录音。",
    "steps": [
      {
        "title": "在提示时授予麦克风权限",
        "description": "首次点击搜索栏中的麦克风图标时，在安卓权限提示上选择“使用应用时”。",
        "keywords": [
          "麦克风权限",
          "语音搜索"
        ]
      },
      {
        "title": "随时查看或撤销权限",
        "description": "如果之前被拒绝，请在提示中点击“打开应用设置”，或通过“设置 > 隐私”进行。",
        "keywords": [
          "撤销权限",
          "安卓权限"
        ]
      }
    ]
  },
  "art-security-10": {
    "title": "使用安卓照片选择器，无需广泛存储权限",
    "summary": "在选择个人资料头像或截图附件时，库罗视频使用安卓内置照片选择器，以便应用仅访问您选择的图像。",
    "steps": [
      {
        "title": "在个人资料或帮助中心点击图片上传",
        "description": "在编辑时点击个人资料头像，或在支持工单中的截图上传框。",
        "keywords": [
          "照片选择器",
          "媒体隐私"
        ]
      },
      {
        "title": "从安卓系统选择器中选择图片",
        "description": "仅所选照片会与应用共享，无需授予访问整个相册的权限。",
        "keywords": [
          "最小权限",
          "相册安全"
        ]
      }
    ]
  },
  "art-security-11": {
    "title": "处理来自未知位置或设备的登录提醒",
    "summary": "如果收到关于不认识设备的登录安全提醒，请立即采取紧急步骤。",
    "steps": [
      {
        "title": "在安全提醒邮件中点击不是我",
        "description": "打开库罗团队安全提醒邮件，点击“保护我的账号”。",
        "keywords": [
          "可疑登录",
          "保护账号"
        ]
      },
      {
        "title": "撤销所有会话，更改密码并验证双重验证",
        "description": "设置新密码，在设置中结束所有活动设备会话，检查验证器设置。",
        "keywords": [
          "撤销会话",
          "验证双重验证"
        ]
      }
    ]
  },
  "art-security-12": {
    "title": "举报频道冒充或创作者身份盗窃",
    "summary": "举报使用您的频道名称、头像和上传内容来误导观众的虚假账号。",
    "steps": [
      {
        "title": "打开冒充者频道并点击三点菜单",
        "description": "导航到冒充者的频道个人资料，选择“举报用户”。",
        "keywords": [
          "冒充",
          "虚假账号"
        ]
      },
      {
        "title": "选择冒充并包含原始频道链接",
        "description": "包含您的官方频道链接，以便审核员验证所有权并对虚假账号采取行动。",
        "keywords": [
          "验证所有权",
          "冒充举报"
        ]
      }
    ]
  },
  "art-security-13": {
    "title": "请求删除侵犯隐私或人肉搜索的视频",
    "summary": "如果某人的视频未经同意暴露您的敏感个人信息（家庭地址、电话号码或面部），请提交隐私删除请求。",
    "steps": [
      {
        "title": "记录视频链接和违规时间戳",
        "description": "复制视频链接和私人信息出现的精确时间戳范围。",
        "keywords": [
          "反人肉搜索",
          "隐私违规"
        ]
      },
      {
        "title": "通过帮助中心提交隐私投诉",
        "description": "在联系我们表单中选择“安全与隐私”，指定哪些分段必须模糊或删除。",
        "keywords": [
          "删除个人信息",
          "隐私投诉"
        ]
      }
    ]
  },
  "art-security-14": {
    "title": "验证来自库罗团队安全的真实官方邮件",
    "summary": "在点击任何链接之前，确认密码重置消息或账号通知确实源自库罗视频官方域名。",
    "steps": [
      {
        "title": "检查完整发件人地址和SPF/DKIM验证",
        "description": "官方库罗视频邮件始终从已验证域名发送，绝不会要求您的密码。",
        "keywords": [
          "邮件真实性",
          "官方域名"
        ]
      },
      {
        "title": "不确定时检查应用内安全中心",
        "description": "避免点击可疑链接；直接在应用内打开设置以验证账号状态。",
        "keywords": [
          "反钓鱼",
          "账号状态"
        ]
      }
    ]
  },
  "art-security-15": {
    "title": "管理可选区域位置偏好",
    "summary": "位置权限严格可选，仅在您启用区域趋势发现和本地化支付方式时使用。",
    "steps": [
      {
        "title": "在权限设置中查看位置请求",
        "description": "前往“设置 > 隐私与数据 > 应用权限”，检查位置状态。",
        "keywords": [
          "位置权限",
          "区域趋势"
        ]
      },
      {
        "title": "无需定位系统手动选择内容区域",
        "description": "您始终可以在设置中手动选择内容区域，无需授予设备定位系统访问权限。",
        "keywords": [
          "手动区域",
          "无需定位系统"
        ]
      }
    ]
  },
  "art-security-16": {
    "title": "管理本地设备存储 (LocalStorage与索引数据库)",
    "summary": "了解设备上本地存储了哪些数据，以及如何随时清除以实现完全隐私。",
    "steps": [
      {
        "title": "了解本地存储了哪些数据",
        "description": "本地存储保存主题偏好、播放恢复时间戳和个人资料缓存，以便应用离线快速打开。",
        "keywords": [
          "索引数据库",
          "本地数据"
        ]
      },
      {
        "title": "在设置中清除本地浏览数据",
        "description": "打开“设置 > 存储与数据”，选择“清除本地数据”以重置网页视图/浏览器会话存储。",
        "keywords": [
          "清除数据",
          "网页视图"
        ]
      }
    ]
  },
  "art-security-17": {
    "title": "用家长控制保护孩子",
    "summary": "结合限制模式、历史暂停和个人识别码锁定，保持适合儿童的动漫观看安全。",
    "steps": [
      {
        "title": "启用限制模式和设备锁定",
        "description": "前往“设置 > 隐私与数据”，启用限制模式，用设备验证锁定。",
        "keywords": [
          "家长控制",
          "适合儿童"
        ]
      },
      {
        "title": "禁用自动播放并设置每日屏幕限制",
        "description": "关闭自动播放，每30分钟设置休息提醒以管理每日屏幕时间。",
        "keywords": [
          "屏幕时间",
          "每日限制"
        ]
      }
    ]
  },
  "art-security-18": {
    "title": "禁用基于观看历史的个性化广告",
    "summary": "配置隐私设置，以便推广推荐绝不依赖个人搜索或观看历史。",
    "steps": [
      {
        "title": "打开设置 > 隐私与数据",
        "description": "滚动到隐私与数据页上的个性化与分析部分。",
        "keywords": [
          "广告个性化",
          "数据隐私"
        ]
      },
      {
        "title": "关闭推广个性化",
        "description": "关闭开关，仅接收零兴趣跟踪的通用推广。",
        "keywords": [
          "禁用跟踪",
          "隐私"
        ]
      }
    ]
  },
  "art-security-19": {
    "title": "评估创作者视频描述中外部链接的安全性",
    "summary": "每当您点击描述或评论中的潜在风险外部链接时，库罗视频会显示插页警告屏幕。",
    "steps": [
      {
        "title": "在链接确认屏幕上检查目标域名",
        "description": "点击外部链接时，检查库罗视频重定向提示中显示的完整目标域名。",
        "keywords": [
          "外部链接",
          "警告对话框"
        ]
      },
      {
        "title": "如果域名看起来不熟悉或模仿官方网站，请取消",
        "description": "如果目标使用相似拼写或可疑域名扩展，请点击“返回库罗视频”。",
        "keywords": [
          "防止恶意软件",
          "欺骗链接"
        ]
      }
    ]
  },
  "art-security-20": {
    "title": "查看过去30天的账号安全活动日志",
    "summary": "审计过去一个月的密码更改、邮件链接更新和敏感登录事件。",
    "steps": [
      {
        "title": "前往设置 > 账号与安全",
        "description": "在账号与安全选项卡下打开最近安全活动。",
        "keywords": [
          "安全日志",
          "账号审计"
        ]
      },
      {
        "title": "检查时间戳、设备类型和操作",
        "description": "验证每个记录的安全事件都与您自己的操作匹配。",
        "keywords": [
          "安全事件",
          "登录历史"
        ]
      }
    ]
  },
  "art-security-21": {
    "title": "提交官方版权删除通知 (DMCA下架)",
    "summary": "如果原创视频作品被未经授权完整重新上传，权利持有人可提交正式下架通知。",
    "steps": [
      {
        "title": "准备原始所有权证明",
        "description": "记录原始视频链接、侵权重新上传链接和支持版权文档。",
        "keywords": [
          "DMCA下架",
          "版权"
        ]
      },
      {
        "title": "提交版权侵权表单",
        "description": "使用视频上的举报 > 侵犯我的权利 > 版权问题，以便法律团队审核。",
        "keywords": [
          "法律团队",
          "重新上传"
        ]
      }
    ]
  },
  "art-security-22": {
    "title": "保护创作者账号免受劫持",
    "summary": "为拥有大量订阅者和活动库罗币余额的频道遵循高级安全清单。",
    "steps": [
      {
        "title": "要求基于应用的双重验证而不是短信",
        "description": "验证器应用比短信一次性密码更能抵御SIM卡交换攻击。",
        "keywords": [
          "反劫持",
          "验证器应用"
        ]
      },
      {
        "title": "为工作台管理使用单独专用邮箱",
        "description": "绝不要将主要登录邮箱列为频道页上的公开商业咨询邮箱。",
        "keywords": [
          "商业邮箱",
          "创作者安全"
        ]
      }
    ]
  },
  "art-security-23": {
    "title": "自动和手动清除搜索历史",
    "summary": "删除您在库罗视频搜索栏中输入的过去关键词建议。",
    "steps": [
      {
        "title": "点击搜索栏以查看最近查询",
        "description": "点击屏幕顶部的搜索框，长按任何最近关键词以单独删除。",
        "keywords": [
          "搜索历史记录",
          "删除关键词"
        ]
      },
      {
        "title": "在设置中清除全部搜索历史",
        "description": "前往“设置 > 隐私与数据”，点击“清除搜索历史”以立即擦除整个日志。",
        "keywords": [
          "清除搜索",
          "搜索日志"
        ]
      }
    ]
  },
  "art-security-24": {
    "title": "了解库罗视频中的数据加密和连接安全",
    "summary": "所有身份验证流量、库罗币交易和支持消息都使用现代TLS协议加密。",
    "steps": [
      {
        "title": "加密登录与支付会话",
        "description": "密码凭据绝不以明文存储，所有令牌交换都在加密通道上进行。",
        "keywords": [
          "TLS加密",
          "密码哈希"
        ]
      },
      {
        "title": "保持应用版本最新",
        "description": "保持库罗视频更新，以接收最新安全证书续订和系统补丁。",
        "keywords": [
          "安全补丁",
          "最新版本"
        ]
      }
    ]
  },
  "art-security-25": {
    "title": "管理安卓应用通知和系统提醒通道",
    "summary": "在安卓13+上配置POST_NOTIFICATIONS，以便仅接收对您重要的通知通道。",
    "steps": [
      {
        "title": "打开库罗视频的安卓通知设置",
        "description": "打开设备设置 > 应用 > 库罗视频 > 通知。",
        "keywords": [
          "安卓通知",
          "通知通道"
        ]
      },
      {
        "title": "关闭不需要的通道",
        "description": "独立切换订阅上传、评论回复或安全提醒等通道。",
        "keywords": [
          "通知类别",
          "安卓13+"
        ]
      }
    ]
  },
  "art-security-26": {
    "title": "举报技术安全漏洞（负责任披露）",
    "summary": "发现隐私缺口或安全错误的安全研究人员或用户可负责任地向库罗团队报告。",
    "steps": [
      {
        "title": "安全地记录复现步骤",
        "description": "记录技术发现，不访问或更改其他用户数据，也不运行激进负载测试。",
        "keywords": [
          "漏洞赏金",
          "安全漏洞"
        ]
      },
      {
        "title": "在安全与隐私下提交报告",
        "description": "通过帮助中心 > 联系我们发送完整详情，以便安全团队及时调查。",
        "keywords": [
          "安全团队",
          "负责任披露"
        ]
      }
    ]
  },
  "art-search-1": {
    "title": "用特定关键词查找动漫标题、原声带与创作者的技巧",
    "summary": "使用库罗视频的智能搜索栏，按歌曲标题、角色名、声优或创作者频道定位视频。",
    "steps": [
      {
        "title": "点击顶部标题栏中的放大镜",
        "description": "在库罗视频搜索栏中输入动漫标题或创作者名称，并从即时建议中选择。",
        "keywords": [
          "搜索库罗视频",
          "关键词"
        ]
      },
      {
        "title": "用引号进行精确短语匹配",
        "description": "用双引号包裹短语（例如 \"Opening 60帧/秒\"），以查找精确的词序。",
        "keywords": [
          "精确短语",
          "搜索运算符"
        ]
      }
    ]
  },
  "art-search-2": {
    "title": "使用英语和印尼语语音搜索",
    "summary": "通过内置安卓语音识别说出标题，即可免提查找喜爱的动漫视频。",
    "prerequisites": "已授予麦克风权限并已启用谷歌语音识别。",
    "steps": [
      {
        "title": "点击搜索栏旁边的麦克风图标",
        "description": "点击麦克风图标以启动塔科的收听指示器。",
        "keywords": [
          "语音搜索",
          "麦克风图标"
        ]
      },
      {
        "title": "清晰说出你的关键词",
        "description": "大声说出动漫标题或创作者名称。实时转录会自动填充搜索结果。",
        "keywords": [
          "语音转录",
          "实时"
        ]
      }
    ]
  },
  "art-search-3": {
    "title": "按类别、时长和 60帧/秒画质筛选搜索结果",
    "summary": "将搜索结果缩小为完整视频、短视频短片，或已验证的 60帧/秒与 4K 上传。",
    "steps": [
      {
        "title": "在搜索结果上打开筛选面板",
        "description": "运行搜索后，点击搜索栏下方的“筛选”。",
        "keywords": [
          "搜索筛选",
          "60帧/秒"
        ]
      },
      {
        "title": "应用组合条件",
        "description": "选择上传日期（本周/本月）、类型（视频/频道/播放列表）以及高清/60帧/秒徽章。",
        "keywords": [
          "上传日期",
          "筛选条件"
        ]
      }
    ]
  },
  "art-search-4": {
    "title": "用 @handle 搜索直接查找频道",
    "summary": "输入 @ 加创作者 handle，即可在顶部看到其官方频道卡片。",
    "steps": [
      {
        "title": "以 @ 开始搜索",
        "description": "例如在搜索栏中输入 @kuroteam 或 @creator_name。",
        "keywords": [
          "@handle 搜索",
          "官方频道"
        ]
      },
      {
        "title": "点击顶部的频道卡片",
        "description": "匹配的频道卡片会首先出现，带有订阅者数量和“订阅”按钮。",
        "keywords": [
          "频道卡片",
          "置顶结果"
        ]
      }
    ]
  },
  "art-search-5": {
    "title": "通过社区热门 #话题标签探索内容",
    "summary": "点击标题上方或简介中的蓝色话题标签，即可浏览匹配动漫主题的精选动态。",
    "steps": [
      {
        "title": "在观看或搜索页面点击话题标签",
        "description": "点击视频播放器下方的 #AnimeMV、#Sakuga 或 #库罗短视频等标签。",
        "keywords": [
          "#标签",
          "话题标签"
        ]
      },
      {
        "title": "探索精选话题标签页面",
        "description": "话题标签页面会展示使用该标签的最热门和最新上传。",
        "keywords": [
          "标签精选",
          "热门"
        ]
      }
    ]
  },
  "art-search-6": {
    "title": "在应用菜单中认识互动吉祥物塔科",
    "summary": "塔科是可爱的迷你蓝色章鱼，是库罗视频的官方吉祥物，拥有 12 种动画表情和音效。",
    "steps": [
      {
        "title": "点击顶部栏或导航抽屉中的塔科",
        "description": "点击顶部栏中的塔科，或点击导航抽屉中吉祥物舞台上的塔科。",
        "keywords": [
          "塔科吉祥物",
          "12 种表情"
        ]
      },
      {
        "title": "循环表情与趣味音效",
        "description": "每次点击都会循环播放开心、眨眼、喜爱、兴奋等动画反应。",
        "keywords": [
          "塔科动画",
          "吉祥物音效"
        ]
      }
    ]
  },
  "art-search-7": {
    "title": "关闭塔科吉祥物动画以节省电量",
    "summary": "如果你希望菜单界面保持静态、没有吉祥物动作，只需一键关闭塔科动画。",
    "steps": [
      {
        "title": "打开“设置 > 显示与应用”",
        "description": "打开“设置”，进入“显示与应用”。",
        "keywords": [
          "吉祥物动画",
          "节省电量"
        ]
      },
      {
        "title": "切换吉祥物动画",
        "description": "根据你的视觉偏好，随时开启或关闭吉祥物动画。",
        "keywords": [
          "动画开关",
          "显示偏好"
        ]
      }
    ]
  },
  "art-search-8": {
    "title": "使用首页分类标签快速切换主题",
    "summary": "首页顶部的分类栏可让你立即将动态筛选为动漫音乐视频、游戏、音乐翻唱或视频日志。",
    "steps": [
      {
        "title": "滚动首页顶部的分类栏",
        "description": "在首页横向滑动“全部、动漫音乐视频、游戏、音乐翻唱、教程”等标签。",
        "keywords": [
          "分类标签",
          "首页动态"
        ]
      },
      {
        "title": "点击你想要的分类",
        "description": "视频动态会立即更新；点击“全部”可回到混合首页动态。",
        "keywords": [
          "首页筛选",
          "动漫音乐视频"
        ]
      }
    ]
  },
  "art-search-9": {
    "title": "用“不感兴趣”隐藏不想要的视频",
    "summary": "当你不喜欢某个推荐主题时，告诉首页推荐，让未来的推荐更精准。",
    "steps": [
      {
        "title": "点击首页视频卡片上的三个点",
        "description": "打开你想从首页移除的任意视频卡片上的三点菜单。",
        "keywords": [
          "不感兴趣",
          "首页动态"
        ]
      },
      {
        "title": "选择“不感兴趣”及可选原因",
        "description": "视频会立即消失，你还可以提供“已看过”或“不是我的兴趣”等反馈。",
        "keywords": [
          "推荐原因",
          "调整动态"
        ]
      }
    ]
  },
  "art-search-10": {
    "title": "停止来自特定频道的推荐",
    "summary": "如果某个未关注频道一直出现在推荐中，可以轻松屏蔽其推荐。",
    "steps": [
      {
        "title": "打开该频道任意视频上的三个点",
        "description": "点击首页或“接下来播放”中该频道卡片上的三点图标。",
        "keywords": [
          "不推荐",
          "屏蔽频道"
        ]
      },
      {
        "title": "选择“不推荐此频道”",
        "description": "除非你主动搜索，否则该频道的视频将不再出现在首页推荐中。",
        "keywords": [
          "干净动态",
          "偏好设置"
        ]
      }
    ]
  },
  "art-search-11": {
    "title": "库罗视频首页推荐的工作原理及如何重置",
    "summary": "了解哪些信号会影响你的首页动态，以及如何从头重置推荐画像。",
    "steps": [
      {
        "title": "了解关键推荐信号",
        "description": "推荐会反映观看历史、已订阅频道、观看完成率和点赞的视频。",
        "keywords": [
          "首页算法",
          "兴趣信号"
        ]
      },
      {
        "title": "通过清除历史记录重置推荐",
        "description": "打开“设置 > 隐私与数据”，清除“观看与搜索历史记录”以重新开始。",
        "keywords": [
          "重置算法",
          "刷新动态"
        ]
      }
    ]
  },
  "art-search-12": {
    "title": "启用并自定义有机发光二极管屏幕深色主题 (#00040C)",
    "summary": "库罗视频提供深邃的有机发光二极管屏幕深色主题，搭配青色强调色 (#2596be)，夜间观看更舒适，还能节省 AMOLED 屏幕电量。",
    "steps": [
      {
        "title": "在显示设置中打开主题",
        "description": "前往“设置 > 显示与应用 > 应用主题”。",
        "keywords": [
          "有机发光二极管屏幕深色主题",
          "AMOLED"
        ]
      },
      {
        "title": "选择深色、浅色或跟随系统",
        "description": "选择深色模式，即可在兼容屏幕上获得超深的 #00040C 有机发光二极管屏幕对比度。",
        "keywords": [
          "深色模式",
          "舒适对比度"
        ]
      }
    ]
  },
  "art-search-13": {
    "title": "配合安卓 TalkBack 屏幕阅读器使用库罗视频",
    "summary": "所有导航项、操作图标和视频卡片都带有描述性标签，方便安卓屏幕阅读器用户使用。",
    "steps": [
      {
        "title": "在安卓无障碍设置中启用 TalkBack",
        "description": "在设备系统无障碍设置中开启安卓屏幕阅读器。",
        "keywords": [
          "TalkBack",
          "无障碍"
        ]
      },
      {
        "title": "左右滑动以导航交互控件",
        "description": "TalkBack 会播报视频标题、时长、频道名称和播放器控件功能。",
        "keywords": [
          "屏幕阅读器",
          "语音导航"
        ]
      }
    ]
  },
  "art-search-14": {
    "title": "调整系统与应用内字体缩放以便更轻松阅读",
    "summary": "库罗视频遵循系统字体缩放，并提供专门的字幕大小设置，让阅读毫不费力。",
    "steps": [
      {
        "title": "在设备显示设置中调整字体大小",
        "description": "打开“安卓设置 > 显示 > 字体大小与样式”以缩放界面文字。",
        "keywords": [
          "字体缩放",
          "易读性"
        ]
      },
      {
        "title": "单独缩放播放器字幕",
        "description": "在播放器中点击“齿轮 > 字幕 > 字体大小”，可单独调整字幕大小。",
        "keywords": [
          "字幕大小",
          "大字体"
        ]
      }
    ]
  },
  "art-search-15": {
    "title": "用音乐模式播放翻唱歌曲与动漫原声带",
    "summary": "音乐与翻唱视频带有音符徽章，支持连续播放列表和后台收听。",
    "steps": [
      {
        "title": "在首页选择“音乐 / 翻唱与混音”",
        "description": "点击首页顶部的“翻唱与混音”标签，或搜索你喜欢的动漫歌曲。",
        "keywords": [
          "音乐模式",
          "翻唱与混音"
        ]
      },
      {
        "title": "启用后台播放或循环",
        "description": "按顺序排队播放音乐视频，或开启后台音频，在使用其他应用时继续收听。",
        "keywords": [
          "动漫歌曲",
          "音乐播放列表"
        ]
      }
    ]
  },
  "art-search-16": {
    "title": "通过精选与热门发现新动漫发布",
    "summary": "跟上新鲜的作画片段、每周热门动画音乐视频和社区热门讨论。",
    "steps": [
      {
        "title": "查看首页顶部的精选视频",
        "description": "打开首页，浏览按视觉质量和上升热度精选的精选视频。",
        "keywords": [
          "精选视频",
          "热门动漫"
        ]
      },
      {
        "title": "探索分类热门",
        "description": "使用分类标签查看音乐、游戏和动漫音乐视频中的热门精选。",
        "keywords": [
          "热门榜单",
          "探索"
        ]
      }
    ]
  },
  "art-search-17": {
    "title": "在平板和折叠屏上使用自适应导航布局",
    "summary": "在宽屏、平板和折叠屏上，库罗视频会自动将底部导航适配为侧边导航栏。",
    "steps": [
      {
        "title": "旋转平板或展开折叠屏设备",
        "description": "一旦屏幕宽度超过平板断点，主导航会干净地移动到左边缘。",
        "keywords": [
          "平板布局",
          "折叠屏"
        ]
      },
      {
        "title": "折叠或展开侧边栏以适配",
        "description": "点击左上角菜单图标，可展开侧边栏标签或将其收起为图标。",
        "keywords": [
          "紧凑侧边栏",
          "大屏幕"
        ]
      }
    ]
  },
  "art-search-18": {
    "title": "配置内容语言与地区推荐偏好",
    "summary": "当你希望热门动态针对印尼、日本或全球创作者定制时，可调整内容地区。",
    "steps": [
      {
        "title": "打开“设置 > 显示与应用”",
        "description": "在“显示与应用”设置中滚动到“位置与内容语言”。",
        "keywords": [
          "内容地区",
          "日本创作者"
        ]
      },
      {
        "title": "选择你偏好的热门地区",
        "description": "选择印尼、日本或全球，让首页动态反映你选择的地区。",
        "keywords": [
          "印尼",
          "全球"
        ]
      }
    ]
  },
  "art-search-19": {
    "title": "使用快速搜索建议与热门关键词",
    "summary": "只需输入一两个词，自动完成就会建议匹配的动漫系列和热门话题。",
    "steps": [
      {
        "title": "开始在库罗视频搜索栏中输入",
        "description": "在点击搜索前，先输入动漫标题的前几个字母。",
        "keywords": [
          "搜索建议",
          "自动完成"
        ]
      },
      {
        "title": "点击建议或使用优化箭头",
        "description": "点击任意建议可立即搜索，或点击箭头图标进一步优化。",
        "keywords": [
          "优化查询",
          "快速搜索"
        ]
      }
    ]
  },
  "art-search-20": {
    "title": "禁用基于过往历史的搜索建议",
    "summary": "在共享屏幕上保持搜索栏干净，可暂停过往关键词历史存储。",
    "steps": [
      {
        "title": "前往“设置 > 隐私与数据”",
        "description": "打开“隐私与数据”，滚动到“搜索历史记录”设置。",
        "keywords": [
          "暂停搜索历史",
          "干净搜索栏"
        ]
      },
      {
        "title": "启用“暂停搜索历史”",
        "description": "开启“暂停搜索历史”，未来的查询将不会被保存为建议。",
        "keywords": [
          "搜索隐私",
          "暂停"
        ]
      }
    ]
  },
  "art-search-21": {
    "title": "在观看页面启用无干扰专注模式",
    "summary": "在沉浸于精彩剧集时，暂时隐藏侧边推荐和评论。",
    "steps": [
      {
        "title": "在播放器中选择剧场模式或全屏",
        "description": "点击“剧场模式”以突出宽幅视频视口。",
        "keywords": [
          "专注模式",
          "无干扰"
        ]
      },
      {
        "title": "如有需要，暂时关闭弹幕",
        "description": "点击弹幕开关，可在关键情感场景中清除浮动文字。",
        "keywords": [
          "隐藏弹幕",
          "电影模式"
        ]
      }
    ]
  },
  "art-search-22": {
    "title": "了解视频卡片上的验证徽章与音乐标签",
    "summary": "了解验证对勾、音符徽章和 60帧/秒/直播标签在视频卡片上的含义。",
    "steps": [
      {
        "title": "识别蓝色对勾与音符徽章",
        "description": "蓝色对勾表示官方验证频道，音符则表示官方艺人发布。",
        "keywords": [
          "验证徽章",
          "音乐标签"
        ]
      },
      {
        "title": "查看缩略图上的分辨率与时长徽章",
        "description": "缩略图右下角会显示总时长，直播时则显示红色直播。",
        "keywords": [
          "直播徽章",
          "视频时长"
        ]
      }
    ]
  },
  "art-search-23": {
    "title": "在视频卡片上使用长按快捷操作",
    "summary": "在首页任意视频卡片上按住，即可更快保存到“稍后观看”或复制链接。",
    "steps": [
      {
        "title": "按住任意视频卡片 1 秒",
        "description": "在首页或搜索动态中，按住标题或缩略图。",
        "keywords": [
          "长按",
          "上下文菜单"
        ]
      },
      {
        "title": "从菜单中选择快捷操作",
        "description": "选择“保存到稍后观看、添加到队列、保存到播放列表或分享”。",
        "keywords": [
          "快捷操作",
          "队列"
        ]
      }
    ]
  },
  "art-search-24": {
    "title": "举报不当搜索结果或自动完成预测",
    "summary": "通过举报误导性或违反政策的自动完成预测，帮助保持搜索干净。",
    "steps": [
      {
        "title": "长按有问题的搜索建议",
        "description": "在自动完成建议中，按住不当的预测行。",
        "keywords": [
          "举报预测",
          "自动完成"
        ]
      },
      {
        "title": "选择“举报搜索预测”",
        "description": "选择举报原因并提交，以便搜索质量团队审核并过滤。",
        "keywords": [
          "搜索质量",
          "过滤建议"
        ]
      }
    ]
  },
  "art-technical-1": {
    "title": "排查视频缓冲、卡顿或播放缓慢",
    "summary": "卡顿或缓冲通常由网络带宽波动、累积的应用缓存，或超出连接速度的视频分辨率引起。",
    "notes": "如果所有视频都持续缓冲，请检查设备省电模式是否正在限制图形处理器性能。",
    "steps": [
      {
        "title": "检查网络信号稳定性",
        "description": "确保无线网络或 4G/5G 信号稳定。你可以打开其他页面测试，确认数据连接可用。",
        "keywords": [
          "网络稳定性",
          "无线网络",
          "4G/5G 信号"
        ]
      },
      {
        "title": "暂时降低视频分辨率",
        "description": "点击播放器上的齿轮图标，将分辨率从 1080p 60帧/秒降到 720p 或 480p，以减轻数据加载负担。",
        "keywords": [
          "齿轮图标",
          "720p 分辨率",
          "480p 分辨率"
        ]
      },
      {
        "title": "重新加载播放器会话",
        "description": "下拉屏幕刷新页面，或关闭播放器并重新打开视频。",
        "keywords": [
          "刷新页面",
          "重新加载"
        ]
      }
    ]
  },
  "art-technical-2": {
    "title": "修复无声或音画不同步",
    "summary": "无声播放或音频比角色口型慢几秒，可以通过几个快速音频校准步骤解决。",
    "notes": "库罗视频的开场序列使用与设备音频硬件直接集成的高清立体声音频。",
    "steps": [
      {
        "title": "检查物理媒体音量",
        "description": "按下手机的物理音量加键。确保媒体滑块高于 50%，且未被静音或被勿扰模式静音。",
        "keywords": [
          "音量加",
          "媒体滑块",
          "静音模式"
        ]
      },
      {
        "title": "检查蓝牙音频设备连接",
        "description": "如果使用无线耳机或音箱，请确保启用低延迟编解码器（AAC/aptX），以最大限度减少蓝牙音频延迟。",
        "keywords": [
          "蓝牙耳机",
          "低延迟",
          "AAC 编解码器"
        ]
      },
      {
        "title": "重新同步视频播放器",
        "description": "双击屏幕左侧快退 5 秒，以重新对齐音频与视频解码器。",
        "keywords": [
          "快退 5 秒",
          "音频解码器"
        ]
      }
    ]
  },
  "art-technical-3": {
    "title": "如何清除应用缓存并更新库罗视频版本",
    "summary": "定期清除临时缓存文件，可让库罗视频保持轻量、流畅，且没有界面故障。",
    "notes": "清除缓存绝不会删除你的账号或“稍后观看”队列。",
    "steps": [
      {
        "title": "打开库罗视频设置",
        "description": "从应用导航侧边栏打开“设置”。",
        "keywords": [
          "设置",
          "应用缓存"
        ]
      },
      {
        "title": "选择“清除缓存”选项",
        "description": "滚动到“存储与数据”，点击“清除应用缓存”。临时文件和缩略图会被移除，不会删除离线下载。",
        "keywords": [
          "清除缓存",
          "存储与数据",
          "临时文件"
        ]
      },
      {
        "title": "检查最新版本更新",
        "description": "在“关于库罗视频”下点击“检查更新”，确认你正在运行包含最新错误修复和 60帧/秒稳定性改进的版本。",
        "keywords": [
          "关于库罗视频",
          "检查更新",
          "60帧/秒稳定性"
        ]
      }
    ]
  },
  "art-technical-4": {
    "title": "修复有声音但视频黑屏",
    "summary": "画面黑屏但音频正常，通常由硬件视频解码器初始化故障或画中画窗口切换引起。",
    "steps": [
      {
        "title": "切换分辨率一步以重置解码器",
        "description": "点击“齿轮图标 > 视频质量”，选择不同分辨率（例如从 1080p 切换到 720p），然后再切换回来。",
        "keywords": [
          "黑屏",
          "解码器重置"
        ]
      },
      {
        "title": "更新安卓系统网页视图并重启应用",
        "description": "确保安卓系统网页视图为最新版本，然后从最近应用中滑动关闭库罗视频并重新启动。",
        "keywords": [
          "系统网页视图",
          "重启应用"
        ]
      }
    ]
  },
  "art-technical-5": {
    "title": "处理应用意外崩溃（强制关闭）",
    "summary": "通过释放后台内存并清除损坏的网页视图缓存文件，防止突然崩溃。",
    "steps": [
      {
        "title": "关闭占用大的后台应用",
        "description": "在播放 4K 60帧/秒视频流之前，留出足够的可用内存和至少 1 GB 的可用内部存储。",
        "keywords": [
          "强制关闭",
          "设备内存"
        ]
      },
      {
        "title": "在安卓设置中清除应用缓存",
        "description": "前往“设备设置 > 应用 > 库罗视频 > 存储 > 清除缓存”（如果有离线下载，请勿选择“清除数据”）。",
        "keywords": [
          "安卓清除缓存",
          "稳定性"
        ]
      }
    ]
  },
  "art-technical-6": {
    "title": "修复全屏未自动旋转为横屏",
    "summary": "如果点击全屏或倾斜手机后仍未切换方向，请检查安卓系统旋转锁定。",
    "steps": [
      {
        "title": "在安卓快捷设置中检查自动旋转开关",
        "description": "下拉状态栏，确认“自动旋转”已开启。",
        "keywords": [
          "自动旋转",
          "全屏"
        ]
      },
      {
        "title": "手动点击全屏框图标",
        "description": "点击播放器右下角的角括号全屏图标，可强制横屏，无需依赖陀螺仪。",
        "keywords": [
          "横屏方向",
          "陀螺仪传感器"
        ]
      }
    ]
  },
  "art-technical-7": {
    "title": "将手机物理音量键与库罗视频播放器滑块同步",
    "summary": "库罗视频集成了硬件 AudioManager 事件，因此按下手机侧边音量键时，会与播放器内音量条保持同步。",
    "steps": [
      {
        "title": "确保音量键控制媒体流",
        "description": "在库罗视频播放器内，音量加/减键会自动控制安卓媒体音频流。",
        "keywords": [
          "物理音量",
          "媒体流"
        ]
      },
      {
        "title": "检查勿扰模式或安全音量限制",
        "description": "如果音量超过 70% 后不再增大，请检查安卓“安全耳机音量限制”警告提示。",
        "keywords": [
          "音量限制",
          "同步"
        ]
      }
    ]
  },
  "art-technical-8": {
    "title": "处理应用打开启动动画卡顿或缓慢",
    "summary": "KuropeningH/KuropeningV 启动介绍会根据屏幕方向自动适配，并有 7.5 秒安全超时。",
    "steps": [
      {
        "title": "等待自动过渡到首页",
        "description": "如果启动时中央处理器负载较高，应用会在几秒后自动跳过介绍进入首页。",
        "keywords": [
          "应用介绍",
          "首页过渡"
        ]
      },
      {
        "title": "在最初 3 秒内保持设备方向稳定",
        "description": "在开场动画期间避免反复旋转设备，以免原生播放器重新加载资源。",
        "keywords": [
          "初始方向",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-technical-9": {
    "title": "解决视频上传卡在某个百分比",
    "summary": "恢复因网络切换或设备休眠而中断的大型视频上传。",
    "steps": [
      {
        "title": "上传时暂时保持屏幕常亮 / 取消电池限制",
        "description": "在上传超过 1 GB 的文件时，保持屏幕亮起，或将库罗视频排除在后台电池节流之外。",
        "keywords": [
          "上传卡住",
          "电池"
        ]
      },
      {
        "title": "从创作者工作台草稿中恢复",
        "description": "在工作台中重新选择同一视频文件；受支持时，上传会自动从上次完成的片段恢复。",
        "keywords": [
          "恢复上传",
          "工作台草稿"
        ]
      }
    ]
  },
  "art-technical-10": {
    "title": "修复首页缩略图和频道头像加载失败",
    "summary": "通过检查域名系统过滤器并刷新图片缓存，修复灰色占位框或损坏的图片图标。",
    "steps": [
      {
        "title": "检查专用域名系统或广告拦截器是否拦截资源",
        "description": "过于激进的域名系统规则可能会拦截外部图片 CDN。尝试暂时关闭自定义专用域名系统。",
        "keywords": [
          "缺失缩略图",
          "专用域名系统"
        ]
      },
      {
        "title": "下拉首页重新加载",
        "description": "下拉刷新，或在“设置 > 存储与数据”下清除图片缓存。",
        "keywords": [
          "下拉刷新",
          "图片缓存"
        ]
      }
    ]
  },
  "art-technical-11": {
    "title": "减少观看 60帧/秒动漫时的电池消耗",
    "summary": "60帧/秒和 4K 解码需要更高的图形处理器吞吐量；按照这些提示，在长时间观看时节省电量。",
    "steps": [
      {
        "title": "电量低于 25% 时使用 720p 或标准 1080p",
        "description": "从 4K 降到 1080p 或 720p，可大幅降低硬件视频解码功耗。",
        "keywords": [
          "节省电量",
          "60帧/秒"
        ]
      },
      {
        "title": "使用有机发光二极管屏幕深色主题和适中亮度",
        "description": "#00040C 深色主题会关闭黑色有机发光二极管屏幕像素，让手机运行更凉爽。",
        "keywords": [
          "有机发光二极管屏幕屏幕",
          "设备温度"
        ]
      }
    ]
  },
  "art-technical-12": {
    "title": "防止直播或 4K 播放时手机过热",
    "summary": "防止长时间观看时因设备热量积聚导致的热节流和掉帧。",
    "steps": [
      {
        "title": "取下厚手机壳，观看时避免快充",
        "description": "快充与 60帧/秒视频流同时进行，会大幅增加电池热量。",
        "keywords": [
          "过热",
          "热节流"
        ]
      },
      {
        "title": "关闭氛围模式并降到 720p60",
        "description": "让手机冷却 5 分钟，或通过禁用额外视觉着色器降低图形处理器工作负载。",
        "keywords": [
          "降低图形处理器负载",
          "720p60"
        ]
      }
    ]
  },
  "art-technical-13": {
    "title": "修复真无线耳机和耳机的蓝牙音频延迟",
    "summary": "如果无线耳机上的音频比视频慢一小段时间，请在音频设备上启用低延迟模式。",
    "steps": [
      {
        "title": "在耳机应用中开启游戏 / 低延迟模式",
        "description": "大多数现代真无线耳机都包含游戏模式，可将蓝牙延迟从约 250ms 降到 60ms 以下。",
        "keywords": [
          "蓝牙真无线",
          "游戏模式"
        ]
      },
      {
        "title": "如有需要，在安卓设置中切换音频编解码器",
        "description": "在受支持时使用 AAC 或 aptX Adaptive 编解码器，并减少 2.4GHz 无线干扰。",
        "keywords": [
          "AAC 编解码器",
          "aptX"
        ]
      }
    ]
  },
  "art-technical-14": {
    "title": "针对刘海屏、挖孔屏与全面屏调整显示适配",
    "summary": "库罗视频全面支持安卓全面屏边距，因此状态栏和导航手势永远不会遮挡交互控件。",
    "steps": [
      {
        "title": "如果摄像头开孔遮挡字幕，使用原生 16:9 适配",
        "description": "在全屏播放时向内捏合，将视频放回远离前置摄像头开孔的安全边距内。",
        "keywords": [
          "摄像头开孔",
          "全面屏"
        ]
      },
      {
        "title": "检查安卓全屏应用开孔设置",
        "description": "在“安卓设置 > 显示 > 摄像头开孔 / 全屏应用”下，确保库罗视频设置为“自动”。",
        "keywords": [
          "挖孔",
          "状态栏"
        ]
      }
    ]
  },
  "art-technical-15": {
    "title": "在分屏和多窗口模式下使用库罗视频",
    "summary": "在安卓上，在屏幕上半部分观看动漫，同时在下半部分记笔记或回复消息。",
    "steps": [
      {
        "title": "打开最近应用并点击库罗视频应用图标",
        "description": "在安卓最近应用切换器中，点击其预览卡片上方的库罗视频图标。",
        "keywords": [
          "分屏",
          "多窗口"
        ]
      },
      {
        "title": "选择分屏并挑选第二个应用",
        "description": "库罗视频的响应式界面会自动适配较窄的容器尺寸。",
        "keywords": [
          "响应式布局",
          "多任务"
        ]
      }
    ]
  },
  "art-technical-16": {
    "title": "修复虚拟键盘遮挡评论或弹幕输入框",
    "summary": "如果输入时屏幕键盘遮挡评论输入框，请调整滚动焦点或暂时切换方向。",
    "steps": [
      {
        "title": "输入前将评论抽屉稍微向上滚动",
        "description": "点击评论框，让视口将输入框干净地滚动到软键盘上方。",
        "keywords": [
          "软键盘",
          "评论框"
        ]
      },
      {
        "title": "写长评论时使用竖屏模式",
        "description": "竖着拿手机写较长的回复，可在键盘上方获得最大的阅读空间。",
        "keywords": [
          "竖屏模式",
          "输入"
        ]
      }
    ]
  },
  "art-technical-17": {
    "title": "排查播放器错误消息或不支持格式警告",
    "summary": "解决因媒体流令牌过期或连接突然中断引起的播放错误。",
    "steps": [
      {
        "title": "点击播放器错误覆盖层上的“重试”",
        "description": "点击播放器中央的“重新加载”，以请求新的有效流链接。",
        "keywords": [
          "播放器错误",
          "重新加载"
        ]
      },
      {
        "title": "检查安卓系统日期与时间",
        "description": "设备时钟不同步可能导致 HTTPS 流证书检查失败。",
        "keywords": [
          "自动时间",
          "HTTPS 证书"
        ]
      }
    ]
  },
  "art-technical-18": {
    "title": "修复新上传推送通知延迟",
    "summary": "确保安卓电池优化没有让库罗视频的后台通知监听器休眠。",
    "steps": [
      {
        "title": "将库罗视频电池用量设为“不受限制”",
        "description": "打开“设备设置 > 应用 > 库罗视频 > 电池”，选择“不受限制”。",
        "keywords": [
          "通知延迟",
          "不受限制电池"
        ]
      },
      {
        "title": "允许后台数据使用",
        "description": "确认系统省流量模式没有拦截库罗视频的后台网络数据。",
        "keywords": [
          "后台数据",
          "推送通知"
        ]
      }
    ]
  },
  "art-technical-19": {
    "title": "流媒体播放时检查虚拟专用网络、代理与专用域名系统兼容性",
    "summary": "距离较远的虚拟专用网络隧道可能会限制 60帧/秒流媒体吞吐量或触发额外的安全验证。",
    "steps": [
      {
        "title": "严重缓冲时暂时暂停虚拟专用网络",
        "description": "通过本地 ISP 直接连接，以到达最近的低延迟 CDN 边缘服务器。",
        "keywords": [
          "虚拟专用网络",
          "最近 CDN"
        ]
      },
      {
        "title": "如果必须使用虚拟专用网络，请使用分流",
        "description": "在虚拟专用网络应用的分流列表中绕过库罗视频，让视频流以全速运行。",
        "keywords": [
          "分流",
          "全速"
        ]
      }
    ]
  },
  "art-technical-20": {
    "title": "修复旧图形处理器上的视觉故障或界面卡顿",
    "summary": "优化预算型或较旧安卓硬件上的滚动与动画流畅度。",
    "steps": [
      {
        "title": "关闭吉祥物动画并减少动态效果",
        "description": "打开“设置 > 外观与应用”，禁用塔科吉祥物动画 / 减少动态效果，以减轻界面渲染负担。",
        "keywords": [
          "视觉故障",
          "旧图形处理器"
        ]
      },
      {
        "title": "从 Play 商店更新安卓系统网页视图",
        "description": "更新网页视图可安装最新的 Chromium 硬件加速修复。",
        "keywords": [
          "更新网页视图",
          "硬件加速"
        ]
      }
    ]
  },
  "art-technical-21": {
    "title": "导航时出现空白屏时恢复应用",
    "summary": "当页面模块加载失败时，使用内置的“重新加载”按钮或错误边界恢复。",
    "steps": [
      {
        "title": "点击恢复覆盖层上的“重新加载”",
        "description": "每个视图都受 ErrorBoundary 保护，提供“重试”和“回到首页”恢复操作。",
        "keywords": [
          "空白屏",
          "ErrorBoundary"
        ]
      },
      {
        "title": "从最近应用关闭应用并重新启动",
        "description": "关闭并重新打开会生成新的网页视图渲染进程。",
        "keywords": [
          "新渲染进程",
          "最近应用"
        ]
      }
    ]
  },
  "art-technical-22": {
    "title": "最低安卓系统要求与设备规格",
    "summary": "检查你的手机或平板是否满足流畅 60帧/秒播放、语音搜索和库罗短视频的基线要求。",
    "steps": [
      {
        "title": "验证最低安卓版本（安卓 7.0 / 应用程序接口 24）",
        "description": "库罗视频支持安卓 7.0 Nougat 及更新版本，在安卓 10 至安卓 16 上性能最佳。",
        "keywords": [
          "安卓 7.0",
          "应用程序接口 24"
        ]
      },
      {
        "title": "确保足够的内存与可用存储",
        "description": "建议至少 3 GB 内存和 500 MB 可用存储，用于缓存和离线下载。",
        "keywords": [
          "3 GB 内存",
          "最低规格"
        ]
      }
    ]
  },
  "art-technical-23": {
    "title": "排查帮助中心截图附件上传问题",
    "summary": "如果截图在“联系我们”表单中附加失败，请验证图片格式和 5 MB 文件大小限制。",
    "steps": [
      {
        "title": "使用 PNG、JPG 或 WebP 图片格式",
        "description": "在帮助中心截图选择器中，避免选择 RAW 相机文件或 PDF。",
        "keywords": [
          "截图附件",
          "5MB 限制"
        ]
      },
      {
        "title": "调整大于 5 MB 的图片大小或裁剪",
        "description": "标准手机截图通常为 300 KB–2 MB；如果过大，请裁剪到相关区域。",
        "keywords": [
          "压缩图片",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-technical-24": {
    "title": "使用安卓返回键关闭弹窗和抽屉",
    "summary": "按下安卓返回键或边缘手势，可干净地退出全屏模式、关闭打开的抽屉，或返回首页。",
    "steps": [
      {
        "title": "按一次返回以退出全屏视频",
        "description": "在横屏全屏观看时，返回手势可流畅退出，回到标准观看页面。",
        "keywords": [
          "返回键",
          "手势导航"
        ]
      },
      {
        "title": "按返回回到上一页",
        "description": "应用内 HashRouter 导航历史与安卓系统返回处理无缝集成。",
        "keywords": [
          "HashRouter",
          "返回导航"
        ]
      }
    ]
  },
  "art-technical-25": {
    "title": "联系客服时附上完整的诊断信息",
    "summary": "附上应用版本、设备型号和复现步骤，帮助库罗团队工程师更快解决错误。",
    "steps": [
      {
        "title": "在“设置 > 关于”中查看应用版本",
        "description": "记下库罗视频构建号（例如 v1.1.8+Stable.202611292200）和你的安卓手机型号。",
        "keywords": [
          "诊断信息",
          "应用版本"
        ]
      },
      {
        "title": "在“联系我们”表单中提交详情",
        "description": "描述导致错误之前的步骤、显示的准确错误文本，如有截图请附上。",
        "keywords": [
          "联系我们",
          "错误报告"
        ]
      }
    ]
  },
  "art-technical-26": {
    "title": "恢复损坏的本地存储数据库 (索引数据库)",
    "summary": "如果因存储损坏导致本地观看历史或访客会话数据无法保存，请安全地重新初始化本地数据库。",
    "steps": [
      {
        "title": "先同步或记下重要内容",
        "description": "如果已登录账号，你的同步数据仍会安全保留。",
        "keywords": [
          "损坏的索引数据库",
          "本地重置"
        ]
      },
      {
        "title": "在设置中运行缓存与本地会话清理",
        "description": "前往“设置 > 存储与数据”，选择“重置本地缓存”，然后重新启动应用。",
        "keywords": [
          "重置数据库",
          "重新启动"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "如何开始使用并浏览库罗视频首页",
    "summary": "快速指南：使用导航栏、即时搜索以及短视频、订阅和资料库标签。",
    "steps": [
      {
        "title": "在首页选择内容分区",
        "description": "使用首页顶部的动漫、国创、音乐或游戏等分类标签，实时筛选动态。",
        "keywords": [
          "首页",
          "导航",
          "入门",
          "分区"
        ]
      },
      {
        "title": "使用“?”键盘快捷键",
        "description": "随时按下问号 (?) 键，查看所有播放器和导航快捷键。",
        "keywords": [
          "快捷键",
          "键盘",
          "热键"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "将库罗视频安装为主屏幕应用 (渐进式网页应用)",
    "summary": "将库罗视频安装到安卓或桌面主屏幕，获得全屏体验和离线下载访问权限。",
    "steps": [
      {
        "title": "前往“设置 -> 帮助与政策 -> 关于库罗视频”",
        "description": "点击“安装库罗视频应用”按钮，或使用浏览器地址栏中的安装图标。",
        "keywords": [
          "pwa",
          "安装",
          "应用",
          "离线"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "管理频道订阅与最新动态筛选",
    "summary": "整理你喜欢的频道，对最新上传进行排序，并导入/导出订阅清单订阅列表。",
    "steps": [
      {
        "title": "打开订阅菜单",
        "description": "点击导航中的订阅图标，仅查看你关注频道的新发布。",
        "keywords": [
          "订阅",
          "订阅",
          "动态"
        ]
      },
      {
        "title": "订阅清单可移植性",
        "description": "前往“设置 -> 高级 -> 存储与数据”，导出或导入订阅清单订阅列表。",
        "keywords": [
          "大纲处理标记语言",
          "导出",
          "导入",
          "rss"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "订阅公开频道信息聚合 2.0 与 Atom 1.0 动态",
    "summary": "每个创作者频道都提供官方信息聚合/Atom 动态链接，会自动排除私密和 Vault 视频。",
    "steps": [
      {
        "title": "从频道主页复制信息聚合链接",
        "description": "打开创作者频道页面，选择信息聚合 / Atom 动态选项，将其复制到外部动态阅读器中。",
        "keywords": [
          "rss",
          "atom",
          "动态"
        ]
      }
    ]
  },
  "help-s17-time-wellbeing-stats": {
    "title": "阅读观看时长统计图表（日、周、月）",
    "summary": "通过“设置 -> 时间管理”跟踪总观看分钟数、日均值和分类明细。",
    "steps": [
      {
        "title": "选择日、周或月范围",
        "description": "前往“设置 -> 2) 时间管理”，在统计图表卡片上点击“日、周或月”。",
        "keywords": [
          "观看时长",
          "统计",
          "图表",
          "健康"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "启用就寝提醒、休息提醒与每日短视频限制",
    "summary": "设置就寝提醒时间表 (HH:MM)、定期休息提醒，以及带解锁个人识别码的每日短视频动态限制。",
    "steps": [
      {
        "title": "配置就寝时间与休息间隔",
        "description": "开启就寝提醒并选择开始/结束时间。如果达到短视频限制，在启用时使用家长控制个人识别码解锁。",
        "keywords": [
          "就寝",
          "休息",
          "短视频限制",
          "pin"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "设备主开关、勿扰模式 (勿扰) 与账号安全的区别",
    "summary": "主开关管理设备系统通知权限，而账号安全提醒即使在勿扰开启时仍保持活动。",
    "steps": [
      {
        "title": "打开“设置 -> 3) 通知”",
        "description": "点击顶部行以管理操作系统权限。使用勿扰静音常规通知，同时不拦截关键账号安全提醒。",
        "keywords": [
          "通知",
          "dnd",
          "安全",
          "权限"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "配置定时摘要与安静时段",
    "summary": "将每日或每周频道提醒打包成一个智能摘要，并启用自动安静时段。",
    "steps": [
      {
        "title": "启用定时摘要与频道规则",
        "description": "前往“设置 -> 通知 -> 定时摘要”，或在“高级设置 -> 通知”中配置安静时段。",
        "keywords": [
          "摘要",
          "汇总",
          "安静时段"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "控制谁可以评论、回复和发送私信",
    "summary": "通过消息设置，独立地将互动限制为“所有人”或“仅关注的用户”。",
    "steps": [
      {
        "title": "打开反骚扰控制子菜单",
        "description": "前往“设置 -> 4) 消息设置 -> 反骚扰提醒”，独立配置每个互动组。",
        "keywords": [
          "反骚扰",
          "评论",
          "私信",
          "屏蔽"
        ]
      }
    ]
  },
  "help-s17-safety-keywords-blocklist": {
    "title": "管理屏蔽关键词与账号黑名单",
    "summary": "自动过滤垃圾短语、添加自定义屏蔽词，或在黑名单中搜索并取消屏蔽账号。",
    "steps": [
      {
        "title": "管理关键词与黑名单",
        "description": "在消息设置中，打开“管理默认黑名单关键词”以编辑过滤器，或打开“黑名单管理”以取消屏蔽账号。",
        "keywords": [
          "关键词",
          "垃圾信息",
          "黑名单"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "启用无障碍播放器、AAA 高对比度与 AMOLED 模式",
    "summary": "自定义高对比度主题、最高 150% 的字体缩放、56px 触摸目标和减少动态效果。",
    "steps": [
      {
        "title": "启用无障碍播放器与主题工作室",
        "description": "前往“设置 -> 11) 无障碍”或“高级设置 -> 显示与主题”，自定义对比度、字体缩放和动态模式。",
        "keywords": [
          "无障碍",
          "高对比度",
          "amoled",
          "sdh"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "使用音频描述 (AD)、听障字幕字幕与手语叠加",
    "summary": "播放器支持音频描述激活时的背景音频闪避、字幕缩放和手语叠加窗口。",
    "steps": [
      {
        "title": "配置无障碍轨道偏好",
        "description": "前往“设置 -> 高级 -> 字幕与无障碍轨道”，优先选择听障字幕、音频描述和字幕字体大小。",
        "keywords": [
          "音频描述",
          "sdh",
          "手语",
          "字幕"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "捕获视频帧、视频循环与图片水印",
    "summary": "捕获 PNG/WebP 帧或最长 5 秒的视频循环，可选水印和快速分享支持。",
    "steps": [
      {
        "title": "配置水印与快速分享",
        "description": "在“设置 -> 5) 其他设置”中，在播放器中捕获帧之前，选择图片水印位置（关闭、居中、右下角）。",
        "keywords": [
          "水印",
          "捕获",
          "截图",
          "片段"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "添加时间戳笔记、X光卡片与时间胶囊",
    "summary": "用个人笔记收藏关键视频时刻，通过 X光浏览角色冷知识，或安排时间胶囊。",
    "steps": [
      {
        "title": "在观看页面打开笔记或 X光标签",
        "description": "观看视频时，使用 X光与笔记面板保存时间戳或查看剧集冷知识。",
        "keywords": [
          "xray",
          "笔记",
          "时间戳",
          "胶囊"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "用学习模式学习日语与动漫术语",
    "summary": "显示双语双字幕，用 A-B 循环重复片段，并将新词汇保存到学习卡组。",
    "steps": [
      {
        "title": "打开学习模式页面 (/study)",
        "description": "选择一个带字幕的视频，启用双字幕显示和句子循环。",
        "keywords": [
          "学习",
          "学习",
          "双字幕",
          "词汇"
        ]
      }
    ]
  },
  "help-s17-series-circles": {
    "title": "跟踪系列发布日程并加入圈子社区",
    "summary": "查看每周剧集发布日历，并与粉丝圈子讨论最新剧集理论。",
    "steps": [
      {
        "title": "打开发布日历与圈子页面",
        "description": "使用发布日历菜单启用动漫/系列更新提醒，并使用圈子页面进入讨论室。",
        "keywords": [
          "日历",
          "系列",
          "circle",
          "社区"
        ]
      }
    ]
  }
};

export const zhHansCatalogs = {
  "costumeThemeLabels": {
    "all": "全部主题",
    "classic": "经典与标志性",
    "sports": "体育竞技场",
    "professions": "职业",
    "fantasy": "奇幻与 RPG",
    "scifi": "科幻与赛博",
    "matsuri": "日本祭典",
    "music": "音乐与偶像",
    "culinary": "美食与咖啡馆",
    "cozy": "温馨与动物",
    "adventure": "冒险与季节"
  },
  "costumes": {
    "sailor_cap": {
      "name": "港口水手帽",
      "description": "清爽的藏青白水手帽，带着欢快的海风表情和头巾。"
    },
    "sakura_bow": {
      "name": "樱花祭典蝴蝶结",
      "description": "喜庆的粉色蝴蝶结，带着羞涩的偶像眼神和花朵笑容。"
    },
    "cyber_visor": {
      "name": "霓虹赛博面甲",
      "description": "未来感青色 AR 面甲，带着像素光学凝视和赛博坏笑。"
    },
    "oni_mask": {
      "name": "祭典狐狸面具",
      "description": "限定季节祭典面具，带着淘气笑容和灯笼道具。"
    },
    "crown_aurora": {
      "name": "主权极光皇冠",
      "description": "为海洋主权者打造的金色水晶皇冠，带着威严宁静的眼睛。"
    },
    "kuro_director": {
      "name": "库罗工作室导演",
      "description": "工作室贝雷帽、场记板道具和敏锐的创意导演专注力。"
    },
    "classic_gent": {
      "name": "风度翩翩绅士塔科",
      "description": "闪亮的金色单片眼镜、风度翩翩的小胡子笑容和领结。"
    },
    "star_guardian": {
      "name": "星光守护者库罗",
      "description": "天界贝雷帽，配发光星星眼镜和魔法棒。"
    },
    "hero_red_scarf": {
      "name": "正义围巾突击手",
      "description": "大胆的深红围巾飘扬，带着炽热的正义之眼。"
    },
    "football_striker": {
      "name": "前锋王牌足球运动员",
      "description": "凶猛的前锋眼神、头带、球衣领口和准备开球的足球！"
    },
    "football_keeper": {
      "name": "金手套守门员",
      "description": "专注的守门员眯眼、守门员帽和伸手扑救的动作。"
    },
    "football_referee": {
      "name": "比赛裁判哨子",
      "description": "严厉的裁判眼神，吹着哨子，备好黄牌/红牌。"
    },
    "basketball_mvp": {
      "name": "灌篮 MVP",
      "description": "兴奋的压哨绝杀笑容，配球场头带和旋转的篮球。"
    },
    "tennis_ace": {
      "name": "大满贯网球王牌",
      "description": "在挥动网球拍时，清爽遮阳帽下的酷帅眨眼。"
    },
    "badminton_smash": {
      "name": "羽毛球扣杀高手",
      "description": "闪电般快速的羽毛球专注力，带着汗滴和羽毛球拍。"
    },
    "baseball_batter": {
      "name": "本垒打重炮手",
      "description": "调皮的重炮手眨眼，配击球帽和木质本垒打球棒。"
    },
    "boxing_champ": {
      "name": "重量级冠军",
      "description": "凶猛的擂台战士眼神、创可贴坚韧、护头和红色拳击手套。"
    },
    "karate_blackbelt": {
      "name": "道场黑带大师",
      "description": "平静的武术专注力、白红八卷和冠军金牌。"
    },
    "swimmer_splash": {
      "name": "海洋蝶泳选手",
      "description": "在有色泳镜和泳帽后面，是欢快的水花眼神。"
    },
    "cyclist_aero": {
      "name": "巡回冲刺自行车手",
      "description": "空气动力学自行车头盔、流线型运动面甲和充满活力的笑容。"
    },
    "racer_f1": {
      "name": "巅峰方程式赛车手",
      "description": "专业赛车头盔配有色面甲和格纹胜利旗帜！"
    },
    "surfer_wave": {
      "name": "潮汐冲浪者",
      "description": "悠闲的墨镜、热带花环项圈和明亮的冲浪板。"
    },
    "skater_street": {
      "name": "街头翻板滑板手",
      "description": "反戴滑板帽、露齿笑容、连帽衫和街头滑板。"
    },
    "archery_ranger": {
      "name": "精准射箭游侠",
      "description": "激光般锐利的单眼瞄准，配箭壶领口和木弓。"
    },
    "gym_lifter": {
      "name": "钢铁触手举重者",
      "description": "汗流满面的坚定面孔，举起沉重的钢哑铃！"
    },
    "fencer_duelist": {
      "name": "皇家击剑决斗者",
      "description": "贵族般专注的眼神，配清爽的击剑花剑和胜利姿态。"
    },
    "master_chef": {
      "name": "五星主厨",
      "description": "在高高的白色厨师帽下，是开心红润的笑容，正搅动着汤。"
    },
    "detective_noir": {
      "name": "谜团线索侦探",
      "description": "好奇的眉毛、单片眼镜凝视、猎鹿帽和放大镜。"
    },
    "astronaut_cosmos": {
      "name": "深空宇航员",
      "description": "在闪亮的太空头盔里，是宽大的星空眼睛，手持激光信标。"
    },
    "doctor_care": {
      "name": "塔科医疗英雄医生",
      "description": "亲切安心的笑容，配头镜反射镜、听诊器和护理包。"
    },
    "firefighter_rescue": {
      "name": "烈焰救援消防员",
      "description": "在黄色救援头盔下，是无畏的消防员凝视，手持水管。"
    },
    "police_patrol": {
      "name": "港口巡逻警官",
      "description": "在酷帅飞行员墨镜后面，是敏锐的巡逻眼神，配尖顶帽和哨子。"
    },
    "pilot_sky": {
      "name": "天空机长飞行员",
      "description": "飞行帽上的潇洒飞行员护目镜，配金色翅膀徽章和指南针。"
    },
    "scholar_grad": {
      "name": "最高荣誉毕业生",
      "description": "认真的圆眼镜、学位帽、深红领带和堆叠的书本。"
    },
    "painter_atelier": {
      "name": "画室画布画家",
      "description": "梦幻的艺术眼神、天鹅绒贝雷帽和多彩画笔。"
    },
    "engineer_mech": {
      "name": "机甲维修机械师",
      "description": "沾满油污的笑容，配焊接护目镜、安全头盔和扳手。"
    },
    "photo_journalist": {
      "name": "独家新闻摄影记者",
      "description": "警觉的相机闪光笑容，配记者帽和准备好的 DSLR 相机。"
    },
    "plumber_tako": {
      "name": "管道修理工匠",
      "description": "傻乎乎的欢快笑容，配浓密小胡子和可靠的皮搋子道具。"
    },
    "arcane_wizard": {
      "name": "奥术星辰巫师",
      "description": "在星空尖顶帽下，是发光的神秘眼睛，手持奥术魔杖。"
    },
    "paladin_knight": {
      "name": "银冠圣骑士",
      "description": "在钢盔冠饰后面，是高贵坚定的眼睛，配剑与盾。"
    },
    "viking_raider": {
      "name": "北欧风暴维京人",
      "description": "在弯曲的角盔下，是咆哮的獠牙笑容，配木质战斗盾。"
    },
    "celestial_angel": {
      "name": "炽天使光环天使",
      "description": "在漂浮的金色光环下，是纯净幸福的眼睛，带着治愈光辉。"
    },
    "imp_rascal": {
      "name": "深红淘气小恶魔",
      "description": "顽皮的锐利笑容，配可爱的深红小角和发光药水瓶。"
    },
    "potion_witch": {
      "name": "午夜酿造女巫",
      "description": "在宽大的女巫帽下，是狡黠的猫样眨眼，正酿造冒泡的药剂。"
    },
    "alchemist_sage": {
      "name": "大部头炼金术士",
      "description": "好奇的眼镜扫视着打开的古老咒语书，上面有发光的符文。"
    },
    "elven_oracle": {
      "name": "月光精灵先知",
      "description": "宁静的宇宙眼睛，配金色头环和漂浮的水晶球。"
    },
    "royal_jester": {
      "name": "嘉年华宫廷小丑",
      "description": "傻乎乎的螺旋眩晕眼睛、顽皮的吐舌和双铃小丑帽！"
    },
    "dragon_tamer": {
      "name": "余烬驯龙师",
      "description": "炽热的龙瞳眼睛，配火焰围巾和水晶火焰球。"
    },
    "unicorn_dreamer": {
      "name": "粉彩独角兽梦想家",
      "description": "在珍珠色独角兽角下，是心形闪烁的眼睛，配花朵围巾。"
    },
    "pirate_corsair": {
      "name": "七海船长",
      "description": "大胆的海盗笑容，配三角帽、金色镶边和闪亮的宝藏金币！"
    },
    "esports_pro": {
      "name": "电竞竞技场冠军",
      "description": "超专注的玩家眼睛，配 RGB 霓虹耳机和无线专业手柄。"
    },
    "mecha_pilot": {
      "name": "高达骨架机甲驾驶员",
      "description": "零重力战斗眼神，佩戴 V 形鳍机甲冠饰和战术领口。"
    },
    "vr_metaverse": {
      "name": "VR 元宇宙潜水员",
      "description": "流线型未来感 VR 头显闪烁着霓虹粉色，带着惊讶张开的嘴。"
    },
    "android_ai": {
      "name": "全息核心安卓单元",
      "description": "数字像素光学器件、双赛博天线和漂浮的全息平板。"
    },
    "pixel_arcade": {
      "name": "复古 8 位街机少年",
      "description": "调皮的像素墨镜、帽子和复古游戏机手柄，准备冲击高分。"
    },
    "cyber_hacker": {
      "name": "霓虹网格网络行者",
      "description": "神秘的夜视光学器件，在全息甲板上破解防火墙。"
    },
    "galactic_ranger": {
      "name": "星际舰队激光游侠",
      "description": "大胆的宇宙坏笑、漂浮的全息光环和等离子爆能枪！"
    },
    "alien_ufo": {
      "name": "宇宙 UFO 访客",
      "description": "巨大的闪烁外星好奇眼睛、发光触角和太空球。"
    },
    "steampunk_inventor": {
      "name": "黄铜齿轮发明家",
      "description": "古怪的单片护目镜发明家，紧握着闪亮的黄铜扳手。"
    },
    "cyber_idol_v2": {
      "name": "Vocaloid 全息明星",
      "description": "双发光霓虹赛博耳机，配闪烁的星星偶像眼神。"
    },
    "time_traveler": {
      "name": "时空传送旅行者",
      "description": "震惊的螺旋眼神，看着时间通过金色怀表指南针弯曲。"
    },
    "shogun_kabuto": {
      "name": "深红兜将军",
      "description": "在金色新月兜与武士刀下，是威严的武士凝视。"
    },
    "shinobi_shadow": {
      "name": "午夜影忍者",
      "description": "在金属护额和旋转手里剑下，是锐利的忍者眼睛。"
    },
    "kitsune_shrine": {
      "name": "稻荷神社狐狸",
      "description": "狡黠顽皮的狐狸竖瞳眼睛，配白红狐狸耳朵和幸运御神签。"
    },
    "ronin_wandering": {
      "name": "流浪草帽浪人",
      "description": "在宽大的竹编斗笠下，是酷帅的半闭眼禁欲凝视。"
    },
    "taiko_drummer": {
      "name": "祭典太鼓节拍",
      "description": "爆棚的祭典热情，配扭曲的祭典头带和双鼓棒！"
    },
    "maiko_sakura": {
      "name": "京都发簪舞者",
      "description": "优雅的和服领口、花朵发簪发饰和彩绘折扇。"
    },
    "onsen_relax": {
      "name": "温泉毛巾",
      "description": "幸福的蒸汽腾腾困倦笑容，头上折叠着白色毛巾，配抹茶。"
    },
    "ramen_yatai": {
      "name": "屋台拉面大师",
      "description": "令人垂涎的星星眼神，佩戴可爱的拉面碗冠饰和筷子！"
    },
    "daruma_luck": {
      "name": "金色幸运达摩",
      "description": "凶猛的幸运眉毛，带着祭典灯笼，带来好运。"
    },
    "tengu_wind": {
      "name": "山天狗精灵",
      "description": "调皮的山间精灵，配红色鬼面挂饰和神圣风扇。"
    },
    "sushi_chef_edo": {
      "name": "江户寿司匠人",
      "description": "清爽的扭曲头带、和服领口和新鲜的三文鱼寿司拼盘！"
    },
    "idol_center": {
      "name": "舞台 C 位明星偶像",
      "description": "耀眼的星光眼睛、闪烁的皇冠、蝴蝶结和发光的演唱会麦克风！"
    },
    "rock_shredder": {
      "name": "电音摇滚速弹手",
      "description": "狂野的摇滚明星眨眼，配星星墨镜和炽热的深红电吉他！"
    },
    "dj_club_spin": {
      "name": "霓虹唱盘 DJ",
      "description": "时髦的放歌笑容，佩戴工作室 DJ 耳机，手持黑胶唱片。"
    },
    "symphony_maestro": {
      "name": "大交响乐团指挥",
      "description": "精致的音乐风度，配指挥帽、领结和指挥棒。"
    },
    "violin_virtuoso": {
      "name": "月光小提琴家",
      "description": "深情的闭眼表情，演奏着抛光的木质小提琴。"
    },
    "jazz_trumpeter": {
      "name": "午夜爵士铜管",
      "description": "流畅的灵魂律动，配深色墨镜、贝雷帽和金色小号！"
    },
    "fan_wotagei": {
      "name": "超级粉丝荧光棒",
      "description": "爱心眼偶像支持者，大声欢呼，手持发光的双色荧光棒！"
    },
    "karaoke_diva": {
      "name": "流行卡拉 OK 超级明星",
      "description": "用心歌唱，配爱心形眼镜和无线麦克风！"
    },
    "lofi_chill": {
      "name": "低保真音乐学习节拍",
      "description": "在舒适耳机下，是昏昏欲睡的平静氛围，配冒着热气的咖啡杯。"
    },
    "drum_punk": {
      "name": "车库朋克鼓手",
      "description": "叛逆的獠牙笑容、脸颊创可贴、尖刺发夹和鼓棒。"
    },
    "boba_lover": {
      "name": "黑糖珍珠奶茶粉丝",
      "description": "脸颊鼓起，吸着珍珠奶茶，戴着可爱的珍珠奶茶杯帽子！"
    },
    "french_baker": {
      "name": "巴黎可颂面包师",
      "description": "温暖欣喜的笑容、浆果贝雷帽、围裙和酥脆的金色法棍！"
    },
    "cafe_barista": {
      "name": "拉花咖啡师",
      "description": "迷人的咖啡馆眨眼，配绿色咖啡师遮阳帽、围裙和拿铁杯。"
    },
    "patissier_sweet": {
      "name": "草莓蛋糕糕点师",
      "description": "充满爱心的眼睛，用奶油蝴蝶结和打蛋器装饰甜点。"
    },
    "icecream_summer": {
      "name": "意式冰淇淋舀取员",
      "description": "清爽开心的吐舌，舔着高高的双球冰淇淋筒！"
    },
    "pizza_party": {
      "name": "芝士披萨之夜",
      "description": "兴奋的芝士笑容，拿着热腾腾的融化意大利辣香肠披萨片！"
    },
    "matcha_master": {
      "name": "仪式抹茶主持人",
      "description": "平静的传统待客之道，供应起泡的宇治抹茶。"
    },
    "onigiri_picnic": {
      "name": "清晨野餐饭团",
      "description": "匆忙的清晨吐司式可爱嘴巴，咬着海苔饭团！"
    },
    "taiyaki_festival": {
      "name": "甜鲷鱼烧美食",
      "description": "流口水的开心闪烁眼睛，拿着温暖的金色鱼形鲷鱼烧。"
    },
    "takoyaki_grill": {
      "name": "大阪章鱼烧翻转师",
      "description": "自豪的滋滋作响厨师眯眼，用煎锅翻转热腾腾的章鱼丸！"
    },
    "neko_black_cat": {
      "name": "午夜猫耳",
      "description": "调皮的猫竖瞳眼睛、胡须、铃铛项圈和毛线球玩具！"
    },
    "usagi_bunny": {
      "name": "蓬松粉彩兔子",
      "description": "可爱的垂耳兔耳朵、羞涩的红润腮红和草莓蝴蝶结。"
    },
    "panda_bamboo": {
      "name": "困倦竹子熊猫",
      "description": "在圆圆的熊猫连帽衫里，是昏昏欲睡的可爱眼睛，抱着舒适的枕头。"
    },
    "frog_rainy": {
      "name": "雨天小青蛙",
      "description": "欢快的圆圆青蛙连帽衫，用巨大的绿叶伞保持干爽！"
    },
    "shiba_inu": {
      "name": "忠诚柴犬连帽衫",
      "description": "在蓬松的金色柴犬连帽衫里，是兴奋跳跃的小狗眼睛！"
    },
    "bear_honey": {
      "name": "温暖蜂蜜泰迪熊",
      "description": "甜蜜的泰迪熊连帽衫、柔和的雀斑和一罐滴落的蜂蜜！"
    },
    "penguin_chilly": {
      "name": "极地寒冷企鹅",
      "description": "圆圆可爱的企鹅连帽衫，配冬季围巾和吱吱叫的黄色小黄鸭！"
    },
    "dino_chomp": {
      "name": "小咬咬恐龙",
      "description": "在尖刺绿色恐龙连体衣里，是凶猛又可爱的露齿恐龙咆哮！"
    },
    "bumble_bee": {
      "name": "嗡嗡蜂蜜蜜蜂",
      "description": "发光的好奇眼睛、双圆球触角和甜蜜的金色蜂蜜罐。"
    },
    "sleepy_pajama": {
      "name": "午夜星星睡衣",
      "description": "舒适的半睡笑容，云朵睡眠眼罩推上额头，配蓬松枕头！"
    },
    "sprout_chill": {
      "name": "平和叶芽",
      "description": "禅意宁静的闭眼微笑，头顶有一株新鲜的小绿叶芽。"
    },
    "arctic_parka": {
      "name": "北极探险派克大衣",
      "description": "毛边探险兜帽上的雪镜，手持黄铜双筒望远镜。"
    },
    "safari_ranger": {
      "name": "丛林探险侦察员",
      "description": "在软木盔下，是好奇的侦察眼睛，透过双筒望远镜窥视。"
    },
    "cowboy_sheriff": {
      "name": "狂野西部警长塔科",
      "description": "狡黠的眯眼对峙凝视，配宽大的牛仔帽和金色星星徽章！"
    },
    "deep_diver": {
      "name": "深渊水肺潜水员",
      "description": "冒泡的睁大眼睛水下奇观，配潜水面镜和宝藏金币！"
    },
    "angler_fisher": {
      "name": "港口码头垂钓者",
      "description": "耐心的平和笑容，配草编遮阳帽和抛向大海的钓竿！"
    },
    "santa_holiday": {
      "name": "冬季圣诞老人库罗",
      "description": "欢快的红润脸颊圣诞老人笑容，配蓬松的胡须小胡子和礼物盒！"
    },
    "halloween_pumpkin": {
      "name": "恐怖南瓜灯",
      "description": "顽皮的恐怖可爱杰克南瓜灯笑容，提着不给糖就捣蛋桶！"
    },
    "spring_botanist": {
      "name": "春季草甸花匠",
      "description": "在编织花冠下，是温柔灿烂的笑容，手持新鲜花束。"
    },
    "autumn_cozy": {
      "name": "秋季枫叶针织",
      "description": "在针织毛线帽里，是温暖亲昵的眨眼，紧握着冒热气的南瓜拿铁！"
    },
    "mountaineer_peak": {
      "name": "巅峰登山者",
      "description": "在高山之巅，是被风吹拂的胜利笑容，配探险指南针。"
    },
    "campfire_camper": {
      "name": "星空之夜露营者",
      "description": "敬畏的眼睛看着萤火虫，配温暖毛线帽和发光灯笼。"
    },
    "aurora_voyager": {
      "name": "极光冰之旅行者",
      "description": "耀眼的棱镜皇冠兜帽探险家，手持闪耀的北方水晶球！"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "漂流者",
      "perks": [
        "每日最多赚取 30 虚拟币",
        "2 种弹幕颜色（白色、天蓝色）",
        "150 字评论上限"
      ]
    },
    "1": {
      "name": "踏浪者",
      "perks": [
        "每日最多赚取 50 虚拟币",
        "3 种弹幕颜色 + 300 字评论",
        "在库罗商店解锁头像框"
      ]
    },
    "2": {
      "name": "礁岩学者",
      "perks": [
        "每日最多赚取 80 虚拟币",
        "4 种弹幕颜色 + 霓虹辉光样式",
        "500 字评论上限"
      ]
    },
    "3": {
      "name": "深海探索者",
      "perks": [
        "每日最多赚取 120 虚拟币",
        "5 种弹幕颜色 + 像素复古样式",
        "800 字评论与额外吉祥物服装"
      ]
    },
    "4": {
      "name": "深渊工匠",
      "perks": [
        "每日最多赚取 175 虚拟币",
        "6 种弹幕颜色 + 樱花渐变样式",
        "1,200 字评论 + 声望徽章光环"
      ]
    },
    "5": {
      "name": "光辉大师",
      "perks": [
        "每日最多赚取 250 虚拟币",
        "全部 7 种弹幕颜色 + 金色极光样式",
        "1,600 字评论 + 解锁全部库罗商店层级"
      ]
    },
    "6": {
      "name": "海洋主权者",
      "perks": [
        "每日最多赚取 400 虚拟币",
        "主权者 Lv6 皇冠徽章与 2,000 字评论",
        "皇冠极光吉祥物服装获得资格"
      ]
    }
  },
  "checkinRewards": {
    "1": "第 1 天",
    "2": "第 2 天",
    "3": "第 3 天 + 冻结",
    "4": "第 4 天",
    "5": "第 5 天",
    "6": "第 6 天",
    "7": "第 7 天大奖"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "库罗祭典：樱花浪潮",
      "description": "与季节任务和限定樱花浪潮徽章一起庆祝秋季动漫首映祭典！",
      "badgeText": "限定活动"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "每日港口签到",
      "description": "今天完成一次每日签到连续记录。"
    },
    "mis_daily_watch3": {
      "title": "观看 3 个视频",
      "description": "今天观看 3 个不同的视频或短视频。"
    },
    "mis_daily_comment1": {
      "title": "留下一条用心评论",
      "description": "今天在任意视频上至少发表 1 条评论。"
    },
    "mis_daily_share1": {
      "title": "分享一个视频",
      "description": "今天通过聊天或链接分享 1 个视频。"
    },
    "mis_weekly_watch10": {
      "title": "每周狂看探索者",
      "description": "在本周内观看 10 个视频。"
    },
    "mis_weekly_comments5": {
      "title": "每周社区之声",
      "description": "本周在库罗视频留下 5 条评论。"
    },
    "mis_weekly_follow2": {
      "title": "发现新创作者",
      "description": "本周关注 2 个频道。"
    },
    "mis_once_first_follow": {
      "title": "首位船员盟友",
      "description": "关注你的第一个库罗视频创作者频道。"
    },
    "mis_once_first_upload": {
      "title": "创作者首秀",
      "description": "在工作台上传你的第一个视频或 Short。"
    },
    "mis_seasonal_matsuri_watch": {
      "title": "祭典观看马拉松",
      "description": "在库罗祭典季节活动中观看 5 个视频。"
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "第一朵浪花",
      "description": "观看你的第一个视频。"
    },
    "ach_watch_10": {
      "title": "动漫爱好者",
      "description": "总共观看 10 个视频。"
    },
    "ach_watch_25": {
      "title": "系列马拉松选手",
      "description": "总共观看 25 个视频。"
    },
    "ach_watch_50": {
      "title": "宅文化档案管理员",
      "description": "总共观看 50 个视频。"
    },
    "ach_min_30": {
      "title": "半小时潜水员",
      "description": "累计观看 30 分钟。"
    },
    "ach_min_120": {
      "title": "深流旅行者",
      "description": "累计观看 120 分钟。"
    },
    "ach_cmt_1": {
      "title": "第一道涟漪",
      "description": "发表你的第一条评论。"
    },
    "ach_cmt_10": {
      "title": "活跃评论员",
      "description": "发表 10 条评论。"
    },
    "ach_cmt_30": {
      "title": "传说守护者",
      "description": "发表 30 条评论。"
    },
    "ach_follow_1": {
      "title": "船员新兵",
      "description": "关注 1 个频道。"
    },
    "ach_follow_5": {
      "title": "圈子支持者",
      "description": "关注 5 个频道。"
    },
    "ach_follow_12": {
      "title": "创作者赞助人",
      "description": "关注 12 个频道。"
    },
    "ach_share_1": {
      "title": "信号弹",
      "description": "分享 1 个视频。"
    },
    "ach_share_10": {
      "title": "浪潮广播员",
      "description": "分享 10 个视频。"
    },
    "ach_contrib_1": {
      "title": "声音与诗篇盟友",
      "description": "有 1 个社区字幕或配音获得批准。"
    },
    "ach_contrib_5": {
      "title": "大师本地化公会",
      "description": "有 5 个社区字幕或配音获得批准。"
    },
    "ach_up_1": {
      "title": "首次首映",
      "description": "向工作台上传 1 个视频。"
    },
    "ach_up_5": {
      "title": "冉冉升起的导演",
      "description": "上传 5 个视频。"
    },
    "ach_up_15": {
      "title": "工作室传奇",
      "description": "上传 15 个视频。"
    },
    "ach_like_5": {
      "title": "掌声火花",
      "description": "你的视频收到 5 个点赞。"
    },
    "ach_like_25": {
      "title": "人气王",
      "description": "你的视频收到 25 个点赞。"
    },
    "ach_like_100": {
      "title": "备受赞誉的作者",
      "description": "你的视频收到 100 个点赞。"
    },
    "ach_str_3": {
      "title": "稳定潮汐",
      "description": "达成 3 天签到连续记录。"
    },
    "ach_str_7": {
      "title": "每周锚点",
      "description": "达成 7 天签到连续记录。"
    },
    "ach_str_14": {
      "title": "不间断洋流",
      "description": "达成 14 天签到连续记录。"
    },
    "ach_str_30": {
      "title": "永恒旅行者",
      "description": "达成 30 天签到连续记录。"
    },
    "ach_lvl_2": {
      "title": "礁岩晋升",
      "description": "达到 2 级（礁岩学者）。"
    },
    "ach_lvl_4": {
      "title": "深渊飞升",
      "description": "达到 4 级（深渊工匠）。"
    },
    "ach_lvl_6": {
      "title": "海洋主权者",
      "description": "达到最高 6 级。"
    },
    "ach_mis_1": {
      "title": "悬赏新手",
      "description": "领取 1 个任务奖励。"
    },
    "ach_mis_10": {
      "title": "任务大师",
      "description": "领取 10 个任务奖励。"
    },
    "ach_coins_200": {
      "title": "珍珠采集者",
      "description": "终身赚取 200 虚拟币。"
    },
    "ach_coins_1000": {
      "title": "沉没宝库",
      "description": "终身赚取 1,000 虚拟币。"
    },
    "ach_cos_1": {
      "title": "第一件装扮",
      "description": "从库罗商店拥有 1 件装扮物品。"
    },
    "ach_cos_5": {
      "title": "库罗时尚达人",
      "description": "拥有 5 件装扮物品。"
    },
    "ach_seasonal_sakura_wave": {
      "title": "樱花浪潮先驱",
      "description": "在库罗祭典：樱花浪潮期间获得的限定徽章。"
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "潮汐青色头像框",
      "description": "为你的头像增添发光的深海青色边框。"
    },
    "frame_sakura": {
      "name": "樱花盛放头像框",
      "description": "柔和的樱花粉靛渐变头像圆环。"
    },
    "frame_cyber_gold": {
      "name": "烈阳君主头像框",
      "description": "尊贵的金色赛博光环头像框。"
    },
    "frame_aurora": {
      "name": "极光矩阵头像框",
      "description": "翠绿与电光青色的极光微光。"
    },
    "theme_obsidian": {
      "name": "黑曜波浪主题",
      "description": "个人主页上清晰的深蓝点缀背景。"
    },
    "theme_sakura_night": {
      "name": "樱花夜幕主题",
      "description": "樱花黄昏卡片点缀。"
    },
    "theme_abyss_neon": {
      "name": "深渊霓虹网格",
      "description": "电光水蓝紫地平线光晕。"
    },
    "danmu_neon_glow": {
      "name": "霓虹辉光弹幕",
      "description": "为你的飞行弹幕增添清晰的赛博辉光。"
    },
    "danmu_pixel_retro": {
      "name": "像素街机弹幕",
      "description": "锐利的复古街机描边弹幕样式。"
    },
    "danmu_sakura_gradient": {
      "name": "樱花渐变弹幕",
      "description": "双色粉蓝天空弹幕书法。"
    },
    "danmu_gold_aurora": {
      "name": "金色极光弹幕",
      "description": "尊贵的璀璨金色弹幕样式。"
    },
    "pack_kuro_party": {
      "name": "库罗派对贴纸包",
      "description": "解锁派对与星光评论贴纸。"
    },
    "pack_sakura_chibi": {
      "name": "樱花Q版贴纸",
      "description": "解锁花开与安可评论贴纸。"
    },
    "item_streak_freeze": {
      "name": "连签冻结水晶",
      "description": "若错过1天，可保护你的每日签到连签。"
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "定制吉祥物",
      "subtitle": "为章鱼塔科装扮115套独特主题服装与表情。",
      "badge": "吉祥物"
    },
    "sticker_pack": {
      "title": "贴纸包",
      "subtitle": "110套生动贴纸包，用于视频评论区。",
      "badge": "贴纸"
    },
    "consumable": {
      "title": "实用道具",
      "subtitle": "125件连签护盾、经验药水与每日实用道具。",
      "badge": "道具"
    },
    "danmaku_style": {
      "title": "弹幕样式",
      "subtitle": "105种漂浮霓虹、复古与极光弹幕样式。",
      "badge": "弹幕"
    },
    "profile_theme": {
      "title": "个人主页主题",
      "subtitle": "120种氛围感个人主页卡片背景与辉光配色。",
      "badge": "主题"
    },
    "avatar_frame": {
      "title": "头像框",
      "subtitle": "105种璀璨圆环边框，用于个人主页与排行榜。",
      "badge": "头像框"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "经验药水",
      "effect": "加速观看与任务经验获取"
    },
    "coin_magnet": {
      "name": "金币磁铁",
      "effect": "从每日活动中吸引额外虚拟币"
    },
    "streak_charm": {
      "name": "连签护符",
      "effect": "以余烬热度强化签到势头"
    },
    "danmu_boost": {
      "name": "弹幕助推器",
      "effect": "提升视频直播中实时评论的可见度"
    },
    "upload_turbo": {
      "name": "创作者加速器",
      "effect": "提升工作室首播的发布奖励"
    },
    "premiere_pass": {
      "name": "首播门票",
      "effect": "在直播间带来前排首播的兴奋感"
    },
    "live_beacon": {
      "name": "舞台信标",
      "effect": "向主播传播充满活力的直播支持涟漪"
    },
    "quest_scroll": {
      "name": "任务卷轴",
      "effect": "解锁每日任务的清晰指引笔记"
    },
    "badge_polish": {
      "name": "徽章抛光剂",
      "effect": "为展示的个人主页徽章增添仪式感光泽"
    },
    "aegis_core": {
      "name": "庇护核心",
      "effect": "缓冲连续港口签到中的延迟"
    },
    "echo_amp": {
      "name": "声学放大器",
      "effect": "调校聆听室内的原声清晰氛围"
    },
    "archive_key": {
      "name": "宝库钥匙",
      "effect": "开启精选收藏宝库，获取季节纪念品"
    },
    "lucky_pearl": {
      "name": "港口珍珠",
      "effect": "让稀有海洋好运辐射至奖励宝箱"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "露珠",
      "duration": "30分钟冲刺"
    },
    "ripple": {
      "name": "涟漪",
      "duration": "1小时场次"
    },
    "tide": {
      "name": "潮汐",
      "duration": "2小时时段"
    },
    "pulse": {
      "name": "脉冲",
      "duration": "4小时时段"
    },
    "crest": {
      "name": "浪峰",
      "duration": "6小时班次"
    },
    "surge": {
      "name": "涌动",
      "duration": "12小时跨度"
    },
    "prism": {
      "name": "棱镜",
      "duration": "整整1天"
    },
    "nova": {
      "name": "新星",
      "duration": "2天"
    },
    "aurora": {
      "name": "极光",
      "duration": "3天"
    },
    "sovereign": {
      "name": "君主",
      "duration": "7天"
    }
  },
  "consumableNameTemplate": "{famName} {tierName} ({roman})",
  "consumableDescriptionTemplate": "{effect}，在{duration}内提升+{powerPct}%。",
  "danmuFamilies": {
    "laser": {
      "name": "激光青",
      "phrase": "超速同步"
    },
    "hologram": {
      "name": "全息紫",
      "phrase": "全息舞台"
    },
    "koi": {
      "name": "绯红锦鲤",
      "phrase": "祭典热门"
    },
    "starburst": {
      "name": "星爆金",
      "phrase": "安可拉满"
    },
    "mech": {
      "name": "机甲界面",
      "phrase": "一号机就绪"
    },
    "frost": {
      "name": "冰川薄荷",
      "phrase": "晶莹剔透"
    },
    "tempest": {
      "name": "风暴靛蓝",
      "phrase": "风暴涌动"
    },
    "ember": {
      "name": "落日余烬",
      "phrase": "炽热场景"
    },
    "lofi": {
      "name": "磁带低保真",
      "phrase": "畅享60帧"
    },
    "prism": {
      "name": "棱镜柠檬绿",
      "phrase": "完美循环"
    },
    "celestial": {
      "name": "天界蔷薇",
      "phrase": "星光聊天"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "流光",
      "desc": "为以下内容打造的干净高对比药丸滑行效果"
    },
    "surge": {
      "name": "涌动",
      "desc": "为以下内容调校的清脆活力边框条纹"
    },
    "wave": {
      "name": "波浪",
      "desc": "承载以下内容的丝滑双色海洋席卷效果"
    },
    "dash": {
      "name": "疾驰",
      "desc": "突出以下内容的空气动力速度线轨迹"
    },
    "burst": {
      "name": "绽放",
      "desc": "放大以下内容的璀璨中心绽放徽章"
    },
    "spark": {
      "name": "火花",
      "desc": "以下内容中的火花边缘实时评论横幅"
    },
    "ribbon": {
      "name": "缎带",
      "desc": "以下内容中的发光祭典缎带书法"
    },
    "flash": {
      "name": "闪光",
      "desc": "以下内容中的频闪锐利首播高光胶囊"
    },
    "drift": {
      "name": "漂移",
      "desc": "以以下内容打造的氛围感影院灯箱边框"
    },
    "echo": {
      "name": "君主回声",
      "desc": "以下内容中的尊贵双光环播出名牌"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName}弹幕",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower}光晕字体。",
  "stickerUniverses": {
    "harbor": {
      "name": "港口船员",
      "chips": [
        "啊哈！",
        "启航！",
        "是的！"
      ]
    },
    "boba": {
      "name": "抹茶珍珠奶茶",
      "chips": [
        "啜饮！",
        "抹茶！",
        "好喝！"
      ]
    },
    "console": {
      "name": "复古街机",
      "chips": [
        "加命！",
        "连击！",
        "漂亮！"
      ]
    },
    "idol": {
      "name": "安可舞台",
      "chips": [
        "安可！",
        "聚光灯！",
        "喝彩！"
      ]
    },
    "cyber": {
      "name": "维克托赛博",
      "chips": [
        "同步！",
        "延迟！",
        "加速！"
      ]
    },
    "kotatsu": {
      "name": "冬日被炉",
      "chips": [
        "温馨！",
        "舒服！",
        "暖和！"
      ]
    },
    "taiko": {
      "name": "祭典太鼓",
      "chips": [
        "咚！",
        "祭典！",
        "燃起来！"
      ]
    },
    "cosmos": {
      "name": "星际章鱼",
      "chips": [
        "轨道！",
        "新星！",
        "跃迁！"
      ]
    },
    "atelier": {
      "name": "像素画室",
      "chips": [
        "速写！",
        "灵感！",
        "作画！"
      ]
    },
    "dojo": {
      "name": "忍者道场",
      "chips": [
        "敏捷！",
        "冲刺！",
        "专注！"
      ]
    },
    "lofi": {
      "name": "雨夜低保真",
      "chips": [
        "放松！",
        "氛围！",
        "节拍！"
      ]
    },
    "reef": {
      "name": "深渊珊瑚礁",
      "chips": [
        "水花！",
        "潜水！",
        "珍珠！"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "表情套装",
      "editionWords": [
        "快乐",
        "眨眼",
        "你好！"
      ],
      "desc": "解锁以下内容的动态评论贴纸"
    },
    "moods": {
      "name": "每日心情",
      "editionWords": [
        "啜饮",
        "放松",
        "笔记"
      ],
      "desc": "受以下内容启发的日常观众反应"
    },
    "trio": {
      "name": "Q版三人组",
      "editionWords": [
        "三人组",
        "挥手",
        "可爱"
      ],
      "desc": "以下内容中的可爱三徽章收藏贴纸页"
    },
    "party": {
      "name": "观影派对",
      "editionWords": [
        "爆米花",
        "观看",
        "加入！"
      ],
      "desc": "以以下内容为特色的首播与一起看欢呼"
    },
    "emotes": {
      "name": "直播表情",
      "editionWords": [
        "直播！",
        "聊天",
        "回声"
      ],
      "desc": "以下内容的清脆直播聊天风格反应印章"
    },
    "stamps": {
      "name": "工匠印章",
      "editionWords": [
        "印章",
        "封印",
        "墨迹"
      ],
      "desc": "为以下内容打造的风格化创作者认可徽章"
    },
    "cheers": {
      "name": "应援团",
      "editionWords": [
        "加油！",
        "挥手",
        "举起"
      ],
      "desc": "来自以下内容的高能量粉丝应援贴纸"
    },
    "drops": {
      "name": "安可掉落",
      "editionWords": [
        "掉落！",
        "闪光",
        "安可"
      ],
      "desc": "以下内容的收藏安可版评论贴纸"
    },
    "deluxe": {
      "name": "豪华礼盒",
      "editionWords": [
        "皇冠",
        "烫金",
        "贵宾"
      ],
      "desc": "以下内容的标志性烫金边豪华贴纸套装"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName}系列。",
  "frameSeries": {
    "arcane": {
      "name": "奥秘虹膜",
      "hue": "紫青微光"
    },
    "solaris": {
      "name": "烈阳火焰",
      "hue": "琥珀绯红光焰"
    },
    "glacier": {
      "name": "冰川霜冻",
      "hue": "晶莹冰蓝"
    },
    "blossom": {
      "name": "桃色花开",
      "hue": "花瓣蔷薇薄雾"
    },
    "jade": {
      "name": "翡翠灯笼",
      "hue": "明亮翠绿翡翠"
    },
    "nebula": {
      "name": "星云漂移",
      "hue": "宇宙品红靛蓝"
    },
    "voltage": {
      "name": "电压柠檬绿",
      "hue": "电光柠檬绿青"
    },
    "crimson": {
      "name": "绯红鬼怪",
      "hue": "红宝石与漆金"
    },
    "coral": {
      "name": "珊瑚泻湖",
      "hue": "珊瑚礁桃青"
    },
    "prism": {
      "name": "棱镜光谱",
      "hue": "三色带光学彩虹"
    },
    "midnight": {
      "name": "月光靛蓝",
      "hue": "午夜蓝宝石潮汐"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "徽章",
      "desc": "以以下材料雕刻的徽章圆环"
    },
    "orbit": {
      "name": "轨道",
      "desc": "以以下材料分层的双轨轨道边框"
    },
    "prism": {
      "name": "棱镜",
      "desc": "以以下材料折射的晶切边框"
    },
    "halo": {
      "name": "光环",
      "desc": "以以下材料上釉的柔和漫射发光光环"
    },
    "vortex": {
      "name": "漩涡",
      "desc": "以以下材料旋转的汹涌深流边缘"
    },
    "filigree": {
      "name": "花丝",
      "desc": "以以下材料镶嵌的精细工匠花丝饰边"
    },
    "beacon": {
      "name": "信标",
      "desc": "以以下材料脉动的港口灯塔信标圆环"
    },
    "lattice": {
      "name": "格栅",
      "desc": "以以下材料编织的精密几何格栅带"
    },
    "sigil": {
      "name": "印记",
      "desc": "以以下材料封印的档案馆奥秘印记圆环"
    },
    "crown": {
      "name": "冠冕",
      "desc": "以以下材料锻造的君主分层冠冕头像框"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName}头像框",
  "frameItemDescTemplate": "{craftDesc} {hue}。",
  "themeBiomes": {
    "harbor": {
      "name": "月光港口",
      "region": "沿海灯笼码头"
    },
    "kagero": {
      "name": "阳炎舞台",
      "region": "演播室合成器聚光灯"
    },
    "polar": {
      "name": "极地尖塔",
      "region": "北极水晶尖塔"
    },
    "courtyard": {
      "name": "花开庭院",
      "region": "飘落的樱花花瓣"
    },
    "arcade": {
      "name": "丝绒街机",
      "region": "复古机柜扫描线"
    },
    "trench": {
      "name": "珊瑚海沟",
      "region": "生物发光珊瑚礁洋流"
    },
    "loft": {
      "name": "星光阁楼",
      "region": "午夜屋顶星座"
    },
    "bamboo": {
      "name": "竹林薄雾",
      "region": "宁静翡翠森林薄雾"
    },
    "shibuya": {
      "name": "霓虹十字路口",
      "region": "雨后湿滑赛博十字路口"
    },
    "observatory": {
      "name": "彗星圆顶",
      "region": "玻璃天文地平线"
    },
    "shrine": {
      "name": "绯红鸟居",
      "region": "琥珀祭典神社台阶"
    },
    "vault": {
      "name": "黑曜宝库",
      "region": "多面黑暗玄武岩厅堂"
    }
  },
  "themeMoods": {
    "dusk": {
      "name": "黄昏",
      "mood": "温暖落日琥珀辉光"
    },
    "midnight": {
      "name": "午夜",
      "mood": "平静午夜蔚蓝光泽"
    },
    "aurora": {
      "name": "极光",
      "mood": "变幻翠绿天空缎带"
    },
    "horizon": {
      "name": "地平线",
      "mood": "清脆宽屏黎明渐变"
    },
    "mirage": {
      "name": "海市蜃楼",
      "mood": "虹彩蒸汽波薄雾"
    },
    "glow": {
      "name": "脉冲",
      "mood": "韵律霓虹轮廓光晕"
    },
    "frost": {
      "name": "霜冻",
      "mood": "霜冻蓝宝石冰面光泽"
    },
    "prism": {
      "name": "棱镜",
      "mood": "光谱分色光折射"
    },
    "eclipse": {
      "name": "日食",
      "mood": "恢弘日冕边缘"
    },
    "sovereign": {
      "name": "天界",
      "mood": "华贵鎏金星光氛围"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName}主题",
  "themeItemDescTemplate": "将{region}与{mood}融合的个人主页背景。",
  "checkinDayVisuals": {
    "1": "港口黎明 • 每周连签的第一步",
    "2": "开阔天空草甸 • 每日金币与经验加成",
    "3": "北极冰川 • 第3天金币与经验奖励",
    "4": "棱镜透镜实验室 • 不断提升的虚拟币奖励",
    "5": "全息交响舞台 • 创作者与观众经验加成",
    "6": "极光夜幕地平线 • 距盛大之日仅一步之遥",
    "7": "海洋极光 • 盛大奖励 +90金币与+100经验"
  },
  "levelTierVisuals": {
    "0": "起始地平线的开阔冲浪水域",
    "1": "与伙伴一起探索明亮天空",
    "2": "明亮几何珊瑚礁建筑",
    "3": "潜入晶莹极地海沟深处",
    "4": "深渊全息交响乐厅",
    "5": "策展人精密光学星空厅",
    "6": "极光下的海洋君主"
  },
  "shopVisualMap": {
    "frame_ocean": "清脆深海青色徽章辉光",
    "frame_sakura": "柔和黄昏花开圆环",
    "frame_cyber_gold": "精密金色光学光环",
    "frame_aurora": "翠绿极地极光微光",
    "theme_obsidian": "深黑曜冰川蓝卡片",
    "theme_sakura_night": "紫色夜幕地平线主题",
    "theme_abyss_neon": "发光深渊几何矩阵",
    "danmu_neon_glow": "全息霓虹弹幕辉光",
    "danmu_pixel_retro": "经典街机描边弹幕样式",
    "danmu_sakura_gradient": "流畅花开至天空弹幕书法",
    "danmu_gold_aurora": "极地天空上的璀璨金色光晕",
    "pack_kuro_party": "用于评论的欢乐派对贴纸",
    "pack_sakura_chibi": "用于评论的祭典Q版贴纸",
    "outfit_sailor_cap": "准备扬帆穿越开阔水域",
    "outfit_sakura_bow": "秋日花开缎带造型",
    "outfit_cyber_visor": "来自维克托实验室的未来感增强现实光学镜",
    "outfit_oni_mask": "限定库罗祭典舞台面具",
    "outfit_crown_aurora": "皇家极光水晶君主皇冠",
    "item_streak_freeze": "保护每日连签的冰川护盾"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "发光头像边框",
    "profile_theme": "个人主页卡片场景主题",
    "danmaku_style": "直播弹幕文字特效",
    "sticker_pack": "社区评论贴纸包",
    "mascot_outfit": "专属库罗吉祥物配饰",
    "default": "每日成长实用道具"
  }
};

export const zhHansServices = {
  "moods": {
    "chill": {
      "label": "放松",
      "tagline": "轻松悠闲的节奏，放松身心"
    },
    "hype": {
      "label": "燃爆",
      "tagline": "高能量动作与澎湃势头"
    },
    "focus": {
      "label": "专注",
      "tagline": "深度工作与持续专注"
    },
    "cozy": {
      "label": "温馨",
      "tagline": "温暖舒适的氛围"
    },
    "emotional": {
      "label": "感人",
      "tagline": "真挚的故事与动人的弧线"
    },
    "funny": {
      "label": "搞笑",
      "tagline": "轻松喜剧与欢笑"
    },
    "dark": {
      "label": "暗黑",
      "tagline": "悬疑、惊悚与深夜谜团"
    },
    "educational": {
      "label": "教育",
      "tagline": "见解、科学与深度解析"
    }
  },
  "moodPeriods": {
    "morning": "专注清晨",
    "midday": "正午探索",
    "evening": "傍晚放松",
    "night": "深夜"
  },
  "xrayCategories": {
    "character": "角色",
    "voice_actor": "配音演员",
    "music_track": "音乐曲目",
    "location": "地点",
    "trivia": "冷知识"
  },
  "contrastPresets": {
    "high_contrast_dark": "高对比深色",
    "high_contrast_yellow": "高对比黄色",
    "light_box": "浅色框",
    "default": "默认"
  },
  "duetSupport": {
    "noMediaDevices": "此浏览器未提供摄像头/麦克风捕获功能（getUserMedia）。",
    "noMediaRecorder": "此浏览器不支持用于合拍录制的 MediaRecorder。",
    "noCaptureStream": "此浏览器不支持用于合拍合成的 canvas.captureStream。"
  },
  "policyAntiHarassment": {
    "blocked": "你的账号在该创作者的黑名单中，无法与其互动。",
    "mentionDisabled": "该用户已启用一键反骚扰，不接收 @ 提及。",
    "oneClickFollowedOnly": "受一键反骚扰保护（仅限已关注账号）。",
    "disabledAll": "该用户已在消息设置中禁用此互动。",
    "followedOnly": "仅限该用户关注的账号（反骚扰设置）。"
  },
  "security": {
    "webAuthn": {
      "insecureContext": "网络验证密钥需要安全的 HTTPS 或本地主机来源。",
      "unsupported": "此网页视图或浏览器不支持网络验证。",
      "supported": "此设备支持网络验证密钥。"
    },
    "appCheck": {
      "configuredLabel": "已提供 reCAPTCHA 密钥（本地客户端运行时）",
      "localLabel": "仅本地索引数据库模式；无服务器端应用 Check 强制",
      "configuredDetail": "已配置 VITE_RECAPTCHA_SITE_KEY，而活动持久化在本地索引数据库中运行，没有远程 Firebase 服务器强制端点。",
      "localDetail": "库罗视频运行于本地索引数据库 / 网页视图模式；Firebase 应用 Check 令牌在此不由服务器强制执行。"
    },
    "checkup": {
      "passwordTitle": "密码凭据",
      "passwordDescHasPwd": "账号密码受 PBKDF2 SHA-256 保护。",
      "passwordDescGoogle": "账号通过谷歌登录，无本地密码。",
      "passwordVerified": "已验证",
      "passwordReview": "检查",
      "mfaTitle": "两步验证（基于时间的一次性密码 / 密钥）",
      "mfaDesc": "使用 6 位验证码或设备密钥保护登录与敏感操作。",
      "statusEnabled": "已启用",
      "statusDisabled": "已禁用",
      "recoveryTitle": "备用恢复代码",
      "recoveryDesc": "若验证器丢失，请妥善保管一次性备用代码。",
      "recoveryRemaining": "剩余 {count} 个",
      "sessionsTitle": "活动会话卫生",
      "sessionsDesc": "撤销超过 30 天未使用的陈旧或陌生设备。",
      "sessionsClean": "干净",
      "sessionsStale": "{count} 个陈旧",
      "appLockTitle": "本地应用锁（个人识别码）",
      "appLockDesc": "在后台运行或闲置后锁定应用屏幕。"
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "开放式 3D 影院、卡通渲染与绑定",
    "demo_ch_2": "合成器演奏、原声带与原声表演",
    "demo_ch_3": "4K 野生动物、极光与太空纪录片",
    "demo_ch_4": "4K 超高清、240 帧/秒慢动作与精密运动实验室",
    "demo_ch_5": "4K 科幻、风景之旅与世界纪录片"
  }
};

export const zhHansAnalytics = {
  "cards": {
    "geography": {
      "title": "地理分布",
      "subtitle": "按地区划分的观众占比",
      "expandLabel": "查看所有国家",
      "collapseLabel": "显示更少国家",
      "rows": {
        "af": {
      "label": "阿富汗"
   },
   "al": {
      "label": "阿尔巴尼亚"
   },
   "dz": {
      "label": "阿尔及利亚"
   },
   "ad": {
      "label": "安道尔"
   },
   "ao": {
      "label": "安哥拉"
   },
   "ag": {
      "label": "安提瓜和巴布达"
   },
   "ar": {
      "label": "阿根廷"
   },
   "am": {
      "label": "亚美尼亚"
   },
   "au": {
      "label": "澳大利亚"
   },
   "at": {
      "label": "奥地利"
   },
   "az": {
      "label": "阿塞拜疆"
   },
   "bs": {
      "label": "巴哈马"
   },
   "bh": {
      "label": "巴林"
   },
   "bd": {
      "label": "孟加拉国"
   },
   "bb": {
      "label": "巴巴多斯"
   },
   "by": {
      "label": "白俄罗斯"
   },
   "be": {
      "label": "比利时"
   },
   "bz": {
      "label": "伯利兹"
   },
   "bj": {
      "label": "贝宁"
   },
   "bt": {
      "label": "不丹"
   },
   "bo": {
      "label": "玻利维亚"
   },
   "ba": {
      "label": "波斯尼亚和黑塞哥维那"
   },
   "bw": {
      "label": "博茨瓦纳"
   },
   "br": {
      "label": "巴西"
   },
   "bn": {
      "label": "文莱"
   },
   "bg": {
      "label": "保加利亚"
   },
   "bf": {
      "label": "布基纳法索"
   },
   "bi": {
      "label": "布隆迪"
   },
   "kh": {
      "label": "柬埔寨"
   },
   "cm": {
      "label": "喀麦隆"
   },
   "ca": {
      "label": "加拿大"
   },
   "cv": {
      "label": "佛得角"
   },
   "cf": {
      "label": "中非共和国"
   },
   "td": {
      "label": "乍得"
   },
   "cl": {
      "label": "智利"
   },
   "cn": {
      "label": "中国"
   },
   "co": {
      "label": "哥伦比亚"
   },
   "km": {
      "label": "科摩罗"
   },
   "cr": {
      "label": "哥斯达黎加"
   },
   "hr": {
      "label": "克罗地亚"
   },
   "cu": {
      "label": "古巴"
   },
   "cy": {
      "label": "塞浦路斯"
   },
   "cz": {
      "label": "捷克共和国"
   },
   "cd": {
      "label": "刚果民主共和国"
   },
   "dk": {
      "label": "丹麦"
   },
   "dj": {
      "label": "吉布提"
   },
   "dm": {
      "label": "多米尼克"
   },
   "do": {
      "label": "多米尼加共和国"
   },
   "ec": {
      "label": "厄瓜多尔"
   },
   "eg": {
      "label": "埃及"
   },
   "sv": {
      "label": "萨尔瓦多"
   },
   "gq": {
      "label": "赤道几内亚"
   },
   "er": {
      "label": "厄立特里亚"
   },
   "ee": {
      "label": "爱沙尼亚"
   },
   "sz": {
      "label": "斯威士兰"
   },
   "et": {
      "label": "埃塞俄比亚"
   },
   "fm": {
      "label": "密克罗尼西亚联邦"
   },
   "fj": {
      "label": "斐济"
   },
   "fi": {
      "label": "芬兰"
   },
   "fr": {
      "label": "法国"
   },
   "ga": {
      "label": "加蓬"
   },
   "gm": {
      "label": "冈比亚"
   },
   "ge": {
      "label": "格鲁吉亚"
   },
   "de": {
      "label": "德国"
   },
   "gh": {
      "label": "加纳"
   },
   "gr": {
      "label": "希腊"
   },
   "gd": {
      "label": "格林纳达"
   },
   "gt": {
      "label": "危地马拉"
   },
   "gn": {
      "label": "几内亚"
   },
   "gw": {
      "label": "几内亚比绍"
   },
   "gy": {
      "label": "圭亚那"
   },
   "ht": {
      "label": "海地"
   },
   "va": {
      "label": "梵蒂冈"
   },
   "hn": {
      "label": "洪都拉斯"
   },
   "hu": {
      "label": "匈牙利"
   },
   "is": {
      "label": "冰岛"
   },
   "in": {
      "label": "印度"
   },
   "id": {
      "label": "印度尼西亚"
   },
   "ir": {
      "label": "伊朗"
   },
   "iq": {
      "label": "伊拉克"
   },
   "ie": {
      "label": "爱尔兰"
   },
   "il": {
      "label": "以色列"
   },
   "it": {
      "label": "意大利"
   },
   "ci": {
      "label": "科特迪瓦"
   },
   "jm": {
      "label": "牙买加"
   },
   "jp": {
      "label": "日本"
   },
   "jo": {
      "label": "约旦"
   },
   "kz": {
      "label": "哈萨克斯坦"
   },
   "ke": {
      "label": "肯尼亚"
   },
   "ki": {
      "label": "基里巴斯"
   },
   "kw": {
      "label": "科威特"
   },
   "kg": {
      "label": "吉尔吉斯斯坦"
   },
   "la": {
      "label": "老挝"
   },
   "lv": {
      "label": "拉脱维亚"
   },
   "lb": {
      "label": "黎巴嫩"
   },
   "ls": {
      "label": "莱索托"
   },
   "lr": {
      "label": "利比里亚"
   },
   "ly": {
      "label": "利比亚"
   },
   "li": {
      "label": "列支敦士登"
   },
   "lt": {
      "label": "立陶宛"
   },
   "lu": {
      "label": "卢森堡"
   },
   "mg": {
      "label": "马达加斯加"
   },
   "mw": {
      "label": "马拉维"
   },
   "my": {
      "label": "马来西亚"
   },
   "mv": {
      "label": "马尔代夫"
   },
   "ml": {
      "label": "马里"
   },
   "mt": {
      "label": "马耳他"
   },
   "mh": {
      "label": "马绍尔群岛"
   },
   "mr": {
      "label": "毛里塔尼亚"
   },
   "mu": {
      "label": "毛里求斯"
   },
   "mx": {
      "label": "墨西哥"
   },
   "md": {
      "label": "摩尔多瓦"
   },
   "mc": {
      "label": "摩纳哥"
   },
   "mn": {
      "label": "蒙古"
   },
   "me": {
      "label": "黑山"
   },
   "ma": {
      "label": "摩洛哥"
   },
   "mz": {
      "label": "莫桑比克"
   },
   "mm": {
      "label": "缅甸"
   },
   "na": {
      "label": "纳米比亚"
   },
   "nr": {
      "label": "瑙鲁语"
   },
   "np": {
      "label": "尼泊尔"
   },
   "nl": {
      "label": "荷兰"
   },
   "nz": {
      "label": "新西兰"
   },
   "ni": {
      "label": "尼加拉瓜"
   },
   "ne": {
      "label": "尼日尔"
   },
   "ng": {
      "label": "尼日利亚"
   },
   "kp": {
      "label": "朝鲜"
   },
   "mk": {
      "label": "北马其顿"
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
      "label": "帕劳"
   },
   "ps": {
      "label": "巴勒斯坦"
   },
   "pa": {
      "label": "巴拿马"
   },
   "pg": {
      "label": "巴布亚新几内亚"
   },
   "py": {
      "label": "巴拉圭"
   },
   "pe": {
      "label": "秘鲁"
   },
   "ph": {
      "label": "菲律宾"
   },
   "pl": {
      "label": "波兰"
   },
   "pt": {
      "label": "葡萄牙"
   },
   "qa": {
      "label": "卡塔尔"
   },
   "cg": {
      "label": "刚果共和国"
   },
   "ro": {
      "label": "罗马尼亚"
   },
   "ru": {
      "label": "俄罗斯"
   },
   "rw": {
      "label": "卢旺达"
   },
   "kn": {
      "label": "圣基茨和尼维斯"
   },
   "lc": {
      "label": "圣卢西亚"
   },
   "vc": {
      "label": "圣文森特和格林纳丁斯"
   },
   "ws": {
      "label": "萨摩亚"
   },
   "sm": {
      "label": "圣马力诺"
   },
   "st": {
      "label": "圣多美和普林西比"
   },
   "sa": {
      "label": "沙特阿拉伯"
   },
   "sn": {
      "label": "塞内加尔"
   },
   "rs": {
      "label": "塞尔维亚"
   },
   "sc": {
      "label": "塞舌尔"
   },
   "sl": {
      "label": "塞拉利昂"
   },
   "sg": {
      "label": "新加坡"
   },
   "sk": {
      "label": "斯洛伐克"
   },
   "si": {
      "label": "斯洛文尼亚"
   },
   "sb": {
      "label": "所罗门群岛"
   },
   "so": {
      "label": "索马里"
   },
   "za": {
      "label": "南非"
   },
   "kr": {
      "label": "韩国"
   },
   "ss": {
      "label": "南苏丹"
   },
   "es": {
      "label": "西班牙"
   },
   "lk": {
      "label": "斯里兰卡"
   },
   "sd": {
      "label": "苏丹"
   },
   "sr": {
      "label": "苏里南"
   },
   "se": {
      "label": "瑞典"
   },
   "ch": {
      "label": "瑞士"
   },
   "sy": {
      "label": "叙利亚"
   },
   "tj": {
      "label": "塔吉克斯坦"
   },
   "tz": {
      "label": "坦桑尼亚"
   },
   "th": {
      "label": "泰国"
   },
   "tl": {
      "label": "东帝汶"
   },
   "tg": {
      "label": "多哥"
   },
   "to": {
      "label": "汤加语"
   },
   "tt": {
      "label": "特立尼达和多巴哥"
   },
   "tn": {
      "label": "突尼斯"
   },
   "tm": {
      "label": "土库曼斯坦"
   },
   "tv": {
      "label": "图瓦卢"
   },
   "tr": {
      "label": "土耳其"
   },
   "ug": {
      "label": "乌干达"
   },
   "ua": {
      "label": "乌克兰"
   },
   "ae": {
      "label": "阿拉伯联合酋长国"
   },
   "gb": {
      "label": "英国"
   },
   "us": {
      "label": "美国"
   },
   "uy": {
      "label": "乌拉圭"
   },
   "uz": {
      "label": "乌兹别克斯坦"
   },
   "vu": {
      "label": "瓦努阿图"
   },
   "ve": {
      "label": "委内瑞拉"
   },
   "vn": {
      "label": "越南"
   },
   "ye": {
      "label": "也门"
   },
   "zm": {
      "label": "赞比亚"
   },
   "zw": {
      "label": "津巴布韦"
        },
        "other": {
          "label": "其他国家"
        }
      },
      "expandedRows": {
        "my": "马来西亚",
        "ph": "菲律宾",
        "gb": "英国",
        "kr": "韩国"
      }
    },
    "gender": {
      "title": "性别",
      "subtitle": "观众性别分布",
      "rows": {
        "male": {
          "label": "男性"
        },
        "female": {
          "label": "女性"
        },
        "user_specified": {
          "label": "用户自定"
        }
      }
    },
    "traffic_sources": {
      "title": "观众如何找到本频道",
      "subtitle": "主要流量获取来源",
      "rows": {
        "yt_search": {
          "label": "油管搜索"
        },
        "suggested": {
          "label": "推荐视频"
        },
        "browse": {
          "label": "浏览功能"
        },
        "external": {
          "label": "外部来源"
        },
        "channel_pages": {
          "label": "频道页面"
        },
        "playlists": {
          "label": "播放列表"
        },
        "notifications": {
          "label": "通知"
        },
        "other_sources": {
          "label": "其他来源"
        }
      }
    },
    "device_type": {
      "title": "设备类型",
      "subtitle": "用于观看本频道的设备",
      "rows": {
        "phone": {
          "label": "手机"
        },
        "laptop": {
          "label": "笔记本电脑"
        },
        "desktop": {
          "label": "台式电脑"
        },
        "television": {
          "label": "电视"
        },
        "tablet": {
          "label": "平板电脑"
        }
      }
    },
    "age": {
      "title": "年龄",
      "subtitle": "观众年龄组分布",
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
      "title": "热门字幕/字幕语言",
      "subtitle": "最常启用的字幕轨道",
      "rows": {
            "cc_af": {
          "label": "南非荷兰语"
     },
     "cc_sq": {
          "label": "阿尔巴尼亚语"
     },
     "cc_am": {
          "label": "阿姆哈拉语"
     },
     "cc_ar": {
          "label": "阿拉伯语"
     },
     "cc_arc": {
          "label": "阿拉姆语"
     },
     "cc_hy": {
          "label": "亚美尼亚语"
     },
     "cc_ay": {
          "label": "艾马拉语"
     },
     "cc_az": {
          "label": "阿塞拜疆语"
     },
     "cc_be": {
          "label": "白俄罗斯语"
     },
     "cc_bzj": {
          "label": "伯利兹克里奥尔语"
     },
     "cc_bn": {
          "label": "孟加拉语"
     },
     "cc_ber": {
          "label": "柏柏尔语"
     },
     "cc_bi": {
          "label": "比斯拉马语"
     },
     "cc_bs": {
          "label": "波斯尼亚语"
     },
     "cc_bg": {
          "label": "保加利亚语"
     },
     "cc_my": {
          "label": "缅甸语"
     },
     "cc_ca": {
          "label": "加泰罗尼亚语"
     },
     "cc_ny": {
          "label": "齐切瓦语"
     },
     "cc_chb": {
          "label": "奇巴尔韦语"
     },
     "cc_zh-Hans": {
          "label": "中文（简体）"
     },
     "cc_zh-TW": {
          "label": "中文（台湾）"
     },
     "cc_zh-Hant": {
          "label": "中文（繁体）"
     },
     "cc_zdj": {
          "label": "科摩罗语"
     },
     "cc_hr": {
          "label": "克罗地亚语"
     },
     "cc_cs": {
          "label": "捷克语"
     },
     "cc_da": {
          "label": "丹麦语"
     },
     "cc_prs": {
          "label": "达里语"
     },
     "cc_nl": {
          "label": "荷兰语"
     },
     "cc_dz": {
          "label": "宗卡语"
     },
     "cc_en": {
          "label": "英语"
     },
     "cc_et": {
          "label": "爱沙尼亚语"
     },
     "cc_hif": {
          "label": "斐济印地语"
     },
     "cc_fj": {
          "label": "斐济语"
     },
     "cc_fil": {
          "label": "菲律宾语"
     },
     "cc_fi": {
          "label": "芬兰语"
     },
     "cc_fr": {
          "label": "法语"
     },
     "cc_ka": {
          "label": "格鲁吉亚语"
     },
     "cc_de": {
          "label": "德语"
     },
     "cc_gil": {
          "label": "吉尔伯特语"
     },
     "cc_el": {
          "label": "希腊语"
     },
     "cc_gn": {
          "label": "瓜拉尼语"
     },
     "cc_ht": {
          "label": "海地克里奥尔语"
     },
     "cc_he": {
          "label": "希伯来语"
     },
     "cc_hz": {
          "label": "赫雷罗语"
     },
     "cc_hi": {
          "label": "印地语"
     },
     "cc_ho": {
          "label": "希里莫图语"
     },
     "cc_hu": {
          "label": "匈牙利语"
     },
     "cc_is": {
          "label": "冰岛语"
     },
     "cc_id": {
          "label": "印度尼西亚语"
     },
     "cc_ga": {
          "label": "爱尔兰语"
     },
     "cc_it": {
          "label": "意大利语"
     },
     "cc_jam": {
          "label": "牙买加帕托瓦语"
     },
     "cc_ja": {
          "label": "日语"
     },
     "cc_jv": {
          "label": "爪哇语"
     },
     "cc_kck": {
          "label": "卡兰加语"
     },
     "cc_kk": {
          "label": "哈萨克语"
     },
     "cc_km": {
          "label": "高棉语"
     },
     "cc_naq": {
          "label": "科伊科伊语"
     },
     "cc_khi": {
          "label": "科伊桑语"
     },
     "cc_kg": {
          "label": "刚果语"
     },
     "cc_rw": {
          "label": "卢旺达语"
     },
     "cc_rn": {
          "label": "基隆迪语"
     },
     "cc_ko": {
          "label": "韩语"
     },
     "cc_kwn": {
          "label": "宽加利语"
     },
     "cc_ky": {
          "label": "吉尔吉斯语"
     },
     "cc_lo": {
          "label": "老挝语"
     },
     "cc_la": {
          "label": "拉丁语"
     },
     "cc_lv": {
          "label": "拉脱维亚语"
     },
     "cc_ln": {
          "label": "林加拉语"
     },
     "cc_lt": {
          "label": "立陶宛语"
     },
     "cc_loz": {
          "label": "洛齐语"
     },
     "cc_lb": {
          "label": "卢森堡语"
     },
     "cc_mk": {
          "label": "马其顿语"
     },
     "cc_mg": {
          "label": "马达加斯加语"
     },
     "cc_ms": {
          "label": "马来语"
     },
     "cc_dv": {
          "label": "马尔代夫语"
     },
     "cc_mt": {
          "label": "马耳他语"
     },
     "cc_mh": {
          "label": "马绍尔语"
     },
     "cc_mfe": {
          "label": "毛里求斯克里奥尔语"
     },
     "cc_mn": {
          "label": "蒙古语"
     },
     "cc_cnr": {
          "label": "黑山语"
     },
     "cc_mi": {
          "label": "毛利语"
     },
     "cc_na": {
          "label": "瑙鲁语"
     },
     "cc_ndc": {
          "label": "恩道语"
     },
     "cc_ng": {
          "label": "恩东加语"
     },
     "cc_ne": {
          "label": "尼泊尔语"
     },
     "cc_nzs": {
          "label": "新西兰手语"
     },
     "cc_nde": {
          "label": "北恩德贝莱语"
     },
     "cc_nso": {
          "label": "北索托语"
     },
     "cc_nb": {
          "label": "挪威书面语"
     },
     "cc_nn": {
          "label": "挪威新挪威语"
     },
     "cc_pau": {
          "label": "帕劳语"
     },
     "cc_ps": {
          "label": "普什图语"
     },
     "cc_fa": {
          "label": "波斯语（法尔西语）"
     },
     "cc_pl": {
          "label": "波兰语"
     },
     "cc_pt": {
          "label": "葡萄牙语"
     },
     "cc_qu": {
          "label": "克丘亚语"
     },
     "cc_ro": {
          "label": "罗马尼亚语"
     },
     "cc_rm": {
          "label": "罗曼什语"
     },
     "cc_ru": {
          "label": "俄语"
     },
     "cc_smi": {
          "label": "萨米语"
     },
     "cc_sm": {
          "label": "萨摩亚语"
     },
     "cc_sg": {
          "label": "桑戈语"
     },
     "cc_sr": {
          "label": "塞尔维亚语"
     },
     "cc_crs": {
          "label": "塞舌尔克里奥尔语"
     },
     "cc_sn": {
          "label": "绍纳语"
     },
     "cc_si": {
          "label": "僧伽罗语"
     },
     "cc_sk": {
          "label": "斯洛伐克语"
     },
     "cc_sl": {
          "label": "斯洛文尼亚语"
     },
     "cc_so": {
          "label": "索马里语"
     },
     "cc_ckb": {
          "label": "索拉尼语"
     },
     "cc_sot": {
          "label": "索托语"
     },
     "cc_nr": {
          "label": "南恩德贝莱语"
     },
     "cc_st": {
          "label": "南索托语"
     },
     "cc_es": {
          "label": "西班牙语"
     },
     "cc_su": {
          "label": "巽他语"
     },
     "cc_sw": {
          "label": "斯瓦希里语"
     },
     "cc_ss": {
          "label": "斯威士语"
     },
     "cc_sv": {
          "label": "瑞典语"
     },
     "cc_tg": {
          "label": "塔吉克语"
     },
     "cc_ta": {
          "label": "泰米尔语"
     },
     "cc_tet": {
          "label": "德顿语"
     },
     "cc_th": {
          "label": "泰语"
     },
     "cc_ti": {
          "label": "提格里尼亚语"
     },
     "cc_tpi": {
          "label": "托克皮辛语"
     },
     "cc_toi": {
          "label": "汤加语"
     },
     "cc_to": {
          "label": "汤加语"
     },
     "cc_lua": {
          "label": "奇卢巴语"
     },
     "cc_ts": {
          "label": "聪加语"
     },
     "cc_tn": {
          "label": "茨瓦纳语"
     },
     "cc_tr": {
          "label": "土耳其语"
     },
     "cc_tk": {
          "label": "土库曼语"
     },
     "cc_tvl": {
          "label": "图瓦卢语"
     },
     "cc_uk": {
          "label": "乌克兰语"
     },
     "cc_pov": {
          "label": "上几内亚克里奥尔语"
     },
     "cc_ur": {
          "label": "乌尔都语"
     },
     "cc_uz": {
          "label": "乌兹别克语"
     },
     "cc_ve": {
          "label": "文达语"
     },
     "cc_vi": {
          "label": "越南语"
     },
     "cc_xh": {
          "label": "科萨语"
     },
     "cc_zsl": {
          "label": "津巴布韦手语"
     },
     "cc_zu": {
          "label": "祖鲁语"
        },
        "cc_other": {
          "label": "其他语言"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "粉丝观看时长",
      "subtitle": "按关注状态划分的观看时长",
      "rows": {
        "subscribed": {
          "label": "已关注"
        },
        "not_subscribed": {
          "label": "未关注"
        }
      }
    },
    "returning_vs_new": {
      "title": "回访观众与新观众",
      "subtitle": "忠实观众留存与新触达对比",
      "rows": {
        "returning": {
          "label": "回访观众"
        },
        "new": {
          "label": "新观众"
        }
      }
    },
    "viewer_activity": {
      "title": "观众活跃度",
      "subtitle": "相对每日活跃指数（0–100分）",
      "peakBadge": "峰值：周六（96）",
      "rows": {
        "mon": {
          "label": "周一",
          "shortLabel": "周一"
        },
        "tue": {
          "label": "周二",
          "shortLabel": "周二"
        },
        "wed": {
          "label": "周三",
          "shortLabel": "周三"
        },
        "thu": {
          "label": "周四",
          "shortLabel": "周四"
        },
        "fri": {
          "label": "周五",
          "shortLabel": "周五"
        },
        "sat": {
          "label": "周六",
          "shortLabel": "周六"
        },
        "sun": {
          "label": "周日",
          "shortLabel": "周日"
        }
      }
    },
    "active_hours": {
      "title": "最活跃观看时段",
      "subtitle": "每4小时时段的相对观看密度指数",
      "peakBadge": "峰值：20:00–24:00",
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
      "title": "观众兴趣",
      "subtitle": "观众中最受欢迎的内容类别",
      "rows": {
        "gaming": {
          "label": "游戏"
        },
        "technology": {
          "label": "科技"
        },
        "entertainment": {
          "label": "娱乐"
        },
        "animation": {
          "label": "动画"
        },
        "music": {
          "label": "音乐"
        },
        "education": {
          "label": "教育"
        }
      }
    },
    "operating_systems": {
      "title": "操作系统",
      "subtitle": "观众会话中使用的平台",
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
      "title": "平均观看时长",
      "subtitle": "观众会话时长分布",
      "peakBadge": "最佳区间：5–10分钟",
      "rows": {
        "under_1": {
          "label": "不足1分钟",
          "shortLabel": "<1分钟"
        },
        "1_3": {
          "label": "1–3分钟",
          "shortLabel": "1-3分钟"
        },
        "3_5": {
          "label": "3–5分钟",
          "shortLabel": "3-5分钟"
        },
        "5_10": {
          "label": "5–10分钟",
          "shortLabel": "5-10分钟"
        },
        "10_20": {
          "label": "10–20分钟",
          "shortLabel": "10-20分钟"
        },
        "over_20": {
          "label": "超过20分钟",
          "shortLabel": ">20分钟"
        }
      }
    },
    "viewing_frequency": {
      "title": "观看频率",
      "subtitle": "观众回访观看的频率",
      "rows": {
        "daily": {
          "label": "每日"
        },
        "several_week": {
          "label": "每周多次"
        },
        "weekly": {
          "label": "每周"
        },
        "several_month": {
          "label": "每月多次"
        },
        "rarely": {
          "label": "很少"
        }
      }
    },
    "content_discovery": {
      "title": "内容发现",
      "subtitle": "观众如何发现单个视频",
      "rows": {
        "search_results": {
          "label": "搜索结果"
        },
        "recommendations": {
          "label": "推荐"
        },
        "home_feed": {
          "label": "首页动态"
        },
        "shared_links": {
          "label": "分享链接"
        },
        "disc_playlists": {
          "label": "播放列表"
        },
        "channel_profile": {
          "label": "频道主页"
        }
      }
    },
    "audience_engagement": {
      "title": "观众互动",
      "subtitle": "观众互动行为分布",
      "rows": {
        "likes": {
          "label": "点赞"
        },
        "comments": {
          "label": "评论"
        },
        "shares": {
          "label": "分享"
        },
        "playlist_saves": {
          "label": "播放列表收藏"
        },
        "other_interactions": {
          "label": "其他互动"
        }
      }
    },
    "location_type": {
      "title": "观众所在地类型",
      "subtitle": "观众所处的地理环境",
      "rows": {
        "urban": {
          "label": "城市"
        },
        "suburban": {
          "label": "郊区"
        },
        "rural": {
          "label": "乡村"
        }
      }
    },
    "audience_language": {
      "title": "观众语言",
      "subtitle": "主要口语/所选语言（与字幕无关）",
      "rows": {
            "lang_af": {
          "label": "南非荷兰语"
     },
     "lang_sq": {
          "label": "阿尔巴尼亚语"
     },
     "lang_am": {
          "label": "阿姆哈拉语"
     },
     "lang_ar": {
          "label": "阿拉伯语"
     },
     "lang_arc": {
          "label": "阿拉姆语"
     },
     "lang_hy": {
          "label": "亚美尼亚语"
     },
     "lang_ay": {
          "label": "艾马拉语"
     },
     "lang_az": {
          "label": "阿塞拜疆语"
     },
     "lang_be": {
          "label": "白俄罗斯语"
     },
     "lang_bzj": {
          "label": "伯利兹克里奥尔语"
     },
     "lang_bn": {
          "label": "孟加拉语"
     },
     "lang_ber": {
          "label": "柏柏尔语"
     },
     "lang_bi": {
          "label": "比斯拉马语"
     },
     "lang_bs": {
          "label": "波斯尼亚语"
     },
     "lang_bg": {
          "label": "保加利亚语"
     },
     "lang_my": {
          "label": "缅甸语"
     },
     "lang_ca": {
          "label": "加泰罗尼亚语"
     },
     "lang_ny": {
          "label": "齐切瓦语"
     },
     "lang_chb": {
          "label": "奇巴尔韦语"
     },
     "lang_zh-Hans": {
          "label": "中文（简体）"
     },
     "lang_zh-TW": {
          "label": "中文（台湾）"
     },
     "lang_zh-Hant": {
          "label": "中文（繁体）"
     },
     "lang_zdj": {
          "label": "科摩罗语"
     },
     "lang_hr": {
          "label": "克罗地亚语"
     },
     "lang_cs": {
          "label": "捷克语"
     },
     "lang_da": {
          "label": "丹麦语"
     },
     "lang_prs": {
          "label": "达里语"
     },
     "lang_nl": {
          "label": "荷兰语"
     },
     "lang_dz": {
          "label": "宗卡语"
     },
     "lang_en": {
          "label": "英语"
     },
     "lang_et": {
          "label": "爱沙尼亚语"
     },
     "lang_hif": {
          "label": "斐济印地语"
     },
     "lang_fj": {
          "label": "斐济语"
     },
     "lang_fil": {
          "label": "菲律宾语"
     },
     "lang_fi": {
          "label": "芬兰语"
     },
     "lang_fr": {
          "label": "法语"
     },
     "lang_ka": {
          "label": "格鲁吉亚语"
     },
     "lang_de": {
          "label": "德语"
     },
     "lang_gil": {
          "label": "吉尔伯特语"
     },
     "lang_el": {
          "label": "希腊语"
     },
     "lang_gn": {
          "label": "瓜拉尼语"
     },
     "lang_ht": {
          "label": "海地克里奥尔语"
     },
     "lang_he": {
          "label": "希伯来语"
     },
     "lang_hz": {
          "label": "赫雷罗语"
     },
     "lang_hi": {
          "label": "印地语"
     },
     "lang_ho": {
          "label": "希里莫图语"
     },
     "lang_hu": {
          "label": "匈牙利语"
     },
     "lang_is": {
          "label": "冰岛语"
     },
     "lang_id": {
          "label": "印度尼西亚语"
     },
     "lang_ga": {
          "label": "爱尔兰语"
     },
     "lang_it": {
          "label": "意大利语"
     },
     "lang_jam": {
          "label": "牙买加帕托瓦语"
     },
     "lang_ja": {
          "label": "日语"
     },
     "lang_jv": {
          "label": "爪哇语"
     },
     "lang_kck": {
          "label": "卡兰加语"
     },
     "lang_kk": {
          "label": "哈萨克语"
     },
     "lang_km": {
          "label": "高棉语"
     },
     "lang_naq": {
          "label": "科伊科伊语"
     },
     "lang_khi": {
          "label": "科伊桑语"
     },
     "lang_kg": {
          "label": "刚果语"
     },
     "lang_rw": {
          "label": "卢旺达语"
     },
     "lang_rn": {
          "label": "基隆迪语"
     },
     "lang_ko": {
          "label": "韩语"
     },
     "lang_kwn": {
          "label": "宽加利语"
     },
     "lang_ky": {
          "label": "吉尔吉斯语"
     },
     "lang_lo": {
          "label": "老挝语"
     },
     "lang_la": {
          "label": "拉丁语"
     },
     "lang_lv": {
          "label": "拉脱维亚语"
     },
     "lang_ln": {
          "label": "林加拉语"
     },
     "lang_lt": {
          "label": "立陶宛语"
     },
     "lang_loz": {
          "label": "洛齐语"
     },
     "lang_lb": {
          "label": "卢森堡语"
     },
     "lang_mk": {
          "label": "马其顿语"
     },
     "lang_mg": {
          "label": "马达加斯加语"
     },
     "lang_ms": {
          "label": "马来语"
     },
     "lang_dv": {
          "label": "马尔代夫语"
     },
     "lang_mt": {
          "label": "马耳他语"
     },
     "lang_mh": {
          "label": "马绍尔语"
     },
     "lang_mfe": {
          "label": "毛里求斯克里奥尔语"
     },
     "lang_mn": {
          "label": "蒙古语"
     },
     "lang_cnr": {
          "label": "黑山语"
     },
     "lang_mi": {
          "label": "毛利语"
     },
     "lang_na": {
          "label": "瑙鲁语"
     },
     "lang_ndc": {
          "label": "恩道语"
     },
     "lang_ng": {
          "label": "恩东加语"
     },
     "lang_ne": {
          "label": "尼泊尔语"
     },
     "lang_nzs": {
          "label": "新西兰手语"
     },
     "lang_nde": {
          "label": "北恩德贝莱语"
     },
     "lang_nso": {
          "label": "北索托语"
     },
     "lang_nb": {
          "label": "挪威书面语"
     },
     "lang_nn": {
          "label": "挪威新挪威语"
     },
     "lang_pau": {
          "label": "帕劳语"
     },
     "lang_ps": {
          "label": "普什图语"
     },
     "lang_fa": {
          "label": "波斯语（法尔西语）"
     },
     "lang_pl": {
          "label": "波兰语"
     },
     "lang_pt": {
          "label": "葡萄牙语"
     },
     "lang_qu": {
          "label": "克丘亚语"
     },
     "lang_ro": {
          "label": "罗马尼亚语"
     },
     "lang_rm": {
          "label": "罗曼什语"
     },
     "lang_ru": {
          "label": "俄语"
     },
     "lang_smi": {
          "label": "萨米语"
     },
     "lang_sm": {
          "label": "萨摩亚语"
     },
     "lang_sg": {
          "label": "桑戈语"
     },
     "lang_sr": {
          "label": "塞尔维亚语"
     },
     "lang_crs": {
          "label": "塞舌尔克里奥尔语"
     },
     "lang_sn": {
          "label": "绍纳语"
     },
     "lang_si": {
          "label": "僧伽罗语"
     },
     "lang_sk": {
          "label": "斯洛伐克语"
     },
     "lang_sl": {
          "label": "斯洛文尼亚语"
     },
     "lang_so": {
          "label": "索马里语"
     },
     "lang_ckb": {
          "label": "索拉尼语"
     },
     "lang_sot": {
          "label": "索托语"
     },
     "lang_nr": {
          "label": "南恩德贝莱语"
     },
     "lang_st": {
          "label": "南索托语"
     },
     "lang_es": {
          "label": "西班牙语"
     },
     "lang_su": {
          "label": "巽他语"
     },
     "lang_sw": {
          "label": "斯瓦希里语"
     },
     "lang_ss": {
          "label": "斯威士语"
     },
     "lang_sv": {
          "label": "瑞典语"
     },
     "lang_tg": {
          "label": "塔吉克语"
     },
     "lang_ta": {
          "label": "泰米尔语"
     },
     "lang_tet": {
          "label": "德顿语"
     },
     "lang_th": {
          "label": "泰语"
     },
     "lang_ti": {
          "label": "提格里尼亚语"
     },
     "lang_tpi": {
          "label": "托克皮辛语"
     },
     "lang_toi": {
          "label": "汤加语"
     },
     "lang_to": {
          "label": "汤加语"
     },
     "lang_lua": {
          "label": "奇卢巴语"
     },
     "lang_ts": {
          "label": "聪加语"
     },
     "lang_tn": {
          "label": "茨瓦纳语"
     },
     "lang_tr": {
          "label": "土耳其语"
     },
     "lang_tk": {
          "label": "土库曼语"
     },
     "lang_tvl": {
          "label": "图瓦卢语"
     },
     "lang_uk": {
          "label": "乌克兰语"
     },
     "lang_pov": {
          "label": "上几内亚克里奥尔语"
     },
     "lang_ur": {
          "label": "乌尔都语"
     },
     "lang_uz": {
          "label": "乌兹别克语"
     },
     "lang_ve": {
          "label": "文达语"
     },
     "lang_vi": {
          "label": "越南语"
     },
     "lang_xh": {
          "label": "科萨语"
     },
     "lang_zsl": {
          "label": "津巴布韦手语"
     },
     "lang_zu": {
          "label": "祖鲁语"
     },
        "lang_other": {
          "label": "其他"
        }
      }
    }
  },
  "peakActivityBadgeTemplate": "峰值：{label}（{value}）",
  "peakHourBadgeTemplate": "峰值：{range}"
};

export const zhHansUi = {
  onboardingInterests: {
    Anime: "当季新番",
    Gaming: "游戏与电竞",
    Music: "音乐与日本流行音乐",
    VTuber: "虚拟主播",
    Tech: "科技与编程",
    Art: "插画与设计",
    Cosplay: "Cosplay 与活动",
    Tutorial: "技巧与教程",
  },
  channelVideoFilters: {
    latest: "最新",
    popular: "最热",
    oldest: "最早",
    public: "公开",
    private: "私密",
  },
  badgeRarityLabels: {
    common: "普通",
    rare: "稀有",
    epic: "史诗",
    legendary: "传说",
    limited: "限定",
  },
  profileMascotAvatars: {
    cheerful: "开朗章鱼",
    gamer: "游戏章鱼",
    music: "音乐章鱼",
    artist: "画家章鱼",
    idol: "偶像章鱼",
    mecha: "机甲章鱼",
  },
  settingsFeedbackCategories: {
    other: "通用",
    playback: "播放器与弹幕",
    accessibility: "字幕与界面",
    bug: "故障与崩溃",
    feature: "功能建议",
    safety: "安全与隐私",
  },
  postComposer: {
    vibes: {
      update: "动态",
      sakuga: "作画",
      music: "音乐",
      discussion: "讨论",
      bts: "幕后花絮",
    },
    templates: {
      release: {
        label: "上映公告",
        text: "最新一集已上线！哪一幕最让你心跳加速？#新番 #动画",
      },
      tanya: {
        label: "问粉丝",
        text: "你投本周最佳时刻或角色一票给谁？在评论区分享你的想法！#动画",
      },
      sakuga: {
        label: "作画聚焦",
        text: "逐帧解析我们最喜欢的高潮场景，动作细节太绝了！#作画",
      },
      bts: {
        label: "幕后花絮",
        text: "本周制作流程抢先看，进入最终渲染前先睹为快！#幕后花絮",
      },
    },
  },
  preflightQa: {
    capability: {
      confirmed: "已确认",
      estimated: "预估",
      unsupported: "不支持",
    },
    severity: {
      critical: "严重（阻止发布）",
      warning: "警告（可忽略）",
      informational: "提示信息",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "库罗视频横屏电影感开场",
    clip_synth_session: "合成器与现场录音室音频会话",
    clip_elephants_reel: "机甲动画与 3D 渲染合集",
    clip_sakura_concert: "库罗祭之夜音乐节精选",
    clip_glacier_expedition: "海洋与北极纪录片",
    clip_vertical_short: "库罗视频竖屏短视频片段",
    clip_moon_tycho: "第谷环形山高清延时摄影",
    clip_fractal_cube: "60帧/秒分形立方体着色器模拟",
    clip_ocean_splash: "120帧/秒海浪慢动作",
    clip_short_cosplay: "库罗视频角色服装预告",
    clip_bbb_nest: "经典晨间动画片段",
    clip_kangaroo_wild: "澳大利亚野生动物与自然片段",
  },
  studioPostingPicks: {
    pick_1: "库罗祭音乐节",
    pick_2: "工作室动画片段",
    pick_3: "樱花短片精选",
  },
  studioShortsMode: {
    audioSakuraBeat: "樱花波浪低保真音乐",
    backdrops: {
      none: "无背景",
      stage_sakura: "节日舞台",
      stage_glacier: "北欧冰川",
      stage_aurora: "极光",
    },
  },
  playerFeedbackIssues: {
    endless_buffering: "无限缓冲",
    playback_stuttering: "播放卡顿",
    page_hijacking: "页面劫持",
    progress_not_working: "进度条不工作",
    black_screen: "黑屏",
    av_out_of_sync: "音画不同步",
    danmu_not_displayed: "弹幕不显示",
    poor_quality: "视频画质差",
  },
  reportReasons: {
    spam: "垃圾内容或误导性内容",
    copyright: "侵犯版权 / 转载",
    harassment: "仇恨言论或骚扰",
    inappropriate: "成人内容 / 露骨暴力",
    other: "其他",
  },
  timelineReactions: {
    hype: "燃",
    funny: "搞笑",
    amazed: "惊讶",
    moved: "感动",
    love: "喜爱",
    awesome: "太棒了",
  },
  channelTabs: {
    home: "首页",
    video: "视频",
    short: "短视频",
    live: "直播",
    playlist: "播放列表",
    posts: "动态",
  },
  downloadFilterTabs: {
    all: "全部",
    anime: "动画",
    original: "原创",
    mv: "音乐视频与音乐",
  },
  helpCenter: {
    quickTags: {
      Danmaku: "弹幕",
      Subtitle: "字幕",
      "60FPS": "60帧/秒",
      Download: "下载",
      PiP: "画中画",
      Account: "账号",
    },
    categories: {
      "Account" : "账号与个人资料",
      "Watching videos": "播放与 60帧/秒",
      "Uploading videos": "创作者工作室",
      "Comments" : "评论与弹幕",
      "Security & privacy": "安全与隐私",
      "Technical issues": "故障与技术",
      " Other" : "其他",
    },
    topicSettingsMap: {
      "Video Playback": "播放设置",
      "Accessibility & Display": "无障碍设置",
      "Library & Offline": "下载设置",
      "Notifications & Digest": "通知设置",
      "Security & Privacy": "安全与隐私",
      "Anti-Harassment & Safety": "评论安全",
      "Time Management & Wellbeing": "数字健康",
      "Interaction & Community": "互动设置",
      "Account & Profile": "账号设置",
      "Subscriptions & Feed": "订阅流设置",
      "Creator Studio": "打开创作者工作室",
      "KuroShorts" : "打开库罗短视频",
      "Technical Support": "帮助与诊断",
    },
  },
  homeFeedTabs: {
    recommended: "推荐",
    popular: "热门",
    latest: "最新",
    following: "关注",
  },
  memoriesTimezones: {
     "Pacific/Niue": "纽埃 (GMT: -11)",
     "Pacific/Pago_Pago": "帕果帕果 (GMT: -11)",
     "America/Adak": "阿达克 (GMT: -10)",
     "Pacific/Honolulu": "檀香山 (GMT: -10)",
     "Pacific/Rarotonga": "拉罗汤加 (GMT: -10)",
     "Pacific/Tahiti": "大溪地 (GMT: -10)",
     "Pacific/Marquesas": "马克萨斯 (GMT: -9:30)",
     "America/Anchorage": "安克雷奇 (GMT: -9)",
     "America/Juneau": "朱诺 (GMT: -9)",
     "America/Metlakatla": "梅特拉卡特拉 (GMT: -9)",
     "America/Nome": "诺姆 (GMT: -9)",
     "America/Sitka": "锡特卡 (GMT: -9)",
     "America/Yakutat": "亚库塔特 (GMT: -9)",
     "Pacific/Gambier": "甘比尔 (GMT: -9)",
     "America/Los_Angeles": "洛杉矶 (GMT: -8)",
     "America/Tijuana": "蒂华纳 (GMT: -8)",
     "America/Vancouver": "温哥华 (GMT: -8)",
     "Pacific/Pitcairn": "皮特凯恩 (GMT: -8)",
     "America/Boise": "博伊西 (GMT: -7)",
     "America/Cambridge_Bay": "剑桥湾 (GMT: -7)",
     "America/Ciudad_Juarez": "华雷斯城 (GMT: -7)",
     "America/Dawson": "道森 (GMT: -7)",
     "America/Dawson_Creek": "道森克里克 (GMT: -7)",
     "America/Denver": "丹佛 (GMT: -7)",
     "America/Edmonton": "埃德蒙顿 (GMT: -7)",
     "America/Fort_Nelson": "纳尔逊堡 (GMT: -7)",
     "America/Hermosillo": "埃莫西约 (GMT: -7)",
     "America/Inuvik": "伊努维克 (GMT: -7)",
     "America/Mazatlan": "马萨特兰 (GMT: -7)",
     "America/Phoenix": "菲尼克斯 (GMT: -7)",
     "America/Whitehorse": "怀特霍斯 (GMT: -7)",
     "America/Bahia_Banderas": "巴伊亚德班德拉斯 (GMT: -6)",
     "America/Belize": "伯利兹 (GMT: -6)",
     "America/Chicago": "芝加哥 (GMT: -6)",
     "America/Chihuahua": "奇瓦瓦 (GMT: -6)",
     "America/Costa_Rica": "哥斯达黎加 (GMT: -6)",
     "America/El_Salvador": "萨尔瓦多 (GMT: -6)",
     "America/Guatemala": "危地马拉 (GMT: -6)",
     "America/Indiana/Knox": "诺克斯 (GMT: -6)",
     "America/Indiana/Tell_City": "特尔城 (GMT: -6)",
     "America/Managua": "马那瓜 (GMT: -6)",
     "America/Matamoros": "马塔莫罗斯 (GMT: -6)",
     "America/Menominee": "梅诺米尼 (GMT: -6)",
     "America/Merida": "梅里达 (GMT: -6)",
     "America/Mexico_City": "墨西哥城 (GMT: -6)",
     "America/Monterrey": "蒙特雷 (GMT: -6)",
     "America/North_Dakota/Beulah": "比尤拉 (GMT: -6)",
     "America/North_Dakota/Center": "中心 (GMT: -6)",
     "America/North_Dakota/New_Salem": "新塞勒姆 (GMT: -6)",
     "America/Ojinaga": "奥希纳加 (GMT: -6)",
     "America/Rankin_Inlet": "兰金因莱特 (GMT: -6)",
     "America/Regina": "里贾纳 (GMT: -6)",
     "America/Resolute": "雷索卢特 (GMT: -6)",
     "America/Swift_Current": "斯威夫特卡伦特 (GMT: -6)",
     "America/Tegucigalpa": "特古西加尔巴 (GMT: -6)",
     "America/Winnipeg": "温尼伯 (GMT: -6)",
     "Pacific/Galapagos": "加拉帕戈斯 (GMT: -6)",
     "America/Bogota": "波哥大 (GMT: -5)",
     "America/Cancun": "坎昆 (GMT: -5)",
     "America/Detroit": "底特律 (GMT: -5)",
     "America/Eirunepe": "埃鲁内佩 (GMT: -5)",
     "America/Grand_Turk": "大特克 (GMT: -5)",
     "America/Guayaquil": "瓜亚基尔 (GMT: -5)",
     "America/Havana": "哈瓦那 (GMT: -5)",
     "America/Indiana/Indianapolis": "印第安纳波利斯 (GMT: -5)",
     "America/Indiana/Marengo": "马伦戈 (GMT: -5)",
     "America/Indiana/Petersburg": "彼得堡 (GMT: -5)",
     "America/Indiana/Vevay": "韦韦 (GMT: -5)",
     "America/Indiana/Vincennes": "文森斯 (GMT: -5)",
     "America/Indiana/Winamac": "温纳马克 (GMT: -5)",
     "America/Iqaluit": "伊魁特 (GMT: -5)",
     "America/Jamaica": "牙买加 (GMT: -5)",
     "America/Kentucky/Louisville": "路易斯维尔 (GMT: -5)",
     "America/Kentucky/Monticello": "蒙蒂塞洛 (GMT: -5)",
     "America/Lima": "利马 (GMT: -5)",
     "America/New_York": "纽约 (GMT: -5)",
     "America/Panama": "巴拿马 (GMT: -5)",
     "America/Port-au-Prince": "太子港 (GMT: -5)",
     "America/Rio_Branco": "里奥布朗库 (GMT: -5)",
     "America/Toronto": "多伦多 (GMT: -5)",
     "Pacific/Easter": "复活节岛 (GMT: -5)",
     "America/Barbados": "巴巴多斯 (GMT: -4)",
     "America/Boa_Vista": "博阿维斯塔 (GMT: -4)",
     "America/Campo_Grande": "大坎普 (GMT: -4)",
     "America/Caracas": "加拉加斯 (GMT: -4)",
     "America/Cuiaba": "库亚巴 (GMT: -4)",
     "America/Glace_Bay": "格雷斯湾 (GMT: -4)",
     "America/Goose_Bay": "古斯湾 (GMT: -4)",
     "America/Guyana": "圭亚那 (GMT: -4)",
     "America/Halifax": "哈利法克斯 (GMT: -4)",
     "America/La_Paz": "拉巴斯 (GMT: -4)",
     "America/Manaus": "马瑙斯 (GMT: -4)",
     "America/Martinique": "马提尼克 (GMT: -4)",
     "America/Moncton": "蒙克顿 (GMT: -4)",
     "America/Porto_Velho": "波多韦柳 (GMT: -4)",
     "America/Puerto_Rico": "波多黎各 (GMT: -4)",
     "America/Santo_Domingo": "圣多明各 (GMT: -4)",
     "America/Thule": "图勒 (GMT: -4)",
     "Atlantic/Bermuda": "百慕大 (GMT: -4)",
     "America/St_Johns": "圣约翰斯 (GMT: -3:30)",
     "America/Araguaina": "阿拉瓜伊纳 (GMT: -3)",
     "America/Argentina/Buenos_Aires": "布宜诺斯艾利斯 (GMT: -3)",
     "America/Argentina/Catamarca": "卡塔马卡 (GMT: -3)",
     "America/Argentina/Cordoba": "科尔多瓦 (GMT: -3)",
     "America/Argentina/Jujuy": "胡胡伊 (GMT: -3)",
     "America/Argentina/La_Rioja": "拉里奥哈 (GMT: -3)",
     "America/Argentina/Mendoza": "门多萨 (GMT: -3)",
     "America/Argentina/Rio_Gallegos": "里奥加耶戈斯 (GMT: -3)",
     "America/Argentina/Salta": "萨尔塔 (GMT: -3)",
     "America/Argentina/San_Juan": "圣胡安 (GMT: -3)",
     "America/Argentina/San_Luis": "圣路易斯 (GMT: -3)",
     "America/Argentina/Tucuman": "图库曼 (GMT: -3)",
     "America/Argentina/Ushuaia": "乌斯怀亚 (GMT: -3)",
     "America/Asuncion": "亚松森 (GMT: -3)",
     "America/Bahia": "巴伊亚 (GMT: -3)",
     "America/Belem": "贝伦 (GMT: -3)",
     "America/Cayenne": "卡宴 (GMT: -3)",
     "America/Coyhaique": "科伊艾克 (GMT: -3)",
     "America/Fortaleza": "福塔莱萨 (GMT: -3)",
     "America/Maceio": "马塞约 (GMT: -3)",
     "America/Miquelon": "密克隆 (GMT: -3)",
     "America/Montevideo": "蒙得维的亚 (GMT: -3)",
     "America/Paramaribo": "帕拉马里博 (GMT: -3)",
     "America/Punta_Arenas": "蓬塔阿雷纳斯 (GMT: -3)",
     "America/Recife": "累西腓 (GMT: -3)",
     "America/Santarem": "圣塔伦 (GMT: -3)",
     "America/Santiago": "圣地亚哥 (GMT: -3)",
     "America/Sao_Paulo": "圣保罗 (GMT: -3)",
     "Antarctica/Palmer": "帕尔默 (GMT: -3)",
     "Antarctica/Rothera": "罗瑟拉 (GMT: -3)",
     "Atlantic/Stanley": "斯坦利 (GMT: -3)",
     "America/Noronha": "诺罗尼亚 (GMT: -2)",
     "America/Nuuk": "努克 (GMT: -2)",
     "America/Scoresbysund": "斯科斯比松 (GMT: -2)",
     "Atlantic/South_Georgia": "南乔治亚 (GMT: -2)",
     "Atlantic/Azores": "亚速尔群岛 (GMT: -1)",
     "Atlantic/Cape_Verde": "佛得角 (GMT: -1)",
     "Africa/Abidjan": "阿比让 (GMT: +0)",
     "Africa/Bissau": "比绍 (GMT: +0)",
     "Africa/Monrovia": "蒙罗维亚 (GMT: +0)",
     "Africa/Sao_Tome": "圣多美 (GMT: +0)",
     "America/Danmarkshavn": "丹马克港 (GMT: +0)",
     "Antarctica/Troll": "特罗尔 (GMT: +0)",
     "Atlantic/Canary": "加那利 (GMT: +0)",
     "Atlantic/Faroe": "法罗 (GMT: +0)",
     "Atlantic/Madeira": "马德拉 (GMT: +0)",
     "Europe/Dublin": "都柏林 (GMT: +0)",
     "Europe/Lisbon": "里斯本 (GMT: +0)",
     "Europe/London": "伦敦 (GMT: +0)",
     "Africa/Algiers": "阿尔及尔 (GMT: +1)",
     "Africa/Casablanca": "卡萨布兰卡 (GMT: +1)",
     "Africa/Ceuta": "休达 (GMT: +1)",
     "Africa/El_Aaiun": "阿尤恩 (GMT: +1)",
     "Africa/Lagos": "拉各斯 (GMT: +1)",
     "Africa/Ndjamena": "恩贾梅纳 (GMT: +1)",
     "Africa/Tunis": "突尼斯 (GMT: +1)",
     "Europe/Andorra": "安道尔 (GMT: +1)",
     "Europe/Belgrade": "贝尔格莱德 (GMT: +1)",
     "Europe/Berlin": "柏林 (GMT: +1)",
     "Europe/Brussels": "布鲁塞尔 (GMT: +1)",
     "Europe/Budapest": "布达佩斯 (GMT: +1)",
     "Europe/Gibraltar": "直布罗陀 (GMT: +1)",
     "Europe/Madrid": "马德里 (GMT: +1)",
     "Europe/Malta": "马耳他 (GMT: +1)",
     "Europe/Paris": "巴黎 (GMT: +1)",
     "Europe/Prague": "布拉格 (GMT: +1)",
     "Europe/Rome": "罗马 (GMT: +1)",
     "Europe/Tirane": "地拉那 (GMT: +1)",
     "Europe/Vienna": "维也纳 (GMT: +1)",
     "Europe/Warsaw": "华沙 (GMT: +1)",
     "Europe/Zurich": "苏黎世 (GMT: +1)",
     "Africa/Cairo": "开罗 (GMT: +2)",
     "Africa/Johannesburg": "约翰内斯堡 (GMT: +2)",
     "Africa/Juba": "朱巴 (GMT: +2)",
     "Africa/Khartoum": "喀土穆 (GMT: +2)",
     "Africa/Maputo": "马普托 (GMT: +2)",
     "Africa/Tripoli": "的黎波里 (GMT: +2)",
     "Africa/Windhoek": "温得和克 (GMT: +2)",
     "Asia/Beirut": "贝鲁特 (GMT: +2)",
     "Asia/Famagusta": "法马古斯塔 (GMT: +2)",
     "Asia/Gaza": "加沙 (GMT: +2)",
     "Asia/Hebron": "希伯伦 (GMT: +2)",
     "Asia/Jerusalem": "耶路撒冷 (GMT: +2)",
     "Asia/Nicosia": "尼科西亚 (GMT: +2)",
     "Europe/Athens": "雅典 (GMT: +2)",
     "Europe/Bucharest": "布加勒斯特 (GMT: +2)",
     "Europe/Chisinau": "基希讷乌 (GMT: +2)",
     "Europe/Helsinki": "赫尔辛基 (GMT: +2)",
     "Europe/Kaliningrad": "加里宁格勒 (GMT: +2)",
     "Europe/Kyiv": "基辅 (GMT: +2)",
     "Europe/Riga": "里加 (GMT: +2)",
     "Europe/Sofia": "索非亚 (GMT: +2)",
     "Europe/Tallinn": "塔林 (GMT: +2)",
     "Europe/Vilnius": "维尔纽斯 (GMT: +2)",
     "Africa/Nairobi": "内罗毕 (GMT: +3)",
     "Asia/Amman": "安曼 (GMT: +3)",
     "Asia/Baghdad": "巴格达 (GMT: +3)",
     "Asia/Damascus": "大马士革 (GMT: +3)",
     "Asia/Qatar": "卡塔尔 (GMT: +3)",
     "Asia/Riyadh": "利雅得 (GMT: +3)",
     "Europe/Istanbul": "伊斯坦布尔 (GMT: +3)",
     "Europe/Kirov": "基洛夫 (GMT: +3)",
     "Europe/Minsk": "明斯克 (GMT: +3)",
     "Europe/Moscow": "莫斯科 (GMT: +3)",
     "Europe/Simferopol": "辛菲罗波尔 (GMT: +3)",
     "Europe/Volgograd": "伏尔加格勒 (GMT: +3)",
     "Asia/Tehran": "德黑兰 (GMT: +3:30)",
     "Asia/Baku": "巴库 (GMT: +4)",
     "Asia/Dubai": "迪拜 (GMT: +4)",
     "Asia/Tbilisi": "第比利斯 (GMT: +4)",
     "Asia/Yerevan": "埃里温 (GMT: +4)",
     "Europe/Astrakhan": "阿斯特拉罕 (GMT: +4)",
     "Europe/Samara": "萨马拉 (GMT: +4)",
     "Europe/Saratov": "萨拉托夫 (GMT: +4)",
     "Europe/Ulyanovsk": "乌里扬诺夫斯克 (GMT: +4)",
     "Indian/Mauritius": "毛里求斯 (GMT: +4)",
     "Asia/Kabul": "喀布尔 (GMT: +4:30)",
     "Antarctica/Mawson": "莫森 (GMT: +5)",
     "Antarctica/Vostok": "东方 (GMT: +5)",
     "Asia/Almaty": "阿拉木图 (GMT: +5)",
     "Asia/Aqtau": "阿克套 (GMT: +5)",
     "Asia/Aqtobe": "阿克托别 (GMT: +5)",
     "Asia/Ashgabat": "阿什哈巴德 (GMT: +5)",
     "Asia/Atyrau": "阿特劳 (GMT: +5)",
     "Asia/Dushanbe": "杜尚别 (GMT: +5)",
     "Asia/Karachi": "卡拉奇 (GMT: +5)",
     "Asia/Oral": "乌拉尔 (GMT: +5)",
     "Asia/Qostanay": "库斯塔奈 (GMT: +5)",
     "Asia/Qyzylorda": "克孜勒奥尔达 (GMT: +5)",
     "Asia/Samarkand": "撒马尔罕 (GMT: +5)",
     "Asia/Tashkent": "塔什干 (GMT: +5)",
     "Asia/Yekaterinburg": "叶卡捷琳堡 (GMT: +5)",
     "Indian/Maldives": "马尔代夫 (GMT: +5)",
     "Asia/Colombo": "科伦坡 (GMT: +5:30)",
     "Asia/Kolkata": "加尔各答 (GMT: +5:30)",
     "Asia/Kathmandu": "加德满都 (GMT: +5:45)",
     "Asia/Bishkek": "比什凯克 (GMT: +6)",
     "Asia/Dhaka": "达卡 (GMT: +6)",
     "Asia/Omsk": "鄂木斯克 (GMT: +6)",
     "Asia/Thimphu": "廷布 (GMT: +6)",
     "Asia/Urumqi": "乌鲁木齐 (GMT: +6)",
     "Indian/Chagos": "查戈斯 (GMT: +6)",
     "Asia/Yangon": "仰光 (GMT: +6:30)",
     "Antarctica/Davis": "戴维斯 (GMT: +7)",
     "Asia/Bangkok": "曼谷 (GMT: +7)",
     "Asia/Barnaul": "巴尔瑙尔 (GMT: +7)",
     "Asia/Ho_Chi_Minh": "胡志明市 (GMT: +7)",
     "Asia/Hovd": "科布多 (GMT: +7)",
     "Asia/Jakarta": "雅加达 (GMT: +7)",
     "Asia/Krasnoyarsk": "克拉斯诺亚尔斯克 (GMT: +7)",
     "Asia/Novokuznetsk": "新库兹涅茨克 (GMT: +7)",
     "Asia/Novosibirsk": "新西伯利亚 (GMT: +7)",
     "Asia/Pontianak": "坤甸 (GMT: +7)",
     "Asia/Tomsk": "托木斯克 (GMT: +7)",
     "Antarctica/Casey": "凯西 (GMT: +8)",
     "Asia/Hong_Kong": "香港 (GMT: +8)",
     "Asia/Irkutsk": "伊尔库茨克 (GMT: +8)",
     "Asia/Kuching": "古晋 (GMT: +8)",
     "Asia/Macau": "澳门 (GMT: +8)",
     "Asia/Makassar": "望加锡 (GMT: +8)",
     "Asia/Manila": "马尼拉 (GMT: +8)",
     "Asia/Shanghai": "上海 (GMT: +8)",
     "Asia/Singapore": "新加坡 (GMT: +8)",
     "Asia/Taipei": "台北 (GMT: +8)",
     "Asia/Ulaanbaatar": "乌兰巴托 (GMT: +8)",
     "Australia/Perth": "珀斯 (GMT: +8)",
     "Australia/Eucla": "尤克拉 (GMT: +8:45)",
     "Asia/Chita": "赤塔 (GMT: +9)",
     "Asia/Dili": "帝力 (GMT: +9)",
     "Asia/Jayapura": "查亚普拉 (GMT: +9)",
     "Asia/Khandyga": "汉德加 (GMT: +9)",
     "Asia/Pyongyang": "平壤 (GMT: +9)",
     "Asia/Seoul": "首尔 (GMT: +9)",
     "Asia/Tokyo": "东京 (GMT: +9)",
     "Asia/Yakutsk": "雅库茨克 (GMT: +9)",
     "Pacific/Palau": "帕劳 (GMT: +9)",
     "Australia/Darwin": "达尔文 (GMT: +9:30)",
     "Asia/Ust-Nera": "乌斯季涅拉 (GMT: +10)",
     "Asia/Vladivostok": "符拉迪沃斯托克 (GMT: +10)",
     "Australia/Brisbane": "布里斯班 (GMT: +10)",
     "Australia/Lindeman": "林德曼 (GMT: +10)",
     "Pacific/Guam": "关岛 (GMT: +10)",
     "Pacific/Port_Moresby": "莫尔兹比港 (GMT: +10)",
     "Australia/Adelaide": "阿德莱德 (GMT: +10:30)",
     "Australia/Broken_Hill": "布罗肯希尔 (GMT: +10:30)",
     "Antarctica/Macquarie": "麦夸里 (GMT: +11)",
     "Asia/Magadan": "马加丹 (GMT: +11)",
     "Asia/Sakhalin": "萨哈林 (GMT: +11)",
     "Asia/Srednekolymsk": "中科雷姆斯克 (GMT: +11)",
     "Australia/Hobart": "霍巴特 (GMT: +11)",
     "Australia/Lord_Howe": "豪勋爵岛 (GMT: +11)",
     "Australia/Melbourne": "墨尔本 (GMT: +11)",
     "Australia/Sydney": "悉尼 (GMT: +11)",
     "Pacific/Bougainville": "布干维尔 (GMT: +11)",
     "Pacific/Efate": "埃法特 (GMT: +11)",
     "Pacific/Guadalcanal": "瓜达尔卡纳尔 (GMT: +11)",
     "Pacific/Kosrae": "科斯雷 (GMT: +11)",
     "Pacific/Noumea": "努美阿 (GMT: +11)",
     "Asia/Anadyr": "阿纳德尔 (GMT: +12)",
     "Asia/Kamchatka": "堪察加 (GMT: +12)",
     "Pacific/Fiji": "斐济 (GMT: +12)",
     "Pacific/Kwajalein": "夸贾林 (GMT: +12)",
     "Pacific/Nauru": "瑙鲁 (GMT: +12)",
     "Pacific/Norfolk": "诺福克 (GMT: +12)",
     "Pacific/Tarawa": "塔拉瓦 (GMT: +12)",
     "Pacific/Apia": "阿皮亚 (GMT: +13)",
     "Pacific/Auckland": "奥克兰 (GMT: +13)",
     "Pacific/Fakaofo": "法考福 (GMT: +13)",
     "Pacific/Kanton": "坎顿 (GMT: +13)",
     "Pacific/Tongatapu": "汤加塔布 (GMT: +13)",
     "Pacific/Chatham": "查塔姆 (GMT: +13:45)",
     "Pacific/Kiritimati": "圣诞岛 (GMT: +14)",
     UTC: "UTC",
  },
  notificationFilters: {
    all: "全部",
    comments: "评论",
    mentions: "提及",
    subscriptions: "关注",
  },
  rewardsTabs: {
    overview: "签到",
    missions: "任务",
    badges: "徽章",
  },
  seriesWatchlistLabels: {
    watching: "在追",
    plan_to_watch: "计划观看",
    completed: "已看完",
    dropped: "已弃",
  },
  settingsRootSections: {
    account: "账号与健康",
    alerts: "通知与消息",
    preferences: "偏好与播放",
    support: "支持与政策",
  },
  shopPage: {
    categories: {
      all: "全部",
      mascot_outfit: "服装",
      avatar_frame: "边框",
      profile_theme: "主题",
      danmaku_style: "弹幕",
      sticker_pack: "贴纸",
      consumable: "实用道具",
    },
    sortOptions: {
      featured: "精选",
      price_asc: "价格从低到高",
      price_desc: "价格从高到低",
      rarity: "最高稀有度",
    },
    mascotExpressions: {
      happy: "开心",
      excited: "兴奋",
      angry: "生气",
      sad: "难过",
      love: "喜爱",
      winking: "眨眼",
      surprised: "震惊",
      scared: "害怕",
      sleeping: "困倦",
      "thumbs-up": "赞",
      costume: "默认",
    },
    frameBackdrops: {
      void: "深色",
      ocean: "海洋",
      sakura: "樱花",
    },
  },
  shortsFeedbackIssues: {
    stutter: "视频卡顿 / 缓冲",
    audioSync: "音画不同步",
    blurry: "视频画质模糊",
    subtitles: "字幕不匹配",
    buttons: "按钮无响应",
    layout: "屏幕布局问题",
  },
} as const;

export const zhHansSeed = {
  notifications: {
    n1: {
      author: "Kagero Renderworks",
      title: "Kagero Renderworks",
      message: "已上传：Big Buck Bunny 4K 60fps — Blender 开源动画电影。",
      timeAgo: "16 小时前",
    },
    n2: {
      author: "Vektor Optik Lab",
      title: "Vektor Optik Lab",
      message: "已上传：快速运动测试 240 帧/秒 & 原生 120 帧/秒基准测试。",
      timeAgo: "5 小时前",
    },
    n3: {
      author: "为你推荐",
      title: "为你推荐",
      message: "极光延时摄影 — 北极光绿色天空 1080p",
      timeAgo: "35 分钟前",
    },
    n4: {
      author: "为你推荐",
      title: "为你推荐",
      message: "Hyperbubble — 圣诞节的合成器 [官方音乐视频高清]",
      timeAgo: "7 小时前",
    },
    n5: {
      author: "你收到了 6 个赞",
      title: "你收到了 6 个赞",
      message: "\"60 帧/秒动画细节超级清晰！\"——评论于 Big Buck Bunny 4K",
      timeAgo: "2 小时前",
    },
    n6: {
      author: "库罗视频系统",
      title: "库罗视频更新 v1.1.7",
      message: "4K 与 240 帧/秒视频库及多窗口支持现已启用！",
      timeAgo: "4 小时前",
    },
    n7: {
      author: "Nadia Kirana",
      title: "Nadia Kirana",
      message: "回复了你的评论：\"完全同意，春天森林那一幕太美了！\"",
      timeAgo: "1 天前",
    },
    n8: {
      author: "Bagas Prakoso",
      title: "Bagas Prakoso",
      message: "在评论中提及了你：\"@takokuro 快看这个 240 帧/秒演示\"",
      timeAgo: "2 天前",
    },
    welcome: {
      senderName: "库罗视频系统",
      title: "欢迎来到库罗视频！",
      message: "你的创作者账号已就绪。探索个人资料功能、数据分析，并上传你的最佳作品。",
    },
  },
  simulatedNotifications: {
    justNow: "刚刚",
    uploadSintel: "已上传：Sintel 1080p Blender 开源电影评测!",
    mentionFractal: "在评论中提及了你：\"@takokuro 快看这个新的 4K 50fps 分形视频！\"",
    premiereWildlife: "开始 4K 60帧/秒首映：世界野生动物纪录片",
    likedSynth: "赞了你的评论：\"Hyperbubble 的模拟合成器音色太棒了\"",
  },
  relativeTime: {
    justNow: "刚刚",
    yesterday: "昨天",
    lastWeek: "上周",
    lastMonth: "上个月",
    today: "今天",
    secondsAgo: "{count} 秒前",
    minutesAgo: "{count} 分钟前",
    hoursAgo: "{count} 小时前",
    daysAgo: "{count} 天前",
    weeksAgo: "{count} 周前",
    monthsAgo: "{count} 个月前",
    yearsAgo: "{count} 年前",
  },
  notificationDigest: {
    forYou: "为你推荐",
    receivedLikes: "你收到了 {count} 个赞",
    dailyDigest: "每日摘要",
    weeklyDigest: "每周摘要",
    digestSummary: "摘要汇总",
    digestSuffix: "摘要",
    digestCount: "{cadence} 摘要：{count} 条更新",
    updatesFromChannels: "来自 {channels} 个频道的 {count} 条更新（{cadence}）。",
    noNewUpdates: "{cadence} 摘要暂无新更新（{period}）。",
    uploadedPrefix: "已上传：",
    mentionedPrefix: "在评论中提及了你：",
    repliedPrefix: "回复了你的评论：",
    likedPrefix: "赞了你的评论：",
    premierePrefix: "开始 4K 60帧/秒首映：",
    summaryUpdates: "本摘要中有 {count} 条更新。",
  },
  eqPresets: {
    flat: "平坦",
    anime_ost: "动漫原声",
    anime_vocals: "动漫人声",
    voice: "人声增强",
    bass_boost: "低音增强",
    concert: "演唱会",
    night: "夜间模式",
  },
  shortcutActions: {
    play_pause: "播放 / 暂停",
    seek_back: "快退",
    seek_forward: "快进",
    mute: "静音",
    fullscreen: "全屏",
    theater: "剧场模式",
    captions: "字幕",
    danmaku: "开关弹幕",
    pip: "画中画",
    volume_up: "音量增大",
    volume_down: "音量减小",
    help: "键盘快捷键",
  },
  helpCategories: {
    All: "全部",
    "Accessibility & Display": "无障碍与显示",
    "Account & Profile": "账号与个人资料",
    "Anti-Harassment & Safety": "反骚扰与安全",
    "Technical Support": "技术支持",
    "Interaction & Community": "互动与社区",
    "Security & Privacy": "安全与隐私",
    "Clips" : "剪辑",
    "Clips, Notes & X-Ray": "剪辑、笔记与 X 光",
    "Library & Offline": "资料库与离线",
    "KuroShorts" : "库罗短视频",
    "Subscriptions & Feed": "订阅与订阅流",
    "Time Management & Wellbeing": "时间管理与健康",
    "Getting Started & Navigation": "新手入门与导航",
    "Study Mode": "学习模式",
    "Study Mode, Series & Circles": "学习模式、系列与圈子",
    "My KuroCoin & Monetization": "我的库罗币与变现",
    "Notifications & Digest": "通知与摘要",
    "Video Playback": "视频播放",
    "Search & Personalization": "搜索与个性化",
    "Creator Studio": "创作者工作室",
  },
  seedUsers: {
    adminBio: "库罗视频官方平台管理员，负责维护社区安全与稳定。",
    creatorBio: "库罗视频官方创作者频道，每周六发布优质内容！",
    modBio: "库罗视频社区版主。",
    viewerBio: "铁杆动漫迷，库罗视频的忠实观众。",
  },
  demoSeed: {
    deletingProgress: "正在删除 {collection} 中的演示文档……",
    deletingMediaProgress: "正在清理 Storage /demo/ 中的媒体文件……",
    deletingDone: "完成！已删除 {deletedDocs} 个文档和 {deletedFiles} 个 /demo/ 文件。",
    chapterIntro: "开场与介绍",
    chapterMain: "主场景",
    chapterOutro: "总结与结尾",
    danmakuSmooth: "原生 {quality} • {fps} 帧/秒直播流畅丝滑！",
    danmakuSync: "音画完美同步！",
    pinnedComment: "官方正版授权 {quality}（{fps} 帧/秒）直播，打开就能流畅播放！",
    demoGenerationAborted: "演示数据生成已取消。",
    preparingUsers: "正在准备演示观众账号 {index}/{total}：{name}",
    preparingChannels: "正在准备演示频道 {index}/{total}：{name}",
    preparingVideos: "正在准备视频 {index}/{total}：{title}……",
    preparingShorts: "正在准备短视频 {index}/{total}：{title}……",
    preparingBanners: "正在准备精选横幅与演示播放列表……",
    fillDone: "完成！{videos} 个 16:9 开源视频和 {shorts} 个短视频已就绪，可观看。",
    playlistTitle: "免费版权视频合集：4K 60fps、240fps 与动画",
    playlistDesc: "精选开源 Blender 4K 电影、240 帧/秒运动基准测试、CC-BY 音乐视频与自然探索视频。",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps — CC-BY 开源电影",
      b1Subtitle: "以超高清 4K 60 帧/秒或省流量 360p 观看 Blender基金会 3D 动画。",
      b2Title: "音乐区：Hyperbubble 合成器音乐视频 & CC-BY 演出",
      b2Subtitle: "欣赏官方知识共享模拟合成器音乐视频，音质清晰。",
      b3Title: "240 帧/秒动态实验室 & 4K 世界风光",
      b3Subtitle: "用原生 240 帧/秒直播、4K 50 帧/秒分形和全高清极光来测试播放器。",
    },
  },
  demoVtt: {
    welcome: "欢迎来到库罗视频：{title}",
    opening: "开场序列，画面构图清晰，音频均衡。",
    mainScene: "呈现与播放精确同步的主场景。",
    motionClarity: "注意动作清晰度、色彩分级与流畅的场景切换。",
    adaptivePlayback: "自适应播放让字幕与每个时间戳紧密对齐。",
    switchTracks: "随时从字幕菜单切换演示轨道或人工智能翻译。",
    closing: "即将进入结尾片段与总结亮点。",
    thanks: "感谢你在库罗视频观看 {title}。",
  },
  stage11Seed: {
    serAzureSynopsis: "一位赛博朋克海洋探险家穿越南沉没的塔楼废墟，回收失落的世界记忆碎片。",
    serSakuraSynopsis: "一部关于电子合成器制作人二人组的音乐动画系列，将传统旋律与现代节拍融合。",
    ssnAzure1Synopsis: "潜入第一个深渊区域的开始。",
    ssnAzure2Synopsis: "在 8000 米深处与塔核对峙。",
    epAz101Title: "蓝色海洋之门",
    epAz101Synopsis: "库罗解开第一座海洋塔的封印，发现神秘的人声信号。",
    epAz102Title: "玻璃走廊的回声",
    epAz102Synopsis: "与水下走廊的守护者首次相遇。",
    epAz201Title: "霓虹反应堆的觉醒",
    epAz201Synopsis: "带着全新导航系统与双重挑战进入第二季。",
    epSk101Title: "涩谷的第一音符",
    epSk101Synopsis: "黄昏时分的首次屋顶舞台演出。",
    relAzEp3Title: "深流交响曲",
    relSkEp2Title: "春夜共鸣",
    relAzEp4Title: "海沟尽头的光",
    reqJaNote: "需要完整日语字幕，并配好开场对白时间轴。",
    reqIdNote: "需要为第 2 集传说解说配印尼语配音。",
    ievDecisionTitle: "蔚蓝塔楼十字路口",
    ievDecisionPrompt: "为下一场景选择潜水路线：",
    ievChoiceCorridor: "进入玻璃走廊 (0:14)",
    ievChoiceReactor: "潜入霓虹反应堆 (0:02)",
    ievQuizTitle: "海洋传说问答",
    ievQuizPrompt: "深蓝高塔内的主要能源是什么？",
    ievQuizExplanation: "蓝色共鸣核心维持着深海压力稳定。",
    ievQuizChoiceA: "蓝色共鸣核心",
    ievQuizChoiceB: "红色火山水晶",
    ievQuizChoiceC: "南方云端涡轮",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "第 02 集 \"星光之旅\" 幕后花絮：落日天空配色与霓虹辉光灯光现已进入最终合成。感谢大家的耐心等待！",
      createdAt: "2 小时前",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "Renji Animation",
          text: "灯光渐变看起来栩栩如生！等不及正式发布了。",
          time: "1 小时前",
        },
        {
          id: "r2",
          author: "Mika_Ch",
          text: "合成团队也会出幕后解析吗？",
          time: "42 分钟前",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "帮我们选出库罗视频月末特别节目！获胜选项下周将直接进入制作，由工作室团队负责。",
      createdAt: "1 天前",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "赛博樱花 — 原声混音音乐视频", votes: 540 },
        { id: "opt2", label: "与动画团队的直播问答", votes: 315 },
        { id: "opt3", label: "3D 角色骨骼绑定解析", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "KaitoBeats",
          text: "投了原声混音音乐视频！原版我一直在循环播放。",
          time: "18 小时前",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "\"Neo Tokyo Dream\" 的背景音乐与片头主题曲档案现已以母带音质在频道播放列表中提供。",
      createdAt: "4 天前",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "SoraSynth",
          text: "戴耳机听，低音母带和氛围垫音清晰透亮。",
          time: "3 天前",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "和社区一起突破了 1000 名粉丝！每一条评论、反馈和支持都激励我们坚持独立动画品质。",
      createdAt: "1 周前",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "Hana_Art",
          text: "恭喜达成里程碑！继续为动画社区创作吧。",
          time: "5 天前",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "我们正在为经典剧集档案准备新的多语言字幕支持。欢迎在下方留下你想要的语言需求或术语表修正。",
      createdAt: "2 周前",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "Natsume_Sub",
          text: "印尼语和日语双语字幕对学习会超级有帮助！",
          time: "1 周前",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    daysShortEn: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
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
      "嘿嘿嘿~ 好痒啊！(⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "库罗爱你！♡ ( ˶ˆᗜˆ˵ ) ♡",
      "谢谢你摸我！( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "开心！(≧▽≦)♡",
      sad: "难过……(╥﹏╥)",
      scared: "吓到啦！(⊙д⊙)",
      angry: "气呼呼！(ง •̀_•́)ง",
      jealous: "吃醋啦！(¬_¬')",
      love: "满满的爱！ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "超级兴奋！ヽ(>∀<☆)ノ",
      winking: "眨眼中！(｡•̀ᴗ-)✧",
      thinking: "在想动画呢……(￣ω￣;)",
      "thumbs-up": "太棒啦！(๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["无特效", "库罗 HUD", "樱花边框", "工作室暗角"],
  },
  videos: zhHansVideos,
  legal: zhHansLegal,
  zones: zhHansZones,
  settingsSchema: zhHansSettingsSchema,
  helpTopics: zhHansHelpTopics,
  catalogs: zhHansCatalogs,
  services: zhHansServices,
  analytics: zhHansAnalytics,
  ui: zhHansUi,
} as const;

export const zhHansDynamic: Record<string, string> = {
  welcomeUser: "欢迎，{username}",
  videosAvailable: "{count} 个视频可用",
  downloadedFile: "已下载 {fileName}",
  externalLinkWarning: "你将离开 {brand}，前往第三方网站。在输入个人信息或密码前，请确认你信任该域名。",
  channelNoVideosInCategory: "在 \"{category}\" 中未找到视频。",
  memoriesWatchedYearsAgoOne: "{channelName} • {yearsAgo} 年前观看",
  memoriesWatchedYearsAgoOther: "{channelName} • {yearsAgo} 年前观看",
  memoriesYearsAgoGroupOne: "{yearsAgo} 年前（{year}）",
  memoriesYearsAgoGroupOther: "{yearsAgo} 年前（{year}）",
  memoriesYearsAgoHeaderOne: "{yearsAgo} 年前 • {year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo} 年前 • {year}",
  memoriesItemCountOne: "{count} 条回忆",
  memoriesItemCountOther: "{count} 条回忆",
  wantTo: "想{resolvedAction}吗？",
  stepOf3AccountPersonalization: "第 {step} 步，共 3 步：账号个性化",
  copiedToClipboard: "{label} 已复制到剪贴板",
  views: "{formattedViews} 次观看",
  followers: "{formattedSubs} 位粉丝",
  posts: "{channelTitle} 的动态",
  postsBy: "{channelTitle} 发布的动态",
  voted: "已投票：{label}",
  inviteCodeCopied: "邀请码 {inviteCode} 已复制！",
  approved: "{displayName} 已通过。",
  roleChangedTo: "角色已更改为 {nextRole}。",
  feedUrlCopied: "{format} 订阅流链接已复制",
  xmlFileDownloaded: "{format} XML 文件已下载",
  subscribeRssOrAtomFor: "订阅 {targetTitle} 的信息聚合或 Atom",
  rssAtomFeed: "信息聚合与 Atom 订阅流 {targetTitle}",
  totalPublicItems: "公开项目总数：{totalItems}",
  xmlPreview: "XML 预览（{format}）",
  downloadXml: "下载 .{format}.xml",
  opmlImportFollowedDuplicateFailed: "订阅清单导入：+{subscribedCount} 已关注，{duplicateCount} 重复，{failedCount} 失败",
  xxeAntiSsrfValidationActiveMax: "XXE 与反 SSRF 验证已启用 • 每次导入最多 {value1} 个大纲",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount} 个额外大纲超出 {maxLimit} 上限，已跳过。",
  confirmImportChannels: "确认导入（{readyCount} 个频道）",
  importResultSucceededDuplicateFailed: "导入结果：{subscribedCount} 成功 • {duplicateCount} 重复 • {failedCount} 失败",
  retryFailedItems: "重试 {retryableFailedItemsCount} 个失败项目",
  guides: "{helpTopicsCount} 篇指南",
  searchFromHelpGuidesEG: "在 {helpTopicsCount} 篇帮助指南中搜索（例如 4K、字幕、账号、下载）……",
  tryChangingYourSearchKeywordOr: "请尝试更换搜索关键词，或从 {helpTopicsCount} 个可用主题中选择另一个。",
  showAll: "显示全部（{helpTopicsCount}）",
  steps: "{stepsCount} 个步骤",
  loadMoreRemaining: "加载更多（还剩 {visibleCount} 个）",
  kidsProfileCreated: "儿童资料 \"{kidsName}\" 已创建！",
  uploading: "正在上传 {bannerProgress}%",
  links: "{linksCount} 个链接",
  swappedWith: "\"{keyName}\" 已与 \"{conflictLabel}\" 互换。",
  shortcutUpdatedTo: "快捷键已更新为 \"{keyName}\"",
  lowContrast1451: "对比度低（{contrast}:1 < 4.5:1 WCAG AA）。",
  securityScore100: "安全评分：{score}/100",
  activeSessions: "活跃会话（{sessionsCount}）",
  youCanChangeYourNicknameAgain: "你可以在 {cooldownDaysLeft} 天后再次更改昵称。",
  cooldownNoteD: "冷却期提示：{cooldownDaysLeft} 天",
  saveDateOfBirthAs: "将出生日期保存为 \"{value1}\" 吗？",
  avgMinDaily: "日均 {avgMinutes} 分钟",
  everyMin: "每 {breakIntervalMinutes} 分钟",
  getAllYourNotificationsAsA: "在 {value1} 以每日摘要形式接收所有通知。点击自定义发送时间。",
  silenceNotificationsDuringTapToCustomize: "在 {value1} – {value2} 期间静音通知。点击自定义时间。",
  currentBrowserPermission: "当前浏览器权限：{notifPerm}",
  browserNotificationPermission: "浏览器通知权限：{res}",
  cleared: "已清除 {value1}",
  thisClearsTemporaryThumbnailsSearchCache: "这将清除临时缩略图、搜索缓存和运行时缓存（约 {value1}）。你保存的离线下载和账号登录状态保持不变。",
  effectiveCapP: "有效上限：{effectiveRes}p",
  removeDownloadedVideoSFromThis: "要从此设备删除 {count} 个已下载视频（{value2}）吗？在线书签和播放列表保持不变。",
  feedbackReceivedRefThankYouFor: "已收到反馈（编号：{feedbackSubmittedRef}）。感谢你帮助改进库罗视频！",
  updated: "已更新 {name}",
  muted: "{authorName} 已静音。",
  blocked: "{authorName} 已屏蔽。",
  postIn: "在 {circleName} 中发帖",
  imageAttachments9: "图片附件（{totalImages}/9）",
  pollOptions5: "投票选项（{pollOptionsCount}/5）",
  option: "选项 {value1}",
  attachScene: "附加场景 {value1}",
  scene: "场景 {value1}",
  startAt: "从 {formattedTs} 开始",
  experimentStatusUpdated: "实验状态已更新（{action}）。",
  passedWithNoCriticalIssuesWarning: "已通过，无严重问题（{warning} 个警告）",
  aspectResolutionContrastHeuristicsOverlapCps: "宽高比 / 分辨率 / 对比度启发式 + 重叠与 {subtitleMaxCpsWarn} CPS 上限",
  contributionApprovedAddedAsAnOfficial: "投稿 \"{label}\" 已通过并添加为官方音轨！（{contributorName} +50 经验值）",
  xRayCardApprovedPublished: "X 光卡片 \"{title}\" 已通过并发布。",
  editDetails: "编辑详情 {title}",
  play: "播放 {title}",
  searchLanguagesEnglishIndonesian: "搜索 {WORLD_LANGUAGESCount}+ 种语言（英语、印尼语、日本語、العربية……）",
  close: "关闭 {title}",
  videos: "{value1} 个视频",
  originalVideoLanguageLanguages: "原视频语言（{WORLD_LANGUAGESCount}+ 种语言）",
  lyrics: "歌词（{value1}）",
  dubbing: "{value1} 配音",
  version: "{value1} 版本",
  supports1UpToGlobalLanguages: "支持 1 种以上至 {WORLD_LANGUAGESCount}+ 种全球语言",
  lyrics_2: "歌词（{lyricsCount}）",
  languages: "{WORLD_LANGUAGESCount}+ 种语言",
  captionValidationCuesMaxChSec: "字幕验证：{cuesCount} 条提示 • 最高 {maxCps} 字符/秒",
  orAutoGenerateAiSubtitlesIn: "或以以下任意 {WORLD_LANGUAGESCount}+ 种语言自动生成人工智能字幕：",
  generateAiSubtitles: "生成人工智能字幕（{value1}）",
  lines: "{linesCount} 行",
  previewS: "预览 @ {value1} 秒",
  tipUploadRepeatedlyToAddUp: "提示：重复上传可添加至多 {WORLD_LANGUAGESCount}+ 种语言，或一次选择多个文件（以这些后缀结尾，如 ",
  tipAddVideoVersionsInUp: "提示：在至多 {WORLD_LANGUAGESCount}+ 种语言中添加视频版本，或一次上传多个文件。",
  attachedTracks: "已附加音轨（{tracksCount}）",
  deleteTrack: "删除音轨 {label}",
  uploadThumbnailsForUpToViewer: "为至多 {WORLD_LANGUAGESCount}+ 种观众语言上传缩略图（可选）",
  uploadYourOwnCustomThumbnailImages: "按语言上传你自己的自定义缩略图（至多 {WORLD_LANGUAGESCount}+ 种全球语言）。订阅流和播放器中的缩略图会自动匹配观众的应用或设备语言。",
  addLanguageThumbnailAttached: "添加语言缩略图（已附加 {entriesCount} 个）",
  replaceThumbnailImage: "替换缩略图图片（{selectedLang}）",
  thumbnailTranslations: "缩略图翻译（{entriesCount}）",
  replaceImage: "替换 {langCode} 图片",
  deleteThumbnailTranslation: "删除缩略图翻译 {langCode}",
  noActiveWebhookIsSubscribedTo: "没有活跃的网络挂钩订阅 {eventType}。",
  webhookSDelivered: "{delivered} 个网络挂钩已送达。",
  uploading_2: "正在上传 {value1}%……",
  isLiveNow: "{hostName} 正在直播！",
  visibilityUpdatedForVideos: "已更新 {selectedIdsCount} 个视频的可见性",
  zoneUpdatedForVideos: "已更新 {selectedIdsCount} 个视频的专区",
  videosDeleted: "已删除 {selectedIdsCount} 个视频",
  select: "选择 {title}",
  deleteText: "删除 {title}",
  commentsOnYourVideos: "你视频的评论（{commentsCount}）",
  danmakuOnYourVideos: "你视频的弹幕（{danmakuListCount}）",
  yourPlaylists: "你的播放列表（{playlistsCount}）",
  deletePlaylist: "删除播放列表 {title}",
  communityPosts: "社区动态（{postsCount}）",
  seriesCreated: "系列 \"{title}\" 已创建！",
  seasonAdded: "第 {nextNum} 季已添加！",
  seasonTitle: "第 {value1} 季标题",
  remixFrom: "混剪自 {value1}{title}{value3}",
  audioSpeedX: "音频：{selectedAudioTitle}（{artist}）• 速度 {speedMultiplier}x",
  remixOf: "{title} 的混剪",
  shortsDurationSeconds15To180: "短视频时长 {durationLimitSec} 秒（15 至 180 秒）",
  uploadIsReadyToEditDetails: "上传 \"{title}\" 已就绪，可编辑详情",
  uploadSPausedTapResumeTo: "{interruptedCount} 个上传已暂停。点击继续以恢复已保存的分块。",
  languageThumbnailReadyToSave: "语言缩略图（{langCode}）已就绪，可保存",
  languageThumbnailsReadyToSave: "{addedCount} 个语言缩略图已就绪，可保存",
  thumbnailTranslationRemoved: "缩略图翻译（{langCode}）已删除",
  playlistCreated: "播放列表 \"{title}\" 已创建",
  trackAdded: "{type} 音轨 \"{label}\" 已添加",
  lyricsTrackSaved: "歌词音轨 \"{label}\" 已保存！",
  audioDescription: "音频描述 {langDisplay}",
  signLanguage: "手语 {langDisplay}",
  multiLanguageTracksAdded: "已添加 {createdListCount} 个多语言 {type} 音轨",
  aiSubtitlesGenerated: "人工智能字幕（{label}）已生成",
  more: "{value1}（+{value2} 更多）",
  tags: "标签（{parsedTagCount}）",
  mentioning: "正在提及 {value1}",
  sponsoredBy: "由 {paidPromotionBrand} 赞助",
  multiLanguage: "多语言（{WORLD_LANGUAGESCount}+）",
  subtitles: "{subtitleTracksListCount} 个字幕（{value2}）",
  tracks: "{audioTracksListCount} 个音轨（{value2}）",
  videos_2: "{videoTracksListCount} 个视频（{value2}）",
  languages_2: "{localizedLangCodesCount} 种语言（{value2}）",
  chapters: "{chaptersCount} 个章节 • {title}",
  cardsEndScreens: "{videoCardsCount} 张卡片 • {endScreensCount} 个结束画面",
  criticalIssuesBlockingPublish: "{criticalCount} 个严重问题阻止发布",
  warnings: "{warningCount} 个警告 {value2}",
  cardPublishedToXRay: "卡片 \"{title}\" 已发布到 X 光！",
  endSecondsMaxS: "结束（秒，最多 {value1} 秒）",
  activeChapters: "活跃章节（{mergedChaptersCount}）",
  communitySuggestions: "社区建议（{pendingOrOtherCount}）",
  playlistCreatedVideoSaved: "播放列表 \"{title}\" 已创建，视频已保存！",
  scanWithAPhoneCameraTo: "用手机相机扫描即可直接打开视频{value1}。",
  sendReaction: "发送 {label} 反应",
  capacityParticipantsMinToTalk: "容量 {previewCount}/{VOICE_ROOM_MAX_PEERS} 人（至少 {VOICE_ROOM_MIN_PEERS} 人才能发言）",
  microphone: "麦克风 {value1}",
  waitingForOtherParticipantsToJoin: "正在等待其他参与者加入（至少 {VOICE_ROOM_MIN_PEERS} 人才能开始通话）。",
  doneDemoVideosShortsCreated: "完成！已创建 {createdVideos} 个演示视频和 {createdShorts} 个短视频。",
  demoDocsFilesDeleted: "已删除 {deletedDocs} 个演示文档和 {deletedFiles} 个文件。",
  feedbackStatusUpdatedTo: "反馈状态已更新为 \"{nextStatus}\"。",
  videoPublished: "视频 \"{title}\" 已发布！",
  olderDemoVideosDetectedPress: "检测到 {demoStatus} 个较旧的演示视频。请按 ",
  filterShopItems: "筛选 {gShopItemsCount} 件商店商品……",
  unfollowed: "已取消关注 {channelTitleText}",
  following: "正在关注 {channelTitleText}",
  playing: "正在播放：{title}",
  playingShort: "正在播放短视频：{title}",
  videoDownloadedPToOfflineLibrary: "视频已下载（{effectivePx}p）到离线资料库！",
  membersOwner: "{membersCount} 位成员 • #{topicTag} • 所有者：{ownerName}",
  shareAPostIn: "在 {name} 中分享动态……",
  writeAMessageSlowModeS: "写消息（慢速模式 {slowModeSec} 秒）……",
  roomCreated: "房间 #{name} 已创建！",
  circleCreated: "圈子 \"{name}\" 已创建！",
  membersPosts: "{membersCount} 位成员 • {postsCount} 篇动态 • #{topicTag}",
  likeClip: "赞剪辑 {title}",
  shareClip: "分享剪辑 {title}",
  deleteClip: "删除剪辑 {title}",
  removedFromOfflineStorage: "\"{title}\" 已从离线存储中删除",
  playingAllOfflineVideosVideos: "正在播放全部离线视频（{filteredVideosCount} 个视频）",
  offlineSuggestionsMatchingYourQualityPreference: "符合你画质偏好的离线建议（{effectiveDownloadPx}p）",
  allOfflineVideosWillBeRemoved: "此设备本地存储中的全部 {videosCount} 个离线视频（{totalUsedFormatted}）将被删除。",
  noTopicsMatchedTryAnotherKeyword: "没有匹配 \"{searchQuery}\" 的主题。请尝试其他关键词，浏览全部指南，或使用下方联系表单。",
  browseAllTopics: "浏览全部主题（{helpTopicsCount}）",
  browseAllKurotubeHelpGuides: "浏览全部 {helpTopicsCount} 篇库罗视频帮助指南",
  exploreFullscreenDirectoryWithCategoryFilters: "通过 {helpCategoriesCount} 个分类筛选和即时搜索探索全屏目录",
  reportSavedRefThankYou: "举报已保存（编号：{submittedTicketRef}）。谢谢！",
  guideSteps: "{stepsCount} 个指南步骤",
  step: "第 {step} 步：{title}",
  relatedTopicsIn: "{value1} 中的相关主题",
  noNonDemoActivityHistoryYet: "{year} 年暂无非演示活动记录。观看原创上传视频、创建剪辑或保存笔记，即可自动填充你的库罗年度回顾。",
  versionUpdated: "版本 {value1} · 更新于 {value2}",
  memoriesFromPastYearS: "来自过去 {groupsCount} 年的 {totalItems} 条回忆",
  noMemoriesForYet: "暂无 {monthDayLabel} 的回忆",
  noMemoriesInThisCategoryFor: "暂无该分类在 {monthDayLabel} 的回忆。",
  memoryCardPreview: "回忆卡预览 {year}",
  blocked_2: "{name} 已屏蔽。",
  notificationsFromMuted: "来自 \"{author}\" 的通知已静音",
  channelRuleForUpdated: "{author} 的频道规则已更新。",
  noNotificationsFoundFor: "未找到 \"{searchKeyword}\" 的通知。",
  muteNotifications: "静音 {author} 的通知",
  hiddenVideos: "隐藏视频（{vaultVideoIdsCount}）",
  hiddenPlaylists: "隐藏播放列表（{vaultPlaylistIdsCount}）",
  backTo: "返回 {backLabel}",
  duetFrom: "来自 {originalChannelName} 的合拍",
  comments: "评论（{commentsCount}）",
  maximumSourceResolution: "最高源分辨率（{sourceWidth}×{sourceHeight}）",
  selectVideoFor: "为 {label} 选择视频",
  pause: "暂停 {label}",
  unmute: "取消静音 {label}",
  speed: "速度 {label}",
  mascotAnimation: "吉祥物动画 {value1}",
  expressionSelected: "已选择表情：{expr}",
  postsDiscussingThisTopic: "{postsCount} 篇讨论该话题的动态",
  noPostsYetFor: "暂无 #{cleanTag} 的动态",
  beTheFirstToStartA: "成为第一个用 #{cleanTag} 发起讨论的人。",
  limitM: "上限 {dailyLimitMinutes} 分钟",
  dailyLimitOfMinutesReachedToday: "今天已达到 {dailyLimitMinutes} 分钟的每日上限。建议稍作休息。",
  gentleReminderAfterExceedingDailyDuration: "超过每日时长（{dailyLimitMinutes} 分钟）后的温和提醒",
  kuroBreakReminderMin: "库罗休息提醒（{breakIntervalMinutes} 分钟）",
  switchedTo: "已切换到 @{username}（{role}）",
  role: "角色 @{username} -> {newRole}",
  deleteDocument: "删除文档 {path} 吗？",
  collectionIsEmpty: "集合 \"{activeCollection}\" 为空。",
  inbox: "收件箱（{emailsCount}）",
  invalidTimestampOnLine: "第 \"{line}\" 行时间戳无效。",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount} 行超过 {maxCpsThreshold} 字符/秒的阅读速度阈值（最高 {maxCps} 字符/秒）。",
  aRequestForThisVideoAlready: "该视频的 {type} 请求（{cleanLang}）已存在于看板上。",
  thisRequestIsCurrentlyBeingWorked: "该请求目前由 {value1} 处理中。",
  requestTimedOutAfterMs: "请求在 {timeoutMs}ms 后超时",
  attemptLimitReachedDeliveryMovedTo: "已达到尝试上限（{maxAttempts}/{maxAttempts2}）——投递已移至死信状态。",
  requiresAtLeastLevelToUnlock: "解锁此物品至少需要 {minLevel} 级。",
  accountTemporarilyLockedDueToToo: "因失败次数过多，账号暂时锁定。请在 {remainingMinutes} 分钟后重试。",
  tooManyFailedAttemptsAccountLocked: "失败次数过多。账号已锁定 {LOCKOUT_MINUTES} 分钟。",
  incorrectPasswordRemainingAttempts: "密码错误。剩余尝试次数：{attempts}",
  usernameIsAlreadyTakenPleaseChoose: "用户名 @{username} 已被占用。请选择其他用户名。",
  emailIsAlreadyRegisteredPleaseSign: "邮箱 {email} 已注册。请登录或使用其他邮箱。",
  usernameIsAlreadyTaken: "用户名 @{cleanUsername} 已被占用。",
  securityPolicyAccessDeniedOn: "[安全策略] 在 {collection}:{action} 上拒绝访问 - {message}",
  documentSizeKbExceedsTheKb: "文档大小（{value1} KB）超过 {maxDocumentSizeKb} KB 上限",
  roleDoesNotHavePermissionFor: "角色 '{currentRole}' 无权执行操作 '{action}'",
  totpVerificationTemporarilyLockedMinUse: "基于时间的一次性密码验证暂时锁定（{mins} 分钟）。请使用通行密钥或恢复码。",
  kurotubeReleaseScheduleForEpisode: "库罗视频 {seriesTitle} 第 {episodeNumber} 集发布日程",
  repostedSPost: "转发了 @{authorName} 的动态",
  officialCommunityForFans: "{cleanName} 粉丝官方社区。",
  youAreMutedInThisCircle: "你在此圈子中被禁言（还剩 {mins} 分钟）。",
  messageContainsABlockedWordIn: "消息在此圈子中包含屏蔽词（{value1}）。",
  slowModeEnabledSWaitS: "已启用慢速模式（{slowModeSec} 秒）。请再等 {waitSec} 秒。",
  yourAppealWasApproved: "你的申诉已通过（{value1}）。",
  yourAccountIsCurrentlySuspendedSubmit: "你的账号目前已被停用（{value1}）。请在申诉标签页中提交申诉。",
  pleaseSelectAValidFile: "请选择有效的 {value1} 文件。",
  invalidTimezone: "无效时区：{timezone}",
  uploadedBy: "{cleanTitle} — 由 {title} 上传。",
  commentExceedsTheLevelCharacterLimit: "评论超出 {realLevel} 级字数限制（{cleanCount}/{maxChars} 字符）。提升经验值等级可发表更长评论。",
  multiPartSeriesParts: "多部分系列（{partDocsCount} 部分）",
  endTimeSExceedsVideoDuration: "结束时间（{value1} 秒）超过视频时长（{value2} 秒）。",
  timeRangeOverlapsWithOtherCard: "时间范围与 {overlappingCount} 张其他卡片重叠（{value2}）。",
  viewAllDetails: "查看全部 {totalCount} 个详情",
  playingAllVideos: "正在播放全部（{displayedVideosCount} 个视频）",
  videoDownloadedPToOfflineCollection: "视频已下载（{effectivePx}p）到离线合集！",
  m: "{val}M",
  k: "{val}K",
  hrs: "{formatted} 小时",
  mAgo: "{mins} 分钟前",
  hAgo: "{hrs} 小时前",
  dAgo: "{days} 天前",
  wAgo: "{weeks} 周前",
  moAgo: "{months} 个月前",
  helloEveryoneWelcomeToTheOfficial: "大家好！欢迎来到官方 {channelTitle} 社区空间。在这里分享你的剧集创意或喜欢的话题吧！",
  seekS: "快进/快退 -/+ {doubleTapSeekSeconds} 秒",
  unlocked: "{unlockedCount}/{achievementsCount} 已解锁",
  all: "全部（{achievementsCount}）",
  unlocked_2: "已解锁（{unlockedCount}）",
  unlockedOn: "解锁于 {unlockedDateText}",
  pinToProfileShowcase3: "固定到个人资料展示（{showcasedIdsCount}/3）",
  day: "第 {day} 天",
  d: "D{day}",
  claimDayReward: "领取第 {activeDayNumber} 天奖励",
  lvDanmaku: "{level} 级弹幕！",
  previewColor: "预览颜色 {hex}",
  missions: "{filteredMissionsCount} 个任务",
  switchedTo_2: "已切换到 {displayName}！",
  switchedToProfile: "已切换到资料：{value1}",
  profilesInThisAccount: "此账号的资料（{displayName}）",
  kuroRecommends: "库罗推荐：\"{title}\"！",
  kuroMood: "库罗心情：{next}",
  activeWatchSessionM: "活跃观看会话：{value1} 分钟",
  pet: "摸摸（{petCount}）",
  levelExp: "{level} 级经验值",
  enterPinForToUnlock: "输入 {displayName} 的个人识别码以解锁",
  sLoopReadyToSave: "{durationSec} 秒循环（{extension}）已就绪，可保存！",
  sMax5s: "{loopDuration} 秒（最多 5 秒）",
  recordingLoop: "正在录制循环……{value1}%",
  recordSLoop: "录制 {loopDuration} 秒循环",
  save: "保存 {extension}",
  sClipIsReadyToShare: "{spanSec} 秒片段（{value2} - {value3}）已就绪，可分享！",
  imageAttached: "已附加 {extBadge} 图片",
  revealAll: "全部显示（{hiddenSpoilerCount}）",
  scheduledTimeCapsules: "已安排的时间胶囊（{timeCapsulesCount}）",
  totalReplies: "共 {totalReplyCount} 条回复",
  contributionSubmittedForCreatorReview: "{trackType} 投稿（{language}）已提交，等待创作者审核！",
  votedFor: "已投票 \"{title}\"",
  playReel: "播放合集（{playableClipsCount}）",
  clipByLikes: "{creatorName} 的剪辑 • {value2} 个赞",
  step_2: "第 {value1} 步",
  switchedToInstrumentalTrack: "已切换到伴奏音轨：{label}",
  totalEpisodes: "共 {episodesCount} 集",
  bookmarkLabelAt: "{value1} 处的书签标签",
  selectColor: "选择颜色 {hex}",
  writeMarkdownNoteAtBoldCode: "在 {value1} 处写标记语言笔记……（**粗体**、`code`、- 列表）",
  qrCodeFor: "{title} 的二维码",
  by: "作者 {creatorName}",
  showingInfoAt: "正在显示 {value1} 处的信息",
  infoCardsAcrossThisVideo: "本视频共 {publishedCardsCount} 张信息卡片",
  all_2: "全部（{publishedCardsCount}）",
  kFollowers: "{value1}K 粉丝",
  resume: "继续 {resumeLabel}",
  watched: "已观看 {progressPct}%",
  importCompletePlaylistsChannels: "导入完成：+{importedPlaylists} 个播放列表，+{res} 个频道",
  playlistCreated_2: "播放列表 \"{clean}\" 已创建！",
  releases: "{dayItemsCount} 个发布 • {value2}",
  noScheduledEpisodesFor: "暂无 {value1} 的已安排剧集。",
  frameOwnedBonusCoins: "（已拥有边框：+{value1} 奖励金币）",
  dayCheckInCoinsExp: "第 {streakDays} 天签到！+{rewardCoins} 金币，+{rewardExp} 经验值{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "任务已领取！+{rewardCoins} 金币 & +{rewardExp} 经验值",
  showcaseUpdated3: "展示已更新（{nextCount}/3）",
  searchResults: "搜索结果：\"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "找到 {totalCount} 条结果（涵盖标题、描述、标签和频道名称）",
  rated10: "评分 {score}/10！",
  watchEp: "观看第 {episodeNumber} 集",
  yourCurrentRating10: "你当前的评分：{score}/10",
  purchasedWithVirtualCoins: "已用虚拟金币购买 \"{name}\"！",
  activated: "已激活 \"{itemTitle}\"！{bonusSuffix}",
  collectionItems: "合集：{size} / {all} 件商品",
  streakShieldXArmed: "连签护盾：{freezeReserveCount}x 已启用",
  activeX: "活跃 x{consumableQty}",
  armedX: "已启用 x{consumableQty}",
  buyMoreX: "再买（{consumableQty}x）",
  loadMoreRemaining_2: "加载更多（还剩 {displayedItemsCount} 个）",
  sentStickerX: "已发送 \"{selectedLabel}\" 贴纸（{value2}x）",
  ownedX: "已拥有：{itemQty}x",
  active: "活跃（{badgeTag}）",
  useX: "使用（{itemQty}x）",
  youVeWatchedMinutesOfShorts: "你今天已观看 {value1} 分钟短视频（上限：{tmSettings} 分钟）。",
  mobileDataActiveCappedAtP: "移动数据已启用 • 上限 {maxResolutionPx}p",
  intervalDEf: "间隔 {value1} 天 • EF {value2}",
  mViews: "{val}M 次观看",
  kViews: "{val}K 次观看",
  views_2: "{n} 次观看",
  following_2: "正在关注 {title}！",
  unfollowed_2: "已取消关注 {title}",
  manage: "管理 {title}",
  dailyLimitOfMinReachedMin: "已达到 {dailyLimitMinutes} 分钟每日上限（今天 {todayMinutes} 分钟）。建议稍作休息。",
  playbackPreferencesRememberedFor: "已记住 {channelName} 的播放偏好",
  remotePlaybackReadyTapBelowTo: "远程播放已就绪（{value1}）。点击下方选择目标屏幕。",
  savedOffline: "已离线保存（{fileSizeFormatted}）",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount} 条剧透弹幕已隐藏 • 显示",
  fastReadCps: "快速阅读 • {cueCps} 字符/秒",
  skipped: "已跳过 {label}",
  resumedFrom: "从 {value1} 恢复",
  sleepTimerSetForMin: "睡眠定时器已设置为 {val} 分钟",
  kuroAudioFxProfileSavedWeb: "库罗音频特效：{preset}（资料已保存；Web Audio EQ 已在本地流上启用）",
  kuroAudioFx: "库罗音频特效：{preset}",
  subtitles_2: "字幕：{value1}",
  aiSubtitles: "人工智能字幕：{code}",
  pathMap: "路径地图（{stepsCount}）",
  sendDanmuAt: "在 {value1} 发送弹幕……",
  blocked_3: "{authorName} 已屏蔽",
  muted_2: "{authorName} 已静音",
  clippedByFromOriginalVideo: "由 {creatorName} 从原视频剪辑",
  following_3: "正在关注 {title}",
  streamingOverCellularPEnableData: "正在通过蜂窝网络播放（{maxResolutionPx}p）。请在设置中启用省流量以节省移动数据。",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount} 条消息等待版主审核（S10-01）。",
  by_2: "作者 {contributorName}",
  reportTrack: "举报音轨 {label}",
  allZones: "全部专区（{ZONESCount}）",
  topZone: "热门 {nameEn} 专区",
  zone: "{nameEn} 专区",
  seriesInZone: "{nameEn} 专区的系列",
  circlesInZone: "{nameEn} 专区的圈子",
  twoStepVerificationPassedWelcomeBack: "两步验证通过。欢迎回来，{displayName}！",
  signedInWithGoogleAs: "已使用谷歌账号 {displayName} 登录！",
  welcomeBackToKurotube: "欢迎回到库罗视频，{displayName}！",
  clipYouMadeFrom: "你为 {videoTitle} 制作的剪辑",
  favoriteClipFrom: "来自 {videoTitle} 的收藏剪辑",
  badgeExp: "徽章 +{rewardExp} 经验值",
  totalMemoriesSavedOnKurotube: "在库罗视频共保存 {itemsCount} 条回忆",
  invalidIanaTimeZoneValidExample: "无效的 IANA 时区：\"{nextTz}\"。有效示例：Asia/Jakarta。",
  from: "{uniqueItemsCount} {noun} 来自 {author}",
  noNewUpdatesForDigest: "暂无 {value1} 摘要的新更新（{periodKey}）。",
  updatesFromChannels: "来自 {size} 个频道的 {entriesCount} 条更新（{value3}）。",
  digestUpdates: "{value1} 摘要：{entriesCount} 条更新",
  dHM: "{days} 天 {hours} 小时 {mins} 分钟",
  hMS: "{hours} 小时 {mins} 分钟 {secs} 秒",
  mS: "{mins} 分钟 {secs} 秒",
  mAgo_2: "{diffMin} 分钟前",
  hAgo_2: "{diffHour} 小时前",
  dAgo_2: "{diffDay} 天前",
  wAgo_2: "{diffWeek} 周前",
  moAgo_2: "{diffMonth} 个月前",
  yAgo: "{diffYear} 年前",
  minsHrs: "{totalMinutes} 分钟（{totalHours} 小时）",
  daysVideos: "{activeDays} 天 • {videosCount} 个视频",
  clipsNotes: "{clipsCreatedCount} 个剪辑 • {notesSavedCount} 条笔记",
  views_3: "{views} 次观看",
  mSubscribers: "{val}M 订阅者",
  kSubscribers: "{val}K 订阅者",
  subscribers: "{count} 位订阅者",
  formatNotSupportedMedia: "不支持 \"{name}\" 格式。请使用 MP4、WebM、MOV、MKV 或 M4V。",
  fileZeroBytesMedia: "文件 \"{name}\" 为 0 字节或已损坏。",
  fileSizeExceedsLimitMedia: "\"{name}\" 的大小（{size}）超过 {maxSize} 上传上限。",
  fileAlreadyInQueueMedia: "相同大小的文件 \"{name}\" 已在队列中。",
  etaSecondsLeft: "还剩 {secs} 秒",
  etaMinsSecs: "{mins} 分钟 {secs} 秒",
  etaHoursMins: "{hours} 小时 {mins} 分钟",
  studyVocabAlreadyExists: "\"{word}\" 已存在——笔记和上下文已更新！",
  studyVocabSaved: "\"{word}\" 已保存到词汇与闪卡！",
};

export const zhHansPhrases = {
  navigation: {
    msg_1Champion: "#1 冠军",
    msg_12ZoneCategories: "12 个专区分类",
    adminDashboard: "管理员面板",
    adminPanel: "管理面板",
    adminPanelUpload: "管理面板与上传",
    allCircles: "全部圈子 →",
    allSeries: "全部系列 →",
    allZones: "全部专区",
    antiCheatVerifiedRespectsPrivacyOpt: "反作弊已验证，尊重隐私退出设置。",
    backFromSearch: "从搜索返回",
    bedtimeMode: "就寝模式",
    bottomNavigationError: "底部导航错误",
    channelProfile: "频道与个人资料",
    closeIncognitoInfo: "关闭无痕信息",
    creatorStudio: "创作者工作室",
    creatorsLikes: "创作者（点赞）",
    creatorsViews: "创作者（观看量）",
    demoSeederModerationBanners: "演示填充器、审核与横幅",
    drawerMenuError: "抽屉菜单错误",
    exitIncognitoMode: "退出无痕模式",
    exitedIncognitoMode: "已退出无痕模式",
    explore: "探索",
    explore12CuratedContentCategoriesTop: "探索 12 个精选内容分类与热门排行榜。",
    failedToLoadPage: "页面加载失败",
    gamificationOverlayError: "游戏化浮层错误",
    guest: "访客",
    guestMode: "访客模式",
    headerError: "页眉错误",
    incognito: "无痕",
    incognitoModeActive: "无痕模式已启用",
    incognitoModeStatus: "无痕模式状态",
    introSplashError: "开场闪屏错误",
    kurotubeAnimeMusicCreativeVideo: "库罗视频 — 动漫、音乐与创意视频",
    kurotubeHome: "库罗视频首页",
    leaderboard: "排行榜",
    localDataEmailInspector: "本地数据与邮箱检查器",
    mainNavigation: "主导航",
    manageVideosBranding: "管理视频与品牌",
    memories: "回忆",
    messages: "消息",
    miniplayerError: "迷你播放器错误",
    monthly: "每月",
    mostCommented: "评论最多",
    multiAccountKidsProfile: "多账号与儿童资料",
    myNotes: "我的笔记",
    navigationDrawer: "导航抽屉",
    noVerifiedLeaderboardEntriesForThis: "此筛选暂无已验证排行榜条目。",
    noVideosAvailableToRankIn: "此分类暂无可排名视频。",
    noVideosFoundInThisSub: "此子分类暂无视频。",
    openMessages: "打开消息",
    openNavigationDrawer: "打开导航抽屉",
    openNotifications: "打开通知",
    openZone: "打开专区",
    privacySettings: "隐私设置",
    profile: "个人资料",
    rankings: "排名",
    releaseSchedule: "发布日程",
    removeHistory: "删除历史",
    searchHistory: "搜索历史",
    searchSuggestions: "搜索建议",
    skipToMainContent: "跳转到主要内容",
    subCategories: "子分类",
    switchText: "切换",
    system: "系统",
    timeManagement: "时间管理",
    topVideos: "热门视频",
    topZoneSeries: "热门专区系列",
    trackContributions: "追踪投稿",
    trackTopScoringVideosAcrossAll: "追踪全部 12 个专区中得分最高的视频",
    trendingSearches: "热门搜索",
    uploadAiSubtitlesAnalytics: "上传、人工智能字幕与数据分析",
    userProfileMenu: "用户资料菜单",
    videosFound: "个视频已找到",
    viewHub: "查看中心",
    viewWeeklyTopRankings: "查看每周热门排名",
    viewersExp: "观众（经验值）",
    youHaveSignedOutOfYour: "你已退出账号。",
    yourCollection: "你的合集",
    zonesRankings: "专区与排名",
  },
  settings: {
    current: "(当前)",
    msg_2faSessionsPin: "双重验证、会话、个人识别码码",
    msg_48DigitPin: "4-8位个人识别码码",
    msg_5BandCustomEqualizerDb: "5段自定义均衡器（分贝）",
    msg_6DigitCode: "6位验证码",
    msg_7Days: "7天",
    msg_7DayWatchActivity: "7日观看活动",
    aboutAiDubbing: "关于人工智能配音",
    aboutAiTranslation: "关于人工智能翻译",
    aboutKurotube: "关于库罗视频",
    accentColor: "强调色",
    accessibility: "无障碍",
    accessibilityPlayer: "无障碍播放器",
    accountSubProfiles: "账号与子资料",
    accountWellbeing: "账号与健康",
    accountDataExported: "账号数据已导出",
    accountSecurity: "账号安全",
    accountSecurityNotification: "账号安全通知",
    accountUnblocked: "账号已取消屏蔽",
    activeDaysVideos: "活跃天数与视频",
    activeMode: "活跃模式：",
    activityOnMyChannel: "我频道上的动态",
    activityOnMyComments: "我评论上的动态",
    add: "添加",
    addAShortBio: "添加一段简短简介……",
    addBlockedKeyword: "添加屏蔽关键词……",
    addPasskey: "添加通行密钥",
    addToVault: "添加到保险库",
    admin: "管理员",
    advancedSettings: "高级设置",
    advancedSettingsHdrFps: "高级设置（HDR与帧率）",
    after10Seconds: "10秒后",
    after30Seconds: "30秒后",
    after5Seconds: "5秒后",
    afterAddingMessagesContainingBlockedWords: "添加后，包含屏蔽词的消息将不再被接受",
    afterEnablingMessagesFromNonFollowers: "开启后，非关注者的消息将被归入非关注者消息文件夹",
    afterEnablingOnlyReceivePrivateMessages: "开启后，仅接收已关注用户的私信、弹幕和评论，不再接收@提及。",
    afterTurningOffTheAppHomepage: "关闭后，应用首页将不再显示数字提醒。",
    aiTranslation: "人工智能翻译",
    all: "全部",
    allBlockedAccountsUnblocked: "所有被屏蔽账号已取消屏蔽",
    allNotes: "全部笔记",
    allOfflineDownloadsDeleted: "所有离线下载已删除。",
    allResolutions: "全部分辨率",
    allVideosAreAlreadyInThe: "所有视频已在保险库中。",
    allowTimelineReactionsAndStickerResponses: "允许对你的评论进行时间线反应和贴纸回应",
    alwaysAutoPlay: "始终自动播放",
    alwaysShowCaptionsWhenAvailable: "有字幕时始终显示字幕",
    alwaysTranslatePosts: "始终翻译帖子",
    alwaysZoomSoThatVideosFill: "全屏时始终放大以让视频填满屏幕",
    animeDramaUpdateReminders: "动漫/剧集更新提醒",
    antiHarassmentInteraction: "反骚扰与互动",
    appSharingPreferences: "应用与分享偏好",
    appLanguage: "应用语言",
    appLockPin: "应用锁个人识别码码",
    appLockPinSaved: "应用锁个人识别码码已保存",
    appearanceThemeStudio: "外观与主题工作室",
    appliesToDoubleTapLeftRight: "适用于双击左/右手势和键盘快进箭头（5-60秒）。",
    applyForCertification: "申请认证",
    asc: "升序",
    aspectRatio: "宽高比",
    attachDiagnosticLogSummary: "附加诊断日志摘要",
    attachScreenshot: "附加截图",
    attachedScreenshotPreview: "已附加截图预览",
    audioSoundEffects: "音频与音效",
    audioDescription: "音频描述",
    audioMode: "音频模式",
    audioQuality: "音质",
    audioOnlyBandwidthMode: "纯音频带宽模式",
    auditEntries: "审计条目",
    autoHighQualityOnWiFi: "自动（无线网络下高质量，移动数据下普通质量）",
    autoFpsWatchdogGuard: "自动帧率看门狗防护",
    autoFixContrast: "自动修复对比度",
    autoFullscreenOnVideoPage: "视频页自动全屏",
    autoFullscreenPlaybackOnVideoPage: "视频页自动全屏播放",
    autoPlayNext: "自动播放下一个",
    autoPlayOnVideoPage: "视频页自动播放",
    autoPlaySingleColumnVideosIn: "在动态/活动页自动播放单列视频",
    autoPlayUnderMobileData: "移动数据下自动播放",
    autoPrepareInstallationPackagesOnWi: "在无线网络下自动准备安装包",
    automaticallyAdjustsSettingsToSaveMobile: "自动调整设置以节省移动数据",
    automaticallyOpensAMiniWindowWhen: "切出应用时自动打开小窗口，继续播放视频/直播",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "在支持的情况下，自动将视频标题、简介和帖子翻译为你选择的应用语言。",
    autoplayNextVideo: "自动播放下一个视频",
    autoplaySettings: "自动播放设置",
    availableStorage: "可用存储",
    availableStorageUsed: "已用可用存储",
    avatar: "头像",
    avatarCroppedAndUpdated: "头像已裁剪并更新",
    avatarRemoved: "头像已移除",
    back: "返回",
    backToHelpPolicy: "返回帮助与政策",
    backToResolution: "返回分辨率",
    backToSettings: "返回设置",
    backToSettings_2: "返回设置",
    backgroundPlay: "后台播放",
    backgroundPlayback: "后台播放",
    backspace: "退格",
    bedtimeModeDimUiPauseAutoplay: "就寝模式（调暗界面并暂停自动播放）",
    bedtimeScheduleSaved: "就寝时间表已保存",
    bedtimeSnoozedFor10Minutes: "就寝已小睡10分钟",
    bilingualSubtitles: "双语字幕",
    bio: "简介",
    bioSaved: "简介已保存",
    blocked: "已屏蔽",
    blocklist: "屏蔽列表",
    blueYellowFilter: "蓝/黄滤镜",
    blurEpisodeSpoilersDanmakuPlotLeaks: "自动模糊剧集剧透与弹幕剧情泄露。",
    breakTimeLimits: "休息与时间限制",
    breakReminderInterval: "休息提醒间隔",
    breakReminderUpdated: "休息提醒已更新",
    buildLoyaltyPointsDuringBroadcastsTo: "在直播期间积累忠诚度积分，登上频道支持者榜并展示等级徽章。关闭后将隐藏你的排名和已解锁徽章。",
    bypassesDnd: "绕过勿扰模式",
    cacheDownloads: "缓存与下载",
    cancel: "取消",
    canvasIsUnavailable: "画布不可用。",
    captionFileContentIsEmpty: "字幕文件内容为空。",
    captionFontSize: "字幕字号",
    capture: "截图",
    castExternalPlayback: "投屏与外部播放",
    castToTvExternalDisplay: "投屏到电视/外部显示器",
    category: "分类",
    centerOfImage: "图片中央",
    certificationRequestSubmittedForReview: "认证申请已提交审核。",
    changePassword: "修改密码",
    channel: "频道",
    channelSettings: "频道设置",
    charging: "充电中",
    chartRange: "图表范围",
    chatMessages: "聊天消息",
    checkForUpdates: "检查更新",
    checkingAppLockStatus: "正在检查应用锁状态……",
    chooseDemoDubbingEmbeddedAudioTrack: "选择演示配音（内嵌音轨）或人工智能配音（实时翻译配音）。配音选择绝不会更改字幕设置。",
    choosePhoto: "选择照片",
    clearCache: "清除缓存",
    clearStorageSpace: "清理存储空间",
    clip: "剪辑",
    clipboardAutoJump: "剪贴板自动跳转",
    clipsNotes: "剪辑与笔记",
    close: "关闭",
    closeOpenModalOrMenu: "关闭打开的弹窗或菜单",
    collapseUnfollowedUserMessages: "折叠未关注用户的消息",
    collectSteadyAccountExpBonusesWhile: "在观看活跃的库罗视频直播时收集稳定的账号经验加成。",
    colorBookmarks: "彩色书签",
    colorFilters: "色彩滤镜",
    colorTheme: "颜色主题",
    comment: "评论",
    communityChaptersSkip: "社区章节与跳过",
    communityGuidelines: "社区准则",
    compact: "紧凑",
    completedKurotubeProfileNickname: "已完善库罗视频资料与昵称",
    confirm: "确认",
    confirmDateOfBirth: "确认出生日期",
    contactEmailOptional: "联系邮箱（可选）",
    contacts: "联系人",
    contentRecommendation: "内容推荐",
    continueAudioWhenSwitchingTabsMinimizing: "切换标签页/最小化时继续播放音频",
    continuePlayingVideoAudioWhenThe: "锁屏或应用在后台时继续播放视频音频",
    continuousCare: "持续关怀",
    copied: "已复制",
    copyLink: "复制链接",
    copyLinkForExternalPlayer: "复制外部播放器链接",
    copyVideoLink: "复制视频链接",
    cornerCompanionBuddy: "角落陪伴伙伴",
    couldNotAccessClipboard: "无法访问剪贴板。",
    couldNotCheckUpdatesRightNow: "现在无法检查更新。",
    creator: "创作者",
    creatorAssistant: "创作者助手",
    cropProfileAvatar: "裁剪个人头像",
    currentPassword: "当前密码",
    currentlyActive: "当前活跃",
    custom: "自定义",
    customMinutes: "自定义分钟",
    customMinutes1600: "自定义分钟（1-600）：",
    customSpeed: "自定义速度",
    custom_2: "自定义：",
    customizePlaybackKeysAnytimeUnderSettings: "随时在设置→播放→播放器下自定义播放按键。",
    customizeQuietSoundsWindow: "自定义安静声音时段",
    customizeScheduledDigestTime: "自定义定时摘要时间",
    dailyDeliveryTime: "每日送达时间",
    dailyLimit: "每日限额",
    dailyLimitDuration: "每日限额时长",
    dailyLimitSettingsSaved: "每日限额设置已保存",
    dailyWatchLimit: "每日观看限额",
    danmakuOpacity: "弹幕不透明度",
    danmuQuickSelectFeature: "弹幕快速选择功能",
    danmuSettings: "弹幕设置",
    danmuToggleStatusChangesWillSync: "弹幕开关状态更改将同步到此设备上的所有视频",
    dataMonitoringControl: "数据监控与控制",
    dataSavingMode: "省流量模式",
    dateOfBirth: "出生日期",
    dateOfBirthUpdated: "出生日期已更新",
    day: "天",
    defaultImageQuality: "默认图片质量",
    defaultKidsProfileRatingLimit: "默认儿童资料分级限制",
    defaultPipSize: "默认画中画尺寸",
    defaultPlaybackSpeed: "默认播放速度",
    defaultSettings: "默认设置",
    deleteAllDownloads: "删除全部下载",
    deleteAllDownloads_2: "删除全部下载？",
    deleteNote: "删除笔记",
    desc: "简介",
    describeWhatHappenedOrWhatYou: "描述发生了什么或你的建议……",
    details: "详情",
    deuteranopiaGreenWeak: "绿色弱（绿色盲）",
    deviceLabel: "设备标签",
    deviceNotificationSettings: "设备通知设置",
    diagnosticSnapshotCopiedToClipboard: "诊断快照已复制到剪贴板。",
    digest: "摘要",
    digestGenerated: "摘要已生成",
    digitalWellbeing: "数字健康",
    directMessageReadReceipts: "私信已读回执",
    directMessageSmartFilter: "私信智能筛选",
    disable: "禁用",
    disableSoundsVibrations: "禁用声音与振动",
    disableTotp: "禁用基于时间的一次性密码",
    disabled: "已禁用",
    dismiss: "忽略",
    dismissNotification: "忽略通知",
    display: "显示",
    displayAccessibilityControlsInThePlayer: "在播放器中显示无障碍控件",
    displayArea: "显示区域",
    displayQuickMediaPlaybackStatusIn: "在通知栏中显示快速媒体播放状态。",
    doNotDisturb: "勿扰模式",
    doNotRemind: "不再提醒",
    done: "完成",
    doubleClickThePipToAdjust: "双击画中画以调整其大小",
    doubleTapToSeek: "双击快进/快退",
    download: "下载",
    downloadHelp: "下载帮助",
    downloadOverWiFiOnly: "仅在无线网络下下载",
    downloadQuality: "下载画质",
    downloadVideosToSdCard: "下载视频到SD卡",
    dynamicRangeSdrHdr: "动态范围（SDR/HDR）",
    editPlayer: "编辑播放器",
    editShortcuts: "编辑快捷键",
    eligibilityChecklist: "资格清单",
    enableAppLockPinFirst: "请先启用应用锁个人识别码码",
    enableBedtimeSchedule: "启用就寝时间表",
    enableBreakReminder: "启用休息提醒",
    enableClickableSubtitlesForFeedback: "启用可点击字幕以便反馈",
    enableDailyLimit: "启用每日限额",
    enableDanmu: "启用弹幕",
    enableEnhancedSecurity: "启用增强安全",
    enableGyroscopeRotation: "启用陀螺仪旋转",
    enableHttpsPlayback: "启用HTTPS播放",
    enableKeywordFilter: "启用关键词过滤",
    enableLiveDanmakuByDefault: "默认启用直播弹幕",
    enableToMoveSubtitles: "启用以移动字幕",
    enableWebPush: "启用网页推送",
    enabled: "已启用",
    endOfEpisode: "剧集结尾",
    endOfEps: "剧集结尾",
    endTime: "结束时间",
    endTimeHhMm: "结束时间（HH:MM）",
    enhancedStageWidthClarity: "增强舞台宽度与清晰度",
    enterAppLockPin: "输入应用锁个人识别码码",
    enterParentalAppLockPin: "输入家长/应用锁个人识别码码",
    enterYourAppLockPin: "输入你的应用锁个人识别码码……",
    episodes: "剧集",
    equalizerPreset: "均衡器预设",
    error: "错误",
    everyone: "所有人",
    exportJson: "导出JSON",
    exportOpml: "导出订阅清单",
    externalAutoPip: "外部自动画中画",
    eyeProtectionMode: "护眼模式",
    failedProcessingAvatarImage: "处理头像图片失败。",
    failedSubmittingFeedback: "提交反馈失败。",
    failedToGenerateKurowrappedCard: "生成库罗年度回顾卡片失败。",
    failedToVerifyPin: "验证个人识别码码失败。",
    fast: "快",
    favoriteCreators: "喜爱的创作者",
    feedbackCategory: "反馈类别",
    feedbackSavedAdminsCanReviewIt: "反馈已保存！管理员可在管理面板中查看。",
    female: "女性",
    fill: "填充",
    filterHoldSuspiciousMessages: "筛选并保留可疑消息",
    filterBlockedUsers: "筛选已屏蔽用户",
    filterBlockedUsers_2: "筛选已屏蔽用户……",
    filterOpenSourceLicenses: "筛选开源许可证",
    filterPackages: "筛选安装包……",
    findAnswersToYourQuestionsAbout: "查找关于下载视频的问题答案",
    fineTuneSpeed01x80x: "微调速度（0.1倍-8.0倍）",
    fit: "适配",
    focusedMidRangeDialogueClarity: "聚焦中频对话清晰度",
    followed: "已关注",
    followedUsers: "已关注用户",
    followingNotifications: "关注通知",
    fontSize: "字号",
    forColorBlindness: "针对色盲",
    forConsistentSecurityPrivateVaultShares: "为保持安全一致，私密保险库与应用锁共用同一个个人识别码码，没有单独的个人识别码码。请在打开保险库前，先在账号与安全设置中启用应用锁个人识别码码。",
    frameRateFps: "帧率（帧/秒）",
    free: "免费",
    full: "全屏",
    fullShareTimestampQrEmbed: "完整分享、时间戳二维码与嵌入",
    gender: "性别",
    generateDigestNow: "立即生成摘要",
    gotIt: "知道了",
    grayscale: "灰度",
    greenRedFilter: "绿/红滤镜",
    half: "一半",
    helpCenterFaq: "帮助中心（常见问题）",
    hideGuide: "隐藏\"？\"指南",
    hideFineTune01x80x: "隐藏微调（0.1倍-8.0倍）",
    hidePlayerControls: "隐藏播放器控件",
    high: "高",
    historyAutoDelete: "历史记录自动删除",
    homepageAutoPlay: "首页自动播放",
    horizontal: "横向",
    ignore: "忽略",
    imageWatermarkSettings: "图片水印设置",
    importOpml: "导入订阅清单",
    inReview: "审核中",
    inAppMini: "应用内小窗",
    inAppNotificationBanner: "应用内通知横幅",
    inAppTopBannerReminders: "应用内顶部横幅提醒",
    inPlayerShortcutCheatSheet: "播放器内快捷键速查表",
    incognitoActive: "无痕模式已开启",
    incognitoBrowsingMode: "无痕浏览模式",
    incorrectAppLockPin: "应用锁个人识别码码不正确。",
    incorrectPinOrDoesNotMatch: "个人识别码码不正确或与应用锁不匹配。",
    incorrectPin: "个人识别码码不正确。",
    informationCenter: "信息中心",
    installKurotubeApp: "安装库罗视频应用",
    interactionNotification: "互动通知",
    interactionNotifications: "互动通知",
    internalAutoPip: "内部自动画中画",
    invalidCode: "验证码无效",
    invalidDate: "日期无效",
    ipLocationDisplay: "IP属地显示",
    issueDescription: "问题描述",
    keepEnabled: "保持启用",
    keepLikedVideosPrivate: "将点赞视频设为私密",
    keepSavedPlaylistsPrivate: "将已保存播放列表设为私密",
    keepSubscriptionsPrivate: "将订阅设为私密",
    keyboardShortcuts: "键盘快捷键",
    kidsProfileWeeklyReport: "儿童资料周报",
    kurotubeRealStatsNoDemoData: "库罗视频•真实数据（无演示数据）",
    kurotubeCertification: "库罗视频认证",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "库罗视频认证确认真实创作者、原创频道和可信合作伙伴。",
    kurotubeLinkDetected: "检测到库罗视频链接",
    kurotubeLocked: "库罗视频已锁定",
    kurotubeViewer: "库罗视频观看者",
    language: "语言",
    large: "大",
    largeSubtitles: "大字幕",
    last7Days: "最近7天",
    layoutDensity: "布局密度",
    legalHelpAppInfo: "法律、帮助与应用信息",
    like: "点赞",
    likes: "点赞",
    listLoop: "列表循环",
    liveChat: "直播聊天",
    liveGiftStickerHighlights: "直播礼物与贴纸亮点",
    liveSensorActive: "直播传感器已激活",
    liveWatchExpBonus: "直播观看经验加成",
    loadingYourSavedPreferences: "正在加载你已保存的偏好设置……",
    lock: "锁定",
    lockNow: "立即锁定",
    longPressToSpeedUp: "长按加速",
    loopPlayback: "循环播放",
    low: "低",
    male: "男性",
    manageNotificationDeliveryForEachSubscribed: "管理每个已订阅频道的通知投递。",
    manageSubProfilesAccount: "管理子资料与账号",
    manualBedtimeModeTurnedOff: "手动就寝模式已关闭",
    markerColor: "标记颜色：",
    masterSwitchForReceivingNotifications: "接收通知的总开关",
    maxAvatarSizeIs5Mb: "头像最大为5MB。",
    medium: "中",
    mentions: "提及",
    messageBlocklistKeywords: "消息屏蔽关键词",
    messageReceptionSettings: "消息接收设置",
    min: "分钟",
    minDay: "分钟/天",
    minutes: "分钟",
    minutes_2: "分钟",
    mirrorFlip: "镜像翻转",
    mobileDataUsageReminder: "移动数据用量提醒",
    morePlaybackSettings: "更多播放设置",
    motionAnimations: "动效与动画",
    motionActive: "动效已激活",
    mutedPlaybackInFeedsOverWi: "仅在无线网络下在信息流中静音播放",
    never: "从不",
    neverMind: "算了",
    newBadges: "新徽章",
    newFollowers: "新关注者",
    newPasswordMin8Chars: "新密码（至少8个字符）",
    newVersionAvailable: "有新版本可用",
    nickname: "昵称",
    nicknameMustBe224Characters: "昵称必须为2-24个字符。",
    nicknameSaved: "昵称已保存",
    no: "否",
    noAdditionalPlaylistsAvailable: "没有其他可用播放列表。",
    noBlockedAccountsYet: "暂无被屏蔽账号。",
    noKidsProfileConfiguredYetCreate: "尚未配置儿童资料。请在个人资料页创建儿童子资料，以查看针对儿童的周报。",
    noLoop: "不循环",
    noMatchingSettingsFound: "未找到匹配的设置。",
    noNotesOrBookmarksSavedYet: "暂无已保存的笔记或书签。",
    noPlaylistsInsidePrivateVaultYet: "私密保险库中暂无播放列表。",
    noRealActivityYet: "暂无真实动态",
    noValidWebvttSrtTimestampCues: "未找到有效的WebVTT/SRT时间戳提示（格式：HH:MM:SS.mmm --> HH:MM:SS.mmm）。",
    noVideosInsidePrivateVaultYet: "私密保险库中暂无视频。",
    nonBinary: "非二元性别",
    normal: "普通",
    normalLessDataFasterLoading: "普通（更省流量，加载更快）",
    notInterested: "不感兴趣",
    notesMarkdown: "笔记（标记语言）",
    notesBookmarks: "笔记与书签",
    notifications: "通知",
    notifyMeAboutActivityFromThe: "通知我关于我已订阅频道上的动态",
    notifyMeAboutCommentsAndOther: "通知我关于我频道或视频上的评论及其他动态",
    notifyMeAboutRepliesLikesAnd: "通知我关于我评论上的回复、点赞及其他动态，以及我在其他频道帖子上的动态",
    notifyMeOfNewProductUpdates: "通知我关于新产品更新和公告",
    notifyMeOfPromotionalContentAnd: "通知我关于促销内容和优惠，例如仅限会员的福利",
    notifyMeOfSuggestedPostsFor: "通知我关于为我频道推荐的帖子",
    notifyMeOfVideosIMight: "根据我的观看记录，通知我可能喜欢的视频",
    notifyMeWhenIReceiveA: "当我收到新徽章时通知我",
    notifyMeWhenOthersMentionMy: "当他人提及我的频道时通知我",
    notifyMeWhenOthersShareRemix: "当他人在他们的频道上分享、混剪或回应我的内容时通知我",
    notifyMeWithRecommendedTrendsAnd: "通知我推荐的趋势和创作方式",
    nowPlaying: "正在播放",
    off: "关闭",
    offerAQuickPromptToOpen: "提供快速提示，以打开在剪贴板中检测到的库罗视频链接。",
    offlineStorage: "离线存储",
    onAndroidThisActionLaunchesOs: "在安卓设备上，此操作会直接打开系统应用通知设置。在网页浏览器中，请在下方请求权限或使用网站设置。",
    onVaultItemsAreHiddenFrom: "开启：保险库项目将从首页、搜索、历史记录、播放列表、字幕索引和小播放器中隐藏。",
    onceEnabledYourCommentsAndReplies: "开启后，你在评论区的评论和回复将显示你的IP属地",
    oneClickAntiHarassment: "一键反骚扰",
    ongoingSafeguarding: "持续保护",
    onlyDownloadOverWiFiAnd: "仅在无线网络和不受限移动数据下下载",
    opacity: "不透明度",
    open: "打开",
    openCreatorStudio: "打开创作者工作室",
    openKeyboardShortcuts: "打开键盘快捷键",
    openKidsWeeklyReportWellbeing: "打开儿童周报与健康",
    openPrivateVault: "打开私密保险库",
    openStudyModeBilingualAudioSubs: "打开学习模式（双语音频/字幕）",
    openSourceLicenses: "开源许可证",
    opensAMiniWindowWhenNavigating: "在导航到其他应用内页面时打开小窗口，以继续播放视频",
    opmlImported: "订阅清单已导入",
    optOutOfPublicLeaderboards: "退出公开排行榜",
    originalBalancedAudioOutput: "原始均衡音频输出",
    other: "其他",
    otherNotifications: "其他通知",
    otherSettings: "其他设置",
    otherSubscriptionScheduledReminders: "其他订阅/定时提醒",
    othersReusingMyContent: "他人重复使用我的内容",
    parentalControlsKidsMode: "家长控制与儿童模式",
    parentalPinProtectionIsEnabledEnter: "家长个人识别码码保护已启用。输入你的个人识别码码以减少或禁用时间限制。",
    parentalPinRequirementDisabled: "家长个人识别码码要求已禁用。",
    passkeyAdded: "通行密钥已添加",
    passkeyUnavailable: "通行密钥不可用。",
    passkeyVerificationCancelled: "通行密钥验证已取消。",
    passkeys: "通行密钥",
    passwordChanged: "密码已更改",
    pauseLocalWatchSearchHistoryWhile: "浏览时暂停本地观看与搜索历史记录",
    performanceEngineDataExportImport: "性能引擎与数据导出/导入",
    pictureInPicture: "画中画",
    pictureInPicture_2: "画中画",
    pinProtectionKidsWeeklySummaryAnd: "个人识别码码保护、儿童周报和就寝强制执行",
    pinToDisable: "用于禁用的个人识别码码",
    pinchToRotateOrZoom: "双指捏合以旋转或缩放",
    pipPlayback: "画中画播放",
    pipSubtitlesAudio: "画中画、字幕、音频",
    playPauseVideo: "播放/暂停视频",
    playbackFeedback: "播放反馈",
    playbackSettings: "播放设置",
    playbackSpeed: "播放速度",
    playerDanmaku: "播放器与弹幕",
    playerRemappableKeyboardShortcuts: "播放器与可重映射键盘快捷键",
    playlistAddedToPrivateVault: "播放列表已添加到私密保险库。",
    playlistRemovedFromVault: "播放列表已从保险库移除。",
    playlists: "播放列表",
    pleaseEnterADetailedMessageMin: "请输入详细消息（至少8个字符）。",
    pleaseEnterASubjectMin3: "请输入主题（至少3个字符）。",
    pleaseModifyNotificationSettingsForKurotube: "请在设备设置-通知中修改库罗视频的通知设置",
    pleaseSelectAJpegPngOr: "请选择JPEG、PNG或WebP图片。",
    postSuggestions: "帖子推荐",
    postsWillBeTranslatedIntoYour: "帖子将在可能的情况下翻译为你选择的语言。",
    preCacheAppUpdatesAndOffline: "仅在不限量无线网络下预缓存应用更新和离线工作包。",
    predictiveFeedPrefetch: "预测性信息流预取",
    preferAudioDescriptionTrack: "优先使用音频描述音轨",
    preferSdhCaptionsDeafHardOf: "优先使用听障字幕字幕（聋人/听障人士）",
    pressAnytimeInTheVideoPlayer: "在视频播放器中随时按\"?\"打开所有快捷键。点击下方任意行并按新按键以重映射（冲突会自动交换）。",
    pressKey: "按键……",
    privacyVault: "隐私与保险库",
    privacyPolicy: "隐私政策",
    privateMessageNotifications: "私信通知",
    privateVault: "私密保险库",
    privateVaultIsTiedToYour: "私密保险库与你的账号绑定，并受你的应用锁个人识别码码保护。",
    privateVaultLocked: "私密保险库已锁定。",
    productUpdates: "产品更新",
    profileAvatar: "个人头像",
    profileLinkCopied: "个人主页链接已复制",
    profilePhoto: "个人照片",
    profileQrCode: "个人二维码",
    promotionalContentAndOfferings: "促销内容和优惠",
    promotions: "促销",
    promptRemotePlaybackDevice: "提示远程播放设备",
    protanopiaRedWeak: "红色弱（红色盲）",
    protectAndHideYourSelectedVideos: "保护并隐藏你选定的视频和播放列表",
    qrCodeProfile: "二维码个人资料",
    queueFlaggedOrSpammyLiveChat: "在直播中出现前，将被标记或垃圾直播聊天消息排队等待主播批准",
    quickHideFromAllFeeds: "从所有信息流中快速隐藏",
    quietHoursOn: "安静时段：开启",
    reactionManagement: "反应管理",
    ready: "就绪",
    realTimeActivityPulse1sInterval: "实时活动脉冲（1秒间隔）",
    realTimeDeviceScreenSensors: "实时设备与屏幕传感器",
    receiveNotifications: "接收通知",
    receiveNotificationsForNewFollowers: "接收新关注者的通知？",
    recommendPotentiallyInterestingContent: "推荐可能感兴趣的内容",
    recommendationsForYou: "为你推荐",
    recommendedDownloads: "推荐下载",
    recommendedVideos: "推荐视频",
    recommendedWaysToCreate: "推荐创作方式",
    redGreenFilter: "红/绿滤镜",
    reduceDownloadQuality: "降低下载画质",
    reduceSmartDownloadsQuality: "降低智能下载画质",
    reduceVideoQuality: "降低视频画质",
    refresh: "刷新",
    regenerateRecoveryCodes: "重新生成恢复代码",
    remappablePlayerShortcuts: "可重映射播放器快捷键",
    rememberDanmuToggleStatus: "记住弹幕开关状态",
    rememberPrefsForChannel: "记住该频道的偏好",
    remindMeToTakeABreak: "提醒我休息一下",
    remindMeWhenItSTime: "到睡觉时间时提醒我",
    reminders: "提醒",
    remindersBedtimeMode: "提醒与就寝模式",
    remove: "移除",
    replies: "回复与@",
    report: "举报",
    reportCommunityAudioTrack: "举报社区音频音轨",
    reportCommunitySubtitleTrack: "举报社区字幕音轨",
    reportThisCommunitySubtitle: "举报此社区字幕",
    reportThisCommunityTrack: "举报此社区音轨",
    requestBrowserNotificationPermission: "请求浏览器通知权限",
    requireAppPinForTimeContent: "时间/内容覆盖需要应用个人识别码码",
    reset: "重置",
    resolution: "分辨率",
    restoreDefaultKeywords: "恢复默认关键词",
    revoke: "撤销",
    revokeOthers: "撤销其他",
    rightBottomOfImage: "图片右下角",
    role: "角色",
    sample: "示例",
    save: "保存",
    saveQr: "保存二维码",
    saved: "已保存",
    saving: "正在保存……",
    schedule: "安排",
    scheduledDigest: "定时摘要",
    screen: "屏幕",
    screenshotAttached: "截图已附加",
    screenshotMustBe5MbOr: "截图必须为5MB或更小。",
    screenshotQuickSharing: "截图快速分享",
    scrollSpeed: "滚动速度",
    sdCard: "SD卡",
    sdCardStorageUsed: "已用SD卡存储",
    sdhTracksShouldIncludeSoundEffect: "听障字幕音轨应包含音效标签[如这样]或说话人姓名（姓名：）。",
    searchContentUpdateReminder: "搜索内容更新提醒",
    searchSettings: "搜索设置",
    searchSettings_2: "搜索设置……",
    seconds: "秒",
    secret: "秘密",
    securityAlertsWarnYouAboutUnrecognized: "安全提醒会在勿扰模式开启时，仍提醒你关于未识别登录、密码更改和双重验证更改。你确定吗？",
    securityCenter: "安全中心",
    seeOriginal: "查看原文",
    seekDuration: "快进时长",
    selectFilter: "选择滤镜",
    selectQualityForEveryVideo: "为每个视频选择画质",
    selfServiceTools: "自助工具",
    sendDanmu: "发送弹幕",
    sending: "正在发送……",
    sensorsWatch: "传感器与观看",
    sent: "已发送",
    series: "系列",
    seriesUpdateReminders: "系列更新提醒",
    serviceNotifications: "服务通知",
    session: "会话",
    set: "设置",
    setAppLockPinInSettings: "在设置中设置应用锁个人识别码码",
    setHowLongYouCanScroll: "设置你每天可以刷短视频信息流的时长",
    setPin: "设置个人识别码码",
    setUpTotp2fa: "设置基于时间的一次性密码双重验证",
    settings: "设置",
    settingsCategories: "设置类别",
    settingsCategoryNotFound: "未找到设置类别",
    sfxMasterVolume: "音效主音量",
    share: "分享",
    shortBookmarkDescriptionOptional: "简短书签描述（可选）……",
    shortSummaryOfYourFeedback: "你的反馈简短摘要",
    shortTermProtection: "短期保护",
    shortsFeedLimit: "短视频信息流限额",
    showAQuickShareBarAfter: "在播放器中截取视频帧后显示快速分享栏。",
    showHighlightedChatNoticesWhenViewers: "当观众达到库罗币礼物或动画贴纸里程碑时，显示高亮聊天通知。",
    showSignLanguagePipOverlayWhen: "可用时显示手语画中画浮层",
    signIn: "登录",
    signInRequired: "需要登录",
    signInToAccount: "登录账号",
    signInToCustomizePerChannel: "登录以自定义每个频道的通知提醒。",
    signInToImportSubscriptionsOr: "登录以导入订阅或播放列表。",
    signInToManage2faPasskeys: "登录以管理双重验证、通行密钥和活跃设备会话。",
    signInToManageLinkedIdentities: "登录以管理关联身份和子资料。",
    signInToOpenPrivateVault: "登录以打开私密保险库。",
    signLanguage: "手语",
    signOut: "退出登录",
    signOutAccount: "退出登录账号",
    signedInKurotubeAccountInGood: "已登录的库罗视频账号状态良好",
    singleEpisode: "单集",
    singleColumnVideoAutoplay: "单列视频自动播放",
    singleTapDanmuToLikeOr: "单击弹幕以点赞或举报",
    sleepReminder: "睡眠提醒",
    sleepTimer: "睡眠定时器",
    sleepTimerEndedPlaybackPaused: "睡眠定时器已结束——播放已暂停。",
    slow: "慢",
    small: "小",
    smartDigestQuietHoursWebPush: "智能摘要、安静时段与网页推送",
    snooze10m: "小睡10分钟",
    social: "社交",
    someFeaturesMayNotDisplayOn: "由于视频属性不同，某些功能可能无法在屏幕上显示",
    source: "来源",
    speed: "速度",
    spoilerGuard: "剧透防护",
    startPlaybackWhenEnteringVideoDetails: "进入视频详情时开始播放",
    startTime: "开始时间",
    startTimeHhMm: "开始时间（HH:MM）",
    stretch: "拉伸",
    subject: "主题",
    submit: "提交",
    submitEncounteredPlaybackIssuesWeLl: "提交遇到的播放问题，我们会尽快修复喵~",
    subscriptionReservationNotifications: "订阅/预约通知",
    subscriptions: "订阅",
    subscriptionsExportedAsOpml: "订阅已导出为订阅清单",
    subtitleAiDubbing: "字幕与人工智能配音",
    subtitleFeedbackMode: "字幕反馈模式",
    subtitleRepositioning: "字幕重新定位",
    subtitleSettings: "字幕设置",
    subtitles: "字幕",
    subtitlesSdhAccessibilityTracks: "字幕、听障字幕与无障碍音轨",
    suggestVideosIMightLikeTo: "推荐我可能喜欢在电视上看的视频。",
    supporterRanksLevelBadges: "支持者等级与等级徽章",
    surfaceColor: "表面颜色",
    switchBetweenHalfFullScreenPlayer: "通过陀螺仪在半屏/全屏播放器之间切换",
    switchProfileVerifyIdentityOrManage: "切换资料、验证身份或管理账号状态",
    takoMascotAnimations: "章鱼吉祥物动画",
    tapDanmuToLikeCopyEtc: "点击弹幕以点赞、复制等。",
    tapHereToManageNotificationSettings: "点击此处管理每个已订阅频道的通知设置",
    tappingHomeButtonWhileWatchingContinues: "观看时点击主页按钮，将在其他应用上方以迷你播放器继续播放",
    termsOfService: "服务条款",
    textSizeScaling: "文字大小缩放",
    thatNicknameIsAlreadyTaken: "该昵称已被占用。",
    themeStudioAa451: "主题工作室（AA 4.5:1对比度保护）",
    timer: "计时器",
    today: "今天",
    todaySScreenWatchTime24: "今日屏幕与观看时长（24小时）",
    toggleCaptions: "切换字幕",
    toggleDanmaku: "切换弹幕",
    toggleDanmu: "切换弹幕",
    toggleFullscreen: "切换全屏",
    toggleMute: "切换静音",
    toggleTheaterMode: "切换影院模式",
    top: "顶部",
    topSafeZones: "顶部安全区",
    topZones: "顶部区域",
    totalWatchTimeReal: "总观看时长（真实）",
    totpCodeToDisable: "用于禁用的基于时间的一次性密码验证码",
    totpDisabled: "基于时间的一次性密码已禁用。",
    totpEnabled: "基于时间的一次性密码已启用！",
    touchTargetSize: "触摸目标尺寸",
    translationSubtitles: "翻译与字幕",
    triggersKuroMascotBreakSuggestionsDuring: "在持续观看期间触发库罗吉祥物休息建议",
    tritanopiaBlueWeak: "蓝色弱（蓝色盲）",
    turnOff: "关闭",
    turnOffAccountSecurityNotification: "关闭账号安全通知？",
    turnOffBedtimeModeNow: "立即关闭就寝模式",
    twoFingerDoubleTapToToggle: "双指双击以切换弹幕",
    uiSoundEffectsKawaiiSfx: "界面音效（可爱音效）",
    uidCopied: "UID已复制",
    ultraHd: "超高清",
    unblock: "取消屏蔽",
    unblockAll: "全部取消屏蔽",
    unfollowedUserMessageAlerts: "未关注用户消息提醒",
    unlockWithPasskey: "使用通行密钥解锁",
    unset: "未设置",
    untitledPlaylist: "未命名播放列表",
    updatePassword: "更新密码",
    updateReadyReloadToApply: "更新已就绪——重新加载以应用！",
    updateRemindersForFollowedCreators: "已关注创作者的更新提醒",
    updates: "更新",
    uploadAJpegPngOrWebp: "上传一张JPEG、PNG或WebP照片（最大5MB）。保存前可以裁剪。",
    uploadOverWiFiOnly: "仅在无线网络下上传",
    uploadServiceNotification: "上传服务通知",
    useJpegPngOrWebpScreenshot: "使用JPEG、PNG或WebP截图。",
    useSdCard: "使用SD卡",
    used: "已用",
    usedForAgeRestrictedContentVerification: "用于年龄受限内容验证。",
    valueAddedServiceNotifications: "增值服务通知",
    vaultQuickHideEnabled: "保险库快速隐藏已启用",
    vaultWillAutomaticallyRelockWhenYou: "当你离开此页面或切换应用时，保险库将自动重新锁定。",
    verificationUnderReview: "验证审核中",
    verified: "已验证",
    verifiedCreatorAccount: "已验证创作者账号",
    verify: "验证",
    verifyParentalAppLockPin: "验证家长/应用锁个人识别码码",
    verifying: "正在验证……",
    vertical: "竖向",
    videoAddedToPrivateVault: "视频已添加到私密保险库。",
    videoNotes: "视频笔记",
    videoQualityOnMobileNetworks: "移动网络下的视频画质",
    videoQualityOnWiFi: "无线网络下的视频画质",
    videoRemovedFromVault: "视频已从保险库移除。",
    videoShareCode: "视频分享码",
    videoSourceDisplaySupportCheck: "视频来源与显示支持检查",
    videos: "视频",
    videos_2: "视频",
    volumeNormalization: "音量归一化",
    warmLowFrequencyPunch: "温暖低频冲击",
    watch: "观看",
    watchLater: "稍后观看",
    watchOnTv: "在电视上观看",
    watchOnTvAlerts: "电视观看提醒",
    watchTimeStatistics: "观看时长统计",
    watched: "已观看",
    watchedThisWeek: "本周已观看",
    watchedToday: "今日已观看",
    watermarkLivePreview: "水印实时预览",
    week: "周",
    weeklyTotal: "周总计",
    whenAutoplayIsEnabledASuggested: "开启自动播放后，推荐视频将自动播放下一个。",
    whenEnabledNoPushNotificationsWill: "开启后，在勿扰时段内将不会收到推送通知",
    whenEnabledSuspectedHarassmentAndInappropriate: "开启后，疑似骚扰和不当对话将被自动屏蔽",
    whenEnabledWatermarksWillBeAdded: "开启后，水印将被添加到动态和评论中发布的图片上",
    whenEnabledYouWillReceivePush: "开启后，在使用应用时你将收到推送通知",
    whetherToReceiveNotificationsForLikes: "是否接收点赞等操作的通知",
    whoCanPostComments: "谁可以发表评论",
    whoCanPostDanmu: "谁可以发布弹幕",
    whoCanSendPrivateMessages: "谁可以发送私信",
    wiFiOnly: "仅无线网络",
    writeAShortBioOrAnime: "写一段简短简介或动漫语录……",
    yes: "是",
    youAppearOfflineChangesAreSaved: "你似乎已离线。更改已保存在本地，将在你重新连接时排队同步。",
    youAreOnTheLatestVersion: "你已是最新版本（v1.1.8+Stable.202611292200）。",
    youHaveNotSubscribedToAny: "你尚未订阅任何频道。",
    youWillReceiveNotificationsForComments: "你将收到这些人的评论、弹幕（弹幕评论）等通知",
    yourChannel: "你的频道",
    yourScheduledDailyDigestIsReady: "你安排的每日摘要已在通知中就绪。",
    zoom: "缩放",
    zoomToFillScreen: "缩放以填满屏幕",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "操作已确认！",
    audioEchoWarning: "音频回声警告",
    closeContributionModal: "关闭投稿弹窗",
    closeFeedDialog: "关闭信息流对话框",
    closeModal: "关闭弹窗",
    closeOpmlImportModal: "关闭订阅清单导入弹窗",
    closeShareDialog: "关闭分享对话框",
    confirmKurotubeAction: "确认库罗视频操作",
    deleteDocument: "删除文档",
    deleteEmail: "删除邮件",
    deleteVocabulary: "删除词汇",
    deviceStorageQuotaIsFullDelete: "设备存储配额已满。请删除本地视频或旧下载后重试。",
    dialog: "对话框",
    documentDeleted: "文档已删除",
    emailDeleted: "邮件已删除",
    externalLinkWarning: "外部链接警告",
    failedToRemoveVideo: "移除视频失败。",
    highlightVoteRemoved: "高亮投票已移除。",
    noteDeleted: "笔记已删除",
    openDemoModal: "打开演示弹窗",
    overlaysModalDrawerToastSystem: "浮层、弹窗、抽屉与提示系统：",
    passkeyRegistrationWasCancelledOrFailed: "通行密钥注册已取消或失败。",
    removeFromPlaylist: "从播放列表中移除",
    removedFromSaved: "已从已保存中移除",
    signInToCancelATime: "登录以取消时间胶囊。",
    signInToDeleteClips: "登录以删除剪辑。",
    signInToDeleteComments: "登录以删除评论。",
    signInToRemoveYourVote: "登录以移除你的投票。",
    takoAlwaysMakesSureDialogsLook: "章鱼总能确保对话框在手机和平板上看起来干净整洁！",
    takoNoticedAnUnexpectedIssueLoading: "章鱼发现加载此视图时出现意外问题。请使用下方操作来恢复。",
    thisIsAKurotubeModalDialog: "这是一个库罗视频模态对话框，具有流畅的60帧/秒弹簧动画、滚动锁定和一致的按钮布局。",
    videoRemovedFromPlaylist: "视频已从播放列表中移除。",
    vocabularyDeleted: "词汇已删除。",
    warningQualityLoweredDueToNetwork: "警告：画质因网络原因已降低！",
    youDoNotHavePermissionTo: "你没有权限取消此时间胶囊。",
    youDoNotHavePermissionTo_2: "你没有权限删除此评论。",
  },
  notifications: {
    simulate: "+模拟",
    allNotificationsCleared: "所有通知已清除",
    allNotificationsMarkedAsRead: "所有通知已标记为已读",
    allWatchActivityAndCreatorUpdates: "所有观看动态和创作者更新都将显示在这里。",
    browserNotificationPermissionIsDeniedEnable: "浏览器通知权限已被拒绝。请在浏览器网站设置中启用。",
    building: "正在构建……",
    bundleIntoDigest: "打包到摘要",
    clearAll: "全部清除",
    clearNotifications: "清除通知",
    clearSearch: "清除搜索",
    digestIsCurrentlyPausedOrSnoozed: "摘要当前已暂停或小睡。",
    digestSnoozedFor2Hours: "摘要已小睡2小时。",
    hideThisNotification: "隐藏此通知",
    items: "条",
    justNow: "刚刚",
    loadingMoreNotifications: "正在加载更多通知……",
    localNotificationPermissionIsAvailableBut: "本地通知权限可用，但此本地运行时未配置VAPID/FCM后台推送——关闭时远程后台推送需要服务器部署。",
    markAllAsRead: "全部标记为已读",
    markAsUnread: "标记为未读",
    moveToDigest: "移动到摘要",
    muteChannel: "静音频道",
    newText: "新",
    newEpisodes: "新剧集",
    newNotificationReceived: "收到新通知！",
    newVideos: "新视频",
    noMatchingResults: "没有匹配的结果",
    noUnreadNotifications: "没有未读通知",
    notificationHidden: "通知已隐藏",
    notificationOptions: "通知选项",
    notificationRemoved: "通知已移除",
    notificationSettings: "通知设置",
    notificationsCleared: "通知已清除",
    openFull: "打开完整→",
    optionsMenu: "选项菜单",
    priority: "优先级",
    priority_2: "优先级：",
    quietHoursActive: "安静时段已激活",
    quietHoursFormatMustBeHh: "安静时段格式必须为HH:mm（00:00-23:59）。",
    readAll: "全部已读",
    removeChannelPriority: "移除频道优先级",
    removePriority: "移除优先级",
    searchNotifications: "搜索通知",
    searchNotifications_2: "搜索通知……",
    signInToSaveChannelRules: "登录以保存频道规则。",
    signInToYourAccountTo: "登录你的账号以保存通知偏好。",
    simulateIncomingNotification: "模拟传入通知",
    smartDigest: "智能摘要",
    snooze2h: "小睡2小时",
    tapToCollapse: "点击以折叠",
    thisBrowserAndroidWebviewDoesNot: "此浏览器/安卓网页视图不支持网页通知应用程序接口。提醒仍会发送到你的应用内通知。",
    unread: "未读",
    viewAllNotifications: "查看全部通知",
    watchNow: "立即观看",
    webPushIsReadyToReceive: "网页推送已就绪，可在获得许可时接收通知。",
  },
  states: {
    aBExperimentNotFound: "未找到A/B实验。",
    aBVariantNotFound: "未找到A/B变体。",
    clipNotFoundOrHiddenBy: "剪辑未找到或被审核隐藏。",
    commentOrPhotoCannotBeEmpty: "评论或照片不能为空。",
    componentFailedToLoad: "组件加载失败",
    danmakuTextCannotBeEmpty: "弹幕文字不能为空。",
    deviceIsStillOfflineCheckWi: "设备仍处于离线状态。请检查无线网络或飞行模式。",
    duetRecordingFileIsEmptyOr: "合拍录制文件为空或尚未录制。",
    emptyFile0BytesPleaseChoose: "空文件（0字节）。请选择有效的视频文件。",
    failedToChangeRole: "更改角色失败",
    failedToCopyJson: "复制JSON失败",
    failedToDownloadFeed: "下载信息流失败。",
    failedToExportData: "导出数据失败：",
    failedToJoinVoiceChat: "加入语音聊天失败。",
    failedToLoadBundledDemoVideo: "加载内置演示视频资源失败",
    failedToLoadImageForCompression: "加载用于压缩的图片失败",
    failedToLoadVideoSegment: "加载视频片段失败！",
    failedToLoadXmlFeed: "加载XML信息流失败。",
    failedToOpenMicrophone: "打开麦克风失败。",
    failedToPublishReactionDuet: "发布反应合拍失败。",
    failedToReadOpmlFile: "读取订阅清单文件失败。",
    failedToRecordCardReview: "记录卡片复习失败。",
    failedToRunOpmlImport: "运行订阅清单导入失败。",
    failedToSubmitContribution: "提交投稿失败。",
    failedToSubmitHighlightVote: "提交高亮投票失败。",
    failedToSubmitReportPleaseSign: "提交举报失败。请先登录。",
    failedToSubmitSuggestion: "提交建议失败。",
    failedToUpdatePlaylist: "更新播放列表失败",
    failedToVote: "投票失败。",
    inboxEmpty: "收件箱为空",
    inputWithError: "输入有错误",
    interactiveEventNotFoundForThis: "未找到此视频的互动活动。",
    kurotubeIsEngineeredWith60fpsPerformance: "库罗视频采用60帧/秒性能、错误边界隔离、多语言支持和响应式布局精心打造，可适配手机、平板、桌面和超宽屏。",
    loadingOembed: "正在加载oEmbed……",
    loadingPlaylists: "正在加载播放列表……",
    loadingTopicPosts: "正在加载话题帖子……",
    loadingXmlFeed: "正在加载XML信息流……",
    loadingYourStudyDeck: "正在加载你的学习卡组……",
    loading: "正在加载……",
    noCommunityMarkerSuggestionsForThis: "此视频暂无社区标记建议。",
    noMomentClipsForThisEpisode: "此剧集暂无精彩剪辑",
    noNotesOrBookmarksYet: "暂无笔记或书签",
    noPasskeysRegisteredOnThisAccount: "此账号上尚未注册通行密钥。",
    noPublicItemsAvailableForThis: "此信息流暂无公开项目。",
    noSavedPlaylistsYetCreateYour: "暂无已保存播放列表。请在下方创建你的第一个播放列表。",
    noSavedVocabularyYet: "暂无已保存词汇",
    noVideosFromFollowedChannelsYet: "暂无来自已关注频道的视频",
    noVideosInDatabaseYet: "数据库中暂无视频",
    noteContentOrBookmarkLabelCannot: "笔记内容或书签标签不能为空。",
    offlineModeNoInternetConnectionShowing: "离线模式——无互联网连接。正在显示已保存的本地数据。",
    originalSourceVideoNotFound: "未找到原始来源视频。",
    playlistNameCannotBeEmpty: "播放列表名称不能为空。",
    playlistNotFound: "未找到播放列表。",
    schemaValidationFailed: "架构验证失败",
    sourceVideoNotFound: "未找到来源视频。",
    studyCardNotFound: "未找到学习卡片。",
    suggestionNotFound: "未找到建议。",
    thisPlaylistHasNoVideosYet: "此播放列表暂无视频。",
    timeCapsuleCommentCannotBeEmpty: "时间胶囊评论不能为空。",
    timeCapsuleNotFound: "未找到时间胶囊。",
    uploadingContribution: "正在上传投稿……",
    useVideoOptionsToDownloadOffline: "使用视频选项以下载离线内容。",
    userSessionNotFound: "未找到用户会话。",
    vocabularyEntryNotFound: "未找到词汇条目。",
    wordOrPhraseCannotBeEmpty: "单词或短语不能为空。",
  },
  player: {
    follow: "+ 关注",
    msg_1DayAgo: "1天前",
    about: "简介",
    active: "活跃",
    adaptsToVideoSourceResolutionScreen: "适配视频源分辨率与屏幕",
    advanceLyrics025Seconds: "歌词提前0.25秒",
    audioDubbingTrack: "配音音轨",
    audioModeActive: "音频模式已开启",
    audioTrackChanged: "音轨已更改。",
    authenticationRequired: "需要身份验证。",
    backToHome: "返回首页",
    backToMenu: "返回菜单",
    backgroundPlay: "后台播放",
    backgroundPlayDisabled: "后台播放已禁用",
    backgroundPlayEnabled: "后台播放已启用",
    beTheFirstToComment: "来发表第一条评论吧！",
    beTheFirstToSuggest: "来做第一个建议的人",
    bedtimeModeActiveAutoplayPaused: "就寝模式已开启——自动播放已暂停。",
    best560SecondHighlightMomentsStraight: "直接来自原生播放器的最佳5–60秒精彩瞬间",
    bookmarkSaved: "书签已保存！",
    brightness: "亮度",
    browserWirelessDisplayPickerAvailable: "浏览器无线显示选择器可用。",
    bufferingVideo: "正在缓冲视频",
    by: "作者",
    canvasStreamIsNotSupportedOn: "此设备不支持画布流。",
    captionFileIsInvalidAndCould: "字幕文件无效，无法完整解析。",
    cardTitleEGCharacterName: "卡片标题（例如角色名、原声带标题……）",
    castTargetPromptCompleted: "投屏目标提示已完成。",
    cellularNetworkDetectedChoosePlaybackQuality: "检测到蜂窝网络——请选择播放画质。",
    character: "角色",
    checkingAudioDubbingTracks: "正在检查配音音轨……",
    clearScreen: "清屏",
    clearSearch: "清除搜索",
    clearXRaySearch: "清除X射线搜索",
    clipContainsSpoilers: "剪辑包含剧透",
    clipDeleted: "剪辑已删除。",
    clipLinkCopiedToClipboard: "剪辑链接已复制到剪贴板！",
    clip: "剪辑：",
    clippedBy: "剪辑者",
    closeCard: "关闭卡片",
    closeComments: "关闭评论",
    closeDescription: "关闭简介",
    closeDetails: "关闭详情",
    closeEndScreen: "关闭片尾画面",
    closeFeedback: "关闭反馈",
    closeLyricsPanel: "关闭歌词面板",
    closeMenu: "关闭菜单",
    closeMiniplayer: "关闭迷你播放器",
    closeSignLanguageWindow: "关闭手语窗口",
    closeXRay: "关闭X射线",
    commentDeleted: "评论已删除",
    commentPosted: "评论已发布！",
    commentReported: "评论已举报",
    communityClips: "社区剪辑",
    communityTrackContributors: "社区音轨贡献者",
    containsSpoiler: "包含剧透",
    containsSpoilers: "包含剧透",
    contributionsHub: "贡献中心 →",
    copyFailed: "复制失败",
    createShortNow: "立即创建短视频",
    creatorAuthenticationRequired: "需要创作者身份验证。",
    creatorsCanUploadLrcEnhancedLrc: "创作者可通过工作室音轨管理器上传.LRC、增强版LRC（<mm:ss.xx>）或.VTT文件。",
    dailyShortsLimitReached: "已达到每日短视频上限",
    danmakuIsDisabledByTheCreator: "弹幕已被创作者禁用。",
    danmuColor: "弹幕颜色：",
    danmuCopied: "弹幕已复制",
    danmuDisabled: "弹幕已禁用",
    danmuLiked: "弹幕已点赞",
    danmuPosted: "弹幕已发布！",
    danmuReported: "弹幕已举报",
    danmuSent: "弹幕已发送！",
    danmuUnliked: "已取消弹幕点赞",
    defaultView: "默认视图",
    delayLyrics025Seconds: "歌词延迟0.25秒",
    describeTypoTranslationFixOrTiming: "描述错别字、翻译修正或时间偏移……",
    describeYourFeedbackOrIssue: "描述你的反馈或问题……",
    dislike: "不喜欢",
    dismissReminder: "忽略提醒",
    donTRecommendThisChannel: "不再推荐此频道",
    downloadBlockedWiFiOnlyDownload: "下载已阻止：蜂窝网络下仅限无线网络下载策略已生效。",
    editedApprovedByOwner: "已由所有者编辑并批准。",
    embedUnavailable: "无法嵌入",
    embeddingIsNotAllowedForThis: "此视频不允许嵌入。",
    endS: "结束（秒）",
    endSeconds: "结束（秒）",
    endScreenRecommendations: "片尾画面推荐",
    endTimeMustBeGreaterThan: "结束时间必须大于开始时间。",
    enterParentalPin: "输入家长个人识别码码",
    errorLoadingMedia: "加载媒体时出错。",
    exitFullscreen: "退出全屏",
    exitFullscreenKaraokeView: "退出全屏卡拉OK视图",
    expandPlayer: "展开播放器",
    factDescriptionOrContextForThis: "此时间戳的事实描述或背景……",
    failedSendingFeedback: "发送反馈失败",
    failedToCancelTimeCapsule: "取消时光胶囊失败。",
    failedToCaptureVideoFrame: "捕获视频画面失败。",
    failedToCreateScreenshotImageFile: "创建截图图片文件失败。",
    failedToDeleteClip: "删除剪辑失败。",
    failedToLoadEmbedPlayer: "加载嵌入播放器失败。",
    failedToLoadLyricsFile: "加载歌词文件失败。",
    failedToLoadLyricsTrack: "加载歌词音轨失败。",
    failedToLoadShortVideo: "加载短视频失败",
    failedToPostComment: "发布评论失败",
    failedToRecordVideoLoop: "录制视频循环失败。",
    failedToRestartInteractiveStoryPath: "重启互动故事路径失败。",
    failedToSaveNote: "保存笔记失败。",
    failedToSaveOffline: "离线保存失败",
    failedToScheduleTimeCapsule: "安排时光胶囊失败。",
    failedToSendXRaySuggestion: "发送X射线建议失败。",
    failedToUpdateTimeCapsule: "更新时光胶囊失败。",
    featuredClip: "精选剪辑",
    follow_2: "关注",
    followYourFavoriteCreatorsSoTheir: "关注你喜欢的创作者，这样他们的短视频会出现在这个标签页中。",
    followers: "粉丝",
    following: "正在关注",
    frameSavedToDevice: "画面已保存到设备。",
    fullscreen: "全屏",
    fullscreenKaraokeMode: "全屏卡拉OK模式",
    fullscreenKaraokeMode_2: "全屏卡拉OK模式",
    hiddenFromRecommendations: "已从推荐中隐藏",
    highlights: "精彩瞬间",
    highlightsReelFinishedPlaying: "精彩瞬间合集已播放完毕。",
    includeActiveSubtitleOverlay: "包含当前字幕叠加层",
    instrumentalMode: "伴奏模式",
    instrumentalUnavailable: "伴奏不可用",
    invalidCaptionFile: "无效的字幕文件：",
    invalidVideoId: "无效的视频ID。",
    invalidXRayCardCategory: "无效的X射线卡片类别。",
    invalidXRayCardImageUrl: "无效的X射线卡片图片链接。",
    jumpTo: "跳转到",
    kurotubeClip: "库罗视频剪辑",
    likeClip: "点赞剪辑",
    likeShort: "点赞短视频",
    linkCopiedToClipboard: "链接已复制到剪贴板",
    linkMustBeAValidHttp: "链接必须是有效的http(s)链接或内部路由（/watch/...）。",
    loadingAndParsingLyrics: "正在加载并解析歌词……",
    loadingKurotubeEmbedPlayer: "正在加载库罗视频嵌入播放器……",
    loadingKurotubeShorts916: "正在加载库罗视频短视频9:16……",
    loadingSubtitleLanguages: "正在加载字幕语言……",
    loadingVideo: "正在加载视频……",
    locationSetting: "地点 / 场景",
    lockScreen: "锁定屏幕",
    lockedTapLock: "已锁定 • 点击锁",
    loopMax5s: "循环（最长5秒）",
    loopDuration: "循环时长",
    loopThisLine: "循环此行：",
    lyrics: "歌词",
    lyricsFileContentIsEmptyOr: "歌词文件内容为空或无法读取。",
    lyricsFormatWarnings: "歌词格式警告",
    manageTimeSettings: "管理时间设置",
    markDanmuAsSpoiler: "将弹幕标记为剧透",
    markdownNoteSaved: "标记语言笔记已保存！",
    markedAsNotInterested: "已标记为不感兴趣",
    mediarecorderRecordingIsNotSupportedOn: "此浏览器不支持MediaRecorder录制。",
    minimizeToMiniplayer: "最小化到迷你播放器",
    musicOst: "音乐 / 原声带",
    newText: "新",
    nextEpisode: "下一集",
    noCastDevicesFoundOnCurrent: "当前网络上未找到投屏设备。",
    noClipsPublishedYet: "暂无已发布的剪辑",
    noInstrumentalAudioTrackProvidedBy: "创作者未提供伴奏音轨。",
    noLiveShortsRightNow: "目前没有直播短视频",
    noLyricsTrackYet: "暂无歌词音轨",
    noMessagesInTheWaitingRoom: "等候室暂无消息。向创作者和其他观众打个招呼吧！",
    noNativeCastReceiverAvailableIn: "此网页视图中没有原生投屏接收器。",
    noShortsFromFollowedChannelsYet: "暂无已关注频道的短视频",
    noSyncedLyricsHaveBeenAdded: "此视频暂未添加同步歌词。",
    noValidTimestampedLyricLinesFound: "在此音轨中未找到有效的带时间戳歌词行。",
    noXRayCardsMatchYour: "没有符合你筛选条件的X射线卡片。",
    notInterested: "不感兴趣",
    noteTheCreatorHasNotUploaded: "注意：创作者尚未为此视频上传专用的伴奏音轨。",
    nowShowing: "正在放映",
    onlyTheVideoOwnerCanEdit: "只有视频所有者可以编辑官方X射线卡片。",
    onlyTheVideoOwnerCanModerate: "只有视频所有者可以审核X射线卡片建议。",
    openAnyVideoAndPressThe: "打开任意视频，按播放器中的剪辑按钮，修剪一段5–60秒的片段。",
    openSourceVideo: "打开源视频",
    original: "原版",
    originalAudio: "原声音频",
    originalAudio_2: "原声音频",
    originalBy: "原作者 ",
    originalVideo: "原视频",
    originalVideoResolutionStream: "原视频分辨率流",
    ownerDisabledCapturesForThisVideo: "所有者已禁用此视频的捕获功能。",
    pauseVideo: "暂停视频",
    pictureInPictureIsDisabledIn: "画中画已在播放设置中禁用。",
    pictureInPictureUnavailable: "画中画不可用",
    playClipSegment: "播放剪辑片段",
    playShort: "播放短视频",
    playVideo: "播放视频",
    playbackEnded: "播放已结束。",
    playbackFeedbackSubmitted: "播放反馈已提交！",
    playbackPosition: "播放位置",
    playerSettings: "播放器设置",
    playingVideo: "正在播放视频。",
    position: "位置",
    premiereLive: "首播直播",
    premiereWaitingRoom: "首播等候室",
    preparingMedia: "正在准备媒体……",
    quickShare: "快速分享",
    readyToScanForRemotePlayback: "已准备好扫描远程播放 / 外接显示器。",
    recordedLoopOutputIsEmptyEnsure: "录制的循环输出为空。请确保视频正在播放且支持跨源资源共享。",
    reference: "参考",
    rejectedByVideoOwner: "已被视频所有者拒绝。",
    releaseToMinimize: "松开以最小化",
    resetLyricsOffset: "重置歌词偏移",
    resizeSignLanguageWindow: "调整手语窗口大小",
    restart: "重新开始",
    retakeFrame: "重新拍摄画面",
    revealClip: "显示剪辑",
    revealVideo: "显示视频",
    sceneXRay: "场景X射线",
    scheduledPremiere: "已安排的首播：",
    screenLockedTapLockToUnlock: "屏幕已锁定。点击锁以解锁。",
    screenshotFrame: "截图画面",
    screenshotQuickSharingIsActive: "截图快速分享已激活",
    searchCharactersVoiceActorsMusicOr: "搜索角色、配音演员、音乐或趣闻……",
    searchClipTitleSourceVideoOr: "搜索剪辑标题、源视频或创作者……",
    searchClips: "搜索剪辑",
    searchShorts: "搜索短视频",
    searchTitleCreatorOrTag: "搜索标题、创作者或#标签……",
    segments: "片段",
    selectAudioTrack: "选择音轨",
    selectLyricsTrack: "选择歌词音轨",
    selectSubtitles: "选择字幕",
    send: "发送",
    sendComment: "发送评论",
    sendFeedback: "发送反馈",
    sendShortsFeedback: "发送短视频反馈",
    sent: "已发送！",
    settingsMenu: "设置菜单",
    shareClip: "分享剪辑",
    shortDescription: "简短描述",
    shortNotFound: "未找到短视频",
    shortSubtitleOptionalEGCv: "短字幕（可选，例如配音：神谷浩史）",
    shortXRayCardDescriptionIs: "短X射线卡片描述为必填项。",
    shortsOptions: "短视频选项",
    shortsVideoOptions: "短视频选项",
    showAllShorts: "显示全部短视频",
    showScreenUi: "显示屏幕界面",
    showShort: "显示短视频",
    showUi: "显示界面",
    sign: "手语",
    signInToBlock: "登录以屏蔽",
    signInToFollow: "登录以关注",
    signInToLikeClips: "登录以点赞剪辑。",
    signInToReact: "登录以互动",
    signInToReport: "登录以举报",
    signInToSaveStoryChoices: "登录以保存故事选择。",
    signInToSendPremiereChat: "登录以发送首播聊天。",
    signInWithAnActiveAccount: "使用有效账号登录以管理X射线卡片。",
    signInWithAnActiveAccount_2: "使用有效账号登录以提交X射线卡片建议。",
    signLanguageInterpreter: "手语翻译员",
    signLanguageWindowUseArrowKeys: "手语窗口（使用方向键移动）",
    skip: "跳过",
    sleepModeActiveAutoPlayPaused: "睡眠模式已开启——自动播放已暂停。",
    sleepTimerFinishedPlaybackPaused: "睡眠定时器已结束，播放已暂停。",
    spoilerGuardActiveTapToReveal: "剧透防护已开启——点击视频以显示",
    spoilerGuardIsHidingThisShort: "剧透防护正在隐藏此短视频，以保护你的观看体验。",
    spoilerHeavyVideo: "重剧透视频",
    startS: "开始（秒）",
    startAndEndTimesMustBe: "开始和结束时间必须为非负数。",
    stopLoop: "停止循环",
    style: "样式：",
    subOff: "字幕关",
    submitToModerationQueue: "提交到审核队列",
    submittingSuggestion: "正在提交建议……",
    subtitleFeedback: "字幕反馈",
    subtitleFeedbackSent: "字幕反馈已发送！",
    subtitlesChanged: "字幕已更改。",
    subtitlesOff: "字幕关",
    suggestCard: "建议卡片",
    suggestXRayCardToCreator: "向创作者建议X射线卡片",
    switchToVideo: "切换到视频",
    switchedBackToOriginalVocals: "已切换回原唱",
    switchedToOriginalAudioText: "已切换到原声音频与文本",
    syncAdjustment: "同步调整",
    syncedLyricsKaraoke: "同步歌词与卡拉OK",
    syncedLyricsKaraokeMode: "同步歌词与卡拉OK模式",
    tapPlayToStartPlayback: "点击播放以开始播放",
    tapToReveal: "点击以显示",
    tapToRevealClip: "点击以显示剪辑",
    tapToRevealThisXRay: "点击以显示此X射线信息",
    theVideoOwnerDisabledFrameLoop: "视频所有者已禁用此视频的画面与循环捕获。",
    theaterMode: "影院模式",
    thisSdhSubtitleTrackHasA: "此听障字幕字幕音轨的时间戳格式已损坏或无效。",
    thisVideoDoesNotHaveAny: "此视频暂无任何字幕语言音轨。",
    thisVideoIsMarkedAsSpoiler: "此视频被创作者标记为重剧透。",
    thisVideoOnlyProvidesOriginalAudio: "此视频仅提供原声音频，没有额外的配音音轨。",
    thisWebviewDoesNotExposeNative: "此网页视图未暴露原生远程播放应用程序接口。请复制下方链接，在电视或外接播放器上打开。",
    timeCapsuleCancelled: "时光胶囊已取消。",
    timeCapsuleScheduled: "时光胶囊已安排！",
    timeCapsuleUpdated: "时光胶囊已更新。",
    toChat: "去聊天",
    toggleSignLanguagePip: "切换手语画中画",
    toggleSubtitles: "切换字幕",
    translation: "翻译",
    trending: "热门",
    tryAgain: "再试一次",
    unavailable: "不可用",
    unlockScreen: "解锁屏幕",
    unlockViaLevelOrCoinShop: "通过等级或金币商店解锁",
    unlockWithPin: "使用个人识别码码解锁",
    unmute: "取消静音",
    upNext: "接下来播放",
    uploaded: "已上传",
    verifiedCreator: "已认证创作者",
    verifyPinExtend: "验证个人识别码码并延长",
    videoEnded: "视频已结束",
    videoFailedToLoadCheckConnection: "视频加载失败。请检查连接或重新加载。",
    videoFramePreview: "视频画面预览",
    videoIsNotReadyToCapture: "视频尚未准备好捕获。",
    videoLoopSaved: "视频循环已保存。",
    videoMiniplayer: "视频迷你播放器",
    videoPaused: "视频已暂停",
    videoPaused_2: "视频已暂停。",
    videoPlaying: "视频正在播放",
    videoQuality: "视频画质",
    videoSceneXRay: "视频场景X射线",
    videoSourceDoesNotAllowCanvas: "视频源不允许画布录制（跨源资源共享）。",
    videoSourceIsRestrictedByCors: "视频源受跨源资源共享限制，因此无法导出画面。",
    viewOriginal: "查看原版",
    viewReset: "视图已重置",
    vocalsOffInstrumental: "人声：关（伴奏）",
    voiceActor: "配音演员",
    volume: "音量",
    waitingRoomActive: "等候室已激活",
    watchFull: "观看完整版",
    watchLater: "稍后观看",
    watchOnKurotube: "在库罗视频上观看",
    watchPartyRoom: "观影派对房间",
    watching: "正在观看",
    webpCompact: "WebP（紧凑）",
    willPauseAtEndOfEpisode: "将在本集结束时暂停",
    writeAComment: "写评论……",
    writeALiveChatMessage: "写直播聊天消息……",
    xRayCardSuggestionNotFound: "未找到X射线卡片建议。",
    xRayCardSuggestionSentTo: "X射线卡片建议已发送到创作者审核队列。",
    xRayCardTitleIsRequired: "X射线卡片标题为必填项。",
    xRayCardTitleMustBe: "X射线卡片标题不得超过80个字符。",
    xRayVideoInfo: "X射线视频信息",
  },
  downloads: {
    allOfflineVideosRemoved: "所有离线视频已删除",
    allOfflineVideosWereRemovedDownload: "所有离线视频已被删除。下载你喜欢的视频，无需流量即可观看。",
    deleteAllDownloadedVideos: "删除所有已下载视频？",
    downloadPausedBecauseDownloadOverWi: "下载已暂停，因为在蜂窝连接上启用了“仅通过无线网络下载”。",
    downloaded: "已下载",
    downloads: "下载",
    fileSize: "文件大小",
    formatCodec: "格式与编解码器",
    free: "免费",
    internalAppStorage: "应用内部存储",
    loadingMoreDownloadedVideos: "正在加载更多已下载视频……",
    manage: "管理",
    noDownloadedVideosYet: "暂无已下载视频",
    noOfflineVideosToPlay: "没有可播放的离线视频",
    offlineDemoDownloadsRestored: "离线演示下载已恢复",
    offlineFileDetails: "离线文件详情",
    offlineVideoOptions: "离线视频选项",
    playAll: "全部播放",
    playOfflineVideo: "播放离线视频",
    playingOffline: "正在离线播放",
    removeFromOfflineStorage: "从离线存储中移除",
    restoreOfflineDemoCollection: "恢复离线演示合集",
    smartRecommendedDownloads: "智能推荐下载",
    storage: "存储",
    targetQuality: "目标画质",
    title: "标题",
    videosBelowCanBePlayedAnytime: "以下视频可随时播放，无需联网或流量。",
    wiFiOnlyOn: "仅无线网络已开启",
    yesDeleteAll: "是，全部删除",
  },
  community: {
    attachment: "[附件]",
    add: "+ 添加",
    addWatchlist: "+ 添加追番清单",
    msg_1Hour: "+1小时",
    msg_30Coins: "+30金币",
    msg_1TapFill: "一键填充",
    msg_100Completed: "已完成100%",
    msg_15Seconds: "15秒",
    msg_2DaysAgo: "2天前",
    msg_25VotingOptions: "2–5个投票选项",
    msg_30Seconds: "30秒",
    msg_5DaysAgo: "5天前",
    msg_5Seconds: "5秒",
    msg_60Seconds: "60秒",
    accept: "接受",
    acceptRequest: "接受请求",
    accountIsRestricted: "账号受限。",
    activeTitles: "活跃作品",
    addAShortNoteOptional: "添加简短备注（可选）……",
    addChannels: "添加频道",
    addPoll: "添加投票",
    addToCategory: "添加到类别",
    addToPlaylist: "添加到播放列表",
    addYourQuoteComment: "添加你的引用评论……",
    addedToWatchLater: "已添加到稍后观看",
    airing: "正在播出",
    airingNow: "正在播出",
    allHours: "全部时间",
    allSubscriptions: "全部订阅",
    allowFollowersToParticipateBySending: "允许粉丝通过发送帖子和回复参与",
    allowFollowersToSubmitPostsIn: "允许粉丝在你的帖子标签页中提交帖子",
    analytics: "数据分析",
    animatedGifBannerUploaded: "动图横幅已上传！",
    animationAndSeriesCollectionsCuratedBy: "由创作者策划的动画与剧集合集。",
    animeSeries: "动画 / 剧集",
    animeFanClubsCuratedTopicsChat: "动画粉丝俱乐部、精选话题、聊天室与观影派对活动。",
    appearanceIdentityStudioLinks: "外观、身份与工作室链接",
    approved50Exp: "已批准（+50经验值）",
    archiveChat: "归档聊天",
    attachImage: "附加图片",
    attachKurotubeVideo: "附加库罗视频视频",
    attachPhoto: "附加照片",
    attachVideo: "附加视频",
    attachedVideo: "已附加视频",
    attachment_2: "附件",
    audioDubbing: "配音",
    autoPublish: "自动发布",
    autoPublishSchedule: "自动发布计划",
    automaticallySyncedForEveryVideoAnd: "为你观看的每个视频和短视频自动同步。",
    avatarUpdated: "头像已更新！",
    backToCircleDirectory: "返回圈子目录",
    backToMessagesList: "返回消息列表",
    backToProfileMenu: "返回个人资料菜单",
    backToSeriesHub: "返回剧集中心",
    backToToday: "回到今天",
    banFromCircle: "从圈子中封禁",
    bannedMembers: "已封禁成员",
    bannerSafeArea: "横幅安全区",
    beFriendlyRespectFellowMembersNo: "友善对待并尊重其他成员\n不要发布未标记的剧透",
    beFriendlyAndRespectFellowMembers: "友善对待并尊重其他成员。",
    blockUser: "屏蔽用户",
    bookmarkFavoriteTimestamp: "收藏喜欢的时间戳",
    bookmarkMomentStartSec: "收藏时刻开始（秒）",
    braveSoulGoForgeThoseTrending: "勇敢的灵魂！去打造那些热门评论吧！",
    broadcasts: "播出",
    byPopularity: "按热度",
    calendar: "日历",
    cannotSanctionTheCircleOwner: "无法处罚圈子所有者。",
    cannotSendMessageDueToAn: "由于存在屏蔽，无法发送消息。",
    cannotStartAConversationBecauseOne: "无法开始对话，因为一方屏蔽了另一方。",
    canvasIsUnavailableInNonBrowser: "非浏览器环境中画布不可用。",
    capsuleTimezone: "胶囊时区",
    categories: "类别",
    categoriesMenu: "类别菜单",
    categoriesOfChannels: "频道类别",
    categorizeThisChannelForEasierAccess: "为此频道分类以便更轻松访问",
    categoryDeleted: "类别已删除。",
    categoryFilter: "类别筛选：",
    categoryNameCannotBeEmpty: "类别名称不能为空。",
    categoryOptions: "类别选项",
    categoryTitle: "类别标题……",
    categoryUpdated: "类别已更新！",
    ch: "频道",
    changeBanner: "更换横幅",
    changeWatchlistStatus: "更改追番清单状态",
    channelBannerUpdated: "频道横幅已更新！",
    channelBio: "频道简介",
    channelBioMax3000Words: "频道简介最多3000字",
    channelCategoriesUpdated: "频道类别已更新！",
    channelClub: "频道俱乐部",
    channelCommunityLinkCopiedToClipboard: "频道社区链接已复制到剪贴板！",
    channelDisplayName: "频道显示名称",
    channelIdentity: "频道身份",
    channelLinkCopiedToClipboard: "频道链接已复制到剪贴板！",
    channelName: "频道名称",
    channelNameCannotBeEmpty: "频道名称不能为空",
    channelNotFound: "未找到频道",
    channelSavedToCategory: "频道已保存到类别！",
    channelUrl: "频道链接",
    channels: "频道",
    channelsSelected: "个频道已选",
    channelsYouFollowAreHiddenFrom: "你关注的频道对访客隐藏",
    chatAttachment: "聊天附件",
    chatRoomIsQuietSayHello: "聊天室很安静。向成员们打个招呼吧！",
    chatRoomModerationRules: "聊天室审核与规则",
    chatRooms: "聊天室",
    choosePhotoFromDevice: "从设备选择照片",
    chooseVideoToSend: "选择要发送的视频",
    circleBanRemoved: "圈子封禁已解除。",
    circleCategory: "圈子类别",
    circleInviteCode: "圈子邀请码",
    circleModerationSettingsSaved: "圈子审核设置已保存！",
    circleName: "圈子名称",
    circleNameIsRequired: "圈子名称为必填项。",
    circleNotFound: "未找到圈子。",
    circleOwnerCannotLeaveBeforeDeleting: "圈子所有者在删除或转让所有权之前无法退出。",
    circleRules: "圈子规则",
    circleRules1PerLine: "圈子规则（每行一条）",
    circlesCommunities: "圈子与社区",
    claimEpisodeTranslationOrVoiceDubbing: "领取剧集翻译或配音任务，上传你的音轨，经创作者批准后获得公会赏金。",
    claimedBy: "领取者",
    classicBroadcastAlmanac: "经典播出年鉴",
    clipsMoments: "剪辑与时刻",
    closeComposer: "关闭编辑器",
    closeForm: "关闭表单",
    closeImage: "关闭图片",
    closeOptions: "关闭选项",
    closePreview: "关闭预览",
    collapseReplies: "收起回复",
    collectionOfVideosYouHaveLiked: "你点赞过的视频合集。",
    commentCannotBeEmpty: "评论不能为空。",
    commentOptions: "评论选项",
    commentsDanmaku: "评论 / 弹幕",
    commentsAreTurnedOffByThe: "此视频的评论已被创作者关闭。",
    communityRequested: "社区请求",
    communityScoreDistribution: "社区评分分布",
    communitySettings: "社区设置",
    completed: "已完成",
    connectedLinks: "已连接链接",
    contextNoteOrTranslationStyle: "背景备注或翻译风格……",
    contributionNotFound: "未找到投稿。",
    contributionsAreDisabledByTheVideo: "投稿已被视频所有者禁用。",
    conversationArchived: "对话已归档。",
    conversationNotFound: "未找到对话。",
    conversations: "对话",
    copyInviteCode: "复制邀请码",
    create: "创建",
    createCategory: "创建类别",
    createCircle: "创建圈子",
    createGroup: "创建群组",
    createGroupChat: "创建群聊",
    createGroupChatMax50: "创建群聊（最多50人）",
    createNewChatRoom: "创建新聊天室",
    createNewCommunityCircle: "创建新社区圈子",
    createNewPlaylist: "创建新播放列表",
    createPoll: "创建投票",
    createPoll_2: "创建投票",
    createPost: "创建帖子",
    createTrackQuest: "创建音轨任务",
    createYourFirstCircleForAnime: "为动画、讨论话题或频道粉丝俱乐部创建你的第一个圈子吧！",
    creatorViewerOnKurotube: "库罗视频上的创作者与观众。",
    creatorLiveStreamsWillAppearHere: "创作者直播将自动出现在这里。",
    creatorQuickTemplates: "创作者快捷模板",
    curatedMultiSeasonEpisodesAutoTracked: "精选多季剧集、自动追踪进度与追番清单管理。",
    curatedVideoAndAnimationCreatorOn: "库罗视频上精选的视频与动画创作者。",
    daytime: "白天",
    decline: "拒绝",
    declineRequest: "拒绝请求",
    deleteCategory: "删除类别",
    deleteComment: "删除评论",
    deleteMessage: "删除消息",
    deletePost: "删除帖子",
    demoteToMember: "降级为成员",
    describeTheFocusOfThisCircle: "描述这个圈子的主题……",
    directMessages: "私信",
    discoverSeries: "发现剧集",
    discussion: "讨论",
    discussionPosted: "讨论已发布！",
    dislikeComment: "踩评论",
    dismissCard: "忽略卡片",
    doesNotMeetSyncOrAudio: "尚未达到同步或音频质量标准。",
    downloadPausedBecauseDownloadOverWi: "下载已暂停，因为在蜂窝网络上启用了“仅通过无线网络下载”。",
    downloadPausedBecauseDownloadOverWi_2: "下载已暂停，因为在蜂窝网络上“仅通过无线网络下载”模式已激活。",
    downloadPngMemoryCard: "下载PNG回忆卡",
    downloadVideoSaveOffline: "下载视频（离线保存）",
    dropped: "已弃番",
    dubbingAudioFormatMustBeMp3: "配音音频格式必须为.mp3、.wav、.ogg、.webm、.m4a或.mp4。",
    dynamicPost: "动态帖子",
    earlier: "更早",
    editCategory: "编辑类别",
    editCategory_2: "编辑类别",
    editChannel: "编辑频道",
    editMessage: "编辑消息",
    editPost: "编辑帖子",
    editPost_2: "编辑帖子",
    editTimeCapsule: "编辑时光胶囊",
    edited: "已编辑",
    editingMessage: "正在编辑消息……",
    emojiReaction: "表情反应",
    enterACircleInviteCode: "输入圈子邀请码。",
    episodeTitleAndReferenceVideoAre: "剧集标题和参考视频为必填项。",
    episodes: "集",
    episodesWatched: "集已看",
    eventNotFound: "未找到活动。",
    eventTitle: "活动标题",
    exampleMangaSpoilers: "示例：漫画剧透",
    exampleMechaAnimeFanClub: "示例：机甲动画粉丝俱乐部",
    exampleSpecialEpisodeWatchParty: "示例：特别集观影派对",
    exploreCircles: "探索圈子",
    exploreVideos: "探索视频",
    failedToCreateCircle: "创建圈子失败。",
    failedToCreateEvent: "创建活动失败。",
    failedToCreateGroup: "创建群组失败。",
    failedToCreateQuestRequest: "创建任务请求失败。",
    failedToCreateRoom: "创建房间失败。",
    failedToExportMemoryCard: "导出回忆卡失败。",
    failedToGenerateMemoryPng: "生成回忆PNG失败。",
    failedToImportPlaylistsJson: "导入播放列表JSON失败。",
    failedToInitialize2dCanvasContext: "初始化2D画布上下文失败。",
    failedToPostSeriesDiscussion: "发布剧集讨论失败。",
    failedToProcessAvatar: "处理头像失败：",
    failedToProcessBanner: "处理横幅失败：",
    failedToProcessQuestClaim: "处理任务领取失败。",
    failedToQuoteRepost: "引用转发失败。",
    failedToRenderMemoryCardPreview: "渲染回忆卡预览失败。",
    failedToRepost: "转发失败。",
    failedToSavePost: "保存帖子失败。",
    failedToSaveProfile: "保存个人资料失败",
    failedToSaveSettings: "保存设置失败。",
    failedToSendChatRoomMessage: "发送聊天室消息失败。",
    failedToSendComment: "发送评论失败。",
    failedToSendMessage: "发送消息失败。",
    failedToSendToThisUser: "发送给此用户失败。",
    failedToShareVideoToChat: "分享视频到聊天失败。",
    failedToUnfollow: "取消关注失败",
    failedToUpdateFollowStatus: "更新关注状态失败",
    failedToUpdateMembership: "更新成员身份失败。",
    failedToUpdateWatchlist: "更新追番清单失败。",
    fanForum: "粉丝论坛",
    fanForumOpenFollowersCanAlso: "粉丝论坛已开放——粉丝也可以创建帖子。",
    featuredAnimatedSeriesOnKurotube: "库罗视频上的精选动画剧集。",
    featuredPostPinnedToTop: "精选帖子已置顶",
    flashbackOfWatchedVideosMomentClips: "往年观看视频、时刻剪辑与徽章的回顾",
    followAtLeast1SeriesFirst: "请先关注至少1部剧集，以便将日程导出到日历（.ics）。",
    followCreatorsFirstToAddThem: "请先关注创作者，再将其添加到类别。",
    followThisChannel: "关注此频道",
    followYourFavoriteCreatorsBelowSo: "在下方关注你喜欢的创作者，这样他们会直接出现在你的订阅列表和类别中。",
    followedChannelsHaveNoVideoUploads: "已关注频道暂无视频上传。",
    followerDiscussionForum: "粉丝讨论论坛",
    followerPostsEnabled: "粉丝帖子已启用",
    followersFollowingListIsPrivatePer: "粉丝与关注列表根据隐私设置设为私密。",
    followingSeries: "正在追番！",
    fullSchedule: "完整日程",
    gallery: "画廊",
    generalTopic: "通用话题",
    generateNewCode: "生成新代码",
    group: "群组",
    groupChat: "群聊",
    groupChatNameIsRequired: "群聊名称为必填项。",
    groupChatName: "群聊名称……",
    groupChatsSupportUpTo50: "群聊最多支持50名成员。",
    haveAnInviteCodeEnterCode: "有邀请码？输入代码……",
    hideFollowingList: "隐藏关注列表",
    hideSceneStrip: "隐藏场景条",
    hideSpoilers: "隐藏剧透",
    highQualityAnimationMusicVideoAnd: "高质量动画、音乐视频与独立纪录片频道。",
    history: "历史记录",
    historyOptions: "历史记录选项",
    image: "图片",
    imagePreview: "图片预览",
    importJson: "导入JSON",
    inProgress: "进行中",
    incognitoModeIsActiveCurrentWatches: "隐身模式已激活：当前观看记录和私密保险箱项目永远不会添加到回忆中。",
    incomingMessageRequests: "收到的消息请求",
    independentCreativeChannelOnKurotubeShowcasing: "库罗视频上的独立创意频道，展示原创动画、日系流行音乐视频、幕后纪录片与独家视觉作品。",
    interactionVisibility: "互动与可见性",
    invalidChatRoomName: "无效的聊天室名称。",
    invalidReleaseTime: "无效的发布时间。",
    invalidSeasonForThisSeries: "此剧集的季度无效。",
    inviteCodeIsInvalidOrExpired: "邀请码无效或已过期。",
    inviteCodeUpdated: "邀请码已更新。",
    isNotSomeoneYouFollowAccept: "不是你关注的人。接受消息请求？",
    isTyping: "正在输入……",
    join: "加入",
    joinRequestSentToModerators: "加入请求已发送给管理员！",
    joinRequests: "加入请求",
    joinRoom: "加入房间",
    joinThisCircleFirstToSend: "请先加入此圈子再发送消息。",
    joinedOnOct142025: "于2025年10月14日加入",
    k: "千",
    kickMember: "踢出成员",
    kidsProfileName: "儿童个人资料名称……",
    kurotubeStickers: "库罗视频贴纸",
    kurotubeUser: "库罗视频用户",
    languageAndSubtitleSupportIsAvailable: "提供印尼语、英语（美国）、英语（英国）、日语、韩语、普通话、西班牙语、法语、德语、葡萄牙语、阿拉伯语、泰语、越南语和俄语的语言与字幕支持。",
    languageAndTrackLabelAreRequired: "语言和音轨标签为必填项。",
    languageCodeIsRequired: "语言代码为必填项。",
    latest: "最新",
    latestAnimation: "最新动画",
    levelTier: "等级段位",
    library: "资料库",
    liked: "已点赞",
    likedClip: "已点赞剪辑",
    likedVideos: "已点赞视频",
    likedVideos_2: "已点赞视频",
    linkCopied: "链接已复制！",
    linkVideo: "链接视频",
    links: "链接",
    loadingChannel: "正在加载频道……",
    loadingCircle: "正在加载圈子……",
    loadingCircles: "正在加载圈子……",
    loadingComments: "正在加载评论……",
    loadingMemoriesArchive: "正在加载回忆存档……",
    loadingQuestBoard: "正在加载任务板……",
    loadingSchedule: "正在加载日程……",
    loadingSeries: "正在加载剧集……",
    m: "百万",
    managePlaylistsInStudio: "在工作室中管理播放列表",
    markAsSpoiler: "标记为剧透",
    markCommentAsSpoiler: "将评论标记为剧透",
    markWatched: "标记为已看",
    maximum9ImagesPerPost: "每篇帖子最多9张图片。",
    maximumGifFileSizeIs15: "GIF文件最大为15 MB",
    member: "成员",
    memberBannedFromCircle: "成员已被从圈子封禁。",
    memberKicked: "成员已被踢出。",
    members: "成员",
    membersList: "成员列表",
    memoriesCategoryFilter: "回忆类别筛选",
    memoriesTimezone: "回忆时区",
    memoryCardIsReadyToShare: "回忆卡已准备好分享！",
    memoryCardSharingCancelled: "回忆卡分享已取消。",
    message: "消息",
    messageFilteredSmartFilterBlockedWords: "消息已过滤（智能筛选 / 屏蔽词）——点击以显示",
    messageRequestAccepted: "消息请求已接受！",
    messageRequestDeclined: "消息请求已拒绝。",
    messageUpdated: "消息已更新。",
    more: "更多",
    moreInfo: "更多信息",
    moreOptions: "更多选项",
    mostRelevant: "最相关",
    mostVideos: "视频最多",
    mostViewed: "观看最多",
    music: "音乐",
    muteChatNotifications: "静音聊天通知",
    muteRemoved: "静音已解除。",
    muteUser: "静音用户",
    myCircles: "我的圈子",
    myClip: "我的剪辑",
    mySubmissions: "我的投稿",
    new1On1Chat: "新一对一聊天",
    newCategory: "新类别",
    newCategory_2: "新类别",
    newCategoryCreated: "新类别已创建！",
    newPlaylist: "新播放列表",
    newPost: "新帖子",
    newRoom: "新房间",
    newestReleases: "最新发布",
    next: "下一步",
    nextDate: "下一个日期",
    nextDay: "下一天",
    nextMonth: "下个月",
    next_2: "下一个：",
    night: "夜晚",
    noCategoriesYetTapNewCategory: "暂无类别。点击“+ 新类别”创建一个。",
    noChannelCategoriesYet: "暂无频道类别。",
    noChannelsInThisCategoryYet: "此类别中暂无频道。",
    noCirclesFoundYet: "暂未找到圈子",
    noCommentsYetBeTheFirst: "暂无评论。来做第一个评论的人吧！",
    noCommentsYetBeTheFirst_2: "暂无评论。来做第一个吧！",
    noConversationsInThisTabYet: "此标签页中暂无对话。",
    noDiscussionsYet: "暂无讨论。",
    noEpisodesAddedToThisSeason: "本季暂未添加剧集。",
    noFollowedChannelsYet: "暂无已关注频道",
    noHistoryMatchesYourFilters: "没有符合你筛选条件的历史记录。",
    noLiveStreamsRightNow: "目前没有直播",
    noMatchingCategories: "没有匹配的类别。",
    noMatchingSeriesFound: "未找到匹配的剧集。",
    noMessagesYet: "暂无消息",
    noMessagesYetStartAConversation: "暂无消息。开始对话或分享你喜欢的视频吧！",
    noPostsInThisCategoryYet: "此类别中暂无帖子。",
    noPostsInThisCircleYet: "此圈子中暂无帖子。",
    noRequestsMatchingThisFilter: "没有符合此筛选条件的请求。",
    noScheduledEpisodesMatchThisFilter: "没有符合此筛选条件的已安排剧集。",
    noSpamHarmfulLinksOrUnmarked: "无垃圾信息、有害链接或未标记的剧透。",
    noVideos: "没有视频",
    noVideosInThisCollectionYet: "此合集中暂无视频。",
    noVideosToPlay: "没有可播放的视频",
    noWatchActivityYet: "暂无观看活动。",
    noWatchPartyEventsScheduledYet: "暂未安排观影派对活动。",
    noWatchlistItemsInThisStatus: "此状态下没有追番清单项目。",
    none: "无",
    notAuthorizedToDeleteThisMessage: "无权删除此消息。",
    notAuthorizedToEditThisPost: "无权编辑此帖子。",
    notificationPreferenceUpdated: "通知偏好已更新。",
    off0s: "关（0秒）",
    offAir: "停播",
    oldestReleases: "最早发布",
    onKurotube: "在库罗视频上",
    onAir: "正在播出",
    ongoing: "连载中",
    onlyCreatorsOrAdminsCanManage: "只有创作者或管理员可以管理剧集。",
    onlyTheCircleOwnerCanChange: "只有圈子所有者可以更改管理员角色。",
    onlyTheCircleOwnerOrModerators: "只有圈子所有者或管理员可以执行此操作。",
    onlyTheClaimerOrAnAdmin: "只有领取者或管理员可以释放此领取。",
    onlyTheVideoOwnerCanChange: "只有视频所有者可以更改投稿权限。",
    onlyTheVideoOwnerOrAn: "只有视频所有者或管理员可以批准/拒绝此投稿。",
    openHistory: "打开历史记录",
    openVideoDetails: "打开视频详情",
    originalPostNotFound: "未找到原帖。",
    pauseHistory: "暂停历史记录",
    pendingApproval: "待批准",
    personalized: "个性化",
    photo: "照片",
    photoGallery: "照片画廊",
    pin: "置顶",
    pinChat: "置顶聊天",
    pinPost: "置顶帖子",
    planToWatch: "计划观看",
    playAll: "全部播放",
    playInShorts: "在短视频中播放",
    playNow: "立即播放",
    playlistMenu: "播放列表菜单",
    playlistName: "播放列表名称……",
    playlistOptions: "播放列表选项",
    playlistTitle: "播放列表标题",
    playlistsExportedToJson: "播放列表已导出为JSON！",
    pleaseSignInFirstToSave: "请先登录再保存到追番清单。",
    pleaseSignInFirstToSubmit: "请先登录再提交投稿。",
    pleaseSignInFirst: "请先登录。",
    pleaseSignInToFollowThis: "请登录以关注此剧集。",
    pleaseSignInToMarkEpisodes: "请登录以标记剧集。",
    pleaseSignInToSubmitA: "请登录以提交评分。",
    pollNotFound: "未找到投票。",
    postContainsSpoilers: "帖子包含剧透",
    postContentCannotBeEmpty: "帖子内容不能为空。",
    postDeleted: "帖子已删除。",
    postLinkCopiedToClipboard: "帖子链接已复制到剪贴板",
    postLinkCopied: "帖子链接已复制！",
    postNewQuest: "发布新任务",
    postNotFound: "未找到帖子。",
    postOptions: "帖子选项",
    postPinnedToTopOfFeed: "帖子已置顶到动态顶部",
    postPinned: "帖子已置顶。",
    postScheduledForAutomaticPublishing: "帖子已安排自动发布。",
    postUpdated: "帖子已更新。",
    posting: "正在发布……",
    posts: "帖子",
    prev: "上一个",
    previousDate: "上一个日期",
    previousDay: "上一天",
    previousMonth: "上个月",
    privateApprovalCode: "私密（批准 / 邀请码）",
    privateFollowingList: "私密关注列表",
    privateVideos: "私密视频",
    profileAndChannelUpdated: "个人资料和频道已更新！",
    publicInstantJoin: "公开（即时加入）",
    publicOpenForum: "公开 • 开放论坛",
    publicVideos: "公开视频",
    publish: "发布",
    publishEvent: "发布活动",
    publishFailed: "发布失败",
    publishRequest: "发布请求",
    questBoard: "任务板",
    questClaimReleased: "任务领取已释放。",
    questClaimedSubmitYourTrack: "任务已领取！请提交你的音轨。",
    questRequestPublished: "任务请求已发布！",
    quoteRepostPublished: "引用转发已发布！",
    ratingScoreMustBeBetween1: "评分必须在1到10之间。",
    ratings: "评分",
    recentConversations: "最近对话",
    recentlyAdded: "最近添加",
    recentlyFollowed: "最近关注",
    recentlySubscribed: "最近订阅",
    referenceVideoNotFoundInDatabase: "数据库中未找到参考视频。",
    refreshMemories: "刷新回忆",
    rejectionNote: "拒绝备注：",
    relatedZone: "相关专区",
    releaseCalendar: "发布日历",
    releaseScheduleNotFound: "未找到发布日程。",
    release: "发布：",
    released: "已发布",
    remind: "提醒",
    remindMe: "提醒我",
    reminded: "已提醒",
    reminderEnabledYouWillBeNotified: "提醒已启用！发布时你会收到通知。",
    reminderRemoved: "提醒已移除。",
    reminderTurnedOff: "提醒已关闭。",
    removeAttachedVideo: "移除已附加视频",
    removeFromHistory: "从历史记录中移除",
    removeFromHistory_2: "从历史记录中移除",
    removeLink: "移除链接",
    removeNewImage: "移除新图片",
    removeOption: "移除选项",
    removedFromWatchHistory: "已从观看历史中移除",
    removedFromWatchLater: "已从稍后观看中移除",
    reply: "回复",
    replyAdded: "回复已添加",
    replyToMessage: "回复消息",
    replyingTo: "正在回复",
    reportCircle: "举报圈子",
    reportMessage: "举报消息",
    reportPost: "举报帖子",
    repost: "转发",
    repostPreview: "转发预览",
    repostedToFeed: "已转发到动态！",
    requestDeclined: "请求已拒绝。",
    requestNotFound: "未找到请求。",
    requestToJoin: "请求加入",
    resetDraft: "重置草稿",
    resetDraft_2: "重置草稿",
    resumeHistory: "恢复历史记录",
    rsvpCancelled: "RSVP已取消。",
    rules1PerLine: "规则（每行一条）",
    saveChanges: "保存更改",
    saveChannelToCategory: "将频道保存到类别",
    saveChannelTo: "将频道保存到……",
    saveToWatchLater: "保存到稍后观看",
    savedOffline: "已离线保存",
    savedPlaylistsArePrivate: "已保存的播放列表为私密",
    savedTitles: "已保存作品",
    savedToWatchLater: "已保存到稍后观看",
    scheduleAsTimeCapsuleConfidentialUntil: "安排为时光胶囊（解锁前保密）",
    schedulePost: "安排帖子",
    scheduleRelease: "安排发布",
    scheduleWatchParty: "安排观影派对",
    searchCategories: "搜索类别",
    searchCategories_2: "搜索类别……",
    searchCategory: "搜索类别",
    searchCircleNameOrTopic: "搜索圈子名称或#话题……",
    searchConversations: "搜索对话",
    searchConversations_2: "搜索对话……",
    searchInChat: "在聊天中搜索",
    searchKurotubeVideosToAttach: "搜索要附加的库罗视频视频……",
    searchMessagesOrVideoTitles: "搜索消息或视频标题……",
    searchNameOrUsername: "搜索姓名或@用户名……",
    searchPosts: "搜索帖子",
    searchPostsOrTopics: "搜索帖子或话题……",
    searchSeriesOrTag: "搜索剧集或#标签……",
    searchUsersToDm: "搜索要私信的用户……",
    searchVideoOrLanguage: "搜索视频或语言……",
    searchVideoTitle: "搜索视频标题……",
    searchVideoTitlesOrCreatorsIn: "在历史记录中搜索视频标题或创作者……",
    seasonNotFound: "未找到季度。",
    seasonTitleIsRequired: "季度标题为必填项。",
    seasonsArchiveWatchlist: "季度存档与追番清单",
    selectAVideoForWatchParty: "为观影派对选择一个视频。",
    selectAtLeast1OtherMember: "至少选择1名其他成员以创建群聊。",
    selectOrStartAChat: "选择或开始聊天",
    selectVideo: "选择视频",
    sendMessage: "发送消息",
    sendRealTime1On1: "发送实时一对一消息，或创建最多50名成员的群组，并分享库罗视频视频。",
    sendRoomMessage: "发送房间消息",
    seriesCatalog: "剧集目录",
    seriesNotFound: "未找到剧集。",
    seriesSpotlight: "剧集聚焦",
    seriesTitleIsRequired: "剧集标题为必填项。",
    seriesLevelDiscussionIsSeparateFrom: "剧集级讨论与单集评论和弹幕是分开的。",
    shareAClipAnimeTheoryOr: "分享剪辑、动画理论或你的下一次更新……",
    shareAPreviewTheoryOrNext: "分享预告、理论或下一次更新……",
    shareAnnouncementsProductionClipsOrQuestions: "分享公告、制作剪辑或问题……",
    shareLink: "分享链接",
    shareMemoryCard: "分享回忆卡",
    sharePost: "分享帖子",
    shareTheoriesOrSeriesLevelReview: "分享理论或剧集级评论……",
    shareToDynamicPostsFeed: "分享到动态帖子动态",
    shareVideoLink: "分享视频链接",
    shareVideoToChatPost: "分享视频到聊天 / 帖子",
    showAllCategories: "显示全部类别",
    showOrHideSceneStrip: "显示或隐藏场景条",
    shows: "节目",
    signInToClaimRequests: "登录以领取请求。",
    signInToCreateAPlaylist: "登录以创建播放列表。",
    signInToCreateASubtitle: "登录以创建字幕/配音请求。",
    signInToDiscussThisSeries: "登录以讨论此剧集。",
    signInToEnableReleaseReminders: "登录以启用发布提醒。",
    signInToExportFollowedSeries: "登录以导出已关注剧集日历。",
    signInToFollowThisSeries: "登录以关注此剧集。",
    signInToLikePosts: "登录以点赞帖子。",
    signInToManageYourWatchlist: "登录以管理你的追番清单",
    signInToMarkEpisodeProgress: "登录以标记剧集进度。",
    signInToRateThisSeries: "登录以评价此剧集。",
    signInToReviewContributions: "登录以审核投稿。",
    signInToSave: "登录以保存",
    signInToSaveToWatch: "登录以保存到稍后观看",
    signInToSaveToYour: "登录以保存到你的追番清单。",
    signInToSendVideosTo: "登录以向私信或群聊发送视频。",
    signInToSharePosts: "登录以分享帖子。",
    signInToUpvoteRequests: "登录以点赞请求。",
    signInToUpvote: "登录以点赞。",
    signInToViewFollowedChannels: "登录以查看已关注频道",
    signInToVoteInPolls: "登录以在投票中投票。",
    signInToYourKurotubeAccount: "登录你的库罗视频账号以发送私信并加入实时群聊。",
    simulcastReleaseCalendar: "同步播出发布日历",
    slowModeSeconds: "慢速模式（秒）",
    sortBy: "排序方式",
    start1On1Chat: "开始一对一聊天",
    startWatchingAnyVideoOrShort: "开始观看任意视频或短视频——你的活动会出现在这里。",
    startsAt: "开始于",
    subProfileWithKidFriendlyContent: "带儿童友好内容过滤的子资料",
    submitTrack: "提交音轨",
    subscriptionOptions: "订阅选项",
    subscriptionsExportedToOpml: "订阅已导出为订阅清单",
    subscriptionsFeed: "订阅动态",
    subtitleDubbingQuestBoard: "字幕与配音任务板",
    subtitleFileHasNoValidDialogue: "字幕文件没有有效的对话提示。",
    subtitleFormatMustBeVttSrt: "字幕格式必须为.vtt、.srt或.ass/.ssa。",
    tapAnyHighlightedDateToInspect: "点击任意高亮日期以查看发布",
    tapCardForProfileFullCatalog: "点击卡片查看个人资料与完整目录",
    targetEpisode: "目标剧集",
    targetUserNotFound: "未找到目标用户。",
    targetVideo: "目标视频",
    targetVideoNotFound: "未找到目标视频。",
    tellViewersAboutYourChannelAnd: "向观众介绍你的频道和上传日程……",
    the15MinutePostEditWindow: "15分钟帖子编辑窗口已过期。",
    theAccountOwnerHasHiddenSaved: "账号所有者已根据隐私偏好隐藏已保存的播放列表。",
    theChannelOwnerHasTemporarilyDisabled: "频道所有者已暂时禁用粉丝帖子。",
    theCreatorDisabledCommunityContributionsFor: "创作者已禁用此视频的社区投稿。",
    thisRequestHasAlreadyBeenFulfilled: "此请求已完成。",
    thisUserDoesNotAcceptIncoming: "此用户不接受收到的消息。",
    timeCapsule: "时光胶囊",
    timeCapsuleMode: "时光胶囊模式",
    timeCapsuleUnlockTime: "时光胶囊解锁时间",
    timeCapsuleCommentContentIsLocked: "时光胶囊评论内容在解锁时间之前处于锁定状态。",
    today: "今天",
    toggleWatchlist: "切换追番清单",
    tomorrow1200: "明天12:00",
    tonight1900: "今晚19:00",
    topComments: "热门评论",
    topRated: "评分最高",
    topic: "话题",
    topicTag: "话题标签",
    totalEpisodes: "总集数",
    trackType: "音轨类型",
    translateComment: "翻译评论",
    tryChangingYourSearchKeywordsOr: "尝试更改搜索关键词或选择“全部”筛选器。",
    unableToOpenConversation: "无法打开对话。",
    unableToOpenDmConversation: "无法打开私信对话。",
    unclaim: "取消领取",
    unfollow: "取消关注",
    unfollowedSeries: "已取消关注剧集。",
    unsupportedFormatChoosePngJpgJpeg: "不支持的格式。请选择.png、.jpg、.jpeg、.heic或.gif",
    upTo9Images: "最多9张图片",
    uploadImage: "上传图片",
    user: "用户",
    videoFeed: "视频动态",
    videoLinkCopied: "视频链接已复制！",
    videoOptions: "视频选项",
    videoRemovedFromWatchHistory: "视频已从观看历史中移除。",
    videoSentToNewChat: "视频已发送到新聊天！",
    videoSharedToConversation: "视频已分享到对话！",
    videoSharedToDynamicPostsFeed: "视频已分享到动态帖子动态！",
    videosYouSavedToWatchLater: "你保存到稍后观看的视频。",
    videosYouWatchWillAutomaticallyAppear: "你观看的视频会自动出现在这里。",
    viewChannel: "查看频道 →",
    viewFullWeeklySchedule: "查看完整周日程",
    viewKurowrapped: "查看库罗年度回顾",
    viewPlaylist: "查看播放列表",
    viewPlaylistDetails: "查看播放列表详情",
    viewSeries: "查看剧集",
    viewVideo: "查看视频",
    viewVideoFeed: "查看视频动态",
    viewer: "观众",
    viewingFollowersList: "正在查看粉丝列表",
    visual: "视觉：",
    vote: "投票",
    votes: "票",
    votes_2: "投票",
    watchHistory: "观看历史",
    watchHistoryIsEmpty: "观看历史为空",
    watchHistoryRecordingPaused: "观看历史记录已暂停。",
    watchHistoryRecordingResumed: "观看历史记录已恢复。",
    watchParty: "观影派对",
    watchPartyEventTitleIsRequired: "观影派对活动标题为必填项。",
    watchPartyScheduleCreated: "观影派对日程已创建！",
    watchSeries: "观看剧集",
    watching: "正在观看",
    watchlist: "追番清单",
    watchlistCompletion: "追番清单完成度",
    watchlistStatus: "追番清单状态",
    watchlistStatus_2: "追番清单状态",
    watchlistUpdated: "追番清单已更新",
    whenYouWatchAnimeCreateHighlight: "当你今天观看动画、创建精彩剪辑或解锁徽章时，那些时刻会在明年的今天再次出现。",
    wordFilterCommaSeparated: "词过滤（逗号分隔）",
    words: "字",
    writeAConfidentialMessageForThe: "为未来写一条保密消息……",
    writeAMessageOrAttachMedia: "请先写消息或附加媒体。",
    writeAMessageAttachAnImage: "写消息、附加图片或选择要发送的视频。",
    writeAMessage: "写消息……",
    writeAReply: "写回复……",
    writeYourPostContentFirst: "请先写帖子内容",
    yesterday: "昨天",
    you: "你",
    youAreBannedFromThisCircle: "你已被此圈子封禁。",
    youAreNotAMemberOf: "你不是此对话的成员。",
    youCannotBlockOrMuteYour: "你无法屏蔽或静音自己的账号。",
    youCannotEditThisMessage: "你无法编辑此消息。",
    youCannotMessageYourOwnAccount: "你无法给自己的账号发消息。",
    youDoNotHavePermissionTo: "你无权编辑其他创作者拥有的剧集。",
    youHaveNotSubmittedAnyContributions: "你尚未提交任何投稿。",
    youLeftTheCircle: "你已退出圈子。",
    yourAccountIsCurrentlyRestricted: "你的账号目前受限。",
    yourAccountIsSuspendedAndCannot: "你的账号已被暂停，无法进行社交互动。",
    yourCategory: "你的类别",
    yourCustomPlaylistsAndWatchLater: "你的自定义播放列表和稍后观看合集。",
    yourRating110: "你的评分（1–10）",
  },
  studio: {
    sfxDetected: " • [音效] 已检测",
    speakerLabelsDetected: " • 已检测说话人标签",
    areAutoDetected: " 已自动检测）。",
    atOnce: " 同时。",
    selectChannelVideo: "-- 选择频道视频 --",
    optional: "（可选）",
    addEpisodeToSeason: "+ 添加剧集到季度",
    addOption: "+ 添加选项",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU：直接从摄像头进行低延迟直播，每个创作者使用独立房间令牌。",
    msg_100Standard: "100（标准）",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live 或 Livepeer Studio：从 OBS/移动应用接收实时消息传输协议流，并将 HLS（.m3u8）链接分发到库罗视频播放器。",
    msg_250Strict: "250（严格）",
    msg_3MeanwhileUseThePremiereFeature: "3. 同时，请使用上方的首映功能，通过等候室和实时聊天举办同步观影派对。",
    msg_30QuickTest: "30（快速测试）",
    aRevokedApiKeyCannotBe: "已吊销的应用程序接口密钥无法轮换。请创建新密钥。",
    aRevokedWebhookCannotBeRe: "已吊销的网络挂钩无法重新启用。",
    aBExperimentStarted: "A/B 实验已开始！",
    aBExperiments: "A/B 实验",
    aBExperimentsTitleThumbnail: "A/B 实验（标题与缩略图）",
    aVDurationDelta: "音视频时长差",
    accountSuspensionBan: "账号停用（封禁）",
    activeEventsOnVideo: "视频上的活动事件",
    activeThumbnailPreview: "当前缩略图预览",
    addCard: "添加卡片",
    addChapter: "添加章节",
    addCharacterVoiceActorMusicLocation: "在时间轴上添加角色、配音演员、音乐、地点与 trivia 详情",
    addDescription: "添加描述",
    addDetails: "添加详情",
    addEndScreen: "添加结束画面",
    addEventToTimeline: "添加到时间轴",
    addFromGallery: "从图库添加",
    addOption_2: "添加选项",
    addRecordingLocationAndChooseA: "添加录制地点并选择一个库罗视频类别分区",
    addShortsAudio: "添加短视频音频",
    addToPlaylist: "添加到播放列表",
    addVideoInfoTrivia: "添加视频信息与 trivia",
    addVideoInteractions: "添加视频互动",
    addWebhookSubscription: "添加网络挂钩订阅",
    additionalEvidenceNoteOptional: "补充证据备注（可选）",
    adminOnly: "仅管理员。",
    ageRestriction18Only: "年龄限制（仅限 18+）",
    aiContentDisclosed: "已披露人工智能内容",
    allAlbums: "全部专辑",
    allChannelVideos: "全部频道视频",
    allInteractionsDisabled: "已禁用全部互动",
    allTime: "全部时间",
    allVisibility: "全部可见性",
    allowCamera: "允许摄像头",
    allowCameraAndMicrophoneAccessTo: "允许摄像头和麦克风访问以开始录制短视频。",
    allowCameraAndMicrophoneSoLive: "允许摄像头和麦克风，以便直播预览保持活动状态。",
    allowEmbeddingEmbedOembed: "允许嵌入（嵌入与 oEmbed）",
    allowOtherCreatorsToUseAudio: "允许其他创作者将音频或片段用于短视频混剪。",
    allowPartnerCreatorsToCollaborateAnd: "允许合作创作者协作并关联此视频。",
    allowReactionBarAndFloatingReactions: "允许沿视频时间轴显示反应栏和浮动反应。",
    allowReactionDuets: "允许反应合拍",
    allowTheDislikeFeedbackButtonTo: "允许在播放器下方显示不喜欢反馈按钮。",
    allowThisVideoToBeEmbedded: "允许通过无边框嵌入、oEmbed 和信息聚合将此视频嵌入外部网站。",
    allowViewersToCapturePngWebp: "允许观众截取 PNG/WebP 画面或录制此视频的短循环。",
    allowViewersToClip560s: "允许观众截取 5-60 秒片段并分享到片段页面。",
    allowViewersToRecordSideBy: "允许观众录制并排或画中画反应视频，并保留原始来源署名。",
    allowViewersToSubmitCommunitySubtitles: "允许观众为此视频提交社区字幕或配音音轨。",
    allowViewersToWriteAndDiscuss: "允许观众在评论区撰写与讨论。",
    alreadyLiveAiredNow: "已直播 / 正在播出",
    alteredOrSyntheticAiContent: "经过修改或合成的人工智能内容",
    alternativeVideoResolution: "备用视频分辨率",
    alternativeVideoTrackLabel: "备用视频轨道标签",
    anAiUsageDisclosureLabelWill: "视频详情中将附上人工智能使用披露标签。",
    anIssueOccurredWhileLoadingThe: "加载库罗视频工作室面板时出现问题。",
    analyticsTimeRange: "分析时间范围",
    analyzingVideo: "正在分析视频...",
    anyoneCanDiscover: "任何人都可以发现",
    apiWebhookUsageMetricsLiveData: "应用程序接口与网络挂钩使用指标（实时数据）",
    apiKeyCreatedSaveItNow: "应用程序接口密钥已创建。请立即保存，因为它只显示一次。",
    apiKeyName: "应用程序接口密钥名称",
    apiKeyNameCannotBeEmpty: "应用程序接口密钥名称不能为空。",
    apiKeyNotFoundOrDoes: "应用程序接口密钥未找到或不属于你。",
    apiKeyPermanentlyRevoked: "应用程序接口密钥已永久吊销。",
    apiKeyRotatedThePreviousKey: "应用程序接口密钥已轮换。旧密钥已立即停用。",
    appealApproved: "申诉已通过",
    appealReason: "申诉原因",
    appealReasonIsRequired: "申诉原因必填。",
    appealRecordNotFound: "申诉记录未找到。",
    appealSentToAdminModerationTeam: "申诉已发送给管理员审核团队",
    appears: "出现",
    applyVisibility: "应用可见性",
    applyWinner: "应用获胜者",
    approvePublishCard: "批准并发布卡片",
    approveShow: "批准并显示",
    asset: "素材：",
    attachYourChannelVideoOptional: "附加你的频道视频（可选）",
    attributes: "属性",
    audience: "受众",
    audienceRetentionCurvePerSecond: "受众留存曲线（每秒）",
    audioDescriptionAd: "音频描述",
    audioDescriptionAdTracksMustBe: "音频描述轨道必须是音频类型。",
    audioDubbingInstrumentalTrack: "音频配音 / 伴奏轨道",
    audioDubbingLanguage: "音频配音语言",
    audioDubbingTracks: "音频配音轨道",
    audioSyncOffsetMilliseconds: "音频同步偏移毫秒",
    audioTrackLabel: "音频轨道标签",
    audioTrackLabelEGEnglish: "音频轨道标签（例如：英文配音 / 音频描述）",
    audio: "音频：",
    auditHistory: "审计历史",
    authenticationScopes: "身份验证与权限范围",
    authenticationIsRequiredToManageThe: "管理创作者应用程序接口需要身份验证。",
    autoSelectTimerSeconds: "自动选择计时器（秒）",
    avgLatency: "平均延迟",
    avgViews: "平均观看次数",
    avgWatch: "平均观看：",
    back1Second: "后退 1 秒",
    backFromDescription: "从描述返回",
    backToStudioCameraGallery: "返回工作室摄像头与图库",
    backdrop: "背景",
    bearerApiKeyForEndpointTest: "用于端点测试的 Bearer 应用程序接口密钥",
    bestPublishingHours: "最佳发布时间",
    blockDanmakuSender: "屏蔽弹幕发送者",
    blockUser: "屏蔽用户",
    brandSponsorPartnerNameOptional: "品牌 / 赞助商合作伙伴名称（可选）",
    broadcastPremiereDetails: "直播与首映详情",
    broadcastTitle: "直播标题",
    broadcastTitleCannotBeEmpty: "直播标题不能为空。",
    broadcastVisibility: "直播可见性",
    browserWebviewWebrtcSupport: "浏览器/网页视图 WebRTC 支持：",
    bulkChangeVisibility: "批量更改可见性",
    bulkChangeZone: "批量更改分区",
    by: "作者",
    calloutText: "标注文本",
    calls: "调用",
    cameraHidden: "摄像头已隐藏",
    cameraIsNotReadyEnableCamera: "摄像头未就绪。请启用摄像头权限以录制。",
    camera: "摄像头：",
    cancelCheck: "取消检查",
    cancelEdit: "取消编辑",
    cancelTimer: "取消计时器",
    cannotRotateTheSecretOnA: "无法轮换已吊销网络挂钩的密钥。",
    cardTargetVideo: "卡片目标视频",
    cardsEndScreens: "卡片与结束画面",
    changeSchedule: "更改日程",
    channelAnalytics: "频道分析",
    chapter: "章节",
    chapterEditorTimeline: "章节编辑器（时间轴）",
    chapterMarker: "章节标记",
    chapterName: "章节名称",
    chapterTitle: "章节标题",
    checkCancelledYouCanRetryAnytime: "检查已取消。你可以随时重试，不会丢失草稿更改。",
    checkVideoQualityBeforePublishing: "发布前检查视频质量",
    checksMetadataThumbnailSubtitleOverlapSpeed: "在发布前在设备上检查元数据、缩略图、字幕重叠/速度、黑暗视频帧和音频电平。只有关键问题会阻止发布；私密草稿始终可以保存。",
    choiceOptions24Options: "选择题选项（2–4 个选项）",
    chooseARecordingLimitFrom15: "选择 15 到 180 秒的录制限制",
    chooseAVideoFrameOrUpload: "选择视频画面或上传自定义图片",
    chooseFileFromDevice: "从设备选择文件...",
    chooseMp3AudioFromDevice: "从设备选择 MP3 / 音频",
    chunkedUploadQueue: "分块上传队列",
    cleanChannelStatus: "频道状态良好",
    clearLanguageSearch: "清除语言搜索",
    clearLocation: "清除地点",
    clicks: "点击：",
    clipLinkCopied: "片段链接已复制！",
    clipPublished: "片段已发布！",
    clipTitle: "片段标题",
    closeAudioPicker: "关闭音频选择器",
    closeBroadcastDetails: "关闭直播详情",
    closeDurationModal: "关闭时长弹窗",
    closeKurotubeStudio: "关闭库罗视频工作室",
    closeLiveBroadcast: "关闭直播",
    closeLiveModal: "关闭直播弹窗",
    closePost: "关闭帖子",
    closeShortsCamera: "关闭短视频摄像头",
    collaboration: "协作",
    collaborationCommentsClipsReactionDuetRemix: "协作、评论、片段、反应合拍、混剪与弹幕",
    commaSeparatedTagsAnimeAction: "以逗号分隔的标签（动漫、动作...）",
    commentModerationUpdated: "评论审核已更新",
    comments: "条评论",
    comments_2: "评论",
    community: "社区",
    communityViewerPermissions: "社区与观众权限",
    communityContributionReviewQueue: "社区贡献审核队列",
    communityContributionsSubDub: "社区贡献（字幕与配音）",
    communityGuidelinesViolation: "违反社区准则",
    communityPostPublished: "社区帖子已发布",
    communityPostPublished_2: "社区帖子已发布！",
    confirmReject: "确认拒绝",
    connectingDeviceCamera: "正在连接设备摄像头...",
    connectingLiveCamera: "正在连接直播摄像头...",
    contentIsIntendedForGeneralAudiences: "内容面向普通观众、青少年或成人。",
    contributionRejectedWithReasonSentTo: "贡献已拒绝，原因已发送给提交者。",
    contributor: "贡献者：",
    controlWhoCanSeeThisVideo: "控制谁可以看到此视频",
    copiedToClipboard: "已复制到剪贴板",
    copy: "复制",
    copyClipLink: "复制片段链接",
    copyCurl: "复制 cURL",
    copyTheLinkAboveManually: "请手动复制上方链接。",
    correct: "正确",
    couldNotDecodeInThisBrowser: "此浏览器无法解码",
    coverImageUrl: "封面图片链接",
    createATitleTypeToMention: "创建标题（输入 @ 提及频道）",
    createAVertical916Upload: "创建竖屏 9:16 上传",
    createClip: "创建片段",
    createClip560s: "创建片段（5–60 秒）",
    createCommunityPost: "创建社区帖子",
    createNewApiKey: "创建新应用程序接口密钥",
    createNewPlaylist: "创建新播放列表",
    createNewSeries: "创建新系列",
    createPost: "创建帖子",
    creating: "正在创建...",
    creatorApiRestEndpointTester: "创作者应用程序接口 REST 端点测试器",
    creatorApiWebhooksIntegrationAnalytics: "创作者应用程序接口、网络挂钩与集成分析",
    creatorChannelNotFoundForThis: "未找到此账号的创作者频道。",
    creatorOriginalWork: "创作者原创作品",
    creatorStudioMenu: "创作者工作室菜单",
    critical: "关键",
    criticalIssuesFoundDuringPreFlight: "起飞前质量保证检查发现关键问题。",
    customThumbnailPngJpgWebp: "自定义缩略图（PNG / JPG / WebP）",
    d: "天",
    danmakuModerationUpdated: "弹幕审核已更新",
    decisionPointBranch: "决策点（分支）",
    decisionTypeToAppeal: "要申诉的决定类型",
    declarePaidSponsorshipsOrBrandPartnerships: "声明付费赞助或品牌合作",
    defaultPublicationZone: "默认发布分区",
    deleteCard: "删除卡片",
    deleteChapter: "删除章节",
    deleteCommunityPost: "删除社区帖子",
    deleteEndScreen: "删除结束画面",
    deletePlaylist: "删除播放列表",
    deletePost: "删除帖子",
    deleteSelected: "删除所选",
    deleteSeries: "删除系列",
    deleteVideo: "删除视频",
    delta: "差值",
    devicePhoto: "设备照片",
    directViewersToOtherEpisodesOr: "引导观众观看你频道上的其他剧集或视频",
    disableC: "禁用 C",
    displayFloatingLiveCommentsDirectlyOver: "在视频播放器上方直接显示浮动实时评论。",
    doNotAttachAVideo: "不附加视频",
    doesNotMeetTrackQualityStandards: "不符合轨道质量标准。",
    donTShowThisVideoTo: "不向 18 岁以下观众展示此视频。",
    draft: "草稿",
    draftHidden: "草稿（已隐藏）",
    draftSaved: "草稿已保存",
    dragClipEnd: "拖动片段结尾",
    dragClipStart: "拖动片段开头",
    dragTheScrubberToPreviewLyrics: "拖动进度条预览歌词时间...",
    dubbedAlternativeVersion: "配音 / 替代版本",
    eGOriginalWorkLicensePermission: "例如：原创作品授权许可或片段背景",
    edit: "编辑",
    editApprove: "编辑并批准",
    editApproveXRaySuggestion: "编辑并批准 X光建议",
    editTracks: "编辑与轨道",
    editStreamDetails: "编辑直播详情",
    editThumbnail: "编辑缩略图",
    editVideoThumbnail: "编辑视频缩略图",
    editXRayCard: "编辑 X光卡片",
    effects: "特效",
    enableADisclosureLabelIfVisuals: "如果视觉、声音或逼真场景是使用人工智能生成的，请启用披露标签。",
    enableCameraMicrophone: "启用摄像头与麦克风",
    enableIfTheVideoCoversPlot: "如果视频涉及剧情结局，请启用；开启剧透防护的观众在看到预览/评论前会收到警告。",
    end: "结束",
    endScreenTargetVideo: "结束画面目标视频",
    endScreens: "结束画面",
    endpointsCopyExamples: "端点与复制示例",
    enterAtLeast2PollOptions: "请输入至少 2 个投票选项。",
    enterBroadcastOrPremiereTitle: "输入直播或首映标题...",
    episodeAddedToSeason: "剧集已添加到季度！",
    episodeTitle: "剧集标题",
    errorsRateLimit: "错误 / 速率限制",
    eventType: "事件类型",
    events: "事件：",
    exampleEpicClimaxBattleMoment: "示例：史诗高潮战斗时刻！",
    exampleNewEpisodeQACasual: "示例：新剧集问答、休闲聊天...",
    exampleStudioAnimediaId: "示例：Studio Animedia ID",
    experiments: "个实验",
    explainWhyThisModerationDecisionShould: "解释为什么应重新考虑此审核决定...",
    failedToAddEpisode: "添加剧集失败。",
    failedToAddSeason: "添加季度失败。",
    failedToApplyBulkAction: "应用批量操作失败。",
    failedToApplyWinner: "应用获胜者失败。",
    failedToApproveContribution: "批准贡献失败。",
    failedToCopyText: "复制文本失败。",
    failedToCreateApiKey: "创建应用程序接口密钥失败。",
    failedToCreateClip: "创建片段失败。",
    failedToCreatePlaylist: "创建播放列表失败。",
    failedToCreateSeries: "创建系列失败。",
    failedToCreateWebhook: "创建网络挂钩失败。",
    failedToDeletePlaylist: "删除播放列表失败。",
    failedToDeletePost: "删除帖子失败。",
    failedToDeleteSeries: "删除系列失败。",
    failedToDeleteTrack: "删除轨道失败。",
    failedToDeleteXRayCard: "删除 X光卡片失败。",
    failedToGenerateAiSubtitles: "生成人工智能字幕失败。",
    failedToImportShortVideo: "导入短视频失败。",
    failedToLoadStudioApiData: "加载工作室应用程序接口数据失败。",
    failedToLoadStudioManagementData: "加载工作室管理数据失败。",
    failedToModerateComment: "审核评论失败。",
    failedToModerateDanmaku: "审核弹幕失败。",
    failedToPrepareVideoDraft: "准备视频草稿失败。",
    failedToProcessGalleryVideo: "处理图库视频失败。",
    failedToProcessSuggestion: "处理建议失败。",
    failedToProcessXRaySuggestion: "处理 X光建议失败。",
    failedToPublishPost: "发布帖子失败。",
    failedToReachWebhookEndpointCheck: "无法访问网络挂钩端点（请检查跨源资源共享 / 服务器连接）。",
    failedToReadVideoFileMetadata: "读取视频文件元数据失败。",
    failedToRejectContribution: "拒绝贡献失败。",
    failedToReorderCards: "重新排序卡片失败。",
    failedToRevokeApiKey: "吊销应用程序接口密钥失败。",
    failedToRevokeWebhook: "吊销网络挂钩失败。",
    failedToRollbackToBaseline: "回滚到基线失败。",
    failedToRotateApiKey: "轮换应用程序接口密钥失败。",
    failedToRotateWebhookSecret: "轮换网络挂钩密钥失败。",
    failedToRunPreFlightQa: "运行起飞前质量保证媒体分析失败。",
    failedToSaveABExperiment: "保存 A/B 实验失败。",
    failedToSaveInteractiveEvent: "保存互动事件失败。",
    failedToSaveLyrics: "保存歌词失败。",
    failedToSaveReleaseSchedule: "保存发布日程失败。",
    failedToSaveShortRecording: "保存短视频录制失败。",
    failedToSaveVideoChanges: "保存视频更改失败。",
    failedToSaveXRayCard: "保存 X光卡片失败。",
    failedToSaveXRayEdit: "保存 X光编辑失败。",
    failedToSubmitAppeal: "提交申诉失败。",
    failedToTriggerWebhookEvent: "触发网络挂钩事件失败。",
    failedToUpdateExperimentStatus: "更新实验状态失败。",
    failedToUpdateStatus: "更新状态失败。",
    failedToUpdateWebhookStatus: "更新网络挂钩状态失败。",
    failedToUploadTrack: "上传轨道失败。",
    failedToUploadVideoFile: "上传视频文件失败。",
    filterAnalyticsVideo: "筛选分析视频",
    filterAttachedTracksList: "筛选已附加轨道列表",
    filterLanguages: "筛选语言...",
    filterThumbnailTranslationsList: "筛选缩略图翻译列表",
    filterTracks: "筛选轨道...",
    filterVideoType: "筛选视频类型",
    filterVisibility: "筛选可见性",
    filters: "筛选器",
    fixSuggestion: "修复建议：",
    flip: "翻转",
    forward1Second: "前进 1 秒",
    frameLoopCapture: "画面与循环截取",
    frameSamplingUnsupportedCorsBlocked: "不支持画面采样 / 跨源资源共享已阻止",
    generatingThumbnailSprite: "正在生成缩略图与精灵图...",
    goLive: "开始直播",
    h: "小时",
    heart: "点赞",
    hidden: "已隐藏",
    hideDraft: "隐藏草稿",
    homeCardPreview: "首页卡片预览",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "我已查看下方的非关键警告，仍希望允许发布此视频。",
    importLrcVttFileToPreview: "导入 .LRC / .VTT 文件以预览",
    impressions: "展示次数：",
    inClientWebviewSpaModeHttp: "在客户端网页视图/SPA 模式下，向外部端点的 HTTP POST 投递使用直接 fetch，并受目标端点跨源资源共享策略约束。在 Cloud Functions 部署中，投递在服务器之间运行，不受跨源资源共享限制。",
    inVideoCards: "视频内卡片",
    indonesianDubbing: "印尼语配音",
    integrationNameEGObsAutomation: "集成名称（例如：OBS 自动化）",
    interactiveEventSaved: "互动事件已保存！",
    interactiveTimelineEditor: "互动时间轴编辑器",
    interactiveVideoBranchingQuizPoll: "互动视频（分支、测验、投票）",
    interactiveVideoAnalytics: "互动视频分析",
    intro: "片头",
    invalidFile: "文件无效。",
    invalidShortVideoFormat: "短视频格式无效。",
    isThisVideoMadeForKids: "此视频是为儿童制作的吗？（必填）",
    issueApiKey: "签发应用程序接口密钥",
    jumpSec: "跳转（秒）",
    kuroAnalytics: "库罗分析",
    kurotubeCreator: "库罗视频创作者",
    kurotubeCreatorChannel: "库罗视频创作者频道。",
    kurotubeGuest: "库罗视频访客",
    kurotubeStudioEncounteredAnError: "库罗视频工作室遇到错误",
    kurotubeStudioManagementTools: "库罗视频工作室管理工具",
    kurotubeStudioModes: "库罗视频工作室模式",
    kurotubeStudioOnlyDisplaysRealMetrics: "库罗视频工作室仅显示来自你的观看次数、观看时长、评论和订阅的真实指标。上传并观看你的视频以开始记录遥测数据。",
    kurotubeZoneCategory: "库罗视频分区 / 类别",
    last30Days: "最近 30 天",
    last7Days: "最近 7 天",
    last90Days: "最近 90 天",
    lastUsed: "上次使用：",
    licenseDistributionRights: "授权与发行权",
    lighting: "灯光",
    likes: "个赞",
    limit: "限制",
    liveAudio: "直播音频",
    liveInteractionModerationSyncedSettings: "直播互动与审核（同步设置）",
    liveReadinessPremiereSchedule: "直播就绪与首映日程",
    liveStreamingStatus: "直播状态",
    liveTelemetryStatisticalVerdict: "实时遥测与统计结论",
    location: "地点",
    locationContentZone: "地点与内容分区",
    locationZone: "地点 • 分区",
    lyricsJapanese: "歌词（日语）",
    lyricsContentOrFileIsEmpty: "歌词内容或文件为空。",
    lyricsLabelEGRomajiEnglish: "歌词标签（例如：罗马音 + 英文翻译）",
    lyricsLanguage: "歌词语言",
    lyricsTrackLabel: "歌词轨道标签",
    madeForKids: "为儿童制作",
    madeSpecificallyForKids: "专门为儿童制作",
    mainThumbnail: "主缩略图",
    manageContentPlaylists: "管理内容与播放列表",
    manageInteractionsCollaboration: "管理互动与协作",
    manageSha256HashedApiKeys: "管理 SHA-256 哈希应用程序接口密钥、限速 REST 端点和 HMAC-SHA256 签名网络挂钩。",
    manageStudio: "管理工作室",
    markAsInstrumentalTrackFor1: "标记为伴奏轨道（用于一键卡拉 OK 模式）",
    markAsSpoilerFollowsSpoilerGuard: "标记为剧透（遵循剧透防护规则）",
    markClipAsSpoiler: "将片段标记为剧透",
    markThisVideoAsGreatFor: "将此视频标记为适合通过学习模式、字幕词汇截取与句子循环进行语言练习。",
    markVideoAsSpoilerHeavy: "将视频标记为重剧透",
    max3ThumbnailVariants2Title: "最多 3 个缩略图变体与 2 个标题变体 • 95% Z 检验显著性 + 留存护栏",
    maxRetries: "最大重试次数：",
    mediaMetadataCheckBeforePublishing: "发布前的媒体与元数据检查",
    mentionChannel: "提及频道",
    messageCannotBeEmpty: "消息不能为空。",
    mic: "麦克风",
    microphoneMuted: "麦克风已静音",
    minSamplesVariant: "每个变体最小样本数：",
    moderationWarning: "审核警告",
    more: "更多",
    moveDown: "下移",
    moveUp: "上移",
    moveZone: "移动分区",
    mp4WebmMovOrMkvAutomatically: "MP4、WEBM、MOV 或 MKV • 自动打开添加详情界面",
    multiPartSeries: "多集系列",
    mute: "静音",
    muted: "已静音",
    myVideoContainsPaidPromotion: "我的视频包含付费推广",
    newApiKeyShownOnceOnly: "新应用程序接口密钥（仅显示一次）",
    newEpisodeDraftViaApi: "通过应用程序接口创建新剧集草稿",
    newPlaylistName: "新播放列表名称",
    newPlaylistVisibility: "新播放列表可见性",
    newSeries: "新系列",
    newShort: "新短视频",
    newUpdateFromKurotubeStudio: "来自库罗视频工作室的新更新！",
    newUpload: "新上传",
    newUploadsAndInteractionsAreDisabled: "在管理员批准你的申诉之前，新上传和互动已被禁用。",
    newVideo: "新视频",
    noActiveABExperimentsYet: "尚无活动的 A/B 实验。请在“我的视频”中打开视频编辑器以开始变体测试。",
    noApiKeysYetCreateYour: "尚无应用程序接口密钥。请在上方创建你的第一个密钥以访问创作者 REST 端点。",
    noChaptersYetClickAddChapter: "尚无章节。点击“添加章节”以拆分视频片段。",
    noCommentsOnYourVideosYet: "你的视频尚无评论。",
    noCommunityPostsForYourChannel: "你的频道尚无社区帖子。",
    noCommunityXRaySuggestionsAwaiting: "尚无等待审核的社区 X光建议。",
    noCompletePlaybackSessionsYetTo: "尚无完整播放会话可用于构建留存曲线。请在观看页面观看你的某个视频几秒钟以记录真实样本。",
    noDanmakuOnYourVideosYet: "你的视频尚无弹幕。",
    noEndScreenVideoRecommendationsYet: "尚无结束画面视频推荐。",
    noIncomingContributionsForYourVideos: "你的视频尚无收到的贡献。",
    noInteractiveCardsScheduledAtAny: "尚无在任何时间戳安排的互动卡片。",
    noInteractiveEventsDecisionQuizPoll: "尚无互动事件（决策/测验/投票）或观众回复记录。",
    noInteractiveEventsYet: "尚无互动事件。",
    noMatchingChannelsFound: "未找到匹配的频道。",
    noPlaylistsYetCreateYourFirst: "尚无播放列表。请在下方创建你的第一个播放列表。",
    noPremiereSchedulesYet: "尚无首映日程",
    noRealAnalyticsDataYet: "尚无真实分析数据",
    noSavedPlaylistsYet: "尚无已保存的播放列表。",
    noSessionRecordsInThisCategory: "此类别中尚无会话记录。",
    noValidLyricsTimestampsFoundUse: "未找到有效歌词时间戳（请使用 LRC [mm:ss.xx] 或 VTT 格式）。",
    noValidSubtitleTimeCuesFound: "未找到有效字幕时间提示（支持 VTT、SRT、ASS）。",
    noVideosInThisFilter: "此筛选中无视频",
    noVideosOnThisChannelYet: "此频道尚无视频",
    noWebhookEventDeliveriesYet: "尚无网络挂钩事件投递。",
    noXRayCardSuggestionsSubmitted: "你的视频尚无已提交的 X光卡片建议。",
    noXRayCardsForThis: "此视频尚无 X光卡片。",
    noItIsNotMadeFor: "不是，它不是为儿童制作的",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express 网络挂钩 HMAC-SHA256 验证",
    nonCriticalWarningsAcknowledgedVideoIs: "非关键警告已确认。视频已可发布。",
    officialAnimatedSeries: "官方动画系列。",
    on: "开启",
    onlyAdminsOrModeratorsCanExecute: "只有管理员或版主可以执行审核操作。",
    onlyAdminsOrModeratorsCanProcess: "只有管理员或版主可以处理申诉。",
    onlyTheSha256HashIs: "数据库中仅存储 SHA-256 哈希值。如果丢失，请轮换密钥。",
    openAnyVideoInTheContent: "在“内容”或“编辑与轨道”标签页中打开任意视频，然后将可见性设置为已安排 / 首映。",
    openQa: "打开质量保证",
    openWaitingRoom: "打开等候室",
    option: "选项",
    optionalImageUrlHttpsOr: "可选图片链接（https://... 或 ./...）",
    optionalLinkHttpsOrWatch: "可选链接（https://... 或 /watch/...）",
    orient: "方向",
    originalVideoLanguage: "原始视频语言",
    paidPromotionBrand: "付费推广与品牌",
    pasteYourBearerApiKeyKrt: "粘贴你的 Bearer 应用程序接口密钥（krt_live_...）",
    pathsCompleted: "条路径已完成",
    pause: "暂停",
    paused: "已暂停",
    percentageOfViewersRetainedUpTo: "基于真实播放样本，截至每个时间戳保留的观众百分比。",
    personalizedAdsCertainFeaturesWillBe: "个性化广告和某些功能将因儿童安全而受限。",
    pick: "选择",
    pickAQuickPhotoOrUpload: "选择一张快速照片或从图库上传：",
    pickDeviceVideo: "选择设备视频",
    pickVideoFromGalleryDeviceStorage: "从图库 / 设备存储中选择视频",
    playlistCreated: "播放列表已创建",
    playlistDeleted: "播放列表已删除",
    playlistNameEGEpisodes1: "播放列表名称（例如：第 1-12 集合集）",
    playlistNameEGFavoriteAnime: "播放列表名称（例如：最喜欢的动漫 2026）",
    playlistTitleCannotBeEmpty: "播放列表标题不能为空。",
    playlistVisibility: "播放列表可见性",
    pleaseSignInFirstToAccess: "请先登录以访问库罗视频工作室。",
    pleaseWriteYourAppealReasonFirst: "请先写下你的申诉原因。",
    poll: "投票",
    pollOptions: "投票选项",
    popularChoicePaths: "热门选择路径：",
    post: "帖子",
    postAttachment: "帖子附件",
    postDeleted: "帖子已删除",
    practice: "练习",
    practiceMode: "练习模式",
    preFlightQaAnalysisCancelledVideo: "起飞前质量保证分析已取消。视频草稿保持安全。",
    preFlightQaCompletedWithSome: "起飞前质量保证已完成，带有一些非关键警告。",
    preFlightQaReady: "起飞前质量保证就绪",
    prePublishPreFlightQa: "发布前起飞前质量保证",
    premiereVideosFeatureACountdownWaiting: "首映视频在播放开始前设有倒计时等候室和实时聊天。",
    premieresScheduledReleases: "首映与定时发布",
    preparingAddDetailsScreen: "正在准备添加详情界面...",
    preparingThumbnails: "正在准备缩略图...",
    preview: "预览",
    previewFrom: "预览自",
    primaryThumbnailDefault: "主缩略图（默认）",
    private: "私密",
    privateVideoDraftTitle: "私密视频草稿标题",
    privateDraft: "私密/草稿",
    proposer: "提议者：",
    public: "公开",
    public_2: "公开",
    publicCommunityCircleFeed: "公开 • 社区与圈子动态",
    publishClip: "发布片段",
    publishPost: "发布帖子",
    publishVideosToCompareReleaseHour: "发布视频以比较发布时间的表现。",
    published: "已发布",
    publishing: "正在发布...",
    qaReportIsStaleReRun: "质量保证报告已过期 • 请在发布前重新运行",
    questionOrInteractiveChoicePrompt: "问题或互动选择提示...",
    queueHistory: "队列与历史",
    quizAccuracy: "测验准确率：",
    quizAnswerExplanationShownAfterViewer: "观众作答后显示的测验答案解析...",
    quotaOnDeviceProcessing: "配额与设备端处理",
    range: "范围",
    range15180Seconds: "范围 15–180 秒",
    rateLimitErrorSchemaWebhookHmac: "速率限制、错误结构与网络挂钩 HMAC 验证",
    reRunQa: "重新运行质量保证",
    readyToEditDetails: "可编辑详情",
    readyToSaveOnUploadSave: "可在上传/保存时保存",
    realMultiViewerLiveStreamingIs: "由于实时消息传输协议/HLS 或 WebRTC 直播需要外部推流服务器和 SFU/CDN，在此本地网页视图环境中不会模拟或伪造真实多观众直播。",
    realTimeAnalytics: "实时分析",
    realTimeDanmaku: "实时弹幕",
    realTimeTimelineReactions: "实时时间轴反应",
    reason: "原因：",
    recentContent: "最新内容",
    recommendedProductionIntegrationOptions: "推荐的生产集成选项：",
    recordingOutputIsEmptyMakeSure: "录制输出为空。请确保摄像头处于活动状态或从图库导入视频。",
    redeliverySucceeded: "重新投递成功！",
    refreshAnalytics: "刷新分析",
    regardlessOfYourLocationYouAre: "无论你身在何处，你都有法律义务遵守《儿童在线隐私保护法》（COPPA）与库罗视频社区准则。",
    regardlessOfYourLocationYouRe: "无论你身在何处，你都有法律义务遵守《儿童在线隐私保护法》（COPPA）。请告诉我们你的内容是否为儿童制作。",
    regularVideo: "常规视频",
    releaseScheduleAddedToCalendar: "发布日程已添加到日历！",
    reload: "重新加载",
    reloadStudio: "重新加载工作室",
    remixCreation: "混剪创作",
    removeAudio: "移除音频",
    removeFromQueue: "从队列中移除",
    removeImage: "移除图片",
    removePoll: "移除投票",
    replace: "替换",
    reportNotFound: "报告未找到。",
    reselectFile: "重新选择文件",
    responses: "条回复",
    restrictCertainChatFeaturesPerCoppa: "根据 COPPA 政策限制某些聊天功能",
    resume: "继续",
    retouch: "美颜",
    retry: "重试",
    retryFailed: "重试失败。",
    retryAfterWaitSecondsWhenHttp: "Retry-After：当返回 HTTP 429 RATE_LIMITED 时等待秒数",
    reviewCommunitySubtitlesDubbingAndX: "在发布到观看页面之前，审核社区字幕、配音和 X光信息卡片建议。",
    reviewerNote: "审核者备注：",
    revoked: "已吊销",
    rollbackBaseline: "回滚基线",
    rotate: "旋转",
    rotateSecret: "轮换密钥",
    rtcpeerconnectionAvailable: "RTCPeerConnection 可用",
    runABTest: "运行 A/B 测试",
    running: "正在运行...",
    s: "秒",
    savePublishCard: "保存并发布卡片",
    savePublishLyricsTrack: "保存并发布歌词轨道",
    saveCardChanges: "保存卡片更改",
    saveDraft: "保存草稿",
    saveNewSeries: "保存新系列",
    savePlaylist: "保存播放列表",
    savePrivateDraft: "保存私密草稿",
    saveSchedule: "保存日程",
    saveSettings: "保存设置",
    saveThisVideoToYourChannel: "将此视频保存到你的频道播放列表合集或系列",
    saveWebhook: "保存网络挂钩",
    sceneContextDescription: "场景背景描述...",
    schedulePremiere: "安排与首映",
    scheduleEpisodeRelease: "安排剧集发布",
    scheduleLatestVideoAsPremiere: "将最新视频安排为首映",
    scheduleNotSet: "未设置日程",
    scheduled: "已安排",
    scheduledReleaseTime: "定时发布时间",
    scheduledReleaseTime_2: "定时发布时间",
    sdhDeafHohSfxSpeakers: "听障字幕（聋人/重听：[音效] 与说话人）",
    sdhTracksMustBeOfType: "听障字幕轨道必须是字幕类型。",
    searchAiCaptionTargetLanguage: "搜索人工智能字幕目标语言...",
    searchOrTypeCityCountryE: "搜索或输入城市 / 国家（例如：东京，日本）",
    searchVideoTitleOrZone: "搜索视频标题或分区...",
    searchingChannels: "正在搜索频道...",
    seasonsFor: "季度（属于）",
    sec: "秒",
    second: "秒",
    secondsBeforeEnd: "结束前秒数",
    select916ShortsVideo: "选择 9:16 短视频",
    selectASeasonAndVideoFirst: "请先选择一个季度和视频。",
    selectAValidScheduledBroadcastTime: "请选择有效的定时直播时间。",
    selectAnImageFilePngJpg: "为缩略图选择图片文件（PNG/JPG/WebP）。",
    selectAnImageFilePngJpg_2: "为缩略图翻译选择图片文件（PNG/JPG/WebP）。",
    selectAtLeastOneValidApi: "请至少选择一个有效的应用程序接口权限范围。",
    selectAtLeastOneWebhookEvent: "请至少选择一种网络挂钩事件类型。",
    selectAudience: "选择受众",
    selectFiles: "选择文件",
    selectHd169VideoFile: "从设备选择高清 / 16:9 视频文件",
    selectLanguageForThumbnailTranslation: "为缩略图翻译选择语言",
    selectManually: "手动选择",
    selectMultiPartEpisodes: "选择多集剧集",
    selectRemovedVideo: "选择已移除的视频",
    selectRestEndpoint: "选择 REST 端点",
    selectVideoFile: "选择视频文件",
    selectVideoFilesToUpload: "选择要上传的视频文件",
    selected: "已选",
    seriesDeleted: "系列已删除。",
    seriesId: "系列 ID",
    seriesTitleEGAzureHorizon: "系列标题（例如：Azure Horizon）",
    sessions: "个会话",
    setAsPremiere: "设为首映",
    setTitleVisibilityAndAudienceCompliance: "设置标题、可见性和受众合规",
    setUpPremiereCountdown: "设置首映倒计时",
    shareLatestEpisodeAnnouncementsOrGreet: "分享最新剧集公告或问候你的粉丝...",
    shareStreamLink: "分享直播链接",
    shortSeriesSynopsis: "简短系列简介...",
    shortsVertical916: "短视频（竖屏 9:16）",
    shortsVideoDuration: "短视频时长",
    shortsVideoDurationSlider15To: "短视频时长滑块 15 到 180 秒",
    show: "显示",
    showComment: "显示评论",
    showCountdownLiveChatRoomBefore: "在视频播放前显示倒计时与直播聊天室。",
    showDanmaku: "显示弹幕",
    showDislikeCount: "显示不喜欢计数",
    showLess: "显示更少",
    shownWhenAViewerSLanguage: "当观众的语言没有本地化缩略图时显示。",
    sign: "手语",
    signInNow: "立即登录",
    signInToDeleteVideos: "登录以删除视频。",
    signInToKurotubeStudio: "登录库罗视频工作室",
    signInToManageUploadQueues: "登录以管理上传队列、视频内容、留存分析和频道首映。",
    signInToSubmitAnAppeal: "登录以提交申诉。",
    signLanguageInterpreterPip: "手语翻译（画中画）",
    signLanguageTracksMustBeOf: "手语轨道必须是视频类型。",
    someTracksFailedToUpload: "部分轨道上传失败。",
    splitEpisodeSegmentsSoViewersCan: "拆分剧集片段，让观众可以跳转到关键时刻",
    standardDubbingAudio: "标准配音 / 音频",
    standardKurotubeLicense: "标准库罗视频许可",
    standardSubtitles: "标准字幕",
    standardVideoVersion: "标准视频版本",
    start: "开始",
    startSeconds: "开始（秒）",
    startPart: "开始部分",
    startTimeForChapter: "章节开始时间",
    stop: "停止",
    stopPracticeMode: "停止练习模式",
    stopShortsRecording: "停止短视频录制",
    storageUsed: "已用存储：",
    studioComplianceQuality: "工作室合规与质量",
    studyFriendly: "适合学习",
    studyFriendly_2: "适合学习",
    submitModerationAppeal: "提交审核申诉",
    subtitleFileIsEmpty: "字幕文件为空。",
    subtitleLabel: "字幕标签",
    subtitleLabelAutoFilledByLanguage: "字幕标签（按语言自动填充）",
    subtitleLanguage: "字幕语言",
    subtitlesVttSrtAssAiCaptions: "字幕（VTT / SRT / ASS）与人工智能字幕",
    subtitlesAudio: "字幕与音频",
    subtitlesLyricsAudioVideo: "字幕、歌词、音频与视频",
    suchAsPaidProductPlacementSponsorships: "例如付费产品植入、赞助或代言。",
    syncedLyricsKaraokeLrcEnhancedLrc: "同步歌词与卡拉 OK（LRC / 增强 LRC / VTT）",
    tapUploadAboveToSelectA: "点击上方的“上传”以选择视频并完成其发布详情。",
    targetAiSubtitleLanguage: "目标人工智能字幕语言",
    tellViewersAboutYourVideoTimestamps: "告诉观众关于你的视频、时间戳、署名或 #标签",
    testNewUploadEvent: "测试 new_upload 事件",
    testThumbnailsTitlesWithStatisticalSignificance: "用统计显著性测试缩略图与标题",
    testTitlesAndThumbnails: "测试标题与缩略图",
    theVideoOwnerDisabledClipCreation: "视频所有者已禁用此视频的片段创建。",
    thereAreNoActiveWarningsOr: "你的账号上没有活动警告或审核处罚。",
    thumbnailSubtitles: "缩略图与字幕",
    thumbnailBUrlData: "缩略图 B 链接 / 数据",
    thumbnailCUrlData: "缩略图 C 链接 / 数据",
    thumbnailTranslations: "缩略图翻译",
    thumbnailVariantC: "缩略图变体 C",
    time: "时间：",
    timestampSeconds: "时间戳（秒）",
    titleEGFrierenSawanoHiroyuki: "标题（例如：Frieren, Sawano Hiroyuki — 原声带）",
    titleThumbnailABExperiment: "标题与缩略图 A/B 实验",
    titleThumbnailABExperiments: "标题与缩略图 A/B 实验",
    titleThumbnailRolledBackToBaseline: "标题与缩略图已回滚到基线。",
    titleThumbnailOrTrackListChanged: "自上次质量保证报告以来，标题、缩略图或轨道列表已更改。请在发布前重新运行质量保证以保持结果准确。",
    to: "到",
    toHelpViewersDiscoverYourVideo: "以帮助观众发现你的视频。",
    topicBroadcastNote: "主题 / 直播备注",
    totalCalls: "总调用次数",
    totalDuration: "总时长：",
    totalViews: "总观看次数",
    trackRemoved: "轨道已移除",
    trackVersionHistory: "轨道版本历史",
    unlisted: "不公开",
    unlisted_2: "不公开",
    unpin: "取消置顶",
    unsupportedVideoFormat: "不支持的视频格式。",
    upcomingEpisodeTitle: "即将推出的剧集标题",
    upload: "上传",
    upload1OrMultipleAudioDubs: "上传 1 个或多个音频配音",
    upload1OrMultipleVideoDub: "上传 1 个或多个视频配音轨道",
    upload1OrMultipleVttSrt: "上传 1 个或多个 VTT / SRT / ASS 文件",
    uploadFailed: "上传失败",
    uploadFormat: "上传格式",
    uploadFromGallery: "从图库上传",
    uploadNow: "立即上传",
    uploadSequentialAnimeTutorialEpisodes: "上传连续的动漫 / 教程剧集",
    uploadVideosViaTheUploadTab: "通过“上传”标签页上传视频，以在此处管理详情、字幕和发布日程。",
    uploadingDetails: "正在上传详情...",
    uploadingVideo: "正在上传视频...",
    uploadsAreAutomaticallyPausedBecauseUpload: "由于“仅通过无线网络上传”模式已启用，上传已自动暂停。",
    uploadsAreSplitInto256Kb: "上传被拆分为 256 KB 分块，以便断开连接时可以安全续传。缩略图候选和定位精灵图在打开添加详情界面之前直接在设备上提取。",
    usage: "用法：",
    useTheEditButtonOnEach: "使用每个视频上的编辑按钮来管理可见性、受众 COPPA、标题 @频道提及、付费推广、时间轴章节、人工智能字幕和结束画面。",
    useTheSliderOrLeftRight: "使用滑块或标记上的左/右方向键来移动秒数。",
    userIsNotAuthenticated: "用户未通过身份验证。",
    userNotFound: "用户未找到。",
    variantBThumbnail: "变体 B 缩略图",
    variantBTitleMax2Title: "变体 B 标题（标题变体总数最多 2 个）",
    versionHistory: "版本历史",
    viaInviteLinkOnly: "仅通过邀请链接",
    videoCards: "视频卡片",
    videoChapters: "视频章节",
    videoDeleted: "视频已删除",
    videoDescriptionUpTo10000Characters: "视频描述最多 10000 个字符",
    videoDetailsUploadedSaved: "视频详情已上传并保存",
    videoDubbingTrackLanguageVersion: "视频配音轨道 / 语言版本",
    videoDubbingTrackLanguage: "视频配音轨道语言",
    videoDubbingTracks: "视频配音轨道",
    videoFrameOptions: "视频画面选项",
    videoFrameSampling: "视频画面采样",
    videoLocation: "视频地点",
    videoMoodVibeMoodDiscovery: "视频氛围 / 感觉（氛围发现）",
    videoMoodSpoilerProtectionAiLanguage: "视频氛围、剧透防护、人工智能、语言与标签",
    videoNotFound: "视频未找到。",
    videoPassedAllPreFlightQa: "视频已通过全部起飞前质量保证检查！",
    videoPreview: "视频预览",
    videoReadyCompleteDetailsBeforePublishing: "视频已就绪！请在发布前完成详情。",
    videoRemoval: "视频移除",
    videoSyncOffsetMilliseconds: "视频同步偏移毫秒",
    videoTagsCommaSeparatedMax20: "视频标签（以逗号分隔，最多 20 个）",
    videoTitleIsRequired: "视频标题必填。",
    videoTitleMustBe100Characters: "视频标题必须为 100 个字符或更少。",
    videoTrackLabel: "视频轨道标签",
    videosCommentsCommunityPosts: "视频、评论与社区帖子",
    viewAll: "查看全部",
    viewerClipping: "观众截取",
    viewerSuggestions: "观众建议",
    viewers: "位观众",
    views: "次观看",
    visibility: "可见性",
    warningHistoryAppealStatus: "警告历史与申诉状态",
    warnings: "警告",
    webhookCreatedCopyYourHmacSigning: "网络挂钩已创建。请立即复制你的 HMAC 签名密钥。",
    webhookDeliveryLogNotFound: "网络挂钩投递日志未找到。",
    webhookDeliveryLogsMax5Retries: "网络挂钩投递日志（最多 5 次重试 + 死信队列）",
    webhookEnabled: "网络挂钩已启用。",
    webhookEndpointUrl: "网络挂钩端点链接",
    webhookEndpointUrlIsInvalidOr: "网络挂钩端点链接无效或被阻止。",
    webhookHmacSigningSecretShownOnce: "网络挂钩 HMAC 签名密钥（仅显示一次）",
    webhookName: "网络挂钩名称",
    webhookNameEGDiscordRelay: "网络挂钩名称（例如：Discord 中继）",
    webhookNameCannotBeEmpty: "网络挂钩名称不能为空。",
    webhookNotFound: "网络挂钩未找到。",
    webhookRevoked: "网络挂钩已吊销。",
    webhookSigningSecretRotated: "网络挂钩签名密钥已轮换。",
    webhooksOkDlq: "网络挂钩（正常 / 死信队列）",
    webvttStoredInBlob: "WebVTT 已存储在 Blob 中。",
    whatAreYouWorkingOnShare: "你在做什么？分享片段、投票或你的最新发布...",
    winningVariantAppliedToVideo: "获胜变体已应用到视频！",
    writeAClearRejectionReasonFor: "为贡献者写一个清晰的拒绝原因...",
    writeAMessageOrAttachA: "请先写消息或附加照片/视频。",
    writeFullEpisodeSynopsisKeyChapter: "写完整的剧集简介、关键章节时间戳、音乐署名、参考链接，或 @提及合作频道...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery：<event_id>（用作幂等键）",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit：该应用程序接口密钥每分钟的最大请求数",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining：当前窗口内剩余配额",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset：配额重置的 Epoch 秒数",
    xRayCardCategory: "X光卡片类别",
    xRayCardEditedPublished: "X光卡片已编辑并发布。",
    xRayCardUpdated: "X光卡片已更新。",
    xRayInfoCards: "X光信息卡片",
    xRayInfoCardsCommunitySuggestions: "X光信息卡片与社区建议",
    xRayPublishStatus: "X光发布状态",
    xRaySuggestionEditedPublished: "X光建议已编辑并发布。",
    xRaySuggestions: "X光建议",
    yesItIsMadeForKids: "是的，它是为儿童制作的",
    youCanChoose1ImageFor: "你可以为所选语言选择 1 张图片，或选择多个命名为 ",
    youDoNotHaveAnySeries: "你尚无任何系列。请在上方创建你的第一个系列！",
    youDoNotHavePermissionTo: "你没有权限删除此视频。",
    youDoNotHavePermissionTo_2: "你没有权限编辑此视频。",
    yourAccountIsSuspendedBanned: "你的账号已停用（已封禁）",
    zone: "分区：",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " 个账号，用于管理演示填充器、审核、用户反馈和安全。",
    demoBadgeOnCards: "\"演示\" 卡片徽章",
    demoBadgeShown: "\"演示\" 徽章已显示。",
    demoFiles: "/demo/ 文件",
    accessDeniedAdminOnly: "拒绝访问 • 仅管理员",
    accountAppeal: "账号申诉",
    accountBanLifted: "账号封禁已解除。",
    actionReasonNoteForWarningBan: "操作原因备注（用于警告 / 封禁）...",
    active: "活动",
    actor: "操作者：",
    addHomeBanner: "添加首页横幅",
    addShopItemVirtualCoins: "添加商店商品（虚拟币）",
    adminConsole: "管理控制台",
    adminPermissionRequired: "需要管理员权限",
    allDemoDocuments: "全部演示文档",
    andThe: "和",
    appealApprovedAccountContentRestored: "申诉已通过，账号/内容已恢复。",
    appealRejected: "申诉已拒绝。",
    approve: "批准",
    approvedByAdmin: "已由管理员批准",
    auto: "自动",
    avatarFrame: "头像框",
    badgeEGNew: "徽章（例如：NEW）",
    badgeLabel: "徽章标签",
    banAccount: "封禁账号",
    banned: "已封禁",
    bannerDeleted: "横幅已删除。",
    banners: "横幅",
    bannersList: "横幅列表",
    browser: "浏览器：",
    coinPrice: "币价格",
    coinReward: "币奖励",
    coinShopItemAdded: "币商店商品已添加！",
    coins: "币",
    consumableItem: "消耗品",
    cosmeticItemName: "外观商品名称...",
    create5FeaturedCreatorChannelsKagero: "创建 5 个精选创作者频道（Kagero Renderworks、Hibiki Soundcraft、Pelagic & Polar、Vektor Optik Lab、Sinema Senja Archive）、14 个原创视频（360p–4K，24–240 帧/秒）、12 个短视频、可选配音、VTT 字幕、章节与弹幕。",
    createSeasonalEvent: "创建季节活动",
    daily: "每日",
    dailyCheckIn: "每日签到",
    danmakuStyle: "弹幕样式",
    deleteText: "删除",
    deleteAll: "全部删除",
    deleteAllDemo: "删除全部演示",
    deleteAllDemoData: "删除全部演示数据？",
    deleteDemo: "删除演示",
    demoChannels: "演示频道",
    demoDataGenerationCancelled: "演示数据生成已取消。",
    demoDataStatus: "演示数据状态",
    demoSeederQuickUploadModerationFeedback: "演示填充器、快速上传、审核、反馈与安全。",
    demoVideos: "个演示视频",
    description: "描述",
    device: "设备：",
    durationDays: "时长（天）",
    eventAccentColor: "活动强调色",
    eventDeleted: "活动已删除。",
    event: "活动：",
    evidence: "证据：",
    exampleKurotubeEpisode1Teaser: "示例：库罗视频第 1 集预告",
    excluded: "已排除。",
    expReward: "经验奖励",
    failedToAddShopItem: "添加商店商品失败。",
    failedToApproveAppeal: "批准申诉失败。",
    failedToApproveVideo: "批准视频失败。",
    failedToBanTargetAccount: "封禁目标账号失败。",
    failedToDeleteBanner: "删除横幅失败。",
    failedToDeleteDemoData: "删除演示数据失败。",
    failedToDeleteEvent: "删除活动失败。",
    failedToDeleteMission: "删除任务失败。",
    failedToDeleteReportTarget: "删除举报目标失败。",
    failedToDeleteShopItem: "删除商店商品失败。",
    failedToDeleteVideo: "删除视频失败。",
    failedToDismissReport: "驳回举报失败。",
    failedToHideVideo: "隐藏视频失败。",
    failedToPopulateDemoData: "填充演示数据失败。",
    failedToRejectAppeal: "拒绝申诉失败。",
    failedToSaveBanner: "保存横幅失败。",
    failedToSaveEvent: "保存活动失败。",
    failedToSaveMission: "保存任务失败。",
    failedToSendWarning: "发送警告失败。",
    failedToUpdateBadgeSetting: "更新徽章设置失败。",
    failedToUpdateBannerStatus: "更新横幅状态失败。",
    failedToUpdateEventStatus: "更新活动状态失败。",
    failedToUpdateFeedbackStatus: "更新反馈状态失败。",
    failedToUpdateItemStatus: "更新商品状态失败。",
    failedToUpdateMissionStatus: "更新任务状态失败。",
    failedToUpdateUserBanStatus: "更新用户封禁状态失败。",
    failedToUploadVideo: "上传视频失败。",
    featured: "精选",
    featuredContentCuratedByKurotubeAdmins: "由库罗视频管理员策划的精选内容。",
    feedback: "反馈",
    feedbackBugReportsInbox: "反馈与错误报告收件箱",
    feedbackScreenshotAttachment: "反馈截图附件",
    fillDemoData: "填充演示数据",
    folderWillBeDeletedYourReal: "文件夹将被删除。你的真实视频保持安全。",
    followChannel: "关注频道",
    hide: "隐藏",
    highlightTitle: "高亮标题...",
    home: "首页",
    homeBannerAdded: "首页横幅已添加。",
    ifEmptyAFrameIsAutomatically: "如果为空，将自动从视频中截取一帧。",
    imageUrlOptional: "图片链接（可选）",
    items: "商品",
    kuroOutfit: "库罗服装",
    kurotubeAdminPanel: "库罗视频管理面板",
    limitedSeasonalEvents: "限时季节活动",
    loadingAnalyticsSummary: "正在加载分析摘要...",
    manageMissions: "管理任务",
    markAsShort916: "标记为短视频（9:16）",
    markAsSpoilerHeavy: "标记为重剧透",
    markDemoVideosOnTheFeed: "在动态中标记演示视频。",
    markResolved: "标记为已解决",
    markReviewed: "标记为已审核",
    mediaSize: "媒体大小",
    minLevel: "最低等级",
    missionDeleted: "任务已删除。",
    missionTitleEGWatch5: "任务标题（例如：观看 5 个动漫视频）...",
    moderation: "审核",
    newMissionAdded: "新任务已添加！",
    noAppealsSubmittedYet: "尚无已提交的申诉。",
    noBannersSavedYet: "尚无已保存的横幅。",
    noMatchingAuditLogEntriesYet: "尚无匹配的审计日志条目。",
    noNonDemoAccountsRegisteredYet: "尚无已注册的非演示账号。",
    noReportsMatchThisFilter: "没有举报匹配此筛选。",
    noSeasonalEventLinkGeneral: "无季节活动链接（通用）",
    noUserFeedbackMatchesTheFilter: "没有用户反馈匹配该筛选。",
    noVideosInDatabaseYet: "数据库中尚无视频。",
    oneTime: "一次性",
    openOnly: "仅打开",
    openReports: "打开举报",
    or: "或",
    originalVideoSourcesOfflineFallback: "原始视频来源与离线回退",
    password: "密码：",
    pending: "待处理",
    phase: "阶段：",
    play: "播放",
    postComment: "发表评论",
    previewToken: "预览令牌",
    profileTheme: "个人资料主题",
    publishVideo: "发布视频",
    quickInitial1VideoTitleUpload: "在工作室第 7 阶段之前快速初始上传 1 个视频 + 标题。",
    quickUploadAdmin: "快速上传（管理员）",
    readOnlyChronologicalTrailForSign: "用于登录、双重验证、会话吊销和速率限制的只读时间顺序记录。",
    realAnalyticsNonDemo: "真实分析（非演示）",
    realChannels: "真实频道",
    realVideos: "真实视频",
    reject: "拒绝",
    rejectedByAdmin: "已由管理员拒绝",
    reloadAnalytics: "重新加载分析",
    reportDismissed: "举报已驳回。",
    reportsQueue: "举报队列",
    reviewAppeals: "审核申诉",
    reviewerNote: "审核者备注...",
    role: "角色：",
    routeZonesAnime: "路由（/zones/anime）",
    route: "路由：",
    royaltyFreeVideoCatalog: "免版税视频目录",
    safeToReRunWithoutDuplicates: "可以安全重新运行，不会重复。真实视频在工作室（第 7 阶段）上传后删除演示数据。",
    saveBanner: "保存横幅",
    saveMission: "保存任务",
    searchActionUidUsernameOrSummary: "搜索操作、UID、用户名或摘要...",
    seasonal: "季节性",
    seasonalEventNameEGWinter: "季节活动名称（例如：冬季珊瑚礁盛会）...",
    seasonalEventSaved: "季节活动已保存！",
    security: "安全",
    securityAuditLogImmutable: "安全审计日志（不可变）",
    selectAVideoAndEnterA: "请先选择一个视频并输入标题。",
    sender: "发送者：",
    shareVideo: "分享视频",
    shopItemDeleted: "商店商品已删除。",
    shortEventDescription: "简短活动描述...",
    shortSubtitle: "简短副标题...",
    shortVideoSummary: "简短视频摘要...",
    showingUserFeedbackSubmittedFromSettings: "显示从设置（S12-04）和帮助中心提交的用户反馈。",
    stickerPack: "贴纸包",
    subCategory: "子类别",
    switchAccount: "切换账号",
    tagsCommaSeparated: "标签（以逗号分隔）",
    target: "目标",
    targetAccountBanned: "目标账号已封禁。",
    targetDeletedTakenDown: "目标已删除/已下架。",
    testAccount: "测试账号：",
    thisPageIsOnlyAvailableFor: "此页面仅适用于 ",
    thumbnailOptional: "缩略图（可选）",
    toContinue: "以继续：",
    toUpdateToTheLatestSeekable: "以更新到最新可定位格式。",
    total: "总计",
    type: "类型",
    typeDeleteDemoToConfirm: "输入 DELETE DEMO 以确认。",
    unban: "解封",
    until: "直到",
    uploadVideo: "上传视频",
    userModeration: "用户审核",
    usesOfficialRoyaltyFreeHttpsStreaming: "使用官方免版税 HTTPS 流媒体来源（Wikimedia Commons、Internet Archive、Blender基金会、Video.js），离线时自动回退到本地片段。",
    videoApproved: "视频已批准。",
    videoDeleted: "视频已删除。",
    videoFileMp4Webm: "视频文件（MP4/WebM）*",
    videoHidden: "视频已隐藏。",
    videoMoodOptional: "视频氛围（可选）",
    videoTitle: "视频标题 *",
    videosShorts: "视频与短视频",
    videosList: "视频列表",
    views: "观看次数",
    virtualCoinShop: "虚拟币商店",
    warn: "警告",
    warningSentToUser: "警告已发送给用户。",
    warnings: "警告：",
    watchMinutes: "观看分钟数",
    watchVideos: "观看视频",
    weekly: "每周",
    zone: "分区",
  },
  accessibility: {
    poseExpressionVariants: "（姿势/表情变体）",
    aBExperimentsRequire2To: "A/B 实验需要 2 到 3 个变体。",
    buttonsButtonRippleEffect: "按钮（按钮与波纹效果）：",
    closeDrawer: "关闭抽屉",
    closeDrawer_2: "关闭抽屉",
    closeReactionDuet: "关闭反应合拍",
    closeVoting: "关闭投票",
    dangerButtonClicked: "危险按钮已点击！",
    ghostButtonClicked: "幽灵按钮已点击！",
    iconbuttonClicked: "图标按钮已点击",
    localAccountVerificationEmailUseThe: "本地账号验证邮件。请使用下方的令牌或按钮继续。",
    maximum2TitleVariants: "标题变体最多 2 个。",
    maximum3ThumbnailVariants: "缩略图变体最多 3 个。",
    openAdminPanel: "打开管理面板",
    openAnyVideoAndTapThe: "打开任意视频，点击播放器下方的“学习”按钮以从字幕中截取单词。",
    openAnyVideoPlayerToCreate: "打开任意视频播放器以创建标记语言时间戳笔记或进度条上的颜色书签。",
    openSlideDrawerDemo: "打开滑动抽屉演示",
    openVoting: "打开投票",
    outlineButtonClicked: "描边按钮已点击！",
    primaryButtonClicked: "主按钮已点击！",
    secondaryButtonClicked: "次按钮已点击！",
    toggle: "切换",
    toggleAllIcons: "切换全部图标",
    uploadedSintel1080pBlenderOpenMovie: "已上传：Sintel 1080p Blender 开源电影评测！",
  },
  routes: {
    applicationError: "应用错误",
    failedToLoadAdminPanel: "加载管理面板失败",
    failedToLoadChannel: "加载频道失败",
    failedToLoadCircleDetails: "加载圈子详情失败",
    failedToLoadClipDetails: "加载剪辑详情失败",
    failedToLoadClips: "加载剪辑失败",
    failedToLoadCommunityCircles: "加载社区圈子失败",
    failedToLoadCommunityGuidelines: "加载社区准则失败",
    failedToLoadContributionsHub: "加载贡献中心失败",
    failedToLoadConversation: "加载对话失败",
    failedToLoadDataInspector: "加载数据检查器失败",
    failedToLoadDevMailbox: "加载开发者邮箱失败",
    failedToLoadDigitalWellbeing: "加载数字健康失败",
    failedToLoadDownloads: "加载下载失败",
    failedToLoadEmbedPlayer: "加载嵌入播放器失败",
    failedToLoadFollowing: "加载关注失败",
    failedToLoadHelpCenter: "加载帮助中心失败",
    failedToLoadHelpTopic: "加载帮助主题失败",
    failedToLoadHistory: "加载历史记录失败",
    failedToLoadHome: "加载首页失败",
    failedToLoadKuroReward: "加载库罗奖励失败",
    failedToLoadKuroShop: "加载库罗商店失败",
    failedToLoadKurotubeStudio: "加载库罗视频工作室失败",
    failedToLoadKurowrapped: "加载库罗年度回顾失败",
    failedToLoadLikedVideos: "加载喜欢的视频失败",
    failedToLoadMessages: "加载消息失败",
    failedToLoadMyNotes: "加载我的笔记失败",
    failedToLoadNotifications: "加载通知失败",
    failedToLoadOnThisDay: "加载那年今日回忆失败",
    failedToLoadPasswordRecovery: "加载密码找回失败",
    failedToLoadPasswordReset: "加载密码重置失败",
    failedToLoadPlaylists: "加载播放列表失败",
    failedToLoadPrivacyPolicy: "加载隐私政策失败",
    failedToLoadPrivateVault: "加载私人保险库失败",
    failedToLoadProfile: "加载个人资料失败",
    failedToLoadRegistrationPage: "加载注册页面失败",
    failedToLoadReleaseSchedule: "加载发布日程失败",
    failedToLoadSearchResults: "加载搜索结果失败",
    failedToLoadSeriesDetails: "加载系列详情失败",
    failedToLoadSeriesHub: "加载系列中心失败",
    failedToLoadSettings: "加载设置失败",
    failedToLoadShorts: "加载短视频失败",
    failedToLoadSignInPage: "加载登录页面失败",
    failedToLoadSplitView: "加载分屏视图失败",
    failedToLoadStudyMode: "加载学习模式失败",
    failedToLoadStyleGuide: "加载样式指南失败",
    failedToLoadTermsOfService: "加载服务条款失败",
    failedToLoadTopic: "加载主题失败",
    failedToLoadVideoPlayer: "加载视频播放器失败",
    failedToLoadVirtualCoinAccount: "加载虚拟币账户失败",
    failedToLoadWatchLater: "加载稍后观看失败",
    failedToLoadZones: "加载专区失败",
    pageNotFound: "页面未找到",
  },
  gamification: {
    msg_1StreakShield: "（+1 连续打卡护盾）",
    streakFreezeActive: "（连续打卡冻结已激活！）",
    buy: "+ 购买",
    buyMore: "+ 购买更多",
    msg_1StreakFreezeCrystal: "+1 连续打卡冻结水晶",
    avatarFrame: "+头像框",
    msg_1DayMissed1StreakFreeze: "错过 1 天——1 个连续打卡冻结今天将自动保护你的连续打卡。",
    accountIsInactiveOrRestricted: "账户未激活或受限。",
    activeBoostsNone: "生效中的加成：无",
    activity: "动态",
    allLevels: "全部等级",
    alreadyCheckedInToday: "今天已签到。",
    angry: "生气",
    autoArmed: "自动装备",
    avatarPreview: "头像预览",
    awesome: "太棒了！",
    badgeUnlocked: "徽章已解锁！",
    best: "最佳",
    bonusTidalCyanFrame: "奖励：潮汐青头像框",
    buy_2: "购买",
    buyNow: "立即购买",
    cancelChangeMethod: "取消并更换方式",
    categorySpotlight: "分类聚焦",
    checkStatusSimulatePaymentSuccess: "查看状态 / 模拟支付成功",
    checkInFailed: "签到失败",
    checkedInToday: "今日已签到",
    claim: "领取",
    claimed: "已领取",
    claiming: "领取中...",
    closeBadgeDetails: "关闭徽章详情",
    closeCelebration: "关闭庆祝",
    closeDialog: "关闭对话框",
    closePreview: "关闭预览",
    coinsDayCap: "金币/每日上限",
    common: "普通",
    completeTargetToUnlock: "完成目标以解锁",
    copied: "已复制！",
    current: "当前",
    d7Grand: "第7天 · 盛大",
    dailyCheckIn: "每日签到",
    dailyCoinCap: "每日金币上限",
    date: "日期",
    detail: "详情",
    downloadQr: "下载二维码",
    epic: "史诗",
    equip: "装备",
    equipNow: "立即装备",
    equipped: "已装备",
    equippedCosmeticUpdated: "已装备装饰已更新！",
    excited: "兴奋",
    failedToClaimMission: "领取任务失败",
    failedToEquipItem: "装备物品失败",
    failedToUpdateProfileShowcase: "更新个人资料展示失败",
    failedToUseItem: "使用物品失败",
    filterMonth: "筛选月份",
    fireShot: "火力发射",
    frame: "边框",
    framePreview: "边框预览",
    happy: "开心",
    instantQrisAllEWallets: "即时二维码支付（全部电子钱包）",
    insufficientVirtualCoinsBalance: "虚拟币余额不足。",
    itemIsNotAvailableInThe: "该物品在商店中不可用。",
    itemNotOwnedInInventory: "背包中未拥有该物品。",
    jealous: "嫉妒",
    kuroInteractive: "库罗（互动）",
    kuroCostume: "库罗服装",
    kuroMascot: "库罗吉祥物",
    kuroRewardNavigation: "库罗奖励导航",
    kuroShop: "库罗商店",
    kuroShopCategories: "库罗商店分类",
    kuroShopCategoryCarousel: "库罗商店分类轮播",
    kyuuuTapKuroToChat: "啾～！点一点库罗来聊天！",
    ledger: "账本",
    ledgerEntryDetails: "账本条目详情",
    legendary: "传说",
    levelUp: "升级！",
    levels06Roadmap: "0–6 级路线图",
    limited: "限定",
    limitedEvent: "限定活动",
    list: "列表",
    locked: "已锁定",
    love: "喜爱",
    maxLevel: "最高等级",
    minimize: "最小化",
    missed2DaysCheckInRestarts: "错过 2 天以上——签到将从第 1 天重新开始。",
    missionNotFound: "未找到任务。",
    missionProgressHasNotReachedThe: "任务进度尚未达到目标。",
    missionRewardHasAlreadyBeenClaimed: "本期任务奖励已领取。",
    mood: "心情",
    needCoins: "需要金币",
    newPerksUnlocked: "新特权已解锁：",
    nextItem: "下一项",
    noActiveMissions: "暂无进行中的任务",
    noBadgesInThisCategory: "该分类下暂无徽章",
    noMatchingOutfitsOrItemsFound: "未找到匹配的服装或物品。",
    noPublicCatalogVideosFoundYet: "暂未找到公开目录视频。",
    noUnlockedBadgesYet: "暂未解锁徽章",
    notOwned0x: "未拥有（0x）",
    on: "开启",
    onlyAdminsCanDeleteCatalogItems: "只有管理员可以删除目录项目。",
    onlyAdminsCanManageSeasonalEvents: "只有管理员可以管理季节活动。",
    onlyAdminsCanModifyMissions: "只有管理员可以修改任务。",
    onlyAdminsCanModifyShopItems: "只有管理员可以修改商店物品。",
    openKuroBuddy: "打开库罗伙伴",
    outOfStockPurchaseOneFirst: "已售罄。请先在库罗商店购买一个。",
    owned: "已拥有",
    pet: "宠物",
    pinned: "已置顶",
    pressFireShotToPreviewLive: "按下 \"火力发射\" 以实时预览飞弹幕",
    previewOnProfileCardBackdrop: "在个人资料卡片背景上预览",
    previousItem: "上一项",
    progress: "进度",
    purchaseFailed: "购买失败",
    rare: "稀有",
    readyToday: "今日可领取",
    recommend: "推荐",
    removeFromShowcase: "从展示中移除",
    rest: "休息",
    rewardsOutfits: "奖励与服装",
    sad: "难过",
    scared: "害怕",
    searchLedger: "搜索账本...",
    searchOutfitsFramesDanmakuStickers: "搜索服装、边框、弹幕、贴纸...",
    selectKuroMood: "选择库罗心情：",
    serverVerified: "服务器已验证",
    shopItemNotFound: "未找到商店物品。",
    showAll: "全部显示",
    showAllBadges: "显示全部徽章",
    signInIsRequired: "需要登录。",
    signInToEarnLevel06: "登录以获得 0–6 级经验值、每日签到连续打卡、任务和 34 枚插画徽章。",
    signInToEquipItems: "登录以装备物品。",
    signInToPreviewAndUnlock: "登录以预览并使用虚拟币解锁库罗服装、头像框、个人资料主题和实用物品。",
    signInToTrackYourVirtual: "登录以查看你的虚拟币与经验值余额。",
    signInWithAnActiveAccount: "使用有效账户登录以领取任务。",
    signInWithAnActiveAccount_2: "使用有效账户登录以进行每日签到。",
    signInWithAnActiveAccount_3: "使用有效账户登录以购物。",
    signInWithAnActiveAccount_4: "使用有效账户登录以使用实用物品。",
    sort: "排序：",
    statusUnlocked: "状态：已解锁！",
    streakFreezeCrystalWorksAutomaticallyTo: "连续打卡冻结水晶会在你错过 1 天时自动保护你的连续打卡。",
    streakFreezeCrystals: "连续打卡冻结水晶",
    supportedByAllEWalletsMobile: "支持全部电子钱包与手机银行",
    table: "表格",
    tapKuroToSeeReactions: "点一点库罗查看反应！",
    tapKuro: "点一点库罗！",
    tapLevel: "点按等级",
    tapTakoOrPickAnExpression: "点一点章鱼或在下方选一个表情！",
    theme: "主题",
    thisSeasonalEditionItemIsNo: "该季节限定物品已不再生效。",
    tickle: "挠痒痒",
    timestamp: "时间戳",
    toggleKuroBuddyPanel: "切换库罗伙伴面板",
    totalPayment: "总付款",
    tryText: "试试",
    trySelectingAnotherMissionFilter: "试试选择其他任务筛选条件。",
    unlockThisBadgeFirstToShowcase: "请先解锁该徽章再进行展示。",
    unlocked: "已解锁",
    upcoming: "即将推出",
    use: "使用",
    utilityItemNotFound: "未找到实用物品。",
    validFor: "有效期：",
    verifiedLedgerEntries: "条已验证账本条目",
    verifyingBankIndonesiaQris: "正在验证印度尼西亚银行二维码支付...",
    viewEventMissions: "查看活动任务",
    virtualCoins: "虚拟币",
    watchVideosPostCommentsOrCheck: "观看视频、发表评论或每日签到以解锁你的首批徽章。",
    yaaawnKuroIsTakingA5: "哈欠……库罗正在小睡 5 分钟……呼噜噜",
    youAlreadyOwnThisCosmeticItem: "你已拥有该装饰物品。",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1（本地）",
    accountCreatedPleasePersonalizeYourProfile: "账户已创建！请个性化你的个人资料。",
    accountEmailAddress: "账户邮箱地址",
    accountNotFoundToComplete2fa: "未找到账户以完成两步验证。",
    addAnotherAccount: "添加另一个账户",
    alreadyHaveAnAccount: "已有账户？",
    anErrorOccurredWhileProcessingThe: "处理请求时发生错误。",
    and: "和",
    animeFanContentCreatorOnKurotube: "库罗视频上的动漫粉丝与内容创作者！",
    appTheme: "应用主题",
    appearanceLanguage: "外观与语言",
    available: "可用",
    backToSignIn: "返回登录",
    becauseKurotubeRunsOnALocal: "因为库罗视频运行在本地第二阶段后端，已向以下地址发送一封模拟邮件：",
    checkingAvailability: "正在检查可用性...",
    chooseAGoogleAccount: "选择一个谷歌账户",
    chooseAnActiveKurotubeAccount: "选择一个有效的库罗视频账户",
    chooseYourProfileAvatar: "选择你的个人资料头像",
    chooseYourVisualThemeAndApp: "选择你的视觉主题和应用语言",
    closeAccountSwitcher: "关闭账户切换器",
    closeSignIn: "关闭登录",
    confirmNewPassword: "确认新密码",
    connecting: "连接中...",
    continue: "继续",
    continueThisAction: "继续此操作",
    continueToKurotubeWithOneTap: "一键继续使用库罗视频：",
    continueWatchingAsGuest: "以访客身份继续观看",
    continueWithThisEmail: "使用此邮箱继续",
    createAStrongNewPasswordFor: "为你的库罗视频账户创建一个强密码",
    createKurotubeAccount: "创建库罗视频账户",
    createNewAccount: "创建新账户",
    creatingAccount: "正在创建账户...",
    currentPasswordIsIncorrect: "当前密码不正确",
    darkTheme: "深色主题",
    dateOfBirthMin13Years: "出生日期（至少 13 岁）",
    demoAccountsAreForInteractionSimulation: "演示账户仅用于互动模拟，不能用于登录。",
    demoAccountsCannotBeUsedTo: "演示账户不能用于登录。",
    devMailboxDevMailbox: "开发者邮箱（/dev/mailbox）",
    displayName: "显示名称",
    emailAddress: "邮箱地址",
    emailOrUsername: "邮箱或用户名",
    emailOrUsernameNotFound: "未找到邮箱或用户名",
    enterOneOfYourUnusedSingle: "输入你的一条未使用的一次性恢复代码（例如 ABCD-1234）。",
    enterThe6DigitCodeFrom: "输入验证器应用中的 6 位验证码。",
    enterYourEmailOrUsername: "输入你的邮箱或用户名...",
    enterYourPassword: "输入你的密码...",
    enterYourRegisteredEmailToReceive: "输入你的注册邮箱以接收恢复链接",
    exampleSakuraHaruka: "示例：Sakura Haruka",
    failedToResetPassword: "重置密码失败",
    failedToSwitchAccount: "切换账户失败",
    failedToSwitchProfile: "切换个人资料失败",
    fair: "一般",
    finishEnterHome: "完成并进入首页",
    forgotPassword: "忘记密码？",
    forgotPassword_2: "忘记密码？",
    googleSignInFailedPleaseTry: "谷歌登录失败。请再试一次。",
    hidePassword: "隐藏密码",
    iAgreeToKurotube: "我同意库罗视频",
    invalidAuthenticatorCode: "验证器验证码无效。",
    invalidEmailAddressFormat: "邮箱地址格式无效",
    invalidOrAlreadyUsedRecoveryCode: "恢复代码无效或已使用。",
    joinTheLargestCommunityOfAnime: "加入最大的动漫创作者与观众社区",
    kidsProfile: "儿童个人资料",
    kurotubeUsersMustBeAtLeast: "库罗视频用户必须至少 13 岁。",
    kurotubeWillTailorVideoRecommendationsOn: "库罗视频将为你量身定制首页动态中的视频推荐",
    lightTheme: "浅色主题",
    minimum8Characters: "至少 8 个字符...",
    mustBeSignedIn: "必须登录",
    mustBeSignedInToChange: "必须登录才能更改密码",
    mustBeSignedInToUpdate: "必须登录才能更新个人资料",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "新密码",
    newPasswordMustBeAtLeast: "新密码必须至少 8 个字符",
    newToKurotubeCommunity: "新加入库罗视频社区？",
    noSavedAccountsYetSignIn: "暂无已保存的账户。登录以添加账户。",
    openDevMailbox: "打开开发者邮箱",
    or: "或",
    password: "密码",
    passwordConfirmationDoesNotMatch: "密码确认不一致",
    passwordMustBeAtLeast8: "密码必须至少 8 个字符",
    passwordResetLinkSentToDev: "密码重置链接已发送到 /dev/mailbox！",
    passwordResetTokenIsInvalidOr: "密码重置令牌无效或已过期。",
    passwordStrength: "密码强度：",
    passwordUpdatedPleaseSignIn: "密码已更新！请登录。",
    pickAFavoritePresetCharacterOr: "选一个喜欢的预设角色或上传你自己的照片",
    pleaseEnterAValidEmailAddress: "请输入有效的邮箱地址",
    pleaseEnterYourDateOfBirth: "请输入你的出生日期（年龄政策）",
    pleaseEnterYourDisplayName: "请输入你的显示名称",
    pleaseEnterYourKurotubeAccountDetails: "请输入你的库罗视频账户详情。",
    pleaseEnterYourKurotubeEmailOr: "请输入你的库罗视频邮箱或用户名",
    pleaseEnterYourPassword: "请输入你的密码",
    primaryLanguage: "主要语言",
    profileNotFound: "未找到个人资料",
    quickSignInAsNakamaGoogle: "以 Nakama 谷歌快速登录",
    recovery: "恢复",
    recoveryLinkSent: "恢复链接已发送！",
    registrationFailedPleaseTryAgain: "注册失败。请再试一次。",
    rememberMe: "记住我",
    repeatNewPassword: "重复新密码...",
    resetPassword: "重置密码",
    resetTokenNotFoundPleaseCheck: "未找到重置令牌。请再次检查你的链接。",
    savedAccounts: "已保存的账户",
    selectedAccountWasNotFound: "未找到所选账户",
    showPassword: "显示密码",
    signIn: "登录",
    signInFailedPleaseVerifyYour: "登录失败。请验证你的凭据。",
    signInHere: "在此登录",
    signInToKurotube: "登录库罗视频",
    signInWithGoogle: "使用谷歌登录",
    signInWithYourKurotubeAccount: "使用你的库罗视频账户登录以互动、保存观看历史并支持你喜欢的创作者！",
    signOutOfAllAccounts: "退出全部账户",
    signUp: "注册",
    signUpNow: "立即注册",
    signedOutOfAllAccounts: "已退出全部账户",
    signingIn: "登录中...",
    strong: "强",
    switchAccountProfile: "切换账户与个人资料",
    termsOfServiceV10: "服务条款 v1.0",
    twoStepVerification: "两步验证",
    twoStepVerification2faIsRequired: "该账户需要两步验证（两步验证）。",
    uniqueUsername: "唯一用户名",
    updating: "更新中...",
    uploadCustomPhoto: "上传自定义照片",
    userNotFound: "未找到用户",
    usernameIsInvalidOrAlreadyTaken: "用户名无效或已被占用",
    verificationFailedPleaseCheckYourCode: "验证失败。请检查你的验证码。",
    verificationToken: "验证令牌",
    verificationTokenIsInvalidOrExpired: "验证令牌无效或已过期。",
    verifySignIn: "验证并登录",
    verifyUsingYourRegisteredWebauthnPasskey: "使用你已注册的网络验证通行密钥或设备生物识别进行验证。",
    verifyWithPasskey: "使用通行密钥验证",
    verifyingPasskey: "正在验证通行密钥...",
    veryStrongSecure: "非常强（安全）",
    veryWeak: "非常弱",
    welcomeToKurotube: "欢迎来到库罗视频！",
    whatAreYourInterests: "你的兴趣是什么？",
    youMustAgreeToTheKurotube: "你必须同意库罗视频服务条款。",
    yourEmailHasBeenVerifiedPlease: "你的邮箱已验证！请登录。",
  },
  analytics: {
    activeDays: "活跃天数",
    activityIndex0100: "活跃指数（0–100）",
    additionalCountriesBreakdown: "其他国家/地区明细",
    audienceAnalyticsCards: "受众分析卡片",
    backToYourAudience: "返回你的受众",
    clipsCreated: "已创建剪辑",
    completeBreakdown: "完整明细",
    downloadPngCard: "下载 PNG 卡片",
    failedToRenderKurowrappedCard: "渲染库罗年度回顾卡片失败。",
    favoriteChannels: "喜欢的频道",
    hourlyViewingDensity: "每小时观看密度",
    hrs: "小时",
    index0100: "指数 0–100",
    kurowrappedCardIsReadyToShare: "库罗年度回顾卡片已准备好分享！",
    latestCreation: "最新作品",
    latestRelease: "最新发布",
    nextAudienceCard: "下一张受众卡片",
    notesSaved: "已保存笔记",
    onThisDayMemories: "那年今日回忆",
    openFullBreakdown: "打开完整明细",
    peak: "峰值",
    previousAudienceCard: "上一张受众卡片",
    recentActivity: "近期动态",
    selectKurowrappedYear: "选择库罗年度回顾年份",
    selected: "已选",
    sessionDurationDistribution: "会话时长分布",
    shareCard: "分享卡片",
    shares: "分享",
    swipeTapAnyCardForFull: "滑动并点按任意卡片查看完整详情",
    topVideosLiveStreams: "热门视频与直播",
    topZones: "热门专区",
    totalFollowers: "关注者总数",
    videosDays: "视频与天数",
    viewCategoryDetails: "查看分类详情",
    viewWatchesClipsAchievementsFromThis: "查看往年今日的观看、剪辑与成就",
    watchTime: "观看时长",
    watchTime_2: "观看时长",
    weeklyActivityDistribution: "每周动态分布",
    window: "窗口",
    yourAudience: "你的受众",
  },
  search: {
    allDurations: "全部时长",
    allQualities: "全部画质",
    allTypes: "全部类型",
    anytime: "不限时间",
    channels: "频道",
    communityCircles: "社区圈子",
    contentChannels: "内容与频道",
    duration: "时长",
    episode: "剧集",
    exploreSearchContent: "探索与搜索内容",
    followers: "粉丝",
    hasSubtitlesVtt: "有字幕（VTT）",
    highestRated: "评分最高",
    insideVideoSubtitles: "视频内（字幕）",
    long10Min: "长视频（>10分钟）",
    medium110Min: "中等（1-10分钟）",
    members: "成员",
    mostPopular: "最受欢迎",
    mostRelevant: "最相关",
    multiAudioDubbed: "多音轨 / 配音",
    newest: "最新",
    noMatchingResults: "没有匹配的结果",
    quality: "画质",
    resetFilters: "重置筛选",
    season: "季",
    seasons: "季",
    seriesSeasons: "系列与季",
    short1Min: "短视频（<1分钟）",
    showAllContent: "显示全部内容",
    sortResults: "排序结果",
    thisMonth: "本月",
    thisWeek: "本周",
    thisYear: "今年",
    tryDifferentKeywordsOrAdjustDuration: "尝试换关键词，或调整时长、画质和上传日期筛选。",
    typeWordsOrDialogueSpokenInside: "在上方搜索栏输入视频内说过的话或台词，可直接跳转到那一刻。",
    uploadDate: "上传日期",
    videoMood: "视频氛围",
    videos: "视频",
    visitChannel: "访问频道",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "活跃会话、双重验证与隐私",
    allTopics: "全部主题",
    backToHelpCenter: "返回帮助中心",
    clickToUploadScreenshot: "点击上传截图",
    closeTopicExplorer: "关闭主题浏览器",
    configurePipCaptionsDanmaku: "配置画中画、字幕与弹幕",
    contactUs: "联系我们",
    describeYourIssueInDetailIncluding: "请详细描述你的问题，包括发生时间或任何错误信息……",
    didThisOfficialGuideHelpResolve: "这份官方指南帮你解决问题了吗？",
    documentTableOfContents: "文档目录",
    expandAllSteps: "展开全部步骤",
    failedToSendSupportMessage: "支持消息发送失败。",
    findGuidesFor60fpsPlaybackDanmaku: "查找关于60帧播放、弹幕、字幕、账号设置和离线存储的指南。",
    guideCategories: "指南分类",
    guideStepsCopiedToClipboard: "指南步骤已复制到剪贴板。",
    guideSummary: "指南摘要",
    guidelines: "指南",
    help: "帮助",
    helpPolicySettings: "帮助与政策设置",
    helpCategories: "帮助分类",
    helpCenter: "帮助中心",
    helpSettings: "帮助设置",
    helpTopicExplorer: "帮助主题浏览器",
    helpTopicSearchResults: "帮助主题搜索结果",
    howCanWeHelp: "我们能帮你什么？",
    issueCategory: "问题分类：",
    issueDescription: "问题描述：",
    kurotubeHelpCenter: "库罗视频帮助中心",
    kurotubeHelpTopicExplorer: "库罗视频帮助主题浏览器",
    loadingMoreTopics: "正在加载更多主题……",
    manageCacheResolution: "管理缓存与分辨率",
    maximumScreenshotSizeIs5mb: "截图最大为5MB",
    noMatchingTopicsFound: "没有找到匹配的主题",
    notHelpful: "没有帮助",
    of: "之",
    officialGuide: "官方指南",
    officialNotesKuroteamTips: "官方说明与库罗团队小贴士",
    officialPolicyLegalDocuments: "官方政策与法律文件",
    offlineDownloads: "离线下载",
    openHelpTopicExplorer: "打开帮助主题浏览器",
    openTopicExplorer: "打开主题浏览器",
    playerAudio: "播放器与音频",
    pleaseDescribeYourIssueMin8: "请描述你的问题（至少8个字符）",
    pngJpgUpTo5mb: "PNG、JPG，最大5MB",
    popular: "热门",
    popularSearches: "热门搜索：",
    prerequisitesRequirements: "前提条件与要求",
    print: "打印",
    privacy: "隐私",
    questionsAboutThisPolicyContactKurotube: "对本政策有疑问？请联系库罗视频支持。",
    quickJump: "快速跳转",
    quickSelfService: "快速自助服务",
    readGuide: "阅读指南",
    removeScreenshot: "移除截图",
    reportAnIssue: "反馈问题",
    screenshotAttachmentOptional: "截图附件（可选）：",
    screenshotPreview: "截图预览",
    searchHelpTopics: "搜索帮助主题",
    searchTopicsDanmakuSubtitlesPip: "搜索主题（弹幕、字幕、画中画）……",
    selectACategoryOrSearchStep: "选择一个分类或按步骤搜索指南",
    sendHelpMessage: "发送帮助消息",
    sendTicketScreenshots: "发送工单与截图",
    sendingReport: "正在发送反馈……",
    show8PopularTopics: "显示8个热门主题",
    showing: "正在显示",
    stepByStepProcedure: "分步流程",
    stillNeedHelpSendAnIssue: "还需要帮助？请向官方库罗视频支持团队发送问题报告。",
    supportMessageSavedTheKurotubeSupport: "支持消息已保存！库罗视频支持与管理员团队可以查看它。",
    terms: "条款",
    thankYouForYourFeedback: "谢谢你的反馈！",
    thankYouForYourFeedbackOur: "谢谢你的反馈！我们的团队会继续改进指南。",
    theHelpTopicYouAreLooking: "你找的帮助主题可能已更新或移动。",
    topicNotFound: "未找到主题",
    topics: "主题",
    topics_2: "主题",
    unableToCopyGuideRightNow: "现在无法复制指南。",
    viewGuide: "查看指南",
    yesHelpful: "是，有帮助",
  },
  misc: {
    more: "……更多",
    clickToTestActiveStateMicro: "（点击测试激活状态与微动效）",
    noManualMeaningAdded: "（未添加手动释义）",
    you: "（你）",
    importFontsCssActive: "@import fonts.css 已激活",
    msg_1ColorPaletteDesignTokens: "1. 配色与设计令牌",
    msg_2TypographyKurofontShowcase: "2. 字体与库罗字体展示",
    msg_3TakoMascotChibiBlueOctopus: "3. 章鱼吉祥物（Q版蓝色章鱼）",
    msg_4CustomSvgIconSet26: "4. 自定义SVG图标集（26个统一图标）",
    msg_5ReusableBaseUiComponents: "5. 可复用基础界面组件",
    msg_6DigitCodeDoesNotMatch: "6位验证码不匹配。请确保设备时间准确后重试。",
    accountIsRestrictedFromCreatingTime: "该账号被限制创建时光胶囊。",
    addedToPlaylist: "已添加到播放列表！",
    additionalDetailsOptional: "补充详情（可选）",
    allAnimeModernColorTokensKurofont: "全部动漫现代配色令牌、库罗字体排版、章鱼吉祥物（6个姿势）、26个带微动效的统一SVG图标，以及可复用基础组件，供后续阶段使用。",
    animation: "动画",
    animeVideoTitle: "动漫视频标题",
    appLockPinMustBe4: "应用锁个人识别码必须为4到8位数字。",
    approveSuggestion: "批准建议",
    approved: "已批准",
    approvedSkipSegments: "已批准的跳过片段",
    audioSyncCalibration: "音频同步校准",
    audioVolumeLevel: "音频音量",
    authenticationIsRequiredForThisAction: "此操作需要身份验证。",
    autoCommunity: "自动社区",
    autoSync: "自动同步",
    autoplayMustBeMutedMuted1: "自动播放（必须静音 / muted=1）",
    autoplayNextVideo: "自动播放下一个视频",
    avatarsBadgesChipsVideoCard: "头像、徽章、标签与视频卡片：",
    backToFullEpisode: "返回完整剧集",
    blockedUrl: "被屏蔽的网址",
    browserDoesNotSupportDuetRecording: "浏览器不支持合拍录制",
    canvas2dContextIsUnavailable: "Canvas 2D上下文不可用",
    canvasCapturestreamIsNotSupportedIn: "此网页视图不支持canvas.captureStream",
    cardRescheduledForTomorrow1Day: "卡片已重新安排为明天（1天间隔）。",
    changesSavedSuccessfully: "更改已成功保存！",
    chapterOrSkipMarkerLabelIs: "章节或跳过标记标签为必填项。",
    chapterTitleEGMainDiscussion: "章节标题（例如：主要讨论）",
    checkbox: "复选框",
    chooseOpmlXmlFile: "选择.opml / .xml文件",
    clear: "清除",
    clearMailbox: "清空邮箱",
    clipTitleIsRequired: "片段标题为必填项。",
    clipsHighlightsAreDisabledByThe: "该视频的片段与精彩集锦已被创作者禁用。",
    commentsAreDisabledOnThisVideo: "该视频已关闭评论。",
    communityChaptersSkipMarkers: "社区章节与跳过标记",
    communityCircle: "社区圈子",
    communityContribution: "社区贡献",
    communityHighlights: "社区精彩集锦",
    communityHighlightsAreTurnedOffBy: "该视频的社区精彩集锦已被创作者关闭。",
    communityTrack: "社区音轨",
    compareTwoVideosSideBySide: "并排对比两个视频，可选主时钟同步",
    configureIceStunTurn: "配置ICE STUN TURN",
    contentCategory: "内容分类",
    contentIsLoadedDirectlyFromThe: "内容直接从本地数据库加载。以管理员身份登录可上传视频或填充演示数据。",
    continueOpening: "继续打开",
    continuePlayback: "继续播放",
    continueWatchingSeries: "继续观看系列",
    contribute: "贡献",
    contributeSubtitleAudioDub: "贡献字幕 / 音频配音",
    contributionsAreDisabledForThisVideo: "该视频已禁用贡献。",
    controlOriginal: "对照组（原始）",
    copyHtmlTags: "复制HTML标签",
    copyIframe: "复制Iframe",
    copyJson: "复制JSON",
    copyUrlManuallyFromTheField: "请从输入框中手动复制网址。",
    createFirstClip: "创建第一个片段",
    createYourFavoriteMomentClipFirst: "先创建你最喜欢的精彩时刻片段，让社区投票并制作精彩集锦。",
    creatorCurated: "创作者精选",
    dataExportedToJson: "数据已导出为JSON",
    databaseResetToDemoData: "数据库已重置为演示数据",
    decisionPoint: "决策点",
    defaultAudio: "默认音频",
    defaultEmbedAudioTrack: "默认嵌入音频轨道",
    defaultEmbedSubtitle: "默认嵌入字幕",
    defaultMicrophone: "默认麦克风",
    describeTheContextOrTimestampOf: "描述问题的背景或时间戳……",
    describeThisEpisodeOrSongLyrics: "描述本集或歌曲歌词……",
    destinationDomain: "目标域名",
    devMailbox: "开发者邮箱",
    disableHighlightsTab: "禁用精彩集锦标签",
    documentId: "文档ID",
    documents: "文档",
    downloadQrSvg: "下载二维码SVG",
    dueDate: "到期日期",
    dueNow: "立即到期",
    duplicate: "复制",
    editPlaylist: "编辑播放列表",
    editVocabulary: "编辑词汇",
    embedDisabledRestricted: "嵌入已禁用 / 受限",
    embedUrl: "嵌入网址",
    enableDefaultSubtitles: "启用默认字幕",
    endSec: "结束（秒）",
    enterAValidPinToDisable: "输入有效的个人识别码以禁用应用锁。",
    exampleCyberSakuraEpisode01: "示例：Cyber Sakura Episode 01……",
    exampleEnglishFansub: "示例：English (Fansub)",
    experimentConfigurationSavedAndStarted: "实验配置已保存并启动。",
    exploreRecommended: "探索推荐",
    exported: "已导出：",
    feedIsUnavailable: "动态不可用。",
    feedUrl: "动态网址",
    followYourFavoriteCreatorsSoTheir: "关注你喜欢的创作者，让他们的最新上传出现在“关注”标签页中。",
    formInputsTextControls: "表单输入与文本控件：",
    from: "发件人：",
    gearClicked: "已点击设置",
    goHome: "回首页",
    heightPx: "高度（px）",
    hoverForTooltip: "悬停查看提示",
    iceServerConfigurationPublicStunOptional: "ICE服务器配置（公共STUN与可选TURN）",
    iframeHtmlCode: "Iframe HTML代码",
    importOpml20SubscriptionsWith: "导入订阅清单 2.0订阅（带预览）",
    indexeddbIsNotSupportedInThis: "此环境不支持索引数据库",
    infoNotificationDisplayed: "信息通知已显示！",
    interactiveDrawer: "交互式抽屉",
    interactiveEventsMustHaveBetween2: "互动事件必须有2到4个选项。",
    internetConnectionRestored: "网络连接已恢复！",
    invalidChoice: "无效选项。",
    invalidClipTimeRange: "无效的片段时间范围。",
    invalidDateTimeFormatUseYyyy: "无效的日期/时间格式。请使用YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "无效的事件时间戳。",
    invalidIanaTimezone: "无效的IANA时区。",
    invalidMoodSelection: "无效的氛围选择。",
    invalidOpmlFileOrBlockedBy: "无效的订阅清单文件或被安全检查拦截。",
    invalidSettingsValue: "无效的设置值。",
    invalidUrlFormat: "无效的网址格式",
    jsonCopied: "JSON已复制",
    kurotubeFeaturedHighlights: "库罗视频精选精彩集锦",
    kurotubeFeedRefreshed: "库罗视频动态已刷新！",
    kurotubeMyNotesBookmarks: "库罗视频我的笔记与书签",
    kurotubeNeedsCameraAndMicrophonePermission: "库罗视频需要摄像头和麦克风权限，以便在原视频旁录制你的反应。在你按下录制之前，摄像头不会自动录制。",
    kurotubeShareLink: "库罗视频分享链接",
    kurotubeOriginal60fpsAnimeVideoStreaming: "库罗视频：原创60帧动漫视频流媒体",
    learning: "学习",
    leave: "离开",
    leftPanel: "左侧面板",
    less: "更少",
    lightMode: "浅色模式",
    likedYourCommentHyperbubbleAnalogSynth: "点赞了你的评论：\"Hyperbubble analog synth sounds amazing\"",
    link: "链接：",
    localDbRoleSimulationJsonExport: "本地数据库、角色模拟与JSON导出",
    localVerificationOrPasswordResetEmails: "本地验证或密码重置邮件将显示在这里。",
    m: "米",
    mailboxCleared: "邮箱已清空",
    markerAppliedDirectlyToVideo: "标记已直接应用到视频！",
    markerApprovedMergedIntoVideo: "标记已批准并合并到视频中！",
    masterClockSynced: "主时钟：已同步",
    mastered: "已掌握",
    meaning: "释义",
    mediarecorderIsUnavailableInThisBrowser: "此浏览器中MediaRecorder不可用",
    mentionedYouInACommentTakokuro: "在评论中提到了你：\"@takokuro check out this new 4K 50fps fractal!\"",
    micMuted: "麦克风已静音",
    microphonePermissionDeniedEnableRecordAudio: "麦克风权限被拒绝。请在安卓/浏览器设置中启用RECORD_AUDIO。",
    millisecondSyncCalibration: "毫秒级同步校准",
    moveHighlightDown: "下移精彩集锦",
    moveHighlightUp: "上移精彩集锦",
    myNotesBookmarks: "我的笔记与书签",
    newPlaylistName: "新播放列表名称……",
    nextEp: "下一集",
    nextSlide: "下一张",
    noDefaultSubtitle: "无默认字幕",
    noMatchingVocabularyFound: "没有找到匹配的词汇。",
    noVideoSegmentsToStitch: "没有可拼接的视频片段",
    noVideosInThisCategory: "该分类下没有视频",
    notAuthorizedToApplyWinner: "无权应用获胜者。",
    notAuthorizedToModifyThisExperiment: "无权修改此实验。",
    notAuthorizedToRollBackExperiment: "无权回滚此实验。",
    notesExportedToJsonJson: "笔记已导出为JSON（.json）",
    notesExportedToMarkdownMd: "笔记已导出为标记语言（.md）",
    notesForCreatorOptional: "给创作者的备注（可选）",
    notification: "通知",
    now: "现在",
    oembed10EndpointResponse: "oEmbed 1.0端点响应",
    officialKurotubeChannel: "官方库罗视频频道。",
    onlyAdminAccountsAreAllowedTo: "只有管理员账号可以使用此快速上传功能。",
    onlyScheduledTimeCapsulesCanBe: "只有已安排的时光胶囊可以编辑。",
    onlyTheVideoCreatorCanManage: "只有视频创作者可以管理精彩集锦。",
    onlyTheVideoOwnerCanCreate: "只有视频所有者可以创建A/B实验。",
    onlyTheVideoOwnerCanManage: "只有视频所有者可以管理时间线反应。",
    onlyTheVideoOwnerOrAdmin: "只有视频所有者或管理员可以批准建议。",
    onlyTheVideoOwnerOrAdmin_2: "只有视频所有者或管理员可以管理互动事件。",
    oopsSomethingWentWrong: "哎呀！出了点问题",
    opml20SubscriptionImport: "订阅清单 2.0订阅导入",
    opmlXmlContents: "订阅清单 XML内容",
    options: "选项",
    originalVideo: "原视频",
    pasteOpml20FileContents: "在此粘贴订阅清单 2.0文件内容（例如 <opml version=\"2.0\"><body><outline ... /></body></opml>）",
    personalMarkdownNotesTimestampMarkersSaved: "个人标记语言笔记与时间戳标记已在本地保存并建立搜索索引",
    playAt: "从此处播放",
    playBoth: "同时播放",
    playlistLinkCopied: "播放列表链接已复制！",
    playlistSavedToYourLibrary: "播放列表已保存到你的资料库",
    pleaseSelectATrackFileFirst: "请先选择一个音轨文件。",
    pleaseSignInFirstToReport: "请先登录再举报内容。",
    previewXml: "预览XML",
    previousSlide: "上一张",
    privateFeed: "私密动态",
    privateOrScheduledVideosCannotBe: "私密或已安排的视频无法通过嵌入方式嵌入或分享。",
    proposeNewMarker: "提议新标记",
    publicFeedUrl: "公开动态网址",
    publicModerationApprovedContentOnly: "仅限公开审核通过的内容",
    publishReactionDuet: "发布反应合拍",
    pullDownToRefreshFeed: "下拉刷新动态",
    questionOrPromptTextIsRequired: "问题或提示文字为必填项。",
    reEnableHighlights: "重新启用精彩集锦",
    reaction: "反应",
    reactionDuetNotAllowed: "不允许反应合拍",
    reactionDuetPublishedWithOriginalVideo: "反应合拍已发布，并附原视频署名！",
    reactionDuetStudio: "反应合拍工作室",
    reactionDuetTitle: "反应合拍标题",
    reactions: "反应",
    readingRomaji: "读音 / 罗马音",
    readyToAdd: "准备添加",
    readyToTalk: "准备发言",
    reconnect: "重新连接",
    reedSolomonQrCode: "Reed-Solomon二维码",
    refreshingVideosFromDatabase: "正在从数据库刷新视频……",
    rejectSuggestion: "拒绝建议",
    releaseToRefreshFeed: "松开刷新动态",
    reportContent: "举报内容",
    requestingCameraPermission: "正在请求摄像头权限……",
    resetTheEntireLocalDatabaseAnd: "要重置整个本地数据库并重新加载演示数据吗？",
    restartHere: "从这里重新开始",
    restoreAutomaticSelection: "恢复自动选择",
    retake: "重拍",
    rightPanel: "右侧面板",
    rss20Atom10: "信息聚合 2.0与Atom 1.0动态",
    rssAtomFeedsAreOnlyAvailable: "信息聚合/Atom动态仅适用于公开合集",
    rtcpeerconnectionIsUnavailableInThisWebview: "此网页视图环境中RTCPeerConnection不可用。",
    saveConfiguration: "保存配置",
    savePlaylist: "保存播放列表",
    saveToPlaylist: "保存到播放列表",
    saveVocabularyFromTheVideoPlayer: "从视频播放器保存词汇，用SM-2闪卡练习，并导出你的Anki CSV词库。",
    searchLanguageEnglishIndonesia: "搜索语言（English, Indonesia, 日本語……）",
    searchMyNotes: "搜索我的笔记",
    searchNoteTextBookmarkLabelsOr: "搜索笔记文本、书签标签或视频标题……",
    searchWordReadingMeaning: "搜索单词、读音、释义……",
    selectADocumentToViewJson: "选择一个文档以查看JSON详情。",
    selectAVideoToPlay: "选择一个视频播放",
    selectAnEmailToRead: "选择一封邮件阅读",
    selectAnOpmlFileOrPaste: "请先选择一个订阅清单文件或粘贴订阅清单 XML内容。",
    selectMicrophone: "选择麦克风",
    selectReportReason: "选择举报原因",
    selectRole: "选择角色",
    shareEmbedVideo: "分享与嵌入视频",
    shareLink: "分享链接",
    sharePlaylist: "分享播放列表",
    shareQrEmbed: "分享、二维码与嵌入",
    showAnswer: "显示答案",
    showPlayerControls: "显示播放器控件",
    sideBySide: "并排",
    signInAsOwnerOrAdmin: "以所有者或管理员身份登录以查看建议。",
    signInFirst: "请先登录。",
    signInForStudyMode: "登录以使用学习模式",
    signInToApplyTheExperiment: "登录以应用实验获胜者。",
    signInToChooseABranch: "登录以选择分支或互动测验。",
    signInToConfigure2faAuthenticator: "登录以配置双重验证验证器。",
    signInToConfigureVideoHighlights: "登录以配置视频精彩集锦。",
    signInToCreateAPlaylist: "登录以创建播放列表",
    signInToCreateAndPublish: "登录以创建并发布片段。",
    signInToEditATime: "登录以编辑时光胶囊。",
    signInToEnableAppLock: "登录以启用应用锁。",
    signInToFollowChannels: "登录以关注频道。",
    signInToLikeThisVideo: "登录以点赞此视频。",
    signInToManageAB: "登录以管理A/B实验。",
    signInToPostAComment: "登录以发表评论。",
    signInToReactToComments: "登录以对评论做出反应。",
    signInToRegisterAPasskey: "登录以注册通行密钥。",
    signInToRollBack: "登录以回滚。",
    signInToSaveToWatch: "登录以保存到稍后观看。",
    signInToScheduleATime: "登录以安排时光胶囊。",
    signInToSendDanmaku: "登录以发送弹幕。",
    signInToSendTimelineReactions: "登录以发送时间线反应。",
    signInToSuggestChaptersOr: "登录以建议章节或跳过标记。",
    signInToUpdateExperimentStatus: "登录以更新实验状态。",
    signInToVoteForThe: "登录以投票选出最佳时刻。",
    signInToVoteOnThis: "登录以对此视频氛围投票。",
    signInWithAnActiveAccount: "使用活跃账号登录以发布反应合拍。",
    signInWithAnActiveAccount_2: "使用活跃账号登录以保存学习模式词汇。",
    simulatedVerificationPasswordResetEmails: "模拟的验证与密码重置邮件",
    slider: "滑块",
    sm2Flashcards: "SM-2闪卡",
    sortVocabulary: "排序词汇",
    speaking: "正在发言",
    speakingReleaseToMute: "正在发言（松开静音）",
    splitComparisonView: "分屏对比视图",
    spoilerGuardAheadOfYourWatch: "防剧透护盾：超出你的观看进度（点击显示）",
    startSec: "开始（秒）",
    startAtSpecificTimeT: "从指定时间开始（?t=）",
    startDuetRecording: "开始合拍录制",
    startRecommendedVideosAutomatically: "自动开始推荐视频",
    startSeconds: "开始秒数",
    started4k60fpsPremiereWorldWildlife: "Started 4K 60帧/秒 Premiere: World Wildlife Documentary",
    stopReviewDuet: "停止并查看合拍",
    storageFullWhileAssemblingVideoFree: "组装视频时存储空间已满。请释放本地空间后重试。",
    studyModeStudySm2: "学习模式（学习与SM-2）",
    submitContribution: "提交贡献",
    submitReport: "提交反馈",
    submitTrackContribution: "提交音轨贡献",
    subscribeChannel: "订阅频道",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "字幕捕获词汇与间隔重复闪卡",
    successToast: "成功提示",
    suggestChaptersSkipIntroOutroVote: "建议章节、跳过片头/片尾、投票，或以所有者身份批准",
    suggestionRejected: "建议已拒绝。",
    switchTestAccount: "切换测试账号",
    switchToAdminDemoAccount: "切换到管理员 / 演示账号",
    tabs: "标签页",
    takoMascotKawaiiModernComponents: "章鱼吉祥物与可爱现代组件",
    tapCardToRevealMeaningReading: "点击卡片显示释义、读音与例句",
    targetLanguage: "目标语言",
    technicalDetails: "技术详情",
    theCreatorHasDisabledCommunityContributions: "该视频的创作者已禁用社区贡献。",
    theHighlightsTabIsDisabledFor: "该视频已禁用精彩集锦标签。",
    theOriginalCreatorDisabledReactionDuet: "原创作者已禁用该视频的反应合拍权限。",
    theOriginalVideoCreatorDisabledReaction: "原视频创作者已禁用该视频的反应合拍权限。",
    theVideoOwnerHasDisabledEmbedding: "视频所有者已禁用此内容的嵌入。",
    theVotingPeriodForBestMoments: "该视频最佳时刻的投票期已结束。",
    thisDeviceBrowserDoesNotSupport: "此设备/浏览器不支持WebRTC麦克风输入。",
    thisIsAFriendlyAnimeTooltip: "这是一个友好的动漫提示！",
    thisSideDrawerCanBeUsed: "此侧边抽屉可用于播放列表、稍后观看队列或快捷设置。",
    thisTotpCodeHasAlreadyBeen: "此基于时间的一次性密码验证码已使用过。请等待下一个30秒验证码。",
    thisVideoIsUnavailableForEmbedding: "由于审核状态，此视频无法嵌入。",
    tied: "平局",
    timeCapsuleIsNoLongerIn: "时光胶囊已不再处于已安排状态。",
    timeCapsuleLengthMustBe1500: "时光胶囊长度必须为1500个字符以内。",
    timeCapsuleTextMustBe1: "时光胶囊文本必须为1到1500个字符。",
    timeCapsuleUnlockTimeMustBe: "时光胶囊解锁时间必须在未来。",
    timedOutReadingVideoMetadataOr: "读取视频元数据超时或文件已损坏。",
    timelineReactionsAreDisabledByThe: "时间线反应已被视频所有者禁用。",
    timingSyncNotesTranslationGlossaryOr: "时间同步说明、翻译词汇表或鸣谢……",
    to: "收件人：",
    tokenCode: "令牌代码",
    totpAuthenticatorIsNotActiveOn: "此账号上基于时间的一次性密码验证器未激活。",
    totpCodeOrPasswordVerificationIs: "禁用双重验证需要基于时间的一次性密码验证码或密码验证。",
    trackLabel: "音轨标签",
    trendingTopics: "热门话题",
    trimClipBeforePublishing: "发布前修剪片段",
    tryPickingAnotherCategoryOrReset: "尝试换个分类，或将筛选重置为全部。",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478（可选）",
    unknownLimitedContainerMetadataInBrowser: "未知（浏览器中容器元数据有限）",
    unlockTimeMustBeInThe: "解锁时间必须在未来。",
    unlockingNow: "正在解锁",
    unmatched: "未匹配",
    unrecognizedEncryptedTotpKeyFormat: "无法识别的加密基于时间的一次性密码密钥格式。",
    unsupportedPhotoFormatUsePngJpg: "不支持的照片格式。请使用.png、.jpg、.jpeg、.heic或.gif。",
    unsupportedReactionEmoji: "不支持的反应表情。",
    uploadAudioDubFileMp3Wav: "上传音频配音文件（.mp3、.wav、.ogg、.m4a、.webm）",
    uploadSubtitleFileVttSrtAss: "上传字幕文件（.vtt、.srt、.ass）",
    useHeadphonesEarphonesWhileRecordingSo: "录制时请使用耳机/耳塞，以免原视频声音反馈进你的麦克风。",
    userAvatar: "用户头像",
    usesPublicStunByDefaultFor: "默认使用公共STUN进行点对点连接。如需跨网络严格NAT，请填写你自己的TURN凭证（切勿硬编码在应用中）。",
    validationGoesHere: "验证内容写在这里……",
    verification: "验证",
    verifyAccount: "验证账号",
    video: "视频",
    videoCardClicked: "已点击视频卡片！",
    videoDescriptionSynopsis: "视频描述与简介",
    videoFileCouldNotBeDecoded: "浏览器播放器无法解码视频文件。",
    videoIsUnavailableForHighlightVoting: "该视频无法参与精彩集锦投票。",
    videoIsUnavailableForTimeCapsules: "该视频无法使用时光胶囊。",
    videoLinkQrCode: "视频链接二维码",
    viewAllCategories: "查看全部分类",
    viewerReactionDensityMapOnTimeline: "时间线上的观众反应密度图",
    vocabulary: "词汇",
    vocabularyUpdated: "词汇已更新。",
    voiceRoomAccessDenied: "语音房间访问被拒绝。",
    voteForTopMomentClipsFrom: "为本集的热门时刻片段投票，将其选入精彩集锦。",
    votingClosed: "投票已结束",
    votingOpen: "投票进行中",
    watchNow: "立即观看",
    watchRoomVoiceChat: "观影房间语音聊天",
    widthPx: "宽度（px）",
    word: "单词",
    youDoNotHavePermissionTo: "你无权编辑此时光胶囊。",
    yourAccountIsRestrictedFromVoting: "你的账号被限制投票。",
    yourReportHasBeenSentTo: "你的反馈已发送给库罗视频审核团队。",
    yourStoryPathMap: "你的故事路径地图",
    daySun: "周日",
    dayMon: "周一",
    dayTue: "周二",
    dayWed: "周三",
    dayThu: "周四",
    dayFri: "周五",
    daySat: "周六",
    sleepModeActiveAutoplayPaused: "睡眠模式已激活——自动播放已暂停。",
    loopRecordingEmptyCors: "循环录制为空。请确保视频正在播放且支持跨源资源共享。",
    noEffect: "无效果",
    kuroHud: "库罗HUD",
    sakuraFrame: "樱花边框",
    studioVignette: "工作室暗角",
    calculating: "正在计算……",
    fileWord: "文件",
    msg_28Days: "28天",
    welcomeYourCommunity: "欢迎你的社区",
    inviteFollowersToStartADiscussion: "邀请粉丝发布一条现成的工作室欢迎消息，开始讨论。",
    useTemplate: "使用模板",
    pinFeaturedPost: "置顶精选帖子",
    highlightReleaseSchedulesOrYourLatest: "在社区动态最顶部高亮显示发布计划或你的最新投票。",
    managePin: "管理置顶",
    growYourCommunity: "壮大你的社区",
    inviteMoreFansToJoinBy: "分享你的频道社区中心链接，邀请更多粉丝加入。",
    publicCreatorOnly: "公开 • 仅创作者",
    creatorOnlyPostsModeActive: "仅创作者发帖模式已激活",
    creatorOnly: "仅创作者",
    myPosts: "我的帖子",
    saveModerationSettings: "保存审核设置",
    promoteToModerator: "提升为管理员",
    memberMutedFor15Minutes: "成员已禁言15分钟。",
    mute15Minutes: "禁言15分钟",
    notFound: "未找到",
    noNotifications: "没有通知",
    tapToExpand: "点击展开",
    mentionMessageCollapsedTapToShow: "提及（@）消息已折叠——点击显示",
    kidsProfile: "+ 儿童资料",
    darkDefault: "深色（默认）",
    light: "浅色",
    amoledPureBlack: "AMOLED纯黑",
    highContrastWcagAaa: "高对比度（WCAG AAA）",
    fullAnimations: "完整动效",
    reducedMotion: "减少动效",
    offNoTransitions: "关闭（无过渡）",
    msg_56pxLarge: "56px（大）",
    comfortableDefault: "舒适（默认）",
    shortcutGuide: "快捷键\"？\"指南",
    smooth60fps: "流畅60帧",
    batterySaver: "省电模式",
    maxQuality: "最高画质",
    quietHoursOff: "免打扰时间：关闭",
    viewer: "观众",
    incognitoOff: "无痕模式关闭",
    msg_2faTotpPasskeysAppLockPin: "双重验证/基于时间的一次性密码、通行密钥、应用锁个人识别码与会话",
    preferNotToSay: "不愿透露",
    apply: "应用",
    thatNicknameIsReservedOrDisallowed: "该昵称已被保留或不允许使用。",
    saveAvatar: "保存头像",
    month: "月",
    standby: "待机",
    deviceSettings: "设备设置",
    disabledAll: "全部禁用",
    highBetterQualityClearerImages: "高（画质更好、图像更清晰）",
    autoRecommended: "自动（推荐）",
    adjustsToGiveYouTheBest: "根据你的条件调整，以提供最佳体验",
    higherPictureQuality: "更高画质",
    usesMoreData: "使用更多流量",
    dataSaver: "省流量",
    lowerPictureQuality: "更低画质",
    higherAudioQuality: "更高音质",
    availableForSomeVideosWithKurotube: "部分视频可与库罗视频高级版一起使用。使用更多流量。",
    usesLessData: "使用更少流量",
    enableAutoPlay: "启用自动播放",
    autoPlayOnWiFiData: "在无线网络/免费流量/移动网络上自动播放",
    default: "默认",
    browserPictureInPictureApiIs: "此浏览器上浏览器画中画应用程序接口不可用；备用迷你播放器保持激活。",
    standardMode: "标准模式",
    autoBalanceVolumeBetweenDifferentVideos: "自动平衡不同视频之间的音量",
    highDynamicMode: "高动态模式",
    retainMoreSoundDetailsButVolume: "保留更多声音细节，但音量较小",
    downloadVideosToSdCardNo: "将视频下载到SD卡（此设备上未检测到可移动SD卡）",
    supporterRanksTierBadges: "支持者等级与段位徽章",
    activeViewersBuildChannelLoyaltyPoints: "活跃观众在库罗视频直播期间积累频道忠诚度积分，以登上顶级支持者榜单并展示频道段位徽章。关闭后将隐藏你在榜单上的排名并禁用段位徽章。",
    liveWatchExpBonus: "直播观看经验加成",
    yourKurotubeAccountSteadilyEarnsBonus: "你的库罗视频账号在积极观看正在进行的直播时会稳定获得额外经验。",
    liveGiftStickerHighlights: "直播礼物与贴纸高亮",
    animatedStickerMilestonesAndKurocoinSupport: "直播期间赠送的动画贴纸里程碑和库罗币支持礼物将作为高亮通知显示在直播聊天动态中。",
    copyDiagnosticInfo: "复制诊断信息",
    submitFeedback: "提交反馈",
    notYetCertified: "尚未认证",
    msg_15Minutes: "15分钟",
    msg_30Minutes: "30分钟",
    msg_60Minutes: "60分钟",
    msg_120Minutes: "120分钟",
    postUnpinned: "帖子已取消置顶。",
    readMore: "……阅读更多",
    postPublishedSuccessfully: "帖子已成功发布！",
    showSceneStrip: "显示场景条",
    controlA: "对照组（A）",
    variantB: "变体B",
    variantC: "变体C",
    aBExperimentDraftSaved: "A/B实验草稿已保存。",
    addVariantC: "+ 添加变体C",
    optionAExploreNorthCorridor: "选项A——探索北走廊",
    optionBReturnToMainDeck: "选项B——返回主甲板",
    startingPreFlightQa: "正在启动发布前质检……",
    startPreFlightQa: "开始发布前质检",
    allChecksPassedWithNoWarnings: "全部检查通过，无警告",
    requiresAudioDecodeVideoMetadata: "需要音频解码+视频元数据",
    totalViews: "总观看量",
    avgWatchTime: "平均观看时长",
    interactionsReactions: "互动与反应",
    channelFollowers: "频道粉丝",
    trafficSources: "流量来源",
    viewerDevices: "观众设备",
    estimatedRegionCountryLocale: "预估地区 / 国家（区域设置）",
    submitAppealRequest: "提交申诉请求",
    showMore: "显示更多",
    anyoneCanSearchForAndView: "任何人都可以搜索并查看",
    anyoneWithTheLinkCanView: "任何拥有链接的人都可以查看",
    onlyYouAndPeopleYouChoose: "只有你和你选择的人可以查看",
    pickADateAndTimeTo: "选择日期和时间，将你的视频公开或首播",
    private: "私密",
    createAdd: "创建并添加",
    webhookPaused: "网络钩子已暂停。",
    deliveryAttemptedAndLoggedCheckEndpoint: "已尝试投递并记录（如果状态为重试，请检查端点跨源资源共享/服务器）。",
    usageTester: "用量与测试员",
    documentation: "文档",
    neverUsed: "从未使用",
    enable: "启用",
    sendRequest: "发送请求",
    localAudioReady: "本地音频已就绪",
    cameraUnavailable: "摄像头不可用",
    less_2: "更少",
    notMadeForKids: "并非专为儿童制作",
    practiceMode: "练习模式",
    holdRiskyChatMessagesForReview: "保留有风险的聊天消息以供审核",
    showTopFansLeaderboardDuringLive: "直播期间显示顶级粉丝排行榜",
    grantWatchTimeExpToViewers: "向观众授予观看时长经验",
    showLiveMilestoneCelebrations: "显示直播里程碑庆祝",
    permissionRequired: "需要权限",
    reviewContributions: "审核贡献",
    commentsDanmaku: "评论与弹幕",
    communityPosts: "社区帖子",
    hideComment: "隐藏评论",
    hideDanmaku: "隐藏弹幕",
    attachImageOptional: "附加图片（可选）",
    shortsVideo: "短视频",
    manageContent: "管理内容",
    retentionViewsPerformance: "留存、观看量与表现",
    uploadQueue: "上传队列",
    chunkedMultiPartUploads: "分块与多部分上传",
    premiereSchedule: "首播计划",
    configureCountdownWaitingRoom: "配置倒计时与等候室",
    statusAppeals: "状态与申诉",
    policyAccountReviews: "政策与账号审核",
    deviceAudio: "设备音频",
    addSound: "添加声音",
    startShortsRecording: "开始短视频录制",
    heldWiFiOnlyUploadIs: "已保留（数据节省设置中已启用仅无线网络上传）",
    auto169HdRatioDetection: "自动（16:9高清 / 比例检测）",
    selectVideosToUpload: "选择要上传的视频",
    recommendedForRegularVideosAutoShorts: "推荐用于常规视频与自动短视频",
    publishedDirectlyToTheKurotubeShorts: "直接发布到库罗视频短视频动态",
    groupSequentialEpisodesP1P2Etc: "分组连续剧集（P1、P2等）",
    watchRelatedEpisode: "观看相关剧集",
    aiDisclosure: "人工智能披露",
    tags: "标签",
    includesPaidPromotion: "包含付费推广",
    uploadSubtitlesOrAutoGenerate: "上传字幕或自动生成",
    manageMultiLanguageDubbing: "管理多语言配音",
    manageVideoVersions: "管理视频版本",
    thumbnailsPerLanguage: "每种语言的缩略图",
    manageVideoChapters: "管理视频章节",
    passedAllPreFlightQaChecks: "已通过全部发布前质检检查",
    xRayCardAdded: "X光卡片已添加。",
    addNewXRayCard: "添加新X光卡片",
    addXRayCard: "添加X光卡片",
    suggestionSubmittedForCommunityVotingOwner: "建议已提交，供社区投票与所有者批准。",
    labelEGAnimeIntroEnd: "标签（例如：动漫片头 / 片尾字幕）",
    pending: "待处理",
    removedFromPlaylist: "已从播放列表移除",
    linkQr: "链接与二维码",
    embed: "嵌入",
    signInToSaveStudyVocabulary: "登录以保存学习词汇。",
    captureVocabularyLoopLine: "捕获词汇与循环台词",
    saveVocabularyStudyMode: "保存词汇（学习模式）",
    moment: "时刻",
    closeVocabularyForm: "关闭词汇表单",
    loopThisLine: "循环此行",
    repeatSegment: "重复片段",
    loopActive: "循环已激活",
    loopLine: "循环台词",
    tapAWordFromTheActive: "点击当前字幕中的一个单词或直接编辑：",
    wordPhrase: "单词 / 短语",
    eGNakama: "例如 ありがとう / nakama……",
    readingOptional: "读音（可选）",
    eGArigatou: "例如 arigatou",
    meaningTranslation: "释义 / 翻译",
    eGThankYou: "例如谢谢",
    additionalNotesOptional: "补充备注（可选）",
    usageContextOrGrammarNotes: "用法背景或语法备注……",
    openStudy: "打开 /study",
    saveToFlashcards: "保存到闪卡",
    signInToUseWatchLater: "登录以使用稍后观看",
    videoLinkCopiedToClipboard: "视频链接已复制到剪贴板！",
    unableToCopyLink: "无法复制链接",
    videoHiddenFromYourRecommendations: "视频已从你的推荐中隐藏",
    reportVideo: "举报视频",
    study: "学习",
    joinVoice: "加入语音",
    holdPttOrVKey: "按住PTT（或V键）",
    micActive: "麦克风已激活",
    listen: "收听",
    copyOrderNo: "复制订单号",
    demoBadgeHidden: "“演示”徽章已隐藏。",
    startingDemoDataGeneration: "正在开始演示数据生成……",
    seeder: "填充器",
    gamification: "游戏化",
    allStatuses: "全部状态",
    video_2: "视频",
    removedVideo: "已移除的视频",
    accountBanned: "账号已被封禁。",
    info: "信息",
    warning: "警告",
    thankYouForSupportingThisWeek: "谢谢你支持本周的特别剧集发布！请在视频与短视频标签页中留意幕后花絮。",
    msg_2HoursAgo: "2小时前",
    openAnimationCollection1BigBuck: "开放动画合集 #1 — Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "开放动画合集 #2 — Sintel 4K 奇幻",
    openAnimationCollection3CaminandesLlamigos: "开放动画合集 #3 — Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "开放动画合集 #4 — Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 帧/秒 Fast Motion Vertical Test — High Frame Precision",
    msg_482k: "48.2K",
    msg_120FpsExtremeActionSlowMotion: "120 帧/秒 Extreme Action — Slow Motion Clarity",
    msg_317k: "31.7K",
    msg_3DaysAgo: "3天前",
    verticalOceanWavesHdTropicalScenery: "Vertical Ocean Waves — 高清 Tropical Scenery",
    msg_194k: "19.4K",
    msg_6DaysAgo: "6天前",
    polls: "投票",
    writeAPostOrDiscussionFor: "为此频道写帖子或讨论……",
    joinCircle: "加入圈子",
    sendAMessageToTheChat: "向聊天室发送消息……",
    joinCircleToSendMessages: "加入圈子以发送消息",
    rsvpConfirmed: "RSVP已确认！",
    watchPartyReminderEnabled: "观影派对提醒已启用！",
    wiFiCellular: "无线网络与蜂窝网络",
    popularTopics: "热门话题",
    yourFeedbackHasBeenNotedTo: "你的反馈已记录，用于改进本指南。",
    copySteps: "复制步骤",
    collapseAllSteps: "折叠全部步骤",
    kurowrappedCardDownloaded: "库罗年度回顾卡片已下载！",
    memoryCardDownloaded: "回忆卡片已下载。",
    clips: "片段",
    badges: "徽章",
    tapArrowsToBrowseOtherDates: "点击箭头浏览其他日期",
    allActive: "全部活跃",
    archive: "存档",
    personal: "个人",
    directChat: "私聊",
    unarchived: "已取消存档。",
    notes: "笔记",
    note: "备注",
    importantPriority: "重要与优先",
    readyToPreview: "准备预览",
    buildDigest: "生成摘要",
    newVideoAlertsFromChannelsYou: "你关注的频道的新视频提醒、评论回复和互动将实时显示在这里。",
    setPriority: "设置优先级",
    markAsRead: "标记为已读",
    markChannelPriority: "标记频道优先",
    unlockPrivateVault: "解锁私密保险库",
    offItemsRemainInThisVault: "关闭：项目保留在此保险库列表中，但在主动态中保持可见。",
    vaultQuickHideDisabled: "保险库快速隐藏已禁用",
    wellbeing: "身心健康",
    lockedByAppLockPin: "已被应用锁个人识别码锁定",
    playVideo: "播放视频",
    pauseShort: "暂停短视频",
    youGuest: "你（访客）",
    noShortsVideos916Yet: "暂无短视频（9:16）",
    resetFiltersToGetBackTo: "重置筛选，继续畅享全部库罗视频短视频。",
    sendFeedback: "发送反馈",
    masterClockFree: "主时钟：自由",
    content: "内容",
    premiere: "首播",
    appeals: "申诉",
    allDueCardsCompleted: "全部到期卡片已完成！",
    theSm2AlgorithmHasScheduled: "SM-2算法已根据你的掌握程度安排下一次复习。",
    again: "再来一次",
    msg_1Day: "1天",
    hard: "困难",
    good: "良好",
    easy: "简单",
    msg_1TokensColors: "1. 令牌与配色",
    msg_2TypographyKurofont: "2. 字体（库罗字体）",
    msg_3TakoMascot6Poses: "3. 章鱼吉祥物（6个姿势）",
    msg_426SvgIconSet: "4. 26个SVG图标集",
    msg_5BaseUiComponents: "5. 基础界面组件",
    darkMode: "深色模式",
    sensorReady: "传感器已就绪",
    network: "网络",
    power: "电源",
    bedtimeModeActiveNow: "就寝模式现已激活",
    enableBedtimeModeNowTestUi: "立即启用就寝模式（测试界面变暗）",
    kidsProfileAvailable: "儿童资料可用",
    sendRecoveryLink: "发送恢复链接",
    saveNewPassword: "保存新密码",
    passwordReset: "密码重置",
    localAccountPasswordResetRequestClick: "本地账号密码重置请求。点击下方按钮重置你的密码。",
    experimentConfigurationSaved: "实验配置已保存。",
    videoTitleAndThumbnailRestoredTo: "视频标题和缩略图已恢复到实验前基线。",
    newTrackContributionPendingReview: "新音轨贡献待审核",
    trackContributionRejected: "音轨贡献已拒绝",
    trackContributionApproved50Exp: "音轨贡献已批准！（+50经验）",
    channelNotFound: "未找到频道。",
    privateOrUnlistedPlaylistsAreNot: "私密或不公开的播放列表不会通过公开动态公开。",
    kurotubePlaylist: "库罗视频播放列表",
    channelNotFoundInLocalKurotube: "本地库罗视频目录中未找到频道。",
    alreadySubscribed: "已订阅。",
    signInToImportOpmlSubscriptions: "登录以导入订阅清单订阅。",
    simulatedTemporaryFailureWhileWritingSubscription: "写入订阅时出现模拟临时失败。",
    channelIsNoLongerAvailable: "频道已不再可用。",
    failedToSubscribeToThisChannel: "订阅此频道失败。",
    dailyCheckIn: "每日签到",
    missionRewardClaim: "任务奖励领取",
    highlightVote: "精彩集锦投票",
    msg_127001Local2fa: "127.0.0.1（本地 + 双重验证）",
    verifyYourKurotubeAccount: "验证你的库罗视频账号",
    ifTheEmailIsRegisteredA: "如果该邮箱已注册，重置链接已发送到你的收件箱（请查看/dev/mailbox）。",
    resetYourKurotubePassword: "重置你的库罗视频密码",
    passwordResetLinkHasBeenSent: "密码重置链接已发送到/dev/mailbox！",
    autoSummaryHighQualityAnimeAnd: "自动摘要：由库罗视频呈现的高质量动漫与游戏内容。",
    usernameMustBe330Characters: "用户名必须为3-30个字符（小写字母、数字、_、.、-）",
    invalidEmailFormat: "无效的邮箱格式",
    videoTitleCannotBeEmpty: "视频标题不能为空",
    videoTitleMax100Characters: "视频标题最多100个字符",
    commentCannotBeEmpty: "评论不能为空",
    commentMax2000Characters: "评论最多2,000个字符",
    clipTitleIsRequired_2: "片段标题为必填项",
    clipDurationMustBeBetween5: "片段时长必须在5到60秒之间",
    seriesTitleIsRequired: "系列标题为必填项",
    seasonTitleIsRequired: "季标题为必填项",
    episodeTitleAndVideoReferenceAre: "剧集标题和视频引用为必填项",
    invalidWatchlistStatus: "无效的观看列表状态",
    seriesRatingMustBeBetween1: "系列评分必须在1到10之间",
    releaseScheduleMustHaveATitle: "发布计划必须有标题和有效的UTC ISO时间",
    subtitleAudioContributionDataIsIncomplete: "字幕/音频贡献数据不完整",
    contributionRequestMustIncludeVideoType: "贡献请求必须包含视频、类型和语言",
    interactiveEventMustHaveAPrompt: "互动事件必须有提示和2-4个选项",
    invalidTimelineReactionEmojiOrTimestamp: "无效的时间线反应表情或时间戳",
    securityAuditLogRequiresUidAction: "安全审计日志需要uid、操作和摘要。",
    sensitiveDataCannotBeStoredIn: "敏感数据不能存储在审计日志中。",
    mfaCredentialsRequireOwnerUid: "多因素凭证需要所有者uid。",
    mfaSecretsPinsOrRecoveryCodes: "多因素密钥、个人识别码或恢复代码不得以明文存储。",
    invalidSpoilerProgress: "无效的剧透进度。",
    xRayCardRequiresVideoidAnd: "X光卡片需要videoId和标题。",
    xRayCardTimeRangeMust: "X光卡片时间范围必须满足0 <= startSec < endSec。",
    xRaySuggestionRequiresATitle: "X光建议需要标题。",
    invalidXRaySuggestionCategory: "无效的X光建议分类。",
    invalidXRaySuggestionTimeRange: "无效的X光建议时间范围。",
    vocabularyEntryRequiresAWordAnd: "词汇条目需要单词和视频引用。",
    invalidVocabularyTimestamp: "无效的词汇时间戳。",
    sm2StudyCardMustLink: "SM-2学习卡片必须关联一个词汇条目。",
    sm2EaseFactorMinimumIs: "SM-2易度因子最小值为1.3。",
    invalidSm2Interval: "无效的SM-2间隔。",
    invalidPrivateVaultStructure: "无效的私密保险库结构。",
    timeCapsuleRequiresVideoAuthorUnlock: "时光胶囊需要视频、作者、解锁时间和时区。",
    timeCapsuleContentMustBe1: "时光胶囊内容必须为1到1500个字符。",
    invalidTimeCapsuleUnlockTimeFormat: "无效的时光胶囊解锁时间格式。",
    invalidWatchRoomVoiceParticipantData: "无效的观影房间语音参与者数据。",
    incompleteWebrtcSignal: "不完整的WebRTC信号。",
    aBExperimentRequiresAtLeast: "A/B实验至少需要2个变体和一个视频引用。",
    maximum3ThumbnailVariantsAnd2: "每个A/B实验最多3个缩略图变体和2个标题变体。",
    invalidABExperimentTelemetry: "无效的A/B实验遥测。",
    invalidABEventType: "无效的A/B事件类型。",
    invalidCommunityHighlightVote: "无效的社区精彩集锦投票。",
    invalidVideoHighlightConfiguration: "无效的视频精彩集锦配置。",
    invalidHighlightMode: "无效的精彩集锦模式。",
    invalidPreFlightQaReport: "无效的发布前质检报告。",
    settingsDocumentRequiresUidAndGroupid: "设置文档需要uid和groupId。",
    unsupportedSettingsSchemaVersion: "不支持的设置架构版本。",
    feedbackCategoryIsRequired: "反馈分类为必填项。",
    feedbackMessageMustBeBetween5: "反馈消息必须在5到4000个字符之间。",
    kurotubeSecurity: "库罗视频安全",
    newDeviceLoginDetected: "检测到新设备登录",
    totp2faAuthenticatorEnabledOnAccount: "账号上已启用基于时间的一次性密码双重验证验证器。",
    totp2faAuthenticatorDisabled: "基于时间的一次性密码双重验证验证器已禁用。",
    totpChallengeVerifiedSuccessfully: "基于时间的一次性密码验证已成功通过。",
    msg_10NewSingleUseRecoveryCodes: "已生成10个新的一次性恢复代码。",
    invalidOrAlreadyUsedRecoveryCode: "无效或已使用过的恢复代码。",
    webauthnPasskeyVerificationSucceeded: "网络验证通行密钥验证成功。",
    passkeyRemovedFromAccount: "通行密钥已从账号中移除。",
    appLockDisabled: "应用锁已禁用。",
    appLockUnlockedWithPin: "应用锁已用个人识别码解锁。",
    appLockPinAttemptFailed: "应用锁个人识别码尝试失败。",
    directMessage: "私信",
    image: "[图片]",
    messageDeleted: "消息已删除",
    dynamicsPost: "动态帖子",
    postComment: "帖子评论",
    casualHangoutForCircleMembers: "圈子成员的休闲聚会",
    episodeTheoriesLoreRecommendations: "剧集理论、背景设定与推荐",
    yourCircleMembershipRequestHasBeen: "你的圈子成员资格申请已通过。",
    circleRoomMessage: "圈子房间消息",
    messageDeletedByModerator: "消息已被管理员删除",
    messageRemovedByModerator: "消息已被管理员移除",
    kurotubeModeration: "库罗视频审核",
    accountWarning: "账号警告",
    accountSuspended: "账号已暂停",
    kurotubeAppealsTeam: "库罗视频申诉团队",
    appealRejected: "申诉已拒绝",
    timeCapsule: "时光胶囊",
    timeCapsuleUnlocked: "时光胶囊已解锁",
    videoWasRemovedOrHiddenBy: "视频在胶囊解锁前已被审核移除或隐藏。",
    videoCommentsWereDisabledByThe: "视频评论在解锁时间到达时已被创作者禁用。",
    timelineReactions: "时间线反应",
    directMessage_2: "私信",
    videoReaction: "视频反应",
    videoComment: "视频评论",
    commentReaction: "评论反应",
    videosSavedToWatchLater: "视频已保存到稍后观看。",
    signInToJoinWatchRoom: "登录以加入观影房间语音聊天。",
    yourAccountIsRestrictedFromAccessing: "你的账号被限制访问语音聊天。",
    thisPrivateCircleWatchPartyRoom: "此私密圈子观影派对房间仅圈子成员可访问。",
    approvedByOwner: "已由所有者批准。",
    xmlDocumentsWithExternalDoctypeEntity: "带有外部DOCTYPE/ENTITY的XML文档出于安全原因被拒绝（XXE防护）。",
    unsafeXmlurl: "不安全的xmlUrl。",
    unsafeHtmlurl: "不安全的htmlUrl。",
    unrecognizedFileFormatUseAValid: "无法识别的文件格式。请使用有效的JSON或订阅清单文件。",
  },
};
