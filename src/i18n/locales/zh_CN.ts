import type { en } from './en';

export const zh: typeof en = {
  common: {
    appName: '黑管',
    tagline: '现代视频流媒体平台',
    searchPlaceholder: '搜索 黑管',
    upload: '上传',
    notifications: '通知',
    profile: '个人资料',
    login: '登录',
    logout: '退出登录',
    guest: '访客',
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
    errorDesc: '抱歉，发生系统错误。请稍后再试。',
    backToHome: '返回首页',
    pageNotFound: '页面未找到',
    pageNotFoundDesc: '黑 把整个海洋深处都找遍了，还是没找到这个页面 :(',
    viewAll: '查看全部',
  },
  nav: {
    home: '首页',
    shorts: '短视频',
    subscriptions: '关注',
    profile: '我的',
    history: '历史记录',
    playlists: '播放列表',
    watchLater: '稍后观看',
    likedVideos: '喜欢的视频',
    wallet: '虚拟金币钱包',
    rewards: '黑 奖励',
    shop: '黑 商店',
    helpCenter: '帮助中心',
    styleGuide: '样式指南（开发）',
  },
  kuroCoin: {
    title: '黑管 虚拟金币',
    totalCoins: '虚拟金币余额',
    coinRate: '仅虚拟 • 无真实货币价值',
    withdrawal: '黑 商店',
    withdrawableBalance: '累计获得',
    balanceUnderReview: '累计花费',
    monthlyDetails: '每月金币与 经验值 明细',
    income: '获得',
    expenditure: '花费',
    viewAllMonths: '查看所有月份',
    noRecords: '本期间暂无金币或 经验值 活动记录。',
    buyCoins: '每日签到与任务',
    topUp: '赚取金币',
    exchangeRateNote: '黑币 100% 为虚拟货币。可通过观看时长、评论、每日签到、任务和创作者互动获得——无真实货币支付或提现。',
    withdrawalNotice: '在 黑 商店使用虚拟金币购买头像框、弹幕样式、贴纸包和 黑 吉祥物服装。',
  },
  header: {
    searchAria: '搜索栏',
    uploadTooltip: '上传新视频',
    notificationsTooltip: '动态通知',
    mascotTooltip: '你好！我是 黑，黑管 官方吉祥物！',
    mascotAnimationToggle: '吉祥物动画',
    voiceListening: '正在聆听...',
    voiceListeningPlaceholder: '正在聆听...现在请说话',
    voiceSearchStart: '开始语音搜索',
    voiceSearchStop: '停止语音搜索',
    voiceSearchNoMatch: '无法识别语音。请重试。',
    voiceSearchPermissionDenied: '语音搜索需要麦克风权限。',
    voiceSearchUnavailable: '此设备不支持语音搜索。',
  },
  home: {
    heroTitle: '欢迎来到 黑管！',
    heroSubtitle: '免费视频上传平台，以最高 240 FPS 的惊艳画质和现代视觉主题观看原创视频。',
    exploreBtn: '探索内容',
    featuredTitle: '精选视频',
    latestUploads: '最新上传',
    categoryAll: '全部',
    categoryAnime: '动漫 音乐视频',
    categoryGaming: '游戏与攻略',
    categoryMusic: '翻唱与混音',
    categoryTutorial: '动画教程',
    categoryVlog: '宅文化 视频博客',
  },
  stages: {
    stage1: '第 1 阶段：基础与设计系统（进行中）',
    stage2: '第 2 阶段：视频播放器与观看页面',
    stage3: '第 3 阶段：高级搜索与筛选',
    stage4: '第 4 阶段：竖屏 60FPS 黑短视频',
    stage5: '第 5 阶段：历史记录、播放列表与收藏',
    stage6: '第 6 阶段：关注与频道',
    stage7: '第 7 阶段：身份验证与用户账号',
    stage8: '第 8 阶段：创作者工作室与视频管理',
    stage9: '第 9 阶段：视频上传与处理流水线',
    stage10: '第 10 阶段：评论、弹幕与互动',
    stage11: '第 11 阶段：自动 人工智能 智能字幕',
    stage12: '第 12 阶段：创作者金币与打赏',
    stage13: '第 13 阶段：离线缓存与同步模式',
  },
  styleguide: {
    title: '黑管 设计系统与令牌展示',
    subtitle: '全面展示设计令牌、排版、自定义 SVG 图标集和基础 用户界面 组件。',
    colorsSection: '1. 配色与主题令牌',
    typographySection: '2. 排版与 黑字体',
    mascotSection: '3. 黑 吉祥物（迷你蓝色章鱼）6 种表情',
    iconsSection: '4. 自定义 SVG 图标集（26 个带微动画的图标）',
    componentsSection: '5. 可复用的基础 用户界面 组件',
  },
};

export const enNative = {
  appName: "黑管",
  mascotLogoDesc: "黑管 标志",
  errorLoadTitle: "页面加载失败",
  errorLoadFallback: "黑管 加载界面时出错。请点击下方按钮重试。",
  actionRetry: "重新加载",
  bootFailedTitle: "黑管 启动失败",
  bootReload: "重新加载",
  shareTitle: "分享",
  voicePermissionDenied: "麦克风权限被拒绝",
  voiceNoMatch: "无语音匹配",
  voiceTimeout: "语音超时",
  voiceAudioError: "录音错误",
  voiceNetworkError: "网络错误",
  voiceUnknownError: "语音错误 {error}",
  voiceRecognizerUnavailable: "语音识别不可用",
  voiceStartFailed: "语音识别器启动失败",
  chooserAll: "选择文件（视频、照片、音频、文档）",
  chooserVideoOrImage: "选择视频或图片",
  chooserVideo: "选择视频",
  chooserAudio: "选择音频文件",
  chooserSubtitle: "选择字幕文件",
  chooserImage: "选择图片 / 动图",
  chooserFile: "选择文件",
  assetMissingError: "在资源中未找到打包的 index.html。",
  appLoadErrorPrefix: "应用加载失败：{detail}",
  appUnresponsiveError: "应用内容无响应。",
  rendererStoppedError: "网页视图 渲染器意外停止。",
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
      "title": "大兔子邦尼 4K 60FPS — 布兰德 开放电影展示 [超高清]",
      "timestamp": "2 小时前"
    },
    "v2": {
      "title": "高速运动测试 240 FPS 原生 — 高帧率清晰度测试",
      "timestamp": "5 小时前"
    },
    "v3": {
      "title": "辛特尔 4K 大师版 — 开放奇幻短片 [60FPS]",
      "timestamp": "1 天前"
    },
    "v4": {
      "title": "卡米南德斯：小羊驼朋友 — 巴塔哥尼亚喜剧动画 [1080p]",
      "timestamp": "2 天前"
    },
    "v5": {
      "title": "古典管弦乐交响曲 — HD 录音室交响音乐会",
      "timestamp": "3 天前"
    },
    "v6": {
      "title": "海洋（Video.js 示例）— 深海海洋生物探索 HD",
      "timestamp": "4 天前"
    },
    "v7": {
      "title": "春天 — 山地奇幻动画短片 [4K]",
      "timestamp": "5 天前"
    },
    "v8": {
      "title": "国际空间站之旅超高清 [4K 50FPS NASA]",
      "timestamp": "1 周前"
    },
    "v9": {
      "title": "钢铁之泪 4K — 电影级科幻 VFX 制作 [60FPS]",
      "timestamp": "1 周前"
    },
    "h1": {
      "title": "辛特尔 4K 大师版 — 开放动画长片与关键场景",
      "timestamp": "2 天前",
      "description": "官方开源奇幻动画电影，以 4K 呈现并支持多语言字幕。",
      "likesFormatted": "28.4千"
    },
    "h2": {
      "title": "大兔子邦尼 4K 60FPS — 伦德沃克斯 工作室 特别版",
      "timestamp": "昨天",
      "description": "用于 黑管 播放基准测试的 4K 60FPS 开源动画短片。",
      "likesFormatted": "42.1千"
    },
    "h3": {
      "title": "春天 — 山地序幕与体积光",
      "timestamp": "4 天前",
      "description": "以雾气弥漫的山间为背景、带有电影级体积光的诗意动画短片。",
      "likesFormatted": "9.8千"
    },
    "h4": {
      "title": "高速运动测试 240 FPS 原生 — 高帧率展示",
      "timestamp": "2 小时前",
      "description": "用于检查帧流畅度和播放器响应速度的原生 240 FPS 技术运动测试。",
      "likesFormatted": "31.2千"
    },
    "bv1": {
      "title": "黑管 工作室 原创 — 大兔子邦尼 4K 60FPS",
      "timestamp": "22 小时前",
      "description": "开源 4K 60FPS 动画展示。",
      "likesFormatted": "24.6千"
    },
    "bv2": {
      "title": "希比基音效工坊 — 录音室大师交响音乐会 HD",
      "timestamp": "7 天前",
      "description": "拥有清澈录音室音质的管弦乐音乐表演。",
      "likesFormatted": "41.0千"
    },
    "bv3": {
      "title": "幕后花絮：卡米南德斯绑定与动画工作流程",
      "timestamp": "10-28",
      "description": "开放式 3D 角色绑定、灯光与合成解析。",
      "likesFormatted": "8.2千"
    },
    "bv4": {
      "title": "黄昏氛围与原声录音室休闲时光",
      "timestamp": "10-20",
      "description": "音质清澈、适合学习和工作的舒缓原声音乐。",
      "likesFormatted": "53.9千"
    },
    "bv5": {
      "title": "钢铁之泪 4K — 科幻与 VFX 合成解析",
      "timestamp": "10-12",
      "description": "以 4K 分辨率呈现的开放科幻 VFX 电影制作展示。",
      "likesFormatted": "14.1千"
    },
    "bv6": {
      "title": "开放电影档案：大象之梦 1080p 重制版",
      "timestamp": "09-30",
      "description": "以 HD 分辨率呈现的经典 布兰德基金会 开源电影项目。",
      "likesFormatted": "4.7千"
    },
    "bv7": {
      "title": "国际空间站之旅超高清 [4K 50FPS]",
      "timestamp": "09-15",
      "description": "来自地球轨道的官方 NASA 4K 50FPS 纪录片画面。",
      "likesFormatted": "67.3千"
    },
    "bv8": {
      "title": "海豚与珊瑚礁 — 远洋纪录片",
      "timestamp": "昨天",
      "description": "画质清晰的 HD 海洋野生动物画面。",
      "likesFormatted": "310"
    },
    "bv9": {
      "title": "极地冰川探险与冰雪景观",
      "timestamp": "08-20",
      "description": "关于冰川景观与极地气候动态的纪录片。",
      "likesFormatted": "1.9千"
    },
    "bv10": {
      "title": "海洋与黄昏海岸 — 视觉放松合集",
      "timestamp": "06-10",
      "description": "以 HD 分辨率呈现的海浪与宁静海岸风光。",
      "likesFormatted": "38.5千"
    },
    "cv1": {
      "title": "开放动画合集 #1 — 大兔子邦尼 4K",
      "timestamp": "1 年前",
      "description": "开放许可的 4K 60FPS 动画档案。",
      "likesFormatted": "142"
    },
    "cv2": {
      "title": "开放动画合集 #2 — 辛特尔 4K 奇幻",
      "timestamp": "1 年前",
      "description": "辛特尔 4K 印尼语和日语字幕版。",
      "likesFormatted": "295"
    },
    "cv3": {
      "title": "开放动画合集 #3 — 卡米南德斯小羊驼朋友",
      "timestamp": "11 个月前",
      "description": "适合所有年龄的轻松喜剧动画。",
      "likesFormatted": "410"
    },
    "cv4": {
      "title": "开放动画合集 #4 — 春天山地序幕",
      "timestamp": "9 个月前",
      "description": "关于牧羊人与森林精灵在雾气弥漫山间的故事。",
      "likesFormatted": "520"
    },
    "cs1": {
      "title": "竖屏高速运动 240 FPS 测试 — 高帧精度",
      "timestamp": "1 天前",
      "description": "竖屏短视频格式的高帧率 240 FPS 测试。",
      "likesFormatted": "5.4千"
    },
    "cs2": {
      "title": "极限动作 120 FPS — 慢动作清晰度",
      "timestamp": "3 天前",
      "description": "用于竖屏清晰度测试的原生 120 FPS 高速动作片段。",
      "likesFormatted": "3.9千"
    },
    "cs3": {
      "title": "竖屏海浪 — 热带海滩风光 HD",
      "timestamp": "6 天前",
      "description": "开放许可的高分辨率竖屏海岸画面。",
      "likesFormatted": "2.1千"
    }
  },
  "fallback": {
    "feedDescription": "{title} — 在 黑管 以高画质呈现。你的上次播放位置会自动保存，可随时续看。",
    "feedLikesFormatted": "24.8千",
    "latestReleaseTitle": "最新 黑管 视频发布 [工作室展示]",
    "streamTitle": "黑管 直播 — 视频 #{id}",
    "justNowTimestamp": "刚刚",
    "defaultDescription": "带有自动本地存储播放位置跟踪的官方 黑管 广播。",
    "defaultLikesFormatted": "12.4千"
  }
};

export const enLegal: Record<'terms' | 'privacy' | 'guidelines', {
  title: string;
  subtitle: string;
  sections: Record<string, { heading: string; paragraphs: string[] }>;
}> = {
  "terms": {
    "title": "黑管 服务条款",
    "subtitle": "适用于 黑管 流媒体平台、虚拟奖励和创作者工具的管理规则。",
    "sections": {
      "acceptance": {
        "heading": "1. 接受与使用资格",
        "paragraphs": [
          "访问或使用 黑管 即表示你同意遵守本服务条款及所有适用的当地法律。",
          "你必须年满 13 周岁（或你所在司法管辖区的最低数字同意年龄），或使用由父母或监护人管理的受监督儿童个人资料。"
        ]
      },
      "user-content": {
        "heading": "2. 创作者内容与知识产权",
        "paragraphs": [
          "创作者保留其上传到 黑管 的原创动漫动画、翻唱、视频博客、字幕和评论的所有权。",
          "你授予 黑管 非独占许可，可在订阅源和嵌入中托管、转码、添加字幕、在你启用时添加水印，并分发你发布的视频。",
          "请勿上传未经授权的受版权保护剧集、恶意软件或误导性元数据。"
        ]
      },
      "virtual-coins": {
        "heading": "3. 虚拟 黑币 与奖励",
        "paragraphs": [
          "黑币 和观看时长 经验值 是通过社区参与和观看活动获得的 100% 虚拟积分。它们没有任何真实货币价值，不可购买、出售、对外转让或兑换现金。"
        ]
      },
      "conduct": {
        "heading": "4. 反骚扰与审核",
        "paragraphs": [
          "违反社区准则或绕过收件人反骚扰偏好设置的账号可能面临内容删除、评论限制、临时停用或永久封禁，并适用应用内申诉流程。"
        ]
      },
      "contact": {
        "heading": "5. 法律与支持联系方式",
        "paragraphs": [
          "如有条款咨询或通知，请联系 support@kurotube.app，或通过设置 -> 帮助与政策 -> 发送反馈在应用内提交。"
        ]
      }
    }
  },
  "privacy": {
    "title": "黑管 隐私政策",
    "subtitle": "透明披露 黑管 如何处理账号个人资料、偏好设置、本地存储和安全数据。",
    "sections": {
      "data-collected": {
        "heading": "1. 你提供的信息与本地优先存储",
        "paragraphs": [
          "黑管 使用 索引数据库 和 本地存储 将你的账号个人资料（昵称、头像、性别、出生日期、简介、UID）、全部 12 个核心类别和高级选项卡中的设置、观看历史、播放列表和离线下载本地存储在你的设备上。",
          "设备绑定设置（SD 卡选择和本地缓存清理时间戳）严格保留在此设备上，绝不会覆盖其他设备。"
        ]
      },
      "privacy-controls": {
        "heading": "2. 你的隐私与安全控制",
        "paragraphs": [
          "你可以控制订阅、喜欢的视频和播放列表的可见性、隐身浏览模式、历史记录自动删除期限（7/30/90 天）、私人保险库 PIN 锁定、DM 智能筛选、关键词屏蔽列表和反骚扰限制。",
          "账号安全通知默认保持开启，即使在勿扰模式下仍会提醒你，因此未经授权的活动绝不会被隐藏。"
        ]
      },
      "export-deletion": {
        "heading": "3. 数据导出、保留与删除",
        "paragraphs": [
          "你可以随时在设置 -> 高级 -> 数据与存储中导出完整的 JSON 备份或 OPML 订阅文件，或在不影响离线视频的情况下清除应用缓存空间。",
          "隐私与数据保护问题可发送至 privacy@kurotube.app。"
        ]
      }
    }
  },
  "guidelines": {
    "title": "黑管 社区准则",
    "subtitle": "让 黑管 对动漫爱好者和创作者保持友好、防剧透且相互尊重。",
    "sections": {
      "respect": {
        "heading": "1. 相互尊重，零骚扰",
        "paragraphs": [
          "禁止仇恨言论、人肉搜索、针对性骚扰或不受欢迎的露骨私信。创作者可以将评论、意见和私信限制为仅关注账号，或屏蔽辱骂用户。"
        ]
      },
      "spoilers": {
        "heading": "2. 标注动漫与漫画剧透",
        "paragraphs": [
          "请始终为包含近期剧集剧情反转的评论、弹幕或社区帖子开启剧透标签，以便剧透防护功能保护其他粉丝。"
        ]
      },
      "safety-reporting": {
        "heading": "3. 举报与申诉",
        "paragraphs": [
          "可直接在任意视频、评论或聊天中举报违规行为，或联系 safety@kurotube.app。执法警告和删除可在创作者工作室内干净利落地申诉。"
        ]
      }
    }
  }
};

export const enZones = {
  "zones": {
    "anime": {
      "name": "动漫",
      "description": "当季动漫系列、动画音乐视频、作画解析和最新剧集评论。",
      "tagline": "作画、动画音乐视频 与当季作品",
      "subCategories": {
        "seasonal-series": "当季系列",
        "anime-mv": "动漫 音乐视频 / 动画音乐视频",
        "sakuga": "作画与解析",
        "anime-recommendations": "推荐"
      }
    },
    "animation": {
      "name": "动画",
      "description": "原创 2D/3D 动画、计算机图形、角色绑定和独立动画人展示。",
      "tagline": "2D、3D 计算机图形 与独立作品",
      "subCategories": {
        "animation-2d": "2D 动画",
        "animation-3d": "3D 与 计算机图形",
        "motion-graphics": "动态图形",
        "indie-short": "独立短片"
      }
    },
    "music": {
      "name": "音乐",
      "description": "日本流行乐 翻唱、管弦乐原声、舒缓 低保真、原声吉他和原创编曲。",
      "tagline": "原声音乐、低保真 与翻唱",
      "subCategories": {
        "cover-acoustic": "翻唱与原声",
        "ost-orchestra": "原声音乐 与管弦乐",
        "lofi-chill": "低保真 与放松",
        "synth-electronic": "合成器与电子"
      }
    },
    "dance": {
      "name": "舞蹈",
      "description": "偶像舞蹈翻跳、传统群岛舞蹈和现代街头自由舞。",
      "tagline": "编舞与舞台",
      "subCategories": {
        "dance-cover": "舞蹈翻跳",
        "traditional-dance": "传统舞蹈",
        "freestyle": "自由舞与街舞"
      }
    },
    "games": {
      "name": "游戏",
      "description": "精彩游戏玩法、首领战攻略、世界观深度解析和电竞集锦。",
      "tagline": "电竞、世界观与玩法",
      "subCategories": {
        "walkthrough": "游戏玩法与攻略",
        "esports": "电竞",
        "game-reviews": "评测",
        "lore-secrets": "世界观与秘密"
      }
    },
    "knowledge": {
      "name": "知识",
      "description": "科普、天文学、文化史、日语和逻辑。",
      "tagline": "科学、历史与语言",
      "subCategories": {
        "science-space": "科学与宇宙",
        "history-culture": "历史与文化",
        "language": "语言学习"
      }
    },
    "technology": {
      "name": "科技",
      "description": "网页与 安卓 编程、创意教程、数码产品评测和实用 人工智能。",
      "tagline": "编程、数码与 人工智能",
      "subCategories": {
        "coding-ai": "编程与 人工智能",
        "gadget-reviews": "数码评测",
        "uiux-creative": "设计与创意"
      }
    },
    "lifestyle": {
      "name": "生活方式",
      "description": "日常 视频博客、美学桌面布置、效率日常和旅行。",
      "tagline": "视频博客、桌面与旅行",
      "subCategories": {
        "daily-vlog": "日常 视频博客",
        "productivity": "效率",
        "travel": "旅行"
      }
    },
    "food": {
      "name": "美食",
      "description": "自制拉面食谱、街头美食、日本甜点和抹茶手作。",
      "tagline": "拉面、食谱与咖啡馆",
      "subCategories": {
        "home-recipes": "家常食谱",
        "japanese-asian-food": "日本与亚洲美食",
        "cafe-drinks": "咖啡馆与饮品"
      }
    },
    "animals": {
      "name": "动物",
      "description": "可爱猫咪瞬间、海洋与章鱼水族馆、野生动物科普。",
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
      "description": "独立短片、摄影解析和电影调色。",
      "tagline": "影院、工作室与独立作品",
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

export const enSettingsSchema: {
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
    "data-saving": "节省流量",
    "downloads": "下载",
    "livestream": "直播",
    "accessibility": "无障碍",
    "help-and-policy": "帮助与政策"
  },
  "checklist": {
    "S01-01": {
      "label": "头像",
      "description": "上传、正方形裁剪或删除个人资料图片（最大 5 MB JPG/PNG/WebP）。"
    },
    "S01-02": {
      "label": "昵称",
      "description": "2–24 个字符，经过脏话过滤，两次更改间隔 7 天冷却期。"
    },
    "S01-03": {
      "label": "性别",
      "description": "选择男性、女性、非二元性别或不愿透露。"
    },
    "S01-04": {
      "label": "出生日期",
      "description": "无障碍日期选择器；不允许未来日期；更改时要求确认。"
    },
    "S01-05": {
      "label": "个人签名",
      "description": "带实时计数器的最多 120 个字符的多行简介。"
    },
    "S01-06": {
      "label": "UID（唯一标识）",
      "description": "带一键复制按钮的只读账号标识符。"
    },
    "S01-07": {
      "label": "二维码名片",
      "description": "支持离线、保存、分享和复制链接的个人资料二维码。"
    },
    "S02-01": {
      "label": "图表统计",
      "description": "按类别拆分并带无障碍数据表的每日、每周和每月观看时长图表。"
    },
    "S02-02": {
      "label": "就寝提醒",
      "description": "在你的睡眠时段内发出温和的放松提示，含 10 分钟稍后提醒和关闭。"
    },
    "S02-03": {
      "label": "休息提醒",
      "description": "在选定间隔（15–90 分钟）暂停正在播放的内容，并提供继续或关闭。"
    },
    "S02-04": {
      "label": "短视频推送限制",
      "description": "当日短视频观看时长达到上限时显示 塔可 停止卡片。"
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
      "description": "当用户点赞、评论或 @提及你的内容时接收通知。"
    },
    "S03-04": {
      "label": "定时摘要",
      "description": "将更新打包为定时通知摘要。"
    },
    "S03-05": {
      "label": "订阅",
      "description": "在订阅的创作者上传新视频或首播时通知。"
    },
    "S03-06": {
      "label": "动漫/电视剧更新提醒",
      "description": "在关注的动漫或电视剧发布新内容时通知。"
    },
    "S03-07": {
      "label": "系列更新提醒",
      "description": "在关注的系列发布新剧集或新一季时通知。"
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
      "description": "与你的兴趣匹配的精选视频推荐。"
    },
    "S03-11": {
      "label": "推荐创作方式",
      "description": "创作者灵感、热门模板和混音挑战。"
    },
    "S03-12": {
      "label": "我的频道动态",
      "description": "订阅者里程碑、社区互动和频道提及。"
    },
    "S03-13": {
      "label": "我的评论动态",
      "description": "你发布的评论的回复、创作者点赞和点赞。"
    },
    "S03-14": {
      "label": "推广内容与优惠",
      "description": "仅在你选择加入时发送季节性活动和精选活动公告。"
    },
    "S03-15": {
      "label": "提及",
      "description": "当其他创作者或用户 @提及你的昵称时通知。"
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
      "label": "关闭声音与振动",
      "description": "显示静音通知，不带通知提示音或触觉振动。"
    },
    "S03-19": {
      "label": "正在播放",
      "description": "在后台播放期间显示持续的媒体控制通知。"
    },
    "S03-20": {
      "label": "他人复用我的内容",
      "description": "当观众用你的视频创建剪辑、反应视频 或合拍时通知。"
    },
    "S03-21": {
      "label": "上传服务通知",
      "description": "上传完成、编码就绪和预检质量检查结果的提醒。"
    },
    "S03-22": {
      "label": "增值服务通知",
      "description": "创作者徽章、季节任务奖励和虚拟金币更新。"
    },
    "S03-23": {
      "label": "账号安全通知",
      "description": "关于新设备登录、密码/PIN 更改和多重验证的关键提醒。"
    },
    "S03-24": {
      "label": "应用内顶部横幅提醒",
      "description": "在 黑管 内浏览时显示不遮挡的顶部通知横幅。"
    },
    "S04-01": {
      "label": "通知",
      "description": "启用或静音私信和聊天室通知。"
    },
    "S04-02": {
      "label": "私信智能筛选",
      "description": "自动过滤垃圾信息、可疑链接和未知发件人的批量消息。"
    },
    "S04-03": {
      "label": "管理默认消息屏蔽关键词",
      "description": "添加、开关、删除或重置可自动隐藏匹配消息的关键词。"
    },
    "S04-04": {
      "label": "回复与 @",
      "description": "选择谁可以通过回复和 @提及通知你或联系你。"
    },
    "S04-05": {
      "label": "点赞",
      "description": "选择谁的点赞会在你的视频和评论上触发通知。"
    },
    "S04-06": {
      "label": "新关注者",
      "description": "新关注者的即时通知、从不提醒或提醒我摘要。"
    },
    "S04-07": {
      "label": "折叠被提及用户的消息",
      "description": "将多次提及的主题消息折叠为可展开的紧凑预览。"
    },
    "S04-08": {
      "label": "屏蔽列表管理",
      "description": "查看并解除屏蔽已屏蔽用户；与隐私设置中的屏蔽用户直接同步。"
    },
    "S04-09": {
      "label": "反骚扰通知",
      "description": "分别限制谁可以发表评论、发表意见或发送私信。"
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
      "label": "在 Wi-Fi 下自动准备安装包",
      "description": "仅在连接到不限量 Wi-Fi 时预先准备应用外壳更新。"
    },
    "S05-04": {
      "label": "剪贴板自动跳转",
      "description": "当你带着 黑管 链接粘贴/聚焦时提供明确的横幅提示。"
    },
    "S05-05": {
      "label": "截图快速分享",
      "description": "在播放器帧截图后提供快速分享按钮（遵守保险库/隐身规则）。"
    },
    "S05-06": {
      "label": "定时器",
      "description": "在禁用、15、30、60、120 分钟或自定义时长后自动暂停播放。"
    },
    "S06-01": {
      "label": "移动网络视频画质",
      "description": "在蜂窝数据下选择自动（推荐）、更高画质或节省流量。"
    },
    "S06-02": {
      "label": "Wi-Fi 视频画质",
      "description": "子菜单单选：自动（推荐）、更高画质或节省流量。"
    },
    "S06-03": {
      "label": "音频质量",
      "description": "选择更高音频质量或普通音频流偏好。"
    },
    "S07-01": {
      "label": "自动播放下一个视频",
      "description": "播放结束时自动前进到下一个视频或剧集。"
    },
    "S07-02": {
      "label": "双击快进/快退",
      "description": "快进间隔为 5 至 60 秒（步长 5 秒），用于双击和方向键。"
    },
    "S07-03": {
      "label": "缩放以适配屏幕",
      "description": "默认视频宽高比模式会填满视口，不带黑色黑边。"
    },
    "S07-04": {
      "label": "画中画",
      "description": "在浏览器/设备支持时允许悬浮画中画播放。"
    },
    "S08-01": {
      "label": "节省流量模式",
      "description": "在流媒体和下载中应用节省流量上限的总开关。"
    },
    "S08-02": {
      "label": "降低智能下载画质",
      "description": "将推荐的后台智能下载限制为 360p。"
    },
    "S08-03": {
      "label": "降低下载画质",
      "description": "将离线下载自动限制为 480p 或更低。"
    },
    "S08-04": {
      "label": "仅在 Wi-Fi 或不限量流量下下载",
      "description": "除非明确覆盖，否则在计费蜂窝网络上暂停下载。"
    },
    "S08-05": {
      "label": "仅在 Wi-Fi 下上传",
      "description": "在 Wi-Fi 可用之前，将蜂窝网络上的创作者视频上传排队。"
    },
    "S08-06": {
      "label": "仅在 Wi-Fi 下静音播放推送",
      "description": "禁用移动数据上的动画悬停/内联预览；仅在 Wi-Fi 下加载。"
    },
    "S08-07": {
      "label": "每个视频都选择画质",
      "description": "在蜂窝播放时提示选择画质，而不是使用默认自动设置。"
    },
    "S08-08": {
      "label": "移动数据用量提醒",
      "description": "当高码率流媒体使用大量蜂窝数据时通知。"
    },
    "S08-09": {
      "label": "降低视频画质",
      "description": "动态限制播放码率/分辨率以节省带宽。"
    },
    "S09-01": {
      "label": "下载画质",
      "description": "默认离线分辨率：144p、240p、360p、480p、720p、1080p 或 1440p。"
    },
    "S09-02": {
      "label": "仅在 Wi-Fi 下下载",
      "description": "在开始新的视频下载前要求 Wi-Fi 连接。"
    },
    "S09-03": {
      "label": "推荐下载",
      "description": "允许 黑管 在 Wi-Fi 下建议或排队智能离线精选。"
    },
    "S09-04": {
      "label": "使用 SD 卡",
      "description": "在 安卓 上可用时将离线视频保存到可拆卸 SD 存储。"
    },
    "S09-05": {
      "label": "删除全部下载",
      "description": "在显示数量和释放空间的确认提示下删除所有离线视频。"
    },
    "S09-06": {
      "label": "可用存储空间",
      "description": "使用真实存储配额的内部存储（以及 SD 卡，如有）可视化条形图。"
    },
    "S10-01": {
      "label": "留待审核",
      "description": "自动保留被标记或可能不当的直播聊天消息。"
    },
    "S10-02": {
      "label": "热门粉丝（排行榜）",
      "description": "在直播和频道首播期间显示热门粉丝排行榜。"
    },
    "S10-03": {
      "label": "观看时长 XP",
      "description": "赚取并授予用于季节徽章的直播观看时长 经验值。"
    },
    "S10-04": {
      "label": "超级留言与贴纸庆祝",
      "description": "在直播聊天中为虚拟超级留言贴纸显示庆祝动画。"
    },
    "S11-01": {
      "label": "无障碍播放器",
      "description": "让播放器控件显示更久，并可清晰聚焦跳过/字幕控件。"
    },
    "S12-01": {
      "label": "帮助",
      "description": "打开带即时搜索和主题指南的帮助中心常见问题。"
    },
    "S12-02": {
      "label": "黑管 隐私政策",
      "description": "了解 黑管 如何保护你的账号、本地数据和隐私控制。",
      "submenuGroupLabel": "信息中心"
    },
    "S12-03": {
      "label": "黑管 服务条款",
      "description": "查看使用规则、创作者所有权和虚拟金币指南。",
      "submenuGroupLabel": "信息中心"
    },
    "S12-04": {
      "label": "发送反馈",
      "description": "将错误报告或建议直接发送到数据库，供管理员审核。",
      "submenuGroupLabel": "信息中心"
    },
    "S12-05": {
      "label": "关于 黑管",
      "description": "应用版本、构建哈希、开源许可证、PWA 安装和社区准则。",
      "submenuGroupLabel": "信息中心"
    }
  },
  "advancedTabs": {
    "adv-account": {
      "title": "账号",
      "description": "子个人资料、已关联身份和删除状态"
    },
    "adv-appearance": {
      "title": "外观",
      "description": "深色、浅色、主动矩阵有机发光二极管、高对比度、主题工作室与动效"
    },
    "adv-language-region": {
      "title": "语言",
      "description": "应用语言与 人工智能 帖子翻译"
    },
    "adv-player": {
      "title": "播放器",
      "description": "速度、循环、可重新映射的键盘快捷键和手势"
    },
    "adv-audio": {
      "title": "音频",
      "description": "音效、均衡器预设、音量归一化和音轨"
    },
    "adv-subtitles": {
      "title": "字幕",
      "description": "字幕大小、背景不透明度、双语、SDH、AD 与手语"
    },
    "adv-danmaku": {
      "title": "弹幕",
      "description": "弹幕密度、不透明度、速度和剧透防护链接"
    },
    "adv-background-playback": {
      "title": "后台播放",
      "description": "仅音频模式与后台播放控件"
    },
    "adv-data-storage": {
      "title": "数据与存储",
      "description": "历史记录自动删除、缓存清理、性能等级、导出/导入"
    },
    "adv-notifications": {
      "title": "通知",
      "description": "静音时段、时区、频率上限和智能摘要"
    },
    "adv-privacy": {
      "title": "隐私",
      "description": "隐身、私人保险库、订阅、点赞和屏蔽列表"
    },
    "adv-security": {
      "title": "安全",
      "description": "密码、2FA/TOTP、通行密钥、应用锁 PIN、活动会话与审计日志"
    },
    "adv-parental-controls": {
      "title": "家长控制",
      "description": "儿童模式、每周儿童报告和短视频/时间 PIN 锁"
    },
    "adv-about": {
      "title": "关于",
      "description": "条款、隐私政策、社区准则、反馈、许可证"
    }
  },
  "validation": {
    "nicknameLength": "昵称必须为 2 至 24 个字符",
    "nicknameProhibited": "昵称包含保留或违禁词",
    "payloadObject": "设置负载必须为对象",
    "invalidGender": "性别选择无效",
    "futureDob": "出生日期不能为未来日期",
    "signatureMax": "个人签名最大长度为 120 个字符",
    "invalidCertification": "认证状态无效",
    "breakIntervalRange": "休息间隔必须为 5 至 240 分钟",
    "shortsLimitRange": "短视频限制必须为 5 至 360 分钟",
    "invalidRepliesAudience": "回复与 @ 受众选项无效",
    "invalidLikesAudience": "点赞受众选项无效",
    "invalidFollowersOption": "新关注者选项无效",
    "invalidFieldAudience": "无效的 {field} 受众值",
    "invalidBlocklistArray": "屏蔽关键词数组无效",
    "invalidWatermark": "水印位置无效",
    "invalidDefaultImageQuality": "默认图片质量无效",
    "invalidTimerOption": "定时器选项无效",
    "customTimerRange": "自定义定时器分钟数必须为 1 至 600",
    "invalidSleepReminder": "睡眠提醒选项无效",
    "invalidMobileQuality": "移动网络画质无效",
    "invalidWifiQuality": "Wi-Fi 画质无效",
    "invalidAudioQuality": "音频质量无效",
    "doubleTapRange": "双击快进必须为 5 至 60 秒（步长 5）",
    "invalidSingleColAutoplay": "单列自动播放选项无效",
    "invalidHomepageAutoplay": "首页自动播放选项无效",
    "invalidPipSize": "画中画尺寸选项无效",
    "invalidAudioDynamic": "音频动态模式无效",
    "invalidColorFilter": "颜色滤镜模式无效",
    "invalidDownloadRes": "下载分辨率无效",
    "invalidHideControlsDelay": "隐藏播放器控件延迟无效",
    "invalidThemeMode": "主题模式无效",
    "invalidMotionMode": "动效模式无效",
    "invalidLanguage": "语言选择无效",
    "invalidAiTranslation": "人工智能 翻译设置无效",
    "fontScaleRange": "字体缩放必须为 85% 至 200%",
    "unknownGroup": "未知设置组：{groupId}"
  }
};

export const enHelpTopics: Record<string, EnHelpTopicSeed> = {
  "art-akun-1": {
    "title": "如何在 黑管 注册新账号并完成身份验证",
    "summary": "黑管 为新观众提供灵活的入驻方式。你可以使用经过验证的 谷歌 登录集成注册官方账号，也可以在不注册的情况下通过访客模式立即浏览内容。",
    "prerequisites": "需要有效的互联网连接；如需跨设备同步数据，还需要有效的 谷歌 账号。",
    "notes": "访客模式用户的所有数据都本地存储在你的设备上。你可以随时在账号设置中关联官方 谷歌 账号，且不会丢失本地观看历史。",
    "steps": [
      {
        "title": "打开用户导航菜单",
        "description": "在 黑管 首页，点击右上角的用户个人资料图标，或从左侧边缘滑动以打开导航抽屉。",
        "keywords": [
          "用户个人资料",
          "抽屉菜单",
          "黑管"
        ]
      },
      {
        "title": "选择你的身份验证方式",
        "description": "点击使用 谷歌 登录，通过 谷歌 凭据管理器 自动同步；或点击以访客身份浏览，立即开始观看视频，无需凭据。",
        "keywords": [
          "使用 谷歌 登录",
          "凭据管理器",
          "访客模式"
        ]
      },
      {
        "title": "确认同意与账号授权",
        "description": "按照一键登录授权提示操作。验证完成后，你的个人资料将被激活，可访问历史记录和播放列表。",
        "keywords": [
          "一键登录",
          "账号授权",
          "用户个人资料"
        ]
      }
    ]
  },
  "art-akun-2": {
    "title": "更新显示名称、用户昵称和频道头像照片指南",
    "summary": "黑管 上的每位创作者和动漫爱好者都可以自定义频道身份，在社区中建立独特且易于识别的存在感。",
    "prerequisites": "已登录的用户账号和一张 1:1 的 JPG、PNG 或 WebP 头像图片。",
    "notes": "为保持频道链接一致，频道昵称更改限制为每 14 天最多两次。",
    "steps": [
      {
        "title": "打开你的频道页面",
        "description": "点击底部导航栏中的个人资料选项卡，然后选择你的频道。",
        "keywords": [
          "个人资料",
          "你的频道",
          "身份"
        ]
      },
      {
        "title": "打开身份编辑表单",
        "description": "点击频道名称卡片下方的编辑个人资料，打开个人资料编辑器。",
        "keywords": [
          "编辑个人资料",
          "表单"
        ]
      },
      {
        "title": "更新详情并上传新头像",
        "description": "输入新的显示名称和唯一的频道昵称（@username 格式）。点击个人资料照片上的相机图标，从设备中选择新头像。",
        "keywords": [
          "显示名称",
          "频道昵称",
          "头像"
        ]
      },
      {
        "title": "保存你的更改",
        "description": "检查简介文本和所选照片，然后点击保存更改。更新将立即在整个 黑管 生效。",
        "keywords": [
          "保存更改",
          "黑管 网络"
        ]
      }
    ]
  },
  "art-akun-3": {
    "title": "密码找回流程与被锁定账号处理",
    "summary": "如果你忘记密码，或账号出于安全原因被暂时锁定，黑管 提供基于加密邮件的自助找回服务。",
    "prerequisites": "可访问 黑管 账号上注册的邮箱地址的收件箱。",
    "notes": "如果找回邮件不在主收件箱中，请检查垃圾邮件或推广文件夹。",
    "steps": [
      {
        "title": "打开账号找回",
        "description": "在登录对话框中，点击输入字段下方的忘记密码？链接。",
        "keywords": [
          "忘记密码？",
          "账号找回"
        ]
      },
      {
        "title": "发送重置链接请求",
        "description": "输入你注册的邮箱地址，然后点击发送找回链接。",
        "keywords": [
          "注册邮箱",
          "发送找回链接"
        ]
      },
      {
        "title": "使用安全链接验证",
        "description": "打开你的邮箱应用，找到来自 黑团队安全 的官方邮件，并在 15 分钟有效期内点击验证链接。",
        "keywords": [
          "黑团队安全",
          "验证链接",
          "15 分钟过期"
        ]
      },
      {
        "title": "创建强密码",
        "description": "选择一个至少 8 个字符、结合大写字母、数字和特殊符号的新密码。",
        "keywords": [
          "强密码",
          "8 个字符",
          "特殊符号"
        ]
      }
    ]
  },
  "art-akun-4": {
    "title": "管理多个账号与切换创作者频道个人资料",
    "summary": "管理多个动漫频道（如音乐精选频道和游戏频道）的用户可以无缝切换个人资料，无需反复退出和重新登录。",
    "notes": "每个频道个人资料的通知偏好设置独立管理。",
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
        "description": "点击列表中的另一个已保存频道个人资料，或点击添加账号以关联其他账号。",
        "keywords": [
          "添加账号",
          "频道列表"
        ]
      },
      {
        "title": "确认会话切换",
        "description": "黑管 会立即加载所选频道的配置、历史记录和权限。",
        "keywords": [
          "会话切换",
          "权限"
        ]
      }
    ]
  },
  "art-akun-5": {
    "title": "注册后如何验证新邮箱地址",
    "summary": "验证邮箱可让你找回账号、接收安全提醒，并解锁 黑管 上的完整上传和评论功能。",
    "notes": "验证链接有效期为 24 小时，可在账号设置中重新发送。",
    "steps": [
      {
        "title": "检查注册邮箱收件箱",
        "description": "打开注册邮箱的收件箱，查找官方 黑管 邮箱确认邮件。",
        "keywords": [
          "邮箱验证",
          "收件箱"
        ]
      },
      {
        "title": "点击确认或输入验证码",
        "description": "点击邮件内的立即验证，或在应用验证对话框中输入 6 位确认码。",
        "keywords": [
          "确认码",
          "立即验证"
        ]
      }
    ]
  },
  "art-akun-6": {
    "title": "选择唯一 @username 昵称和自定义频道链接的规则",
    "summary": "频道昵称可让观众通过 @ 前缀直接找到你的频道，并为你提供简洁的自定义短链接。",
    "notes": "之前使用过的昵称将在 14 天冷却期后释放。",
    "steps": [
      {
        "title": "在编辑个人资料中打开昵称设置",
        "description": "前往个人资料 > 编辑个人资料，找到频道昵称字段。",
        "keywords": [
          "频道昵称",
          "短链接"
        ]
      },
      {
        "title": "使用系统允许的字符",
        "description": "使用 3 至 30 个字符，包含小写字母、数字、点、下划线或连字符，不含空格。",
        "keywords": [
          "允许的字符",
          "唯一用户名"
        ]
      }
    ]
  },
  "art-akun-7": {
    "title": "上传并自定义创作者频道头图横幅",
    "summary": "频道横幅可在手机和平板上的频道页面顶部提供宽幅视觉品牌展示。",
    "prerequisites": "准备一张至少 2048x1152 像素的图片，并将重要文字置于安全区中央。",
    "steps": [
      {
        "title": "打开管理频道",
        "description": "前往你的频道，点击编辑个人资料或横幅区域的铅笔图标。",
        "keywords": [
          "频道横幅",
          "编辑个人资料"
        ]
      },
      {
        "title": "选择并裁剪横幅图片",
        "description": "从图库中选择图片，调整裁剪以使核心作品适配移动端视口，然后点击保存。",
        "keywords": [
          "裁剪横幅",
          "安全区"
        ]
      }
    ]
  },
  "art-akun-8": {
    "title": "添加简介、发布时间表和社交媒体链接",
    "summary": "填写简介部分可帮助新观众了解你的动漫内容方向，并找到你的官方社区链接。",
    "steps": [
      {
        "title": "在编辑个人资料中打开简介字段",
        "description": "前往个人资料 > 编辑个人资料，滚动到频道简介。",
        "keywords": [
          "频道简介",
          "关于频道"
        ]
      },
      {
        "title": "添加官方链接并保存",
        "description": "写下你的频道简介，并添加最多 5 个已验证的外部链接，如 X、迪斯卡德 或你的创作者网站。",
        "keywords": [
          "社交链接",
          "发布时间表"
        ]
      }
    ]
  },
  "art-akun-9": {
    "title": "频道认证徽章资格与申请",
    "summary": "认证对勾可确认官方工作室、虚拟主播、动漫歌曲音乐家或热门创作者在 黑管 上的真实性。",
    "prerequisites": "至少 10,000 名活跃订阅者、完整的个人资料和持续的原创上传。",
    "steps": [
      {
        "title": "在创作者工作室中检查资格",
        "description": "打开个人资料 > 创作者工作室 > 认证状态，检查自动资格标准。",
        "keywords": [
          "认证徽章",
          "认证状态"
        ]
      },
      {
        "title": "提交真实性审核表单",
        "description": "附上品牌身份证明或官方作品集链接，等待 黑团队 审核 5–7 个工作日。",
        "keywords": [
          "真实性审核",
          "黑团队"
        ]
      }
    ]
  },
  "art-akun-10": {
    "title": "访客模式与注册账号的功能差异",
    "summary": "了解以访客身份浏览与使用官方账号登录之间的差异，以便选择适合你的方式。",
    "steps": [
      {
        "title": "检查访客模式功能",
        "description": "在访客模式下，你可以自由观看 60FPS 视频、搜索内容，并在一台设备上保留本地历史记录。",
        "keywords": [
          "访客模式",
          "本地历史记录"
        ]
      },
      {
        "title": "登录以解锁完整功能",
        "description": "登录后可订阅频道、发表弹幕、使用 黑币，并将播放列表同步到云端。",
        "keywords": [
          "官方账号",
          "云端同步"
        ]
      }
    ]
  },
  "art-akun-11": {
    "title": "将访客模式历史记录和已保存列表迁移到新账号",
    "summary": "从访客模式升级到官方账号时，你最近的本地观看历史和已保存列表会干净地合并。",
    "steps": [
      {
        "title": "从活动访客会话登录",
        "description": "在访客会话中打开抽屉或个人资料，然后点击登录或注册。",
        "keywords": [
          "数据迁移",
          "访客会话"
        ]
      },
      {
        "title": "批准合并本地数据",
        "description": "出现提示时，选择合并本地历史记录，将稍后观看和设备历史记录转移到你的账号。",
        "keywords": [
          "合并历史记录",
          "稍后观看"
        ]
      }
    ]
  },
  "art-akun-12": {
    "title": "在印尼语和英语之间切换应用界面语言",
    "summary": "黑管 支持在不重启应用的情况下即时实时切换界面语言。",
    "steps": [
      {
        "title": "打开显示设置",
        "description": "从侧边栏或个人资料菜单打开设置，然后选择显示与应用。",
        "keywords": [
          "语言设置",
          "显示与应用"
        ]
      },
      {
        "title": "选择你偏好的语言",
        "description": "在语言选择器中选择英语或 Bahasa Indonesia。所有导航标签和菜单将立即更新。",
        "keywords": [
          "Bahasa Indonesia",
          "English"
        ]
      }
    ]
  },
  "art-akun-13": {
    "title": "如何请求永久删除账号及 14 天宽限期",
    "summary": "用户可以在 14 天宽限期的保护下永久删除账号和个人数据，防止误删。",
    "notes": "在 14 天宽限期内，你可以随时重新登录以取消删除。",
    "steps": [
      {
        "title": "在设置中访问删除选项",
        "description": "前往设置 > 账号与安全，滚动到底部的危险区。",
        "keywords": [
          "删除账号",
          "危险区"
        ]
      },
      {
        "title": "确认删除计划",
        "description": "点击请求删除账号并完成验证。账号将在永久删除前进入 14 天保留期。",
        "keywords": [
          "14 天宽限期",
          "永久删除"
        ]
      }
    ]
  },
  "art-akun-14": {
    "title": "在截止日期前取消账号删除请求",
    "summary": "如果你在安排关闭账号后改变了主意，可以一键恢复账号。",
    "steps": [
      {
        "title": "重新登录已安排的账号",
        "description": "在计划删除日期之前，使用邮箱和密码登录。",
        "keywords": [
          "取消删除账号",
          "重新激活"
        ]
      },
      {
        "title": "点击取消删除",
        "description": "打开设置 > 账号与安全，点击取消删除账号以恢复全部服务。",
        "keywords": [
          "账号找回",
          "重新激活"
        ]
      }
    ]
  },
  "art-akun-15": {
    "title": "下载个人数据与活动存档副本",
    "summary": "数据导出可让你以 JSON 或 CSV 格式备份观看历史、评论和视频元数据。",
    "steps": [
      {
        "title": "打开隐私与数据设置",
        "description": "前往设置 > 隐私与数据，选择导出我的数据。",
        "keywords": [
          "导出数据",
          "个人存档"
        ]
      },
      {
        "title": "选择类别并下载文件",
        "description": "勾选要包含的数据类别，点击创建存档。下载链接将发送到你已验证的邮箱。",
        "keywords": [
          "JSON",
          "CSV",
          "下载存档"
        ]
      }
    ]
  },
  "art-akun-16": {
    "title": "在 黑管 上关联和更改主要邮箱地址",
    "summary": "更新主要邮箱可确保在旧收件箱停用后，安全提醒和通知仍能到达。",
    "steps": [
      {
        "title": "前往账号与安全设置",
        "description": "打开设置，在账号与安全选项卡顶部选择注册邮箱。",
        "keywords": [
          "更改邮箱",
          "主要邮箱"
        ]
      },
      {
        "title": "验证新旧邮箱的所有权",
        "description": "通过发送到旧邮箱的 OTP 确认，然后点击新收件箱中的激活链接。",
        "keywords": [
          "验证新邮箱",
          "OTP"
        ]
      }
    ]
  },
  "art-akun-17": {
    "title": "管理个人资料在线状态与社区可见性",
    "summary": "你可以控制头像上的绿色在线指示点是否对创作者和好友可见。",
    "steps": [
      {
        "title": "打开个人资料隐私设置",
        "description": "前往个人资料 > 设置 > 隐私与数据。",
        "keywords": [
          "在线状态",
          "个人资料隐私"
        ]
      },
      {
        "title": "打开或关闭在线状态指示",
        "description": "根据你的隐私偏好，打开或关闭显示在线状态。",
        "keywords": [
          "绿点",
          "隐私"
        ]
      }
    ]
  },
  "art-akun-18": {
    "title": "在手机和平板之间同步个人资料和偏好设置",
    "summary": "在另一台设备上登录时，播放列表、播放进度和显示偏好设置会自动同步。",
    "steps": [
      {
        "title": "使用相同的 谷歌 或邮箱账号",
        "description": "确认两台设备登录的是同一个 黑管 账号 ID。",
        "keywords": [
          "同步",
          "多设备"
        ]
      },
      {
        "title": "下拉刷新数据",
        "description": "在个人资料或首页下拉刷新，可立即加载最新的观看进度。",
        "keywords": [
          "下拉刷新",
          "观看进度"
        ]
      }
    ]
  },
  "art-akun-19": {
    "title": "在安全设置中定期更改账号密码",
    "summary": "定期更新密码有助于保护创作者账号免受第三方服务凭据泄露的影响。",
    "steps": [
      {
        "title": "打开更改密码表单",
        "description": "前往设置 > 账号与安全，找到更改密码面板。",
        "keywords": [
          "更改密码",
          "账号安全"
        ]
      },
      {
        "title": "输入当前密码和新密码",
        "description": "输入当前密码，输入至少8个字符的新密码并确认，然后点击保存。",
        "keywords": [
          "当前密码",
          "新密码"
        ]
      }
    ]
  },
  "art-akun-20": {
    "title": "在频道页面配置公开个人资料卡片",
    "summary": "公开个人资料卡片会显示订阅者数量、视频总数以及访客可见的简短简介。",
    "steps": [
      {
        "title": "预览公开频道",
        "description": "打开个人资料并点击查看频道，以检查访客看到的频道效果。",
        "keywords": [
          "查看频道",
          "个人资料卡片"
        ]
      },
      {
        "title": "调整布局和可见性",
        "description": "使用隐私开关来决定订阅列表和点赞视频是否出现在公开标签页中。",
        "keywords": [
          "公开标签页",
          "可见性"
        ]
      }
    ]
  },
  "art-akun-21": {
    "title": "添加用于紧急恢复的备用手机号码",
    "summary": "有效的手机号码可作为快速备用方式，以防你无法访问主要邮箱收件箱。",
    "steps": [
      {
        "title": "打开账号安全设置",
        "description": "前往设置 > 账号与安全，并选择恢复手机。",
        "keywords": [
          "手机号码",
          "紧急恢复"
        ]
      },
      {
        "title": "验证6位短信验证码",
        "description": "输入带国家代码（例如 +62）的手机号码，并提交6位短信验证码。",
        "keywords": [
          "短信验证码",
          "国家代码"
        ]
      }
    ]
  },
  "art-akun-22": {
    "title": "处理临时账号封禁通知",
    "summary": "了解临时封禁的原因，以及在限制被误触发时如何提交正式申诉。",
    "steps": [
      {
        "title": "阅读通知原因",
        "description": "查看发送到注册邮箱的限制详情或登录横幅中显示的内容。",
        "keywords": [
          "账号被封禁",
          "违反政策"
        ]
      },
      {
        "title": "通过支持表单提交申诉",
        "description": "点击提交申诉并清楚说明背景，以便版主审核你的账号状态。",
        "keywords": [
          "提交申诉",
          "版主"
        ]
      }
    ]
  },
  "art-akun-23": {
    "title": "设置时区偏好和首播日期格式",
    "summary": "时区设置可确保动漫首播倒计时和新剧集发布时间准确反映你的本地时间。",
    "steps": [
      {
        "title": "打开显示与应用设置",
        "description": "前往设置 > 显示与应用，找到时区。",
        "keywords": [
          "时区",
          "本地时间"
        ]
      },
      {
        "title": "启用自动设备检测",
        "description": "选择跟随时区，或手动选择 亚洲/雅加达（GMT+7）等时区。",
        "keywords": [
          "GMT+7",
          "首播时间表"
        ]
      }
    ]
  },
  "art-akun-24": {
    "title": "管理企业、虚拟主播经纪公司和音乐厂牌品牌账号",
    "summary": "品牌账号允许多名管理员在不共享主要所有者密码的情况下运营官方频道。",
    "steps": [
      {
        "title": "在工作室中转换为品牌频道",
        "description": "打开创作者工作室 > 频道设置 > 团队权限。",
        "keywords": [
          "品牌账号",
          "虚拟主播经纪公司"
        ]
      },
      {
        "title": "邀请受信任的管理员或编辑",
        "description": "输入团队成员的邮箱，并为其分配管理员、编辑或数据分析查看者角色。",
        "keywords": [
          "团队角色",
          "频道编辑"
        ]
      }
    ]
  },
  "art-akun-25": {
    "title": "排查安卓上谷歌一键登录失败问题",
    "summary": "如果谷歌登录提示未出现或无法加载你的账号，请按照以下凭据管理器排查步骤操作。",
    "steps": [
      {
        "title": "确保已安装并启用谷歌应用商店服务",
        "description": "检查安卓设备上的谷歌应用商店服务更新，并确认至少已登录一个谷歌账号。",
        "keywords": [
          "谷歌应用商店服务",
          "一键登录"
        ]
      },
      {
        "title": "使用备用邮箱登录",
        "description": "如果问题在非GMS设备上仍然存在，请在登录屏幕上使用邮箱与密码登录。",
        "keywords": [
          "备用登录",
          "邮箱密码"
        ]
      }
    ]
  },
  "art-akun-26": {
    "title": "在共享设备上安全退出登录",
    "summary": "使用借来的手机或平板电脑后，请务必退出登录，以保护你的观看记录和黑币余额。",
    "steps": [
      {
        "title": "打开右上角的账号菜单",
        "description": "点击标题中的个人资料头像，或打开底部导航栏中的个人资料标签页。",
        "keywords": [
          "退出登录",
          "共享设备"
        ]
      },
      {
        "title": "选择退出登录并清除会话缓存",
        "description": "点击退出登录。应用会清除你的活动会话令牌并安全返回访客模式。",
        "keywords": [
          "退出登录",
          "会话令牌"
        ]
      }
    ]
  },
  "art-nonton-1": {
    "title": "观看60FPS超高清动漫及分辨率设置指南",
    "summary": "黑管专为以原生60FPS高帧率播放动漫和动作动画而打造，相比标准播放器能呈现明显更流畅的打斗编排和视觉效果。",
    "prerequisites": "1080p 60FPS需要至少10 Mbps的互联网连接速度，4K UHD需要25 Mbps。",
    "notes": "如果你的网速波动，黑管会智能启用自适应码率流媒体，以保持播放流畅。",
    "steps": [
      {
        "title": "打开视频播放器设置",
        "description": "在视频播放时点击屏幕以显示播放器控件，然后点击右上角的齿轮（设置）图标。",
        "keywords": [
          "播放器控件",
          "齿轮图标",
          "设置"
        ]
      },
      {
        "title": "选择视频质量菜单",
        "description": "在弹出菜单中选择视频质量。你会看到标有60FPS的可用分辨率列表。",
        "keywords": [
          "视频质量",
          "60FPS分辨率",
          "1080p60"
        ]
      },
      {
        "title": "应用首选分辨率",
        "description": "选择1080p 60FPS或4K 60FPS。播放器会无缝切换，不会中断音频播放。",
        "keywords": [
          "1080p 60FPS",
          "4K 60FPS",
          "无缝缓冲"
        ]
      }
    ]
  },
  "art-nonton-2": {
    "title": "如何使用画中画（PiP）和迷你播放器",
    "summary": "画中画（PiP）可让你在使用其他应用或浏览黑管时，在浮动迷你窗口中观看动漫剧集。",
    "prerequisites": "已在安卓设备系统设置中启用画中画（PiP）权限。",
    "notes": "要关闭PiP窗口，只需将其拖到屏幕底部的关闭X上。",
    "steps": [
      {
        "title": "以标准或全屏视图播放视频",
        "description": "开始播放你选择的动漫视频，然后点击屏幕以显示播放器控制栏。",
        "keywords": [
          "控制栏",
          "动漫视频"
        ]
      },
      {
        "title": "点击画中画图标",
        "description": "点击底部播放器控件中的PiP（双屏）按钮，或在播放时按下安卓 主页按钮/手势。",
        "keywords": [
          "PiP图标",
          "双屏",
          "主页按钮"
        ]
      },
      {
        "title": "移动并调整迷你窗口大小",
        "description": "将浮动窗口拖到屏幕的任意角落，或使用双指捏合缩放手势调整大小。",
        "keywords": [
          "浮动窗口",
          "捏合缩放"
        ]
      }
    ]
  },
  "art-nonton-3": {
    "title": "剧场模式和屏幕自动旋转设置",
    "summary": "剧场模式通过将播放器扩展到整个视口来提供影院级观看画面，同时不隐藏评论或简介。",
    "notes": "你可以使用快速播放器菜单中的旋转锁定开关锁定屏幕方向，以防止意外旋转。",
    "steps": [
      {
        "title": "打开视频显示控件",
        "description": "点击正在播放的视频屏幕，找到控制栏右侧的剧场模式图标。",
        "keywords": [
          "剧场模式",
          "视频控件"
        ]
      },
      {
        "title": "切换到影院级全屏方向",
        "description": "点击全屏按钮，或在系统自动旋转已启用时将手机旋转为横屏方向。",
        "keywords": [
          "全屏",
          "自动旋转",
          "横屏"
        ]
      }
    ]
  },
  "art-nonton-4": {
    "title": "配置字幕、时间同步和文字样式",
    "summary": "黑管支持官方和社区多语言字幕，字体清晰且可自定义，专为手机屏幕优化。",
    "notes": "如果字幕比角色对白滞后几毫秒，请使用高级菜单中的字幕同步滑块。",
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
        "description": "从字幕语言列表中选择你偏好的语言，例如印尼语或英语。",
        "keywords": [
          "印尼语",
          "英语",
          "官方字幕"
        ]
      },
      {
        "title": "调整文字大小和背景对比度",
        "description": "前往播放器设置 > 字幕样式，调整字体大小（小、中、大）和阴影对比度。",
        "keywords": [
          "字幕样式",
          "字体大小",
          "阴影"
        ]
      }
    ]
  },
  "art-nonton-5": {
    "title": "选择双音频轨道（原版声优与印尼语配音）",
    "summary": "黑管上的部分动漫作品包含多音轨音频，可让你在原版日语配音和官方印尼语配音之间切换。",
    "notes": "双音频的可用性取决于平台上每个动漫发行方的许可条款。",
    "steps": [
      {
        "title": "打开音频轨道菜单",
        "description": "点击播放器控件上的齿轮图标并选择音频轨道。",
        "keywords": [
          "齿轮图标",
          "音频轨道"
        ]
      },
      {
        "title": "选择角色配音语言",
        "description": "选择日语（原版）或印尼语（配音）。音频会立即切换，无需从头重新播放。",
        "keywords": [
          "日语音频",
          "配音",
          "原版声优"
        ]
      }
    ]
  },
  "art-nonton-6": {
    "title": "节省移动数据并优化网络用量",
    "summary": "在旅行或使用按量计费网络时，要减少移动数据用量，黑管提供了智能省流量模式。",
    "notes": "设备重新连接Wi-Fi后，视频质量会自动恢复到你的最高偏好设置。",
    "steps": [
      {
        "title": "打开应用设置",
        "description": "从导航侧边栏或个人资料图标打开设置。",
        "keywords": [
          "设置",
          "省流量"
        ]
      },
      {
        "title": "启用省流量模式",
        "description": "打开省流量开关。只要检测到蜂窝网络，流媒体分辨率就会自动限制在480p。",
        "keywords": [
          "省流量",
          "480p上限",
          "蜂窝网络"
        ]
      }
    ]
  },
  "art-nonton-7": {
    "title": "如何下载视频并离线观看",
    "summary": "你可以将动漫视频保存到本地应用存储中，以便在航班上或没有移动信号的区域随时观看。",
    "prerequisites": "设备上至少需要500 MB的可用内部存储空间。",
    "notes": "下载的视频经过系统加密，安全存储在黑管内部应用目录中。",
    "steps": [
      {
        "title": "选择要下载的视频",
        "description": "打开你想在本地保存的动漫视频的观看页面。",
        "keywords": [
          "本地存储",
          "下载视频"
        ]
      },
      {
        "title": "点击下载按钮",
        "description": "在视频标题下方的操作栏中点击下载（离线）。选择你偏好的下载质量（标准480p或高清720p）。",
        "keywords": [
          "下载",
          "离线保存",
          "下载质量"
        ]
      },
      {
        "title": "在离线库中访问已保存视频",
        "description": "保存后，可在个人资料标签页的离线下载中随时播放视频，无需任何移动数据。",
        "keywords": [
          "离线下载",
          "零流量"
        ]
      }
    ]
  },
  "art-nonton-8": {
    "title": "将视频播放速度从0.25倍更改为2.0倍",
    "summary": "调整播放速度，以慢动作分解作画动画帧，或快进跳过剧集回顾。",
    "steps": [
      {
        "title": "打开播放速度菜单",
        "description": "点击播放器中的齿轮图标并选择播放速度。",
        "keywords": [
          "播放速度",
          "慢动作"
        ]
      },
      {
        "title": "选择所需的速度倍数",
        "description": "选择0.25倍、0.5倍、1.0倍（正常）、1.25倍、1.5倍或2.0倍。音频音调会自动保持，让声音听起来自然。",
        "keywords": [
          "2.0倍",
          "音调校正"
        ]
      }
    ]
  },
  "art-nonton-9": {
    "title": "使用双击手势快进和快退",
    "summary": "无需手动拖动进度条，即可跳过场景或立即重播关键对白。",
    "steps": [
      {
        "title": "双击右侧或左侧",
        "description": "双击播放器右侧可快进10秒，或双击左侧可快退10秒。",
        "keywords": [
          "双击",
          "快进10秒"
        ]
      },
      {
        "title": "自定义跳转时长",
        "description": "你可以在播放器设置中自定义跳转间隔（5秒、10秒、15秒或30秒）。",
        "keywords": [
          "跳转间隔",
          "播放器手势"
        ]
      }
    ]
  },
  "art-nonton-10": {
    "title": "用滑动手势调整屏幕亮度和音量",
    "summary": "在全屏模式下，在任意一侧上下滑动即可调整亮度和音频音量，无需打开系统面板。",
    "steps": [
      {
        "title": "向左侧滑动调整亮度",
        "description": "在全屏模式下，在屏幕左半部分上下滑动以调整显示亮度。",
        "keywords": [
          "屏幕亮度",
          "滑动手势"
        ]
      },
      {
        "title": "向右侧滑动调整媒体音量",
        "description": "在屏幕右半部分上下滑动，以流畅地调高或调低安卓媒体音量。",
        "keywords": [
          "媒体音量",
          "音频同步"
        ]
      }
    ]
  },
  "art-nonton-11": {
    "title": "启用跳过片头和跳过片尾按钮",
    "summary": "在连续观看多集时，自动跳过片头按钮会让你直接进入正片。",
    "steps": [
      {
        "title": "在播放器设置中启用片头标记",
        "description": "前往设置 > 播放，启用显示跳过片头和片尾按钮。",
        "keywords": [
          "跳过片头",
          "片尾",
          "连续观看"
        ]
      },
      {
        "title": "在片头曲开始时点击跳过",
        "description": "在片头序列开始时，浮动的跳过片头按钮会出现8秒。",
        "keywords": [
          "跳过按钮",
          "片头序列"
        ]
      }
    ]
  },
  "art-nonton-12": {
    "title": "浏览视频章节和分段时间戳",
    "summary": "动漫评论或原声音乐合集等长视频带有章节标记，可让你直接跳转到特定片段。",
    "steps": [
      {
        "title": "在进度条上查看分段",
        "description": "注意播放器下方进度条上的分隔刻度，它们标记了章节之间的边界。",
        "keywords": [
          "视频章节",
          "进度分段"
        ]
      },
      {
        "title": "打开完整章节列表",
        "description": "点击计时器旁边的章节标签，查看带预览缩略图的完整章节列表。",
        "keywords": [
          "章节列表",
          "时间戳"
        ]
      }
    ]
  },
  "art-nonton-13": {
    "title": "为音乐视频启用自动循环模式",
    "summary": "启用循环模式，即可连续重复收听你喜欢的动漫片头曲、原声音乐或混音。",
    "steps": [
      {
        "title": "打开播放器更多选项",
        "description": "在播放音乐视频或任何片段时点击齿轮图标。",
        "keywords": [
          "循环视频",
          "重复播放"
        ]
      },
      {
        "title": "打开循环开关",
        "description": "打开循环。视频结束时将从0:00无缝重新开始。",
        "keywords": [
          "动漫音乐",
          "重复"
        ]
      }
    ]
  },
  "art-nonton-14": {
    "title": "配置下一集自动播放",
    "summary": "自动播放会在结束时经过5秒倒计时后，自动排队并播放下一集或相关视频。",
    "steps": [
      {
        "title": "在播放器上方找到自动播放开关",
        "description": "在顶部播放器叠加层或“接下来播放”列表上方找到自动播放开关。",
        "keywords": [
          "自动播放",
          "下一集"
        ]
      },
      {
        "title": "根据需要打开或关闭",
        "description": "想要连续播放就打开，想要播放单个视频后停止就关闭。",
        "keywords": [
          "自动播放开关",
          "自动停止"
        ]
      }
    ]
  },
  "art-nonton-15": {
    "title": "使用屏幕锁定防止误触",
    "summary": "触摸锁定会在你舒适地拿着手机时禁用所有播放器按钮和手势。",
    "steps": [
      {
        "title": "在全屏中点击锁定图标",
        "description": "进入全屏模式，点击底部控制栏上的锁（屏幕锁定）图标。",
        "keywords": [
          "屏幕锁定",
          "触摸锁定"
        ]
      },
      {
        "title": "点击并按住以解锁",
        "description": "要恢复播放器控件，点击一次屏幕，然后按住解锁按钮1秒。",
        "keywords": [
          "解锁",
          "误触防护"
        ]
      }
    ]
  },
  "art-nonton-16": {
    "title": "在屏幕关闭时以后台方式播放视频音频",
    "summary": "即使切换应用或锁定屏幕，也能在后台继续收听宅文化播客、动漫歌曲和动漫讨论。",
    "steps": [
      {
        "title": "启用后台播放",
        "description": "前往设置 > 播放，启用在后台播放音频。",
        "keywords": [
          "后台播放",
          "屏幕关闭"
        ]
      },
      {
        "title": "通过安卓媒体通知控制",
        "description": "当应用最小化时，可直接从安卓媒体通知栏暂停或跳过曲目。",
        "keywords": [
          "媒体通知",
          "动漫歌曲音频"
        ]
      }
    ]
  },
  "art-nonton-17": {
    "title": "在不中断播放的情况下管理“接下来播放”队列",
    "summary": "在当前视频继续流畅播放的同时，为你的观看会话按顺序建立视频队列。",
    "steps": [
      {
        "title": "点击推荐视频上的三个点菜单",
        "description": "在浏览播放器下方的推荐视频时，点击任意视频卡片上的三个点菜单。",
        "keywords": [
          "播放队列",
          "接下来播放"
        ]
      },
      {
        "title": "选择添加到队列",
        "description": "选择添加到队列以追加到末尾，或选择接下来播放以将其排在紧接着的位置。",
        "keywords": [
          "接下来播放",
          "管理队列"
        ]
      }
    ]
  },
  "art-nonton-18": {
    "title": "将视频扩展以填满整个手机屏幕（缩放填充）",
    "summary": "通过向外捏合手势，消除高屏占比智能手机显示屏（20:9或21:9）上的黑色竖条。",
    "steps": [
      {
        "title": "进入全屏横屏模式",
        "description": "先进入全屏模式，以激活整个显示画布。",
        "keywords": [
          "缩放填充",
          "20:9宽高比"
        ]
      },
      {
        "title": "用双指执行向外捏合",
        "description": "在视频上张开双指以扩展到边框边缘，向内捏合可恢复为原生16:9。",
        "keywords": [
          "捏合缩放",
          "原始比例"
        ]
      }
    ]
  },
  "art-nonton-19": {
    "title": "观看HDR视频和高动态范围设置",
    "summary": "在现代有机发光二极管屏幕上，带有HDR标签的视频能在动漫战斗特效中呈现更丰富的色彩和明亮的对比度。",
    "prerequisites": "设备配有支持HDR10的显示面板或有机发光二极管显示面板。",
    "steps": [
      {
        "title": "在质量菜单中查看HDR徽章",
        "description": "点击齿轮图标 > 视频质量，选择显示HDR徽章的分辨率（例如1080p60 HDR）。",
        "keywords": [
          "HDR10",
          "有机发光二极管显示屏"
        ]
      },
      {
        "title": "允许自动峰值亮度",
        "description": "播放器会自动提高临时峰值亮度，让暗场景细节保持清晰。",
        "keywords": [
          "峰值亮度",
          "对比度"
        ]
      }
    ]
  },
  "art-nonton-20": {
    "title": "通过Chromecast和投屏将黑管视频投到电视",
    "summary": "通过同一Wi-Fi网络的无线投屏，与家人一起在智能电视上欣赏动漫。",
    "prerequisites": "手机和智能电视都连接到同一Wi-Fi网络。",
    "steps": [
      {
        "title": "点击播放器角落的投屏图标",
        "description": "点击视频播放器，按下顶部的带Wi-Fi屏幕（投屏）图标。",
        "keywords": [
          "Chromecast",
          "智能电视"
        ]
      },
      {
        "title": "选择目标设备",
        "description": "从列表中选择你的智能电视或Chromecast。之后手机就充当播放遥控器。",
        "keywords": [
          "遥控器",
          "无线投屏"
        ]
      }
    ]
  },
  "art-nonton-21": {
    "title": "显示技术播放器诊断信息（极客数据）",
    "summary": "实时监控当前分辨率、丢帧、视频编解码器和网络缓冲健康状况等遥测数据。",
    "steps": [
      {
        "title": "在设置中启用诊断",
        "description": "前往设置 > 播放 > 极客数据，打开开关。",
        "keywords": [
          "极客数据",
          "丢帧"
        ]
      },
      {
        "title": "在播放期间打开数据叠加层",
        "description": "点击播放器上的三个点菜单，选择显示极客数据，以监控码率和网络健康状况。",
        "keywords": [
          "AV1编解码器",
          "网络码率"
        ]
      }
    ]
  },
  "art-nonton-22": {
    "title": "启用播放器周围的影院氛围模式",
    "summary": "氛围模式会在视频画面下方投射微光，并根据动漫场景的配色动态变化。",
    "steps": [
      {
        "title": "打开播放器显示设置",
        "description": "在标准竖屏视图中观看时，点击播放器控件上的齿轮图标。",
        "keywords": [
          "氛围模式",
          "配色"
        ]
      },
      {
        "title": "打开氛围模式",
        "description": "启用氛围模式，柔和视频画面与深色有机发光二极管背景之间的过渡。",
        "keywords": [
          "深色背景",
          "影院光晕"
        ]
      }
    ]
  },
  "art-nonton-23": {
    "title": "在拖动时间轴时使用缩略图预览",
    "summary": "在拖动时间轴时，在手指正上方查看实时帧缩略图，以定位你想要的精确场景。",
    "steps": [
      {
        "title": "触摸并按住进度条滑块",
        "description": "将手指放在播放进度条圆点上，轻轻左右滑动。",
        "keywords": [
          "时间轴拖动",
          "场景预览"
        ]
      },
      {
        "title": "向上滑动以精确定位",
        "description": "拖动时将手指稍稍向上滑动，以放大到以秒为单位的精确定位。",
        "keywords": [
          "精确定位",
          "故事板"
        ]
      }
    ]
  },
  "art-nonton-24": {
    "title": "为演唱会和音乐视频播放高分辨率音频",
    "summary": "带有音乐/ 音乐视频标签的视频提供高码率音频流，以保留乐器清晰度和人声细节。",
    "steps": [
      {
        "title": "选择高清视频质量或更高",
        "description": "确保省流量模式或低240p分辨率未处于活动状态。",
        "keywords": [
          "高分辨率音频",
          "动漫音乐视频"
        ]
      },
      {
        "title": "在设置中启用高品质音频优先",
        "description": "在设置 > 播放中启用高品质音频优先，以获得全码率Opus/AAC流媒体。",
        "keywords": [
          "Opus编解码器",
          "AAC码率"
        ]
      }
    ]
  },
  "art-nonton-25": {
    "title": "启用稳定音量以防止音量突然跳变",
    "summary": "平衡安静对白场景和爆炸性动作场景之间的音量，让耳机收听更舒适。",
    "steps": [
      {
        "title": "打开视频播放器设置",
        "description": "点击正在播放的视频上的齿轮图标，找到更多设置。",
        "keywords": [
          "稳定音量",
          "音频标准化"
        ]
      },
      {
        "title": "打开稳定音量",
        "description": "打开稳定音量后，动态范围差异会实时自动被拉平。",
        "keywords": [
          "动态范围",
          "耳机"
        ]
      }
    ]
  },
  "art-nonton-26": {
    "title": "为深夜观看设置睡眠定时器",
    "summary": "安排自动暂停播放，这样即使你睡着了，视频也不会整夜继续播放。",
    "steps": [
      {
        "title": "打开睡眠定时器菜单",
        "description": "点击播放器中的齿轮图标并选择睡眠定时器。",
        "keywords": [
          "睡眠定时器",
          "自动暂停"
        ]
      },
      {
        "title": "选择倒计时时长",
        "description": "选择15分钟、30分钟、60分钟或到视频结束。定时器到期时播放会自动暂停。",
        "keywords": [
          "倒计时",
          "视频结束"
        ]
      }
    ]
  },
  "art-nonton-27": {
    "title": "配置自动首页动态视频预览（内联预览）",
    "summary": "当你滚动浏览首页动态时，卡片可以静音播放带字幕的动态预览，让你在打开前先试看内容。",
    "steps": [
      {
        "title": "打开首页动态播放设置",
        "description": "前往设置 > 外观与应用 > 在动态中播放。",
        "keywords": [
          "内联预览",
          "首页动态"
        ]
      },
      {
        "title": "选择预览激活模式",
        "description": "选择始终开启、仅Wi-Fi以节省移动数据，或关闭。",
        "keywords": [
          "仅Wi-Fi",
          "节省数据"
        ]
      }
    ]
  },
  "art-nonton-28": {
    "title": "实时加入预定的首播",
    "summary": "首播让粉丝可以与创作者在完全相同的秒数一起观看全新剧集或音乐视频。",
    "steps": [
      {
        "title": "在首播卡片上点击通知我",
        "description": "在倒计时首播卡片上点击通知我，以便在直播开始前5分钟收到提醒。",
        "keywords": [
          "首播",
          "通知我"
        ]
      },
      {
        "title": "加入等候室并实时聊天",
        "description": "在倒计时结束前打开观看页面，与其他粉丝和创作者实时聊天。",
        "keywords": [
          "等候室",
          "实时聊天"
        ]
      }
    ]
  },
  "art-nonton-29": {
    "title": "在缺少你的语言时启用人工智能自动翻译字幕",
    "summary": "使用智能人工智能字幕翻译，即时将日语或英语字幕转换为你偏好的语言。",
    "steps": [
      {
        "title": "先打开字幕",
        "description": "点击CC图标，打开播放器设置 > 字幕。",
        "keywords": [
          "自动翻译",
          "人工智能字幕"
        ]
      },
      {
        "title": "选择自动翻译到你的语言",
        "description": "点击自动翻译，从列表中选择你想要的目标语言。",
        "keywords": [
          "目标语言",
          "人工智能翻译"
        ]
      }
    ]
  },
  "art-nonton-30": {
    "title": "为Wi-Fi和移动数据分别设置默认视频质量",
    "summary": "配置自动质量配置文件，让播放器在Wi-Fi上默认使用1080p60，在蜂窝网络上默认使用省流量分辨率。",
    "steps": [
      {
        "title": "打开视频质量偏好设置",
        "description": "前往设置 > 播放 > 质量偏好设置。",
        "keywords": [
          "质量偏好设置",
          "Wi-Fi与蜂窝网络"
        ]
      },
      {
        "title": "为每种网络类型分配配置文件",
        "description": "为Wi-Fi选择更高画质，为移动网络选择省流量。",
        "keywords": [
          "网络配置文件",
          "自动"
        ]
      }
    ]
  },
  "art-shorts-1": {
    "title": "如何在黑短视频中浏览60FPS竖屏动态",
    "summary": "黑短视频提供可上下流畅滑动的快速60FPS竖屏短片。",
    "steps": [
      {
        "title": "在导航中打开短视频标签页",
        "description": "点击手机底部导航栏或平板电脑左侧边栏上的黑短视频图标。",
        "keywords": [
          "短视频标签页",
          "竖屏导航"
        ]
      },
      {
        "title": "在短片之间竖向滑动",
        "description": "向上滑动进入下一个短片，或向下滑动返回上一个短片。",
        "keywords": [
          "竖向滑动",
          "60FPS短片"
        ]
      }
    ]
  },
  "art-shorts-2": {
    "title": "重复使用另一条黑短视频中的热门音频和音乐",
    "summary": "将现有短视频中的热门动漫歌曲或声音片段直接采样到你自己的竖屏作品中。",
    "steps": [
      {
        "title": "点击右下角旋转的音频唱片",
        "description": "在观看短视频时，点击右下角旋转的音乐唱片图标。",
        "keywords": [
          "音频唱片",
          "热门声音"
        ]
      },
      {
        "title": "选择使用此声音",
        "description": "在声音详情页面点击使用此声音，打开已预加载该曲目的短视频相机。",
        "keywords": [
          "使用此声音",
          "短视频相机"
        ]
      }
    ]
  },
  "art-shorts-3": {
    "title": "在黑短视频编辑器中添加定时文字叠加层",
    "summary": "添加在短视频的精确时刻出现和消失的对白字幕或点睛叠加层。",
    "steps": [
      {
        "title": "打开短视频编辑屏幕",
        "description": "选择或录制竖屏短片后，点击文字（Aa）工具。",
        "keywords": [
          "定时文字",
          "短视频编辑器"
        ]
      },
      {
        "title": "调整文字显示时长",
        "description": "输入文字，点击文字气泡，选择时间，沿时间轴拖动开始点和结束点。",
        "keywords": [
          "时间轴",
          "文字时间"
        ]
      }
    ]
  },
  "art-shorts-4": {
    "title": "在黑短视频中链接长视频相关视频",
    "summary": "使用可点击的相关视频链接，将短视频观众直接带到你的完整剧集或长版动漫音乐视频。",
    "steps": [
      {
        "title": "打开短视频上传详情",
        "description": "在发布短视频之前的上传详情屏幕上点击相关视频。",
        "keywords": [
          "相关视频",
          "短视频链接"
        ]
      },
      {
        "title": "从你的频道选择完整视频",
        "description": "选择相关的完整长度视频。短视频标题正上方会出现一个可点击的链接标签。",
        "keywords": [
          "短视频链接",
          "视频推广"
        ]
      }
    ]
  },
  "art-shorts-5": {
    "title": "在短视频录制器中应用色彩滤镜和动漫特效",
    "summary": "使用赛博朋克霓虹、樱花粉彩或影院级动漫对比度等色彩分级预设来提升画面。",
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
        "title": "预览并选择你的预设",
        "description": "实时滑动浏览预设，在录制前点击你喜欢的效果。",
        "keywords": [
          "樱花粉彩",
          "色彩分级"
        ]
      }
    ]
  },
  "art-shorts-6": {
    "title": "将绿幕与自定义动漫背景结合使用",
    "summary": "在拍摄动漫反应视频时，将真实背景替换为图库中的照片或片段。",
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
        "title": "选择背景素材并调整位置",
        "description": "从设备中选择背景，然后捏合和拖动以调整自己大小或重新定位。",
        "keywords": [
          "动漫反应",
          "背景"
        ]
      }
    ]
  },
  "art-shorts-7": {
    "title": "在短视频中平衡原声与背景音乐音量",
    "summary": "确保你的解说声音在充满活力的动漫歌曲背景音乐上依然清晰易懂。",
    "steps": [
      {
        "title": "在短视频编辑器中打开音量混合器",
        "description": "在编辑短片时，点击音频混合器滑块图标。",
        "keywords": [
          "音频混合器",
          "旁白音量"
        ]
      },
      {
        "title": "平衡原声和音乐轨道滑块",
        "description": "将原声设置为85–100%，将音乐轨道音量降低到约20–35%。",
        "keywords": [
          "音乐轨道",
          "原声"
        ]
      }
    ]
  },
  "art-shorts-8": {
    "title": "将长版黑管视频混剪为短视频片段",
    "summary": "将标志性的长视频时刻变成黑短视频短片，并自动标注回原作者。",
    "steps": [
      {
        "title": "点击源视频下方的混剪",
        "description": "在观看可混剪视频时，点击混剪并选择剪辑为短视频。",
        "keywords": [
          "短视频混剪",
          "自动标注"
        ]
      },
      {
        "title": "选择最长60秒的片段",
        "description": "拖动选择框以截取最长60秒的片段，然后进入编辑器。",
        "keywords": [
          "修剪片段",
          "60秒"
        ]
      }
    ]
  },
  "art-shorts-9": {
    "title": "为你的黑短视频选择自定义封面帧",
    "summary": "挑选竖屏视频中最清晰的一帧，在频道网格和搜索中代表它。",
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
        "title": "滑动到理想帧并确认",
        "description": "将进度条滑到最清晰的一帧，点击完成。",
        "keywords": [
          "帧选择器",
          "频道个人资料"
        ]
      }
    ]
  },
  "art-shorts-10": {
    "title": "在短视频播放器中暂停、拖动和查看评论",
    "summary": "了解竖屏短视频播放器中的快捷控件，包括阅读回复和拖动到特定时刻。",
    "steps": [
      {
        "title": "点击一次以暂停和恢复",
        "description": "点击屏幕中央以暂停播放并显示底部时间轴进度条。",
        "keywords": [
          "暂停短视频",
          "进度条"
        ]
      },
      {
        "title": "点击右侧操作列中的评论",
        "description": "点击右侧的评论气泡，在播放继续的同时打开评论面板。",
        "keywords": [
          "短视频评论",
          "评论面板"
        ]
      }
    ]
  },
  "art-shorts-11": {
    "title": "为即将到来的短视频项目保存喜欢的声音",
    "summary": "将热门音乐或对白片段收藏到你的个人收藏中，以便随时拍摄使用。",
    "steps": [
      {
        "title": "打开短视频音频详情页面",
        "description": "点击短视频播放器底部的歌曲标题或声音名称。",
        "keywords": [
          "保存声音",
          "音乐收藏"
        ]
      },
      {
        "title": "点击添加到收藏夹",
        "description": "点击书签图标，将曲目保存在声音选择器的已保存标签页下。",
        "keywords": [
          "收藏音频",
          "已保存标签页"
        ]
      }
    ]
  },
  "art-shorts-12": {
    "title": "使用免提倒计时录制定时器",
    "summary": "3秒或10秒倒计时定时器让角色扮演者和舞蹈翻跳创作者可以免提就位。",
    "steps": [
      {
        "title": "点击短视频相机中的秒表图标",
        "description": "在右侧相机工具栏上，开始拍摄前点击定时器。",
        "keywords": [
          "相机定时器",
          "角色扮演翻跳"
        ]
      },
      {
        "title": "选择倒计时延迟和停止点",
        "description": "选择3秒或10秒延迟，并拖动标记来设置录制自动停止的位置。",
        "keywords": [
          "倒计时",
          "自动停止"
        ]
      }
    ]
  },
  "art-shorts-13": {
    "title": "录制多段短视频并撤销最后一段",
    "summary": "将多个拍摄片段录入一个短视频，并撤销最后一次拍摄而不丢失之前的片段。",
    "steps": [
      {
        "title": "为每个片段点击或按住录制",
        "description": "录制第一段，暂停，更换相机角度，录制下一段。",
        "keywords": [
          "多段",
          "片段过渡"
        ]
      },
      {
        "title": "如果拍摄出错就使用撤销",
        "description": "点击录制按钮旁边的弯曲撤销箭头，只丢弃最新的一段。",
        "keywords": [
          "撤销片段",
          "上一段"
        ]
      }
    ]
  },
  "art-shorts-14": {
    "title": "使用对齐工具实现无缝角色扮演转场",
    "summary": "对齐叠加层会显示上一段最后一帧的淡淡残影，让服装切换无缝对齐。",
    "steps": [
      {
        "title": "先录制你的开场片段",
        "description": "按姿势拍摄初始片段，然后暂停录制。",
        "keywords": [
          "对齐工具",
          "角色扮演转场"
        ]
      },
      {
        "title": "开启对齐幽灵叠加层",
        "description": "点击相机工具栏上的对齐图标，将你的姿势与上一帧对齐。",
        "keywords": [
          "幽灵叠加层",
          "姿势"
        ]
      }
    ]
  },
  "art-shorts-15": {
    "title": "在编辑短视频片段后添加旁白",
    "summary": "在视觉时间轴组装完成后，在作画剪辑上录制解说或旁白。",
    "steps": [
      {
        "title": "打开拍摄后编辑屏幕",
        "description": "在相机屏幕上确认拍摄，点击底部的麦克风（旁白）图标。",
        "keywords": [
          "旁白",
          "解说"
        ]
      },
      {
        "title": "沿时间轴录制旁白",
        "description": "将播放头移到你想说话的位置，按住麦克风按钮进行录制。",
        "keywords": [
          "时间轴",
          "录音"
        ]
      }
    ]
  },
  "art-shorts-16": {
    "title": "阅读黑短视频的效果与留存率分析",
    "summary": "在工作室中跟踪已观看与滑走指标，衡量你的前3秒吸引观众的效果。",
    "steps": [
      {
        "title": "在创作者工作室中打开短视频内容标签页",
        "description": "前往创作者工作室 > 内容 > 短视频，选择一个片段。",
        "keywords": [
          "短视频分析",
          "已观看与滑走"
        ]
      },
      {
        "title": "评估留存率和循环率",
        "description": "查看看完短视频的观众百分比和平均循环重播次数。",
        "keywords": [
          "观众留存率",
          "循环率"
        ]
      }
    ]
  },
  "art-shorts-17": {
    "title": "当短视频推荐不符合你的兴趣时提供反馈",
    "summary": "帮助黑短视频动态过滤掉跑题的短片，让推荐聚焦于你喜欢的动漫类型。",
    "steps": [
      {
        "title": "打开短视频上的三个点",
        "description": "在观看短视频时点击三个点菜单图标。",
        "keywords": [
          "不感兴趣",
          "短视频个性化"
        ]
      },
      {
        "title": "选择不感兴趣或不推荐此频道",
        "description": "播放器会跳过该短片，并立即调整你的短视频品味档案。",
        "keywords": [
          "不推荐",
          "动态算法"
        ]
      }
    ]
  },
  "art-shorts-18": {
    "title": "为黑短视频播放开启自动字幕",
    "summary": "即使在公共场合静音观看，也能通过自动字幕跟上有声短视频。",
    "steps": [
      {
        "title": "点击短视频屏幕上的三个点",
        "description": "在短视频播放器内点击三个点并选择字幕。",
        "keywords": [
          "短视频字幕",
          "静音模式"
        ]
      },
      {
        "title": "选择可用的字幕语言",
        "description": "选择英语或印尼语，在标题区域上方显示同步字幕。",
        "keywords": [
          "转录",
          "无障碍"
        ]
      }
    ]
  },
  "art-shorts-19": {
    "title": "在黑短视频中添加互动投票贴纸",
    "summary": "通过互动短视频投票贴纸，直接让观众投票选出喜欢的角色或下一集创意。",
    "steps": [
      {
        "title": "在编辑器中选择投票或问答贴纸",
        "description": "录制后点击短视频编辑屏幕上的贴纸图标。",
        "keywords": [
          "投票贴纸",
          "观众互动"
        ]
      },
      {
        "title": "填写你的问题和答案选项",
        "description": "输入带2到4个选项的简短提示，并将其放在安全屏幕区域内。",
        "keywords": [
          "快速投票",
          "安全区域"
        ]
      }
    ]
  },
  "art-shorts-20": {
    "title": "将黑短视频短片分享到聊天应用或社交媒体",
    "summary": "分享带有频道水印的直接链接或导出竖屏短片，用于跨平台推广。",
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
    "title": "将短片剪辑自动同步到音乐节拍",
    "summary": "自动节拍同步会根据你所选曲目的节奏，自动修剪一连串照片或动漫剪辑。",
    "steps": [
      {
        "title": "为短视频选择多个图库短片",
        "description": "在短视频相机中点击图库，选择3到10个短片或照片。",
        "keywords": [
          "自动节拍同步",
          "动画音乐视频短视频"
        ]
      },
      {
        "title": "启用自动节拍同步",
        "description": "先选择你的音乐曲目，然后开启同步到节拍，让剪辑干净利落地卡上节奏。",
        "keywords": [
          "歌曲节拍",
          "自动过渡"
        ]
      }
    ]
  },
  "art-shorts-22": {
    "title": "修复上传后模糊的黑短视频画质",
    "summary": "避免过度重压缩，等待服务器端高清/60FPS编码干净利落地完成。",
    "steps": [
      {
        "title": "以足够码率导出1080x1920",
        "description": "在上传到短视频前，以60FPS、MP4 H.264导出12–18 Mbps。",
        "keywords": [
          "模糊视频",
          "18 Mbps码率"
        ]
      },
      {
        "title": "发布前等待高清处理完成",
        "description": "在切换为公开前，将上传内容保持为不公开5–10分钟，直到高清60FPS转码完成。",
        "keywords": [
          "高清处理",
          "公开可见性"
        ]
      }
    ]
  },
  "art-upload-1": {
    "title": "黑管工作室中支持的视频文件格式和规范标准",
    "summary": "黑管工作室支持多种具有高压缩效率的现代视频文件格式，为社区带来最佳视觉质量。",
    "notes": "通过黑创作者工作室上传的每个视频的最大文件大小为每个视频10 GB。",
    "steps": [
      {
        "title": "确保容器格式兼容",
        "description": "系统支持MP4、WebM和MKV文件容器。我们强烈建议使用H.264、H.265（HEVC）或AV1视频编解码器，以获得最高流媒体效率。",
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
        "description": "标准视频使用16:9（横向）宽高比，分辨率最低为1280x720（720p），最高为3840x2160（4K）。",
        "keywords": [
          "16:9比例",
          "1080p分辨率",
          "4K分辨率"
        ]
      },
      {
        "title": "调整帧率和音频设置",
        "description": "黑管支持最高60 FPS的恒定帧率。音频轨道请使用最低码率192 kbps的AAC立体声或Opus编解码器。",
        "keywords": [
          "恒定60 FPS",
          "AAC立体声",
          "Opus 192 kbps"
        ]
      }
    ]
  },
  "art-upload-2": {
    "title": "制作和上传竖屏黑短视频视频指南",
    "summary": "黑短视频是创作者以竖屏格式分享最长60秒的动漫作画短片、梗合集或音乐片段的有力方式。",
    "notes": "黑短视频自动支持带无缝音乐同步的无缝循环播放。",
    "steps": [
      {
        "title": "准备竖屏视频",
        "description": "确保你的视频为9:16竖屏宽高比（1080x1920分辨率），时长不超过60秒。",
        "keywords": [
          "9:16竖屏格式",
          "1080x1920",
          "60秒限制"
        ]
      },
      {
        "title": "通过创建短视频菜单上传",
        "description": "点击主导航栏上的添加（+）按钮，然后选择创建黑短视频。",
        "keywords": [
          "添加（+）按钮",
          "黑短视频"
        ]
      },
      {
        "title": "包含相关话题标签",
        "description": "在简介中包含#黑短视频话题标签和动漫类别，让你的视频被推荐到观众的短视频动态中。",
        "keywords": [
          "#黑短视频",
          "短视频动态",
          "动漫类别"
        ]
      }
    ]
  },
  "art-upload-3": {
    "title": "制作和设置引人注目的动漫缩略图指南",
    "summary": "缩略图是潜在观众在首页动态中看到的第一个元素。高质量缩略图已被证明能提高你视频的点击率（CTR）。",
    "notes": "避免使用低分辨率图片或过小的文字，让缩略图在智能手机屏幕上保持清晰易读。",
    "steps": [
      {
        "title": "准备高质量图片文件",
        "description": "创建小于5 MB的PNG或WebP格式的1280x720像素图片（16:9宽高比）。",
        "keywords": [
          "1280x720",
          "16:9比例",
          "PNG格式"
        ]
      },
      {
        "title": "在工作室表单中上传图片",
        "description": "在视频上传详情步骤中，点击上传自定义缩略图区域，从设备存储中选择图片。",
        "keywords": [
          "自定义缩略图",
          "工作室表单"
        ]
      }
    ]
  },
  "art-upload-4": {
    "title": "动漫视频标题、类别标签和简介优化策略",
    "summary": "在标题和标签中使用准确的动漫关键词，有助于黑管算法将你的作品推荐给合适的观众。",
    "notes": "在简介中列出创作者社交链接、背景音乐来源和章节时间戳。",
    "steps": [
      {
        "title": "写一个信息丰富的标题",
        "description": "包含动漫标题、剧集编号或视频主题，以及[60FPS]或[动漫 音乐视频]等视觉质量标签。",
        "keywords": [
          "信息丰富的标题",
          "[60FPS]",
          "[动漫 音乐视频]"
        ]
      },
      {
        "title": "选择相关类别",
        "description": "从类别下拉菜单中选择合适的主要类别（音乐、动漫音乐视频、游戏、教程或探索）。",
        "keywords": [
          "主要类别",
          "动漫音乐视频",
          "音乐"
        ]
      }
    ]
  },
  "art-upload-5": {
    "title": "动漫版权规则、背景音乐许可和内容识别系统",
    "summary": "黑管维护对全球动漫工作室许可方和音乐作曲家的知识产权保护。",
    "notes": "除非权利持有人提交特定的下架请求，否则内容识别版权主张不会限制你视频的播放。",
    "steps": [
      {
        "title": "了解合理使用政策",
        "description": "只要包含创意转换且未经许可不重新上传完整动漫剧集，动画音乐视频（动漫音乐视频）、评论和视觉分析都是被允许的。",
        "keywords": [
          "合理使用",
          "创意转换",
          "版权"
        ]
      },
      {
        "title": "自动内容识别扫描",
        "description": "视频上传后，黑管的内容识别扫描器会将音频与我们的许可数据库进行匹配。如果检测到官方许可音乐，自动版权主张会与权利持有人共享。",
        "keywords": [
          "内容识别",
          "版权声明",
          "音乐许可"
        ]
      }
    ]
  },
  "art-upload-6": {
    "title": "自动安排视频发布时间",
    "summary": "在周末上传多个视频并设置自动发布计划，让频道每天保持更新。",
    "steps": [
      {
        "title": "上传时打开可见性步骤",
        "description": "在工作室上传视频表单中，进入最后的可见性阶段。",
        "keywords": [
          "发布计划",
          "可见性"
        ]
      },
      {
        "title": "设置日期、时间和时区",
        "description": "选择“定时发布”选项，设置日期和最适合观众的发布时间，然后点击“保存计划”。",
        "keywords": [
          "自动发布",
          "工作室日历"
        ]
      }
    ]
  },
  "art-upload-7": {
    "title": "为音乐视频发布或特别节目设置首映",
    "summary": "首映将新视频发布与实时聊天和电影感倒计时结合，把发布变成与社区共享的剧场活动。",
    "steps": [
      {
        "title": "安排视频并勾选“设为首映”",
        "description": "在上传可见性菜单中选择“定时发布”，并勾选“设为首映”。",
        "keywords": [
          "设置首映",
          "倒计时"
        ]
      },
      {
        "title": "选择倒计时主题并分享链接",
        "description": "选择一个2分钟的视觉倒计时主题，并在活动开始前分享观看页面链接。",
        "keywords": [
          "倒计时主题",
          "观看页面"
        ]
      }
    ]
  },
  "art-upload-8": {
    "title": "上传SRT、VTT或ASS格式的多语言字幕文件",
    "summary": "通过附加翻译成不同语言的多个字幕文件，支持国际观众。",
    "steps": [
      {
        "title": "在工作室视频详情中打开字幕菜单",
        "description": "前往创作者工作室 > 内容，选择所需视频并点击“字幕”标签。",
        "keywords": [
          "上传SRT",
          "ASS字幕",
          "VTT"
        ]
      },
      {
        "title": "添加语言并上传文本文件",
        "description": "点击“添加语言”，选择目标语言，然后上传时间同步的.srt或.vtt文件。",
        "keywords": [
          "多语言",
          "时间同步"
        ]
      }
    ]
  },
  "art-upload-9": {
    "title": "在简介中添加视频章节（时间戳）以便轻松导航",
    "summary": "在视频简介中添加连续时间戳，可自动将播放器进度条分成清晰的章节段。",
    "steps": [
      {
        "title": "从00:00开始时间戳列表",
        "description": "在工作室视频简介框中，第一行以00:00开头，后面跟上开场章节标题。",
        "keywords": [
          "00:00",
          "视频章节"
        ]
      },
      {
        "title": "至少包含三个连续时间戳",
        "description": "每个章节至少10秒，并按时间升序排列（例如00:00、01:25、04:10）。",
        "keywords": [
          "章节顺序",
          "视频简介"
        ]
      }
    ]
  },
  "art-upload-10": {
    "title": "配置片尾画面以推荐下一个视频",
    "summary": "利用视频最后5到20秒显示订阅按钮以及其他播放列表或视频链接。",
    "steps": [
      {
        "title": "在工作室中打开片尾画面编辑器",
        "description": "在创作者工作室中选择至少25秒长的视频，然后打开“编辑器 > 片尾画面”。",
        "keywords": [
          "片尾画面",
          "片尾卡片"
        ]
      },
      {
        "title": "添加视频、播放列表或订阅元素",
        "description": "选择一个可用的模板布局，调整卡片位置，然后点击“保存”。",
        "keywords": [
          "订阅元素",
          "卡片模板"
        ]
      }
    ]
  },
  "art-upload-11": {
    "title": "为新访客设置频道预告片",
    "summary": "在频道页面顶部自动展示介绍视频或最佳作品。",
    "steps": [
      {
        "title": "在工作室中打开频道自定义",
        "description": "前往创作者工作室 > 自定义 > 布局。",
        "keywords": [
          "频道预告片",
          "频道布局"
        ]
      },
      {
        "title": "为订阅者选择预告片和精选视频",
        "description": "为未订阅访客指定一个视频，为回访订阅者指定一个最新精选视频。",
        "keywords": [
          "新访客",
          "回访订阅者"
        ]
      }
    ]
  },
  "art-upload-12": {
    "title": "管理待处理或未完成的视频上传草稿",
    "summary": "仍在上传或缺少必需元数据的视频会自动保存为草稿，直到准备好发布。",
    "steps": [
      {
        "title": "在内容中访问草稿筛选",
        "description": "打开创作者工作室 > 内容，将可见性状态筛选为“草稿”。",
        "keywords": [
          "上传草稿",
          "内容状态"
        ]
      },
      {
        "title": "继续编辑或删除草稿",
        "description": "点击草稿标题，继续填写简介、缩略图和发布时间表。",
        "keywords": [
          "完善元数据",
          "删除草稿"
        ]
      }
    ]
  },
  "art-upload-13": {
    "title": "发布后更新标题、简介和缩略图",
    "summary": "当已发布视频的点击率还有提升空间时，优化元数据或测试更新后的缩略图。",
    "steps": [
      {
        "title": "从工作室内容列表中选择视频",
        "description": "打开创作者工作室 > 内容，点击目标视频上的编辑（铅笔）图标。",
        "keywords": [
          "编辑视频",
          "点击率优化"
        ]
      },
      {
        "title": "更新元数据并点击保存",
        "description": "更换缩略图或优化标题后，点击右上角的“保存”。更改会立即生效，不会重置观看次数。",
        "keywords": [
          "更改缩略图",
          "保存更改"
        ]
      }
    ]
  },
  "art-upload-14": {
    "title": "通过工作室编辑器修剪视频开头、中间或结尾片段",
    "summary": "无需删除并重新上传视频，即可删除过长的等待画面或直播后的失误片段。",
    "steps": [
      {
        "title": "在工作室中打开修剪和裁剪工具",
        "description": "前往视频详情，在创作者工作室中选择“编辑器 > 修剪和裁剪”。",
        "keywords": [
          "修剪和裁剪",
          "视频编辑器"
        ]
      },
      {
        "title": "标记要删除的区间并处理",
        "description": "拖动蓝色修剪手柄或创建中间分割点，预览结果后点击“保存”，由服务器重新处理。",
        "keywords": [
          "中间剪切",
          "服务器处理"
        ]
      }
    ]
  },
  "art-upload-15": {
    "title": "应用年龄限制（18+）和受众标签",
    "summary": "确保成熟主题动画、强烈恐怖或暴力动作场景都按社区规范准确标注。",
    "steps": [
      {
        "title": "在上传详情中打开受众部分",
        "description": "在工作室上传/编辑表单中，向下滚动到“受众与年龄限制”部分。",
        "keywords": [
          "年龄限制",
          "18+内容"
        ]
      },
      {
        "title": "选择仅限成年观众",
        "description": "在适当情况下，启用将视频限制为18岁及以上观众的选项。",
        "keywords": [
          "遵守社区规范",
          "年龄筛选"
        ]
      }
    ]
  },
  "art-upload-16": {
    "title": "添加付费推广和赞助披露标签",
    "summary": "当视频包含付费产品评测、游戏赞助或代言时，必须向观众保持透明。",
    "steps": [
      {
        "title": "在视频详情中打开高级选项",
        "description": "在工作室中打开编辑视频页面，点击“显示更多”。",
        "keywords": [
          "付费推广",
          "赞助"
        ]
      },
      {
        "title": "勾选“我的视频包含付费推广”",
        "description": "启用披露复选框后，播放开始时会显示简短的提示横幅。",
        "keywords": [
          "赞助披露",
          "透明度"
        ]
      }
    ]
  },
  "art-upload-17": {
    "title": "了解观看次数、观看时长和订阅者增长分析面板",
    "summary": "通过创作者工作室面板中的关键指标图表，实时跟踪频道增长。",
    "steps": [
      {
        "title": "在创作者工作室中打开分析标签",
        "description": "点击频道上的“分析”菜单，查看28天业绩概览。",
        "keywords": [
          "频道分析",
          "观看时长"
        ]
      },
      {
        "title": "比较7天、28天或90天范围",
        "description": "使用右上角的日期范围选择器，评估每次上传如何带动订阅者激增。",
        "keywords": [
          "关键指标",
          "订阅者增长"
        ]
      }
    ]
  },
  "art-upload-18": {
    "title": "解读观众留存图表和流失点",
    "summary": "留存曲线会标出观众快进、重播或离开视频的确切秒数。",
    "steps": [
      {
        "title": "在分析中选择特定视频",
        "description": "打开“分析 > 内容”，选择一个完整长度的视频以查看留存详情。",
        "keywords": [
          "留存图表",
          "流失"
        ]
      },
      {
        "title": "识别图表中的峰值和低谷",
        "description": "点击峰值点，找出重播最多的场景，并改进观众常流失的部分。",
        "keywords": [
          "峰值时刻",
          "内容回顾"
        ]
      }
    ]
  },
  "art-upload-19": {
    "title": "分析观众人口统计和活跃观看时段",
    "summary": "了解年龄段、地区以及订阅者在黑管上最活跃的高峰时段。",
    "steps": [
      {
        "title": "在分析中打开受众子标签",
        "description": "在创作者工作室分析页面，将顶部标签切换为“受众”。",
        "keywords": [
          "观众人口统计",
          "活跃时段"
        ]
      },
      {
        "title": "查看观众活跃时间热力图",
        "description": "查看“观众在黑管上在线的时间”图表中最深的紫色条形，选择最佳上传时间。",
        "keywords": [
          "热力图",
          "最佳上传计划"
        ]
      }
    ]
  },
  "art-upload-20": {
    "title": "将频道分析报告导出为CSV和电子表格",
    "summary": "下载完整的视频表现表格，用于赞助方案或制作团队存档。",
    "steps": [
      {
        "title": "进入工作室分析高级模式",
        "description": "在创作者工作室中打开分析，选择“查看更多 / 高级模式”。",
        "keywords": [
          "CSV导出",
          "赞助报告"
        ]
      },
      {
        "title": "点击右上角的导出图标",
        "description": "选择CSV（.csv）格式，下载所选日期范围内的单个视频指标明细。",
        "keywords": [
          "视频指标",
          "下载报告"
        ]
      }
    ]
  },
  "art-upload-21": {
    "title": "开始游戏或绘画直播",
    "summary": "与动画粉丝社区进行最高1080p 60FPS的实时互动直播。",
    "prerequisites": "过去90天内无有效违规记录的已验证账号。",
    "steps": [
      {
        "title": "从创建（+）按钮打开直播",
        "description": "点击添加（+）按钮并选择“开始直播”，或从工作室面板配置串流密钥。",
        "keywords": [
          "直播",
          "串流密钥"
        ]
      },
      {
        "title": "配置标题、类别和实时消息协议软件",
        "description": "将服务器URL和串流密钥复制到开放广播软件 工作室中，或选择手机摄像头立即开播。",
        "keywords": [
          "开放广播软件 工作室",
          "实时消息协议",
          "60FPS直播"
        ]
      }
    ]
  },
  "art-upload-22": {
    "title": "为直播配置超低延迟",
    "summary": "将麦克风音频与观众在实时聊天中的回应之间的延迟降至2秒以下。",
    "steps": [
      {
        "title": "在工作室中打开直播控制室",
        "description": "在按下“开始直播”之前，滚动到直播控制室中的串流设置。",
        "keywords": [
          "超低延迟",
          "直播控制室"
        ]
      },
      {
        "title": "选择超低延迟选项",
        "description": "想要实时聊天互动更灵敏就选超低延迟，想要优先保证4K画质清晰就选普通延迟。",
        "keywords": [
          "快速回应",
          "实时聊天"
        ]
      }
    ]
  },
  "art-upload-23": {
    "title": "管理直播结束后的自动点播视频存档",
    "summary": "将直播录像保存为点播视频视频，让错过直播的观众也能点播观看。",
    "steps": [
      {
        "title": "将播后存档设为公开或不公开",
        "description": "在直播控制室中，将播后可见性设为“不公开”，如果计划先修剪开头再公开的话。",
        "keywords": [
          "点播视频存档",
          "播后"
        ]
      },
      {
        "title": "等待聊天回放处理",
        "description": "直播聊天记录会在直播结束后几分钟内自动与点播视频回放同步。",
        "keywords": [
          "聊天回放",
          "点播视频"
        ]
      }
    ]
  },
  "art-upload-24": {
    "title": "对错误的内容识别版权声明提出异议",
    "summary": "如果视频使用的是免版税或已获得正式许可的音频，却收到不准确的声明，请直接在工作室中提出异议。",
    "steps": [
      {
        "title": "打开受影响视频的声明详情",
        "description": "在创作者工作室 > 内容中，点击限制列中的版权声明徽章并选择“查看详情”。",
        "keywords": [
          "内容识别异议",
          "声明申诉"
        ]
      },
      {
        "title": "选择异议理由并附上许可证明",
        "description": "选择“我持有官方许可”或“原创作品”，附上许可证明代码并提交。",
        "keywords": [
          "许可证明",
          "免版税"
        ]
      }
    ]
  },
  "art-upload-25": {
    "title": "了解版权警告与普通声明的区别",
    "summary": "了解频道收到正式版权下架警告时的法律影响和恢复步骤。",
    "steps": [
      {
        "title": "在工作室面板中查看警告面板",
        "description": "打开创作者工作室面板，查看任何有效警告及其到期日期。",
        "keywords": [
          "版权警告",
          "有效警告"
        ]
      },
      {
        "title": "完成版权学校课程或请求撤回",
        "description": "警告持续90天，如果申诉方撤回通知或申诉成功，可以更早解除。",
        "keywords": [
          "90天",
          "声明撤回"
        ]
      }
    ]
  },
  "art-upload-26": {
    "title": "使用黑管免版税音频库（黑音频库）",
    "summary": "下载数百首免费低保真纯音乐、动画管弦乐曲和音效，无需担心版权声明。",
    "steps": [
      {
        "title": "在创作者工作室中打开音频库",
        "description": "打开创作者工作室，从导航菜单中选择音符图标（音频库）。",
        "keywords": [
          "黑音频库",
          "免版税"
        ]
      },
      {
        "title": "按氛围筛选并下载曲目",
        "description": "按流派、节奏或氛围筛选，试听曲目后下载高质量WAV或MP3音频文件。",
        "keywords": [
          "动画低保真",
          "音效"
        ]
      }
    ]
  },
  "art-upload-27": {
    "title": "使用默认简介模板加快上传速度",
    "summary": "设置捐赠链接、设备鸣谢和标准话题标签等默认文本，让每次新视频上传时自动预填。",
    "steps": [
      {
        "title": "前往工作室设置 > 上传默认值",
        "description": "打开创作者工作室 > 设置（齿轮图标），选择“上传默认值”标签。",
        "keywords": [
          "上传默认值",
          "简介模板"
        ]
      },
      {
        "title": "保存默认简介和可见性",
        "description": "填写简介模板，选择默认类别和语言，然后点击“保存”。",
        "keywords": [
          "默认话题标签",
          "自动化"
        ]
      }
    ]
  },
  "art-upload-28": {
    "title": "在视频播放期间添加信息卡片",
    "summary": "每当提到上一集或相关播放列表时，在视频右上角显示一个低调的浮动链接。",
    "steps": [
      {
        "title": "在工作室视频编辑器中选择卡片",
        "description": "打开“视频详情 > 编辑器 > 信息卡片”。",
        "keywords": [
          "信息卡片",
          "浮动链接"
        ]
      },
      {
        "title": "设置出现时间戳和关联内容",
        "description": "将播放头移动到你提到的确切时刻，选择视频或播放列表并保存。",
        "keywords": [
          "触发时间戳",
          "视频引用"
        ]
      }
    ]
  },
  "art-upload-29": {
    "title": "创建频道版块以整理频道主页",
    "summary": "用动画音乐视频、黑短视频、热门系列和最新上传的专属货架，让频道主页保持整洁有序。",
    "steps": [
      {
        "title": "在工作室中打开布局自定义",
        "description": "前往创作者工作室 > 自定义 > 布局 > 精选版块。",
        "keywords": [
          "版块",
          "频道主页"
        ]
      },
      {
        "title": "添加并重新排序内容货架",
        "description": "点击“添加版块”，选择类别或播放列表，然后拖动手柄重新排列行顺序。",
        "keywords": [
          "重新排序行",
          "精选播放列表"
        ]
      }
    ]
  },
  "art-upload-30": {
    "title": "管理视频可见性：公开、不公开和私密",
    "summary": "了解何时用“不公开”做仅限链接预览，何时用“私密”做内部频道存档。",
    "steps": [
      {
        "title": "上传或编辑时选择可见性状态",
        "description": "在创作者工作室内的视频详情页面打开可见性下拉菜单。",
        "keywords": [
          "公开",
          "不公开",
          "私密"
        ]
      },
      {
        "title": "应用符合需求的可见性",
        "description": "想要搜索曝光选“公开”，想要仅限链接分享的客户预览选“不公开”，想要仅自己账号可见选“私密”。",
        "keywords": [
          "不公开",
          "客户预览"
        ]
      }
    ]
  },
  "art-komentar-1": {
    "title": "使用弹幕（实时浮动屏幕评论）指南",
    "summary": "弹幕让观众评论在精确时间戳处直接滑过视频画面，营造令人兴奋的共享观影派对氛围。",
    "notes": "弹幕评论会自动审核，防止脏话或垃圾内容遮挡视频。",
    "steps": [
      {
        "title": "开启弹幕屏幕叠加",
        "description": "点击底部播放器栏上的弹幕气泡图标，显示或隐藏浮动评论。",
        "keywords": [
          "弹幕开关",
          "浮动评论",
          "播放器栏"
        ]
      },
      {
        "title": "发送弹幕评论",
        "description": "在视频下方的弹幕输入框中输入消息或反应，点击发送。评论会在该时间戳处滑过屏幕。",
        "keywords": [
          "弹幕输入",
          "实时反应",
          "视频时间戳"
        ]
      },
      {
        "title": "自定义弹幕密度和速度",
        "description": "前往“设置 > 弹幕设置”，配置文本不透明度、滚动速度和最大可见行数。",
        "keywords": [
          "文本不透明度",
          "滚动速度",
          "最大行数"
        ]
      }
    ]
  },
  "art-komentar-2": {
    "title": "评论审核、剧透标签和脏话过滤",
    "summary": "创作者可以完全掌控评论区，让它保持干净、友好，没有不受欢迎的动画剧透。",
    "notes": "观众也可以在个人资料设置中开启防剧透保护，隐藏带有[SPOILER]标签的评论。",
    "steps": [
      {
        "title": "打开创作者社区设置",
        "description": "前往黑创作者工作室 > 设置 > 社区筛选。",
        "keywords": [
          "黑创作者工作室",
          "社区筛选"
        ]
      },
      {
        "title": "添加屏蔽词",
        "description": "将角色剧透关键词或不当用语添加到自动屏蔽列表。",
        "keywords": [
          "屏蔽词",
          "剧透筛选",
          "屏蔽列表"
        ]
      }
    ]
  },
  "art-komentar-3": {
    "title": "举报负面评论、仇恨言论和垃圾内容",
    "summary": "黑管建立在相互尊重的基础上。用户可以举报骚扰、诈骗或仇恨言论，以获得及时处理。",
    "notes": "举报者身份严格保密，绝不会透露给被举报账号。",
    "steps": [
      {
        "title": "打开目标评论的菜单",
        "description": "点击要举报评论旁边的竖排三点图标。",
        "keywords": [
          "三点",
          "评论菜单"
        ]
      },
      {
        "title": "选择举报原因",
        "description": "选择侵权类别：垃圾内容或诈骗、仇恨言论、未标注剧透或骚扰。",
        "keywords": [
          "举报原因",
          "垃圾内容",
          "仇恨言论"
        ]
      },
      {
        "title": "提交举报给审核员",
        "description": "点击“提交举报”。黑管审核员会在24小时内审查并处理。",
        "keywords": [
          "提交举报",
          "黑团队审核"
        ]
      }
    ]
  },
  "art-komentar-4": {
    "title": "在频道视频上置顶评论",
    "summary": "创作者可以将重要评论置顶到讨论串顶部，用于更正、鸣谢链接或公告。",
    "steps": [
      {
        "title": "找到要置顶的评论",
        "description": "打开频道视频上的评论串，点击评论旁的三点图标。",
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
  "art-komentar-5": {
    "title": "给创作者爱心并回复观众",
    "summary": "用带有频道头像的创作者爱心徽章，突出优秀的观众评论。",
    "steps": [
      {
        "title": "点击观众评论下的爱心图标",
        "description": "以频道所有者身份登录时，点击点赞按钮旁边的爱心图标。",
        "keywords": [
          "创作者爱心",
          "表示感谢"
        ]
      },
      {
        "title": "自动通知观众",
        "description": "评论者会收到通知，显示自己的评论已获得创作者点赞爱心。",
        "keywords": [
          "爱心通知",
          "互动"
        ]
      }
    ]
  },
  "art-komentar-6": {
    "title": "在频道社区标签中创建文字、图片和动图帖子",
    "summary": "无需上传完整视频，也能与订阅者分享幕后更新、美术草图或表情包。",
    "steps": [
      {
        "title": "在频道上打开社区标签",
        "description": "打开你的频道，切换到社区标签，点击“创建帖子”。",
        "keywords": [
          "社区标签",
          "动图帖子"
        ]
      },
      {
        "title": "附加图片或动图并发布",
        "description": "写下更新，附加最多5张图片或动画动图，然后点击发布。",
        "keywords": [
          "社区图片",
          "频道更新"
        ]
      }
    ]
  },
  "art-komentar-7": {
    "title": "在社区标签中发起文字和图片投票",
    "summary": "通过即时投票，让观众决定你下次应该评测哪部动画作品。",
    "steps": [
      {
        "title": "在社区编辑器中选择投票模式",
        "description": "在频道社区标签中，点击底部工具栏上的投票图标。",
        "keywords": [
          "社区投票",
          "投票"
        ]
      },
      {
        "title": "添加2到5个选项并发布",
        "description": "输入问题和最多5个选项（可附图片），然后点击发布。",
        "keywords": [
          "图片投票",
          "答案选项"
        ]
      }
    ]
  },
  "art-komentar-8": {
    "title": "在实时聊天中启用慢速模式",
    "summary": "当数千名观众同时发言时，在消息之间添加冷却时间，防止刷屏。",
    "steps": [
      {
        "title": "在直播控制室中打开聊天设置",
        "description": "在直播或首映控制中，点击实时聊天面板内的齿轮图标。",
        "keywords": [
          "慢速模式",
          "实时聊天"
        ]
      },
      {
        "title": "选择以秒为单位的冷却间隔",
        "description": "开启慢速模式，在消息之间选择5秒、15秒、30秒或60秒的间隔。",
        "keywords": [
          "消息间隔",
          "直播审核"
        ]
      }
    ]
  },
  "art-komentar-9": {
    "title": "启用仅订阅者实时聊天",
    "summary": "将聊天限制为频道订阅者，让直播对话更专注，并防止垃圾机器人。",
    "steps": [
      {
        "title": "打开实时聊天参与者设置",
        "description": "在直播期间，点击实时聊天框顶部的三点菜单。",
        "keywords": [
          "仅订阅者",
          "防机器人"
        ]
      },
      {
        "title": "开启仅订阅者模式和最短时长",
        "description": "选择“仅订阅者”，并设置最短订阅时长（例如10分钟或1天）。",
        "keywords": [
          "订阅要求",
          "管理聊天"
        ]
      }
    ]
  },
  "art-komentar-10": {
    "title": "指派社区管理员监督实时聊天",
    "summary": "授予受信任的社区成员删除违规消息或禁言刷屏者的权限。",
    "steps": [
      {
        "title": "将用户昵称添加到管理员列表",
        "description": "前往创作者工作室 > 设置 > 社区 > 管理员。",
        "keywords": [
          "聊天管理员",
          "扳手图标"
        ]
      },
      {
        "title": "选择普通或管理管理员",
        "description": "粘贴其频道URL或@用户名。管理员会在实时聊天中在名字旁显示特殊的蓝色徽章。",
        "keywords": [
          "管理员徽章",
          "禁言"
        ]
      }
    ]
  },
  "art-komentar-11": {
    "title": "使用[SPOILER]标签和剧集讨论礼仪",
    "summary": "通过用剧透标签标注剧情细节，保护尚未观看最新剧集的观众。",
    "steps": [
      {
        "title": "以[SPOILER]标签开始评论",
        "description": "在写最近的动画或漫画剧情之前，先在评论开头输入[SPOILER]。",
        "keywords": [
          "剧透标签",
          "社区礼仪"
        ]
      },
      {
        "title": "文本自动模糊直到点击",
        "description": "评论会显示在点击揭示的遮罩后面，观众不会意外被剧透。",
        "keywords": [
          "模糊遮罩",
          "点击揭示"
        ]
      }
    ]
  },
  "art-komentar-12": {
    "title": "在评论和弹幕中启用个人防剧透保护",
    "summary": "在追看连载动画系列时，自动隐藏带有剧透标签的评论和屏蔽关键词。",
    "steps": [
      {
        "title": "打开隐私和社区设置",
        "description": "前往“设置 > 隐私与数据 > 防剧透筛选”。",
        "keywords": [
          "防剧透",
          "观众保护"
        ]
      },
      {
        "title": "开启无剧透模式",
        "description": "开启“隐藏剧透评论”后，风险评论会保持折叠状态，除非你选择展开。",
        "keywords": [
          "隐藏剧透",
          "折叠评论"
        ]
      }
    ]
  },
  "art-komentar-13": {
    "title": "在评论中添加可交互时间戳",
    "summary": "在评论中链接确切的场景时间，让读者一键跳转到该时刻。",
    "steps": [
      {
        "title": "在评论中输入MM:SS时间格式",
        "description": "在评论文字中写入03:45或12:08这样的时间戳。",
        "keywords": [
          "评论时间戳",
          "格式03:45"
        ]
      },
      {
        "title": "发布后转换为可点击的蓝色链接",
        "description": "黑管会将时间戳转换为视频播放器可点击的蓝色跳转链接。",
        "keywords": [
          "蓝色链接",
          "跳转到场景"
        ]
      }
    ]
  },
  "art-komentar-14": {
    "title": "在评论中设置粗体、斜体和删除线格式",
    "summary": "使用简单的文本格式语法，突出动画评测或台词引用中的要点。",
    "steps": [
      {
        "title": "用格式符号包裹文字",
        "description": "用星号（*粗体*）、下划线（_斜体_）或连字符（-删除线-）包裹文字。",
        "keywords": [
          "文本格式",
          "粗体斜体"
        ]
      },
      {
        "title": "发布并验证渲染样式",
        "description": "发布后，评论会以应用的格式显示。",
        "keywords": [
          "评论样式",
          "回顾"
        ]
      }
    ]
  },
  "art-komentar-15": {
    "title": "在频道中禁言和隐藏用户",
    "summary": "通过隐藏捣乱用户，让他们的评论不再出现在你的视频中，保持讨论和平。",
    "steps": [
      {
        "title": "点击捣乱评论上的三点",
        "description": "打开发送垃圾内容或侮辱言论的用户旁边的选项。",
        "keywords": [
          "屏蔽用户",
          "隐藏用户"
        ]
      },
      {
        "title": "选择“从频道隐藏用户”",
        "description": "选择“从频道隐藏用户”。该用户以后的评论在你的视频中对其他观众不可见。",
        "keywords": [
          "频道隐藏",
          "社区安全"
        ]
      }
    ]
  },
  "art-komentar-16": {
    "title": "在实时聊天和评论中发送塔可吉祥物表情贴纸",
    "summary": "用可爱的蓝色吉祥物塔可的12种官方动画贴纸表情来表达热情。",
    "steps": [
      {
        "title": "点击消息输入框中的贴纸图标",
        "description": "在评论或实时聊天栏内，点击右侧的贴纸图标。",
        "keywords": [
          "塔可贴纸",
          "吉祥物表情"
        ]
      },
      {
        "title": "选择塔可贴纸并发送",
        "description": "选择“喜欢”“兴奋”“点赞”或“惊讶”等表情，发送到聊天中。",
        "keywords": [
          "塔可 Q版",
          "实时聊天"
        ]
      }
    ]
  },
  "art-komentar-17": {
    "title": "用@用户名标签提及创作者或用户",
    "summary": "在讨论中标记朋友或创作者，让他们收到直接回复通知。",
    "steps": [
      {
        "title": "在@后输入昵称",
        "description": "在撰写评论或回复时，在@后输入用户名的前几个字母。",
        "keywords": [
          "提及",
          "@用户名"
        ]
      },
      {
        "title": "从自动完成中选择账号",
        "description": "点击弹出列表中匹配的账号，正确关联提及通知。",
        "keywords": [
          "自动完成",
          "标签通知"
        ]
      }
    ]
  },
  "art-komentar-18": {
    "title": "自定义弹幕颜色和屏幕位置（顶部/底部）",
    "summary": "将你的弹幕消息设置为固定顶部/底部字幕样式，用于翻译注释或特别反应。",
    "steps": [
      {
        "title": "点击弹幕输入旁的调色板图标",
        "description": "在播放器下方输入弹幕评论时，点击调色板图标。",
        "keywords": [
          "弹幕颜色",
          "文本位置"
        ]
      },
      {
        "title": "选择颜色和显示模式",
        "description": "选择文本颜色（白色、青色、樱花色、金色），并选择滚动、固定顶部或固定底部模式。",
        "keywords": [
          "青色",
          "樱花色",
          "显示模式"
        ]
      }
    ]
  },
  "art-komentar-19": {
    "title": "在创作者工作室中查看待审核评论",
    "summary": "含有可疑链接或敏感词的评论会被保留，直到你批准或删除。",
    "steps": [
      {
        "title": "在创作者工作室中打开评论",
        "description": "前往创作者工作室 > 社区 > 待审核标签。",
        "keywords": [
          "待审核",
          "审核队列"
        ]
      },
      {
        "title": "批准、删除或标记为垃圾内容",
        "description": "点击对勾发布评论，或点击垃圾桶图标永久删除。",
        "keywords": [
          "批准评论",
          "删除垃圾内容"
        ]
      }
    ]
  },
  "art-komentar-20": {
    "title": "启用或禁用特定视频的评论",
    "summary": "创作者可以暂停单个视频的评论，或要求发布前批准。",
    "steps": [
      {
        "title": "在工作室中打开视频详情",
        "description": "在创作者工作室 > 内容中选择目标视频，打开“评论与评分”。",
        "keywords": [
          "禁用评论",
          "严格审核"
        ]
      },
      {
        "title": "选择评论可见性政策",
        "description": "选择“全部允许”“保留可能不当的评论”“保留全部”或“禁用评论”。",
        "keywords": [
          "保留全部",
          "视频设置"
        ]
      }
    ]
  },
  "art-komentar-21": {
    "title": "按热门或最新排序评论",
    "summary": "切换评论排序，阅读热门讨论或按时间顺序监测最新实时反应。",
    "steps": [
      {
        "title": "点击评论标题中的排序方式",
        "description": "在视频播放器下方，点击评论标题旁的排序图标。",
        "keywords": [
          "评论排序",
          "热门 vs 最新"
        ]
      },
      {
        "title": "选择热门评论或最新优先",
        "description": "选择“最新优先”，可以按倒序查看新收到的评论。",
        "keywords": [
          "按时间顺序",
          "热门讨论"
        ]
      }
    ]
  },
  "art-komentar-22": {
    "title": "创建并分享5到60秒的视频片段",
    "summary": "将搞笑瞬间或史诗级动画场景做成可循环播放的5到60秒可分享片段。",
    "steps": [
      {
        "title": "点击播放器下方的剪刀（片段）按钮",
        "description": "在观看视频时，滚动标题下方的操作行，点击“创建片段”。",
        "keywords": [
          "创建片段",
          "史诗时刻"
        ]
      },
      {
        "title": "选择时间范围，添加标题并分享",
        "description": "设置5到60秒的时长，为片段命名，然后点击“分享片段”。",
        "keywords": [
          "片段链接",
          "60秒范围"
        ]
      }
    ]
  },
  "art-komentar-23": {
    "title": "点赞和点踩如何影响推荐",
    "summary": "点赞和点踩信号会调整你的首页推荐，同时为创作者提供私密反馈。",
    "steps": [
      {
        "title": "点击点赞保存到“喜欢的视频”",
        "description": "你点赞的视频会自动保存到资料库中的“喜欢的视频”播放列表。",
        "keywords": [
          "喜欢的视频",
          "点赞按钮"
        ]
      },
      {
        "title": "点踩数保持私密",
        "description": "点踩数在工作室中仅供创作者评估，私密保存，不对外公开。",
        "keywords": [
          "私密反馈",
          "点踩"
        ]
      }
    ]
  },
  "art-komentar-24": {
    "title": "管理评论回复和社区活动通知",
    "summary": "选择是否接收订阅频道的回复、提及或社区投票提醒。",
    "steps": [
      {
        "title": "打开应用通知设置",
        "description": "点击铃铛图标，然后在通知页面点击齿轮图标。",
        "keywords": [
          "回复提醒",
          "通知铃铛"
        ]
      },
      {
        "title": "切换通知类别",
        "description": "按需开关“回复我的评论”“提及”和“社区帖子”。",
        "keywords": [
          "提及",
          "社区帖子"
        ]
      }
    ]
  },
  "art-komentar-25": {
    "title": "为实时聊天审核添加自定义屏蔽词",
    "summary": "使用频道级屏蔽列表，自动过滤外部链接、赌博垃圾内容和脏话。",
    "steps": [
      {
        "title": "在社区设置中打开屏蔽词",
        "description": "前往创作者工作室 > 设置 > 社区 > 自动筛选。",
        "keywords": [
          "屏蔽词",
          "自动筛选"
        ]
      },
      {
        "title": "用逗号分隔关键词并启用屏蔽链接",
        "description": "输入用逗号分隔的屏蔽词，并启用“屏蔽新评论中的URL”。",
        "keywords": [
          "屏蔽URL",
          "反垃圾"
        ]
      }
    ]
  },
  "art-komentar-26": {
    "title": "如果评论被误删，请求审核",
    "summary": "如果一条礼貌的动画评论因关键词误判而被保留，你可以提交审核。",
    "steps": [
      {
        "title": "查看评论删除通知",
        "description": "打开关于被保留或删除评论的系统通知，查看被标记的部分。",
        "keywords": [
          "评论审核",
          "人工智能筛选"
        ]
      },
      {
        "title": "向社区支持提交文字申诉",
        "description": "使用帮助中心联系表单（评论与弹幕分类），附上你的消息片段。",
        "keywords": [
          "评论申诉",
          "帮助中心"
        ]
      }
    ]
  },
  "art-wallet-1": {
    "title": "了解我的黑币数字货币和汇率",
    "summary": "黑币是黑管的官方数字货币，固定汇率为1 黑币 = Rp 1,000（或$0.10），用于创作者支持交易。",
    "steps": [
      {
        "title": "打开我的黑币钱包",
        "description": "打开导航抽屉或侧边栏，选择“我的黑币”。",
        "keywords": [
          "我的黑币",
          "汇率"
        ]
      },
      {
        "title": "监控可用余额和月度记录",
        "description": "在钱包面板中查看总黑币、可提现余额和审核中余额。",
        "keywords": [
          "总黑币",
          "可提现余额"
        ]
      }
    ]
  },
  "art-wallet-2": {
    "title": "如何从钱包页面充值黑币套餐",
    "summary": "用包含赠送币的分级套餐充值黑币余额，赠送币可用于发送礼物和订阅贵宾频道。",
    "steps": [
      {
        "title": "在钱包中点击购买金币",
        "description": "打开“我的黑币”页面，点击“购买金币”按钮。",
        "keywords": [
          "充值",
          "购买金币"
        ]
      },
      {
        "title": "选择金币套餐和付款方式",
        "description": "选择想要的套餐，选择QRIS或电子钱包付款方式并确认。",
        "keywords": [
          "金币套餐",
          "奖励黑币"
        ]
      }
    ]
  },
  "art-wallet-3": {
    "title": "使用动态QRIS码充值付款指南",
    "summary": "黑管的动态QRIS系统会为每笔交易生成唯一二维码，兼容印尼银行应用和电子钱包。",
    "steps": [
      {
        "title": "结账时选择QRIS",
        "description": "在充值付款弹窗中选择QRIS，生成带有准确应付金额的动态二维码。",
        "keywords": [
          "动态QRIS",
          "扫描二维码"
        ]
      },
      {
        "title": "在过期前扫描或保存二维码图片",
        "description": "在显示的付款倒计时内，使用手机银行或电子钱包应用扫描二维码。",
        "keywords": [
          "手机银行",
          "付款窗口"
        ]
      }
    ]
  },
  "art-wallet-4": {
    "title": "如何使用戈佩数字钱包充值",
    "summary": "使用已绑定安卓手机的戈佩账号，快速完成黑币充值。",
    "steps": [
      {
        "title": "从付款方式中选择戈佩",
        "description": "在黑币结账界面选择戈佩，点击“继续付款”。",
        "keywords": [
          "戈佩",
          "即时付款"
        ]
      },
      {
        "title": "用Gojek PIN授权",
        "description": "确认账单明细并输入戈佩 PIN，直到交易状态更新为“已完成”。",
        "keywords": [
          "戈佩 PIN",
          "确认扣款"
        ]
      }
    ]
  },
  "art-wallet-5": {
    "title": "如何使用达纳数字钱包充值",
    "summary": "使用达纳余额或已绑定的银行卡在达纳内购买黑币套餐，无隐藏费用。",
    "steps": [
      {
        "title": "选择达纳付款方式",
        "description": "在“我的黑币”付款选择器中点击达纳。",
        "keywords": [
          "达纳",
          "结账"
        ]
      },
      {
        "title": "验证手机号和达纳 PIN",
        "description": "按照安全跳转到达纳结账页面的指引确认PIN，即可即时获得金币。",
        "keywords": [
          "达纳 PIN",
          "即时金币"
        ]
      }
    ]
  },
  "art-wallet-6": {
    "title": "如何使用奥沃数字钱包充值",
    "summary": "通过奥沃注册手机号，使用奥沃推送通知批准来支付黑币套餐。",
    "steps": [
      {
        "title": "选择奥沃并输入注册手机号",
        "description": "在付款界面选择奥沃，输入与奥沃账号绑定的手机号。",
        "keywords": [
          "奥沃",
          "推送通知"
        ]
      },
      {
        "title": "在60秒内于奥沃应用中批准付款",
        "description": "打开手机上收到的奥沃推送提醒，在60秒计时结束前点击“付款”。",
        "keywords": [
          "确认奥沃",
          "60秒"
        ]
      }
    ]
  },
  "art-wallet-7": {
    "title": "如何使用ShopeePay和LinkAja充值",
    "summary": "直接在钱包中使用ShopeePay或LinkAja余额，顺畅支持你喜欢的动画创作者。",
    "steps": [
      {
        "title": "选择ShopeePay或LinkAja标志",
        "description": "在黑币充值表单中点击ShopeePay或LinkAja，然后按“立即付款”。",
        "keywords": [
          "ShopeePay",
          "LinkAja"
        ]
      },
      {
        "title": "在已绑定的钱包应用中完成付款",
        "description": "输入电子钱包安全PIN，返回黑管查看更新后的余额。",
        "keywords": [
          "安全PIN",
          "余额更新"
        ]
      }
    ]
  },
  "art-wallet-8": {
    "title": "在直播期间发送动画礼物和支持贴纸",
    "summary": "在直播期间，用动画黑币礼物直接向动画创作者表达感谢。",
    "steps": [
      {
        "title": "点击实时聊天中的礼物盒图标",
        "description": "在观看直播或首映时，点击实时聊天输入框旁边的礼物图标。",
        "keywords": [
          "动画礼物",
          "实时聊天"
        ]
      },
      {
        "title": "选择礼物并确认发送",
        "description": "选择黑币面额的礼物等级，点击发送。屏幕上会为所有观众播放特殊动画。",
        "keywords": [
          "发送礼物",
          "支持创作者"
        ]
      }
    ]
  },
  "art-wallet-9": {
    "title": "在视频和直播中发送高亮超级弹幕消息",
    "summary": "超级弹幕会将你的问题或应援消息以鲜艳的高亮背景固定在聊天顶部。",
    "steps": [
      {
        "title": "在支持菜单中选择高亮消息",
        "description": "点击实时聊天栏中的黑币图标，选择“超级弹幕 / 高亮消息”。",
        "keywords": [
          "超级弹幕",
          "高亮消息"
        ]
      },
      {
        "title": "写消息，选择颜色等级并发送",
        "description": "黑币等级越高，高亮消息在聊天顶部固定的时间越长。",
        "keywords": [
          "颜色等级",
          "置顶消息"
        ]
      }
    ]
  },
  "art-wallet-10": {
    "title": "订阅贵宾频道会员",
    "summary": "通过月度会员，解锁会员专属视频、名字旁的忠诚徽章和独家创作者贴纸包。",
    "steps": [
      {
        "title": "在频道页面点击加入按钮",
        "description": "访问你喜欢的创作者频道，点击订阅按钮旁边的“加入”。",
        "keywords": [
          "贵宾会员",
          "加入按钮"
        ]
      },
      {
        "title": "选择贵宾等级并用黑币确认",
        "description": "查看每个等级的权益，并用黑币余额确认月度付款。",
        "keywords": [
          "贵宾等级",
          "会员专属视频"
        ]
      }
    ]
  },
  "art-wallet-11": {
    "title": "黑管创作者变现资格要求",
    "summary": "了解启用黑币变现所需的订阅者门槛、观看时长目标和政策要求。",
    "steps": [
      {
        "title": "达到1,000名订阅者和观看时长门槛",
        "description": "在90天内达到至少1,000名订阅者，以及4,000小时常规观看时长或300万次黑短视频观看。",
        "keywords": [
          "变现要求",
          "4,000观看时长"
        ]
      },
      {
        "title": "在工作室收益标签中申请审核",
        "description": "启用两步验证，保持零有效政策违规，然后在工作室变现标签中点击“立即申请”。",
        "keywords": [
          "变现审核",
          "创作者工作室"
        ]
      }
    ]
  },
  "art-wallet-12": {
    "title": "解释可提现余额与审核中余额",
    "summary": "了解新收到的礼物或版税为什么会暂时显示为“审核中”，之后才转入可提现余额。",
    "steps": [
      {
        "title": "在我的黑币中查看余额明细",
        "description": "查看两张主要余额卡：可提现黑币和审核中黑币。",
        "keywords": [
          "审核中",
          "安全审查"
        ]
      },
      {
        "title": "等待72小时安全审查期",
        "description": "新创作者收益在结算到可提现余额之前，会经过1到3个工作日的反欺诈验证。",
        "keywords": [
          "版税验证",
          "准备提现"
        ]
      }
    ]
  },
  "art-wallet-13": {
    "title": "将黑币余额提现到本地银行账户",
    "summary": "在1个工作日内将黑币创作者收益直接提现到银行账户。",
    "prerequisites": "可提现余额达到最低付款门槛，且KYC身份验证已完成。",
    "steps": [
      {
        "title": "在我的黑币中点击提现",
        "description": "打开“我的黑币”，点击提现按钮。",
        "keywords": [
          "提现",
          "提现到现金"
        ]
      },
      {
        "title": "输入金币金额和收款银行账户",
        "description": "选择银行（BCA、Mandiri、BRI、BNI等），输入以本人名义注册的账户并确认。",
        "keywords": [
          "银行账户",
          "付款结算"
        ]
      }
    ]
  },
  "art-wallet-14": {
    "title": "将黑币余额提现到已验证电子钱包",
    "summary": "除银行转账外，创作者还可以将收益直接提现到戈佩、达纳或奥沃。",
    "steps": [
      {
        "title": "在提现表单中选择电子钱包",
        "description": "在“我的黑币”提现界面，将付款方式切换为电子钱包。",
        "keywords": [
          "电子钱包付款",
          "戈佩 达纳 奥沃"
        ]
      },
      {
        "title": "验证账户持有人手机号",
        "description": "确保你的电子钱包账号已完全验证/升级，以免付款限额被拒绝。",
        "keywords": [
          "已验证钱包",
          "手机号"
        ]
      }
    ]
  },
  "art-wallet-15": {
    "title": "首次付款前的创作者身份验证（KYC）",
    "summary": "身份验证可保护创作者收益免受未经授权的提现，并符合金融法规。",
    "steps": [
      {
        "title": "在钱包设置中打开KYC表单",
        "description": "前往“我的黑币 > 创作者身份验证”。",
        "keywords": [
          "创作者KYC",
          "资金安全"
        ]
      },
      {
        "title": "上传清晰的政府签发身份证件",
        "description": "在明亮光线下拍摄身份证或护照，并完成快速自拍验证。审核会在24小时内完成。",
        "keywords": [
          "身份证件验证",
          "自拍验证"
        ]
      }
    ]
  },
  "art-wallet-16": {
    "title": "查看月度交易记录和官方发票",
    "summary": "按月跟踪所有转入和转出的黑币活动，打开带有订单号的数字发票。",
    "steps": [
      {
        "title": "在月度黑币汇总中选择月份",
        "description": "在“我的黑币”页面，点击月份选择器或“查看全部月份”以检查完整账本。",
        "keywords": [
          "月度记录",
          "收入筛选"
        ]
      },
      {
        "title": "点击任意交易行查看发票",
        "description": "点击任意交易行，即可打开包含完整订单号和状态的官方交易发票弹窗。",
        "keywords": [
          "官方发票",
          "订单号"
        ]
      }
    ]
  },
  "art-wallet-17": {
    "title": "解决待处理的 黑币 购买或缺失余额问题",
    "summary": "如果银行或电子钱包已扣款，但 黑币 余额尚未更新，请按照以下同步检查操作。",
    "steps": [
      {
        "title": "等待 5 分钟并刷新钱包页面",
        "description": "重新打开“我的 黑币”，查看交易记录中是否出现订单号。",
        "keywords": [
          "缺失余额",
          "待处理订单"
        ]
      },
      {
        "title": "凭付款收据联系客服",
        "description": "如果 15 分钟后仍未到账，请通过帮助中心提交订单号和付款截图。",
        "keywords": [
          "付款收据",
          "账单客服"
        ]
      }
    ]
  },
  "art-wallet-18": {
    "title": "退款政策与未经授权的交易纠纷",
    "summary": "了解哪些金币购买符合退款条件，以及如何举报未经授权的账户扣款。",
    "steps": [
      {
        "title": "确认金币尚未使用",
        "description": "只要金币余额保持未动用，即可在购买后 48 小时内申请退款。",
        "keywords": [
          "黑币 退款",
          "48 小时"
        ]
      },
      {
        "title": "在帮助中心提交退款工单",
        "description": "请附上交易 ID 和原因，以便账单团队审核退款资格。",
        "keywords": [
          "交易 ID",
          "账单团队"
        ]
      }
    ]
  },
  "art-wallet-19": {
    "title": "了解最低提现额、结算费和提现税费",
    "summary": "发起提现前，请先查看最低提现金额以及透明的结算或银行费用明细。",
    "steps": [
      {
        "title": "确认提现前查看摘要",
        "description": "提现表单会在确认前清楚列出总额、结算费和净到账金额。",
        "keywords": [
          "最低提现额",
          "结算费"
        ]
      },
      {
        "title": "满足 50 黑币 最低门槛",
        "description": "可提现余额至少需达到 50 黑币（Rp 50,000 / $5.00），方可启用提现确认。",
        "keywords": [
          "50 黑币",
          "净到账金额"
        ]
      }
    ]
  },
  "art-wallet-20": {
    "title": "为“我的 黑币”启用专用交易安全 PIN",
    "summary": "在发送高价值礼物、购买金币或提现创作者收益前，要求输入 6 位 PIN。",
    "steps": [
      {
        "title": "打开钱包安全设置",
        "description": "点击“我的 黑币”中的齿轮图标，选择“设置钱包 PIN”。",
        "keywords": [
          "钱包 PIN",
          "交易安全"
        ]
      },
      {
        "title": "设置唯一的 6 位 PIN",
        "description": "选择不易猜测的 6 位组合，避免使用生日，以保护余额安全。",
        "keywords": [
          "6 位 PIN",
          "余额保护"
        ]
      }
    ]
  },
  "art-wallet-21": {
    "title": "了解广告收入分成与粉丝支持分成",
    "summary": "黑管 为创作者提供具有竞争力的收入分成，覆盖视频广告、贵宾 会员和 黑币 礼物。",
    "steps": [
      {
        "title": "在工作室中查看收入分成比例",
        "description": "打开创作者工作室 > 收益，查看各变现渠道的精确净收入分成比例。",
        "keywords": [
          "收入分成",
          "广告版税"
        ]
      },
      {
        "title": "监控每日收入预估",
        "description": "预估版税每 24 小时更新一次，并在每个日历月月底完成结算。",
        "keywords": [
          "月度对账",
          "净收益"
        ]
      }
    ]
  },
  "art-wallet-22": {
    "title": "从社区商店购买并发送独家动漫贴纸包",
    "summary": "使用 黑币 解锁限量版动漫贴纸套装，可在 黑管 的评论区和直播聊天中使用。",
    "steps": [
      {
        "title": "从贴纸选择器打开贴纸目录",
        "description": "点击评论区的贴纸图标，再按购物车 (+) 按钮浏览高级贴纸包。",
        "keywords": [
          "独家贴纸",
          "社区商店"
        ]
      },
      {
        "title": "用 黑币 兑换并下载贴纸包",
        "description": "选择喜欢的贴纸包，确认 黑币 购买，即可永久开始使用。",
        "keywords": [
          "贴纸套装",
          "兑换金币"
        ]
      }
    ]
  },
  "art-wallet-23": {
    "title": "管理已开通的 贵宾 会员并取消自动续费",
    "summary": "查看所有已开通的频道会员，随时关闭下个月的自动续费，且无需支付违约金。",
    "steps": [
      {
        "title": "在钱包中打开 贵宾 会员",
        "description": "前往“我的 黑币”>“已开通会员”，或打开个人主页的“会员”标签页。",
        "keywords": [
          "管理会员",
          "自动续费"
        ]
      },
      {
        "title": "选择取消续费",
        "description": "点击频道并选择“关闭自动续费”。贵宾 权益将持续有效至当前计费周期结束。",
        "keywords": [
          "取消 贵宾",
          "计费周期"
        ]
      }
    ]
  },
  "art-wallet-24": {
    "title": "在 IDR 和 USD 之间切换钱包显示货币",
    "summary": "黑币 法币估值会根据应用语言和货币偏好自动适配。",
    "steps": [
      {
        "title": "在“我的 黑币”中查看汇率信息",
        "description": "点击“我的 黑币”标题栏的信息 (i) 图标，查看每枚金币 Rp 1,000 和 $0.10 的固定换算值。",
        "keywords": [
          "IDR USD 换算",
          "固定汇率"
        ]
      },
      {
        "title": "在设置中更改语言或货币偏好",
        "description": "在“设置”>“显示与语言”中切换英文和印尼文，以更新主要显示货币。",
        "keywords": [
          "货币格式",
          "地区设置"
        ]
      }
    ]
  },
  "art-wallet-25": {
    "title": "领取季节活动奖励和 黑币  奖励 券",
    "summary": "兑换来自 黑漫展 社区活动或创作者赠送活动的官方优惠码，领取 奖励 黑币。",
    "steps": [
      {
        "title": "在“我的 黑币”中打开兑换码",
        "description": "向下滚动“我的 黑币”，点击“兑换券码”。",
        "keywords": [
          "券码",
          "活动 奖励"
        ]
      },
      {
        "title": "输入官方优惠码并领取",
        "description": "在季节活动窗口关闭前，准确输入大写优惠码。",
        "keywords": [
          "黑漫展",
          "领取 奖励"
        ]
      }
    ]
  },
  "art-wallet-26": {
    "title": "识别免费 黑币 生成器诈骗与钓鱼链接",
    "summary": "切勿在承诺免费赠送 黑币 的第三方网站上输入密码或 OTP 验证码，以保护账户安全。",
    "steps": [
      {
        "title": "警惕生成器网站和可疑私信",
        "description": "黑团队 从不会通过要求提供登录凭据或验证押金的外部网站发放 黑币。",
        "keywords": [
          "防钓鱼",
          "金币诈骗"
        ]
      },
      {
        "title": "向安全团队举报诈骗账号",
        "description": "立即举报推广金币生成器的垃圾评论；如果打开过任何可疑链接，请更改密码。",
        "keywords": [
          "钓鱼举报",
          "钱包安全"
        ]
      }
    ]
  },
  "art-koleksi-1": {
    "title": "如何创建新的动漫播放列表并添加视频",
    "summary": "将片头曲、喜欢的剧集或动画教程整理成整洁的主题播放列表。",
    "steps": [
      {
        "title": "点击播放器或视频卡片上的保存按钮",
        "description": "选择播放器下方或视频卡片三点菜单中的“保存 / 添加到播放列表”图标。",
        "keywords": [
          "创建播放列表",
          "保存视频"
        ]
      },
      {
        "title": "点击“+ 新建播放列表”并输入标题",
        "description": "输入播放列表名称，选择隐私级别（公开、不公开列出或私密），然后点击“创建”。",
        "keywords": [
          "新建播放列表",
          "播放列表隐私"
        ]
      }
    ]
  },
  "art-koleksi-2": {
    "title": "重新排序播放列表视频并设置自定义封面缩略图",
    "summary": "按顺序排列剧集，或将最佳视频画面设为播放列表封面缩略图。",
    "steps": [
      {
        "title": "在媒体库中打开播放列表详情",
        "description": "从侧边栏前往“播放列表”，打开要编辑的播放列表。",
        "keywords": [
          "视频顺序",
          "播放列表详情"
        ]
      },
      {
        "title": "拖动视频旁的手柄重新排序",
        "description": "按住任意条目旁的两横线手柄拖动即可重新排序，或从三点菜单中选择“设为播放列表缩略图”。",
        "keywords": [
          "拖放",
          "播放列表缩略图"
        ]
      }
    ]
  },
  "art-koleksi-3": {
    "title": "邀请好友共同管理协作播放列表",
    "summary": "协作播放列表允许多位用户向同一共享列表添加音乐视频或动漫推荐。",
    "steps": [
      {
        "title": "打开编辑播放列表设置并启用协作",
        "description": "点击播放列表上的铅笔图标，打开“协作者”。",
        "keywords": [
          "协作播放列表",
          "邀请好友"
        ]
      },
      {
        "title": "分享协作者邀请链接",
        "description": "打开“协作者可以添加视频”开关，复制邀请链接发送给好友。",
        "keywords": [
          "邀请链接",
          "协作者"
        ]
      }
    ]
  },
  "art-koleksi-4": {
    "title": "使用“稍后观看”保存视频到队列",
    "summary": "在首页快速将感兴趣的视频收藏到“稍后观看”，忙碌时也不会错过。",
    "steps": [
      {
        "title": "点击时钟图标或三点菜单",
        "description": "打开任意视频卡片的三点菜单，选择“保存到稍后观看”。",
        "keywords": [
          "稍后观看",
          "保存队列"
        ]
      },
      {
        "title": "清除已观看的视频",
        "description": "打开“稍后观看”，选择“移除已观看视频”，保持队列整洁。",
        "keywords": [
          "移除已观看",
          "观看队列"
        ]
      }
    ]
  },
  "art-koleksi-5": {
    "title": "从上次中断处自动继续播放",
    "summary": "黑管 会记住上次播放的时间戳，重新打开视频时会从中断处继续播放。",
    "steps": [
      {
        "title": "查看视频缩略图上的进度条",
        "description": "部分观看过的视频会在缩略图底部边缘显示青色进度条。",
        "keywords": [
          "继续播放",
          "上次位置"
        ]
      },
      {
        "title": "点击视频自动继续播放",
        "description": "从首页或历史记录重新打开视频，即可立即从保存的时间戳继续观看。",
        "keywords": [
          "进度条",
          "继续播放"
        ]
      }
    ]
  },
  "art-koleksi-6": {
    "title": "管理已点赞的视频列表并按类别筛选",
    "summary": "在一个井然有序的媒体库页面中，重温所有点赞过的动漫 音乐视频、原声音乐 或评测视频。",
    "steps": [
      {
        "title": "在媒体库中打开已点赞视频",
        "description": "点击侧边栏或导航抽屉中的“已点赞视频”。",
        "keywords": [
          "已点赞视频",
          "媒体库"
        ]
      },
      {
        "title": "按顺序全部播放或随机播放",
        "description": "点击“全部播放”或“随机播放”，连续播放收藏内容。",
        "keywords": [
          "全部播放",
          "随机播放"
        ]
      }
    ]
  },
  "art-koleksi-7": {
    "title": "为长途旅行将整个播放列表下载到离线设备",
    "summary": "在搭乘飞机或火车前，只需点按一次即可下载整个剧集播放列表，节省时间。",
    "steps": [
      {
        "title": "打开要下载的播放列表",
        "description": "打开包含可离线视频的任意播放列表详情页。",
        "keywords": [
          "下载播放列表",
          "旅行"
        ]
      },
      {
        "title": "点击播放列表标题栏中的下载按钮",
        "description": "点击播放列表顶部的向下箭头图标，选择偏好的分辨率。",
        "keywords": [
          "离线分辨率",
          "批量下载"
        ]
      }
    ]
  },
  "art-koleksi-8": {
    "title": "将离线下载限制为仅 Wi-Fi",
    "summary": "将下载限制为仅 Wi-Fi 网络，防止大型剧集下载耗尽蜂窝数据。",
    "steps": [
      {
        "title": "打开应用下载设置",
        "description": "前往“个人主页”>“下载”，点击右上角的齿轮图标。",
        "keywords": [
          "仅 Wi-Fi",
          "下载设置"
        ]
      },
      {
        "title": "启用仅通过 Wi-Fi 下载",
        "description": "打开“仅通过 Wi-Fi 下载”后，使用蜂窝数据时队列会自动暂停。",
        "keywords": [
          "自动暂停",
          "节省流量"
        ]
      }
    ]
  },
  "art-koleksi-9": {
    "title": "使用根据兴趣定制的智能下载",
    "summary": "智能下载会在连接 Wi-Fi 充电时自动保存即将更新的剧集或精选推荐。",
    "steps": [
      {
        "title": "在下载中启用智能下载",
        "description": "打开“下载”>“设置”，打开“智能下载”。",
        "keywords": [
          "智能下载",
          "自动"
        ]
      },
      {
        "title": "设置最大存储上限",
        "description": "设置存储上限（例如 2 GB 或 5 GB），避免设备存储空间意外被占满。",
        "keywords": [
          "存储上限",
          "设备存储"
        ]
      }
    ]
  },
  "art-koleksi-10": {
    "title": "30 天后续订离线视频许可证",
    "summary": "离线保存的视频每 30 天需要进行一次简短的联网检查，以验证许可证有效性。",
    "steps": [
      {
        "title": "连接有效的互联网",
        "description": "将手机连接 Wi-Fi 或移动数据几秒钟，然后启动 黑管。",
        "keywords": [
          "离线许可证",
          "30 天"
        ]
      },
      {
        "title": "打开下载以自动续订",
        "description": "下载列表会自动刷新离线播放证书，再延长 30 天。",
        "keywords": [
          "续订证书",
          "下载"
        ]
      }
    ]
  },
  "art-koleksi-11": {
    "title": "删除特定已下载视频或释放离线存储空间",
    "summary": "删除已看完的已下载视频，释放 安卓 存储空间。",
    "steps": [
      {
        "title": "打开下载页面",
        "description": "前往“个人主页”>“下载”，查看每个已保存视频的文件大小。",
        "keywords": [
          "删除下载",
          "释放存储"
        ]
      },
      {
        "title": "点击三点菜单并选择从下载中移除",
        "description": "也可以在下载设置中点击“删除全部下载”，一次清除所有已保存文件。",
        "keywords": [
          "文件大小",
          "全部删除"
        ]
      }
    ]
  },
  "art-koleksi-12": {
    "title": "为离线下载选择标清或高清画质",
    "summary": "在离线保存视频前，权衡下载文件大小与可用设备存储空间。",
    "steps": [
      {
        "title": "打开下载画质设置",
        "description": "前往“下载”>“设置”>“下载画质”。",
        "keywords": [
          "下载画质",
          "480p 对比 720p"
        ]
      },
      {
        "title": "选择每次询问或设置默认画质",
        "description": "想要小文件请选择 480p（每集约 120 MB），想要清晰高清播放请选择 720p/1080p。",
        "keywords": [
          "小体积",
          "每次询问"
        ]
      }
    ]
  },
  "art-koleksi-13": {
    "title": "管理订阅频道和上新提醒铃铛",
    "summary": "管理关注的动漫频道，并选择哪些频道在发布新内容时发送即时铃铛提醒。",
    "steps": [
      {
        "title": "打开订阅并点击全部",
        "description": "打开“订阅”，点击频道行右上角的“全部”或“管理”。",
        "keywords": [
          "订阅",
          "铃铛提醒"
        ]
      },
      {
        "title": "在铃铛图标上选择全部、个性化或不提醒",
        "description": "点击每个频道旁的铃铛图标，自定义即时上新提醒。",
        "keywords": [
          "全部提醒",
          "管理频道"
        ]
      }
    ]
  },
  "art-koleksi-14": {
    "title": "按长视频、短视频或直播筛选订阅动态",
    "summary": "使用订阅页的筛选标签，专注于完整剧集，不混入短视频。",
    "steps": [
      {
        "title": "打开订阅页面",
        "description": "点击主导航中的“订阅”。",
        "keywords": [
          "订阅筛选",
          "长视频"
        ]
      },
      {
        "title": "点击视频动态上方的筛选标签",
        "description": "选择“今天”“继续观看”“未观看”“直播”或“帖子”。",
        "keywords": [
          "未观看",
          "筛选标签"
        ]
      }
    ]
  },
  "art-koleksi-15": {
    "title": "不清空全部记录，仅从观看记录中删除单个视频",
    "summary": "删除误点的视频，避免其影响首页的动漫推荐。",
    "steps": [
      {
        "title": "打开观看记录",
        "description": "打开个人主页或侧边栏，选择“历史记录”。",
        "keywords": [
          "删除记录",
          "单个条目"
        ]
      },
      {
        "title": "点击三点菜单并选择从观看记录中移除",
        "description": "该视频会立即从历史记录中删除，并排除在未来的推荐之外。",
        "keywords": [
          "干净的推荐",
          "三点菜单"
        ]
      }
    ]
  },
  "art-koleksi-16": {
    "title": "启用观看休息提醒",
    "summary": "在深夜动漫马拉松期间，按选定间隔自动弹出休息提示，保护眼睛。",
    "steps": [
      {
        "title": "在个人主页中打开观看时长设置",
        "description": "前往“设置”>“显示与应用”>“提醒我休息一下”。",
        "keywords": [
          "观看休息",
          "眼睛健康"
        ]
      },
      {
        "title": "设置休息提醒频率",
        "description": "选择每 30、60 或 90 分钟。播放会轻柔暂停并显示休息提醒。",
        "keywords": [
          "休息间隔",
          "健康的马拉松"
        ]
      }
    ]
  },
  "art-koleksi-17": {
    "title": "安排就寝提醒",
    "summary": "设置就寝开始和结束时间，让 黑管 提醒你结束深夜观看。",
    "steps": [
      {
        "title": "打开就寝提醒设置",
        "description": "前往“设置”>“显示与应用”>“提醒我该睡觉了”。",
        "keywords": [
          "就寝提醒",
          "睡眠时间表"
        ]
      },
      {
        "title": "设置开始时间并等到视频结束",
        "description": "输入睡眠时间，并启用“等到视频结束后显示提醒”。",
        "keywords": [
          "等到结束",
          "就寝时间"
        ]
      }
    ]
  },
  "art-koleksi-18": {
    "title": "一次将单个视频添加到多个播放列表",
    "summary": "通过单个对话框，将一个视频同时分配到“喜欢的音乐”和“动画参考”播放列表。",
    "steps": [
      {
        "title": "打开保存到播放列表对话框",
        "description": "点击播放器下方的“保存”或视频卡片菜单中的“保存”。",
        "keywords": [
          "多播放列表",
          "复选框"
        ]
      },
      {
        "title": "勾选所有目标播放列表",
        "description": "勾选每个目标播放列表旁的复选框，然后关闭弹窗。",
        "keywords": [
          "选择播放列表",
          "快速保存"
        ]
      }
    ]
  },
  "art-koleksi-19": {
    "title": "在长观看记录中搜索特定视频",
    "summary": "无需手动滚动数百条记录，即可找到几周前观看过的视频。",
    "steps": [
      {
        "title": "打开历史记录并点击搜索历史记录栏",
        "description": "前往“历史记录”，点击顶部的“搜索观看记录”。",
        "keywords": [
          "搜索历史记录",
          "日期筛选"
        ]
      },
      {
        "title": "输入动漫标题或创作者关键词",
        "description": "列表会动态筛选，显示匹配的过往视频。",
        "keywords": [
          "历史关键词",
          "查找视频"
        ]
      }
    ]
  },
  "art-koleksi-20": {
    "title": "将公开播放列表分享到社区和社交媒体",
    "summary": "通过一个整洁的播放列表链接，与好友分享精选的最佳动漫片头曲列表。",
    "steps": [
      {
        "title": "将播放列表隐私设为公开或不公开列出",
        "description": "打开播放列表，确认其未设为私密，以便他人可以查看。",
        "keywords": [
          "分享播放列表",
          "公开"
        ]
      },
      {
        "title": "点击播放列表标题栏中的分享按钮",
        "description": "点击分享图标，复制链接或直接发送到消息应用。",
        "keywords": [
          "复制链接",
          "动漫精选"
        ]
      }
    ]
  },
  "art-koleksi-21": {
    "title": "将其他创作者的播放列表保存到我的媒体库",
    "summary": "关注其他频道的精选播放列表，新剧集会自动出现在你的媒体库中。",
    "steps": [
      {
        "title": "在创作者频道中打开播放列表",
        "description": "在任意频道页面选择“播放列表”标签页，打开想要的播放列表。",
        "keywords": [
          "保存外部播放列表",
          "媒体库"
        ]
      },
      {
        "title": "点击添加 (+) 保存到媒体库",
        "description": "点击“保存播放列表”，使其在媒体库菜单中保持可访问。",
        "keywords": [
          "媒体库",
          "自动更新"
        ]
      }
    ]
  },
  "art-koleksi-22": {
    "title": "修复卡在 0% 或已暂停的离线下载",
    "summary": "如果连接正常但下载队列停滞，请刷新队列并检查设备存储和 Wi-Fi 设置。",
    "steps": [
      {
        "title": "检查仅 Wi-Fi 设置和可用存储空间",
        "description": "请确保“仅 Wi-Fi”没有阻止蜂窝网络下载，并确认至少有 500 MB 可用空间。",
        "keywords": [
          "停滞的队列",
          "下载 0%"
        ]
      },
      {
        "title": "暂停并恢复下载队列",
        "description": "点击“下载”中停滞的条目，选择“暂停”再选择“恢复”，或删除后重新下载。",
        "keywords": [
          "暂停并恢复",
          "重新下载"
        ]
      }
    ]
  },
  "art-koleksi-23": {
    "title": "使用观看时长卡片跟踪观看活动",
    "summary": "直接在个人主页菜单中查看每日和每周观看总时长指标。",
    "steps": [
      {
        "title": "在个人主页标签页中打开观看时长",
        "description": "打开个人主页标签页，选择“观看时长”。",
        "keywords": [
          "观看时长",
          "每日统计"
        ]
      },
      {
        "title": "查看近 7 天图表",
        "description": "查看每日平均观看分钟数，并在同一页面调整休息提醒。",
        "keywords": [
          "每周图表",
          "时间管理"
        ]
      }
    ]
  },
  "art-koleksi-24": {
    "title": "在完全离线时快速访问本地下载",
    "summary": "即使设备完全没有网络连接，也可以使用快捷方式快速到达下载页面。",
    "steps": [
      {
        "title": "在离线状态下打开 黑管",
        "description": "断开连接时，应用会显示离线横幅和直接通往下载的快捷按钮。",
        "keywords": [
          "飞行模式",
          "离线快捷方式"
        ]
      },
      {
        "title": "点击打开下载",
        "description": "选择任意已保存视频，立即以高清画质和本地字幕播放。",
        "keywords": [
          "离线播放",
          "本地字幕"
        ]
      }
    ]
  },
  "art-keamanan-1": {
    "title": "如何使用 OTP 启用两步验证 (2FA)",
    "summary": "两步验证会在每次从新设备登录时要求输入 OTP 验证码，从而保护 黑管 账户免受未经授权的访问。",
    "prerequisites": "身份验证器应用（谷歌验证器 / 微软验证器）或已激活的手机号码。",
    "notes": "请将紧急备用码妥善保存在安全的地方，以防失去设备访问权限。",
    "steps": [
      {
        "title": "打开隐私与安全菜单",
        "description": "前往“设置”>“账户安全”>“两步验证”。",
        "keywords": [
          "设置",
          "账户安全",
          "两步验证"
        ]
      },
      {
        "title": "绑定身份验证器应用",
        "description": "扫描秘密二维码，或将设置密钥输入身份验证器应用。",
        "keywords": [
          "秘密二维码",
          "谷歌验证器"
        ]
      },
      {
        "title": "验证首个 6 位验证码",
        "description": "输入身份验证器应用中显示的 6 位验证码，确认已启用账户保护。",
        "keywords": [
          "6 位 OTP",
          "确认启用"
        ]
      }
    ]
  },
  "art-keamanan-2": {
    "title": "管理观看记录、搜索记录和播放列表隐私",
    "summary": "黑管 让你完全掌控浏览记录数据，确保个人动漫观看活动保持私密。",
    "notes": "清除观看记录会重置首页的个性化视频推荐。",
    "steps": [
      {
        "title": "打开历史记录设置",
        "description": "从个人主页打开观看记录，然后点击右上角的选项按钮。",
        "keywords": [
          "观看记录",
          "选项"
        ]
      },
      {
        "title": "暂停或清除历史记录",
        "description": "选择“暂停观看记录”可不记录观看条目，选择“清除全部历史记录”可清除观看日志。",
        "keywords": [
          "暂停历史记录",
          "清除全部历史记录"
        ]
      }
    ]
  },
  "art-keamanan-3": {
    "title": "管理 安卓 设备权限（相机、麦克风和存储空间）",
    "summary": "黑管 遵循最小权限原则，仅请求特定用户功能严格所需的权限。",
    "notes": "你可以随时撤销可选权限，且不会影响 黑管 核心动漫视频播放。",
    "steps": [
      {
        "title": "打开应用权限设置",
        "description": "前往 黑管 内的“设置”>“应用权限”，或打开 安卓 系统设置 > 应用 > 黑管 > 权限。",
        "keywords": [
          "应用权限",
          "系统设置"
        ]
      },
      {
        "title": "管理相机和麦克风访问权限",
        "description": "仅在创作者工作室中录制上传内容、拍摄个人主页照片或使用语音搜索时，才需要相机和麦克风权限。",
        "keywords": [
          "相机权限",
          "麦克风权限",
          "创作者工作室"
        ]
      },
      {
        "title": "管理媒体和存储空间访问权限",
        "description": "存储空间访问仅用于保存离线下载和导出用户请求的截图。",
        "keywords": [
          "存储空间权限",
          "离线下载"
        ]
      }
    ]
  },
  "art-keamanan-4": {
    "title": "监控并结束其他设备上的活跃登录会话",
    "summary": "检查当前登录账户的每一部手机、平板电脑或浏览器，并立即撤销陌生设备。",
    "steps": [
      {
        "title": "在设置中打开活跃会话列表",
        "description": "前往“设置”>“账户与安全”，滚动到“设备与活跃会话”面板。",
        "keywords": [
          "活跃会话",
          "陌生设备"
        ]
      },
      {
        "title": "点击退出任意无法识别的设备",
        "description": "点击可疑设备旁的退出/移除图标，然后立即更新账户密码。",
        "keywords": [
          "结束会话",
          "更改密码"
        ]
      }
    ]
  },
  "art-keamanan-5": {
    "title": "丢失手机时使用 2FA 备用码",
    "summary": "即使身份验证器设备丢失或损坏，也可以通过输入一次性 8 位备用恢复码登录账户。",
    "steps": [
      {
        "title": "在 OTP 页面上选择尝试其他方式",
        "description": "当系统提示输入 6 位两步验证代码时，点击“使用紧急备用码”链接。",
        "keywords": [
          "备用码",
          "丢失的 OTP"
        ]
      },
      {
        "title": "输入已保存的备用码之一",
        "description": "输入未使用过的备用码，然后立即在安全设置中生成一套新的备用码。",
        "keywords": [
          "紧急代码",
          "生成新代码"
        ]
      }
    ]
  },
  "art-keamanan-6": {
    "title": "观看时开启无痕模式",
    "summary": "在观看记录、搜索记录或推荐画像中不留下痕迹，浏览和观看视频。",
    "steps": [
      {
        "title": "打开账户菜单或个人主页标签页",
        "description": "点击个人主页头像，选择“开启无痕模式”。",
        "keywords": [
          "无痕模式",
          "私密浏览"
        ]
      },
      {
        "title": "完成后关闭无痕模式",
        "description": "开启时，无痕帽子图标会持续显示在顶部栏中。随时点击它即可结束私密会话。",
        "keywords": [
          "不留记录",
          "私密会话"
        ]
      }
    ]
  },
  "art-keamanan-7": {
    "title": "设置订阅、已点赞视频和已保存播放列表的隐私",
    "summary": "隐藏订阅频道和喜欢的播放列表，仅自己可见。",
    "steps": [
      {
        "title": "在设置中打开隐私与数据",
        "description": "前往“设置”>“隐私与数据”，找到公开可见性开关。",
        "keywords": [
          "订阅隐私",
          "私密播放列表"
        ]
      },
      {
        "title": "启用保持列表私密开关",
        "description": "打开“保持所有订阅私密”“保持已点赞视频私密”和“保持已保存播放列表私密”。",
        "keywords": [
          "隐私开关",
          "隐藏列表"
        ]
      }
    ]
  },
  "art-keamanan-8": {
    "title": "为家庭观看启用受限模式",
    "summary": "与孩子或家人共用设备时，过滤掉成熟主题、强烈暴力和敏感评论。",
    "steps": [
      {
        "title": "前往“设置”>“隐私与数据”",
        "description": "打开设置，查找受限模式选项。",
        "keywords": [
          "受限模式",
          "家庭安全"
        ]
      },
      {
        "title": "开启受限模式并用 PIN 锁定",
        "description": "打开受限模式开关。还可以将此设置锁定在设备上，使其无法被随意关闭。",
        "keywords": [
          "内容过滤",
          "PIN 锁定"
        ]
      }
    ]
  },
  "art-keamanan-9": {
    "title": "仅为语音搜索管理麦克风权限",
    "summary": "黑管 仅在你按下语音搜索麦克风按钮时启用麦克风，从不在后台录音。",
    "steps": [
      {
        "title": "在提示时授予麦克风权限",
        "description": "首次点击搜索栏中的麦克风图标时，在 安卓 权限提示中选择“使用应用期间”。",
        "keywords": [
          "麦克风权限",
          "语音搜索"
        ]
      },
      {
        "title": "随时查看或撤销权限",
        "description": "如果之前已拒绝，请在提示中点击“打开应用设置”，或通过“设置”>“隐私”前往。",
        "keywords": [
          "撤销权限",
          "安卓 权限"
        ]
      }
    ]
  },
  "art-keamanan-10": {
    "title": "无需广泛存储空间权限即可使用 安卓 照片选择器",
    "summary": "在选择个人主页头像或截图附件时，黑管 使用 安卓 内置照片选择器，应用仅能访问你选择的图片。",
    "steps": [
      {
        "title": "在个人主页或帮助中心点击图片上传",
        "description": "编辑时点击个人主页头像，或点击工单中的截图上传框。",
        "keywords": [
          "照片选择器",
          "媒体隐私"
        ]
      },
      {
        "title": "从 安卓 系统选择器中选择图片",
        "description": "无需授予整个相册的访问权限，仅所选照片会与应用共享。",
        "keywords": [
          "最小权限",
          "相册安全"
        ]
      }
    ]
  },
  "art-keamanan-11": {
    "title": "处理来自未知位置或设备的登录提醒",
    "summary": "如果你收到关于无法识别设备登录的安全提醒，请立即采取以下紧急措施。",
    "steps": [
      {
        "title": "在安全提醒邮件中点击“不是我”",
        "description": "打开 黑团队 安全提醒邮件，点击“保护我的账户”。",
        "keywords": [
          "可疑登录",
          "保护账户"
        ]
      },
      {
        "title": "撤销所有会话、更改密码并验证 2FA",
        "description": "设置新密码，在设置中结束所有活跃设备会话，并检查身份验证器设置。",
        "keywords": [
          "撤销会话",
          "验证 2FA"
        ]
      }
    ]
  },
  "art-keamanan-12": {
    "title": "举报频道冒充或创作者身份盗用",
    "summary": "举报假冒账号使用你的频道名称、头像和上传内容来误导观众。",
    "steps": [
      {
        "title": "打开冒充者频道并点击三点菜单",
        "description": "前往冒充者的频道主页，选择“举报用户”。",
        "keywords": [
          "冒充",
          "假账号"
        ]
      },
      {
        "title": "选择冒充并附上原始频道链接",
        "description": "附上官方频道链接，以便管理员核实所有权并对假账号采取措施。",
        "keywords": [
          "核实所有权",
          "冒充举报"
        ]
      }
    ]
  },
  "art-keamanan-13": {
    "title": "针对隐私侵犯或人肉搜索请求删除视频",
    "summary": "如果他人视频在未经同意的情况下暴露你的敏感个人信息（家庭住址、电话号码或面部），请提交隐私删除请求。",
    "steps": [
      {
        "title": "记录视频链接和违规时间戳",
        "description": "复制视频链接和个人信息出现的精确时间戳范围。",
        "keywords": [
          "反人肉搜索",
          "隐私侵犯"
        ]
      },
      {
        "title": "通过帮助中心提交隐私投诉",
        "description": "在“联系我们”表单中选择“安全与隐私”，并注明哪些片段必须打码或删除。",
        "keywords": [
          "删除个人信息",
          "隐私投诉"
        ]
      }
    ]
  },
  "art-keamanan-14": {
    "title": "验证来自 黑团队 安全团队的真实官方邮件",
    "summary": "点击任何链接前，请确认密码重置消息或账户通知确实来自 黑管 官方域名。",
    "steps": [
      {
        "title": "检查完整发件人地址和 SPF/DKIM 验证",
        "description": "黑管 官方邮件始终从已验证域名发送，且从不会要求提供密码。",
        "keywords": [
          "邮件真实性",
          "官方域名"
        ]
      },
      {
        "title": "不确定时检查应用内安全中心",
        "description": "避免点击可疑链接；直接在应用内打开设置，验证账户状态。",
        "keywords": [
          "防钓鱼",
          "账户状态"
        ]
      }
    ]
  },
  "art-keamanan-15": {
    "title": "管理可选的地区位置偏好",
    "summary": "位置权限严格可选，仅在你启用地区趋势发现和本地化支付方式时使用。",
    "steps": [
      {
        "title": "在权限设置中查看位置请求",
        "description": "前往“设置”>“隐私与数据”>“应用权限”，检查位置状态。",
        "keywords": [
          "位置权限",
          "地区趋势"
        ]
      },
      {
        "title": "无需 GPS 手动选择内容地区",
        "description": "无需授予设备 GPS 访问权限，也可随时在设置中手动选择内容地区。",
        "keywords": [
          "手动地区",
          "无需 GPS"
        ]
      }
    ]
  },
  "art-keamanan-16": {
    "title": "管理本地设备存储（本地存储 与 索引数据库）",
    "summary": "了解设备上本地存储了哪些数据，以及如何随时清除数据以实现完全隐私保护。",
    "steps": [
      {
        "title": "了解本地存储了哪些数据",
        "description": "本地存储保存主题偏好、播放续看时间戳和个人主页缓存，让应用在离线时也能快速打开。",
        "keywords": [
          "索引数据库",
          "本地数据"
        ]
      },
      {
        "title": "在设置中清除本地浏览数据",
        "description": "打开“设置”>“存储与数据”，选择“清除本地数据”，重置 网页视图/浏览器会话存储。",
        "keywords": [
          "清除数据",
          "网页视图"
        ]
      }
    ]
  },
  "art-keamanan-17": {
    "title": "用家长控制保护孩子",
    "summary": "结合受限模式、暂停历史记录和 PIN 锁定，保持适合儿童的动漫观看安全。",
    "steps": [
      {
        "title": "启用受限模式和设备锁定",
        "description": "前往“设置”>“隐私与数据”，启用受限模式，并通过设备验证锁定。",
        "keywords": [
          "家长控制",
          "适合儿童"
        ]
      },
      {
        "title": "关闭自动播放并设置每日屏幕时长限制",
        "description": "关闭自动播放，并设置每 30 分钟提醒一次，以管理每日屏幕时长。",
        "keywords": [
          "屏幕时长",
          "每日限制"
        ]
      }
    ]
  },
  "art-keamanan-18": {
    "title": "关闭基于观看记录的个性化广告",
    "summary": "配置隐私设置，确保促销推荐绝不依赖你的个人搜索或观看记录。",
    "steps": [
      {
        "title": "打开“设置”>“隐私与数据”",
        "description": "在隐私与数据页面滚动到“个性化与分析”部分。",
        "keywords": [
          "广告个性化",
          "数据隐私"
        ]
      },
      {
        "title": "关闭促销个性化",
        "description": "将开关关闭，即可仅收到通用促销，且零兴趣跟踪。",
        "keywords": [
          "关闭跟踪",
          "隐私"
        ]
      }
    ]
  },
  "art-keamanan-19": {
    "title": "评估创作者视频描述中外部链接的安全性",
    "summary": "当你点击描述或评论中潜在风险外部链接时，黑管 会显示插页式警告页面。",
    "steps": [
      {
        "title": "在链接确认页面检查目标域名",
        "description": "点击外部链接时，请检查 黑管 重定向提示中显示的完整目标域名。",
        "keywords": [
          "外部链接",
          "警告对话框"
        ]
      },
      {
        "title": "如果域名陌生或模仿官方网站，请取消",
        "description": "如果目标域名使用了相似拼写或可疑域名后缀，请点击“返回 黑管”。",
        "keywords": [
          "防止恶意软件",
          "伪造链接"
        ]
      }
    ]
  },
  "art-keamanan-20": {
    "title": "查看近 30 天的账户安全活动日志",
    "summary": "审计过去一个月的密码更改、邮件链接更新和敏感登录事件。",
    "steps": [
      {
        "title": "前往“设置”>“账户与安全”",
        "description": "在“账户与安全”标签页下打开“近期安全活动”。",
        "keywords": [
          "安全日志",
          "账户审计"
        ]
      },
      {
        "title": "检查时间戳、设备类型和操作",
        "description": "核实每条记录的安全事件是否与自己的操作相符。",
        "keywords": [
          "安全事件",
          "登录历史"
        ]
      }
    ]
  },
  "art-keamanan-21": {
    "title": "提交官方版权删除通知（DMCA 下架）",
    "summary": "如果原创视频作品在未经授权的情况下被完整转载，权利人可提交正式下架通知。",
    "steps": [
      {
        "title": "准备原始所有权证明",
        "description": "记录原始视频链接、侵权转载链接和相关版权证明文件。",
        "keywords": [
          "DMCA 下架",
          "版权"
        ]
      },
      {
        "title": "提交版权侵权表单",
        "description": "使用视频上的“举报”>“侵犯我的权利”>“版权问题”，以便法务团队审核。",
        "keywords": [
          "法务团队",
          "转载"
        ]
      }
    ]
  },
  "art-keamanan-22": {
    "title": "保护创作者账户免遭劫持",
    "summary": "请遵循这份高级安全清单，适用于拥有大量订阅者和活跃 黑币 余额的频道。",
    "steps": [
      {
        "title": "要求使用基于应用的 2FA，而不是短信",
        "description": "身份验证器应用比短信 OTP 更能抵御 SIM 卡交换攻击。",
        "keywords": [
          "防劫持",
          "身份验证器应用"
        ]
      },
      {
        "title": "为工作室管理使用单独的专用邮箱",
        "description": "切勿将主要登录邮箱作为频道页面上的公开商务咨询邮箱列出。",
        "keywords": [
          "商务邮箱",
          "创作者安全"
        ]
      }
    ]
  },
  "art-keamanan-23": {
    "title": "自动和手动清除搜索记录",
    "summary": "删除你之前在 黑管 搜索栏中输入过的关键词建议。",
    "steps": [
      {
        "title": "点击搜索栏查看最近查询",
        "description": "点击屏幕顶部的搜索框，长按任意最近关键词即可单独删除。",
        "keywords": [
          "搜索记录",
          "删除关键词"
        ]
      },
      {
        "title": "在设置中清除全部搜索记录",
        "description": "前往“设置”>“隐私与数据”，点击“清除搜索记录”，立即清除整个日志。",
        "keywords": [
          "清除搜索",
          "搜索日志"
        ]
      }
    ]
  },
  "art-keamanan-24": {
    "title": "了解 黑管 中的数据加密与连接安全",
    "summary": "所有身份验证流量、黑币 交易和客服消息均使用现代 TLS 协议加密。",
    "steps": [
      {
        "title": "加密的登录与支付会话",
        "description": "密码凭据从不以明文存储，所有令牌交换均通过加密通道进行。",
        "keywords": [
          "TLS 加密",
          "密码哈希"
        ]
      },
      {
        "title": "保持应用版本为最新",
        "description": "保持 黑管 为最新版本，以获取最新的安全证书续订和系统补丁。",
        "keywords": [
          "安全补丁",
          "最新版本"
        ]
      }
    ]
  },
  "art-keamanan-25": {
    "title": "管理 安卓 应用通知和系统提醒渠道",
    "summary": "在 安卓 13+ 上配置 POST_NOTIFICATIONS，仅接收对你重要的通知渠道。",
    "steps": [
      {
        "title": "打开 黑管 的 安卓 通知设置",
        "description": "打开设备设置 > 应用 > 黑管 > 通知。",
        "keywords": [
          "安卓 通知",
          "通知渠道"
        ]
      },
      {
        "title": "关闭不需要的渠道",
        "description": "独立切换“订阅上新”“评论回复”或“安全提醒”等渠道。",
        "keywords": [
          "通知类别",
          "安卓 13+"
        ]
      }
    ]
  },
  "art-keamanan-26": {
    "title": "报告技术安全漏洞（负责任披露）",
    "summary": "发现隐私缺口或安全漏洞的安全研究人员或用户，可负责任地向 黑团队 报告。",
    "steps": [
      {
        "title": "安全地记录复现步骤",
        "description": "记录技术发现时，请勿访问或修改其他用户数据，也不要运行激进的负载测试。",
        "keywords": [
          "漏洞赏金",
          "安全漏洞"
        ]
      },
      {
        "title": "在“安全与隐私”下提交报告",
        "description": "通过“帮助中心”>“联系我们”发送完整详情，以便安全团队及时调查。",
        "keywords": [
          "安全团队",
          "负责任披露"
        ]
      }
    ]
  },
  "art-cari-1": {
    "title": "用特定关键词查找动漫标题、原声音乐 和创作者的技巧",
    "summary": "使用 黑管 智能搜索栏，按歌曲标题、角色名、声优或创作者频道查找视频。",
    "steps": [
      {
        "title": "点击顶部标题栏中的放大镜",
        "description": "在 黑管 搜索栏中输入动漫标题或创作者名称，从即时建议中选择。",
        "keywords": [
          "搜索 黑管",
          "关键词"
        ]
      },
      {
        "title": "使用引号进行精确短语匹配",
        "description": "用双引号将短语括起来（例如“片头 60FPS”），即可查找精确的词序。",
        "keywords": [
          "精确短语",
          "搜索运算符"
        ]
      }
    ]
  },
  "art-cari-2": {
    "title": "使用英文和印尼文语音搜索",
    "summary": "通过内置 安卓 语音识别说出标题，免提查找喜欢的动漫视频。",
    "prerequisites": "已授予麦克风权限，且已启用 谷歌 语音识别。",
    "steps": [
      {
        "title": "点击搜索栏旁的麦克风图标",
        "description": "点击麦克风图标，启动 塔可 的聆听指示器。",
        "keywords": [
          "语音搜索",
          "麦克风图标"
        ]
      },
      {
        "title": "清晰说出关键词",
        "description": "大声说出动漫标题或创作者名称。实时转录会自动填充搜索结果。",
        "keywords": [
          "语音转录",
          "实时"
        ]
      }
    ]
  },
  "art-cari-3": {
    "title": "按类别、时长和 60FPS 画质筛选搜索结果",
    "summary": "将搜索结果缩小到完整视频、短视频 短视频，或已验证的 60FPS 和 4K 上传内容。",
    "steps": [
      {
        "title": "在搜索结果中打开筛选面板",
        "description": "运行搜索后，点击搜索栏下方的“筛选”。",
        "keywords": [
          "搜索筛选",
          "60FPS"
        ]
      },
      {
        "title": "应用组合条件",
        "description": "选择上传日期（本周/本月）、类型（视频/频道/播放列表）和 HD/60FPS 徽章。",
        "keywords": [
          "上传日期",
          "筛选条件"
        ]
      }
    ]
  },
  "art-cari-4": {
    "title": "通过 @账号搜索直接查找频道",
    "summary": "输入 @ 后加上创作者账号，官方频道卡片会立即出现在顶部。",
    "steps": [
      {
        "title": "以 @ 开始搜索",
        "description": "在搜索栏中输入例如 @kuroteam 或 @creator_name。",
        "keywords": [
          "@账号搜索",
          "官方频道"
        ]
      },
      {
        "title": "点击顶部的频道卡片",
        "description": "带有订阅者数量和订阅按钮的匹配频道卡片会最先出现。",
        "keywords": [
          "频道卡片",
          "顶部结果"
        ]
      }
    ]
  },
  "art-cari-5": {
    "title": "通过社区热门 #话题标签探索内容",
    "summary": "点击标题上方或描述中的蓝色话题标签，浏览匹配动漫主题的精选动态。",
    "steps": [
      {
        "title": "在观看或搜索页面点击话题标签",
        "description": "点击视频播放器下方的 #动画音乐视频、#作画 或 #黑短视频 等标签。",
        "keywords": [
          "#标签",
          "话题标签"
        ]
      },
      {
        "title": "探索精选话题标签页面",
        "description": "话题标签页面展示了使用该标签的最热门和最新上传内容。",
        "keywords": [
          "标签精选",
          "热门"
        ]
      }
    ]
  },
  "art-cari-6": {
    "title": "在应用菜单中遇见互动吉祥物 塔可",
    "summary": "可爱的 Q 版蓝色章鱼 塔可 是 黑管 的官方吉祥物，拥有 12 种动画表情和音效。",
    "steps": [
      {
        "title": "点击标题栏或导航抽屉中的 塔可",
        "description": "点击顶部栏或导航抽屉中吉祥物舞台上的 塔可。",
        "keywords": [
          "塔可 吉祥物",
          "12 种表情"
        ]
      },
      {
        "title": "循环切换表情和趣味音效",
        "description": "每次点击都会循环切换“开心”“眨眼”“喜爱”和“兴奋”等动画反应。",
        "keywords": [
          "塔可 动画",
          "吉祥物音效"
        ]
      }
    ]
  },
  "art-cari-7": {
    "title": "切换 塔可 吉祥物动画以节省电量",
    "summary": "如果你希望菜单界面保持静态、没有吉祥物动作，只需点按一次即可关闭 塔可 动画。",
    "steps": [
      {
        "title": "打开“设置”>“显示与应用”",
        "description": "打开设置，前往“显示与应用”。",
        "keywords": [
          "吉祥物动画",
          "节省电量"
        ]
      },
      {
        "title": "吉祥物动画开关",
        "description": "根据视觉偏好，随时开启或关闭吉祥物动画。",
        "keywords": [
          "动画开关",
          "显示偏好"
        ]
      }
    ]
  },
  "art-cari-8": {
    "title": "使用首页分类标签快速切换主题",
    "summary": "首页顶部的分类栏可让你立即将动态筛选为动漫 音乐视频、游戏、音乐翻唱或 视频博客。",
    "steps": [
      {
        "title": "滚动首页顶部的分类栏",
        "description": "在首页，横向滑动“全部、动漫 音乐视频、游戏、音乐翻唱、教程”等标签。",
        "keywords": [
          "分类标签",
          "首页动态"
        ]
      },
      {
        "title": "点按你想要的分类",
        "description": "视频动态会立即更新；点按“全部”可返回混合首页动态。",
        "keywords": [
          "首页筛选",
          "动漫 音乐视频"
        ]
      }
    ]
  },
  "art-cari-9": {
    "title": "用“不感兴趣”隐藏不想要的视频",
    "summary": "当你不喜欢某个推荐主题时，告诉首页推荐，让未来的推荐更精准。",
    "steps": [
      {
        "title": "点按首页视频卡片上的三个点",
        "description": "在想从首页移除的任意视频卡片上打开三个点菜单。",
        "keywords": [
          "不感兴趣",
          "首页动态"
        ]
      },
      {
        "title": "选择“不感兴趣”和可选原因",
        "description": "视频会立即消失，你可以提供“已看过”或“不感兴趣”等反馈。",
        "keywords": [
          "推荐原因",
          "调整动态"
        ]
      }
    ]
  },
  "art-cari-10": {
    "title": "停止来自特定频道的推荐",
    "summary": "如果未关注的频道一直出现在推荐中，可以轻松关闭它的推荐。",
    "steps": [
      {
        "title": "打开该频道任意视频的三个点菜单",
        "description": "点按首页或“接下来播放”中卡片上的三个点图标。",
        "keywords": [
          "不推荐",
          "屏蔽频道"
        ]
      },
      {
        "title": "选择“不推荐此频道”",
        "description": "除非你主动搜索，否则该频道的视频将不再出现在首页推荐中。",
        "keywords": [
          "干净的动态",
          "偏好设置"
        ]
      }
    ]
  },
  "art-cari-11": {
    "title": "黑管 首页推荐的工作原理及重置方法",
    "summary": "了解哪些信号塑造了你的首页动态，以及如何从头重置推荐画像。",
    "steps": [
      {
        "title": "了解关键推荐信号",
        "description": "建议反映观看记录、订阅频道、观看完成率和点赞视频。",
        "keywords": [
          "首页算法",
          "兴趣信号"
        ]
      },
      {
        "title": "通过清除记录重置推荐",
        "description": "打开“设置 > 隐私与数据”，清除观看和搜索记录以重新开始。",
        "keywords": [
          "重置算法",
          "刷新动态"
        ]
      }
    ]
  },
  "art-cari-12": {
    "title": "启用并自定义 有机发光二极管 深色主题 (#00040C)",
    "summary": "黑管 提供深邃的 有机发光二极管 深色主题和青色点缀 (#2596be)，带来舒适的夜间观看体验并节省 主动矩阵有机发光二极管 电量。",
    "steps": [
      {
        "title": "在显示设置中打开主题",
        "description": "转到“设置 > 显示与应用 > 应用主题”。",
        "keywords": [
          "有机发光二极管 深色主题",
          "主动矩阵有机发光二极管"
        ]
      },
      {
        "title": "选择深色、浅色或跟随系统",
        "description": "在兼容屏幕上选择深色模式，获得超深的 #00040C 有机发光二极管 对比度。",
        "keywords": [
          "深色模式",
          "舒适对比度"
        ]
      }
    ]
  },
  "art-cari-13": {
    "title": "将 黑管 与 安卓 托克巴克 读屏软件一起使用",
    "summary": "所有导航项、操作图标和视频卡片都为 安卓 读屏用户提供描述性标签。",
    "steps": [
      {
        "title": "在 安卓 无障碍设置中启用 托克巴克",
        "description": "在设备系统无障碍设置中开启 安卓 读屏软件。",
        "keywords": [
          "托克巴克",
          "无障碍"
        ]
      },
      {
        "title": "左右滑动以浏览交互控件",
        "description": "托克巴克 会播报视频标题、时长、频道名称和播放器控件功能。",
        "keywords": [
          "读屏软件",
          "语音导航"
        ]
      }
    ]
  },
  "art-cari-14": {
    "title": "调整系统和应用内字体缩放以便更轻松阅读",
    "summary": "黑管 尊重系统字体缩放，并提供专门的字幕字号设置，阅读轻松无负担。",
    "steps": [
      {
        "title": "在设备显示设置中调整字体大小",
        "description": "打开“安卓 设置 > 显示 > 字体大小与样式”来缩放界面文字。",
        "keywords": [
          "字体缩放",
          "可读性"
        ]
      },
      {
        "title": "独立调整播放器字幕大小",
        "description": "在播放器中，点按“齿轮 > 字幕 > 字号”来单独调整字幕大小。",
        "keywords": [
          "字幕大小",
          "大字体"
        ]
      }
    ]
  },
  "art-cari-15": {
    "title": "用音乐模式播放翻唱歌曲和动漫原声",
    "summary": "音乐与翻唱视频带有音符徽章，支持连续播放列表和后台收听。",
    "steps": [
      {
        "title": "在首页选择“音乐 / 翻唱与混音”",
        "description": "点按首页顶部的“翻唱与混音”标签，或搜索你喜欢的动漫歌曲。",
        "keywords": [
          "音乐模式",
          "翻唱与混音"
        ]
      },
      {
        "title": "启用后台播放或循环",
        "description": "按顺序将音乐视频加入队列，或开启后台音频，在使用其他应用时收听。",
        "keywords": [
          "动漫歌曲",
          "音乐播放列表"
        ]
      }
    ]
  },
  "art-cari-16": {
    "title": "通过精选和热门发现新动漫作品",
    "summary": "紧跟新鲜的作画片段、每周热门 动画音乐视频 和社区热门讨论。",
    "steps": [
      {
        "title": "查看首页顶部的精选视频",
        "description": "打开首页，浏览按视觉质量和上升互动精选的精选视频。",
        "keywords": [
          "精选视频",
          "热门动漫"
        ]
      },
      {
        "title": "探索分类趋势",
        "description": "使用分类标签查看音乐、游戏和动漫 音乐视频 中的热门推荐。",
        "keywords": [
          "热门榜单",
          "探索"
        ]
      }
    ]
  },
  "art-cari-17": {
    "title": "在平板和折叠屏上使用自适应导航布局",
    "summary": "在宽屏、平板和折叠屏上，黑管 会自动将底部导航适配为侧边导航栏。",
    "steps": [
      {
        "title": "旋转平板或展开折叠设备",
        "description": "一旦屏幕宽度超过平板断点，主导航会干净地移动到左侧边缘。",
        "keywords": [
          "平板布局",
          "折叠屏"
        ]
      },
      {
        "title": "折叠或展开侧边栏以适配",
        "description": "点按左上角菜单图标，展开侧边栏标签或将其收起为图标。",
        "keywords": [
          "紧凑侧边栏",
          "大屏幕"
        ]
      }
    ]
  },
  "art-cari-18": {
    "title": "配置内容语言和地区推荐偏好设置",
    "summary": "想要针对印度尼西亚、日本或全球创作者定制的热门动态时，请调整内容地区。",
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
        "description": "选择印度尼西亚、日本或全球，让首页动态反映你选择的地区。",
        "keywords": [
          "印度尼西亚",
          "全局"
        ]
      }
    ]
  },
  "art-cari-19": {
    "title": "使用快速搜索建议和热门关键词",
    "summary": "只需输入一两个词，自动补全就会推荐匹配的动漫系列和热门话题。",
    "steps": [
      {
        "title": "开始在 黑管 搜索栏中输入",
        "description": "在点按搜索之前，输入动漫标题的前几个字母。",
        "keywords": [
          "搜索建议",
          "自动补全"
        ]
      },
      {
        "title": "点按建议或使用优化箭头",
        "description": "点按任意建议即可立即搜索，或点按箭头图标进一步优化。",
        "keywords": [
          "优化搜索词",
          "快速搜索"
        ]
      }
    ]
  },
  "art-cari-20": {
    "title": "停用基于过往记录的搜索建议",
    "summary": "通过暂停保存过往关键词记录，在共享屏幕上保持搜索栏干净。",
    "steps": [
      {
        "title": "转到“设置 > 隐私与数据”",
        "description": "打开“隐私与数据”，滚动到搜索记录设置。",
        "keywords": [
          "暂停搜索记录",
          "简洁搜索栏"
        ]
      },
      {
        "title": "启用暂停搜索记录",
        "description": "开启暂停搜索记录，这样未来的搜索词不会被保存为建议。",
        "keywords": [
          "搜索隐私",
          "暂停"
        ]
      }
    ]
  },
  "art-cari-21": {
    "title": "在观看页面启用免打扰专注模式",
    "summary": "在沉浸于精彩剧集时，暂时隐藏侧边推荐和评论。",
    "steps": [
      {
        "title": "在播放器中选择剧场模式或全屏",
        "description": "点按剧场模式，突出显示宽视频视口。",
        "keywords": [
          "专注模式",
          "无干扰"
        ]
      },
      {
        "title": "如有需要，暂时关闭弹幕",
        "description": "点按弹幕开关，在关键情感场景中清除漂浮文字。",
        "keywords": [
          "隐藏弹幕",
          "影院模式"
        ]
      }
    ]
  },
  "art-cari-22": {
    "title": "了解视频卡片上的认证徽章和音乐标签",
    "summary": "了解视频卡片上认证对勾、音符徽章和 60FPS/直播 标签的含义。",
    "steps": [
      {
        "title": "识别蓝色对勾和音符徽章",
        "description": "蓝色对勾表示官方认证频道，音符表示官方艺人作品。",
        "keywords": [
          "认证徽章",
          "音乐标签"
        ]
      },
      {
        "title": "检查缩略图上的分辨率和时长徽章",
        "description": "右下角缩略图角落显示总时长，直播时显示红色 直播。",
        "keywords": [
          "直播徽章",
          "视频时长"
        ]
      }
    ]
  },
  "art-cari-23": {
    "title": "在视频卡片上使用长按快捷操作",
    "summary": "在首页长按任意视频卡片，可以更快地保存到“稍后观看”或复制链接。",
    "steps": [
      {
        "title": "长按任意视频卡片 1 秒",
        "description": "在首页或搜索动态中，长按标题或缩略图。",
        "keywords": [
          "长按",
          "右键菜单"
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
  "art-cari-24": {
    "title": "举报不恰当的搜索结果或自动补全预测",
    "summary": "举报误导性或违反政策的自动补全预测，帮助保持搜索干净。",
    "steps": [
      {
        "title": "长按有问题的搜索建议",
        "description": "在自动补全建议中，长按不恰当的预测行。",
        "keywords": [
          "举报预测",
          "自动补全"
        ]
      },
      {
        "title": "选择“举报搜索预测”",
        "description": "选择举报原因并提交，以便搜索质量团队审核和过滤。",
        "keywords": [
          "搜索质量",
          "筛选建议"
        ]
      }
    ]
  },
  "art-teknis-1": {
    "title": "排查视频缓冲、卡顿或播放缓慢",
    "summary": "卡顿或缓冲通常由波动的网络带宽、累积的应用缓存或超出连接速度的视频分辨率造成。",
    "notes": "如果所有视频都持续缓冲，请检查设备省电模式是否限制了 GPU 性能。",
    "steps": [
      {
        "title": "检查网络信号稳定性",
        "description": "请确保 Wi-Fi 或 4G/5G 信号稳定。你可以打开其他页面来测试数据是否可用。",
        "keywords": [
          "网络稳定性",
          "Wi-Fi",
          "4G/5G 信号"
        ]
      },
      {
        "title": "暂时降低视频分辨率",
        "description": "点按播放器上的齿轮图标，将分辨率从 1080p 60FPS 降到 720p 或 480p，以减轻数据加载负担。",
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
  "art-teknis-2": {
    "title": "修复无声音或音画不同步",
    "summary": "无声播放或音频比角色口型慢几秒，可以通过几个快速音频校准步骤解决。",
    "notes": "黑管 的开场序列使用与设备音频硬件直接集成的的高清立体声音频。",
    "steps": [
      {
        "title": "检查物理媒体音量级别",
        "description": "按下手机的物理音量加键。确保媒体滑块高于 50%，且未静音或被免打扰静音。",
        "keywords": [
          "调高音量",
          "媒体音量滑块",
          "静音模式"
        ]
      },
      {
        "title": "检查蓝牙音频设备连接",
        "description": "如果使用无线耳机或音箱，请确保启用低延迟编解码器 (AAC/aptX)，以尽量减少蓝牙音频延迟。",
        "keywords": [
          "蓝牙耳机",
          "低延迟",
          "AAC 编解码器"
        ]
      },
      {
        "title": "重新同步视频播放器",
        "description": "双击屏幕左侧快退 5 秒，以重新对齐音频和视频解码器。",
        "keywords": [
          "快退 5 秒",
          "音频解码器"
        ]
      }
    ]
  },
  "art-teknis-3": {
    "title": "如何清除应用缓存并更新 黑管 版本",
    "summary": "定期清除临时缓存文件可以让 黑管 保持轻量、流畅且没有界面故障。",
    "notes": "清除缓存不会删除你的账号或“稍后观看”队列。",
    "steps": [
      {
        "title": "打开 黑管 设置",
        "description": "从应用导航侧边栏打开设置。",
        "keywords": [
          "设置",
          "应用缓存"
        ]
      },
      {
        "title": "选择清除缓存选项",
        "description": "滚动到“存储与数据”并点按“清除应用缓存”。临时文件和缩略图会被删除，但不会删除离线下载。",
        "keywords": [
          "清除缓存",
          "存储与数据",
          "临时文件"
        ]
      },
      {
        "title": "检查最新版本更新",
        "description": "在“关于 黑管”下点按“检查更新”，确认你正在使用最新的错误修复和 60FPS 稳定性改进。",
        "keywords": [
          "关于 黑管",
          "检查更新",
          "60FPS 稳定性"
        ]
      }
    ]
  },
  "art-teknis-4": {
    "title": "修复有声音但视频画面黑屏的问题",
    "summary": "有声音但黑屏通常是由于硬件视频解码器初始化故障或画中画窗口切换造成的。",
    "steps": [
      {
        "title": "将分辨率切换一级以重置解码器",
        "description": "点按“齿轮图标 > 视频画质”，选择不同的分辨率（例如从 1080p 切换到 720p），然后再切换回来。",
        "keywords": [
          "黑屏",
          "解码器重置"
        ]
      },
      {
        "title": "更新 安卓 系统 网页视图 并重启应用",
        "description": "请确保 安卓 系统 网页视图 已更新，然后从最近应用中划掉 黑管 并重新启动。",
        "keywords": [
          "系统 网页视图",
          "重启应用"
        ]
      }
    ]
  },
  "art-teknis-5": {
    "title": "处理意外的应用崩溃（强制关闭）",
    "summary": "通过释放后台内存并清除损坏的 网页视图 缓存文件，防止突然崩溃。",
    "steps": [
      {
        "title": "关闭占用大的后台应用",
        "description": "在播放 4K 60FPS 流媒体之前，请留出足够的可用内存和至少 1 GB 的可用内部存储空间。",
        "keywords": [
          "强制关闭",
          "设备内存"
        ]
      },
      {
        "title": "在 安卓 设置中清除应用缓存",
        "description": "转到“设备设置 > 应用 > 黑管 > 存储 > 清除缓存”（如有离线下载，请勿选择“清除数据”）。",
        "keywords": [
          "安卓 清除缓存",
          "稳定性"
        ]
      }
    ]
  },
  "art-teknis-6": {
    "title": "修复全屏无法自动旋转为横屏的问题",
    "summary": "如果点按全屏或倾斜手机无法切换方向，请检查 安卓 系统旋转锁定。",
    "steps": [
      {
        "title": "在 安卓 快捷设置中检查自动旋转开关",
        "description": "下拉状态栏，确认自动旋转已开启。",
        "keywords": [
          "自动旋转",
          "全屏"
        ]
      },
      {
        "title": "手动点按全屏框图标",
        "description": "点按播放器右下角的角括号全屏图标，不依赖陀螺仪即可强制横屏。",
        "keywords": [
          "横屏方向",
          "陀螺仪传感器"
        ]
      }
    ]
  },
  "art-teknis-7": {
    "title": "同步手机物理音量键与 黑管 播放器滑块",
    "summary": "黑管 集成了硬件 音频管理器 事件，因此按下手机侧边音量键时仍与播放器内音量条保持同步。",
    "steps": [
      {
        "title": "确保音量键控制媒体流",
        "description": "在 黑管 播放器中，音量加/减键会自动控制 安卓 媒体音频流。",
        "keywords": [
          "物理音量",
          "媒体流"
        ]
      },
      {
        "title": "检查免打扰或安全音量限制",
        "description": "如果音量超过 70% 后不再增大，请检查 安卓 安全耳机音量限制警告提示。",
        "keywords": [
          "音量限制",
          "同步"
        ]
      }
    ]
  },
  "art-teknis-8": {
    "title": "处理卡顿或缓慢的应用开场介绍动画",
    "summary": "黑开场H/黑开场V 启动介绍会根据屏幕方向自动适配，并有 7.5 秒的安全超时。",
    "steps": [
      {
        "title": "等待自动跳转到首页",
        "description": "如果启动时 CPU 负载较高，应用会在几秒后自动跳过介绍进入首页。",
        "keywords": [
          "应用介绍",
          "首页切换"
        ]
      },
      {
        "title": "在最初 3 秒内保持设备方向稳定",
        "description": "在开场动画期间请勿反复旋转设备，以免原生播放器重新加载资源。",
        "keywords": [
          "初始方向",
          "MediaPlayer"
        ]
      }
    ]
  },
  "art-teknis-9": {
    "title": "解决视频上传卡在某个百分比的问题",
    "summary": "继续因网络切换或设备休眠而中断的大型视频上传。",
    "steps": [
      {
        "title": "上传时暂时保持屏幕常亮 / 取消电池限制",
        "description": "上传超过 1 GB 的文件时，请保持屏幕常亮或将 黑管 排除在后台电池限制之外。",
        "keywords": [
          "上传卡住",
          "电池"
        ]
      },
      {
        "title": "从创作者工作室草稿继续",
        "description": "在 工作室 中重新选择同一视频文件；受支持时，上传会自动从上次完成的分块继续。",
        "keywords": [
          "继续上传",
          "工作室草稿"
        ]
      }
    ]
  },
  "art-teknis-10": {
    "title": "修复首页缩略图和频道头像无法加载",
    "summary": "通过检查 DNS 过滤规则并刷新图片缓存，修复灰色占位框或损坏的图片图标。",
    "steps": [
      {
        "title": "检查私人 DNS 或广告拦截器是否屏蔽资源",
        "description": "过于严格的 DNS 规则可能会屏蔽外部图片 CDN。请尝试暂时关闭自定义私人 DNS。",
        "keywords": [
          "缺失的缩略图",
          "私人 DNS"
        ]
      },
      {
        "title": "下拉首页重新加载",
        "description": "下拉刷新，或在“设置 > 存储与数据”中清除图片缓存。",
        "keywords": [
          "下拉刷新",
          "图片缓存"
        ]
      }
    ]
  },
  "art-teknis-11": {
    "title": "观看 60FPS 动漫时减少电池消耗",
    "summary": "60FPS 和 4K 解码需要更高的 GPU 吞吐量；请遵循以下提示，在长时间观看时节省电量。",
    "steps": [
      {
        "title": "电量低于 25% 时使用 720p 或标准 1080p",
        "description": "从 4K 降到 1080p 或 720p 可以大幅减少硬件视频解码的功耗。",
        "keywords": [
          "节省电量",
          "60FPS"
        ]
      },
      {
        "title": "使用 有机发光二极管 深色主题并保持适中亮度",
        "description": "#00040C 深色主题会关闭黑色 有机发光二极管 像素，让手机运行更凉爽。",
        "keywords": [
          "有机发光二极管 屏幕",
          "设备温度"
        ]
      }
    ]
  },
  "art-teknis-12": {
    "title": "防止直播或 4K 播放时手机过热",
    "summary": "防止长时间观看时因设备发热导致的热节流和掉帧。",
    "steps": [
      {
        "title": "取下厚手机壳，观看时避免快充",
        "description": "在 60FPS 流媒体播放的同时快充会大幅增加电池发热。",
        "keywords": [
          "过热",
          "过热降频"
        ]
      },
      {
        "title": "关闭氛围模式并降到 720p60",
        "description": "让手机冷却 5 分钟，或关闭额外的视觉着色器以降低 GPU 负载。",
        "keywords": [
          "降低 GPU 负载",
          "720p60"
        ]
      }
    ]
  },
  "art-teknis-13": {
    "title": "修复 TWS 耳机和头戴式耳机的蓝牙音频延迟",
    "summary": "如果无线耳机中的音频比视频慢一瞬，请在音频设备上启用低延迟模式。",
    "steps": [
      {
        "title": "在耳机应用中开启游戏 / 低延迟模式",
        "description": "大多数现代 TWS 耳机都带有游戏模式，可将蓝牙延迟从约 250ms 降至 60ms 以下。",
        "keywords": [
          "蓝牙 TWS",
          "游戏模式"
        ]
      },
      {
        "title": "如有需要，在 安卓 设置中切换音频编解码器",
        "description": "在受支持时使用 AAC 或 aptX 自适应 编解码器，并减少 2.4GHz 无线干扰。",
        "keywords": [
          "AAC 编解码器",
          "aptX"
        ]
      }
    ]
  },
  "art-teknis-14": {
    "title": "调整刘海屏、打孔屏和全面屏的显示适配",
    "summary": "黑管 完全支持 安卓 全面屏边距，因此状态栏和导航手势不会遮挡交互控件。",
    "steps": [
      {
        "title": "如果摄像头开孔遮挡字幕，请使用原生 16:9 适配",
        "description": "在全屏播放时向内捏合，可让视频回到远离前置摄像头开孔的安全边距内。",
        "keywords": [
          "摄像头开孔",
          "全面屏"
        ]
      },
      {
        "title": "检查 安卓 全屏应用开孔设置",
        "description": "在“安卓 设置 > 显示 > 摄像头开孔 / 全屏应用”中，确保 黑管 设为“自动”。",
        "keywords": [
          "打孔屏",
          "状态栏"
        ]
      }
    ]
  },
  "art-teknis-15": {
    "title": "在分屏和多窗口模式下使用 黑管",
    "summary": "在 安卓 上，在屏幕上半部分看动漫，同时在下半部分记笔记或回复消息。",
    "steps": [
      {
        "title": "打开最近应用并点按 黑管 应用图标",
        "description": "在 安卓 最近应用切换器中，点按预览卡片上方的 黑管 图标。",
        "keywords": [
          "分屏",
          "多窗口"
        ]
      },
      {
        "title": "选择分屏并挑选第二个应用",
        "description": "黑管 的响应式界面会自动适应较窄的容器尺寸。",
        "keywords": [
          "响应式布局",
          "多任务"
        ]
      }
    ]
  },
  "art-teknis-16": {
    "title": "修复虚拟键盘遮挡评论或弹幕输入框",
    "summary": "如果输入时屏幕键盘遮挡评论输入框，请调整滚动焦点或暂时切换方向。",
    "steps": [
      {
        "title": "输入前将评论抽屉稍微向上滚动",
        "description": "点按评论框，让视口将输入框干净地滚动到软键盘上方。",
        "keywords": [
          "软键盘",
          "评论框"
        ]
      },
      {
        "title": "长评论请使用竖屏模式",
        "description": "写长回复时竖持手机，以获得键盘上方最大的阅读空间。",
        "keywords": [
          "竖屏模式",
          "输入"
        ]
      }
    ]
  },
  "art-teknis-17": {
    "title": "排查播放器错误消息或不受支持格式警告",
    "summary": "解决因媒体流令牌过期或连接突然中断导致的播放错误。",
    "steps": [
      {
        "title": "在播放器错误叠加层上点按“重试”",
        "description": "点按播放器中央的“重新加载”，请求一个新的有效流地址。",
        "keywords": [
          "播放器错误",
          "重新加载"
        ]
      },
      {
        "title": "检查 安卓 系统日期和时间",
        "description": "设备时钟不同步可能导致 HTTPS 流媒体证书检查失败。",
        "keywords": [
          "自动时间",
          "HTTPS 证书"
        ]
      }
    ]
  },
  "art-teknis-18": {
    "title": "修复新上传内容的推送通知延迟",
    "summary": "请确保 安卓 电池优化没有让 黑管 的后台通知监听器进入休眠。",
    "steps": [
      {
        "title": "将 黑管 电池用量设为不受限制",
        "description": "打开“设备设置 > 应用 > 黑管 > 电池”，选择“不受限制”。",
        "keywords": [
          "延迟通知",
          "电池不受限"
        ]
      },
      {
        "title": "允许后台数据使用",
        "description": "确认系统省流量模式没有屏蔽 黑管 的后台网络数据。",
        "keywords": [
          "后台数据",
          "推送通知"
        ]
      }
    ]
  },
  "art-teknis-19": {
    "title": "流媒体播放时检查 虚拟专用网络、代理和私人 DNS 兼容性",
    "summary": "距离较远的 虚拟专用网络 隧道可能会限制 60FPS 流媒体吞吐量或触发额外的安全验证。",
    "steps": [
      {
        "title": "在严重缓冲时暂时暂停 虚拟专用网络",
        "description": "通过本地 ISP 直连，以到达最近的低延迟 CDN 边缘服务器。",
        "keywords": [
          "虚拟专用网络",
          "最近的 CDN"
        ]
      },
      {
        "title": "如需使用 虚拟专用网络，请使用分应用代理",
        "description": "在 虚拟专用网络 应用的分应用代理列表中绕过 黑管，让视频流以全速运行。",
        "keywords": [
          "分应用代理",
          "全速"
        ]
      }
    ]
  },
  "art-teknis-20": {
    "title": "修复旧 GPU 上的视觉故障或界面卡顿",
    "summary": "优化入门级或旧款 安卓 硬件上的滚动和动画流畅度。",
    "steps": [
      {
        "title": "关闭吉祥物动画并减少动效",
        "description": "打开“设置 > 外观与应用”，关闭 塔可 吉祥物动画 / 减少动效，以减轻界面渲染负担。",
        "keywords": [
          "视觉故障",
          "旧版 GPU"
        ]
      },
      {
        "title": "从 谷歌应用商店更新 安卓 系统 网页视图",
        "description": "更新 网页视图 会安装最新的 Chromium 硬件加速修复。",
        "keywords": [
          "更新 网页视图",
          "硬件加速"
        ]
      }
    ]
  },
  "art-teknis-21": {
    "title": "导航出现空白屏幕时恢复应用",
    "summary": "每当页面模块加载失败时，使用内置的重新加载按钮或 错误边界 恢复。",
    "steps": [
      {
        "title": "在恢复叠加层上点按“重新加载”",
        "description": "每个页面都受 错误边界 保护，提供“重试”和“返回首页”恢复操作。",
        "keywords": [
          "空白屏幕",
          "错误边界"
        ]
      },
      {
        "title": "从最近应用中关闭应用并重新启动",
        "description": "关闭并重新打开会生成新的 网页视图 渲染进程。",
        "keywords": [
          "全新渲染器",
          "最近应用"
        ]
      }
    ]
  },
  "art-teknis-22": {
    "title": "最低 安卓 系统要求和设备规格",
    "summary": "确认手机或平板满足流畅 60FPS 播放、语音搜索和 黑短视频 的基本要求。",
    "steps": [
      {
        "title": "验证最低 安卓 版本 (安卓 7.0 / API 24)",
        "description": "黑管 支持 安卓 7.0 牛轧糖 及更高版本，在 安卓 10 至 安卓 16 上性能最佳。",
        "keywords": [
          "安卓 7.0",
          "API 24"
        ]
      },
      {
        "title": "确保有足够的内存和可用存储空间",
        "description": "建议至少保留 3 GB 内存和 500 MB 可用存储空间，用于缓存和离线下载。",
        "keywords": [
          "3 GB 内存",
          "最低配置"
        ]
      }
    ]
  },
  "art-teknis-23": {
    "title": "排查帮助中心截图附件上传问题",
    "summary": "如果在“联系我们”表单中无法附加截图，请确认图片格式和 5 MB 文件大小限制。",
    "steps": [
      {
        "title": "使用 PNG、JPG 或 WebP 图片格式",
        "description": "请勿在帮助中心截图选择器中选择 RAW 相机文件或 PDF。",
        "keywords": [
          "截图附件",
          "5MB 上限"
        ]
      },
      {
        "title": "调整或裁剪大于 5 MB 的图片",
        "description": "标准手机截图通常为 300 KB–2 MB；如果太大，请裁剪到相关区域。",
        "keywords": [
          "压缩图片",
          "PNG JPG"
        ]
      }
    ]
  },
  "art-teknis-24": {
    "title": "使用 安卓 返回按钮关闭弹窗和抽屉",
    "summary": "按下 安卓 返回按钮或使用边缘手势可以干净地退出全屏模式、关闭打开的抽屉或返回首页。",
    "steps": [
      {
        "title": "按一次返回键退出全屏视频",
        "description": "在横屏全屏观看时，使用返回手势可流畅回到标准观看页面。",
        "keywords": [
          "返回按钮",
          "手势导航"
        ]
      },
      {
        "title": "按返回键回到上一页",
        "description": "应用内 哈希路由 导航记录与 安卓 系统返回处理无缝集成。",
        "keywords": [
          "哈希路由",
          "返回导航"
        ]
      }
    ]
  },
  "art-teknis-25": {
    "title": "联系客服时附上完整的诊断信息",
    "summary": "附上应用版本、设备型号和复现步骤，可以帮助 黑团队 工程师更快解决问题。",
    "steps": [
      {
        "title": "在“设置 > 关于”中检查应用版本",
        "description": "请记下 黑管 内部版本号（例如 v1.1.8+Stable.202611292200）和你的 安卓 手机型号。",
        "keywords": [
          "诊断信息",
          "应用版本"
        ]
      },
      {
        "title": "在“联系我们”表单中提交详情",
        "description": "请描述导致错误发生的步骤、显示的准确错误文本，并附上截图（如有）。",
        "keywords": [
          "联系我们",
          "错误报告"
        ]
      }
    ]
  },
  "art-teknis-26": {
    "title": "恢复损坏的本地存储数据库 (索引数据库)",
    "summary": "如果因存储损坏导致本地观看记录或访客会话数据无法保存，请安全地重新初始化本地数据库。",
    "steps": [
      {
        "title": "先同步或记录重要项目",
        "description": "如果已登录账号，你的同步数据会得到安全保留。",
        "keywords": [
          "损坏的 索引数据库",
          "本地重置"
        ]
      },
      {
        "title": "在设置中运行缓存和本地会话清理",
        "description": "转到“设置 > 存储与数据”，选择“重置本地缓存”，然后重新启动应用。",
        "keywords": [
          "重置数据库",
          "重新启动"
        ]
      }
    ]
  },
  "help-s17-getting-started-tour": {
    "title": "如何开始使用并浏览 黑管 首页",
    "summary": "快速指南，介绍导航栏、即时搜索以及 短视频、订阅和资料库标签页的用法。",
    "steps": [
      {
        "title": "在首页选择内容分区",
        "description": "在首页顶部使用动漫、国创、音乐或游戏等分类标签，实时筛选动态。",
        "keywords": [
          "首页",
          "导航",
          "入门",
          "专区"
        ]
      },
      {
        "title": "使用 \"?\" 键盘快捷键",
        "description": "随时按下问号 (?) 键可查看所有播放器和导航快捷键。",
        "keywords": [
          "快捷键",
          "键盘",
          "快捷键"
        ]
      }
    ]
  },
  "help-s17-getting-started-pwa": {
    "title": "将 黑管 作为主屏幕应用 (PWA) 安装",
    "summary": "将 黑管 安装到 安卓 或桌面主屏幕，获得全屏体验和离线下载功能。",
    "steps": [
      {
        "title": "转到“设置 -> 帮助与政策 -> 关于 黑管”",
        "description": "点按“安装 黑管 应用”按钮，或使用浏览器地址栏中的安装图标。",
        "keywords": [
          "PWA",
          "安装",
          "应用",
          "离线"
        ]
      }
    ]
  },
  "help-s17-subs-manage": {
    "title": "管理频道订阅和最新动态筛选",
    "summary": "整理你喜欢的频道，排序最新上传内容，导入/导出 OPML 订阅列表。",
    "steps": [
      {
        "title": "打开订阅菜单",
        "description": "在导航中点按订阅图标，仅查看你关注频道的最新内容。",
        "keywords": [
          "订阅",
          "订阅",
          "动态"
        ]
      },
      {
        "title": "OPML 可移植性",
        "description": "转到“设置 -> 高级 -> 存储与数据”，导出或导入 OPML 订阅列表。",
        "keywords": [
          "OPML",
          "导出",
          "导入",
          "RSS"
        ]
      }
    ]
  },
  "help-s17-subs-rss": {
    "title": "订阅公开频道 RSS 2.0 和 Atom 1.0 动态",
    "summary": "每个创作者频道都提供官方 RSS/Atom 订阅链接，会自动排除私密和 保险库 视频。",
    "steps": [
      {
        "title": "从频道主页复制 RSS 链接",
        "description": "打开创作者频道页面，选择 RSS / Atom 订阅选项，将其复制到外部订阅阅读器。",
        "keywords": [
          "RSS",
          "Atom",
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
        "description": "转到“设置 -> 2) 时间管理”，在统计图表卡片上点按“日、周或月”。",
        "keywords": [
          "观看时长",
          "统计",
          "图表",
          "身心健康"
        ]
      }
    ]
  },
  "help-s17-time-bedtime-shorts": {
    "title": "启用就寝提醒、休息提醒和每日 短视频 限制",
    "summary": "设置就寝提醒时间表 (HH:MM)、定期休息提醒，以及带解锁 PIN 的每日 短视频 动态限制。",
    "steps": [
      {
        "title": "配置就寝时间和休息间隔",
        "description": "开启就寝提醒并选择开始/结束时间。如果达到 短视频 限制，启用后可用家长控制 PIN 解锁。",
        "keywords": [
          "就寝",
          "休息",
          "短视频限制",
          "固定"
        ]
      }
    ]
  },
  "help-s17-notif-master-dnd": {
    "title": "设备主开关、免打扰 (DND) 与账号安全之间的区别",
    "summary": "主开关管理设备操作系统通知权限，而即使开启免打扰，账号安全提醒仍保持开启。",
    "steps": [
      {
        "title": "打开“设置 -> 3) 通知”",
        "description": "点按顶部行以管理操作系统权限。使用免打扰可静音常规通知，同时不屏蔽关键账号安全提醒。",
        "keywords": [
          "通知",
          "免打扰",
          "安全",
          "权限"
        ]
      }
    ]
  },
  "help-s17-notif-digest-quiet": {
    "title": "配置定时摘要和免打扰时段",
    "summary": "将每日或每周频道提醒汇总为一份智能摘要，并启用自动免打扰时段。",
    "steps": [
      {
        "title": "启用定时摘要和频道规则",
        "description": "转到“设置 -> 通知 -> 定时摘要”，或在“高级设置 -> 通知”中配置免打扰时段。",
        "keywords": [
          "摘要",
          "摘要",
          "勿扰时段"
        ]
      }
    ]
  },
  "help-s17-safety-antiharassment": {
    "title": "控制谁可以评论、回复和发送私信",
    "summary": "通过消息设置，分别将互动限制为所有人或仅关注用户。",
    "steps": [
      {
        "title": "打开反骚扰控制子菜单",
        "description": "转到“设置 -> 4) 消息设置 -> 反骚扰提醒”，单独配置每个互动群组。",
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
    "title": "管理被屏蔽的关键词和账号屏蔽列表",
    "summary": "自动过滤垃圾短语，添加自定义屏蔽词，或从屏蔽列表中搜索并取消屏蔽账号。",
    "steps": [
      {
        "title": "管理关键词和屏蔽列表",
        "description": "在消息设置中，打开“管理默认屏蔽词”来编辑过滤规则，或打开“屏蔽列表管理”来取消屏蔽账号。",
        "keywords": [
          "关键词",
          "垃圾信息",
          "屏蔽列表"
        ]
      }
    ]
  },
  "help-s17-a11y-player-contrast": {
    "title": "启用无障碍播放器、AAA 高对比度和 主动矩阵有机发光二极管 模式",
    "summary": "自定义高对比度主题、最高 150% 的字体缩放、56px 触摸目标和减少动效。",
    "steps": [
      {
        "title": "启用无障碍播放器和主题工作室",
        "description": "转到“设置 -> 11) 无障碍”或“高级设置 -> 显示与主题”，自定义对比度、字体缩放和动效模式。",
        "keywords": [
          "无障碍",
          "高对比度",
          "主动矩阵有机发光二极管",
          "SDH"
        ]
      }
    ]
  },
  "help-s17-a11y-ad-sign-sdh": {
    "title": "使用音频描述 (AD)、SDH 字幕和手语叠加",
    "summary": "播放器在 AD 启用时支持后台音频闪避、字幕缩放和手语叠加窗口。",
    "steps": [
      {
        "title": "配置无障碍轨道偏好设置",
        "description": "转到“设置 -> 高级 -> 字幕与无障碍轨道”，设置 SDH、音频描述和字幕字号的优先级。",
        "keywords": [
          "音频描述",
          "SDH",
          "手语",
          "字幕"
        ]
      }
    ]
  },
  "help-s17-clips-capture-watermark": {
    "title": "截取视频画面、视频循环和图片水印",
    "summary": "截取 PNG/WebP 画面或最长 5 秒的视频循环，支持可选水印和快速分享。",
    "steps": [
      {
        "title": "配置水印和快速分享",
        "description": "在“设置 -> 5) 其他设置”中，在播放器中截取画面前选择图片水印位置（关闭、居中、右下角）。",
        "keywords": [
          "水印",
          "截取",
          "截图",
          "片段"
        ]
      }
    ]
  },
  "help-s17-xray-notes-capsule": {
    "title": "添加时间戳笔记、X射线 卡片和时间胶囊",
    "summary": "用个人笔记为关键视频时刻添加书签，通过 X射线 浏览角色趣闻，或安排时间胶囊。",
    "steps": [
      {
        "title": "在观看页面打开笔记或 X射线 标签页",
        "description": "观看视频时，使用 X射线 与笔记面板保存时间戳或查看剧集趣闻。",
        "keywords": [
          "X射线",
          "笔记",
          "时间戳",
          "胶囊"
        ]
      }
    ]
  },
  "help-s17-study-bilingual": {
    "title": "用学习模式学习日语和动漫术语",
    "summary": "显示双语字幕，用 A-B 循环重复片段，并将新词汇保存到学习卡组。",
    "steps": [
      {
        "title": "打开学习模式页面 (/study)",
        "description": "选择带字幕的视频，启用双字幕显示和句子循环。",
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
        "title": "打开发布日历和圈子页面",
        "description": "使用发布日历菜单启用动漫/系列更新提醒，并使用圈子页面作为讨论区。",
        "keywords": [
          "日历",
          "系列",
          "圈子",
          "社区"
        ]
      }
    ]
  }
};

export const enCatalogs = {
  "costumeThemeLabels": {
    "all": "全部主题",
    "classic": "经典与标志性",
    "sports": "体育竞技场",
    "professions": "职业",
    "fantasy": "奇幻与角色扮演游戏",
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
      "description": "利落的藏青白水手帽、愉悦的海风表情和头巾。"
    },
    "sakura_bow": {
      "name": "樱花祭典缎带",
      "description": "节日粉色缎带、羞红的偶像目光和花朵般的微笑。"
    },
    "cyber_visor": {
      "name": "霓虹赛博面甲",
      "description": "未来感青色 AR 面甲、像素光学目光和赛博微笑。"
    },
    "oni_mask": {
      "name": "祭典狐狸面具",
      "description": "带有调皮笑容和灯笼道具的限量季节祭典面具。"
    },
    "crown_aurora": {
      "name": "君主极光皇冠",
      "description": "为海洋君主打造的金色水晶皇冠和威严宁静的眼睛。"
    },
    "kuro_director": {
      "name": "黑 工作室导演",
      "description": "工作室贝雷帽、场记板道具和敏锐的创意总监专注神情。"
    },
    "classic_gent": {
      "name": "体面的绅士 塔可",
      "description": "闪亮的金色单片眼镜、体面的胡子笑容和领结。"
    },
    "star_guardian": {
      "name": "星光守护者 黑",
      "description": "戴着发光星星眼镜的天界贝雷帽和魔法棒。"
    },
    "hero_red_scarf": {
      "name": "正义围巾前锋",
      "description": "飘扬的大胆深红围巾和炽热的正义之眼。"
    },
    "football_striker": {
      "name": "前锋王牌足球运动员",
      "description": "凶猛的前锋目光、吸汗带、球衣领口和准备开球的足球！"
    },
    "football_keeper": {
      "name": "金手套守门员",
      "description": "专注的守门员眯眼、守门员帽和伸手扑救。"
    },
    "football_referee": {
      "name": "比赛裁判哨",
      "description": "吹响哨子、手持黄/红牌的严厉裁判目光。"
    },
    "basketball_mvp": {
      "name": "扣篮 MVP",
      "description": "压哨绝杀的兴奋笑容、球场头带和旋转的篮球。"
    },
    "tennis_ace": {
      "name": "大满贯网球王牌",
      "description": "挥动网球拍时，在利落的遮阳帽下酷酷地眨眼。"
    },
    "badminton_smash": {
      "name": "羽毛球扣杀高手",
      "description": "闪电般快速的羽毛球专注神情、汗滴和羽毛球拍。"
    },
    "baseball_batter": {
      "name": "本垒打强打者",
      "description": "调皮的强打者眨眼，戴着击球帽，手持木质本垒打球棒。"
    },
    "boxing_champ": {
      "name": "重量级冠军",
      "description": "凶猛的擂台战士眼神、创可贴、护头和红色拳击手套。"
    },
    "karate_blackbelt": {
      "name": "道场黑带大师",
      "description": "沉着的武术专注神情、白红头带和冠军金牌。"
    },
    "swimmer_splash": {
      "name": "海洋蝶泳选手",
      "description": "有色泳镜和泳帽后欢快的水花般的眼睛。"
    },
    "cyclist_aero": {
      "name": "巡回冲刺骑行者",
      "description": "流线型骑行头盔、时尚运动遮阳帽和充满活力的笑容。"
    },
    "racer_f1": {
      "name": "巅峰方程式赛车手",
      "description": "带有色面罩和格纹胜利旗帜的专业赛车头盔！"
    },
    "surfer_wave": {
      "name": "巨浪冲浪者",
      "description": "悠闲的墨镜、热带花环项圈和亮眼的冲浪板。"
    },
    "skater_street": {
      "name": "街头翻板滑板手",
      "description": "反戴滑板帽、露齿笑容、连帽衫和街头滑板。"
    },
    "archery_ranger": {
      "name": "精准弓箭手",
      "description": "激光般锐利的单眼瞄准、箭壶领口和木弓。"
    },
    "gym_lifter": {
      "name": "钢铁触手举重者",
      "description": "举起沉重钢哑铃的流汗坚定面孔！"
    },
    "fencer_duelist": {
      "name": "皇家击剑决斗者",
      "description": "贵族式专注目光，手持利落的花剑，摆出胜利姿势。"
    },
    "master_chef": {
      "name": "五星大厨",
      "description": "戴着高高的白色厨师帽搅拌汤品时的幸福红润微笑。"
    },
    "detective_noir": {
      "name": "神秘线索侦探",
      "description": "好奇的眉毛、单片眼镜目光、猎鹿帽和放大镜。"
    },
    "astronaut_cosmos": {
      "name": "深空宇航员",
      "description": "手持激光信标的闪亮太空头盔内宽阔的星空眼睛。"
    },
    "doctor_care": {
      "name": "塔可 医疗英雄医生",
      "description": "戴着额镜反光镜、听诊器、带着护理包的亲切安心微笑。"
    },
    "firefighter_rescue": {
      "name": "烈焰救援消防员",
      "description": "戴着黄色救援头盔、手持水管的无畏消防员目光。"
    },
    "police_patrol": {
      "name": "港口巡逻员",
      "description": "酷酷的飞行员墨镜、尖顶帽和哨子后锐利的巡逻目光。"
    },
    "pilot_sky": {
      "name": "天空船长飞行员",
      "description": "飞行帽上戴着帅气的飞行护目镜，配有金色翅膀徽章和指南针。"
    },
    "scholar_grad": {
      "name": "荣誉毕业生",
      "description": "好学的圆眼镜、学位帽、深红领带和堆叠的书。"
    },
    "painter_atelier": {
      "name": "画室画布画家",
      "description": "梦幻的艺术家眼神、天鹅绒贝雷帽和五彩画笔。"
    },
    "engineer_mech": {
      "name": "机甲维修技师",
      "description": "戴着焊接护目镜、安全头盔、手持扳手的沾满油污的笑容。"
    },
    "photo_journalist": {
      "name": "独家新闻摄影记者",
      "description": "面对相机闪光灯的机警微笑，戴着记者帽，单反相机已就绪。"
    },
    "plumber_tako": {
      "name": "修管道工匠",
      "description": "傻乎乎的灿烂笑容、浓密胡子和可靠的皮搋子道具。"
    },
    "arcane_wizard": {
      "name": "奥术星辰法师",
      "description": "星空尖顶帽下发光的神秘眼睛，手持奥术法杖。"
    },
    "paladin_knight": {
      "name": "银纹圣骑士",
      "description": "钢盔徽章后高贵而坚定的眼睛，手持剑与盾。"
    },
    "viking_raider": {
      "name": "北欧风暴维京人",
      "description": "弯角头盔和木质战斗盾牌下的咆哮獠牙笑容。"
    },
    "celestial_angel": {
      "name": "炽天使光环天使",
      "description": "悬浮金色光环下纯净而幸福的眼睛，散发治愈光芒。"
    },
    "imp_rascal": {
      "name": "深红调皮小恶魔",
      "description": "可爱的深红小角和发光药水瓶旁调皮的锐利笑容。"
    },
    "potion_witch": {
      "name": "午夜酿造女巫",
      "description": "在酿造冒泡药剂的宽大女巫帽下，狡黠的猫样眨眼。"
    },
    "alchemist_sage": {
      "name": "宏伟典籍炼金术士",
      "description": "好奇的眼镜正在查看一本写满发光符文的古老咒语书。"
    },
    "elven_oracle": {
      "name": "月光精灵先知",
      "description": "金色头环和悬浮水晶球环绕的宁静宇宙之眼。"
    },
    "royal_jester": {
      "name": "嘉年华宫廷小丑",
      "description": "傻乎乎的螺旋眩晕眼睛、调皮的吐舌头和双铃小丑帽！"
    },
    "dragon_tamer": {
      "name": "余烬驯龙者",
      "description": "炽热的龙瞳、火焰围巾和水晶火焰宝珠。"
    },
    "unicorn_dreamer": {
      "name": "粉彩独角兽梦想家",
      "description": "珠光独角兽角和花朵围巾下闪烁着爱心的眼睛。"
    },
    "pirate_corsair": {
      "name": "七海船长",
      "description": "戴着三角帽、金色镶边、手持闪亮宝藏金币的大胆海盗笑容！"
    },
    "esports_pro": {
      "name": "电竞场冠军",
      "description": "戴着 RGB 霓虹耳机和无线专业手柄的超专注玩家眼睛。"
    },
    "mecha_pilot": {
      "name": "高达骨架机甲驾驶员",
      "description": "佩戴 V 鳍机甲徽章和战术领口的零重力战斗目光。"
    },
    "vr_metaverse": {
      "name": "VR 元宇宙潜水者",
      "description": "散发霓虹粉色光芒的时尚未来 VR 头显和惊讶张开的嘴。"
    },
    "android_ai": {
      "name": "全息核心安卓单元",
      "description": "数字像素光学器件、双赛博天线和悬浮全息平板。"
    },
    "pixel_arcade": {
      "name": "复古 8 位街机少年",
      "description": "调皮的像素墨镜、帽子和准备冲击高分的复古游戏手柄。"
    },
    "cyber_hacker": {
      "name": "霓虹网格网络行者",
      "description": "在全息甲板上破解防火墙的神秘夜视光学器件。"
    },
    "galactic_ranger": {
      "name": "星际舰队激光游侠",
      "description": "大胆的宇宙坏笑、漂浮的全息光环和等离子爆能枪！"
    },
    "alien_ufo": {
      "name": "宇宙UFO访客",
      "description": "巨大闪亮的外星好奇眼睛、发光触角和太空圆球。"
    },
    "steampunk_inventor": {
      "name": "黄铜齿轮发明家",
      "description": "古怪的单片眼镜护目镜发明家，紧握着闪亮的黄铜扳手。"
    },
    "cyber_idol_v2": {
      "name": "虚拟歌姬全息明星",
      "description": "双生发光霓虹赛博耳机，配上闪烁的星星偶像目光。"
    },
    "time_traveler": {
      "name": "时空传送门旅行者",
      "description": "震惊的螺旋目光，注视着时间在金色怀表罗盘中弯曲。"
    },
    "shogun_kabuto": {
      "name": "深红兜将军",
      "description": "金色新月兜和武士刀下威严的武士目光。"
    },
    "shinobi_shadow": {
      "name": "午夜暗影忍者",
      "description": "金属护额和旋转手里剑下锐利的忍者眼睛。"
    },
    "kitsune_shrine": {
      "name": "稻荷神社狐狸",
      "description": "狡黠俏皮的狐狸细眼，配上白红狐耳和幸运御神签。"
    },
    "ronin_wandering": {
      "name": "流浪草帽浪人",
      "description": "宽大竹笠遮挡下酷酷的半闭眼沉稳凝视。"
    },
    "taiko_drummer": {
      "name": "祭典太鼓节拍",
      "description": "扭结的祭典头带和双鼓棒，迸发出节日热情！"
    },
    "maiko_sakura": {
      "name": "京都发簪舞者",
      "description": "优雅的和服领口、花朵发簪和彩绘折扇。"
    },
    "onsen_relax": {
      "name": "温泉毛巾",
      "description": "头顶折好的白毛巾和抹茶，露出幸福的蒸汽朦胧困意微笑。"
    },
    "ramen_yatai": {
      "name": "屋台拉面大师",
      "description": "戴着可爱拉面碗徽章和筷子，令人垂涎的星星目光！"
    },
    "daruma_luck": {
      "name": "金色幸运达摩",
      "description": "凶猛的幸运符眉毛，带着节日灯笼带来好运。"
    },
    "tengu_wind": {
      "name": "山间天狗精灵",
      "description": "调皮的山间精灵，戴着红色鬼面挂件和神圣风扇。"
    },
    "sushi_chef_edo": {
      "name": "江户寿司工匠",
      "description": "扭结头带、和服领口和新鲜三文鱼寿司拼盘！"
    },
    "idol_center": {
      "name": "舞台中心明星偶像",
      "description": "耀眼的星光眼睛、闪烁的皇冠、缎带和发光的演唱会麦克风！"
    },
    "rock_shredder": {
      "name": "电音摇滚速弹手",
      "description": "戴着星星墨镜、抱着炽热深红电吉他的狂野摇滚明星眨眼！"
    },
    "dj_club_spin": {
      "name": "霓虹唱盘DJ",
      "description": "戴着录音室DJ耳机、拿着黑胶唱片的律动微笑。"
    },
    "symphony_maestro": {
      "name": "大交响乐团指挥大师",
      "description": "戴着指挥帽、领结、手持指挥棒的优雅音乐气质。"
    },
    "violin_virtuoso": {
      "name": "月光小提琴家",
      "description": "深情闭眼的表情，演奏着光滑的木质小提琴。"
    },
    "jazz_trumpeter": {
      "name": "午夜爵士铜管",
      "description": "戴着深色墨镜、贝雷帽，拿着金色小号的顺滑深情律动！"
    },
    "fan_wotagei": {
      "name": "超级粉丝荧光棒",
      "description": "挥舞发光双色荧光棒、大声应援的爱心眼偶像支持者！"
    },
    "karaoke_diva": {
      "name": "流行卡拉OK巨星",
      "description": "戴着爱心眼镜、拿着无线麦克风尽情歌唱！"
    },
    "lofi_chill": {
      "name": "低保真学习节拍",
      "description": "戴着舒适耳机、冒着热气的咖啡杯旁的困倦宁静氛围。"
    },
    "drum_punk": {
      "name": "车库朋克鼓手",
      "description": "叛逆的獠牙笑容、创可贴脸颊、尖刺发夹和鼓棒。"
    },
    "boba_lover": {
      "name": "黑糖珍珠奶茶粉丝",
      "description": "戴着可爱珍珠奶茶杯帽子，鼓着脸颊啜饮珍珠奶茶！"
    },
    "french_baker": {
      "name": "巴黎羊角面包师",
      "description": "温暖愉悦的微笑、浆果贝雷帽、围裙和酥脆的金色法棍！"
    },
    "cafe_barista": {
      "name": "拉花咖啡师",
      "description": "戴着绿色咖啡师遮阳帽、围裙，端着拿铁杯的迷人咖啡馆眨眼。"
    },
    "patissier_sweet": {
      "name": "草莓蛋糕甜点师",
      "description": "用奶油缎带和小搅拌器装饰甜点，满是爱心的眼睛。"
    },
    "icecream_summer": {
      "name": "意式冰淇淋舀取员",
      "description": "舔着高耸的双球冰淇淋筒，清爽快乐的吐舌表情！"
    },
    "pizza_party": {
      "name": "芝士披萨之夜",
      "description": "拿着热乎乎的融化芝士腊肠披萨片，兴奋的芝士笑容！"
    },
    "matcha_master": {
      "name": "仪式抹茶主人",
      "description": "平静传统的待客之道，奉上起泡的宇治抹茶。"
    },
    "onigiri_picnic": {
      "name": "晨间野餐饭团",
      "description": "匆忙的早晨吐司风格的可爱嘴巴，咬着海苔饭团！"
    },
    "taiyaki_festival": {
      "name": "甜蜜鲷鱼烧美食",
      "description": "拿着温暖的金色鱼形鲷鱼烧，流着口水的快乐闪烁眼睛。"
    },
    "takoyaki_grill": {
      "name": "大阪章鱼烧翻面手",
      "description": "自豪的滋滋作响的厨师眯眼，用煎锅翻动热乎乎的章鱼丸！"
    },
    "neko_black_cat": {
      "name": "午夜猫耳",
      "description": "调皮的猫细眼、胡须、铃铛项圈和毛线球玩具！"
    },
    "usagi_bunny": {
      "name": "蓬松粉色兔子",
      "description": "可爱的垂耳兔耳、害羞的红晕和草莓缎带。"
    },
    "panda_bamboo": {
      "name": "困倦竹子熊猫",
      "description": "抱着舒适枕头，圆圆熊猫连帽衫里困倦可爱的眼睛。"
    },
    "frog_rainy": {
      "name": "雨天青蛙",
      "description": "用巨大的绿叶伞挡雨的开朗圆圆青蛙连帽衫！"
    },
    "shiba_inu": {
      "name": "忠诚柴犬连帽衫",
      "description": "蓬松金色柴犬连帽衫里兴奋蹦跳的小狗眼睛！"
    },
    "bear_honey": {
      "name": "温暖蜂蜜泰迪熊",
      "description": "甜美的泰迪熊连帽衫、柔和雀斑和滴着蜂蜜的蜂蜜罐！"
    },
    "penguin_chilly": {
      "name": "极地寒冷企鹅",
      "description": "戴着冬季围巾的圆圆可爱企鹅连帽衫和吱吱叫的黄色橡皮鸭！"
    },
    "dino_chomp": {
      "name": "小啃咬恐龙",
      "description": "尖刺绿色恐龙连体衣里凶猛又可爱的露齿恐龙咆哮！"
    },
    "bumble_bee": {
      "name": "嗡嗡蜂蜜蜜蜂",
      "description": "发光的好奇眼睛、双生摇晃触角和甜美的金色蜂蜜罐。"
    },
    "sleepy_pajama": {
      "name": "午夜星星睡衣",
      "description": "推上云朵眼罩和蓬松枕头，舒适的半睡微笑！"
    },
    "sprout_chill": {
      "name": "宁静叶芽",
      "description": "头顶新鲜的小绿叶芽，禅意宁静的闭眼微笑。"
    },
    "arctic_parka": {
      "name": "北极探险派克大衣",
      "description": "毛边探险连帽衫上的雪镜，手持黄铜双筒望远镜。"
    },
    "safari_ranger": {
      "name": "丛林探险侦察员",
      "description": "遮阳盔下用双筒望远镜窥探的好奇侦察眼睛。"
    },
    "cowboy_sheriff": {
      "name": "狂野西部警长塔可",
      "description": "戴着宽大牛仔帽和金色星星徽章的狡黠眯眼对峙目光！"
    },
    "deep_diver": {
      "name": "深渊水肺潜水员",
      "description": "戴着潜水面罩、拿着宝藏金币，气泡中瞪大眼睛的水下奇观！"
    },
    "angler_fisher": {
      "name": "港口码头垂钓者",
      "description": "戴着草帽、把鱼竿抛向大海的耐心平和微笑！"
    },
    "santa_holiday": {
      "name": "冬季圣诞老人库罗",
      "description": "蓬松胡须和小胡子加礼物盒的欢乐红润脸颊圣诞老人微笑！"
    },
    "halloween_pumpkin": {
      "name": "诡异南瓜灯",
      "description": "提着不给糖就捣蛋桶的俏皮诡异可爱南瓜灯笑容！"
    },
    "spring_botanist": {
      "name": "春季草甸花艺师",
      "description": "编织花冠下温柔灿烂的微笑，手捧新鲜花束。"
    },
    "autumn_cozy": {
      "name": "秋季枫叶针织",
      "description": "戴着针织毛线帽、紧握冒热气的南瓜拿铁的温暖舒适眨眼！"
    },
    "mountaineer_peak": {
      "name": "巅峰登山者",
      "description": "带着探险罗盘，在高山之巅风吹的胜利笑容。"
    },
    "campfire_camper": {
      "name": "星夜露营者",
      "description": "戴着温暖毛线帽、拿着发光灯笼，惊叹地注视萤火虫的眼睛。"
    },
    "aurora_voyager": {
      "name": "极光冰雪航行者",
      "description": "手持发光北方水晶球的耀眼棱镜冠帽探险家！"
    }
  },
  "gamificationLevels": {
    "0": {
      "name": "漂流者",
      "perks": [
        "每日最多30虚拟币获得上限",
        "2种弹幕颜色（白色、天蓝色）",
        "150字评论限制"
      ]
    },
    "1": {
      "name": "踏浪者",
      "perks": [
        "每日50虚拟币获得上限",
        "3种弹幕颜色+300字评论",
        "在库罗商店解锁头像框"
      ]
    },
    "2": {
      "name": "礁石学者",
      "perks": [
        "每日80虚拟币获得上限",
        "4种弹幕颜色+霓虹辉光风格",
        "500字评论限制"
      ]
    },
    "3": {
      "name": "深海探险家",
      "perks": [
        "每日120虚拟币获得上限",
        "5种弹幕颜色+像素复古风格",
        "800字评论和额外吉祥物服装"
      ]
    },
    "4": {
      "name": "深渊工匠",
      "perks": [
        "每日175虚拟币获得上限",
        "6种弹幕颜色+樱花渐变风格",
        "1200字评论+声望徽章光环"
      ]
    },
    "5": {
      "name": "光辉大师",
      "perks": [
        "每日250虚拟币获得上限",
        "全部7种弹幕颜色+金色极光风格",
        "1600字评论+全部库罗商店等级已解锁"
      ]
    },
    "6": {
      "name": "海洋君主",
      "perks": [
        "每日最多400虚拟币获得上限",
        "君主Lv6皇冠徽章和2000字评论",
        "专属皇冠极光吉祥物服装资格"
      ]
    }
  },
  "checkinRewards": {
    "1": "第1天",
    "2": "第2天",
    "3": "第3天+冻结",
    "4": "第4天",
    "5": "第5天",
    "6": "第6天",
    "7": "第7天盛大"
  },
  "seasonalEvents": {
    "evt_sakura_wave_2026": {
      "title": "库罗祭：樱花浪潮",
      "description": "与季节任务和限定樱花浪潮徽章一起庆祝秋季动画首映节！",
      "badgeText": "限定活动"
    }
  },
  "missions": {
    "mis_daily_checkin": {
      "title": "每日港口签到",
      "description": "今天完成一次每日签到连击。"
    },
    "mis_daily_watch3": {
      "title": "观看3个视频",
      "description": "今天观看3个不同的视频或短视频。"
    },
    "mis_daily_comment1": {
      "title": "留下真诚的评论",
      "description": "今天在任意视频下至少发表1条评论。"
    },
    "mis_daily_share1": {
      "title": "分享视频",
      "description": "今天通过聊天或链接分享1个视频。"
    },
    "mis_weekly_watch10": {
      "title": "每周狂看探险家",
      "description": "在本周观看10个视频。"
    },
    "mis_weekly_comments5": {
      "title": "每周社区之声",
      "description": "本周在黑管上留下5条评论。"
    },
    "mis_weekly_follow2": {
      "title": "发现新创作者",
      "description": "本周关注2个频道。"
    },
    "mis_once_first_follow": {
      "title": "第一位船员盟友",
      "description": "关注你的第一个黑管创作者频道。"
    },
    "mis_once_first_upload": {
      "title": "创作者出道",
      "description": "在工作室上传你的第一个视频或短视频。"
    },
    "mis_seasonal_matsuri_watch": {
      "title": "祭典观看马拉松",
      "description": "在库罗祭季节节日期间观看5个视频。"
    }
  },
  "achievements": {
    "ach_watch_1": {
      "title": "第一朵浪花",
      "description": "观看你的第一个视频。"
    },
    "ach_watch_10": {
      "title": "动画爱好者",
      "description": "总共观看10个视频。"
    },
    "ach_watch_25": {
      "title": "系列马拉松选手",
      "description": "总共观看25个视频。"
    },
    "ach_watch_50": {
      "title": "御宅档案管理员",
      "description": "总共观看50个视频。"
    },
    "ach_min_30": {
      "title": "半小时潜水员",
      "description": "累计观看30分钟。"
    },
    "ach_min_120": {
      "title": "深流航行者",
      "description": "累计观看120分钟。"
    },
    "ach_cmt_1": {
      "title": "第一道涟漪",
      "description": "发表你的第一条评论。"
    },
    "ach_cmt_10": {
      "title": "活跃评论者",
      "description": "发表10条评论。"
    },
    "ach_cmt_30": {
      "title": "传说守护者",
      "description": "发表30条评论。"
    },
    "ach_follow_1": {
      "title": "船员新兵",
      "description": "关注1个频道。"
    },
    "ach_follow_5": {
      "title": "圈子支持者",
      "description": "关注5个频道。"
    },
    "ach_follow_12": {
      "title": "创作者赞助人",
      "description": "关注12个频道。"
    },
    "ach_share_1": {
      "title": "信号弹",
      "description": "分享1个视频。"
    },
    "ach_share_10": {
      "title": "波浪广播员",
      "description": "分享10个视频。"
    },
    "ach_contrib_1": {
      "title": "声音与诗句盟友",
      "description": "有1个社区字幕或配音获得批准。"
    },
    "ach_contrib_5": {
      "title": "大师本地化公会",
      "description": "有5个社区字幕或配音获得批准。"
    },
    "ach_up_1": {
      "title": "首次首映",
      "description": "向工作室上传1个视频。"
    },
    "ach_up_5": {
      "title": "崛起导演",
      "description": "上传5个视频。"
    },
    "ach_up_15": {
      "title": "工作室传奇",
      "description": "上传15个视频。"
    },
    "ach_like_5": {
      "title": "掌声火花",
      "description": "在你的视频上获得5个点赞。"
    },
    "ach_like_25": {
      "title": "人群宠儿",
      "description": "在你的视频上获得25个点赞。"
    },
    "ach_like_100": {
      "title": "备受赞誉的作者",
      "description": "在你的视频上获得100个点赞。"
    },
    "ach_str_3": {
      "title": "稳定潮汐",
      "description": "达到3天签到连击。"
    },
    "ach_str_7": {
      "title": "每周锚点",
      "description": "达到7天签到连击。"
    },
    "ach_str_14": {
      "title": "不间断水流",
      "description": "达到14天签到连击。"
    },
    "ach_str_30": {
      "title": "永恒航行者",
      "description": "达到30天签到连击。"
    },
    "ach_lvl_2": {
      "title": "礁石晋升",
      "description": "达到2级（礁石学者）。"
    },
    "ach_lvl_4": {
      "title": "深渊升华",
      "description": "达到4级（深渊工匠）。"
    },
    "ach_lvl_6": {
      "title": "海洋君主",
      "description": "达到最高6级。"
    },
    "ach_mis_1": {
      "title": "赏金新手",
      "description": "领取1个任务奖励。"
    },
    "ach_mis_10": {
      "title": "任务大师",
      "description": "领取10个任务奖励。"
    },
    "ach_coins_200": {
      "title": "珍珠收集者",
      "description": "获得200个终身虚拟币。"
    },
    "ach_coins_1000": {
      "title": "沉没宝库",
      "description": "获得1000个终身虚拟币。"
    },
    "ach_cos_1": {
      "title": "第一件装饰品",
      "description": "拥有1件来自库罗商店的装饰品。"
    },
    "ach_cos_5": {
      "title": "库罗时尚达人",
      "description": "拥有5件装饰品。"
    },
    "ach_seasonal_sakura_wave": {
      "title": "樱花浪潮使者",
      "description": "在库罗祭：樱花浪潮期间获得的限定徽章。"
    }
  },
  "shopBaseItems": {
    "frame_ocean": {
      "name": "潮汐青色边框",
      "description": "为你的头像打造发光的深海青色边框。"
    },
    "frame_sakura": {
      "name": "樱花花瓣边框",
      "description": "柔和的樱花粉靛蓝渐变头像圆环。"
    },
    "frame_cyber_gold": {
      "name": "太阳君主边框",
      "description": "声望金色赛博光环边框。"
    },
    "frame_aurora": {
      "name": "极光矩阵边框",
      "description": "翡翠和电青色极光闪烁。"
    },
    "theme_obsidian": {
      "name": "黑曜波浪主题",
      "description": "个人资料上清晰的深蓝点缀背景。"
    },
    "theme_sakura_night": {
      "name": "樱花黄昏主题",
      "description": "樱花黄昏卡片点缀。"
    },
    "theme_abyss_neon": {
      "name": "深渊霓虹网格",
      "description": "电水紫地平线辉光。"
    },
    "danmu_neon_glow": {
      "name": "霓虹辉光弹幕",
      "description": "为飞行的弹幕增添清晰的赛博辉光。"
    },
    "danmu_pixel_retro": {
      "name": "像素街机弹幕",
      "description": "锐利的复古街机描边弹幕风格。"
    },
    "danmu_sakura_gradient": {
      "name": "樱花渐变弹幕",
      "description": "双色粉天蓝弹幕书法。"
    },
    "danmu_gold_aurora": {
      "name": "金色极光弹幕",
      "description": "声望十足的璀璨金色弹幕风格。"
    },
    "pack_kuro_party": {
      "name": "库罗派对贴纸包",
      "description": "解锁派对和星光评论贴纸。"
    },
    "pack_sakura_chibi": {
      "name": "樱花Q版贴纸",
      "description": "解锁花朵和安可评论贴纸。"
    },
    "item_streak_freeze": {
      "name": "连击冻结水晶",
      "description": "即使错过1天也能保护你的每日签到连击。"
    }
  },
  "shopCarousel": {
    "mascot_outfit": {
      "title": "定制吉祥物",
      "subtitle": "给塔可穿上115套独特主题服装和表情。",
      "badge": "吉祥物"
    },
    "sticker_pack": {
      "title": "贴纸包",
      "subtitle": "110套富有表现力的贴纸包，用于视频评论区。",
      "badge": "贴纸"
    },
    "consumable": {
      "title": "实用道具",
      "subtitle": "125个连击护盾、经验药水和每日实用道具。",
      "badge": "道具"
    },
    "danmaku_style": {
      "title": "弹幕风格",
      "subtitle": "105种漂浮霓虹、复古和极光弹幕风格。",
      "badge": "弹幕"
    },
    "profile_theme": {
      "title": "个人资料主题",
      "subtitle": "120种氛围感个人资料卡片背景和辉光配色。",
      "badge": "主题"
    },
    "avatar_frame": {
      "title": "头像边框",
      "subtitle": "105种璀璨圆环边框，用于个人资料和排行榜。",
      "badge": "边框"
    }
  },
  "consumableFamilies": {
    "exp_elixir": {
      "name": "经验药水",
      "effect": "加速观看和任务经验获得"
    },
    "coin_magnet": {
      "name": "金币磁铁",
      "effect": "从每日活动中吸引额外虚拟币"
    },
    "streak_charm": {
      "name": "连击护符",
      "effect": "用余烬热度强化签到势头"
    },
    "danmu_boost": {
      "name": "弹幕助推器",
      "effect": "沿视频流激活直播评论可见度"
    },
    "upload_turbo": {
      "name": "创作者涡轮",
      "effect": "在首映中超级加速工作室发布奖励"
    },
    "premiere_pass": {
      "name": "首映门票",
      "effect": "在直播间授予前排首映兴奋感"
    },
    "live_beacon": {
      "name": "舞台信标",
      "effect": "向主持人广播充满活力的直播应援波纹"
    },
    "quest_scroll": {
      "name": "任务卷轴",
      "effect": "解锁每日任务的清晰指引笔记"
    },
    "badge_polish": {
      "name": "徽章抛光",
      "effect": "为展示的个人资料徽章增添仪式光泽"
    },
    "aegis_core": {
      "name": "庇护核心",
      "effect": "缓冲连续港口签到免受延迟影响"
    },
    "echo_amp": {
      "name": "声学放大器",
      "effect": "在收听室内调校原声带清晰度氛围"
    },
    "archive_key": {
      "name": "宝库钥匙",
      "effect": "打开为季节纪念品精选的收藏家宝库"
    },
    "lucky_pearl": {
      "name": "港口珍珠",
      "effect": "在奖励宝箱中散发稀有海洋好运"
    }
  },
  "consumableTiers": {
    "drop": {
      "name": "露珠",
      "duration": "30分钟冲刺"
    },
    "ripple": {
      "name": "涟漪",
      "duration": "1小时会话"
    },
    "tide": {
      "name": "潮汐",
      "duration": "2小时奔跑"
    },
    "pulse": {
      "name": "脉冲",
      "duration": "4小时时段"
    },
    "crest": {
      "name": "波峰",
      "duration": "6小时轮班"
    },
    "surge": {
      "name": "浪涌",
      "duration": "12小时跨度"
    },
    "prism": {
      "name": "棱镜",
      "duration": "一整天"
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
  "consumableDescriptionTemplate": "{effect}在{duration}内提升+{powerPct}%。",
  "danmuFamilies": {
    "laser": {
      "name": "激光青色",
      "phrase": "超同步"
    },
    "hologram": {
      "name": "全息紫罗兰",
      "phrase": "全息舞台"
    },
    "koi": {
      "name": "深红锦鲤",
      "phrase": "节日热门"
    },
    "starburst": {
      "name": "星爆金色",
      "phrase": "安可最高"
    },
    "mech": {
      "name": "机甲平视显示器",
      "phrase": "1号机就绪"
    },
    "frost": {
      "name": "冰川薄荷",
      "phrase": "水晶清澈"
    },
    "tempest": {
      "name": "暴风靛蓝",
      "phrase": "风暴浪涌"
    },
    "ember": {
      "name": "落日余烬",
      "phrase": "燃烧场景"
    },
    "lofi": {
      "name": "卡带低保真",
      "phrase": "惬意 60FPS"
    },
    "prism": {
      "name": "棱镜柠檬",
      "phrase": "完美循环"
    },
    "celestial": {
      "name": "天体玫瑰",
      "phrase": "星光聊天"
    }
  },
  "danmuTreatments": {
    "stream": {
      "name": "溪流",
      "desc": "干净高对比药丸滑动用"
    },
    "surge": {
      "name": "浪涌",
      "desc": "清晰充满活力的边框条纹用"
    },
    "wave": {
      "name": "波浪",
      "desc": "丝滑双色海洋席卷用"
    },
    "dash": {
      "name": "疾驰",
      "desc": "空气动力学速度线轨迹用"
    },
    "burst": {
      "name": "爆发",
      "desc": "璀璨中心绽放徽章用"
    },
    "spark": {
      "name": "火花",
      "desc": "火花边缘直播解说横幅用"
    },
    "ribbon": {
      "name": "缎带",
      "desc": "发光节日缎带书法用"
    },
    "flash": {
      "name": "闪光",
      "desc": "频闪锐利首映高光胶囊用"
    },
    "drift": {
      "name": "漂移",
      "desc": "氛围感影院招牌框架用"
    },
    "echo": {
      "name": "君主回声",
      "desc": "声望双光环广播铭牌用"
    }
  },
  "danmuItemNameTemplate": "{famName} {treatmentName}弹幕",
  "danmuItemDescTemplate": "{treatmentDesc} {famNameLower}光环字体。",
  "stickerUniverses": {
    "harbor": {
      "name": "港口船员",
      "chips": [
        "船长！",
        "启航！",
        "是！"
      ]
    },
    "boba": {
      "name": "抹茶珍珠",
      "chips": [
        "啜饮！",
        "抹茶！",
        "好吃！"
      ]
    },
    "console": {
      "name": "复古街机",
      "chips": [
        "1UP!",
        "连击！",
        "GGWP!"
      ]
    },
    "idol": {
      "name": "安可舞台",
      "chips": [
        "安可！",
        "聚光灯！",
        "太棒了！"
      ]
    },
    "cyber": {
      "name": "向量赛博",
      "chips": [
        "同步！",
        "叮！",
        "加速！"
      ]
    },
    "kotatsu": {
      "name": "冬季暖桌",
      "chips": [
        "舒适！",
        "贴身！",
        "温暖！"
      ]
    },
    "taiko": {
      "name": "祭典太鼓",
      "chips": [
        "咚！",
        "祭典！",
        "嗨起来！"
      ]
    },
    "cosmos": {
      "name": "天文塔可",
      "chips": [
        "轨道！",
        "新星！",
        "曲速！"
      ]
    },
    "atelier": {
      "name": "像素工作室",
      "chips": [
        "速写！",
        "缪斯！",
        "画画！"
      ]
    },
    "dojo": {
      "name": "忍者道场",
      "chips": [
        "敏捷！",
        "疾驰！",
        "专注！"
      ]
    },
    "lofi": {
      "name": "雨天低保真",
      "chips": [
        "惬意！",
        "氛围！",
        "节拍！"
      ]
    },
    "reef": {
      "name": "深渊暗礁",
      "chips": [
        "浪花！",
        "潜水！",
        "珍珠！"
      ]
    }
  },
  "stickerEditions": {
    "set": {
      "name": "表现力套装",
      "editionWords": [
        "快乐",
        "眨眼",
        "你好！"
      ],
      "desc": "解锁动画评论贴片"
    },
    "moods": {
      "name": "每日心情",
      "editionWords": [
        "啜饮",
        "放松",
        "便签"
      ],
      "desc": "受日常观众反应启发的"
    },
    "trio": {
      "name": "Q版三人组",
      "editionWords": [
        "三人组",
        "波浪",
        "可爱"
      ],
      "desc": "可爱的三徽章收藏贴纸"
    },
    "party": {
      "name": "观看派对",
      "editionWords": [
        "爆米花",
        "观看",
        "加入！"
      ],
      "desc": "首映和一起观看应援为特色的"
    },
    "emotes": {
      "name": "直播表情",
      "editionWords": [
        "直播！",
        "聊天",
        "回声"
      ],
      "desc": "清晰的直播聊天风格反应印章"
    },
    "stamps": {
      "name": "工匠印章",
      "editionWords": [
        "印章",
        "封印",
        "墨水"
      ],
      "desc": "风格化的创作者批准徽章"
    },
    "cheers": {
      "name": "应援小队",
      "editionWords": [
        "应援！",
        "波浪",
        "举起"
      ],
      "desc": "高能量粉丝应援贴纸"
    },
    "drops": {
      "name": "安可掉落",
      "editionWords": [
        "掉落！",
        "闪光",
        "安可"
      ],
      "desc": "收藏家安可版评论贴纸"
    },
    "deluxe": {
      "name": "豪华盒子",
      "editionWords": [
        "皇冠",
        "箔",
        "贵宾"
      ],
      "desc": "标志性箔边豪华贴纸套装"
    }
  },
  "stickerItemNameTemplate": "{univName} {edName}",
  "stickerItemDescTemplate": "{edDesc} {univName}合集。",
  "frameSeries": {
    "arcane": {
      "name": "奥秘虹膜",
      "hue": "紫罗兰青色闪烁"
    },
    "solaris": {
      "name": "太阳烈焰",
      "hue": "琥珀猩红火焰"
    },
    "glacier": {
      "name": "冰川霜冻",
      "hue": "水晶冰蓝"
    },
    "blossom": {
      "name": "桃色花朵",
      "hue": "花瓣玫瑰薄雾"
    },
    "jade": {
      "name": "翡翠灯笼",
      "hue": "发光翡翠玉石"
    },
    "nebula": {
      "name": "星云漂移",
      "hue": "宇宙品红靛蓝"
    },
    "voltage": {
      "name": "电压柠檬",
      "hue": "电柠檬青色"
    },
    "crimson": {
      "name": "深红鬼",
      "hue": "红宝石和漆金"
    },
    "coral": {
      "name": "珊瑚泻湖",
      "hue": "暗礁桃青色"
    },
    "prism": {
      "name": "棱镜光谱",
      "hue": "三带光学彩虹"
    },
    "midnight": {
      "name": "月光靛蓝",
      "hue": "午夜蓝宝石潮汐"
    }
  },
  "frameCrafts": {
    "crest": {
      "name": "波峰",
      "desc": "雕刻徽章圆环制成的"
    },
    "orbit": {
      "name": "轨道",
      "desc": "双轨轨道边框分层的"
    },
    "prism": {
      "name": "棱镜",
      "desc": "折射水晶切割边框辐射的"
    },
    "halo": {
      "name": "光环",
      "desc": "柔和扩散发光光环上釉的"
    },
    "vortex": {
      "name": "漩涡",
      "desc": "旋转深流边缘旋转的"
    },
    "filigree": {
      "name": "金丝花纹",
      "desc": "精细工匠金丝花纹镶嵌的"
    },
    "beacon": {
      "name": "信标",
      "desc": "港口灯塔信标圆环脉动的"
    },
    "lattice": {
      "name": "格子",
      "desc": "精密几何格子带编织的"
    },
    "sigil": {
      "name": "印记",
      "desc": "档案管理员奥秘印记圆环封印的"
    },
    "crown": {
      "name": "冠冕",
      "desc": "君主分层冠冕框架锻造的"
    }
  },
  "frameItemNameTemplate": "{seriesName} {craftName}边框",
  "frameItemDescTemplate": "{craftDesc} {hue}。",
  "themeBiomes": {
    "harbor": {
      "name": "月光港口",
      "region": "海岸灯笼码头"
    },
    "kagero": {
      "name": "阳炎舞台",
      "region": "工作室合成器聚光灯"
    },
    "polar": {
      "name": "极地尖塔",
      "region": "北极水晶尖塔"
    },
    "courtyard": {
      "name": "花朵庭院",
      "region": "飘落樱花花瓣"
    },
    "arcade": {
      "name": "天鹅绒街机",
      "region": "复古机柜扫描线"
    },
    "trench": {
      "name": "珊瑚海沟",
      "region": "生物发光暗礁水流"
    },
    "loft": {
      "name": "星光阁楼",
      "region": "午夜屋顶星座"
    },
    "bamboo": {
      "name": "竹雾",
      "region": "宁静翡翠森林薄雾"
    },
    "shibuya": {
      "name": "霓虹十字路口",
      "region": "雨湿赛博十字路口"
    },
    "observatory": {
      "name": "彗星圆顶",
      "region": "玻璃天文地平线"
    },
    "shrine": {
      "name": "深红鸟居",
      "region": "琥珀色节日神社台阶"
    },
    "vault": {
      "name": "黑曜宝库",
      "region": "多面深色玄武岩密室"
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
      "mood": "变幻翡翠天空缎带"
    },
    "horizon": {
      "name": "地平线",
      "mood": "清晰宽屏黎明渐变"
    },
    "mirage": {
      "name": "海市蜃楼",
      "mood": "虹彩蒸汽波薄雾"
    },
    "glow": {
      "name": "脉冲",
      "mood": "有节奏的霓虹轮廓光环"
    },
    "frost": {
      "name": "霜",
      "mood": "结霜蓝宝石冰面光泽"
    },
    "prism": {
      "name": "棱镜",
      "mood": "光谱分裂光折射"
    },
    "eclipse": {
      "name": "日食",
      "mood": "戏剧性日冕边缘"
    },
    "sovereign": {
      "name": "天体",
      "mood": "庄严镀金星光氛围"
    }
  },
  "themeItemNameTemplate": "{biomeName} {moodName}主题",
  "themeItemDescTemplate": "将{region}与{mood}融合的个人资料背景。",
  "checkinDayVisuals": {
    "1": "港口黎明•每周连击的第一步",
    "2": "开阔天空草甸•每日金币和经验加成",
    "3": "北极冰川•第3天金币和经验奖励",
    "4": "棱镜透镜实验室•递增虚拟币奖励",
    "5": "全息交响舞台•创作者和观众经验加成",
    "6": "极光夜地平线•离盛大日一步之遥",
    "7": "海洋极光•盛大奖励+90金币和+100经验"
  },
  "levelTierVisuals": {
    "0": "起始地平线的开阔冲浪水域",
    "1": "与船员一起探索明亮天空",
    "2": "发光几何暗礁建筑",
    "3": "潜入结晶极地海沟深处",
    "4": "深渊全息交响大厅",
    "5": "策展人精密光学星辰大厅",
    "6": "极光下的海洋君主"
  },
  "shopVisualMap": {
    "frame_ocean": "清晰深海青色波峰辉光",
    "frame_sakura": "柔和黄昏花朵圆环",
    "frame_cyber_gold": "精密金色光学光环",
    "frame_aurora": "翡翠极地极光闪烁",
    "theme_obsidian": "深黑曜冰川蓝卡片",
    "theme_sakura_night": "紫罗兰黄昏地平线主题",
    "theme_abyss_neon": "发光深渊几何矩阵",
    "danmu_neon_glow": "全息霓虹弹幕辉光",
    "danmu_pixel_retro": "经典街机描边弹幕风格",
    "danmu_sakura_gradient": "顺滑花朵到天空弹幕书法",
    "danmu_gold_aurora": "极地天空上璀璨金色光环",
    "pack_kuro_party": "评论区欢乐派对贴纸",
    "pack_sakura_chibi": "评论区节日Q版贴纸",
    "outfit_sailor_cap": "准备扬帆穿越开阔水域",
    "outfit_sakura_bow": "秋季花朵缎带造型",
    "outfit_cyber_visor": "来自向量实验室的未来AR光学器件",
    "outfit_oni_mask": "限定库罗祭舞台面具",
    "outfit_crown_aurora": "皇家极光水晶君主皇冠",
    "item_streak_freeze": "保护每日连击的冰川护盾"
  },
  "shopCategoryFallbacks": {
    "avatar_frame": "发光头像边框",
    "profile_theme": "个人资料卡片场景主题",
    "danmaku_style": "直播弹幕文字效果",
    "sticker_pack": "社区评论贴纸包",
    "mascot_outfit": "专属库罗吉祥物配饰",
    "default": "每日进度实用道具"
  }
};

export const enServices = {
  "moods": {
    "chill": {
      "label": "惬意",
      "tagline": "轻松自在的节奏"
    },
    "hype": {
      "label": "嗨",
      "tagline": "高能量行动和动力"
    },
    "focus": {
      "label": "专注",
      "tagline": "深度工作和稳定专注"
    },
    "cozy": {
      "label": "舒适",
      "tagline": "温暖舒适的氛围"
    },
    "emotional": {
      "label": "感性",
      "tagline": "真挚故事和动人情节"
    },
    "funny": {
      "label": "搞笑",
      "tagline": "轻松喜剧和笑声"
    },
    "dark": {
      "label": "黑暗",
      "tagline": "神秘、惊悚和深夜阴谋"
    },
    "educational": {
      "label": "教育",
      "tagline": "见解、科学和深度挖掘"
    }
  },
  "moodPeriods": {
    "morning": "专注的早晨",
    "midday": "正午发现",
    "evening": "晚间放松",
    "night": "深夜"
  },
  "xrayCategories": {
    "character": "角色",
    "voice_actor": "配音演员",
    "music_track": "音乐曲目",
    "location": "地点",
    "冷知识": "冷知识"
  },
  "contrastPresets": {
    "high_contrast_dark": "高对比深色",
    "high_contrast_yellow": "高对比黄色",
    "light_box": "浅色框",
    "default": "默认"
  },
  "duetSupport": {
    "noMediaDevices": "此浏览器未公开相机/麦克风捕获（getUserMedia）。",
    "noMediaRecorder": "此浏览器不支持用于二重唱录制的媒体录制器。",
    "noCaptureStream": "此浏览器不支持用于二重唱合成的canvas.captureStream。"
  },
  "policyAntiHarassment": {
    "blocked": "因为你的账号在该创作者的屏蔽名单上，你无法与该创作者互动。",
    "mentionDisabled": "该用户已启用一键反骚扰，不接收@提及。",
    "oneClickFollowedOnly": "受一键反骚扰保护（仅已关注账号）。",
    "disabledAll": "该用户已在消息设置中禁用此互动。",
    "followedOnly": "仅限该用户关注的账号（反骚扰设置）。"
  },
  "security": {
    "webAuthn": {
      "insecureContext": "WebAuthn通行密钥需要安全的HTTPS或localhost源。",
      "unsupported": "此网页视图或浏览器中不提供WebAuthn。",
      "supported": "此设备支持WebAuthn通行密钥。"
    },
    "appCheck": {
      "configuredLabel": "reCAPTCHA密钥已存在（本地客户端运行时）",
      "localLabel": "仅本地索引数据库模式；无服务器应用检查强制",
      "configuredDetail": "已配置VITE_RECAPTCHA_SITE_KEY，而活动持久化在本地索引数据库中运行，没有远程费尔贝斯服务器强制端点。",
      "localDetail": "黑管以本地索引数据库/网页视图模式运行；费尔贝斯 应用检查令牌在此处不受服务器强制。"
    },
    "checkup": {
      "passwordTitle": "密码凭据",
      "passwordDescHasPwd": "账号密码受PBKDF2 SHA-256保护。",
      "passwordDescGoogle": "账号通过谷歌登录，没有本地密码。",
      "passwordVerified": "已验证",
      "passwordReview": "检查",
      "mfaTitle": "两步验证（TOTP/通行密钥）",
      "mfaDesc": "用6位代码或设备通行密钥保护登录和敏感操作。",
      "statusEnabled": "已启用",
      "statusDisabled": "已禁用",
      "recoveryTitle": "备用恢复代码",
      "recoveryDesc": "以防验证器丢失，请保存一次性备用代码。",
      "recoveryRemaining": "还剩{count}个",
      "sessionsTitle": "活跃会话卫生",
      "sessionsDesc": "撤销超过30天未使用的陈旧或陌生设备。",
      "sessionsClean": "干净",
      "sessionsStale": "{count}个陈旧",
      "appLockTitle": "本地应用锁（PIN）",
      "appLockDesc": "在后台运行或闲置后锁定应用屏幕。"
    }
  },
  "demoChannelTaglines": {
    "demo_ch_1": "开放3D影院、卡通渲染和骨骼绑定",
    "demo_ch_2": "合成器会话、原声音乐和原声表演",
    "demo_ch_3": "4K野生动物、极光和太空纪录片",
    "demo_ch_4": "4K UHD、240 FPS慢动作和精密运动实验室",
    "demo_ch_5": "4K科幻、风景之旅和世界纪录片"
  }
};

export const enAnalytics = {
  "cards": {
    "geography": {
      "title": "地理",
      "subtitle": "按地区划分的观众占比",
      "expandLabel": "查看所有国家/地区",
      "collapseLabel": "显示较少国家/地区",
      "rows": {
        "id": {
          "label": "印度尼西亚"
        },
        "us": {
          "label": "美国"
        },
        "jp": {
          "label": "日本"
        },
        "in": {
          "label": "印度"
        },
        "br": {
          "label": "巴西"
        },
        "de": {
          "label": "德国"
        },
        "other": {
          "label": "其他国家/地区"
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
          "label": "用户指定"
        }
      }
    },
    "traffic_sources": {
      "title": "观众如何找到此频道",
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
      "subtitle": "用于观看你频道的设备",
      "rows": {
        "phone": {
          "label": "手机"
        },
        "laptop": {
          "label": "笔记本电脑"
        },
        "desktop": {
          "label": "台式机"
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
      "title": "热门字幕/隐藏式字幕语言",
      "subtitle": "最常启用的字幕轨道",
      "rows": {
        "cc_en": {
          "label": "英语"
        },
        "cc_id": {
          "label": "印度尼西亚语"
        },
        "cc_jp": {
          "label": "日语"
        },
        "cc_es": {
          "label": "西班牙语"
        },
        "cc_ko": {
          "label": "韩语"
        },
        "cc_pt": {
          "label": "葡萄牙语"
        },
        "cc_cn": {
          "label": "中文"
        },
        "cc_th": {
          "label": "泰语"
        },
        "cc_sa": {
          "label": "阿拉伯语"
        },
        "cc_other": {
          "label": "其他语言"
        }
      }
    },
    "subscriber_watch_time": {
      "title": "关注者观看时长",
      "subtitle": "按关注状态划分的观看时长",
      "rows": {
        "subscribed": {
          "label": "正在关注"
        },
        "not_subscribed": {
          "label": "未关注"
        }
      }
    },
    "returning_vs_new": {
      "title": "回访观众与新观众",
      "subtitle": "忠实观众留存与新触达",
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
      "title": "观众活动",
      "subtitle": "相对每日活动指数（0–100分）",
      "peakBadge": "峰值：星期六（96）",
      "rows": {
        "mon": {
          "label": "星期一",
          "shortLabel": "周一"
        },
        "tue": {
          "label": "星期二",
          "shortLabel": "周二"
        },
        "wed": {
          "label": "星期三",
          "shortLabel": "周三"
        },
        "thu": {
          "label": "星期四",
          "shortLabel": "周四"
        },
        "fri": {
          "label": "星期五",
          "shortLabel": "周五"
        },
        "sat": {
          "label": "星期六",
          "shortLabel": "周六"
        },
        "sun": {
          "label": "星期日",
          "shortLabel": "周日"
        }
      }
    },
    "active_hours": {
      "title": "最活跃观看时段",
      "subtitle": "每4小时时段的相对观看密度指数",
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
          "label": "视窗"
        },
        "ios": {
          "label": "苹果移动系统"
        },
        "macos": {
          "label": "苹果电脑系统"
        },
        "linux": {
          "label": "利努克斯"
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
          "label": "1分钟以下",
          "shortLabel": "<1m"
        },
        "1_3": {
          "label": "1–3分钟",
          "shortLabel": "1-3m"
        },
        "3_5": {
          "label": "3–5分钟",
          "shortLabel": "3-5m"
        },
        "5_10": {
          "label": "5–10分钟",
          "shortLabel": "5-10m"
        },
        "10_20": {
          "label": "10–20分钟",
          "shortLabel": "10-20m"
        },
        "over_20": {
          "label": "20分钟以上",
          "shortLabel": ">20m"
        }
      }
    },
    "viewing_frequency": {
      "title": "观看频率",
      "subtitle": "观众多久回来观看一次",
      "rows": {
        "daily": {
          "label": "每天"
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
      "subtitle": "观众互动行为细分",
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
      "title": "观众位置类型",
      "subtitle": "观众的地理环境",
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
        "lang_en": {
          "label": "英语"
        },
        "lang_id": {
          "label": "印尼语"
        },
        "lang_jp": {
          "label": "日语"
        },
        "lang_es": {
          "label": "西班牙语"
        },
        "lang_ko": {
          "label": "韩语"
        },
        "lang_pt": {
          "label": "葡萄牙语"
        },
        "lang_cn": {
          "label": "中文"
        },
        "lang_th": {
          "label": "泰语"
        },
        "lang_sa": {
          "label": "阿拉伯语"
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

export const enUi = {
  onboardingInterests: {
    Anime: "当季动画",
    Gaming: "游戏与电竞",
    Music: "音乐与日本流行乐",
    VTuber: "虚拟主播",
    Tech: "科技与编程",
    Art: "插画与设计",
    Cosplay: "角色扮演与活动",
    Tutorial: "技巧与教程",
  },
  channelVideoFilters: {
    terbaru: "最新",
    terpopuler: "热门",
    terlama: "最旧",
    publik: "公开",
    tidak_publik: "私密",
  },
  badgeRarityLabels: {
    common: "普通",
    rare: "稀有",
    epic: "史诗",
    legendary: "传说",
    limited: "限定",
  },
  profileMascotAvatars: {
    cheerful: "开朗塔可",
    gamer: "玩家塔可",
    music: "音乐塔可",
    artist: "艺术家塔可",
    idol: "偶像塔可",
    mecha: "机甲塔可",
  },
  settingsFeedbackCategories: {
    other: "通用",
    playback: "播放器与弹幕",
    accessibility: "字幕与界面",
    bug: "错误与崩溃",
    feature: "功能建议",
    safety: "安全与隐私",
  },
  postComposer: {
    vibes: {
      update: "更新",
      sakuga: "作画",
      musik: "音乐",
      diskusi: "讨论",
      bts: "幕后花絮",
    },
    templates: {
      rilis: {
        label: "发布公告",
        text: "最新一集已上线！哪一幕最让你起鸡皮疙瘩？#rilisbaru #anime",
      },
      tanya: {
        label: "问问粉丝",
        text: "你投票给本周最佳时刻或角色是谁？在评论里分享你的想法！#anime",
      },
      sakuga: {
        label: "作画聚焦",
        text: "逐帧解析我们最喜欢的高潮场景。动作细节太不可思议了！#sakuga",
      },
      bts: {
        label: "幕后花絮",
        text: "进入最终渲染前，抢先看本周的制作过程！#behindthescenes",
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
      informational: "信息",
    },
  },
  studioGalleryClips: {
    clip_spring_opener: "黑管横屏影院片头",
    clip_synth_session: "合成器与现场录音室音频会话",
    clip_elephants_reel: "机甲动画与3D渲染合集",
    clip_sakura_concert: "黑祭典之夜亮点",
    clip_glacier_expedition: "海洋与北极探险纪录片",
    clip_vertical_short: "黑管竖屏短视频片段",
    clip_moon_tycho: "第谷月球环形山HD延时摄影",
    clip_fractal_cube: "60FPS分形立方体着色器模拟",
    clip_ocean_splash: "120FPS海浪慢动作",
    clip_short_cosplay: "黑管角色服装预告",
    clip_bbb_nest: "经典晨间动画过场",
    clip_kangaroo_wild: "澳大利亚野生动物与自然片段",
  },
  studioPostingPicks: {
    pick_1: "黑祭典",
    pick_2: "工作室动画片段",
    pick_3: "樱花短视频聚焦",
  },
  studioShortsMode: {
    audioSakuraBeat: "樱花波浪低保真",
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
    av_out_of_sync: "音视频不同步",
    danmu_not_displayed: "弹幕未显示",
    poor_quality: "视频画质差",
  },
  reportReasons: {
    spam: "垃圾或误导性内容",
    copyright: "版权侵权/转载",
    harassment: "仇恨言论或骚扰",
    inappropriate: "成人内容/露骨暴力",
    other: "其他",
  },
  timelineReactions: {
    hype: "嗨翻",
    funny: "搞笑",
    amazed: "惊讶",
    moved: "感动",
    love: "喜欢",
    awesome: "太棒了",
  },
  channelTabs: {
    beranda: "首页",
    video: "视频",
    short: "短视频",
    live: "直播",
    playlist: "播放列表",
    postingan: "帖子",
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
      "60FPS": "60FPS",
      Download: "下载",
      PiP: "PiP",
      Akun: "账号",
    },
    categories: {
      Akun: "账号与主页",
      "Menonton video": "播放与60FPS",
      "Mengunggah video": "创作者工作室",
      Komentar: "评论与弹幕",
      "Keamanan & privasi": "安全与隐私",
      "Masalah teknis": "错误与技术",
      Lainnya: "其他",
    },
    topicSettingsMap: {
      "Pemutaran Video": "播放设置",
      "Aksesibilitas & Tampilan": "无障碍设置",
      "Koleksi & Offline": "下载设置",
      "Notifikasi & Ringkasan": "通知设置",
      "Keamanan & Privasi": "安全与隐私",
      "Anti-Pelecehan & Keselamatan": "评论安全",
      "Manajemen Waktu & Kesejahteraan": "数字健康",
      "Interaksi & Komunitas": "互动设置",
      "Akun & Profil": "账号设置",
      "Langganan & Feed": "动态设置",
      "Studio Kreator": "打开创作者工作室",
      KuroShorts: "打开黑短视频",
      "Bantuan Teknis": "帮助与诊断",
    },
  },
  homeFeedTabs: {
    recommended: "推荐",
    popular: "热门",
    latest: "最新",
    following: "关注",
  },
  memoriesTimezones: {
    "亚洲/雅加达": "雅加达（WIB）",
    "Asia/Makassar": "望加锡（WITA）",
    "Asia/Jayapura": "查亚普拉（WIT）",
    "Asia/Singapore": "新加坡（SGT）",
    "Asia/Tokyo": "东京（JST）",
    "America/Los_Angeles": "洛杉矶（PT）",
    "America/New_York": "纽约（ET）",
    "Europe/London": "伦敦（UK）",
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
    watching: "在看",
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
      avatar_frame: "相框",
      profile_theme: "主题",
      danmaku_style: "弹幕",
      sticker_pack: "贴纸",
      consumable: "消耗品",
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
      surprised: "惊讶",
      scared: "害怕",
      sleeping: "困倦",
      "thumbs-up": "点赞",
      costume: "默认",
    },
    frameBackdrops: {
      void: "暗色",
      ocean: "海洋",
      sakura: "樱花",
    },
  },
  shortsFeedbackIssues: {
    stutter: "视频卡顿/缓冲",
    audioSync: "音频不同步",
    blurry: "视频画质模糊",
    subtitles: "字幕不匹配",
    buttons: "按钮无响应",
    layout: "屏幕布局问题",
  },
} as const;

export const enSeed = {
  notifications: {
    n1: {
      author: "卡格罗·伦德沃克斯",
      title: "卡格罗·伦德沃克斯",
      message: "已上传：Big Buck Bunny 4K 60fps——布兰德开源动画电影。",
      timeAgo: "16小时前",
    },
    n2: {
      author: "维克托·奥普蒂克实验室",
      title: "维克托·奥普蒂克实验室",
      message: "已上传：快速动作测试240 FPS与原生120 FPS基准。",
      timeAgo: "5小时前",
    },
    n3: {
      author: "为你推荐",
      title: "为你推荐",
      message: "极光延时摄影——北极光绿色天空1080p",
      timeAgo: "35分钟前",
    },
    n4: {
      author: "为你推荐",
      title: "为你推荐",
      message: "Hyperbubble——为圣诞节打造的合成器[官方音乐视频 HD]",
      timeAgo: "7小时前",
    },
    n5: {
      author: "你收到6个点赞",
      title: "你收到6个点赞",
      message: "\"60 FPS动画细节超级清晰！\"（来自Big Buck Bunny 4K）",
      timeAgo: "2小时前",
    },
    n6: {
      author: "黑管系统",
      title: "黑管更新v1.1.7",
      message: "4K与240 FPS视频目录及多窗口支持现已启用！",
      timeAgo: "4小时前",
    },
    n7: {
      author: "娜迪亚·基拉娜",
      title: "娜迪亚·基拉娜",
      message: "回复了你的评论：\"完全同意，春季森林场景太美了！\"",
      timeAgo: "1天前",
    },
    n8: {
      author: "巴加斯·普拉科索",
      title: "巴加斯·普拉科索",
      message: "在评论中提到了你：\"@takokuro 快看这个240 FPS演示\"",
      timeAgo: "2天前",
    },
    welcome: {
      senderName: "黑管系统",
      title: "欢迎来到黑管！",
      message: "你的创作者账号已就绪。探索主页功能、数据分析和上传，发布你的最佳作品。",
    },
  },
  simulatedNotifications: {
    justNow: "刚刚",
    uploadSintel: "已上传：Sintel 1080p布兰德开源电影评测！",
    mentionFractal: "在评论中提到了你：\"@takokuro 快看这个新的4K 50fps分形！\"",
    premiereWildlife: "开始4K 60FPS首映：世界野生动物纪录片",
    likedSynth: "点赞了你的评论：\"Hyperbubble模拟合成器声音太棒了\"",
  },
  relativeTime: {
    justNow: "刚刚",
    yesterday: "昨天",
    lastWeek: "上周",
    lastMonth: "上个月",
    today: "今天",
    secondsAgo: "{count}秒前",
    minutesAgo: "{count}分钟前",
    hoursAgo: "{count}小时前",
    daysAgo: "{count}天前",
    weeksAgo: "{count}周前",
    monthsAgo: "{count}个月前",
    yearsAgo: "{count}年前",
  },
  notificationDigest: {
    forYou: "为你推荐",
    receivedLikes: "你收到{count}个点赞",
    dailyDigest: "每日摘要",
    weeklyDigest: "每周摘要",
    digestSummary: "摘要汇总",
    digestSuffix: "摘要",
    digestCount: "{cadence}摘要：{count}条更新",
    updatesFromChannels: "{channels}个频道有{count}条更新（{cadence}）。",
    noNewUpdates: "{cadence}摘要没有新更新（{period}）。",
    uploadedPrefix: "已上传：",
    mentionedPrefix: "在评论中提到了你：",
    repliedPrefix: "回复了你的评论：",
    likedPrefix: "点赞了你的评论：",
    premierePrefix: "开始4K 60FPS首映：",
    summaryUpdates: "本摘要中有{count}条更新。",
  },
  eqPresets: {
    flat: "平坦",
    anime_ost: "动画原声音乐",
    anime_vocals: "动画人声",
    voice: "人声增强",
    bass_boost: "低音增强",
    concert: "音乐会",
    night: "夜间模式",
  },
  shortcutActions: {
    play_pause: "播放/暂停",
    seek_back: "向后快退",
    seek_forward: "向前快进",
    mute: "静音",
    fullscreen: "全屏",
    theater: "剧场模式",
    captions: "字幕",
    danmaku: "弹幕开关",
    pip: "画中画",
    volume_up: "音量增大",
    volume_down: "音量减小",
    help: "键盘快捷键",
  },
  helpCategories: {
    Semua: "全部",
    "Aksesibilitas & Tampilan": "无障碍与显示",
    "Akun & Profil": "账号与主页",
    "Anti-Pelecehan & Keselamatan": "反骚扰与安全",
    "Bantuan Teknis": "技术支持",
    "Interaksi & Komunitas": "互动与社区",
    "Keamanan & Privasi": "安全与隐私",
    Klip: "片段",
    "Klip, Catatan & X-Ray": "片段、笔记与X射线",
    "Koleksi & Offline": "库与离线",
    KuroShorts: "黑短视频",
    "Langganan & Feed": "订阅与动态",
    "Manajemen Waktu & Kesejahteraan": "时间管理与健康",
    "Memulai & Navigasi": "入门与导航",
    "Mode Belajar": "学习模式",
    "Mode Belajar, Seri & Circle": "学习模式、剧集与圈子",
    "My KuroCoin & Monetisasi": "我的黑币与变现",
    "Notifikasi & Ringkasan": "通知与摘要",
    "Pemutaran Video": "视频播放",
    "Pencarian & Personalisasi": "搜索与个性化",
    "Studio Kreator": "创作者工作室",
  },
  seedUsers: {
    adminBio: "官方黑管平台管理员。负责社区安全与稳定。",
    creatorBio: "官方黑管创作者频道。每周六发布优质内容！",
    modBio: "黑管社区版主。",
    viewerBio: "铁杆动画迷与忠实的黑管观众。",
  },
  demoSeed: {
    deletingProgress: "正在从{collection}中删除演示文档……",
    deletingMediaProgress: "正在清理存储/演示/中的媒体文件……",
    deletingDone: "完成！已删除{deletedDocs}个文档和{deletedFiles}个/演示/文件。",
    chapterIntro: "开场与介绍",
    chapterMain: "主场景",
    chapterOutro: "总结与结尾",
    danmakuSmooth: "原生{quality}•{fps} FPS流超流畅！",
    danmakuSync: "音频与画面完美同步！",
    pinnedComment: "官方开源许可{quality}（{fps} FPS）流——立即流畅播放！",
    demoGenerationAborted: "演示数据生成已取消。",
    preparingUsers: "正在准备演示观众账号{index}/{total}：{name}",
    preparingChannels: "正在准备演示频道{index}/{total}：{name}",
    preparingVideos: "正在准备视频{index}/{total}：{title}……",
    preparingShorts: "正在准备短视频{index}/{total}：{title}……",
    preparingBanners: "正在准备精选横幅与演示播放列表……",
    fillDone: "完成！{videos}个16:9开源视频与{shorts}个短视频已可观看。",
    playlistTitle: "无版权视频合集：4K 60fps、240fps与动画",
    playlistDesc: "精选播放列表，包含开源布兰德4K电影、240 FPS动作基准、CC-BY 音乐视频与自然探索。",
    banners: {
      b1Title: "Big Buck Bunny 4K 60fps——CC-BY开源电影",
      b1Subtitle: "以超高清4K 60 FPS或省流360p观看布兰德基金会3D动画。",
      b2Title: "音乐区：Hyperbubble合成器音乐视频与CC-BY演出",
      b2Subtitle: "以清晰音质欣赏官方知识共享模拟合成器音乐视频。",
      b3Title: "240 FPS动作实验室与4K世界风光",
      b3Subtitle: "用原生240 FPS流、4K 50 FPS分形和全高清极光测试播放器。",
    },
  },
  demoVtt: {
    welcome: "欢迎来到黑管：{title}",
    opening: "开场序列，画面构图清晰，音频均衡。",
    mainScene: "正在呈现与播放准确同步的主场景。",
    motionClarity: "请注意动作清晰度、色彩分级和流畅的场景切换。",
    adaptivePlayback: "自适应播放让字幕与每个时间戳紧密对齐。",
    switchTracks: "随时从字幕菜单切换演示轨道或人工智能翻译。",
    closing: "正在接近结尾部分和总结亮点。",
    thanks: "感谢你在黑管观看{title}。",
  },
  stage11Seed: {
    serAzureSynopsis: "一位赛博朋克海洋探险家穿越沉没的塔楼废墟，找回丢失的世界记忆碎片。",
    serSakuraSynopsis: "一部音乐动画剧集，讲述一对电子合成器制作人组合将传统旋律与现代节拍融合的故事。",
    ssnAzure1Synopsis: "开始下降到第一个深渊区。",
    ssnAzure2Synopsis: "在8000米深的塔楼核心处的对决。",
    epAz101Title: "蓝色海洋之门",
    epAz101Synopsis: "黑解开第一座海洋塔楼的封印，发现神秘的人声信号。",
    epAz102Title: "玻璃走廊的回声",
    epAz102Synopsis: "与水下走廊守护者的首次相遇。",
    epAz201Title: "霓虹反应堆的觉醒",
    epAz201Synopsis: "带着新的导航系统和双重挑战进入第二季。",
    epSk101Title: "涩谷的第一音符",
    epSk101Synopsis: "黄昏屋顶舞台的首演。",
    relAzEp3Title: "深海电流交响曲",
    relSkEp2Title: "春夜共鸣",
    relAzEp4Title: "海沟尽头的光",
    reqJaNote: "需要带开场对白时间轴的完整日语字幕。",
    reqIdNote: "为第2集设定旁白制作印尼语配音。",
    ievDecisionTitle: "蔚蓝塔楼十字路口",
    ievDecisionPrompt: "为下一场景选择潜水路线：",
    ievChoiceKoridor: "进入玻璃走廊（0:14）",
    ievChoiceReaktor: "潜入霓虹反应堆（0:02）",
    ievQuizTitle: "海洋知识测验",
    ievQuizPrompt: "深蔚蓝塔楼内部的主要能源是什么？",
    ievQuizExplanation: "蓝色共振核心维持深海压力稳定。",
    ievQuizChoiceA: "蓝色共振核心",
    ievQuizChoiceB: "红色火山晶体",
    ievQuizChoiceC: "南方云涡轮",
  },
  communityDemoPosts: [
    {
      id: "demo_c1",
      text: "第02集\"星光之旅\"幕后：落日天空配色和霓虹辉光灯光现已进入最终合成。感谢大家的耐心等待！",
      createdAt: "2小时前",
      likes: 428,
      commentsCount: 36,
      imageUrl: "./thumbnails/demo_vid_01.jpg",
      sampleReplies: [
        {
          id: "r1",
          author: "伦吉动画",
          text: "灯光渐变看起来栩栩如生！迫不及待等它发布。",
          time: "1小时前",
        },
        {
          id: "r2",
          author: "米卡_频道",
          text: "合成团队也会有幕后解析吗？",
          time: "42分钟前",
        },
      ],
    },
    {
      id: "demo_c2",
      text: "帮我们选出黑管的月末特别节目！获胜选项下周将直接与工作室团队投入制作。",
      createdAt: "1天前",
      likes: 612,
      commentsCount: 84,
      pollOptions: [
        { id: "opt1", label: "Cyber Sakura——原声混音音乐视频", votes: 540 },
        { id: "opt2", label: "与动画团队的直播问答", votes: 315 },
        { id: "opt3", label: "3D角色绑定解析", votes: 185 },
      ],
      sampleReplies: [
        {
          id: "r3",
          author: "凯托节拍",
          text: "投票给原声混音音乐视频了！原曲我一直在循环播放。",
          time: "18小时前",
        },
      ],
    },
    {
      id: "demo_c3",
      text: "\"Neo Tokyo Dream\"的背景配乐和片头主题档案现已以母带音质直接在频道播放列表中提供。",
      createdAt: "4天前",
      likes: 319,
      commentsCount: 27,
      imageUrl: "./thumbnails/demo_vid_08.jpg",
      sampleReplies: [
        {
          id: "r4",
          author: "索拉合成",
          text: "用耳机听，低音母带和氛围垫音清澈透亮。",
          time: "3天前",
        },
      ],
    },
    {
      id: "demo_c4",
      text: "和社区一起突破了1000名关注者！每条评论、反馈和支持都激励我们坚持独立动画品质。",
      createdAt: "1周前",
      likes: 894,
      commentsCount: 112,
      sampleReplies: [
        {
          id: "r5",
          author: "花那_艺术",
          text: "恭喜达成里程碑！请继续为动画社区创作。",
          time: "5天前",
        },
      ],
    },
    {
      id: "demo_c5",
      text: "我们正在为经典剧集档案准备新的多语言字幕支持。请在下方留下你想要的语言或术语表修正。",
      createdAt: "2周前",
      likes: 245,
      commentsCount: 63,
      imageUrl: "./thumbnails/demo_vid_09.jpg",
      sampleReplies: [
        {
          id: "r6",
          author: "夏目_字幕",
          text: "印尼语和日语双语字幕对学习超级有帮助！",
          time: "1周前",
        },
      ],
    },
  ],
  calendar: {
    daysEn: ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"],
    daysShortEn: ["周日", "周一", "周二", "周三", "周四", "周五", "周六"],
    monthsEn: [
      "1月",
      "2月",
      "3月",
      "4月",
      "5月",
      "6月",
      "7月",
      "8月",
      "9月",
      "10月",
      "11月",
      "12月",
    ],
  },
  takoCompanion: {
    petQuotesEn: [
      "嘿嘿嘿~好痒！(⁄ ⁄•⁄ω⁄•⁄ ⁄)",
      "黑爱你！♡ ( ˶ˆᗜˆ˵ ) ♡",
      "谢谢你摸我！( ˶ˆᗜˆ˵ )ﾉ",
    ],
    moodNamesEn: {
      happy: "开心！(≧▽≦)♡",
      sad: "难过……(╥﹏╥)",
      scared: "吓到了！(⊙д⊙)",
      angry: "生气！(ง •̀_•́)ง",
      jealous: "嫉妒！(¬_¬')",
      love: "充满爱！ᥫ᭡(˶ᵔ ᵕ ᵔ˶)",
      excited: "超级兴奋！ヽ(>∀<☆)ノ",
      winking: "眨眼！(｡•̀ᴗ-)✧",
      thinking: "在想动画……(￣ω￣;)",
      "thumbs-up": "太棒了！(๑˃ᴗ˂)ﻭ",
    },
  },
  studioShorts: {
    effectLabelsEn: ["无特效", "黑平视显示器", "樱花相框", "工作室暗角"],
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
  welcomeUser: "欢迎，{username}",
  videosAvailable: "{count}个视频可用",
  downloadedFile: "已下载{fileName}",
  externalLinkWarning: "你正在离开{brand}，前往第三方网站。在输入个人信息或密码之前，请确认你信任该域名。",
  channelNoVideosInCategory: "在\"{category}\"类别中没有找到视频。",
  memoriesWatchedYearsAgoOne: "{channelName}•{yearsAgo}年前观看",
  memoriesWatchedYearsAgoOther: "{channelName}•{yearsAgo}年前观看",
  memoriesYearsAgoGroupOne: "{yearsAgo}年前（{year}）",
  memoriesYearsAgoGroupOther: "{yearsAgo}年前（{year}）",
  memoriesYearsAgoHeaderOne: "{yearsAgo}年前•{year}",
  memoriesYearsAgoHeaderOther: "{yearsAgo}年前•{year}",
  memoriesItemCountOne: "{count}条回忆",
  memoriesItemCountOther: "{count}条回忆",
  wantTo: "想{resolvedAction}吗？",
  stepOf3AccountPersonalization: "第{step}步，共3步：账号个性化",
  copiedToClipboard: "{label}已复制到剪贴板",
  views: "{formattedViews}次观看",
  followers: "{formattedSubs}位关注者",
  posts: "{channelTitle}帖子",
  postsBy: "{channelTitle}的帖子",
  voted: "已投票：{label}",
  inviteCodeCopied: "邀请码{inviteCode}已复制！",
  approved: "{displayName}已通过。",
  roleChangedTo: "角色已更改为{nextRole}。",
  feedUrlCopied: "{format}动态链接已复制",
  xmlFileDownloaded: "{format} XML文件已下载",
  subscribeRssOrAtomFor: "为{targetTitle}订阅RSS或Atom",
  rssAtomFeed: "RSS与Atom动态{targetTitle}",
  totalPublicItems: "公开项目总数：{totalItems}",
  xmlPreview: "XML预览（{format}）",
  downloadXml: "下载.{format}.xml",
  opmlImportFollowedDuplicateFailed: "OPML导入：已关注+{subscribedCount}，重复{duplicateCount}，失败{failedCount}",
  xxeAntiSsrfValidationActiveMax: "XXE与anti-SSRF验证已启用•每次导入最多{value1}个大纲",
  extraOutlinesExceededTheLimitAnd: "{truncatedCount}个额外大纲超出{maxLimit}上限，已跳过。",
  confirmImportChannels: "确认导入（{readyCount}个频道）",
  importResultSucceededDuplicateFailed: "导入结果：成功{subscribedCount}•重复{duplicateCount}•失败{failedCount}",
  retryFailedItems: "重试{retryableFailedItemsCount}个失败项目",
  guides: "{helpTopicsCount}篇指南",
  searchFromHelpGuidesEG: "从{helpTopicsCount}篇帮助指南中搜索（例如4K、字幕、账号、下载）……",
  tryChangingYourSearchKeywordOr: "尝试更换搜索关键词，或从{helpTopicsCount}个可用主题中选择其他类别。",
  showAll: "全部显示（{helpTopicsCount}）",
  steps: "{stepsCount}个步骤",
  loadMoreRemaining: "加载更多（还剩{visibleCount}个）",
  kidsProfileCreated: "儿童主页\"{kidsName}\"已创建！",
  uploading: "正在上传{bannerProgress}%",
  links: "{linksCount}个链接",
  swappedWith: "已将\"{keyName}\"与\"{conflictLabel}\"互换。",
  shortcutUpdatedTo: "快捷键已更新为\"{keyName}\"",
  lowContrast1451: "对比度低（{contrast}:1 < 4.5:1 WCAG AA）。",
  securityScore100: "安全评分：{score}/100",
  activeSessions: "活跃会话（{sessionsCount}）",
  youCanChangeYourNicknameAgain: "你可以在{cooldownDaysLeft}天后再次更改昵称。",
  cooldownNoteD: "冷却提示：{cooldownDaysLeft}天",
  saveDateOfBirthAs: "将出生日期保存为\"{value1}\"吗？",
  avgMinDaily: "日均{avgMinutes}分钟",
  everyMin: "每{breakIntervalMinutes}分钟",
  getAllYourNotificationsAsA: "在{value1}将所有通知以每日摘要形式接收。点按以自定义送达时间。",
  silenceNotificationsDuringTapToCustomize: "在{value1}–{value2}期间静音通知。点按以自定义时间。",
  currentBrowserPermission: "当前浏览器权限：{notifPerm}",
  browserNotificationPermission: "浏览器通知权限：{res}",
  cleared: "已清除{value1}",
  thisClearsTemporaryThumbnailsSearchCache: "这会清除临时缩略图、搜索缓存和运行时缓存（约{value1}）。你保存的离线下载和账号登录保持不变。",
  effectiveCapP: "有效上限：{effectiveRes}p",
  removeDownloadedVideoSFromThis: "要从此设备删除{count}个已下载视频（{value2}）吗？在线书签和播放列表保持不变。",
  feedbackReceivedRefThankYouFor: "已收到反馈（编号：{feedbackSubmittedRef}）。感谢你帮助改进黑管！",
  updated: "已更新{name}",
  muted: "已静音{authorName}。",
  blocked: "已屏蔽{authorName}。",
  postIn: "在{circleName}发布",
  imageAttachments9: "图片附件（{totalImages}/9）",
  pollOptions5: "投票选项（{pollOptionsCount}/5）",
  option: "选项{value1}",
  attachScene: "附加场景{value1}",
  scene: "场景{value1}",
  startAt: "从{formattedTs}开始",
  experimentStatusUpdated: "实验状态已更新（{action}）。",
  passedWithNoCriticalIssuesWarning: "通过，无严重问题（{warning}个警告）",
  aspectResolutionContrastHeuristicsOverlapCps: "宽高比/分辨率/对比度启发式+重叠与{subtitleMaxCpsWarn} CPS上限",
  contributionApprovedAddedAsAnOfficial: "贡献\"{label}\"已批准并添加为官方音轨！（{contributorName}+50经验值）",
  xRayCardApprovedPublished: "X射线卡片\"{title}\"已批准并发布。",
  editDetails: "编辑详情{title}",
  play: "播放{title}",
  searchLanguagesEnglishIndonesian: "搜索{WORLD_LANGUAGESCount}+种语言（英语、印尼语、日本語、العربية……）",
  close: "关闭{title}",
  videos: "{value1}个视频",
  originalVideoLanguageLanguages: "原视频语言（{WORLD_LANGUAGESCount}+种语言）",
  lyrics: "歌词（{value1}）",
  dubbing: "{value1}配音",
  version: "{value1}版本",
  supports1UpToGlobalLanguages: "支持超过1种至{WORLD_LANGUAGESCount}+种全球语言",
  lyrics_2: "歌词（{lyricsCount}）",
  languages: "{WORLD_LANGUAGESCount}+种语言",
  captionValidationCuesMaxChSec: "字幕验证：{cuesCount}条提示•最高{maxCps}字/秒",
  orAutoGenerateAiSubtitlesIn: "或用以下{WORLD_LANGUAGESCount}+种语言中的任意一种自动生成人工智能字幕：",
  generateAiSubtitles: "生成人工智能字幕（{value1}）",
  lines: "{linesCount}行",
  previewS: "在{value1}秒处预览",
  tipUploadRepeatedlyToAddUp: "提示：重复上传以添加至{WORLD_LANGUAGESCount}+种语言，或一次选择多个文件（后缀如",
  tipAddVideoVersionsInUp: "提示：添加最多{WORLD_LANGUAGESCount}+种语言的视频版本，或一次上传多个文件。",
  attachedTracks: "已附加音轨（{tracksCount}）",
  deleteTrack: "删除音轨{label}",
  uploadThumbnailsForUpToViewer: "为最多{WORLD_LANGUAGESCount}+种观众语言上传缩略图（可选）",
  uploadYourOwnCustomThumbnailImages: "按语言上传你自己的自定义缩略图（最多{WORLD_LANGUAGESCount}+种全球语言）。动态与播放器中的缩略图会自动匹配观众的应用或设备语言。",
  addLanguageThumbnailAttached: "添加语言缩略图（已附加{entriesCount}个）",
  replaceThumbnailImage: "替换缩略图（{selectedLang}）",
  thumbnailTranslations: "缩略图翻译（{entriesCount}）",
  replaceImage: "替换{langCode}图片",
  deleteThumbnailTranslation: "删除缩略图翻译{langCode}",
  noActiveWebhookIsSubscribedTo: "没有活跃网络钩子订阅{eventType}。",
  webhookSDelivered: "已送达{delivered}个网络钩子。",
  uploading_2: "正在上传{value1}%……",
  isLiveNow: "{hostName}正在直播！",
  visibilityUpdatedForVideos: "{selectedIdsCount}个视频的可见性已更新",
  zoneUpdatedForVideos: "{selectedIdsCount}个视频的分区已更新",
  videosDeleted: "已删除{selectedIdsCount}个视频",
  select: "选择{title}",
  deleteText: "删除{title}",
  commentsOnYourVideos: "你视频的评论（{commentsCount}）",
  danmakuOnYourVideos: "你视频的弹幕（{danmakuListCount}）",
  yourPlaylists: "你的播放列表（{playlistsCount}）",
  deletePlaylist: "删除播放列表{title}",
  communityPosts: "社区帖子（{postsCount}）",
  seriesCreated: "剧集\"{title}\"已创建！",
  seasonAdded: "已添加第{nextNum}季！",
  seasonTitle: "第{value1}季标题",
  remixFrom: "来自{value1}的混音{title}{value3}",
  audioSpeedX: "音频：{selectedAudioTitle}（{artist}）•速度{speedMultiplier}倍",
  remixOf: "{title}的混音",
  shortsDurationSeconds15To180: "短视频时长{durationLimitSec}秒（15至180秒）",
  uploadIsReadyToEditDetails: "上传\"{title}\"已可编辑详情",
  uploadSPausedTapResumeTo: "{interruptedCount}个上传已暂停。点按继续以继续保存的片段。",
  languageThumbnailReadyToSave: "语言缩略图（{langCode}）已可保存",
  languageThumbnailsReadyToSave: "{addedCount}个语言缩略图已可保存",
  thumbnailTranslationRemoved: "缩略图翻译（{langCode}）已移除",
  playlistCreated: "播放列表\"{title}\"已创建",
  trackAdded: "已添加{type}音轨\"{label}\"",
  lyricsTrackSaved: "歌词音轨\"{label}\"已保存！",
  audioDescription: "音频描述{langDisplay}",
  signLanguage: "手语{langDisplay}",
  multiLanguageTracksAdded: "已添加{createdListCount}个多语言{type}音轨",
  aiSubtitlesGenerated: "人工智能字幕（{label}）已生成",
  more: "{value1}（另有{value2}个）",
  tags: "标签（{parsedTagCount}）",
  mentioning: "正在提及{value1}",
  sponsoredBy: "由{paidPromotionBrand}赞助",
  multiLanguage: "多语言（{WORLD_LANGUAGESCount}+）",
  subtitles: "{subtitleTracksListCount}个字幕（{value2}）",
  tracks: "{audioTracksListCount}个音轨（{value2}）",
  videos_2: "{videoTracksListCount}个视频（{value2}）",
  languages_2: "{localizedLangCodesCount}种语言（{value2}）",
  chapters: "{chaptersCount}个章节•{title}",
  cardsEndScreens: "{videoCardsCount}张卡片•{endScreensCount}个片尾画面",
  criticalIssuesBlockingPublish: "{criticalCount}个严重问题阻止发布",
  warnings: "{warningCount}个警告{value2}",
  cardPublishedToXRay: "卡片\"{title}\"已发布到X射线！",
  endSecondsMaxS: "结束（秒，最多{value1}秒）",
  activeChapters: "活跃章节（{mergedChaptersCount}）",
  communitySuggestions: "社区建议（{pendingOrOtherCount}）",
  playlistCreatedVideoSaved: "播放列表\"{title}\"已创建，视频已保存！",
  scanWithAPhoneCameraTo: "用手机相机扫描以直接打开视频{value1}。",
  sendReaction: "发送{label}反应",
  capacityParticipantsMinToTalk: "容量{previewCount}/{VOICE_ROOM_MAX_PEERS}人（至少{VOICE_ROOM_MIN_PEERS}人才能交流）",
  microphone: "麦克风{value1}",
  waitingForOtherParticipantsToJoin: "等待其他参与者加入（活跃通话至少需要{VOICE_ROOM_MIN_PEERS}人）。",
  doneDemoVideosShortsCreated: "完成！已创建{createdVideos}个演示视频与{createdShorts}个短视频。",
  demoDocsFilesDeleted: "已删除{deletedDocs}个演示文档与{deletedFiles}个文件。",
  feedbackStatusUpdatedTo: "反馈状态已更新为\"{nextStatus}\"。",
  videoPublished: "视频\"{title}\"已发布！",
  olderDemoVideosDetectedPress: "检测到{demoStatus}个较旧的演示视频。请按",
  filterShopItems: "筛选{gShopItemsCount}个商店商品……",
  unfollowed: "已取消关注{channelTitleText}",
  following: "正在关注{channelTitleText}",
  playing: "正在播放：{title}",
  playingShort: "正在播放短视频：{title}",
  videoDownloadedPToOfflineLibrary: "视频已下载（{effectivePx}p）到离线库！",
  membersOwner: "{membersCount}位成员•#{topicTag}•所有者：{ownerName}",
  shareAPostIn: "在{name}分享帖子……",
  writeAMessageSlowModeS: "写消息（慢速模式{slowModeSec}秒）……",
  roomCreated: "房间#{name}已创建！",
  circleCreated: "圈子\"{name}\"已创建！",
  membersPosts: "{membersCount}位成员•{postsCount}个帖子•#{topicTag}",
  likeClip: "点赞片段{title}",
  shareClip: "分享片段{title}",
  deleteClip: "删除片段{title}",
  removedFromOfflineStorage: "\"{title}\"已从离线存储中移除",
  playingAllOfflineVideosVideos: "正在播放所有离线视频（{filteredVideosCount}个视频）",
  offlineSuggestionsMatchingYourQualityPreference: "符合你画质偏好的离线推荐（{effectiveDownloadPx}p）",
  allOfflineVideosWillBeRemoved: "将从此设备的本地存储中移除所有{videosCount}个离线视频（{totalUsedFormatted}）。",
  noTopicsMatchedTryAnotherKeyword: "没有与\"{searchQuery}\"匹配的主题。尝试其他关键词，浏览所有指南，或使用下方的联系表单。",
  browseAllTopics: "浏览所有主题（{helpTopicsCount}）",
  browseAllKurotubeHelpGuides: "浏览所有{helpTopicsCount}个黑管帮助指南",
  exploreFullscreenDirectoryWithCategoryFilters: "使用{helpCategoriesCount}个类别筛选和即时搜索探索全屏目录",
  reportSavedRefThankYou: "举报已保存（编号：{submittedTicketRef}）。谢谢！",
  guideSteps: "{stepsCount}个指南步骤",
  step: "第{step}步：{title}",
  relatedTopicsIn: "{value1}中的相关主题",
  noNonDemoActivityHistoryYet: "{year}尚无非演示活动记录。观看原创上传视频、创建片段或保存笔记，即可自动填充你的黑管年度回顾。",
  versionUpdated: "版本{value1}•已更新{value2}",
  memoriesFromPastYearS: "过去{groupsCount}年的{totalItems}条回忆",
  noMemoriesForYet: "尚无{monthDayLabel}的回忆",
  noMemoriesInThisCategoryFor: "此类别中尚无{monthDayLabel}的回忆。",
  memoryCardPreview: "回忆卡片预览{year}",
  blocked_2: "已屏蔽{name}。",
  notificationsFromMuted: "\"{author}\"的通知已静音",
  channelRuleForUpdated: "针对{author}的频道规则已更新。",
  noNotificationsFoundFor: "没有找到\"{searchKeyword}\"的通知。",
  muteNotifications: "静音{author}的通知",
  hiddenVideos: "隐藏视频（{vaultVideoIdsCount}）",
  hiddenPlaylists: "隐藏播放列表（{vaultPlaylistIdsCount}）",
  backTo: "返回{backLabel}",
  duetFrom: "来自{originalChannelName}的合拍",
  comments: "评论（{commentsCount}）",
  maximumSourceResolution: "最高源分辨率（{sourceWidth}×{sourceHeight}）",
  selectVideoFor: "为{label}选择视频",
  pause: "暂停{label}",
  unmute: "取消静音{label}",
  speed: "速度{label}",
  mascotAnimation: "吉祥物动画{value1}",
  expressionSelected: "已选择表情：{expr}",
  postsDiscussingThisTopic: "{postsCount}个帖子正在讨论此主题",
  noPostsYetFor: "尚无#{cleanTag}的帖子",
  beTheFirstToStartA: "成为第一个用#{cleanTag}发起讨论的人。",
  limitM: "上限{dailyLimitMinutes}分钟",
  dailyLimitOfMinutesReachedToday: "今天已达到每日{dailyLimitMinutes}分钟上限。建议休息一下。",
  gentleReminderAfterExceedingDailyDuration: "超过每日时长（{dailyLimitMinutes}分钟）后的温和提醒",
  kuroBreakReminderMin: "黑休息提醒（{breakIntervalMinutes}分钟）",
  switchedTo: "已切换到@{username}（{role}）",
  role: "角色@{username} -> {newRole}",
  deleteDocument: "要删除文档{path}吗？",
  collectionIsEmpty: "合集\"{activeCollection}\"为空。",
  inbox: "收件箱（{emailsCount}）",
  invalidTimestampOnLine: "行\"{line}\"上有无效时间戳。",
  linesExceedTheReadingSpeedThreshold: "{fastCuesCount}行超过阅读速度阈值{maxCpsThreshold}字/秒（最高{maxCps}字/秒）。",
  aRequestForThisVideoAlready: "此视频的{type}请求（{cleanLang}）已在看板上。",
  thisRequestIsCurrentlyBeingWorked: "此请求目前正由{value1}处理。",
  requestTimedOutAfterMs: "请求在{timeoutMs}ms后超时",
  attemptLimitReachedDeliveryMovedTo: "已达到尝试上限（{maxAttempts}/{maxAttempts2}）——投递已移至死信状态。",
  requiresAtLeastLevelToUnlock: "解锁此项目至少需要{minLevel}级。",
  accountTemporarilyLockedDueToToo: "由于失败次数过多，账号已临时锁定。请在{remainingMinutes}分钟后重试。",
  tooManyFailedAttemptsAccountLocked: "失败次数过多。账号已锁定{LOCKOUT_MINUTES}分钟。",
  incorrectPasswordRemainingAttempts: "密码不正确。剩余尝试次数：{attempts}",
  usernameIsAlreadyTakenPleaseChoose: "用户名@{username}已被占用。请选择其他用户名。",
  emailIsAlreadyRegisteredPleaseSign: "邮箱{email}已注册。请登录或使用其他邮箱。",
  usernameIsAlreadyTaken: "用户名@{cleanUsername}已被占用。",
  securityPolicyAccessDeniedOn: "[安全策略]{collection}:{action}访问被拒绝-{message}",
  documentSizeKbExceedsTheKb: "文档大小（{value1} KB）超过{maxDocumentSizeKb} KB上限",
  roleDoesNotHavePermissionFor: "角色'{currentRole}'没有操作'{action}'的权限",
  totpVerificationTemporarilyLockedMinUse: "TOTP验证已临时锁定（{mins}分钟）。请使用通行密钥或恢复码。",
  kurotubeReleaseScheduleForEpisode: "{seriesTitle}第{episodeNumber}集的黑管发布时间表",
  repostedSPost: "转发了@{authorName}的帖子",
  officialCommunityForFans: "{cleanName}粉丝的官方社区。",
  youAreMutedInThisCircle: "你在此圈子中被静音（剩余{mins}分钟）。",
  messageContainsABlockedWordIn: "此圈子中的消息包含屏蔽词（{value1}）。",
  slowModeEnabledSWaitS: "已启用慢速模式（{slowModeSec}秒）。请再等待{waitSec}秒。",
  yourAppealWasApproved: "你的申诉已通过（{value1}）。",
  yourAccountIsCurrentlySuspendedSubmit: "你的账号目前已被暂停（{value1}）。请在申诉标签页中提交申诉。",
  pleaseSelectAValidFile: "请选择有效的{value1}文件。",
  invalidTimezone: "无效时区：{timezone}",
  uploadedBy: "{cleanTitle}——由{title}上传。",
  commentExceedsTheLevelCharacterLimit: "评论超过{realLevel}级字数限制（{cleanCount}/{maxChars}字）。提升经验值等级以发表更长的评论。",
  multiPartSeriesParts: "多部分剧集（{partDocsCount}部分）",
  endTimeSExceedsVideoDuration: "结束时间（{value1}秒）超过视频时长（{value2}秒）。",
  timeRangeOverlapsWithOtherCard: "时间范围与另外{overlappingCount}张卡片重叠（{value2}）。",
  viewAllDetails: "查看全部{totalCount}个详情",
  playingAllVideos: "正在播放全部（{displayedVideosCount}个视频）",
  videoDownloadedPToOfflineCollection: "视频已下载（{effectivePx}p）到离线合集！",
  m: "{val}百万",
  k: "{val}千",
  hrs: "{formatted}小时",
  mAgo: "{mins}分钟前",
  hAgo: "{hrs}小时前",
  dAgo: "{days}天前",
  wAgo: "{weeks}周前",
  moAgo: "{months}个月前",
  helloEveryoneWelcomeToTheOfficial: "大家好！欢迎来到官方{channelTitle}社区空间。在这里分享你的剧集想法或喜欢的话题吧！",
  seekS: "快进/快退-/+{doubleTapSeekSeconds}秒",
  unlocked: "{unlockedCount}/{achievementsCount}已解锁",
  all: "全部（{achievementsCount}）",
  unlocked_2: "已解锁（{unlockedCount}）",
  unlockedOn: "于{unlockedDateText}解锁",
  pinToProfileShowcase3: "固定到主页展示（{showcasedIdsCount}/3）",
  day: "第{day}天",
  d: "D{day}",
  claimDayReward: "领取第{activeDayNumber}天奖励",
  lvDanmaku: "Lv.{level}弹幕！",
  previewColor: "预览颜色{hex}",
  missions: "{filteredMissionsCount}个任务",
  switchedTo_2: "已切换到{displayName}！",
  switchedToProfile: "已切换到主页：{value1}",
  profilesInThisAccount: "此账号中的主页（{displayName}）",
  kuroRecommends: "黑推荐：\"{title}\"！",
  kuroMood: "黑心情：{next}",
  activeWatchSessionM: "活跃观看会话：{value1}分钟",
  pet: "摸一摸（{petCount}）",
  levelExp: "{level}级经验值",
  enterPinForToUnlock: "输入{displayName}的PIN以解锁",
  sLoopReadyToSave: "{durationSec}秒循环（{extension}）已可保存！",
  sMax5s: "{loopDuration}秒（最多5秒）",
  recordingLoop: "正在录制循环……{value1}%",
  recordSLoop: "录制{loopDuration}秒循环",
  save: "保存{extension}",
  sClipIsReadyToShare: "{spanSec}秒片段（{value2}-{value3}）已可分享！",
  imageAttached: "已附加{extBadge}图片",
  revealAll: "全部显示（{hiddenSpoilerCount}）",
  scheduledTimeCapsules: "已安排的时间胶囊（{timeCapsulesCount}）",
  totalReplies: "共{totalReplyCount}条回复",
  contributionSubmittedForCreatorReview: "{trackType}贡献（{language}）已提交创作者审核！",
  votedFor: "投票给\"{title}\"",
  playReel: "播放合集（{playableClipsCount}）",
  clipByLikes: "{creatorName}的片段•{value2}个点赞",
  step_2: "第{value1}步",
  switchedToInstrumentalTrack: "已切换到伴奏音轨：{label}",
  totalEpisodes: "共{episodesCount}集",
  bookmarkLabelAt: "在{value1}处添加书签标签",
  selectColor: "选择颜色{hex}",
  writeMarkdownNoteAtBoldCode: "在{value1}处写标记语言笔记……（**粗体**、`代码`、-列表）",
  qrCodeFor: "{title}的QR码",
  by: "作者{creatorName}",
  showingInfoAt: "正在显示{value1}处的信息",
  infoCardsAcrossThisVideo: "此视频中共有{publishedCardsCount}张信息卡片",
  all_2: "全部（{publishedCardsCount}）",
  kFollowers: "{value1}千位关注者",
  resume: "继续{resumeLabel}",
  watched: "已观看{progressPct}%",
  importCompletePlaylistsChannels: "导入完成：+{importedPlaylists}个播放列表，+{res}个频道",
  playlistCreated_2: "播放列表\"{clean}\"已创建！",
  releases: "{dayItemsCount}个发布•{value2}",
  noScheduledEpisodesFor: "没有为{value1}安排的剧集。",
  frameOwnedBonusCoins: "（已拥有相框：+{value1}奖励币）",
  dayCheckInCoinsExp: "第{streakDays}天签到！+{rewardCoins}币，+{rewardExp}经验值{freezeNote}{fallbackNote}",
  missionClaimedCoinsExp: "任务已领取！+{rewardCoins}币与+{rewardExp}经验值",
  showcaseUpdated3: "展示已更新（{nextCount}/3）",
  searchResults: "搜索结果：\"{query}\"",
  resultsFoundAcrossTitleDescriptionTags: "共找到{totalCount}个结果（跨标题、描述、标签和频道名）",
  rated10: "评分{score}/10！",
  watchEp: "观看第{episodeNumber}集",
  yourCurrentRating10: "你当前的评分：{score}/10",
  purchasedWithVirtualCoins: "已用虚拟币购买\"{name}\"！",
  activated: "已激活\"{itemTitle}\"！{bonusSuffix}",
  collectionItems: "合集：{size}/{all}项",
  streakShieldXArmed: "连续签到护盾：{freezeReserveCount}个已装备",
  activeX: "活跃x{consumableQty}",
  armedX: "已装备x{consumableQty}",
  buyMoreX: "再买（{consumableQty}个）",
  loadMoreRemaining_2: "加载更多（还剩{displayedItemsCount}个）",
  sentStickerX: "已发送\"{selectedLabel}\"贴纸（{value2}个）",
  ownedX: "已拥有：{itemQty}个",
  active: "活跃（{badgeTag}）",
  useX: "使用（{itemQty}个）",
  youVeWatchedMinutesOfShorts: "你今天已观看{value1}分钟短视频（上限：{tmSettings}分钟）。",
  mobileDataActiveCappedAtP: "移动数据已启用•最高限制为{maxResolutionPx}p",
  intervalDEf: "间隔{value1}天•EF {value2}",
  mViews: "{val}百万次观看",
  kViews: "{val}千次观看",
  views_2: "{n}次观看",
  following_2: "正在关注{title}！",
  unfollowed_2: "已取消关注{title}",
  manage: "管理{title}",
  dailyLimitOfMinReachedMin: "已达到每日{dailyLimitMinutes}分钟上限（今天已看{todayMinutes}分钟）。建议休息一下。",
  playbackPreferencesRememberedFor: "已记住{channelName}的播放偏好",
  remotePlaybackReadyTapBelowTo: "远程播放已就绪（{value1}）。点按下方选择目标屏幕。",
  savedOffline: "已离线保存（{fileSizeFormatted}）",
  spoilerDanmakuHiddenShow: "{hiddenDanmuCount}条剧透弹幕已隐藏•显示",
  fastReadCps: "快速阅读•{cueCps} cps",
  skipped: "已跳过{label}",
  resumedFrom: "从{value1}继续",
  sleepTimerSetForMin: "睡眠定时器已设为{val}分钟",
  kuroAudioFxProfileSavedWeb: "黑音频FX：{preset}（主页已保存；本地流上网页音频EQ已启用）",
  kuroAudioFx: "黑音频FX：{preset}",
  subtitles_2: "字幕：{value1}",
  aiSubtitles: "人工智能字幕：{code}",
  pathMap: "路径图（{stepsCount}步）",
  sendDanmuAt: "在{value1}处发送弹幕……",
  blocked_3: "已屏蔽{authorName}",
  muted_2: "已静音{authorName}",
  clippedByFromOriginalVideo: "{creatorName}从原视频剪辑",
  following_3: "正在关注{title}",
  streamingOverCellularPEnableData: "正在通过蜂窝网络（{maxResolutionPx}p）流式传输。请在设置中启用省流量以节约移动数据。",
  messagesHeldForModeratorReviewS10: "{heldPremiereChatsCount}条消息等待版主审核（S10-01）。",
  by_2: "作者{contributorName}",
  reportTrack: "举报音轨{label}",
  allZones: "所有分区（{ZONESCount}）",
  topZone: "热门{nameEn}分区",
  zone: "{nameEn}分区",
  seriesInZone: "{nameEn}分区的剧集",
  circlesInZone: "{nameEn}分区的圈子",
  twoStepVerificationPassedWelcomeBack: "两步验证通过。欢迎回来，{displayName}！",
  signedInWithGoogleAs: "已用谷歌账号{displayName}登录！",
  welcomeBackToKurotube: "欢迎回到黑管，{displayName}！",
  clipYouMadeFrom: "你从{videoTitle}制作的片段",
  favoriteClipFrom: "你最喜欢的来自{videoTitle}的片段",
  badgeExp: "徽章+{rewardExp}经验值",
  totalMemoriesSavedOnKurotube: "在黑管上共保存{itemsCount}条回忆",
  invalidIanaTimeZoneValidExample: "无效的IANA时区：\"{nextTz}\"。有效示例：Asia/Jakarta。",
  from: "来自{author}的{uniqueItemsCount}个{noun}",
  noNewUpdatesForDigest: "{value1}摘要没有新更新（{periodKey}）。",
  updatesFromChannels: "{size}个频道有{entriesCount}条更新（{value3}）。",
  digestUpdates: "{value1}摘要：{entriesCount}条更新",
  dHM: "{days}天{hours}小时{mins}分钟",
  hMS: "{hours}小时{mins}分钟{secs}秒",
  mS: "{mins}分钟{secs}秒",
  mAgo_2: "{diffMin}分钟前",
  hAgo_2: "{diffHour}小时前",
  dAgo_2: "{diffDay}天前",
  wAgo_2: "{diffWeek}周前",
  moAgo_2: "{diffMonth}个月前",
  yAgo: "{diffYear}年前",
  minsHrs: "{totalMinutes}分钟（{totalHours}小时）",
  daysVideos: "{activeDays}天•{videosCount}个视频",
  clipsNotes: "{clipsCreatedCount}个片段•{notesSavedCount}条笔记",
  views_3: "{views}次观看",
  mSubscribers: "{val}百万订阅者",
  kSubscribers: "{val}千订阅者",
  subscribers: "{count}位订阅者",
  formatNotSupportedMedia: "格式\"{name}\"不受支持。请使用MP4、WebM、MOV、MKV或M4V。",
  fileZeroBytesMedia: "文件\"{name}\"为0字节或已损坏。",
  fileSizeExceedsLimitMedia: "文件\"{name}\"大小（{size}）超过{maxSize}上传上限。",
  fileAlreadyInQueueMedia: "同大小的文件\"{name}\"已在队列中。",
  etaSecondsLeft: "还剩{secs}秒",
  etaMinsSecs: "{mins}分{secs}秒",
  etaHoursMins: "{hours}小时{mins}分钟",
  studyVocabAlreadyExists: "\"{word}\"已存在——笔记与上下文已更新！",
  studyVocabSaved: "\"{word}\"已保存到词汇与闪卡！",
};

export const enPhrases = {
  navigation: {
    msg_1Champion: "#1冠军",
    msg_12ZoneCategories: "12个分区类别",
    adminDashboard: "管理员仪表盘",
    adminPanel: "管理员面板",
    adminPanelUpload: "管理员面板与上传",
    allCircles: "所有圈子→",
    allSeries: "所有剧集→",
    allZones: "所有分区",
    antiCheatVerifiedRespectsPrivacyOpt: "反作弊已验证并尊重隐私退出设置。",
    backFromSearch: "从搜索返回",
    bedtimeMode: "就寝模式",
    bottomNavigationError: "底部导航错误",
    channelProfile: "频道与主页",
    closeIncognitoInfo: "关闭无痕信息",
    creatorStudio: "创作者工作室",
    creatorsLikes: "创作者（点赞）",
    creatorsViews: "创作者（观看）",
    demoSeederModerationBanners: "演示播种器、审核与横幅",
    drawerMenuError: "抽屉菜单错误",
    exitIncognitoMode: "退出无痕模式",
    exitedIncognitoMode: "已退出无痕模式",
    explore: "探索",
    explore12CuratedContentCategoriesTop: "探索12个精选内容类别与热门排行榜。",
    failedToLoadPage: "加载页面失败",
    gamificationOverlayError: "游戏化悬浮层错误",
    guest: "访客",
    guestMode: "访客模式",
    headerError: "页眉错误",
    incognito: "无痕",
    incognitoModeActive: "无痕模式已启用",
    incognitoModeStatus: "无痕模式状态",
    introSplashError: "开场闪屏错误",
    kurotubeAnimeMusicCreativeVideo: "黑管——动画、音乐与创意视频",
    kurotubeHome: "黑管首页",
    leaderboard: "排行榜",
    localDataEmailInspector: "本地数据与邮箱检查器",
    mainNavigation: "主导航",
    manageVideosBranding: "管理视频与品牌",
    memories: "回忆",
    messages: "消息",
    miniplayerError: "迷你播放器错误",
    monthly: "每月",
    mostCommented: "评论最多",
    multiAccountKidsProfile: "多账号与儿童主页",
    myNotes: "我的笔记",
    navigationDrawer: "导航抽屉",
    noVerifiedLeaderboardEntriesForThis: "此筛选尚无已验证的排行榜条目。",
    noVideosAvailableToRankIn: "此类别尚无可排名的视频。",
    noVideosFoundInThisSub: "此子类别中未找到视频。",
    openMessages: "打开消息",
    openNavigationDrawer: "打开导航抽屉",
    openNotifications: "打开通知",
    openZone: "打开分区",
    privacySettings: "隐私设置",
    profile: "主页",
    rankings: "排名",
    releaseSchedule: "发布时间表",
    removeHistory: "删除历史",
    searchHistory: "搜索历史",
    searchSuggestions: "搜索建议",
    skipToMainContent: "跳到主要内容",
    subCategories: "子类别",
    switchText: "切换",
    system: "系统",
    timeManagement: "时间管理",
    topVideos: "热门视频",
    topZoneSeries: "热门分区剧集",
    trackContributions: "跟踪贡献",
    trackTopScoringVideosAcrossAll: "跟踪全部12个分区中得分最高的视频",
    trendingSearches: "热门搜索",
    uploadAiSubtitlesAnalytics: "上传、人工智能字幕与数据分析",
    userProfileMenu: "用户主页菜单",
    videosFound: "个视频已找到",
    viewHub: "查看中心",
    viewWeeklyTopRankings: "查看每周热门排名",
    viewersExp: "观众（经验值）",
    youHaveSignedOutOfYour: "你已退出账号。",
    yourCollection: "你的合集",
    zonesRankings: "分区与排名",
  },
  settings: {
    current: "（当前）",
    msg_2faSessionsPin: "2FA、会话、PIN",
    msg_48DigitPin: "4–8位PIN",
    msg_5BandCustomEqualizerDb: "5段自定义均衡器（dB）",
    msg_6DigitCode: "6位验证码",
    msg_7Days: "7天",
    msg_7DayWatchActivity: "7天观看活动",
    aboutAiDubbing: "关于人工智能配音",
    aboutAiTranslation: "关于人工智能翻译",
    aboutKurotube: "关于黑管",
    accentColor: "强调色",
    accessibility: "无障碍",
    accessibilityPlayer: "无障碍播放器",
    accountSubProfiles: "账号与子主页",
    accountWellbeing: "账号与健康",
    accountDataExported: "账号数据已导出",
    accountSecurity: "账号安全",
    accountSecurityNotification: "账号安全通知",
    accountUnblocked: "账号已解除屏蔽",
    activeDaysVideos: "活跃天数与视频",
    activeMode: "活跃模式：",
    activityOnMyChannel: "我频道上的活动",
    activityOnMyComments: "我评论上的活动",
    add: "添加",
    addAShortBio: "添加简短简介……",
    addBlockedKeyword: "添加屏蔽关键词……",
    addPasskey: "添加通行密钥",
    addToVault: "添加到保险库",
    admin: "管理员",
    advancedSettings: "高级设置",
    advancedSettingsHdrFps: "高级设置（HDR与FPS）",
    after10Seconds: "10秒后",
    after30Seconds: "30秒后",
    after5Seconds: "5秒后",
    afterAddingMessagesContainingBlockedWords: "添加后，包含屏蔽词的消息将不再被接受",
    afterEnablingMessagesFromNonFollowers: "启用后，来自非关注者的消息将折叠到非关注者消息文件夹",
    afterEnablingOnlyReceivePrivateMessages: "启用后，仅接收已关注用户的私信、弹幕和评论，不再接收@提及。",
    afterTurningOffTheAppHomepage: "关闭后，应用首页将不再显示数字提醒。",
    aiTranslation: "人工智能翻译",
    all: "全部",
    allBlockedAccountsUnblocked: "所有被屏蔽账号已解除屏蔽",
    allNotes: "全部笔记",
    allOfflineDownloadsDeleted: "所有离线下载已删除。",
    allResolutions: "全部分辨率",
    allVideosAreAlreadyInThe: "所有视频已在保险库中。",
    allowTimelineReactionsAndStickerResponses: "允许在你的评论上使用时间轴反应和贴纸回复",
    alwaysAutoPlay: "始终自动播放",
    alwaysShowCaptionsWhenAvailable: "可用时始终显示字幕",
    alwaysTranslatePosts: "始终翻译帖子",
    alwaysZoomSoThatVideosFill: "始终缩放以使视频在全屏时填满屏幕",
    animeDramaUpdateReminders: "动画/剧集更新提醒",
    antiHarassmentInteraction: "反骚扰与互动",
    appSharingPreferences: "应用与分享偏好",
    appLanguage: "应用语言",
    appLockPin: "应用锁PIN",
    appLockPinSaved: "应用锁PIN已保存",
    appearanceThemeStudio: "外观与主题工作室",
    appliesToDoubleTapLeftRight: "适用于双击左/右手势和键盘快进箭头（5–60秒）。",
    applyForCertification: "申请认证",
    asc: "升序",
    aspectRatio: "宽高比",
    attachDiagnosticLogSummary: "附加诊断日志摘要",
    attachScreenshot: "附加截图",
    attachedScreenshotPreview: "已附加的截图预览",
    audioSoundEffects: "音频与音效",
    audioDescription: "音频描述",
    audioMode: "音频模式",
    audioQuality: "音频质量",
    audioOnlyBandwidthMode: "仅音频带宽模式",
    auditEntries: "审计条目",
    autoHighQualityOnWiFi: "自动（Wi-Fi 下高画质，移动数据下普通画质）",
    autoFpsWatchdogGuard: "自动 FPS 守护",
    autoFixContrast: "自动修复对比度",
    autoFullscreenOnVideoPage: "视频页面自动全屏",
    autoFullscreenPlaybackOnVideoPage: "视频页面自动全屏播放",
    autoPlayNext: "自动播放下一个",
    autoPlayOnVideoPage: "视频页面自动播放",
    autoPlaySingleColumnVideosIn: "在动态/活动页面自动播放单列视频",
    autoPlayUnderMobileData: "移动数据下自动播放",
    autoPrepareInstallationPackagesOnWi: "在 Wi-Fi 下自动准备安装包",
    automaticallyAdjustsSettingsToSaveMobile: "自动调整设置以节省移动数据",
    automaticallyOpensAMiniWindowWhen: "切换出应用时自动打开小窗口，继续播放视频/直播",
    automaticallyTranslatesVideoTitlesDescriptionsAnd: "在支持的情况下，将视频标题、简介和帖子自动翻译为你选择的应用语言。",
    autoplayNextVideo: "自动播放下一个视频",
    autoplaySettings: "自动播放设置",
    availableStorage: "可用存储",
    availableStorageUsed: "已使用的可用存储",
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
    bedtimeScheduleSaved: "就寝日程已保存",
    bedtimeSnoozedFor10Minutes: "就寝提醒已推迟 10 分钟",
    bilingualSubtitles: "双语字幕",
    bio: "简介",
    bioSaved: "简介已保存",
    blocked: "已屏蔽",
    blocklist: "屏蔽列表",
    blueYellowFilter: "蓝/黄滤镜",
    blurEpisodeSpoilersDanmakuPlotLeaks: "自动模糊剧集剧透和弹幕剧情泄露。",
    breakTimeLimits: "休息与时间限制",
    breakReminderInterval: "休息提醒间隔",
    breakReminderUpdated: "休息提醒已更新",
    buildLoyaltyPointsDuringBroadcastsTo: "在直播期间积累忠诚度积分，登上频道支持者榜并展示等级徽章。关闭后将隐藏你的排名和已解锁的徽章。",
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
    centerOfImage: "图片中心",
    certificationRequestSubmittedForReview: "认证申请已提交审核。",
    changePassword: "修改密码",
    channel: "频道",
    channelSettings: "频道设置",
    charging: "充电中",
    chartRange: "图表范围",
    chatMessages: "聊天消息",
    checkForUpdates: "检查更新",
    checkingAppLockStatus: "正在检查应用锁状态...",
    chooseDemoDubbingEmbeddedAudioTrack: "选择演示配音（内嵌音轨）或 人工智能 配音（实时翻译配音）。配音选择绝不会更改字幕设置。",
    choosePhoto: "选择照片",
    clearCache: "清除缓存",
    clearStorageSpace: "清除存储空间",
    clip: "剪辑",
    clipboardAutoJump: "剪贴板自动跳转",
    clipsNotes: "剪辑与笔记",
    close: "关闭",
    closeOpenModalOrMenu: "关闭打开的弹窗或菜单",
    collapseUnfollowedUserMessages: "折叠未关注用户的消息",
    collectSteadyAccountExpBonusesWhile: "在收看活跃的黑管直播时，领取稳定的账号经验值奖励。",
    colorBookmarks: "彩色书签",
    colorFilters: "色彩滤镜",
    colorTheme: "配色主题",
    comment: "评论",
    communityChaptersSkip: "社区章节与跳过",
    communityGuidelines: "社区准则",
    compact: "紧凑",
    completedKurotubeProfileNickname: "已完成黑管个人资料与昵称",
    confirm: "确认",
    confirmDateOfBirth: "确认出生日期",
    contactEmailOptional: "联系邮箱（可选）",
    contacts: "联系人",
    contentRecommendation: "内容推荐",
    continueAudioWhenSwitchingTabsMinimizing: "切换标签页/最小化时继续播放音频",
    continuePlayingVideoAudioWhenThe: "屏幕锁定或应用在后台时继续播放视频音频",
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
    cropProfileAvatar: "裁剪个人资料头像",
    currentPassword: "当前密码",
    currentlyActive: "当前活跃",
    custom: "自定义",
    customMinutes: "自定义分钟",
    customMinutes1600: "自定义分钟（1–600）：",
    customSpeed: "自定义速度",
    custom_2: "自定义：",
    customizePlaybackKeysAnytimeUnderSettings: "在“设置 → 播放 → 播放器”下随时自定义播放快捷键。",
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
    deleteAllDownloads: "删除所有下载",
    deleteAllDownloads_2: "删除所有下载？",
    deleteNote: "删除笔记",
    desc: "简介",
    describeWhatHappenedOrWhatYou: "描述发生了什么或你的建议...",
    details: "详情",
    deuteranopiaGreenWeak: "绿色盲（绿弱）",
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
    disableTotp: "禁用 TOTP",
    disabled: "已禁用",
    dismiss: "关闭",
    dismissNotification: "关闭通知",
    display: "显示",
    displayAccessibilityControlsInThePlayer: "在播放器中显示无障碍控件",
    displayArea: "显示区域",
    displayQuickMediaPlaybackStatusIn: "在通知栏中显示快速媒体播放状态。",
    doNotDisturb: "勿扰模式",
    doNotRemind: "不再提醒",
    done: "完成",
    doubleClickThePipToAdjust: "双击画中画以调整大小",
    doubleTapToSeek: "双击快进/快退",
    download: "下载",
    downloadHelp: "下载帮助",
    downloadOverWiFiOnly: "仅在 Wi-Fi 下下载",
    downloadQuality: "下载质量",
    downloadVideosToSdCard: "将视频下载到 SD 卡",
    dynamicRangeSdrHdr: "动态范围（SDR / HDR）",
    editPlayer: "编辑播放器",
    editShortcuts: "编辑快捷键",
    eligibilityChecklist: "资格清单",
    enableAppLockPinFirst: "先启用应用锁 PIN",
    enableBedtimeSchedule: "启用就寝日程",
    enableBreakReminder: "启用休息提醒",
    enableClickableSubtitlesForFeedback: "启用可点击字幕以便反馈",
    enableDailyLimit: "启用每日限额",
    enableDanmu: "启用弹幕",
    enableEnhancedSecurity: "启用增强安全",
    enableGyroscopeRotation: "启用陀螺仪旋转",
    enableHttpsPlayback: "启用 HTTPS 播放",
    enableKeywordFilter: "启用关键词筛选",
    enableLiveDanmakuByDefault: "默认启用直播弹幕",
    enableToMoveSubtitles: "启用字幕移动",
    enableWebPush: "启用网页推送",
    enabled: "已启用",
    endOfEpisode: "剧集结尾",
    endOfEps: "本集结尾",
    endTime: "结束时间",
    endTimeHhMm: "结束时间（HH:MM）",
    enhancedStageWidthClarity: "增强舞台宽度与清晰度",
    enterAppLockPin: "输入应用锁 PIN",
    enterParentalAppLockPin: "输入家长/应用锁 PIN",
    enterYourAppLockPin: "输入你的应用锁 PIN...",
    episodes: "剧集",
    equalizerPreset: "均衡器预设",
    error: "错误",
    everyone: "所有人",
    exportJson: "导出 JSON",
    exportOpml: "导出 OPML",
    externalAutoPip: "外部自动画中画",
    eyeProtectionMode: "护眼模式",
    failedProcessingAvatarImage: "处理头像图片失败。",
    failedSubmittingFeedback: "提交反馈失败。",
    failedToGenerateKurowrappedCard: "生成黑管年度总结卡片失败。",
    failedToVerifyPin: "验证 PIN 失败。",
    fast: "快",
    favoriteCreators: "喜欢的创作者",
    feedbackCategory: "反馈类别",
    feedbackSavedAdminsCanReviewIt: "反馈已保存！管理员可在管理面板中查看。",
    female: "女性",
    fill: "填充",
    filterHoldSuspiciousMessages: "筛选并暂存可疑消息",
    filterBlockedUsers: "筛选已屏蔽用户",
    filterBlockedUsers_2: "筛选已屏蔽用户...",
    filterOpenSourceLicenses: "筛选开源许可证",
    filterPackages: "筛选安装包...",
    findAnswersToYourQuestionsAbout: "查找关于下载视频的问题答案",
    fineTuneSpeed01x80x: "微调速度（0.1x–8.0x）",
    fit: "适配",
    focusedMidRangeDialogueClarity: "聚焦的中频对白清晰度",
    followed: "已关注",
    followedUsers: "已关注用户",
    followingNotifications: "关注通知",
    fontSize: "字号",
    forColorBlindness: "色盲适用",
    forConsistentSecurityPrivateVaultShares: "为保持安全一致，私人保险库与应用锁共用 PIN，没有单独的 PIN。请在打开保险库前，先在“账号与安全设置”中启用应用锁 PIN。",
    frameRateFps: "帧率（FPS）",
    free: "免费",
    full: "完整",
    fullShareTimestampQrEmbed: "完整分享、时间戳二维码与嵌入",
    gender: "性别",
    generateDigestNow: "立即生成摘要",
    gotIt: "知道了",
    grayscale: "灰度",
    greenRedFilter: "绿/红滤镜",
    half: "一半",
    helpCenterFaq: "帮助中心（FAQ）",
    hideGuide: "隐藏 \"?\" 指南",
    hideFineTune01x80x: "隐藏微调（0.1x–8.0x）",
    hidePlayerControls: "隐藏播放器控件",
    high: "高",
    historyAutoDelete: "历史记录自动删除",
    homepageAutoPlay: "首页自动播放",
    horizontal: "横向",
    ignore: "忽略",
    imageWatermarkSettings: "图片水印设置",
    importOpml: "导入 OPML",
    inReview: "审核中",
    inAppMini: "应用内小窗",
    inAppNotificationBanner: "应用内通知横幅",
    inAppTopBannerReminders: "应用内顶部横幅提醒",
    inPlayerShortcutCheatSheet: "播放器内快捷键速查表",
    incognitoActive: "无痕模式已开启",
    incognitoBrowsingMode: "无痕浏览模式",
    incorrectAppLockPin: "应用锁 PIN 错误。",
    incorrectPinOrDoesNotMatch: "PIN 错误或与应用锁不匹配。",
    incorrectPin: "PIN 错误。",
    informationCenter: "信息中心",
    installKurotubeApp: "安装黑管应用",
    interactionNotification: "互动通知",
    interactionNotifications: "互动通知",
    internalAutoPip: "内部自动画中画",
    invalidCode: "无效代码",
    invalidDate: "无效日期",
    ipLocationDisplay: "IP 位置显示",
    issueDescription: "问题描述",
    keepEnabled: "保持启用",
    keepLikedVideosPrivate: "将点赞视频设为私密",
    keepSavedPlaylistsPrivate: "将已保存的播放列表设为私密",
    keepSubscriptionsPrivate: "将订阅设为私密",
    keyboardShortcuts: "键盘快捷键",
    kidsProfileWeeklyReport: "儿童资料周报",
    kurotubeRealStatsNoDemoData: "黑管 • 真实数据（无演示数据）",
    kurotubeCertification: "黑管认证",
    kurotubeCertificationConfirmsAuthenticCreatorsOriginal: "黑管认证确认真实创作者、原创频道和可信合作伙伴。",
    kurotubeLinkDetected: "检测到黑管链接",
    kurotubeLocked: "黑管已锁定",
    kurotubeViewer: "黑管观看端",
    language: "语言",
    large: "大",
    largeSubtitles: "大字幕",
    last7Days: "最近 7 天",
    layoutDensity: "布局密度",
    legalHelpAppInfo: "法律、帮助与应用信息",
    like: "点赞",
    likes: "点赞",
    listLoop: "列表循环",
    liveChat: "直播聊天",
    liveGiftStickerHighlights: "直播礼物与贴纸精选",
    liveSensorActive: "直播传感器已开启",
    liveWatchExpBonus: "直播观看经验值奖励",
    loadingYourSavedPreferences: "正在加载你保存的偏好设置...",
    lock: "锁定",
    lockNow: "立即锁定",
    longPressToSpeedUp: "长按加速",
    loopPlayback: "循环播放",
    low: "低",
    male: "男性",
    manageNotificationDeliveryForEachSubscribed: "管理每个已订阅频道的通知送达方式。",
    manageSubProfilesAccount: "管理子资料与账号",
    manualBedtimeModeTurnedOff: "手动就寝模式已关闭",
    markerColor: "标记颜色：",
    masterSwitchForReceivingNotifications: "接收通知的总开关",
    maxAvatarSizeIs5Mb: "头像最大为 5 MB。",
    medium: "中等",
    mentions: "提及",
    messageBlocklistKeywords: "消息屏蔽列表关键词",
    messageReceptionSettings: "消息接收设置",
    min: "分钟",
    minDay: "分钟/天",
    minutes: "分钟",
    minutes_2: "分钟",
    mirrorFlip: "镜像翻转",
    mobileDataUsageReminder: "移动数据用量提醒",
    morePlaybackSettings: "更多播放设置",
    motionAnimations: "动效与动画",
    motionActive: "动效已开启",
    mutedPlaybackInFeedsOverWi: "仅在 Wi-Fi 下以静音方式播放动态",
    never: "从不",
    neverMind: "没关系",
    newBadges: "新徽章",
    newFollowers: "新关注者",
    newPasswordMin8Chars: "新密码（至少 8 个字符）",
    newVersionAvailable: "有新版本可用",
    nickname: "昵称",
    nicknameMustBe224Characters: "昵称须为 2–24 个字符。",
    nicknameSaved: "昵称已保存",
    no: "否",
    noAdditionalPlaylistsAvailable: "没有其他可用的播放列表。",
    noBlockedAccountsYet: "暂无已屏蔽账号。",
    noKidsProfileConfiguredYetCreate: "尚未配置儿童资料。请在个人资料页面创建儿童子资料，以查看针对儿童的周报。",
    noLoop: "不循环",
    noMatchingSettingsFound: "未找到匹配的设置。",
    noNotesOrBookmarksSavedYet: "暂无已保存的笔记或书签。",
    noPlaylistsInsidePrivateVaultYet: "私人保险库中暂无播放列表。",
    noRealActivityYet: "暂无真实活动",
    noValidWebvttSrtTimestampCues: "未找到有效的 WebVTT/SRT 时间戳提示（格式：HH:MM:SS.mmm --> HH:MM:SS.mmm）。",
    noVideosInsidePrivateVaultYet: "私人保险库中暂无视频。",
    nonBinary: "非二元性别",
    normal: "普通",
    normalLessDataFasterLoading: "普通（更省流量，加载更快）",
    notInterested: "不感兴趣",
    notesMarkdown: "笔记（标记语言）",
    notesBookmarks: "笔记与书签",
    notifications: "通知",
    notifyMeAboutActivityFromThe: "通知我已订阅频道的动态",
    notifyMeAboutCommentsAndOther: "通知我频道或视频上的评论及其他动态",
    notifyMeAboutRepliesLikesAnd: "通知我评论的回复、点赞及其他动态，以及我在其他频道帖子上的动态",
    notifyMeOfNewProductUpdates: "通知我新的产品更新和公告",
    notifyMeOfPromotionalContentAnd: "通知我促销内容和优惠，例如仅限会员的福利",
    notifyMeOfSuggestedPostsFor: "通知我为我的频道推荐的帖子",
    notifyMeOfVideosIMight: "根据我的观看记录，通知我可能喜欢的视频",
    notifyMeWhenIReceiveA: "收到新徽章时通知我",
    notifyMeWhenOthersMentionMy: "他人提及我的频道时通知我",
    notifyMeWhenOthersShareRemix: "他人在他们的频道上分享、混剪或回应我的内容时通知我",
    notifyMeWithRecommendedTrendsAnd: "通知我推荐趋势和创作方式",
    nowPlaying: "正在播放",
    off: "关闭",
    offerAQuickPromptToOpen: "为剪贴板中检测到的黑管视频链接提供快速打开提示。",
    offlineStorage: "离线存储",
    onAndroidThisActionLaunchesOs: "在安卓上，此操作会直接打开系统应用通知设置。在网页浏览器中，请在下方请求权限或使用网站设置。",
    onVaultItemsAreHiddenFrom: "开启：保险库内容将在首页、搜索、历史记录、播放列表、字幕索引和小播放器中隐藏。",
    onceEnabledYourCommentsAndReplies: "启用后，你在评论区的评论和回复将显示你的 IP 位置",
    oneClickAntiHarassment: "一键反骚扰",
    ongoingSafeguarding: "持续保护",
    onlyDownloadOverWiFiAnd: "仅在 Wi-Fi 和不限量移动数据下下载",
    opacity: "不透明度",
    open: "打开",
    openCreatorStudio: "打开创作者工作室",
    openKeyboardShortcuts: "打开键盘快捷键",
    openKidsWeeklyReportWellbeing: "打开儿童周报与健康",
    openPrivateVault: "打开私人保险库",
    openStudyModeBilingualAudioSubs: "打开学习模式（双语音频/字幕）",
    openSourceLicenses: "开源许可证",
    opensAMiniWindowWhenNavigating: "导航到其他应用内页面时打开小窗口以继续播放视频",
    opmlImported: "OPML 已导入",
    optOutOfPublicLeaderboards: "退出公开排行榜",
    originalBalancedAudioOutput: "原始均衡音频输出",
    other: "其他",
    otherNotifications: "其他通知",
    otherSettings: "其他设置",
    otherSubscriptionScheduledReminders: "其他订阅/定时提醒",
    othersReusingMyContent: "他人重复使用我的内容",
    parentalControlsKidsMode: "家长控制与儿童模式",
    parentalPinProtectionIsEnabledEnter: "家长 PIN 保护已启用。输入 PIN 以减少或禁用时间限制。",
    parentalPinRequirementDisabled: "家长 PIN 要求已禁用。",
    passkeyAdded: "通行密钥已添加",
    passkeyUnavailable: "通行密钥不可用。",
    passkeyVerificationCancelled: "通行密钥验证已取消。",
    passkeys: "通行密钥",
    passwordChanged: "密码已更改",
    pauseLocalWatchSearchHistoryWhile: "浏览时暂停本地观看与搜索历史记录",
    performanceEngineDataExportImport: "性能引擎与数据导出/导入",
    pictureInPicture: "画中画",
    pictureInPicture_2: "画中画",
    pinProtectionKidsWeeklySummaryAnd: "PIN 保护、儿童周报与就寝强制执行",
    pinToDisable: "用于禁用的 PIN",
    pinchToRotateOrZoom: "双指捏合旋转或缩放",
    pipPlayback: "画中画播放",
    pipSubtitlesAudio: "画中画、字幕、音频",
    playPauseVideo: "播放/暂停视频",
    playbackFeedback: "播放反馈",
    playbackSettings: "播放设置",
    playbackSpeed: "播放速度",
    playerDanmaku: "播放器与弹幕",
    playerRemappableKeyboardShortcuts: "播放器与可重映射键盘快捷键",
    playlistAddedToPrivateVault: "播放列表已添加到私人保险库。",
    playlistRemovedFromVault: "播放列表已从保险库中移除。",
    playlists: "播放列表",
    pleaseEnterADetailedMessageMin: "请输入详细消息（至少 8 个字符）。",
    pleaseEnterASubjectMin3: "请输入主题（至少 3 个字符）。",
    pleaseModifyNotificationSettingsForKurotube: "请在设备“设置 - 通知”中修改黑管的通知设置",
    pleaseSelectAJpegPngOr: "请选择 JPEG、PNG 或 WebP 图片。",
    postSuggestions: "帖子推荐",
    postsWillBeTranslatedIntoYour: "在可能的情况下，帖子将被翻译为你选择的语言。",
    preCacheAppUpdatesAndOffline: "仅在不限量 Wi-Fi 下预缓存应用更新和离线 Worker 包。",
    predictiveFeedPrefetch: "预测性动态预取",
    preferAudioDescriptionTrack: "优先使用音频描述音轨",
    preferSdhCaptionsDeafHardOf: "优先使用 SDH 字幕（聋人/听障人士）",
    pressAnytimeInTheVideoPlayer: "在视频播放器中随时按 \"?\" 打开所有快捷键。点击下方任意行并按新按键即可重映射（冲突会自动交换）。",
    pressKey: "按键...",
    privacyVault: "隐私与保险库",
    privacyPolicy: "隐私政策",
    privateMessageNotifications: "私信通知",
    privateVault: "私人保险库",
    privateVaultIsTiedToYour: "私人保险库与你的账号绑定，并受应用锁 PIN 保护。",
    privateVaultLocked: "私人保险库已锁定。",
    productUpdates: "产品更新",
    profileAvatar: "个人资料头像",
    profileLinkCopied: "个人资料链接已复制",
    profilePhoto: "个人资料照片",
    profileQrCode: "个人资料二维码",
    promotionalContentAndOfferings: "促销内容和优惠",
    promotions: "促销",
    promptRemotePlaybackDevice: "提示远程播放设备",
    protanopiaRedWeak: "红色盲（红弱）",
    protectAndHideYourSelectedVideos: "保护并隐藏你选择的视频和播放列表",
    qrCodeProfile: "二维码个人资料",
    queueFlaggedOrSpammyLiveChat: "将标记或垃圾直播聊天消息排队等待主播批准后再显示在直播中",
    quickHideFromAllFeeds: "从所有动态中快速隐藏",
    quietHoursOn: "安静时段：开启",
    reactionManagement: "反应管理",
    ready: "就绪",
    realTimeActivityPulse1sInterval: "实时活动脉冲（1 秒间隔）",
    realTimeDeviceScreenSensors: "实时设备与屏幕传感器",
    receiveNotifications: "接收通知",
    receiveNotificationsForNewFollowers: "接收新关注者通知？",
    recommendPotentiallyInterestingContent: "推荐可能感兴趣的内容",
    recommendationsForYou: "为你推荐",
    recommendedDownloads: "推荐下载",
    recommendedVideos: "推荐视频",
    recommendedWaysToCreate: "推荐创作方式",
    redGreenFilter: "红/绿滤镜",
    reduceDownloadQuality: "降低下载质量",
    reduceSmartDownloadsQuality: "降低智能下载质量",
    reduceVideoQuality: "降低视频质量",
    refresh: "刷新",
    regenerateRecoveryCodes: "重新生成恢复代码",
    remappablePlayerShortcuts: "可重映射播放器快捷键",
    rememberDanmuToggleStatus: "记住弹幕开关状态",
    rememberPrefsForChannel: "记住频道偏好设置",
    remindMeToTakeABreak: "提醒我休息一下",
    remindMeWhenItSTime: "到睡觉时间时提醒我",
    reminders: "提醒",
    remindersBedtimeMode: "提醒与就寝模式",
    remove: "移除",
    replies: "回复与 @",
    report: "举报",
    reportCommunityAudioTrack: "举报社区音频轨道",
    reportCommunitySubtitleTrack: "举报社区字幕轨道",
    reportThisCommunitySubtitle: "举报此社区字幕",
    reportThisCommunityTrack: "举报此社区轨道",
    requestBrowserNotificationPermission: "请求浏览器通知权限",
    requireAppPinForTimeContent: "时间/内容覆盖需要应用 PIN",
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
    saving: "保存中...",
    schedule: "日程",
    scheduledDigest: "定时摘要",
    screen: "屏幕",
    screenshotAttached: "截图已附加",
    screenshotMustBe5MbOr: "截图须为 5 MB 或更小。",
    screenshotQuickSharing: "截图快速分享",
    scrollSpeed: "滚动速度",
    sdCard: "SD 卡",
    sdCardStorageUsed: "已使用的 SD 卡存储",
    sdhTracksShouldIncludeSoundEffect: "SDH 轨道应包含 [这样] 的音效标签或说话者姓名（姓名：）。",
    searchContentUpdateReminder: "搜索内容更新提醒",
    searchSettings: "搜索设置",
    searchSettings_2: "搜索设置...",
    seconds: "秒",
    secret: "密钥",
    securityAlertsWarnYouAboutUnrecognized: "即使勿扰模式开启，安全提醒也会就未识别的登录、密码更改和 2FA 更改提醒你。确定吗？",
    securityCenter: "安全中心",
    seeOriginal: "查看原文",
    seekDuration: "快进/快退时长",
    selectFilter: "选择滤镜",
    selectQualityForEveryVideo: "为每个视频选择画质",
    selfServiceTools: "自助工具",
    sendDanmu: "发送弹幕",
    sending: "发送中...",
    sensorsWatch: "传感器与观看",
    sent: "已发送",
    series: "系列",
    seriesUpdateReminders: "系列更新提醒",
    serviceNotifications: "服务通知",
    session: "会话",
    set: "设置",
    setAppLockPinInSettings: "在设置中设置应用锁 PIN",
    setHowLongYouCanScroll: "设置你每天可以滚动短视频动态的时长",
    setPin: "设置 PIN",
    setUpTotp2fa: "设置 TOTP 2FA",
    settings: "设置",
    settingsCategories: "设置类别",
    settingsCategoryNotFound: "未找到设置类别",
    sfxMasterVolume: "音效 主音量",
    share: "分享",
    shortBookmarkDescriptionOptional: "简短书签说明（可选）...",
    shortSummaryOfYourFeedback: "你的反馈简要摘要",
    shortTermProtection: "短期保护",
    shortsFeedLimit: "短视频动态限额",
    showAQuickShareBarAfter: "在播放器内截取视频帧后显示快速分享栏。",
    showHighlightedChatNoticesWhenViewers: "当观众达到黑币礼物或动画贴纸里程碑时，显示高亮聊天通知。",
    showSignLanguagePipOverlayWhen: "可用时显示手语画中画叠加层",
    signIn: "登录",
    signInRequired: "需要登录",
    signInToAccount: "登录账号",
    signInToCustomizePerChannel: "登录以自定义每个频道的通知提醒。",
    signInToImportSubscriptionsOr: "登录以导入订阅或播放列表。",
    signInToManage2faPasskeys: "登录以管理 2FA、通行密钥和活跃设备会话。",
    signInToManageLinkedIdentities: "登录以管理关联身份和子资料。",
    signInToOpenPrivateVault: "登录以打开私人保险库。",
    signLanguage: "手语",
    signOut: "退出登录",
    signOutAccount: "退出登录账号",
    signedInKurotubeAccountInGood: "已登录的黑管账号状态良好",
    singleEpisode: "单集",
    singleColumnVideoAutoplay: "单列视频自动播放",
    singleTapDanmuToLikeOr: "点按弹幕一次即可点赞或举报",
    sleepReminder: "睡眠提醒",
    sleepTimer: "睡眠定时器",
    sleepTimerEndedPlaybackPaused: "睡眠定时器已结束 — 播放已暂停。",
    slow: "慢",
    small: "小",
    smartDigestQuietHoursWebPush: "智能摘要、安静时段与网页推送",
    snooze10m: "推迟 10 分钟",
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
    submitEncounteredPlaybackIssuesWeLl: "提交你遇到的播放问题，我们会尽快修复，喵~",
    subscriptionReservationNotifications: "订阅/预约通知",
    subscriptions: "订阅",
    subscriptionsExportedAsOpml: "订阅已导出为 OPML",
    subtitleAiDubbing: "字幕与 人工智能 配音",
    subtitleFeedbackMode: "字幕反馈模式",
    subtitleRepositioning: "字幕位置调整",
    subtitleSettings: "字幕设置",
    subtitles: "字幕",
    subtitlesSdhAccessibilityTracks: "字幕、SDH 与无障碍轨道",
    suggestVideosIMightLikeTo: "为你在电视上推荐你可能喜欢的视频。",
    supporterRanksLevelBadges: "支持者等级与级别徽章",
    surfaceColor: "表面颜色",
    switchBetweenHalfFullScreenPlayer: "通过陀螺仪在半屏/全屏播放器之间切换",
    switchProfileVerifyIdentityOrManage: "切换资料、验证身份或管理账号状态",
    takoMascotAnimations: "塔可吉祥物动画",
    tapDanmuToLikeCopyEtc: "点按弹幕即可点赞、复制等",
    tapHereToManageNotificationSettings: "点按此处管理每个已订阅频道的通知设置",
    tappingHomeButtonWhileWatchingContinues: "观看时点按主页按钮，播放将以迷你播放器形式在其他应用上方继续",
    termsOfService: "服务条款",
    textSizeScaling: "文本大小缩放",
    thatNicknameIsAlreadyTaken: "该昵称已被占用。",
    themeStudioAa451: "主题工作室（AA 4.5:1 对比度保护）",
    timer: "计时器",
    today: "今天",
    todaySScreenWatchTime24: "今天的屏幕与观看时长（24 小时）",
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
    totpCodeToDisable: "要禁用的 TOTP 代码",
    totpDisabled: "TOTP 已禁用。",
    totpEnabled: "TOTP 已启用！",
    touchTargetSize: "触摸目标尺寸",
    translationSubtitles: "翻译与字幕",
    triggersKuroMascotBreakSuggestionsDuring: "在持续观看期间触发黑吉祥物休息建议",
    tritanopiaBlueWeak: "蓝色盲（蓝弱）",
    turnOff: "关闭",
    turnOffAccountSecurityNotification: "关闭账号安全通知？",
    turnOffBedtimeModeNow: "立即关闭就寝模式",
    twoFingerDoubleTapToToggle: "双指双击切换弹幕",
    uiSoundEffectsKawaiiSfx: "界面音效（可爱 音效）",
    uidCopied: "UID 已复制",
    ultraHd: "超高清",
    unblock: "取消屏蔽",
    unblockAll: "全部取消屏蔽",
    unfollowedUserMessageAlerts: "未关注用户消息提醒",
    unlockWithPasskey: "使用通行密钥解锁",
    unset: "未设置",
    untitledPlaylist: "未命名播放列表",
    updatePassword: "更新密码",
    updateReadyReloadToApply: "更新已就绪 — 重新加载以应用！",
    updateRemindersForFollowedCreators: "已关注创作者的更新提醒",
    updates: "更新",
    uploadAJpegPngOrWebp: "上传 JPEG、PNG 或 WebP 照片（最大 5 MB）。保存前可以裁剪。",
    uploadOverWiFiOnly: "仅在 Wi-Fi 下上传",
    uploadServiceNotification: "上传服务通知",
    useJpegPngOrWebpScreenshot: "使用 JPEG、PNG 或 WebP 截图。",
    useSdCard: "使用 SD 卡",
    used: "已使用",
    usedForAgeRestrictedContentVerification: "用于年龄限制内容验证。",
    valueAddedServiceNotifications: "增值服务通知",
    vaultQuickHideEnabled: "保险库快速隐藏已启用",
    vaultWillAutomaticallyRelockWhenYou: "当你离开此页面或切换应用时，保险库将自动重新锁定。",
    verificationUnderReview: "验证审核中",
    verified: "已验证",
    verifiedCreatorAccount: "已验证创作者账号",
    verify: "验证",
    verifyParentalAppLockPin: "验证家长/应用锁 PIN",
    verifying: "验证中...",
    vertical: "竖向",
    videoAddedToPrivateVault: "视频已添加到私人保险库。",
    videoNotes: "视频笔记",
    videoQualityOnMobileNetworks: "移动网络下的视频质量",
    videoQualityOnWiFi: "Wi-Fi 下的视频质量",
    videoRemovedFromVault: "视频已从保险库中移除。",
    videoShareCode: "视频分享代码",
    videoSourceDisplaySupportCheck: "视频来源与显示支持检查",
    videos: "视频",
    videos_2: "视频",
    volumeNormalization: "音量标准化",
    warmLowFrequencyPunch: "温暖的低频冲击",
    watch: "观看",
    watchLater: "稍后观看",
    watchOnTv: "在电视上观看",
    watchOnTvAlerts: "在电视上观看提醒",
    watchTimeStatistics: "观看时长统计",
    watched: "已观看",
    watchedThisWeek: "本周已观看",
    watchedToday: "今天已观看",
    watermarkLivePreview: "水印实时预览",
    week: "周",
    weeklyTotal: "每周总计",
    whenAutoplayIsEnabledASuggested: "启用自动播放后，推荐视频将自动播放下一个。",
    whenEnabledNoPushNotificationsWill: "启用后，在勿扰时段内将不会收到推送通知",
    whenEnabledSuspectedHarassmentAndInappropriate: "启用后，疑似骚扰和不当对话将被自动屏蔽",
    whenEnabledWatermarksWillBeAdded: "启用后，发布到动态和评论的图片将添加水印",
    whenEnabledYouWillReceivePush: "启用后，使用应用期间你将收到推送通知",
    whetherToReceiveNotificationsForLikes: "是否接收点赞等操作的通知",
    whoCanPostComments: "谁可以发表评论",
    whoCanPostDanmu: "谁可以发布弹幕",
    whoCanSendPrivateMessages: "谁可以发送私信",
    wiFiOnly: "仅 Wi-Fi",
    writeAShortBioOrAnime: "写一段简短简介或动漫语录...",
    yes: "是",
    youAppearOfflineChangesAreSaved: "你似乎处于离线状态。更改已保存在本地，重新连接后将排队同步。",
    youAreOnTheLatestVersion: "你使用的是最新版本（v1.1.8+Stable.202611292200）。",
    youHaveNotSubscribedToAny: "你尚未订阅任何频道。",
    youWillReceiveNotificationsForComments: "你将收到这些人的评论、弹幕（滚动评论）等通知",
    yourChannel: "你的频道",
    yourScheduledDailyDigestIsReady: "你定时订阅的每日摘要已在通知中就绪。",
    zoom: "缩放",
    zoomToFillScreen: "缩放以填满屏幕",
  },
  actions: {
  },
  dialogs: {
    actionConfirmed: "操作已确认！",
    audioEchoWarning: "音频回声警告",
    closeContributionModal: "关闭贡献弹窗",
    closeFeedDialog: "关闭动态对话框",
    closeModal: "关闭弹窗",
    closeOpmlImportModal: "关闭 OPML 导入弹窗",
    closeShareDialog: "关闭分享对话框",
    confirmKurotubeAction: "确认黑管操作",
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
    overlaysModalDrawerToastSystem: "叠加层、弹窗、抽屉与提示系统：",
    passkeyRegistrationWasCancelledOrFailed: "通行密钥注册已取消或失败。",
    removeFromPlaylist: "从播放列表中移除",
    removedFromSaved: "已从已保存内容中移除",
    signInToCancelATime: "登录以取消时间胶囊。",
    signInToDeleteClips: "登录以删除剪辑。",
    signInToDeleteComments: "登录以删除评论。",
    signInToRemoveYourVote: "登录以移除你的投票。",
    takoAlwaysMakesSureDialogsLook: "塔可总是确保对话框在手机和平板上看起来干净整洁！",
    takoNoticedAnUnexpectedIssueLoading: "塔可发现加载此视图时出现意外问题。请使用下面的操作来恢复。",
    thisIsAKurotubeModalDialog: "这是一个黑管模态对话框，具有流畅的 60FPS 弹簧动画、滚动锁定和一致的按钮布局。",
    videoRemovedFromPlaylist: "视频已从播放列表中移除。",
    vocabularyDeleted: "词汇已删除。",
    warningQualityLoweredDueToNetwork: "警告：由于网络原因，画质已降低！",
    youDoNotHavePermissionTo: "你没有权限取消此时间胶囊。",
    youDoNotHavePermissionTo_2: "你没有权限删除此评论。",
  },
  notifications: {
    simulate: "+ 模拟",
    allNotificationsCleared: "所有通知已清除",
    allNotificationsMarkedAsRead: "所有通知已标记为已读",
    allWatchActivityAndCreatorUpdates: "所有观看活动和创作者更新都将显示在此处。",
    browserNotificationPermissionIsDeniedEnable: "浏览器通知权限已被拒绝。请在浏览器网站设置中启用。",
    building: "构建中...",
    bundleIntoDigest: "合并到摘要",
    clearAll: "全部清除",
    clearNotifications: "清除通知",
    clearSearch: "清除搜索",
    digestIsCurrentlyPausedOrSnoozed: "摘要当前已暂停或已推迟。",
    digestSnoozedFor2Hours: "摘要已推迟 2 小时。",
    hideThisNotification: "隐藏此通知",
    items: "项目",
    justNow: "刚刚",
    loadingMoreNotifications: "正在加载更多通知...",
    localNotificationPermissionIsAvailableBut: "本地通知权限可用，但此本地运行时未配置 VAPID/FCM 后台推送——关闭时的远程后台推送需要服务器部署。",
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
    openFull: "打开全部 →",
    optionsMenu: "选项菜单",
    priority: "优先级",
    priority_2: "优先级：",
    quietHoursActive: "安静时段已开启",
    quietHoursFormatMustBeHh: "安静时段格式须为 HH:mm（00:00 - 23:59）。",
    readAll: "全部已读",
    removeChannelPriority: "移除频道优先级",
    removePriority: "移除优先级",
    searchNotifications: "搜索通知",
    searchNotifications_2: "搜索通知...",
    signInToSaveChannelRules: "登录以保存频道规则。",
    signInToYourAccountTo: "登录账号以保存通知偏好设置。",
    simulateIncomingNotification: "模拟传入通知",
    smartDigest: "智能摘要",
    snooze2h: "推迟 2 小时",
    tapToCollapse: "点按以折叠",
    thisBrowserAndroidWebviewDoesNot: "此浏览器/安卓 网页视图 不支持网页通知 API。提醒仍将发送到你的应用内通知。",
    unread: "未读",
    viewAllNotifications: "查看全部通知",
    watchNow: "立即观看",
    webPushIsReadyToReceive: "获得许可后，网页推送即可接收通知。",
  },
  states: {
    aBExperimentNotFound: "未找到 A/B 实验。",
    aBVariantNotFound: "未找到 A/B 变量。",
    clipNotFoundOrHiddenBy: "剪辑未找到或因审核被隐藏。",
    commentOrPhotoCannotBeEmpty: "评论或照片不能为空。",
    componentFailedToLoad: "组件加载失败",
    danmakuTextCannotBeEmpty: "弹幕文本不能为空。",
    deviceIsStillOfflineCheckWi: "设备仍处于离线状态。请检查 Wi-Fi 或飞行模式。",
    duetRecordingFileIsEmptyOr: "合拍录制文件为空或尚未录制。",
    emptyFile0BytesPleaseChoose: "空文件（0 字节）。请选择有效的视频文件。",
    failedToChangeRole: "更改角色失败",
    failedToCopyJson: "复制 JSON 失败",
    failedToDownloadFeed: "下载动态失败。",
    failedToExportData: "导出数据失败：",
    failedToJoinVoiceChat: "加入语音聊天失败。",
    failedToLoadBundledDemoVideo: "加载内置演示视频资源失败",
    failedToLoadImageForCompression: "加载压缩用图片失败",
    failedToLoadVideoSegment: "加载视频片段失败！",
    failedToLoadXmlFeed: "加载 XML 动态失败。",
    failedToOpenMicrophone: "打开麦克风失败。",
    failedToPublishReactionDuet: "发布反应合拍失败。",
    failedToReadOpmlFile: "读取 OPML 文件失败。",
    failedToRecordCardReview: "记录卡片评价失败。",
    failedToRunOpmlImport: "运行 OPML 导入失败。",
    failedToSubmitContribution: "提交贡献失败。",
    failedToSubmitHighlightVote: "提交高亮投票失败。",
    failedToSubmitReportPleaseSign: "提交举报失败。请先登录。",
    failedToSubmitSuggestion: "提交建议失败。",
    failedToUpdatePlaylist: "更新播放列表失败",
    failedToVote: "投票失败。",
    inboxEmpty: "收件箱为空",
    inputWithError: "带错误的输入",
    interactiveEventNotFoundForThis: "未找到此视频的互动事件。",
    kurotubeIsEngineeredWith60fpsPerformance: "黑管采用 60FPS 性能、错误边界隔离、多语言支持以及覆盖手机、平板、桌面和超宽屏的响应式布局精心打造。",
    loadingOembed: "正在加载 oEmbed...",
    loadingPlaylists: "正在加载播放列表...",
    loadingTopicPosts: "正在加载话题帖子...",
    loadingXmlFeed: "正在加载 XML 动态...",
    loadingYourStudyDeck: "正在加载你的学习卡组...",
    loading: "加载中...",
    noCommunityMarkerSuggestionsForThis: "此视频暂无社区标记建议。",
    noMomentClipsForThisEpisode: "此剧集暂无精彩时刻剪辑",
    noNotesOrBookmarksYet: "暂无笔记或书签",
    noPasskeysRegisteredOnThisAccount: "此账号暂无已注册的通行密钥。",
    noPublicItemsAvailableForThis: "此动态暂无可用的公开内容。",
    noSavedPlaylistsYetCreateYour: "暂无已保存的播放列表。请在下方创建你的第一个播放列表。",
    noSavedVocabularyYet: "暂无已保存的词汇",
    noVideosFromFollowedChannelsYet: "暂无已关注频道的视频",
    noVideosInDatabaseYet: "数据库中暂无视频",
    noteContentOrBookmarkLabelCannot: "笔记内容或书签标签不能为空。",
    offlineModeNoInternetConnectionShowing: "离线模式 — 无互联网连接。正在显示已保存的本地数据。",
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
    uploadingContribution: "正在上传贡献...",
    useVideoOptionsToDownloadOffline: "使用视频选项离线下载。",
    userSessionNotFound: "未找到用户会话。",
    vocabularyEntryNotFound: "未找到词汇条目。",
    wordOrPhraseCannotBeEmpty: "单词或短语不能为空。",
  },
  player: {
    follow: "+ 关注",
    msg_1DayAgo: "1 天前",
    about: "简介",
    active: "活跃",
    adaptsToVideoSourceResolutionScreen: "适配视频来源分辨率与屏幕",
    advanceLyrics025Seconds: "歌词提前 0.25 秒",
    audioDubbingTrack: "音频配音轨道",
    audioModeActive: "音频模式已开启",
    audioTrackChanged: "音频轨道已更改。",
    authenticationRequired: "需要身份验证。",
    backToHome: "返回首页",
    backToMenu: "返回菜单",
    backgroundPlay: "后台播放",
    backgroundPlayDisabled: "后台播放已禁用",
    backgroundPlayEnabled: "后台播放已启用",
    beTheFirstToComment: "来发表第一条评论吧！",
    beTheFirstToSuggest: "来发表第一条建议吧",
    bedtimeModeActiveAutoplayPaused: "就寝模式已开启 — 自动播放已暂停。",
    best560SecondHighlightMomentsStraight: "直接来自原生播放器的最佳 5–60 秒高亮时刻",
    bookmarkSaved: "书签已保存！",
    brightness: "亮度",
    browserWirelessDisplayPickerAvailable: "浏览器无线显示选择器可用。",
    bufferingVideo: "正在缓冲视频",
    by: "作者",
    canvasStreamIsNotSupportedOn: "此设备不支持画布流。",
    captionFileIsInvalidAndCould: "字幕文件无效，无法完全解析。",
    cardTitleEGCharacterName: "卡片标题（例如：角色名称、原声音乐 标题...）",
    castTargetPromptCompleted: "投屏目标提示已完成。",
    cellularNetworkDetectedChoosePlaybackQuality: "已检测到蜂窝网络 — 请选择播放质量。",
    character: "角色",
    checkingAudioDubbingTracks: "正在检查音频配音轨道...",
    clearScreen: "清除屏幕",
    clearSearch: "清除搜索",
    clearXRaySearch: "清除 X 射线搜索",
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
    closeMiniplayer: "关闭小播放器",
    closeSignLanguageWindow: "关闭手语窗口",
    closeXRay: "关闭 X 射线",
    commentDeleted: "评论已删除",
    commentPosted: "评论已发布！",
    commentReported: "评论已举报",
    communityClips: "社区剪辑",
    communityTrackContributors: "社区轨道贡献者",
    containsSpoiler: "包含剧透",
    containsSpoilers: "包含剧透",
    contributionsHub: "贡献中心 →",
    copyFailed: "复制失败",
    createShortNow: "立即创建短视频",
    creatorAuthenticationRequired: "需要创作者身份验证。",
    creatorsCanUploadLrcEnhancedLrc: "创作者可以通过工作室轨道管理器上传 .LRC、增强版 LRC（<mm:ss.xx>）或 .VTT 文件。",
    dailyShortsLimitReached: "已达到每日短视频限额",
    danmakuIsDisabledByTheCreator: "弹幕已被创作者禁用。",
    danmuColor: "弹幕颜色：",
    danmuCopied: "弹幕已复制",
    danmuDisabled: "弹幕已禁用",
    danmuLiked: "弹幕已点赞",
    danmuPosted: "弹幕已发布！",
    danmuReported: "弹幕已举报",
    danmuSent: "弹幕已发送！",
    danmuUnliked: "弹幕已取消点赞",
    defaultView: "默认视图",
    delayLyrics025Seconds: "歌词延迟 0.25 秒",
    describeTypoTranslationFixOrTiming: "描述错别字、翻译修正或时间偏移...",
    describeYourFeedbackOrIssue: "描述你的反馈或问题...",
    dislike: "不喜欢",
    dismissReminder: "关闭提醒",
    donTRecommendThisChannel: "不推荐此频道",
    downloadBlockedWiFiOnlyDownload: "下载已阻止：蜂窝网络下仅 Wi-Fi 下载策略已开启。",
    editedApprovedByOwner: "已由所有者编辑并批准。",
    embedUnavailable: "嵌入不可用",
    embeddingIsNotAllowedForThis: "此视频不允许嵌入。",
    endS: "结束（秒）",
    endSeconds: "结束（秒）",
    endScreenRecommendations: "片尾推荐",
    endTimeMustBeGreaterThan: "结束时间须晚于开始时间。",
    enterParentalPin: "输入家长 PIN",
    errorLoadingMedia: "加载媒体时出错。",
    exitFullscreen: "退出全屏",
    exitFullscreenKaraokeView: "退出全屏卡拉 OK 视图",
    expandPlayer: "展开播放器",
    factDescriptionOrContextForThis: "此时间戳的事实描述或背景...",
    failedSendingFeedback: "发送反馈失败",
    failedToCancelTimeCapsule: "取消时间胶囊失败。",
    failedToCaptureVideoFrame: "截取视频帧失败。",
    failedToCreateScreenshotImageFile: "创建截图图片文件失败。",
    failedToDeleteClip: "删除剪辑失败。",
    failedToLoadEmbedPlayer: "加载嵌入播放器失败。",
    failedToLoadLyricsFile: "加载歌词文件失败。",
    failedToLoadLyricsTrack: "加载歌词轨道失败。",
    failedToLoadShortVideo: "加载短视频失败",
    failedToPostComment: "发表评论失败",
    failedToRecordVideoLoop: "录制视频循环失败。",
    failedToRestartInteractiveStoryPath: "重新开始互动故事路径失败。",
    failedToSaveNote: "保存笔记失败。",
    failedToSaveOffline: "离线保存失败",
    failedToScheduleTimeCapsule: "安排时间胶囊失败。",
    failedToSendXRaySuggestion: "发送 X 射线建议失败。",
    failedToUpdateTimeCapsule: "更新时间胶囊失败。",
    featuredClip: "精选剪辑",
    follow_2: "关注",
    followYourFavoriteCreatorsSoTheir: "关注你喜欢的创作者，他们的短视频就会出现在此标签页中。",
    followers: "关注者",
    following: "正在关注",
    frameSavedToDevice: "帧已保存到设备。",
    fullscreen: "全屏",
    fullscreenKaraokeMode: "全屏卡拉 OK 模式",
    fullscreenKaraokeMode_2: "全屏卡拉 OK 模式",
    hiddenFromRecommendations: "已从推荐中隐藏",
    highlights: "高亮",
    highlightsReelFinishedPlaying: "高亮集锦已播放完毕。",
    includeActiveSubtitleOverlay: "包含活跃字幕叠加层",
    instrumentalMode: "伴奏模式",
    instrumentalUnavailable: "伴奏不可用",
    invalidCaptionFile: "无效的字幕文件：",
    invalidVideoId: "无效的视频 ID。",
    invalidXRayCardCategory: "无效的 X 射线卡片类别。",
    invalidXRayCardImageUrl: "无效的 X 射线卡片图片 URL。",
    jumpTo: "跳转到",
    kurotubeClip: "黑管剪辑",
    likeClip: "点赞剪辑",
    likeShort: "点赞短视频",
    linkCopiedToClipboard: "链接已复制到剪贴板",
    linkMustBeAValidHttp: "链接须为有效的 http(s) URL 或内部路径（/watch/...）。",
    loadingAndParsingLyrics: "正在加载并解析歌词...",
    loadingKurotubeEmbedPlayer: "正在加载黑管嵌入播放器...",
    loadingKurotubeShorts916: "正在加载黑管短视频 9:16...",
    loadingSubtitleLanguages: "正在加载字幕语言...",
    loadingVideo: "正在加载视频...",
    locationSetting: "位置/设置",
    lockScreen: "锁定屏幕",
    lockedTapLock: "已锁定 • 点按锁",
    loopMax5s: "循环（最长 5 秒）",
    loopDuration: "循环时长",
    loopThisLine: "循环此行：",
    lyrics: "歌词",
    lyricsFileContentIsEmptyOr: "歌词文件内容为空或无法读取。",
    lyricsFormatWarnings: "歌词格式警告",
    manageTimeSettings: "管理时间设置",
    markDanmuAsSpoiler: "将弹幕标记为剧透",
    markdownNoteSaved: "标记语言 笔记已保存！",
    markedAsNotInterested: "已标记为不感兴趣",
    mediarecorderRecordingIsNotSupportedOn: "此浏览器不支持 媒体录制器 录制。",
    minimizeToMiniplayer: "最小化到小播放器",
    musicOst: "音乐 / 原声音乐",
    newText: "新",
    nextEpisode: "下一集",
    noCastDevicesFoundOnCurrent: "当前网络中未找到投屏设备。",
    noClipsPublishedYet: "暂无已发布的剪辑",
    noInstrumentalAudioTrackProvidedBy: "创作者未提供伴奏音轨。",
    noLiveShortsRightNow: "现在没有直播短视频",
    noLyricsTrackYet: "暂无歌词轨道",
    noMessagesInTheWaitingRoom: "等候室暂无消息。向创作者和其他观众打个招呼吧！",
    noNativeCastReceiverAvailableIn: "此 网页视图 中没有可用的原生投屏接收器。",
    noShortsFromFollowedChannelsYet: "暂无已关注频道的短视频",
    noSyncedLyricsHaveBeenAdded: "此视频暂未添加同步歌词。",
    noValidTimestampedLyricLinesFound: "此轨道中未找到有效的带时间戳歌词行。",
    noXRayCardsMatchYour: "没有与你的筛选条件匹配的 X 射线卡片。",
    notInterested: "不感兴趣",
    noteTheCreatorHasNotUploaded: "注意：创作者尚未为此视频上传专属伴奏音轨。",
    nowShowing: "正在上映",
    onlyTheVideoOwnerCanEdit: "只有视频所有者可以编辑官方 X 射线卡片。",
    onlyTheVideoOwnerCanModerate: "只有视频所有者可以审核 X 射线卡片建议。",
    openAnyVideoAndPressThe: "打开任意视频，在播放器中按剪辑按钮，裁剪 5–60 秒的片段。",
    openSourceVideo: "打开来源视频",
    original: "原版",
    originalAudio: "原始音频",
    originalAudio_2: "原始音频",
    originalBy: "原作者 ",
    originalVideo: "原始视频",
    originalVideoResolutionStream: "原始视频分辨率流",
    ownerDisabledCapturesForThisVideo: "所有者已禁用此视频的截图功能。",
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
    premiereLive: "首映直播",
    premiereWaitingRoom: "首映等候室",
    preparingMedia: "正在准备媒体...",
    quickShare: "快速分享",
    readyToScanForRemotePlayback: "已就绪，可扫描远程播放/外部显示器。",
    recordedLoopOutputIsEmptyEnsure: "录制的循环输出为空。请确保视频正在播放且支持 CORS。",
    reference: "参考",
    rejectedByVideoOwner: "已被视频所有者拒绝。",
    releaseToMinimize: "松开以最小化",
    resetLyricsOffset: "重置歌词偏移",
    resizeSignLanguageWindow: "调整手语窗口大小",
    restart: "重新开始",
    retakeFrame: "重新截取帧",
    revealClip: "显示剪辑",
    revealVideo: "显示视频",
    sceneXRay: "场景 X 射线",
    scheduledPremiere: "已安排的首映：",
    screenLockedTapLockToUnlock: "屏幕已锁定。点按锁以解锁。",
    screenshotFrame: "截图帧",
    screenshotQuickSharingIsActive: "截图快速分享已开启",
    searchCharactersVoiceActorsMusicOr: "搜索角色、配音演员、音乐或趣闻...",
    searchClipTitleSourceVideoOr: "搜索剪辑标题、来源视频或创作者...",
    searchClips: "搜索剪辑",
    searchShorts: "搜索短视频",
    searchTitleCreatorOrTag: "搜索标题、创作者或 #标签...",
    segments: "片段",
    selectAudioTrack: "选择音频轨道",
    selectLyricsTrack: "选择歌词轨道",
    selectSubtitles: "选择字幕",
    send: "发送",
    sendComment: "发送评论",
    sendFeedback: "发送反馈",
    sendShortsFeedback: "发送短视频反馈",
    sent: "已发送！",
    settingsMenu: "设置菜单",
    shareClip: "分享剪辑",
    shortDescription: "简短简介",
    shortNotFound: "未找到短视频",
    shortSubtitleOptionalEGCv: "简短字幕（可选，例如：CV：神谷浩史）",
    shortXRayCardDescriptionIs: "需要简短的 X 射线卡片简介。",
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
    signInToReact: "登录以回应",
    signInToReport: "登录以举报",
    signInToSaveStoryChoices: "登录以保存故事选择。",
    signInToSendPremiereChat: "登录以发送首映聊天。",
    signInWithAnActiveAccount: "使用活跃账号登录以管理 X 射线卡片。",
    signInWithAnActiveAccount_2: "使用活跃账号登录以提交 X 射线卡片建议。",
    signLanguageInterpreter: "手语翻译",
    signLanguageWindowUseArrowKeys: "手语窗口（使用方向键移动）",
    skip: "跳过",
    sleepModeActiveAutoPlayPaused: "睡眠模式已开启 — 自动播放已暂停。",
    sleepTimerFinishedPlaybackPaused: "睡眠定时器已结束，播放已暂停。",
    spoilerGuardActiveTapToReveal: "剧透防护已开启 — 点按视频以显示",
    spoilerGuardIsHidingThisShort: "剧透防护正在隐藏此短视频，以保护你的观看体验。",
    spoilerHeavyVideo: "重剧透视频",
    startS: "开始（秒）",
    startAndEndTimesMustBe: "开始时间和结束时间须为非负数。",
    stopLoop: "停止循环",
    style: "样式：",
    subOff: "字幕关闭",
    submitToModerationQueue: "提交到审核队列",
    submittingSuggestion: "正在提交建议...",
    subtitleFeedback: "字幕反馈",
    subtitleFeedbackSent: "字幕反馈已发送！",
    subtitlesChanged: "字幕已更改。",
    subtitlesOff: "字幕关闭",
    suggestCard: "推荐卡片",
    suggestXRayCardToCreator: "向创作者推荐 X 射线卡片",
    switchToVideo: "切换到视频",
    switchedBackToOriginalVocals: "已切换回原版人声",
    switchedToOriginalAudioText: "已切换到原始音频与文本",
    syncAdjustment: "同步调整",
    syncedLyricsKaraoke: "同步歌词与卡拉 OK",
    syncedLyricsKaraokeMode: "同步歌词与卡拉 OK 模式",
    tapPlayToStartPlayback: "点按播放以开始播放",
    tapToReveal: "点按以显示",
    tapToRevealClip: "点按以显示剪辑",
    tapToRevealThisXRay: "点按以显示此 X 射线信息",
    theVideoOwnerDisabledFrameLoop: "视频所有者已禁用此视频的帧与循环截取功能。",
    theaterMode: "影院模式",
    thisSdhSubtitleTrackHasA: "此 SDH 字幕轨道的时间戳格式已损坏或无效。",
    thisVideoDoesNotHaveAny: "此视频暂无任何字幕语言轨道。",
    thisVideoIsMarkedAsSpoiler: "此视频已被创作者标记为重剧透。",
    thisVideoOnlyProvidesOriginalAudio: "此视频仅提供原始音频，没有额外的配音音轨。",
    thisWebviewDoesNotExposeNative: "此 网页视图 不公开原生远程播放 API。请复制下方链接，在电视或外部播放器中打开。",
    timeCapsuleCancelled: "时间胶囊已取消。",
    timeCapsuleScheduled: "时间胶囊已安排！",
    timeCapsuleUpdated: "时间胶囊已更新。",
    toChat: "去聊天",
    toggleSignLanguagePip: "切换手语画中画",
    toggleSubtitles: "切换字幕",
    translation: "翻译",
    trending: "热门",
    tryAgain: "重试",
    unavailable: "不可用",
    unlockScreen: "解锁屏幕",
    unlockViaLevelOrCoinShop: "通过等级或金币商店解锁",
    unlockWithPin: "使用 PIN 解锁",
    unmute: "取消静音",
    upNext: "接下来",
    uploaded: "已上传",
    verifiedCreator: "已验证创作者",
    verifyPinExtend: "验证 PIN 并延长",
    videoEnded: "视频已结束",
    videoFailedToLoadCheckConnection: "视频加载失败。请检查连接或重新加载。",
    videoFramePreview: "视频帧预览",
    videoIsNotReadyToCapture: "视频尚未就绪，无法截取。",
    videoLoopSaved: "视频循环已保存。",
    videoMiniplayer: "视频小播放器",
    videoPaused: "视频已暂停",
    videoPaused_2: "视频已暂停。",
    videoPlaying: "视频播放中",
    videoQuality: "视频质量",
    videoSceneXRay: "视频场景 X 射线",
    videoSourceDoesNotAllowCanvas: "视频来源不允许画布录制（CORS）。",
    videoSourceIsRestrictedByCors: "视频来源受 CORS 限制，因此无法导出帧。",
    viewOriginal: "查看原文",
    viewReset: "视图重置",
    vocalsOffInstrumental: "人声：关闭（伴奏）",
    voiceActor: "配音演员",
    volume: "音量",
    waitingRoomActive: "等候室已开启",
    watchFull: "观看完整版",
    watchLater: "稍后观看",
    watchOnKurotube: "在黑管上观看",
    watchPartyRoom: "一起看房间",
    watching: "观看中",
    webpCompact: "WebP（紧凑）",
    willPauseAtEndOfEpisode: "将在剧集结束时暂停",
    writeAComment: "写评论...",
    writeALiveChatMessage: "写直播聊天消息...",
    xRayCardSuggestionNotFound: "未找到 X 射线卡片建议。",
    xRayCardSuggestionSentTo: "X 射线卡片建议已发送到创作者审核队列。",
    xRayCardTitleIsRequired: "需要 X 射线卡片标题。",
    xRayCardTitleMustBe: "X 射线卡片标题须为 80 个字符或更少。",
    xRayVideoInfo: "X 射线视频信息",
  },
  downloads: {
    allOfflineVideosRemoved: "所有离线视频已移除",
    allOfflineVideosWereRemovedDownload: "所有离线视频已被移除。下载你喜欢的视频，无需移动数据即可观看。",
    deleteAllDownloadedVideos: "删除所有已下载的视频？",
    downloadPausedBecauseDownloadOverWi: "由于在蜂窝连接上启用了 \"仅在 Wi-Fi 下下载\"，下载已暂停。",
    downloaded: "已下载",
    downloads: "下载",
    fileSize: "文件大小",
    formatCodec: "格式与编解码器",
    free: "免费",
    internalAppStorage: "应用内部存储",
    loadingMoreDownloadedVideos: "正在加载更多已下载的视频...",
    manage: "管理",
    noDownloadedVideosYet: "暂无已下载的视频",
    noOfflineVideosToPlay: "没有可播放的离线视频",
    offlineDemoDownloadsRestored: "离线演示下载已恢复",
    offlineFileDetails: "离线文件详情",
    offlineVideoOptions: "离线视频选项",
    playAll: "全部播放",
    playOfflineVideo: "播放离线视频",
    playingOffline: "正在离线播放",
    removeFromOfflineStorage: "从离线存储中删除",
    restoreOfflineDemoCollection: "恢复离线演示合集",
    smartRecommendedDownloads: "智能推荐下载",
    storage: "存储",
    targetQuality: "目标画质",
    title: "标题",
    videosBelowCanBePlayedAnytime: "以下视频无需互联网连接或移动数据，随时可以播放。",
    wiFiOnlyOn: "仅 Wi-Fi 已开启",
    yesDeleteAll: "是，全部删除",
  },
  community: {
    attachment: "[附件]",
    add: "+ 添加",
    addWatchlist: "+ 添加到观看列表",
    msg_1Hour: "+1 小时",
    msg_30Coins: "+30 金币",
    msg_1TapFill: "一键填充",
    msg_100Completed: "100% 已完成",
    msg_15Seconds: "15 秒",
    msg_2DaysAgo: "2 天前",
    msg_25VotingOptions: "2–5 个投票选项",
    msg_30Seconds: "30 秒",
    msg_5DaysAgo: "5 天前",
    msg_5Seconds: "5 秒",
    msg_60Seconds: "60 秒",
    accept: "接受",
    acceptRequest: "接受请求",
    accountIsRestricted: "账号受限。",
    activeTitles: "活跃称号",
    addAShortNoteOptional: "添加简短备注（可选）...",
    addChannels: "添加频道",
    addPoll: "添加投票",
    addToCategory: "添加到分类",
    addToPlaylist: "添加到播放列表",
    addYourQuoteComment: "添加你的引用评论...",
    addedToWatchLater: "已添加到稍后观看",
    airing: "正在播出",
    airingNow: "正在播出",
    allHours: "全部时间",
    allSubscriptions: "全部订阅",
    allowFollowersToParticipateBySending: "允许粉丝通过发送帖子和回复参与",
    allowFollowersToSubmitPostsIn: "允许粉丝在你的帖子标签页中提交帖子",
    analytics: "数据分析",
    animatedGifBannerUploaded: "动图横幅已上传！",
    animationAndSeriesCollectionsCuratedBy: "由创作者精选的动画和剧集合集。",
    animeSeries: "动漫 / 剧集",
    animeFanClubsCuratedTopicsChat: "动漫粉丝俱乐部、精选话题、聊天室和一起看活动。",
    appearanceIdentityStudioLinks: "外观、身份和工作室链接",
    approved50Exp: "已批准（+50 经验值）",
    archiveChat: "归档聊天",
    attachImage: "附加图片",
    attachKurotubeVideo: "附加黑管视频",
    attachPhoto: "附加图片",
    attachVideo: "附加视频",
    attachedVideo: "已附加的视频",
    attachment_2: "附件",
    audioDubbing: "音频配音",
    autoPublish: "自动发布",
    autoPublishSchedule: "自动发布计划",
    automaticallySyncedForEveryVideoAnd: "你观看的每个视频和短视频都会自动同步。",
    avatarUpdated: "头像已更新！",
    backToCircleDirectory: "返回圈子目录",
    backToMessagesList: "返回消息列表",
    backToProfileMenu: "返回个人资料菜单",
    backToSeriesHub: "返回剧集中心",
    backToToday: "返回今天",
    banFromCircle: "从圈子中封禁",
    bannedMembers: "已封禁成员",
    bannerSafeArea: "横幅安全区",
    beFriendlyRespectFellowMembersNo: "友善对待并尊重其他成员\\n无标签剧透禁止",
    beFriendlyAndRespectFellowMembers: "友善对待并尊重其他成员。",
    blockUser: "屏蔽用户",
    bookmarkFavoriteTimestamp: "收藏喜欢的时间戳",
    bookmarkMomentStartSec: "收藏时刻开始（秒）",
    braveSoulGoForgeThoseTrending: "勇敢的灵魂！去打造那些热门评论吧！",
    broadcasts: "广播",
    byPopularity: "按人气",
    calendar: "日历",
    cannotSanctionTheCircleOwner: "无法处罚圈子所有者。",
    cannotSendMessageDueToAn: "由于存在有效屏蔽，无法发送消息。",
    cannotStartAConversationBecauseOne: "由于一方屏蔽了另一方，无法开始对话。",
    canvasIsUnavailableInNonBrowser: "在非浏览器环境中无法使用画布。",
    capsuleTimezone: "胶囊时区",
    categories: "分类",
    categoriesMenu: "分类菜单",
    categoriesOfChannels: "频道分类",
    categorizeThisChannelForEasierAccess: "为此频道分类，方便访问",
    categoryDeleted: "分类已删除。",
    categoryFilter: "分类筛选：",
    categoryNameCannotBeEmpty: "分类名称不能为空。",
    categoryOptions: "分类选项",
    categoryTitle: "分类标题...",
    categoryUpdated: "分类已更新！",
    ch: "频道",
    changeBanner: "更换横幅",
    changeWatchlistStatus: "更改观看列表状态",
    channelBannerUpdated: "频道横幅已更新！",
    channelBio: "频道简介",
    channelBioMax3000Words: "频道简介最多 3000 词",
    channelCategoriesUpdated: "频道分类已更新！",
    channelClub: "频道俱乐部",
    channelCommunityLinkCopiedToClipboard: "频道社区链接已复制到剪贴板！",
    channelDisplayName: "频道显示名称",
    channelIdentity: "频道身份",
    channelLinkCopiedToClipboard: "频道链接已复制到剪贴板！",
    channelName: "频道名称",
    channelNameCannotBeEmpty: "频道名称不能为空",
    channelNotFound: "未找到频道",
    channelSavedToCategory: "频道已保存到分类！",
    channelUrl: "频道 URL",
    channels: "频道",
    channelsSelected: "个频道已选",
    channelsYouFollowAreHiddenFrom: "你关注的频道对访客隐藏",
    chatAttachment: "聊天附件",
    chatRoomIsQuietSayHello: "聊天室很安静。向成员们打个招呼吧！",
    chatRoomModerationRules: "聊天室管理与规则",
    chatRooms: "聊天室",
    choosePhotoFromDevice: "从设备选择图片",
    chooseVideoToSend: "选择要发送的视频",
    circleBanRemoved: "圈子封禁已解除。",
    circleCategory: "圈子分类",
    circleInviteCode: "圈子邀请码",
    circleModerationSettingsSaved: "圈子管理设置已保存！",
    circleName: "圈子名称",
    circleNameIsRequired: "需要圈子名称。",
    circleNotFound: "未找到圈子。",
    circleOwnerCannotLeaveBeforeDeleting: "圈子所有者在删除或转让所有权之前无法离开。",
    circleRules: "圈子规则",
    circleRules1PerLine: "圈子规则（每行 1 条）",
    circlesCommunities: "圈子与社区",
    claimEpisodeTranslationOrVoiceDubbing: "领取剧集翻译或配音任务，上传你的轨道，并在创作者批准后获得公会悬赏。",
    claimedBy: "领取者",
    classicBroadcastAlmanac: "经典播出年鉴",
    clipsMoments: "剪辑与瞬间",
    closeComposer: "关闭编辑器",
    closeForm: "关闭表单",
    closeImage: "关闭图片",
    closeOptions: "关闭选项",
    closePreview: "关闭预览",
    collapseReplies: "折叠回复",
    collectionOfVideosYouHaveLiked: "你点赞过的视频合集。",
    commentCannotBeEmpty: "评论不能为空。",
    commentOptions: "评论选项",
    commentsDanmaku: "评论 / 弹幕",
    commentsAreTurnedOffByThe: "创作者已关闭此视频的评论。",
    communityRequested: "社区请求",
    communityScoreDistribution: "社区评分分布",
    communitySettings: "社区设置",
    completed: "已完成",
    connectedLinks: "已连接链接",
    contextNoteOrTranslationStyle: "上下文备注或翻译风格...",
    contributionNotFound: "未找到贡献。",
    contributionsAreDisabledByTheVideo: "视频所有者已禁用贡献。",
    conversationArchived: "对话已归档。",
    conversationNotFound: "未找到对话。",
    conversations: "对话",
    copyInviteCode: "复制邀请码",
    create: "创建",
    createCategory: "创建分类",
    createCircle: "创建圈子",
    createGroup: "创建群组",
    createGroupChat: "创建群聊",
    createGroupChatMax50: "创建群聊（最多 50 人）",
    createNewChatRoom: "创建新聊天室",
    createNewCommunityCircle: "创建新社区圈子",
    createNewPlaylist: "创建新播放列表",
    createPoll: "创建投票",
    createPoll_2: "创建投票",
    createPost: "创建帖子",
    createTrackQuest: "创建轨道任务",
    createYourFirstCircleForAnime: "为动漫、讨论话题或频道粉丝俱乐部创建你的第一个圈子！",
    creatorViewerOnKurotube: "黑管上的创作者和观众。",
    creatorLiveStreamsWillAppearHere: "创作者直播将自动出现在这里。",
    creatorQuickTemplates: "创作者快速模板",
    curatedMultiSeasonEpisodesAutoTracked: "精选多季剧集、自动跟踪进度和观看列表管理。",
    curatedVideoAndAnimationCreatorOn: "黑管上精选的视频和动画创作者。",
    daytime: "白天",
    decline: "拒绝",
    declineRequest: "拒绝请求",
    deleteCategory: "删除分类",
    deleteComment: "删除评论",
    deleteMessage: "删除消息",
    deletePost: "删除帖子",
    demoteToMember: "降为成员",
    describeTheFocusOfThisCircle: "描述这个圈子的主题...",
    directMessages: "私信",
    discoverSeries: "发现剧集",
    discussion: "讨论",
    discussionPosted: "讨论已发布！",
    dislikeComment: "不喜欢评论",
    dismissCard: "关闭卡片",
    doesNotMeetSyncOrAudio: "尚未达到同步或音频质量标准。",
    downloadPausedBecauseDownloadOverWi: "由于在蜂窝网络上启用了“仅通过 Wi-Fi 下载”，下载已暂停。",
    downloadPausedBecauseDownloadOverWi_2: "由于在蜂窝网络上“仅通过 Wi-Fi 下载”模式已激活，下载已暂停。",
    downloadPngMemoryCard: "下载 PNG 回忆卡",
    downloadVideoSaveOffline: "下载视频（离线保存）",
    dropped: "已弃坑",
    dubbingAudioFormatMustBeMp3: "配音音频格式必须为 .mp3、.wav、.ogg、.webm、.m4a 或 .mp4。",
    dynamicPost: "动态帖子",
    earlier: "更早",
    editCategory: "编辑分类",
    editCategory_2: "编辑分类",
    editChannel: "编辑频道",
    editMessage: "编辑消息",
    editPost: "编辑帖子",
    editPost_2: "编辑帖子",
    editTimeCapsule: "编辑时间胶囊",
    edited: "已编辑",
    editingMessage: "正在编辑消息...",
    emojiReaction: "表情回应",
    enterACircleInviteCode: "输入圈子邀请码。",
    episodeTitleAndReferenceVideoAre: "需要剧集标题和参考视频。",
    episodes: "剧集",
    episodesWatched: "已观看的剧集",
    eventNotFound: "未找到活动。",
    eventTitle: "活动标题",
    exampleMangaSpoilers: "例如：manga-spoilers",
    exampleMechaAnimeFanClub: "例如：机甲动漫粉丝俱乐部",
    exampleSpecialEpisodeWatchParty: "例如：特别集一起看派对",
    exploreCircles: "探索圈子",
    exploreVideos: "探索视频",
    failedToCreateCircle: "创建圈子失败。",
    failedToCreateEvent: "创建活动失败。",
    failedToCreateGroup: "创建群组失败。",
    failedToCreateQuestRequest: "创建任务请求失败。",
    failedToCreateRoom: "创建房间失败。",
    failedToExportMemoryCard: "导出回忆卡失败。",
    failedToGenerateMemoryPng: "生成回忆 PNG 失败。",
    failedToImportPlaylistsJson: "导入播放列表 JSON 失败。",
    failedToInitialize2dCanvasContext: "初始化 2D 画布上下文失败。",
    failedToPostSeriesDiscussion: "发布剧集讨论失败。",
    failedToProcessAvatar: "处理头像失败：",
    failedToProcessBanner: "处理横幅失败：",
    failedToProcessQuestClaim: "处理任务领取失败。",
    failedToQuoteRepost: "引用转发失败。",
    failedToRenderMemoryCardPreview: "无法渲染记忆卡片预览。",
    failedToRepost: "转发失败。",
    failedToSavePost: "保存帖子失败。",
    failedToSaveProfile: "保存个人资料失败",
    failedToSaveSettings: "保存设置失败。",
    failedToSendChatRoomMessage: "发送聊天室消息失败。",
    failedToSendComment: "发送评论失败。",
    failedToSendMessage: "发送消息失败。",
    failedToSendToThisUser: "发送给该用户失败。",
    failedToShareVideoToChat: "将视频分享到聊天失败。",
    failedToUnfollow: "取消关注失败",
    failedToUpdateFollowStatus: "更新关注状态失败",
    failedToUpdateMembership: "更新会员资格失败。",
    failedToUpdateWatchlist: "更新观看列表失败。",
    fanForum: "粉丝论坛",
    fanForumOpenFollowersCanAlso: "粉丝论坛公开——关注者也可以创建帖子。",
    featuredAnimatedSeriesOnKurotube: "黑管上的精选动画系列。",
    featuredPostPinnedToTop: "精选帖子已置顶",
    flashbackOfWatchedVideosMomentClips: "过去几年观看过的视频、精彩瞬间片段和徽章回顾",
    followAtLeast1SeriesFirst: "请先至少关注 1 个系列，才能将日程导出到日历 (.ics)。",
    followCreatorsFirstToAddThem: "请先关注创作者，才能将其添加到分类。",
    followThisChannel: "关注此频道",
    followYourFavoriteCreatorsBelowSo: "关注下方你喜欢的创作者，这样他们会直接出现在你的订阅列表和分类中。",
    followedChannelsHaveNoVideoUploads: "关注的频道暂无视频上传。",
    followerDiscussionForum: "关注者讨论论坛",
    followerPostsEnabled: "已启用关注者帖子",
    followersFollowingListIsPrivatePer: "关注者和正在关注列表根据隐私设置设为私密。",
    followingSeries: "正在关注系列！",
    fullSchedule: "完整日程",
    gallery: "画廊",
    generalTopic: "通用话题",
    generateNewCode: "生成新代码",
    group: "群组",
    groupChat: "群聊",
    groupChatNameIsRequired: "群聊名称为必填项。",
    groupChatName: "群聊名称...",
    groupChatsSupportUpTo50: "群聊最多支持 50 名成员。",
    haveAnInviteCodeEnterCode: "有邀请码？输入代码...",
    hideFollowingList: "隐藏正在关注列表",
    hideSceneStrip: "隐藏场景条",
    hideSpoilers: "隐藏剧透",
    highQualityAnimationMusicVideoAnd: "高质量动画、音乐视频和独立纪录片频道。",
    history: "历史记录",
    historyOptions: "历史记录选项",
    image: "图片",
    imagePreview: "图片预览",
    importJson: "导入 JSON",
    inProgress: "进行中",
    incognitoModeIsActiveCurrentWatches: "无痕模式已开启：当前观看记录和私密保险库项目绝不会添加到回忆中。",
    incomingMessageRequests: "收到的消息请求",
    independentCreativeChannelOnKurotubeShowcasing: "黑管上的独立创意频道，展示原创动画、J-pop 音乐视频、幕后纪录片和独家视觉作品。",
    interactionVisibility: "互动与可见性",
    invalidChatRoomName: "聊天室名称无效。",
    invalidReleaseTime: "发布时间无效。",
    invalidSeasonForThisSeries: "该系列的季无效。",
    inviteCodeIsInvalidOrExpired: "邀请码无效或已过期。",
    inviteCodeUpdated: "邀请码已更新。",
    isNotSomeoneYouFollowAccept: "不是你关注的人。接受消息请求吗？",
    isTyping: "正在输入...",
    join: "加入",
    joinRequestSentToModerators: "加入请求已发送给管理员！",
    joinRequests: "加入请求",
    joinRoom: "加入房间",
    joinThisCircleFirstToSend: "请先加入此圈子才能发送消息。",
    joinedOnOct142025: "于 2025 年 10 月 14 日加入",
    k: "千",
    kickMember: "踢出成员",
    kidsProfileName: "儿童个人资料名称...",
    kurotubeStickers: "黑管贴纸",
    kurotubeUser: "黑管用户",
    languageAndSubtitleSupportIsAvailable: "语言和字幕支持提供印度尼西亚语、英语（美国）、英语（英国）、日语、韩语、普通话、西班牙语、法语、德语、葡萄牙语、阿拉伯语、泰语、越南语和俄语。",
    languageAndTrackLabelAreRequired: "语言和轨道标签为必填项。",
    languageCodeIsRequired: "语言代码为必填项。",
    latest: "最新",
    latestAnimation: "最新动画",
    levelTier: "等级",
    library: "库",
    liked: "已点赞",
    likedClip: "已点赞片段",
    likedVideos: "已点赞视频",
    likedVideos_2: "已点赞视频",
    linkCopied: "链接已复制！",
    linkVideo: "链接视频",
    links: "链接",
    loadingChannel: "正在加载频道...",
    loadingCircle: "正在加载圈子...",
    loadingCircles: "正在加载圈子...",
    loadingComments: "正在加载评论...",
    loadingMemoriesArchive: "正在加载回忆存档...",
    loadingQuestBoard: "正在加载任务板...",
    loadingSchedule: "正在加载日程...",
    loadingSeries: "正在加载系列...",
    m: "百万",
    managePlaylistsInStudio: "在工作室中管理播放列表",
    markAsSpoiler: "标记为剧透",
    markCommentAsSpoiler: "将评论标记为剧透",
    markWatched: "标记为已看",
    maximum9ImagesPerPost: "每个帖子最多 9 张图片。",
    maximumGifFileSizeIs15: "动图 文件最大为 15 MB",
    member: "成员",
    memberBannedFromCircle: "成员已被踢出圈子。",
    memberKicked: "成员已被踢出。",
    members: "成员",
    membersList: "成员列表",
    memoriesCategoryFilter: "回忆分类筛选",
    memoriesTimezone: "回忆时区",
    memoryCardIsReadyToShare: "记忆卡片已准备好分享！",
    memoryCardSharingCancelled: "记忆卡片分享已取消。",
    message: "消息",
    messageFilteredSmartFilterBlockedWords: "消息已被过滤（智能筛选 / 屏蔽词）——点按以显示",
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
    muteRemoved: "已取消静音。",
    muteUser: "静音用户",
    myCircles: "我的圈子",
    myClip: "我的片段",
    mySubmissions: "我的提交",
    new1On1Chat: "新 1 对 1 聊天",
    newCategory: "新分类",
    newCategory_2: "新分类",
    newCategoryCreated: "新分类已创建！",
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
    noCategoriesYetTapNewCategory: "暂无分类。点按\"+ 新分类\"进行创建。",
    noChannelCategoriesYet: "暂无频道分类。",
    noChannelsInThisCategoryYet: "此分类中暂无频道。",
    noCirclesFoundYet: "暂未找到圈子",
    noCommentsYetBeTheFirst: "暂无评论。快来发表第一条评论吧！",
    noCommentsYetBeTheFirst_2: "暂无评论。快来发表第一条吧！",
    noConversationsInThisTabYet: "此标签页中暂无对话。",
    noDiscussionsYet: "暂无讨论。",
    noEpisodesAddedToThisSeason: "本季暂未添加剧集。",
    noFollowedChannelsYet: "暂无关注的频道",
    noHistoryMatchesYourFilters: "没有符合筛选的历史记录。",
    noLiveStreamsRightNow: "目前没有直播",
    noMatchingCategories: "没有匹配的分类。",
    noMatchingSeriesFound: "未找到匹配的系列。",
    noMessagesYet: "暂无消息",
    noMessagesYetStartAConversation: "暂无消息。开始对话或分享你喜欢的视频吧！",
    noPostsInThisCategoryYet: "此分类中暂无帖子。",
    noPostsInThisCircleYet: "此圈子中暂无帖子。",
    noRequestsMatchingThisFilter: "没有符合此筛选的请求。",
    noScheduledEpisodesMatchThisFilter: "没有符合此筛选的已安排剧集。",
    noSpamHarmfulLinksOrUnmarked: "无垃圾信息、有害链接或未标记的剧透。",
    noVideos: "无视频",
    noVideosInThisCollectionYet: "此合集中暂无视频。",
    noVideosToPlay: "没有可播放的视频",
    noWatchActivityYet: "暂无观看活动。",
    noWatchPartyEventsScheduledYet: "暂无已安排的观看派对活动。",
    noWatchlistItemsInThisStatus: "此状态下没有观看列表项目。",
    none: "无",
    notAuthorizedToDeleteThisMessage: "无权删除此消息。",
    notAuthorizedToEditThisPost: "无权编辑此帖子。",
    notificationPreferenceUpdated: "通知偏好已更新。",
    off0s: "关闭（0 秒）",
    offAir: "停播",
    oldestReleases: "最早发布",
    onKurotube: "在黑管上",
    onAir: "正在直播",
    ongoing: "进行中",
    onlyCreatorsOrAdminsCanManage: "只有创作者或管理员可以管理系列。",
    onlyTheCircleOwnerCanChange: "只有圈子所有者可以更改管理员角色。",
    onlyTheCircleOwnerOrModerators: "只有圈子所有者或管理员可以执行此操作。",
    onlyTheClaimerOrAnAdmin: "只有认领者或管理员可以解除此认领。",
    onlyTheVideoOwnerCanChange: "只有视频所有者可以更改投稿权限。",
    onlyTheVideoOwnerOrAn: "只有视频所有者或管理员可以批准/拒绝此投稿。",
    openHistory: "打开历史记录",
    openVideoDetails: "打开视频详情",
    originalPostNotFound: "找不到原帖。",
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
    playlistName: "播放列表名称...",
    playlistOptions: "播放列表选项",
    playlistTitle: "播放列表标题",
    playlistsExportedToJson: "播放列表已导出为 JSON！",
    pleaseSignInFirstToSave: "请先登录才能保存到观看列表。",
    pleaseSignInFirstToSubmit: "请先登录才能提交投稿。",
    pleaseSignInFirst: "请先登录。",
    pleaseSignInToFollowThis: "请登录以关注此系列。",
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
    posting: "正在发布...",
    posts: "帖子",
    prev: "上一页",
    previousDate: "上一个日期",
    previousDay: "上一天",
    previousMonth: "上个月",
    privateApprovalCode: "私密（审批 / 代码）",
    privateFollowingList: "私密正在关注列表",
    privateVideos: "私密视频",
    profileAndChannelUpdated: "个人资料和频道已更新！",
    publicInstantJoin: "公开（即时加入）",
    publicOpenForum: "公开 • 公开论坛",
    publicVideos: "公开视频",
    publish: "发布",
    publishEvent: "发布活动",
    publishFailed: "发布失败",
    publishRequest: "发布请求",
    questBoard: "任务板",
    questClaimReleased: "任务认领已解除。",
    questClaimedSubmitYourTrack: "任务已认领！提交你的曲目。",
    questRequestPublished: "任务请求已发布！",
    quoteRepostPublished: "引用转发已发布！",
    ratingScoreMustBeBetween1: "评分必须在 1 到 10 之间。",
    ratings: "评分",
    recentConversations: "最近对话",
    recentlyAdded: "最近添加",
    recentlyFollowed: "最近关注",
    recentlySubscribed: "最近订阅",
    referenceVideoNotFoundInDatabase: "数据库中未找到参考视频。",
    refreshMemories: "刷新回忆",
    rejectionNote: "拒绝理由：",
    relatedZone: "相关专区",
    releaseCalendar: "发布日历",
    releaseScheduleNotFound: "未找到发布日程。",
    release: "发布：",
    released: "已发布",
    remind: "提醒",
    remindMe: "提醒我",
    reminded: "已提醒",
    reminderEnabledYouWillBeNotified: "提醒已开启！发布时你会收到通知。",
    reminderRemoved: "提醒已移除。",
    reminderTurnedOff: "提醒已关闭。",
    removeAttachedVideo: "移除附加视频",
    removeFromHistory: "从历史记录中移除",
    removeFromHistory_2: "从历史记录中移除",
    removeLink: "移除链接",
    removeNewImage: "移除新图片",
    removeOption: "移除选项",
    removedFromWatchHistory: "已从观看历史中移除",
    removedFromWatchLater: "已从稍后观看中移除",
    reply: "回复",
    replyAdded: "已添加回复",
    replyToMessage: "回复消息",
    replyingTo: "正在回复",
    reportCircle: "举报圈子",
    reportMessage: "举报消息",
    reportPost: "举报帖子",
    repost: "转发",
    repostPreview: "转发预览",
    repostedToFeed: "已转发到动态！",
    requestDeclined: "请求已被拒绝。",
    requestNotFound: "未找到请求。",
    requestToJoin: "请求加入",
    resetDraft: "重置草稿",
    resetDraft_2: "重置草稿",
    resumeHistory: "恢复历史记录",
    rsvpCancelled: "RSVP 已取消。",
    rules1PerLine: "规则（每行 1 条）",
    saveChanges: "保存更改",
    saveChannelToCategory: "将频道保存到分类",
    saveChannelTo: "将频道保存到...",
    saveToWatchLater: "保存到稍后观看",
    savedOffline: "已离线保存",
    savedPlaylistsArePrivate: "已保存的播放列表为私密",
    savedTitles: "已保存标题",
    savedToWatchLater: "已保存到稍后观看",
    scheduleAsTimeCapsuleConfidentialUntil: "安排为时间胶囊（解锁前保密）",
    schedulePost: "安排帖子",
    scheduleRelease: "安排发布",
    scheduleWatchParty: "安排观看派对",
    searchCategories: "搜索分类",
    searchCategories_2: "搜索分类...",
    searchCategory: "搜索分类",
    searchCircleNameOrTopic: "搜索圈子名称或 #话题...",
    searchConversations: "搜索对话",
    searchConversations_2: "搜索对话...",
    searchInChat: "在聊天中搜索",
    searchKurotubeVideosToAttach: "搜索要附加的黑管视频...",
    searchMessagesOrVideoTitles: "搜索消息或视频标题...",
    searchNameOrUsername: "搜索姓名或 @用户名...",
    searchPosts: "搜索帖子",
    searchPostsOrTopics: "搜索帖子或话题...",
    searchSeriesOrTag: "搜索系列或 #标签...",
    searchUsersToDm: "搜索要私信的用户...",
    searchVideoOrLanguage: "搜索视频或语言...",
    searchVideoTitle: "搜索视频标题...",
    searchVideoTitlesOrCreatorsIn: "在历史记录中搜索视频标题或创作者...",
    seasonNotFound: "未找到季。",
    seasonTitleIsRequired: "季标题为必填项。",
    seasonsArchiveWatchlist: "季存档与观看列表",
    selectAVideoForWatchParty: "为观看派对选择一个视频。",
    selectAtLeast1OtherMember: "请至少选择 1 名其他成员以创建群聊。",
    selectOrStartAChat: "选择或开始聊天",
    selectVideo: "选择视频",
    sendMessage: "发送消息",
    sendRealTime1On1: "发送实时 1 对 1 消息，或创建最多 50 名成员的群组并分享黑管视频。",
    sendRoomMessage: "发送房间消息",
    seriesCatalog: "系列目录",
    seriesNotFound: "未找到系列。",
    seriesSpotlight: "系列聚焦",
    seriesTitleIsRequired: "系列标题为必填项。",
    seriesLevelDiscussionIsSeparateFrom: "系列级讨论与单个剧集评论和弹幕是分开的。",
    shareAClipAnimeTheoryOr: "分享片段、动漫理论或你的下一次更新...",
    shareAPreviewTheoryOrNext: "分享预览、理论或下一次更新...",
    shareAnnouncementsProductionClipsOrQuestions: "分享公告、制作片段或问题...",
    shareLink: "分享链接",
    shareMemoryCard: "分享记忆卡片",
    sharePost: "分享帖子",
    shareTheoriesOrSeriesLevelReview: "分享理论或系列级评论...",
    shareToDynamicPostsFeed: "分享到动态帖子动态",
    shareVideoLink: "分享视频链接",
    shareVideoToChatPost: "分享视频到聊天 / 帖子",
    showAllCategories: "显示所有分类",
    showOrHideSceneStrip: "显示或隐藏场景条",
    shows: "节目",
    signInToClaimRequests: "请登录以认领请求。",
    signInToCreateAPlaylist: "请登录以创建播放列表。",
    signInToCreateASubtitle: "请登录以创建字幕/配音请求。",
    signInToDiscussThisSeries: "请登录以讨论此系列。",
    signInToEnableReleaseReminders: "请登录以启用发布提醒。",
    signInToExportFollowedSeries: "请登录以导出关注系列的日历。",
    signInToFollowThisSeries: "请登录以关注此系列。",
    signInToLikePosts: "请登录以点赞帖子。",
    signInToManageYourWatchlist: "请登录以管理你的观看列表",
    signInToMarkEpisodeProgress: "请登录以标记剧集进度。",
    signInToRateThisSeries: "请登录以评价此系列。",
    signInToReviewContributions: "请登录以审核投稿。",
    signInToSave: "登录以保存",
    signInToSaveToWatch: "登录以保存到稍后观看",
    signInToSaveToYour: "登录以保存到你的观看列表。",
    signInToSendVideosTo: "请登录以将视频发送到私信或群聊。",
    signInToSharePosts: "请登录以分享帖子。",
    signInToUpvoteRequests: "请登录以顶起请求。",
    signInToUpvote: "请登录以顶起。",
    signInToViewFollowedChannels: "登录以查看关注的频道",
    signInToVoteInPolls: "请登录以在投票中投票。",
    signInToYourKurotubeAccount: "登录你的黑管账号以发送私信并加入实时群聊。",
    simulcastReleaseCalendar: "同步发布日历",
    slowModeSeconds: "慢速模式（秒）",
    sortBy: "排序方式",
    start1On1Chat: "开始 1 对 1 聊天",
    startWatchingAnyVideoOrShort: "开始观看任何视频或短视频——你的活动会直接出现在这里。",
    startsAt: "开始于",
    subProfileWithKidFriendlyContent: "带有儿童友好内容筛选的子个人资料",
    submitTrack: "提交曲目",
    subscriptionOptions: "订阅选项",
    subscriptionsExportedToOpml: "订阅已导出为 OPML",
    subscriptionsFeed: "订阅动态",
    subtitleDubbingQuestBoard: "字幕与配音任务板",
    subtitleFileHasNoValidDialogue: "字幕文件没有有效的对话提示。",
    subtitleFormatMustBeVttSrt: "字幕格式必须为 .vtt、.srt 或 .ass/.ssa。",
    tapAnyHighlightedDateToInspect: "点按任意高亮日期以查看发布",
    tapCardForProfileFullCatalog: "点按卡片以查看个人资料和完整目录",
    targetEpisode: "目标剧集",
    targetUserNotFound: "未找到目标用户。",
    targetVideo: "目标视频",
    targetVideoNotFound: "未找到目标视频。",
    tellViewersAboutYourChannelAnd: "告诉观众你的频道和上传日程...",
    the15MinutePostEditWindow: "15 分钟帖子编辑窗口已过期。",
    theAccountOwnerHasHiddenSaved: "账号所有者已根据其隐私偏好隐藏了已保存的播放列表。",
    theChannelOwnerHasTemporarilyDisabled: "频道所有者已暂时停用关注者的帖子。",
    theCreatorDisabledCommunityContributionsFor: "创作者已停用此视频的社区投稿。",
    thisRequestHasAlreadyBeenFulfilled: "此请求已被满足。",
    thisUserDoesNotAcceptIncoming: "此用户不接受收到的消息。",
    timeCapsule: "时间胶囊",
    timeCapsuleMode: "时间胶囊模式",
    timeCapsuleUnlockTime: "时间胶囊解锁时间",
    timeCapsuleCommentContentIsLocked: "时间胶囊评论内容在解锁时间前处于锁定状态。",
    today: "今天",
    toggleWatchlist: "切换观看列表",
    tomorrow1200: "明天 12:00",
    tonight1900: "今晚 19:00",
    topComments: "热门评论",
    topRated: "评分最高",
    topic: "话题",
    topicTag: "话题标签",
    totalEpisodes: "总剧集",
    trackType: "轨道类型",
    translateComment: "翻译评论",
    tryChangingYourSearchKeywordsOr: "尝试更改搜索关键词或选择“全部”筛选。",
    unableToOpenConversation: "无法打开对话。",
    unableToOpenDmConversation: "无法打开私信对话。",
    unclaim: "解除认领",
    unfollow: "取消关注",
    unfollowedSeries: "已取消关注系列。",
    unsupportedFormatChoosePngJpgJpeg: "不支持的格式。请选择 .png、.jpg、.jpeg、.heic 或 .gif",
    upTo9Images: "最多 9 张图片",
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
    viewKurowrapped: "查看黑包裹",
    viewPlaylist: "查看播放列表",
    viewPlaylistDetails: "查看播放列表详情",
    viewSeries: "查看系列",
    viewVideo: "查看视频",
    viewVideoFeed: "查看视频动态",
    viewer: "观众",
    viewingFollowersList: "正在查看关注者列表",
    visual: "视觉：",
    vote: "投票",
    votes: "票",
    votes_2: "投票",
    watchHistory: "观看历史",
    watchHistoryIsEmpty: "观看历史为空",
    watchHistoryRecordingPaused: "观看历史记录已暂停。",
    watchHistoryRecordingResumed: "观看历史记录已恢复。",
    watchParty: "观看派对",
    watchPartyEventTitleIsRequired: "观看派对活动标题为必填项。",
    watchPartyScheduleCreated: "观看派对日程已创建！",
    watchSeries: "观看系列",
    watching: "正在观看",
    watchlist: "观看列表",
    watchlistCompletion: "观看列表完成度",
    watchlistStatus: "观看列表状态",
    watchlistStatus_2: "观看列表状态",
    watchlistUpdated: "观看列表已更新",
    whenYouWatchAnimeCreateHighlight: "今天当你观看动漫、创建精彩片段或解锁徽章时，那些时刻会在明年的今天再次出现。",
    wordFilterCommaSeparated: "词筛选（以逗号分隔）",
    words: "词",
    writeAConfidentialMessageForThe: "为未来写一条保密消息...",
    writeAMessageOrAttachMedia: "请先写消息或附加媒体。",
    writeAMessageAttachAnImage: "写一条消息、附加一张图片，或选择要发送的视频。",
    writeAMessage: "写消息...",
    writeAReply: "写回复...",
    writeYourPostContentFirst: "请先写帖子内容",
    yesterday: "昨天",
    you: "你",
    youAreBannedFromThisCircle: "你已被此圈子封禁。",
    youAreNotAMemberOf: "你不是此对话的成员。",
    youCannotBlockOrMuteYour: "无法屏蔽或静音自己的账号。",
    youCannotEditThisMessage: "无法编辑此消息。",
    youCannotMessageYourOwnAccount: "无法给自己的账号发消息。",
    youDoNotHavePermissionTo: "你无权编辑其他创作者拥有的系列。",
    youHaveNotSubmittedAnyContributions: "你尚未提交任何投稿。",
    youLeftTheCircle: "你已离开圈子。",
    yourAccountIsCurrentlyRestricted: "你的账号目前受限。",
    yourAccountIsSuspendedAndCannot: "你的账号已被暂停，无法进行社交互动。",
    yourCategory: "你的分类",
    yourCustomPlaylistsAndWatchLater: "你的自定义播放列表和稍后观看合集。",
    yourRating110: "你的评分（1–10）",
  },
  studio: {
    sfxDetected: " • 检测到 [SFX]",
    speakerLabelsDetected: " • 检测到说话人标签",
    areAutoDetected: " 会自动检测）。",
    atOnce: " 一次。",
    selectChannelVideo: "-- 选择频道视频 --",
    optional: "（可选）",
    addEpisodeToSeason: "+ 添加剧集到季",
    addOption: "+ 添加选项",
    msg_1LivekitCloudRunWebrtcSfu: "1. LiveKit / Cloud Run WebRTC SFU：直接从摄像头进行低延迟直播，使用按创作者分配的房间令牌。",
    msg_100Standard: "100（标准）",
    msg_2MuxLiveOrLivepeerStudio: "2. Mux Live 或 Livepeer Studio：从 开放广播软件/移动应用接收 实时消息协议 流，并将 HLS (.m3u8) 链接分发给黑管播放器。",
    msg_250Strict: "250（严格）",
    msg_3MeanwhileUseThePremiereFeature: "3. 同时，使用上方的首映功能进行同步观看派对，配有等候室和实时直播聊天。",
    msg_30QuickTest: "30（快速测试）",
    aRevokedApiKeyCannotBe: "已撤销的 API 密钥无法轮换。请创建新密钥。",
    aRevokedWebhookCannotBeRe: "已撤销的 网络钩子 无法重新启用。",
    aBExperimentStarted: "A/B 实验已开始！",
    aBExperiments: "A/B 实验",
    aBExperimentsTitleThumbnail: "A/B 实验（标题与缩略图）",
    aVDurationDelta: "A/V 时长差值",
    accountSuspensionBan: "账号暂停（封禁）",
    activeEventsOnVideo: "视频上的活跃活动",
    activeThumbnailPreview: "活跃缩略图预览",
    addCard: "添加卡片",
    addChapter: "添加章节",
    addCharacterVoiceActorMusicLocation: "在时间线上添加角色、配音演员、音乐、地点和 冷知识 详情",
    addDescription: "添加说明",
    addDetails: "添加详情",
    addEndScreen: "添加结束画面",
    addEventToTimeline: "添加活动到时间线",
    addFromGallery: "从画廊添加",
    addOption_2: "添加选项",
    addRecordingLocationAndChooseA: "添加录制地点并选择黑管分类专区",
    addShortsAudio: "添加短视频音频",
    addToPlaylist: "添加到播放列表",
    addVideoInfoTrivia: "添加视频信息与 冷知识",
    addVideoInteractions: "添加视频互动",
    addWebhookSubscription: "添加 网络钩子 订阅",
    additionalEvidenceNoteOptional: "补充证据备注（可选）",
    adminOnly: "仅限管理员。",
    ageRestriction18Only: "年龄限制（仅 18+）",
    aiContentDisclosed: "已披露 人工智能 内容",
    allAlbums: "所有专辑",
    allChannelVideos: "所有频道视频",
    allInteractionsDisabled: "所有互动已停用",
    allTime: "全部时间",
    allVisibility: "所有可见性",
    allowCamera: "允许摄像头",
    allowCameraAndMicrophoneAccessTo: "请允许摄像头和麦克风访问以开始录制短视频。",
    allowCameraAndMicrophoneSoLive: "请允许摄像头和麦克风，以便直播预览保持活跃。",
    allowEmbeddingEmbedOembed: "允许嵌入（嵌入与 oEmbed）",
    allowOtherCreatorsToUseAudio: "允许其他创作者将音频或片段用于短视频混剪。",
    allowPartnerCreatorsToCollaborateAnd: "允许合作创作者协作并关联此视频。",
    allowReactionBarAndFloatingReactions: "允许沿视频时间线显示反应栏和浮动反应。",
    allowReactionDuets: "允许反应二重唱",
    allowTheDislikeFeedbackButtonTo: "允许在播放器下方显示不喜欢反馈按钮。",
    allowThisVideoToBeEmbedded: "允许通过无边框嵌入、oEmbed 和 RSS 将此视频嵌入外部网站。",
    allowViewersToCapturePngWebp: "允许观众从此视频截取 PNG/WebP 帧或录制短循环。",
    allowViewersToClip560s: "允许观众将 5-60 秒片段剪辑到片段页面进行分享。",
    allowViewersToRecordSideBy: "允许观众录制并排或画中画反应视频，并注明原始来源。",
    allowViewersToSubmitCommunitySubtitles: "允许观众为此视频提交社区字幕或配音轨道。",
    allowViewersToWriteAndDiscuss: "允许观众在评论区撰写和讨论。",
    alreadyLiveAiredNow: "已直播 / 现正播出",
    alteredOrSyntheticAiContent: "已更改或合成的 人工智能 内容",
    alternativeVideoResolution: "备用视频分辨率",
    alternativeVideoTrackLabel: "备用视频轨道标签",
    anAiUsageDisclosureLabelWill: "人工智能 使用披露标签将附加到视频详情。",
    anIssueOccurredWhileLoadingThe: "加载黑管工作室面板时出现问题。",
    analyticsTimeRange: "分析时间范围",
    analyzingVideo: "正在分析视频...",
    anyoneCanDiscover: "任何人都可以发现",
    apiWebhookUsageMetricsLiveData: "API 与 网络钩子 使用指标（实时数据）",
    apiKeyCreatedSaveItNow: "API 密钥已创建。请立即保存，因为它只显示一次。",
    apiKeyName: "API 密钥名称",
    apiKeyNameCannotBeEmpty: "API 密钥名称不能为空。",
    apiKeyNotFoundOrDoes: "未找到 API 密钥或不属于你。",
    apiKeyPermanentlyRevoked: "API 密钥已永久撤销。",
    apiKeyRotatedThePreviousKey: "API 密钥已轮换。之前的密钥已立即停用。",
    appealApproved: "申诉已批准",
    appealReason: "申诉理由",
    appealReasonIsRequired: "申诉理由为必填项。",
    appealRecordNotFound: "未找到申诉记录。",
    appealSentToAdminModerationTeam: "申诉已发送给管理员审核团队",
    appears: "出现",
    applyVisibility: "应用可见性",
    applyWinner: "应用获胜者",
    approvePublishCard: "批准并发布卡片",
    approveShow: "批准并显示",
    asset: "资产：",
    attachYourChannelVideoOptional: "附加你的频道视频（可选）",
    attributes: "属性",
    audience: "受众",
    audienceRetentionCurvePerSecond: "受众留存曲线（每秒）",
    audioDescriptionAd: "音频描述 (AD)",
    audioDescriptionAdTracksMustBe: "音频描述 (AD) 轨道必须为音频类型。",
    audioDubbingInstrumentalTrack: "音频配音 / 伴奏轨道",
    audioDubbingLanguage: "音频配音语言",
    audioDubbingTracks: "音频配音轨道",
    audioSyncOffsetMilliseconds: "音频同步偏移毫秒",
    audioTrackLabel: "音频轨道标签",
    audioTrackLabelEGEnglish: "音频轨道标签（例如：英语配音 / 音频描述）",
    audio: "音频：",
    auditHistory: "审计历史",
    authenticationScopes: "身份验证与范围",
    authenticationIsRequiredToManageThe: "管理创作者 API 需要身份验证。",
    autoSelectTimerSeconds: "自动选择计时器（秒）",
    avgLatency: "平均延迟",
    avgViews: "平均观看量",
    avgWatch: "平均观看：",
    back1Second: "后退 1 秒",
    backFromDescription: "从说明返回",
    backToStudioCameraGallery: "返回工作室摄像头与画廊",
    backdrop: "背景",
    bearerApiKeyForEndpointTest: "用于端点测试的 持有者 API 密钥",
    bestPublishingHours: "最佳发布时间",
    blockDanmakuSender: "屏蔽弹幕发送者",
    blockUser: "屏蔽用户",
    brandSponsorPartnerNameOptional: "品牌 / 赞助商合作伙伴名称（可选）",
    broadcastPremiereDetails: "广播与首映详情",
    broadcastTitle: "广播标题",
    broadcastTitleCannotBeEmpty: "广播标题不能为空。",
    broadcastVisibility: "广播可见性",
    browserWebviewWebrtcSupport: "浏览器/网页视图 WebRTC 支持：",
    bulkChangeVisibility: "批量更改可见性",
    bulkChangeZone: "批量更改专区",
    by: "作者",
    calloutText: "标注文本",
    calls: "调用",
    cameraHidden: "摄像头已隐藏",
    cameraIsNotReadyEnableCamera: "摄像头未就绪。请启用摄像头权限以录制。",
    camera: "摄像头：",
    cancelCheck: "取消检查",
    cancelEdit: "取消编辑",
    cancelTimer: "取消计时器",
    cannotRotateTheSecretOnA: "无法在已撤销的 网络钩子 上轮换密钥。",
    cardTargetVideo: "卡片目标视频",
    cardsEndScreens: "卡片与结束画面",
    changeSchedule: "更改日程",
    channelAnalytics: "频道分析",
    chapter: "章节",
    chapterEditorTimeline: "章节编辑器（时间线）",
    chapterMarker: "章节标记",
    chapterName: "章节名称",
    chapterTitle: "章节标题",
    checkCancelledYouCanRetryAnytime: "检查已取消。你可以随时重试而不会丢失草稿更改。",
    checkVideoQualityBeforePublishing: "发布前检查视频质量",
    checksMetadataThumbnailSubtitleOverlapSpeed: "在发布前在设备上检查元数据、缩略图、字幕重叠/速度、暗视频帧和音频电平。只有关键问题会阻止发布；私密草稿始终可以保存。",
    choiceOptions24Options: "选择选项（2–4 个选项）",
    chooseARecordingLimitFrom15: "选择 15 到 180 秒的录制限制",
    chooseAVideoFrameOrUpload: "选择视频帧或上传自定义图片",
    chooseFileFromDevice: "从设备选择文件...",
    chooseMp3AudioFromDevice: "从设备选择 MP3 / 音频",
    chunkedUploadQueue: "分块上传队列",
    cleanChannelStatus: "干净频道状态",
    clearLanguageSearch: "清除语言搜索",
    clearLocation: "清除位置",
    clicks: "点击：",
    clipLinkCopied: "片段链接已复制！",
    clipPublished: "片段已发布！",
    clipTitle: "片段标题",
    closeAudioPicker: "关闭音频选择器",
    closeBroadcastDetails: "关闭广播详情",
    closeDurationModal: "关闭时长弹窗",
    closeKurotubeStudio: "关闭黑管工作室",
    closeLiveBroadcast: "关闭直播",
    closeLiveModal: "关闭直播弹窗",
    closePost: "关闭帖子",
    closeShortsCamera: "关闭短视频摄像头",
    collaboration: "协作",
    collaborationCommentsClipsReactionDuetRemix: "协作、评论、片段、反应二重唱、混剪与弹幕",
    commaSeparatedTagsAnimeAction: "以逗号分隔的标签（动漫、动作...）",
    commentModerationUpdated: "评论审核已更新",
    comments: "评论",
    comments_2: "评论",
    community: "社区",
    communityViewerPermissions: "社区与观众权限",
    communityContributionReviewQueue: "社区投稿审核队列",
    communityContributionsSubDub: "社区投稿（字幕与配音）",
    communityGuidelinesViolation: "违反社区准则",
    communityPostPublished: "社区帖子已发布",
    communityPostPublished_2: "社区帖子已发布！",
    confirmReject: "确认拒绝",
    connectingDeviceCamera: "正在连接设备摄像头...",
    connectingLiveCamera: "正在连接直播摄像头...",
    contentIsIntendedForGeneralAudiences: "内容面向一般观众、青少年或成年人。",
    contributionRejectedWithReasonSentTo: "投稿已拒绝，理由已发送给提交者。",
    contributor: "投稿者：",
    controlWhoCanSeeThisVideo: "控制谁可以看此视频",
    copiedToClipboard: "已复制到剪贴板",
    copy: "复制",
    copyClipLink: "复制片段链接",
    copyCurl: "复制 cURL",
    copyTheLinkAboveManually: "手动复制上方链接。",
    correct: "正确",
    couldNotDecodeInThisBrowser: "此浏览器无法解码",
    coverImageUrl: "封面图片链接",
    createATitleTypeToMention: "创建标题（输入 @ 以提及频道）",
    createAVertical916Upload: "创建竖版 9:16 上传",
    createClip: "创建片段",
    createClip560s: "创建片段（5–60 秒）",
    createCommunityPost: "创建社区帖子",
    createNewApiKey: "创建新 API 密钥",
    createNewPlaylist: "创建新播放列表",
    createNewSeries: "创建新系列",
    createPost: "创建帖子",
    creating: "正在创建...",
    creatorApiRestEndpointTester: "创作者 API REST 端点测试器",
    creatorApiWebhooksIntegrationAnalytics: "创作者 API、网络钩子 与集成分析",
    creatorChannelNotFoundForThis: "未找到此账号的创作者频道。",
    creatorOriginalWork: "创作者原创作品",
    creatorStudioMenu: "创作者工作室菜单",
    critical: "严重",
    criticalIssuesFoundDuringPreFlight: "飞行前 质量检查 检查中发现严重问题。",
    customThumbnailPngJpgWebp: "自定义缩略图（PNG / JPG / WebP）",
    d: "天",
    danmakuModerationUpdated: "弹幕审核已更新",
    decisionPointBranch: "决策点（分支）",
    decisionTypeToAppeal: "要申诉的决策类型",
    declarePaidSponsorshipsOrBrandPartnerships: "声明付费赞助或品牌合作",
    defaultPublicationZone: "默认发布专区",
    deleteCard: "删除卡片",
    deleteChapter: "删除章节",
    deleteCommunityPost: "删除社区帖子",
    deleteEndScreen: "删除结束画面",
    deletePlaylist: "删除播放列表",
    deletePost: "删除帖子",
    deleteSelected: "删除所选",
    deleteSeries: "删除系列",
    deleteVideo: "删除视频",
    delta: "增量",
    devicePhoto: "设备照片",
    directViewersToOtherEpisodesOr: "引导观众前往你频道上的其他剧集或视频",
    disableC: "禁用 C",
    displayFloatingLiveCommentsDirectlyOver: "在视频播放器上方直接显示浮动实时评论。",
    doNotAttachAVideo: "不附加视频",
    doesNotMeetTrackQualityStandards: "不符合轨道质量标准。",
    donTShowThisVideoTo: "不要将此视频展示给 18 岁以下观众。",
    draft: "草稿",
    draftHidden: "草稿（隐藏）",
    draftSaved: "草稿已保存",
    dragClipEnd: "拖动片段结尾",
    dragClipStart: "拖动片段开头",
    dragTheScrubberToPreviewLyrics: "拖动进度条以预览歌词时间...",
    dubbedAlternativeVersion: "配音 / 替代版本",
    eGOriginalWorkLicensePermission: "例如：原创作品许可或片段背景",
    edit: "编辑",
    editApprove: "编辑并批准",
    editApproveXRaySuggestion: "编辑并批准 X 射线建议",
    editTracks: "编辑与轨道",
    editStreamDetails: "编辑直播详情",
    editThumbnail: "编辑缩略图",
    editVideoThumbnail: "编辑视频缩略图",
    editXRayCard: "编辑 X 射线卡片",
    effects: "效果",
    enableADisclosureLabelIfVisuals: "如果视觉、声音或逼真场景是使用 人工智能 生成的，请启用披露标签。",
    enableCameraMicrophone: "启用摄像头与麦克风",
    enableIfTheVideoCoversPlot: "如果视频涉及剧情结局，请启用；启用剧透防护的观众在看到预览/评论前会收到警告。",
    end: "结束",
    endScreenTargetVideo: "结束画面目标视频",
    endScreens: "结束画面",
    endpointsCopyExamples: "端点与复制示例",
    enterAtLeast2PollOptions: "请输入至少 2 个投票选项。",
    enterBroadcastOrPremiereTitle: "输入广播或首映标题...",
    episodeAddedToSeason: "剧集已添加到季！",
    episodeTitle: "剧集标题",
    errorsRateLimit: "错误 / 速率限制",
    eventType: "活动类型",
    events: "活动：",
    exampleEpicClimaxBattleMoment: "示例：史诗般的高潮战斗时刻！",
    exampleNewEpisodeQACasual: "示例：新剧集问答、休闲聊天...",
    exampleStudioAnimediaId: "示例：工作室 阿尼米迪亚 ID",
    experiments: "实验",
    explainWhyThisModerationDecisionShould: "说明为什么应重新考虑此审核决定...",
    failedToAddEpisode: "添加剧集失败。",
    failedToAddSeason: "添加季失败。",
    failedToApplyBulkAction: "应用批量操作失败。",
    failedToApplyWinner: "应用获胜者失败。",
    failedToApproveContribution: "批准投稿失败。",
    failedToCopyText: "复制文本失败。",
    failedToCreateApiKey: "创建 API 密钥失败。",
    failedToCreateClip: "创建片段失败。",
    failedToCreatePlaylist: "创建播放列表失败。",
    failedToCreateSeries: "创建系列失败。",
    failedToCreateWebhook: "创建 网络钩子 失败。",
    failedToDeletePlaylist: "删除播放列表失败。",
    failedToDeletePost: "删除帖子失败。",
    failedToDeleteSeries: "删除系列失败。",
    failedToDeleteTrack: "删除轨道失败。",
    failedToDeleteXRayCard: "删除 X 射线卡片失败。",
    failedToGenerateAiSubtitles: "生成 人工智能 字幕失败。",
    failedToImportShortVideo: "导入短视频失败。",
    failedToLoadStudioApiData: "加载工作室 API 数据失败。",
    failedToLoadStudioManagementData: "加载工作室管理数据失败。",
    failedToModerateComment: "审核评论失败。",
    failedToModerateDanmaku: "审核弹幕失败。",
    failedToPrepareVideoDraft: "准备视频草稿失败。",
    failedToProcessGalleryVideo: "处理画廊视频失败。",
    failedToProcessSuggestion: "处理建议失败。",
    failedToProcessXRaySuggestion: "处理 X 射线建议失败。",
    failedToPublishPost: "发布帖子失败。",
    failedToReachWebhookEndpointCheck: "无法访问 网络钩子 端点（请检查 CORS / 服务器连接）。",
    failedToReadVideoFileMetadata: "读取视频文件元数据失败。",
    failedToRejectContribution: "拒绝投稿失败。",
    failedToReorderCards: "重新排序卡片失败。",
    failedToRevokeApiKey: "撤销 API 密钥失败。",
    failedToRevokeWebhook: "撤销 网络钩子 失败。",
    failedToRollbackToBaseline: "回滚到基线失败。",
    failedToRotateApiKey: "轮换 API 密钥失败。",
    failedToRotateWebhookSecret: "轮换 网络钩子 密钥失败。",
    failedToRunPreFlightQa: "运行飞行前 质量检查 媒体分析失败。",
    failedToSaveABExperiment: "保存 A/B 实验失败。",
    failedToSaveInteractiveEvent: "保存互动活动失败。",
    failedToSaveLyrics: "保存歌词失败。",
    failedToSaveReleaseSchedule: "保存发布日程失败。",
    failedToSaveShortRecording: "保存短视频录制失败。",
    failedToSaveVideoChanges: "保存视频更改失败。",
    failedToSaveXRayCard: "保存 X 射线卡片失败。",
    failedToSaveXRayEdit: "保存 X 射线编辑失败。",
    failedToSubmitAppeal: "提交申诉失败。",
    failedToTriggerWebhookEvent: "触发 网络钩子 事件失败。",
    failedToUpdateExperimentStatus: "更新实验状态失败。",
    failedToUpdateStatus: "更新状态失败。",
    failedToUpdateWebhookStatus: "更新 网络钩子 状态失败。",
    failedToUploadTrack: "上传轨道失败。",
    failedToUploadVideoFile: "上传视频文件失败。",
    filterAnalyticsVideo: "筛选分析视频",
    filterAttachedTracksList: "筛选附加轨道列表",
    filterLanguages: "筛选语言...",
    filterThumbnailTranslationsList: "筛选缩略图翻译列表",
    filterTracks: "筛选轨道...",
    filterVideoType: "筛选视频类型",
    filterVisibility: "筛选可见性",
    filters: "筛选",
    fixSuggestion: "修复建议：",
    flip: "翻转",
    forward1Second: "前进 1 秒",
    frameLoopCapture: "帧与循环截取",
    frameSamplingUnsupportedCorsBlocked: "不支持帧采样 / CORS 已阻止",
    generatingThumbnailSprite: "正在生成缩略图和精灵图...",
    goLive: "开始直播",
    h: "小时",
    heart: "爱心",
    hidden: "隐藏",
    hideDraft: "隐藏草稿",
    homeCardPreview: "首页卡片预览",
    httpsYourDomainComWebhook: "https://your-domain.com/webhook",
    iHaveReviewedTheNonCritical: "我已查看下方的非关键警告，仍希望允许发布此视频。",
    importLrcVttFileToPreview: "导入 .LRC / .VTT 文件以预览",
    impressions: "展示：",
    inClientWebviewSpaModeHttp: "在客户端 网页视图/SPA 模式下，向外部端点的 HTTP POST 交付使用直接 fetch，并受目标端点 CORS 策略约束。在 Cloud Functions 部署中，交付以服务器到服务器方式运行，不受 CORS 限制。",
    inVideoCards: "视频内卡片",
    indonesianDubbing: "印度尼西亚语配音",
    integrationNameEGObsAutomation: "集成名称（例如：开放广播软件 自动化）",
    interactiveEventSaved: "互动活动已保存！",
    interactiveTimelineEditor: "互动时间线编辑器",
    interactiveVideoBranchingQuizPoll: "互动视频（分支、测验、投票）",
    interactiveVideoAnalytics: "互动视频分析",
    intro: "片头",
    invalidFile: "文件无效。",
    invalidShortVideoFormat: "短视频格式无效。",
    isThisVideoMadeForKids: "此视频是为儿童制作的吗？（必填）",
    issueApiKey: "签发 API 密钥",
    jumpSec: "跳转（秒）",
    kuroAnalytics: "黑分析",
    kurotubeCreator: "黑管创作者",
    kurotubeCreatorChannel: "黑管创作者频道。",
    kurotubeGuest: "黑管访客",
    kurotubeStudioEncounteredAnError: "黑管工作室出现错误",
    kurotubeStudioManagementTools: "黑管工作室管理工具",
    kurotubeStudioModes: "黑管工作室模式",
    kurotubeStudioOnlyDisplaysRealMetrics: "黑管工作室仅显示来自你的观看量、观看时长、评论和订阅的真实指标。上传并观看你的视频以开始记录遥测数据。",
    kurotubeZoneCategory: "黑管专区 / 分类",
    last30Days: "过去 30 天",
    last7Days: "过去 7 天",
    last90Days: "过去 90 天",
    lastUsed: "上次使用：",
    licenseDistributionRights: "许可与分发权利",
    lighting: "灯光",
    likes: "点赞",
    limit: "限制",
    liveAudio: "直播音频",
    liveInteractionModerationSyncedSettings: "直播互动与审核（已同步设置）",
    liveReadinessPremiereSchedule: "直播准备与首映日程",
    liveStreamingStatus: "直播状态",
    liveTelemetryStatisticalVerdict: "直播遥测与统计结论",
    location: "位置",
    locationContentZone: "位置与内容专区",
    locationZone: "位置与专区",
    lyricsJapanese: "歌词（日语）",
    lyricsContentOrFileIsEmpty: "歌词内容或文件为空。",
    lyricsLabelEGRomajiEnglish: "歌词标签（例如：罗马音 + 英文翻译）",
    lyricsLanguage: "歌词语言",
    lyricsTrackLabel: "歌词轨道标签",
    madeForKids: "为儿童制作",
    madeSpecificallyForKids: "专为儿童制作",
    mainThumbnail: "主缩略图",
    manageContentPlaylists: "管理内容与播放列表",
    manageInteractionsCollaboration: "管理互动与协作",
    manageSha256HashedApiKeys: "管理 SHA-256 哈希 API 密钥、限速 REST 端点和 HMAC-SHA256 签名 网络钩子。",
    manageStudio: "管理工作室",
    markAsInstrumentalTrackFor1: "标记为伴奏轨道（用于一键卡拉 OK 模式）",
    markAsSpoilerFollowsSpoilerGuard: "标记为剧透（遵循剧透防护规则）",
    markClipAsSpoiler: "将片段标记为剧透",
    markThisVideoAsGreatFor: "将此视频标记为适合使用学习模式、字幕词汇截取和单句循环进行语言练习。",
    markVideoAsSpoilerHeavy: "将视频标记为剧透严重",
    max3ThumbnailVariants2Title: "最多 3 个缩略图变体和 2 个标题变体，95% Z 检验显著性 + 留存护栏",
    maxRetries: "最大重试次数：",
    mediaMetadataCheckBeforePublishing: "发布前媒体与元数据检查",
    mentionChannel: "提及频道",
    messageCannotBeEmpty: "消息不能为空。",
    mic: "麦克风",
    microphoneMuted: "麦克风已静音",
    minSamplesVariant: "最小样本/变体：",
    moderationWarning: "审核警告",
    more: "更多",
    moveDown: "向下移动",
    moveUp: "向上移动",
    moveZone: "移动专区",
    mp4WebmMovOrMkvAutomatically: "MP4、WEBM、MOV 或 MKV • 自动打开添加详情屏幕",
    multiPartSeries: "多集系列",
    mute: "静音",
    muted: "已静音",
    myVideoContainsPaidPromotion: "我的视频包含付费推广",
    newApiKeyShownOnceOnly: "新 API 密钥（仅显示一次）",
    newEpisodeDraftViaApi: "通过 API 创建新剧集草稿",
    newPlaylistName: "新播放列表名称",
    newPlaylistVisibility: "新播放列表可见性",
    newSeries: "新系列",
    newShort: "新短视频",
    newUpdateFromKurotubeStudio: "来自黑管工作室的新更新！",
    newUpload: "新上传",
    newUploadsAndInteractionsAreDisabled: "在管理员批准你的申诉之前，新上传和互动已被禁用。",
    newVideo: "新视频",
    noActiveABExperimentsYet: "暂无活跃的 A/B 实验。在“我的视频”中打开视频编辑器以开始变体测试。",
    noApiKeysYetCreateYour: "暂无 API 密钥。在上方创建你的第一个密钥以访问创作者 REST 端点。",
    noChaptersYetClickAddChapter: "暂无章节。点击“添加章节”以拆分视频片段。",
    noCommentsOnYourVideosYet: "你的视频暂无评论。",
    noCommunityPostsForYourChannel: "你的频道暂无社区帖子。",
    noCommunityXRaySuggestionsAwaiting: "暂无等待审核的社区 X 射线建议。",
    noCompletePlaybackSessionsYetTo: "暂无完整的播放会话，无法生成留存曲线。在观看页面上观看你的某个视频几秒钟以记录真实样本。",
    noDanmakuOnYourVideosYet: "你的视频暂无弹幕。",
    noEndScreenVideoRecommendationsYet: "暂无片尾画面视频推荐。",
    noIncomingContributionsForYourVideos: "你的视频暂无收到的投稿。",
    noInteractiveCardsScheduledAtAny: "任何时间戳都暂无已排程的互动卡片。",
    noInteractiveEventsDecisionQuizPoll: "暂未记录互动事件（决策/测验/投票）或观众回复。",
    noInteractiveEventsYet: "暂无互动事件。",
    noMatchingChannelsFound: "未找到匹配的频道。",
    noPlaylistsYetCreateYourFirst: "暂无播放列表。在下方创建你的第一个播放列表。",
    noPremiereSchedulesYet: "暂无首播排程",
    noRealAnalyticsDataYet: "暂无真实分析数据",
    noSavedPlaylistsYet: "暂无已保存的播放列表。",
    noSessionRecordsInThisCategory: "此类别暂无会话记录。",
    noValidLyricsTimestampsFoundUse: "未找到有效的歌词时间戳（请使用 LRC [mm:ss.xx] 或 VTT 格式）。",
    noValidSubtitleTimeCuesFound: "未找到有效的字幕时间提示（支持 VTT、SRT、ASS）。",
    noVideosInThisFilter: "此筛选条件下暂无视频",
    noVideosOnThisChannelYet: "此频道暂无视频",
    noWebhookEventDeliveriesYet: "暂无 网络钩子 事件投递。",
    noXRayCardSuggestionsSubmitted: "你的视频暂无已提交的 X 射线卡片建议。",
    noXRayCardsForThis: "此视频暂无 X 射线卡片。",
    noItIsNotMadeFor: "不，它不是面向儿童制作的",
    nodeJsExpressWebhookHmacSha256: "Node.js / Express 网络钩子 HMAC-SHA256 验证",
    nonCriticalWarningsAcknowledgedVideoIs: "已确认非关键警告。视频已准备好发布。",
    officialAnimatedSeries: "官方动画系列。",
    on: "开启",
    onlyAdminsOrModeratorsCanExecute: "只有管理员或版主可以执行管理操作。",
    onlyAdminsOrModeratorsCanProcess: "只有管理员或版主可以处理申诉。",
    onlyTheSha256HashIs: "数据库中仅存储 SHA-256 哈希。如果丢失，请轮换密钥。",
    openAnyVideoInTheContent: "在内容或编辑与轨道选项卡中打开任意视频，然后将可见性设置为已排程 / 首播。",
    openQa: "打开 质量检查",
    openWaitingRoom: "打开等候室",
    option: "选项",
    optionalImageUrlHttpsOr: "可选图片 URL（https://... 或 ./...）",
    optionalLinkHttpsOrWatch: "可选链接（https://... 或 /watch/...）",
    orient: "方向",
    originalVideoLanguage: "原始视频语言",
    paidPromotionBrand: "付费推广与品牌",
    pasteYourBearerApiKeyKrt: "粘贴你的 持有者 API 密钥（krt_live_...）",
    pathsCompleted: "条路径已完成",
    pause: "暂停",
    paused: "已暂停",
    percentageOfViewersRetainedUpTo: "基于真实播放样本，截至每个时间戳保留的观众百分比。",
    personalizedAdsCertainFeaturesWillBe: "个性化广告和某些功能将出于儿童安全原因受到限制。",
    pick: "选择",
    pickAQuickPhotoOrUpload: "选择一张快捷图片或从图库上传：",
    pickDeviceVideo: "选择设备视频",
    pickVideoFromGalleryDeviceStorage: "从图库 / 设备存储中选择视频",
    playlistCreated: "播放列表已创建",
    playlistDeleted: "播放列表已删除",
    playlistNameEGEpisodes1: "播放列表名称（例如：第 1-12 集合集）",
    playlistNameEGFavoriteAnime: "播放列表名称（例如：最喜欢的动漫 2026）",
    playlistTitleCannotBeEmpty: "播放列表标题不能为空。",
    playlistVisibility: "播放列表可见性",
    pleaseSignInFirstToAccess: "请先登录以访问黑管工作室。",
    pleaseWriteYourAppealReasonFirst: "请先写下你的申诉理由。",
    poll: "投票",
    pollOptions: "投票选项",
    popularChoicePaths: "热门选择路径：",
    post: "帖子",
    postAttachment: "帖子附件",
    postDeleted: "帖子已删除",
    practice: "练习",
    practiceMode: "练习模式",
    preFlightQaAnalysisCancelledVideo: "飞行前 质量检查 分析已取消。视频草稿保持安全。",
    preFlightQaCompletedWithSome: "飞行前 质量检查 已完成，带有一些非关键警告。",
    preFlightQaReady: "飞行前 质量检查 已就绪",
    prePublishPreFlightQa: "发布前飞行前 质量检查",
    premiereVideosFeatureACountdownWaiting: "首播视频在播放开始前提供倒计时等候室和实时直播聊天。",
    premieresScheduledReleases: "首播与排程发布",
    preparingAddDetailsScreen: "正在准备添加详情屏幕...",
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
    publishClip: "发布剪辑",
    publishPost: "发布帖子",
    publishVideosToCompareReleaseHour: "发布视频以比较发布时间的表现。",
    published: "已发布",
    publishing: "正在发布...",
    qaReportIsStaleReRun: "质量检查 报告已过期 • 请在发布前重新运行",
    questionOrInteractiveChoicePrompt: "问题或互动选择提示...",
    queueHistory: "队列与历史记录",
    quizAccuracy: "测验准确率：",
    quizAnswerExplanationShownAfterViewer: "观众回答后显示的测验答案说明...",
    quotaOnDeviceProcessing: "配额与设备端处理",
    range: "范围",
    range15180Seconds: "范围 15–180 秒",
    rateLimitErrorSchemaWebhookHmac: "速率限制、错误架构与 网络钩子 HMAC 验证",
    reRunQa: "重新运行 质量检查",
    readyToEditDetails: "已准备好编辑详情",
    readyToSaveOnUploadSave: "已准备好在上传/保存时保存",
    realMultiViewerLiveStreamingIs: "由于 实时消息协议/HLS 或 WebRTC 广播需要外部推流服务器和 SFU/CDN，真实的多观众直播在此本地 网页视图 环境中不会被模拟或伪造。",
    realTimeAnalytics: "实时分析",
    realTimeDanmaku: "实时弹幕",
    realTimeTimelineReactions: "实时时间线反应",
    reason: "原因：",
    recentContent: "最近内容",
    recommendedProductionIntegrationOptions: "推荐的生产集成选项：",
    recordingOutputIsEmptyMakeSure: "录制输出为空。请确保摄像头处于活动状态，或从图库导入视频。",
    redeliverySucceeded: "重新投递成功！",
    refreshAnalytics: "刷新分析",
    regardlessOfYourLocationYouAre: "无论你身在何处，你都有法律义务遵守《儿童在线隐私保护法》（COPPA）和黑管社区准则。",
    regardlessOfYourLocationYouRe: "无论你身在何处，你都有法律义务遵守《儿童在线隐私保护法》（COPPA）。请告诉我们你的内容是否为儿童制作。",
    regularVideo: "常规视频",
    releaseScheduleAddedToCalendar: "发布时间表已添加到日历！",
    reload: "重新加载",
    reloadStudio: "重新加载工作室",
    remixCreation: "混剪创作",
    removeAudio: "移除音频",
    removeFromQueue: "从队列中移除",
    removeImage: "移除图片",
    removePoll: "移除投票",
    replace: "替换",
    reportNotFound: "未找到报告。",
    reselectFile: "重新选择文件",
    responses: "回复",
    restrictCertainChatFeaturesPerCoppa: "根据 COPPA 政策限制某些聊天功能",
    resume: "继续",
    retouch: "修饰",
    retry: "重试",
    retryFailed: "重试失败。",
    retryAfterWaitSecondsWhenHttp: "Retry-After：当返回 HTTP 429 RATE_LIMITED 时等待的秒数",
    reviewCommunitySubtitlesDubbingAndX: "在发布到观看页面之前，请审核社区字幕、配音和 X 射线信息卡建议。",
    reviewerNote: "审核者备注：",
    revoked: "已撤销",
    rollbackBaseline: "回滚基线",
    rotate: "旋转",
    rotateSecret: "轮换密钥",
    rtcpeerconnectionAvailable: "RTC对等连接 可用",
    runABTest: "运行 A/B 测试",
    running: "运行中...",
    s: "秒",
    savePublishCard: "保存并发布卡片",
    savePublishLyricsTrack: "保存并发布歌词轨道",
    saveCardChanges: "保存卡片更改",
    saveDraft: "保存草稿",
    saveNewSeries: "保存新系列",
    savePlaylist: "保存播放列表",
    savePrivateDraft: "保存私密草稿",
    saveSchedule: "保存排程",
    saveSettings: "保存设置",
    saveThisVideoToYourChannel: "将此视频保存到你的频道播放列表合集或系列",
    saveWebhook: "保存 网络钩子",
    sceneContextDescription: "场景上下文描述...",
    schedulePremiere: "排程与首播",
    scheduleEpisodeRelease: "排程剧集发布",
    scheduleLatestVideoAsPremiere: "将最新视频排程为首播",
    scheduleNotSet: "未设置排程",
    scheduled: "已排程",
    scheduledReleaseTime: "排程发布时间",
    scheduledReleaseTime_2: "排程发布时间",
    sdhDeafHohSfxSpeakers: "SDH（聋人/听障：[SFX] 与说话者）",
    sdhTracksMustBeOfType: "SDH 轨道必须是字幕类型。",
    searchAiCaptionTargetLanguage: "搜索 人工智能 字幕目标语言...",
    searchOrTypeCityCountryE: "搜索或输入城市 / 国家（例如：东京，日本）",
    searchVideoTitleOrZone: "搜索视频标题或专区...",
    searchingChannels: "正在搜索频道...",
    seasonsFor: "以下内容的季",
    sec: "秒",
    second: "第二",
    secondsBeforeEnd: "结束前秒数",
    select916ShortsVideo: "选择 9:16 短视频",
    selectASeasonAndVideoFirst: "请先选择一季和一个视频。",
    selectAValidScheduledBroadcastTime: "请选择有效的排程广播时间。",
    selectAnImageFilePngJpg: "选择用于缩略图的图片文件（PNG/JPG/WebP）。",
    selectAnImageFilePngJpg_2: "选择用于缩略图翻译的图片文件（PNG/JPG/WebP）。",
    selectAtLeastOneValidApi: "请至少选择一个有效的 API 权限范围。",
    selectAtLeastOneWebhookEvent: "请至少选择一个 网络钩子 事件类型。",
    selectAudience: "选择受众",
    selectFiles: "选择文件",
    selectHd169VideoFile: "从设备中选择 HD / 16:9 视频文件",
    selectLanguageForThumbnailTranslation: "选择缩略图翻译语言",
    selectManually: "手动选择",
    selectMultiPartEpisodes: "选择多集剧集",
    selectRemovedVideo: "选择已移除的视频",
    selectRestEndpoint: "选择 REST 端点",
    selectVideoFile: "选择视频文件",
    selectVideoFilesToUpload: "选择要上传的视频文件",
    selected: "已选择",
    seriesDeleted: "系列已删除。",
    seriesId: "系列 ID",
    seriesTitleEGAzureHorizon: "系列标题（例如：Azure Horizon）",
    sessions: "个会话",
    setAsPremiere: "设置为首播",
    setTitleVisibilityAndAudienceCompliance: "设置标题、可见性和受众合规性",
    setUpPremiereCountdown: "设置首播倒计时",
    shareLatestEpisodeAnnouncementsOrGreet: "分享最新剧集公告或向粉丝问好...",
    shareStreamLink: "分享直播链接",
    shortSeriesSynopsis: "简短的系列简介...",
    shortsVertical916: "短视频（竖屏 9:16）",
    shortsVideoDuration: "短视频时长",
    shortsVideoDurationSlider15To: "短视频时长滑块 15 至 180 秒",
    show: "显示",
    showComment: "显示评论",
    showCountdownLiveChatRoomBefore: "在视频播放前显示倒计时和直播聊天室。",
    showDanmaku: "显示弹幕",
    showDislikeCount: "显示不喜欢数",
    showLess: "显示更少",
    shownWhenAViewerSLanguage: "当观众的语言没有本地化缩略图时显示。",
    sign: "签名",
    signInNow: "立即登录",
    signInToDeleteVideos: "请登录以删除视频。",
    signInToKurotubeStudio: "登录黑管工作室",
    signInToManageUploadQueues: "请登录以管理上传队列、视频内容、留存分析和频道首播。",
    signInToSubmitAnAppeal: "请登录以提交申诉。",
    signLanguageInterpreterPip: "手语翻译（画中画）",
    signLanguageTracksMustBeOf: "手语轨道必须是视频类型。",
    someTracksFailedToUpload: "部分轨道上传失败。",
    splitEpisodeSegmentsSoViewersCan: "拆分剧集片段，让观众可以跳转到关键时刻",
    standardDubbingAudio: "标准配音 / 音频",
    standardKurotubeLicense: "标准黑管许可证",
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
    studyFriendly: "学习友好",
    studyFriendly_2: "学习友好",
    submitModerationAppeal: "提交管理申诉",
    subtitleFileIsEmpty: "字幕文件为空。",
    subtitleLabel: "字幕标签",
    subtitleLabelAutoFilledByLanguage: "字幕标签（按语言自动填充）",
    subtitleLanguage: "字幕语言",
    subtitlesVttSrtAssAiCaptions: "字幕（VTT / SRT / ASS）与 人工智能 字幕",
    subtitlesAudio: "字幕与音频",
    subtitlesLyricsAudioVideo: "字幕、歌词、音频与视频",
    suchAsPaidProductPlacementSponsorships: "例如付费产品植入、赞助或代言。",
    syncedLyricsKaraokeLrcEnhancedLrc: "同步歌词与卡拉 OK（LRC / 增强 LRC / VTT）",
    tapUploadAboveToSelectA: "点击上方的上传以选择视频并完成其发布详情。",
    targetAiSubtitleLanguage: "目标 人工智能 字幕语言",
    tellViewersAboutYourVideoTimestamps: "向观众介绍你的视频、时间戳、鸣谢或 #标签",
    testNewUploadEvent: "测试 new_upload 事件",
    testThumbnailsTitlesWithStatisticalSignificance: "用统计显著性测试缩略图和标题",
    testTitlesAndThumbnails: "测试标题和缩略图",
    theVideoOwnerDisabledClipCreation: "视频所有者已禁用此视频的剪辑创建。",
    thereAreNoActiveWarningsOr: "你的账号暂无活跃警告或管理处分。",
    thumbnailSubtitles: "缩略图与字幕",
    thumbnailBUrlData: "缩略图 B URL / 数据",
    thumbnailCUrlData: "缩略图 C URL / 数据",
    thumbnailTranslations: "缩略图翻译",
    thumbnailVariantC: "缩略图变体 C",
    time: "时间：",
    timestampSeconds: "时间戳（秒）",
    titleEGFrierenSawanoHiroyuki: "标题（例如：Frieren, Sawano Hiroyuki — 原声音乐）",
    titleThumbnailABExperiment: "标题与缩略图 A/B 实验",
    titleThumbnailABExperiments: "标题与缩略图 A/B 实验",
    titleThumbnailRolledBackToBaseline: "标题与缩略图已回滚到基线。",
    titleThumbnailOrTrackListChanged: "自上次 质量检查 报告以来，标题、缩略图或轨道列表已更改。请在发布前重新运行 质量检查 以保持结果准确。",
    to: "至",
    toHelpViewersDiscoverYourVideo: "帮助观众发现你的视频。",
    topicBroadcastNote: "主题 / 广播备注",
    totalCalls: "总调用次数",
    totalDuration: "总时长：",
    totalViews: "总观看次数",
    trackRemoved: "轨道已移除",
    trackVersionHistory: "轨道版本历史记录",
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
    uploadVideosViaTheUploadTab: "通过上传选项卡上传视频，在此处管理详情、字幕和发布排程。",
    uploadingDetails: "正在上传详情...",
    uploadingVideo: "正在上传视频...",
    uploadsAreAutomaticallyPausedBecauseUpload: "由于“仅通过 Wi-Fi 上传”模式处于活动状态，上传已自动暂停。",
    uploadsAreSplitInto256Kb: "上传被拆分为 256 KB 块，因此即使断开连接也能安全恢复。缩略图候选项和定位精灵图会在打开添加详情屏幕之前直接在设备端提取。",
    usage: "用法：",
    useTheEditButtonOnEach: "使用每个视频上的编辑按钮来管理可见性、受众 COPPA、标题 @频道提及、付费推广、时间线章节、人工智能 字幕和片尾画面。",
    useTheSliderOrLeftRight: "使用滑块或标记上的左/右方向键来移动秒数。",
    userIsNotAuthenticated: "用户未通过身份验证。",
    userNotFound: "未找到用户。",
    variantBThumbnail: "变体 B 缩略图",
    variantBTitleMax2Title: "变体 B 标题（最多 2 个标题变体）",
    versionHistory: "版本历史记录",
    viaInviteLinkOnly: "仅通过邀请链接",
    videoCards: "视频卡片",
    videoChapters: "视频章节",
    videoDeleted: "视频已删除",
    videoDescriptionUpTo10000Characters: "视频描述最多 10000 个字符",
    videoDetailsUploadedSaved: "视频详情已上传并保存",
    videoDubbingTrackLanguageVersion: "视频配音轨道 / 语言版本",
    videoDubbingTrackLanguage: "视频配音轨道语言",
    videoDubbingTracks: "视频配音轨道",
    videoFrameOptions: "视频帧选项",
    videoFrameSampling: "视频帧采样",
    videoLocation: "视频位置",
    videoMoodVibeMoodDiscovery: "视频氛围 / 感觉（氛围发现）",
    videoMoodSpoilerProtectionAiLanguage: "视频氛围、剧透保护、人工智能、语言与标签",
    videoNotFound: "未找到视频。",
    videoPassedAllPreFlightQa: "视频已通过所有飞行前 质量检查 检查！",
    videoPreview: "视频预览",
    videoReadyCompleteDetailsBeforePublishing: "视频已就绪！请在发布前完成详情。",
    videoRemoval: "视频移除",
    videoSyncOffsetMilliseconds: "视频同步偏移毫秒",
    videoTagsCommaSeparatedMax20: "视频标签（以逗号分隔，最多 20 个）",
    videoTitleIsRequired: "视频标题为必填项。",
    videoTitleMustBe100Characters: "视频标题必须为 100 个字符或更少。",
    videoTrackLabel: "视频轨道标签",
    videosCommentsCommunityPosts: "视频、评论和社区帖子",
    viewAll: "查看全部",
    viewerClipping: "观众剪辑",
    viewerSuggestions: "观众建议",
    viewers: "位观众",
    views: "次观看",
    visibility: "可见性",
    warningHistoryAppealStatus: "警告历史记录与申诉状态",
    warnings: "警告",
    webhookCreatedCopyYourHmacSigning: "网络钩子 已创建。请立即复制你的 HMAC 签名密钥。",
    webhookDeliveryLogNotFound: "未找到 网络钩子 投递日志。",
    webhookDeliveryLogsMax5Retries: "网络钩子 投递日志（最多 5 次重试 + 死信）",
    webhookEnabled: "网络钩子 已启用。",
    webhookEndpointUrl: "网络钩子 端点 URL",
    webhookEndpointUrlIsInvalidOr: "网络钩子 端点 URL 无效或被阻止。",
    webhookHmacSigningSecretShownOnce: "网络钩子 HMAC 签名密钥（仅显示一次）",
    webhookName: "网络钩子 名称",
    webhookNameEGDiscordRelay: "网络钩子 名称（例如：迪斯卡德中继）",
    webhookNameCannotBeEmpty: "网络钩子 名称不能为空。",
    webhookNotFound: "未找到 网络钩子。",
    webhookRevoked: "网络钩子 已撤销。",
    webhookSigningSecretRotated: "网络钩子 签名密钥已轮换。",
    webhooksOkDlq: "网络钩子（正常 / DLQ）",
    webvttStoredInBlob: "WebVTT 已存储在 blob 中。",
    whatAreYouWorkingOnShare: "你在忙什么？分享剪辑、投票或你的最新发布...",
    winningVariantAppliedToVideo: "获胜变体已应用到视频！",
    writeAClearRejectionReasonFor: "为投稿者写出明确的拒绝原因...",
    writeAMessageOrAttachA: "请先写一条消息或附加一张图片/视频。",
    writeFullEpisodeSynopsisKeyChapter: "写下完整剧集简介、关键章节时间戳、音乐鸣谢、参考链接或 @提及合作频道...",
    xKurotubeDeliveryEventIdUse: "X-KuroTube-Delivery：<event_id>（用作幂等键）",
    xRatelimitLimitMaximumRequestsPer: "X-RateLimit-Limit：每个 API 密钥每分钟的最大请求数",
    xRatelimitRemainingRemainingQuotaIn: "X-RateLimit-Remaining：活动窗口中剩余的配额",
    xRatelimitResetEpochSecondsWhen: "X-RateLimit-Reset：配额重置的纪元秒",
    xRayCardCategory: "X 射线卡片类别",
    xRayCardEditedPublished: "X 射线卡片已编辑并发布。",
    xRayCardUpdated: "X 射线卡片已更新。",
    xRayInfoCards: "X 射线信息卡",
    xRayInfoCardsCommunitySuggestions: "X 射线信息卡与社区建议",
    xRayPublishStatus: "X 射线发布状态",
    xRaySuggestionEditedPublished: "X 射线建议已编辑并发布。",
    xRaySuggestions: "X 射线建议",
    yesItIsMadeForKids: "是，它是面向儿童制作的",
    youCanChoose1ImageFor: "你可以为所选语言选择 1 张图片，或选择多个名为以下名称的文件 ",
    youDoNotHaveAnySeries: "你暂无任何系列。请在上方创建你的第一个系列！",
    youDoNotHavePermissionTo: "你没有权限删除此视频。",
    youDoNotHavePermissionTo_2: "你没有权限编辑此视频。",
    yourAccountIsSuspendedBanned: "你的账号已被暂停（封禁）",
    zone: "专区：",
  },
  moderation: {
    accountsToManageDemoSeederModeration: " 个账号，用于管理演示播种器、管理、用户反馈和安全。",
    demoBadgeOnCards: "卡片上的“DEMO”徽章",
    demoBadgeShown: "已显示“DEMO”徽章。",
    demoFiles: "/demo/ 文件",
    accessDeniedAdminOnly: "拒绝访问 • 仅管理员",
    accountAppeal: "账号申诉",
    accountBanLifted: "账号封禁已解除。",
    actionReasonNoteForWarningBan: "操作原因备注（用于警告 / 封禁）...",
    active: "活跃",
    actor: "操作者：",
    addHomeBanner: "添加首页横幅",
    addShopItemVirtualCoins: "添加商店商品（虚拟币）",
    adminConsole: "管理控制台",
    adminPermissionRequired: "需要管理员权限",
    allDemoDocuments: "所有演示文档",
    andThe: "和",
    appealApprovedAccountContentRestored: "申诉已批准，账号/内容已恢复。",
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
    coinPrice: "金币价格",
    coinReward: "金币奖励",
    coinShopItemAdded: "金币商店商品已添加！",
    coins: "金币",
    consumableItem: "消耗品",
    cosmeticItemName: "装饰商品名称...",
    create5FeaturedCreatorChannelsKagero: "创建 5 个精选创作者频道（卡格罗·伦德沃克斯、希比基音效工坊、佩拉吉克与波拉尔、维克托·奥普蒂克实验室、辛内玛·森贾档案馆）、14 个原创视频（360p–4K、24–240 FPS）、12 个短视频、可选配音、VTT 字幕、章节和弹幕。",
    createSeasonalEvent: "创建季节活动",
    daily: "每日",
    dailyCheckIn: "每日签到",
    danmakuStyle: "弹幕样式",
    deleteText: "删除",
    deleteAll: "全部删除",
    deleteAllDemo: "删除所有演示",
    deleteAllDemoData: "要删除所有演示数据吗？",
    deleteDemo: "删除演示",
    demoChannels: "演示频道",
    demoDataGenerationCancelled: "演示数据生成已取消。",
    demoDataStatus: "演示数据状态",
    demoSeederQuickUploadModerationFeedback: "演示播种器、快速上传、管理、反馈与安全。",
    demoVideos: "演示视频",
    description: "描述",
    device: "设备：",
    durationDays: "时长（天）",
    eventAccentColor: "活动强调色",
    eventDeleted: "活动已删除。",
    event: "活动：",
    evidence: "证据：",
    exampleKurotubeEpisode1Teaser: "示例：黑管第 1 集预告",
    excluded: "已排除。",
    expReward: "经验值奖励",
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
    featuredContentCuratedByKurotubeAdmins: "由黑管管理员策划的精选内容。",
    feedback: "反馈",
    feedbackBugReportsInbox: "反馈与错误报告收件箱",
    feedbackScreenshotAttachment: "反馈截图附件",
    fillDemoData: "填充演示数据",
    folderWillBeDeletedYourReal: "文件夹将被删除。你的真实视频保持安全。",
    followChannel: "关注频道",
    hide: "隐藏",
    highlightTitle: "亮点标题...",
    home: "首页",
    homeBannerAdded: "首页横幅已添加。",
    ifEmptyAFrameIsAutomatically: "如果为空，将自动从视频中截取一帧。",
    imageUrlOptional: "图片 URL（可选）",
    items: "商品",
    kuroOutfit: "黑服装",
    kurotubeAdminPanel: "黑管管理面板",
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
    moderation: "管理",
    newMissionAdded: "新任务已添加！",
    noAppealsSubmittedYet: "暂无已提交的申诉。",
    noBannersSavedYet: "暂无已保存的横幅。",
    noMatchingAuditLogEntriesYet: "暂无匹配的审计日志条目。",
    noNonDemoAccountsRegisteredYet: "暂无已注册的非演示账号。",
    noReportsMatchThisFilter: "暂无与此筛选条件匹配的举报。",
    noSeasonalEventLinkGeneral: "暂无季节活动链接（通用）",
    noUserFeedbackMatchesTheFilter: "暂无与筛选条件匹配的用户反馈。",
    noVideosInDatabaseYet: "数据库中暂无视频。",
    oneTime: "一次性",
    openOnly: "仅打开",
    openReports: "打开举报",
    or: "或",
    originalVideoSourcesOfflineFallback: "原始视频源与离线回退",
    password: "密码：",
    pending: "待处理",
    phase: "阶段：",
    play: "播放",
    postComment: "发布评论",
    previewToken: "预览令牌",
    profileTheme: "个人资料主题",
    publishVideo: "发布视频",
    quickInitial1VideoTitleUpload: "在工作室第 7 阶段之前快速初始上传 1 个视频 + 标题。",
    quickUploadAdmin: "快速上传（管理员）",
    readOnlyChronologicalTrailForSign: "用于登录、2FA、会话撤销和速率限制的只读时间顺序记录。",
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
    safeToReRunWithoutDuplicates: "可安全重复运行，不会产生重复内容。在工作室（第7阶段）上传真实视频后删除演示数据。",
    saveBanner: "保存横幅",
    saveMission: "保存任务",
    searchActionUidUsernameOrSummary: "搜索操作、UID、用户名或摘要...",
    seasonal: "季节性",
    seasonalEventNameEGWinter: "季节性活动名称（例如冬季礁石盛会）...",
    seasonalEventSaved: "季节性活动已保存！",
    security: "安全",
    securityAuditLogImmutable: "安全审计日志（不可更改）",
    selectAVideoAndEnterA: "请先选择一个视频并输入标题。",
    sender: "发送者：",
    shareVideo: "分享视频",
    shopItemDeleted: "商店商品已删除。",
    shortEventDescription: "简短活动描述...",
    shortSubtitle: "简短字幕...",
    shortVideoSummary: "简短视频摘要...",
    showingUserFeedbackSubmittedFromSettings: "正在显示从设置（S12-04）和帮助中心提交的用户反馈。",
    stickerPack: "贴纸包",
    subCategory: "子类别",
    switchAccount: "切换账号",
    tagsCommaSeparated: "标签（以逗号分隔）",
    target: "目标",
    targetAccountBanned: "目标账号已被封禁。",
    targetDeletedTakenDown: "目标已被删除/下架。",
    testAccount: "测试账号：",
    thisPageIsOnlyAvailableFor: "此页面仅适用于 ",
    thumbnailOptional: "缩略图（可选）",
    toContinue: "继续：",
    toUpdateToTheLatestSeekable: "更新为最新可定位格式。",
    total: "总计",
    type: "类型",
    typeHapusDemoOrDeleteDemo: "请输入 HAPUS DEMO 或 DELETE DEMO 以确认。",
    unban: "解除封禁",
    until: "截至",
    uploadVideo: "上传视频",
    userModeration: "用户管理",
    usesOfficialRoyaltyFreeHttpsStreaming: "使用官方免版税 HTTPS 流媒体来源（维基共享资源、互联网档案馆、布兰德基金会、Video.js），离线时自动切换为本地片段。",
    videoApproved: "视频已批准。",
    videoDeleted: "视频已删除。",
    videoFileMp4Webm: "视频文件（MP4/WebM）*",
    videoHidden: "视频已隐藏。",
    videoMoodOptional: "视频氛围（可选）",
    videoTitle: "视频标题 *",
    videosShorts: "视频和短视频",
    videosList: "视频列表",
    views: "观看次数",
    virtualCoinShop: "虚拟币商店",
    warn: "警告",
    warningSentToUser: "警告已发送给用户。",
    warnings: "警告：",
    watchMinutes: "观看分钟数",
    watchVideos: "观看视频",
    weekly: "每周",
    zone: "专区",
  },
  accessibility: {
    poseExpressionVariants: "（姿势/表情变体）",
    aBExperimentsRequire2To: "A/B 实验需要 2 到 3 个变体。",
    buttonsButtonRippleEffect: "按钮（按钮与波纹效果）：",
    closeDrawer: "关闭抽屉",
    closeDrawer_2: "关闭抽屉",
    closeReactionDuet: "关闭反应合拍",
    closeVoting: "关闭投票",
    dangerButtonClicked: "已点击危险按钮！",
    ghostButtonClicked: "已点击幽灵按钮！",
    iconbuttonClicked: "已点击 IconButton",
    localAccountVerificationEmailUseThe: "本地账号验证邮件。请使用下方的令牌或按钮继续。",
    maximum2TitleVariants: "标题变体最多 2 个。",
    maximum3ThumbnailVariants: "缩略图变体最多 3 个。",
    openAdminPanel: "打开管理面板",
    openAnyVideoAndTapThe: "打开任意视频，点击播放器下方的学习按钮，从字幕中收集单词。",
    openAnyVideoPlayerToCreate: "打开任意视频播放器，创建 标记语言 时间戳笔记或进度条上的彩色书签。",
    openSlideDrawerDemo: "打开滑动抽屉演示",
    openVoting: "打开投票",
    outlineButtonClicked: "已点击描边按钮！",
    primaryButtonClicked: "已点击主要按钮！",
    secondaryButtonClicked: "已点击次要按钮！",
    toggle: "切换",
    toggleAllIcons: "切换所有图标",
    uploadedSintel1080pBlenderOpenMovie: "已上传：Sintel 1080p 布兰德开放电影评测！",
  },
  routes: {
    applicationError: "应用错误",
    failedToLoadAdminPanel: "加载管理面板失败",
    failedToLoadChannel: "加载频道失败",
    failedToLoadCircleDetails: "加载圈子详情失败",
    failedToLoadClipDetails: "加载片段详情失败",
    failedToLoadClips: "加载片段失败",
    failedToLoadCommunityCircles: "加载社区圈子失败",
    failedToLoadCommunityGuidelines: "加载社区准则失败",
    failedToLoadContributionsHub: "加载贡献中心失败",
    failedToLoadConversation: "加载会话失败",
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
    failedToLoadKuroReward: "加载黑奖励失败",
    failedToLoadKuroShop: "加载黑商店失败",
    failedToLoadKurotubeStudio: "加载黑管工作室失败",
    failedToLoadKurowrapped: "加载黑年度回顾失败",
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
    failedToLoadVirtualCoinAccount: "加载虚拟币账号失败",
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
    msg_1DayMissed1StreakFreeze: "已错过 1 天——1 个连续打卡冻结将自动在今天保护你的连续记录。",
    accountIsInactiveOrRestricted: "账号未激活或受限。",
    activeBoostsNone: "已激活加成：无",
    activity: "活动",
    allLevels: "所有等级",
    alreadyCheckedInToday: "今天已经签到。",
    angry: "生气",
    autoArmed: "已自动装备",
    avatarPreview: "头像预览",
    awesome: "太棒了！",
    badgeUnlocked: "徽章已解锁！",
    best: "最佳",
    bonusTidalCyanFrame: "奖励：潮汐青色边框",
    buy_2: "购买",
    buyNow: "立即购买",
    cancelChangeMethod: "取消并更改付款方式",
    categorySpotlight: "类别聚焦",
    checkStatusSimulatePaymentSuccess: "检查状态 / 模拟支付成功",
    checkInFailed: "签到失败",
    checkedInToday: "今日已签到",
    claim: "领取",
    claimed: "已领取",
    claiming: "领取中...",
    closeBadgeDetails: "关闭徽章详情",
    closeCelebration: "关闭庆祝",
    closeDialog: "关闭对话框",
    closePreview: "关闭预览",
    coinsDayCap: "每日金币上限",
    common: "普通",
    completeTargetToUnlock: "完成目标以解锁",
    copied: "已复制！",
    current: "当前",
    d7Grand: "D7 • 盛大",
    dailyCheckIn: "每日签到",
    dailyCoinCap: "每日金币上限",
    date: "日期",
    detail: "详情",
    downloadQr: "下载 QR",
    epic: "史诗",
    equip: "装备",
    equipNow: "立即装备",
    equipped: "已装备",
    equippedCosmeticUpdated: "已装备的装饰已更新！",
    excited: "兴奋",
    failedToClaimMission: "领取任务失败",
    failedToEquipItem: "装备物品失败",
    failedToUpdateProfileShowcase: "更新个人资料展示失败",
    failedToUseItem: "使用物品失败",
    filterMonth: "按月筛选",
    fireShot: "火焰射击",
    frame: "边框",
    framePreview: "边框预览",
    happy: "开心",
    instantQrisAllEWallets: "即时 QRIS（所有电子钱包）",
    insufficientVirtualCoinsBalance: "虚拟币余额不足。",
    itemIsNotAvailableInThe: "该商品在商店中不可用。",
    itemNotOwnedInInventory: "背包中未拥有该物品。",
    jealous: "嫉妒",
    kuroInteractive: "黑（互动）",
    kuroCostume: "黑服装",
    kuroMascot: "黑吉祥物",
    kuroRewardNavigation: "黑奖励导航",
    kuroShop: "黑商店",
    kuroShopCategories: "黑商店类别",
    kuroShopCategoryCarousel: "黑商店类别轮播",
    kyuuuTapKuroToChat: "啾～！点击黑来聊天！",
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
    missed2DaysCheckInRestarts: "已错过 2 天以上——签到将从第 1 天重新开始。",
    missionNotFound: "未找到任务。",
    missionProgressHasNotReachedThe: "任务进度尚未达到目标。",
    missionRewardHasAlreadyBeenClaimed: "本期任务奖励已经领取。",
    mood: "心情",
    needCoins: "需要金币",
    newPerksUnlocked: "已解锁新特权：",
    nextItem: "下一个物品",
    noActiveMissions: "暂无进行中的任务",
    noBadgesInThisCategory: "该类别暂无徽章",
    noMatchingOutfitsOrItemsFound: "未找到匹配的服装或物品。",
    noPublicCatalogVideosFoundYet: "尚无公开目录视频。",
    noUnlockedBadgesYet: "尚无已解锁徽章",
    notOwned0x: "未拥有（0 个）",
    on: "开",
    onlyAdminsCanDeleteCatalogItems: "只有管理员可以删除目录商品。",
    onlyAdminsCanManageSeasonalEvents: "只有管理员可以管理季节性活动。",
    onlyAdminsCanModifyMissions: "只有管理员可以修改任务。",
    onlyAdminsCanModifyShopItems: "只有管理员可以修改商店商品。",
    openKuroBuddy: "打开黑伙伴",
    outOfStockPurchaseOneFirst: "已售罄。请先在黑商店购买一个。",
    owned: "已拥有",
    pet: "宠物",
    pinned: "已置顶",
    pressFireShotToPreviewLive: "按 \"火焰射击\" 预览实时弹幕",
    previewOnProfileCardBackdrop: "在个人资料卡片背景上预览",
    previousItem: "上一个物品",
    progress: "进度",
    purchaseFailed: "购买失败",
    rare: "稀有",
    readyToday: "今日已就绪",
    recommend: "推荐",
    removeFromShowcase: "从展示中移除",
    rest: "休息",
    rewardsOutfits: "奖励与服装",
    sad: "难过",
    scared: "害怕",
    searchLedger: "搜索账本...",
    searchOutfitsFramesDanmakuStickers: "搜索服装、边框、弹幕、贴纸...",
    selectKuroMood: "选择黑的心情：",
    serverVerified: "已通过服务器验证",
    shopItemNotFound: "未找到商店商品。",
    showAll: "全部显示",
    showAllBadges: "显示所有徽章",
    signInIsRequired: "需要登录。",
    signInToEarnLevel06: "登录以获取 0–6 级经验值、每日签到连续记录、任务和 34 枚插画徽章。",
    signInToEquipItems: "登录以装备物品。",
    signInToPreviewAndUnlock: "登录以预览并使用虚拟币解锁黑服装、头像框、个人资料主题和实用物品。",
    signInToTrackYourVirtual: "登录以查看你的虚拟币和经验值余额。",
    signInWithAnActiveAccount: "请使用活跃账号登录以领取任务。",
    signInWithAnActiveAccount_2: "请使用活跃账号登录以进行每日签到。",
    signInWithAnActiveAccount_3: "请使用活跃账号登录以购物。",
    signInWithAnActiveAccount_4: "请使用活跃账号登录以使用实用物品。",
    sort: "排序：",
    statusUnlocked: "状态：已解锁！",
    streakFreezeCrystalWorksAutomaticallyTo: "连续打卡冻结水晶会在你错过 1 天时自动保护你的连续记录。",
    streakFreezeCrystals: "连续打卡冻结水晶",
    supportedByAllEWalletsMobile: "支持所有电子钱包和手机银行",
    table: "表格",
    tapKuroToSeeReactions: "点击黑查看反应！",
    tapKuro: "点击黑！",
    tapLevel: "点击等级",
    tapTakoOrPickAnExpression: "点击塔可或在下方选择一个表情！",
    theme: "主题",
    thisSeasonalEditionItemIsNo: "该季节限定商品已不再激活。",
    tickle: "挠痒痒",
    timestamp: "时间戳",
    toggleKuroBuddyPanel: "切换黑伙伴面板",
    totalPayment: "总付款",
    tryText: "试试",
    trySelectingAnotherMissionFilter: "请尝试选择其他任务筛选条件。",
    unlockThisBadgeFirstToShowcase: "请先解锁此徽章以进行展示。",
    unlocked: "已解锁",
    upcoming: "即将到来",
    use: "使用",
    utilityItemNotFound: "未找到实用物品。",
    validFor: "有效期：",
    verifiedLedgerEntries: "已验证的账本条目",
    verifyingBankIndonesiaQris: "正在验证印度尼西亚银行 QRIS...",
    viewEventMissions: "查看活动任务",
    virtualCoins: "虚拟币",
    watchVideosPostCommentsOrCheck: "观看视频、发表评论或每日签到，解锁你的第一枚徽章。",
    yaaawnKuroIsTakingA5: "哈啊……黑正在小睡 5 分钟……呼呼",
    youAlreadyOwnThisCosmeticItem: "你已经拥有这个装饰物品。",
  },
  auth: {
    msg: ".",
    msg_127001Local: "127.0.0.1（本地）",
    accountCreatedPleasePersonalizeYourProfile: "账号已创建！请个性化你的个人资料。",
    accountEmailAddress: "账号电子邮箱地址",
    accountNotFoundToComplete2fa: "未找到可完成两步验证的账号。",
    addAnotherAccount: "添加另一个账号",
    alreadyHaveAnAccount: "已有账号？",
    anErrorOccurredWhileProcessingThe: "处理请求时发生错误。",
    and: "和",
    animeFanContentCreatorOnKurotube: "黑管上的动漫粉丝与内容创作者！",
    appTheme: "应用主题",
    appearanceLanguage: "外观与语言",
    available: "可用",
    backToSignIn: "返回登录",
    becauseKurotubeRunsOnALocal: "因为黑管运行在本地第二阶段后端，已向以下地址发送模拟邮件 ",
    checkingAvailability: "正在检查可用性...",
    chooseAGoogleAccount: "选择一个 谷歌 账号",
    chooseAnActiveKurotubeAccount: "选择一个活跃的黑管账号",
    chooseYourProfileAvatar: "选择你的个人资料头像",
    chooseYourVisualThemeAndApp: "选择你的视觉主题和应用语言",
    closeAccountSwitcher: "关闭账号切换器",
    closeSignIn: "关闭登录",
    confirmNewPassword: "确认新密码",
    connecting: "正在连接...",
    continue: "继续",
    continueThisAction: "继续此操作",
    continueToKurotubeWithOneTap: "一键继续使用黑管：",
    continueWatchingAsGuest: "以游客身份继续观看",
    continueWithThisEmail: "使用此邮箱继续",
    createAStrongNewPasswordFor: "为你的黑管账号创建一个强度高的新密码",
    createKurotubeAccount: "创建黑管账号",
    createNewAccount: "创建新账号",
    creatingAccount: "正在创建账号...",
    currentPasswordIsIncorrect: "当前密码不正确",
    darkTheme: "深色主题",
    dateOfBirthMin13Years: "出生日期（至少 13 岁）",
    demoAccountsAreForInteractionSimulation: "演示账号仅用于互动模拟，不能用于登录。",
    demoAccountsCannotBeUsedTo: "演示账号不能用于登录。",
    devMailboxDevMailbox: "开发者邮箱（/dev/mailbox）",
    displayName: "显示名称",
    emailAddress: "电子邮箱地址",
    emailOrUsername: "邮箱或用户名",
    emailOrUsernameNotFound: "未找到邮箱或用户名",
    enterOneOfYourUnusedSingle: "请输入一个未使用的一次性恢复代码（例如 ABCD-1234）。",
    enterThe6DigitCodeFrom: "请输入验证器应用中的 6 位代码。",
    enterYourEmailOrUsername: "请输入你的邮箱或用户名...",
    enterYourPassword: "请输入你的密码...",
    enterYourRegisteredEmailToReceive: "请输入注册邮箱以接收恢复链接",
    exampleSakuraHaruka: "例如：Sakura Haruka",
    failedToResetPassword: "重置密码失败",
    failedToSwitchAccount: "切换账号失败",
    failedToSwitchProfile: "切换个人资料失败",
    fair: "一般",
    finishEnterHome: "完成并进入首页",
    forgotPassword: "忘记密码？",
    forgotPassword_2: "忘记密码？",
    googleSignInFailedPleaseTry: "谷歌 登录失败。请重试。",
    hidePassword: "隐藏密码",
    iAgreeToKurotube: "我同意黑管",
    invalidAuthenticatorCode: "验证器代码无效。",
    invalidEmailAddressFormat: "电子邮箱地址格式无效",
    invalidOrAlreadyUsedRecoveryCode: "恢复代码无效或已使用。",
    joinTheLargestCommunityOfAnime: "加入最大的动漫创作者与观众社区",
    kidsProfile: "儿童个人资料",
    kurotubeUsersMustBeAtLeast: "黑管用户必须至少 13 岁。",
    kurotubeWillTailorVideoRecommendationsOn: "黑管将在你的首页动态中为你定制视频推荐",
    lightTheme: "浅色主题",
    minimum8Characters: "至少 8 个字符...",
    mustBeSignedIn: "必须登录",
    mustBeSignedInToChange: "必须登录才能更改密码",
    mustBeSignedInToUpdate: "必须登录才能更新个人资料",
    nameEmailCom: "name@email.com",
    nameGmailCom: "name@gmail.com",
    newPassword: "新密码",
    newPasswordMustBeAtLeast: "新密码必须至少 8 个字符",
    newToKurotubeCommunity: "第一次来到黑管社区？",
    noSavedAccountsYetSignIn: "尚无已保存账号。登录以添加账号。",
    openDevMailbox: "打开开发者邮箱",
    or: "或",
    password: "密码",
    passwordConfirmationDoesNotMatch: "密码确认不一致",
    passwordMustBeAtLeast8: "密码必须至少 8 个字符",
    passwordResetLinkSentToDev: "密码重置链接已发送到 /dev/mailbox！",
    passwordResetTokenIsInvalidOr: "密码重置令牌无效或已过期。",
    passwordStrength: "密码强度：",
    passwordUpdatedPleaseSignIn: "密码已更新！请登录。",
    pickAFavoritePresetCharacterOr: "选择一个喜欢的预设角色或上传你自己的照片",
    pleaseEnterAValidEmailAddress: "请输入有效的电子邮箱地址",
    pleaseEnterYourDateOfBirth: "请输入你的出生日期（年龄政策）",
    pleaseEnterYourDisplayName: "请输入你的显示名称",
    pleaseEnterYourKurotubeAccountDetails: "请输入你的黑管账号信息。",
    pleaseEnterYourKurotubeEmailOr: "请输入你的黑管邮箱或用户名",
    pleaseEnterYourPassword: "请输入你的密码",
    primaryLanguage: "主要语言",
    profileNotFound: "未找到个人资料",
    quickSignInAsNakamaGoogle: "以 伙伴 谷歌 快速登录",
    recovery: "找回",
    recoveryLinkSent: "恢复链接已发送！",
    registrationFailedPleaseTryAgain: "注册失败。请重试。",
    rememberMe: "记住我",
    repeatNewPassword: "重复新密码...",
    resetPassword: "重置密码",
    resetTokenNotFoundPleaseCheck: "未找到重置令牌。请再次检查你的链接。",
    savedAccounts: "已保存账号",
    selectedAccountWasNotFound: "未找到所选账号",
    showPassword: "显示密码",
    signIn: "登录",
    signInFailedPleaseVerifyYour: "登录失败。请验证你的凭据。",
    signInHere: "在此登录",
    signInToKurotube: "登录黑管",
    signInWithGoogle: "使用 谷歌 登录",
    signInWithYourKurotubeAccount: "使用你的黑管账号登录，互动、保存观看历史，并支持你喜欢的创作者！",
    signOutOfAllAccounts: "退出所有账号",
    signUp: "注册",
    signUpNow: "立即注册",
    signedOutOfAllAccounts: "已退出所有账号",
    signingIn: "正在登录...",
    strong: "强",
    switchAccountProfile: "切换账号与个人资料",
    termsOfServiceV10: "服务条款 v1.0",
    twoStepVerification: "两步验证",
    twoStepVerification2faIsRequired: "此账号需要两步验证（2FA）。",
    uniqueUsername: "唯一用户名",
    updating: "正在更新...",
    uploadCustomPhoto: "上传自定义照片",
    userNotFound: "未找到用户",
    usernameIsInvalidOrAlreadyTaken: "用户名无效或已被占用",
    verificationFailedPleaseCheckYourCode: "验证失败。请检查你的代码。",
    verificationToken: "验证令牌",
    verificationTokenIsInvalidOrExpired: "验证令牌无效或已过期。",
    verifySignIn: "验证并登录",
    verifyUsingYourRegisteredWebauthnPasskey: "使用你注册的 WebAuthn 密钥或设备生物识别进行验证。",
    verifyWithPasskey: "使用密钥验证",
    verifyingPasskey: "正在验证密钥...",
    veryStrongSecure: "非常强（安全）",
    veryWeak: "非常弱",
    welcomeToKurotube: "欢迎来到黑管！",
    whatAreYourInterests: "你对什么感兴趣？",
    youMustAgreeToTheKurotube: "你必须同意黑管服务条款。",
    yourEmailHasBeenVerifiedPlease: "你的邮箱已验证！请登录。",
  },
  analytics: {
    activeDays: "活跃天数",
    activityIndex0100: "活动指数（0–100）",
    additionalCountriesBreakdown: "更多国家/地区明细",
    audienceAnalyticsCards: "受众分析卡片",
    backToYourAudience: "返回你的受众",
    clipsCreated: "已创建的片段",
    completeBreakdown: "完整明细",
    downloadPngCard: "下载 PNG 卡片",
    failedToRenderKurowrappedCard: "渲染黑年度回顾卡片失败。",
    favoriteChannels: "喜欢的频道",
    hourlyViewingDensity: "每小时观看密度",
    hrs: "小时",
    index0100: "指数 0–100",
    kurowrappedCardIsReadyToShare: "黑年度回顾卡片已准备好分享！",
    latestCreation: "最新作品",
    latestRelease: "最新发布",
    nextAudienceCard: "下一张受众卡片",
    notesSaved: "笔记已保存",
    onThisDayMemories: "那年今日回忆",
    openFullBreakdown: "打开完整明细",
    peak: "峰值",
    previousAudienceCard: "上一张受众卡片",
    recentActivity: "最近活动",
    selectKurowrappedYear: "选择黑年度回顾年份",
    selected: "已选",
    sessionDurationDistribution: "会话时长分布",
    shareCard: "分享卡片",
    shares: "分享",
    swipeTapAnyCardForFull: "滑动并点击任意卡片查看完整详情",
    topVideosLiveStreams: "热门视频与直播",
    topZones: "热门专区",
    totalFollowers: "总关注者",
    videosDays: "视频与天数",
    viewCategoryDetails: "查看类别详情",
    viewWatchesClipsAchievementsFromThis: "查看这一天在往年的观看、片段与成就",
    watchTime: "观看时长",
    watchTime_2: "观看时长",
    weeklyActivityDistribution: "每周活动分布",
    window: "窗口",
    yourAudience: "你的受众",
  },
  search: {
    allDurations: "所有时长",
    allQualities: "所有画质",
    allTypes: "所有类型",
    anytime: "任何时间",
    channels: "频道",
    communityCircles: "社区圈子",
    contentChannels: "内容与频道",
    duration: "时长",
    episode: "剧集",
    exploreSearchContent: "浏览与搜索内容",
    followers: "关注者",
    hasSubtitlesVtt: "有字幕（VTT）",
    highestRated: "评分最高",
    insideVideoSubtitles: "视频内（字幕）",
    long10Min: "长（超过 10 分钟）",
    medium110Min: "中等（1–10 分钟）",
    members: "成员",
    mostPopular: "最受欢迎",
    mostRelevant: "最相关",
    multiAudioDubbed: "多音频 / 配音",
    newest: "最新",
    noMatchingResults: "没有匹配结果",
    quality: "画质",
    resetFilters: "重置筛选条件",
    season: "季",
    seasons: "季",
    seriesSeasons: "系列与季",
    short1Min: "短（少于 1 分钟）",
    showAllContent: "显示所有内容",
    sortResults: "对结果排序",
    thisMonth: "本月",
    thisWeek: "本周",
    thisYear: "今年",
    tryDifferentKeywordsOrAdjustDuration: "请尝试其他关键词，或调整时长、画质和上传日期筛选条件。",
    typeWordsOrDialogueSpokenInside: "在上方搜索栏输入视频中说的话或台词，可直接跳转到那一刻。",
    uploadDate: "上传日期",
    videoMood: "视频氛围",
    videos: "视频",
    visitChannel: "访问频道",
  },
  legalAndHelp: {
    activeSessions2faPrivacy: "活跃会话、两步验证与隐私",
    allTopics: "所有主题",
    backToHelpCenter: "返回帮助中心",
    clickToUploadScreenshot: "点击上传截图",
    closeTopicExplorer: "关闭主题浏览器",
    configurePipCaptionsDanmaku: "配置画中画、字幕与弹幕",
    contactUs: "联系我们",
    describeYourIssueInDetailIncluding: "请详细描述你的问题，包括发生时间和任何错误信息...",
    didThisOfficialGuideHelpResolve: "这份官方指南是否帮助解决了你的问题？",
    documentTableOfContents: "文档目录",
    expandAllSteps: "展开所有步骤",
    failedToSendSupportMessage: "发送支持消息失败。",
    findGuidesFor60fpsPlaybackDanmaku: "查找关于 60FPS 播放、弹幕、字幕、账号设置和离线存储的指南。",
    guideCategories: "指南类别",
    guideStepsCopiedToClipboard: "指南步骤已复制到剪贴板。",
    guideSummary: "指南摘要",
    guidelines: "准则",
    help: "帮助",
    helpPolicySettings: "帮助与政策设置",
    helpCategories: "帮助类别",
    helpCenter: "帮助中心",
    helpSettings: "帮助设置",
    helpTopicExplorer: "帮助主题浏览器",
    helpTopicSearchResults: "帮助主题搜索结果",
    howCanWeHelp: "有什么可以帮你？",
    issueCategory: "问题类别：",
    issueDescription: "问题描述：",
    kurotubeHelpCenter: "黑管帮助中心",
    kurotubeHelpTopicExplorer: "黑管帮助主题浏览器",
    loadingMoreTopics: "正在加载更多主题...",
    manageCacheResolution: "管理缓存与分辨率",
    maximumScreenshotSizeIs5mb: "截图最大为 5MB",
    noMatchingTopicsFound: "未找到匹配的主题",
    notHelpful: "没有帮助",
    of: "/",
    officialGuide: "官方指南",
    officialNotesKuroteamTips: "官方笔记与黑团队提示",
    officialPolicyLegalDocuments: "官方政策与法律文件",
    offlineDownloads: "离线下载",
    openHelpTopicExplorer: "打开帮助主题浏览器",
    openTopicExplorer: "打开主题浏览器",
    playerAudio: "播放器与音频",
    pleaseDescribeYourIssueMin8: "请描述你的问题（至少 8 个字符）",
    pngJpgUpTo5mb: "PNG、JPG 最大 5MB",
    popular: "热门",
    popularSearches: "热门搜索：",
    prerequisitesRequirements: "前提条件与要求",
    print: "打印",
    privacy: "隐私",
    questionsAboutThisPolicyContactKurotube: "对本政策有疑问？请联系黑管支持团队。",
    quickJump: "快速跳转",
    quickSelfService: "快速自助服务",
    readGuide: "阅读指南",
    removeScreenshot: "移除截图",
    reportAnIssue: "报告问题",
    screenshotAttachmentOptional: "截图附件（可选）：",
    screenshotPreview: "截图预览",
    searchHelpTopics: "搜索帮助主题",
    searchTopicsDanmakuSubtitlesPip: "搜索主题（弹幕、字幕、画中画）...",
    selectACategoryOrSearchStep: "选择一个类别或搜索分步指南",
    sendHelpMessage: "发送帮助消息",
    sendTicketScreenshots: "发送工单与截图",
    sendingReport: "正在发送报告...",
    show8PopularTopics: "显示 8 个热门主题",
    showing: "正在显示",
    stepByStepProcedure: "分步流程",
    stillNeedHelpSendAnIssue: "仍需帮助？请向官方黑管支持团队发送问题报告。",
    supportMessageSavedTheKurotubeSupport: "支持消息已保存！黑管支持与管理员团队可以查看。",
    terms: "条款",
    thankYouForYourFeedback: "感谢你的反馈！",
    thankYouForYourFeedbackOur: "感谢你的反馈！我们的团队会持续改进指南。",
    theHelpTopicYouAreLooking: "你要找的帮助主题可能已更新或移动。",
    topicNotFound: "未找到主题",
    topics: "主题",
    topics_2: "主题",
    unableToCopyGuideRightNow: "目前无法复制指南。",
    viewGuide: "查看指南",
    yesHelpful: "是，有帮助",
  },
  misc: {
    more: "...更多",
    clickToTestActiveStateMicro: "（点击测试激活状态与微动画）",
    noManualMeaningAdded: "（未手动添加含义）",
    you: "（你）",
    importFontsCssActive: "@import fonts.css 已激活",
    msg_1ColorPaletteDesignTokens: "1. 配色与设计令牌",
    msg_2TypographyKurofontShowcase: "2. 排版与黑字体展示",
    msg_3TakoMascotChibiBlueOctopus: "3. 塔可吉祥物（Q版蓝色章鱼）",
    msg_4CustomSvgIconSet26: "4. 自定义 SVG 图标集（26 个统一图标）",
    msg_5ReusableBaseUiComponents: "5. 可复用的基础 用户界面 组件",
    msg_6DigitCodeDoesNotMatch: "6 位代码不匹配。请确保设备时钟准确，然后重试。",
    accountIsRestrictedFromCreatingTime: "该账号被限制创建时光胶囊。",
    addedToPlaylist: "已添加到播放列表！",
    additionalDetailsOptional: "更多详情（可选）",
    allAnimeModernColorTokensKurofont: "所有动漫现代配色令牌、黑字体排版、塔可吉祥物（6 种姿势）、带微动画的 26 个统一 SVG 图标，以及供后续阶段使用的可复用基础组件。",
    animation: "动画",
    animeVideoTitle: "动漫视频标题",
    appLockPinMustBe4: "应用锁 PIN 必须为 4 到 8 位数字。",
    approveSuggestion: "批准建议",
    approved: "已批准",
    approvedSkipSegments: "已批准的跳过片段",
    audioSyncCalibration: "音频同步校准",
    audioVolumeLevel: "音频音量",
    authenticationIsRequiredForThisAction: "执行此操作需要身份验证。",
    autoCommunity: "自动社区",
    autoSync: "自动同步",
    autoplayMustBeMutedMuted1: "自动播放（必须静音 / muted=1）",
    autoplayNextVideo: "自动播放下一个视频",
    avatarsBadgesChipsVideoCard: "头像、徽章、标签与视频卡片：",
    backToFullEpisode: "返回完整剧集",
    blockedUrl: "已屏蔽的 URL",
    browserDoesNotSupportDuetRecording: "浏览器不支持合拍录制",
    canvas2dContextIsUnavailable: "Canvas 2D 上下文不可用",
    canvasCapturestreamIsNotSupportedIn: "此 网页视图 不支持 canvas.captureStream",
    cardRescheduledForTomorrow1Day: "卡片已重新安排到明天（1 天间隔）。",
    changesSavedSuccessfully: "更改已成功保存！",
    chapterOrSkipMarkerLabelIs: "需要章节或跳过标记标签。",
    chapterTitleEGMainDiscussion: "章节标题（例如主要讨论）",
    checkbox: "复选框",
    chooseOpmlXmlFile: "选择 .opml / .xml 文件",
    clear: "清除",
    clearMailbox: "清空邮箱",
    clipTitleIsRequired: "需要片段标题。",
    clipsHighlightsAreDisabledByThe: "此视频的创作者已禁用片段与精选。",
    commentsAreDisabledOnThisVideo: "此视频已禁用评论。",
    communityChaptersSkipMarkers: "社区章节与跳过标记",
    communityCircle: "社区圈子",
    communityContribution: "社区贡献",
    communityHighlights: "社区精选",
    communityHighlightsAreTurnedOffBy: "此视频的创作者已关闭社区精选。",
    communityTrack: "社区音轨",
    compareTwoVideosSideBySide: "并排比较两个视频，可选择使用主时钟同步",
    configureIceStunTurn: "配置 ICE STUN TURN",
    contentCategory: "内容类别",
    contentIsLoadedDirectlyFromThe: "内容直接从本地数据库加载。请以管理员身份登录以上传视频或生成演示数据。",
    continueOpening: "继续打开",
    continuePlayback: "继续播放",
    continueWatchingSeries: "继续观看系列",
    contribute: "贡献",
    contributeSubtitleAudioDub: "贡献字幕 / 音频配音",
    contributionsAreDisabledForThisVideo: "此视频已禁用贡献。",
    controlOriginal: "控件（原始）",
    copyHtmlTags: "复制 HTML 标签",
    copyIframe: "复制 Iframe",
    copyJson: "复制 JSON",
    copyUrlManuallyFromTheField: "请从字段中手动复制 URL。",
    createFirstClip: "创建第一个片段",
    createYourFavoriteMomentClipFirst: "请先创建你最喜欢的时刻片段，让社区投票并制作精选集锦。",
    creatorCurated: "创作者精选",
    dataExportedToJson: "数据已导出为 JSON",
    databaseResetToDemoData: "数据库已重置为演示数据",
    decisionPoint: "决策点",
    defaultAudio: "默认音频",
    defaultEmbedAudioTrack: "默认嵌入音频轨道",
    defaultEmbedSubtitle: "默认嵌入字幕",
    defaultMicrophone: "默认麦克风",
    describeTheContextOrTimestampOf: "请描述问题的背景或时间戳...",
    describeThisEpisodeOrSongLyrics: "请描述本集或歌曲歌词...",
    destinationDomain: "目标域名",
    devMailbox: "开发者邮箱",
    disableHighlightsTab: "禁用精选标签页",
    documentId: "文档 ID",
    documents: "文档",
    downloadQrSvg: "下载 QR SVG",
    dueDate: "截止日期",
    dueNow: "现在到期",
    duplicate: "复制",
    editPlaylist: "编辑播放列表",
    editVocabulary: "编辑词汇",
    embedDisabledRestricted: "嵌入已禁用 / 受限",
    embedUrl: "嵌入 URL",
    enableDefaultSubtitles: "启用默认字幕",
    endSec: "结束（秒）",
    enterAValidPinToDisable: "请输入有效的 PIN 以禁用应用锁。",
    exampleCyberSakuraEpisode01: "例如：Cyber Sakura 第 01 集...",
    exampleEnglishFansub: "例如：English (Fansub)",
    experimentConfigurationSavedAndStarted: "实验配置已保存并启动。",
    exploreRecommended: "浏览推荐",
    exported: "已导出：",
    feedIsUnavailable: "动态不可用。",
    feedUrl: "动态 URL",
    followYourFavoriteCreatorsSoTheir: "关注你喜欢的创作者，他们的最新上传将显示在关注标签页中。",
    formInputsTextControls: "表单输入与文本控件：",
    from: "发件人：",
    gearClicked: "已点击齿轮",
    goHome: "返回首页",
    heightPx: "高度（px）",
    hoverForTooltip: "悬停以查看工具提示",
    iceServerConfigurationPublicStunOptional: "ICE 服务器配置（公开 STUN 与可选 TURN）",
    iframeHtmlCode: "Iframe HTML 代码",
    importOpml20SubscriptionsWith: "导入 OPML 2.0 订阅（带预览）",
    indexeddbIsNotSupportedInThis: "此环境不支持 索引数据库",
    infoNotificationDisplayed: "已显示信息通知！",
    interactiveDrawer: "互动抽屉",
    interactiveEventsMustHaveBetween2: "互动活动必须有 2 到 4 个选项。",
    internetConnectionRestored: "互联网连接已恢复！",
    invalidChoice: "选项无效。",
    invalidClipTimeRange: "片段时间范围无效。",
    invalidDateTimeFormatUseYyyy: "日期/时间格式无效。请使用 YYYY-MM-DDTHH:mm",
    invalidEventTimestamp: "活动时间戳无效。",
    invalidIanaTimezone: "IANA 时区无效。",
    invalidMoodSelection: "心情选择无效。",
    invalidOpmlFileOrBlockedBy: "OPML 文件无效或被安全检查拦截。",
    invalidSettingsValue: "设置值无效。",
    invalidUrlFormat: "URL 格式无效",
    jsonCopied: "JSON 已复制",
    kurotubeFeaturedHighlights: "黑管精选集锦",
    kurotubeFeedRefreshed: "黑管动态已刷新！",
    kurotubeMyNotesBookmarks: "黑管我的笔记与书签",
    kurotubeNeedsCameraAndMicrophonePermission: "黑管需要相机和麦克风权限，才能在原视频旁录制你的反应。在你按下录制按钮之前，相机不会自动录制。",
    kurotubeShareLink: "黑管分享链接",
    kurotubeOriginal60fpsAnimeVideoStreaming: "黑管：原创 60FPS 动漫视频流媒体",
    learning: "学习",
    leave: "离开",
    leftPanel: "左侧面板",
    less: "更少",
    lightMode: "浅色模式",
    likedYourCommentHyperbubbleAnalogSynth: "给你的评论点赞：\"Hyperbubble analog synth sounds amazing\"",
    link: "链接：",
    localDbRoleSimulationJsonExport: "本地数据库、角色模拟与 JSON 导出",
    localVerificationOrPasswordResetEmails: "本地验证或密码重置邮件将显示在这里。",
    m: "m",
    mailboxCleared: "邮箱已清空",
    markerAppliedDirectlyToVideo: "标记已直接应用到视频！",
    markerApprovedMergedIntoVideo: "标记已批准并合并到视频中！",
    masterClockSynced: "主时钟：已同步",
    mastered: "已掌握",
    meaning: "含义",
    mediarecorderIsUnavailableInThisBrowser: "此浏览器中 媒体录制器 不可用",
    mentionedYouInACommentTakokuro: "在评论中提到你：\"@takokuro 快看这个新的 4K 50fps 分形！\"",
    micMuted: "麦克风已静音",
    microphonePermissionDeniedEnableRecordAudio: "麦克风权限被拒绝。请在安卓/浏览器设置中启用 RECORD_AUDIO。",
    millisecondSyncCalibration: "毫秒同步校准",
    moveHighlightDown: "将精选下移",
    moveHighlightUp: "将精选上移",
    myNotesBookmarks: "我的笔记与书签",
    newPlaylistName: "新播放列表名称...",
    nextEp: "下一集",
    nextSlide: "下一张幻灯片",
    noDefaultSubtitle: "无默认字幕",
    noMatchingVocabularyFound: "未找到匹配的词汇。",
    noVideoSegmentsToStitch: "没有可拼接的视频片段",
    noVideosInThisCategory: "该类别暂无视频",
    notAuthorizedToApplyWinner: "无权应用获胜者。",
    notAuthorizedToModifyThisExperiment: "无权修改此实验。",
    notAuthorizedToRollBackExperiment: "无权回滚实验。",
    notesExportedToJsonJson: "笔记已导出为 JSON（.json）",
    notesExportedToMarkdownMd: "笔记已导出为 标记语言（.md）",
    notesForCreatorOptional: "给创作者的备注（可选）",
    notification: "通知",
    now: "现在",
    oembed10EndpointResponse: "oEmbed 1.0 端点响应",
    officialKurotubeChannel: "官方黑管频道。",
    onlyAdminAccountsAreAllowedTo: "只有管理员账号可以使用此快速上传功能。",
    onlyScheduledTimeCapsulesCanBe: "只有已安排的时光胶囊可以编辑。",
    onlyTheVideoCreatorCanManage: "只有视频创作者可以管理精选。",
    onlyTheVideoOwnerCanCreate: "只有视频所有者可以创建 A/B 实验。",
    onlyTheVideoOwnerCanManage: "只有视频所有者可以管理时间线反应。",
    onlyTheVideoOwnerOrAdmin: "只有视频所有者或管理员可以批准建议。",
    onlyTheVideoOwnerOrAdmin_2: "只有视频所有者或管理员可以管理互动活动。",
    oopsSomethingWentWrong: "哎呀！出了点问题",
    opml20SubscriptionImport: "OPML 2.0 订阅导入",
    opmlXmlContents: "OPML XML 内容",
    options: "选项",
    originalVideo: "原视频",
    pasteOpml20FileContents: "请在此粘贴 OPML 2.0 文件内容（例如 <opml version=\"2.0\"><body><outline ... /></body></opml>）",
    personalMarkdownNotesTimestampMarkersSaved: "个人 标记语言 笔记与时间戳标记已保存在本地并已建立搜索索引",
    playAt: "在以下位置播放",
    playBoth: "两者都播放",
    playlistLinkCopied: "播放列表链接已复制！",
    playlistSavedToYourLibrary: "播放列表已保存到你的库",
    pleaseSelectATrackFileFirst: "请先选择一个音轨文件。",
    pleaseSignInFirstToReport: "请先登录以举报内容。",
    previewXml: "预览 XML",
    previousSlide: "上一张幻灯片",
    privateFeed: "私密动态",
    privateOrScheduledVideosCannotBe: "私密或已安排的视频无法通过嵌入方式嵌入或分享。",
    proposeNewMarker: "提议新标记",
    publicFeedUrl: "公开动态 URL",
    publicModerationApprovedContentOnly: "仅限公开管理已批准内容",
    publishReactionDuet: "发布反应合拍",
    pullDownToRefreshFeed: "下拉刷新动态",
    questionOrPromptTextIsRequired: "需要问题或提示文本。",
    reEnableHighlights: "重新启用精选",
    reaction: "反应",
    reactionDuetNotAllowed: "不允许反应合拍",
    reactionDuetPublishedWithOriginalVideo: "反应合拍已连同原视频署名发布！",
    reactionDuetStudio: "反应合拍工作室",
    reactionDuetTitle: "反应合拍标题",
    reactions: "反应",
    readingRomaji: "读音 / 罗马字",
    readyToAdd: "已准备好添加",
    readyToTalk: "已准备好说话",
    reconnect: "重新连接",
    reedSolomonQrCode: "Reed-Solomon QR 码",
    refreshingVideosFromDatabase: "正在从数据库刷新视频...",
    rejectSuggestion: "拒绝建议",
    releaseToRefreshFeed: "松开以刷新动态",
    reportContent: "举报内容",
    requestingCameraPermission: "正在请求相机权限...",
    resetTheEntireLocalDatabaseAnd: "要重置整个本地数据库并重新加载演示数据吗？",
    restartHere: "从这里重新开始",
    restoreAutomaticSelection: "恢复自动选择",
    retake: "重新拍摄",
    rightPanel: "右侧面板",
    rss20Atom10: "RSS 2.0 与 Atom 1.0 动态",
    rssAtomFeedsAreOnlyAvailable: "RSS/Atom 动态仅适用于公开合集",
    rtcpeerconnectionIsUnavailableInThisWebview: "此 网页视图 环境中 RTC对等连接 不可用。",
    saveConfiguration: "保存配置",
    savePlaylist: "保存播放列表",
    saveToPlaylist: "保存到播放列表",
    saveVocabularyFromTheVideoPlayer: "从视频播放器保存词汇，使用 SM-2 闪卡练习，并导出 Anki CSV 牌组。",
    searchLanguageEnglishIndonesia: "搜索语言（English、Indonesia、日本語...）",
    searchMyNotes: "搜索我的笔记",
    searchNoteTextBookmarkLabelsOr: "搜索笔记文本、书签标签或视频标题...",
    searchWordReadingMeaning: "搜索单词、读音、含义...",
    selectADocumentToViewJson: "请选择一个文档以查看 JSON 详情。",
    selectAVideoToPlay: "请选择要播放的视频",
    selectAnEmailToRead: "请选择要阅读的邮件",
    selectAnOpmlFileOrPaste: "请先选择 OPML 文件或粘贴 OPML XML 内容。",
    selectMicrophone: "选择麦克风",
    selectReportReason: "选择举报原因",
    selectRole: "选择角色",
    shareEmbedVideo: "分享与嵌入视频",
    shareLink: "分享链接",
    sharePlaylist: "分享播放列表",
    shareQrEmbed: "分享、QR 与嵌入",
    showAnswer: "显示答案",
    showPlayerControls: "显示播放器控件",
    sideBySide: "并排",
    signInAsOwnerOrAdmin: "请以所有者或管理员身份登录以审核建议。",
    signInFirst: "请先登录。",
    signInForStudyMode: "登录学习模式",
    signInToApplyTheExperiment: "请登录以应用实验获胜者。",
    signInToChooseABranch: "请登录以选择分支或互动测验。",
    signInToConfigure2faAuthenticator: "请登录以配置两步验证验证器。",
    signInToConfigureVideoHighlights: "请登录以配置视频精选。",
    signInToCreateAPlaylist: "请登录以创建播放列表",
    signInToCreateAndPublish: "请登录以创建并发布片段。",
    signInToEditATime: "请登录以编辑时光胶囊。",
    signInToEnableAppLock: "请登录以启用应用锁。",
    signInToFollowChannels: "请登录以关注频道。",
    signInToLikeThisVideo: "请登录以给此视频点赞。",
    signInToManageAB: "请登录以管理 A/B 实验。",
    signInToPostAComment: "请登录以发表评论。",
    signInToReactToComments: "请登录以回应评论。",
    signInToRegisterAPasskey: "请登录以注册密钥。",
    signInToRollBack: "请登录以回滚。",
    signInToSaveToWatch: "请登录以保存到稍后观看。",
    signInToScheduleATime: "请登录以安排时光胶囊。",
    signInToSendDanmaku: "请登录以发送弹幕。",
    signInToSendTimelineReactions: "请登录以发送时间线反应。",
    signInToSuggestChaptersOr: "请登录以建议章节或跳过标记。",
    signInToUpdateExperimentStatus: "请登录以更新实验状态。",
    signInToVoteForThe: "请登录以为最佳时刻投票。",
    signInToVoteOnThis: "请登录以为此视频氛围投票。",
    signInWithAnActiveAccount: "请使用活跃账号登录以发布反应合拍。",
    signInWithAnActiveAccount_2: "请使用活跃账号登录以保存学习模式词汇。",
    simulatedVerificationPasswordResetEmails: "模拟的验证与密码重置邮件",
    slider: "滑块",
    sm2Flashcards: "SM-2 闪卡",
    sortVocabulary: "对词汇排序",
    speaking: "正在说话",
    speakingReleaseToMute: "正在说话（松开以静音）",
    splitComparisonView: "分屏对比视图",
    spoilerGuardAheadOfYourWatch: "剧透防护：超出你的观看进度（点击显示）",
    startSec: "开始（秒）",
    startAtSpecificTimeT: "从特定时间开始（?t=）",
    startDuetRecording: "开始合拍录制",
    startRecommendedVideosAutomatically: "自动开始推荐视频",
    startSeconds: "开始秒数",
    started4k60fpsPremiereWorldWildlife: "已开始 4K 60FPS 首播：世界野生动物纪录片",
    stopReviewDuet: "停止并查看合拍",
    storageFullWhileAssemblingVideoFree: "组装视频时存储空间已满。请释放本地空间后重试。",
    studyModeStudySm2: "学习模式（学习与 SM-2）",
    submitContribution: "提交贡献",
    submitReport: "提交报告",
    submitTrackContribution: "提交音轨贡献",
    subscribeChannel: "订阅频道",
    subtitleCapturedVocabularySpacedRepetitionFlashcards: "从字幕收集的词汇与间隔重复闪卡",
    successToast: "成功提示",
    suggestChaptersSkipIntroOutroVote: "建议章节、跳过片头/片尾、投票，或以所有者身份批准",
    suggestionRejected: "建议已被拒绝。",
    switchTestAccount: "切换测试账号",
    switchToAdminDemoAccount: "切换到管理员 / 演示账号",
    tabs: "标签页",
    takoMascotKawaiiModernComponents: "塔可吉祥物与可爱现代组件",
    tapCardToRevealMeaningReading: "点击卡片以显示含义、读音与例句",
    targetLanguage: "目标语言",
    technicalDetails: "技术详情",
    theCreatorHasDisabledCommunityContributions: "创作者已禁用此视频的社区贡献。",
    theHighlightsTabIsDisabledFor: "此视频已禁用精选标签页。",
    theOriginalCreatorDisabledReactionDuet: "原创作者已禁用此视频的反应合拍权限。",
    theOriginalVideoCreatorDisabledReaction: "原视频创作者已禁用此视频的反应合拍权限。",
    theVideoOwnerHasDisabledEmbedding: "视频所有者已禁用此内容的嵌入。",
    theVotingPeriodForBestMoments: "此视频最佳时刻的投票期已结束。",
    thisDeviceBrowserDoesNotSupport: "此设备/浏览器不支持 WebRTC 麦克风输入。",
    thisIsAFriendlyAnimeTooltip: "这是一个友好的动漫工具提示！",
    thisSideDrawerCanBeUsed: "此侧边抽屉可用于播放列表、稍后观看队列或快速设置。",
    thisTotpCodeHasAlreadyBeen: "此 TOTP 代码已使用过。请等待下一个 30 秒代码。",
    thisVideoIsUnavailableForEmbedding: "由于管理状态，此视频无法嵌入。",
    tied: "平局",
    timeCapsuleIsNoLongerIn: "时光胶囊已不再处于已安排状态。",
    timeCapsuleLengthMustBe1500: "时光胶囊长度必须为 1500 个字符或更少。",
    timeCapsuleTextMustBe1: "时光胶囊文本必须为 1 到 1500 个字符。",
    timeCapsuleUnlockTimeMustBe: "时光胶囊解锁时间必须在未来。",
    timedOutReadingVideoMetadataOr: "读取视频元数据超时或文件已损坏。",
    timelineReactionsAreDisabledByThe: "时间线反应已被视频所有者禁用。",
    timingSyncNotesTranslationGlossaryOr: "计时同步笔记、翻译术语表或致谢...",
    to: "收件人：",
    tokenCode: "令牌代码",
    totpAuthenticatorIsNotActiveOn: "此账号未激活 TOTP 验证器。",
    totpCodeOrPasswordVerificationIs: "需要 TOTP 代码或密码验证才能禁用两步验证。",
    trackLabel: "音轨标签",
    trendingTopics: "热门话题",
    trimClipBeforePublishing: "发布前修剪片段",
    tryPickingAnotherCategoryOrReset: "请尝试选择其他类别，或将筛选条件重置为全部。",
    turnTurnYourdomainCom3478Optional: "turn:turn.yourdomain.com:3478（可选）",
    unknownLimitedContainerMetadataInBrowser: "未知（浏览器中有限的容器元数据）",
    unlockTimeMustBeInThe: "解锁时间必须在未来。",
    unlockingNow: "正在解锁",
    unmatched: "未匹配",
    unrecognizedEncryptedTotpKeyFormat: "无法识别的加密 TOTP 密钥格式。",
    unsupportedPhotoFormatUsePngJpg: "不支持的照片格式。请使用 .png、.jpg、.jpeg、.heic 或 .gif。",
    unsupportedReactionEmoji: "不支持的反应表情。",
    uploadAudioDubFileMp3Wav: "上传音频配音文件（.mp3、.wav、.ogg、.m4a、.webm）",
    uploadSubtitleFileVttSrtAss: "上传字幕文件（.vtt、.srt、.ass）",
    useHeadphonesEarphonesWhileRecordingSo: "录制时请使用耳机/耳塞，以免原视频声音回传到麦克风中。",
    userAvatar: "用户头像",
    usesPublicStunByDefaultFor: "默认使用公开 STUN 进行 P2P 连接。对于跨网络的严格 NAT，请输入你自己的 TURN 凭据（切勿在应用中硬编码）。",
    validationGoesHere: "验证在此处...",
    verification: "验证",
    verifyAccount: "验证账号",
    video: "视频",
    videoCardClicked: "已点击视频卡片！",
    videoDescriptionSynopsis: "视频描述与简介",
    videoFileCouldNotBeDecoded: "浏览器播放器无法解码视频文件。",
    videoIsUnavailableForHighlightVoting: "此视频无法进行精选投票。",
    videoIsUnavailableForTimeCapsules: "此视频无法使用时光胶囊。",
    videoLinkQrCode: "视频链接 QR 码",
    viewAllCategories: "查看所有类别",
    viewerReactionDensityMapOnTimeline: "时间线上的观众反应密度图",
    vocabulary: "词汇",
    vocabularyUpdated: "词汇已更新。",
    voiceRoomAccessDenied: "语音房间访问被拒绝。",
    voteForTopMomentClipsFrom: "请为本集的最佳时刻片段投票，将其选入精选集锦。",
    votingClosed: "投票已结束",
    votingOpen: "投票进行中",
    watchNow: "立即观看",
    watchRoomVoiceChat: "观看房间语音聊天",
    widthPx: "宽度（px）",
    word: "单词",
    youDoNotHavePermissionTo: "你无权编辑此时光胶囊。",
    yourAccountIsRestrictedFromVoting: "你的账号被限制投票。",
    yourReportHasBeenSentTo: "你的举报已发送给黑管管理团队。",
    yourStoryPathMap: "你的故事路径地图",
    daySun: "日",
    dayMon: "一",
    dayTue: "二",
    dayWed: "三",
    dayThu: "四",
    dayFri: "五",
    daySat: "六",
    sleepModeActiveAutoplayPaused: "睡眠模式已激活 — 自动播放已暂停。",
    loopRecordingEmptyCors: "循环录制为空。请确保视频正在播放并支持 CORS。",
    noEffect: "无效果",
    kuroHud: "黑 平视显示器",
    sakuraFrame: "樱花边框",
    studioVignette: "工作室暗角",
    calculating: "正在计算...",
    fileWord: "文件",
    msg_28Days: "28 天",
    welcomeYourCommunity: "欢迎你的社区",
    inviteFollowersToStartADiscussion: "发布一条现成的演播室欢迎消息，邀请关注者开始讨论。",
    useTemplate: "使用模板",
    pinFeaturedPost: "置顶精选帖子",
    highlightReleaseSchedulesOrYourLatest: "在社区动态顶部突出显示发布日程或最新投票。",
    managePin: "管理置顶",
    growYourCommunity: "壮大你的社区",
    inviteMoreFansToJoinBy: "通过分享你的频道社区中心链接，邀请更多粉丝加入。",
    publicCreatorOnly: "公开 - 仅创作者",
    creatorOnlyPostsModeActive: "仅创作者帖子模式已激活",
    creatorOnly: "仅创作者",
    myPosts: "我的帖子",
    saveModerationSettings: "保存管理设置",
    promoteToModerator: "提升为管理员",
    memberMutedFor15Minutes: "成员已被静音 15 分钟。",
    mute15Minutes: "静音 15 分钟",
    notFound: "未找到",
    noNotifications: "暂无通知",
    tapToExpand: "点击展开",
    mentionMessageCollapsedTapToShow: "提及（@）消息已折叠 - 点击查看",
    kidsProfile: "+ 儿童个人资料",
    darkDefault: "深色（默认）",
    light: "浅色",
    amoledPureBlack: "主动矩阵有机发光二极管纯黑",
    highContrastWcagAaa: "高对比度（WCAG AAA）",
    fullAnimations: "完整动画",
    reducedMotion: "减少动态效果",
    offNoTransitions: "关闭（无过渡）",
    msg_56pxLarge: "56px（大）",
    comfortableDefault: "舒适（默认）",
    shortcutGuide: "快捷键 \"?\" 指南",
    smooth60fps: "流畅 60fps",
    batterySaver: "省电模式",
    maxQuality: "最高画质",
    quietHoursOff: "免打扰时间：关闭",
    viewer: "观众",
    incognitoOff: "无痕模式关闭",
    msg_2faTotpPasskeysAppLockPin: "两步验证/TOTP、密钥、应用锁 PIN 与会话",
    preferNotToSay: "不愿透露",
    apply: "应用",
    thatNicknameIsReservedOrDisallowed: "该昵称已被保留或不允许使用。",
    saveAvatar: "保存头像",
    month: "月",
    standby: "待机",
    deviceSettings: "设备设置",
    disabledAll: "全部禁用",
    highBetterQualityClearerImages: "高（更好的画质、更清晰的图片）",
    autoRecommended: "自动（推荐）",
    adjustsToGiveYouTheBest: "会根据你的条件进行调整，为你提供最佳体验",
    higherPictureQuality: "更高的图片质量",
    usesMoreData: "使用更多数据",
    dataSaver: "省流量",
    lowerPictureQuality: "更低的图片质量",
    higherAudioQuality: "更高的音频质量",
    availableForSomeVideosWithKurotube: "部分视频可与黑管会员一起使用。使用更多数据。",
    usesLessData: "使用更少数据",
    enableAutoPlay: "启用自动播放",
    autoPlayOnWiFiData: "在 Wi-Fi/免流量/移动网络下自动播放",
    default: "默认",
    browserPictureInPictureApiIs: "浏览器不支持画中画 API；备用迷你播放器将保持激活状态。",
    standardMode: "标准模式",
    autoBalanceVolumeBetweenDifferentVideos: "自动平衡不同视频之间的音量",
    highDynamicMode: "高动态模式",
    retainMoreSoundDetailsButVolume: "保留更多声音细节，但音量较小",
    downloadVideosToSdCardNo: "下载视频到 SD 卡（未在此设备上检测到可移动 SD 卡）",
    supporterRanksTierBadges: "支持者等级与段位徽章",
    activeViewersBuildChannelLoyaltyPoints: "活跃观众在黑管直播期间积累频道忠诚度积分，以登上顶级支持者榜单并显示频道段位徽章。关闭此功能将隐藏你在榜单上的排名并禁用段位徽章。",
    liveWatchExpBonus: "直播观看经验值奖励",
    yourKurotubeAccountSteadilyEarnsBonus: "你的黑管账号在积极观看进行中的直播时会持续获得额外经验值。",
    liveGiftStickerHighlights: "直播礼物与贴纸精选",
    animatedStickerMilestonesAndKurocoinSupport: "直播期间发送的动画贴纸里程碑和黑币支持礼物将作为高亮通知出现在直播聊天动态中。",
    copyDiagnosticInfo: "复制诊断信息",
    submitFeedback: "提交反馈",
    notYetCertified: "尚未认证",
    msg_15Minutes: "15 分钟",
    msg_30Minutes: "30 分钟",
    msg_60Minutes: "60 分钟",
    msg_120Minutes: "120 分钟",
    postUnpinned: "帖子已取消置顶。",
    readMore: "...查看更多",
    postPublishedSuccessfully: "帖子已成功发布！",
    showSceneStrip: "显示场景条",
    controlA: "控件（A）",
    variantB: "变体 B",
    variantC: "变体 C",
    aBExperimentDraftSaved: "A/B 实验草稿已保存。",
    addVariantC: "+ 添加变体 C",
    optionAExploreNorthCorridor: "选项 A - 探索北走廊",
    optionBReturnToMainDeck: "选项 B - 返回主甲板",
    startingPreFlightQa: "正在开始起飞前检查...",
    startPreFlightQa: "开始起飞前检查",
    allChecksPassedWithNoWarnings: "所有检查均已通过且无警告",
    requiresAudioDecodeVideoMetadata: "需要音频解码 + 视频元数据",
    totalViews: "总观看次数",
    avgWatchTime: "平均观看时长",
    interactionsReactions: "互动与反应",
    channelFollowers: "频道关注者",
    trafficSources: "流量来源",
    viewerDevices: "观众设备",
    estimatedRegionCountryLocale: "预估地区 / 国家（区域设置）",
    submitAppealRequest: "提交申诉请求",
    showMore: "显示更多",
    anyoneCanSearchForAndView: "任何人都可以搜索并查看",
    anyoneWithTheLinkCanView: "拥有链接的任何人都可以查看",
    onlyYouAndPeopleYouChoose: "只有你和你选择的人可以查看",
    pickADateAndTimeTo: "选择一个日期和时间，将视频公开或设为首播",
    private: "私密",
    createAdd: "创建并添加",
    webhookPaused: "网络钩子已暂停。",
    deliveryAttemptedAndLoggedCheckEndpoint: "已尝试投递并已记录（如果状态为重试，请检查端点 CORS/服务器）。",
    usageTester: "使用情况与测试人员",
    documentation: "文档",
    neverUsed: "从未使用",
    enable: "启用",
    sendRequest: "发送请求",
    localAudioReady: "本地音频已就绪",
    cameraUnavailable: "相机不可用",
    less_2: "更少",
    notMadeForKids: "并非面向儿童",
    practiceMode: "练习模式",
    holdRiskyChatMessagesForReview: "保留有风险的聊天消息以供审核",
    showTopFansLeaderboardDuringLive: "在直播期间显示顶级粉丝排行榜",
    grantWatchTimeExpToViewers: "向观众授予观看时长经验值",
    showLiveMilestoneCelebrations: "显示直播里程碑庆祝",
    permissionRequired: "需要权限",
    reviewContributions: "审核贡献",
    commentsDanmaku: "评论与弹幕",
    communityPosts: "社区帖子",
    hideComment: "隐藏评论",
    hideDanmaku: "隐藏弹幕",
    attachImageOptional: "附加图片（可选）",
    shortsVideo: "短视频视频",
    manageContent: "管理内容",
    retentionViewsPerformance: "留存、观看与表现",
    uploadQueue: "上传队列",
    chunkedMultiPartUploads: "分块与多部分上传",
    premiereSchedule: "首播日程",
    configureCountdownWaitingRoom: "配置倒计时与等候室",
    statusAppeals: "状态与申诉",
    policyAccountReviews: "政策与账号审核",
    deviceAudio: "设备音频",
    addSound: "添加声音",
    startShortsRecording: "开始短视频录制",
    heldWiFiOnlyUploadIs: "已暂存（已在省流量设置中启用仅 Wi-Fi 上传）",
    auto169HdRatioDetection: "自动（16:9 HD / 比例检测）",
    selectVideosToUpload: "选择要上传的视频",
    recommendedForRegularVideosAutoShorts: "推荐用于常规视频与自动短视频",
    publishedDirectlyToTheKurotubeShorts: "直接发布到黑管短视频动态",
    groupSequentialEpisodesP1P2Etc: "将连续剧集分组（P1、P2 等）",
    watchRelatedEpisode: "观看相关剧集",
    aiDisclosure: "人工智能 披露",
    tags: "标签",
    includesPaidPromotion: "包含付费推广",
    uploadSubtitlesOrAutoGenerate: "上传字幕或自动生成",
    manageMultiLanguageDubbing: "管理多语言配音",
    manageVideoVersions: "管理视频版本",
    thumbnailsPerLanguage: "每种语言的缩略图",
    manageVideoChapters: "管理视频章节",
    passedAllPreFlightQaChecks: "已通过所有起飞前检查",
    xRayCardAdded: "X射线卡片已添加。",
    addNewXRayCard: "添加新 X射线卡片",
    addXRayCard: "添加 X射线卡片",
    suggestionSubmittedForCommunityVotingOwner: "建议已提交，供社区投票与所有者批准。",
    labelEGAnimeIntroEnd: "标签（例如动漫片头 / 片尾字幕）",
    pending: "待处理",
    removedFromPlaylist: "已从播放列表中移除",
    linkQr: "链接与 QR",
    embed: "嵌入",
    signInToSaveStudyVocabulary: "请登录以保存学习词汇。",
    captureVocabularyLoopLine: "收集词汇并循环台词",
    saveVocabularyStudyMode: "保存词汇（学习模式）",
    moment: "时刻",
    closeVocabularyForm: "关闭词汇表单",
    loopThisLine: "循环此行",
    repeatSegment: "重复片段",
    loopActive: "循环已激活",
    loopLine: "循环台词",
    tapAWordFromTheActive: "点击当前字幕中的单词或直接编辑：",
    wordPhrase: "单词 / 短语",
    eGNakama: "例如 ありがとう / nakama...",
    readingOptional: "读音（可选）",
    eGArigatou: "例如 arigatou",
    meaningTranslation: "含义 / 翻译",
    eGThankYou: "例如 Thank you",
    additionalNotesOptional: "附加备注（可选）",
    usageContextOrGrammarNotes: "使用语境或语法备注...",
    openStudy: "打开 /study",
    saveToFlashcards: "保存到闪卡",
    signInToUseWatchLater: "请登录以使用稍后观看",
    videoLinkCopiedToClipboard: "视频链接已复制到剪贴板！",
    unableToCopyLink: "无法复制链接",
    videoHiddenFromYourRecommendations: "视频已从你的推荐中隐藏",
    reportVideo: "举报视频",
    study: "学习",
    joinVoice: "加入语音",
    holdPttOrVKey: "按住 PTT（或 V 键）",
    micActive: "麦克风已激活",
    listen: "收听",
    copyOrderNo: "复制订单号",
    demoBadgeHidden: "\"DEMO\" 徽章已隐藏。",
    startingDemoDataGeneration: "正在开始生成演示数据...",
    seeder: "生成器",
    gamification: "游戏化",
    allStatuses: "所有状态",
    video_2: "视频",
    removedVideo: "已移除的视频",
    accountBanned: "账号已被封禁。",
    info: "信息",
    warning: "警告",
    thankYouForSupportingThisWeek: "感谢你支持本周特别剧集的发布！请继续在视频与短视频标签页中关注幕后花絮。",
    msg_2HoursAgo: "2 小时前",
    openAnimationCollection1BigBuck: "打开动画合集 #1 - Big Buck Bunny 4K",
    openAnimationCollection2Sintel4k: "打开动画合集 #2 - Sintel 4K 奇幻",
    openAnimationCollection3CaminandesLlamigos: "打开动画合集 #3 - Caminandes Llamigos",
    openAnimationCollection4SpringMountain: "打开动画合集 #4 - Spring Mountain Prelude",
    msg_240FpsFastMotionVerticalTest: "240 FPS 快速运动竖屏测试 - 高帧精度",
    msg_482k: "48.2千",
    msg_120FpsExtremeActionSlowMotion: "120 FPS 极限动作 - 慢动作清晰度",
    msg_317k: "31.7千",
    msg_3DaysAgo: "3 天前",
    verticalOceanWavesHdTropicalScenery: "竖屏海浪 - HD 热带风光",
    msg_194k: "19.4千",
    msg_6DaysAgo: "6 天前",
    polls: "投票",
    writeAPostOrDiscussionFor: "为此频道写一篇帖子或讨论...",
    joinCircle: "加入圈子",
    sendAMessageToTheChat: "向聊天室发送消息...",
    joinCircleToSendMessages: "加入圈子以发送消息",
    rsvpConfirmed: "RSVP 已确认！",
    watchPartyReminderEnabled: "观影派对提醒已启用！",
    wiFiCellular: "Wi-Fi 与蜂窝网络",
    popularTopics: "热门话题",
    yourFeedbackHasBeenNotedTo: "你的反馈已记录，用于改进本指南。",
    copySteps: "复制步骤",
    collapseAllSteps: "折叠所有步骤",
    kurowrappedCardDownloaded: "黑年度回顾卡片已下载！",
    memoryCardDownloaded: "记忆卡片已下载。",
    clips: "片段",
    badges: "徽章",
    tapArrowsToBrowseOtherDates: "点击箭头浏览其他日期",
    allActive: "全部激活",
    archive: "归档",
    personal: "个人",
    directChat: "私聊",
    unarchived: "已取消归档。",
    notes: "笔记",
    note: "备注",
    importantPriority: "重要与优先",
    readyToPreview: "已准备好预览",
    buildDigest: "生成摘要",
    newVideoAlertsFromChannelsYou: "你关注的频道的最新视频提醒、评论回复和互动将实时显示在这里。",
    setPriority: "设置优先级",
    markAsRead: "标记为已读",
    markChannelPriority: "标记频道优先",
    unlockPrivateVault: "解锁私人保险库",
    offItemsRemainInThisVault: "关闭：物品仍保留在此保险库列表中，但在主动态中保持可见。",
    vaultQuickHideDisabled: "保险库快速隐藏已禁用",
    wellbeing: "健康",
    lockedByAppLockPin: "已被应用锁 PIN 锁定",
    playVideo: "播放视频",
    pauseShort: "暂停短视频",
    youGuest: "你（游客）",
    noShortsVideos916Yet: "尚无短视频（9:16）",
    resetFiltersToGetBackTo: "重置筛选条件，继续欣赏所有黑管短视频。",
    sendFeedback: "发送反馈",
    masterClockFree: "主时钟：自由",
    content: "内容",
    premiere: "首播",
    appeals: "申诉",
    allDueCardsCompleted: "所有到期卡片已完成！",
    theSm2AlgorithmHasScheduled: "SM-2 算法已根据你的掌握程度安排了下一次复习。",
    again: "再来一次",
    msg_1Day: "1 天",
    hard: "难",
    good: "好",
    easy: "简单",
    msg_1TokensColors: "1. 令牌与颜色",
    msg_2TypographyKurofont: "2. 排版（黑字体）",
    msg_3TakoMascot6Poses: "3. 塔可吉祥物（6 种姿势）",
    msg_426SvgIconSet: "4. 26 个 SVG 图标集",
    msg_5BaseUiComponents: "5. 基础 用户界面 组件",
    darkMode: "深色模式",
    sensorReady: "传感器已就绪",
    network: "网络",
    power: "电源",
    bedtimeModeActiveNow: "睡眠模式现已激活",
    enableBedtimeModeNowTestUi: "立即启用睡眠模式（测试界面变暗）",
    kidsProfileAvailable: "儿童个人资料可用",
    sendRecoveryLink: "发送恢复链接",
    saveNewPassword: "保存新密码",
    passwordReset: "密码重置",
    localAccountPasswordResetRequestClick: "本地账号密码重置请求。请点击下方按钮重置你的密码。",
    experimentConfigurationSaved: "实验配置已保存。",
    videoTitleAndThumbnailRestoredTo: "视频标题和缩略图已恢复到实验前基准状态。",
    newTrackContributionPendingReview: "新音轨贡献待审核",
    trackContributionRejected: "音轨贡献已被拒绝",
    trackContributionApproved50Exp: "音轨贡献已批准！（+50 经验值）",
    channelNotFound: "未找到频道。",
    privateOrUnlistedPlaylistsAreNot: "私密或未列出的播放列表不会通过公开动态公开。",
    kurotubePlaylist: "黑管播放列表",
    channelNotFoundInLocalKurotube: "在本地黑管目录中未找到频道。",
    alreadySubscribed: "已订阅。",
    signInToImportOpmlSubscriptions: "请登录以导入 OPML 订阅。",
    simulatedTemporaryFailureWhileWritingSubscription: "写入订阅时发生模拟临时故障。",
    channelIsNoLongerAvailable: "该频道已不再可用。",
    failedToSubscribeToThisChannel: "订阅此频道失败。",
    dailyCheckIn: "每日签到",
    missionRewardClaim: "任务奖励领取",
    highlightVote: "精选投票",
    msg_127001Local2fa: "127.0.0.1（本地 + 两步验证）",
    verifyYourKurotubeAccount: "验证你的黑管账号",
    ifTheEmailIsRegisteredA: "如果该邮箱已注册，重置链接已发送到你的收件箱（请查看 /dev/mailbox）。",
    resetYourKurotubePassword: "重置你的黑管密码",
    passwordResetLinkHasBeenSent: "密码重置链接已发送到 /dev/mailbox！",
    autoSummaryHighQualityAnimeAnd: "自动摘要：黑管呈现的高质量动漫与游戏内容。",
    usernameMustBe330Characters: "用户名必须为 3-30 个字符（小写字母、数字、_、.、-）",
    invalidEmailFormat: "邮箱格式无效",
    videoTitleCannotBeEmpty: "视频标题不能为空",
    videoTitleMax100Characters: "视频标题最多 100 个字符",
    commentCannotBeEmpty: "评论不能为空",
    commentMax2000Characters: "评论最多 2,000 个字符",
    clipTitleIsRequired_2: "需要片段标题",
    clipDurationMustBeBetween5: "片段时长必须为 5 到 60 秒",
    seriesTitleIsRequired: "需要系列标题",
    seasonTitleIsRequired: "需要季标题",
    episodeTitleAndVideoReferenceAre: "需要剧集标题和视频引用",
    invalidWatchlistStatus: "观看列表状态无效",
    seriesRatingMustBeBetween1: "系列评分必须为 1 到 10",
    releaseScheduleMustHaveATitle: "发布日程必须有标题和有效的 UTC ISO 时间",
    subtitleAudioContributionDataIsIncomplete: "字幕/音频贡献数据不完整",
    contributionRequestMustIncludeVideoType: "贡献请求必须包含视频、类型和语言",
    interactiveEventMustHaveAPrompt: "互动活动必须有提示和 2-4 个选项",
    invalidTimelineReactionEmojiOrTimestamp: "时间线反应表情或时间戳无效",
    securityAuditLogRequiresUidAction: "安全审计日志需要 uid、操作和摘要。",
    sensitiveDataCannotBeStoredIn: "敏感数据不能存储在审计日志中。",
    mfaCredentialsRequireOwnerUid: "MFA 凭据需要所有者 uid。",
    mfaSecretsPinsOrRecoveryCodes: "MFA 密钥、PIN 或恢复代码不得以明文存储。",
    invalidSpoilerProgress: "剧透进度无效。",
    xRayCardRequiresVideoidAnd: "X射线卡片需要 videoId 和标题。",
    xRayCardTimeRangeMust: "X射线卡片时间范围必须满足 0 <= startSec < endSec。",
    xRaySuggestionRequiresATitle: "X射线建议需要标题。",
    invalidXRaySuggestionCategory: "X射线建议类别无效。",
    invalidXRaySuggestionTimeRange: "X射线建议时间范围无效。",
    vocabularyEntryRequiresAWordAnd: "词汇条目需要单词和视频引用。",
    invalidVocabularyTimestamp: "词汇时间戳无效。",
    sm2StudyCardMustLink: "SM-2 学习卡片必须关联一个词汇条目。",
    sm2EaseFactorMinimumIs: "SM-2 难易度系数最小值为 1.3。",
    invalidSm2Interval: "SM-2 间隔无效。",
    invalidPrivateVaultStructure: "私人保险库结构无效。",
    timeCapsuleRequiresVideoAuthorUnlock: "时光胶囊需要视频、作者、解锁时间和时区。",
    timeCapsuleContentMustBe1: "时光胶囊内容必须为 1 到 1500 个字符。",
    invalidTimeCapsuleUnlockTimeFormat: "时光胶囊解锁时间格式无效。",
    invalidWatchRoomVoiceParticipantData: "观影房间语音参与者数据无效。",
    incompleteWebrtcSignal: "WebRTC 信号不完整。",
    aBExperimentRequiresAtLeast: "A/B 实验至少需要 2 个变体和视频引用。",
    maximum3ThumbnailVariantsAnd2: "每个 A/B 实验最多 3 个缩略图变体和 2 个标题变体。",
    invalidABExperimentTelemetry: "A/B 实验遥测数据无效。",
    invalidABEventType: "A/B 事件类型无效。",
    invalidCommunityHighlightVote: "社区精选投票无效。",
    invalidVideoHighlightConfiguration: "视频精选配置无效。",
    invalidHighlightMode: "精选模式无效。",
    invalidPreFlightQaReport: "起飞前检查报告无效。",
    settingsDocumentRequiresUidAndGroupid: "设置文档需要 uid 和 groupId。",
    unsupportedSettingsSchemaVersion: "不支持的设置架构版本。",
    feedbackCategoryIsRequired: "需要反馈类别。",
    feedbackMessageMustBeBetween5: "反馈消息必须为 5 到 4000 个字符。",
    kurotubeSecurity: "黑管安全",
    newDeviceLoginDetected: "检测到新设备登录",
    totp2faAuthenticatorEnabledOnAccount: "账号已启用 TOTP 两步验证验证器。",
    totp2faAuthenticatorDisabled: "TOTP 两步验证验证器已禁用。",
    totpChallengeVerifiedSuccessfully: "TOTP 挑战已成功验证。",
    msg_10NewSingleUseRecoveryCodes: "已生成 10 个新的一次性恢复代码。",
    invalidOrAlreadyUsedRecoveryCode: "恢复代码无效或已使用。",
    webauthnPasskeyVerificationSucceeded: "WebAuthn 密钥验证成功。",
    passkeyRemovedFromAccount: "密钥已从账号中移除。",
    appLockDisabled: "应用锁已禁用。",
    appLockUnlockedWithPin: "应用锁已用 PIN 解锁。",
    appLockPinAttemptFailed: "应用锁 PIN 尝试失败。",
    directMessage: "私信",
    image: "[图片]",
    messageDeleted: "消息已删除",
    dynamicsPost: "动态帖子",
    postComment: "帖子评论",
    casualHangoutForCircleMembers: "面向圈子成员的休闲聚会",
    episodeTheoriesLoreRecommendations: "剧集理论、世界观与推荐",
    yourCircleMembershipRequestHasBeen: "你的圈子成员申请已通过。",
    circleRoomMessage: "圈子房间消息",
    messageDeletedByModerator: "消息已被管理员删除",
    messageRemovedByModerator: "消息已被管理员移除",
    kurotubeModeration: "黑管管理",
    accountWarning: "账号警告",
    accountSuspended: "账号已暂停",
    kurotubeAppealsTeam: "黑管申诉团队",
    appealRejected: "申诉已被拒绝",
    timeCapsule: "时光胶囊",
    timeCapsuleUnlocked: "时光胶囊已解锁",
    videoWasRemovedOrHiddenBy: "视频在胶囊解锁前已被管理移除或隐藏。",
    videoCommentsWereDisabledByThe: "视频评论在解锁时间到达时被创作者禁用。",
    timelineReactions: "时间线反应",
    directMessage_2: "私信",
    videoReaction: "视频反应",
    videoComment: "视频评论",
    commentReaction: "评论反应",
    videosSavedToWatchLater: "视频已保存到稍后观看。",
    signInToJoinWatchRoom: "请登录以加入观看房间语音聊天。",
    yourAccountIsRestrictedFromAccessing: "你的账号被限制访问语音聊天。",
    thisPrivateCircleWatchPartyRoom: "此私密圈子观影派对房间仅限圈子成员访问。",
    approvedByOwner: "已由所有者批准。",
    xmlDocumentsWithExternalDoctypeEntity: "带有外部 DOCTYPE/ENTITY 的 XML 文档出于安全原因被拒绝（XXE 防护）。",
    unsafeXmlurl: "不安全的 xmlUrl。",
    unsafeHtmlurl: "不安全的 htmlUrl。",
    unrecognizedFileFormatUseAValid: "无法识别的文件格式。请使用有效的 JSON 或 OPML 文件。",
  },
};
